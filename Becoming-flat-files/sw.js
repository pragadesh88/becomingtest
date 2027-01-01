const V='becoming-v9',FILES=['./','index.html','manifest.webmanifest','jspdf.umd.min.js','fonts.css','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png',
'inter-latin-400-normal.woff2','inter-latin-500-normal.woff2','inter-latin-600-normal.woff2','inter-latin-700-normal.woff2','fredoka-latin-500-normal.woff2','fredoka-latin-600-normal.woff2','fredoka-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const html=r.mode==='navigate'||/(\/|index\.html)$/.test(new URL(r.url).pathname);
  if(html){e.respondWith(fetch(r,{cache:'no-cache'}).then(n=>{const cp=n.clone();caches.open(V).then(c=>c.put('index.html',cp));return n}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(n=>{const cp=n.clone();caches.open(V).then(x=>x.put(r,cp));return n}).catch(()=>caches.match('index.html'))))});
