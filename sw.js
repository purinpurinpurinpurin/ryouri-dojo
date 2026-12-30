// 電波がない時でも動くように、アプリのファイルをスマホの中に控えておく仕組み。
// アプリや問題を直したら VERSION の数字を上げる(スマホ側が新しい物を取り直す)。
const VERSION = 12;
const CACHE = 'ryouri-dojo-v' + VERSION;
const FILES = [
  './', './index.html', './manifest.json', './js/logic.js', './data/lessons.js', './data/ratios.js', './data/sauces.js', './data/dishes.js', './data/dishes2.js', './data/dishes3a.js', './data/dishes3b.js', './data/dishes3c.js', './data/dishes3d.js', './data/dishes3e.js', './data/dishes3f.js', './data/dishes3g.js', './data/dishes3h.js', './data/dishes3i.js', './data/dishes3j.js', './data/dishes4a.js', './data/dishes4b.js', './data/dishes4c.js', './data/dishes4d.js', './data/dishes4e.js', './data/dishes4f.js', './data/dishes4g.js', './data/dishes4h.js', './data/dishes4i.js', './data/dishes4j.js', './data/dishes4k.js', './data/dishes5a.js', './data/dishes5b.js', './data/dishes5c.js', './data/dishes5d.js', './data/dishes5e.js', './data/dishes5f.js', './data/dishes5g.js', './data/quiz.js', './data/quiz_more1.js', './data/quiz_more2.js', './data/quiz_more3.js', './data/quiz_more4.js', './data/quiz_more5.js', './data/quiz_more6.js', './data/quiz_more7.js', './data/quiz_more8.js', './data/quiz_more9.js', './data/quiz_more10.js', './data/quiz_more11.js', './data/quiz_more12.js', './data/quiz_more13.js', './data/quiz_more14.js', './data/quiz_more15.js', './data/quiz_more16.js', './data/quiz_more17.js', './data/quiz_more18.js', './data/quiz_more19.js', './data/quiz_more20.js', './data/quiz_more21.js', './data/quiz_more22.js', './data/quiz_more23.js', './data/quiz_more24.js', './data/quiz_more25.js', './data/quiz_more26.js', './data/quiz_more27.js', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  // 全部そろって取れた時だけ新しい版にする。電波が弱くて1つでも失敗したら、
  // 今の控えをそのまま使い続ける(次に開いた時にまた取り直す)
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k.startsWith('ryouri-dojo-') && k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

// 控えがあればすぐそれを出す(電波がなくても・遅くても待たない)。
// 電波があれば裏で新しい物に入れ替えておく
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => {
      if (res && res.ok) c.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    if (res) return res;
    if (req.mode === 'navigate') return (await c.match('./index.html')) || Response.error();
    return Response.error();
  }));
});
