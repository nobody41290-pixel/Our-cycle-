const CACHE='our-cycle-v21';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(['./','index.html','ourcycle-extras.js','together.js','more.js','cards.js','levels.js','you-and-i-redesign.css','you-and-i-theme-refresh.css','confetti.js','InterVariable.woff2','content.js','poop.js','ui.js','home.js','games.js','manifest.json','icon-kiss.png'].map(f=>c.add(f)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin&&!/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(e.request.url))return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r});
if(!hit)return net;return Promise.race([net,new Promise(done=>setTimeout(()=>done(hit),3000))]).catch(()=>hit)}))});
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('You and I',{body:'🔴 You have something new',icon:'icon-kiss.png',tag:'oc',renotify:true})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(w=>w[0]?w[0].focus():self.clients.openWindow('./')))});
