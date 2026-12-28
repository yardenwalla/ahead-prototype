/* Ahead · Development's libraries, Dec 22: Play ideas, Toys, Books and All milestones, in the story pages' look and voice.
   d:more:<ref> all ten play ideas, grouped by moment · d:idea:<ref>:<id> the swipe deck · d:toys:<ref> its own page (was the
   bottom of Play ideas) · d:toy:<ref>:<id> · d:books:<ref> · d:all:<ref>.
   Built from window.DVST (js/dev-stories.js) and window.DEV_PLAY (js/dev-play.js). Copy uses {s}/{o}/{p} pronoun tokens. */
(function () {
  const S = () => window.DVST, P = () => window.DEV_PLAY, K = () => window.DVX_KIT;
  const F = s => K().F(s);
  const D = 'assets/dev/', INK = '#584684';
  const AGE = { 2: 'Newborn', 4: '2–3 months', 6: '4–5 months', 9: '6–8 months', 12: '9–11 months' };
  const go = r => `openPage('${r}')`;
  const draw = b => `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
  const BLOCKS = draw('<rect x="32" y="8" width="30" height="30" rx="5" fill="#fff"/><rect x="14" y="40" width="30" height="30" rx="5" fill="#fdeee6"/><rect x="50" y="40" width="30" height="30" rx="5" fill="#fff"/><circle cx="47" cy="23" r="5"/><path d="M29 49v12M23 55h12M60 60l5-10 5 10Z"/>');
  const BOOK = draw('<path fill="#fff" d="M48 22C38 13 24 12 12 15v48c12-3 26-2 36 7Z"/><path fill="#fdeee6" d="M48 22c10-9 24-10 36-7v48c-12-3-26-2-36 7Z"/><path d="M22 28c5-1 10 0 15 3M22 39c5-1 10 0 15 3"/>');
  const good = (art, h, p, link) => `<section class="card mint feature"><div class="spot">${art}</div><div class="copy"><div class="eyebrow">GOOD TO KNOW</div><h2>${F(h)}</h2><p>${F(p)}</p>${link ? K().link(link) : ''}</div></section>`;
  const steps = (h, l) => `<section class="card"><h2>${F(h)}</h2><ol class="dvl-steps">${l.map((t, i) => `<li><i class="c${i % 3}">${i + 1}</i><span>${F(t)}</span></li>`).join('')}</ol></section>`;
  const picks = (l, three) => `<div class="tiles dvl-picks${three ? ' three' : ''}">${l.map(([src, t, on]) => `<button class="t" onclick="${on}"><img src="${D + src}" alt="" loading="lazy"><b>${F(t)}</b></button>`).join('')}</div>`;

  /* ---------- Play ideas ---------- */
  // Every idea in view, sorted by the moment it suits. Hero lines: [headline, photo, focus].
  // Dec 22 (Yarden: "too many of the same cards, it looks like a giant list"): the page answers "He's awake. Now what?" by asking
  // one thing back, how he's feeling, and showing four ideas for it. The first is the photo; the rest are three short rows.
  // An idea can suit two moods. All ten appear at every age. tip = one new thought per age, never the same one twice.
  const PLAY = {
    2: { h: 'You’re {p} favorite toy.', lead: 'A minute or two of this is a lot.', tip: ['clock', '{Have|Has} {s} had enough?', 'Looking away or fussing means “enough for now.”'], g: [
      ['Wide awake', 'eye', ['close-face', 'smile-pause', 'bold-picture', 'floor-company']],
      ['Cuddly', 'heart', ['chest-chat', 'book-voices', 'song-listen', 'slow-song']],
      ['Busy day', 'clock', ['change-chat', 'outside-pause', 'song-listen', 'smile-pause']]] },
    4: { h: 'Now {s} {play|plays} back.', lead: 'Catch {o} fed and rested.', tip: ['smile', 'The same game again?', 'Great. Knowing what comes next is part of the fun for {o}.'], g: [
      ['Wiggly', 'foot', ['barefoot-kicks', 'easy-grip', 'follow-toy', 'touch-rhyme']],
      ['Curious', 'eye', ['crinkle-book', 'mirror-company', 'tummy-picture', 'sock-puppet']],
      ['Cuddly', 'heart', ['lap-sway', 'page-pat', 'sock-puppet', 'touch-rhyme']]] },
    6: { h: '{S’s} up. What’ll it be?', lead: 'Try one right after a diaper change.', tip: ['eye', 'Let {o} run the show.', 'A few minutes looking around on {p} own is play, too.'], g: [
      ['Wiggly', 'foot', ['supported-reach', 'roll-interest', 'feet-discovery', 'floor-drum']],
      ['Giggly', 'laugh', ['peek-face', 'mirror-faces', 'floor-drum', 'rhyming-page']],
      ['Calm', 'leaf', ['leaf-watch', 'sound-side', 'two-hands', 'rhyming-page']]] },
    9: { h: 'Again? Okay, again.', lead: 'One round may turn into ten.', tip: ['hand', 'Is {s} a little stuck?', 'Wait a few seconds before you help. {S} may work it out.'], g: [
      ['Busy', 'blocks', ['empty-basket', 'knock-stack', 'spoon-bowl', 'hidden-toy']],
      ['Giggly', 'laugh', ['peek-corner', 'hello-wave', 'ball-turns', 'knock-stack']],
      ['Calm', 'leaf', ['lift-flap', 'song-pause', 'roll-ball', 'hidden-toy']]] },
    12: { h: 'Whatever you’re doing, {s} {want|wants} in.', lead: 'So give {o} a job.', tip: ['smile', 'Did {s} change the rules?', 'Go with it. {P} version is usually the fun one.'], g: [
      ['Copycat', 'clap', ['stir-bowl', 'feed-teddy', 'pretend-cup', 'action-book']],
      ['Busy', 'blocks', ['two-baskets', 'put-in', 'stack-pair', 'open-close']],
      ['Calm', 'leaf', ['follow-point', 'body-song', 'action-book', 'open-close']]] }
  };
  // Icons not in the story set (24-unit grid, same line).
  const X = {
    book: '<path d="M12 7C9.5 5 6.5 4.5 3.5 5.200v12.500c3-.7 6-.2 8.5 1.800M12 7c2.5-2 5.5-2.5 8.5-1.800v12.500c-3-.7-6-.2-8.5 1.800ZM12 7v12.5"/>',
    card: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 7.500h6M9 11h6M9 14.500h6"/>',
    diaper: '<path d="M4 7h16c0 6-3 11-8 11S4 13 4 7Z"/><path d="M4 10.500c3 0 5 2.5 5.5 6.500M20 10.500c-3 0-5 2.5-5.5 6.5"/>',
    window: '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M12 3.500v17M5 12h14"/>',
    rattle: '<circle cx="9" cy="8.5" r="5"/><path d="m12.5 12 6 6.500M17 20l3-3M7.5 8.500h.01M10.5 7h.01"/>',
    page: '<path d="M6 3.500h8l4 4v13H6Z"/><path d="M14 3.500v4h4M9 12.500h6M9 16h4"/>',
    foot: '<path d="M9 10c-2 2-2 5-1.5 7.5.4 2 1.5 3 3.2 3 2.3 0 3.3-1.5 3.3-3.8 0-2 1.5-3 1.5-5.200C15.5 9 11 8 9 10Z"/><path d="M8 6.500h.01M10.5 5h.01M13 5h.01M15.5 6.500h.01"/>',
    sock: '<path d="M9 3.500h6v8.500l3 3.500c1.5 2-1 5-3.5 4L8 16.500c-1-.5-1-1.5-1-2.500l2-2.500ZM9 7h6"/>',
    sway: '<path d="M6 4c-3 5-3 11 0 16M18 4c3 5 3 11 0 16"/><path d="M12 15.500s-4-2.3-4-5a2 2 0 0 1 4-.8 2 2 0 0 1 4 .8c0 2.7-4 5-4 5Z"/>',
    reach: '<path d="M4 12h11m-4-4 4 4-4 4"/><circle cx="19" cy="12" r="1.8"/>',
    turn: '<path d="M5 13a7 7 0 0 1 13-3.5"/><path d="M19 4.500v5h-5"/><path d="M4 19.500h16"/>',
    hands: '<path d="M9 19v-7L6 8M15 19v-7l3-4"/><circle cx="12" cy="8.5" r="3"/><path d="M7 19h4M13 19h4"/>',
    drum: '<ellipse cx="12" cy="10" rx="7.5" ry="3"/><path d="M4.5 10v6c0 1.7 3.3 3 7.5 3s7.5-1.3 7.5-3v-6M9 7l-4-4M15 7l4-4"/>',
    leaf: '<path d="M5 19C4 11 9 5 19.5 4.5 20 14 14 20 7 17.5"/><path d="M5 19c2-5 5-8 9-10"/>',
    cloth: '<path d="M4 17c0-6 3-11 8-11s8 5 8 11c-1.5 1.5-2.5 0-4 0s-2.5 1.5-4 1.500S9.5 17 8 17s-2.5 1.5-4 0Z"/>',
    chair: '<path d="M7 3.500V13h10V8.500M7 13v7.500M17 13v7.500M7 9h6"/>',
    basket: '<path d="M4 10h16l-2 9.500H6ZM8 10l3-6M16 10l-3-6M9 13v3.500M12 13v3.500M15 13v3.5"/>',
    blocks: '<rect x="8" y="3.5" width="8" height="8" rx="1.5"/><rect x="3.5" y="12.5" width="8" height="8" rx="1.5"/><rect x="12.5" y="12.5" width="8" height="8" rx="1.5"/>',
    flap: '<rect x="4" y="9" width="16" height="11.5" rx="1.5"/><path d="M4 9 8 3.500h12L20 9"/>',
    roll2: '<circle cx="15" cy="13" r="5.5"/><path d="M3 9.500h4M3 13h3.500M3 16.500h4M3 20.500h18"/>',
    swap: '<path d="M4 8.500h14m-3.5-3.5 3.5 3.5-3.5 3.500M20 16H6m3.5-3.500L6 16l3.5 3.5"/>',
    teddy: '<circle cx="12" cy="13" r="6.5"/><circle cx="6.5" cy="6.5" r="2.3"/><circle cx="17.5" cy="6.5" r="2.3"/><path d="M10 12h.01M14 12h.01M10.5 15.500c1 .8 2 .8 3 0"/>',
    bowl: '<path d="M4 11.500h16c0 4.5-3 7.5-8 7.500s-8-3-8-7.500ZM14 11.500l4.5-7"/>',
    stack: '<rect x="7.5" y="4" width="9" height="7.5" rx="1.5"/><rect x="6" y="12.5" width="12" height="8" rx="1.5"/>',
    openb: '<path d="M6 4.500h10v15H6ZM16 6.500l4-1.500v13l-4 1.5"/><path d="M9 8.500h4"/>',
    point: '<path d="M4 12.500h9.500l5-1.500a1.3 1.3 0 0 0-.6-2.500L11 10l1.5-3.500c.5-1.5-1.5-2.2-2.2-1L7 11H4Z"/><path d="M4 18h7c1.5 0 2.5-1.5 1.5-3"/>'
  };
  // Each idea's icon and one line. Unique icons within a page.
  const LINE = {
    'close-face': ['face', 'Smile, then see what {s} {do|does}'], 'smile-pause': ['clock', 'Give {o} time to answer'], 'bold-picture': ['card', 'Big black-and-white shapes'], 'floor-company': ['belly', 'Tummy time, with company'],
    'chest-chat': ['heart', 'On your chest while you lean back'], 'song-listen': ['note', 'Leave {o} a little gap'], 'book-voices': ['book', 'Do all the characters'], 'slow-song': ['sway', 'No singing talent needed'],
    'change-chat': ['diaper', 'Tell {o} what’s next'], 'outside-pause': ['window', 'Name what you hear'],
    'easy-grip': ['rattle', 'Grab, shake, repeat'], 'crinkle-book': ['page', 'Squeeze it and it talks'],
    'barefoot-kicks': ['foot', 'Socks off, legs free'], 'tummy-picture': ['card', 'Something worth looking up for'], 'follow-toy': ['eye', 'Nice and slow, side to side'], 'touch-rhyme': ['hand', 'Same words, same touches'],
    'mirror-company': ['mirror', 'A very interesting baby'], 'sock-puppet': ['sock', 'All you need is a sock'], 'page-pat': ['book', 'Close enough to touch'], 'lap-sway': ['sway', 'Any song you know well'],
    'peek-face': ['laugh', 'It never gets old'], 'mirror-faces': ['mirror', 'Copy whatever {s} {do|does}'],
    'supported-reach': ['sit', 'Hands on {p} waist, toy to the side'], 'roll-interest': ['turn', 'A toy just off to one side'], 'two-hands': ['swap', 'Hold it, turn it, pass it over'], 'feet-discovery': ['foot', 'Look what {s} just found'],
    'floor-drum': ['drum', 'A plastic bowl will do'], 'sound-side': ['ear', 'Hear it, then find it'], 'rhyming-page': ['book', 'Bad rhymes welcome'], 'leaf-watch': ['leaf', 'Free, and always different'],
    'hidden-toy': ['cloth', 'Under a small cloth'], 'peek-corner': ['chair', 'A new spot for peekaboo'],
    'empty-basket': ['basket', 'Out is the whole game'], 'knock-stack': ['blocks', 'You build, {s} {crash|crashes}'], 'spoon-bowl': ['bowl', 'Tap it, turn it, chew it'], 'lift-flap': ['flap', 'Peekaboo, in a book'],
    'ball-turns': ['ball', 'Your turn, then {p} turn'], 'roll-ball': ['roll2', 'Slow enough to catch'], 'hello-wave': ['arms', 'Wave at people, toys, the cat'], 'song-pause': ['note', 'Stop right before the good part'],
    'pretend-cup': ['cup', 'With an empty cup'], 'feed-teddy': ['teddy', 'Teddy’s hungry, too'], 'stir-bowl': ['bowl', 'Dinner’s nearly ready'], 'action-book': ['clap', 'Clap when they clap'],
    'put-in': ['box', 'Blocks into a big bin'], 'two-baskets': ['basket', 'Moving day for the toys'], 'stack-pair': ['stack', 'You go first'], 'open-close': ['openb', '{S’s} in charge of the cover'],
    'follow-point': ['point', 'Then follow {p} eyes, too'], 'body-song': ['note', 'Point as you sing']
  };
  const icon = k => S().ic(k === 'clock' ? '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.500V12l3 2"/>' : S().I[k] && !X[k] ? S().I[k] : X[k]);
  const ideaRows = (ref, l) => `<div class="rows">${l.map((id, i) => `<a class="r" role="button" tabindex="0" onclick="${go(`chg:Development:d:idea:${ref}:${id}`)}"><span class="ic c${i}">${icon(LINE[id][0])}</span><span class="t"><b>${F(P().title(id))}</b><small>${F(LINE[id][1])}</small></span><span class="chev" aria-hidden="true">›</span></a>`).join('')}</div>`;
  const ideaIds = ref => [...new Set(PLAY[ref].g.flatMap(g => g[2]))];
  const POS = { 'barefoot-kicks': '50% 12%', 'empty-basket': '50% 12%', 'supported-reach': '50% 30%', 'crinkle-book': '50% 60%', 'peek-face': '50% 45%', 'leaf-watch': '50% 35%', 'follow-point': '50% 35%', 'chest-chat': '50% 45%', 'feet-discovery': '50% 60%' };
  window.dvlMood = (btn, i) => { const root = btn.closest('.dvst'); root.querySelectorAll('[data-mood]').forEach(x => { x.hidden = x.dataset.mood !== String(i); });
    root.querySelectorAll('.dvl-moods button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); };
  const more = ref => { const v = PLAY[ref], w = P().awake(ref), to = id => go(`chg:Development:d:idea:${ref}:${id}`);
    const top = v.g.map(([, , l], i) => `<button class="dvl-top" data-mood="${i}"${i ? ' hidden' : ''} onclick="${to(l[0])}"><img src="${D + P().file(l[0])}" alt="" style="object-position:${POS[l[0]] || '50% 45%'}"><span class="t"><b>${F(P().title(l[0]))}</b><small>${F(LINE[l[0]][1])}</small></span><span class="chev" aria-hidden="true">›</span></button>`).join('');
    const moods = `<p class="dvl-ask">${F('What kind of mood {are|is} {s} in?')}</p><div class="dvl-moods" role="group" aria-label="${F('{P} mood')}">${v.g.map(([m, ic], i) => `<button aria-pressed="${!i}" onclick="dvlMood(this,${i})">${icon(ic)}<span>${F(m)}</span></button>`).join('')}</div>`;
    return S().page('more', S().hero('Play ideas · ' + AGE[ref], v.h, w ? `{S’s} usually up for ${w} at a time. ${v.lead}` : v.lead + ' Pick whatever suits the moment.', moods + top)
      + `<section class="card"><h2>${F('Or try one of these.')}</h2>${v.g.map(([, , l], i) => `<div data-mood="${i}"${i ? ' hidden' : ''}>${ideaRows(ref, l.slice(1))}</div>`).join('')}</section>`
      + good(K().A[v.tip[0]](), v.tip[1], v.tip[2])); };

  /* Each idea: [why it's worth it, [what to do], what the baby may do]. */
  const IDEA = {
    'close-face': ['Smile, then stop. That little pause gives {o} time to answer.', ['Hold {o} close, with your hand behind {p} head.', 'Smile, then wait a few quiet seconds.'], 'Even a quick look at your face is {p} turn. {S} {don’t|doesn’t} have to smile.'],
    'smile-pause': ['You go first. Then see what {s} {do|does} with it.', ['When {s’s} alert and comfy, face {o} and smile.', 'Then wait, without filling the quiet.'], 'A look, a tiny smile or a wiggle can all be {p} answer.'],
    'bold-picture': ['Strong black-and-white shapes are the easiest thing for {o} to see right now.', ['Hold the picture 8–12 inches away, about where your face is when you hold {o}.', 'Keep it still and let {o} look.'], '{S} may stare for a moment, then look away. That’s a good long look at this age.'],
    'floor-company': ['Tummy time is a lot nicer with someone down there.', ['Put {o} on {p} tummy on a firm mat, and lie down facing {o}.', 'Chat right at {p} eye level.'], 'A quick lift, or a turn toward your voice. Then a rest, and maybe another go.'],
    'chest-chat': ['Your chest counts as tummy time, and the view is better.', ['While you’re awake and leaning back, lay {o} on your chest.', 'Talk where {s} can see you.'], 'A small lift or a turn toward your voice is plenty. Let {p} head rest in between.'],
    'song-listen': ['It turns your song into a tiny conversation.', ['Sing one short line, then stop.', 'Wait for a look or a sound before the next one.'], 'Hold the pause a little longer than feels natural. A look or a kick counts.'],
    'book-voices': ['Funny voices are fun long before the words mean anything.', ['Snuggle {o} on your lap and read a few lines.', 'Give each character a slightly different voice.'], '{S} may watch your mouth, or go still when your voice changes.'],
    'slow-song': ['No singing talent needed. It’s your voice {s} {like|likes}.', ['Hold {o} against you, with {p} head and body supported.', 'Sway gently while you sing one short song.'], '{S} may look up at you or just settle in. Quiet listening counts.'],
    'change-chat': ['You’re there ten times a day anyway. Might as well talk.', ['Tell {o} what you’re doing, a few words at a time.', 'Pause between steps so {s} can look at you.'], '{S} may go quiet, watch your face or wiggle when {s} {hear|hears} you.'],
    'outside-pause': ['One sound at a time is easier to notice than a busy room.', ['Hold {o} near a window and get quiet.', 'Name what you hear, like a bird, then listen again.'], '{S} may go still, glance around or turn toward the sound.'],
    'easy-grip': ['One shake, and {s} {find|finds} out {p} hand made that sound.', ['Hold a light, one-piece rattle in front of {p} tummy.', 'Let {o} grab it and shake it {p} own way.'], 'A quick grab, a shake or just watching it. All good.'],
    'crinkle-book': ['Squeeze, crinkle. Squeeze, crinkle. {S’s} working out that one causes the other.', ['Check the pages for rips, then press one so it crinkles.', 'Hold it close so {s} can touch or squeeze it.'], '{S} may brush the page, grab it or just watch you make the sound.'],
    'barefoot-kicks': ['Socks off. Kicking is how {s} {find|finds} out what those legs do.', ['Lay {o} on {p} back on a firm mat, with room to move.', 'Say what you see, like “Big kick!”, and let {p} legs do it on their own.'], 'A stretch, a kick or a pause. Any move counts.'],
    'tummy-picture': ['Give {o} something worth lifting {p} head for.', ['Prop a bold picture where {s} can see it from {p} tummy.', 'Get down there, too, and talk about it.'], '{S} may lift {p} head for a second, look at the picture or turn to you.'],
    'follow-toy': ['Following something slow helps {p} eyes and head work together.', ['With {o} on {p} back, hold a bright toy above {p} chest.', 'Move it slowly to one side, and let {p} eyes follow.'], '{P} eyes may only make it part of the way. Bring the toy back and start again.'],
    'touch-rhyme': ['Same words, same touches. Soon {s’ll} know what’s coming.', ['Say a short rhyme as you touch {p} hand, tummy and feet.', 'Pause, and see which part {s} {like|likes} best.'], '{S} may watch your hand, wiggle or wait for you to go on.'],
    'mirror-company': ['{S} {don’t|doesn’t} know that’s {o} yet. Just a very interesting baby.', ['Hold a shatterproof mirror so {s} can see both of you.', 'Smile at the baby in there.'], '{S} may look from you to the mirror and back, or reach for it.'],
    'sock-puppet': ['A sock with a personality is hard to look away from.', ['Hold it where {s} can see it, and have it say a short hello.', 'Then pause, in case {s} {have|has} something to say.', 'Put it away afterward, so it’s only for playing together.'], '{S} may watch the puppet, look to you, or wiggle or coo back.'],
    'page-pat': ['A picture {s} can reach is one {s} can pat.', ['Hold a sturdy board book close enough to touch.', 'When {s} {pat|pats} a picture, tell {o} what it is.'], 'A brush of the hand is plenty. No page turning needed.'],
    'lap-sway': ['{S} {get|gets} to feel the song, not just hear it.', ['Hold {o} snugly on your lap, head and body supported.', 'Sway gently while you sing something you know well.'], '{S} may watch you, move along or just listen.'],
    'supported-reach': ['Leaning out and coming back is how {s} {learn|learns} to balance.', ['On the floor, hold {o} around {p} chest and waist.', 'Put a toy just out to the side and let {o} go for it.'], '{S} may look at it, lean a little or get a hand on it while you hold {o} steady.'],
    'roll-interest': ['Some of the best rolls start with “I want that.”', ['On a firm mat, show {o} a favorite toy.', 'Move it slightly to one side, then wait.'], 'Looking or reaching counts. {S} {don’t|doesn’t} need to roll all the way.'],
    'two-hands': ['Turning a toy over takes teamwork.', ['Hold a light, easy-to-grab toy in front of {p} tummy.', 'Let {o} hold it, turn it or pass it across.'], 'Both hands on it is great. So is one hand holding and the other one poking.'],
    'feet-discovery': ['Soon they’ll be in {p} mouth. For now, an introduction.', ['Lay {o} on {p} back on a firm mat, and touch and name each foot.', 'Pause so {s} can look, kick or reach.'], '{S} may look down, kick, grab a toe or just watch your hand.'],
    'peek-face': ['Your face goes away, then comes back. It never gets old.', ['Cover your own face with your hands.', 'Open them, say “peekaboo” softly, and watch {p} face.'], 'A look, a kick, a smile or going very still. {S} {don’t|doesn’t} have to laugh.'],
    'mirror-faces': ['Copy {p} face, and {s} {know|knows} you’re paying attention.', ['Sit together in front of a shatterproof mirror and try a big smile.', 'Then copy whatever face {s} {make|makes}.'], 'A new face, a glance at you or a hand on the mirror.'],
    'floor-drum': ['{S} {tap|taps}, it booms. {S} did that!', ['Turn a sturdy plastic bowl upside down and tap it.', 'Then hold {o} steady while {s} {have|has} a go.'], 'A pat, a scrape or a total accident can start the game.'],
    'sound-side': ['Hear it, then find it. It’s a little game for {p} ears and eyes.', ['With {o} comfy and supported, softly shake a rattle to one side, where {s} can see it, too.', 'Wait a few seconds to see if {s} {turn|turns}.'], '{P} eyes may get there first, then {p} head. Or {s} may just watch the rattle.'],
    'rhyming-page': ['Any picture can be a song. It doesn’t have to be a good one.', ['Pick a picture in a board book and make up a short rhyme.', 'Say it again, but stop before the last word.'], '{S} may look at the picture, pat the page or fill the gap with a sound.'],
    'leaf-watch': ['It’s free, it’s calming, and it’s different every time.', ['Hold {o} in the shade, where {s} can see leaves moving.', 'Point to one branch and say what it’s doing: “Up… and down!”'], '{P} eyes may follow the branch, or settle on a patch of light.'],
    'hidden-toy': ['Watching it disappear is fun. Finding it is even better.', ['While {s} {watch|watches}, put a big toy under a small cloth.', 'Give {o} a moment to go looking.'], '{S} may look at the spot, touch the cloth or find it with a little help.'],
    'peek-corner': ['Same game, new hiding place. Suddenly it’s all new again.', ['Once {s’s} settled on the floor, peek around the side of a steady chair.', 'Duck back, then pop out and say hello.'], '{S} may keep an eye on the chair, waiting for you.'],
    'empty-basket': ['Yes, it makes a mess. It’s also great practice for grabbing and letting go.', ['Put three big, baby-safe toys in a shallow basket.', 'Let {o} pull them out, tip it over or pick a favorite.'], 'Putting things back comes later. For now, out is the whole game.'],
    'knock-stack': ['You build it. {S’s} in charge of demolition.', ['Stack two big, light blocks on the floor.', 'Let {o} knock them down, then build it again.'], '{S} may touch the blocks, send them flying or just watch them fall.'],
    'spoon-bowl': ['Tap it, turn it, stir it. Each one sounds different.', ['Give {o} a big baby-safe spoon and a light, sturdy bowl.', 'Sit back and let {o} work out what they do.'], '{S} may tap, turn it over or chew the spoon. No stirring required.'],
    'lift-flap': ['It’s peekaboo, in a book.', ['Open one flap slowly.', 'When {s} {reach|reaches}, help {o} lift the next one.'], '{S} may grab at the flap or pat whatever was hiding there.'],
    'ball-turns': ['Your turn, {p} turn. It’s a conversation, with a ball.', ['Sit close on the floor, and support {o} if {s} {need|needs} it.', 'Roll a big, soft ball over, then wait.'], 'Count slowly to five. Any touch is {p} turn, and you can roll it back for {o}.'],
    'roll-ball': ['Something slow is something {s} can catch up with.', ['Roll a big, baby-safe ball slowly toward {o} on the floor.', 'Let {o} stop it, touch it or just watch it go by.'], '{P} eyes may follow it, or a hand may come out. No need to chase it.'],
    'hello-wave': ['See the same wave often enough, and it starts to mean something.', ['Wave hello to someone {s} {know|knows}, or to a toy. Then wave goodbye.', 'If {s} {move|moves} an arm, copy it right back.'], 'A raised hand, a moving arm or a look. It doesn’t have to be a real wave.'],
    'song-pause': ['Stop right before the good part, and {s} may jump in.', ['Sing a song {s} {know|knows}, then pause before {p} favorite sound.', 'Wait for a look or a wiggle, then keep going.'], 'A look, a wiggle or a sound in the gap is {p} turn.'],
    'pretend-cup': ['Copying how you use everyday things is the start of make-believe.', ['Take a big pretend sip from an empty baby-safe cup.', 'Then hand it to {o}.'], '{S} may turn the cup over, bring it to {p} face or watch you do it again.'],
    'feed-teddy': ['Teddy’s hungry. {S} {know|knows} exactly what to do.', ['With an empty baby spoon, pretend to feed a soft toy.', 'Then offer {o} the spoon.'], '{S} may feed teddy, or decide the spoon is more interesting.'],
    'stir-bowl': ['{S’s} seen you do this a hundred times.', ['Stir an empty bowl slowly with a big baby-safe spoon.', 'Then hand {o} the spoon.'], 'Tapping the bowl or waving the spoon around counts as cooking.'],
    'action-book': ['Do what’s in the picture, and the book becomes a game.', ['Pick a page with something to do, like waving or clapping.', 'Do it together, then wait for {p} version.'], '{S} may watch, touch the picture or do a tiny version of it.'],
    'put-in': ['Getting it in means letting go at just the right moment.', ['Drop one big, baby-safe block into a wide, open bin.', 'Then hand {o} a block.'], '{S} may hold it over the top, miss, or take yours back out.'],
    'two-baskets': ['Pick it up, move it, let it go. It’s a whole job.', ['Put two low, open baskets close together on the floor.', 'Move a big toy from one to the other, then let {o} try.'], '{S} may pass it hand to hand, or drop it in whichever one is closer.'],
    'stack-pair': ['Watching you stack comes first. Then comes knocking it down.', ['Put two big, light blocks in front of {o}.', 'Set one on top of the other, then offer {o} a turn.'], '{S} may touch the top one, put it beside the other or knock them both down.'],
    'open-close': ['Open, close, open. {S} {get|gets} to decide what {s} {see|sees}.', ['Sit together with a sturdy board book.', 'Open and close the cover slowly, then help {o} do it.'], '{S} may push the cover, reach for the picture or watch you do it.'],
    'follow-point': ['Point, and {s’ll} start to look where you’re looking.', ['On a walk or by the window, point at something close and name it.', 'Then look at whatever {s} {choose|chooses}, and name that, too.'], '{S} may look at your hand first, then at the thing.'],
    'body-song': ['A song with moves helps the words stick.', ['Sing about hands and feet while you point to your own.', 'Pause, and let {o} join in.'], '{S} may move a hand, look at your feet or just enjoy the show.']
  };
  const ideaCard = (ref, id) => { const c = IDEA[id];
    return `<article class="dvc-card" aria-label="${F(P().title(id))}">${S().hero('Play idea · ' + AGE[ref], P().title(id), c[0], `<img class="heroimage dvl-square" src="${D + P().file(id)}" alt="">`)}`
      + steps('Here’s how it goes.', c[1]) + S().say('What might {s} do?', c[2]) + '</article>'; };
  function idea(ref, id) {
    let list = ideaIds(ref); if (!IDEA[id]) return null;
    if (!list.includes(id)) list = [id].concat(list);
    const n = list.length, i = list.indexOf(id), all = `chg:Development:d:more:${ref}`;
    setTimeout(() => { const t = document.querySelector('#main .dvc-track'); if (t) { t.scrollLeft = i * t.children[0].offsetWidth; dvcSync(t); } }, 0);
    return S().page('idea', `<div class="dvc" data-i="-1"><div class="dvc-top"><p class="dvc-count">${F('Play idea')} <b>${i + 1}</b> ${F('of')} ${n}</p><button class="dvc-all" onclick="(typeof historyStack!=='undefined'&&historyStack[historyStack.length-1]==='${all}')?back():openPage('${all}')">${F('All ideas')} <span aria-hidden="true">×</span></button></div>`
      + `<div class="dvc-track" onscroll="dvcSync(this)">${list.map(x => ideaCard(ref, x)).join('')}</div>`
      + `<div class="dvc-nav"><button class="dvc-prev" onclick="dvcGo(this,-1)" aria-label="${F('Previous idea')}"><span aria-hidden="true">‹</span> ${F('Previous')}</button><span class="dvc-dots" aria-hidden="true">${list.map((_, k) => `<i${k === i ? ' class="is-on"' : ''}></i>`).join('')}</span><button class="dvc-next" onclick="dvcGo(this,1)">${F('Next idea')} <span aria-hidden="true">›</span></button></div></div>`);
  }

  /* ---------- Toys ----------
     Fit by age, simple over electronic, small-parts size: AAP toys report (2018), HealthyChildren.org, CPSC. */
  const TOYS = {
    2: { h: '{P} world’s still a little blurry.', p: 'This is roughly how toys look to {o}. Pale ones fade, and bold ones stand out.', blur: 1,
      tiles: [['toy-soft-rattle', 'A pale toy', 'Hard to make out', 'A pale rattle, blurred the way a newborn might see it'], ['toy-cards', 'A bold card', 'Stands right out', 'Black-and-white cards, blurred the way a newborn might see them']],
      best: ['So go bold.', 'Any one of these can hold {p} attention.', [['cards', 'Black and white, so {s} can find them'], ['mobile', 'Slow shapes to follow from the mat'], ['mirror', 'Faces are {p} favorite thing to look at']]],
      tip: ['The rainbow can wait.', '{S’ll} see colors much better in a few months.'],
      free: ['And the best one’s free.', 'play-close-face', 'Your face.', 'It moves, it smiles, and it talks back.'],
      all: 'A short list, for now.',
      img: ['play-bold-picture', '50% 45%', 'A newborn looking at a striped card'], g: [
      ['Something to look at.', 'Black-and-white shapes are the easiest for {o} to see.', ['cards', 'clothbook', 'mobile']],
      ['Somewhere to stretch out.', 'A mirror makes tummy time more fun.', ['mat', 'mirror']],
      ['A soft little sound.', 'Quiet enough that {s} {want|wants} to find it.', ['soft-rattle', 'wrist']]],
      up: ['BED', 'Leave the toys out of the crib.', 'Even the soft ones. An empty crib is the safest place to sleep.', ['Safe sleep setup', 'chg:Sleep:safe']] },
    4: { h: '{P} hands want in.', p: 'Watch what {s} {do|does} with them. It tells you what to hand over.',
      tiles: [['ms/m4-swipes', 'Swiping', 'Hang it close', 'A baby swiping at a hanging toy'], ['ms/m4-holds-toy', 'Holding', 'Keep it light', 'A baby holding a rattle'], ['ms/m4-hands-mouth', 'Chewing', 'Easy to wash', 'A baby with both hands in the mouth']],
      best: ['So, one for each.', 'Start with whichever {s} {do|does} most.', [['gym', 'Something to swipe at, right above {o}'], ['ring-rattle', 'Thin enough for a tiny fist'], ['teether', 'Finally, something {s’s} allowed to chew']]],
      free: ['And for free? A clean sock.', 'play-sock-puppet', 'Instant puppet.', 'Put it on your hand and let it say hello.', ['What the sock does next', 'idea:4:sock-puppet']],
      all: 'Easy to hold, safe to chew.',
      img: ['play-easy-grip', '50% 45%', 'A baby reaching for a ring rattle'], g: [
      ['Easy to grab.', 'Look for holes and loops {p} fingers can hook onto.', ['ring-rattle', 'grabball', 'links']],
      ['Headed for {p} mouth.', 'Everything goes in there now. These can take it.', ['gym', 'crinkle', 'teether']]],
      tip: ['How do you clean it all?', 'Warm, soapy water for most. Cloth ones can go in the wash.'],
      up: ['PIN', 'How small is too small?', 'If it fits inside a toilet paper tube, {s} could choke on it.', ['What’s too small?', 'chg:Safety:d:step:small']] },
    6: { h: 'If it makes a noise, {s’s} in.', p: 'Everything gets grabbed, banged and chewed. Good toys can take all three.',
      tiles: [['m6-reaches', 'Grabbing', 'Easy to hold', 'A baby reaching up for a hanging toy'], ['play-floor-drum', 'Banging', 'Nice and loud', 'A baby patting an upside-down tub'], ['m6-mouthing', 'Chewing', 'No small parts', 'A baby chewing a ring']],
      best: ['These can take it.', 'Shake, crash or pull, {s} {get|gets} a reaction every time.', [['rattle', 'Easy to hold, loud to drop'], ['softblocks', 'You stack, {s} {crash|crashes}'], ['scarfbox', 'A tissue box {s’s} allowed to empty']]],
      free: ['Now check your kitchen.', 'toy-bowl', 'A pot and a spoon.', 'You already own it, and it beats most drums.', ['How to play it', 'toy:6:toy-bowl']],
      all: 'Shake it, pull it, knock it over.',
      img: ['play-floor-drum', '50% 45%', 'A baby patting an upside-down tub'], g: [
      ['Shake it. Shake it again.', '{S’s} finding out that {s} made that sound.', ['rattle', 'shaker', 'bowl']],
      ['Pull it, pour it, knock it over.', 'What happens if {s} {do|does} this? And this?', ['scarfbox', 'bathcups', 'softblocks']],
      ['Something for your lap.', 'Thick pages {s} can grab, chew and help you turn.', ['books']]],
      tip: ['Bored of it already?', 'Put a few away for a week or two. They’ll feel new again.'],
      up: ['PIN', 'All that banging adds up.', 'Check for cracks, and toss anything with loose parts.', null] },
    9: { h: 'In, out, and all over the floor.', p: 'It looks like a mess. {S’s} actually running little experiments.',
      tiles: [['play-empty-basket', 'Emptying', 'What’s in here?', 'A baby taking toys out of a basket'], ['play-knock-stack', 'Crashing', 'Will it fall?', 'A baby knocking over two blocks'], ['play-toy-reach', 'Chasing', 'Can I get it?', 'A baby crawling toward a ball']],
      best: ['So give {o} something to test.', 'These do the same thing every time. That’s why {s’ll} keep trying.', [['cups', 'Stack, nest, hide, repeat'], ['balldrop', 'Gone, and then it’s back'], ['ball', 'Always just out of reach']]],
      free: ['Or make one in two minutes.', 'toy-treasure', 'A treasure basket.', 'Big, safe things from around the house.', ['What goes in it', 'toy:9:toy-treasure']],
      all: 'In it goes. Out it comes.',
      img: ['play-empty-basket', '50% 55%', 'A baby emptying a basket of toys'], g: [
      ['Things that fit together.', 'In, on and under are big ideas right now.', ['cups', 'rings', 'balldrop']],
      ['Something to chase.', 'A toy that rolls away is worth going after.', ['ball', 'roller']],
      ['Push, open, bang.', 'One little move, and something happens.', ['popup', 'flap', 'busy', 'drum']]],
      tip: ['No batteries? Even better.', 'When the toy is quiet, you talk more. {S} {learn|learns} from that.'],
      up: ['PIN', 'If it does have batteries…', 'The door should need a screwdriver. Swallowed one? Go to the ER.', ['Button batteries', 'chg:Safety:d:step:small', 'Some things hide']] },
    12: { h: 'Busy hands, busy feet.', p: '{S’s} on the move, and {s} {want|wants} to do whatever you’re doing.',
      tiles: [['walk-cruise', 'Cruising', 'On the go', 'A baby stepping along a sofa'], ['play-put-in', 'Fitting', 'Does it go in?', 'A baby putting a block into a bin'], ['play-stir-bowl', 'Copying', 'Just like you', 'A dad and a baby stirring wooden bowls']],
      best: ['One for {p} feet, two for {p} hands.', 'Start with whichever {s’s} busiest with.', [['push', 'Steady to walk behind'], ['sorter', 'Turn it, try it, turn it again'], ['pretend', 'Dinner is served, Teddy']]],
      free: ['And for free? Your laundry.', 'play-two-baskets', 'Hand over two baskets.', 'Moving things from one to the other is a real job.', ['How to set it up', 'idea:12:two-baskets']],
      all: 'Push it, turn it, feed it to Teddy.',
      img: ['play-stack-pair', '50% 50%', 'A baby stacking two soft blocks'], g: [
      ['Something to take for a walk.', 'One to push now, one to pull once {s’s} walking.', ['push', 'pull']],
      ['Something to figure out.', 'Turning a piece until it fits is hard work.', ['sorter', 'puzzle', 'woodblocks']],
      ['Something to do like you.', 'Draw it, stir it, feed it to Teddy.', ['pretend', 'crayons']]],
      tip: ['The box it came in?', 'Also a toy. Possibly {p} favorite.'],
      up: ['PIN', 'Older kids in the house?', 'Anything that fits in a toilet paper tube goes up high.', ['What’s too small?', 'chg:Safety:d:step:small']] }
  };
  /* Montessori, answered (Yarden, Dec 22): what is it, is it better, and what do I get? Evidence: good studies are of Montessori
     schools and older children (Campbell review, 2023: modest gains), not of toys for babies. The AAP's toys report backs
     simple, hands-on toys and playing together. The name isn't trademarked (American Montessori Society; AMI/USA). */
  const MONT = {
    2: ['Two is plenty for now. Hang one, and lean the other by the mat.', ['mobile', 'mirror']],
    4: ['Simple things to reach for and hold on to.', ['ring-rattle', 'gym', 'links']],
    6: ['Real things, and one that hides something.', ['bowl', 'scarfbox', 'books']],
    9: ['The ball drop box is the famous one. The basket is free.', ['balldrop', 'rings', 'treasure']],
    12: ['Each one has a right spot, so {s} can tell when {s’s} got it.', ['sorter', 'puzzle', 'woodblocks']]
  };
  /* Each toy: [name, headline, why it fits now, [how to play], what makes a good one]. */
  const TOY = {
    'cards': ['High-contrast cards', 'Black, white and fascinating.', 'Bold shapes are the easiest thing for {o} to see right now.', ['Hold a card 8–12 inches from {p} face.', 'Move it slowly to one side. {P} eyes may follow.', 'Prop one up beside {o} during tummy time.'], 'Thick card or fabric, with no small pieces.'],
    'mat': ['Play mat', 'It all starts down here.', 'A flat, comfy spot for kicking, tummy time and hanging out with you.', ['Start {o} on {p} back, then try a few minutes on {p} tummy.', 'Get down there, too, and talk to {o}.', 'Put a toy nearby for {o} to look at.'], 'Firm and flat, so {s} can push up. It’s for playing, never for sleep.'],
    'soft-rattle': ['Soft rattle', 'Wait, what was that?', 'A gentle sound gives {o} something to go looking for.', ['Shake it softly to one side and wait.', 'Try the other side.', 'Once {s} {grab|grabs} at things, put it in {p} hand.'], 'Everything on it should stay on it.'],
    'mirror': ['Baby-safe mirror', 'Who’s that cutie?', 'Faces are {p} favorite thing to look at. {S} {have|has} no idea this one’s {p} own.', ['Stand it beside {o} during tummy time.', 'Point and ask, “Who’s that?”', 'Get your face in there, too.'], 'Look for shatterproof, with a soft frame. Keep it out of the crib.'],
    'clothbook': ['Black-and-white cloth book', '{P} first page-turner.', 'Bold pictures {s} can see, on pages that are safe to grab and chew.', ['Hold it open 8–12 inches from {p} face.', 'Turn the pages slowly. One can hold {o} for a while.', 'Stand it up during tummy time.'], 'So look for washable fabric, with details that can’t be pulled off.'],
    'mobile': ['Black-and-white mobile', 'The best show in the room.', 'Slow-moving shapes are just what {p} eyes can follow right now.', ['Hang it over the play mat, about a foot above {p} face.', 'Let it turn slowly while {s} {watch|watches}.', 'Lie down beside {o} and watch it together.'], 'Hang it out of reach, and take it down once {s} can grab it.'],
    'wrist': ['Wrist rattles', 'Hey, that was me!', 'Every little wave makes a jingle, so {s} {start|starts} to notice {p} own hands.', ['Slip one onto {p} wrist or ankle.', 'Watch {o} work out where the sound is coming from.', 'Swap sides after a while.'], 'Soft, with nothing that can come loose. They’re only for playtime.'],
    'ring-rattle': ['Ring rattle', 'The perfect size for a tiny fist.', 'It’s easy to hold, and it makes a sound every time {s} {move|moves}.', ['Hold it near {p} hand and let {o} reach.', 'Let it go straight into {p} mouth. That’s how {s} {explore|explores}.', 'Shake it together, then stop and wait.'], 'It shouldn’t fit in {p} mouth, and nothing should come off.'],
    'grabball': ['Easy-grab ball', 'A ball {s} can actually hold.', 'There are holes all over it, so {p} fingers always find a way in.', ['Hold it out and let {o} reach.', 'Roll it slowly past {o}.', 'Let {o} shake it and chew on it.'], 'It should bend easily, and be wider than a toilet paper tube.'],
    'links': ['Linking rings', 'Small rings, a lot of uses.', '{S} can grab them, pass them and chew them.', ['Hand {o} one ring at a time.', 'Link two together and give a gentle tug.', 'See if {s} {pass|passes} one to the other hand.'], 'A long one can wrap around {p} neck. Each ring should be too big for {p} mouth.'],
    'gym': ['Play gym', 'Just out of reach. For now.', 'Toys hanging above {o} make all that kicking and swiping worth it.', ['Lay {o} on {p} back underneath.', 'Bring one toy closer to {p} hand.', 'Swap the toys now and then, so it feels new.'], 'The legs should stay put, with toys tied on tight. Put it away once {s} can pull up on it.'],
    'crinkle': ['Crinkle book', 'A book that talks back.', 'Every squeeze makes a sound, and {s} {love|loves} being the one who did it.', ['Sit {o} on your lap and turn the pages slowly.', 'Tell {o} what’s on each one.', 'Then let {o} grab it and crinkle away.'], 'Washable fabric, with every tag and flap sewn down.'],
    'teether': ['Teether', 'Finally, something {s’s} allowed to chew.', 'Pressing on something firm can soothe sore gums and keep {p} hands busy.', ['Hand it over when {s’s} chewing on everything.', 'For sore gums, chill it in the fridge, not the freezer.', 'Wash it after each use.'], 'Solid silicone or rubber is best. Gel can leak, and necklaces can choke.'],
    'rattle': ['Ball rattle', 'Shake, bang, drop, repeat.', 'It’s easy to hold, safe to chew, and nice and noisy when it lands.', ['Hand it over while {s} {sit|sits} with support.', 'Roll it slowly and let {o} reach.', 'Hide it under a cloth and shake it.'], 'Wider than a toilet paper tube, so it can’t get stuck in {p} throat.'],
    'shaker': ['Shaker', 'Now you’ve got a band.', 'It makes a sound when {s} {shake|shakes} it, and stops when {s} {stop|stops}. Big discovery.', ['Shake it along to a song.', 'Hand it over and wait for the solo.', 'Try fast, then slow.'], 'Look for one that’s sealed shut, with a handle {s} can wrap {p} hand around.'],
    'bowl': ['Pot and spoon', 'You already own this one.', 'Bang, and it’s loud. Bang softly, and it’s not. {S’s} working out why.', ['Give {o} a small pot and a wooden spoon.', 'Show {o} one bang, then wait for {p} turn.', 'Add a lid or a second spoon.'], 'Nothing heavy or sharp, since it will get dropped on toes.'],
    'books': ['Board books', 'Yes, they’re meant to be chewed.', 'Thick pages are easy to grab, and they hold up to a lot of love.', ['Point to a picture and say what it is.', 'Do the sounds. All of them.', 'Let {o} turn the pages, even backward.'], 'Thick card pages with rounded corners.'],
    'softblocks': ['Soft blocks', 'Built to be knocked down.', 'You stack, {s} {crash|crashes}. It’s a first lesson in “what happens if…”', ['Stack two and let {o} knock them over.', 'Give {o} one for each hand.', 'Show {o} how to bang two together.'], 'They should be too big to fit in {p} mouth, too.'],
    'bathcups': ['Bath cups', 'Bath time just got better.', 'Pouring, dripping and splashing can keep {o} busy while you wash.', ['Pour water slowly over {p} hands.', 'Give {o} a cup and let {o} splash.', 'Stack them on the side of the tub.'], 'They let the water out, so the cups dry. In the bath, always stay within arm’s reach.'],
    'scarfbox': ['Scarf pull box', 'It’s a tissue box, but allowed.', 'There’s always another one hiding in there. That’s the fun of it.', ['Tuck a scarf in with one corner showing.', 'Let {o} pull it out, and cheer.', 'Stuff them back in together.'], 'Light cotton squares are best. Stay right there while {s} {play|plays}, then put it away.'],
    'cups': ['Stacking cups', 'The toy with a hundred games.', 'They stack, they nest, they hide things. {S’ll} use them for months.', ['Stack two or three and let {o} knock them down.', 'Hide a toy under one, then lift it together.', 'Nest them, then pull them apart.'], 'It should be smooth all the way around, with no sharp seams.'],
    'ball': ['Soft ball', 'Your turn. Now {p} turn.', 'Rolling it back and forth is one of {p} first ways to take turns.', ['Sit facing {o} and roll it gently.', 'Cheer when it comes back, even sideways.', 'Roll it a little out of reach, and see if {s} {go|goes} for it.'], 'Fabric or knit works well, as long as it’s too big to fit in {p} mouth.'],
    'flap': ['Lift-the-flap books', 'There’s somebody under there.', 'It’s peekaboo, and {s} {get|gets} to run it.', ['Ask, “Where’s the bunny?” and lift the flap together.', 'Let {o} try the next one.', 'Read it again. {S’ll} want you to.'], 'Look for thick ones that won’t tear off in {p} hand.'],
    'roller': ['Rolling bell toy', 'Come back here!', 'It rolls just far enough away to be worth crawling after.', ['Roll it a little way in front of {o}.', 'Cheer {o} on as {s} {go|goes} after it.', 'Sit across from each other and roll it back and forth.'], 'It should be locked inside, with no way to get it out.'],
    'popup': ['Pop-up toy', 'Pop! Who did that? {S} did.', 'One push and up it comes. {S’s} learning that {p} hands make things happen.', ['Show {o} one button, then wait.', 'Cheer when it pops.', 'Push it back down together.'], 'If one’s stiff for you, it’s too hard for {o}. And no small parts.'],
    'drum': ['Drum', 'It’s going to get loud.', '{S} can make it loud or quiet, and copy the beat you play.', ['Tap a simple beat, then stop.', 'Let {o} answer.', 'Try loud, then very, very soft.'], 'Short ones with big, rounded ends are safest.'],
    'balldrop': ['Ball drop box', 'Gone. And back again!', 'The ball disappears, then rolls right out. {S’s} learning that it was there all along.', ['Drop the ball in and ask, “Where did it go?”', 'Point when it rolls out.', 'Then hand {o} the ball.'], 'It should be too big to fit in {p} mouth.'],
    'rings': ['Stacking rings', 'Off is easy. On comes later.', 'Lining up a hole with a post takes a lot of concentration.', ['Let {o} pull the rings off first.', 'Show one going on, then hand {o} the next.', 'Any order is fine. Sizes come much later.'], 'A rounded one is safer to fall on. The rings should be too big for {p} mouth.'],
    'busy': ['Busy board', 'All the things {s’s} not allowed to touch.', 'Switches, doors and wheels, just like yours, but these are for {o}.', ['Show {o} one thing at a time.', 'Say what it does: “Open the door!”', 'Then let {o} poke around alone while you watch.'], 'Every part should be fixed on tight, with no cords and no button batteries.'],
    'push': ['Push toy', 'Look who’s driving.', 'It gives {o} something steady to hold while {s} {practice|practices} walking.', ['Once {s} can pull up to stand, set it in front of {o}.', 'Walk along close by the first few times.', 'Stick to flat floors, away from stairs.'], 'Wide and heavy won’t tip. Skip walkers {s} {sit|sits} in.'],
    'pull': ['Pull-along toy', '{P} first little sidekick.', 'Once {s’s} walking, something that follows makes {o} want to keep going.', ['Pull it along and let {o} watch it follow you.', 'Then hand {o} the string.', 'Not walking yet? {S} can pull it over while sitting.'], 'Look for under 7 inches, and put it away after you play.'],
    'sorter': ['Shape sorter', 'Nope. Nope. Yes!', 'Turning a shape until it fits is real problem-solving.', ['Start with one shape and its hole.', 'Show {o}, then hand it over.', 'Add another once {s} {get|gets} the idea.'], 'Each shape should be too big to fit in {p} mouth.'],
    'puzzle': ['Knob puzzle', 'It goes… right… there.', 'Each piece has one spot, and {s} {get|gets} to find it.', ['Take out just one piece.', 'Show {o} where it goes, then let {o} try.', 'Say the name of each shape as it goes in.'], 'They should be big, and not budge.'],
    'woodblocks': ['Wooden blocks', '{S’ll} still love these at five.', 'First {s} {knock|knocks} it down. Then, one day, {s} {add|adds} a block.', ['Build a tower of two or three.', 'Let {o} add one, or flatten it.', 'Line some up and call it a train.'], 'Baby-safe paint, no splinters, and each one too big for {p} mouth.'],
    'crayons': ['Chunky crayons', '{P} first masterpiece.', '{S} {move|moves} {p} hand and a line shows up. That never gets old.', ['Tape some paper to the table.', 'Make one scribble, then hand {o} the crayon.', 'Stay close, since it may go straight in {p} mouth.'], 'Look for ones made for under-3s.'],
    'treasure': ['Treasure basket', 'You can make this one in two minutes.', 'Real things feel different: cold metal, smooth wood, soft cloth. {S} {get|gets} to compare.', ['Fill a low basket with five or six big, safe things from around the house.', 'Sit nearby and let {o} pick. No showing needed.', 'Swap a few things out each week.'], 'Big, smooth and clean, with no cords or loose parts. Stay close while {s} {explore|explores}.'],
    'pretend': ['Cup, spoon and teddy', 'Dinner is served, Teddy.', 'Doing what you do is how pretend play starts.', ['Pretend to feed Teddy.', 'Hand {o} the spoon and see what happens.', 'Next, give Teddy a nap or a big hug.'], 'Stitched ones can’t come off. Plastic ones can.']
  };
  /* What makes each toy page its own (Dec 22): [steps heading, the moment you'll hit, what helps, what to check before buying, photo]. */
  const TIP = {
    'cards': ['Nice and slow.', 'Diaper change getting loud?', 'Hold one up beside your face. It may buy you a minute.', 'Keep it simple.'],
    'mat': ['Back first, then tummy.', 'Not a fan of tummy time?', 'Keep it short, and put your face right down there. A minute counts.', 'Firm beats fluffy.', 'play-floor-company'],
    'soft-rattle': ['Shake it. Then wait.', 'No reaction?', '{S} may be going still to listen. That counts, too.', 'Give the seams a tug.'],
    'mirror': ['Set up the introduction.', 'Fussy on {p} tummy?', 'A face at eye level gives {o} a reason to look up.', 'It should never be real glass.', 'play-mirror-company'],
    'clothbook': ['Let the pictures do the work.', 'Stuck on one page?', 'Stay there. {S’s} still looking.', 'It’s going straight in {p} mouth.'],
    'mobile': ['Find a good spot.', 'See it from down there.', 'Lie under it yourself. If you only see thin edges, so {do|does} {s}.', 'Over the mat, not the crib.'],
    'wrist': ['One side at a time.', 'Watch for the pause.', '{S} {stop|stops}, {look|looks}, then {move|moves} it again. That’s {o} working it out.', 'Off for every sleep.'],
    'ring-rattle': ['Let {o} come to it.', 'Touch it to {p} palm.', '{P} fingers will often close around it on their own.', 'Thin to hold, too big to swallow.', 'play-easy-grip'],
    'grabball': ['Roll it, grab it, chew it.', 'Always losing toys under the sofa?', 'This one won’t roll far. The holes slow it down.', 'Give it a squeeze.'],
    'links': ['Start with just one.', 'Dropping toys on every walk?', 'Clip one to the stroller with a link or two.', 'Keep the chain short.'],
    'gym': ['Lay {o} down and watch.', 'Nothing happening?', 'Hang one toy lower, near {p} hand. One lucky hit gets {o} going.', 'Give it a shake first.', 'ms/m4-swipes'],
    'crinkle': ['Read it, then hand it over.', '{S} {ignore|ignores} the pictures?', 'That’s fine. Right now, the noise is the story.', 'Stitched, not glued.', 'play-crinkle-book'],
    'teether': ['Cool it down.', 'Keep two.', 'One in the fridge, one in {p} mouth. Then swap.', 'Skip the gel and the amber.'],
    'rattle': ['Hand it over, then hide it.', 'On the floor again?', 'Dropping it to hear the noise is the game. Picking it up is your part.', 'Bigger is safer.'],
    'shaker': ['Start the music.', 'Stop when {s} {stop|stops}.', 'Then start again when {s} {do|does}. {S’s} the conductor now.', 'Nothing should come out.'],
    'bowl': ['One bang, then wait.', 'Two bowls, two sounds.', 'Try wood, then plastic. {S’ll} hear the difference.', 'Light and unbreakable.', 'play-spoon-bowl'],
    'books': ['Point, name, repeat.', 'Leave a few on the floor.', '{S’ll} go for the ones {s} can reach.', 'The thicker, the better.', 'play-page-pat'],
    'softblocks': ['Build it. Lose it.', 'Be the sound effect.', 'A big “uh-oh!” right before the crash makes {o} wait for it.', 'Big, soft and light.', 'play-knock-stack'],
    'bathcups': ['Pour, splash, stack.', 'Hair wash coming up?', 'Let {o} pour water on your hand first. Then it’s {p} turn.', 'Look for holes in the bottom.'],
    'scarfbox': ['Leave one corner out.', 'Make your own.', 'Use an empty tissue box. Take out any plastic around the opening first.', 'Small scarves, not long ones.'],
    'cups': ['Three games to start with.', 'Going away?', 'They nest into one, and they work at the beach, in the bath and in a hotel room.', 'Run a finger around the edge.'],
    'ball': ['Sit down and roll.', '{S} won’t give it back?', 'Hold out your hands and wait. Letting go is the hard part.', 'Soft, and easy to grab.', 'play-ball-turns'],
    'flap': ['Ask first, then lift.', 'Lost a flap already?', 'It happens to all of them. Peek behind your hand instead.', 'Tough flaps last longer.', 'play-lift-flap'],
    'roller': ['Send it off.', 'Not crawling yet?', 'Roll it side to side in front of {o}. Reaching for it is good practice, too.', 'Where’s the bell?'],
    'popup': ['Pop one. Then wait.', '{S} only {want|wants} to close them?', 'Perfect. You open, {s} {close|closes}.', 'Try the buttons yourself.'],
    'drum': ['You play, {s} {answer|answers}.', 'Too loud already?', 'Put it on a rug, or let {o} use {p} hands.', 'Check the sticks.'],
    'balldrop': ['Drop it. Then wait.', 'Is {s} feeling around inside?', 'Good thinking. {S’s} looking for something {s} can’t see.', 'Check the ball.'],
    'rings': ['Take it apart first.', 'Hold the base for {o}.', 'It’s a lot easier when the post isn’t wobbling around.', 'Think about the post, too.'],
    'busy': ['Give {o} the tour.', 'Stuck on one latch?', 'Let {o} stay there. That’s the one {s’s} working on.', 'Pull on everything.'],
    'push': ['Start from standing.', 'Is it running away from {o}?', 'Try it on carpet first. The wheels roll slower there.', 'It has to hold {p} weight.'],
    'pull': ['You go first.', '{S} {keep|keeps} looking back?', 'Walking while checking on a friend is a lot at once. Slow down with {o}.', 'Short cord, always with you.'],
    'sorter': ['One shape at a time.', 'Cover the other holes.', 'Use your hand, so the right one is the only one left.', 'Chunky is good.'],
    'puzzle': ['Just one piece out.', 'Almost in?', 'Help {o} give it a nudge, instead of fixing it for {o}.', 'Tug on the knobs.'],
    'woodblocks': ['Build low.', 'They’re not only for towers.', 'Fill a bowl, tip it out, bang two together.', 'Smooth, and not too small.', 'play-stack-pair'],
    'crayons': ['Tape it down first.', 'Straight into {p} mouth?', 'Take it back, draw a line, and offer it again. Or try another day.', 'Chunky and non-toxic.'],
    'treasure': ['Fill it, then sit back.', 'Has {s} gone quiet?', 'That’s {o} concentrating. You can stop talking for a minute.', 'Nothing small, nothing sharp.'],
    'pretend': ['Feed Teddy first.', 'Now it’s your turn.', 'Open wide when {s} {offer|offers} you a bite.', 'Look at the eyes.', 'play-feed-teddy']
  };
  const SHORT = { cards: 'Bold cards', clothbook: 'Cloth book', mobile: 'Mobile' }; // on the three-across tiles; the page keeps the full name
  const toyTile = (ref, id) => [`toy-${id}.jpg?v=4`, SHORT[id] || TOY[id][0], go(`chg:Development:d:toy:${ref}:toy-${id}`)];
  const lone = (ref, id) => `<button class="media dvl-lone" onclick="${go(`chg:Development:d:toy:${ref}:toy-${id}`)}"><img src="${D}toy-${id}.jpg?v=4" alt=""><div><b>${F(TOY[id][0])}</b></div><span class="chev" aria-hidden="true">›</span></button>`;
  const heads = ([art, h, p, link]) => `<section class="card peach feature"><div class="spot">${S()[art]}</div><div class="copy"><div class="eyebrow">A LITTLE HEADS UP</div><h2>${F(h)}</h2><p>${F(p)}</p>${link ? K().link(link) : ''}</div></section>`;
  // One page, one question: which toy, and why now? What {s} {is} doing (photos) -> three that suit it -> one that's free. The rest is a tap away.
  const bestRow = ref => ([id, why]) => `<button class="media dvl-lone dvl-best" onclick="${go(`chg:Development:d:toy:${ref}:toy-${id}`)}"><img src="${D}toy-${id}.jpg?v=4" alt=""><div><b>${F(SHORT[id] || TOY[id][0])}</b><span>${F(why)}</span></div><span class="chev" aria-hidden="true">›</span></button>`;
  const D0 = 'chg:Development:d:';
  const more2 = (h, l) => `<section class="card"><h2>${F(h)}</h2><div class="rows">${l.map(([k, b, s, r], i) => `<a class="r" role="button" tabindex="0" onclick="${go(r)}"><span class="ic c${i}">${icon(k)}</span><span class="t"><b>${F(b)}</b><small>${F(s)}</small></span><span class="chev" aria-hidden="true">›</span></a>`).join('')}</div></section>`;
  const toys = ref => { const v = TOYS[ref], f = v.free;
    return S().page('toys', S().hero('Toys · ' + AGE[ref], v.h, v.p, `<div class="${v.blur ? 'dvl-blur' : ''}">${S().tiles(v.tiles)}</div>`)
      + S().sec(v.best[0], v.best[1], `<div class="dvl-bests">${v.best[2].map(bestRow(ref)).join('')}</div>`)
      + good(BLOCKS, v.tip[0], v.tip[1])
      + S().media(f[0], '', f[1], f[2], f[3], f[4] ? [f[4][0], D0 + f[4][1]] : null)
      + more2('Still curious?', [['blocks', 'All the toys for this age', 'Sorted by what they’re good for', D0 + 'toylist:' + ref], ['leaf', 'Is Montessori really better?', 'What it is, and what’s worth getting', D0 + 'montessori:' + ref]])
      + heads(v.up)); };
  const toylist = ref => { const v = TOYS[ref];
    return S().page('toylist', S().hero('All toys · ' + AGE[ref], v.all, 'Tap one to see how to play, and what to check before you buy.', S().big(v.img[0], v.img[2], v.img[1]))
      + v.g.map(([h, p, l]) => S().sec(h, p, l.length === 1 ? lone(ref, l[0]) : picks(l.map(id => toyTile(ref, id)), l.length === 3))).join('')); };
  const montessori = ref => { const m = MONT[ref];
    return S().page('montessori', S().hero('Montessori toys', 'Fancy name. Simple toys.', 'Montessori is a way of teaching where kids learn by doing. The toys follow the same idea.',
        S().tiles([['toy-balldrop', 'One job', 'Ball in, ball out', 'A wooden ball drop box'], ['toy-treasure', 'Real things', 'Wood, metal', 'A basket of household objects'], ['toy-puzzle', 'No buttons', 'No batteries', 'A wooden knob puzzle']]))
      + `<section class="card"><h2>${F('So, is it better for {o}?')}</h2><p>${F('There’s no proof of that for babies. The good studies are of Montessori schools, with older kids.')}</p></section>`
      + S().sec('But here’s what does help.', 'Simple toys, with you playing along. Pediatricians suggest the same.', S().round([['hand', 'Hands-on', 'Not a screen'], ['sit', 'Fits {p} age', 'Not too hard'], ['heart', 'With you', 'The best part']]))
      + S().sec('What’s worth getting now?', m[0], picks(m[1].map(id => toyTile(ref, id)), m[1].length === 3))
      + good(BLOCKS, 'Don’t pay extra for the word.', 'Any brand can use it. A pot and a wooden spoon count, too.', ['All toys for this age', 'chg:Development:d:toylist:' + ref])); };
  const WIDE = new Set(['balldrop', 'bathcups', 'busy', 'clothbook', 'crayons', 'drum', 'grabball', 'links', 'mirror', 'mobile', 'popup', 'pull', 'puzzle', 'roller', 'scarfbox', 'shaker', 'softblocks', 'teether', 'woodblocks', 'wrist']); // larger 3:2 photos, Dec 22
  // Dec 28: the picture shows the toy being played with, and the safety check gets its own photo where that helps.
  const USE = {
    balldrop: () => S().tiles([['use-balldrop-in', 'In it goes', 'And it’s gone', 'A baby pushing a ball into the hole on top of a wooden box'], ['use-balldrop-out', 'There it is', 'It never left', 'The same baby reaching for the ball in the tray']]),
    rings: () => S().big('use-rings', 'A baby lifting a ring off a stacking toy while a parent holds the base', '50% 40%'),
    ball: () => S().big('use-ball', 'A dad and baby rolling a soft ball to each other', '50% 50%'),
    scarfbox: () => S().big('use-scarfbox', 'A baby pulling a small cloth out of a hole in a wooden box', '50% 50%'),
    sorter: () => S().big('use-sorter', 'A baby about to drop a round block into a round hole', '50% 50%'),
    popup: () => S().big('use-popup', 'A baby pressing a button as a little bear pops up', '50% 50%'),
    push: () => S().big('use-push', 'A baby holding a push toy, with a parent close beside', '50% 50%'),
    pull: () => S().big('use-pull', 'A baby pulling a wooden duck on a short cord', '50% 50%'),
    cups: () => S().big('use-cups', 'A baby lifting a cup and finding a toy bunny underneath', '50% 50%'),
    roller: () => S().big('use-roller', 'A baby crawling after a rolling wooden toy', '50% 50%'),
    wrist: () => S().big('use-wrist', 'A baby on a mat looking toward a soft rattle on one wrist', '50% 50%') };
  const CHECK = { ball: ['Give it a good squeeze.', 'use-ball-squeeze', 'Still too big for {p} mouth when it’s squashed? Then it’s a good one.'] };
  const toy = (ref, id) => { const t = TOY[id], x = TIP[id], c = CHECK[id];
    return S().page('toy', S().hero(t[0], t[1], t[2], USE[id] ? USE[id]() : `<img class="heroimage ${WIDE.has(id) ? 'dvl-toyw' : 'dvl-toy'}" src="${D}toy-${id}${WIDE.has(id) ? '-wide' : ''}.jpg?v=4" alt="${F(t[0])}">`) + steps(x[0], t[3])
      + (x[4] && !(USE[id] && id === 'ball') ? `<section class="card"><h2>${F(x[1])}</h2><div class="media"><img src="${D + x[4]}.jpg" alt=""><div><span>${F(x[2])}</span></div></div></section>` : S().say(x[1], x[2]))
      + (c ? `<section class="card"><h2>${F(c[0])}</h2><div class="media"><img src="${D + c[1]}.jpg" alt=""><div><span>${F(c[2])}</span></div></div></section>` : '')
      + good(BLOCKS, x[3], c ? 'Fabric or knit works well.' : t[4], ['More toys for this age', D0 + 'toylist:' + ref])); };

  /* ---------- Books ----------
     Read together from birth; what fits changes with age (AAP early literacy; HealthyChildren.org). */
  const BOOKS = {
    2: { h: '{S’s} here for your voice.', p: 'The story can wait. Read {o} anything you like, and enjoy the cuddle.', img: ['play-book-voices', '50% 40%', 'A mom reading to a newborn on her lap'],
      w: ['So, what do you read?', 'Bold pictures for {p} eyes, and words that are fun to say.', [['toy-cards', 'Bold shapes', 'Easiest to see'], ['book-rhymes', 'Rhymes', 'Sing them, too'], ['toy-crinkle', 'Cloth books', 'Soft to hold']]],
      how: ['Where do you hold it?', 'play-tummy-picture', '8 to 12 inches away.', 'That’s where {s} {see|sees} best, even at tummy time.'],
      r: ['Is {s} even enjoying this?', 'Watch closely. {S’s} telling you.', [['eye', 'Wide eyes', '“What’s that?”'], ['kick', 'Kicking', '“Keep going!”'], ['stop', 'Looking away', '“All done.”']]],
      gtk: ['One page counts.', 'It’s {p} very first story. There’s no need to finish it.'] },
    4: { h: 'Yes, {s’s} eating the book.', p: 'Grabbing, patting and chewing are how {s} {check|checks} it out.', img: ['play-page-pat', '50% 35%', 'A mom and baby with a board book'],
      w: ['So pick ones that can take it.', 'Soft or sturdy, and safe to chew.', [['toy-crinkle', 'Cloth', 'Fun to squeeze'], ['book-faces', 'Baby faces', 'Always a hit'], ['toy-cards', 'Bold shapes', 'Still a favorite']]],
      how: ['Let {o} hold it.', 'play-crinkle-book', 'You do the talking.', 'Tell {o} what’s in the picture while {s} {pat|pats} it.'],
      r: ['Put on a little show.', '{S’s} watching you as much as the book.', [['face', 'Your face', 'Big smiles'], ['chat', 'Your voice', 'High, low, silly'], ['point', 'Your finger', 'Point and name']]],
      gtk: ['You don’t have to finish it.', 'Skip pages, go backward or stop after two.'] },
    6: { h: '“Look, a dog!”', p: 'Point to a picture and say what it is. That’s how {s} {learn|learns} the words.', img: ['books-hero', '50% 40%', 'A mom reading a board book with a baby on her lap'],
      w: ['Board books are your friend.', 'They’re easy to grab, and they survive the chewing.', [['toy-books', 'Board books', 'Thick pages'], ['book-faces', 'Baby faces', 'Real photos'], ['toy-crinkle', 'Textures', 'Things to feel']]],
      how: ['{S} {want|wants} to turn the page.', 'play-rhyming-page', 'Lift it a little.', 'Then {s} can push it over. Backward is fine.'],
      r: ['Now, be the dog.', 'Act it out, and {s} may copy you.', [['chat', 'Say it', '“Woof, woof!”'], ['face', 'Make the face', 'Tongue out'], ['clock', 'Then wait', 'It’s {p} turn']]],
      gtk: ['Won’t sit still?', 'Keep reading while {s} {play|plays} beside you.'] },
    9: { h: '“Where’s the dog?”', p: '{S} can’t answer yet. Ask anyway. That’s how conversations start.', img: ['play-lift-flap', '50% 60%', 'A dad and baby with a lift-the-flap book'],
      w: ['Look for a little surprise.', 'Something to find, something to name, something to say again.', [['toy-flap', 'Lift the flap', 'Who’s in there?'], ['book-words', 'First words', 'Ball, cup, dog'], ['book-rhymes', 'Rhymes', 'Easy to learn']]],
      how: ['Let {o} pick.', 'play-page-pat', 'Hold up two books.', 'See which one {s} {reach|reaches} for. That’s the one.'],
      r: ['Then follow {p} lead.', '{S} may have {p} own plans for this book.', [['hand', 'Patting it?', 'Say what it is'], ['turn', 'Flipping?', 'Go with {o}'], ['eye', 'Distracted?', 'Point together']]],
      gtk: ['One page is all {s} {want|wants}?', 'Then stay on it. A few minutes is plenty.'] },
    12: { h: 'This one? Again?', p: 'Yes, again. Hearing the same words over and over helps {o} learn them.', img: ['play-open-close', '50% 40%', 'A mom and baby opening a board book'],
      w: ['Pick ones you won’t mind repeating.', 'Short books about things {s} {know|knows} are great right now.', [['toy-flap', 'Lift the flap', '{P} turn now'], ['book-stories', 'Stories', 'Nice and short'], ['book-words', 'First words', 'Cup. Dog. Ball.']]],
      how: ['Let {o} be in charge.', 'play-action-book', '{S} {pick|picks}. {S} {turn|turns}.', 'Talk about whatever page {s} {land|lands} on.'],
      r: ['And one before bed?', 'Same time each night, and {s’ll} know what comes next.', [['bookx', 'A book', 'A few minutes'], ['heart', 'A cuddle', 'Lights low'], ['moon', 'Then bed', 'Still awake']]],
      gtk: ['Know it by heart?', 'Leave off the last word. {S} may fill it in with a sound.'] }
  };
  const roundX = l => `<div class="symptoms">${l.map(([k, b, t], i) => `<div><span class="qicon c${i}">${k === 'moon' ? S().ic('<path d="M19.5 14.500A8 8 0 1 1 10 4.500a6.5 6.5 0 0 0 9.5 10Z"/>') : icon(k === 'bookx' ? 'book' : k)}</span><strong>${F(b)}</strong><small>${F(t)}</small></div>`).join('')}</div>`;
  const books = ref => { const b = BOOKS[ref];
    return S().page('books', S().hero('Books · ' + AGE[ref], b.h, b.p, S().big(b.img[0], b.img[2], b.img[1]))
      + S().sec(b.w[0], b.w[1], S().tiles(b.w[2])) + S().media(b.how[0], '', b.how[1], b.how[2], b.how[3]) + S().sec(b.r[0], b.r[1], roundX(b.r[2])) + good(BOOK, b.gtk[0], b.gtk[1])); };

  /* ---------- Baby signs ----------
     Teaching from 6–7 months, signing back a couple of months later, talking while signing: HealthyChildren.org
     ("These Hands Were Made for Talking"). The arm photos match the main page's (Yarden, Dec 22). Data: js/dec1.js. */
  const SG = () => window.DEV_SIGNS, signPic = k => `${D}gen/sign-${k}.jpg`;
  // Dec 22 (Yarden): our own photos instead of videos. Every sign shows two (she asked why some had one): where your hand starts, then what it does. [photo, what to do, one line]; "-2" is the second position. v = what a baby's version may look like.
  const POSE = {
    milk: { p: [['milk-2', 'Open hand', 'Like holding a cup'], ['milk', 'Squeeze', 'Then open again']], v: 'It may look like a little wave, or one fist opening and closing.' },
    more: { p: [['more-2', 'Hands apart', 'Fingertips pinched'], ['more', 'Tap together', 'Two or three times']], v: 'Often it’s a clap, or two fists bumping.' },
    done: { p: [['done', 'Palms facing you', 'Both hands up'], ['done-2', 'Twist them out', 'Back and forth']], v: 'Often both arms just go up and wave around.' },
    eat: { p: [['eat-2', 'Pinched fingers', 'Near your mouth'], ['eat', 'Tap your lips', 'A few times']], v: 'A hand in {p} mouth, most likely. Look at the clock, too.' },
    water: { p: [['water-2', 'Three fingers up', 'Like a “W”'], ['water', 'Tap your chin', 'Once or twice']], v: 'One finger poking near {p} mouth may be all you get.' },
    sleep: { p: [['sleep-2', 'Open hand', 'Up by your eyes'], ['sleep', 'Close it', 'Down at your chin']], v: 'It may look a lot like rubbing {p} face. Sleepy either way.' },
    bath: { p: [['bath', 'Fists up', 'On your chest'], ['bath-2', 'Rub down', 'Then up again']], v: 'Watch for {o} patting or rubbing {p} tummy.' },
    diaper: { p: [['diaper-2', 'Open at your hips', 'Two fingers, one thumb'], ['diaper', 'Tap them closed', 'A couple of times']], v: 'Patting {p} hips or the diaper itself gets the point across.' },
    help: { p: [['help-2', 'Fist on palm', 'With your thumb up'], ['help', 'Lift them', 'Both together']], v: 'It may be one hand banging on the other.' },
    mom: { p: [['mom-2', 'Open hand', 'Thumb toward you'], ['mom', 'Tap your chin', 'With your thumb']], v: 'It could be a finger on {p} chin, or {p} whole hand on {p} face.' },
    dad: { p: [['dad-2', 'Open hand', 'Thumb toward you'], ['dad', 'Tap your forehead', 'With your thumb']], v: 'It may land on {p} ear or the top of {p} head.' },
    book: { p: [['book-2', 'Palms together', 'A closed book'], ['book', 'Open them', 'Pinkies touching']], v: 'It can look like a clap that stops halfway.' },
    ball: { p: [['ball-2', 'Curved hands', 'A little apart'], ['ball', 'Tap fingertips', 'Like holding a ball']], v: 'It can look a lot like “more.” Check what {s’s} looking at.' },
    play: { p: [['play', 'Thumb and pinky', 'Other fingers down'], ['play-2', 'Twist', 'Back and forth']], v: 'Two wiggly hands count. The finger shape comes much later.' },
    dog: { p: [['dog', 'Pat your leg', 'Once or twice'], ['dog-2', 'Snap', 'Like calling a dog']], v: 'You’ll see the pat. The snap can wait a few years.' }
  };
  const signTile = (k, set) => { const s = SG().SIGNS[k], start = set === 'start';
    return `<button class="t dz-sign2${start ? '' : ' dz-sign'}"${!start && SG().START.includes(k) ? ' data-start="1" hidden' : ''} data-g="${s.g}" data-w="${s.w.toLowerCase()}" onclick="openPage('chg:Development:d:sign:${k}:'+(${start ? "'start'" : "(this.closest('.dz-signs')||{dataset:{}}).dataset.g||'all'"}))"><img src="${signPic(k)}" alt="" loading="lazy"><b>${F(s.w)}</b></button>`; };
  const signs = () => { const early = typeof earlyBday === 'function' && earlyBday();
    return S().page('signs', S().hero('Baby signs', 'Give little hands a way to talk', 'Simple signs let {o} tell you what {s} {want|wants}, before the words come.', S().big('play-signs', 'A dad signing “more” to a baby in a high chair', '50% 30%'))
      + S().sec('Start with three.', 'They’re the ones {s’ll} want most. Tap one to see how.', `<div class="tiles three signs dvl-picks">${SG().START.map(k => signTile(k, 'start')).join('')}</div>`)
      + S().sec('So how do you teach it?', 'Do it when it’s happening, not as a lesson.', S().round([['chat', 'Say it, too', '“More?”'], ['cup', 'Every time', 'At each meal'], ['arms', 'Everyone', 'Same sign']]))
      + good(K().A.clock(), 'When will {s} sign back?', early ? 'Start at 6 or 7 months, and give it a couple of months. Born early? Often a little later.' : 'Start at 6 or 7 months, and you may see one by 8 or 9.')
      + S().media('Wait, was that a sign?', '', 'tile-12-social', 'It won’t look like yours.', 'If a messy clap gets {o} more banana, it’s working.')
      + S().say('But will {s} still learn to talk?', 'Yes. Signing won’t slow it down, as long as you keep saying the words.')
      + `<section class="card dz-signs" data-g="all"><h2>${F('Ready for a few more?')}</h2><p>${F('Pick what {s} {love|loves} or {ask|asks} for all day.')}</p><label class="dz-find"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg></span><input type="search" placeholder="${F('Find a sign')}" aria-label="${F('Find a sign')}" oninput="dzSignFilter(this)"></label>`
      + `<div class="dz-chips" role="group" aria-label="${F('Sign groups')}">${SG().GROUPS.map(([g, l]) => `<button data-g="${g}" aria-pressed="${g === 'all'}" onclick="dzSignFilter(this,'${g}')">${F(l)}</button>`).join('')}</div>`
      + `<div class="tiles three signs dvl-picks">${Object.keys(SG().SIGNS).map(k => signTile(k)).join('')}</div><p class="dz-none" hidden>${F('No sign with that name yet.')}</p></section>`); };
  const signCard = k => { const s = SG().SIGNS[k], q = POSE[k];
    const pics = `<div class="tiles dvl-pose">${q.p.map(([f, b, t], n) => `<div class="t"><img src="${signPic(f)}" alt="${F(b)}"><b>${n + 1}. ${F(b)}</b><small>${F(t)}</small></div>`).join('')}</div>`;
    return `<article class="dvc-card" aria-label="${F(s.w)}">${S().hero('Baby signs', s.w, s.means, pics)}`
      + S().say('What will {p} version look like?', q.v)
      + `<section class="card"><h2>${F('When do you use it?')}</h2><div class="rows dvl-when">${s.today.map(([, t, sub]) => `<div class="r still"><span class="t"><b>${F(t)}</b><small>${F(sub)}</small></span></div>`).join('')}</div></section></article>`; };
  const deck = (kind, word, list, i, all, card) => { const W = word[0].toUpperCase() + word.slice(1);
    setTimeout(() => { const t = document.querySelector('#main .dvc-track'); if (t) { t.scrollLeft = i * t.children[0].offsetWidth; dvcSync(t); } }, 0);
    return S().page(kind, `<div class="dvc" data-i="-1"><div class="dvc-top"><p class="dvc-count">${F(W)} <b>${i + 1}</b> ${F('of')} ${list.length}</p><button class="dvc-all" onclick="(typeof historyStack!=='undefined'&&historyStack[historyStack.length-1]==='${all}')?back():openPage('${all}')">${F(`All ${word}s`)} <span aria-hidden="true">×</span></button></div>`
      + `<div class="dvc-track" onscroll="dvcSync(this)">${list.map(card).join('')}</div>`
      + `<div class="dvc-nav"><button class="dvc-prev" onclick="dvcGo(this,-1)" aria-label="${F(`Previous ${word}`)}"><span aria-hidden="true">‹</span> ${F('Previous')}</button><span class="dvc-dots" aria-hidden="true">${list.map((_, k) => `<i${k === i ? ' class="is-on"' : ''}></i>`).join('')}</span><button class="dvc-next" onclick="dvcGo(this,1)">${F(`Next ${word}`)} <span aria-hidden="true">›</span></button></div></div>`); };
  const sign = (k, set) => { const l = SG().signSet(set).slice(); if (!l.includes(k)) l.unshift(k); return deck('sign', 'sign', l, l.indexOf(k), 'chg:Development:d:signs', signCard); };

  /* ---------- All milestones ----------
     The one full checklist. Dec 22 (Yarden): photos only, all Ahead's own, and nothing to tap but Seen it. No CDC videos or stills. */
  const PIC = { 'Laughs': 'tile-6-social', 'Takes turns making sounds with you': 'area-6-talking', 'Blows raspberries': 'tile-2-talking', 'Squeals': 'tile-6-talking', 'Rolls tummy to back': 'roll-tummy-back',
    'Shows different facial expressions': 'play-mirror-faces', 'Looks when you call their name': 'tile-9-social', 'Enjoys peekaboo': 'play-peekaboo', 'Makes repeated babbles': 'tile-9-talking', 'Bangs objects together': 'play-bang-two', 'Looks for a dropped object': 'tile-12-thinking', 'Passes objects between hands': 'tile-9-movement', 'Sits without support': 'sit-side',
    'Joins games like pat-a-cake': 'tile-12-social', 'Waves goodbye': 'tile-12-talking', 'Uses a name for a parent': 'play-song-pause', 'Puts an object in a container': 'play-put-in', 'Looks for something you hide': 'play-hidden-toy', 'Pulls up to stand': 'walk-pull', 'Steps while holding furniture': 'walk-cruise', 'Picks up small things with thumb and finger': '../feeding_new/le-pincer',
    'May be shy or clingy with strangers': 'gen/ms-shy', 'Reacts when you leave': 'gen/ms-leaves', 'Raises arms to be picked up': 'gen/ms-arms-up', 'Gets into sitting': 'gen/ms-gets-up', 'Rakes food with fingers': 'gen/ms-rakes', 'Pauses or stops at “no”': 'gen/ms-no', 'Drinks from an open cup you hold': 'gen/ms-open-cup' };
  // Every milestone picture in the app comes from here, on every page: Ahead's own photo, never a video.
  const baseThumb = window.devThumb; let PIC_BY_KEY = null;
  window.devThumb = key => { if (!PIC_BY_KEY && typeof journeySkillKey === 'function') { PIC_BY_KEY = {}; Object.keys(PIC).forEach(l => { PIC_BY_KEY[journeySkillKey(l)] = PIC[l]; }); }
    const pic = PIC_BY_KEY && PIC_BY_KEY[key], own = !pic && window.devOwnThumb && devOwnThumb(key);
    if (pic || own) return { src: pic ? `${D}${pic}.jpg` : `${D}ms/${own}.jpg?v=2`, video: false };
    const t = baseThumb && baseThumb(key); return t && /^assets\//.test(t.src) ? t : null; };
  window.devMediaHTML = (key, title) => { const t = devThumb(key); return t ? `<figure class="dev-photo is-own"><img src="${t.src}" alt="${title || ''}" loading="lazy"></figure>` : ''; };
  window.devLibPic = l => PIC[l] ? `${D}${PIC[l]}.jpg` : null;
  const AREA = [['Social', 'How {s} {connect|connects} with you.'], ['Talking', 'How {s} {talk|talks} and {listen|listens}.'], ['Thinking', 'What {s’s} figuring out.'], ['Movement', 'How {s} {move|moves}.']];
  const HERO = { 2: ['{S’s} just getting started.', 'hero-2'], 4: ['Look at all {s} can do.', 'hero-4'], 6: ['There’s a lot going on in there.', 'area-6-thinking'], 9: ['{S’s} been busy.', 'hero-9'], 12: ['What a year it’s been.', 'hero-12'] };
  // Short enough to scan (Dec 22): [title, one line]. The key stays the CDC skill, so 'Seen it' saves the same milestone everywhere.
  const MS = {
    'Settles with your voice or touch': ['Settles with you', 'When you talk or cuddle'],
    'Looks at your face': ['Looks at your face', 'While you hold {o}'],
    'Seems glad to see you': ['Happy to see you', 'A wiggle, a brighter face'],
    'Smiles back at you': ['Smiles back at you', 'When you smile first'],
    'Makes sounds beyond crying': ['Makes new sounds', 'Little “ah” and “eh”'],
    'Responds to loud sounds': ['Notices loud sounds', 'Startles, or goes still'],
    'Watches you move': ['Watches you move', '{P} eyes follow you'],
    'Looks at a toy for a few seconds': ['Looks at a toy', 'For a few seconds'],
    'Lifts head during tummy time': ['Lifts {p} head', 'During tummy time'],
    'Moves both arms and legs': ['Moves arms and legs', 'Both sides, not just one'],
    'Briefly opens hands': ['Opens {p} hands', 'Briefly, now and then'],
    'Smiles to get your attention': ['Smiles first', 'To get your attention'],
    'Chuckles during play': ['Chuckles', 'Shorter than a full laugh'],
    'Uses sounds or movement to keep your attention': ['Calls you back', 'With a sound or a wiggle'],
    'Coos': ['Coos', 'Soft “oo” and “ah”'],
    'Makes sounds back to you': ['Answers you', 'With sounds of {p} own'],
    'Turns toward your voice': ['Turns to your voice', 'When you’re nearby'],
    'Opens for breast or bottle when hungry': ['Opens up for milk', 'When {s’s} hungry'],
    'Studies their hands': ['Studies {p} hands', 'Like {s} just found them'],
    'Keeps head steady while held': ['Holds {p} head up', 'With no hand behind it'],
    'Holds a toy placed in their hand': ['Holds a toy', 'When you hand it over'],
    'Swipes at toys': ['Swipes at toys', 'Swinging a whole arm'],
    'Brings hands to mouth': ['Tastes {p} hands', 'To find out what they are'],
    'Pushes onto elbows during tummy time': ['Up on {p} elbows', 'During tummy time'],
    'Knows familiar people': ['Knows {p} people', 'And lights up for them'],
    'Likes looking at self in a mirror': ['Likes the mirror', 'Who’s that cute baby?'],
    'Laughs': ['Laughs', 'Out loud, at a funny face'],
    'Takes turns making sounds with you': ['Takes turns talking', 'A sound, then your turn'],
    'Blows raspberries': ['Blows raspberries', 'Tongue out, all bubbles'],
    'Squeals': ['Squeals', 'High, loud and happy'],
    'Puts things in mouth to explore': ['Tastes everything', 'To find out what it is'],
    'Reaches to grab a toy': ['Reaches for a toy', 'The one {s} {want|wants} most'],
    'Closes lips to show they don’t want more food': ['Closes {p} lips', 'When {s’s} full'],
    'Rolls tummy to back': ['Rolls over', 'From tummy to back'],
    'Pushes up with straight arms on tummy': ['Up on straight arms', 'During tummy time'],
    'Leans on hands when sitting': ['Leans on {p} hands', 'To stay sitting up'],
    'May be shy or clingy with strangers': ['Shy with strangers', 'Stays close to you'],
    'Shows different facial expressions': ['Makes lots of faces', 'Happy, sad, surprised'],
    'Looks when you call their name': ['Looks up at {p} name', 'When you call it'],
    'Reacts when you leave': ['Reacts when you go', 'Looks, reaches or cries'],
    'Enjoys peekaboo': ['Loves peekaboo', 'Waits for your face'],
    'Makes repeated babbles': ['Babbles', '“Mamama” or “bababa”'],
    'Raises arms to be picked up': ['Lifts {p} arms', 'To be picked up'],
    'Looks for a dropped object': ['Looks for what fell', 'To see where it went'],
    'Bangs objects together': ['Bangs two things', 'Together, for the noise'],
    'Gets into sitting': ['Sits up on {p} own', 'From lying down'],
    'Passes objects between hands': ['Passes a toy across', 'From hand to hand'],
    'Rakes food with fingers': ['Rakes in food', 'With all {p} fingers'],
    'Sits without support': ['Sits without help', 'Both hands free to play'],
    'Joins games like pat-a-cake': ['Plays pat-a-cake', 'Joins in when you start'],
    'Waves goodbye': ['Waves goodbye', 'Often after you do'],
    'Uses a name for a parent': ['Has a name for you', 'Like “mama” or “dada”'],
    'Pauses or stops at “no”': ['Pauses at “no”', 'For a moment, at least'],
    'Puts an object in a container': ['Puts things in', 'Like a block in a cup'],
    'Looks for something you hide': ['Hunts for a toy', 'After you hide it'],
    'Pulls up to stand': ['Pulls up to stand', 'Holding onto the sofa'],
    'Steps while holding furniture': ['Cruises', 'Steps along the furniture'],
    'Drinks from an open cup you hold': ['Drinks from a cup', 'No lid, while you hold it'],
    'Picks up small things with thumb and finger': ['Picks up tiny things', 'With thumb and finger']
  };
  const LEAD = { 2: 'Tiny things, but they’re big news.', 4: 'Smiles, chats and a lot of grabbing.', 6: 'Rolling, reaching, laughing out loud.', 9: 'Sitting, babbling, missing you.', 12: 'Waving, cruising, copying you.' };
  const allPage = ref => { const hb = window.hubBabyify || (x => x), seen = l => typeof skillSeen === 'function' && skillSeen(l), by = ref === 12 ? '12 months' : ref + ' months';
    const card = ([d, h]) => `<section class="card"><h2>${F(h)}</h2><div class="rows dvl-ms">${(DEVELOPMENT_DOMAINS[ref][d] || []).map(l => { const k = journeySkillKey(l), t = hb(F(clearMilestone(l))), m = MS[l] || [clearMilestone(l), window.devShort && devShort(k)];
      return `<div class="dev-skill r still"><span class="dv2-thumb is-small"><img src="${(devThumb(k) || {}).src || ''}" alt="" loading="lazy"></span><span class="t"><b>${F(m[0])}</b>${m[1] ? `<small>${F(m[1])}</small>` : ''}</span>${seen(l) ? `<span class="hub-chip is-done">${F('Seen')} ✓</span>` : `<button class="hub-seen" aria-label="${F('Seen it')}: ${t}" onclick="hubSeen('${k}')">${F('Seen it')}</button>`}</div>`; }).join('')}</div></section>`;
    return S().page('all', S().hero('All milestones · by ' + by, HERO[ref][0], `${LEAD[ref]} Most babies do these by ${by}, in no set order.`, S().big(HERO[ref][1], '', '50% 40%'))
      + AREA.map(card).join('')
      + `<section class="card"><h2>${F('What if something’s missing?')}</h2><p>${F(`Not doing one of these by ${by}? Ask {p} pediatrician. No need to wait for a checkup.`)}</p><p class="after">${F('Lost a skill {s} used to have? Call {p} pediatrician.')}</p></section>`); };

  /* ---------- Routes ---------- */
  const base = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a, b, c] = String(p).split(':');
    if ((cat === 'Development' || cat === 'Daily rhythm') && screen === 'd' && window.DVST && window.DEV_PLAY && !window.__dvxOld && ['more', 'idea', 'toys', 'toy', 'books', 'all', 'signs', 'sign', 'montessori', 'toylist'].includes(a)) {
      const ref = PLAY[b] ? Number(b) : devRef(b === undefined || b === '' ? developmentMonth(actualMonth()) : Number(b));
      if (a === 'signs' && window.DEV_SIGNS) return signs();
      if (a === 'sign' && window.DEV_SIGNS && DEV_SIGNS.SIGNS[b]) return sign(b, c);
      if (a === 'more') return more(ref);
      if (a === 'idea' && c === 'sound-answer') return window.changesRoute('chg:Development:d:sounds:4'); // Dec 23: the old one-idea page is now part of First little sounds
      if (a === 'idea') { const h = idea(ref, c); if (h) return h; }
      if (a === 'toys') return toys(ref);
      if (a === 'toylist') return toylist(ref);
      if (a === 'montessori') return montessori(ref);
      if (a === 'toy') { const id = String(c || '').replace(/^toy-/, ''); return TOY[id] ? toy(ref, id) : toys(ref); }
      if (a === 'books') return books(ref);
      if (a === 'all') return allPage(ref);
    }
    return base.apply(this, arguments);
  };
  Object.keys(TOYS).forEach(k => { TOYS[k].ids = [...new Set(TOYS[k].g.flatMap(g => g[2]).concat(MONT[k][1], TOYS[k].best[2].map(b => b[0])))]; });
  window.DEV_LIB = { POSE, PLAY, IDEA, TOYS, TOY, TIP, BOOKS, LINE, MONT, MS };
})();
