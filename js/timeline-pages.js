/* Ahead · Timeline pages (Yarden, Dec 26): one change, and everything it touches.
   Only the six changes that reach into several guides get a page here: rolling, sitting, crawling, pulling up, first steps
   and separation anxiety. How each skill develops stays on its Development page, linked at the end. Every other change opens
   the one guide page that covers it (LINKS), so nothing is written twice. Built from the Development story pages' own cards
   (window.DVST, DVX_KIT). Copy uses {s}/{o}/{p} tokens. */
(function () {
  const V = () => window.DVST, K = () => window.DVX_KIT, F = s => K().F(s);
  const INK = '#584684';
  const ic = b => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
  const I = {
    crib: '<path d="M4 5v14M20 5v14M4 8h16M4 15h16"/><path d="M8 8v7M12 8v7M16 8v7"/>',
    stairs: '<path d="M3 19h5v-4h4v-4h4V7h5"/>',
    latch: '<rect x="5" y="4" width="14" height="16" rx="1.5"/><path d="M12 4v16M9.5 11v2M14.5 11v2"/>',
    outlet: '<rect x="6" y="4" width="12" height="16" rx="3"/><path d="M10 9v2M14 9v2M12 14.5v.5"/>',
    window: '<rect x="5" y="4" width="14" height="16" rx="1"/><path d="M12 4v16M5 12h14"/>',
    stove: '<rect x="5" y="4" width="14" height="16" rx="1.5"/><circle cx="9.5" cy="9" r="1.6"/><circle cx="14.5" cy="9" r="1.6"/><path d="M8 14.5h8"/>',
    cup: '<path d="M6 9h10v6a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4Z"/><path d="M16 11h1.5a2 2 0 0 1 0 4H16M9 6V4M13 6V4"/>',
    drop: '<path d="M12 4c4 5 6 8 6 10.5a6 6 0 0 1-12 0C6 12 8 9 12 4Z"/>',
    bed: '<path d="M4 18v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M4 15h16M7 10V7h10v3"/>',
    mobile: '<path d="M12 3v3M5 9c0-2 3-3 7-3s7 1 7 3M5 9v4M12 6v8M19 9v4"/><circle cx="5" cy="15" r="2"/><circle cx="12" cy="16" r="2"/><circle cx="19" cy="15" r="2"/>',
    door: '<path d="M7 21V4h10v17M4 21h16M14 12.5v.5"/>',
    house: '<path d="M4 11 12 4l8 7v9H4Z"/><path d="M10 20v-5h4v5"/>',
    walker: '<circle cx="12" cy="6" r="2.3"/><path d="M5 11h14l1.5 6h-17Z"/><circle cx="6" cy="19.5" r="1.3"/><circle cx="18" cy="19.5" r="1.3"/>'
  };
  const img = (src, alt, pos) => `<img class="heroimage" src="assets/${src}.jpg" alt="${F(alt)}" style="object-position:${pos || '50% 50%'}">`;
  const wide = (src, alt, pos) => `<img class="dvst-wide" src="assets/${src}.jpg" alt="${F(alt)}" loading="lazy" style="object-position:${pos || '50% 50%'}">`;
  const page = (id, html) => V().page('tl-' + id, html).replace(/(<div class="monthly-page-header">[\s\S]*?<h1>)[^<]*/, `$1Timeline`);
  const L = l => l ? K().link(l) : '';
  const sec = (h, p, inner, link) => `<section class="card"><h2>${F(h)}</h2><p>${F(p)}</p>${inner || ''}${L(link)}</section>`;
  const corner = (k, h, p, link) => `<section class="card keepicon"><h2>${F(h)}</h2><div class="corner">${ic(I[k])}</div><p>${F(p)}</p>${L(link)}</section>`;
  const round = l => `<div class="symptoms">${l.map(([k, b, s], i) => `<div><span class="qicon c${i}">${ic(I[k])}</span><strong>${F(b)}</strong><small>${F(s)}</small></div>`).join('')}</div>`;
  const tiles = l => `<div class="tiles">${l.map(([src, b, s, alt, pos]) => `<div class="t"><img src="assets/${src}.jpg" alt="${F(alt)}" loading="lazy"${pos ? ` style="object-position:${pos}"` : ''}><b>${F(b)}</b><small>${F(s)}</small></div>`).join('')}</div>`;
  const media = (h, p, src, b, t, link) => `<section class="card"><h2>${F(h)}</h2>${p ? `<p>${F(p)}</p>` : ''}<div class="media"><img src="assets/${src}.jpg" alt="" loading="lazy"><div><b>${F(b)}</b><span>${F(t)}</span></div></div>${(link && Array.isArray(link[0]) ? link.map(L).join('') : L(link))}</section>`;
  const tint = (cls, eb, art, h, p, link) => `<section class="card ${cls} feature"><div class="spot">${art}</div><div class="copy"><div class="eyebrow">${eb}</div><h2>${F(h)}</h2><p>${F(p)}</p>${L(link)}</div></section>`;
  const heads = (k, h, p, link) => tint('peach', 'A LITTLE HEADS UP', ic(I[k]), h, p, link);
  const good = (h, p, link) => tint('mint', 'GOOD TO KNOW', K().A.heart(), h, p, link);
  const hero = (eb, h, lead, vis) => V().hero(eb, h, lead, vis);
  const LOW = ['How low should it go?', 'chg:Sleep:d:mattress'];

  const PAGES = {
    roll: () => hero('Rolling · often 4–6 months', 'One little flip changes a lot.', 'Sleep, floor time and even diaper changes all need a little update.', img('timeline/roll', 'A baby on a play mat, rolling onto one side', '50% 60%'))
      + sec('First, the swaddle goes.', 'As soon as {s} {start|starts} trying to roll, {s} {need|needs} {p} arms free to push up.', tiles([['sleep/swaddle-before', 'Swaddle', 'Until {s} {try|tries} to roll', 'A swaddled baby in a crib'], ['sleep/swaddle-after', 'Sleep sack', 'From then on', 'A baby in a sleep sack with both arms free']]), ['When to stop swaddling', 'chg:Sleep:d:swaddleoff'])
      + good('Rolled over in {p} sleep?', 'Always start {o} on {p} back. Once {s} can roll both ways, {s} can stay how {s} {land|lands}.', ['Safe sleep as {s} {grow|grows}', 'chg:Sleep:d:safegrow'])
      + media('And by day, {s} {travel|travels}.', '', 'safety/rolling-clear', 'Off the blanket {s} {go|goes}.', 'And anything small in reach goes straight in {p} mouth.', [['Clear {p} play space', 'chg:Safety:d:step:small'], ['How rolling develops', 'chg:Development:d:rolling']])
      + heads('bed', 'Beds and sofas are out.', '{S} can roll off before you turn around. Keep a hand on {o} during changes, too.')
      + corner('crib', '{P} bassinet might be next.', 'Many aren’t made for babies who roll, so check what the manual says.', ['Move {o} to the crib', 'chg:Safety:d:step:bassinet']),

    sit: () => hero('Sitting up · often 6–9 months', 'Look, no hands!', 'Now {s} can use them for everything else. It changes {p} crib, bouncer and meals.', img('dev/hero-9', 'A baby sitting on the floor, holding a blanket and a toy bunny', '50% 40%'))
      + sec('Start with the crib.', 'Lower the mattress before {s} can sit on {p} own, so {s} can’t tip over the rail.', tiles([['safety/steps/mattress-before', 'Newborn height', 'The rail’s too low now', 'A crib with the mattress near the top'], ['safety/steps/crib-step1', 'One step down', 'Before {s} {sit|sits} up', 'A crib with the mattress one step lower']]), LOW)
      + heads('mobile', 'Then, look up.', 'Is there a mobile over the crib? Take it down before {s} can reach it.')
      + media('The bouncer’s had a good run.', '', 'safety/steps/gear-after', 'Stop once {s} {sit|sits} up.', '{S} can tip it, or climb out.', ['Using swings and bouncers safely', 'chg:Safety:d:gear'])
      + media('But meals? Those get easier.', '', 'outings/highchair', 'Ready for a high chair.', 'Sitting up steadily helps {o} eat solids safely.', ['Is {s} ready for solids?', 'chg:Feeding:mock:dirD:2'])
      + good('Expect a few topples.', '{P} hips are the last to steady, so sit {o} on a rug, not the sofa.', ['How sitting develops', 'chg:Development:d:sitting:9']),

    crawl: () => hero('Crawling · often 6–10 months', 'You put {o} down. Where’d {s} go?', 'Once {s} {move|moves}, the floor, the crib and even a picnic look a little different.', img('timeline/crawl', 'A baby crawling across the living room floor', '50% 45%'))
      + sec('Start down at {p} level.', 'Do these three before {s’s} on the move. {S’ll} be faster than you think.', round([['stairs', 'Stairs', 'Gates up'], ['latch', 'Cabinets', 'Latches on'], ['outlet', 'Outlets', 'Covers in']]), ['Get the house ready', 'safety-stage:rolling'])
      + corner('crib', 'Then, check the crib.', 'Up on hands and knees, {s} could tip over the rail. Lower the mattress if you haven’t yet.', LOW)
      + media('That picnic blanket won’t hold {o}.', '', 'dev/toy-ball', 'Pack something to chase.', 'A ball gives {o} somewhere to go, close to you.', ['Heading out together', 'topic:Out and about'])
      + good('Yes, backward counts.', '{P} arms are stronger than {p} legs at first. Some babies scoot instead, or skip crawling.', ['How babies get moving', 'chg:Development:d:moving']),

    pull: () => hero('Pulling up · often 9–12 months', 'Everything’s a handrail now.', 'The sofa, the dresser, your leg. Whatever {s} {grab|grabs} needs to stay put.', img('timeline/pull', 'A baby standing, holding on to a sofa', '50% 40%'))
      + sec('So, strap down the heavy stuff.', 'A dresser or TV can tip when {s} {pull|pulls} on it. Do this one first.', wide('safety/pulling', 'A baby pulling up on a dresser, with a TV nearby', '50% 40%'), ['Secure the furniture', 'chg:Safety:d:step:anchor'])
      + corner('crib', 'Drop the mattress again.', 'Before {s} can stand, put it at its lowest setting so {s} can’t climb over the rail.', LOW)
      + sec('Then, look a little higher.', 'What was safely out of reach last week might not be today.', round([['window', 'Windows', 'Add stops'], ['stove', 'Stove', 'Lock it'], ['cup', 'Hot drinks', 'Push them back']]), ['What {s} can reach now', 'safety-stage:pulling'])
      + good('Up is easier than down.', '{S} may call for you at night because {s’s} stuck standing. Practice bending {p} knees by day.', ['When {s} {stand|stands} up in the crib', 'chg:Sleep:d:moves'])
      + media('Next stop: sideways.', '', 'dev/walk-cruise', 'Put a toy along the sofa.', 'Stepping over to get it is how walking begins.', ['How standing and first steps develop', 'chg:Development:d:steps']),

    steps: () => hero('First steps · often 12–15 months', 'One step. Then, plop.', 'Sitting down hard is part of learning. {S’ll} do it a lot, then get right back up.', img('timeline/steps', 'A baby taking a step toward a parent’s open hands', '50% 40%'))
      + corner('house', 'Hold off on the shoes.', 'Bare feet help {o} balance. Buy a pair once {s’s} walking outside.', ['Finding {p} first pair', 'chg:Daily rhythm:d:steps']).replace(/(<div class="corner">)[\s\S]*?(<\/div>)/, (m, a, b) => a + K().A.foot() + b)
      + sec('Now {s} can get there faster.', 'You’ve babyproofed most of this. Check these three again.', round([['window', 'Windows', 'Stops still on'], ['stove', 'Stove', 'Still locked'], ['drop', 'Any water', 'Stay in reach']]), ['What {s} can reach now', 'safety-stage:pulling'])
      + heads('walker', 'Skip the walker with a seat.', 'It can roll down stairs, and it won’t help {o} walk sooner.')
      + media('Something to push, instead?', '', 'dev/toy-push', 'Pick a heavy, steady one.', 'It shouldn’t tip when {s} {lean|leans}. Keep it on flat floors.', ['How standing and first steps develop', 'chg:Development:d:steps'])
      + V().say('Still holding on at 12 months?', 'Plenty of babies are. Mention it if {s’s} not walking on {p} own by 18 months.'),

    sep: () => hero('Separation anxiety · often from 8 months', 'You only went to the kitchen.', '{S} {know|knows} you’re gone now, but not when you’ll be back. That’s what the tears are about.', img('timeline/sep', 'A baby in a grandmother’s arms, reaching for a parent at the door', '50% 35%'))
      + corner('door', 'So, say a real goodbye.', 'A hug, the same few words, then go. Sneaking out can make {o} watch you more closely.', ['When goodbyes get hard', 'chg:Development:d:goodbyes'])
      + media('Peekaboo is practice for this.', '', 'dev/play-peekaboo', 'Gone, then back again.', 'Every round shows {o} that you return.')
      + sec('Bedtime is a goodbye, too.', '{S} may cry as you leave, or call for you at night. Keep it short, and the same every time.', wide('sleep/goodbye', 'A parent leaning into a crib to say goodnight', '50% 40%'), ['Crying as you leave?', 'chg:Sleep:d:goodbye'])
      + heads('house', 'Starting childcare soon?', 'Goodbyes are harder at this age. A few short visits first can help.', ['Make {p} first day easier', 'chg:Childcare:d:ready'])
      + V().say('It’s hard on you, too.', '{S’s} this upset because you’re {p} safe place. By about age 2, it usually eases.')
  };

  /* The other changes: the guide page each one opens. [route, onclick when the page needs its own opener] */
  const LINKS = {
    crying: ['chg:Sleep:d:crying'], smile: ['chg:Development:d:smiles:2'], nights: ['chg:Sleep:s:1'], regress: ['chg:Sleep:d:regress'],
    twonaps: ['chg:Sleep:s:4'], tooth: ['chg:Daily rhythm:d:gums'], carseat: ['chg:Out and about:d:car'], words: ['chg:Development:d:sounds:12'],
    milk: ['chg:Feeding:d:milk12'], ready: ['chg:Feeding:mock:dirD:2', '__fdxGo(2)'], solids: ['chg:Feeding:mock:dirD:3', '__fdxGo(3)'],
    finger: ['chg:Feeding:mock:dirD:3', '__fdxGo(4)'], meals: ['chg:Feeding:mock:dirD:4', '__fdxGo(5)']
  };
  const open = id => LINKS[id] ? LINKS[id][1] || `openPage('${LINKS[id][0]}')` : `openPage('chg:Timeline:c:${id}')`;
  window.__ya.C.forEach(c => { c.go = open(c.id); });
  window.__ya.open = open;   // Home's "coming soon" cards use the same destinations.

  const base = window.changesRoute;
  window.changesRoute = function (r) {
    const m = /^chg:Timeline:c:(\w+)$/.exec(String(r));
    if (m && PAGES[m[1]]) return page(m[1], PAGES[m[1]]());
    if (m && LINKS[m[1]]) return window.changesRoute(LINKS[m[1]][0]);   // an old link to a page that moved into its guide
    return base.apply(this, arguments);
  };
})();
