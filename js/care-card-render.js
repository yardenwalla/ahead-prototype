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
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || I.clock}</svg>`;
  const ic = k => `<span class="ic">${svg(k)}</span>`;
  const row = (k, label, value, extra = '', href = '') => `<${href ? `a href="${href}"` : 'div'} class="row">${ic(k)}<span class="row-copy">${label ? `<small>${label}</small>` : ''}<b>${value}</b></span>${extra}</${href ? 'a' : 'div'}>`;
  const KIND = { Bottle: 'bottle', Nursing: 'heart', Meal: 'bowl', Snack: 'bowl', Nap: 'moon', Bath: 'bath', Bedtime: 'dusk' };
  const kindIc = w => KIND[(Object.keys(KIND).find(k => new RegExp('^' + k, 'i').test(w || '')) || '')] || 'clock';

  const age = d.m == null ? '' : d.m === 0 ? 'Newborn' : `${d.m} month${d.m === 1 ? '' : 's'}`;
  // The top card: who this is for, with the app's own picture for this month (hands and toys, never a face).
  let h = `<header class="hero"><div class="hero-copy"><p class="hello">Care card</p><h1 class="acc-h1">${n}</h1>${age ? `<p class="age">${age}</p>` : ''}${d.d ? `<span class="updated">Updated ${esc(d.d)}</span>` : ''}</div>${d.m != null ? `<img class="hero-art" src="assets/home/babies/baby-${d.m}.webp" alt="">` : ''}</header>`;

  // The basics: Feeding in Feeding's pink, Sleep in Sleep's blue, the same colors as those tabs in the app.
  const napN = d.naps === '4 or more' ? 4 : Number(d.naps) || 0, basics = [];
  const feed = [d.often, d.oz && `About ${d.oz} a bottle`, d.solids && d.solids !== 'Not yet' && `Solids: ${d.solids.toLowerCase()}`].filter(Boolean);
  if (d.milk || feed.length) basics.push(['feed', 'bottle', 'Feeding', esc(d.milk || 'Milk'), feed]);
  const sleep = [(d.times || []).length && `Naps at ${d.times.map(nb).join(' and ')}`, d.bed && `Bedtime ${nb(d.bed)}`, (d.asleep || []).length && `Falls asleep with ${d.asleep.join(' and ').toLowerCase()}`, (d.dress || []).length && `Sleeps in a ${d.dress.join(' or ').toLowerCase()}`].filter(Boolean);
  if (napN || sleep.length) basics.push(['sleep', 'moon', 'Sleep', napN ? `${esc(d.naps)} ${d.naps === '1' ? 'nap' : 'naps'} a day` : 'Sleep', sleep]);
  if (basics.length) h += `<div class="tiles${basics.length === 1 ? ' one' : ''}">${basics.map(([c, k, label, big, lines]) => `<div class="tile is-${c}">${ic(k)}<b>${label}</b><strong>${big}</strong>${lines.map(l => `<span>${esc(l)}</span>`).join('')}</div>`).join('')}</div>`;

  // The day as a timetable: a time pill, then what happens.
  if ((d.day || []).length) h += `<section class="day"><header>${ic('clock')}<b>Daily routine</b></header>${d.day.map(([t, w]) => `<div class="day-r"><em>${esc(t || '·')}</em><span>${esc(w || '')}</span></div>`).join('')}</section>`;

  // What helps, and who to call, side by side. Every phone number is a Call button.
  const helps = [(d.calm || []).length && esc(d.calm.map(cap).join(', ')), d.other && esc(d.other)].filter(Boolean);
  const people = [];
  if (d.par && (d.par[0] || d.par[1])) people.push(['You', d.par[0] || 'Parent', d.par[1]]);
  (d.c || []).filter(c => c[0] || c[1]).forEach(([nm, ph]) => people.push(['Backup', nm || 'Backup', ph]));
  if (d.doc && (d.doc[0] || d.doc[1])) people.push(['Pediatrician', d.doc[0] || 'Pediatrician', d.doc[1]]);
  const care = [];
  if (helps.length || d.allergy) care.push(`<div class="tile is-care">${ic('heart')}<b>If ${esc(they)}${they === 'they' ? '’re' : '’s'} upset</b>${helps.length ? `<strong>${helps[0]}</strong>${helps[1] ? `<span>${helps[1]}</span>` : ''}` : ''}${d.allergy ? `<span class="allergy">Allergies: ${esc(d.allergy)}</span>` : ''}</div>`);
  if (people.length) care.push(`<div class="tile is-call">${ic('phone')}<b>Who to call</b>${people.map(([who, nm, ph]) => `<div class="who"><span><small>${esc(who)}</small>${esc(nm)}</span>${ph ? `<a class="call-btn" href="tel:${tel(ph)}">Call</a>` : ''}</div>`).join('')}</div>`);
  if (care.length) h += `<div class="tiles${care.length === 1 ? ' one' : ''}">${care.join('')}</div>`;
  if (people.length) h += `<p class="note">In an emergency, call 911 first.</p>`;

  // Safe sleep, always included, in Sleep's blue.
  h += `<section class="safe">${ic('moon')}<div><small>Every sleep, every time</small><p>${esc(d.a || '')}</p><span>No blankets, pillows or bumpers. Car seats, swings and couches aren’t for sleep.</span></div></section>`;
  if (!inApp) h += `<p class="thanks">Thank you for helping. ${n} is lucky to have you.</p>`;
  if (!inApp) h += `<section class="ahead"><div class="brand">ahead<span>.</span></div><p>${n}’s family made this card with Ahead, a calm guide to a baby’s first year. Expecting, or know someone who is?</p><a href="https://yardenwalla.github.io/ahead-prototype/">Try Ahead, it’s free</a></section>`;
  return `<div class="acc2">${h}</div>` + window.aheadCareCard.css;
};
window.aheadCareCard.css = `<style>
.acc2{--y:#fcf7dd;--y2:#f8edb3;--yi:#6b5a0e;--ink:#2f2b33;--mut:#6b6670;--card:#fffdf9;--line:#ece5da;color:var(--ink);font-family:Figtree,system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.45}
.acc2 .hero{position:relative;display:flex;align-items:stretch;min-height:168px;border-radius:28px;background:var(--y);overflow:hidden}
.acc2 .hero-copy{position:relative;z-index:1;flex:1;padding:22px 0 20px 22px}
.acc2 .hello{margin:0;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--yi)}
.acc2 .acc-h1{margin:4px 0 0;font:800 38px/1.05 Nunito,Figtree,sans-serif;letter-spacing:-.02em;color:var(--ink)}
.acc2 .age{margin:4px 0 0;font-size:17px;color:#5c5361}
.acc2 .updated{display:inline-block;white-space:nowrap;margin-top:12px;padding:3px 11px;border-radius:999px;background:rgba(255,255,255,.8);font-size:12.5px;font-weight:600;color:var(--mut)}
.acc2 .hero-art{flex:none;width:48%;max-width:210px;align-self:flex-end;margin:0 -6px -10px 0;object-fit:contain;object-position:bottom right}
.acc2 .ic{flex:none;width:38px;height:38px;border-radius:12px;background:#fff;display:grid;place-items:center;color:var(--ti,var(--yi))}
.acc2 .ic svg{width:21px;height:21px}
.acc2 .tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.acc2 .tiles.one{grid-template-columns:1fr}
.acc2 .tile{padding:14px 14px 16px;border-radius:22px;background:var(--t);color:var(--ink);min-width:0}
.acc2 .tile.is-feed{--t:#fceef3;--ti:#884866}
.acc2 .tile.is-sleep{--t:#edf2fe;--ti:#46638c}
.acc2 .tile.is-care,.acc2 .tile.is-call{--t:var(--y);--ti:var(--yi)}
.acc2 .tile .ic{margin-bottom:12px}
.acc2 .tile > b{display:block;font-size:13px;font-weight:700;color:var(--ti)}
.acc2 .tile strong{display:block;font-size:17px;font-weight:700;line-height:1.25;margin:2px 0 6px}
.acc2 .tile span{display:block;font-size:13.5px;line-height:1.4;color:#5c5361;margin-top:4px}
.acc2 .tile .allergy{margin-top:10px;padding-top:8px;border-top:1px solid rgba(107,90,14,.15)}
.acc2 .who{display:flex;align-items:center;gap:8px;margin-top:8px}
.acc2 .who > span{flex:1;min-width:0;font-size:15px;font-weight:700;line-height:1.25;color:var(--ink)}
.acc2 .who small{display:block;font-size:12.5px;font-weight:500;color:#5c5361}
.acc2 .call-btn{flex:none;font-weight:700;font-size:13.5px;padding:7px 14px;border-radius:999px;background:var(--yi);color:#fff;text-decoration:none}
.acc2 .day{margin-top:12px;padding:14px 16px 8px;border-radius:22px;background:var(--card);border:1px solid var(--line)}
.acc2 .day header{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.acc2 .day header .ic{background:var(--y)}
.acc2 .day header b{font-size:17px}
.acc2 .day-r{display:flex;align-items:center;gap:14px;padding:9px 0;border-top:1px solid var(--line)}
.acc2 .day-r:first-of-type{border-top:0}
.acc2 .day-r em{flex:none;min-width:76px;text-align:center;font-style:normal;font-size:14px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--y2);color:var(--yi)}
.acc2 .day-r span{font-size:15.5px;line-height:1.35}
.acc2 .note{margin:10px 6px 0!important;padding:0!important;background:none!important;border:0!important;color:var(--mut);font-size:13.5px}
.acc2 .safe{display:flex;gap:12px;margin-top:16px;padding:16px;border-radius:22px;background:#edf2fe;--ti:#46638c}
.acc2 .safe small{display:block;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#46638c}
.acc2 .safe p{margin:3px 0 0;font-size:15.5px;font-weight:600;line-height:1.45}
.acc2 .safe span{display:block;margin-top:6px;font-size:14px;color:#4c4757}
.acc2 .thanks{text-align:center;margin:22px 8px 0;color:var(--mut);font-size:15px}
.acc2 .ahead{margin-top:18px;padding:18px;border-radius:22px;background:var(--card);border:1px solid var(--line)}
.acc2 .brand{font:800 20px/1 Nunito,Figtree,sans-serif;letter-spacing:-.02em}
.acc2 .brand span{color:#b7a48d}
.acc2 .ahead p{margin:8px 0 14px;font-size:15px;line-height:1.45;color:#4c4757}
.acc2 .ahead a{display:inline-block;padding:11px 18px;border-radius:14px;background:var(--yi);color:#fff;text-decoration:none;font-weight:700}
</style>`;
