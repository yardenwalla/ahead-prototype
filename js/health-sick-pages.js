/* Ahead · Health's sick-day pages in the shared card kit and voice (Dec 21).
   Thirteen pages, all one tap from Sick days: fever, rectal temperature, a cold, a tummy bug, not drinking much, skin,
   fussier or sleepier, urgent signs, what they'll ask, the sick day kit, a fall, medicine and infant CPR.
   Each page follows the parent's next question, card by card. Bodies use health-cohesive.css (.hc) plus health-sick-pages.css (.hsk).
   Age rules (hub-categories.js feverTemp): under 3 months 100.4°F, 3-5 months 101°F, from 6 months 103°F.
   Sources: AAP HealthyChildren (Fever: When to Call; How to Take a Child's Temperature; Fever Without Fear; Signs of Dehydration;
   Diarrhea; Head Injury; Is It a Medical Emergency; stuffy nose and safe sleep), 2025 AHA/AAP infant CPR,
   AAP (Children and Colds; Concussions in Babies); KidsHealth (rectal temperature, rashes, Helping Kids Take Medicine), Cleveland Clinic (hair tourniquet), NHS (glass test on darker skin), Seattle Children's (colds, rashes, vomiting), Mayo Clinic (Sick baby).
   Everything here needs a pediatrician's review before launch. window.__hskOld = true brings back the earlier pages. */
