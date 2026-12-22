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
  const T = 'font-family="Inter,sans-serif"';

  A.ear = g(`<path fill="#fff" d="M30 40c-2-18 8-28 20-28s22 9 21 23c-1 12-12 14-14 24-1 8-6 13-13 13-6 0-10-4-11-9"/><path d="M40 38c0-9 4-14 10-14s10 4 10 10-7 8-9 14"/>`);
  A.steth = g(`<path d="M24 12v20a16 16 0 0 0 32 0V12M40 48v8a16 16 0 0 0 32 0V46"/><circle cx="72" cy="38" r="8" fill="#fff"/>`);
  A.ruler = g(`<rect x="10" y="30" width="76" height="24" rx="5" fill="#fff"/><path d="M22 30v10M34 30v14M46 30v10M58 30v14M70 30v10"/>`);
  A.tape = g(`<circle cx="48" cy="44" r="26" fill="#fff"/><path fill="#e3f0e6" d="M22 38q26 12 52 0v10q-26 12-52 0Z"/><path d="M34 45v5M48 47v6M62 45v5"/>`);
  A.paint = g(`<path fill="#fff" d="M18 16h52v18H18Z"/><path d="M70 24h8v16H46v10"/><path fill="#fff" d="M40 50h12v24H40Z"/>`);
  A.tap = g(`<path fill="#fff" d="M14 30h40c12 0 20 8 20 20v4H60v-4c0-4-2-6-6-6H14Z"/><path d="M34 30V18M24 18h20M67 62c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10Z"/>`);
  A.soil = g(`<path d="M48 48V28"/><path fill="#fff" d="M48 32c0-12 8-18 20-18 0 12-8 18-20 18ZM48 38c0-9-7-14-17-14 0 10 7 14 17 14Z"/><path fill="#fbebdf" d="M14 70c4-14 18-22 34-22s30 8 34 22Z"/>`);
  A.cloth = g(`<path fill="#fff" d="M18 22h46a10 10 0 0 1 10 10v36H28a10 10 0 0 1-10-10Z"/><path d="M18 58a10 10 0 0 1 10-10h46M30 34h30"/>`);
  A.snow = g(`<path d="M48 10v64M20 26l56 32M76 26 20 58M40 16l8 8 8-8M40 68l8-8 8 8M20 38l10-3-2-11M76 46l-10 3 2 11M76 38l-10-3 2-11M20 46l10 3-2 11"/>`);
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
    hero('First-week weight', '{S} packed a little extra water.', 'It comes off first, so the scale dips. Then milk brings {p} weight back up.', dipChart())
    + sec('So, how much is a normal dip?', 'Often up to 7–10% of {p} birth weight. {P} pediatrician does the math for you. Here’s an 8-pound baby:', `<div class="hckpair"><div><b>8 lb</b><small>At birth</small></div><i>→</i><div><b>7 lb 3 oz</b><small>At a 10% dip</small></div></div>`)
    + media('What turns it around? Milk.', milk() === 'nurse' ? 'feeding/hold-cradle' : 'health/cold-feed', 'A baby feeding', 'The climb starts by day 5.', 'After that, it’s close to an ounce a day. Until {s’s} back to birth weight, wake {o} to eat.', [['When can I stop waking {o}?', "openPage('chg:Feeding:mock:v3:wake')"]], '50% 40%')
    + sec('No scale at home? Check the diapers.', 'What goes in comes out, so they’re your best clue between weigh-ins.', `<div class="hckdays">${[[1, 'Day 1'], [3, 'Day 3'], [5, 'Day 5']].map(([n, d]) => `<div><b>${n}+</b><small>wet</small><span>${d}</span></div>`).join('')}</div>`, [['Is {s} getting enough milk?', "openPage('chg:Feeding:milk')"]])
    + gtk('Not back up yet?', 'Some babies take closer to 3 weeks. They may weigh {o} again in a few days and look at how feeds are going.', 'scale')
    + corner('Dress {o} for a quick change.', '{S’ll} be weighed with nothing on, so pick something that comes off fast. Hungry halfway through? It’s fine to feed {o} there.', 'shirt')
    + foot('Fewer wet diapers, or too sleepy to eat? Don’t wait for the checkup. Call today.'));

  /* ---------- 1 month · How to read her growth chart: is a low number bad? → what's a percentile? → what are they measuring? → what if it moves? → what do I ask? ---------- */
  const growthChart = () => {
    const c = (y0, y1, on) => `<path d="M20 ${y0}C90 ${y0 - (y0 - y1) * .62} 170 ${y0 - (y0 - y1) * .86} 282 ${y1}" fill="none" stroke="${on || '#cfe0d5'}" stroke-width="${on ? 3.6 : 2}" stroke-linecap="round"/>`;
    const at = (y0, y1, t) => { const p = [20, 90, 170, 282], q = [y0, y0 - (y0 - y1) * .62, y0 - (y0 - y1) * .86, y1], b = a => (1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * a[1] + 3 * (1 - t) * t * t * a[2] + t ** 3 * a[3]; return [b(p), b(q)]; };
    const dots = (y0, y1, col) => [0, .3, .55, .78, 1].map(t => at(y0, y1, t)).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#fff" stroke="${col}" stroke-width="2.8"/>`).join('');
    return `<div class="hviz"><svg class="hckart" viewBox="0 0 302 170" role="img" aria-label="Two babies on a growth chart. One follows a high line and one follows a low line. Both are growing well">
      ${c(118, 22)}${c(136, 58)}${c(154, 96)}${c(122, 34, INK)}${c(150, 88, '#c9784f')}${dots(122, 34, INK)}${dots(150, 88, '#c9784f')}
      <g ${T} font-size="14" font-weight="700"><text x="96" y="30" fill="${INK}">Big baby</text><text x="196" y="126" fill="#9a5331">Small baby</text></g>
      <text x="20" y="168" ${T} font-size="13" fill="#55605a">Birth</text><text x="284" y="168" text-anchor="end" ${T} font-size="13" fill="#55605a">12 months</text></svg><p class="hckcap">${F('Both are growing just the way they should.')}</p></div>`;
  };
  const hundred = () => `<div class="hck100" role="img" aria-label="100 dots. 40 are filled in, and the next one is your baby">${Array.from({ length: 100 }, (_, i) => `<i class="${i < 40 ? 'on' : i === 40 ? 'me' : ''}"></i>`).join('')}</div><div class="hckey"><span><i class="on"></i>Smaller</span><span><i class="me"></i>${F('Maya')}</span><span><i></i>Bigger</span></div>`;
  const growth = () => page('growth',
    hero('{P} growth chart', 'It’s not a grade.', 'High isn’t better than low. What matters is that {s} {keep|keeps} growing along {p} own line.', growthChart())
    + sec('What does “40th percentile” mean?', 'Picture 100 babies {p} age, lined up by size. {S’s} bigger than about 40 of them.', hundred())
    + sec('One baby, three lines.', 'They measure three things, and they don’t have to match. Long and slim is still growing well.', trio([['scale', 'Weight', 'Clothes off'], ['ruler', 'Length', 'Stretched out'], ['tape', 'Head', 'The widest part']]) + after('Why {p} head? It shows that {p} brain is growing.'))
    + corner('What if {p} line moves?', 'It often does in the first year. One dot can’t tell them much, so they look at several checkups together.', 'eye')
    + sec('Ask them to show you.', 'It only takes a minute, and it makes a lot more sense when someone points.', bubbles([['chat', 'Which line is {s} following?'], ['scale', 'Is {s} gaining well?'], ['cal', 'When will you check again?']]))
    + (typeof profile !== 'undefined' && profile.early ? gtk('Born early?', 'Ask if they’re using {p} adjusted age. It makes the chart a fairer match.', 'cal') : '')
    + foot('Worried about how {s’s} eating or growing? You don’t have to wait for the next checkup to ask.'));

  /* ---------- 12 months · First blood tests: will it hurt? → what are they looking for? → does she need the lead one? → what if it's off? ---------- */
  const blood = () => page('blood',
    hero('{P} first blood tests', 'One tiny poke, a few drops.', 'It’s usually a quick prick on {p} finger. {S} can stay right there on your lap.', photo('health/finger-prick', 'A baby on her dad’s lap looks at her finger while a nurse holds her hand', [], '50% 30%'), 'It’s a longer visit, so pack a snack for after.')
    + sec('What are they looking for?', 'Two things you can’t always see at home, even in a baby who seems perfectly well.', `<div class="hck2"><div><span class="qicon c0">${A.drop}</span><b>Low iron</b><small>${F('{S} {need|needs} iron for {p} growing brain, and babies can run low around now.')}</small></div><div><span class="qicon c1">${A.house}</span><b>Lead</b><small>${F('Even a little can affect how {s} {learn|learns}. It hides in dust, paint and water.')}</small></div></div>`)
    + sec('Will {s} need the lead test?', 'Some states test every baby. Others ask about your home first, so mention any of these.', trio([['paint', 'Old paint', 'Homes before 1978'], ['tap', 'Old pipes', 'Lead in the water'], ['soil', 'Bare soil', 'By a busy road']]))
    + corner('What if they call you back?', 'Try not to panic. Lead on {p} skin can throw off a finger prick, so a high result is usually checked again with blood from {p} arm.', 'phone')
    + media('And if {p} iron is low?', 'feeding/ing-beans', 'A bowl of beans', 'It often starts with food.', 'Meat, beans and iron-fortified cereal help. {P} pediatrician may suggest iron drops, too.', [['Foods with plenty of iron', "openPage('chg:Feeding:mock:z_iron')"]])
    + foot('Before you leave, ask when you’ll hear, and whether they call with good news, too.'));

  /* ---------- Vaccines: how many pokes? → what's each one for? → why again / why now? → what about winter? → how do I help? ---------- */
  // What each one protects, shown on the baby. Doses follow the AAP 2026 schedule (js/health-visit-pages.js VAX).
  const SPOT = { brain: [50, 4.5], lungs: [51, 30], liver: [45, 39], tummy: [53, 46], muscles: [40, 63] };
  const JOBS = {
    2: [['brain', '{P} brain', 'Hib', 'From one kind of meningitis'], ['lungs', '{P} throat and lungs', 'DTaP, pneumococcal', 'From whooping cough, diphtheria and pneumonia'], ['liver', '{P} liver', 'Hepatitis B', 'From a serious infection. No need if {s} had it at 1 month'], ['tummy', '{P} tummy', 'Rotavirus, by mouth', 'From severe vomiting and diarrhea'], ['muscles', '{P} muscles', 'Polio, DTaP', 'From polio and tetanus']],
    4: [['brain', '{P} brain', 'Hib', 'From one kind of meningitis'], ['lungs', '{P} throat and lungs', 'DTaP, pneumococcal', 'From whooping cough, diphtheria and pneumonia'], ['tummy', '{P} tummy', 'Rotavirus, by mouth', 'From severe vomiting and diarrhea'], ['muscles', '{P} muscles', 'Polio, DTaP', 'From polio and tetanus']],
    6: [['brain', '{P} brain', 'Hib', 'From one kind of meningitis. With some brands, two doses is all'], ['lungs', '{P} throat and lungs', 'DTaP, pneumococcal', 'From whooping cough, diphtheria and pneumonia'], ['liver', '{P} liver', 'Hepatitis B', 'From a serious infection. This one can wait, up to 18 months'], ['tummy', '{P} tummy', 'Rotavirus, by mouth', 'From severe diarrhea. With some brands, two doses is all'], ['muscles', '{P} muscles', 'Polio, DTaP', 'From polio and tetanus. Polio can wait, up to 18 months']]
  };
  const bodyMap = age => `<figure class="hckbody"><img src="assets/health/body-map.jpg?v=1" alt="A baby lying on their back, with a number on each part of the body a vaccine protects">${JOBS[age].map(([k], i) => `<i style="left:${SPOT[k][0]}%;top:${SPOT[k][1]}%">${i + 1}</i>`).join('')}</figure><div class="hckjobs"><p>${F('What they protect, and what from:')}</p><ol>${JOBS[age].map(([, b, v, d], i) => `<li><i>${i + 1}</i><div><b>${F(b)}</b><em>${v}</em><small>${F(d)}</small></div></li>`).join('')}</ol></div>`;
  const RSV = age => ['lungs', 'RSV', age < 8 ? 'One shot for {p} first winter. {S’s} covered if {s} had it already, or if you had the RSV vaccine at least 2 weeks before birth.' : 'Only for some babies at higher risk. Ask if that’s {o}.'];
  const winter = age => age < 6
    ? corner('What about RSV season?', 'It’s a common virus that can hit little lungs hard. One shot covers {p} first season, usually October to March. {S} may be covered already, from a shot at birth or a vaccine in pregnancy.', 'lungs')
    : sec('And for cold and flu season?', '{S’s} old enough for these now.', rows([['snow', 'Flu', 'Every fall. The first time, it’s two doses, at least 4 weeks apart.'], ['virus', 'COVID', 'For every baby from 6 months. Ask how many doses {s} {need|needs}.'], RSV(age)]));
  const nurse = () => milk() === 'nurse' || milk() === 'both';
  const comfort = age => nurse() ? 'Nurse {o} during or right after. It soothes.' : 'Have a bottle ready for right after. Sucking soothes.';
  const lap = age => sec('What can I do during the shots?', 'Be the comfy spot. Hold {o} close, look at {o} and keep talking.', photo('health/shots', 'A mom holding her baby close on her lap while a nurse gets ready', [['On your lap', 39, 56, 'l'], ['Thighs free', 46, 80, 'l']], '50% 45%') + after(comfort(age)), [['After {p} shots: when to call', D(age, 'after')]]);
  const sniffle = () => gtk('Woke up with a sniffle?', 'Go anyway. A mild cold usually isn’t a reason to put off shots.', 'face');
  const sure = 'Bring {p} vaccine record. {P} pediatrician will confirm what’s due.';
  const form = p => gtk('They may ask about you, too.', p, 'heart', [['How are you doing?', H('you')]]);
  const vaccines = age => {
    const e = `${label(age)} vaccines`;
    if (age === 0) return page('vaccines',
      heroArt('Vaccines and screenings', 'Probably no shots today.', '{P} first one usually happens in the hospital.', 'syringe')
      + sec('What did they test in the hospital?', 'You may have been a little busy. You’ll go over the results together.', trio([['ear', 'Hearing', 'A soft sound test'], ['heart', 'Heart', 'A light on {p} foot'], ['foot', 'Blood', 'A tiny heel prick']]) + after('The heel prick looks for rare conditions that are easier to treat early. Not back yet? Ask when you’ll hear.'))
      + gtk('Missed that first shot?', 'It’s not too late. {S} can have {p} hepatitis B shot at this visit. It protects {p} liver.', 'cal')
      + winter(age) + foot('The first big round of shots comes at 2 months.'));
    if (age === 1) return page('vaccines',
      heroArt('Vaccines and screenings', 'Maybe one. Maybe none.', 'It’s about when {s} {get|gets} {p} next hepatitis B shot.', 'syringe')
      + corner('Now, or at 2 months?', 'Either is fine. Waiting means it’s one more shot on a day with several, so ask which they have planned.', 'cal')
      + form('There’s often a short form about how you’ve been feeling. Be honest, even about the messy bits. It’s how they know to help.')
      + winter(age) + foot(sure));
    if (age === 9) return page('vaccines',
      heroArt('Vaccines and screenings', 'Time to catch up, if you need to.', 'Up to date? There may be nothing due today.', 'syringe')
      + sec('What could still be left?', 'These last doses can happen any time from 6 to 18 months.', `<div class="hck2"><div><span class="qicon c0">${A.drop}</span><b>Hepatitis B</b><small>${F('{P} third dose. It protects {p} liver.')}</small></div><div><span class="qicon c1">${A.arms}</span><b>Polio</b><small>${F('{P} third dose. It protects {p} muscles.')}</small></div></div>`)
      + winter(age)
      + corner('And that questionnaire?', 'It’s about how {s} {talk|talks}, {move|moves} and {play|plays}. It isn’t a test {s} can fail. It helps them spot anything worth a closer look.', 'pen', [['What babies do by 9 months', "openPage('chg:Development:d:all:9')"]])
      + foot(sure));
    if (age === 12) return page('vaccines',
      hero(e, 'Some brand new ones.', 'Three are firsts and two are boosters. Some offices save a few for 15 months.', photo('health/shots', 'A mom holding her baby close on her lap while a nurse gets ready', [['On your lap', 39, 56, 'l'], ['Thighs free', 46, 80, 'l']], '50% 45%'), comfort(age))
      + sec('So, what’s new?', 'They’re first doses, so {s’ll} need another of each later on.', trio([['spots', 'MMR', 'Measles, mumps, rubella'], ['face2', 'Chickenpox', 'And its itchy spots'], ['drop', 'Hepatitis A', 'A liver infection']]) + after('Why not sooner? Protection left over from pregnancy can get in the way of MMR and chickenpox.'))
      + sec('And the boosters?', 'You’ve seen these before. One more dose helps the protection last.', `<div class="hck2"><div><span class="qicon c0">${A.head}</span><b>Hib</b><small>One kind of meningitis</small></div><div><span class="qicon c2">${A.ear}</span><b>Pneumococcal</b><small>Pneumonia and ear infections</small></div></div>`, [['After {p} shots: when to call', D(12, 'after')]])
      + winter(age) + sniffle() + foot(sure));
    const HEAD = { 2: ['Each one has a job.', 'Some come combined and one is drops by mouth, so it’s often just 2 to 4 shots.'], 4: ['Same jobs, second dose.', 'Mostly a repeat of 2 months. It’s often just 2 or 3 shots, plus the drops.'], 6: ['Third time around.', 'You know this list by now. A few of them depend on the brand your office uses.'] }[age];
    const WHY = { 2: ['Why so many, so soon?', 'Because these illnesses hit the youngest babies hardest. Starting now protects {o} when {s} {need|needs} it most.', 'clock'], 4: ['Why the same ones again?', 'The first dose gets {p} protection started. Each one after that makes it stronger and helps it last.', 'clock'], 6: ['Why a third dose?', 'Each dose builds on the last. This one takes {p} protection up another step before {s’s} out crawling and tasting everything.', 'clock'] }[age];
    return page('vaccines',
      hero(e, HEAD[0], HEAD[1], bodyMap(age))
      + corner(WHY[0], WHY[1], WHY[2])
      + lap(age) + sniffle() + winter(age)
      + foot((age < 6 ? 'Flu and COVID shots start at 6 months. ' : '') + sure));
  };

  /* ---------- After her shots: is this normal? → how long will it last? → what helps? → can I give her something? → when do I call? ---------- */
  const bars = u3 => { const l = [['Sleepy or fussy', 2, '1–2 days'], !u3 && ['A mild fever', 2, '1–2 days'], ['A sore, red leg', 7, '3–7 days']].filter(Boolean);
    return `<div class="hviz hckbars">${l.map(([t, n, d]) => `<div><p><b>${t}</b><span>${d}</span></p><i>${Array.from({ length: 7 }, (_, k) => `<u class="${k < n ? k < (n === 7 ? 3 : 1) ? 'on' : 'may' : ''}"></u>`).join('')}</i></div>`).join('')}</div>`; };
  const afterShots = age => {
    const u3 = age <= 2, t = u3 ? '100.4°F' : feverTemp(age);
    return page('after',
      hero('After {p} shots', 'Extra snuggly tonight?', '{P} body is busy learning to fight something new. That’s tiring work.', photo('health/after-shots', 'A sleepy baby resting on a parent’s chest, with a small bandage on one thigh', [], '50% 35%') + bars(u3))
      + sec('What helps?', 'Mostly you. Eating a little less for a day is common, too.', trio([['cloth', 'Cool cloth', 'On the sore spot'], ['arms', 'Extra cuddles', 'Skin to skin'], [nurse() ? 'drop' : 'bottle', 'More milk', 'Little and often']]))
      + (age === 12 ? headsup('A rash, a week later?', 'MMR and chickenpox can bring a mild fever or a few spots 1 to 2 weeks on, sometimes later. The MMR rash can’t spread to anyone.', 'spots') : '')
      + corner('Can I give {o} something for it?', u3 ? 'Not without asking. A fever this young needs a call first, and medicine could hide it.' : age < 6 ? 'If {s’s} miserable, acetaminophen can help. Ask for {p} dose before you leave the office.' : 'If {s’s} miserable, acetaminophen or ibuprofen can help. Ask for {p} dose before you leave.', 'med', [['Giving {o} medicine', H('medicine')]])
      + calls({ h: 'When to call', lead: 'Call {p} pediatrician for any of these.',
        plus: [['thermo', `A fever of ${t} (${C[t]}) or higher`, u3 ? 'Right away, day or night. At this age, every fever counts.' : 'Or any fever that lasts over 24 hours.'],
          ['sad', 'Crying for 3 hours straight', 'Without a break, and nothing helps.'],
          age <= 6 && ['tummy', 'Vomiting and bouts of hard crying', 'It’s rare after the rotavirus drops, but call right away.'],
          ['eye', 'A sore spot that’s getting worse', 'More red, swollen or painful after 3 days.']].filter(Boolean),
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
    const you = age === 0 ? ['And how’s your body doing?', 'Healing, sleep, how you’re feeling: you can bring that up here, too.'] : [1, 2, 4, 6].includes(age) ? ['There may be a form for you.', 'It asks how you’ve been feeling. Be honest, even about the messy bits. It’s how they know to help.'] : null;
    return page('questions',
      heroArt(`${label(age)} checkup`, 'You’ll remember it in the car.', 'Unless it’s in here. Tick each one off as you ask.', 'pen')
      + `<section class="card hqs"><h2>${F('What’s on your mind?')}</h2><p>${F('Visits go fast, so start with the one that matters most to you.')}</p><div class="hqlist">${all.map(item).join('')}</div><details class="hq-add"><summary><i>+</i>Add your own</summary><form class="hub-q-add" onsubmit="submitJourneyQuestion(event,${age})"><input id="visitQuestion" maxlength="500" required placeholder="${F('Anything about {o}')}" aria-label="Add a question"><button>Add</button></form></details>${n ? `<p class="hqn">${n} of ${all.length} asked</p>` : ''}</section>`
      + (you ? gtk(you[0], you[1], 'heart', [['How are you doing?', H('you')]]) : '')
      + `<section class="card hqnotes" id="visit-notes"><h2>${F('Before you leave, what’s next?')}</h2><p>${F('A recheck, a referral, something to watch. Write it down while it’s fresh.')}</p><form onsubmit="submitVisitNotes(event,${age})"><textarea id="appointmentNotes" maxlength="6000" rows="3" placeholder="${F('Weigh {o} again on Friday')}" aria-label="Notes from the visit">${e(notes)}</textarea><button class="h2-save">${notes ? 'Update notes' : 'Save notes'}</button></form></section>`);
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
      hero('Looking after you', 'And how are you, really?', 'Everyone asks about the baby. This page is about you.', photo('health/you', 'A mom holding a warm mug by the window while her partner holds their baby', [], '50% 30%'))
      + sec('Is it tired, or something more?', 'It’s hard to tell from the inside, so look at most of your days, not the worst one.', `<div class="hpair"><div class="ok"><b>Worn out</b><p>Weepy, snappy or overwhelmed, but there are good moments, too.</p></div><div class="act"><b>Something more</b><p>Low or worried most days. Nothing feels good, or you feel you can’t cope.</p></div></div>`, [['Talk to someone today', "document.getElementById('hck-talk').scrollIntoView({behavior:'smooth',block:'center'})"]])
      + (m < 2 ? sec('How long is too long?', 'Feelings can be all over the place at first. Two weeks is the point to tell someone.', `<div class="fzones n2"><div class="z0"><i></i><b>First 2 weeks</b><small>Weepy is common</small></div><div class="z1"><i></i><b>After 2 weeks</b><small>Time to tell someone</small></div></div>` + after('It happens to dads and partners, too.'))
        : corner('Isn’t it late for that?', 'No. It can start any time in the first year, and it happens to dads and partners, too. If it’s lasted more than 2 weeks, tell someone.', 'cal'))
      + sec('Who do I tell, and how?', 'Just say, “I haven’t been feeling like myself.” They’ll take it from there.', rows([['steth', 'Your own doctor', 'It’s common, and it can be treated.'], ['chat', '{P} pediatrician', 'They ask parents about this all the time.'], ['heart', 'Someone you trust', 'They can make the call with you.']]))
      + sec('What might make today easier?', 'Small things count. Pick one.', trio([['moon', 'One long sleep', 'Take shifts'], ['house', 'A yes to help', 'A meal, a load of laundry'], m < 3 ? ['cal', 'Your checkup', 'Even if you feel fine'] : ['clock', 'A real break', 'Hand {o} over']]), [['Two ways to share the night', "openPage('chg:Sleep:d:yoursleep')"]])
      + `<section class="card hcalls" id="hck-talk"><h2>${F('Want to talk to someone today?')}</h2><p>${F('The National Maternal Mental Health Hotline is free, day or night. You don’t need to be in crisis.')}</p>${link(['Call 1-833-852-6262', 'tel:18338526262'])}${link(['Text them instead', 'sms:18338526262'])}<div class="hckurg"><b>${F('Thinking about hurting yourself or Maya?')}</b><p>${F('You deserve help right now. Call or text 988, or call 911.')}</p>${link(['Call 988', 'tel:988'])}</div></section>`);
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
