// Service Worker auto-desinstalador para Gran Colina Arquitectos
// Limpia todos los cachés antiguos y se desregistra para evitar bloqueo de scroll o prompts de instalación

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(keys.map((key) => caches.delete(key)));
    }).then(() => {
      return self.registration.unregister();
    })
  );
});

// Pasa todas las peticiones directamente a la red sin interceptar
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
