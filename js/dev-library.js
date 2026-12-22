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
  const PLAY = {
    2: { h: 'You’re the best toy in the house.', img: ['play-floor-company', '60% 45%', 'A dad lying on the floor, face to face with a baby'], g: [
      ['Wide awake and looking around?', 'Good timing. {S’s} ready to take it all in.', ['close-face', 'smile-pause', 'bold-picture', 'floor-company']],
      ['Happiest in your arms?', 'Then play right there.', ['chest-chat', 'song-listen', 'book-voices', 'slow-song']],
      ['Too much to do today?', 'Play can happen along the way.', ['change-chat', 'outside-pause']]] },
    4: { h: 'Now {s} {play|plays} back.', img: ['play-crinkle-book', '50% 60%', 'A baby on the floor reaching for a crinkle book'], g: [
      ['Give those hands a job.', '{S’s} starting to grab, squeeze and shake.', ['easy-grip', 'crinkle-book']],
      ['Head for the floor.', 'It gives {o} the most room to move.', ['barefoot-kicks', 'tummy-picture', 'follow-toy', 'touch-rhyme']],
      ['Go for a giggle.', 'Funny faces and silly voices work well.', ['mirror-company', 'sock-puppet']],
      ['Need something quieter?', 'Cuddle up with one of these.', ['page-pat', 'lap-sway']]] },
    6: { h: 'Everything’s a game now.', img: ['play-mirror-faces', '60% 45%', 'A mom and baby making faces in a mirror'], g: [
      ['Get {o} moving.', 'It’s all practice for rolling and sitting.', ['supported-reach', 'roll-interest', 'two-hands', 'feet-discovery']],
      ['Want to hear that laugh?', 'Your face is all you need.', ['peek-face', 'mirror-faces']],
      ['Make a little noise.', '{S’s} finding out what {s} can do.', ['floor-drum', 'sound-side']],
      ['Winding down?', 'Something slow to look at and listen to.', ['rhyming-page', 'leaf-watch']]] },
    9: { h: 'Again? Again!', img: ['play-knock-stack', '50% 40%', 'A laughing baby with two soft blocks'], g: [
      ['Make something disappear.', '{S’s} learning that it’s still there, even when it’s hidden.', ['hidden-toy', 'peek-corner']],
      ['Give {o} something to do.', 'Dump it, bang it, knock it over.', ['empty-basket', 'knock-stack', 'spoon-bowl', 'lift-flap']],
      ['Pass it back and forth.', 'It’s a first taste of conversation.', ['ball-turns', 'roll-ball', 'hello-wave', 'song-pause']]] },
    12: { h: 'Whatever you’re doing, {s} {want|wants} in.', img: ['play-stir-bowl', '50% 55%', 'A dad and baby stirring bowls together'], g: [
      ['Let {o} do what you do.', 'Copying you is how pretend play starts.', ['pretend-cup', 'feed-teddy', 'stir-bowl', 'action-book']],
      ['Put it in. Take it out. Repeat.', 'Letting go in the right spot takes practice.', ['put-in', 'two-baskets', 'stack-pair', 'open-close']],
      ['Give it a name.', 'Point, say the word, and see what {s} {do|does}.', ['follow-point', 'body-song']]] }
  };
  const ideaIds = ref => PLAY[ref].g.flatMap(g => g[2]);
  const ideaGroup = (ref, id) => (PLAY[ref].g.find(g => g[2].includes(id)) || [''])[0];
  const more = ref => { const v = PLAY[ref], w = P().awake(ref);
    return S().page('more', S().hero('Play ideas · ' + AGE[ref], v.h, w ? `{S’s} usually up for ${w} at a time. A few minutes of play is plenty.` : 'A few minutes of play is plenty. Pick whatever suits the moment.', S().big(v.img[0], v.img[2], v.img[1]))
      + v.g.map(([h, p, l]) => S().sec(h, p, picks(l.map(id => [P().file(id), P().title(id), go(`chg:Development:d:idea:${ref}:${id}`)])))).join('')
      + good(K().A.clock(), 'How do you know {s’s} done?', 'Looking away or fussing means “enough for now.”')); };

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
  const ideaCard = (ref, id) => { const c = IDEA[id], ahead = P().ahead(ref);
    return `<article class="dvc-card" aria-label="${F(P().title(id))}">${S().hero(ideaGroup(ref, id).replace(/[.?!]$/, '') + ahead, P().title(id), c[0], `<img class="heroimage dvl-square" src="${D + P().file(id)}" alt="">`)}`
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
    2: { h: '{S} {don’t|doesn’t} need much yet.', p: '{S} {see|sees} bold shapes best, and your face beats any toy.', img: ['play-bold-picture', '50% 45%', 'A newborn looking at a striped card'], g: [
      ['Something to look at.', 'Black-and-white shapes are the easiest for {o} to see.', ['cards', 'clothbook', 'mobile']],
      ['A spot on the floor.', 'It makes tummy time a lot more fun.', ['mat', 'mirror']],
      ['A soft little sound.', 'Quiet enough that {s} {want|wants} to find it.', ['soft-rattle', 'wrist']]] },
    4: { h: '{P} hands want in.', p: 'Now that {s} can grab, anything light and easy to hold is fun.', img: ['play-easy-grip', '50% 45%', 'A baby reaching for a ring rattle'], g: [
      ['Easy to grab.', 'Look for rings and holes {p} fingers can hook onto.', ['ring-rattle', 'grabball', 'links']],
      ['Fun to swipe, squeeze and chew.', 'It’s all going in {p} mouth, so pick ones that can take it.', ['gym', 'crinkle', 'teether']]] },
    6: { h: 'If it makes a noise, {s’s} in.', p: '{S} {reach|reaches}, {bang|bangs} and {chew|chews} everything. Good toys can handle all three.', img: ['play-floor-drum', '50% 45%', 'A baby patting an upside-down tub'], g: [
      ['Shake it. Bang it.', '{S’s} finding out that {s} made that sound.', ['rattle', 'shaker', 'bowl']],
      ['Pull it, pour it, knock it over.', 'Same game: what happens if I do this?', ['scarfbox', 'bathcups', 'softblocks']],
      ['And one for your lap.', 'Thick pages {s} can grab, chew and help you turn.', ['books']]] },
    9: { h: 'In, out, and all over the floor.', p: 'Now that {s} can sit and play, {s} {want|wants} toys that do something.', img: ['play-empty-basket', '50% 55%', 'A baby emptying a basket of toys'], g: [
      ['Things that fit together.', 'In, on and under are big ideas right now.', ['cups', 'rings', 'balldrop']],
      ['Something to chase.', 'A toy that rolls away is a good reason to get moving.', ['ball', 'roller']],
      ['Push, open, bang.', 'One little move, and something happens.', ['popup', 'flap', 'busy', 'drum']]] },
    12: { h: 'Busy hands, busy feet.', p: '{S’s} on the move and copying everything you do. The best toys let {o} do both.', img: ['play-stack-pair', '50% 50%', 'A baby stacking two soft blocks'], g: [
      ['For a baby on the move.', 'One to push now, one to pull once {s’s} walking.', ['push', 'pull']],
      ['For those clever fingers.', 'Fitting, stacking and lining things up takes real thought.', ['sorter', 'puzzle', 'woodblocks']],
      ['For doing what you do.', 'Real life is {p} favorite game.', ['pretend', 'crayons']]] }
  };
  /* Each toy: [name, headline, why it fits now, [how to play], what makes a good one]. */
  const TOY = {
    'cards': ['High-contrast cards', 'Black, white and fascinating.', 'Bold shapes are the easiest thing for {o} to see right now.', ['Hold a card 8–12 inches from {p} face.', 'Move it slowly to one side. {P} eyes may follow.', 'Prop one up beside {o} during tummy time.'], 'Thick card or fabric, with no small pieces. When {s’s} bored of one, swap it.'],
    'mat': ['Play mat', 'It all starts down here.', 'A flat, comfy spot for kicking, tummy time and hanging out with you.', ['Start {o} on {p} back, then try a few minutes on {p} tummy.', 'Get down there, too, and talk to {o}.', 'Put a toy nearby for {o} to look at.'], 'Firm and flat, so {s} can push up. It’s for playing, never for sleep.'],
    'soft-rattle': ['Soft rattle', 'Wait, what was that?', 'A gentle sound gives {o} something to go looking for.', ['Shake it softly to one side and wait.', 'Try the other side.', 'Once {s} {grab|grabs} at things, put it in {p} hand.'], 'Light and soft, with nothing that can come off.'],
    'mirror': ['Baby-safe mirror', 'Who’s that cutie?', 'Faces are {p} favorite thing to look at. {S} {have|has} no idea this one’s {p} own.', ['Stand it beside {o} during tummy time.', 'Point and ask, “Who’s that?”', 'Get your face in there, too.'], 'Shatterproof, with a soft frame. Keep it out of the crib.'],
    'clothbook': ['Black-and-white cloth book', '{P} first page-turner.', 'Bold pictures {s} can see, on pages that are safe to grab and chew.', ['Hold it open 8–12 inches from {p} face.', 'Turn the pages slowly. One can hold {o} for a while.', 'Stand it up during tummy time.'], 'Washable fabric, with stitched details that can’t be pulled off.'],
    'mobile': ['Black-and-white mobile', 'The best show in the room.', 'Slow-moving shapes are just what {p} eyes can follow right now.', ['Hang it over the play mat, about a foot above {p} face.', 'Let it turn slowly while {s} {watch|watches}.', 'Lie down beside {o} and watch it together.'], 'One that hangs over the mat, not the crib. Take it down once {s} can reach it.'],
    'wrist': ['Wrist rattles', 'Hey, that was me!', 'Every little wave makes a jingle, so {s} {start|starts} to notice {p} own hands.', ['Slip one onto {p} wrist or ankle.', 'Watch {o} work out where the sound is coming from.', 'Swap sides after a while.'], 'Soft, with nothing that can come off. Take them off for sleep.'],
    'ring-rattle': ['Ring rattle', 'The perfect size for a tiny fist.', 'It’s easy to hold, and it makes a sound every time {s} {move|moves}.', ['Hold it near {p} hand and let {o} reach.', 'Let it go straight into {p} mouth. That’s how {s} {explore|explores}.', 'Shake it together, then stop and wait.'], 'Too big to fit in {p} mouth, with no small parts.'],
    'grabball': ['Easy-grab ball', 'A ball {s} can actually hold.', 'There are holes all over it, so {p} fingers always find a way in.', ['Hold it out and let {o} reach.', 'Roll it slowly past {o}.', 'Let {o} shake it and chew on it.'], 'Bendy, and wider than a toilet paper tube.'],
    'links': ['Linking rings', 'Small rings, a lot of uses.', '{S} can grab them, pass them and chew them. You can clip a toy to the stroller.', ['Hand {o} one ring at a time.', 'Link two together and give a gentle tug.', 'See if {s} {pass|passes} one to the other hand.'], 'Too big to fit in {p} mouth. Keep the chain short, and never use it as a necklace.'],
    'gym': ['Play gym', 'Just out of reach. For now.', 'Toys hanging above {o} make all that kicking and swiping worth it.', ['Lay {o} on {p} back underneath.', 'Bring one toy closer to {p} hand.', 'Swap the toys now and then, so it feels new.'], 'Sturdy legs, with toys tied on tight. Put it away once {s} can pull up on it.'],
    'crinkle': ['Crinkle book', 'A book that talks back.', 'Every squeeze makes a sound, and {s} {love|loves} being the one who did it.', ['Sit {o} on your lap and turn the pages slowly.', 'Tell {o} what’s on each one.', 'Then let {o} grab it and crinkle away.'], 'Washable fabric, with details stitched on, not glued.'],
    'teether': ['Teether', 'Finally, something {s’s} allowed to chew.', 'Pressing on something firm can soothe sore gums and keep {p} hands busy.', ['Hand it over when {s’s} chewing on everything.', 'For sore gums, chill it in the fridge, not the freezer.', 'Wash it after each use.'], 'Solid silicone or rubber. Skip gel-filled ones and amber necklaces.'],
    'rattle': ['Ball rattle', 'Shake, bang, drop, repeat.', 'It’s easy to hold, safe to chew, and nice and noisy when it lands.', ['Hand it over while {s} {sit|sits} with support.', 'Roll it slowly and let {o} reach.', 'Hide it under a cloth and shake it.'], 'Wider than a toilet paper tube, so it can’t get stuck in {p} throat.'],
    'shaker': ['Shaker', 'Now you’ve got a band.', 'It makes a sound when {s} {shake|shakes} it, and stops when {s} {stop|stops}. Big discovery.', ['Shake it along to a song.', 'Hand it over and wait for the solo.', 'Try fast, then slow.'], 'Sealed shut, with a handle {s} can wrap {p} hand around.'],
    'bowl': ['Pot and spoon', 'You already own this one.', 'Bang, and it’s loud. Bang softly, and it’s not. {S’s} working out why.', ['Give {o} a small pot and a wooden spoon.', 'Show {o} one bang, then wait for {p} turn.', 'Add a lid or a second spoon.'], 'Something light and unbreakable from your kitchen. Nothing heavy or sharp.'],
    'books': ['Board books', 'Yes, they’re meant to be chewed.', 'Thick pages are easy to grab, and they hold up to a lot of love.', ['Point to a picture and say what it is.', 'Do the sounds. All of them.', 'Let {o} turn the pages, even backward.'], 'Thick card pages with rounded corners.'],
    'softblocks': ['Soft blocks', 'Built to be knocked down.', 'You stack, {s} {crash|crashes}. It’s a first lesson in “what happens if…”', ['Stack two and let {o} knock them over.', 'Give {o} one for each hand.', 'Show {o} how to bang two together.'], 'Soft, light and too big to fit in {p} mouth.'],
    'bathcups': ['Bath cups', 'Bath time just got better.', 'Pouring, dripping and splashing can keep {o} busy while you wash.', ['Pour water slowly over {p} hands.', 'Give {o} a cup and let {o} splash.', 'Stack them on the side of the tub.'], 'Holes in the bottom, so they dry out. In the bath, always stay within arm’s reach.'],
    'scarfbox': ['Scarf pull box', 'It’s a tissue box, but allowed.', 'There’s always another one hiding in there. That’s the fun of it.', ['Tuck a scarf in with one corner showing.', 'Let {o} pull it out, and cheer.', 'Stuff them back in together.'], 'Light cotton scarves. Stay right there while {s} {play|plays}, then put it away.'],
    'cups': ['Stacking cups', 'The toy with a hundred games.', 'They stack, they nest, they hide things. {S’ll} use them for months.', ['Stack two or three and let {o} knock them down.', 'Hide a toy under one, then lift it together.', 'Nest them, then pull them apart.'], 'Smooth edges and BPA-free. Good in the bath, too.'],
    'ball': ['Soft ball', 'Your turn. {P} turn. Your turn.', 'Rolling it back and forth is one of {p} first ways to take turns.', ['Sit facing {o} and roll it gently.', 'Cheer when it comes back, even sideways.', 'Roll it a little out of reach, and see if {s} {go|goes} for it.'], 'Soft fabric or knit, and too big to fit in {p} mouth.'],
    'flap': ['Lift-the-flap books', 'There’s somebody under there.', 'It’s peekaboo, and {s} {get|gets} to run it.', ['Ask, “Where’s the bunny?” and lift the flap together.', 'Let {o} try the next one.', 'Read it again. {S’ll} want you to.'], 'Thick, sturdy flaps that won’t tear off in {p} hand.'],
    'roller': ['Rolling bell toy', 'Come back here!', 'It rolls just far enough away to be worth crawling after.', ['Roll it a little way in front of {o}.', 'Cheer {o} on as {s} {go|goes} after it.', 'Sit across from each other and roll it back and forth.'], 'Sealed, with the bell locked inside.'],
    'popup': ['Pop-up toy', 'Pop! Who did that? {S} did.', 'One push and up it comes. {S’s} learning that {p} hands make things happen.', ['Show {o} one button, then wait.', 'Cheer when it pops.', 'Push it back down together.'], 'Buttons {s} can work, and no small parts.'],
    'drum': ['Drum', 'It’s going to get loud.', '{S} can make it loud or quiet, and copy the beat you play.', ['Tap a simple beat, then stop.', 'Let {o} answer.', 'Try loud, then very, very soft.'], 'Short sticks with big, rounded ends.'],
    'balldrop': ['Ball drop box', 'Gone. And back again!', 'The ball disappears, then rolls right out. {S’s} learning that it was there all along.', ['Drop the ball in and ask, “Where did it go?”', 'Point when it rolls out.', 'Then hand {o} the ball.'], 'Balls too big to fit in {p} mouth.'],
    'rings': ['Stacking rings', 'Off is easy. On comes later.', 'Lining up a hole with a post takes a lot of concentration.', ['Let {o} pull the rings off first.', 'Show one going on, then hand {o} the next.', 'Any order is fine. Sizes come much later.'], 'Big rings and a rounded post, with nothing small enough for {p} mouth.'],
    'busy': ['Busy board', 'All the things {s’s} not allowed to touch.', 'Switches, doors and wheels, just like yours, but these are for {o}.', ['Show {o} one thing at a time.', 'Say what it does: “Open the door!”', 'Then let {o} poke around alone while you watch.'], 'Parts fixed on tight. No cords and no button batteries.'],
    'push': ['Push toy', 'Look who’s driving.', 'It gives {o} something steady to hold while {s} {practice|practices} walking.', ['Once {s} can pull up to stand, set it in front of {o}.', 'Walk along close by the first few times.', 'Stick to flat floors, away from stairs.'], 'Wide and heavy, so it won’t tip. Skip walkers {s} {sit|sits} in.'],
    'pull': ['Pull-along toy', '{P} first little sidekick.', 'Once {s’s} walking, something that follows makes {o} want to keep going.', ['Pull it along and let {o} watch it follow you.', 'Then hand {o} the string.', 'Not walking yet? {S} can pull it over while sitting.'], 'A cord under 12 inches. Stay close while {s} {play|plays}, then put it away.'],
    'sorter': ['Shape sorter', 'Nope. Nope. Yes!', 'Turning a shape until it fits is real problem-solving.', ['Start with one shape and its hole.', 'Show {o}, then hand it over.', 'Add another once {s} {get|gets} the idea.'], 'Chunky shapes, too big to fit in {p} mouth.'],
    'puzzle': ['Knob puzzle', 'It goes… right… there.', 'Each piece has one spot, and {s} {get|gets} to find it.', ['Take out just one piece.', 'Show {o} where it goes, then let {o} try.', 'Say the name of each shape as it goes in.'], 'Big knobs, fixed on tight.'],
    'woodblocks': ['Wooden blocks', '{S’ll} still love these at five.', 'First {s} {knock|knocks} it down. Then, one day, {s} {add|adds} a block.', ['Build a tower of two or three.', 'Let {o} add one, or flatten it.', 'Line some up and call it a train.'], 'Smooth edges, baby-safe paint, and too big to fit in {p} mouth.'],
    'crayons': ['Chunky crayons', '{P} first masterpiece.', '{S} {move|moves} {p} hand and a line shows up. That never gets old.', ['Tape some paper to the table.', 'Make one scribble, then hand {o} the crayon.', 'Stay close, since it may go straight in {p} mouth.'], 'Chunky, non-toxic, and made for under-3s.'],
    'pretend': ['Cup, spoon and teddy', 'Dinner is served, Teddy.', 'Doing what you do is how pretend play starts.', ['Pretend to feed Teddy.', 'Hand {o} the spoon and see what happens.', 'Next, give Teddy a nap or a big hug.'], 'A soft toy with stitched eyes, plus a baby cup and spoon.']
  };
  const TUBE = () => S().heads(S().PIN, 'Is it too small?', 'If it fits inside a toilet paper tube, {s} could choke on it. Check for loose parts, too.', ['What’s too small?', 'chg:Safety:d:step:small']);
  const SHORT = { cards: 'Bold cards', clothbook: 'Cloth book', mobile: 'Mobile' }; // on the three-across tiles; the page keeps the full name
  const toyTile = (ref, id) => [`toy-${id}.jpg?v=4`, SHORT[id] || TOY[id][0], go(`chg:Development:d:toy:${ref}:toy-${id}`)];
  const lone = (ref, id) => `<button class="media dvl-lone" onclick="${go(`chg:Development:d:toy:${ref}:toy-${id}`)}"><img src="${D}toy-${id}.jpg?v=4" alt=""><div><b>${F(TOY[id][0])}</b></div><span class="chev" aria-hidden="true">›</span></button>`;
  const toys = ref => { const v = TOYS[ref];
    return S().page('toys', S().hero('Toys · ' + AGE[ref], v.h, v.p, S().big(v.img[0], v.img[2], v.img[1]))
      + v.g.map(([h, p, l], i) => S().sec(h, p + (i ? '' : ' Tap one to see how to play.'), l.length === 1 ? lone(ref, l[0]) : picks(l.map(id => toyTile(ref, id)), l.length === 3))
        + (i ? '' : good(BLOCKS, 'A few toys are plenty.', 'Swap them around, and old toys feel new again.'))).join('') + TUBE()); };
  const toy = (ref, id) => { const t = TOY[id];
    return S().page('toy', S().hero(t[0], t[1], t[2], `<img class="heroimage dvl-toy" src="${D}toy-${id}.jpg?v=4" alt="${F(t[0])}">`) + steps('Start simple.', t[3])
      + good(BLOCKS, 'What makes a good one?', t[4], ['More toys for this age', 'chg:Development:d:toys:' + ref])); };

  /* ---------- Books ----------
     Read together from birth; what fits changes with age (AAP early literacy; HealthyChildren.org). */
  const BOOKS = {
    2: { h: '{S’s} here for your voice.', p: 'The story can wait. Read {o} anything you like, and enjoy the cuddle.', img: ['play-book-voices', '50% 40%', 'A mom reading to a newborn on her lap'],
      w: ['So, what do you read?', 'Bold pictures for {p} eyes, and words that are fun to say.', [['toy-cards', 'High contrast', 'Bold shapes'], ['book-rhymes', 'Rhymes', 'Sing them, too'], ['toy-crinkle', 'Cloth books', 'Soft to hold']]],
      how: ['Where do you hold it?', 'play-tummy-picture', '8 to 12 inches away.', 'That’s where {s} {see|sees} best, in a cuddle or at tummy time.'],
      gtk: ['Looked away already?', 'That means “enough for now.” A page or two still counts.'] },
    4: { h: 'Yes, {s’s} eating the book.', p: 'Grabbing, patting and chewing are how {s} {check|checks} it out.', img: ['play-page-pat', '50% 35%', 'A mom and baby with a board book'],
      w: ['So pick ones that can take it.', 'Soft or sturdy, and safe to chew.', [['toy-crinkle', 'Cloth and crinkle', 'Fun to squeeze'], ['book-faces', 'Baby faces', 'Always a hit'], ['toy-cards', 'High contrast', 'Still a favorite']]],
      how: ['Let {o} hold it.', 'play-crinkle-book', 'You do the talking.', 'Tell {o} what’s in the picture while {s} {pat|pats} it.'],
      gtk: ['You don’t have to finish it.', 'Skip pages, go backward or stop after two.'] },
    6: { h: '“Look, a dog!”', p: 'Point to a picture and say what it is. That’s how {s} {learn|learns} the words.', img: ['books-hero', '50% 40%', 'A mom reading a board book with a baby on her lap'],
      w: ['Board books are your friend.', 'They’re easy to grab, and they survive the chewing.', [['toy-books', 'Board books', 'Thick pages'], ['book-faces', 'Baby faces', 'Real photos'], ['toy-crinkle', 'Touch and feel', 'New textures']]],
      how: ['{S} {want|wants} to turn the page.', 'play-rhyming-page', 'Lift it a little.', 'Then {s} can push it over. Backward is fine.'],
      gtk: ['Won’t sit still?', 'Keep reading while {s} {play|plays} beside you.'] },
    9: { h: '“Where’s the dog?”', p: 'Ask, then wait. {S} may look for it first. Pointing comes later.', img: ['play-lift-flap', '50% 60%', 'A dad and baby with a lift-the-flap book'],
      w: ['Look for a little surprise.', 'Something to find, something to name, something to say again.', [['toy-flap', 'Lift the flap', 'Who’s in there?'], ['book-words', 'First words', 'One per page'], ['book-rhymes', 'Rhymes', 'Easy to learn']]],
      how: ['Nothing yet?', 'play-page-pat', 'Find it together.', 'Point and say, “There’s the dog!” {S’ll} catch on.'],
      gtk: ['One page is all {s} {want|wants}?', 'Then stay on it. A few minutes here and there is plenty.'] },
    12: { h: 'This one? Again?', p: 'Yes, again. Hearing the same words over and over helps {o} learn them.', img: ['play-open-close', '50% 40%', 'A mom and baby opening a board book'],
      w: ['Pick ones you won’t mind repeating.', 'Short books about things {s} {know|knows} are great right now.', [['toy-flap', 'Lift the flap', '{P} turn now'], ['book-stories', 'Short stories', 'They repeat'], ['book-words', 'Point and name', 'Cup. Dog. Ball.']]],
      how: ['Let {o} be in charge.', 'play-action-book', '{S} {pick|picks}. {S} {turn|turns}.', 'Talk about whatever page {s} {land|lands} on.'],
      gtk: ['Know it by heart?', 'Leave off the last word. {S} may fill it in with a sound.'] }
  };
  const books = ref => { const b = BOOKS[ref];
    return S().page('books', S().hero('Books · ' + AGE[ref], b.h, b.p, S().big(b.img[0], b.img[2], b.img[1]))
      + S().sec(b.w[0], b.w[1], S().tiles(b.w[2])) + S().media(b.how[0], '', b.how[1], b.how[2], b.how[3]) + good(BOOK, b.gtk[0], b.gtk[1])); };

  /* ---------- All milestones ----------
     The one full checklist. Ahead's own photo where one shows the skill; the CDC photo or video still opens on tap. */
  const PIC = { 'Laughs': 'tile-6-social', 'Takes turns making sounds with you': 'area-6-talking', 'Blows raspberries': 'tile-2-talking', 'Squeals': 'tile-6-talking', 'Rolls tummy to back': 'roll-tummy-back',
    'Shows different facial expressions': 'play-mirror-faces', 'Looks when you call their name': 'tile-9-social', 'Enjoys peekaboo': 'play-peekaboo', 'Makes repeated babbles': 'tile-9-talking', 'Bangs objects together': 'play-bang-two', 'Looks for a dropped object': 'tile-12-thinking', 'Passes objects between hands': 'tile-9-movement', 'Sits without support': 'sit-own',
    'Joins games like pat-a-cake': 'tile-12-social', 'Waves goodbye': 'tile-12-talking', 'Uses a name for a parent': 'play-song-pause', 'Puts an object in a container': 'play-put-in', 'Looks for something you hide': 'play-hidden-toy', 'Pulls up to stand': 'walk-pull', 'Steps while holding furniture': 'walk-cruise', 'Picks up small things with thumb and finger': '../feeding_new/le-pincer' };
  window.devLibPic = l => PIC[l] ? `${D}${PIC[l]}.jpg` : null;
  const AREA = [['Social', 'How {s} {connect|connects} with you.'], ['Talking', 'How {s} {talk|talks} and {listen|listens}.'], ['Thinking', 'What {s’s} figuring out.'], ['Movement', 'How {s} {move|moves}.']];
  const HERO = { 2: ['{S’s} only just getting started.', 'hero-2'], 4: ['Look at everything {s’s} up to.', 'hero-4'], 6: ['There’s a lot going on in there.', 'area-6-thinking'], 9: ['{S’s} been busy.', 'hero-9'], 12: ['What a year it’s been.', 'hero-12'] };
  const allPage = ref => { const hb = window.hubBabyify || (x => x), seen = l => typeof skillSeen === 'function' && skillSeen(l), by = ref === 12 ? '12 months' : ref + ' months';
    const card = ([d, h]) => `<section class="card"><h2>${F(h)}</h2><div class="rows dvl-ms">${(DEVELOPMENT_DOMAINS[ref][d] || []).map(l => { const k = journeySkillKey(l), t = hb(F(clearMilestone(l))), sh = window.devShort && devShort(k);
      return `<div class="dev-skill r still">${window.devMsThumb(k, t, devLibPic(l))}<span class="t"><b>${t}</b>${sh ? `<small>${hb(F(sh))}</small>` : ''}</span>${seen(l) ? `<span class="hub-chip is-done">${F('Seen')} ✓</span>` : `<button class="hub-seen" aria-label="${F('Seen it')}: ${t}" onclick="hubSeen('${k}')">${F('Seen it')}</button>`}<div class="dev-media" hidden></div></div>`; }).join('')}</div></section>`;
    return S().page('all', S().hero('All milestones · by ' + by, HERO[ref][0], `Most babies do these by ${by}, but not in any set order. Tap a picture for a closer look.`, S().big(HERO[ref][1], '', '50% 40%'))
      + AREA.map(card).join('')
      + `<section class="card"><h2>${F('What if something’s missing?')}</h2><p>${F(`Not doing one of these by ${by}? Ask {p} pediatrician. You don’t have to wait for the next checkup.`)}</p><p class="after">${F('Lost a skill {s} used to have? Call {p} pediatrician.')}</p></section>`
      + `<p class="foot">${F('Some photos and videos: CDC, free at cdc.gov. The CDC doesn’t endorse Ahead.')}</p>`); };

  /* ---------- Routes ---------- */
  const base = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a, b, c] = String(p).split(':');
    if ((cat === 'Development' || cat === 'Daily rhythm') && screen === 'd' && window.DVST && window.DEV_PLAY && !window.__dvxOld && ['more', 'idea', 'toys', 'toy', 'books', 'all'].includes(a)) {
      const ref = PLAY[b] ? Number(b) : devRef(b === undefined || b === '' ? developmentMonth(actualMonth()) : Number(b));
      if (a === 'more') return more(ref);
      if (a === 'idea') { const h = idea(ref, c); if (h) return h; }
      if (a === 'toys') return toys(ref);
      if (a === 'toy') { const id = String(c || '').replace(/^toy-/, ''); return TOY[id] ? toy(ref, id) : toys(ref); }
      if (a === 'books') return books(ref);
      if (a === 'all') return allPage(ref);
    }
    return base.apply(this, arguments);
  };
  window.DEV_LIB = { PLAY, IDEA, TOYS, TOY, BOOKS };
})();
