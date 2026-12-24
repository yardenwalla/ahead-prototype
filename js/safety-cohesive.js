/* Ahead · Safety, Dec 17 ("cohesive" redesign, to sit with Health, Childcare, Sleep and Development).
   Built from the Dec 17 handoff mocks (four stages + six rooms), with these calls:
   - First setup, Rolling and Pulling up keep their checklist: every step is a row with a tick, grouped into story
     cards. Rows still open Safety's own step pages (one task, two guides: Sleep and Outings keep their links back).
   - Crawling becomes the room-by-room project: six rooms, any order. Each room is a short walk through the room with
     a status on every check (To check / Done / Doesn't apply). Checks are per room: the living-room dresser and the
     bedroom dresser are two checks. When every room's check for an old Crawling step is done, that step counts as
     done too, so Home and the catch-up row keep working.
   - The emergency card keeps the app's wording (Poison Help; 911 for a swallowed battery or magnet).
   - No shopping list yet (an open question for Yarden), and no new step pages: rows without one have no link.
   Styles: css/safety-cohesive.css. window.__sfxOld = true brings back the Nov 19 pages (js/safety-v2.js). */
(function () {
  const CAT = 'Safety';
  const H = () => window.__hub, F = s => H().F(s), SF = () => window.__sf;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const on = () => !window.__sfxOld && SF();

  /* ---------- Drawings (Childcare/Sleep style, Safety ink) ---------- */
  const INK = '#795b2c', SAND = '#f7e6c4', PEACH = '#fbe3d6', CREAM = '#fff6e4', MINT = '#e3efe6';
  const MARKS = '<path d="M80 9l4-7M86 17l8-3M84 27l7 1" stroke-width="2.4"/>';
  const art = body => `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}${MARKS}</svg>`;
  const A = {
    car: () => art(`<path fill="${SAND}" d="M14 52V40l8-16h44l10 16v12Z"/><path d="M22 40h52M30 24l-4 16M60 24l6 16"/><circle cx="28" cy="56" r="7" fill="#fff"/><circle cx="64" cy="56" r="7" fill="#fff"/>`),
    crib: () => art(AHEAD_DRAW.crib(SAND)), dresser: () => art(AHEAD_DRAW.dresser(PEACH)),
    mat: () => art(`<path fill="${PEACH}" d="M10 58l16-20h58L68 58Z"/><circle cx="44" cy="42" r="9" fill="#fff"/><path d="M38 40q6 4 12 0"/><circle cx="76" cy="62" r="4" fill="${SAND}"/>`),
    alarm: () => art(`<circle cx="46" cy="40" r="26" fill="#fff"/><circle cx="46" cy="40" r="15" fill="${SAND}"/><path d="M38 40h16M46 32v16" stroke-width="2.2"/><path d="M28 70h36"/>`),
    house: () => art(`<path fill="${SAND}" d="M18 40 46 16l28 24v30H18Z"/><path d="M38 70V52h16v18"/>`),
    heart: () => art(`<path fill="${PEACH}" d="M43 70C33 64 8 48 9 29 10 10 34 9 43 27 53 8 78 12 79 31c1 18-25 33-36 39Z"/><path d="M22 29q1-7 8-9"/>`),
    cup: () => art(`<path fill="#fff" d="M24 30h36v22a14 14 0 0 1-14 14h-8a14 14 0 0 1-14-14Z"/><path d="M60 36h6a8 8 0 0 1 0 16h-6M30 14q4 6 0 10M42 12q4 6 0 10"/><path fill="${SAND}" d="M24 30h36v8H24Z"/>`),
    drawer: () => art(`<rect x="16" y="18" width="60" height="50" rx="5" fill="${CREAM}"/><path d="M16 42h60M40 30h12M40 54h12"/><circle cx="32" cy="56" r="5" fill="${SAND}"/><path d="M56 60l8-8"/>`),
    gate: () => art(`<rect x="14" y="22" width="64" height="44" rx="4" fill="#fff"/><path d="M26 22v44M38 22v44M50 22v44M62 22v44M14 36h64" /><path fill="${SAND}" d="M10 20h6v48h-6zM76 20h6v48h-6z"/>`),
    water: () => art(`<path fill="${MINT}" d="M46 12C36 28 26 38 26 50a20 20 0 0 0 40 0c0-12-10-22-20-38Z"/><path d="M36 50q0 8 8 10"/>`),
    eyes: () => art(`<path fill="#fff" d="M10 42q36-34 72 0-36 34-72 0Z"/><circle cx="46" cy="42" r="11" fill="${SAND}"/><circle cx="46" cy="42" r="4" fill="${INK}"/>`)
  };
  const SPARK = `<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>`;
  const INFO = `<svg viewBox="0 0 20 20" fill="none" stroke="${INK}" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6v.5" stroke-linecap="round"/></svg>`;
  const icon = n => (typeof hubArt === 'function' ? hubArt(n, CAT) : '');


  /* Dec 21: subpage top cards with no photo use the measured spec (component-spec.md): text column + a 112px topic drawing,
     3.2 line in the Safety ink, cream shapes, a soft sand glow, three + marks. Never a small icon in a circle. */
  const TOP_ART = {
    stairs: `<path d="M10 72h18V58h16V44h16V30h16V16h10" fill="none"/><path d="M10 72h18V58h16V44h16V30h16V16h10v56Z" fill="${CREAM}"/><rect x="18" y="34" width="22" height="24" rx="2" fill="#fff"/><path d="M24 34v24M30 34v24M36 34v24"/>`,
    stove: `<rect x="16" y="10" width="64" height="62" rx="6" fill="${CREAM}"/><path d="M16 30h64"/><circle cx="30" cy="20" r="4" fill="${SAND}"/><circle cx="48" cy="20" r="4" fill="${SAND}"/><circle cx="66" cy="20" r="4" fill="${SAND}"/><rect x="26" y="40" width="44" height="24" rx="4" fill="#fff"/><path d="M34 46h28"/>`,
    sofa: `<path d="M20 34q0-10 10-10h36q10 0 10 10v8H20Z" fill="${CREAM}"/><path d="M10 44q0-8 8-8t8 8v4h44v-4q0-8 8-8t8 8v20H10Z" fill="#fff"/><path d="M26 54h44M16 64v8M80 64v8"/>`,
    crib: AHEAD_DRAW.crib(SAND),
    bath: `<path d="M10 40h76l-6 20a10 10 0 0 1-10 8H26a10 10 0 0 1-10-8Z" fill="#fff"/><path d="M20 40V20a8 8 0 0 1 15-4"/><path d="M30 22l6 4"/><path d="M24 68l-4 6M72 68l4 6"/><path d="M18 48q8-4 15 0t15 0 15 0 15 0" fill="none"/><circle cx="62" cy="30" r="5" fill="${SAND}"/><circle cx="74" cy="24" r="3.5" fill="${SAND}"/>`,
    sun: `<path d="M8 72q20-16 40-4t40-6v10Z" fill="${MINT}"/><circle cx="48" cy="34" r="14" fill="${SAND}"/><path d="M48 10v6M48 52v4M24 34h6M66 34h6M31 17l4 4M61 47l4 4M65 17l-4 4M35 47l-4 4"/>`,
    seat: `<path d="M30 10h26q10 0 11 10l3 30H26q-6-26 4-40Z" fill="${CREAM}"/><path d="M22 50h52q6 0 6 6v8q0 6-6 6H28q-10 0-10-12 0-8 4-8Z" fill="${SAND}"/><path d="M40 16v34M54 16v34"/><rect x="38" y="28" width="18" height="8" rx="3" fill="#fff"/><path d="M47 50v14"/>`,
    window: `<rect x="18" y="8" width="60" height="58" rx="4" fill="#fff"/><path d="M48 8v58M18 37h60"/><path d="M24 30q8-8 18 0M54 30q8-8 18 0" /><rect x="12" y="66" width="72" height="7" rx="3" fill="${SAND}"/>`,
    phone: `<rect x="28" y="8" width="40" height="66" rx="8" fill="#fff"/><path d="M42 66h12"/><path d="M38 26q0-4 4-4h3l3 7-3 3q2 5 7 7l3-3 7 3v3q0 4-4 4-21-2-20-20Z" fill="${SAND}"/>`
  };
  let topN = 0;
  const topDraw = k => { const body = TOP_ART[k]; if (!body) return icon(k); const id = 'sfg' + (++topN % 9);
    return `<svg class="sf-top-art" viewBox="16 18 168 168" aria-hidden="true"><defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs>`
      + `<g filter="url(#${id})" opacity=".95"><circle cx="96" cy="110" r="60" fill="#ecd29b"/><circle cx="128" cy="84" r="40" fill="#f3e0b8"/><circle cx="72" cy="134" r="36" fill="#e2c07f"/></g>`
      + `<g transform="translate(100 104) scale(1.85) translate(-48 -42)" fill="none" stroke="${INK}" stroke-width="1.73" stroke-linecap="round" stroke-linejoin="round">${body}</g>`
      + `<g stroke="${INK}" stroke-width="2.6" stroke-linecap="round"><path d="M36 54v12M30 60h12"/><path d="M168 132v10M163 137h10"/><path d="M156 36v8M152 40h8"/></g></svg>`; };
  const topHead = (eyebrow, h1, lead, art) => `<section class="hero sftop"><div class="sftop-copy"><div class="eyebrow">${F(eyebrow)}</div><h1>${F(h1)}</h1><p>${F(lead)}</p></div><span class="sftop-art">${topDraw(art)}</span></section>`;
  /* ---------- Pieces ---------- */
  const PH = n => `assets/safety/steps/${n}.jpg`;
  // Pins were placed on the full 4:3 photo. Shown at 3:2 (object-fit: cover), the top and bottom 5.6% are cropped off.
  const fit = y => Math.max(4, Math.min(96, (y - 5.56) / 0.8889));
  const pins = list => (list || []).map(([label, x, y0, side, go]) => { const y = fit(y0); return go
    ? `<button class="pin pin-${side}" style="left:${x}%;top:${y}%" onclick="${go}"><i></i><span>${F(label)}</span></button>`
    : `<span class="pin pin-${side}" style="left:${x}%;top:${y}%"><i></i><span>${F(label)}</span></span>`; }).join('');
  const photo = (src, alt, list) => `<figure class="photo"><img src="${src}" alt="${esc(F(alt))}" loading="lazy">${pins(list)}</figure>`;
  // Two photos side by side. mark: 'ok'/'no' adds ✓ or ✕; '' keeps a neutral caption (two right answers at two ages).
  const pair = (items, tall) => `<div class="pair${tall ? ' tall' : ''}">${items.map(([src, alt, t, sub, mark]) => `<figure><img src="${src}" alt="${esc(F(alt))}" loading="lazy"><figcaption>${mark ? `<i class="${mark}" aria-hidden="true">${mark === 'ok' ? '✓' : '✕'}</i>` : ''}<b>${F(t)}</b>${sub ? `<small>${F(sub)}</small>` : ''}</figcaption></figure>`).join('')}</div>`;
  const corner = d => `<div class="corner">${d}</div>`;
  const link = (t, go) => `<button class="link" onclick="${go}"><span>${F(t)}</span><b>›</b></button>`;
  // Dec 18: a row in a list of icon rows gets an icon too, so the list lines up.
  const ilink = (ic, t, go) => `<button class="link step" onclick="${go}"><span class="linkart">${icon(ic)}</span><span>${F(t)}</span><b>›</b></button>`;
  const feature = (kind, d, label, h, p, l) => `<section class="card feature ${kind}"><div class="spot">${d}</div><div class="copy"><div class="eyebrow">${label}</div><h2>${F(h)}</h2><p>${F(p)}</p>${l ? link(l[0], l[1]) : ''}</div></section>`;
  const nextCard = (when, h, p, go) => `<button class="next" onclick="${go}"><small>${F(when)}</small><strong>${F(h)}</strong><p>${F(p)}</p><b>›</b></button>`;
  const note = html => `<div class="note">${INFO}<p>${html}</p></div>`;

  /* ---------- Stage pages: story cards whose rows are the checklist ---------- */
  // Row names fit one line on a 390px phone; each keeps its step page's key words.
  const ROW = { cribspot: ['Keep cords from the crib', 'Their loops can reach inside'], changing: ['Set up the changing spot', 'Supplies close by, and a hand on {o}'], gear: ['Check swings and bouncers', 'Handy for a few minutes. Never for sleep.'],
    seat: [null, 'Rear-facing, and snug enough to pass the pinch test'], sleep: [null, 'A fitted sheet, and nothing else'],
    small: [null, 'If it fits through a toilet-paper tube, it goes up high'], kitchen: ['Lock the stove and oven', 'To {o}, a knob is a toy that turns'],
    swaddle: ['Stop swaddling', 'A light sack, nothing weighted'], bassinet: ['Move to the crib', 'Or at its weight limit'], bags: ['Put visitors’ bags up high', 'They often hold medicines'],
    mattress: ['Lower the crib mattress', 'See the crib’s manual'], mattress2: ['Lower the mattress fully', 'The lowest setting it has'], windows: ['Add window stops', 'So they open 4 inches at most'] };
  // Rows open their how-to page (chevron). Marking done lives on that page ("Mark as done"), never on the row,
  // per the design system's tapping rule; once marked, the chevron becomes a quiet "✓ Done".
  // Dec 18: no icon twice on one page (bassinet and mattress both used the crib).
  const ICO = { bassinet: 'moon' };
  function tickRows(ids) {
    const sf = SF();
    return ids.map(id => { const x = sf.STEP[id], st = sf.status(id), t = (ROW[id] || [])[0] || x.rt || x.t;
      return `<button class="link step${st ? ' is-' + st : ''}" onclick="${sf.open(id)}"><span class="linkart">${icon(ICO[id] || x.i)}</span><span>${F(t)}</span>${st === 'done' ? '<em class="donechip">✓ Done</em>' : st === 'na' ? `<em class="donechip na">${F('Doesn’t apply')}</em>` : '<b>›</b>'}</button>`; }).join('');
  }
  // Dec 24 (Yarden): two cards in a row never share a format. A photo beside the words, or a photo on each row.
  const storyP = (h, p, src, alt, pos, ids) => `<section class="card sidepic"><h2>${F(h)}</h2><p>${F(p)}</p><img src="${src}" alt="${esc(F(alt))}" loading="lazy" style="object-position:${pos}">${ids ? tickRows(ids) : ''}</section>`;
  function photoRows(list) {
    const sf = SF();
    return `<div class="rows qrows">${list.map(([id, src, pos, sub]) => { const st = sf.status(id), x = sf.STEP[id], t = (ROW[id] || [])[0] || x.rt || x.t;
      return `<button class="r${st ? ' is-' + st : ''}" onclick="${sf.open(id)}"><img class="qph" src="${src}" alt="" loading="lazy" style="object-position:${pos}"><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span>${st === 'done' ? '<em class="donechip">✓ Done</em>' : st === 'na' ? `<em class="donechip na">${F('Doesn’t apply')}</em>` : '<span class="chev">›</span>'}</button>`; }).join('')}</div>`;
  }
  const story = (h, p, device, ids, extra = '') => `<section class="card"><h2>${F(h)}</h2>${p ? `<p>${F(p)}</p>` : ''}${device || ''}${ids ? tickRows(ids) : ''}${extra}</section>`;
  const storyC = (h, p, d, ids, extra = '') => `<section class="card"><h2>${F(h)}</h2>${corner(d)}${p ? `<p>${F(p)}</p>` : ''}${ids ? tickRows(ids) : ''}${extra}</section>`;

  function roomTiles(mode, h, p) {
    const tiles = (mode === 'crawl' ? ['stairs', 'living', 'kitchen', 'bedrooms', 'bathroom', 'outside'] : ROOM_ORDER).map(k => { const r = ROOMS[k], [d, of] = roomCount(k, mode);
      return `<button class="room" onclick="openPage('chg:Safety:d:room:${k}${mode === 'stand' ? '@stand' : ''}')"><span class="ric">${icon(r.icon)}</span><i class="rchev">›</i><b>${F(r.name)}</b><small>${F(mode === 'stand' ? r.standLine : r.line)}</small><em>${mode === 'crawl' ? (roomDone(k) ? F('Done') + ' ✓' : '') : !of ? F('Doesn’t apply') : d === of ? F('All done') + ' ✓' : d ? `${d} of ${of} done` : `${of} ${mode === 'stand' ? 'new ' : ''}${of === 1 ? 'check' : 'checks'}`}</em></button>`; }).join('');
    return `<section class="card"><h2>${F(h)}</h2><p>${F(p)}</p><div class="rooms">${tiles}</div></section>`;
  }
  const said = k => typeof answers !== 'undefined' && answers[k] === 'Yes';
  const HERO_IMG = { setup: { src: 'assets/safety/setup-sack.jpg', alt: 'A baby asleep on his back in a sleeveless sleep sack, in a bare crib with only a fitted sheet' },
    reaching: { src: 'assets/safety/rolling-clear.jpg', alt: 'A smiling baby on his tummy on a plain play mat, with only a soft rattle nearby on a clear floor' },
    rolling: { src: 'assets/safety/crawling-safe.jpg', alt: 'A baby crawling across a clear floor toward stairs closed off with a gate, past a latched cabinet and a covered outlet' },
    pulling: { src: 'assets/safety/pulling-sofa.jpg', alt: 'A baby standing at the sofa, holding the cushion edge, with a parent’s hand close by and a cleared round-edged coffee table' } };
  function hero(key, eyebrow, h1, lead, pinsOverride) {
    const ph = SF().SF_PHOTO[key], sf = SF();
    const list = pinsOverride || ph.spots.map(([id, label, x, y, side]) => [(sf.status(id) === 'done' ? '✓ ' : '') + label, x, y, side, sf.open(id)]);
    return `<section class="hero">${SPARK}<div class="herocopy"><div class="eyebrow">${F(eyebrow)}</div><h1>${F(h1)}</h1><p>${F(lead)}</p></div><figure class="photo heroimage"><img src="${(HERO_IMG[key] || ph).src}" alt="${esc((HERO_IMG[key] || ph).alt)}">${pins(list)}</figure></section>`;
  }
  const helpBtn = () => `<button class="r" onclick="openPage('chg:Safety:d:help')"><span class="ic sos">${icon('steth')}</span><span class="t"><b>${F('If something goes wrong')}</b><small>${F('911, Poison Help and choking first aid')}</small></span><b class="chev">›</b></button>`;
  const helpRow = (extra = '') => `<section class="card slim"><div class="rows">${extra}${helpBtn()}</div></section>`;
  const emergency = helpRow;
  const hk = k => ((window.HSK_KIT || { A: {} }).A[k] || '').replace(/#205b42/gi, INK);
  function helpPage() {
    const m = typeof actualMonth === 'function' ? actualMonth() : 0;
    const b = topHead('If something goes wrong', 'Here’s who to call.', 'Keep these handy. You’ll probably never need them.', 'phone')
      + `<section class="card urgent"><h2>${F('Call 911 now.')}</h2>${corner(hk('siren'))}<p>${F('If {s} can’t breathe, turns blue, won’t wake up or has a seizure.')}</p></section>`
      + `<section class="card"><h2>${F('Choking?')}</h2>${corner(hk('whoop'))}<p>${F(m >= 12 ? 'Can’t cough, cry or breathe? Have someone call 911. Give 5 back blows, then 5 belly thrusts. Repeat until it’s out.' : 'Can’t cough, cry or breathe? Have someone call 911. Give 5 back blows, then 5 chest thrusts. Repeat until it’s out.')}</p>${link(m >= 12 ? 'Choking first aid for a child' : 'Infant choking first aid, step by step', "openPage('chg:Feeding:safe')")}</section>`
      + `<section class="card urgent"><h2>${F('Go to the ER now.')}</h2>${corner(hk('hosp'))}<p>${F('If {s} might have swallowed a button battery or magnet, even if {s} {seem|seems} fine.')}</p></section>`
      + `<section class="card"><h2>${F('Swallowed something else?')}</h2>${corner(hk('med'))}<p>${F('Medicine, a cleaner, a plant? Call Poison Help, any time, day or night.')}</p><a class="link" href="tel:18002221222"><span>${F('Call 1‑800‑222‑1222')}</span><b>›</b></a></section>`;
    return `<div class="quiet-category hub-page hub-detail" data-overview="Safety" style="${yearTheme('Safety')}">${typeof detailPageTop === 'function' ? detailPageTop('Safety') : ''}<div class="sfx">${b}</div></div>`;
  }
  const whatif = (q, a) => `<p class="whatif"><b>${F(q)}</b> ${F(a)}</p>`;
  // Crawling's "big things": the three fixes that matter most, each opening the room where it's checked off
  // (so a step is only ever marked in one place). Done shows once every room's check for it is done.
  function bigRows(list) {
    const sf = SF();
    return `<div class="rows">${list.map(([id, t, sub, room]) => { const s = sf.status(id);
      return `<button class="r${s ? ' is-' + s : ''}" onclick="openPage('chg:Safety:d:room:${room}')"><span class="ic">${icon(sf.STEP[id].i)}</span><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span>${s === 'done' ? '<span class="donechip">✓ Done</span>' : '<b class="chev">›</b>'}</button>`; }).join('')}</div>`;
  }
  // Each stage tells one story (Dec 18, with Yarden's outside review):
  // First setup: you don't need to babyproof the whole house yet. Rolling: he won't stay where you put him.
  // Crawling: seeing your home through his eyes. Pulling up: the same rooms, a new height.
  const Y = y => +(y * 0.8889 + 5.56).toFixed(1), ST = k => `openPage('chg:Safety:d:step:${k}')`, RM = k => `openPage('chg:Safety:d:room:${k}')`;
  const BODY = {
    setup: () => hero('setup', 'First setup · From birth', 'Ready to bring {o} home?', 'No need to babyproof the whole house yet. A few little spots are all {s} {need|needs}.', [['Bare crib', 15, Y(84), 'r', ST('sleep')], ['Cordless shade', 88, Y(10), 'l', ST('cribspot')], ['Supplies in reach', 10, Y(18), 'r', ST('changing')]])
      + storyC('First, the ride home.', '{P} very first car ride. A snug, rear-facing seat gets {o} home.', A.car(), ['seat'])
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Asleep when you get home?', 'Move {o} to {p} crib as soon as you can. Car seats are for the car.')
      + story('Then, somewhere to sleep.', '{P} bed might look a little bare. That’s exactly how you want it.',
        pair([[PH('sleep-before'), 'A crib with a bumper, a quilt, a pillow and stuffed toys', 'Looks cozy', 'But too much inside', 'no'], [PH('sleep-after'), 'The same crib, bare, with just a fitted sheet', 'Just right', 'Firm, flat and empty', 'ok']]), ['sleep', 'cribspot'])
      + storyC('You’ll change a lot of diapers.', 'Even newborns wiggle. Keep a hand on {o} whenever {s’s} up high.', A.mat(), ['changing', 'gear'])
      + feature('peach', A.house(), 'A LITTLE HEADS UP', 'Still in nesting mode?', 'Furniture straps and cordless blinds are easier to sort before {s} {move|moves}.', ['Start babyproofing early', "openPage('safety-stage:rolling')"]),
    reaching: () => hero('reaching', 'Rolling · Often 3–6 months', said('roll') ? 'Now {s’s} rolling.' : '{S} won’t stay put for long.', said('roll') ? 'Look at {o} go. A few changes keep the floor and crib safe.' : 'That first roll has a way of catching you by surprise. A few changes are worth making now.', [['Firm, flat mat', 82, Y(64), 'l', ST('small')], ['Clear floor', 64, Y(80), 'l', ST('small')]])
      + story('Time to free those little arms.', 'As soon as {s} {start|starts} trying to roll, it’s time to say goodbye to the swaddle.',
        pair([[PH('swaddle-before'), 'A baby asleep on their back, swaddled with arms in', 'Swaddle', 'Until then', ''], [PH('swaddle-after'), 'The same baby in a sleep sack, arms free', 'Sleep sack', 'From then on', '']]), ['swaddle'])
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Rolled over in {p} sleep?', 'Turn {o} onto {p} back if you notice. Once {s} {roll|rolls} both ways, {s} can stay put.')
      + storyP('{S} might need a bigger bed, too.', 'Many bassinets aren’t made for rolling. Check yours.', PH('bassinet-after'), 'A crib beside the parents’ bed', '0% 62%', ['bassinet', 'mattress'])
      + story('The floor is {p} new favorite spot.', 'It’s the safest place to practice. Just check what’s within rolling distance.', photoRows([['small', PH('small-hero'), '50% 50%', 'Cords, coins and remotes.'], ['bags', PH('bags-after'), '60% 12%', 'They often hold medicines.']]), null),
    rolling: () => {
      const go = k => `openPage('chg:Safety:d:room:${k}')`;
      return hero('rolling', 'Crawling · Often 6–9 months', said('crawl') ? 'Now {s’s} on the move.' : 'It looks different down here.', 'Get down to {p} level, and you’ll start to see what {s} {see|sees}.',
        [['Gate at the stairs', 57, Y(14), 'r', go('stairs')], ['Cabinet latch', 11, Y(22), 'r', go('kitchen')], ['Outlet cover', 93, Y(45), 'l', go('living')]])
        + roomTiles('crawl', 'Not sure where to begin?', 'Start with the stairs, furniture that could tip over and anything dangerous within reach.')
        + feature('gtk', A.water(), 'GOOD TO KNOW', 'Even a little water counts.', 'Buckets and toilets count, too. Stay within arm’s reach near any water.');
    },
    pulling: () => hero('pulling', 'Pulling up · Often 9 months+', said('pullUp') ? 'Now {s’s} pulling up.' : 'Look who’s getting taller.', 'The sofa is a handrail now, and the coffee table is a lookout.', [['Wall strap', 95, Y(22), 'l', RM('living')], ['Clear tabletop', 95, Y(44), 'l', RM('kitchen')]])
      + story('Time to lower {p} little bed.', 'Before {s} {start|starts} pulling up, move the mattress all the way down.',
        pair([[PH('crib-step1'), 'A crib with the mattress one step down', 'One step down', 'Before sitting', ''], [PH('crib-lowest'), 'The same crib with the mattress on its lowest setting', 'All the way down', 'Before pulling up', '']]), ['mattress2'])
      + storyC('Remember that tour of your home?', 'Look a little higher. Hot drinks, cords and tablecloths are in reach now.', A.eyes(), ['windows', 'kitchen'],
        ilink('cup', 'Move hot drinks and cords up high', "openPage('chg:Safety:d:room:kitchen');openAt('It’s not just')") + ilink('dresser', 'Recheck the furniture straps', "openPage('chg:Safety:d:step:anchor')"))
      + feature('gtk', A.house(), 'GOOD TO KNOW', 'A screen keeps bugs out.', 'It won’t stop a fall. That’s what window stops are for.')
  };
  const NEXT = {
    setup: ['Next · Rolling', 'That wiggle is going somewhere.', 'What to change before {p} first roll.', 'reaching'],
    reaching: ['Next · Crawling', 'Soon, {s’ll} have places to go.', 'Time to see your home a little differently.', 'rolling'],
    rolling: ['Next · Pulling up', 'Just when you’d covered it all…', '{S’s} about to discover a whole new height.', 'pulling']
  };

  function stagePage(selected) {
    const sf = SF(), h = H(), live = typeof isCurrent !== 'function' || isCurrent();
    const now = sf.group(typeof safetyStageNow === 'function' ? safetyStageNow() : 'setup');
    const key = sf.group(sf.STAGES.some(s => s.key === sf.group(selected)) ? selected : now);
    const i = Math.max(0, sf.STAGES.findIndex(s => s.key === key)), nowI = sf.STAGES.findIndex(s => s.key === now);
    // Register the stages (Preview card, "Make this his stage", QA) the way every guide does; draw Sleep-style tabs that fit.
    h.pills('Safety by movement', sf.STAGES.map((st, j) => ({ label: st.label, age: st.age, on: j === i, now: live && j === nowI, onclick: `openPage('safety-stage:${st.key}')`, change: typeof stageCanChange === 'function' && stageCanChange('Safety', j, nowI) ? `hubChangeStage('Safety',${j})` : '' })), 'Safety');
    const pills = `<nav class="tabs st-pills" aria-label="${F('Safety stages')}">${sf.STAGES.map((st, j) => `<a role="button" tabindex="0" class="${j === i ? 'active' : ''}${live && j === nowI ? ' is-now' : ''}" onclick="openPage('safety-stage:${st.key}')"${j === i ? ' aria-current="page"' : ''}>${F(st.label)}</a>`).join('')}</nav>`;
    let b = BODY[key]();
    // Joined later, or skipped a stage? One quiet row back to the earliest stage with steps still open.
    let catchup = '';
    if (live && i === nowI) {
      const START = { setup: 0, reaching: 3, rolling: 6, pulling: 9 };
      let joinMo = 0; try { if (profile.joined && profile.dob) joinMo = (parse(profile.joined) - parse(profile.dob)) / 864e5 / 30.44; } catch (e) {}
      const left = sf.STAGES.slice(0, i).filter(s2 => (START[s2.key] ?? 0) >= joinMo - 0.5).map(s2 => [s2, s2.ids.filter(x => !sf.status(x)).length]).filter(x => x[1]);
      if (left.length) { const n = left.reduce((t, x) => t + x[1], 0);
        catchup = `<button class="r" onclick="openPage('safety-stage:${left[0][0].key}')"><span class="ic">${icon('shield')}</span><span class="t"><b>${F('Review earlier safety checks')}</b><small>${F('From the stages before this one')}</small></span><b class="chev">›</b></button>`; }
    }
    // One done button, like Sleep's "He's on two naps now": telling Ahead about the move changes what Safety shows.
    const NOW = { reaching: ['roll', '{S’s} rolling now'], rolling: ['crawl', '{S’s} crawling now'], pulling: ['pullUp', '{S’s} pulling up now'] }[key];
    b += helpRow(catchup);
    if (live && i === nowI && NOW && !said(NOW[0])) b += `<button class="donebtn" onclick="setAnswer('${NOW[0]}','Yes')">${F(NOW[1])}</button>`;
    const nx = NEXT[key];
    if (nx) b += nextCard(nx[0], nx[1], nx[2], `openPage('safety-stage:${nx[3]}')`);
    return `<div class="quiet-category hub-page" data-overview="Safety" data-safety-stage="${key}" style="${yearTheme('Safety')}">${typeof monthlyPageHeader === 'function' ? monthlyPageHeader('Safety') : ''}<div class="sfx">${pills}${b}</div></div>`;
  }

  /* ---------- Rooms ---------- */
  // Each check: key, title, line, icon, step page (or null), link text. shared: the check is the same physical thing
  // as a First setup step (his crib), so it uses that step's own status.
  const ROOMS = {
    living: { name: 'Living room', icon: 'sofa', line: 'Floors and furniture', eyebrow: 'Babyproofing · Living room',
      h1: 'Start where {s} {play|plays}.', lead: 'Lie on the rug for a minute. It’s a whole new room down there.',
      standH: 'Look again, a little higher.', standNext: 'Two new things at table height.', standLine: 'Windows and tables', standP: 'If {s} can see over it, {s} can grab it.',
      stand: [['swindows', 'Windows and blinds', 'Add stops so they open 4 inches at most. Go cordless.', 'window', 'windows', '', 'stand'],
        ['tops', 'The coffee table', 'Mugs, candles and remotes slide back, or move up a shelf.', 'cup', null, '', 'stand']],
      cards: [
        { h: 'First, what’s on the floor.', device: () => photo(PH('small-risk'), 'Coins and a TV remote on the floor next to a baby’s play mat', [['Coins', 46, 76, 'l'], ['Remote batteries', 76, 62, 't']]),
          rows: [['small', 'Under the sofa', 'Coins and batteries love it under there. Check remote covers are screwed shut.', 'coin', 'small', 'Small things to look for', 'shared'],
            ['outlets', 'Outlets and cords', 'Right at {p} eye level. Covers {s} can’t pull out, and cords tucked away.', 'plug', 'outlets', 'Choosing outlet covers'],
            ['heat', 'Fireplace and heaters', 'Warm and fascinating. Block them off, and move sharp-edged tables aside.', 'thermo']] },
        { h: 'Then, anything {s} could pull on.', rows: [['anchor', 'Furniture and TVs', '{S’ll} use them to pull up. Strap them to the wall, even the heavy ones.', 'dresser', 'anchor', 'How to anchor them'],] }],
      next: ['Next · Stairs & doors', 'Where could {s} go next?', 'Probably straight for the stairs.', 'stairs'] },
    stairs: { name: 'Stairs & doors', icon: 'stairs', line: 'Gates and latches', eyebrow: 'Babyproofing · Stairs & doors',
      h1: 'Where shouldn’t {s} go?', lead: 'Crawlers find the stairs fast, usually before the gate arrives.',
      standH: 'Give the gates a shake.', standNext: 'One quick check and you’re done.', standLine: 'A gate check', standP: 'Now {s} can grab the gate and rattle it.',
      stand: [['gcheck', 'The gates, again', 'Give each one a good shake. It should stay put and stay latched.', 'gate', 'gates', '', 'stand']],
      cards: [
        { h: 'Start at the stairs.', p: 'One gate up top, and one at the bottom.', device: () => pair([[PH('gates-ok'), 'A gate screwed into the wall at the top of the stairs', 'Screwed in', 'Top or bottom', 'ok'], [PH('gates-no'), 'A pressure gate wedged between walls', 'Pressure gate', 'Never at the top', 'no']], true),
          rows: [['gtop', 'Top of the stairs', 'Screw it into the wall here. A pressure gate can give way.', 'stairs', 'gates', 'Choosing a stair gate'],
            ['gbottom', 'Bottom of the stairs', 'Either kind works here. Fit it the way the box says.', 'gate', 'gates', 'Choosing a stair gate']] },
        { gtk: ['heart', 'It only works when it’s shut.', 'Older kids and visitors forget. A quick reminder at the gate helps.'] },
        { h: 'Some rooms can just stay shut.', rows: [['doors', 'Laundry, garage and more', 'The simplest fix: a closed door, with a knob cover {s} can’t turn.', 'lock', 'storage', 'Closing off rooms'],
            ['rails', 'Railings and landings', 'Babies squeeze through gaps you’d never expect. Block them off.', 'shield']] }],
      next: ['Next · Kitchen', 'Now, the kitchen.', 'The room with the most to open.', 'kitchen'] },
    kitchen: { name: 'Kitchen', icon: 'stove', line: 'Cabinets and the oven', eyebrow: 'Babyproofing · Kitchen',
      h1: 'Little hands, busy kitchen.', lead: '{S’ll} head straight for the cupboard with the pots in it.',
      standH: 'Up to the stovetop.', standNext: 'Two new things at counter height.', standLine: 'The stove and counter', standP: 'Knobs and pot handles are right at {p} height now.',
      standDevice: () => pair([[PH('kitchen-before'), 'A stove with bare knobs and a pot handle sticking out', 'Bare knobs', 'Easy to turn', 'no'], [PH('kitchen-after'), 'The same stove with knob covers, an oven lock and the pot handle turned in', 'Covers and a lock', 'Handles turned in', 'ok']], true),
      stand: [['stove', 'The stove and oven', 'Knob covers, an oven lock, and a bracket so it can’t tip.', 'stove', 'kitchen', '', 'stand'],
        ['edges', 'The counter edge', 'Knives and the kettle cord, pushed well back from the edge.', 'pot', null, '', 'stand']],
      cards: [
        { h: 'Start with the low cupboards.', device: () => pair([[PH('storage-before2'), 'A low kitchen cabinet left open with cleaners and dishwasher pods inside', 'No latch', 'Opens with a tug', 'no'], [PH('storage-after2'), 'The same cabinet closed with a child latch across the handles', 'Latched', 'Stays shut', 'ok']], true),
          rows: [['sink', 'Under the sink', 'Cleaners and detergent pods go up high, in their own bottles.', 'lock', 'storage', 'What to lock away'],
            ['drawers', 'Knives and drawers', 'Latch any drawer with knives, foil or plastic bags.', 'shield', 'storage', 'What to lock away']] },
        { gtk: ['drawer', 'One drawer just for {o}.', 'Fill a low drawer with plastic bowls and wooden spoons. {S} {get|gets} to explore, and the rest stays shut.'] },
        { h: 'Then, anything that dangles.', p: '{S’ll} pull on anything that hangs over an edge. The stove comes later, once {s} can stand.',
          rows: [['hot', 'Hot drinks and cords', 'Push mugs back from the edge, and keep appliance cords out of reach.', 'cup'],
            ['magnets', 'Fridge magnets', 'Move the small ones higher. Swallowed magnets are an emergency.', 'fridge']] }],
      next: ['Next · Bedrooms', 'Then, the bedrooms.', 'Yours counts too, if {s} {nap|naps} there.', 'bedrooms'] },
    bedrooms: { name: 'Bedrooms', icon: 'crib', line: 'Cribs and dressers', eyebrow: 'Babyproofing · Bedrooms',
      h1: 'Every room {s} {sleep|sleeps} in.', lead: 'The nursery’s probably ready. Yours, and anywhere {s} {nap|naps}, count too.',
      standH: 'Up to the windowsill.', standNext: 'Two quick ones up here.', standLine: 'Windows and tops', standP: 'Windowsills and dresser tops are in reach now.',
      stand: [['swindows', 'Windows', 'Add stops so they open 4 inches at most. Keep furniture away.', 'window', 'windows', '', 'stand'],
        ['tops', 'Dresser and changing table', 'Creams, coins and hair ties go in a drawer.', 'dresser', null, '', 'stand']],
      cards: [
        { h: 'Start where {s} {sleep|sleeps}.', device: () => cribDiagram(),
          rows: [['crib', '{P} crib', 'A firm, flat mattress and a fitted sheet. That’s it.', 'crib', 'sleep', 'Setting up a bare crib', 'shared'],
            ['cribspot', 'Cords near the crib', 'Cordless blinds, and the monitor and its cord 3 feet away.', 'cord', 'cribspot', 'Keeping cords away', 'shared']] },
        { h: 'Now look around the room.', rows: [['anchor', 'Dressers and shelves', 'Strapped to the wall, with nothing tempting on top to climb for.', 'dresser', 'anchor', 'How to anchor them'],
            ['bedside', 'Your bedside', 'Medicines, coins and batteries tend to land here. Move them up high.', 'bag']] }],
      next: ['Next · Bathroom', 'Even when it’s not bath time.', 'The one room to keep shut.', 'bathroom'] },
    bathroom: { name: 'Bathroom', icon: 'bath', line: 'Water and medicines', eyebrow: 'Babyproofing · Bathroom',
      h1: 'The best fix is a shut door.', lead: 'When you step out, close it behind you so {s} can’t get in.',
      standH: 'Hello, bathroom counter.', standNext: 'Just the counter this time.', standLine: 'The counter', standP: 'Whatever’s left out, {s} can reach now.',
      stand: [['counter', 'The counter and sink', 'Razors, medicines and hair tools off the counter, every time.', 'shield', null, '', 'stand']],
      cards: [
        { h: 'Even a little water matters.', device: () => pair([[PH('pool-before'), 'A bathroom with the toilet lid up and a bucket of water on the floor', 'Lid up, bucket full', 'Easy to reach', 'no'], [PH('pool-after'), 'The same bathroom with the toilet lid locked and no bucket', 'Lid locked', 'Bucket put away', 'ok']], true),
          rows: [['door', 'The bathroom door', 'A knob cover, or a latch up where {s} can’t reach.', 'lock', 'pool', 'Keeping water out of reach'],
            ['toilet', 'The toilet', 'A lid lock. Babies can drown in an inch or two of water.', 'bath', 'pool', 'Keeping water out of reach'],
            ['tub', 'Tubs and buckets', 'Empty them as soon as bath time’s over.', 'drop']] },
        { h: 'And how hot is the tap?', device: () => `<div class="bignum"><span class="ic">${icon('thermo')}</span><div><strong>120°F</strong><small>${F('The hottest your tap should run.')}</small></div></div>`,
          rows: [['heater', 'Turn down the water heater', 'Then test the bath with your wrist before {s} {get|gets} in.', 'thermo']] },
        { h: 'And what’s in the cupboards?', rows: [['meds', 'Medicines and toiletries', 'Up high and locked. Child-resistant caps only slow {o} down.', 'lock', 'storage', 'What to lock away'],
            ['dryers', 'Hair dryers and razors', 'Unplug and put them away after every use.', 'plug']] }],
      next: ['Next · Outside & water', 'And outside the house.', 'Doors, drop-offs and water {s} could reach.', 'outside'] },
    outside: { name: 'Outside & water', icon: 'sun', line: 'Doors and pools', eyebrow: 'Babyproofing · Outside',
      h1: 'Where could {s} get to?', lead: 'Think about where {s} could go on {p} own, not just where you play.',
      standH: 'Check the latches.', standNext: 'Last stop: the latches.', standLine: 'Latches', standP: 'Latches that were out of reach may not be now.',
      stand: [['latch', 'Gate and door latches', 'High enough that {s} can’t open them, especially the pool gate.', 'lock', 'pool', '', 'stand']],
      cards: [
        { h: 'Can {s} get out alone?', rows: [['exits', 'Outside and garage doors', 'Latched, so {s} can’t slip out behind you.', 'home'],
            ['balcony', 'Balconies and decks', 'Doors shut, and nothing near the railing {s} could climb.', 'shield']] },
        { h: 'Now, anywhere there’s water.', device: () => poolDiagram(),
          rows: [['pool', 'A pool or spa', 'A fence at least 4 feet high on all four sides, with a gate that closes and latches by itself.', 'drop', 'pool', 'Keeping water out of reach'],
            ['water', 'Other water', 'Wading pools, buckets, ponds and hot tubs. Empty, cover or lock them.', 'cup']] },
        { gtk: ['water', 'Even with a fence.', 'Stay close enough to touch {o} whenever {s’s} near water.'] },
        { h: 'Then, where {s’ll} play.', rows: [['yard', 'The yard', 'Lock away garden chemicals and tools, and pick up small things first.', 'leaf']] }],
      next: ['Next · from about 9 months', 'That’s the whole house.', 'Next, {s’ll} pull up and reach higher.', 'stage:pulling'] }
  };
  const ROOM_ORDER = ['living', 'stairs', 'kitchen', 'bedrooms', 'bathroom', 'outside'];
  // Old Crawling steps that the rooms now cover: done once every room's check for it is done.
  const LEGACY = ['gates', 'anchor', 'storage', 'outlets', 'pool'];

  const cribDiagram = () => `<figure class="diagram" role="img" aria-label="${esc(F('Keep the monitor and its cord at least 3 feet from the crib.'))}"><svg viewBox="0 0 320 112" aria-hidden="true">
    <g stroke="${INK}" fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(14 10)">${AHEAD_DRAW.crib(SAND)}</g><g transform="translate(214 10)">${AHEAD_DRAW.monitor(SAND)}</g><path d="M116 56h106M124 49l-8 7 8 7M214 49l8 7-8 7"/></g>
    <text x="169" y="42" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="17" fill="${INK}">${esc(F('3 feet or more'))}</text>
    <text x="62" y="104" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="700" font-size="12.5" fill="#3c4540">${esc(F('Crib'))}</text>
    <text x="262" y="104" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="700" font-size="12.5" fill="#3c4540">${esc(F('Monitor and cord'))}</text></svg></figure>`;
  const poolDiagram = () => `<figure class="diagram" role="img" aria-label="${esc(F('A fence on all four sides keeps the pool apart from the house, with a gate that closes and latches by itself.'))}"><svg viewBox="0 0 320 132" aria-hidden="true">
    <path d="M30 72 50 54l20 18v22H30Z" fill="#fff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <text x="50" y="112" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="700" font-size="12.5" fill="#3c4540">${esc(F('House'))}</text>
    <rect x="120" y="16" width="182" height="96" rx="10" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 5"/>
    <rect x="142" y="34" width="138" height="60" rx="14" fill="#cfe7ea"/><text x="211" y="69" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="14" fill="#2f5a63">${esc(F('Pool'))}</text>
    <rect x="114" y="52" width="12" height="26" rx="3" fill="${INK}"/><text x="108" y="70" text-anchor="end" font-family="Figtree,sans-serif" font-weight="700" font-size="12" fill="${INK}">${esc(F('Gate'))}</text>
    <text x="211" y="128" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="700" font-size="12.5" fill="#3c4540">${esc(F('Fenced on all 4 sides'))}</text></svg></figure>`;

  /* Room checks live in checks.safetyRooms, keyed "room.check". */
  const data = () => journeyData();
  const roomStore = () => ((data().checks || {}).safetyRooms) || {};
  const rowsOf = (k, mode) => mode === 'stand' ? (ROOMS[k].stand || []) : mode === 'crawl' ? ROOMS[k].cards.flatMap(c => c.rows || []) : ROOMS[k].cards.flatMap(c => c.rows || []).concat(ROOMS[k].stand || []);
  function roomStatus(room, row) {
    if (row[6] === 'shared') return SF().status(row[4]);
    return roomStore()[room + '.' + row[0]] || '';
  }
  function roomCount(k, mode = 'crawl') { const st = rowsOf(k, mode).map(r => roomStatus(k, r)), na = st.filter(x => x === 'na').length;
    return [st.filter(x => x === 'done').length, st.length - na]; }
  window.sfxRoomSet = function (room, key, v) {
    const row = rowsOf(room).find(r => r[0] === key); if (!row) return;
    if (row[6] === 'shared') return sfSet(row[4], v);
    const d = data(); d.checks = d.checks || {}; d.checks.safetyRooms = Object.assign({}, d.checks.safetyRooms);
    if (v) d.checks.safetyRooms[room + '.' + key] = v; else delete d.checks.safetyRooms[room + '.' + key];
    // Keep the old Crawling steps in step with the rooms (Home's safety items and the catch-up row read them).
    d.checks.safetyHome = Object.assign({}, d.checks.safetyHome); const synced = new Set(d.checks.safetyRoomSynced || []);
    LEGACY.forEach(id => {
      // Pulling up's own steps (windows, the stove) follow the standing checks; the rest follow the crawling ones.
      const want = ['windows', 'kitchen'].includes(id) ? 'stand' : 'crawl';
      const all = ROOM_ORDER.flatMap(k => rowsOf(k, want).filter(r => r[4] === id && r[6] !== 'shared').map(r => (d.checks.safetyRooms[k + '.' + r[0]] || '')));
      const doneish = all.length && all.every(x => x === 'done' || x === 'na');
      if (doneish) { d.checks.safetyHome[id] = all.some(x => x === 'done') ? 'done' : 'na'; synced.add(id); }
      else if (synced.has(id)) { delete d.checks.safetyHome[id]; synced.delete(id); }
    });
    d.checks.safetyRoomSynced = [...synced];
    saveJourneyData(d); const y = scrollY; render(); scrollTo(0, y);
  };

  function statusControl(room, row, s) {
    const opts = [['', 'To check'], ['done', 'Done'], ['na', 'Doesn’t apply']];
    const cur = (opts.find(o => o[0] === s) || opts[0])[1];
    return `<label class="status${s ? ' is-' + s : ''}"><span class="dot" aria-hidden="true">${s === 'done' ? '✓' : s === 'na' ? '–' : ''}</span><span class="lab" aria-hidden="true">${F(cur)}</span><select aria-label="${esc(F(row[1]))}: status" onchange="sfxRoomSet('${room}','${row[0]}',this.value)">${opts.map(([v, t]) => `<option value="${v}"${v === s ? ' selected' : ''}>${F(t)}</option>`).join('')}</select><b aria-hidden="true">⌄</b></label>`;
  }
  function roomRows(room, rows) {
    return `<div class="rows checks">${rows.map(row => { const [key, t, line, ic, step] = row, s = roomStatus(room, row);
      const go = step ? (row[6] === 'shared' ? `openPage('chg:Safety:d:step:${step}')` : `openPage('chg:Safety:d:step:${step}~${room}.${key}')`) : '';
      const words = `<span class="ic">${icon(ic)}</span><span class="t"><b>${F(t)}</b><small>${F(line)}</small></span>`;
      return `<div class="chk${s ? ' is-' + s : ''}">${step ? `<button class="ct" onclick="${go}" aria-label="${esc(F(t))}: how to do it">${words}<b class="chev">›</b></button>` : `<div class="ct">${words}</div>`}`
        + `<div class="cf">${statusControl(room, row, s)}</div></div>`; }).join('')}</div>`;
  }
  const standNow = () => (typeof safetyStageNow === 'function' && SF().group(safetyStageNow()) === 'pulling');
  function compactRows(room, rows) {
    return `<div class="rows checks compact">${rows.map(row => { const s = roomStatus(room, row);
      return `<div class="chk${s ? ' is-' + s : ''}"><div class="ct"><span class="t"><b>${F(row[1])}</b></span>${statusControl(room, row, s)}</div></div>`; }).join('')}</div>`;
  }

  /* ---------- Room pages (Dec 18, from Yarden's subpages mock): a short story per room, then one "done" for the room ---------- */
  const ROOM_STORY = {
    living: { h1: 'Sit on the floor for a minute.', lead: 'It’s how {s} {see|sees} the room, and you’ll spot things you walk past every day.', cards: () =>
      story('Well, look what we found.', 'Coins and batteries end up under the sofa, small enough to swallow.',
        photo(PH('small-risk'), 'Coins and a TV remote on the floor next to a baby’s play mat', [['Coins', 46, 76, 'l'], ['Remote batteries', 76, 62, 't']]), ['small'])
      + storyC('Right at {p} eye level.', 'Cover low outlets and tuck cords behind furniture.', icon('plug'), ['outlets'])
      + storyC('And when {s} {start|starts} reaching up?', '{S’ll} pull up on anything. Anchor furniture and TVs.', icon('dresser'), ['anchor'])
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Give {o} room to explore.', 'Gate the fireplace and heaters. Move sharp tables aside.'),
      next: ['Next · Stairs & doors', 'And when {s} {leave|leaves} the rug?', 'Probably straight for the stairs.', 'stairs'] },
    stairs: { h1: '{S’ll} find the stairs fast.', lead: 'Babies can climb up long before they can get down safely, so gate them early.', cards: () =>
      story('One at the top, one at the bottom.', 'The top one screws into the wall. The bottom one can press in.',
        pair([[PH('gate-screwed'), 'A wooden gate screwed into the wall and banister at the top of the stairs', 'Screwed in', 'Top or bottom', 'ok'], [PH('gate-pressure-mesh'), 'A mesh pressure gate held between the walls by pads at the bottom of the stairs', 'Pressure-fit', 'Bottom only', 'ok']], true), ['gates'])
      + story('Two more quick checks.', '', `<div class="mk">${irow(A.eyes(), '', 'Railings and landings', 'Babies fit through gaps over 4 inches. Cover them.')}${irow(icon('lock'), 'pk', 'Laundry room and garage', 'Keep them shut, with a knob cover.')}</div>`, null)
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Gates only work when they’re closed.', 'Visitors and older kids forget. A little reminder goes a long way.'),
      next: ['Next · Kitchen', 'Now, about those cupboards.', 'The room with the most to open.', 'kitchen'] },
    kitchen: { h1: 'Who needs toys?', lead: 'Your cupboards are more fun than the toy box, so leave one open for {o}.', cards: () =>
      storyC('Save a drawer for {o}.', 'Bowls and wooden spoons keep {o} busy while you cook.', A.drawer(), null)
      + story('What about the other cupboards?', 'Cleaners and pods go up high. Latch anything with knives, foil or plastic bags.',
        pair([[PH('storage-before2'), 'A low kitchen cabinet left open with cleaners and dishwasher pods inside', 'No latch', 'Opens with a tug', 'no'], [PH('storage-after2'), 'The same cabinet closed with a child latch across the handles', 'Latched', 'Stays shut', 'ok']], true), ['storage'])
      + storyC('It’s not just what’s down low.', 'Push hot mugs back, tuck cords away, and turn pot handles in.', A.cup(), null)
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Got magnets on the fridge?', 'A swallowed magnet needs the ER. Move them up.'),
      next: ['Next · Bedrooms', '{P} room’s ready. How about yours?', 'Anywhere {s} {nap|naps} counts too.', 'bedrooms'] },
    bedrooms: { h1: 'Every room {s} {sleep|sleeps} in.', lead: '{P} nursery may be ready, but your room and anywhere {s} {nap|naps} count, too.', cards: () =>
      storyC('Remember that bare crib?', 'It stays that way, even for naps.', A.crib(), ['cribspot'])
      + story('Now, what’s on your bedside table?', 'Small things go in {p} mouth fast.', `<div class="fin-trio">${[['medicine', 'Medicines', 'Locked away'], ['coins', 'Coins', 'Up high'], ['battery', 'Batteries', 'Up high']].map(([k, t, p]) => `<div><span class="fin-disc">${AHEAD_DRAW.svg(AHEAD_DRAW[k](SAND), INK)}</span><b>${t}</b><small>${p}</small></div>`).join('')}</div>`, null)
      + feature('gtk', A.dresser(), 'GOOD TO KNOW', 'That dresser looks sturdy.', 'It can still tip when {s} {climb|climbs}. Anchor it to the wall.', ['Strap furniture to the wall', ST('anchor')]),
      next: ['Next · Bathroom', 'One room we’d rather {s} skipped.', 'Easiest kept shut.', 'bathroom'] },
    bathroom: { h1: 'The one room to keep shut.', lead: 'Water, medicines and razors are all in here, right where {s} can reach.', cards: () =>
      story('Even when it’s not bath time.', 'Babies can drown in an inch or two. Lock the toilet lid, and empty the tub and any buckets.',
        pair([[PH('pool-before'), 'A bathroom with the toilet lid up and a bucket of water on the floor', 'Lid up, bucket full', 'Easy to reach', 'no'], [PH('pool-after'), 'The same bathroom with the toilet lid locked and no bucket', 'Lid locked', 'Bucket put away', 'ok']], true), ['pool'])
      + story('And at bath time?', 'Turn down the water heater, and test the bath with your wrist first.',
        `<div class="bignum"><span class="ic">${icon('thermo')}</span><div><strong>120°F</strong><small>${F('Set your water heater no higher.')}</small></div></div>`, null)
      + storyC('Finished getting ready?', 'Lock away medicines, razors and hot tools.', icon('lock'), null),
      next: ['Next · Outside & water', 'That’s nearly the whole house.', 'Let’s head outside.', 'outside'] },
    outside: { h1: '{P} world just got a lot bigger.', lead: 'Once {s’s} on the move, an open door can lead to water, tools or the street.', cards: () =>
      storyC('Where could {s} get to?', 'Latch the outside and garage doors, and keep balconies clear of anything to climb.', icon('home'), null)
      + story('And anywhere there’s water.', 'A pool needs a fence at least 4 feet high on all four sides, with a self-closing, self-latching gate.', poolDiagram(), ['pool'])
      + feature('gtk', A.water(), 'GOOD TO KNOW', 'Even with a fence.', 'Stay within arm’s reach whenever {s’s} near water. Empty wading pools and buckets after use.')
      + storyC('Then, let {o} explore.', 'Clear the grass of small things first, and lock away tools and chemicals.', icon('leaf'), null),
      next: ['Next · Pulling up', 'Look how much you’ve done.', 'Soon {s’ll} pull up and reach higher.', 'stage:pulling'] }
  };
  // Which old Crawling steps each room completes (Home's safety items and the catch-up row read these).
  const ROOM_LEGACY = { gates: ['stairs'], anchor: ['living', 'bedrooms'], storage: ['kitchen', 'bathroom'], outlets: ['living'], pool: ['bathroom', 'outside'] };
  const roomDone = k => !!(((data().checks || {}).safetyRoomDone) || {})[k] || (() => { const [d, of] = roomCount(k, 'crawl'); return of > 0 && d === of; })();
  window.sfxRoomDone = function (k, v) {
    const d = data(); d.checks = d.checks || {}; d.checks.safetyRoomDone = Object.assign({}, d.checks.safetyRoomDone);
    if (v) d.checks.safetyRoomDone[k] = true; else { delete d.checks.safetyRoomDone[k]; d.checks.safetyRooms = Object.fromEntries(Object.entries(d.checks.safetyRooms || {}).filter(([x]) => !x.startsWith(k + '.'))); }
    d.checks.safetyHome = Object.assign({}, d.checks.safetyHome); const synced = new Set(d.checks.safetyRoomSynced || []);
    Object.entries(ROOM_LEGACY).forEach(([id, rooms]) => {
      const all = rooms.every(r => d.checks.safetyRoomDone[r]);
      if (all) { if (!d.checks.safetyHome[id]) { d.checks.safetyHome[id] = 'done'; synced.add(id); } }
      else if (synced.has(id)) { delete d.checks.safetyHome[id]; synced.delete(id); }
    });
    d.checks.safetyRoomSynced = [...synced];
    saveJourneyData(d); const y = scrollY; render(); scrollTo(0, y);
  };
  function storyRoom(k) {
    const r = ROOMS[k], st = ROOM_STORY[k], done = roomDone(k), nx = st.next;
    let b = st.vis ? `<section class="hero hasvis">${SPARK}<div class="eyebrow">${F(r.name)}</div><h1>${F(st.h1)}</h1><p>${F(st.lead)}</p><div class="hvis">${st.vis()}</div></section>` : topHead(r.name, st.h1, st.lead, r.icon);
    b += st.cards();
    if (!['stairs', 'bedrooms'].includes(k)) b += helpRow(); // Dec 24 (Yarden): only where swallowing, choking, burns or water are the risk
    b += done ? `<p class="roomdone">${F('✓ ' + { living: 'Living room done', stairs: 'Stairs and doors done', kitchen: 'Kitchen done', bedrooms: 'Bedrooms done', bathroom: 'Bathroom done', outside: 'Outside done' }[k])} <button class="undo" onclick="sfxRoomDone('${k}',false)">${F('Undo')}</button></p>`
      : `<button class="donebtn" onclick="sfxRoomDone('${k}',true)">${F('We’ve done this room')}</button>`;
    b += nextCard(nx[0], nx[1], nx[2], nx[3].startsWith('stage:') ? `openPage('safety-stage:${nx[3].slice(6)}')` : `openPage('chg:Safety:d:room:${nx[3]}')`);
    return `<div class="quiet-category hub-page hub-detail" data-overview="Safety" data-sfx-room="${k}" style="${yearTheme('Safety')}">${typeof detailPageTop === 'function' ? detailPageTop('Safety') : ''}<div class="sfx">${b}</div></div>`;
  }
  function roomPage(k, mode) {
    const r = ROOMS[k]; if (!r) return stagePage('rolling');
    if (mode !== 'stand' && ROOM_STORY[k]) return storyRoom(k);
    const stand = mode === 'stand', i = ROOM_ORDER.indexOf(k), nk = ROOM_ORDER[i + 1];
    const top = stand ? [r.standH, r.standP] : [r.h1, r.lead];
    let b = topHead(r.name, top[0], top[1], r.icon);
    if (stand) {
      b += `<section class="card"><h2>${F('What’s new at this height.')}</h2>${r.standDevice ? r.standDevice() : ''}${roomRows(k, r.stand)}</section>`;
      b += `<section class="card"><h2>${F('And a quick look back.')}</h2>${compactRows(k, rowsOf(k, 'crawl'))}</section>`;
    } else r.cards.forEach(c => {
      if (c.gtk) { b += feature('gtk', A[c.gtk[0]](), 'GOOD TO KNOW', c.gtk[1], c.gtk[2]); return; }
      b += `<section class="card"><h2>${F(c.h)}</h2>${c.p ? `<p>${F(c.p)}</p>` : ''}${c.device ? c.device() : ''}${roomRows(k, c.rows)}</section>`;
    });
    b += helpRow();
    if (stand) b += nk ? nextCard('Next · ' + ROOMS[nk].name, { stairs: 'Then, the stairs.', kitchen: 'Then, the kitchen.', bedrooms: 'Then, the bedrooms.', bathroom: 'Then, the bathroom.', outside: 'And then, outside.' }[nk], ROOMS[nk].standNext, `openPage('chg:Safety:d:room:${nk}@stand')`)
      : nextCard('Your home checks', 'That’s the house, at {p} new height.', 'Revisit whenever {s} {find|finds} a new way up.', "openPage('safety-stage:pulling')");
    else { const nx = r.next; b += nextCard(nx[0], nx[1], nx[2], nx[3].startsWith('stage:') ? `openPage('safety-stage:${nx[3].slice(6)}')` : `openPage('chg:Safety:d:room:${nx[3]}')`); }
    return `<div class="quiet-category hub-page hub-detail" data-overview="Safety" data-sfx-room="${k}" style="${yearTheme('Safety')}">${typeof detailPageTop === 'function' ? detailPageTop('Safety') : ''}<div class="sfx">${b}</div></div>`;
  }

  /* ---------- Hooks ---------- */
  const baseGuide = window.safetyMovementGuide;
  window.safetyMovementGuide = safetyMovementGuide = function (selected = null) { return on() ? stagePage(selected) : baseGuide(selected); };

  /* ---------- Step pages (Dec 18, from Yarden's "safety-refined" mock): a short story per task, then Done / Doesn't apply ---------- */
  const PPn = (a, aAlt, aT, aS, b, bAlt, bT, bS) => pair([[PH(a), aAlt, aT, aS, null], [PH(b), bAlt, bT, bS, null]], true);
  const PP = (a, aAlt, aT, aS, b, bAlt, bT, bS) => pair([[PH(a), aAlt, aT, aS, 'no'], [PH(b), bAlt, bT, bS, 'ok']], true);
  const photoAt = (src, alt, list) => `<figure class="photo"><img src="${src}" alt="${esc(F(alt))}" loading="lazy">${pins(list)}</figure>`;
  const after = t => `<p class="after">${F(t)}</p>`;
  // Side view of one crib with its three mattress heights; the one to set now is solid, the rest dashed.
  // Three cribs side by side (newborn, before sitting, before standing); the step to take now is tinted and ticked.
  const mattressDiagram = now => {
    // Dec 21: shorter labels so all three fit one line at 390px: the skill, then the setting.
    const lv = [[38, 'Newborn'], [70, 'Sitting up'], [102, 'Pulling up']];
    const crib = y => `<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="${INK}" stroke-linecap="round" fill="none"><path d="M14 10v104M106 10v104M14 18h92M14 92h92" stroke-width="3.2"/>${[30, 44, 58, 72, 86].map(x => `<path d="M${x} 18v74" stroke-width="2.2" opacity=".55"/>`).join('')}</g><rect x="18" y="${y - 5}" width="84" height="10" rx="4" fill="${INK}"/></svg>`;
    return `<div class="cribs" role="img" aria-label="${esc(F('Three crib mattress heights: highest for a newborn, the middle once {s} can sit up, the lowest once {s} can pull up. Set it to the ' + ['highest', 'middle', 'lowest'][now] + ' setting now.'))}">${lv.map(([y, t], i) => `<div class="cribt${i === now ? ' on' : ''}"><div class="cbox">${crib(y)}</div><b>${esc(F(t))}</b>${i === now ? `<small>${F('✓ Set it now')}</small>` : `<small class="q">${F(['Highest', 'Middle', 'Lowest'][i])}</small>`}</div>`).join('')}</div>`;
  };
  const NHTSA = ['Find a certified car-seat check', "window.open('https://www.nhtsa.gov/campaign/right-seat','_blank')"];
  const mine = () => ({ he: 'his', she: 'hers' })[(typeof babyPronouns === 'function' ? babyPronouns() : {}).s] || 'theirs';
  // Dec 20 trial: the newer card kit (Sleep, Childcare, Health) — picture in the title card, a corner drawing on text cards, choices as tiles, a soft close.
  const cornerI = n => `<div class="corner ci">${SPARK}${icon(n)}</div>`;
  const storyI = (h, p, n, extra = '', low) => `<section class="card">${low ? '' : cornerI(n).replace('corner ci', 'corner ci cit')}<h2 class="${low ? '' : 'hasci'}">${F(h)}</h2>${low ? cornerI(n) : ''}${p ? `<p>${F(p)}</p>` : ''}${extra}</section>`;
  const choice = (p, tiles, after2) => `<div class="choice">${tiles.map(([n, t, sub]) => `<div class="t"><span class="ic">${icon(n)}</span><b>${F(t)}</b><small>${F(sub)}</small></div>`).join('')}</div>${after2 ? `<p class="after">${F(after2)}</p>` : ''}`;
  // Drawings in the app's line style (ink stroke, white or tint fills, + marks), replacing the mock's CSS drawings.
  const D = {
    wiggle: () => art(`<path fill="${CREAM}" d="M30 6h24q10 0 11 9l3 25H28q-6-22 2-34Z"/><path fill="${SAND}" d="M24 40h46q6 0 6 6v5q0 6-6 6H28q-9 0-9-10 0-7 5-7Z"/><path d="M39 11v29M52 11v29"/><rect x="37" y="21" width="17" height="7" rx="3" fill="#fff"/><path d="M6 72h22M6 72l5-4M6 72l5 4M28 72l-5-4M28 72l-5 4"/><path d="M86 26v24M86 26l-4 5M86 26l4 5M86 50l-4-5M86 50l4-5"/>`),
    fold: () => art(`<rect x="22" y="4" width="24" height="74" rx="4" fill="#fff"/><path d="M28 14v54M34 14v54M40 14v54" stroke-width="1.4"/><path fill="${SAND}" d="M46 30q22 3 22 11t-22 11Z"/><ellipse cx="66" cy="27" rx="11" ry="6" fill="${PEACH}"/><ellipse cx="66" cy="55" rx="11" ry="6" fill="${PEACH}"/>`),
    flat: () => art(`<rect x="22" y="4" width="24" height="74" rx="4" fill="#fff"/><path d="M28 14v54M34 14v54M40 14v54" stroke-width="1.4"/><ellipse cx="62" cy="35" rx="11" ry="6" fill="${PEACH}"/><ellipse cx="62" cy="47" rx="11" ry="6" fill="${PEACH}"/>`),
    mobile: () => art(`<path d="M20 14h52M46 6v8M26 14v22M46 14v30M66 14v18"/><circle cx="26" cy="42" r="6" fill="${PEACH}"/><path fill="${SAND}" d="M46 50l7 12H39Z"/><rect x="60" y="34" width="12" height="12" rx="3" fill="#fff"/>`),
    support: () => art(`<rect x="14" y="14" width="64" height="48" rx="4" fill="#fff"/>${[26, 36, 46, 56, 66].map(x => `<path d="M${x} 20v36" stroke-width="1.4"/>`).join('')}${[[14, 14], [78, 14], [14, 62], [78, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${MINT}"/><path d="M${x - 3} ${y}l2 2.5 4-5" stroke-width="2"/>`).join('')}`),
    tip: () => art(`<rect x="12" y="12" width="40" height="52" rx="4" fill="#fff"/><rect x="18" y="24" width="28" height="22" rx="3" fill="${SAND}"/><path d="M12 18h40M16 64v8M48 64v8M6 72h84M66 10v62"/><path fill="${SAND}" d="M46 66h12v6H46Z"/><path d="M58 66h8"/>`),
    burners: () => art(`<rect x="14" y="8" width="64" height="64" rx="6" fill="#fff"/><circle cx="32" cy="27" r="10" fill="${SAND}"/><circle cx="60" cy="27" r="10"/><circle cx="32" cy="54" r="10"/><circle cx="60" cy="54" r="10"/><path d="M32 17V4" stroke-width="3.2"/>`),
    lock: () => art(`<rect x="28" y="34" width="40" height="34" rx="6" fill="${SAND}"/><path d="M36 34v-8a12 12 0 0 1 24 0v8"/><circle cx="48" cy="50" r="4" fill="#fff"/>`),
    sack: () => art(`<path fill="#fff" d="M34 12h28l6 14v40q0 8-8 8H36q-8 0-8-8V26Z"/><path d="M34 12q14 10 28 0M48 30v34"/>`),
    hand: () => art(`<path fill="${PEACH}" d="M32 66V40q0-5 5-5t5 5V24q0-5 5-5t5 5v14-18q0-5 5-5t5 5v20-12q0-5 5-5t5 5v26q0 18-18 18H46q-14 0-14-12Z"/>`),
    wipes: () => art(`<rect x="14" y="28" width="66" height="40" rx="9" fill="#fff"/><path fill="${SAND}" d="M34 28q13-12 26 0v10H34Z"/><path d="M24 52h46"/>`),
    bag: () => art(`<path fill="${SAND}" d="M18 34h58l-6 36H24Z"/><path d="M33 34v-6a14 14 0 0 1 28 0v6"/>`),
    window: () => art(`<rect x="22" y="10" width="52" height="60" rx="3" fill="#fff"/><path d="M48 10v60M22 40h52"/>`),
    sleepy: () => art(`<path fill="${SAND}" d="M10 50q24 14 56 0l12-18"/><path d="M8 64q36 10 72 0M24 56l-6 8M62 56l6 8"/><circle cx="40" cy="36" r="9" fill="${PEACH}"/><path d="M36 36h3M42 36h3" stroke-width="1.8"/>`),
    move: () => art(`<rect x="6" y="8" width="34" height="46" rx="2" fill="#fff"/><path d="M23 8v46M6 31h34"/><rect x="44" y="44" width="24" height="16" rx="4" fill="${SAND}"/><path d="M48 60v9M64 60v9M74 52h16M90 52l-5-4M90 52l-5 4"/>`),
    bouncer: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15q8 4 15 0l3-5" fill="${c}"/><path d="M2 19q10 3 20 0M7 17l-2 2M16 17l2 2"/><circle cx="12" cy="9" r="2.5" fill="#fff"/></svg>`,
    swing: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14M8 3l2 10M16 3l-2 10"/><path d="M7 13h10l-1 5H8Z" fill="${c}"/><circle cx="12" cy="10" r="2" fill="#fff"/></svg>`,
    pillow: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8q8-4 16 0v8q-8 4-16 0Z" fill="${c}"/><path d="M4 8 2 6M20 8l2-2M4 16l-2 2M20 16l2 2"/></svg>`,
    chair: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v8H6Z" fill="${c}"/><path d="M5 12h14v3H5ZM7 15v6M17 15v6"/></svg>`,
    gateTop: () => art(`<path d="M6 30h38v12h12v12h12v12h22"/><rect x="34" y="8" width="16" height="22" rx="2" fill="#fff"/><path d="M38 8v22M42 8v22M46 8v22"/><circle cx="34" cy="12" r="1.6" fill="${INK}"/><circle cx="34" cy="26" r="1.6" fill="${INK}"/>`),
    gateBottom: () => art(`<path d="M6 18h14v12h12v12h12v12h44"/><rect x="50" y="32" width="16" height="22" rx="2" fill="#fff"/><path d="M54 32v22M58 32v22M62 32v22"/>`),
    anchor: () => art(`<path d="M14 4v70M8 74h82"/><rect x="34" y="26" width="50" height="42" rx="3" fill="${SAND}"/><path d="M38 40h42M38 54h42M56 33h6M56 47h6M56 61h6M38 68v6M80 68v6"/><path d="M14 18 38 26" stroke-width="3.6"/><circle cx="14" cy="18" r="2.4" fill="${INK}"/>`),
    water: () => art(`<path fill="#fff" d="M18 14h60l-6 56H24Z"/><path fill="#cfe3e6" d="M23 60h50l-1 10H24Z"/><path d="M84 58v12M81 61l3-3 3 3M81 67l3 3 3-3" stroke-width="1.8"/>`),
    dresser: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="13" rx="1.5" fill="${c}"/><path d="M4 9.5h16M4 14h16M11 7.5h2M11 12h2M11 16h2M6 18v2M18 18v2"/></svg>`,
    tv: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="11" rx="1.5" fill="${c}"/><path d="M9 20h6M12 16v4"/></svg>`,
    outlet: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="3" fill="${c}"/><path d="M10 9v2M14 9v2M10 15h4"/></svg>`,
    shield: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6Z" fill="${c}"/><path d="m9 12 2 2 4-4"/></svg>`,
    lockI: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2" fill="${c}"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`,
    door: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18H6Z" fill="${c}"/><path d="M15 12h.5M3 21h18"/></svg>`,
    walker: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="2.5" fill="${c}"/><path d="M6 12h12l-2 6H8Z" fill="${c}"/><circle cx="8" cy="20" r="1.4"/><circle cx="16" cy="20" r="1.4"/></svg>`,
    scale: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3" fill="${c}"/><path d="M8.5 11a3.5 3.5 0 0 1 7 0M12 11l1.6-2"/></svg>`,
    crawl: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="9" r="3" fill="${c}"/><path d="M9 11h8a3 3 0 0 1 3 3v1M10 12l-1 7M17 15l1 4M3 19h18"/></svg>`,
    oneway: () => art(`<circle cx="32" cy="24" r="10" fill="${PEACH}"/><rect x="22" y="36" width="20" height="34" rx="10" fill="#fff"/><path d="M54 26q20 0 20 22M74 48l-6-4M74 48l5-6"/>`),
    bothways: () => art(`<circle cx="32" cy="24" r="10" fill="${PEACH}"/><rect x="22" y="36" width="20" height="34" rx="10" fill="#fff"/><path d="M54 48h32M54 48l6-5M54 48l6 5M86 48l-6-5M86 48l-6 5"/>`),
    tube: () => art(`<path fill="${SAND}" d="M44 26 82 16q8 12 0 30L44 56Z"/><ellipse cx="44" cy="41" rx="9" ry="15" fill="#fff"/><ellipse cx="44" cy="41" rx="4" ry="8" fill="${SAND}"/><circle cx="14" cy="62" r="7" fill="${PEACH}"/><path d="M22 56l10-7M32 49h-6M32 49l-2 6"/>`),
    moon: () => art(`<path fill="${SAND}" d="M54 12a30 30 0 1 0 22 50A26 26 0 0 1 54 12Z"/>`),
    coat: () => art(`<path fill="#fff" d="M34 14 18 26l6 42h48l6-42-16-12-7 7H41Z"/><path d="M24 40h48M25 54h46M48 22v46"/>`),
    remote: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="8" height="20" rx="2" fill="${c}"/><path d="M8 6h2M8 10h2M8 14h2"/><circle cx="17.5" cy="17" r="3.5" fill="#fff"/></svg>`,
    plug: () => art(`<rect x="22" y="10" width="44" height="58" rx="8" fill="#fff"/><rect x="32" y="22" width="24" height="34" rx="5" fill="${SAND}"/><path d="M40 32v6M48 32v6M44 46v3"/>`),
    tuck: () => art(`<rect x="8" y="16" width="44" height="52" rx="4" fill="${CREAM}"/><path d="M8 40h44M24 28h12M24 52h12M12 68v6M48 68v6"/><path d="M52 24h16q8 0 8 8v30q0 8 8 8h6" /><circle cx="68" cy="24" r="4" fill="${SAND}"/>`),
    tv: () => art(`<rect x="12" y="12" width="70" height="42" rx="4" fill="#fff"/><rect x="18" y="18" width="58" height="30" rx="2" fill="${SAND}"/><path d="M47 54v10M30 66h34M82 18l8-6M82 48l8 6"/>`),
    magnet: (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v9a7 7 0 0 0 14 0V3h-5v9a2 2 0 0 1-4 0V3Z" fill="${c}"/><path d="M5 7h5M14 7h5"/></svg>`
  };
  const irow = (svg, cls, t, sub) => `<div class="item"><span class="iconTile${cls ? ' ' + cls : ''}">${svg}</span><div><b>${F(t)}</b><p>${F(sub)}</p></div></div>`;
  const strip = (t, sub) => `<div class="strip"><b>${F(t)}</b><span>${F(sub)}</span></div>`;
  const diag = (d, t, sub) => `<div class="mk"><div class="diag"><span class="dd">${d}</span><div><b>${F(t)}</b><small>${F(sub)}</small></div></div></div>`;
  const flow = (a, ta, b, tb) => `<div class="mk"><div class="flow"><span><i>${a}</i><b>${F(ta)}</b></span><em>→</em><span><i>${b}</i><b>${F(tb)}</b></span></div></div>`;
  const checks = list => `<div class="mk ck">${list.map(([t, sub]) => `<div class="item"><span class="cki">✓</span><div><b>${F(t)}</b><p>${F(sub)}</p></div></div>`).join('')}</div>`;
  const storyD = (h, p, d) => `<section class="card"><h2>${F(h)}</h2>${corner(d)}<p>${F(p)}</p></section>`;
  const mkMeasure = (h, p) => `<div class="mk"><div class="measure"><div class="wdraw" role="img" aria-label="A car seat with arrows for side to side and front to back">${D.wiggle()}</div><div><strong>${F(h)}</strong><p>${F(p)}</p></div></div></div>`;
  const tile2 = (cls, d, t, sub) => `<div class="tile ${cls}"><span class="td">${d}</span><b>${F(t)}</b><small>${F(sub)}</small></div>`;
  const mkPinch = () => `<div class="mk">${pair([[PH('pinch-fold'), 'Fingers pinching up a loose fold in the harness strap', 'Can pinch a fold?', 'Tighten the straps.', 'no'], [PH('pinch-snug'), 'Fingers sliding off a flat, snug harness strap', 'No extra fabric?', 'That’s snug.', 'ok']], true)}</div>`;
  const mkRoll = () => `<div class="mk">${pair([['assets/dev/roll-back-tummy.jpg', 'A baby who has rolled onto the tummy', 'Rolls one way', 'Gently turn {o} back.', null], ['assets/sleep/tummy.jpg', 'A baby asleep on the tummy in a bare crib', 'Rolls both ways', '{S} can stay put.', null]])}</div>`;
  const mkTube = () => `<div class="mk"><div class="tubeD" role="img" aria-label="A small toy beside an empty toilet paper tube">${D.tube()}<span class="sceneCaption">${F('An empty toilet paper tube')}</span></div></div>`;
  const mkItems = () => `<div class="mk"><div class="item"><span class="iconTile">${D.remote(SAND)}</span><div><b>${F('Button batteries')}</b><p>${F('Keep remotes and key fobs away unless a screw locks the battery cover.')}</p></div></div><div class="item"><span class="iconTile pk">${D.magnet(PEACH)}</span><div><b>${F('Loose magnets')}</b><p>${F('Put them well out of reach.')}</p></div></div></div>`;
  const STEP_STORY = {
    seat: { stage: 'First setup', h1: 'Ready for that first ride?', lead: '{S’ll} ride rear-facing in the back seat, never in front of an active airbag.', na: true,
      art: 'seat',
      cards: () =>
      story('Give {p} seat a little wiggle.', 'Use a locked seat belt or lower anchors, and check the recline indicator.', mkMeasure('1 inch max', 'Hold it where the belt goes through, and wiggle it.'), null)
      + story('Then, buckle {o} in.', 'The straps should lie flat, with the chest clip up by {p} armpits.', photoAt(PH('seat-harness'), 'A baby in a rear-facing car seat with snug, flat straps and the chest clip at armpit level', [['At or below the shoulders', 58, Y(30), 'l'], ['Clip at armpit level', 51, Y(50), 'r'], ['Snug, flat straps', 45, Y(76), 'l']]), null)
      + story('Now try the pinch test.', 'Pinch the harness at {p} shoulder. Snug straps keep {o} safe in a crash.', mkPinch(), null)
      + storyD('And if it’s cold out?', 'Coats leave straps loose, so tuck a blanket over them.', D.coat())
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Want a second pair of eyes?', 'A certified tech can check it, often for free.', ['Find a technician near you', NHTSA[1]]), next: 'sleep' },
    sleep: { stage: 'First setup', h1: 'It might look a little bare.', lead: 'Just a firm, flat mattress and a fitted sheet. Soft things can block {p} breathing.',
      heroVis: () => PP('sleep-before', 'A crib with a bumper, a quilt, a pillow and stuffed toys', 'Looks cozy', 'Too much inside', 'sleep-after', 'The same crib, bare, with just a fitted sheet', 'Just right', 'Firm, flat, empty'),
      
      cards: () =>
      storyD('But won’t {s} get cold?', 'A sleep sack keeps {o} warm. Skip weighted ones.', D.sack())
      + feature('gtk', A.crib(), 'GOOD TO KNOW', 'On {p} back, every sleep.', 'It lowers SIDS risk, even if {s} {spit|spits} up. Skip loungers and inclined sleepers.'), next: 'cribspot' },
    cribspot: { stage: 'First setup', h1: 'Look around that little crib.', lead: '{S’ll} reach for cords sooner than you think, and one could wrap around {p} neck.', na: true,
      art: 'crib',
      cards: () =>
      story('So give {p} crib some space.', 'Keep it away from the window, and anything with a cord out of reach.', photoAt(PH('cribspot-hero'), 'A nursery with a bare crib away from a window with a cordless shade, and the baby monitor on a dresser across the room', [['Cordless shade', 71, Y(12), 'l'], ['Away from the window', 28, Y(40), 'b'], ['Monitor 3 feet away', 90, Y(38), 'l']]), null)
      + feature('peach', D.window(), 'A LITTLE HEADS UP', 'Tying cords up isn’t enough.', 'Tied cords can still form a loop. Go cordless.')
      + story('And that baby monitor?', 'Keep it and its cord at least 3 feet from {p} crib, even if it’s on the wall.', cribDiagram(), null), next: 'changing' },
    changing: { stage: 'First setup', h1: 'Even newborns wiggle.', lead: 'Set out the diaper, wipes and clothes first, within your reach but not ' + mine() + '.', na: true,
      heroVis: () => photoAt(PH('changing-hero'), 'A parent changing a smiling baby, one hand on his tummy, with diapers, wipes and clothes laid out beside the pad', [['Supplies in reach', 12, 80, 'r'], ['One hand on {o}', 56, 66, 'r']]),
      cards: () =>
      storyD('One hand stays with {o}.', 'A strap helps, but {s} can still roll off in a second.', D.hand())
      + feature('gtk', D.wipes(), 'GOOD TO KNOW', 'Forgot the wipes?', 'Take {o} with you, or change {o} on a mat on the floor.'), next: 'gear' },
    gear: { stage: 'First setup', h1: 'A little break for your arms.', lead: 'Sometimes you just need both hands. Keep {p} bouncer on the floor, with you nearby.', na: true,
      heroVis: () => photoAt(PH('gear-hero'), 'A baby in a bouncer on the living room rug with a parent sitting right beside it', [['Straps fastened', 28, 64, 'r'], ['On the floor, never a table', 22, 88, 'r'], ['You’re right there', 92, 46, 'l']]),
      
      cards: () =>
      story('What if {s} {drift|drifts} off?', 'Move {o} to {p} crib. {P} head can slump and make breathing harder.', flow(D.sleepy(), 'Falls asleep', A.crib(), 'Back to {p} crib'), null)
      + story('How long can {s} use it?', '', `<div class="mk">${irow(D.bouncer(SAND), '', 'Bouncer', 'Stop when {s} {start|starts} trying to sit up.')}${irow(D.swing(PEACH), 'pk', 'Swing', 'Stop when {s} {try|tries} to climb out.')}</div>`, null, strip('{S} might outgrow it before {s’s} too heavy for it.', 'Follow your product’s instructions, including its weight limit or any earlier stopping point.')), next: 'swaddle' },
    swaddle: { stage: 'Rolling', h1: 'Starting to try to roll?', lead: 'That’s your cue to retire the swaddle. A well-fitting, unweighted sleep sack frees {p} arms.', na: true, naLabel: 'We don’t swaddle',
      heroVis: () => PPn('swaddle-before', 'A baby asleep on their back in a crib, swaddled with arms in', 'Swaddled', 'Until now', 'swaddle-after', 'The same baby on their back in a sleep sack, arms free', 'Sleep sack', 'From now on'),
      
      cards: () =>
      storyD('But will {s} sleep as well?', 'Free arms can take a few nights to get used to.', D.moon())
      + story('And if {s} {roll|rolls} in {p} sleep?', 'Always start {o} on {p} back, on a firm, flat mattress with nothing else in {p} crib.', mkRoll(), null)
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Naps at Grandma’s?', 'Tell everyone who puts {o} down: arms free, on {p} back.'), next: 'bassinet' },
    bassinet: { stage: 'Rolling', h1: '{S} still {fit|fits}. Should you move {o} anyway?', lead: 'It’s not just {p} size. New skills can mean {s’s} ready well before the weight limit.', na: true,
      heroVis: () => PPn('bassinet-before', 'A bassinet beside a bed', 'Bassinet', 'Until the first limit', 'bassinet-after', 'The same bedroom with a bare crib in place of the bassinet', 'Crib', 'From then on'),
      cards: () =>
      story('So when is it time?', '', `<div class="mk">${irow(D.scale(SAND), '', '{S} {reach|reaches} the weight limit.', 'Find it in {p} bassinet’s manual.')}${irow(D.crawl(PEACH), 'pk', '{S} {push|pushes} up on hands and knees.', 'Those low sides can become a fall risk.')}</div>`, null,
        strip('Whichever comes first.', 'Some models have an earlier limit, like trying to roll. Check your instructions.') + link('Set up {p} crib', "openPage('chg:Safety:d:step:sleep')"))
      + storyD('A bigger bed, same room.', 'Keep the crib in your room for at least the first six months.', D.moon())
      + feature('gtk', A.crib(), 'GOOD TO KNOW', 'Hand-me-down crib?', 'Skip drop-side, recalled or broken cribs.', ['Check for recalls', "window.open('https://www.cpsc.gov/Recalls','_blank')"]), next: 'mattress' },
    mattress: { stage: 'Rolling', h1: '{S’s} rolling. Sitting up is next.', lead: 'Lower the mattress before {s} can sit up, so {s} can’t lean over the rail.',
      heroVis: () => mattressDiagram(1), 
      cards: () =>
      story('One more check while it’s empty.', 'Follow your crib’s instructions. A loose corner can let the mattress drop.', diag(D.support(), 'Mattress support', 'Four attachment points'), null)
      + feature('peach', D.mobile(), 'WHILE YOU’RE THERE', 'Is a mobile still up?', 'Take it down by 5 months, or sooner if {s} {push|pushes} up, so {s} can’t get tangled.'), next: 'small' },
    small: { stage: 'Rolling', h1: '{S’s} not where you left {o}.', lead: 'A few rolls can take {o} off the mat. Get down to {p} level and see what’s in reach.',
      heroVis: () => photoAt(PH('small-hero'), 'A baby on a round play mat with a charging cord, a TV remote and coins on the floor around it', [['Charging cord', 21, Y(23), 'b'], ['Remote', 77, Y(24), 'b'], ['Coins', 19, Y(76), 'r']]),
      cards: () =>
      story('How small is too small?', 'If it fits inside a toilet-paper tube, {s} could choke on it.', mkTube(), null)
      + story('Some things hide in plain sight.', '', mkItems(), null)
      + feature('peach', D.magnet(PEACH), 'A LITTLE HEADS UP', 'Swallowed a button battery or magnet?', 'Go to the ER right away, even if {s} {seem|seems} fine. They can badly hurt {o} inside.')
      + storyD('Now {s} {have|has} room to roll.', 'Use a firm floor mat, away from stairs and cords.', A.house()), next: 'bags' },
    bags: { stage: 'Rolling', h1: 'Having people over?', lead: 'Guests’ bags can hide medicines {s} could swallow, or gum {s} could choke on.',
      heroVis: () => PP('bags-before', 'An open handbag on the entryway floor', 'On the floor', 'Easy to dig into', 'bags-after', 'The same entryway with the bag hanging on a wall hook', 'Out of reach', 'On a high hook'),
      
      cards: () =>
      storyD('Give their bags a little home.', 'Point guests to a high shelf or hook as they arrive.', D.bag())
      + feature('peach', hk('phone'), 'IF YOU’RE WORRIED', 'Think {s} got into medicine?', 'Call Poison Help right now, even if {s} {seem|seems} fine.', ['1-800-222-1222', "location.href='tel:18002221222'"]), next: 'mattress2' },
    mattress2: { stage: 'Pulling up', h1: 'Soon {s’ll} stand in {p} crib.', lead: 'Lower the mattress all the way before {s} {pull|pulls} up, so {s} can’t tumble out.',
      heroVis: () => mattressDiagram(2), 
      cards: () =>
      story('Leave {o} nothing to stand on.', '', `<div class="mk">${irow(D.pillow(SAND), '', 'Toys and pillows can become a step.', 'Keep {p} crib empty.')}${irow(D.chair(PEACH), 'pk', 'Look just outside the crib, too.', 'Move nearby furniture back.')}</div>`, null), next: 'windows' },
    windows: { stage: 'Pulling up', h1: 'Windows are in reach now.', lead: 'A screen keeps bugs out, not babies in.', na: true,
      art: 'window',
      cards: () =>
      story('A window stop will, though.', 'It keeps the window from opening wide enough for {o} to fit through.', photoAt(PH('windows-hero'), 'A window held open a few inches by a window stop', [['Window stop', 40, 40, 'r'], ['4 inches at most', 58, 66, 'r']]), null)
      + story('And what’s under the window?', '', diag(D.move(), 'Keep it clear', 'Move furniture away so {s} can’t climb up.'), null)
      + feature('gtk', D.window(), 'GOOD TO KNOW', 'You can still let the breeze in.', 'Open them from the top. Fire-exit windows need stops you can release.'), next: 'kitchen' },
    gates: { stage: 'Crawling', h1: 'You need two gates, but not the same kind.', lead: 'Put both up before {s} {start|starts} crawling. A pressure-fit gate can give way at the top.', na: true, naLabel: 'No stairs at home',
      heroVis: () => PPn('gate-screwed', 'A wooden gate screwed into the wall at the top of the stairs', 'Top of stairs', 'Screw-in only', 'gate-pressure-mesh', 'A mesh pressure gate at the bottom of the stairs', 'Bottom of stairs', 'Pressure-fit is fine'),
      
      cards: () =>
      story('Give both gates a final check.', '', checks([['Push and pull each gate firmly.', 'It shouldn’t move. The latch should hold.'], ['Open the top gate.', 'It should swing onto the landing, never over the stairs.']]), null)
      + feature('gtk', D.walker(SAND), 'GOOD TO KNOW', 'What about a baby walker?', 'Skip it. Walkers can roll down stairs, and they don’t help babies walk.'), next: null },
    anchor: { stage: 'Crawling', h1: 'Even the heavy ones can tip.', lead: 'A dresser can tip when {s} {pull|pulls} up on its drawers. Strap it to the wall first.', na: true,
      heroVis: () => photoAt(PH('anchor-hero'), 'A baby pulling up on a wooden dresser that is strapped to the wall', [['Anti-tip strap', 90, 14, 'l']]),
      
      cards: () =>
      story('Look beyond {p} nursery.', '', `<div class="mk">${irow(D.dresser(SAND), '', 'Dressers, bookcases and shelves', 'Anchor them to the wall, even if they feel sturdy.')}${irow(D.tv(PEACH), 'pk', 'And the TV, too.', 'Wall-mount it, or anchor it and its stand to the wall.')}</div>`, null)
      + feature('gtk', D.remote(SAND), 'GOOD TO KNOW', 'Give {o} nothing to climb for.', 'Keep toys and remotes off high furniture, so {s’s} not tempted to climb.')
      + story('Give it a final check.', '', checks([['Check both ends of each strap.', 'Secure both ends as instructed, then give the strap a gentle tug.'], ['Pull gently on the top.', 'The dresser shouldn’t lean toward you.']]), null), next: null },
    storage: { stage: 'Crawling', h1: 'A closed cupboard isn’t a locked one.', lead: 'Every low door and drawer is suddenly within reach. Each one needs a childproof latch.', na: true,
      heroVis: () => PP('storage-before2', 'A baby crawling up to a low cabinet with cleaners inside', 'No latch', '', 'storage-after2', 'The same cabinet closed with a child latch across the doors', 'Latched', ''),
      
      cards: () =>
      story('Try the latch yourself.', '', checks([['Tug each cupboard and drawer.', 'It should open a crack, then catch, every time.']]), null)
      + story('Latches aren’t everything.', '', `<div class="mk"><div class="paired">${tile2('butter', D.lock(), 'Some things go up high', 'Medicines and cleaners, in case a latch fails.')}${tile2('lavender', D.door(SAND), 'Some rooms stay shut', 'The bathroom, laundry room and garage.')}</div></div>`, null)
      + feature('peach', hk('phone'), 'IF YOU’RE WORRIED', 'Did {s} get into something?', 'Call Poison Help right now, even if {s} {seem|seems} fine.', ['1-800-222-1222', "location.href='tel:18002221222'"]), next: null },
    outlets: { stage: 'Crawling', h1: 'Right at {p} eye level.', lead: 'Outlets and dangling cords are just where {s’ll} be exploring.', na: true,
      heroVis: () => PP('outlets-before2', 'A low wall outlet with a charger plugged in and its cord hanging down', 'Within reach', '', 'outlets-after2', 'The same outlet with a sliding cover and no cord', 'Protected', ''),
      cards: () =>
      story('Which outlet covers work?', '', `<div class="mk"><div class="paired">${tile2('sage', D.outlet(SAND), 'Sliding covers', 'They shut when you unplug, with no cap to choke on.')}${tile2('blush', D.shield(PEACH), 'Built-in shutters', 'Replacing outlets? Ask your electrician for these.')}</div></div>`, null)
      + story('Have a look from the floor.', '', checks([['Try to pull off each cover.', 'It should stay firmly in place.'], ['Look around lamps and chargers.', 'Tuck cords away so {s} can’t pull or chew on them.']]), null), next: null },
    pool: { stage: 'Crawling', h1: 'It doesn’t take a bathtub.', lead: 'Even an inch of water is dangerous. Drowning can happen quickly and quietly.', na: true,
      heroVis: () => PP('pool-before', 'A bathroom with the toilet lid up and a bucket of water on the floor', 'Lid up, bucket full', '', 'pool-after', 'The same bathroom with the toilet lid locked and no bucket', 'Locked, no bucket', ''),
      
      cards: () =>
      story('Anywhere water collects.', '', `<div class="mk">${irow(icon('bath'), '', 'Lock the toilet lid.', 'And keep the bathroom door shut.')}${irow(icon('cup'), 'pk', 'Empty standing water.', 'Tubs, buckets and wading pools, right after use.')}</div>`, null)
      + story('Have a pool at home?', 'Fence it off from the house, at least 4 feet high.', photoAt(PH('pool-fence'), 'A backyard pool enclosed on all sides by a mesh safety fence', [['Fence on all 4 sides', 22, 78, 'r'], ['Self-latching gate', 72, 56, 'l']]), null)
      + story('One last check.', '', checks([['Try the toilet-lid lock.', 'It should hold.'], ['Have a pool?', 'Let the gate swing shut. It should latch by itself.']]), null)
      + feature('gtk', D.hand(), 'GOOD TO KNOW', '{S} still {need|needs} you close.', 'Barriers don’t replace watching. Stay within arm’s reach.'), next: null },
    kitchen: { stage: 'Pulling up', h1: 'Cooking with a little explorer.', lead: 'Now {s’s} pulling up, the stove’s knobs can look like toys to {o}.', na: true,
      art: 'stove',
      cards: () =>
      story('So cover them up.', 'Knob covers keep {o} from turning on the heat. And the oven door makes a tempting step, so lock it.', photoAt(PH('stove-annot'), 'A stove with knob covers on every knob and a lock on the oven door', [['Knob covers', 40, Y(58), 'r'], ['Oven lock', 89, Y(82), 'l']]), null)
      + story('Even a heavy stove can tip.', 'Check its manual to make sure the bracket is installed and engaged.', diag(D.tip(), 'Anti-tip bracket', 'Secures the rear foot'), null)
      + story('And while dinner cooks?', '', diag(D.burners(), 'Use the back burners.', 'Turn handles in so {s} can’t pull hot food down.'), null), next: null},
  };
  function stepStory(id, room, rowKey) {
    const st = STEP_STORY[id], S = window.__sf, v = S.status(id), stepI = (S.STEP[id] || {}).i;
    // Dec 19 design pass (words unchanged): header on the page like Feeding and Health subpages, the first card is the tinted top card holding the page's main visual.
    let b = st.art ? topHead(st.stage, st.h1, st.lead, st.art) + st.cards() : st.heroVis
      ? `<section class="hero hasvis">${SPARK}<div class="eyebrow">${F(st.stage)}</div><h1>${F(st.h1)}</h1><p>${F(st.lead)}</p><div class="hvis">${st.heroVis()}</div>${st.heroCap ? `<p class="hcap">${F(st.heroCap)}</p>` : ''}</section>` + st.cards()
      : `<header class="shead"><div class="eyebrow">${F(st.stage)}</div><h1>${F(st.h1)}</h1><p class="sl">${F(st.lead)}</p></header>` + st.cards().replace('<section class="card">', '<section class="card topv">');
    // Dec 24 (Yarden): 'If something goes wrong' only where a baby could swallow, choke, burn or drown, and always above Mark as done.
    if (['small', 'outlets', 'pool', 'kitchen'].includes(id)) b += helpRow();
    const row = room && ROOMS[room] ? rowsOf(room).find(r => r[0] === rowKey) : null;
    if (row) { const rs = roomStatus(room, row);
      b += rs === 'done' ? `<p class="roomdone">${F('✓ Done in the ' + ROOMS[room].name.toLowerCase())} <button class="undo" onclick="sfxRoomSet('${room}','${rowKey}','')">${F('Undo')}</button></p>`
        : rs === 'na' ? `<p class="roomdone">${F('Doesn’t apply to this room')} <button class="undo" onclick="sfxRoomSet('${room}','${rowKey}','')">${F('Undo')}</button></p>`
        : `<button class="donebtn" onclick="sfxRoomSet('${room}','${rowKey}','done');back()">${F('Mark as done')}</button><button class="naquiet" onclick="sfxRoomSet('${room}','${rowKey}','na');back()">${F('Doesn’t apply to this room')}</button>`;
    } else
    b += v === 'done' ? `<p class="roomdone">${F('✓ Done')} <button class="undo" onclick="sfSet('${id}','')">${F('Undo')}</button></p>`
      : v === 'na' ? `<p class="roomdone">${F(st.naLabel || 'Doesn’t apply to us')} <button class="undo" onclick="sfSet('${id}','')">${F('Undo')}</button></p>`
      : `<button class="donebtn" onclick="sfSet('${id}','done')">${F('Mark as done')}</button>` + (st.na ? `<button class="naquiet" onclick="sfSet('${id}','na')">${F(st.naLabel || 'Doesn’t apply to us')}</button>` : '');
    return `<div class="quiet-category hub-page hub-detail" data-overview="Safety" data-sfx-step="${id}" data-sf-step="${id}" style="${yearTheme('Safety')}">${typeof detailPageTop === 'function' ? detailPageTop('Safety') : ''}<div class="sfx">${b}</div></div>`;
  }
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    if (on()) {
      if (p === 'chg:Safety:d:help') return helpPage();
      { const ms = /^chg:Safety:d:step:(\w+)$/.exec(p); if (ms && STEP_STORY[ms[1]] && window.__sf) return stepStory(ms[1]); }
      let m = /^chg:Safety:d:room:(\w+)(@stand)?$/.exec(p);
      if (m) return roomPage(m[1], m[2] ? 'stand' : 'crawl');
      // A step opened from a room: the same how-to page, but Done and Doesn't apply are that room's check.
      m = /^chg:Safety:d:step:(\w+)~(\w+)\.(\w+)$/.exec(p);
      if (m && ROOMS[m[2]] && STEP_STORY[m[1]] && window.__sf) return stepStory(m[1], m[2], m[3]);
      if (m && ROOMS[m[2]]) {
        const [, id, room, key] = m, row = rowsOf(room).find(r => r[0] === key);
        let html = baseRoute(`chg:Safety:d:step:${id}`); if (!row) return html;
        const s = roomStatus(room, row);
        const acts = s === 'done' ? `<p class="hub-done">${F('Done in the ' + ROOMS[room].name.toLowerCase())} ✓</p><button class="hub-link" onclick="sfxRoomSet('${room}','${key}','')">${F('Undo')}</button>`
          : `<button class="hub-button" onclick="sfxRoomSet('${room}','${key}','done');back()">${F('Mark as done')}</button><button class="hub-link sf-na" onclick="sfxRoomSet('${room}','${key}','${s === 'na' ? '' : 'na'}');back()">${F(s === 'na' ? 'It applies after all' : 'Doesn’t apply to this room')}</button>`;
        html = html.replace(/<div class="hub-actions sf-actions">[\s\S]*<\/div><\/div>$/, `<div class="hub-actions sf-actions">${acts}</div></div>`);
        return html.replace(/<p class="hub-context">[^<]*<\/p>/, `<p class="hub-context">${F(ROOMS[room].name)}</p>`);
      }
    }
    return baseRoute(p);
  };
  window.__sfx = { ROOMS, ROOM_ORDER, roomCount };
})();
