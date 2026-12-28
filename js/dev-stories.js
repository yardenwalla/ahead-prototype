/* Ahead · Development story pages, Dec 21 (approved by Yarden): one page per promise on the stage page.
   d:sitting:<6|9> "How sitting develops" · d:moving "How babies get moving".
   Built from the stage page's own cards (window.DVX_KIT, js/dev-cohesive.js). Styles: design-src/dev-cohesive/extra.css.
   Every milestone keeps its "Seen it". Photos are Ahead's own. Copy uses {s}/{o}/{p} pronoun tokens. */
(function () {
  const K = () => window.DVX_KIT;
  const F = s => K().F(s);
  const D = 'assets/dev/', INK = '#584684';
  const key = l => journeySkillKey(l);
  const seen = l => typeof devSkillSeen === 'function' ? devSkillSeen(l) : typeof skillSeen === 'function' && skillSeen(l);

  const ic = b => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
  const I = {
    behind: '<circle cx="8" cy="6" r="3"/><path d="M3 20v-4a5 5 0 0 1 8-4"/><circle cx="16.5" cy="11.5" r="2.3"/><path d="M12 20c0-3 2-4.5 4.5-4.5S21 17 21 20Z"/>',
    rug: '<path d="M5 8h14l2 9H3Z"/><path d="M7 11h10M6.5 14h11M3 17v2M7.5 17v2M12 17v2M16.5 17v2M21 17v2"/>',
    sofa: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3Z"/><path d="M4 3l16 18"/>',
    tripod: '<circle cx="13" cy="5.5" r="2.5"/><path d="M12 8.5 8 18h9"/><path d="M12.5 10 17 14v4"/><path d="M4 21h16"/>',
    sit: '<circle cx="12" cy="6" r="3"/><path d="M12 9v6M12 11l-5-3M12 11l5-3M5 19c2-3 4-4 7-4s5 1 7 4Z"/>',
    up: '<path d="M4 19h16M6 15c5 0 9-2 10-9"/><path d="m12.5 8.5 3.5-3.5 3 4"/>',
    belly: '<circle cx="18" cy="11" r="2.5"/><path d="M3 17c5 0 9-1 12.5-4M12 14.5l3 3.5h3"/><path d="M3 21h18"/>',
    bottom: '<circle cx="11" cy="5.5" r="2.5"/><path d="M11 8.5v8h7M11 11l-4 5"/><path d="M4 20h9m5 0h2m-4-2 2 2-2 2"/>',
    heart: '<path d="M12 20S4 15 4 9.5A4 4 0 0 1 12 8a4 4 0 0 1 8 1.5C20 15 12 20 12 20Z"/>',
    face: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1.5 2.5 5.5 2.5 7 0M9 9.5v.5M15 9.5v.5"/>',
    laugh: '<circle cx="12" cy="12" r="8.5"/><path d="M8 13h8c0 5-8 5-8 0ZM8 9.5l1.5-1 1.5 1M13 9.5l1.5-1 1.5 1"/>',
    eye: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    chat: '<path d="M4 11c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5-3.5 6.5-8 6.5c-1 0-2-.1-3-.4L5 19l.8-3.2C4.6 14.5 4 13 4 11Z"/>',
    ear: '<path d="M7 10a5 5 0 0 1 10 0c0 4-4 4.5-4 8a2.5 2.5 0 0 1-5 .5M10 10a2 2 0 0 1 4 0c0 1.5-1.5 2-2 3"/>',
    note: '<path d="M9 17V6l9-2v11"/><circle cx="6.5" cy="17" r="2.5"/><circle cx="15.5" cy="15" r="2.5"/>',
    hand: '<path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V11V5a1.5 1.5 0 0 1 3 0v6V6.5a1.5 1.5 0 0 1 3 0V14c0 4-2 6.5-5.5 6.5-3 0-4.5-1.5-6-4.5l-1.3-2.5c-.7-1.5 1-2.4 2-1.2Z"/>',
    pinch: '<path d="M4 18c3 1 6 .5 8-1.5l5-5M7 10c2-2 4-2 5.5-.5L15 12"/><circle cx="18.5" cy="9" r="1.5"/>',
    cup: '<path d="M6 6h10l-1 13H7ZM16 9h2.5a2 2 0 0 1 0 5H15.5"/>',
    spoon: '<ellipse cx="8" cy="8" rx="3" ry="4" transform="rotate(-45 8 8)"/><path d="m10.5 10.5 9 9"/>',
    ball: '<circle cx="12" cy="12" r="8"/><path d="M4.5 10c5 2 10 2 15 0M12 4c-3 5-3 11 0 16"/>',
    box: '<path d="M4 11h16l-1.5 9h-13ZM12 3v5m-2-2 2 2 2-2"/>',
    door: '<path d="M7 21V4h10v17M4 21h16M14 12.5v.5"/>',
    mirror: '<ellipse cx="12" cy="9.5" rx="5.5" ry="6.5"/><path d="M12 16v5M10 8l2-2"/>',
    head: '<circle cx="7.5" cy="9" r="3.5"/><path d="M10.5 11.5c4 0 8 2 9.5 6H6l1.5-5M3 20.5h18"/>',
    kick: '<circle cx="6" cy="12" r="2.5"/><path d="M8.5 13h6l3-5 2 1M14.5 13l4 2.5M9 11l1-4M3 19h18"/>',
    arms: '<circle cx="12" cy="10" r="3"/><path d="M12 13v7M12 15 6 9V5M12 15l6-6V5"/>',
    stand: '<circle cx="9" cy="5.5" r="2.5"/><path d="M9 8v7l-1 5M9 15l2.5 5M9 10.5l6-.5M15 9h6v11h-6Z"/>',
    walk: '<circle cx="11" cy="5" r="2.5"/><path d="M11 7.5 10 14l-3 6M10 14l4 2 1 4M10.5 9.5 7 12M11 9.5l4 2"/><path d="M18 8h3m-1.5-1.5L21 8l-1.5 1.5"/>',
    towel: '<circle cx="8" cy="12" r="5"/><circle cx="8" cy="12" r="2"/><path d="M8 7h9a5 5 0 0 1 0 10H8"/>',
    stop: '<path d="M8.5 4h7L20 8.5v7L15.5 20h-7L4 15.5v-7Z"/><path d="M8.5 12h7"/>',
    clap: '<path d="M7 19 4 12l2-1 2 3 1-8h2l1 6M17 19l3-7-2-1-2 3-1-8h-2l-1 6M12 2v1.5"/>',
    roll: '<circle cx="12" cy="13" r="4.5"/><path d="M4 11a8.5 8.5 0 0 1 15-3.5M20 4v4h-4"/><path d="M4 21h16"/>'
  };
  const CRIB = `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 14v56M82 14v56M14 22h68"/><path d="M26 22v30M38 22v30M58 22v30M70 22v30" stroke-width="2"/><path fill="#fff" d="M14 52h68v10H14Z"/><path d="M48 30v14m-5-5 5 5 5-5"/></svg>`;
  const LOOK = `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M10 42s13-20 34-20 34 20 34 20-13 20-34 20-34-20-34-20Z"/><circle cx="44" cy="42" r="10" fill="#fdeee6"/><circle cx="44" cy="42" r="4" fill="${INK}"/><path d="M8 74h74"/></svg>`;

  const after = t => `<p class="after">${F(t)}</p>`;
  const page = (k, html) => `<div class="quiet-category hub-page hub-detail dvx dvst eyebrow-raw" data-overview="Development" data-dev-story="${k}" style="${typeof yearTheme === 'function' ? yearTheme('Development') : ''}">${monthlyPageHeader('Development')}${html}</div>`;
  const hero = (eb, h, lead, vis) => `<section class="hero"><div class="herocopy"><div class="eyebrow">${F(eb).toUpperCase()}</div><h1>${F(h)}</h1><p>${F(lead)}</p></div>${vis}</section>`;
  const sec = (h, p, inner, link) => `<section class="card"><h2>${F(h)}</h2><p>${F(p)}</p>${inner}${link ? K().link(link) : ''}</section>`;
  const heads = (art, h, p, link) => `<section class="card peach feature"><div class="spot">${art}</div><div class="copy"><div class="eyebrow">A LITTLE HEADS UP</div><h2>${F(h)}</h2><p>${F(p)}</p>${K().link(link)}</div></section>`;
  const round = l => `<div class="symptoms">${l.map(([k, b, s], i) => `<div><span class="qicon c${i}">${ic(I[k])}</span><strong>${F(b)}</strong><small>${F(s)}</small></div>`).join('')}</div>`;
  const tiles = l => `<div class="tiles${l.length === 3 ? ' three' : ''}">${l.map(([src, b, s, alt]) => `<div class="t"><img src="${D + src}${/\.png$/.test(src) ? '' : '.jpg'}" alt="${F(alt || '')}"><b>${F(b)}</b><small>${F(s)}</small></div>`).join('')}</div>`;
  const seeBtn = (l, name) => seen(l) ? `<span class="hub-chip is-done">${F('Seen')} ✓</span>` : `<button class="hub-seen" aria-label="${F('Seen it: ' + name)}" onclick="hubSeen('${key(l)}')">${F('Seen it')}</button>`;
  const rows = l => `<div class="rows">${l.map(([k, b, s, skill], i) => `<div class="r still"><span class="ic c${i}">${ic(I[k])}</span><span class="t"><b>${F(b)}</b><small>${F(s)}</small></span>${seeBtn(skill, b)}</div>`).join('')}</div>`;

  /* ---------- How sitting develops ---------- */
  const pin = (t, y, dx, dy) => `<i class="dvst-dot" style="left:${dx}%;top:${dy}%"></i><span class="dvst-lab" style="top:${y}%">${F(t)}</span>`;
  const crib = () => {
    const a = typeof answers === 'object' && answers ? answers : {};
    const low = a.mattressLowered === 'Yes' || a.mattressLowest === 'Yes', sits = seen('Sits without support') || a.sit === 'Yes';
    if (low) return '';
    return heads(CRIB, sits ? 'Time to lower {p} crib mattress.' : '{S’ll} practice in the crib.', sits ? '{S’s} sitting on {p} own now, so do it before {p} next sleep.' : 'Lower the mattress before {s} can sit without support.', ['How low should it go?', 'chg:Sleep:d:mattress']);
  };
  function sitting(ref) {
    const early = ref < 9;
    return page('sitting', hero('How sitting develops', 'It began with tummy time.', 'Balance grows from the top down: {p} neck first, then {p} back, then {p} hips.',
      `<div class="dvst-photo"><img class="heroimage" src="${D}sit-side.jpg" alt="${F('A baby sitting on a rug, seen from the side')}">${pin('1 · Neck', 36, 49, 37)}${pin('2 · Back', 55, 49, 56)}${pin('3 · Hips', 76, 46, 77)}</div>`)
      + sec('So why {do|does} {s} still topple?', '{P} hips are the last to steady. Just turning to look at you can tip {o} over.', round([['behind', 'Sit behind', 'Ready to catch'], ['rug', 'On the floor', 'Rug or mat'], ['sofa', 'Skip the sofa', 'Too far to fall']]))
      + sec('Make wobbling a game.', 'Every time {s} {lean|leans} and {come|comes} back up, {p} balance gets some practice.',
        tiles([['play-toy-beside-knee', 'Toy by {p} knee', 'Lean, then back up', 'A baby leaning toward a toy, a parent’s hands at the waist'], early ? ['sit-support', 'Your hands there', 'Hold {p} hips steady', 'A parent’s hands holding a baby’s hips'] : ['play-empty-basket', 'Basket in front', 'Both hands get busy', 'A baby taking toys out of a basket']]), ['More ways to play', 'chg:Development:d:more:' + ref])
      + crib()
      + (early ? sec('And then, look: no hands!', 'Most babies lean on their hands by 6 months, and sit without help by 9.', rows([['tripod', 'Leans on {p} hands', 'Like a little tripod.', 'Leans on hands when sitting'], ['sit', 'Sits without help', 'Both hands free to play.', 'Sits without support']]))
        : sec('And then, look: no hands!', 'Two big moments to watch for. Most babies do both by 9 months.', rows([['sit', 'Sits without help', 'Both hands free to play.', 'Sits without support'], ['up', 'Sits up on {p} own', 'From lying down to sitting.', 'Gets into sitting']]) + after('Not sitting on {p} own by 9 months? Ask {p} pediatrician. No need to wait for a checkup.'), ['What those free hands do next', 'chg:Development:d:hands:9'])));
  }

  /* ---------- How babies get moving ---------- */
  const moving = () => page('moving', hero('How babies get moving', 'And {s’s} off! Well, almost.', 'Crawling often starts with some rocking, like {s’s} revving {p} little engine.',
      tiles([['crawl-fours', 'All fours', 'Up {s} {go|goes}', 'A baby up on hands and knees'], ['crawl-rock', 'Rocking', 'Back and forth', 'A baby rocking on hands and knees'], ['crawl-go', 'Crawling', 'Off to explore', 'A baby crawling toward a ball']]))
    + `<section class="card"><h2>${F('Wait, {are|is} {s} going backward?')}</h2><div class="corner">${K().A.crawl()}</div><p>${F('{P} arms are often stronger than {p} legs, so at first {s} may push back.')}</p></section>`
    + sec('There’s more than one way across.', 'Crawling often starts between 6 and 10 months. Some babies skip it.', round([['belly', 'Army crawl', 'On {p} tummy'], ['bottom', 'Scooting', 'On {p} bottom'], ['roll', 'Rolling', 'Over and over']]))
    + `<section class="card"><h2>${F('Always dragging one side?')}</h2><p>${F('Tell {p} pediatrician. Mention it, too, if {s’s} not getting around by 12 months.')}</p></section>`
    + heads(LOOK, 'Now, look from down there.', 'Cords, coins, the stairs. What could {s} get to?', ['Get the house ready', 'safety-stage:rolling'])
    + sec('Give {o} somewhere to go.', 'A favorite toy, just out of reach, often does it. Frustrated? Move it a little closer.', `<img class="dvst-wide" src="${D}play-toy-reach.jpg" alt="${F('A baby on hands and knees, looking at a soft ball')}">`));

  /* ---------- The other eight (Dec 21) ----------
     R(kind, ref) finds a stage's milestone by its real name, so "Seen it" always saves the same skill as All milestones. */
  const wide = (src, alt, pos) => `<img class="dvst-wide" src="${D + src}.jpg" alt="${F(alt)}"${pos ? ` style="object-position:${pos}"` : ''}>`;
  const big = (src, alt, pos) => `<img class="heroimage" src="${D + src}.jpg" alt="${F(alt)}" style="object-position:${pos || '50% 50%'}">`;
  const say = (h, p) => `<section class="card"><h2>${F(h)}</h2><p>${F(p)}</p></section>`;
  const media = (h, p, src, b, t, link) => `<section class="card"><h2>${F(h)}</h2>${p ? `<p>${F(p)}</p>` : ''}<div class="media"><img src="${D + src}${/\.png$/.test(src) ? '' : '.jpg'}" alt=""><div><b>${F(b)}</b><span>${F(t)}</span></div></div>${link ? K().link(link) : ''}</section>`;
  const good = (spot, h, p, link) => `<section class="card mint feature"><div class="spot">${K().A[spot]()}</div><div class="copy"><div class="eyebrow">GOOD TO KNOW</div><h2>${F(h)}</h2><p>${F(p)}</p>${link ? K().link(link) : ''}</div></section>`;
  const firstsBy = (n, h, l, note) => sec(h, `Most babies do ${l.length === 2 ? 'both' : 'these'} by ${n} months.`, rows(l) + (note ? after(note) : ''));
  const one = (n, h, what, row, note) => sec(h, `Most babies ${what} by ${n} months.`, rows([row]) + (note ? after(note) : ''));
  const BED = CRIB.replace('<path d="M48 30v14m-5-5 5 5 5-5"/>', '');
  const PIN = `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="42" cy="40" r="26" fill="#fff"/><path d="m61 59 18 16"/><circle cx="36" cy="38" r="4" fill="#fdeee6"/><circle cx="49" cy="45" r="3" fill="#fdeee6"/></svg>`;
  const TV = `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M18 26h56v44H18Z"/><path d="M18 40h56M18 55h56M42 33h8M42 47.5h8M42 62.5h8M24 70v6M68 70v6M32 26V14M60 26V14M24 14h44"/></svg>`;

  const head = ref => page('head', hero('How head control develops', ref < 4 ? 'A wobble, then a look around.' : 'Look who’s looking around.', ref < 4 ? '{P} neck does the work at first. Then {p} shoulders and arms join in.' : '{P} neck is stronger now, so {s} can keep up with whatever’s going on.',
      tiles([['ms/m2-head', 'A quick peek', 'By 2 months', 'A newborn lifting the head on a blanket'], ['m4-elbows', 'Up on elbows', 'By 4 months', 'A baby propped on both elbows'], ['m6-straight-arms', 'Straight arms', 'By 6 months', 'A baby pushing up on straight arms']]))
    + (ref < 4 ? sec('Until then, you’re the neck support.', '{P} head is heavy and {p} neck tires fast, so keep a hand behind it.', tiles([['play-close-face', 'Held close', 'Hand behind {p} head', 'A parent’s hand behind a newborn’s head'], ['play-lap-sway', 'In your arms', '{P} head on your arm', 'A baby’s head resting on a parent’s arm']]))
      : media('Can you stop holding {p} head?', '', 'ms/m4-head-steady', 'Try it upright.', 'No wobbling or flopping? Then {s’s} got it.'))
    + sec('Give {o} something worth looking up for.', ref < 4 ? 'You’re the best view in the room. If {s} {fall|falls} asleep, move {o} to {p} own bed, on {p} back.' : 'The floor gives {o} room to push up. Sleepy? Move {o} to {p} own bed, on {p} back.', tiles([['play-floor-company', 'Your face', 'Down at {p} level', 'A dad lying on the floor, face to face with a baby'], ref < 4 ? ['play-tummy-picture', 'A bold picture', 'Propped in front', 'A baby on the tummy looking at a zebra picture'] : ['reaching-6w', 'A favorite toy', 'Just in front', 'A baby on the tummy reaching for a ball']]))
    + (ref < 4 ? one(2, 'There it is!', 'lift their head during tummy time', ['head', 'Lifts {p} head', 'Just for a moment.', 'Lifts head during tummy time'])
      : firstsBy(4, 'You’ll see it when…', [['head', '{P} head stays steady', 'With no hand behind it.', 'Keeps head steady while held'], ['belly', 'Up on {p} elbows', 'During tummy time.', 'Pushes onto elbows during tummy time']])));

  const rolling = () => page('rolling', hero('How rolling develops', 'There’s a lot of rocking before that first flip.', '{S’s} working out how to get {p} whole body to follow {p} head.',
      tiles([['roll-rock', 'Rocking', 'Onto one side', 'A baby on the back, rocking to one side'], ['roll-tummy-back', 'Tummy to back', 'Often first', 'A baby partway through a roll'], ['roll-back-tummy', 'Back to tummy', 'Often later', 'A baby who has rolled onto the tummy']]))
    + sec('Make some room to practice.', 'Use a blanket on the floor, not a swing, sofa or bed. {S} can roll off in a second.', tiles([['play-floor-company', 'You, to one side', '{S’ll} turn to find you', 'A dad lying on the floor beside a baby'], ['play-barefoot-kicks', 'Free feet', 'Kicking helps {o} turn', 'A baby kicking bare feet']]))
    + good('heart', '{S} went the other way!', 'That happens, too. Most start between 4 and 6 months, in whatever order works.')
    + say('Stuck on {p} tummy, and not happy about it?', 'Getting back is a separate trick. Turn {o} over, and {s’ll} be ready to try again.')
    + sec('Get {p} crib ready first.', '{S’ll} need {p} arms free to push up, and the mobile out of reach by 5 months.', tiles([['../sleep/swaddle-before', 'Swaddle', 'Until {s} {try|tries} to roll', 'A swaddled baby in a crib'], ['../sleep/swaddle-after', 'Sleep sack', 'From then on', 'A baby in a sleep sack with both arms free']]), ['When to stop swaddling', 'chg:Sleep:d:swaddleoff'])
    + heads(BED, 'What if {s} {roll|rolls} in {p} sleep?', 'Always start {o} on {p} back. Once {s} can roll both ways, {s} can stay how {s} {land|lands}.', ['Safe sleep as {s} {grow|grows}', 'chg:Sleep:d:safegrow'])
    + one(6, 'And there {s} {go|goes}!', 'roll from tummy to back', ['roll', 'Rolls over', 'Tummy to back.', 'Rolls tummy to back']));

  /* One page, one job (Yarden, Dec 21): every card answers the exact thing the parent tapped. Anything else gets its own page or stays in its own guide. */
  const small = ['What’s too small?', 'chg:Safety:d:step:small'];
  const hands = {
    4: () => page('hands', hero('How grasping develops', 'That was no accident.', 'First {s} {stare|stares} at {p} hands. Then {s} {find|finds} out what they can do.',
        tiles([['ms/m4-hands', 'Studying', 'Look, fingers!', 'A baby studying a hand'], ['ms/m4-swipes', 'Swiping', 'So close', 'A baby swiping at a hanging toy'], ['ms/m4-holds-toy', 'Holding', 'For a moment', 'A baby holding a rattle']]))
      + say('Why does {s} keep missing?', '{P} eyes and hands are still learning to team up. Every miss helps.')
      + sec('Set {o} up for a win.', 'Pick something light, and hold it where {p} hand already is.', tiles([['play-easy-grip', 'A light rattle', 'Touch it to {p} palm', 'A parent offering a ring rattle'], ['play-crinkle-book', 'A crinkly page', 'Squeeze, crinkle', 'A baby touching a crinkle book']]))
      + good('hand', 'And then {s} {drop|drops} it.', 'Letting go comes later. For now, toys just fall out. Hand it back and let {o} try again.')
      + firstsBy(4, 'Look at those hands go.', [['eye', 'Studies {p} hands', 'Like {s} just found them.', 'Studies their hands'], ['hand', 'Swipes at toys', 'Hits count. So do misses.', 'Swipes at toys'], ['ball', 'Holds a toy', 'When you hand it over.', 'Holds a toy placed in their hand']])),
    9: () => page('hands', hero('What those hands do next', 'Look, both hands!', 'They’re done holding {o} up, so now they get to work together.', tiles([['tile-9-movement', 'Passing', 'Hand to hand', 'A baby holding a small wooden toy in both hands'], ['play-bang-two', 'Banging', 'For the noise', 'A baby tapping two blocks together'], ['play-empty-basket', 'Emptying', 'Out it all comes', 'A baby taking toys out of a basket']]))
      + sec('It doesn’t have to be a toy.', 'One hand holds, the other one plays. The kitchen is full of good stuff.', tiles([['play-spoon-bowl', 'Spoon and bowl', 'Tap, tap, tap', 'A baby tapping a wooden bowl with a spoon'], ['play-floor-drum', 'Upside-down tub', 'A two-handed drum', 'A baby patting an upside-down tub']]))
      + good('hand', 'Now offer a second toy.', '{P} hand’s already full, so now what? Swap? Drop? Bang them together?')
      + firstsBy(9, 'Good teamwork, hands.', [['hand', 'Passes a toy across', 'From one hand to the other.', 'Passes objects between hands'], ['ball', 'Bangs things together', 'You’ll hear it.', 'Bangs objects together']])),
    12: () => page('hands', hero('The pincer grasp', 'One tiny piece at a time.', 'No more scooping with {p} whole hand. {S} can be picky now.', tiles([['hand-rake', 'Whole hand', 'Often by 9 months', 'A baby’s whole hand raking up pieces of carrot'], ['hand-pinch', 'Thumb and finger', 'Often by 12 months', 'A baby’s thumb and finger picking up one piece of carrot']]))
      + heads(PIN, 'Yes, {s} found that crumb.', 'And the coin, and the button. If {s} can see it, {s} can pick it up.', small)
      + sec('Mealtime is the best practice.', 'Small, soft pieces give those fingers a reason to work.', tiles([['../feeding_new/ml-pinch', 'A few at a time', 'Soft enough to squash', 'A baby’s fingers picking up a small piece of food'], ['play-lift-flap', 'Not hungry?', 'Flaps are fun to pinch', 'A baby with a lift-the-flap book']]))
      + sec('So, how {are|is} {s} picking things up?', 'The whole-hand sweep usually comes first.', rows([['hand', 'Rakes it in', 'Often by 9 months.', 'Rakes food with fingers'], ['pinch', 'Picks up tiny things', 'Often by 12 months.', 'Picks up small things with thumb and finger']])))
  };

  const feet = () => page('feet', hero('Finding {p} feet', 'Hello, toes!', 'They’ve been there all along. {S} just figured out how to reach them.', big('play-feet-discovery', 'A baby on the back holding both feet', '50% 60%'))
    + sec('Give those toes some air.', 'Bare feet are easier to grab, and there’s more to feel.', tiles([['play-barefoot-kicks', 'Socks off', 'When it’s warm enough', 'A baby kicking bare feet'], ['play-touch-rhyme', 'A toe rhyme', 'One little toe at a time', 'A dad playing with his baby’s feet']]))
    + good('foot', 'It’s a little workout, too.', 'It works the tummy muscles {s’ll} need to roll and sit.')
    + say('Catch it at diaper time.', 'It often starts around 4 to 6 months, when {s’s} on {p} back with nothing on {p} feet.'));

  const mouthing = () => page('mouthing', hero('Exploring with {p} mouth', 'Everything gets a taste test.', 'It’s not always hunger or teething. {P} mouth is how {s} {learn|learns} what things are like.', big('m6-mouthing', 'A baby chewing a teething ring', '50% 25%'))
    + sec('So give {o} good things to chew.', 'Clean, too big to swallow, and nothing that can come loose.', round([['ball', 'A teether', 'Firm, in one piece'], ['cup', 'A small cup', 'Light, no lid'], ['spoon', 'A baby spoon', 'Soft tip']]))
    + heads(PIN, 'Now, what’s on the floor?', 'If it can fit in {p} mouth, it will end up there. Clear small things before {s} {play|plays}.', small)
    + one(6, 'What {have|has} {s} tried so far?', 'explore this way', ['face', 'Explores with {p} mouth', 'Toys, fingers, your chin.', 'Puts things in mouth to explore']));

  const smiles = {
    2: () => page('smiles', hero('Faces and first smiles', 'Is that smile for you?', 'The sleepy ones just happen. The real ones come when {s} {see|sees} your face.',
        tiles([['ms/m2-face', 'Staring', 'From the start', 'A newborn looking up at a parent'], ['ms/m2-smiles', 'Smiling back', '6–8 weeks', 'A baby smiling at a parent'], ['ms/m4-smiles-first', 'Smiling first', 'By 4 months', 'A baby starting a smile']]))
      + sec('Get close. Closer than that.', '{S} {see|sees} best about 8 to 12 inches away. That’s your face when you’re holding {o}.', wide('play-close-face', 'A parent holding a newborn close, face to face', '50% 40%'))
      + sec('No smile back yet?', 'A long stare can mean {s’s} working on it. Not by 2 months? Mention it at the checkup.', tiles([['play-smile-pause', 'Smile, then pause', 'Count to five', 'A mom smiling down at her baby'], ['play-expression', 'Try a new face', 'One at a time', 'A mom making a surprised face']]))
      + firstsBy(2, '{S} already {know|knows} that face.', [['eye', 'Looks at your face', 'While you hold {o} or talk.', 'Looks at your face'], ['arms', 'Lights up', 'When you come close.', 'Seems glad to see you'], ['face', 'Smiles back', 'You smile, then {s} {do|does}.', 'Smiles back at you']])),
    4: () => page('smiles', hero('The first chuckle', 'Was that a laugh?', 'Almost! Chuckles are the warm-up. The big belly laughs come next.',
        tiles([['ms/m2-smiles', 'A smile', 'By 2 months', 'A baby smiling at a parent'], ['ms/m4-chuckles', 'A chuckle', 'By 4 months', 'A baby chuckling'], ['tile-6-social', 'A real laugh', 'By 6 months', 'A baby laughing']]))
      + sec('What’s so funny? You are.', 'Small and silly works best. Too big or too loud can startle {o}.', tiles([['play-sock-puppet', 'A silly voice', 'Sock puppets welcome', 'A dad playing with a sock puppet'], ['play-mirror-company', 'A funny face', 'In the mirror, too', 'A mom and baby looking in a mirror']]))
      + good('smile', 'Tough crowd today?', 'Try again when {s’s} fed, rested and wide awake. Tired babies don’t laugh at much.')
      + one(4, 'Did you hear it?', 'chuckle', ['laugh', 'Chuckles', 'Shorter than a full laugh.', 'Chuckles during play'])),
    6: () => page('smiles', hero('Laughing out loud', 'Best sound in the house.', 'You’ll do some very silly things to hear it again.', big('area-6-social', 'A mom laughing with her baby'))
      + sec('Do it again. And again.', '{S} {know|knows} what’s coming now, and waiting for it is half the fun.', tiles([['play-peekaboo', 'Peekaboo', 'Gone… and back!', 'A mom playing peekaboo'], ['play-body-song', 'Songs with moves', 'Here comes the tickle', 'A dad and baby playing an action song']]))
      + say('Too much of a good thing?', 'If {s} {turn|turns} away or {start|starts} to fuss, take a break. Even a good joke gets tiring.')
      + good('smile', 'Not a big laugher?', 'Some babies giggle at everything. Others make you work for it.')
      + one(6, 'Heard it yet?', 'laugh out loud', ['laugh', 'Laughs out loud', 'At a game or a funny face.', 'Laughs']))
  };

  /* ---------- Making tummy time easier (Dec 23): why is it hard? → give a boost → still no? → sleepy? → play ---------- */
  const pins = (src, alt, l, pos) => `<div class="photo"><img src="${D + src}.jpg" alt="${F(alt)}" style="object-position:${pos || '50% 50%'}">${l.map(([t, x, y, side]) => `<span class="ah-pin is-${side}" style="left:${x}%;top:${y}%"><i></i><span>${F(t)}</span></span>`).join('')}</div>`;
  const tummy = () => page('tummy', hero('Making tummy time easier', 'Not a fan? Fair enough.', 'There’s not much to see face down. A little boost helps {o} look up.',
      pins('tummy-newborn', 'A newborn on a floor mat with a rolled towel under the chest and both arms in front', [['Rolled towel', 42.5, 70, 'b'], ['Arms in front', 76, 72, 'b']]))
    + sec('So, give {o} a boost.', 'Only when {s’s} awake and you’re right beside {o}. When looking up is easier, {s’ll} try for longer.', round([['towel', 'Roll it', 'A small towel'], ['belly', 'Tuck it', 'Under {p} chest'], ['face', 'Join {o}', 'Down at {p} level']]))
    + media('Still not having it?', '', 'tummy-side', 'Try {p} side for a bit.', 'Put the towel behind {p} back, and stay right there.')
    + `<section class="card peach feature"><div class="spot">${BED}</div><div class="copy"><div class="eyebrow">A LITTLE HEADS UP</div><h2>${F('Eyes getting heavy?')}</h2><p>${F('Move {o} onto {p} back in {p} own sleep space. Tummy time is only for when {s’s} awake.')}</p></div></section>`
    + sec('Ready to play down there?', 'A bold picture or a slow song gives {o} something to look up for.', '', ['Tummy time games', 'chg:Development:d:more:2']));

  const firstSounds = ref => page('sounds', hero('First little sounds', 'That little “aah” was a hello.', '{S’s} finding out {s} {have|has} a voice, and that you answer it.',
      tiles([['ms/m2-sounds', 'Little sounds', '“Ah,” “eh”', 'A baby making a small sound'], ['ms/m4-coos', 'Coos', '“Ooo,” “aah”', 'A baby cooing'], ['ms/m4-sounds-back', 'Answering', 'You, then {o}', 'A mom and baby talking face to face']]))
    + sec('What do you even talk about?', 'Whatever you’re doing right now. Hearing you talk is how {s} {learn|learns} to talk.', tiles([['play-change-chat', 'Diaper chat', 'Say what you’re doing', 'A dad talking to his baby at the changing table'], ['play-book-voices', 'A picture book', 'It’s not too early', 'A mom reading to her baby']]), ['More play ideas', 'chg:Development:d:more:' + ref])
    + media('Then leave a little gap.', '', 'play-song-listen', 'Say a line, then count to five.', 'A sound, a look or a kick can all be {p} turn.')
    + good('eye', 'Looking away is fine, too.', '{S’s} taking a little break. Wait, and {s’ll} be back.')
    + (ref < 4 ? one(2, 'What did {s} say?', 'make sounds besides crying', ['chat', 'Makes little sounds', 'Not just crying.', 'Makes sounds beyond crying'])
      : firstsBy(4, 'Now you’re having a chat.', [['chat', 'Coos', 'Soft and sing-songy.', 'Coos'], ['note', 'Answers you', 'You talk, then {s} {do|does}.', 'Makes sounds back to you'], ['arms', 'Calls you back', 'With a sound or a wiggle.', 'Uses sounds or movement to keep your attention']])));
  const sounds = {
    2: () => firstSounds(2), 4: () => firstSounds(4),
    6: () => page('sounds', hero('Raspberries and squeals', 'Pffffbbbt.', 'That’s {o} practicing for talking. It just comes with a lot of drool.', big('area-6-talking', 'A mom and baby face to face, making sounds'))
      + say('And the squealing?', '{S’s} playing with {p} voice, finding out how high and how loud it goes. (Very.)')
      + K().card({ h: 'Say it right back.', p: 'It’s silly, and it’s how {s} {learn|learns} that people take turns talking.', chat: [['smile', '“Pffbbt!”', '{P} turn'], ['chat', '“Pffbbt!”', 'Your turn'], ['clock', 'Now wait.', '{P} turn again']] })
      + sec('Got any other noises?', 'Pop your lips, click your tongue. See which one {s} {try|tries}.', tiles([['play-sound-answer', 'Up close', 'So {s} can see your lips', 'A mom making a sound to her baby'], ['play-mirror-faces', 'In a mirror', 'Watch both mouths go', 'A mom and baby at a mirror']]))
      + firstsBy(6, 'What are you hearing?', [['chat', 'Blows raspberries', 'Tongue out, lots of bubbles.', 'Blows raspberries'], ['note', 'Squeals', 'High, happy and loud.', 'Squeals'], ['face', 'Takes turns', 'Back and forth, like a chat.', 'Takes turns making sounds with you']])),
    9: () => page('sounds', hero('From babble to words', '“Mamama!” Wait, did {s} mean me?', 'Probably not yet. {S} {say|says} it for fun first, and the meaning catches up.',
        tiles([['tile-9-talking', '“Bababa”', 'Just for fun, by 9 months', 'A baby babbling at a parent'], ['says-mama', '“Mama”', 'For you, by 12 months', 'A baby reaching up and looking at a parent']]))
      + say('Answer like it’s a real word.', 'Say it back, then add one. “Bababa? Ball! You see the ball.”')
      + media('Your sing-song voice helps.', '', 'play-open-close', 'Slow, with real words.', 'It helps {o} listen and pick out the sounds.')
      + one(9, 'So chatty.', 'babble', ['chat', 'Babbles', 'Like “bababa.”', 'Makes repeated babbles'], 'No babbling by 9 months? Ask {p} pediatrician. No need to wait for a checkup.')),
    12: () => page('sounds', hero('First words', 'This time, “mama” really means you.', 'So does “dada,” or whatever {s} {call|calls} you. If {s} {mean|means} it, it counts.', big('play-song-pause', 'A dad and baby talking on the floor', '50% 35%'))
      + sec('Name what {s’s} looking at.', 'Follow {p} eyes or {p} pointing finger. It sticks better when it’s {p} idea.', tiles([['play-leaf-watch', 'Out and about', '“A leaf! A green leaf.”', 'A mom and baby looking up at leaves'], ['play-action-book', 'In a book', 'Whatever {s} {pat|pats}', 'A dad and baby with a picture book']]))
      + say('{S’ll} learn it from you, not a screen.', 'Words come from people talking with {o}. Video calls with family are the exception.')
      + good('chat', 'Only a word or two?', 'That’s plenty at this age. Close enough counts, too, like “ba” for ball.')
      + one(12, 'Listen for this one.', 'have a name for a parent', ['chat', 'A name for you', 'Whatever yours is.', 'Uses a name for a parent'], 'Not yet? Mention it at the checkup. Waving and pointing count, too.'))
  };

  const named = () => page('name', hero('Looking when you call {p} name', 'Did somebody call me?', 'Out of everything you say all day, {s’s} starting to pick out {p} name.', big('tile-9-social', 'A baby turning toward someone calling', '50% 30%'))
    + say('Say it once. Then wait.', 'Pick a quiet moment, and give {o} a few seconds to turn.')
    + sec('Make it worth turning for.', 'If {p} name means something good is coming, {s’ll} look more often.', tiles([['play-peek-corner', 'A game', '“Maya… peekaboo!”', 'A mom peeking around a sofa'], ['play-ball-turns', 'A turn', '“Maya, ready?”', 'A dad and baby rolling a ball']]))
    + good('eye', 'Did {s} just ignore you?', 'A good toy can win. Try again when {s’s} not so busy.')
    + one(9, 'Try it today.', 'look when you call their name', ['ear', 'Looks at {p} name', 'When you call it.', 'Looks when you call their name'], 'Rarely turns by 9 months? Ask {p} pediatrician. No need to wait for a checkup.'));

  const understands = () => page('understands', hero('What {s} already {understand|understands}', '{S’s} been listening.', '{S} {know|knows} far more words than {s} can say.', big('play-follow-point', 'A mom and baby looking where she points', '50% 30%'))
    + sec('Want to see it?', 'Ask, then wait. {P} eyes may answer before {p} hands do.', tiles([['play-roll-ball', '“Where’s the ball?”', 'Watch where {s} {look|looks}', 'A baby with a ball'], ['play-hello-wave', '“Say bye-bye!”', 'You might get a wave', 'A mom and baby waving']]))
    + say('And “no”?', '{S} may stop for a second. Save it for what matters, and distract {o} for the rest.')
    + one(12, 'Did {s} pause?', 'stop at “no,” even briefly,', ['stop', 'Pauses at “no”', 'For a moment, at least.', 'Pauses or stops at “no”']));

  const figuring = {
    2: () => page('figuring', hero('What {s} can see', '{P} eyes do the exploring for now.', '{S} can’t reach for things yet, so you bring the world to {o}.', big('play-bold-picture', 'A newborn looking at a striped card', '50% 35%'))
      + sec('Bold beats cute.', 'Strong black-and-white shapes are the easiest thing for {o} to see right now.', tiles([['play-chest-chat', 'Your face', 'Still {p} favorite', 'A dad and baby face to face'], ['play-follow-toy', 'One toy', 'Move it slowly', 'A baby’s eyes on a soft toy']]))
      + media('Give {o} the grand tour.', '', 'play-outside-pause', 'Stop at the window.', 'And the lamp, and the front door. Give {o} time to look at each one.')
      + firstsBy(2, 'What are you looking at, little one?', [['eye', 'Watches you', 'As you move around.', 'Watches you move'], ['ball', 'Looks at a toy', 'For a few seconds.', 'Looks at a toy for a few seconds']])),
    9: () => page('figuring', hero('Looking for a dropped toy', 'Where did it go?', 'Not long ago, {s} would have moved on. Now {s} {go|goes} looking for it.', big('dropped-toy', 'A baby in a high chair looking down at a toy on the floor', '50% 40%'))
      + say('That’s why {s} {drop|drops} things.', 'Down it goes, then {s} {look|looks}. {S’s} checking what happens. Every. Single. Time.')
      + sec('Hide it, but not too well.', 'Let a little bit show at first, so {s} can work it out.', tiles([['play-hidden-toy', 'Under a cloth', 'With a corner showing', 'A baby lifting a cloth off a toy'], ['play-peek-corner', 'Behind the sofa', 'It was you!', 'A mom peeking around a sofa']]))
      + say('Then cover it all the way.', 'By about 12 months, {s} may find a toy with nothing showing, if {s} {see|sees} you hide it.')
      + sec('Did {s} find it?', 'The dropped toy often comes first.', rows([['eye', 'Looks for a dropped toy', 'Often by 9 months.', 'Looks for a dropped object'], ['box', 'Finds a hidden one', 'Often by 12 months.', 'Looks for something you hide']])))
  };

  const copying = () => page('copying', hero('Learning by copying', 'Careful, {s’s} watching you.', 'Stir a bowl, sip a cup, answer the phone. {S’ll} want a turn at all of it.',
      tiles([['play-stir-bowl', 'Stirring', 'Dinner’s ready', 'A dad and baby stirring bowls'], ['play-pretend-cup', 'Sipping', 'An empty cup', 'A baby pretending to drink'], ['play-feed-teddy', 'Feeding', 'Teddy’s hungry', 'A baby feeding a teddy bear']]))
    + say('Show {o} once, nice and slow.', 'Then hand it over. It won’t go how you did it, and that’s the good part.')
    + sec('Good things to copy.', 'Short and easy to see works best.', tiles([['tile-12-social', 'Pat-a-cake', 'Clap, then wait', 'A baby clapping'], ['play-stack-pair', 'One on top', 'Then hand {o} a block', 'A baby stacking two soft blocks']]))
    + heads(LOOK, 'Not everything’s for copying.', 'Take your medicine out of {p} sight, so {s} {don’t|doesn’t} try it, too.', ['Lock away medicines', 'chg:Safety:d:step:storage'])
    + one(12, 'Your little copycat.', 'join in games like this', ['clap', 'Plays pat-a-cake', 'You start, {s} {join|joins} in.', 'Joins games like pat-a-cake']));

  const goodbyes = () => page('goodbyes', hero('When goodbyes get hard', 'Suddenly, only you will do.', '{S} {know|knows} you’re still out there somewhere, and {s} {want|wants} you back.', big('m6-familiar-people', 'A dad holding a laughing baby', '50% 20%'))
    + sec('So how do you leave?', 'Quickly, and out loud. Slipping out can make {o} watch you more closely.', round([['heart', 'A hug', 'One good one'], ['chat', 'A line', '“Back soon!”'], ['door', 'Then go', 'Even if {s} {cry|cries}']]), ['Starting childcare soon?', 'chg:Childcare:d:ready'])
    + sec('Peekaboo is goodbye practice.', 'You disappear, then come right back.', tiles([['play-peekaboo', 'Behind your hands', 'Gone… and back', 'A mom playing peekaboo'], ['play-peek-corner', 'Around the sofa', 'Gone a little longer', 'A mom peeking around a sofa']]))
    + good('clock', 'It does get easier.', 'It often starts around 9 months, and fades by about age 2. Bedtime can feel it, too.', ['Easier bedtime goodbyes', 'chg:Sleep:d:goodbye'])
    + firstsBy(9, 'Signs {s} {miss|misses} you.', [['heart', 'Reacts when you go', 'Looks, reaches or cries.', 'Reacts when you leave'], ['face', 'Loves peekaboo', 'Waits for your face.', 'Enjoys peekaboo']]));

  const waving = () => page('waving', hero('Waving bye-bye', 'They’ve left. Now {s} {wave|waves}.', 'First waves often show up late, once the door’s already closed. {S’s} catching on.', big('tile-12-talking', 'A baby waving', '50% 30%'))
    + sec('Give {o} lots of little goodbyes.', 'The dog, the bus, the bathwater going down. {S} {learn|learns} it by watching you.', tiles([['play-hello-wave', 'Wave together', 'At every goodbye', 'A mom and baby waving'], ['play-mirror-faces', 'In the mirror', 'Two babies to wave at', 'A mom and baby at a mirror']]))
    + one(12, 'Was that a wave?', 'wave goodbye', ['hand', 'Waves goodbye', 'On time or not.', 'Waves goodbye']));

  const steps = () => page('steps', hero('Standing and first steps', 'Holding on, then letting go.', '{S’ll} spend weeks practicing for those few seconds.',
      tiles([['walk-pull', 'Pulling up', 'Both hands on', 'A baby pulling up to stand at a sofa'], ['walk-cruise', 'Cruising', 'Along the sofa', 'The same baby stepping sideways along the sofa'], ['walk-steps', 'Letting go', 'Just a step or two', 'The same baby taking a step without holding on']]))
    + say('Should {s} be walking by now?', 'Most babies aren’t yet. First steps often come between 12 and 15 months. Ask at a checkup if {s’s} not walking by 18 months.')
    + sec('Getting up is the easy part.', 'If {s’s} stuck standing, bend {p} knees and guide {o} onto {p} bottom.', `<div style="margin-top:12px">${big('sit-back-down', 'A dad helping a baby at the sofa bend and sit down', '50% 45%')}</div>`, ['How low should the crib go?', 'chg:Sleep:d:mattress'])
    + media('Give {o} a reason to let go.', '', 'gen/cruise-to-you.png', 'You, down low, arms open.', 'Or a favorite toy, a step past the end of the sofa.')
    + heads(TV, 'The good stuff’s in reach.', 'Strap dressers and TVs to the wall before {s} {pull|pulls} up on one.', ['Secure the furniture', 'chg:Safety:d:step:anchor'])
    + `<section class="card"><h2>What about shoes?</h2><div class="corner">${K().A.foot()}</div><p>${F('Bare feet are best inside. {S} can feel the floor and grip it. Save shoes for outside.')}</p></section>`
    + good('shield', 'And a baby walker? Skip it.', 'The kind {s} {sit|sits} in can roll down stairs, and it won’t help {o} walk sooner.')
    + firstsBy(12, 'Cameras ready.', [['stand', 'Pulls up to stand', 'Holding something steady.', 'Pulls up to stand'], ['walk', 'Steps along the sofa', 'One hand, then the other.', 'Steps while holding furniture']]));

  /* The old area pages' routes open the story that took their place (Home, Timeline and search still use them). */
  const AREA_TO = { '2:Social': 'smiles:2', '2:Talking': 'sounds:2', '2:Thinking': 'figuring:2', '2:Movement': 'head:2', '4:Social': 'smiles:4', '4:Talking': 'sounds:4', '4:Thinking': 'hands:4', '4:Movement': 'head:4',
    '6:Social': 'smiles:6', '6:Talking': 'sounds:6', '6:Thinking': 'mouthing', '6:Movement': 'rolling', '9:Social': 'goodbyes', '9:Talking': 'sounds:9', '9:Thinking': 'figuring:9', '9:Movement': 'sitting:9',
    '12:Social': 'copying', '12:Talking': 'sounds:12', '12:Thinking': 'copying', '12:Movement': 'steps' };
  const baseDomain = window.developmentDomainPage;
  window.developmentDomainPage = developmentDomainPage = function (ref, domain) {
    const to = AREA_TO[ref + ':' + domain];
    return to ? changesRoute('chg:Development:d:' + to) : baseDomain.apply(this, arguments);
  };
  const near = (set, b) => { const ks = Object.keys(set).map(Number), n = Number(b) || (typeof devRef === 'function' ? devRef() : 9); return set[ks.filter(k => k <= n).pop() || ks[0]]; };

  const base = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a, b] = String(p).split(':');
    if (cat === 'Development' && screen === 'd' && a === 'sitting') return sitting(Number(b) === 6 ? 6 : 9);
    if (cat === 'Development' && screen === 'd') {
      if (a === 'moving') return moving();
      if (a === 'rolling') return rolling();
      if (a === 'steps') return steps();
      if (a === 'head') return head(Number(b) === 4 ? 4 : 2);
      const solo = { tummy, feet, mouthing, name: named, understands, copying, goodbyes, waving }[a];
      if (solo) return solo();
      const set = { hands, smiles, sounds, figuring }[a];
      if (set) return near(set, b)();
    }
    return base.apply(this, arguments);
  };
  window.DVST = { page, hero, sec, say, media, tiles, rows, big, heads, after, round, PIN, BED, I, ic }; // shared with js/dev-library.js (Dec 22)
})();
