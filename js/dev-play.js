/* Ahead · Development & play: ideas as pictures, and skill photos and videos inside the app.
   Ideas to try together: four per stage, each a flat picture that opens a short how-to page.
   Each skill's CDC photo or video opens on the area page, so nobody leaves the app. */
(function () {
  const H = () => window.__hub;
  const F = s => H().F(s);
  const B = s => (window.hubBabyify || (x => x))(s);

  // Play text fixes: "them" that meant the toys, and plainer lines.
  const FIX = {
    'choose-two': { title: 'Which one does Maya want?' },
    'mirror-company': { extend: 'Make one expression in the mirror, then copy whatever face comes back.' },
    'two-hands': { explain: 'Turning one toy over gets both hands working together.' },
    'peek-face': { explain: 'Your face going away and coming back is the whole game, and it never gets old.' },
    'bang-two': { notice: 'Baby may tap the toys together, tap yours or explore each one on its own.' },
    'hidden-toy': { explain: 'Watching a toy disappear and finding it again is the whole fun of it.' },
    'empty-basket': { how: 'Put three large baby-safe toys in a shallow open basket. Let baby take the toys out, tip the basket or choose one to keep.' },
    'hello-wave': { explain: 'Waving the same way every time helps baby learn what a wave means.' },
    'stack-pair': { adapt: 'Hold the bottom block steady. Knocking the tower down is still play.' },
    'feed-teddy': { notice: 'Baby may bring the spoon near teddy or explore the spoon on {p} own.' },
    // Nov 24 (Development): steps and notes that each say something new, and ages that match the CDC lists.
    'pretend-cup': { how: 'Pretend to drink from an empty baby-safe cup. Then hand it to baby to play with or copy.', explain: 'Copying how you use everyday things is the start of make-believe.' },
    'stack-pair': { adapt: 'Hold the bottom block steady. Knocking the tower down is still play.', explain: 'Watching you stack is the first step. Knocking the tower down counts as play too.' },
    'easy-grip': { explain: 'Shaking a rattle shows baby their own hands can make a sound.', notice: 'A quick grab, a shake or just watching it all count.' },
    'bold-picture': { how: 'Hold a high-contrast picture 8–12 inches from baby’s face, about where your face is when you hold {o}. Keep it still and let {o} look.' },
    'ball-turns': { how: 'Sit close on the floor with baby supported as needed. Roll a large soft ball to baby, then wait for {o} to touch or push it back.', notice: 'Give it a slow count of five. Any touch is {p} turn, and you can roll it back for {o}.' },
    'sound-answer': { notice: 'Give {o} a slow count of five. Looking away is fine too: {s’s} taking a break.' },
    'song-listen': { explain: 'Short lines and quiet gaps give baby room to join in.', notice: 'Hold the pause a little longer than feels natural. A look or a kick counts.' },
    'empty-basket': { notice: 'Putting toys back in comes later. For now, out is the whole game.' },
    'supported-reach': { title: 'Reach while sitting', how: 'On the floor, hold baby around the chest and waist as needed. Put a toy just out to the side and let baby reach if {s} {want|wants}.' }
  };
  const all = () => { const o = {}; for (let m = 0; m <= 12; m++) { const x = playStageModel(m); [...(x.primary || []), ...(x.more || [])].forEach(a => { if (!o[a.id]) o[a.id] = a; }); } return o; };
  const ctxFor = a => Object.assign({}, (typeof PLAY_CONTEXT !== 'undefined' && PLAY_CONTEXT[a.id]) || {}, FIX[a.id] || {});
  const find = id => { const a = all()[id]; return a ? Object.assign({}, a, FIX[id] || {}) : null; };
  const stageIdeas = ref => (window.DEV_STAGE_IDEAS[ref] || []).map(find).filter(Boolean);
  // Nov 19: Ahead's own photos for play ideas (Canva), so tiles and idea pages match the rest of Development.
  const PHOTO = { 'expression': 'play-expression', 'bang-two': 'play-bang-two', 'toy-reach': 'play-toy-reach', 'cruise-toy': 'play-cruise-toy', 'close-face': 'play-close-face', 'chest-chat': 'play-chest-chat', 'bold-picture': 'play-bold-picture', 'song-listen': 'play-song-listen',
    'sound-answer': 'play-sound-answer', 'mirror-company': 'play-mirror-company', 'easy-grip': 'play-easy-grip', 'tummy-picture': 'play-tummy-picture', 'crinkle-book': 'play-crinkle-book',
    'two-hands': 'play-two-hands', 'peek-face': 'play-peekaboo', 'supported-reach': 'play-toy-beside-knee', 'floor-drum': 'play-floor-drum',
    'hidden-toy': 'play-hidden-toy', 'empty-basket': 'play-empty-basket', 'ball-turns': 'play-ball-turns', 'hello-wave': 'play-hello-wave',
    'put-in': 'play-put-in', 'pretend-cup': 'play-pretend-cup', 'stack-pair': 'play-stack-pair', 'action-book': 'play-action-book', 'two-baskets': 'play-two-baskets',
    // Nov 19: the six more ideas for each age.
    'smile-pause': 'play-smile-pause', 'change-chat': 'play-change-chat', 'book-voices': 'play-book-voices', 'outside-pause': 'play-outside-pause', 'slow-song': 'play-slow-song', 'floor-company': 'play-floor-company', 'sock-puppet': 'play-sock-puppet', 'page-pat': 'play-page-pat', 'barefoot-kicks': 'play-barefoot-kicks', 'lap-sway': 'play-lap-sway', 'follow-toy': 'play-follow-toy', 'touch-rhyme': 'play-touch-rhyme', 'mirror-faces': 'play-mirror-faces', 'roll-interest': 'play-roll-interest', 'rhyming-page': 'play-rhyming-page', 'leaf-watch': 'play-leaf-watch', 'sound-side': 'play-sound-side', 'feet-discovery': 'play-feet-discovery', 'lift-flap': 'play-lift-flap', 'knock-stack': 'play-knock-stack', 'peek-corner': 'play-peek-corner', 'roll-ball': 'play-roll-ball', 'song-pause': 'play-song-pause', 'spoon-bowl': 'play-spoon-bowl', 'feed-teddy': 'play-feed-teddy', 'open-close': 'play-open-close', 'body-song': 'play-body-song', 'follow-point': 'play-follow-point', 'stir-bowl': 'play-stir-bowl' };
  const photo = id => PHOTO[id] ? `<img class="dev-idea-photo" src="assets/dev/${PHOTO[id]}.jpg?v=9" alt="">` : '';
  const tile = (a, ref) => `<button class="dev-idea" onclick="openPage('chg:Development:d:idea:${ref}:${a.id}')"><span class="dev-idea-art">${photo(a.id) || devPlayArt(a.id)}</span><b>${F(B(a.title))}</b></button>`;

  // Try today, on the summary: two of the stage's ideas, a different pair each day, and the rest one tap away.
  window.devTodayCard = ref => {
    const list = stageIdeas(ref), d = Math.floor((typeof NOW !== 'undefined' ? NOW : new Date()) / 864e5), i = list.length ? d % list.length : 0;
    const two = list.length > 2 ? [list[i], list[(i + 1) % list.length]] : list;
    return `<section class="hub-card dev-awake"><span class="hub-card-head"><b>${F((typeof isCurrent !== 'function' || isCurrent()) && devRef(developmentMonth(actualMonth())) !== ref ? 'Ideas for this age' : 'Try today')}</b></span><div class="dev-ideas">${two.map(a => tile(a, ref)).join('')}</div>`
      // From 6 months: a few baby signs, so Maya can say what she wants before she has the words. One of the things to try, inside the same card.
      + `<button class="hub-link dev-more-link" onclick="openPage('chg:Development:d:more:${ref}')">${F('More ways to play')} ›</button></section>`;
  };
  // How long Maya is usually awake at a time, by the age the guides follow (adjusted age for babies born early). Same ranges as Sleep.
  // Awake time comes from Sleep, so the two tabs always give the same number: Sleep's stage for this baby
  // (three naps or two) when there is one, and the age otherwise.
  const SLEEP_WAKE = ['45–60 minutes', '1–1½ hours', '2–2½ hours', '2½–4 hours'];
  const WAKE = m => { try { if ((typeof isCurrent !== 'function' || isCurrent()) && typeof chgStageIndex === 'function') { const i = (window.sleepLegacy || (x => x))(chgStageIndex('Sleep')); if (SLEEP_WAKE[i]) return SLEEP_WAKE[i]; } } catch (e) {} return m < 2 ? '45–60 minutes' : m < 4 ? '1–1½ hours' : m < 7 ? '2–2½ hours' : '2½–4 hours'; };
  // On Movement, the idea that answers the big question of the age.
  const MOVE = {
    4: { id: 'tummy-picture', title: 'A picture at floor level', why: 'Turning to look is how rolling starts.', steps: ['During tummy time, prop a bold picture where Maya can see it.', 'Lie down facing {o} and talk about it.', 'Move it a little to one side so {s} turns to look.'] },
    6: { id: 'supported-reach', title: 'Reach while sitting', why: 'Reaching while sitting builds the balance {s} {need|needs} to sit on {p} own.', steps: ['Sit Maya on the floor, supported around {p} chest as needed.', 'Put a toy just out to {p} side.', 'Let {o} lean and reach for it.'] },
    9: { id: 'toy-reach', hero: 9, title: 'A toy just out of reach', why: 'A reason to move is all most babies need.', steps: ['Put a favorite toy on the floor, a little out of Maya’s reach.', 'Cheer {o} on as {s} scoots, rolls or crawls toward it.', 'If {s} gets frustrated, move it a bit closer.'] },
    12: { id: 'cruise-toy', hero: 12, title: 'Cruise to a toy', why: 'Stepping along furniture comes before first steps.', steps: ['Put a toy at the far end of a sturdy sofa or low table.', 'Let Maya hold on and step sideways to reach it.', 'Clear other toys off the floor so {s} doesn’t trip.'] }
  };
  const moveArt = mv => mv.hero ? (window.devHeroArt ? devHeroArt(mv.hero) : '') : devPlayArt(mv.id);
  // Nov 14: a play card's second line says what the game builds, the same line its page opens with.
  window.devIdeaExplain = id => { const a = find(id); return a ? (ctxFor(a).explain || a.why || '') : ''; };
  window.devMoveIdea = ref => MOVE[ref] ? Object.assign({}, MOVE[ref], { art: moveArt(MOVE[ref]) }) : null;

  // A skill's photo or video, opened on the page.
  // Nov 18: Ahead's own photos, in one style, for milestones a still photo shows well. Motion and sound milestones keep the CDC video.
  const OWN_PHOTO = { 'pushes-onto-elbows-during-tummy-time': 'm4-elbows', 'pushes-up-with-straight-arms-on-tummy': 'm6-straight-arms', 'reaches-to-grab-a-toy': 'm6-reaches', 'leans-on-hands-when-sitting': 'm6-leans-on-hands', 'knows-familiar-people': 'm6-familiar-people', 'closes-lips-to-show-they-don-t-want-more-food': 'm6-closes-lips', 'likes-looking-at-self-in-a-mirror': 'm6-mirror', 'puts-things-in-mouth-to-explore': 'm6-mouthing' };
  // Where each photo sits in its square frame (vertical %), so faces and the skill both stay in view.
  const OWN_POS = { 'm6-reaches': 0, 'm6-closes-lips': 30, 'm6-leans-on-hands': 40, 'm6-familiar-people': 0, 'm4-elbows': 55, 'm6-straight-arms': 50 };
  // The photo or video for a skill, as HTML (also used to show the first skill open on an area page).
  window.devMediaHTML = function (key, title) {
    const m = (typeof DEV_EXAMPLE_LINKS !== 'undefined' ? DEV_EXAMPLE_LINKS : {})[key];
    if (OWN_PHOTO[key]) return `<figure class="dev-photo is-own"><img src="assets/dev/${OWN_PHOTO[key]}.jpg?v=2" alt="${title || ''}" loading="lazy"></figure>`;
    if (m && m.type === 'video') { const id = (m.href.match(/[?&]v=([\w-]{11})/) || [])[1]; return id ? hubEmbed(id, title || 'What it looks like', 'CDC') : ''; }
    if (m) return `<figure class="dev-photo"><img src="${m.href}" alt="${title || ''}" loading="lazy"><figcaption>Photo · CDC</figcaption></figure>`;
    return '';
  };
  // Nov 28 (Yarden): a small picture for each milestone row: Ahead's own photo, the CDC photo, or the CDC video's still.
  window.devThumb = function (key) {
    const m = (typeof DEV_EXAMPLE_LINKS !== 'undefined' ? DEV_EXAMPLE_LINKS : {})[key];
    if (OWN_PHOTO[key]) return { src: `assets/dev/${OWN_PHOTO[key]}.jpg?v=2`, video: false, pos: OWN_POS[OWN_PHOTO[key]] };
    if (m && m.type === 'video') { const id = (m.href.match(/[?&]v=([\w-]{11})/) || [])[1]; return id ? { src: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`, video: true } : null; }
    if (m) return { src: m.href, video: false };
    return null;
  };
  window.devSeeIt = function (btn, key) {
    const box = btn.closest('.dev-skill').querySelector('.dev-media');
    if (!box) return;
    const open = !box.hidden;
    if (!open && !box.innerHTML) box.innerHTML = devMediaHTML(key, btn.dataset.title || '');
    if (!open && box.dataset.desc && !box.querySelector('.dev-desc')) box.insertAdjacentHTML('afterbegin', `<p class="dev-desc">${box.dataset.desc}</p>`);
    box.querySelectorAll('.hub-embed figcaption small').forEach(x => { x.textContent = 'Video · CDC'; });
    box.hidden = open;
    btn.setAttribute('aria-expanded', String(!open));
    btn.textContent = open ? 'See what it looks like' : 'Hide';
  };
  // Skills that are obvious from words alone don't get a photo or video; the one-line description is enough.
  const NO_MEDIA = new Set([]);   // Nov 18: every milestone shows something (sound milestones play the CDC clip, with audio)
  window.devSeeButton = (key, title) => (typeof DEV_EXAMPLE_LINKS !== 'undefined' && DEV_EXAMPLE_LINKS[key] && !NO_MEDIA.has(key)) ? `<button class="dev-see" aria-expanded="false" data-title="${title}" onclick="devSeeIt(this,'${key}')">See what it looks like</button>` : '';

  // An idea from a later stage than the baby's says so in its kicker, so it doesn't read as one for today.
  const ahead = ref => (typeof isCurrent !== 'function' || isCurrent()) && ref > devRef(developmentMonth(actualMonth())) ? ` · by ${ref} months` : '';
  function frame(title, context, lead, inner) {
    return `<div class="quiet-category hub-page hub-detail" data-overview="Development" style="${yearTheme('Development')}">${detailPageTop('Development')}<div class="hub-detail-head"><p class="hub-context">${F(context)}</p><h1>${F(title)}</h1>${lead ? `<p class="hub-lead">${F(lead)}</p>` : ''}</div>${inner}</div>`;
  }
  const MORE = { 2: ['smile-pause', 'change-chat', 'book-voices', 'outside-pause', 'slow-song', 'floor-company'], 4: ['sock-puppet', 'page-pat', 'barefoot-kicks', 'lap-sway', 'follow-toy', 'touch-rhyme'], 6: ['mirror-faces', 'roll-interest', 'rhyming-page', 'leaf-watch', 'sound-side', 'feet-discovery'], 9: ['lift-flap', 'knock-stack', 'peek-corner', 'roll-ball', 'song-pause', 'spoon-bowl'], 12: ['feed-teddy', 'open-close', 'body-song', 'put-in', 'follow-point', 'stir-bowl'] };
  function ideasPage(ref) {
    const live = typeof isCurrent !== 'function' || isCurrent(), m = live ? developmentMonth(actualMonth()) : ref, h = H();
    const lead = live && devRef(m) === ref ? `Maya is usually awake for ${WAKE(m)} at a time. Pick one idea that suits the moment.` : 'Pick one idea that suits the moment.';
    const pics = stageIdeas(ref), shown = new Set(pics.map(a => a.id));
    // Six more ideas per stage, picked for variety (a book, a song, outside, moving, everyday things), in one collapsed list.
    const extra = (MORE[ref] || []).filter(id => !shown.has(id)).map(find).filter(Boolean);
    const more = extra.filter(Boolean).length ? `<details class="dev-more-ideas"><summary><span>${F(`${extra.length} more ideas`)}</span><span class="faq-plus" aria-hidden="true">＋</span></summary><ul class="dev-more-list">${extra.filter(Boolean).map(a => `<li><button onclick="openPage('chg:Development:d:idea:${ref}:${a.id}')"><span>${F(B(a.title))}</span><span class="hub-chev" aria-hidden="true">›</span></button></li>`).join('')}</ul></details>` : '';
    const signs = false && ref >= 6 ? h.list('', [h.row({ icon: 'signs', cat: 'Development', title: 'Try a few baby signs', sub: 'More, eat, milk and all done', onclick: `openPage('chg:Development:d:signs')` })]) : '';
    // Nov 19 preview: toys that fit this age, what she's outgrown, and what isn't needed (AAP 2018 toys report;
    // Sosa 2016 on electronic toys; CPSC on crib toys at 5 months). Things Safety owns point to Safety.
    // Nov 19: toys that fit each age, and what's ready to put away (AAP toys report; vision milestones; CPSC on crib toys).
    // Nov 19 (review): toys that fit each age, with why they fit now. Nothing to throw out; the crib mobile lives in Safety.
    const TOYS = {
      2: { lead: 'Bold black-and-white shapes are easiest for {o} to see right now.', now: [['toy-cards', 'High-contrast cards'], ['toy-mat', 'Play mat'], ['toy-soft-rattle', 'Soft rattle']] },
      4: { lead: 'Now that {s} can grab, toys to hold and shake are the most fun.', now: [['toy-ring-rattle', 'Ring rattle'], ['toy-crinkle', 'Crinkle book'], ['toy-gym', 'Play gym']] },
      6: { lead: '{S} {reach|reaches}, {bang|bangs} and {mouth|mouths} everything, so pick toys that are safe to chew.', now: [['toy-rattle', 'Ball rattle'], ['toy-bowl', 'Pot and spoon'], ['toy-books', 'Board books']] },
      9: { lead: '{S’s} learning that things go in, out and under. Stacking and hiding toys fit now.', now: [['toy-cups', 'Stacking cups'], ['toy-ball', 'Soft ball'], ['toy-flap', 'Lift\u2011the\u2011flap books']] },
      12: { lead: '{S’s} cruising and copying you, so pushing and pretend play fit now.', now: [['toy-push', 'Push toy'], ['toy-sorter', 'Shape sorter'], ['toy-pretend', 'Cup, spoon and teddy']] } }[ref];
    // Nov 30 (Yarden): a bigger library per age, three shown and the rest one tap away, like the food guide.
    const MORE_TOYS = { 2: [['toy-mirror', 'Baby-safe mirror'], ['toy-clothbook', 'Black-and-white cloth book'], ['toy-mobile', 'Black-and-white mobile'], ['toy-wrist', 'Wrist rattles']],
      4: [['toy-teether', 'Teether'], ['toy-links', 'Linking rings'], ['toy-grabball', 'Easy-grab ball']],
      6: [['toy-softblocks', 'Soft blocks'], ['toy-bathcups', 'Bath cups'], ['toy-scarfbox', 'Scarf pull box'], ['toy-shaker', 'Shaker']],
      9: [['toy-roller', 'Rolling bell toy'], ['toy-popup', 'Pop-up toy'], ['toy-drum', 'Drum'], ['toy-balldrop', 'Ball drop box'], ['toy-rings', 'Stacking rings'], ['toy-busy', 'Busy board']],
      12: [['toy-woodblocks', 'Wooden blocks'], ['toy-crayons', 'Chunky crayons'], ['toy-puzzle', 'Knob puzzle'], ['toy-pull', 'Pull-along toy']] }[ref] || [];
    const allToys = TOYS ? TOYS.now.concat(MORE_TOYS) : [];
    const toyTile = ([img, t], i) => `<button class="dev-toy${i >= 3 ? ' fb-extra' : ''}" onclick="openPage('chg:Development:d:toy:${ref}:${img}')"><img src="assets/dev/${img}.jpg?v=4" alt=""><b>${F(t)}</b></button>`;
    const toys = TOYS ? `<section class="dev-toys fb-group"><h2 class="hub-h2">${F('Toys that fit now')}</h2><p class="dev-toys-lead">${F(TOYS.lead)}</p>`
      + `<div class="dev-toy-grid">${allToys.map(toyTile).join('')}</div>`
      + (allToys.length > 3 ? `<button class="fb-showall" onclick="this.closest('.fb-group').classList.add('is-open');this.remove()">${F(`Show all ${allToys.length} toys`)}</button>` : '') + `</section>` : '';
    return frame('A few minutes is plenty', `Play ideas · by ${ref} months`, lead, `<div class="dev-ideas is-grid">${pics.map(a => tile(a, ref)).join('')}</div>${more}` + H().note('Looking away or fussing is Maya’s way of saying “enough for now.”') + toys);
  }
  window.devPlayPhoto = id => PHOTO[id] || '';
  function movePage(ref) {
    const mv = window.devMoveIdea(ref), h = H();
    if (!mv) return ideasPage(ref);
    return frame(mv.title, 'Try this together' + ahead(ref), mv.why, (photo(mv.id) ? `<figure class="dev-idea-hero is-photo">${photo(mv.id)}</figure>` : `<figure class="dev-idea-hero">${mv.art}</figure>`) + h.steps(mv.steps));
  }
  // Dec 1 (Yarden's mockup): an idea opens in a swipeable deck of every idea for the age, so a parent can browse the
  // next one without going back. Native horizontal scroll-snap, with Previous / Next buttons and dots.
  const deckList = ref => { const pics = stageIdeas(ref), shown = new Set(pics.map(a => a.id)); return pics.concat((MORE[ref] || []).filter(id => !shown.has(id)).map(find).filter(Boolean)); };
  // Each card is the idea page exactly as it was (header, photo, steps, what to notice); only the swiping is new.
  function deckCard(a, ref) {
    const h = H(), ctx = ctxFor(a), steps = (typeof playInstructionSteps === 'function' ? playInstructionSteps(a.how) : [a.how]).map(s => B(s)), lead = B(ctx.explain || a.why || '');
    return `<article class="dvc-card" aria-label="${F(B(a.title))}"><div class="hub-detail-head"><p class="hub-context">${F('Ideas to try together' + ahead(ref))}</p><h1>${F(B(a.title))}</h1>${lead ? `<p class="hub-lead">${F(lead)}</p>` : ''}</div>`
      + (photo(a.id) ? `<figure class="dev-idea-hero is-photo">${photo(a.id)}</figure>` : devPlayArt(a.id) ? `<figure class="dev-idea-hero">${devPlayArt(a.id)}</figure>` : '') + h.steps(steps) + (ctx.notice ? h.tip('What to notice', B(ctx.notice)) : '') + `</article>`;
  }
  window.dvcGo = (btn, d) => { const root = btn.closest('.dvc'), t = root.querySelector('.dvc-track'), n = t.children.length, w = t.children[0].offsetWidth, i = Math.round(t.scrollLeft / w);
    const j = Math.max(0, Math.min(n - 1, i + d)); t.scrollTo({ left: j * w, behavior: 'smooth' }); };
  window.dvcSync = t => { const root = t.closest('.dvc'), n = t.children.length, i = Math.max(0, Math.min(n - 1, Math.round(t.scrollLeft / t.children[0].offsetWidth)));
    if (root.dataset.i === String(i)) return; root.dataset.i = i;
    root.querySelector('.dvc-count b').textContent = i + 1;
    root.querySelectorAll('.dvc-dots i').forEach((d, k) => d.classList.toggle('is-on', k === i));
    root.querySelector('.dvc-prev').disabled = i === 0; root.querySelector('.dvc-next').disabled = i === n - 1;
    [...t.children].forEach((c, k) => { c.setAttribute('aria-hidden', String(k !== i));
      // A video left playing on a card you swiped away from goes back to its poster.
      if (k !== i) c.querySelectorAll('.hub-embed iframe').forEach(f => { const m = /embed\/([^?]+)/.exec(f.src), fig = f.closest('.hub-embed'); if (!m || !fig || !window.hubEmbed) return; const d = document.createElement('div'); d.innerHTML = hubEmbed(m[1], (f.title || '').replace(/^Play video: /, ''), 'Sign ’n Grow'); fig.replaceWith(d.firstElementChild); }); }); };
  function ideaPage(ref, id) {
    const list = deckList(ref); let idx = list.findIndex(a => a.id === id);
    if (idx < 0) { const a = find(id); if (!a) return ideasPage(ref); list.unshift(a); idx = 0; }
    const n = list.length, more = `chg:Development:d:more:${ref}`;
    const all = `(typeof historyStack!=='undefined'&&historyStack[historyStack.length-1]==='${more}')?back():openPage('${more}')`;
    setTimeout(() => { const t = document.querySelector('#main .dvc-track'); if (t) { t.scrollLeft = idx * t.children[0].offsetWidth; dvcSync(t); } }, 0);
    return `<div class="quiet-category hub-page hub-detail dvc-page" data-overview="Development" style="${yearTheme('Development')}">${detailPageTop('Development')}`
      + `<div class="dvc" data-i="-1"><div class="dvc-top"><p class="dvc-count">${F('Play idea')} <b>${idx + 1}</b> ${F('of')} ${n}</p><button class="dvc-all" onclick="${all}">${F('All ideas')} <span aria-hidden="true">×</span></button></div>`
      + `<div class="dvc-track" onscroll="dvcSync(this)">${list.map(a => deckCard(a, ref)).join('')}</div>`
      + `<div class="dvc-nav"><button class="dvc-prev" onclick="dvcGo(this,-1)" aria-label="${F('Previous idea')}"><span aria-hidden="true">‹</span> ${F('Previous')}</button><span class="dvc-dots" aria-hidden="true">${list.map((_, k) => `<i${k === idx ? ' class="is-on"' : ''}></i>`).join('')}</span><button class="dvc-next" onclick="dvcGo(this,1)">${F('Next idea')} <span aria-hidden="true">›</span></button></div>`
      + `<p class="dvc-hint">${F('Swipe or tap to see another idea')}</p></div></div>`;
  }
  // Nov 30 (tester feedback: "I thought I'd be able to click the toys"): each toy opens a short page. Why it fits now,
  // how to play with it, and what to look for when you buy one (AAP toys report; CPSC small-parts rule).
  const TOY_PAGE = {
    'toy-cards': ['High-contrast cards', 'Bold black-and-white shapes are the easiest thing for a young baby to see.', ['Hold a card 8–12 inches from {p} face.', 'Move it slowly side to side, and watch {p} eyes follow.', 'Prop one beside {o} during tummy time.'], 'Thick card or fabric, with no small pieces. Swap them out when {s} {lose|loses} interest.'],
    'toy-mat': ['Play mat', 'A soft, flat space for tummy time and kicking on {p} back.', ['Lay {o} on {p} back, then on {p} tummy for a few minutes at a time.', 'Get down at {p} level and talk to {o}.', 'Put a toy just within reach to look at.'], 'A firm, flat mat on the floor. Never for sleep.'],
    'toy-soft-rattle': ['Soft rattle', 'A gentle sound helps {o} find where it’s coming from.', ['Shake it softly to one side, and wait for {o} to turn.', 'Try the other side.', 'Once {s} {grab|grabs}, put it in {p} hand.'], 'Light and soft, with no parts that come off.'],
    'toy-ring-rattle': ['Ring rattle', 'Easy to grab, and the sound rewards {o} for moving it.', ['Hold it near {p} hand so {s} can reach for it.', 'Let {o} bring it to {p} mouth. That’s how {s} {explore|explores}.', 'Shake it together, then pause.'], 'Too big to fit in {p} mouth, with no small parts.'],
    'toy-crinkle': ['Crinkle book', 'Soft pages make a sound when {s} {squeeze|squeezes} them.', ['Sit {o} on your lap and turn the pages slowly.', 'Name what you see on each page.', 'Let {o} grab and crinkle it.'], 'Fabric, washable, with stitched-on details rather than glued ones.'],
    'toy-gym': ['Play gym', 'Toys hanging just above {o} make reaching and kicking worth trying.', ['Lay {o} on {p} back under it.', 'Move one toy closer to {p} hand.', 'Swap the toys now and then to keep it new.'], 'Sturdy legs, and toys tied on tight. Take it away once {s} can pull up on it.'],
    'toy-rattle': ['Ball rattle', 'Easy to hold, safe to chew, and fun to bang and drop.', ['Hand it to {o} while {s} {sit|sits} with support.', 'Roll it gently and let {o} reach for it.', 'Shake it, then hide it under a cloth.'], 'Bigger than a toilet paper tube is wide, so it can’t be swallowed.'],
    'toy-bowl': ['Pot and spoon', 'Banging teaches cause and effect, and you already own it.', ['Give {o} a small pot and a wooden spoon.', 'Show {o} a bang, then wait for {p} turn.', 'Add a second spoon, or a lid.'], 'Light, unbreakable pots from your kitchen. Nothing heavy or sharp.'],
    'toy-books': ['Board books', 'Thick pages are easy to grab and turn, even when they’re chewed.', ['Sit together and point to the pictures.', 'Name things, and make the sounds.', 'Let {o} turn the pages, even backward.'], 'Thick card pages with rounded corners.'],
    'toy-cups': ['Stacking cups', 'In, out and under are big ideas right now, and cups are made for them.', ['Stack two or three, and let {o} knock them down.', 'Hide a small toy under one and lift it.', 'Nest them, then take them apart together.'], 'Smooth edges, BPA-free plastic or silicone. Bath-time cups work too.'],
    'toy-ball': ['Soft ball', 'Rolling it back and forth is an early way to take turns.', ['Sit facing {o}, legs apart, and roll it gently.', 'Cheer when {s} {push|pushes} it back.', 'Roll it a little out of reach to tempt crawling.'], 'Soft fabric or knit, too big to fit in {p} mouth.'],
    'toy-flap': ['Lift-the-flap books', 'Finding what’s hiding behind a flap is peekaboo in a book.', ['Ask “Where’s the bunny?” and lift the flap together.', 'Let {o} try lifting it.', 'Read the same one again and again.'], 'Board books with thick, sturdy flaps.'],
    'toy-push': ['Push toy', 'Something steady to lean on helps {o} practice walking.', ['Stand it in front of {o} once {s} can pull up.', 'Stay close the first few times.', 'Use it on flat floors, away from stairs.'], 'Wide and stable, with a weighted base. Skip seated baby walkers.'],
    'toy-sorter': ['Shape sorter', 'Fitting shapes into holes builds problem-solving and hand control.', ['Start with one shape and its hole.', 'Show {o}, then hand it over.', 'Add more shapes as {s} {get|gets} the idea.'], 'Chunky shapes, too big to fit in {p} mouth.'],
    'toy-mirror': ['Baby-safe mirror', 'Faces are {p} favorite thing to look at, including {p} own.', ['Stand it beside {o} during tummy time.', 'Point and say “Who’s that?”', 'Smile into it together.'], 'Shatterproof, with a soft frame. Never in the crib.'],
    'toy-clothbook': ['Black-and-white cloth book', 'Bold pictures {s} can see, on pages that are safe to grab and chew.', ['Hold it open 8–12 inches from {p} face.', 'Turn one page at a time, slowly.', 'Prop it up during tummy time.'], 'Fabric, washable, with stitched details.'],
    'toy-mobile': ['Black-and-white mobile', 'Bold shapes moving slowly overhead are just what {p} eyes can follow right now.', ['Hang it over the play mat, about a foot above {p} face.', 'Let it turn slowly while {s} {watch|watches}.', 'Lie beside {o} and talk about the shapes.'], 'Over the play mat, never the crib. Take it down once {s} can reach it.'],
    'toy-teether': ['Teether', 'Something safe to chew soothes gums and keeps {p} hands busy.', ['Hand it to {o} when {s’s} chewing on everything.', 'Chill it in the fridge, not the freezer.', 'Wash it after each use.'], 'Solid silicone or rubber. No gel-filled teethers or amber necklaces.'],
    'toy-links': ['Linking rings', 'Easy to grab, pass between hands and chew, and they clip onto the stroller.', ['Hand {o} one ring at a time.', 'Link two together and give a gentle tug.', 'Let {o} pass a ring from hand to hand.'], 'Big enough not to fit in {p} mouth. Never as a strap or necklace.'],
    'toy-grabball': ['Easy-grab ball', 'Holes all over make it easy for small hands to catch and hold.', ['Hold it out for {o} to reach.', 'Roll it slowly in front of {o}.', 'Let {o} shake and mouth it.'], 'Bigger than a toilet paper tube is wide, and flexible.'],
    'toy-softblocks': ['Soft blocks', 'Stacking and knocking down teach cause and effect, safely.', ['Stack two and let {o} knock them over.', 'Hand {o} one for each hand.', 'Bang two together.'], 'Soft and light, too big to fit in {p} mouth.'],
    'toy-bathcups': ['Bath cups', 'Pouring and watching water drip is science at bath time.', ['Pour water slowly over {p} hands.', 'Let {o} hold a cup and splash.', 'Stack them on the side of the tub.'], 'Holes in the bottom so they dry out. Stay within arm’s reach in the bath.'],
    'toy-scarfbox': ['Scarf pull box', 'Pulling a scarf out, and finding another, is a first taste of “hidden, then found.”', ['Tuck one scarf in, with a corner showing.', 'Let {o} pull, then cheer.', 'Stuff them back in together.'], 'Light cotton scarves. Play only while you’re watching, and put it away after.'],
    'toy-roller': ['Rolling bell toy', 'It jingles and rolls just out of reach, a good reason to crawl after it.', ['Roll it a little way in front of {o}.', 'Cheer as {s} {go|goes} after it.', 'Roll it back and forth together.'], 'Sealed, with the bell locked inside.'],
    'toy-drum': ['Drum', 'Banging makes noise {s} can control, and copying a beat is early turn-taking.', ['Tap a simple beat, then pause.', 'Let {o} have a turn.', 'Try loud, then soft.'], 'Short, rounded mallets. Ears like a quiet room, so keep it gentle.'],
    'toy-balldrop': ['Ball drop box', 'The ball goes in, disappears, then comes back: things still exist when hidden.', ['Drop the ball in and say “Where did it go?”', 'Point when it rolls out.', 'Hand {o} the ball.'], 'Balls too big to fit in {p} mouth.'],
    'toy-rings': ['Stacking rings', 'Taking rings off, then putting them back on, builds hand control step by step.', ['Start with the rings off and the post in front of {o}.', 'Show one ring going on, then hand one over.', 'Take them off together, one at a time.'], 'Big rings and a rounded post, too big to fit in {p} mouth.'],
    'toy-wrist': ['Wrist rattles', 'A soft jingle every time {s} {move|moves} helps {o} discover {p} own hands.', ['Slip one on {p} wrist or ankle.', 'Watch {o} notice the sound.', 'Swap sides after a while.'], 'Soft, with no parts that come off. Take them off for sleep.'],
    'toy-shaker': ['Shaker', 'Shaking it makes a sound, and {s} {learn|learns} {s} made it happen.', ['Shake it to a song.', 'Hand it over and wait.', 'Shake fast, then slow.'], 'Sealed, with a big rounded handle. Nothing loose inside that could come out.'],
    'toy-popup': ['Pop-up toy', 'Push, and something pops up: a big lesson in “I made that happen.”', ['Show {o} one button, then wait.', 'Cheer when it pops.', 'Push it back down together.'], 'Easy buttons, sturdy, with no small parts.'],
    'toy-busy': ['Busy board', 'Switches, doors and wheels are things {s} {see|sees} you use, at {p} size.', ['Show {o} one thing at a time.', 'Name it: “Open the door.”', 'Let {o} explore on {p} own.'], 'Parts fixed on firmly, no cords, no button batteries.'],
    'toy-woodblocks': ['Wooden blocks', 'Building and knocking down towers builds hand control and patience.', ['Build a tower of two or three.', 'Let {o} add one, or knock it down.', 'Line them up like a train.'], 'Smooth edges, safe paint, big enough not to be a choking risk.'],
    'toy-crayons': ['Chunky crayons', 'Scribbling is the first step to drawing, and {s’ll} love the marks {s} {make|makes}.', ['Tape paper to the table.', 'Show one scribble, then hand over the crayon.', 'Stay close, since crayons go in mouths.'], 'Chunky, non-toxic and made for under-3s.'],
    'toy-puzzle': ['Knob puzzle', 'Fitting a shape back in its spot is real problem-solving.', ['Start with one piece out.', 'Show where it goes, then let {o} try.', 'Name the shapes as you go.'], 'Big knobs that are firmly attached.'],
    'toy-pull': ['Pull-along toy', 'Something that follows {o} makes those first steps more fun.', ['Show {o} how it follows when you pull.', 'Let {o} pull it across the room.', 'Play only while you’re watching.'], 'A short cord, under 12 inches. Put it away after play.'],
    'toy-pretend': ['Cup, spoon and teddy', 'Copying what you do is the start of pretend play.', ['Pretend to feed the teddy.', 'Hand {o} the spoon and see what {s} {do|does}.', 'Give teddy a nap, a bath or a hug.'], 'A soft toy with stitched eyes, and a cup and spoon made for babies.']
  };
  function toyPage(ref, id) {
    const t = TOY_PAGE[id], h = H(); if (!t) return ideasPage(ref);
    return frame(t[0], `Toys that fit now · by ${ref} months`, t[1], `<figure class="dev-idea-hero is-photo fb-toy-hero"><img src="assets/dev/${id}.jpg?v=4" alt=""></figure>`
      + `<h2 class="hub-h2">${F('How to play')}</h2>` + h.steps(t[2]) + h.tip('What to look for', t[3]));
  }
  // Dec 22: shared with js/dev-library.js, which draws these pages now.
  window.DEV_PLAY = { ahead, file: id => `${PHOTO[id]}.jpg?v=9`, title: id => { const a = find(id); return a ? B(a.title) : ''; },
    awake: ref => { const live = typeof isCurrent !== 'function' || isCurrent(), m = live ? developmentMonth(actualMonth()) : ref; return live && devRef(m) === ref ? WAKE(m) : ''; } };
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a, b, c] = p.split(':');
    if ((cat === 'Development' || cat === 'Daily rhythm') && screen === 'd' && a === 'more') return ideasPage(DEV_STAGES[b] ? Number(b) : devRef(Number(b))); // Dec 21: b is a stage (2, 4, 6, 9, 12), so 9 is 6–8 months, not the next stage
    // All milestones for an age, the four areas on one page (Nov 11). Each area opens its own page to mark what Maya does.
    if (cat === 'Development' && screen === 'd' && a === 'all') { const ref = DEV_STAGES[b] ? Number(b) : devRef(Number(b)), seen = window.devSkillSeen || (() => false), hb = window.hubBabyify || (x => x);
      const NAMES = { Social: 'Social and feelings', Talking: 'Talking and listening', Thinking: 'Thinking and learning', Movement: 'Movement' };
      const body = Object.keys(DEV_DOMAINS).map(d => { const L = DEVELOPMENT_DOMAINS[ref][d] || [], c = window.devTileColors ? devTileColors(d) : ['#f1ecfa', '#5b4f8a'];
        // Nov 24 (Development): each milestone gets the same "Seen it" pill as the area pages, and there are no loose links.
        return `<h2 class="hub-h2">${F(NAMES[d] || d)}</h2><div class="hub-card" style="padding:4px 16px">${L.map((l, i) => { const key = typeof journeySkillKey === 'function' ? journeySkillKey(l) : ''; return `<p style="display:flex;gap:10px;align-items:center;justify-content:space-between;margin:0;padding:10px 0;${i < L.length - 1 ? 'border-bottom:1px solid var(--line,#f0ebe8);' : ''}font-size:16px"><span>${hb(F(l))}</span>${seen(l) ? `<span class="hub-chip is-done" style="flex:none">${F('Seen')} ✓</span>` : `<button class="hub-seen" style="flex:none" onclick="hubSeen('${key}')">${F('Seen it')}</button>`}</p>`; }).join('')}</div>`; }).join('');
      return frame(`What Maya may do by ${ref === 12 ? '12 months' : ref + ' months'}`, 'All milestones', 'There’s no score to complete, and every baby gets there at their own pace.', body); }
    if (cat === 'Development' && screen === 'd' && a === 'move') return movePage(DEV_STAGES[b] ? Number(b) : devRef(Number(b)));
    if (cat === 'Development' && screen === 'd' && a === 'toy') return toyPage(DEV_STAGES[b] ? Number(b) : devRef(Number(b)), c);
    if (cat === 'Development' && screen === 'd' && a === 'idea') return ideaPage(DEV_STAGES[b] ? Number(b) : devRef(Number(b)), c);
    return baseRoute(p);
  };
})();
