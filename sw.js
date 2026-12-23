// rede primeiro (pega versão nova); sem internet, usa a cópia salva
const C='jarvis';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icone-192.png','icone-512.png']))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
