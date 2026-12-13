const CACHE_NAME = 'dwms-reporter-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/manifest.webmanifest',
  '/locales/en.json',
  '/locales/fr.json'
  // Pas de offline.html ici, on ne le met pas en cache
];

// Installation : mise en cache des fichiers statiques
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activation : nettoyage des anciens caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Interception des requêtes (Fetch)
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // RÈGLE D'OR : Ne JAMAIS mettre en cache les requêtes API
  if (
    event.request.method !== 'GET' || 
    url.pathname.includes('/reports') || 
    url.pathname.startsWith('/v1/api/')
  ) {
    return; 
  }

  // Stratégie : Network First
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });
        return response;
      })
      .catch(() => {
        // Si le réseau échoue, on sert depuis le cache
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          
          // FALLBACK SANS FICHIER HTML
          // On génère la réponse directement en JavaScript
          if (event.request.mode === 'navigate') {
            return new Response(
              'You are offline. / Vous êtes hors ligne.',
              { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
            );
          }
        });
      })
  );
});
