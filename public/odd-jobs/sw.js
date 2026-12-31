const root=self.registration.scope;
const prefix='oops-arcade:'+root+':';
const key=prefix+'v20';
const assets=['index.html','icon-192.png','icon-512.png','game.webmanifest'].map(file=>new URL(file,root).href);
self.addEventListener('install',event=>event.waitUntil(
  caches.open(key).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||(!assets.includes(req.url)&&req.url!==root))return;
  event.respondWith((async()=>{
    const cache=await caches.open(key);
    try{
      const response=await fetch(req);
      if(response.ok&&req.url!==root)await cache.put(req,response.clone());
      return response;
    }catch(err){return await cache.match(req.url===root?assets[0]:req)||Response.error()}
  })());
});
