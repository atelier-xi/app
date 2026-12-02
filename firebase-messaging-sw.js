/* Atelier XI: phone notifications.
   Shows the academy's reminders when they arrive, even with the app closed. Tapping one opens the app.
   This file must sit next to index.html on the website. It stores nothing and doesn't change how the app loads. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (x) { p = { notification: { body: e.data ? e.data.text() : '' } }; }
  const n = p.notification || {};
  const link = (p.fcmOptions && p.fcmOptions.link) || n.click_action || '/';
  e.waitUntil(self.registration.showNotification(n.title || 'Atelier XI', {
    body: n.body || '', icon: n.icon || '/icon-192.png', badge: '/icon-192.png',
    tag: n.tag || undefined, renotify: !!n.tag, data: { link }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const link = (e.notification.data && e.notification.data.link) || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow(link);
  }));
});