(function () {
  const F = s => window.__hub.F(s);
  const INK = '#205b42', MINT = '#e3f0e6', PEACH = '#fbebdf', LAV = '#e6e9f8', RED = '#c4553f';
  const mo = () => (typeof actualMonth === 'function' ? actualMonth() : 4);
  const days = () => { try { return Math.floor((NOW - parse(profile.dob)) / 864e5); } catch (e) { return 99; } };
  const milk = () => { const p = typeof profile !== 'undefined' ? profile : {}; return p.feed === 'Formula' ? 'formula' : p.feed === 'Both' ? 'both' : p.feedHow === 'Bottle' ? 'pumped' : 'nurse'; };
  const H = id => `openPage('chg:Health:d:${id}')`;
  const rashList = () => { const m = mo(); return `openPage('chg:Daily rhythm:d:look:${m < 1 ? 0 : m < 4 ? 1 : m < 6 ? 2 : 3}:rash')`; };

  /* ---------- Drawings: one line style, Health's ink ---------- */
  const g = (body, vb = '0 0 96 82') => `<svg viewBox="${vb}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const A = {
    thermo: g(`<g transform="rotate(30 46 40)"><rect x="38" y="6" width="16" height="50" rx="8" fill="#fff"/><circle cx="46" cy="62" r="11" fill="#fff"/><path d="M46 24v36" stroke="${RED}" stroke-width="5"/><circle cx="46" cy="62" r="6" fill="${RED}" stroke="none"/><path d="M54 18h6M54 28h6M54 38h6" stroke-width="2"/></g>`),
    bottle: g(`<path d="M40 8h16v9H40Z" fill="#fff"/><path d="M36 17h24v8H36Z" fill="#fff"/><path fill="#fff" d="M35 25h26l4 9v33a7 7 0 0 1-7 7H38a7 7 0 0 1-7-7V34Z"/><path fill="${MINT}" d="M31 46h34v21a7 7 0 0 1-7 7H38a7 7 0 0 1-7-7Z"/>`),
    heart: g(`<path fill="#fff" d="M48 72C37 66 14 51 15 32 16 14 39 13 48 30 58 12 81 16 82 34c1 18-23 32-34 38Z"/>`),
    shirt: g(`<path fill="#fff" d="M34 14q14 10 28 0l18 10-8 16-8-4v36H32V36l-8 4-8-16Z"/>`),
    moon: g(`<path fill="#fff" d="M52 10a31 31 0 1 0 24 48A27 27 0 0 1 52 10Z"/><path d="M68 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="${INK}" stroke="none"/>`),
    drop: g(`<path fill="#fff" d="M48 8c12 18 22 28 22 42a22 22 0 0 1-44 0C26 36 36 26 48 8Z"/><path d="M37 52a11 11 0 0 0 9 10"/>`),
    diaper: g(`<path fill="#fff" d="M14 20h68v14c-10 2-18 12-20 28H34C32 46 24 36 14 34Z"/><path d="M14 27h12M70 27h12"/>`),
    hand: g(`<path fill="#fff" d="M30 44V22a5 5 0 0 1 10 0v-6a5 5 0 0 1 10 0v5a5 5 0 0 1 10 0v7a5 5 0 0 1 10 0v24c0 14-9 22-20 22-10 0-15-4-20-12L20 48c-3-6 4-10 8-5Z"/><path d="M40 22v16M50 21v17M60 28v11"/>`),
    mist: g(`<path fill="#fff" d="M30 40h36l5 32H25Z"/><path d="M27 58h42M40 30q-6-7 0-13t0-11M54 30q-6-7 0-13t0-11"/>`),
    crib: g(AHEAD_DRAW.crib(MINT)),
    clock: g(`<circle cx="48" cy="42" r="29" fill="#fff"/><path d="M48 25v18l11 7"/>`),
    eye: g(`<path fill="#fff" d="M10 42c10-17 23-25 38-25s28 8 38 25c-10 17-23 25-38 25S20 59 10 42Z"/><circle cx="48" cy="42" r="11" fill="${MINT}"/><circle cx="48" cy="42" r="3" fill="${INK}"/>`),
    face: g(`<circle cx="48" cy="42" r="30" fill="#fff"/><circle cx="38" cy="38" r="2" fill="${INK}"/><circle cx="58" cy="38" r="2" fill="${INK}"/><path d="M38 52q10 8 20 0"/>`),
    sad: g(`<circle cx="48" cy="42" r="30" fill="#fff"/><path d="M33 37q5 4 10 0M53 37q5 4 10 0M39 57q9-8 18 0"/>`),
    foot: g(`<path fill="#fff" d="M34 30c0-8 24-10 26 4 2 12-6 16-6 26 0 8-4 14-11 14-10 0-9-12-8-20 0-8-1-14-1-24Z"/><circle cx="35" cy="19" r="5" fill="#fff"/><circle cx="46" cy="14" r="4" fill="#fff"/><circle cx="55" cy="16" r="3.4" fill="#fff"/><circle cx="63" cy="21" r="3" fill="#fff"/>`),
    pen: g(`<rect x="18" y="12" width="46" height="60" rx="6" fill="#fff"/><path d="M28 28h26M28 40h26M28 52h14M60 62l20-26 7 6-20 25-9 3Z" /><path fill="#fff" d="M60 62l20-26 7 6-20 25-9 3Z"/>`),
    chat: g(`<path fill="${MINT}" d="M8 34c0-14 11-22 26-22s26 8 26 22-11 21-26 21l-10 1-10 6 2-11C10 47 8 41 8 34Z"/><path fill="#fff" d="M44 46c0-11 9-18 21-18s21 7 21 18c0 5-2 9-5 12l2 9-9-5c-19 5-30-4-30-16Z"/><path d="M57 46h.1M65 46h.1M73 46h.1" stroke-width="4"/>`),
    scale: g(`<rect x="16" y="22" width="64" height="48" rx="10" fill="#fff"/><path d="M32 42a16 16 0 0 1 32 0ZM48 42l6-9"/>`),
    syringe: g(`<g transform="rotate(38 48 42)"><rect x="36" y="22" width="24" height="42" rx="4" fill="#fff"/><path fill="#f2c3b4" stroke="none" d="M38 42h20v18a3 3 0 0 1-3 3H41a3 3 0 0 1-3-3Z"/><path d="M48 64v10M48 22V8M38 8h20M36 34h8M36 44h8M36 54h8"/></g>`),
    lungs: g(`<path d="M48 10v26M48 30l-9 8M48 30l9 8"/><path fill="#fff" d="M38 26c-14 4-24 22-22 40 0 6 5 7 10 5l10-5c4-2 5-5 5-9V30Z"/><path fill="#fff" d="M58 26c14 4 24 22 22 40 0 6-5 7-10 5l-10-5c-4-2-5-5-5-9V30Z"/>`),
    bolt: g(`<path fill="#fff" d="M54 6 24 46h20l-6 30 34-42H50Z"/>`),
    spots: g(`<rect x="16" y="12" width="64" height="58" rx="18" fill="#fff"/><g fill="${RED}" stroke="none"><circle cx="34" cy="30" r="3.4"/><circle cx="50" cy="38" r="3.4"/><circle cx="62" cy="27" r="3"/><circle cx="38" cy="52" r="3"/><circle cx="60" cy="54" r="3.4"/></g>`),
    lips: g(`<path fill="#cfd9ee" d="M12 42c12-14 22-18 28-15 4 2 6 3 8 3s4-1 8-3c6-3 16 1 28 15-12 16-24 22-36 22S24 58 12 42Z"/><path d="M12 42c22 6 50 6 72 0"/>`),
    phone: g(`<path fill="#fff" d="M28 10h12l7 19-10 7c5 11 12 18 23 23l7-10 19 7v12c0 6-5 10-11 9C44 74 20 50 17 21c-1-6 5-11 11-11Z"/>`),
    house: g(`<path fill="#fff" d="M14 40 48 12l34 28M22 36v36h52V36"/><path d="M48 42v18M39 51h18"/>`),
    head: g(`<circle cx="48" cy="42" r="28" fill="#fff"/><path d="M40 15q8 8 16 0"/><path d="M33 26l8 8M41 26l-8 8" stroke="${RED}"/><circle cx="40" cy="46" r="1.6" fill="${INK}"/><circle cx="56" cy="46" r="1.6" fill="${INK}"/><path d="M42 56h12"/>`),
    arms: g(`<circle cx="48" cy="18" r="9" fill="#fff"/><path fill="#fff" d="M37 32h22l3 28H34Z"/><path d="M37 36 20 24M59 36l17-12M41 60l-4 14M55 60l4 14"/>`),
    ice: g(`<rect x="18" y="24" width="60" height="36" rx="10" fill="${LAV}"/><path d="M48 31v22M38 37l20 10M58 37 38 47"/>`),
    tummy: g(`<path fill="#fff" d="M32 12c-4 16-16 22-16 38 0 14 12 22 32 22s32-8 32-22c0-16-12-22-16-38"/><circle cx="48" cy="50" r="2" fill="${INK}"/><path d="M34 40q5-6 10 0t10 0 10 0" stroke="${RED}"/>`),
    battery: g(`<ellipse cx="48" cy="36" rx="28" ry="14" fill="#fff"/><path d="M20 36v12c0 8 12 14 28 14s28-6 28-14V36M42 36h12M48 31v10"/>`),
    blood: g(`<path fill="#f2c3b4" d="M48 10c12 18 21 27 21 40a21 21 0 0 1-42 0c0-13 9-22 21-40Z"/>`)
  };
  A.siren = g(`<path fill="#fff" d="M28 56V40a20 20 0 0 1 40 0v16Z"/><path d="M20 56h56v12H20ZM48 8v6M18 18l5 5M78 18l-5 5M40 42a8 8 0 0 1 8-8"/>`);
  A.hosp = g(`<path fill="#fff" d="M18 24h60v48H18Z"/><path d="M40 72V58h16v14M48 30v18M39 39h18"/>`);
  A.med = g(`<path d="M34 10h28v12H34Z" fill="#fff"/><path fill="#fff" d="M30 22h36l4 10v36a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6V32Z"/><path fill="#f2c3b4" d="M26 42h44v20H26Z"/><path d="M48 46v12M42 52h12"/>`);
  A.pupil = g(`<path fill="#fff" d="M4 42c8-12 14-16 20-16s12 4 20 16c-8 12-14 16-20 16S12 54 4 42ZM52 42c8-12 14-16 20-16s12 4 20 16c-8 12-14 16-20 16s-12-4-20-16Z"/><circle cx="24" cy="42" r="8" fill="${INK}"/><circle cx="72" cy="42" r="3.4" fill="${INK}"/>`);
  A.bed = g(`<path fill="#fff" d="M12 30h44v14H12Z"/><path d="M12 20v36M56 44v12M76 22v36M68 50l8 9 8-9"/>`);
  A.floor = g(`<path fill="#fff" d="M10 52 30 30h50l8 22Z"/><path d="M10 52v10h78V52M44 30l-6 22M60 30l4 22"/>`);
  const SPARK = `<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>`;
  // The top card's 112px drawing: the same object, on a soft glow with three small marks.
  const big = k => `<div class="art112"><svg viewBox="0 0 140 140" aria-hidden="true"><defs><filter id="hskb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter></defs><g filter="url(#hskb)"><circle cx="68" cy="74" r="46" fill="#c7e5d2"/></g><g stroke="${INK}" stroke-width="2.4" stroke-linecap="round"><path d="M18 34v10M13 39h10M122 96v10M117 101h10M112 20v8M108 24h8"/></g><svg x="22" y="32" width="96" height="82">${A[k]}</svg></svg></div>`;

  /* ---------- Cards ---------- */
  const lab = t => `<div class="eyebrow">${F(t).toUpperCase()}</div>`;
  const pins = l => l.map(([t, x, y, side]) => `<span class="ah-pin is-${side}" style="left:${x}%;top:${y}%"><i></i><span>${F(t)}</span></span>`).join('');
  const photo = (src, alt, l = [], pos) => `<figure class="hph"><img src="assets/${src}.jpg?v=1" alt="${F(alt)}"${pos ? ` style="object-position:${pos}"` : ''}>${pins(l)}</figure>`;
  const heroArt = (eb, h, lead, k) => `<section class="hero harto"><div class="herocopy">${lab(eb)}<h1>${F(h)}</h1><p>${F(lead)}</p></div>${big(k)}</section>`;
  const hero = (eb, h, lead, vis, cap) => `<section class="hero">${SPARK}<div class="herocopy">${lab(eb)}<h1>${F(h)}</h1><p>${F(lead)}</p></div>${vis}${cap ? `<p class="hcap">${F(cap)}</p>` : ''}</section>`;
  const link = ([t, go, src]) => /^(tel|http)/.test(go) ? `<a class="link" href="${go}"${/^http/.test(go) ? ' target="_blank" rel="noopener"' : ''}><span>${F(t)}</span><b>›</b></a>` : `<button class="link" onclick="${go}"><span>${F(t)}</span><b>›</b></button>`;
  const sec = (h, p, inner = '', links = []) => `<section class="card"><h2>${F(h)}</h2>${p ? `<p>${F(p)}</p>` : ''}${inner}${links.map(link).join('')}</section>`;
  const corner = (h, p, k, links = []) => `<section class="card"><h2>${F(h)}</h2><div class="corner">${A[k]}</div><p>${F(p)}</p>${links.map(link).join('')}</section>`;
  const side = (h, src, p, links = []) => `<section class="card"><h2>${F(h)}</h2><div class="hside"><img src="assets/${src}.jpg?v=1" alt=""><p>${F(p)}</p></div>${links.map(link).join('')}</section>`;
  const rows = l => `<div class="hrows">${l.map(([k, t, d, go], i) => `<${go ? `button onclick="${go}"` : 'div'} class="hr"><span class="hic c${i % 3}">${A[k]}</span><span class="ht"><b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</span>${go ? '<b class="chev">›</b>' : ''}</${go ? 'button' : 'div'}>`).join('')}</div>`;
  const grid = l => `<div class="hgrid">${l.map(([k, t], i) => `<div><span class="hic c${i % 3}">${A[k]}</span><b>${F(t)}</b></div>`).join('')}</div>`;
  const steps = l => `<ol class="hsteps">${l.map(([src, t, d, pos], i) => `<li><span class="hsp"><img src="assets/${src}.jpg?v=1" alt="" loading="lazy"${pos ? ` style="object-position:${pos}"` : ''}><em>${i + 1}</em></span><span class="ht"><b>${F(t)}</b><small>${F(d)}</small></span></li>`).join('')}</ol>`;
  const tiles = l => `<div class="htiles n${l.length}">${l.map(([src, t, d, go], i) => `<${go ? `button onclick="${go}"` : 'div'}><img src="assets/${src}.jpg?v=1" alt="" loading="lazy"><b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</${go ? 'button' : 'div'}>`).join('')}</div>`;
  // Usually okay (green) beside worth a call (soft red). The right-hand box is always the more urgent one.
  const pair = (a, b) => `<div class="hpair">${[a, b].map(([t, d, v], i) => `<div class="${i ? 'act' : 'ok'}"><b>${F(t)}</b><p>${F(d)}</p>${v ? `<strong>${F(v)}</strong>` : ''}</div>`).join('')}</div>`;
  const bubbles = l => `<div class="prompts">${l.map(([k, t], i) => `<div class="prompt still"><span class="qicon c${i}">${A[k]}</span><span class="bubble">${F(t)}</span></div>`).join('')}</div>`;
  const after = t => `<p class="hafter">${F(t)}</p>`;
  const feature = (cls, eb, h, p, k, links = []) => `<section class="card feature ${cls}"><div class="spot">${A[k]}</div><div class="copy">${lab(eb)}<h2>${F(h)}</h2><p>${F(p)}</p>${links.map(link).join('')}</div></section>`;
  const gtk = (...a) => feature('mint', 'Good to know', ...a);
  const headsup = (...a) => feature('hpeach', 'A little heads up', ...a);
  const trick = (...a) => feature('hyellow', 'A little trick', ...a);
  const urg = (h, lines, links = []) => `<section class="card hurg"><h2>${F(h)}</h2>${lines.map(t => `<p>${F(t)}</p>`).join('')}${links.map(link).join('')}</section>`;
  const EMERG = 'Struggling for every breath, turning blue, limp, can’t be woken, or having a seizure.';
  const crow = (k, t, d, cls = '') => `<div class="hcall ${cls}"><span class="hic">${A[k]}</span><span class="ht"><b>${F(t)}</b><small>${F(d)}</small></span></div>`;
  const band = d => crow('siren', 'Call 911', d, 'is-911');
  // ped, er and 911 in order; links sit above the 911 band.
  const calls = ({ h = 'When to get help', lead, ped, plus = [], er, now = EMERG, links = [], more = [] }) => `<section class="card hcalls${more.length ? ' has-more' : ''}"><h2>${F(h)}</h2>${lead ? `<p>${F(lead)}</p>` : ''}${ped ? crow('phone', 'Call {p} pediatrician', ped) : ''}${plus.map(x => crow(...x)).join('')}${er ? crow('hosp', 'Go to the ER', er) : ''}${links.map(link).join('')}${band(now)}${more.map(link).join('')}</section>`;
  const page = (key, html) => `<div class="quiet-category hub-page hub-detail eyebrow-raw" data-overview="Health" data-ss="1" data-hsk="${key}" style="${typeof yearTheme === 'function' ? yearTheme('Health') : ''}">${typeof detailPageTop === 'function' ? detailPageTop('Health') : ''}<div class="hc hsk">${html}</div></div>`;

  /* ---------- Story pages (Dec 21, night): built like Development's (js/dev-stories.js).
     The top card teaches one thing, every card after it is one idea you can see, and nothing is a list unless it has to be. ---------- */
  A.lips2 = g(`<path fill="#f2c3b4" d="M12 42c12-14 22-18 28-15 4 2 6 3 8 3s4-1 8-3c6-3 16 1 28 15-12 16-24 22-36 22S24 58 12 42Z"/><path d="M12 42c22 6 50 6 72 0"/>`);
  A.head2 = g(`<path fill="#fff" d="M18 48c0-18 9-31 21-31 5 0 5 5 9 5s4-5 9-5c12 0 21 13 21 31 0 16-13 26-30 26S18 64 18 48Z"/><path d="M48 6v8M44 10l4 4 4-4" stroke="${RED}"/><circle cx="38" cy="48" r="1.6" fill="${INK}"/><circle cx="58" cy="48" r="1.6" fill="${INK}"/><path d="M42 60h12"/>`);
  A.face2 = g(`<circle cx="48" cy="42" r="30" fill="#fff"/><path d="M34 34q4-3 8 0M54 34q4-3 8 0"/><path d="M36 54q12-9 24 0-12 10-24 0Z" fill="#f2c3b4"/><g fill="${RED}" stroke="none"><circle cx="27" cy="44" r="3"/><circle cx="69" cy="42" r="3"/><circle cx="32" cy="51" r="2"/></g>`);
  A.bottle2 = g(`<circle cx="48" cy="30" r="20" fill="#fff"/><ellipse cx="48" cy="38" rx="6" ry="5" fill="#f2c3b4"/><path d="M40 27h.1M56 27h.1" stroke-width="4"/><path d="M22 74c2-14 12-20 26-20s24 6 26 20M38 60l10 6 10-6"/>`);
  A.dog = g(`<path fill="#fff" d="M26 30c0-10 9-16 20-16s20 6 20 16v14c0 14-9 24-20 24S26 58 26 44Z"/><path fill="#fbebdf" d="M27 24c-9-2-16 5-15 24 1 8 9 9 14 2ZM65 24c9-2 16 5 15 24-1 8-9 9-14 2Z"/><path d="M38 36h.1M54 36h.1" stroke-width="5"/><path d="M41 48h10l-5 5ZM46 53v5"/>`);
  A.whoop = g(`<circle cx="58" cy="42" r="24" fill="#fff"/><ellipse cx="54" cy="48" rx="7" ry="8" fill="#f2c3b4"/><path d="M50 32h.1M66 32h.1" stroke-width="5"/><path d="M6 48h26m-8-8 8 8-8 8"/>`);
  A.wheeze = g(`<path d="M10 26c9-9 17 9 26 0s17 9 26 0 14 5 22 0M10 44c9-9 17 9 26 0s17 9 26 0 14 5 22 0M10 62c9-9 17 9 26 0s17 9 26 0 14 5 22 0"/>`);
  A.tub = g(`<path fill="#fff" d="M10 42h76c0 18-8 26-20 26H30C18 68 10 60 10 42Z"/><path d="M26 68l-4 7M70 68l4 7M36 32q-6-6 0-12t0-10M56 32q-6-6 0-12t0-10"/>`);
  A.cal = g(`<rect x="14" y="16" width="68" height="56" rx="8" fill="#fff"/><path d="M14 32h68M32 9v13M64 9v13"/><path d="M36 52l8 8 16-17"/>`);
  const trio = l => `<div class="symptoms">${l.map(([k, b, d], i) => `<div><span class="qicon c${i}">${A[k]}</span><strong>${F(b)}</strong><small>${F(d)}</small></div>`).join('')}</div>`;
  const shots = l => `<div class="hshots n${l.length}">${l.map(([src, b, d, alt, pos, go]) => `<${go ? `button onclick="${go}"` : 'div'} class="t"><img src="assets/${src}.jpg?v=2" alt="${F(alt || '')}"${pos ? ` style="object-position:${pos}"` : ''}><b>${F(b)}</b><small>${F(d)}</small></${go ? 'button' : 'div'}>`).join('')}</div>`;
  const wide = (src, alt, l, pos) => photo(src, alt, l, pos);
  const media = (h, src, alt, b, d, links = [], pos) => `<section class="card"><h2>${F(h)}</h2><div class="hmedia"><img src="assets/${src}.jpg?v=2" alt="${F(alt)}"${pos ? ` style="object-position:${pos}"` : ''}><div><b>${F(b)}</b><span>${F(d)}</span></div></div>${links.map(link).join('')}</section>`;
  // Numbered labels down the side of a photo, like Development's "1 · Neck, 2 · Back, 3 · Hips".
  const spots = (src, alt, l) => `<figure class="hph hspots"><img src="assets/${src}.jpg?v=2" alt="${F(alt)}">${l.map(([n, y, dx, dy]) => `<i style="left:${dx}%;top:${dy}%"></i><span style="top:${y}%">${F(n)}</span>`).join('')}</figure>`;
// "Is my baby okay, and what do I do?" Each sign beside its action, least to most urgent. Leads the top card on decision pages.
  const decide = l => `<div class="hviz hdec">${l.map(([lvl, sign, d, act]) => `<div class="l${lvl}"><span class="ht"><b>${F(sign)}</b><small>${F(d)}</small></span><em>${F(act)}</em></div>`).join('')}</div>`;
  // A video in the app's own player (hubPlay), with our photo as its cover. Nothing loads from YouTube until it's tapped.
  const video = (id, src, title, by) => `<figure class="hub-embed hvid"><button class="hub-embed-poster" data-yt="${id}" onclick="hubPlay(this,'${id}',0)" aria-label="${F('Play video: ' + title)}" style="background-image:url(assets/${src}.jpg?v=1)"><span class="hub-embed-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5Z" fill="currentColor"/></svg></span></button><figcaption><b>${F(title)}</b><small>Video · ${by}</small></figcaption></figure>`;
    const heads = (art, h, p, links = []) => feature('hpeach', 'A little heads up', h, p, art, links);
  const foot = t => t ? `<p class="foot">${F(t)}</p>` : '';

  /* ---------- Fever: is it one? → can I trust that number? → do I bring it down? → when do I call? ---------- */
  const C = { '100.4°F': '38°C', '101°F': '38.3°C', '103°F': '39.4°C' };
  function scale() {
    const n = parseFloat(feverTemp(mo())), u3 = n === 100.4;
    const top = (n - .1).toFixed(1), z = u3 ? [['z0', 'Under 100.4°', 'Not a fever'], ['z2', '100.4° or higher', 'Call now']] : [['z0', 'Under 100.4°', 'Not a fever'], ['z1', `100.4–${top}°`, 'A fever'], ['z2', `${n}° or higher`, 'Time to call']];
    return `<div class="hviz"><div class="fzones n${z.length}">${z.map(([c, a, b]) => `<div class="${c}"><i></i><b>${F(b)}</b><small>${a}</small></div>`).join('')}</div></div>`;
  }
  const fever = () => {
    const m = mo(), u3 = m < 3, t = feverTemp(m), early = (typeof feverEarlyNote === 'function' ? feverEarlyNote() : '').trim();
    const also = 'very sick or sleepy, a new rash, vomiting, diarrhea, or under 6 wet diapers a day';
    return page('fever',
      hero('Fever', u3 ? 'Warm, or a fever?' : 'Is that a fever, or {is} {s} just warm?', 'Your hand can’t always tell. A thermometer can.',
        (u3 ? photo('health/thermometer', 'A digital thermometer on a folded towel') : photo('health/temp-forehead', 'A parent holding a thermometer to a baby’s forehead', [], '50% 30%')) + scale())
      + media('Can I trust that number?', u3 ? 'health/temp-position' : 'health/thermometer', '', 'Rectal is most accurate.', u3 ? 'Got a high reading another way? Double-check it here.' : m < 6 ? 'Forehead works well, too, and it’s a lot less wriggly.' : 'Forehead or ear works well, too, and both are less wriggly.', [['Take a rectal temperature', H('sick-rectal')]], u3 ? '70% 50%' : '50% 60%')
      + (u3 ? feature('hpeach', 'A little heads up', 'Every fever counts now.', 'Call right away, even if {s} {seem|seems} fine. A serious infection can hide behind it.', 'thermo') : '')
      + sec(u3 ? 'While you wait for a call back' : 'Do I need to bring it down?', u3 ? 'Keep the milk coming. Skip medicine until {p} pediatrician okays it. It could hide the fever.' : m < 6 ? 'Not if {s’s} comfy and feeding. Miserable? Acetaminophen can help. Ask for the dose.' : 'Not if {s’s} comfy and feeding. Miserable? Acetaminophen or ibuprofen can help. Ask for the dose.',
        wide('health/fever-comfort', 'A mom feeding her baby, who’s dressed in one light layer', [['Extra milk', 45, 49, 'l'], ['One light layer', 63, 68, 'b']], '50% 30%'), u3 ? [] : [['Giving {o} medicine', H('medicine')]])
      + calls({ ped: `${t} (${C[t]}) or higher${u3 ? ', right away, day or night' : m < 6 ? ', day or night' : ''}.`, plus: [['eye', u3 ? 'Even without a fever, call if' : 'With any fever, call if', `${u3 ? '' : 'It lasts over 24 hours, '}{s} {seem|seems} very sick or sleepy, or you notice a rash, vomiting, diarrhea, ${u3 ? 'a temperature under 97.5°F (36.4°C), ' : ''}or under 6 wet diapers a day.`.replace(/^\{s\}/, '{S}')]] })
      + foot(early));
  };

  /* ---------- Rectal temperature: what am I doing? → how far? → too wriggly → what does it mean? ---------- */
// Depth by age (AAP): ½ inch under 6 months, ½ to 1 inch from 6 months.
  const tip = young => { const x = young ? 60 : 88; return `<svg class="htip" viewBox="0 0 320 106" role="img" aria-label="${young ? 'Half an inch' : 'Half an inch to one inch'} from the tip of the thermometer"><path d="M46 34h92l28-10h128a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H166l-28-10H46a14 14 0 0 1 0-28Z" fill="#fff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M46 34h${x - 46}v28H46a14 14 0 0 1 0-28Z" fill="#7fb394"/><path d="M60 34v28${young ? '' : 'M88 34v28'}" stroke="${INK}" stroke-width="2.4"/><rect x="196" y="34" width="62" height="28" rx="6" fill="#e5f2e9" stroke="${INK}" stroke-width="2"/><circle cx="280" cy="48" r="7" fill="#e5f2e9" stroke="${INK}" stroke-width="2"/><g font-family="Figtree,sans-serif" font-size="14" font-weight="700" fill="${INK}" text-anchor="middle"><text x="${young ? 62 : 56}" y="24">½ in</text>${young ? '' : '<text x="96" y="24">1 in</text>'}</g><path d="M32 92h${x - 32}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><text x="${x + 10}" y="97" font-family="Figtree,sans-serif" font-size="14" fill="#3c4540">This much, and no more</text></svg>`; };
  const rectal = () => {
    const u3 = mo() < 3;
    return page('rectal',
      hero('Rectal temperature', 'Nobody loves this one.', 'It’s quick, though, and it’s the reading you can trust most.', shots([['health/thermometer', 'Wash it', 'Add petroleum jelly', 'A digital thermometer'], ['health/temp-position', 'Knees up', 'On {p} back', 'A baby on their back, knees bent up', '72% 50%'], ['health/temp-read', 'Hold still', 'Until it beeps', 'A digital thermometer showing 99.1', '30% 50%']]))
      + sec('So, how far does it go?', mo() < 6 ? 'Only ½ inch before 6 months. If it doesn’t slide in easily, stop. Rest your hand on {p} bottom.' : 'Just the tip, ½ to 1 inch. If it doesn’t slide in easily, stop. Rest your hand on {p} bottom.', tip(mo() < 6))
      + media('Too wriggly?', 'health/temp-lap', 'A baby lying belly down across a parent’s lap', 'Try {o} across your lap.', 'Belly down, with your other hand resting on {p} back.', [], '75% 50%')
      + sec('And that number?', `At {p} age, call {p} pediatrician at ${feverTemp(mo())} (${C[feverTemp(mo())]}) or higher${mo() < 6 ? ', day or night' : ''}.`, scale() + after(u3 ? 'Seems sick with a lower number? Call anyway.' : 'Seems very sick? Call at any number.'), [['More about fevers', H('sick-fever')]])
      + gtk('Fresh from the bath?', u3 ? 'Extra warmth can raise the reading, so wait 20–30 minutes first. Already high? Call anyway.' : 'Extra warmth can raise the reading, so wait 20–30 minutes before you take it.', 'tub')
      + foot('Wash it after every use, and label it so it never ends up in a mouth.'));
  };

  /* ---------- Colds: is it just stuffy? → how do I clear it? → what about tonight? → why is it green? ---------- */
  const cold = () => {
    const m = mo(), nurse = milk() === 'nurse' || milk() === 'both';
    return page('cold',
      hero('Colds and congestion', 'Is it just a stuffy nose?', 'Lift {p} shirt and watch {o} breathe for a few seconds.',
        decide([[0, 'Just stuffy', 'Sounds snuffly, but {p} chest is relaxed and {s’s} drinking.', 'Care at home'], [1, 'Working hard', 'Skin pulls in around {p} ribs or neck, or {p} nostrils flare.', 'Go to the ER'], [2, 'Struggling', '{S’s} too breathless to cry or drink, or turning blue.', 'Call 911']])
        + video('nRV4yLRbVWQ', 'health/watch-breathing', 'What trouble breathing looks like', 'National Heart, Lung, and Blood Institute'))
      + sec('Let’s clear that little nose.', 'Do it right before a feed or sleep, up to 3 times a day.', shots([['health/nose-1', 'Saline', '2 drops a side', 'A parent putting a saline drop in a baby’s nose'], ['health/nose-2', 'Suction', 'Squeeze, then let go', 'A parent using a nose bulb on the same baby'], nurse ? ['feeding/hold-cradle', 'Feed', 'While it’s clear', 'A baby nursing'] : ['health/nose-3', 'Feed', 'While it’s clear', 'The same baby drinking from a bottle']]))
      + media('What if {s’s} struggling to drink?', 'health/quiet-feed', 'A dad feeding his baby by lamplight', 'Let {o} come up for air.', '{S} can’t breathe through a blocked nose while {s} {drink|drinks}. Try smaller feeds, more often.', [['Is {s} drinking enough?', H('ph-drink')]], '60% 40%')
      + sec('How can I help {o} sleep?', '{P} bed stays flat and empty, even now. Propping {o} up isn’t safe.', trio([['drop', 'Clear nose', 'Before bed'], ['mist', 'Cool mist', 'Out of reach'], ['crib', 'Flat crib', 'On {p} back']]))
      + headsup('Skip the cold medicine.', 'And honey, until age 1. Neither is safe for babies.', 'med')
      + corner('How long will this last?', 'Most colds ease within 7 to 10 days. Yellow or green snot along the way is common.', 'cal')
      + calls({ ped: m < 3 ? 'At the first sign of a cold, since {s’s} under 3 months. Right away for a fever of 100.4°F or higher.' : `A fever of ${feverTemp(m)} or higher, ear pain, a cold or cough past 10 days, or a cough that’s barky, whooping or wheezy.`, er: 'Skin pulling in around {p} ribs or neck, or nostrils flaring.', now: 'Too breathless to cry or drink, turning blue, limp, can’t be woken, or having a seizure.' }));
  };

  /* ---------- Tummy bugs: how do I keep milk down? → what can I give? → is it bad? → will we all get it? ---------- */
  /* Fewer, fuller feeds beside little and often: drops for breast milk, bottles for formula. */
  const little = kind => {
    const S = `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`;
    const drop = (x, w, y) => `<path transform="translate(${x} ${y}) scale(${w / 44})" stroke-width="${2.2 * 44 / w}" fill="#cfe6d7" d="M22 0c12 18 22 28 22 42a22 22 0 0 1-44 0C0 28 10 18 22 0Z"/>`;
    const bottle = (x, w, h, y) => `<g transform="translate(${x} ${y})"><path d="M${w * .3} 0h${w * .4}v${h * .13}h${-w * .4}Z" fill="#fff"/><rect y="${h * .13}" width="${w}" height="${h * .87}" rx="${w * .24}" fill="#fff"/><path d="M0 ${h * .36}H${w}V${h - w * .24}a${w * .24} ${w * .24} 0 0 1 ${-w * .24} ${w * .24}H${w * .24}a${w * .24} ${w * .24} 0 0 1 ${-w * .24} ${-w * .24}Z" fill="#cfe6d7"/></g>`;
    const art = x => `<svg viewBox="0 0 130 74" aria-hidden="true"><g fill="none" ${S}>${x}</g></svg>`;
    const f = kind === 'formula', i5 = [0, 1, 2, 3, 4];
    return `<div class="hlittle"><div>${art(f ? bottle(20, 36, 68, 3) + bottle(74, 36, 68, 3) : drop(20, 38, 13) + drop(73, 38, 13))}<b>${F('Usually')}</b><small>${F('Fewer, bigger feeds')}</small></div><div>${art(i5.map(i => f ? bottle(4 + i * 25.5, 19, 36, 35) : drop(5 + i * 25.5, 17, 45)).join(''))}<b>${F('For now')}</b><small>${F('Smaller, more often')}</small></div></div>`;
  };
  // Breast milk or formula: opens on this family's milk, and either is one tap away.
  window.hskMilk = (btn, k) => { const c = btn.closest('.hsk'); c.querySelectorAll('[data-m]').forEach(x => { x.hidden = x.dataset.m !== k; }); c.querySelectorAll('.seg button').forEach(x => { const on = x.dataset.k === k; x.classList.toggle('active', on); x.setAttribute('aria-pressed', on); }); };
  const byMilk = (on, panes) => `<div class="seg hseg" role="group">${[['breast', 'Breast milk'], ['formula', 'Formula']].map(([k, n]) => `<button type="button" data-k="${k}" class="${k === on ? 'active' : ''}" aria-pressed="${k === on}" onclick="hskMilk(this,'${k}')">${n}</button>`).join('')}</div>${['breast', 'formula'].map(k => `<div data-m="${k}"${k === on ? '' : ' hidden'}>${panes[k]}</div>`).join('')}`;
  /* Dec 23 (Yarden: vomiting and diarrhea felt like two pages in one): one is shown at a time, picked at the top. No warnings up here; When to get help has them. */
  window.hskTummy = k => { const c = document.querySelector('[data-hsk="tummy"] .hsk'); if (!c) return; c.querySelectorAll('[data-tab]').forEach(x => { x.hidden = x.dataset.tab !== k; }); c.querySelectorAll('.htabs button').forEach(b => { const on = b.dataset.k === k; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); }); };
  const tummyPage = on => page('tummy', `<div class="seg hseg htabs" role="group" aria-label="What’s going on">${[['vomit', 'Vomiting'], ['runs', 'Diarrhea']].map(([k, t]) => `<button type="button" data-k="${k}" class="${k === on ? 'active' : ''}" aria-pressed="${k === on}" onclick="hskTummy('${k}')">${t}</button>`).join('')}</div>`
    + [['vomit', vomiting], ['runs', diarrhea]].map(([k, fn]) => `<div class="htab" data-tab="${k}"${k === on ? '' : ' hidden'}>${fn()}</div>`).join(''));
  const drying = u3 => sec('Is {s} getting enough fluids?', 'Call right away if you notice any of these.', trio([['diaper', 'No wet diaper', 'In 6 hours'], ['lips2', 'Dry mouth', 'Sticky inside'], ['sad', u3 ? 'Low energy' : 'No tears', u3 ? 'Less alert' : 'When {s} {cry|cries}']]), [['More on wet diapers', H('ph-drink')]]);
  const vomiting = () => {
    const m = mo(), u3 = m < 3, k = milk();
    return hero('Vomiting', 'Is it vomiting, or just spit-up?', 'Watch how it comes out, and how {s} {feel|feels} about it.', shots([['feeding/spit-up', 'Spit-up', 'It flows out easily, often with a burp. {S’s} fine.', 'A smiling baby with a little milk on a burp cloth'], ['health/vomit', 'Vomiting', 'It comes up with force, and usually upsets {o}.', 'A dad wiping the chin of an upset baby']]))
      + sec('What should I give {o} now?', (k === 'formula' ? 'Give less in each bottle, but more often. Mix it the usual way.' : k === 'pumped' ? 'Give less in each bottle, but more often.' : 'Nurse for less time or give less in each bottle, but more often.') + ' Skip water and juice for now.', little(k === 'formula' ? 'formula' : 'breast'))
      + corner('Still coming back up?', 'Call and ask what to give {o} next. {S} may need an electrolyte drink for a few hours.', 'bottle')
      + drying(u3)
      + corner('When will {s} feel better?', 'Vomiting often stops in about a day. Diarrhea sometimes follows.', 'cal')
      + calls({ ped: u3 ? 'Today for any vomiting. Right away if it shoots out after every feed, or for a fever of 100.4°F or higher.' : `Feeds that won’t stay down, or a fever of ${feverTemp(m)} or higher.`, er: 'Green or bloody vomit.' });
  };
  const diarrhea = () => {
    const m = mo(), u3 = m < 3, k = milk();
    const bm = ['health/poop-seedy', 'Normal', 'Soft, runny and seedy, even after every feed.', 'A diaper with soft, seedy yellow poop'], fm = ['health/poop-thick', 'Normal', 'Tan or yellow, and thick like peanut butter.', 'A diaper with thick tan poop'], wet = ['health/poop-watery', 'Diarrhea', 'Watery, and more often than usual.', 'A diaper soaked with watery poop'];
    return hero('Diarrhea', 'Is that diarrhea, or just baby poop?', 'Look for a sudden change. Three or more watery poops is diarrhea.', shots(k === 'both' ? [[bm[0], 'Breast milk', 'Runny and seedy', bm[3]], [fm[0], 'Formula', 'Thick and tan', fm[3]], [wet[0], 'Diarrhea', 'Thin and watery', wet[3]]] : [k === 'formula' ? fm : bm, wet]))
      + sec('What should I give {o} now?', 'Keep up {p} usual feeds, and offer extra. It replaces what {s’s} losing.', pair(['Keep giving', k === 'formula' ? 'Formula, mixed the usual way.' : k === 'both' ? 'Breast milk, and formula mixed the usual way.' : 'Breast milk, as often as {s} {want|wants}.'], ['Skip for now', 'Water, juice and diarrhea medicine. They aren’t safe while {s’s} sick.']))
      + drying(u3)
      + corner('How long will this last?', 'It can take a week or two, even if {s} {seem|seems} fine otherwise.', 'cal')
      + calls({ ped: u3 ? 'Today for any diarrhea. Right away for a fever of 100.4°F or higher.' : `Blood in {p} poop, a fever of ${feverTemp(m)} or higher, or diarrhea past 2 weeks.` });
  };
  const tummy = () => tummyPage('vomit');

  /* ---------- Not drinking much: is it enough? → how do I get more in? → water? → when is it too little? ---------- */
  const drink = () => {
    const m = mo(), u3 = m < 3, first = days() < 6;
    return page('drink',
      hero('Feeding and hydration', 'Not interested in milk today?', first ? 'Sick babies often drink less. It’s only {p} first week, so call about any skipped feeds.' : 'Sick babies often drink less. Six or more wet diapers a day is a good sign.',
        photo('feeding/wet-diaper', 'A wet diaper beside a dry one', [['Heavy and wet', 31, 42, 'b'], ['Dry', 72, 42, 'b']], '50% 45%'))
      + media('Is that diaper even wet?', 'health/diaper-test', 'Water being poured from a spoon into a clean diaper', 'It can be hard to tell.', 'Pour 3 tablespoons of water into a clean one. That’s how a wet one feels.')
      + sec('How do I get a little more in?', m < 6 ? 'Offer little and often. Skip water until 6 months, and never thin {p} formula.' : 'Offer little and often. Small sips of water are fine now, but milk still comes first.', shots([['health/nose-2', 'Clear {p} nose', 'Easier to drink', 'A parent clearing a baby’s nose with a nose bulb', '', H('cold')], ['health/quiet-feed', 'Go somewhere dim', 'Fewer distractions', 'A dad feeding his baby by lamplight']]))
      + sec('{Are|Is} {s} getting dehydrated?', 'Call {p} pediatrician right away if you notice any of these.', trio([['lips2', 'Mouth', 'Dry or sticky'], ['head2', 'Soft spot', 'Sunken in'], u3 ? ['sad', 'Energy', 'Less alert'] : ['sad', 'Tears', 'Few or none']]))
      + calls({ ped: 'Under 6 wet diapers a day, or refusing several feeds in a row.', er: 'Sunken eyes, cool or blotchy hands and feet, or only 1 or 2 wet diapers in a day.', now: 'You can’t wake {o}.' }));
  };

  /* ---------- Skin: the press test, then how the baby seems, then the photos in Everyday care ---------- */
  const skin = () => {
    const m = mo(), u3 = m < 3;
    const T = { acne: ['care/rash-acne', 'Baby acne', 'Tiny bumps'], cradle: ['care/rash-cradle', 'Cradle cap', 'Flaky scalp'], heat: ['care/rash-heat', 'Heat rash', 'Sweaty spots'], drool: ['care/rash-drool', 'Drool rash', 'Chapped chin'], eczema: ['care/rash-eczema', 'Eczema', 'Dry patches'] };
    const three = (m < 4 ? ['acne', 'cradle', 'heat'] : ['drool', 'eczema', 'heat']).map(k => [...T[k], '', '', `openPage('chg:Daily rhythm:d:rash:${k}')`]);
    return page('skin',
      hero('Rashes and skin changes', 'First, how {are|is} {s} feeling?', 'Before the spots, look at {o}. That tells you more than the rash can.',
        decide([[0, 'Like {r}', 'Drinking well, and alert when {s’s} awake.', 'Check the spots'], [1, 'A bit sick', u3 ? 'Any fever at this age, or fussier than usual.' : 'A fever, or fussier than usual.', u3 ? 'Call right away' : 'Call today'], [1, 'Very sick', 'Pale, blotchy, or very sleepy and hard to wake.', 'Go to the ER'], [2, 'An emergency', 'You can’t wake {o}, or {s’s} struggling to breathe.', 'Call 911']]))
      + sec('Do the spots fade when pressed?', 'Press the side of a clear glass on them. On darker skin, check {p} palms and soles, too.', shots([['health/glass-fade', 'They fade', 'Usually less urgent, but {s} could still be sick.', 'A glass pressed on a pink rash, which fades under it'], ['health/glass-stay', 'They stay', 'Go to the ER now. With a fever, call 911.', 'A glass pressed on dark spots, which still show through it']]))
      + sec('What might this rash be?', 'These are common around this age.', shots(three), [['See all the common rashes', rashList()]])
      + media('Could it be an allergic reaction?', 'care/rash-hives', 'Raised pink welts on a baby’s cheek', 'Raised, itchy welts?', 'Those could be hives. Stop any new food or medicine, and call {p} pediatrician.')
      + calls({ ped: `${u3 ? 'Any fever with a rash' : 'A fever with a rash'}, blisters, pus, hives, or a rash that’s spreading.`, er: 'Spots that don’t fade, or {s} {seem|seems} very sick.', now: 'You can’t wake {o}, spots that don’t fade with a fever, or hives with a swollen face, repeated vomiting or trouble breathing.' }));
  };

  /* ---------- Fussier or sleepier: is it serious? → why won't it stop? → the thing nobody checks → I can't fix it ---------- */
  const fussy = () => {
    const m = mo(), u3 = m < 3;
    return page('fussy',
      hero('Crying, energy and behavior', 'Something feels off.', 'You know {o} best, so trust that. Wake {o} for a feed, and see how {s} {act|acts}.',
        shots([['health/tired-alert', 'Tired, but still {r}', 'Wakes up and drinks', 'A tired baby looking up at a parent'], ['health/too-sleepy', 'Too sleepy', 'Hard to wake or feed? Get care now', 'A baby who stays asleep while a parent tries to wake them']]))
      + sec('Won’t stop crying?', 'Run through the easy ones first. Recent shots can do it, too.', trio([['bottle', 'Hungry?', 'Try a feed'], ['diaper', 'Wet?', 'Fresh diaper'], ['thermo', 'Warm?', 'Take a temp']]))
      + media('Now, look at {p} toes.', 'health/check-toes', 'A parent looking between a baby’s toes', 'It could be a hair.', 'They wrap around toes, fingers and genitals. Swollen? Call now.')
      + gtk('Nothing’s working?', 'Lay {o} on {p} back in the crib and take a few minutes. Never shake a baby.', 'crib', m < 5 ? [['Ways to calm the crying', `openPage('chg:Sleep:d:crying')`]] : [])
      + calls({ ped: 'Right away for crying you can’t calm, or a cry that sounds weak or unusually high-pitched.', links: [['What they’ll probably ask you', H('ph-ask')]] }));
  };

  /* ---------- Urgent signs: complete and plain, no jokes. Six signs you can see at a glance, then the ER ones. ---------- */
  const urgent = () => {
    const m = mo(), u3 = m < 3;
    const signs = l => `<div class="hsigns">${l.map(([k, t, d]) => `<div><span class="hic">${A[k]}</span><b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</div>`).join('')}</div>`;
    const li = l => `<ul class="hulist">${l.map(([k, t, d]) => `<li><span class="hic">${A[k]}</span><span class="ht"><b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</span></li>`).join('')}</ul>`;
    return page('urgent',
      `<section class="hero hurg"><div class="herocopy">${lab('Urgent care')}<h1>${F('Call 911 now.')}</h1><p>${F('If you see any of these, don’t wait to see if they pass.')}</p></div>${signs([['lungs', 'Fighting for air', 'Grunting, or too breathless to cry or feed'], ['lips', 'Changing color', 'Blue, purple or gray lips or face'], ['moon', 'Won’t wake', 'Or {s’s} limp in your arms'], ['bolt', 'A seizure', 'Stiff or jerking, and not responding to you'], ['face2', 'Swollen face or lips', 'With hives, or trouble breathing after a food or medicine'], ['blood', 'Bleeding that won’t stop', '']])}</section>`
      + sec('Go to the ER now.', '', li([['eye', 'Ribs pulling in with each breath', 'Or nostrils flaring'], ['battery', 'A swallowed battery or magnet', 'Even if you’re not sure, and even if {s} {seem|seems} fine'], ['spots', 'Spots that don’t fade when pressed', 'With a fever? Call 911.'], ['tummy', 'Green or bloody vomit', ''], ['diaper', 'Hardly any wet diapers', 'Especially with sunken eyes, or if {s’s} very sleepy'], ['head', 'Vomiting after a bump on the head', 'Or acting differently']]))
      + (u3 ? headsup('Under 3 months, a fever can’t wait.', '100.4°F (38°C) or higher? Call {p} pediatrician right away, day or night.', 'thermo', [['How to check for a fever', H('sick-fever')]]) : '')
      + sec('Need the steps right now?', '', shots([['health/cpr', 'Infant CPR', 'Won’t wake or breathe', '', '40% 50%', H('cpr')], ['feeding/choke-back', 'Choking', 'Can’t cough or cry', '', '', "openPage('chg:Feeding:safe')"], ['health/fall', 'A fall', 'Or a bump on the head', '', '50% 40%', H('fall')], ['health/med-measure', 'Too much medicine', 'Or the wrong one', '', '', H('ph-poison')]]))
      + gtk('Not on the list?', 'If {s} {look|looks} very sick to you, that’s enough. You don’t need a match to get help.', 'heart'));
  };

  /* ---------- What they'll probably ask: what do I say? → what do they need? → can I show them? → is it too late to call? ---------- */
  const ask = () => {
    const m = mo(), d = days(), age = d < 14 ? `${Math.max(d, 1)} day${d > 1 ? 's' : ''} old` : m < 2 ? `${Math.floor(d / 7)} weeks old` : `${m} months old`;
    const note = l => `<div class="hnote"><p>${F('For example')}</p>${l.map(([a, b]) => `<div><b>${F(a)}</b><span>${F(b)}</span></div>`).join('')}</div>`;
    return page('ask',
      hero('Calling the doctor', 'What do I even say?', 'You don’t need the right words. Start here, and they’ll ask you the rest.',
        photo('health/calling', 'A dad holding his baby while he talks on the phone', [], '50% 20%') + `<div class="hviz hsay"><p>${F('“Hi, I’m calling about Maya. {S’s} ' + age + ', and {s’s} not acting like {r}.”')}</p></div>`)
      + sec('Got a minute? Jot this down.', 'They’ll probably ask. Don’t have it all? Call anyway.', note([['What’s changed', 'Coughing since last night'], ['Temperature', m < 3 ? '99.1°, rectal, at 2 pm' : '99.8°, forehead, at 2 pm'], ['Wet diapers', '6 since yesterday'], ['Medicine', 'None so far'], ['Last weight', 'It’s on {p} checkup sheet'], ['Health history', 'Allergies, or born early']]))
      + sec('Odd cough? New rash? Film it.', 'It may be gone by the time they see {o}.', wide('health/film-it', 'A parent filming a baby on a phone', [], '50% 40%'))
      + gtk('It’s 3 am. Can I still call?', 'Yes. Most offices have someone on call overnight, and this is what they’re there for.', 'moon')
      + sec('And before you hang up, ask:', '', bubbles([['phone', 'When should I call back?'], ['clock', 'How long might it last?'], ['house', 'Where do we go after hours?']]))
      + calls({ h: 'When to skip the office', more: [['Other signs {s} {need|needs} urgent care', H('ph-urgent')]] }));
  };

  /* ---------- Sick day kit: what's in it? → why a pen? → medicine? → who do I call? ---------- */
  const kit = () => {
    const m = mo();
    return page('kit',
      hero('Sick day kit', 'Your 2 am self will thank you.', 'Easier to find now than mid-cry. Get a rectal thermometer, plus petroleum jelly to go with it.',
        photo('health/kit', 'A basket with a thermometer, saline drops, a nose bulb and a medicine syringe', [['Thermometer', 22, 38, 't'], ['Saline and bulb', 45, 72, 'b'], ['Medicine syringe', 73, 56, 't']]))
      + media('Why a pen and paper, too?', 'health/med-log', 'A parent writing in a notebook', 'You’ll be half asleep.', 'Write down each temperature and dose, with the time.')
      + corner('Should I buy medicine now?', m < 3 ? 'Not without asking. Under 3 months, {p} pediatrician needs to okay any medicine.' : m < 6 ? 'Infant acetaminophen is handy. Ask for {p} dose at the next checkup.' : 'Infant acetaminophen or ibuprofen is handy. Ask for {p} dose at the next checkup.', 'med', [['Giving {o} medicine', H('medicine')]])
      + sec('Save these in your phone.', 'Look them up now, while nobody’s crying.', trio([['phone', 'Pediatrician', 'And after hours'], ['house', 'Children’s ER', 'The closest one'], ['heart', 'Poison Help', '24 hours a day']]), [['Poison Help: 1-800-222-1222', 'tel:18002221222']])
      + gtk('A quick check twice a year.', 'Medicine expires, and {p} dose changes as {s} {grow|grows}.', 'cal'));
  };

  /* ---------- A fall or a bump: do I pick {o} up? → is {s} hurt? → can {s} sleep? → what do I watch for? ---------- */
  const fall = () => page('fall',
    hero('A fall or a bump on the head', 'That sound is the worst.', 'Take a breath first. Then here’s what to look for.', photo('health/fall', 'A mom comforting her baby on a bed after a fall', [], '50% 40%'))
    + sec('Crying? Hold {o} close.', 'Look {o} over while you cuddle. More than a light bump? Call {p} pediatrician.', trio([['head', '{P} head', 'Lumps or cuts?'], ['arms', '{P} body', 'All moving?'], ['face', '{P} mood', 'Settling down?']]))
    + corner('Can I let {o} sleep?', 'Yes, if {s’s} acting like {r}. No need to wake {o} to check, unless {p} pediatrician asks you to.', 'moon')
    + calls({ h: 'Keep an eye on {o} for a few days.', lead: 'Some signs show up later. Go to the ER for any of these.', plus: [['sad', '{S’s} not acting right', 'Crying you can’t calm, refusing to feed, very sleepy, or not moving or acting as usual.'], ['pupil', 'Something looks wrong', 'Repeated vomiting, a bulging soft spot, one pupil bigger, or fluid or blood from {p} nose or ears.']], now: 'Knocked out, not moving, can’t be woken, having a seizure, struggling to breathe, or bleeding that won’t stop. Keep {o} still until help comes.', more: [['Not breathing? Start infant CPR', H('cpr')]] }));

  /* ---------- Giving medicine: is it okay? → how much? → how do I get it in? → it came back out ---------- */
  const medicine = () => {
    const m = mo();
    return page('medicine',
      heroArt('Giving medicine', 'First, is it okay at {p} age?', m < 3 ? 'Under 3 months, ask {p} pediatrician first, even for acetaminophen.' : m < 6 ? 'Only acetaminophen for now. Ibuprofen waits until 6 months.' : 'Ask {p} pediatrician whether acetaminophen or ibuprofen fits best.', 'med')
      + sec('Then, get that little dose right.', 'It goes by weight, so it changes as {s} {grow|grows}.', shots([['health/med-dose', 'Ask', '{P} pediatrician', 'A parent reading a medicine box'], ['health/med-measure', 'Measure', 'Never a spoon', 'A parent filling an oral syringe'], ['health/med-log', 'Write it down', 'Time and dose', 'A parent writing in a notebook']]))
      + sec('Tiny dose, big wriggles.', 'Aim inside {p} cheek, so {s} {do|does}n’t choke. Spat some out? Ask before giving more.', photo('health/medicine', 'A mom giving her baby medicine with an oral syringe', [['Small squirts', 41, 42, 'l'], ['Semi-upright', 63, 68, 'r']], '50% 30%'))
      + sec('Leave these ones on the shelf.', 'They aren’t safe for {o}, even in small amounts.', `<div class="hx">${['Cough and cold medicine', 'Aspirin', 'Adult medicine'].map(t => `<span>${F(t)}</span>`).join('')}</div>`)
      + `<section class="card hcalls"><h2>${F('Too much, or the wrong one?')}</h2>${crow('phone', 'Call Poison Help', 'Right away, even if {s} {seem|seems} fine. It’s free, day or night.')}${link(['Call 1-800-222-1222', 'tel:18002221222'])}${band('Trouble breathing, a swollen face or lips, or {s} won’t wake.')}</section>`);
  };

  /* ---------- Too much or the wrong medicine (Dec 28): the call comes first, never the dosing page ----------
     Sources: Poison Control (call right away, before symptoms; have the container, amount, time and weight ready); AAP: don't make a child vomit. */
  const poison = () => page('poison',
    `<section class="hero hurg"><div class="herocopy">${lab('Too much, or the wrong medicine')}<h1>${F('Call Poison Help now.')}</h1><p>${F('Don’t wait for symptoms. It’s free, day or night, and they’ll tell you what to do.')}</p></div><a class="hpoison" href="tel:18002221222">${A.phone}<span>1-800-222-1222</span></a></section>`
    + `<section class="card hcalls"><h2>${F('Any of these? Call 911 first.')}</h2>${band('Trouble breathing, a swollen face or lips, a seizure, or {s} won’t wake.')}</section>`
    + sec('What they’ll ask you.', 'Not sure? Call anyway. A guess is fine.', trio([['med', 'What it was', 'Hold the bottle'], ['clock', 'How much', 'And when'], ['scale', '{P} weight', 'Or {p} age']]))
    + gtk('Don’t make {o} throw up.', 'It can do more harm. Wait for them to tell you what to give.', 'tummy'));

  /* ---------- Infant CPR: plain and fast, no jokes ---------- */
  const cpr = () => page('cpr',
    hero('Infant CPR', 'If {s} won’t wake or breathe.', 'Shout for help and start now. You don’t have to do it perfectly.',
      photo('health/cpr', 'The heel of one hand on the center of a training manikin’s chest, the other hand on its forehead', [['Heel of one hand', 27, 57, 'br'], ['Other hand on forehead', 82, 24, 'l']], '50% 50%'))
    + sec('What to do, in order.', '', steps([['health/cpr-1', 'Tap {p} foot and shout {p} name.', 'No response, and not breathing or only gasping? Start CPR.'],
      ['health/cpr-2', 'Get 911 on the way.', 'Have someone call, or use speakerphone. Alone with no phone? Do 2 minutes of CPR first, then go call.'],
      ['health/cpr-3', 'Lay {o} on {p} back.', 'Use something firm, like the floor or a table.'],
      ['health/cpr-4', 'Push hard and fast, 30 times.', 'In the center of {p} chest, just below the nipple line. About 1½ inches deep, about 2 pushes a second. Let {p} chest come back up each time.'],
      ['health/cpr-5', 'Give 2 small breaths.', 'Tilt {p} head back a little. Cover {p} mouth and nose with your mouth, and puff until {p} chest rises.'],
      ['health/cpr-6', 'Keep going.', '30 pushes, then 2 breaths, until help takes over or {s} {start|starts} breathing.']]))
    + corner('Was {s} choking?', 'If {s’s} awake but can’t cough, cry or breathe, the steps are different.', 'bottle2', [['Infant choking first aid', "openPage('chg:Feeding:safe')"]])
    + gtk('Practice before you need it.', 'A short class lets you feel how hard to push. Many hospitals offer them, often for free.', 'hand'));

  // The card kit, shared with Health's checkup subpages (js/health-checkup-pages.js).
  window.HSK_KIT = { F, A, g, INK, mo, days, milk, H, lab, pins, photo, heroArt, hero, link, sec, corner, rows, tiles, trio, shots, media, bubbles, after, gtk, headsup, urg, crow, band, calls, video, foot, page };
  const PAGES = { 'sick-fever': fever, 'sick-temp': fever, 'sick-care': fever, 'sick-rectal': rectal, cold, 'sick-tummy': tummy, 'sick-diarrhea': () => tummyPage('runs'), fall, medicine, 'ph-poison': poison, cpr, 'ph-ask': ask, 'ph-drink': drink, 'ph-skin': skin, 'ph-fussy': fussy, 'ph-urgent': urgent, 'ph-kit': kit };
  const base = window.changesRoute;
  window.changesRoute = function (p, ...rest) {
    const [, cat, screen, a] = String(p).split(':');
    if (!window.__hskOld && !window.__hcOld && !window.__hlOld && cat === 'Health' && screen === 'd' && PAGES[a]) {
      try { return PAGES[a](); } catch (e) { console.error('health-sick-pages', a, e); }
    }
    return base.call(this, p, ...rest);
  };
})();
