#!/usr/bin/env node
// Pre-generates all 236 Korean female audio MP3 clips using Edge Neural (ko-KR-SunHiNeural)
// (24 Jamo + 24 Words + 24 Starter + 24 Daily + 140 Syllable Lab blocks)
// Also writes audio/manifest.json so the iPhone Service Worker caches all clips offline.

const fs = require('fs');
const path = require('path');
const { execFileSync, execFile } = require('child_process');

global.window = {};
require(path.join(__dirname, '..', 'hangeul.js'));
require(path.join(__dirname, '..', 'data-extra.js'));
const DATA = global.window.HANGEUL_DATA || [];
const SYL_C = global.window.SYLLABLE_CONSONANTS || [];
const SYL_V = global.window.SYLLABLE_VOWELS || [];
const NUMBERS = global.window.NUMBERS_DATA || { native: [], sino: [] };
const RESTAURANT = global.window.RESTAURANT_DATA || { menu: [], phrases: [] };

const AUDIO_DIR = path.join(__dirname, '..', 'audio');
if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

const VOICE = process.env.EDGE_VOICE || 'ko-KR-SunHiNeural';

function detectEdgeTts() {
  const candidates = [
    { bin: 'edge-tts', baseArgs: [] },
    { bin: '/usr/bin/python3', baseArgs: ['-m', 'edge_tts'] },
    { bin: 'python3', baseArgs: ['-m', 'edge_tts'] }
  ];
  for (let i = 0; i < candidates.length; i++) {
    try {
      execFileSync(candidates[i].bin, candidates[i].baseArgs.concat(['--version']), { stdio: 'ignore', timeout: 3000 });
      return candidates[i];
    } catch (_) {}
  }
  return null;
}

function generateWithEdgeCli(cmd, text, outPath) {
  return new Promise((resolve, reject) => {
    const args = cmd.baseArgs.concat(['--voice', VOICE, '--text', text, '--write-media', outPath]);
    execFile(cmd.bin, args, { timeout: 25000 }, (err) => {
      if (err) return reject(err);
      if (!fs.existsSync(outPath) || fs.statSync(outPath).size < 100) {
        return reject(new Error('Empty audio generated'));
      }
      resolve(fs.statSync(outPath).size);
    });
  });
}

async function generateWithMsEdgeNpm(text, outPath) {
  const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
  const tts = new MsEdgeTTS();
  await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const stream = tts.toStream(text);
  return new Promise((resolve, reject) => {
    const chunks = [];
    stream.on('data', (c) => chunks.push(c));
    stream.on('end', () => {
      const buf = Buffer.concat(chunks);
      if (buf.length < 100) return reject(new Error('Empty audio buffer'));
      fs.writeFileSync(outPath, buf);
      resolve(buf.length);
    });
    stream.on('error', reject);
  });
}

function composeHangeul(lIdx, vIdx) {
  return String.fromCharCode(0xac00 + (lIdx * 21 + vIdx) * 28);
}

async function main() {
  const force = process.argv.includes('--force');
  const edgeCli = detectEdgeTts();
  let useNpm = false;
  if (!edgeCli) {
    try {
      require.resolve('msedge-tts');
      useNpm = true;
    } catch (_) {
      console.error('Neither edge-tts CLI nor msedge-tts npm package found.');
      console.error('Install one: pip3 install edge-tts  OR  npm install msedge-tts');
      process.exit(1);
    }
  }

  const jobs = [];
  DATA.forEach((item) => {
    jobs.push({ text: item.ttsLetter, file: item.id + '-letter.mp3' });
    jobs.push({ text: item.word.ko, file: item.id + '-word.mp3' });
    jobs.push({ text: item.starterSentence.ko, file: item.id + '-starter.mp3' });
    jobs.push({ text: item.dailySentence.ko, file: item.id + '-daily.mp3' });
  });
  SYL_C.forEach((c) => {
    SYL_V.forEach((v) => {
      jobs.push({
        text: composeHangeul(c.lIdx, v.vIdx),
        file: 'syl-' + c.lIdx + '-' + v.vIdx + '.mp3'
      });
    });
  });
  NUMBERS.native.forEach((n) => {
    jobs.push({ text: n.ko, file: n.id + '.mp3' });
    jobs.push({ text: n.exampleKo, file: n.id + '-ex.mp3' });
  });
  NUMBERS.sino.forEach((n) => {
    jobs.push({ text: n.ko, file: n.id + '.mp3' });
    jobs.push({ text: n.exampleKo, file: n.id + '-ex.mp3' });
  });
  RESTAURANT.menu.forEach((m) => {
    jobs.push({ text: m.ko, file: m.id + '.mp3' });
  });
  RESTAURANT.phrases.forEach((p) => {
    jobs.push({ text: p.ko, file: p.id + '.mp3' });
  });

  console.log('Pre-generating ' + jobs.length + ' female Korean clips (' + VOICE + ')...');
  let generated = 0;
  let skipped = 0;
  let failed = 0;

  // Run with small concurrency (4) for speed without rate-limiting
  let cursor = 0;
  async function worker() {
    while (cursor < jobs.length) {
      const idx = cursor++;
      const job = jobs[idx];
      const outPath = path.join(AUDIO_DIR, job.file);
      if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size > 100) {
        skipped++;
        continue;
      }
      try {
        const bytes = edgeCli
          ? await generateWithEdgeCli(edgeCli, job.text, outPath)
          : await generateWithMsEdgeNpm(job.text, outPath);
        generated++;
        if ((generated + skipped) % 20 === 0 || generated <= 3) {
          console.log('[' + (generated + skipped) + '/' + jobs.length + '] ' + job.file + ' (' + bytes + 'B)');
        }
      } catch (err) {
        failed++;
        console.error('Failed ' + job.file + ': ' + err.message);
      }
    }
  }

  await Promise.all([worker(), worker(), worker(), worker()]);

  const manifestFiles = fs.readdirSync(AUDIO_DIR).filter((f) => f.endsWith('.mp3')).sort();
  fs.writeFileSync(path.join(AUDIO_DIR, 'manifest.json'), JSON.stringify(manifestFiles, null, 2));

  console.log('Complete! Generated: ' + generated + ', Skipped: ' + skipped + ', Failed: ' + failed + ', Total MP3s: ' + manifestFiles.length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
