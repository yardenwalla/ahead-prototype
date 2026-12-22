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
  const dark = t => gtk('Look closely on darker skin.', t, 'eye');

  /* ---------- How-tos ---------- */
  const diaper = v => page('diaper',
    top('Diapers', 'Soon, you’ll do this half asleep.', 'For now, set everything out before you lay {o} down.', 'diaper'),
    sec('What goes within reach?', 'One hand stays on {o}, so you’ll only have one free.', trio([['diaper', 'Clean diaper', 'Already open'], ['wipes', 'Wipes', 'Fragrance-free'], ['pad', 'Changing pad', 'Or a towel']])),
    flow('Ready? Here we go.', '', [[S('dn-under'), 'Slip the clean one under.', 'Roll {o} gently to one side and tuck it beneath the dirty one.', 1],
      [S('dn-2'), 'Open, then wipe.', 'Go front to back, then let {p} skin air-dry.'],
      [S('dn-fasten'), 'Slide the old one out.', v ? 'Fasten it snugly, with room for two fingers.' : 'Fasten below the cord stump, with room for two fingers.']], 'Lots of poop? Wipe most of it off with the old diaper first.'),
    headsup('Forgot something?', 'Take {o} with you. {S} can roll off a table or bed in a second.', 'wipes'),
    window.CARE_ANATOMY && CARE_ANATOMY() === 'girl' ? (v ? '' : corner('A spot of blood? White discharge?', 'Both are normal in the first weeks. Pregnancy hormones cause it.', 'blood'))
      : corner('Not sure how to clean down there?', 'It’s simpler than you’d think.', 'cloth', [['Cleaning {o} down there', D('p:downthere')]]),
    corner('Is that skin red?', 'It could be diaper rash or yeast. They need different creams.', 'spots', [['See which one it is', D('rash:diaper')]]));
  const downthere = () => { const a = window.CARE_ANATOMY ? CARE_ANATOMY() : '', girl = a !== 'boy', boy = a !== 'girl', c = (window.answers || {}).circumcised;
    return page('downthere',
      top('Diapers', a === 'boy' ? 'Mostly, leave it be.' : 'Gentle does it.', a === 'boy' ? 'What {s} {need|needs} depends on whether {s’s} circumcised.' : a === 'girl' ? 'Wipe front to back, so poop stays away from where {s} {pee|pees}.' : 'It’s a little different for girls and boys.', 'diaper'),
      girl && !boy ? '' : girl ? corner('For a girl', 'Wipe front to back, so poop stays away from where she pees.', 'cloth') : '',
      girl ? corner('A spot of blood? White discharge?', 'Both are normal for girls in the first weeks. Pregnancy hormones cause it.', 'blood') : '',
      boy && c !== 'Yes' ? corner('Not circumcised?', 'Wash the outside only, and never pull back the foreskin. It loosens by itself, over years.', 'cloth') : '',
      boy && c !== 'No' ? sec('Just circumcised?', 'It heals in 7–10 days. A red tip and a soft yellow film are normal.', rows([['cream', 'Dab petroleum jelly on the tip.', 'At every change, so the diaper doesn’t stick.'], ['drop', 'Use warm water, not wipes.', 'It’s gentler until it heals.']])) : '',
      help({ ped: girl && !boy ? ['bleeding that lasts more than 3–4 days', 'bleeding that starts after the first week'] : girl ? ['a girl’s bleeding that lasts more than 3–4 days or starts after the first week', 'a circumcision ring still on after 10 days'] : ['a plastic ring still on after 10 days'],
        now: boy ? ['a blood spot bigger than a quarter', 'pus or swelling', 'no pee within 8 hours of being circumcised'] : [], fever: boy })); };
  const wriggler = () => page('wriggler',
    top('Diapers', 'When {s} won’t hold still.', 'Once {s} {roll|rolls}, changes get tricky. Two things help.', 'diaper'),
    sec('How do I keep {o} there?', 'Set out the clean diaper and wipes first. Then try this.', tag('care/show-wriggle', 'A baby holding a toy during a diaper change, with a parent’s hand on {p} tummy', [['A toy to hold', 38, 60, 'b'], ['A hand on {p} tummy', 62, 56, 't']]) + after('No toy? Sing the same song every time.')),
    media('What if {s} still {roll|rolls}?', S('wg-4'), 'A baby being changed on a floor mat', 'Move to the floor.', 'Change {o} on a mat, where there’s nowhere to fall.'),
    headsup('{S} can roll off in a second.', 'Never step away from a changing table or bed. Take {o} with you.', 'bolt'),
    media('How long does this last?', S('wg-5'), 'A parent changing a standing baby', 'Until {s} {stand|stands} steadily.', 'Often around 9–12 months. Then you can change {o} standing up.'),
    corner('Leaks, or red marks on {p} legs?', 'That diaper’s getting small. Try the next size up.', 'diaper'));
  const cord = () => page('cord',
    top('Cord', 'It looks odd while it heals.', 'The stump dries, darkens and falls off, usually in 1–3 weeks.', 'cord'),
    sec('What do I do with it?', 'Keep it dry. Air helps it heal, and pee stays off it.', tag(S('cd-1'), 'A diaper folded down below a cord stump', [['Out in the air', 49, 39, 't'], ['Diaper folded below', 47, 68, 'b']])),
    sec('What if it’s dirty, or loose?', '', rows([['drop', 'Dirty? Use plain water.', 'Then pat it dry. It doesn’t need alcohol.'], ['hand', 'Loose? Don’t pull.', 'Let it fall off, even if it’s hanging by a thread.']])),
    corner('Is that blood?', 'A crust or a spot of blood is normal as it comes off.', 'blood'),
    corner('When can {s} have a real bath?', 'Once the stump is off. Until then, use a damp cloth.', 'tub', [['How to give a sponge bath', D('p:sponge')]]),
    help({ ped: ['smelly ooze', 'red skin around it', 'bleeding that won’t stop', 'a stump still on after 3 weeks'], fever: 1 }));
  const watch = (id, src, t) => sec('Want to watch one first?', '', video(id, src, t, 'Nemours KidsHealth'));
  const sponge = () => page('sponge',
    top('Baths', 'A bath, without the tub.', 'Until the cord stump falls off, a warm, damp cloth does the job.', 'sponge'),
    sec('What do I need?', 'Find a warm room, and have it all beside you.', need([['towel', 'A towel'], ['cloth', 'A washcloth'], ['bowl', 'A bowl of water'], ['soap', 'Mild soap']]) + after('Test the water on your wrist. It should be warm, not hot.')),
    sec('How do I keep {o} warm?', 'Wrap {o} in a towel, and only uncover the part you’re washing.', tag(S('sp-3b'), 'A dad washing one arm while the baby stays wrapped in a towel') + after('Wash it, pat the creases dry, then cover it again.')),
    sec('What do I wash first?', 'Start with {p} face, and save the messy part for last.', order([['face', 'Eyes, face'], ['arms', 'Body'], ['head', 'Hair'], ['diaper', 'Diaper area']]) + after('Use plain water on {p} face, with a clean corner for each eye.')),
    watch('uYQ_KNlcQwE', 'care/show-sponge', 'How to give your newborn a sponge bath'),
    headsup('Need to grab something?', 'Bring {o} with you. Never step away from a table or bed.', 'towel'),
    corner('Did the stump get wet?', 'Just pat it dry. No alcohol or wipes needed.', 'drop'),
    (window.CARE_ANATOMY && CARE_ANATOMY() === 'girl') ? '' : corner('Circumcised?', 'Stick with sponge baths until that heals, too.', 'clock'));
  const tub = () => page('tub',
    top('Baths', 'The first real bath.', 'Two or three short ones a week is plenty. More can dry {p} skin.', 'tub'),
    sec('What do I need?', 'Keep it all beside the tub, so a hand can stay on {o}.', need([['tub', 'A little tub'], ['towel', 'A towel'], ['cloth', 'A washcloth'], ['soap', 'Mild soap']])),
    media('How much water?', S('tb-1'), 'A hand testing the water in a baby tub', 'About 2 inches.', 'Test it on your wrist. It should feel warm, not hot.'),
    sec('How do I hold {o}?', 'Lower {o} in feet first, then stay in this hold.', tag(S('tb-hold'), 'A baby’s head and neck resting on a parent’s arm in the tub', [['{P} head and neck on your arm', 34, 42, 't']])),
    sec('Then what?', 'Wash {p} face first and hair last.', shots([[S('tb-4'), 'Rinse', 'With a cupped hand', 'A mom rinsing her baby’s hair with a cupped hand'], [S('tb-5'), 'Wrap up', 'Pat the creases dry', 'A baby wrapped in a hooded towel']])),
    watch('VsUla1M7eHQ', S('tb-2'), 'Giving a tub bath'),
    headsup('Keep a hand on {o} the whole time.', 'Need to step away? Take {o} with you.', 'hand'),
    corner('How hot is your tap water?', 'Set the water heater to 120°F or lower. Hotter water can scald in seconds.', 'thermo'));
  const bedbath = () => page('bedbath',
    top('Baths', 'Turn bath time into bedtime.', 'The same calm order each night helps {o} wind down.', 'tub'),
    sec('What does the evening look like?', '', eve([[S('bt-1'), 'A short, warm bath', 'Or skip it. Two or three a week is enough.'], [milk() === 'nurse' ? 'sleep/feed-nurse' : 'health/cold-feed', 'A quiet feed', 'Keep the lights low and your voice soft.'],
      [S('bt-3'), 'A book or a song', 'The same one most nights, so {s} {know|knows} what’s next.'], [S('bt-4'), 'Into the crib', 'Drowsy but awake, on {p} back, with nothing else in there.']])),
    headsup('Never leave {o} alone in water.', 'Keep a hand on {o} for the whole bath, even a quick one.', 'tub'));
  const bigtub = () => page('bigtub',
    top('Baths', 'Is {s} ready for the big tub?', 'Yes, once {s} {sit|sits} steadily without your help.', 'bigtub'),
    sec('What do I need?', 'The mat is the new one.', need([['mat', 'A non-slip mat'], ['towel', 'A towel'], ['cloth', 'A washcloth'], ['duck', 'Bath toys']])),
    sec('How do I set it up?', '', rows([['mat', 'Press the mat down flat.', 'It grips better, so {s} won’t slide.'], ['thermo', 'Add a few inches of water.', 'Warm, not hot, on your wrist.'], ['tap', 'Face {o} away from the faucet.', 'So {s} can’t turn on the hot water.']])),
    sec('What does it look like with {o} in?', '', tag(S('bigtub-sit'), 'A baby sitting in shallow water with a parent’s hand on {p} back', [['Keep a hand here', 57, 62, 'b'], ['Water below {p} waist', 30, 84, 'b']])),
    headsup('Stay within reach, every second.', 'Babies can slip under quietly. Need to go? Take {o} with you.', 'hand'),
    corner('What if {s} {stand|stands} up?', 'Gently sit {o} back down. Wet tubs are slippery.', 'foot'),
    corner('Would a bath seat help?', 'Skip it. They can tip over, and babies can slip out.', 'seat'));
  const skin = v => page('skin',
    hero('Skin', '{P} skin needs less, not more.', 'Too many baths or products can dry it out.', pic('care/look-skin', 'Cream on a baby’s arm', '50% 50%')),
    sec('What’s normal right now?', '', rows(v ? [['snow', 'Dry patches', 'After baths, or in cold weather.', D('rash:eczema')], ['drop', 'A red chin', 'It’s usually from drool.', D('rash:drool')]]
      : [['foot', 'Peeling', 'Very common in the first weeks.', D('rash:peeling')], ['spots', 'Spots and blotches', 'They come and go.', D('rash:newborn')]])),
    sec('So what does it need?', 'Just these three.', trio([['tub', 'Short baths', 'Plain, warm water'], ['towel', 'A gentle pat', 'Into the creases'], ['cream', 'Thick cream', 'On dry patches']]) + after('Pick a fragrance-free cream. It’s gentler on {o}.')),
    help({ ped: ['a rash that cracks, oozes or spreads'], fever: 1 }));
  const meals = () => page('meals',
    hero('After meals', 'Dinner’s done. {S’s} wearing it.', 'Warm water and a soft cloth are enough. Soap can dry {p} skin.', pic('feeding/meals', 'A happy baby in a high chair with food on the tray', '50% 40%')),
    sec('Where does food hide?', 'Get these before it dries.', trio([['face2', '{P} chin', 'And both cheeks'], ['shirt', '{P} neck', 'Down in the folds'], ['hand', '{P} hands', 'Between fingers']])),
    corner('Red where the sauce was?', 'Tomato, citrus and berries can irritate skin. It usually fades once you wipe it off.', 'spots'),
    corner('Does it keep happening?', 'Smooth on a little petroleum jelly before messy meals. It keeps food off {p} skin.', 'cream'),
    sec('Could it be an allergy?', '', pair(['Probably not', 'Flat, red skin only where the food touched.'], ['Maybe', 'Raised welts, or a rash that spreads.']), [['What do hives look like?', D('rash:hives')]]),
    help({ ped: ['hives after a food', 'a rash that cracks, oozes or spreads'], fever: 1, em: 'Trouble breathing, swollen lips, face or tongue, vomiting, or {s’s} floppy.' }));
  const clothes = () => page('clothes',
    top('Clothes', 'Is {s} too cold?', 'Check {p} neck, not {p} hands. Cold hands are normal.', 'onesie'),
    sec('How many layers?', 'Dress {o} like you, plus one.', `<div class="ckadd"><div><span class="hic c0">${A.shirt}</span><b>You</b><small>Comfy in a T-shirt</small></div><i>→</i><div><span class="ckadd2"><span class="hic c0">${A.shirt}</span><em>+</em><span class="hic c1">${A.layer}</span></span><b>${F('Maya')}</b><small>T-shirt and a light layer</small></div></div>`),
    sec('How do I check?', 'Slip a finger down the back of {p} neck.', tag(S('step-neck'), 'A hand feeling the back of a baby’s neck', [['Feel here', 43, 65, 'l']]) + both([['Sweaty?', 'Take a layer off.'], ['Cool?', 'Add one.']])),
    media('What about at night?', 'sleep/swaddle-after', 'A baby in a sleep sack', 'Use a sleep sack.', 'It’s a blanket {s} {wear|wears}, so nothing loose goes in the crib.'),
    sec('Can {s} wear a coat in the car?', 'Not a puffy one. It leaves the straps too loose.', shots([['outings/cold-before', 'Puffy coat', 'Take it off first', 'A baby in a puffy coat in a car seat'], ['outings/cold-after', 'Blanket on top', 'Buckle {o} in first', 'A baby buckled in a car seat with a blanket over the straps']])),
    corner('Anything with strings?', 'Skip it if it ties near {p} neck. Snaps, zips and buttons are fine.', 'shirt'));
  const nails = () => page('nails',
    top('Nails', 'Tiny, but sharp.', 'They can scratch {p} face, so check once or twice a week.', 'clippers'),
    media('When’s the best time?', S('nl-1'), 'A sleeping baby’s open hand', 'When {s’s} sleepy.', '{P} hands stay still after a feed. Find good light, too.'),
    sec('How do I avoid a nick?', 'Press the pad of {p} finger back, so you only catch the nail.', tag(S('show-nails'), 'Clippers at the white tip of a baby’s nail, with the fingertip pressed back', [['Pad pressed back', 42, 62, 'b'], ['Just the white tip', 51, 55, 't']]) + after('Follow the curve on fingers. Cut toenails straight across.')),
    media('Still a little scratchy?', S('nl-3'), 'A nail file smoothing a baby’s nail', 'File the edges.', 'Or skip clippers and only file. Smooth nails don’t scratch.'),
    corner('Nicked {o} anyway?', 'It happens to everyone. Press a clean cloth on it.', 'heart'),
    gtk('Make it a two-person job.', 'One of you holds {p} hand, the other trims. It’s so much easier.', 'arms'));
  const gums = () => page('gums',
    top('Teeth', 'No teeth yet? Just wipe.', 'It keeps {p} mouth clean, and gets {o} used to brushing.', 'gums'),
    sec('How do I do it?', 'Wrap a soft, wet cloth on one finger. No toothpaste yet.', tag('care/show-gums', 'A parent wiping a baby’s gums with a cloth on one finger', [['Just plain water', 54, 61, 'l']]) + after('Gently wipe the top and bottom, morning and night.')),
    corner('A white patch that won’t wipe off?', 'It may be thrush. Call {p} pediatrician.', 'face'),
    corner('When does the first tooth come?', 'Usually around 6 months. Keep wiping until you see it.', 'tooth', [['How to brush it', D('p:brush')]]));
  const teething = () => page('teething',
    hero('Teething', 'Is there a tooth coming?', 'Sore gums come and go, a few days at a time, before each new one.', pic('care/look-teething', 'A baby chewing on a teething ring', '50% 30%')),
    sec('How can I tell?', 'Look for more of these than usual.', trio([['drop', 'Drool', 'Lots of it'], ['ring', 'Chewing', 'On everything'], ['bottle', 'Short feeds', 'Fussier, too']])),
    sec('What actually helps?', '', rows([['hand', 'Rub {p} gums.', 'Use a clean finger and gentle pressure.'], ['ice', 'Chill a teething ring.', 'Cold feels good. Frozen can hurt {p} gums.']])),
    headsup('Skip numbing gels.', 'They can harm babies. Skip teething necklaces, too. They can choke {o}.', 'string'),
    corner('Got a fever, too?', 'That isn’t from teething. It makes gums sore, not feverish.', 'thermo', [['Is it a fever?', H('sick-fever')]]),
    corner('Can you see the tooth?', 'Then it’s ready for a toothbrush.', 'tooth', [['How to brush it', D('p:brush')]]),
    help({ ped: ['diarrhea', 'very fussy or not feeding'], fever: 1 }));
  const brush = () => page('brush',
    top('Teeth', 'One tooth? Time to brush.', 'Twice a day, from the very first one. Fluoride helps stop cavities.', 'brush'),
    sec('How much toothpaste?', 'Just a smear of fluoride toothpaste. Swallowing that much is fine.', tag(S('show-paste'), 'A tiny smear of toothpaste beside a grain of rice', [['This much', 47, 35, 't'], ['A grain of rice', 67, 62, 'b']])),
    sec('And how do I brush?', 'Twice a day, with a soft brush.', shots([[S('br-2'), 'Front and back', 'Last one after the bedtime feed', 'A dad brushing his baby’s first tooth'], [S('br-3'), 'Then wipe', 'No need to rinse', 'A dad wiping his baby’s mouth']])),
    headsup('No bottle in bed.', 'Milk sitting on {p} teeth overnight causes cavities.', 'bottle'),
    corner('When’s the first dentist visit?', 'After the first tooth, and by {p} first birthday.', 'cal'));
  const sunHelp = () => help({ ped: ['any sunburn before age 1'], em: '{S’s} hot, floppy or hard to wake. Then move {o} to shade and cool {p} skin with water.' });
  const shade = () => page('shade',
    top('Sun', 'Stick to the shade.', 'Under 6 months, skin burns fast. Shade does most of the work.', 'sun'),
    sec('When’s the best time to go out?', 'Early or late. The sun is strongest in between.', bar([[0, 'Early', 'Before 10 am'], [2, 'Strongest', '10 am to 4 pm'], [0, 'Late', 'After 4 pm']])),
    sec('What should {s} wear?', 'Cover {p} arms and legs. Light and loose keeps {o} cool.', tag(S('shade-sleeves'), 'A baby in a sun hat and long sleeves in the shade', [['Wide-brim hat', 69, 31, 't'], ['Long, loose sleeves', 70, 74, 'b']])),
    sec('Can a blanket be the shade?', 'Not over a stroller. Use the canopy instead.', shots([['outings/shade-before', 'Blanket', 'Traps the heat', 'A stroller covered with a blanket'], ['outings/shade-after', 'Canopy', 'Lets air move', 'A stroller with its canopy up']])),
    corner('No shade anywhere?', 'A little sunscreen on small spots is okay, like {p} face and hands.', 'block'),
    sunHelp());
  const sunscreen = () => page('sunscreen',
    top('Sun', 'Hello, sunscreen.', 'From 6 months, it covers skin that shade and a hat can’t.', 'sunscreen'),
    corner('Which one do I buy?', 'Broad-spectrum, SPF 30 or more. Mineral (zinc oxide) is gentlest.', 'block'),
    sec('When does it go on?', '', bar([[1, 'First', '15 to 30 minutes before'], [0, 'Then', 'Every 2 hours'], [0, 'Also', 'After water or lots of sweat']])),
    sec('Where does it go?', 'On all {p} bare skin. These spots are easy to miss.', trio([['ear', '{P} ears', 'The tops, too'], ['shirt', '{P} neck', 'At the back'], ['foot', '{P} feet', 'The tops']])),
    corner('Can we skip the shade now?', 'Not yet. Shade and a wide-brim hat still come first.', 'sun'),
    sunHelp());
  const pacifier = () => page('pacifier',
    hero('Pacifier', 'Yes, {s} can have one.', 'It lowers the risk of SIDS at sleep. Some babies never want it, and that’s fine.', pic('care/look-paci', 'A baby asleep on {p} back with a pacifier', '50% 20%')),
    corner('When can we start?', /nurse|both/.test(milk()) ? 'Once nursing is going well. Offer it after a feed, never instead of one.' : 'Any time. Offer it after a feed, never instead of one.', 'cal'),
    corner('It fell out. Do I put it back?', 'No need, once {s’s} asleep.', 'moon'),
    sec('How do I pick a safe one?', '', rows([['paci', 'One piece, with a wide shield.', 'Never use a bottle nipple instead.'], ['magnify', 'No tears or loose parts.', 'Replace it as soon as you see one.'], ['string', 'No strings or clips.', 'Never around {p} neck or tied to the crib.'], ['honey', 'Nothing sweet on it.', 'And never honey. It isn’t safe before 1.']])),
    corner('How clean does it need to be?', 'Sterilize it often until {s’s} 6 months old.', 'mist'));
  const feet = () => page('feet',
    top('Clothes', 'Bare feet are the best shoes.', '{S} can feel the floor, and that helps {o} balance.', 'foot'),
    sec('When can {s} go barefoot?', 'Any time you’re indoors. Slippery floor? Try non-slip socks.', pic('dev/walk-cruise', 'A barefoot baby cruising along a sofa', '50% 60%')),
    sec('When do we buy shoes?', 'Once {s’s} walking outside.', shots([['care/feet-shoes', 'Soft soles', 'They bend with {p} foot', 'A toddler walking outdoors in soft shoes'], ['care/feet-fit', 'Room to grow', 'A finger’s width at the toe', 'A hand pressing the toe of a shoe']]) + after('Check the fit while {s’s} standing, every month or two. Little feet grow fast.')),
    headsup('Skip walkers on wheels.', 'They don’t help {o} walk, and they lead to falls.', 'bolt'));
  const after1 = () => page('after1',
    top('After age 1', 'Look how far you’ve both come.', 'Most of the routine stays. Teeth are what’s new.', 'tooth'),
    sec('What’s different about {p} teeth?', 'Cavities can start as soon as they come in.', rows([['brush', 'Brush twice a day.', 'Stick with a grain-of-rice smear of fluoride toothpaste.'], ['cal', 'See a dentist.', 'No visit yet? Book one now.'], ['tooth', 'Expect more teeth.', 'Often molars, by 18 months.']])),
    media('What if {s} {fight|fights} the brush?', 'care/after1-brush', 'A smiling toddler with a toothbrush', 'Most toddlers do.', 'Let {o} hold a brush, too. Then you finish.'),
    corner('How often does {s} need a bath?', 'About 3 times a week is plenty.', 'tub'));

  /* ---------- Is that normal? ---------- */
  const yellow = () => page('yellow',
    hero('Yellow skin', 'Press {p} nose. Is it yellow?', 'It’s called jaundice. It’s common, and usually peaks around days 3–5.', pic('care/look-yellow', 'A finger gently pressing a newborn’s nose', '50% 40%')),
    sec('Where should I look?', 'Try it by a window. Daylight shows it best.', rows([['face', '{P} face first', 'Then it moves down {p} body.'], ['eye', '{P} eyes and gums', 'It’s easier to see there on darker skin.']])),
    corner('How does it go away?', 'Feed {o} often. Milk makes {o} poop, and that carries the yellow out.', 'diaper'),
    corner('{S} {look|looks} better. Skip the checkup?', 'Go anyway. They can measure what you can’t see.', 'cal'),
    help({ ped: ['yellow eyes', 'yellow spreading to {p} belly, arms or legs', 'still yellow after 2 weeks'], now: ['any yellow in the first 24 hours', 'yellow and very sleepy or not feeding', 'pale, chalky poop'] }));
  const breaths = () => { const up = (x, w, h) => `q${w / 2} ${-h} ${w} 0`; let d = 'M10 62'; for (let i = 0; i < 3; i++) d += up(0, 28, 60); d += 'h72'; for (let i = 0; i < 6; i++) d += up(0, 16, 52);
    return `<div class="hviz"><svg class="hckart" viewBox="0 0 302 104" role="img" aria-label="Regular breaths, a short pause, then quick breaths"><path d="${d}" fill="none" stroke="#17697a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#17697a" text-anchor="middle"><text x="52" y="90">Breaths</text><text x="130" y="90">A pause</text><text x="222" y="90">Quick breaths</text></g></svg></div>`; };
  const breathing = () => page('breathing',
    hero('Breathing', 'Did {s} just pause?', 'Up to 10 seconds, then quick breaths, is normal in the first months.', breaths()),
    sec('How do I know {s’s} okay?', 'Look at {p} color. It should stay the same.', pic('health/watch-breathing', 'A baby’s tummy, with the shirt lifted to watch breathing', '50% 50%')),
    corner('When does it happen most?', 'In deep sleep. It fades as {s} {grow|grows}.', 'moon'),
    corner('What can I do about it?', 'Keep every sleep safe: on {p} back, in a bare crib.', 'crib'),
    help({ ped: ['pauses that still happen after 6 months', 'snoring with long pauses'], now: ['a pause longer than 10 seconds'], em: 'Blue lips, won’t wake, or not breathing. Start CPR.', links: [['Infant CPR, step by step', H('cpr')]] }));
  const quirks = () => page('quirks',
    hero('Hiccups and sneezes', 'Bless {o}. Again.', 'Hiccups, sneezes and little jolts are part of the first months.', pic('care/look-quirks', 'A swaddled newborn mid-sneeze', '50% 35%')),
    sec('Why does {s} do that?', '{P} nervous system is still settling in.', rows([['sniff', 'Sneezes', 'They clear {p} nose. It’s not always a cold.'], ['bottle', 'Hiccups', 'Often after feeds. They pass on their own.'], ['arms', 'Arms flung out', 'A startle, often from a loud sound.']])),
    corner('Is it waking {o} up?', 'Swaddling helps. Stop once {s} {try|tries} to roll.', 'moon'),
    corner('Is it just a startle?', 'Gently hold {p} arm. A startle stops when you do.', 'hand'),
    help({ ped: ['sneezing with a cough', 'trouble feeding', 'jerking that keeps going when you hold {p} arm still'], fever: 1 }));
  const swelling = () => page('swelling',
    hero('Swelling', 'Is {p} chest swollen?', 'It’s from pregnancy hormones, in boys and girls. It fades in a few weeks.', pic('care/look-swelling', 'A hand resting on a sleeping newborn’s chest', '50% 40%')),
    sec('What else might I see?', 'All of these can be normal.', trio([['spots', 'A firm lump', 'Under a nipple'], ['drop', 'Milky fluid', 'Just a drop'], ['diaper', 'Swelling', 'Labia or scrotum']])),
    corner('Should I do anything?', 'Leave it alone. Don’t squeeze or massage it.', 'hand'),
    help({ ped: ['breast skin that’s red, hot or tender'], fever: 1 }));
  const eyes = () => page('eyes',
    hero('Eyes', 'Sticky again this morning?', 'It’s often a blocked tear duct. Most clear up in the first year.', pic('care/look-eyes', 'A parent wiping a baby’s eye with a cotton ball', '50% 40%')),
    sec('How do I clean it?', '', rows([['drop', 'Use plain warm water.', 'On a fresh cotton ball.'], ['eye', 'Start by {p} nose.', 'Wipe from the inner corner out.'], ['cloth', 'Grab a new one for each wipe.', 'It keeps germs from spreading.']])),
    sec('Is it blocked, or infected?', '', pair(['Just blocked', 'Watery, not red. A little crust after sleep.'], ['Maybe infected', 'A red, swollen lid, or yellow-green goo.'])),
    corner('Can I help it open?', 'Ask {p} pediatrician to show you a tear-duct massage.', 'steth'),
    help({ ped: ['a red, swollen eyelid', 'yellow-green goo', 'a red lump by the inner corner'], now: mo() < 1 ? ['a red eye with goo in the first 2 weeks'] : [], fever: 1 }));
  const nose = () => page('nose',
    hero('Stuffy nose', 'Such a loud, tiny nose.', 'Babies breathe through it, so a little mucus sounds like a lot.', pic('care/look-nose', 'A parent giving a baby saline drops', '50% 30%')),
    corner('Do I need to clear it?', 'Not if {s’s} feeding fine. {P} sneezes are clearing it, too.', 'sniff'),
    flow('Too stuffy to eat?', 'Clear it right before a feed.', [['health/cold-saline', 'Put 2 drops in each nostril.', 'Use saline, then wait a minute.'],
      ['health/cold-bulb', 'Squeeze the bulb, then tip it in.', 'Let go slowly, and it pulls the mucus out.'],
      ['health/cold-feed', 'Feed {o} right away.', 'It’s easiest while {p} nose is clear.']]),
    help({ ped: ['too stuffy to feed', 'fast breathing'], fever: 1, em: 'Working hard to breathe: ribs pulling in, grunting, or blue lips.' }));
  const HEAR = [[['bolt', '{S} {startle|startles} at a loud noise.'], ['heart', '{S} {calm|calms} at your voice.']], [['bolt', '{S} {startle|startles} at a loud noise.'], ['chat', '{S} {start|starts} turning to your voice.']],
    [['ear', '{S} {turn|turns} toward a new sound.'], ['chat', '{S} {make|makes} sounds back to you.']], [['ear', '{S} {turn|turns} when you say {p} name.'], ['chat', '{S} {babble|babbles} “mamama” or “dadada.”']]];
  const hearing = v => page('hearing',
    hero('Hearing', 'Did {s} hear that?', 'Most babies hear well. Watch what {s} {do|does} when there’s a sound.', pic('care/look-hearing', 'A baby looking toward a rattle', '50% 40%')),
    sec('What am I looking for?', '', rows(HEAR[v])),
    v ? corner('How can I help {o} listen?', 'Talk and sing to {o} through the day. Mention any worry at {p} next checkup.', 'chat') : corner('What about the hospital test?', 'Check that {p} result is in. Didn’t pass? {S} {need|needs} a retest by 1 month.', 'pen'),
    help({ ped: v < 2 ? ['no startle at loud noises', 'not turning to sounds by 4 months'] : v < 3 ? ['not turning toward sounds', 'only noticing you once {s} {see|sees} you'] : ['not turning toward sounds', 'no “mama” or “dada” by 15 months'] }));
  const headShape = v => page('head',
    hero('Head shape', 'Is one side flatter?', 'Look from above. Soft heads flatten where they rest, and hair rubs thin.', pic('care/look-head', 'A baby’s head seen from behind', '50% 40%')),
    sec('How do I help it round out?', 'Take the pressure off that spot.', rows([['tummy', 'Do more tummy time.', v < 2 ? 'Build up to 15–30 minutes a day by 7 weeks.' : 'Several times a day, about an hour in total.'], ['crib', 'Switch ends in the crib.', 'Alternate which way {p} head points.'], ['seat', 'Spend less time in seats.', 'Car seats and swings press on the same spot.']])),
    corner('Should {s} still sleep on {p} back?', 'Yes. It’s the safest way, flat spot or not.', 'moon'),
    corner('What about the bald patch?', 'It’s from rubbing. {P} hair will fill back in.', 'head'),
    help({ ped: ['a flat spot that’s getting worse', 'a head always turned one way', 'ears that look uneven', 'a ridge along {p} skull'] }));
  const belly = () => page('belly',
    hero('Belly button', 'Does it pop out when {s} {cry|cries}?', 'It’s an umbilical hernia, a small gap in the muscles. Most close on their own.', pic('care/look-belly', 'A soft bulge at a baby’s belly button', '50% 45%')),
    sec('Is it okay?', 'Feel it while {s’s} calm.', pair(['Usually fine', 'Soft, and it goes back in.'], ['Call right away', 'Hard, swollen or tender, or it won’t go back in.'])),
    corner('Should I tape it down?', 'No tape, coins or binders. They don’t help, and can give {o} a rash.', 'hand'),
    corner('Who should see it?', 'Show {p} pediatrician at the next checkup.', 'steth'),
    help({ ped: ['it keeps getting bigger'], now: ['it’s hard, swollen or tender', 'it won’t go back in', 'it comes with vomiting'] }));
  const crossing = v => page('crossing',
    hero('Eyes', v < 2 ? 'Are {p} eyes crossed?' : 'Still crossing? Get it checked.', v < 2 ? 'Now and then is normal before 4 months. They’re still learning to team up.' : 'By about 4 months, eyes usually move together.', pic('care/look-crossing', 'A baby with one eye drifting', '50% 35%')),
    v < 2 ? sec('How much is too much?', '', pair(['Now and then', 'Often when {s’s} tired.'], ['All the time', 'Or {s} {don’t|doesn’t} look at your face.'])) + corner('Could it be a trick of the eye?', 'Wide skin over the nose can make eyes look crossed.', 'eye')
      : sec('What should I watch for?', '', rows([['eye', 'One eye turns in or out often.', ''], ['head', '{S} {tilt|tilts} {p} head to look at things.', '']])),
    corner('Catch it on camera.', 'A photo or video really helps at {p} next checkup.', 'cam'),
    help({ ped: [v < 2 ? 'crossing all the time' : 'crossing that happens often', 'not looking at your face'], now: ['a white or cloudy pupil, even if you only see it in a photo'] }));
  const dot = ([c, b, d]) => `<div><i style="background:${c}"></i><b>${F(b)}</b>${d ? `<small>${F(d)}</small>` : ''}</div>`;
  const poop = v => page('poop',
    hero('Poop', 'Is that color okay?', 'It mostly comes from what {s} {eat|eats}, and how fast it moves through.', `<div class="hviz"><div class="ckcol"><p class="ckcap">These are normal</p>${[['#e3b23c', 'Yellow', 'Breast milk'], ['#7d8b3f', 'Green', ''], ['#c9a36b', 'Tan', 'Formula'], ['#7a5230', 'Brown', 'Solids'], ['#d98232', 'Orange', '']].map(dot).join('')}</div><div class="ckcol n3"><p class="ckcap act">These need a call</p>${[['#ece7dc', 'White or gray', 'Right away'], ['#2b2522', 'Black', 'After day 5'], ['#a8382c', 'Red', 'Or streaks']].map(dot).join('')}</div></div>`),
    v === 0 ? corner('How often should {s} go?', '3 or more times a day by day 5. It’s a sign the milk is getting in.', 'cal')
      : v < 3 ? corner('No poop for days?', 'It can be normal for breastfed babies, as long as it’s soft when it comes.', 'cal')
        : corner('Why does it smell so different?', 'That’s the solids. Expect it to be thicker, too.', 'bowl'),
    v ? '' : gtk('Black and sticky at first?', 'That’s normal in the first few days, and it soon turns yellow or green.', 'diaper'),
    sec('Is {s} constipated?', 'Go by how it feels, not how hard {s} {push|pushes}.', pair(['Soft', 'It’s fine, even with a red face and straining.'], ['Hard, dry pebbles', 'That’s constipation. Give them a call.'])),
    sec('How can I help it along?', '', rows([['arms', 'Pedal {p} legs.', 'Gently, like a bike. It helps gas move.'], v < 3 ? ['bottle', 'Keep feeding as usual.', 'Milk keeps it soft.'] : ['bowl', 'Offer pears, prunes or peaches.', 'They help soften hard poop.']])),
    help({ ped: [v ? 'hard, pebble-like poop' : 'under 3 poops a day after day 5', 'black poop after day 5', 'blood in {p} poop'], now: ['white or chalky poop', 'watery poop and no wet diaper in 6–8 hours'] }));

  /* ---------- Rashes ---------- */
  // Diaper rash or yeast: where the red sits is what tells them apart, so it's drawn on a diaper.
  const two = () => { const base = '<path d="M10 14h100v18c-20 4-32 22-34 44H44C42 54 30 36 10 32Z" fill="#fff" stroke="#17697a" stroke-width="2.6" stroke-linejoin="round"/>';
    const box = (b, t, d) => `<div class="t ckdp"><svg viewBox="0 0 120 88" aria-hidden="true">${base}${b}</svg><b>${F(t)}</b><small>${F(d)}</small></div>`;
    return `<div class="hviz"><div class="hshots n2">${box('<path d="M42 24q18-6 36 0c2 18-6 38-18 42-12-4-20-24-18-42Z" fill="#e79a88"/>', 'Diaper rash', 'Where it rubs. The folds are clear.')}${box('<path d="M22 31c14 6 22 20 24 40M98 31c-14 6-22 20-24 40" fill="none" stroke="#cf4a3b" stroke-width="9" stroke-linecap="round"/><g fill="#cf4a3b"><circle cx="40" cy="30" r="2.4"/><circle cx="50" cy="40" r="2.4"/><circle cx="54" cy="56" r="2.4"/><circle cx="80" cy="30" r="2.4"/><circle cx="70" cy="40" r="2.4"/><circle cx="66" cy="56" r="2.4"/></g>', 'Yeast', 'Bright red folds, with spots at the edges.')}</div></div>`; };
  const RASH = {
    diaper: () => [hero('Diaper rash', 'Ouch. That looks sore.', 'It usually clears up in 2–3 days with a few simple steps.', two()),
      sec('What do I do at each change?', '', rows([['diaper', 'Change {o} often.', 'Pee and poop are what sting {p} skin.'], ['drop', 'Clean with water.', 'Or fragrance-free wipes, while it heals.'], ['sun', 'Give {o} some diaper-off time.', 'A few minutes on a towel lets it dry.'], ['cream', 'Spread zinc cream on thick.', 'It keeps the wet off {p} skin.']])),
      dark('Diaper rash may look darker or purple instead of red.'),
      corner('Still there after 3 days?', 'It may be yeast, and that needs a different cream.', 'clock', [['Could it be yeast?', D('rash:yeast')]]),
      help({ ped: ['no better in 2–3 days', 'blisters or pus', 'bright red folds'], fever: 1 })],
    yeast: () => [hero('Yeast rash', 'Zinc cream isn’t working?', 'A diaper rash that lingers for days may be yeast.', two()),
      corner('What cream does {s} need?', 'An antifungal. Ask {p} pediatrician which one to use.', 'cream'),
      sec('What else helps it heal?', 'Yeast loves warm, damp skin.', rows([['diaper', 'Keep changing {o} often.', 'And let {p} skin air out each time.'], ['cream', 'Zinc cream can go on top.', 'Put the antifungal on first.'], ['soap', 'Wash your hands.', 'Before and after every change.']])),
      corner('What if the folds are clear?', 'Then it’s more likely plain diaper rash.', 'magnify', [['See what helps diaper rash', D('rash:diaper')]]),
      help({ ped: ['no better after a few days of antifungal cream'], fever: 1 })],
    peeling: () => [hero('Peeling skin', 'Is {s} shedding?', 'A little. {P} skin is still getting used to the air.', pic('care/rash-peeling', 'Dry, flaky skin on a newborn’s foot')),
      corner('Where does it peel?', 'Mostly {p} hands, feet, wrists and ankles. It shouldn’t crack or hurt.', 'foot'),
      corner('Do I put something on it?', 'Short baths in plain water are enough. If it cracks, use a fragrance-free cream.', 'cream'),
      notq('Does it keep coming back?', 'care/rash-eczema', 'It may be eczema.', 'Dry, rough patches that itch.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['cracked or bleeding skin', 'still dry after a month'] })],
    eczema: () => [hero('Eczema', 'Dry again already?', 'Rough, itchy patches that come and go could be eczema.', pic('care/rash-eczema', 'Dry, rough patches on a baby’s cheek')),
      corner('Where else does it show up?', 'Often {p} arms and legs. It itches, so {s} may rub or scratch it.', 'arms'),
      sec('How do I calm it down?', 'Dry skin makes it flare, so keep the water in.', rows([['tub', 'Keep baths short and lukewarm.', 'Hot water dries {p} skin.'], ['cream', 'Put thick cream on damp skin.', 'At least once a day, even on good days.'], ['soap', 'Go fragrance-free.', 'For soap and laundry detergent, too.']])),
      dark('Eczema can look brown, purple or gray.'),
      notq('Only on {p} chin?', 'care/rash-drool', 'It may be drool rash.', 'It stays where saliva touches.', 'rash:drool', 'What drool rash looks like'),
      help({ ped: ['cracked or oozing patches', 'itching that cream doesn’t help'], now: ['yellow crusts, pus or painful blisters'], fever: 1 })],
    newborn: () => [hero('Newborn marks', 'What are all these marks?', 'Most newborns have a few, and most fade on their own.', `<div class="hviz">${shots([['care/rash-newborn', 'White dots', 'Nose and cheeks', 'Tiny white dots on a newborn’s nose'], ['care/mark-stork', 'Pink marks', 'Eyelids, neck', 'Pink patches on a newborn’s eyelids'], ['care/mark-slate', 'Blue-gray', 'On the back', 'A blue-gray patch on a baby’s lower back']])}</div>`),
      corner('Is that a bruise?', 'Blue-gray patches are birthmarks. They stay the same color for months.', 'magnify'),
      corner('Why does the pink get darker?', 'Crying does it. It settles once {s’s} calm.', 'sad'),
      corner('Do I treat them?', 'No creams, and no scrubbing. There’s nothing to do.', 'cream'),
      notq('Did bumps show up later?', 'care/rash-acne', 'It may be baby acne.', 'It starts around 2–4 weeks.', 'rash:acne', 'What baby acne looks like'),
      help({ ped: ['a mark that’s raised, bleeds or grows fast', 'a bruise you can’t explain'] })],
    acne: () => [hero('Baby acne', 'Pimples, already?', 'They show up around 2–4 weeks and clear by 4–6 months.', pic('care/rash-acne', 'Small bumps on a baby’s cheeks')),
      corner('Does it bother {o}?', 'It doesn’t itch. It can look worse when {s’s} warm or fussy.', 'face'),
      sec('What do I do about it?', 'Very little. It clears on its own.', trio([['drop', 'Wash gently', 'Water, once a day'], ['hand', 'Hands off', 'Don’t squeeze'], ['cream', 'Skip creams', 'And acne products']]) + after('Lotions and oils can make it worse.')),
      notq('Is it on {p} neck or chest?', 'care/rash-heat', 'It may be heat rash.', 'Tiny bumps where skin gets sweaty.', 'rash:heat', 'What heat rash looks like'),
      help({ ped: ['bumps filled with pus', 'not fading by 6 months old'], fever: 1 })],
    cradle: () => [hero('Cradle cap', 'It’s not how you wash it.', 'Greasy, yellow flakes are common. They usually clear by the first birthday.', pic('care/rash-cradle', 'Greasy, yellow flakes on a baby’s scalp')),
      corner('Where else might I see it?', '{P} brows and behind {p} ears. It shouldn’t itch or bother {o}.', 'ear'),
      sec('How do I get it off?', 'Loosen it. Don’t pick at it.', rows([['oil', 'Rub in a little olive oil.', 'It softens the stubborn flakes.'], ['brush', 'Brush gently.', 'A soft brush lifts them off.'], ['soap', 'Then wash it out.', 'Use a little mild shampoo.']])),
      notq('Is it dry and itchy?', 'care/rash-eczema', 'It may be eczema.', 'Rough patches, not greasy ones.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['it spreads to {p} face or body', 'it’s red, weepy or itchy'] })],
    heat: () => [hero('Heat rash', 'Somebody got too warm.', 'It comes from sweat, and fades a day or two after {s} {cool|cools} down.', pic('care/rash-heat', 'Tiny red bumps on a baby’s neck and chest')),
      corner('Where do I look?', '{P} neck, chest and creases. Sweat gets trapped there.', 'magnify'),
      corner('How do I cool {o} down?', 'Find some shade and take off a layer.', 'shirt', [['How many layers does {s} need?', D('t:clothes:0')]]),
      corner('Would a cream help?', 'Skip it. Creams trap the heat in.', 'cream'),
      mo() < 6 ? notq('Is it on {p} cheeks?', 'care/rash-acne', 'It may be baby acne.', 'Bumps on the cheeks and nose.', 'rash:acne', 'What baby acne looks like') : '',
      help({ ped: ['not gone in 3 days', 'bumps filled with pus'], fever: 1 })],
    drool: () => [hero('Drool rash', 'All that drool. One sore chin.', 'Wet skin gets chapped. It clears once {p} chin stays dry.', pic('care/rash-drool', 'Red, chapped skin on a baby’s chin')),
      sec('How do I keep it dry?', '', rows([['cloth', 'Pat {p} chin often.', 'Rubbing makes it sorer.'], ['cream', 'Add petroleum jelly at bedtime.', 'A thin layer keeps drool off {p} skin.']])),
      corner('Is {p} neck red, too?', 'Drool runs down there, and onto {p} cheeks. It’s worse on drooly days.', 'drop'),
      mo() >= 4 ? corner('Why so much drool?', 'It could be a tooth on the way.', 'tooth', [['Is {s} teething?', D('p:teething')]]) : '',
      notq('Is it past {p} chin?', 'care/rash-eczema', 'It may be eczema.', 'Dry patches in other places, too.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['cracked, bleeding or oozing skin', 'no better after a week'] })],
    hfm: () => [hero('Hand, foot and mouth', 'Spots on {p} hands and feet?', 'It’s a common virus at daycare. It usually clears in 7–10 days.', pic('care/rash-hfm', 'Small spots on a baby’s palms')),
      corner('Why won’t {s} eat?', '{S} may have sores in {p} mouth, too. They make drinking hurt.', 'lips2'),
      sec('How do I get {o} through it?', '', rows([['bottle', 'Offer feeds often.', 'Little sips add up.'], ['soap', 'Wash everyone’s hands.', 'It spreads easily, so do it well.']])),
      help({ ped: ['refusing to drink', 'fewer wet diapers', 'a fever that lasts more than 3 days', ...(mo() < 6 ? ['{s’s} under 6 months old'] : [])], fever: 1 })],
    hives: () => [hero('Hives', 'Welts that keep moving?', 'It’s often a new food, a medicine or a virus. Most fade within a day.', pic('care/rash-hives', 'Raised, blotchy welts on a baby’s skin')),
      help({ ped: ['hives after a new food', 'hives that last more than a day'], em: 'Trouble breathing, swollen lips, face or tongue, vomiting, or {s’s} floppy.' }),
      corner('What set it off?', 'Think back two hours. Did {s} have a new food or medicine?', 'clock'),
      corner('Can I give {o} something?', 'Ask {p} pediatrician before giving any medicine.', 'med')],
    roseola: () => [hero('Roseola', 'First the fever. Then the spots.', 'By the time you see flat pink spots, the fever is usually over.', pic('care/rash-roseola', 'Flat pink spots on a baby’s chest')),
      sec('What’s going on?', 'It’s a common virus from about 6 months to 2 years. It comes in two parts.', zones([['A high fever', 'Comes first'], ['Then the rash', 'Chest, back, tummy']])),
      corner('Does the rash need anything?', 'Not a thing. Just keep the feeds going.', 'bottle'),
      help({ ped: ['a fever that lasts more than 3 days', 'fewer wet diapers', 'refusing feeds'], fever: 1, em: 'A seizure, or {s’s} hard to wake.' })],
    strawberry: () => [hero('Strawberry mark', 'A red bump that’s growing?', 'It’s the most common birthmark in babies, and it’s usually harmless.', pic('care/rash-strawberry', 'A raised red birthmark on a baby')),
      sec('Will it keep getting bigger?', 'For a while. They follow a pattern.', zones([['It grows', 'Raised and red'], ['Then it fades', 'On its own']])),
      corner('Where do they show up?', 'Most often the face, scalp, chest or back. You may hear it called a hemangioma.', 'magnify'),
      corner('Do I need to do anything?', 'Not at home. Show it to {p} pediatrician at the next checkup.', 'steth'),
      help({ ped: ['it’s near {p} eye, nose, mouth or diaper area', 'it’s bleeding', 'it’s growing very fast'] })]
  };

  /* ---------- Two index pages and the rash finder ---------- */
  const ptiles = (l, extra = '') => `<div class="cktiles"${extra}>${l.map(([src, t, r, x]) => `<button ${x || ''} onclick="${D(r)}"><img src="assets/${src}.jpg?v=1" alt="" loading="lazy"><b>${F(t)}</b></button>`).join('')}</div>`;
  const T = { sponge: ['care/tile-sponge', 'Sponge bath', 'p:sponge'], tub: ['care/tile-tub', 'First tub bath', 'p:tub'], bed: ['care/tile-bathbed', 'Bedtime bath', 't:bath:2'], big: ['care/tile-bigtub', 'The big tub', 'p:bigtub'], cord: ['care/tile-cord', 'Cord stump', 'cord'], nails: ['care/tile-nails', 'Tiny nails', 't:nails:0'],
    dress: ['care/tile-dress', 'What to wear', 't:clothes:0'], paci: ['care/tile-paci', 'Pacifiers', 'p:pacifier'], shade: ['care/tile-hat', 'Sun and shade', 't:sun:0'], block: ['care/tile-hat', 'Sunscreen', 't:sun:3'], gums: ['care/tile-cloth', 'Wiping gums', 'h:gums:0'], teeth: ['care/tile-teether', 'Sore gums', 'p:teething'], brush: ['care/tile-brush', 'First teeth', 'p:brush'], feet: ['care/tile-shoes', 'Shoes or not?', 'p:feet'] };
  const dp = v => ['care/tile-diaper', v < 2 ? 'Diapers' : 'Wriggly diapers', 'h:diapers:' + Math.min(v, 2)], sk = v => ['care/tile-cream', 'Skin care', 'h:skin:' + Math.min(v, 2)];
  const how = v => page('how',
    top('Show me how', 'You’ve got this.', 'Each one takes a few minutes, and gets easier every time.', 'hands'),
    sec('What are you doing today?', '', ptiles([[T.sponge, dp(0), T.cord, T.nails, T.dress, T.paci, T.shade, T.gums], [T.tub, dp(1), sk(1), T.nails, T.gums, T.shade, T.paci, T.dress], [dp(2), T.teeth, T.bed, sk(2), T.nails, T.shade, T.dress, T.gums], [T.brush, T.big, T.feet, T.nails, T.block, sk(3), dp(3), ['feeding/meals', 'After meals', 'h:skin:3']]][v])));
  const R3 = [[['care/rash-newborn', 'Newborn marks', 'rash:newborn'], ['care/rash-peeling', 'Peeling skin', 'rash:peeling']], [['care/rash-acne', 'Baby acne', 'rash:acne'], ['care/rash-cradle', 'Cradle cap', 'rash:cradle']], [['care/rash-drool', 'Drool rash', 'rash:drool'], ['care/rash-eczema', 'Eczema', 'rash:eczema']], [['care/rash-heat', 'Heat rash', 'rash:heat'], ['care/rash-eczema', 'Eczema', 'rash:eczema']]];
  const look = v => { const L = (k, t, d, r) => [k, t, d, D(r)], n = v;
    const X = { cord: L('blood', 'Crust or blood on the cord', 'A little is part of healing.', 'cord'), yellow: L('eye', 'Yellow skin', 'It’s called jaundice.', 'look:0:yellow'), br: L('lungs', 'Pauses in {p} breathing', 'Then a few quick breaths.', `look:${n}:breathing`), q: L('sniff', 'Hiccups, sneezes, jolts', 'All part of the first months.', 'look:0:quirks'), sw: L('spots', 'Swollen chest or genitals', 'From pregnancy hormones.', 'look:0:swelling'), ey: L('drop', 'Sticky or watery eyes', 'Often a blocked tear duct.', `look:${n}:eyes`), no: L('face', 'A stuffy, noisy nose', 'And lots of sneezing.', `look:${n}:nose`), he: L('ear', 'Not reacting to sounds', 'How {s} {hear|hears}, and when to ask.', `look:${n}:hearing`), hd: L('head', 'A flat spot or bald patch', 'From lying on {p} back.', `look:${n}:head`), be: L('tummy', 'A bulging belly button', 'It’s often a small hernia.', 'look:1:belly'), cr: L('pupil', 'Eyes that cross or wander', v < 2 ? 'Common before 4 months.' : 'Worth a check after 4 months.', `look:${n}:crossing`), te: L('ring', 'Drool and sore gums', 'It could be a tooth.', 'p:teething') };
    return page('look', top('Is that normal?', 'Odd? Yes. Normal? Usually.', 'Find what you’re seeing, and what to do about it.', 'magnify'),
      sec('Is it on {p} skin?', '', ptiles(R3[v]), [['See every rash', D(`look:${v}:rash`)]]),
      sec('Or something else?', '', rows([L('diaper', '{P} poop color', 'Which colors need a call.', `look:${v}:poop`), ...[[X.cord, X.yellow, X.br, X.q, X.sw, X.ey, X.no, X.he], [X.hd, X.be, X.ey, X.cr, X.br, X.no, X.he], [X.te, X.hd, X.cr, X.no, X.he], [X.te, X.no, X.he]][v]]))); };
  const N = { diaper: ['care/tile-diaper', 'Diaper rash'], drool: ['care/rash-drool', 'Drool rash'], eczema: ['care/rash-eczema', 'Eczema'], heat: ['care/rash-heat', 'Heat rash'], acne: ['care/rash-acne', 'Baby acne'], cradle: ['care/rash-cradle', 'Cradle cap'], newborn: ['care/rash-newborn', 'Newborn marks'], peeling: ['care/rash-peeling', 'Peeling skin'], strawberry: ['care/rash-strawberry', 'Strawberry mark'], hives: ['care/rash-hives', 'Hives'], roseola: ['care/rash-roseola', 'Roseola'], hfm: ['care/rash-hfm', 'Hand, foot and mouth'] };
  const ORDER = [['diaper', 'newborn', 'acne', 'peeling', 'cradle', 'heat'], ['diaper', 'acne', 'cradle', 'eczema', 'drool', 'heat'], ['drool', 'diaper', 'eczema', 'heat', 'cradle', 'hives'], ['diaper', 'drool', 'eczema', 'hives', 'roseola', 'hfm']];
  const AT = { face: ['acne', 'drool', 'eczema', 'hives', 'newborn', 'strawberry'], body: ['heat', 'eczema', 'roseola', 'hives', 'newborn', 'strawberry'], diaper: ['diaper', 'yeast'], scalp: ['cradle', 'strawberry'], hands: ['hfm', 'peeling'] };
  N.yeast = ['care/tile-cream', 'Yeast rash'];
  const finder = v => { const sets = Object.assign({ now: ORDER[v] }, AT), ids = [...new Set([...ORDER[v], ...Object.keys(N)])];
    return page('finder', top('Rashes', 'What’s this rash?', 'Most clear up on their own. Find the closest match.', 'rash'),
      sec('Where are they?', '', `<div class="ckchips" role="tablist">${[['now', 'Most common'], ['face', 'Face'], ['body', 'Body'], ['diaper', 'Diaper area'], ['scalp', 'Scalp'], ['hands', 'Hands and feet']].map(([k, t], i) => `<button role="tab" aria-selected="${!i}" class="${i ? '' : 'active'}" onclick="ckWhere(this,'${k}')">${t}</button>`).join('')}</div>`
        + ptiles(ids.map(id => [...N[id], 'rash:' + id, `data-in="${Object.keys(sets).filter(k => sets[k].includes(id)).join(' ')}"${sets.now.includes(id) ? '' : ' hidden'}`]))),
      sec('Worried? Try the glass test.', 'Press the side of a clear glass firmly on the spots.', shots([['care/glass-fade', 'They fade', 'Usually fine, if {s} {seem|seems} well', 'Spots fading under a glass'], ['care/glass-nofade', 'They stay', 'Call 911 or go to the ER', 'Spots still showing under a glass']]) + after('On darker skin, check {p} palms and soles, too.')),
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
