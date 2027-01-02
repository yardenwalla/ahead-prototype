/* Ahead · Childcare subpages, Dec 19. Yarden's copy (ahead-childcare-revised), built from the same cards as the
   Childcare main pages (css/childcare-cohesive.css, plus a few devices in css/childcare-subs.css).
   Edit this file and icons.json, then run build.py. The forms keep the storage childcare.js already uses (shortlist,
   care card, quiz), so nothing a family saved is lost. window.__ccsOld = true brings back the older subpages. */
(function () {
  const IC = {"chat": ["0 0 70 56", "<path fill=\"#f6ebc4\" d=\"M14 28c0-11 9-18 21-18s21 7 21 18-9 18-21 18c-3 0-5 0-8-1l-8 6 2-8c-5-3-7-9-7-15Z\"/><path d=\"M35 37c-6-4-9-7-9-10 0-3 2-5 5-5 2 0 3 1 4 3 1-2 2-3 4-3 3 0 5 2 5 5 0 3-3 6-9 10Z\"/>", 0], "clock": ["0 0 96 82", "<circle cx=\"46\" cy=\"44\" r=\"26\" fill=\"#fff\"/><path d=\"M46 28v17l11 7\"/>", 1], "coin": ["0 0 96 82", "<circle cx=\"44\" cy=\"44\" r=\"25\" fill=\"#fff\"/><path d=\"M50 34c-2-3-11-4-12 2-1 7 14 4 13 11-1 6-10 6-13 2M44 28v4M44 56v4\"/>", 1], "heart": ["0 0 96 82", "<path fill=\"#f6ebc4\" d=\"M43 70C33 64 8 48 9 29 10 10 34 9 43 27 53 8 78 12 79 31c1 18-25 33-36 39Z\"/><path d=\"M22 29q1-7 8-9\"/>", 1], "cal": ["0 0 96 82", "<rect x=\"16\" y=\"22\" width=\"58\" height=\"48\" rx=\"8\" fill=\"#fff\"/><path d=\"M16 36h58M30 16v12M60 16v12M28 48h8M44 48h8M28 58h8M44 58h8\"/>", 1], "chats": ["0 0 100 60", "<path fill=\"#f6ebc4\" stroke=\"none\" d=\"M8 32c0-12 10-19 23-19s23 7 23 19-10 19-23 19c-3 0-6 0-9-1l-9 6 2-9C10 44 8 39 8 32Z\"/><circle cx=\"22\" cy=\"32\" r=\"2.4\" fill=\"#6b561c\" stroke=\"none\"/><circle cx=\"31\" cy=\"32\" r=\"2.4\" fill=\"#6b561c\" stroke=\"none\"/><circle cx=\"40\" cy=\"32\" r=\"2.4\" fill=\"#6b561c\" stroke=\"none\"/><path fill=\"#fff\" d=\"M44 30c0-11 9-18 21-18s21 7 21 18-9 18-21 18c-3 0-5 0-8-1l-8 6 2-8c-5-3-7-9-7-15Z\"/><path d=\"M65 39c-6-4-9-7-9-10 0-3 2-5 5-5 2 0 3 1 4 3 1-2 2-3 4-3 3 0 5 2 5 5 0 3-3 6-9 10Z\"/>", 1], "people": ["0 0 96 82", "<circle cx=\"34\" cy=\"32\" r=\"10\" fill=\"#fff\"/><path d=\"M16 66c1-14 34-14 36 0z\" fill=\"#fff\"/><circle cx=\"60\" cy=\"40\" r=\"8\" fill=\"#f6ebc4\"/><path d=\"M48 68c1-11 24-11 26 0z\" fill=\"#f6ebc4\"/>", 0], "sun": ["0 0 96 82", "<circle cx=\"46\" cy=\"42\" r=\"14\" fill=\"#f4dd8a\"/><path d=\"M46 14v8M46 62v8M18 42h8M66 42h8M26 22l6 6M60 56l6 6M66 22l-6 6M32 56l-6 6\"/>", 0], "card": ["0 0 96 82", "<rect x=\"12\" y=\"20\" width=\"66\" height=\"46\" rx=\"7\" fill=\"#fff\"/><circle cx=\"31\" cy=\"38\" r=\"7\"/><path d=\"M20 58c2-7 20-7 22 0M50 34h18M50 44h18M50 54h12\"/>", 1], "bag": ["0 0 96 82", "<rect x=\"14\" y=\"30\" width=\"62\" height=\"40\" rx=\"8\" fill=\"#fff\"/><path d=\"M34 30v-7a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v7M14 46h62M40 46v6h10v-6\"/>", 1], "shield": ["0 0 96 82", "<path fill=\"#f6ebc4\" d=\"M44 8 72 18v20c0 18-12 30-28 36C28 68 16 56 16 38V18Z\"/><path d=\"M44 30v20M34 40h20\"/>", 0], "bottle": ["0 0 96 82", "<path d=\"M38 8h14v8H38Z\" fill=\"#fff\"/><path d=\"M34 16h22v8H34Z\" fill=\"#f6ebc4\"/><path fill=\"#fff\" d=\"M33 24h24l3 9v32a7 7 0 0 1-7 7H37a7 7 0 0 1-7-7V33Z\"/><path d=\"M30 40h13M30 50h10M30 60h13\"/><path fill=\"#f6ebc4\" stroke=\"none\" d=\"M32 54h26v11a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6Z\" opacity=\".9\"/>", 1], "moon": ["0 0 96 82", "<path fill=\"#f6ebc4\" d=\"M52 10C27 6 12 25 16 46c4 22 33 31 52 15-27 5-43-28-16-51Z\"/><path d=\"M62 18l2 6 6 2-6 2-2 6-2-6-6-2 6-2Zm14 20 2 4 4 1-4 2-2 5-1-5-5-1 5-2Z\" fill=\"#fff\"/><path d=\"M70 10h7l-7 7h7\" stroke-width=\"2.2\"/>", 0], "thermo": ["0 0 96 82", "<rect x=\"38\" y=\"8\" width=\"16\" height=\"52\" rx=\"8\" fill=\"#f6ebc4\" transform=\"rotate(30 46 34)\"/><circle cx=\"34\" cy=\"64\" r=\"10\" fill=\"#f6ebc4\"/><path d=\"M50 26l-14 26\" stroke-width=\"3\"/><path d=\"M58 20l6 2M60 30l6 0\" stroke-width=\"2\"/>", 0], "phone": ["0 0 96 82", "<path d=\"M30 18c4-2 8 0 9 4l3 9c1 3-1 6-4 7l-4 2c3 8 9 14 17 17l2-4c1-3 4-5 7-4l9 3c4 1 6 5 4 9-3 7-10 10-17 8-19-6-31-18-37-37-2-7 1-11 11-14z\" fill=\"#fff\"/><path d=\"M62 16c6 2 10 6 12 12M60 26c3 1 5 3 6 6\"/>", 0], "cup": ["0 0 96 82", "<path d=\"M22 30h40v18a20 20 0 0 1-40 0z\" fill=\"#fff\"/><path d=\"M62 36h6a8 8 0 0 1 0 16h-8\"/><path d=\"M34 18c-3 4 3 6 0 10M46 18c-3 4 3 6 0 10\"/>", 1], "car": ["0 0 96 82", "<path d=\"M18 56V44l8-14h40l8 14v12z\" fill=\"#fff\"/><path d=\"M18 56h56M26 44h40\"/><circle cx=\"30\" cy=\"60\" r=\"6\" fill=\"#fff\"/><circle cx=\"62\" cy=\"60\" r=\"6\" fill=\"#fff\"/>", 1], "crib": ["0 0 96 82", "<rect x=\"16\" y=\"30\" width=\"60\" height=\"34\" rx=\"4\" fill=\"#fff\"/><path d=\"M28 30v34M40 30v34M52 30v34M64 30v34M16 64v8M76 64v8\"/>", 1], "kit": ["0 0 96 82", "<rect x=\"12\" y=\"26\" width=\"66\" height=\"44\" rx=\"8\" fill=\"#f6ebc4\"/><path d=\"M34 26v-8h22v8M45 38v20M35 48h20\"/>", 1], "list": ["0 0 96 82", "<rect x=\"18\" y=\"12\" width=\"52\" height=\"62\" rx=\"8\" fill=\"#fff\"/><path d=\"M28 30l4 4 7-8M45 30h15M28 46l4 4 7-8M45 46h15M28 62l4 4 7-8M45 62h15\"/>", 1], "house": ["0 0 96 82", "<path d=\"M18 42l28-24 28 24\" fill=\"#fff\"/><path d=\"M24 38v32h44V38\"/><path d=\"M40 70V54h12v16\"/>", 1], "steth": ["0 0 96 82", "<path d=\"M24 10v18a16 16 0 0 0 32 0V10\"/><path d=\"M40 44v8a17 17 0 0 0 34 0v-6\"/><circle cx=\"74\" cy=\"40\" r=\"7\" fill=\"#f6ebc4\"/><path d=\"M20 10h8M52 10h8\"/>", 0], "shirt": ["0 0 96 82", "<path d=\"M30 18l-16 10 8 14 8-4v32h32V38l8 4 8-14-16-10c-2 6-8 10-16 10s-14-4-16-10z\" fill=\"#fff\"/>", 1], "eye": ["0 0 96 82", "<path fill=\"#f6ebc4\" d=\"M8 41s14-22 36-22 36 22 36 22-14 22-36 22S8 41 8 41Z\"/><circle cx=\"44\" cy=\"41\" r=\"11\" fill=\"#fff\"/><circle cx=\"44\" cy=\"41\" r=\"4.5\" fill=\"#6b561c\"/>", 0], "pencil": ["0 0 96 82", "<path d=\"m17 64 7-21L60 7q5-5 11 1l5 5q6 6 1 11L40 61l-23 3Zm9-22 15 15M55 14l15 15\"/>", 0], "face": ["0 0 96 82", "<circle cx=\"44\" cy=\"42\" r=\"28\" fill=\"#f6ebc4\"/><circle cx=\"35\" cy=\"38\" r=\"2.6\" fill=\"#6b561c\"/><circle cx=\"53\" cy=\"38\" r=\"2.6\" fill=\"#6b561c\"/><path d=\"M34 52q10 6 20 0\"/><path d=\"M14 22q6-6 12-6\"/>", 0], "sofa": ["0 0 96 82", "<path fill=\"#f6ebc4\" d=\"M14 44a8 8 0 0 1 16 0v4h36v-4a8 8 0 0 1 16 0v18H14Z\"/><path d=\"M22 44V32a10 10 0 0 1 10-10h32a10 10 0 0 1 10 10v12M20 62v6M76 62v6\"/><path d=\"M66 14h6l-6 6h6\" stroke-width=\"2.2\"/>", 0], "bowl": ["0 0 96 82", "<path fill=\"#f6ebc4\" d=\"M14 40h62a31 25 0 0 1-62 0Z\"/><path d=\"M30 72h30\"/><path d=\"M58 40 78 10\"/><ellipse cx=\"80\" cy=\"8\" rx=\"5\" ry=\"3\" transform=\"rotate(-55 80 8)\" fill=\"#fff\"/><path d=\"M24 50q4 6 10 8\"/>", 0], "blocks": ["0 0 96 82", "<rect x=\"12\" y=\"44\" width=\"28\" height=\"28\" rx=\"4\" fill=\"#f6ebc4\"/><rect x=\"46\" y=\"44\" width=\"28\" height=\"28\" rx=\"4\" fill=\"#f6ebc4\"/><rect x=\"29\" y=\"14\" width=\"28\" height=\"28\" rx=\"4\" fill=\"#f6ebc4\" transform=\"rotate(-6 43 28)\"/><path d=\"M22 58h8M56 52v12M38 22l6 12 6-12\"/>", 1], "bunny": ["0 0 92 84", "<path fill=\"#fff\" d=\"M30 52c-7 5-9 16-4 23h40c5-7 3-18-4-23\"/><ellipse cx=\"33\" cy=\"76\" rx=\"8\" ry=\"5\" fill=\"#fff\"/><ellipse cx=\"59\" cy=\"76\" rx=\"8\" ry=\"5\" fill=\"#fff\"/><path d=\"M36 62q-2 6 2 9M56 62q2 6-2 9\"/><path fill=\"#fff\" d=\"M30 22C20 14 8 18 9 30c1 10 8 20 16 22 6 1 7-6 5-12Z\"/><path fill=\"#fff\" d=\"M62 22c10-8 22-4 21 8-1 10-8 20-16 22-6 1-7-6-5-12Z\"/><path d=\"M16 30q2 8 8 14M76 30q-2 8-8 14\" stroke-width=\"3\"/><ellipse cx=\"46\" cy=\"36\" rx=\"20\" ry=\"18\" fill=\"#fff\"/><circle cx=\"39\" cy=\"35\" r=\"2.3\" fill=\"#6b561c\" stroke=\"none\"/><circle cx=\"53\" cy=\"35\" r=\"2.3\" fill=\"#6b561c\" stroke=\"none\"/><path d=\"M44 41h4l-2 2Z\" fill=\"#6b561c\"/><path d=\"M42 45q4 3 8 0\"/><circle cx=\"34\" cy=\"41\" r=\"2.6\" fill=\"#f6ebc4\" stroke=\"none\"/><circle cx=\"58\" cy=\"41\" r=\"2.6\" fill=\"#f6ebc4\" stroke=\"none\"/>", 0], "diaper": ["0 0 96 82", "<path fill=\"#f6ebc4\" d=\"M18 24 8 20v12l10 3ZM78 24l10-4v12l-10 3Z\"/><path fill=\"#fff\" d=\"M18 24h60c0 20-12 42-30 42S18 44 18 24Z\"/><path d=\"M24 31h48\" stroke-dasharray=\"3 5\"/>", 0], "search": ["0 0 96 82", "<circle cx=\"40\" cy=\"36\" r=\"20\" fill=\"#f6ebc4\"/><path d=\"M55 51l16 16\" stroke-width=\"6\"/><path d=\"M30 30q4-6 10-6\"/>", 0], "doc": ["0 0 96 82", "<path d=\"M24 10h34l14 14v48H24Z\" fill=\"#fff\"/><path d=\"M58 10v14h14M34 34h26M34 44h26\"/><path d=\"M34 60c5-8 8 4 12-1s5-2 14 0\"/>", 1], "wallet": ["0 0 96 82", "<path d=\"M16 28l42-14 6 12\" fill=\"#fff\"/><rect x=\"14\" y=\"26\" width=\"62\" height=\"44\" rx=\"8\" fill=\"#f6ebc4\"/><path d=\"M76 40H60a8 8 0 0 0 0 16h16\" fill=\"#fff\"/><path d=\"M61 48h.5\"/>", 1], "pair": ["0 0 96 82", "<rect x=\"12\" y=\"16\" width=\"32\" height=\"52\" rx=\"8\" fill=\"#fff\"/><rect x=\"50\" y=\"16\" width=\"32\" height=\"52\" rx=\"8\" fill=\"#f6ebc4\"/><path d=\"M21 30h14M21 41h14M21 52h9M59 30h14M59 41h14M59 52h9\"/>", 0], "flag": ["0 0 96 82", "<path d=\"M26 72V12\"/><path d=\"M26 16c14-7 24 7 42 0v28c-18 7-28-7-42 0Z\" fill=\"#f6ebc4\"/>", 1], "stop": ["0 0 96 82", "<circle cx=\"46\" cy=\"42\" r=\"28\" fill=\"#fff\"/><path d=\"M32 42h28\" stroke-width=\"6\"/>", 0], "adult": ["0 0 96 82", "<circle cx=\"48\" cy=\"22\" r=\"13\" fill=\"#fff\"/><path d=\"M22 74c0-20 10-31 26-31s26 11 26 31z\" fill=\"#f6ebc4\"/>", 0], "paw": ["0 0 96 82", "<ellipse cx=\"28\" cy=\"34\" rx=\"7\" ry=\"9\" fill=\"#f6ebc4\"/><ellipse cx=\"41\" cy=\"21\" rx=\"7\" ry=\"9\" fill=\"#f6ebc4\"/><ellipse cx=\"57\" cy=\"21\" rx=\"7\" ry=\"9\" fill=\"#f6ebc4\"/><ellipse cx=\"70\" cy=\"34\" rx=\"7\" ry=\"9\" fill=\"#f6ebc4\"/><path d=\"M49 38c10 0 19 13 19 21 0 9-10 8-19 8s-19 1-19-8c0-8 9-21 19-21Z\" fill=\"#fff\"/>", 0], "stairs": ["0 0 96 82", "<path d=\"M16 68V54h16V42h16V30h16V18h16v50Z\" fill=\"#f6ebc4\"/>", 0], "paci": ["0 0 96 82", "<path d=\"M34 42a17 17 0 1 0 28 0\" fill=\"none\"/><path d=\"M14 30c0-11 15-17 34-17s34 6 34 17-15 17-34 17-34-6-34-17Z\" fill=\"#f6ebc4\"/><circle cx=\"48\" cy=\"30\" r=\"8\" fill=\"#fff\"/>", 0]};
  const CAT = 'Childcare', INK = '#6b561c';
  const go = r => `openPage('chg:${CAT}:${r}')`, d = id => go('d:' + id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ld = (k, x) => { try { return JSON.parse(localStorage.getItem(k)) || x; } catch (e) { return x; } };
  const age = () => (typeof actualMonth === 'function' ? actualMonth() : 0);
  const prof = () => (typeof profile !== 'undefined' ? profile : {});
  const nurses = () => prof().feed !== 'Formula' && ['Nursing', 'Both'].includes(prof().feedHow || 'Nursing');

  /* ---------- pieces ---------- */
  const svg = (n, marks) => { const [vb, b, m] = IC[n]; return `<svg viewBox="${vb}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}${marks && m ? '<path d="M80 9l4-7M86 17l8-3M84 27l7 1" stroke-width="2.4"/>' : ''}</svg>`; };
  let gid = 0;
  // The top-card drawing: the object on the main pages' soft glow with three small plus marks.
  const art = n => { const [vb, b] = IC[n], [, , w, h] = vb.split(' ').map(Number), id = 'ccsg' + (gid++ % 9), k = n === 'chat' ? 1.75 : 1.5;
    return `<svg class="sd-art" viewBox="16 18 168 168" aria-hidden="true"><defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs><g filter="url(#${id})" opacity=".95"><circle cx="96" cy="110" r="60" fill="#f1dc9a"/><circle cx="128" cy="84" r="40" fill="#f6e7b6"/><circle cx="72" cy="134" r="36" fill="#ecd48a"/></g><g transform="translate(100 104) scale(${k}) translate(${-(w / 2 - (n === 'chat' ? 0 : 2))} ${-h / 2})" fill="none" stroke="${INK}" stroke-width="${(3.2 / k).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round">${b.replace(/fill="#f6ebc4"/g, 'fill="#fffaf6"')}</g><g stroke="${INK}" stroke-width="2.6" stroke-linecap="round"><path d="M36 54v12M30 60h12"/><path d="M168 132v10M163 137h10"/><path d="M156 36v8M152 40h8"/></g></svg>`; };
  const SPARK = `<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>`;
  const hero = (eye, h, p, n) => `<section class="hero cc artopen"><div class="eyebrow">${eye}</div><h1>${h}</h1><div class="oa"><p>${p}</p>${art(n)}</div></section>`;
  const heroPhoto = (eye, h, p, img, pos, alt) => `<section class="hero cc"><div class="herocopy"><div class="eyebrow">${eye}</div><h1>${h}</h1><p>${p}</p></div><img class="heroimage" src="assets/childcare/${img}.jpg" style="object-position:${pos}" alt="${alt}">${SPARK}</section>`;
  // A top card whose photo teaches: labels sit on the spots they name.
  const heroPins = (eye, h, p, img, pos, alt, labs, low) => `<section class="hero cc${low ? ' ccs-low' : ''}"><div class="herocopy"><div class="eyebrow">${eye}</div><h1>${h}</h1><p>${p}</p></div>${photo(img, pos, alt, labs)}${SPARK}</section>`;
  const trio = (items, wide) => `<div class="ccs-trio${wide ? ' wide3' : ''}">${items.map(([n, t, x], i) => `<div><span class="ic" style="background:${TINT[i % 3]}">${svg(n)}</span><b>${t}</b><small>${x}</small></div>`).join('')}</div>`;
  // One big adult and the babies they look after, as a picture instead of a ratio.
  const heads = (babies, cap) => `<div class="ccs-heads" role="img" aria-label="${cap}">${svg('adult')}<i></i>${svg('face').repeat(babies)}</div>`;
  const bottles = n => `<div class="ccs-heads ccs-bottles" role="img" aria-label="The usual bottles, plus one more">${svg('bottle').repeat(n)}<em>+</em><span class="plus">${svg('bottle')}</span></div>`;
  const link = (t, act) => `<button class="link" onclick="${act}"><span>${t}</span><b>›</b></button>`;
  const ext = (t, url) => `<a class="link" href="${url}" target="_blank" rel="noopener"><span>${t}</span><b>›</b></a>`;
  const card = (h, p, inner, cls, id) => `<section class="card ${cls || ''}"${id ? ` id="${id}"` : ''}><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}${inner || ''}</section>`;
  // Long sentences run the full width, with the icon beside the heading (Jan 1: never clip a line to fit beside an icon).
  const long = p => p.replace(/<[^>]+>/g, '').replace(/\{[^}]*\}/g, 'her').length > 58 ? ' wide' : '';
  const plain = (h, p, n, lnk, cls = '') => `<section class="card ccs-plain${cls}${long(p)}"><div class="ccs-two"><div><h2>${h}</h2><p>${p}</p></div><div class="ccs-corner">${svg(n, 1)}</div></div>${lnk || ''}</section>`;
  const feat = (kind, n, h, p, lnk) => `<section class="card ${kind} feature${long(p)}"><div class="spot">${svg(n, 1)}</div><div class="copy"><div class="eyebrow">${kind === 'gtk' ? 'GOOD TO KNOW' : 'A LITTLE HEADS UP'}</div><h2>${h}</h2><p>${p}</p>${lnk || ''}</div></section>`;
  const gtk = (...a) => feat('gtk', ...a), up = (...a) => feat('peach', ...a);
  const TINT = ['#f6ebc4', '#f8e1d6', '#e9ecf6'];
  const rows = items => `<div class="rows ccs-rows">${items.filter(Boolean).map(([n, t, s, act], i) => `<${act ? `button onclick="${act}"` : 'div'} class="r"><span class="ic" style="background:${TINT[i % 3]}">${svg(n)}</span><span class="t"><b>${t}</b><small>${s}</small></span>${act ? '<b class="chev">›</b>' : ''}</${act ? 'button' : 'div'}>`).join('')}</div>`;
  const bubbles = items => `<div class="prompts">${items.map(([n, t], i) => `<div class="prompt"><span class="qicon c${i % 3}">${svg(n)}</span><span class="bubble">${t}</span></div>`).join('')}</div>`;
  // A question in their words, with what a good answer sounds like under it.
  const qaList = items => `<div class="ccs-qa${items.some(x => x[2].replace(/\{[^}]*\}/g, 'her').length > 76) ? ' full' : ''}">${items.map(([n, q, a], i) => `<div class="q"><span class="qicon c${i % 3}">${svg(n)}</span><div><span class="bubble">${q}</span><p>${a}</p></div></div>`).join('')}</div>`;
  const tiles = items => `<div class="ccs-tiles">${items.map(([n, t, s], i) => `<div class="${'abc'[i % 2]}">${svg(n)}<b>${t}</b><small>${s}</small></div>`).join('')}</div>`;
  const when = items => `<ol class="ccs-when">${items.filter(Boolean).map(([t, s]) => `<li><b>${t}</b><small>${s}</small></li>`).join('')}</ol>`;
  const photo = (img, pos, alt, labs) => `<div class="photo"><img src="assets/childcare/${img}.jpg" style="object-position:${pos}" alt="${alt}" loading="lazy">${(labs || []).map(([t, x, y, side]) => side === 'cap' ? `<span class="lab" style="left:10px;bottom:10px">${t}</span>` : `<span class="ah-pin is-${side || 'r'}" style="left:${x}%;top:${y}%"><i></i><span>${t}</span></span>`).join('')}</div>`;
  const say = (t, eye) => `<div class="say ccs-say"><div class="eyebrow">${eye || 'SOMETHING YOU COULD SAY'}</div><p>${t}</p></div>`;
  const next = (small, t, p, act) => `<button class="next" onclick="${act}"><small>${small}</small><strong>${t}</strong><p>${p}</p><b>›</b></button>`;
  const more = t => `<p class="more">${t}</p>`;
  const done = (t, act) => `<button class="complete" onclick="${act}">${t}</button>`;
  const note = t => `<div class="note"><svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5M12 7.5h.01"/></svg><p>${t}</p></div>`;
  const FIRSTDAY = () => next('Next · once you’ve chosen care', '{P} first day is coming.', 'A little practice before the big goodbye.', go('s:1'));
  // Call › Tour › Sign: the steps sit in one white pill, so they don't read as the guide's stage tabs.
  const seg = (k, names, i) => `<div class="seg ccs-seg" role="tablist">${names.map((n, j) => `<button role="tab" aria-selected="${i === j}" class="${i === j ? 'active' : ''}" onclick="ccsStep('${k}',${j})">${n}</button>`).join('')}</div>`;
  window.ccsStep = (k, j) => { const go = () => { page = `chg:${CAT}:d:hire-${k}-${j}`; render(); scrollTo(0, 0); }; window.switchView ? window.switchView(go) : go(); };

  /* ---------- choosing care ---------- */
  const FIT = [
    ['hours', 'First, when do you need care?', [['Regular working hours', 'Weekdays, regular hours'], ['Early, late or weekends', 'Early, late or weekends'], ['A few hours or days', 'Part-time, some days']]],
    ['budget', 'What feels doable financially?', [['A tight budget', 'Tight'], ['Some wiggle room', 'Some room'], ['Flexible', 'Flexible']]],
    ['family', 'Is there family who could help?', [['Yes, some days', 'Yes, some days'], ['Not really', 'Not really']]],
    ['group', 'When you picture {p} day…', [['With other little ones', 'Other babies around'], ['One-on-one care', 'One-on-one'], ['Not sure yet', 'Not sure yet']]]
  ];
  const KIND = { center: ['Daycare center', 'cohesive/card-center'], home: ['Home daycare', 'card-home'], nanny: ['Nanny', 'card-nanny'], share: ['Nanny share', 'card-share'], family: ['Family care', 'card-family'] };
  const photoRows = items => `<div class="rows ccs-prow">${items.map(([k, s]) => `<button class="r" onclick="${d(k)}"><img src="assets/childcare/${KIND[k][1]}.jpg" alt="" loading="lazy"><span class="t"><b>${KIND[k][0]}</b><small>${s}</small></span><b class="chev">›</b></button>`).join('')}</div>`;
  function fit() {
    const f = ld('ahead-childcare-fit', {}), n = FIT.filter(([q]) => f[q]).length, all = n === FIT.length;
    const res = all && window.ccFitResults ? window.ccFitResults(f) : [];
    return hero('FIND YOUR FIT', 'Let’s find your best fit.', 'Start with what your family needs, then picture {p} day.', 'search')
      + FIT.map(([q, h, o]) => card(h, '', `<div class="ccs-choices">${o.map(([t, v]) => `<button class="${f[q] === v ? 'on' : ''}" aria-pressed="${f[q] === v}" onclick="ccFit('${q}','${v}')">${t}</button>`).join('')}</div>`)).join('')
      + (all ? card('A few options worth exploring.', 'Availability, cost and safety matter more than a quiz result.', photoRows(res.map(k => [k, window.ccFitWhy[k]])), 'cream')
        + next('Next · side by side', 'What would a Tuesday look like?', 'Compare how each kind of care works.', d('compare'))
        : note(`${n} of 4 answered. Your matches show up here once you’ve answered all four.`));
  }
  // One question at a time (Dec 23, Yarden: four columns were cramped on a phone). Tap a question, read four full-width answers.
  const CMP = [
    ['Hours', ['Set hours. Ask about late pickup.', 'Set hours, but often more flexible.', 'Your schedule, agreed up front.', 'Whatever you work out together.']],
    ['Attention', ['Shared. Ask how many babies per teacher.', 'Shared. Ask how many kids, and what ages.', 'Just {o}, unless it’s a share.', 'Just {o}, unless they’re watching others.']],
    ['Cost', ['Tuition.', 'Tuition, often similar to a center’s.', 'Their pay, plus employer taxes.', 'Whatever you agree on.']],
    ['Sick days', ['{S} {stay|stays} home.', '{S} {stay|stays} home.', 'Agree which illnesses they’ll cover.', 'Often easier, but ask first.']],
    ['Days off', ['Someone else usually covers. Ask about closures.', 'They may close, so have a backup.', 'You’ll need a backup.', 'You’ll need a backup.']]];
  window.ccsCmp = (b, i) => { const c = b.closest('.card'); c.querySelectorAll('[data-q]').forEach(x => { x.hidden = +x.dataset.q !== i; }); c.querySelectorAll('.ccs-cq button').forEach((x, j) => { x.classList.toggle('on', j === i); x.setAttribute('aria-pressed', j === i); }); };
  const cmpCard = (h, on = 0) => card(h, 'Tap one to compare all four.', `<div class="ccs-cq" role="group" aria-label="What to compare">${CMP.map(([t], i) => `<button class="${i === on ? 'on' : ''}" aria-pressed="${i === on}" onclick="ccsCmp(this,${i})">${t}</button>`).join('')}</div>`
    + CMP.map(([, a], i) => `<div data-q="${i}"${i !== on ? ' hidden' : ''}>${rows([['blocks', 'Daycare center', a[0], d('center')], ['house', 'Home daycare', a[1], d('home')], ['face', 'Nanny', a[2], d('nanny')], ['heart', 'Family care', a[3], d('family')]])}</div>`).join(''));
  // One ordinary Tuesday, 8 to 6, for each kind of care: where the baby is, and who does the driving.
  const TUE = [['center', 'Daycare center', 'Little friends and a group routine.', 1], ['home', 'Home daycare', 'A smaller group, mixed ages.', 1], ['nanny', 'Nanny', '{P} own space and {p} own rhythm.', 0], ['family', 'Family care', 'Familiar faces, at yours or theirs.', 0]];
  const tuesday = () => `<div class="ccs-day"><div class="hrs"><span>8 am</span><span>Noon</span><span>6 pm</span></div>${TUE.map(([k, t, x, drive]) => `<button onclick="${d(k)}"><span class="t"><b>${t}</b><small>${x}</small></span><b class="chev">›</b><span class="bar" role="img" aria-label="${drive ? 'Drop-off, care, then pickup' : 'Care all day, no drop-off'}">${drive ? '<i class="go">Drive</i>' : ''}<i class="in">${drive ? 'There' : k === 'nanny' ? 'At home' : 'At home, or theirs'}</i>${drive ? '<i class="go">Drive</i>' : ''}</span></button>`).join('')}</div>`;
  const compare = () => hero('COMPARE CARE', 'What would a Tuesday look like?', 'The biggest differences often show up in the everyday stuff.', 'pair')
    + card('One workday, four ways.', 'If you work 9 to 5, here’s where {s’d} be.', tuesday())
    + cmpCard('Now, what matters most to you?')
    + gtk('coin', 'The weekly rate isn’t the whole story.', 'Factor in commuting, closures, deposits and backup care.')
    + plain('Still between two?', 'Visit both and see how the everyday details feel.', 'chats', link('When to start looking', d('plan')))
    + next('Next · before you decide', 'What will it really cost?', 'Look beyond the weekly rate.', d('pay'));
  const plan = () => hero('YOUR SEARCH', 'Is it too late to start looking?', 'Not necessarily. Spots fill months ahead, so ask now.', 'cal')
    + card('You only need two things to start.', '', tiles([['flag', 'Your start date', 'Even a rough month helps.'], ['wallet', 'Your budget', 'A range is fine.']]))
    + card('Work backward from {p} first day.', 'A rough timeline, not a deadline.', when([['Now', 'Ask about infant spots, waitlists and fees.'], ['Around 3 months before', 'Tour daycares or start meeting nannies.'], ['6–8 weeks before', 'Check references and confirm your choice.'], ['2 weeks before', 'Sort paperwork and arrange a practice visit.']]))
    + up('phone', 'On a waitlist? Keep looking.', 'Ask when you might hear back and whether you need to check in.')
    + plain('What if your date moves?', 'Ask about refunds, deposits and how flexible they can be.', 'chat', link('Compare your options', d('compare')))
    + gtk('search', 'Short on time?', 'Your local child care referral agency is free and knows who has openings.')
    + (prof().early ? note('Born early? Ask {p} pediatrician when, and what kind of care, makes sense for {o}.') : '')
    + next('Next · find your fit', 'Let’s find your best fit.', 'Four quick taps to see what might work.', d('fit'));
  const bill = items => `<div class="ccs-bill">${items.map(([t, x, k]) => `<div class="${k || ''}"><b>${t}</b><span>${x}</span></div>`).join('')}</div>`;
  const pay = () => hero('PAYING FOR CARE', 'It’s more than the weekly rate.', 'Ask about the extras before you fall for a place.', 'wallet')
    + card('Do you still pay for sick days?', 'Often, yes. Get the full fee schedule before you compare prices.', bill([['Weekly rate', 'The price they quote', 'top'], ['Sick days', 'Often still paid'], ['Holidays and closures', 'Often still paid'], ['Registration or deposit', 'Up front'], ['Late pickup', 'Often by the minute']]))
    + card('Hiring a nanny yourself?', 'You’re usually their employer, so taxes come on top of their pay.', `<div class="ccs-sum"><div><b>$1,000</b><small>A week of pay<br>40 hours at $25</small></div><i>+</i><div><b>about $76</b><small>Your share of payroll taxes</small></div></div>` + more('Taxes start at $3,100 a year in 2027. Overtime, insurance and leave can add more.'))
    + card('There may be help with the bill.', '', tiles([['chat', 'Childcare assistance', 'State programs for eligible families.'], ['house', 'Early Head Start', 'Free care and support for eligible families.']]))
    + card('You may save at tax time.', (age() < 1 ? 'These are 2027 amounts. After a birth, you usually have 30 days to sign up at work.' : 'These are 2027 amounts. You can usually sign up at work during open enrollment.'), `<div class="ccs-num stack"><div><b>Up to $7,500</b><small>Set aside before tax, through a dependent care account at work.</small></div><div><b>20–50% back</b><small>A tax credit on up to $3,000 of care for one child, or $6,000 for two or more.</small></div></div>`
      + more('Money you set aside at work lowers how much care the credit can count.') + ext('Check current IRS credit rules', 'https://www.irs.gov/taxtopics/tc602'))
    + gtk('people', 'Want a nanny for less?', 'A nanny share may lower the cost, if both families can agree on the details.', link('How a nanny share works', d('share')))
    + next('Next · your search', 'Is it too late to start looking?', 'When to call, tour and decide.', d('plan'));
  const help = () => { const early = age() < 4;
    return hero('EXTRA HELP', 'What would make this week easier?', 'You don’t have to be back at work to want some help.', 'heart')
    + card('Does one of these sound familiar?', '', `<div class="tiles">${[early ? ['help-doula', 'Just home?', 'A postpartum doula helps you recover.'] : ['help-helper', 'Home, but busy?', 'A helper can play with {o}.'], ['help-night', '3 am, again?', 'A night nanny lets you sleep.'], ['help-family', 'Need a shower?', 'Family or a friend can hold {o}.'], ['help-sitter', 'Dinner out?', 'A babysitter covers the evening.']].map(([i, t, s]) => `<div class="t"><img src="assets/childcare/${i}.jpg" alt="" loading="lazy"><b>${t}</b><small>${s}</small></div>`).join('')}</div>` + link('Find a babysitter', d('hire-sitter')))
    + card('Is someone staying the night?', 'Talk these through before you go to bed.', trio([['moon', 'Sleep', 'On {p} back, in an empty crib'], ['bottle', 'Feeds', 'A bottle, or wake you?'], ['shield', 'Training', 'Infant CPR, and references']]))
    + plain('How do you find someone?', 'Ask other parents, your hospital, {p} pediatrician or a reputable local agency.', 'chats')
    + gtk('cal', 'Check before you book.', 'Your job or insurance may help pay. Popular providers can book up weeks ahead.'); };

  /* ---------- finding and hiring ---------- */
  const report = () => card('What does a good record look like?', 'Small issues are common. Look for safety problems, or ones that keep coming back.', `<div class="ccs-paper"><div class="eyebrow">AN EXAMPLE REPORT</div><div class="ln"><span><b>A form was out of date</b><small>Fixed in two days</small></span><em class="ok">Common</em></div><div class="ln"><span><b>Too many babies</b><small>In March, and again in June</small></span><em class="no">Ask why</em></div></div>` + ext('How to find their reports', 'https://childcare.gov/consumer-education/regulated-child-care/monitoring-and-inspections'));
  const agreement = (p, lines) => card('Then, read the fine print.', p, `<div class="ccs-paper"><div class="eyebrow">AN EXAMPLE AGREEMENT</div>${lines.map(([a, b]) => `<div class="ln hl"><span><b><mark>${a}</mark></b><small>${b}</small></span></div>`).join('')}</div>`);
  const HIRE = {
    center: { tabs: ['Call', 'Tour', 'Sign'], pages: [
      () => hero('DAYCARE CENTER', 'Is it worth a visit?', 'A few questions on the phone can save you a trip.', 'phone') + '@@SEG@@'
        + plain('Start with a few names.', 'Try your state’s childcare search, local parent groups or a referral agency.', 'search')
        + card('First, see if they have room.', 'No spot or the wrong hours? Cross it off.', bubbles([['cal', 'Infant spots for our start date?'], ['coin', 'What are your hours and fees?'], ['shield', 'Are you licensed?']]))
        + plain('No spots right now?', 'Ask about waitlist fees, timing and how to stay on the list.', 'list')
        + gtk('sun', 'Visit during an ordinary day.', 'You’ll learn more when the babies are there.')
        + next('Next · the tour', 'What happens when a baby cries?', 'What to watch for, and what to ask.', `ccsStep('center',1)`),
      () => heroPins('DAYCARE CENTER', 'Watch what happens when a baby cries.', 'How the teachers respond in those little moments tells you more than a tour ever could.', 'cohesive/tour-cry', '50% 15%', 'A teacher calmly holding a fussy baby against his shoulder while another teacher plays with two babies', [], 1) + '@@SEG@@'
        + card('So, what do you want to see?', '', trio([['clock', 'Notices quickly', 'Goes right over.'], ['heart', 'Offers comfort', 'A cuddle, a soft voice.'], ['eye', 'Keeps everyone in sight', 'Even mid‑cuddle.']], 1))
        + card('Now, count heads.', 'Look for three babies per teacher, even if your state allows more. Who covers breaks?', heads(3, 'One teacher with up to three babies'))
        + plain('See where {s} would sleep.', 'Look for one firm, flat, empty crib per baby.', 'crib')
        + card('Can you picture {o} here all day?', 'Ask about the in‑between moments. Here’s what you’d want to hear.', qaList([['face', 'Will {s} see the same faces?', 'Look for one regular caregiver, and a clear plan for when they’re away.'], ['moon', 'What if {s’s} tired before nap time?', 'You want to hear that they follow {p} cues, not one schedule for every baby.'], ['kit', 'What if {s} {get|gets} hurt?', 'They should explain first aid, when they call you and how they write it up.']]))
        + gtk('chat', 'Ask how you’ll hear about {p} day.', 'Feeds, naps and how {s} settled tell you more than a photo.')
        + next('Next · signing up', 'Ready to make things official?', 'A few checks before you commit.', `ccsStep('center',2)`),
      () => hero('DAYCARE CENTER', 'Ready to make things official?', 'A few checks before you commit to a spot.', 'doc') + '@@SEG@@'
        + report()
        + plain('Who’s been checked?', 'Ask about background checks, infant CPR and the emergency plan.', 'shield')
        + agreement('These are the lines parents often miss.', [['Late pickup: $1 a minute', 'What if you’re stuck in traffic?'], ['Closed 15 days a year, paid', 'Which days, and who covers them?'], ['Leaving: 30 days’ notice', 'Would you get the deposit back?']])
        + plain('Get {p} spot confirmed.', 'Ask for the start date and deposit terms in writing.', 'pencil')
        + done('Save to your shortlist', d('cand-center-new')) + FIRSTDAY()] },
    home: { tabs: ['Call', 'Tour', 'Sign'], pages: [
      () => hero('HOME DAYCARE', 'Before you knock on the door.', 'Find out who would be spending the day with {o}.', 'phone') + '@@SEG@@'
        + plain('Find the homes near you.', 'Try your state’s childcare licensing search, and ask local parents who they love.', 'search')
        + card('First, is there room for {o}?', '', bubbles([['cal', 'Room for a baby {p} age?'], ['coin', 'What are your hours and fees?'], ['shield', 'Licensed? If not, why not?']]))
        + plain('Who else will be there?', 'Ask about other children, assistants and adults living in the home.', 'people')
        + gtk('sun', 'Ask about a visit while care is running.', 'You’ll get a better feel for the everyday routine.')
        + next('Next · the visit', 'Take a seat on the floor.', 'What to look for, and what to ask.', `ccsStep('home',1)`),
      () => heroPins('HOME DAYCARE', 'Take a seat on the floor.', 'It’s where {s’d} spend {p} day. What could {s} reach from there?', 'cohesive/tour-floor', '50% 60%', 'A living room seen from a baby’s height, with small toys, a dog and open stairs', [['Little toys', 29, 76, 'r'], ['Pets', 62, 50, 'r'], ['Stairs', 86, 26, 'l']], 1) + '@@SEG@@'
        + card('Spotted something?', 'Most homes have a few of these. It’s the plan that matters.', rows([['blocks', 'Little toys', 'Bigger kids play with them well away from the babies.'], ['paw', 'Pets', 'Never left alone with a baby, even a sweet one.'], ['stairs', 'Stairs', 'Blocked off with gates at both the top and the bottom.']]))
        + plain('And when {s} {need|needs} a nap?', 'Look for a firm, flat, empty crib or portable crib, away from the bigger kids.', 'crib')
        + card('Listen for a real plan.', '', qaList([['people', 'How many children are here?', 'Ask their ages, and count the caregiver’s own. Two babies per adult is a good benchmark.'], ['bottle', 'What if two babies need you?', 'Look for a safe spot for one while they feed or change the other.'], ['thermo', 'Who fills in when you’re sick?', 'Ask who’s approved to cover, and whether you’ll need backup care.'], ['kit', 'What about emergencies?', 'Ask to see their evacuation plan, and how they’d reach you.']]))
        + next('Next · signing up', 'Right before you say yes.', 'Check what you couldn’t see.', `ccsStep('home',2)`),
      () => hero('HOME DAYCARE', 'Right before you say yes.', 'Make sure the details match what you saw.', 'doc') + '@@SEG@@'
        + report()
        + plain('Who else lives there?', 'Ask about background checks for every adult, and who’s trained in infant CPR.', 'shield')
        + agreement('With just one caregiver, these matter more.', [['Closed when the caregiver is sick', 'How will they let you know?'], ['Two weeks of vacation, paid', 'When, and how much warning?'], ['Leaving: 30 days’ notice', 'Would you get the deposit back?']])
        + plain('Before you pay a deposit.', 'Check their license or exemption, and get {p} start date and refund terms in writing.', 'pencil')
        + done('Save to your shortlist', d('cand-home-new')) + FIRSTDAY()] },
    nanny: { tabs: ['Call', 'Meet', 'Check'], pages: [
      () => hero('NANNY', 'That first chat.', 'See if the practical stuff lines up before you meet.', 'phone') + '@@SEG@@'
        + plain('How do you find someone?', 'Try other parents, local groups or an agency. Share your hours and {p} age up front.', 'search')
        + card('First, do your schedules line up?', '', bubbles([['clock', 'Which hours and days suit you?'], ['coin', 'What rate are you looking for?'], ['cal', 'When could you start?']]))
        + plain('Then, get to know them.', 'Ask about the last baby they cared for. How old were they? What was a day like?', 'face')
        + gtk('chat', 'Like what you’re hearing?', 'Arrange a meeting with {b} there.')
        + next('Next · meeting them', 'Let’s see them play together.', 'What to notice, and good answers to hear.', `ccsStep('nanny',1)`),
      () => hero('NANNY', 'Let’s see them play together.', 'The little moments can tell you a lot.', 'people') + '@@SEG@@'
        + plain('Give them time together.', 'Do they follow {b’s} cues, and let {b} warm up first?', 'blocks')
        + card('How do they handle hard moments?', 'Here’s what you’d want to hear.', qaList([['bottle', '{S} {push|pushes} {p} bottle away.', '“I’d pause and try again when {s} {show|shows} hunger cues.” Not forcing {o} to finish.'], ['moon', '{S} won’t nap.', '“I’d check {p} needs and settle {o} on {p} back in {p} empty crib.” Not a swing or couch.'], ['heart', '{S} {keep|keeps} crying.', '“I’d put {o} somewhere safe if I needed a moment.” Never shaking.']]))
        + gtk('sun', 'Try a paid morning together.', 'A regular feed or nap can tell you more than an interview.')
        + next('Next · the checks', 'You’ve found someone you like.', 'A few checks before you make it official.', `ccsStep('nanny',2)`),
      () => hero('NANNY', 'You’ve found someone you like.', 'Now make sure it feels right to leave {b} with them.', 'doc') + '@@SEG@@'
        + card('Before you make it official…', 'Things feel promising. Now check what you couldn’t see when you met.', rows([['chats', 'Previous families', 'Ask about reliability, safety and how they handled hard days.'], ['shield', 'Background and training', 'Ask before you run a background check, and see their infant CPR card.'], ['pencil', 'Written agreement', 'Duties, hours, pay, overtime, time off and how much notice.'], ['coin', 'Payroll', 'You’re usually their employer, so taxes are part of it.']]) + link('What a nanny really costs', d('pay')))
        + up('cal', 'Even {p} favorite person needs a day off.', 'Sick days and vacations come around. Know who you’d call.', link('Make a backup plan', d('backup')))
        + done('Save to your shortlist', d('cand-nanny-new')) + FIRSTDAY()] },
    sitter: { tabs: ['Message', 'Visit'], pages: [
      () => hero('BABYSITTER', 'A familiar face for nights out.', 'Another parent’s favorite is a nice place to start.', 'chat') + '@@SEG@@'
        + plain('Start with people you trust.', 'Ask other parents and trusted friends first, or try a reputable sitter service.', 'people')
        + card('Here’s a message to get you started.', '', say(`Hi! We’re looking for an occasional sitter for our ${age() < 1 ? 'newborn' : age() > 11 ? '1-year-old' : age() + '-month-old'}. Do you have experience with babies {p} age? What are your rates and availability?`, 'YOUR FIRST MESSAGE') + `<button class="link" onclick="ccsCopy(this)"><span>Copy this message</span><b>›</b></button>`)
        + card('A couple more things to ask.', '', bubbles([['kit', 'Are you trained in infant CPR?'], ['phone', 'Can we speak to a family you’ve sat for?']]))
        + next('Next · the first visit', 'Before you leave them to it.', 'A practice run while you’re nearby.', `ccsStep('sitter',1)`),
      () => hero('BABYSITTER', 'Before you leave them to it.', 'Let them learn {p} routine while you’re still nearby.', 'moon') + '@@SEG@@'
        + card('Let {b} meet them with you nearby.', 'Do they pick up on {b’s} cues? Ask about references and a background check.', photo('help-sitter', '50% 42%', 'A sitter playing peekaboo with a baby on the rug', [['Meet and play', 22, 52, 'b']]))
        + card('Run through the evening together.', '', qaList([['crib', 'If {s} {wake|wakes}', 'Show them where {s} {sleep|sleeps} and how you settle {o}. Ask them to show you back.'], ['bottle', 'If {s’s} hungry', 'Set out labeled milk, and go over how to warm it and when {s’s} full.'], ['kit', 'If something goes wrong', 'Leave your address and who to call. In an emergency, it’s 911 first, then you.']]))
        + card('And if the night gets tricky?', 'Ask what they’d do. Here’s what you’d want to hear.', qaList([['heart', '{S} {keep|keeps} crying.', '“I’d put {o} down safely, take a breath, then try again.” Never shaking.'], ['thermo', '{S} {feel|feels} warm.', '“I’d take {p} temperature and call you right away.”']]))
        + gtk('cup', 'Keep the first outing simple.', 'A short outing close to home can help everyone get comfortable.')
        + plain('Leave them the little details.', 'Feeds, naps and who to call, all in one place.', 'card', link('Make {p} care card', d('card')))
        + done('Save to your shortlist', d('cand-sitter-new'))] }
  };
  window.ccsCopy = async b => { const t = b.parentElement.querySelector('.say p').innerText, s = b.querySelector('span'); try { await navigator.clipboard.writeText(t); s.textContent = 'Copied'; } catch (e) { s.textContent = 'Press and hold the message to copy it'; } };
  // Yarden's copy (Dec 19), word for word.
  const family = () => heroPhoto('FAMILY CARE', '<span class="ccs-nar">The love’s there. Now, the details.</span>', 'A few conversations now can help everyone feel comfortable later.', 'cohesive/family-talk', '50% 30%', 'A grandmother holding a laughing baby on the sofa, with the baby’s parent beside them')
    + `<section class="card"><h2>Start with the easy, everyday stuff.</h2><div class="rows ccs-rows ccs-said"><div class="r"><span class="ic" style="background:${TINT[0]}">${svg('cal')}</span><span class="t">Agree on days, hours, meals and naps.</span></div><div class="r"><span class="ic" style="background:${TINT[1]}">${svg('face')}</span><span class="t">And make sure they’re comfortable with the arrangement, too.</span></div></div></section>`
    + card('Some things are worth showing, not just explaining.', 'Spend a morning together so they can see how {s}…', trio([['bottle', '{Eat|Eats}', ''], ['heart', '{Settle|Settles}', ''], ['moon', '{Show|Shows} {s’s} tired', '']]))
    + card('What if they do it differently?', 'Some little routines can be their own.</p><p>But when it comes to safety, it’s important to be on the same page.', qaList([['crib', 'They want to add a blanket.', '“Let’s use {p} sleep sack instead. I need {p} crib to stay empty.”'], ['bottle', 'They want {b} to finish {p} bottle.', '“When {s} {turn|turns} away, let’s give {o} a break and follow {p} cues.”']]))
    + gtk('phone', 'Keep checking in.', 'A quick chat after a nap will do. Agree on money and breaks before day one.')
    + next('Next · {p} care card', 'Put the important bits in one place.', 'So neither of you has to remember it all.', d('card'));

  /* ---------- the shortlist form: same fields, checklist and Save as before (childcare.js) ---------- */
  const field = (id, t, v, ph, area) => `<label class="ccs-f"><span>${t}</span>${area ? `<textarea id="${id}" rows="2" placeholder="${esc(ph)}">${esc(v)}</textarea>` : `<input id="${id}" value="${esc(v)}" placeholder="${esc(ph)}" autocomplete="off">`}</label>`;
  function cand(k, id) {
    const mine = ld('ahead-childcare-shortlist', {})[k] || [], c = mine.find(x => x.id === id) || { id: 'new', checks: [] }, place = k === 'center' || k === 'home', isNew = c.id === 'new';
    const Q = window.ccQuestions ? window.ccQuestions(k) : [], n = (c.checks || []).filter(x => Q.some(q => q.key === x)).length;
    return hero('YOUR SHORTLIST', isNew ? 'One to remember.' : esc(c.name), 'A few notes now will help when you’re comparing your favorites.', 'list')
      + `<section class="card">${field('ccName', place ? 'Name of the place' : 'Their name', c.name, place ? 'For example, Little Oaks' : 'For example, Maria')}${field('ccContact', 'Phone or email (optional)', c.contact, '')}</section>`
      + card('After your call or visit', '', field('ccLiked', 'What stood out?', c.liked != null ? c.liked : c.notes, place ? 'The teachers were so warm…' : 'Got right down on the floor…', 1) + field('ccWorry', 'Anything that worried you?', c.worry, 'A TV on in the background…', 1) + field('ccConfirm', 'Still to confirm', c.confirm, 'Fees, hours, availability…', 1))
      + `<details class="card ccs-fold"${n ? ' open' : ''}><summary><span class="ic">${svg('list')}</span><span class="t"><b>The full checklist</b><small>${n} of ${Q.length} ticked. Optional.</small></span><b class="chev">›</b></summary><div class="cc-checks">${Q.map(q => `<label class="ccs-check"><input type="checkbox" data-k="${q.key}" ${(c.checks || []).includes(q.key) ? 'checked' : ''}><span><b>${q.q}</b>${q.a ? `<small>${q.a}</small>` : ''}</span></label>`).join('')}</div></details>`
      + `<section class="card ccs-pick"><label class="ccs-check"><input type="checkbox" id="ccChosen" ${c.chosen ? 'checked' : ''}><span><b>We’ve chosen this one</b><small>${k === 'sitter' ? 'We’ll save them as your sitter, with the care card ready to share.' : 'Moves you on to getting ready for day one.'}</small></span></label></section>`
      + `<button class="ccs-save" onclick="ccSaveCand('${k}','${c.id}')">Save to shortlist</button>` + (isNew ? '' : `<button class="explore" onclick="ccRemoveCand('${k}','${c.id}')">Remove from shortlist</button>`);
  }

  /* ---------- getting ready and settling in ---------- */
  function ready() {
    const ch = window.ccChosenNow ? window.ccChosenNow() : null, k = ch ? ch.k : '', who = ch ? esc(ch.c.name) : '', nan = k === 'nanny', fam = k === 'family';
    const just = ch && ld('ahead-childcare-justchose', '') === ch.c.id; if (just) try { localStorage.setItem('ahead-childcare-justchose', '""'); } catch (e) {}
    const steps = [
      fam ? null : ['4 weeks before', `Practice short times apart${nurses() ? ', with a bottle from someone else' : ''}.`],
      ['2 weeks before', nan ? 'Agree on hours, pay and duties in writing.' : fam ? 'Talk through safe sleep, the car seat and the day’s rhythm.' : 'Confirm hours, forms and {p} shot record.'],
      ['The week before', nan ? 'A paid trial day, with you at home.' : fam ? 'A practice day together.' : 'A short visit together, then a short day.'],
      ['The night before', nan ? 'Leave {p} care card out, and stock bottles, diapers and clothes.' : 'Pack and label {p} things.'],
      ['Day one', 'A cuddle, a warm goodbye and extra time.']];
    return hero('YOUR COUNTDOWN', 'Make {p} first day a little easier.', 'Work backward, so it doesn’t all land on the night before.', 'cal')
      + (just ? note(`You chose ${who}. Here’s how to get ready.`) : '')
      + card('You can spread it out.', '', when(steps))
      + (nan ? plain('What will your nanny need?', 'Milk, diapers and spare clothes, set out where they can find them.', 'bag', link('What to set out', d('pack')))
        : plain('Before you pack, check what they provide.', 'Ask about bottles, milk, diapers, bedding and the form for who can pick {o} up.', 'bag', link('What to pack or set out', d('pack'))))
      + plain('Share {p} little ways, too.', 'Share when {s} {eat|eats}, how you spot a sleepy baby and what helps {o} settle.', 'card', link('Make {p} care card', d('card')), ' cream')
      + plain('And if day one wobbles…', '{S} might refuse a bottle or cry at drop-off. Ask for an update once {s} {settle|settles}.', 'heart')
      + up('car', 'Who else could pick {o} up?', 'Confirm who can collect {o} and who can step in if care falls through.', link('Make a backup plan', d('backup')))
      + next('Next · once care starts', 'How’s {s} doing without you?', 'What to look for when you’re not there.', go('s:2'));
  }
  // Milk for the day, for how this family feeds. Breast milk goes in small bottles (less to waste); formula can be mixed there.
  const milkCard = () => { const feed = prof().feed || 'Breast milk', formula = feed === 'Formula', both = feed === 'Both', nurse = nurses();
    const lead = formula ? '{P} usual bottles plus a spare, or formula they can mix there.' : both ? '{P} usual mix of breast milk and formula, plus a spare.' : nurse ? 'About 1–1½ oz for each hour you’re apart, plus a small spare.' : '{P} usual bottles, plus a small spare in case you’re running late.';
    const label = both ? 'Label each with {p} full name, the date and what’s in it. Store them as they ask.' : `Label each with {p} full name and the date ${formula ? 'made' : 'pumped'}. Store them the way they ask.`;
    return card('Enough milk for the day.', lead, `<div class="ccs-ex"><div class="eyebrow">AN EXAMPLE DAY</div>${bottles(3)}</div>` + more(label) + link(formula ? 'Packing formula' : 'How much milk to send', `openPage('chg:Feeding:mock:v3:${formula ? 'packf' : 'pack'}')`)); };
  // Food is packed once the parent says solids have started, never by age alone.
  const startedSolids = () => typeof answers !== 'undefined' && !!answers && answers.solids === 'Yes';
  const pack = () => { const ch = window.ccChosenNow ? window.ccChosenNow() : null, nan = !!ch && ch.k === 'nanny', solids = startedSolids();
    return (nan ? hero('SETTING UP', 'What to set out at home.', 'So the day runs without you.', 'house')
      + card('The everyday essentials.', '', rows([['bottle', 'Milk and bottles', 'One more than you think.'], ['shirt', 'A spare outfit or two', 'For all the little messes.'], ['diaper', 'Diapers and wipes', 'Where your nanny can find them.'], solids ? ['bowl', 'Something to eat', 'Familiar foods, in textures {s} can manage.'] : null]))
      : heroPins('PACKING', 'What goes in that little bag?', 'Less than you’d think. First, ask what they already keep there.', 'cohesive/pack-flat', '50% 50%', 'A canvas bag with bottles of milk, spare outfits, diapers and wipes laid out around it', [['Milk', 15.5, 35, 't'], ['Spare clothes', 68, 14, 'l'], ['Diapers and wipes', 73, 79, 'b']])
      + milkCard()
      + card('A little backup for the messes.', 'Blowouts rarely stop at the onesie.', trio([['shirt', 'Two full outfits', 'Down to the socks.'], ['diaper', 'Diapers and wipes', 'Maybe a whole pack.'], ['bag', 'A spare bag', 'For messy clothes.']]))
      + card('Anything else?', '', rows([['moon', 'A sleep sack', 'If {s} {use|uses} one, instead of a blanket. Weighted ones aren’t safe for babies.'], ['paci', 'A pacifier', 'If {s} {use|uses} one. Leave the clip at home, since cords aren’t safe for sleep.'], ['doc', 'Diaper cream', 'It often needs a signed permission form, and so does any medicine.'], solids ? ['bowl', 'Something to eat', 'Familiar foods, in textures {s} can manage.'] : null])))
      + next('Next · your countdown', 'Make {p} first day a little easier.', 'Spread the rest out over a few weeks.', d('ready')); };
  function careCard() {
    const P = window.CC_CARD, c = P.card();
    if (c.saved) return hero('{P} CARE CARD', 'Here’s what they’ll see.', 'Exactly this, sent as a link.', 'card')
      + `<div class="acc cc-preview ccs-acc">${window.aheadCareCard ? aheadCareCard(P.data(), true) : ''}</div>`
      + (c.pPhone || c.c1Phone ? `<button class="ccs-save" onclick="ccShare()">Send the card</button>` : up('phone', 'Add who to call first.', 'So the caregiver can reach you, or your backup.', link('Add a number', `ccCardMode('edit');ccCardEdit('who')`)))
      + `<p class="cc-done" id="ccDone" hidden></p><button class="explore" onclick="ccCardMode('edit')">Back to editing</button>`
      + note('Anyone with the link can open it, so send it only to people caring for {o}.');
    const T = { feed: ['bottle', 'How {s} {eat|eats}', 'Milk, amounts and hunger cues.'], sleep: ['moon', 'How {s} {sleep|sleeps}', 'Naps and sleepy signs.'], calm: ['heart', 'What comforts {o}', 'The little things that help.'], who: ['phone', 'The important stuff', 'Contacts, allergies and health.'] };
    const secs = P.secs.map(([k, , t, x], i) => { const [n, h, s] = T[k] || ['heart', t, x], sum = P.sum(k, c), open = P.open() === k;
      return `<section class="card ccs-sec${open ? ' open' : ''}"><button class="hd" onclick="ccCardEdit('${k}')" aria-expanded="${open}"><span class="ic" style="background:${TINT[i % 3]}">${svg(n)}</span><span class="t"><b>${h}</b><small>${sum ? esc(sum) : s}</small></span><em>${open ? 'Done' : sum ? 'Edit' : 'Add'}</em></button>${open ? `<div class="ccs-edit">${P.edit(k, c)}</div>` : ''}</section>`; }).join('');
    return hero('{P} CARE CARD', 'All the little things you know.', 'Give {p} caregiver a little head start.', 'card') + secs
      + gtk('crib', 'Already on the card.', '{S} {sleep|sleeps} on {p} back, in an empty crib. Never shake a baby. Call 911 in an emergency.')
      + `<button class="ccs-save" onclick="ccCardMode('view')">Preview {p} care card</button>`;
  }
  function backup() { const m = age();
    const c = ld('ahead-carecard', {}), f = (k, l, v, tel) => `<label class="ccs-f"><span>${l}</span><input ${tel ? 'type="tel" inputmode="tel"' : ''} value="${esc(v)}" oninput="ccText('${k}',this.value)" autocomplete="off"></label>`;
    return heroPhoto('BACKUP CARE', 'Well, there go today’s plans.', '{S’s} got a fever, you’ve got meetings, and daycare is out of the question.', 'backup-hero', '50% 30%', 'A parent working from home with a sleepy, unwell baby on their chest')
      + card('Does {s} have to stay home?', 'Each place has its own policy, so get a copy.', `<div class="ccs-steps3"><div class="a"><b>Often okay to go</b><small>A mild runny nose, if {s’s} otherwise well.</small></div><div class="b"><b>Keep {o} home</b><small>Vomiting, diarrhea, or a fever ${m < 3 ? 'that reaches 100.4°F or higher' : m < 6 ? 'that reaches 101°F or higher' : 'over 101°F with other symptoms'}.</small></div><div class="c"><b>Call {p} pediatrician${m < 3 ? ' right away' : ''}</b><small>A fever of ${m < 3 ? '100.4°F' : m < 6 ? '101°F' : '103°F'} or higher, unusual sleepiness or fewer wet diapers.</small></div></div>`)
      + card('Who’s staying home with {o}?', 'Two of you? Pick a way to share.', tiles([['cal', 'Take turns', 'Alternate sick days.'], ['clock', 'Split the day', 'One takes mornings, one afternoons.']]) + rows([['people', 'On your own, or can’t take off?', 'Line up someone who’s happy to care for a sick baby.']]))
      + card('But what if {s’s} fine and {p} caregiver is sick?', 'You’ve got a few more options this time.', rows([['people', 'Family or friends', 'Ask who could step in.'], ['face', 'A familiar sitter', 'Keep their contact handy.'], ['bag', 'Backup care through work', 'Check what your employer offers.']]))
      + gtk('heart', 'Meet the backup early.', 'One less unfamiliar thing on an already unusual day.')
      + card('A couple more gaps to plan for.', '', rows([['sun', 'Closures and vacations', 'Add them to your calendar now.'], ['chats', 'Your caregiver leaves', 'Cover with family or a sitter while you look, then overlap a few days.']]))
      + card('Keep a couple of names handy.', 'They’re added to {p} care card, too.', `<div class="ccs-pairf">${f('c1Name', 'Backup person', c.c1Name)}${f('c1Phone', 'Phone', c.c1Phone, 1)}${f('c2Name', 'Second person', c.c2Name)}${f('c2Phone', 'Phone', c.c2Phone, 1)}</div>` + done('Save backup contacts', 'ccsBackupSaved()'))
      + next('Next · {p} care card', 'Share {p} care card.', 'Make it easier for your backup person.', d('card'));
  }
  window.ccsBackupSaved = () => { if (typeof hubToast === 'function') hubToast('Backup contacts saved', 'They’re on the care card, too.'); };
  const start = () => { const m = age();
    return `<section class="hero cc"><div class="herocopy"><div class="eyebrow">SETTLING IN</div><h1>Drop-off isn’t the whole day.</h1><p>A tearful goodbye can still turn into a happy morning. Ask what happens after you leave.</p></div><div class="ccs-tue two"><div>${[['settle-goodbye', '8:30 am', 'What you see', 'A teary baby reaching for a parent at drop-off'], ['settle-later', '9:15 am', 'What you don’t', 'The same baby playing happily with a caregiver']].map(([k, b, s, a]) => `<figure><img src="assets/childcare/cohesive/${k}.jpg" alt="${a}"><b>${b}</b><small>${s}</small></figure>`).join('')}</div></div>${SPARK}</section>`
      + plain('Before you head home, ask about {p} day.', 'How much did {s} drink, and when did {s} last nap? It helps you plan the evening.', 'eye')
      + card('Look at the week, not one morning.', 'Wednesday was rough. But {s’s} still settling faster than {s} did on Monday.', `<div class="ccs-week"><div class="eyebrow">AN EXAMPLE WEEK · MINUTES TO SETTLE</div><div class="bars">${[['Mon', 15], ['Tue', 10], ['Wed', 20], ['Thu', 8], ['Fri', 5]].map(([x, n]) => `<div><b>${n}</b><i style="height:${n * 3.4}px"${x === 'Wed' ? ' class="up"' : ''}></i><small>${x}</small></div>`).join('')}</div></div>`)
      + card('Little by little, look for these.', '', tiles([['heart', 'Settling', 'Takes comfort from {p} caregiver.'], ['blocks', 'Playing', 'Gets back to exploring.'], ['bottle', 'Eating and sleeping', 'Starts to feel easier.'], ['face', 'Familiar faces', 'Recognizes {p} caregiver.']]))
      + card('What if things aren’t getting easier?', 'Ask about {p} day, then work on it together.', rows([['clock', 'How long {do|does} {s} take to settle?', 'If it’s a while, share what calms {o}.'], ['sun', 'What {are|is} {s} enjoying?', 'Ask them to start {p} day with it.'], ['bottle', '{Are|Is} {s} drinking enough?', 'If not, show them how you feed {o}.']]))
      + (m >= 9 ? note('Around 12–18 months, many centers move babies up a room. Ask for a few short visits first.') : '')
      + plain('And if something feels seriously wrong?', 'Trust your gut. You don’t have to wait for a check-in.', 'flag', link('When to act fast', d('act')))
      + next('Next · when plans change', 'Well, there go today’s plans.', 'A plan for the days {s} {stay|stays} home.', d('backup')); };
  const act = () => hero('SAFETY', 'When to act fast.', 'You don’t need to be certain to keep {o} home.', 'shield')
    + `<section class="card alertc"><h2>Call 911 first.</h2><p>If {s} {aren|isn}’t breathing normally, {turn|turns} blue, {have|has} a seizure, won’t wake up or {are|is} badly hurt.</p></section>`
    + card('Worried about how {s’s} being cared for?', 'Unsafe sleep, an unexplained injury or suspected harm.', rows([['house', 'Keep {o} out of that care', 'Today, even if you’re still working out what happened.'], ['steth', 'Get {o} checked', 'If {s} could be hurt, have a doctor see {o} right away.'], ['phone', 'Report suspected abuse', 'To child protective services or the police.'], ['doc', 'Report unsafe care', 'To the state licensing agency, if they have a license.']]) + ext('Find your state’s reporting contacts', 'https://childcare.gov/health-and-safety-reporting'))
    + plain('Worried, but it can wait?', 'A quick, kind word early on can go a long way.', 'chat', link('What to look for, and what to ask', d('start')));

  /* ---------- words: name, pronouns and they-grammar ---------- */
  const words = html => { const pr = typeof babyPronouns === 'function' ? babyPronouns() : { s: 'they', o: 'them', p: 'their' }, they = pr.s === 'they', cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    // {b} is for lines about the caregiver ("them") and the baby at once: a they-baby is "your baby" there.
    return html.replace(/How’s \{s\} doing/g, they ? 'How are they doing' : 'How’s {s} doing').replace(/\{b’s\}/g, they ? 'your baby’s' : pr.p).replace(/\{b\}/g, they ? 'your baby' : pr.o).replace(/\{([A-Za-z]+)\|([A-Za-z]+)\}/g, (_, a, b) => (they ? a : b))
      .replace(/\{S’s\} got/g, they ? 'They’ve got' : cap(pr.s) + '’s got').replace(/\{s’s\} tried/g, they ? 'they’ve tried' : pr.s + '’s tried').replace(/\{s’s\} already/g, they ? 'they’ve already' : pr.s + '’s already')
      .replace(/\{s’ve\}/g, they ? 'they’ve' : pr.s + '’s').replace(/\{s’d\}/g, pr.s + '’d').replace(/\{s’s\}/g, they ? 'they’re' : pr.s + '’s').replace(/\{S’s\}/g, they ? 'They’re' : cap(pr.s) + '’s')
      .replace(/\{([sop])\}/g, (_, k) => pr[k]).replace(/\{([SOP])\}( CARE CARD)?/g, (_, k, u) => (u ? pr[k.toLowerCase()].toUpperCase() + u : cap(pr[k.toLowerCase()]))); };
  const wrap = (inner, key) => `<div class="quiet-category hub-page ccx ccs eyebrow-raw" data-overview="${CAT}" data-ccx="${key}" style="${typeof yearTheme === 'function' ? yearTheme(CAT) : ''}">${window.CCX_FIX || ''}${typeof monthlyPageHeader === 'function' ? monthlyPageHeader(CAT) : ''}${words(inner)}</div>`;
  const PAGES = { pack, fit, compare, plan, pay, help, ready, card: careCard, backup, start, act, 'hire-family': family };
  const base = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a, q] = p.split(':');
    if (cat === CAT && screen === 'd' && !window.__ccsOld && !window.__ccxOld) {
      if (PAGES[a]) return wrap(PAGES[a](a === 'compare' && q === 'hours' ? 1 : 0), a);
      let m = /^hire-(center|home|nanny|sitter)(?:-(\d))?$/.exec(a || '');
      if (m) { const H = HIRE[m[1]], i = Math.min(+m[2] || 0, H.pages.length - 1); return wrap(H.pages[i]().replace('@@SEG@@', seg(m[1], H.tabs, i)), a); }
      m = /^cand-(center|home|nanny|family|sitter)-(\w+)$/.exec(a || ''); if (m) return wrap(cand(m[1], m[2]), a);
    }
    return base(p);
  };
})();
