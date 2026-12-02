/* Ahead · The care card as a caregiver sees it. Shared by card.html (the link they receive) and the app (the saved card),
   so what a parent sees after saving is exactly what gets sent. d is the card's data; inApp leaves off the thank-you and the Ahead invite.
   Nov 30 (Yarden): in Childcare's own look, one yellow, the same as the pages that build it: a yellow top card, white cards with
   yellow icon squares, and the day as the same routine list the parent made. Styles travel with the card (scoped to .acc2). */
window.aheadCareCard = function (d, inApp) {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const n = esc(d.n), they = d.s || 'they', cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const nb = t => String(t || '').replace(/ (am|pm)$/, '\u00a0$1');
  const tel = p => String(p || '').replace(/[^\d+]/g, '');
  // Line icons in the app's style (1.7 stroke, round ends).
  const I = {
    bottle: '<path d="M10 3h4M10.5 3v3.2L8.6 8.4A2.5 2.5 0 0 0 8 10v8.5A2.5 2.5 0 0 0 10.5 21h3a2.5 2.5 0 0 0 2.5-2.5V10a2.5 2.5 0 0 0-.6-1.6L13.5 6.2V3M8 12h8"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/>',
    bowl: '<path d="M4 11h16a8 8 0 0 1-16 0ZM13 11l5-6"/>',
    bath: '<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>',
    dusk: '<path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 7v3M5.6 10.6l1.8 1.8M18.4 10.6l-1.8 1.8"/>',
    shirt: '<path d="M8 4h8l1 3-2 1.5V20H9V8.5L7 7Z"/>',
    note: '<rect x="5.5" y="4" width="13" height="16.5" rx="2"/><path d="M9 9h6M9 12.5h6M9 16h4"/>',
    phone: '<path d="M6.6 3.8 9 3.4l1.6 4-2 1.3a10.5 10.5 0 0 0 6.7 6.7l1.3-2 4 1.6-.4 2.4a2 2 0 0 1-2 1.7A16.6 16.6 0 0 1 4.9 5.8a2 2 0 0 1 1.7-2Z"/>',
    steth: '<path d="M7 4v5a4 4 0 0 0 8 0V4M11 13v2.5a4 4 0 0 0 8 0V13"/><circle cx="19" cy="11" r="2"/>',
    shield: '<path d="M12 3.5 5.5 6v5.5c0 4 2.8 7.4 6.5 8.5 3.7-1.1 6.5-4.5 6.5-8.5V6Z"/><path d="m9.5 12 1.8 1.8 3.3-3.6"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    bed: '<path d="M3 19V7M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6M6.5 12.5h.01"/>',
    nurse: '<circle cx="12" cy="7" r="3"/><path d="M6 20a6 6 0 0 1 12 0M9 14l3 2 3-2"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || I.clock}</svg>`;
  const ic = k => `<span class="ic">${svg(k)}</span>`;
  const row = (k, label, value, extra = '', href = '') => `<${href ? `a href="${href}"` : 'div'} class="row">${ic(k)}<span class="row-copy">${label ? `<small>${label}</small>` : ''}<b>${value}</b></span>${extra}</${href ? 'a' : 'div'}>`;
  const KIND = { Bottle: 'bottle', Nursing: 'heart', Meal: 'bowl', Snack: 'bowl', Nap: 'moon', Bath: 'bath', Bedtime: 'dusk' };
  const kindIc = w => KIND[(Object.keys(KIND).find(k => new RegExp('^' + k, 'i').test(w || '')) || '')] || 'clock';

  const age = d.ag ? esc(d.ag) : d.m == null ? '' : d.m === 0 ? 'Newborn' : `${d.m} month${d.m === 1 ? '' : 's'}`;
  const P = d.p || 'their', O = d.o || 'them', S = d.s || 'they', nbn = d.m === 0;
  // Nov 30 (Yarden's adaptive mockups): each part shows only what this family filled in, in the words that fit how they feed
  // and how old the baby is. Big facts with small labels, one-line rows for comfort and contacts, and allergies up top.
  // Two soft peach leaves side by side, both tilted up to the right (Yarden's mockup).
  const leaves = '<svg class="leaves" viewBox="0 0 66 58" aria-hidden="true"><path d="M3 37C5 19 21 6 41 5C39 24 23 35 3 37Z" fill="#f8c4a7"/><path d="M21 56C24 36 41 19 64 13C61 36 44 52 21 56Z" fill="#f8c4a7"/></svg>';
  let h = `<header class="hero"><div class="hero-copy"><p class="hello">${n}’s care card</p><h1 class="acc-h1">${n}</h1>${age ? `<p class="age">${age}</p>` : ''}${d.d ? `<p class="upd">Updated ${esc(d.d)}</p>` : ''}</div><img class="hero-art" src="assets/childcare/care-card-hands.jpg" alt=""></header>`;

  // Dec 1 (Yarden: "make sure each one ends up with a nice looking card"): one layout that adapts to what was filled in,
  // instead of three fixed shapes that jumped around. Each section picks the form that suits how much it holds:
  //  - Feeding and Sleep become two small illustrated tiles when each says only a line or two;
  //  - otherwise each is a card: two or three facts side by side, or one fact on its own, then any extra rows.
  // Everything entered shows somewhere; nothing is filled in for the family.
  const A = 'assets/childcare/cc-';
  const sentence = xs => xs.length < 2 ? (xs[0] || '') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1];
  const nursing = d.milk === 'Breast milk' && !d.oz, hrs = d.often && /hour/.test(d.often) ? String(d.often).replace(/^Every /i, '') : '';
  const oftenTxt = hrs ? `every ${esc(hrs)}` : d.often ? esc(String(d.often).toLowerCase()) : '';
  const SOL = { 'A few foods': 'Mashed and soft pieces', 'Most foods': 'Finger foods, cut small' }, sol = d.solids && d.solids !== 'Not yet' ? (SOL[d.solids] || d.solids) : '';
  const milkName = nursing ? 'Breast milk' : d.milk === 'Both' ? 'Breast milk and formula' : d.milk ? esc(d.milk) : '';
  const comf = [...(d.calm || []), d.other].filter(Boolean).map(x => String(x).toLowerCase());
  const parName = d.par && d.par[0] ? esc(d.par[0]) : '', parPh = d.par && d.par[1];
  const backups = [];
  (d.c || []).filter(c => c[0] || c[1]).forEach(([nm, ph]) => backups.push([nm || 'Backup', ph, '']));
  if (d.doc && (d.doc[0] || d.doc[1])) backups.push([d.doc[0] ? `Dr. ${String(d.doc[0]).replace(/^Dr\.?\s*/i, '')}` : 'Pediatrician', d.doc[1], d.doc[0] ? 'Pediatrician' : '']);
  const alg = d.allergy && !/^none/i.test(d.allergy) ? esc(d.allergy) : '';
  const noNaps = /^No set naps/i.test(d.naps || '');
  const napsTxt = !d.naps ? '' : noNaps ? 'No set nap times yet' : `${esc(d.naps)} nap${d.naps === '1' ? '' : 's'} a day`;
  const bedTxt = d.bed ? esc(nb(String(d.bed).replace(/:00 /, ' '))) : '';
  const dress = (d.dress || []).map(x => esc(x)), times = (d.times || []).map(t => esc(nb(t))), asleep = (d.asleep || []).map(x => esc(String(x).toLowerCase()));
  const likes = sol && d.likes ? esc(d.likes) : '';

  // Tiles when Feeding and Sleep each fit in a line or two.
  const feedLines = [milkName && cap(milkName), [oftenTxt, d.oz && `${esc(d.oz)} a bottle`].filter(Boolean).join(', ')].filter(Boolean);
  const sleepLines = [napsTxt, bedTxt && `Bedtime ${bedTxt}`, dress.length && `Sleeps in ${dress.join(' and ').toLowerCase().replace(/^sleep sack/, 'a sleep sack')}`].filter(Boolean);
  const tiles = !sol && !likes && !times.length && !asleep.length && feedLines.length <= 2 && sleepLines.length <= 2 && (feedLines.length || sleepLines.length);
  const short = tiles && !backups.length && !(d.day || []).length;

  const col = (label, big, sub) => `<div class="col"><small>${label}</small><b>${big}</b>${sub ? `<span>${sub}</span>` : ''}</div>`;
  const facts = xs => { xs = xs.filter(Boolean); return !xs.length ? '' : xs.length === 1 ? `<div class="solo">${xs[0]}</div>` : `<div class="cols n${xs.length}">${xs.join('')}</div>`; };
  const line = (k, label, v) => v ? `<div class="ln2">${svg(k)}<p><b>${label}:</b> ${v}</p></div>` : '';

  // Dec 2 (Yarden's "one adaptive design system" mockup): each part has its own weight.
  // Contact is white with a big tappable number; allergies turn red only when there is one; Feeding (pink) and Sleep
  // (lavender) show their key facts large; the routine is a clean list; comforts and backups are small neutral cards;
  // safe sleep is a small lavender reminder. With only the essentials, Feeding and Sleep sit side by side with their art.
  h += `<p class="cc3-thanks">Thanks for taking care of ${n}!</p>${parName && !parPh ? `<p class="cc3-sig">From ${parName}</p>` : ''}`;
  if (parPh) h += `<a class="cc3-call" href="tel:${tel(parPh)}"><span class="cc3-callic">${svg('phone')}</span><span class="cc3-callt"><b>${parName ? esc(parName) : 'Parent'} · Call or text</b><em>${esc(parPh)}</em><small>In an emergency, call 911.</small></span></a>`;
  else if (backups.some(x => x[1])) h += `<p class="cc3-911">In an emergency, call 911.</p>`;
  if (alg) h += `<section class="cc3-alg"><span class="cc3-algic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 2.5 20h19Z"/><path d="M12 10v4.5M12 17.3h.01"/></svg></span><span><b>${/^Yes, please ask/i.test(d.allergy) ? 'Has an allergy' : `Allergy: ${alg}`}</b><small>${/^Yes, please ask/i.test(d.allergy) ? `Ask ${parName || 'us'} before giving anything new.` : `Check with ${parName || 'us'} before new foods.`}</small></span></section>`;
  else if (d.allergy) h += `<p class="cc3-alg0"><b>Allergies:</b> None known</p>`;
  const DASH = c => `<svg class="cc3-dash" viewBox="0 0 30 26" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 9 3 3M13 10l2-7M18 17l8-3"/></svg>`;
  const ART = { feed: `<span class="cc3-art"><img src="${A}bottle2.png?v=1" alt="">${DASH('#e98a5f')}</span>`, sleep: `<span class="cc3-art"><img src="${A}moon2.png?v=1" alt="">${DASH('#8a5fd6')}</span>` };
  // Key facts (big) and the rest (label rows) for each.
  const fStats = [d.oz && [esc(d.oz), 'per bottle'], oftenTxt && [cap(oftenTxt).replace(/(\d[^ ]* (hours?|minutes?))/, '<i class="nw">$1</i>'), '']].filter(Boolean);
  const fRows = [fStats.length && milkName && ['Milk', cap(milkName)], sol && ['Solids', esc(cap(String(sol).toLowerCase()))], likes && ['Likes', cap(likes)]].filter(Boolean);
  const napBig = !d.naps ? '' : noNaps ? 'No set naps' : `${esc(d.naps)} nap${d.naps === '1' ? '' : 's'}`;
  const sStats = [napBig && [napBig, ''], bedTxt && [bedTxt, 'bedtime']].filter(Boolean);
  const sRows = [times.length && ['Naps at', times.join(', ')], asleep.length && ['Settles with', cap(sentence(asleep))], dress.length && ['Wears', cap(dress.join(' and ').toLowerCase())]].filter(Boolean);
  const feedSimple = !fStats.length && !fRows.length, sleepSimple = sStats.length <= 1 && !sRows.length;
  const tile = (cls, eb, big, art) => `<section class="cc3-tile ${cls}"><small>${eb}</small><b>${big}</b>${art}</section>`;
  const block = (cls, eb, art, stats, rows) => `<section class="cc3-blk ${cls}"><small class="cc3-eb">${eb}</small><div class="cc3-top">${art}${stats.filter(x => x[0]).map(([b, s2]) => `<div class="cc3-st"><b>${b}</b>${s2 ? `<span>${s2}</span>` : ''}</div>`).join('')}</div>${rows.length ? `<div class="cc3-rows">${rows.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>` : ''}</section>`;
  const hasFeed = !!(milkName || fStats.length || fRows.length), hasSleep = !!(sStats.length || sRows.length);
  if ((hasFeed ? feedSimple : true) && (hasSleep ? sleepSimple : true) && (hasFeed || hasSleep)) {
    h += `<div class="cc3-tiles${hasFeed && hasSleep ? '' : ' one'}">${hasFeed ? tile('is-feed', 'Feeding', cap(milkName), ART.feed) : ''}${hasSleep ? tile('is-sleep', 'Sleep', napBig || (bedTxt ? `${bedTxt} bedtime` : ''), ART.sleep) : ''}</div>`;
  } else {
    if (hasFeed) h += block('is-feed', 'Feeding', ART.feed, fStats.length ? fStats : [[cap(milkName), '']], fRows);
    if (hasSleep) h += block('is-sleep', 'Sleep', ART.sleep, sStats, sRows);
  }
  const big = t => { const m = String(t || '').match(/^(\d+)(?::(\d+))?\s*(am|pm)$/); return m ? `${m[1]}${m[2] && m[2] !== '00' ? ':' + m[2] : ''} ${m[3]}` : esc(t || ''); };
  if ((d.day || []).length) h += `<section class="cc3-card cc3-day"><header>${svg('clock')}<b>Daily routine</b></header>${d.day.map(([t, w]) => `<div class="cc3-dr"><b>${big(t)}</b><span>${esc(w || '')}</span></div>`).join('')}</section>`;
  if (comf.length) h += `<section class="cc3-card cc3-mini">${svg('heart')}<div><b>Comforts</b><p>${esc(cap(sentence(comf)))}</p></div></section>`;
  if (backups.length) h += `<section class="cc3-card cc3-mini">${svg('nurse')}<div><b>${parPh ? 'Other people to call' : 'Who to call'}</b>${backups.map(([nm, ph, role]) => `<p>${esc(nm)}${role ? ` (${role})` : ''}${ph ? ` · <a href="tel:${tel(ph)}">${esc(ph)}</a>` : ''}</p>`).join('')}</div></section>`;
  h += `<section class="cc3-safe">${svg('shield')}<div><b>Safe sleep, every time</b><p>On ${esc(P)} back, in a firm, flat, empty ${nbn ? 'crib or bassinet' : 'crib'}. No blankets, pillows or bumpers.</p></div></section>`;
  if (!inApp) h += `<p class="made">Made with <a href="https://yardenwalla.github.io/ahead-prototype/">ahead<span>.</span></a></p>`;
  return `<div class="acc2 cc3">${h}</div>` + window.aheadCareCard.css;
};
window.aheadCareCard.css = `<style>
@font-face{font-family:'Ahead Hand';src:url('assets/fonts/caveat-latin-600-normal.woff2') format('woff2');font-weight:600;font-display:swap}
:is(#main,body) .acc2 .cd.is-day2{--t:#fffbf3;--ti:#9a7414;box-shadow:inset 0 0 0 1px #f1e8d6}
:is(#main,body) .acc2{--ink:#25213a;--soft:#3f3a4d;--mut:#6f6a7a;color:var(--ink);font-family:Figtree,system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.35}
:is(#main,body) .acc2 svg{flex:none}
:is(#main,body) .acc2 .hero{position:relative;display:flex;align-items:center;min-height:124px;border-radius:20px;background:#fcebdb;overflow:hidden}
:is(#main,body) .acc2 .hero-copy{position:relative;z-index:1;flex:1;padding:14px 0 14px 20px}
:is(#main,body) .acc2 .hello{margin:0;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#3d3850}
:is(#main,body) .acc2 .acc-h1{margin:1px 0 0;font:800 31px/1.05 Nunito,Figtree,sans-serif;letter-spacing:-.02em;color:var(--ink)}
:is(#main,body) .acc2 .age{margin:2px 0 0;font-size:16px;color:var(--ink)}
:is(#main,body) .acc2 .hero-art{position:absolute;right:0;top:0;height:100%;width:auto;max-width:62%;object-fit:cover;object-position:left center;-webkit-mask-image:linear-gradient(to right,transparent,#000 28%);mask-image:linear-gradient(to right,transparent,#000 28%)}
:is(#main,body) .acc2 .upd{margin:6px 0 0;font-size:11.5px;color:var(--mut)}
:is(#main,body) .acc2 .alert{display:flex;gap:12px;align-items:center;margin-top:8px;padding:12px 14px;border-radius:16px;background:#fbe3e6}
:is(#main,body) .acc2 .alert .al-ic{flex:none;display:grid!important;place-items:center;width:30px;height:30px;border-radius:50%;background:#9b2c3c;color:#fff!important;font-size:18px!important;font-weight:800;line-height:1!important}
:is(#main,body) .acc2 .alert b{display:block;font-size:15px;color:#9b2c3c}
:is(#main,body) .acc2 .alert span:not(.al-ic){display:block;font-size:13px;color:var(--soft);margin-top:1px}
:is(#main,body) .acc2 .tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
:is(#main,body) .acc2 .tiles.one{grid-template-columns:1fr}
:is(#main,body) .acc2 .tile{padding:12px 10px 12px;border-radius:18px;background:var(--t);min-width:0}
:is(#main,body) .acc2 .tile.is-feed{--t:#fce8dd;--ti:#c76a35}
:is(#main,body) .acc2 .tile.is-sleep{--t:#ebe7fb;--ti:#5d50b8}
:is(#main,body) .acc2 .tile header{display:flex;align-items:center;gap:8px;padding:0 4px;color:var(--ti)}
:is(#main,body) .acc2 .tile header svg{width:24px;height:24px}
:is(#main,body) .acc2 .tile header b{font-size:15.5px;font-weight:700;color:var(--ink)}
:is(#main,body) .acc2 .boxes{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:9px}
:is(#main,body) .acc2 .box{min-width:0;padding:7px 2px;border-radius:12px;background:rgba(255,255,255,.55);text-align:center;display:flex;flex-direction:column;justify-content:center}
:is(#main,body) .acc2 .box.wide{grid-column:1/-1;text-align:left;padding:7px 10px}
:is(#main,body) .acc2 .box small{display:block;font-size:11.5px;font-weight:600;color:var(--ink);line-height:1.15}
:is(#main,body) .acc2 .is-feed .boxes{grid-template-columns:1.2fr 1fr}
:is(#main,body) .acc2 .box b{display:block;font-size:13.5px;font-weight:700;line-height:1.15}
:is(#main,body) .acc2 .box i{display:block;font-style:normal;font-size:11px;color:var(--soft);margin-top:1px}
:is(#main,body) .acc2 .lns{display:grid;gap:5px;margin-top:9px;padding:0 4px}
:is(#main,body) .acc2 .ln{display:flex;gap:7px;align-items:flex-start;color:var(--ti)}
:is(#main,body) .acc2 .ln svg{width:15px;height:15px;margin-top:1px}
:is(#main,body) .acc2 .ln p{margin:0;font-size:12px;line-height:1.3;color:var(--ink)}
:is(#main,body) .acc2 .day{margin-top:8px;padding:12px 14px 8px;border-radius:18px;background:#fffbf3;border:1px solid #f1e8d6;color:#8a6c14}
:is(#main,body) .acc2 .day header{display:flex;align-items:center;gap:9px;margin-bottom:6px}
:is(#main,body) .acc2 .day header svg{width:24px;height:24px}
:is(#main,body) .acc2 .day header b{font-size:16px;color:var(--ink)}
:is(#main,body) .acc2 .day-r{display:flex;align-items:stretch;gap:10px}
:is(#main,body) .acc2 .day-r em{flex:none;width:84px;margin:2px 0;text-align:center;font-style:normal;font-size:12.5px;font-weight:700;padding:3px 0;border-radius:999px;background:linear-gradient(90deg,#fbe9b4,#fdf0cd);color:#5c4708}
:is(#main,body) .acc2 .day-r span{flex:1;display:flex;align-items:center;font-size:13.5px;line-height:1.25;color:var(--ink);border-bottom:1px solid #efe6d3}
:is(#main,body) .acc2 .day-r:last-child span{border-bottom:0}
:is(#main,body) .acc2 .row1{display:flex;align-items:center;gap:10px;margin-top:8px;padding:11px 14px;border-radius:16px;background:var(--t);border:1px solid var(--bd);color:var(--ti)}
:is(#main,body) .acc2 .row1 > svg{width:24px;height:24px}
:is(#main,body) .acc2 .row1 > b{flex:none;font-size:14.5px;font-weight:700;color:var(--ink)}
:is(#main,body) .acc2 .row1 .sep{flex:none;align-self:stretch;width:1px;background:var(--bd);margin:0 4px}
:is(#main,body) .acc2 .row1 > p{flex:1;margin:0;font-size:12.5px;color:var(--ink)}
:is(#main,body) .acc2 .row1.is-care{--t:#fffbf3;--bd:#f1e8d6;--ti:#9a7414}
:is(#main,body) .acc2 .row1.is-call{--t:#f2f3e7;--bd:#e3e6d3;--ti:#53652c}
:is(#main,body) .acc2 .row1.stack > svg{width:28px;height:28px}
:is(#main,body) .acc2 .cw{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
:is(#main,body) .acc2 .cw b{font-size:14.5px;color:var(--ink)}
:is(#main,body) .acc2 .call{display:inline-flex;align-items:center;gap:8px;margin:0!important;min-height:0!important;padding:6px 12px;border-radius:999px;background:#fff;color:#4b5d22;text-decoration:none;white-space:nowrap;box-shadow:0 1px 2px rgba(60,70,30,.08)}
:is(#main,body) .acc2 .call svg{width:16px;height:16px;color:#3f5a1f}
:is(#main,body) .acc2 .call span{font-size:14.5px;font-weight:700;line-height:1.15}
:is(#main,body) .acc2 .call i{display:block;font-style:normal;font-size:11px;font-weight:500;color:var(--mut)}
:is(#main,body) .acc2 .algy{flex:none;min-width:84px}
:is(#main,body) .acc2 .algy small{display:block;font-size:11.5px;color:var(--ink)}
:is(#main,body) .acc2 .algy b{display:block;font-size:14.5px;font-weight:500;color:var(--ink);margin-top:1px}
:is(#main,body) .acc2 .safe{display:flex;gap:12px;align-items:flex-start;margin-top:8px;padding:12px 14px;border-radius:16px;background:#ebe7fb;color:#5d50b8}
:is(#main,body) .acc2 .safe svg{width:24px;height:24px;margin-top:2px}
:is(#main,body) .acc2 .safe small{display:block;font-size:11.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#4c40a8}
:is(#main,body) .acc2 .safe p{margin:2px 0 0;font-size:12.5px;line-height:1.4;color:var(--ink)}
:is(#main,body) .acc2 .thanks{text-align:center;margin:20px 8px 0;color:var(--mut);font-size:15px}
:is(#main,body) .acc2 .ahead{margin-top:16px;padding:18px;border-radius:20px;background:#fffdf9;border:1px solid #ece5da}
:is(#main,body) .acc2 .brand{font:800 20px/1 Nunito,Figtree,sans-serif;letter-spacing:-.02em}
:is(#main,body) .acc2 .brand span{color:#b7a48d}
:is(#main,body) .acc2 .ahead p{margin:8px 0 14px;font-size:15px;line-height:1.45;color:var(--soft)}
:is(#main,body) .acc2 .ahead a{display:inline-block;padding:11px 18px;border-radius:14px;background:#6b5a0e;color:#fff;text-decoration:none;font-weight:700}
:is(#main,body) .acc2 .bx-ic{display:block;margin:0 auto 3px;width:18px;height:18px;color:var(--ti)}
:is(#main,body) .acc2 .bx-ic svg{width:18px;height:18px}
:is(#main,body) .acc2 .is-feed .lns{gap:0}
:is(#main,body) .acc2 .is-feed .ln{padding:6px 0;border-top:1px solid rgba(199,106,53,.14)}
:is(#main,body) .acc2 .is-feed .ln:first-child{border-top:0}
:is(#main,body) .acc2 .dtiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:4px}
:is(#main,body) .acc2 .dt{display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 6px;border-radius:14px;background:#fdf4df;color:#a07a12}
:is(#main,body) .acc2 .dt svg{width:22px;height:22px;margin-bottom:4px}
:is(#main,body) .acc2 .dt b{font-size:13.5px;font-weight:700;line-height:1.2;color:var(--ink)}
:is(#main,body) .acc2 .dt span{font-size:12.5px;color:var(--soft);margin-top:1px}
:is(#main,body) .acc2 .dt i{font-style:normal;font-size:11.5px;color:var(--mut);line-height:1.25;margin-top:2px}
:is(#main,body) .acc2 .tiles.one .boxes{display:flex;gap:6px}
:is(#main,body) .acc2 .tiles.one .box{flex:1 1 0}
:is(#main,body) .acc2 .tiles.one .lns{grid-template-columns:1fr 1fr;column-gap:14px;row-gap:6px}
:is(#main,body) .acc2 .tiles.one .is-feed .ln{border-top:0;padding:0}
:is(#main,body) .acc2 .box.wide .bx-ic{margin:0 0 3px}
:is(#main,body) .acc2 .ccall{margin-top:10px;padding:4px 16px;border-radius:20px;background:#eef1e3;color:#4b5d22}
:is(#main,body) .acc2 .cr{display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid #dfe4cf}
:is(#main,body) .acc2 .cr:first-child{border-top:0}
:is(#main,body) .acc2 .cr > svg{width:26px;height:26px}
:is(#main,body) .acc2 .cr-who{flex:1;min-width:0}
:is(#main,body) .acc2 .cr-who small{display:block;font-size:13px;color:#5f6a45}
:is(#main,body) .acc2 .cr-who a{display:block;margin:0!important;min-height:0!important;font-size:20px;font-weight:700;color:#3f5a1f;text-decoration:none;line-height:1.2}
:is(#main,body) .acc2 .cr-alg{flex:none;text-align:right}
:is(#main,body) .acc2 .cr-alg small{display:block;font-size:13px;color:#5f6a45}
:is(#main,body) .acc2 .cr-alg b{display:block;font-size:15px;font-weight:700;color:#3f5a1f}
:is(#main,body) .acc2 .cd{margin-top:10px;padding:16px;border-radius:22px;background:var(--t);color:var(--ti)}
:is(#main,body) .acc2 .cd.is-feed{--t:#fbe7dd;--ti:#b0562c}
:is(#main,body) .acc2 .cd.is-sleep{--t:#ebe7fb;--ti:#5d50b8}
:is(#main,body) .acc2 .cd header{display:flex;align-items:center;gap:10px}
:is(#main,body) .acc2 .cd header svg{width:26px;height:26px}
:is(#main,body) .acc2 .cd header b{font-size:19px;font-weight:700;color:var(--ink)}
:is(#main,body) .acc2 .bxs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
:is(#main,body) .acc2 .bxs.one{grid-template-columns:1fr}
:is(#main,body) .acc2 .bx{padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.62);min-width:0}
:is(#main,body) .acc2 .bx b{display:block;font-size:22px;font-weight:700;line-height:1.15;color:var(--ink)}
:is(#main,body) .acc2 .bx span{display:block;margin-top:4px;font-size:13.5px;color:var(--soft)}
:is(#main,body) .acc2 .bx span::first-letter{text-transform:uppercase}
:is(#main,body) .acc2 .rows{margin:12px 0 0;display:grid;gap:8px}
:is(#main,body) .acc2 .rows div{display:grid;grid-template-columns:auto 1fr;column-gap:14px;align-items:baseline}
:is(#main,body) .acc2 .rows dt{min-width:72px;font-size:14px;font-weight:700;color:var(--ti)}
:is(#main,body) .acc2 .rows dd{margin:0;font-size:15.5px;line-height:1.35;color:var(--ink)}
:is(#main,body) .acc2 .row1.is-care{background:#fcf3dc;border-color:#fcf3dc}
:is(#main,body) .acc2 .row1.is-care b{flex:none}
:is(#main,body) .acc2 .row1.is-care p{font-size:14.5px}
:is(#main,body) .acc2 .e911{margin:14px 0 0;text-align:center;font-size:13.5px;color:var(--mut)}
:is(#main,body) .acc2 .hero{background:#fdede4}
:is(#main,body) .acc2 .alert{background:#ffe4e6;border:1.5px solid #f3b7c0}
:is(#main,body) .acc2 .ccall{background:#f9f7f3;border:1px solid #ebe5dc;color:#4f6b1f}
:is(#main,body) .acc2 .cr{border-top-color:#ebe5dc}
:is(#main,body) .acc2 .cr-who a{color:#4f6b1f}
:is(#main,body) .acc2 .cr-sep{align-self:stretch;width:1px;background:#e3ddd3}
:is(#main,body) .acc2 .cr-alg{text-align:left}
:is(#main,body) .acc2 .cr-alg small{color:var(--ink)}
:is(#main,body) .acc2 .cr-alg b{color:var(--ink)}
:is(#main,body) .acc2 .cd.is-feed{--t:#fde8ed;--ti:#8a2f4e}
:is(#main,body) .acc2 .cd.is-sleep{--t:#ece8fb;--ti:#5b4bb0}
:is(#main,body) .acc2 .cd header b{color:var(--ti);font-size:20px}
:is(#main,body) .acc2 .bx{text-align:center;padding:10px 8px;background:rgba(255,255,255,.75)}
:is(#main,body) .acc2 .bx small{display:block;font-size:14px;color:var(--ink)}
:is(#main,body) .acc2 .bx b{font-size:19px}
:is(#main,body) .acc2 .bx span{font-size:14.5px;color:var(--ink);margin-top:1px}
:is(#main,body) .acc2 .bx span::first-letter{text-transform:none}
:is(#main,body) .acc2 .rows{gap:0;margin-top:10px}
:is(#main,body) .acc2 .rows div{grid-template-columns:106px 1fr;column-gap:0;align-items:stretch}
:is(#main,body) .acc2 .rows dt{display:flex;align-items:center;gap:10px;padding:7px 12px 7px 0;border-right:1px solid color-mix(in srgb,var(--ti) 22%,transparent);min-width:0}
:is(#main,body) .acc2 .rows dt svg{width:19px;height:19px;color:var(--ti)}
:is(#main,body) .acc2 .rows dt span{font-size:14.5px;font-weight:700;color:var(--ti);line-height:1.2}
:is(#main,body) .acc2 .rows dd{display:flex;align-items:center;padding:7px 0 7px 14px;font-size:15px;border-bottom:1px solid color-mix(in srgb,var(--ti) 12%,transparent)}
:is(#main,body) .acc2 .rows div:last-child dd{border-bottom:0}
:is(#main,body) .acc2 .day{background:#fff7e5;border-color:#fff7e5;color:#8a6510}
:is(#main,body) .acc2 .day header b{color:#7a560c;font-size:20px}
:is(#main,body) .acc2 .day-r em{background:#fcecb8;color:#5a430a}
:is(#main,body) .acc2 .day-r span{border-bottom-color:#f3e7c8}
:is(#main,body) .acc2 .row1.is-care{background:#f9f7f3;border:1px solid #ebe5dc;--ti:#8a6510}
:is(#main,body) .acc2 .row1.is-care .sep{flex:none;align-self:stretch;width:1px;background:#e3ddd3;margin:0 4px}
:is(#main,body) .acc2 .row1.is-care p{font-size:15px}
:is(#main,body) .acc2 .safe{background:#ece8fb}
:is(#main,body) .acc2 .safe small{font-size:13px;color:#5b4bb0}
:is(#main,body) .acc2 .safe p{font-size:14.5px}
:is(#main,body) .acc2 .e911{margin-top:16px;padding-top:14px;border-top:1px solid #ebe5dc}
:is(#main,body) .acc2 .leaves{position:absolute;left:10px;top:12px;width:46px;height:43px;z-index:0}
:is(#main,body) .acc2 .hero-copy{padding-left:58px}
:is(#main,body) .acc2 .cd header b,:is(#main,body) .acc2 .day header b{color:var(--ink)!important;font-size:20px}
:is(#main,body) .acc2 .cr-who a{display:inline-block!important;margin-top:3px!important;padding:3px 12px;border-radius:999px;background:#e8f0d6;color:#3f5a1f}
:is(#main,body) .acc2 .ccall{background:#fffdf9}
:is(#main,body) .acc2 .day{background:#fffbf2;border:1px solid #efe6d2}
:is(#main,body) .acc2 .row1.is-care{background:#fffdf9}
:is(#main,body) .acc2 .rows div{grid-template-columns:98px 1fr}
:is(#main,body) .acc2 .rows dd{font-size:14.5px}
:is(#main,body) .acc2 .safe small{font-size:14px;letter-spacing:.03em}
:is(#main,body) .acc2 .hero-copy{padding-left:62px}
:is(#main,body) .acc2 .leaves{left:10px;top:12px;width:42px;height:37px}
:is(#main,body) .acc2 .cr-who a{white-space:nowrap;font-size:19px!important}
:is(#main,body) .acc2 .cr-alg b{white-space:nowrap}
:is(#main,body) .acc2 .rows div{grid-template-columns:92px 1fr}
:is(#main,body) .acc2 .rows dt span{font-size:13.5px}
:is(#main,body) .acc2 .rows dd{font-size:13.5px;padding-left:12px}
:is(#main,body) .acc2 .rows dt{gap:8px}
:is(#main,body) .acc2 .rows dt svg{width:17px;height:17px}
:is(#main,body) .acc2 .day-r span{font-size:14px}
:is(#main,body) .acc2 .row1.is-care p{font-size:14px}
:is(#main,body) .acc2 .welcome{margin:14px 6px 2px;font:600 27px/1.1 'Ahead Hand','Bradley Hand',cursive;color:#7a4a2e}
:is(#main,body) .acc2 .alg{display:flex;gap:12px;align-items:center;margin-top:10px;padding:12px 16px;border-radius:18px;background:#fbe3e6;color:#9b2c3c}
:is(#main,body) .acc2 .alg.is-none{background:#f4f1ea;color:#6b6472}
:is(#main,body) .acc2 .alg > svg{width:26px;height:26px}
:is(#main,body) .acc2 .alg .al-ic{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#9b2c3c;color:#fff;font-weight:800}
:is(#main,body) .acc2 .alg small{display:block;font-size:12.5px;color:inherit}
:is(#main,body) .acc2 .alg b{display:block;font-size:16px;color:var(--ink)}
:is(#main,body) .acc2 .alg span:not(.al-ic){display:block;font-size:13px;color:var(--soft);margin-top:1px}
:is(#main,body) .acc2 .bxs.three{grid-template-columns:repeat(3,minmax(0,1fr))}
:is(#main,body) .acc2 .cd.is-calm{--t:#fffbf3;--ti:#9a7414;box-shadow:inset 0 0 0 1px #f1e8d6}
:is(#main,body) .acc2 .pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
:is(#main,body) .acc2 .pills span{padding:7px 12px;border-radius:999px;background:#fff;font-size:14px;color:var(--ink);box-shadow:inset 0 0 0 1px #efe4cc}
:is(#main,body) .acc2 .cd.is-call{--t:#eef1e3;--ti:#4b5d22}
:is(#main,body) .acc2 .cd.is-call .cr{gap:10px}
:is(#main,body) .acc2 .cd.is-call .cr-who b{display:block;font-size:16px;color:var(--ink)}
:is(#main,body) .acc2 .cr-ph{flex:none;display:inline-flex;align-items:center;gap:6px;margin:0!important;min-height:0!important;padding:7px 12px;border-radius:999px;background:#fff;color:#3f5a1f;font-weight:700;font-size:14.5px;text-decoration:none}
:is(#main,body) .acc2 .cr-ph svg{width:16px;height:16px}
:is(#main,body) .acc2 .welcome.w-min{padding:0;background:none;text-align:left;margin:14px 6px 12px;font:600 28px/1.2 Figtree,system-ui,sans-serif;color:var(--ink);letter-spacing:-.01em}
:is(#main,body) .acc2 .welcome.w-typ{padding:0;background:none;text-align:left;margin:14px 6px 10px;font:500 19px/1.4 Figtree,system-ui,sans-serif;color:var(--ink)}
:is(#main,body) .acc2 .callp{display:flex;align-items:center;gap:10px;margin:12px 0 0!important;min-height:0!important;padding:10px 12px 10px 16px;border-radius:18px;background:#f6f4e3;color:#4b5d22;text-decoration:none}
:is(#main,body) .acc2 .callp svg{width:22px;height:22px}
:is(#main,body) .acc2 .callp span{flex:1;font-size:15px;color:var(--ink)}
:is(#main,body) .acc2 .callp em{font-style:normal;font-weight:700;font-size:15px;padding:6px 14px;border-radius:999px;background:#e3e8c8;color:#3f5a1f}
:is(#main,body) .acc2 .algp{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border-radius:18px;background:#fff;box-shadow:inset 0 0 0 1.5px #d9626c}
:is(#main,body) .acc2 .algp .al-ic{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#b2343f;color:#fff;font-weight:800;font-size:15px}
:is(#main,body) .acc2 .algp p{margin:0;font-size:14px;color:var(--ink);line-height:1.35}
:is(#main,body) .acc2 .algp b{color:#8a2a34}
:is(#main,body) .acc2 .mts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
:is(#main,body) .acc2 .mts.n1{grid-template-columns:1fr}
:is(#main,body) .acc2 .mts.n1 .mt{display:grid;grid-template-columns:84px 1fr;grid-template-rows:auto auto;column-gap:16px;align-items:center;text-align:left;padding:16px 20px}
:is(#main,body) .acc2 .mts.n1 .mt img{grid-row:1/3;margin:0;justify-self:center;height:76px}
:is(#main,body) .acc2 .mts.n1 .mt b{align-self:end}
:is(#main,body) .acc2 .mts.n1 .mt span{align-self:start;margin-top:2px}
:is(#main,body) .acc2 .mt{display:flex;flex-direction:column;align-items:center;text-align:center;padding:14px 10px 20px;border-radius:24px}
:is(#main,body) .acc2 .mt.is-feed{background:#fbe6e4}
:is(#main,body) .acc2 .mt.is-sleep{background:#ece8f9}
:is(#main,body) .acc2 .mt img{width:auto;height:84px;max-width:96px;object-fit:contain;margin:4px 0 8px;filter:drop-shadow(0 6px 8px rgba(120,80,80,.12))}
:is(#main,body) .acc2 .mt b{font-size:21px;font-weight:750;color:var(--ink)}
:is(#main,body) .acc2 .mt span{font-size:16px;color:var(--soft);margin-top:4px;line-height:1.3}
:is(#main,body) .acc2 .cd.is-help{--t:#eef1e1;--ti:#5f7330;margin-top:12px}
:is(#main,body) .acc2 .cd-p{margin:8px 0 0;font-size:15px;line-height:1.45;color:var(--ink)}
:is(#main,body) .acc2 .cd2{position:relative;margin-top:12px;padding:16px;border-radius:22px;overflow:hidden}
:is(#main,body) .acc2 .cd2 header{position:relative;display:flex;align-items:center;gap:10px;color:var(--ti)}
:is(#main,body) .acc2 .cd2 header svg{width:26px;height:26px}
:is(#main,body) .acc2 .cd2 header b{font-size:20px;font-weight:750;color:var(--ink)}
:is(#main,body) .acc2 .cd2.is-feed{--ti:#c8645a;background:#fbe6e4}
:is(#main,body) .acc2 .cd2.is-sleep{--ti:#5d50b8;background:#ece8f9}
:is(#main,body) .acc2 .cd2.is-comf{--ti:#c98a2b;background:#fdf6ec}
:is(#main,body) .acc2 .cd2.is-call{--ti:#5f7330;background:#eef1e1}
:is(#main,body) .acc2 .cols{position:relative;display:grid;margin-top:10px}
:is(#main,body) .acc2 .cols.n2{grid-template-columns:1fr 1fr}
:is(#main,body) .acc2 .cols.n3{grid-template-columns:1fr 1fr 1fr}
:is(#main,body) .acc2 .col{text-align:center;padding:2px 6px}
:is(#main,body) .acc2 .col + .col{border-left:1px solid rgba(60,50,80,.14)}
:is(#main,body) .acc2 .col small{display:block;font-size:13px;color:var(--soft)}
:is(#main,body) .acc2 .col b{display:block;font-size:19px;font-weight:750;color:var(--ink);line-height:1.2;margin-top:2px}
:is(#main,body) .acc2 .cols.n3 .col b{font-size:16.5px}
:is(#main,body) .acc2 .col span{display:block;font-size:13.5px;color:var(--soft);margin-top:2px}
:is(#main,body) .acc2 .ln2{position:relative;display:flex;align-items:flex-start;gap:10px;margin-top:10px;padding-top:10px;border-top:1px solid rgba(60,50,80,.10);color:var(--ti)}
:is(#main,body) .acc2 .ln2 svg{width:18px;height:18px;margin-top:1px}
:is(#main,body) .acc2 .ln2 p{margin:0;font-size:14.5px;line-height:1.35;color:var(--ink)}
:is(#main,body) .acc2 .acc-art{position:absolute;right:12px;bottom:10px;width:64px;height:auto;object-fit:contain}
:is(#main,body) .acc2 .cd2.is-feed:has(.acc-art) .ln2 p{padding-right:64px}
:is(#main,body) .acc2 .cd2.is-comf .cd-p{padding-right:70px}
:is(#main,body) .acc2 .stars{position:absolute;right:20px;top:14px;color:#e8b93c;font-size:13px;letter-spacing:4px}
:is(#main,body) .acc2 .ct{display:flex;justify-content:space-between;gap:10px;padding:10px 2px;border-top:1px solid rgba(60,70,30,.12);font-size:15px;color:var(--ink)}
:is(#main,body) .acc2 .ct:first-of-type{margin-top:8px}
:is(#main,body) .acc2 .ct a{margin:0!important;min-height:0!important;color:#3f5a1f;font-weight:600;text-decoration:none}
:is(#main,body) .acc2 .deco{display:block;width:100%;height:130px;object-fit:cover;object-position:50% 15%;margin:10px 0 0}
:is(#main,body) .acc2 .e911s{margin:6px 0 0;padding-left:16px;font-size:12.5px;color:var(--mut)}
:is(#main,body) .acc2 .made{margin:18px 0 4px;text-align:center;font-size:13px;color:var(--mut)}
:is(#main,body) .acc2 .made a{margin:0!important;min-height:0!important;display:inline;font:800 14px/1 Nunito,Figtree,sans-serif;letter-spacing:-.02em;color:var(--ink);text-decoration:none}
:is(#main,body) .acc2 .made a span{color:#b7a48d}
:is(#main,body) .acc2 .mts .mt{display:grid;grid-template-columns:48px 1fr;grid-template-rows:auto auto;column-gap:10px;align-items:center;text-align:left;padding:12px 14px;border-radius:20px}
:is(#main,body) .acc2 .mts .mt img{grid-row:1/3;justify-self:center;width:auto;max-width:48px;height:52px;margin:0}
:is(#main,body) .acc2 .mts .mt b{align-self:end;font-size:17px}
:is(#main,body) .acc2 .mts .mt span{align-self:start;font-size:14px;margin-top:1px}
:is(#main,body) .acc2 .mts.n1 .mt{grid-template-columns:56px 1fr;padding:12px 16px}
:is(#main,body) .acc2 .mts.n1 .mt img{height:58px;max-width:56px}
:is(#main,body) .acc2 .welcome.w-min{font-size:24px!important}
:is(#main,body) .acc2 .algnone{display:flex;align-items:center;gap:8px;margin:10px 4px 0;font-size:14px;color:var(--soft)}
:is(#main,body) .acc2 .algnone svg{width:18px;height:18px;color:#5f7330}
:is(#main,body) .acc2 .deco{width:64%!important;height:auto!important;object-fit:contain!important;margin:12px 0 -2px 0!important;border-radius:0;-webkit-mask-image:linear-gradient(to right,#000 55%,transparent 97%),linear-gradient(to top,transparent 0,#000 18%);-webkit-mask-composite:source-in;mask-image:linear-gradient(to right,#000 55%,transparent 97%),linear-gradient(to top,transparent 0,#000 18%);mask-composite:intersect}
:is(#main,body) .acc2 .solo{position:relative;margin-top:8px;padding:0 2px}
:is(#main,body) .acc2 .solo .col{text-align:left;padding:0}
:is(#main,body) .acc2 .solo .col small{font-size:13px}
:is(#main,body) .acc2 .solo .col b{font-size:20px}
:is(#main,body) .acc2 .welcome .sig{display:block;text-align:left;margin-top:6px;font:500 15px/1.3 Figtree,system-ui,sans-serif;color:var(--soft)}
:is(#main,body) .acc2 .cd2.is-comf .cd-p{padding-right:72px;min-height:40px}
:is(#main,body) .acc2 .mts .mt span{line-height:1.35}
:is(#main,body) .acc2 .acc-art{top:10px!important;right:14px!important;bottom:auto!important;width:50px!important;height:auto}
:is(#main,body) .acc2 .cd2.is-feed:has(.acc-art) .ln2 p,:is(#main,body) .acc2 .cd2.is-comf .cd-p{padding-right:0!important;min-height:0!important}
/* Dec 2: one section style */
:is(#main,body) .acc2 .sx{margin-top:10px;padding:12px 14px 6px;border-radius:18px;background:var(--sx)}
:is(#main,body) .acc2 .sx.is-feed{--sx:#fbe7e4;--sxi:#b4534a}
:is(#main,body) .acc2 .sx.is-sleep{--sx:#ece8fb;--sxi:#5b4bb0}
:is(#main,body) .acc2 .sx.is-comf{--sx:#fdf3e3;--sxi:#9a6a12}
:is(#main,body) .acc2 .sx.is-day{--sx:#fbf6e6;--sxi:#8a6d14}
:is(#main,body) .acc2 .sx.is-call{--sx:#f3f3e4;--sxi:#4b5d22}
:is(#main,body) .acc2 .sx header{display:flex;align-items:center;gap:12px;margin-bottom:4px}
:is(#main,body) .acc2 .sx header img{width:40px;height:40px;border-radius:12px;object-fit:cover;flex:none;mix-blend-mode:multiply}
:is(#main,body) .acc2 .sx header b{font-size:17px;font-weight:750;color:var(--ink)}
:is(#main,body) .acc2 .sx-r{display:grid;grid-template-columns:96px 1fr;gap:10px;align-items:baseline;padding:8px 0;border-top:1px solid rgba(40,30,60,.07)}
:is(#main,body) .acc2 .sx-r:first-child{border-top:0}
:is(#main,body) .acc2 .sx-r small{font-size:13.5px;color:var(--mut)}
:is(#main,body) .acc2 .sx-r span{font-size:15.5px;color:var(--ink);min-width:0}
:is(#main,body) .acc2 .sx-r.is-one{grid-template-columns:1fr}
:is(#main,body) .acc2 .sx-r.is-time em{font-style:normal;font-size:13.5px;font-weight:700;color:var(--sxi)}
:is(#main,body) .acc2 .sx-r.is-ct{grid-template-columns:1fr auto}
:is(#main,body) .acc2 .sx-r.is-ct a{font-weight:700;color:var(--sxi);text-decoration:none;white-space:nowrap}
:is(#main,body) .acc2 .algnone{margin:10px 0 0!important;padding:11px 14px;border-radius:16px;background:#f3f3e4;font-size:14.5px!important}
:is(#main,body) .acc2 .deco{display:block;width:70%!important;margin:14px auto -2px!important;-webkit-mask-image:radial-gradient(ellipse 70% 75% at 50% 50%,#000 55%,transparent 100%)!important;mask-image:radial-gradient(ellipse 70% 75% at 50% 50%,#000 55%,transparent 100%)!important}
/* Dec 2: Yarden's mockup tiles */
:is(#main,body) .acc2 .welcome.w-min{font-size:22px!important;font-weight:750!important;line-height:1.25!important;margin:16px 2px 4px!important}
:is(#main,body) .acc2 .tx{display:flex;gap:14px;align-items:flex-start;margin-top:10px;padding:14px 16px;border-radius:18px;background:var(--tb)}
:is(#main,body) .acc2 .tx-ic{flex:none;width:30px;display:grid;place-items:center;color:var(--ti);margin-top:1px}
:is(#main,body) .acc2 .tx-ic svg{width:28px;height:28px}
:is(#main,body) .acc2 .tx b{display:block;font-size:17px;font-weight:750;color:var(--ink);margin-bottom:2px}
:is(#main,body) .acc2 .tx p{margin:2px 0 0;font-size:15px;line-height:1.4;color:var(--soft)}
:is(#main,body) .acc2 .tx p em{font-style:normal;font-weight:700;color:var(--ti)}
:is(#main,body) .acc2 .tx a{color:var(--ti);font-weight:700;text-decoration:none;white-space:nowrap}
:is(#main,body) .acc2 .tx.is-feed{--tb:#fcf2e4;--ti:#a8761c}
:is(#main,body) .acc2 .tx.is-sleep{--tb:#efebfc;--ti:#5d50b8}
:is(#main,body) .acc2 .tx.is-comf{--tb:#fdecee;--ti:#c2566c}
:is(#main,body) .acc2 .tx.is-day{--tb:#fbf6e6;--ti:#8a6d14}
:is(#main,body) .acc2 .tx.is-call{--tb:#f1f4e4;--ti:#4b6a22}
:is(#main,body) .acc2 .tx.is-alg0{--tb:#f1f4e4;--ti:#4b6a22}
:is(#main,body) .acc2 .safe.safe2{display:block;padding:0;overflow:hidden;margin-top:10px;background:#ece8fb}
:is(#main,body) .acc2 .safe2 .safe-t{display:flex;gap:14px;align-items:flex-start;padding:14px 16px 0}
:is(#main,body) .acc2 .safe2 .safe-t svg{width:28px;height:28px;color:#5d50b8}
:is(#main,body) .acc2 .safe2 .safe-bun{display:block;width:100%;height:150px;object-fit:cover;object-position:50% 40%;margin-top:6px;-webkit-mask-image:linear-gradient(to bottom,transparent,#000 30%);mask-image:linear-gradient(to bottom,transparent,#000 30%)}
/* Dec 2: adaptive design system (Yarden's mockup) */
:is(#main,body) .acc2.cc3{background:#fbf8f4;border-radius:28px;overflow:hidden;padding:0 14px 16px;box-shadow:0 1px 3px rgba(60,40,30,.06),0 0 0 1px rgba(60,40,30,.04)}
:is(#main,body) .acc2.cc3 .hero{margin:0 -14px;border-radius:0;min-height:150px}
:is(#main,body) .acc2.cc3 .hero-copy{padding:18px 0 18px 22px}
:is(#main,body) .acc2.cc3 .acc-h1{font-size:36px}
:is(#main,body) .acc2 .cc3-thanks{margin:16px 0 12px;text-align:center;font-size:17.5px;font-weight:750;font-style:italic;color:var(--ink)}
:is(#main,body) .acc2 .cc3-sig{margin:-8px 0 12px;text-align:center;font-size:13.5px;color:var(--mut)}
:is(#main,body) .acc2 .cc3-call{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:18px;background:#fff;box-shadow:0 1px 3px rgba(60,40,30,.07);text-decoration:none;color:var(--ink)}
:is(#main,body) .acc2 .cc3-callic{flex:none;width:44px;height:44px;border-radius:12px;background:#a7a86a;color:#fff;display:grid;place-items:center;margin-right:2px}
:is(#main,body) .acc2 .cc3-callic svg{width:24px;height:24px;fill:#fff;stroke:#fff}
:is(#main,body) .acc2 .cc3-callt{display:flex;flex-direction:column;padding-left:14px;border-left:1px solid #ece6dd;min-width:0}
:is(#main,body) .acc2 .cc3-callt b{font-size:15px;font-weight:750}
:is(#main,body) .acc2 .cc3-callt em{font-style:normal;font-size:19px;color:var(--ink);margin-top:1px}
:is(#main,body) .acc2 .cc3-callt small{font-size:13px;color:var(--mut);margin-top:2px}
:is(#main,body) .acc2 .cc3-911{margin:0 4px;font-size:13px;color:var(--mut)}
:is(#main,body) .acc2 .cc3-alg{display:flex;align-items:center;gap:14px;margin-top:10px;padding:12px 16px;border-radius:18px;background:#fde4e4}
:is(#main,body) .acc2 .cc3-algic{flex:none;color:#c0302f;padding-right:14px;border-right:1px solid #f2c4c4}
:is(#main,body) .acc2 .cc3-algic svg{width:30px;height:30px}
:is(#main,body) .acc2 .cc3-alg b{display:block;font-size:17px;font-weight:800;color:#b3261e}
:is(#main,body) .acc2 .cc3-alg small{display:block;font-size:13.5px;color:var(--soft);margin-top:1px}
:is(#main,body) .acc2 .cc3-alg0{margin:12px 0 0;padding:11px 16px;border-radius:999px;background:#f3eee6;font-size:15px;color:var(--ink)}
:is(#main,body) .acc2 .cc3-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
:is(#main,body) .acc2 .cc3-tiles.one{grid-template-columns:1fr}
:is(#main,body) .acc2 .cc3-tile{position:relative;min-height:190px;padding:14px 16px;border-radius:20px;background:var(--c3);overflow:hidden}
:is(#main,body) .acc2 .cc3-tile small,:is(#main,body) .acc2 .cc3-eb{display:block;font-size:12.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--c3i)}
:is(#main,body) .acc2 .cc3-tile b{display:block;margin-top:2px;font-size:24px;font-weight:800;line-height:1.15;color:var(--ink)}
:is(#main,body) .acc2 .cc3-tile .cc3-art{position:absolute;right:20px;bottom:14px}
:is(#main,body) .acc2 .cc3-tile .cc3-art img{height:96px;width:auto;display:block}
:is(#main,body) .acc2 .cc3-dash{position:absolute;width:24px;height:22px;right:-16px;top:-8px}
:is(#main,body) .acc2 .is-feed{--c3:#fbe6e3;--c3i:#c0504a}
:is(#main,body) .acc2 .is-sleep{--c3:#ede8fb;--c3i:#7349c9}
:is(#main,body) .acc2 .cc3-blk{margin-top:12px;padding:12px 16px 6px;border-radius:20px;background:var(--c3)}
:is(#main,body) .acc2 .cc3-top{display:flex;align-items:center;padding:4px 0 10px;border-bottom:1px solid rgba(60,40,60,.08)}
:is(#main,body) .acc2 .cc3-top .cc3-art{position:relative;flex:none;width:56px;margin-right:6px}
:is(#main,body) .acc2 .cc3-top .cc3-art img{height:56px;width:auto;display:block;margin:0 auto}
:is(#main,body) .acc2 .cc3-top .cc3-dash{width:18px;height:16px;right:-4px;top:-6px}
:is(#main,body) .acc2 .cc3-st{flex:1;min-width:0;padding:0 12px;border-left:1px solid rgba(60,40,60,.1)}
:is(#main,body) .acc2 .cc3-st b{display:block;font-size:20px;font-weight:800;line-height:1.15;color:var(--ink)}
:is(#main,body) .acc2 .cc3-st span{display:block;font-size:13px;color:var(--soft)}
:is(#main,body) .acc2 .cc3-rows div{display:grid;grid-template-columns:104px 1fr;gap:8px;padding:7px 0;border-top:1px solid rgba(60,40,60,.07);font-size:14.5px}
:is(#main,body) .acc2 .cc3-rows div:first-child{border-top:0}
:is(#main,body) .acc2 .cc3-rows b{font-weight:700;color:var(--ink)}
:is(#main,body) .acc2 .cc3-rows span{color:var(--soft)}
:is(#main,body) .acc2 .cc3-card{margin-top:12px;padding:12px 16px;border-radius:18px;background:#fff;box-shadow:0 1px 3px rgba(60,40,30,.06)}
:is(#main,body) .acc2 .cc3-card svg{width:24px;height:24px;color:#8b8a4e}
:is(#main,body) .acc2 .cc3-day header{display:flex;align-items:center;gap:10px;margin-bottom:4px}
:is(#main,body) .acc2 .cc3-card header b,:is(#main,body) .acc2 .cc3-mini div>b{font-size:13px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--ink)}
:is(#main,body) .acc2 .cc3-dr{display:grid;grid-template-columns:100px 1fr;gap:8px;padding:7px 0;border-top:1px solid #f0ebe3;font-size:15px}
:is(#main,body) .acc2 .cc3-dr:nth-of-type(1){border-top:0}
:is(#main,body) .acc2 .cc3-dr b{font-weight:750}
:is(#main,body) .acc2 .cc3-mini{display:flex;gap:16px;align-items:center}
:is(#main,body) .acc2 .cc3-mini svg{flex:none;width:28px;height:28px}
:is(#main,body) .acc2 .cc3-mini p{margin:2px 0 0;font-size:15px;color:var(--soft)}
:is(#main,body) .acc2 .cc3-mini a{color:var(--soft);text-decoration:none}
:is(#main,body) .acc2 .cc3-safe{display:flex;gap:14px;align-items:center;margin-top:12px;padding:14px 16px;border-radius:18px;background:#efeafb}
:is(#main,body) .acc2 .cc3-safe svg{flex:none;width:30px;height:30px;color:#7a62c2;padding-right:14px;border-right:1px solid #ddd4f4;box-sizing:content-box}
:is(#main,body) .acc2 .cc3-safe b{display:block;font-size:16.5px;font-weight:800;color:var(--ink)}
:is(#main,body) .acc2 .cc3-safe p{margin:2px 0 0;font-size:14px;line-height:1.4;color:var(--soft)}
:is(#main,body) .acc2.cc3 .made{margin-top:16px;text-align:center}
:is(#main,body) .acc2 .cc3-st i.nw{font-style:normal;white-space:nowrap}
</style>`;
