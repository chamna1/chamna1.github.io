/* 인터넷이 되면 항상 최신 화면을, 끊기면 마지막으로 본 화면을 보여 줍니다. */
const C='nadaum-app-1',PAGES=['/myway/','/retirement-webbook/'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll([...PAGES,'/app.js','/manifest.webmanifest','/icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nadaum-app-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.pathname.endsWith('.pdf'))return;
  const own=u.origin===location.origin&&(PAGES.some(p=>u.pathname.startsWith(p))||/^\/(app\.js|manifest\.webmanifest|icon-192\.png)$/.test(u.pathname)),font=u.href.startsWith('https://cdn.jsdelivr.net/npm/pretendard@');
  if(!own&&!font)return;
  const k=r.mode==='navigate'?u.pathname.replace(/index\.html$/,''):r;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    if(font){const h=await c.match(k);if(h)return h}
    try{const n=await fetch(r);if(n.ok||n.type==='opaque')e.waitUntil(c.put(k,n.clone()));return n}
    catch(x){const h=await c.match(k);if(h)return h;throw x}
  })());
});
