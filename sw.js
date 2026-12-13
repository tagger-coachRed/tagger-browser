// Fa passare lo streaming da Google Drive aggiungendo il token.
// Funziona anche quando il sito sta in una sottocartella (es. GitHub Pages: nomeutente.github.io/tagger/).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const base = new URL(self.registration.scope);
  const pref = base.pathname + 'stream/';
  if (url.origin !== base.origin || !url.pathname.startsWith(pref)) return;
  const id = url.pathname.slice(pref.length).split('/')[0];
  const headers = { Authorization: 'Bearer ' + url.searchParams.get('t') };
  const range = e.request.headers.get('Range');
  if (range) headers.Range = range;
  e.respondWith(fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media&supportsAllDrives=true`, { headers }));
});
