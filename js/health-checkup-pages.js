/* Ahead · The pages behind Health's checkups, in the shared card kit and voice (Dec 22).
   One page per promise, so every link on a checkup opens exactly what it says:
     health-detail:0:weight     "Why babies dip, then gain"
     health-detail:1:growth     "How to read her growth chart"
     health-detail:12:blood     "Her first blood tests"
     health-detail:AGE:vaccines "What she's getting & why" / "Vaccines & screenings"
     health-detail:AGE:after    "After her shots: when to call" (2, 4, 6 and 12 months)
     health-detail:AGE:questions "Your questions & notes"
     chg:Health:d:you           "How are you doing?"
   health-detail:AGE:expect (Home's "See what to expect") opens the checkup page itself, which tells that story now.
   health-detail:AGE:help opens Sick days, where getting help lives.
   Cards come from js/health-sick-pages.js (HSK_KIT); styles in css/health-sick-pages.css and css/health-checkup-pages.css.
   Sources: AAP HealthyChildren (First Month: Physical Appearance and Growth; How to Read a Growth Chart; 12-month checkup checklist;
   Iron Deficiency and Anemia; Fever: When to Call; baby blues and postpartum depression, partners too), AAP 2026 immunization schedule,
   KidsHealth (newborn growth: 7-10% early loss), CDC (Before, During and After Shots; Testing for Lead), Seattle Children's
   (Immunization Reactions: how long each lasts, when to call).
   Everything here needs a pediatrician's review before launch. window.__hckOld = true brings back the earlier pages. */
