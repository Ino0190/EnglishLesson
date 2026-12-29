/* オフラインでも開けるようにする。
   ふだんはネットの最新版を使い、つながらないとき・遅いときだけ、端末に保存した版を使う。
   index.html や data.js を直しても、このファイルを直す必要はない（保存した版も自動で新しくなる）。 */
const PREFIX = 'english-lesson-';          // 同じ github.io のほかのアプリの保存分には触らない
const CACHE  = PREFIX + 'v2';
const HOME   = new URL('./', self.registration.scope).href;
const FILES  = [HOME, ...['data.js','grammar-feedback.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png']
  .map(f => new URL(f, HOME).href)];
const PAGE_WAIT = 4000;                    // 画面は、4秒待っても届かなければ保存した版で開く
let pageFromCache = false;                 // 画面を保存した版で開いたら、データも保存した版にそろえる

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, {cache:'no-cache'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  const u = new URL(e.request.url); u.search = ''; u.hash = '';
  const key = u.href === HOME + 'index.html' ? HOME : u.href;
  if(!FILES.includes(key)) return;         // 知らないファイルは、ブラウザにまかせる
  e.respondWith(answer(e, key));
});

async function answer(e, key){
  const cache = await caches.open(CACHE), saved = await cache.match(key), isPage = key === HOME;
  let copy = null;
  const net = fetch(key, {cache:'no-cache'}).then(r => {
    if(!r.ok) throw new Error('HTTP ' + r.status);
    copy = cache.put(key, r.clone());      // 保存に失敗しても（空きがないなど）、画面はそのまま出す
    return r;
  });
  e.waitUntil(net.then(() => copy).catch(() => {}));   // 保存した版で開いたときも、裏で新しい版に入れ替えておく
  if(!saved){ if(isPage) pageFromCache = false; return net; }
  const wait = isPage ? PAGE_WAIT : pageFromCache ? 0 : null;
  const late = wait === null ? [] : [new Promise(ok => setTimeout(ok, wait, null))];
  const r = await Promise.race([net.catch(() => null), ...late]);
  if(isPage) pageFromCache = !r;
  return r || saved;
}
