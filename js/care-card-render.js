/* Ahead · The care card as a caregiver sees it. Shared by card.html (the link they receive) and the app (the saved card),
   so what a parent sees after saving is exactly what gets sent. d is the card's data; inApp leaves off the thank-you and the Ahead invite.
   Nov 30 (Yarden): in Childcare's own look, one yellow, the same as the pages that build it: a yellow top card, white cards with
   yellow icon squares, and the day as the same routine list the parent made. Styles travel with the card (scoped to .acc2). */
window.aheadCareCard = function (d, inApp) {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const n = esc(d.n), they = d.s || 'they', cap = s => s.charAt(0).toUpperCase() + s.slice(1);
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

  let h = `<header class="hero"><span class="hero-ic">${svg('note')}</span><div><p class="hello">Thank you for looking after</p><h1 class="acc-h1">${n}</h1><p class="intro">Everything you need, in one place. Keep it handy while you’re together.</p>${d.d ? `<span class="updated">Updated ${esc(d.d)}</span>` : ''}</div></header>`;

  // The basics: Feeding and Sleep side by side, each with its details as short lines.
  const napN = d.naps === '4 or more' ? 4 : Number(d.naps) || 0, basics = [];
  const feed = [d.often, d.oz && `About ${d.oz} a bottle`, d.solids && d.solids !== 'Not yet' && `Solids: ${d.solids.toLowerCase()}`].filter(Boolean);
  if (d.milk || feed.length) basics.push(['bottle', 'Feeding', esc(d.milk || 'Milk'), feed]);
  const sleep = [(d.times || []).length && `Naps at ${d.times.join(', ')}`, d.bed && `Bedtime ${d.bed}`, (d.asleep || []).length && `Falls asleep with ${d.asleep.join(', ').toLowerCase()}`, (d.dress || []).length && `Sleeps in a ${d.dress.join(' or ').toLowerCase()}`].filter(Boolean);
  if (napN || sleep.length) basics.push(['moon', 'Sleep', napN ? `${esc(d.naps)} ${d.naps === '1' ? 'nap' : 'naps'} a day` : 'Sleep', sleep]);
  if (basics.length) h += `<h2 class="acc-h2">The basics</h2><div class="tiles${basics.length === 1 ? ' one' : ''}">${basics.map(([k, label, big, lines]) => `<div class="tile">${ic(k)}<small>${label}</small><b>${big}</b>${lines.map(l => `<span>${esc(l)}</span>`).join('')}</div>`).join('')}</div>`;

  // The day, as the parent built it: icon, time, what happens.
  if ((d.day || []).length) h += `<h2 class="acc-h2">A typical day</h2><div class="list">${d.day.map(([t, w]) => `<div class="row day">${ic(kindIc(w))}<span class="t">${esc(t || '·')}</span><span class="row-copy"><b>${esc(w || '')}</b></span></div>`).join('')}</div>`;

  const know = [];
  if ((d.calm || []).length) know.push(row('heart', `If ${esc(they)}${they === 'they' ? '’re' : '’s'} upset, try`, esc(d.calm.map(cap).join(', '))));
  if (d.allergy) know.push(row('shield', 'Allergies and medicines', esc(d.allergy)));
  if (d.other) know.push(row('note', 'Also', esc(d.other)));
  if (know.length) h += `<h2 class="acc-h2">Good to know</h2><div class="list">${know.join('')}</div>`;

  // Who to call: each one taps to call.
  const call = '<span class="call-btn">Call</span>';
  const calls = d.par && (d.par[0] || d.par[1]) ? [row('phone', `Parent${d.par[1] ? ' · ' + esc(d.par[1]) : ''}`, esc(d.par[0] || 'Parent'), d.par[1] ? call : '', d.par[1] ? 'tel:' + tel(d.par[1]) : '')] : [];
  calls.push(...(d.c || []).filter(c => c[0] || c[1]).map(([nm, ph]) => row('phone', `Backup${ph ? ' · ' + esc(ph) : ''}`, esc(nm || 'Backup'), ph ? call : '', ph ? 'tel:' + tel(ph) : '')));
  if (d.doc && (d.doc[0] || d.doc[1])) calls.push(row('steth', `Pediatrician${d.doc[1] ? ' · ' + esc(d.doc[1]) : ''}`, esc(d.doc[0] || 'Pediatrician'), d.doc[1] ? call : '', d.doc[1] ? 'tel:' + tel(d.doc[1]) : ''));
  if (calls.length) h += `<h2 class="acc-h2">Who to call</h2><div class="list">${calls.join('')}</div><p class="note">In an emergency, call 911 first.</p>`;

  // Safe sleep, always included.
  h += `<section class="safe">${ic('moon')}<div><small>Every sleep, every time</small><p>${esc(d.a || '')}</p><span>No blankets, pillows or bumpers. Car seats, swings and couches aren’t for sleep.</span></div></section>`;
  if (!inApp) h += `<p class="thanks">Thank you for helping. ${n} is lucky to have you.</p>`;
  if (!inApp) h += `<section class="ahead"><div class="brand">ahead<span>.</span></div><p>${n}’s family made this card with Ahead, a calm guide to a baby’s first year. Expecting, or know someone who is?</p><a href="https://yardenwalla.github.io/ahead-prototype/">Try Ahead, it’s free</a></section>`;
  return `<div class="acc2">${h}</div>` + window.aheadCareCard.css;
};
window.aheadCareCard.css = `<style>
.acc2{--y:#fcf7dd;--y2:#fcf3cf;--yl:#f0d872;--yi:#6b5a0e;--ink:#2f2b1c;--mut:#7a7260;--line:#ece5d3;--card:#fffdf6;color:var(--ink);font-family:Figtree,system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.45}
.acc2 .hero{display:flex;gap:14px;align-items:flex-start;padding:18px;border-radius:24px;background:var(--y)}
.acc2 .hero-ic{flex:none;width:52px;height:52px;border-radius:16px;background:#fff;display:grid;place-items:center;color:var(--yi)}
.acc2 .hero-ic svg{width:28px;height:28px}
.acc2 .hello{margin:2px 0 0;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--yi)}
.acc2 .acc-h1{margin:2px 0 4px;font:800 30px/1.1 Nunito,Figtree,sans-serif;letter-spacing:-.02em;color:var(--ink)}
.acc2 .intro{margin:0;font-size:15px;color:#5f5848}
.acc2 .updated{display:inline-block;margin-top:10px;padding:3px 11px;border-radius:999px;background:#fff;font-size:12.5px;font-weight:600;color:var(--mut)}
.acc2 .acc-h2{margin:22px 4px 10px;font:700 17px/1.2 Figtree,sans-serif;color:var(--ink)}
.acc2 .ic{flex:none;width:40px;height:40px;border-radius:12px;background:var(--y2);color:var(--yi);display:grid;place-items:center}
.acc2 .ic svg{width:22px;height:22px}
.acc2 .tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.acc2 .tiles.one{grid-template-columns:1fr}
.acc2 .tile{padding:14px;border-radius:20px;background:var(--card);border:1px solid var(--line);min-width:0}
.acc2 .tile .ic{margin-bottom:10px}
.acc2 .tile small{display:block;font-size:13px;font-weight:600;color:var(--yi)}
.acc2 .tile b{display:block;font-size:17px;font-weight:700;line-height:1.25;margin:2px 0 4px}
.acc2 .tile span{display:block;font-size:13.5px;line-height:1.4;color:#5f5848;margin-top:3px}
.acc2 .list{background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden}
.acc2 .row{display:flex;align-items:center;gap:12px;padding:12px 14px;border-top:1px solid var(--line);color:var(--ink);text-decoration:none}
.acc2 .row:first-child{border-top:0}
.acc2 .row-copy{flex:1;min-width:0}
.acc2 .row-copy small{display:block;font-size:13px;color:var(--mut)}
.acc2 .row-copy b{display:block;font-size:15.5px;font-weight:600;line-height:1.35}
.acc2 .row.day .t{flex:none;width:72px;font-size:15px;font-weight:700}
.acc2 .row.day .row-copy b{font-weight:500}
.acc2 .call-btn{flex:none;font-weight:700;font-size:14px;padding:7px 16px;border-radius:999px;background:var(--yi);color:#fff}
.acc2 .note{margin:10px 6px 0!important;padding:0!important;background:none!important;border:0!important;color:var(--mut);font-size:13.5px}
.acc2 .safe{display:flex;gap:12px;margin-top:22px;padding:16px;border-radius:20px;background:var(--y)}
.acc2 .safe .ic{background:#fff}
.acc2 .safe small{display:block;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--yi)}
.acc2 .safe p{margin:3px 0 0;font-size:15.5px;font-weight:600;line-height:1.45}
.acc2 .safe span{display:block;margin-top:6px;font-size:14px;color:#5f5848}
.acc2 .thanks{text-align:center;margin:22px 8px 0;color:var(--mut);font-size:15px}
.acc2 .ahead{margin-top:18px;padding:18px;border-radius:20px;background:var(--card);border:1px solid var(--line)}
.acc2 .brand{font:800 20px/1 Nunito,Figtree,sans-serif;letter-spacing:-.02em}
.acc2 .brand span{color:#b7a48d}
.acc2 .ahead p{margin:8px 0 14px;font-size:15px;line-height:1.45;color:#5f5848}
.acc2 .ahead a{display:inline-block;padding:11px 18px;border-radius:14px;background:var(--yi);color:#fff;text-decoration:none;font-weight:700}
</style>`;
