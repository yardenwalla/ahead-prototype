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
  const GOLD = '#f3d68e', CORAL = '#f7c9b0', SAGE = '#cbe2d1';
  const INK = '#795b2c', SAND = '#f7e6c4', PEACH = '#fbe3d6', CREAM = '#fff6e4', MINT = '#e3efe6';
  const MARKS = '<path d="M80 9l4-7M86 17l8-3M84 27l7 1" stroke-width="2.4"/>';
  const art = body => `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}${MARKS}</svg>`;
  const A = {
    car: () => art(`<path fill="${SAND}" d="M14 52V40l8-16h44l10 16v12Z"/><path d="M22 40h52M30 24l-4 16M60 24l6 16"/><circle cx="28" cy="56" r="7" fill="#fff"/><circle cx="64" cy="56" r="7" fill="#fff"/>`),
    crib: () => art(`<rect x="14" y="20" width="66" height="44" rx="4" fill="${CREAM}"/><path d="M14 46h66M26 20v26M38 20v26M50 20v26M62 20v26M18 64v8M76 64v8"/>`),
    mat: () => art(`<path fill="${PEACH}" d="M10 58l16-20h58L68 58Z"/><circle cx="44" cy="42" r="9" fill="#fff"/><path d="M38 40q6 4 12 0"/><circle cx="76" cy="62" r="4" fill="${SAND}"/>`),
    alarm: () => art(`<circle cx="46" cy="40" r="26" fill="#fff"/><circle cx="46" cy="40" r="15" fill="${SAND}"/><path d="M38 40h16M46 32v16" stroke-width="2.2"/><path d="M28 70h36"/>`),
    house: () => art(`<path fill="${SAND}" d="M18 40 46 16l28 24v30H18Z"/><path d="M38 70V52h16v18"/>`),
    heart: () => art(`<path fill="${PEACH}" d="M43 70C33 64 8 48 9 29 10 10 34 9 43 27 53 8 78 12 79 31c1 18-25 33-36 39Z"/><path d="M22 29q1-7 8-9"/>`),
    cup: () => art(`<path fill="#fff" d="M24 30h36v22a14 14 0 0 1-14 14h-8a14 14 0 0 1-14-14Z"/><path d="M60 36h6a8 8 0 0 1 0 16h-6M30 14q4 6 0 10M42 12q4 6 0 10"/><path fill="${SAND}" d="M24 30h36v8H24Z"/>`),
    drawer: () => art(`<rect x="16" y="18" width="60" height="50" rx="5" fill="${CREAM}"/><path d="M16 42h60M40 30h12M40 54h12"/><circle cx="32" cy="56" r="5" fill="${SAND}"/><path d="M56 60l8-8"/>`),
    gate: () => art(`<rect x="14" y="22" width="64" height="44" rx="4" fill="#fff"/><path d="M26 22v44M38 22v44M50 22v44M62 22v44M14 36h64" /><path fill="${SAND}" d="M10 20h6v48h-6zM76 20h6v48h-6z"/>`),
    water: () => art(`<path fill="${MINT}" d="M46 12C36 28 26 38 26 50a20 20 0 0 0 40 0c0-12-10-22-20-38Z"/><path d="M36 50q0 8 8 10"/>`),
    eyes: () => art(`<path fill="#fff" d="M10 42q36-34 72 0-36 34-72 0Z"/><circle cx="46" cy="42" r="11" fill="${SAND}"/><circle cx="46" cy="42" r="4" fill="${INK}"/>`),
    // Dec 19, corner drawings for the step pages (Sleep's drawing style, Safety's colors)
    coat: () => art(`<path fill="${CORAL}" d="M34 14q12 8 24 0l14 8-5 16-5-2v34H30V36l-5 2-5-16Z"/><path d="M30 46h32M30 57h32M46 18v52"/>`),
    sack: () => art(`<circle cx="46" cy="18" r="9" fill="#fff"/><path fill="${SAGE}" d="M34 30h24l6 38H28Z"/><path d="M34 30 24 42M58 30l10 12M46 32v30"/>`),
    moon: () => art(`<path fill="${GOLD}" d="M52 12a30 30 0 1 0 22 46A26 26 0 0 1 52 12Z"/><path d="M64 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fff"/>`),
    hand: () => art(`<path fill="${CORAL}" d="M32 66 20 46a5 5 0 0 1 8-5l6 7V22a5 5 0 0 1 10 0v18-24a5 5 0 0 1 10 0v24-20a5 5 0 0 1 10 0v22-14a5 5 0 0 1 10 0v26q0 22-22 22H44q-8 0-12-6Z"/>`),
    book: () => art(`<path fill="#fff" d="M14 20q16-6 32 4v46q-16-10-32-4Z"/><path fill="${GOLD}" d="M78 20q-16-6-32 4v46q16-10 32-4Z"/><path d="M22 34h14M22 44h14M56 34h14M56 44h14"/>`),
    swaddle: () => art(`<circle cx="46" cy="22" r="10" fill="#fff"/><path fill="${CORAL}" d="M30 34q16-8 32 0v26q-16 12-32 0Z"/><path d="M30 40l32 12M62 40 30 52"/>`),
    roll: () => art(`<circle cx="46" cy="44" r="15" fill="${SAGE}"/><path d="M20 32a30 30 0 0 1 48-10"/><path d="M62 14l7 8-10 3"/><path d="M72 56a30 30 0 0 1-48 10"/><path d="M30 74l-7-8 10-3"/>`),
    lock: () => art(`<rect x="26" y="36" width="40" height="34" rx="6" fill="${GOLD}"/><path d="M34 36v-8a12 12 0 0 1 24 0v8M46 49v9"/>`),
    battery: () => art(`<circle cx="46" cy="44" r="24" fill="#fff"/><circle cx="46" cy="44" r="16" fill="${SAGE}"/><path d="M40 44h12M46 38v12"/>`),
    remote: () => art(`<rect x="34" y="10" width="24" height="62" rx="8" fill="${GOLD}"/><circle cx="46" cy="24" r="5" fill="${CORAL}"/><path d="M40 40h.1M52 40h.1M40 50h.1M52 50h.1M40 60h.1M52 60h.1" stroke-width="4.5"/>`),
    blocks: () => art(`<rect x="18" y="44" width="26" height="26" rx="3" fill="${GOLD}"/><rect x="48" y="44" width="26" height="26" rx="3" fill="${SAGE}"/><rect x="33" y="16" width="26" height="26" rx="3" fill="${CORAL}"/><path d="M26 57h10M61 52v10M42 29h8"/>`),
    stove: () => art(`<rect x="20" y="12" width="52" height="58" rx="5" fill="${GOLD}"/><path d="M20 26h52"/><circle cx="32" cy="19" r="2.6"/><circle cx="46" cy="19" r="2.6"/><circle cx="60" cy="19" r="2.6"/><rect x="29" y="35" width="34" height="24" rx="3" fill="${CORAL}"/><path d="M14 70h10M68 70h10"/>`),
    pot: () => art(`<path fill="${CORAL}" d="M22 40h48v16a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14Z"/><path d="M14 44h8M70 44h8M18 40h56M38 31q4-6 0-12M52 31q4-6 0-12"/>`),
    mobile: () => art(`<path d="M46 6v10M14 16h64M22 16v22M46 16v28M70 16v18"/><circle cx="22" cy="47" r="10" fill="${CORAL}"/><path fill="${GOLD}" d="M46 44l11 19H35Z"/><circle cx="70" cy="43" r="10" fill="${SAGE}"/>`),
    house2: () => art(`<path fill="${CORAL}" d="M18 40 46 16l28 24v30H18Z"/><path fill="#fff" d="M38 70V52h16v18"/>`),
    mat2: () => art(`<path fill="${SAGE}" d="M10 58l16-20h58L68 58Z"/><circle cx="44" cy="42" r="9" fill="#fff"/><path d="M38 40q6 4 12 0"/><circle cx="76" cy="62" r="4" fill="${GOLD}"/>`),
    dresser2: () => art(`<rect x="16" y="18" width="60" height="50" rx="5" fill="${GOLD}"/><path d="M16 42h60M40 30h12M40 54h12M22 68v6M70 68v6"/>`),
    crib2: () => art(`<rect x="14" y="20" width="66" height="44" rx="4" fill="${CORAL}"/><path d="M14 46h66M26 20v26M38 20v26M50 20v26M62 20v26M18 64v8M76 64v8"/>`)
  };
  const SPARK = `<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>`;
  const INFO = `<svg viewBox="0 0 20 20" fill="none" stroke="${INK}" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6v.5" stroke-linecap="round"/></svg>`;
  const icon = n => (typeof hubArt === 'function' ? hubArt(n, CAT) : '');

  /* ---------- Pieces ---------- */
  const PH = n => `assets/safety/steps/${n}.jpg`;
  // Pins were placed on the full 4:3 photo. Shown at 3:2 (object-fit: cover), the top and bottom 5.6% are cropped off.
  const fit = y => Math.max(4, Math.min(96, (y - 5.56) / 0.8889));
  const pins = list => (list || []).map(([label, x, y0, side, go]) => { const y = fit(y0); return go
    ? `<button class="pin pin-${side}" style="left:${x}%;top:${y}%" onclick="${go}"><i></i><span>${F(label)}</span></button>`
    : `<span class="pin pin-${side}" style="left:${x}%;top:${y}%"><i></i><span>${F(label)}</span></span>`; }).join('');
  const photo = (src, alt, list) => `<figure class="photo"><img src="${src}" alt="${esc(F(alt))}" loading="lazy">${pins(list)}</figure>`;
  // Two photos side by side. mark: 'ok'/'no' adds ✓ or ✕; '' keeps a neutral caption (two right answers at two ages).
  const pair = (items, tall) => `<div class="pair${tall ? ' tall' : ''}">${items.map(([src, alt, t, sub, mark]) => `<figure><img src="${src}" alt="${esc(F(alt))}" loading="lazy"><figcaption>${mark ? `<i class="${mark}" aria-hidden="true">${mark === 'ok' ? '✓' : '✕'}</i>` : ''}<b>${F(t)}</b><small>${F(sub)}</small></figcaption></figure>`).join('')}</div>`;
  const corner = d => `<div class="corner">${d}</div>`;
  const link = (t, go) => `<button class="link" onclick="${go}"><span>${F(t)}</span><b>›</b></button>`;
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
  function tickRows(ids) {
    const sf = SF();
    return ids.map(id => { const x = sf.STEP[id], st = sf.status(id), t = (ROW[id] || [])[0] || x.rt || x.t;
      return `<button class="link step${st ? ' is-' + st : ''}" onclick="${sf.open(id)}"><span class="linkart">${icon(x.i)}</span><span>${F(t)}</span>${st === 'done' ? '<em class="donechip">✓ Done</em>' : st === 'na' ? `<em class="donechip na">${F('Doesn’t apply')}</em>` : '<b>›</b>'}</button>`; }).join('');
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
  function helpPage() {
    const m = typeof actualMonth === 'function' ? actualMonth() : 0;
    const b = `<section class="hero artopen">${SPARK}<div class="eyebrow">${F('Safety · If something goes wrong')}</div><h1>${F('Here’s who to call.')}</h1><div class="oa"><p>${F('Keep these handy. You’ll probably never need them.')}</p><span class="hart">${icon('steth')}</span></div></section>`
      + `<section class="card urgent"><h2>${F('Call 911 now.')}</h2><p>${F('If {s} can’t breathe, turns blue, won’t wake up or has a seizure.')}</p></section>`
      + `<section class="card urgent"><h2>${F('Go to the ER now.')}</h2><p>${F('If {s} might have swallowed a button battery or a magnet, even if {s} seems fine.')}</p></section>`
      + `<section class="card"><h2>${F('Swallowed something else?')}</h2><p>${F('Medicine, a cleaner, a plant? Call Poison Help, any time, day or night.')}</p><a class="link" href="tel:18002221222"><span>${F('Call 1‑800‑222‑1222')}</span><b>›</b></a></section>`
      + `<section class="card"><h2>${F('Choking?')}</h2><p>${F('Back blows and chest thrusts work differently on a baby. Worth learning before you need it.')}</p>${link(m >= 12 ? 'Choking first aid for a child' : 'Infant choking first aid, step by step', "openPage('chg:Feeding:safe')")}</section>`;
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
      + storyC('{S} might need a bigger bed, too.', 'Many bassinets aren’t meant for babies who roll. Check yours.', A.crib(), ['bassinet', 'mattress'])
      + storyC('The floor is {p} new favorite spot.', 'It’s the safest place to practice. Just check what’s within rolling distance.', A.mat(), ['small', 'bags']),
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
        link('Move hot drinks and cords out of reach', "openPage('chg:Safety:d:room:kitchen')") + link('Recheck the furniture straps', "openPage('chg:Safety:d:room:living')"))
      + feature('gtk', A.house(), 'GOOD TO KNOW', 'A screen keeps bugs out.', 'It won’t stop a fall. That’s what window stops are for.')
  };
  const NEXT = {
    setup: ['Next · Rolling', 'That little wiggle is going somewhere.', 'What to change before {p} first roll.', 'reaching'],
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
      stand: [['swindows', 'Windows and blinds', 'Stops so they only open 4 inches, and cordless blinds.', 'window', 'windows', '', 'stand'],
        ['tops', 'The coffee table', 'Mugs, candles and remotes slide back, or move up a shelf.', 'cup', null, '', 'stand']],
      cards: [
        { h: 'First, what’s on the floor.', device: () => photo(PH('small-risk'), 'Coins and a TV remote on the floor next to a baby’s play mat', [['Coins', 46, 76, 'l'], ['Remote batteries', 82, 62, 't']]),
          rows: [['small', 'Under the sofa', 'Coins and batteries love it under there. Check remote covers are screwed shut.', 'coin', 'small', 'Small things to look for', 'shared'],
            ['outlets', 'Outlets and cords', 'Right at {p} eye level. Covers {s} can’t pull out, and cords tucked away.', 'plug', 'outlets', 'Choosing outlet covers'],
            ['heat', 'Fireplace and heaters', 'Warm and fascinating. Block them off, and move sharp-edged tables aside.', 'thermo']] },
        { h: 'Then, anything {s} could pull on.', rows: [['anchor', 'Furniture and TVs', '{S’ll} use them to pull up. Strap them to the wall, even the heavy ones.', 'dresser', 'anchor', 'How to anchor them'],] }],
      next: ['Next · Stairs & doorways', 'Where could {s} go next?', 'Probably straight for the stairs.', 'stairs'] },
    stairs: { name: 'Stairs & doorways', icon: 'stairs', line: 'Gates and doors', eyebrow: 'Babyproofing · Stairs & doorways',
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
      standH: 'Up to the stovetop.', standNext: 'Two new things at counter height.', standLine: 'The stove and counter', standP: 'Knobs that turn and handles that stick out are irresistible now.',
      standDevice: () => pair([[PH('kitchen-before'), 'A stove with bare knobs and a pot handle sticking out', 'Bare knobs', 'Easy to turn', 'no'], [PH('kitchen-after'), 'The same stove with knob covers, an oven lock and the pot handle turned in', 'Covers and a lock', 'Handles turned in', 'ok']], true),
      stand: [['stove', 'The stove and oven', 'Knob covers, an oven lock, and a bracket so it can’t tip.', 'stove', 'kitchen', '', 'stand'],
        ['edges', 'The counter edge', 'Knives and the kettle cord, pushed well back from the edge.', 'pot', null, '', 'stand']],
      cards: [
        { h: 'Start with the low cupboards.', device: () => pair([[PH('storage-before'), 'A low wooden cabinet with plain doors', 'No latch', 'Opens with a tug', 'no'], [PH('storage-after'), 'The same cabinet with a child latch across the doors', 'Latched', 'Stays shut', 'ok']], true),
          rows: [['sink', 'Under the sink', 'Cleaners and detergent pods go up high, in their own bottles.', 'lock', 'storage', 'What to lock away'],
            ['drawers', 'Knives and drawers', 'Latch any drawer with knives, foil or plastic bags.', 'shield', 'storage', 'What to lock away']] },
        { gtk: ['drawer', 'One drawer just for {o}.', 'Fill a low drawer with plastic bowls and wooden spoons. {S} {get|gets} to explore, and the rest stays shut.'] },
        { h: 'Then, anything that dangles.', p: '{S’ll} pull on anything that hangs over an edge. The stove comes later, once {s} can stand.',
          rows: [['hot', 'Hot drinks and cords', 'Push mugs back from the edge, and keep appliance cords out of reach.', 'cup'],
            ['magnets', 'Fridge magnets', 'Move the small ones higher. Swallowed magnets are an emergency.', 'fridge']] }],
      next: ['Next · Bedrooms', 'Then, the bedrooms.', 'Yours counts too, if {s} {nap|naps} there.', 'bedrooms'] },
    bedrooms: { name: 'Bedrooms', icon: 'crib', line: 'Cribs and dressers', eyebrow: 'Babyproofing · Bedrooms',
      h1: 'Every room {s} {sleep|sleeps} in.', lead: 'The nursery’s probably ready. Yours, and anywhere {s} {nap|naps}, count too.',
      standH: 'Up to the windowsill.', standNext: 'Two quick ones up here.', standLine: 'Windows and tops', standP: 'A windowsill makes a great handhold, and dresser tops are in reach.',
      stand: [['swindows', 'Windows', 'Stops so they only open 4 inches, and no furniture beneath.', 'window', 'windows', '', 'stand'],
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
    <g stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"><rect x="20" y="30" width="86" height="54" rx="4" fill="#fff"/><path d="M20 66h86M36 30v36M52 30v36M68 30v36M84 30v36M26 84v10M100 84v10"/>
    <rect x="240" y="34" width="44" height="34" rx="6" fill="#fff"/><path d="M262 68v10M250 80h24M248 42q14 12 28 0"/>
    <path d="M118 56h110" stroke-dasharray="2 0"/><path d="m126 48-8 8 8 8M220 48l8 8-8 8"/></g>
    <text x="173" y="44" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="17" fill="${INK}">${esc(F('3 feet or more'))}</text>
    <text x="63" y="108" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="12.5" fill="#3c4540">${esc(F('Crib'))}</text>
    <text x="262" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="12.5" fill="#3c4540">${esc(F('Monitor and cord'))}</text></svg></figure>`;
  const poolDiagram = () => `<figure class="diagram" role="img" aria-label="${esc(F('A fence on all four sides keeps the pool apart from the house, with a gate that closes and latches by itself.'))}"><svg viewBox="0 0 320 132" aria-hidden="true">
    <path d="M30 72 50 54l20 18v22H30Z" fill="#fff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <text x="50" y="112" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="12.5" fill="#3c4540">${esc(F('House'))}</text>
    <rect x="120" y="16" width="182" height="96" rx="10" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 5"/>
    <rect x="142" y="34" width="138" height="60" rx="14" fill="#cfe7ea"/><text x="211" y="69" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="14" fill="#2f5a63">${esc(F('Pool'))}</text>
    <rect x="114" y="52" width="12" height="26" rx="3" fill="${INK}"/><text x="108" y="70" text-anchor="end" font-family="Inter,sans-serif" font-weight="700" font-size="12" fill="${INK}">${esc(F('Gate'))}</text>
    <text x="211" y="128" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="12.5" fill="#3c4540">${esc(F('Fenced on all 4 sides'))}</text></svg></figure>`;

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
    living: { h1: 'Try sitting on the floor.', lead: 'You’ll spot things you’ve walked past a hundred times.', cards: () =>
      story('Well, look what we found.', 'Coins and batteries end up under the sofa. Anything that small can go into {p} mouth.',
        photo(PH('small-risk'), 'Coins and a TV remote on the floor next to a baby’s play mat', [['Coins', 46, 76, 'l'], ['Remote batteries', 82, 62, 't']]), ['small'])
      + storyC('Right at {p} eye level.', 'Cover the outlets {s} could reach, and tuck cords behind furniture.', icon('plug'), ['outlets'])
      + storyC('And when {s} {start|starts} reaching up?', '{S’ll} pull up on anything. Strap furniture and TVs to the wall.', icon('dresser'), ['anchor'])
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Give {o} room to explore.', 'Gate off the fireplace and heaters, and move sharp tables aside.'),
      next: ['Next · Stairs & doorways', 'And when {s} {leave|leaves} the rug?', 'Probably straight for the stairs.', 'stairs'] },
    stairs: { h1: 'You can skip a few rooms.', lead: 'A few gates and closed doors do a lot of the work.', cards: () =>
      story('Start with the stairs.', 'Put a gate at the top and the bottom. The top one screws into the wall.',
        pair([[PH('gate-screwed'), 'A wooden gate screwed into the wall and banister at the top of the stairs', 'Screwed in', 'Top or bottom', 'ok'], [PH('gate-pressure-mesh'), 'A mesh pressure gate held between the walls by pads at the bottom of the stairs', 'Pressure gate', 'Bottom only', 'no']], true), ['gates'])
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'It only works when it’s shut.', 'Visitors and older kids forget. A little reminder goes a long way.')
      + storyC('Check the railings, too.', 'Babies can squeeze through surprisingly small gaps in railings and landings.', A.eyes(), null)
      + storyC('Some rooms can just stay shut.', 'Keep the laundry and garage closed, with a knob cover.', icon('lock'), null),
      next: ['Next · Kitchen', 'Now, about those cupboards.', 'The room with the most to open.', 'kitchen'] },
    kitchen: { h1: 'Who needs toys?', lead: 'Things to open, things to bang together. {S’s} going to love the kitchen.', cards: () =>
      storyC('Give {o} a drawer of {p} own.', 'Plastic bowls and wooden spoons keep {o} busy while you cook.', A.drawer(), null)
      + story('As for the other cupboards…', 'Cleaners and pods go up high. Latch anything with knives, foil or plastic bags.',
        pair([[PH('storage-before'), 'A low wooden cabinet with plain doors', 'No latch', 'Opens with a tug', 'no'], [PH('storage-after'), 'The same cabinet with a child latch across the doors', 'Latched', 'Stays shut', 'ok']], true), ['storage'])
      + storyC('It’s not just what’s down low.', 'Push hot mugs back, tuck cords away, and cook on the back burners with handles turned in.', A.cup(), null)
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'Got magnets on the fridge?', 'Move them up high. A swallowed magnet means a trip to the ER.'),
      next: ['Next · Bedrooms', '{P} room’s ready. How about yours?', 'Anywhere {s} {nap|naps} counts too.', 'bedrooms'] },
    bedrooms: { h1: 'Every room {s} {sleep|sleeps} in.', lead: '{P} nursery, your bedroom, anywhere {s} {spend|spends} time with you.', cards: () =>
      story('Remember that bare crib?', 'It stays that way. Keep it clear of blind cords, with the monitor 3 feet back.', cribDiagram(), ['cribspot'])
      + storyC('Now, what’s on your bedside table?', 'Medicines, coins and batteries land here. Lock medicines away, and move the rest up high.', icon('bag'), null)
      + feature('gtk', A.heart(), 'GOOD TO KNOW', 'That dresser looks sturdy.', 'Even heavy furniture can tip when {s} {try|tries} to climb it. Anchor dressers and shelves to the wall.', ['Strap furniture to the wall', ST('anchor')]),
      next: ['Next · Bathroom', 'One room we’d rather {s} skipped.', 'Easiest kept shut.', 'bathroom'] },
    bathroom: { h1: 'The best fix is a shut door.', lead: 'Close it when you leave. That’s one less room to worry about.', cards: () =>
      story('Even when it’s not bath time.', 'Babies can drown in an inch or two. Lock the toilet lid and empty buckets.',
        pair([[PH('pool-before'), 'A bathroom with the toilet lid up and a bucket of water on the floor', 'Lid up, bucket full', 'Easy to reach', 'no'], [PH('pool-after'), 'The same bathroom with the toilet lid locked and no bucket', 'Lid locked', 'Bucket put away', 'ok']], true), ['pool'])
      + story('While we’re by the bath…', 'Turn down the water heater, and test the bath with your wrist first.',
        `<div class="bignum"><span class="ic">${icon('thermo')}</span><div><strong>120°F</strong><small>${F('Set your water heater no higher.')}</small></div></div>`, null)
      + storyC('Finished getting ready?', 'Lock away medicines and toiletries, and put razors and hot hair tools out of reach.', icon('lock'), null),
      next: ['Next · Outside & water', 'That’s nearly the whole house.', 'Let’s head outside.', 'outside'] },
    outside: { h1: 'The world just got bigger.', lead: 'Doors, balconies and water all come into play now.', cards: () =>
      storyC('Where could {s} go on {p} own?', 'Latch the outside and garage doors, and keep balconies clear of anything to climb.', icon('home'), null)
      + story('And anywhere there’s water.', 'A pool needs a fence at least 4 feet high on all four sides, with a self-closing, self-latching gate.', poolDiagram(), ['pool'])
      + feature('gtk', A.water(), 'GOOD TO KNOW', 'Even with a fence.', 'Stay within arm’s reach whenever {s’s} near water. Empty wading pools and buckets after use.')
      + storyC('{S} {have|has} a little world to explore.', 'Clear the grass of small things, and lock away tools and chemicals. Then let {o} play.', icon('leaf'), null),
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
    let b = `<section class="hero artopen">${SPARK}<div class="eyebrow">${F(r.eyebrow)}</div><h1>${F(st.h1)}</h1><div class="oa"><p>${F(st.lead)}</p><span class="hart">${icon(r.icon)}</span></div></section>`;
    b += st.cards();
    b += helpRow();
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
    let b = `<section class="hero artopen">${SPARK}<div class="eyebrow">${F(stand ? 'Standing · ' + r.name : r.eyebrow)}</div><h1>${F(top[0])}</h1><div class="oa"><p>${F(top[1])}</p><span class="hart">${icon(r.icon)}</span></div></section>`;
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
    const lv = [[38, 'Newborn'], [70, 'Before sitting'], [102, 'Before standing']];
    const crib = y => `<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="${INK}" stroke-linecap="round" fill="none"><path d="M14 10v104M106 10v104M14 18h92M14 92h92" stroke-width="3.2"/>${[30, 44, 58, 72, 86].map(x => `<path d="M${x} 18v74" stroke-width="2.2" opacity=".55"/>`).join('')}</g><rect x="18" y="${y - 5}" width="84" height="10" rx="4" fill="${INK}"/></svg>`;
    return `<div class="cribs" role="img" aria-label="${esc(F('Three crib mattress heights: newborn, before sitting and before standing. Lower it to the ' + lv[now][1].toLowerCase() + ' setting now.'))}">${lv.map(([y, t], i) => `<div class="cribt${i === now ? ' on' : ''}"><div class="cbox">${crib(y)}</div><b>${esc(F(t))}</b>${i === now ? `<small>${F('✓ Time to lower')}</small>` : ''}</div>`).join('')}</div>`;
  };
  const NHTSA = ['Find a certified car-seat check', "window.open('https://www.nhtsa.gov/campaign/right-seat','_blank')"];
  const mine = () => ({ he: 'his', she: 'hers' })[(typeof babyPronouns === 'function' ? babyPronouns() : {}).s] || 'theirs';
  const STEP_STORY = {
    seat: { stage: 'First setup', h1: 'Ready for that first ride?', lead: '{S’ll} ride rear-facing in the back seat, never in front of an active airbag.', na: true, cards: () =>
      story('First, get the seat snug.', 'Use the seat belt or lower anchors as directed by your manuals, and check the recline indicator.',
        `<div class="bignum"><span class="ic">${icon('car')}</span><div><strong>${F('Under 1 inch')}</strong><small>${F('At the belt path, in any direction.')}</small></div></div>`, null)
      + story('Now buckle {o} in.', 'A snug harness keeps {o} securely in {p} seat during a crash.',
        photoAt(PH('seat-harness'), 'A baby in a rear-facing car seat with snug, flat straps and the chest clip at armpit level', [['At or below the shoulders', 58, Y(30), 'l'], ['Clip at armpit level', 51, Y(50), 'r'], ['Snug, flat straps', 45, Y(76), 'l']]), null,
        after('Pinch the strap at {p} shoulder. If you can grab a fold, tighten it.'))
      + storyC('What about when it’s cold?', 'A puffy coat can flatten in a crash, leaving the straps too loose. Buckle {o} in without it, then tuck a blanket over the straps.', A.coat(), null, link('Find a certified car seat technician', NHTSA[1])), next: 'sleep' },
    sleep: { stage: 'First setup', h1: 'It might look a little bare.', lead: 'And that’s exactly how you want it. Soft or loose bedding can block {p} breathing.', cards: () =>
      story('Just two things inside.', 'A firm, flat crib mattress and a fitted sheet. Nothing else.',
        PP('sleep-before', 'A crib with a bumper, a quilt, a pillow and stuffed toys', 'Looks cozy', 'Too much inside', 'sleep-after', 'The same crib, bare, with just a fitted sheet', 'Just right', 'Firm, flat, empty'), null)
      + storyC('But won’t {s} get cold?', 'A well-fitting, unweighted sleep sack or swaddle keeps {o} warm without a loose blanket.', A.sack(), null)
      + storyC('On {p} back, every sleep.', 'It’s the safest way to lower the risk of SIDS. Skip loungers and inclined sleepers.', A.moon(), null), next: 'cribspot' },
    cribspot: { stage: 'First setup', h1: 'What’s near {p} crib?', lead: 'Little hands find cords early, and cords can wrap around a neck.', na: true, cards: () =>
      story('Start with the window.', 'Keep {p} crib away from windows and choose cordless shades. Tying cords up isn’t enough.',
        PP('cribspot-before', 'A crib right beside a window with a corded blind', 'Corded blind', 'Right by the crib', 'cribspot-after', 'The crib moved away from the window, which has a cordless shade', 'Cordless shade', 'Crib moved away'), null)
      + story('And that baby monitor?', 'Soon {s} might be able to pull its cord into {p} crib. Keep both the monitor and cord at least 3 feet away.', cribDiagram(), null), next: 'changing' },
    changing: { stage: 'First setup', h1: 'Even newborns wiggle.', lead: 'A little setup makes diaper changes easier and safer.', na: true, cards: () =>
      story('Get everything ready first.', 'Keep diapers, wipes and clothes within your reach, not ' + mine() + '.',
        PP('changing-before', 'A changing table with a bare pad and nothing within reach', 'Nothing nearby', 'You’ll have to step away', 'changing-after', 'The same table with a strapped pad and a caddy of diapers and wipes beside it', 'All within reach', 'One hand stays on'), null)
      + storyC('One hand stays with {o}.', 'Even with the strap on, a little wiggle could send {o} over the edge. Forgot something? Just bring {o} along.', A.hand(), null), next: 'gear' },
    gear: { stage: 'First setup', h1: 'A little break for your arms.', lead: 'A swing or bouncer is handy while {s’s} awake and you’re nearby.', na: true, cards: () =>
      story('Found a spot for it?', 'Bouncers shift as {s} {move|moves}. Keep them on the floor, and always buckle {o} in.',
        PP('gear-before', 'A baby bouncer sitting on a kitchen counter', 'On the counter', 'It can tip off', 'gear-after', 'The same bouncer on a rug on the floor', 'On the floor', 'Nowhere to fall'), null)
      + storyC('What if {s} {drift|drifts} off?', '{P} chin can drop to {p} chest, which makes it hard to breathe. Move {o} to {p} crib or bassinet, on {p} back.', A.moon(), null)
      + storyC('How long can {s} use it?', '{S} might be ready to climb out before {s’s} too heavy for it. Check your model’s manual so you know when to stop.', A.book(), null), next: 'swaddle' },
    swaddle: { stage: 'Rolling', h1: 'Starting to try to roll?', lead: 'Time to stop swaddling. {S} {need|needs} {p} arms free if {s} {roll|rolls} onto {p} tummy.', na: true, naLabel: 'We don’t swaddle', cards: () =>
      story('Same cozy feeling, arms out.', 'Switch to a well-fitting, unweighted sleep sack that leaves both arms free.',
        PPn('swaddle-before', 'A baby asleep on their back in a crib, swaddled with arms in', 'Swaddled', 'Until then', 'swaddle-after', 'The same baby on their back in a sleep sack, arms free', 'Sleep sack', 'From then on'), null)
      + storyC('Missing {p} little cocoon?', 'It might take a few nights to get used to sleeping with {p} arms out.', A.swaddle(), null)
      + storyC('What if {s} {roll|rolls} in {p} sleep?', 'Always put {o} down on {p} back. Once {s} can roll both ways, {s} can stay put.', A.roll(), null), next: 'bassinet' },
    bassinet: { stage: 'Rolling', h1: '{S} still {fit|fits}. Is it time to move?', lead: 'Babies can outgrow a bassinet in more ways than one.', na: true, cards: () =>
      story('It’s not just about {p} size.', '{S} may learn to roll or push {r} up before reaching the weight limit. Check {p} bassinet’s manual to see when it’s time to move.',
        PPn('bassinet-before', 'A bassinet beside a bed', 'Bassinet', 'Until its first limit', 'bassinet-after', 'The same bedroom with a bare crib in place of the bassinet', 'Crib', 'From then on'), null, link('Set up {p} crib', "openPage('chg:Safety:d:step:sleep')"))
      + storyC('A bigger bed, but the same room.', 'Keep the crib in your room for at least the first six months.', A.house2(), null)
      + feature('gtk', A.crib2(), 'GOOD TO KNOW', 'Using a hand-me-down crib?', 'Skip drop-side cribs and any that have been recalled.'), next: 'mattress' },
    mattress: { stage: 'Rolling', h1: 'Rolling today. Sitting up soon.', lead: 'Let’s get the crib ready for what’s next.', cards: () =>
      story('That rail is about to feel a lot shorter.', 'Sitting up, {s} could lean over the rail and fall. Lower it before then, or when the manual says.', mattressDiagram(1), null)
      + feature('gtk', A.mobile(), 'WHILE YOU’RE THERE', 'Still got a mobile hanging up?', 'Soon {s’ll} be able to grab it. Take it down by 5 months or as soon as {s} {push|pushes} up on all fours, so {s} can’t get tangled in it.')
      + storyC('Before {s} {go|goes} back in…', 'Make sure the mattress support is securely fastened at every corner.', A.lock(), null), next: 'small' },
    small: { stage: 'Rolling', h1: '{S’s} not where you left {o}.', lead: 'A few rolls can take {o} surprisingly far. And whatever {s} {find|finds} will probably end up in {p} mouth.', cards: () =>
      story('Look beyond the play mat.', 'Coins and little toys can be choking hazards. A good rule of thumb: if it fits inside a toilet paper tube, keep it out of reach.',
        PP('small-before', 'Coins and a TV remote on the floor next to a baby’s play mat', 'Coins and a remote', 'Within rolling reach', 'small-after', 'The same floor, clear', 'All clear', 'Room to roll'), null)
      + storyC('Some of {p} finds hide a surprise.', 'Remotes and key fobs can hide button batteries. Make sure {s} can’t open their covers, and put away loose magnets.', A.remote(), null)
      + feature('peach', A.battery(), 'A LITTLE HEADS UP', 'Swallowed a battery or magnet?', 'They can cause serious injuries inside {p} body. Head to the ER right away if you think {s’ve} swallowed one, even if {s} {seem|seems} fine.')
      + storyC('Now {s} {have|has} room to roll.', 'Give {o} a firm mat on the floor, away from stairs, cords and sharp edges.', A.mat2(), null), next: 'bags' },
    bags: { stage: 'Rolling', h1: 'Having people over?', lead: 'You’ve cleared the floor, but guests might not think twice about putting a bag down.', na: true, cards: () =>
      story('Give their bags a little home.', 'Think medicines {s} could swallow or gum {s} could choke on. Show guests a high shelf or hook when they arrive.',
        PP('bags-before', 'An open handbag on the entryway floor', 'On the floor', 'Easy to dig into', 'bags-after', 'The same entryway with the bag hanging on a wall hook', 'Out of reach', 'On a high hook'), null), next: 'mattress2' },
    mattress2: { stage: 'Pulling up', h1: 'Soon {s’ll} stand in {p} crib.', lead: 'Time to lower that mattress again, before {s} can tumble over the rail.', cards: () =>
      story('All the way down now.', 'Use the lowest setting and make sure the mattress support is secure.', mattressDiagram(2), null)
      + storyC('Nothing to give {o} a boost.', 'Keep toys and pillows out so {s} can’t climb on them, and move furniture back.', A.blocks(), null), next: 'windows' },
    windows: { stage: 'Pulling up', h1: 'Windows are in reach now.', lead: 'A screen keeps bugs out, not babies in.', na: true, cards: () =>
      story('You can still let the fresh air in.', 'Fit stops that open 4 inches or less. On exit windows, use ones an adult can release.',
        PP('windows-before', 'A window swung wide open', 'Wide open', 'Room to fall', 'windows-after', 'The same window held a few inches open by a window stop', 'Window stop', '4 inches or less'), null)
      + storyC('What’s underneath the window?', 'Move furniture away so {s} can’t climb up to it.', A.dresser2(), null), next: 'kitchen' },
    kitchen: { stage: 'Pulling up', h1: 'Now {s} can reach the stove.', lead: 'Cooking dinner with a little explorer around takes a few extra precautions.', na: true, cards: () =>
      story('Those knobs look like toys to {o}.', 'Fit compatible knob covers or locks so {s} can’t accidentally turn on a burner.',
        photoAt(PH('stove-annot'), 'A stove with knob covers on every knob and a lock on the oven door', [['Back burners', 69, Y(32), 'l'], ['Knob covers', 40, Y(58), 'r'], ['Oven lock', 89, Y(82), 'l']]), null)
      + storyC('And that oven door?', 'It makes a handy climbing step. Fit a compatible oven lock.', A.lock(), null)
      + storyC('Even a heavy stove can tip.', 'Make sure its anti-tip bracket is installed.', A.stove(), null)
      + storyC('While dinner’s cooking…', 'Cook on the back burners with handles turned in, so {s} can’t pull hot food down.', A.pot(), null), next: null }
  };
  function stepStory(id) {
    const st = STEP_STORY[id], S = window.__sf, v = S.status(id);
    // Dec 19 (Yarden: "they don't feel like Sleep"): built like Sleep's subpages, words unchanged.
    // The tinted top card holds the title, the lead and the page's main visual; the first story's title labels the visual
    // and its line sits under it. Every other card is white with one icon or picture. The help row lives on the stage pages.
    const html = st.cards(), cut = html.indexOf('</section>') + 10;
    const m = /^<section class="card"><h2>([\s\S]*?)<\/h2>(?:<p>([\s\S]*?)<\/p>)?([\s\S]*)<\/section>$/.exec(html.slice(0, cut));
    let top = '';
    if (m) {
      let dev = m[3], tail = '';
      const li = dev.search(/<button class="link"|<p class="after"/); if (li > -1) { tail = dev.slice(li); dev = dev.slice(0, li); }
      const bare = /^<figure class="photo"/.test(dev);
      top = `<div class="vlab">${m[1]}</div>` + (bare ? dev : `<div class="viz">${dev}</div>`) + (m[2] ? `<p class="cap">${m[2]}</p>` : '') + tail;
    }
    let b = `<section class="shero">${SPARK}<div class="eyebrow">${F(st.stage)}</div><h1>${F(st.h1)}</h1><p class="sl">${F(st.lead)}</p>${top}</section>`;
    b += m ? html.slice(cut) : html;
    b += v === 'done' ? `<p class="roomdone">${F('✓ Done')} <button class="undo" onclick="sfSet('${id}','')">${F('Undo')}</button></p>`
      : v === 'na' ? `<p class="roomdone">${F(st.naLabel || 'Doesn’t apply to us')} <button class="undo" onclick="sfSet('${id}','')">${F('Undo')}</button></p>`
      : `<button class="donebtn" onclick="sfSet('${id}','done')">${F('Mark as done')}</button>` + (st.na ? `<button class="naquiet" onclick="sfSet('${id}','na')">${F(st.naLabel || 'Doesn’t apply to us')}</button>` : '');
    return `<div class="quiet-category hub-page hub-detail" data-overview="Safety" data-sfx-step="${id}" data-sf-step="${id}" style="${yearTheme('Safety')}">${typeof detailPageTop === 'function' ? detailPageTop('Safety') : ''}<div class="sfx sfs">${b}</div></div>`;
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
