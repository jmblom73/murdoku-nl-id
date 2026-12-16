// offline: alles wordt na het eerste bezoek bewaard
const P='murdoku-nlid-',V=P+'v29';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
const LATER=['menu-muziek.mp3']; // filmpjes zitten nu in index.html
const fresh=l=>l.map(u=>new Request(u,{cache:'reload'}));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(fresh(CORE)).then(()=>c.addAll(fresh(LATER)).catch(()=>{}))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&(k.startsWith(P)||/^murdoku-v\d/.test(k))).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin===location.origin&&!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 if(u.pathname.endsWith('manifest.webmanifest')){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok)caches.open(V).then(c=>c.put(r,res.clone()));return res}).catch(()=>caches.match(r,{cacheName:V})));return}
 if(r.headers.get('range')){e.respondWith(caches.match(r.url,{cacheName:V}).then(m=>m||fetch(r)));return}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>c.match('index.html')))))});