(function () {
  const K = window.HSK_KIT; if (!K) return;
  const { F, A, g, INK, mo, milk, H, hero, heroArt, photo, sec, corner, rows, trio, media, bubbles, after, gtk, headsup, link, crow, calls, foot, page } = K;
  const D = (age, part) => `openPage('health-detail:${age}:${part}')`;
  const label = age => (age ? `${age}-month` : 'First-week');
  const C = { '100.4°F': '38°C', '101°F': '38.3°C', '103°F': '39.4°C' };
  const T = 'font-family="Figtree,sans-serif"';

  A.ear = g(`<path fill="#fff" d="M30 40c-2-18 8-28 20-28s22 9 21 23c-1 12-12 14-14 24-1 8-6 13-13 13-6 0-10-4-11-9"/><path d="M40 38c0-9 4-14 10-14s10 4 10 10-7 8-9 14"/>`);
  A.steth = g(`<path d="M24 12v20a16 16 0 0 0 32 0V12M40 48v8a16 16 0 0 0 32 0V46"/><circle cx="72" cy="38" r="8" fill="#fff"/>`);
  A.ruler = g(`<rect x="10" y="30" width="76" height="24" rx="5" fill="#fff"/><path d="M22 30v10M34 30v14M46 30v10M58 30v14M70 30v10"/>`);
  A.tape = g(`<circle cx="48" cy="44" r="26" fill="#fff"/><path fill="#e3f0e6" d="M22 38q26 12 52 0v10q-26 12-52 0Z"/><path d="M34 45v5M48 47v6M62 45v5"/>`);
  A.paint = g(`<path fill="#fff" d="M18 16h52v18H18Z"/><path d="M70 24h8v16H46v10"/><path fill="#fff" d="M40 50h12v24H40Z"/>`);
  A.tap = g(`<path fill="#fff" d="M14 30h40c12 0 20 8 20 20v4H60v-4c0-4-2-6-6-6H14Z"/><path d="M34 30V18M24 18h20M67 62c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10Z"/>`);
  A.soil = g(`<path d="M48 48V28"/><path fill="#fff" d="M48 32c0-12 8-18 20-18 0 12-8 18-20 18ZM48 38c0-9-7-14-17-14 0 10 7 14 17 14Z"/><path fill="#fbebdf" d="M14 70c4-14 18-22 34-22s30 8 34 22Z"/>`);
  A.cloth = g(`<path fill="#fff" d="M18 22h46a10 10 0 0 1 10 10v36H28a10 10 0 0 1-10-10Z"/><path d="M18 58a10 10 0 0 1 10-10h46M30 34h30"/>`);
  A.snow = g(`<path d="M48 10v64M20 26l56 32M76 26 20 58M40 16l8 8 8-8M40 68l8-8 8 8M20 38l10-3-2-11M76 46l-10 3 2 11M76 38l-10-3 2-11M20 46l10 3-2 11"/>`);
  A.sniff = g(`<circle cx="48" cy="40" r="29" fill="#fff"/><path d="M34 34q4 4 8 0M54 34q4 4 8 0M45 44q3 3 6 0M41 57h14"/><path fill="#cfe0f5" d="M53 47c4 5 5 7 5 10a5 5 0 0 1-10 0c0-3 1-5 5-10Z"/>`);
  A.virus = g(`<circle cx="48" cy="42" r="18" fill="#fff"/><path d="M48 24V12M48 60v12M30 42H18M66 42h12M35 29l-8-8M61 29l8-8M35 55l-8 8M61 55l8 8M44 12h8M44 72h8M18 38v8M78 38v8"/><circle cx="42" cy="38" r="2.4" fill="${INK}"/><circle cx="54" cy="46" r="2.4" fill="${INK}"/>`);
  A.book = g(`<path fill="#fff" d="M48 22c-8-6-20-8-34-6v46c14-2 26 0 34 6 8-6 20-8 34-6V16c-14-2-26 0-34 6Z"/><path d="M48 22v46M24 30l14 2M24 42l14 2"/>`);

  /* ---------- 1st week · Why babies dip, then gain: why did it drop? → is that a lot? → what turns it around? → how can I tell? → what if it's slow? ---------- */
  const dipChart = () => `<div class="hviz"><svg class="hckart" viewBox="0 0 302 158" role="img" aria-label="Weight dips in the first few days, starts climbing around day 5, and is back to birth weight by about 2 weeks">
    <path d="M14 46H290" stroke="#b9c9be" stroke-width="1.6" stroke-dasharray="3 5"/>
    <path d="M22 46C44 50 54 98 88 98S196 74 262 46" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M262 46 286 34" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    ${[[22, 46], [88, 98], [262, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join('')}
    <g ${T} font-size="14" fill="#3c4540"><text x="14" y="28" font-weight="700" fill="${INK}">Birth weight</text><text x="88" y="124" text-anchor="middle" font-weight="700" fill="${INK}">The dip</text><text x="88" y="143" text-anchor="middle">First few days</text><text x="256" y="124" text-anchor="middle" font-weight="700" fill="${INK}">Back again</text><text x="256" y="143" text-anchor="middle">By 2 weeks</text></g></svg></div>`;
  const weight = () => page('weight',
    hero('First-week weight', '{S} packed extra water.', 'It comes off first, so the scale dips. Then milk brings {p} weight back up.', dipChart())
    + sec('So, how much is a normal dip?', 'Up to 7–10% of birth weight is common. Any more needs a closer look.', `<div class="hckpair"><div><b>8 lb</b><small>At birth</small></div><i>→</i><div><b>7 lb 3 oz</b><small>At a 10% dip</small></div></div>`)
    + media('What turns it around? Milk.', milk() === 'nurse' ? 'feeding/hold-cradle' : 'health/cold-feed', 'A baby feeding', '{S} often {start|starts} gaining by day 5.', 'Wake {o} to eat until {s’s} back to birth weight.', [['When can I stop waking {o}?', "openPage('chg:Feeding:mock:v3:wake')"]], '50% 40%')
    + sec('No scale? Check the diapers.', 'What goes in comes out. Look for at least:', `<div class="hckdays">${[[1, 'Day 1'], [3, 'Day 3'], [5, 'Day 5']].map(([n, d]) => `<div><b>${n}+</b><small>wet</small><span>${d}</span></div>`).join('')}</div>`, [['Is {s} getting enough milk?', "openPage('chg:Feeding:milk')"]])
    + gtk('Still under {p} birth weight?', 'Some babies take closer to 3 weeks. They may just weigh {o} again.', 'scale')
    + corner('Dress {o} for a quick change.', '{S’ll} be weighed with nothing on, so pick clothes that come off fast.', 'shirt')
    + `<section class="card hcalls"><h2>${F('When to call')}</h2>${crow('phone', 'Call {p} pediatrician today', 'Fewer wet diapers than above, too sleepy to eat, or down more than 10%.')}</section>`);

  /* ---------- 1 month · How to read her growth chart: is a low number bad? → what's a percentile? → what are they measuring? → what if it moves? → what do I ask? ---------- */
  const growthChart = () => {
    const c = (y0, y1, on) => `<path d="M20 ${y0}C90 ${y0 - (y0 - y1) * .62} 170 ${y0 - (y0 - y1) * .86} 282 ${y1}" fill="none" stroke="${on || '#cfe0d5'}" stroke-width="${on ? 3.6 : 2}" stroke-linecap="round"/>`;
    const at = (y0, y1, t) => { const p = [20, 90, 170, 282], q = [y0, y0 - (y0 - y1) * .62, y0 - (y0 - y1) * .86, y1], b = a => (1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * a[1] + 3 * (1 - t) * t * t * a[2] + t ** 3 * a[3]; return [b(p), b(q)]; };
    const dots = (y0, y1, col) => [0, .3, .55, .78, 1].map(t => at(y0, y1, t)).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#fff" stroke="${col}" stroke-width="2.8"/>`).join('');
    return `<div class="hviz"><svg class="hckart" viewBox="0 0 302 170" role="img" aria-label="Two babies on a growth chart. One follows a high line and one follows a low line. Both are growing well">
      ${c(118, 22)}${c(136, 58)}${c(154, 96)}${c(122, 34, INK)}${c(150, 88, '#c9784f')}${dots(122, 34, INK)}${dots(150, 88, '#c9784f')}
      <g ${T} font-size="14" font-weight="700"><text x="96" y="30" fill="${INK}">Big baby</text><text x="196" y="126" fill="#9a5331">Small baby</text></g>
      <text x="20" y="168" ${T} font-size="13" fill="#55605a">Birth</text><text x="284" y="168" text-anchor="end" ${T} font-size="13" fill="#55605a">12 months</text></svg></div>`;
  };
  const hundred = () => `<div class="hck100" role="img" aria-label="100 dots. 40 are filled in, and the next one is your baby">${Array.from({ length: 100 }, (_, i) => `<i class="${i < 40 ? 'on' : i === 40 ? 'me' : ''}"></i>`).join('')}</div><div class="hckey"><span><i class="on"></i>Smaller</span><span><i class="me"></i>${F('Maya')}</span><span><i></i>Bigger</span></div>`;
  const growth = () => page('growth',
    hero('{P} growth chart', 'It’s not a grade.', 'High isn’t better than low. What matters is that {s} {keep|keeps} growing along {p} own line.', growthChart())
    + sec('What does “40th percentile” mean?', 'Picture 100 babies lined up by size. {S’s} bigger than about 40 of them.', hundred())
    + sec('One baby, three lines.', 'They don’t have to match. Long and slim is still growing well.', trio([['scale', 'Weight', 'How heavy'], ['ruler', 'Length', 'How long'], ['tape', 'Head', 'For {p} brain']]))
    + corner('What if {p} line moves?', 'It often does in the first year. They look at several checkups, not one dot.', 'eye')
    + sec('Ask them to show you.', 'It makes a lot more sense when someone points.', bubbles([['chat', 'Which line is {s} following?'], ['scale', 'Is {s} gaining well?']]))
    + (typeof profile !== 'undefined' && profile.early ? gtk('Born early?', 'Ask if they’re using {p} adjusted age. It makes the chart a fairer match.', 'cal') : '')
    + foot('Worried about {p} growth? Ask any time.'));

  /* ---------- 12 months · First blood tests: will it hurt? → what are they looking for? → does she need the lead one? → what if it's off? ---------- */
  const blood = () => page('blood',
    hero('{P} first blood tests', 'One tiny poke, a few drops.', 'It’s usually a quick finger prick, right on your lap. Bring a snack for after.', photo('health/finger-prick', 'A baby on her dad’s lap looks at her finger while a nurse holds her hand', [], '50% 30%'))
    + sec('What are they looking for?', 'Two things you can’t always see at home.', `<div class="hck2"><div><span class="qicon c0">${A.drop}</span><b>Low iron</b><small>${F('{P} growing brain needs it.')}</small></div><div><span class="qicon c1">${A.house}</span><b>Lead</b><small>${F('Even a little can affect learning.')}</small></div></div>`)
    + sec('Will {s} need the lead test?', 'Some states test every baby. If yours doesn’t, mention any of these.', trio([['paint', 'Old paint', 'Homes before 1978'], ['tap', 'Old pipes', 'Lead in the water'], ['soil', 'Bare soil', 'By a busy road']]))
    + corner('What if a result is high?', 'They’ll check again with a blood draw. Lead on {p} skin can throw off a finger prick.', 'phone')
    + media('And if {p} iron is low?', 'feeding/ing-beans', 'A bowl of beans', 'It often starts with food.', 'Meat, beans and iron-fortified cereal help. {S} may need drops, too.', [['Foods with plenty of iron', "openPage('chg:Feeding:mock:z_iron')"]])
    + foot('Ask when you’ll hear, good news or not.'));

  /* ---------- Vaccines: how many pokes? → what's each one for? → why again / why now? → what about winter? → how do I help? ---------- */
  // What each one is for: the illness first, because that's the why. The vaccine's name sits under it, to match the office's sheet.
  // (Dec 22: replaced a body map. Its dots read as where the shots go, and it made parents decode number, body part, vaccine and illness.)
  const WHATFOR = age => [['whoop', 'Whooping cough', 'DTaP. It also covers tetanus and diphtheria'], ['lungs', 'Pneumonia', 'Pneumococcal. It helps with ear infections, too'], ['head', 'Meningitis', 'Hib, one cause of it'], ['arms', 'Polio', 'It can cause paralysis'], ['tummy', 'Bad tummy bugs', 'Rotavirus drops'],
    ...(age === 4 ? [] : [['drop', 'Hepatitis B', 'A liver infection']])];
  // Dec 28: one tile per vaccine, so the count matches the headline. The header shows why six vaccines can mean two pokes
  // (one six-in-one shot covers DTaP, polio, Hib and hepatitis B; offices use different brands, so it's labeled as one example).
  const pokes = () => `<div class="hviz hckpk"><p class="vh">${F('One way it can go · example')}</p>${[['syringe', 'One combined shot', 'DTaP, polio, Hib and hepatitis B'], ['syringe', 'One more shot', 'Pneumococcal'], ['drop', 'Drops by mouth', 'Rotavirus']].map(([k, b, d]) => `<div><span class="hic">${A[k]}</span><span><b>${F(b)}</b><small>${F(d)}</small></span></div>`).join('')}</div>`;
  const doses = now => `<div class="hviz hckds">${[2, 4, 6].map((m, i) => `<div class="${m < now ? 'was' : m === now ? 'now' : ''}"><i>${i + 1}</i><b>${m} months</b><small>${['First', 'Second', 'Third'][i]} dose</small></div>`).join('')}</div>`;
  const list = age => `<div class="hck2 hckfor">${WHATFOR(age).map(([k, b, d], n) => `<div><span class="qicon c${n % 3}">${A[k]}</span><b>${b}</b><small>${F(d)}</small></div>`).join('')}</div>`;
  const held = () => photo('health/shots', 'A mom holding her baby close on her lap while a nurse gets ready', [['On your lap', 39, 56, 'l'], ['Thighs free', 46, 80, 'l']], '50% 45%');
  const RSV = age => ['cal', 'RSV', age < 8 ? 'One shot, if {s’s} not covered already.' : 'Only for some babies at higher risk.'];
  const winter = age => age < 6
    ? corner('What about RSV season?', 'One shot helps protect {p} little lungs. Ask if {s’s} already covered.', 'cal')
    : sec('And for cold and flu season?', '{S’s} old enough for these now.', rows([['snow', 'Flu', 'Two doses the first time, 4 weeks apart.'], ['virus', 'COVID', 'From 6 months. Ask how many doses.'], RSV(age)]));
  const nurse = () => milk() === 'nurse' || milk() === 'both';
  const comfort = age => nurse() ? 'Hold {o} like this, and nurse during or right after. It soothes.' : 'Hold {o} like this, with a bottle ready for right after. Sucking soothes.';
  const sniffle = () => gtk('Woke up with a sniffle?', 'Go anyway. A mild cold usually isn’t a reason to wait.', 'sniff');
  const sure = 'Bring {p} vaccine record so they can check it.';
  const form = p => gtk('They may ask about you, too.', p, 'heart', [['How are you doing?', H('you')]]);
  const vaccines = age => {
    const e = `${label(age)} vaccines`;
    if (age === 0) return page('vaccines',
      heroArt('Vaccines and screenings', 'Probably no shots this time.', '{P} first one usually happens in the hospital.', 'syringe')
      + sec('What did they test in the hospital?', 'You were a little busy. You’ll go over the results together.', trio([['ear', 'Hearing', 'A soft sound test'], ['heart', 'Heart', 'A light on {p} foot'], ['foot', 'Blood', 'For rare conditions']]))
      + gtk('Missed that first shot?', '{S} can have {p} hepatitis B shot today. It protects {p} liver.', 'drop')
      + winter(age) + foot('The first big round of shots comes at 2 months.'));
    if (age === 1) return page('vaccines',
      heroArt('Vaccines and screenings', 'One shot, or maybe none.', 'It’s about when {s} {get|gets} {p} next hepatitis B shot.', 'syringe')
      + corner('Now, or at 2 months?', '{P} doctor will help you choose. Waiting adds one more shot to a busy day.', 'clock')
      + winter(age) + foot(sure));
    if (age === 9) return page('vaccines',
      heroArt('Vaccines and screenings', 'Time to catch up, if you need to.', 'Up to date? There may be nothing due today.', 'syringe')
      + sec('What could still be left?', 'Either one can happen any time from 6 to 18 months.', `<div class="hck2"><div><span class="qicon c0">${A.drop}</span><b>Hepatitis B</b><small>${F('{P} third dose')}</small></div><div><span class="qicon c1">${A.arms}</span><b>Polio</b><small>${F('{P} third dose')}</small></div></div>`)
      + winter(age)
      + corner('Why the questionnaire?', 'It’s about talking, moving and playing. It isn’t a test {s} can fail.', 'pen', [['What babies do by 9 months', "openPage('chg:Development:d:all:9')"]])
      + foot(sure));
    if (age === 12) return page('vaccines',
      heroArt(e, 'There are three new ones.', 'The other two are boosters. Some offices save a few for 15 months.', 'syringe')
      + sec('So, what’s new?', '{S’ll} need a second dose of each later on.', trio([['spots', 'MMR', 'Measles, mumps, rubella'], ['face2', 'Chickenpox', 'And its itchy spots'], ['drop', 'Hepatitis A', 'A liver infection']]))
      + corner('Why not sooner?', 'Protection left from pregnancy can stop them from working.', 'clock')
      + sec('And the boosters?', 'One more dose helps the protection last.', `<div class="hck2"><div><span class="qicon c0">${A.head}</span><b>Hib</b><small>One kind of meningitis</small></div><div><span class="qicon c2">${A.ear}</span><b>Pneumococcal</b><small>Pneumonia and ear infections</small></div></div>`, [['After {p} shots: when to call', D(12, 'after')]])
      + sec('And during the shots?', comfort(age), held())
      + winter(age) + sniffle() + foot(sure));
    const HEAD = { 2: ['Six vaccines, fewer pokes.', 'Some come combined, so it’s often 2 to 4 shots, plus drops by mouth.'], 4: ['Same ones, second dose.', 'It’s often just 2 or 3 shots, plus the drops by mouth.'], 6: ['Third time around.', 'You know this list by now. Some brands only need two doses.'] }[age];
    const WHY = { 2: ['Why so many, so soon?', 'These illnesses hit the youngest babies hardest, so protection starts early.', 'clock'], 4: ['Why the same ones again?', 'The first dose got things started. This one makes {p} protection stronger.', 'clock'], 6: ['Why a third dose?', 'Each dose builds on the last, so {p} protection gets stronger.', 'clock'] }[age];
    return page('vaccines',
      hero(e, HEAD[0], HEAD[1], age === 2 ? pokes() : doses(age))
      + sec('What are they for?', 'All of these can hit babies hard.', list(age) + (age === 6 ? after('Timing can vary for hepatitis B and polio. Ask which ones are due today.') : age === 2 ? after('Had hepatitis B at 1 month? {S} can skip it today.') : ''))
      + corner(WHY[0], WHY[1], WHY[2])
      + sec('And during the shots?', comfort(age), held())
      + sniffle() + winter(age)
      + foot((age < 6 ? 'Flu and COVID shots start at 6 months. ' : '') + sure));
  };

  /* ---------- After her shots: is this normal? → how long will it last? → what helps? → can I give her something? → when do I call? ---------- */
  const bars = u3 => { const l = [['Sleepy or fussy', 2, '1–2 days'], !u3 && ['A mild fever', 2, '1–2 days'], ['A sore, red leg', 7, '3–7 days']].filter(Boolean);
    return `<div class="hviz hckbars">${l.map(([t, n, d]) => `<div><p><b>${t}</b><span>${d}</span></p><i>${Array.from({ length: 7 }, (_, k) => `<u class="${k < n ? k < (n === 7 ? 3 : 1) ? 'on' : 'may' : ''}"></u>`).join('')}</i></div>`).join('')}</div>`; };
  const afterShots = age => {
    const u3 = age <= 2, t = u3 ? '100.4°F' : feverTemp(age);
    return page('after',
      hero('After {p} shots', 'Extra snuggly tonight?', '{P} body is learning to fight something new. That’s tiring work.', photo('health/after-shots', 'A sleepy baby resting on a parent’s chest, with a small bandage on one thigh', [], '50% 35%') + bars(u3))
      + sec('What helps?', 'Mostly you. Eating a bit less for a day is common.', trio([['cloth', 'Cool cloth', 'On the sore spot'], ['arms', 'Extra cuddles', 'Skin to skin'], [nurse() ? 'drop' : 'bottle', 'More milk', 'Little and often']]))
      + (age === 12 ? headsup('Fever or spots next week?', 'The MMR and chickenpox shots can do that. It usually fades in a few days.', 'spots') : '')
      + corner('Can I give {o} medicine?', u3 ? 'Not without asking. Medicine could hide a fever.' : age < 6 ? 'If {s’s} miserable, acetaminophen can help. Ask for {p} dose at the visit.' : 'If {s’s} miserable, acetaminophen or ibuprofen can help. Ask for {p} dose.', 'med', [['Giving {o} medicine', H('medicine')]])
      + calls({ h: 'When to call', lead: 'Call {p} pediatrician for any of these.',
        plus: [['thermo', `A fever of ${t} (${C[t]}) or higher`, u3 ? 'Right away, day or night.' : 'Or any fever that lasts over 24 hours.'],
          ['sad', 'Crying for 3 hours straight', 'Without a break, and nothing helps.'],
          age <= 6 && ['tummy', 'Vomiting and bouts of hard crying', 'Rare after the rotavirus drops, but call now.'],
          ['eye', 'A sore spot that’s getting worse', 'More red, swollen or sore after 3 days.']].filter(Boolean),
        now: 'Trouble breathing, a swollen face or lips, {s’s} limp, or you can’t wake {o}.' }));
  };

  /* ---------- Questions and notes: what do I ask? → what about me? → what do we do next? Ticks, answers and notes work as before. ---------- */
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const e = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const questions = age => {
    const d = journeyData(), asked = d.checks['q' + age] || {}, said = (d.answers || {})['q' + age] || {}, own = d.questions[age] || [];
    const all = [...healthJourneyQuestions(age).map((q, i) => [i, q, false]), ...own.map((q, i) => ['m' + i, e(q), true])];
    const n = all.filter(([k]) => asked[k]).length, key = k => (typeof k === 'number' ? k : `'${k}'`);
    const item = ([k, q, mine]) => { const a = said[k] || '', open = window.__h2open === String(k);
      return `<details class="hq${asked[k] ? ' is-on' : ''}"${open ? ' open' : ''}><summary><button class="hq-tick" aria-label="${asked[k] ? 'Mark as not asked' : 'Mark as asked'}" onclick="h2Toggle(${age},${key(k)},event)">${CHECK}</button><span>${q}</span><b class="chev">›</b></summary>`
        + `<div class="h2-q-body${a ? '' : ' is-editing'}">${a ? `<div class="h2-said"><small>They said</small>${e(a)}<button type="button" class="h2-edit" onclick="this.closest('.h2-q-body').classList.add('is-editing')">Edit</button></div>` : ''}<form onsubmit="h2Answer(${age},${key(k)},event)"><textarea rows="2" maxlength="1000" placeholder="What did they say?" aria-label="What your pediatrician said">${e(a)}</textarea><div><button class="h2-save">${a ? 'Update' : 'Save'}</button>${mine ? `<button type="button" class="h2-remove" onclick="removeJourneyQuestion(${age},${String(k).slice(1)})">Remove question</button>` : ''}</div></form></div></details>`; };
    const notes = visitNotesFor(age); window.__h2open = null;
    const you = age === 0 ? ['And how’s your body doing?', 'Healing, sleep, how you feel: bring that up, too.'] : [1, 2, 4, 6].includes(age) ? ['There may be a form for you.', 'It asks how you’ve been feeling. Be honest. It’s how they know to help.'] : null;
    return page('questions',
      heroArt(`${label(age)} checkup`, 'You’ll remember it in the car.', 'Unless it’s in here. Tick each one off as you ask.', 'pen')
      + `<section class="card hqs"><h2>${F('What’s on your mind?')}</h2><p>${F('Visits go fast, so start with the big one.')}</p><div class="hqlist">${all.map(item).join('')}</div><details class="hq-add"><summary><i>+</i>Add your own</summary><form class="hub-q-add" onsubmit="submitJourneyQuestion(event,${age})"><input id="visitQuestion" maxlength="500" required placeholder="${F('Anything about {o}')}" aria-label="Add a question"><button>Add</button></form></details>${n ? `<p class="hqn">${n} of ${all.length} asked</p>` : ''}</section>`
      + (you ? gtk(you[0], you[1], 'heart', [['How are you doing?', H('you')]]) : '')
      + `<section class="card hqnotes" id="visit-notes"><h2>${F('Before you leave, what’s next?')}</h2><p>${F('A recheck, a referral, something to watch.')}</p><form onsubmit="submitVisitNotes(event,${age})"><textarea id="appointmentNotes" maxlength="6000" rows="3" placeholder="${F('Weigh {o} again on Friday')}" aria-label="Notes from the visit">${e(notes)}</textarea><button class="h2-save">${notes ? 'Update notes' : 'Save notes'}</button></form></section>`);
  };

  // Taking out a question you added: its tick and answer go with it, and later ones keep their own.
  window.removeJourneyQuestion = removeJourneyQuestion = function (age, index) {
    const d = journeyData(), k = 'q' + age;
    d.questions[age] = (d.questions[age] || []).filter((_, i) => i !== index);
    ['checks', 'answers'].forEach(part => { const old = (d[part] || {})[k]; if (!old) return;
      const next = {}; Object.keys(old).forEach(x => { const m = /^m(\d+)$/.exec(x), i = m ? +m[1] : -1; if (!m || i < index) next[x] = old[x]; else if (i > index) next['m' + (i - 1)] = old[x]; });
      d[part][k] = next; });
    saveJourneyData(d); render();
  };

  /* ---------- How are you doing?: is this just tired? → how long is too long? → who do I tell? → what helps today? → right now ---------- */
  const you = () => {
    const m = mo();
    return page('you',
      hero('Looking after you', 'And how are you, really?', 'Everyone asks about the baby. This one’s about you.', photo('health/you', 'A mom holding a warm mug by the window while her partner holds their baby', [], '50% 30%'))
      + sec('Is it tired, or something more?', 'Look at most of your days, not the worst one.', `<div class="hpair"><div class="ok"><b>Worn out</b><p>Weepy or snappy, with good moments, too.</p></div><div class="act"><b>Something more</b><p>Low or worried most days, or you can’t cope.</p></div></div>`, [['Talk to someone today', "document.getElementById('hck-talk').scrollIntoView({behavior:'smooth',block:'center'})"]])
      + (m < 2 ? sec('When should I tell someone?', 'If you’ve felt low for 2 weeks. Can’t cope right now? Tell someone today.', `<div class="fzones n2"><div class="z0"><i></i><b>First 2 weeks</b><small>Weepy is common</small></div><div class="z1"><i></i><b>After 2 weeks</b><small>Time to tell someone</small></div></div>` + after('Dads and partners can feel this way, too.'))
        : corner('Could it be postpartum depression?', 'It can start any time in the first year, for either parent. Low for over 2 weeks? Tell someone.', 'cal'))
      + sec('Who do I tell, and how?', '“I haven’t been feeling like myself” is enough.', rows([['steth', 'Your own doctor', 'It’s common, and it can be treated.'], ['chat', '{P} pediatrician', 'They ask parents about this all the time.'], ['heart', 'Someone you trust', 'They can make the call with you.']]))
      + sec('What might make today easier?', 'Small things count.', trio([['moon', 'One long sleep', 'Take shifts'], ['house', 'A yes to help', 'A meal, a nap'], m < 3 ? ['cal', 'Your checkup', 'Even if you feel fine'] : ['clock', 'A real break', 'Hand {o} over']]), [['Two ways to share the night', "openPage('chg:Sleep:d:yoursleep')"]])
      + `<section class="card hcalls" id="hck-talk"><h2>${F('Want to talk to someone today?')}</h2><p>${F('The National Maternal Mental Health Hotline is free, day or night.')}</p>${link(['Call 1-833-852-6262', 'tel:18338526262'])}${link(['Text them instead', 'sms:18338526262'])}<div class="hckurg"><b>${F('Thinking about hurting yourself or Maya?')}</b><p>${F('Call or text 988, or call 911, right now.')}</p>${link(['Call 988', 'tel:988'])}</div></section>`);
  };

  /* ---------- Routes ---------- */
  const safe = (fn, fallback) => { try { return fn(); } catch (x) { console.error('health-checkup-pages', x); return fallback(); } };
  const base = window.healthJourneyDetail;
  window.healthJourneyDetail = healthJourneyDetail = function (age, part) {
    const old = () => base(age, part);
    if (window.__hckOld || window.__hlOld || window.__hcOld || !WELL_VISITS.includes(age)) return old();
    if (part === 'weight') return safe(weight, old);
    if (part === 'growth') return safe(growth, old);
    if (part === 'blood') return safe(blood, old);
    if (part === 'vaccines') return safe(() => vaccines(age), old);
    if (part === 'after') return safe(() => afterShots([2, 4, 6, 12].includes(age) ? age : 2), old);
    if (part === 'questions' || part === 'notes') return safe(() => questions(age), old);
    if (part === 'expect') return safe(() => healthJourneyOverview(age), old);
    if (part === 'help') return safe(() => changesRoute('chg:Health:d:sick'), old);
    return old();
  };
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p, ...rest) {
    if (!window.__hckOld && !window.__hlOld && /^chg:Health:d:you(:|$)/.test(String(p))) return safe(you, () => baseRoute.call(this, p, ...rest));
    return baseRoute.call(this, p, ...rest);
  };
})();
