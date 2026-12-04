// Category index, quiz sampling, calculation scoring and rapid-fire terms.
(function (S) {
  'use strict';

  S.LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'];
  S.QUIZ_LENGTH = 10;
  S.RAPID_LENGTH = 12;
  S.MIN_FAVS = 1;

  S.categories = function () {
    return (self.USUL_CATEGORIES || []).slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  };
  S.catById = function (id) {
    var list = self.USUL_CATEGORIES || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  };

  S.cardsAt = function (cat, level) {
    if (!cat || !cat.levels || !cat.levels[level]) return [];
    return cat.levels[level].cards || [];
  };
  S.questionsAt = function (cat, level) {
    if (!cat || !cat.levels || !cat.levels[level]) return [];
    return cat.levels[level].questions || [];
  };

  // Mulberry32, seeded by a string.
  S.rng = function (seed) {
    var h = 2166136261;
    String(seed).split('').forEach(function (c) {
      h ^= c.charCodeAt(0);
      h = Math.imul(h, 16777619);
    });
    var a = h >>> 0;
    return function () {
      a |= 0;
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };

  S.shuffle = function (arr, rand) {
    var out = arr.slice();
    rand = rand || Math.random;
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  };

  // Prefer a mix: if calc questions exist, try to include about 30% of them at advanced/expert.
  S.sampleQuiz = function (questions, n, seed) {
    n = n || S.QUIZ_LENGTH;
    var list = (questions || []).slice();
    if (list.length <= n) return S.shuffle(list, S.rng(seed || 'quiz'));
    var rand = S.rng(seed || 'quiz');
    var calcs = list.filter(function (q) { return q.type === 'calc'; });
    var mcs = list.filter(function (q) { return q.type !== 'calc'; });
    var wantCalc = Math.min(calcs.length, Math.round(n * 0.3));
    var picked = S.shuffle(calcs, rand).slice(0, wantCalc);
    var rest = S.shuffle(mcs.concat(S.shuffle(calcs, rand).slice(wantCalc)), rand);
    while (picked.length < n && rest.length) picked.push(rest.shift());
    return S.shuffle(picked, rand).slice(0, n);
  };

  S.parseNumber = function (raw) {
    if (raw == null) return NaN;
    var s = String(raw).trim().replace(/\s/g, '').replace(/,/g, '');
    s = s.replace(/%$/, '');
    s = s.replace(/^[^\d.+-]+/, '').replace(/[^\d.eE+-]+$/g, '');
    var n = parseFloat(s);
    return n;
  };

  S.scoreCalc = function (question, raw) {
    var n = S.parseNumber(raw);
    if (!isFinite(n)) return false;
    var tol = question.tolerance != null ? Number(question.tolerance) : 0.05;
    return Math.abs(n - Number(question.answer)) <= tol;
  };

  S.unitLabel = function (unit) {
    if (unit === '%') return S.t('unitPercent');
    if (unit === 'x' || unit === '×') return S.t('unitTimes');
    if (unit === '$') return S.t('unitMoney');
    return S.t('unitNone');
  };

  S.getLevel = function () {
    var lv = S.store.get('level', 'beginner');
    return S.LEVELS.indexOf(lv) >= 0 ? lv : 'beginner';
  };
  S.setLevel = function (level) {
    if (S.LEVELS.indexOf(level) < 0) return S.getLevel();
    S.store.set('level', level);
    return level;
  };
  S.nextLevel = function (level) {
    var i = S.LEVELS.indexOf(level);
    return i >= 0 && i < S.LEVELS.length - 1 ? S.LEVELS[i + 1] : null;
  };

  S.allCards = function () {
    var out = [];
    S.categories().forEach(function (cat) {
      S.LEVELS.forEach(function (lv) {
        S.cardsAt(cat, lv).forEach(function (card) {
          out.push({ card: card, cat: cat, level: lv });
        });
      });
    });
    return out;
  };
  S.allQuestions = function () {
    var out = [];
    S.categories().forEach(function (cat) {
      S.LEVELS.forEach(function (lv) {
        S.questionsAt(cat, lv).forEach(function (q) {
          out.push({ q: q, cat: cat, level: lv });
        });
      });
    });
    return out;
  };

  function rebuildIndex() {
    S.cardIndex = {};
    S.questionIndex = {};
    S.allCards().forEach(function (row) { S.cardIndex[row.card.id] = row; });
    S.allQuestions().forEach(function (row) { S.questionIndex[row.q.id] = row; });
  }
  S.rebuildIndex = rebuildIndex;
  rebuildIndex();

  // Build a rapid-fire MC item from a glossary entry, with three other shorts as distractors.
  S.rapidQuestions = function (n, seed) {
    n = n || S.RAPID_LENGTH;
    var glossary = (S.GLOSSARY || []).slice();
    if (glossary.length < 4) return [];
    var rand = S.rng(seed || ('rapid|' + S.dateKey()));
    var pool = S.shuffle(glossary, rand);
    var out = [];
    for (var i = 0; i < pool.length && out.length < n; i++) {
      var item = pool[i];
      var others = S.shuffle(glossary.filter(function (g) { return g.id !== item.id; }), rand).slice(0, 3);
      if (others.length < 3) continue;
      // Alternate: "What does TERM mean?" vs "Which term matches this definition?"
      var askTerm = rand() > 0.45;
      var options, answer, qtext;
      if (askTerm) {
        var defs = S.shuffle([item].concat(others), rand);
        answer = defs.indexOf(item);
        options = { en: defs.map(function (d) { return d.short.en; }), ar: defs.map(function (d) { return d.short.ar; }) };
        qtext = { en: 'What does “' + item.term.en + '” mean?', ar: 'ماذا يعني «' + item.term.ar + '»؟' };
      } else {
        var terms = S.shuffle([item].concat(others), rand);
        answer = terms.indexOf(item);
        options = { en: terms.map(function (d) { return d.term.en; }), ar: terms.map(function (d) { return d.term.ar; }) };
        qtext = { en: 'Which term matches this definition: ' + item.short.en, ar: 'أي مصطلح يوافق هذا التعريف: ' + item.short.ar };
      }
      out.push({
        id: 'rapid-' + item.id + '-' + out.length,
        type: 'mc',
        q: qtext,
        options: options,
        answer: answer,
        explain: { en: item.term.en + ': ' + item.short.en, ar: item.term.ar + ': ' + item.short.ar },
        terms: [item.id],
        rapid: true
      });
    }
    return out;
  };

  S.categoryStats = function (catId, level) {
    var cat = S.catById(catId);
    var cards = S.cardsAt(cat, level);
    var qs = S.questionsAt(cat, level);
    var learned = S.store.get('learned', []);
    var learnedN = cards.filter(function (c) { return learned.indexOf(c.id) !== -1; }).length;
    var score = (S.store.get('quiz', {})[S.progressKey(catId, level)]) || null;
    return { cards: cards.length, questions: qs.length, learned: learnedN, score: score };
  };
})(self.Usul = self.Usul || {});
