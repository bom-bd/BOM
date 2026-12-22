/* Bangladesh Online Madrasah — সার্ভিস ওয়ার্কার */
const V='bom-v1',SHELL=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return; /* Firebase, Google ফন্ট ইত্যাদি সরাসরি নেটওয়ার্কে যাবে */
 if(r.mode==='navigate'){ /* পেজ: আগে নেটওয়ার্ক (নতুন আপডেট), না পেলে সেভ করা কপি */
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('./',c));return res}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});

/* ===== পুশ নোটিফিকেশন ===== */
self.addEventListener('push',e=>{
 let d={};try{d=e.data.json()}catch(x){}
 const n=d.notification||d.data||{};
 e.waitUntil(self.registration.showNotification(n.title||'বাংলাদেশ অনলাইন মাদরাসা',{body:n.body||'নতুন আপডেট এসেছে',icon:'./icon-192.png'}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
  const c=l.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow('./')}));
});
