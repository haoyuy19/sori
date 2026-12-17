const CACHE_NAME = 'sori-v7';
const AUDIO_CACHE = 'sori-audio-v7';

const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './hangeul.js',
  './data-extra.js',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const shellCache = await caches.open(CACHE_NAME);
      await shellCache.addAll(APP_SHELL);

      // Precache bundled offline MP3s if audio/manifest.json exists
      try {
        const res = await fetch('./audio/manifest.json');
        if (res.ok) {
          const files = await res.json();
          if (Array.isArray(files) && files.length > 0) {
            const audioCache = await caches.open(AUDIO_CACHE);
            const batchSize = 20;
            for (let i = 0; i < files.length; i += batchSize) {
              await audioCache.addAll(files.slice(i, i + batchSize).map((f) => './audio/' + f));
            }
          }
        }
      } catch (_) {
        // optional audio manifest
      }
    })()
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== AUDIO_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (event.request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  // Audio files and cached TTS responses: Cache-first for 100% offline iPhone PWA playback
  if (url.pathname.startsWith('/api/tts') || url.pathname.includes('/audio/')) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        try {
          const response = await fetch(event.request);
          if (response.ok) {
            cache.put(event.request, response.clone());
          }
          return response;
        } catch (err) {
          return new Response('', { status: 503, statusText: 'Offline' });
        }
      })
    );
    return;
  }

  if (url.pathname.startsWith('/api/')) {
    return;
  }

  // App shell: Network-first with cache fallback
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
