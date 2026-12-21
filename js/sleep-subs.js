/* Ahead · Newborn sleep subpages in the Sleep card kit (Dec 19).
   Copy from Yarden's Dec 19 drafts (zip "ahead-newborn-sleep"), kept to the card kit: top card with one picture or
   interaction → story cards (one device each) → Good to know / A little heads up → note. The live interactions stay:
   sleepy-sign tabs, the night-sharing switch, the 5–8 minute ring, tap-a-spot on the safe bed and the warmth switch.
   Routes: d:steps0 · d:yoursleep · d:transfer · safe · d:swaddle · d:rough (Newborn and Longer nights) · d:safegrow.
   "When can I stop waking him?" stays on Feeding's page, its one home. Copy uses {s}/{o}/{p} pronoun tokens. */
(function () {
  const K = () => window.SLX_KIT;
  const F = s => K().F(s);
  const S = 'assets/sleep_new/', SP = 'assets/sleep/';
  const esc = s => String(s).replace(/"/g, '&quot;');
  const stage = () => { try { return window.chgComputedIndex ? window.chgComputedIndex('Sleep') : 0; } catch (e) { return 0; } };
  const nurses = () => { try { return /breast|nurs|both/i.test((JSON.parse(localStorage.getItem('ahead-v2-profile') || '{}').feed) || ''); } catch (e) { return false; } };

  const hero = (eb, h, lead, vis = '', cap = '') => `<section class="hero"><div class="herocopy"><div class="eyebrow sub-eb">${F(eb)}</div><h1>${F(h)}</h1><p>${F(lead)}</p></div>${vis}${cap ? `<p class="cap">${F(cap)}</p>` : ''}${K().SPARK}</section>`;
  const card = c => K().card(c);
  const sec = (h, p, inner = '', links = []) => `<section class="card"><h2>${F(h)}</h2>${p ? `<p>${F(p)}</p>` : ''}${inner}${links.map(K().link).join('')}</section>`;
  const icon = (k, fill = '#fff') => K().nomarks(K().A[k](fill));
  const rows = l => `<div class="rows">${l.map(([k, t, sub, to], i) => to
    ? `<a class="r" role="button" tabindex="0" onclick="${K().go(to)}"><span class="ic c${i}">${icon(k)}</span><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span><span class="chev">›</span></a>`
    : `<div class="r still"><span class="ic c${i}">${icon(k)}</span><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span></div>`).join('')}</div>`;
  const tiles = (l, three) => `<div class="tiles${three ? ' three' : ''}">${l.map(([src, b, s, pos, n]) => `<div class="t"><div class="tp"><img src="${src}" alt="" style="${pos ? 'object-position:' + pos : ''}">${n ? `<span class="nb">${n}</span>` : ''}</div><b>${F(b)}</b>${s ? `<small>${F(s)}</small>` : ''}</div>`).join('')}</div>`;
  const pair = l => `<div class="pair cpair">${l.map(([k, b, s]) => `<div class="pairitem">${icon(k, '#e2eaf8')}<div><strong>${F(b)}</strong><small>${F(s)}</small></div></div>`).join('')}</div>`;
  const steps = l => `<div class="steps3">${l.map((s, i) => (i ? '<span class="ar">›</span>' : '') + `<div class="s"><span class="ic">${K().nomarks(K().A[s[0]]())}</span><b>${F(s[1])}</b><small>${F(s[2])}</small></div>`).join('')}</div>`;
  const after = t => `<p class="after">${F(t)}</p>`;
  const note = t => `<div class="note"><svg viewBox="0 0 24 24" fill="none" stroke="#3d5a86" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><p>${F(t)}</p></div>`;
  const urgent = (h, lines) => `<section class="card urg"><h2>${F(h)}</h2>${lines.map(([a, b]) => `<p><span>${F(a)}</span> <b>${F(b)}</b></p>`).join('')}</section>`;
  const seg = (name, opts, on) => `<div class="seg" role="group">${opts.map(([k, t]) => `<a role="button" tabindex="0" data-k="${k}" class="${k === on ? 'active' : ''}" onclick="slsSet('${name}','${k}')">${F(t)}</a>`).join('')}</div>`;
  const page = (p, html) => `<div class="quiet-category hub-page hub-detail" data-overview="Sleep" style="${typeof yearTheme === 'function' ? yearTheme('Sleep') : ''}">${typeof detailPageTop === 'function' ? detailPageTop('Sleep') : ''}<div class="slx sls sls-${p}">${html}</div></div>`;

  /* ---------- Switches ---------- */
  const SIGNS = { away: [S + 'sg-away.jpg', 'Looking away', 'Less interested in your face'], eyes: [S + 'sg-yawn.jpg', 'Heavy eyes', 'Slow blinks or yawns'], quiet: [S + 'sg-stare.jpg', 'Going quiet', 'A faraway stare'] };
  const signsViz = k => `<div class="photo sgph"><img src="${SIGNS[k][0]}" alt=""><span class="lab" style="left:10px;bottom:10px">${F(SIGNS[k][2])}</span></div>`;
  const SHARE = {
    split: [[['You', [['sl', 3, 'Asleep'], ['up', 3, 'On duty']]], ['Partner', [['up', 3, 'On duty'], ['sl', 3, 'Asleep']]]], 'One of you takes the first half of the night, the other the second.'],
    turns: [[['You', [['up', 1, 'Up'], ['sl', 1, ''], ['up', 1, 'Up'], ['sl', 1, '']]], ['Partner', [['sl', 1, ''], ['up', 1, 'Up'], ['sl', 1, ''], ['up', 1, 'Up']]]], 'Take turns with each wake-up.']
  };
  const shareViz = k => `${K().lanes(SHARE[k][0])}<p class="vnote">${F(SHARE[k][1])}</p>`;
  const WARM = { cool: ['cold', 'Footed pajamas', 'Warm sleep sack'], mild: ['mild', 'Light pajamas', 'Light sleep sack'], warm: ['hot', 'A bodysuit', 'Thin sleep sack'] };
  const warmViz = k => `<div class="tiles outfit"><div class="t"><img src="${S}dr-${WARM[k][0]}-a.jpg" alt=""><b>${F(WARM[k][1])}</b></div><span class="plus">+</span><div class="t"><img src="${S}dr-${WARM[k][0]}-b.jpg" alt=""><b>${F(WARM[k][2])}</b></div></div>`;
  const SPOTS = {
    back: ['On {p} back', 'It’s the position with the lowest risk of SIDS, until {p} first birthday.'],
    empty: ['Just a fitted sheet', 'Soft things can block {p} nose and mouth, and {s} can’t push them away yet.'],
    flat: ['Firm, flat mattress', '{P} face can sink into a soft bed and block {p} breathing. A tilt can too.']
  };
  const spotWhy = k => F(SPOTS[k][1]);
  const VIEW = { signs: signsViz, share: shareViz, warm: warmViz, spot: spotWhy };
  window.slsSet = (name, k) => {
    const root = document.querySelector('#main .sls'); if (!root) return;
    root.querySelectorAll(`[data-sw="${name}"] [data-k]`).forEach(a => a.classList.toggle('active', a.dataset.k === k));
    const out = root.querySelector(`[data-out="${name}"]`); if (out) out.innerHTML = VIEW[name](k);
  };

  /* ---------- 1 · Sleepy signs ---------- */
  const signs = () => page('signs',
    hero('Sleepy signs', 'Tired? {S} just woke up!', 'Newborns run out of steam fast. Sometimes a feed is all the awake time {s} {need|needs}.',
      `<div class="viz" data-sw="signs"><p class="vh">${F('Little signs come first.')}</p>${seg('signs', [['away', 'Looking away'], ['eyes', 'Heavy eyes'], ['quiet', 'Going quiet']], 'away')}<div data-out="signs">${signsViz('away')}</div></div>`,
      'You don’t have to wait for a yawn or a cry.')
    + sec('Already time for another nap?', 'Many newborns are ready to sleep again after 45–60 minutes.',
      steps([['bottle', 'Feed', 'Milk first'], ['pajamas', 'Change', 'A fresh diaper'], ['heart', 'Cuddle', 'A little time']]) + after('All of that counts as awake time.'))
    + sec('Let’s help {o} wind down.', '', rows([['sound', 'Make it quieter.', 'Dim the lights and pause the play.'], ['arms', 'Bring {o} close.', 'Rock or cuddle {o}. It’s okay if {s} {fall|falls} asleep in your arms.'], ['crib', 'Time for bed.', 'On {p} back, in a firm, flat, empty bed.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'face', h: 'First sign was a cry?', p: 'That’s okay. Help {o} settle. You haven’t ruined the nap.' }));

  /* ---------- 2 · Your sleep ---------- */
  const yoursleep = () => page('yoursleep',
    hero('Your sleep', 'You need some sleep, too.', 'Night feeds will keep coming. But you don’t both need to be up for each one.',
      `<div class="viz" data-sw="share"><p class="vh">${F('Two ways to share the night.')}</p>${seg('share', [['split', 'Split the night'], ['turns', 'Take turns']], 'split')}<div data-out="share">${shareViz('split')}</div></div>`)
    + (nurses()
      ? sec('But I’m the one feeding {o}.', 'You nurse or pump. Someone else takes the diaper, the burp and the resettling.', pair([['pajamas', 'Your partner', 'Burp, change, settle'], ['bottle', 'You', 'Feed, then sleep']]))
      : sec('Bottle feeding?', 'Either of you can take a feed. The other one gets to sleep through it.', pair([['bottle', 'One of you', 'Feeds and settles'], ['pajamas', 'The other', 'Sleeps through it']])))
    + sec('What if you’re on your own tonight?', 'Sleep doesn’t have to happen at night.', rows([['moon', 'An early night', 'Go to bed when {s} {do|does}.'], ['cloud', 'A nap of your own', 'Lie down for one of {p} naps.'], ['sun', 'Help in the morning', 'Someone coming tomorrow? Let them take the morning.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Visitors coming over?', p: 'Let them hold {o} while you nap. No need to stay up and entertain them.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Can barely stay awake?', p: 'Put {o} in {p} own bed first. Sofas and armchairs are the riskiest spots.' })
    + note('Feeling low for more than 2 weeks? Call or text 1-833-852-6262. In a crisis, call or text 988.'));

  /* ---------- 3 · Settling to sleep ---------- */
  const ring_unused = `<div class="viz ringv"><svg viewBox="0 0 64 64" class="ring" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="#e2eaf8" stroke-width="7"/><circle class="arc" cx="32" cy="32" r="26" fill="none" stroke="#3d5a86" stroke-width="7" stroke-linecap="round" stroke-dasharray="163.4" stroke-dashoffset="40" transform="rotate(-90 32 32)"/><text x="32" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#3d5a86" font-family="Inter,sans-serif">5–8</text><text x="32" y="44" text-anchor="middle" font-size="8" font-weight="700" fill="#4f6a94" font-family="Inter,sans-serif">MIN</text></svg><p><b>${F('Give it 5–8 minutes.')}</b> ${F('Count from when {s} fell asleep in your arms.')}</p></div>`;
  const transfer = () => page('transfer',
    hero('Settling to sleep', 'Wait, how did {s} know?', 'Asleep in your arms. Wide awake in the bassinet.',
      `<div class="viz"><p class="vh">${F('{S} might not be quite settled yet.')}</p>${tiles([[S + 'sl-close.jpg', 'Active sleep', 'Fluttering eyes, twitches', '40% 30%'], [S + 'tr-deep.jpg', 'Quiet sleep', 'Still, steady breathing', '50% 35%']])}</div>`,
      '{S’s} easier to disturb in active sleep. Try waiting until {s’s} more settled before putting {o} down.')
    + sec('Okay, let’s try the transfer.', '', tiles([[S + 'sm-drowsy.jpg', 'Bottom first', 'Then {p} head, slowly.', '50% 40%', 1], [SP + 'down.jpg', 'A hand on {p} chest', 'Then lift it away.', '50% 40%', 2]]))
    + sec('Wait. Is {s} waking up?', '', rows([['sound', 'A little wiggle or grunt?', 'Pause. {S} may still be asleep.'], ['face', 'Getting upset?', 'Soothe {o} there first. Crying? Pick {o} up.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Not every nap will make it to the bassinet.', p: 'Sleeping on you is normal right now. Settling alone can wait.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Getting sleepy yourself?', p: 'Skip the wait. Lay {o} on {p} back in {p} own sleep space.' }));

  /* ---------- 4 · Safe sleep ---------- */
  const hs = (k, pos) => `<button class="lab hs${k === 'back' ? ' active' : ''}" style="${pos}" onclick="slsSet('spot','${k}')" data-k="${k}">${F(SPOTS[k][0])}</button>`;
  const safe = () => page('safe',
    hero('Safe sleep', '{S} {do|does}n’t need much in there.', 'That little bed is safest when it’s simple.',
      `<div class="viz" data-sw="spot"><p class="vh">${F('Tap each spot to see why.')}</p><div class="photo bedph"><img src="${SP}back.jpg" alt="">${hs('back', 'right:10px;top:34%')}${hs('empty', 'left:10px;top:8%')}${hs('flat', 'right:10px;bottom:10%')}</div><p class="why" data-out="spot">${spotWhy('back')}</p></div>`,
      '')
    + sec('What about a little blanket?', 'Leave it out for now. Anything soft or loose could block {p} breathing.',
      `<div class="xchips">${['Blankets', 'Pillows', 'Bumpers', 'Toys', 'Nests'].map(t => `<span>${F(t)}</span>`).join('')}</div>`)
    + `<section class="card" data-sw="warm"><h2>${F('But won’t {s} get cold?')}</h2><p>${F('Keep the warmth on {o}, not in {p} bed.')}</p>${seg('warm', [['cool', 'Cool room'], ['mild', 'Mild'], ['warm', 'Warm room']], 'mild')}<div data-out="warm">${warmViz('mild')}</div>${after('An example outfit. Follow the sleep sack’s guide, and skip anything weighted.')}${K().link(['Swaddling {o} instead?', 'Sleep:d:swaddle'])}</section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'pajamas', h: 'Cold little hands are normal.', p: 'Feel {p} chest instead. Hot or sweaty? Take off a layer.' })
    + `<section class="card"><h2>${F('And where should {p} bed go?')}</h2><div class="corner">${K().A.heart()}</div><p>${F('Right near yours. Share a room, not a bed, for at least 6 months.')}</p></section>`
    + sec('Of course, {s} won’t always fall asleep there.', '', rows([['arms', 'Asleep on you?', 'Stay awake and keep {p} face clear.'], ['clock', 'Asleep on the go?', 'Move {o} to {p} bed as soon as you can.']]) + after('Sofas and armchairs are never safe for sleep.'))
    + sec('A little extra protection.', '', pair([['moon', 'A pacifier at sleep', 'Can lower SIDS risk.'], ['cloud', 'Smoke-free air', 'No smoking or vaping at home or in the car.']]) + after('Nursing? Wait until breastfeeding is going well.'))
    + `<section class="card peach feature" id="sleep-rolling"><div class="spot">${K().A.crib('#fff')}</div><div class="copy"><div class="eyebrow">${F('A LITTLE HEADS UP')}</div><h2>${F('{P} bed will change, too.')}</h2><p>${F('Swaddles, rolling and crib changes.')}</p><span id="sleep-crib-height"></span>${K().link(['How {p} sleep space changes', 'Sleep:d:safegrow'])}</div></section>`
    + `<p class="foot">${F('Based on pediatricians’ safe sleep guidance.')}</p>`);

  /* ---------- 5 · Swaddling ---------- */
  const swaddle = () => page('swaddle',
    hero('Swaddling', 'A little snug, a little loose.', 'A swaddle can help {o} settle without those little startles waking {o} up.',
      `<div class="photo swph"><img src="${S}nb-swaddle.jpg" alt=""><span class="lab" style="left:10px;top:12px">${F('Snug around {p} arms')}</span><span class="lab" style="right:10px;bottom:12px">${F('Loose at {p} hips')}</span></div>`)
    + sec('First, grab a thin, light blanket.', '', tiles([[SP + 'swaddle-1.jpg', 'Lay it as a diamond', 'Top corner folded down', '50% 50%', 1], [SP + 'swaddle-lay.jpg', 'Lay {o} on {p} back', 'Shoulders below the fold', '50% 40%', 2], [SP + 'swaddle-2.jpg', 'One side across', 'Arm down, tucked under', '50% 40%', 3], [SP + 'swaddle-3.jpg', 'Then the other side', 'Bottom folded up loosely', '50% 40%', 4]])
      + `<a class="link" href="https://www.youtube.com/watch?v=pJCQf2Xxlrk" target="_blank" rel="noopener"><span>${F('Watch a swaddle')}</span><small class="src">${F('Video · Mount Sinai')}</small><b>›</b></a>`)
    + sec('Did I wrap {o} too tightly?', '', pair([['heart', 'Check {p} chest', 'Room for two fingers.'], ['swaddle', 'Check {p} legs', 'Bend up and out.']]) + after('Always on {p} back, never on {p} tummy or side.'))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'sack', h: 'Not a fan of the swaddle?', p: 'Skip it. A non-weighted sleep sack is fine from day one.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'arms', h: 'Soon, those little arms need to be free.', p: 'Once {s} {start|starts} trying to roll, {s}’ll need {p} arms free to move safely. That’s when you stop swaddling.', flinks: [['When to stop swaddling', 'Sleep:d:swaddleoff']] }));

  /* ---------- 6 · Sleep challenges (Newborn and Longer nights) ---------- */
  const rough = () => {
    const ln = stage() === 1;
    return page('rough',
      `<section class="hero"><div class="herocopy"><div class="eyebrow">${F('SLEEP CHALLENGES')}</div><h1>${F('What’s keeping {o} up?')}</h1><p>${F('Or keeping you up. Let’s figure it out.')}</p></div>${K().SPARK}</section>`
      + sec('Having trouble getting {o} to sleep?', '', rows([
        ['heart', 'Only falls asleep on you', 'Very common right now. Here’s how to try putting {o} down.', 'Sleep:d:transfer'],
        ...(ln ? [['pajamas', 'Fighting bedtime', 'Too tired, or not tired enough? Watch {p} signs.', 'Sleep:d:steps0']] : []),
        ['face', 'Fed, changed and still crying', 'Try holding {o} close and gently swaying in a dim room.']]))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'music', h: 'Evenings can be rough.', p: ln ? 'Crying usually eases by 3–4 months. You’re nearly there.' : 'Crying often peaks around 6–8 weeks, then gradually eases.' })
      + sec('Or is {s} struggling to stay asleep?', '', rows([
        ['clock', 'Really short naps', ln ? 'Short naps are common at this age. It’s normal for them to vary.' : 'Newborn sleep comes in short bursts. It’s normal for naps to vary.'],
        ['sound', 'So noisy in {p} sleep', 'Grunts and squeaks can be normal. {S} may still be asleep.', 'Sleep:d:wakes'],
        ['arms', 'Startling {r} awake', 'A safe swaddle may help until {s} {start|starts} trying to roll.', 'Sleep:d:swaddle']]))
      + sec('Days and nights mixed up?', '{P} body clock hasn’t caught up yet.', pair([['sun', 'By day', 'Daylight, everyday noise and play.'], ['moon', 'By night', 'Dim, quiet feeds, then back to bed.']]) + after('No need to keep {o} awake by day. {P} rhythm comes with time.'))
      + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'cloud', h: 'Need a little breather?', p: 'It’s okay to put {o} down safely and step away for a few minutes.', flinks: [['Ways to get more sleep yourself', 'Sleep:d:yoursleep']] })
      + `<section class="card urg"><h2>${F('When to get help')}</h2><p>${F('Unusually hard to wake, too sleepy to feed, or a fever of 100.4°F or higher under 3 months? Get care right away. Can’t wake {o}? Call 911.')}</p>${K().link(['More on when {s} {seem|seems} sick', 'Health:d:sick'])}</section>`);
  };

  /* ---------- 8 · As {s} grows ---------- */
  const cribs = () => {
    const crib = (x, y, lab) => `<g transform="translate(${x} 0)"><rect x="6" y="10" width="78" height="84" rx="5" fill="#f4f6fb" stroke="#3d5a86" stroke-width="2"/>${[16, 26, 36, 46, 56, 66, 76].map(v => `<path d="M${v} 12V92" stroke="#a9bad6" stroke-width="1.6"/>`).join('')}<rect x="9" y="${y}" width="72" height="9" rx="3" fill="#3d5a86"/><path d="M8 94v10M82 94v10" stroke="#3d5a86" stroke-width="3" stroke-linecap="round"/><text x="45" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#191c20" font-family="Inter,sans-serif">${F(lab)}</text></g>`;
    return `<svg class="cribs" viewBox="0 0 300 126" role="img" aria-label="${esc(F('Three crib mattress heights'))}">${crib(0, 34, 'Newborn')}${crib(105, 58, 'Sitting')}${crib(210, 82, 'Standing')}</svg>`;
  };
  const side = (src, pos, txt) => `<div class="side"><img src="${src}" alt="" style="object-position:${pos}"><p>${F(txt)}</p></div>`;
  const safegrow = () => page('safegrow',
    hero('As {s} {grow|grows}', '{S} won’t always sleep so still.', 'Soon {s}’ll be rolling, sitting and pulling up to stand. {P} sleep space has to keep up.',
      `<div class="viz">${tiles([[SP + '../timeline/roll.jpg', 'Rolling', '', '50% 50%'], ['assets/dev/sit-own.jpg', 'Sitting', '', '40% 40%'], [SP + 'standing.jpg', 'Standing', '', '50% 30%']], true)}</div>`)
    + sec('Is it time to ditch the swaddle?', 'As soon as {s} {start|starts} trying to roll, yes. {S}’ll need those little arms free to move safely.',
      `<div class="tiles outfit arrowed"><div class="t"><img src="${S}nb-swaddle.jpg" alt="" style="object-position:50% 40%"><b>${F('The swaddle')}</b><small>${F('For now')}</small></div><span class="plus">→</span><div class="t"><img src="${SP}swaddle-after.jpg" alt="" style="object-position:50% 50%"><b>${F('A sleep sack')}</b><small>${F('Arms free')}</small></div></div>`)
    + sec('Wait. {S’s} sleeping on {p} tummy?', 'Do you need to turn {o} back over? It depends on what {s’ve} learned to do.',
      pair([['arms', 'Only rolls one way', 'Gently turn {o} over.'], ['face', 'Rolls both ways', 'You can let {o} sleep where {s} is.']])
      + after('Either way, start every sleep on {p} back.') + after('Keeps getting stuck? Tummy time by day helps {o} practice rolling both ways.'))
    + `<section class="card"><h2>${F('Getting too big for the bassinet?')}</h2><div class="corner">${K().A.crib()}</div><p>${F('Check its weight and movement limits. Once {s} {reach|reaches} either, it’s time for the crib.')}</p></section>`
    + sec('And as {s} {get|gets} higher, the mattress goes lower.', '', cribs() + `<p class="cribp">${F('Lower it before {s} can sit, and all the way down before {s} can pull to stand.')}</p>` + after('Keep it empty, too. No wedges or sleep positioners.'),
      [['Lowering {p} crib mattress', 'Sleep:d:mattress']])
    + `<section class="card"><h2>${F('Does that mean {s’s} ready for {p} own room?')}</h2><div class="corner">${K().A.moon()}</div><p>${F('Not necessarily. A crib can stay in your room, too. Share a room for at least the first 6 months, then decide when you’re ready.')}</p></section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'That empty bed won’t have to stay empty forever.', p: 'After {p} first birthday, you can introduce a small, safe comfort toy.' }));

  /* ---------- Longer nights (Dec 19): day and night, the longer stretch, bedtime routine, stop swaddling ---------- */
  // Sources: day bright, night dim and boring (AAP HealthyChildren, "Reversing day-night reversal"); body clock develops
  // over time (NHS); longest stretch 2–4 hrs newborn, often 4–5 at 3–4 months, 6+ for many at 6 months, many still waking
  // at 6 months (KidsHealth; Pennestri et al., Pediatrics 2018); "through the night" = 5–6 hrs early on (KidsHealth);
  // young babies' bedtimes often late, earlier once the body clock settles (patient.info); stop swaddling at the first
  // signs of trying to roll, as early as 2 months (AAP HealthyChildren).
  const DN = { day: ['ln-playmate.jpg', S, '50% 35%', 'Bright and chatty', 'Open curtains, talk and make eye contact.'], night: ['nightfeed.jpg', SP, '50% 45%', 'Dim and quiet', 'Low lights, quiet feeds, then back to bed.'] };
  const dnViz = k => `<div class="photo"><img src="${DN[k][1]}${DN[k][0]}" alt="" style="object-position:${DN[k][2]}"></div><p class="why"><b class="dnt">${F(DN[k][3])}</b> ${F(DN[k][4])}</p>`;
  const ROLL = { side: ['roll-tummy-back.jpg', 'Rocking onto {p} side'], flip: ['roll-back-tummy.jpg', 'Flipping onto {p} tummy'] };
  const rollViz = k => `<div class="photo"><img src="assets/dev/${ROLL[k][0]}" alt="" style="object-position:50% 50%"><span class="lab" style="left:10px;bottom:10px">${F(ROLL[k][1])}</span></div>`;
  VIEW.dn = dnViz; VIEW.roll = rollViz;
  const daynight = () => page('daynight',
    hero('Day and night', 'Wide awake at 3 am?', '{S} wasn’t born knowing the difference. You can help {o} figure it out.',
      `<div class="viz" data-sw="dn"><p class="vh">${F('Two very different feeds.')}</p>${seg('dn', [['day', 'By day'], ['night', 'By night']], 'day')}<div data-out="dn">${dnViz('day')}</div></div>`)
    + sec('And during those night feeds?', '', rows([['sound', 'Keep it boring', 'Soft voice, few words, no play.'], ['crib', 'Straight back down', 'Feed, change if needed, then back to bed.']]))
    + `<section class="card"><h2>${F('Keep {o} awake more by day?')}</h2><div class="corner">${K().A.sun()}</div><p>${F('No need to skip naps. Let {o} sleep when {s’s} tired, and enjoy the daylight when {s’s} awake.')}</p></section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'Soon, those nights get a little longer.', p: 'You may notice {o} more alert by day and sleeping longer at night.', flinks: [['Sleeping through the night', 'Sleep:d:stretch']] }));

  const STRETCH = [['Newborn weeks', '2–4 hrs', 30], ['3–4 months', 'Often 4–5 hrs', 52], ['Around 6 months', '6+ hrs, for many', 76]];
  const stretch = () => page('stretch',
    hero('Longer nights', 'So when will {s} sleep through the night?', 'It usually happens a little at a time. Those stretches between night feeds slowly get longer.',
      `<div class="viz"><p class="vh">${F('{P} longest stretch of sleep')}</p>${STRETCH.map(([a, b, w]) => `<div class="sbar"><b>${F(a)}</b><div class="bar"><i class="sl" style="flex:none;width:${w}%">${F(b)}</i></div></div>`).join('')}</div>`,
      'Every baby gets there at {p} own pace.')
    + sec('Six hours counts as a full night?!', 'It can! A baby’s idea of a full night is a little different from yours.',
      `<div class="sixh"><div class="ends"><span>10 pm</span><span>4 am</span></div><div class="bar"><i class="sl" style="flex:1">${F('6 hours straight')}</i></div></div>` + after('A full stretch for {o}. An early morning for you.'))
    + sec('Can you let {o} sleep that long?', 'Once {p} pediatrician says {s} no longer {need|needs} scheduled night feeds, let {o} wake you when {s’s} hungry.', '', [['When can I stop waking {o} for feeds?', 'Feeding:mock:v3:wake']])
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Still seeing a lot of each other at night?', p: 'Plenty of babies still wake at six months and beyond. {S’s} not behind.' }));

  const routine = () => page('routine',
    hero('Bedtime', 'It’s starting to feel like bedtime.', 'A few familiar steps help {o} learn this sleep is different from {p} naps.',
      `<div class="viz"><p class="vh">${F('A little bedtime routine · 15–20 min')}</p>${tiles([[SP + 'pajamas.jpg', 'Pajamas', 'A bath is optional', '50% 45%', 1], [SP + 'feed.jpg', 'A calm feed', 'Lights nice and low', '50% 40%', 2], [SP + 'book.jpg', 'A book or song', 'Something familiar', '50% 40%', 3], [S + 'sl-bed-crib.jpg', 'Into bed', 'On {p} back', '50% 40%', 4]])}</div>`,
      'Find a few steps you enjoy. They don’t have to be these exact ones.')
    + sec('But what time is bedtime?', 'It might still be 9 or 10 pm right now. Start when {s’s} getting sleepy in the evening.',
      pair([['moon', '9–10 pm', 'Right now'], ['sun', '7–8 pm', 'Often later on']]) + after('Example times, not targets. For now, the order matters more than the clock.'))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'music', h: 'Lovely routine. Still lots of crying?', p: 'Evenings can be tough right now. You’re not doing bedtime wrong.', flinks: [['Fussy evenings and bedtimes', 'Sleep:d:rough']] }));

  const swDone = () => { try { return window.answers && answers.swaddleStopped === 'Yes'; } catch (e) { return false; } };
  window.slsSack = () => { if (typeof setAnswer === 'function') setAnswer('swaddleStopped', 'Yes'); const b = document.querySelector('#main .sls .complete'); if (b) { b.classList.add('done'); b.textContent = F('{S’s} in a sleep sack ✓'); b.removeAttribute('onclick'); } };
  const swaddleoff = () => page('swaddleoff',
    hero('Swaddling', 'Is {s} trying to roll?', 'That’s your cue to stop swaddling. It can happen as early as 2 months.',
      `<div class="viz" data-sw="roll"><p class="vh">${F('What trying to roll looks like.')}</p>${seg('roll', [['side', 'Onto {p} side'], ['flip', 'Trying to flip']], 'side')}<div data-out="roll">${rollViz('side')}</div></div>`,
      'You don’t need to wait for {p} first full roll.')
    + sec('Then, swap in a sleep sack.', '', `<div class="tiles outfit arrowed"><div class="t"><img src="${S}nb-swaddle.jpg" alt="" style="object-position:50% 40%"><b>${F('The swaddle')}</b><small>${F('Arms in, hips loose')}</small></div><span class="plus">→</span><div class="t"><img src="${SP}swaddle-after.jpg" alt="" style="object-position:50% 50%"><b>${F('A sleep sack')}</b><small>${F('Unweighted, arms free')}</small></div></div>`,
      [['Making the switch, step by step', 'Safety:d:step:swaddle']])
    + `<section class="card"><h2>${F('But {s} loves {p} swaddle!')}</h2><div class="corner">${K().A.sack()}</div><p>${F('The first few nights might be rocky. {S}’ll need a little time to get used to sleeping with {p} arms out.')}</p></section>`
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Next thing you know, {s’s} on {p} tummy.', p: 'What happens when {s} {start|starts} rolling in {p} sleep?', flinks: [['Keeping {o} safe as {s} {grow|grows}', 'Sleep:d:safegrow']] })
    + (swDone() ? `<button class="complete done">${F('{S’s} in a sleep sack ✓')}</button>` : `<button class="complete" onclick="slsSack()">${F('{S’s} in a sleep sack now')}</button>`));

  /* ---------- Sleep matures, around 4 months (Dec 19): Yarden's updated drafts ---------- */
  // Sources: sleep cycles mature around 3–4 months, more waking between cycles for a few weeks (Cleveland Clinic,
  // Cincinnati Children's); from about 4 months a baby may settle on their own after a brief pause (AAP HealthyChildren);
  // sweaty neck or chest means too warm (NHS, Lullaby Trust); night feeds still common at 4–6 months and dropping them
  // is a choice made with the pediatrician (AAP); no bottle in bed, tooth decay (AAP, CDC); bedtime fading and the
  // main sleep-training approaches, from about 4–6 months if at all (AAP HealthyChildren; Mindell et al.).
  const wave = now => {
    const W = 300, H = 92, base = 70, top = 16, n = now ? 4 : 2;
    let d = `M0 ${base}`; for (let i = 0; i < n; i++) { const x0 = i * W / n, x1 = (i + 1) * W / n, peak = now ? top : 40;
      d += ` C${x0 + (x1 - x0) * .35} ${base}, ${x0 + (x1 - x0) * .35} ${peak}, ${(x0 + x1) / 2} ${peak} S${x1 - (x1 - x0) * .35} ${base}, ${x1} ${base}`; }
    const dots = now ? [0, 1, 2, 3].map(i => `<circle cx="${(i + .5) * W / n}" cy="${top}" r="5" fill="#f2c94c" stroke="#fff" stroke-width="2"/>`).join('') : '';
    return `<svg viewBox="0 0 ${W} ${H + 14}" class="wave" aria-hidden="true"><text x="0" y="10" font-size="10" fill="#55605f" font-family="Inter,sans-serif">${F('Lighter')}</text><text x="0" y="${H + 12}" font-size="10" fill="#55605f" font-family="Inter,sans-serif">${F('Deeper')}</text><path d="${d}" transform="translate(0 4)" fill="none" stroke="#3d5a86" stroke-width="3" stroke-linecap="round"/>${dots}</svg>`;
  };
  const CYC = { before: ['Before', 'Long, deep stretches. Fewer chances to wake.'], now: ['Now', 'More light sleep between cycles, and more chances to wake.'] };
  const cycViz = k => `${wave(k === 'now')}<p class="why">${F(CYC[k][1])}</p>`;
  const STIR = { stir: [SP + 'night.jpg', '50% 40%', 'Eyes closed, a little fuss', 'Grunts or a short cry can happen in sleep. Give {o} a minute or two.'], awake: ['assets/sleep/sm-cry-crib.jpg', '50% 30%', 'Crying harder, not settling', 'Time to go in. Start with the simple stuff.'] };
  const stirViz = k => `<div class="photo"><img src="${STIR[k][0]}" alt="" style="object-position:${STIR[k][1]}"><span class="lab" style="left:10px;bottom:10px">${F(STIR[k][2])}</span></div><p class="why">${F(STIR[k][3])}</p>`;
  const fmtT = m => { const h = Math.floor(m / 60), mm = m % 60; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, '0')} pm`; };
  const fadeViz = m => `<p class="fadet"><b>${fmtT(m)}</b> ${F('to start, for example. Then a little earlier every few nights.')}</p>`;
  VIEW.cyc = cycViz; VIEW.stir = stirViz;
  window.slsFade = v => { const o = document.querySelector('#main .sls [data-out="fade"]'); if (o) o.innerHTML = fadeViz(+v); };
  const dots = (on, dash) => `<span class="dots">${Array.from({ length: on }, () => '<i></i>').join('')}${Array.from({ length: dash }, () => '<i class="d"></i>').join('')}</span>`;

  const nsteps = l => `<div class="nsteps">${l.map(([b, t], i) => `<div class="ns"><span class="nb">${i + 1}</span><span><b>${F(b)}</b><small>${F(t)}</small></span></div>`).join('')}</div>`;
  const plain = (h, draw, p, links = []) => `<section class="card"><h2>${F(h)}</h2><div class="corner">${K().A[draw]()}</div><p>${F(p)}</p>${links.map(K().link).join('')}</section>`;

  const regress = () => page('regress',
    hero('Changing sleep', 'How long is this going to last?', 'Just when nights were getting easier. The extra waking often eases in a few weeks.')
    + plain('Did we undo all that progress?', 'heart', 'Not at all. You haven’t taught {o} to sleep badly. {P} sleep is changing, not going backward.')
    + sec('Wait. {S} can cry in {p} sleep?', 'Yep. A grunt, whimper, or even a short cry can happen as {s} {move|moves} between sleep cycles. It doesn’t always mean {s’s} awake.', tiles([[SP + 'night.jpg', 'Cries, then settles', '{S} may still be asleep.', '50% 40%'], ['assets/sleep/sm-cry-crib.jpg', 'Crying builds', '{S’s} likely ready for you.', '50% 30%']]))
    + sec('So do we just wait it out?', '', rows([['clock', 'Give {o} a moment.', 'If {s’s} safe and {p} crying isn’t building, see if {s} {settle|settles} on {p} own.', 'Sleep:d:wakes'], ['moon', 'Keep nighttime boring.', 'Dim lights, quiet voices, little to see.'], ['bottle', 'Feed or comfort {o}.', 'Whenever {s} {need|needs} it. Not every waking is practice.']]))
    + plain('What if {s’s} still waking this often?', 'sun', 'If nights stay hard, look at {p} daytime sleep, feeding and comfort, not just the regression.')
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'cloud', h: 'No need to sleep train.', p: 'Keep doing what works for your family.' }));

  const wakes = () => page('wakes',
    hero('Night wakings', 'Is {s} waking up, or just making noise?', 'Before you rush in, take a look. Babies can be surprisingly noisy in their sleep.',
      `<div class="viz" data-sw="stir">${seg('stir', [['stir', 'Cries that settle'], ['awake', 'Crying that builds']], 'stir')}<div data-out="stir">${stirViz('stir')}</div></div>`)
    + sec('{S’s} definitely awake. Now what?', '', rows([['bottle', 'Hungry?', 'Most babies under 6 months still wake to feed.'], ['pajamas', 'Too warm?', 'Feel {p} chest or neck. Sweaty means too warm.'], ['heart', 'Just needs you?', 'Try a quiet voice or a gentle touch.', 'Sleep:d:backtosleep']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'clock', h: 'Oh, {s} settled without milk?', p: 'Hunger may not have been the reason that time. {S} can still need a feed at the next waking.', flinks: [['How to think about night feeds', 'Sleep:d:nightfeeds']] }));

  const nightfeeds = () => page('nightfeeds',
    hero('Night feeds', 'Is {s} hungry every time {s} {wake|wakes}?', 'Maybe. Four-month-olds can still need milk overnight, even when they’re waking more.',
      `<div class="viz">${pair([['bottle', 'Takes a good feed', '{S} may need the milk.'], ['heart', 'No feed needed', '{S} may have needed comfort.']])}</div>`)
    + sec('When do night feeds start dropping?', 'Often gradually, as {s} {take|takes} more milk by day. There’s no number {s} should be down to.',
      [['Earlier months', 3, 0, 'More night feeds are common'], ['As {s} {grow|grows}', 1, 2, 'Some feeds may drop'], ['Later on', 0, 1, 'Fewer, or none']].map(([a, on, d, b]) => `<div class="nfrow"><span><b>${F(a)}</b><small>${F(b)}</small></span>${dots(on, d)}</div>`).join('') + after('A possible trend, not a target. The last to go is usually the one closest to morning.'))
    + sec('Thinking of dropping one?', 'First, check with {p} pediatrician. Don’t cut a feed {s} still {need|needs} just to wake less. Then try:',
      rows([['clock', 'Making one feed smaller, slowly.', 'A shorter nurse or a little less in the bottle.'], ['sun', 'More milk by day.', 'Full feeds while {s’s} awake.'], ['arms', 'Another caregiver.', 'They may settle {o} without a feed.']]))
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'No bottle left in bed.', p: 'Milk sitting around {p} teeth can cause decay. Feed {o} in your arms, then lay {o} down.' }));

  const backtosleep = () => page('backtosleep',
    hero('Settling again', '{S’s} awake. What if {s} won’t settle?', 'Start with a little help. If {s} {need|needs} more, that’s okay too.',
      `<div class="viz">${steps([['sound', 'Shush', 'Let {o} hear you'], ['heart', 'Gentle hand', 'Let {o} feel you'], ['arms', 'Hold {o}', 'Bring {o} close']])}</div>`)
    + sec('But {s} {wake|wakes} the second I put {o} down!', 'Once {s’s} settled, lower {o} into the crib, bottom first. Keep your hand on {o} for a moment.',
      tiles([[S + 'sm-drowsy.jpg', 'Bottom first', 'Then {p} head, slowly.', '50% 40%', 1], [SP + 'down.jpg', 'A hand on {p} chest', 'Then lift it away.', '50% 40%', 2]]) + after('Always on {p} back, in a clear, flat crib.'))
    + plain('And if {s’s} upset all over again?', 'music', 'Pick {o} up and soothe {o}. Try again, or help {o} fall asleep the way that works tonight.')
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'What if this happens all night?', p: 'It’s exhausting. If {s} {seem|seems} uncomfortable or unwell, it may not be just sleep.', flinks: [['More on this sleep change', 'Sleep:d:regress']] })
    + `<section class="card urg"><h2>${F('When to get help')}</h2><p>${F('A fever, pain, poor feeding, or loud snoring with pauses? Call {p} pediatrician. Trouble breathing, blue lips, or floppy and hard to wake? Call 911.')}</p></section>`);

  const PRAC = { look: ['Looking around quietly', 'Give {o} a little chance. {S} may drift off on {p} own.'], fuss: ['Fussing a little', 'Try a soft voice or a hand on {o}. Stay close.'], upset: ['Getting really upset', 'Pick {o} up and calm {o}. You can try again, or help {o} sleep tonight.'] };
  const pracViz = k => `<p class="why"><b class="dnt">${F(PRAC[k][0])}</b>${F(PRAC[k][1])}</p>`;
  VIEW.prac = pracViz;
  const settle4 = () => page('settle4',
    hero('Bedtime practice', 'You put {o} down awake. Now what?', 'You’ve done the routine. {S’s} in {p} crib. This is the part nobody shows you.',
      `<div class="viz" data-sw="prac"><p class="vh">${F('What is {s} doing?')}</p>${seg('prac', [['look', 'Calm'], ['fuss', 'Fussing'], ['upset', 'Upset']], 'look')}<div data-out="prac">${pracViz('look')}</div></div>`)
    + plain('What if {s} never {fall|falls} asleep?', 'moon', 'Help {o} the way you normally would. One try is enough for tonight. You haven’t failed anything.')
    + sec('Should we try at every nap too?', 'No need. Bedtime is an easier place to start, since {s’s} often sleepier then.', tiles([[S + 'sm-wind.jpg', 'Wind down', 'Usual routine', '50% 40%', 1], [S + 'sm-drowsy.jpg', 'Lay {o} down', 'Still awake', '50% 35%', 2], [S + 'sm-moment.jpg', 'Give {o} time', 'Help if needed', '50% 35%', 3]], true))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Practice isn’t sleep training.', p: 'You’re offering a chance, not committing to a method.', flinks: [['What does sleep training involve?', 'Sleep:settle']] }));

  const METHODS = [['heart', 'Pick up, put down', 'Comfort {o} in your arms, then try again.', 'Some crying', 'Sleep:d:method:2'], ['pajamas', 'Chair method', 'Stay nearby, then gradually move away.', 'Some to more crying', 'Sleep:d:method:1'], ['clock', 'Timed check-ins', 'Return to reassure {o} at set times.', 'More crying', 'Sleep:d:method:0'], ['moon', 'Cry it out', 'No routine check-ins, except to feed or if {s’s} unwell.', 'Most crying', 'Sleep:d:method:3']];
  const training = () => page('training',
    hero('Sleep training', 'Ready to get your evenings back?', 'Around 4–6 months, some families start helping their ba⁠by learn to fall asleep with less help. It can make bedtime feel a lot more manageable.',
      `<div class="viz vside"><div class="vd">${K().A.crib()}</div><p><b>${F('What’s the goal?')}</b><br>${F('{S} {learn|learns} to settle with less help from you. That doesn’t mean {s}’ll never wake or need a night feed.')}</p></div>`)
    + `<section class="card"><h2>${F('So how do we teach {o}?')}</h2><p>${F('There’s more than one way. The biggest difference is how much help you give {o} along the way.')}</p><div class="rows">${METHODS.map(([k, t, sub, cry, to], i) => `<a class="r" role="button" tabindex="0" onclick="${K().go(to)}"><span class="ic c${i}">${icon(k)}</span><span class="t"><b>${F(t)}</b><small>${F(sub)}</small><em class="cry">${F(cry)}</em></span><span class="chev">›</span></a>`).join('')}</div></section>`
    + plain('But how much crying are we talking?', 'cloud', 'Every baby responds differently. Some approaches involve more crying than others, and even hands-on methods can bring protests.')
    + `<section class="card"><h2>${F('What if {s’s} just not tired yet?')}</h2><p>${F('Bedtime fading is another option. Start closer to when {s} naturally {fall|falls} asleep, then gradually move bedtime earlier.')}</p><div class="fade"><input type="range" min="1200" max="1260" step="15" value="1230" oninput="slsFade(this.value)" aria-label="${esc(F('An example bedtime'))}"><div class="fadeax"><span>8 pm</span><span>9 pm</span></div></div><div data-out="fade">${fadeViz(1230)}</div>${K().link(['Bedtime fading, step by step', 'Sleep:d:method:4'])}</section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'clock', h: 'Ready to try? Make a plan together.', p: 'Agree on how you’ll respond at bedtime and wake-ups, then give your approach some consistency. It’s okay to adjust if it isn’t working for your family.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'bottle', h: 'Check with {p} pediatrician first.', p: 'Falling asleep on {p} own doesn’t mean {s} no longer {need|needs} milk at night.' }));

  const PAGES = { 'd:steps0': signs, 'd:yoursleep': yoursleep, 'd:transfer': transfer, 'safe': safe, 'd:swaddle': swaddle, 'd:safegrow': safegrow, 'd:rough': rough, 'd:daynight': daynight, 'd:stretch': stretch, 'd:routine': routine, 'd:swaddleoff': swaddleoff, 'd:regress': regress, 'd:wakes': wakes, 'd:nightfeeds': nightfeeds, 'd:backtosleep': backtosleep, 'd:settle4': settle4, 'settle': training };
  // Sleep training: the 4-month version only for now; later stages keep their own wording until their set is redesigned.
  const FROM4 = { 'd:wakes': true, 'd:nightfeeds': true, 'd:settle4': true, 'settle': true };
  const YOUNG_ONLY = { 'd:rough': true, 'd:daynight': true, 'd:stretch': true, 'd:routine': true, 'd:swaddleoff': true };
  const base = window.changesRoute;
  if (typeof base === 'function') window.changesRoute = function (r, ...a) {
    const m = String(r).match(/^chg:Sleep:(.+)$/), key = m && m[1];
    if (key && PAGES[key] && window.SLX_KIT && !window.__slxOld && !(YOUNG_ONLY[key] && stage() > 1) && !(FROM4[key] && stage() < 2) && !(key === 'settle' && stage() !== 2)) {
      try { return PAGES[key](); } catch (e) { console.error('sleep-subs', key, e); }
    }
    return base.call(this, r, ...a);
  };
})();
