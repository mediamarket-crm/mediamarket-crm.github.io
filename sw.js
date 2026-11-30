/* Media Market CRM: makes the site installable and opens it offline.
   Pages are always fetched fresh from the network first; the saved copy is used only when there is no internet. */
var C='mm-crm-v1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['/','/manifest.webmanifest','/icon-192.png']).catch(function(){});}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put('/',cp);});return res;}).catch(function(){return caches.match('/');}));return;}
e.respondWith(fetch(r).catch(function(){return caches.match(r);}));});
