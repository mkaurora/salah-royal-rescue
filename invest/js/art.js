// Original inline SVG art: a keystone mascot and one illustration per topic.
(function (S) {
  var INK = '#1A2330';

  S.PALETTE = {
    'multifamily':     { tint: '#D9E8E6', dark: '#1C3030', main: '#0E6B66', deep: '#0A4542' },
    'commercial':      { tint: '#E4DFD4', dark: '#2C2820', main: '#8A6A3B', deep: '#5A4424' },
    'reits':           { tint: '#DCE6F2', dark: '#1D2A38', main: '#2F6FA8', deep: '#1C466C' },
    'private-equity':  { tint: '#E3DEEF', dark: '#2A2436', main: '#5B4A8A', deep: '#3A2F5C' },
    'venture':         { tint: '#F3E0D4', dark: '#3A261C', main: '#C4843A', deep: '#8A5A20' },
    'private-credit':  { tint: '#D6E4D8', dark: '#1E2E22', main: '#2F7A48', deep: '#1B4D2D' },
    'underwriting':    { tint: '#DDE8F0', dark: '#1C2A32', main: '#3A6B80', deep: '#234250' },
    'syndication':     { tint: '#EFE0E4', dark: '#332226', main: '#A45A6A', deep: '#6C3844' },
    'funds':           { tint: '#E8E0D0', dark: '#322C20', main: '#9A7040', deep: '#634628' },
    'valuation':       { tint: '#DDE7DC', dark: '#1E2C22', main: '#4A7A52', deep: '#2D4E34' },
    'tax-legal':       { tint: '#E8E4DA', dark: '#2E2B24', main: '#6B6356', deep: '#433E36' },
    'islamic':         { tint: '#DCECE4', dark: '#1C322C', main: '#2F8F7A', deep: '#1D5C4E' },
    'markets':         { tint: '#E8E6F4', dark: '#262436', main: '#5A58A8', deep: '#35336C' },
    'portfolio':       { tint: '#D9E4EE', dark: '#1C2A34', main: '#3D6E8A', deep: '#254556' }
  };

  function mascotBody(extra) {
    return '<defs><linearGradient id="usul-g" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#3CB8B0"/><stop offset="1" stop-color="#0E6B66"/></linearGradient>' +
      '<linearGradient id="usul-cap" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#E8C27A"/><stop offset="1" stop-color="#C4843A"/></linearGradient></defs>' +
      (extra || '') +
      '<path d="M28 86 L36 38 L50 22 L64 38 L72 86 Z" fill="url(#usul-g)" stroke="#0A4542" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M24 38 L50 14 L76 38 L68 38 L50 22 L32 38 Z" fill="url(#usul-cap)" stroke="#8A5A20" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<ellipse cx="43" cy="52" rx="2.3" ry="3" fill="' + INK + '"/>' +
      '<ellipse cx="57" cy="52" rx="2.3" ry="3" fill="' + INK + '"/>' +
      '<circle cx="43.8" cy="51" r=".8" fill="#fff"/><circle cx="57.8" cy="51" r=".8" fill="#fff"/>' +
      '<path d="M45 62 Q50 67 55 62" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>';
  }

  S.mascot = function (mood, size, label) {
    var extra = '';
    if (mood === 'cheer') {
      extra = '<g fill="#E8C27A"><path d="M14 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M82 16l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/></g>';
    } else if (mood === 'hello') {
      extra = '<g fill="#E8C27A"><path d="M80 18l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><circle cx="18" cy="22" r="2.2"/></g>';
    }
    var a11y = label ? ' role="img" aria-label="' + String(label).replace(/"/g, '') + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="mascot mascot-' + (mood || 'calm') + '" viewBox="0 0 100 100" width="' + (size || 64) + '" height="' + (size || 64) + '"' + a11y + '>' + mascotBody(extra) + '</svg>';
  };

  var SCENES = {
    multifamily: function (p) {
      return '<rect x="30" y="50" width="70" height="100" rx="4" fill="' + p.main + '"/>' +
        '<rect x="110" y="28" width="90" height="122" rx="4" fill="' + p.deep + '"/>' +
        '<rect x="210" y="62" width="80" height="88" rx="4" fill="' + p.main + '" opacity=".85"/>' +
        '<g fill="#F3EEE4">' + [0,1,2,3].map(function (r) { return [0,1].map(function (c) {
          return '<rect x="' + (44 + c * 24) + '" y="' + (64 + r * 20) + '" width="14" height="12" rx="1"/>';
        }).join(''); }).join('') + '</g>' +
        '<g fill="#F3EEE4">' + [0,1,2,3,4].map(function (r) { return [0,1,2].map(function (c) {
          return '<rect x="' + (122 + c * 24) + '" y="' + (40 + r * 20) + '" width="14" height="12" rx="1"/>';
        }).join(''); }).join('') + '</g>' +
        '<path d="M0 152 H320 V180 H0Z" fill="' + p.deep + '" opacity=".35"/>';
    },
    commercial: function (p) {
      return '<rect x="40" y="70" width="240" height="80" fill="' + p.main + '"/>' +
        '<rect x="40" y="54" width="240" height="18" fill="' + p.deep + '"/>' +
        '<g fill="#F3EEE4">' + [0,1,2,3,4].map(function (i) {
          return '<rect x="' + (56 + i * 44) + '" y="92" width="28" height="44" rx="2"/>';
        }).join('') + '</g>' +
        '<circle cx="70" cy="40" r="16" fill="#E8C27A"/>' +
        '<path d="M0 150 H320 V180 H0Z" fill="' + p.deep + '" opacity=".4"/>';
    },
    reits: function (p) {
      return '<path d="M30 130 L90 90 L140 110 L210 50 L280 80" fill="none" stroke="' + p.main + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="280" cy="80" r="8" fill="' + p.deep + '"/>' +
        '<rect x="48" y="126" width="22" height="24" fill="' + p.main + '" opacity=".7"/>' +
        '<rect x="84" y="108" width="22" height="42" fill="' + p.main + '"/>' +
        '<rect x="120" y="116" width="22" height="34" fill="' + p.main + '" opacity=".85"/>' +
        '<rect x="156" y="96" width="22" height="54" fill="' + p.deep + '" opacity=".8"/>' +
        '<rect x="192" y="84" width="22" height="66" fill="' + p.main + '"/>' +
        '<path d="M0 150 H320 V180 H0Z" fill="' + p.deep + '" opacity=".3"/>';
    },
    'private-equity': function (p) {
      return '<rect x="60" y="50" width="80" height="100" rx="6" fill="' + p.main + '"/>' +
        '<rect x="70" y="64" width="60" height="8" rx="2" fill="#F3EEE4" opacity=".8"/>' +
        '<rect x="70" y="80" width="44" height="6" rx="2" fill="#F3EEE4" opacity=".5"/>' +
        '<rect x="70" y="94" width="50" height="6" rx="2" fill="#F3EEE4" opacity=".5"/>' +
        '<circle cx="210" cy="100" r="54" fill="' + p.deep + '" opacity=".2"/>' +
        '<path d="M210 58 L210 100 L246 122" fill="none" stroke="' + p.main + '" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="210" cy="100" r="8" fill="#E8C27A"/>' +
        '<path d="M0 154 H320 V180 H0Z" fill="' + p.deep + '" opacity=".3"/>';
    },
    venture: function (p) {
      return '<path d="M160 30 L170 70 L210 70 L178 94 L190 134 L160 110 L130 134 L142 94 L110 70 L150 70 Z" fill="' + p.main + '" stroke="' + p.deep + '" stroke-width="2"/>' +
        '<circle cx="64" cy="120" r="18" fill="#E8C27A"/>' +
        '<circle cx="250" cy="50" r="8" fill="' + p.deep + '" opacity=".5"/>' +
        '<path d="M0 150 H320 V180 H0Z" fill="' + p.deep + '" opacity=".3"/>';
    },
    'private-credit': function (p) {
      return '<rect x="50" y="60" width="220" height="80" rx="10" fill="' + p.main + '"/>' +
        '<rect x="66" y="78" width="120" height="12" rx="3" fill="#F3EEE4" opacity=".75"/>' +
        '<rect x="66" y="100" width="80" height="10" rx="3" fill="#F3EEE4" opacity=".45"/>' +
        '<circle cx="228" cy="100" r="22" fill="#E8C27A"/>' +
        '<path d="M220 100 h16 M228 92 v16" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M0 150 H320 V180 H0Z" fill="' + p.deep + '" opacity=".3"/>';
    },
    underwriting: function (p) {
      return '<rect x="40" y="36" width="150" height="114" rx="6" fill="#F8F4EC" stroke="' + p.deep + '" stroke-width="2"/>' +
        '<path d="M58 60 H170 M58 78 H150 M58 96 H160 M58 114 H130" stroke="' + p.main + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M210 130 L210 70 L250 50 L290 80 L290 130 Z" fill="' + p.main + '"/>' +
        '<path d="M40 154 H320" stroke="' + p.deep + '" stroke-width="3" opacity=".4"/>';
    },
    syndication: function (p) {
      return '<circle cx="160" cy="86" r="22" fill="#E8C27A"/>' +
        '<circle cx="80" cy="120" r="18" fill="' + p.main + '"/>' +
        '<circle cx="240" cy="120" r="18" fill="' + p.main + '"/>' +
        '<circle cx="100" cy="50" r="16" fill="' + p.deep + '"/>' +
        '<circle cx="220" cy="50" r="16" fill="' + p.deep + '"/>' +
        '<path d="M160 86 L80 120 M160 86 L240 120 M160 86 L100 50 M160 86 L220 50" stroke="' + INK + '" stroke-width="3" opacity=".45"/>' +
        '<path d="M0 154 H320 V180 H0Z" fill="' + p.deep + '" opacity=".25"/>';
    },
    funds: function (p) {
      return '<rect x="70" y="70" width="70" height="80" rx="6" fill="' + p.main + '"/>' +
        '<rect x="125" y="50" width="70" height="100" rx="6" fill="' + p.deep + '"/>' +
        '<rect x="180" y="84" width="70" height="66" rx="6" fill="' + p.main + '" opacity=".85"/>' +
        '<path d="M70 70 L105 42 L140 70" fill="' + p.deep + '"/>' +
        '<path d="M0 154 H320 V180 H0Z" fill="' + p.deep + '" opacity=".3"/>';
    },
    valuation: function (p) {
      return '<circle cx="110" cy="90" r="50" fill="none" stroke="' + p.main + '" stroke-width="8"/>' +
        '<path d="M145 124 L190 168" stroke="' + p.deep + '" stroke-width="10" stroke-linecap="round"/>' +
        '<rect x="210" y="50" width="70" height="100" rx="4" fill="' + p.main + '" opacity=".8"/>' +
        '<path d="M222 110 H268 M222 90 H250" stroke="#F3EEE4" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M0 154 H320 V180 H0Z" fill="' + p.deep + '" opacity=".25"/>';
    },
    'tax-legal': function (p) {
      return '<path d="M160 30 L230 54 V100 C230 132 160 154 160 154 C160 154 90 132 90 100 V54 Z" fill="' + p.main + '"/>' +
        '<path d="M160 48 L210 62 V100 C210 122 160 140 160 140 V48Z" fill="#F3EEE4" opacity=".35"/>' +
        '<rect x="148" y="80" width="24" height="36" fill="#F3EEE4"/>' +
        '<path d="M0 154 H320 V180 H0Z" fill="' + p.deep + '" opacity=".3"/>';
    },
    islamic: function (p) {
      return '<path d="M160 28 Q210 48 210 96 V154 H110 V96 Q110 48 160 28Z" fill="' + p.main + '"/>' +
        '<path d="M124 154 V100 Q124 64 160 54 Q196 64 196 100 V154Z" fill="#F6EFE2"/>' +
        '<path d="M250 44 a18 18 0 1 0 12 30 a14 14 0 1 1 -12 -30z" fill="#E8C27A"/>' +
        '<rect x="148" y="110" width="24" height="44" fill="' + p.deep + '"/>' +
        '<path d="M0 154 H320 V180 H0Z" fill="' + p.deep + '" opacity=".3"/>';
    },
    markets: function (p) {
      return '<path d="M20 120 C70 120 80 70 120 70 C160 70 150 130 200 130 C250 130 250 50 300 50" fill="none" stroke="' + p.main + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M20 140 H300" stroke="' + p.deep + '" stroke-width="2" opacity=".4"/>' +
        '<circle cx="120" cy="70" r="7" fill="#E8C27A"/>' +
        '<circle cx="200" cy="130" r="7" fill="' + p.deep + '"/>' +
        '<path d="M0 154 H320 V180 H0Z" fill="' + p.deep + '" opacity=".25"/>';
    },
    portfolio: function (p) {
      return '<circle cx="160" cy="90" r="62" fill="#F8F4EC" stroke="' + p.deep + '" stroke-width="2"/>' +
        '<path d="M160 90 L160 28 A62 62 0 0 1 214 122 Z" fill="' + p.main + '"/>' +
        '<path d="M160 90 L214 122 A62 62 0 0 1 110 130 Z" fill="' + p.deep + '"/>' +
        '<path d="M160 90 L110 130 A62 62 0 0 1 160 28 Z" fill="#E8C27A"/>' +
        '<circle cx="160" cy="90" r="18" fill="#F3EEE4"/>' +
        '<path d="M0 154 H320 V180 H0Z" fill="' + p.deep + '" opacity=".2"/>';
    }
  };

  function dots(seed, color) {
    var rand = S.rng('art|' + seed);
    var out = '';
    for (var i = 0; i < 5; i++) {
      var x = Math.round(14 + rand() * 292), y = Math.round(10 + rand() * 50), s = 2 + rand() * 3;
      out += '<circle cx="' + x + '" cy="' + y + '" r="' + s.toFixed(1) + '" fill="' + color + '" opacity=".3"/>';
    }
    return out;
  }

  S.illustration = function (catId, seed) {
    var p = S.PALETTE[catId] || S.PALETTE.multifamily;
    var scene = SCENES[catId] || SCENES.multifamily;
    return '<svg class="illo" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      dots(seed || catId, p.deep) + scene(p) + '</svg>';
  };

  S.icon = function (name) {
    var paths = {
      home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v9a1 1 0 0 0 1 1h4v-6h2v6h4a1 1 0 0 0 1-1v-9"/>',
      topics: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
      progress: '<path d="M4 18h16M6 18V10M12 18V6M18 18v-5"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
      close: '<path d="M6 6l12 12M18 6L6 18"/>',
      prev: '<path d="M15 5l-7 7 7 7"/>',
      next: '<path d="M9 5l7 7-7 7"/>',
      share: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
      speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
      stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
      flame: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2.5-5 .5 2 1.5 2.5 2.5 2.5C11 8 11 5.5 12 3z"/>',
      check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
      x: '<path d="M7 7l10 10M17 7L7 17"/>',
      link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
      saved: '<path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/>',
      bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
      quiz: '<path d="M9 9a3 3 0 1 1 3.8 2.9c-.8.3-1.3.9-1.3 1.7V15"/><circle cx="11.5" cy="18" r=".8" fill="currentColor" stroke="none"/>',
      calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h2M12 12h2M16 12h.01M8 16h2M12 16h2M16 16h.01"/>'
    };
    return '<svg class="icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (paths[name] || '') + '</svg>';
  };
})(self.Usul = self.Usul || {});
