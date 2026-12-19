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

  const hero = (eb, h, lead, vis = '', cap = '') => `<section class="hero"><div class="herocopy"><div class="eyebrow">${F(eb).toUpperCase()}</div><h1>${F(h)}</h1><p>${F(lead)}</p></div>${vis}${cap ? `<p class="cap">${F(cap)}</p>` : ''}${K().SPARK}</section>`;
  const card = c => K().card(c);
  const sec = (h, p, inner = '', links = []) => `<section class="card"><h2>${F(h)}</h2>${p ? `<p>${F(p)}</p>` : ''}${inner}${links.map(K().link).join('')}</section>`;
  const icon = (k, fill = '#fff') => K().nomarks(K().A[k](fill));
  const rows = l => `<div class="rows">${l.map(([k, t, sub, to], i) => to
    ? `<a class="r" role="button" tabindex="0" onclick="${K().go(to)}"><span class="ic c${i}">${icon(k)}</span><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span><span class="chev">›</span></a>`
    : `<div class="r still"><span class="ic c${i}">${icon(k)}</span><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span></div>`).join('')}</div>`;
  const tiles = (l, three) => `<div class="tiles${three ? ' three' : ''}">${l.map(([src, b, s, pos, n]) => `<div class="t"><div class="tp"><img src="${src}" alt="" style="${pos ? 'object-position:' + pos : ''}">${n ? `<span class="nb">${n}</span>` : ''}</div><b>${F(b)}</b>${s ? `<small>${F(s)}</small>` : ''}</div>`).join('')}</div>`;
  const pair = l => `<div class="pair">${l.map(([k, b, s]) => `<div class="pairitem">${icon(k, '#e2eaf8')}<div><strong>${F(b)}</strong><small>${F(s)}</small></div></div>`).join('')}</div>`;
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
    + sec('Let’s help {o} wind down.', '', rows([['sound', 'Make it quieter.', 'Dim the lights and pause the play.'], ['heart', 'Bring {o} close.', 'Rock or cuddle {o}. It’s okay if {s} {fall|falls} asleep in your arms.'], ['crib', 'Time for bed.', 'On {p} back, in a firm, flat, empty bed.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'face', h: 'First sign was a cry?', p: 'That’s okay. Help {o} settle. You haven’t ruined the nap.' }));

  /* ---------- 2 · Your sleep ---------- */
  const yoursleep = () => page('yoursleep',
    hero('Your sleep', 'You need some sleep, too.', 'Night feeds will keep coming. But you don’t both need to be up for each one.',
      `<div class="viz" data-sw="share"><p class="vh">${F('Two ways to share the night.')}</p>${seg('share', [['split', 'Split the night'], ['turns', 'Take turns']], 'split')}<div data-out="share">${shareViz('split')}</div></div>`)
    + (nurses()
      ? sec('But I’m the one feeding {o}.', 'You nurse or pump. Someone else takes the diaper, the burp and the resettling.', tiles([[S + 'yt-burp.jpg', 'Your partner', 'Burp, change, settle', '50% 30%'], [SP + 'feed-nurse.jpg', 'You', 'Feed, then sleep', '50% 40%']]))
      : sec('Bottle feeding?', 'Either of you can take a feed. The other one gets to sleep through it.', tiles([[S + 'yt-burp.jpg', 'One of you', 'Feeds and settles', '50% 30%'], [S + 'sl-bed-feed.jpg', 'The other', 'Sleeps through it', '50% 40%']])))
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
    + sec('Okay, let’s try the transfer.', '', tiles([[S + 'sl-bottom.jpg', 'Bottom first', 'Then {p} head, slowly.', '40% 50%', 1], [SP + 'down.jpg', 'A hand on {p} chest', 'Then lift it away.', '50% 40%', 2]]))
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
    + `<section class="card"><h2>${F('And where should {p} bed go?')}</h2><div class="corner">${K().A.crib()}</div><p>${F('Right near yours. Share a room, not a bed, for at least 6 months.')}</p></section>`
    + sec('Of course, {s} won’t always fall asleep there.', '', rows([['heart', 'Asleep on you?', 'Stay awake and keep {p} face clear.'], ['clock', 'Asleep on the go?', 'Move {o} to {p} bed as soon as you can.']]) + after('Sofas and armchairs are never safe for sleep.'))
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
        ...(ln ? [['clock', 'Fighting bedtime', 'Too tired, or not tired enough? Watch {p} signs.', 'Sleep:d:steps0']] : []),
        ['face', 'Fed, changed and still crying', 'Try holding {o} close and gently swaying in a dim room.']]))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'Evenings can be rough.', p: ln ? 'Crying usually eases by 3–4 months. You’re nearly there.' : 'Crying often peaks around 6–8 weeks, then gradually eases.' })
      + sec('Or is {s} struggling to stay asleep?', '', rows([
        ['clock', 'Really short naps', 'Newborn sleep comes in short bursts. It’s normal for naps to vary.'],
        ['sound', 'So noisy in {p} sleep', 'Grunts and squeaks can be normal. {S} may still be asleep.', 'Sleep:d:wakes'],
        ['arms', 'Startling {r} awake', 'A safe swaddle may help until {s} {start|starts} trying to roll.', 'Sleep:d:swaddle']]))
      + sec('Days and nights mixed up?', '{P} body clock hasn’t caught up yet.', pair([['sun', 'By day', 'Daylight, everyday noise and play.'], ['moon', 'By night', 'Dim, quiet feeds, then back to bed.']]) + after('No need to keep {o} awake by day. {P} rhythm comes with time.'))
      + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'heart', h: 'Need a little breather?', p: 'It’s okay to put {o} down safely and step away for a few minutes.', flinks: [['Ways to get more sleep yourself', 'Sleep:d:yoursleep']] })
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
      `<div class="viz">${tiles([[SP + '../timeline/roll.jpg', 'Rolling', '', '35% 50%'], ['assets/dev/sit-own.jpg', 'Sitting', '', '40% 40%'], [SP + 'standing.jpg', 'Standing', '', '50% 30%']], true)}</div>`)
    + sec('Is it time to ditch the swaddle?', 'As soon as {s} {start|starts} trying to roll, yes. {S}’ll need those little arms free to move safely.',
      `<div class="tiles outfit arrowed"><div class="t"><img src="${S}nb-swaddle.jpg" alt="" style="object-position:50% 40%"><b>${F('The swaddle')}</b><small>${F('For now')}</small></div><span class="plus">→</span><div class="t"><img src="${SP}swaddle-after.jpg" alt="" style="object-position:50% 50%"><b>${F('A sleep sack')}</b><small>${F('Arms free')}</small></div></div>`)
    + sec('Wait. {S’s} sleeping on {p} tummy?', 'Do you need to turn {o} back over? It depends on what {s’s} learned to do.',
      tiles([[SP + 'tummy.jpg', 'Only rolls one way', 'Gently turn {o} over.', '50% 35%'], ['assets/dev/roll-tummy-back.jpg', 'Rolls both ways', 'You can let {o} sleep where {s} is.', '40% 50%']])
      + after('Either way, start every sleep on {p} back.'))
    + sec('Getting too big for the bassinet?', '', side(SP + 'bassinetnap.jpg', '50% 50%', 'Check its weight and movement limits. Once {s} {reach|reaches} either, it’s time for the crib.') + after('Every bassinet is a little different.'))
    + sec('And as {s} {get|gets} higher, the mattress goes lower.', '', cribs() + `<p class="cribp">${F('Lower it before {s} can sit, and all the way down before {s} can pull to stand.')}</p>` + after('Follow your crib’s instructions.'),
      [['Lowering {p} crib mattress', 'Sleep:d:mattress']])
    + sec('Does that mean {s’s} ready for {p} own room?', '', side(SP + 'room.jpg', '40% 50%', 'Not necessarily. A crib can stay in your room, too.') + after('Share a room for at least the first 6 months. After that, you can decide when you’re ready.'))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'crib', h: 'That empty bed won’t have to stay empty forever.', p: 'After {p} first birthday, you can introduce a small, safe comfort toy.' }));

  const PAGES = { 'd:steps0': signs, 'd:yoursleep': yoursleep, 'd:transfer': transfer, 'safe': safe, 'd:swaddle': swaddle, 'd:safegrow': safegrow, 'd:rough': rough };
  const YOUNG_ONLY = { 'd:rough': true };
  const base = window.changesRoute;
  if (typeof base === 'function') window.changesRoute = function (r, ...a) {
    const m = String(r).match(/^chg:Sleep:(.+)$/), key = m && m[1];
    if (key && PAGES[key] && window.SLX_KIT && !window.__slxOld && !(YOUNG_ONLY[key] && stage() > 1)) {
      try { return PAGES[key](); } catch (e) { console.error('sleep-subs', key, e); }
    }
    return base.call(this, r, ...a);
  };
})();
