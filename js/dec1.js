/* Dec 1 (Yarden): Baby signs and Books to read together in Development, "Can I still use this milk?" in Feeding,
   and Example day / Plan today on Sleep's example-day pages. Loaded last, so it wraps the finished routes. */
(function () {
  const H = () => window.__hub, F = s => H().F(s);
  const pal = cat => (typeof YEAR_PALETTES !== 'undefined' && YEAR_PALETTES[cat]) || { bg: '#e5e0fc', pale: '#efedff', ink: '#625084' };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const frame = (cat, ctx, title, lead, inner, art) => `<div class="quiet-category hub-page hub-detail dz-page" data-overview="${cat}" data-ss="1" style="${yearTheme(cat)};--ss-bg:${pal(cat).pale};--ss-ink:${pal(cat).ink}">${detailPageTop(cat)}`
    + `<div class="hub-detail-head dev-area-head ss-head" style="--area:${pal(cat).pale};--area-ink:${pal(cat).ink}">${art || `<span class="dev-area-head-art sf-head-art" aria-hidden="true">${hubArt('book', cat)}</span>`}${ctx ? `<p class="hub-context">${F(ctx)}</p>` : ''}<h1>${F(title)}</h1>${lead ? `<p class="hub-lead">${F(lead)}</p>` : ''}</div>${inner}</div>`;
  const tip = (t, lead) => `<div class="dz-tip"><span aria-hidden="true">${hubArt('idea', 'Development')}</span><p>${lead ? `<b>${F(lead)}</b> ` : ''}${F(t)}</p></div>`;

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
  const signTile = (k, inGrid) => { const s = SIGNS[k]; return `<button class="dz-sign"${inGrid && START.includes(k) ? ' data-start="1" hidden' : ''} data-g="${s.g}" data-w="${s.w.toLowerCase()}" onclick="openPage('chg:Development:d:sign:${k}')"><span class="dz-sign-pic"><img src="${IMG(s.img)}" alt=""></span><b>${F(s.w)}</b></button>`; };
  function signsPage() {
        const inner = `<section class="dz-start"><h2>${F('Start with three')}</h2><p>${F('Use them every day, at the same moments.')}</p><div class="dz-start-row">${START.map(k => signTile(k)).join('')}</div><small>${F('Pictures show the word, not the sign. Tap one to watch it.')}</small></section>`
      + `<section class="dz-signs" data-g="all"><h2 class="hub-h2">${F('More signs')}</h2><label class="dz-find"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg></span><input type="search" placeholder="${F('Find a sign')}" aria-label="${F('Find a sign')}" oninput="dzSignFilter(this)"></label>`
      + `<div class="dz-chips" role="group" aria-label="${F('Sign groups')}">${GROUPS.map(([g, l]) => `<button data-g="${g}" aria-pressed="${g === 'all'}" onclick="dzSignFilter(this,'${g}')">${F(l)}</button>`).join('')}</div>`
      + `<div class="dz-grid">${Object.keys(SIGNS).map(k => signTile(k, true)).join('')}</div><p class="dz-none" hidden>${F('No sign with that name yet.')}</p></section>`
      + H().qa([['When will {s} sign back?', 'Around 8–12 months', (typeof earlyBday === 'function' && earlyBday() ? 'Babies born early often sign back a bit later. ' : '') + 'Signing won’t slow down {p} talking.']])
      + `<h2 class="hub-h2">${F('What helps')}</h2>` + hubIconSteps([['chat', 'Say it as you sign', '“More?”'], ['clock', 'Use it daily', 'At the same moments'], ['heart', 'Cheer {p} version', 'Even if it looks different']], 'Development', F('Say the word as you sign it, use the same moments every day, and cheer the baby’s version.'), false)
      + `<p class="hub-embed-credit">${F('Sign videos from Sign ’n Grow, by an ASL interpreter.')}</p>`;
    return frame('Development', 'Baby signs', 'Give little hands a way to talk', 'Simple signs let {o} tell you what {s} {want|wants}, before the words come.', inner, `<span class="dev-area-head-art sf-head-art" aria-hidden="true">${hubArt('signs', 'Development')}</span>`);
  }
  window.dzPlaySign = (btn, id) => { const box = btn.closest('.dz-video'); if (box) box.classList.add('is-playing'); hubPlay(btn, id, 0); };
  function signPage(k) {
    const s = SIGNS[k]; if (!s) return null;
    const art = `<span class="dev-area-head-art sf-head-art" aria-hidden="true">${hubArt('signs', 'Development')}</span>`;
    const inner = `<figure class="dz-video"><button class="hub-embed-poster dz-poster" data-yt="${s.yt}" onclick="dzPlaySign(this,'${s.yt}')" aria-label="${esc(F('Play video: the sign for ' + s.w.toLowerCase()))}" style="--thumb:url(https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg)"><span class="hub-embed-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5Z" fill="currentColor"/></svg></span><b>${F('Watch the sign')}</b></button></figure>`
      + `<p class="dz-how"><b>${F('How to sign it:')}</b> ${F(s.how)}</p>`
      + `<h2 class="hub-h2">${F('Try it today')}</h2><div class="dz-today">${s.today.map(([img, t, sub]) => `<div class="dz-today-row"><span class="dz-today-pic"><img src="${IMG(img)}" alt=""></span><span><b>${F(t)}</b><small>${F(sub)}</small></span></div>`).join('')}</div>`
      + tip('Say the word as you sign. No need for {o} to copy you yet.')
      + `<p class="hub-embed-credit">${F('Video: Sign ’n Grow.')} <a href="https://www.youtube.com/watch?v=${s.yt}" target="_blank" rel="noopener">${F('Open on YouTube ↗')}</a></p>`;
    return frame('Development', 'Baby signs', s.w, s.means, inner, art);
  }

  /* ---------------- Books to read together ---------------- */
  // AAP: read together from birth. What fits changes with age (AAP early literacy toolkit; HealthyChildren.org).
  const BOOKS = {
    2: { t: 'Your voice is the best part of any book', lead: '{S} can’t follow a story yet. Bold pictures and your voice hold {p} attention.',
      k: [['toy-cards', 'High-contrast', 'Bold, simple pictures'], ['book-rhymes', 'Rhymes and lullabies', 'Words you can sing'], ['toy-crinkle', 'Soft cloth books', 'Easy to hold close']],
      try: 'Hold the book about 8–12 inches from {p} face, in a cuddle or at tummy time.' },
    4: { t: 'Books are for touching, too', lead: '{S} may grab, pat and mouth a book. That’s how {s} {explore|explores} it.',
      k: [['toy-crinkle', 'Cloth and crinkle', 'Safe to grab and chew'], ['book-faces', 'Little faces', 'Photos {s} loves to look at'], ['toy-cards', 'High-contrast', 'Still a favorite']],
      try: 'Let {o} hold and pat the book while you talk about the pictures. A few minutes is plenty.' },
    6: { t: 'Name what {s} {look|looks} at', lead: 'Point to a picture and say its name. Simple words build {p} language.',
      k: [['toy-books', 'Sturdy board books', 'Made for little hands'], ['book-faces', 'Little faces', 'Photos of other babies'], ['toy-crinkle', 'Touch and feel', 'Textures to explore']],
      try: 'Point to a picture, say its name, and help {o} turn the page.' },
    9: { t: 'Ask, then let {o} point', lead: '“Where’s the dog?” {S} may start to look for it, and soon point.',
      k: [['toy-flap', 'Lift-the-flap', 'A surprise behind each flap'], ['book-words', 'First words', 'One picture per page'], ['book-rhymes', 'Rhymes', 'The same words, again and again']],
      try: 'Ask “Where’s the ball?” and wait a moment. Point together if {s} {doesn’t|doesn’t} yet.' },
    12: { t: 'Read the same book again and again', lead: 'Repeats help {o} learn words. Let {o} pick the book and turn the pages.',
      k: [['toy-flap', 'Lift-the-flap', 'Flaps {s} can open'], ['book-stories', 'Simple stories', 'Short, with repeats'], ['book-words', 'Point and name', 'Things {s} {know|knows}']],
      try: 'Let {o} choose the book, and read it as many times as {s} {ask|asks}.' }
  };
  function booksPage(ref) {
    const r = BOOKS[ref] ? ref : 6, b = BOOKS[r];
    const inner = `<figure class="dz-hero-photo"><img src="assets/dev/books-hero.jpg?v=1" alt="A parent reading a board book with a smiling baby on her lap"></figure>`
      + `<h2 class="hub-h2">${F('Great books for this age')}</h2><div class="dz-books">${b.k.map(([img, t, sub]) => `<div class="dz-book"><span class="dz-book-pic"><img src="assets/dev/${img}.jpg?v=1" alt=""></span><b>${F(t)}</b><small>${F(sub)}</small></div>`).join('')}</div>`
      + tip(b.try, 'Try this:')
      + H().note('Looking away or fussing means “enough for now.” Short and often works best.');
    return frame('Development', 'Books to read together', b.t, b.lead, inner);
  }

  /* ---------------- Can I still use this milk? ---------------- */
  // CDC: breast milk 4 hours on the counter (77°F or colder), 4 days in the fridge, freezer best within 6 months and
  // up to 12; thawed in the fridge, use within 24 hours; once warmed or at room temperature, within 2 hours; never
  // refreeze; leftovers within 2 hours after the feed. Formula: within 2 hours of making it and 1 hour from when the feed
  // starts; in the fridge, within 24 hours; toss what's left after a feed.
  const MK = { kind: null, where: null, when: null, started: false };
  const X = () => window.__fdx || {};
  const famBr = () => { const x = X(); try { return x.isBreast() && (x.pumps() || x.stored() || x.formulaFam()); } catch (e) { return true; } };
  const famFm = () => { try { return X().formulaFam(); } catch (e) { return false; } };
  const WHERE = {
    breast: [['counter', 'On the counter', 'When was it pumped?'], ['fridge', 'In the fridge', 'When was it pumped?'], ['freezer', 'In the freezer', 'When was it pumped?'], ['thawed', 'Thawed in the fridge', 'When was it fully thawed?'], ['warm', 'Warmed, or out of the fridge', 'When did you warm it or take it out?']],
    formula: [['out', 'Out since it was made', 'When was it made?'], ['fridge', 'In the fridge since it was made', 'When was it made?']] };
  const pad = n => String(n).padStart(2, '0');
  const localISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const tFmt = d => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const dFmt = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const until = d => { const now = new Date(); const same = d.toDateString() === now.toDateString(); const tmr = new Date(now); tmr.setDate(now.getDate() + 1);
    return same ? `until ${tFmt(d)} today` : d.toDateString() === tmr.toDateString() ? `until ${tFmt(d)} tomorrow` : `until ${dFmt(d)}, ${tFmt(d)}`; };
  function milkVerdict() {
    const kind = MK.kind, w = MK.where, at = new Date(MK.when), now = new Date(), hrs = (now - at) / 36e5;
    if (isNaN(hrs)) return ['wait', 'Pick a time', 'Then you’ll see the answer here.'];
    if (hrs < -0.1) return ['wait', 'That time hasn’t happened yet', 'Check the date and time.'];
    if (MK.started) return kind === 'formula'
      ? ['soon', 'Finish it within 1 hour', 'From when the feed started. Then toss what’s left.']
      : ['soon', 'Use it within 2 hours', 'After {s} {finish|finishes} this feed. Then toss what’s left.'];
    const add = h => new Date(at.getTime() + h * 36e5);
    const yes = (lim, sub) => hrs <= lim ? ['ok', 'Yes, it’s good to use.', sub || `Good ${until(add(lim))}.`] : null;
    if (kind === 'formula') return (w === 'out' ? yes(2, `Use it ${until(add(2))}, and within 1 hour once the feed starts.`) : yes(24, `Good ${until(add(24))}. Use it within 1 hour once the feed starts.`))
      || ['no', 'No, toss it.', w === 'out' ? 'Formula is good for 2 hours after it’s made.' : 'Formula in the fridge is good for 24 hours.'];
    if (w === 'counter') return yes(4) || ['no', 'No, toss it.', 'Fresh breast milk is good for 4 hours on the counter.'];
    if (w === 'fridge') return yes(96) || ['no', 'No, toss it.', 'Breast milk is good for 4 days in the fridge.'];
    if (w === 'freezer') return hrs <= 24 * 182 ? ['ok', 'Yes, it’s good to use.', 'Frozen milk is best within 6 months. Thaw it in the fridge.'] : hrs <= 24 * 365 ? ['ok', 'Yes, it’s still safe.', 'Up to 12 months is OK, though 6 months is best.'] : ['no', 'No, toss it.', 'Frozen breast milk keeps up to 12 months.'];
    if (w === 'thawed') return yes(24, `Good ${until(add(24))}. Don’t refreeze it.`) || ['no', 'No, toss it.', 'Thawed milk is good for 24 hours in the fridge.'];
    return yes(2) || ['no', 'No, toss it.', 'Once warmed or at room temperature, breast milk is good for 2 hours.'];
  }
  const GLANCE = {
    breast: [['clock', 'Counter', 'Up to 4 hours'], ['fridge', 'Fridge', 'Up to 4 days'], ['snow', 'Freezer', 'Best within 6 months, up to 12'], ['drop', 'Thawed', '24 hours in the fridge. Don’t refreeze'], ['bottle', 'Left after a feed', 'Within 2 hours']],
    formula: [['clock', 'Counter', '2 hours after making it'], ['fridge', 'Fridge', 'Up to 24 hours'], ['bottle', 'Left after a feed', 'Within 1 hour of starting, then toss it']] };
  function milkBody() {
    const kind = MK.kind, opts = WHERE[kind], cur = opts.find(o => o[0] === MK.where) || opts[0], v = milkVerdict();
    const icon = v[0] === 'ok' ? '<path d="M6 12.5l4 4 8-9"/>' : v[0] === 'no' ? '<path d="M7 7l10 10M17 7 7 17"/>' : '<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="8"/>';
    return `<div class="dz-mq"><label class="dz-mq-row"><span class="dz-mq-ic" aria-hidden="true">${hubArt('fridge', 'Feeding')}</span><span class="dz-mq-copy"><b>${F('Where has it been?')}</b><select onchange="dzMilk('where',this.value)">${opts.map(([k, l]) => `<option value="${k}"${k === cur[0] ? ' selected' : ''}>${F(l)}</option>`).join('')}</select></span></label>`
      + `<label class="dz-mq-row"><span class="dz-mq-ic" aria-hidden="true">${hubArt('calendar', 'Feeding')}</span><span class="dz-mq-copy"><b>${F(cur[2])}</b><input type="datetime-local" value="${MK.when}" max="${localISO(new Date())}" onchange="dzMilk('when',this.value)"></span></label>`
      + `<div class="dz-mq-row"><span class="dz-mq-ic" aria-hidden="true">${hubArt('bottle', 'Feeding')}</span><span class="dz-mq-copy"><b>${F('Has {s} already started this bottle?')}</b><span class="dz-yn" role="group">${[['No', false], ['Yes', true]].map(([l, on]) => `<button aria-pressed="${MK.started === on}" onclick="dzMilk('started',${on})">${F(l)}</button>`).join('')}</span></span></div></div>`
      + `<div class="dz-verdict is-${v[0]}" role="status"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></span><p><b>${F(v[1])}</b>${F(v[2])}</p></div>`
      + `<h2 class="hub-h2">${F('Storage at a glance')}</h2><div class="dz-glance">${GLANCE[kind].map(([i, l, t]) => `<div><span aria-hidden="true">${hubArt(i, 'Feeding')}</span><b>${F(l)}</b><small>${F(t)}</small></div>`).join('')}</div>`
      + (kind === 'breast' ? `<div class="dz-notes">${famFm() ? `<p><b>${F('Mixed bottle?')}</b> ${F('Treat it like formula: within 1 hour once {s} {start|starts}.')}</p>` : ''}<p><b>${F('Adding to stored milk?')}</b> ${F('Cool the fresh milk in the fridge first.')}</p></div>` : '');
  }
  window.dzMilk = (k, val) => {
    if (k === 'kind') { MK.kind = val; MK.where = WHERE[val][1][0]; }
    else MK[k] = val;
    const box = document.getElementById('dz-milk'); if (box) box.innerHTML = milkBody();
    document.querySelectorAll('.dz-kind button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === MK.kind)));
  };
  function milkPage() {
    const br = famBr(), fm = famFm(), both = br && fm;
    if (!MK.kind || (MK.kind === 'breast' && !br) || (MK.kind === 'formula' && !fm)) { MK.kind = br ? 'breast' : 'formula'; MK.where = WHERE[MK.kind][1][0]; }
    if (!MK.when) { const d = new Date(Date.now() - 2 * 36e5); MK.when = localISO(d); }
    const inner = (both ? `<div class="dz-kind" role="group" aria-label="${F('Which milk?')}">${[['breast', 'Breast milk'], ['formula', 'Formula']].map(([k, l]) => `<button data-k="${k}" aria-pressed="${MK.kind === k}" onclick="dzMilk('kind','${k}')">${F(l)}</button>`).join('')}</div>` : '')
      + `<div id="dz-milk">${milkBody()}</div>`
      + `<h2 class="hub-h2">${F('Warming a bottle')}</h2>` + hubIconSteps([['drop', 'Set it in warm water', br ? 'Or a bottle warmer. Frozen? Thaw it in the fridge first' : 'Or a bottle warmer'], ['bottle', 'Swirl', br ? 'To mix the fat back in' : 'To mix it'], ['hand', 'Test it on your wrist', 'Warm, not hot']], 'Feeding', F('Set it in warm water, swirl, and test it on your wrist.'), true)
      + `<div class="dz-notes"><p><b>${F('Skip the microwave.')}</b> ${F('It heats unevenly. Cold or room temperature is fine too.')}</p></div>`;
    return frame('Feeding', 'Bottles', 'Can I still use this milk?', 'Tell us how it was kept for a quick, clear answer.', inner, `<span class="dev-area-head-art sf-head-art" aria-hidden="true">${hubArt('fridge', 'Feeding')}</span>`);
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
  const PLAN = {};
  const planFor = v => { if (!PLAN[v]) { const D = DAY[v], now = new Date(), h = now.getHours() + now.getMinutes() / 60; let ev = 0, t = 7;
      D.naps.forEach((n, i) => { if (h >= n[2]) { ev = i + 1; t = n[2]; } }); if (ev === D.naps.length) { ev = D.naps.length; t = D.naps[ev - 1][2]; } PLAN[v] = { ev, t, edit: false }; } return PLAN[v]; };
  const evName = (v, i) => i === 0 ? 'Woke up for the day' : `${DAY[v].naps[i - 1][0]} just ended`;
  const toInput = h => `${pad(Math.floor(h))}:${pad(Math.round((h % 1) * 60))}`;
  function planBody(v) {
    const D = DAY[v], P = planFor(v), rows = [];
    let t = P.t;
    for (let i = P.ev; i < D.naps.length; i++) {
      const [lo, hi] = D.wins[i], start = t + (lo + hi) / 2, end = start + D.len[i];
      if (i === P.ev) rows.push(['crib', i === D.naps.length - 1 && v === 2 ? 'Catnap' : 'Next nap', `Around ${rng(q(t + lo), q(t + hi))}`]);
      else if (D.naps[i][0] === 'Catnap') rows.push(['crib', 'Catnap', start > 17.25 ? 'Running late? Skip it, and move bedtime earlier' : `Around ${one(q(start))}, for 30–45 minutes`]);
      else rows.push(['crib', D.naps[i][0], `Around ${one(q(start))}, if the last one goes as usual`]);
      if (D.naps[i][0] === 'Catnap' && start > 17.25 && i !== P.ev) { t = t; break; }
      t = end;
    }
    const last = D.wins[D.wins.length - 1], bedLo = q(t + last[0]), bedHi = q(t + last[1]);
    rows.push(['moon', 'Bedtime', P.ev === D.naps.length ? `Around ${rng(Math.min(bedLo, 20), Math.min(bedHi, 20.5))}` : `Around ${rng(Math.min(bedLo, 20), Math.min(bedHi, 20.5))}, after the last nap`]);
    const evOpts = [0, ...D.naps.map((_, i) => i + 1)].map(i => `<option value="${i}"${i === P.ev ? ' selected' : ''}>${F(evName(v, i))}</option>`).join('');
    return `<section class="dz-where"><h3>${F('Where are you in the day?')}</h3>`
      + (P.edit ? `<div class="dz-where-edit"><select aria-label="${F('What just happened')}" onchange="dzPlan(${v},'ev',this.value)">${evOpts}</select><input type="time" aria-label="${F('At what time')}" value="${toInput(P.t)}" onchange="dzPlan(${v},'t',this.value)"><button onclick="dzPlan(${v},'edit',false)">${F('Done')}</button></div>`
        : `<div class="dz-where-now"><span aria-hidden="true">${hubArt('sun', 'Sleep')}</span><span><b>${F(evName(v, P.ev))}</b><small>${one(P.t)}</small></span><button onclick="dzPlan(${v},'edit',true)">${F('Edit')}</button></div>`)
      + `</section><section class="dz-rest"><h3>${F('The rest of today')}</h3>${rows.map(([i, t, s]) => `<div class="dz-rest-row"><span aria-hidden="true">${hubArt(i, 'Sleep')}</span><span><b>${F(t)}</b><small>${F(s)}</small></span></div>`).join('')}</section>`
      + `<div class="dz-change"><b>${F('Plans change. That’s okay.')}</b><p>${F('Follow {p} sleepy cues rather than the clock.')}</p></div>`;
  }
  window.dzPlan = (v, k, val) => { const P = planFor(v);
    if (k === 'ev') { P.ev = +val; P.t = P.ev === 0 ? 7 : DAY[v].naps[P.ev - 1][2]; }
    else if (k === 't') { const [a, b] = String(val).split(':').map(Number); if (!isNaN(a)) P.t = a + (b || 0) / 60; }
    else P[k] = val;
    const box = document.getElementById('dz-plan-' + v); if (box) box.innerHTML = planBody(v); };
  window.dzTab = (btn, tab) => { const root = btn.closest('.dz-dayroot'); if (!root) return;
    root.querySelectorAll('.dz-seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === tab)));
    root.querySelectorAll('.dz-panel').forEach(p => { p.hidden = p.dataset.p !== tab; });
    if (tab === 'plan') root.querySelector('.dz-seg').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  function exampleCard(v) {
    const D = DAY[v], S = 7, E = 31, pct = h => ((h - S) / (E - S) * 100).toFixed(2);
    const segs = [], pts = [7, ...D.naps.flatMap(n => [n[1], n[2]]), D.bed];
    for (let i = 0; i < pts.length - 1; i++) segs.push([pts[i], pts[i + 1], i % 2 ? (D.naps[(i - 1) / 2][0] === 'Catnap' ? 'cat' : 'nap') : 'awake']);
    segs.push([D.bed, E, 'night']);
    const bar = segs.map(([a, b, k]) => `<s class="is-${k}" style="left:${pct(a)}%;width:calc(${pct(b) - pct(a)}% - 3px)"></s>`).join('');
    const rows = [['sun', 'Wake up', '7:00 am'], ...D.naps.map(n => ['crib', n[0], rng(n[1], n[2])]), ['moon', 'Bedtime', hm(D.bed).full]];
    return `<section class="dz-ex"><div class="dz-ex-top"><span style="left:${pct((D.naps[0][1] + D.naps[D.naps.length - 1][2]) / 2)}%">${F('Naps')}</span><span style="left:${pct((D.bed + E) / 2)}%">${F('Night sleep')}</span></div>`
      + `<div class="dz-ex-bar" role="img" aria-label="${F('An example day and night: awake time, naps, then night sleep until morning.')}">${bar}</div>`
      + `<div class="dz-ex-axis"><span>7 am</span><span style="left:${pct(12)}%">${F('Noon')}</span><span style="left:${pct(19)}%">7 pm</span><span class="is-end">7 am</span></div>`
      + `<div class="dz-ex-key"><span><i class="is-awake"></i>${F('Awake')}</span><span><i class="is-nap"></i>${F('Nap')}</span><span><i class="is-night"></i>${F('Night')}</span></div>`
      + `<div class="dz-ex-rows">${rows.map(([i, t, s]) => `<div><span aria-hidden="true">${hubArt(i, 'Sleep')}</span><span><b>${F(t)}</b><small>${s}</small></span></div>`).join('')}</div></section>`;
  }
  function dayTabs(v, html) {
    const i = html.indexOf('<div class="sv2">'); if (i < 0) return html;
    const head = html.slice(0, i), j = html.lastIndexOf('</div></div>');
    let body = html.slice(i + '<div class="sv2">'.length, j);
    body = body.replace(/<section class="sv2-vis">[\s\S]*?<\/section>/, '').replace(/<p class="sv2-foot">[\s\S]*?<\/p>/, '');
    const seg = `<div class="dz-seg" role="group" aria-label="${F('Example day or plan today')}"><button data-t="ex" aria-pressed="true" onclick="dzTab(this,'ex')">${F('Example day')}</button><button data-t="plan" aria-pressed="false" onclick="dzTab(this,'plan')">${F('Plan today')}</button></div>`;
    const diff = `<section class="dz-diff"><b>${F('Your day looks a little different?')}</b><p>${F('Adjust the example around {p} actual wake-up or last nap.')}</p><button onclick="dzTab(this,'plan')">${F('Make it work for today')} <span aria-hidden="true">›</span></button></section>`;
    return head + `<div class="sv2 dz-dayroot">${seg}<div class="dz-panel" data-p="ex">${exampleCard(v)}${body}${diff}</div><div class="dz-panel" data-p="plan" hidden><div id="dz-plan-${v}">${planBody(v)}</div></div><p class="sv2-foot">${F('An example, not a fixed schedule.')}</p></div></div>`;
  }

  /* ---------------- Routes ---------------- */
  const base = window.changesRoute;
  window.changesRoute = function (p, ...a) {
    const [, cat, screen, x, y] = String(p).split(':');
    if (cat === 'Development' && screen === 'd') {
      if (x === 'signs') return signsPage();
      if (x === 'sign') { const pg = signPage(y); if (pg) return pg; }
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
    const row = `<button class="dz-milkrow" onclick="openPage('chg:Feeding:mock:basics')"><span aria-hidden="true">${hubArt('bottle', 'Feeding')}</span><b>${F('Can I still use this milk?')}</b><span class="hub-chev" aria-hidden="true">›</span></button>`;
    return h.slice(0, end) + row + h.slice(end); }; }
})();
