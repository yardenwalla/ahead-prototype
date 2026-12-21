/* Ahead · Childcare, Dec 16 (Yarden's approved redesign).
   Three stage pages (Find care, Get ready, Settle in) and six kinds of care (daycare center, home daycare, nanny,
   family care, babysitter, nanny share), built from the 390px mocks in the subpage system:
   Opening → first step → Signature → Discovery → Heads up → Good to know → Practical essentials → Action → Next.
   Page bodies live in childcare-cohesive-data.js; this file adds the header, the stage pills, the baby's name and
   pronouns, "We've chosen care" / "Care has started" (the existing stage change, with Undo), the shortlist, and a
   Your shortlist page. Every other Childcare page (plan, ready, start, backup, pay, compare, the quiz, care card,
   hiring steps and shortlist entries) is unchanged. window.__ccxOld = true brings back the previous pages. */
(function () {
  const CAT = 'Childcare', D = () => window.CCX_DATA;
  const TYPES = ['center', 'home', 'nanny', 'family', 'sitter', 'share'];
  const NAME = { center: 'Daycare center', home: 'Home daycare', nanny: 'Nanny', family: 'Family care', sitter: 'Babysitter', share: 'Nanny share' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // The same storage childcare.js uses for the shortlist.
  const ld = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };

  // The baby's name and pronouns in the mock copy ({s}, {p}, {S’s}…; "Maya" is the name).
  const say = html => {
    const pr = typeof babyPronouns === 'function' ? babyPronouns() : { s: 'they', o: 'them', p: 'their', r: 'themselves' };
    const they = pr.s === 'they', cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const ss = () => (they ? 'they’re' : pr.s + '’s');
    const nm = typeof name === 'function' ? name() : 'your baby';
    return String(html).replace(/How’s \{s\} doing/g, they ? 'How are they doing' : 'How’s {s} doing').replace(/\{(s|S)’s\} been/g, (_, c) => (they ? (c === 'S' ? 'They’ve' : 'they’ve') : (c === 'S' ? cap(pr.s) : pr.s) + '’s') + ' been').replace(/\{s’s\}/g, ss()).replace(/\{S’s\}/g, cap(ss()))
      .replace(/\{(s|o|p|r)\}/g, (_, k) => pr[k]).replace(/\{S\}/g, cap(pr.s)).replace(/\{P\}/g, cap(pr.p))
      .replace(/Maya/g, esc(nm))
      // The example share family's baby is "Mia"; never give it this baby's own name.
      .replace(/<b>Mia<\/b>/g, nm === 'Mia' ? '<b>Leo</b>' : '<b>Mia</b>');
  };

  const FIX = '<style>#main div.ccx.ccx{width:auto;max-width:none;margin:0 -4px!important;padding:0!important}'
    + '#main .ccx button.link,#main .ccx button.r,#main .ccx button.xrow,#main .ccx button.t,#main .ccx button.next,#main .ccx button.explore{font-family:inherit;text-align:left;cursor:pointer;box-shadow:none}'
    + '#main .ccx button.r,#main .ccx button.t,#main .ccx button.xrow,#main .ccx button.next{color:inherit}'
    + '#main .ccx button.link,#main .ccx button.r{background:none;border:0;border-radius:0;width:100%}'
    + '#main .ccx button.link{border-top:1px solid var(--rule);padding:11px 0 0;font-size:inherit;color:#6b561c}#main .ccx .alertc button.link{color:#8a3a27}#main .ccx button.explore{color:#6b561c}'
    + '#main .ccx .rows button.r{border-top:1px solid var(--rule);font-size:inherit}#main .ccx .rows button.r:first-child{border-top:0}'
    + '#main .ccx button.t{background:none;border:0;padding:0;width:100%;font-size:inherit}'
    + '#main .ccx button.xrow{background:none;border:0;width:100%;font-size:inherit}'
    + '#main .ccx button.next{width:100%;font-size:inherit}#main .ccx button.explore{display:block;width:100%;background:none;border:0;text-align:center}'
    + '#main .ccx button.complete{text-align:center;font:750 16px Figtree,sans-serif;color:#1c1a14}'
    + '#main .ccx .tabs a{cursor:pointer;position:relative}#main .ccx .tabs a.is-now:not(.active)::after{content:"";position:absolute;top:6px;right:9px;width:6px;height:6px;border-radius:50%;background:#6b561c}'
    + '#main .ccx .steps3 .s svg{display:block;margin:0 auto;width:56px;height:48px}#main .ccx .steps3 .ar{align-self:flex-start;margin-top:14px}#main .ccx .steps3 .s:last-child svg{transform:scale(.84)}'
    + '#main .ccx .ccx-short{margin:0 0 12px}#main .ccx .ccx-short .r b{font-size:16px}'
    + '#main .ccx .ccx-empty{background:#fff;border-radius:20px;padding:16px 18px;margin:0 0 12px;color:#3c4540}</style>';
  window.CCX_FIX = FIX;   // shared with the subpages (childcare-subs.js)
  const wrap = (inner, key) => `<div class="quiet-category hub-page ccx eyebrow-raw" data-overview="${CAT}" data-ccx="${key}" style="${typeof yearTheme === 'function' ? yearTheme(CAT) : ''}">${FIX}${typeof monthlyPageHeader === 'function' ? monthlyPageHeader(CAT) : ''}${inner}</div>`;
  const cur = () => (typeof ccCurStage === 'function' ? ccCurStage() : 0);
  const shortlist = () => ld('ahead-childcare-shortlist', {});

  function stage(view) {
    const c = cur(), L = ['Find care', 'Get ready', 'Settle in'], AGE = ['Months before', 'Weeks before', 'Once care starts'];
    if (typeof stageTimeline === 'function') stageTimeline(CAT, L.map((label, i) => ({ label, age: AGE[i], on: i === view, now: i === c, onclick: `openPage('chg:${CAT}:s:${i}')`, change: `ccSetStage(${i})` })));
    const pills = `<nav class="tabs" aria-label="Childcare stages">${L.map((l, i) => `<a role="button" tabindex="0" class="${i === view ? 'active' : ''}${i === c ? ' is-now' : ''}" onclick="openPage('chg:${CAT}:s:${i}')"${i === view ? ' aria-current="page"' : ''}>${l}${i === c && i !== view ? '<span class="cc-sr">, where you are now</span>' : ''}</a>`).join('')}</nav>`;
    let body = D()['s' + view];
    // The move button is the family's own words, and only shows on the stage they're in (the stage change has Undo).
    // On the stage you're in it moves you on; previewing a later stage, it moves you there (as the old preview note did).
    const LBL = { 1: 'We’ve chosen care', 2: 'Care has started' }, to = view === c ? view + 1 : view > c ? view : null;
    const btn = LBL[to] ? `<button class="complete" onclick="ccSetStage(${to})">${LBL[to]}</button>` : '';
    body = body.includes('@@ACTION@@') ? body.replace('@@ACTION@@', btn) : body + (view > c ? btn : '');
    // The bottle tip is for families who nurse.
    if (((typeof profile !== 'undefined' && profile.feed) || 'Breast milk') === 'Formula') body = body.replace(/<div class="cnote">(?:(?!<div class="cnote">).)*?Usually nurses\?.*?<\/div>/s, '');
    return wrap(pills + say(body), 's' + view);
  }

  function kind(k) {
    const sk = k === 'share' ? 'nanny' : k, mine = (shortlist()[sk] || []);
    // Places or people already on the shortlist sit just above the button, so the page is also where you find them.
    const list = mine.length ? `<section class="card ccx-short"><h2>On your shortlist</h2><div class="rows">${mine.map(c => `<button class="r" onclick="openPage('chg:${CAT}:d:cand-${sk}-${c.id}')"><span class="t"><b>${esc(c.name || 'Unnamed')}</b><small>${c.chosen ? 'Chosen' : 'Your notes'}</small></span><b class="chev">›</b></button>`).join('')}</div></section>` : '';
    return wrap(say(D()[k].replace('@@SHORT@@', list)), k);
  }

  function shortlistPage() {
    const all = shortlist(), rows = TYPES.filter(k => k !== 'share').map(k => (all[k] || []).map(c => `<button class="r" onclick="openPage('chg:${CAT}:d:cand-${k}-${c.id}')"><span class="t"><b>${esc(c.name || 'Unnamed')}</b><small>${NAME[k]}${c.chosen ? ' · chosen' : ''}</small></span><b class="chev">›</b></button>`).join('')).join('');
    const hero = `<section class="hero cc"><div class="herocopy"><div class="eyebrow">FIND CARE</div><h1>Your shortlist.</h1><p>Every place and person you’re considering, with your notes.</p></div></section>`;
    const body = rows ? `<section class="card"><div class="rows">${rows}</div></section>` : `<div class="ccx-empty">Nothing here yet. Open a kind of care and tap “Save to your shortlist” after a call or visit.</div>`;
    return wrap(hero + body + `<button class="explore" onclick="openPage('chg:${CAT}:s:0')">Explore care options ›</button>`, 'shortlist');
  }

  // The Childcare topic page opens on the stage the family is in.
  const baseYear = window.categoryYear, baseCategory = window.completeCategory;
  window.categoryYear = categoryYear = t => (t === CAT && !window.__ccxOld && D() ? stage(cur()) : baseYear(t));
  window.completeCategory = completeCategory = t => (t === CAT && !window.__ccxOld && D() ? stage(cur()) : baseCategory(t));
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    if (!window.__ccxOld && D()) {
      const [, cat, screen, a] = p.split(':');
      if (cat === CAT && screen === 's') { const v = +a; return stage(v >= 0 && v <= 2 ? v : cur()); }
      if (cat === CAT && screen === 'd') {
        if (TYPES.includes(a)) return kind(a);
        if (a === 'ph-shortlist') return shortlistPage();
      }
    }
    return baseRoute(p);
  };
})();
