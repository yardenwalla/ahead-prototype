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
  // Nov 30 (Yarden's mockup, copied): a warm top card with the name, the age and a picture; two tiles; the routine; two tiles; the sleep line.
  const big = t => { const m = String(t || '').match(/^(\d+)(?::(\d+))?\s*(am|pm)$/); return m ? `${m[1]}:${m[2] || '00'} ${m[3].toUpperCase()}` : esc(t || ''); };
  let h = `<header class="hero"><div class="hero-copy"><p class="hello">${n}’s care card</p><h1 class="acc-h1">${n}</h1>${age ? `<p class="age">${age}</p>` : ''}</div>${d.m != null ? `<img class="hero-art" src="assets/home/babies/baby-${d.m}.webp" alt="">` : ''}</header>`;

  const napN = d.naps === '4 or more' ? 4 : Number(d.naps) || 0, tiles = [];
  // Short labeled facts, one per line: easy to scan, never a paragraph (Nov 30, Yarden: less text dense).
  const facts = xs => { xs = xs.filter(x => x && x[1]); return xs.length ? `<dl class="facts">${xs.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''; };
  const pills = xs => xs.filter(Boolean).length ? `<div class="pills">${xs.filter(Boolean).map(x => `<i>${x}</i>`).join('')}</div>` : '';
  if (d.milk || d.often) tiles.push(['feed', 'bottle', 'Feeding', esc(d.milk || 'Milk'), facts([['How often', d.often && esc(d.often)], ['Per bottle', d.oz && esc(d.oz)], ['Solids', d.solids && d.solids !== 'Not yet' && esc(cap(d.solids.toLowerCase()))]])]);
  if (napN || (d.asleep || []).length || d.bed) tiles.push(['sleep', 'moon', 'Sleep', napN ? `${esc(d.naps)} ${d.naps === '1' ? 'nap' : 'naps'} a day` : 'Sleep', facts([['Naps at', (d.times || []).length && d.times.map(esc).join(', ')], ['Bedtime', d.bed && esc(d.bed)], ['Falls asleep with', (d.asleep || []).length && esc(cap(d.asleep.join(', ').toLowerCase()))], ['Sleeps in', (d.dress || []).length && esc(cap(d.dress.join(' or ').toLowerCase()))]])]);
  const tileHtml = ([c, k, t, head, body]) => `<div class="tile is-${c}"><span class="ti">${svg(k)}</span><b>${t}</b>${head ? `<strong>${head}</strong>` : ''}${body || ''}</div>`;
  if (tiles.length) h += `<div class="tiles${tiles.length === 1 ? ' one' : ''}">${tiles.map(tileHtml).join('')}</div>`;

  if ((d.day || []).length) h += `<section class="day"><header><span class="ti">${svg('clock')}</span><b>Daily routine</b></header>${d.day.map(([t, w]) => `<div class="day-r"><em>${big(t)}</em><span>${esc(w || '')}</span></div>`).join('')}</section>`;

  const t2 = [];
  if ((d.calm || []).length || d.other) t2.push(['care', 'heart', `What comforts ${esc(d.o || 'them')}`, (d.calm || []).length ? esc(cap(d.calm.join(', ').toLowerCase())) : '', d.other ? `<p>${esc(d.other)}</p>` : '']);
  const ppl = [];
  if (d.par && (d.par[0] || d.par[1])) ppl.push(['You', d.par[0], d.par[1]]);
  (d.c || []).filter(c => c[0] || c[1]).forEach(([nm, ph]) => ppl.push(['Backup', nm, ph]));
  if (d.doc && (d.doc[0] || d.doc[1])) ppl.push(['Pediatrician', d.doc[0], d.doc[1]]);
  const who = ppl.map(([w, nm, ph]) => `<div class="who"><small>${w}</small><span>${esc(nm || w)}</span>${ph ? `<a href="tel:${tel(ph)}">${esc(ph)}</a>` : ''}</div>`).join('');
  if (ppl.length || d.allergy) t2.push(['call', 'steth', 'Contacts &amp; health', '', who + facts([['Allergies', d.allergy && esc(d.allergy)]])]);
  if (t2.length) h += `<div class="tiles${t2.length === 1 ? ' one' : ''}">${t2.map(tileHtml).join('')}</div>`;
  if (ppl.length) h += `<p class="note">In an emergency, call 911 first.</p>`;

  h += `<section class="safe"><span class="ti">${svg('moon')}</span><div><small>Always included</small><p>${esc(d.a || '')}</p><span>No blankets, pillows or bumpers. Car seats, swings and couches aren’t for sleep.</span></div></section>`;
  if (!inApp) h += `<p class="thanks">Thank you for helping. ${n} is lucky to have you.</p>`;
  if (!inApp) h += `<section class="ahead"><div class="brand">ahead<span>.</span></div><p>${n}’s family made this card with Ahead, a calm guide to a baby’s first year. Expecting, or know someone who is?</p><a href="https://yardenwalla.github.io/ahead-prototype/">Try Ahead, it’s free</a></section>`;
  return `<div class="acc2">${h}</div>` + window.aheadCareCard.css;
};
window.aheadCareCard.css = `<style>
.acc2{--ink:#2b2733;--soft:#4f4a55;color:var(--ink);font-family:Figtree,system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.45}
.acc2 .hero{position:relative;display:flex;min-height:168px;border-radius:26px;background:linear-gradient(120deg,#fdeee2 0%,#fdf3e6 45%,#fbeede 100%);overflow:hidden}
.acc2 .hero-copy{position:relative;z-index:1;flex:1;padding:30px 0 26px 24px}
.acc2 .hello{margin:0;font-size:13px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#7d6514}
.acc2 .acc-h1{margin:4px 0 2px;font:800 40px/1.05 Nunito,Figtree,sans-serif;letter-spacing:-.02em;color:var(--ink)}
.acc2 .age{margin:0;font-size:19px;color:#4f4a55}
.acc2 .hero-art{position:absolute;right:-8px;bottom:-6px;width:52%;max-width:220px;height:auto}
.acc2 .tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
.acc2 .tiles.one{grid-template-columns:1fr}
.acc2 .tile{padding:16px 14px;border-radius:22px;background:var(--t);min-width:0}
.acc2 .tile.is-feed{--t:#fde9df;--ti:#c26a3c}
.acc2 .tile.is-sleep{--t:#eeebfc;--ti:#6a5cc0}
.acc2 .tile.is-care,.acc2 .tile.is-call{--t:#fdf4dc;--ti:#8a6c14}
.acc2 .ti{display:block;width:30px;height:30px;color:var(--ti)}
.acc2 .ti svg{width:30px;height:30px;stroke-width:1.6}
.acc2 .tile b{display:block;margin-top:10px;font-size:18px;font-weight:700;line-height:1.2}
.acc2 .tile strong{display:block;margin-top:2px;font-size:16px;font-weight:600;color:var(--ink)}
.acc2 .tile p{margin:8px 0 0;font-size:14.5px;line-height:1.4;color:var(--soft)}
.acc2 .facts{margin:10px 0 0;display:grid;gap:9px}
.acc2 .facts div{margin:0}
.acc2 .facts dt{font-size:12.5px;color:#7a7360;line-height:1.2}
.acc2 .facts dd{margin:1px 0 0;font-size:15px;font-weight:600;line-height:1.3;color:var(--ink)}
.acc2 .who + .facts,.acc2 .who ~ .facts{margin-top:12px}
.acc2 .pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.acc2 .pills i{font-style:normal;font-size:13.5px;font-weight:500;line-height:1.25;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.75);color:var(--ink)}
.acc2 .who{margin-top:10px}
.acc2 .who small{display:block;font-size:12.5px;color:#7a7360}
.acc2 .who span{display:block;font-size:15.5px;font-weight:600;line-height:1.25}
.acc2 .who a{display:inline-block;margin-top:2px;font-size:14.5px;font-weight:600;color:var(--ti);text-decoration:none}
.acc2 .note{margin:10px 6px 0!important;padding:0!important;background:none!important;border:0!important;color:#6b6670;font-size:13.5px}
.acc2 .tile p a{color:var(--soft);text-decoration:none;white-space:nowrap}
.acc2 .tile p small{display:block;margin-top:8px;font-size:13px;color:#7a7360}
.acc2 .day{margin-top:14px;padding:16px 18px 10px;border-radius:22px;background:#fffbf1;border:1px solid #f3e9d2;--ti:#8a6c14}
.acc2 .day header{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.acc2 .day header b{font-size:20px;font-weight:700}
.acc2 .day-r{display:flex;align-items:center;gap:18px;padding:8px 0;border-top:1px solid #f1e8d3}
.acc2 .day-r:first-of-type{border-top:0}
.acc2 .day-r em{flex:none;min-width:84px;text-align:center;font-style:normal;font-size:15px;font-weight:600;padding:4px 12px;border-radius:999px;background:#fcefc4;color:#6e5810}
.acc2 .day-r span{font-size:16px;line-height:1.35}
.acc2 .safe{display:flex;gap:14px;align-items:flex-start;margin-top:14px;padding:18px;border-radius:22px;background:#eeebfc;--ti:#6a5cc0}
.acc2 .safe small{display:block;font-size:12.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#5b4fa8}
.acc2 .safe p{margin:4px 0 0;font-size:16px;line-height:1.45;color:var(--ink)}
.acc2 .safe span{display:block;margin-top:6px;font-size:14px;color:var(--soft)}
.acc2 .thanks{text-align:center;margin:22px 8px 0;color:#6b6670;font-size:15px}
.acc2 .ahead{margin-top:18px;padding:18px;border-radius:22px;background:#fffdf9;border:1px solid #ece5da}
.acc2 .brand{font:800 20px/1 Nunito,Figtree,sans-serif;letter-spacing:-.02em}
.acc2 .brand span{color:#b7a48d}
.acc2 .ahead p{margin:8px 0 14px;font-size:15px;line-height:1.45;color:var(--soft)}
.acc2 .ahead a{display:inline-block;padding:11px 18px;border-radius:14px;background:#6b5a0e;color:#fff;text-decoration:none;font-weight:700}
</style>`;
