/* Ahead · Everyday care's subpages in the shared card kit and voice (Dec 22, Yarden: "redesign all the everyday care subpages like you did for health").
   How-tos, "Is that normal?" pages, rashes and the two index pages. Each page follows the parent's next question, card by card.
   Cards come from js/health-sick-pages.js (HSK_KIT); css/care-subs.css turns them Everyday care blue. How-to steps get big photos in their own card.
   Sources: AAP HealthyChildren (umbilical cord care; bathing; diaper rash; jaundice; sun safety; teething; pacifiers; umbilical hernia; eczema),
   KidsHealth (flat head; jaundice), Cleveland Clinic (periodic breathing), Children's Primary Care Medical Group (food rash around the mouth).
   Everything here needs a pediatrician's review before launch. window.__ckOld = true brings back the earlier pages. */
(function () {
  const K = window.HSK_KIT; if (!K) return;
  const { F, A, g, mo, milk, H, hero, photo, sec, corner, rows, trio, shots, media, after, gtk, headsup, link, crow, band, video, lab } = K;
  const D = r => `openPage('chg:Daily rhythm:d:${r}')`;
  const stage = () => (window.CARE_STAGE ? CARE_STAGE() : mo() < 1 ? 0 : mo() < 4 ? 1 : mo() < 6 ? 2 : 3);

  /* ---------- Drawings ---------- */
  A.wipes = g('<rect x="14" y="34" width="68" height="36" rx="8" fill="#fff"/><path fill="#e3f0e6" d="M34 34c0-8 6-12 8-22 8 6 16 4 20 8-4 4-2 10-2 14Z"/><path d="M32 34h32"/>');
  A.pad = g('<path fill="#fff" d="M12 32q36 10 72 0v26q-36 12-72 0Z"/><path d="M12 32v26M84 32v26M26 48h.1M40 51h.1M56 51h.1M70 48h.1" />');
  A.towel = g('<path fill="#fff" d="M22 12h44a8 8 0 0 1 8 8v52H30V20a8 8 0 0 0-16 0v10h16"/><path d="M30 60h44M30 52h44"/>');
  A.bowl = g('<path fill="#fff" d="M12 38h72c0 20-12 32-28 32H40C24 70 12 58 12 38Z"/><path d="M36 28q-6-6 0-12M52 28q-6-6 0-12"/>');
  A.soap = g('<path fill="#fff" d="M30 34h36v32a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8Z"/><path d="M42 34v-8h12v8M48 26V14h16"/><path fill="#e3f0e6" d="M30 48h36v14H30Z"/>');
  A.layer = g('<path fill="#fff" d="M34 14q14 10 28 0l20 12-4 38-10-2V38v36H28V38v24l-10 2-4-38Z"/><path d="M48 20v54M42 34h.1M42 48h.1"/>');
  A.mat = g('<rect x="12" y="22" width="72" height="44" rx="10" fill="#fff"/><path d="M28 36h.1M42 36h.1M56 36h.1M70 36h.1M28 52h.1M42 52h.1M56 52h.1M70 52h.1" stroke-width="6"/>');
  A.duck = g('<path fill="#fff" d="M14 46c10 4 18 2 26-4-8-14 0-30 16-30 14 0 22 12 16 24 10 6 12 34-14 34H36C22 70 14 60 14 46Z"/><path fill="#fbebdf" d="M73 26l13 3-12 6"/><path d="M60 24h.1" stroke-width="5"/>');
  A.cream = g('<rect x="18" y="34" width="60" height="36" rx="8" fill="#fff"/><path fill="#e3f0e6" d="M26 34c0-10 10-8 16-14 4 6 28 2 28 14Z"/><path d="M18 46h60"/>');
  A.sun = g('<circle cx="48" cy="42" r="16" fill="#fff"/><path d="M48 10v8M48 66v8M16 42h8M72 42h8M25 19l6 6M65 59l6 6M71 19l-6 6M31 59l-6 6"/>');
  A.block = g('<path fill="#fff" d="M30 24h36l-4 50H34Z"/><rect x="36" y="8" width="24" height="16" rx="3" fill="#e3f0e6"/><circle cx="48" cy="48" r="7"/><path d="M48 35v2M48 59v2M35 48h2M59 48h2"/>');
  A.tooth = g('<path fill="#fff" d="M32 14c7-3 10 1 16 1s9-4 16-1c10 4 10 14 8 22-2 7-4 12-5 20-1 9-3 16-8 16-4 0-4-6-5-12-1-4-3-7-6-7s-5 3-6 7c-1 6-1 12-5 12-5 0-7-7-8-16-1-8-3-13-5-20-2-8-2-18 8-22Z"/>');
  A.brush = g('<rect x="8" y="46" width="58" height="13" rx="6.5" fill="#fff"/><path fill="#e3f0e6" d="M60 40h24v19H60Z"/><path d="M64 40V26M72 40V26M80 40V26"/>');
  A.ring = g('<circle cx="48" cy="42" r="29" fill="#fff"/><circle cx="48" cy="42" r="13" fill="#e3f0e6"/><path d="M48 13v8M48 63v8M19 42h8M69 42h8"/>');
  A.seat = g('<path fill="#fff" d="M30 10h20c6 0 9 4 9 10l3 26h12a9 9 0 0 1 0 22H38c-7 0-11-4-12-11L21 21c0-7 3-11 9-11Z"/><path d="M38 24l8 24M54 24l-6 24"/>');
  A.cam = g('<rect x="10" y="26" width="76" height="46" rx="9" fill="#fff"/><path d="M34 26l5-10h18l5 10"/><circle cx="48" cy="48" r="13" fill="#e3f0e6"/>');
  A.oil = g('<path fill="#fff" d="M38 26h20c8 6 12 12 12 22v18a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V48c0-10 4-16 12-22Z"/><path d="M40 26V12h16v14"/><path fill="#fbebdf" d="M26 50h44v16a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8Z"/>');
  A.paci = g('<path fill="#fff" d="M18 34c0-12 12-18 30-18s30 6 30 18-12 18-30 18-30-6-30-18Z"/><circle cx="48" cy="34" r="8" fill="#e3f0e6"/><path d="M36 52a13 13 0 1 0 24 0"/>');
  A.string = g('<path d="M12 22c18-14 22 14 40 4s22-10 32 4M20 60 74 20" /><circle cx="26" cy="54" r="9" fill="#fff"/><path d="M58 50l20 20M78 50 58 70" stroke="#c4553f"/>');
  A.honey = g('<path fill="#fbebdf" d="M26 28h44c6 14 6 30 0 44H26c-6-14-6-30 0-44Z"/><rect x="24" y="16" width="48" height="12" rx="4" fill="#fff"/><path d="M34 50h28"/>');
  A.magnify = g('<circle cx="42" cy="36" r="24" fill="#fff"/><path d="M60 54l20 20" stroke-width="6"/>');

  /* ---------- Cards ---------- */
  const blue = s => s.replace(/#205b42/g, '#17697a').replace(/#e3f0e6/g, '#d9edf1').replace(/#c7e5d2/g, '#bfe3ea').replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2').replace(/wide-brim/g, 'wide\u2011brim');
  const page = (key, ...html) => `<div class="quiet-category hub-page hub-detail eyebrow-raw" data-overview="Daily rhythm" data-ss="1" data-ck="${key}" style="${typeof yearTheme === 'function' ? yearTheme('Daily rhythm') : ''}">${typeof detailPageTop === 'function' ? detailPageTop('Daily rhythm') : ''}<div class="hc hsk ckc">${blue(html.filter(Boolean).join(''))}</div></div>`;
  const top = (eb, h, lead, k) => `<section class="hero harto"><div class="herocopy">${lab(eb)}<h1>${F(h)}</h1><p>${F(lead)}</p></div><div class="ckart">${CARE_DRAW(k)}</div></section>`;
/* Each how-to uses the layout that shows its information best (Yarden, Dec 22: pages don't all have to look the same).
     flow: ordered moves you do with your hands; the hard one gets the big photo, the rest sit beside medium ones.
     order: which part comes first. eve: an evening in sequence. tag: one photo with labels, when it's really one move or one setup. */
  const flow = (h, p, l, end) => sec(h, p, `<ol class="ckflow">${l.map(([src, b, d, big, alt], i) => `<li${big ? ' class="big"' : ''}><figure><img src="assets/${src}.jpg?v=3" alt="${F(alt || '')}" loading="lazy"><i>${i + 1}</i></figure><div><b>${F(b)}</b><small>${F(d)}</small></div></li>`).join('')}</ol>${end ? after(end) : ''}`);
  const order = l => `<ol class="ckorder">${l.map(([k, t], i) => `<li><span class="hic c${i % 3}">${A[k]}</span><b>${F(t)}</b></li>`).join('')}</ol>`;
  const eve = l => `<ol class="ckeve">${l.map(([src, b, d]) => `<li><img src="assets/${src}.jpg?v=3" alt="" loading="lazy"><div><b>${F(b)}</b><small>${F(d)}</small></div></li>`).join('')}</ol>`;
  const tag = (src, alt, l) => photo(src, alt, l);
  const both = l => `<div class="hpair">${l.map(([t, d]) => `<div class="ok"><b>${F(t)}</b><p>${F(d)}</p></div>`).join('')}</div>`;
  const bar = l => `<div class="fzones">${l.map(([z, a, b]) => `<div class="z${z}"><i></i><b>${F(a)}</b><small>${F(b)}</small></div>`).join('')}</div>`;
  const S = n => 'care/steps/' + n;
  const need = l => `<div class="hgrid">${l.map(([k, t], i) => `<div><span class="hic c${i % 3}">${A[k]}</span><b>${F(t)}</b></div>`).join('')}</div>`;
  const pair = (a, b) => `<div class="hpair">${[a, b].map(([t, d], i) => `<div class="${i ? 'act' : 'ok'}"><b>${F(t)}</b><p>${F(d)}</p></div>`).join('')}</div>`;
  const zones = l => `<div class="fzones n2">${l.map(([a, b], i) => `<div class="z${i ? 0 : 1}"><i></i><b>${F(a)}</b><small>${F(b)}</small></div>`).join('')}</div>`;
  const pic = (src, alt, pos) => photo(src, alt, [], pos);
  const list = l => { const s = l.length < 2 ? l[0] : l.length === 2 ? `${l[0]}, or ${l[1]}` : `${l.slice(0, -1).join(', ')}, or ${l[l.length - 1]}`; return s.replace(/^\{([sop])/, (m, x) => '{' + x.toUpperCase()).replace(/^[a-z]/, c => c.toUpperCase()) + '.'; };
  // The fever line follows the baby's real age: under 3 months it's a call right away.
  const help = ({ ped = [], now = [], em, fever, links = [] }) => {
    const t = feverTemp(mo()), f = `a fever of ${t} or higher`, u3 = mo() < 3, p = fever && !u3 ? [...ped, f] : ped, n = fever && u3 ? [...now, f] : now;
    return `<section class="card hcalls"><h2>When to get help</h2>${p.length ? crow('phone', 'Call {p} pediatrician', list(p)) : ''}${n.length ? crow('bolt', 'Call right away, day or night', list(n)) : ''}${links.map(link).join('')}${em ? band(em) : ''}</section>`; };
  // A lookalike, with its photo, one tap away.
  const notq = (h, src, b, d, r, t) => media(h, src, '', b, d, [[t, D(r)]]);
  const dark = t => gtk('What if {p} skin is darker?', t, 'eye');

  /* ---------- How-tos ---------- */
  /* Clarity rule (Yarden, Dec 22: "how do I check… check what?"): every heading makes sense on its own, with its subject named, and
     each card answers the question the one above it raises. No "it", "that" or "there" in a heading unless the heading says what it is. */
  const anat = () => window.CARE_ANATOMY ? CARE_ANATOMY() : '';
  const diaper = v => page('diaper',
    top('Diapers', 'Soon, you’ll do this half asleep.', 'For now, set everything out before you lay {o} down.', 'diaper'),
    sec('What should I have ready?', 'One hand always stays on {o}, so keep these within reach.', trio([['diaper', 'Clean diaper', 'Already open'], ['wipes', 'Wipes', 'Fragrance-free'], ['pad', 'Changing pad', 'Or a towel']])),
    flow('How do I change {p} diaper?', '', [[S('dn-under'), 'Slide the clean diaper under {o}.', 'Roll {o} gently to one side and tuck it beneath the dirty one.', 1],
      [S('dn-2'), 'Wipe {o} clean.', 'Go front to back, then let {p} skin air-dry.'],
      [S('dn-fasten'), 'Pull the dirty one out.', v ? 'Fasten the clean one, with room for two fingers at {p} waist.' : 'Fasten the clean one below the cord stump, with room for two fingers.']], 'Lots of poop? Wipe most of it off with the dirty diaper first.'),
    headsup('Need to grab something?', 'Take {o} with you. {S} can roll off a table or bed in a second.', 'wipes'),
    anat() === 'girl' ? (v ? '' : corner('Why is there blood in {p} diaper?', 'Girls can have a little blood or white discharge in the first weeks. Pregnancy hormones cause it.', 'blood'))
      : corner(anat() === 'boy' ? 'How do I clean {p} penis?' : 'How do I clean {p} genitals?', anat() === 'boy' ? 'It depends on whether {s’s} circumcised.' : 'It’s a little different for girls and boys.', 'cloth', [['Cleaning and circumcision care', D('p:downthere')]]),
    corner('What if {p} bottom is red?', 'It could be diaper rash or yeast. Each one needs a different cream.', 'spots', [['See which one it is', D('rash:diaper')]]));
  const downthere = () => { const a = anat(), girl = a !== 'boy', boy = a !== 'girl', c = (window.answers || {}).circumcised, both = girl && boy;
    return page('downthere',
      top('Diapers', a === 'boy' ? 'How to clean a baby’s penis.' : 'How to clean {o} down there.', a === 'boy' ? 'What to do depends on whether {s’s} circumcised.' : a === 'girl' ? 'Wipe front to back. It keeps poop away from where {s} {pee|pees}.' : 'It’s a little different for girls and boys.', 'diaper'),
      both ? corner('For a girl', 'Wipe front to back. It keeps poop away from where she pees.', 'cloth') : '',
      girl ? corner('Why is there blood in {p} diaper?', 'Girls can have a little blood or white discharge in the first weeks. Pregnancy hormones cause it.', 'blood') : '',
      boy && c !== 'Yes' ? corner(both ? 'For a boy who isn’t circumcised' : 'If {s’s} not circumcised', 'Wash only the outside. Never pull back the foreskin. It loosens by itself, over years.', 'cloth') : '',
      boy && c !== 'No' ? sec(both ? 'For a boy who was just circumcised' : 'If {s} {were|was} just circumcised', 'It heals in 7–10 days. A red tip and a soft yellow film are normal until then.', rows([['cream', 'Put petroleum jelly on the tip.', 'Do it at every change, so the diaper doesn’t stick.'], ['drop', 'Clean it with warm water.', 'It’s gentler than wipes while it heals.']])) : '',
      help({ ped: a === 'girl' ? ['bleeding that lasts more than 3–4 days', 'bleeding that starts after the first week'] : both ? ['a girl’s bleeding that lasts more than 3–4 days or starts after the first week', 'a plastic circumcision ring still on after 10 days'] : ['a plastic circumcision ring still on after 10 days'],
        now: boy ? ['a blood spot bigger than a quarter', 'pus or swelling', 'no pee within 8 hours of being circumcised'] : [], fever: boy })); };
  const wriggler = () => page('wriggler',
    top('Diapers', 'When {s} won’t hold still.', 'Once {s} {roll|rolls}, a toy or a song can keep {o} busy while you work.', 'diaper'),
    sec('How do I keep {o} on {p} back?', 'Give {o} something to hold, and keep a hand on {p} tummy.', tag('care/show-wriggle', 'A baby holding a toy during a diaper change, with a parent’s hand on {p} tummy', [['A toy to hold', 38, 60, 'b'], ['Your hand on {p} tummy', 62, 56, 't']]) + after('Open the clean diaper and wipes first, so you never have to let go.')),
    media('What if {s} {keep|keeps} rolling over?', S('wg-4'), 'A baby being changed on a floor mat', 'Change {o} on the floor.', 'Put a mat down. There’s nowhere to fall.'),
    headsup('Never leave {o} on a changing table.', '{S} can roll off in a second. Need something? Take {o} with you.', 'bolt'),
    media('When do diaper changes get easier?', S('wg-5'), 'A parent changing a standing baby', 'Once {s} {stand|stands} steadily.', 'Often around 9–12 months. Then you can change {o} standing up.'),
    corner('How do I know {p} diaper’s too small?', 'It leaks, or leaves red marks on {p} legs. Go up a size.', 'diaper'));
  const cord = () => page('cord',
    top('Cord stump', 'It falls off by itself.', 'The leftover bit of {p} umbilical cord dries up and drops off in 1–3 weeks.', 'cord'),
    sec('How do I take care of the stump?', 'Keep it dry. Fold {p} diaper below it, so air gets in and pee stays off.', tag(S('cd-1'), 'A diaper folded down below a cord stump', [['The stump', 49, 39, 't'], ['Diaper folded below', 47, 68, 'b']])),
    sec('What shouldn’t I do to the stump?', '', rows([['drop', 'Don’t use alcohol on it.', 'If the stump gets dirty, wipe it with plain water and pat it dry.'], ['hand', 'Don’t pull it off.', 'Even if it’s hanging by a thread, let it fall.']])),
    corner('Can the stump bleed a little?', 'Yes. A crust or a spot of blood is normal as the stump comes off.', 'blood'),
    corner('When can {s} have a real bath?', 'After the stump falls off. Until then, wash {o} with a damp cloth.', 'tub', [['How to give a sponge bath', D('p:sponge')]]),
    help({ ped: ['smelly ooze from the stump', 'red skin around it', 'bleeding that won’t stop', 'a stump still on after 3 weeks'], fever: 1 }));
  const watch = (id, src, t) => sec('Can I watch a bath first?', '', video(id, src, t, 'Nemours KidsHealth'));
  const sponge = () => page('sponge',
    top('Sponge bath', 'A bath without the tub.', 'The cord stump needs to stay dry. Until it falls off, use a damp cloth.', 'sponge'),
    sec('What do I need?', 'Pick a warm room, and put these within reach.', need([['towel', 'A towel'], ['cloth', 'A washcloth'], ['bowl', 'Warm water'], ['soap', 'Mild soap']]) + after('Test the water on your wrist. It should feel warm, not hot.')),
    sec('How do I keep {o} warm?', 'Keep {o} wrapped in the towel. Only uncover the part you’re washing.', tag(S('sp-3b'), 'A dad washing one arm while the baby stays wrapped in a towel') + after('Wash that part, pat the creases dry, then cover it again.')),
    sec('Which part do I wash first?', 'Start with {p} face, and leave the diaper area for last.', order([['face', 'Eyes, face'], ['arms', 'Body'], ['head', 'Hair'], ['diaper', 'Diaper area']]) + after('Use plain water on {p} face, and a clean corner of the cloth for each eye.')),
    watch('uYQ_KNlcQwE', 'care/show-sponge', 'How to give your newborn a sponge bath'),
    headsup('Need to grab something?', 'Take {o} with you. Never leave {o} alone on a table or bed.', 'towel'),
    corner('What if the cord stump gets wet?', 'Just pat it dry. You don’t need alcohol or wipes.', 'drop'),
    anat() === 'girl' ? '' : corner(anat() === 'boy' ? 'What if {s} {were|was} just circumcised?' : 'What about after a circumcision?', 'Stick with sponge baths until that heals, too.', 'clock'));
  const tub = () => page('tub',
    top('Tub bath', 'Time for {p} first tub bath?', 'Yes, once the cord stump has fallen off and the skin has healed.', 'tub'),
    sec('What do I need?', 'Put these beside the tub, so one hand can stay on {o}.', need([['tub', 'A baby tub'], ['towel', 'A towel'], ['cloth', 'A washcloth'], ['soap', 'Mild soap']])),
    media('How much water do I use?', S('tb-1'), 'A hand testing the water in a baby tub', 'About 2 inches.', 'Test it on your wrist. It should feel warm, not hot.'),
    sec('How do I hold {o} in the water?', 'Lower {o} in feet first, and keep {p} head resting on your arm.', tag(S('tb-hold'), 'A baby’s head and neck resting on a parent’s arm in the tub', [['Your arm under {p} neck', 34, 42, 't']])),
    sec('How do I wash {o}?', 'Start with {p} face, and leave {p} hair for last.', shots([[S('tb-4'), 'Rinse {p} hair', 'Use a cupped hand', 'A mom rinsing her baby’s hair with a cupped hand'], [S('tb-5'), 'Dry {o} off', 'Pat inside the creases', 'A baby wrapped in a hooded towel']])),
    watch('VsUla1M7eHQ', S('tb-2'), 'Giving a tub bath'),
    headsup('Keep a hand on {o} the whole time.', 'Need to grab something? Lift {o} out and take {o} with you.', 'hand'),
    corner('Can tap water burn {o}?', 'Yes, in seconds, if it’s too hot. Set your water heater to 120°F or lower.', 'thermo'),
    corner('How often does {s} need a bath?', 'Two or three times a week is plenty. More can dry {p} skin.', 'cal'));
  const bedbath = () => page('bedbath',
    top('Bedtime bath', 'Turn bath time into bedtime.', 'Doing the same calm things in the same order helps {o} wind down.', 'tub'),
    sec('What does a bedtime routine look like?', '', eve([[S('bt-1'), 'A short, warm bath', 'Skip it some nights. Two or three a week is enough.'], [milk() === 'nurse' ? 'sleep/feed-nurse' : 'health/cold-feed', 'A quiet feed', 'Keep the lights low and your voice soft.'],
      [S('bt-3'), 'A book or a song', 'Use the same one most nights, so {s} {know|knows} sleep is next.'], [S('bt-4'), 'Into the crib', 'Lay {o} on {p} back, sleepy but awake, with nothing else in the crib.']])),
    headsup('Never leave {o} alone in water.', 'Keep a hand on {o} for the whole bath, even a quick one.', 'tub'));
  const bigtub = () => page('bigtub',
    top('Big tub', 'Is {s} ready for the big tub?', 'Yes, once {s} {sit|sits} steadily without your help.', 'bigtub'),
    sec('What do I need?', 'The usual things, plus a non-slip mat.', need([['mat', 'A non-slip mat'], ['towel', 'A towel'], ['cloth', 'A washcloth'], ['duck', 'Bath toys']])),
    sec('How do I get the tub ready?', '', rows([['mat', 'Stick the mat to the bottom.', 'It keeps {o} from sliding.'], ['thermo', 'Add a few inches of water.', 'It should feel warm on your wrist, not hot.']])),
    sec('How should {s} sit in the tub?', 'Face {o} away from the faucet, so {s} can’t turn on the hot water.', tag(S('bigtub-sit'), 'A baby sitting in shallow water with a parent’s hand on {p} back', [['Your hand stays here', 57, 62, 'b'], ['Water below {p} waist', 30, 84, 'b']])),
    headsup('Stay within reach the whole time.', 'Babies can slip under without a sound. Need something? Take {o} with you.', 'hand'),
    corner('What if {s} {try|tries} to stand up?', 'Gently sit {o} back down. Wet tubs are slippery.', 'foot'),
    corner('Should I buy a bath seat?', 'No. Bath seats can tip over, and babies can slip out.', 'seat'));
  const skin = v => page('skin',
    hero('Skin care', 'Keep {p} skin care simple.', 'Too many baths or products can dry {p} skin out.', pic('care/look-skin', 'Cream on a baby’s arm', '50% 50%')),
    sec('What does {p} skin need?', 'Just these three things.', trio([['tub', 'Short baths', 'In plain, warm water'], ['towel', 'Gentle drying', 'Pat, don’t rub'], ['cream', 'Thick cream', 'On dry patches']]) + after('Choose a fragrance-free cream. Scents can irritate {p} skin.')),
    sec('What’s common at this age?', '', rows(v ? [['snow', 'Dry patches', 'They show up after baths or in cold weather.', D('rash:eczema')], ['drop', 'A red chin', 'It’s usually from drool.', D('rash:drool')]]
      : [['foot', 'Peeling skin', 'Mostly on {p} hands and feet.', D('rash:peeling')], ['spots', 'Spots and marks', 'Most fade on their own.', D('rash:newborn')]])),
    help({ ped: ['a rash that cracks, oozes or spreads'], fever: 1 }));
  const meals = () => page('meals',
    hero('After meals', 'Dinner’s done. {S’s} wearing it.', 'Warm water and a soft cloth are enough. Soap can dry {p} skin.', pic('feeding/meals', 'A happy baby in a high chair with food on the tray', '50% 40%')),
    sec('Which spots do I wipe?', 'Food hides here, and it can make {p} skin sore.', trio([['face2', '{P} chin', 'And both cheeks'], ['shirt', '{P} neck', 'Down in the folds'], ['hand', '{P} hands', 'Between fingers']])),
    corner('Why is {p} face red after eating?', 'Tomato, citrus and berries can irritate skin. The red usually fades once you wipe them off.', 'spots'),
    corner('Can I stop the redness?', 'Smooth petroleum jelly around {p} mouth before messy meals. It keeps food off {p} skin.', 'cream'),
    sec('Could the redness be an allergy?', '', pair(['Probably not', 'It’s flat, and only where the food touched.'], ['Maybe', 'There are raised welts, or it’s spreading.']), [['What do hives look like?', D('rash:hives')]]),
    help({ ped: ['raised welts after a food', 'a rash that cracks, oozes or spreads'], fever: 1, em: '{S’s} having trouble breathing, {p} lips, face or tongue swell, {s’s} vomiting, or {s’s} floppy.' }));
  const clothes = () => page('clothes',
    top('Clothes', 'What should {s} wear today?', 'Start with what you’re wearing, then add one more layer.', 'onesie'),
    sec('What does one more layer mean?', 'If you’re comfy in a T-shirt, {s} {need|needs} a bit more.', `<div class="ckadd"><div><span class="hic c0">${A.shirt}</span><b>You</b><small>A T-shirt</small></div><i>→</i><div><span class="ckadd2"><span class="hic c0">${A.shirt}</span><em>+</em><span class="hic c1">${A.layer}</span></span><b>${F('Maya')}</b><small>A T-shirt and a light layer</small></div></div>`),
    sec('How do I know if {s’s} too hot or cold?', 'Feel the back of {p} neck. {P} hands won’t tell you, since cold hands are normal.', tag(S('step-neck'), 'A hand feeling the back of a baby’s neck', [['Feel here', 43, 65, 'l']]) + both([['{P} neck is sweaty', 'Take a layer off.'], ['{P} neck is cool', 'Add a layer.']])),
    media('What should {s} wear to sleep?', 'sleep/swaddle-after', 'A baby in a sleep sack', 'A sleep sack.', 'It’s a blanket {s} {wear|wears}, so there’s nothing loose in the crib.'),
    sec('Can {s} wear a coat in the car seat?', 'Not a puffy one. The straps can’t get snug over it.', shots([['outings/cold-before', 'Puffy coat', 'Take it off first', 'A baby in a puffy coat in a car seat'], ['outings/cold-after', 'Blanket instead', 'Buckle {o} in, then cover', 'A baby buckled in a car seat with a blanket over the straps']])),
    corner('Are any clothes unsafe?', 'Skip anything that ties near {p} neck. Snaps, zips and buttons are fine.', 'shirt'));
  const nails = () => page('nails',
    top('Nails', '{P} nails are tiny, but sharp.', '{S} can scratch {p} own face, so check them once or twice a week.', 'clippers'),
    media('When should I trim {p} nails?', S('nl-1'), 'A sleeping baby’s open hand', 'When {s’s} sleepy.', '{P} hands stay still after a feed. Use baby clippers in good light.'),
    sec('How do I trim without cutting {p} skin?', 'Press {p} fingertip away from the nail. Then clip only the white part.', tag(S('show-nails'), 'Clippers at the white tip of a baby’s nail, with the fingertip pressed back', [['Press the skin back', 42, 62, 'b'], ['Clip the white part', 51, 55, 't']]) + after('Follow the curve on {p} fingernails. Cut toenails straight across.')),
    media('What if {p} nails still scratch?', S('nl-3'), 'A nail file smoothing a baby’s nail', 'File the edges smooth.', 'You can also skip the clippers and only use a file.'),
    corner('What if I cut {p} finger?', 'It happens to a lot of parents. Press a clean cloth on it.', 'heart'),
    gtk('Trimming is easier with two.', 'One of you holds {p} hand still, and the other trims.', 'arms'));
  const gums = () => page('gums',
    top('Teeth', 'No teeth yet? Wipe {p} gums.', 'It keeps {p} mouth clean, and gets {o} used to brushing.', 'gums'),
    sec('How do I wipe {p} gums?', 'Wrap a soft, wet cloth around your finger. Gently rub the top and bottom.', tag('care/show-gums', 'A parent wiping a baby’s gums with a cloth on one finger', [['Wet cloth', 54, 61, 'l']]) + after('Do it morning and night. You don’t need toothpaste yet.')),
    corner('What if {p} mouth has a white patch?', 'If it won’t wipe off, it may be thrush, a yeast infection. Call {p} pediatrician.', 'face'),
    corner('When does the first tooth come?', 'Usually around 6 months. Once you see it, switch to a toothbrush.', 'tooth', [['How to brush {p} first tooth', D('p:brush')]]));
  const teething = () => page('teething',
    hero('Teething', 'Is there a tooth coming?', 'Each new tooth can make {p} gums sore for a few days.', pic('care/look-teething', 'A baby chewing on a teething ring', '50% 30%')),
    sec('What are the signs of teething?', 'You may see more of these than usual.', trio([['drop', 'Drool', 'Lots of it'], ['ring', 'Chewing', 'On everything'], ['bottle', 'Fussy feeds', 'Shorter, too']])),
    sec('What helps sore gums?', '', rows([['hand', 'Rub {p} gums.', 'Use a clean finger and press gently.'], ['ice', 'Chill a teething ring.', 'Use the fridge, not the freezer. Frozen rings can hurt {p} gums.']])),
    headsup('Skip gels and necklaces.', 'Numbing gels can harm babies. Teething necklaces can choke them.', 'string'),
    corner('Can teething cause a fever?', 'No. It makes gums sore, not feverish. If {s’s} hot, something else is going on.', 'thermo', [['Is it a fever?', H('sick-fever')]]),
    corner('What do I do once I see a tooth?', 'Start brushing, even if there’s only one.', 'tooth', [['How to brush {p} first tooth', D('p:brush')]]),
    help({ ped: ['diarrhea', 'very fussy or not feeding'], fever: 1 }));
  const brush = () => page('brush',
    top('Teeth', 'One tooth? Time to brush.', 'Cavities can start with the very first tooth.', 'brush'),
    sec('How much toothpaste do I use?', 'A dab of fluoride toothpaste the size of a grain of rice. It’s safe to swallow.', tag(S('show-paste'), 'A tiny smear of toothpaste beside a grain of rice', [['Toothpaste', 47, 35, 't'], ['A grain of rice', 67, 62, 'b']])),
    sec('How do I brush {p} tooth?', 'Use a soft baby toothbrush, twice a day. Brush last thing, after the bedtime feed.', shots([[S('br-2'), 'Brush gently', 'Front and back', 'A dad brushing his baby’s first tooth'], [S('br-3'), 'Wipe {p} mouth', '{S} {don’t|doesn’t} need to rinse', 'A dad wiping his baby’s mouth']])),
    headsup('Don’t leave a bottle in {p} crib.', 'Milk that sits on {p} teeth overnight causes cavities.', 'bottle'),
    corner('When does {s} see a dentist?', 'After {p} first tooth comes in, and by {p} first birthday.', 'cal'));
  const sunHelp = () => help({ ped: ['any sunburn before age 1'], em: '{S’s} hot, floppy or hard to wake. While you wait, move {o} to shade and cool {p} skin with water.' });
  const shade = () => page('shade',
    top('Sun', 'Stick to the shade.', '{P} skin burns fast, so shade protects {o} best until 6 months.', 'sun'),
    sec('When should we go outside?', 'Early or late in the day. The sun is strongest in between.', bar([[0, 'Good', 'Before 10 am'], [2, 'Too strong', '10 am to 4 pm'], [0, 'Good', 'After 4 pm']])),
    sec('What should {s} wear outside?', 'Cover {p} arms and legs in something light, so {s} {stay|stays} cool.', tag(S('shade-sleeves'), 'A baby in a sun hat and long sleeves in the shade', [['Wide-brim hat', 69, 31, 't'], ['Long, loose sleeves', 70, 74, 'b']])),
    sec('Can I put a blanket over the stroller?', 'No, it gets hot in there. Pull up the canopy instead.', shots([['outings/shade-before', 'Blanket', 'Traps the heat', 'A stroller covered with a blanket'], ['outings/shade-after', 'Canopy', 'Lets air through', 'A stroller with its canopy up']])),
    corner('What if there’s no shade?', 'You can put a little sunscreen on small spots, like {p} face and hands.', 'block'),
    sunHelp());
  const sunscreen = () => page('sunscreen',
    top('Sun', '{S} can wear sunscreen now.', 'From 6 months, use it on skin that {p} clothes and hat don’t cover.', 'sunscreen'),
    corner('Which sunscreen should I buy?', 'Get “broad-spectrum,” SPF 30 or higher. Ones with zinc oxide are gentlest.', 'block'),
    sec('When does sunscreen go on?', '', bar([[1, 'Before', '15 to 30 minutes ahead'], [0, 'Outside', 'Again every 2 hours'], [0, 'After', 'Water or lots of sweat']])),
    sec('Where does sunscreen go?', 'On all {p} bare skin. These spots are easy to miss.', trio([['ear', '{P} ears', 'Especially the tops'], ['shirt', '{P} neck', 'The back of it'], ['foot', '{P} feet', 'The tops']])),
    corner('Does {s} still need shade?', 'Yes. Shade and a wide-brim hat still come first.', 'sun'),
    sunHelp());
  const pacifier = () => page('pacifier',
    hero('Pacifier', 'Is a pacifier okay?', 'Yes. Using one for sleep lowers the risk of SIDS. If {s} {don’t|doesn’t} want it, that’s fine.', pic('care/look-paci', 'A baby asleep on {p} back with a pacifier', '50% 20%')),
    corner('When can {s} start using a pacifier?', /nurse|both/.test(milk()) ? 'Once nursing is going well. Offer it after a feed, never instead of one.' : 'Any time. Offer it after a feed, never instead of one.', 'cal'),
    corner('What if the pacifier falls out?', 'If {s’s} asleep, leave it out. You don’t need to put it back in.', 'moon'),
    sec('How do I know a pacifier is safe?', '', rows([['paci', 'It’s all one piece.', 'With a wide shield {s} can’t swallow. Never use a bottle nipple.'], ['magnify', 'It has no tears or loose parts.', 'Replace it as soon as you see one.'], ['string', 'It has no string or clip.', 'Never put it around {p} neck or tie it to the crib.'], ['honey', 'It isn’t dipped in anything.', 'Especially honey, which isn’t safe before age 1.']])),
    corner('How do I clean a pacifier?', 'Sterilize it often until {s’s} 6 months old.', 'mist'));
  const feet = () => page('feet',
    top('Shoes', 'Does {s} need shoes yet?', 'Not indoors. Bare feet let {o} feel the floor, and that helps {o} balance.', 'foot'),
    sec('What if the floor is slippery?', 'Try non-slip socks. Otherwise, barefoot is best inside.', pic('dev/walk-cruise', 'A barefoot baby cruising along a sofa', '50% 60%')),
    sec('When does {s} need shoes?', 'Once {s’s} walking outside. Look for these two things.', shots([['care/feet-shoes', 'Soft soles', 'They bend with {p} foot', 'A toddler walking outdoors in soft shoes'], ['care/feet-fit', 'Room to grow', 'A finger’s width at the toe', 'A hand pressing the toe of a shoe']]) + after('Check that shoes still fit every month or two, while {s’s} standing.')),
    headsup('Skip walkers with wheels.', 'They lead to falls, and they don’t help {o} learn to walk.', 'bolt'));
  const after1 = () => page('after1',
    top('After age 1', 'Look how far you’ve both come.', 'Most of {p} care stays the same. {P} teeth need a little more.', 'tooth'),
    sec('What do {p} teeth need now?', '', rows([['brush', 'Brush them twice a day.', 'Use a dab of fluoride toothpaste the size of a grain of rice.'], ['cal', 'Book a dentist visit.', 'If {s} {haven’t|hasn’t} been yet, now’s the time.'], ['tooth', 'Expect big back teeth.', 'They often come in by 18 months.']])),
    media('What if {s} {fight|fights} the toothbrush?', 'care/after1-brush', 'A smiling toddler with a toothbrush', 'Give {o} one to hold.', 'Most toddlers fight it. Let {o} try first, then you finish.'),
    corner('How often does {s} need a bath?', 'About 3 times a week is plenty.', 'tub'));

  /* ---------- Is that normal? ---------- */
  const yellow = () => page('yellow',
    hero('Yellow skin', 'Does {p} skin look yellow?', 'It’s called jaundice. It’s common, and usually peaks around days 3–5.', pic('care/look-yellow', 'A finger gently pressing a newborn’s nose', '50% 40%')),
    sec('How do I check for jaundice?', 'By a window, press {p} nose and let go. See if the skin looks yellow.', rows([['face', 'Start with {p} face.', 'Yellow shows there first, then moves down {p} body.'], ['eye', 'Check {p} eyes and gums, too.', 'On darker skin, it’s easier to see there.']])),
    corner('How do I help the yellow go away?', 'Feed {o} often. More milk means more poop, and poop carries the yellow out.', 'diaper'),
    corner('If the yellow fades, can we skip a checkup?', 'No, still go. They can measure what you can’t see.', 'cal'),
    help({ ped: ['yellow eyes', 'yellow spreading to {p} belly, arms or legs', 'still yellow after 2 weeks'], now: ['any yellow in the first 24 hours', 'yellow and very sleepy or not feeding', 'pale, chalky poop'] }));
  const breaths = () => { const up = (x, w, h) => `q${w / 2} ${-h} ${w} 0`; let d = 'M10 62'; for (let i = 0; i < 3; i++) d += up(0, 28, 60); d += 'h72'; for (let i = 0; i < 6; i++) d += up(0, 16, 52);
    return `<div class="hviz"><svg class="hckart" viewBox="0 0 302 104" role="img" aria-label="Regular breaths, a short pause, then quick breaths"><path d="${d}" fill="none" stroke="#17697a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#17697a" text-anchor="middle"><text x="52" y="90">Breaths</text><text x="130" y="90">A pause</text><text x="222" y="90">Quick breaths</text></g></svg></div>`; };
  const breathing = () => page('breathing',
    hero('Breathing', 'Did {p} breathing just pause?', 'A pause of up to 10 seconds, then quick breaths, is normal in the first months.', breaths()),
    sec('How can I tell {s’s} okay?', '{P} lips and skin should stay their usual color, even during a pause.', pic('health/watch-breathing', 'A baby’s tummy, with the shirt lifted to watch breathing', '50% 50%')),
    corner('When do breathing pauses happen?', 'Mostly in deep sleep. They fade as {s} {grow|grows}.', 'moon'),
    corner('Do I need to do anything about pauses?', 'Just keep {p} sleep safe: on {p} back, in an empty crib.', 'crib'),
    help({ ped: ['pauses that still happen after 6 months', 'snoring with long pauses'], now: ['a pause longer than 10 seconds'], em: '{P} lips turn blue, {s} won’t wake, or {s’s} not breathing. Start CPR.', links: [['Infant CPR, step by step', H('cpr')]] }));
  const quirks = () => page('quirks',
    hero('Hiccups and sneezes', 'Bless {o}. Again.', 'Hiccups, sneezes and sudden jolts are normal in the first months.', pic('care/look-quirks', 'A swaddled newborn mid-sneeze', '50% 35%')),
    sec('Why all the hiccups and sneezes?', '{P} nervous system is still developing.', rows([['sniff', 'Sneezes clear {p} nose.', 'It’s not always a cold.'], ['bottle', 'Hiccups come after feeds.', 'They pass on their own.'], ['arms', 'Jolts are a startle.', '{P} arms fling out, often after a loud noise.']])),
    corner('What if startling wakes {o} up?', 'Swaddling can help. Stop as soon as {s} {try|tries} to roll.', 'moon'),
    corner('How do I know it’s just a startle?', 'Gently hold {p} arm still. A startle stops. Jerking that keeps going needs a call.', 'hand'),
    help({ ped: ['sneezing with a cough', 'trouble feeding', 'jerking that keeps going when you hold {p} arm still'], fever: 1 }));
  const swelling = () => page('swelling',
    hero('Swelling', 'Is {p} chest swollen?', 'It’s from pregnancy hormones, in boys and girls. It fades in a few weeks.', pic('care/look-swelling', 'A hand resting on a sleeping newborn’s chest', '50% 40%')),
    sec('What else do pregnancy hormones do?', 'You may see any of these, and they fade, too.', trio([['spots', 'A firm lump', 'Under a nipple'], ['drop', 'Milky fluid', 'A drop from a nipple'], ['diaper', 'Swelling', 'Labia or scrotum']])),
    corner('Should I do anything about the swelling?', 'No, leave it alone. Squeezing or massaging can irritate it.', 'hand'),
    help({ ped: ['breast skin that’s red, hot or tender'], fever: 1 }));
  const eyes = () => page('eyes',
    hero('Eyes', 'Is {p} eye sticky or watery?', 'It’s often a blocked tear duct, so tears can’t drain. Most clear up in the first year.', pic('care/look-eyes', 'A parent wiping a baby’s eye with a cotton ball', '50% 40%')),
    sec('How do I clean {p} eye?', '', rows([['drop', 'Wet a clean cotton ball.', 'Use plain, warm water.'], ['eye', 'Wipe from {p} nose outward.', 'Start at the inner corner of {p} eye.'], ['cloth', 'Use a new one for each wipe.', 'It keeps germs from spreading.']])),
    sec('Is {p} eye blocked or infected?', '', pair(['Blocked tear duct', 'Watery, not red. A little crust after sleep.'], ['Maybe infected', 'A red, swollen lid, or yellow-green goo.'])),
    corner('Can I help the tear duct open?', 'A gentle massage can help. Ask {p} pediatrician to show you how.', 'steth'),
    help({ ped: ['a red, swollen eyelid', 'yellow-green goo', 'a red lump by the inner corner of {p} eye'], now: mo() < 1 ? ['a red eye with goo in the first 2 weeks'] : [], fever: 1 }));
  const nose = () => page('nose',
    hero('Stuffy nose', 'Why is {p} nose so noisy?', 'It’s tiny, and {s} {breathe|breathes} through it. Even a little mucus sounds like a lot.', pic('care/look-nose', 'A parent giving a baby saline drops', '50% 30%')),
    corner('Do I need to clear {p} nose?', 'Only if {s’s} having trouble feeding. Sneezing helps clear it, too.', 'sniff'),
    flow('How do I clear {p} nose?', 'Do it right before a feed, so {s} can breathe while {s} {eat|eats}.', [['health/cold-saline', 'Put 2 saline drops in each side.', 'Saline is salt water, sold at drugstores. Wait a minute.'],
      ['health/cold-bulb', 'Squeeze the bulb, then tip it in.', 'Let go slowly, and it pulls the mucus out.'],
      ['health/cold-feed', 'Feed {o} right away.', 'It’s easiest while {p} nose is clear.']]),
    help({ ped: ['too stuffy to feed', 'fast breathing'], fever: 1, em: '{S’s} working hard to breathe: ribs pulling in, grunting, or blue lips.' }));
  const HEAR = [[['bolt', '{S} {startle|startles} at a loud noise.'], ['heart', '{S} {calm|calms} at your voice.']], [['bolt', '{S} {startle|startles} at a loud noise.'], ['chat', '{S} {start|starts} turning to your voice.']],
    [['ear', '{S} {turn|turns} toward a new sound.'], ['chat', '{S} {make|makes} sounds back to you.']], [['ear', '{S} {turn|turns} when you say {p} name.'], ['chat', '{S} {babble|babbles} “mamama” or “dadada.”']]];
  const hearing = v => page('hearing',
    hero('Hearing', 'Can {s} hear okay?', 'Most babies can. Watch what {s} {do|does} when there’s a sound.', pic('care/look-hearing', 'A baby looking toward a rattle', '50% 40%')),
    sec('What shows me {s} can hear?', '', rows(HEAR[v])),
    v ? corner('What can I do at home?', 'Talk and sing to {o} through the day. If you’re worried, bring it up at {p} next checkup.', 'chat') : corner('Did {s} pass the hospital hearing test?', 'Ask if you’re not sure. If {s} didn’t, {s} {need|needs} another test by 1 month.', 'pen'),
    help({ ped: v < 2 ? ['no startle at loud noises', 'not turning to sounds by 4 months'] : v < 3 ? ['not turning toward sounds', 'only noticing you once {s} {see|sees} you'] : ['not turning toward sounds', 'no “mama” or “dada” by 15 months'] }));
  const headShape = v => page('head',
    hero('Head shape', 'Is {p} head flat on one side?', 'Look down at it from above. {P} head is soft, so it flattens where it rests.', pic('care/look-head', 'A baby’s head seen from behind', '50% 40%')),
    sec('How do I help {p} head round out?', 'Keep weight off the flat side when you can.', rows([['tummy', 'Do more tummy time.', v < 2 ? 'Build up to 15–30 minutes a day by 7 weeks.' : 'Several times a day, about an hour in total.'], ['crib', 'Switch ends in the crib.', 'Lay {p} head where {p} feet were last night.'], ['seat', 'Spend less time in seats.', 'Car seats and swings press on the same spot.']])),
    corner('Should {s} still sleep on {p} back?', 'Yes. It’s the safest way to sleep, even with a flat spot.', 'moon'),
    corner('Why does {s} have a bald patch?', '{P} hair rubs off where {p} head rests. It grows back.', 'head'),
    help({ ped: ['a flat spot that’s getting worse', 'a head always turned one way', 'ears that look uneven', 'a ridge along {p} skull'] }));
  const belly = () => page('belly',
    hero('Belly button', 'Does {p} belly button stick out?', 'It’s often a hernia, a small gap in {p} tummy muscles. Most close on their own.', pic('care/look-belly', 'A soft bulge at a baby’s belly button', '50% 45%')),
    sec('How do I know the bulge is okay?', 'It pops out when {s} {cry|cries}, so feel it once {s’s} calm.', pair(['Usually fine', 'It’s soft, and it goes back in.'], ['Call right away', 'It’s hard, swollen or tender, or it won’t go back in.'])),
    corner('Should I tape the bulge down?', 'No. Tape, coins and binders don’t help, and they can give {o} a rash.', 'hand'),
    corner('When does {p} pediatrician check the bulge?', 'At {p} next checkup, if the bulge is soft.', 'steth'),
    help({ ped: ['a bulge that keeps getting bigger'], now: ['a bulge that’s hard, swollen or tender', 'a bulge that won’t go back in', 'vomiting along with the bulge'] }));
  const crossing = v => page('crossing',
    hero('Eyes', v < 2 ? 'Are {p} eyes crossed?' : 'Are {p} eyes still crossing?', v < 2 ? 'Now and then is normal before 4 months. {P} eyes are learning to work together.' : 'By about 4 months, eyes usually move together. It’s time to get them checked.', pic('care/look-crossing', 'A baby with one eye drifting', '50% 35%')),
    v < 2 ? sec('How much crossing is too much?', '', pair(['Usually fine', 'It happens now and then, often when {s’s} tired.'], ['Worth a call', 'It’s all the time, or {s} {don’t|doesn’t} look at your face.'])) + corner('Could {p} eyes just look crossed?', 'Yes. Wide skin over {p} nose can make straight eyes look that way.', 'eye')
      : sec('What should I watch for?', '', rows([['eye', 'One eye turns in or out often.', ''], ['head', '{S} {tilt|tilts} {p} head to look at things.', '']])),
    corner('What if {p} eyes look fine at the checkup?', 'Take a photo or video when they cross, and bring it with you.', 'cam'),
    help({ ped: [v < 2 ? 'crossing all the time' : 'crossing that happens often', 'not looking at your face'], now: ['a white or cloudy pupil, even if you only see it in a photo'] }));
  const dot = ([c, b, d]) => `<div><i style="background:${c}"></i><b>${F(b)}</b>${d ? `<small>${F(d)}</small>` : ''}</div>`;
  const poop = v => page('poop',
    hero('Poop', 'Is {p} poop a normal color?', 'Color mostly comes from what {s} {eat|eats}, and how fast it moves through.', `<div class="hviz"><div class="ckcol"><p class="ckcap">These are normal</p>${[['#e3b23c', 'Yellow', 'Breast milk'], ['#7d8b3f', 'Green', ''], ['#c9a36b', 'Tan', 'Formula'], ['#7a5230', 'Brown', 'Solids'], ['#d98232', 'Orange', '']].map(dot).join('')}</div><div class="ckcol n3"><p class="ckcap act">These need a call</p>${[['#ece7dc', 'White or gray', 'Right away'], ['#2b2522', 'Black', 'After day 5'], ['#a8382c', 'Red', 'Or streaks']].map(dot).join('')}</div></div>`),
    v === 0 ? corner('How often should {s} poop?', 'At least 3 times a day by day 5. It’s a sign {s’s} getting enough milk.', 'cal')
      : v < 3 ? corner('What if {s} {haven’t|hasn’t} pooped in days?', 'That can be normal for breastfed babies, as long as the poop is soft when it comes.', 'cal')
        : corner('Why does {p} poop smell so different?', 'It’s from eating solids. {P} poop gets thicker, too.', 'bowl'),
    v ? '' : gtk('First poops are black and sticky.', 'That’s normal for a few days. Then they turn yellow or green.', 'diaper'),
    sec('Is {s} constipated?', 'Look at the poop, not at how hard {s} {push|pushes}.', pair(['Soft poop', 'It’s fine, even with a red face and straining.'], ['Hard, dry pebbles', 'That’s constipation. Call {p} pediatrician.'])),
    sec('How can I help {o} poop?', '', rows([['arms', 'Pedal {p} legs like a bike.', 'It helps move gas along.'], v < 3 ? ['bottle', 'Keep feeding as usual.', 'Milk keeps {p} poop soft.'] : ['bowl', 'Offer pears, prunes or peaches.', 'They help soften hard poop.']])),
    help({ ped: [v ? 'hard, pebble-like poop' : 'under 3 poops a day after day 5', 'black poop after day 5', 'blood in {p} poop'], now: ['white or chalky poop', 'watery poop and no wet diaper in 6–8 hours'] }));

  /* ---------- Rashes ---------- */
  // Diaper rash or yeast: where the red sits is what tells them apart, so it's drawn on a diaper.
  const two = () => { const base = '<path d="M10 14h100v18c-20 4-32 22-34 44H44C42 54 30 36 10 32Z" fill="#fff" stroke="#17697a" stroke-width="2.6" stroke-linejoin="round"/>';
    const box = (b, t, d) => `<div class="t ckdp"><svg viewBox="0 0 120 88" aria-hidden="true">${base}${b}</svg><b>${F(t)}</b><small>${F(d)}</small></div>`;
    return `<div class="hviz"><div class="hshots n2">${box('<path d="M42 24q18-6 36 0c2 18-6 38-18 42-12-4-20-24-18-42Z" fill="#e79a88"/>', 'Diaper rash', 'Red where the diaper rubs. Skin folds are clear.')}${box('<path d="M22 31c14 6 22 20 24 40M98 31c-14 6-22 20-24 40" fill="none" stroke="#cf4a3b" stroke-width="9" stroke-linecap="round"/><g fill="#cf4a3b"><circle cx="40" cy="30" r="2.4"/><circle cx="50" cy="40" r="2.4"/><circle cx="54" cy="56" r="2.4"/><circle cx="80" cy="30" r="2.4"/><circle cx="70" cy="40" r="2.4"/><circle cx="66" cy="56" r="2.4"/></g>', 'Yeast', 'Bright red in the folds, with small spots around.')}</div></div>`; };
  const RASH = {
    diaper: () => [hero('Diaper rash', 'Is this diaper rash or yeast?', 'Both are common. Look at where {p} skin is red.', two()),
      sec('How do I treat diaper rash?', 'It usually clears up in 2–3 days.', rows([['diaper', 'Change {o} often.', 'Pee and poop are what sting {p} skin.'], ['drop', 'Clean {o} with water.', 'Or use fragrance-free wipes.'], ['sun', 'Let {p} skin air out.', 'Try a few minutes on a towel with no diaper.'], ['cream', 'Put on a thick layer of diaper cream.', 'Pick one with zinc. It keeps {p} skin dry.']])),
      dark('Look for skin that’s darker or purple instead of red.'),
      corner('What if the rash lasts over 3 days?', 'It may be yeast, which needs a different cream.', 'clock', [['How to treat yeast', D('rash:yeast')]]),
      help({ ped: ['no better in 2–3 days', 'blisters or pus', 'bright red skin folds'], fever: 1 })],
    yeast: () => [hero('Yeast rash', 'Could {p} rash be yeast?', 'If diaper cream isn’t working after a few days, it may be. Look at the folds.', two()),
      corner('What cream treats yeast?', 'An antifungal cream. Ask {p} pediatrician which one to use.', 'cream'),
      sec('What else helps {p} skin heal?', 'Yeast grows on warm, damp skin.', rows([['diaper', 'Change {o} often.', 'Let {p} skin air out each time.'], ['cream', 'Add diaper cream on top.', 'Put the antifungal cream on first.'], ['soap', 'Wash your hands.', 'Do it before and after every change.']])),
      corner('What if {p} skin folds are clear?', 'Then it’s more likely plain diaper rash.', 'magnify', [['How to treat diaper rash', D('rash:diaper')]]),
      help({ ped: ['no better after a few days of antifungal cream'], fever: 1 })],
    peeling: () => [hero('Peeling skin', 'Why is {p} skin peeling?', 'It’s still getting used to the air. This is very common in the first weeks.', pic('care/rash-peeling', 'Dry, flaky skin on a newborn’s foot')),
      corner('Which parts peel?', 'Mostly {p} hands, feet, wrists and ankles. It shouldn’t crack or hurt.', 'foot'),
      corner('Do I need to put cream on {p} skin?', 'No. Short baths in plain water are enough. If {p} skin cracks, use a fragrance-free cream.', 'cream'),
      notq('What if the peeling keeps coming back?', 'care/rash-eczema', 'It may be eczema.', 'Those patches are rough and itchy.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['cracked or bleeding skin', 'still dry after a month'] })],
    eczema: () => [hero('Eczema', 'Are these dry patches eczema?', 'They could be, if they’re rough and itchy, and they come and go.', pic('care/rash-eczema', 'Dry, rough patches on a baby’s cheek')),
      corner('Where does eczema show up?', 'Often on {p} cheeks, arms and legs. It itches, so {s} may rub or scratch.', 'arms'),
      dark('Eczema can look brown, purple or gray.'),
      sec('How do I calm eczema down?', 'Dry skin makes it worse, so keep {p} skin moist.', rows([['tub', 'Keep baths short and lukewarm.', 'Hot water dries {p} skin.'], ['cream', 'Put on thick cream after a bath.', 'Do it while {p} skin is damp, at least once a day.'], ['soap', 'Go fragrance-free.', 'That means soap and laundry detergent, too.']])),
      notq('What if the rash is only on {p} chin?', 'care/rash-drool', 'It may be drool rash.', 'That stays where drool touches {p} skin.', 'rash:drool', 'What drool rash looks like'),
      help({ ped: ['cracked or oozing patches', 'itching that cream doesn’t help'], now: ['yellow crusts, pus or painful blisters'], fever: 1 })],
    newborn: () => [hero('Newborn marks', 'What are these marks?', 'Most newborns have a few, and most fade on their own.', `<div class="hviz">${shots([['care/rash-newborn', 'White dots', 'Nose and cheeks', 'Tiny white dots on a newborn’s nose'], ['care/mark-stork', 'Pink marks', 'Eyelids, neck', 'Pink patches on a newborn’s eyelids'], ['care/mark-slate', 'Blue-gray', 'On the back', 'A blue-gray patch on a baby’s lower back']])}</div>`),
      corner('Is the blue-gray mark a bruise?', 'No, it’s a birthmark. A bruise changes color in days. This stays the same for months.', 'magnify'),
      corner('Why do pink marks get darker?', 'It happens when {s} {cry|cries}. They fade again once {s’s} calm.', 'sad'),
      corner('Do I need to treat newborn marks?', 'No. Leave them alone, with no creams or scrubbing.', 'cream'),
      notq('What if bumps show up later?', 'care/rash-acne', 'It may be baby acne.', 'It starts around 2–4 weeks.', 'rash:acne', 'What baby acne looks like'),
      help({ ped: ['a mark that’s raised, bleeds or grows fast', 'a bruise you can’t explain'] })],
    acne: () => [hero('Baby acne', 'Does {s} have pimples already?', 'It’s baby acne. It shows up around 2–4 weeks and clears by 4–6 months.', pic('care/rash-acne', 'Small bumps on a baby’s cheeks')),
      corner('Does baby acne bother {o}?', 'No, it doesn’t itch. It can look redder when {s’s} warm or fussy.', 'face'),
      sec('How do I treat baby acne?', 'Very little. It clears on its own.', trio([['drop', 'Wash gently', 'Water, once a day'], ['hand', 'Leave it alone', 'Don’t squeeze'], ['cream', 'Skip creams', 'And acne products']]) + after('Lotions and oils can make it worse.')),
      notq('What if the bumps are on {p} neck?', 'care/rash-heat', 'It may be heat rash.', 'Those bumps show up where {s} {sweat|sweats}.', 'rash:heat', 'What heat rash looks like'),
      help({ ped: ['bumps filled with pus', 'not fading by 6 months old'], fever: 1 })],
    cradle: () => [hero('Cradle cap', 'Why is {p} scalp so flaky?', 'It’s cradle cap. You didn’t cause it, and it usually clears by {p} first birthday.', pic('care/rash-cradle', 'Greasy, yellow flakes on a baby’s scalp')),
      sec('How do I get the flakes off?', 'Soften them first. Don’t pick at them.', rows([['oil', 'Rub in a little olive oil.', 'It loosens stubborn flakes.'], ['brush', 'Brush gently.', 'A soft brush lifts them off.'], ['soap', 'Wash the oil out.', 'Use a little mild shampoo.']])),
      corner('Where else can cradle cap show up?', 'On {p} eyebrows and behind {p} ears. It shouldn’t itch or bother {o}.', 'ear'),
      notq('What if {p} scalp is dry and itchy?', 'care/rash-eczema', 'It may be eczema.', 'Those patches are rough, not greasy.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['flakes that spread to {p} face or body', 'a red, weepy or itchy scalp'] })],
    heat: () => [hero('Heat rash', 'Did {s} get too warm?', 'Heat rash comes from sweat. It fades a day or two after {s} {cool|cools} down.', pic('care/rash-heat', 'Tiny red bumps on a baby’s neck and chest')),
      corner('Where does heat rash show up?', 'On {p} neck, chest and skin folds, where sweat gets trapped.', 'magnify'),
      corner('How do I cool {o} down?', 'Find some shade and take off a layer.', 'shirt', [['How many layers does {s} need?', D('t:clothes:0')]]),
      corner('Should I put cream on heat rash?', 'No. Creams trap the heat in.', 'cream'),
      mo() < 6 ? notq('What if the bumps are on {p} cheeks?', 'care/rash-acne', 'It may be baby acne.', 'Those bumps are on the cheeks and nose.', 'rash:acne', 'What baby acne looks like') : '',
      help({ ped: ['not gone in 3 days', 'bumps filled with pus'], fever: 1 })],
    drool: () => [hero('Drool rash', 'Is {p} chin red from drool?', 'Wet skin gets sore. It clears up once {p} chin stays dry.', pic('care/rash-drool', 'Red, chapped skin on a baby’s chin')),
      sec('How do I keep {p} chin dry?', '', rows([['cloth', 'Pat it dry often.', 'Rubbing makes sore skin worse.'], ['cream', 'Use petroleum jelly at bedtime.', 'A thin layer keeps drool off {p} skin.']])),
      corner('Why are {p} neck and cheeks red, too?', 'Drool runs there. Pat those spots dry, too, especially the neck folds.', 'drop'),
      mo() >= 4 ? corner('Why is {s} drooling so much?', 'It could be a tooth on the way.', 'tooth', [['Is {s} teething?', D('p:teething')]]) : '',
      notq('What if {p} arms have patches, too?', 'care/rash-eczema', 'It may be eczema.', 'It shows up on {p} arms and legs, too.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['cracked, bleeding or oozing skin', 'no better after a week'] })],
    hfm: () => [hero('Hand, foot and mouth', 'Spots on {p} hands and feet?', 'It may be hand, foot and mouth, a common virus. It usually clears in 7–10 days.', pic('care/rash-hfm', 'Small spots on a baby’s palms')),
      corner('Why won’t {s} eat or drink?', '{S} may have sores in {p} mouth, too, so swallowing hurts.', 'lips2'),
      sec('How do I help {o} feel better?', '', rows([['bottle', 'Offer small feeds, often.', 'Little sips keep {o} from getting dehydrated.'], ['soap', 'Wash everyone’s hands.', 'It spreads easily, including from diapers.']])),
      help({ ped: ['refusing to drink', 'fewer wet diapers', 'a fever that lasts more than 3 days', ...(mo() < 6 ? ['{s’s} under 6 months old'] : [])], fever: 1 })],
    hives: () => [hero('Hives', 'Does {s} have raised welts?', 'They’re called hives. They can move around, and most fade within a day.', pic('care/rash-hives', 'Raised, blotchy welts on a baby’s skin')),
      help({ ped: ['hives after a new food', 'hives that last more than a day'], em: '{S’s} having trouble breathing, {p} lips, face or tongue swell, {s’s} vomiting, or {s’s} floppy.' }),
      corner('What causes hives?', 'Often a new food, a medicine or a virus. Think back over the last two hours.', 'clock'),
      corner('Can I give {o} medicine for hives?', 'Ask {p} pediatrician first.', 'med')],
    roseola: () => [hero('Roseola', 'Did a rash follow {p} fever?', 'It may be roseola, a common virus from about 6 months to 2 years.', pic('care/rash-roseola', 'Flat pink spots on a baby’s chest')),
      sec('What happens with roseola?', 'By the time you see the rash, the fever is usually over.', zones([['First, a fever', 'It’s often high'], ['Then, a rash', 'Chest, back, tummy']])),
      corner('Do I need to treat the rash?', 'No, it goes away on its own. Just keep offering feeds.', 'bottle'),
      help({ ped: ['a fever that lasts more than 3 days', 'fewer wet diapers', 'refusing feeds'], fever: 1, em: '{S} {have|has} a seizure, or {s’s} hard to wake.' })],
    strawberry: () => [hero('Strawberry mark', 'Is {p} red bump growing?', 'It may be a strawberry mark, a common birthmark that’s usually harmless.', pic('care/rash-strawberry', 'A raised red birthmark on a baby')),
      sec('Will the bump keep growing?', 'For a while. Then it shrinks by itself.', zones([['First, it grows', 'Raised and red'], ['Then, it fades', 'On its own']])),
      corner('Does {p} pediatrician check the mark?', 'Yes, at the next checkup. They may call it a hemangioma.', 'steth'),
      corner('Where do strawberry marks show up?', 'Most often on the face, scalp, chest or back.', 'magnify'),
      help({ ped: ['a mark near {p} eye, nose, mouth or diaper area', 'a mark that bleeds', 'a mark that’s growing very fast'] })]
  };

  /* ---------- Two index pages and the rash finder ---------- */
  const ptiles = (l, extra = '') => `<div class="cktiles"${extra}>${l.map(([src, t, r, x]) => `<button ${x || ''} onclick="${D(r)}"><img src="assets/${src}.jpg?v=1" alt="" loading="lazy"><b>${F(t)}</b></button>`).join('')}</div>`;
  const T = { sponge: ['care/tile-sponge', 'Sponge bath', 'p:sponge'], tub: ['care/tile-tub', 'First tub bath', 'p:tub'], bed: ['care/tile-bathbed', 'Bedtime bath', 't:bath:2'], big: ['care/tile-bigtub', 'The big tub', 'p:bigtub'], cord: ['care/tile-cord', 'Cord stump', 'cord'], nails: ['care/tile-nails', 'Tiny nails', 't:nails:0'],
    dress: ['care/tile-dress', 'What to wear', 't:clothes:0'], paci: ['care/tile-paci', 'Pacifiers', 'p:pacifier'], shade: ['care/tile-hat', 'Sun and shade', 't:sun:0'], block: ['care/tile-hat', 'Sunscreen', 't:sun:3'], gums: ['care/tile-cloth', 'Wiping gums', 'h:gums:0'], teeth: ['care/tile-teether', 'Sore gums', 'p:teething'], brush: ['care/tile-brush', 'First teeth', 'p:brush'], feet: ['care/tile-shoes', 'Shoes or not?', 'p:feet'] };
  const dp = v => ['care/tile-diaper', v < 2 ? 'Diapers' : 'Wriggly diapers', 'h:diapers:' + Math.min(v, 2)], sk = v => ['care/tile-cream', 'Skin care', 'h:skin:' + Math.min(v, 2)];
  const how = v => page('how',
    top('Show me how', 'You’ve got this.', 'Each one takes a few minutes, and gets easier every time.', 'hands'),
    sec('What do you want to learn?', '', ptiles([[T.sponge, dp(0), T.cord, T.nails, T.dress, T.paci, T.shade, T.gums], [T.tub, dp(1), sk(1), T.nails, T.gums, T.shade, T.paci, T.dress], [dp(2), T.teeth, T.bed, sk(2), T.nails, T.shade, T.dress, T.gums], [T.brush, T.big, T.feet, T.nails, T.block, sk(3), dp(3), ['feeding/meals', 'After meals', 'h:skin:3']]][v])));
  const R3 = [[['care/rash-newborn', 'Newborn marks', 'rash:newborn'], ['care/rash-peeling', 'Peeling skin', 'rash:peeling']], [['care/rash-acne', 'Baby acne', 'rash:acne'], ['care/rash-cradle', 'Cradle cap', 'rash:cradle']], [['care/rash-drool', 'Drool rash', 'rash:drool'], ['care/rash-eczema', 'Eczema', 'rash:eczema']], [['care/rash-heat', 'Heat rash', 'rash:heat'], ['care/rash-eczema', 'Eczema', 'rash:eczema']]];
  const look = v => { const L = (k, t, d, r) => [k, t, d, D(r)], n = v;
    const X = { cord: L('blood', 'Crust or blood on the cord', 'A little is part of healing.', 'cord'), yellow: L('eye', 'Yellow skin', 'It’s called jaundice.', 'look:0:yellow'), br: L('lungs', 'Pauses in {p} breathing', 'Then a few quick breaths.', `look:${n}:breathing`), q: L('sniff', 'Hiccups, sneezes, jolts', 'All part of the first months.', 'look:0:quirks'), sw: L('spots', 'Swollen chest or genitals', 'From pregnancy hormones.', 'look:0:swelling'), ey: L('drop', 'Sticky or watery eyes', 'Often a blocked tear duct.', `look:${n}:eyes`), no: L('face', 'A stuffy, noisy nose', 'And lots of sneezing.', `look:${n}:nose`), he: L('ear', 'Not reacting to sounds', 'How {s} {hear|hears}, and when to ask.', `look:${n}:hearing`), hd: L('head', 'A flat spot or bald patch', 'From lying on {p} back.', `look:${n}:head`), be: L('tummy', 'A bulging belly button', 'It’s often a small hernia.', 'look:1:belly'), cr: L('pupil', 'Eyes that cross or wander', v < 2 ? 'Common before 4 months.' : 'Worth a check after 4 months.', `look:${n}:crossing`), te: L('ring', 'Drool and sore gums', 'It could be a tooth.', 'p:teething') };
    return page('look', top('Is that normal?', 'Odd? Yes. Normal? Usually.', 'Find what you’re seeing, and what to do about it.', 'magnify'),
      sec('Is it a mark or rash on {p} skin?', '', ptiles(R3[v]), [['See every rash', D(`look:${v}:rash`)]]),
      sec('Or is it something else?', '', rows([L('diaper', '{P} poop color', 'Which colors need a call.', `look:${v}:poop`), ...[[X.cord, X.yellow, X.br, X.q, X.sw, X.ey, X.no, X.he], [X.hd, X.be, X.ey, X.cr, X.br, X.no, X.he], [X.te, X.hd, X.cr, X.no, X.he], [X.te, X.no, X.he]][v]]))); };
  const N = { diaper: ['care/tile-diaper', 'Diaper rash'], drool: ['care/rash-drool', 'Drool rash'], eczema: ['care/rash-eczema', 'Eczema'], heat: ['care/rash-heat', 'Heat rash'], acne: ['care/rash-acne', 'Baby acne'], cradle: ['care/rash-cradle', 'Cradle cap'], newborn: ['care/rash-newborn', 'Newborn marks'], peeling: ['care/rash-peeling', 'Peeling skin'], strawberry: ['care/rash-strawberry', 'Strawberry mark'], hives: ['care/rash-hives', 'Hives'], roseola: ['care/rash-roseola', 'Roseola'], hfm: ['care/rash-hfm', 'Hand, foot and mouth'] };
  const ORDER = [['diaper', 'newborn', 'acne', 'peeling', 'cradle', 'heat'], ['diaper', 'acne', 'cradle', 'eczema', 'drool', 'heat'], ['drool', 'diaper', 'eczema', 'heat', 'cradle', 'hives'], ['diaper', 'drool', 'eczema', 'hives', 'roseola', 'hfm']];
  const AT = { face: ['acne', 'drool', 'eczema', 'hives', 'newborn', 'strawberry'], body: ['heat', 'eczema', 'roseola', 'hives', 'newborn', 'strawberry'], diaper: ['diaper', 'yeast'], scalp: ['cradle', 'strawberry'], hands: ['hfm', 'peeling'] };
  N.yeast = ['care/tile-cream', 'Yeast rash'];
  const finder = v => { const sets = Object.assign({ now: ORDER[v] }, AT), ids = [...new Set([...ORDER[v], ...Object.keys(N)])];
    return page('finder', top('Rashes', 'What’s this rash?', 'Most clear up on their own. Find the closest match.', 'rash'),
      sec('Where is the rash?', '', `<div class="ckchips" role="tablist">${[['now', 'Most common'], ['face', 'Face'], ['body', 'Body'], ['diaper', 'Diaper area'], ['scalp', 'Scalp'], ['hands', 'Hands and feet']].map(([k, t], i) => `<button role="tab" aria-selected="${!i}" class="${i ? '' : 'active'}" onclick="ckWhere(this,'${k}')">${t}</button>`).join('')}</div>`
        + ptiles(ids.map(id => [...N[id], 'rash:' + id, `data-in="${Object.keys(sets).filter(k => sets[k].includes(id)).join(' ')}"${sets.now.includes(id) ? '' : ' hidden'}`]))),
      sec('How do I know if a rash is serious?', 'Press the side of a clear glass on the spots, and look through it.', shots([['care/glass-fade', 'The spots fade', 'Usually fine, if {s} {seem|seems} well', 'Spots fading under a glass'], ['care/glass-nofade', 'The spots stay', 'Call 911 or go to the ER', 'Spots still showing under a glass']]) + after('On darker skin, check {p} palms and the soles of {p} feet.')),
      help({ ped: ['a rash that spreads, oozes or blisters'], now: ['a rash with any fever, floppiness or poor feeding', ...(mo() < 1 ? ['tiny blisters in the first 2 weeks'] : [])] })); };
  window.ckWhere = (b, k) => { const c = b.closest('.card'); b.parentNode.querySelectorAll('button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); }); c.querySelectorAll('.cktiles button').forEach(x => { x.hidden = !x.dataset.in.split(' ').includes(k); }); };

  /* ---------- Routes: every address the app already uses keeps working ---------- */
  const LOOK = { yellow, breathing, quirks, swelling, eyes, nose, hearing, head: headShape, belly, crossing, poop, cord, rash: finder };
  const P = { sponge, tub, bigtub, bathseat: bigtub, bedbath, gums, teething, brush, pacifier, feet, shade, six: sunscreen, dress: clothes, nailsnose: nails, cord, after1, downthere };
  const OLD = { sponge, tub, bathseat: bigtub, dress: clothes, steps: feet, teeth: brush, gums: teething, nails, cord, after1 };
  function route(a, b, c) {
    const v = n => { const x = n == null || n === '' ? stage() : Number(n); return x >= 0 && x <= 3 ? x : stage(); };
    if (a === 'how') return how(v(b));
    if (a === 'look') { const s = v(b); return !c ? look(s) : LOOK[c] ? LOOK[c](s) : ''; }
    if (a === 'rash') return RASH[b] ? page('rash-' + b, ...RASH[b]()) : finder(stage());
    if (a === 'p') return P[b] ? P[b](stage()) : '';
    if (a === 'poop') return poop(stage());
    if (a === 'skin') return finder(stage());
    if (a === 'sun') return mo() >= 6 ? sunscreen() : shade();
    if (OLD[a]) return OLD[a](stage());
    if (a === 't' || a === 'h') { const s = v(c);
      if (b === 'diapers') return s < 2 ? diaper(s) : wriggler();
      if (b === 'bath') return [sponge, tub, bedbath, bigtub][s]();
      if (b === 'skin') return a === 't' ? finder(s) : s === 3 ? meals() : skin(s);
      if (b === 'clothes') return s === 3 ? feet() : clothes();
      if (b === 'sun') return mo() >= 6 || (s === 3 && b === 'sun' && stage() !== 3) ? sunscreen() : shade();
      if (b === 'nails') return nails();
      if (b === 'gums') return gums();
      if (b === 'teeth') return [gums, gums, teething, brush][s](); }
    return '';
  }
  const base = window.changesRoute;
  window.changesRoute = function (p, ...rest) {
    const m = !window.__ckOld && /^chg:Daily rhythm:d:(.+)$/.exec(String(p));
    if (m) { try { const r = route(...m[1].split(':')); if (r) return r; } catch (x) { console.error('care-subs', x); } }
    return base.call(this, p, ...rest);
  };
})();
