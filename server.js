#!/usr/bin/env node
// Hangeul Bridge Local Server & External TTS Proxy
// Compatible with Node.js v12+ with zero external npm dependencies required.
// Supports: Microsoft Edge Neural TTS (edge-tts CLI), Google Translate TTS, OpenAI TTS, ElevenLabs.

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { execFileSync, execFile } = require('child_process');

const PORT = Number(process.env.PORT || 8765);
const ROOT_DIR = __dirname;
const AUDIO_DIR = path.join(ROOT_DIR, 'audio');
const CACHE_DIR = path.join(AUDIO_DIR, 'cache');

if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true });

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.wav': 'audio/wav'
};

function detectEdgeTtsCmd() {
  const candidates = [
    { bin: 'edge-tts', baseArgs: [] },
    { bin: '/usr/bin/python3', baseArgs: ['-m', 'edge_tts'] },
    { bin: 'python3', baseArgs: ['-m', 'edge_tts'] }
  ];
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    try {
      execFileSync(c.bin, c.baseArgs.concat(['--version']), { stdio: 'ignore', timeout: 2500 });
      return c;
    } catch (_) {
      // keep checking
    }
  }
  return null;
}

const edgeTtsCmd = detectEdgeTtsCmd();
let hasMsEdgeNpm = false;
try {
  require.resolve('msedge-tts');
  hasMsEdgeNpm = true;
} catch (_) {}

function getLanUrls() {
  const ifaces = os.networkInterfaces();
  const urls = [];
  Object.keys(ifaces).forEach((name) => {
    const list = ifaces[name] || [];
    list.forEach((iface) => {
      if (iface.family === 'IPv4' && !iface.internal) {
        urls.push('http://' + iface.address + ':' + PORT);
      }
    });
  });
  return urls;
}

function getCachedFileCount() {
  let count = 0;
  try {
    count += fs.readdirSync(AUDIO_DIR).filter((f) => f.endsWith('.mp3')).length;
    count += fs.readdirSync(CACHE_DIR).filter((f) => f.endsWith('.mp3')).length;
  } catch (_) {}
  return count;
}

function sanitizeClipKey(key) {
  if (!key || typeof key !== 'string') return '';
  return key.replace(/[^a-zA-Z0-9_-]/g, '');
}

function synthesizeEdgeTts(text, voice, outPath) {
  const safeVoice = /^[a-zA-Z0-9-]+$/.test(voice || '') ? voice : 'ko-KR-SunHiNeural';
  if (edgeTtsCmd) {
    return new Promise((resolve, reject) => {
      const args = edgeTtsCmd.baseArgs.concat([
        '--voice', safeVoice,
        '--text', text,
        '--write-media', outPath
      ]);
      execFile(edgeTtsCmd.bin, args, { timeout: 20000 }, (err) => {
        if (err) return reject(new Error('edge-tts failed: ' + err.message));
        if (!fs.existsSync(outPath) || fs.statSync(outPath).size < 100) {
          return reject(new Error('edge-tts produced empty audio'));
        }
        resolve(fs.readFileSync(outPath));
      });
    });
  }
  if (hasMsEdgeNpm) {
    return (async () => {
      const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
      const tts = new MsEdgeTTS();
      await tts.setMetadata(safeVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const stream = tts.toStream(text);
      return await new Promise((resolve, reject) => {
        const chunks = [];
        stream.on('data', (c) => chunks.push(c));
        stream.on('end', () => {
          const buf = Buffer.concat(chunks);
          if (buf.length < 100) return reject(new Error('msedge-tts produced empty audio'));
          fs.writeFileSync(outPath, buf);
          resolve(buf);
        });
        stream.on('error', reject);
      });
    })();
  }
  return Promise.reject(new Error('edge-tts is not installed (run: pip3 install edge-tts or npm install msedge-tts)'));
}

function httpsRequestBuffer(options, bodyData) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const nextUrl = new URL(res.headers.location);
        return httpsRequestBuffer({
          hostname: nextUrl.hostname,
          path: nextUrl.pathname + nextUrl.search,
          method: 'GET',
          headers: options.headers
        }).then(resolve, reject);
      }
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(buf);
        } else {
          reject(new Error('HTTP ' + res.statusCode + ': ' + buf.toString('utf8').slice(0, 160)));
        }
      });
    });
    req.on('error', reject);
    req.setTimeout(15000, () => {
      req.destroy(new Error('Request timeout'));
    });
    if (bodyData) req.write(bodyData);
    req.end();
  });
}

