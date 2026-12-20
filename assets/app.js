/* Ovanza ERP — presentation interactions (vanilla JS, offline) */
(function () {
  'use strict';

  var SCREENS = window.PITCH_SCREENS || [];
  var CHAPTERS = window.PITCH_CHAPTERS || [];
  var byId = {};
  var chapterByKey = {};
  SCREENS.forEach(function (s) { byId[s.id] = s; });
  CHAPTERS.forEach(function (c) { chapterByKey[c.key] = c; });

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var shotTheme = 'dark';
  try {
    var savedShotTheme = window.localStorage.getItem('ovanza-shot-theme');
    if (savedShotTheme === 'light' || savedShotTheme === 'dark') shotTheme = savedShotTheme;
  } catch (err) {}
  var deckRefreshers = [];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function fileFor(screen, mode) { return 'assets/shots/' + screen.id + '-' + mode + (shotTheme === 'light' ? '-light' : '') + '.webp'; }
  function chapterChip(s) { return s.chapterNum ? ('الوحدة ' + s.chapterNum + ' · ' + s.chapterShort) : s.chapterTitle; }
  function normalize(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/\s+/g, ' ').trim();
  }
  function lockScroll(on) { document.documentElement.classList.toggle('modal-open', !!on); }
  function modeName(mode) { return mode === 'desktop' ? 'على الحاسوب' : 'على الهاتف'; }

  /* ------------------------------------------------------------------ */
  /* Header, progress, active nav                                        */
  /* ------------------------------------------------------------------ */
  var header = document.getElementById('siteHeader');
  var cover = document.getElementById('top');
  var progressBar = document.getElementById('progressBar');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.header-nav a[data-nav]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-section]'));
  var coverLimit = 80;

  function measureCover() {
    coverLimit = Math.max(80, (cover ? cover.offsetHeight : 640) - (header ? header.offsetHeight : 68) - 12);
  }
  function updateHeader() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var limit = cover ? Math.max(80, cover.offsetHeight - (header ? header.offsetHeight : 68)) : coverLimit;
    if (header) header.classList.toggle('is-solid', y > limit);

    var doc = document.documentElement;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / max)).toFixed(4) + ')';

    var probe = y + (header ? header.offsetHeight : 68) + Math.min(window.innerHeight * 0.34, 260);
    var current = null;
    for (var i = 0; i < sections.length; i++) {
      var top = sections[i].getBoundingClientRect().top + y;
      if (probe >= top) current = sections[i]; else break;
    }
    var group = current ? current.getAttribute('data-nav') : '';
    if (y + window.innerHeight >= doc.scrollHeight - 4) group = 'proposal';

    navLinks.forEach(function (a) {
      var on = a.getAttribute('data-nav') === group;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  var ticking = false;
  function requestHeaderUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; updateHeader(); });
  }
  measureCover();
  window.addEventListener('resize', function () { measureCover(); requestHeaderUpdate(); });
  window.addEventListener('scroll', requestHeaderUpdate, { passive: true });
  window.addEventListener('load', function () { measureCover(); requestHeaderUpdate(); });
  requestHeaderUpdate();

  /* ------------------------------------------------------------------ */
  /* Scroll reveal                                                       */
  /* ------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealIo.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { revealIo.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Index drawer                                                        */
  /* ------------------------------------------------------------------ */
  var indexDialog = document.getElementById('indexDialog');
  var openIndexBtn = document.getElementById('openIndex');
  var indexCloseBtn = document.getElementById('indexClose');
  var lightbox = document.getElementById('lightbox');

  function openIndex() {
    if (!indexDialog) return;
    if (!indexDialog.open) {
      indexDialog.showModal();
      lockScroll(true);
    }
  }
  function closeIndex() {
    if (indexDialog && indexDialog.open) indexDialog.close();
  }
  if (openIndexBtn) openIndexBtn.addEventListener('click', openIndex);
  if (indexCloseBtn) indexCloseBtn.addEventListener('click', closeIndex);
  if (indexDialog) {
    indexDialog.addEventListener('click', function (e) {
      if (e.target === indexDialog) closeIndex();
    });
    indexDialog.addEventListener('close', function () {
      if (!lightbox || !lightbox.open) lockScroll(false);
    });
    Array.prototype.forEach.call(indexDialog.querySelectorAll('a[href^="#"]'), function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href').slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        closeIndex();
        lockScroll(false);
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
          if (window.history && window.history.replaceState) window.history.replaceState(null, '', '#' + id);
        });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Device decks (overview + each chapter)                              */
  /* ------------------------------------------------------------------ */
  function buildDeck(root) {
    var ids = (root.getAttribute('data-deck') || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    var screens = ids.map(function (id) { return byId[id]; }).filter(Boolean);
    if (!screens.length) return;
    var chapter = chapterByKey[root.getAttribute('data-chapter')] || {};
    var key = root.getAttribute('data-chapter') || 'deck';
    var panelId = 'deck-panel-' + key;
    var panelLabel = chapter.title || 'الوحدة';
    var narrow = window.matchMedia('(max-width: 820px)').matches;
    var initialView = narrow ? 'phone' : 'both';
    var state = { index: 0, view: initialView, preferred: initialView };

    var tabsHtml = screens.map(function (s, i) {
      var tid = 'deck-tab-' + key + '-' + i;
      return '<button type="button" class="deck-tab" role="tab" id="' + tid + '" aria-controls="' + panelId + '"' +
        ' aria-selected="' + (i === 0 ? 'true' : 'false') + '" tabindex="' + (i === 0 ? '0' : '-1') + '"' +
        ' data-index="' + i + '"><span class="tnum">' + pad2(i + 1) + '</span>' + esc(s.title) + '</button>';
    }).join('');

    root.innerHTML = [
      '<div class="deck-top">',
        '<div class="deck-tabs" role="tablist" aria-label="شاشات ' + esc(panelLabel) + '">', tabsHtml, '</div>',
        '<div class="deck-modes" role="group" aria-label="طريقة العرض">',
          '<button type="button" class="deck-mode" data-view="both" aria-pressed="true">معًا</button>',
          '<button type="button" class="deck-mode" data-view="desktop" aria-pressed="false">الحاسوب</button>',
          '<button type="button" class="deck-mode" data-view="phone" aria-pressed="false">الهاتف</button>',
        '</div>',
      '</div>',
      '<div class="deck-stage" role="tabpanel" id="' + panelId + '" aria-labelledby="deck-tab-' + key + '-0">',
        '<div class="deck-info">',
          '<div class="deck-info-main">',
            '<p class="deck-eyebrow"><span class="de" data-de-slot>الشاشة 01 / ' + pad2(screens.length) + '</span><span>·</span><span>' + esc(chapter.title || panelLabel) + '</span></p>',
            '<h3 class="deck-title" data-de-title></h3>',
            '<p class="deck-desc" data-de-desc></p>',
          '</div>',
          '<span class="deck-count" data-de-count></span>',
        '</div>',
        '<div class="deck-devices">',
          '<figure class="device device--desktop">',
            '<div class="browser">',
              '<div class="browser-bar"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-title"><img src="assets/mark.png" alt="" width="12" height="12">Ovanza ERP</span></div>',
              '<img data-img="desktop" width="1280" height="800" alt="" decoding="async">',
            '</div>',
            '<figcaption>على الحاسوب</figcaption>',
          '</figure>',
          '<figure class="device device--phone">',
            '<div class="phone-frame"><img data-img="phone" width="390" height="1000" alt="" decoding="async"></div>',
            '<figcaption>على الهاتف</figcaption>',
          '</figure>',
        '</div>',
      '</div>'
    ].join('');

    var tabsWrap = root.querySelector('.deck-tabs');
    var tabs = Array.prototype.slice.call(root.querySelectorAll('.deck-tab'));
    var modesWrap = root.querySelector('.deck-modes');
    var modeBtns = Array.prototype.slice.call(root.querySelectorAll('.deck-mode'));
    var stage = root.querySelector('.deck-stage');
    var elEyebrow = root.querySelector('[data-de-slot]');
    var elTitle = root.querySelector('[data-de-title]');
    var elDesc = root.querySelector('[data-de-desc]');
    var elCount = root.querySelector('[data-de-count]');
    var figD = root.querySelector('.device--desktop');
    var figP = root.querySelector('.device--phone');
    var imgD = root.querySelector('img[data-img="desktop"]');
    var imgP = root.querySelector('img[data-img="phone"]');

    function sliceFor(scr) {
      var hasD = scr.modes.indexOf('desktop') !== -1;
      var hasP = scr.modes.indexOf('phone') !== -1;
      return { hasD: hasD, hasP: hasP };
    }

    function applyScreen(scrollTab) {
      var s = screens[state.index];
      var m = sliceFor(s);
      var both = m.hasD && m.hasP;
      if (both) state.view = state.preferred;
      else state.view = m.hasD ? 'desktop' : 'phone';

      root.setAttribute('data-view', state.view);
      root.setAttribute('data-solo', both ? '0' : '1');
      figD.hidden = !m.hasD;
      figP.hidden = !m.hasP;
      modesWrap.hidden = !both;
      modeBtns.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-view') === state.view ? 'true' : 'false');
      });

      elEyebrow.textContent = 'الشاشة ' + pad2(state.index + 1) + ' / ' + pad2(screens.length);
      elTitle.textContent = s.title;
      elDesc.textContent = s.desc;
      elCount.textContent = state.view === 'both' ? 'الحاسوب 1440×900 · الهاتف 390×1000'
        : (state.view === 'desktop' ? 'الحاسوب · 1440×900' : 'الهاتف · 390×1000');

      if (m.hasD) {
        imgD.src = fileFor(s, 'desktop');
        imgD.alt = s.title + ' — ' + s.desc + ' (على الحاسوب)';
      } else {
        imgD.removeAttribute('src');
        imgD.alt = '';
      }
      if (m.hasP) {
        imgP.src = fileFor(s, 'phone');
        imgP.alt = s.title + ' — ' + s.desc + ' (على الهاتف)';
      } else {
        imgP.removeAttribute('src');
        imgP.alt = '';
      }

      tabs.forEach(function (tab, i) {
        var on = i === state.index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      stage.setAttribute('aria-labelledby', 'deck-tab-' + key + '-' + state.index);
      if (scrollTab) {
        var active = tabs[state.index];
        if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }

    function selectScreen(index) {
      if (index < 0 || index >= screens.length) return;
      state.index = index;
      applyScreen(true);
    }

    tabsWrap.addEventListener('click', function (e) {
      var tab = e.target.closest ? e.target.closest('.deck-tab') : null;
      if (!tab) return;
      selectScreen(parseInt(tab.getAttribute('data-index'), 10) || 0);
    });
    tabsWrap.addEventListener('keydown', function (e) {
      var tab = e.target.closest ? e.target.closest('.deck-tab') : null;
      if (!tab) return;
      var cur = state.index, next = cur;
      if (e.key === 'ArrowLeft') next = cur + 1;
      else if (e.key === 'ArrowRight') next = cur - 1;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = screens.length - 1;
      else return;
      e.preventDefault();
      if (next < 0) next = 0;
      if (next >= screens.length) next = screens.length - 1;
      state.index = next;
      applyScreen(false);
      var active = tabs[state.index];
      if (active) {
        active.focus();
        if (active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });
    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.preferred = btn.getAttribute('data-view') || 'both';
        applyScreen(false);
      });
    });

    deckRefreshers.push(applyScreen);
    applyScreen(false);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.deck[data-deck]'), buildDeck);

  /* ------------------------------------------------------------------ */
  /* Gallery                                                             */
  /* ------------------------------------------------------------------ */
  var PAGE_SIZE = 12;
  var galleryState = { chapter: 'all', device: 'desktop', query: '', visible: PAGE_SIZE, filtered: [] };
  var galleryChips = document.getElementById('galleryChips');
  var galleryDevice = document.getElementById('galleryDevice');
  var galleryGrid = document.getElementById('galleryGrid');
  var galleryCount = document.getElementById('galleryCount');
  var galleryEmpty = document.getElementById('galleryEmpty');
  var galleryMore = document.getElementById('galleryMore');
  var galleryMoreBtn = document.getElementById('galleryMoreBtn');
  var galleryReset = document.getElementById('galleryReset');
  var gallerySearch = document.getElementById('gallerySearch');

  function screensFor(device, chapter, query) {
    var q = normalize(query);
    return SCREENS.filter(function (s) {
      if (s.modes.indexOf(device) === -1) return false;
      if (chapter !== 'all' && s.chapter !== chapter) return false;
      if (q) {
        var hay = normalize(s.title + ' ' + s.desc + ' ' + s.chapterTitle + ' ' + s.chapterShort + ' ' + s.chapterNum);
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }
  function countFor(device, chapter) {
    var n = 0;
    SCREENS.forEach(function (s) {
      if (s.modes.indexOf(device) !== -1 && (chapter === 'all' || s.chapter === chapter)) n++;
    });
    return n;
  }

  function buildChips() {
    if (!galleryChips) return;
    var html = '<button type="button" class="g-chip" data-chapter="all" aria-pressed="true">' +
      '<span>الكل</span><span class="gc">' + countFor(galleryState.device, 'all') + '</span></button>';
    CHAPTERS.forEach(function (c) {
      html += '<button type="button" class="g-chip" data-chapter="' + esc(c.key) + '" aria-pressed="false" title="' + esc(c.title) + '">' +
        '<span>' + esc(c.short) + '</span><span class="gc">' + countFor(galleryState.device, c.key) + '</span></button>';
    });
    galleryChips.innerHTML = html;
    updateChipsState();
  }
  function updateChipsState() {
    if (!galleryChips) return;
    Array.prototype.forEach.call(galleryChips.querySelectorAll('.g-chip'), function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-chapter') === galleryState.chapter ? 'true' : 'false');
    });
  }
  function updateDeviceButtons() {
    if (!galleryDevice) return;
    Array.prototype.forEach.call(galleryDevice.querySelectorAll('button[data-gdevice]'), function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-gdevice') === galleryState.device ? 'true' : 'false');
    });
  }

  function cardHtml(s, device, index) {
    var isDesktop = device === 'desktop';
    var src = fileFor(s, device);
    var alt = s.title + ' — ' + s.desc;
    var chrome = isDesktop ? '<span class="shot-chrome" aria-hidden="true"><i></i><i></i><i></i></span>' : '';
    var metaChapter = s.chapterNum ? ('الوحدة ' + s.chapterNum + ' · ' + s.chapterShort) : s.chapterTitle;
    return '<button type="button" class="shot-card" data-shot-index="' + index + '" aria-label="عرض شاشة ' + esc(s.title) + ' بحجم كامل">' +
      '<span class="shot-thumb">' + chrome +
        '<img loading="lazy" decoding="async" src="' + esc(src) + '" width="' + (isDesktop ? '1280' : '390') + '" height="' + (isDesktop ? '800' : '1000') + '" alt="' + esc(alt) + '">' +
      '</span>' +
      '<span class="shot-meta">' +
        '<span class="shot-chapter">' + esc(metaChapter) + '</span>' +
        '<span class="shot-title">' + esc(s.title) + '</span>' +
        '<span class="shot-desc">' + esc(s.desc) + '</span>' +
      '</span>' +
    '</button>';
  }

  function renderGallery() {
    if (!galleryGrid) return;
    var list = screensFor(galleryState.device, galleryState.chapter, galleryState.query);
    galleryState.filtered = list;
    var total = list.length;
    var shown = Math.min(galleryState.visible, total);
    galleryGrid.className = 'gallery-grid is-' + galleryState.device;

    if (!total) {
      galleryGrid.innerHTML = '';
      if (galleryEmpty) galleryEmpty.hidden = false;
      if (galleryMore) galleryMore.hidden = true;
      if (galleryCount) galleryCount.textContent = 'لا توجد شاشات مطابقة';
    } else {
      if (galleryEmpty) galleryEmpty.hidden = true;
      var html = '';
      for (var i = 0; i < shown; i++) html += cardHtml(list[i], galleryState.device, i);
      galleryGrid.innerHTML = html;
      if (galleryCount) {
        var noun = total <= 10 ? 'شاشات' : 'شاشة';
        galleryCount.textContent = 'يعرض ' + shown + ' من ' + total + ' ' + noun + ' ' + modeName(galleryState.device);
      }
      if (galleryMore) galleryMore.hidden = shown >= total;
      if (galleryMoreBtn) {
        var left = Math.max(0, total - shown);
        galleryMoreBtn.textContent = 'عرض المزيد — المتبقي: ' + left + ' ' + (left <= 10 ? 'شاشات' : 'شاشة');
      }
    }
    updateChipsState();
  }

  function setGalleryDevice(device) {
    if (galleryState.device === device) return;
    galleryState.device = device;
    galleryState.visible = PAGE_SIZE;
    updateDeviceButtons();
    // chip counts differ per device
    if (galleryChips) {
      Array.prototype.forEach.call(galleryChips.querySelectorAll('.g-chip'), function (btn) {
        var gc = btn.querySelector('.gc');
        if (gc) gc.textContent = countFor(device, btn.getAttribute('data-chapter'));
      });
    }
    renderGallery();
  }

  if (galleryChips) {
    galleryChips.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.g-chip') : null;
      if (!btn) return;
      galleryState.chapter = btn.getAttribute('data-chapter') || 'all';
      galleryState.visible = PAGE_SIZE;
      renderGallery();
    });
  }
  if (galleryDevice) {
    galleryDevice.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('button[data-gdevice]') : null;
      if (!btn) return;
      setGalleryDevice(btn.getAttribute('data-gdevice'));
    });
  }
  if (gallerySearch) {
    gallerySearch.addEventListener('input', function () {
      galleryState.query = gallerySearch.value || '';
      galleryState.visible = PAGE_SIZE;
      renderGallery();
    });
  }
  if (galleryMoreBtn) {
    galleryMoreBtn.addEventListener('click', function () {
      galleryState.visible += PAGE_SIZE;
      renderGallery();
    });
  }
  if (galleryReset) {
    galleryReset.addEventListener('click', function () {
      galleryState.chapter = 'all';
      galleryState.query = '';
      galleryState.visible = PAGE_SIZE;
      if (gallerySearch) gallerySearch.value = '';
      if (galleryChips) {
        Array.prototype.forEach.call(galleryChips.querySelectorAll('.g-chip'), function (btn) {
          btn.setAttribute('aria-pressed', btn.getAttribute('data-chapter') === 'all' ? 'true' : 'false');
        });
      }
      renderGallery();
    });
  }
  if (galleryGrid) {
    galleryGrid.addEventListener('click', function (e) {
      var card = e.target.closest ? e.target.closest('.shot-card') : null;
      if (!card) return;
      var idx = parseInt(card.getAttribute('data-shot-index'), 10);
      if (!isNaN(idx)) openLightbox(idx, card);
    });
  }

  // "استعرض شاشات الوحدة في المعرض" links after decks
  Array.prototype.forEach.call(document.querySelectorAll('[data-goto-gallery]'), function (btn) {
    btn.addEventListener('click', function () {
      var ch = btn.getAttribute('data-goto-gallery') || 'all';
      if (ch !== 'all' && countFor(galleryState.device, ch) === 0) {
        setGalleryDevice(galleryState.device === 'desktop' ? 'phone' : 'desktop');
      }
      galleryState.chapter = ch;
      galleryState.query = '';
      galleryState.visible = PAGE_SIZE;
      if (gallerySearch) gallerySearch.value = '';
      renderGallery();
      var target = document.getElementById('gallery');
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------ */
  /* Lightbox                                                            */
  /* ------------------------------------------------------------------ */
  var lbChapter = document.getElementById('lightboxChapter');
  var lbTitle = document.getElementById('lightboxTitle');
  var lbDesc = document.getElementById('lightboxDesc');
  var lbStage = document.getElementById('lightboxStage');
  var lbClose = document.getElementById('lightboxClose');
  var lbPrev = document.getElementById('lightboxPrev');
  var lbNext = document.getElementById('lightboxNext');
  var lbCounter = document.getElementById('lightboxCounter');
  var lbModes = document.getElementById('lightboxModes');
  var lbModeBtns = lbModes ? Array.prototype.slice.call(lbModes.querySelectorAll('button[data-lbmode]')) : [];
  var lbFigD = lbStage ? lbStage.querySelector('.lb-fig--desktop') : null;
  var lbFigP = lbStage ? lbStage.querySelector('.lb-fig--phone') : null;
  var lbImgD = document.getElementById('lightboxDesktopImg');
  var lbImgP = document.getElementById('lightboxPhoneImg');
  var lbState = { list: [], index: 0, view: 'desktop', trigger: null };

  function renderLightbox() {
    var s = lbState.list[lbState.index];
    if (!s) return;
    var hasD = s.modes.indexOf('desktop') !== -1;
    var hasP = s.modes.indexOf('phone') !== -1;

    if (lbState.view === 'both' && !(hasD && hasP)) lbState.view = hasD ? 'desktop' : 'phone';
    if (lbState.view === 'desktop' && !hasD) lbState.view = hasP ? 'phone' : 'desktop';
    if (lbState.view === 'phone' && !hasP) lbState.view = hasD ? 'desktop' : 'phone';

    lbChapter.textContent = s.chapterNum ? ('الوحدة ' + s.chapterNum + ' · ' + s.chapterTitle) : s.chapterTitle;
    lbTitle.textContent = s.title;
    lbDesc.textContent = s.desc;
    lbStage.setAttribute('data-view', lbState.view);

    lbFigD.hidden = !hasD;
    lbFigP.hidden = !hasP;
    if (hasD) {
      var dsrc = fileFor(s, 'desktop');
      if (lbImgD.getAttribute('src') !== dsrc) lbImgD.src = dsrc;
      lbImgD.alt = s.title + ' — ' + s.desc + ' (على الحاسوب)';
    } else {
      lbImgD.removeAttribute('src');
      lbImgD.alt = '';
    }
    if (hasP) {
      var psrc = fileFor(s, 'phone');
      if (lbImgP.getAttribute('src') !== psrc) lbImgP.src = psrc;
      lbImgP.alt = s.title + ' — ' + s.desc + ' (على الهاتف)';
    } else {
      lbImgP.removeAttribute('src');
      lbImgP.alt = '';
    }

    if (lbModes) lbModes.hidden = !(hasD && hasP);
    lbModeBtns.forEach(function (btn) {
      var mode = btn.getAttribute('data-lbmode');
      if (mode === 'both') btn.hidden = !(hasD && hasP);
      else if (mode === 'desktop') btn.hidden = !hasD;
      else btn.hidden = !hasP;
      btn.setAttribute('aria-pressed', mode === lbState.view ? 'true' : 'false');
    });

    lbCounter.textContent = (lbState.index + 1) + ' / ' + lbState.list.length;
    lbPrev.disabled = lbState.index <= 0;
    lbNext.disabled = lbState.index >= lbState.list.length - 1;
  }

  function openLightbox(index, trigger) {
    if (!lightbox) return;
    lbState.list = galleryState.filtered.slice();
    lbState.index = Math.max(0, Math.min(index, lbState.list.length - 1));
    lbState.trigger = trigger || null;
    var s = lbState.list[lbState.index];
    if (!s) return;
    lbState.view = s.modes.indexOf(galleryState.device) !== -1 ? galleryState.device : s.modes[0];
    renderLightbox();
    if (!lightbox.open) {
      lightbox.showModal();
      lockScroll(true);
    }
  }
  function closeLightbox() { if (lightbox && lightbox.open) lightbox.close(); }
  function lbGo(delta) {
    var next = lbState.index + delta;
    if (next < 0 || next >= lbState.list.length) return;
    lbState.index = next;
    renderLightbox();
  }

  if (lightbox) {
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { lbGo(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { lbGo(1); });
    if (lbModes) {
      lbModes.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('button[data-lbmode]') : null;
        if (!btn) return;
        lbState.view = btn.getAttribute('data-lbmode') || 'desktop';
        renderLightbox();
      });
    }
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('close', function () {
      lockScroll(false);
      if (lbState.trigger && document.body.contains(lbState.trigger)) {
        try { lbState.trigger.focus({ preventScroll: true }); } catch (err) { lbState.trigger.focus(); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.open) return;
      var key = e.key;
      if (key === 'ArrowLeft') { e.preventDefault(); lbGo(1); }
      else if (key === 'ArrowRight') { e.preventDefault(); lbGo(-1); }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Initial gallery render                                              */
  /* ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------ */
  /* Screenshot theme (dark / light)                                      */
  /* ------------------------------------------------------------------ */
  var themeToggle = document.getElementById('themeToggle');
  var themeToggleLabel = document.getElementById('themeToggleLabel');

  function refreshStaticShots() {
    Array.prototype.forEach.call(document.querySelectorAll('img[data-shot-id]'), function (img) {
      var scr = byId[img.getAttribute('data-shot-id')];
      if (scr) img.src = fileFor(scr, img.getAttribute('data-shot-mode') || 'desktop');
    });
  }

  function applyShotTheme(theme, persist) {
    shotTheme = theme === 'light' ? 'light' : 'dark';
    if (document.documentElement) document.documentElement.setAttribute('data-shot-theme', shotTheme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', shotTheme === 'light' ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', shotTheme === 'light' ? 'التبديل إلى عرض اللقطات بالوضع الداكن' : 'التبديل إلى عرض اللقطات بالوضع الفاتح');
    }
    if (themeToggleLabel) themeToggleLabel.textContent = shotTheme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح';
    refreshStaticShots();
    deckRefreshers.forEach(function (refresh) { refresh(false); });
    renderGallery();
    if (lightbox && lightbox.open) renderLightbox();
    if (persist) {
      try { window.localStorage.setItem('ovanza-shot-theme', shotTheme); } catch (err2) {}
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyShotTheme(shotTheme === 'light' ? 'dark' : 'light', true);
    });
  }

  buildChips();
  updateDeviceButtons();
  renderGallery();
  applyShotTheme(shotTheme, false);
})();
