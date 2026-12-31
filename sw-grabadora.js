const C='grabadora-v93';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['grabadora.html','grabadora-instalar.js','grabadora-version.json','manifest-grabadora.json','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==self.location.origin||e.request.destination==='audio'||e.request.destination==='video'||e.request.headers.has('range')||!e.request.url.startsWith('http')||e.request.url.includes('index.html')||e.request.url.includes('audio-seg/')||e.request.url.includes('audio-boletines/')||e.request.url.includes('boletines.json')||e.request.url.includes('grabadora-estados.json'))return;e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match(e.request)))});
async function revisarVersion(){
  try{
    const r=await fetch('grabadora-version.json?ts='+Date.now(),{cache:'no-store'});
    if(!r.ok)return;
    const d=await r.json();
    const version=String(d.version||d.edicion||'');
    if(!version)return;
    const cache=await caches.open(C);
    const previa=await cache.match('nena-version-actual');
    const anterior=previa?await previa.text():'';
    await cache.put('nena-version-actual',new Response(version));
    if(anterior&&anterior!==version){
      await self.registration.showNotification('Noticias con Nena',{
        body:'Ya está la edición nueva. Toca para escucharla.',
        icon:'icon-192.png',badge:'icon-192.png',tag:'nena-'+version,
        data:{url:'grabadora.html?instalar=1&compartido=1&dedicatoria=1&invitado=1'}
      });
    }
  }catch(_){}
}
self.addEventListener('periodicsync',e=>{if(e.tag==='nena-actualizaciones')e.waitUntil(revisarVersion())});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const destino=new URL((e.notification.data&&e.notification.data.url)||'grabadora.html?instalar=1&compartido=1&dedicatoria=1&invitado=1',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c){c.navigate(destino);return c.focus()}}
    return clients.openWindow(destino);
  }));
});
