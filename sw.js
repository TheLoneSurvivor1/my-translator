// Newest files when online, last copy when offline. Calls to Claude are never cached.
const NAME='my-translator-1',FILES=['./','style.css','app.js','claude.js','manifest.webmanifest','icons/192.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
// Other apps on this site share the cache store, so only this app's old copies are removed.
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('my-translator-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&!font))return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(NAME).then(s=>s.put(e.request,c)))}return r});
  const old=()=>caches.open(NAME).then(s=>s.match(e.request,{ignoreSearch:!font}));
  e.respondWith(font?old().then(r=>r||net()):net().catch(()=>old().then(r=>r||Response.error())));
});
