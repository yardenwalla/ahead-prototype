/* Dec 1 (Yarden's "Inside his sleep" direction): pictures that teach how a baby's sleep works, not more rules.
   On the Sleep main page, "Inside {p} sleep" is four illustrated tiles. They open pages Sleep already has (upgraded with
   the picture) or the two new ones here: Why {s} gets sleepy (sleep pressure) and Sleep cycles. Built for Three naps first.
   Sources: AAP / HealthyChildren.org ("Getting your baby to sleep", "Sleep cycles": babies' cycles are shorter than
   adults', under an hour, with brief stirring between them; put down drowsy but awake so they can resettle). Drawn in
   Sleep's blues with a warm sun, in the app's own flat style. Pictures of how sleep works, never a timer. */
(function () {
  const H = () => window.__hub, F = s => H().F(s);
  const C = { ink: '#46638c', ink2: '#5677a6', pale: '#edf2fe', sky: '#d9e5fc', mid: '#a9bde6', night: '#6f86bd', deep: '#566fa8', sun: '#f4c76a', warm: '#fdf0d8', star: '#fff' };
  const sun = (x, y, r = 9) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${C.sun}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `<path d="M${(x + c * (r + 3)).toFixed(1)} ${(y + s * (r + 3)).toFixed(1)}L${(x + c * (r + 7)).toFixed(1)} ${(y + s * (r + 7)).toFixed(1)}" stroke="${C.sun}" stroke-width="2" stroke-linecap="round"/>`; }).join('')}</g>`;
  const moon = (x, y, r = 9) => `<path d="M${x + r * 0.35} ${y - r}a${r} ${r} 0 1 0 ${r * 0.65} ${r * 1.55}a${r * 0.8} ${r * 0.8} 0 0 1 -${r * 0.65} -${r * 1.55}z" fill="#fbe7a8"/>`;
  const stars = pts => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r || 1.2}" fill="${C.star}" opacity=".9"/>`).join('');
  const defs = id => `<defs><linearGradient id="${id}-sky" x1="0" x2="1"><stop offset="0" stop-color="${C.warm}"/><stop offset=".45" stop-color="${C.sky}"/><stop offset="1" stop-color="${C.night}"/></linearGradient>`
    + `<linearGradient id="${id}-hill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${C.mid}"/><stop offset="1" stop-color="${C.pale}"/></linearGradient>`
    + `<linearGradient id="${id}-nite" x1="0" x2="1"><stop offset="0" stop-color="${C.deep}"/><stop offset=".6" stop-color="${C.night}"/><stop offset="1" stop-color="${C.sky}"/></linearGradient></defs>`;
  const bed = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${C.ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M0 0v12M0 9h18v3M18 9V5H7v4"/><circle cx="4" cy="6" r="1.6"/></g>`;
  const stir = (x, y, c = C.ink) => `<g stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M${x} ${y - 9}v-5M${x - 7} ${y - 6}l-3 -4M${x + 7} ${y - 6}l3 -4"/></g>`;
  const rise = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/><g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M${x - r * .5} ${y + r * .2}h${r}M${x - r * .32} ${y + r * .2}a${r * .32} ${r * .32} 0 0 1 ${r * .64} 0"/><path d="M${x} ${y - r * .45}v-${r * .14}M${x - r * .38} ${y - r * .22}l-${r * .1} -${r * .1}M${x + r * .38} ${y - r * .22}l${r * .1} -${r * .1}"/></g>`;

  // ---- Small pictures for the four tiles (viewBox 160 x 84)
  const TILE = {
    grow: () => `<svg viewBox="0 0 160 84" aria-hidden="true">${defs('tg')}<path d="M0 60C24 40 44 52 66 42S108 18 132 26 160 34 160 34V84H0Z" fill="url(#tg-sky)" opacity=".85"/>${sun(28, 26, 8)}${moon(130, 20, 8)}${stars([[112, 14], [146, 34], [120, 36, 1]])}`
      + `<rect x="8" y="58" width="144" height="16" rx="8" fill="#fff" stroke="${C.sky}" stroke-width="2"/><rect x="12" y="62" width="136" height="8" rx="4" fill="${C.pale}"/>${[[34, 16], [60, 7], [92, 18], [122, 26]].map(([x, w], i) => `<rect x="${x}" y="61" width="${w}" height="10" rx="3" fill="${i === 3 ? C.deep : C.night}"/>`).join('')}</svg>`,
    sleepy: () => `<svg viewBox="0 0 160 84" aria-hidden="true">${defs('ts')}<rect width="160" height="84" fill="${C.warm}" opacity=".45"/>${sun(26, 26, 8)}<path d="M0 84V72C30 66 52 46 82 24C92 18 100 22 104 30L116 52C126 64 140 50 160 44V84Z" fill="url(#ts-hill)"/><path d="M0 72C30 66 52 46 82 24C92 18 100 22 104 30L116 52C126 64 140 50 160 44" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/><rect x="104" y="30" width="16" height="54" fill="#fff" opacity=".35"/>${bed(103, 64, .9)}</svg>`,
    cycles: () => `<svg viewBox="0 0 160 84" aria-hidden="true">${defs('tc')}<path d="M0 52C20 30 40 30 60 46S100 64 120 46 150 34 160 40V84H0Z" fill="url(#tc-nite)"/><path d="M0 70C30 60 60 66 90 60S140 56 160 62V84H0Z" fill="${C.sky}" opacity=".7"/>${moon(36, 44, 9)}${stars([[16, 40], [58, 36], [72, 50, 1]])}${rise(112, 52, 15, C.ink)}${stir(112, 34)}</svg>`,
    short: () => `<svg viewBox="0 0 160 84" aria-hidden="true"><rect x="6" y="36" width="62" height="14" rx="7" fill="${C.pale}"/><rect x="20" y="36" width="30" height="14" rx="5" fill="${C.night}"/><path d="M76 43h12m-4 -4 4 4 -4 4" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="94" y="36" width="62" height="14" rx="7" fill="${C.pale}"/><rect x="104" y="36" width="13" height="14" rx="5" fill="${C.night}"/><rect x="128" y="36" width="16" height="14" rx="5" fill="${C.deep}"/>${stir(110, 34)}</svg>`
  };
  const TILES = [['grow', 'Sleep as {s} grows', 'chg:Sleep:d:stretch'], ['sleepy', 'Why {s} gets sleepy', 'chg:Sleep:d:pressure'], ['cycles', 'Sleep cycles', 'chg:Sleep:d:cycles'], ['short', 'When a nap is short', 'chg:Sleep:d:shortnap']];
  window.sleepInsideHtml = (go) => `<section class="sli"><h2 class="hub-h2">${F('Inside {p} sleep')}</h2><div class="sli-grid">${TILES.map(([k, t, r]) => `<button class="sli-tile" onclick="${go(r)}"><b>${F(t)} <span aria-hidden="true">›</span></b><span class="sli-pic">${TILE[k]()}</span></button>`).join('')}</div></section>`;

  // ---- Page pictures
  // Sleep pressure: a hill that builds through awake time and eases during the nap; a dot travels it slowly.
  const pressureArt = () => { const P = 'M10 168C60 160 100 130 150 70C170 48 186 52 194 70L220 128C240 150 270 128 330 104';
    return `<figure class="sli-fig"><svg viewBox="0 0 340 190" role="img" aria-label="${F('Sleep pressure rises the longer the baby is awake, then eases during a nap and starts building again.')}">${defs('pp')}<rect width="340" height="190" rx="20" fill="${C.warm}" opacity=".5"/>${sun(40, 40, 12)}`
      + `<path d="${P}V190H10Z" fill="url(#pp-hill)"/><rect x="194" y="40" width="30" height="150" fill="#fff" opacity=".32"/>${bed(200, 150, 1.1)}<path d="${P}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 6"/>`
      + `<circle r="7" fill="${C.ink}" stroke="#fff" stroke-width="3"><animateMotion dur="7s" repeatCount="indefinite" path="${P}" keyPoints="0;1" keyTimes="0;1" calcMode="linear"/></circle>`
      + `<g font-family="inherit" font-size="13" font-weight="700" fill="${C.ink}"><rect x="52" y="38" width="118" height="46" rx="14" fill="#fff"/><text x="111" y="57" text-anchor="middle">${F('Sleep pressure')}</text><text x="111" y="75" text-anchor="middle">${F('builds')}</text>`
      + `<rect x="246" y="58" width="76" height="44" rx="14" fill="#fff"/><text x="284" y="76" text-anchor="middle">${F('A nap')}</text><text x="284" y="93" text-anchor="middle">${F('eases it')}</text></g></svg>`
      + `<figcaption class="sli-cap3"><span style="left:4%">${F('Awake')}</span><span style="left:60%;transform:translateX(-50%)">${F('Nap')}</span><span style="right:3%">${F('Awake again')}</span></figcaption></figure>`; };
  // Sleep cycles: a night of rolling cycles. Deep sleep in the dips, light sleep at the tops, where a baby may stir.
  const cyclesArt = () => { const W = 'M10 70C30 70 40 140 70 140S100 70 120 70 150 140 180 140 210 70 230 70 260 140 290 140 320 70 330 70';
    return `<svg viewBox="0 0 340 190" role="img" aria-label="${F('A night of sleep cycles: deep sleep in the dips, light sleep at the tops, where babies often stir.')}">${defs('cy')}<rect width="340" height="190" rx="20" fill="url(#cy-nite)"/>${moon(300, 34, 12)}${stars([[40, 30], [90, 22], [150, 34], [200, 18], [250, 30], [270, 52, 1]])}`
      + `<g font-family="inherit" font-size="11.5" font-weight="700" fill="#fff" opacity=".85"><text x="14" y="62">${F('Light sleep')}</text><text x="14" y="172">${F('Deep sleep')}</text></g>`
      + `<path d="${W}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>`
      + [120, 230].map(x => `<g class="sli-stir">${rise(x, 70, 12, C.sun)}</g>`).join('')
      + [70, 180, 290].map(x => `<g class="sli-deep"><circle cx="${x}" cy="140" r="12" fill="#fff" opacity=".95"/>${moon(x - 1, 140, 6).replace('#fbe7a8', C.deep)}</g>`).join('')
      + `<g class="sli-wake">${sun(320, 70, 8)}</g>`
      + `<circle r="7" fill="#fff" stroke="${C.ink}" stroke-width="3"><animateMotion dur="12s" repeatCount="indefinite" path="${W}"/></circle></svg>`; };

  const CY = {
    asleep: ['moon', 'Asleep', 'Deep, quiet sleep. {S’s} hard to wake, and {p} breathing is slow and even.'],
    stir: ['sunrise', 'Stirring', 'The light part at the end of each cycle. {S} may squirm, sigh or whimper, then drift back off.'],
    awake: ['sun', 'Awake', 'Sometimes {s} {wake|wakes} all the way, for a feed or a little help to settle again.'] };
  const cyBox = k => `<div class="sli-cy-cap" role="status"><b>${F(CY[k][1])}</b><p>${F(CY[k][2])}</p></div>`;
  window.sliCycle = (btn, k) => { const root = btn.closest('.sli-cy'); if (!root) return;
    root.querySelectorAll('.sli-seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    root.dataset.k = k; root.querySelector('.sli-cy-cap').outerHTML = cyBox(k); };

  const pal = { pale: '#edf2fe', ink: '#46638c' };
  const head = (art, ctx, title, lead) => `<div class="hub-detail-head dev-area-head ss-head sv2-head" style="--area:${pal.pale};--area-ink:${pal.ink}"><span class="dev-area-head-art sf-head-art" aria-hidden="true">${H().art(art, 'Sleep')}</span><p class="hub-context">${F(ctx)}</p><h1>${F(title)}</h1><p class="hub-lead">${F(lead)}</p></div>`;
  const shell = inner => `<div class="quiet-category hub-page hub-detail sli-page" data-overview="Sleep" data-ss="1" style="${yearTheme('Sleep')};--ss-bg:${pal.pale};--ss-ink:${pal.ink}">${detailPageTop('Sleep')}${inner}</div>`;
  const note = t => `<div class="sv2-note"><i>${H().art('info', 'Sleep')}</i><p>${F(t)}</p></div>`;

  function pressurePage() {
    return shell(head('sun', 'Inside {p} sleep', 'Why {s} gets sleepy', 'The longer {s’s} awake, the more sleep pressure builds. A nap eases it, then it starts building again.')
      + pressureArt()
      + `<h2 class="hub-h2">${F('What it means for naps')}</h2>`
      + hubIconSteps([['sun', 'Too soon', 'Not tired enough, so {s} may fight it'], ['moon', 'Just right', 'Drifts off more easily'], ['alarmclock', 'Too late', 'Overtired, and harder to settle']], 'Sleep', F('Put down too soon and the baby may fight sleep; just right drifts off; too late is overtired and harder to settle.'), false)
      + H().list('', [H().row({ icon: 'clock', cat: 'Sleep', title: 'That’s where wake windows come from', sub: 'See how they fit {p} example day', onclick: `openPage('chg:Sleep:d:day:2')` })])
      + note('A picture of how sleep works, not a timer. Watch {o} too: yawns and looking away mean {s’s} ready.'));
  }
  function cyclesPage() {
    return shell(head('moon', 'Inside {p} sleep', 'Sleep cycles', 'Babies sleep in short cycles, under an hour each. Between them {s} {stir|stirs}: sometimes {s} {drift|drifts} back, sometimes {s} {need|needs} you.')
      + `<section class="sli-cy" data-k="stir"><figure class="sli-fig">${cyclesArt()}</figure><h2 class="hub-h2">${F('Explore the cycle')}</h2>`
      + `<div class="sli-seg" role="group" aria-label="${F('Parts of a sleep cycle')}">${Object.entries(CY).map(([k, [ic, l]]) => `<button data-k="${k}" aria-pressed="${k === 'stir'}" onclick="sliCycle(this,'${k}')">${H().art(ic, 'Sleep')}<span>${F(l)}</span></button>`).join('')}</div>${cyBox('stir')}</section>`
      + `<h2 class="hub-h2">${F('What helps')}</h2>`
      + hubIconSteps([['clock', 'Pause first', 'Give {o} a minute to resettle'], ['moon', 'Same as bedtime', 'Dark, quiet, nothing new'], ['crib', 'Down drowsy', 'So {s} can drift back alone']], 'Sleep', F('Pause a minute before going in, keep it dark and quiet like bedtime, and put the baby down drowsy so they can drift back alone.'), false)
      + H().list('', [H().row({ icon: 'earlier', cat: 'Sleep', title: 'Why a nap can end after 30–45 minutes', sub: 'One cycle, then {s} {stir|stirs}', onclick: `openPage('chg:Sleep:d:shortnap')` })])
      + note('A picture of how sleep works. Every baby’s night looks a little different.'));
  }

  // Newborn to now: sleep spread around the clock becomes naps plus one long night.
  const growArt = () => { const row = (y, label, segs, now) => `<text x="12" y="${y + 13}" font-size="12.5" font-weight="700" fill="${C.ink}">${F(label)}</text><rect x="96" y="${y}" width="232" height="18" rx="9" fill="${C.pale}"/>`
      + segs.map(([a, b], i) => `<rect x="${96 + a / 24 * 232}" y="${y + 3}" width="${Math.max(5, (b - a) / 24 * 232)}" height="12" rx="4" fill="${now && i === segs.length - 1 ? C.deep : C.night}"/>`).join('');
    return `<figure class="sli-fig sli-grow"><svg viewBox="0 0 340 128" role="img" aria-label="${F('As a newborn, sleep is spread in short pieces around the clock. Now it is a few naps and one long night.')}"><rect width="340" height="128" rx="20" fill="#fff"/>`
      + `<g font-size="11" font-weight="600" fill="#7f8aa6"><text x="96" y="22">7 am</text><text x="212" y="22" text-anchor="middle">7 pm</text><text x="328" y="22" text-anchor="end">7 am</text></g>`
      + row(36, 'Newborn', [[0.5, 2], [3.5, 5], [6.5, 8.5], [10, 11.5], [13, 15], [16.5, 18.5], [20, 22.5]]) + row(78, 'Now', [[2, 3.5], [6.5, 8], [10, 10.6], [12.2, 24]], true)
      + `</svg></figure>`; };
  window.sliGrowArt = growArt;

  /* ---- Dec 2: app-first Sleep (Three naps first). Opens on now, not on the overview.
     1. A "right now" card that changes with the clock: the next nap and bedtime during the day (from today's plan, which
        is remembered until midnight), or "Up at night?" after dark.
     2. "What's happening?": four situations, ordered by time of day. Each opens one page.
     3. "Awake already?": how he seems right now decides what to do; then today's plan, right on the page; then one line
        on why, with the sleep-cycles picture behind it. AAP / HealthyChildren.org. */
  const hNow = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  const isNight = () => { const h = hNow(); return h >= 19.5 || h < 5.5; };
    const HAP = { soon: ['sunrise', 'Woke too soon', 'chg:Sleep:d:awake'], fall: ['crib', 'Won’t fall asleep', 'chg:Sleep:d:naphelp:fight'], skip: ['sun', 'Skipped a nap', 'chg:Sleep:d:naphelp:skip'], night: ['moon', 'Waking at night', 'chg:Sleep:d:wakes'] };
  const HTINT = ['#e6f5ec', '#e7effc', '#fff3dc', '#fdeee6'];
  window.sliHappening = () => { const order = isNight() ? ['night', 'fall', 'soon', 'skip'] : ['soon', 'fall', 'skip', 'night'];
    return `<section class="sli-hap"><h2 class="hub-h2">${F('What’s happening?')}</h2><div class="sli-hap-grid">${order.map((k, i) => { const [ic, t, r] = HAP[k]; return `<button class="sli-hap-tile" onclick="openPage('${r}')"><span class="sli-hap-ic" style="background:${HTINT[i]}" aria-hidden="true">${H().art(ic, 'Sleep')}</span><b>${F(t)}</b><span class="hub-chev" aria-hidden="true">›</span></button>`; }).join('')}</div><button class="sli-more" onclick="openPage('chg:Sleep:d:rough')">${F('Other sleep challenges')} <span aria-hidden="true">›</span></button></section>`; };


  const STATES = [['sleep/sleepy', 'Calm and drowsy', 'Give {o} a few minutes. {S} may drift back off.'], ['sleep/overtired', 'Crying or upset', 'Go to {o}. Check the diaper, a feed or comfort, and help {o} settle.'], ['sleep/alert', 'Alert and happy', 'It’s okay to end the nap. {S’s} likely done for now.']];
  /* ---- Dec 2, round 3 (Yarden's second mockup, in Ahead's look) ---- */
  const openPlan = () => `openPage('chg:Sleep:d:day:2');setTimeout(function(){var b=document.querySelector('#main .dz-seg [data-t=plan]');if(b)b.click()},60)`;
  const skyArt = night => `<svg class="sli-tsky" viewBox="0 0 150 120" aria-hidden="true">${defs('tk')}<path d="M0 120V84C26 70 48 80 74 68S120 44 150 50V120Z" fill="${night ? C.night : C.mid}" opacity=".75"/><path d="M0 120V100C40 90 80 100 150 86V120Z" fill="${night ? C.deep : C.sky}"/>`
    + (night ? `${moon(96, 40, 18)}${stars([[60, 26], [128, 22], [118, 60, 1], [70, 52, 1]])}` : `${sun(92, 42, 17)}<path d="M74 76a12 12 0 0 1 10-18 15 15 0 0 1 28 2 11 11 0 0 1 4 18Z" fill="#fff" opacity=".9"/>`) + `</svg>`;
  // 1. Top card: today, in a sentence (bedtime tonight), and Plan today. After dark: tonight.
  window.sliToday = v => { const D = dzDay[v], { one, rng } = dzFmt, P = dzPlanState(v), night = isNight();
    const at = P && P.edited ? dzPlanAt(v) : null, bed = at ? at[at.length - 1] : ['Bedtime', D.bed - 0.25, D.bed + 0.25];
    const nx = at && at.find(x => x[0] !== 'Bedtime');
    const lead = night ? 'Stirring between sleep cycles is normal. Most of the time {s} settles again in a few minutes.'
      : at ? (nx ? `From what you told us: next nap around ${one(nx[1])}, bedtime around ${rng(bed[1], bed[2])}.` : `From what you told us: bedtime around ${rng(bed[1], bed[2])} tonight.`)
      : `Bedtime around ${rng(bed[1], bed[2])} tonight. Naps can shift, and that’s okay.`;
    return `<section class="sli-today${night ? ' is-night' : ''}"><div class="sli-today-copy"><p class="hub-eyebrow">${F('Right now')}</p><h1>${F(night ? 'What to expect tonight' : 'What to expect today')}</h1><p class="sli-today-lead">${F(lead)}</p>`
      + `<button class="sli-today-btn" onclick="${night ? `openPage('chg:Sleep:d:wakes')` : openPlan()}">${F(night ? 'Up at night?' : 'Plan today')} <span aria-hidden="true">›</span></button></div>${skyArt(night)}</section>`; };
  // 3. The overview, compact: the stage photo, one line, opens the example day.
  window.sliDayCard = img => `<button class="sli-daycard" onclick="openPage('chg:Sleep:d:day:2')"><span class="sli-daycard-copy"><b>${F('{P} day in three naps')}</b><small>${F('A typical rhythm at this age')}</small></span><span class="hub-chev" aria-hidden="true">›</span>${img ? `<span class="sli-daycard-pic"><img src="${img}" alt=""></span>` : ''}</button>`;

  // The short-nap page: pick how he seems, see one answer, see what it means for today.
  const SEEM = {
    calm: ['sleep/sleepy', 'Still drowsy or calm', 'Give {o} a few minutes.', 'If {s’s} calm or drowsy, {s} may still resettle and keep sleeping.', 'If {s} drifts back off, keep the day as planned. If not, the next nap may come a bit sooner.'],
    upset: ['sleep/overtired', 'Upset or crying', 'Go to {o} and help {o} settle.', 'Check the diaper, a feed or comfort. Then try a few more minutes of quiet rest, or end the nap.', 'Short and fussy often means the next nap comes sooner.'],
    happy: ['sleep/alert', 'Alert and happy', 'It’s okay to end the nap.', '{S’s} likely done for now. Get {o} up and enjoy the awake time.', 'The next nap may come sooner than usual.'] };
  const impact = k => { const D = dzDay[2], { one, rng } = dzFmt, P = dzPlanState(2);
    const st = Object.assign({}, P); let ev = 1; D.naps.forEach((n, i) => { if (hNow() >= n[1]) ev = i + 1; });
    if (!P.edited) { P.ev = ev; P.t = Math.max(D.naps[ev - 1][1] + 0.5, Math.min(D.naps[ev - 1][2], hNow())); }
    P.short = k !== 'calm'; const at = dzPlanAt(2); Object.assign(P, st); // a preview; nothing is saved until they open the plan
    const bed = at[at.length - 1], early = bed[1] < D.bed - 0.2;
    return `<button class="sli-imp" onclick="sliPlanFrom('${k}')"><span class="sli-imp-step"><i aria-hidden="true">${H().art('sun', 'Sleep')}</i><span><b>${F('Next nap')}</b><small>${F(k === 'calm' ? 'As planned, or a bit sooner' : 'A bit sooner than usual')}</small></span></span><span class="sli-imp-arrow" aria-hidden="true">→</span>`
      + `<span class="sli-imp-step"><i aria-hidden="true">${H().art('moon', 'Sleep')}</i><span><b>${F('Bedtime')}</b><small>${F(k !== 'calm' && early ? `May be a little earlier, around ${rng(bed[1], bed[2])}` : `Around ${rng(D.bed - 0.25, D.bed + 0.25)}`)}</small></span></span><em>${F('See exact times ›')}</em></button>`; };
  window.sliPlanFrom = k => { const D = dzDay[2], P = dzPlanState(2);
    if (!P.edited) { let ev = 1; D.naps.forEach((n, i) => { if (hNow() >= n[1]) ev = i + 1; }); P.ev = ev; P.t = Math.max(D.naps[ev - 1][1] + 0.5, Math.min(D.naps[ev - 1][2], hNow())); }
    P.short = k !== 'calm'; P.edited = 1; dzPlanSave(); eval(openPlan()); };
  const seemBody = k => { const s = SEEM[k];
    return `<div class="sli-do"><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg></i><span><b>${F(s[2])}</b><small>${F(s[3])}</small></span></div>`
      + `<h2 class="hub-h2 sli-num"><i>3</i>${F('How this can change today')}</h2><p class="sli-sub">${F(s[4])}</p>${impact(k)}`; };
  window.sliSeem = (btn, k) => { const root = btn.closest('.sli-seem-root'); root.querySelectorAll('.sli-seem button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k))); root.querySelector('.sli-seem-out').innerHTML = seemBody(k); };
  function awakePage() {
    const k0 = 'calm';
    return shell(head('sunrise', 'Naps', 'A short nap?', 'It happens. Here’s what to do next.')
      + `<div class="sli-seem-root"><h2 class="hub-h2 sli-num"><i>1</i>${F('How does {s} seem now?')}</h2><div class="sli-seem" role="group">${Object.entries(SEEM).map(([k, [img, l]]) => `<button data-k="${k}" aria-pressed="${k === k0}" onclick="sliSeem(this,'${k}')"><span class="sli-seem-pic"><img src="assets/${img}.jpg" alt=""></span><b>${F(l)}</b></button>`).join('')}</div>`
      + `<h2 class="hub-h2 sli-num"><i>2</i>${F('What to do')}</h2><div class="sli-seem-out">${seemBody(k0)}</div></div>`
      + `<button class="sli-why" onclick="openPage('chg:Sleep:d:cycles')"><span class="sli-why-pic">${TILE.cycles()}</span><span class="sli-why-copy"><b>${F('Why it happens')}</b><small>${F('Naps often end between sleep cycles at this age')}</small></span><span class="hub-chev" aria-hidden="true">›</span></button>`
      + H().list('', [H().row({ icon: 'earlier', cat: 'Sleep', title: 'If short naps keep happening', sub: 'What to try, and when to adjust', onclick: `openPage('chg:Sleep:d:shortnap')` })]));
  }

  const base = window.changesRoute;
  window.changesRoute = function (p, ...a) {
    if (p === 'chg:Sleep:d:pressure') return pressurePage();
    if (p === 'chg:Sleep:d:cycles') return cyclesPage();
    if (p === 'chg:Sleep:d:awake') return awakePage();
    const out = base.call(this, p, ...a);
    return out;
  };
  window.sliTileArt = k => TILE[k] ? TILE[k]() : '';
})();
