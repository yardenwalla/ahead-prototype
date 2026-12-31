/* Ahead · Newborn sleep subpages in the Sleep card kit (Dec 19).
   Copy from Yarden's Dec 19 drafts (zip "ahead-newborn-sleep"), kept to the card kit: top card with one picture or
   interaction → story cards (one device each) → Good to know / A little heads up → note. The live interactions stay:
   sleepy-sign tabs, the night-sharing switch, the 5–8 minute ring, tap-a-spot on the safe bed and the warmth switch.
   Routes: d:steps0 · d:yoursleep · d:transfer · safe · d:swaddle · d:rough (Newborn and Longer nights) · d:safegrow.
   Dec 21: d:regress (sleep regression and night waking), also opened by d:nightwake and e:1.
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
  const icon = (k, fill = '#fff') => ART[k] ? ART[k](fill) : K().nomarks(K().A[k](fill));
  const rows = l => `<div class="rows">${l.map(([k, t, sub, to], i) => to
    ? `<a class="r" role="button" tabindex="0" onclick="${K().go(to)}"><span class="ic c${i}">${icon(k)}</span><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span><span class="chev">›</span></a>`
    : `<div class="r still"><span class="ic c${i}">${icon(k)}</span><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span></div>`).join('')}</div>`;
  const tiles = (l, three) => `<div class="tiles${three ? ' three' : ''}">${l.map(([src, b, s, pos, n]) => `<div class="t"><div class="tp"><img src="${src}" alt="" style="${pos ? 'object-position:' + pos : ''}">${n ? `<span class="nb">${n}</span>` : ''}</div><b>${F(b)}</b>${s ? `<small>${F(s)}</small>` : ''}</div>`).join('')}</div>`;
  const pair = l => `<div class="pair cpair">${l.map(([k, b, s]) => `<div class="pairitem${/^Call/.test(b) ? ' is-act' : ''}">${icon(k, '#e2eaf8')}<div><strong>${F(b)}</strong><small>${F(s)}</small></div></div>`).join('')}</div>`;
  const icons = l => `<div class="steps3 icons">${l.map(s => `<div class="s"><span class="ic">${icon(s[0], '')}</span><b>${F(s[1])}</b><small>${F(s[2])}</small></div>`).join('')}</div>`;
  // A labeled photo: the ring sits on the thing it names, the label runs into empty space (never over a face).
  const rings = (src, pos, pins) => `<div class="photo ringed"><img src="${src}" alt="" style="object-position:${pos}">${pins.map(([t, x, y, l]) => `<span class="ah-pin ${l ? 'is-l' : 'is-r'}" style="left:${x}%;top:${y}%"><i></i><span>${F(t)}</span></span>`).join('')}</div>`;
  const ART = { steth: f => `<svg viewBox="8 6 80 74" fill="none" stroke="#3d5a86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 12v20a16 16 0 0 0 32 0V12M40 48v8a16 16 0 0 0 32 0V46"/><circle cx="72" cy="38" r="8" fill="#fff"/></svg>`,
    thermo: f => `<svg viewBox="0 0 92 84" fill="none" stroke="#3d5a86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="${f || '#fdeee6'}" d="M38 48V20a8 8 0 0 1 16 0v28a15 15 0 1 1-16 0Z"/><path d="M46 34v24"/><circle cx="46" cy="60" r="5" fill="#3d5a86"/></svg>`,
    hand: f => `<svg viewBox="0 0 92 84" fill="none" stroke="#3d5a86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="${f || '#fff'}" d="M30 64V40q0-5 5-5t5 5V23q0-5 5-5t5 5v14-18q0-5 5-5t5 5v20-12q0-5 5-5t5 5v26q0 17-18 17H44q-14 0-14-7Z"/></svg>`,
    monitor: f => `<svg viewBox="0 0 92 84" fill="none" stroke="#3d5a86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="18" width="60" height="42" rx="7" fill="${f || '#e2eaf8'}"/><path d="M34 70h24M46 60v10"/><circle cx="46" cy="36" r="7" fill="#fff"/><path d="M34 52c3-8 21-8 24 0"/></svg>`,
    book: f => `<svg viewBox="0 0 92 84" fill="none" stroke="#3d5a86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="${f || '#e2eaf8'}" d="M46 24c-8-6-18-7-28-5v40c10-2 20-1 28 5 8-6 18-7 28-5V19c-10-2-20-1-28 5Z"/><path d="M46 24v40"/></svg>`,
    brush: f => `<svg viewBox="0 0 92 84" fill="none" stroke="#3d5a86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="12" y="44" width="68" height="9" rx="4.5" fill="${f || '#fff'}"/><path fill="#e2eaf8" d="M16 44V30h22v14"/><path d="M21.500 30v14M27 30v14M32.500 30v14"/></svg>`,
    tub: f => `<svg viewBox="0 0 92 84" fill="none" stroke="#3d5a86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="${f || '#fff'}" d="M14 44h64c0 16-8 24-20 24H34c-12 0-20-8-20-24Z"/><path d="M30 68l-4 6M62 68l4 6"/><circle cx="34" cy="32" r="5" fill="#fff"/><circle cx="47" cy="24" r="6.500" fill="#fff"/><circle cx="59" cy="34" r="4" fill="#fff"/></svg>`,
    diaper: f => `<svg viewBox="0 0 92 84" fill="none" stroke="#3d5a86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="${f || '#fff'}" d="M14 26h64v12c-14 2-20 12-20 26H34c0-14-6-24-20-26Z"/><path d="M24 26v7M68 26v7"/></svg>` };
  const art = (k, f) => (ART[k] || K().A[k])(f);
  // The link that opened this page. A page several cards share opens on the question of the card that was tapped (Yarden, Dec 22:
  // every page picks up where the main page left off).
  let cameFrom = '';
  const months = () => typeof actualMonth === 'function' ? actualMonth() : 0;
  const anno = (src, pos, pins) => `<div class="anno"><img src="${src}" alt="" style="object-position:${pos}">${pins.map(([t, x, y, r]) => `<span class="pin${r ? ' r' : ''}" style="left:${x}%;top:${y}%">${F(t)}</span>`).join('')}</div>`;
  const steps = l => `<div class="steps3">${l.map((s, i) => (i ? '<span class="ar">›</span>' : '') + `<div class="s"><span class="ic">${icon(s[0], '')}</span><b>${F(s[1])}</b><small>${F(s[2])}</small></div>`).join('')}</div>`;
  const wide = (src, pos = '50% 40%') => `<div class="photo in"><img src="${src}" alt="" style="object-position:${pos}"></div>`;
  const after = t => `<p class="after">${F(t)}</p>`;
  const note = t => `<div class="note"><svg viewBox="0 0 24 24" fill="none" stroke="#3d5a86" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><p>${F(t)}</p></div>`;
// When to get help (Dec 23, Yarden: too text dense): two short lists side by side, one line each, instead of a paragraph.
  const NOW911 = ['Trouble breathing', 'Blue lips', 'Floppy', 'Hard to wake'];
  const help = (ped, now) => `<section class="card urg"><h2>${F('When to get help')}</h2><div class="hlp">${[[months() < 3 ? 'Pediatrician, now' : 'Pediatrician', ped], ['Call 911', now || NOW911]].map(([t, l], k) => `<div class="${k ? 'e' : ''}"><b>${F(t)}</b>${l.map(x => `<span>${F(x)}</span>`).join('')}</div>`).join('')}</div>${K().link(['More on when {s} {seem|seems} sick', 'Health:d:sick'])}</section>`;
  const feverAt = () => `Fever of ${months() < 3 ? '100.4' : months() < 6 ? '101' : '103'}°F+`;
  // Pages that aren't about being unwell only need the way there.
  const sickLink = () => `<section class="card urg slim">${K().link(['Could {s} be sick? When to call', 'Health:d:sick'])}</section>`;
  const seg = (name, opts, on) => `<div class="seg" role="group">${opts.map(([k, t]) => `<a role="button" tabindex="0" data-k="${k}" class="${k === on ? 'active' : ''}" onclick="slsSet('${name}','${k}')">${F(t)}</a>`).join('')}</div>`;
  const page = (p, html) => `<div class="quiet-category hub-page hub-detail" data-overview="Sleep" style="${typeof yearTheme === 'function' ? yearTheme('Sleep') : ''}">${typeof detailPageTop === 'function' ? detailPageTop('Sleep') : ''}<div class="slx sls sls-${p}">${html.replace(/(\d)–(?=\d)/g, '$1–\u2060')}</div></div>`;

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
  // Dec 28: "Fighting bedtime" sends 6-week to 4-month-olds here, so they get their own opening and awake time, not the newborn 45–60 minutes.
  // 1–1½ hours matches the Longer nights page (CHOC, 3 months; Cleveland Clinic gives 1–2 hours at 1–3 months).
  const signs = () => { const nb = stage() < 1; return page('signs',
    hero('Sleepy signs', nb ? 'Tired? {S} just woke up!' : 'Too tired, or not tired yet?', nb ? 'Newborns run out of steam fast. You don’t have to wait for a yawn or a cry.' : 'Both can look like fighting sleep. {P} little signs can tell you which.',
      `<div class="viz" data-sw="signs"><p class="vh">${F('Little signs come first.')}</p>${seg('signs', [['away', 'Looking away'], ['eyes', 'Heavy eyes'], ['quiet', 'Going quiet']], 'away')}<div data-out="signs">${signsViz('away')}</div></div>`)
    + (nb ? sec('Where did the awake time go?', 'Many newborns are ready to sleep again after 45–60 minutes. That’s barely time for these.',
      steps([['bottle', 'Feed', 'Milk first'], ['pajamas', 'Change', 'A fresh diaper'], ['moon', 'Sleep', 'Already!']]))
      : sec('How long can {s} stay up now?', `About ${stage() === 1 ? '1–1½ hours' : AWAKE[Math.min(stage(), 4)]} at a time. Then go by how {s} {look|looks}.`, tiles([[S + 'tn-happy.jpg', 'Still wide awake?', 'Try again in 15 minutes.', '50% 30%'], [S + 'tn-tired.jpg', 'Rubbing {p} eyes?', 'Start winding down now.', '50% 30%']])))
    + sec('Let’s help {o} wind down.', '', rows([['sound', 'Make it quieter.', 'Dim the lights and pause the play.'], ['arms', 'Bring {o} close.', 'Rock or cuddle {o}. It’s okay if {s} {fall|falls} asleep in your arms.'], ['crib', 'Time for bed.', 'On {p} back, in a firm, flat, empty bed.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'face', h: 'First sign was a cry?', p: nb ? 'That’s okay. Help {o} settle. You haven’t ruined the nap.' : 'That’s okay. Help {o} settle, and start a little earlier next time.' })); };

  /* ---------- 2 · Your sleep ---------- */
  const yoursleep = () => page('yoursleep',
    hero('Your sleep', 'You need some sleep, too.', 'Night feeds will keep coming. But you don’t both need to be up for each one.',
      `<div class="viz" data-sw="share"><p class="vh">${F('Two ways to share the night.')}</p>${seg('share', [['split', 'Split the night'], ['turns', 'Take turns']], 'split')}<div data-out="share">${shareViz('split')}</div></div>`)
    + (nurses()
      ? sec('But I’m the one feeding {o}.', 'You can still be off duty. Someone brings {o} to you, then takes over.', tiles([[S + 'sl-night.jpg', 'You', 'Nurse or pump, then sleep', '45% 35%'], [S + 'yt-burp.jpg', 'Your partner', 'Change, burp, settle', '50% 25%']]))
      : sec('Bottle feeding?', 'Either of you can take a feed. The other one gets to sleep through it.', pair([['bottle', 'One of you', 'Feeds and settles'], ['pajamas', 'The other', 'Sleeps through it']])))
    + sec('What if you’re on your own tonight?', 'Sleep doesn’t have to happen at night.', rows([['moon', 'An early night', '{S} may sleep longest early on. Go to bed when {s} {do|does}.'], ['cloud', 'A nap of your own', 'Lie down for one of {p} naps.'], ['sun', 'Help in the morning', 'Someone coming tomorrow? Let them take the morning.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Visitors coming over?', p: 'Hand {o} over and go nap. You don’t have to entertain.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Can barely stay awake?', p: 'Put {o} in {p} own bed. Sofas and armchairs are the riskiest.' })
    + note('Feeling low for more than 2 weeks? Call or text 1-833-852-6262. In a crisis, call or text 988.'));

  /* ---------- 3 · Settling to sleep ---------- */
  const ring_unused = `<div class="viz ringv"><svg viewBox="0 0 64 64" class="ring" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="#e2eaf8" stroke-width="7"/><circle class="arc" cx="32" cy="32" r="26" fill="none" stroke="#3d5a86" stroke-width="7" stroke-linecap="round" stroke-dasharray="163.4" stroke-dashoffset="40" transform="rotate(-90 32 32)"/><text x="32" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#3d5a86" font-family="Figtree,sans-serif">5–8</text><text x="32" y="44" text-anchor="middle" font-size="8" font-weight="700" fill="#4f6a94" font-family="Figtree,sans-serif">MIN</text></svg><p><b>${F('Give it 5–8 minutes.')}</b> ${F('Count from when {s} fell asleep in your arms.')}</p></div>`;
  const transfer = () => page('transfer',
    hero('Settling to sleep', 'Wait, how did {s} know?', '{P} eyes were closed, but {s} {were|was} still in active sleep. Wait for quiet sleep first.',
      `<div class="viz"><p class="vh">${F('Which one is {s} in?')}</p>${tiles([[S + 'sl-close.jpg', 'Active sleep', 'Fluttering eyes, twitches', '40% 30%'], [S + 'tr-deep.jpg', 'Quiet sleep', 'Still, steady breathing', '50% 35%']])}</div>`)
    + sec('Try this before you put {o} down.', 'It may help {o} settle more deeply first.', steps([['arms', 'Walk', 'About 5 min'], ['heart', 'Sit', '5–8 min'], ['crib', 'Then lower', 'Nice and slow']]))
    + sec('Okay, let’s try the transfer.', 'Once {s’s} still and breathing slowly, lower {o} down.', tiles([[S + 'sl-bottom.jpg', 'Bottom first', 'Then {p} head, slowly.', '40% 50%', 1], [SP + 'down.jpg', 'A hand on {p} chest', 'Then lift it away.', '50% 40%', 2]]))
    + sec('Wait. Is {s} waking up?', '', rows([['sound', 'A little wiggle or grunt?', 'Pause. {S} may still be asleep.'], ['face', 'Getting upset?', 'Soothe {o} there first. Crying? Pick {o} up.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Not every nap will make it to the bassinet.', p: 'Sleeping on you is normal right now. Settling alone can wait.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Getting sleepy yourself?', p: 'Skip the wait. Lay {o} on {p} back in {p} own sleep space.' }));

  /* ---------- 4 · Safe sleep ---------- */
  const hs = (k, pos) => `<button class="lab hs${k === 'back' ? ' active' : ''}" style="${pos}" onclick="slsSet('spot','${k}')" data-k="${k}">${F(SPOTS[k][0])}</button>`;
  const safe = () => page('safe',
    hero('Safe sleep', '{S} really {don’t|doesn’t} need much in there.', 'That little bed is safest when it’s simple.',
      `<div class="viz" data-sw="spot"><p class="vh">${F('Tap each spot to see why.')}</p><div class="photo bedph"><img src="${SP}back.jpg" alt="">${hs('back', 'right:10px;top:34%')}${hs('empty', 'left:10px;top:8%')}${hs('flat', 'right:10px;bottom:10%')}</div><p class="why" data-out="spot">${spotWhy('back')}</p></div>`,
      '')
    + sec('What about a little blanket?', 'Leave it out for now. Anything soft or loose could block {p} breathing.',
      `<div class="xchips">${['Blankets', 'Pillows', 'Bumpers', 'Toys', 'Nests'].map(t => `<span>${F(t)}</span>`).join('')}</div>`)
    + `<section class="card" data-sw="warm"><h2>${F('But won’t {s} get cold?')}</h2><p>${F('Keep the warmth on {o}, not in {p} bed. Follow the sleep sack’s guide, and skip weighted ones.')}</p>${seg('warm', [['cool', 'Cool room'], ['mild', 'Mild'], ['warm', 'Warm room']], 'mild')}<div data-out="warm">${warmViz('mild')}</div>${K().link(['Swaddling {o} instead?', 'Sleep:d:swaddle'])}</section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'pajamas', h: 'Cold little hands are normal.', p: 'Feel {p} chest instead. Hot or sweaty? Take off a layer.' })
    + `<section class="card"><h2>${F('Where should {p} bed go?')}</h2><div class="corner">${K().A.heart()}</div><p>${F('Right near yours. Share a room, not a bed, for at least 6 months.')}</p></section>`
    + sec('Of course, {s} won’t always fall asleep there.', '{P} own bed is still the safest spot. Never doze off with {o} on a sofa or armchair.', rows([['arms', 'Asleep on you?', 'Stay awake and keep {p} face clear.'], ['clock', 'Asleep on the go?', 'Move {o} to {p} bed as soon as you can.']]))
    + sec('A little extra protection.', '', pair([['moon', 'A pacifier at sleep', 'Lowers SIDS risk. Nursing? Wait until it’s going well.'], ['cloud', 'Smoke-free air', 'At home and in the car.']]))
    + `<section class="card peach feature" id="sleep-rolling"><div class="spot">${K().A.crib('#fff')}</div><div class="copy"><div class="eyebrow">${F('A LITTLE HEADS UP')}</div><h2>${F('{P} bed will change, too.')}</h2><p>${F('Swaddles, rolling and crib changes.')}</p><span id="sleep-crib-height"></span>${K().link(['How {p} sleep space changes', 'Sleep:d:safegrow'])}</div></section>`
    + `<p class="foot">${F('Based on pediatricians’ safe sleep guidance.')}</p>`);

  /* ---------- 5 · Swaddling ---------- */
  const swaddle = () => page('swaddle',
    hero('Swaddling', 'A little snug, a little loose.', 'A swaddle can help {o} settle without those little startles waking {o} up.',
      `<div class="photo swph"><img src="${S}nb-swaddle.jpg" alt=""><span class="ah-pin is-r" style="left:42%;top:38%"><i></i><span>${F('Snug around {p} arms')}</span></span><span class="ah-pin is-r" style="left:50%;top:72%"><i></i><span>${F('Loose at {p} hips')}</span></span></div>`)
    + sec('First, grab a thin, light blanket.', '', tiles([[SP + 'swaddle-1.jpg', 'Lay it as a diamond', 'Top corner folded down', '50% 50%', 1], [S + 'sw-lay.jpg', 'Lay {o} on {p} back', 'Head above the fold', '50% 40%', 2], [S + 'sw-side.jpg', 'One side across', 'Arm down, tucked under', '50% 40%', 3], [SP + 'swaddle-3.jpg', 'Then the other side', 'Bottom folded up loosely', '50% 40%', 4]])
      + `<a class="link" href="https://www.youtube.com/watch?v=pJCQf2Xxlrk" target="_blank" rel="noopener"><span>${F('Watch a swaddle')}</span><small class="src">${F('Video · Mount Sinai')}</small><b>›</b></a>`)
    + sec('Did I wrap {o} too tightly?', 'Two quick checks. Then lay {o} on {p} back, never {p} tummy or side.', pair([['heart', 'Check {p} chest', 'Room for two fingers.'], ['swaddle', 'Check {p} legs', 'Bend up and out.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'sack', h: 'Can’t get the fold right?', p: 'Use an unweighted zip-up one, or a sleep sack.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'arms', h: 'Soon, those little arms need to be free.', p: 'Stop swaddling once {s} {try|tries} to roll, so {s} can move safely.', flinks: [['When to stop swaddling', 'Sleep:d:swaddleoff:young']] }));

  /* ---------- 6 · Sleep challenges (Newborn and Longer nights) ---------- */
  // Fussy evenings (Dec 23): its own page, about getting through that stretch before bed. Sources: evening fussiness and
  // bunched-up feeds are common in the early weeks, peaking around 6–8 weeks and easing by 3–4 months (AAP HealthyChildren).
  const fussy = () => page('fussy',
    hero('Fussy evenings', 'Same time every evening?', 'Lots of young babies get fussy at the end of the day. It’s not your routine.', `<div class="photo"><img src="${SP}cry-walk.jpg" alt="" style="object-position:55% 25%"></div>`)
    + sec('Get ahead of the evening.', 'You can’t always stop it. You can plan around it.', rows([
      ['clock', 'Eat dinner early', 'It’s hard with a crying baby in your arms.'],
      ['sun', 'Change the scenery', 'Another room or a walk can reset you both.'],
      ['heart', 'Trade off', 'Fresh arms help. No one has to do it all.']]))
    + `<section class="card"><h2>${F('Hungry again? Already?')}</h2><div class="corner">${K().A.bottle()}</div><p>${F('Could be! Evening feeds often bunch up in the early weeks.')}</p>${K().link(['Why feeds bunch up', 'Feeding:mock:v3:cluster'])}</section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'It won’t always be like this.', p: 'The crying peaks, then often eases by 3–4 months.' })
    + `<section class="card"><h2>${F('Fed, and still crying?')}</h2><div class="corner">${K().A.arms()}</div><p>${F('Try one thing at a time, and give each a few minutes.')}</p>${K().link(['What to try next', 'Sleep:d:crying'])}</section>`
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Need a breather?', p: 'Lay {o} on {p} back in the crib and take a few minutes.' })
    + help([feverAt(), 'Weak or shrill cry', 'Vomiting', 'Feeding poorly']));

  const rough = () => {
    const ln = stage() === 1;
    return page('rough',
      `<section class="hero"><div class="herocopy"><div class="eyebrow">${F('SLEEP CHALLENGES')}</div><h1>${F('What’s keeping {o} up?')}</h1><p>${F('Or keeping you up. Let’s figure it out.')}</p></div>${K().SPARK}</section>`
      + sec('Having trouble getting {o} to sleep?', '', rows([
        ['heart', 'Only falls asleep on you', 'Very common right now. Here’s how to try putting {o} down.', 'Sleep:d:transfer'],
        ...(ln ? [['pajamas', 'Fighting bedtime', 'Too tired, or not tired enough? Watch {p} signs.', 'Sleep:d:steps0']] : []),
        ['face', 'Fed, changed and still crying', 'Try holding {o} close and gently swaying in a dim room.', 'Sleep:d:crying']]))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'music', h: 'Evenings can be rough.', p: ln ? 'Crying usually eases by 3–4 months. You’re nearly there.' : 'Crying often peaks around 6–8 weeks, then gradually eases.', flinks: [['Getting through fussy evenings', 'Sleep:d:fussy:young']] })
      + sec('Or is {s} struggling to stay asleep?', '', rows([
        ['clock', 'Really short naps', ln ? 'Short naps are common at this age. It’s normal for them to vary.' : 'Newborn sleep comes in short bursts. It’s normal for naps to vary.'],
        ['sound', 'So noisy in {p} sleep', 'Grunts and squeaks can be normal. {S} may still be asleep.', 'Sleep:d:wakes'],
        ['arms', 'Startling {r} awake', 'A safe swaddle may help until {s} {start|starts} trying to roll.', 'Sleep:d:swaddle']]))
      + sec('Days and nights mixed up?', '{P} body clock hasn’t caught up yet. No need to keep {o} awake by day.', pair([['sun', 'By day', 'Daylight, everyday noise and play.'], ['moon', 'By night', 'Dim, quiet feeds, then back to bed.']]))
      + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'cloud', h: 'Need a little breather?', p: 'Put {o} down safely and step away for a few minutes.', flinks: [['Ways to get more sleep yourself', 'Sleep:d:yoursleep']] })
      + help([feverAt(), 'Too sleepy to feed', 'Fewer wet diapers']));
  };

  /* ---------- 8 · As {s} grows ---------- */
  const cribs = () => {
    const crib = (x, low, lab) => `<g transform="translate(${x} 0)" fill="none" stroke="#3d5a86" stroke-linecap="round" stroke-linejoin="round">${AHEAD_DRAW.crib('#b9cbe8', low)}<text x="48" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#191c20" stroke="none" font-family="Figtree,sans-serif">${F(lab)}</text></g>`;
    return `<svg class="cribs" viewBox="0 0 304 102" role="img" aria-label="${esc(F('Three crib mattress heights'))}">${crib(0, 0, 'Newborn')}${crib(104, .5, 'Sitting')}${crib(208, 1, 'Standing')}</svg>`;
  };
  const side = (src, pos, txt) => `<div class="side"><img src="${src}" alt="" style="object-position:${pos}"><p>${F(txt)}</p></div>`;
  const safegrow = () => { const roll = cameFrom === 'd:rolling', big = !roll && months() >= 7; return page('safegrow',
    (roll ? hero('Rolling in {p} sleep', 'Rolled onto {p} tummy?', 'Start every sleep on {p} back, no wedges or positioners. The rest depends on {p} rolling.',
      `<div class="viz">${tiles([['assets/dev/roll-back-tummy.jpg', 'Only rolls one way', 'Gently turn {o} over.', '50% 50%'], [SP + 'tummy.jpg', 'Rolls both ways', 'You can let {o} sleep.', '50% 20%']])}</div>`)
    : big ? hero('As {s} {grow|grows}', 'Now the crib is a playground.', 'Once {s} can sit and pull up, {p} sleep space has to keep up.',
      `<div class="viz">${tiles([['assets/dev/sit-side.jpg', 'Sitting', 'Lower the mattress', '40% 40%'], [SP + 'standing.jpg', 'Standing', 'All the way down', '50% 30%']])}</div>`)
    : hero('As {s} {grow|grows}', '{S} won’t lie still for long.', 'Soon {s}’ll be rolling, sitting and pulling up to stand. {P} sleep space has to keep up.',
      `<div class="viz">${tiles([[SP + '../timeline/roll.jpg', 'Rolling', '', '50% 50%'], ['assets/dev/sit-side.jpg', 'Sitting', '', '40% 40%'], [SP + 'standing.jpg', 'Standing', '', '50% 30%']], true)}</div>`))
    + (big ? sec('Which notch should it be on?', 'Lower it before {s} can sit, and all the way down before {s} can pull to stand.', cribs(),
      [['Lowering {p} crib mattress', 'Sleep:d:mattress']]) : sec('Is it time to ditch the swaddle?', 'As soon as {s} {start|starts} trying to roll, yes. {S}’ll need those little arms free to move safely.',
      `<div class="tiles outfit arrowed"><div class="t"><img src="${S}nb-swaddle.jpg" alt="" style="object-position:50% 40%"><b>${F('The swaddle')}</b><small>${F('For now')}</small></div><span class="plus">→</span><div class="t"><img src="${SP}swaddle-after.jpg" alt="" style="object-position:50% 50%"><b>${F('A sleep sack')}</b><small>${F('Arms free')}</small></div></div>`))
    + (roll ? '' : sec('Wait. {S’s} sleeping on {p} tummy?', 'Start every sleep on {p} back, no wedges or positioners. The rest depends on {p} rolling.',
      pair([['arms', 'Only rolls one way', 'Gently turn {o} over.'], ['face', 'Rolls both ways', 'You can let {o} sleep where {s} is.']])))
    + `<section class="card"><h2>${F(big ? 'Still in a bassinet?' : 'Too big for the bassinet?')}</h2><div class="corner">${K().A.crib()}</div><p>${F(big ? 'It’s time for the crib. {S} can roll or tip out of a bassinet now.' : 'Trying to roll, or at its weight limit? Time for the crib.')}</p>${K().link(['Moving to the crib, step by step', 'Safety:d:step:bassinet'])}</section>`
    + (big ? '' : sec('And as {s} {get|gets} higher, the mattress goes lower.', 'Lower it before {s} can sit, and all the way down before {s} can pull to stand.', cribs(),
      [['Lowering {p} crib mattress', 'Sleep:d:mattress']]))
    + `<section class="card"><h2>${F(big ? 'What about {p} own room?' : 'Does that mean {s’s} ready for {p} own room?')}</h2><div class="corner">${K().A.moon()}</div><p>${F(big ? 'After 6 months, it’s your call. A crib can stay in your room, too.' : 'Not yet. Share a room, not a bed, for at least 6 months.')}</p></section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'It won’t be empty forever.', p: 'After {p} first birthday, add one small toy with no loose parts.' })); };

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
    + sec('And during those night feeds?', '', rows([['sound', 'Keep it boring', 'Soft voice, few words, no play.'], ['pajamas', 'Need a change? Do it first', 'A cold wipe after the feed can wake {o} right back up.'], ['crib', 'Straight back down', 'Feed, burp, then bed.']]))
    + `<section class="card"><h2>${F('No need to tiptoe by day.')}</h2><div class="corner">${K().A.sun()}</div><p>${F('Everyday noise is fine. Let {o} nap when {s’s} tired, too.')}</p></section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'Soon, nights get longer.', p: 'You’ll see {o} more awake by day, too.', flinks: [['Sleeping through the night', 'Sleep:d:stretch:young']] }));

  const STRETCH = [['Newborn weeks', '2–4 hrs', 30], ['3–4 months', 'Often 4–5 hrs', 52], ['Around 6 months', '6+ hrs, for many', 76]];
  const stretch = () => page('stretch',
    hero('Longer nights', 'So when will {s} sleep through the night?', 'A little at a time. In one study, over 1 in 3 weren’t sleeping 6 hours at 6 months.',
      `<div class="viz"><p class="vh">${F('{P} longest stretch of sleep')}</p>${STRETCH.map(([a, b, w]) => `<div class="sbar"><b>${F(a)}</b><div class="bar"><i class="sl" style="flex:none;width:${w}%">${F(b)}</i></div></div>`).join('')}</div>`)
    + sec('Six hours is sleeping through?!', 'It can! A baby’s idea of a full night is a little different from yours.',
      `<div class="sixh"><div class="ends"><span>10 pm</span><span>4 am</span></div><div class="bar"><i class="sl" style="flex:1">${F('6 hours straight')}</i></div></div>` + after('A full stretch for {o}. An early morning for you.'))
    + sec('Can you let {o} sleep that long?', 'Yes, once {p} pediatrician says so. {S’ll} wake you when {s’s} hungry.', wide(SP + 'night.jpg', '50% 25%'), [['When can I stop waking {o} for feeds?', 'Feeding:mock:v3:wake']])
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: '{P} longest stretch might be your best one, too.', p: 'If {s} {sleep|sleeps} longest early on, go to bed soon after.' }));

  const routine = () => page('routine',
    (months() >= 6 ? hero('Bedtime', 'Pajamas, milk, book, bed. Again.', 'Boring for you. But {s’s} starting to know what comes next, and that helps {o} settle.',
      `<div class="photo"><img src="${S}bt-reach.jpg" alt="" style="object-position:50% 30%"></div>`)
      + sec('One new step, once {s} {have|has} teeth.', 'Brush after the last milk, so it doesn’t sit on {p} teeth.', steps([['bottle', 'Milk', 'Last one'], ['brush', 'Brush', 'A tiny smear'], ['book', 'Book', '{P} pick'], ['crib', 'Bed', 'Same goodnight']]) + after('And take turns, so it isn’t always you.'))
    : hero('Bedtime', months() >= 4 ? 'Pajamas, milk, book, bed. Again.' : 'It’s feeling like bedtime.', months() >= 4 ? 'Boring for you. For {o}, knowing what comes next makes it easier to settle.' : months() >= 4 ? 'A few familiar steps say bedtime. Take turns, so it isn’t always you.' : 'A few familiar steps tell {o} this isn’t another nap. Skip any you like.',
      `<div class="viz"><p class="vh">${F('A little bedtime routine · 15–20 min')}</p>${tiles([[SP + 'pajamas.jpg', 'Pajamas', 'A bath is optional', '50% 45%', 1], [SP + 'feed.jpg', 'A calm feed', 'Lights nice and low', '50% 40%', 2], [SP + 'book.jpg', 'A book or song', 'Something familiar', '50% 40%', 3], [S + 'sl-bed-crib.jpg', 'Into bed', 'On {p} back', '50% 40%', 4]])}</div>`))
    + (months() >= 4 ? sec('But what time is bedtime?', 'Around 7–8 pm works for many babies now. Running later? Shift it slowly.',
      `<div class="findit"><div><small>${F('Now')}</small><b>8:30</b></div><span>›</span><div><small>${F('A week later')}</small><b>8:00</b></div><span>›</span><div class="on"><small>${F('Then')}</small><b>7:30</b></div></div>` + after('Go 15 minutes earlier every few nights. These times are just an example.'))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'Overtired isn’t sleepier.', p: 'That 7 pm burst of energy can mean {s’s} overtired.', flinks: [['Bedtime battles', 'Sleep:d:bedtime']] })
      : sec('But what time is bedtime?', 'It might still be 9 or 10 pm. For now, the order matters more than the clock.',
      pair([['moon', '9–10 pm', 'Right now'], ['sun', '7–8 pm', 'Often later on']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'music', h: 'Lovely routine. Still crying?', p: 'It’s the time of day, not your routine.', flinks: [['Getting through fussy evenings', 'Sleep:d:fussy:young']] })));

  const swDone = () => { try { return window.answers && answers.swaddleStopped === 'Yes'; } catch (e) { return false; } };
  window.slsSack = () => { if (typeof setAnswer === 'function') setAnswer('swaddleStopped', 'Yes'); const b = document.querySelector('#main .sls .complete'); if (b) { b.classList.add('done'); b.textContent = F('{S’s} in a sleep sack ✓'); b.removeAttribute('onclick'); } };
  const swaddleoff = () => page('swaddleoff',
    hero('Swaddling', 'Is {s} trying to roll?', 'Time to stop swaddling, even before {p} first full roll. It can be as early as 2 months.',
      `<div class="viz" data-sw="roll"><p class="vh">${F('What trying to roll looks like.')}</p>${seg('roll', [['side', 'Onto {p} side'], ['flip', 'Trying to flip']], 'side')}<div data-out="roll">${rollViz('side')}</div></div>`)
    + sec('Then, swap in a sleep sack.', '', `<div class="tiles outfit arrowed"><div class="t"><img src="${S}nb-swaddle.jpg" alt="" style="object-position:50% 40%"><b>${F('The swaddle')}</b><small>${F('Arms in, hips loose')}</small></div><span class="plus">→</span><div class="t"><img src="${SP}swaddle-after.jpg" alt="" style="object-position:50% 50%"><b>${F('A sleep sack')}</b><small>${F('Unweighted, arms free')}</small></div></div>`,
      [['Making the switch, step by step', 'Safety:d:step:swaddle']])
    + sec('But {s} {love|loves} {p} swaddle!', 'Give it a few nights, and keep everything else the same.', icons([['music', 'Same song', 'In the same order'], ['sound', 'Same noise', 'If you use it'], ['sack', 'Two sacks', 'One’s in the wash']]))
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Next thing you know, {s’s} on {p} tummy.', p: 'What happens when {s} {start|starts} rolling in {p} sleep?', flinks: [['Keeping {o} safe as {s} {grow|grows}', 'Sleep:d:safegrow']] })
    + (swDone() ? `<button class="complete done">${F('{S’s} in a sleep sack ✓')}</button>` : `<button class="complete" onclick="slsSack()">${F('{S’s} in a sleep sack now')}</button>`));

  /* ---------- Sleep regression and night waking (Dec 21): one home for d:regress, d:nightwake and e:1 ----------
     Was three older pages saying the same thing. Sources: sleep cycles mature around 3–4 months, so babies surface more
     between cycles for a few weeks (Cleveland Clinic, "4-month sleep regression"); pause a minute or two before going in,
     keep night visits dark and brief (AAP HealthyChildren, "Getting your baby to sleep"); night waking often returns with
     new skills, separation anxiety around 8–10 months, teething or illness (AAP HealthyChildren); babies can grunt, whimper
     or cry briefly between cycles without fully waking (AAP HealthyChildren). Night-feed questions live on d:nightfeeds. */
  const wakeLane = n => { const l = []; for (let i = 0; i < n; i++) { if (i) l.push(['up', 0.32, '']); l.push(['sl', 1, '']); } return l; };
  const regress = four => { const later = months() >= 6 && four !== true; return page('regress',
    (later ? hero('Night waking', 'Up at night again?', 'Something new is usually behind it. It often gets easier over the next few weeks.',
      `<div class="viz">${tiles([[SP + 'standing.jpg', 'New skills', 'Like standing', '50% 25%'], [SP + 'pickup.jpg', 'Separation anxiety', 'Missing you', '50% 35%'], [S + 'sl-night.jpg', 'Discomfort', 'Teeth or a cold', '50% 40%']], true)}</div>`)
    : hero('The 4-month sleep regression', 'Up every two hours again?', 'Between sleep cycles, {s} may stir or wake. The rough patch often eases in a few weeks.',
      `<div class="viz"><p class="vh">${F('Wake-ups in one night · example')}</p>${K().lanes([['Before', wakeLane(2)], ['Now', wakeLane(6)]])}<div class="lanekey"><span><i class="sl"></i>${F('Asleep')}</span><span><i class="up"></i>${F('Awake')}</span></div></div>`))
    + sec('Wait. {S} can cry in {p} sleep?', 'Yep! A short cry between sleep cycles doesn’t always mean {s’s} awake.',
      pair([['moon', 'Cry fades', '{S} may still be asleep.'], ['face', 'Cry builds', '{S} probably {need|needs} you.']]))
    + sec('So, do you go straight in?', 'Not if {s’s} settling. Give {o} a moment first.', rows([
      ['sound', 'Pause and listen', 'A minute or two, if {s’s} safe.'],
      ['moon', 'Keep it dark and boring', 'Low light, few words.'],
      ['bottle', 'Feed or comfort as needed', 'The way you always do.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'No need to sleep train yet.', p: 'Keep doing what works. This passes.' })
    + (later ? sec('What if {s’s} standing? Or missing you?', 'Those two have their own little tricks.', rows([['arms', 'Practicing new moves', 'Help {o} learn to get back down.', 'Sleep:d:moves'], ['heart', 'Crying when you leave', 'A short goodnight, the same way every time.', 'Sleep:d:goodbye']])) : sec('And if it comes back later?', 'These can interrupt sleep again. Keep {p} routine familiar, and offer extra comfort.', tiles([
      [SP + 'standing.jpg', 'New skills', 'Like standing', '50% 25%'],
      [SP + 'pickup.jpg', 'Separation anxiety', 'Missing you', '50% 35%'],
      [S + 'sl-night.jpg', 'Discomfort', 'Teeth or a cold', '50% 40%']], true)))
    + `<section class="card"><h2>${F('And what about your sleep?')}</h2><div class="corner">${K().A.cloud()}</div><p>${F('Sleeping longest early on? Go to bed when {s} {do|does}.')}</p>${K().link(['Ways to get more sleep yourself', 'Sleep:d:yoursleep'])}</section>`
    + `<p class="foot">${F('Ages are typical. Every baby moves at {p} own pace.')}</p>`); };

  /* ---------- Naps off plan (Dec 21): one home for d:shortnap, d:napwake, d:naphelp:skip, :late and :fight ----------
     Sources: short naps (30–45 min) are common before 5–6 months; move the next sleep earlier; an earlier bedtime after a
     short or skipped nap; wake gently from a late nap that would push bedtime too late; a fair try, then a break, when a
     baby won't nap; overtired and under-tired look alike (AAP HealthyChildren; Cleveland Clinic). Awake times match the
     stage pages' glance tiles. A nap in a car seat or swing: move to a flat, safe space (AAP safe sleep). */
  // Built from Yarden's Dec 21 mock (ahead-naps-three-stage), then her review: one guided question with
  // situations that differ by stage. Three naps: main naps vs the catnap (a short bridge to bedtime).
  // Two naps: two real naps, and the second one shouldn't push bedtime too late.
  const NAPQ = {
    // Yarden's copy, Dec 21 (as sent).
    3: [
      ['short', 'A nap was too short', [
        ['main', 'First or second nap', ['Awake already?', 'Short naps are common now. Give {o} a few minutes to resettle.', 'Up for good?', 'Watch for tiredness about 2 hours after {s} {wake|wakes} up.']],
        ['cat', 'Catnap', ['Just a little catnap?', 'Perfectly fine. That last nap is only there to help {o} make it to bedtime.', 'Next up: bedtime', 'Keep bedtime around its usual time, or a little earlier if {s’s} tired.']]]],
      ['long', 'A nap ran too long', [
        ['main', 'First or second nap', ['Still snoozing?', 'A longer nap is fine, but it can leave less room for the naps that follow.', 'Should you wake {o}?', 'Close to 2 hours asleep? Gently wake {o}, so the rest of the day still fits.']],
        ['cat', 'Catnap', ['That catnap turned into a proper nap!', 'A longer last nap can leave {o} wide awake at bedtime.', 'Should you wake {o}?', 'Keep the catnap short enough to leave roughly 2–3 hours awake before bed.']]], 'cat'],
      ['none', '{S} wouldn’t nap', [
        ['main', 'First or second nap', ['How long do you keep trying?', 'About 20–30 minutes. Stop sooner if {s’s} really upset.', 'So, what then?', 'Play quietly for half an hour, then try again. Still no? Offer the next nap earlier.']],
        ['cat', 'Catnap', ['How long do you keep trying?', 'About 20 minutes. This nap’s often the trickiest, and even a short one helps.', 'Still not happening?', 'A stroller walk can help {o} drift off. Or skip it and move bedtime earlier.']]]],
      ['late', 'Bedtime keeps getting later', ['Is that catnap stealing bedtime?', 'If it ends too late, {s} might not be sleepy when bedtime rolls around.', 'Try this', 'Offer the catnap earlier or keep it shorter. Refusing it most days? {S} may be ready for two naps.']]],
    2: [
      ['short', 'A nap was too short', [
        ['am', 'Morning', ['Awake already?', 'Give {o} a few minutes. {S} might surprise you and fall back asleep.', 'Up for good?', 'Offer {p} afternoon nap a little earlier, once {s} {start|starts} looking tired.']],
        ['pm', 'Afternoon', ['That was a quick one!', 'A short afternoon nap can make the stretch to bedtime feel extra long.', 'What about bedtime?', 'Move bedtime 15–30 minutes earlier if {s’s} tired. No need for a third nap.']]]],
      ['long', 'A nap ran too long', [
        ['am', 'Morning', ['Still snoozing?', 'A long morning nap is lovely, as long as there’s room for another nap later.', 'Should you wake {o}?', 'Close to 2 hours asleep? Gently wake {o}, so {p} afternoon nap still fits.']],
        ['pm', 'Afternoon', ['Still asleep late in the day?', '{S} might not be ready for bed at {p} usual time.', 'Should you wake {o}?', 'Gently wake {o} if it’s getting too close to bedtime.']]], 'pm'],
      ['none', '{S} wouldn’t nap', [
        ['am', 'Morning', ['How long do you keep trying?', 'About 20–30 minutes. Stop sooner if {s’s} really upset.', 'So, what then?', 'Play quietly for half an hour, then try again. The rest of the day can shift with {o}.']],
        ['pm', 'Afternoon', ['How long do you keep trying?', 'About 20–30 minutes. Plenty of time before bed? Take a break and try again.', 'Getting close to bedtime?', 'Skip the battle. Move bedtime earlier, by 30 minutes or more if {s’s} very tired.']]]],
      ['late', 'Bedtime keeps getting later', ['Bedtime becoming a moving target?', 'Check when {p} afternoon nap ends. {S} may not have enough time to get sleepy again.', 'Try this', 'End {p} afternoon nap earlier. Still wide awake? Bedtime may be too early.']]] };
  // Dec 28 (Yarden): how long to try before giving up. No AAP number exists; sleep consultants range from 15–20 minutes to 30–60 by age (Huckleberry),
  // so this is a middle rule of thumb, worded as "about".
  // The day as planned, then today: what one nap does to the rest of the day. Times in hours; the last number is bedtime.
  const dayStrip = (label, naps, bed) => { const x = h => ((h - 6.5) / 14.5 * 100).toFixed(1);
    return `<div class="nr"><b>${F(label)}</b><div class="tr"><u style="width:${x(7)}%"></u>${naps.map(([a, b]) => `<i style="left:${x(a)}%;width:${(x(b) - x(a)).toFixed(1)}%"></i>`).join('')}<s style="left:${x(bed)}%"></s></div></div>`; };
  const strips = (n, today) => { const plan = n === 3 ? [[[9, 10.5], [12.75, 14.25], [16.5, 17]], 19.5] : [[[9.25, 10.75], [13.75, 15.25]], 19.25];
    return `<div class="viz naprows two"><p class="vh">${F('How the day can shift · example')}</p>${dayStrip('The plan', ...plan)}${dayStrip('Today', ...today)}<div class="lanekey"><span><i class="up"></i>${F('Awake')}</span><span><i class="sl"></i>${F('Nap')}</span><span><i class="nt"></i>${F('Night')}</span></div></div>`; };
  const NAPOPEN = {
    3: { 'd:shortnap': ['Most short naps are fine.', '{S} may just be ready for the next one a little sooner.', [[[9, 9.6], [11.7, 13.2], [15.4, 16]], 18.6]],
      'd:napwake': ['Do you dare wake {o}?', 'It depends which nap it is. A long catnap can push bedtime late.', [[[9, 10.5], [12.75, 14.25], [16.5, 18]], 20.5]],
      'd:naphelp:skip': ['No catnap today?', 'It was only there to get {o} to bedtime. So bring bedtime a little closer.', [[[9, 10.5], [12.75, 14.25]], 18.6]],
      'd:naphelp:fight': ['Well, {s’s} not having it.', 'Take the pressure off. Try again a little later, and the rest of the day follows.', [[[10, 11.2], [13.5, 15], [17, 17.4]], 19.5]] },
    2: { 'd:shortnap': ['That’s it? That was the nap?', 'The next nap, or bedtime, may need to come a little sooner.', [[[9.25, 9.8], [12.6, 14.1]], 18.4]],
      'd:naphelp:skip': ['That’s a long way to bedtime.', 'When the second nap doesn’t happen, bedtime might need to come a little earlier.', [[[9.25, 10.75]], 18.3]] } };
  NAPOPEN[3]['d:naphelp:late'] = NAPOPEN[3]['d:napwake'];
  let napI = null, napSub = null;
  let napForce = 0; // set by ':two' and ':three' links, so a stage page opens its own version even when you're looking ahead
  const napCount = () => napForce || (stage() >= 4 ? 2 : 3);
  // Dec 25 (Yarden: two toggles stacked up read as one muddle): which nap comes first, then what happened, then the answer.
  // Bedtime drifting later doesn't depend on the nap you pick, so it's a card of its own.
  const napOpts = () => NAPQ[napCount()].filter(o => o[0] !== 'late');
  const napOpt = () => napOpts().find(x => x[0] === napI);
  const napSubDefault = o => o[3] || o[2][0][0];
  const napFix = () => { if (!napOpt()) napI = napOpts()[0][0]; const o = napOpt(); if (!napSub || !o[2].some(x => x[0] === napSub)) napSub = napSubDefault(o); };
  const napAns = () => { const a = napOpt()[2].find(x => x[0] === napSub)[2];
    return `<div class="napbox"><h3>${F(a[0])}</h3><p>${F(a[1])}</p><hr><h3>${F(a[2])}</h3><p>${F(a[3])}</p></div>`; };
  // A nap bar, drawn the way the day strip above it is: barely filled, spilling past its usual slot, or empty.
  const NAPPIC = { short: ['Too short', '<rect x="13" y="8" width="13" height="12" rx="5" fill="#3d5a86"/>'], long: ['Too long', '<rect x="2" y="8" width="52" height="12" rx="5" fill="#3d5a86"/>'], none: ['Wouldn’t nap', ''] };
  const AWAKE = ['', '', '1¼–2½ hours', '2–3 hours', '2½–4 hours'];
  window.slsNap = (kind, k) => {
    const root = document.querySelector('#main .sls'); if (!root) return;
    // The page forgets its situation once drawn, so read it back from the button that's lit up.
    const lit = root.querySelector('[data-sw="napi"] [aria-pressed="true"]'); if (lit) napI = lit.dataset.k;
    const on = root.querySelector('[data-sw="naps"] [aria-pressed="true"]'); if (on) napSub = on.dataset.k;
    if (kind === 's') napSub = k; else napI = k;
    root.querySelectorAll('[data-sw="naps"] [data-k]').forEach(x => { x.classList.toggle('active', x.dataset.k === napSub); x.setAttribute('aria-pressed', x.dataset.k === napSub); });
    root.querySelectorAll('[data-sw="napi"] [data-k]').forEach(x => { x.classList.toggle('active', x.dataset.k === napI); x.setAttribute('aria-pressed', x.dataset.k === napI); });
    const out = root.querySelector('[data-out="napans"]'); if (out) out.innerHTML = napAns();
  };
  /* Dec 31 (Sleep map): each nap card on Three naps and Two naps opens a short page about that nap only; the picker stays behind
     "When naps go off plan". Yarden's Dec 21 answers are kept in these pages.
     Sources: short naps are developmental in the first months, one sleep cycle (St. Joseph's paediatrics via Today's Parent; Cleveland Clinic);
     wake from a late nap to protect bedtime (Today's Parent, pediatricians); late daycare nap: ask to move or shorten it (Harvard Health). */
  const carNap = () => card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'That car nap counts, too.', p: 'It can shift {p} next nap. As soon as you can, move {o} to {p} crib, on {p} back.' });
  const napFoot = `<p class="foot">${'Sleep patterns vary. Times are examples, not targets.'}</p>`;
  const lastHour = () => sec('Now, about that last hour.', 'It can feel like the longest one of the day. A change of scene helps you both.', icons([['tub', 'Early bath', 'Splashing passes time'], ['sun', 'Fresh air', 'Even the porch'], ['book', 'Quiet books', 'Lights down low']]));
  const NAPPAGE = {
    3: {
      'd:shortnap': () => sec('Don’t rush in just yet.', 'If {s’s} calm, give {o} a few minutes. {S} might drift off again.', wide(S + 'sm-moment.jpg', '50% 55%'))
        + sec('Okay, {s’s} up for good.', 'Watch for tiredness about 2 hours after {s} {wake|wakes} up. That’s your next nap.', tiles([['assets/dev/reaching-6.jpg', 'Still going strong', 'Keep playing', '50% 40%'], [SP + 'older-yawn.jpg', 'Rubbing {p} eyes', 'Start winding down', '50% 20%']]))
        + sec('Every nap is a short one lately?', 'It’s really common at this age. A few things can help {o} nap longer.', rows([['moon', 'Make it darker', 'There’s less to look at when {s} {stir|stirs}.'], ['music', 'Do a tiny bedtime', 'Sleep sack, one song, into the crib.'], ['arms', 'Finish it on you', 'Cuddle {o} back to sleep, if you’re wide awake.']]))
        + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Was it only the catnap?', p: 'Then it did its job. It’s just there to help {o} make it to bedtime.' }),
      'd:napwake': () => sec('Here’s a good rule of thumb.', '', pair([['sun', 'First or second nap', 'Let {o} sleep, up to about 2 hours.'], ['moon', 'The catnap', 'Wake {o} 2–3 hours before bedtime.']]))
        + sec('Then, wake {o} slowly.', 'Nobody likes a loud alarm in the middle of a good nap.', steps([['sun', 'Let light in', 'Open the curtains'], ['sound', 'Say hello', 'Nice and soft'], ['arms', 'Cuddle', 'Till {s’s} ready']]))
        + sec('Oops. That catnap ran until 6.', 'It happens. Let bedtime slide a little later tonight, and wait until {s’s} sleepy again.', wide(S + 'tn-long.jpg', '50% 12%'))
        + sec('Bedtime creeping later every night?', 'That catnap may be the reason.', rows([['clock', 'Start it earlier, or cut it short', 'So {s} {have|has} time to get sleepy again.'], ['face', 'Refusing it most days?', '{S} may be ready for two naps.', 'Sleep:d:catnap']])) + sickLink(),
      'd:naphelp:skip': () => sec('Give it one last try.', 'About 20 minutes is plenty, and even a short one helps. A stroller walk can do it.', wide(S + 'nap-stroller.jpg', '50% 40%'))
        + sec('Still nothing? Let it go.', 'An early bedtime is sometimes better than chasing that third nap.', pair([['clock', 'Most nights', 'Bed around 7:30'], ['moon', 'Tonight', 'As early as 6:30']]))
        + lastHour()
        + `<section class="card"><h2>${F('{S’s} skipping it most days?')}</h2><p>${F('That catnap may be on its way out. Two naps could be next.')}</p>${K().link(['How to drop the catnap', 'Sleep:d:catnap'])}</section>`,
      'd:naphelp:fight': () => sec('Look at {o}, not the clock.', '{S} may not be tired yet, or {s} may be overtired.', tiles([[S + 'tn-happy.jpg', 'Happy and chatty', 'Give {o} more time to play', '50% 30%'], [S + 'tn-tired.jpg', 'Rubbing {p} eyes', 'Try winding down now', '50% 30%']]))
        + sec('Give it a fair try. Then stop.', 'Really upset? Stop sooner. A crib shouldn’t feel like a standoff.', steps([['clock', 'Try', '20–30 minutes'], ['sun', 'Take a break', 'Play quietly, half an hour'], ['moon', 'Try again', 'Still no? That’s okay']]))
        + sec('Set the scene for round two.', '', rows([['moon', 'Dim the room', 'It helps {o} switch off from playing.'], ['bottle', 'Check the simple things', 'Hungry, wet or too warm?']]))
        + `<section class="card"><h2>${F('Skipped it completely?')}</h2><div class="corner">${K().A.heart()}</div><p>${F('Offer the next one earlier. Or hold {o} for this one. It still counts, as long as you’re wide awake.')}</p></section>` },
    2: {
      'd:shortnap': () => sec('Don’t rush in just yet.', 'Give {o} a few minutes. {S} might surprise you and fall back asleep.', wide(S + 'tw-short.jpg', '50% 25%'))
        + sec('Okay, {s’s} up for good.', 'What you do next depends on which nap it was.', pair([['sun', 'Morning nap', 'Offer the next one a little earlier.'], ['moon', 'Afternoon nap', 'Bedtime 15–30 minutes earlier. No third nap needed.']]))
        + sec('Keeps happening?', 'With only two naps, each one matters more. Start here.', rows([['clock', 'Check how long {s} {were|was} awake', 'Aim for 2½–4 hours before a nap.'], ['moon', 'Make it darker', '{S’s} nosy now. Give {o} less to look at.'], ['music', 'Do a tiny bedtime', 'Sleep sack, one song, into the crib.']]))
        + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'One short nap won’t ruin the night.', p: 'You don’t need to make up every missed minute.' }),
      'd:naphelp:skip': () => sec('Check the clock before you try again.', '{S’ll} need time to get sleepy before bed. Keep each try to about 20–30 minutes.', pair([['sun', '3+ hours to bed', 'Take a break, then try again.'], ['moon', 'Less than that', 'Skip the battle. Go for an early bedtime.']]))
        + sec('So, an early night it is.', 'Move bedtime up by 30 minutes, or more if {s’s} very tired.', wide(S + 'tw-missed.jpg', '50% 30%'))
        + lastHour()
        + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'Whole day gone sideways?', p: 'Protect the evening. You don’t need to make up every missed minute.' }) } };
  const naps = () => { const n = napCount(), opts = napOpts(); napFix();
    let top; const open = NAPOPEN[n][cameFrom];
    const one = NAPPAGE[n][cameFrom === 'd:naphelp:late' ? 'd:napwake' : cameFrom];
    if (open && one) { napI = null; napSub = null; return page('naps', hero('Naps off plan', open[0], open[1], strips(n, open[2])) + one() + `<section class="card slim">${K().link(['Something else going on with naps?', `Sleep:d:naps:${n === 2 ? 'two' : 'three'}`])}</section>` + napFoot); }
    if (n === 3) {
      const bars = [['Nap 1', 'Main nap', 1], ['Nap 2', 'Main nap', 0.82], ['Nap 3', 'Catnap', 0.36]];
      top = hero('Naps off plan', 'So much for the plan.', 'Two naps do most of the work. The catnap just gets {o} to bedtime.',
        `<div class="viz napbars"><div class="bars">${bars.map(([t, s2, h]) => `<div class="b"><i style="height:${Math.round(h * 62)}px" class="${h < 0.5 ? 'cat' : ''}"></i><b>${t}</b><small>${s2}</small></div>`).join('')}</div><p class="vnote">${F('One possible three-nap day, not target lengths.')}</p></div>`);
    } else {
      top = hero('Naps off plan', 'So much for the plan.', 'Save the afternoon nap if you can. Then leave enough awake time before bed.',
        `<div class="viz napday"><div class="line"><span class="nap">Nap 1</span><span class="gap"></span><span class="nap">Nap 2</span><span class="wake"><em>Awake</em></span><span class="bed">${K().nomarks(K().A.moon())}</span></div><div class="ticks"><span>Morning</span><span>Afternoon</span><span>Bed</span></div><p class="vnote">${F('One possible two-nap day. Awake times vary.')}</p></div>`);
    }
    const pick = `<h3 class="napq">${F('Which nap was it?')}</h3><div class="napseg" role="group" aria-label="Which nap" data-sw="naps">${opts[0][2].map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === napSub}" class="${k === napSub ? 'active' : ''}" onclick="slsNap('s','${k}')">${F(t)}</button>`).join('')}</div>`
      + `<h3 class="napq">${F('And how did it go?')}</h3><div class="napi" role="group" aria-label="What happened" data-sw="napi">${opts.map(([k]) => `<button type="button" data-k="${k}" aria-pressed="${k === napI}" class="${k === napI ? 'active' : ''}" onclick="slsNap('i','${k}')"><svg viewBox="0 0 56 28" aria-hidden="true"><rect x="13" y="5" width="30" height="18" rx="7" fill="#fff" stroke="#8ea6cd" stroke-width="1.6"/>${NAPPIC[k][1]}</svg>${F(NAPPIC[k][0])}</button>`).join('')}</div>`
      + `<div data-out="napans" aria-live="polite">${napAns()}</div>`;
    const drift = n === 3 ? sec('Bedtime keeps getting later?', 'If the catnap ends too late, {s} might not be sleepy when bedtime rolls around.', rows([['clock', 'Move the catnap', 'Offer it earlier, or shorten it.'], ['face', 'Refusing it most days?', '{S} may be ready for two naps.', 'Sleep:d:catnap']]))
      : sec('A late nap can push bedtime back.', '{S} may not have time to get sleepy again.', rows([['clock', 'Napping late in the day?', 'End {p} afternoon nap earlier.'], ['face', 'Still wide awake?', 'Bedtime may be too early.']]));
    const html = page('naps', top
    + `<section class="card"><h2>${F('Start with the nap that went wrong.')}</h2>${pick}</section>`
    + drift
    + sec('Naps at daycare are their own thing.', 'It’s brighter, louder and on the daycare’s schedule, so {s} may nap less there.', rows([['moon', 'Hardly slept today?', 'Bring bedtime a little earlier.'], ['clock', 'Napping too late there?', 'Ask if that nap can start earlier or be shorter.'], ['book', 'At pickup', 'Ask when {p} last nap ended. It tells you when {s’ll} be sleepy.']]))
    + carNap() + napFoot);
    napI = null; napSub = null; return html; };

  /* ---------- Bedtime trouble (Dec 21): one home for d:hiccup:bedtime, :soon, :split, :early, d:props, d:settle4, d:goodbye ----------
     Sources: overtired and under-tired babies both resist sleep; adjust bedtime 15–30 minutes and change one thing at a
     time; early waking before 6 am is treated as night, with blackout curtains and an earlier bedtime for overtiredness;
     long or late daytime sleep can cause long night wakings (AAP HealthyChildren "Getting your baby to sleep"; Cleveland
     Clinic). Separation protest at bedtime often starts around 8–10 months (AAP HealthyChildren "Separation anxiety").
     Never fall asleep with a baby on a sofa or armchair (AAP safe sleep). Awake times match the stage pages. */
  // Dec 23: each choice gives two situations you can tell apart, and what to do about each.
  const BT = [
    ['fight', 'Fighting bedtime', ['Happy and ready to play?', 'Not sleepy yet. Try bedtime 15 minutes later.', 'Rubbing {p} eyes, and upset?', 'Overtired. Start the routine 15–30 minutes earlier.']],
    ['soon', 'Up soon after bed', ['Long day, or a short nap?', '{S} may be overtired. Try bedtime 15–30 minutes earlier.', 'Fell asleep on you?', '{S} may want you back to settle again. Try putting {o} down sleepy.']],
    ['split', 'Up for an hour at night', ['Awake, but not crying?', 'Leave {o} be, in the dark. {S} may drift off again.', 'Happening most nights?', '{S} may be napping more than {s} {need|needs}. Trim the last nap.']],
    ['early', 'Up before 6', ['Awake, but not crying?', 'Leave {o} be. {S} may drift back off.', 'Crying for you?', 'Comfort {o}, lights low, or stick with cry it out if that’s your plan.']]];
  let btI = null, btGo = null;
  const btAns = () => { const a = BT.find(x => x[0] === btI)[2];
    if (btI === 'fight') return tiles([[S + 'tn-happy.jpg', 'Wide awake?', 'Try bedtime 15 minutes later.', '50% 30%'], [S + 'tn-tired.jpg', 'Rubbing {p} eyes?', 'Start the routine 15–30 minutes earlier.', '50% 30%']]);
    return `<div class="napbox"><h3>${F(a[0])}</h3><p>${F(a[1])}</p><hr><h3>${F(a[2])}</h3><p>${F(a[3])}</p></div>${btI === 'early' ? K().link(['Up before 6? What to do', 'Sleep:d:hiccup:early']) : btI === 'soon' ? K().link(['Putting {o} down sleepy', 'Sleep:d:arms']) : ''}`; };
  window.slsBt = k => {
    const root = document.querySelector('#main .sls'); if (!root) return;
    btI = k;
    root.querySelectorAll('[data-sw="bti"] [data-k]').forEach(x => { x.classList.toggle('active', x.dataset.k === k); x.setAttribute('aria-pressed', x.dataset.k === k); });
    const out = root.querySelector('[data-out="btans"]'); if (out) out.innerHTML = btAns();
  };
  const bedtime = () => { const st = Math.min(Math.max(stage(), 2), 4), aw = AWAKE[st];
    if (!btI) btI = 'fight';
    const chart = `<div class="bt3">${[['Not sleepy', 'Too short'], ['Ready', aw], ['Overtired', 'Too long']].map(([t, o]) => `<div><i></i><b>${t}</b><small>${F(o)}</small></div>`).join('')}</div>`;
    const pick = `<div class="napi" role="group" data-sw="bti">${BT.map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === btI}" class="${k === btI ? 'active' : ''}" onclick="slsBt('${k}')">${F(t)}</button>`).join('')}</div><div data-out="btans">${btAns()}</div>`;
    const html = page('bedtime',
      hero('Bedtime trouble', cameFrom === 'd:hiccup:split' ? 'Wide awake at 2 am?' : cameFrom === 'd:hiccup:soon' ? 'Up again already?' : 'Too tired, or not tired yet?', 'It’s often timing. The stretch awake before bed can be too short or too long.', chart)
      + `<section class="card"><h2>${F('So, what’s happening?')}</h2>${pick}</section>`
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'clock', h: 'One change at a time.', p: 'Give each change a few nights before trying another.' })
      + sickLink()
      + `<p class="foot">${F('Sleep patterns vary. Times are examples, not targets.')}</p>`);
    const go = btGo; btI = null; btGo = null;
    if (go) setTimeout(() => { const el = document.getElementById(go); if (el) el.scrollIntoView({ block: 'start' }); }, 60);
    return html; };

  /* ---------- Up before 6 (Dec 22) ----------
     Follows Taking Cara Babies, at Yarden's request: from 4 to 6 babies are in their lightest sleep, so small things wake
     them; before 6 is still night (dark, quiet, brief); once it's 6, the day can start; don't rush the first nap; then find
     what's waking them (light, bedtime, day sleep, needing help to fall asleep), one change for a week.
     Waiting a few minutes because babies often resettle: AAP HealthyChildren. Early nap = end of the night: Boston Children's. */
  const early = () => page('early',
    hero('Up early', 'Is it morning yet?', 'Not quite. Before 6, it helps to treat it like the middle of the night.',
      `<div class="viz">${tiles([[SP + 'nightwake.jpg', '5 am', 'Keep it dark and quiet', '50% 25%'], [S + 'tw-early.jpg', '6 am', 'Say good morning!', '50% 25%']])}</div>`)
    + (stage() >= 2 ? `<section class="card"><h2>${F('Do you have to go in?')}</h2><div class="corner">${K().A.moon()}</div><p>${F('Not if {s’s} babbling or fussing. {S} might doze off again.')}</p></section>` : sec('Do you have to go in?', 'It depends on what you hear.', pair([['moon', 'Babbling or fussing', 'Not yet. {S} might doze off again.'], ['face', 'Crying for you', 'Go in, lights low. Feed {o} if {s’s} hungry, then back to bed.']])))
    // Yarden, Dec 22: cry it out is an equal option here, not only comforting. Sleep training starts at 4 months, so younger babies see comfort only.
    + (stage() >= 2 ? sec('And if {s’s} crying for you?', 'Both are okay. What works at bedtime can work here, too.', rows([
      ['heart', 'Comfort {o}', 'Go in, lights low. Feed {o} if {s’s} hungry.'], ['moon', 'Cry it out, if that’s your plan', 'Still go in for a feed, or if {s} {seem|seems} sick.']]), [['How cry it out works', 'Sleep:d:method:3']])
      : '')
    + `<section class="card"><h2>${F('So close. Why wake now?')}</h2><div class="corner">${K().A.sun()}</div><p>${F('Sleep gets lighter now. One garbage truck can do it.')}</p></section>`
    + sec('How do you get that last hour back?', 'Early works for you? There’s nothing to fix. If not, pick what fits and try it for a week.', rows([
      ['sun', 'Can you see your hand at 5 am?', 'It’s too bright. Try blackout curtains.'],
      ['moon', 'Cranky by bedtime?', 'Overtired babies wake early. Try an earlier bedtime.'],
      ['clock', 'Long naps, and happy at 5?', '{S} may be napping more than {s} {need|needs}. Trim the last one.']]), [['Getting bedtime right', 'Sleep:d:bedtime']])
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'clock', h: 'Tempted by a 7 am nap?', p: 'It can lock in the early start. Nudge it later if {s} can wait.' })
    + sickLink()
    + `<p class="foot">${F('Every baby moves at {p} own pace.')}</p>`);

  /* ---------- Night noises and wakings (Dec 21): replaces the older d:wakes ----------
     Sources: babies are noisy sleepers and spend much of their sleep in active sleep, with grunts, twitches and brief
     cries; pause a minute or two before going in; keep night care dim and brief; a sweaty neck means too warm
     (AAP HealthyChildren "Sleep basics", "Getting your baby to sleep"; AAP safe sleep on overheating). */
  // Noisy sleeper: what's that noise, and is it okay? Grunting with every breath, flaring nostrils or ribs pulling in are signs
  // of trouble breathing (Nationwide Children's; University of Utah Health). Never wait on those.
  const wakes = () => { const young = stage() < 2;
    return page('wakes',
    hero('Night noises', 'Grunting and squeaking?', young ? 'A bassinet can sound like a farmyard. {S} may still be fast asleep.' : '{S} may still be asleep. Babies are noisy sleepers, especially in light sleep.',
      `<div class="viz">${tiles([[SP + 'night.jpg', 'Still asleep', 'Eyes closed, noises come and go', '50% 35%'], [S + 'sl-needs.jpg', 'Awake', 'Eyes open, crying builds', '50% 30%']])}</div>`)
    + sec('Is that grunt okay?', 'Look at how {s’s} breathing.', pair([['moon', 'Usually fine', 'It comes and goes. {S’s} relaxed.'], ['face', 'Call 911', 'Every breath, or {p} ribs pull in.']]))
    + sec('So, do you go in?', 'Breathing easily? Then not right away. A minute or two can be enough.', rows([
      ['sound', 'Pause and listen', 'For a stir or a fuss, not a hungry cry.'],
      ['moon', 'Then help if needed', 'Feed, change or settle, in low light.'],
      ['sack', 'Check {s’s} not too warm', 'A sweaty neck means too warm.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'Night waking is normal.', p: young ? 'In the first weeks, often every 2–3 hours to feed.' : 'Longer stretches come, but not in a straight line.', flinks: [['When will {s} sleep through the night?', 'Sleep:d:stretch:young']] })
    + `<section class="card"><h2>${F('Hungry, or just stirring?')}</h2><div class="corner">${K().A.bottle()}</div><p>${F(young ? 'Settles quickly? Let {o} sleep. Still fussing? Feed {o}.' : 'Many babies under 6 months still need a feed or two at night.')}</p>${young ? '' : K().link(['More on night feeds', 'Sleep:d:nightfeeds'])}</section>`
    + help(young ? [feverAt(), 'Too sleepy to feed', 'Fewer wet diapers'] : [feverAt(), 'Pain', 'Feeding poorly'])); };

  // Give him a moment (4 months on): how sleep cycles join up, and when a cry means come. Sources: babies stir and may cry
  // briefly between cycles, and often resettle if given a few minutes (AAP HealthyChildren).
  const cycles = () => `<svg class="cryc" viewBox="0 0 300 118" role="img" aria-label="${esc(F('Sleep goes from light to deep and back again. Between cycles, {s} may stir.'))}"><path d="M14 30C40 30 44 82 74 82s34-52 60-52 34 52 62 52 34-52 60-52 26 34 32 44" fill="none" stroke="#3d5a86" stroke-width="3" stroke-linecap="round"/><circle cx="134" cy="30" r="7" fill="#f7e3c9" stroke="#3d5a86" stroke-width="2.6"/><circle cx="256" cy="30" r="7" fill="#f7e3c9" stroke="#3d5a86" stroke-width="2.6"/><g font-family="Figtree,sans-serif" font-size="13" text-anchor="middle" fill="#4a5360"><text x="134" y="14" font-weight="700" fill="#191c20">A little stir</text><text x="256" y="14" font-weight="700" fill="#191c20">Another</text><text x="74" y="106">Deeper sleep</text><text x="196" y="106">Deeper sleep</text></g></svg>`;
  const pause = () => page('pause',
    hero('Give {o} a moment', 'Can it wait a minute?', 'Often, yes. {S} may cry between sleep cycles without fully waking.', `<div class="viz"><p class="vh">${F('One sleep cycle joins the next.')}</p>${cycles()}</div>`)
    + sec('What are you waiting for?', 'To hear which way it goes.', `<div class="crytr">${[['M4 18c4-14 8-14 11 0 3 12 7 12 10 0 3-9 6-9 9 0 3 6 6 6 9 0h45', 'It fades', '{S’s} drifting into the next cycle. Stay put.'], ['M4 20h8c3-13 6-13 9 0h16c3-13 6-13 9 0h16c3-13 6-13 9 0h15', 'It comes and goes', 'Give it another minute or two.'], ['M4 22c3-5 5-5 8 0 3 5 5 4 8-2 3-8 6-7 9 1 3 8 6 7 9-4 3-11 7-10 10 2 3 11 7 10 10-6 3-15 7-14 10-2 3 14 7 12 10-6', 'It builds', '{S} {need|needs} you. Go in, lights low.']].map(([w, t, s]) => `<div><svg viewBox="0 0 92 36" aria-hidden="true"><path d="${w}" fill="none" stroke="#3d5a86" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>${F(t)}</b><small>${F(s)}</small></span></div>`).join('')}</div>`)
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'arms', h: 'Rushing in can wake {o} up.', p: 'Lift {o} mid-stir, and now you’re both awake.' })
    + `<section class="card"><h2>${F('Don’t wait if {s’s} hungry.')}</h2><div class="corner">${K().A.bottle()}</div><p>${F('Due a feed, or rooting? Go ahead and feed {o}.')}</p>${K().link(['More on night feeds', 'Sleep:d:nightfeeds'])}</section>`
    + help([feverAt(), 'Pain', 'Feeding poorly']));

  /* ---------- Night feeds (Dec 21): replaces the older d:nightfeeds ----------
     Sources: many babies still feed at night through 6 months and beyond; check with the pediatrician before dropping
     night feeds; shift calories to the day gradually; no bottle in bed, which can cause tooth decay (AAP HealthyChildren
     "Getting your baby to sleep", "Baby bottle tooth decay"). */
  const nightfeeds = () => page('nightfeeds',
    hero('Night feeds', 'Should you feed {o}?', stage() >= 3 ? 'If {s’s} hungry, yes. At this age, some babies still need a night feed and some don’t.' : 'If {s’s} hungry, yes. Many babies still need a feed or two at night for months.',
      `<div class="viz">${tiles([[SP + 'nightfeed.jpg', 'Hungry?', 'Rooting, and crying that builds', '50% 40%'], [S + 'sl-close.jpg', 'Just stirring?', 'Grunts or cries that settle quickly', '40% 30%']])}</div>`)
    + sec('Could {s} be ready to drop one?', 'Here are the clues. The early-morning feed is often the last to go.', pair([['face', 'Still needs it', 'Wakes hungry and takes a proper feed.'], ['moon', 'Maybe ready', 'Settles without it, or barely drinks.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'This isn’t sleep training.', p: '{S} can fall asleep on {p} own and still need a night feed.' })
    + sec('So, how do you drop one?', 'Ask {p} pediatrician first. {S} should be growing well. Then go one at a time.', rows([
      ['clock', 'Shorten it every few nights', 'A few minutes less nursing, or an ounce less.'],
      ['sun', 'Offer more by day', 'So {s’s} less hungry at night.'],
      ['heart', 'Someone else goes in', 'Some babies settle more easily for a partner.']]), [['How much milk does {s} need?', 'Feeding:mock:v3:enough']])
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'bottle', h: 'Fell asleep during feeding?', p: 'Milk on {p} teeth all night can cause cavities. Feed a little earlier at bedtime, then brush.' })
    + `<p class="foot">${F('Every baby moves at {p} own pace.')}</p>`);

  /* ---------- Falling asleep in your arms (Dec 21): replaces d:props and d:settle4 ----------
     Sources: holding, rocking or feeding to sleep is fine if it works for the family; a gradual step-back (sometimes
     called the chair or camping-out method) is one gentle way to help a baby fall asleep in the crib; lay babies down on
     their back; never fall asleep with a baby on a sofa or armchair (AAP HealthyChildren; AAP safe sleep). */
  // The 4 months page links here twice, with two different questions: practicing at bedtime, and getting back to sleep at 2 am.
  // Dec 31 (Sleep map): d:props is only about 2 am. "Only falls asleep in your arms" (d:arms) opens the practice page.
  // Sources: hold and talk softly, dim light, change only a dirty or very wet diaper, back down drowsy but awake, repeat if needed (HSE Ireland);
  // your voice and touch are often enough (INSPQ); check fingers and toes for a hair (Cleveland Clinic).
  const arms = () => page('arms',
    hero('Back to sleep', 'Maybe {s} just {want|wants} you.', 'Been a while since {s} ate? Feed {o}. If not, try these one at a time, in this order.',
      `<div class="viz">${tiles([[SP + 'chair-1.jpg', 'Your voice', 'A quiet shush', '50% 40%', 1], [SP + 'goodbye.jpg', 'Your hand', 'On {p} tummy', '70% 40%', 2], [SP + 'pickup.jpg', 'Your arms', 'If crying builds', '60% 40%', 3]], true)}</div>`)
    + sec('Be the most boring person {s} {know|knows}.', 'If there’s nothing to stay up for, sleep starts to look pretty good.', icons([['moon', 'Lights low', 'Just enough to see'], ['sound', 'Few words', 'Same ones each time'], ['diaper', 'Skip the change', 'Unless it’s poop or very wet']]))
    + sec('Picked {o} up? Now, back down.', 'Lay {o} on {p} back while {s’s} calm but still a little awake.', wide(SP + 'down.jpg', '50% 35%'), [['Why a little awake helps', 'Sleep:d:settle4']])
    + sec('Up again five minutes later?', 'Try the same three things again. Still upset? One of these might be why.', rows([['bottle', 'Maybe {s’s} hungry after all', 'Even if {s} ate recently, it’s fine to offer a feed.'], ['hand', 'Maybe something hurts', 'Check fingers and toes for a wrapped hair. Tight? Call right away.'], ['heart', 'Maybe you need a minute', 'Trade off. On your own? Lay {o} in the crib and take a breather.']]))
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Getting sleepy yourself?', p: 'Put {o} in {p} crib. Never doze off together on a sofa or armchair.' })
    + sickLink()
    + `<p class="foot">${F('Every baby settles differently.')}</p>`);

  /* ---------- Practicing falling asleep (Dec 31 sample): d:settle4, "Ways to practice falling asleep" on 4 months ----------
     One job: how to try putting {o} down sleepy but awake, and what to do when it doesn't go well. The baby stays the subject.
     Sources: down drowsy but awake, and give {o} time before going in (AAP HealthyChildren, Getting Your Baby to Sleep); a hand on
     the tummy and talking without lifting, and weaning off feeding to sleep (Cleveland Clinic, self-soothing); move the feed earlier
     in the routine if {s} dozes off eating (Children's Wisconsin); wakes needing whatever put {o} to sleep (Nationwide Children's). */
  const practice = () => page('practice',
    hero('Falling asleep', '“Hey, where did you go?”', '{S} dozed off in your arms, then woke up somewhere else. You’d call out, too.',
      `<div class="viz">${tiles([[S + 'pr-arms.jpg', 'Last thing {s} knew', 'Your arms', '50% 40%'], [S + 'pr-crib.jpg', 'And now?', 'The crib', '50% 35%']])}</div>`)
    + sec('So let {o} see the crib first.', 'Lay {o} on {p} back while {s’s} sleepy, but awake enough to know where {s} {are|is}.', tiles([[S + 'tn-happy.jpg', 'Still chatty', 'Not quite yet', '50% 25%'], [S + 'sl-bed-crib.jpg', 'Heavy eyes', 'Now’s your chance', '50% 25%'], [S + 'sm-nap.jpg', 'Fast asleep', 'Lower {p} bottom first', '50% 25%']], true))
    + sec('Then, help a little less.', 'Stay on each step until {s} {settle|settles} easily. That can take a few nights.', tiles([[SP + 'goodbye.jpg', 'Hand on {p} tummy', 'And a quiet shush', '70% 40%'], [SP + 'chair-1.jpg', 'Just sit nearby', 'Shush if {s} {fuss|fusses}', '50% 40%']]), [['Want a night-by-night plan?', 'Sleep:settle']])
    + sec('{S} may have opinions about this.', 'It’s all new, so a little complaining is fair.', pair([['clock', 'Just fussing', 'Give {o} a minute. {S} may be settling.'], ['hand', 'Really crying', 'Pick {o} up. Try again, or call it a night.']]))
    + sec('Give yourselves better odds.', '', rows([
      ['moon', 'Start with bedtime, not naps', '{S’s} sleepiest then. Once that’s going well, try it with one nap.'],
      ['bottle', 'Milk first, then a book or song', 'So {s} {don’t|doesn’t} nod off while {s’s} eating.'],
      ['heart', 'Let someone else have a turn', 'Some babies fuss less that way.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'Up at 2 am? Rocking is fine.', p: 'It won’t undo your practice. And if you love rocking {o}, there’s nothing to fix.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Getting sleepy yourself?', p: 'Put {o} in {p} crib. Never doze off together on a sofa or armchair.' })
    + `<p class="foot">${F('Many babies are ready to try this around 4 months.')}</p>`);

  /* ---------- New moves at bedtime (Dec 22): "The crib is now a gym" on Two naps, and Home's "Standing in the crib" ----------
     Sources: babies pull up before they can get back down; bend their knees to teach it, which saves trips at night
     (BayCare; AAP "Movement: 8 to 12 months"); 9-month-olds practice standing in the crib (CHOC). */
  const moves = () => page('moves',
    hero('New moves', 'Up {s} {pop|pops}. Again.', '{S’s} not fighting sleep. A new trick is just hard to put down.',
      `<div class="photo"><img src="${SP}standing.jpg" alt="" style="object-position:50% 20%"></div>`)
    + sec('Is {s} stuck up there?', 'Babies often learn to stand before they learn to sit back down.', pair([['moon', 'Happy up there', '{S} may get tired and sit.'], ['face', 'Upset or stuck', 'Help {o} down, then lay {o} on {p} back.']]))
    + sec('Teach the way down, too.', 'By day, let {o} hold the sofa. Bend {p} knees and guide {o} onto {p} bottom.', wide('assets/dev/sit-back-down.jpg', '50% 45%'))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'clock', h: 'It gets old. Really.', p: 'Usually in a few weeks, once standing isn’t news.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Mattress all the way down?', p: 'It should be at its lowest once {s} {pull|pulls} up.', flinks: [['Lowering the crib mattress', 'Sleep:d:mattress']] })
    + `<p class="foot">${F('Every baby moves at {p} own pace.')}</p>`);

  /* ---------- Goodnights (Dec 21): replaces the older d:goodbye ----------
     Sources: separation anxiety often starts around 8 months, peaks around 9–10 months and can return in the second
     year; a short, predictable goodbye works better than sneaking out (AAP HealthyChildren "Separation anxiety"). */
  const goodbye = () => page('goodbye',
    hero('Goodnights', 'Crying as you leave?', 'From about 8 months, {s} {know|knows} when you’re leaving and {want|wants} you close.',
      `<div class="photo"><img src="${SP}pickup.jpg" alt="" style="object-position:50% 35%"></div>`)
    + sec('So, what helps?', 'A short goodnight, the same way every night.', steps([['pajamas', 'Same routine', 'Every night'], ['music', 'Same words', 'Short and sweet'], ['moon', 'Then leave', 'Even if {s} {protest|protests}']]))
    + sec('Should you go back in?', 'You can. Just don’t sneak out after. Say goodnight, or {s} may watch you more.', pair([['moon', 'Settling?', 'Give {o} a moment.'], ['heart', 'Getting more upset?', 'Go back and comfort {o}.']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'clock', h: 'It comes and goes.', p: 'Often peaks at 9–10 months, and can return at 18 months.' })
    + `<p class="foot">${F('Every baby moves at {p} own pace.')}</p>`);

  /* ---------- Sleep training (Dec 21): replaces Sleep:settle and d:method:0–4 ----------
     Long-term safety: Price et al., Pediatrics 2012, a 5-year follow-up of check-ins and the chair method. Waits: Ferber's
     chart (Cleveland Clinic). Finding a baby's natural bedtime, then 15 minutes earlier: Cleveland Clinic.
     Sources: sleep training is optional, usually from around 4–6 months, once the pediatrician agrees; graduated
     extinction (timed check-ins) and bedtime fading both work, with no lasting harm found (Gradisar et al., Pediatrics
     2016; AAP HealthyChildren "Getting your baby to sleep"); unmodified extinction often shows much less crying by
     nights 3–4; consistency across caregivers for 1–2 weeks; night feeds are a separate decision (AAP). */
  const nightBars = (l, note) => `<div class="viz napbars"><div class="bars">${l.map(([t, h]) => `<div class="b"><i style="height:${Math.round(h * 62)}px"></i><b>${F(t)}</b></div>`).join('')}</div><p class="vnote">${F(note)}</p></div>`;
  const settle = () => page('settle',
    hero('Sleep training', 'Want your evenings back?', 'You never have to do this. If you’d like to, the big choice is how close you stay.',
      `<div class="viz">${tiles([[SP + 'chair-1.jpg', 'Stay close', 'Often less crying, but slower', '40% 40%'], [SP + 'nightwake.jpg', 'Step out', 'Often more crying, but faster', '50% 40%']])}</div>`)
    + sec('First, is {s} ready?', stage() >= 3 ? 'There’s no perfect age. These matter more.' : 'Many families start around 4–6 months.', icons([
      ['face', 'Healthy', 'Not sick this week'], ['heart', 'Doctor’s okay', 'Ask about feeds, too'], ['moon', 'You’re ready', 'No work the next day']]))
    + sec('So, which way feels right?', 'They can all work. These go from the least crying to the most.', rows([
      ['clock', 'Bedtime fading', 'Start later, when {s’s} sleepy.', 'Sleep:d:method:4'],
      ['arms', 'Pick up, put down', 'Cuddle {o} calm, then back down.', 'Sleep:d:method:2'],
      ['crib', 'Chair method', 'Sit nearby, then move farther away.', 'Sleep:d:method:1'],
      ['sound', 'Timed check-ins', 'Leave, then pop back in briefly.', 'Sleep:d:method:0'],
      ['moon', 'Cry it out', 'Out until morning, except for feeds.', 'Sleep:d:method:3']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Will the crying hurt {o}?', p: 'A 5-year study of two of these methods found no harm.' })
    + sec('Picked one? Give it a little time.', 'Often 1–2 weeks. It helps if everyone does it the same way.', rows([
      ['bottle', 'Still feeding at night?', 'Keep going. Dropping feeds is a separate choice.', 'Sleep:d:nightfeeds'],
      ['sun', 'What about naps?', 'Start with bedtime. Naps often follow.'],
      ['face', 'Sick or teething?', 'Pause, then pick up where you left off.'],
      ['clock', 'Not working after 2 weeks?', 'Take a break, and try again later.']]))
    + `<p class="foot">${F('Every baby moves at {p} own pace.')}</p>`);
  const mfoot = t => `<p class="foot">${F(t)}</p>`;
  const method = k => ({
    0: () => page('m0',
      hero('Timed check-ins', 'A quick hello, then back out you go.', 'You still go in, just a little later each time. Repeat the last wait until {s’s} asleep.',
        `<div class="viz waits"><p class="vh">${F('Minutes before you go in · example')}</p><div class="wt"><span></span><b>${F('1st')}</b><b>${F('2nd')}</b><b>${F('Then')}</b>${[['Night 1', 3, 5, 10], ['Night 2', 5, 10, 12], ['Night 3', 10, 12, 15]].map(([n, ...w]) => `<b class="n">${F(n)}</b>${w.map(m => `<i style="background:rgba(61,90,134,${(.1 + m / 28).toFixed(2)});color:${m > 9 ? '#fff' : '#2e3440'}">${m}</i>`).join('')}`).join('')}</div></div>`)
      + sec('What do you do in there?', 'Less than you’d think. You’re there to say “I’m here,” not to get {o} to sleep.', `<div class="photo in"><img src="${SP}down.jpg" alt="" style="object-position:50% 35%"></div>` + icons([
        ['sound', 'Talk softly', 'Or a gentle pat'],
        ['clock', 'Keep it short', 'A minute or two'],
        ['moon', 'Leave {o} awake', 'Even if {s’s} crying']]))
      + sec('And if {s} {wake|wakes} at 2 am?', 'The same thing, starting from the first wait.', rows([
        ['bottle', 'Hungry, or due for a feed?', 'Feed {o}, then back to the crib.'],
        ['face', 'Fussing, but settling?', 'Stay out. {S’s} working on it.']]))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Seeing you can upset {o}.', p: 'If check-ins make {o} angrier, another method may suit {o} better.', flinks: [['See all the methods', 'Sleep:settle']] })
      + mfoot('It often takes 1–2 weeks. Every baby moves at {p} own pace.')),
    1: () => page('m1',
      hero('Chair method', 'Close by, then a little farther.', 'Sit nearby while {s} {fall|falls} asleep. Every few nights, move closer to the door, then out.',
        `<div class="viz">${tiles([[SP + 'chair-1.jpg', 'By the crib', 'Nights 1–3', '40% 40%'], [SP + 'chair-2.jpg', 'Halfway', 'Nights 4–6', '50% 50%'], [SP + 'chair-3.jpg', 'In the doorway', 'Nights 7–9', '60% 50%']], true)}</div>`)
      + sec('Now, just be boring.', 'You’re company, not entertainment. A little less each night.', rows([
        ['sound', 'Use your voice', 'A pat is fine, too.'],
        ['moon', 'Same spot if {s} {wake|wakes}', 'Feed {o} first if {s’s} hungry or due.'],
        ['crib', 'Move when it’s easy', 'Stay longer at a spot if {s} {need|needs} it.']]))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Even then, {s} may cry.', p: '{S’s} used to more help. Your voice says you’re close.' })
      + mfoot('It often takes 1–2 weeks. Every baby moves at {p} own pace.')),
    2: () => page('m2',
      hero('Pick up, put down', 'Rather hold {o} through it?', 'Stay in the room and pick {o} up whenever {s} {need|needs} you, until {s} {fall|falls} asleep.',
        `<div class="viz">${tiles([[SP + 'down.jpg', 'Put down', 'Drowsy, on {p} back', '50% 35%', 1], [SP + 'pickup.jpg', 'Pick up', 'If {s} {cry|cries}', '60% 40%', 2], [SP + 'goodbye.jpg', 'Back down', 'Calm, still awake', '50% 40%', 3]], true)}</div>`)
      + sec('How many times are we talking?', 'A lot, at first. It usually takes fewer rounds each night.', rows([
        ['clock', 'Give it a full week', 'Before you decide if it’s working.'],
        ['bottle', 'Awake at 2 am?', 'Feed {o} if {s’s} hungry or due. Then the same again.'],
        ['heart', 'Arms getting tired?', 'Trade off with someone, every other round.']]))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'arms', h: (typeof actualMonth === 'function' && actualMonth() >= 8) ? 'Being picked up is a little too fun now.' : 'One day, it gets too fun.', p: (typeof actualMonth === 'function' && actualMonth() >= 8) ? 'The chair method may suit {o} better now.' : 'Best from about 4 to 8 months, before it turns into a game.', flinks: (typeof actualMonth === 'function' && actualMonth() >= 8) ? [['Chair method', 'Sleep:d:method:1']] : [] })
      + mfoot('Every baby moves at {p} own pace.')),
    3: () => page('m3',
      hero('Cry it out', 'Goodnight, and that’s it?', 'Lay {o} down awake and leave until morning. By night 3 or 4, most babies cry much less.',
        nightBars([['Night 1', 1], ['Night 2', 0.72], ['Night 3', 0.42], ['Night 4', 0.24]], 'Crying, night by night · example'))
      + sec('Do you ever go back in?', 'Yes, any time {s} {need|needs} you. These are the usual reasons.', rows([
        ['bottle', 'A planned night feed', 'Then back down, the same as bedtime.'],
        ['face', '{S} {seem|seems} unwell', 'Fever, vomiting or a cry that sounds different.']]))
      + sec('The harder job may be yours.', 'Listening is tough. Plan your part, too.', wide(S + 'st-listen.jpg', '40% 30%') + rows([
        ['sound', 'Turn the monitor low', 'Not off. You still want to hear a different cry.'],
        ['heart', 'Take turns listening', 'One of you can go for a walk or a shower.'],
        ['clock', 'Watch the time', 'Ten minutes can feel like an hour.']]))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'One loud night can sneak back in.', p: 'That’s common. Keep doing the same thing.' })
      + `<section class="card"><h2>${F('Too hard to listen to?')}</h2><div class="corner">${K().A.sound()}</div><p>${F('You can switch. These go more slowly, with you closer.')}</p>${K().link(['Timed check-ins', 'Sleep:d:method:0'])}${K().link(['Chair method', 'Sleep:d:method:1'])}</section>`
      + mfoot('Every baby moves at {p} own pace.')),
    4: () => page('m4',
      hero('Bedtime fading', 'Hoping for less crying?', 'Start bedtime when {s’s} truly sleepy. Then move it earlier, little by little.',
        `<div class="viz fade"><p class="vh">${F('Where bedtime starts · example')}</p>${[['Tonight', '8:30', 100], ['A few nights in', '8:15', 74], ['Then', '8:00', 48]].map(([a, b, w]) => `<div class="sbar"><b>${F(a)}</b><div class="bar"><i class="up" style="flex:none;width:${w}%">${b} pm</i></div></div>`).join('')}</div>`)
      + sec('Later? Really?', 'Just for now. A sleepy baby fights it less, and cries less.', wide(S + 'st-sleepy.jpg', '50% 30%'))
      + sec('First, find {p} sleepy time.', 'Look at when {s} {fall|falls} asleep, not when you start trying.', `<div class="findit"><div><small>${F('Into the crib')}</small><b>8:00</b></div><span>›</span><div><small>${F('Finally asleep')}</small><b>8:30</b></div><span>›</span><div class="on"><small>${F('Start with')}</small><b>8:30</b></div></div>`)
      + sec('Then, inch it earlier.', 'Wait until {s’s} dropping off easily for a couple of nights.', rows([
        ['clock', '15 minutes at a time', 'Until you reach the bedtime you want.'],
        ['face', 'Wide awake again?', 'Stay at that time a little longer.']]))
      + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'sun', h: 'Mornings matter, too.', p: 'Wake {o} as usual, so {s’s} sleepy again by bedtime.' })
      + mfoot('Times are examples, not target bedtimes.')) })[k];

  /* ---------- Nap schedules (Dec 21): replaces d:predictable, d:day:2, d:catnap, d:day:3 ----------
     Sources: naps become more predictable around 3–4 months; most babies take 3 naps around 4–6 months and drop the
     third between 6 and 9 months, with an earlier bedtime during the switch; a steady wake-up time anchors the day
     (AAP HealthyChildren "Getting your baby to sleep"; Cleveland Clinic "Baby sleep schedule"). The example days and the
     "Plan today" tool are the same ones as before (js/dec1.js). */
  const dayParts = () => window.dzDayParts || { example: () => '', plan: () => '' };
  const dayLane = l => l.map(([k, w]) => [k, w, '']);
  // A day drawn from real clock times (7 = 7 am), 6 am to 8 pm.
  const napRow = (label, naps, up) => `<div class="nr"><b>${F(label)}</b><div class="tr">${up ? `<u style="width:${((up - 6) / 14 * 100).toFixed(1)}%"></u>` : ''}${naps.map(([a, b]) => `<i style="left:${((a - 6) / 14 * 100).toFixed(1)}%;width:${((b - a) / 14 * 100).toFixed(1)}%"></i>`).join('')}</div></div>`;
  /* Three naps ("Can we put naps on the calendar yet?"). Yarden, Dec 22: with three naps the times move, because each nap
     follows from when the baby last woke. St. Luke's sleep medicine, "Naps: Children's Schedules & Transitions": nap 1 is
     timed from the morning wake-up and is the most predictable; naps 2 and 3 are timed from when the last nap ended. */
  const predictable = () => page('predictable',
    hero('Nap times', 'Not by the clock. Not yet.', 'With three naps, each one depends on when {s} last woke up. So the times move.',
      `<div class="viz naprows two"><p class="vh">${F('Two mornings, two different days · example')}</p>${napRow('Up at 6:30', [[8.5, 10], [12.25, 13.75], [16, 16.5]], 6.5)}${napRow('Up at 7:30', [[9.5, 11], [13.25, 14.75], [17, 17.5]], 7.5)}<div class="lanekey"><span><i class="up"></i>${F('Awake')}</span><span><i class="sl"></i>${F('Nap')}</span></div></div>`)
    + sec('Go by when {s} woke up.', 'And start again after every nap, even a short one.', steps([['sun', '{S} {wake|wakes}', 'Note the time'], ['clock', '2–3 hours', 'Awake and playing'], ['moon', 'Next nap', 'Once {s’s} sleepy']]))
    + sec('Sleepy looks different now.', '{S} may play right through the early signs.', tiles([[SP + 'older-yawn.jpg', 'Yawning', 'Big ones', '50% 35%'], [S + 'tn-tired.jpg', 'Eye rubs', 'Or ear pulls', '50% 30%'], [S + 'sm-up.jpg', 'Zoning out', 'Not so chatty', '45% 35%']], true))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'sun', h: 'Need to plan something?', p: 'Plan around the first nap. It’s the steadiest.', flinks: [['Plan the rest of today', 'Sleep:d:day:2']] })
    + `<section class="card"><h2>${F('When does the clock help?')}</h2><div class="corner">${K().A.clock()}</div><p>${F('Often once {s’s} on two naps, around 6–9 months.')}</p>${K().link(['A day you can plan around', 'Sleep:s:4'])}</section>`
    + `<p class="foot">${F('Times are examples. Every baby moves at {p} own pace.')}</p>`);
  /* Two naps ("How to set his regular nap times"). Regular times help a baby's body expect sleep (HealthyChildren; Mayo
     Clinic, "Baby naps"). Nap 1 about 2–2½ hours after waking, nap 2 about 2½–3 hours after nap 1 ends (St. Luke's). */
  const regular = () => page('regular',
    hero('Regular nap times', 'Now you can pick a time.', 'With two naps, regular times help {p} body expect sleep. And you can make plans.',
      `<div class="viz naprows"><p class="vh">${F('Three days in a row · example')}</p>${[['Mon', 9.25, 13.75], ['Tue', 9.5, 14], ['Wed', 9.25, 13.6]].map(([d, a, b]) => napRow(d, [[a, a + 1.5], [b, b + 1.5]], 7)).join('')}<div class="nx"><span style="left:29%">${F('About 9:30')}</span><span style="left:61%">${F('About 2')}</span></div></div>`)
    + sec('Start with one wake-up time.', 'Everything else follows from it.', steps([['sun', 'Wake up', 'Same time, most days'], ['clock', 'First nap', '2–2½ hours later'], ['moon', 'Second nap', 'About 3 hours after that']]))
    + sec('How strict do you need to be?', 'Not very. Close enough is good enough.', rows([
      ['sun', 'Slept in?', 'Slide both naps a little later.'],
      ['clock', 'Short morning nap?', 'Offer the afternoon one a little earlier.'],
      ['face', 'Sleepy already?', 'Go early. {S} still {get|gets} the last word.']]), [['When a day goes off script', 'Sleep:d:day:3']])
    + sec('Making lunch plans?', 'Aim for between naps, while {s’s} rested and ready for company.', wide(S + 'tw-lunch.jpg', '50% 30%'))
    + `<section class="card"><h2>${F('Still all over the place?')}</h2><div class="corner">${K().A.clock()}</div><p>${F('Some babies take longer. Keep going by when {s} last woke up.')}</p></section>`
    + `<p class="foot">${F('Sleep patterns vary. Times are examples, not targets.')}</p>`);
  const day2 = () => page('day2',
    hero('Three naps', 'What could today look like?', 'Two main naps, then a catnap to reach bedtime. Change the times to match {p} day.', `<div class="viz dzwrap">${dayParts().plan(2)}</div>`)
    + sec('Yawning before then?', 'Go with {o}, not the plan. Sleepy signs beat the clock.', rows([
      ['clock', 'Keep the catnap short', 'Wake {o} by 45 minutes, so bedtime still works.'],
      ['moon', 'Rough nap day?', 'An earlier bedtime can make up for it.']]), [['When naps don’t go to plan', 'Sleep:d:naps']])
    + `<p class="foot">${F('Sleep patterns vary. Times are examples, not targets.')}</p>`);
  const catnap = () => page('catnap',
    hero('Two naps', 'How do you drop the catnap?', 'Stretch the time between naps, and expect bedtime to come a little earlier at first.',
      `<div class="viz"><p class="vh">${F('Before → after · example')}</p>${K().lanes([['3 naps', dayLane([['up', 2], ['sl', 1.2], ['up', 2.2], ['sl', 1.2], ['up', 2.1], ['sl', 0.5], ['up', 2.3]])], ['2 naps', dayLane([['up', 2.7], ['sl', 1.3], ['up', 3], ['sl', 1.3], ['up', 2.3], ['gap', 0.9]])]])}<div class="lanekey"><span><i class="up"></i>${F('Awake')}</span><span><i class="sl"></i>${F('Nap')}</span></div></div>`)
    + sec('Give each stretch a little more time.', 'With one less nap, the others need to spread out.', rows([
      ['sun', 'Keep wake-up steady', 'It helps both naps land at regular times.'],
      ['clock', 'Push the first nap later', 'Often about 2½ hours after waking.'],
      ['moon', 'Bedtime a bit earlier', 'Especially on two-nap days.']]))
    + sec('Then comes 4 pm.', 'The catnap used to cover this. Try a stroller walk or early bath, then an early bedtime.', wide(S + 'tw-missed.jpg', '50% 35%'))
    + `<section class="card"><h2>${F('A bumpy week or two, then it clicks.')}</h2><div class="corner">${K().A.clock()}</div><p>${F('Still a mess after that? {S} may need the catnap a little longer.')}</p>${K().link(['What a two-nap day can look like', 'Sleep:d:day:3'])}</section>`
    + `<p class="foot">${F('Usually between 6 and 9 months. Every baby moves at {p} own pace.')}</p>`);
  const day3 = () => page('day3',
    hero('Two naps', 'What’s the plan today?', 'Woke up early? Short nap? Change the times, and the rest of {p} day moves too.', `<div class="viz dzwrap">${dayParts().plan(3)}</div>`)
    + `<section class="card"><h2>${F('The last one’s the longest.')}</h2><div class="corner">${K().A.moon()}</div><p>${F('It builds up enough sleepiness for a full night.')}</p></section>`
    + sec('Some days will still wobble.', 'Two naps won’t always be enough yet.', rows([
      ['clock', 'Fading by mid-afternoon?', 'A short extra nap is okay sometimes.'],
      ['crib', 'Too late for a nap?', 'Bring bedtime a little earlier instead.']]), [['When naps don’t go to plan', 'Sleep:d:naps']])
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'sun', h: 'It starts with the morning.', p: 'The same wake-up time helps both naps fall into place.' })
    + `<p class="foot">${F('Sleep patterns vary. Times are examples, not targets.')}</p>`);

  /* ---------- Room, mattress, challenges, travel (Dec 21): replace d:where, d:mattress, d:rough (4+ months), d:hiccups, d:away ----------
     Sources: share a room, not a bed, for at least the first 6 months; room around 68–72°F, dress in one more layer than
     an adult, white noise at a low volume away from the crib; lower the crib mattress before sitting and to its lowest
     before pulling up; keep cribs away from windows, blinds and cords (AAP safe sleep; AAP HealthyChildren "Crib safety",
     "Window covering cords"). Travel: a safe flat sleep space, familiar routine, shift 15 minutes a day for small time
     changes, switch to local time with morning light for bigger ones (AAP HealthyChildren "Travel"; Cleveland Clinic). */
  const where = () => page('where',
    hero('Own room', 'A room of {p} own?', 'Sharing a room for the first 6 months lowers the risk of SIDS. After that, it’s your call.',
      wide('assets/safety/steps/bassinet-after.jpg', '50% 45%').replace('photo in', 'photo'))
    + sec('Make it a room you’d sleep in.', 'Cool, dark, quiet and nothing to do.', rings(SP + 'chair-2.jpg', '30% 40%', [['Dim lamp', 41, 34, 1], ['Bare crib', 17, 60]]) + rows([
      ['thermo', 'About 68–72°F', 'Comfy for you in a T-shirt.'],
      ['sack', 'One layer more than you', 'A sleep sack over pajamas.'],
      ['sound', 'White noise, low', 'Across the room, not by the crib.']]))
    + sec('Then, make the move.', 'A little at a time, if you like.', steps([['sun', 'Naps there first', 'Optional'], ['pajamas', 'Same routine', 'Same order'], ['moon', 'Then nights', 'Same bare crib']]))
    + `<section class="card"><h2>${F('Do you need a monitor?')}</h2><div class="corner">${ART.monitor()}</div><p>${F('Only if you can’t hear {o}. Keep cords 3 feet from the crib.')}</p></section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'sound', h: 'Hearing every squeak?', p: 'Many noises settle on their own. Give {o} a minute first.', flinks: [['Is that noise normal?', 'Sleep:d:wakes']] })
    + `<p class="foot">${F('Every family moves at its own pace.')}</p>`);
  // Two steps, each before a new skill: lower it before sitting (mattressLowered, Safety's "mattress" step), all the way
  // before pulling up (mattressLowest, Safety's "mattress2"). Done here or in Safety shows in both.
  const mattress = () => { const A = typeof answers !== 'undefined' ? answers : {}, mo = typeof actualMonth === 'function' ? actualMonth() : 0;
    const low = A.pullUp === 'Yes' || mo >= 8 || A.mattressLowest === 'Yes', key = low ? 'mattressLowest' : 'mattressLowered', done = A[key] === 'Yes';
    return page('mattress',
    hero('Crib mattress', low ? 'Time to lower it all the way?' : 'Time to lower it?', low ? 'Yes, before {s} can pull up to stand and climb over the rail.' : 'Yes, before {s} can sit up and tip over the rail.',
      `<div class="viz">${cribs()}</div>`)
    + `<section class="card"><h2>${F(low ? 'It only takes a few minutes.' : 'One step down for now.')}</h2><div class="corner">${K().A.crib()}</div><p>${F(low ? 'Go all the way down, to the lowest setting.' : 'Then all the way, before {s} {stand|stands}.')}</p>${low ? wide(S + 'crib-low.jpg', '50% 30%') : ''}${K().link(['Step by step, in Safety', low ? 'Safety:d:step:mattress2' : 'Safety:d:step:mattress'])}${done ? `<p class="slsdone on">✓ ${F(low ? 'The mattress is at its lowest' : 'The mattress is lowered')}</p>` : `<button class="slsdone" onclick="setAnswer('${key}','Yes')">${F(low ? 'Done: it’s at the lowest' : 'Done: it’s lowered')}</button>`}</section>`
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'arms', h: 'To {o}, a big teddy looks like a ladder.', p: 'Keep toys out. {S} could climb on one to get over the rail.' })
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Now {s} can reach more.', p: 'Move the crib away from windows, blinds and cords.' })
    + `<p class="foot">${F('Every baby moves at {p} own pace.')}</p>`); };
  const challenges = () => { const st = stage();
    return page('challenges',
    hero('Sleep challenges', 'What’s keeping {o} up?', 'A lot changes about sleep at this age. Let’s work out what’s happening.',
      `<div class="viz">${rows([
        ['moon', 'Waking often at night', 'Every hour or two', 'Sleep:d:regress'],
        ['clock', 'Naps going off plan', 'Short, long or skipped', 'Sleep:d:naps'],
        ['sun', 'Bedtime trouble', 'Fighting it, or up early', 'Sleep:d:bedtime'],
        ['arms', 'Only falls asleep in your arms', 'Rocking, feeding or holding', 'Sleep:d:arms'],
        ...(st >= 4 ? [['heart', 'Crying as you leave', 'Goodnights got harder', 'Sleep:d:goodbye']] : []),
        ['cloud', 'Traveling, or the clocks change', 'Somewhere new', 'Sleep:d:away']])}</div>`)
    + `<section class="card"><h2>${F('Um, all of the above?')}</h2><div class="corner">${K().A.heart()}</div><p>${F('It happens. Start with the one wearing you out the most.')}</p></section>`
    + help([feverAt(), 'Pain', 'Feeding poorly', 'Snoring with pauses'])); };
  const away = () => page('away',
    hero('Travel', 'Same baby, new zip code.', 'Sleep may be off for a few days. A safe spot and your usual steps help most.',
      rings(SP + 'playyard.jpg', '50% 55%', [['Just a fitted sheet', 38, 74]]))
    + sec('Pack a little bit of home.', 'And try a practice nap in the travel crib before you go.', icons([['sack', 'Sleep sack', 'The usual one'], ['sound', 'White noise', 'Same sound'], ['pajamas', 'Routine', 'Same order']]))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'moon', h: 'Hotel curtains won’t close?', p: 'Clip them with a pants hanger from the closet.' })
    + sec('New time zone? Check your dates.', 'A short trip may not be worth it. Clocks changing? Shift bedtime 15 minutes a day.', pair([['clock', 'A few days', 'Staying on home time can be easier.'], ['sun', 'A week or more', 'Go local. Bright mornings help.']]))
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Asleep in the car seat?', p: 'Once you arrive, move {o} onto {p} back on a firm, flat sleep space.' })
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'The first night may be rough.', p: 'A little extra comfort won’t undo {p} good sleep.' })
    + `<p class="foot">${F('Every baby moves at {p} own pace.')}</p>`);

  /* ---------- Crying (Dec 22): replaces the old d:crying, which Home opens around 2–10 weeks ----------
     Sources: crying peaks around 6 weeks and eases by 3–4 months; you can't spoil a young baby by responding; lay the
     baby on their back in the crib and step away; never shake (AAP HealthyChildren "Colic", "Responding to your baby's
     cries"). Fever lines follow the AAP rule for the baby's age. */
  const crying = () => { const m = months(), young = m < 4;
    // Where this baby is on the curve: 7 weeks sits at the peak, about 17 weeks at the end.
    const wk = m * 4.35, tx = wk < 7 ? 16 + wk / 7 * 105 : Math.min(283, 121 + (wk - 7) / 10.4 * 162), B = wk < 7 ? [[16, 78], [50, 64], [82, 20], [121, 20]] : [[121, 20], [173, 20], [199, 78], [283, 82]];
    const at = (t, d) => (1 - t) ** 3 * B[0][d] + 3 * (1 - t) ** 2 * t * B[1][d] + 3 * (1 - t) * t * t * B[2][d] + t ** 3 * B[3][d];
    let t = 0; while (t < 1 && at(t, 0) < tx) t += .01;
    const nx = Math.min(tx, 283), ny = at(Math.min(t, 1), 1);
    const curve = `<svg class="cryc" viewBox="0 0 300 112" role="img" aria-label="${esc(F('Crying builds after birth, peaks around 6–8 weeks and eases by 3–4 months.'))}"><path d="M16 78C50 64 82 20 121 20c52 0 78 58 162 62v8H16Z" fill="#e2eaf8"/><path d="M16 78C50 64 82 20 121 20c52 0 78 58 162 62" fill="none" stroke="#3d5a86" stroke-width="3" stroke-linecap="round"/><circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="6.5" fill="#fff" stroke="#3d5a86" stroke-width="3"/><text x="${(wk < 3 ? nx + 27 : Math.min(268, nx)).toFixed(1)}" y="${(wk < 3 ? 84 : ny > 50 ? ny - 15 : ny + 26).toFixed(1)}" text-anchor="middle" font-family="Figtree,sans-serif" font-size="13" font-weight="700" fill="#34507a">${F('Now')}</text><g font-family="Figtree,sans-serif" font-size="13" fill="#4a5360"><text x="16" y="107">${F('Birth')}</text><text x="121" y="107" text-anchor="middle" font-weight="700" fill="#191c20">${F('6–8 weeks')}</text><text x="284" y="107" text-anchor="end">${F('3–4 months')}</text></g></svg>`;
    return page('crying',
    hero('Crying', young ? 'Fed, changed and still crying?' : '{S} used to settle. What’s changed?', young ? 'It’s not something you did. Evenings are often the loudest, and it does ease.' : 'The early crying has mostly passed, so it’s often something new.',
      young ? `<div class="viz"><p class="vh">${F('How much babies cry')}</p>${curve}</div>` : `<div class="photo"><img src="${SP}cry-shush.jpg" alt="" style="object-position:50% 30%"></div>`,
      '')
    + (young ? sec('First, a quick look.', 'Some of the reasons are easy to miss.', icons([['thermo', 'Too warm?', 'Feel {p} chest'], ['bottle', 'Hungry again?', 'Even if {s} just ate'], ['diaper', 'Wet again?', 'It happens fast']])) + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'heart', h: 'Check fingers and toes, too.', p: 'A hair can wrap around one. Tight? Call right away.' })
      : sec('Anything new lately?', 'A few things to look for at this age.', rows([['face', 'Sore gums', 'Lots of drool, and chewing on everything.'], ['moon', 'Up too long', 'Rubbing {p} eyes, or fussing over little things.'], m >= 7 ? ['heart', 'Missing you', 'It starts the moment you leave the room.'] : ['bottle', 'Hungrier', 'Finishing milk and looking for more.'], ['thermo', 'Coming down with something', 'A stuffy nose, a fever or not wanting milk.'], ['hand', 'A hair around a finger or toe', 'Check them all. Tight? Call right away.']])))
    + sec(young ? 'Nope? Try one thing at a time.' : 'Not sure? Try one thing at a time.', young ? 'Give each a few minutes to work. Hold {o} all you like, you can’t spoil {o}.' : 'Give each a few minutes to work. Fresh air or a fresh pair of arms can help, too.', tiles([[SP + 'cry-walk.jpg', 'Walk', 'Slow, held close', '55% 30%'], [SP + 'cry-shush.jpg', 'Shush', 'Low and steady', '60% 30%'], [SP + 'cry-pacifier.jpg', 'Pacifier', 'In a dim room', '50% 30%']], true))
    + (young ? card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'What if nothing seems to soothe {o}?', p: 'Some healthy babies cry for hours, even when fed. It’s called colic, and it usually eases by 3–4 months.' })
      + sec('So how do you know it’s colic?', 'There’s usually a pattern. The first time, check with {p} pediatrician to be sure.', rows([['clock', 'It goes on for hours', '3+ hours a day, 3+ days a week.'], ['moon', 'It’s about the same time each day', 'Often in the evening.'], ['face', '{S’s} fine in between', 'Calm, eating well and growing.']]))
      + sec('Is it something in the milk?', 'Probably not. Talk to {p} pediatrician before you change formula or what you eat.', '')
      : card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Comfort still counts.', p: 'It helps, even when you can’t find the reason.' }))
    + card({ tint: 'peach', eyebrow: 'A little heads up', spot: 'crib', h: 'Had all you can take?', p: young ? 'Hand {o} over, or lay {o} on {p} back in the crib and step away. Never shake a baby.' : 'Lay {o} on {p} back in the crib and step away. Never shake a baby.' })
    + help([feverAt(), 'Weak or shrill cry', 'Vomiting', 'Feeding poorly'])); };

  /* ---------- After the first birthday (Dec 22): replaces the old d:after ----------
     Sources: most move to one nap between 12 and 18 months; same timing as the Two naps page's Next card. */
  const after1 = () => page('after1',
    hero('After the first birthday', 'So long, morning nap.', 'Usually between 12 and 18 months, so not right on the birthday.',
      `<div class="viz"><p class="vh">${F('Before → after · example')}</p>${K().lanes([['2 naps', dayLane([['up', 2.7], ['sl', 1.3], ['up', 3.2], ['sl', 1.3], ['up', 3.4]])], ['1 nap', dayLane([['up', 5], ['sl', 2.2], ['up', 4.7]])]])}<div class="lanekey"><span><i class="up"></i>${F('Awake')}</span><span><i class="sl"></i>${F('Nap')}</span></div></div>`)
    + sec('{S’ll} start dropping hints.', 'Look for them most days, not just once.', rows([
      ['sun', 'Fights the morning nap', '{S} {play|plays} through it, or {take|takes} ages to drift off.'],
      ['clock', 'A shrinking afternoon nap', 'Or bedtime that keeps creeping later.'],
      ['face', 'Happy until lunch', 'Awake all morning without a meltdown.']]))
    + sec('Slide that nap toward lunch.', 'A little later every few days.', steps([['clock', 'Nudge it later', 'The morning nap'], ['bottle', 'Meet lunch', 'Eat, then sleep'], ['moon', 'Earlier bedtime', 'For a while']]))
    + sec('And you get a real break.', 'One longer nap means one longer stretch for you.', wide(S + 'one-nap.jpg', '50% 30%'))
    + card({ tint: 'gtk', eyebrow: 'Good to know', spot: 'heart', h: 'Back and forth each day?', p: 'That’s normal. On a tired day, let {o} have both.' })
    + `<p class="foot">${F('Ages are typical. Every baby moves at {p} own pace.')}</p>`);

  const PAGES = { 'd:pause': pause, 'd:fussy': fussy, 'd:hiccup:early': early, 'd:steps0': signs, 'd:yoursleep': yoursleep, 'd:transfer': transfer, 'safe': safe, 'd:swaddle': swaddle, 'd:safegrow': safegrow, 'd:rough': rough, 'd:daynight': daynight, 'd:stretch': stretch, 'd:routine': routine, 'd:swaddleoff': swaddleoff, 'd:regress': () => regress(), 'd:regress:4mo': () => regress(true), 'd:naps': naps, 'd:bedtime': bedtime, 'd:wakes': wakes, 'd:nightfeeds': nightfeeds, 'd:arms': practice, 'd:props': arms, 'd:settle4': practice, 'd:goodbye': goodbye, 'settle': settle, 'd:method:0': method(0), 'd:method:1': method(1), 'd:method:2': method(2), 'd:method:3': method(3), 'd:method:4': method(4), 'd:predictable': predictable, 'd:day:2': day2, 'd:catnap': catnap, 'd:day:3': day3, 'd:where': where, 'd:mattress': mattress, 'd:challenges': challenges, 'd:away': away, 'd:crying': crying, 'd:after': after1, 'd:regular': regular, 'd:moves': moves };
  // Older pages that now share one home.
  const SAME = { 'd:nightwake': 'd:regress', 'e:1': 'd:regress', 'd:shortnap': 'd:naps', 'd:napwake': 'd:naps', 'd:naphelp:skip': 'd:naps', 'd:naphelp:late': 'd:naps', 'd:naphelp:fight': 'd:naps',
    'd:hiccup:bedtime': 'd:bedtime', 'd:hiccup:soon': 'd:bedtime', 'd:hiccup:split': 'd:bedtime', 'd:rolling': 'd:safegrow', 'd:hiccups': 'd:challenges', 'd:crib': 'd:safegrow', 'd:lovey': 'd:safegrow', 'd:earlybed': 'd:routine', 'd:napsearly': 'd:rough',
    // Short addresses search and older links use.
    
    'd:method': 'settle', 'd:cues': 'd:steps0', 'd:hiccup': 'd:challenges', 'd:naphelp': 'd:naps', 'd:frequent': 'd:regress', 'd:skills': 'd:regress', 'd:wakefeed': 'd:nightfeeds', 'e:0': 'd:regress' };
  const BT_TAB = { 'd:hiccup:bedtime': ['fight'], 'd:hiccup:soon': ['soon'], 'd:hiccup:split': ['split'] };
  const NAP_TAB = { 'd:shortnap': ['short'], 'd:napwake': ['long'], 'd:naphelp:late': ['long', 'cat', 'pm'], 'd:naphelp:skip': ['none', 'cat', 'pm'], 'd:naphelp:fight': ['none'] };
  const base = window.changesRoute;
  if (typeof base === 'function') window.changesRoute = function (r, ...a) {
    let m = String(r).match(/^chg:Sleep:(.+)$/), young = false;
    // ':young' links come from the Newborn and Longer nights stage pages, so they always open the newer pages.
    if (m && /:young$/.test(m[1])) { young = true; m = [m[0], m[1].replace(/:young$/, '')]; }
    napForce = 0;
    if (m && /:(two|three)$/.test(m[1])) { napForce = /:two$/.test(m[1]) ? 2 : 3; m = [m[0], m[1].replace(/:(two|three)$/, '')]; }
    if (m) cameFrom = m[1];
    let key = m && (SAME[m[1]] && window.SLX_KIT && !window.__slxOld ? SAME[m[1]] : m[1]);
    // "Nap schedule" in search: the day that fits this baby's stage.
    if (key === 'd:day') key = stage() >= 4 ? 'd:day:3' : stage() === 3 ? 'd:day:2' : 'd:predictable';
    // Older babies get the Sleep challenges picker; Newborn and Longer nights keep their own rough-nights page.
    if (key === 'd:rough' && stage() > 1 && !young && m[1] !== 'd:napsearly') key = 'd:challenges';
    if (m && NAP_TAB[m[1]]) { const t = NAP_TAB[m[1]]; napI = t[0]; napSub = t.length > 1 ? (napCount() === 2 ? t[2] : t[1]) : null; }
    if (m && BT_TAB[m[1]]) { btI = BT_TAB[m[1]][0]; btGo = BT_TAB[m[1]][1] || null; }
    if (key && PAGES[key] && window.SLX_KIT && !window.__slxOld) {
      try { return PAGES[key](); } catch (e) { console.error('sleep-subs', key, e); }
    }
    return base.call(this, r, ...a);
  };
})();