function chunkTextForGoogle(text, maxLen) {
  if (text.length <= maxLen) return [text];
  const words = text.split(/\s+/);
  const chunks = [];
  let current = '';
  for (let i = 0; i < words.length; i++) {
    const candidate = current ? current + ' ' + words[i] : words[i];
    if (candidate.length <= maxLen) {
      current = candidate;
    } else {
      if (current) chunks.push(current);
      current = words[i].slice(0, maxLen);
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function synthesizeGoogleTts(text) {
  const parts = chunkTextForGoogle(text, 180);
  const buffers = [];
  for (let i = 0; i < parts.length; i++) {
    const q = encodeURIComponent(parts[i]);
    const buf = await httpsRequestBuffer({
      hostname: 'translate.google.com',
      path: '/translate_tts?ie=UTF-8&tl=ko&client=tw-ob&q=' + q,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://translate.google.com/'
      }
    });
    buffers.push(buf);
  }
  return Buffer.concat(buffers);
}

async function synthesizeOpenAiTts(text, apiKey) {
  const key = apiKey || process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OpenAI API key required');
  const payload = JSON.stringify({
    model: 'tts-1',
    voice: 'nova',
    input: text,
    response_format: 'mp3'
  });
  return await httpsRequestBuffer({
    hostname: 'api.openai.com',
    path: '/v1/audio/speech',
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + key,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, payload);
}

async function synthesizeElevenLabsTts(text, apiKey) {
  const key = apiKey || process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error('ElevenLabs API key required');
  const voiceId = '21m00Tcm4TlvDq8ikWAM';
  const payload = JSON.stringify({
    text: text,
    model_id: 'eleven_multilingual_v2'
  });
  return await httpsRequestBuffer({
    hostname: 'api.elevenlabs.io',
    path: '/v1/text-to-speech/' + voiceId,
    method: 'POST',
    headers: {
      'xi-api-key': key,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, payload);
}

async function handleTtsRequest(req, res) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > 32768) req.destroy();
  });

  req.on('end', async () => {
    try {
      const data = JSON.parse(body || '{}');
      const text = (data.text || '').trim();
      const provider = data.provider || 'auto';
      const voice = data.voice || 'ko-KR-SunHiNeural';
      const clipKey = sanitizeClipKey(data.clipKey);
      const apiKey = req.headers['x-tts-key'] || '';

      if (!text) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Missing text' }));
      }

      const hash = crypto.createHash('sha1').update([provider, voice, text].join('|')).digest('hex');
      const cachePath = clipKey && (provider === 'auto' || provider === 'edge' || provider === 'google')
        ? path.join(AUDIO_DIR, clipKey + '.mp3')
        : path.join(CACHE_DIR, hash + '.mp3');

      if (fs.existsSync(cachePath) && fs.statSync(cachePath).size > 100) {
        const cached = fs.readFileSync(cachePath);
        res.writeHead(200, {
          'Content-Type': 'audio/mpeg',
          'Content-Length': cached.length,
          'X-TTS-Cache': 'hit'
        });
        return res.end(cached);
      }

      let audioBuf = null;
      if (provider === 'edge') {
        audioBuf = await synthesizeEdgeTts(text, voice, cachePath);
      } else if (provider === 'google') {
        audioBuf = await synthesizeGoogleTts(text);
      } else if (provider === 'openai') {
        audioBuf = await synthesizeOpenAiTts(text, apiKey);
      } else if (provider === 'elevenlabs') {
        audioBuf = await synthesizeElevenLabsTts(text, apiKey);
      } else {
        // Auto: prefer Edge Neural if installed, otherwise Google Translate TTS
        if (edgeTtsCmd || hasMsEdgeNpm) {
          try {
            audioBuf = await synthesizeEdgeTts(text, voice, cachePath);
          } catch (_) {
            audioBuf = await synthesizeGoogleTts(text);
          }
        } else {
          audioBuf = await synthesizeGoogleTts(text);
        }
      }

      if (!fs.existsSync(cachePath)) {
        fs.writeFileSync(cachePath, audioBuf);
      }

      res.writeHead(200, {
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuf.length,
        'X-TTS-Cache': 'miss'
      });
      res.end(audioBuf);
    } catch (err) {
      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message || 'TTS generation failed' }));
    }
  });
}

function serveStaticFile(reqPath, res) {
  let cleanPath = reqPath.split('?')[0];
  if (cleanPath === '/') cleanPath = '/index.html';
  const resolved = path.normalize(path.join(ROOT_DIR, cleanPath));

  if (resolved.indexOf(ROOT_DIR) !== 0) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(resolved, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.mp3' ? 'public, max-age=604800' : 'no-cache'
    });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/status' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({
      ok: true,
      edgeTtsInstalled: Boolean(edgeTtsCmd || hasMsEdgeNpm),
      openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
      cachedCount: getCachedFileCount(),
      lanUrls: getLanUrls()
    }));
  }

  if (urlPath === '/api/tts' && req.method === 'POST') {
    return handleTtsRequest(req, res);
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    return serveStaticFile(urlPath, res);
  }

  res.writeHead(405);
  res.end('Method not allowed');
});

server.listen(PORT, '0.0.0.0', () => {
  const lan = getLanUrls();
  console.log('\n=== Sori · 소리 ===');
  console.log('Mac Chrome : http://localhost:' + PORT);
  if (lan.length > 0) {
    console.log('iPhone LAN : ' + lan[0] + '  (Open in Safari -> Share -> Add to Home Screen)');
  }
  console.log('External TTS: ' + ((edgeTtsCmd || hasMsEdgeNpm) ? 'Female Edge Neural (ko-KR-SunHiNeural) + Offline Cache' : 'Google Translate TTS + Offline Cache'));
  if (!edgeTtsCmd && !hasMsEdgeNpm) {
    console.log('Tip: Run "pip3 install edge-tts" or "npm install msedge-tts" for female Neural Korean voices.');
  }
  console.log('Press Ctrl+C to stop.\n');
});
