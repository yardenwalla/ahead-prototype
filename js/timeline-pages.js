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
    chair: '<path d="M4 9c2 6 6 8 14 6"/><path d="M4 9l3-2c1 4 4 6 11 6v2"/><path d="M8 15l-3 4h14"/>',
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

  /* Dec 26, round 2 (Yarden: "it kind of feels like things are jumping around"): each page follows one thread, and every card picks up
     where the last one stopped. Rolling: night, then morning. Sitting: sleeps, plays, eats. Crawling: the floor, the crib, outside.
     Goodbyes: small ones to big ones. Pulling up: grab, reach, stuck, sideways. First steps: feet, something to hold, off {s} go.
     The Next card hands over to the next change in the year. */
  const next = (id, when, h, lab) => `<a class="next" role="button" tabindex="0" onclick="openPage('chg:Timeline:c:${id}')"><small>${F((lab || 'Next') + ' · ' + when)}</small><strong>${F(h)}</strong><b>›</b></a>`;

  const PAGES = {
    roll: () => hero('Rolling · often 4–6 months', 'One little flip changes a lot.', '{S} can move when you least expect it. That affects sleep, playtime and diaper changes.', img('timeline/roll', 'A baby on a play mat, rolling onto one side', '50% 60%'))
      + sec('At bedtime, the swaddle goes.', 'As soon as {s} {start|starts} trying to roll, {s} {need|needs} {p} arms free to push up.', tiles([['sleep/swaddle-before', 'Swaddle', 'Until {s} {try|tries} to roll', 'A swaddled baby in a crib'], ['sleep/swaddle-after', 'Sleep sack', 'From then on', 'A baby in a sleep sack with both arms free']]), ['When to stop swaddling', 'chg:Sleep:d:swaddleoff'])
      + good('And if {s} {flip|flips} overnight?', 'Always start {o} on {p} back. Once {s} can roll both ways, {s} can stay how {s} {land|lands}.', ['Safe sleep as {s} {grow|grows}', 'chg:Sleep:d:safegrow'])
      + corner('crib', 'Still in a bassinet?', 'Many aren’t made for babies who roll, so check the weight and age limits in the manual.', ['Move {o} to the crib', 'chg:Safety:d:step:bassinet'])
      + heads('mobile', 'Take the crib mobile down.', 'Do it by 5 months, before {s} can reach up and grab it.')
      + media('{S} won’t stay on {p} mat for long.', '', 'dev/play-roll-interest', 'Give {o} room to roll.', 'Put a toy to the side for {o} to reach, and pick up anything small.', [['Clear {p} play space', 'chg:Safety:d:step:small'], ['How rolling develops', 'chg:Development:d:rolling']])
      + heads('bed', 'Diaper changes get lively.', '{S} can roll off in a second. Keep a hand on {o}, there and on the sofa, or move to the floor.')
      + next('sit', 'often 6–9 months', 'Soon, {s’ll} want to sit up and see.'),

    sit: () => hero('Sitting up · often 6–9 months', 'Look, no hands!', 'Sitting up opens a whole new way to play and eat, and means a few changes around the house.', img('dev/hero-9', 'A baby sitting on the floor, holding a blanket and a toy bunny', '50% 40%'))
      + sec('Is {p} crib ready for this?', 'Lower the mattress before {s} can sit on {p} own, so {s} can’t tip over the rail.', tiles([['safety/steps/mattress-before', 'Newborn height', 'The rail’s too low now', 'A crib with the mattress near the top'], ['safety/steps/crib-step1', 'One step down', 'Before {s} {sit|sits} up', 'A crib with the mattress one step lower']]), LOW)
      + media('Playtime just got interesting.', '', 'dev/play-bang-two', 'A toy for each hand.', '{S’ll} grab, shake and bang. {S’ll} topple at first, too, so give {o} somewhere soft.', ['How sitting develops', 'chg:Development:d:sitting:9'])
      + heads('chair', 'Time to retire the bouncer.', 'Put it away before {s} can sit up or climb out. The floor’s more fun, anyway.', ['Using bouncers safely', 'chg:Safety:d:gear'])
      + sec('{S} could soon join you for dinner.', 'Sitting upright with a steady head is one sign {s’s} getting ready for solids.', wide('outings/highchair', 'A baby sitting upright in a high chair, eating', '50% 25%'), ['Is {s} ready for solids?', 'chg:Feeding:mock:dirD:2'])
      + next('crawl', 'often 6–10 months', 'Next, {s’ll} want to go get it.'),

    crawl: () => hero('Crawling · often 6–10 months', 'You put {o} down. Where’d {s} go?', 'For the first time, {s} can go after what catches {p} eye. The whole house is {p} playground.', img('timeline/crawl', 'A baby crawling across the living room floor', '50% 45%'))
      + media('Everything’s worth exploring now.', '', 'dev/crawl-go', 'Let {o} go and find out.', 'A rolling ball, a cardboard box, the space under the table. It’s all new.')
      + sec('See the house from {p} level.', 'Get down on the floor and pick up small things. Do these before {s’s} on the move, too.', round([['stairs', 'Stairs', 'Gates up'], ['latch', 'Cabinets', 'Latches on'], ['outlet', 'Outlets', 'Covers in']]), ['Get the house ready', 'safety-stage:rolling'])
      + corner('crib', '{S’ll} practice in {p} crib, too.', 'Up on hands and knees, {s} could tip over the rail. Check the mattress is already down.', LOW)
      + media('When you’re out, {s} {want|wants} down.', '', 'dev/toy-ball', 'Bring a ball along.', 'It gives {o} something to chase, close to you.', ['Heading out together', 'topic:Out and about'])
      + good('And if {s} {don’t|doesn’t} crawl?', 'That can be fine. Some babies scoot, start out backward or skip crawling altogether.', ['How babies get moving', 'chg:Development:d:moving'])
      + next('sep', 'often from 8 months', '{S} might not like it when you leave.', 'Also around this age'),

    sep: () => hero('Separation anxiety · often from 8 months', 'You only went to the kitchen.', 'Leaving the room feels like a big deal now. {S} {know|knows} you can go, but not when you’ll be back.', img('timeline/sep', 'A baby in a grandmother’s arms, reaching for a parent at the door', '50% 35%'))
      + corner('door', 'Don’t disappear without saying goodbye.', 'A hug, the same few words, then go. Sneaking out can make {o} watch you more closely.', ['When goodbyes get hard', 'chg:Development:d:goodbyes'])
      + media('Little goodbyes are good practice.', '', 'dev/play-peekaboo', 'Start with peekaboo.', 'Then try a quick trip to the next room. {S’ll} learn that you always come back.')
      + sec('Then comes the big one: bedtime.', '{S} may cry as you leave, or call for you at night. Keep it short, and the same every time.', wide('sleep/goodbye', 'A parent leaning into a crib to say goodnight', '50% 40%'), ['Crying as you leave?', 'chg:Sleep:d:goodbye'])
      + heads('house', 'Starting childcare soon?', 'That’s a harder goodbye at this age. A few short visits first can help.', ['Make {p} first day easier', 'chg:Childcare:d:ready'])
      + V().say('It’s hard on you, too.', 'Some goodbyes will be harder than others. A familiar routine and a caregiver you trust can help you both.')
      + next('pull', 'often 9–12 months', '{S’s} been eyeing the sofa.', 'Meanwhile'),

    pull: () => hero('Pulling up · often 9–12 months', 'Everything’s a handrail now.', '{S’s} using furniture to get onto {p} feet. Things out of reach yesterday might not be today.', img('timeline/pull', 'A baby standing, holding on to a sofa', '50% 40%'))
      + sec('Not everything is a good handrail.', 'A dresser or TV can tip when {s} {pull|pulls} on it. Strap them to the wall before {s} {stand|stands}.', wide('safety/pulling', 'A baby pulling up on a dresser, with a TV nearby', '50% 40%'), ['Secure the furniture', 'chg:Safety:d:step:anchor'])
      + sec('What else can {s} reach now?', 'That’s more than last week, so give these three a check.', round([['window', 'Windows', 'Add stops'], ['stove', 'Stove', 'Lock it'], ['cup', 'Hot drinks', 'Push them back']]), ['What {s} can reach now', 'safety-stage:pulling'])
      + corner('crib', '{S’ll} stand up in the crib, too.', 'Put the mattress at its lowest setting before {s} {start|starts}, so {s} can’t climb out.', LOW)
      + good('Getting down is trickier.', '{S} might master standing before sitting back down, even at 2 a.m. Practice bending {p} knees by day.', ['When {s} {stand|stands} up in the crib', 'chg:Sleep:d:moves'])
      + media('{P} first steps might be sideways.', '', 'dev/walk-cruise', 'Put a toy further along.', 'Those little side steps are helping {o} learn to walk.', ['How standing and first steps develop', 'chg:Development:d:steps'])
      + next('steps', 'often 12–15 months', 'Then one day, {s} {let|lets} go.'),

    steps: () => hero('First steps · often 12–15 months', 'One step. Then, plop.', 'A few wobbly steps, a tumble and another go. That’s how walking begins.', img('timeline/steps', 'A baby taking a step toward a parent’s open hands', '50% 40%'))
      + media('{S} won’t give up crawling yet.', '', 'dev/walk-steps', 'A few steps, then down.', 'Walking’s hard work. In a hurry, {s} may still crawl.')
      + corner('house', 'Time for {p} first shoes?', 'Bare feet are best for practicing indoors. Shoes protect {p} feet once {s’s} walking outside.', ['Finding {p} first pair', 'chg:Daily rhythm:d:steps']).replace(/(<div class="corner">)[\s\S]*?(<\/div>)/, (m, a, b) => a + K().A.foot() + b)
      + media('Something to hold on to can help.', '', 'dev/toy-push', 'Pick a heavy, steady one.', 'It shouldn’t tip when {s} {lean|leans}. Keep it on flat floors.', ['How standing and first steps develop', 'chg:Development:d:steps'])
      + heads('walker', 'Just not a walker with a seat.', 'It can roll down stairs, and it won’t help {o} walk sooner.')
      + sec('{S’s} faster. Is the house ready?', 'On two feet, {s} can be out of the room before you’ve turned around.', round([['door', 'Outside doors', 'Keep locked'], ['stairs', 'Stairs', 'Gates shut'], ['drop', 'Any water', 'Stay in reach']]), ['What {s} can reach now', 'safety-stage:pulling'])
      + V().say('What if {s’s} still holding on?', 'Plenty of babies are at 12 months. Mention it if {s’s} not walking alone by 18 months, or sooner if you’re worried.')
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
