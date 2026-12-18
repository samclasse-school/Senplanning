// Service worker « Sama classe » : toujours vérifier le réseau d'abord,
// garder une copie hors ligne en secours, et activer la nouvelle version tout de suite.
const CACHE = 'samaclasse-reseau-v1';

self.addEventListener('install', (event) => {
  // La nouvelle version prend le relais dès qu'elle est installée.
  // La page recharge elle-même au moment où aucune saisie n'est en cours.
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const noms = await caches.keys();
    await Promise.all(noms.filter((n) => n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // on ne touche pas aux sites externes

  event.respondWith((async () => {
    try {
      // réseau d'abord, sans passer par le cache HTTP du navigateur
      const requete = req.mode === 'navigate' || req.headers.has('range') ? req : new Request(req, { cache: 'no-cache' });
      const reponse = await fetch(requete);
      if (reponse && reponse.ok && reponse.status === 200 && !req.headers.has('range')) {
        try {
          const c = await caches.open(CACHE);
          await c.put(req, reponse.clone());
        } catch (e) { /* stockage plein : on continue sans copie */ }
      }
      return reponse;
    } catch (erreur) {
      // hors ligne : on sert la dernière copie connue
      const copie = await caches.match(req);
      if (copie) return copie;
      throw erreur;
    }
  })());
});
