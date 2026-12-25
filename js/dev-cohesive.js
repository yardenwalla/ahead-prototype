/* Ahead · Development stage pages, Dec 17 (Yarden's "cohesive" redesign).
   The five stages (Newborn, 2–3, 4–5, 6–8, 9–11 months) built with the same components as Health, Childcare and
   Everyday care, in Development lavender: top card with photo → story cards with corner drawings → a lavender
   "Good to know" / peach "heads up" → little firsts → He's awake. Now what? → Next.
   Stage keys stay the CDC checkpoints (2, 4, 6, 9, 12), so milestone pages and saved routes are unchanged.
   Copy uses {s}/{o}/{p} for pronouns and "Maya" for the baby's name. Styles: css/dev-cohesive.css (generated).
   window.__dvxOld = true brings back the Dec 14 pages (js/dev-v9.js). */
(function () {
  const H = () => window.__hub;
  const F = s => H().F(s);
  const live = () => typeof isCurrent !== 'function' || isCurrent();
  const D = 'assets/dev/';
  const KEYS = [2, 4, 6, 9, 12];
  const RANGE = { 2: 'Newborn', 4: '2–3 mo', 6: '4–5 mo', 9: '6–8 mo', 12: '9–11 mo' };
  const STARTS = { 2: 0, 4: 2, 6: 4, 9: 6, 12: 9 };
  const area = (ref, d) => `development-domain:${ref}:${d}`;
  const go = p => `openPage('${p}')`;

  /* ---------- Drawings (Health/Childcare style, Development ink) ---------- */
  const INK = '#584684', TINT = '#e6e0f7', PEACH = '#fdeee6', BLUE = '#e3eefb', SUN = '#fff6dc';
  const MARKS = '<path d="M80 9l4-7M86 17l8-3M84 27l7 1" stroke-width="2.4"/>';
  const art = (body, marks = true) => `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}${marks ? MARKS : ''}</svg>`;
  const A = {
    heart: f => art(`<path fill="${f || TINT}" d="M43 70C33 64 8 48 9 29 10 10 34 9 43 27 53 8 78 12 79 31c1 18-25 33-36 39Z"/><path d="M22 29q1-7 8-9"/>`),
    eye: f => art(`<path fill="#fff" d="M10 42q34-34 68 0-34 34-68 0Z"/><circle cx="44" cy="42" r="12" fill="${f || TINT}"/><circle cx="44" cy="42" r="4.5" fill="${INK}"/>`),
    shield: () => art(`<path fill="${PEACH}" d="M44 8 72 18v20c0 18-12 30-28 36C28 68 16 56 16 38V18Z"/><path d="M32 40l9 9 17-18"/>`),
    smile: f => art(`<circle cx="44" cy="42" r="28" fill="${f || TINT}"/><circle cx="35" cy="37" r="2.6" fill="${INK}"/><circle cx="53" cy="37" r="2.6" fill="${INK}"/><path d="M33 50q11 9 22 0"/>`),
    chat: f => art(`<path fill="${f || TINT}" d="M14 38c0-14 13-24 30-24s30 10 30 24-13 24-30 24c-4 0-8-1-11-2l-13 8 3-12c-6-5-9-11-9-18Z"/><path d="M32 35h24M32 44h15"/>`),
    clock: f => art(`<circle cx="44" cy="42" r="27" fill="${f || PEACH}"/><path d="M44 27v16l10 6"/>`),
    mat: f => art(`<rect x="12" y="44" width="70" height="16" rx="8" fill="${f || PEACH}"/><path fill="#fff" d="M30 44c0-11 6-18 14-18s14 7 14 18Z"/><circle cx="44" cy="22" r="7" fill="#fff"/>`),
    lap: f => art(`<path fill="${f || BLUE}" d="M14 62h66v8H14Z"/><path fill="#fff" d="M18 52q24-10 52-2v12H18Z"/><circle cx="74" cy="44" r="7" fill="#fff"/><path d="M26 52v-6M40 49v-5M54 48v-5"/>`),
    head: () => art(`<path fill="${TINT}" d="M10 66h76"/><path fill="#fff" d="M24 66c0-8 6-12 14-12h12c8 0 12 4 12 12Z"/><circle cx="56" cy="38" r="14" fill="${PEACH}"/><circle cx="60" cy="36" r="2" fill="${INK}"/><path d="M57 45q4 2 7-1"/><path d="M40 60l-8-14"/>`),
    tripod: () => art(`<circle cx="46" cy="18" r="9" fill="${PEACH}"/><path fill="#fff" d="M36 30q10-4 20 0l6 26H30Z"/><path d="M38 38 28 64M54 38l10 26M30 56l-8 12h20M62 56l8 12H50"/>`),
    crawl: () => art(`<circle cx="22" cy="30" r="9" fill="${PEACH}"/><path fill="#fff" d="M30 36q16-6 32 2l6 14H34Z"/><path d="M34 50l-6 16M48 52v14M62 52l6 14M66 44l8 18"/><circle cx="82" cy="64" r="7" fill="${TINT}"/>`),
    sofa: () => art(`<path fill="${TINT}" d="M14 44a8 8 0 0 1 16 0v4h36v-4a8 8 0 0 1 16 0v18H14Z"/><path d="M22 44V30a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v14M20 62v6M76 62v6"/>`),
    sprout: f => art(`<circle cx="44" cy="42" r="28" fill="${f || TINT}"/><path d="M44 62V40m0 4c-9 0-13-5-13-12 9 0 13 4 13 12Zm0-6c0-7 5-11 13-11 0 7-5 11-13 11Z"/>`, false),
    hand: f => art(`<circle cx="44" cy="42" r="28" fill="${f || BLUE}"/><path d="M36 46V30a3 3 0 0 1 6 0v12m0-14a3 3 0 0 1 6 0v14m0-11a3 3 0 0 1 6 0v17a12 12 0 0 1-12 12c-6 0-9-3-12-8l-4-7a3 3 0 0 1 5-3l3 4"/>`, false),
    foot: f => art(`<circle cx="44" cy="42" r="28" fill="${f || BLUE}"/><path d="M41 64c-6 0-9-5-8-12 1-6 3-11 8-11s7 5 7 11c0 4 1 6 1 8 0 3-3 4-8 4Z"/><circle cx="36" cy="32" r="2.2"/><circle cx="42" cy="29" r="2.4"/><circle cx="48" cy="31" r="2.2"/><circle cx="53" cy="35" r="1.9"/>`, false),
    pinch: f => art(`<circle cx="44" cy="42" r="28" fill="${f || TINT}"/><path d="M30 56q2-14 12-18l8-8a3 3 0 0 1 4 4l-6 7 8-2a3 3 0 0 1 2 5l-10 4"/><circle cx="58" cy="28" r="3" fill="${INK}"/>`, false),
    mouth: f => art(`<circle cx="44" cy="42" r="28" fill="${f || TINT}"/><path d="M35 34v2M53 34v2"/><circle cx="44" cy="53" r="8" fill="#fff"/><circle cx="44" cy="53" r="3"/>`, false)
  };
  /* Drawings from the shared Health / Childcare / Everyday care set (design-src/care-cohesive/icon-library.md), in Development ink */
  const LIB = {
 "heart": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path fill=\"#e6e0f7\" d=\"M43 70C33 64 8 48 9 29 10 10 34 9 43 27 53 8 78 12 79 31c1 18-25 33-36 39Z\"/><path d=\"M22 29q1-7 8-9\"/><path d=\"M76 8l4-7M83 15l8-3\" stroke-width=\"2.4\"/></svg>",
 "eye": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path fill=\"#e6e0f7\" d=\"M8 41s14-22 36-22 36 22 36 22-14 22-36 22S8 41 8 41Z\"/><circle cx=\"44\" cy=\"41\" r=\"11\" fill=\"#fff\"/><circle cx=\"44\" cy=\"41\" r=\"4.5\" fill=\"#584684\"/></svg>",
 "chat": "<svg viewBox=\"0 0 80 56\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path fill=\"#e6e0f7\" d=\"M14 28c0-11 9-18 21-18s21 7 21 18-9 18-21 18c-3 0-5 0-8-1l-8 6 2-8c-5-3-7-9-7-15Z\"/><path d=\"M35 37c-6-4-9-7-9-10 0-3 2-5 5-5 2 0 3 1 4 3 1-2 2-3 4-3 3 0 5 2 5 5 0 3-3 6-9 10Z\"/><path d=\"M60 8l3-5M66 13l6-3M68 21l6 0\" stroke-width=\"2.2\"/></svg>",
 "smile": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"44\" cy=\"42\" r=\"28\" fill=\"#fdeee6\"/><circle cx=\"35\" cy=\"38\" r=\"2.6\" fill=\"#584684\"/><circle cx=\"53\" cy=\"38\" r=\"2.6\" fill=\"#584684\"/><path d=\"M34 52q10 6 20 0\"/><path d=\"M14 22q6-6 12-6\"/></svg>",
 "clock": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"46\" cy=\"44\" r=\"26\" fill=\"#fff\"/><path d=\"M46 28v17l11 7\"/><path d=\"M80 9l4-7M86 17l8-3M84 27l7 1\" stroke-width=\"2.4\"/></svg>",
 "head": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"24\" cy=\"30\" r=\"12\" fill=\"#e6e0f7\"/><circle cx=\"21\" cy=\"29\" r=\"1.5\" fill=\"#584684\"/><path d=\"M19 35q4 3 8 0\"/><path fill=\"#fff\" d=\"M36 34c8-6 26-6 34 2 6 6 4 16-4 18H44c-8 0-12-6-10-12\"/><path d=\"M42 54l-4 14h-8M62 54l6 14h8\"/><path d=\"M30 40l-4 12\"/><path d=\"M8 20l-4-4M12 13l-2-6\" stroke-width=\"2.2\"/></svg>",
 "foot": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path fill=\"#fdeee6\" d=\"M40 70c-12 0-18-10-16-24 2-12 6-22 16-22s14 10 13 22c0 8 2 12 2 16 0 5-5 8-15 8Z\"/><circle cx=\"30\" cy=\"16\" r=\"4\" fill=\"#fff\"/><circle cx=\"40\" cy=\"12\" r=\"4.4\" fill=\"#fff\"/><circle cx=\"50\" cy=\"14\" r=\"4\" fill=\"#fff\"/><circle cx=\"58\" cy=\"19\" r=\"3.4\" fill=\"#fff\"/></svg>",
 "mat": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path fill=\"#e6e0f7\" d=\"M18 24 8 20v12l10 3ZM78 24l10-4v12l-10 3Z\"/><path fill=\"#fff\" d=\"M18 24h60c0 20-12 42-30 42S18 44 18 24Z\"/><path d=\"M24 31h48\" stroke-dasharray=\"3 5\"/></svg>",
 "lap": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"34\" cy=\"32\" r=\"10\" fill=\"#fff\"/><path d=\"M16 66c1-14 34-14 36 0z\" fill=\"#fff\"/><circle cx=\"60\" cy=\"40\" r=\"8\" fill=\"#e6e0f7\"/><path d=\"M48 68c1-11 24-11 26 0z\" fill=\"#e6e0f7\"/></svg>",
 "shield": "<svg viewBox=\"0 0 96 82\" fill=\"none\" stroke=\"#584684\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path fill=\"#fdeee6\" d=\"M44 8 72 18v20c0 18-12 30-28 36C28 68 16 56 16 38V18Z\"/><path d=\"M32 40l9 9 17-18\"/></svg>"
};
  Object.keys(LIB).forEach(k => { A[k] = () => LIB[k]; });
  const nomarks = s => s.replace(MARKS, '');
  const SMALL = { play: '<path d="M8 5v14l11-7Z"/>', toy: '<rect x="4" y="11" width="8" height="8" rx="1.5"/><rect x="12" y="5" width="8" height="8" rx="1.5"/>', book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>' };
  const small = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SMALL[k]}</svg>`;

  /* ---------- What each stage says ---------- */
  const STAGES = {
    2: {
      eyebrow: 'Newborn · under 2 months', title: 'Stronger, a little at a time.',
      lead: 'That tiny head is a lot of work to lift. Every little try makes {o} stronger.',
      photo: [D + 'play-chest-chat-v2.jpg', '50% 50%', 'A dad lying back with his newborn on his chest, face to face'],
      cards: [
        { h: 'A few minutes add up.', p: 'When {s’s} awake and you’re right there.',
          stats: [['To start', '3–5 min', '2–3 times a day'], ['By 7 weeks', '15–30 min', 'Over the whole day']],
          sub: 'When do you fit it in?', round: [['heart', 'Your chest', 'Face to face'], ['mat', 'After a change', 'On the mat'], ['lap', 'On your lap', 'Belly down']],
          links: [['Making tummy time easier', 'chg:Development:d:tummy']] },
        { h: 'Then one day, up comes {p} head!', cornerPhoto: D + 'ms/m2-head.jpg', p: 'Just for a moment at first. By 2 months, look for {o} lifting {p} head on {p} tummy.',
          links: [['How head control develops', 'chg:Development:d:head:2']] }],
      firsts: ['{P} favorite thing to look at? You.', [['eye', 'Watching your face', 'Get close and talk to {o}.', 'Social', /face/i, 'smiles:2'],
        ['heart', '{P} first real smile', 'Smile, then give {o} a moment.', 'Social', /smile/i, 'smiles:2'],
        ['chat', 'Those first little coos', 'Coo back and see what {s} {do|does}.', 'Talking', /sounds/i, 'sounds:2']]],
      next: ['2–3 months', 'Playtime is becoming a two‑way thing.', '{S’s} going to start joining in.']
    },
    4: {
      eyebrow: '2–3 months', title: 'Playtime is becoming a two‑way thing.',
      lead: '{S’s} not just watching anymore. {S’s} starting to answer you and reach for things.',
      photo: [D + 'hero-2.jpg?v=3', '60% 50%', 'A mom face to face with her baby'],
      cards: [
        { h: 'Your first little conversations.', p: 'Say something, then wait. A smile or a wiggle counts as an answer.',
          chat: [['smile', '“Hi, Maya!”', 'You'], ['clock', 'Give {o} a beat.', 'You pause'], ['chat', '“Aah!”', '{P} turn']],
          links: [['More ways to chat with {o}', 'chg:Development:d:sounds:4']] },
        { h: 'Wait, did {s} just swipe at that?', p: 'First a swipe, then a toy {s} can hold. Give {o} something easy to reach.',
          tiles: [[D + 'toy-gym.jpg', 'Toy overhead', 'Look and swipe'], [D + 'toy-rattle.jpg', 'Light rattle', 'Hold and shake'], [D + 'toy-mirror.jpg', 'Baby mirror', 'A face to study']],
          links: [['How grasping develops', 'chg:Development:d:hands:4']] },
        { tint: 'mint', eyebrow: 'Good to know', spot: 'eye', h: 'Looking away? Take a break.', p: '{S’s} letting you know it’s enough for now. Wait until {s} {look|looks} back.' }],
      firsts: ['Look what else {s’s} figuring out.', [['sprout', 'A steadier little head', 'Watch when you hold {o} upright.', 'Movement', /head/i, 'head:4'],
        ['hand', 'Looking at {p} hands', 'Imagine discovering you have hands!', 'Thinking', /hands/i, 'hands:4'],
        ['smile', 'That first chuckle', 'Try a silly face.', 'Social', /chuckle|laugh/i, 'smiles:4']]],
      next: ['4–5 months', 'Look who’s learning to roll.', 'Those toys are about to give {o} a reason to move.']
    },
    6: {
      eyebrow: '4–5 months', title: 'Look who’s learning to roll.',
      lead: 'All that floor time is paying off. {S’s} figuring out how to turn, reach and balance.',
      photo: [D + 'roll-tummy-back.jpg', '45% 60%', 'A baby turning onto his side'],
      cards: [
        { h: 'One little toy, two big moves.', p: 'Give {o} a reason to reach.',
          tiles: [[D + 'play-roll-interest.jpg', 'At {p} side', '{S’ll} turn to reach it'], [D + 'reaching-6.jpg', 'Out in front', '{S’ll} push up to see it']],
          links: [['How rolling develops', 'chg:Development:d:rolling']] },
        { tint: 'peach', eyebrow: 'A little heads up', spot: 'shield', h: 'That first roll can really surprise you.', p: 'Stop swaddling at the first signs of trying to roll. Keep a hand on {o} during changes.' },
        { h: 'And all those little pushes?', p: 'They’re helping {o} get ready to sit.',
          media: [D + 'm6-leans-on-hands.jpg', '{P} first little seat.', '{S} may lean on {p} hands for balance, like a little tripod.'],
          links: [['How sitting develops', 'chg:Development:d:sitting:6']] }],
      firsts: ['{S’s} discovering {p} own tricks.', [['foot', 'Finding {p} feet', 'Those toes are {p} new favorite toy.', 'Movement', null, 'feet'],
        ['chat', 'Blowing raspberries', 'Blow one back.', 'Talking', /raspberr/i, 'sounds:6'],
        ['smile', 'Laughing out loud', 'Try peekaboo or silly sounds.', 'Social', /laugh/i, 'smiles:6'],
        ['mouth', 'Tasting everything', 'That’s how {s} {learn|learns} what it is.', 'Thinking', null, 'mouthing']]],
      next: ['6–8 months', 'A whole new way to play.', 'Soon, both hands are free to explore.']
    },
    9: {
      eyebrow: '6–8 months', title: 'A whole new way to play.',
      lead: 'Sitting changes more than {p} view. Look what {s} can do once both hands are free.',
      photo: [D + 'gen/hero-sit-play.jpg', '50% 50%', 'A baby sitting by a basket of toys, a block in one hand'],
      cards: [
        { h: 'From balancing to playing.', p: 'First {p} hands hold {o} up. Once they’re free, pass a ring or tap two blocks.',
          tiles: [[D + 'm6-leans-on-hands.jpg', 'Hands down', 'Finding {p} balance'], [D + 'sit-hands.jpg', 'Hands free', 'Ready to play']],
          links: [['How sitting develops', 'chg:Development:d:sitting:9']] },
        { tint: 'peach', eyebrow: 'A little heads up', spot: 'shield', h: 'Soon, {s’ll} be on the move.', p: 'Rolling, scooting or crawling, {s’ll} find {p} own way. Babyproof before {s} {get|gets} there.',
          flinks: [['Get the house ready', 'topic:Safety'], ['How babies get moving', 'chg:Development:d:moving']] }],
      firsts: ['{S’s} making connections.', [['eye', 'Searching for a dropped toy', '{S’s} learning it’s still there.', 'Thinking', /(look|drop|hid)/i, 'figuring:9'],
        ['heart', 'Looking when you call {p} name', 'Try calling from nearby.', 'Talking', /name/i, 'name'],
        ['chat', 'Bababa, mamama', 'Babble back, like those first little chats.', 'Talking', /(babb|sounds)/i, 'sounds:9']]],
      signs: ['What if {s} could ask for milk?', 'Say the word as you sign it. Start with these three.', [['milk', 'Milk'], ['more', 'More'], ['done', 'All done']], 'Get started with baby signs'],
      next: ['9–11 months', 'Look who’s getting up in the world now.', 'The sofa might become {p} favorite playground.']
    },
    12: {
      eyebrow: '9–11 months', title: 'Look who’s getting up in the world now.',
      lead: '{S’s} discovering a whole new level of the room. And the sofa is {p} new playground.',
      photo: [D + 'walk-pull.jpg', '50% 0%', 'A baby pulling up at a sofa'],
      cards: [
        { h: 'Up, across… and back down.', p: 'First {s} {pull|pulls} up, then {s} may move along the furniture. Clear the floor, and let {o} go barefoot.',
          tiles: [[D + 'play-cruise-toy.jpg', 'Pulling up', 'Something sturdy'], [D + 'walk-cruise.jpg', 'Cruising', 'Sideways steps'], [D + 'gen/back-down.jpg', 'Back down', 'Bends {p} knees']],
          links: [['How standing and first steps develop', 'chg:Development:d:steps']] },
        { tint: 'mint', eyebrow: 'Good to know', spot: 'heart', h: 'Getting down is trickier.', p: 'If {s} {call|calls} out from the sofa, {s} may be stuck standing! Stay close and help {o} down.' }],
      firsts: ['It’s not just the big moves.', [['pinch', 'A little pincer grasp', 'Picking things up with thumb and pointer.', 'Movement', /(thumb|pincer|finger)/i, 'hands:12'],
        ['chat', 'Mama, dada or a name for you', 'That sound is starting to mean you.', 'Talking', /(mama|name for)/i, 'sounds:12'],
        ['hand', 'Waving bye-bye', 'Those little hands have something to say.', 'Talking', /wave/i, 'waving'],
        ['eye', 'Copying you', 'Yes, even the phone.', 'Social', null, 'copying']]],
      signs: ['And {s} has more to say.', 'Add a few new signs to the ones {s} {know|knows}.', [['eat', 'Eat'], ['water', 'Water'], ['help', 'Help']], 'More baby signs'],
      next: ['from 12 months', 'Those first wobbly steps.', 'Walking, climbing and getting into everything.', true]
    }
  };
  window.DEV_COHESIVE = STAGES;

  const focusFor = (ref, domain, re) => {
    if (!re || typeof DEVELOPMENT_DOMAINS === 'undefined') return '';
    const l = (DEVELOPMENT_DOMAINS[ref] && DEVELOPMENT_DOMAINS[ref][domain] || []).find(x => re.test(x));
    return l && typeof journeySkillKey === 'function' ? `devFocusSkill('${journeySkillKey(l)}');` : '';
  };
  const ageWords = () => {
    const dm = developmentMonth(actualMonth());
    if (dm >= 2) return dm + ' months';
    const start = parse(profile.early && profile.due && dm !== actualMonth() ? profile.due : profile.dob);
    const w = Math.max(0, Math.floor((NOW - start) / 6048e5));
    return w < 1 ? 'a newborn' : w === 1 ? '1 week' : w + ' weeks';
  };

  /* ---------- One line each (Dec 14, Yarden): titles, captions and tips never wrap ----------
     A line a little too long gets slightly smaller type, the same size for every line of its kind in the
     same group, down to a floor (titles stay title-sized). Copy stays as written. */
  const FIT = [['.hero h1', null, 18], ['.card > h2', null, 16], ['.feature h2', null, 14.5], ['.next strong', null, 14],
    ['.rows .r b', '.rows', 12], ['.rows .r small', '.rows', 12], ['.tiles .t b', '.tiles', 12], ['.tiles .t small', '.tiles', 12],
    ['.symptoms strong', '.symptoms', 12], ['.symptoms small', '.symptoms', 12], ['.stat span', '.stats', 12],
    ['.bubble', '.prompts', 12], ['.link span', null, 12], ['.next p', null, 12], ['h3.sub', null, 13]];
  window.dvxFit = function () {
    return; // Dec 17 (Yarden): no shrinking to fit. Titles keep one size and wrap when they need to.
    const root = document.querySelector('#main .dvx'); if (!root) return;
    FIT.forEach(([sel, grp, min]) => {
      const groups = new Map();
      root.querySelectorAll(sel).forEach(el => {
        if (!el.offsetParent) return;
        el.style.fontSize = ''; el.style.whiteSpace = 'nowrap';
        const box = el.matches('.bubble') ? el.closest('.prompt') : el;
        const over = () => (box === el ? el.scrollWidth > el.clientWidth + 1 : box.scrollWidth > box.clientWidth + 1);
        let size = parseFloat(getComputedStyle(el).fontSize);
        while (over() && size > min) { size -= 0.5; el.style.fontSize = size + 'px'; }
        const fits = !over();
        if (!fits) { el.style.whiteSpace = ''; el.style.fontSize = ''; }
        const key = grp ? el.closest(grp) : el;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push([el, fits ? size : null]);
      });
      groups.forEach(list => { const s = list.map(x => x[1]).filter(x => x != null); if (!s.length) return; const m = Math.min(...s);
        list.forEach(([el, sz]) => { if (sz != null) el.style.fontSize = m + 'px'; }); });
    });
  };
  const fitSoon = () => requestAnimationFrame(() => { dvxFit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(dvxFit); });
  addEventListener('resize', () => { if (document.querySelector('#main .dvx')) dvxFit(); });
  // Pictures that arrive after the first fit change nothing here (fixed aspect), but fonts can.

  /* ---------- Pieces ---------- */
  const link = ([t, to, at], cls = '') => `<a class="link${cls}" role="button" tabindex="0" onclick="${go(to)}${at ? `;openAt('${at}')` : ''}"><span class="fit">${F(t)}</span><b>›</b></a>`;
  function card(c) {
    if (c.tint) {
      const fl = (c.flinks || (c.flink ? [c.flink] : [])).map(x => link(x)).join(''); // Dec 17: divided rows, like Sleep and Childcare
      return `<section class="card ${c.tint} feature"><div class="spot">${A[c.spot](c.tint === 'peach' ? PEACH : null)}</div><div class="copy"><div class="eyebrow">${F(c.eyebrow).toUpperCase()}</div><h2>${F(c.h)}</h2><p>${F(c.p)}</p>${fl}</div></section>`;
    }
    let inner = `<h2>${F(c.h)}</h2>` + (c.cornerPhoto ? `<img class="cornerph" src="${c.cornerPhoto}" alt="">` : c.corner ? `<div class="corner">${A[c.corner]()}</div>` : '') + `<p>${F(c.p)}</p>`;
    if (c.stats) inner += `<div class="stats">${c.stats.map((s, i) => `<div class="stat c${i}"><small>${F(s[0])}</small><strong>${F(s[1])}</strong><span>${F(s[2])}</span></div>`).join('')}</div>`;
    if (c.sub) inner += `<h3 class="sub">${F(c.sub)}</h3>`;
    if (c.round) inner += `<div class="symptoms">${c.round.map((r, i) => `<div><span class="qicon c${i}">${nomarks(A[r[0]]())}</span><strong>${F(r[1])}</strong><small>${F(r[2])}</small></div>`).join('')}</div>`;
    if (c.chat) inner += `<div class="prompts">${c.chat.map((q, i) => `<div class="prompt"><span class="qicon c${i}">${nomarks(A[q[0]]())}</span><span class="bubble">${F(q[1])}</span><span class="who">${F(q[2])}</span></div>`).join('')}</div>`;
    if (c.tiles) inner += `<div class="tiles${c.tiles.length === 3 ? ' three' : ''}">${c.tiles.map(t => `<div class="t"><img src="${t[0]}" alt=""><b>${F(t[1])}</b><small>${F(t[2])}</small></div>`).join('')}</div>`;
    if (c.media) inner += `<div class="media"><img src="${c.media[0]}" alt=""><div><b>${F(c.media[1])}</b><span>${F(c.media[2])}</span></div></div>`;
    if (c.after) inner += `<p class="after">${F(c.after)}</p>`;
    if (c.links) inner += c.links.map(l => link(l)).join('');
    return `<section class="card">${inner}</section>`;
  }

  window.DVX_KIT = { F, A, nomarks, link, card, go }; // shared with the story pages (js/dev-stories.js)

  /* ---------- The page ---------- */
  const base = window.developmentJourneyOverview;
  window.developmentJourneyOverview = developmentJourneyOverview = function (selected = null) {
    if (window.__dvxOld) return base(selected);
    const now = devRef(developmentMonth(live() ? actualMonth() : month));
    const ref = STAGES[selected] ? Number(selected) : now, st = STAGES[ref];
    const nextRef = KEYS[KEYS.indexOf(ref) + 1];

    const monthsLabel = n => n === 0 ? 'Newborn' : n === 12 ? '1 year' : n === 1 ? '1 month' : n + ' months';
    const ageNote = live() && profile.early && profile.due ? (() => { const adj = developmentMonth(actualMonth()) !== actualMonth();
      return `<p class="hub-agebasis">${F(adj ? `Following Maya’s adjusted age (${monthsLabel(developmentMonth(actualMonth()))}).` : `Following Maya’s birthday age (${monthsLabel(actualMonth())}). Born early, Maya can get there a bit later.`)} <button onclick="hubSetAgeMode('dev','${adj ? 'birthday' : 'adjusted'}')">${adj ? 'Use birthday age' : 'Use adjusted age'}</button></p>`; })() : '';
    if (H().pills) H().pills('Development by age', KEYS.map((k, i) => ({ label: STAGE_TABLE.Development.stages[i].label, on: k === ref, now: live() && k === now, onclick: `openPage('development-stage:${k}')`, change: '' })), 'Development');
    const pills = `<nav class="tabs" aria-label="Development by age">${KEYS.map(k => { const here = live() && k === now;
      return `<a role="button" tabindex="0" class="${k === ref ? 'active' : ''}${here ? ' is-now' : ''}" onclick="openPage('development-stage:${k}')"${k === ref ? ' aria-current="page"' : ''}>${RANGE[k]}${here && k !== ref ? `<span class="dv-sr">, ${F('Maya’s stage')}</span>` : ''}</a>`; }).join('')}</nav>`;
    const ahead = live() && ref !== now ? `<div class="dv-ahead"><span>${F(`${ref > now ? 'Looking ahead' : 'Looking back'}. Maya is ${ageWords()}.`)}</span><button onclick="openPage('development-stage:${now}')">${F('Back to now')} ›</button></div>` : '';

    const SPARK = `<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>`;
    const hero = `<section class="hero"><div class="herocopy"><div class="eyebrow">${F(st.eyebrow).toUpperCase()}</div><h1>${F(st.title)}</h1><p>${F(st.lead)}</p></div>`
      + `<img class="heroimage" src="${st.photo[0]}" style="object-position:${st.photo[1]}" alt="${F(st.photo[2])}">${SPARK}</section>`;

    const [fh, rows] = st.firsts;
    const firsts = `<section class="card"><h2>${F(fh)}</h2><div class="rows">${rows.map((r, i) =>
      `<a class="r" role="button" tabindex="0" onclick="${go('chg:Development:d:' + r[5])}"><span class="ic c${i}">${A[r[0]]('#fff')}</span><span class="t"><b>${F(r[1])}</b><small>${F(r[2])}</small></span><span class="chev">›</span></a>`).join('')}</div>`
      + link([`All milestones · by ${ref} months`, 'chg:Development:d:all:' + ref]) + `</section>`;

    const sg = st.signs;
    const signs = sg ? card({ h: sg[0], p: sg[1], tiles: sg[2].map(([k, n]) => [`${D}gen/sign-${k}.jpg`, n, '']), links: [[sg[3], 'chg:Development:d:signs']] }).replace('class="tiles three"', 'class="tiles three signs"') : '';

    const toysGo = `openPage('chg:Development:d:toys:${ref}')`;
    const ways = `<section class="card"><h2>${F('{S’s} awake. Now what?')}</h2><div class="ways">`
      + [['play', 'Play ideas', '#ebe6f8', go('chg:Development:d:more:' + ref)], ['toy', 'Toys', '#fbeae0', toysGo], ['book', 'Books', '#e3eefb', go('chg:Development:d:books:' + ref)]]
        .map(([k, t, bg, on]) => `<button onclick="${on}"><i style="background:${bg}">${small(k)}</i>${F(t)}</button>`).join('') + '</div></section>';

    // Yarden, Dec 25: its own tip, not a line above the tiles. Shown when it's new (newborn) and when {s} can truly explore (6–8 months), not at every age.
    const enough = ref === 2 || ref === 9 ? card({ tint: 'mint', eyebrow: 'Good to know', spot: 'heart', h: 'You don’t have to entertain {o} the whole time.', p: ref === 2 ? 'Looking around is play, too. Just stay close.' : 'Exploring on {p} own is play, too. Just stay nearby.' }) : '';

    const nx = st.next, dm = live() ? (NOW - parse(profile.early && profile.due && developmentMonth(actualMonth()) !== actualMonth() ? profile.due : profile.dob)) / 2629746e3 : null;
    const soon = live() && ref === now && nextRef && dm != null && STARTS[nextRef] - dm < 0.7;
    const nextCard = nx[3] || !nextRef
      ? `<div class="next static"><small>${F('Next · ' + nx[0])}</small><strong>${F(nx[1])}</strong><p>${F(nx[2])}</p></div>`
      : `<a class="next" role="button" tabindex="0" onclick="openPage('development-stage:${nextRef}')"><small>${F('Next · ' + nx[0])}${soon ? `<i class="soon">${F('Starting soon')}</i>` : ''}</small><strong>${F(nx[1])}</strong><p>${F(nx[2])}</p><b>›</b></a>`;
    const foot = `<p class="foot">${F('Every baby develops at their own pace. If {s’s} missing milestones for {p} age, {lose|loses} a skill or something concerns you, talk to {p} pediatrician.')}</p>`;

    fitSoon();
    const body = hero + st.cards.map(card).join('') + firsts + signs + ways + enough + nextCard + foot;
    return `<div class="quiet-category hub-page dvx eyebrow-raw" data-overview="Development" style="${yearTheme('Development')}" data-development-guide="${ref}">${monthlyPageHeader('Development')}${pills}${ahead}${ageNote}${body}</div>`;
  };
})();
