/* QalaFlow — общий код страниц: шапка, данные об остановках, отметки, поиск, карта. */
(function(){
  'use strict';
  var PAGES = [
    ['index.html', 'Главная'],
    ['map.html', 'Карта давки'],
    ['route.html', 'Без давки'],
    ['ai.html', 'ИИ-помощник'],
    ['city.html', 'Для города'],
    ['qr.html', 'QR-таблички']
  ];
  var QF = window.QF = {};
  var I = window.QF_I18N || {lang:'ru', locale:'ru-RU', t:function(x){ return x; }, set:function(){}, start:function(){}};
  QF.t = I.t; QF.lang = I.lang; QF.locale = I.locale;

  // ---------- Theme ----------
  function systemDark(){ return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches; }
  QF.theme = function(){ return document.documentElement.dataset.theme || (systemDark() ? 'dark' : 'light'); };
  QF.setTheme = function(t){
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('qf_theme', t); } catch(e){}
    var b = document.getElementById('themeBtn'); if(b) paintThemeBtn(b);
  };
  // Line icons drawn with SVG, so every phone shows the same thing instead of its own emoji
  var ICON = {
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
    moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    close:'<path d="M6 6l12 12M18 6L6 18"/>',
    install:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    down:'<path d="M7 10l5 5 5-5"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
    stop:'<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" stroke="none"/>'
  };
  QF.icon = function(name, size){
    return '<svg class="ico" viewBox="0 0 24 24" width="' + (size || 18) + '" height="' + (size || 18) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>';
  };
  function paintThemeBtn(b){
    var dark = QF.theme() === 'dark';
    b.innerHTML = QF.icon(dark ? 'sun' : 'moon');
    b.setAttribute('aria-label', QF.t(dark ? 'Светлая тема' : 'Тёмная тема'));
    b.title = b.getAttribute('aria-label');
  }

  QF.esc = function(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  QF.hhmm = function(t){ return new Date(t).toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit', hour12:false}); };
  QF.ago = function(t){ var m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'только что' : m + ' мин назад'; };
  QF.dist = function(a, b){
    var R = 6371000, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    var x = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(a.lat*r) * Math.cos(b.lat*r) * Math.sin(dLon/2) * Math.sin(dLon/2);
    return 2 * R * Math.asin(Math.sqrt(x));
  };
  QF.walkMin = function(m){ return Math.max(1, Math.round(m / 75)); };
  // Stops without a name in OpenStreetMap are labelled by the street they stand on
  QF.stopName = function(s){ return s && s.name ? s.name : 'Остановка без названия' + (s && s.street ? ' · ' + s.street : ''); };
  QF.$ = function(id){ return document.getElementById(id); };
  QF.plural = function(n, f){ var a = Math.abs(n) % 100, b = a % 10; return f[(a > 10 && a < 20) ? 2 : b === 1 ? 0 : (b >= 2 && b <= 4) ? 1 : 2]; };

  // ---------- Chrome ----------
  QF.chrome = function(){
    var here = location.pathname.split('/').pop() || 'index.html';
    if(QF.demo && !document.getElementById('demoBar')){
      var bar = document.createElement('div'); bar.id = 'demoBar'; bar.className = 'demo-bar'; bar.setAttribute('role', 'status');
      bar.innerHTML = '<i aria-hidden="true"></i><span><b>Пример данных</b> <span>Часть отметок придумана для показа</span></span><button type="button">Выключить</button>';
      bar.querySelector('button').onclick = function(){ QF.setDemo(false); };
      document.body.appendChild(bar);
    }
    var head = document.getElementById('site-head');
    if(head){
      head.className = 'site-head';
      head.innerHTML = '<div class="wrap"><a class="logo" href="index.html" aria-label="QalaFlow — на главную"><span class="logo-plate" aria-hidden="true">QF</span><span class="logo-word">Qala<span>Flow</span></span></a><nav class="nav" aria-label="Разделы сайта">' +
        PAGES.map(function(p){ return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : '') + '>' + p[1] + '</a>'; }).join('') +
        '</nav><span class="head-live" id="headLive"><i></i><span>подключение…</span></span>' +
        '<div class="head-tools"><button class="tool-btn install-btn hidden" id="installBtn" type="button" aria-label="Установить приложение" title="Установить приложение">' + QF.icon('install') + '</button><div class="lang-menu"><button class="tool-btn" id="langBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Сменить язык">' +
        ({ru:'РУС', kk:'ҚАЗ', en:'ENG'})[QF.lang] + QF.icon('down', 14) + '</button><div class="lang-list hidden" id="langList" role="menu">' +
        [['kk', 'Қазақша'], ['ru', 'Русский'], ['en', 'English']].map(function(l){ return '<button type="button" role="menuitem" data-l="' + l[0] + '" data-noi18n' + (l[0] === QF.lang ? ' aria-current="true"' : '') + '>' + l[1] + '</button>'; }).join('') +
        '</div></div><button class="tool-btn" id="themeBtn" type="button"></button>' +
        '<button class="tool-btn burger" id="burger" type="button" aria-label="Меню" aria-expanded="false">' + QF.icon('menu', 20) + '</button></div></div>';
      var bg = document.getElementById('burger');
      bg.onclick = function(e){ e.stopPropagation(); var open = head.classList.toggle('open'); bg.setAttribute('aria-expanded', open); bg.innerHTML = QF.icon(open ? 'close' : 'menu', 20); };
      document.addEventListener('click', function(e){ if(!e.target.closest('.nav') && head.classList.contains('open')){ head.classList.remove('open'); bg.setAttribute('aria-expanded', 'false'); bg.innerHTML = QF.icon('menu', 20); } });
      var lb = document.getElementById('langBtn'), ll = document.getElementById('langList');
      lb.onclick = function(e){ e.stopPropagation(); var open = ll.classList.toggle('hidden') === false; lb.setAttribute('aria-expanded', open); };
      ll.onclick = function(e){ var b = e.target.closest('button[data-l]'); if(b && b.dataset.l !== QF.lang) I.set(b.dataset.l); };
      document.addEventListener('click', function(){ ll.classList.add('hidden'); lb.setAttribute('aria-expanded', 'false'); });
      var tb = document.getElementById('themeBtn'); paintThemeBtn(tb);
      tb.onclick = function(){ QF.setTheme(QF.theme() === 'dark' ? 'light' : 'dark'); };
    }
    var foot = document.getElementById('site-foot');
    if(foot){
      foot.className = 'site-foot';
      var L = function(h, t){ return '<li><a href="' + h + '">' + t + '</a></li>'; };
      foot.innerHTML = '<div class="wrap foot-grid">' +
        '<div class="foot-brand"><a class="logo" href="index.html"><span class="logo-plate" aria-hidden="true">QF</span><span class="logo-word">Qala<span>Flow</span></span></a>' +
          '<p>Давка на остановках Астаны по отметкам пассажиров: помогает людям сесть свободно, а городу — увидеть, где не хватает автобусов.</p>' +
          '<div class="foot-badges"><span>Работает офлайн</span><span>ИИ на устройстве</span><span>Қаз · Рус · Eng</span></div>' +
          '<p class="foot-install hidden" id="iosInstall">На iPhone: «Поделиться» → «На экран «Домой»», и QalaFlow откроется как приложение.</p></div>' +
        '<div><b>Пассажирам</b><ul>' + L('map.html', 'Карта давки') + L('route.html', 'Без давки') + L('ai.html', 'ИИ-помощник') + '</ul></div>' +
        '<div><b>Городу</b><ul>' + L('city.html', 'Для города') + L('qr.html', 'QR-таблички') + '</ul></div>' +
        '<div><b>Данные</b><ul><li><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Остановки: участники OpenStreetMap</a></li>' +
          '<li><a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Фото: Wikimedia Commons</a></li><li>Отметки о давке оставляют пассажиры</li></ul></div>' +
        '</div><div class="wrap foot-bottom"><span>© 2026 QalaFlow · Астана</span><span>Сделано для хакатона</span></div>';
    }
  };
  QF.setLive = function(online){
    var el = document.getElementById('headLive'); if(!el) return;
    el.classList.toggle('off', !online);
    el.lastChild.textContent = online ? 'онлайн · ' + QF.hhmm(Date.now()) : 'офлайн';
  };

  // ---------- Stops ----------
  var stopsPromise = null;
  QF.loadStops = function(){
    if(!stopsPromise){
      // OpenStreetMap stops plus the ones passengers added because they were missing from the map
      var extra = fetch('api/stops', {cache:'no-store'}).then(function(r){ return r.json(); }).then(function(d){ return d.stops || []; }).catch(function(){ return []; });
      stopsPromise = Promise.all([fetch('data/stops.json').then(function(r){ return r.json(); }), extra]).then(function(res){
        var list = res[0].stops.map(function(a){ return {id:a[0], lat:a[1], lon:a[2], name:a[3], refs:a[4], street:a[5] || '', alias:a[6] || []}; });
        var data = {list:list, byId:{}};
        list.forEach(function(s){ data.byId[s.id] = s; });
        res[1].forEach(function(u){ QF.addToStops(data, u); });
        return data;
      });
    }
    return stopsPromise;
  };
  QF.addToStops = function(data, u){
    if(data.byId[u.id]) return data.byId[u.id];
    var s = {id:u.id, lat:u.lat, lon:u.lon, name:u.name, refs:[], street:'', alias:[], user:true};
    data.list.push(s); data.byId[s.id] = s; return s;
  };
  // Adds a stop that OpenStreetMap doesn't have; if one already stands on that spot, the server returns it instead
  QF.addStop = function(lat, lon, name){
    return QF.api('/api/stops', {lat:lat, lon:lon, name:name}).then(function(u){
      return QF.loadStops().then(function(d){ var s = d.byId[u.id] || QF.addToStops(d, u); s.existing = !!u.existing; return s; });
    });
  };
  QF.nearest = function(list, p, n, maxM){
    return list.map(function(s){ return {s:s, d:QF.dist(p, s)}; })
      .filter(function(o){ return maxM == null || o.d <= maxM; })
      .sort(function(a, b){ return a.d - b.d; }).slice(0, n || 5);
  };

  // ---------- Reports ----------
  QF.online = true;
  function localLoad(){ try { return JSON.parse(localStorage.getItem('qf_reports') || '[]'); } catch(e){ return []; } }
  function localSave(list){ try { localStorage.setItem('qf_reports', JSON.stringify(list.slice(-3000))); } catch(e){} }
  // ---------- Demo mode: made-up reports so the site can be shown before real passengers use it ----------
  // Turned on by a button, clearly marked on every page, never sent to the server.
  try { QF.demo = localStorage.getItem('qf_demo') === '1'; } catch(e){ QF.demo = false; }
  // Any button with data-demo switches the demo on or off
  document.addEventListener('click', function(e){ var b = e.target.closest('[data-demo]'); if(b) QF.setDemo(!QF.demo); });
  function paintDemoButtons(){ document.querySelectorAll('[data-demo]').forEach(function(b){ b.textContent = QF.demo ? 'Выключить пример' : 'Показать пример данных'; }); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintDemoButtons); else paintDemoButtons();
  QF.setDemo = function(on){ try { localStorage.setItem('qf_demo', on ? '1' : '0'); } catch(e){} location.reload(); };
  var demoP = null, DEMO_DAYS = 14;
  function rng(seed){ return function(){ seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
  function demoSet(){
    return demoP || (demoP = QF.loadStops().then(function(d){
      var r = rng(20261215), pick = function(a){ return a[Math.floor(r() * a.length)]; };
      var central = d.list.filter(function(s){ return !s.user && s.lat > 51.08 && s.lat < 51.19 && s.lon > 71.36 && s.lon < 71.50; });
      var named = central.filter(function(s){ return s.name; });
      var shuffled = named.map(function(s){ return [r(), s]; }).sort(function(a, b){ return a[0] - b[0]; }).map(function(x){ return x[1]; });
      var hot = shuffled.slice(0, 28), calm = shuffled.slice(28, 70);
      var ROUTES = ['10', '12', '18', '21', '28', '32', '37', '40', '46', '54', '61'];
      var out = [], now = Date.now(), day0 = new Date(); day0.setHours(0, 0, 0, 0);
      function lambda(h, we, isHot){
        var v = !isHot ? .25 : (h >= 7 && h < 9.5) ? 2.2 : (h >= 17 && h < 19.5) ? 2 : (h >= 12 && h < 14) ? .6 : .25;
        return we ? v * .4 : v;
      }
      function add(s, t, isHot, peak){
        var x = r(), type = !isHot ? (x < .8 ? 'free' : 'wait') : peak ? (x < .55 ? 'refused' : x < .85 ? 'wait' : 'free') : (x < .2 ? 'refused' : x < .5 ? 'wait' : 'free');
        var route = type === 'wait' && r() < .5 ? '' : (s.refs && s.refs.length ? pick(s.refs) : pick(ROUTES));
        var o = {stop:s.id, type:type, route:route, t:Math.round(t), demo:true};
        if(type === 'refused' && r() < .05) o.access = true;
        out.push(o);
      }
      for(var dd = DEMO_DAYS; dd >= 0; dd--){
        var day = day0.getTime() - dd * 86400000, we = QF.isWeekend(new Date(day));
        for(var k = 0; k < 34; k++){
          var h = 6 + k / 2, t0 = day + h * 3600000; if(t0 > now) break;
          hot.concat(calm).forEach(function(s, i){
            var isHot = i < hot.length, l = lambda(h, we, isHot), n = Math.floor(l + r());
            for(var j = 0; j < n; j++){ var t = t0 + r() * 1800000; if(t <= now) add(s, t, isHot, l >= 1); }
          });
        }
      }
      // The last 45 minutes are always busy, so the demo looks alive at any time of day
      hot.forEach(function(s, i){ var n = i < 10 ? 3 : 1; for(var j = 0; j < n; j++) add(s, now - r() * 2700000, true, true); });
      calm.slice(0, 15).forEach(function(s){ add(s, now - r() * 2700000, false, false); });
      return out;
    }));
  }
  function withDemo(promise, keep){
    if(!QF.demo) return promise;
    return Promise.all([promise, demoSet()]).then(function(x){ return x[0].concat(x[1].filter(keep)); });
  }
  QF.getReports = function(hours){
    var since = Date.now() - (hours || 3) * 3600000;
    return withDemo(realReports(hours), function(r){ return r.t >= since; });
  };
  function realReports(hours){
    return fetch('/api/reports?hours=' + (hours || 3), {cache:'no-store'})
      .then(function(r){ if(!r.ok) throw 0; var off = r.headers.get('X-QF-Offline') === '1'; return r.json().then(function(d){ return {d:d, off:off}; }); })
      .then(function(x){
        QF.online = !x.off; QF.setLive(!x.off);
        // Offline: the last saved server data plus reports made on this device meanwhile
        if(x.off){ var since = Date.now() - (hours || 3) * 3600000; return x.d.reports.concat(localLoad().filter(function(r){ return r.t >= since; })); }
        syncLocal();
        return x.d.reports;
      })
      .catch(function(){
        QF.online = false; QF.setLive(false);
        var since = Date.now() - (hours || 3) * 3600000;
        return localLoad().filter(function(r){ return r.t >= since; });
      });
  }
  // Reports made offline are sent to the server once the connection is back
  var syncing = false;
  function syncLocal(){
    var pending = localLoad(); if(!pending.length || syncing) return;
    syncing = true;
    Promise.all(pending.map(function(r){
      return fetch('/api/reports', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({stop:r.stop, type:r.type, route:r.route || '', access:!!r.access})})
        .then(function(res){ return res.ok || res.status === 400 || res.status === 429; }).catch(function(){ return false; });
    })).then(function(ok){
      localSave(pending.filter(function(r, i){ return !ok[i]; }));
    }).then(function(){ syncing = false; });
  }
  QF.postReport = function(item){
    if(!QF.online){
      item.t = Date.now(); var all = localLoad(); all.push(item); localSave(all);
      return Promise.resolve(item);
    }
    return fetch('/api/reports', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(item)})
      .then(function(r){ return r.json().then(function(d){ if(!r.ok) throw new Error(d.error || 'Не получилось отправить'); return d; }); });
  };
  QF.api = function(path, body){
    var opt = body ? {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)} : {cache:'no-store'};
    return fetch(path, opt).then(function(r){ return r.json().then(function(d){ if(!r.ok) throw new Error(d.error || 'Ошибка сервера'); return d; }); });
  };

  QF.inWindow = function(reports, minutes){ var since = Date.now() - minutes * 60000; return reports.filter(function(r){ return r.t >= since; }); };
  QF.stats = function(list){
    var m = {};
    list.forEach(function(r){
      var s = m[r.stop] || (m[r.stop] = {refused:0, wait:0, free:0, access:0, routes:{}, last:0});
      s[r.type]++; s.last = Math.max(s.last, r.t); if(r.access) s.access++;
      if(r.route){ var q = s.routes[r.route] || (s.routes[r.route] = {refused:0, wait:0, free:0}); q[r.type]++; }
    });
    return m;
  };
  QF.score = function(s){ return s ? s.refused * 2 + s.wait : 0; };
  QF.level = function(s){
    var v = QF.score(s);
    if(!v && s && s.free) return {key:'free', name:'Есть места', color:'#12C27A'};
    if(!v) return {key:'none', name:'Нет отметок', color:'#7C878F'};
    if(v >= 6) return {key:'hot', name:'Давка', color:'#E5442C'};
    return {key:'some', name:'Тесно', color:'#F29A00'};
  };
  QF.pill = function(s){ var l = QF.level(s); return '<span class="pill lv-' + l.key + '"><i></i>' + l.name + '</span>'; };
  QF.countText = function(s){
    if(!s) return 'отметок нет';
    var p = [];
    if(s.refused) p.push(s.refused + ' не влезли');
    if(s.access) p.push(s.access + ' с коляской или на костылях');
    if(s.wait) p.push(s.wait + ' ждут >25 мин');
    if(s.free) p.push(s.free + ' сели свободно');
    return p.join(' · ');
  };

  // ---------- Weather in Astana (Open-Meteo, free, no key; only the city's coordinates are sent) ----------
  var wxP = null;
  var WX_KIND = function(c){ return c >= 95 ? 'гроза' : (c >= 71 && c <= 77) || c === 85 || c === 86 ? 'снег' : (c >= 61 && c <= 67) || (c >= 80 && c <= 82) ? 'дождь' : c >= 51 && c <= 57 ? 'морось' : c === 45 || c === 48 ? 'туман' : c >= 2 ? 'облачно' : 'ясно'; };
  QF.weather = function(){
    return wxP || (wxP = fetch('https://api.open-meteo.com/v1/forecast?latitude=51.13&longitude=71.43&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia%2FAlmaty')
      .then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(d){
        var c = d.current, w = {temp:Math.round(c.temperature_2m), feels:Math.round(c.apparent_temperature), wind:Math.round(c.wind_speed_10m), code:c.weather_code};
        w.kind = WX_KIND(w.code); w.snow = w.kind === 'снег';
        // How the weather changes crowding: in hard frost nobody lets a bus go by, snow and wind stretch intervals
        w.note = w.feels <= -25 ? 'Сильный мороз: на остановках никто не пропускает автобус, поэтому давка сильнее обычного. Если можно, выходите раньше.'
          : w.snow || w.wind >= 40 ? 'Снег и ветер: автобусы задерживаются, интервалы длиннее, на остановках собирается больше людей.'
          : w.feels <= -15 ? 'Мороз: люди садятся в первый же автобус, в час пик теснее обычного.'
          : w.kind === 'дождь' ? 'Дождь: больше людей едут на автобусе, в час пик теснее.' : '';
        w.level = w.feels <= -25 || w.snow || w.wind >= 40 ? 'hard' : w.note ? 'soft' : 'ok';
        return w;
      }).catch(function(){ wxP = null; return null; }));
  };
  function deg(v){ return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '°'; }
  QF.deg = deg;
  QF.weatherHTML = function(w, withNote){
    if(!w) return '';
    return '<div class="wx wx-' + w.level + '"><span class="wx-t">' + deg(w.temp) + '</span><span class="wx-d"><b>' + w.kind + '</b>' +
      '<span><span>ощущается как</span> ' + deg(w.feels) + ', <span>ветер</span> ' + w.wind + ' <span>км/ч</span></span></span></div>' +
      (withNote && w.note ? '<p class="wx-note">' + w.note + '</p>' : '');
  };

  // ---------- Install as an app (Android/desktop Chrome offer it; iPhone needs the Share menu) ----------
  var installEvt = null;
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault(); installEvt = e;
    var b = document.getElementById('installBtn'); if(b) b.classList.remove('hidden');
  });
  window.addEventListener('appinstalled', function(){ var b = document.getElementById('installBtn'); if(b) b.classList.add('hidden'); });
  document.addEventListener('click', function(e){
    if(!e.target.closest('#installBtn') || !installEvt) return;
    installEvt.prompt(); installEvt.userChoice.then(function(){ installEvt = null; document.getElementById('installBtn').classList.add('hidden'); });
  });
  function iosHint(){
    var standalone = window.navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    var el = document.getElementById('iosInstall'); if(el && ios && !standalone) el.classList.remove('hidden');
  }

  // ---------- Saved stops ----------
  QF.favs = function(){ try { return JSON.parse(localStorage.getItem('qf_favs') || '[]'); } catch(e){ return []; } };
  QF.isFav = function(id){ return QF.favs().indexOf(id) !== -1; };
  QF.toggleFav = function(id){
    var f = QF.favs(), i = f.indexOf(id);
    if(i === -1) f.unshift(id); else f.splice(i, 1);
    try { localStorage.setItem('qf_favs', JSON.stringify(f.slice(0, 12))); } catch(e){}
    return i === -1;
  };

  // ---------- Forecast from accumulated reports ----------
  QF.getHistory = function(ids){
    if(!ids.length) return Promise.resolve([]);
    var set = {}; ids.forEach(function(i){ set[i] = 1; });
    return withDemo(realHistory(ids), function(r){ return set[r.stop]; });
  };
  function realHistory(ids){
    return fetch('/api/history?stops=' + ids.slice(0, 20).join(','), {cache:'no-store'})
      .then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(d){ return d.reports; })
      .catch(function(){ var set = {}; ids.forEach(function(i){ set[i] = 1; }); return localLoad().filter(function(r){ return set[r.stop]; }); });
  }
  var SLOT0 = 6 * 60, SLOTS = 34; // 06:00–23:00, by 30 minutes
  function slotOf(d){ var m = d.getHours() * 60 + d.getMinutes() - SLOT0; return m < 0 || m >= SLOTS * 30 ? -1 : Math.floor(m / 30); }
  QF.slotLabel = function(i){ var m = SLOT0 + i * 30; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  QF.isWeekend = function(d){ var g = d.getDay(); return g === 0 || g === 6; };
  QF.forecast = function(list, when){
    when = when || new Date();
    var we = QF.isWeekend(when), bad = [], ok = [], n = 0;
    for(var i = 0; i < SLOTS; i++){ bad.push(0); ok.push(0); }
    var first = Infinity;
    list.forEach(function(r){
      var d = new Date(r.t); if(QF.isWeekend(d) !== we) return;
      var k = slotOf(d); if(k < 0) return;
      n++; first = Math.min(first, r.t);
      if(r.type === 'free') ok[k]++; else bad[k] += r.type === 'refused' ? 2 : 1;
    });
    var days = 0;
    if(n){ for(var t = new Date(first); t <= when; t = new Date(t.getTime() + 86400000)){ if(QF.isWeekend(t) === we) days++; } }
    days = Math.max(1, days);
    var slots = bad.map(function(b, i){ var v = b / days; return {i:i, v:v, ok:ok[i], lv: v >= 3 ? 'hot' : v >= 1 ? 'some' : (ok[i] ? 'free' : 'none')}; });
    var now = slotOf(when);
    var worst = slots.slice().sort(function(a, b){ return b.v - a.v; })[0];
    var advice = '';
    if(worst && worst.v >= 1){
      var a = worst.i, b = worst.i;
      while(a > 0 && slots[a - 1].v >= worst.v * 0.5) a--;
      while(b < SLOTS - 1 && slots[b + 1].v >= worst.v * 0.5) b++;
      advice = 'Давка обычно ' + QF.slotLabel(a) + '–' + QF.slotLabel(b + 1) + (a > 0 ? '. Выходите до ' + QF.slotLabel(a) + ' или идите на соседнюю остановку.' : '.');
    }
    return {n:n, days:days, weekend:we, slots:slots, now:now, enough:n >= 5, advice:advice,
      nowText: now < 0 ? 'автобусы ходят реже, данных нет' : ({hot:'обычно давка', some:'бывает тесно', free:'обычно есть места', none:'обычно спокойно'})[slots[now].lv]};
  };
  QF.forecastStrip = function(fc){
    var colors = {hot:'#E5442C', some:'#FFC629', free:'#12C27A', none:'var(--line)'};
    var max = Math.max(3, Math.max.apply(null, fc.slots.map(function(s){ return s.v; })));
    return '<div class="fc"><div class="fc-bars">' + fc.slots.map(function(s){
      var h = s.lv === 'none' || s.lv === 'free' ? 18 : Math.max(22, Math.round(s.v / max * 100));
      return '<i title="' + QF.slotLabel(s.i) + ' — ' + ({hot:'давка', some:'бывает тесно', free:'есть места', none:'спокойно'})[s.lv] + '" style="height:' + h + '%;background:' + colors[s.lv] + '"' + (s.i === fc.now ? ' class="now"' : '') + '></i>';
    }).join('') + '</div><div class="fc-ax"><span>06:00</span><span>10:00</span><span>14:00</span><span>18:00</span><span>23:00</span></div></div>';
  };

  // ---------- Stop search ----------
  QF.stopSearch = function(input, stops, onPick, getMe){
    var box = document.createElement('ul'); box.className = 'sugg hidden'; box.setAttribute('role', 'listbox');
    input.parentNode.appendChild(box);
    var found = [], act = -1;
    function norm(s){ return s.toLowerCase().replace(/ё/g, 'е'); }
    function close(){ box.classList.add('hidden'); }
    function pick(s){ if(!s) return; input.value = QF.stopName(s); close(); onPick(s); }
    // A stop is found by its name, its Kazakh/English/old names, the street it stands on or a bus number that stops there
    function hay(s){ return s._hay || (s._hay = norm([s.name, s.street].concat(s.alias || []).join(' | '))); }
    function byRoute(s, v){ return /^№?\s*\d+[а-яa-z]?$/i.test(v) && (s.refs || []).indexOf(v.replace(/^№\s*/, '').toUpperCase()) !== -1; }
    input.addEventListener('input', function(){
      var v = norm(input.value.trim()); act = -1;
      if(v.length < 2){ close(); return; }
      var me = getMe && getMe();
      found = stops.filter(function(s){ return hay(s).indexOf(v) !== -1 || byRoute(s, v); });
      // Named stops whose name starts with the query come first
      found.sort(function(a, b){ return (norm(b.name).indexOf(v) === 0) - (norm(a.name).indexOf(v) === 0) || (!!b.name - !!a.name); });
      if(me) found.sort(function(a, b){ return QF.dist(me, a) - QF.dist(me, b); });
      found = found.slice(0, 10);
      box.innerHTML = found.length ? found.map(function(s, i){
        var sub = me ? QF.walkMin(QF.dist(me, s)) + ' мин пешком' : (s.name && s.street ? s.street : '');
        return '<li><button type="button" role="option" data-i="' + i + '"><span>' + QF.esc(QF.stopName(s)) + '</span><small>' + QF.esc(sub) + '</small></button></li>';
      }).join('') : '<li class="none">Остановка не найдена</li>';
      box.innerHTML += '<li><a class="sugg-add" href="map.html#add=' + encodeURIComponent(input.value.trim()) + '">+ <span>Нет моей остановки — добавить на карту</span></a></li>';
      box.classList.remove('hidden');
    });
    input.addEventListener('keydown', function(e){
      var items = box.querySelectorAll('button');
      if((e.key === 'ArrowDown' || e.key === 'ArrowUp') && items.length){
        e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach(function(b, i){ b.classList.toggle('act', i === act); });
      }
      if(e.key === 'Enter' && items.length){ e.preventDefault(); pick(found[act < 0 ? 0 : act]); }
      if(e.key === 'Escape') close();
    });
    box.addEventListener('click', function(e){ var b = e.target.closest('button'); if(b) pick(found[+b.dataset.i]); });
    document.addEventListener('click', function(e){ if(e.target !== input && !box.contains(e.target)) close(); });
  };

  QF.locate = function(){
    return new Promise(function(res, rej){
      if(!navigator.geolocation) return rej(new Error('Геолокация недоступна в этом браузере'));
      navigator.geolocation.getCurrentPosition(function(p){ res({lat:p.coords.latitude, lon:p.coords.longitude}); },
        function(){ rej(new Error('Не удалось определить местоположение. Разрешите доступ к геолокации или найдите остановку по названию.')); },
        {enableHighAccuracy:true, timeout:10000});
    });
  };

  // ---------- Map ----------
  QF.map = function(el, opts){
    var map = L.map(el, Object.assign({preferCanvas:true}, opts || {})).setView([51.128, 71.43], 12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">участники OpenStreetMap</a>'
    }).addTo(map);
    return map;
  };
  QF.legend = function(map){
    var c = L.control({position:'bottomright'});
    c.onAdd = function(){ var d = L.DomUtil.create('div', 'legend');
      d.innerHTML = '<span><i style="background:#E5442C"></i>Давка</span><span><i style="background:#F29A00"></i>Тесно</span><span><i style="background:#12C27A"></i>Есть места</span><span><i style="background:#4F5B63"></i>Нет отметок</span>'; return d; };
    c.addTo(map);
  };
  QF.hotMarker = function(s, x){
    var lv = QF.level(x), v = QF.score(x);
    return L.circleMarker([s.lat, s.lon], {radius:Math.min(22, 7 + v * 1.2), weight:2, color:'#fff', fillColor:lv.color, fillOpacity:.92});
  };

  // ---------- Animations ----------
  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var REVEAL = ['.hero .wrap > *', '.band .wrap > *', '.ai-band .wrap > *', '.banner .wrap > *', '.page-head', '.top', '.card', '.kpi', '.feature',
    '.rv', '.map', '.why figure', '.why .wrap > div', '.steps li', '.numbers > div', '.model > div', '.closing', '.tickets > *', '.side-top', '.switch'].join(',');
  QF.reveal = function(root){
    if(REDUCE || !('IntersectionObserver' in window)) return;
    var io = QF._io || (QF._io = new IntersectionObserver(function(list){
      list.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:.08, rootMargin:'0px 0px -6% 0px'}));
    (root || document).querySelectorAll(REVEAL).forEach(function(el){
      if(el.classList.contains('reveal') || el.closest('.site-head,.site-foot')) return;
      var sib = Array.prototype.filter.call(el.parentNode.children, function(c){ return c.matches(REVEAL); });
      el.style.setProperty('--d', Math.min(sib.indexOf(el), 6) * 80 + 'ms');
      var r = el.getBoundingClientRect();
      el.classList.add('reveal');
      if(r.top < innerHeight * .9 && r.bottom > 0 && !el.closest('.hero,.band,.ai-band,.banner')){ el.classList.add('now', 'in'); return; }
      io.observe(el);
    });
  };
  // Numbers in stat tiles count up to their new value
  function countUp(el){
    var txt = el.textContent.trim(); if(!/^\d+$/.test(txt)) return;
    var to = +txt, from = +(el.dataset.v || 0); el.dataset.v = to;
    if(from === to || REDUCE) return;
    var t0 = performance.now(); el._busy = true;
    (function step(now){
      var k = Math.min(1, (now - t0) / 800), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if(k < 1) requestAnimationFrame(step); else { el.textContent = to; el._busy = false; }
    })(t0);
  }
  new MutationObserver(function(list){
    list.forEach(function(m){
      var el = (m.target.nodeType === 3 ? m.target.parentNode : m.target);
      el = el && el.closest && el.closest('.kpi b, .inp b, .lc-nums b');
      if(el && !el._busy) countUp(el);
    });
  }).observe(document.body, {childList:true, subtree:true, characterData:true});

  // Offline mode: the service worker keeps pages, stop data and the latest reports on the device
  if('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')){
    window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').then(function(r){ r.update(); }).catch(function(){}); });
    // When a new version of the site takes over, reload once so the page isn't an old copy
    var hadController = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function(){ if(hadController && !reloaded){ reloaded = true; location.reload(); } });
  }

  // Pages load this script after the header and footer placeholders.
  QF.chrome();
  iosHint();
  I.start();
  document.documentElement.classList.add('anim');
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ QF.reveal(); }); else QF.reveal();
})();
