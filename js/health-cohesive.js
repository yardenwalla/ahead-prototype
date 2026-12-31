/* Ahead · Health, Dec 16 (Yarden's approved "cohesive" direction).
   Seven checkup main pages (1st week to 12 months) and a Sick days page, built from the 390px mocks.
   Page bodies live in health-cohesive-data.js; this file adds the app header, the Checkups / Sick days switch,
   the checkup pills, the baby's name and pronouns, "We've been to this checkup" (marks it attended), the Next card,
   and placeholder pages for Sick days topics not written yet (Yarden: "we'll go through 1 by 1 later").
   window.__hcOld = true brings back the previous Health pages. */
(function () {
  const D = () => window.HC_DATA;
  const LABEL = { 0: '1st week', 1: '1 month', 2: '2 months', 4: '4 months', 6: '6 months', 9: '9 months', 12: '12 months' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // The baby's name and pronouns in the mock copy ({s}, {p}, {S’s} and so on; "Maya" is the name).
  const say = html => {
    const pr = typeof babyPronouns === 'function' ? babyPronouns() : { s: 'they', o: 'them', p: 'their', r: 'themselves' };
    const they = pr.s === 'they', cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const c = { s: k => (they ? 'they’' + { s: 're', ll: 'll' }[k] : pr.s + '’' + k) };
    return String(html)
      .replace(/\{s’(s|ll)\}/g, (_, k) => c.s(k)).replace(/\{S’(s|ll)\}/g, (_, k) => cap(c.s(k)))
      .replace(/\{(s|o|p|r)\}/g, (_, k) => pr[k]).replace(/\{S\}/g, cap(pr.s)).replace(/\{P\}/g, cap(pr.p))
      .replace(/Maya/g, esc(typeof name === 'function' ? name() : 'your baby'));
  };

  const live = () => typeof isCurrent !== 'function' || isCurrent();
  const focus = () => (typeof healthJourneyFocus === 'function' ? healthJourneyFocus() : 0);
  const attended = a => { try { return healthRecord(a)?.status === 'attended'; } catch (e) { return false; } };
  // The mock was built at the app's real width less 4px a side; a small negative margin keeps its line breaks.
  const FIX = '<style>#main div.hc.hc{width:auto;max-width:none;margin:0 -4px!important;padding:0!important}#main .hc .seg span,#main .hc .tabs a,#main .hc .next{cursor:pointer}'
    + '#main .hc button.link,#main .hc button.sd-row,#main .hc button.sd-ulink{background:none;border:0;border-radius:0;width:100%;text-align:left;font-family:inherit;cursor:pointer;box-shadow:none}'
    + '#main .hc button.link{border-top:1px solid var(--rule);padding:11px 0 0}#main .hc button.sd-row{border-top:1px solid var(--rule);padding:11px 0;color:inherit;font-size:inherit}'
    + '#main .hc .sd-list h2+button.sd-row{border-top:0}#main .hc button.sd-ulink{border-top:1px solid #efcfc3;padding:11px 0 0}'
    + '#main .hc button.feature{border:0;width:100%;text-align:left;font-family:inherit;font-size:inherit;color:inherit;cursor:pointer}'
    + '#main .hc button.complete{text-align:center;font:750 16px Figtree,sans-serif;color:#1c2220}'
    + '#main .hc .hc-done{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;margin:0 0 12px;color:#22684c;font-weight:700;font-size:16px}'
    + '#main .hc .hc-soon{background:#fff;border-radius:20px;padding:16px 18px;margin:0 0 12px;color:#3c4540}#main .hc .hc-soon b{display:block;color:#191c20;font-size:17px;margin-bottom:2px}</style>';
  const wrap = (inner, key) => `<div class="quiet-category hub-page hc eyebrow-raw" data-overview="Health" data-hc="${key}" style="${typeof yearTheme === 'function' ? yearTheme('Health') : ''}">${FIX}${typeof monthlyPageHeader === 'function' ? monthlyPageHeader('Health') : ''}${inner}</div>`;
  const seg = on => `<div class="seg" role="group" aria-label="Health"><span role="button" tabindex="0" class="${on === 'checkups' ? 'active' : ''}" onclick="openPage('health-visit:${focus()}')">Checkups</span><span role="button" tabindex="0" class="${on === 'sick' ? 'active' : ''}" onclick="openPage('chg:Health:d:sick')">Sick days</span></div>`;
  // Four checkup pills at a time, like the mock: the one you're on, with one before it when there is one.
  const pills = age => {
    const all = WELL_VISITS, i = all.indexOf(age), start = Math.max(0, Math.min(i - 1, all.length - 4));
    return `<nav class="tabs" aria-label="Checkups">${all.slice(start, start + 4).map(a => `<a role="button" tabindex="0" class="${a === age ? 'active' : ''}" onclick="openPage('health-visit:${a}')"${a === age ? ' aria-current="page"' : ''}>${LABEL[a]}</a>`).join('')}</nav>`;
  };

  function checkup(selected) {
    const f = focus(), age = WELL_VISITS.includes(selected) ? selected : f, st = D().stages[age], done = attended(age);
    // Register the checkups with the app's stage system (the All checkups page, Home's preview, QA), as before.
    if (typeof stageTimeline === 'function') { const dueAt = f === 0 ? new Date(parse(profile.dob).getTime() + 5 * 864e5) : addMonths(parse(profile.dob), f), nowLabel = (dueAt - NOW) / 864e5 <= 14 ? 'Now' : 'Next';
      stageTimeline('Health', WELL_VISITS.map((a, i) => ({ label: (STAGE_TABLE.Health.stages[i] || {}).label || LABEL[a], on: a === age, now: live() && a === f, nowLabel, onclick: `openPage('health-visit:${a}')` }))); }
    let body = st.body.replace(/@A/g, age);
    // The top line says where this checkup sits for the family: done, still ahead, or an earlier one.
    const when = done ? 'DONE' : live() && age < f ? 'EARLIER' : 'COMING UP';
    body = body.replace('· COMING UP</div>', `· ${when}</div>`);
    // "We've been to this checkup" marks it attended (the timeline tick and Memories), once it's due or past.
    const due = !live() || age <= f;
    const complete = done ? `<p class="hc-done">✓ Done · ${(() => { try { return journeyDateLabel(healthRecord(age).date); } catch (e) { return 'marked'; } })()}</p>` : due ? `<button class="complete" onclick="hubVisitYes(${age})">We’ve been to this checkup</button>` : '';
    const nx = WELL_VISITS[WELL_VISITS.indexOf(age) + 1];
    const next = st.next && nx != null ? `<a class="next" role="button" tabindex="0" onclick="openPage('health-visit:${nx}')">${st.next}</a>` : '';
    return wrap(seg('checkups') + pills(age) + say(body) + complete + say(next) + (st.tail ? say(st.tail) : ''), 'visit-' + age);
  }

  function sickDays() { return wrap(seg('sick') + say((actualMonth() < 3 ? D().sick.replace('Any time you’re worried. You don’t need to be sure something’s wrong. It’s okay to just ask.', 'Right away, day or night, for 100.4°F or higher. For anything else, it’s always okay to just ask.').replace(/sick-ear/, '@@').replace(/openPage\('chg:Health:d:@@'\)/, "openPage('chg:Daily rhythm:d:look:0:yellow')").replace(/<svg(?:(?!<svg)[\s\S])*?<\/svg>(?=<\/span><b>Tugging)/, '<svg viewBox="0 0 96 82" fill="none" stroke="#205c45" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="48" cy="42" r="27" fill="#fbe7a8"/><path d="M38 38h.1M58 38h.1" stroke-width="5"/><path d="M39 51q9 7 18 0"/></svg>').replace('Tugging {p} ear', 'Yellow skin') : D().sick).replace('@@V@@', actualMonth() < 3 ? `<section class="card"><h2>Keep germs away from {o}.</h2><button class="link" onclick="openPage('chg:Health:d:ph-visitors')"><span>House rules for visitors</span><b>›</b></button></section>` : '')), 'sick'); }

  // Placeholder pages: the row's own words, and a note that the page is coming.
  const PH = {
    ask: ['What they’ll probably ask you', 'A few details help when you call.'],
    drink: ['{S’s} not drinking much', 'Feeding & hydration'],
    skin: ['Something’s on {p} skin', 'Rashes & skin changes'],
    fussy: ['{S’s} fussier or sleepier', 'Crying, energy & behavior'],
    urgent: ['Other signs {s} needs urgent care', 'When to go in now.'],
    kit: ['Build your sick day kit.', 'A few simple things that make sick days easier.']
  };
  const ROWS = [['Infant CPR, step by step', 'For a baby who won’t wake and isn’t breathing', 'cpr'], ['A fall or a bump on the head', 'What to check, and when to call', 'fall'], ['Giving medicine', 'The right tool, and the right dose', 'medicine'], ['Take a rectal temperature', 'Three quick steps', 'sick-rectal']];
  function placeholder(k) {
    const [t, lead] = PH[k];
    const more = k === 'urgent' ? `<section class="card sd-list"><h2>Also here for now</h2>${ROWS.map(([a, b, id]) => `<button class="sd-row" onclick="openPage('chg:Health:d:${id}')"><span class="sd-t"><b>${a}</b><small>${b}</small></span><b class="chev">›</b></button>`).join('')}</section>` : '';
    return wrap(`<section class="sd-hero"><div><h1>${say(t)}</h1><p>${say(lead)}</p></div></section><div class="hc-soon"><b>This page is on its way.</b>We’re still writing it.</div>${more}`, 'ph-' + k);
  }

  const baseOverview = window.healthJourneyOverview;
  window.healthJourneyOverview = healthJourneyOverview = function (selected = null) {
    if (window.__hcOld || !D()) return baseOverview(selected);
    return checkup(selected);
  };
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    if (!window.__hcOld && D()) {
      const [, cat, screen, a] = p.split(':');
      if (cat === 'Health' && screen === 'd') {
        if (a === 'sick') return sickDays();
        if (a && a.startsWith('ph-') && PH[a.slice(3)]) return placeholder(a.slice(3));
      }
    }
    return baseRoute(p);
  };
})();
