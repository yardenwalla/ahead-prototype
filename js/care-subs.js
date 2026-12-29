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

  A.hat = g('<circle cx="48" cy="14" r="8" fill="#e3f0e6"/><path fill="#fff" d="M20 56c0-22 10-34 28-34s28 12 28 34Z"/><rect x="14" y="54" width="68" height="17" rx="8" fill="#e3f0e6"/><path d="M30 58v9M42 58v9M54 58v9M66 58v9"/>');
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
  const order = l => `<ol class="ckorder"${l.length < 4 ? ' style="grid-template-columns:repeat(3,1fr)"' : ''}>${l.map(([k, t], i) => `<li><span class="hic c${i % 3}">${A[k]}</span><b>${F(t)}</b></li>`).join('')}</ol>`;
  const eve = l => `<ol class="ckeve">${l.map(([k, b, d], i) => `<li><span class="hic c${i % 3}">${A[k]}</span><div><b>${F(b)}</b><small>${F(d)}</small></div></li>`).join('')}</ol>`;
  const tag = (src, alt, l) => photo(src, alt, l);
  const both = l => `<div class="hpair">${l.map(([t, d]) => `<div class="ok"><b>${F(t)}</b><p>${F(d)}</p></div>`).join('')}</div>`;
  const bar = l => `<div class="fzones">${l.map(([z, a, b]) => `<div class="z${z}"><i></i><b>${F(a)}</b><small>${F(b)}</small></div>`).join('')}</div>`;
  const S = n => 'care/steps/' + n;
  // Short questions with the answer right under each one (Dec 23)
  const qa = l => `<div class="fin-qa">${l.map(([k, q, a], i) => `<div class="q"><span class="hic c${i % 3}">${A[k]}</span><div><b>${F(q)}</b><p>${F(a)}</p></div></div>`).join('')}</div>`;
  A.hair = g('<circle cx="48" cy="46" r="28" fill="#fff"/><path d="M27 28c8-14 34-16 42 0M48 18c-6-8 2-14 7-9s-1 9-5 7"/><path d="M39 46h.1M57 46h.1" stroke-width="5"/><path d="M41 58q7 5 14 0"/>');
  // Two short things side by side, each with its icon above
  const duo = l => `<div class="symptoms fin-duo">${l.map(([k, b, d], i) => `<div><span class="qicon c${i}">${A[k]}</span><strong>${F(b)}</strong>${d ? `<small>${F(d)}</small>` : ''}</div>`).join('')}</div>`;
  // Four things to do, two by two
  const quad = l => `<div class="fin-quad">${l.map(([k, b, d], i) => `<div class="c${i}"><i>${A[k]}</i><b>${F(b)}</b><small>${F(d)}</small></div>`).join('')}</div>`;
  // Three moves in order
  const seq = l => `<div class="symptoms fin-seq">${l.map(([k, b, d], i) => `<div><span class="qicon c${i}">${A[k]}</span><strong>${i + 1}. ${F(b)}</strong><small>${F(d)}</small></div>`).join('')}</div>`;
  // Three numbers worth remembering
  const stats = l => `<div class="fin-stats">${l.map(([n, t], i) => `<div class="c${i % 3}"><strong>${n}</strong><small>${F(t)}</small></div>`).join('')}</div>`;
  const wear = l => `<ul class="ckwear">${l.map(([src, b, d, alt]) => `<li><img src="assets/${src}.jpg?v=1" alt="${F(alt)}" loading="lazy"><div><b>${F(b)}</b><small>${F(d)}</small></div></li>`).join('')}</ul>`;
  const need = l => `<div class="hgrid">${l.map(([k, t], i) => `<div><span class="hic c${i % 3}">${A[k]}</span><b>${F(t)}</b></div>`).join('')}</div>`;
  const pair = (a, b) => `<div class="hpair">${[a, b].map(([t, d], i) => `<div class="${i ? 'act' : 'ok'}"><b>${F(t)}</b><p>${F(d)}</p></div>`).join('')}</div>`;
  const zones = l => `<div class="fzones n2">${l.map(([a, b], i) => `<div class="z${i ? 0 : 1}"><i></i><b>${F(a)}</b><small>${F(b)}</small></div>`).join('')}</div>`;
  // A week at a glance: which days have a bath
  const week = on => `<div class="ckweek" role="img" aria-label="Baths on ${on.length} days of the week">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<div class="${on.includes(i) ? 'on' : ''}"><span>${on.includes(i) ? A.tub : ''}</span><b>${d}</b></div>`).join('')}</div>`;
  const pic = (src, alt, pos) => photo(src, alt, [], pos);
  const list = l => { const s = l.length < 2 ? l[0] : l.length === 2 ? `${l[0]}, or ${l[1]}` : `${l.slice(0, -1).join(', ')}, or ${l[l.length - 1]}`; return s.replace(/^\{([sop])/, (m, x) => '{' + x.toUpperCase()).replace(/^[a-z]/, c => c.toUpperCase()) + '.'; };
  // The fever line follows the baby's real age and matches the Health guide: under 6 months it's a call right away, day or night.
  const help = ({ ped = [], now = [], em, fever, links = [], h = 'When to get help' }) => {
    const t = feverTemp(mo()), f = `a fever of ${t} or higher`, young = mo() < 6, p = fever && !young ? [...ped, f] : ped, n = fever && young ? [...now, f] : now;
    return `<section class="card hcalls"><h2>${F(h)}</h2>${p.length ? crow('phone', 'Call {p} pediatrician', list(p)) : ''}${n.length ? crow('bolt', 'Call right away, day or night', list(n)) : ''}${em ? band(em) : ''}${links.map(link).join('')}</section>`; };
  // A lookalike, with its photo, one tap away.
  const notq = (h, src, b, d, r, t) => media(h, src, '', b, d, [[t, D(r)]]);

  /* ---------- How-tos ---------- */
  /* Voice (Yarden, Dec 22): "a friend talking you through it, as opposed to a task guide." Modeled on How sitting develops and How babies get
     moving: each card picks up the thought the last one leaves, says why in one plain clause, and passes on the trick an experienced
     parent would show you (make the shirt a crown, slip the clean diaper in first). No numbered steps, no "First, grab everything" checklists
     unless something really must be ready. Every heading still names its subject, so it makes sense on its own.
     Headings (Yarden, Dec 22): read alone, top to bottom, they're one conversation. Each says the point itself, not a teaser, and picks up from the
     one before with First, Then, Once, If, But, So. Check with a headings-only list before showing a page.
     Read as a first-time parent (Dec 22): the guide's question is answered first and in full, then cards follow the order you'd do them in.
     No signpost labels between cards (Yarden, Dec 22): put each card at the moment a parent would need it, and let its heading carry the story. Leads are 2 lines at most.
     Photos only when they show something words can't: a hand position, where to look, what to recognize, or a side-by-side. Photos, not
     diagrams, for anything on a baby's body.
     Tricks checked against: AAP HealthyChildren (Changing Diapers; Dressing Your Newborn; Bathing Your Newborn), KidsHealth (Diapering),
     Ireland's HSE (dressing; envelope folds), Michigan Medicine (warm cloth on the tummy). */
  const anat = () => window.CARE_ANATOMY ? CARE_ANATOMY() : '';
  const GIRLBLOOD = () => gtk('A little blood in {p} diaper?', 'In the first weeks, girls can have a little blood or white discharge. It’s from pregnancy hormones.', 'blood');
  const watch = (id, src, t) => sec('Want to see it done?', '', video(id, src, t, 'Nemours KidsHealth'));
  // Headings from Yarden (Dec 23). Blood and redness come after the change, so nothing interrupts it. Each card has its own format on purpose.
  const diaper = v => page('diaper',
    top('Diapers', 'Soon, you’ll do this half asleep.', v ? 'You’ve got the basics. These are the tricks that save you a second outfit.' : 'You’ll change 8–12 a day, so you’ll be a pro by next week.', 'diaper'),
    sec('First, get everything within reach.', 'Once {s’s} down, one of your hands is staying on {o}.', trio([['diaper', 'Clean diaper', 'Open it now'], ['wipes', 'Wipes', 'Fragrance-free'], ['pad', 'Changing pad', 'Or a towel']])),
    headsup('Forgot something? Take {o} with you.', '{S} can fall off a table or bed in a second, at any age.', 'wipes'),
    sec('Here’s a little diaper trick.', 'Slide a clean one under {o} before you open the old one, just in case.', pic(S('dn-legs'), 'A baby lying on {p} back while a parent lifts {p} ankles and slides a clean diaper underneath', '50% 60%')),
    gtk('{S} might pee the moment you open it.', 'Cool air can set it off. Keep the dirty diaper over {o} until you’re ready to wipe.', 'drop'),
    sec('Now, wipe {o} clean.', '', rows([
      anat() === 'boy' ? ['cloth', 'Get into the creases.', 'Wipe under his scrotum and in the folds of his legs.'] : ['cloth', 'Go front to back.', anat() === 'girl' ? 'It keeps poop away from where {s} {pee|pees}.' : 'For girls, it keeps poop away from where they pee.'],
      ['wipes', 'Big poop? Use the old diaper first.', 'Swipe most of it off with the front, then slide it away.']]) + (anat() === 'girl' ? '' : link([anat() === 'boy' ? 'How to clean {p} penis' : 'Cleaning and circumcision care', D('p:downthere')]))),
    sec('A little air, then a fresh diaper.', 'Check two things before you pick {o} up.', shots([[S('dn-fasten'), 'Snug, not tight', anat() === 'boy' ? (v ? 'Point his penis down first. Two fingers should fit.' : 'Point his penis down, and fold the top below his cord stump.') : v ? 'Two fingers should fit at {p} waist.' : 'Two fingers should fit. Fold the top below {p} cord stump.', 'Two hands fastening the tabs of a diaper'], [S('dn-ruffle'), 'Ruffles out', 'Run a finger around each leg. Tucked in, they leak.', 'A finger pulling out the ruffle around the leg of a diaper']])),
    // What you might notice sits in its own card, after the change is done (Yarden, Dec 23).
    anat() !== 'boy' && !v
      ? sec('You might notice one of these.', '', rows([['blood', 'A little blood or white discharge', 'It’s normal in a girl’s first weeks. It comes from pregnancy hormones.', D('p:downthere')], ['spots', 'A red bottom', 'It could be irritation or yeast. Each one needs a different cream.', D('rash:diaper')]]))
      : sec('Is {p} bottom looking red?', 'Check where it’s red. Each kind needs a different cream.', both([['Irritation', 'Red where the diaper rubs. Skin folds are clear.'], ['Yeast', 'Bright red in the skin folds, with small spots.']]) + link(['How to treat it', D('rash:diaper')])));
  const downthere = () => { const a = anat(), girl = a !== 'boy', boy = a !== 'girl', c = (window.answers || {}).circumcised, both = girl && boy;
    return page('downthere',
      top('Diapers', 'Not sure how to clean down there?', a === 'boy' ? 'What to do depends on whether {s’s} circumcised.' : a === 'girl' ? 'Wipe front to back. It keeps poop away from where {s} {pee|pees}.' : 'It’s a little different for girls and boys.', 'diaper'),
      both ? corner('For a girl, wipe front to back.', 'It keeps poop away from where she pees.', 'cloth') : '',
      girl ? GIRLBLOOD() : '',
      boy && c !== 'Yes' ? corner(both ? 'For an uncircumcised boy, wash the outside.' : 'If {s’s} not circumcised, wash the outside.', 'Never pull back the foreskin. It loosens by itself, over years.', 'cloth') : '',
      boy && c !== 'No' ? sec(both ? 'For a circumcised boy, protect the tip.' : 'If {s} {were|was} just circumcised, protect the tip.', 'It looks sore, but a red tip and a soft yellow film are normal. It heals in 7–10 days.', duo([['cream', 'Petroleum jelly', 'On the tip at every change, so the diaper doesn’t stick'], ['drop', 'Warm water', 'It’s gentler than wipes while it heals']])) : '',
      help({ ped: a === 'girl' ? ['bleeding that lasts more than 3–4 days', 'bleeding that starts after the first week'] : both ? ['a girl’s bleeding that lasts more than 3–4 days or starts after the first week', 'a plastic circumcision ring still on after 10 days'] : ['a plastic circumcision ring still on after 10 days'],
        now: boy ? ['a blood spot bigger than a quarter', 'pus or swelling', 'no pee within 8 hours of being circumcised'] : [], fever: boy })); };
  const wriggler = () => page('wriggler',
    hero('Diapers', 'Hold still? {S’s} got other plans today.', 'Rolling is {p} new favorite trick. Give {p} hands a toy you save just for changes.', tag('care/show-wriggle', 'A baby holding a toy during a diaper change, with a parent’s hand on {p} tummy', [['A toy to hold', 38, 60, 'b'], ['Your hand on {p} tummy', 62, 56, 't']])),
    corner('Open everything before {s} {lie|lies} down.', 'Once {s} {start|starts} rolling, you’ll be glad everything’s within reach.', 'wipes'),
    headsup('Once {s’s} on the table, stay with {o}.', 'Babies can fall in a second, at any age. Need something? Take {o} with you.', 'bolt'),
    sec('Still rolling? Try another spot.', '', shots([['care/wg-4', 'On the floor', 'Let {o} roll. There’s nowhere to fall.', 'A baby on a changing mat on the floor'], [S('wg-5'), 'Standing up', 'Often around 9–12 months, holding the sofa.', 'A parent changing a baby who’s standing at a sofa']])),
    gtk('And if it leaks, check the fit.', 'The leg ruffles should stick out. Red marks on {p} legs mean it’s time to size up.', 'diaper'));
  const cord = () => page('cord',
    hero('Cord stump', 'It looks odd, but it’s on its way out.', 'It drops off by itself in 1–3 weeks. Folding {p} diaper down keeps it dry and airy.', tag(S('cd-1'), 'A diaper folded down below a cord stump', [['The stump', 49, 39, 't'], ['Diaper folded below', 47, 68, 'b']])),
    sec('Until then, keep it clean and dry.', 'There’s not much to do.', trio([['drop', 'Got dirty?', 'Plain water, no alcohol'], ['tub', 'Bath time?', 'Sponge baths for now'], ['hand', 'Hanging on?', 'Let it fall by itself']]) + link(['How to give a sponge bath', D('p:sponge')])),
    gtk('A spot of blood is normal as it comes off.', 'You may see a little crust, too. Even if it’s hanging by a thread, don’t tug.', 'blood'),
    help({ ped: ['a stump still on after 3 weeks'], now: ['bleeding that won’t stop', 'smelly ooze', 'red or hard skin around it', 'crying when touched'], fever: 1 }));
  const sponge = () => page('sponge',
    hero('Sponge bath', 'A bath without the tub.', 'The cord stump needs to stay dry, so for now it’s just you and a damp cloth.', video('uYQ_KNlcQwE', 'care/show-sponge', 'How to give your newborn a sponge bath', 'Nemours KidsHealth')),
    sec('First, grab everything.', 'Pick a warm room, since babies chill fast. Water should feel warm on your wrist, not hot.', need([['towel', 'A towel'], ['cloth', 'A washcloth'], ['bowl', 'Warm water'], ['soap', 'Mild soap']])),
    headsup('From here, stay with {o}.', 'Forgot the clean diaper? Take {o} with you. Never leave {o} alone on a table or bed.', 'towel'),
    sec('Keep {o} wrapped up.', 'Think burrito. Only the part you’re washing gets to come out.', tag(S('sp-3b'), 'A dad washing one arm while the baby stays wrapped in a towel')),
    sec('One little bit at a time.', 'Wash an arm, pat it dry, tuck it back in. Then move on, in this order.', order([['face', 'Eyes, face'], ['arms', 'Body'], ['hair', 'Hair'], ['diaper', 'Diaper area']]) + after('Faces only need plain water. Use a clean corner of the cloth for each eye.')),
    sec('And what if…', '', qa([['heart', '{S} {cry|cries}?', 'You’re not doing it wrong. Lots of newborns hate being undressed. Talk to {o}, and keep the rest of {o} covered.'], ['drop', 'The cord gets wet?', 'It’s fine. Just pat it dry. You don’t need alcohol or wipes.']]) + link(['When {s} can have a tub bath', D('p:tub')])));
  /* Dec 26 (Yarden): what if the baby pees or poops in the bath. Pee is harmless in that much water; poop means out, rinse, drain, wash.
     Sources: a pediatric nurse practitioner in Fatherly, Today's Parent and a pediatrician in Romper; pediatric review still open. */
  const oops = things => sec('Wait, did {s} just pee in there?', '', qa([['drop', 'If it’s pee, carry on.', 'It won’t hurt {o}. Just rinse {o} with clean water at the end.'],
    ['diaper', 'Any poop, and bath’s over.', `Rinse {o} off and get {o} dressed. Then scrub the tub${things} with soap.`]]));
  const tub = () => page('tub',
    hero('Tub bath', 'Time for {p} first tub bath?', anat() === 'girl' ? 'Yes, once the cord stump has fallen off and the skin has healed.' : 'Yes, once the cord stump is gone and any circumcision has healed.', video('VsUla1M7eHQ', S('tb-2'), 'Giving a tub bath', 'Nemours KidsHealth')),
    sec('Get everything within reach.', 'Lay the towel open now. Once {s’s} wet, you’ll only have one hand.', need([['tub', 'A baby tub'], ['towel', 'A towel'], ['cloth', 'Two cloths'], ['soap', 'Mild soap']])),
    sec('You only need a little water.', 'It should feel warm on your inner wrist. Hotter water can burn {o} in seconds.', stats([['2 inches', 'of water is plenty'], ['120°F', 'or lower on the water heater']])),
    headsup('Keep a hand on {o} the whole time.', 'Forgot something? Lift {o} out and take {o} with you.', 'hand'),
    sec('Ease {o} in, feet first.', 'Then lay a warm, wet cloth on {p} tummy. It’s like a little blanket.', tag(S('tb-hold'), 'A baby’s head resting on a parent’s arm in the tub, with a wet cloth over {p} tummy', [['Your arm under {p} neck', 34, 42, 't'], ['Warm, wet cloth', 34, 84, 'b']])),
    sec('Face first, hair last.', 'A wet head gets cold fast. Rinse {o} with your cupped hand.', order([['face', 'Eyes, face'], ['arms', 'Body'], ['hair', 'Hair'], ['towel', 'Towel']]) + after('Wrap {o} up right away, then pat {o} dry in all those little folds.')),
    oops(''),
    sec('{Do|Does} {s} need one every day?', 'No. Two or three a week is plenty, and more can dry {p} skin.', week([0, 3, 6])),
    gtk('Not a fan of the bath yet?', 'It happens. Go back to sponge baths for a week or two, then try again.', 'sad'));
  const bedbath = () => page('bedbath',
    top('Bedtime bath', 'Turn bath time into bedtime.', '{S} can’t tell time, but {s} can learn what comes next.', 'tub'),
    sec('Keep the same order each night.', 'That’s what tells {o} sleep is coming. Here’s one way it can go.', eve([['tub', 'A short, warm bath', 'Skip it some nights. Two or three a week is enough.'], [milk() === 'nurse' ? 'drop' : 'bottle', 'A quiet feed', 'Turn the lights down and keep your voice soft.'],
      ['book', 'A book or a song', 'Familiar stories and songs become part of {p} bedtime routine.'], ['crib', 'Into the crib', 'Lay {o} on {p} back, sleepy but awake, with nothing else in there.']])),
    headsup('And keep a hand on {o} in the water.', 'Never leave {o} alone, not even to grab a towel.', 'tub'));
  const bigtub = () => page('bigtub',
    top('Big tub', 'Is {s} ready for the big tub?', 'If {s} {sit|sits} steadily without your help, {s} {are|is}. Bring the duck.', 'bigtub'),
    sec('Set it up before {s} {get|gets} in.', 'Test the water on your wrist, and leave {p} towel within reach.', tag('care/show-bigtub', 'A hand on a non-slip mat under a few inches of water', [['A few inches of water', 40, 58, 't'], ['Non-slip mat', 60, 78, 'b']])),
    headsup('Stay within arm’s reach.', 'Babies can slip under without a sound. Forgot the towel? Take {o} with you.', 'hand'),
    sec('A few ways to avoid a slip.', '', rows([['seat', 'Skip the bath seat.', 'It looks easier, but it can tip over, and babies can slip out.'], ['thermo', 'Keep the faucet out of reach.', 'It’s shiny, so {s’ll} want it. Face {o} away, and turn the water off first.'], ['foot', 'If {s} {stand|stands} up, sit {o} back down.', 'Every single time. Wet tubs are slippery, even with a mat.']])),
    corner('From the tub to a towel.', 'Wrap {o} up fast, since wet babies get cold. Then dry {p} little folds.', 'towel'),
    oops(' and toys'));
  const skin = v => page('skin',
    top('Skin care', 'Less is more for {p} skin.', 'All those cute little bottles? {S} {don’t|doesn’t} need most of them.', 'cream'),
    sec('So this is {p} whole routine.', 'Too many baths or products can dry {p} skin out.', trio([['tub', 'Short baths', 'In plain, warm water'], ['towel', 'Gentle drying', 'Pat, don’t rub'], ['cream', 'Thick cream', 'With no fragrance']])),
    sec('Even so, you may see one of these.', '', rows(v ? [['snow', 'Dry patches', 'They show up after baths or in cold weather.', D('rash:eczema')], ['drop', 'A red chin', 'It’s usually from drool.', D('rash:drool')]]
      : [['foot', 'Peeling skin', 'Mostly on {p} hands and feet.', D('rash:peeling')], ['spots', 'Spots and marks', 'Most fade on their own.', D('rash:newborn')]])),
    help({ ped: ['a rash that cracks, oozes or spreads'], fever: 1 }));
  const ALLERGY = '{S} {have|has} trouble breathing or swallowing, a hoarse voice, swollen lips or tongue, or hives with vomiting, or {s’s} floppy.';
  const EPI = () => headsup('{Do|Does} {s} have an EpiPen?', 'For any 911 sign below, use it first. Then call right away.', 'med');
  const meals = () => page('meals',
    top('After meals', 'Dinner’s done. {S’s} wearing it.', 'Warm water and a soft cloth will do it. Soap can dry {p} skin.', 'bib'),
    sec('Wipe the spots where food hides.', 'Food left in there can make {p} skin sore. You’ll be amazed what you find.', shots([['care/spot-cheeks', '{P} chin', 'And both cheeks', 'A baby with food on the cheeks and chin'], ['care/spot-neck', '{P} neck', 'Down in the folds', 'The spot under a baby’s chin, by the bib'], ['care/spot-hand', '{P} hands', 'Between fingers', 'A baby’s hand holding squished food']])),
    gtk('Next time, try petroleum jelly first.', 'A thin layer helps when dinner is tomato, citrus or berries. They can irritate {p} skin.', 'cream'),
    sec('Still red? Check for an allergy.', 'It could be irritation, but here’s what to watch for.', pair(['Likely irritation', 'Flat, and only where food touched. It fades after you wipe.'], ['Maybe an allergy', 'Raised welts, swelling or vomiting, often within 2 hours.']), [['What hives look like', D('rash:hives')]]),
    EPI(),
    help({ ped: ['redness that comes back with the same food', 'a rash that cracks, oozes or spreads'], now: ['raised welts after eating'], fever: 1, em: ALLERGY }));
  // Two pages (Yarden's brief, Dec 28). Newborn answers the worries in order: layers, cold hands, clever features, crying, hats.
  // From 4 months it's the next chapter: clothes that let {o} move, a wriggly change, warmth during play, and shoes that can wait.
  // Sources: AAP, Dressing Your Newborn; Raising Children Network (floor, toy, no ties or drawstrings); AAP safe sleep (no hats).
  const SLEEPWEAR = ['What to wear for sleep', `openPage('chg:Sleep:safe');setTimeout(()=>{const c=document.querySelector('[data-sw=warm]');c&&c.scrollIntoView({block:'center'})},150)`];
  const COLDOUT = ['Going out in the cold', `openPage('chg:Out and about:d:cold')`];
  const three = l => `<div class="ck3">${l.map(([src, b, d, alt]) => `<div><img src="assets/${src}.jpg" alt="${F(alt)}" loading="lazy"><b>${F(b)}</b><small>${F(d)}</small></div>`).join('')}</div>`;
  const outfits = () => three([[S('wr-hot'), 'Over 75°F', 'Just the bodysuit', 'A short-sleeve baby bodysuit'], [S('wr-mild'), 'Comfy room', 'Footed pajamas on top', 'A baby bodysuit and footed pajamas'], [S('wr-cool'), 'Chilly', 'A sweater, plus a hat outside', 'A baby bodysuit, footed pajamas, a sweater and a hat']]);
  const clothes = () => page('clothes',
    hero('Clothes', 'How many layers does someone this little need?', `${stage() ? 'Young babies' : 'Newborns'} are still learning to regulate their temperature. Start with what you’re wearing, plus one light layer.`, outfits()),
    sec('{P} hands are cold. Should you add a\u00a0layer?', 'Little hands and feet often feel cooler than the rest of {p} body. Check {p} chest or the back of {p} neck instead.',
      tag(S('step-neck'), 'A hand feeling the back of a baby’s neck', [['Feel here', 43, 65, 'l']]) + both([['Hot or sweaty', 'Take a layer off.'], ['Cool', 'Add a layer.']])),
    sec('Baby clothes have some clever little features built in.', 'Skip anything with ties, though. They can catch near {p} neck.', wear([
      [S('cl-fold'), 'Shoulder folds', 'Stretch them to slide a messy bodysuit down.', 'Two hands stretching the shoulder folds of a baby bodysuit'],
      [S('cw-zip'), 'Two-way zips', 'Change {p} diaper without undressing {o} completely.', 'Footed pajamas unzipped from the bottom, showing a clean diaper'],
      [S('cw-cuff'), 'Fold-over cuffs', 'Cover {p} sharp little nails when you need to.', 'A parent folding a pajama cuff over a baby’s hand']])),
    sec('Why {do|does} {s} hate being changed?', 'The sudden change in temperature can bother {o}. Keep part of {p} body covered, and have {p} next outfit ready.',
      `<div class="hmedia"><img src="assets/${S('cl-sleeve')}.jpg?v=2" alt="A parent’s fingers guiding a baby’s hand out of a sleeve"><div><b>Try this with sleeves.</b><span>${F('Reach in through the cuff, hold {p} hand and slide the sleeve over it.')}</span></div></div>`),
    corner('{Do|Does} {s} need a hat, too?', 'Outside on chilly days, yes. Indoors, {s} generally {don’t|doesn’t} need one. Take it off when you come inside or put {o} down to sleep.', 'hat', [SLEEPWEAR, COLDOUT]));
  const clothesMove = () => page('clothesmove',
    hero('Clothes', '{P} wardrobe has a new\u00a0job.', `Now that {s’s} ${stage() < 3 ? 'reaching and learning to roll' : 'rolling, reaching and learning to move'}, what {s} {wear|wears} can make practicing those skills easier.`, `<div class="ckbig">${wear([
      [S('cw-feet'), 'Bare feet', 'More grip for pushing off.', 'A baby’s bare feet on a rug, pushing off'],
      [S('cw-stretch'), 'Stretchy clothes', 'Room to bend and move.', 'A smiling baby in stretchy leggings, holding both feet'],
      [S('cw-fit'), 'Less extra fabric', 'Nothing bunching up underneath {o}.', 'A baby on the floor on {p} tummy in a fitted one-piece']])}</div>`),
    sec('Remember when {s} just lay\u00a0there?', 'Getting dressed is a little more eventful now. Try changing {o} on the floor, give {o} something to hold and have {p} outfit ready before you start.', pic(S('cw-floor'), 'A baby lying on a mat holding a toy while a parent pulls {p} pants on, with a top ready beside {o}')),
    sec('Moving around can warm {o} up.', '{S} may need fewer layers during active play. Check {p} chest or neck rather than guessing from {p} hands.', outfits() + both([['Hot or sweaty', 'Take a layer off.'], ['Cool', 'Add a layer.']])),
    media('Those tiny shoes can wait.', 'care/tile-shoes', 'A pair of tiny baby shoes', 'Cute? Absolutely. Necessary? Not yet.', 'Bare feet are great for practicing movement on safe, warm surfaces.', [['When {s’ll} need shoes', D('p:feet')], SLEEPWEAR, COLDOUT]));
  const nails = () => page('nails',
    top('Nails', '{P} nails are tiny, but sharp.', 'Scratches on {p} face? That’s why you’ll trim them once or twice a week.', 'clippers'),
    sec('Make it easier on yourself.', 'It’s much simpler when those little fingers aren’t moving.', trio([['moon', '{S’s} asleep', 'Try after a feed'], ['sun', 'Good light', 'So you can see'], ['arms', 'A helper', 'To hold {p} hand']])),
    sec('Then, just the white part.', 'Press {p} fingertip back a little, so you only catch the nail.', tag(S('show-nails'), 'Clippers at the white tip of a baby’s nail, with the fingertip pressed back', [['Press the skin back', 42, 62, 'b'], ['Clip the white part', 51, 55, 't']])),
    sec('Fingers and toes are different.', '', both([['Fingernails', 'Follow the curve of {p} finger.'], ['Toenails', 'Cut straight across.']]) + after('Nervous about clippers? A file takes longer, but it’s much gentler.')),
    headsup('Either way, don’t bite them.', 'Biting {p} nails may seem easier, but germs from your mouth can cause an infection.', 'lips2'),
    corner('And if you nick {o}, it’s okay.', 'It happens a lot. Press a clean cloth on it. Skip the bandage, since {s} could choke on it.', 'heart'));
  const gums = () => page('gums',
    hero('Teeth', 'No teeth yet? Wipe {p} gums.', 'It keeps {p} mouth clean, and gets {o} used to you being in there.', tag('care/show-gums', 'A parent wiping a baby’s gums with a cloth on one finger', [['Wet cloth', 54, 61, 'l']])),
    sec('Just a finger and a wet cloth.', '{S} {don’t|doesn’t} need toothpaste yet.', seq([['cloth', 'Wrap it', 'Around one finger'], ['face', 'Rub gently', 'Along the top and bottom'], ['moon', 'Do it again', 'Morning and night is great']])),
    headsup('While you’re in there, look for white patches.', 'Milk wipes off. If it doesn’t, it may be thrush, a yeast infection. Call {p} pediatrician.', 'face'),
    corner('Then one day, a tooth!', 'The first tooth often comes around 6 months. That’s when you swap the cloth for a brush.', 'tooth', [['How to brush {p} first tooth', D('p:brush')]]));
  const teething = () => page('teething',
    hero('Teething', 'Is a tooth on the way?', 'Everything going straight in {p} mouth is one clue. So are drool and shorter, fussier feeds.', tag('care/look-teething', 'A baby chewing on a teething ring held in both hands', [['Lots of chewing', 53, 62, 'l']])),
    sec('What feels good on sore gums?', 'Anything cool. Stay with {o} while {s} {chew|chews}.', rows([['cloth', 'A cold, damp washcloth', 'Chill it in the fridge, not the freezer.'], ['ring', 'A solid teether', 'Keep two, and swap when one warms up. Skip ones filled with liquid.'], ...(mo() >= 6 ? [['bowl', 'Cool sips of water', 'From {p} cup.']] : [])])),
    media('Try a gum massage before feeds.', 'care/show-gums', 'A parent rubbing a baby’s gums with a cloth-wrapped finger', 'It takes the edge off.', 'Sore gums can make {o} fussy at feeds. Use a clean finger or wet gauze.'),
    sec('Having a particularly rough night?', 'Not every hard night is teething.', pair(['Ask about pain relief', '{P} pediatrician can tell you what’s safe at {p} age.'], ['Skip gels and necklaces', 'Numbing gels can harm babies, and necklaces can choke them.'])),
    corner('Drool can irritate {p} chin.', 'Pat it dry, and swap out damp bibs through the day.', 'drop', [['How to prevent drool rash', D('rash:drool')]]),
    gtk('Teething won’t cause fever.', 'If {p} temperature is 100.4°F or higher, something else is going on.', 'thermo', [['How to check for a fever', H('sick-fever')]]),
    media('And then you’ll spot that first tooth!', 'timeline/tooth', 'A smiling baby with two tiny bottom teeth', 'Take a photo.', 'Then find {o} a toothbrush. Even one tooth can get a cavity.', [['How to brush {p} first tooth', D('p:brush')]]),
    sec('Still no tooth?', 'Many come between 6 and 12 months, and some later. Ask at a checkup if there’s none by 18 months.'),
    help({ ped: ['diarrhea', 'very fussy or not feeding'], fever: 1 }));
  const brush = () => page('brush',
    hero('First tooth', 'How do I reach that tiny tooth?', 'You only need a soft brush and a rice-grain smear of fluoride toothpaste.', tag('care/cl-brush', 'A dad brushing a baby’s first teeth, with the baby on his lap holding a second toothbrush', [])),
    sec('Here’s how to reach it.', '', rows([['arms', 'Sit {o} on your lap.', '{P} head can rest against your chest.'], ['brush', 'Gently brush all sides.', 'Use a soft baby toothbrush.'], ['cloth', 'Then wipe {p} mouth.', 'No need to rinse. It’s fine to swallow that little bit.']])),
    gtk('Too wriggly?', 'Give {o} a second toothbrush to hold while you brush.', 'brush'),
    corner('Brush every morning and night.', 'Cavities can start with the very first tooth. At night, wait until {s’s} done with milk.', 'moon'),
    headsup('Fell asleep during feeding?', 'Milk on {p} teeth all night can cause cavities. Feed a little earlier, then brush.', 'bottle'),
    corner('Time for one more first.', 'Book a dentist visit once that tooth comes in, and by {p} first birthday.', 'cal'));
  const sunHelp = () => help({ ped: ['any sunburn before age 1'], em: '{S’s} hot, floppy or hard to wake. While you wait, move {o} to shade and cool {p} skin with water.' });
  const shade = () => page('shade',
    top('Sun', 'Stick to the shade.', '{P} skin burns fast, so keep {o} out of direct sun until 6 months.', 'sun'),
    sec('Go out early or late in the day.', 'The sun is weaker then, but {s} still {need|needs} shade.', bar([[0, 'Better', 'Before 10 am'], [2, 'Strongest', '10 am to 4 pm'], [0, 'Better', 'After 4 pm']])),
    corner('Light layers and a hat.', 'Long, loose sleeves and a wide-brim hat keep the sun off without making {o} hot.', 'shirt'),
    sec('Don’t cover {p} stroller.', 'It looks cozy, but it traps heat, even on a mild day. The canopy does the job.', shots([['outings/shade-before', 'Blanket', 'Hot air can’t get out', 'A stroller covered with a blanket'], ['outings/shade-after', 'Canopy', 'Lets air through', 'A stroller with its canopy up']])),
    corner('No shade? A little sunscreen is okay.', 'Put it on small spots, like {p} face and hands.', 'block'),
    sunHelp());
  const sunscreen = () => page('sunscreen',
    top('Sun', '{S} can wear sunscreen now.', 'From 6 months, use it on skin that {p} clothes and hat don’t cover.', 'sunscreen'),
    corner('Look for SPF 30 or higher.', 'It should say “broad-spectrum,” too. Ones with zinc oxide are gentlest.', 'block'),
    sec('Put it on before you head out.', 'Sunscreen needs a little time to work, and it wears off while you’re out.', bar([[1, 'Before', '15 to 30 minutes ahead'], [0, 'Outside', 'Again every 2 hours'], [0, 'After', 'Water or lots of sweat']])),
    sec('Cover the spots everyone forgets.', 'Do all {p} bare skin, then check these.', trio([['ear', '{P} ears', 'Especially the tops'], ['shirt', '{P} neck', 'The back of it'], ['foot', '{P} feet', 'The tops']])),
    corner('And still stick to the shade.', 'Sunscreen is the backup. Shade and a wide-brim hat do most of the work.', 'sun'),
    sunHelp());
  const pacifier = () => page('pacifier',
    hero('Pacifier', 'Is a pacifier okay?', /nurse|both/.test(milk()) ? 'Yes, and it lowers SIDS risk at sleep. Start once nursing’s going well, after a feed.' : 'Yes, and it lowers SIDS risk at sleep. Offer it after a feed, never instead of one.', pic('care/look-paci', 'A baby asleep with a pacifier', '50% 0%')),
    sec('What makes one safe?', 'One solid piece, with a shield too wide to swallow. A bottle nipple isn’t a safe swap.', photo(S('paci-safe'), 'A one-piece silicone pacifier with a wide shield', [['One solid piece', 52, 64, 'b'], ['Wide shield', 67, 45, 'r']])),
    sec('And keep it plain.', '', both([['No strings or clips', 'Never put it around {p} neck or tie it to the crib.'], ['No dipping', 'Especially in honey, which isn’t safe before age 1.']])),
    corner('If it falls out, let it be.', 'You don’t need to put it back while {s’s} asleep. And some babies never want one, which is fine, too.', 'moon'),
    sec('What if it hits the floor?', 'How you clean it depends on {p} age.', zones([['Before 6 months', 'Boil it, or use the dishwasher'], ['6 months and up', 'Soap and water is fine']])),
    headsup('While you’re washing it, look for tears.', 'A loose piece could choke {o}. Replace it as soon as you see one.', 'magnify'));
  const feet = () => page('feet',
    hero('Shoes', 'When {do|does} {s} need real shoes?', 'Not until {s’s} walking outside. Bare feet let {o} feel the floor, and that helps {o} balance.', tag('care/feet-bare', 'A baby’s bare feet on a wooden floor, with a tiny pair of shoes beside them', [])),
    corner('Got slippery floors?', 'Try non‑slip socks, so {p} toes can still do their thing.', 'floor'),
    sec('Once {s} {walk|walks} outside, buy a pair.', 'Feet grow fast, so check the fit every month or two while {s’s} standing.', shots([['care/feet-shoes', 'Soft soles', 'They bend with {p} foot', 'A toddler walking outdoors in soft shoes'], ['care/feet-fit', 'Room to grow', 'A finger’s width at the toe', 'A hand pressing the toe of a shoe']])),
    headsup('And skip the baby walker.', 'The ones with wheels lead to falls, and they don’t help {o} learn to walk.', 'bolt'));
  const after1 = () => page('after1',
    top('After age 1', 'Look how far you’ve both come.', 'You could do most of this in your sleep now. {P} teeth are what’s new.', 'tooth'),
    sec('{P} teeth need a little more now.', '', rows([['brush', 'Brush them twice a day.', 'Still just a grain of rice of fluoride toothpaste.'], ['cal', 'Book a dentist visit.', 'If {s} {haven’t|hasn’t} been yet, now’s the time.'], ['tooth', 'Expect big back teeth.', 'They often come in by 18 months.']])),
    corner('Make brushing a team job.', 'Let {o} have a turn first, then you finish the job.', 'hand'),
    gtk('But baths can stay just as they are.', 'About 3 a week is still plenty. More can dry {p} skin.', 'tub'));

  /* ---------- Is that normal? ---------- */
  /* Modeled on the Health guides (Yarden, Dec 23): what am I seeing? → what's going on, and why → is it okay? → what to do → When to get help, ALWAYS last.
     Each heading carries the thought from the one before, and mixes statements with the odd real question. Inside the cards, keep it quick to scan:
     side-by-side tiles, icon rows, photos. Always explain what it is. If something can't wait, it goes in the note under the top picture. */
  // How yellow goes: up for a few days, then down. Peak at days 3–5 is AAP; "still yellow after 2 weeks" is in When to get help.
  const fade = () => `<svg class="fin-curve" viewBox="0 0 326 152" role="img" aria-label="Yellow builds after birth, peaks around days 3 to 5, then fades by about 2 weeks"><defs><linearGradient id="ylw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c94c"/><stop offset="1" stop-color="#fdf3cf"/></linearGradient></defs>
    <path d="M6 96C46 96 66 20 112 20S196 92 320 95V100H6Z" fill="url(#ylw)"/><path d="M6 96C46 96 66 20 112 20S196 92 320 95" fill="none" stroke="#17697a"/><path d="M6 100H320" stroke="#c9dde5"/><circle cx="112" cy="20" r="6" fill="#fff" stroke="#17697a"/>
    <g font-family="Figtree,sans-serif" font-size="15" font-weight="700" fill="#191c20"><text x="6" y="123">Birth</text><text x="112" y="123" text-anchor="middle">Days 3–5</text><text x="320" y="123" text-anchor="end">2 weeks</text></g>
    <g font-family="Figtree,sans-serif" font-size="14" fill="#55605a"><text x="112" y="142" text-anchor="middle">Most yellow</text><text x="320" y="142" text-anchor="end">Mostly gone</text></g></svg>`;
  const yellow = () => page('yellow',
    hero('Yellow skin', 'Does {p} skin look yellow?', 'It’s called jaundice, and it’s very common in newborns.', `<div class="hviz">${shots([[S('yl-skin'), 'Yellow skin', 'It shows on {p} face first', 'A newborn with a yellow tint to {p} nose and cheeks'], [S('yl-dark'), 'Yellow eyes', 'Easier to see on darker skin', 'A newborn with yellow in the whites of {p} eyes']])}</div>`),
    sec('It may get yellower before it fades.', 'Yellow comes from bilirubin, a substance in the blood. {P} liver is still learning to clear it.', fade()),
    sec('Not sure? Try this by a window.', 'Yellow is easier to spot in daylight. On darker skin, check {p} eyes and gums.', `<div class="fin-sq">${shots([[S('yl-press'), '1. Press {p} nose', 'Gently, for a second', 'A fingertip pressing the tip of a newborn’s nose beside a window'], [S('yl-look'), '2. Let go and look', 'Is that spot yellow?', 'The same newborn after the finger lifts, with a pale yellow spot on the nose']])}</div>`),
    sec('Feeding {o} often helps it clear.', 'The yellow leaves in {p} poop, so more milk moves it out.', `<div class="fin-flow">${[['bottle', 'More milk'], ['diaper', 'More poop'], ['face', 'Less yellow']].map(([k, t]) => `<div><span class="fin-disc">${A[k]}</span><b>${t}</b></div>`).join('<i>→</i>')}</div>`),
    gtk('Still go to {p} checkup.', 'Even if it fades, only a test can tell how serious it is.', 'cal'),
    help({ ped: ['yellow eyes', 'yellow spreading to {p} belly, arms or legs', 'still yellow after 2 weeks'], now: ['any yellow in the first 24 hours', 'yellow and very sleepy or not feeding', 'pale, chalky poop'] }));
  const breaths = () => { const up = (x, w, h) => `q${w / 2} ${-h} ${w} 0`; let d = 'M10 62'; for (let i = 0; i < 3; i++) d += up(0, 28, 60); d += 'h72'; for (let i = 0; i < 6; i++) d += up(0, 16, 52);
    return `<div class="hviz"><svg class="hckart" viewBox="0 0 302 104" role="img" aria-label="Regular breaths, a short pause, then quick breaths"><path d="${d}" fill="none" stroke="#17697a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Figtree,sans-serif" font-size="14" font-weight="700" fill="#17697a" text-anchor="middle"><text x="52" y="90">Breaths</text><text x="130" y="90">A pause</text><text x="222" y="90">Quick breaths</text></g></svg></div>`; };
  const breathing = () => page('breathing',
    hero('Breathing', 'Did {p} breathing just pause?', 'A 5–10 second pause, then quick breaths, is common. It’s called periodic breathing.', breaths()),
    corner('{S’s} still finding {p} rhythm.', 'Short pauses are most common in active sleep. They fade by about 6 months.', 'moon'),
    sec('How long is too long?', 'Look at {p} lips first. Blue or gray? Call 911. If not, count the pause.', pair(['A normal pause', 'Under 10 seconds. {P} lips and skin keep their usual color.'], ['Get help', 'Over 10 seconds, or {p} lips look blue or gray.'])),
    gtk('You don’t have to stay up.', 'Normal pauses don’t need you. Lay {o} on {p} back in an empty crib, and get some rest.', 'crib'),
    help({ ped: ['pauses that still happen after 6 months', 'snoring with long pauses'], now: ['a pause longer than 10 seconds'], em: '{S} won’t wake, {s’s} blue or gray, or {s’s} only gasping. If {s’s} not breathing normally, start CPR.', links: [['Infant CPR, step by step', H('cpr')]] }));
  const quirks = () => page('quirks',
    top('Hiccups and sneezes', 'Bless {o}. Again.', 'Hiccups, sneezes and sudden jolts are normal in the first months.', 'sniff'),
    sec('Everything’s new to {p} body.', '', rows([['sniff', 'Sneezes clear {p} nose.', 'It’s not always a cold.'], ['bottle', 'Hiccups often come after feeds.', 'They pass on their own.'], ['arms', 'Jolts are a startle.', '{P} arms fling out, often after a loud noise.']])),
    sec('A startle, or something else?', 'Try holding {p} arm still.', pair(['A normal startle', 'One quick jump, then it’s over.'], ['Get help', 'The jerking keeps going, even when you hold {p} arm.'])),
    gtk('Jolting awake? Swaddle {o}.', 'It keeps {p} arms from flinging out. Stop as soon as {s} {try|tries} to roll.', 'moon'),
    help({ ped: ['sneezing with a cough', 'trouble feeding'], fever: 1, em: 'It could be a seizure: jerking that repeats in a rhythm, a stiff body, or {s} {don’t|doesn’t} respond to you.' }));
  const swelling = () => page('swelling',
    top('Swelling', 'A little swelling on {p} chest?', 'It’s from pregnancy hormones, and it happens in boys and girls.', 'heart'),
    sec('Those hormones also cause these.', 'They passed to {o} before birth, and they take a few weeks to wear off.', trio([['spots', 'A firm lump', 'Under a nipple'], ['drop', 'Milky fluid', 'A drop from a nipple'], ['diaper', 'Swelling', 'Labia or scrotum']])),
    gtk('It’ll go down by itself.', 'It’s tempting to squeeze or massage it, but that can irritate it.', 'hand'),
    help({ ped: ['breast skin that’s red, hot or tender'], fever: 1 }));
  const eyes = () => page('eyes',
    top('Eyes', 'Got a sticky or watery eye?', 'It’s often a blocked tear duct. Tears can’t drain, so they pool.', 'eye'),
    sec('Is it blocked, or infected?', 'Look at the color of the goop, and at {p} eyelid.', pair(['Likely blocked', 'Watery, not red. A little crust after sleep.'], ['Maybe infected', 'A red, swollen lid, or yellow-green goo.'])),
    sec('Here’s how to clean it.', 'Wipe from {p} nose outward, with warm water and a new cotton ball each time.', pic('care/look-eyes', 'A cotton ball at the inner corner of a baby’s eye', '50% 40%')),
    gtk('Most clear up by age 1.', 'A gentle massage can help open the duct. Ask {p} pediatrician to show you.', 'steth'),
    help({ ped: ['a red, swollen eyelid', 'yellow-green goo', 'a red lump by the inner corner of {p} eye'], now: mo() < 1 ? ['a red eye with goo in the first 2 weeks'] : [], fever: 1 }));
  const nose = () => page('nose',
    top('Stuffy nose', 'What’s with the noisy nose?', 'It’s tiny, and {s} {breathe|breathes} through it. Even a little mucus sounds like a lot.', 'sniff'),
    sec('Does it need clearing?', '', both([['Leave it', '{S’s} feeding well and breathing comfortably.'], ['Clear it', '{S’s} too stuffy to feed easily.']])),
    flow('Here’s how to clear it.', 'Do it right before a feed. {S} won’t like it, but it’s quick.', [['care/look-nose', 'Put 2 saline drops in each side.', 'Saline is salt water, sold at drugstores. Wait a minute.', 0, 'Saline drops going into a baby’s nose'],
      [S('ns-bulb'), 'Squeeze first, then place the tip.', 'Rest it just inside {p} nostril. Let go slowly to pull the mucus out.', 1, 'A parent squeezing a bulb syringe with its tip at a baby’s nostril'],
      ['', 'Feed {o} right away.', 'It’s easiest while {p} nose is clear.']]),
    help({ ped: ['still too stuffy to feed'], now: ['fast breathing'], fever: 1, em: '{S’s} working hard to breathe: ribs pulling in, grunting, or blue lips.' }));
  const HEAR = [[['bolt', '{S} {startle|startles} at a loud noise.'], ['heart', '{S} {calm|calms} at your voice.']], [['bolt', '{S} {startle|startles} at a loud noise.'], ['chat', '{S} {start|starts} turning to your voice.']],
    [['ear', '{S} {turn|turns} toward a new sound.'], ['chat', '{S} {make|makes} sounds back to you.']], [['ear', '{S} {turn|turns} when you say {p} name.'], ['chat', '{S} {babble|babbles} “mamama” or “dadada.”']]];
  const hearing = v => page('hearing',
    top('Hearing', 'Can {s} hear me?', 'Most babies can. Watch what {s} {do|does} when there’s a sound.', 'ear'),
    sec('These are good signs.', '', duo(HEAR[v])),
    v ? corner('Keep talking to {o} all day.', 'Hearing you talk helps {o} learn sounds. Worried? Bring it up at {p} next checkup.', 'chat') : corner('Did {s} pass the hospital hearing test?', 'Ask if you’re not sure. If {s} didn’t, {s} {need|needs} another one by 1 month.', 'pen'),
    help({ ped: v < 2 ? ['no startle at loud noises', 'not turning to sounds by 4 months'] : v < 3 ? ['not turning toward sounds', 'only noticing you once {s} {see|sees} you'] : ['not turning toward sounds', 'no “mama” or “dada” by 15 months'] }));
  // Two photos of the same head from above, so the flat side is easy to spot.
  const heads = () => `<div class="hviz ckheads">${shots([[S('hd-even'), 'Even', 'Round on both sides', 'A baby’s head from above, evenly round'], [S('hd-flat'), 'Flat on one side', 'Flatter along one side of the back', 'A baby’s head from above, flat at the back on one side']])}</div>`;
  const headShape = v => page('head',
    hero('Head shape', 'Is {p} head flat on one side?', 'Stand behind {o} and look straight down. {P} soft head flattens where it rests the most.', heads()),
    sec('Here’s how to take the pressure off.', '', rows([['tummy', 'Do more tummy time.', v < 2 ? 'Build up to 15–30 minutes a day by 7 weeks.' : 'Several times a day, about an hour in total.'], ['crib', 'Switch ends in the crib.', 'Lay {p} head where {p} feet were last night.'], ['seat', 'Spend less time in seats.', 'Car seats and swings press on the same spot.'], ['moon', 'Still put {o} to sleep on {p} back.', 'It’s the safest way, even with a flat spot.']])),
    gtk('A bald patch is normal, too.', '{P} hair rubs off where {p} head rests. It grows back.', 'heart'),
    help({ ped: ['a flat spot that’s getting worse', 'a head always turned one way', 'ears that look uneven', 'a ridge along {p} skull'] }));
  const belly = () => page('belly',
    hero('Belly button', 'An outie belly button?', 'It’s often a hernia, a small gap in {p} tummy muscles. Most close on their own.', pic('care/look-belly', 'A soft bulge at a baby’s belly button', '50% 45%')),
    sec('How do you know it’s okay?', 'Feel it once {s’s} calm. Crying makes it pop out more.', pair(['Can wait for a visit', 'It’s soft, and it goes back in.'], ['Call right away', 'It’s hard, swollen or tender, or it won’t go back in.'])),
    sec('Let it close on its own.', '', rows([['hand', 'Don’t tape a coin on it.', 'You may hear that one a lot. It doesn’t help, and can cause a rash.'], ['steth', 'Show it to {p} pediatrician.', 'The next visit is fine if it’s soft.']])),
    help({ ped: ['a bulge that keeps getting bigger'], now: ['a bulge that’s hard, swollen or tender', 'a bulge that won’t go back in', 'vomiting along with the bulge'] }));
  const crossing = v => page('crossing',
    hero('Eyes', v < 2 ? 'Are {p} eyes crossed?' : 'Are {p} eyes still crossing?', v < 2 ? 'Now and then is normal before 4 months. {P} eyes are learning to work together.' : 'By about 4 months, eyes usually move together. It’s time to get them checked.', pic('care/look-crossing', 'A baby with one eye drifting', '50% 35%')),
    v < 2 ? sec('How often does it happen?', '', pair(['Usually fine', 'It happens now and then, often when {s’s} tired.'], ['Worth a call', 'It’s all the time, or {s} {don’t|doesn’t} look at your face.'])) + corner('They may only look crossed.', 'Wide skin over the bridge of {p} nose can make straight eyes look that way.', 'eye')
      : sec('Watch for these.', '', duo([['eye', 'A turned eye', 'In or out, and it happens often'], ['hair', 'A tilted head', 'To look at things']])),
    gtk('Try to catch it on camera.', 'It never seems to happen at the checkup, so bring a photo or video.', 'cam'),
    help({ ped: [v < 2 ? 'crossing all the time' : 'crossing that happens often', 'not looking at your face'], now: ['a white or cloudy pupil, even if you only see it in a photo'] }));
  const dot = ([c, b, d]) => `<div><i style="background:${c}"></i><b>${F(b)}</b>${d ? `<small>${F(d)}</small>` : ''}</div>`;
  // How often follows how the family feeds and the baby's age (AAP: breastfed babies poop more at first, then may go days between).
  const often = v => { const m = milk(), f = m === 'formula', b = m === 'both';
    if (v === 0) return corner('How often should {s} go?', f ? 'Many formula-fed newborns poop once a day or more. Wet diapers count, too.' : 'Breastfed newborns often poop 3 or more times a day from day 5. Count wet ones, too.', 'cal');
    if (v < 3) return f ? corner('How often should {s} go?', 'Most days. With formula, {s} may skip a day or two. That’s fine, as long as it’s soft.', 'cal')
      : b ? corner('How often should {s} go?', 'The more breast milk {s} {have|has}, the longer {s} can go between poops. It should still be soft.', 'cal')
        : corner('How often should {s} go?', 'With breast milk, some babies go a week. That’s fine, as long as it’s soft.', 'cal');
    return corner('Solids change it, too.', '{P} poop gets thicker and smellier. You may even spot bits of dinner.', 'bowl'); };
  const poop = v => page('poop',
    hero('Poop', 'Is {p} poop a normal color?', 'Color mostly comes from what {s} {eat|eats}, and how fast it moves through.', `<div class="hviz"><div class="ckcol${v ? '' : ' n6'}"><p class="ckcap">These are normal</p>${[...(v ? [] : [['#2b2522', 'Black', 'First few days']]), ['#e3b23c', 'Yellow', v || milk() === 'formula' ? '' : 'Or seedy'], ['#7d8b3f', 'Green', ''], ['#c9a36b', 'Tan', ''], ['#7a5230', 'Brown', ''], ['#d98232', 'Orange', '']].map(dot).join('')}</div>${v ? '' : after('Black, sticky first poops turn yellow, green or tan by day 5.')}<div class="ckcol n3"><p class="ckcap act">These need a call</p>${[['#ece7dc', 'White or gray', 'Right away'], ['#2b2522', 'Black', v ? 'Any time' : 'After day 5'], ['#a8382c', 'Red', 'Or streaks']].map(dot).join('')}</div></div>`),
    often(v),
    sec('Grunting is normal. Hard poop isn’t.', v < 2 ? '{S’s} learning to push and relax at the same time, so it can look like a lot of work.' : 'Constipation is about how poop feels, not how hard {s} {push|pushes}.', pair(['Soft poop', 'It’s fine, even with a red face and straining.'], ['Hard, dry pebbles', 'That’s constipation. Call {p} pediatrician.'])),
    sec('If it’s hard, here’s what helps.', '', duo([['arms', 'Bicycle {p} legs', 'It helps move gas along'], v < 3 ? ['bottle', 'Feed as usual', 'Milk keeps {p} poop soft'] : ['bowl', 'Pears, prunes, peaches', 'They help soften hard poop']])),
    help({ ped: [v ? 'hard, pebble-like poop' : milk() === 'formula' ? 'under 1 poop a day after day 5' : 'under 3 poops a day after day 5', v ? 'black poop' : 'black poop after day 5', 'blood in {p} poop'], now: ['white or chalky poop', 'watery poop and no wet diaper in 6–8 hours'] }));

  /* ---------- Rashes ---------- */
  // Diaper rash or yeast: where the red sits is what tells them apart, so it's drawn on a diaper.
  const two = () => { const base = '<path d="M10 14h100v18c-20 4-32 22-34 44H44C42 54 30 36 10 32Z" fill="#fff" stroke="#17697a" stroke-width="2.6" stroke-linejoin="round"/>';
    const box = (b, t, d) => `<div class="t ckdp"><svg viewBox="0 0 120 88" aria-hidden="true">${base}${b}</svg><b>${F(t)}</b><small>${F(d)}</small></div>`;
    return `<div class="hviz"><div class="hshots n2">${box('<path d="M42 24q18-6 36 0c2 18-6 38-18 42-12-4-20-24-18-42Z" fill="#e79a88"/>', 'Irritation', 'Red where the diaper rubs. Skin folds are clear.')}${box('<path d="M22 31c14 6 22 20 24 40M98 31c-14 6-22 20-24 40" fill="none" stroke="#cf4a3b" stroke-width="9" stroke-linecap="round"/><g fill="#cf4a3b"><circle cx="40" cy="30" r="2.4"/><circle cx="50" cy="40" r="2.4"/><circle cx="54" cy="56" r="2.4"/><circle cx="80" cy="30" r="2.4"/><circle cx="70" cy="40" r="2.4"/><circle cx="66" cy="56" r="2.4"/></g>', 'Yeast', 'Bright red in the folds, with small spots around.')}</div></div>`; };
  const RASH = {
    diaper: () => [hero('Diaper rash', 'Is it irritation or yeast?', 'Look at where the rash is. On darker skin, it can look darker or purple instead of red.', two()),
      corner('It’s usually a damp diaper.', 'Pee and poop sit against {p} skin, and the diaper rubs. Most babies get it at some point.', 'diaper'),
      sec('Here’s how to clear it up.', 'Irritation usually heals in 2–3 days.', quad([['diaper', 'Change {o} often', 'Pee and poop sting {p} skin'], ['drop', 'Clean with water', 'Or fragrance-free wipes'], ['sun', 'Air it out', 'A few minutes on a towel, no diaper'], ['cream', 'Diaper cream', 'A thick layer, with zinc to keep skin dry']])),
      corner('Still there after 3 days?', 'It may be yeast, which needs a different cream.', 'clock', [['How to treat yeast', D('rash:yeast')]]),
      help({ ped: ['no better in 2–3 days', 'blisters or pus', 'bright red skin folds'], fever: 1 })],
    yeast: () => [hero('Yeast rash', 'Could {p} rash be yeast?', 'If diaper cream isn’t working after a few days, it may be. Look at the folds.', two()),
      corner('Yeast loves damp diapers.', 'That’s why it’s so common. It isn’t anything you did.', 'diaper'),
      sec('It needs a different cream.', 'Regular diaper cream won’t clear yeast. Ask {p} pediatrician which antifungal cream to use.', seq([['med', 'Antifungal', 'It goes on first'], ['cream', 'Diaper cream', 'A layer on top'], ['diaper', 'Fresh diaper', 'After a little air']]), [['Skin folds clear? Treat diaper rash', D('rash:diaper')]]),
      help({ ped: ['no better after a few days of antifungal cream'], fever: 1 })],
    peeling: () => [hero('Peeling skin', 'Why is {p} skin peeling?', 'It’s still getting used to the air, mostly on {p} hands and feet. It shouldn’t crack or hurt.', pic('care/rash-peeling', 'Dry, flaky skin on a newborn’s foot')),
      corner('You can skip the lotion.', 'Short baths in plain water are enough. If {p} skin cracks, use a fragrance-free cream.', 'cream'),
      notq('Does it keep coming back?', 'care/rash-eczema', 'It may be eczema.', 'Those patches are rough and itchy.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['cracked or bleeding skin', 'still dry after a month'] })],
    eczema: () => [hero('Eczema', 'Is it eczema or dry skin?', 'It may be eczema if it’s rough and itchy, and it comes and goes.', pic('care/rash-eczema', 'Dry, rough patches on a baby’s cheek')),
      sec('Check where they show up.', '', both([['{P} cheeks, arms and legs', 'It itches, so {s} may rub or scratch there.'], ['A different color', 'On darker skin, it can look brown, purple or gray.']])),
      sec('The trick is keeping {p} skin moist.', 'Dry skin makes eczema itchier, so try these every day.', rows([['tub', 'Keep baths short and lukewarm.', 'Hot water dries {p} skin.'], ['cream', 'Put on thick cream after a bath.', 'Do it while {p} skin is damp, at least once a day.'], ['soap', 'Go fragrance-free.', 'That means soap and laundry detergent, too.']])),
      notq('Is it only on {p} chin?', 'care/rash-drool', 'It may be drool rash.', 'It stays where drool touches {p} skin.', 'rash:drool', 'What drool rash looks like'),
      help({ ped: ['cracked or oozing patches', 'itching that cream doesn’t help'], now: ['yellow crusts, pus or painful blisters'], fever: 1 })],
    newborn: () => [hero('Newborn marks', 'What are these marks?', 'Most newborns have a few. Here are the names you may hear at {p} checkup.', `<div class="hviz">${shots([['care/rash-newborn', 'Milia', 'Tiny white dots on the face', 'Tiny white dots on a newborn’s nose'], ['care/mark-stork', 'Stork bites', 'Pink marks that darken when {s} {cry|cries}', 'Pink patches on a newborn’s eyelids']])}</div>`),
      sec('Blue-gray marks are common, too.', 'These “slate gray nevi” fade over years. New, or not sure? Ask, since a bruise needs checking.', pic(S('mk-slate'), 'A flat blue-gray patch on the back of a baby’s shoulder', '50% 45%')),
      corner('Most marks just fade.', 'You don’t need creams or scrubbing. They do best left alone.', 'hand'),
      notq('Seeing little bumps instead?', 'care/rash-acne', 'It may be baby acne.', 'It starts around 2–4 weeks.', 'rash:acne', 'What baby acne looks like'),
      help({ ped: ['a mark that’s raised, bleeds or grows fast', 'a bruise you can’t explain'] })],
    acne: () => [hero('Baby acne', 'Pimples? Already?', 'It’s baby acne. It shows up around 2–4 weeks and clears by 4–6 months.', pic('care/rash-acne', 'Small bumps on a baby’s cheeks')),
      corner('It bothers you more than {o}.', 'It doesn’t itch. It may just look redder when {s’s} warm or fussy.', 'face'),
      sec('The hard part is leaving it alone.', 'Baby acne clears by itself. Creams and oils can make it worse.', trio([['drop', 'Wash gently', 'Water, once a day'], ['hand', 'Hands off', 'Don’t squeeze'], ['cream', 'Skip creams', 'And acne products']])),
      notq('Are the bumps on {p} neck, too?', 'care/rash-heat', 'It may be heat rash.', 'Those bumps show up where {s} {sweat|sweats}.', 'rash:heat', 'What heat rash looks like'),
      help({ ped: ['bumps filled with pus', 'not fading by 6 months old'], fever: 1 })],
    cradle: () => [hero('Cradle cap', 'Why is {p} scalp so flaky?', 'It’s cradle cap. You didn’t cause it, and it usually clears by {p} first birthday.', pic('care/rash-cradle', 'Greasy, yellow flakes on a baby’s scalp')),
      corner('It’s not always just {p} scalp.', '{P} eyebrows and ears can flake, too. It shouldn’t itch or bother {o}.', 'ear'),
      sec('Here’s how to lift the flakes.', 'It’s tempting to pick, but that can make {p} scalp sore.', seq([['oil', 'Loosen', 'Petroleum jelly or mineral oil'], ['brush', 'Brush', 'Gently, with a soft brush'], ['soap', 'Shampoo', 'Get all the oil out']])),
      notq('Is it dry and itchy instead?', 'care/rash-eczema', 'It may be eczema.', 'Those patches are rough, not greasy.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['flakes that spread to {p} face or body', 'a red, weepy or itchy scalp', 'pus bumps'] })],
    heat: () => [hero('Heat rash', 'Did {s} get too warm?', 'Heat rash comes from sweat. It fades a day or two after {s} {cool|cools} down.', pic('care/rash-heat', 'Tiny red bumps on a baby’s neck and chest')),
      sec('Look where sweat gets trapped.', '', trio([['shirt', '{P} neck', 'Under the chin'], ['heart', '{P} chest', 'Under layers'], ['arms', '{P} folds', 'Arms and legs']])),
      sec('Then, help {o} cool off.', '', rows([['sun', 'Find some shade.', 'Or a cooler room.'], ['shirt', 'Take off a layer.', 'That’s often all it takes.'], ['cream', 'Skip the cream.', 'It traps heat in, which makes the rash worse.']]), [['How many layers does {s} need?', D('t:clothes:0')]]),
      mo() < 6 ? notq('Are the bumps on {p} cheeks?', 'care/rash-acne', 'It may be baby acne.', 'Those bumps are on the cheeks and nose.', 'rash:acne', 'What baby acne looks like') : '',
      help({ ped: ['not gone in 3 days', 'bumps filled with pus'], fever: 1 })],
    drool: () => [hero('Drool rash', 'Is {p} chin red from drool?', 'Wet skin gets sore. It clears up once {p} chin stays dry.', pic('care/rash-drool', 'Red, chapped skin on a baby’s chin')),
      sec('Keep it dry, and it’ll heal.', '', trio([['cloth', 'Pat it dry', 'Often, and don’t rub'], ['drop', 'Get the folds', 'Neck and cheeks, too'], ['cream', 'Protect it', 'Petroleum jelly at bedtime']])),
      mo() >= 4 ? corner('Why so much drool?', 'It could be a tooth. Sore gums make {o} drool more.', 'tooth', [['Is {s} teething?', D('p:teething')]]) : '',
      notq('Are there patches on {p} arms, too?', 'care/rash-eczema', 'It may be eczema.', 'It shows up on arms and legs, where drool doesn’t reach.', 'rash:eczema', 'What eczema looks like'),
      help({ ped: ['cracked, bleeding or oozing skin', 'no better after a week'] })],
    hfm: () => [hero('Hand, foot and mouth', 'Spots on {p} hands and feet?', 'It may be hand, foot and mouth, a common virus. It usually clears in 7–10 days.', pic('care/rash-hfm', 'Small spots on a baby’s palms')),
      corner('Check {p} mouth, too.', '{S} may have sores in there, and they can hurt when {s} {swallow|swallows}.', 'lips2'),
      sec('It has to pass, but you can help.', '', duo([['bottle', 'Small feeds, often', 'Little sips keep {o} from getting dehydrated'], ['soap', 'Clean hands', 'It spreads easily, including from diapers']])),
      help({ ped: ['refusing to drink', 'fewer wet diapers', 'a fever that lasts more than 3 days', ...(mo() < 6 ? ['{s’s} under 6 months old'] : [])], fever: 1 })],
    hives: () => [hero('Hives', 'Does {s} have raised welts?', 'They’re called hives. One can fade within hours while new ones pop up.', pic('care/rash-hives', 'Raised, blotchy welts on a baby’s skin')),
      EPI(),
      sec('Then, think back two hours.', 'Did {s} have either of these? If not, it’s often a virus.', duo([['bowl', 'A new food', ''], ['med', 'A new medicine', '']])),
      corner('Ask before other medicine.', '{P} pediatrician can tell you what’s safe at {p} age.', 'steth'),
      help({ ped: ['hives that last more than a day'], now: ['hives after eating, especially nuts, fish, shellfish or eggs', 'hives after a medicine'], em: ALLERGY })],
    roseola: () => [hero('Roseola', 'Did a rash follow {p} fever?', 'It may be roseola, a common virus from about 6 months to 2 years.', pic('care/rash-roseola', 'Flat pink spots on a baby’s chest')),
      sec('First comes the fever, then the rash.', 'By the time you see spots, the fever is usually over.', zones([['First, a fever', 'It’s often high'], ['Then, a rash', 'Chest, back, tummy']])),
      sec('The hard part is probably over.', '', duo([['bottle', 'Keep offering feeds', 'Milk keeps {o} hydrated'], ['hand', 'Leave the rash alone', 'It goes away on its own']])),
      help({ ped: ['a fever that lasts more than 3 days', 'fewer wet diapers', 'refusing feeds'], fever: 1, em: '{S} {have|has} a seizure, or {s’s} hard to wake.' })],
    strawberry: () => [hero('Strawberry mark', 'Is {p} red bump growing?', 'It may be a strawberry mark, a common birthmark that’s usually harmless.', pic('care/rash-strawberry', 'A raised red birthmark on a baby')),
      sec('It’ll grow for a while, then fade.', 'It shrinks by itself, over years. Your pediatrician may call it a hemangioma.', zones([['First, it grows', 'Raised and red'], ['Then, it fades', 'On its own']])),
      headsup('Call when you first spot one.', 'They grow fastest in the first weeks. If one needs treatment, around 1 month old is the best time to start.', 'steth'),
      help({ ped: ['a mark near {p} eye, nose, mouth or diaper area', 'a mark that bleeds', 'a mark that’s growing very fast'] })]
  };

  /* ---------- Two index pages and the rash finder ---------- */
  const ptiles = (l, extra = '') => `<div class="cktiles"${extra}>${l.map(([src, t, r, x]) => `<button ${x || ''} onclick="${D(r)}"><img src="assets/${src}.jpg?v=1" alt="" loading="lazy"><b>${F(t)}</b></button>`).join('')}</div>`;
  const T = { sponge: ['care/tile-sponge', 'Sponge bath', 'p:sponge'], tub: ['care/tile-tub', 'First tub bath', 'p:tub'], bed: ['care/tile-bathbed', 'Bedtime bath', 't:bath:2'], big: ['care/tile-bigtub', 'The big tub', 'p:bigtub'], cord: ['care/tile-cord', 'Cord stump', 'cord'], nails: ['care/tile-nails', 'Tiny nails', 't:nails:0'],
    dress: ['care/tile-dress', 'What to wear', 't:clothes:0'], paci: ['care/tile-paci', 'Pacifiers', 'p:pacifier'], shade: ['care/tile-hat', 'Sun and shade', 't:sun:0'], block: ['care/tile-hat', 'Sunscreen', 't:sun:3'], gums: ['care/tile-cloth', 'Wiping gums', 'h:gums:0'], teeth: ['care/tile-teether', 'Sore gums', 'p:teething'], brush: ['care/tile-brush', 'First teeth', 'p:brush'], feet: ['care/tile-shoes', 'Shoes or not?', 'p:feet'] };
  const dp = v => ['care/tile-diaper', v < 2 ? 'Diapers' : 'Wriggly diapers', 'h:diapers:' + Math.min(v, 2)], sk = v => ['care/tile-cream', 'Skin care', 'h:skin:' + Math.min(v, 2)];
  const how = v => page('how',
    top('Show me how', 'You’ve got this.', 'Each one takes a few minutes, and gets easier every time.', 'hands'),
    sec('Pick one to start.', '', ptiles([[T.sponge, dp(0), T.cord, T.nails, T.dress, T.paci, T.shade, T.gums], [T.tub, dp(1), sk(1), T.nails, T.gums, T.shade, T.paci, T.dress], [dp(2), T.teeth, T.bed, sk(2), T.nails, T.shade, ['care/tile-dress', 'What to wear', 't:clothes:2'], T.gums], [T.brush, T.big, ['care/tile-shoes', 'Clothes and shoes', 't:clothes:3'], T.nails, T.block, sk(3), dp(3), ['feeding/meals', 'After meals', 'h:skin:3']]][v])));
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
    return page('finder', top('Rashes', 'What’s this rash?', 'If {s} {seem|seems} sick, call first. Most others clear up on their own.', 'rash'),
      sec('Start with where it is.', '', `<div class="ckchips" role="tablist">${[['now', 'Most common'], ['face', 'Face'], ['body', 'Body'], ['diaper', 'Diaper area'], ['scalp', 'Scalp'], ['hands', 'Hands and feet']].map(([k, t], i) => `<button role="tab" aria-selected="${!i}" class="${i ? '' : 'active'}" onclick="ckWhere(this,'${k}')">${t}</button>`).join('')}</div>`
        + ptiles(ids.map(id => [...N[id], 'rash:' + id, `data-in="${Object.keys(sets).filter(k => sets[k].includes(id)).join(' ')}"${sets.now.includes(id) ? '' : ' hidden'}`]))),
      sec('If it worries you, press a glass on it.', 'Use the side of a clear glass. On darker skin, check {p} palms and the soles of {p} feet.', shots([['care/glass-fade', 'The spots fade', 'Usually fine, if {s} {seem|seems} well', 'Spots fading under a glass'], ['care/glass-nofade', 'The spots stay', 'Call 911 or go to the ER', 'Spots still showing under a glass']])),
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
      if (b === 'clothes') return s > 1 ? clothesMove() : clothes();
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
