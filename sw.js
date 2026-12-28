// Қолданба қабығы сақталады, сондықтан интернетсіз де ашылады. Ән мен іздеу желіден алынады.
const V='auen-1';
const SHELL=['./','index.html','style.css','app.js','catalog.json','kui.json','manifest.webmanifest','icons/192.png','fonts/onest_bold.ttf','fonts/golos_text_regular.ttf','fonts/golos_text_medium.ttf','fonts/golos_text_semibold.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('auen-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // Алдымен желі: жаңа нұсқа бірден көрінеді; желі жоқ болса, сақталғаны
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
