/* Ahead · Everyday care, Dec 16 (Yarden's approved "cohesive" stage pages).
   Four stage pages (Newborn, 1–3 months, 4–5 months, 6–12 months) built with Health and Childcare's components
   in Everyday care blue: top card with photo → signature card → stage cards → Good to know → "Is that normal?"
   bubbles → Next. Page bodies live in care-cohesive-data.js; this file adds the header, the By age / Show me how
   switch, the stage pills (with a dot on the baby's own stage), and the baby's name and pronouns.
   Every other Everyday care page (how-tos, Is this normal?, rash pages, Show me how) is unchanged.
   window.__ecxOld = true brings back the previous stage pages. */
(function () {
  const CAT = 'Daily rhythm', D = () => window.ECX_DATA;
  const LABELS = ['Newborn', '1–3 months', '4–5 months', '6–12 months'];

  // The same stage rule care-v2.js uses: newborn for the first 4 weeks, then by care age (adjusted for early babies).
  const live = () => typeof isCurrent !== 'function' || isCurrent();
  const careAge = () => (typeof hubAgeFor === 'function' ? hubAgeFor('care', actualMonth()) : developmentMonth(actualMonth()));
  const cur = () => {
    try {
      return live() ? (((NOW - parse(profile.dob)) / 864e5) < 28 ? 0 : careAge() < 4 ? 1 : careAge() < 6 ? 2 : 3)
        : (month < 1 ? 0 : month < 4 ? 1 : month < 6 ? 2 : 3);
    } catch (e) { return 0; }
  };

  // The baby's pronouns in the mock copy: {s} {o} {p} {S} {P} {s’s} {S’s}, and {they-form|he/she-form} for verbs.
  const say = html => {
    const pr = typeof babyPronouns === 'function' ? babyPronouns() : { s: 'they', o: 'them', p: 'their', r: 'themselves' };
    const they = pr.s === 'they', cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const ss = () => (they ? 'they’re' : pr.s + '’s');
    return String(html)
      .replace(/\{([A-Za-z]+)\|([A-Za-z]+)\}/g, (_, a, b) => (they ? a : b))
      .replace(/\{s’s\}/g, ss()).replace(/\{S’s\}/g, cap(ss()))
      .replace(/\{(s|o|p|r)\}/g, (_, k) => pr[k]).replace(/\{S\}/g, cap(pr.s)).replace(/\{P\}/g, cap(pr.p));
  };

  const wrap = (inner, key) => `<div class="quiet-category hub-page ecx eyebrow-raw" data-overview="${CAT}" data-ecx="${key}" style="${typeof yearTheme === 'function' ? yearTheme(CAT) : ''}">${typeof monthlyPageHeader === 'function' ? monthlyPageHeader(CAT) : ''}${inner}</div>`;

  function stage(view) {
    const c = cur();
    // Register the pills with the shared stage timeline (read-only: Everyday care follows age, nothing to switch).
    if (typeof stageTimeline === 'function') stageTimeline(CAT, LABELS.map((label, i) => ({ label, age: label, on: i === view, now: live() && i === c, onclick: `openPage('chg:${CAT}:s:${i}')` })));
    const seg = `<div class="seg" role="group" aria-label="Everyday care"><a role="button" tabindex="0" class="active" aria-current="page">By age</a><a role="button" tabindex="0" onclick="openPage('chg:${CAT}:d:how:${view}')">Show me how</a></div>`;
    const pills = `<nav class="tabs" aria-label="Everyday care by age">${LABELS.map((l, i) => `<a role="button" tabindex="0" class="${i === view ? 'active' : ''}${live() && i === c ? ' is-now' : ''}" onclick="openPage('chg:${CAT}:s:${i}')"${i === view ? ' aria-current="page"' : ''}>${l}${live() && i === c && i !== view ? '<span class="ec-sr">, where your baby is now</span>' : ''}</a>`).join('')}</nav>`;
    return wrap(seg + pills + say(D()['s' + view]), 's' + view);
  }

  // The Everyday care topic page opens on the baby's own stage.
  const baseYear = window.categoryYear, baseCategory = window.completeCategory;
  window.categoryYear = categoryYear = t => (t === CAT && !window.__ecxOld && D() ? stage(cur()) : baseYear(t));
  window.completeCategory = completeCategory = t => (t === CAT && !window.__ecxOld && D() ? stage(cur()) : baseCategory(t));
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    if (!window.__ecxOld && D()) {
      const [, cat, screen, a] = p.split(':');
      if (cat === CAT && screen === 's') { const v = +a; return stage(v >= 0 && v <= 3 ? v : cur()); }
    }
    return baseRoute(p);
  };
})();
