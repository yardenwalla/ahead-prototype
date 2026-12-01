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
  let h = `<header class="hero">${leaves}<div class="hero-copy"><p class="hello">${n}’s care card</p><h1 class="acc-h1">${n}</h1>${age ? `<p class="age">${age}</p>` : ''}${d.d ? `<p class="upd">Updated ${esc(d.d)}</p>` : ''}</div><img class="hero-art" src="assets/childcare/care-card-hands.jpg" alt=""></header>`;

  // Dec 1 (Yarden's Less info / More info mockup): a warm note first, then only what the family filled in. Nothing is
  // filled in for them, so a card with little in it is short, not padded with typical-for-the-age guesses.
  h += `<p class="welcome">Thanks for helping care for ${n}! Here’s what’s helpful to know.</p>`;
  const ppl = [];
  if (d.par && (d.par[0] || d.par[1])) ppl.push([d.par[0] || 'Parent', d.par[1], 'Parent']);
  (d.c || []).filter(c => c[0] || c[1]).forEach(([nm, ph]) => ppl.push([nm || 'Backup', ph, 'Backup']));
  if (d.doc && (d.doc[0] || d.doc[1])) ppl.push([d.doc[0] ? `Dr. ${String(d.doc[0]).replace(/^Dr\.?\s*/i, '')}` : 'Pediatrician', d.doc[1], 'Pediatrician']);
  const box = (big, sub, top) => `<div class="bx">${top ? `<small>${top}</small>` : ''}<b>${big}</b>${sub ? `<span>${sub}</span>` : ''}</div>`;
  const rows = xs => { xs = xs.filter(x => x && x[1]); return xs.length ? `<dl class="rows">${xs.map(([l, v, k]) => `<div><dt>${k ? svg(k) : ''}<span>${l}</span></dt><dd>${v}</dd></div>`).join('')}</dl>` : ''; };
  const card = (c, k, t, bx, rw) => (bx.length || rw) ? `<section class="cd is-${c}"><header>${svg(k)}<b>${t}</b></header>${bx.length ? `<div class="bxs${bx.length === 1 ? ' one' : bx.length === 3 ? ' three' : ''}">${bx.join('')}</div>` : ''}${rw}</section>` : '';

  // Allergies and medicines: one row, red only when there's something to know.
  if (d.allergy) { const none = /^none/i.test(d.allergy);
    h += `<section class="alg${none ? ' is-none' : ''}">${none ? svg('shield') : '<span class="al-ic">!</span>'}<div><small>Allergies and medicines</small><b>${esc(d.allergy)}</b>${none ? '' : `<span>Check with us before giving ${O} anything new.</span>`}</div></section>`; }

  // Feeding: milk and solids side by side, then what they like.
  const nursing = d.milk === 'Breast milk' && !d.oz, hrs = d.often && /hour/.test(d.often) ? esc(d.often.replace(/^Every /, '')) : '';
  const SOL = { 'A few foods': 'Mashed and soft pieces', 'Most foods': 'Finger foods, cut small' }, sol = SOL[d.solids] || d.solids;
  { const bx = [];
    if (d.milk || d.often || d.oz) { const kind = nursing ? 'Nursing' : d.milk === 'Both' ? 'Breast milk and formula' : d.milk ? esc(d.milk) : 'Milk';
      const amt = [hrs ? `Every ${hrs}` : d.often ? esc(cap(d.often.toLowerCase())) : '', d.oz ? `${esc(d.oz)} a bottle` : ''].filter(Boolean).join(' · ');
      bx.push(box(kind, amt, 'Milk')); }
    if (sol) bx.push(box(sol === 'Not yet' ? 'Not yet' : esc(cap(sol.toLowerCase())), sol !== 'Not yet' ? `Only foods ${S === 'they' ? 'they’ve' : esc(S) + '’s'} had before` : '', 'Solids'));
    h += card('feed', d.milk === 'Breast milk' ? 'nurse' : 'bottle', 'Feeding', bx, rows([['Likes', sol && sol !== 'Not yet' && d.likes && esc(cap(d.likes)), 'heart']])); }

  // Sleep: naps, bedtime and what they sleep in, as up to three cells.
  { const bx = [];
    if (d.naps) bx.push(box(`${esc(d.naps)} nap${d.naps === '1' ? '' : 's'}`, (d.times || []).length ? d.times.map(t => esc(nb(t))).join(', ') : 'a day', 'Naps'));
    if (d.bed) bx.push(box(esc(nb(d.bed)), '', 'Bedtime'));
    if ((d.dress || []).length) bx.push(box(esc(d.dress[0]), d.dress.length > 1 ? esc(d.dress.slice(1).join(', ')) : '', 'Sleeps in'));
    h += card('sleep', 'moon', 'Sleep', bx, rows([['Settles with', (d.asleep || []).length && esc(cap(d.asleep.join(' and ').toLowerCase())), 'bed']])); }

  const big = t => { const m = String(t || '').match(/^(\d+)(?::(\d+))?\s*(am|pm)$/); return m ? `${m[1]}:${m[2] || '00'} ${m[3].toUpperCase()}` : esc(t || ''); };
  if ((d.day || []).length) h += `<section class="day"><header>${svg('clock')}<b>Daily routine</b></header>${d.day.map(([t, w]) => `<div class="day-r"><em>${big(t)}</em><span>${esc(w || '')}</span></div>`).join('')}</section>`;

  // Comforts, then who to call (Dec 1 mockup order).
  { const cf = [...(d.calm || []), d.other].filter(Boolean);
    if (cf.length) h += `<section class="cd is-calm"><header>${svg('heart')}<b>Comforts</b></header><div class="pills">${cf.map(x => `<span>${esc(cap(String(x)))}</span>`).join('')}</div></section>`; }
  if (ppl.length) h += `<section class="cd is-call"><header>${svg('phone')}<b>Contacts</b></header>${ppl.map(([nm, ph, role]) => `<div class="cr"><div class="cr-who"><small>${esc(role)}</small><b>${esc(nm)}</b></div>${ph ? `<a class="cr-ph" href="tel:${tel(ph)}">${svg('phone')}${esc(ph)}</a>` : ''}</div>`).join('')}</section>`;

  // Safe sleep, every time: short, the two things a caregiver must not miss.
  h += `<section class="safe">${svg('moon')}<div><small>Safe sleep, every time</small><p>On ${esc(P)} back, in a ${nbn ? 'crib or bassinet' : 'crib'} with nothing else in it. No blankets, pillows or bumpers.</p></div></section>`;
  if (ppl.some(x => x[1])) h += `<p class="e911"><span>In an emergency, call 911.</span></p>`;
  if (!inApp) h += `<p class="thanks">${n} is lucky to have you.</p>`;
  if (!inApp) h += `<section class="ahead"><div class="brand">ahead<span>.</span></div><p>${n}’s family made this card with Ahead, a calm guide to a baby’s first year. Expecting, or know someone who is?</p><a href="https://yardenwalla.github.io/ahead-prototype/">Try Ahead, it’s free</a></section>`;
  return `<div class="acc2">${h}</div>` + window.aheadCareCard.css;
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
</style>`;
