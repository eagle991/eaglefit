'use strict';
const CACHE='eaglefit-shell-v3.1';
const VERSION='3.1', SHELL='./index.html?v='+VERSION;
const FILES=[SHELL,'./style.css?v='+VERSION,'./data.js?v='+VERSION,'./catalog.js?v='+VERSION,'./timer.js?v='+VERSION,'./app.js?v='+VERSION,'./progress.js?v='+VERSION,'./manifest.webmanifest?v='+VERSION,'./icon.svg?v='+VERSION,'./icon-192.png?v='+VERSION,'./icon-192.png','./icon-512.png','./art/hero.svg','./art/strength.svg','./art/cardio.svg','./art/mobility.svg','./art/walk.svg','./art/nutrition.svg'];
const SCOPE=new URL(self.registration.scope), absolute=f=>new URL(f,SCOPE).href, ASSETS=new Set(FILES.map(absolute));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(absolute(f),{cache:'reload',credentials:'same-origin'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eaglefit-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==SCOPE.origin)return;
  if(r.mode==='navigate'&&(u.pathname===SCOPE.pathname||u.pathname===new URL('./index.html',SCOPE).pathname)){
    e.respondWith(fetch(r,{cache:'reload'}).catch(()=>caches.open(CACHE).then(c=>c.match(absolute(SHELL))).then(cached=>cached||new Response('EagleFit: откройте приложение при наличии интернета.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}}))));return;
  }
  if(!ASSETS.has(u.href))return;
  e.respondWith(caches.open(CACHE).then(async c=>{const cached=await c.match(r);return cached||fetch(r,{cache:'reload'})}));
});
