// Usul app: routing, learn stacks, quizzes, progress, settings and service worker.
(function (S) {
  'use strict';
  var t = S.t, pick = S.pick, store = S.store;
  var main = document.getElementById('main');
  var tabbar = document.getElementById('tabbar');
  var toastEl = document.getElementById('toast');
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var view = { name: null, cleanup: null, quiz: null, stack: null };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function today() { return S.dateKey(new Date()); }
  function favs() { return store.get('favs', []); }
  function isRtl() { return S.lang === 'ar'; }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  function setHashSilently(hash) {
    if (location.hash !== hash) history.replaceState(null, '', hash);
  }
  function catTitle(cat) { return pick(cat.title); }
  function tintStyle(id) {
    var p = S.PALETTE[id] || {};
    return '--tint:' + (p.tint || '#D9E8E6') + ';--tint-dark:' + (p.dark || '#1C3030') + ';--deck:' + (p.main || '#0E6B66') + ';--deck-deep:' + (p.deep || '#0A4542');
  }
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    toastEl.classList.remove('show');
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); toastEl.hidden = true; }, 2800);
  }
  function greeting() {
    var h = new Date().getHours();
    return t(h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening');
  }
  function streak() { return S.computeStreak(store.get('days', []), today()); }
  function focusHeading() {
    var h = main.querySelector('h1');
    if (h) h.focus({ preventScroll: true });
  }

  function applyLang(lang) {
    S.lang = lang === 'ar' ? 'ar' : 'en';
    var d = document.documentElement;
    d.lang = S.lang;
    d.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = S.lang === 'ar' ? 'أصول · Usul' : 'Usul · أصول';
    var skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = t('skip');
  }
  var darkQuery = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    var pref = store.get('theme', 'system');
    var dark = pref === 'dark' || (pref === 'system' && darkQuery && darkQuery.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      if (pref !== 'system') m.setAttribute('content', dark ? '#10161C' : '#F3EEE4');
      else m.setAttribute('content', m.media.indexOf('dark') > -1 ? '#10161C' : '#F3EEE4');
    });
  }
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener('change', applyTheme);

  function renderTabs(active) {
    if (!active) { tabbar.hidden = true; document.body.classList.remove('has-tabs'); return; }
    tabbar.hidden = false;
    document.body.classList.add('has-tabs');
    tabbar.setAttribute('aria-label', t('appName'));
    var tabs = [['home', 'home', 'tabHome'], ['topics', 'topics', 'tabTopics'], ['progress', 'progress', 'tabProgress'], ['settings', 'settings', 'tabSettings']];
    tabbar.innerHTML = tabs.map(function (x) {
      var on = x[0] === active;
      return '<a href="#/' + x[0] + '" class="tab' + (on ? ' on' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' +
        S.icon(x[1]) + '<span>' + esc(t(x[2])) + '</span></a>';
    }).join('');
  }

  function bar(backHref, extra) {
    return '<header class="bar">' +
      '<a class="icon-btn" href="' + backHref + '" aria-label="' + esc(t('back')) + '">' + S.icon('prev') + '</a>' +
      (extra || '<span class="bar-spacer"></span>') +
      '</header>';
  }

  // ---------- onboarding ----------
  function renderWelcome() {
    renderTabs(null);
    main.innerHTML =
      '<section class="screen welcome">' +
        '<div class="welcome-hero">' + S.mascot('hello', 132, t('mascot')) +
          '<h1 class="brand" tabindex="-1"><span lang="en" dir="ltr">Usul</span><span class="brand-dot" aria-hidden="true">·</span><span lang="ar" dir="rtl">أصول</span></h1>' +
          '<p class="tagline"><span lang="en" dir="ltr">Learn the language of deals.</span><span lang="ar" dir="rtl">تعلّم لغة الصفقات.</span></p>' +
        '</div>' +
        '<div class="lang-pick" role="group" aria-labelledby="lang-h">' +
          '<h2 id="lang-h" class="lang-h"><span lang="en" dir="ltr">Choose your language</span> · <span lang="ar" dir="rtl">اختر لغتك</span></h2>' +
          '<button type="button" class="lang-btn" data-lang="en" lang="en" dir="ltr"><span class="lang-glyph" aria-hidden="true">Aa</span><span class="lang-name">English</span>' + S.icon('next') + '</button>' +
          '<button type="button" class="lang-btn" data-lang="ar" lang="ar" dir="rtl"><span class="lang-glyph" aria-hidden="true">أب</span><span class="lang-name">العربية</span>' + S.icon('prev') + '</button>' +
        '</div>' +
      '</section>';
    main.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        store.set('lang', b.dataset.lang);
        applyLang(b.dataset.lang);
        go('#/welcome/topics');
      });
    });
  }

  function topicPicker(selected, onChange) {
    var html = '<div class="topic-chips" role="group">' + S.categories().map(function (d) {
      var on = selected.indexOf(d.id) > -1;
      return '<button type="button" class="topic-chip' + (on ? ' on' : '') + '" data-id="' + d.id + '" aria-pressed="' + on + '" style="' + tintStyle(d.id) + '">' +
        '<span class="chip-emoji" aria-hidden="true">' + d.emoji + '</span><span class="chip-label">' + esc(catTitle(d)) + '</span>' +
        '<span class="chip-check" aria-hidden="true">' + S.icon('check') + '</span></button>';
    }).join('') + '</div>';
    return {
      html: html,
      bind: function (root) {
        root.querySelectorAll('.topic-chip').forEach(function (b) {
          b.addEventListener('click', function () {
            var id = b.dataset.id, i = selected.indexOf(id);
            if (i > -1) selected.splice(i, 1); else selected.push(id);
            b.classList.toggle('on', i === -1);
            b.setAttribute('aria-pressed', String(i === -1));
            onChange(selected);
          });
        });
      }
    };
  }

  function renderTopicSetup(mode) {
    renderTabs(null);
    var selected = favs().slice();
    var picker = topicPicker(selected, update);
    var isEdit = mode === 'edit';
    main.innerHTML =
      '<section class="screen setup">' +
        bar(isEdit ? '#/settings' : '#/welcome', isEdit ? '' : '<div class="steps" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="bar-spacer"></span>') +
        '<div class="setup-head">' + S.mascot('calm', 56) +
          '<div><h1 tabindex="-1">' + esc(t(isEdit ? 'favouriteTopics' : 'pickTopics')) + '</h1><p class="muted">' + esc(t('pickTopicsHint')) + '</p></div></div>' +
        picker.html +
        '<div class="sticky-cta"><p class="muted small" id="sel-count" aria-live="polite"></p>' +
        '<button type="button" class="btn primary wide" id="setup-go"></button></div>' +
      '</section>';
    picker.bind(main);
    var btn = main.querySelector('#setup-go');
    function update() {
      var need = S.MIN_FAVS - selected.length;
      main.querySelector('#sel-count').textContent = t('selectedCount', { n: selected.length });
      btn.disabled = need > 0;
      btn.textContent = need > 0 ? t('pickMore', { n: need }) : t(isEdit ? 'save' : 'continue');
    }
    update();
    btn.addEventListener('click', function () {
      if (selected.length < S.MIN_FAVS) return;
      store.set('favs', S.categories().map(function (d) { return d.id; }).filter(function (id) { return selected.indexOf(id) > -1; }));
      if (isEdit) { toast(t('savedToast')); go('#/settings'); return; }
      go('#/welcome/level');
    });
  }

  function levelButtons(current, name) {
    return '<div class="level-row" role="radiogroup" aria-label="' + esc(t('pickLevel')) + '">' + S.LEVELS.map(function (lv) {
      var on = lv === current;
      return '<button type="button" class="level-btn' + (on ? ' on' : '') + '" data-level="' + lv + '" role="radio" aria-checked="' + on + '">' +
        '<strong>' + esc(t('level' + lv.charAt(0).toUpperCase() + lv.slice(1))) + '</strong>' +
        '<span class="muted small">' + esc(t('level' + lv.charAt(0).toUpperCase() + lv.slice(1) + 'Hint')) + '</span></button>';
    }).join('') + '</div>';
  }

  function bindLevelButtons(root, onPick) {
    root.querySelectorAll('.level-btn, .level-chip').forEach(function (b) {
      b.addEventListener('click', function () { onPick(b.dataset.level); });
    });
  }

  function renderLevelSetup() {
    renderTabs(null);
    var current = S.getLevel();
    main.innerHTML =
      '<section class="screen setup">' +
        bar('#/welcome/topics', '<div class="steps" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i></div><span class="bar-spacer"></span>') +
        '<div class="setup-head">' + S.mascot('hello', 56) +
          '<div><h1 tabindex="-1">' + esc(t('pickLevel')) + '</h1><p class="muted">' + esc(t('pickLevelHint')) + '</p></div></div>' +
        levelButtons(current) +
        '<div class="sticky-cta"><button type="button" class="btn primary wide" id="level-go">' + esc(t('startLearning')) + '</button></div>' +
      '</section>';
    bindLevelButtons(main, function (lv) {
      current = S.setLevel(lv);
      main.querySelectorAll('.level-btn').forEach(function (b) {
        var on = b.dataset.level === current;
        b.classList.toggle('on', on);
        b.setAttribute('aria-checked', String(on));
      });
    });
    main.querySelector('#level-go').addEventListener('click', function () {
      S.setLevel(current);
      store.set('onboarded', true);
      go('#/home');
    });
  }

  function levelChips(current) {
    return '<div class="level-switch" role="radiogroup" aria-label="' + esc(t('changeLevel')) + '">' + S.LEVELS.map(function (lv) {
      var on = lv === current;
      return '<button type="button" class="level-chip' + (on ? ' on' : '') + '" data-level="' + lv + '" role="radio" aria-checked="' + on + '">' + esc(S.levelLabel(lv)) + '</button>';
    }).join('') + '</div>';
  }

  function suggestBanner(catId, level) {
    if (!S.shouldSuggestLevelUp(catId, level)) return '';
    var next = S.nextLevel(level);
    if (!next) return '';
    return '<div class="suggest" id="suggest-box"><p>' + esc(t('suggestUp', { level: S.levelLabel(next) })) + '</p>' +
      '<div class="cta-pair">' +
      '<button type="button" class="btn primary wide" id="suggest-yes">' + esc(t('switchNow', { level: S.levelLabel(next) })) + '</button>' +
      '<button type="button" class="btn ghost wide" id="suggest-no">' + esc(t('notNow')) + '</button></div></div>';
  }
  function bindSuggest(catId, level, after) {
    var box = main.querySelector('#suggest-box');
    if (!box) return;
    var next = S.nextLevel(level);
    main.querySelector('#suggest-yes').addEventListener('click', function () {
      S.setLevel(next);
      toast(t('levelSaved', { level: S.levelLabel(next) }));
      after(next);
    });
    main.querySelector('#suggest-no').addEventListener('click', function () {
      S.dismissSuggest(catId, level);
      box.remove();
    });
  }

  // ---------- home ----------
  function catTile(cat, compact) {
    var lv = S.getLevel();
    var st = S.categoryStats(cat.id, lv);
    var href = '#/topic/' + cat.id;
    return '<a class="deck-tile" href="' + href + '" style="' + tintStyle(cat.id) + '">' +
      '<div class="deck-illo" aria-hidden="true">' + S.illustration(cat.id, cat.id) + '</div>' +
      '<div class="deck-meta"><span class="deck-emoji" aria-hidden="true">' + cat.emoji + '</span>' +
      '<strong>' + esc(catTitle(cat)) + '</strong>' +
      '<span class="muted small">' + esc(t('learnedOf', { a: st.learned, b: st.cards })) + '</span></div></a>';
  }

  function renderHome() {
    renderTabs('home');
    var lv = S.getLevel();
    var n = streak();
    var learned = store.get('learned', []).length;
    var quizzes = (store.get('quizLog', []) || []).length;
    var weak = S.weakestTopics(2);
    var tiles = favs().map(S.catById).filter(Boolean).map(function (c) { return catTile(c); }).join('');
    var firstFav = S.catById(favs()[0]) || S.categories()[0];
    main.innerHTML =
      '<section class="screen home">' +
        '<header class="home-head"><div><p class="eyebrow">' + esc(greeting()) + '</p><h1 tabindex="-1">' + esc(t('homeTitle')) + '</h1></div>' +
        '<button type="button" class="level-chip" id="home-level" aria-label="' + esc(t('changeLevel')) + '">' + esc(S.levelLabel(lv)) + '</button></header>' +
        '<div class="stat-grid">' +
          '<div class="stat"><b>' + n + '</b><span>' + esc(t('streak')) + '</span></div>' +
          '<div class="stat"><b>' + learned + '</b><span>' + esc(t('learned')) + '</span></div>' +
          '<div class="stat"><b>' + quizzes + '</b><span>' + esc(t('quizzesTaken')) + '</span></div>' +
        '</div>' +
        '<div class="quick-actions">' +
          '<a class="btn primary" href="' + (firstFav ? '#/learn/' + firstFav.id : '#/topics') + '">' + S.icon('bulb') + esc(t('startLearn')) + '</a>' +
          '<a class="btn" href="' + (firstFav ? '#/quiz/' + firstFav.id : '#/topics') + '">' + S.icon('quiz') + esc(t('startQuiz')) + '</a>' +
        '</div>' +
        '<a class="rapid-card deck-tile" href="#/rapid" style="display:block;text-decoration:none;color:inherit;padding:16px">' +
          '<strong>' + esc(t('rapidFire')) + '</strong><p class="muted small">' + esc(t('rapidFireSub')) + '</p></a>' +
        (weak.length ? '<h2>' + esc(t('weakest')) + '</h2><div class="weak-list">' + weak.map(function (w) {
          var c = S.catById(w.cat);
          if (!c) return '';
          return '<a class="weak-item" href="#/quiz/' + c.id + '"><span>' + c.emoji + ' ' + esc(catTitle(c)) + '</span><span class="muted small">' + esc(t('accuracy', { n: Math.round(w.ratio * 100) })) + '</span></a>';
        }).join('') + '</div>' : '') +
        '<div class="section-row"><h2>' + esc(t('yourTopics')) + '</h2><a class="link" href="#/topics">' + esc(t('seeAll')) + '</a></div>' +
        '<div class="deck-grid">' + tiles + '</div>' +
        '<p class="disclaimer-line">' + esc(t('disclaimerLine')) + '</p>' +
      '</section>';
    main.querySelector('#home-level').addEventListener('click', function () { openLevelSheet(function () { renderHome(); }); });
  }

  function openLevelSheet(onDone) {
    var current = S.getLevel();
    var wrap = document.createElement('div');
    wrap.className = 'sheet';
    wrap.innerHTML = '<div class="sheet-card" role="dialog" aria-label="' + esc(t('pickLevel')) + '">' +
      '<div class="bar"><strong>' + esc(t('pickLevel')) + '</strong><button type="button" class="icon-btn" id="sheet-close" aria-label="' + esc(t('close')) + '">' + S.icon('close') + '</button></div>' +
      '<p class="muted small">' + esc(t('pickLevelHint')) + '</p>' +
      levelButtons(current) +
      '<button type="button" class="btn primary wide" id="sheet-save" style="margin-top:14px">' + esc(t('save')) + '</button>' +
      '</div>';
    document.body.appendChild(wrap);
    function close() { wrap.remove(); }
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    wrap.querySelector('#sheet-close').addEventListener('click', close);
    bindLevelButtons(wrap, function (lv) {
      current = lv;
      wrap.querySelectorAll('.level-btn').forEach(function (b) {
        var on = b.dataset.level === current;
        b.classList.toggle('on', on);
        b.setAttribute('aria-checked', String(on));
      });
    });
    wrap.querySelector('#sheet-save').addEventListener('click', function () {
      S.setLevel(current);
      toast(t('levelSaved', { level: S.levelLabel(current) }));
      close();
      if (onDone) onDone(current);
    });
  }

  // ---------- topics & hub ----------
  function renderTopics() {
    renderTabs('topics');
    main.innerHTML =
      '<section class="screen">' +
        '<header class="home-head"><div><h1 tabindex="-1">' + esc(t('topics')) + '</h1><p class="muted">' + esc(t('topicsSub')) + '</p></div>' +
        '<button type="button" class="level-chip" id="topics-level">' + esc(S.levelLabel(S.getLevel())) + '</button></header>' +
        '<div class="deck-grid">' + S.categories().map(function (c) { return catTile(c); }).join('') + '</div>' +
      '</section>';
    main.querySelector('#topics-level').addEventListener('click', function () { openLevelSheet(function () { renderTopics(); }); });
  }

  function renderHub(id) {
    var cat = S.catById(id);
    if (!cat) return renderNotFound();
    renderTabs('topics');
    var lv = S.getLevel();
    var st = S.categoryStats(id, lv);
    var scoreLine = st.score ? t('lastScore', { a: st.score.last, b: st.score.total }) : t('questionsAtLevel', { n: st.questions });
    main.innerHTML =
      '<section class="screen" style="' + tintStyle(id) + '">' +
        bar('#/topics') +
        '<div class="hub-hero"><div class="illo-wrap">' + S.illustration(id, id) + '</div>' +
        '<p class="eyebrow">' + cat.emoji + ' ' + esc(S.levelLabel(lv)) + '</p>' +
        '<h1 tabindex="-1">' + esc(catTitle(cat)) + '</h1>' +
        '<p class="muted">' + esc(pick(cat.blurb)) + '</p></div>' +
        levelChips(lv) +
        '<div class="hub-actions">' +
          '<a class="btn primary wide" href="#/learn/' + id + '">' + esc(t('startThisLevel')) + '</a>' +
          '<a class="btn wide" href="#/quiz/' + id + '">' + esc(t('quizThisLevel')) + '</a>' +
        '</div>' +
        '<p class="muted small">' + esc(t('learnedOf', { a: st.learned, b: st.cards })) + ' · ' + esc(scoreLine) + '</p>' +
        suggestBanner(id, lv) +
        '<p class="disclaimer-line">' + esc(t('disclaimerLine')) + '</p>' +
      '</section>';
    bindLevelButtons(main, function (next) {
      if (next === lv) return;
      S.setLevel(next);
      renderHub(id);
    });
    bindSuggest(id, lv, function () { renderHub(id); });
  }

  // ---------- learn stack ----------
  function renderStack(kind, catId, index) {
    var cat, cards, back, doneHash;
    var lv = S.getLevel();
    if (kind === 'saved') {
      renderTabs('progress');
      var ids = store.get('saved', []);
      cards = ids.map(function (id) { return S.cardIndex[id] && S.cardIndex[id].card; }).filter(Boolean);
      // restore cat from index for illustration
      cat = cards[0] && S.cardIndex[ids[0]] ? S.cardIndex[ids[0]].cat : { id: 'multifamily', title: { en: t('savedTitle'), ar: t('savedTitle') } };
      back = '#/saved';
      doneHash = '#/saved';
    } else {
      cat = S.catById(catId);
      if (!cat) return renderNotFound();
      renderTabs('topics');
      cards = S.cardsAt(cat, lv);
      back = '#/topic/' + catId;
      doneHash = '#/done/learn/' + catId;
    }
    if (!cards.length) {
      main.innerHTML = '<section class="screen empty">' + bar(back) + S.mascot('calm', 96) + '<h1 tabindex="-1">' + esc(t('noContent')) + '</h1></section>';
      return;
    }
    index = Math.max(0, Math.min(cards.length - 1, +index || 0));
    view.stack = { kind: kind, catId: catId, index: index };

    function paint(i, silent) {
      index = Math.max(0, Math.min(cards.length - 1, i));
      view.stack.index = index;
      var card = cards[index];
      var row = S.cardIndex[card.id] || { cat: cat, level: lv };
      var tintCat = row.cat || cat;
      if (!silent) {
        if (kind === 'saved') setHashSilently('#/saved/' + index);
        else setHashSilently('#/learn/' + catId + '/' + index);
      }
      var saved = S.isSaved(card.id);
      main.innerHTML =
        '<section class="screen card-screen" style="' + tintStyle(tintCat.id) + '">' +
          '<header class="bar">' +
            '<a class="icon-btn" href="' + back + '" aria-label="' + esc(t('back')) + '">' + S.icon('prev') + '</a>' +
            '<div class="progress-mini" style="flex:1"><div class="bar-track"><div class="bar-fill" style="width:' + ((index + 1) / cards.length * 100) + '%"></div></div>' +
            '<p class="muted small" id="card-pos">' + esc(t('cardOf', { a: index + 1, b: cards.length })) + '</p></div>' +
            '<button type="button" class="level-chip" id="learn-level">' + esc(S.levelLabel(S.getLevel())) + '</button>' +
          '</header>' +
          '<article class="idea-card" data-card="' + card.id + '">' +
            '<div class="illo-wrap">' + S.illustration(tintCat.id, card.id) + '</div>' +
            '<p class="deck-chip">' + tintCat.emoji + ' ' + esc(catTitle(tintCat)) + '</p>' +
            '<h1 tabindex="-1">' + esc(pick(card.title)) + '</h1>' +
            '<p class="body">' + esc(pick(card.body)) + '</p>' +
            '<div class="takeaway"><strong>' + esc(t('takeaway')) + '</strong><p>' + esc(pick(card.takeaway)) + '</p></div>' +
            (card.source && card.source.url ? '<a class="source link" href="' + esc(card.source.url) + '" target="_blank" rel="noopener noreferrer">' + S.icon('link') + ' ' + esc(card.source.title || t('source')) + '</a>' : '') +
          '</article>' +
          '<div class="card-acts">' +
            '<button type="button" class="act" id="btn-save" aria-pressed="' + saved + '">' + S.icon('saved') + '<span>' + esc(t(saved ? 'actSaved' : 'actSave')) + '</span></button>' +
            '<button type="button" class="act" id="btn-listen">' + S.icon('speaker') + '<span>' + esc(t('actListen')) + '</span></button>' +
            '<button type="button" class="act" id="btn-share">' + S.icon('share') + '<span>' + esc(t('share')) + '</span></button>' +
          '</div>' +
          '<div class="nav-arrows">' +
            '<button type="button" class="icon-btn" id="prev" aria-label="' + esc(t('prev')) + '"' + (index === 0 ? ' disabled' : '') + '>' + S.icon('prev') + '</button>' +
            (index === cards.length - 1
              ? '<button type="button" class="btn primary" id="finish">' + esc(t('finish')) + '</button>'
              : '<button type="button" class="btn primary" id="next">' + esc(t('next')) + '</button>') +
          '</div>' +
          '<p class="hint muted small">' + esc(t('swipeHint')) + '</p>' +
        '</section>';
      focusHeading();
      main.querySelector('#learn-level').addEventListener('click', function () {
        if (kind === 'saved') return openLevelSheet(function () {});
        openLevelSheet(function () { renderStack('learn', catId, 0); });
      });
      main.querySelector('#btn-save').addEventListener('click', function () {
        var now = S.toggleSaved(card.id);
        toast(t(now ? 'savedToast' : 'unsavedToast'));
        paint(index, true);
      });
      main.querySelector('#btn-listen').addEventListener('click', function () {
        var btn = main.querySelector('#btn-listen');
        if (S.speech.isSpeaking()) { S.speech.stop(); btn.innerHTML = S.icon('speaker') + '<span>' + esc(t('actListen')) + '</span>'; return; }
        var text = pick(card.title) + '. ' + pick(card.body) + ' ' + pick(card.takeaway);
        S.speech.speak(text, S.lang, {
          onstart: function () { btn.innerHTML = S.icon('stop') + '<span>' + esc(t('actStop')) + '</span>'; },
          onend: function () { if (btn) btn.innerHTML = S.icon('speaker') + '<span>' + esc(t('actListen')) + '</span>'; }
        }).then(function (res) {
          if (!res.ok) {
            var reason = res.reason === 'novoice' ? (S.lang === 'ar' ? 'noVoiceAr' : 'noVoice') : (res.reason === 'unsupported' ? 'noSpeech' : 'speechError');
            toast(t(reason));
          }
        });
      });
      main.querySelector('#btn-share').addEventListener('click', shareCard);
      function shareCard() {
        var text = t('shareText', { title: pick(card.title) }) + '\n\n' + pick(card.takeaway);
        if (navigator.share) {
          navigator.share({ title: pick(card.title), text: text }).then(function () { toast(t('shared')); }).catch(function () {});
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { toast(t('copied')); }).catch(function () { toast(t('shareUnavailable')); });
        } else toast(t('shareUnavailable'));
      }
      var prev = main.querySelector('#prev');
      if (prev) prev.addEventListener('click', function () { if (index > 0) { S.speech.stop(); paint(index - 1); } });
      var next = main.querySelector('#next');
      if (next) next.addEventListener('click', function () { S.speech.stop(); paint(index + 1); });
      var fin = main.querySelector('#finish');
      if (fin) fin.addEventListener('click', finishStack);
      bindSwipe(main.querySelector('.idea-card'));
    }

    function finishStack() {
      S.speech.stop();
      if (kind !== 'saved') {
        S.markLearned(cards.map(function (c) { return c.id; }));
        S.recordLearnedDay(today());
        go(doneHash);
      } else go('#/saved');
    }

    function bindSwipe(el) {
      if (!el) return;
      var x0 = null;
      el.addEventListener('touchstart', function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
      el.addEventListener('touchend', function (e) {
        if (x0 == null) return;
        var dx = e.changedTouches[0].clientX - x0;
        x0 = null;
        var goNext = isRtl() ? dx > 50 : dx < -50;
        var goPrev = isRtl() ? dx < -50 : dx > 50;
        if (goNext) {
          if (index === cards.length - 1) finishStack();
          else { S.speech.stop(); paint(index + 1); }
        } else if (goPrev && index > 0) { S.speech.stop(); paint(index - 1); }
      }, { passive: true });
    }

    function onKey(e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); isRtl() ? (index > 0 && paint(index - 1)) : (index < cards.length - 1 ? paint(index + 1) : finishStack()); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); isRtl() ? (index < cards.length - 1 ? paint(index + 1) : finishStack()) : (index > 0 && paint(index - 1)); }
      if (e.key === 'Escape') go(back);
    }
    document.addEventListener('keydown', onKey);
    view.cleanup = function () { document.removeEventListener('keydown', onKey); S.speech.stop(); };
    view.goto = function (i) { paint(i, true); };
    paint(index);
  }

  function renderLearnDone(catId) {
    var cat = S.catById(catId);
    if (!cat) return renderNotFound();
    renderTabs('topics');
    var n = S.cardsAt(cat, S.getLevel()).length;
    main.innerHTML =
      '<section class="screen done">' +
        S.mascot('cheer', 130, t('mascot')) +
        '<p class="eyebrow">' + esc(catTitle(cat)) + '</p>' +
        '<h1 tabindex="-1">' + esc(t('congrats')) + '</h1>' +
        '<p class="lead">' + esc(t('congratsSub', { n: n })) + '</p>' +
        '<p class="muted">' + esc(t('congratsStreak', { n: streak() })) + '</p>' +
        '<div class="done-card">' +
          '<a class="btn primary wide" href="#/quiz/' + catId + '">' + esc(t('startQuizAfter')) + '</a>' +
          '<a class="btn ghost wide" href="#/topic/' + catId + '">' + esc(t('skipQuiz')) + '</a>' +
        '</div></section>';
  }

  // ---------- quiz ----------
  function renderQuiz(catId, kind) {
    kind = kind || 'quiz';
    var cat = catId && kind !== 'rapid' && kind !== 'review' ? S.catById(catId) : null;
    var lv = S.getLevel();
    var qs, back, title;
    if (kind === 'rapid') {
      renderTabs('home');
      qs = S.rapidQuestions(S.RAPID_LENGTH, 'rapid|' + today() + '|' + store.get('quizLog', []).length);
      back = '#/home';
      title = t('rapidFire');
      catId = 'rapid';
    } else if (kind === 'review') {
      renderTabs('progress');
      var missed = store.get('missed', {});
      qs = Object.keys(missed).map(function (id) { return S.questionIndex[id] && S.questionIndex[id].q; }).filter(Boolean);
      back = '#/progress';
      title = t('missedTitle');
      catId = 'review';
      if (!qs.length) {
        main.innerHTML = '<section class="screen empty">' + bar(back) + S.mascot('calm', 96) + '<h1 tabindex="-1">' + esc(t('missedEmpty')) + '</h1><p class="muted">' + esc(t('missedEmptySub')) + '</p></section>';
        return;
      }
    } else {
      if (!cat) return renderNotFound();
      renderTabs('topics');
      qs = S.sampleQuiz(S.questionsAt(cat, lv), S.QUIZ_LENGTH, catId + '|' + lv + '|' + today() + '|' + store.get('quizLog', []).length);
      back = '#/topic/' + catId;
      title = catTitle(cat);
      if (!qs.length) {
        main.innerHTML = '<section class="screen empty">' + bar(back) + '<h1 tabindex="-1">' + esc(t('noContent')) + '</h1></section>';
        return;
      }
    }

    var state = { i: 0, score: 0, answered: false, missed: [], correct: [], qs: qs };

    function paintQuestion() {
      state.answered = false;
      var q = qs[state.i];
      var body;
      if (q.type === 'calc') {
        body = '<div class="calc-box">' +
          '<p class="muted small">' + esc(t('calcHint', { unit: S.unitLabel(q.unit) })) + '</p>' +
          '<div class="calc-row"><input id="calc-in" inputmode="decimal" autocomplete="off" aria-label="' + esc(t('calcYourAnswer')) + '"><span class="calc-unit">' + esc(q.unit || '') + '</span></div>' +
          '<button type="button" class="btn primary wide" id="calc-check">' + esc(t('calcCheck')) + '</button></div>';
      } else {
        var opts = pick(q.options) || [];
        body = '<div class="options" role="group">' + opts.map(function (opt, i) {
          return '<button type="button" class="option" data-i="' + i + '"><span class="opt-key">' + 'ABCD'.charAt(i) + '</span><span>' + esc(opt) + '</span></button>';
        }).join('') + '</div>';
      }
      main.innerHTML =
        '<section class="screen quiz">' +
          '<header class="bar">' +
            '<a class="icon-btn" href="' + back + '" aria-label="' + esc(t('back')) + '">' + S.icon('prev') + '</a>' +
            '<div style="flex:1"><p class="muted small">' + esc(title) + '</p>' +
            '<p class="muted small">' + esc(t('question', { a: state.i + 1, b: qs.length })) + '</p></div>' +
            (kind === 'quiz' ? '<button type="button" class="level-chip" id="quiz-level">' + esc(S.levelLabel(lv)) + '</button>' : '') +
          '</header>' +
          '<div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:' + (state.i / qs.length * 100) + '%"></div></div>' +
          '<h1 tabindex="-1" class="q-title">' + esc(pick(q.q)) + '</h1>' +
          body +
          '<div id="explain" hidden></div>' +
        '</section>';
      focusHeading();
      if (kind === 'quiz' && main.querySelector('#quiz-level')) {
        main.querySelector('#quiz-level').addEventListener('click', function () {
          openLevelSheet(function (next) {
            if (next !== lv && state.i > 0) {
              if (confirm(t('switchLevelConfirm', { level: S.levelLabel(next) }))) go('#/quiz/' + catId);
              else render();
            } else go('#/quiz/' + catId);
          });
        });
      }
      if (q.type === 'calc') {
        var input = main.querySelector('#calc-in');
        input.focus();
        function submitCalc() {
          if (state.answered) return;
          answerCalc(S.scoreCalc(q, input.value), input.value);
        }
        main.querySelector('#calc-check').addEventListener('click', submitCalc);
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submitCalc(); } });
      } else {
        main.querySelectorAll('.option').forEach(function (b) {
          b.addEventListener('click', function () { answerMc(+b.dataset.i); });
        });
      }
    }

    function showExplain(ok) {
      var q = qs[state.i];
      var box = main.querySelector('#explain');
      box.hidden = false;
      box.innerHTML =
        '<p class="' + (ok ? 'good-msg' : 'bad-msg') + '"><strong>' + esc(t(ok ? 'correct' : 'incorrect')) + '</strong></p>' +
        '<div class="worked"><strong>' + esc(q.type === 'calc' ? t('worked') : t('explanation')) + '</strong><p>' + esc(pick(q.explain)) + '</p>' +
        (q.type === 'calc' ? '<p class="muted small">' + esc(String(q.answer) + ' ' + (q.unit || '')) + '</p>' : '') +
        '</div>' +
        '<button type="button" class="btn primary wide" id="q-next">' + esc(state.i === qs.length - 1 ? t('seeResults') : t('nextQuestion')) + '</button>';
      main.querySelector('#q-next').addEventListener('click', function () {
        if (state.i === qs.length - 1) paintResult();
        else { state.i += 1; paintQuestion(); }
      });
      main.querySelector('#q-next').focus();
    }

    function answerMc(i) {
      if (state.answered) return;
      state.answered = true;
      var q = qs[state.i];
      var ok = i === q.answer;
      if (ok) { state.score += 1; state.correct.push(q.id); } else state.missed.push(q.id);
      main.querySelectorAll('.option').forEach(function (b, idx) {
        b.disabled = true;
        if (idx === q.answer) b.classList.add('correct');
        if (idx === i && !ok) b.classList.add('wrong');
      });
      showExplain(ok);
    }
    function answerCalc(ok, raw) {
      if (state.answered) return;
      state.answered = true;
      var q = qs[state.i];
      if (ok) { state.score += 1; state.correct.push(q.id); } else state.missed.push(q.id);
      var input = main.querySelector('#calc-in');
      if (input) { input.disabled = true; input.parentElement.style.borderColor = ok ? 'var(--good)' : 'var(--bad)'; }
      var chk = main.querySelector('#calc-check');
      if (chk) chk.hidden = true;
      showExplain(ok);
    }

    function paintResult() {
      var total = qs.length;
      var entry = {
        cat: catId, level: lv, date: today(), score: state.score, total: total,
        missed: state.missed, correct: state.correct, kind: kind
      };
      S.recordQuiz(entry);
      S.recordLearnedDay(today());
      var msg = state.score === total ? 'scorePerfect' : state.score >= total * 0.7 ? 'scoreGood' : 'scoreLow';
      var missedRows = state.missed.map(function (id) {
        var row = S.questionIndex[id];
        var q = row ? row.q : qs.filter(function (x) { return x.id === id; })[0];
        if (!q) return '';
        return '<div class="progress-row"><span>' + esc(pick(q.q)) + '</span></div>';
      }).join('');
      var homeHref = kind === 'rapid' ? '#/home' : kind === 'review' ? '#/progress' : '#/topic/' + catId;
      main.innerHTML =
        '<section class="screen done result">' +
          S.mascot(state.score === total ? 'cheer' : 'hello', 130, t('mascot')) +
          '<p class="eyebrow">' + esc(kind === 'rapid' ? t('rapidDone') : t('quizDone')) + '</p>' +
          '<h1 tabindex="-1">' + esc(t('score', { a: state.score, b: total })) + '</h1>' +
          '<p class="lead">' + esc(t(msg)) + '</p>' +
          (kind === 'quiz' ? suggestBanner(catId, lv) : '') +
          (missedRows ? '<div class="result-missed"><h2>' + esc(t('missedTitle')) + '</h2>' + missedRows + '</div>' : '') +
          '<div class="done-card">' +
            '<a class="btn primary wide" href="' + homeHref + '">' + esc(t('home')) + '</a>' +
            '<button type="button" class="btn ghost wide" id="retake">' + esc(t('retake')) + '</button>' +
            (state.missed.length && kind !== 'review' ? '<a class="btn ghost wide" href="#/review">' + esc(t('reviewMissed')) + '</a>' : '') +
          '</div>' +
          '<p class="disclaimer-line">' + esc(t('disclaimerLine')) + '</p>' +
        '</section>';
      bindSuggest(catId, lv, function () { go('#/quiz/' + catId); });
      main.querySelector('#retake').addEventListener('click', function () {
        if (kind === 'rapid') go('#/rapid');
        else if (kind === 'review') go('#/review');
        else go('#/quiz/' + catId);
        // force re-render even if hash is same
        render();
      });
      focusHeading();
    }

    function onKey(e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var map = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
      var n = map[e.key.toLowerCase()];
      if (n != null && main.querySelector('.option') && !state.answered) { e.preventDefault(); answerMc(n); }
    }
    document.addEventListener('keydown', onKey);
    view.cleanup = function () { document.removeEventListener('keydown', onKey); };
    view.quiz = state;
    paintQuestion();
  }

  // ---------- progress / saved / settings ----------
  function renderProgress() {
    renderTabs('progress');
    var lv = S.getLevel();
    var weak = S.weakestTopics(5);
    var missedN = Object.keys(store.get('missed', {})).length;
    var rows = S.categories().map(function (c) {
      var st = S.categoryStats(c.id, lv);
      var pct = st.cards ? Math.round(st.learned / st.cards * 100) : 0;
      var score = st.score ? t('bestScore', { a: st.score.best, b: st.score.total }) : '—';
      return '<a class="progress-row" href="#/topic/' + c.id + '"><span>' + c.emoji + ' ' + esc(catTitle(c)) + '</span>' +
        '<span class="muted small">' + esc(t('learnedOf', { a: st.learned, b: st.cards })) + ' · ' + esc(score) + '</span></a>';
    }).join('');
    main.innerHTML =
      '<section class="screen">' +
        '<header class="home-head"><div><h1 tabindex="-1">' + esc(t('progressTitle')) + '</h1><p class="muted">' + esc(t('progressSub')) + '</p></div>' +
        '<button type="button" class="level-chip" id="prog-level">' + esc(S.levelLabel(lv)) + '</button></header>' +
        '<div class="stat-grid">' +
          '<div class="stat"><b>' + streak() + '</b><span>' + esc(t('streak')) + '</span></div>' +
          '<div class="stat"><b>' + store.get('learned', []).length + '</b><span>' + esc(t('learned')) + '</span></div>' +
          '<div class="stat"><b>' + store.get('saved', []).length + '</b><span>' + esc(t('saved')) + '</span></div>' +
        '</div>' +
        '<div class="hub-actions">' +
          '<a class="btn wide" href="#/review">' + esc(t('reviewMissed')) + (missedN ? ' (' + missedN + ')' : '') + '</a>' +
          '<a class="btn wide" href="#/saved">' + esc(t('savedTitle')) + '</a>' +
        '</div>' +
        '<h2>' + esc(t('weakest')) + '</h2>' +
        (weak.length ? '<div class="weak-list">' + weak.map(function (w) {
          var c = S.catById(w.cat);
          if (!c) return '';
          return '<a class="weak-item" href="#/quiz/' + c.id + '"><span>' + c.emoji + ' ' + esc(catTitle(c)) + '</span><span class="muted small">' + esc(t('accuracy', { n: Math.round(w.ratio * 100) })) + '</span></a>';
        }).join('') + '</div>' : '<p class="muted">' + esc(t('weakestEmpty')) + '</p>') +
        '<h2>' + esc(t('yourTopics')) + '</h2><div class="weak-list">' + rows + '</div>' +
      '</section>';
    main.querySelector('#prog-level').addEventListener('click', function () { openLevelSheet(function () { renderProgress(); }); });
  }

  function renderSaved() {
    renderTabs('progress');
    var ids = store.get('saved', []);
    var items = ids.map(function (id) { return S.cardIndex[id]; }).filter(Boolean);
    main.innerHTML =
      '<section class="screen">' +
        bar('#/progress') +
        '<h1 tabindex="-1">' + esc(t('savedTitle')) + '</h1>' +
        (items.length
          ? '<div class="weak-list" style="margin-top:14px">' + items.map(function (row, i) {
              return '<a class="progress-row" href="#/saved/' + i + '"><span>' + esc(pick(row.card.title)) + '</span><span class="muted small">' + esc(catTitle(row.cat)) + '</span></a>';
            }).join('') + '</div>'
          : '<div class="empty">' + S.mascot('calm', 96) + '<p>' + esc(t('savedEmpty')) + '</p><p class="muted">' + esc(t('savedEmptySub')) + '</p></div>') +
      '</section>';
  }

  function renderSettings() {
    renderTabs('settings');
    var theme = store.get('theme', 'system');
    var lv = S.getLevel();
    var ver = (self.USUL_VERSION || '1.0') + (self.USUL_BUILD ? ' (' + self.USUL_BUILD + ')' : '');
    main.innerHTML =
      '<section class="screen settings">' +
        '<h1 tabindex="-1">' + esc(t('settings')) + '</h1>' +
        '<h2>' + esc(t('language')) + '</h2>' +
        '<div class="segmented" role="radiogroup">' +
          '<button type="button" class="' + (S.lang === 'en' ? 'on' : '') + '" data-lang="en">' + esc(t('langEnglish')) + '</button>' +
          '<button type="button" class="' + (S.lang === 'ar' ? 'on' : '') + '" data-lang="ar">' + esc(t('langArabic')) + '</button>' +
        '</div>' +
        '<h2>' + esc(t('theme')) + '</h2>' +
        '<div class="segmented" role="radiogroup">' +
          ['system', 'light', 'dark'].map(function (th) {
            var label = t(th === 'system' ? 'themeSystem' : th === 'light' ? 'themeLight' : 'themeDark');
            return '<button type="button" class="' + (theme === th ? 'on' : '') + '" data-theme="' + th + '">' + esc(label) + '</button>';
          }).join('') +
        '</div>' +
        '<h2>' + esc(t('difficulty')) + '</h2>' +
        levelButtons(lv) +
        '<p class="muted small">' + esc(t('autoSuggestNote')) + '</p>' +
        '<h2>' + esc(t('favouriteTopics')) + '</h2>' +
        '<a class="btn wide" href="#/settings/topics">' + esc(t('editTopics')) + '</a>' +
        '<h2>' + esc(t('privacy')) + '</h2><p class="muted">' + esc(t('privacyText')) + '</p>' +
        '<h2>' + esc(t('disclaimer')) + '</h2><p class="muted">' + esc(t('disclaimerText')) + '</p>' +
        '<button type="button" class="btn danger wide" id="reset">' + esc(t('resetProgress')) + '</button>' +
        '<p class="muted small" style="margin-top:16px">' + esc(t('version', { v: ver })) + ' · ' + esc(t('offlineReady')) + '</p>' +
      '</section>';
    main.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        store.set('lang', b.dataset.lang);
        applyLang(b.dataset.lang);
        renderSettings();
      });
    });
    main.querySelectorAll('[data-theme]').forEach(function (b) {
      b.addEventListener('click', function () {
        store.set('theme', b.dataset.theme);
        applyTheme();
        renderSettings();
      });
    });
    bindLevelButtons(main, function (next) {
      S.setLevel(next);
      toast(t('levelSaved', { level: S.levelLabel(next) }));
      renderSettings();
    });
    main.querySelector('#reset').addEventListener('click', function () {
      if (!confirm(t('resetConfirm'))) return;
      S.resetProgress();
      toast(t('resetDone'));
      renderSettings();
    });
  }

  function renderNotFound() {
    renderTabs(null);
    main.innerHTML = '<section class="screen empty">' + S.mascot('calm', 96) + '<h1 tabindex="-1">' + esc(t('notFound')) + '</h1><a class="btn primary" href="#/home">' + esc(t('home')) + '</a></section>';
  }

  // ---------- router ----------
  function render() {
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    var onboarded = store.get('onboarded', false) && favs().length >= 1;
    var route = parts[0] || '';

    if (view.name === 'learn' && view.stack && view.goto && route === 'learn' && parts[1] === view.stack.catId) {
      view.goto(+(parts[2]) || 0); return;
    }
    if (view.name === 'saved-stack' && view.goto && route === 'saved' && parts[1] != null) {
      view.goto(+parts[1] || 0); return;
    }

    if (view.cleanup) { view.cleanup(); view.cleanup = null; }
    view.goto = null;
    view.stack = null;

    if (!onboarded && route !== 'welcome') {
      if (!store.get('lang', null)) return go('#/welcome');
      if (route !== 'welcome') {
        if (!favs().length) return go('#/welcome/topics');
        return go('#/welcome/level');
      }
    }
    window.scrollTo(0, 0);
    clearTimeout(toastTimer); toastEl.classList.remove('show'); toastEl.hidden = true;
    view.name = route;
    switch (route) {
      case 'welcome':
        if (parts[1] === 'topics') renderTopicSetup('onboard');
        else if (parts[1] === 'level') renderLevelSetup();
        else renderWelcome();
        break;
      case '': case 'home': renderHome(); break;
      case 'topics': renderTopics(); break;
      case 'topic': renderHub(parts[1]); break;
      case 'learn': view.name = 'learn'; renderStack('learn', parts[1], +parts[2] || 0); break;
      case 'done':
        if (parts[1] === 'learn') renderLearnDone(parts[2]);
        else renderNotFound();
        break;
      case 'quiz': renderQuiz(parts[1], 'quiz'); break;
      case 'rapid': renderQuiz(null, 'rapid'); break;
      case 'review': renderQuiz(null, 'review'); break;
      case 'progress': renderProgress(); break;
      case 'saved':
        if (parts[1] != null) { view.name = 'saved-stack'; renderStack('saved', null, +parts[1] || 0); }
        else renderSaved();
        break;
      case 'settings':
        parts[1] === 'topics' ? renderTopicSetup('edit') : renderSettings();
        break;
      default: renderNotFound();
    }
    if (route !== 'learn' && route !== 'quiz' && route !== 'rapid' && route !== 'review') focusHeading();
  }

  // ---------- service worker & updates ----------
  var updateRequested = false;
  function showUpdate(worker) {
    var banner = document.getElementById('update-banner');
    var btn = document.getElementById('update-btn');
    btn.textContent = t('updateAvailable');
    banner.hidden = false;
    btn.onclick = function () {
      updateRequested = true;
      btn.textContent = t('updating');
      btn.disabled = true;
      worker.postMessage({ type: 'SKIP_WAITING' });
    };
  }
  function registerSW() {
    if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
    var reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!updateRequested || reloading) return;
      reloading = true;
      location.reload();
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
      if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', function () {
          if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdate(w);
        });
      });
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') reg.update().catch(function () {});
      });
    }).catch(function () {});
  }

  applyLang(store.get('lang', 'en'));
  applyTheme();
  window.addEventListener('hashchange', render);
  window.addEventListener('storage', function (e) {
    if (e.key === 'usul.lang' || e.key === 'usul.theme') { applyLang(store.get('lang', 'en')); applyTheme(); render(); }
  });
  S.rebuildIndex();
  render();
  registerSW();
  S.app = { render: render, toast: toast };
})(self.Usul);
