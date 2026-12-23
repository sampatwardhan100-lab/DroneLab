/* DroneLab offline support.
   App page: newest from the network, saved copy when offline.
   Sounds: saved copy first. If a file in snd/ ever changes, raise the number in SOUNDS. */
const APP='dronelab-app-1',SOUNDS='dronelab-sounds-1';
const SHELL=['./','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png'];
const SND=['bamboo','bass','bowl','cello','choir','clarinet','flute','guitar','halo','harmonium','harp','horn','n-night','n-rain','n-sea','n-stream','n-wind','organ','piano','shimmer','strings','violin','warm'].map(n=>'snd/'+n+'.mp3');

self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  // other apps share this web address, so only DroneLab's own old caches are removed
  for(const k of await caches.keys())if(k.startsWith('dronelab-')&&k!==APP&&k!==SOUNDS)await caches.delete(k);
  await self.clients.claim();
})()));

/* the page asks for this once it is open; replies with how many sounds are saved */
self.addEventListener('message',e=>{
  if(e.data!=='save-sounds')return;
  e.waitUntil((async()=>{
    const c=await caches.open(SOUNDS);let n=0;
    for(const u of SND){try{if(!await c.match(u))await c.add(u);n++}catch(_){}
      e.source?.postMessage({saved:n,total:SND.length})}
  })());
});

self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const here=new URL('./',self.location).href;
  if(u.href.startsWith(here+'snd/'))e.respondWith(caches.open(SOUNDS).then(async c=>{
    const hit=await c.match(u.pathname);if(hit)return hit;
    const res=await fetch(r);if(res.status===200)c.put(u.pathname,res.clone());return res}));
  else if(r.mode==='navigate'&&(u.href.split(/[?#]/)[0]===here||u.pathname.endsWith('/DroneLab/index.html')))e.respondWith((async()=>{
    const c=await caches.open(APP);
    try{const res=await fetch(r);if(res.ok)c.put('./',res.clone());return res}catch(_){return (await c.match('./'))||Response.error()}})());
  else if(u.href.startsWith(here)||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(APP).then(async c=>{
    const hit=await c.match(r),net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res});
    if(hit){net.catch(()=>{});return hit}return net}));
});
