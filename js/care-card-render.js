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
  let h = `<header class="hero"><div class="hero-copy"><p class="hello">${n}’s care card</p><h1 class="acc-h1">${n}</h1>${age ? `<p class="age">${age}</p>` : ''}</div>${d.m != null ? `<img class="hero-art" src="assets/home/babies/baby-${d.m}.webp" alt="">` : ''}</header>`;

  if (d.allergy && !/^none/i.test(d.allergy)) h += `<section class="alert"><span class="al-ic">!</span><div><b>Allergies: ${esc(d.allergy)}</b><span>Check with us before giving ${O} any new food or medicine.</span></div></section>`;

  const stat = (big, small) => `<div class="stat"><b>${big}</b><small>${small}</small></div>`;
  const line = (k, t) => `<div class="ln"><span>${svg(k)}</span><p>${t}</p></div>`;
  const nursing = d.milk === 'Breast milk' && !d.oz;
  const tiles = [];
  // Feeding
  { const st = [], ln = [];
    const often = d.often ? esc(d.often.replace(/^Every /, '')) : '';
    if (nursing) st.push(`<div class="stat wide"><b>${often && /hour/.test(often) ? `Nurses every ${often}` : d.often ? `Nurses ${esc(d.often.toLowerCase())}` : nbn ? 'Nurses on cue' : 'Nurses'}</b>${nbn && !d.often ? '<small>Often every 2–3 hours, 8–12 times a day</small>' : ''}</div>`);
    else { if (d.often) st.push(/hour/.test(d.often) ? stat(often.replace(' hours', ' hrs'), 'between feeds') : stat(esc(d.often), 'feeds')); if (d.oz) st.push(stat(esc(d.oz), 'per bottle')); }
    if (d.milk && !nursing) ln.push(line('bottle', d.milk === 'Both' ? 'Breast milk and formula' : esc(d.milk)));
    if (d.solids && d.m >= 4) ln.push(line('bowl', d.solids === 'Not yet' ? 'No solids yet' : `Solids: ${esc(d.solids.toLowerCase())}`));
    if (st.length || ln.length) tiles.push(['feed', d.milk === 'Breast milk' ? 'nurse' : 'bottle', 'Feeding', st, ln]); }
  // Sleep
  { const st = [], ln = [], napN = d.naps === '4 or more' ? 4 : Number(d.naps) || 0;
    if (napN) st.push(stat(`${esc(d.naps)} nap${d.naps === '1' ? '' : 's'}`, 'a day'));
    else if (nbn) st.push(`<div class="stat wide"><b>Short naps</b><small>throughout the day</small></div>`);
    if ((d.dress || []).length) st.push(stat(esc(d.dress[0]), 'for sleep'));
    if ((d.asleep || []).length) ln.push(line('bed', `Falls asleep with ${esc(d.asleep.join(' and ').toLowerCase())}`));
    if (!(d.day || []).length && ((d.times || []).length || d.bed)) ln.push(line('clock', [(d.times || []).length && `Naps at ${d.times.map(esc).join(', ')}`, d.bed && `bedtime ${esc(d.bed)}`].filter(Boolean).join(', ').replace(/^./, c => c.toUpperCase())));
    if (nbn) ln.push(line('bed', 'Often wakes to eat. That’s normal.'));
    if (st.length || ln.length) tiles.push(['sleep', 'moon', 'Sleep', st, ln]); }
  if (tiles.length) h += `<div class="tiles${tiles.length === 1 ? ' one' : ''}">${tiles.map(([c, k, t, st, ln]) => `<div class="tile is-${c}"><header>${svg(k)}<b>${t}</b></header>${st.length ? `<div class="stats">${st.join('')}</div>` : ''}${ln.join('')}</div>`).join('')}</div>`;

  // The routine, only when the parent added one.
  const big = t => { const m = String(t || '').match(/^(\d+)(?::(\d+))?\s*(am|pm)$/); return m ? `${m[1]}:${m[2] || '00'} ${m[3].toUpperCase()}` : esc(t || ''); };
  if ((d.day || []).length) h += `<section class="day"><header>${svg('clock')}<b>Daily routine</b></header>${d.day.map(([t, w]) => `<div class="day-r"><em>${big(t)}</em><span>${esc(w || '')}</span></div>`).join('')}</section>`;

  // What comforts them: one row.
  if ((d.calm || []).length || d.other) h += `<div class="one-row is-care">${svg('heart')}<b>What comforts ${esc(O)}</b><span>${esc(cap([(d.calm || []).join(', ').toLowerCase(), d.other].filter(Boolean).join('. ')))}</span></div>`;

  // Contacts: each number is a call button, with who it is.
  const ppl = [];
  if (d.par && (d.par[0] || d.par[1])) ppl.push([d.par[0] || 'Parent', d.par[1]]);
  (d.c || []).filter(c => c[0] || c[1]).forEach(([nm, ph]) => ppl.push([nm || 'Backup', ph]));
  if (d.doc && (d.doc[0] || d.doc[1])) ppl.push([d.doc[0] ? `Dr. ${String(d.doc[0]).replace(/^Dr\.?\s*/i, '')}` : 'Pediatrician', d.doc[1]]);
  const noneKnown = d.allergy && /^none/i.test(d.allergy);
  if (ppl.length || noneKnown) h += `<div class="contacts"><header>${svg('steth')}<b>Contacts${noneKnown ? ' &amp; health' : ''}</b></header><div class="calls">${ppl.map(([nm, ph]) => ph ? `<a class="call" href="tel:${tel(ph)}"><span>${svg('phone')}</span><i>${esc(nm)}</i>${esc(ph)}</a>` : `<i class="nm">${esc(nm)}</i>`).join('')}</div>${noneKnown ? `<p class="algy">Allergies: <b>none known</b></p>` : ''}</div>${ppl.some(x => x[1]) ? '<p class="note">In an emergency, call 911 first.</p>' : ''}`;

  // Safe sleep, every time. (Not "Always included": that's how the app talks to the parent, not to a caregiver.)
  h += `<section class="safe">${svg('moon')}<div><small>Safe sleep, every time</small><p>On ${esc(P)} back, in a ${nbn ? 'crib or bassinet' : 'crib'} with nothing else in it, even for naps. No blankets, pillows or bumpers.</p><span>Car seats, swings and couches aren’t for sleep.</span></div></section>`;
  if (!inApp) h += `<p class="thanks">Thank you for helping. ${n} is lucky to have you.</p>`;
  if (!inApp) h += `<section class="ahead"><div class="brand">ahead<span>.</span></div><p>${n}’s family made this card with Ahead, a calm guide to a baby’s first year. Expecting, or know someone who is?</p><a href="https://yardenwalla.github.io/ahead-prototype/">Try Ahead, it’s free</a></section>`;
  return `<div class="acc2">${h}</div>` + window.aheadCareCard.css;
};
window.aheadCareCard.css = `<style>
.acc2{--ink:#2b2733;--soft:#4f4a55;--mut:#7a7480;color:var(--ink);font-family:Figtree,system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.4}
.acc2 svg{width:24px;height:24px;flex:none}
.acc2 .hero{position:relative;display:flex;min-height:120px;border-radius:22px;background:linear-gradient(120deg,#fdeee2,#fdf3e6 55%,#fbeede);overflow:hidden}
.acc2 .hero-copy{position:relative;z-index:1;flex:1;padding:18px 0 18px 20px}
.acc2 .hello{margin:0;font-size:11.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#7d6514}
.acc2 .acc-h1{margin:3px 0 1px;font:800 34px/1.05 Nunito,Figtree,sans-serif;letter-spacing:-.02em;color:var(--ink)}
.acc2 .age{margin:0;font-size:16px;color:var(--soft)}
.acc2 .hero-art{position:absolute;right:-4px;bottom:-8px;height:132%;max-width:52%;object-fit:contain;object-position:bottom right}
.acc2 .alert{display:flex;gap:12px;align-items:center;margin-top:10px;padding:14px 16px;border-radius:18px;background:#fbe4ec}
.acc2 .alert .al-ic{display:grid!important;place-items:center;color:#fff!important;font-size:17px!important;line-height:1!important;font-weight:800}
.acc2 .al-ic{flex:none;width:30px;height:30px;border-radius:50%;background:#9b4766;color:#fff;display:grid;place-items:center;font-weight:800;font-size:17px}
.acc2 .alert b{display:block;font-size:16px;color:#7d2f4e}
.acc2 .alert span{display:block;font-size:14px;color:var(--soft)}
.acc2 .tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.acc2 .tiles.one{grid-template-columns:1fr}
.acc2 .tile{padding:14px;border-radius:20px;background:var(--t);min-width:0;display:flex;flex-direction:column;gap:10px}
.acc2 .tile.is-feed{--t:#fde9df;--ti:#c26a3c}
.acc2 .tile.is-sleep{--t:#eeebfc;--ti:#6a5cc0}
.acc2 .tile header{display:flex;align-items:center;gap:8px;color:var(--ti)}
.acc2 .tile header b{font-size:17px;color:var(--ink)}
.acc2 .stats{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.acc2 .stat{min-width:0}
.acc2 .stat.wide{grid-column:1/-1}
.acc2 .stat b{display:block;font-size:16px;font-weight:700;line-height:1.2}
.acc2 .stat small{display:block;font-size:12.5px;color:var(--mut);margin-top:1px}
.acc2 .ln{display:flex;gap:8px;align-items:flex-start;color:var(--ti)}
.acc2 .ln svg{width:18px;height:18px;margin-top:1px}
.acc2 .ln p{margin:0;font-size:13.5px;line-height:1.35;color:var(--soft)}
.acc2 .day{margin-top:10px;padding:14px 16px 8px;border-radius:20px;background:#fffbf1;border:1px solid #f3e9d2;color:#8a6c14}
.acc2 .day header{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.acc2 .day header b{font-size:17px;color:var(--ink)}
.acc2 .day-r{display:flex;align-items:center;gap:14px;padding:5px 0;border-top:1px solid #f4ecd9}
.acc2 .day-r:first-of-type{border-top:0}
.acc2 .day-r em{flex:none;min-width:78px;text-align:center;font-style:normal;font-size:13.5px;font-weight:600;padding:3px 10px;border-radius:999px;background:#fcefc4;color:#6e5810}
.acc2 .day-r span{font-size:15px;line-height:1.3;color:var(--ink)}
.acc2 .one-row{display:flex;align-items:center;gap:12px;margin-top:10px;padding:12px 16px;border-radius:18px;background:var(--t);color:var(--ti)}
.acc2 .one-row.is-care{--t:#fffbf1;--ti:#8a6c14;border:1px solid #f3e9d2}
.acc2 .one-row.is-care b{font-size:15px;color:var(--ink);flex:none}
.acc2 .one-row.is-care span{flex:1;text-align:right;font-size:14px;color:var(--soft)}
.acc2 .one-row.is-call{--t:#eef6ef;--ti:#356651;align-items:center}
.acc2 .contacts{margin-top:10px;padding:14px 16px;border-radius:18px;background:#eef6ef;color:#356651}
.acc2 .contacts header{display:flex;align-items:center;gap:10px}
.acc2 .contacts header b{font-size:15px;color:var(--ink)}
.acc2 .calls{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.acc2 .contacts .algy{margin:10px 0 0;font-size:14px;color:var(--soft)}
.acc2 .contacts .algy b{color:var(--ink);font-weight:600}
.acc2 .call{white-space:nowrap;min-height:0!important;margin:0!important;line-height:1.2}
.acc2 .contacts .algy{border:0!important;padding:0!important}
.acc2 .cwho{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.acc2 .cwho b{font-size:15px;color:var(--ink)}
.acc2 .call{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 6px;border-radius:999px;background:#fff;color:var(--ink);text-decoration:none;font-size:15px;font-weight:700}
.acc2 .call span{width:26px;height:26px;border-radius:50%;background:#356651;color:#fff;display:grid;place-items:center}
.acc2 .call span svg{width:15px;height:15px}
.acc2 .call i{font-style:normal;font-weight:500;color:var(--soft)}
.acc2 .nm{font-style:normal;font-size:14.5px;color:var(--soft)}
.acc2 .algy{flex:none;font-size:15px;font-weight:600;color:var(--ink);text-align:left;padding-left:12px;border-left:1px solid rgba(53,102,81,.18)}
.acc2 .algy small{display:block;font-size:12.5px;font-weight:500;color:var(--mut)}
.acc2 .note{margin:8px 6px 0!important;padding:0!important;background:none!important;border:0!important;color:var(--mut);font-size:13px}
.acc2 .safe{display:flex;gap:12px;align-items:flex-start;margin-top:10px;padding:14px 16px;border-radius:18px;background:#eeebfc;color:#6a5cc0}
.acc2 .safe small{display:block;font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#5b4fa8}
.acc2 .safe p{margin:3px 0 0;font-size:14.5px;line-height:1.4;color:var(--ink)}
.acc2 .safe span{display:block;margin-top:4px;font-size:13.5px;color:var(--soft)}
.acc2 .thanks{text-align:center;margin:20px 8px 0;color:var(--mut);font-size:15px}
.acc2 .ahead{margin-top:16px;padding:18px;border-radius:20px;background:#fffdf9;border:1px solid #ece5da}
.acc2 .brand{font:800 20px/1 Nunito,Figtree,sans-serif;letter-spacing:-.02em}
.acc2 .brand span{color:#b7a48d}
.acc2 .ahead p{margin:8px 0 14px;font-size:15px;line-height:1.45;color:var(--soft)}
.acc2 .ahead a{display:inline-block;padding:11px 18px;border-radius:14px;background:#6b5a0e;color:#fff;text-decoration:none;font-weight:700}
</style>`;
