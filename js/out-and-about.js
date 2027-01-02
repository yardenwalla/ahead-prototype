/* Ahead · Outings and travel, rebuilt around how parents think about leaving the house:
   "Where are we going, and what do I need to know for Maya's age?"
   Job: whenever we leave the house, from a walk to a flight, tell me how to do it safely and calmly at Maya's age.
   Rule: a page belongs here if it's about taking the baby somewhere: getting there, being there, or sleeping there.
   Ownership: sun by age and dressing live in Everyday care, safe sleep in Sleep, fevers in Health, babyproofing in Safety,
   milk and food in Feeding. Outings shows the travel-specific step and links to the home page, so nothing is written twice.

   The home screen: a top card for the age, then situations first ("Where are you headed?"), then the gear underneath,
   the one must-know car card, and what's next. Situation pages follow the order a trip happens (before, on the day,
   when you get there). Age decides what shows: nothing for a later age appears early.
   Sources (working notes, never in the app): scratchpad travel-sources.md, kept in the project as travel-sources. */
(function () {
  const CAT = 'Out and about';
  const H = () => window.__hub;
  const F = s => H().F(s);
  const live = () => typeof isCurrent !== 'function' || isCurrent();

  /* ---------- registration ---------- */
  if (typeof TOPICS !== 'undefined' && !TOPICS.some(([t]) => t === CAT)) TOPICS.push([CAT, 'travel', []]);
  if (typeof YEAR_PALETTES !== 'undefined') YEAR_PALETTES[CAT] = { bg: '#fde3d3', pale: '#fef2ea', ink: '#8a4a2c', accent: '#e8b096' };
  // No stages: outings change with where you're going, not with a stage. Age only changes a few lines inside the pages,
  // and the top card says what's new for outings this month, with one "Coming up" line for the next change.
  if (typeof YEAR_STORIES !== 'undefined' && !YEAR_STORIES[CAT]) YEAR_STORIES[CAT] = YEAR_STORIES['Daily rhythm'];
  if (typeof CAT_ICON_SCENE !== 'undefined') CAT_ICON_SCENE[CAT] = 0;
  const baseTopic = displayTopic;
  window.displayTopic = displayTopic = t => t === CAT ? 'Outings and travel' : baseTopic(t);

  /* ---------- the baby ---------- */
  const ageNow = () => live() ? actualMonth() : month;
  const stageFor = m => m < 2 ? 0 : m < 6 ? 1 : 2;
  const stageNow = () => stageFor(ageNow());
  // Food and sitting follow Feeding's age (adjusted for babies born early); gear sizes and shots keep the birthday.
  const careAge = () => (typeof hubAgeFor === 'function' ? hubAgeFor('care', ageNow()) : ageNow());
  const eats = () => careAge() >= 6;
  const feed = () => (typeof profile !== 'undefined' && profile.feed) || 'Breast milk';
  const nursing = () => feed() !== 'Formula';
  const how = () => (typeof profile !== 'undefined' && profile.feedHow) || '';
  const pumps = () => how() !== 'Nursing'; // breast milk in bottles: pumped, or stored after weaning
  const pumping = () => pumps() && how() !== 'Stored'; // a pump comes along
  const formula = () => feed() !== 'Breast milk';
  // Moving, as the parent reported it in Safety (crawling or pulling up), never claimed from age alone.
  const moving = () => live() && typeof currentSafetyMovementStage === 'function' && ['moving', 'pulling'].includes(currentSafetyMovementStage());
  // Hot or cold, from the date: the weather page opens on the season the parent is in.
  const season = () => { const mo = (typeof NOW !== 'undefined' ? NOW : new Date()).getMonth(); return mo >= 4 && mo <= 8 ? 'hot' : mo >= 10 || mo <= 2 ? 'cold' : 'hot'; };
  let weatherView = null;
  const phaseView = {};   // which trip step each place page shows (see phases())

  const baseSnap = stageSnapshot;
  window.stageSnapshot = stageSnapshot = function (topic) {
    if (topic !== CAT) return baseSnap(topic);
    const n = nowFor(ageNow());
    return { title: n[1], body: 'Errands, trips, the weather and your gear.', key: 'travel' };
  };
  const baseYear = categoryYear;
  window.categoryYear = categoryYear = t => t === CAT ? outAndAbout() : baseYear(t);
  const baseCategory = completeCategory;
  window.completeCategory = completeCategory = t => t === CAT ? outAndAbout() : baseCategory(t);

  /* ---------- colors and small flat pictures, in Development's shapes style ---------- */
  const PAL = {
    errands: ['#e6f5ec', '#356651', '#bfe3cf', '#f2b8c6'],
    road: ['#e7effc', '#46638c', '#9fb8df', '#d9e5fc'],
    fly: ['#ece8f8', '#5b4f8a', '#c3b8ea', '#e3b8cf'],
    abroad: ['#e2f3f1', '#2f6661', '#a9dbd4', '#fbe6bd'],
    away: ['#f6e8f3', '#7a4f74', '#e3b8cf', '#f4d6c4'],
    weather: ['#fdeee6', '#9a5a3c', '#f4c3a8', '#fbe0d0'],
    hot: ['#fff3dc', '#8a6a2a', '#f3d58a', '#f6c9a8'],
    cold: ['#e3e6f6', '#3d4a7a', '#b9c2ea', '#d9e5fc'],
    gear: ['#fde3d3', '#8a4a2c', '#f4c3a8', '#e7effc'],
    water: ['#e0f2fb', '#2b6582', '#9fd3ec', '#fbe6bd'],
    sick: ['#fdeee6', '#9a5a3c', '#f4c3a8', '#fbe0d0']
  };

  // Destination pictures (Nov 13): one recognizable object per place, in the place's own colors, so the tiles say where at a glance.
  // They replace the earlier abstract shapes, on the tiles and on each place's page header.
  const PLACE_ART = {
    errands: c=>`<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M10 14h26l-2 23H12Z" fill="${c[3]}"/><path d="M16 15c0-9 14-9 14 0" stroke="${c[1]}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/></svg>`,
    road: c=>`<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M6 22c2-7 6-10 14-10h16c6 0 10 4 13 10h6c3 0 5 2 5 5v4H6Z" fill="${c[2]}"/><path d="M22 14h12l6 8H18Z" fill="#fff" opacity=".8"/><circle cx="18" cy="32" r="5" fill="${c[1]}" opacity=".75"/><circle cx="48" cy="32" r="5" fill="${c[1]}" opacity=".75"/><path d="M4 38h80" stroke="${c[3]}" stroke-width="3" stroke-linecap="round"/></svg>`,
    fly: c=>`<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M8 24 54 10c6-2 10 0 10 3s-3 5-8 6L14 29Z" fill="${c[2]}"/><path d="M28 18 22 4h7l14 10Z" fill="${c[1]}" opacity=".55"/><path d="M30 26l-4 11h7l10-14Z" fill="${c[1]}" opacity=".55"/><path d="M10 25 5 16h5l7 7Z" fill="${c[1]}" opacity=".55"/></svg>`,
    away: c=>`<svg viewBox="0 0 90 40" aria-hidden="true"><rect x="8" y="12" width="36" height="25" rx="5" fill="${c[2]}"/><path d="M19 12V7c0-2 1-3 3-3h8c2 0 3 1 3 3v5" stroke="${c[1]}" stroke-width="2.4" fill="none" opacity=".7"/><path d="M8 22h36" stroke="#fff" stroke-width="2.4"/></svg>`,
    abroad: c=>`<svg viewBox="0 0 90 40" aria-hidden="true"><rect x="10" y="4" width="26" height="34" rx="4" fill="${c[2]}"/><circle cx="23" cy="18" r="7" fill="none" stroke="#fff" stroke-width="2"/><path d="M16 18h14M23 11c-4 4-4 10 0 14M23 11c4 4 4 10 0 14" stroke="#fff" stroke-width="1.4" fill="none"/><path d="M17 31h12" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
    water: c=>`<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M8 16c4-12 34-12 38 0Z" fill="${c[3]}"/><path d="M27 15v20" stroke="${c[1]}" stroke-width="2.4" stroke-linecap="round" opacity=".6"/><path d="M4 33c5-4 9-4 14 0s9 4 14 0 9-4 14 0 9 4 14 0" stroke="${c[2]}" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`,
  };
  const SHAPE = {
    // A path with a stop at the end.
    errands: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M6 30h50" stroke="${c[2]}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/><circle cx="70" cy="22" r="10" fill="${c[3]}"/></svg>`,
    // A road, its dashes, and a small car shape.
    road: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><rect x="2" y="24" width="86" height="12" rx="6" fill="${c[2]}"/><path d="M12 30h66" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" stroke-linecap="round"/><rect x="24" y="8" width="28" height="12" rx="6" fill="${c[3]}"/></svg>`,
    // A flight path arcing up.
    fly: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M6 34Q40 -2 80 18" stroke="${c[2]}" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/><circle cx="80" cy="18" r="7" fill="${c[3]}"/><circle cx="8" cy="34" r="4" fill="${c[2]}"/></svg>`,
    // A globe: a circle with one ring.
    abroad: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="${c[2]}"/><ellipse cx="20" cy="20" rx="7" ry="16" fill="none" stroke="#fff" stroke-width="2"/><circle cx="50" cy="28" r="7" fill="${c[3]}"/></svg>`,
    // A house shape, and a small circle beside it.
    away: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M4 18 22 4l18 14v18H4Z" fill="${c[2]}"/><circle cx="54" cy="28" r="8" fill="${c[3]}"/></svg>`,
    // Half a sun and a cool drop: hot and cold.
    weather: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M4 34a16 16 0 0 1 32 0Z" fill="${c[2]}"/><circle cx="54" cy="16" r="8" fill="${c[3] === '#fbe0d0' ? '#d9e5fc' : c[3]}"/></svg>`,
    hot: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><circle cx="20" cy="22" r="14" fill="${c[2]}"/><rect x="42" y="26" width="40" height="8" rx="4" fill="${c[3]}"/></svg>`,
    cold: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><circle cx="14" cy="14" r="6" fill="${c[2]}"/><circle cx="34" cy="24" r="8" fill="${c[3]}"/><circle cx="56" cy="12" r="5" fill="${c[2]}"/><rect x="4" y="32" width="76" height="5" rx="2.5" fill="${c[3]}"/></svg>`,
    water: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><path d="M4 26q8-8 16 0t16 0 16 0 16 0" stroke="${c[2]}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="72" cy="12" r="7" fill="${c[3]}"/></svg>`,
    gear: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><rect x="4" y="10" width="30" height="24" rx="8" fill="${c[2]}"/><circle cx="50" cy="28" r="7" fill="${c[3]}"/></svg>`,
    sick: c => `<svg viewBox="0 0 90 40" aria-hidden="true"><rect x="10" y="2" width="12" height="28" rx="6" fill="${c[2]}"/><circle cx="16" cy="31" r="8" fill="${c[2]}"/><rect x="34" y="18" width="40" height="8" rx="4" fill="${c[3]}"/></svg>`
  };
  Object.assign(SHAPE, PLACE_ART);

  /* ---------- Show, don't tell (Nov 19) ----------
     Real photos where a parent needs to recognize something: the destination tiles, the carrier and stroller checks,
     the car seat on cold days, where the baby sits on a plane, and where the baby sleeps away from home.
     Made in Canva; tags follow Safety's rules (a detail a parent could miss, beside the thing, never on it).
     window.__oaOld = true shows the earlier version. */
  const SHOW = () => !window.__oaOld;
  const PH = k => `assets/outings/${k}.jpg`;
  const TILE_PHOTO_ALL = { errands: 'town', road: 'road', fly: 'fly', away: 'away', abroad: 'abroad', water: 'beach' };
  const TILE_PHOTO = { errands: 'town', road: 'road', fly: 'fly', away: 'away', abroad: 'abroad', water: 'beach' };
  const pinsHtml = list => (list || []).map(([label, x, y, side]) => `<span class="sf-pin oa-pin oa-pin-${side}" style="left:${x}%;top:${y}%"><i></i><span>${F(label)}</span></span>`).join('');
  // One photo with its tags, then the rows that say what to check.
  const checkRows = rows => `<ul class="oa-checkrows">${rows.filter(Boolean).map(([i, t, s]) => `<li><span class="oa-checkdot">${hubArt(i, CAT)}</span><span><b>${F(t)}</b>${s ? `<small>${F(s)}</small>` : ''}</span></li>`).join('')}</ul>`;
  const photoCard = (src, alt, pins, rows, cls = '') => `<section class="oa-photo-card${cls}"><figure class="oa-photo"><img src="${src}" alt="${F(alt)}" loading="lazy">${pinsHtml(pins)}</figure>${rows ? checkRows(rows) : ''}</section>`;
  // A same-scene before and after (Safety's Template 9 look), labels above the photos, at most one tag on the after.
  const beforeAfter = (b, a, rows, pos = ['50%', '50%']) => `<section class="oa-photo-card"><div class="oa-ba">${[b, a].map(([src, alt, label, pin], k) => `<figure><figcaption class="${k ? 'is-after' : 'is-before'}"><span class="oa-mark" aria-hidden="true">${k ? '✓' : '✕'}</span>${F(label || (k ? 'After' : 'Before'))}</figcaption><div class="oa-ba-img"><img src="${src}" alt="${F(alt)}" loading="lazy" style="object-position:${pos[k]} 50%">${pin ? pinsHtml([pin]) : ''}</div></figure>`).join('')}</div>${rows ? checkRows(rows) : ''}</section>`;
  // Two choices side by side, each a photo with its verdict under it.
  // Every page's header shows its own photo beside the headline (her inspiration and Sleep's mockup), in place of the flat art.
  const PAGE_PHOTO = { errands: 'town', road: 'road', fly: 'fly', away: 'away', abroad: 'abroad', water: 'beach', hot: 'hot-head', cold: 'cold-head', car: 'car-head', bigger: 'car-head', after1: 'car-head', carry: 'gear-carrier', stroller: 'gear-stroller', bag: 'gear-bag2' };
  let headPhoto = null;
  // Things that come in order (seats, ways to carry), as photo cards side by side with when and one line under each.
  const photoSteps = (title, items) => `<h2 class="hub-h2">${F(title)}</h2><div class="oa-psteps" style="--n:${items.length}">${items.map(([src, alt, when, line]) => `<figure><img src="${src}" alt="${F(alt)}" loading="lazy"><figcaption><b>${F(when)}</b><small>${F(line)}</small></figcaption></figure>`).join('')}</div>`;
  // What the label on an airplane-approved car seat says, drawn so the red word is easy to find on your own seat.
  const aircraftLabel = () => `<section class="oa-label-card"><p class="oa-label-k">${F('Look for this on the car seat’s label')}</p><div class="oa-label"><span><em>${F('This restraint is certified for use in motor vehicles and aircraft.')}</em></span></div><p class="oa-label-k is-sub">${F('Printed in red on the seat, it means the seat can go on the plane.')}</p></section>`;
  const choicePair = (items) => `<section class="oa-photo-card"><div class="oa-choice">${items.map(([src, alt, title, line, ok]) => `<figure><img src="${src}" alt="${F(alt)}" loading="lazy"><figcaption class="${ok ? 'is-ok' : 'is-meh'}"><b>${F(title)}</b><small>${F(line)}</small></figcaption></figure>`).join('')}</div></section>`;

  /* ---------- building blocks ---------- */
  const open = id => `openPage('chg:${CAT}:d:${id}')`;
  const sec = t => `<h2 class="oa-sec">${F(t)}</h2>`;
  // Plain lines in one white card: [title, line] pairs, or a single line.
  const lines = items => `<ul class="oa-lines">${items.filter(Boolean).map(x => Array.isArray(x) ? `<li><b>${F(x[0])}</b><span>${F(x[1])}</span></li>` : `<li>${F(x)}</li>`).join('')}</ul>`;
  // The one card that stands out on a page.
  const todo = (label, items) => `<section class="ss-do oa-do"><b>${F(label)}</b>${Array.isArray(items) ? `<ul>${items.filter(Boolean).map(t => `<li>${F(t)}</li>`).join('')}</ul>` : `<p>${F(items)}</p>`}</section>`;
  const know = (label, text) => `<p class="ss-know"><b>${F(label)}</b>${F(text)}</p>`;
  // A row that opens a page in another category, so the advice lives in one place.
  const elsewhere = (icon, title, sub, go, where) => `<div class="oa-link-row">${H().list('', [H().row({ icon, cat: CAT, title, sub: sub + (where ? ' · In ' + where : ''), onclick: go })])}</div>`;
  const rowTo = (icon, title, sub, id, chip) => H().row({ icon, cat: CAT, title, sub, onclick: open(id), chipText: chip });
  function sub(key, context, title, lead, inner) {
    const c = PAL[key] || PAL.gear;
    return `<div class="quiet-category hub-page hub-detail" data-overview="${CAT}" data-ss="1" data-oa-page="${key}" style="${yearTheme(CAT)};--ss-bg:${c[0]};--ss-ink:${c[1]}">${detailPageTop(CAT)}`
      + (SHOW() && headPhoto ? `<div class="dev-area-head ss-head oa-photo-head" style="--area:${c[0]};--area-ink:${c[1]}"><div class="oa-head-copy"><p class="hub-context">${F(context)}</p><h1>${F(title)}</h1>${lead ? `<p class="hub-lead">${F(lead)}</p>` : ''}</div><img class="oa-head-img" src="${PH(headPhoto)}" alt=""></div>`
        : `<div class="dev-area-head ss-head" style="--area:${c[0]};--area-ink:${c[1]}"><span class="dev-area-head-art">${(SHAPE[key] || SHAPE.gear)(c)}</span><p class="hub-context">${F(context)}</p><h1>${F(title)}</h1>${lead ? `<p class="hub-lead">${F(lead)}</p>` : ''}</div>`)
      + inner + `</div>`;
  }

  /* ---------- the home screen ---------- */
  const PLACES = [
    ['errands', 'Around town', ['Your first trips out', 'A walk, the store, eating out']],
    ['road', 'Road trips', ['Long drives and stops']],
    ['fly', 'Flying', ['Booking, security, the flight']],
    ['away', 'Staying away', ['Family, friends or a hotel']],
    ['abroad', 'Going abroad', ['Passport, shots and water', 'Passport, shots and water', 'Passport, shots, food and water']],
    ['water', 'Pool or beach', ['Shade, and holding on']]
  ];
  const placeSub = (id, subs, v) => {
    if (id === 'away' && v === 2) return moving() ? 'Babyproof it in 10 minutes' : 'Family, friends or a hotel';
    if (id === 'abroad') return subs[eats() ? 2 : 1];
    if (id === 'weather') return season() === 'cold' ? 'Dressing for walks and the car' : 'Heat, sun and the pool';
    return subs[Math.min(v, subs.length - 1)];
  };
  const places = v => { Object.keys(phaseView).forEach(k => delete phaseView[k]); return placesHtml(v); };   // pages open on step 1 when you come in from the home
  const placesHtml = v => `<h2 class="hub-h2">${F('Where are you headed?')}</h2><div class="oa-places">${PLACES.map(([id, label, subs]) => { const c = PAL[id === 'weather' ? season() : id]; const ph = SHOW() && TILE_PHOTO[id]; return `<button class="oa-place${ph ? ' has-photo' : ''}" style="--oa-bg:${c[0]};--oa-ink:${c[1]}" onclick="${open(id)}">${ph ? `<span class="oa-place-photo"><img src="${PH(ph)}" alt="" loading="lazy"></span>` : `<span class="oa-place-art">${SHAPE[id](c)}</span>`}<b>${F(label)}</b><small>${F(placeSub(id, subs, v))}</small></button>`; }).join('')}</div>`;
  // Hot or cold isn't a place, so it's one quiet card for the season, under the places.
  const seasonCard = () => { const k = season(), c = PAL[k]; return `<button class="hub-next oa-season" style="background:${c[0]}" onclick="${open('weather')}"><span><small style="color:${c[1]}">${F('This season')}</small><b>${F(k === 'hot' ? 'Hot days out: shade, drinks and the car' : 'Cold days out: layers and the car seat')}</b></span><span class="hub-chev" aria-hidden="true">›</span></button>`; };
  const GEAR_C = { car: ['#e7effc', '#46638c'], stroller: ['#e6f5ec', '#356651'], carrier: ['#fdeef2', '#a24d6a'], bag: ['#fff3dc', '#8a6a2a'], snack: ['#fdeee6', '#9a5a3c'] };
  const GEAR_PH = { car: 'seat-infant', stroller: 'gear-stroller', carrier: 'gear-carrier', bag: 'gear-bag2' };
  const gearRow = (icon, key, title, sub, id, chip) => `<button class="hub-row oa-row${SHOW() ? ' has-photo' : ''}" style="--hl-bg:${GEAR_C[key][0]};--hl-ink:${GEAR_C[key][1]}" onclick="${open(id)}">${SHOW() ? `<span class="oa-gear-img"><img src="${PH(GEAR_PH[key])}" alt="" loading="lazy"></span>` : `<span class="oa-dot">${hubArt(icon, CAT)}</span>`}<span class="hub-row-copy"><b>${F(title)}</b><small>${F(sub)}</small>${chip ? `<span class="hub-chip">${F(chip)}</span>` : ''}</span><span class="hub-chev" aria-hidden="true">›</span></button>`;
  function gear(v) {
    const n = bagItems(ageNow()).length, on = bagItems(ageNow()).filter(i => bagGet().includes(i[1])).length;
    return `<h2 class="hub-h2">${F('Your gear')}</h2><div class="hub-list">`
      + gearRow('car', 'car', 'Car seat', 'Which seat when, and how to install it', 'car')
      + gearRow('stroller', 'stroller', 'Stroller', 'Harness, brakes and the right recline', 'stroller')
      + gearRow('carrier', 'carrier', 'Carrier', 'Facing in, facing out, and on your back', 'carry')
      + gearRow('bag', 'bag', 'Diaper bag', 'Packed for how Maya is fed', 'bag', on ? `${on} of ${n} packed` : '')

      + `</div>`;
  }
  // What's new for outings, month by month: [from month, headline, one line, the page it opens].
  // What changes with age in this tab: [month, headline, one line, the page it opens, home row].
  // Only the three gear changes get a home row (see briefing.js): facing out, moving up from the infant seat, and
  // rear-facing past 1. Each depends on the gear's label, so the row says to check it, never that it's time.
  const NOWS = [
    [0, 'Short outings are good for you both', 'Even a 10-minute walk counts.', 'errands'],
    [2, 'Ready for a longer trip?', 'As feeds spread out, a long drive or a first flight gets easier.', 'road'],
    [4, 'Ready to face out?', 'Once Maya holds {p} head steady, check your carrier’s limits.', 'carry', ['Ready to face out?', 'Once Maya holds {p} head steady, check your carrier’s limits. Its instructions say when.', 'See the carrier guide']],
    [6, 'A seat in the cart', 'Once {s} {sit|sits} steadily, {s} can ride in the cart’s own seat, strapped in.', 'errands'],
    [9, 'Head near the top? Time for the next seat', 'Most babies outgrow the infant seat by height first. The next one still faces the back.', 'car', ['Maya may outgrow the infant car seat soon', 'Many babies do in the first year. The height and weight limits are on a sticker on the seat.', 'See which seat comes next']],
    [12, 'Rear-facing after the first birthday, too', 'Keep {o} rear-facing for as long as the seat allows.', 'car', ['Keep Maya rear-facing after the first birthday', 'Until the seat’s rear-facing limits, often age 2 or older. It protects {p} head and neck best.', 'See why it matters']]
  ];
  // For the home screen: the update for this month, or the one coming next month (so trips can be planned ahead).
  window.oaUpdate = m => { const n = NOWS.find(x => x[4] && (x[0] === m || x[0] === m + 1)); return n ? { soon: n[0] > m, at: n[0], title: F(n[4][0]), body: F(n[4][1]), label: n[4][2], action: open(n[3]) } : null; };
  // The 6-month card is about snacks and the cart seat, so it waits for Feeding's age; the rest go by birthday.
  const due = (n, m) => n[0] <= (n[0] === 6 ? Math.min(m, careAge()) : m);
  const nowFor = m => NOWS.filter(n => due(n, m)).pop();
  const nextFor = m => NOWS.find(n => n[0] > m && !due(n, m));
  function outAndAbout() {
    if (SHOW()) return home3();
    const m = ageNow(), v = stageFor(m), h = H(), n = nowFor(m), nx = nextFor(m);
  const HERO_PH = { 0: 'town', 2: 'road', 4: 'carry-out', 6: 'highchair', 9: 'seat-infant', 12: 'seat-convertible' };
    let b = `<header class="hub-hero oa-hero${SHOW() ? ' has-photo' : ''}">${SHOW() ? `<img class="oa-hero-img" src="${PH(HERO_PH[n[0]])}" alt="">` : ''}<p class="hub-eyebrow">${F(m < 1 ? 'In the first weeks' : `At ${m} ${m === 1 ? 'month' : 'months'}`)}</p><h1>${F(n[1])}</h1><p class="hub-lead">${F(n[2])}</p><button class="cc-hero-go oa-hero-go" onclick="${open(n[3])}">${F(n[4] ? n[4][2] : ({ errands: 'See around town', road: 'Plan a longer trip' })[n[3]] || 'See the guide')} ›</button></header>`;
    b += places(v) + seasonCard() + gear(v);
    b += h.versus('In the car', ['Every time', 'Look in the back seat before you walk away.'], ['Never', 'Leave Maya alone in the car, even for a minute.']);
    if (nx) b += h.next(`Next · around ${nx[0]} months`, nx[1], open(nx[3]), '', { 2: 'Plan a first long drive or flight around feeds.', 4: 'Check your carrier’s limits before facing out.', 6: 'Pack snacks, and a travel crib for overnights.', 9: 'Check the height and weight sticker on the car seat.', 12: 'Check the seat’s rear-facing limits on its label.' }[nx[0]] || '');
    // Only when neither the top card nor Coming up already talks about gear limits, so it's never said twice.
    if (!n[4] && !(nx && nx[4])) b += h.note('Car seats, carriers and strollers each have their own height and weight limits. You’ll find them in the manual and on the gear itself.');
    return `<div class="quiet-category hub-page" data-overview="${CAT}" style="${yearTheme(CAT)}">${monthlyPageHeader(CAT)}${b}</div>`;
  }

  /* ---------- the diaper bag: tap to tick off, kept on this phone, packed for how Maya is fed ---------- */
  const BAG_KEY = 'ahead-bag';
  // Ticks only last for the day, so the list is always ready for the next outing with no upkeep.
  const today = () => (typeof NOW !== 'undefined' ? NOW : new Date()).toDateString();
  const bagGet = () => { try { const v = JSON.parse(localStorage.getItem(BAG_KEY) || '{}'); return v && v.day === today() && Array.isArray(v.have) ? v.have : []; } catch (e) { return []; } };
  window.oaBagToggle = function (k) {
    let have = bagGet(); have = have.includes(k) ? have.filter(x => x !== k) : have.concat(k);
    try { localStorage.setItem(BAG_KEY, JSON.stringify({ day: today(), have })); } catch (e) { /* the list still works for this visit */ }
    { const y = window.scrollY; render(); window.scrollTo(0, y); return; }
    const n = document.querySelector('.oa-pack-count'); if (n) n.textContent = `${document.querySelectorAll('.oa-pack.is-on').length} of ${document.querySelectorAll('.oa-pack').length} packed`;
  };
  window.oaBagReset = function () {
    // Clear what's saved, then clear the screen. (It used to call oaBagToggle on each ticked item, which saved them all again.)
    try { localStorage.removeItem(BAG_KEY); } catch (e) { /* nothing saved */ }
    { const y = window.scrollY; render(); window.scrollTo(0, y); return; }
    const n = document.querySelector('.oa-pack-count'); if (n) n.textContent = `0 of ${document.querySelectorAll('.oa-pack').length} packed`;
  };
  function bagItems(m) {
    const f = feed();
    return [
      ['diaper', 'diapers', 'Diapers', m < 6 ? 'One for every 2 hours, plus 2 spares' : 'One for every 3 hours, plus 2 spares'],
      ['towel', 'wipes', 'Wipes and a changing pad', 'And a bag for dirty diapers'],
      ['shirt', 'clothes', 'A spare outfit', 'And a top for you, for blowouts'],
      ['mouth', 'burp', 'Burp cloths', ''],
      f !== 'Formula' && pumping() ? ['bottle', 'pump', 'Your pump and bottles with lids', 'If you’ll pump while you’re out'] : null,
      f !== 'Formula' && pumps() ? ['fridge', 'pumped', 'Pumped milk', 'In a cooler bag with ice packs'] : null,
      f !== 'Formula' && !pumps() ? ['heart', 'cover', 'A nursing cover or scarf', 'Only if you like one'] : null,
      f !== 'Breast milk' ? ['cube', 'formula', f === 'Formula' ? 'Formula for each feed, plus one' : 'Formula for any bottle feeds, plus one', 'Or powder and water, kept apart'] : null,
      f !== 'Breast milk' ? ['cup', 'bottles', 'Clean bottles', f === 'Formula' ? 'One for each feed' : 'One for each bottle feed'] : null,
      m < 12 ? ['pacifier', 'pacifier', 'A pacifier, if {s} {use|uses} one', 'And a spare'] : null,
      ['sun', 'hat', 'A hat', 'Sun hat or warm hat'],
      ['sack', 'layer', 'An extra layer', 'For cold or air-conditioned places'],
      ['hand', 'sanitizer', 'Hand sanitizer', 'For you, before feeds and changes'],
      eats() ? ['bowl', 'snacks', 'Soft snacks and a spoon', ''] : null,
      eats() ? ['drop', 'cup', 'Water in a cup', ''] : null
    ].filter(Boolean);
  }
  function bagList(m) {
    const items = bagItems(m), have = bagGet(), on = items.filter(i => have.includes(i[1])).length;
    return `<section class="hub-card oa-bag"><div class="oa-bag-head"><b class="oa-pack-count">${on} of ${items.length} packed</b><button class="hub-link" onclick="oaBagReset()">Clear checks</button></div><div class="oa-packs">${items.map(([icon, k, t, s]) => `<button class="oa-pack${have.includes(k) ? ' is-on' : ''}" data-k="${k}" aria-pressed="${have.includes(k)}" onclick="oaBagToggle('${k}')"><span class="oa-pack-art">${hubArt(icon, CAT)}</span><span><b>${F(t)}</b>${s ? `<small>${F(s)}</small>` : ''}</span><i aria-hidden="true">✓</i></button>`).join('')}</div></section>`;
  }
  // Keeping milk safe on the go, for the family's own feeding method.
  const milkOnTheGo = () => lines([
    nursing() && ['Pumped milk, if you bring some', 'Fine at room temperature for up to 4 hours, or up to 24 hours in a cooler bag with ice packs.'],
    formula() && ['Formula', 'Carry the powder and the water separately and mix when {s’s} hungry. Once mixed, use it within 2 hours of mixing or 1 hour of starting the feed, whichever comes first.'],
  ]);

  /* ---------- the pages ----------
     Every page follows the same pattern as Sleep's and Health's subpages, so the category reads as one piece:
       the colored header (the color of the tile the parent tapped)
       → the key answer as a visual (picture steps, a strip in time order, tiles, or a figure)
       → "Good to know": at most 3 rows
       → "Normal, or time to call?" only where it applies.
     Copy rule: one idea per line. A row is a plain title and one sentence about that title, nothing else.
     A fact lives on one page only:
       Car seat basics: installing, buckling, how long, add-ons, outgrowing it. Cold days: coats and blankets in the car seat.
       Stroller basics: shade and blankets over the stroller. Diaper bag: mixing and keeping milk. Errands: snacks out, the shopping cart.
       Road trips: stops. Staying away: a new place. Going abroad: what's different outside the US. */
  const tiles = (heading, ts) => `<h2 class="hub-h2">${F(heading)}</h2>${H().tiles(ts.filter(Boolean))}`;
  const steps = (items, caption, numbered = false) => hubIconSteps(items.filter(Boolean), CAT, F(caption), numbered);
  const strip = (title, items, caption) => hubStageStrip({ title, items: items.filter(Boolean), numbered: true, cat: CAT, caption });
  // The same timeline as Road trips' example drive, with words ("When you book") where the drive has clock times.
  const timeline = (title, items, caption) => { const c = YEAR_PALETTES[CAT]; return `<figure class="hub-figure hub-daymarks oa-timeline" role="img" aria-label="${F(caption)}" style="--ink:${c.ink};--bg:${c.bg};--pale:${c.pale}"><b class="hub-fig-title">${F(title)}</b><ol class="hub-daymarks-list">${items.filter(Boolean).map(([when, icon, text]) => `<li><i>${hubArt(icon, CAT)}</i><time>${F(when)}</time><span>${F(text)}</span></li>`).join('')}</ol></figure>`; };
  const good = (rows, heading = 'Good to know') => { const r = rows.filter(Boolean).slice(0, 3); return r.length ? H().list(heading, r.map(([icon, title, s]) => H().row({ icon, cat: CAT, title, sub: s }))) : ''; };
  const calls = (a, b) => H().TPLB.callsFrom(a, b);   // Nov 23: the app's one When to call card (was two side-by-side boxes)

  /* Every place page follows one layout, modeled on Road trips, so the tab reads as one piece:
       header → "Plan your …" (an example plan, in order) → "Pack for this" (only the extras on top of the everyday bag)
       → "When things don’t go to plan" (two to four what-ifs) → "Good to know" (at most 3). Going abroad adds "When to call".
     Gear pages: header → the one picture or steps → "Good to know". Written for every family: with or without a car,
     however the baby is fed. A fact lives on one page only. */
  const pack = items => { const it = items.filter(Boolean); return it.length ? `<section class="oa-extra"><b>${F('Pack for this')}</b><small>${F('On top of your everyday diaper bag')}</small><ul>${it.map(([icon, t, s]) => `<li><span class="oa-extra-art">${hubArt(icon, CAT)}</span><span><b>${F(t)}</b>${s ? `<small>${F(s)}</small>` : ''}</span></li>`).join('')}</ul></section>` : ''; };
  // What-ifs are a situation and what to do, so they read as rows (tiles squeeze the sentence into a narrow column).
  const ifs = (items, caption, heading = 'When things don’t go to plan') => rows(items, heading);
  const plan = (title, items, caption) => timeline(title, items, caption);

  // Nov 28 (Yarden): checklists look like Safety's — icon, title, one short line, round tick on the right, rows in one card.
  const chkHead = (title, done, total, reset) => `<div class="oa-away-head"><h2 class="hub-h2">${F(title)}</h2><span class="oa-chk-count">${F(done + ' of ' + total + ' done')}</span>${done ? `<button class="hub-link" onclick="${reset}">${F('Start over')}</button>` : ''}</div>`;
  const chkCard = (items, isOn, tap) => `<section class="oa-chk">${items.map(([icon, t, sub], i) => { const on = isOn(i); return `<button class="oa-chk-r${on ? ' is-on' : ''}" role="checkbox" aria-checked="${on}" onclick="${tap(i)}"><span class="hub-dot">${hubArt(icon, CAT)}</span><span class="oa-chk-tx"><b>${F(t)}</b><small>${F(sub)}</small></span><i aria-hidden="true">✓</i></button>`; }).join('')}</section>`;
  // Going abroad: the before-you-go list (Nov 28). Ticks kept on this phone.
  const ABROAD_KEY = 'ahead-abroad-2';
  const abroadOn = () => { try { return JSON.parse(localStorage.getItem(ABROAD_KEY)) || []; } catch (e) { return []; } };
  // Nov 28 (Yarden): three steps; the consent rule sits in Passport and the measles reminder in Vaccines.
  const abroadItems = m => [['notepad', 'Apply for {p} passport', 'As soon as you book, since it can take weeks. One parent going? Bring notarized consent or proof of sole custody.'],
    ['steth', 'Ask about vaccines', m >= 12 ? '4–6 weeks before, and whether {s} {need|needs} a second measles shot.' : m >= 6 ? '4–6 weeks before, including an early measles shot.' : '4–6 weeks before. An early measles shot is possible from 6 months.'],
    ['home', 'Save emergency info', 'Before you leave: local numbers, a doctor and your insurance.']];
  window.oaAbroadTick = i => { let on = abroadOn(); on = on.includes(i) ? on.filter(x => x !== i) : on.concat(i); try { localStorage.setItem(ABROAD_KEY, JSON.stringify(on)); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  window.oaAbroadReset = () => { try { localStorage.removeItem(ABROAD_KEY); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  // Staying away: the setup is a checklist, ticked off in each new place. Ticks are kept on this phone; "Start over" clears them.
  const AWAY_KEY = 'ahead-away';
  const awayItems = m => [['Ask for a crib, or bring a play yard', 'Most hotels have one. Ask when you book', 'notepad'], ['Check the crib, then empty it', 'No loose or missing parts. Away from windows and cords', 'crib'], m >= 6 ? ['Medicines and cleaners up high', 'Cords and small things too, at {p} level. Block any stairs', 'lock'] : ['Bags with medicines up high', 'Yours and everyone else’s', 'bag'], m >= 6 ? ['Bathroom doors closed', 'And an adult right beside {o} near any water', 'bath'] : null, ['Same bedtime as at home', 'The same steps, in {p} own sleep sack', 'clock']].filter(Boolean);
  window.oaAwayTick = i => { let on = []; try { on = JSON.parse(localStorage.getItem(AWAY_KEY)) || []; } catch (e) {} on = on.includes(i) ? on.filter(x => x !== i) : on.concat(i); try { localStorage.setItem(AWAY_KEY, JSON.stringify(on)); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  window.oaAwayReset = () => { try { localStorage.removeItem(AWAY_KEY); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  const awayList = m => { let on = []; try { on = JSON.parse(localStorage.getItem(AWAY_KEY)) || []; } catch (e) {} return `<div class="oa-away-head"><h2 class="hub-h2">${F('Set up your stay')}</h2>${on.length ? `<button class="hub-link" onclick="oaAwayReset()">${F('Start over')}</button>` : ''}</div>` + H().ticks(awayItems(m), i => on.includes(i), i => `oaAwayTick(${i})`, CAT); };

  /* Steps (Nov 14): long trip pages (Flying, Staying away) are split into the steps of the trip and show one step at a time,
     so the page stays short. Shorter pages (under about two screens) stay one page: a tap there costs more than the scroll it saves. The numbered bar is the overview of the whole trip; "Then: …" at the end of a step opens the next one.
     Every line from the one-page version is kept, in the step where it's needed. */
  window.oaPhase = (id, i, jump) => { phaseView[id] = i; render(); const bar = document.querySelector('#main .oa-steps'); if (jump && bar) scrollTo(0, bar.getBoundingClientRect().top + scrollY - 70); };
  const PHASE_ICON = { Book: 'notepad', Airport: 'bag', 'On board': 'plane', Arrive: 'home', 'Before you go': 'bag', 'While you’re there': 'sun', 'When you arrive': 'home', 'Settling in': 'moon' };
  const phases = (id, list, opt = {}) => {
    const ps = list.filter(Boolean), i = Math.min(phaseView[id] || 0, ps.length - 1), c = SHOW() ? PAL.gear : PAL[id];   // Nov 24: the step tabs wear the guide's peach too
    const bar = `<div class="oa-steps${SHOW() ? ' oa-tabs' : ''}" role="tablist" style="--oa-ink:${c[1]};--oa-bg:${c[0]};--oa-acc:${c[2]};--n:${ps.length}">${ps.map(([label], k, _a, icon = PHASE_ICON[label]) => `<button role="tab" aria-selected="${k === i}" class="${k === i ? 'is-on' : ''}${k < i ? ' is-done' : ''}" onclick="oaPhase('${id}',${k})"><span>${SHOW() && icon ? hubArt(icon, CAT) : k + 1}</span><b>${F(label)}</b></button>`).join('')}</div>`;
    const next = ps[i + 1] && !opt.noNext ? H().next('Next', ps[i + 1][0], `oaPhase('${id}',${i + 1},1)`, '', '') : '';   // Nov 24: the standard Next card, not a loose link
    return bar + ps[i][1] + next;   // no wrapper: the page's own styles expect these blocks directly on the page
  };
  const rows = (items, heading = '') => H().list(heading, items.filter(Boolean).map(([icon, title, s]) => H().row({ icon, cat: CAT, title, sub: s })));

  function detail(id) {
    if (SHOW()) { const p3 = detail3(id); if (p3) return p3; }
    headPhoto = PAGE_PHOTO[id === 'weather' ? (weatherView || season()) : id] || null;
    const m = ageNow(), bf = nursing(), fm = formula();
    const feedLine = bf && fm ? 'Nurse or give a bottle, wherever you’re comfortable.' : bf ? 'Nurse wherever you’re comfortable, or give a bottle of pumped milk.' : 'Give a bottle where you are. Formula doesn’t need warming.';

    if (id === 'errands') return sub('errands', 'Around town', m < 2 ? 'Your first trips out' : 'Short trips, home whenever you like', 'A walk, the store, a restaurant or a friend’s. One or two stops is plenty, and leaving early still counts.',
      plan('Plan your outing', [
        ['Before you go', 'clock', 'Feed first. Right after a feed is the calmest stretch.'],
        ['Getting there', 'car', 'In any car, even a taxi or a friend’s, {s} {ride|rides} in {p} own car seat.'],
        ['While you’re out', 'carrier', 'A carrier keeps your hands free, even with the stroller.'],
        eats() ? ['Snack time', 'highchair', 'In a high chair, strapped in, with you right there.'] : ['Heading home', 'home', 'Before the next nap, or sooner.']],
        'Feed first. In any car, she rides in her own car seat. A carrier keeps your hands free. Head home before the next nap, or sooner.')
      + (SHOW() ? `<h2 class="hub-h2">${F('At the store')}</h2>` + beforeAfter(
          [PH('cart-before'), 'An infant car seat balanced on top of a shopping cart', 'Seat on the cart', ['Can tip off', 50, 40, 'b']],
          [PH('cart-after'), 'A parent pushing a cart with the baby in a carrier on their chest', 'In a carrier', null],
          [['car', 'Never the infant seat on top', 'It can tip the cart, or fall off'], eats() ? ['shield', 'Or the cart’s own seat', 'With the strap on, once {s} {sit|sits} steadily'] : ['stroller', 'Or bring the stroller', 'And put the shopping underneath']]) : '')
      + ifs([
        ['bottle', 'Hungry while you’re out', feedLine],
        ['heart', 'Crying in public', 'Step outside, or walk with {o} close.'],
        ['diaper', 'A blowout', 'A family restroom, or your changing pad on a clean flat spot.']],
        'If the baby is hungry, feed them where you are. Crying in public happens to everyone. For a blowout, find a family restroom or use your changing pad.')
      + good([
        SHOW() ? null : ['shield', 'Car seats and shopping carts', eats() ? 'Use the cart’s own seat with the strap on, not the infant seat on top.' : 'An infant seat can tip off the top of a cart. Use a carrier or the stroller.'],
        eats() ? ['bowl', 'Eating out', 'A steady high chair, strapped in and pulled back from the table. Hot food to the middle.'] : ['bowl', 'Eating out', 'The car seat stays on the floor or in the stroller, never on top of a high chair.'],
        bf && pumps() ? ['fridge', 'Pumped milk', 'Fine cool or at room temperature. No need to warm it.'] : null,
        eats() ? ['bag', 'Bring {p} own food', 'Something soft from home, a bib and a spoon. A placemat keeps the tray clean.'] : ['hand', 'Holding {o}', 'It’s fine to ask people to wash their hands first, or to say no.']]));

    if (id === 'road') return sub('road', 'Road trips', 'Long drives go best in 2-hour stretches', 'Plan a stop every 2 hours to feed, change and stretch.',
      hubDayMarkers({ title: 'Plan your drive', events: [[9 * 60, 'car', 'Leave as a nap starts'], [11 * 60, 'bottle', 'Stop to feed and change'], [13 * 60, 'mat', eats() ? 'Stop for a snack and a stretch' : 'Stop to feed and stretch'], [15 * 60, 'home', 'Arrive']], from: 8 * 60, to: 16 * 60, cat: CAT, caption: 'Leave at 9 as a nap starts, stop at 11 to feed and change, stop at 1 to feed and stretch, arrive at 3.' })
      + pack([['toy', 'Soft toys only', 'Hard ones can fly in a sudden stop'], fm ? ['bag', 'One extra bottle', 'In case of traffic'] : null])
      + ifs([
        ['heart', 'Crying while you drive', 'Pull over somewhere safe, then take {o} out to soothe or feed.'],
        ['clock', 'Driving on your own', 'Plan a few more stops. Check on {o} only when you’re parked.'],
        ],
        'If the baby cries while you drive, pull over first. On your own, plan more stops and check on the baby only when parked.')
      + good([typeof profile !== 'undefined' && profile.early ? ['steth', 'Born early?', 'Ask your pediatrician how long rides can be.'] : null, ['moon', 'Naps on the road', 'Naps in the car seat are fine while you drive. When you stop, move {o} to a crib or play yard.'], bf ? ['mouth', 'Nursing or pumping on the road', 'Park first. {S} {stay|stays} buckled in whenever the car is moving.'] : null]));

    if (id === 'fly') return sub('fly', 'Flying', 'Most flight planning happens when you book', 'Then take the airport and the flight one step at a time.',
      phases('fly', [
        ['Book', (SHOW() ? `<h2 class="hub-h2">${F('Where will Maya sit?')}</h2>` + choicePair([[PH('seat-own'), 'A rear-facing infant car seat installed in a plane window seat with the lap belt', 'Own seat', 'Safest, in a car seat labeled for aircraft', 1], [PH('seat-lap'), 'A parent holding a baby on their lap in a plane seat', 'On your lap', 'Often free under 2, but less safe in turbulence', 0]])
            : H().versus('Where will Maya sit?', ['Own seat', 'Safest, in a car seat labeled for aircraft.'], ['On your lap', 'Often free under 2, but less safe in turbulence.']))
          + rows([['notepad', 'When you book', SHOW() ? 'Add {o}, and ask about a bassinet seat.' : 'Add {o}, ask about a bassinet seat, and check the car seat says “aircraft” in red.'], m < 2 ? ['steth', 'Flying in the first weeks', 'Ask your pediatrician first.'] : null])
          + (SHOW() ? aircraftLabel() : '')
          + pack([fm ? ['bottle', 'One extra bottle', 'In case of delays'] : null, ['diaper', 'Diapers for the trip, plus extra', 'At least one more than you think, for delays'], ['shirt', 'A change of clothes', 'For {o}, and a top for you, in your carry-on'], eats() ? ['bowl', 'Snacks {s} already eats', 'Soft and easy, for delays'] : null, m >= 3 ? ['drop', 'Medicine you might need', 'A fever reducer your pediatrician has OK’d, with its syringe'] : ['chat', 'Your pediatrician’s number', 'Under 3 months, any fever means calling them first'], ['book', 'Proof of {p} age', 'Like {p} birth certificate, for a lap seat']])],
        ['Airport', rows([['bag', 'At security', bf && !fm && !pumps() ? 'Nothing extra for nursing. If you bring pumped milk, tell the officer.' : bf && !fm && !pumping() ? 'Breast milk can go through, even more than 3.4 oz. Tell the officer.' : bf && !fm ? 'Pumped milk and your pump can go through. Tell the officer.' : !bf ? 'Formula and water can go through. Tell the officer.' : pumping() ? 'Milk, formula and your pump can go through. Tell the officer.' : 'Breast milk and formula can go through. Tell the officer.'], ['stroller', 'At the gate', 'Gate-check the stroller. It waits at the plane door.']])],
        ['On board', rows([['plane', 'Takeoff and landing', 'Out of the carrier, then ' + (bf && !fm && how() === 'Nursing' ? 'nurse {o} or offer a pacifier.' : 'a feed or a pacifier for {p} ears.')],
            ['heart', 'Crying on board', 'Walk the aisle or offer a feed. Most people understand.'],
            ['hand', 'A diaper change', 'Ask the crew which restroom has the fold-down table.']])],
        ['Arrive', rows([['clock', 'After you land', 'Short trip? Keep naps on home time. Longer? Shift them a little each day.']])
          + `<button class="hub-link" onclick="openPage('chg:Sleep:d:away')">${F('Sleep in a new time zone')} ›</button>`]]));

    if (id === 'abroad') return sub('abroad', 'Going abroad', 'Going abroad? The passport comes first', 'Plan the flight as usual, then add these steps.',
      plan('Plan your trip', [
        ['As soon as you book', 'notepad', 'Apply for {p} passport. It can take weeks.'],
        ['4–6 weeks before', 'steth', 'Ask your pediatrician about shots, including an early measles shot from 6 months.'],
        ['Before you leave', 'home', 'Save how you’d find a doctor there.']],
        'Apply for the passport as soon as you book. Four to six weeks before, ask the pediatrician about shots. Before you leave, save how you would find a doctor there.')
      + pack([['thermo', 'A thermometer', 'And the medicines your pediatrician okays'], ['drop', 'Rehydration salts', 'Ask your pediatrician which kind'], ['car', '{P} car seat', 'Taxis abroad may not have one']])
      + tiles('While you’re there', [['Water', 'Sealed bottled, or boiled', fm ? 'For formula, your drinks and washing bottles' : 'For your drinks, and for washing bottles'], ['Mosquitoes', 'Netting', 'Over the crib and stroller'], ['Food', 'Cooked, or fruit you peel', 'Once {s’s} eating solids'], ['Drinks', 'No ice', 'It’s often made with tap water']])
      + good([['chat', 'If one parent can’t come', 'They sign a notarized consent form for the passport appointment instead.']])
      + calls(['Call a doctor', 'A fever, fewer wet diapers, a dry mouth, or diarrhea that keeps going.'], ['Get care right away', m < 3 ? 'Any fever under 3 months or in a malaria area, trouble breathing, or hard to wake.' : 'Any fever in a malaria area, trouble breathing, or hard to wake.']));

    if (id === 'away') return sub('away', 'Staying away', 'Ten minutes makes a new room baby-safe', 'Most homes and hotel rooms aren’t set up for babies. A quick check when you arrive covers most of it.',
      phases('away', [
        ['Before you go', (SHOW() ? `<h2 class="hub-h2">${F('Where {s} will sleep')}</h2>` + beforeAfter(
            [PH('hotel-before'), 'A hotel room with a big adult bed, pillows and a thick duvet', 'Adult bed', null],
            [PH('hotel-after'), 'The same hotel room with a bare play yard beside the bed', 'Bare play yard', null],
            [['crib', 'A play yard, or a crib made after June 2011', 'Ask the hotel for one, or bring your own'], ['sofa', 'Not a couch either', 'Even for a nap, with you right there']], ['28%', '88%']) : '')
          + pack([['sack', '{P} sleep sack', 'It smells like home'], ['home', 'The play yard’s own sheet', 'Only the one made for it'], ['star', 'A night light', 'For feeds in a dark, new room']])
          + (SHOW() ? '' : rows([['shield', 'Which crib is safe?', 'A play yard, or a crib made after June 2011. Never an adult bed or a couch.']]))],
        ['When you arrive', awayList(m)
          + rows([['hand', 'Pets', 'Never leave {o} alone with a pet, even a gentle one.'], eats() ? ['bowl', 'Grandparents and treats', 'Share your food rules once, kindly, before the first meal.'] : null])],
        ['Settling in', ifs([
            ['moon', 'A rough first night', 'New places can unsettle sleep. A few off nights are normal.'],
            ['heart', 'Well-meant advice', 'Share one rule kindly: on {p} back, in a bare crib.']],
            'A few off nights are normal. If you get advice, share one rule kindly: on the back, in a bare crib.')
          + `<button class="hub-link" onclick="openPage('chg:Sleep:d:away')">${F('Sleep in a new time zone')} ›</button>`]]));   // time zones live in Sleep

    if (id === 'water') return sub('water', 'Pool or beach', 'Short visits by the water work best', 'Babies get cold and overheat faster than you do.',
      todo('In the water', 'Hold {o} the whole time. Floats don’t stop drowning.')
      + plan('Plan your day by the water', [
        ['Go early', 'clock', 'Before the strongest sun.'],
        ['When you arrive', 'sun', m < 6 ? 'Set up in the shade of an umbrella or canopy, with a hat on {o}.' : 'Set up in the shade, with a hat and sunscreen on {o}.'],
        ['Before the nap', 'home', 'Feed in the shade, then head home.']],
        'Go early, before the strongest sun. Set up in the shade. Feed in the shade, then head home before the nap.')
      + pack([['diaper', 'Swim diapers', 'Most pools ask for one'], ['towel', 'A hooded towel', 'For warming up after a dip'], m >= 6 ? ['shield', 'Sunscreen', ''] : null])
      + ifs([
        ['snow', 'Shivering or blue lips', 'Out of the water. Dry and wrap {o} up.'],
        ['thermo', 'Flushed and fussy', 'Move to the shade and offer a feed.']],
        'If the baby shivers or their lips turn blue, take them out and wrap them up. If flushed and fussy, move to the shade and feed.')
      + good([['hand', 'Hot sand and decks', 'They can burn little feet. Keep shoes or a blanket handy.']]));

    if (id === 'weather') {
      const view = weatherView || season();
      const seg = `<div class="hub-seg oa-seg" role="tablist">${[['hot', 'Hot days'], ['cold', 'Cold days']].map(([k, t]) => `<button role="tab" aria-selected="${view === k}" class="${view === k ? 'is-on' : ''}" onclick="oaWeather('${k}')">${t}</button>`).join('')}</div>`;
      const hot = (SHOW() ? `<h2 class="hub-h2">${F('In the stroller')}</h2>` + beforeAfter(
          [PH('shade-before'), 'A stroller on a sunny path with a blanket draped over the front', 'Blanket over it', ['Traps the heat', 50, 50, 'b']],
          [PH('shade-after'), 'The same stroller in the shade of a tree, canopy forward, baby in a sun hat', 'Canopy and shade', null],
          [['sun', 'Canopy forward, in the shade', 'Air can still flow through'], ['towel', 'Never a blanket over the top', 'Even a thin one makes it hot inside']]) : '') + `<h2 class="hub-h2">${F('What to do')}</h2>` + steps([['clock', 'Go out early or late', 'When it’s cooler out'], m < 6 ? ['sun', 'Shade, not sunscreen', 'If there’s no shade, a little on {p} face is OK'] : ['sun', 'Sunscreen', 'SPF 30 or more, every 2 hours'], ['bottle', 'Keep {o} hydrated', !eats() ? 'With extra milk feeds' : 'With extra milk feeds and sips of water'], ['car', 'Cool the car first', 'Then touch the car seat buckles: they can burn']], 'Go out early or late, keep {o} in the shade, keep {o} hydrated with extra milk feeds, and cool the car first.')
        + good([['thermo', 'How hot is too hot?', 'When the heat index is 90°F or more, keep outings short or stay in.'], m >= 2 ? ['leaf', 'Bug spray, from 2 months', 'Up to 30% DEET, or picaridin. Spray your hands, then rub it on {p} skin, not {p} hands.'] : ['leaf', 'Bug spray, from 2 months', 'Not yet. Until then, use netting over the stroller.'], ['fridge', 'Milk on hot days', 'Keep it in a cooler with ice packs, never in a hot car.']])
        + calls(['Call your pediatrician', 'Any sunburn, or fewer wet diapers than usual.'], ['Call 911', 'Hot to the touch and floppy or hard to wake.']);
      const coldSeat = `<h2 class="hub-h2">${F('In the car seat')}</h2>` + beforeAfter(
          [PH('cold-before'), 'A baby in a rear-facing car seat wearing a puffy snowsuit, the straps loose on top of it', 'Puffy coat', ['Straps loose', 27, 56, 'r']],
          [PH('cold-after'), 'The same baby in thin layers, harness snug and buckled, with a blanket over the legs on top of it', 'Blanket on top', ['Harness snug', 27, 56, 'r']],
          [['shirt', 'Coat off before you buckle', 'A puffy coat squashes in a crash, leaving the straps too loose'], ['towel', 'Then a blanket or coat on top', 'Over the buckled straps, not under']])
        + `<h2 class="hub-h2">${F('What to do')}</h2>` + steps([['clock', 'Warm up the car first', 'Before you buckle {o} in'], ['shirt', 'One more layer on walks', 'Plus a hat and mittens'], ['hand', 'Check if {s’s} warm enough', 'Feel {p} chest. Cold hands are normal']], 'Warm up the car first. On walks, one more layer than you. Feel {p} chest to check {s’s} warm enough.');
      const cold = SHOW() ? coldSeat + good([['snow', 'Very cold or windy?', 'Keep walks short, or stay in.'], ['carrier', 'In a carrier', 'Your coat can go over you both, with {p} face uncovered.'], ['home', 'Once you’re somewhere warm', 'Take off {p} hat and extra layers, so {s} {don’t|doesn’t} overheat.']])
        + calls(['Call your pediatrician', 'Skin that’s pale, gray or blistered after being out in the cold.'], ['Call 911', 'Cold to the touch and floppy or hard to wake.']) : `<h2 class="hub-h2">${F('What to do')}</h2>` + steps([['clock', 'Warm up the car first', 'Before you buckle {o} in'], ['car', 'In the car seat', 'Thin layers, then a blanket over the buckled straps'], ['shirt', 'One more layer on walks', 'Plus a hat and mittens'], ['hand', 'Check if {s’s} warm enough', 'Feel {p} chest. Cold hands are normal']], 'Warm up the car first. In the car seat, thin layers with a blanket over the buckled straps. On walks, one more layer than you. Feel {p} chest to check {s’s} warm enough.')
        + good([['snow', 'Very cold or windy?', 'Keep walks short, or stay in.'], ['carrier', 'In a carrier', 'Your coat can go over you both, with {p} face uncovered.'], ['home', 'Once you’re somewhere warm', 'Take off {p} hat and extra layers, so {s} {don’t|doesn’t} overheat.']])
        + calls(['Call your pediatrician', 'Skin that’s pale, gray or blistered after being out in the cold.'], ['Call 911', 'Cold to the touch and floppy or hard to wake.']);
      return sub(view, 'Hot and cold days', view === 'hot' ? 'Babies heat up faster than you do' : 'Babies lose heat faster than you do', view === 'hot' ? 'Timing and shade do most of the work.' : 'Most of the work happens before you head out.',
        seg + (view === 'hot' ? hot : cold));
    }

    // Car seat: one page from birth past the first birthday. Next car seat and rear-facing after 1 live here now.
    if (id === 'car' || id === 'bigger' || id === 'after1') {
      // One page for the whole first year and beyond: no stages, so the seat-by-seat path shows from day one,
      // and Good to know holds what's true at any age. The home's "Coming up" card points back here when the limits matter.
      // Nov 19: installing and the harness fit live in Safety; this page keeps which seat, when, and seats away from home.
      return sub('gear', 'Your gear', 'Rear-facing, for as long as the seat allows', 'It protects {p} head and neck best. Here’s which seat comes when, and car seats on the go.',
        (SHOW() ? photoSteps('Which seat, and when', [[PH('seat-infant'), 'An infant car seat with a carry handle', 'From birth', 'An infant seat, rear-facing'], [PH('seat-convertible'), 'A bigger convertible car seat', 'Outgrows it', 'A convertible seat, still rear-facing'], [PH('seat-forward'), 'A convertible car seat set up forward-facing', 'Much later', 'Forward-facing, often well past age 2']])
          + `<p class="oa-psteps-note">${F('Move up when the seat’s label says, not by age: its height and weight limits are on a sticker on the seat.')}</p>` : '') + (SHOW() ? '' : timeline('Which seat, and when', [['From birth', 'car', 'An infant seat, rear-facing.'], ['Outgrows it', 'sit', 'A convertible seat, still rear-facing. The height and weight limits are on the seat’s label.'], ['Much later', 'stand', 'Forward-facing only after the seat’s rear-facing limits, often well past age 2.']], 'An infant seat rear-facing from birth, a convertible seat still rear-facing once the infant seat’s height or weight limit is reached, and forward-facing only after its rear-facing limits, often well past age 2.'))
        + good([['road', 'Taxis and other people’s cars', 'Bring {p} car seat. Most can be installed with just the seat belt.'], ['notepad', 'Only what came with it', 'No add-on inserts or head supports, and secondhand only if you know its history.'], ['steth', 'A free check', 'A certified car seat technician can check your install, usually for free.']])
        + `<h2 class="hub-h2">${F('Installing it')}</h2><div class="hub-list"><button class="hub-row oa-row" style="--hl-bg:${GEAR_C.car[0]};--hl-ink:${GEAR_C.car[1]}" onclick="openPage('chg:Safety:d:step:seat')"><span class="oa-dot">${hubArt('car', CAT)}</span><span class="hub-row-copy"><b>${F('Install it and check the fit')}</b><small>${F('Step by step, in Safety')}</small></span><span class="hub-chev" aria-hidden="true">›</span></button></div>`);
    }

    // Carrier and stroller follow Car seat: the same page at every age, with how it changes shown as a path from day one.
    if (id === 'carry') return sub('gear', 'Your gear', 'In a carrier, keep {p} face in view', 'A quick check every time keeps {o} breathing easy.',
      (SHOW() ? `<h2 class="hub-h2">${F('The quick check')}</h2>` + photoCard(PH('carrier'), 'A baby facing in on a parent’s chest in a soft carrier, face fully visible, chin up, knees bent in an M shape', [['Face in view', 63, 30, 'r'], ['Knees up', 70, 74, 'l']],
          [['eye', 'Face in view', 'Close enough to kiss, above the fabric'], ['mouth', 'Chin off {p} chest', 'So {s} can breathe easily'], ['carrier', 'Knees up in an M', 'Higher than {p} bottom, thighs supported'], ['back', 'Back supported', 'Snug, no slumping when you lean']])
        : hubFigure('carrier', CAT, 'In a carrier: face visible and close enough to kiss, chin off the chest, knees up in an M shape, back supported.'))
      + (SHOW() ? photoSteps('Ways to carry, as {s} {grow|grows}', [[PH('carry-newborn'), 'A newborn facing in on a parent’s chest, face turned to the side', 'From birth', 'Facing in'], [PH('carry-out'), 'A baby facing out in a carrier, head held steady', 'Head steady', 'Facing out, for short awake times'], [PH('carry-back'), 'An older baby carried on a parent’s back', 'Sits steadily', 'On your back']])
          + `<p class="oa-psteps-note">${F('Each within your carrier’s own limits. Its instructions say when.')}</p>` : '') + (SHOW() ? '' : timeline('Ways to carry, as {s} {grow|grows}', [['From birth', 'carrier', 'Facing in, face above the fabric.'], ['Head steady', 'eye', 'Facing out, for short awake times, within the carrier’s limits.'], ['Sits steadily', 'back', 'On your back, within the carrier’s limits.']], 'Facing in from birth. Facing out once the head is steady, for short awake times, within the carrier’s limits. On your back once sitting steadily.'))
      + good([SHOW() ? null : ['hand', 'Snug enough', 'When you lean forward, {s} {stay|stays} against you without slumping.'], ['moon', 'Asleep in the carrier', 'Move {o} to a flat bed when you can.'], ['cup', 'Away from the stove', 'And from hot drinks, while {s’s} in the carrier.']]));

    if (id === 'stroller') return sub('gear', 'Your gear', 'Harness on and brakes set, every outing', 'A quick check each outing keeps {o} snug and the stroller steady.',
      (SHOW() ? `<h2 class="hub-h2">${F('The quick check')}</h2>` + photoCard(PH('stroller'), 'A baby reclined in a stroller in a park, harness buckled, canopy open for shade', [['Harness buckled', 60, 64, 'r'], ['Canopy for shade', 50, 12, 'b']],
          [['shield', 'Harness on, every time', 'Even for a quick trip'], ['hand', 'Brakes on when you stop', 'Even on flat ground'], ['bag', 'No bags on the handles', 'They can tip the stroller back'], ['sun', 'Shade from the canopy', 'Pull it forward on sunny days']])
        : hubFigure('stroller', CAT, 'Harness on every time, brakes on when you stop, no bags on the handles and no blanket over the top.'))
      + timeline('Lying back, then sitting up', [['From birth', 'stroller', 'Lying back, or with the infant car seat clicked on.'], ['Sits steadily', 'back', 'Sitting up, if the stroller’s instructions allow it.']], 'Lying back from birth, or with the infant car seat clicked on. Sitting up once the baby sits steadily, if the stroller allows it.')
      + good([['car', 'A car seat on the frame', 'Listen for the click, then tug to check it’s locked on.'], ['hand', 'On a bus or train', 'Brakes on and a hand on the stroller while it moves.']]));

    if (id === 'bag') return sub('gear', 'Your gear', 'Packing the diaper bag', 'Everything Maya needs for a few hours out, packed for how {s} {is} fed.',
      (SHOW() ? `<figure class="oa-flatlay"><img src="${PH('bag-flatlay')}" alt="The everyday diaper bag laid out: diapers, wipes, a changing pad, a spare outfit, burp cloths, a pacifier, a hat and a layer" loading="lazy"></figure>` : '') + bagList(m) + good([fm && ['clock', 'Formula you’ve made up', 'Use it within 2 hours of mixing or 1 hour of starting the feed, whichever comes first.'], bf && pumps() && ['snow', 'Pumped milk', 'Keeps 4 hours at room temperature, or a day in a cooler with ice packs. Once a feed starts, use it within 2 hours.']]));

    if (id === 'sick') return detail('abroad');
    if (id === 'snacks') return detail('errands');
    return null;
  }

  /* ---------- Outings v3 (Nov 20): pick the situation, then see only what applies ----------
     Her review: keep the six photo destinations, quiet everything under them; situation chips inside a page
     (Around town: Walk / Store / Restaurant; Pool or beach: Pool / Beach); one labeled photo as the main thing;
     "One thing to know" said once; plain headers (icon + name + one helpful line, no second photo);
     only low-priority extras (packing) fold away; rows say the fix, they don't open more pages.
     window.__oaOld = true still shows the earlier version. */
  const view3 = {};
  window.oaView = (id, k) => { view3[id] = k; const y = scrollY; render(); scrollTo(0, y); };
  const TILE3 = TILE_PHOTO_ALL;
  // Dec 20 (Yarden: Outings polish): every top card has a short label naming where you are, like the rest of the guide
  const OA3_EYE = { 'Diaper bag': 'Before you head out', 'Your gear': 'Before you head out', 'Car seat': 'Your gear', 'Carrier': 'Your gear', 'Stroller': 'Your gear', 'Flying': 'In more detail', 'Going abroad': 'In more detail', 'Pool or beach': 'In more detail' };
  function page3(key, icon, title, lead, inner) {
    const c = PAL.gear;   // Nov 24: every Outings detail page wears the guide's peach, like Car seat (tiles keep their own colors)
    return `<div class="quiet-category hub-page hub-detail oa3" data-overview="${CAT}" data-ss="1" data-oa-page="${key}" style="${yearTheme(CAT)};--ss-bg:${c[0]};--ss-ink:${c[1]}">${detailPageTop(CAT)}`
      + `<header class="oa3-head"><span class="oa3-head-ic">${hubArt(icon, CAT)}</span><div>${OA3_EYE[title] ? `<small class="oa3-eye">${F(OA3_EYE[title])}</small>` : ''}<h1>${F(title)}</h1>${lead ? `<p>${F(lead)}</p>` : ''}</div></header>` + inner + `</div>`;
  }
  const chips3 = (id, opts, view) => `<div class="hub-seg oa-seg oa3-chips" role="tablist">${opts.map(([k, t]) => `<button role="tab" aria-selected="${view === k}" class="${view === k ? 'is-on' : ''}" onclick="oaView('${id}','${k}')">${F(t)}</button>`).join('')}</div>`;
  const one3 = text => `<section class="oa3-one"><span class="oa3-one-ic">${hubArt('idea', CAT)}</span><div><small>${F('One thing to know')}</small><b>${F(text)}</b></div></section>`;
  const fold3 = (icon, title, inner) => inner ? `<details class="oa3-fold"><summary><span class="hub-dot">${hubArt(icon, CAT)}</span><b>${F(title)}</b><i aria-hidden="true"></i></summary><div class="oa3-fold-body">${inner}</div></details>` : '';
  const plainRows = items => { const it = items.filter(Boolean); return it.length ? `<div class="hub-list">${it.map(([icon, title, s]) => H().row({ icon, cat: CAT, title, sub: s })).join('')}</div>` : ''; };
  const fig3 = (src, alt, pins) => `<section class="oa-photo-card oa3-fig"><figure class="oa-photo"><img src="${PH(src)}" alt="${F(alt)}" loading="lazy">${pinsHtml(pins)}</figure></section>`;

  // Nov 22 (Yarden's inspiration): a real photo of this month's change in the top card, like the other guides.
    // The button names what the photo shows (Yarden's inspiration: "See cart & store tips").
  const HERO_CTA = { 0: 'Plan a first walk', 2: 'Plan a longer trip', 4: 'See the carrier guide', 6: 'See cart and store tips', 9: 'See which seat comes next', 12: 'See why it matters' };
  const HERO_PH = { 0: 'town', 2: 'road', 4: 'carry-out', 6: 'hero-cart', 9: 'car-head', 12: 'car-head' };
  function home3() {
    const m = ageNow(), h = H(), n = nowFor(m), nx = nextFor(m);
    Object.keys(phaseView).forEach(k => delete phaseView[k]); Object.keys(view3).forEach(k => delete view3[k]);
    // Dec 1 (Yarden's mockup): the words on the left and the photo on the right, so the top card is shorter.
    const hp = HERO_PH[n[0]];
    let b = `<header class="hub-hero oa-hero oa3-hero oa4-hero${hp ? ' has-photo' : ''}"><div class="oa4-hero-txt"><p class="hub-eyebrow">${F(m < 1 ? 'In the first weeks' : `At ${m} ${m === 1 ? 'month' : 'months'}`)}</p><h1>${F(n[1])}</h1><p class="hub-lead">${F(n[2])}</p></div>${hp ? `<figure class="oa3-hero-photo oa4-hero-photo"><img src="${PH(hp)}" alt=""></figure>` : ''}<button class="cc-hero-go oa-hero-go oa3-hero-cta" onclick="${open(n[3])}">${F(HERO_CTA[n[0]] || 'See the guide')} →</button></header>`;
    // Nov 22 (Yarden's inspiration): with a photo in the top card, the places are icon tiles, so the page has one photo.
    const GLOBE = '<svg viewBox="-2 -2 28 28" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.6 5.3 3.6 8.5s-1 6.1-3.6 8.5c-2.6-2.4-3.6-5.3-3.6-8.5s1-6.1 3.6-8.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
    const WAVES = '<svg viewBox="-2 -2 28 28" aria-hidden="true"><path d="M3 10c1.5 0 1.5-1.5 3-1.5S7.5 10 9 10s1.5-1.5 3-1.5S13.5 10 15 10s1.5-1.5 3-1.5S19.5 10 21 10M3 15c1.5 0 1.5-1.5 3-1.5S7.5 15 9 15s1.5-1.5 3-1.5S13.5 15 15 15s1.5-1.5 3-1.5S19.5 15 21 15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
    const ICON3 = { errands: hubArt('stroller', CAT), road: hubArt('car', CAT), fly: hubArt('plane', CAT), away: hubArt('crib', CAT), abroad: GLOBE, water: WAVES };
    const SUB3 = { errands: 'Walks and stores', road: 'Stops and naps', fly: 'Airport and plane', away: 'Sleep and setup', abroad: 'Passport and shots', water: 'Sun and water' };
    b += `<h2 class="hub-h2">${F('Tips for wherever you’re going')}</h2><div class="oa3-places is-icons">${PLACES.map(([id, label]) => `<button class="oa3-place" onclick="${open(id)}"><span class="oa3-place-ic" style="background:${PAL[id][0]}">${ICON3[id]}</span><b>${F(label)}</b><small>${F(SUB3[id])}</small></button>`).join('')}</div>`;
    const k = season();
    // Dec 1 (Yarden's mockup): the trip list, gear and weather together under "Get ready to go", the trip list first with its photo.
    b += `<h2 class="hub-h2">${F('Get ready to go')}</h2>`
      + `<button class="oa4-trip" onclick="oaTripOpen()"><img src="assets/outings/trip-bag-cut2.png" alt=""><span><b>${F('Trip packing list')}</b><small>${F('One checklist, tailored to your trip.')}</small></span><i aria-hidden="true">›</i></button>`
      + `<div class="hub-list oa3-more oa4-ready">`
      // Nov 22: like the place tiles (and Health's rows), Outings orange icons on the background of the page each row opens.
      + h.row({ icon: 'bag', cat: CAT, title: 'Your gear', sub: 'Car seat, stroller, carrier and diaper bag', onclick: open('gear') }).replace('<span class="hub-dot">', `<span class="hub-dot" style="background:${PAL.gear[0]}">`)
      + h.row({ icon: k === 'hot' ? 'sun' : 'snow', cat: CAT, title: 'Hot and cold days', sub: 'What to wear and what to watch for', onclick: open('weather') }).replace('<span class="hub-dot">', `<span class="hub-dot" style="background:${PAL[k][0]}">`)
      + `</div>`;
    if (nx) b += h.next(`Next · around ${nx[0]} months`, nx[1], open(nx[3]), '', { 2: 'Plan a first long drive or flight around feeds.', 4: 'Check your carrier’s limits before facing out.', 6: 'Once {s} {sit|sits} steadily, strapped into the cart’s own seat.', 9: 'Check the height and weight sticker on the car seat.', 12: 'Check the seat’s rear-facing limits on its label.' }[nx[0]] || '');
    return `<div class="quiet-category hub-page" data-overview="${CAT}" style="${yearTheme(CAT)}">${monthlyPageHeader(CAT)}${b}</div>`;
  }

  function bagList3(m) {
    const items = bagItems(m), have = bagGet(), on = items.filter(i => have.includes(i[1])).length;
    const G = [['Essentials', ['diapers', 'wipes', 'clothes', 'sanitizer']], ['Feeding', ['pump', 'pumped', 'cover', 'formula', 'bottles', 'burp', 'snacks', 'cup']], ['Extras', ['pacifier', 'hat', 'layer']]];
    // Nov 28 (Yarden): the same checklist style as Safety and Going abroad, one row per item, in its three groups.
    const gs = G.map(([label, keys]) => [label, items.filter(i => keys.includes(i[1]))]).filter(([, g]) => g.length);
    return chkHead('What to pack', on, items.length, 'oaBagReset()').replace(' done<', ' packed<')
      + gs.map(([label, g]) => `<p class="oa3-group">${F(label)}</p>` + chkCard(g.map(([icon, , t, sub]) => [icon, t, sub || '']), i => have.includes(g[i][1]), i => `oaBagToggle('${g[i][1]}')`)).join('');
  }

  // Nov 30 (tester: "more comprehensive packing lists for travel would be helpful"): one full packing list for any trip
  // away overnight, grouped the way you'd pack, and fitted to the baby's age and how {s’s} fed. Ticks stay on this phone.
  const TRIP_KEY = 'ahead-oa-trippack';
  // Nov 30 (Yarden): how many nights decides how many outfits, pajamas and diapers to pack.
  const tripNights = () => { try { return Math.max(1, Math.min(7, Number(localStorage.getItem('ahead-oa-tripnights')) || 3)); } catch (e) { return 3; } };
  window.oaTripNights = n => { try { localStorage.setItem('ahead-oa-tripnights', String(n)); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  // Nov 30 (Yarden: "going abroad and staying away, how does the packing list work?"): one list, with an Abroad switch
  // that adds travel documents and the few things that are hard to find abroad. Going abroad opens it switched on.
  const tripAbroad = () => { try { return localStorage.getItem('ahead-oa-tripabroad') === '1'; } catch (e) { return false; } };
  window.oaTripAbroad = v => { try { localStorage.setItem('ahead-oa-tripabroad', v ? '1' : '0'); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  window.oaTripOpen = abroad => { if (abroad != null) try { localStorage.setItem('ahead-oa-tripabroad', abroad ? '1' : '0'); } catch (e) {} openPage('chg:' + CAT + ':d:tripbag'); };
  // Dec 1 (Yarden's mockup): how you're getting there, and anything else (abroad, pool or beach), shape the list.
  const tripLS = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const tripMode = () => tripLS('ahead-oa-tripmode', 'drive'), tripBeach = () => tripLS('ahead-oa-tripbeach', '0') === '1';
  window.oaTripSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  const tripOn = () => { try { return JSON.parse(localStorage.getItem(TRIP_KEY)) || []; } catch (e) { return []; } };
  window.oaTripTick = k => { let on = tripOn(); on = on.includes(k) ? on.filter(x => x !== k) : on.concat(k); try { localStorage.setItem(TRIP_KEY, JSON.stringify(on)); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  // Dec 1 (Yarden): "Uncheck all", with Undo so a slip doesn't lose the packing.
  window.oaTripReset = () => { let prev = null; try { prev = localStorage.getItem(TRIP_KEY); localStorage.removeItem(TRIP_KEY); } catch (e) {} window.__oaTripPrev = prev; const y = scrollY; render(); scrollTo(0, y);
    if (prev && typeof hubToast === 'function') hubToast('Everything unchecked', 'Your list is ready to pack again.', ['Undo', 'oaTripUndo()']); };
  window.oaTripUndo = () => { try { if (window.__oaTripPrev) localStorage.setItem(TRIP_KEY, window.__oaTripPrev); } catch (e) {} document.querySelectorAll('.hub-toast').forEach(t => t.remove()); const y = scrollY; render(); scrollTo(0, y); };
  // Dec 1 (Yarden): the questions first; the list appears once they're answered, with Edit to change them.
  let tripEditing = false;
  const tripMade = () => { try { return localStorage.getItem('ahead-oa-tripmade') === '1'; } catch (e) { return false; } };
  window.oaTripMake = () => { try { localStorage.setItem('ahead-oa-tripmade', '1'); } catch (e) {} tripEditing = false; render(); const l = document.querySelector('#main .oa-tlist'); if (l) scrollTo(0, Math.max(0, l.getBoundingClientRect().top + scrollY - 70)); };
  window.oaTripEdit = () => { tripEditing = true; render(); const q = document.querySelector('#main .oa-tnights'); if (q) scrollTo(0, Math.max(0, q.getBoundingClientRect().top + scrollY - 70)); };
  const tripFold = {};
  window.oaTripFold = (label, open) => { tripFold[label] = open; };
  function tripGroups() {
    const m = ageNow(), bf = nursing(), fm = formula(), nurses = bf && how() !== 'Pumping' && how() !== 'Stored', bottles = fm || pumps();
    const perDay = m < 1 ? '10–12' : m < 6 ? '8–10' : '6–8';
    return [
      ['Sleep', [['crib', 'pyard', 'A play yard or travel crib', 'Unless the place has a safe crib. Ask ahead'], ['home', 'sheet', 'Its own fitted sheet', 'Only the one made for it'], ['sack', 'sacks', m < 3 ? 'Two sleep sacks or swaddles' : 'Two sleep sacks', 'One to wear, one spare'], ['music', 'noise', 'White noise', 'A small machine, or an app'], ['idea', 'light', 'A night light', 'For feeds in a dark, new room'], ['pacifier', 'paci', 'Pacifiers, if {s} {use|uses} one', 'A spare or two']]],
      ['Feeding', [nurses ? ['heart', 'nurse', 'Anything that makes nursing easier', 'A cover or pillow, if you use one'] : null,
        bottles ? ['bottle', 'bottles', 'Bottles', 'One for each feed in a day, plus two'] : null,
        fm ? ['bowl', 'formula', 'Formula, measured out', 'More than you think, in case of delays'] : null,
        bf && pumping() ? ['plug', 'pump', 'Your pump, parts and charger', 'Plus milk storage bags'] : null,
        pumps() && bf ? ['snow', 'cooler', 'A cooler bag and ice packs', 'For pumped milk on the way'] : null,
        bottles ? ['soap', 'wash', 'Bottle brush and dish soap', 'A small travel size'] : null,
        ['towel', 'burp', 'Burp cloths and bibs', 'A few of each'],
        eats() ? ['avocado', 'snacks', 'Food and snacks {s} already {eat|eats}', 'Pouches, crackers, soft fruit'] : null,
        eats() ? ['cup', 'cup', 'A cup, spoon and bowl', '{P} own, for water and meals'] : null,
        eats() ? ['highchair', 'seat', 'A travel high chair or booster', 'If there won’t be one'] : null]],
      ['Diapers and bath', [['diaper', 'diapers', `Diapers: about ${perDay} a day`, 'Plus a day’s worth extra'], ['hand', 'wipes', 'Wipes, diaper cream and a changing pad', 'Plus bags for dirty diapers and wet clothes'], ['bath', 'bathwash', 'A gentle wash and a soft towel', 'Hotel towels can be rough']]],
      ['Clothes', [['folded', 'outfits', 'An outfit a day, plus two', 'Blowouts happen'], ['moon', 'pjs', 'Pajamas', 'One for each night, plus one'], ['shirt', 'hat', season() === 'cold' ? 'A warm hat, socks and a jacket' : 'A sun hat and light layers', 'For the weather where you’re going'], ['person', 'spare', 'A spare top for you', 'In your carry-on or car bag']]],
      ['Health', [['thermo', 'thermo', 'A thermometer', 'One you know how to use'], ['drop', 'meds', m >= 3 ? 'Fever medicine your pediatrician OK’d' : 'Your pediatrician’s number', m >= 3 ? 'With its own syringe or dropper' : 'Any fever under 3 months means calling right away'], ['nose', 'saline', 'Saline drops and a nasal bulb', 'For a stuffy nose'], tripAbroad() ? ['drop', 'ors', 'Rehydration salts', 'Ask your pediatrician which kind'] : null, ['nail', 'nails', 'Nail file or clippers', ''], m >= 6 && !tripBeach() ? ['sun', 'sunscreen', 'Baby sunscreen', 'SPF 30 or more'] : null, ['notepad', 'docs', 'Insurance card and any prescriptions', 'And proof of age, if you’re flying']]],
      tripAbroad() ? ['Travel documents', [['notepad', 'passport', '{P} passport', 'And yours, valid for 6 months past the trip'], ['notepad', 'birthcert', 'A copy of {p} birth certificate', 'Some borders ask for it'],
        ['person', 'consent', 'A consent letter, if one parent is traveling', 'Signed by the other parent, often notarized'], ['shield', 'travelins', 'Travel insurance that covers {o}', 'And your insurance cards'],
        ['plug', 'adapter', 'A plug adapter', 'For the white noise machine' + (pumping() && nursing() ? ' and pump' : '')]]] : null,
      tripMode() === 'fly' ? ['Flight essentials', [['notepad', 'ids', 'Boarding passes, and ID for you', tripAbroad() ? '{P} passport is in Travel documents' : 'Some airlines ask for a birth certificate for a lap baby'],
        ['bottle', 'takeoff', nursing() && !formula() ? 'Nurse at takeoff and landing' : 'A bottle or pacifier for takeoff and landing', 'Sucking helps {p} ears'],
        ['folded', 'carryon', 'A change of clothes for both of you', 'In your carry-on'], ['diaper', 'delays', 'Extra diapers and feeds for delays', 'Enough for the trip plus a few hours'],
        ['car', 'faa', 'Car seat with an FAA label, or a gate-check bag', 'The safest place is {p} own seat'], ['stroller', 'gatecheck', 'A gate-check bag for the stroller', '']]] : null,
      tripMode() === 'drive' ? ['Driving essentials', [['car', 'seatcheck', 'Car seat installed and checked', 'Snug harness, chest clip at armpit level'], ['sun', 'shades', 'Window sun shades', ''],
        ['clock', 'stops', 'Plan a stop every 2 hours', 'Out of the seat for feeds and changes'], ['snow', 'coolerd', 'A cooler for bottles and food', ''], ['toy', 'reach', 'Toys you can hand back', 'Soft ones only in the car']]] : null,
      tripBeach() ? ['Pool or beach', [['duck', 'swim', 'Swim diapers', 'A few, they’re single use'], ['shirt', 'sunhat', 'A sun hat and a light long-sleeve layer', ''],
        ['sun', 'shade', 'A beach tent or umbrella', 'Shade is best under 6 months'], ageNow() >= 6 ? ['drop', 'sunscreen', 'Baby sunscreen, SPF 30+', 'Reapply every 2 hours'] : ['drop', 'sunscreen', 'Sunscreen only on small spots, if no shade', 'Under 6 months, shade and clothing first'],
        ['towel', 'towels', 'Two towels and a dry outfit', '']]] : null,
      ['Out and about', [['car', 'carseat', '{P} car seat', 'Or a confirmed rental seat'], ['stroller', 'stroller', 'Stroller or carrier', 'Or both'], ['toy', 'toys', 'A few favorite toys and books', 'Something new helps on travel days'], m >= 4 ? ['ring', 'teether', 'A teether', ''] : null, ['bag', 'diaperbag', 'The everyday diaper bag', 'Packed for the trip there']]]
    ].filter(Boolean).map(([t, g]) => [t, g.filter(Boolean), { Sleep: 'crib', Feeding: 'bottle', 'Diapers and bath': 'diaper', Clothes: 'folded', Health: 'thermo', 'Out and about': 'stroller' }[t] || 'bag']);
  }
  // Nov 30 (Yarden's mockup): a progress card, then one card per group (colored icon, count, what's in it), all folded.
  // "Mark items as packed" opens the next group with things left. Extras holds the nice-to-haves.
  const TRIP_META = {
    Sleep: ['crib', '#fbe4ec', '#9b4766', 'A safe, familiar setup for good sleep.'],
    Feeding: ['bottle', '#fdf0d6', '#a87516', 'Bottles, food and feeding supplies.'],
    'Diapers and bath': ['diaper', '#e3f2e6', '#356651', 'Diapers, wipes and the basics for cleanup.'],
    Clothes: ['folded', '#efeafb', '#6a5cc0', 'Comfortable, weather-ready outfits.'],
    Health: ['thermo', '#fbe4ec', '#9b4766', 'A few essentials, just in case.'],
    'Out and about': ['car', '#e3edfb', '#46638c', 'For travel days and getting around.'],
    'Travel documents': ['notepad', '#fde9dd', '#8a4b2c', 'Papers and plugs for crossing a border.'],
    'Flight essentials': ['plane', '#fde9dd', '#8a4b2c', ''], 'Driving essentials': ['car', '#fde9dd', '#8a4b2c', ''], 'Pool or beach': ['sun', '#fde9dd', '#8a4b2c', ''],
    Extras: ['star', '#fdf3d6', '#a87516', 'Nice to have, depending on your trip.']
  };
  const EXTRA_KEYS = ['saline', 'nails', 'teether'];
  window.oaTripNext = function () {
    const gs = tripGroups2(), on = tripOn(), next = gs.find(([, g]) => g.some(x => !on.includes(x[1])));
    if (!next) return; Object.keys(tripFold).forEach(k => { tripFold[k] = false; }); tripFold[next[0]] = true;
    render(); const el = document.querySelector(`.oa-tg[data-g="${next[0]}"]`); if (el) { el.open = true; el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  };
  function tripGroups2() {
    const gs = tripGroups().map(([t, g]) => [t, g.filter(x => !EXTRA_KEYS.includes(x[1]))]);
    const extras = tripGroups().flatMap(([, g]) => g).filter(x => EXTRA_KEYS.includes(x[1]));
    // Abroad, the papers come first: forgetting them is the one thing that can't be fixed there.
    return gs.concat(extras.length ? [['Extras', extras]] : []).filter(([, g]) => g.length).sort((x, y) => (y[0] === 'Travel documents') - (x[0] === 'Travel documents'));
  }
  // Nov 30 (Yarden's second mockup): one compact row per group (icon, name, count), folded; open, a plain checklist.
  const tripCount = () => { const n = tripNights(), m = typeof actualMonth === 'function' ? actualMonth() : 6, per = m < 1 ? 11 : m < 6 ? 9 : 7;
    const ab = tripAbroad(), long = n >= 7;
    return { diapers: long ? `Diapers for 3 days (about ${per * 3}), then buy more there` : `Diapers (about ${per * (n + 2)}: ${n + 1} days, plus a spare day)`,
      wipes: long ? 'Wipes and cream for 3 days, plus a changing pad' : undefined, outfits: long ? 'A week of outfits, and plan a laundry day' : `${n + 3} outfits (one a day, plus two)`, pjs: long ? 'Four pajamas, and plan a laundry day' : `${n + 1} pajamas (one a night, plus one)`,
      formula: ab ? 'Formula for the whole trip: {p} brand may be hard to find there' : long ? 'Formula for 3 days, then buy {p} brand there' : `Formula for ${n + 1} days, plus extra`, sacks: m < 3 ? 'Two sleep sacks or swaddles (one to wear, one spare)' : 'Two sleep sacks (one to wear, one spare)' }; };
  const TRIP_SHORT = { pyard: 'Travel crib or play yard', sheet: 'Fitted sheet (only the one made for it)', noise: 'White noise (machine or app)', light: 'Night light', paci: 'Pacifier (if {s} {use|uses} one)',
    nurse: 'Nursing cover or pillow (if you use one)', bottles: 'Bottles (one per feed, plus two)', formula: 'Formula, measured out, plus extra', pump: 'Pump, parts and charger', cooler: 'Cooler bag and ice packs',
    wash: 'Bottle brush and dish soap', burp: 'Burp cloths and bibs', cup: 'Cup, spoon and bowl', seat: 'Travel high chair or booster', wipes: 'Wipes, cream and a changing pad',
    bathwash: 'Gentle wash and a soft towel', pjs: 'Pajamas, one per night plus one', saline: 'Saline drops and a nasal bulb', docs: 'Insurance card and prescriptions',
    carseat: 'Car seat (or a confirmed rental)', passport: 'Passports (valid 6+ months past the trip)', birthcert: 'Copy of {p} birth certificate', consent: 'Consent letter, if one parent is traveling', travelins: 'Travel insurance and insurance cards', adapter: 'Plug adapter', ors: 'Rehydration salts (ask which kind)', ids: 'Boarding passes and your ID', takeoff: nursing() && !formula() ? 'Nurse at takeoff and landing' : 'Bottle or pacifier for takeoff and landing', carryon: 'A change of clothes for both of you, in your carry-on', delays: 'Extra diapers and feeds for delays', faa: 'Car seat with an FAA label, or a gate-check bag', gatecheck: 'Gate-check bag for the stroller', seatcheck: 'Car seat installed and checked', shades: 'Window sun shades', stops: 'A stop every 2 hours', coolerd: 'Cooler for bottles and food', reach: 'Soft toys you can hand back', swim: 'Swim diapers', sunhat: 'Sun hat and a light long-sleeve layer', shade: 'Beach tent or umbrella', towels: 'Two towels and a dry outfit', toys: 'Favorite toys and books', diaperbag: 'The everyday diaper bag' };
  function tripPack() {
    const gs = tripGroups2(), all = gs.flatMap(([, g]) => g), on = tripOn().filter(k => all.some(x => x[1] === k));
    const pct = all.length ? Math.round(100 * on.length / all.length) : 0, cnt = tripCount(), nn = tripNights();
    const ab = tripAbroad();
    const mode = tripMode(), beach = tripBeach();
    const chk = (k, on, t) => `<button class="oa-tcheck${on ? ' is-on' : ''}" role="checkbox" aria-checked="${on}" onclick="oaTripSet('${k}', '${on ? 0 : 1}')"><i aria-hidden="true">✓</i>${F(t)}</button>`;
    const nights = `<section class="oa-tnights"><b>${F('How many nights?')}</b><div>${[1, 2, 3, 4, 5, 6, 7].map(n => `<button class="${n === nn ? 'is-on' : ''}" aria-pressed="${n === nn}" onclick="oaTripNights(${n})">${n === 7 ? '7+' : n}</button>`).join('')}</div>`
      + `<hr><b>${F('How are you getting there?')}</b><div class="oa-tmode">${[['drive', 'car', 'Driving'], ['fly', 'plane', 'Flying']].map(([k, ic, t]) => `<button class="${mode === k ? 'is-on' : ''}" aria-pressed="${mode === k}" onclick="oaTripSet('ahead-oa-tripmode', '${k}')">${hubArt(ic, CAT)}<span>${F(t)}</span></button>`).join('')}</div>`
      + `<hr><b>${F('Anything else?')}</b><small>${F('Select everything that applies.')}</small><div class="oa-tchecks">${chk('ahead-oa-tripabroad', ab, 'Going abroad')}${chk('ahead-oa-tripbeach', beach, 'Pool or beach')}</div></section>`;
    // Dec 1 (Yarden: make the list card nicer): a big count and percent, a thicker bar, Uncheck all tucked under it.
    const prog = `<section class="oa-tprog"><div class="oa-tprog-top"><b>${on.length}<small>${F(` of ${all.length} packed`)}</small></b><em>${pct}%</em></div><span class="oa-tbar"><i style="width:${Math.max(pct, on.length ? 3 : 0)}%"></i></span>${on.length ? `<button class="oa-tuncheck" onclick="oaTripReset()">${F('Uncheck all')}</button>` : ''}</section>`;
    const groups = gs.map(([label, g]) => { const [icon, bg, ink] = TRIP_META[label] || TRIP_META.Extras, n = g.filter(x => on.includes(x[1])).length, open = !!tripFold[label];
      return `<details class="oa-tg" data-g="${label}"${open ? ' open' : ''} ontoggle="oaTripFold('${label}', this.open)" style="--tg-bg:${bg};--tg-ink:${ink}"><summary><span class="oa-tg-ic">${hubArt(icon, CAT)}</span><b>${F(label)}</b><em>${n === g.length ? F('All packed') : F(`${n} of ${g.length}`)}</em><i aria-hidden="true"></i></summary>`
        + `<div class="oa-tg-list">${g.map(([, k, t]) => { const ok = on.includes(k); return `<button class="oa-tg-item${ok ? ' is-on' : ''}" role="checkbox" aria-checked="${ok}" onclick="oaTripTick('${k}')"><span>${F(cnt[k] || TRIP_SHORT[k] || t)}</span><i class="oa-tg-chk" aria-hidden="true">✓</i></button>`; }).join('')}</div></details>`; }).join('');
    const sub = [nn === 7 ? '7+ nights' : nn + (nn === 1 ? ' night' : ' nights'), mode === 'fly' ? 'Flying' : 'Driving', ab && 'Going abroad', beach && 'Pool or beach'].filter(Boolean).join(' · ');
    const made = tripMade(), asking = !made || tripEditing;
    const chips = [nn === 7 ? '7+ nights' : nn + (nn === 1 ? ' night' : ' nights'), mode === 'fly' ? 'Flying' : 'Driving', ab && 'Abroad', beach && 'Beach'].filter(Boolean);
    const listCard = `<section class="oa-tlist"><header class="has-edit oa-th2"><span class="oa-tl-ic">${hubArt('bag', CAT)}</span><b>${F('Maya’s packing list')}</b><span class="oa-tchips">${chips.map(c => `<i>${F(c)}</i>`).join('')}</span><button class="oa-tedit" onclick="oaTripEdit()" aria-label="${F('Edit trip details')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/></svg>${F('Edit')}</button></header>${prog}${groups}</section>`;
    const askCard = nights.replace(/<\/section>$/, `<button class="oa-tmake" onclick="oaTripMake()">${F(made ? 'Update my list' : 'Make my list')}</button></section>`);
    // Dec 1 (Yarden: the header "looks wrong and not designed"): the same peach and packed-bag cut-out as the Trip
    // packing list card on the Outings page, so tapping the card lands somewhere that looks like it.
    const head = `<header class="oa-thead2"><div><small>${F('Trip packing list')}</small><h1>${F('Pack for your trip')}</h1><p>${F(asking ? 'Answer three quick questions and get a list made for Maya.' : 'Tick things off as you pack.')}</p></div><img src="assets/outings/trip-bag-cut2.png" alt=""></header>`;
    return page3('tripbag', 'bag', 'Pack for your trip', 'Let’s get Maya ready for the adventure.', (asking ? askCard : listCard
      + one3('Pack the first night’s things on top: sleep sack, pajamas, a feed and diapers.')))
      .replace(/<header class="oa3-head">[\s\S]*?<\/header>/, head);
  }

  /* Dec 21 (Yarden's gear and trip mock, built in the Outings page system): the diaper bag and the trip list keep the
     logic above (items for how Maya is fed and her age, ticks kept on this phone, nights, flying, abroad, pool or beach,
     counts, Undo) and draw with the same cards as the rest of Outings. Top and closing cards come from
     js/outings-gear-trips-data.js (window.OAX_DATA, edited in design-src/outings-gear-trips). */
  const OI = k => (window.OAX_ICONS || {})[k] || '';
  const OT = ['#fde3d3', '#e9ecf6', '#f6ebe4'];
  const OX = k => (window.oaxText ? window.oaxText((window.OAX_DATA || {})[k] || '') : '');
  const ckRow = (icon, title, sub, on, tap, i) => `<button class="ck${on ? ' is-on' : ''}" role="checkbox" aria-checked="${on}" onclick="${tap}">`
    + (icon ? `<span class="ic" style="background:${OT[i % 3]}">${OI(icon)}</span>` : '')
    + `<span class="t"><b>${F(title)}</b>${sub ? `<small>${F(sub)}</small>` : ''}</span><i aria-hidden="true"></i></button>`;
  const dot = t => (t && !/[.?!]$/.test(t) ? t + '.' : t);
  const BAG_ICON = { diapers: 'diaper', wipes: 'wipes', clothes: 'shirt', sanitizer: 'hand', burp: 'cloth', pump: 'pump', pumped: 'bottle', cover: 'scarf',
    formula: 'tin', bottles: 'bottle2', snacks: 'bowl', cup: 'cup', pacifier: 'paci', hat: 'sun', layer: 'wind' };
  const BAG_SUB = { burp: 'Feeds out can get a little messy', snacks: 'Only foods {s} already {eat|eats}', cup: 'A few sips with {p} snacks' };
  window.oaBagHtml = function () {
    const items = bagItems(ageNow()), have = bagGet(), on = items.filter(i => have.includes(i[1])).length;
    const G = [['Lives in the bag', ['diapers', 'wipes', 'clothes', 'sanitizer']], ['Add as you leave', ['burp', 'pump', 'pumped', 'cover', 'formula', 'bottles', 'snacks', 'cup']], ['Extras', ['pacifier', 'hat', 'layer']]];
    const fed = feed() === 'Formula' ? 'formula' : feed() === 'Both' ? (pumps() ? 'pumped milk and formula' : 'nursing and formula') : pumps() ? 'pumped milk' : 'nursing';
    const pct = items.length ? Math.round(100 * on / items.length) : 0;
    const list = G.map(([label, keys]) => [label, items.filter(i => keys.includes(i[1]))]).filter(([, g]) => g.length)
      .map(([label, g]) => `<div class="gt-ckh">${F(label)}</div><div class="gt-ck">` + g.map(([, k, t, sub], i) => ckRow(BAG_ICON[k], t, dot(BAG_SUB[k] || sub), have.includes(k), `oaBagToggle('${k}')`, i)).join('') + '</div>').join('');
    const row = keys => items.filter(i => keys.includes(i[1])).map(([, k, t, sub], i) => ckRow(BAG_ICON[k], t, dot(BAG_SUB[k] || sub), have.includes(k), `oaBagToggle('${k}')`, i)).join('');
    const sec = (title, keys, top, end) => { const r = row(keys); return r ? `<section class="card"><h2>${F(title)}</h2>${top || ''}<div class="gt-ck">${r}</div>${end || ''}</section>` : ''; };
    return OX('bag-top')
      + sec('Leave these in the bag.', G[0][1], `<div class="gt-prog"><span>${F(`Packed for ${fed}${eats() ? ' and solids' : ''}`)}</span><b>${on} of ${items.length}</b></div><div class="gt-bar"><i style="width:${pct}%"></i></div>`)
      + sec('Add these on your way out.', G[1][1])
      + sec('Anything else today?', G[2][1], '', on ? `<button class="gt-clear" onclick="oaBagReset()">${F('Clear checks')}</button>` : '')
      + OX('bag-end') + `<button class="explore" onclick="openPage('chg:${CAT}:s:0')">${F('Explore other outings')} ›</button>`;
  };
  // Opening the list from a trip page sets it up for that trip.
  window.oaTripOpenFor = what => { try { if (what === 'fly') localStorage.setItem('ahead-oa-tripmode', 'fly'); if (what === 'abroad') localStorage.setItem('ahead-oa-tripabroad', '1'); if (what === 'water') localStorage.setItem('ahead-oa-tripbeach', '1'); } catch (e) {} openPage('chg:' + CAT + ':d:tripbag'); };
  const TRIP_ICON = { Sleep: 'moon', Feeding: 'bottle', 'Diapers and bath': 'diaper', Clothes: 'shirt', Health: 'therm', 'Travel documents': 'passport', 'Flight essentials': 'plane',
    'Driving essentials': 'car', 'Pool or beach': 'waves', 'Out and about': 'stroller', Extras: 'heart' };
  // Jan 1 (Yarden): "Pool packing list" and "Beach packing list" open a short day-bag checklist, not the trip planner.
  window.oaDayTick = k => { let on = tripOn(); on = on.includes(k) ? on.filter(x => x !== k) : on.concat(k); try { localStorage.setItem(TRIP_KEY, JSON.stringify(on)); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  window.oaDayClear = pre => { try { localStorage.setItem(TRIP_KEY, JSON.stringify(tripOn().filter(k => k.indexOf(pre) !== 0))); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  window.oaDayBagHtml = function (kind) {
    const pool = kind === 'poolbag', pre = pool ? 'pool-' : 'beach-', m = ageNow(), on = tripOn();
    const items = [
      pool ? ['swim', 'Disposable swim diapers', 'Two or three'] : ['swim', 'Swim diapers', 'Two or three'],
      pool ? ['reuse', 'A reusable swim diaper', 'Some pools want both on'] : ['shade', 'A beach tent or umbrella', 'Your own patch of shade'],
      ['towel', pool ? 'A hooded towel' : 'Two towels', pool ? 'For getting warm fast' : 'One for {o}, one for sitting on'],
      ['sun', 'A sun hat and long sleeves', 'Swim ones dry fastest'],
      m >= 6 ? ['spf', 'Baby sunscreen', 'SPF 30, every 2 hours'] : ['spf', 'Baby sunscreen', 'Only if there’s no shade'],
      pool ? null : ['sheet', 'A big blanket or fitted sheet', 'To keep the sand off'],
      ['milk', eats() ? 'Milk and a snack' : 'Milk', 'Swimming’s hungry work'],
      ['diaper', 'Regular diapers and wipes', 'For the ride there and back'],
      ['dry', 'A dry outfit', 'And a spare top for you'],
      ['wet', pool ? 'A bag for wet things' : 'A bag for wet, sandy things', 'Any plastic bag works']
    ].filter(Boolean);
    const done = items.filter(([k]) => on.includes(pre + k)).length;
    return `<section class="hero cc gt-top"><div class="eyebrow">${pool ? 'POOL DAY' : 'BEACH DAY'}</div><h1>${F(pool ? 'What’s in the pool bag?' : 'What’s in the beach bag?')}</h1><p class="lead">${F('Tick things off as you pack.')}</p></section>`
      + `<section class="card gt-pack"><div class="gt-prog"><span>${F('Packed so far')}</span><b>${done} of ${items.length}</b></div><div class="gt-bar"><i style="width:${Math.round(100 * done / items.length)}%"></i></div>`
      + items.map(([k, t, sub]) => ckRow('', t, sub, on.includes(pre + k), `oaDayTick('${pre + k}')`, 0)).join('')
      + (done ? `<button class="gt-clear" onclick="oaDayClear('${pre}')">${F('Uncheck all')}</button>` : '') + `</section>`
      + `<button class="explore" onclick="openPage('chg:${CAT}:s:0')">${F('Explore other outings')} ›</button>`;
  };
  window.oaTripHtml = function () {
    const nn = tripNights(), mode = tripMode(), ab = tripAbroad(), beach = tripBeach(), made = tripMade(), asking = !made || tripEditing;
    if (asking) {
      const opt = (on, tap, label) => `<button class="gt-opt${on ? ' is-on' : ''}" aria-pressed="${on}" onclick="${tap}">${F(label)}</button>`;
      return OX('tripbag-top')
        + `<section class="card gt-q"><h2>${F('Tell us about the trip.')}</h2>`
        + `<b class="gt-ql">${F('How many nights?')}</b><div class="gt-nights">${[1, 2, 3, 4, 5, 6, 7].map(n => opt(n === nn, `oaTripNights(${n})`, n === 7 ? '7+' : String(n))).join('')}</div>`
        + `<b class="gt-ql">${F('How are you getting there?')}</b><div class="gt-two">${opt(mode === 'drive', "oaTripSet('ahead-oa-tripmode','drive')", 'Driving')}${opt(mode === 'fly', "oaTripSet('ahead-oa-tripmode','fly')", 'Flying')}</div>`
        + `<b class="gt-ql">${F('Anything else?')}</b><div class="gt-ck">${ckRow('passport', 'Going abroad', '', ab, `oaTripSet('ahead-oa-tripabroad','${ab ? 0 : 1}')`, 0)}${ckRow('waves', 'Pool or beach', '', beach, `oaTripSet('ahead-oa-tripbeach','${beach ? 0 : 1}')`, 1)}</div>`
        + `<button class="gt-done" onclick="oaTripMake()">${F(made ? 'Update my list' : 'Make my list')}</button></section>`
        + OX('tripbag-end') + `<button class="explore" onclick="openPage('chg:${CAT}:s:0')">${F('Explore other outings')} ›</button>`;
    }
    const gs = tripGroups2(), all = gs.flatMap(([, g]) => g), on = tripOn().filter(k => all.some(x => x[1] === k)), cnt = tripCount();
    const pct = all.length ? Math.round(100 * on.length / all.length) : 0;
    const m = typeof actualMonth === 'function' ? actualMonth() : 6, per = m < 1 ? 11 : m < 6 ? 9 : 7, long = nn >= 7;
    const chips = [nn === 7 ? '7+ nights' : nn + (nn === 1 ? ' night' : ' nights'), mode === 'fly' ? 'Flying' : 'Driving', ab && 'Abroad', beach && 'Pool or beach'].filter(Boolean);
    const big = (n, t) => `<div class="gt-big"><b>${n}</b><small>${F(t)}</small></div>`;
    const nums = long ? big(per * 3, 'Diapers for 3 days') + big(7, 'Outfits, plus a laundry day') : big(per * (nn + 2), 'Diapers, roughly') + big(nn + 3, 'Outfits');
    const cap = long ? 'Buy more diapers there, and plan a laundry day.' : `That’s ${nn + 1} days, plus spares. Doing laundry there? Pack fewer outfits.`;
    const groups = gs.map(([label, g], i) => { const n = g.filter(x => on.includes(x[1])).length, open = !!tripFold[label];
      return `<details class="grp"${open ? ' open' : ''} ontoggle="oaTripFold('${label}', this.open)"><summary class="gh"><span class="ic" style="background:${OT[i % 3]}">${OI(TRIP_ICON[label] || 'heart')}</span><b>${F(label)}</b><span class="chip">${n === g.length ? F('All packed') : `${n} of ${g.length}`}</span><span class="car" aria-hidden="true"></span></summary>`
        + g.map(([, k, t]) => ckRow('', cnt[k] || TRIP_SHORT[k] || t, '', on.includes(k), `oaTripTick('${k}')`, 0)).join('') + '</details>'; }).join('');
    return OX('tripbag-top')
      + `<section class="card gt-pack"><div class="gt-ph"><h2>${F('Maya’s packing list')}</h2><button class="gt-edit" onclick="oaTripEdit()">${F('Edit')}</button></div>`
      + `<div class="gt-chips">${chips.map(c => `<span>${F(c)}</span>`).join('')}</div><div class="gt-nums">${nums}</div><p class="more">${F(cap)}</p>`
      + `<div class="gt-prog"><span>${F('What’s in the bag?')}</span><b>${on.length} of ${all.length} packed</b></div><div class="gt-bar"><i style="width:${pct}%"></i></div>`
      + (on.length ? `<button class="gt-clear" onclick="oaTripReset()">${F('Uncheck all')}</button>` : '') + `</section>`
      + `<section class="card gt-groups">${groups}</section>`
      + OX('tripbag-end') + `<button class="explore" onclick="openPage('chg:${CAT}:s:0')">${F('Explore other outings')} ›</button>`;
  };
  const tripRow = () => `<div class="hub-list" style="margin-top:12px">${H().row({ icon: 'bag', cat: CAT, title: 'Full trip packing list', sub: 'Sleep, feeding, clothes and health, ready to tick off', onclick: open('tripbag') })}</div>`;
  function detail3(id) {
    const m = ageNow(), bf = nursing(), fm = formula();
    const nurses = bf && how() !== 'Pumping' && how() !== 'Stored';
    const feedLine = nurses && fm ? 'Nurse or give a bottle, wherever you’re comfortable.' : nurses ? 'Nurse wherever you’re comfortable, or give a bottle of pumped milk.' : bf && !fm ? 'Give a bottle of pumped milk where you are. No need to warm it.' : bf ? 'Give a bottle where you are. Neither milk needs warming.' : 'Give a bottle where you are. Formula doesn’t need warming.';

    if (id === 'tripbag') return tripPack();
    if (id === 'gear') return page3('gear', 'bag', 'Your gear', 'What to check on each one, every time you go out.',
      gear(ageNow()).replace(`<h2 class="hub-h2">${F('Your gear')}</h2>`, '')
      + h3note('Car seats, carriers and strollers each have their own height and weight limits. You’ll find them in the manual and on the gear itself.'));

    if (id === 'errands') {
      const v = view3.errands || 'walk';
      const walk = fig3('town', 'A parent pushing a stroller along a sunny street past a café')
        + one3('Head out right after a feed. It’s the calmest stretch.')
        + plainRows([['carrier', 'While you’re out', 'A carrier keeps your hands free. Bring the stroller too if you’ll want somewhere to set {o} down.'], ['heart', 'If plans change', 'Hungry, upset or a blowout? Find a quiet spot, or head home early.']]);
      const store = beforeAfter(
          [PH('cart-before'), 'An infant car seat balanced on top of a shopping cart', 'Car seat on top', null],
          [PH('cart-after'), 'A parent pushing a cart with the baby in a carrier on their chest', 'In a carrier', null],
          [eats() ? ['shield', 'Or the cart’s own seat', 'With the strap on, once {s} {sit|sits} steadily'] : ['stroller', 'Or bring the stroller', 'And put the shopping underneath']])
        + one3('Never balance an infant car seat on top of a shopping cart. It can tip, or fall off.');
      const rest = (eats() ? fig3('highchair', 'A baby in a café high chair with a bowl of soft food', [])
          : fig3('restaurant-young', 'An awake, smiling baby lying back in a stroller beside a café table, the coffee cup up on the table', REST_PINS))
        + one3(eats() ? 'Strap {o} in, and pull the high chair back from the table.' : 'Keep {o} in the stroller or on your lap. Never balance a car seat on top of a high chair.')
        + plainRows([eats() ? ['bowl', 'Hot food to the middle', 'Out of reach of grabbing hands'] : null, eats() ? ['bag', 'Bring {p} own food', 'Something soft from home, a bib and a spoon'] : null, ['bottle', 'Feeding at the table', feedLine], ]);
      return page3('errands', 'home', 'Around town', 'One or two stops is plenty, and a short trip still counts.',
        chips3('errands', [['walk', 'Walk'], ['store', 'Store'], ['rest', 'Restaurant']], v) + (v === 'store' ? store : v === 'rest' ? rest : walk));
    }

    if (id === 'road') return page3('road', 'car', 'Road trips', 'Plan the drive around feeds and naps.',
      `<h2 class="hub-h2">${F('Plan your drive')}</h2><div class="oa3-stops" style="--n:3">${[['car', 'Leave', 'As a nap starts'], ['bottle', 'Every 2 hours', eats() ? 'Stop to feed, change and snack' : 'Stop to feed and change'], ['home', 'Arrive', 'Sleep moves to a crib or play yard']].map(([i, t, l]) => `<div><span>${hubArt(i, CAT)}</span><b>${F(t)}</b><small>${F(l)}</small></div>`).join('')}</div>`
      + one3('Only soft toys in the car. Hard ones can fly in a sudden stop.')
      + plainRows([['heart', 'Crying while you drive', 'Pull over somewhere safe, then take {o} out.'], ['moon', 'Naps on the road', 'Fine in the car seat while you drive.'], ['clock', 'Driving on your own', 'Plan a few more stops. Check on {o} only when you’re parked.'], nurses ? ['mouth', 'Nursing', 'Park first. {S} {stay|stays} buckled in whenever the car is moving.'] : bf && pumping() ? ['bottle', 'Pumping on a long drive', 'Pump only when you’re a passenger or parked.'] : null, typeof profile !== 'undefined' && profile.early && m < 4 ? ['steth', 'Born early?', 'Ask your pediatrician how long rides can be.'] : null, fm ? ['bottle', 'One extra bottle', 'In case of traffic'] : null]));

    if (id === 'fly') return page3('fly', 'plane', 'Flying', 'Most flight planning happens when you book.',
      phases('fly', [
        ['Book', `<h2 class="hub-h2">${F('Where will Maya sit?')}</h2>` + choicePair([[PH('seat-own'), 'A rear-facing infant car seat installed in a plane window seat with the lap belt', 'Own seat', 'Safest, in a car seat labeled for aircraft', 1], [PH('seat-lap'), 'A parent holding a baby on their lap in a plane seat', 'On your lap', 'Often free under 2, but less safe in turbulence', 0]])
          + plainRows([['notepad', 'When you book', 'Add {o} to the booking either way. If {s}’ll be on your lap, ask for a bassinet seat.'], m < 2 ? ['steth', 'Flying in the first weeks', 'Ask your pediatrician first.'] : null])
          + fold3('shield', 'Check the car seat label', aircraftLabel())
          + fold3('bag', 'Flight packing extras', plainRows([fm || (bf && pumps()) ? ['bottle', 'One extra bottle', 'In case of delays'] : null, ['diaper', 'Diapers for the trip, plus extra', 'At least one more than you think'], ['shirt', 'A change of clothes', 'For {o}, in your carry-on'], eats() ? ['bowl', 'Snacks {s} already eats', 'Soft and easy, for delays'] : null, m >= 3 ? ['drop', 'Medicine you might need', 'A fever reducer your pediatrician has OK’d, with its syringe'] : ['chat', 'Your pediatrician’s number', 'In case of a fever. Under 3 months, call right away.'], ['book', 'Proof of {p} age', 'Like {p} birth certificate, for a lap seat']])) + tripRow()],
        ['Airport', plainRows([['bag', 'At security', bf && !fm && !pumps() ? 'Nothing extra for nursing. If you bring pumped milk, tell the officer.' : bf && !fm && !pumping() ? 'Breast milk can go through, even more than 3.4 oz. Tell the officer.' : bf && !fm ? 'Pumped milk and your pump can go through. Tell the officer.' : !bf ? 'Formula and water can go through. Tell the officer.' : pumping() ? 'Breast milk, formula and your pump can go through. Tell the officer.' : 'Breast milk and formula can go through. Tell the officer.'], ['stroller', 'At the gate', 'Gate-check the stroller. It waits at the plane door.'], ['car', 'If the car seat can’t go on', 'Not labeled for aircraft, or doesn’t fit? Check it at the gate.']])],
        ['On board', one3('In {p} own seat, keep {o} buckled in the car seat the whole flight. On your lap, take {o} out of the carrier for taxi, takeoff and landing.')
          + plainRows([['mouth', 'Ears on the way up and down', bf && !fm && how() === 'Nursing' ? 'Nursing or a pacifier helps.' : 'A feed or a pacifier helps.'], ['heart', 'Crying on board', 'Walk the aisle or offer a feed. Most people understand.'], ['hand', 'A diaper change', 'Ask the crew which restroom has the fold-down table.']])],
        ['Arrive', plainRows([['clock', 'After you land', 'Short trip? Keep naps on home time. Longer? Shift them a little each day.']])
          + `<button class="hub-link" onclick="openPage('chg:Sleep:d:away')">${F('Sleep in a new time zone')} ›</button>`]]));

    // Nov 30 (Yarden): the page stays as it was; only "What to pack" becomes the packing list card.
    if (id === 'away') return page3('away', 'crib', 'Staying away', 'A play yard or crib for every sleep, with nothing in it.',
      phases('away', [
        ['Before you go', `<h2 class="hub-h2">${F('Where {s} will sleep')}</h2>` + beforeAfter(
            [PH('hotel-before'), 'A hotel room with a big adult bed, pillows and a thick duvet', 'Adult bed', null],
            [PH('hotel-after'), 'The same hotel room with a bare play yard beside the bed', 'Bare play yard', null],
            [['crib', 'A play yard, or a crib made after June 2011', 'Ask the hotel for one, or bring your own'], ['sofa', 'Not a couch either', 'Even for a nap, with you right there']], ['28%', '30%'])
          + plainRows([['home', 'Bringing your own play yard?', 'Use only the mattress and sheet made for it. No extra padding.']])
],
        ['When you arrive', `<h2 class="hub-h2">${F('A room that’s safe for Maya')}</h2>` + fig3('away-room', 'A hotel room with a bare play yard against the wall and a travel bag up on a high closet shelf', AWAY_PINS)
          + checks3(m)
          + `<h2 class="hub-h2">${F('Good to know')}</h2>` + plainRows([['heart', 'Pets', 'Never leave {o} alone with a pet, even a gentle one.'], eats() ? ['bowl', 'Grandparents and treats', 'Share your food rules once, kindly, before the first meal.'] : null])],
        ['Settling in', plainRows([['clock', 'Same bedtime as at home', 'The same steps, in {p} own sleep sack'], ['moon', 'A rough first night', 'New places can unsettle sleep. A few off nights are common.']])]]));

    if (id === 'water') {
      const v = view3.water || 'pool';
      const pool = fig3('pool', 'A parent in the pool holding a smiling baby in a sun hat and swim shirt close with both arms', [])
        + one3('Hold {o} the whole time in the water. Floats don’t stop drowning.')
        + rows([['snow', 'Shivering or blue lips', 'Out of the water. Dry and wrap {o} up.'], ['thermo', 'Flushed and fussy', 'Move to the shade and offer a feed.']], 'When things don’t go to plan')
        + fold3('bag', 'Packing extras', plainRows([['diaper', 'Swim diapers', 'Most pools ask for one'], ['towel', 'A hooded towel', 'For warming up after a dip']]));
      const beach = fig3('beach-setup', 'A parent and baby in a sun hat sitting in the deep shade of a beach umbrella', [['Deep shade', 26, 9, 'r'], ['Sun hat', 41, 47, 'r']])
        + one3(m < 6 ? 'Set up in the shade of an umbrella or canopy, with a hat on {o}.' : 'Set up in the shade, with a hat and sunscreen on {o}.')
        + plainRows([['clock', 'Go early', 'Before the strongest sun, and head home before the nap'], ['hand', 'Hot sand', 'It can burn little feet. Keep shoes or a blanket handy.'], ['drop', 'In the water', 'Hold {o} the whole time. Floats don’t stop drowning.']])
        + rows([['thermo', 'Flushed and fussy', 'Move to the shade and offer a feed.'], ['snow', 'Shivering or blue lips', 'Out of the water. Dry and wrap {o} up.']], 'When things don’t go to plan')
        + fold3('bag', 'Packing extras', plainRows([['diaper', 'Swim diapers', 'For any dips'], ['towel', 'A hooded towel', 'For warming up after']]));
      return page3('water', 'sun', 'Pool or beach', 'Keep visits short. Babies chill and overheat faster than adults.',
        chips3('water', [['pool', 'Pool'], ['beach', 'Beach']], v) + (v === 'beach' ? beach : pool));
    }

    if (id === 'abroad') return page3('abroad', 'notepad', 'Going abroad', 'Most of the work happens before you leave.',
      phases('abroad', [
        // Nov 28 (Yarden's inspiration): a tick-off list, What to pack, then one tip. Ticks are kept on this phone.
        ['Before you go', chkHead('Before you go', abroadOn().length, abroadItems(m).length, 'oaAbroadReset()')
          + chkCard(abroadItems(m), i => abroadOn().includes(i), i => `oaAbroadTick(${i})`)

],
        ['When you arrive', one3('Use sealed bottled or boiled water ' + [fm ? 'to make formula' : '', eats() ? 'for {p} cup' : '', bf && pumping() ? 'to wash bottles and pump parts' : 'to wash bottles'].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' and $1') + '.')
          + plainRows([['leaf', 'Mosquito netting', 'Over the crib and stroller, if there’s no air conditioning or screens']])],
        ['While you’re there', plainRows([['cup', 'Your drinks', 'No ice. It’s often made with tap water.'], eats() ? ['bowl', 'Food', 'Cooked, or fruit you peel'] : null, ['bottle', 'A tummy bug', 'Keep feeding. Babies dry out faster than adults do.']])
          + calls(['Call a doctor', (m < 3 ? 'Fewer' : 'A fever, fewer') + ' wet diapers, a dry mouth, or diarrhea that keeps going.'], ['Get care right away', m < 3 ? 'Any fever under 3 months or in a malaria area, trouble breathing, or hard to wake.' : 'Any fever in a malaria area, trouble breathing, or hard to wake.'])]], { noNext: true }));

    if (id === 'weather') {
      const view = weatherView || season();
      const seg = `<div class="hub-seg oa-seg" role="tablist">${[['hot', 'Hot days'], ['cold', 'Cold days']].map(([k, t]) => `<button role="tab" aria-selected="${view === k}" class="${view === k ? 'is-on' : ''}" onclick="oaWeather('${k}')">${t}</button>`).join('')}</div>`;
      const hot = beforeAfter(
          [PH('shade-before'), 'A stroller on a sunny path with a blanket draped over the front', 'Blanket over it', null],
          [PH('shade-after'), 'The same stroller in the shade of a tree, canopy forward, baby in a sun hat', 'Canopy and shade', null],
          null)
        + one3('Go out early or late, when it’s cooler, and keep {o} in the shade.')
        + plainRows([m < 6 ? ['sun', 'Shade, not sunscreen', 'If there’s no shade, a little on {p} face is OK'] : ['sun', 'Sunscreen', 'SPF 30 or more. Put more on every 2 hours, and after swimming.'], ['bottle', 'Keep {o} hydrated', !eats() ? 'With extra milk feeds' : 'With extra milk feeds and sips of water'], ['car', 'Cool the car first', 'And feel the buckles before you strap {o} in. They can burn.']])
        + fold3('notepad', 'More for hot days', plainRows([['thermo', 'How hot is too hot?', 'When the heat index is 90°F or more, keep outings short or stay in.'], m >= 2 ? ['leaf', 'Bug spray, from 2 months', 'Up to 30% DEET, or picaridin. Spray your hands, then rub it on {p} skin, not {p} hands.'] : ['leaf', 'Bug spray, from 2 months', 'Not yet. Until then, use netting over the stroller.']]))
        + calls(['Call your pediatrician', 'Any sunburn, or fewer wet diapers than usual.'], ['Call 911', 'Hot to the touch and floppy or hard to wake.']);
      const cold = beforeAfter(
          [PH('cold-before'), 'A baby in a rear-facing car seat wearing a puffy snowsuit, the straps loose on top of it', 'Puffy coat', null],
          [PH('cold-after'), 'The same baby in thin layers, harness snug and buckled, with a blanket over the legs on top of it', 'Blanket on top', null],
          [['shirt', 'Coat off before you buckle', 'A puffy coat squashes in a crash, leaving the straps too loose']])
        + one3('Warm up the car first, and feel {p} chest to check {s’s} warm enough. Cold hands are common.')
        + plainRows([['shirt', 'One more layer on walks', 'Plus a hat and mittens'], ['carrier', 'In a carrier', 'Your coat can go over you both, with {p} face uncovered.']])
        + fold3('notepad', 'More for cold days', plainRows([['snow', 'Very cold or windy?', 'Keep walks short, or stay in.'], ['home', 'Once you’re somewhere warm', 'Take off {p} hat and extra layers, so {s} {don’t|doesn’t} overheat.']]))
        + calls(['Call your pediatrician', 'Skin that’s pale, gray or blistered after being out in the cold.'], ['Call 911', 'Cold to the touch and floppy or hard to wake.']);
      return page3(view, view === 'hot' ? 'sun' : 'snow', 'Hot and cold days', view === 'hot' ? 'Babies heat up faster than you do.' : 'Babies lose heat faster than you do.', seg + (view === 'hot' ? hot : cold));
    }

    if (id === 'car' || id === 'bigger' || id === 'after1') return page3('gear', 'car', 'Car seat', 'Rear-facing protects {p} head and neck best.',
      photoSteps('Which seat, and when', [[PH('seat-infant'), 'An infant car seat with a carry handle', 'From birth', 'Infant seat, rear-facing'], [PH('seat-convertible'), 'A bigger convertible car seat', 'Outgrows it', 'Convertible, still rear-facing'], [PH('seat-forward'), 'A convertible car seat set up forward-facing', 'Much later', 'Forward-facing, often past age 2']])
      + `<p class="oa-psteps-note">${F('Move up when the label says, not by age. The limits are on a sticker on the seat.')}</p>`
      + one3('Every time you park, look in the back seat before you walk away.')
      + good([['road', 'Taxis and other people’s cars', 'Bring {p} car seat. Most can be installed with just the seat belt.'], ['notepad', 'Only what came with it', 'No add-on inserts or head supports, and secondhand only if you know its history.'], ['steth', 'A free check', 'A certified car seat technician can check your install, usually for free.']])
      + `<h2 class="hub-h2">${F('Installing it')}</h2><div class="hub-list"><button class="hub-row oa-row" style="--hl-bg:${GEAR_C.car[0]};--hl-ink:${GEAR_C.car[1]}" onclick="openPage('chg:Safety:d:step:seat')"><span class="oa-dot">${hubArt('car', CAT)}</span><span class="hub-row-copy"><b>${F('Install it and check the fit')}</b><small>${F('Step by step, in Safety')}</small></span><span class="hub-chev" aria-hidden="true">›</span></button></div>`);

    if (id === 'carry') return page3('gear', 'carrier', 'Carrier', 'Upright, snug and high on your chest is the safe way to carry.',
      (c => `<h2 class="hub-h2">${F('The quick check')}</h2>` + fig3(c[0], c[1], c[2]) + `<p class="oa-psteps-note oa3-under">${F(c[3])}</p>`)(CARRY_AT(m))
      + `<h2 class="hub-h2">${F('Ways to carry, as {s} {grow|grows}')}</h2><div class="oa3-thumbs">${(() => { const opts = [['carry-newborn', 'From birth', 'Facing in', 0], ['carry-out', 'Head steady', 'Facing out, for short spells', 4], ['carry-back', 'Sits steadily', 'On your back', 9]]; const now = m >= 9 ? 2 : m >= 4 ? 1 : 0; return opts.map(([p, w, t], i) => `<figure${i === now ? ' class="is-now"' : ''}><img src="${PH(p)}" alt="" loading="lazy"><figcaption><b>${F(w)}</b><small>${F(t)}</small></figcaption></figure>`).join(''); })()}</div>`
      + `<p class="oa-psteps-note">${F('Each within your carrier’s own limits. Its instructions say when.')}</p>`
      + good([['moon', 'Asleep in the carrier', 'Move {o} to a flat bed when you can.'], ['cup', 'Away from the stove', 'And from hot drinks, while {s’s} in the carrier.']]));

    if (id === 'stroller') return page3('gear', 'stroller', 'Stroller', 'A quick check before every walk.',
      `<h2 class="hub-h2">${F('The quick check')}</h2>` + fig3('stroller', 'A baby reclined in a stroller in a park, harness buckled, canopy open for shade', [['Harness buckled', 55, 66, 'r'], ['Canopy for shade', 50, 12, 'b']])
      + one3('Brakes on whenever you stop, and no bags on the handles. They can tip it back.')
      // Nov 24 flag 11: two short lines don't need a fold. Shown as the same small timeline the older stroller page used.
      + timeline('Lying back, then sitting up', [['From birth', 'stroller', 'Lying back, or with the infant car seat clicked on.'], ['Sits steadily', 'back', 'Sitting up, if the stroller’s instructions allow it.']], 'Lying back from birth, or with the infant car seat clicked on. Sitting up once the baby sits steadily, if the stroller allows it.')
      + good([['towel', 'No blanket over the stroller', 'It traps heat. Use the canopy, or find shade.'], ['car', 'A car seat on the frame', 'Listen for the click, then tug to check it’s locked on.'], ['hand', 'On a bus or train', 'Brakes on and a hand on the stroller while it moves.']]));

    if (id === 'bag') return page3('gear', 'bag', 'Diaper bag', 'Everything for a few hours out, packed for how {s} {are|is} fed.',
      `<figure class="oa-flatlay"><img src="${PH('bag-flatlay')}" alt="The everyday diaper bag laid out: diapers, wipes, a changing pad, a spare outfit, burp cloths, a pacifier, a hat and a layer" loading="lazy"></figure>`
      + bagList3(m) + good([fm && ['clock', 'Formula you’ve made up', 'Use it within 2 hours of mixing or 1 hour of starting the feed, whichever comes first.'], bf && pumps() && ['snow', 'Pumped milk', 'Keeps 4 hours at room temperature, or a day in a cooler with ice packs. Once a feed starts, use it within 2 hours.']]));

    if (id === 'sick') return detail3('abroad');
    if (id === 'snacks') return detail3('errands');
    return null;
  }
  const AWAY_PINS = [['Bare play yard', 50, 66, 'r'], ['Bags up high', 82, 8, 'l']];
  // Nov 22: the carrier photo follows the baby's age (Outings' stages 0–2, 2–6, 6–12). Always facing in, the safest
  // default at every age; facing out and back carries stay in "Ways to carry". Labels only on what each photo shows clearly.
  const CARRY_AT = m => m < 2
    ? ['carry-0', 'A newborn facing in on a parent’s chest in a soft carrier, face turned to the side and clear of the fabric, chin up, knees bent', [['Face in view', 42, 13, 'l'], ['Chin off chest', 43, 30, 'l'], ['Knees up', 42, 82, 'l']], 'Chin off {p} chest, close enough to kiss. Head supported, knees up in an M.']
    : m < 6
    ? ['carry-2', 'A baby facing in on a parent’s chest in a soft carrier, head turned to the side, face clear, high on the chest', [['Face in view', 60, 23, 'r'], ['Close and high', 56, 38, 'r']], 'Chin off {p} chest, close enough to kiss. Snug, knees up in an M.']
    : ['carry-6b', 'An older baby facing in, tummy to tummy, in a soft carrier high on a parent’s chest, face turned out and clear, knees bent up', [['Face in view', 47, 14, 'l'], ['Knees up', 36, 72, 'l']], 'Close enough to kiss. Snug with no slumping, knees up in an M.'];
  // Three quick checks for any new place (ticks saved on this phone, cleared with Start over).
  const CHECKS_KEY = 'ahead-away-3';
  window.oaCheck3 = i => { let on = []; try { on = JSON.parse(localStorage.getItem(CHECKS_KEY)) || []; } catch (e) {} on = on.includes(i) ? on.filter(x => x !== i) : on.concat(i); try { localStorage.setItem(CHECKS_KEY, JSON.stringify(on)); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  window.oaCheck3Reset = () => { try { localStorage.removeItem(CHECKS_KEY); } catch (e) {} const y = scrollY; render(); scrollTo(0, y); };
  const checks3 = m => {
    let on = []; try { on = JSON.parse(localStorage.getItem(CHECKS_KEY)) || []; } catch (e) {}
    const items = [['crib', 'Sleep space is clear and ready', 'A play yard or crib with only its own mattress and sheet'], ['lock', 'Cords, medicines and bags out of reach', 'Up high: yours and everyone else’s'], ['home', 'Play yard in a good spot', 'Away from the window, the heater and the lamp'], m >= 6 ? ['hand', 'Floors and furniture checked', 'Small things off the floor, outlets covered, stairs blocked'] : null].filter(Boolean);
    return `<div class="oa-away-head"><h2 class="hub-h2">${F('Check the room')}</h2>${on.length ? `<button class="hub-link" onclick="oaCheck3Reset()">${F('Start over')}</button>` : ''}</div>`
      + `<div class="hub-list oa3-checks">${items.map(([icon, t, sub], i) => `<button class="hub-row${on.includes(i) ? ' is-on' : ''}" aria-pressed="${on.includes(i)}" onclick="oaCheck3(${i})"><span class="hub-dot">${hubArt(icon, CAT)}</span><span class="hub-row-copy"><b>${F(t)}</b><small>${F(sub)}</small></span><i class="oa3-tick" aria-hidden="true">✓</i></button>`).join('')}</div>`
      + `<p class="oa-psteps-note">${F(`${on.length} of ${items.length} checked`)}</p>`;
  };
  const REST_PINS = [];
  const h3note = t => `<p class="oa-psteps-note">${F(t)}</p>`;

  window.oaWeather = function (k) { weatherView = k; const y = scrollY; render(); scrollTo(0, y); };

  /* ---------- routes ---------- */
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a] = p.split(':');
    if (cat === CAT && screen === 's') return outAndAbout();
    if (cat === CAT && screen === 'd') { const pg = detail(a); if (pg) return pg; }
    return baseRoute(p);
  };
})();
