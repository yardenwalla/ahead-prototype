/* Ahead · Outings and travel, Dec 16 (Yarden's approved redesign).
   The main page and the places (Around town, Road trips, Flying, Staying away, Going abroad, Pool or beach), Hot and
   cold days, and three new Feeding away pages (Nursing, Pumping, Formula), built from the 390px mocks in the subpage
   system and the calm peach palette (one guide color, white cards, red only for When to act).
   Page bodies live in outings-cohesive-data.js. Lines marked <!--Aa:lo-hi--> show only from month lo up to hi
   (birthday age); <!--Ac:…--> use the care age (Feeding's, adjusted for babies born early) for food and sitting.
   This file adds the header, the baby's name and pronouns, the right feeding page for how the baby is fed, and the
   season on Hot and cold days. Gear, the diaper bag, the trip packing list and the earlier detailed place pages stay
   as they were (the detailed Flying, Going abroad and Pool or beach pages open as d:fly-more, d:abroad-more,
   d:water-more). window.__oaxOld = true brings back the previous pages.
   Dec 21: Gear, Car seat, Carrier, Stroller and one tabbed page per trip (Flying, Going abroad, Pool or beach) come from
   js/outings-gear-trips-data.js; the old "more" links open those. The diaper bag and trip list keep their logic in
   out-and-about.js and draw in this page system (oaBagHtml, oaTripHtml). */
