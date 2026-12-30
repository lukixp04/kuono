// Legt die ganze App beim ersten Öffnen lokal ab. Danach läuft sie ohne Internet.
const C = 'kuono-01fcfc75f5', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kuono-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });

// Benachrichtigungen: Text kommt fertig vom Dienst in server/
self.addEventListener('push', e => { let m = {}; try { m = e.data.json(); } catch { /* ohne Inhalt: Standardtext */ } e.waitUntil(self.registration.showNotification(m.title || 'KUONO', { body: m.body || 'Dein Rätsel des Tages wartet auf dich.', icon: 'icon-192.png', tag: 'kuono', lang: 'de-AT' })); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(c => c.length ? c[0].focus() : self.clients.openWindow('./'))); });
