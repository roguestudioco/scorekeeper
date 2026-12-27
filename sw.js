/* works offline: newest version when online, saved copy when not */
const V='scorekeeper-9',FILES=["./", "manifest.webmanifest", "img/chameleon.webp", "img/fivecrowns.webp", "img/flip7.webp", "img/playnine.webp", "img/rummikub.webp", "img/scatter.webp", "img/skipbo.webp", "img/skyjo.webp", "img/sweep.webp", "fonts/figtree.woff2", "fonts/lilita.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x}).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?caches.match('./'):Response.error())))});
