const CACHE_NAME = 'smart-akademia-school-shell-v20-omnia-integration';
const APP_SHELL = [
  './', './index.html', './administration.html',
  './role-portal.js?v=19-omnia-embed',
  './teacher-adhesion-terms.js', './portal-resilience.js',
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png',
  './assets/smart-akademia-emblem.webp', './assets/smart-akademia-logo-complet.webp'
];

async function injectClientExtensions(response) {
  if (!response || !response.ok) return response;
  const contentType = response.headers.get('Content-Type') || '';
  if (!contentType.toLowerCase().includes('text/html')) return response;

  let html = await response.text();
  const scripts = [
    '<script src="./teacher-adhesion-terms.js" defer></script>',
    '<script src="./portal-resilience.js" defer></script>',
  ];
  for (const script of scripts) {
    const src = script.match(/src="([^"]+)"/)?.[1];
    if (src && !html.includes(src)) {
      html = /<\/body\s*>/i.test(html)
        ? html.replace(/<\/body\s*>/i, `${script}</body>`)
        : `${html}${script}`;
    }
  }

  const headers = new Headers(response.headers);
  headers.delete('Content-Length');
  headers.delete('Content-Encoding');
  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async cache => {
        await cache.addAll(APP_SHELL);
        const index = await cache.match('./index.html');
        if (index) await cache.put('./index.html', await injectClientExtensions(index));
        await self.skipWaiting();
      })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key.startsWith('smart-akademia-school-shell-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  // Ne jamais mettre en cache les réponses privées Supabase ou les requêtes d'écriture.
  if (url.hostname.endsWith('.supabase.co') || request.method !== 'GET') return;

  if (request.mode === 'navigate') {
    const isMainShell = url.origin === self.location.origin
      && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));

    event.respondWith(
      fetch(request).then(async response => {
        if (!isMainShell) return response;
        const enhanced = await injectClientExtensions(response);
        if (enhanced.ok) {
          const copy = enhanced.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
        }
        return enhanced;
      }).catch(() => caches.match(request).then(cached => cached || caches.match('./index.html')))
    );
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }))
    );
  }
});
