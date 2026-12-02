/* Ponti Data ID — main.js (vanilla, tanpa dependensi)
 * Isi konten diatur di assets/js/config.js — file ini tidak perlu diubah.
 */
(function () {
  'use strict';

  var CFG = window.SITE_CONFIG || {};
  var I18N = window.I18N || { en: {}, ui: { id: {}, en: {} } };
  var LANG_KEY = 'pdi-lang';
  var DEFAULT_LOGO = 'assets/img/logo-mark-160.png';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'id';

  /* ---------- helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function loc(v) { return v && typeof v === 'object' ? (v[lang] || v.id || v.en || '') : (v || ''); }
  function ui(k) { return (I18N.ui[lang] && I18N.ui[lang][k]) || I18N.ui.id[k] || k; }
  function icon(name, cls) {
    var id = name.indexOf('b-') === 0 ? name : 'i-' + name;
    return '<svg class="icon ' + (cls || '') + '" aria-hidden="true"><use href="#' + esc(id) + '"/></svg>';
  }
  function linkAttrs(url) {
    if (!url) return 'href="#contact"';
    var a = 'href="' + esc(url) + '"';
    if (/^(https?:)?\/\//i.test(url) && url.indexOf(location.host) === -1) a += ' target="_blank" rel="noopener noreferrer"';
    return a;
  }
  function newTabHint(url) {
    return url && /^(https?:)?\/\//i.test(url) && url.indexOf(location.host) === -1
      ? '<span class="sr-only"> ' + esc(ui('opens_new')) + '</span>' : '';
  }

  /* ---------- contact links ---------- */
  var company = CFG.company || {};
  var links = CFG.links || {};
  function waLink(msg) {
    var n = String(company.whatsapp || '').replace(/\D/g, '');
    return n ? 'https://wa.me/' + n + (msg ? '?text=' + encodeURIComponent(msg) : '') : '';
  }
  function mailLink() { return company.email ? 'mailto:' + company.email : ''; }
  function ctaHref(kind) {
    if (kind === 'start') return waLink(loc(company.whatsappMessage)) || links.contactPage || mailLink() || '#footer-contact';
    if (kind === 'team') return links.contactPage || mailLink() || waLink(loc(company.whatsappMessage)) || '#footer-contact';
    return '#contact';
  }
  function applyCtas() {
    $$('[data-cta]').forEach(function (a) {
      var href = ctaHref(a.getAttribute('data-cta'));
      a.setAttribute('href', href);
      if (/^https?:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      else { a.removeAttribute('target'); a.removeAttribute('rel'); }
    });
  }

  /* ---------- config assets ---------- */
  function applyAssets() {
    var A = CFG.assets || {};
    if (A.logo && A.logo !== DEFAULT_LOGO) {
      $$('img[data-config-logo]').forEach(function (img) {
        var pic = img.closest('picture');
        if (pic) $$('source', pic).forEach(function (s) { s.remove(); });
        img.src = A.logo;
      });
    }
    if (A.favicon) {
      var f = $('link[rel="icon"][type="image/png"]');
      if (f && f.getAttribute('href') !== A.favicon) f.href = A.favicon;
    }
    $$('[data-link]').forEach(function (a) {
      var key = a.getAttribute('data-link');
      if (!(key in links)) return;
      if (links[key]) a.href = links[key];
      else if (a.parentElement) a.parentElement.hidden = true;
    });
    // structured data: sameAs
    var ld = $('script[type="application/ld+json"]');
    var same = (CFG.social || []).filter(function (s) { return s.url; }).map(function (s) { return s.url; });
    if (ld && same.length) {
      try { var data = JSON.parse(ld.textContent); data.sameAs = same; if (company.email) data.email = company.email; ld.textContent = JSON.stringify(data); } catch (e) {}
    }
  }

  /* ---------- i18n (static) ---------- */
  var originals = { text: new Map(), attr: new Map(), title: document.title, desc: '' };
  var metaDesc = $('meta[name="description"]');
  if (metaDesc) originals.desc = metaDesc.content;

  function collectOriginals() {
    $$('[data-i18n]').forEach(function (el) { if (!originals.text.has(el)) originals.text.set(el, el.textContent); });
    $$('[data-i18n-attr]').forEach(function (el) {
      if (originals.attr.has(el)) return;
      var map = {};
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var p = pair.split(':'); map[p[0].trim()] = { key: p[1].trim(), value: el.getAttribute(p[0].trim()) };
      });
      originals.attr.set(el, map);
    });
  }

  function translateStatic() {
    var dict = lang === 'en' ? I18N.en : null;
    originals.text.forEach(function (orig, el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = dict && dict[key] ? dict[key] : orig;
    });
    originals.attr.forEach(function (map, el) {
      Object.keys(map).forEach(function (attr) {
        var v = dict && dict[map[attr].key] ? dict[map[attr].key] : map[attr].value;
        if (v != null) el.setAttribute(attr, v);
      });
    });
    document.title = dict && dict.meta_title ? dict.meta_title : originals.title;
    if (metaDesc) metaDesc.content = dict && dict.meta_description ? dict.meta_description : originals.desc;
  }

  function setLang(next, persist) {
    lang = next === 'en' ? 'en' : 'id';
    document.documentElement.lang = lang;
    if (persist) { try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} }
    translateStatic();
    $$('[data-lang-current]').forEach(function (el) { el.textContent = lang.toUpperCase(); });
    $$('[data-set-lang]').forEach(function (b) { b.setAttribute('aria-current', b.getAttribute('data-set-lang') === lang ? 'true' : 'false'); });
    renderAll();
    updateMenuLabel();
  }

  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'id') return q;
    try { return localStorage.getItem(LANG_KEY) || 'id'; } catch (e) { return 'id'; }
  }

  /* ---------- renderers ---------- */
  function renderServices() {
    var el = $('[data-render="services"]'); if (!el) return;
    el.innerHTML = (CFG.services || []).map(function (s, i) {
      var title = loc(s.title);
      var href = s.link || waLink(ui('service_msg').replace('{service}', title)) || '#contact';
      return '<li class="service-card reveal" style="--d:' + (i % 3) * 70 + 'ms">' +
        '<span class="service-icon">' + icon(s.icon || 'sparkles') + '</span>' +
        '<h3>' + esc(title) + '</h3>' +
        '<p>' + esc(loc(s.description)) + '</p>' +
        '<a class="link-arrow" ' + linkAttrs(href) + '>' + esc(ui('learn_more')) +
        '<span class="sr-only">: ' + esc(title) + '</span>' + newTabHint(href) + icon('arrow-right', 'icon-sm') + '</a>' +
        '</li>';
    }).join('');
  }

  function renderTech() {
    var el = $('[data-render="technologies"]'); if (!el) return;
    el.innerHTML = (CFG.technologies || []).map(function (t) {
      var name = typeof t === 'string' ? t : t.name;
      var logo = t && t.logo ? '<img src="' + esc(t.logo) + '" alt="" width="20" height="20" loading="lazy">' : '<span class="chip-dot" aria-hidden="true"></span>';
      return '<li class="tech-chip">' + logo + esc(name) + '</li>';
    }).join('');
  }

  function emptyState(iconName, title, text) {
    return '<div class="empty-state reveal">' +
      '<span class="empty-icon">' + icon(iconName) + '</span>' +
      '<div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p></div>' +
      '<a class="btn btn-secondary" href="#contact">' + esc(ui('empty_cta')) + icon('arrow-right', 'icon-sm') + '</a>' +
      '</div>';
  }

  function renderProducts() {
    var el = $('[data-render="products"]'); if (!el) return;
    var items = CFG.products || [];
    if (!items.length) { el.innerHTML = emptyState('package-open', ui('products_empty_title'), ui('products_empty_text')); return; }
    el.innerHTML = '<ul class="product-grid">' + items.map(function (p, i) {
      var status = (p.status || 'live').toLowerCase();
      var logo = p.logo
        ? '<img class="product-logo" src="' + esc(p.logo) + '" alt="' + esc('Logo ' + p.name) + '" width="56" height="56" loading="lazy" decoding="async">'
        : '<span class="product-logo product-logo-fallback" aria-hidden="true">' + esc((p.name || '?').charAt(0)) + '</span>';
      var link = p.url
        ? '<a class="link-arrow" ' + linkAttrs(p.url) + '>' + esc(ui('visit_product')) + '<span class="sr-only">: ' + esc(p.name) + '</span>' + newTabHint(p.url) + icon('arrow-up-right', 'icon-sm') + '</a>'
        : '';
      return '<li class="product-card reveal" style="--d:' + (i % 3) * 70 + 'ms">' +
        '<div class="product-top">' + logo + '<span class="status status-' + esc(status) + '">' + esc(ui('status_' + status)) + '</span></div>' +
        '<p class="card-cat">' + esc(loc(p.category)) + '</p>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(loc(p.description)) + '</p>' + link +
        '</li>';
    }).join('') + '</ul>';
  }

  function renderPortfolio() {
    var el = $('[data-render="portfolio"]'); if (!el) return;
    var items = CFG.portfolio || [];
    if (!items.length) { el.innerHTML = emptyState('briefcase', ui('portfolio_empty_title'), ui('portfolio_empty_text')); return; }
    el.innerHTML = '<ul class="portfolio-grid">' + items.map(function (p, i) {
      var thumb = p.thumbnail
        ? '<img src="' + esc(p.thumbnail) + '" alt="' + esc(p.name) + '" width="1200" height="750" loading="lazy" decoding="async">'
        : '<span class="thumb-fallback" aria-hidden="true">' + icon('app-window') + '</span>';
      var techs = (p.technologies || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
      var link = p.url
        ? '<a class="link-arrow" ' + linkAttrs(p.url) + '>' + esc(ui('view_project')) + '<span class="sr-only">: ' + esc(p.name) + '</span>' + newTabHint(p.url) + icon('arrow-right', 'icon-sm') + '</a>'
        : '';
      return '<li class="portfolio-card reveal" style="--d:' + (i % 3) * 70 + 'ms">' +
        '<div class="portfolio-thumb">' + thumb + '</div>' +
        '<div class="portfolio-body">' +
        '<p class="card-cat">' + esc(loc(p.category)) + '</p>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(loc(p.description)) + '</p>' +
        (techs ? '<ul class="mini-chips" aria-label="Technology">' + techs + '</ul>' : '') + link +
        '</div></li>';
    }).join('') + '</ul>';
  }

  var SOCIAL = {
    linkedin: { label: 'LinkedIn', icon: 'briefcase-business' },
    instagram: { label: 'Instagram', icon: 'b-instagram' },
    facebook: { label: 'Facebook', icon: 'b-facebook' },
    youtube: { label: 'YouTube', icon: 'b-youtube' },
    x: { label: 'X (Twitter)', icon: 'b-x' },
    tiktok: { label: 'TikTok', icon: 'b-tiktok' }
  };
  function renderSocial() {
    var el = $('[data-render="social"]'); if (!el) return;
    var items = (CFG.social || []).filter(function (s) { return s.url && SOCIAL[s.platform]; });
    el.hidden = !items.length;
    el.innerHTML = items.map(function (s) {
      var m = SOCIAL[s.platform];
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(m.label + ' ' + ui('opens_new')) + '">' + icon(m.icon) + '</a></li>';
    }).join('');
  }

  function contactItems(includeLocation) {
    var out = [];
    if (company.whatsapp) {
      var disp = company.phoneDisplay || '+' + String(company.whatsapp).replace(/\D/g, '');
      out.push({ icon: 'b-whatsapp', label: ui('whatsapp'), text: disp, href: waLink(loc(company.whatsappMessage)) });
    }
    if (company.email) out.push({ icon: 'mail', label: ui('email'), text: company.email, href: mailLink() });
    if (includeLocation && loc(company.address)) out.push({ icon: 'map-pin', label: ui('location'), text: loc(company.address), href: company.mapsUrl || '' });
    return out;
  }
  function renderContacts() {
    [['footer-contacts', true], ['cta-contacts', false]].forEach(function (cfg) {
      var el = $('[data-render="' + cfg[0] + '"]'); if (!el) return;
      var items = contactItems(cfg[1]);
      el.hidden = !items.length;
      el.innerHTML = items.map(function (c) {
        var inner = icon(c.icon) + '<span><span class="contact-label">' + esc(c.label) + '</span><span class="contact-text">' + esc(c.text) + '</span></span>';
        return '<li>' + (c.href ? '<a ' + linkAttrs(c.href) + '>' + inner + '</a>' : '<div>' + inner + '</div>') + '</li>';
      }).join('');
    });
  }

  function renderAll() {
    renderServices(); renderTech(); renderProducts(); renderPortfolio(); renderSocial(); renderContacts();
    applyCtas(); updateVideoMeta(); observeReveals();
  }

  /* ---------- scroll reveal ---------- */
  var revealIO = null;
  function observeReveals() {
    var els = $$('.reveal:not(.is-visible)');
    if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-visible'); }); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); revealIO.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    els.forEach(function (e) { revealIO.observe(e); });
  }

  /* ---------- header: scrolled state + active section ---------- */
  var header = $('#site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); }
  }, { passive: true });

  function initActiveNav() {
    var navLinks = $$('.nav-link, .mobile-link');
    var ids = navLinks.map(function (a) { return a.getAttribute('href').slice(1); })
      .filter(function (v, i, arr) { return arr.indexOf(v) === i; });
    var sections = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------- mobile drawer ---------- */
  var menuBtn = $('.menu-toggle');
  var drawer = $('#mobile-nav');
  var desktopMQ = window.matchMedia('(min-width: 1024px)');
  function updateMenuLabel() {
    if (!menuBtn) return;
    var open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-label', ui(open ? 'menu_close' : 'menu_open'));
    menuBtn.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
  }
  function setDrawer(open, returnFocus) {
    if (!drawer) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
    document.body.classList.toggle('nav-open', open);
    ['main', '.site-footer'].forEach(function (s) { var n = $(s); if (n) n.inert = open; });
    updateMenuLabel();
    if (open) { var first = $('a', drawer); if (first) first.focus(); }
    else if (returnFocus) menuBtn.focus();
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { setDrawer(menuBtn.getAttribute('aria-expanded') !== 'true', true); });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setDrawer(false, false); });
    desktopMQ.addEventListener('change', function (e) { if (e.matches) setDrawer(false, false); });
  }

  /* ---------- language dropdown ---------- */
  var langWrap = $('[data-lang-switcher]');
  if (langWrap) {
    var langBtn = $('.lang-toggle', langWrap);
    var langMenu = $('.lang-menu', langWrap);
    var setMenu = function (open) { langBtn.setAttribute('aria-expanded', String(open)); langMenu.hidden = !open; };
    langBtn.addEventListener('click', function () {
      var open = langBtn.getAttribute('aria-expanded') !== 'true'; setMenu(open);
      if (open) { var cur = $('[aria-current="true"]', langMenu) || $('button', langMenu); cur.focus(); }
    });
    langMenu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-set-lang]'); if (!b) return;
      setLang(b.getAttribute('data-set-lang'), true); setMenu(false); langBtn.focus();
    });
    langMenu.addEventListener('keydown', function (e) {
      var items = $$('button', langMenu); var i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });
    document.addEventListener('click', function (e) { if (!langWrap.contains(e.target)) setMenu(false); });
    langWrap.addEventListener('focusout', function (e) { if (!langWrap.contains(e.relatedTarget)) setMenu(false); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (langWrap && !$('.lang-menu', langWrap).hidden) { $('.lang-menu', langWrap).hidden = true; $('.lang-toggle', langWrap).setAttribute('aria-expanded', 'false'); $('.lang-toggle', langWrap).focus(); return; }
    if (menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') setDrawer(false, true);
  });

  /* ---------- video (facade + lazy player) ---------- */
  var V = CFG.video || {};
  var PLACEHOLDER_THUMB = 'assets/img/video-thumbnail-placeholder.webp';
  function parseVideo(url) {
    if (!url) return null;
    var m;
    if ((m = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/))) return { type: 'youtube', id: m[1] };
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([\da-f]+))?(?:.*[?&]h=([\da-f]+))?/))) return { type: 'vimeo', id: m[1], hash: m[2] || m[3] || '' };
    return { type: 'file', src: url };
  }
  var video = parseVideo(V.url);

  function updateVideoMeta() {
    var meta = $('[data-video-meta]'); if (!meta) return;
    meta.textContent = ui('video_soon');
  }

  function initVideo() {
    var frame = $('[data-video]'); if (!frame) return;
    var thumb = $('[data-video-thumb]', frame);
    var play = $('[data-video-play]', frame);
    if (!video) {
      // Belum ada video → tampilkan placeholder "segera hadir"
      frame.classList.add('is-pending');
      play.hidden = true;
      if (V.thumbnail) thumb.src = V.thumbnail;
      return;
    }

    // Mode "bare": video tanpa border, tanpa kontrol (play/pause/durasi), autoplay muted + loop.
    var title = loc(V.title) || 'Ponti Data ID';
    var el;
    if (video.type === 'file') {
      el = document.createElement('video');
      el.muted = true; el.loop = true; el.autoplay = !reduceMotion && V.autoplay !== false;
      el.playsInline = true; el.controls = false; el.disablePictureInPicture = true;
      el.preload = 'auto';
      el.setAttribute('muted', ''); el.setAttribute('playsinline', ''); el.setAttribute('aria-label', title);
      if (V.thumbnail) el.poster = V.thumbnail;
      if (V.webm) { var w = document.createElement('source'); w.src = V.webm; w.type = 'video/webm'; el.appendChild(w); }
      var s = document.createElement('source'); s.src = video.src; s.type = 'video/mp4'; el.appendChild(s);
      var show = function () { frame.classList.add('is-ready'); };
      el.addEventListener('loadeddata', show, { once: true });
      el.addEventListener('playing', show, { once: true });
      frame.classList.add('is-bare');
      frame.innerHTML = ''; frame.appendChild(el);
      el.className = 'video-player';
      if (el.autoplay) { var p = el.play(); if (p && p.catch) p.catch(function () {}); }
    } else {
      // YouTube / Vimeo: dimuat setelah halaman selesai (tidak menghambat render awal)
      frame.classList.add('is-bare');
      var mountEmbed = function () {
        el = document.createElement('iframe');
        el.src = video.type === 'youtube'
          ? 'https://www.youtube-nocookie.com/embed/' + video.id + '?autoplay=1&mute=1&loop=1&playlist=' + video.id + '&controls=0&disablekb=1&fs=0&iv_load_policy=3&rel=0&playsinline=1&modestbranding=1'
          : 'https://player.vimeo.com/video/' + video.id + '?background=1&autoplay=1&muted=1&loop=1&dnt=1' + (video.hash ? '&h=' + video.hash : '');
        el.title = title; el.tabIndex = -1; el.setAttribute('aria-hidden', 'true');
        el.allow = 'autoplay; encrypted-media; picture-in-picture';
        el.referrerPolicy = 'strict-origin-when-cross-origin';
        el.className = 'video-player';
        el.addEventListener('load', function () { frame.classList.add('is-ready'); }, { once: true });
        frame.innerHTML = ''; frame.appendChild(el);
      };
      if (reduceMotion || V.autoplay === false) {
        if (V.thumbnail) { frame.innerHTML = '<img class="video-thumb" alt="" src="' + esc(V.thumbnail) + '">'; frame.classList.add('is-ready'); }
        else frame.innerHTML = '';
      } else {
        frame.innerHTML = '';
        var start = function () {
          if ('requestIdleCallback' in window) requestIdleCallback(mountEmbed, { timeout: 1500 }); else setTimeout(mountEmbed, 300);
        };
        if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
      }
    }
  }

  /* ---------- config sanity check (dev aid) ---------- */
  function warnMissing() {
    var miss = [];
    if (!company.email) miss.push('company.email');
    if (!company.whatsapp) miss.push('company.whatsapp');
    if (!V.url) miss.push('video.url');
    if (!(CFG.social || []).some(function (s) { return s.url; })) miss.push('social[].url');
    if (/domain-anda\.com/.test(($('link[rel="canonical"]') || {}).href || '')) miss.push('domain (canonical/OG/sitemap)');
    if (miss.length && window.console) console.info('[Ponti Data ID] Konfigurasi belum lengkap: ' + miss.join(', ') + ' — lihat README.md');
  }

  /* ---------- boot ---------- */
  function boot() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    applyAssets();
    collectOriginals();
    initVideo();
    setLang(initialLang(), false);
    onScroll();
    initActiveNav();
    warnMissing();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
