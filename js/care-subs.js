/* Ahead · Everyday care's subpages in the shared card kit and voice (Dec 22, Yarden: "redesign all the everyday care subpages like you did for health").
   How-tos, "Is that normal?" pages, rashes and the two index pages. Each page follows the parent's next question, card by card.
   Cards come from js/health-sick-pages.js (HSK_KIT); css/care-subs.css turns them Everyday care blue. A photo stays only if it shows something words can't.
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

  A.book = g('<path fill="#fff" d="M48 22c-10-7-22-8-36-6v48c14-2 26-1 36 6 10-7 22-8 36-6V16c-14-2-26-1-36 6Z"/><path d="M48 22v48"/><path d="M22 30q8-1 16 3M22 42q8-1 16 3M58 33q8-4 16-3M58 45q8-4 16-3" stroke="#6fb3c1"/>');
  // An icon drawn at top-card size, on the same soft glow as the care drawings.
  const glow = k => `<svg class="cv-art" viewBox="16 18 168 168" aria-hidden="true"><defs><filter id="ckg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs><g filter="url(#ckg)" opacity=".95"><circle cx="96" cy="110" r="60" fill="#9fd4df"/><circle cx="128" cy="84" r="40" fill="#bfe3ea"/><circle cx="72" cy="134" r="36" fill="#86c7d5"/></g><g transform="translate(100 104) scale(1.45) translate(-48 -42)"><g fill="none" stroke="#17697a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${A[k].replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g, '')}</g></g><g stroke="#17697a" stroke-width="2.6" stroke-linecap="round"><path d="M36 54v12M30 60h12"/><path d="M168 132v10M163 137h10"/><path d="M156 36v8M152 40h8"/></g></svg>`;
  const GLOW = ['paci', 'sniff', 'heart', 'eye', 'ear'];

  /* ---------- Cards ---------- */
  const blue = s => s.replace(/#205b42/g, '#17697a').replace(/#e3f0e6/g, '#d9edf1').replace(/#c7e5d2/g, '#bfe3ea').replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2').replace(/wide-brim/g, 'wide\u2011brim');
  const page = (key, ...html) => `<div class="quiet-category hub-page hub-detail eyebrow-raw" data-overview="Daily rhythm" data-ss="1" data-ck="${key}" style="${typeof yearTheme === 'function' ? yearTheme('Daily rhythm') : ''}">${typeof detailPageTop === 'function' ? detailPageTop('Daily rhythm') : ''}<div class="hc hsk ckc">${blue(html.filter(Boolean).join(''))}</div></div>`;
  const top = (eb, h, lead, k) => `<section class="hero harto"><div class="herocopy">${lab(eb)}<h1>${F(h)}</h1><p>${F(lead)}</p></div><div class="ckart">${GLOW.includes(k) ? glow(k) : CARE_DRAW(k)}</div></section>`;
/* Each how-to uses the layout that shows its information best (Yarden, Dec 22: pages don't all have to look the same).
     flow: ordered moves you do with your hands. A step gets a photo or drawing only if you'd need to see it.
     order: which part comes first. eve: an evening in sequence. tag: one photo with labels, when it's really one move or one setup. */
  const flow = (h, p, l, end) => sec(h, p, `<ol class="ckflow">${l.map(([src, b, d, big, alt], i) => /^</.test(src) || !src ? `<li class="txt"><i>${i + 1}</i><div><b>${F(b)}</b><small>${F(d)}</small></div>${src}</li>` : `<li${big ? ' class="big"' : ''}><figure><img src="assets/${src}.jpg?v=3" alt="${F(alt || '')}" loading="lazy"><i>${i + 1}</i></figure><div><b>${F(b)}</b><small>${F(d)}</small></div></li>`).join('')}</ol>${end ? after(end) : ''}`);
  const order = l => `<ol class="ckorder">${l.map(([k, t], i) => `<li><span class="hic c${i % 3}">${A[k]}</span><b>${F(t)}</b></li>`).join('')}</ol>`;
  const eve = l => `<ol class="ckeve">${l.map(([k, b, d], i) => `<li><span class="hic c${i % 3}">${A[k]}</span><div><b>${F(b)}</b><small>${F(d)}</small></div></li>`).join('')}</ol>`;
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
  const dark = t => gtk('On darker skin, look a little closer.', t, 'eye');

  /* ---------- How-tos ---------- */
  /* Voice (Yarden, Dec 22): a friend walking you through it, not an FAQ. Most headings say what to do or what's true; a question only where a
     parent would really ask it, never several in a row. Every heading still names its subject, so it makes sense on its own.
     Photos (same day): only when they show something words can't: a hand position, where to look, what to recognize, or a side-by-side. */
  const anat = () => window.CARE_ANATOMY ? CARE_ANATOMY() : '';
  const GIRLBLOOD = () => corner('A spot of blood can be normal.', 'Girls can have a little blood or white discharge at first, from pregnancy hormones.', 'blood');
  const watch = (id, src, t) => sec('Want to see it done?', '', video(id, src, t, 'Nemours KidsHealth'));
  // Diaper ruffles, out and tucked in: too small and fiddly for a photo, so it's drawn up close on one leg.
  const ruffles = () => { const box = (r, t, d) => `<div class="t ckdp"><svg viewBox="0 0 150 96" aria-hidden="true"><path d="M56 14c34 2 62 8 94 14v40c-32 4-60 8-94 8Z" fill="#e8b795"/><path d="M0 4h46c14 2 20 12 20 26 0 18 2 30-6 48-3 8-9 12-18 12H0Z" fill="#fff" stroke="#17697a" stroke-width="2.6"/>${r}</svg><b>${F(t)}</b><small>${F(d)}</small></div>`;
    return `<div class="hshots n2 ckruf">${box('<path d="M62 13c11-3 15 4 10 9 10 0 12 8 5 11 9 2 10 10 3 13 8 3 8 11 0 13 6 4 4 11-4 12 3 6-3 11-12 9 5-15 3-29 3-44 0-9-1-16-5-23Z" fill="#9fd4df" stroke="#17697a" stroke-width="2.2" stroke-linejoin="round"/>', 'Ruffles out', 'They hug {p} leg.')}${box('<path d="M50 14c-9 0-11 6-6 10-9 1-10 8-3 11-8 2-8 9-1 12-7 3-7 10 1 12-6 4-3 10 5 11" fill="none" stroke="#17697a" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/><path d="M76 72c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15ZM96 74c3 5 5 8 5 11a5 5 0 0 1-10 0c0-3 2-6 5-11Z" fill="#e3b23c" transform="translate(0 -3)"/>', 'Tucked in', 'Pee can leak out.')}</div>`; };
  const diaper = v => page('diaper',
    top('Diapers', 'Soon, you’ll do this half asleep.', 'For now, set everything out before you lay {o} down.', 'diaper'),
    sec('First, grab everything.', 'One hand always stays on {o}, so keep these within reach.', trio([['diaper', 'Clean diaper', 'Already open'], ['wipes', 'Wipes', 'Fragrance-free'], ['pad', 'Changing pad', 'Or a towel']])),
    flow('Now, swap the diapers.', '', [[S('dn-under'), 'Slide the clean one underneath.', 'Roll {o} gently to one side and tuck it beneath the dirty diaper.', 1, 'A baby rolled to one side while a clean diaper goes underneath'],
      ['', 'Open the dirty one and wipe.', 'Lots of poop? Swipe most of it off with the front of the dirty diaper. Then wipe front to back.'],
      [S('dn-fasten'), 'Pull the dirty one out, then fasten.', v ? 'Leave room for two fingers at {p} waist.' : 'Fold the clean one below the cord stump. Leave room for two fingers.', 0, 'Two hands fastening the tabs of a diaper'],
      [ruffles(), 'Last, pull the ruffles out.', 'Run a finger around each leg, so nothing’s tucked in.']]),
    headsup('Need to grab something?', 'Take {o} with you. {S} can roll off a table or bed in a second.', 'wipes'),
    anat() === 'girl' ? (v ? '' : GIRLBLOOD())
      : corner(anat() === 'boy' ? 'Go gently around {p} penis.' : 'Cleaning is different for girls and boys.', anat() === 'boy' ? 'What to do depends on whether {s’s} circumcised.' : 'Wipe girls front to back. For boys, it depends on circumcision.', 'cloth', [['Cleaning and circumcision care', D('p:downthere')]]),
    corner('Is {p} bottom red?', 'It could be diaper rash or yeast. Each one needs a different cream.', 'spots', [['See which one it is', D('rash:diaper')]]));
  const downthere = () => { const a = anat(), girl = a !== 'boy', boy = a !== 'girl', c = (window.answers || {}).circumcised, both = girl && boy;
    return page('downthere',
      top('Diapers', a === 'boy' ? 'How to clean a baby’s penis.' : 'How to clean {o} down there.', a === 'boy' ? 'What to do depends on whether {s’s} circumcised.' : a === 'girl' ? 'Wipe front to back. It keeps poop away from where {s} {pee|pees}.' : 'It’s a little different for girls and boys.', 'diaper'),
      both ? corner('For a girl', 'Wipe front to back. It keeps poop away from where she pees.', 'cloth') : '',
      girl ? GIRLBLOOD() : '',
      boy && c !== 'Yes' ? corner(both ? 'For a boy who isn’t circumcised' : 'If {s’s} not circumcised', 'Wash only the outside. Never pull back the foreskin. It loosens by itself, over years.', 'cloth') : '',
      boy && c !== 'No' ? sec(both ? 'For a boy who was just circumcised' : 'If {s} {were|was} just circumcised', 'It heals in 7–10 days. A red tip and a soft yellow film are normal until then.', rows([['cream', 'Put petroleum jelly on the tip.', 'Do it at every change, so the diaper doesn’t stick.'], ['drop', 'Clean it with warm water.', 'It’s gentler than wipes while it heals.']])) : '',
      help({ ped: a === 'girl' ? ['bleeding that lasts more than 3–4 days', 'bleeding that starts after the first week'] : both ? ['a girl’s bleeding that lasts more than 3–4 days or starts after the first week', 'a plastic circumcision ring still on after 10 days'] : ['a plastic circumcision ring still on after 10 days'],
        now: boy ? ['a blood spot bigger than a quarter', 'pus or swelling', 'no pee within 8 hours of being circumcised'] : [], fever: boy })); };
  const wriggler = () => page('wriggler',
    top('Diapers', 'When {s} won’t hold still.', 'Open the clean diaper and wipes first, so you never have to let go of {o}.', 'diaper'),
    sec('Keep {p} hands busy.', 'Give {o} something to hold, and keep one hand on {p} tummy.', tag('care/show-wriggle', 'A baby holding a toy during a diaper change, with a parent’s hand on {p} tummy', [['A toy to hold', 38, 60, 'b'], ['Your hand on {p} tummy', 62, 56, 't']])),
    corner('Still rolling over? Try the floor.', 'Put a mat down and change {o} there. There’s nowhere to fall.', 'mat'),
    headsup('Never leave {o} on a changing table.', '{S} can roll off in a second. Need something? Take {o} with you.', 'bolt'),
    media('Soon, you can change {o} standing.', S('wg-5'), 'A parent changing a baby who’s standing at a sofa', 'Once {s} {stand|stands} steadily.', 'Often around 9–12 months. Let {o} hold the sofa while you fasten.'),
    corner('Leaks can mean {p} diaper’s too small.', 'So can red marks on {p} legs. Go up a size, and check that the ruffles are out.', 'diaper'));
  const cord = () => page('cord',
    top('Cord stump', 'It falls off by itself.', 'The leftover bit of {p} umbilical cord dries up and drops off in 1–3 weeks.', 'cord'),
    sec('Keep the stump dry.', 'Fold {p} diaper below it, so air gets in and pee stays off.', tag(S('cd-1'), 'A diaper folded down below a cord stump', [['The stump', 49, 39, 't'], ['Diaper folded below', 47, 68, 'b']])),
    sec('Two things to skip.', '', rows([['drop', 'Don’t use alcohol on the stump.', 'If it gets dirty, wipe it with plain water and pat it dry.'], ['hand', 'Don’t pull the stump off.', 'Even if it’s hanging by a thread, let it fall.']])),
    corner('A spot of blood is normal.', 'You may see a little blood or crust as the stump comes off.', 'blood'),
    corner('When can {s} have a real bath?', 'After the stump falls off. Until then, wash {o} with a damp cloth.', 'tub', [['How to give a sponge bath', D('p:sponge')]]),
    help({ ped: ['bleeding that won’t stop', 'a stump still on after 3 weeks'], now: ['smelly or yellow ooze', 'red or hard skin around the stump', 'crying when you touch it'], fever: 1 }));
  const sponge = () => page('sponge',
    top('Sponge bath', 'A bath without the tub.', 'The cord stump needs to stay dry. Until it falls off, use a damp cloth.', 'sponge'),
    sec('First, grab everything.', 'Pick a warm room, and put these within reach.', need([['towel', 'A towel'], ['cloth', 'A washcloth'], ['bowl', 'Warm water'], ['soap', 'Mild soap']]) + after('Test the water on your wrist. It should feel warm, not hot.')),
    sec('Keep {o} wrapped up.', 'Babies get cold fast, so only uncover the part you’re washing.', tag(S('sp-3b'), 'A dad washing one arm while the baby stays wrapped in a towel')),
    sec('One little bit at a time.', 'Wash a part, pat the creases dry, cover it up, then move to the next.', order([['face', 'Eyes, face'], ['arms', 'Body'], ['head', 'Hair'], ['diaper', 'Diaper area']]) + after('Use plain water on {p} face, and a clean corner of the cloth for each eye.')),
    watch('uYQ_KNlcQwE', 'care/show-sponge', 'How to give your newborn a sponge bath'),
    headsup('Need to grab something?', 'Take {o} with you. Never leave {o} alone on a table or bed.', 'towel'),
    corner('Did the cord stump get wet?', 'Just pat it dry. You don’t need alcohol or wipes.', 'drop'),
    anat() === 'girl' ? '' : corner('Just circumcised? Hold off on the tub.', 'Stick with sponge baths until {p} skin heals, too.', 'clock'));
  const tub = () => page('tub',
    top('Tub bath', 'Time for {p} first tub bath?', 'Yes, once the cord stump has fallen off and the skin has healed.', 'tub'),
    sec('First, grab everything.', 'Put these beside the tub, so one hand can stay on {o}.', need([['tub', 'A baby tub'], ['towel', 'A towel'], ['cloth', 'A washcloth'], ['soap', 'Mild soap']])),
    corner('Add about 2 inches of water.', 'Test it on your wrist. It should feel warm, not hot.', 'drop'),
    headsup('Keep a hand on {o} the whole time.', 'Need to grab something? Lift {o} out and take {o} with you.', 'hand'),
    sec('Ease {o} in, feet first.', 'Rest {p} head on your arm, so {p} face stays well above the water.', tag(S('tb-hold'), 'A baby’s head and neck resting on a parent’s arm in the tub', [['Your arm under {p} neck', 34, 42, 't']])),
    sec('Save {p} hair for last.', 'A wet head makes {o} cold, so start with {p} face.', order([['face', 'Eyes, face'], ['arms', 'Body'], ['head', 'Hair'], ['towel', 'Dry off']]) + after('Rinse {p} hair with a cupped hand. Then pat inside {p} creases, where water hides.')),
    watch('VsUla1M7eHQ', S('tb-2'), 'Giving a tub bath'),
    corner('Turn your water heater down.', 'Tap water can burn {o} in seconds. Set the heater to 120°F or lower.', 'thermo'),
    corner('Two or three baths a week is plenty.', 'More can dry {p} skin.', 'cal'));
  const bedbath = () => page('bedbath',
    top('Bedtime bath', 'Turn bath time into bedtime.', 'Doing the same calm things in the same order helps {o} wind down.', 'tub'),
    sec('Here’s how the evening can go.', '', eve([['tub', 'A short, warm bath', 'Skip it some nights. Two or three a week is enough.'], [milk() === 'nurse' ? 'drop' : 'bottle', 'A quiet feed', 'Keep the lights low and your voice soft.'],
      ['book', 'A book or a song', 'Use the same one most nights, so {s} {know|knows} sleep is next.'], ['crib', 'Into the crib', 'Lay {o} on {p} back, sleepy but awake, with nothing else in the crib.']])),
    headsup('Never leave {o} alone in water.', 'Keep a hand on {o} for the whole bath, even a quick one.', 'tub'));
  const bigtub = () => page('bigtub',
    top('Big tub', 'Is {s} ready for the big tub?', 'Yes, once {s} {sit|sits} steadily without your help.', 'bigtub'),
    sec('First, grab everything.', 'It’s the usual things, plus a non-slip mat.', need([['mat', 'A non-slip mat'], ['towel', 'A towel'], ['cloth', 'A washcloth'], ['duck', 'Bath toys']])),
    sec('Set up the tub before {s} {get|gets} in.', 'Stick the mat down, add a few inches of water, and test it on your wrist.', tag('care/show-bigtub', 'A hand on a non-slip mat under a few inches of water', [['A few inches of water', 40, 58, 't'], ['Non-slip mat', 60, 78, 'b']])),
    headsup('Stay within reach the whole time.', 'Babies can slip under without a sound. Need something? Take {o} with you.', 'hand'),
    corner('Face {o} away from the faucet.', 'That way, {s} can’t turn on the hot water. Keep a hand on {p} back.', 'thermo'),
    corner('If {s} {try|tries} to stand, sit {o} back down.', 'Wet tubs are slippery, even with a mat.', 'foot'),
    corner('Should I buy a bath seat?', 'No. Bath seats can tip over, and babies can slip out.', 'seat'));
  const skin = v => page('skin',
    top('Skin care', 'Less is more for {p} skin.', 'Too many baths or products can dry {p} skin out.', 'cream'),
    sec('{P} skin only needs three things.', '', trio([['tub', 'Short baths', 'In plain, warm water'], ['towel', 'Gentle drying', 'Pat, don’t rub'], ['cream', 'Thick cream', 'On dry patches']]) + after('Choose a fragrance-free cream. Scents can irritate {p} skin.')),
    sec('You might see these right now.', '', rows(v ? [['snow', 'Dry patches', 'They show up after baths or in cold weather.', D('rash:eczema')], ['drop', 'A red chin', 'It’s usually from drool.', D('rash:drool')]]
      : [['foot', 'Peeling skin', 'Mostly on {p} hands and feet.', D('rash:peeling')], ['spots', 'Spots and marks', 'Most fade on their own.', D('rash:newborn')]])),
    help({ ped: ['a rash that cracks, oozes or spreads'], fever: 1 }));
  const ALLERGY = '{S} {have|has} trouble breathing or swallowing, a hoarse voice, swollen lips or tongue, or hives with vomiting, or {s’s} floppy.';
  const meals = () => page('meals',
    top('After meals', 'Dinner’s done. {S’s} wearing it.', 'Warm water and a soft cloth are enough. Soap can dry {p} skin.', 'bib'),
    sec('Get the spots where food hides.', 'Left there, it can make {p} skin sore.', trio([['face2', '{P} chin', 'And both cheeks'], ['shirt', '{P} neck', 'Down in the folds'], ['hand', '{P} hands', 'Between fingers']])),
    sec('Is that red skin an allergy?', 'Look at the shape of it, and how {s’s} acting.', pair(['Likely irritation', 'Flat, and only where food touched. It fades after you wipe.'], ['Maybe an allergy', 'Raised welts, swelling or vomiting, often within 2 hours.']), [['What hives look like', D('rash:hives')]]),
    help({ ped: ['redness that comes back with the same food', 'a rash that cracks, oozes or spreads'], now: ['raised welts after eating'], fever: 1, em: ALLERGY }),
    corner('Give {p} chin a little shield.', 'Smooth on petroleum jelly before tomato, citrus or berries. They can irritate skin.', 'cream'));
  const clothes = () => page('clothes',
    top('Clothes', 'What should {s} wear today?', 'Start with what you’re wearing, then add one more layer.', 'onesie'),
    sec('One more layer looks like this.', '', `<div class="ckadd"><div><span class="hic c0">${A.shirt}</span><b>You</b><small>A T-shirt</small></div><i>→</i><div><span class="ckadd2"><span class="hic c0">${A.shirt}</span><em>+</em><span class="hic c1">${A.layer}</span></span><b>${F('Maya')}</b><small>A T-shirt and a light layer</small></div></div>` + after('Pick snaps, zips or buttons. Ties near {p} neck can catch and pull tight.')),
    flow('Now, get {o} dressed.', '', [[S('cl-neck'), 'Stretch the neck hole wide.', 'Then ease it over {p} head, so it doesn’t drag on {p} face.', 0, 'Two hands stretching a neckline over a baby’s head'],
      [S('cl-sleeve'), 'Reach in for {p} hand.', 'Put your fingers through the cuff and guide {p} hand out.', 0, 'A parent’s fingers guiding a baby’s hand out of a sleeve'],
      ['', 'Snap from the feet up.', 'The snaps line up better, so you don’t end up with one left over.']]),
    sec('Check {p} neck, not {p} hands.', 'Cold hands are normal. The back of {p} neck shows if {s’s} too hot or cold.', tag(S('step-neck'), 'A hand feeling the back of a baby’s neck', [['Feel here', 43, 65, 'l']]) + both([['{P} neck is sweaty', 'Take a layer off.'], ['{P} neck is cool', 'Add a layer.']])),
    // One job: today's outfit. Sleepwear and coats have their own pages (Yarden, Dec 22), so they're one tap away, not repeated here.
    sec('Dressing {o} for something else?', '', rows([['moon', 'For sleep', 'What to wear in a cool, mild or warm room.', `openPage('chg:Sleep:safe');setTimeout(()=>{const c=document.querySelector('[data-sw=warm]');c&&c.scrollIntoView({block:'center'})},150)`],
      ['snow', 'For a cold day out', 'Including why puffy coats come off in the car.', `openPage('chg:Out and about:d:cold')`]])));
  const nails = () => page('nails',
    top('Nails', '{P} nails are tiny, but sharp.', '{S} can scratch {p} own face, so check them once or twice a week.', 'clippers'),
    corner('Wait until {s’s} sleepy.', '{P} hands stay still after a feed. Use baby clippers or a file, in good light.', 'moon'),
    sec('Press the skin back, then clip.', 'Push {p} fingertip away from the nail, and clip only the white part.', tag(S('show-nails'), 'Clippers at the white tip of a baby’s nail, with the fingertip pressed back', [['Press the skin back', 42, 62, 'b'], ['Clip the white part', 51, 55, 't']]) + after('Follow the curve on {p} fingernails. Cut toenails straight across.')),
    corner('File down any sharp corners.', 'Nervous about clippers? You can skip them and only use a file.', 'hand'),
    headsup('Don’t bite {p} nails.', 'Germs from your mouth can infect the skin around them.', 'lips2'),
    corner('What if I nick {p} finger?', 'It happens a lot. Press a clean cloth on it, but skip the bandage. {S} could choke on it.', 'heart'),
    gtk('Trimming is easier with two.', 'One of you holds {p} hand still, and the other trims.', 'arms'));
  const gums = () => page('gums',
    top('Teeth', 'No teeth yet? Wipe {p} gums.', 'It keeps {p} mouth clean, and gets {o} used to brushing.', 'gums'),
    sec('All you need is a wet cloth.', 'Wrap it around your finger, and gently rub the top and bottom gums.', tag('care/show-gums', 'A parent wiping a baby’s gums with a cloth on one finger', [['Wet cloth', 54, 61, 'l']]) + after('Do it morning and night. You don’t need toothpaste yet.')),
    corner('See a white patch in {p} mouth?', 'If it won’t wipe off, it may be thrush, a yeast infection. Call {p} pediatrician.', 'face'),
    corner('The first tooth comes around 6 months.', 'Once you see it, switch from the cloth to a toothbrush.', 'tooth', [['How to brush {p} first tooth', D('p:brush')]]));
  const teething = () => page('teething',
    top('Teething', 'Is a tooth on the way?', 'Each new tooth can make {p} gums sore for a few days.', 'teether'),
    sec('You may see more of this than usual.', '', trio([['drop', 'Drool', 'Lots of it'], ['ring', 'Chewing', 'On everything'], ['bottle', 'Fussy feeds', 'Shorter, too']])),
    sec('Help {p} gums feel better.', '', rows([['hand', 'Rub {p} gums.', 'Use a clean finger and press gently.'], ['ice', 'Chill a teething ring.', 'Use the fridge, not the freezer. Frozen rings can hurt {p} gums.']])),
    headsup('Skip gels and necklaces.', 'Numbing gels can harm babies. Teething necklaces can choke them.', 'string'),
    corner('Can teething cause a fever?', 'No. It makes gums sore, not feverish. If {s’s} hot, something else is going on.', 'thermo', [['Is it a fever?', H('sick-fever')]]),
    corner('Start brushing with the very first tooth.', 'Even one tooth can get a cavity.', 'tooth', [['How to brush {p} first tooth', D('p:brush')]]),
    help({ ped: ['diarrhea', 'very fussy or not feeding'], fever: 1 }));
  const brush = () => page('brush',
    top('Teeth', 'One tooth? Time to brush.', 'Cavities can start with the very first tooth.', 'brush'),
    sec('Use toothpaste the size of a rice grain.', 'Pick one with fluoride. That little bit is safe to swallow.', tag(S('show-paste'), 'A tiny smear of toothpaste beside a grain of rice', [['Toothpaste', 47, 35, 't'], ['A grain of rice', 67, 62, 'b']])),
    sec('Brush twice a day.', '', rows([['brush', 'Brush the front and back.', 'Use a soft baby toothbrush.'], ['cloth', 'Wipe {p} mouth after.', '{S} {don’t|doesn’t} need to rinse.'], ['moon', 'Make it the last thing at night.', 'After the bedtime feed, so milk doesn’t sit on {p} teeth.']])),
    headsup('Don’t leave a bottle in {p} crib.', 'Milk that sits on {p} teeth overnight causes cavities.', 'bottle'),
    corner('When does {s} see a dentist?', 'After {p} first tooth comes in, and by {p} first birthday.', 'cal'));
  const sunHelp = () => help({ ped: ['any sunburn before age 1'], em: '{S’s} hot, floppy or hard to wake. While you wait, move {o} to shade and cool {p} skin with water.' });
  const shade = () => page('shade',
    top('Sun', 'Stick to the shade.', '{P} skin burns fast, so keep {o} out of direct sun until 6 months.', 'sun'),
    sec('Go out early or late.', 'The sun is weaker then, but {s} still {need|needs} shade.', bar([[0, 'Better', 'Before 10 am'], [2, 'Strongest', '10 am to 4 pm'], [0, 'Better', 'After 4 pm']])),
    corner('Cover {o} in something light.', 'Long, loose sleeves and a wide-brim hat keep the sun off without making {o} hot.', 'shirt'),
    sec('Use the canopy, not a blanket.', 'A blanket over the stroller traps heat, even on a mild day.', shots([['outings/shade-before', 'Blanket', 'Hot air can’t get out', 'A stroller covered with a blanket'], ['outings/shade-after', 'Canopy', 'Lets air through', 'A stroller with its canopy up']])),
    corner('What if there’s no shade?', 'You can put a little sunscreen on small spots, like {p} face and hands.', 'block'),
    sunHelp());
  const sunscreen = () => page('sunscreen',
    top('Sun', '{S} can wear sunscreen now.', 'From 6 months, use it on skin that {p} clothes and hat don’t cover.', 'sunscreen'),
    corner('Look for SPF 30 or higher.', 'It should say “broad-spectrum,” too. Ones with zinc oxide are gentlest.', 'block'),
    sec('Put sunscreen on before you go.', 'It needs time to work, and it wears off while you’re out.', bar([[1, 'Before', '15 to 30 minutes ahead'], [0, 'Outside', 'Again every 2 hours'], [0, 'After', 'Water or lots of sweat']])),
    sec('Don’t miss these spots.', 'Cover all {p} bare skin. These are easy to forget.', trio([['ear', '{P} ears', 'Especially the tops'], ['shirt', '{P} neck', 'The back of it'], ['foot', '{P} feet', 'The tops']])),
    corner('Shade still comes first.', 'Sunscreen is the backup. Keep using shade and a wide-brim hat.', 'sun'),
    sunHelp());
  const pacifier = () => page('pacifier',
    top('Pacifier', 'Is a pacifier okay?', 'Yes. Using one for sleep lowers the risk of SIDS.', 'paci'),
    corner('When can {s} start using a pacifier?', /nurse|both/.test(milk()) ? 'Once nursing is going well. Offer it after a feed, never instead of one.' : 'Any time. Offer it after a feed, never instead of one.', 'cal'),
    corner('If the pacifier falls out, let it be.', 'Don’t put it back once {s’s} asleep. If {s} {don’t|doesn’t} want one at all, that’s fine, too.', 'moon'),
    sec('Check the pacifier is safe.', '', rows([['paci', 'It’s all one piece.', 'With a wide shield {s} can’t swallow. Never use a bottle nipple.'], ['magnify', 'It has no tears or loose parts.', 'Replace it as soon as you see one.'], ['string', 'It has no string or clip.', 'Never put it around {p} neck or tie it to the crib.'], ['honey', 'It isn’t dipped in anything.', 'Especially honey, which isn’t safe before age 1.']])),
    corner('Keep the pacifier clean.', 'Sterilize it often until {s’s} 6 months old.', 'mist'));
  const feet = () => page('feet',
    top('Shoes', 'Does {s} need shoes yet?', 'Not indoors. Bare feet let {o} feel the floor, and that helps {o} balance.', 'foot'),
    corner('Slippery floor? Try non-slip socks.', 'Otherwise, barefoot is best inside.', 'floor'),
    sec('Save shoes for walking outside.', 'When it’s time, look for these two things.', shots([['care/feet-shoes', 'Soft soles', 'They bend with {p} foot', 'A toddler walking outdoors in soft shoes'], ['care/feet-fit', 'Room to grow', 'A finger’s width at the toe', 'A hand pressing the toe of a shoe']]) + after('Check that shoes still fit every month or two, while {s’s} standing.')),
    headsup('Skip walkers with wheels.', 'They lead to falls, and they don’t help {o} learn to walk.', 'bolt'));
  const after1 = () => page('after1',
    top('After age 1', 'Look how far you’ve both come.', 'Most of {p} care stays the same. {P} teeth need a little more.', 'tooth'),
    sec('Three things for {p} teeth.', '', rows([['brush', 'Brush them twice a day.', 'Use a dab of fluoride toothpaste the size of a grain of rice.'], ['cal', 'Book a dentist visit.', 'If {s} {haven’t|hasn’t} been yet, now’s the time.'], ['tooth', 'Expect big back teeth.', 'They often come in by 18 months.']])),
    corner('Give {o} a toothbrush, too.', 'Most toddlers fight brushing. Let {o} try first, then you finish.', 'hand'),
    corner('About 3 baths a week is still plenty.', 'More can dry {p} skin.', 'tub'));

  /* ---------- Is that normal? ---------- */
  const yellow = () => page('yellow',
    hero('Yellow skin', 'Does {p} skin look yellow?', 'It’s called jaundice. It’s common, and usually peaks around days 3–5.', `<div class="hviz">${shots([[S('yl-skin'), 'Yellow skin', 'It shows on {p} face first', 'A newborn with a yellow tint to {p} nose and cheeks'], [S('yl-dark'), 'Yellow eyes', 'Easier to see on darker skin', 'A newborn with yellow in the whites of {p} eyes']])}</div>`),
    help({ ped: ['yellow eyes', 'yellow spreading to {p} belly, arms or legs', 'still yellow after 2 weeks'], now: ['any yellow in the first 24 hours', 'yellow and very sleepy or not feeding', 'pale, chalky poop'] }),
    sec('Check {o} in daylight.', 'Lamps can hide the yellow, so stand by a window.', rows([['face', 'Press {p} nose, then let go.', 'See if the skin looks yellow before the color comes back.'], ['eye', 'Look at {p} eyes and gums, too.', 'On darker skin, that’s where yellow is easiest to see.']])),
    corner('More milk helps clear the yellow.', 'Feed {o} often. More milk means more poop, which carries the yellow out.', 'diaper'),
    corner('Go to {p} checkup, even if it fades.', 'They can measure what you can’t see.', 'cal'));
  const breaths = () => { const up = (x, w, h) => `q${w / 2} ${-h} ${w} 0`; let d = 'M10 62'; for (let i = 0; i < 3; i++) d += up(0, 28, 60); d += 'h72'; for (let i = 0; i < 6; i++) d += up(0, 16, 52);
    return `<div class="hviz"><svg class="hckart" viewBox="0 0 302 104" role="img" aria-label="Regular breaths, a short pause, then quick breaths"><path d="${d}" fill="none" stroke="#17697a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#17697a" text-anchor="middle"><text x="52" y="90">Breaths</text><text x="130" y="90">A pause</text><text x="222" y="90">Quick breaths</text></g></svg></div>`; };
  const breathing = () => page('breathing',
    hero('Breathing', 'Did {p} breathing just pause?', 'A pause of up to 10 seconds, then quick breaths, is normal in the first months.', breaths()),
    sec('Count the pause, and look at {p} lips.', '', pair(['A normal pause', 'Under 10 seconds. {P} lips and skin keep their usual color.'], ['Get help', 'Over 10 seconds, or {p} lips look blue or gray.'])),
    help({ ped: ['pauses that still happen after 6 months', 'snoring with long pauses'], now: ['a pause longer than 10 seconds'], em: '{P} lips turn blue, {s} won’t wake, or {s’s} not breathing. Start CPR.', links: [['Infant CPR, step by step', H('cpr')]] }),
    corner('Pauses mostly happen in deep sleep.', 'They fade as {s} {grow|grows}.', 'moon'),
    corner('Just keep {p} sleep safe.', 'Normal pauses don’t need anything else. Lay {o} on {p} back, in an empty crib.', 'crib'));
  const quirks = () => page('quirks',
    top('Hiccups and sneezes', 'Bless {o}. Again.', 'Hiccups, sneezes and sudden jolts are normal in the first months.', 'sniff'),
    sec('{P} body is still figuring things out.', '', rows([['sniff', 'Sneezes clear {p} nose.', 'It’s not always a cold.'], ['bottle', 'Hiccups come after feeds.', 'They pass on their own.'], ['arms', 'Jolts are a startle.', '{P} arms fling out, often after a loud noise.']])),
    corner('Startling awake? Try a swaddle.', 'It keeps {p} arms from flinging out. Stop as soon as {s} {try|tries} to roll.', 'moon'),
    corner('How do I know it’s just a startle?', 'Gently hold {p} arm still. A startle stops. Jerking that keeps going needs a call.', 'hand'),
    help({ ped: ['sneezing with a cough', 'trouble feeding', 'jerking that keeps going when you hold {p} arm still'], fever: 1 }));
  const swelling = () => page('swelling',
    top('Swelling', 'A little swelling on {p} chest?', 'It’s from pregnancy hormones, in boys and girls. It fades in a few weeks.', 'heart'),
    sec('Hormones can cause these, too.', 'They’re just as normal, and they also fade.', trio([['spots', 'A firm lump', 'Under a nipple'], ['drop', 'Milky fluid', 'A drop from a nipple'], ['diaper', 'Swelling', 'Labia or scrotum']])),
    corner('Leave the swelling alone.', 'Squeezing or massaging can irritate it.', 'hand'),
    help({ ped: ['breast skin that’s red, hot or tender'], fever: 1 }));
  const eyes = () => page('eyes',
    top('Eyes', 'Got a sticky or watery eye?', 'It’s often a blocked tear duct. Most clear up in the first year.', 'eye'),
    sec('Is {p} eye blocked or infected?', '', pair(['Likely blocked', 'Watery, not red. A little crust after sleep.'], ['Maybe infected', 'A red, swollen lid, or yellow-green goo.'])),
    sec('Wipe from {p} nose outward.', 'Start at the inner corner, with a clean, wet cotton ball.', pic('care/look-eyes', 'A cotton ball at the inner corner of a baby’s eye', '50% 40%') + after('Use plain, warm water, and a new cotton ball each time, so germs don’t spread.')),
    corner('A gentle massage can open the duct.', 'Ask {p} pediatrician to show you how.', 'steth'),
    help({ ped: ['a red, swollen eyelid', 'yellow-green goo', 'a red lump by the inner corner of {p} eye'], now: mo() < 1 ? ['a red eye with goo in the first 2 weeks'] : [], fever: 1 }));
  const nose = () => page('nose',
    top('Stuffy nose', 'What’s with the noisy nose?', 'It’s tiny, and {s} {breathe|breathes} through it. Even a little mucus sounds like a lot.', 'sniff'),
    corner('Feeding fine? Leave {p} nose alone.', 'You only need to clear it if {s’s} too stuffy to feed. Sneezing helps, too.', 'bottle'),
    help({ ped: ['too stuffy to feed'], now: ['fast breathing'], fever: 1, em: '{S’s} working hard to breathe: ribs pulling in, grunting, or blue lips.' }),
    flow('Clear {p} nose before a feed.', '', [['care/look-nose', 'Put 2 saline drops in each side.', 'Saline is salt water, sold at drugstores. Wait a minute.', 0, 'Saline drops going into a baby’s nose'],
      ['health/cold-bulb', 'Squeeze the bulb, then tip it in.', 'Let go slowly, and it pulls the mucus out.', 0, 'A rubber bulb syringe'],
      ['', 'Feed {o} right away.', 'It’s easiest while {p} nose is clear.']]));
  const HEAR = [[['bolt', '{S} {startle|startles} at a loud noise.'], ['heart', '{S} {calm|calms} at your voice.']], [['bolt', '{S} {startle|startles} at a loud noise.'], ['chat', '{S} {start|starts} turning to your voice.']],
    [['ear', '{S} {turn|turns} toward a new sound.'], ['chat', '{S} {make|makes} sounds back to you.']], [['ear', '{S} {turn|turns} when you say {p} name.'], ['chat', '{S} {babble|babbles} “mamama” or “dadada.”']]];
  const hearing = v => page('hearing',
    top('Hearing', 'Can {s} hear okay?', 'Most babies can. Watch what {s} {do|does} when there’s a sound.', 'ear'),
    sec('Good signs to look for.', '', rows(HEAR[v])),
    v ? corner('Talk and sing to {o} all day.', 'It helps {o} learn sounds. If you’re worried, bring it up at {p} next checkup.', 'chat') : corner('Did {s} pass the hospital hearing test?', 'Ask if you’re not sure. If {s} didn’t, {s} {need|needs} another test by 1 month.', 'pen'),
    help({ ped: v < 2 ? ['no startle at loud noises', 'not turning to sounds by 4 months'] : v < 3 ? ['not turning toward sounds', 'only noticing you once {s} {see|sees} you'] : ['not turning toward sounds', 'no “mama” or “dada” by 15 months'] }));
  // Two heads from above, nose at the top: the flat side is clearer drawn than photographed.
  const heads = () => { const box = (p, extra, t, d) => `<div class="t ckdp"><svg viewBox="0 0 120 116" aria-hidden="true"><path d="M55 14q5-11 10 0Z" fill="#fff" stroke="#17697a" stroke-width="2.6" stroke-linejoin="round"/><path d="${p}" fill="#fff" stroke="#17697a" stroke-width="2.6"/>${extra}</svg><b>${F(t)}</b><small>${F(d)}</small></div>`;
    const ear = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="9" fill="#fff" stroke="#17697a" stroke-width="2.6"${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}/>`;
    return `<div class="hviz"><div class="hshots n2">${box('M60 13C84 13 96 34 96 60S82 106 60 106 24 86 24 60 36 13 60 13Z', ear(21, 58) + ear(99, 58) + '<path d="M56 62q8-4 8 4t-9 5-7-10 12-9" fill="none" stroke="#6fb3c1" stroke-width="2.4" stroke-linecap="round"/>', 'Even', 'Round on both sides')}${box('M60 13C84 13 97 34 97 60S82 106 62 106C54 106 47 101 42 95L24 71C22 66 23 62 23 58 24 34 38 13 60 13Z', ear(21, 47) + ear(100, 60) + '<path d="M21 77 38 100" stroke="#c4553f" stroke-width="4.5" stroke-linecap="round"/><path d="M58 62q8-4 8 4t-9 5-7-10 12-9" fill="none" stroke="#6fb3c1" stroke-width="2.4" stroke-linecap="round"/>', 'Flat on one side', 'One ear may sit forward')}</div></div>`; };
  const headShape = v => page('head',
    hero('Head shape', 'Is {p} head flat on one side?', 'Look down at it from above, with {p} nose at the top.', heads()),
    sec('Keep weight off the flat side.', '{P} head is still soft, so it flattens where it rests.', rows([['tummy', 'Do more tummy time.', v < 2 ? 'Build up to 15–30 minutes a day by 7 weeks.' : 'Several times a day, about an hour in total.'], ['crib', 'Switch ends in the crib.', 'Lay {p} head where {p} feet were last night.'], ['seat', 'Spend less time in seats.', 'Car seats and swings press on the same spot.']])),
    corner('Should {s} still sleep on {p} back?', 'Yes. It’s the safest way to sleep, even with a flat spot.', 'moon'),
    corner('A bald patch is normal, too.', '{P} hair rubs off where {p} head rests. It grows back.', 'head'),
    help({ ped: ['a flat spot that’s getting worse', 'a head always turned one way', 'ears that look uneven', 'a ridge along {p} skull'] }));
  const belly = () => page('belly',
    hero('Belly button', 'Does {p} belly button stick out?', 'It’s often a hernia, a small gap in {p} tummy muscles. Most close on their own.', pic('care/look-belly', 'A soft bulge at a baby’s belly button', '50% 45%')),
    sec('Feel the bulge once {s’s} calm.', 'It pops out when {s} {cry|cries}, so wait until that’s over.', pair(['Usually fine', 'It’s soft, and it goes back in.'], ['Call right away', 'It’s hard, swollen or tender, or it won’t go back in.'])),
    corner('Don’t tape the bulge down.', 'Tape, coins and binders don’t help, and they can give {o} a rash.', 'hand'),
    corner('A soft bulge can wait for a checkup.', 'Show {p} pediatrician at the next one.', 'steth'),
    help({ ped: ['a bulge that keeps getting bigger'], now: ['a bulge that’s hard, swollen or tender', 'a bulge that won’t go back in', 'vomiting along with the bulge'] }));
  const crossing = v => page('crossing',
    hero('Eyes', v < 2 ? 'Are {p} eyes crossed?' : 'Are {p} eyes still crossing?', v < 2 ? 'Now and then is normal before 4 months. {P} eyes are learning to work together.' : 'By about 4 months, eyes usually move together. It’s time to get them checked.', pic('care/look-crossing', 'A baby with one eye drifting', '50% 35%')),
    v < 2 ? sec('Notice how often {p} eyes cross.', '', pair(['Usually fine', 'It happens now and then, often when {s’s} tired.'], ['Worth a call', 'It’s all the time, or {s} {don’t|doesn’t} look at your face.'])) + corner('Could {p} eyes just look crossed?', 'Yes. Wide skin over {p} nose can make straight eyes look that way.', 'eye')
      : sec('Two things to watch for.', '', rows([['eye', 'One eye turns in or out often.', ''], ['head', '{S} {tilt|tilts} {p} head to look at things.', '']])),
    corner('Catch the crossing on camera.', '{P} eyes may look fine at the checkup, so bring a photo or video.', 'cam'),
    help({ ped: [v < 2 ? 'crossing all the time' : 'crossing that happens often', 'not looking at your face'], now: ['a white or cloudy pupil, even if you only see it in a photo'] }));
  const dot = ([c, b, d]) => `<div><i style="background:${c}"></i><b>${F(b)}</b>${d ? `<small>${F(d)}</small>` : ''}</div>`;
  // How often follows how the family feeds and the baby's age (AAP: breastfed babies poop more at first, then may go days between).
  const often = v => { const m = milk(), f = m === 'formula', b = m === 'both';
    if (v === 0) return f ? corner('Expect a poop most days.', 'Many formula-fed newborns go once a day or more.', 'cal') : corner('Expect at least 3 poops a day.', 'That’s from day 5. It’s a sign {s’s} getting enough milk.', 'cal');
    if (v < 3) return f ? corner('Most days, there’s a poop.', 'With formula, {s} may skip a day or two. That’s fine, as long as it’s soft.', 'cal')
      : b ? corner('Skipping a few days can be normal.', 'The more breast milk {s} {have|has}, the longer {s} can go. It should still be soft.', 'cal')
        : corner('Skipping days can be normal now.', 'Breast milk leaves little waste, so some babies go a week. It should still be soft.', 'cal');
    return corner('Solids change {p} poop.', 'It gets thicker, smellier and more colorful. You may even spot bits of food.', 'bowl'); };
  const poop = v => page('poop',
    hero('Poop', 'Is {p} poop a normal color?', 'Color mostly comes from what {s} {eat|eats}, and how fast it moves through.', `<div class="hviz"><div class="ckcol${v ? '' : ' n6'}"><p class="ckcap">These are normal</p>${[...(v ? [] : [['#2b2522', 'Black', 'First few days']]), ['#e3b23c', 'Yellow', 'Breast milk'], ['#7d8b3f', 'Green', ''], ['#c9a36b', 'Tan', 'Formula'], ['#7a5230', 'Brown', v ? 'Solids' : ''], ['#d98232', 'Orange', '']].map(dot).join('')}</div>${v ? '' : after('Black, sticky first poops turn yellow, green or tan by day 5.')}<div class="ckcol n3"><p class="ckcap act">These need a call</p>${[['#ece7dc', 'White or gray', 'Right away'], ['#2b2522', 'Black', v ? 'Any time' : 'After day 5'], ['#a8382c', 'Red', 'Or streaks']].map(dot).join('')}</div></div>`),
    often(v),
    sec('Is {s} constipated?', 'Look at the poop, not at how hard {s} {push|pushes}.', pair(['Soft poop', 'It’s fine, even with a red face and straining.'], ['Hard, dry pebbles', 'That’s constipation. Call {p} pediatrician.'])),
    sec('Help things move along.', '', rows([['arms', 'Pedal {p} legs like a bike.', 'It helps move gas along.'], v < 3 ? ['bottle', 'Keep feeding as usual.', 'Milk keeps {p} poop soft.'] : ['bowl', 'Offer pears, prunes or peaches.', 'They help soften hard poop.']])),
    help({ ped: [v ? 'hard, pebble-like poop' : milk() === 'formula' ? 'under 1 poop a day after day 5' : 'under 3 poops a day after day 5', v ? 'black poop' : 'black poop after day 5', 'blood in {p} poop'], now: ['white or chalky poop', 'watery poop and no wet diaper in 6–8 hours'] }));

  /* ---------- Rashes ---------- */
  // Diaper rash or yeast: where the red sits is what tells them apart, so it's drawn on a diaper.
  const two = () => { const base = '<path d="M10 14h100v18c-20 4-32 22-34 44H44C42 54 30 36 10 32Z" fill="#fff" stroke="#17697a" stroke-width="2.6" stroke-linejoin="round"/>';
    const box = (b, t, d) => `<div class="t ckdp"><svg viewBox="0 0 120 88" aria-hidden="true">${base}${b}</svg><b>${F(t)}</b><small>${F(d)}</small></div>`;
    return `<div class="hviz"><div class="hshots n2">${box('<path d="M42 24q18-6 36 0c2 18-6 38-18 42-12-4-20-24-18-42Z" fill="#e79a88"/>', 'Diaper rash', 'Red where the diaper rubs. Skin folds are clear.')}${box('<path d="M22 31c14 6 22 20 24 40M98 31c-14 6-22 20-24 40" fill="none" stroke="#cf4a3b" stroke-width="9" stroke-linecap="round"/><g fill="#cf4a3b"><circle cx="40" cy="30" r="2.4"/><circle cx="50" cy="40" r="2.4"/><circle cx="54" cy="56" r="2.4"/><circle cx="80" cy="30" r="2.4"/><circle cx="70" cy="40" r="2.4"/><circle cx="66" cy="56" r="2.4"/></g>', 'Yeast', 'Bright red in the folds, with small spots around.')}</div></div>`; };
  const RASH = {
    diaper: () => [hero('Diaper rash', 'Is this diaper rash or yeast?', 'Both are common. Look at where {p} skin is red.', two()),
      sec('Keep {p} skin clean and dry.', 'Do that, and diaper rash usually clears up in 2–3 days.', rows([['diaper', 'Change {o} often.', 'Pee and poop are what sting {p} skin.'], ['drop', 'Clean {o} with water.', 'Or use fragrance-free wipes.'], ['sun', 'Let {p} skin air out.', 'Try a few minutes on a towel with no diaper.'], ['cream', 'Put on a thick layer of diaper cream.', 'Pick one with zinc. It keeps {p} skin dry.']])),
      dark('Look for skin that’s darker or purple instead of red.'),
      corner('Still there after 3 days?', 'The rash may be yeast, which needs a different cream.', 'clock', [['How to treat yeast', D('rash:yeast')]]),
      help({ ped: ['no better in 2–3 days', 'blisters or pus', 'bright red skin folds'], fever: 1 })],
    yeast: () => [hero('Yeast rash', 'Could {p} rash be yeast?', 'If diaper cream isn’t working after a few days, it may be. Look at the folds.', two()),
      corner('Yeast needs an antifungal cream.', 'Regular diaper cream won’t clear it. Ask {p} pediatrician which one to use.', 'cream'),
      sec('Keep the area dry, too.', 'Yeast grows on warm, damp skin.', rows([['diaper', 'Change {o} often.', 'Let {p} skin air out each time.'], ['cream', 'Add diaper cream on top.', 'Put the antifungal cream on first.'], ['soap', 'Wash your hands.', 'Do it before and after every change.']])),
      corner('Are {p} skin folds clear?', 'Then it’s more likely plain diaper rash.', 'magnify', [['How to treat diaper rash', D('rash:diaper')]]),
      help({ ped: ['no better after a few days of antifungal cream'], fever: 1 })],
    peeling: () => [hero('Peeling skin', 'Why is {p} skin peeling?', 'It’s still getting used to the air. This is very common in the first weeks.', pic('care/rash-peeling', 'Dry, flaky skin on a newborn’s foot')),
      corner('Peeling is mostly on {p} hands and feet.', '{P} wrists and ankles can peel, too. It shouldn’t crack or hurt.', 'foot'),
      corner('Peeling skin doesn’t need cream.', 'Short baths in plain water are enough. If {p} skin cracks, use a fragrance-free cream.', 'cream'),
      notq('If the peeling keeps coming back', 'care/rash-eczema', 'It may be eczema.', 'Those patches are rough and itchy.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['cracked or bleeding skin', 'still dry after a month'] })],
    eczema: () => [hero('Eczema', 'Are these dry patches eczema?', 'They could be, if they’re rough and itchy, and they come and go.', pic('care/rash-eczema', 'Dry, rough patches on a baby’s cheek')),
      corner('Look at {p} cheeks, arms and legs.', 'Eczema often shows up there. It itches, so {s} may rub or scratch.', 'arms'),
      dark('Eczema can look brown, purple or gray.'),
      sec('Moist skin is calmer skin.', 'Dry skin makes eczema worse, so try these every day.', rows([['tub', 'Keep baths short and lukewarm.', 'Hot water dries {p} skin.'], ['cream', 'Put on thick cream after a bath.', 'Do it while {p} skin is damp, at least once a day.'], ['soap', 'Go fragrance-free.', 'That means soap and laundry detergent, too.']])),
      notq('Is the rash only on {p} chin?', 'care/rash-drool', 'It may be drool rash.', 'That stays where drool touches {p} skin.', 'rash:drool', 'What drool rash looks like'),
      help({ ped: ['cracked or oozing patches', 'itching that cream doesn’t help'], now: ['yellow crusts, pus or painful blisters'], fever: 1 })],
    newborn: () => [hero('Newborn marks', 'What are these marks?', 'Most newborns have a few, and most fade on their own.', `<div class="hviz">${shots([['care/rash-newborn', 'White dots', 'Nose and cheeks', 'Tiny white dots on a newborn’s nose'], ['care/mark-stork', 'Pink marks', 'Eyelids and neck', 'Pink patches on a newborn’s eyelids']])}</div>`),
      sec('Flat, blue-gray marks are often birthmarks.', 'They’re there from the first weeks, often on the back or bottom, and fade over years.', pic(S('mk-slate'), 'A flat blue-gray patch on the back of a baby’s shoulder', '50% 45%') + after('New, or not sure? Ask {p} pediatrician to look. A bruise needs checking.')),
      corner('Pink marks get darker with crying.', 'They fade again once {s’s} calm.', 'sad'),
      corner('Leave newborn marks alone.', 'They don’t need creams or scrubbing.', 'cream'),
      notq('If bumps show up in a few weeks', 'care/rash-acne', 'It may be baby acne.', 'It starts around 2–4 weeks.', 'rash:acne', 'What baby acne looks like'),
      help({ ped: ['a mark that’s raised, bleeds or grows fast', 'a bruise you can’t explain'] })],
    acne: () => [hero('Baby acne', 'Does {s} have pimples already?', 'It’s baby acne. It shows up around 2–4 weeks and clears by 4–6 months.', pic('care/rash-acne', 'Small bumps on a baby’s cheeks')),
      corner('Baby acne bothers you more than {o}.', 'It doesn’t itch. It can look redder when {s’s} warm or fussy.', 'face'),
      sec('The best treatment is very little.', 'Baby acne clears on its own.', trio([['drop', 'Wash gently', 'Water, once a day'], ['hand', 'Leave it alone', 'Don’t squeeze'], ['cream', 'Skip creams', 'And acne products']]) + after('Lotions and oils can make it worse.')),
      notq('Are the bumps on {p} neck, too?', 'care/rash-heat', 'It may be heat rash.', 'Those bumps show up where {s} {sweat|sweats}.', 'rash:heat', 'What heat rash looks like'),
      help({ ped: ['bumps filled with pus', 'not fading by 6 months old'], fever: 1 })],
    cradle: () => [hero('Cradle cap', 'Why is {p} scalp so flaky?', 'It’s cradle cap. You didn’t cause it, and it usually clears by {p} first birthday.', pic('care/rash-cradle', 'Greasy, yellow flakes on a baby’s scalp')),
      sec('Soften the flakes, don’t pick.', 'Picking can make {p} scalp sore.', rows([['oil', 'Rub in petroleum jelly or mineral oil.', 'It loosens stubborn flakes.'], ['brush', 'Brush gently.', 'A soft brush lifts them off.'], ['soap', 'Shampoo all of it out.', 'Oil left behind can make flakes worse.']])),
      corner('{P} eyebrows can flake, too.', 'So can the skin behind {p} ears. It shouldn’t itch or bother {o}.', 'ear'),
      notq('Is {p} scalp dry and itchy instead?', 'care/rash-eczema', 'It may be eczema.', 'Those patches are rough, not greasy.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['flakes that spread to {p} face or body', 'a red, weepy or itchy scalp', 'pus bumps'] })],
    heat: () => [hero('Heat rash', 'Did {s} get too warm?', 'Heat rash comes from sweat. It fades a day or two after {s} {cool|cools} down.', pic('care/rash-heat', 'Tiny red bumps on a baby’s neck and chest')),
      corner('Check where {s} {sweat|sweats} most.', 'Heat rash shows up on {p} neck, chest and skin folds, where sweat gets trapped.', 'magnify'),
      corner('Cool {o} down.', 'Find some shade and take off a layer. That’s usually all it takes.', 'shirt', [['How many layers does {s} need?', D('t:clothes:0')]]),
      corner('Skip the cream.', 'It traps heat in, which makes heat rash worse.', 'cream'),
      mo() < 6 ? notq('Are the bumps on {p} cheeks instead?', 'care/rash-acne', 'It may be baby acne.', 'Those bumps are on the cheeks and nose.', 'rash:acne', 'What baby acne looks like') : '',
      help({ ped: ['not gone in 3 days', 'bumps filled with pus'], fever: 1 })],
    drool: () => [hero('Drool rash', 'Is {p} chin red from drool?', 'Wet skin gets sore. It clears up once {p} chin stays dry.', pic('care/rash-drool', 'Red, chapped skin on a baby’s chin')),
      sec('Keep {p} chin dry.', '', rows([['cloth', 'Pat it dry often.', 'Rubbing makes sore skin worse.'], ['cream', 'Use petroleum jelly at bedtime.', 'A thin layer keeps drool off {p} skin.']])),
      corner('Drool runs to {p} neck, too.', 'Pat {p} cheeks and neck folds dry while you’re at it.', 'drop'),
      mo() >= 4 ? corner('All that drool could mean a tooth.', 'Sore gums make {o} drool more.', 'tooth', [['Is {s} teething?', D('p:teething')]]) : '',
      notq('Are there patches on {p} arms, too?', 'care/rash-eczema', 'It may be eczema.', 'It shows up on {p} arms and legs, too.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['cracked, bleeding or oozing skin', 'no better after a week'] })],
    hfm: () => [hero('Hand, foot and mouth', 'Spots on {p} hands and feet?', 'It may be hand, foot and mouth, a common virus. It usually clears in 7–10 days.', pic('care/rash-hfm', 'Small spots on a baby’s palms')),
      corner('It can hurt to eat or drink.', '{S} may have sores in {p} mouth, too.', 'lips2'),
      sec('Two things that help.', '', rows([['bottle', 'Offer small feeds, often.', 'Little sips keep {o} from getting dehydrated.'], ['soap', 'Wash everyone’s hands.', 'It spreads easily, including from diapers.']])),
      help({ ped: ['refusing to drink', 'fewer wet diapers', 'a fever that lasts more than 3 days', ...(mo() < 6 ? ['{s’s} under 6 months old'] : [])], fever: 1 })],
    hives: () => [hero('Hives', 'Does {s} have raised welts?', 'They’re called hives. They can move around, and most fade within a day.', pic('care/rash-hives', 'Raised, blotchy welts on a baby’s skin')),
      help({ ped: ['hives that last more than a day'], now: ['hives after eating, especially nuts, fish, shellfish or eggs', 'hives after a medicine'], em: ALLERGY }),
      corner('Think back over the last two hours.', 'Did {s} have a new food or medicine? If not, it’s often a virus.', 'clock'),
      corner('Ask before you give {o} medicine.', '{P} pediatrician can tell you what’s safe at {p} age.', 'med')],
    roseola: () => [hero('Roseola', 'Did a rash follow {p} fever?', 'It may be roseola, a common virus from about 6 months to 2 years.', pic('care/rash-roseola', 'Flat pink spots on a baby’s chest')),
      sec('First the fever, then the rash.', 'By the time you see the rash, the fever is usually over.', zones([['First, a fever', 'It’s often high'], ['Then, a rash', 'Chest, back, tummy']])),
      corner('The rash goes away on its own.', 'You don’t need to treat it. Just keep offering feeds.', 'bottle'),
      help({ ped: ['a fever that lasts more than 3 days', 'fewer wet diapers', 'refusing feeds'], fever: 1, em: '{S} {have|has} a seizure, or {s’s} hard to wake.' })],
    strawberry: () => [hero('Strawberry mark', 'Is {p} red bump growing?', 'It may be a strawberry mark, a common birthmark that’s usually harmless.', pic('care/rash-strawberry', 'A raised red birthmark on a baby')),
      sec('Will the bump keep growing?', 'For a while. Then it shrinks by itself, over years.', zones([['First, it grows', 'Raised and red'], ['Then, it fades', 'On its own']])),
      corner('Show {p} pediatrician at the next checkup.', 'They may call the mark a hemangioma.', 'steth'),
      corner('Most strawberry marks are up top.', 'The face, scalp, chest and back are the usual spots.', 'magnify'),
      help({ ped: ['a mark near {p} eye, nose, mouth or diaper area', 'a mark that bleeds', 'a mark that’s growing very fast'] })]
  };

  /* ---------- Two index pages and the rash finder ---------- */
  const ptiles = (l, extra = '') => `<div class="cktiles"${extra}>${l.map(([src, t, r, x]) => `<button ${x || ''} onclick="${D(r)}"><img src="assets/${src}.jpg?v=1" alt="" loading="lazy"><b>${F(t)}</b></button>`).join('')}</div>`;
  const T = { sponge: ['care/tile-sponge', 'Sponge bath', 'p:sponge'], tub: ['care/tile-tub', 'First tub bath', 'p:tub'], bed: ['care/tile-bathbed', 'Bedtime bath', 't:bath:2'], big: ['care/tile-bigtub', 'The big tub', 'p:bigtub'], cord: ['care/tile-cord', 'Cord stump', 'cord'], nails: ['care/tile-nails', 'Tiny nails', 't:nails:0'],
    dress: ['care/tile-dress', 'What to wear', 't:clothes:0'], paci: ['care/tile-paci', 'Pacifiers', 'p:pacifier'], shade: ['care/tile-hat', 'Sun and shade', 't:sun:0'], block: ['care/tile-hat', 'Sunscreen', 't:sun:3'], gums: ['care/tile-cloth', 'Wiping gums', 'h:gums:0'], teeth: ['care/tile-teether', 'Sore gums', 'p:teething'], brush: ['care/tile-brush', 'First teeth', 'p:brush'], feet: ['care/tile-shoes', 'Shoes or not?', 'p:feet'] };
  const dp = v => ['care/tile-diaper', v < 2 ? 'Diapers' : 'Wriggly diapers', 'h:diapers:' + Math.min(v, 2)], sk = v => ['care/tile-cream', 'Skin care', 'h:skin:' + Math.min(v, 2)];
  const how = v => page('how',
    top('Show me how', 'You’ve got this.', 'Each one takes a few minutes, and gets easier every time.', 'hands'),
    sec('Pick one to start.', '', ptiles([[T.sponge, dp(0), T.cord, T.nails, T.dress, T.paci, T.shade, T.gums], [T.tub, dp(1), sk(1), T.nails, T.gums, T.shade, T.paci, T.dress], [dp(2), T.teeth, T.bed, sk(2), T.nails, T.shade, T.dress, T.gums], [T.brush, T.big, T.feet, T.nails, T.block, sk(3), dp(3), ['feeding/meals', 'After meals', 'h:skin:3']]][v])));
  const R3 = [[['care/rash-newborn', 'Newborn marks', 'rash:newborn'], ['care/rash-peeling', 'Peeling skin', 'rash:peeling']], [['care/rash-acne', 'Baby acne', 'rash:acne'], ['care/rash-cradle', 'Cradle cap', 'rash:cradle']], [['care/rash-drool', 'Drool rash', 'rash:drool'], ['care/rash-eczema', 'Eczema', 'rash:eczema']], [['care/rash-heat', 'Heat rash', 'rash:heat'], ['care/rash-eczema', 'Eczema', 'rash:eczema']]];
  const look = v => { const L = (k, t, d, r) => [k, t, d, D(r)], n = v;
    const X = { cord: L('blood', 'Crust or blood on the cord', 'A little is part of healing.', 'cord'), yellow: L('eye', 'Yellow skin', 'It’s called jaundice.', 'look:0:yellow'), br: L('lungs', 'Pauses in {p} breathing', 'Then a few quick breaths.', `look:${n}:breathing`), q: L('sniff', 'Hiccups, sneezes, jolts', 'All part of the first months.', 'look:0:quirks'), sw: L('spots', 'Swollen chest or genitals', 'From pregnancy hormones.', 'look:0:swelling'), ey: L('drop', 'Sticky or watery eyes', 'Often a blocked tear duct.', `look:${n}:eyes`), no: L('face', 'A stuffy, noisy nose', 'And lots of sneezing.', `look:${n}:nose`), he: L('ear', 'Not reacting to sounds', 'How {s} {hear|hears}, and when to ask.', `look:${n}:hearing`), hd: L('head', 'A flat spot or bald patch', 'From lying on {p} back.', `look:${n}:head`), be: L('tummy', 'A bulging belly button', 'It’s often a small hernia.', 'look:1:belly'), cr: L('pupil', 'Eyes that cross or wander', v < 2 ? 'Common before 4 months.' : 'Worth a check after 4 months.', `look:${n}:crossing`), te: L('ring', 'Drool and sore gums', 'It could be a tooth.', 'p:teething') };
    return page('look', top('Is that normal?', 'Odd? Yes. Normal? Usually.', 'Find what you’re seeing, and what to do about it.', 'magnify'),
      sec('Is it on {p} skin?', '', ptiles(R3[v]), [['See every rash', D(`look:${v}:rash`)]]),
      sec('Or is it something else?', '', rows([L('diaper', '{P} poop color', 'Which colors need a call.', `look:${v}:poop`), ...[[X.cord, X.yellow, X.br, X.q, X.sw, X.ey, X.no, X.he], [X.hd, X.be, X.ey, X.cr, X.br, X.no, X.he], [X.te, X.hd, X.cr, X.no, X.he], [X.te, X.no, X.he]][v]]))); };
  const N = { diaper: ['care/tile-diaper', 'Diaper rash'], drool: ['care/rash-drool', 'Drool rash'], eczema: ['care/rash-eczema', 'Eczema'], heat: ['care/rash-heat', 'Heat rash'], acne: ['care/rash-acne', 'Baby acne'], cradle: ['care/rash-cradle', 'Cradle cap'], newborn: ['care/rash-newborn', 'Newborn marks'], peeling: ['care/rash-peeling', 'Peeling skin'], strawberry: ['care/rash-strawberry', 'Strawberry mark'], hives: ['care/rash-hives', 'Hives'], roseola: ['care/rash-roseola', 'Roseola'], hfm: ['care/rash-hfm', 'Hand, foot and mouth'] };
  const ORDER = [['diaper', 'newborn', 'acne', 'peeling', 'cradle', 'heat'], ['diaper', 'acne', 'cradle', 'eczema', 'drool', 'heat'], ['drool', 'diaper', 'eczema', 'heat', 'cradle', 'hives'], ['diaper', 'drool', 'eczema', 'hives', 'roseola', 'hfm']];
  const AT = { face: ['acne', 'drool', 'eczema', 'hives', 'newborn', 'strawberry'], body: ['heat', 'eczema', 'roseola', 'hives', 'newborn', 'strawberry'], diaper: ['diaper', 'yeast'], scalp: ['cradle', 'strawberry'], hands: ['hfm', 'peeling'] };
  N.yeast = ['care/tile-cream', 'Yeast rash'];
  const finder = v => { const sets = Object.assign({ now: ORDER[v] }, AT), ids = [...new Set([...ORDER[v], ...Object.keys(N)])];
    return page('finder', top('Rashes', 'What’s this rash?', 'Most clear up on their own. Find the closest match.', 'rash'),
      sec('Where is the rash?', '', `<div class="ckchips" role="tablist">${[['now', 'Most common'], ['face', 'Face'], ['body', 'Body'], ['diaper', 'Diaper area'], ['scalp', 'Scalp'], ['hands', 'Hands and feet']].map(([k, t], i) => `<button role="tab" aria-selected="${!i}" class="${i ? '' : 'active'}" onclick="ckWhere(this,'${k}')">${t}</button>`).join('')}</div>`
        + ptiles(ids.map(id => [...N[id], 'rash:' + id, `data-in="${Object.keys(sets).filter(k => sets[k].includes(id)).join(' ')}"${sets.now.includes(id) ? '' : ' hidden'}`]))),
      sec('Worried about the rash? Try a glass.', 'Press the side of a clear glass on the spots, and look through it.', shots([['care/glass-fade', 'The spots fade', 'Usually fine, if {s} {seem|seems} well', 'Spots fading under a glass'], ['care/glass-nofade', 'The spots stay', 'Call 911 or go to the ER', 'Spots still showing under a glass']]) + after('On darker skin, check {p} palms and the soles of {p} feet.')),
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