(function () {
  const CAT = 'Out and about', D = () => window.OAX_DATA;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const on = () => !window.__oaxOld && D();
  const live = () => typeof isCurrent !== 'function' || isCurrent();
  const ageNow = () => (live() && typeof actualMonth === 'function' ? actualMonth() : (typeof month !== 'undefined' ? month : 6));
  const careAge = () => (typeof hubAgeFor === 'function' ? hubAgeFor('care', ageNow()) : ageNow());
  const prof = () => (typeof profile !== 'undefined' && profile) || {};
  const feed = () => prof().feed || 'Breast milk', how = () => prof().feedHow || '';

  // The baby's name and pronouns in the mock copy ({s}, {p}, {S’s}…; "Maya" is the name).
  const say = html => {
    const pr = typeof babyPronouns === 'function' ? babyPronouns() : { s: 'they', o: 'them', p: 'their', r: 'themselves' };
    const they = pr.s === 'they', cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const ss = () => (they ? 'they’re' : pr.s + '’s');
    const nm = typeof name === 'function' ? name() : 'your baby';
    let h = String(html);
    // "they" needs plural verbs where the mock says "he needs", "he likes", "he knows"…
    if (they) h = h.replace(/\{(s|S)\} (needs|likes|knows|sits|cries|gets|has|is|does|faces|outgrows|wants|falls|uses|drinks)\b/g, (_, c, v) => `{${c}} ${({ needs: 'need', likes: 'like', knows: 'know', sits: 'sit', cries: 'cry', gets: 'get', has: 'have', is: 'are', does: 'do', faces: 'face', outgrows: 'outgrow', wants: 'want', falls: 'fall', uses: 'use', drinks: 'drink' })[v]}`)
      .replace(/\{(s|S)\} doesn’t/g, (_, c) => `{${c}} don’t`).replace(/\{s\}’ll/g, 'they’ll');
    // “he’s had” / “he’s been” → “they’ve had”, not “they’re had”.
    h = h.replace(/\{(s|S)’s\} (had|been|got|fallen)\b/g, (_, c, v) => (they ? (c === 'S' ? 'They’ve' : 'they’ve') : (c === 'S' ? cap(pr.s) : pr.s) + '’s') + ' ' + v);
    return h.replace(/\{s’s\}/g, ss()).replace(/\{S’s\}/g, cap(ss()))
      .replace(/\{(s|o|p|r)\}/g, (_, k) => pr[k]).replace(/\{S\}/g, cap(pr.s)).replace(/\{P\}/g, cap(pr.p))
      .replace(/Maya/g, esc(nm));
  };
  // Keep only the lines for this baby's age.
  const ages = html => {
    const a = ageNow(), c = careAge();
    return html.replace(/<!--A([ac]):(\d+)-(\d+)-->([\s\S]*?)<!--\/A-->/g, (_, k, lo, hi, t) => { const m = k === 'c' ? c : a; return m >= +lo && m < +hi ? t : ''; });
  };
  const feedPage = () => feed() === 'Formula' ? 'ofeed-formula' : ['Pumping', 'Stored'].includes(how()) ? 'ofeed-pumping' : 'ofeed-nursing';
  const season = () => { const mo = (typeof NOW !== 'undefined' ? NOW : new Date()).getMonth(); return mo >= 10 || mo <= 2 ? 'cold' : 'hot'; };

  const FIX = '<style>#main div.oax.oax{width:auto;max-width:none;margin:0 -4px!important;padding:0!important}'
    + '#main .oax button.link,#main .oax button.r,#main .oax button.dt,#main .oax button.next,#main .oax button.explore{font-family:inherit;text-align:left;cursor:pointer;box-shadow:none}'
    + '#main .oax button.r,#main .oax button.dt,#main .oax button.next{color:inherit}'
    + '#main .oax button.link,#main .oax button.r{background:none;border:0;border-radius:0;width:100%}'
    + '#main .oax button.link{border-top:1px solid var(--rule);padding:11px 0 0;font-size:inherit;color:#8a4a2c}#main .oax button.explore{color:#8a4a2c}'
    + '#main .oax .rows button.r{border-top:1px solid var(--rule);font-size:inherit}#main .oax .rows button.r:first-child{border-top:0}'
    + '#main .oax button.dt{background:none;border:0;padding:0;width:100%;font-size:inherit;text-align:center;display:block}'
    + '#main .oax button.next{width:100%;font-size:inherit}#main .oax button.explore{display:block;width:100%;background:none;border:0;text-align:center}'
    + '#main .oax .tabs a{cursor:pointer}'
    + '#main .oax .steps3 .s svg{display:block;margin:0 auto;width:56px;height:48px}#main .oax .steps3 .ar{align-self:flex-start;margin-top:14px}</style>';
  const wrap = (inner, key) => `<div class="quiet-category hub-page oax eyebrow-raw" data-overview="${CAT}" data-oax="${key}" style="${typeof yearTheme === 'function' ? yearTheme(CAT) : ''}">${FIX}${typeof monthlyPageHeader === 'function' ? monthlyPageHeader(CAT) : ''}${inner}</div>`;

  // Dec 21 (gear and trip pages): <!--F:n|p|f--> lines are for nursing, pumped milk or formula (formula wins for "Both").
  const feedKey = () => (feed() === 'Formula' || feed() === 'Both' ? 'f' : ['Pumping', 'Stored'].includes(how()) ? 'p' : 'n');
  const feeds = html => html.replace(/<!--F:(\w)-->([\s\S]*?)<!--\/F-->/g, (_, k, t) => (k === feedKey() ? t : ''));
  // For pages drawn elsewhere (the diaper bag and trip list in out-and-about.js): the same wrapper and copy tokens.
  window.oaxText = html => say(feeds(ages(String(html || ''))));
  window.oaxWrap = (inner, key) => wrap(inner, key);

  function page(key) {
    let body = feeds(ages(D()[key]));
    if (key === 's0') {
      // The feeding row names how this family feeds.
      const sub = feed() === 'Formula' ? 'Formula on the go' : feed() === 'Both' ? 'Nursing, pumping and bottles' : ['Pumping', 'Stored'].includes(how()) ? 'Pumping and bottles' : 'Nursing on the go';
      body = body.replace('<small>Nursing, pumping and bottles</small>', `<small>${sub}</small>`);
    }
    return wrap(say(body), key);
  }

  const baseYear = window.categoryYear, baseCategory = window.completeCategory;
  window.categoryYear = categoryYear = t => (t === CAT && on() ? page('s0') : baseYear(t));
  window.completeCategory = completeCategory = t => (t === CAT && on() ? page('s0') : baseCategory(t));
  // Dec 21 (Yarden: one page per trip): the old detail links open the tabbed Flying, Going abroad and Pool or beach pages.
  const MORE = { 'fly-more': 'fx-book', 'abroad-more': 'ax-before', 'water-more': 'wx-pool' };
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a] = p.split(':');
    if (cat === CAT && on()) {
      if (screen === 's') return page('s0');
      if (screen === 'd') {
        if (MORE[a] && D()[MORE[a]]) return page(MORE[a]);
        if (a === 'bag' && window.oaBagHtml) return wrap(window.oaBagHtml(), 'bag');
        if (a === 'tripbag' && window.oaTripHtml) return wrap(window.oaTripHtml(), 'tripbag');
        if ((a === 'poolbag' || a === 'beachbag') && window.oaDayBagHtml) return wrap(window.oaDayBagHtml(a), a);
        if (a === 'weather') return page(season());
        if (a === 'ofeed') return page(feedPage());
        if (D()[a]) return page(a);
      }
    }
    return baseRoute(p);
  };
})();
