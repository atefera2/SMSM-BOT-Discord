/* St. Mary & St. Moses page skin: runtime.
   skin/build.py fills the double-underscore placeholders below with the page templates, text,
   photo addresses, menu/footer markup and CSS taken from preview/index.html, so the live site
   renders exactly what the preview shows. Edit skin/runtime.js or the preview, then rebuild. */
(function () {
  'use strict';
  if (window.top !== window.self) return;                       // Squarespace editor: leave it alone
  var html = document.documentElement;
  function off() { html.classList.remove('smsm-pending', 'smsm-on'); }
  if (/[?&]noskin\b/.test(location.search)) { off(); return; }   // ?noskin shows the plain Squarespace page

  // One line per page: the preview page it uses, the address links should point to, and the page's
  // Squarespace id (from <body id="collection-...">). Pages are matched by id first, so renaming a page's
  // address never breaks the skin. If you rename an address, change "url" here (and in build.py's PAGES) and rebuild.
  var PAGES_LIVE = {
    'home':          { url: '/',                             id: '6749c054d7004928894f79c1' },
    'im-new':        { url: '/im-n',                         id: '674a41ee0863404708eb4b77' },
    'history':       { url: '/a-brief-history-of-smsm',      id: '674a2cfd53da7b3f6c0d634a' },
    'faith':         { url: '/our-faith',                    id: '674a3ef1dc73de48095ff9a7' },
    'coptic-church': { url: '/our-vision',                   id: '6749b9ecd7004928894efd65' },
    'saints':        { url: '/our-church-saints',            id: '6749b9e0d7004928894ef914' },
    'priest':        { url: '/the-coptic-diocese-of-ny-ne',  id: '6749b9ded7004928894ef901' },
    'diocese':       { url: '/the-coptic-pope',              id: '6749b9e2d7004928894efc5d' },
    'pope':          { url: '/the-coptic-church',            id: '6749b9e2d7004928894efc50' },
    'calendar':      { url: '/calendar',                     id: '67cca47580ce563305d12c30' },
    'giving':        { url: '/donate',                       id: '6749b9e8d7004928894efd2c' },
    'contact':       { url: '/contact',                      id: '6749b9ebd7004928894efd50' },
    'resources':     { url: '/meditations',                  id: '6749b9dbd7004928894ef8b4' }
  };
  var route = null, bodyId = (document.body.id || '').replace(/^collection-/, '');
  Object.keys(PAGES_LIVE).forEach(function (k) { if (PAGES_LIVE[k].id === bodyId) route = k; });
  if (!route) { off(); return; }                                 // any other page keeps its Squarespace layout

  var IMAGES = __IMAGES__;
  var QR_SVG = __QR_SVG__;
  var PDF = '/s/zelle-giving-guide.pdf';
  var CDN = 'https://images.squarespace-cdn.com/content/v1/6749b9d9d7004928894ef854/';

  var C = __CONTENT__;
  // ---- page templates, copied from preview/index.html by build.py ----
  __TEMPLATES__
  // ---------------------------------------------------------------------

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var srcset = function (u) { return [500, 1000, 1500, 2500].map(function (w) { return u + '?format=' + w + 'w ' + w + 'w'; }).join(', '); };

  // The week's announcements image changes every week, so take it from the page itself.
  function liveAnnouncement() {
    var best = null, area = 0;
    $$('#page img').forEach(function (i) {
      var u = (i.getAttribute('data-src') || i.currentSrc || i.src || '').split('?')[0];
      if (u.indexOf('squarespace-cdn.com') < 0) return;
      var a = (+i.getAttribute('data-image-dimensions')?.split('x')[0] || i.naturalWidth || 1) * (+i.getAttribute('data-image-dimensions')?.split('x')[1] || i.naturalHeight || 1);
      if (a > area) { area = a; best = u; }
    });
    return best;
  }

  // Turn preview paths into live ones: photos from the site's own image library, #routes into real URLs.
  function fix(root) {
    $$('img[src^="img/"]', root).forEach(function (im) {
      var f = im.getAttribute('src').slice(4);
      var u = f === 'announcements.webp' ? (liveAnnouncement() || IMAGES[f]) : IMAGES[f];
      if (f === 'zelle-guide-qr.webp') { im.src = QR_SVG; return; }
      if (f === 'zelle-guide-preview.webp') { var s = im.closest('.sheet-prev'); if (s) s.remove(); return; }
      if (!u) { im.remove(); return; }
      if (/\.(gif|svg)$/i.test(u)) { im.src = u; return; }
      im.src = u + '?format=1500w';
      im.setAttribute('srcset', srcset(u));
      im.setAttribute('sizes', im.closest('.hero,.give .bg,.shot.wide,.faithband') ? '100vw' : '(max-width: 900px) 100vw, 60vw');
    });
    $$('a[href^="#"]', root).forEach(function (a) {
      var k = a.getAttribute('href').slice(1);
      if (PAGES_LIVE[k]) a.setAttribute('href', PAGES_LIVE[k].url);
    });
    $$('a[href="files/zelle-giving-guide.pdf"]', root).forEach(function (a) { a.href = PDF; a.removeAttribute('data-save'); });
    $$('a[href="files/zelle-guide-qr.png"]', root).forEach(function (a) { a.remove(); });
    $$('a[href="files/zelle-guide-qr.svg"]', root).forEach(function (a) { a.href = QR_SVG; a.removeAttribute('data-save'); a.setAttribute('download', 'SMSM-zelle-guide-QR.svg'); });
    $$('[data-save]', root).forEach(function (a) { a.removeAttribute('data-save'); });
  }

  // Pieces of the live Squarespace page that must keep working inside the new layout.
  function adopt(main) {
    if (route === 'contact') {
      var form = $('#page .sqs-block-form'), slot = $('#cform', main);
      if (form && slot) {
        var card = document.createElement('div');
        card.className = 'card rv smsm-form';
        card.appendChild(form);                                  // moved, not copied, so Squarespace still sends it
        slot.replaceWith(card);
      }
    }
    if (route === 'calendar') {
      var frame = $('#page iframe[src*="calendar.google.com"]'), note = $$('.note', main).filter(function (n) { return /live site/.test(n.textContent); })[0];
      if (note) note.textContent = 'Questions: stmarystmoses@gmail.com';
      var src = frame ? frame.src : 'https://calendar.google.com/calendar/embed?src=stmarystmoses%40gmail.com&ctz=America%2FNew_York&showTitle=0&showPrint=0&showTabs=0&showCalendars=0&showTz=0&mode=MONTH';
      var sec = document.createElement('section');
      sec.className = 'band alt smsm-cal';
      sec.innerHTML = '<div class="wrap"><h2 class="rv">The full calendar.</h2><div class="calframe rv"><iframe title="St. Mary and St. Moses Google Calendar" loading="lazy" src="' + src.replace(/"/g, '&quot;') + '"></iframe></div></div>';
      var nx = $('.next', main);
      main.insertBefore(sec, nx);
    }
    if (route === 'giving') {
      var col = $('.pdfcol', main);
      if (col) {
        col.hidden = true;                                       // shown once the PDF is really on the site
        fetch(PDF, { method: 'HEAD' }).then(function (r) {
          if (r.ok) col.hidden = false; else $('.howto', main).classList.add('solo');
        }, function () { $('.howto', main).classList.add('solo'); });
      }
    }
  }

  function build() {
    var css = document.createElement('style');
    css.id = 'smsm-skin-css';
    css.textContent = __CSS__;
    document.head.appendChild(css);

    var root = document.createElement('div');
    root.id = 'smsm';
    root.innerHTML = __CHROME__;
    var main = $('#main', root);
    main.innerHTML = PAGES[route].render();
    fix(root);
    adopt(main);
    $$('[data-r]', root).forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-r') === route); });
    var site = document.getElementById('siteWrapper') || document.body.firstElementChild;
    site.parentNode.insertBefore(root, site);
    html.classList.add('smsm-on');
    html.classList.remove('smsm-pending');
    return root;
  }

  function behave(root) {
    var main = $('#main', root), nav = $('#nav', root), fly = $('#fly', root), whoBtn = $('#whoBtn', root), burger = $('#burger', root);
    var setFly = function (open) { fly.classList.toggle('open', open); whoBtn.setAttribute('aria-expanded', open); };
    var setMenu = function (open) { root.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open); frame(); };
    whoBtn.addEventListener('click', function () { setFly(!fly.classList.contains('open')); });
    whoBtn.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) setFly(true); });
    fly.addEventListener('mouseleave', function () { setFly(false); });
    nav.addEventListener('mouseleave', function (e) { if (!fly.contains(e.relatedTarget)) setFly(false); });
    burger.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') { setFly(false); setMenu(false); } });

    // fade-up reveals
    var items = $$('.rv', main);
    if (reduce || !('IntersectionObserver' in window)) items.forEach(function (el) { el.classList.add('in'); });
    else {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
      items.forEach(function (el) { io.observe(el); });
    }

    // the black statement that lights up word by word
    var words = [], say = $('#say', main);
    if (say) {
      Array.prototype.slice.call(say.childNodes).forEach(function (n) {
        var gold = n.nodeType === 1, frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t.trim()) { frag.appendChild(document.createTextNode(t)); return; }
          var s = document.createElement('span'); s.textContent = t; if (gold) s.className = 'g'; words.push(s); frag.appendChild(s);
        });
        n.parentNode.replaceChild(frag, n);
      });
      if (reduce) words.forEach(function (w) { w.classList.add('lit'); });
    }

    var ticking = false;
    function frame() {
      ticking = false;
      var y = scrollY, vh = innerHeight, hero = $('#hero', main), dark = $('[data-dark]', main);
      nav.classList.toggle('over', !!dark && y < dark.offsetHeight - 60 && !root.classList.contains('menu-open'));
      if (reduce) return;
      if (hero) {
        var p = Math.min(Math.max(y / hero.offsetHeight, 0), 1);
        $('#heroPh', main).style.transform = 'translateY(' + (p * 22) + '%) scale(' + (1.06 - p * 0.06) + ')';
        var c = $('#heroCopy', main); c.style.transform = 'translateY(' + (-p * 70) + 'px)'; c.style.opacity = String(Math.max(1 - p * 1.7, 0));
      }
      $$('.grow', main).forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top > vh || r.bottom < 0) return;
        el.style.transform = 'scale(' + (0.9 + Math.min(Math.max((vh - r.top) / (vh * 0.9), 0), 1) * 0.1) + ')';
      });
      if (words.length) {
        var r2 = say.getBoundingClientRect();
        var n = Math.round(Math.min(Math.max((vh * 0.85 - r2.top) / (r2.height + vh * 0.3), 0), 1) * words.length);
        words.forEach(function (w, i) { w.classList.toggle('lit', i < n); });
      }
    }
    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    frame();

    main.addEventListener('click', function (e) {
      var c = e.target.closest('[data-copy]');
      if (c) {
        var done = function () { c.textContent = 'Copied'; c.classList.add('copied'); setTimeout(function () { c.textContent = 'Copy Zelle email'; c.classList.remove('copied'); }, 1800); };
        var fallback = function () { var t = document.createElement('textarea'); t.value = c.getAttribute('data-copy'); document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (x) { c.textContent = c.getAttribute('data-copy'); } t.remove(); };
        if (navigator.clipboard) navigator.clipboard.writeText(c.getAttribute('data-copy')).then(done, fallback); else fallback();
      }
      var j = e.target.closest('[data-jump]');
      if (j) { var t = document.getElementById(j.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
      var a = e.target.closest('[data-rail]');
      if (a) { var rail = $('#rail', main); rail.scrollBy({ left: Number(a.getAttribute('data-rail')) * (rail.firstElementChild.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' }); }
    });
    main.addEventListener('keydown', function (e) {
      if (e.target.id !== 'rail') return;
      if (e.key === 'ArrowRight') e.target.scrollBy({ left: 320, behavior: 'smooth' });
      if (e.key === 'ArrowLeft') e.target.scrollBy({ left: -320, behavior: 'smooth' });
    });
  }

  function start() {
    try { behave(build()); }
    catch (err) {                                                 // anything goes wrong: show the normal Squarespace page
      var r = document.getElementById('smsm'); if (r) r.remove();
      off();
      if (window.console) console.warn('SMSM skin turned off:', err);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
