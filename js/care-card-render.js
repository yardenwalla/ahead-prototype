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
  let h = `<header class="hero"><div class="hero-copy"><p class="hello">${n}’s care card</p><h1 class="acc-h1">${n}</h1>${age ? `<p class="age">${age}</p>` : ''}${d.d ? `<p class="upd">Updated ${esc(d.d)}</p>` : ''}</div><img class="hero-art" src="assets/childcare/care-card-hands.jpg" alt=""></header>`;

  if (d.allergy && !/^none/i.test(d.allergy)) h += `<section class="alert"><span class="al-ic">!</span><div><b>Allergies: ${esc(d.allergy)}</b><span>Check with us before giving ${O} anything new.</span></div></section>`;

  // Nov 30 (Yarden's mockup, matched closely): each tile has its icon and title on one line, the key facts in soft
  // boxes, then short lines with small icons.
  const box = (top, big, sub, wide, icon) => `<div class="box${wide ? ' wide' : ''}">${icon ? `<span class="bx-ic">${svg(icon)}</span>` : ''}${top ? `<small>${top}</small>` : ''}<b>${big}</b>${sub ? `<i>${sub}</i>` : ''}</div>`;
  const line = (k, t) => `<div class="ln">${svg(k)}<p>${t}</p></div>`;
  const nursing = d.milk === 'Breast milk' && !d.oz, tiles = [];
  { const bx = [], ln = [], hrs = d.often && /hour/.test(d.often) ? esc(d.often.replace(/^Every /, '')) : '';
    if (nursing) { if (hrs) bx.push(box('Nurses every', hrs, '', true)); else if (d.often) bx.push(box('Nurses', esc(d.often.toLowerCase()), '', true)); else if (nbn) { bx.push(box('Nurses', 'on cue', '', true)); ln.push(line('clock', 'Often every 2–3 hours (8–12 times a day)')); } }
    else { if (hrs) bx.push(box('Every', hrs, '', !d.oz)); else if (d.often) bx.push(box('', esc(d.often), '', !d.oz)); if (d.oz) bx.push(box('', esc(d.oz), 'per bottle', !d.often)); }
    if (d.milk && !nursing) ln.push(line('bottle', d.milk === 'Both' ? 'Breast milk and formula' : esc(d.milk)));
    const SOL = { 'A few foods': 'Mashed and soft pieces', 'Most foods': 'Finger foods, cut small' }, sol = SOL[d.solids] || d.solids;
    if (sol && d.m >= 4) ln.push(line('bowl', sol === 'Not yet' ? 'No solids yet' : `Solids: ${esc(sol.toLowerCase())}`));
    if (sol && sol !== 'Not yet' && d.likes) ln.push(line('heart', `Likes ${esc(d.likes)}`));
    if (sol && sol !== 'Not yet') ln.push(line('shield', `Only foods ${S === 'they' ? 'they’ve' : esc(S) + '’s'} had before`));
    if (bx.length || ln.length) tiles.push(['feed', d.milk === 'Breast milk' ? 'nurse' : 'bottle', 'Feeding', bx, ln]); }
  { const bx = [], ln = [], napN = d.naps === '4 or more' ? 4 : Number(d.naps) || 0;
    if (napN) bx.push(box('', `${esc(d.naps)} nap${d.naps === '1' ? '' : 's'}`, 'a day', false, 'bed'));
    else if (nbn) bx.push(box('', 'Short naps', 'throughout the day', !(d.dress || []).length));
    if ((d.dress || []).length) bx.push(box('', esc(d.dress[0]), '', !bx.length, 'shirt'));
    if (bx.length === 1) bx[0] = bx[0].replace('class="box"', 'class="box wide"');
    if ((d.asleep || []).length) ln.push(line('bed', `Falls asleep with ${esc(d.asleep.join(' and ').toLowerCase())}`));
    if (nbn) ln.push(line('bed', 'Often wakes to eat (this is normal)'));
    if (bx.length || ln.length) tiles.push(['sleep', 'moon', 'Sleep', bx, ln]); }
  if (tiles.length) h += `<div class="tiles${tiles.length === 1 ? ' one' : ''}">${tiles.map(([c, k, t, bx, ln]) => `<div class="tile is-${c}"><header>${svg(k)}<b>${t}</b></header>${bx.length ? `<div class="boxes">${bx.join('')}</div>` : ''}${ln.length ? `<div class="lns">${ln.join('')}</div>` : ''}</div>`).join('')}</div>`;

  const big = t => { const m = String(t || '').match(/^(\d+)(?::(\d+))?\s*(am|pm)$/); return m ? `${m[1]}:${m[2] || '00'} ${m[3].toUpperCase()}` : esc(t || ''); };
  // The day as tiles (Yarden's mockup): an icon, what happens, and when. Without a routine, the key times the parent gave.
  const DKIND = [['Bottle', 'bottle'], ['Nurs', 'nurse'], ['Feed', 'bottle'], ['Breakfast', 'bowl'], ['Lunch', 'bowl'], ['Dinner', 'bowl'], ['Meal', 'bowl'], ['Snack', 'bowl'], ['Nap', 'moon'], ['Bath', 'bath'], ['Bed', 'dusk'], ['Wake', 'sun']];
  const kindOf = w => (DKIND.find(([k]) => new RegExp('^' + k, 'i').test(w || '')) || ['', 'clock'])[1];
  let dayTiles = (d.day || []).map(([t, w]) => { const parts = String(w || '').split(/[,:(]\s*/), head = parts[0].replace(/\)$/, ''), rest = String(w || '').slice(parts[0].length).replace(/^[,:]\s*/, '').replace(/^\((.*)\)$/, '$1');
    return [kindOf(w), esc(head || w), big(t), esc(rest)]; });
  if (!dayTiles.length) dayTiles = [d.often && /hour/.test(d.often) && ['bottle', 'Feed', esc(d.often.replace(/ hours$/, ' hr')), ''], ...(d.times || []).map(t => ['moon', 'Nap', '~' + big(t), '']), d.bed && ['dusk', 'Bedtime', '~' + big(d.bed), '']].filter(Boolean);
  if (dayTiles.length) h += `<section class="day"><header>${svg('clock')}<b>Daily routine</b></header><div class="dtiles">${dayTiles.map(([k, head, t, rest]) => `<div class="dt">${svg(k)}<b>${head}</b><span>${t}</span>${rest ? `<i>${rest}</i>` : ''}</div>`).join('')}</div></section>`;

  if ((d.calm || []).length || d.other) h += `<div class="row1 is-care">${svg('heart')}<b>What comforts ${esc(O)}</b><span class="sep"></span><p>${esc(cap([(d.calm || []).join(', ').toLowerCase(), d.other].filter(Boolean).join('. ')))}.</p></div>`;

  const ppl = [];
  if (d.par && (d.par[0] || d.par[1])) ppl.push([d.par[0] || 'Parent', d.par[1]]);
  (d.c || []).filter(c => c[0] || c[1]).forEach(([nm, ph]) => ppl.push([nm || 'Backup', ph]));
  if (d.doc && (d.doc[0] || d.doc[1])) ppl.push([d.doc[0] ? `Dr. ${String(d.doc[0]).replace(/^Dr\.?\s*/i, '')}` : 'Pediatrician', d.doc[1]]);
  const calls = ppl.filter(x => x[1]).map(([nm, ph]) => `<a class="call" href="tel:${tel(ph)}" aria-label="Call ${esc(nm)}">${svg('phone')}<span>${ppl.length > 1 ? `<i>${esc(nm)}</i>` : ''}${esc(ph)}</span></a>`).join('');
  const noneKnown = d.allergy && /^none/i.test(d.allergy);
  if (calls || noneKnown) h += noneKnown
    ? `<div class="row1 is-call stack">${svg('steth')}<div class="cw"><b>Contacts &amp; health</b>${calls}</div><span class="sep"></span><div class="algy"><small>Allergies</small><b>None known</b></div></div>`
    : `<div class="row1 is-call">${svg('steth')}<b>Contacts</b><span class="sep"></span><div class="cw">${calls}</div></div>`;

  // Safe sleep, every time: short, the two things a caregiver must not miss.
  h += `<section class="safe">${svg('moon')}<div><small>Safe sleep, every time</small><p>On ${esc(P)} back, in a ${nbn ? 'crib or bassinet' : 'crib'} with nothing else in it. No blankets, pillows or bumpers.</p></div></section>`;
  if (!inApp) h += `<p class="thanks">Thank you for helping. ${n} is lucky to have you.</p>`;
  if (!inApp) h += `<section class="ahead"><div class="brand">ahead<span>.</span></div><p>${n}’s family made this card with Ahead, a calm guide to a baby’s first year. Expecting, or know someone who is?</p><a href="https://yardenwalla.github.io/ahead-prototype/">Try Ahead, it’s free</a></section>`;
  return `<div class="acc2">${h}</div>` + window.aheadCareCard.css;
};
window.aheadCareCard.css = `<style>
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
</style>`;
