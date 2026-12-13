/* Ahead · Home (Nov 9 prototype). Written so a parent gets the value just by reading it, without tapping:
     Month birthday  a slim banner to add the month's photo, only on the day
     Right now       the change happening now, said specifically, with what helps or what to do first, inline
     Good to know    four facts that are true this month, each one idea, complete on the card
     Also now        the other changes happening now, one line each
     Coming up next  the next two changes, each opening its own page; Timeline has the whole year
   Everything comes from the Timeline's changes, so Home and Timeline always agree. Nothing to log or fill in. */
(function () {
  const Y = () => window.__ya, H = () => window.__hub, F = s => H().F(s);
  const chev = '<span class="hub-chev" aria-hidden="true">›</span>';
  const on = () => { try { return localStorage.getItem('ahead-home-classic') !== '1'; } catch (e) { return true; } };

  // How Home names the change happening now: specific, and said the way a friend would.
  const HEAD = {
    crying: 'The fussy weeks are here', smile: 'First real smiles are coming', nights: 'A longer sleep at night is coming',
    regress: 'Sleep may get worse for a few weeks', roll: 'Rolling could start any day', ready: 'Solids are about a month away',
    solids: 'First foods could start any week', twonaps: 'Three naps are becoming two', crawl: 'Crawling could start any week',
    sit: 'Sitting on {p} own is close', tooth: 'A first tooth could come any week', finger: 'Time for lumpier food and finger foods',
    meals: 'Meals are becoming three a day', carseat: '{P} infant car seat is getting small', sep: 'Goodbyes are about to get harder',
    pull: 'Pulling up to stand could start any week', words: 'First words are coming', milk: 'Whole cow’s milk can start at 12 months', steps: 'First steps could come any week'
  };
  // Changes you live through get "What helps"; changes you can get ahead of get "Before it starts".
  const HELPS = ['crying', 'regress', 'sep', 'tooth', 'nights', 'smile', 'twonaps'];

  // Home's month is the calendar month, like the birthday card and Memories (from the due date if born early).
  // The timeline's fractional age (days ÷ 30.44) fell short on some month birthdays: "ten months" over a Month 9 card.
  const homeMonth = () => Math.max(0, Math.min(11, ageMonths(parse(profile.early && profile.due ? profile.due : profile.dob), NOW)));
  window.homeMonth = homeMonth;
  function changes() {
    const y = Y(), a = y.ageNow(), done = y.doneNow();
    const ahead = y.C.filter(c => c.end > a && !done[c.id] && y.PAGES[c.id]).sort((p, q) => p.start - q.start || p.end - q.end);
    const now = ahead.filter(c => c.start <= a + 1).slice(0, 3);
    // The change that asks most of the parent leads; ties go to the one that's closest.
    const RANK = ['crying', 'crawl', 'roll', 'pull', 'ready', 'solids', 'steps', 'regress', 'sit', 'finger', 'meals', 'milk', 'twonaps', 'tooth', 'sep', 'carseat', 'nights', 'smile', 'words'];
    const rank = c => c.id === 'crying' && a >= 2.5 ? 99 : RANK.indexOf(c.id);   // once the peak has passed, crying steps back
    const lead = now.slice().sort((p, q) => rank(p) - rank(q))[0];
    return { a, lead, also: now.filter(c => c !== lead), later: ahead.filter(c => c.start > a + 1) };
  }

  // The three things worth knowing about each change, said in full on Home. [tips, tiles they make redundant]
  const TIPS = {
    crying: [['Rocking, shushing, a walk or white noise often help', 'Fussiest in the late afternoon and evening is typical', 'It’s OK to put {o} down safely and step away for a few minutes'], []],
    smile: [['Get close: {s} sees best about a foot away', 'Smile and talk, then pause so {s} can answer', 'Not smiling back by 2 months? Mention it at the checkup'], []],
    nights: [['Bright light and play by day, dim and quiet at night', 'A short bedtime routine can start now', 'Night feeds are still normal'], []],
    regress: [['Wait a minute before going in. {S} may resettle', 'Keep bedtime and the routine the same', 'It usually passes in a few weeks'], ['chg:Sleep:d:regress']],
    roll: [['Stop swaddling at the first try to roll', 'Never leave {o} on a bed or sofa, even for a second', 'Keep putting {o} down on {p} back to sleep'], ['chg:Sleep:d:swaddleoff', 'chg:Sleep:d:rolling', 'safety-stage:reaching']],
    ready: [['Watch for a steady head, sitting with help, and leaning in for food', 'Pick a high chair with a harness and a footrest', 'Learn infant choking first aid before the first bite'], ['chg:Feeding:d:signs']],
    solids: [['Start with iron-rich foods, a few bites once a day', 'Offer peanut and egg early, one new food at a time', 'Milk stays {p} main food for now'], ['chg:Feeding:d:allergens', 'chg:Feeding:d:food']],
    twonaps: [['{S} may start fighting the late-afternoon catnap', 'When it drops, move bedtime a little earlier', 'The switch can take a week or two'], ['chg:Sleep:d:catnap']],
    crawl: [['Gate the stairs. Screw-mounted at the top', 'Cover outlets and lock away cleaners and medicines', 'Get down to {p} level and pick up anything small'], ['chg:Safety:d:step:small']],
    sit: [['Lower the crib mattress before {s} sits on {p} own', 'Retire the bouncer once {s} sits or tries to climb out', 'A toy beside your knee helps {o} practice reaching'], []],
    tooth: [['Brush with a rice-grain smear of fluoride toothpaste', 'A chilled, not frozen, teething ring soothes gums', 'Skip numbing gels and teething necklaces'], ['chg:Daily rhythm:d:teeth']],
    finger: [['Move from smooth purée to mashed food with soft lumps', 'Offer soft pieces {s} can squash with {p} gums', 'Quarter grapes lengthwise. Skip whole nuts and popcorn'], ['chg:Feeding:d:finger']],
    meals: [['Three meals, plus a snack or two', 'Most of what you eat works for {o}, soft and unsalted', 'Milk now comes alongside meals, not instead of them'], []],
    carseat: [['Time for a new seat when {p} head is within an inch of the top', 'The next seat still faces the back', 'Height usually runs out before weight'], ['chg:Out and about:d:car']],
    sep: [['Say a short, cheerful goodbye, then go', 'Don’t sneak out. It makes the next goodbye harder', 'Peekaboo teaches {o} that you come back'], ['chg:Sleep:d:nightwake']],
    pull: [['Strap dressers, bookcases and TVs to the wall', 'Lower the crib mattress to its lowest setting', 'Practice sitting back down from standing'], ['safety-stage:pulling']],
    words: [['Name what {s’s} looking at, then pause for {o}', 'Read together every day, even for a minute', 'Waving and pointing count as talking'], []],
    milk: [['At 12 months, whole milk from a cup can replace formula', 'About 16–24 oz a day. More crowds out food', 'Start dropping bottles, one at a time'], ['chg:Feeding:d:milk12']],
    steps: [['Bare feet are best indoors', 'Check what {s} can reach standing: the stove, cords, tablecloths', 'Most walk by 15 months. Ask if {s} isn’t by 18'], ['chg:Daily rhythm:d:steps', 'safety-stage:pulling']]
  };

  function hero(c, a) {
    const y = Y(), p = y.PAGES[c.id], t = TIPS[c.id] || [p.rows.slice(0, 3).map(r => r[2]), []];
    hero.skip = [];
    return `<section class="hg-hero">
      <span class="hg-hero-art" aria-hidden="true">${typeof homeMonthArt === 'function' ? homeMonthArt(actualMonth()).replace('<svg ', '<svg preserveAspectRatio="xMidYMid meet" ') : ''}</span>
      <div class="hg-hero-copy">
        <p class="hg-eyebrow">${F('Right now')}</p>
        <h1>${F(HEAD[c.id] || c.title)}</h1>
        <p class="hg-lead">${F(HELPS.includes(c.id) ? p.lead.split(/(?<=\.)\s/).slice(0, 2).join(' ') : `${p.signsTitle || 'Signs it’s close'}: ${p.signs.map((x, i) => i ? x.charAt(0).toLowerCase() + x.slice(1) : x.charAt(0).toLowerCase() + x.slice(1)).join(', ')}.`)}</p>
        <div class="hg-window"><span class="hg-window-label"><b>${F(y.range(c))}</b> · ${F(y.whenShort(c, a))}</span>${y.windowBar(c, a)}</div>
        <button class="hg-btn" onclick="${c.go}">${F('See what it changes')} <span aria-hidden="true">→</span></button>
      </div><div class="hg-spectrum" aria-hidden="true">${['Development', 'Feeding', 'Sleep', 'Health', 'Safety', 'Daily rhythm', 'Out and about'].map(t => `<span style="background:${YEAR_PALETTES[t] ? YEAR_PALETTES[t].bg : '#eee'}"></span>`).join('')}</div></section>`;
  }

  // This month for Maya: three cards, the things parents wish they'd known and the things that change their day.
  // A card earns a place on Home only if it is proactive (no warnings, emergencies or "when to call": those live in the
  // categories and search), non-obvious, true for this month, about the baby, and changes what you do or expect.
  // [area, art, from, to, weight, headline (the whole point), one line, page, Timeline change it belongs to, flag]
  // Ages are adjusted age; checkups follow the birthday ('bday').
  const CARDS = [
    ['Feeding', 'bowl', 0, 1, 3, 'Newborns feed 8–12 times a day', 'Day and night. Bunched-up evening feeds are normal, not a sign of low milk', 'chg:Feeding:mock:nb_eve'],
    ['Sleep', 'moon', 0, 1.5, 3, 'Days and nights start out mixed up', 'Most babies sort it out by 6–8 weeks. Bright days and dim nights help', 'chg:Sleep:d:daynight', 'nights'],
    ['Feeding', 'bowl', 0, 1, 2.5, 'Wet diapers show feeding is working', '6 or more a day from about day 5', 'chg:Feeding:mock:nb_enough'],
    ['Feeding', 'bowl', 0, 1.5, 2, 'Nursed babies need vitamin D drops', '400 IU a day, from the first days', 'chg:Feeding:mock:xa:growth', '', 'breast'],
    ['Feeding', 'bowl', 0.5, 2, 2.5, 'Growth spurts make babies extra hungry', 'Expect a few days of near-constant feeding around 3 and 6 weeks', 'chg:Feeding:mock:m1_now'],
    ['Sleep', 'heart', 0.5, 2.5, 3, 'Crying peaks around 6–8 weeks', 'Then it eases by 3–4 months. Evenings are usually the hardest', 'chg:Sleep:d:crying', 'crying'],
    ['Development', 'smile', 1, 2, 2.5, 'Real smiles arrive around 6–8 weeks', 'The first ones that answer yours, not just in sleep', 'development-domain:2:Social', 'smile'],
    ['Sleep', 'clock', 1.5, 3.5, 2.5, 'Babies this age can only stay awake about an hour', 'Fussing after 60–90 minutes up often means tired, not hungry', 'chg:Sleep:d:cues'],
    ['Feeding', 'bowl', 2, 4, 2, 'Feeds get much faster', 'Ten minutes can be a full feed now. Quicker isn’t less', 'chg:Feeding:mock:m1_now'],
    ['Development', 'mat', 1.5, 4.5, 2, 'Flat spots are common now', 'Switch which end of the crib {p} head goes, and add awake tummy time', 'chg:Development:d:idea:4:tummy'],
    ['Sleep', 'sun', 2, 4, 2.5, 'Short naps are normal until about 4 months', '30–45 minutes is typical. Naps lengthen as sleep matures', 'chg:Sleep:d:napsearly'],
    ['Daily rhythm', 'tooth', 2.5, 4.5, 2, 'Drool isn’t always teething', 'Lots of drool from 3 months is normal. Teeth usually come later', 'chg:Daily rhythm:d:gums'],
    ['Sleep', 'moon', 3, 5, 3, 'Sleep often gets worse around 4 months', 'For a few weeks. It means {p} sleep is maturing, not going backward', 'chg:Sleep:d:regress', 'regress'],
    ['Feeding', 'bowl', 3, 5, 2, 'Distracted feeding is a phase', 'Pulling off to look around is normal. A quiet, dim room helps', 'chg:Feeding:d:cues'],
    ['Sleep', 'sack', 3, 5, 2.5, 'Stop swaddling at the first try to roll', 'Have a sleep sack ready before rolling starts', 'chg:Sleep:d:swaddleoff', 'roll'],
    ['Feeding', 'bowl', 4, 6.5, 3, 'Early peanut lowers allergy risk', 'Offer it thinned with first foods, then keep it in the rotation', 'chg:Feeding:d:allergens'],
    ['Feeding', 'highchair', 4.5, 6.5, 3, 'Readiness matters more than age for solids', 'Three signs: a steady head, sitting with help, and leaning in for food', 'chg:Feeding:d:signs', 'ready'],
    ['Sleep', 'moon', 5, 8, 2, 'Sleep training is optional', 'A family choice, not a milestone', 'chg:Sleep:d:method'],
    ['Feeding', 'bowl', 6, 8, 3, 'Iron matters most in first foods', '{P} stores run low around 6 months. Meat, beans and fortified cereal refill them', 'chg:Feeding:d:food'],
    ['Feeding', 'bowl', 6, 8, 2.5, 'Milk is still the main food', 'First meals are practice. A few bites a day is plenty', 'chg:Feeding:d:milk'],
    ['Sleep', 'sun', 6, 9, 2.5, 'Two naps free up your day', 'When the late catnap drops, there’s time for longer outings', 'chg:Sleep:d:catnap', 'twonaps'],
    ['Health', 'steth', 6, 9, 2, 'The first flu shot is 2 doses', '4 weeks apart, then once a year', 'health-visit:6', '', 'season', 'bday'],
    ['Feeding', 'bowl', 7.5, 9.5, 3, '{S} can start feeding {r}', 'Soft finger foods, cut the size of your finger', 'chg:Feeding:d:finger', 'finger'],
    ['Development', 'chat', 8, 11, 2.5, '{S} understands more than {s} can say', 'Name things as you go. {P} name and “no” often land first', 'development-domain:12:Talking'],
    ['Sleep', 'moon', 8, 10, 2, 'Separation anxiety can bring night waking back', 'The same short goodbye at bedtime helps', 'chg:Sleep:d:nightwake', 'sep'],
    ['Health', 'steth', 8.25, 9.75, 2, 'The 9-month checkup looks at development', 'Note how {s} moves, babbles and plays, to share', 'health-visit:9', '', '', 'bday'],
    ['Feeding', 'cup', 9, 11.5, 3, 'No cow’s milk to drink until 12 months', 'Yogurt and cheese are fine now', 'chg:Feeding:d:milk12', 'milk'],
    ['Daily rhythm', 'stand', 9, 12.5, 2, 'Bare feet help first steps', 'Save shoes for outside', 'chg:Daily rhythm:d:steps', 'steps'],
    ['Out and about', 'car', 9, 12.5, 2, 'The next car seat still faces back', 'Often until past age 2', 'chg:Out and about:d:car', 'carseat'],
    ['Sleep', 'sun', 10, 12.5, 2, 'Two naps usually last past the first birthday', 'Most move to one nap at 13–18 months', 'chg:Sleep:d:after'],
    ['Feeding', 'cup', 11, 12.5, 3, 'At 1, milk drops to 16–24 oz a day', 'More can crowd out iron-rich food', 'chg:Feeding:d:milk12', 'milk'],
    ['Health', 'steth', 11, 12.5, 2.5, 'The 12-month checkup includes an iron check', 'Usually a quick finger prick', 'health-visit:12', '', '', 'bday']
  ];
  function cards(lead) {
    const adj = Y().ageNow(), bday = (NOW - parse(profile.dob)) / (30.4375 * 864e5);
    const flu = NOW.getMonth() >= 8 || NOW.getMonth() <= 2;   // September to March
    const nursing = /breast|both|nurs/i.test(String(profile.feed || '') + String(profile.feedHow || ''));
    const live = CARDS.map(t => ({ t, a: t[11] === 'bday' ? bday : adj }))
      .filter(({ t, a }) => a >= t[2] && a < t[3] && t[8] !== lead && (t[10] !== 'season' || flu) && (t[10] !== 'breast' || nursing))
      .map(({ t, a }) => ({ t, score: t[4] + (a - t[2] < 1 ? 0.5 : 0) }))
      .sort((x, y) => y.score - x.score || y.t[2] - x.t[2]).map(x => x.t);
    // Three different areas when possible, so the section never reads as one topic.
    const out = [], used = new Set();
    for (const t of live) if (out.length < 3 && !used.has(t[0])) { out.push(t); used.add(t[0]); }
    for (const t of live) if (out.length < 3 && !out.includes(t)) out.push(t);
    return out;
  }
  function monthCards(lead) {
    const list = cards(lead); if (!list.length) return '';
    const label = c => c === 'Daily rhythm' ? 'Everyday care' : c === 'Out and about' ? 'Outings' : c === 'Development' ? 'Development' : c;
    return `<h2 class="hg-h2">${F(`This month for ${name()}`)}</h2><div class="hg-cards">${list.map(t => `<button class="hg-card" style="${yearTheme(t[0])}" onclick="openPage('${t[7]}')"><span class="hg-card-art" aria-hidden="true">${hubArt(t[1], t[0])}</span><span class="hg-card-copy"><small>${F(label(t[0]))}</small><b>${F(t[5])}</b><span>${F(t[6])}</span></span>${chev}</button>`).join('')}</div>`;
  }
  window.homeGlancePicks = () => { try { return cards(changes().lead.id).map(t => t[5]); } catch (e) { return []; } };
  window.homeCardText = () => CARDS.map(t => t[5] + ' ' + t[6]);

  function comingUp(later, a) {
    const two = later.slice(0, 2); if (!two.length) return '';
    const when = c => { const m = Math.max(Math.ceil(a), Math.floor(c.start)); return m >= 12 ? 'Around 1 year' : `${m} months`; };
    return `<section class="hg-next"><div class="hg-next-head"><b>${F('Coming up next')}</b><button class="hg-next-all" onclick="navigate('next')">${F('Timeline')} ›</button></div>
      <div class="hg-stops">${two.map(c => `<button class="hg-stop" style="${yearTheme(c.cat)}" onclick="${c.go}"><i aria-hidden="true"></i><small>${F(when(c))}</small><span class="hg-stop-row"><span class="hg-stop-art">${hubArt(c.icon, c.cat)}</span><b>${F(c.title)}</b></span><span class="hg-stop-why">${F(c.why)}</span></button>`).join('')}</div></section>`;
  }

  // On a month birthday: one slim line to add the month's photo, nothing more.
  // On a month birthday: one slim card in the Memories style, the month's balloon photo and a handwritten line.
  function banner(main) {
    const b = main.querySelector('.hub-bday');
    // The newborn weeks have no month birthday yet: offer the newborn photo until it's added (or the banner is tapped).
    if (!b) {
      // Keepsakes follow the birthday month (Nov 23: a baby born early got the newborn keepsake at 10 weeks).
      if (actualMonth() !== 0 || (typeof hubPhotoFor === 'function' && hubPhotoFor(0))) return '';
      try { if (localStorage.getItem('ahead-photo-banner-0')) return ''; } catch (e) {}
      // The "Hello, World!" foil balloon from the newborn page in Memories (there's no number balloon for the newborn weeks).
      const cam = `<img class="hg-banner-img hg-banner-hello" src="assets/home/hello-world.png?v=7" alt="">`;
      const bn0 = `linear-gradient(100deg,${mix('#f2a98a', .84)} 0%,#fffaf6 80%)`;
      return `<label class="hg-banner hg-keep" role="button" style="--kp:color-mix(in srgb, #f2a98a 55%, #2b2840)" onclick="try{localStorage.setItem('ahead-photo-banner-0','1')}catch(e){};setTimeout(()=>{const b=document.querySelector('#main .hg-banner');b&&b.remove()},400)"><span class="hg-keep-card" aria-hidden="true"><img src="assets/share/month-0.jpg" alt=""><i>+</i></span><span class="hg-keep-copy"><b>${F(`${name()}’s newborn keepsake`)}</b><span class="hg-keep-go">${F('Add a photo')} <i aria-hidden="true">→</i></span></span><button class="hg-keep-x" type="button" aria-label="Hide for now" onclick="event.preventDefault();event.stopPropagation();try{localStorage.setItem('ahead-photo-banner-0','1')}catch(e){};this.closest('.hg-banner').remove()">×</button>${typeof hubPhotoInput === 'function' ? hubPhotoInput(0) : ''}</label>`;
    }
    const photo = b.querySelector('.hub-bday-photo'); if (!photo || photo.querySelector('img')) return '';   // photo already added
    const m = +((b.querySelector('.hub-bday-num') || {}).textContent || 0); if (!m || m > 11) return '';
    const input = photo.querySelector('input'); const words = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
    // Tapped once (photo added or not), it's done for this month: the story card already says which month it is.
    const key = 'ahead-photo-banner-' + m;
    try { if (localStorage.getItem(key)) return ''; } catch (e) {}
    // Two colors: a soft tint of the balloon's own color, fading into a contrasting soft color, so it belongs to the
    // month but never reads as the story card below it.
    // The balloon photos' own colors (sampled from assets/home/balloon-N.png), so the tint matches the balloon it sits behind.
    const BLN = ['#f2a98a', '#24ace4', '#6793d1', '#3da582', '#48a084', '#199fe4', '#eca842', '#f09266', '#ec6f8b', '#f1705b', '#bd6cd7', '#6c77e5'];
    const bn = `linear-gradient(100deg,${mix(BLN[m], .84)} 0%,#fffaf6 80%)`;  // one warm white every month; the balloon tint is the only thing that changes
    // The keepsake card: a tilted preview of the month's keepsake (the same artwork the share card uses) with an empty
    // frame, so parents see what they'll get. Quiet cream card; the whole card opens the photo picker.
    const ink = `color-mix(in srgb, ${BLN[m]} 55%, #2b2840)`;
    return `<label class="hg-banner hg-keep" role="button" style="--kp:${ink}" onclick="try{localStorage.setItem('${key}','1')}catch(e){};setTimeout(()=>{const b=document.querySelector('#main .hg-banner');b&&b.remove()},400)"><span class="hg-keep-card" aria-hidden="true"><img src="assets/share/month-${m}.jpg" alt=""><i>+</i></span><span class="hg-keep-copy"><b>${F(`${name()}’s ${m}-month keepsake`)}</b><span class="hg-keep-go">${F('Add a photo')} <i aria-hidden="true">→</i></span></span><button class="hg-keep-x" type="button" aria-label="Hide for this month" onclick="event.preventDefault();event.stopPropagation();try{localStorage.setItem('${key}','1')}catch(e){};this.closest('.hg-banner').remove()">×</button>${input ? input.outerHTML : ''}</label>`;
  }

  // Home as "Through her eyes" + "You might notice…" (Nov 9 mock, 3 months written).
  // Home explains, Timeline schedules: every line says why or what's normal, never just when.
  // eyes: [headline, explanation]. notice: [what you'd see her do, why, category for color, art, page or ''].
  // Lengths are fixed so every card reads the same: a title of 7 words or fewer, a "why" of 10–19 words,
  // an eyes headline of 7 words or fewer and an eyes line of 12–19 words (checked in tools/qa/home-value.cjs).
  const MONTHS = {
    0: { eyes: ['She sees you best up close', 'She focuses best about 8–12 inches away, just about the distance to your face during a feed.'],
      notice: [
        ['She wants to feed constantly', 'Eight to twelve feeds a day is typical, and long evening feeds are too.', 'Feeding', 'bottle', 'chg:Feeding:mock:nb_eve',
          ['She wants to feed often', 'Eight to twelve bottles a day is typical, and hungrier days come and go.']],
        ['Her poop keeps changing color', 'Black and sticky at first, then yellow and seedy by the end of week one.', 'Daily rhythm', 'diaper', 'chg:Daily rhythm:d:look:0:poop', ['Her poop keeps changing color', 'Black and sticky at first, then tan to yellow by the end of week one.']]] },
    // Months 1–11: the month card opens her month story, so these rows are the everyday things the story doesn't
    // cover, plus one line on how she sees now (vision isn't in the stories). Nothing here repeats a story screen.
    1: { eyes: ['Faces are her favorite thing', 'She can follow your face for a few seconds as you move, and she studies it closely.'],
      notice: [['She suddenly wants to feed nonstop', 'Growth spurts around 3 and 6 weeks usually last a few days.', 'Feeding', 'bottle', 'chg:Feeding:mock:m1_now'],
        ['She grunts and squirms asleep', 'Newborn sleep is noisy and light. She isn’t always waking up.', 'Sleep', 'moon', 'chg:Sleep:d:stretch']] },
    2: { eyes: ['Colors are coming into focus', 'She’s starting to see colors more clearly. Her eyes may cross now and then until about 4 months.'],
      notice: [['She spits up a lot', 'It’s common. It peaks around 4 months and is usually gone by age 1.', 'Feeding', 'drop', 'chg:Feeding:mock:spit'],
        ['Busy places wear her out', 'Noise and new faces can be a lot. Looking away means she needs a break.', 'Development', 'ear', '']] },
    3: { eyes: ['Moving things are fascinating', 'She can follow a toy smoothly from side to side now, so slow, sweeping games are a hit.'],
      notice: [['She’s drooling a lot', 'Drool picks up now, and it usually isn’t teething yet.', 'Daily rhythm', 'drop', 'chg:Daily rhythm:d:gums'],
        ['She sucks on her hands', 'It’s one of her first ways to calm herself, not always hunger.', 'Development', 'mouth', '']] },
    4: { eyes: ['Her eyes work as a team now', 'Both eyes now move together, so she sees depth and can judge how far away a toy is.'],
      notice: [['Her naps are short', 'Naps of about 30 minutes are common now. Longer ones come later.', 'Sleep', 'clock', 'chg:Sleep:d:predictable'],
        ['She grabs your hair and glasses', 'Reaching is brand new. She grabs what’s close, and isn’t trying to hurt.', 'Development', 'hand', '']] },
    5: { eyes: ['The world is within reach', 'She’s getting better at judging distance, so her reaching suddenly looks much more intentional.'],
      notice: [['She’s fussy after two hours awake', 'Many babies this age manage about two hours awake before the next nap.', 'Sleep', 'clock', 'chg:Sleep:d:day:2'],
        ['Everything goes in her mouth', 'Mouthing is how she learns what things feel like, taste like and do.', 'Development', 'mouth', '']] },
    6: { eyes: ['She can spot you across the room', 'Her distance vision has sharpened, so she may light up before you even get close.'],
      notice: [['Her poop will change with solids', 'Once she eats food, it gets firmer, smellier, and sometimes colorful.', 'Daily rhythm', 'diaper', 'chg:Daily rhythm:d:look:3:poop'],
        ['She may gag on first foods', 'Gagging is loud, and it’s how she learns to move food around.', 'Feeding', 'bowl', 'chg:Feeding:mock:z_gag']] },
    7: { eyes: ['Her vision is close to yours', 'She sees nearly as well as you do now, just a little softer at a distance.'],
      notice: [['She chews on everything hard', 'Pressure soothes sore gums, so a chilled teether or your finger helps.', 'Daily rhythm', 'tooth', 'chg:Daily rhythm:d:p:teething'],
        ['There’s food in her poop', 'Some foods pass through partly whole while her gut gets used to them.', 'Daily rhythm', 'diaper', 'chg:Daily rhythm:d:look:3:poop']] },
    8: { eyes: ['She sees nearly what you see', 'Her eyesight is close to an adult’s now, and she uses it to keep track of you.'],
      notice: [['She’s waking at night again', 'New skills like crawling often bring night waking back for a while.', 'Sleep', 'moon', 'chg:Sleep:d:nightwake'],
        ['She scoots backwards first', 'Lots of babies go backwards before forwards.', 'Development', 'crawl', '']] },
    9: { eyes: ['She follows where you look', 'She’s starting to follow your gaze and gestures, so naming what you’re both looking at lands now.'],
      notice: [['She turns down new foods', 'Many babies need 10–15 tries before they like a food.', 'Feeding', 'plate', 'chg:Feeding:mock:z_refuse'],
        ['She cries when you leave at bedtime', 'She notices you go now. The same short goodbye each night helps.', 'Sleep', 'moon', 'chg:Sleep:d:goodbye']] },
    10: { eyes: ['She spots tiny details', 'Her eyesight is sharp now, so she notices a crumb on the rug from across the room.'],
      notice: [['She can’t get down in the crib', 'She can pull up, but hasn’t learned to sit back down yet.', 'Sleep', 'crib', 'chg:Sleep:d:skills'],
        ['She throws her food', 'It’s often how she tells you she’s full, before she has words.', 'Feeding', 'toss', '']] },
    11: { eyes: ['She knows faces in photos', 'She may recognize people she knows in pictures now, so family photos make great first books.'],
      notice: [['She’s eating a little less', 'Growth slows toward her first birthday, and so does her appetite.', 'Feeding', 'plate', ''],
        ['Her teeth keep their own schedule', 'Teeth come anywhere from 6 to 12 months. Some babies turn 1 with none.', 'Daily rhythm', 'tooth', 'chg:Daily rhythm:d:p:teething']] }
  };
  // Each month's card takes the color of that month's balloon in Memories, so the two tabs feel like one book.
  const BALLOON = ['#f2a98a', '#4da9d4', '#6c91b1', '#619863', '#659056', '#4da5d0', '#e9b553', '#eb9669', '#e37889', '#e98067', '#9a6fa4', '#6c77e5'];  // 11: the balloon is periwinkle, so the month card is too
  const mix = (hex, w, to = 255) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - w) + to * w).toString(16).padStart(2, '0')).join('');
  const monthTheme = m => { const c = BALLOON[Math.max(0, Math.min(11, m))];
    return `--m-bg1:${mix(c, .84)};--m-bg2:${mix(c, .92)};--m-line:${mix(c, .7)};--m-ink:${mix(c, .45, 30)};--m-chip:${mix(c, .78)}`; };
  window.monthTheme = monthTheme;
  window.monthColor = (m, w, to) => mix(BALLOON[Math.max(0, Math.min(11, m))], w, to);

  // "See what Maya sees": the month's picture twice, as you see it and as she does. Filters follow how vision
  // develops: blurry and nearly colorless at first, color filling in by 4–5 months, sharp detail by about 9 months.
  const VIEW = [['blur(4px) grayscale(.8)', 'Beyond about a foot, the world is a soft blur, mostly in light and dark.'],
    ['blur(3.2px) grayscale(.7) contrast(1.35)', 'Faces up close are clearest. Colors are still faint.'],
    ['blur(2.4px) saturate(.45) contrast(1.2)', 'Colors are starting to come through, but softly.'],
    ['blur(1.8px) saturate(.6)', 'Moving things are easier to follow. Colors are getting stronger.'],
    ['blur(1.2px) saturate(.85)', 'Colors are filling in, and bright, bold things really stand out.'],
    ['blur(.8px)', 'She can judge distance now, so the world feels within reach.'],
    ['blur(.5px)', 'She can spot you across the room.'],
    ['blur(.35px)', 'Her vision is close to yours, just a little softer.'],
    ['blur(.2px)', 'She sees nearly what you see.'],
    ['none', 'She sees tiny details now, like a crumb on the rug.'], ['none', 'She sees what you see.'], ['none', 'She sees what you see.']];
  window.homeEyes = open => {
    const old = document.querySelector('.hv-sheet'); if (old) old.remove(); if (!open) return;
    const m = homeMonth(), art = typeof homeMonthArt === 'function' ? homeMonthArt(actualMonth()).replace('<svg ', '<svg preserveAspectRatio="xMidYMid meet" ') : '';
    const d = document.createElement('div'); d.className = 'hv-sheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', F(`What ${name()} sees`));
    d.innerHTML = `<div class="hv-card" style="${monthTheme(m)}"><button class="hv-close" onclick="homeEyes(false)" aria-label="Close">×</button>
      <p class="hv-eyebrow">${F(`Through ${name()}’s eyes`)}</p>
      <div class="hv-pair"><figure><span class="hv-art">${art}</span><figcaption>${F('What you see')}</figcaption></figure>
      <figure><span class="hv-art hv-hers" style="--hv-filter:${VIEW[m][0]}">${art}</span><figcaption>${F(`What ${name()} sees`)}</figcaption></figure></div>
      <p class="hv-line">${F(VIEW[m][1])}</p></div>`;
    d.onclick = e => { if (e.target === d) homeEyes(false); };
    document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('is-on'));
  };

  // The copy is written for "she". Turn it into pronoun tokens so it reads right for every baby.
  const P = t => String(t).replace(/\bherself\b/g, '{r}').replace(/\b(hold|feed|keeps|to|with|for|give|let|watch|help|tell|wear) her\b/g, '$1 {o}')
    .replace(/\bher\b/g, '{p}').replace(/\bHer\b/g, '{P}').replace(/\bShe’s\b/g, '{S’s}').replace(/\bshe’s\b/g, '{s’s}').replace(/\bShe\b/g, '{S}').replace(/\bshe\b/g, '{s}');
  // On your radar: the one thing to get ahead of this month, opening the page that helps. Checkup months lead with the
  // checkup (watched on the month birthday, it's days away); the rest name one thing to prepare. Nothing the story says.
  // Each month lists only what's time-sensitive: one row most months, two when two things really land together.
  const CHK = (n, extra) => [`The ${n}-month checkup is coming up.`, extra || 'See what to expect and what to ask.', 'Health', 'steth', `health-detail:${n}:expect`];
  // Hide anything the parent has already told Ahead is done: a logged checkup, the swaddle off, solids started.
  // Nov 24 (Yarden): checkups and shots go by birthday age, even for a baby born early, so a checkup row comes from
  // the birthday month; everything else on the radar follows the adjusted month, like the rest of Home.
  const radarFor = m => { const isChk = r => /^health-detail:/.test(r[4]); let am = m;
    try { if (profile.early && typeof actualMonth === 'function') am = Math.min(11, actualMonth()); } catch (e) {}
    if (am === m) return RADAR[m] || [];
    return [...(RADAR[am] || []).filter(isChk), ...(RADAR[m] || []).filter(r => !isChk(r))]; };
  // Nov 25 (proactive pass): from about 2 weeks until the month-1 story, a heads-up on the crying peak, before it hits.
  // (Ahead stays about the baby; the parent's own mood lives on the Health page, not on Home.)
  const YOU = ['Crying often peaks around 6 weeks.', 'Fussy evenings are common. Here’s what helps, and when it eases.', 'Sleep', 'heart', 'chg:Sleep:d:crying'];
  const withYou = rows => { try { const d = (NOW - parse(profile.early && profile.due ? profile.due : profile.dob)) / 864e5; /* crying follows the due date for a baby born early */ return d >= 12 && d < 30 ? [...rows, YOU] : rows; } catch (e) { return rows; } };
  const radarRows = m => withYou(radarFor(m)).filter(r => {
    const go = r[4];
    try {
      const v = /^health-detail:(\d+):/.exec(go); if (v && typeof healthRecord === 'function' && (healthRecord(+v[1]) || {}).status === 'attended') return false;
      if (go === 'chg:Sleep:d:swaddleoff' && typeof answers !== 'undefined' && answers.swaddleStopped === 'Yes') return false;
      if (go === 'chg:Feeding:d:signs' && typeof answers !== 'undefined' && answers.solids === 'Yes') return false;
    } catch (e) {}
    return true;
  }).map(r => {
    // Nov 23 audit: once the Health guide has moved on to the next checkup, Home names that one too (they disagreed late
    // in month 4: Home said the 4-month checkup was due while Guides and Health showed the 6-month one). The card stays.
    const hv = /^health-detail:(\d+):/.exec(r[4]);
    if (hv) { try { const hk = parseInt((guideNow().Health || ''), 10); if (!isNaN(hk) && hk > +hv[1]) r = CHK(hk); } catch (e) {} }
    return r;
  }).filter(r => {
    // Nov 24: no checkup homework more than five weeks out (the remap above can name one two months away).
    const v = /^health-detail:(\d+):/.exec(r[4]); if (!v) return true;
    try { return (addMonths(parse(profile.dob), +v[1]) - NOW) / 864e5 <= 35; } catch (e) { return true; }
  }).map(r => {
    // Once a checkup's date has passed it's due now, in the same words as the Guides tab (Nov 23: they used to disagree for a week).
    const v = /^health-detail:(\d+):/.exec(r[4]); if (!v || !+v[1]) return r;
    try { if (addMonths(parse(profile.dob), +v[1]) < NOW) return [r[0].replace('is coming up', 'is due now'), r[1], r[2], r[3], r[4]]; } catch (e) {}
    return r;
  });
  const RADAR = {
    0: [(() => { try { if ((Date.now() - new Date(profile.dob)) / 864e5 > 7) return ['The 1-month checkup is coming up.', 'A short visit about feeding and growth. See what to expect and what to ask.', 'Health', 'steth', 'health-detail:1:expect']; } catch (e) {} return ['Her first checkups are coming up.', 'One in the first few days, then at 1 month. See what to expect and what to ask.', 'Health', 'steth', 'health-detail:0:expect']; })()],
    1: [CHK(1)],
    2: [CHK(2, 'Her first big round of vaccines. See what to expect and what to ask.'),
        ['Swaddling ends soon.', 'Once she starts trying to roll, it’s time to stop. Here’s what to look for.', 'Sleep', 'swaddle', 'chg:Sleep:d:swaddleoff']],
    3: [['Her sleep is about to change.', 'Around 4 months, sleep cycles mature. Rougher nights for a few weeks are common.', 'Sleep', 'moon', 'chg:Sleep:d:regress']],
    4: [CHK(4, 'Including a first chat about solids. See what to expect and what to ask.')],
    5: [['First foods start around 6 months.', 'Three signs she’s ready, and when to ask.', 'Feeding', 'highchair', 'chg:Feeding:d:signs']],
    6: [CHK(6), ['Peanut and egg can start early.', 'Once she’s eating, offer them early and often.', 'Feeding', 'egg', 'chg:Feeding:d:allergens']],
    7: [['She’ll be on the move soon.', 'Babyproof before she crawls. Start with the room she’s in most.', 'Safety', 'gate', 'topic:Safety']],
    8: [['Finger foods are next.', 'What’s safe to offer, and how to cut it.', 'Feeding', 'avocado', 'chg:Feeding:d:finger']],
    9: [CHK(9)],
    10: [['She can eat what you eat.', 'Mostly. Take out her portion before you add salt.', 'Feeding', 'plate', 'chg:Feeding:d:family']],
    11: [['Whole cow’s milk starts at 12 months.', 'How to start it, and how much {s} needs.', 'Feeding', 'bottle', 'chg:Feeding:d:milk12'], CHK(12)]
  };

  function monthCard(M, lead, a, next) {
    const m = homeMonth(), wk = Math.max(1, Math.round(a * 4.35)), early = profile.early && profile.due && typeof adjustedAge === 'function',
      // Same words as every guide's header (cohesion.js): "1 week", or "10 weeks · 2 weeks adjusted" for a baby born early.
      // Nov 23: the card's headline is the birthday age only ("10 weeks · 2 weeks adjusted" ran off the card).
      when = early ? babyAge() : m < 2 && typeof babyAge === 'function' ? babyAge() : m < 2 ? `${wk} week${wk === 1 ? '' : 's'}` : `Month ${m}`;
    const art = typeof homeMonthArt === 'function' ? homeMonthArt(actualMonth()).replace('<svg ', '<svg preserveAspectRatio="xMidYMid meet" ') : '';
    // A row can carry a formula version [title, why] as its sixth item: Feeding gives formula families other numbers.
    const row = ([title, why, cat, icon, go, formula]) => {
      if (formula && profile.feed === 'Formula') [title, why] = formula;
      // The app's own row (hub-row + hub-dot), with Health/Safety's soft topic color behind the drawing.
      // Each guide's own color from the shared palette, the same as on Guides, its page and the Timeline.
      const pal = YEAR_PALETTES[cat] || YEAR_PALETTES.Health, tone = [pal.pale, pal.ink];
      const st = `--hl-bg:${tone[0]};--hl-ink:${tone[1]}`, inner = `<span class="hub-dot">${hubArt(icon, cat)}</span><span class="hub-row-copy"><b>${F(P(title))}</b><small>${F(P(why))}</small></span>`;
      return go ? `<button class="hub-row hl-row" style="${st}" onclick="openPage('${go}')">${inner}${chev}</button>` : `<div class="hub-row hl-row is-static" style="${st}">${inner}</div>`;
    };
    const sc = typeof window.stCover === 'function' ? window.stCover(m) : null;
    // The newborn weeks have no story yet: the same card, opening "See what she sees" instead.
    const nb = !sc && m === 0 && typeof window.stCardArt === 'function';
    const newLook = sc || nb;
    const seen = (() => { try { return localStorage.getItem('ahead-story-seen-' + m) === '1'; } catch (e) { return false; } })();
    const c = BALLOON[Math.max(0, Math.min(11, m))];
    // Nov 23: a baby born early. The card's number is the birthday month (it matches the keepsake and Memories);
    // what the card says about the baby quietly follows the adjusted month (Yarden: no "adjusted" line on Home's card).
    const chap = Math.max(0, Math.min(11, typeof actualMonth === 'function' ? actualMonth() : m));
    const hero = nb ? `<button class="ms-card" onclick="homeEyes(true)" style="${monthTheme(m)};--ms-c2:${mix(BALLOON[0], .72)}">
        <span class="ms-body"><span class="ms-copy"><span class="ms-eyebrow">${F(`Welcome, ${name()}`)}</span><b class="ms-month">${F(when + '.')}</b><b class="ms-name">${F('First weeks.')}</b><small>${F(P(M.eyes[0]) + '.')}</small></span>
          <span class="ms-art" aria-hidden="true"><i class="ms-c2"></i><span class="ms-toys">${window.stCardArt(0)}</span></span></span>
        <span class="ms-foot"><span class="ms-watch"><i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" fill="none" stroke="#fffaf3" stroke-width="2"/></svg></i>${F(P('See what she sees'))}</span><span class="ms-go" aria-hidden="true">→</span></span>
      </button>` : sc ? `<button class="ms-card" onclick="try{localStorage.setItem('ahead-story-seen-${m}','1')}catch(e){};stOpen()" style="${monthTheme(m)};--ms-acc:${mix(c, .1, 30)};--ms-c1:${mix(c, .5)};--ms-c2:${mix(c, .72)}">
        <span class="ms-body"><span class="ms-copy"><span class="ms-eyebrow">${m === 0 && chap === 0 ? F('{P} first weeks') : seen ? F('This month') : F('New this month')}</span><b class="ms-month">${F(m === 0 && chap === 0 ? when + '.' : `Month ${chap}.`)}</b><small>${F(m === 0 && chap > 0 ? `${Name()} is still curling up small, like a newborn.` : sc.tease).replace(/([.!?]) (?=\S)/g, '$1<br>')}</small></span>
          <span class="ms-art" aria-hidden="true"><i class="ms-c2"></i><span class="ms-toys">${typeof window.stCardArt === 'function' ? window.stCardArt(m) : art}</span></span></span>
        <span class="ms-foot"><span class="ms-watch"><i><svg viewBox="0 0 24 24"><path d="M9 7.5v9l7.5-4.5z"/></svg></i>${F(m === 0 && chap === 0 ? `${Name()}’s story` : `${Name()}’s month`)}</span><span class="ms-go" aria-hidden="true">→</span></span>
      </button>`
      : `<section class="he-hero" style="${monthTheme(m)}"><p class="he-eyebrow">${F(when)} · ${F(`Through ${name()}’s eyes`)}</p><div class="he-copy"><h1>${F(P(M.eyes[0]))}</h1><p class="he-lead">${F(P(M.eyes[1]))}</p>${m <= 4 ? `<button class="he-see" onclick="homeEyes(true)"><span aria-hidden="true">👁</span> ${F(`See what ${name()} sees`)}</button>` : ''}</div><span class="he-art" aria-hidden="true">${art}</span></section>`;
    const rr = newLook ? radarRows(m) : [];
    return hero + (rr.length ? `<section class="rd-card"><p class="rd-eyebrow">${F('On your radar')}</p>${rr.map(([t, why, , , go]) => `<button class="rd-item" onclick="openPage('${go}')"><span><b>${F(P(t))}</b><small>${F(P(why))}</small></span><i aria-hidden="true">›</i></button>`).join('')}</section>` : '') + `
      ${newLook ? `<div class="hub-list hg-rows rd-list"><p class="rd-eyebrow rd-in">${F('You might notice')}</p>${M.notice.map(row).join('')}</div>` : `<h2 class="hub-h2">${F('You might notice…')}</h2>
      <div class="hub-list hg-rows">${M.notice.map(row).join('')}</div>`}
      ` + guidesCard();
  }

  /* ---------- Guides: what moved for her ----------
     Each guide moves on its own trigger (naps, moving, solids, the next checkup, the next set of skills, an age range),
     not on a monthly clock. When one moves, Home says so once, in plain words, and opens that guide. One at a time:
     at 6 months three can move together, and a stack of rows would be dense. Opening the guide (or two weeks) clears it.
     A move the parent caused (an answer, "Make this her stage") isn't announced: its own confirmation already said so. */
  const MOVE_ORDER = ['Health', 'Safety', 'Feeding', 'Sleep', 'Development', 'Daily rhythm'];
  // [title, what's in the guide, icon], keyed by guide and its stage now. Written for she/her; P() swaps pronouns.
  const MOVE_COPY = {
    Health: k => { if (k === 'First week') return null;
      // Checkups follow the birthday. Once its date has passed, it isn't "coming up" any more.
      const a = parseInt(k, 10), due = isNaN(a) ? null : addMonths(parse(profile.dob), a), past = due && due < NOW, rec = !isNaN(a) && typeof healthRecord === 'function' && healthRecord(a);
      if (rec && rec.status === 'attended') return null;   // already marked done: no news
      return [`Her ${k.replace(/ months?$/, '-month')} checkup ${past ? 'is due now' : 'is coming up'}`, 'What happens, and questions to bring', 'steth']; },
    Safety: { Rolling: ['She could start rolling soon', 'Stop swaddling, and get small things off the floor', 'roll'],
      Crawling: ['She’ll be on the move soon', 'Gates, locks and covers, before she crawls', 'gate'],
      'Pulling up': ['She’ll be pulling up soon', 'Anchor furniture, and keep water and the stove out of reach', 'dresser'] },
    Feeding: { 'Milk feeds': ['Her feeds are getting quicker', 'Fewer, faster feeds are normal now', 'bottle'],
      'Ready for solids': ['Solids are coming up', 'Three signs she’s ready, and when to ask', 'highchair'],
      new: ['She’s starting solids', 'First tastes, and letting her set the pace', 'bowl'],
      textures: ['She’s ready for thicker textures', 'From purées to soft pieces, cut safely', 'pieces'],
      established: ['She’s ready for three meals a day', 'A sample day of meals and milk', 'plate'] },
    Sleep: { 'Longer nights': ['Her nights are getting longer', 'Days and nights start to sort out', 'moon'],
      'Three naps': ['Her naps are settling', 'Three naps at set times, and a regular bedtime', 'clock'],
      'Two naps': ['She may be ready for two naps', 'A morning nap, an afternoon nap and longer nights', 'sun'] },
    Development: { 'By 4 months': ['Her next skills, by 4 months', 'Smiles, little sounds and swiping at toys', 'smile'],
      'By 6 months': ['Her next skills, by 6 months', 'Reaching, laughing and rolling', 'hand'],
      'By 9 months': ['Her next skills, by 9 months', 'Sitting up, babbling and finding hidden toys', 'peek'],
      'By 12 months': ['Her next skills, by her first birthday', 'Waving, copying and pulling up', 'wave'] },
    'Daily rhythm': { '1–3 months': ['Care is settling into a rhythm', 'Tub baths, nails and dressing', 'tub'],
      '4–6 months': ['Drool and teething may start', 'Gums, bath time and shade', 'tooth'],
      '6–12 months': ['Brushing starts with her first tooth', 'Teeth, bath time and getting dressed', 'tooth'] }
  };
  const moveCopy = (cat, key) => { const c = MOVE_COPY[cat]; return typeof c === 'function' ? c(key) : (c && c[key]) || null; };
  // Where each guide is now: the "now" stage its own page marks (Feeding: the solids step once solids start).
  const guideNow = () => {
    const out = {};
    for (const c of MOVE_ORDER) {
      try {
        if (c === 'Feeding') { const f = foodStage(), a = Y().ageNow(); out[c] = f !== 'preparing' ? f : a < 1.4 ? 'Newborn' : a < 4 ? 'Milk feeds' : 'Ready for solids'; continue; }
        // Read the stage quietly: stageTimeline also tells the stages chip which page it's on, so restore it after.
        const keep = window.stageTimeline; let items = [];
        window.stageTimeline = (cat, list) => { items = list || []; return ''; };
        try { categoryPage(c); } finally { window.stageTimeline = keep; }
        const n = items.find(x => x.now); if (n) out[c] = n.label;
      } catch (e) {}
    }
    return out;
  };
  const MOVES = () => 'ahead-guide-moves:' + journeyKey();
  const readMoves = () => { try { return JSON.parse(localStorage.getItem(MOVES())) || null; } catch (e) { return null; } };
  const saveMoves = s => { try { localStorage.setItem(MOVES(), JSON.stringify(s)); } catch (e) {} };
  // First visit: compare with where she was a month ago, so a parent who joins mid-month still hears what just moved.
  const monthAgo = () => { const t = NOW.getTime(), keep = month; try { NOW.setTime(t - 30 * 864e5); month = actualMonth(); return guideNow(); } finally { NOW.setTime(t); month = keep; } };
  let moveCache = { key: null, list: [] };
  window.guideMoves = function (silent) {
    if (typeof isCurrent === 'function' && !isCurrent()) return [];
    const now = guideNow(), stamp = JSON.stringify(now) + localStorage.getItem(MOVES());
    if (!silent && moveCache.key === stamp) return moveCache.list;
    const s = readMoves() || { known: monthAgo(), queue: [] }, t = NOW.getTime();
    for (const c of Object.keys(now)) {
      if (s.known[c] === undefined || s.known[c] === now[c]) continue;
      s.queue = s.queue.filter(q => q.cat !== c);
      if (!silent && moveCopy(c, now[c])) s.queue.push({ cat: c, key: now[c], at: t });
    }
    s.known = Object.assign({}, s.known, now);
    s.queue = s.queue.filter(q => now[q.cat] === q.key && (!q.shown || t - q.shown < 14 * 864e5)).sort((a, b) => MOVE_ORDER.indexOf(a.cat) - MOVE_ORDER.indexOf(b.cat));
    saveMoves(s);
    moveCache = { key: JSON.stringify(now) + localStorage.getItem(MOVES()), list: s.queue };
    return s.queue;
  };
  const clearMove = cat => { const s = readMoves(); if (!s) return; s.queue = s.queue.filter(q => q.cat !== cat); saveMoves(s); };
  window.guidesUpdated = () => window.guideMoves().map(q => q.cat);
  // Opening the guide clears its news.
  if (typeof window.openPage === 'function') {
    const baseOpen = window.openPage;
    window.openPage = openPage = function (p) {
      const t = /^(?:topic|chg):([^:]+)/.exec(String(p || ''));
      if (t) clearMove(t[1]);
      return baseOpen.apply(this, arguments);
    };
  }
  // A stage the parent set themselves (an answer, "Make this her stage") was already confirmed: take it in quietly.
  ['setAnswer', 'hubChangeStage', 'setFeedingStage'].forEach(fn => {
    const base = window[fn]; if (typeof base !== 'function') return;
    window[fn] = function () { const r = base.apply(this, arguments); try { if (readMoves()) window.guideMoves(true); } catch (e) {} return r; };
  });
  // "Your guides for where she is now" (Yarden's Nov 9 reference): three small guide tiles, each with a pill naming
  // what it's on for her now. Guides that just moved come first, and the card says "Updated for 6 months" until
  // they're opened. Circles are categories (style guide), so each tile carries its guide's mark in a white circle.
  const SHORT = {
    Health: k => k === 'First week' ? 'First checkup' : k.replace(/ months?$/, '-month') + ' checkup',
    Safety: { 'First setup': 'First setup', Rolling: 'Rolling', Crawling: 'Before crawling', 'Pulling up': 'Pulling up' },
    Feeding: { Newborn: 'Newborn feeds', 'Milk feeds': 'Milk feeds', 'Ready for solids': 'Ready for solids', new: 'First tastes', textures: 'Thicker textures', established: 'Three meals' },
    Sleep: { Newborn: 'Newborn sleep', 'Longer nights': 'Longer nights', 'Sleep matures': 'Sleep matures', 'Three naps': 'Three naps', 'Two naps': 'Two naps' },
    Development: k => k.replace(/^By (\d+) months$/, '$1-month skills'),
    'Daily rhythm': { Newborn: 'Newborn care', '1–3 months': 'Baths & routine', '4–6 months': 'Drool & teething', '6–12 months': 'First teeth' }
  };
  // The line under each guide on the Guides tab: one plain, personal sentence about where she is (she/her; P() swaps).
  // Guides tab lines (Nov 17): say what's inside the guide right now, as topics, never as something she's already doing.
  const TILE = {
    Feeding: { Newborn: 'Hunger cues, feeds and diapers', 'Milk feeds': 'Feeds, spit-up and growth', 'Ready for solids': 'Signs of readiness, and what you need', new: 'First tastes and allergens', textures: 'Lumps, finger foods and cups', established: 'Meals, finger foods and milk' },
    Sleep: { Newborn: 'Safe sleep and newborn rhythms', 'Longer nights': 'Day vs. night, and a first bedtime', 'Sleep matures': 'Night wakings, and falling back asleep', 'Three naps': 'Naps, bedtime and night waking', 'Two naps': 'Nap changes, bedtime and nights' },
    Development: { 'By 2 months': 'Smiles, sounds and tummy time', 'By 4 months': 'Grabbing, cooing and play ideas', 'By 6 months': 'Reaching, rolling and games to try', 'By 9 months': 'Sitting, babbling and peekaboo', 'By 12 months': 'First words, standing and games' },
    Safety: { 'First setup': 'Car seat, crib and home setup', Rolling: 'Swaddle, floor and changing table', Crawling: 'Gates, locks and covers', 'Pulling up': 'Furniture, the stove and water' },
    Health: k => { if (k === 'First week') return 'The first-week checkup'; const a = parseInt(k, 10), past = !isNaN(a) && addMonths(parse(profile.dob), a) < NOW, rec = !isNaN(a) && typeof healthRecord === 'function' && healthRecord(a); return `The ${k.replace(/ months?$/, '-month')} checkup ${rec && rec.status === 'attended' ? 'is done' : past ? 'is due now' : 'is next'}`; },
    'Daily rhythm': { Newborn: 'Baths, diapers and cord care', '1–3 months': 'Baths, nails and dressing', '4–6 months': 'Drool, gums and bath time', '6–12 months': 'Teeth, baths and dressing' }
  };
  // A guide's line while it's marked New on the Guides tab, where Home's wording would leave a one-word last line.
  // What changed, said as what's new in the guide, never as something she's already doing (Nov 17).
  const NEW_TILE = {
    Safety: { Rolling: 'Get ready before rolling starts', Crawling: 'Get the house ready for crawling', 'Pulling up': 'Anchor furniture before standing' },
    Feeding: { 'Milk feeds': 'Why feeds often get quicker now', 'Ready for solids': 'Solids are coming up', new: 'Starting solids, step by step', textures: 'Moving on to thicker textures', established: 'Growing toward three meals a day' },
    Sleep: { 'Longer nights': 'Days and nights start to sort out', 'Three naps': 'Naps often settle into a pattern', 'Two naps': 'Moving to two naps, when ready' },
    Development: { 'By 4 months': 'New skills to look for by 4 months', 'By 6 months': 'New skills to look for by 6 months', 'By 9 months': 'New skills to look for by 9 months', 'By 12 months': 'New skills to look for by 12 months' },
    'Daily rhythm': { '1–3 months': 'Care settles into a rhythm', '4–6 months': 'Drool and teething may start', '6–12 months': 'Brushing starts with the first tooth' }
  };
  const newLine = q => (NEW_TILE[q.cat] && NEW_TILE[q.cat][q.key]) || (q.cat === 'Health' && moveCopy(q.cat, q.key) ? tileLine('Health', q.key) : (moveCopy(q.cat, q.key) || [''])[0]);
  const FIXED_TILE = { 'Out and about': 'Walks, car rides and first trips', Childcare: 'Daycare, nannies, sitters and family' };
  const tileLine = (cat, key) => { const t = TILE[cat]; return !key ? '' : typeof t === 'function' ? t(key) : (t && t[key]) || ''; };
  const shortOf = (cat, key) => { const t = SHORT[cat]; return !key ? '' : typeof t === 'function' ? t(key) : (t && t[key]) || ''; };
  function guidesCard() {
    // One guides block, two states (Yarden, Nov 10). Nothing new: "Maya's guides", the guides' marks as circles,
    // opens the Guides tab. Something new: the same block; only the changed guides' circles stay in color, a coral
    // "New", and it says what changed. One guide opens it; several open Guides with those tiles glowing.
    // Then a slim timeline card in the same style, naming what's actually next for her.
    // Skip guide news the radar card above already gives (one home per fact): same guide, same month.
    const m = homeMonth(), nm = name(), onRadar = radarFor(m).map(r => r[2]);
    const moved = window.guideMoves().filter(q => !(typeof window.stCover === 'function' && window.stCover(m) && onRadar.includes(q.cat)));
    const wks = Math.max(1, Math.round(Y().ageNow() * 4.35)), age = m < 2 ? `${wks} week${wks === 1 ? '' : 's'}` : `${m} months`;
    const label = c => typeof displayTopic === 'function' ? displayTopic(c) : c;
    const set = ['Feeding', 'Sleep', 'Development', 'Safety', 'Health', 'Daily rhythm'];
    const isNew = c => moved.some(q => q.cat === c);
    const marks = set.map(c => `<span class="hg-gtile-mark${moved.length && !isNew(c) ? ' is-quiet' : ''}" style="${yearTheme(c)}">${typeof catIcon === 'function' ? catIcon(c) : ''}</span>`).join('');
    const list = l => l.length < 3 ? l.join(' and ') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
    let title = `${nm}’s guides`, line = `What matters at ${age}`, go = "navigate('categories')";
    if (moved.length === 1) {
      const q = moved[0], c = moveCopy(q.cat, q.key);
      title = `New in ${label(q.cat)}`; line = c ? P(c[0]) : `Updated for ${age}`; go = `openPage('topic:${q.cat}')`;
    } else if (moved.length) {
      const cats = moved.map(q => q.cat);
      title = `New in ${nm}’s guides`; line = `${list(cats.map(label))} changed for ${nm}`;
      go = `homeGuidesFlash(${JSON.stringify(cats).replace(/"/g, '&quot;')})`;
    }
    // What's next on her timeline: the first change that hasn't started yet (or the one under way).
    let next = '';
    try {
      const ya = window.__ya, a = ya.ageNow(), done = ya.doneNow();
      // Skip a change in its last month that the parent hasn't marked: "Sitting up, any time now" at 9 months reads as a bug.
      const ahead = ya.C.filter(c => c.end > a && !done[c.id] && !(a > c.start && a >= c.end - 1) && !(c.id === 'tooth' && a >= 8) && !(c.id === 'crying' && a >= 1.5)).sort((x, y) => x.start - y.start || x.end - y.end);
      const n = ahead[0];  // the same first row the Timeline shows under "Maya now"
      if (n) next = `Next up: ${F(n.title)}, ${F(n.id === 'crying' || n.start <= a + 1 ? ya.whenShort(n, a) : ya.range(n).replace(/^./, c => c.toLowerCase()))}`;
    } catch (e) {}
    // The end of Home is navigation, not more content: two equal tiles side by side, Guides and Timeline.
    // Same size, same build (mark, title, one line), so they read as a pair and as "where to go next".
    const circles = (moved.length ? moved.map(q => q.cat) : set.slice(0, 4)).slice(0, 4)
      .map(c => `<span class="hg-gtile-mark" style="${yearTheme(c)}">${typeof catIcon === 'function' ? catIcon(c) : ''}</span>`).join('');
    // Several guides changed: name the first (Health, Safety, Feeding… order), not just a count.
    const top = moved.length ? (newLine(moved[0]) || line) : '';
    // Name what changed, never "plus 1 more" (Nov 14 QA): two changes are both named; with more, the other guides are named.
    const second = moved.length === 2 ? newLine(moved[1]) : '';
    const gLine = moved.length === 1 ? P(top) : moved.length === 2 && second ? `${P(top)} · ${P(second)}` : moved.length ? `${P(top)} · ${list(moved.slice(1).map(q => label(q.cat)))} too` : `What matters at ${age}`;
    const gTitle = moved.length === 1 ? label(moved[0].cat) : moved.length ? `${nm}’s guides` : `${nm}’s guides`;
    const path = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="5.5" cy="17.5" r="2"/><circle cx="18.5" cy="6.5" r="2"/><path d="M7.4 16.6c3.2-1.4 1.6-6.2 5-8 1.7-.9 2.6-1.1 4.2-1.3"/></svg>';
    const nextT = (next || '').replace(/^Next up: /, '').replace(/^The /, 'the ');
    return `<div class="hg-pair">
      <button class="hg-ptile${moved.length ? ' is-new' : ''}" onclick="${go}">${moved.length ? '<i class="hg-dot-new" aria-label="New"></i>' : ''}<span class="hg-marks">${circles}</span>${moved.length ? '<i class="hg-new-pill">New</i>' : ''}<b>${F(P(gTitle))}</b><small>${F(gLine)}</small></button>
      <button class="hg-ptile" onclick="navigate('next')"><span class="hg-tl-mark">${path}</span><b>${F(`${nm}’s timeline`)}</b><small>${nextT ? `Next: ${nextT}` : F('What’s coming up')}</small></button>
    </div>`;
  }







  const BASE_CATS = typeof window.journeyCategories === 'function' ? window.journeyCategories : null;
  if (BASE_CATS) {
    window.journeyCategories = journeyCategories = function () {
      let html = BASE_CATS().replace(/<h1>Categories<\/h1>/, '<h1>Guides</h1>').replace(/Guidance for /, 'For ');
      // Each tile says what the guide covers right now: the headline its page opens with, plus the short stage label when it adds something.
      const live = typeof isCurrent !== 'function' || isCurrent();
      const moved = live && window.guideMoves ? window.guideMoves() : [], nowAt = live ? guideNow() : {};
      const heads = typeof window.home2PageHeadlines === 'function' && (typeof isCurrent !== 'function' || isCurrent()) ? home2PageHeadlines() : {};
      html = html.replace(/(data-cat="([^"]+)"[\s\S]*?)<small>([\s\S]*?)<\/small>/g, (all, pre, cat, small) => {
        const status = small.replace(/<[^>]+>/g, '').trim(), head = (heads[cat] || '').trim(), lo = x => x.toLowerCase().replace(/[‐‑–]/g, '-').replace(/\s+/g, ' ');
        if (!head && !FIXED_TILE[cat] && !moved.some(q => q.cat === cat) && !tileLine(cat, nowAt[cat])) return all;
        const same = lo(head).includes(lo(status)) || lo(status).includes(lo(head)), short = status.split(/\s+/).length <= 4;
        // One line per tile, no stage pills: "stage" is our word, not a parent's (Yarden, Nov 9).
        // A guide that moved for her keeps a coral "New" and says what changed, until it's opened (or two weeks after
        // it was first shown): no blink to miss, and it's still there when she comes back.
        const mv = moved.find(q => q.cat === cat), c = mv && ((NEW_TILE[mv.cat] && NEW_TILE[mv.cat][mv.key] && [NEW_TILE[mv.cat][mv.key]]) || (mv.cat === 'Health' && moveCopy(mv.cat, mv.key) && [tileLine('Health', mv.key)]) || moveCopy(mv.cat, mv.key));
        if (c) return `${pre.replace(/^data-cat="([^"]+)"/, 'data-cat="$1" data-new="1"').replace(/(<span class="directory-copy">)/, '$1<span class="guide-new">New</span>')}<small class="guide-new-line">${F(P(c[0]))}</small>`;
        const mine = FIXED_TILE[cat] || tileLine(cat, nowAt[cat]);
        return `${pre}<small>${mine ? F(P(mine)) : esc(same || short ? head : status)}</small>`;
      });
      // Nov 17: every guide keeps its place. A guide that changed is marked, never moved.
      return html;
    };
  }
  // "New in Maya's guides", as in Yarden's Home reference: a soft lavender card, a sparkle, one line, and the count.
  // Several guides changed: open Guides and briefly glow the ones that changed, so the eye goes straight to them.
  window.homeGuidesFlash = cats => {
    navigate('categories');
    setTimeout(() => cats.forEach(c => { const el = document.querySelector(`.category-directory-row[data-cat="${c}"]`); if (el) { el.classList.add('is-flash'); setTimeout(() => el.classList.remove('is-flash'), 1800); } }), 60);
  };
  function newInGuides() {
    // The app's own tappable row (hub-list + hub-row + hub-dot), exactly as the guides use it: white card, hairline, soft square.
    const n = guidesUpdated().length;
    const spark = `<svg viewBox="0 0 32 32" fill="none" stroke="#7A4F6D" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M13 6c.8 4.4 2.3 5.9 6.7 6.7-4.4.8-5.9 2.3-6.7 6.7-.8-4.4-2.3-5.9-6.7-6.7C10.7 11.9 12.2 10.4 13 6Z" fill="#fff"/><path d="M23.5 17.5c.4 2.2 1.1 2.9 3.3 3.3-2.2.4-2.9 1.1-3.3 3.3-.4-2.2-1.1-2.9-3.3-3.3 2.2-.4 2.9-1.1 3.3-3.3Z" fill="#f1d697" stroke="#c9a24a"/></svg>`;
    const upd = guidesUpdated(), go = upd.length === 1 ? `openPage('topic:${upd[0]}')` : upd.length ? `homeGuidesFlash(${JSON.stringify(upd).replace(/"/g, '&quot;')})` : "navigate('categories')";
    return `<div class="hub-list hg-newlist"><button class="hub-row" onclick="${go}"><span class="hub-dot hg-new-dot">${spark}</span><span class="hub-row-copy"><b>${F(n ? `New in ${name()}’s guides` : `${name()}’s guides`)}</b><small>${F(n ? 'A few things changed as {s’s} grown' : 'Practical help for where {s} is now')}</small></span>${n ? `<span class="guide-upd hg-new-count">${n} new</span>` : ''}${chev}</button></div>`;
  }

  // The page ends with two small matching tiles: what's next on Timeline, and what changed in Guides.
  function footTiles(next, a) {
    const upd = guidesUpdated(), n = upd.length, show = n ? upd.slice(0, 3) : ['Feeding', 'Sleep', 'Development'];
    const names = upd.map(c => typeof displayTopic === 'function' ? displayTopic(c) : c);
    const ink = next ? ((YEAR_PALETTES[next.cat] || {}).ink || '#5b4a8b') : '#5b4a8b';
    const tl = next ? `<button class="hf-tile" onclick="${next.go}"><small>${F('Next on Timeline')}</small><span class="hf-art hl-row" style="--hl-bg:${(YEAR_PALETTES[next.cat] || {}).pale || '#efedff'};--hl-ink:${ink}"><span class="hub-dot">${hubArt(next.icon, next.cat)}</span></span><b>${F(next.title)}</b><span class="hf-sub" style="color:${ink}">${F(Y().whenShort(next, a).replace(/^./, c => c.toUpperCase()))}</span></button>`
      : `<button class="hf-tile" onclick="navigate('next')"><small>${F('Timeline')}</small><b>${F('The year ahead')}</b></button>`;
    const gd = `<button class="hf-tile" onclick="navigate('categories')"><small>${F('Guides')}</small><span class="hf-marks" aria-hidden="true">${show.map(c => `<i style="${yearTheme(c)}">${typeof catIcon === 'function' ? catIcon(c) : ''}</i>`).join('')}</span><b>${n ? `<i class="hx-new" aria-hidden="true"></i>${F(`${n} updated`)}` : F('This month')}</b><span class="hf-sub">${F(n ? (n === 1 ? names[0] : n === 2 ? `${names[0]} and ${names[1]}` : `${names[0]} and more`) : 'Everything for now')}</span></button>`;
    return `<div class="hf-grid">${tl}${gd}</div>`;
  }

  // Style guide: Home is white and cream; categories show as their mark in a soft circle; links to other places are white rows.
  function timelineCard(next, a) {
    if (!next) return '';
    const ink = (YEAR_PALETTES[next.cat] || {}).ink || '#5b4a8b';
    return `<h2 class="hub-h2 hn-h2">${F(`${name()}’s timeline`)}</h2><div class="hub-list hx-card"><button class="hub-row hx-row" style="${yearTheme(next.cat)}" onclick="${next.go}"><span class="hub-dot">${hubArt(next.icon, next.cat)}</span><span class="hub-row-copy"><small class="hx-when" style="color:${ink}">${F(Y().range(next) + ' · ' + Y().whenShort(next, a))}</small><b>${F(next.title)}</b><small>${F(next.why)}</small></span>${chev}</button>
      <button class="hub-row hx-row hx-all" onclick="navigate('next')"><span class="hub-row-copy"><b>${F('See the whole year')}</b></span>${chev}</button></div>`;
  }
  function guidesRow() {
    const upd = guidesUpdated(), n = upd.length, show = n ? upd.slice(0, 3) : ['Feeding', 'Sleep', 'Development'];
    const names = upd.map(c => typeof displayTopic === 'function' ? displayTopic(c) : c);
    const sub = n ? (n === 1 ? `${names[0]} changed as {s’s} grown` : n === 2 ? `${names[0]} and ${names[1]} changed as {s’s} grown` : `${names[0]}, ${names[1]} and more changed as {s’s} grown`) : 'Practical help for where {s} is now';
    const marks = `<span class="hx-marks" aria-hidden="true">${show.map(c => `<i style="${yearTheme(c)}">${typeof catIcon === 'function' ? catIcon(c) : ''}</i>`).join('')}</span>`;
    return `<h2 class="hub-h2 hn-h2">${F(`${name()}’s guides`)}</h2><div class="hub-list hx-card"><button class="hub-row hx-row" onclick="navigate('categories')">${marks}<span class="hub-row-copy"><b>${n ? '<i class="hx-new" aria-hidden="true"></i>' : ''}${F(n ? `${n} guide${n === 1 ? '' : 's'} updated` : 'Everything for this month')}</b><small>${F(sub)}</small></span>${chev}</button></div>`;
  }

  // Where to go next: Timeline and Guides as two rows in one card, each saying what's waiting there.
  function exploreCard(next, a) {
    const upd = guidesUpdated(), n = upd.length, names = upd.map(c => typeof displayTopic === 'function' ? displayTopic(c) : c);
    const tl = next ? `Next up: ${next.title.charAt(0).toLowerCase() + next.title.slice(1)}, ${Y().whenShort(next, a)}` : 'The big changes still ahead';
    const gd = n ? (n === 1 ? `${names[0]} changed as {s’s} grown` : `${names[0]} and ${n === 2 ? names[1] : 'more'} changed as {s’s} grown`) : 'Practical help for where {s} is now';
    const tlArt = `<span class="hx-art" style="${yearTheme(next ? next.cat : 'Development')}">${next ? hubArt(next.icon, next.cat) : ''}</span>`;
    const gdArt = `<span class="hx-art" style="${yearTheme(upd[0] || 'Feeding')}">${typeof catIcon === 'function' ? catIcon(upd[0] || 'Feeding') : ''}</span>`;
    return `<h2 class="hn-h2">${F('Keep exploring')}</h2><div class="hx-card">
      <button class="hx-row" onclick="navigate('next')">${tlArt}<span class="hx-copy"><b>${F(`${name()}’s timeline`)}</b><small>${F(tl)}</small></span>${chev}</button>
      <button class="hx-row" onclick="navigate('categories')">${gdArt}<span class="hx-copy"><b>${F(`${name()}’s guides`)}${n ? ` <span class="guide-upd">${n} updated</span>` : ''}</b><small>${F(gd)}</small></span>${chev}</button></div>`;
  }

  function paintGlance() {
    const main = document.getElementById('main'); if (!main || !Y() || !H()) return;
    if (main.querySelector('.bday-year')) return;   // the first birthday has its own page: Ahead's year ends there
    const { a, lead, also: rest, later } = changes();
    const M = MONTHS[homeMonth()];
    if (!lead && !M) return;
    // One card above the month card, never two: on a month birthday the photo banner shows and the question waits
    // until the photo is added or the birthday has passed (Yarden, Nov 9).
    const ageLine = main.querySelector('.home-age-line'), top = banner(main), question = top ? null : main.querySelector('.connected-checkin');
    if (M) {
      // The keepsake card sits under the month card (Yarden's Nov 20 mock): the month leads, the keepsake follows.
      const keep = top && top.includes('hg-keep');
      main.innerHTML = '<div class="hg-page">' + (keep ? '' : top) + (question ? question.outerHTML : '') + monthCard(M, lead, a, [lead, ...(rest || []), ...(later || [])].filter(Boolean).find(c => !({1:['crying'],5:[],8:['sep']}[homeMonth()] || []).includes(c.id))) + `<p class="connected-preview-footnote">${F('Ahead isn’t medical advice and doesn’t replace your pediatrician.')}</p></div>`;
      if (keep) { const card = main.querySelector('.hg-page .ms-card'); let host = card; while (host && host.parentNode && !host.parentNode.classList.contains('hg-page')) host = host.parentNode; if (host) host.insertAdjacentHTML('afterend', top); else main.querySelector('.hg-page').insertAdjacentHTML('afterbegin', top); }
      return;
    }
    let h = '<div class="hg-page">' + (ageLine ? ageLine.outerHTML : '') + top;
    h += hero(lead, a);
    h += question ? question.outerHTML : '';
    h += monthCards(lead.id) + comingUp(later, a);
    h += `<p class="connected-preview-footnote">${F('Ahead isn’t medical advice and doesn’t replace your pediatrician.')}</p></div>`;
    main.innerHTML = h;
  }

  const baseRender = window.render;
  window.render = render = function () {
    const r = baseRender.apply(this, arguments);
    try { if (on() && page === 'home' && (typeof isCurrent !== 'function' || isCurrent())) paintGlance(); } catch (e) { console.error(e); }
    return r;
  };
  window.homeGlanceClassic = off => { try { off ? localStorage.setItem('ahead-home-classic', '1') : localStorage.removeItem('ahead-home-classic'); } catch (e) {} render(); };
})();
