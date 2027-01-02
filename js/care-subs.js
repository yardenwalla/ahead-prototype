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
  A.epi = g('<rect x="14" y="36" width="52" height="18" rx="9" fill="#fff"/><path d="M66 40h8v10h-8M14 45H6M30 36v18"/><path fill="#f2c3b4" d="M30 37h14v16H30Z"/>');
  A.cup = g('<path fill="#fff" d="M28 30h34l-4 46H32Z"/><path d="M62 40h8q8 0 8 9t-8 9h-9M30 46h30"/>');
  A.soap = g('<path fill="#fff" d="M30 34h36v32a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8Z"/><path d="M42 34v-8h12v8M48 26V14h16"/><path fill="#e3f0e6" d="M30 48h36v14H30Z"/>');
  A.layer = g('<path fill="#fff" d="M34 14q14 10 28 0l20 12-4 38-10-2V38v36H28V38v24l-10 2-4-38Z"/><path d="M48 20v54M42 34h.1M42 48h.1"/>');
  A.mat = g('<rect x="12" y="22" width="72" height="44" rx="10" fill="#fff"/><path d="M28 36h.1M42 36h.1M56 36h.1M70 36h.1M28 52h.1M42 52h.1M56 52h.1M70 52h.1" stroke-width="6"/>');
  A.duck = g('<path fill="#fff" d="M14 46c10 4 18 2 26-4-8-14 0-30 16-30 14 0 22 12 16 24 10 6 12 34-14 34H36C22 70 14 60 14 46Z"/><path fill="#fbebdf" d="M73 26l13 3-12 6"/><path d="M60 24h.1" stroke-width="5"/>');
  A.nail = g(`<path fill="#fff" d="M30 74V34c0-14 7-22 18-22s18 8 18 22v40Z"/><path d="M37 34c0-9 4-14 11-14s11 5 11 14v8H37Z"/><path d="M16 24l12-12M12 38l10-10M80 24 68 12"/>`);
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
  A.floss = g('<path fill="#fff" d="M20 20c0-8 8-12 14-8 8 4 20 4 28 0 6-4 14 0 14 8v10H64v-6q-16 6-32 0v6H20Z"/><path fill="#e3f0e6" d="M42 24h12l-3 48a3 3 0 0 1-6 0Z"/><path d="M26 30h44" stroke-width="1.6"/>');
  A.magnify = g('<circle cx="42" cy="36" r="24" fill="#fff"/><path d="M60 54l20 20" stroke-width="6"/>');

  A.sock = g('<path fill="#fff" d="M36 10h26v30l-4 10-22 20a13 13 0 0 1-19-18l19-16Z"/><path fill="#e3f0e6" d="M36 10h26v11H36Z"/><path d="M44 48q4 7 12 5M22 47l11 12"/>');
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
  const plain = s => window.__hub.F(s); // narrow tiles wrap naturally
  const both = l => `<div class="hpair">${l.map(([t, d]) => `<div class="ok"><b>${F(t)}</b><p>${plain(d)}</p></div>`).join('')}</div>`;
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
  const pair = (a, b) => `<div class="hpair">${[a, b].map(([t, d], i) => `<div class="${i ? 'act' : 'ok'}"><b>${F(t)}</b><p>${plain(d)}</p></div>`).join('')}</div>`;
  const zones = l => `<div class="fzones n2">${l.map(([a, b], i) => `<div class="z${i ? 0 : 1}"><i></i><b>${F(a)}</b><small>${F(b)}</small></div>`).join('')}</div>`;
  // A week at a glance: which days have a bath
  // A menu you can take in at a glance (Dec 30): three across, icon over a short label. The answer lives on the page it opens, so no subtitles here.
  const tap = l => `<div class="tapgrid">${l.map(([k, t, go], i) => `<button onclick="${go}"><span class="hic c${i % 3}">${A[k]}</span><b>${F(t)}</b></button>`).join('')}</div>`;
  // The whole job at a glance, in the top card (Dec 30, from the CPR page Yarden loved).
  const glance = l => `<div class="hcprloop">${l.map(([b, d]) => `<div><b>${F(b)}</b><small>${F(d)}</small></div>`).join('<i>→</i>')}</div>`;
  const facts = l => `<div class="hcprloop facts">${l.map(([b, d]) => `<div><b>${F(b)}</b><small>${F(d)}</small></div>`).join('')}</div>`;
  const week = on => `<div class="ckweek" role="img" aria-label="Baths on ${on.length} days of the week">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<div class="${on.includes(i) ? 'on' : ''}"><span>${on.includes(i) ? A.tub : ''}</span><b>${d}</b></div>`).join('')}</div>`;
  const pic = (src, alt, pos) => photo(src, alt, [], pos);
  const list = l => { const s = l.length < 2 ? l[0] : l.length === 2 ? `${l[0]}, or ${l[1]}` : `${l.slice(0, -1).join(', ')}, or ${l[l.length - 1]}`; return s.replace(/^\{([sop])/, (m, x) => '{' + x.toUpperCase()).replace(/^[a-z]/, c => c.toUpperCase()) + '.'; };
  const FV = () => `a fever of ${feverTemp(mo())} or higher${mo() < 6 ? '' : ', or one past 24 hours'}`;
  // The fever line follows the baby's real age and matches the Health guide: under 6 months it's a call right away, day or night.
  const help = ({ say, ped = [], now = [], er, em, fever, links = [], h = 'When to get help' }) => {
    const t = feverTemp(mo()), f = `a fever of ${t} or higher${mo() < 6 ? '' : ', or one that lasts over 24 hours'}`, young = mo() < 6, r = fever === 'rash', p = fever && !young && !r ? [...ped, f] : ped, n = r ? [...now, 'a rash with a fever of 100.4°F or higher'] : fever && young ? [...now, f] : now;
    const low = l => list(l).replace(/^(\{[SOP]|[A-Z])/, x => x.toLowerCase());
    return HSK_KIT.calls({ h: h === 'When to get help' ? undefined : h, p: say || [p.length ? 'For ' + low(p) : '', n.length ? (p.length ? 'Right away for ' : 'Right away, day or night, for ') + low(n) : ''].filter(Boolean).join(' '), links, now: em || er || '' }); };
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
  const GIRLBLOOD = () => gtk('A little blood in {p} diaper?', 'In the first days, girls can have a little blood or white discharge. It’s from pregnancy hormones.', 'blood');
  const watch = (id, src, t) => sec('Want to see it done?', '', video(id, src, t, 'Nemours KidsHealth'));
  // Headings from Yarden (Dec 23). Blood and redness come after the change, so nothing interrupts it. Each card has its own format on purpose.
  // Dec 28: from 1 month {s’s} parents have done hundreds of these, so the page stops repeating the basics. How did it get up {p} back? → is it
  // the fit? → a bigger size? → it happened anyway → is that a rash? Sources: fit signs (Pathways.org; Care.com, pediatrician J. Trachtenberg).
  // Dec 28 (Yarden): "one clear job to be done per page." This page only answers "why did that happen, and how do I stop it?"
  // How to change a diaper, wiping, falls and redness live on the diaper page (h:diapers) and the diaper rash page.
  const blowout = () => page('blowout',
    hero('Blowouts', 'How did it get up {p} back?', 'Baby poop is so runny that even a little pressure can push it right out of {p} diaper.', pic('care/blowout-back', 'A baby from behind, with a yellow stain spreading from the diaper up {p} shirt')),
    sec('First, that messy top.', 'Not over {p} head! The shoulder folds stretch, so slide it down past {p} feet.', tag(S('cl-fold'), 'Two hands stretching the shoulder folds of a baby bodysuit', [['Pull here', 32, 13, 'l']])),
    corner('That stain can still come out.', 'Rinse it in cold water, never hot. Then dry it in the sun to fade the yellow.', 'sun'),
    sec('It only takes one little gap.', 'Next time, run a finger along these two spots before you pick {o} up.', shots([[S('dn-ruffle'), 'Around {p} legs', 'Tucked-in ruffles let it out. Pull them free.', 'A finger pulling out the ruffle around the leg of a diaper'], [S('dn-fasten'), 'At {p} waist', 'Snug, but two fingers still fit.', 'Two hands fastening the tabs of a diaper']])),
    sec('Should you just size up?', 'Not if it’s loose already. Go by these, not the weight on the box.', trio([['spots', 'Red marks', 'Legs or waist'], ['diaper', 'Short tabs', 'Barely reach'], ['drop', 'More leaks', 'Even with a good fit']])),
    mo() < 6 ? gtk('It won’t be like this forever.', 'Once {s} {start|starts} solids, {p} poop gets thicker, and it’s more likely to stay put.', 'bowl') : '');
  /* Dec 26 (Yarden): what if the baby pees or poops in the bath. Pee is harmless in that much water; poop means out, rinse, drain, wash.
     Sources: a pediatric nurse practitioner in Fatherly, Today's Parent and a pediatrician in Romper; pediatric review still open. */
  const oops = things => sec('Wait, did {s} just pee in there?', '', qa([['drop', 'If it’s pee, carry on.', 'It won’t hurt {o}. Just rinse {o} with clean water at the end.'],
    ['diaper', 'Any poop, and bath’s over.', `Rinse {o} off and get {o} dressed. Then scrub the tub${things} with soap.`]]));
  // Dec 30 (Yarden: "shorter, like you did for CPR"): the whole change is in the top card, then one card per move, then the two or three things parents ask.
  // 1 to 3 months (Jan 1): they already know how, so it opens with why they're back: a leak. The whole change sits in one card below.
  const diaper1 = () => page('diaper',
    hero('Diapers', 'How did {p} pajamas get wet again?', 'Pee finds the tiniest gap, and it’s usually right at {p} leg.', pic('care/leak-leg', 'A baby in green pajamas with a damp patch at the top of one leg', '50% 50%')),
    sec('Run a finger around each leg.', 'The ruffles belong on the outside. Tucked in, they leak.', pic(S('dn-ruffle'), 'A finger pulling out the ruffle around the leg of a diaper')),
    media('Then check the waist.', S('dn-fasten'), 'Two hands fastening the tabs of a diaper', 'Snug, not tight.', (anat() === 'boy' ? 'Point his penis down. ' : '') + 'Two fingers should still fit.'),
    corner('Still leaking every night?', '{S} may be ready for the next size, even if {p} weight says otherwise.', 'moon', [['Is it time to size up?', D('p:blowout')]]),
    sec('Need the whole change again?', 'You could do these three half asleep. Some nights, you do.', rows([['diaper', 'Slide a clean one under.', 'Cool air can make {o} pee, so keep the old one over {o}.'], ['wipes', anat() === 'boy' ? 'Wipe under and around.' : 'Wipe front to back.', anat() === 'boy' ? 'Get under his scrotum and into the creases.' : anat() === 'girl' ? 'It keeps poop away from where {s} {pee|pees}.' : 'For girls, it keeps poop away from where they pee.'], ['hand', 'Fasten it, ruffles out.', 'Then run that finger around {p} legs.']]), anat() === 'girl' ? [] : [[anat() === 'boy' ? 'How to clean {p} penis' : 'Cleaning and circumcision care', D('p:downthere')]]),
    headsup('Forgot something? Take {o} with you.', '{S} can fall off a table or bed in a second, at any age.', 'hand'),
    sec('You might wonder…', '', rows([['cal', 'Do I change {o} at night?', 'Always for poop. If it’s only wet and {s’s} asleep, it can usually wait.'],
      ['drop', 'Why is there poop up {p} back?', 'And how to stop the next one.', D('p:blowout')], ['spots', 'Is {p} bottom red?', 'It could be irritation or yeast.', D('rash:diaper')]])));
  const diaper = v => v ? diaper1() : page('diaper',
    hero('Diapers', v ? 'You could do this half asleep.' : 'Soon, you’ll do it half asleep.', v ? 'And some nights, you do! It’s only three moves.' : 'You’ll change 8–12 a day, and it’s always the same three moves.', glance([['Slide', 'a clean one under'], ['Wipe', anat() === 'boy' ? 'every crease' : 'front to back'], ['Fasten', 'snug, ruffles out']])),
    v ? '' : sec('First, get it all within reach.', 'Once {s’s} down, one hand stays on {o}. Forgot something? Take {o} with you.', trio([['diaper', 'Clean diaper', 'Open it now'], ['wipes', 'Wipes', 'Fragrance-free'], ['pad', 'Changing pad', 'Or a towel']])),
    sec(v ? 'Slide a clean one under first.' : 'Then, slide the clean one under.', 'Cool air can make {o} pee, so keep the old one over {o} until you’re ready.', pic(v ? S('dn-legs') : 'care/newborn-lift', 'A baby lying on {p} back while a parent lifts {p} ankles and slides a clean diaper underneath', '50% 60%')),
    corner(anat() === 'boy' ? 'Now, wipe under and around.' : 'Now, wipe front to back.', (anat() === 'boy' ? 'Get under his scrotum and into the creases.' : anat() === 'girl' ? 'It keeps poop away from where {s} {pee|pees}.' : 'For girls, it keeps poop away from where they pee.') + ' Big poop? Swipe most of it off with the old diaper.', 'wipes', anat() === 'girl' ? [] : [[anat() === 'boy' ? 'How to clean {p} penis' : 'Cleaning and circumcision care', D('p:downthere')]]),
    sec('Last, fasten it and check two things.', '', shots([v ? [S('dn-fasten'), 'Snug, not tight', anat() === 'boy' ? 'Point his penis down. Two fingers should fit.' : 'Two fingers should fit.', 'Two hands fastening the tabs of a diaper'] : [S('cd-1'), 'Below the cord', anat() === 'boy' ? 'Point his penis down, and fold the front.' : 'Fold the front down.', 'A diaper folded down below a cord stump'], [S('dn-ruffle'), 'Ruffles out', 'Tucked in, they leak.', 'A finger pulling out the ruffle around the leg of a diaper']])),
    v ? headsup('Forgot something? Take {o} with you.', '{S} can fall off a table or bed in a second, at any age.', 'hand') : '',
    sec('You might wonder…', '', rows([['moon', 'Do I change {o} at night?', 'Always for poop. If it’s only wet and {s’s} asleep, it can usually wait.'],
      ...(v ? [['drop', 'Why is there poop up {p} back?', 'And how to stop the next one.', D('p:blowout')]] : anat() !== 'boy' ? [['blood', 'Is a little blood okay?', 'It’s common in a girl’s first days.', D('p:downthere')]] : []),
      ['spots', 'Is {p} bottom red?', 'It could be irritation or yeast.', D('rash:diaper')]])));
  // Dec 28: a girl's "a little blood" row opens the answer to that, then how to clean. Sources: AAP HealthyChildren "Baby's first days".
  const girlblood = () => page('downthere',
    hero('Blood in the diaper', 'A little blood can be normal.', 'As pregnancy hormones leave {p} body, {s} can bleed a bit. It’s like a tiny period.', ''),
    sec('You may see a few colors.', 'All three are common in the first few days.', shots([['care/dp-pink', 'Pink or red', 'A small spot', 'A diaper with a small pink spot'], ['care/dp-white', 'White', 'A bit of discharge', 'A diaper with a little white discharge'], ['care/dp-orange', 'Orange', 'Strong pee, not blood', 'A diaper with a powdery orange stain']])),
    corner('Leave the white stuff alone.', 'It’s natural and clears up by itself. Just wipe poop away, front to back.', 'cloth'),
    sec('Orange usually means {s’s} thirsty.', 'For the first couple of days, it’s just crystals from strong pee. Still there after that? Call.'),
    gtk('Not sure? Take a photo.', '{P} pediatrician can tell a lot from a picture of the diaper.', 'cam'),
    help({ say: 'If it’s more than a small spot, lasts past 3–4 days, or starts after the first week.' }));
  // `answers` is a top-level let, so window.answers is always undefined. Read it by name.
  const boy_c = () => { try { return anat() === 'boy' ? answers.circumcised || '' : ''; } catch (e) { return ''; } };
  // The question used to live on an earlier page, so no one could answer it. Now it's asked here, once, and only the care that fits shows.
  const boycare = () => { const c = boy_c(); return page('downthere',
    top('Diapers', 'Not sure how to clean down there?', c === 'Yes' ? 'It’s sore at first, so your job is to protect the tip.' : c === 'No' ? 'Leave his foreskin alone, and wash the outside.' : 'What to do depends on whether he’s circumcised.', 'diaper'),
    `<div class="seg hseg ckcirc" role="group" aria-label="Is he circumcised?">${[['Yes', 'Circumcised'], ['No', 'Not circumcised']].map(([k, t]) => `<button type="button" class="${c === k ? 'active' : ''}" aria-pressed="${c === k}" onclick="setAnswer('circumcised','${k}')">${t}</button>`).join('')}</div>`,
    c !== 'Yes' ? corner(c ? 'Just use warm water.' : 'If he’s not circumcised, wash the outside.', 'Never pull back the foreskin. It loosens by itself, over years.', 'cloth') : '',
    c !== 'No' ? sec(c ? 'While it heals, protect the tip.' : 'If he was just circumcised, protect the tip.', 'It looks sore, but a red tip and a soft yellow film are normal. It heals in 7–10 days.', duo([['cream', 'Petroleum jelly', 'On the tip at every change, so the diaper doesn’t stick'], ['drop', 'Warm water', 'It’s gentler than wipes while it heals']])) : '',
    c === 'Yes' ? corner('Once it’s healed, it’s easy.', 'Wash it at bath time, and check that the groove around the tip is clean.', 'tub') : '',
    gtk('Point it down before you fasten.', 'Or it goes out the top. Keep him covered, too, because he will spray.', 'diaper'),
    help(c === 'No' ? { ped: ['a red or swollen foreskin', 'pee that only trickles out', 'crying when he pees'] } : { say: 'If he has a plastic ring, and it’s still on after 10 days.', em: `Call right away for pus, swelling, a ${feverTemp(mo())} fever, a blood spot bigger than a quarter, or no pee within 8 hours of being circumcised.` })); };
  const downthere = () => { if (anat() === 'girl') return girlblood(); if (anat() === 'boy') return boycare(); const a = anat(), girl = a !== 'boy', boy = a !== 'girl', c = '', both = girl && boy;
    return page('downthere',
      top('Diapers', 'Not sure how to clean down there?', a === 'boy' ? 'What to do depends on whether {s’s} circumcised.' : a === 'girl' ? 'Wipe front to back. It keeps poop away from where {s} {pee|pees}.' : 'It’s a little different for girls and boys.', 'diaper'),
      both ? corner('For a girl, wipe front to back.', 'It keeps poop away from where she pees.', 'cloth') : '',
      girl ? GIRLBLOOD() : '',
      boy && c !== 'Yes' ? corner(both ? 'For an uncircumcised boy, wash the outside.' : 'If {s’s} not circumcised, wash the outside.', 'Never pull back the foreskin. It loosens by itself, over years.', 'cloth') : '',
      boy && c !== 'No' ? sec(both ? 'For a circumcised boy, protect the tip.' : 'If {s} {were|was} just circumcised, protect the tip.', 'It looks sore, but a red tip and a soft yellow film are normal. It heals in 7–10 days.', duo([['cream', 'Petroleum jelly', 'On the tip at every change, so the diaper doesn’t stick'], ['drop', 'Warm water', 'It’s gentler than wipes while it heals']])) : '',
      help({ say: a === 'girl' ? 'If it lasts more than 3–4 days, or starts after the first week.' : (both ? 'If a girl’s bleeding lasts past 4 days. For a boy, right away' : 'Right away') + ' for pus, swelling, a fever, no pee in 8 hours, or blood bigger than a quarter.' })); };
  const wriggler = () => page('wriggler',
    hero('Diapers', 'Hold still? {S’s} got other plans today.', 'Lying on {p} back is the boring option now. So start on the floor, where {s} can’t fall.', pic('care/wriggle-away', 'A baby on {p} tummy in the middle of a diaper change, looking back as a parent reaches out with a wipe')),
    corner('Open everything first.', 'Have the clean diaper and wipes ready before {s} {lie|lies} down.', 'wipes'),
    sec('Give {o} something better to do.', 'Keep one toy just for changes, so {s} won’t get bored of it. That buys you a minute.', tag('care/show-wriggle', 'A baby holding a toy during a diaper change, with a parent’s hand on {p} tummy', [['A toy to hold', 38, 60, 'b'], ['Your hand on {p} tummy', 62, 56, 't']])),
    sec('Rolled over anyway? Go with it.', 'You don’t have to win this one. Move to the loose tab while {s} {play|plays}.', pic('care/wriggle-tab', 'A baby on {p} tummy reaching for a toy bunny while a mom fastens the diaper from the side', '50% 60%')),
    stage() < 3 ? '' : sec('Already pulling up?', 'If it’s only wet, {s} can stand for it. {S} just {need|needs} something to hold on to.', pic(S('wg-5'), 'A parent changing a baby who’s standing at a sofa')),
    headsup('Using a table or bed?', 'Keep a hand on {o}. {S} can roll off in a second, so take {o} with you.', 'bolt'));
  const cord = () => page('cord',
    hero('Cord stump', 'It looks odd, but it’s on its way out.', 'It drops off by itself in 1–3 weeks. Folding {p} diaper down keeps it dry and airy.', tag(S('cd-1'), 'A diaper folded down below a cord stump', [['The stump', 49, 39, 't'], ['Diaper folded below', 47, 68, 'b']])),
    sec('Yes, it’s supposed to change color.', 'It gets darker as it dries out.', `<div class="hviz"><div class="ckcol n3" style="border-top:0;margin-top:0;padding-top:0">${[['cord-new', 'Yellow-green', 'At first'], ['cord-brown', 'Brown', 'Drying out'], ['cord-black', 'Black', 'Nearly there']].map(dot).join('')}</div></div>`),
    sec('What should you do with it?', 'Mostly, leave it alone.', trio([['drop', 'Got dirty?', 'Plain water, no alcohol'], ['tub', 'Bath time?', 'Sponge baths for now'], ['hand', 'Hanging on?', 'Let it fall by itself']]) + link(['How to give a sponge bath', D('p:sponge')])),
    gtk('A spot of blood is normal as it comes off.', 'You may see a little crust, too. Even if it’s hanging by a thread, don’t tug.', 'blood'),
    corner('Then one day, it’s in {p} diaper.', 'The spot underneath can ooze a little. Give it up to 2 weeks to dry.', 'diaper'),
    help({ say: 'If it’s still attached at 3 weeks. Right away for a fever, redness around the belly button, smelly discharge or bleeding that won’t stop.' }));
  const sponge = () => page('sponge',
    hero('Sponge bath', 'A bath without the tub.', 'The cord stump needs to stay dry, so for now it’s just you and a damp cloth.', video('uYQ_KNlcQwE', 'care/show-sponge', 'How to give your newborn a sponge bath', 'Nemours KidsHealth')),
    sec('First, get it all within reach.', 'Pick a warm room. From here, stay with {o}. Forgot something? Take {o} with you.', need([['towel', 'A towel'], ['cloth', 'A washcloth'], ['bowl', 'Warm water'], ['soap', 'Mild soap'], ['diaper', 'A clean diaper'], ['shirt', 'Clean clothes']])),
    sec('One arm out. One arm back in.', 'Think burrito. Only the part you’re washing gets to come out.', shots([['care/arm-wash', 'Wash', 'A damp cloth', 'A parent washing a newborn’s arm while the rest stays wrapped', '50% 50%;aspect-ratio:4/5;height:auto'], ['care/arm-dry', 'Pat', 'Till it’s dry', 'The same arm being patted dry', '50% 50%;aspect-ratio:4/5;height:auto'], ['care/arm-tuck', 'Tuck', 'Back in the towel', 'The baby wrapped up again', '50% 50%;aspect-ratio:4/5;height:auto']])),
    sec('That’s it. Now do the rest.', 'Start with {p} face, using plain water, and save the diaper area for last.', order([['face', 'Face'], ['arms', 'Body'], ['hair', 'Hair'], ['diaper', 'Diaper area']])),
    sec('And if…', '', qa([['heart', '{S} {cry|cries}?', 'Many newborns hate being undressed. Talk to {o}, and keep {o} covered.'], ['drop', 'The cord gets wet?', 'It’s fine. Just pat it dry. You don’t need alcohol or wipes.']]) + link(['When {s} can have a tub bath', D('p:tub')])));
  // Dec 30 (Yarden: "shorter, like you did for CPR"): 12 cards became 5. The numbers sit in the top card, each step has one card, and the small worries share the last one.
  const tub = () => page('tub',
    hero('Tub bath', 'Goodbye, sponge baths.', anat() === 'girl' ? 'Once the cord stump falls off and the skin heals, {s’s} ready for the tub.' : 'Once the stump is gone and any circumcision has healed, {s’s} ready.', facts([['2 in', 'of warm water'], ['100°F', 'or wrist-warm'], ['2–3', 'baths a week']])),
    sec('First, open the towel.', 'Once {s’s} wet, you’ll only have one hand. So lay everything out now.', pic('care/tub-ready', 'A baby tub with a few inches of water beside an open hooded towel, a washcloth, a clean diaper and clothes') + need([['cloth', 'Two cloths'], ['soap', 'Mild soap'], ['diaper', 'A clean diaper'], ['shirt', 'Clean clothes']])),
    sec('Then, ease {o} in, feet first.', 'Keep one hand on {o} the whole time. Forgot something? {S} {come|comes} with you.', tag(S('tb-hold'), 'A baby’s head resting on a parent’s arm in the tub, with a wet cloth over {p} tummy', [['A hand under {p} head', 34, 42, 't'], ['A warm cloth keeps {o} cozy', 40, 84, 'b']])),
    sec('Wash {p} face first and hair last.', 'A wet head gets cold fast. Pat {o} dry in all those little folds.', order([['face', 'Face'], ['arms', 'Body'], ['hair', 'Hair'], ['towel', 'Towel']]) + link(['Watch a tub bath (Nemours KidsHealth)', "window.open('https://www.youtube.com/watch?v=VsUla1M7eHQ','_blank','noopener')"])),
    sec('And if…', '', qa([['drop', '{S} {pee|pees} in the water?', 'Carry on, then rinse {o} off. For poop, end the bath and scrub the tub.'], ['ear', 'You spot wax in {p} ears?', 'Wipe the outside only. Cotton swabs push it back in.'], ['sad', '{S} {hate|hates} it?', 'Go back to sponge baths for a week or two, then try again.'], ['house', 'The tap runs too hot?', 'Set your water heater to 120°F or lower, and test the bath on your wrist.']])));
  // Dec 28: does a bath even make {o} sleepy? → what comes after? → feed first? → every night? Sources: Mayo Clinic "Baby bath basics" (mornings
  // or bedtime; let a full tummy settle), CHOP (bath before a feed works well), AAP (about 3 baths a week).
  // Bath night beside no-bath night, so you can see that everything after the first step is the same.
  const nights = () => `<div class="cknights">${[['Bath', 'tub'], ['Wipe', 'cloth']].map(([a, k]) => `<div><p>${a === 'Bath' ? 'Bath night' : 'Any other night'}</p><ol>${[[k, a], [milk() === 'nurse' ? 'drop' : 'bottle', 'Feed'], ['book', 'Book'], ['moon', 'Crib']].map(([i, b], n) => `<li class="${n ? '' : 'on'}"><span class="hic">${A[i]}</span><b>${b}</b></li>`).join('')}</ol></div>`).join('')}</div>`;
  const bedbath = () => page('bedbath',
    hero('Bedtime bath', 'Does a bath make {o} sleepy?', 'For some babies, yes. For others, it’s the best party of the day.', `<div class="hviz">${shots([['care/bt-1', 'Calm and cuddly', 'Keep it at bedtime', 'A dad holding a baby wrapped in a towel'], ['care/tub-little', 'Ready to play', 'Try mornings instead', 'A baby tub with a rubber duck']])}</div>`),
    sec('Sleepy? Then keep it going.', 'The same steps, in the same order, tell {o} bedtime is coming.', shots([['care/bt-2', 'Quiet feed', 'Lights down low', 'A dad feeding a baby by lamplight'], ['care/bt-3', 'Book or song', 'Same one is fine', 'A dad reading to a baby'], ['care/bt-4', 'Into the crib', 'On {p} back, nothing in it', 'A dad laying a baby in an empty crib']])),
    corner('Bath first, or feed first?', 'Bath first often works well. After a feed, let {p} tummy settle.', milk() === 'nurse' ? 'drop' : 'bottle'),
    headsup('Keep a hand on {o} the whole time.', 'Forgot the towel? Take {o} with you. Never leave {o} alone in the tub.', 'tub'),
    sec('And on nights with no bath?', 'Two or three a week is plenty. Only the first step changes, so it still feels like bedtime.', nights()));
  // Yarden, Dec 30: keep this version. The strip-and-"And if…" redesign was tried and rejected.
  const bigtub = () => page('bigtub',
    top('Big tub', '{S’s} outgrowing the little tub.', 'When {s} {sit|sits} steadily, move to the big one. Bring the duck.', 'bigtub'),
    sec('Set it up before {s} {get|gets} in.', 'Test the water on your wrist, and leave {p} towel within reach.', tag('care/show-bigtub', 'A hand on a non-slip mat under a few inches of water', [['A few inches of water', 40, 58, 't'], ['Non-slip mat', 60, 78, 'b']])),
    headsup('Keep a hand on {o} the whole time.', 'Babies can slip under without a sound. Forgot the towel? Take {o} with you.', 'hand'),
    sec('A few ways to avoid a slip.', '', rows([['seat', 'Skip the bath seat.', 'It looks easier, but it can tip over, and babies can slip out.'], ['drop', 'Keep the faucet out of reach.', 'It’s shiny, so {s’ll} want it. Face {o} away, and turn the water off first.'], ['foot', 'If {s} {stand|stands} up, sit {o} back down.', 'Every single time. Wet tubs are slippery, even with a mat.']])),
    gtk('{Do|Does} {s} hate having {p} hair rinsed?', 'Hold the duck up high, so {s} {look|looks} up at it. Then pour from a cup, away from {p} eyes.', 'duck'),
    corner('From the tub to a towel.', 'Wrap {o} up fast, since wet babies get cold. Then dry {p} little folds.', 'towel'),
    oops(' and toys'));
  const skin = v => page('skin',
    top('Skin care', 'All those baby lotions can wait.', '{P} skin is thin and dries out easily, so less really is more.', 'cream'),
    sec('This is the whole routine.', 'Most days, you won’t even need all three.', trio([v ? ['tub', 'Short baths', 'Plain, warm water'] : ['cloth', 'Sponge baths', 'Till {p} cord’s gone'], ['towel', 'Gentle drying', 'Pat, don’t rub'], ['cream', 'A little lotion', 'For dry patches']])),
    corner('Best time for lotion?', 'Right after a bath, while {p} skin is still damp. It locks the water in.', 'clock'),
    gtk('Check the label first.', 'Look for “fragrance-free.” “Unscented” can still have scent in it.', 'soap'),
    sec('Spotted something new?', '', rows(v ? [['snow', 'Dry patches', 'They show up after baths or in cold weather.', D('rash:eczema')], ['drop', 'A red chin', 'It’s usually from drool.', D('rash:drool')]]
      : [['foot', 'Peeling skin', 'Mostly on {p} hands and feet.', D('rash:peeling')], ['spots', 'Spots and marks', 'Most fade on their own.', D('rash:newborn')]])),
    help({ say: mo() < 1 ? 'If a patch cracks, oozes or spreads. Right away for blisters or a fever.' : 'If a patch cracks, oozes or spreads. Right away if {s} also {have|has} a fever.' }));
  const ALLERGY = '{S} {have|has} trouble breathing or swallowing, a hoarse voice, swollen lips or tongue, vomiting, or {s’s} floppy.';
  const meals = () => page('meals',
    top('After meals', 'Dinner’s done. {S’s} wearing it.', 'Messy is how {s} {learn|learns}. But food left on {p} skin can sting.', 'bib'),
    sec('So where does it all go?', 'You’ll be amazed. Warm water and a soft cloth are enough, since soap can dry {p} skin.', shots([['care/spot-cheeks', '{P} chin', 'And both cheeks', 'A baby with food on the cheeks and chin'], ['care/neck-fold', '{P} neck', 'Down in the folds', 'A cloth wiping food out of a baby’s neck fold'], ['care/spot-hand', '{P} hands', 'Between fingers', 'A baby’s hand holding squished food']])),
    sec('Still a little red?', 'Most redness is just irritation. Here’s how to tell.', shots([['care/rash-drool', 'Likely irritation', 'Flat, and only where food touched. It fades after you wipe.', 'Flat pink skin on a baby’s chin'], ['care/rash-hives', 'Maybe an allergy', 'Raised welts, swelling or vomiting, often within 2 hours.', 'Raised, puffy welts on a baby’s skin']]), [['What hives look like', D('rash:hives')]]),
    gtk('Next time, try petroleum jelly first.', 'A thin layer helps when dinner is tomato, citrus or berries. They can irritate {p} skin.', 'cream'),
    help({ say: 'If redness comes back with the same food. Right away for raised welts after eating, and skip that food until you’ve talked.', em: 'Call 911 for trouble breathing or swallowing, swollen lips or tongue, hives with vomiting, or if {s’s} floppy.' }));
  // Two pages (Yarden's brief, Dec 28). Newborn answers the worries in order: layers, cold hands, clever features, crying, hats.
  // From 4 months it's the next chapter: clothes that let {o} move, a wriggly change, warmth during play, and shoes that can wait.
  // Sources: AAP, Dressing Your Newborn; Raising Children Network (floor, toy, no ties or drawstrings); AAP safe sleep (no hats).
  const SLEEPWEAR = ['What to wear for sleep', `openPage('chg:Sleep:safe');setTimeout(()=>{const c=document.querySelector('[data-sw=warm]');c&&c.scrollIntoView({block:'center'})},150)`];
  const COLDOUT = ['Going out in the cold', `openPage('chg:Out and about:d:cold')`];
  const three = l => `<div class="ck3">${l.map(([src, b, d, alt]) => `<div><img src="assets/${src}.jpg" alt="${F(alt)}" loading="lazy"><b>${F(b)}</b><small>${F(d)}</small></div>`).join('')}</div>`;
  const outfits = () => three([[S('wr-hot'), 'Over 75°F', 'Just the bodysuit', 'A short-sleeve baby bodysuit'], [S('wr-mild'), 'Comfy room', 'Footed pajamas on top', 'A baby bodysuit and footed pajamas'], [S('wr-cool'), 'Chilly', 'A sweater, plus a hat outside', 'A baby bodysuit, footed pajamas, a sweater and a hat']]);
  const clothes = () => page('clothes',
    hero('Clothes', 'How many layers does someone this little need?', '{S’s} still learning to stay warm. Start with what you’re wearing, plus one light layer.', outfits()),
    sec('Cold hands? {S} may be fine.', 'Little hands often feel cool. Check {p} chest or the back of {p} neck instead.',
      tag(S('step-neck'), 'A hand feeling the back of a baby’s neck', [['Feel here', 43, 65, 'l']]) + both([['Hot or sweaty', 'Take a layer off.'], ['Cool', 'Add a layer.']])),
    sec('Baby clothes have some clever little features built in.', 'Skip anything with ties, though. They can catch near {p} neck.', wear([
      [S('cl-fold'), 'Shoulder folds', 'Stretch them to slide a messy bodysuit down.', 'Two hands stretching the shoulder folds of a baby bodysuit'],
      [S('cw-zip'), 'Two-way zips', 'Change {p} diaper without undressing {o} completely.', 'Footed pajamas unzipped from the bottom, showing a clean diaper'],
      [S('cw-cuff'), 'Fold-over cuffs', 'Cover {p} sharp little nails when you need to.', 'A parent folding a pajama cuff over a baby’s hand']]), [['Getting {o} dressed, step by step', D('p:dressing')]]),
    media('Wash it before {s} {wear|wears} it.', 'care/laundry', 'A basket of tiny folded clothes, with a bigger outfit beside it that still has its tag on', 'Your usual detergent is fine.', 'Skip fabric softener. If {p} skin gets irritated, switch to fragrance-free.'),
    gtk('Go easy on newborn sizes.', 'Bigger babies can skip them. Leave the tags on until you know they fit.', 'shirt'),
    corner('{Do|Does} {s} need a hat, too?', 'Only outside on chilly days. Take it off indoors and for sleep.', 'hat', [SLEEPWEAR, COLDOUT]));
  const clothesMove = () => page('clothesmove',
    hero('Clothes', stage() < 3 ? 'Can {s} move in that outfit?' : '{S’s} dressed to explore.', stage() < 3 ? 'Now that {s’s} reaching and learning to roll, the right clothes make practicing easier.' : 'As {s} {start|starts} crawling and pulling up, clothes that move with {o} make practice easier.', three([
      [S('cw-feet'), 'Bare feet', 'More grip for pushing off', 'A baby’s bare feet on a rug, pushing off'],
      [S('cw-stretch'), 'Stretchy fit', 'Room to bend and move', 'A smiling baby in stretchy leggings, holding both feet'],
      [S('cw-fit'), 'Less fabric', 'Nothing to bunch up', 'A baby on the floor on {p} tummy in a fitted one-piece']])),
    stage() === 3 ? corner('Crawling? Pants help.', 'They save {p} knees on hard floors. Skip footed pajamas there, since they slide.', 'floor', [['Getting {o} dressed, step by step', D('p:dressing')]]) : sec('Remember when {s} just lay\u00a0there?', 'Getting {o} dressed is more eventful now. Try the floor, with a toy to hold and {p} outfit ready to go.', pic(S('cw-floor'), 'A baby lying on a mat holding a toy while a parent pulls {p} pants on, with a top ready beside {o}'), [['Getting {o} dressed, step by step', D('p:dressing')]]),
    sec('Moving around can warm {o} up.', '{S} may need fewer layers for active play. If {p} chest or neck feels sweaty, take one off.', outfits(), [SLEEPWEAR, COLDOUT]),
    media('Those tiny shoes can wait.', 'care/tile-shoes', 'A pair of tiny baby shoes', 'Cute? Absolutely. Necessary? Not yet.', 'Let {o} practice barefoot on safe, warm floors.', [['When {s’ll} need shoes', D('p:feet')]]));
  // Dressing (Yarden, Dec 28): bodysuit first, then pants, at every age. No towel over the baby; nobody does that.
  // Why does {s} hate it? → lay it all out → the bodysuit, fast → pants → zips next time → still crying? From 4 months the reason changes: {s} rolls away.
  // → the floor → bodysuit in your lap → pants as {s} {roll|rolls} → a toy. Sources: AAP HealthyChildren "Dressing Your Newborn", Raising Children Network.
  // From 8 months (Jan 1): {s’s} off mid-pants → make sleeves a game → pants standing up → {s} {start|starts} helping → socks come off first.
  // Sources: AAP HealthyChildren "Dressing Your Newborn" (the "Where's the baby's hand?" game), NC Early Learning Progressions (8-10 months offers an arm;
  // undressing comes before dressing), NMSU Clothing Hints (10-12 months holds out arms and legs).
  const dressing = v => mo() >= 8 ? page('dressing',
      hero('Getting dressed', 'One leg in. And {s’s} gone.', 'Now that {s} can crawl, there are far more interesting things to do than get dressed.', pic('care/dress-escape', 'A baby crawling away across a rug with one leg in {p} pants and the other pant leg trailing behind')),
      corner('Fine. Everybody on the floor.', 'Lay out {p} clothes beside you so everything’s within reach.', 'mat'),
      sec('Start with {o} on your lap.', 'Sit {o} facing away from you. It’s harder to crawl away, and you’ve got both hands free.', pic('care/dress-lap', 'A baby sitting in a parent’s lap, facing away, with one hand coming out of a bodysuit sleeve')),
      sec('“Where’s that hand?”', 'Bunch up the sleeve and reach through for {p} hand. Then slide it up {p} arm.', shots([['care/dress-cuff', 'Reach through', 'Find {p} hand', 'A parent’s fingers holding a baby’s fist as it comes out of a sleeve'], ['care/dress-slide', 'Slide it up', 'Past {p} elbow', 'A parent’s hands sliding a bunched-up sleeve past a baby’s elbow']])),
      sec('For pants, go with the wiggles.', 'Every time {s} {turn|turns}, you get a new side to work on.', shots([['care/dress-pants', 'Back', 'Both feet in', 'A parent pulling pants up a baby’s raised legs'], ['care/dress-side', 'Tummy', 'Pull up the back', 'A parent pulling up the back of a baby’s pants'], ['care/dress-stand', 'Standing', 'Holding the sofa', 'A baby holding the edge of a sofa while a parent pulls up {p} pants', '45% 50%']])),
      gtk('There goes the sock. Again.', 'Taking clothes off is a skill, too. It just happens to come first.', 'sock'),
      corner('Then one day, {s’ll} help.', 'You’ll hold out a sleeve, and {s’ll} put {p} arm right through it.', 'heart'))
    : v > 1 ? page('dressing',
      hero('Getting dressed', 'Where are you going?', 'Rolling is a lot more fun than getting dressed.', pic('care/dress-roll', 'A baby on {p} tummy on a rug, grinning at a parent holding up a bodysuit')),
      corner('Fine. Everybody on the floor.', 'There’s nowhere to fall while you lay out {p} clothes.', 'mat'),
      sec('Start with the bodysuit.', 'Sit {o} in your lap, facing away. It’s harder to roll from there, and you’ve got both hands.', pic('care/dress-lap', 'A baby sitting in a parent’s lap, facing away, with one hand coming out of a bodysuit sleeve')),
      sec('Then let {o} roll.', 'Pants are easier. Each time {s} {turn|turns}, you get a new side to work on.', shots([['care/dress-pants', 'On {p} back', 'Slide the pants on.', 'A parent pulling pants up a baby’s raised legs'], ['care/dress-side', 'On {p} tummy', 'Pull up the back.', 'A parent pulling up the back of a baby’s pants while {s} {reach|reaches} for a toy']])),
      gtk('Still trying to escape?', 'Sing something silly. {S} might hold still just to hear how it ends.', 'chat'))
    : page('dressing',
      hero('Getting dressed', 'Well, {s} {hate|hates} this.', 'Cool air on {p} skin is a surprise, and so is a bodysuit sliding over {p} face.', pic('care/dress-cry', 'A baby in a diaper crying on a changing mat as a parent brings a white top toward {p} head')),
      sec('So have it all laid out first.', 'That way, you’re not hunting for pants while {s} {lie|lies} there cold.', pic('care/dress-ready', 'A bodysuit, tiny pants and a clean diaper laid out on a mat')),
      sec('Now the bodysuit, nice and fast.', 'The quicker it’s past {p} face, the better.', shots([['care/dress-scrunch', 'Over {p} head', 'Scrunch it up and keep the neck wide.', 'A bodysuit scrunched into a ring in a parent’s hands'], ['care/dress-cuff', 'Then {p} hand', 'Reach in through the cuff and guide it out.', 'A parent’s fingers holding a baby’s fist as it comes out of a sleeve']])),
      sec('Phew. The hard part’s over.', 'Snap the bodysuit over {p} diaper, then slide on {p} pants.', pic('care/dress-over', 'A parent pulling tiny pants up over a baby’s snapped bodysuit')),
      corner('Still crying?', 'You’re not doing it wrong. Lots of babies hate getting dressed at first.', 'heart'),
      gtk('Next time, try a zipper.', 'Zip-up pajamas never go over {p} face. Avoid ties at the neck, since they can catch.', 'shirt'));
  const nails = () => page('nails',
    hero('Nails', 'Not {p} cute little face!', '{S} did that. {P} nails are thin but sharp, so even a quick rub can leave a mark.', pic('care/nail-scratch', 'A sleeping newborn with a hand beside {p} cheek and one faint scratch')),
    sec('Pick a sleepy moment.', 'Those little fingers finally stop moving. Nails grow fast, so plan on once or twice a week.', trio([['bottle', 'After a feed', '{S’s} out cold'], ['tub', 'After a bath', 'Nails are softer'], ['sun', 'In good light', 'So you can see']])),
    sec('Keep {p} skin out of the way.', 'Pull the soft tip of {p} finger down, away from the nail. Then clip only the white part.', pic('care/nail-clip', 'Clippers at the white tip of a baby’s nail, with the fingertip pulled down out of the way')),
    sec('{P} toes are a little different.', 'They grow slower, so you’ll trim them less.', both([['Fingernails', 'Follow the curve.'], ['Toenails', 'Cut straight across.']])),
    gtk('You can always file them.', 'It’s slower, but gentler. Just don’t bite them, since your mouth’s germs can cause an infection.', 'nail'),
    corner('You nicked {o}. It’s okay.', 'It happens a lot. Press a clean cloth on it, and skip the bandage, since {s} could choke. Call if it looks red or swollen later.', 'heart'));
  const gums = () => page('gums',
    hero('Teeth', 'Even gummy smiles need cleaning.', 'Milk sits on {p} gums, even before there’s a single tooth in there.', pic('care/milk-lips', 'A sleepy baby after a feed with milk on {p} lips')),
    sec('All you need is a wet cloth.', 'Wrap it around a finger and rub {p} gums, top and bottom. No toothpaste yet.', tag('care/show-gums', 'A parent wiping a baby’s gums with a cloth on one finger', [['Wet cloth', 54, 61, 'l']])),
    corner('Morning and night is plenty.', 'By the first tooth, your finger in there will be old news to {o}.', 'moon'),
    corner('Then one day, a tooth!', 'The first tooth often comes around 6 months. That’s when you swap the cloth for a brush.', 'tooth', [['How to brush {p} first tooth', D('p:brush')]]),
    help({ say: 'If you see white patches that won’t wipe off. It may be thrush, a yeast infection.' }));
  // Teething (AAP HealthyChildren, Teething Pain): chilled, not frozen solid; frozen fruit only inside a feeder; no gels or necklaces. Teething doesn't cause
  // fever, but most parents expect it to. Pain reliever: the pediatrician gives the dose (ibuprofen only from 6 months).
  // Which tooth, and when (Dec 30, Yarden's idea). Ages: American Dental Association eruption chart. Upper arch on top, as you'd see {o} facing you.
  const teethChart = () => {
    const C = ['#f0b9a3', '#bfe3ea', '#cfd2f2', '#eee9de'], K2 = ['#8a3f22', '#17697a', '#474b8f', '#6b6558'];
    // group by position from the middle: 0 = front, 1 = next, 2 = pointy, 3-4 = back
    const up = [1, 2, 3, 3, 3], low = [0, 2, 3, 3, 3], w = [17, 14, 14, 18, 20];
    const arch = (g, sgn) => { let o = ''; const ang = [9, 27, 45, 64, 84]; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const t = ang[i] * Math.PI / 180, x = 100 + s * Math.sin(t) * 66, y = 104 - sgn * (8 + Math.cos(t) * 74); o += `<rect x="${(x - w[i] / 2).toFixed(1)}" y="${(y - 9).toFixed(1)}" width="${w[i]}" height="18" rx="7" fill="${C[g[i]]}" stroke="${K2[g[i]]}" stroke-width="1.6" transform="rotate(${(s * sgn * ang[i]).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return o; };
    return `<div class="teeth"><svg viewBox="16 10 168 190" role="img" aria-label="Baby teeth, colored by when they usually come in">${arch(up, 1)}${arch(low, -1)}<text x="100" y="74" text-anchor="middle">Top</text><text x="100" y="146" text-anchor="middle">Bottom</text></svg><ul>${[['Bottom front', '6–10 months'], ['Top front', '8–12 months'], ['Beside those', '9–16 months'], ['Pointy ones, molars', '13–33 months']].map(([a, b], i) => `<li><i style="background:${C[i]};border-color:${K2[i]}"></i><div><b>${a}</b><small>${b}</small></div></li>`).join('')}</ul></div>`; };
  const teething = () => page('teething',
    hero('Teething', 'Everything goes straight in {p} mouth.', '{S} may just be exploring, drool and all. Sore, swollen gums or fussier feeds hint at a tooth.', pic('care/look-teething', 'A baby chewing on a teething ring held in both hands')),
    sec('Cold feels good on sore gums.', 'So does something to press on. Stay with {o} while {s} {chew|chews}.', rows([['ring', 'A chilled teether', 'Keep two in the fridge and swap. Frozen solid is too hard on {p} gums.'], ['cloth', 'A cold, damp washcloth', 'Twist it into a little rope to gnaw on.'],
      ...(mo() >= 6 ? [['snow', 'Cold fruit in a mesh feeder', 'Once {s’s} started solids. Soft fruit, straight from the fridge.']] : []), ['hand', 'Your clean finger', 'Rub {p} gums before a feed, so it hurts less to suck.']])),
    sec('Rough night?', '', rows([mo() < 6 ? ['med', 'Infant Tylenol can help.', 'Ask {p} pediatrician how much. Ibuprofen isn’t safe until 6 months.'] : ['med', 'Infant Tylenol or ibuprofen can help.', 'Ask {p} pediatrician how much.'], ['string', 'Skip the gels and necklaces.', 'Numbing gels can make {o} sick, and a teething necklace can choke {o}.']])),
    gtk('A fever isn’t from teething.', 'Someone will tell you it is. Teething can make {o} fussy, but a fever means something else.', 'thermo', [['What to do about a fever', H('sick-fever')]]),
    sec('When will each tooth come in?', 'Usually the bottom front two are first. No teeth by 18 months? Ask at {p} checkup.', teethChart() + link(['How to brush {p} first tooth', D('p:brush')])),
    help({ say: 'If {s} {have|has} a fever or diarrhea, or won’t feed. That’s more than teething.' }));
  // Dec 28: one job, brushing it. The dentist lives on the 6–12 month page ("A dentist already?"). Is that a tooth? → toothpaste already? → how do I
  // get in there? → {s} {want|wants} the brush → when? Sources: AAP and KidsHealth (rice grain, twice a day), MedlinePlus (tiny circles, gum and tooth).
  const brush = () => page('brush',
    hero('First tooth', 'Wait, is that a tooth?', 'It’s barely poking through, but even a brand-new tooth can get a cavity.', pic('care/first-tooth', 'A laughing baby with one tiny tooth in the lower gum')),
    media('It’s time for toothpaste, too.', 'care/tiny-smear', 'A rice-grain smear of toothpaste on a baby toothbrush', 'Barely any, though.', 'A smear of fluoride toothpaste, the size of a grain of rice. It’s fine if {s} {swallow|swallows} it.'),
    sec('So how do you get in there?', 'Sit {o} on your lap, with {p} head against your chest. You’ll see right into {p} mouth.', pic('care/brush-lap', 'A dad brushing a baby’s first tooth, with {p} head resting back on his chest')),
    corner('Go all the way around it.', 'Use a soft brush and tiny circles, front and back, along the gum.', 'tooth'),
    sec('{S} {want|wants} the brush? Give {o} one.', '{S} can chew on {p} own while you get in there with the other.', pic('care/two-brushes', 'A baby chewing on a toothbrush while a mom holds a second one', '50% 40%')),
    sec('How often does one tooth need it?', 'Twice a day. Bedtime matters most, since milk can sit on it all night.', duo([['sun', 'Morning', 'After {p} first milk'], ['moon', 'Bedtime', 'After {p} last milk']])),
    sec('But what if…', '', qa([['bottle', '{S} {fall|falls} asleep feeding?', 'Move {p} last feed a little earlier, so there’s time to brush after it.'], ['moon', '{S} still {wake|wakes} up to eat?', 'That’s okay. Wipe {p} teeth after, and keep bottles out of the crib.']])),
    gtk('Book {p} first dentist visit.', 'Aim to go by {p} first birthday, even if {s} only {have|has} a tooth or two.', 'cal'));
  const sunHelp = () => help({ say: 'For any sunburn before age 1.', em: 'Call 911 if {s’s} hot and floppy or hard to wake. Until help comes, move {o} to the shade and cool {p} skin with water.' });
  const shade = () => page('shade',
    hero('Sun', 'Too little for sunscreen?', 'Yes, until about 6 months. {P} skin burns faster than yours, so shade does the job.', pic('care/shade-tree', 'A parent holding a baby in the shade of a tree, with bright sun on the grass beyond', '50% 40%')),
    sec('You can still get out of the house.', 'Find some shade, and skip the middle of the day if you can.', bar([[0, 'Better', 'Before 10 am'], [2, 'Strongest', '10 am to 4 pm'], [0, 'Better', 'After 4 pm']])),
    corner('What should {s} wear?', 'Light, loose sleeves and a wide-brim hat, so {s’s} covered but not hot.', 'shirt'),
    sec('Leave the blanket off {p} stroller.', 'It looks cozy, but it traps heat, even on a mild day. Use the canopy.', shots([['outings/shade-before', 'Blanket', 'Hot air can’t get out', 'A stroller covered with a blanket'], ['outings/shade-after', 'Canopy', 'Lets air through', 'A stroller with its canopy up']])),
    gtk('No shade anywhere?', 'Then a little sunscreen is okay on small spots, like {p} face and hands.', 'block'),
    sunHelp());
  const sunscreen = () => page('sunscreen',
    top('Sun', '{S} can wear sunscreen now.', 'You’ll still want shade and a wide-brim hat. This is for the bits they miss.', 'sunscreen'),
    corner('Which one do I buy?', 'SPF 30 or higher, “broad-spectrum.” Ones with zinc oxide are gentlest.', 'block'),
    corner('Test a little first.', 'Dab some on {p} back the day before. No rash? You’re good to go.', 'cream'),
    sec('Put it on before you leave.', 'It needs a little time to work, and it wears off while you’re out.', bar([[1, 'Before', '15 to 30 minutes ahead'], [0, 'Outside', 'Again every 2 hours'], [0, 'Reapply', 'If wet or sweaty']])),
    sec('Don’t forget the easy-to-miss spots.', 'Use plenty on all {p} bare skin, then check these.', trio([['ear', '{P} ears', 'Especially the tops'], ['shirt', '{P} neck', 'The back of it'], ['foot', '{P} feet', 'The tops']])),
    gtk('Good luck getting {o} to hold still.', 'Give {o} a toy to hold. Dot it on {p} cheeks first, then rub it in.', 'hand'),
    sunHelp());
  const pacifier = () => page('pacifier',
    hero('Pacifier', 'Go ahead, offer a pacifier.', /nurse|both/.test(milk()) ? 'At sleep times, it even lowers the risk of SIDS. Nursing? Wait until that’s going well.' : 'At sleep times, it even lowers the risk of SIDS. Offer it after a feed, never instead of one.', pic('care/look-paci', 'A baby asleep with a pacifier', '50% 0%')),
    sec('What makes one safe?', 'One solid piece, with a shield too wide to swallow. A bottle nipple isn’t a safe swap.', photo(S('paci-safe'), 'A one-piece silicone pacifier with a wide shield', [['One solid piece', 52, 64, 'b'], ['Wide shield', 67, 45, 'r']])),
    sec('And keep it plain.', '', both([['No strings or clips', 'Never put it around {p} neck or tie it to the crib.'], ['No dipping', 'Especially in honey, which isn’t safe before age 1.']])),
    gtk('Does the shape matter?', 'Not much. Round or flat, the best one is the one {s’ll} take. Try one or two in {p} size before you stock up.', 'paci'),
    sec('And if…', '', qa([['moon', 'It falls out while {s’s} asleep?', 'Let it be. You don’t need to put it back.'], ['soap', 'It hits the floor?', 'Boil it or run it through the dishwasher until {s’s} 6 months old.']])),
    headsup('While you’re washing it, check for rips.', 'A loose piece could choke {o}. Replace it as soon as you see one.', 'magnify'));
  // From 6 months (Dec 29): when do we stop? AAP/AAFP: limit it in the second six months, since it raises the risk of ear infections. Teeth problems come later, mostly after 2.
  const pacifierLater = () => page('pacifier',
    hero('Pacifier', 'Does {s} still need it?', 'It still helps with sleep. But all day long, it can lead to ear infections and, later, crooked teeth.', pic(S('paci-safe'), 'A one-piece silicone pacifier with a wide shield')),
    sec('Try saving it for sleep.', 'It’s easier than quitting all at once, and {s} still {get|gets} it when {s} {need|needs} it most.', both([['Hand it over', 'At naps and bedtime.'], ['Leave it behind', 'When {s’s} happy and playing.']])),
    sec('You might wonder…', '', qa([['heart', 'What if {s} {fuss|fusses} for it?', 'Try a cuddle, a toy or a teether first. {S} may just be bored.'], ['tooth', 'When should we be done?', 'Not yet. Aim for before age 2, when it can change how {p} teeth sit.'], ['soap', 'Do I still boil it?', 'Nope! However often it hits the floor, soap and water is fine now.']])),
    headsup('Don’t snip the tip.', 'It’s an old weaning trick, but a cut one can tear, and {s} could choke on a piece. Toss any with a rip.', 'magnify'));
  const feet = () => page('feet',
    hero('Shoes', 'Barefoot is best for now.', '{P} toes grip the floor like little fingers, and shoes get in the way.', tag('care/feet-bare', 'A baby’s bare feet on a wooden floor, with a tiny pair of shoes beside them', [])),
    corner('But the floor’s freezing!', 'Try socks with rubber dots on the bottom, so {s} {don’t|doesn’t} slip.', 'floor'),
    sec('Okay, so when do we buy a pair?', 'Once {s’s} walking outside, where the ground can hurt. Look for these two things.', shots([['care/shoe-bend', 'Soft soles', 'You can bend them', 'Two hands bending a small shoe in half'], ['care/feet-fit', 'Room to grow', 'One finger at the toe', 'A hand pressing the toe of a shoe']])),
    corner('They won’t fit for long.', 'Every month or two, check that gap while {s’s} standing.', 'foot'));
  // After the first birthday (Dec 29): the link says "Hello, toddler", so this answers what changes in everyday care, not only teeth.
  const after1 = () => page('after1',
    hero('After age 1', '{S} {have|has} opinions now.', 'Teeth, diapers, hair: {s} {want|wants} a say in all of it. Letting {o} help makes it easier.', pic('care/brush-turn', 'A toddler brushing {p} own teeth while dad waits with a second brush')),
    corner('Let {o} brush first.', '{S} mostly {chew|chews} it, so take your turn after, twice a day. A rice-grain smear is still enough.', 'brush'),
    media('Try diaper changes standing up.', S('wg-5'), 'A parent changing a baby who’s standing at a sofa', 'Lying down is boring now.', 'Let {o} hold the couch for the wet ones. Poop is still easier on {p} back.'),
    gtk('First haircut coming up?', 'Sit {o} on your lap, and save {p} favorite snack for the snipping part.', 'hair'),
    media('Walking outside? Time for shoes.', 'care/shoe-bend', 'Two hands bending a small shoe in half', 'Pick a pair you can bend.', '{S} still {need|needs} to feel the ground to balance.', [['What to look for', D('p:feet')]]),
    sec('{P} teeth need a little more, too.', '', rows([['tooth', 'Drooling again?', 'It could be the big back teeth, often in by 18 months.'], ['floss', 'Two teeth touching? Floss.', 'A brush can’t reach in between.'], ['cal', 'No dentist visit yet?', 'By now, it’s time for {p} first.']])));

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
    hero('Yellow skin', '{P} skin looks a little yellow.', 'It’s called jaundice, and lots of newborns get it.', `<div class="hviz">${shots([[S('yl-skin'), 'Yellow skin', 'It shows on {p} face first', 'A newborn with a yellow tint to {p} nose and cheeks'], [S('yl-dark'), 'Yellow eyes', 'Easier to see on darker skin', 'A newborn with yellow in the whites of {p} eyes']])}</div>`),
    sec('Why is {s} yellow?', '{P} liver is still learning to clear a yellow substance from {p} blood.', fade()),
    sec('Not sure? Try this by a window.', 'Yellow is easier to spot in daylight. On darker skin, check {p} eyes and gums.', `<div class="fin-sq">${shots([[S('yl-press'), '1. Press {p} nose', 'Gently, for a second', 'A fingertip pressing the tip of a newborn’s nose beside a window'], [S('yl-look'), '2. Let go and look', 'Yellow? Call {p} pediatrician', 'The same newborn after the finger lifts, with a pale yellow spot on the nose']])}</div>`),
    sec('Feeding {o} often helps it clear.', 'The yellow leaves in {p} poop, so more milk moves it out.', `<div class="fin-flow">${[['bottle', 'More milk'], ['diaper', 'More poop'], ['face', 'Less yellow']].map(([k, t]) => `<div><span class="fin-disc">${A[k]}</span><b>${t}</b></div>`).join('<i>→</i>')}</div>`),
    corner('Skip the sunbath.', 'You may hear that sunlight clears it. It isn’t a safe way to treat jaundice.', 'sun'),
    gtk('Still go to {p} checkup.', 'Even if {s} {look|looks} less yellow, only a bilirubin test can tell you how high {p} levels are.', 'cal'),
    help({ say: 'Today, if nobody’s checked it yet, or {s’s} still yellow after 2 weeks.', em: 'Call right away if it shows up in {p} first 24 hours, spreads to {p} belly, arms or legs, or {s’s} too sleepy to feed. Same for pale, chalky poop.' }));
  const breaths = () => { const up = (x, w, h) => `q${w / 2} ${-h} ${w} 0`; let d = 'M10 62'; for (let i = 0; i < 3; i++) d += up(0, 28, 60); d += 'h72'; for (let i = 0; i < 6; i++) d += up(0, 16, 52);
    return `<div class="hviz"><svg class="hckart" viewBox="0 0 302 104" role="img" aria-label="Regular breaths, a short pause, then quick breaths"><path d="${d}" fill="none" stroke="#17697a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Figtree,sans-serif" font-size="14" font-weight="700" fill="#17697a" text-anchor="middle"><text x="52" y="90">Breaths</text><text x="130" y="90">A pause</text><text x="222" y="90">Quick breaths</text></g></svg></div>`; };
  const breathing = () => page('breathing',
    hero('Breathing', '{P} breathing just paused.', 'It’s scary to watch! But a 5–10 second pause, then quick breaths, is common.', breaths()),
    corner('{S’s} still finding {p} rhythm.', 'Pauses are common in active sleep, and fade by about 6 months.', 'moon'),
    sec('Not sure? Count the pause.', 'If {s’s} breathing again before you get to 10, and {p} color looks normal, {s’s} okay.'),
    gtk('You don’t have to stay up.', 'It’s tempting to watch every breath. Lay {o} on {p} back in an empty crib, and get some rest.', 'crib'),
    help({ say: (mo() < 1 ? '' : 'If {s} {snore|snores} most nights. ') + 'Right away for pauses over 10 seconds, or over ' + (mo() < 2 ? 60 : 50) + ' breaths in a full minute.', em: 'Go to the ER if skin pulls in around {p} ribs. Call 911 if {s’s} blue or gray, gasping, or won’t wake.' }));
  const quirks = () => page('quirks',
    hero('Startles, hiccups, sneezes', '{S} just scared {r}.', 'It’s called a startle. {P} arms fling out, and it’s normal in the first months.', pic('care/startle', 'A newborn with both arms flung wide in a startle')),
    corner('A startle is one quick jump.', 'Not sure? Gently hold {p} arm. If it’s a startle, it stops. A bunch in a row? Film it and call right away.', 'hand'),
    gtk('Swaddling can keep {o} from waking {r}.', 'Always lay {o} on {p} back. Stop swaddling as soon as {s} {try|tries} to roll.', 'moon'),
    sec('Hiccups and sneezes are fine, too.', 'You’ll see a lot of both, and neither one hurts {o}.', rows([['bottle', 'Hiccups often come after feeds.', 'They pass by themselves.'], ['sniff', 'Sneezes clear {p} nose.', 'They don’t mean {s’s} getting a cold.']])),
    help({ say: 'If {s} also {cough|coughs}, or {have|has} trouble feeding. Right away for a fever.', em: 'Call 911 if {p} arm keeps jerking while you hold it, {p} body goes stiff, or {s} {don’t|doesn’t} respond to you.' }));
  // Dec 28: is that normal? → what else can those hormones do? → is that milk? → how long? Sources: MedlinePlus "Hormonal effects in
  // newborns" (gone by about 2 weeks); Mayo Clinic (2–4 weeks; fluid in the scrotum, a few months); AAP (scrotum that swells suddenly: call).
  const swelling = () => { const a = anat(); return page('swelling',
    hero('Swelling', '{P} chest looks a little puffy.', 'Pregnancy hormones are still in {p} body, and they can make {p} chest swell. Boys get it, too.', pic('care/puffy-chest', 'A parent’s fingertips resting on a newborn’s chest over {p} bodysuit')),
    sec('You might find these, too.', 'They all come from the same hormones, and they’re all normal.', trio([['hand', 'A small lump', 'Firm, under the nipple'], ['drop', 'A little milk', 'Just a drop or two'], ['diaper', 'Swelling below', a === 'girl' ? 'Around {p} labia' : a === 'boy' ? 'A puffy scrotum' : 'Labia or scrotum']])),
    gtk('Don’t squeeze {p} chest.', 'It’s tempting, but squeezing or massaging can cause an infection.', 'hand'),
    sec('Then it fades by itself.', a === 'girl' ? 'You just have to wait. A little lump under the nipple can last a few months.' : '{P} chest does, though a little lump can last a few months. A puffy scrotum is often extra fluid, and can take months.', zones([['The first days', 'Most puffy'], ['By 2–4 weeks', 'Usually gone']])),
    help({ say: 'Right away for a fever, or if the skin becomes red, warm or tender' + (a === 'girl' ? '.' : '. Same if {p} scrotum suddenly swells.') })); };
  // Dec 28: stuck shut this morning → unstick it → blocked or infected? → why is it back? → does it ever clear? Sources: KidsHealth and
  // Healthdirect "Blocked tear duct" (crusty after sleep; most clear by 1), Kaiser (warm water, clean cotton each wipe).
  const eyes = () => page('eyes',
    hero('Eyes', 'Good morning, sticky eye.', 'It’s often a blocked tear duct. Tears can’t drain, so they dry into goop.', pic('care/look-eyes', 'A cotton ball at the inner corner of a baby’s eye', '50% 40%')),
    sec('First, let’s unstick it.', 'Clean hands first. Wipe from nose to ear.', trio([['drop', 'Warm water', 'On a cotton ball'], ['eye', 'Hold it there', 'Till it softens'], ['cloth', 'New one', 'For every wipe']])),
    sec('Is it blocked, or infected?', 'Check the goop’s color and {p} eyelid.', pair(['Likely blocked', 'Watery, not red. Crusty after sleep.'], ['Maybe infected', 'A red, swollen lid, or yellow-green goo.'])),
    corner('It may be back after {p} nap.', 'It builds up while {s} {sleep|sleeps}. Wipe it as often as you need to.', 'moon'),
    gtk('Most clear up by age 1.', 'A gentle massage can help open the duct. Ask {p} pediatrician to show you.', 'steth'),
    help({ say: 'Right away for yellow-green goo, a red or swollen eye, or a lump by {p} nose.' }));
  // From 4 months (Dec 29): a goopy eye is now more often pink eye than a duct. Sources: AAP HealthyChildren "Eye Infections" (see the pediatrician; never old or
  // borrowed drops), AAO, KidsHealth (it spreads by touch). Needs pediatric review.
  const eyesOlder = () => page('eyes',
    hero('Eyes', 'Pink, goopy and stuck shut?', 'It may be pink eye. It often tags along with a cold, and usually clears in 7 to 10 days.', pic('care/pink-eye', 'A baby with one pink, slightly puffy eye and a parent holding a cotton pad', '50% 40%')),
    sec('First, let’s unstick it.', 'Clean hands first. Wipe from nose to ear.', trio([['drop', 'Warm water', 'On a cotton ball'], ['eye', 'Hold it there', 'Till it softens'], ['cloth', 'New one', 'For every wipe']])),
    sec('Is it really pink eye?', 'Look at the white part of {p} eye.', pair(['A blocked tear duct', 'Still white, but watery since birth. Most clear by age 1.'], ['Pink eye', 'Pink or red, and it came on in a day or two.'])),
    corner('Pink eye spreads fast.', 'Wash your hands after every wipe, and keep {p} towel separate. Otherwise, you’re next.', 'soap'),
    gtk('Don’t use old eye drops.', 'Leftover or borrowed ones could hurt {p} eye. Ask {p} pediatrician first.', 'med'),
    corner('Can {s} go to childcare?', 'Often, yes, but check first. Keep {o} home if {s} {have|has} a fever or {seem|seems} off.', 'house'),
    help({ say: 'The same day for a pink or red eye. Right away for a fever, or a very swollen eyelid.' }));
  // Dec 29: one of the most common newborn worries, and it had no page. Sources: AAP HealthyChildren "Your Baby's Head" (pulsing is normal; a sunken spot matters
  // with poor feeding and dry diapers), MedlinePlus (bulging while crying is normal, bulging while calm and upright is not), Mayo Clinic (safe to touch).
  const soft = () => page('soft',
    hero('Soft spot', 'Can you touch it?', 'Yes, gently. There’s a tough layer under {p} skin, so washing and brushing {p} hair are fine.', pic('care/soft-spot', 'A parent’s fingertips resting gently on top of a sleepy newborn’s head', '50% 40%')),
    sec('Why does {s} have one?', '{P} skull bones haven’t joined yet. That helped {o} fit through at birth, and leaves {p} brain room to grow.'),
    sec('It can look a little odd.', 'These are all normal when {s’s} well.', trio([['heart', 'It pulses', 'With {p} heartbeat'], ['sad', 'It puffs up', 'While {s} {cry|cries}'], ['face', 'It dips a little', 'When {s’s} upright']])),
    corner('Is {p} head pointy, too?', 'Being born is a squeeze. It usually rounds out in a week or two.', 'hair'),
    gtk('It closes by itself.', 'That’s usually sometime between 9 months and 2 years. They’ll check it at {p} visits.', 'steth'),
    help({ say: 'Right away if {p} soft spot looks sunken, especially if {s’s} feeding less or having fewer wet diapers.', em: 'Go to the ER if it bulges while {s’s} calm and upright.' }));
  const nose = () => page('nose',
    top('Stuffy nose', 'Someone’s got a noisy nose.', 'It’s tiny, and {s} {breathe|breathes} through it. Even a little mucus sounds like a lot.', 'sniff'),
    sec('Does it need clearing?', '', both([['Leave it', '{S’s} feeding well and breathing comfortably.'], ['Clear it', '{S’s} too stuffy to feed easily.']])),
    flow('Here’s how to clear it.', 'Do it right before a feed. {S} won’t like it, but it’s quick.', [['care/look-nose', 'Put 2 saline drops in each side.', 'Saline is salt water, sold at drugstores. Wait a minute.', 0, 'Saline drops going into a baby’s nose'],
      [S('ns-bulb'), 'Squeeze first, then place the tip.', 'Rest it just inside {p} nostril. Let go slowly to pull the mucus out.', 1, 'A parent squeezing a bulb syringe with its tip at a baby’s nostril'],
      ['', 'Feed {o} right away.', 'It’s easiest while {p} nose is clear. Stick to 3 times a day, so {p} nose doesn’t get sore.']]),
    help({ say: 'If {s’s} still too stuffy to feed. Right away for a fever, or over ' + (mo() < 2 ? 60 : 50) + ' breaths a minute.', em: 'Go to the ER if skin pulls in around {p} ribs. Call 911 for grunting or blue lips.' }));
  // Dec 28: {s} didn't react → was {s} just asleep or busy? → try it properly → what's coming next → the test. Sources: AAP HealthyChildren
  // "Hearing loss" (startle by 1 month, turn by 3–4 months); CDC (don't wait for a checkup; watch even after a passed test).
  // One list: the sound, what {s} does, and by when (AAP: startle by 1 month, turn by 3–4; KidsHealth: calms by 3; CDC: name by 9).
  const HEARS = [['bolt', 'The vacuum starts', '{S} {jump|jumps}.', 2], ['heart', 'You start talking', '{S} {settle|settles} or {smile|smiles}.', 2], ['ear', 'You talk beside {o}', '{S} {turn|turns} to find you.', 4], ['chat', 'You say {p} name', '{S} {look|looks} up.', 9]];
  const hearList = () => { const now = Math.max(0, HEARS.filter(r => mo() >= r[3]).length - 1); return `<div class="ckhears">${HEARS.map(([k, b, d, m], i) => `<div class="${m === HEARS[now][3] ? 'now' : ''}"><span class="hic c${i % 3}">${A[k]}</span><div><b>${F(b)}</b><small>${F(d)}</small></div><em>By ${m} month${m > 1 ? 's' : ''}</em></div>`).join('')}</div>`; };
  const hearing = v => page('hearing',
    hero('Hearing', 'Can {s} hear me?', v < 2 ? 'The dog barked, and {s} didn’t flinch. A sleepy baby can tune out a lot.' : mo() < 9 ? 'You called, and {s} didn’t look. {S} may not know {p} name yet, or {s’s} just busy.' : 'You called, and {s} didn’t look. Often {s’s} just busy with something better.', pic('care/hear-call', 'A baby busy with a toy while a parent calls from behind', '50% 45%')),
    corner('Try it where {s} can’t see.', 'When {s’s} calm, turn off the TV and talk from behind {o}.', 'eye'),
    sec('How can you tell {s} heard it?', 'Look for little reactions like these. Most babies do each one by the age shown.', hearList()),
    v > 1 ? sec('Watch which way {s} {turn|turns}.', 'If it’s always one side, tell {p} pediatrician, like “{s} {turn|turns} to {p} left, but not {p} right.”') : '',
    v ? '' : corner('Did {s} pass at the hospital?', '{P} pediatrician can look it up. If {s} didn’t, {s} {need|needs} a retest by 1 month.', 'pen'),
    gtk(v ? 'But {s} passed the test!' : 'Trust what you notice.', 'Hearing can change later. If something feels off, don’t wait to ask.', 'ear'),
    help({ say: v < 2 ? 'If loud noises don’t startle {o}, or {s} {don’t|doesn’t} turn to sounds by 4 months.' : v < 3 ? 'If {s} only {notice|notices} you once {s} {see|sees} you, not when you talk.' : 'If {s} {don’t|doesn’t} turn to sounds, or there’s no “mama” or “dada” by 12 months.' }));
  // Two photos of the same head from above, so the flat side is easy to spot.
  const heads = () => `<div class="hviz ckheads">${shots([[S('hd-even'), 'Even', 'Round on both sides', 'A baby’s head from above, evenly round'], [S('hd-flat'), 'Flat on one side', 'Flatter along one side of the back', 'A baby’s head from above, flat at the back on one side']])}</div>`;
  // The same crib twice, seen from above, with you on the same side. Swapping ends swaps which side of the head {s} rests on.
  const cribs = () => { const one = flip => { const hx = flip ? 228 : 72, d = flip ? -1 : 1;
      return `<svg viewBox="0 0 300 150" aria-hidden="true" font-family="Figtree,sans-serif"><rect x="20" y="8" width="260" height="98" rx="12" fill="#fff" stroke="#205b42" stroke-width="3"/><rect x="29" y="17" width="242" height="80" rx="7" fill="#e3f0e6"/><path transform="translate(${hx} 0) scale(${d} 1)" d="M20 38C50 30 104 32 132 42c9 4 9 26 0 30C104 82 50 84 20 76Z" fill="#fff" stroke="#205b42" stroke-width="2.4" stroke-linejoin="round"/><circle cx="${hx}" cy="57" r="25" fill="#f6dcc8" stroke="#205b42" stroke-width="2.4"/><path d="M${hx - 7} 80q7 9 14 0" fill="#f6dcc8" stroke="#205b42" stroke-width="2.4" stroke-linejoin="round"/><path d="M${hx - 11} 69h.1M${hx + 11} 69h.1" stroke="#205b42" stroke-width="5" stroke-linecap="round"/><path d="M${hx} 92v20" stroke="#205b42" stroke-width="2.2" stroke-dasharray="3 5" stroke-linecap="round"/><text x="150" y="137" text-anchor="middle" font-size="16" font-weight="700" fill="#205b42">You’re here</text><path d="M${hx} 114q0 18 ${flip ? -24 : 24} 18" fill="none" stroke="#205b42" stroke-width="2.2" stroke-dasharray="3 5" stroke-linecap="round"/></svg>`; };
    return `<div class="ckcribs"><div><b>Tonight</b>${one(0)}<small>${F('{S} {turn|turns} to {p} right')}</small></div><div><b>Tomorrow</b>${one(1)}<small>${F('{S} {turn|turns} to {p} left')}</small></div></div>`; };
  const headShape = v => page('head',
    hero('Head shape', '{P} head looks a little flat.', 'It’s still soft, so it flattens where it rests most. Look down from above to check.', heads()),
    corner('Will it hurt {o}?', 'No, and it won’t affect {p} brain. Most round out as babies sit up.', 'heart'),
    sec('Does {s} always look your way?', 'Switch ends, and {s’ll} turn the other way to find you. Always on {p} back, though.', cribs()),
    sec('Keep the weight off while {s’s} awake.', '', rows([['tummy', 'Do more tummy time.', v < 2 ? 'Build up to 15–30 minutes a day by 7 weeks.' : 'Several times a day, about an hour in total.'], ['seat', 'Spend less time in seats.', 'Car seats and swings press on it, too.']])),
    sec('You might wonder…', '', qa([['cal', 'Will {s} need treatment?', 'Most babies don’t. Show it at {p} next checkup, since earlier is easier.'], ['hair', 'Is a bald patch normal, too?', 'Yes. {P} hair rubs off where {p} head rests, and it grows back.']])),
    help({ say: 'If it gets worse, you feel a ridge, {p} ears look uneven, or {s} always {turn|turns} one way.' }));
  const belly = () => page('belly',
    hero('Belly button', 'That’s quite the outie.', 'It’s often a hernia, a small gap in {p} tummy muscles. Most close on their own.', pic('care/look-belly', 'A soft bulge at a baby’s belly button', '50% 45%')),
    sec('How do you know it’s okay?', 'Feel it once {s’s} calm. Crying makes it pop out more.', pair(['Can wait for a visit', 'It’s soft, and it goes back in.'], ['Can’t wait', 'It’s hard, swollen or tender, or it won’t go back in.'])),
    sec('Let it close on its own.', 'It can take a few years, often until age 4 or 5.', rows([['hand', 'Don’t tape a coin on it.', 'You may hear that one a lot. It doesn’t help, and can cause a rash.'], ['steth', 'Show it to {p} pediatrician.', 'The next visit is fine if it’s soft.']])),
    help({ say: 'If it keeps growing. Right away if it’s hard or sore, won’t go back in, or {s} {vomit|vomits}.' }));
  const crossing = v => page('crossing',
    hero('Eyes', v < 2 ? '{P} eyes go a little crossed.' : '{P} eyes are still crossing.', v < 2 ? 'Now and then is normal before 4 months. {P} eyes are learning to work together.' : 'By about 4 months, eyes usually move together. It’s time to get them checked.', pic('care/eye-young', 'A baby with one eye turned in toward the nose', '50% 40%')),
    v < 2 ? sec('How often does it happen?', '', pair(['Usually fine', 'It happens now and then, often when {s’s} tired.'], ['Worth a call', '{P} eyes are always crossed, or {s} {aren’t|isn’t} looking at your face.'])) + corner('They may only look crossed.', 'Wide skin over the bridge of {p} nose can make straight eyes look that way.', 'eye')
      : sec('You may only catch it for a second.', '', duo([['eye', 'A turned eye', 'In or out'], ['hair', 'A tilted head', 'To look at things']])) + corner('Why not wait and see?', 'If one eye does all the work, the other can get weaker. The good news? Starting early works best.', 'clock'),
    gtk('Try to catch it on camera.', 'It never seems to happen at the checkup, so bring a photo or video.', 'cam'),
    help({ say: (v < 2 ? 'If they never line up, or still cross after 4 months.' : 'If they still cross after 4 months.') + ' Right away for a white or cloudy pupil, even if you only see it in a photo.' }));
  // Photo-style diapers and stumps (made in Canva), not color dots, so they match the app's photos (Yarden, Dec 29).
  const dot = ([c, b, d]) => `<div><img src="assets/care/${c}.jpg?v=2" alt="" loading="lazy"><b>${F(b)}</b>${d ? `<small>${F(d)}</small>` : ''}</div>`;
  // How often follows how the family feeds and the baby's age (AAP: breastfed babies poop more at first, then may go days between).
  const often = v => { const m = milk(), f = m === 'formula', b = m === 'both';
    if (v === 0) return corner('How often should {s} go?', f ? 'Many formula-fed newborns poop once a day or more. Wet diapers count, too.' : 'Breastfed newborns often poop 3 or more times a day from day 5. Look for 6 wet ones, too.', 'cal');
    if (v < 3) return f ? corner('How often should {s} go?', 'Most days. With formula, {s} may skip a day or two. That’s fine, as long as it’s soft.', 'cal')
      : b ? corner('How often should {s} go?', 'The more breast milk {s} {have|has}, the longer {s} can go between poops. It should still be soft.', 'cal')
        : corner('How often should {s} go?', 'With breast milk, some babies go a week. That’s fine, as long as it’s soft.', 'cal');
    return corner('Solids change it, too.', '{P} poop gets thicker and smellier. You may even spot bits of dinner.', 'bowl'); };
  // Dec 28: once {s’s} eating, the question changes. Was that a blueberry? → is that red? → the smell → is {s} stuck? Sources: AAP HealthyChildren
  // (many colors of poop), INSPQ (bits of fruit and vegetables are normal), Johns Hopkins (foods can turn it red or black).
  const solidpoop = () => page('poop',
    hero('Poop', 'Was that a blueberry skin?', 'Probably. {S’s} still learning to chew, so bits can come out as they went in.', `<div class="hviz"><div class="ckcol n3" style="border-top:0;margin-top:0;padding-top:0"><p class="ckcap">What went in, and what comes out</p>${[['poop-carrot', 'Carrots', 'Orange'], ['poop-pea', 'Peas', 'Green'], ['poop-beet', 'Beets', 'Reddish']].map(dot).join('')}</div></div>`),
    sec('Red is often just dinner.', 'Think back to what {s} ate today.', pair(['Beets or tomatoes?', 'It should clear in a day or two. If not, call.'], ['No red food?', 'Call right away. It could be blood.'])),
    corner('It’s smellier now, too.', 'You can thank food for that.', 'face'),
      gtk('Squish round foods first.', 'Flatten blueberries and quarter grapes the long way, so they don’t get stuck.', 'bowl'),
    sec('Grunting is normal. Hard poop isn’t.', 'New foods can slow things down for a while.', pair(['Soft poop', 'It’s fine, even with a red face and straining.'], ['Hard, dry pebbles', 'That’s constipation. Call {p} pediatrician.'])),
    sec('Here’s what can help.', 'New foods take some getting used to.', trio([['bowl', 'Fruit', 'Pears, prunes, peaches'], ['drop', 'Water', 'Sips with meals'], ['arms', 'Leg bicycles', 'They help move gas']])),
    help({ say: 'If it’s hard, like pebbles. Right away if it’s bloody, black or white, or it’s watery and there’s no wet diaper in 6–8 hours.' }));
  const poop = v => v === 3 ? solidpoop() : page('poop',
    hero('Poop', 'Poop comes in a lot of colors.', v ? 'Color mostly comes from what {s} {eat|eats}, and how fast it moves through.' : 'It starts out black and sticky, then turns yellow, green or tan by day 5.', `<div class="hviz"><div class="ckcol${v ? '' : ' n6'}"><p class="ckcap">These are normal</p>${[...(v ? [] : [['poop-black', 'Black', 'First few days']]), ['poop-yellow', 'Yellow', v || milk() === 'formula' ? '' : 'Often seedy'], ['poop-green', 'Green', ''], ['poop-tan', 'Tan', ''], ['poop-brown', 'Brown', ''], ['poop-orange', 'Orange', '']].map(dot).join('')}</div><div class="ckcol n3"><p class="ckcap act">These need a call</p>${[['poop-white', 'White or gray', 'Like clay'], ['poop-tar', 'Black', v ? 'Like tar' : 'After day 5'], ['poop-red', 'Red', 'Even just streaks']].map(dot).join('')}</div></div>`),
    ...(v === 1 ? [gtk('Can’t tell if it’s black?', 'Wipe a little on white paper. Dark green can look black in the diaper.', 'magnify'),
      corner('How often should {s} go?', 'That changes a lot around now, and it depends on {p} milk.', 'cal', [['No poop for days. Is that okay?', D('look:1:nopoop')]])] : [
    often(v),
    sec('Grunting is normal. Hard poop isn’t.', v < 2 ? '{S’s} learning to push and relax at the same time, so it can look like a lot of work.' : 'Constipation is about how poop feels, not how hard {s} {push|pushes}.', pair(['Soft poop', 'It’s fine, even with a red face and straining.'], ['Hard, dry pebbles', 'That’s constipation. Call {p} pediatrician.'])),
    sec(v ? 'If it’s hard, here’s what helps.' : 'You can help {o} along.', '', duo([['arms', 'Bicycle {p} legs', 'It helps move gas along'], v < 3 ? ['bottle', 'Feed as usual', 'Milk keeps {p} poop soft'] : ['bowl', 'Pears, prunes, peaches', 'They help soften hard poop']]))]),
    help({ say: (v ? 'If it’s hard, like pebbles.' : `If it’s under ${milk() === 'formula' ? 'one' : '3'} a day after day 5.`) + ` Right away if it’s bloody, white${v ? ' or black' : ', or still black by then'}. Same if it’s watery, with no wet diaper in 6–8 hours.` }));

  /* ---------- No poop for days (Dec 28) ----------
     The 1–3 months card asks this, and used to open the color page. Sources: AAP HealthyChildren "How can I tell if my baby is
     constipated?" (breastfed: several days, even a week, after the first month; formula: most days, 1–2 days between);
     KidsHealth (soft is fine however often; swollen belly or vomiting: call right away; no laxatives unless told to). */
  const poopWeek = on => `<div class="hviz"><p class="ckcap">${F('One baby’s week · example')}</p><div class="ckweek" role="img" aria-label="Poop on ${on.length} ${on.length === 1 ? 'day' : 'days'} of the week">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<div class="${on.includes(i) ? 'on' : ''}"><span>${on.includes(i) ? A.diaper : ''}</span><b>${d}</b></div>`).join('')}</div></div>`;
  const nopoop = () => { const m = milk(), f = m === 'formula', b = m === 'both';
    return page('nopoop',
      hero('Poop', f ? 'No poop today?' : b ? 'No poop in a couple of days?' : 'No poop since Tuesday?', f ? 'With formula, most babies go most days. A day or two off can still be fine.' : b ? 'The more breast milk {s} {have|has}, the longer {s} may go. A few days can be fine.' : 'Breast milk leaves so little behind that some babies go days, or even a week.', poopWeek(f ? [0, 1, 3, 4, 6] : b ? [0, 2, 5] : [1])),
      sec('Go by the poop, not the calendar.', '', pair(['Soft and squishy', 'That’s fine, even after a few days off.'], ['Hard, dry pebbles', 'That’s constipation. Time to call.'])),
      sec('But is {s} okay?', 'A quick look tells you more than the calendar.', trio([['diaper', 'Wet diapers', '6 or more a day'], ['tummy', 'Tummy', 'Nice and soft'], ['bottle', 'Feeds', 'Eating as usual']])),
      corner('All that grunting, though.', 'Pushing and relaxing at the same time takes practice.', 'face'),
      sec('Want to help things along?', 'Skip water, juice and laxatives unless {p} pediatrician suggests them.', duo([['arms', 'Bicycle {p} legs', 'It helps move gas along'], ['bottle', 'Feed as usual', 'Milk keeps poop soft']])),
      gtk('Then it all comes at once.', 'After a few days off, the next one can be a big one. Pack the spare outfit.', 'layer'),
      help({ say: `If it’s hard, or it’s been over ${f ? '2 days' : 'a week'}. Right away for blood, vomiting or a swollen belly.`, links: [['Which colors are normal?', D('look:1:poop')]] })); };

  /* ---------- Rashes ---------- */
  // Diaper rash or yeast: where the red sits is what tells them apart, so it's drawn on a diaper.
  // The second change, drawn: what comes off and what stays.
  const creamSteps = () => { const cream = '<path d="M14 50c-4-20 14-34 36-33s40 12 37 32-20 31-40 30S18 68 14 50Z" fill="#fff" stroke="#cfd8d6" stroke-width="2"/>', bare = '<path d="M36 44c2-9 12-14 20-11s15 9 12 18-12 13-20 11-14-9-12-18Z" fill="#efa9a0"/>', poop = '<path d="M36 44c2-9 12-14 20-11s15 9 12 18-12 13-20 11-14-9-12-18Z" fill="#a9782f"/>';
    const art = i => `<svg viewBox="0 0 100 92" aria-hidden="true"><rect width="100" height="92" rx="14" fill="#f8d9cf"/>${i < 2 ? cream + (i ? bare : poop) : cream + '<path d="M33 45c3-12 14-16 24-13s18 11 14 22-15 15-24 12-17-11-14-21Z" fill="#fff" stroke="#17697a" stroke-width="2.4" stroke-dasharray="4 4"/>'}</svg>`;
    return `<div class="ckcream">${[['Poop on top', 'Of clean cream'], ['Wipe just that', 'Leave the rest'], ['Top it up', 'Where it’s bare']].map(([b, d], i) => `<div>${art(i)}<b>${b}</b><small>${d}</small></div>`).join('')}</div>`; };
  const RASH = {
    diaper: () => [hero('Diaper rash', 'Poor little bottom.', 'Pee and poop sting, and the diaper rubs. That’s why it’s red right where it touches.', pic('care/rash-diaper', 'A parent lifting the side of a diaper, showing a flat pink patch on the hip')),
      corner('It’s not something you did.', 'Most babies get it at some point, even with plenty of changes.', 'heart'),
      sec('Here’s how to clear it up.', 'It usually heals in 2–3 days.', quad([['diaper', 'Change {o} often', 'Right away, if it’s poop'], ['drop', 'Clean with water', 'Or fragrance-free wipes'], ['sun', 'Air it out', 'A few minutes on a towel, no diaper'], ['cream', 'Diaper cream', 'With zinc, and thick like frosting']])),
      sec('Next change, don’t start over.', 'Scrubbing off every bit of cream can make {p} skin sorer. Clean cream can stay.', creamSteps()),
      media('Not better after 3 days?', 'care/rash-yeast', 'A bright red skin fold beside a diaper, with small red spots around it', 'It may be yeast.', 'Look for bright red skin folds, with small spots nearby.', [['How to treat a yeast rash', D('rash:yeast')]]),
      help({ say: 'If it’s no better in 3 days, or you see blisters or pus. Right away if {s} {have|has} a fever.' })],
    yeast: () => [hero('Yeast rash', 'You’ve tried the cream. It’s still there.', 'It might be yeast. Look for bright red skin folds with little spots around them.', tag('care/rash-yeast', 'Red skin in the fold beside a diaper, with small red spots around it', [['Red in the fold', 46, 40, 'l'], ['Small spots', 64, 56, 'r']])),
      corner('Yeast loves damp diapers.', 'That’s why it’s so common. It isn’t anything you did.', 'diaper'),
      sec('Why isn’t the cream helping?', 'Diaper cream can’t clear yeast. Ask {p} pediatrician which antifungal cream to use.', seq([['sun', 'Air', 'Clean and dry'], ['med', 'Antifungal', 'A thin layer'], ['cream', 'Diaper cream', 'On top']]), [['Skin folds clear? Treat diaper rash', D('rash:diaper')]]),
      gtk('Did {s} just have antibiotics?', 'They can set off a yeast rash, so mention it when you call.', 'med'),
      help({ say: 'If it’s no better after a few days of the cream. Right away if {s} {have|has} a fever.' })],
    peeling: () => [hero('Peeling skin', '{P} skin is flaking off.', '{S} spent months floating in water, so that top layer dries out and flakes off now.', pic('care/rash-peeling', 'Dry, flaky skin on a newborn’s foot')),
      corner('So what do you do about it?', 'Nothing! Let the flakes fall off by themselves. It shouldn’t hurt {o}.', 'hand'),
      gtk('You can skip the lotion.', '{P} skin doesn’t need it. If you’d like to use one, pick a fragrance-free kind.', 'cream'),
      notq('Does it keep coming back?', 'care/rash-eczema', 'It may be eczema.', 'Those patches are rough and itchy.', 'rash:eczema', 'What eczema looks like'),
      help({ say: 'If you see deep cracks or bleeding, or it’s still dry after a month.' })],
    eczema: () => [hero('Eczema', 'Is it eczema or dry skin?', 'Eczema itches, and it keeps coming back. Dry skin gets better with a little lotion.', pic('care/rash-eczema', 'Dry, rough patches on a baby’s cheek')),
      corner('You didn’t cause it.', 'It often runs in families, along with allergies and asthma.', 'heart'),
      sec('Here’s what it looks like.', 'Rough patches {s} may rub or scratch, often on {p} cheeks, arms and legs.', both([['On lighter skin', 'Pink or red.'], ['On darker skin', 'Brown, purple or gray.']])),
      sec('The trick is keeping {p} skin moist.', 'Dry skin makes eczema itchier, so try these every day.', rows([['tub', 'Keep baths short and lukewarm.', 'Hot water dries {p} skin.'], ['cream', 'Put on thick cream after a bath.', 'Do it while {p} skin is damp, at least once a day.'], ['soap', 'Go fragrance-free.', 'That means soap and laundry detergent, too.']])),
      notq('Is it only on {p} chin?', 'care/rash-drool', 'It may be drool rash.', 'It stays where drool touches {p} skin.', 'rash:drool', 'What drool rash looks like'),
      ...(mo() >= 3 && mo() < 9 ? [gtk('Ask about peanut now.', 'With bad eczema, starting it early can help prevent an allergy. Ask {p} pediatrician before the first taste.', 'bowl')] : []),
      help({ say: 'If it cracks, oozes or won’t stop itching. Right away for yellow crusts, pus, painful blisters or a fever.' })],
    newborn: () => [hero('Newborn marks', '{S} came with a few marks.', 'Most newborns do, and most marks fade on their own.', `<div class="hviz">${shots([['care/rash-newborn', 'Milia', 'Tiny white dots on the face', 'Tiny white dots on a newborn’s nose'], ['care/mark-stork', 'Stork bites', 'Pink marks that darken when {s} {cry|cries}', 'Pink patches on a newborn’s eyelids']])}</div>`),
      sec('Blue-gray marks are common, too.', 'They’re often on {p} back or bottom. They don’t hurt, and most fade over time.', pic(S('mk-slate'), 'A flat blue-gray patch on the back of a baby’s shoulder', '50% 45%')),
      corner('Get them in {p} chart.', 'They can look like bruises, so ask to have them written down.', 'pen'),
      mo() < .5 ? media('Red blotches with tiny bumps?', 'care/rash-etn', 'Red blotches with tiny pale bumps on a newborn’s chest', 'It’s probably newborn rash.', 'About half of babies get it. It fades within a week or so.') : notq('Seeing little bumps instead?', 'care/rash-acne', 'It may be baby acne.', 'It starts around 2–4 weeks.', 'rash:acne', 'What baby acne looks like'),
      help({ say: 'If one bleeds or grows fast, or a new blue one shows up.' + (mo() < 1 ? ' Right away for blisters or a fever.' : '') })],
    acne: () => [hero('Baby acne', 'Pimples? Already?', 'It’s baby acne. It shows up around 2–4 weeks and clears by 4–6 months.', pic('care/rash-acne', 'Small bumps on a baby’s cheeks')),
      corner('It bothers you more than {o}.', 'It doesn’t itch. It may just look redder when {s’s} warm or fussy.', 'face'),
      sec('The hard part is leaving it alone.', 'Baby acne clears by itself. Creams and oils can make it worse.', trio([['drop', 'Wash gently', 'Water, once a day'], ['hand', 'Hands off', 'Don’t squeeze'], ['cream', 'Skip creams', 'And acne products']])),
      notq('Are the bumps on {p} neck, too?', 'care/rash-heat', 'It may be heat rash.', 'Those bumps show up where {s} {sweat|sweats}.', 'rash:heat', 'What heat rash looks like'),
      help({ say: 'If bumps fill with pus, or it’s not gone by 6 months. Right away if {s} {have|has} a fever.' })],
    cradle: () => [hero('Cradle cap', 'That’s a lot of flakes.', 'It’s cradle cap. Extra skin oil makes the flakes stick. You didn’t cause it.', pic('care/rash-cradle', 'Greasy, yellow flakes on a baby’s scalp')),
      sec('Can you get the flakes off?', 'Yes, but don’t pick. Rub in a little oil and wait a few minutes, or overnight if they’re thick.', seq([['oil', 'Loosen', 'Petroleum jelly or mineral oil'], ['brush', 'Brush', 'Gently, with a soft brush'], ['soap', 'Shampoo', 'Get all the oil out']])),
      corner('Wait, did I just brush off {p} hair?', 'A little may come off with the flakes. Don’t worry, it grows back.', 'hair'),
      sec('You might wonder…', '', qa([['ear', 'Why are {p} eyebrows flaking, too?', 'It’s not always just the scalp. It shouldn’t itch or bother {o}, though.'], ['tub', 'How do I keep it away?', 'Wash just {p} hair every other day till it clears. Most is gone by age 1.']])),
      notq('Is it dry and itchy instead?', 'care/rash-eczema', 'It may be eczema.', 'Those patches are rough, not greasy.', 'rash:eczema', 'What eczema looks like'),
      help({ say: 'If it spreads to {p} neck or body, turns red and weepy, or bumps fill with pus.' })],
    heat: () => [hero('Heat rash', 'Somebody got too warm.', 'Heat rash comes from sweat. It fades a day or two after {s} {cool|cools} down.', pic('care/rash-heat', 'Tiny red bumps on a baby’s neck and chest')),
      sec('Look where sweat gets trapped.', 'Heat rash likes these spots best.', trio([['shirt', '{P} neck', 'Under the chin'], ['heart', '{P} chest', 'Under layers'], ['arms', '{P} folds', 'Arms and legs']])),
      sec('Then, help {o} cool off.', '', rows([['sun', 'Find some shade.', 'Or a cooler room.'], ['shirt', 'Take off a layer.', 'That’s often all it takes.'], ['cream', 'Skip the cream.', 'It traps heat in, which makes the rash worse.']]), [['How many layers does {s} need?', D('t:clothes:' + Math.min(stage(), 2))]]),
      mo() < 6 ? notq('Are the bumps on {p} cheeks?', 'care/rash-acne', 'It may be baby acne.', 'Those bumps are on the cheeks and nose.', 'rash:acne', 'What baby acne looks like') : '',
      help({ say: 'If it’s not gone in 3 days, or bumps fill with pus. Right away if {s} {have|has} a fever.' })],
    // Drool rash shows on the chin, cheeks, neck folds and chest; dry it, then seal it with an ointment (Scripps, WebMD). Ointment, not lotion.
    drool: () => [hero('Drool rash', 'That chin never stays dry.', 'Drool can make {p} chin, neck folds and chest sore.', pic('care/drool-spots', 'A drooly baby with pink, chapped patches on the chin, neck and upper chest')),
      sec('Lift up {p} bib for a second.', 'It can look dry on top and be soaked underneath, right against {p} skin.', pic('care/bib-lift', 'A parent lifting a bib to show the damp underside', '50% 60%')),
      sec('Dry it first, then seal it.', 'Ointment works better than lotion here, because it keeps the drool off.', seq([['cloth', 'Pat dry', 'Don’t rub'], ['cream', 'Ointment', 'Before feeds, too'], ['shirt', 'Dry bib', 'Off for sleep']])),
      gtk('Pick a thick, plain ointment.', 'Petroleum jelly is fine. So is an oatmeal one, if it’s fragrance-free.', 'cream'),
      mo() >= 4 ? corner('It could be a tooth coming.', 'Sore gums make babies drool more.', 'tooth', [['Is {s} teething?', D('p:teething')]]) : '',
      notq('Are there patches on {p} arms, too?', 'care/eczema-arm', 'It may be eczema.', 'It shows up on arms and legs, where drool doesn’t reach.', 'rash:eczema', 'What eczema looks like'),
      help({ say: 'If it turns bright red, cracks or oozes, or it’s no better after a week.' })],
    hfm: () => [hero('Hand, foot and mouth', 'Spots on {p} hands and feet?', 'It’s likely hand, foot and mouth, a common virus. It usually clears in 7–10 days.', pic('care/rash-hfm', 'Small spots on a baby’s palms')),
      corner('Check {p} mouth, too.', 'Mouth sores can hurt. {S} may have a fever at first, too.', 'lips2'),
      sec('How do I get {o} to drink?', 'Go cool, small and often. If it hurts too much, ask {p} pediatrician about pain relief.', duo([['bottle', 'Cool milk', 'It’s easier on sores'], ['clock', 'Little sips', 'More often than usual']])),
      sec('You might wonder…', '', qa([['soap', 'Can I catch it, too?', 'You might. It spreads through spit and poop, so wash your hands a lot.'], ['house', 'When can {s} go back to childcare?', 'Often once {s’s} been fever-free for 24 hours and is playing again, even with spots. Check their rules.'], ['hand', 'Is {p} skin supposed to peel?', 'It can, on {p} fingers and toes, in a week or two. It’s harmless.']])),
      help({ say: mo() < 6 ? 'If {s’s} under 6 months. Right away for a fever, or if {s} won’t drink.' : `At ${feverTemp(mo())}, or a fever past a day. Right away if {s} won’t drink, or {p} diapers stay dry.`, em: 'Call 911 if {s’s} hard to wake.' })],
    hives: () => [hero('Hives', 'Those welts are likely hives.', 'They’re raised, itchy bumps that move around. One fades while another pops up.', pic('care/rash-hives2', 'Raised, puffy pink welts on a baby’s upper arm')),
      sec('Did {s} just try something new?', 'If so, stop it and call {p} pediatrician now. If not, it’s often a virus.', duo([['bowl', 'A new food', 'In the last 2 hours'], ['med', 'A new medicine', 'In the last few days']])),
      gtk('Snap a photo.', 'Welts can fade within hours, so they may be gone by the time {s’s} seen.', 'cam'),
      corner('A cool bath helps the itch.', 'Before you give {o} any medicine, ask {p} pediatrician what’s safe.', 'tub'),
      help({ say: 'If they last past a day. Right away if they’re all over, or came after a food or medicine.', em: 'Call 911 for trouble breathing or swallowing, swollen lips or tongue, vomiting, or if {s’s} floppy. EpiPen first, if {s} {have|has} one.' })],
    roseola: () => [hero('Roseola', 'First the fever, now a rash.', 'It’s often roseola, a common virus from about 6 months to 2 years.', pic('care/rash-roseola2', 'Small, separate pink spots across a baby’s chest')),
      sec('The hard part is probably over.', 'Spots show up as the fever ends. They don’t need any cream, but {s} may be cranky.', zones([['The fever', 'Often high, for 3–5 days'], ['The rash', 'Fades in a few days']])),
      corner('When can {s} see friends?', 'Once {p} fever’s been gone for 24 hours, even with the rash.', 'heart'),
      help({ say: 'If wet diapers drop. Right away if {s} won’t feed, or still {have|has} a fever with the rash.', em: 'Call 911 for a seizure, purple spots with a fever, or if {s’s} hard to wake.' })],
    strawberry: () => [hero('Strawberry mark', 'That red bump is growing.', 'It may be a strawberry mark, a common birthmark that’s usually harmless.', pic('care/rash-strawberry', 'A raised red birthmark on a baby')),
      sec('It grows for a while, then fades.', 'Most go away without any help. {P} pediatrician may call it a hemangioma.', zones([['First, it grows', 'Fastest at 1–3 months'], ['Then, it fades', 'Slowly, over years']])),
      corner('Some babies need medicine.', 'It can stop a mark from growing, and works best early. So call soon.', 'med'),
      sec('Where it is matters more than size.', 'Marks in these spots are more likely to need medicine.', trio([['face', '{P} face', 'Eyes, nose, lips'], ['diaper', 'Diaper area', 'It can get sore'], ['shirt', '{P} neck', 'It can rub']])),
      gtk('Take a photo every week.', 'It’s hard to see it change day to day. Photos help {p} pediatrician see it.', 'cam'),
      help({ say: 'Soon, even if it’s small. Right away if it bleeds, or it’s near {p} eye, nose, mouth or diaper area.' })]
  };

  /* ---------- Two index pages and the rash finder ---------- */
  const ptiles = (l, extra = '') => `<div class="cktiles"${extra}>${l.map(([src, t, r, x, d, art]) => `<button ${x || ''} onclick="${D(r)}">${art ? `<span class="ckdraw">${art}</span>` : `<img src="assets/${src}.jpg?v=1" alt="" loading="lazy">`}<b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</button>`).join('')}</div>`;
  const T = { sponge: ['care/tile-sponge', 'Sponge bath', 'p:sponge'], tub: ['care/tile-tub', 'First tub bath', 'p:tub'], bed: ['care/tile-bathbed', 'Bedtime bath', 't:bath:2'], big: ['care/tile-bigtub', 'The big tub', 'p:bigtub'], cord: ['care/tile-cord', 'Cord stump', 'cord'], nails: ['care/tile-nails', 'Tiny nails', 't:nails:0'],
    dress: ['care/tile-dress', 'What to wear', 't:clothes:0'], on: ['care/dress-ready', 'Getting dressed', 'p:dressing'], blow: ['care/steps/dn-ruffle', 'Blowouts', 'p:blowout'], paci: ['care/tile-paci', 'Pacifiers', 'p:pacifier'], shade: ['care/tile-hat', 'Sun and shade', 't:sun:0'], block: ['care/tile-hat', 'Sunscreen', 't:sun:3'], gums: ['care/tile-cloth', 'Wiping gums', 'h:gums:0'], teeth: ['care/tile-teether', 'Sore gums', 'p:teething'], brush: ['care/tile-brush', 'First teeth', 'p:brush'], feet: ['care/tile-shoes', 'Shoes or not?', 'p:feet'] };
  const dp = v => ['care/tile-diaper', v < 2 ? 'Diapers' : 'Wriggly diapers', 'h:diapers:' + Math.min(v, 2)], sk = v => ['care/tile-cream', 'Skin care', 'h:skin:' + Math.min(v, 2)];
  const how = v => { T.dress[2] = 't:clothes:' + v; return page('how',
    top('Show me how', 'You’ve got this.', 'Each one takes a few minutes, and gets easier every time.', 'hands'),
    sec('Pick one to start.', '', ptiles([[T.sponge, dp(0), T.blow, T.cord, T.dress, T.on, T.nails, T.paci, T.shade, T.gums], [T.tub, dp(1), T.blow, sk(1), T.dress, T.on, T.nails, T.gums, T.shade, T.paci], [dp(2), T.blow, T.teeth, T.bed, T.dress, T.on, sk(2), T.nails, T.shade, T.gums], [T.brush, T.big, T.feet, T.nails, T.block, sk(3), dp(3), ['feeding/meals', 'After meals', 'h:skin:3'], T.paci, T.blow]][v]))); };
  const R3 = [[['care/rash-newborn', 'Newborn marks', 'rash:newborn'], ['care/rash-peeling', 'Peeling skin', 'rash:peeling']], [['care/rash-acne', 'Baby acne', 'rash:acne'], ['care/rash-cradle', 'Cradle cap', 'rash:cradle']], [['care/rash-drool', 'Drool rash', 'rash:drool'], ['care/rash-eczema', 'Eczema', 'rash:eczema']], [['care/rash-heat', 'Heat rash', 'rash:heat'], ['care/rash-eczema', 'Eczema', 'rash:eczema']]];
  const look = v => { const L = (k, t, d, r) => [k, t, d, D(r)], n = v;
    const X = { cord: L('blood', 'Crust or blood on the cord', 'A little is part of healing.', 'cord'), yellow: L('eye', 'Yellow skin', 'It’s called jaundice.', 'look:0:yellow'), br: L('lungs', 'Pauses in {p} breathing', 'Then a few quick breaths.', `look:${n}:breathing`), q: L('sniff', 'Hiccups, sneezes, jolts', 'All part of the first months.', 'look:0:quirks'), sw: L('spots', 'Swollen chest or genitals', 'From pregnancy hormones.', 'look:0:swelling'), ey: L('drop', 'Sticky or watery eyes', v < 2 ? 'Often a blocked tear duct.' : 'It could be pink eye.', `look:${n}:eyes`), no: v < 2 ? L('face', 'A stuffy, noisy nose', 'When to clear it, and how.', `look:${n}:nose`) : ['face', 'A stuffy or runny nose', 'It could be a cold.', H('cold')], so: L('hair', 'A soft spot or pointy head', 'Both are normal at first.', `look:${n}:soft`), ea: ['ear', 'Tugging {p} ear', 'Often just a new discovery.', H('sick-ear')], he: L(v < 2 ? 'ear' : 'chat', 'Not reacting to sounds', 'How {s} {hear|hears}, and when to ask.', `look:${n}:hearing`), hd: L('head', 'A flat spot or bald patch', 'From lying on {p} back.', `look:${n}:head`), be: L('tummy', 'A bulging belly button', 'It’s often a small hernia.', 'look:1:belly'), cr: L('pupil', 'Eyes that cross or wander', v < 2 ? 'Common before 4 months.' : 'Worth a check after 4 months.', `look:${n}:crossing`), te: L('ring', 'Drool and sore gums', 'It could be a tooth.', 'p:teething') };
    const T3 = { cord: ['blood', 'Cord stump'], yellow: ['eye', 'Yellow skin'], br: ['lungs', 'Breathing'], q: ['sniff', 'Hiccups and jolts'], sw: ['spots', 'Swollen chest'], ey: ['drop', 'Goopy eyes'], no: ['face', 'Stuffy nose'], so: ['hair', 'Soft spot'], ea: ['ear', 'Tugging {p} ear'], he: ['chat', 'Can {s} hear?'], hd: [X.hd && X.hd[0], 'Flat spot'], be: [X.be && X.be[0], 'Belly button'], cr: [X.cr && X.cr[0], 'Crossed eyes'], te: [X.te && X.te[0], 'Teething'] };
    const po = ['diaper', 'Poop', D(`look:${v}:poop`)], it = k => [T3[k][0], T3[k][1], X[k][3]];
    const skin = v ? R3[v] : [...R3[0], ['care/look-yellow', 'Yellow skin', 'look:0:yellow']];
    return page('look', top('Is that normal?', 'Odd? Yes. Normal? Usually.', 'Tap what you’re seeing.', 'magnify'),
      sec('Something on {p} skin?', '', ptiles(skin, v ? '' : ' data-n="3"'), [['See every rash', D(`look:${v}:rash`)]]),
      sec('Something else?', '', tap([['so', 'ey', 'cr', 'no', 'br', 'q', 'cord', 'po', 'sw'], ['so', 'hd', 'cr', 'ey', 'no', 'he', 'br', 'be', 'po'], ['te', 'ea', 'cr', 'ey', 'no', 'he', 'hd', 'br', 'po'], ['te', 'ea', 'ey', 'no', 'he', 'po']][v].map(k => k === 'po' ? po : it(k))), [['Signs that can’t wait', H('ph-urgent')]])); };
  const N = { diaper: ['care/rash-diaper', 'Diaper rash', 'Red where it rubs'], drool: ['care/rash-drool', 'Drool rash', 'Chin, neck or chest'], eczema: ['care/rash-eczema', 'Eczema', 'Rough, itchy patches'], heat: ['care/rash-heat', 'Heat rash', 'Tiny bumps in the folds'], acne: ['care/rash-acne', 'Baby acne', 'Bumps on {p} cheeks'], cradle: ['care/rash-cradle', 'Cradle cap', 'Greasy, yellow flakes'], newborn: ['care/rash-newborn', 'Newborn marks', 'Blotches, dots, patches'], peeling: ['care/rash-peeling', 'Peeling skin', 'Dry, papery flakes'], strawberry: ['care/rash-strawberry', 'Strawberry mark', 'Raised and bright red'], hives: ['care/rash-hives2', 'Hives', 'Welts that move around'], roseola: ['care/rash-roseola2', 'Roseola', 'Right after a fever'], hfm: ['care/rash-hfm', 'Hand, foot and mouth', 'Check {p} mouth, too'] };
  const ORDER = [['diaper', 'newborn', 'acne', 'peeling', 'cradle', 'heat'], ['diaper', 'acne', 'cradle', 'eczema', 'drool', 'heat'], ['drool', 'diaper', 'eczema', 'heat', 'cradle', 'hives'], ['diaper', 'drool', 'eczema', 'hives', 'roseola', 'hfm']];
  const AT = { face: ['acne', 'drool', 'eczema', 'hives', 'newborn', 'strawberry'], body: ['heat', 'eczema', 'roseola', 'hives', 'newborn', 'strawberry'], diaper: ['diaper', 'yeast'], scalp: ['cradle', 'strawberry'], hands: ['hfm', 'peeling'] };
  N.yeast = ['care/rash-yeast', 'Yeast rash', 'In the folds, with dots'];
  const finder = v => { const sets = Object.assign({ now: ORDER[v] }, AT), ids = [...new Set([...ORDER[v], ...Object.keys(N)])];
    return page('finder', top('Rashes', 'What’s this rash?', 'Most clear up on their own. Let’s find the closest match.', 'rash'),
      sec('Where is it?', 'Tap the closest match.', `<div class="ckchips" role="tablist">${[['now', 'Most common'], ['face', 'Face'], ['body', 'Body'], ['diaper', 'Diaper area'], ['scalp', 'Scalp'], ['hands', 'Hands and feet']].map(([k, t], i) => `<button role="tab" aria-selected="${!i}" class="${i ? '' : 'active'}" onclick="ckWhere(this,'${k}')">${t}</button>`).join('')}</div>`
        + ptiles(ids.map(id => [N[id][0], N[id][1], 'rash:' + id, `data-in="${Object.keys(sets).filter(k => sets[k].includes(id)).join(' ')}"${sets.now.includes(id) ? '' : ' hidden'}`, N[id][2]]))),
      help({ say: mo() < 1 ? 'If it spreads or oozes. Right away for blisters, a fever or poor feeding, or if {s’s} floppy.' : 'If it spreads, oozes or blisters. Right away if {s} {have|has} a fever, won’t feed or {seem|seems} floppy.', em: 'Go to the ER for purple spots that don’t fade when pressed. Call 911 if there’s a fever, too, or for hives with trouble breathing, vomiting or a swollen face.' })); };
  window.ckWhere = (b, k) => { const c = b.closest('.card'); b.parentNode.querySelectorAll('button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); }); c.querySelectorAll('.cktiles button').forEach(x => { x.hidden = !x.dataset.in.split(' ').includes(k); }); };

  /* ---------- Routes: every address the app already uses keeps working ---------- */
  const LOOK = { yellow, breathing, quirks, swelling, eyes: () => mo() >= 4 ? eyesOlder() : eyes(), soft, nose: v => v >= 2 || mo() >= 4 ? window.changesRoute('chg:Health:d:cold') : nose(), hearing, head: headShape, belly, crossing, poop, nopoop: v => mo() < 1 ? poop(0) : v === 3 || mo() >= 6 ? poop(3) : nopoop(), cord, rash: finder };
  const P = { sponge, tub, bigtub, bathseat: bigtub, bedbath, gums, teething, brush, pacifier: () => mo() >= 6 ? pacifierLater() : pacifier(), feet, shade, six: sunscreen, dress: () => stage() > 1 ? clothesMove() : clothes(), nailsnose: nails, cord, after1, downthere, blowout, dressing };
  const OLD = { sponge, tub, bathseat: bigtub, dress: () => stage() > 1 ? clothesMove() : clothes(), steps: feet, teeth: brush, gums: teething, nails, cord, after1 };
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
