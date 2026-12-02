/* Dec 1 (Yarden): Baby signs and Books to read together in Development, "Can I still use this milk?" in Feeding,
   and Example day / Plan today on Sleep's example-day pages. Loaded last, so it wraps the finished routes. */
(function () {
  const H = () => window.__hub, F = s => H().F(s);
  const pal = cat => (typeof YEAR_PALETTES !== 'undefined' && YEAR_PALETTES[cat]) || { bg: '#e5e0fc', pale: '#efedff', ink: '#625084' };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const frame = (cat, ctx, title, lead, inner, art) => `<div class="quiet-category hub-page hub-detail dz-page" data-overview="${cat}" data-ss="1" style="${yearTheme(cat)};--ss-bg:${pal(cat).pale};--ss-ink:${pal(cat).ink}">${detailPageTop(cat)}`
    + `<div class="hub-detail-head dev-area-head ss-head" style="--area:${pal(cat).pale};--area-ink:${pal(cat).ink}">${art || `<span class="dev-area-head-art sf-head-art" aria-hidden="true">${hubArt('book', cat)}</span>`}${ctx ? `<p class="hub-context">${F(ctx)}</p>` : ''}<h1>${F(title)}</h1>${lead ? `<p class="hub-lead">${F(lead)}</p>` : ''}</div>${inner}</div>`;
  // Item icons (design system + Health's rule): a rounded square, a different soft background per item, the icon in the guide's ink.
  const TINTS = ['#e6f5ec', '#e7effc', '#fff3dc', '#fdeee6', '#fdeef2'];
  const ic = (name, cat, i = 0) => `<span class="dz-ic" style="background:${TINTS[i % TINTS.length]}" aria-hidden="true">${hubArt(name, cat)}</span>`;

  /* ---------------- Baby signs ---------------- */
  // ASL signs, each with an everyday picture of the word and a real person signing it (Sign 'n Grow, an ASL interpreter's
  // baby-sign channel). Signing back usually comes around 8-12 months; starting earlier is fine (AAP/HealthyChildren).
  const SIGNS = {
    milk: { w: 'Milk', g: 'meal', img: 'sign-milk', means: 'When {s} {want|wants} a feed.', how: 'Open and close one hand, like a gentle squeeze.', yt: 'U8Tw05j7X1M',
      today: [['sign-milk', 'Before a feed', 'Sign and say “milk” as you get ready.'], ['toy-books', 'In a book', 'Point to milk in a picture, then sign it.']] },
    more: { w: 'More', g: 'meal', img: 'sign-more', means: 'When {s} {want|wants} another bite or another turn.', how: 'Tap the fingertips of both hands together.', yt: '34CBy8zipZQ',
      today: [['sign-more', 'At meals', 'Ask “More?” before offering another bite.'], ['play-knock-stack', 'At playtime', 'Pause a favorite game, then sign and say “More?”']] },
    done: { w: 'All done', g: 'meal', img: 'sign-done', means: 'When {s’s} finished, with food or anything else.', how: 'Hold your hands up, palms in, and twist them out, back and forth.', yt: 'YEFNwQZo7Wg',
      today: [['sign-done', 'End of a meal', 'Sign “all done” as you wipe {p} hands.'], ['sign-bath', 'End of the bath', 'Sign it as you lift {o} out.']] },
    eat: { w: 'Eat', g: 'meal', img: 'sign-eat', means: 'When {s’s} hungry for food.', how: 'Bring your fingertips to your lips, a few times.', yt: '04FuU1RxG3E',
      today: [['sign-eat', 'Before meals', 'Sign “eat” as you sit {o} in the high chair.'], ['sign-more', 'At your meals', 'Sign it when you sit down to eat, too.']] },
    water: { w: 'Water', g: 'meal', img: 'sign-water', means: 'When {s} {want|wants} a sip.', how: 'Make a “W” with three fingers and tap your chin.', yt: 'lJIEmUvzG2M', from: 6,
      today: [['sign-water', 'With meals', 'Sign it as you offer sips from an open cup.'], ['sign-bath', 'In the bath', 'Sign it as you pour water over {p} toes.']] },
    sleep: { w: 'Sleep', g: 'day', img: 'sign-sleep', means: 'When it’s time for a nap or bed.', how: 'Draw an open hand down over your face, closing it at your chin.', yt: 'vjmcZ-m1R04',
      today: [['sign-sleep', 'Naps and bedtime', 'Sign it as you start your bedtime steps.'], ['books-hero', 'In a story', 'Sign it when someone in a book goes to sleep.']] },
    bath: { w: 'Bath', g: 'day', img: 'sign-bath', means: 'When it’s bath time.', how: 'Rub both fists up and down on your chest, like scrubbing.', yt: 'ucST0tij5VU',
      today: [['sign-bath', 'Before the bath', 'Sign it as you run the water.'], ['sign-done', 'After the bath', 'Sign “all done” as you wrap {o} up.']] },
    diaper: { w: 'Diaper', g: 'day', img: 'sign-diaper', means: 'When it’s time for a change.', how: 'At your hips, tap your first two fingers against your thumbs.', yt: 'qYSSRB0QR5s',
      today: [['sign-diaper', 'Changing time', 'Sign it as you lay {o} down.'], ['sign-diaper', 'Checking', 'Sign “diaper?” when you check if {s’s} wet.']] },
    help: { w: 'Help', g: 'day', img: 'sign-help', means: 'When {s’s} stuck and {need|needs} you.', how: 'Rest a thumbs-up fist on your flat palm, and lift both together.', yt: 'XM1nr6IkcBE',
      today: [['sign-help', 'Tricky lids', 'Sign “help?” before you open it together.'], ['play-toy-reach', 'Out of reach', 'Sign it as you bring a toy a little closer.']] },
    mom: { w: 'Mommy', g: 'people', img: 'sign-mom', means: 'For Mom, or to ask for her.', how: 'Open hand, and tap your thumb on your chin.', yt: 'n8Koe2GrmTU',
      today: [['sign-mom', 'Hello again', 'Sign it when Mom walks in.'], ['books-hero', 'In photos', 'Point to Mom in a photo, then sign it.']] },
    dad: { w: 'Daddy', g: 'people', img: 'sign-dad', means: 'For Dad, or to ask for him.', how: 'Open hand, and tap your thumb on your forehead.', yt: 'w0RFaCnsaxU',
      today: [['sign-dad', 'Hello again', 'Sign it when Dad walks in.'], ['books-hero', 'In photos', 'Point to Dad in a photo, then sign it.']] },
    book: { w: 'Book', g: 'play', img: 'toy-books', means: 'When {s} {want|wants} a story.', how: 'Palms together, then open them like a book.', yt: 'C0GlHQrp9LA',
      today: [['books-hero', 'Story time', 'Sign it before you open a book together.'], ['toy-books', 'Picking one', 'Hold up two books, and sign as {s} {choose|chooses}.']] },
    ball: { w: 'Ball', g: 'play', img: 'toy-ball', means: 'For a ball, or to play with one.', how: 'Curve both hands, and tap the fingertips together like holding a ball.', yt: 'hzDbSf_5J7Q',
      today: [['play-roll-ball', 'Rolling', 'Sign it, then roll the ball to {o}.'], ['toy-ball', 'Tidying up', 'Sign it as you put the ball away.']] },
    play: { w: 'Play', g: 'play', img: 'toy-cups', means: 'When {s} {want|wants} to play.', how: 'Make a “Y” with both hands (thumb and pinky out) and shake them gently.', yt: 'i97PA_UGApo',
      today: [['toy-cups', 'Before a game', 'Sign “play?” as you bring out a toy.'], ['play-knock-stack', 'Mid-game', 'Pause, sign it, and wait for {o} to ask for more.']] },
    dog: { w: 'Dog', g: 'play', img: 'sign-dog', means: 'When {s} {spot|spots} a dog.', how: 'Pat your thigh, then snap your fingers.', yt: 'bPJ5odCM20g',
      today: [['sign-dog', 'Out and about', 'Sign it when a dog walks by.'], ['toy-flap', 'In a book', 'Sign it when you find a dog in a book.']] }
  };
  const GROUPS = [['all', 'All'], ['meal', 'Mealtime'], ['day', 'Every day'], ['people', 'People'], ['play', 'Play']];
  const IMG = k => /^(play-|toy-|books-|sign-)/.test(k) ? `assets/dev/${k}.jpg?v=1` : `assets/${k}.jpg`;
  window.dzSignFilter = (el, g) => {
    const root = el.closest('.dz-signs'); if (!root) return;
    if (g != null) { root.dataset.g = g; root.querySelectorAll('.dz-chips button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === g))); }
    const q = (root.querySelector('.dz-find input').value || '').trim().toLowerCase(), cur = root.dataset.g || 'all';
    let n = 0; root.querySelectorAll('.dz-sign').forEach(t => { const on = (cur === 'all' ? (q ? true : !t.dataset.start) : t.dataset.g === cur) && (!q || t.dataset.w.includes(q)); t.hidden = !on; if (on) n++; });
    const none = root.querySelector('.dz-none'); if (none) none.hidden = n > 0;
  };
  const START = ['milk', 'more', 'done'];
  const signTile = (k, inGrid) => { const s = SIGNS[k]; return `<button class="dz-sign"${inGrid && START.includes(k) ? ' data-start="1" hidden' : ''} data-g="${s.g}" data-w="${s.w.toLowerCase()}" onclick="openPage('chg:Development:d:sign:${k}:'+(${inGrid ? "(this.closest('.dz-signs')||{dataset:{}}).dataset.g||'all'" : "'start'"}))"><span class="dz-sign-pic"><img src="${IMG(s.img)}" alt=""></span><b>${F(s.w)}</b></button>`; };
  function signsPage() {
        const inner = `<section class="dz-start"><h2>${F('Start with three')}</h2><p>${F('Use them every day. Tap one to watch the sign.')}</p><div class="dz-start-row">${START.map(k => signTile(k)).join('')}</div></section>`
      + `<section class="dz-signs" data-g="all"><h2 class="hub-h2">${F('More signs')}</h2><label class="dz-find"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg></span><input type="search" placeholder="${F('Find a sign')}" aria-label="${F('Find a sign')}" oninput="dzSignFilter(this)"></label>`
      + `<div class="dz-chips" role="group" aria-label="${F('Sign groups')}">${GROUPS.map(([g, l]) => `<button data-g="${g}" aria-pressed="${g === 'all'}" onclick="dzSignFilter(this,'${g}')">${F(l)}</button>`).join('')}</div>`
      + `<div class="dz-grid">${Object.keys(SIGNS).map(k => signTile(k, true)).join('')}</div><p class="dz-none" hidden>${F('No sign with that name yet.')}</p></section>`
      + `<h2 class="hub-h2">${F('What to expect')}</h2><div class="dz-expect">` + H().qa([['When will {s} sign back?', 'Around 8–12 months', (typeof earlyBday === 'function' && earlyBday() ? 'Often a little later for babies born early. ' : '') + 'Signing won’t slow down {p} talking.']]) + `</div>`
      + `<h2 class="hub-h2">${F('What helps')}</h2>` + hubIconSteps([['chat', 'Say it as you sign', '“More?”'], ['clock', 'Use it daily', 'At the same moments'], ['heart', 'Cheer {p} version', 'Even if it looks different']], 'Development', F('Say the word as you sign it, use it at the same moments every day, and cheer the baby’s version.'), false)
;
    return frame('Development', 'Baby signs', 'Give little hands a way to talk', 'Simple signs let {o} tell you what {s} {want|wants}, before the words come.', inner, `<span class="dev-area-head-art sf-head-art" aria-hidden="true">${hubArt('signs', 'Development')}</span>`);
  }
  // Each sign page as it was (header, video, how to sign it, try it today); Dec 1: swipe between the signs in the set
  // the parent tapped from (the three starters, a group like Mealtime, or all of them), like play ideas.
  const signCard = k => { const s = SIGNS[k];
    return `<article class="dvc-card" aria-label="${F(s.w)}"><div class="hub-detail-head dev-area-head ss-head" style="--area:${pal('Development').pale};--area-ink:${pal('Development').ink}"><span class="dev-area-head-art sf-head-art" aria-hidden="true">${hubArt('signs', 'Development')}</span><p class="hub-context">${F('Baby signs')}</p><h1>${F(s.w)}</h1><p class="hub-lead">${F(s.means)}</p></div>`
      + hubEmbed(s.yt, 'The sign for ' + s.w.toLowerCase(), 'Sign ’n Grow')
      + H().list('', [H().row({ icon: 'hand', cat: 'Development', title: 'How to sign it', sub: s.how })])
      + `<h2 class="hub-h2">${F('Try it today')}</h2><div class="dz-today">${s.today.map(([img, t, sub]) => `<div class="dz-today-row"><span class="dz-today-pic"><img src="${IMG(img)}" alt=""></span><span><b>${F(t)}</b><small>${F(sub)}</small></span></div>`).join('')}</div></article>`; };
  const signSet = set => { const keys = Object.keys(SIGNS); if (set === 'start') return START.slice();
    if (set && set !== 'all') { const g = keys.filter(k => SIGNS[k].g === set); if (g.length) return g; }
    return START.concat(keys.filter(k => !START.includes(k))); };
  function signPage(k, set) {
    if (!SIGNS[k]) return null;
    const list = signSet(set); if (!list.includes(k)) list.unshift(k);
    const idx = list.indexOf(k), n = list.length, back = `chg:Development:d:signs`;
    const all = `(typeof historyStack!=='undefined'&&historyStack[historyStack.length-1]==='${back}')?back():openPage('${back}')`;
    setTimeout(() => { const t = document.querySelector('#main .dvc-track'); if (t && window.dvcSync) { t.scrollLeft = idx * t.children[0].offsetWidth; dvcSync(t); } }, 0);
    return `<div class="quiet-category hub-page hub-detail dz-page dvc-page" data-overview="Development" data-ss="1" style="${yearTheme('Development')};--ss-bg:${pal('Development').pale};--ss-ink:${pal('Development').ink}">${detailPageTop('Development')}`
      + `<div class="dvc" data-i="-1"><div class="dvc-top"><p class="dvc-count">${F('Sign')} <b>${idx + 1}</b> ${F('of')} ${n}</p><button class="dvc-all" onclick="${all}">${F('All signs')} <span aria-hidden="true">×</span></button></div>`
      + `<div class="dvc-track" onscroll="dvcSync(this)">${list.map(signCard).join('')}</div>`
      + `<div class="dvc-nav"><button class="dvc-prev" onclick="dvcGo(this,-1)" aria-label="${F('Previous sign')}"><span aria-hidden="true">‹</span> ${F('Previous')}</button><span class="dvc-dots" aria-hidden="true">${list.map((_, j) => `<i${j === idx ? ' class="is-on"' : ''}></i>`).join('')}</span><button class="dvc-next" onclick="dvcGo(this,1)">${F('Next sign')} <span aria-hidden="true">›</span></button></div>`
      + `<p class="dvc-hint">${F('Swipe or tap to see another sign')}</p></div></div>`;
  }

  /* ---------------- Books to read together ---------------- */
  // AAP: read together from birth. What fits changes with age (AAP early literacy toolkit; HealthyChildren.org).
  const BOOKS = {
    2: { t: 'Your voice is the best part of any book', lead: '{S} can’t follow a story yet. Bold pictures and your voice hold {p} attention.',
      k: [['toy-cards', 'High-contrast', 'Bold, simple pictures'], ['book-rhymes', 'Rhymes and lullabies', 'Words you can sing'], ['toy-crinkle', 'Soft cloth books', 'Easy to hold close']],
      try: ['Hold it close', 'About 8–12 inches from {p} face, in a cuddle or at tummy time'] },
    4: { t: 'Books are for touching, too', lead: '{S} may grab, pat and mouth a book. That’s how {s} {explore|explores} it.',
      k: [['toy-crinkle', 'Cloth and crinkle', 'Safe to grab and chew'], ['book-faces', 'Little faces', 'Photos {s} loves to look at'], ['toy-cards', 'High-contrast', 'Still a favorite']],
      try: ['Let {o} hold it', 'Talk about the pictures while {s} {pat|pats} and {mouth|mouths} it'] },
    6: { t: 'Name what {s} {look|looks} at', lead: 'Point to a picture and say its name. Simple words build {p} language.',
      k: [['toy-books', 'Sturdy board books', 'Made for little hands'], ['book-faces', 'Little faces', 'Photos of other babies'], ['toy-crinkle', 'Touch and feel', 'Textures to explore']],
      try: ['Point and name', 'Say what’s in the picture, then help {o} turn the page'] },
    9: { t: 'Ask, then let {o} point', lead: '“Where’s the dog?” {S} may start to look for it, and soon point.',
      k: [['toy-flap', 'Lift-the-flap', 'A surprise behind each flap'], ['book-words', 'First words', 'One picture per page'], ['book-rhymes', 'Rhymes', 'The same words, again and again']],
      try: ['Ask, then wait', '“Where’s the ball?” Point together if {s} {doesn’t|doesn’t} yet'] },
    12: { t: 'Read the same book again and again', lead: 'Repeats help {o} learn words. Let {o} pick the book and turn the pages.',
      k: [['toy-flap', 'Lift-the-flap', 'Flaps {s} can open'], ['book-stories', 'Simple stories', 'Short, with repeats'], ['book-words', 'Point and name', 'Things {s} {know|knows}']],
      try: ['Read it again', 'Let {o} pick the book, as many times as {s} {ask|asks}'] }
  };
  function booksPage(ref) {
    const r = BOOKS[ref] ? ref : 6, b = BOOKS[r];
    const inner = `<figure class="dz-hero-photo"><img src="assets/dev/books-hero.jpg?v=1" alt="A parent reading a board book with a smiling baby on her lap"></figure>`
      + `<h2 class="hub-h2">${F('Great books for this age')}</h2><div class="dz-books">${b.k.map(([img, t, sub]) => `<div class="dz-book"><span class="dz-book-pic"><img src="assets/dev/${img}.jpg?v=1" alt=""></span><b>${F(t)}</b><small>${F(sub)}</small></div>`).join('')}</div>`
      + H().list('Try this', [H().row({ icon: 'book', cat: 'Development', title: b.try[0], sub: b.try[1] })])
      + H().note('Looking away or fussing means “enough for now.” Short and often works best.');
    return frame('Development', 'Books to read together', b.t, b.lead, inner);
  }

  /* ---------------- Can I still use this milk? ---------------- */
  // CDC: breast milk 4 hours on the counter (77°F or colder), 4 days in the fridge, freezer best within 6 months and
  // up to 12; thawed in the fridge, use within 24 hours; once warmed or at room temperature, within 2 hours; never
  // refreeze; leftovers within 2 hours after the feed. Formula: within 2 hours of making it and 1 hour from when the feed
  // starts; in the fridge, within 24 hours; toss what's left after a feed.
  // Built from Feeding's own bottle pages (pink header, Feeding toggle, "How long it keeps" tiles, pink notes).
  const MK = { kind: null, where: null, when: null, started: false };
  const X = () => window.__fdx || {};
  const famBr = () => { const x = X(); try { return x.isBreast() && (x.pumps() || x.stored() || x.formulaFam()); } catch (e) { return true; } };
  const famFm = () => { try { return X().formulaFam(); } catch (e) { return false; } };
  const WHERE = {
    breast: [['counter', 'On the counter', 'When was it pumped?', 'Keeps 4 hours'], ['fridge', 'In the fridge', 'When was it pumped?', 'Keeps 4 days'], ['freezer', 'In the freezer', 'When was it pumped?', 'Best within 6 months, OK up to 12'], ['thawed', 'Thawed in the fridge', 'When was it fully thawed?', 'Keeps 24 hours. Never refreeze'], ['warm', 'Warmed, or out of the fridge', 'When did you warm it or take it out?', 'Keeps 2 hours']],
    formula: [['out', 'Out since it was made', 'When was it made?', 'Keeps 2 hours'], ['fridge', 'In the fridge since it was made', 'When was it made?', 'Keeps 24 hours']] };
  const pad = n => String(n).padStart(2, '0');
  const localISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const tFmt = d => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(' AM', ' am').replace(' PM', ' pm');
  const dFmt = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const whenFmt = d => { const now = new Date(), t = new Date(now); t.setDate(now.getDate() + 1); const y = new Date(now); y.setDate(now.getDate() - 1);
    const day = d.toDateString() === now.toDateString() ? 'Today' : d.toDateString() === t.toDateString() ? 'Tomorrow' : d.toDateString() === y.toDateString() ? 'Yesterday' : dFmt(d);
    return `${day}, ${tFmt(d)}`; };
  // [tone, kicker, big line, small line]
  function milkVerdict() {
    const kind = MK.kind, w = MK.where, at = new Date(MK.when), now = new Date(), hrs = (now - at) / 36e5;
    if (isNaN(hrs)) return ['wait', 'Pick a time', 'When was it made?', 'The answer shows here.'];
    if (hrs < -0.1) return ['wait', 'Check the time', 'That’s still to come', 'Pick a time that’s already passed.'];
    if (MK.started) return kind === 'formula' ? ['soon', 'Already started', 'Finish within 1 hour', 'From when the feed started. Then toss what’s left.']
      : ['soon', 'Already started', 'Use within 2 hours', 'After {s} {finish|finishes} this feed. Then toss what’s left.'];
    const add = h => new Date(at.getTime() + h * 36e5);
    const left = lim => { const h = lim - hrs; return h >= 48 ? `About ${Math.round(h / 24)} days left` : h >= 1.5 ? `About ${Math.round(h)} hours left` : h >= 1 ? 'About 1 hour left' : `About ${Math.max(5, Math.round(h * 60 / 5) * 5)} minutes left`; };
    const ok = (lim, rule) => hrs <= lim ? ['ok', 'Yes, it’s good to use', `Until ${whenFmt(add(lim)).replace(/^(Today|Tomorrow)/, m => m.toLowerCase())}`, `${left(lim)}. Once {s} {start|starts} it, ${kind === 'formula' ? 'finish within 1 hour' : 'use it within 2 hours'}.`] : ['no', 'Time to toss it', 'Past its time', rule];
    if (kind === 'formula') return w === 'out' ? ok(2, 'Formula keeps 2 hours after it’s made. Once a feed starts, use it within 1 hour.') : ok(24, 'Formula keeps 24 hours in the fridge. Once a feed starts, use it within 1 hour.');
    if (w === 'counter') return ok(4, 'Fresh breast milk keeps 4 hours on the counter.');
    if (w === 'fridge') return ok(96, 'Breast milk keeps 4 days in the fridge.');
    if (w === 'freezer') return hrs <= 24 * 182 ? ['ok', 'Yes, it’s good to use', `Best by ${dFmt(add(24 * 182))}`, 'Frozen milk is best within 6 months, and OK up to 12. Thaw it in the fridge.']
      : hrs <= 24 * 365 ? ['ok', 'Yes, it’s still safe', `Until ${dFmt(add(24 * 365))}`, 'Past the best-by 6 months, but OK up to 12.'] : ['no', 'Time to toss it', 'Past 12 months', 'Frozen breast milk keeps up to 12 months.'];
    if (w === 'thawed') return ok(24, 'Thawed milk keeps 24 hours in the fridge. Never refreeze it.');
    return ok(2, 'Once warmed or at room temperature, breast milk keeps 2 hours.');
  }
  const KEEP = {
    breast: [['is-pink', '4 h', 'On the counter', 'Fresh, 77°F or cooler'], ['is-blue', '4 days', 'In the fridge', 'At the back, not the door'], ['is-green', '6 mo', 'In the freezer', 'Best by then, OK to 12']],
    formula: [['is-pink', '2 h', 'After mixing', 'At room temperature'], ['is-blue', '24 h', 'In the fridge', 'If chilled right away'], ['is-green', '1 h', 'Once a feed starts', 'Then toss what’s left']] };
  const pnote = (lead, t) => `<p class="fd-pnote is-plain"><b>${F(lead)}</b> ${F(t)}</p>`;
  function milkBody() {
    const kind = MK.kind, opts = WHERE[kind], cur = opts.find(o => o[0] === MK.where) || opts[0], v = milkVerdict(), when = new Date(MK.when);
    const mark = v[0] === 'ok' ? '<path d="M6 12.5l4 4 8-9"/>' : v[0] === 'no' ? '<path d="M7 7l10 10M17 7 7 17"/>' : '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>';
    return `<h2 class="hub-h2">${F('Where has it been?')}</h2><div class="dz-opts" role="radiogroup">${opts.map(([k, l, , keep]) => `<button role="radio" aria-checked="${k === cur[0]}" onclick="dzMilk('where','${k}')"><span><b>${F(l)}</b><small>${F(keep)}</small></span><i aria-hidden="true"></i></button>`).join('')}</div>`
      + `<h2 class="hub-h2">${F(cur[2])}</h2><label class="dz-when">${ic('calendar', 'Feeding', 1)}<span class="dz-when-v">${isNaN(when) ? F('Pick a time') : whenFmt(when)}</span><span class="dz-when-chev" aria-hidden="true">›</span><input type="datetime-local" value="${MK.when}" max="${localISO(new Date())}" aria-label="${F(cur[2])}" onchange="dzMilk('when',this.value)"></label>`
      + `<h2 class="hub-h2">${F('Has {s} already started this bottle?')}</h2><div class="fd-seg dz-fdseg is-2">${[['No', false], ['Yes', true]].map(([l, on]) => `<button aria-pressed="${MK.started === on}" onclick="dzMilk('started',${on})">${F(l)}</button>`).join('')}</div>`
      + `<section class="dz-ans is-${v[0]}" role="status"><span class="dz-ans-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${mark}</svg></span><div><small>${F(v[1])}</small><b>${F(v[2])}</b></div><p>${F(v[3])}</p></section>`
      + (kind === 'breast' && famFm() ? `<p class="fd-pnote dz-milkfoot"><b>${F('Mixed with formula?')}</b> ${F('Treat it like formula: finish within 1 hour once {s} {start|starts}.')}</p>` : `<p class="fd-pnote dz-milkfoot"><b>${F('Leftovers:')}</b> ${F('toss what’s left after a feed. Don’t save it for later.')}</p>`);
  }
  window.dzMilk = (k, val) => {
    if (k === 'kind') { MK.kind = val; MK.where = WHERE[val][1][0]; } else MK[k] = val;
    const box = document.getElementById('dz-milk'); if (box) box.innerHTML = milkBody();
    document.querySelectorAll('.dz-kind button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === MK.kind)));
  };
  function milkPage() {
    const br = famBr(), fm = famFm(), both = br && fm;
    if (!MK.kind || (MK.kind === 'breast' && !br) || (MK.kind === 'formula' && !fm)) { MK.kind = br ? 'breast' : 'formula'; MK.where = WHERE[MK.kind][1][0]; }
    if (!MK.when) MK.when = localISO(new Date(Date.now() - 36e5));
    const head = `<div class="dev-area-head ss-head" style="--area:#fbe4ec;--area-ink:#9b4766"><span class="dev-area-head-art sf-head-art">${hubArt('bottle', 'Feeding')}</span><p class="hub-context">${F('Bottles · Quick check')}</p><h1>${F('Can I still use this milk?')}</h1><p class="hub-lead">${F('Tell us how it was kept. The answer updates as you go.')}</p></div>`;
    const body = (both ? `<h2 class="hub-h2">${F('Which milk?')}</h2><div class="fd-seg dz-fdseg is-2 dz-kind">${[['breast', 'Breast milk'], ['formula', 'Formula']].map(([k, l]) => `<button data-k="${k}" aria-pressed="${MK.kind === k}" onclick="dzMilk('kind','${k}')">${F(l)}</button>`).join('')}</div>` : '') + `<div id="dz-milk">${milkBody()}</div>`;
    return `<div class="quiet-category hub-page hub-detail care-v2 fd-group dz-page" data-overview="Feeding" data-ss="1" style="${yearTheme('Feeding')};--ss-bg:#fbe4ec;--ss-ink:#9b4766">${detailPageTop('Feeding')}${head}<div class="care-tpl is-howto">${body}</div></div>`;
  }

  /* ---------------- Sleep: Example day / Plan today ---------------- */
  // The example days match Sleep's own (5-7 months: 9-10:15, 12:30-1:45, catnap 4:15-4:45, bed 7:15; 8-12 months:
  // 9:45-11, 2:15-3:30, bed 7:15). Awake times: about 2-2½ hours with three naps; 2½-4 with two, longest before bed.
  const DAY = {
    2: { naps: [['Nap 1', 9, 10.25], ['Nap 2', 12.5, 13.75], ['Catnap', 16.25, 16.75]], bed: 19.25, wins: [[2, 2.5], [2, 2.5], [2, 2.5], [2, 2.5]], len: [1.25, 1.25, 0.5] },
    3: { naps: [['Morning nap', 9.75, 11], ['Afternoon nap', 14.25, 15.5]], bed: 19.25, wins: [[2.5, 3], [3, 3.5], [3.5, 4]], len: [1.25, 1.25] } };
  const hm = h => { h = ((h % 24) + 24) % 24; let H = Math.floor(h), M = Math.round((h - H) * 60); if (M === 60) { H++; M = 0; } const ap = H >= 12 && H < 24 ? 'pm' : 'am', h12 = H % 12 || 12; return { t: `${h12}${M ? ':' + pad(M) : ''}`, ap, full: `${h12}:${pad(M)} ${ap}` }; };
  const one = h => { const x = hm(h); return `${x.t} ${x.ap}`; };
  const rng = (a, b) => { const x = hm(a), y = hm(b); return x.ap === y.ap ? `${x.t}–${y.t} ${y.ap}` : `${x.t} ${x.ap}–${y.t} ${y.ap}`; };
  const q = h => Math.round(h * 4) / 4;
  // Today's plan is remembered until midnight (one answer, not a sleep log), so the main page, Plan today and
  // "Awake already?" all show the same times.
  const PKEY = 'ahead.sleepPlan.v1', today = () => new Date().toDateString();
  const PLAN = (() => { try { const o = JSON.parse(localStorage.getItem(PKEY) || 'null'); if (o && o.d === today()) return o.P || {}; } catch (e) {} return {}; })();
  const savePlan = () => { try { localStorage.setItem(PKEY, JSON.stringify({ d: today(), P: PLAN })); } catch (e) {} };
  const planFor = v => { if (!PLAN[v]) { const D = DAY[v], now = new Date(), h = now.getHours() + now.getMinutes() / 60; let ev = 0, t = 7;
      D.naps.forEach((n, i) => { if (h >= n[2]) { ev = i + 1; t = n[2]; } }); PLAN[v] = { ev, t, short: false }; } return PLAN[v]; };
  const toInput = h => `${pad(Math.floor(h))}:${pad(Math.round((h % 1) * 60))}`;
  // One timeline component for both tabs: time on the left, a dot in the chart's colors, then the line.
  // kind: done | awake | nap | cat | night
  const tl = items => `<ol class="dz-tl">${items.map(([k, time, title, sub]) => `<li class="dz-k-${k}"><span class="dz-tl-time">${time.replace(/^(\d+) (am|pm)$/, '$1:00 $2')}</span><i aria-hidden="true">${k === 'done' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5l4 4 8-9"/></svg>' : ''}</i><span class="dz-tl-copy"><b>${F(title)}</b>${sub ? `<small>${F(sub)}</small>` : ''}</span></li>`).join('')}</ol>`;
  const napKind = n => n[0] === 'Catnap' ? 'cat' : 'nap';
  function planItems(v) {
    const D = DAY[v], P = planFor(v), items = [], cap = 20.25, at = [];
    items.push(['done', one(P.t), P.ev === 0 ? 'Up for the day' : `${D.naps[P.ev - 1][0]} ended`, P.ev && P.short ? 'A short one, so the next nap may come sooner' : '']);
    let t = P.t, late = false;
    for (let i = P.ev; i < D.naps.length; i++) {
      let [lo, hi] = D.wins[i];
      if (i === P.ev && P.ev > 0 && P.short) { hi = lo; lo = Math.max(lo - 0.5, 1.5); }
      const s0 = q(t + lo), s1 = q(t + hi), n = D.naps[i];
      if (n[0] === 'Catnap' && s0 > 17.25) { items.push(['cat', '—', 'Skip the catnap', 'It’s running late, so bedtime moves a little earlier instead']); late = true; break; }
      at.push([n[0], s0, s1]); items.push([napKind(n), one(s0), i === P.ev ? (n[0] === 'Catnap' ? 'Catnap' : 'Next nap') : n[0], `Between ${rng(s0, s1)}` + (n[0] === 'Catnap' ? ', for 30–45 minutes' : `, about ${D.len[i] === 1.25 ? '1–1½ hours' : '45 minutes'}`)]);
      t = (s0 + s1) / 2 + D.len[i];
    }
    const last = D.wins[D.wins.length - 1];
    let b0 = q(t + last[0]), b1 = q(t + last[1]);
    if (late) { b0 = 18.5; b1 = 19; }
    b0 = Math.min(b0, cap - 0.5); b1 = Math.min(Math.max(b1, b0), cap);
    // Never earlier than 6 pm: an early bedtime after short naps is fine (AAP), but not the late afternoon.
    if (b0 < 18) { b0 = 18; b1 = Math.max(b1, 18.5); }
    const early = b0 < D.bed - 0.2;
    at.push(['Bedtime', b0, b1]); items.push(['night', one(b0), 'Bedtime', `Between ${rng(b0, b1)}` + (early ? '. An earlier night is fine after short naps' : '')]);
    return { items, at, P };
  }
  function planBody(v) {
    const D = DAY[v], { items, P } = planItems(v);
    const evLabel = i => i === 0 ? 'Woke up' : v === 2 ? D.naps[i - 1][0] : ['Morning nap', 'Afternoon nap'][i - 1];
    const chips = [0, ...D.naps.map((_, i) => i + 1)].map(i => `<button aria-pressed="${i === P.ev}" onclick="dzPlan(${v},'ev',${i})">${F(evLabel(i))}</button>`).join('');
    return `<section class="dz-pin"><h2 class="hub-h2">${F('What just ended?')}</h2><div class="dz-sseg is-${D.naps.length + 1}">${chips}</div>`
      + `<h2 class="hub-h2">${F('At what time?')}</h2><label class="dz-when">${ic('clock', 'Sleep', 0)}<span class="dz-when-v">${one(P.t)}</span><span class="dz-when-chev" aria-hidden="true">›</span><input type="time" value="${toInput(P.t)}" aria-label="${F('At what time?')}" onchange="dzPlan(${v},'t',this.value)"></label>`
      + (P.ev > 0 ? `<h2 class="hub-h2">${F('How long was it?')}</h2><div class="dz-sseg">${[['Under 45 minutes', true], ['About usual', false]].map(([l, on]) => `<button aria-pressed="${P.short === on}" onclick="dzPlan(${v},'short',${on})">${F(l)}</button>`).join('')}</div>` : '')
      + `</section><h2 class="hub-h2">${F('The rest of today')}</h2><section class="dz-tlcard">${tl(items)}</section>`
      + `<div class="sv2-note"><i>${hubArt('eye', 'Sleep')}</i><p><b>${F('Watch {o}, not the clock.')}</b> ${F('Yawning, rubbing eyes or looking away means it’s time, even a little early.')}</p></div>`;
  }
  window.dzPlan = (v, k, val) => { const P = planFor(v);
    if (k === 'ev') { P.ev = +val; P.t = P.ev === 0 ? 7 : DAY[v].naps[P.ev - 1][2]; P.short = false; }
    else if (k === 't') { const [a, b] = String(val).split(':').map(Number); if (!isNaN(a)) P.t = a + (b || 0) / 60; }
    else P[k] = val;
    P.edited = 1; savePlan();
    const box = document.getElementById('dz-plan-' + v); if (box) box.innerHTML = planBody(v); };
  window.dzPlanBody = v => planBody(v);
  window.dzFmt = { one, rng };
  window.dzDay = DAY;
  window.dzPlanAt = v => planItems(v).at;
  window.dzPlanState = v => planFor(v);
  window.dzPlanSave = savePlan;
  window.dzTab = (btn, tab) => { const root = btn.closest('.dz-dayroot'); if (!root) return;
    root.querySelectorAll('.dz-seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === tab)));
    root.querySelectorAll('.dz-panel').forEach(p => { p.hidden = p.dataset.p !== tab; });
    root.querySelector('.dz-seg').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  function exampleCard(v) {
    const D = DAY[v], S = 7, E = 31, pct = h => ((h - S) / (E - S) * 100).toFixed(2);
    const segs = [], pts = [7, ...D.naps.flatMap(n => [n[1], n[2]]), D.bed];
    for (let i = 0; i < pts.length - 1; i++) segs.push([pts[i], pts[i + 1], i % 2 ? napKind(D.naps[(i - 1) / 2]) : 'awake']);
    segs.push([D.bed, E, 'night']);
    const bar = segs.map(([a, b, k]) => `<s class="is-${k}" style="left:${pct(a)}%;width:calc(${pct(b) - pct(a)}% - 3px)"></s>`).join('');
    const items = [['awake', '7:00 am', 'Wake up', ''], ...D.naps.map(n => [napKind(n), one(n[1]), n[0], `Until ${one(n[2])}`]), ['night', one(D.bed), 'Bedtime', 'Night sleep until morning']];
    return `<section class="dz-ex"><div class="dz-ex-bar" role="img" aria-label="${F('An example day and night: awake time, naps, then night sleep until morning.')}">${bar}</div>`
      + `<div class="dz-ex-axis"><span>7 am</span><span style="left:${pct(12)}%">${F('Noon')}</span><span style="left:${pct(19)}%">7 pm</span><span class="is-end">7 am</span></div>`
      + `<div class="dz-ex-key"><span><i class="is-awake"></i>${F('Awake')}</span><span><i class="is-nap"></i>${F('Nap')}</span><span><i class="is-night"></i>${F('Night')}</span></div>`
      + tl(items) + `</section>`;
  }
  const SEGIC = { ex: '<path d="M4 7h16M4 12h10M4 17h13"/>', plan: '<path d="M4 20l4-1 10-10-3-3L5 16l-1 4zM13 8l3 3"/>' };
  function dayTabs(v, html) {
    const i = html.indexOf('<div class="sv2">'); if (i < 0) return html;
    const head = html.slice(0, i), j = html.lastIndexOf('</div></div>');
    let body = html.slice(i + '<div class="sv2">'.length, j);
    body = body.replace(/<section class="sv2-vis">[\s\S]*?<\/section>/, '').replace(/<p class="sv2-foot">[\s\S]*?<\/p>/, '');
    const seg = `<div class="dz-seg" role="tablist" aria-label="${F('Example day or plan today')}">${[['ex', 'Example day', true], ['plan', 'Plan today', false]].map(([k, l, on]) => `<button role="tab" data-t="${k}" aria-pressed="${on}" aria-selected="${on}" onclick="dzTab(this,'${k}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SEGIC[k]}</svg>${F(l)}</button>`).join('')}</div>`;
    const diff = `<button class="dz-diff" onclick="dzTab(this,'plan')">${ic('calendar', 'Sleep', 3)}<span><b>${F('Today looks different?')}</b><small>${F('Plan the rest of today from {p} last nap')}</small></span><span class="hub-chev" aria-hidden="true">›</span></button>`;
    return head + `<div class="sv2 dz-dayroot">${seg}<div class="dz-panel" data-p="ex">${exampleCard(v)}${diff}${body}</div><div class="dz-panel" data-p="plan" hidden><div id="dz-plan-${v}">${planBody(v)}</div></div><p class="sv2-foot">${F('An example, not a fixed schedule.')}</p></div></div>`;
  }

  /* ---------------- Routes ---------------- */
  // Swipe decks hold one page per card: icons only need to differ within a card, not across the whole deck.
  if (window.hubDistinctIcons && !window.hubDistinctIcons.__dvc) { const orig = window.hubDistinctIcons;
    window.hubDistinctIcons = function (root = document.getElementById('main')) { const cards = root && root.querySelectorAll('.dvc-card');
      if (cards && cards.length) { cards.forEach(c => orig(c)); return; } return orig(root); };
    window.hubDistinctIcons.__dvc = 1; }
  const base = window.changesRoute;
  window.changesRoute = function (p, ...a) {
    const [, cat, screen, x, y] = String(p).split(':');
    if (cat === 'Development' && screen === 'd') {
      if (x === 'signs') return signsPage();
      if (x === 'sign') { const pg = signPage(y, String(p).split(':')[5]); if (pg) return pg; }
      if (x === 'books') return booksPage(Number(y) || (typeof devRef === 'function' ? devRef() : 6));
    }
    if (cat === 'Feeding' && screen === 'mock' && x === 'basics') return milkPage();
    const h = base.call(this, p, ...a);
    if (cat === 'Sleep' && screen === 'd' && x === 'day' && DAY[y] && typeof h === 'string') return dayTabs(Number(y), h);
    return h;
  };

  /* Feeding at a glance: one row under the tiles, for families who give bottles. */
  const P = X().P;
  if (P && P.dirD) { const prev = P.dirD; P.dirD = function (...a) { const h = prev.apply(this, a);
    if (typeof h !== 'string' || !(famBr() || famFm()) || h.includes('dz-milkrow')) return h;
    const k = h.indexOf('hub-glance'); if (k < 0) return h; const end = h.indexOf('</section>', k); if (end < 0) return h;
    const row = `<button class="dz-milkrow" onclick="openPage('chg:Feeding:mock:basics')">${ic('bottle', 'Feeding')}<b>${F('Can I still use this milk?')}</b><span class="hub-chev" aria-hidden="true">›</span></button>`;
    return h.slice(0, end) + row + h.slice(end); }; }
})();
