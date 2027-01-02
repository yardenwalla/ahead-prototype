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
    return String(html).replace(/Why is \{s\} falling apart the second \{s\} sees/g, they ? 'Why are they falling apart the second they see' : 'Why is {s} falling apart the second {s} sees').replace(/How’s \{s\} doing/g, they ? 'How are they doing' : 'How’s {s} doing').replace(/\{(s|S)’s\} been/g, (_, c) => (they ? (c === 'S' ? 'They’ve' : 'they’ve') : (c === 'S' ? cap(pr.s) : pr.s) + '’s') + ' been').replace(/\{s’s\}/g, ss()).replace(/\{S’s\}/g, cap(ss()))
      .replace(/\{(s|o|p|r)\}/g, (_, k) => pr[k]).replace(/\{S\}/g, cap(pr.s)).replace(/\{P\}/g, cap(pr.p))
      // The example share family's baby is "Mia"; never give it this baby's own name.
      .replace(/<b>Mia<\/b>/g, nm === 'Mia' ? '<b>Leo</b>' : '<b>Mia</b>')
      .replace(/Maya/g, esc(nm));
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
    // A day of bad naps: what tonight looks like depends on age, and Sleep has the rest.
    const mo = typeof actualMonth === 'function' ? actualMonth() : 6;
    body = body.replace('@@NAP@@', `<section class="card "><h2>{S} barely napped. What about tonight?</h2><div class="corner"><svg viewBox="0 0 96 82" fill="none" stroke="#6b561c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#f6ebc4" d="M52 10C27 6 12 25 16 46c4 22 33 31 52 15-27 5-43-28-16-51Z"/><path d="M62 18l2 6 6 2-6 2-2 6-2-6-6-2 6-2Zm14 20 2 4 4 1-4 2-2 5-1-5-5-1 5-2Z" fill="#fff"/><path d="M70 10h7l-7 7h7" stroke-width="2.2"/></svg></div><p>${mo < 3 ? 'Watch for {p} sleepy signs, and start winding down early.' : 'An earlier bedtime can help {o} catch up.'}</p>${mo < 3 ? '' : `<button class="link" onclick="openPage('chg:Sleep:d:naphelp:skip')"><span>When a nap doesn’t happen</span><b>›</b></button>`}</section>`);
    // Family care and a nanny need a slightly different list than a daycare bag.
    const ck = window.ccChosenNow && ccChosenNow();
    if (view === 1 && ck && ck.k === 'nanny') body = body.replace('What to pack or set out', 'What to set out at home');
    if (view === 1 && ck && ck.k === 'family') body = body.replace('>Your countdown</b><small>Forms, a practice visit and day one<', '>Talk through the details</b><small>Hours, naps and doing it differently<').replace("openPage('chg:Childcare:d:ready')", "openPage('chg:Childcare:d:hire-family')");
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

  // Favorites side by side: only what the parent wrote. No scores. Tap a name to swap it in.
  window.ccxPair = id => { const p = (window.__ccxPair || []).filter(x => x !== id); window.__ccxPair = [p[p.length - 1], id].filter(Boolean); openPage(`chg:${CAT}:d:ph-shortlist`); };
  const ROWS = [['liked', 'What you liked'], ['worry', 'What worried you'], ['confirm', 'Still to confirm']];
  const sideBySide = (two, eg) => `<div class="ccx-vs${eg ? ' eg' : ''}">${eg ? '<div class="eyebrow">AN EXAMPLE</div>' : ''}<div class="h">${two.map(c => `<b>${esc(c.name || 'Unnamed')}</b>`).join('')}</div>${ROWS.map(([k, t]) => `<div class="q">${t}</div><div class="v">${two.map(c => { const v = k === 'liked' && c.liked == null ? c.notes : c[k]; return v ? `<span>${esc(v)}</span>` : eg ? '<span></span>' : `<button onclick="openPage('chg:${CAT}:d:cand-${c.k}-${c.id}')">Add a note</button>`; }).join('')}</div>`).join('')}</div>`;
  function shortlistPage() {
    const all = shortlist(), flat = TYPES.filter(k => k !== 'share').flatMap(k => (all[k] || []).map(c => Object.assign({ k }, c)));
    const rows = flat.map(c => `<button class="r" onclick="openPage('chg:${CAT}:d:cand-${c.k}-${c.id}')"><span class="t"><b>${esc(c.name || 'Unnamed')}</b><small>${NAME[c.k]}${c.chosen ? ' · chosen' : ''}</small></span><b class="chev">›</b></button>`).join('');
    const hero = `<section class="hero cc"><div class="herocopy"><div class="eyebrow">FIND CARE</div><h1>Your shortlist.</h1><p>After a few visits, it’s surprisingly hard to remember who said what.</p></div></section>`;
    // A sitter isn't a rival to daycare, so sitters are listed but never compared.
    const pool = flat.filter(c => c.k !== 'sitter'); let two = (window.__ccxPair || []).map(id => pool.find(c => c.id === id)).filter(Boolean);
    pool.forEach(c => { if (two.length < 2 && !two.includes(c)) two.push(c); }); two = pool.filter(c => two.includes(c));
    const pick = pool.length > 2 ? `<div class="ccx-pick">${pool.map(c => `<button class="${two.includes(c) ? 'on' : ''}" aria-pressed="${two.includes(c)}" onclick="ccxPair('${c.id}')">${esc(c.name || 'Unnamed')}</button>`).join('')}</div>` : '';
    const cmp = pool.length > 1 ? `<section class="card"><h2>Down to your favorites?</h2><p>${pool.length > 2 ? 'Tap any two to see your notes side by side.' : 'Here’s what you wrote after each one.'}</p>${pick}${sideBySide(two)}</section>` : '';
    const eg = [{ name: 'Little Oaks', liked: 'Same teachers every day', worry: 'They close at 5', confirm: 'A spot in September' }, { name: 'Sunny Days', liked: 'Five minutes from home', worry: 'Two teachers just left', confirm: 'Where the babies nap' }];
    const show = pool.length > 1 ? '' : `<section class="card"><h2>${pool.length ? 'One saved. Add another to compare.' : 'Three quick notes are enough.'}</h2><p>Write them in the car, while it’s fresh. Then see your favorites side by side.</p>${sideBySide(eg, 1)}</section>`;
    const list = rows ? `<section class="card"><h2>${pool.length > 1 ? 'Everyone you’ve saved.' : 'Your notes so far.'}</h2><div class="rows">${rows}</div></section>` : '';
    return wrap(hero + cmp + show + list + `<button class="explore" onclick="openPage('chg:${CAT}:s:0')">${rows ? 'Explore care options' : 'Find a place or person to add'} ›</button>`, 'shortlist');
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
