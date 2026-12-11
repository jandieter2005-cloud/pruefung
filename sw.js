/* HSS Prüf-App: Offline-Speicher. Bei jedem Update VERSION erhöhen. */
const VERSION='hss-pruefapp-1.16';
const FILES=['./','index.html','fonts.css','manifest.webmanifest','hss-logo.png','icon.svg','apple-touch-icon.png','icon-192.png','icon-512.png','lib/html2canvas-pro.min.js','lib/jspdf.umd.min.js','fonts/Archivo-600-latin-ext.woff2','fonts/Archivo-600-latin.woff2','fonts/Archivo-800-latin-ext.woff2','fonts/Archivo-800-latin.woff2','fonts/AtkinsonHyperlegible-400-latin-ext.woff2','fonts/AtkinsonHyperlegible-400-latin.woff2','fonts/AtkinsonHyperlegible-700-latin-ext.woff2','fonts/AtkinsonHyperlegible-700-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{if(!f.startsWith('lib/'))throw new Error('fehlt: '+f)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>caches.match('index.html'))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
