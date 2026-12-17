/* QalaFlow service worker: keeps the site, stop data and the latest reports on the device,
   so pages and the in-browser AI open without internet. The AI model itself is cached by WebLLM. */
var VERSION = 'qf-v15';
var SHELL = [
  './', 'index.html', 'map.html', 'route.html', 'ai.html', 'city.html', 'qr.html',
  'manifest.webmanifest', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/apple-touch-icon.png',
  'assets/style.css', 'assets/common.js', 'assets/i18n.js', 'assets/i18n-kk.js', 'assets/ai-local.js', 'data/stops.json',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
  'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.88/+esm'
];
var STATIC_HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com', 'thumb.wikimedia.org', 'upload.wikimedia.org'];
var TILE_LIMIT = 600;

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){
    return Promise.all(SHELL.map(function(u){ return c.add(u).catch(function(){}); }));
  }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    // A new version drops every saved copy of the site, so nobody keeps an outdated page
    return Promise.all(keys.filter(function(k){ return k.indexOf('qf-') === 0 && k !== VERSION && k !== 'qf-tiles'; })
      .map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

function offlineCopy(res){
  var h = new Headers(res.headers); h.set('X-QF-Offline', '1');
  return res.blob().then(function(b){ return new Response(b, {status:res.status, statusText:res.statusText, headers:h}); });
}

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);

  // Live data: network first, last known copy when offline
  if(url.origin === location.origin && url.pathname.indexOf('/api/') === 0){
    e.respondWith(fetch(req).then(function(res){
      if(res.ok){ var copy = res.clone(); caches.open('qf-api').then(function(c){ c.put(req, copy); }); }
      return res;
    }).catch(function(){
      return caches.open('qf-api').then(function(c){ return c.match(req); }).then(function(hit){
        return hit ? offlineCopy(hit) : new Response(JSON.stringify({error:'offline', reports:[], reviews:[]}), {status:503, headers:{'Content-Type':'application/json'}});
      });
    }));
    return;
  }

  // Map tiles: keep the ones already seen, so a familiar area still shows offline
  if(url.hostname === 'tile.openstreetmap.org'){
    e.respondWith(caches.open('qf-tiles').then(function(c){
      return c.match(req).then(function(hit){
        var net = fetch(req).then(function(res){
          if(res.ok){ c.put(req, res.clone()); c.keys().then(function(k){ if(k.length > TILE_LIMIT) k.slice(0, k.length - TILE_LIMIT).forEach(function(x){ c.delete(x); }); }); }
          return res;
        }).catch(function(){ return hit; });
        return hit || net;
      });
    }));
    return;
  }

  // Site pages and scripts: fresh from the network when online, saved copy when offline
  if(url.origin === location.origin){
    e.respondWith(fetch(req).then(function(res){
      if(res.ok){ var copy = res.clone(); caches.open(VERSION).then(function(c){ c.put(req, copy); }); }
      return res;
    }).catch(function(){
      return caches.open(VERSION).then(function(c){ return c.match(req, {ignoreSearch:true}); })
        .then(function(hit){ return hit || caches.match('index.html'); });
    }));
    return;
  }

  // Libraries, fonts, photos: answer from the device at once, refresh in the background
  if(STATIC_HOSTS.indexOf(url.hostname) !== -1){
    e.respondWith(caches.open(VERSION).then(function(c){
      return c.match(req, {ignoreSearch:url.origin === location.origin && url.pathname.slice(-5) === '.html'}).then(function(hit){
        var net = fetch(req).then(function(res){ if(res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(function(){ return hit; });
        return hit || net;
      });
    }));
  }
});
