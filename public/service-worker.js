// Import Workbox from CDN
importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.5.4/workbox-sw.js');

// Check if Workbox loaded successfully
if (workbox) {
  console.log('Workbox loaded successfully');

  // Precache and route for app shell (internal assets)
  workbox.precaching.precacheAndRoute([
    { url: '/', revision: '1.0.0' },
    { url: '/index.html', revision: '1.0.0' },
    { url: '/src/css/styles.css', revision: '1.0.0' },
    { url: '/src/js/app.js', revision: '1.0.0' },
    { url: '/src/data/data.json', revision: '1.0.0' },
    { url: '/public/manifest.json', revision: '1.0.0' },
    { url: '/public/icons/icon-192x192.png', revision: '1.0.0' },
    { url: '/public/icons/icon-512x512.png', revision: '1.0.0' }
  ]);

  // Cache Tailwind CSS from CDN with Stale While Revalidate
  workbox.routing.registerRoute(
    ({ url }) => url.origin === 'https://cdn.tailwindcss.com',
    new workbox.strategies.StaleWhileRevalidate({
      cacheName: 'tailwind-cdn-cache',
      plugins: [
        new workbox.expiration.ExpirationPlugin({
          maxEntries: 10,
          maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
        }),
      ],
    })
  );

  // Offline fallback
  workbox.routing.setCatchHandler(({ event }) => {
    if (event.request.destination === 'document') {
      return caches.match('/');
    }
    return Response.error();
  });

  // Skip waiting and claim clients
  workbox.core.skipWaiting();
  workbox.core.clientsClaim();

} else {
  console.log('Workbox failed to load');
}

// Handle service worker updates
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Install event
self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
  self.skipWaiting();
});

// Activate event
self.addEventListener('activate', (event) => {
  console.log('Service Worker activating.');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Delete old caches if needed
          if (cacheName.startsWith('old-cache-')) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
