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
  const WAKE = m => { try { if ((typeof isCurrent !== 'function' || isCurrent()) && typeof chgStageIndex === 'function') { const i = chgStageIndex('Sleep'); if (SLEEP_WAKE[i]) return SLEEP_WAKE[i]; } } catch (e) {} return m < 2 ? '45–60 minutes' : m < 4 ? '1–1½ hours' : m < 7 ? '2–2½ hours' : '2½–4 hours'; };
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
    const toys = TOYS ? `<section class="dev-toys"><h2 class="hub-h2">${F('Toys that fit now')}</h2><p class="dev-toys-lead">${F(TOYS.lead)}</p>`
      + `<div class="dev-toy-grid">${TOYS.now.map(([img, t]) => `<div class="dev-toy"><img src="assets/dev/${img}.jpg?v=4" alt=""><b>${F(t)}</b></div>`).join('')}</div></section>` : '';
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
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a, b, c] = p.split(':');
    if ((cat === 'Development' || cat === 'Daily rhythm') && screen === 'd' && a === 'more') return ideasPage(devRef(Number(b)));
    // All milestones for an age, the four areas on one page (Nov 11). Each area opens its own page to mark what Maya does.
    if (cat === 'Development' && screen === 'd' && a === 'all') { const ref = DEV_STAGES[b] ? Number(b) : devRef(Number(b)), seen = window.devSkillSeen || (() => false), hb = window.hubBabyify || (x => x);
      const NAMES = { Social: 'Social and feelings', Talking: 'Talking and listening', Thinking: 'Thinking and learning', Movement: 'Movement' };
      const body = Object.keys(DEV_DOMAINS).map(d => { const L = DEVELOPMENT_DOMAINS[ref][d] || [], c = window.devTileColors ? devTileColors(d) : ['#f1ecfa', '#5b4f8a'];
        // Nov 24 (Development): each milestone gets the same "Seen it" pill as the area pages, and there are no loose links.
        return `<h2 class="hub-h2">${F(NAMES[d] || d)}</h2><div class="hub-card" style="padding:4px 16px">${L.map((l, i) => { const key = typeof journeySkillKey === 'function' ? journeySkillKey(l) : ''; return `<p style="display:flex;gap:10px;align-items:center;justify-content:space-between;margin:0;padding:10px 0;${i < L.length - 1 ? 'border-bottom:1px solid var(--line,#f0ebe8);' : ''}font-size:14.5px"><span>${hb(F(l))}</span>${seen(l) ? `<span class="hub-chip is-done" style="flex:none">${F('Seen')} ✓</span>` : `<button class="hub-seen" style="flex:none" onclick="hubSeen('${key}')">${F('Seen it')}</button>`}</p>`; }).join('')}</div>`; }).join('');
      return frame(`What Maya may do by ${ref === 12 ? '12 months' : ref + ' months'}`, 'All milestones', 'There’s no score to complete, and every baby gets there at their own pace.', body); }
    if (cat === 'Development' && screen === 'd' && a === 'move') return movePage(DEV_STAGES[b] ? Number(b) : devRef(Number(b)));
    if (cat === 'Development' && screen === 'd' && a === 'idea') return ideaPage(DEV_STAGES[b] ? Number(b) : devRef(Number(b)), c);
    return baseRoute(p);
  };
})();
