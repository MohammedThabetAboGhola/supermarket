// Service Worker — يحفظ التطبيق على الجهاز ليفتح بدون إنترنت
const VERSION = 'sm-v2';
const SHELL = ['./', 'index.html', 'vendor.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const SKIP_HOSTS = ['firestore.googleapis.com', 'identitytoolkit.googleapis.com', 'securetoken.googleapis.com', 'firebaseinstallations.googleapis.com', 'www.googleapis.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (SKIP_HOSTS.indexOf(url.hostname) !== -1) return;           // Firebase يدير أوفلاين بنفسه

  if (req.mode === 'navigate') {                                  // الصفحة: الشبكة أولاً (تحديثات فورية) وإلا النسخة المحفوظة
    const timeout = new Promise((_, rej) => setTimeout(rej, 3500)); // شبكة ضعيفة: لا ننتظر أكثر من 3.5 ثانية
    e.respondWith(
      Promise.race([fetch(req), timeout])
        .then(r => { if (r && r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); } return r; })
        .catch(() => caches.match('index.html').then(r => r || caches.match('./')))
    );
    return;
  }
  // باقي الملفات (خطوط، مكتبات): من الكاش فوراً ثم تحديث بالخلفية
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(r => {
        if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});

// الضغط على الإشعار: يرجّع نافذة التطبيق المفتوحة أو يفتح واحدة جديدة
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
