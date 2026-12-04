// Persistent state (localStorage, keys prefixed "usul.") and local-calendar
// date helpers. Pure helpers are exposed for tests.
(function (S) {
  var PREFIX = 'usul.';
  var memory = {};

  function storage() {
    try { return self.localStorage; } catch (e) { return null; }
  }

  S.store = {
    get: function (key, fallback) {
      var ls = storage();
      try {
        var raw = ls ? ls.getItem(PREFIX + key) : memory[key];
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      var raw = JSON.stringify(value);
      var ls = storage();
      try { if (ls) ls.setItem(PREFIX + key, raw); else memory[key] = raw; }
      catch (e) { memory[key] = raw; }
    },
    remove: function (key) {
      var ls = storage();
      try { if (ls) ls.removeItem(PREFIX + key); } catch (e) {}
      delete memory[key];
    }
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  S.dateKey = function (d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };
  S.parseKey = function (key) {
    var p = key.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2], 12);
  };
  S.addDays = function (key, n) {
    var d = S.parseKey(key);
    d.setDate(d.getDate() + n);
    return S.dateKey(d);
  };
  S.dayNumber = function (key) {
    var p = key.split('-');
    return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  };

  S.computeStreak = function (days, todayKey) {
    var set = {};
    (days || []).forEach(function (d) { set[d] = true; });
    var cursor = set[todayKey] ? todayKey : S.addDays(todayKey, -1);
    var n = 0;
    while (set[cursor]) { n++; cursor = S.addDays(cursor, -1); }
    return n;
  };

  S.bestStreak = function (days) {
    var sorted = Array.from(new Set(days || [])).sort();
    var best = 0, run = 0, prev = null;
    sorted.forEach(function (d) {
      run = prev && S.addDays(prev, 1) === d ? run + 1 : 1;
      if (run > best) best = run;
      prev = d;
    });
    return best;
  };

  S.recordLearnedDay = function (todayKey) {
    var days = S.store.get('days', []);
    if (days.indexOf(todayKey) === -1) {
      days.push(todayKey);
      days = Array.from(new Set(days)).sort();
      S.store.set('days', days);
    }
    return days;
  };

  S.markLearned = function (cardIds) {
    var learned = S.store.get('learned', []);
    var set = new Set(learned);
    cardIds.forEach(function (id) { set.add(id); });
    var out = Array.from(set);
    S.store.set('learned', out);
    return out;
  };

  S.isSaved = function (id) { return S.store.get('saved', []).indexOf(id) !== -1; };
  S.toggleSaved = function (id) {
    var saved = S.store.get('saved', []);
    var i = saved.indexOf(id);
    if (i === -1) saved.unshift(id); else saved.splice(i, 1);
    S.store.set('saved', saved);
    return i === -1;
  };

  S.progressKey = function (catId, level) { return catId + ':' + level; };

  S.recordQuiz = function (entry) {
    var log = S.store.get('quizLog', []);
    log.push(entry);
    if (log.length > 200) log = log.slice(-200);
    S.store.set('quizLog', log);

    var scores = S.store.get('quiz', {});
    var key = S.progressKey(entry.cat, entry.level);
    var prev = scores[key] || { best: 0, last: 0, total: entry.total, attempts: 0 };
    scores[key] = {
      best: Math.max(prev.best, entry.score),
      last: entry.score,
      total: entry.total,
      attempts: (prev.attempts || 0) + 1,
      date: entry.date
    };
    S.store.set('quiz', scores);

    var missed = S.store.get('missed', {});
    (entry.missed || []).forEach(function (id) {
      var m = missed[id] || { count: 0, cat: entry.cat, level: entry.level };
      m.count += 1;
      m.last = entry.date;
      m.cat = entry.cat;
      m.level = entry.level;
      missed[id] = m;
    });
    (entry.correct || []).forEach(function (id) { delete missed[id]; });
    S.store.set('missed', missed);

    // Auto-suggest bookkeeping. Never changes the stored level.
    if (entry.kind === 'quiz' && entry.total) {
      var sug = S.store.get('suggest', {});
      var sk = key;
      var row = sug[sk] || { highStreak: 0, dismissed: false };
      if (entry.score / entry.total >= 0.8) row.highStreak += 1;
      else row.highStreak = 0;
      sug[sk] = row;
      S.store.set('suggest', sug);
    }
    return scores[key];
  };

  S.shouldSuggestLevelUp = function (catId, level) {
    var idx = (S.LEVELS || ['beginner', 'intermediate', 'advanced', 'expert']).indexOf(level);
    if (idx < 0 || idx === 3) return false;
    var row = (S.store.get('suggest', {})[S.progressKey(catId, level)]) || {};
    return row.highStreak >= 3 && !row.dismissed;
  };

  S.dismissSuggest = function (catId, level) {
    var sug = S.store.get('suggest', {});
    var key = S.progressKey(catId, level);
    var row = sug[key] || { highStreak: 0, dismissed: false };
    row.dismissed = true;
    sug[key] = row;
    S.store.set('suggest', sug);
  };

  S.weakestTopics = function (limit) {
    var scores = S.store.get('quiz', {});
    var byCat = {};
    Object.keys(scores).forEach(function (key) {
      var parts = key.split(':');
      var cat = parts[0];
      var s = scores[key];
      if (!s || !s.total || !s.attempts) return;
      var ratio = s.last / s.total;
      if (!byCat[cat] || ratio < byCat[cat].ratio) byCat[cat] = { cat: cat, ratio: ratio, last: s.last, total: s.total, level: parts[1] };
    });
    return Object.keys(byCat).map(function (k) { return byCat[k]; })
      .sort(function (a, b) { return a.ratio - b.ratio; })
      .slice(0, limit || 3);
  };

  S.resetProgress = function () {
    ['days', 'learned', 'saved', 'quiz', 'quizLog', 'missed', 'suggest', 'today', 'learnPos'].forEach(S.store.remove);
  };
})(self.Usul = self.Usul || {});
