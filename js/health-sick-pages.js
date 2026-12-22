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
    crib: g(`<rect x="14" y="20" width="66" height="44" rx="4" fill="#fff"/><path d="M14 48h66M27 20v28M40 20v28M54 20v28M67 20v28M18 64v9M76 64v9"/>`),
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
      + (u3 ? feature('hpeach', 'A little heads up', 'This early, every fever counts.', 'Call right away, even if {s} {seem|seems} fine. A serious infection can hide behind it.', 'thermo') : '')
      + media('Can I trust that number?', u3 ? 'health/temp-position' : 'health/thermometer', '', 'Rectal is most accurate.', u3 ? 'Got a high reading another way? Double-check it here.' : m < 6 ? 'Forehead works well, too, and it’s a lot less wriggly.' : 'Forehead or ear works well, too, and both are less wriggly.', [['Take a rectal temperature', H('sick-rectal')]], u3 ? '70% 50%' : '50% 60%')
      + sec(u3 ? 'While you wait for a call back' : 'Do I need to bring it down?', u3 ? 'A fever uses up fluids, so keep the milk coming.' : 'Not always. A fever helps {o} fight the bug, so if {s’s} comfy and feeding, you can let it be.',
        wide('health/fever-comfort', 'A mom feeding her baby, who’s dressed in one light layer', [['Extra milk', 45, 49, 'l'], ['One light layer', 63, 68, 'b']], '50% 30%')
        + after(u3 ? 'No medicine until {p} pediatrician says so. It could hide the fever.' : m < 6 ? 'Miserable? Acetaminophen can help. Ask {p} pediatrician for the dose.' : 'Miserable? Acetaminophen or ibuprofen can help. Ask for the dose.'), u3 ? [] : [['Giving {o} medicine', H('medicine')]])
      + calls({ ped: `${t} (${C[t]}) or higher${u3 ? ', right away, day or night' : m < 6 ? ', day or night' : ''}.`, plus: [['eye', u3 ? 'Even without a fever, call if' : 'With any fever, call if', `${u3 ? '' : 'It lasts over 24 hours, '}{s} {seem|seems} very sick or sleepy, or you notice a rash, vomiting, diarrhea, ${u3 ? 'a temperature under 97.5°F (36.4°C), ' : ''}or under 6 wet diapers a day.`.replace(/^\{s\}/, '{S}')]] })
      + foot(early));
  };

  /* ---------- Rectal temperature: what am I doing? → how far? → too wriggly → what does it mean? ---------- */
// Depth by age (AAP): ½ inch under 6 months, ½ to 1 inch from 6 months.
  const tip = young => { const x = young ? 60 : 88; return `<svg class="htip" viewBox="0 0 320 106" role="img" aria-label="${young ? 'Half an inch' : 'Half an inch to one inch'} from the tip of the thermometer"><path d="M46 34h92l28-10h128a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H166l-28-10H46a14 14 0 0 1 0-28Z" fill="#fff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M46 34h${x - 46}v28H46a14 14 0 0 1 0-28Z" fill="#7fb394"/><path d="M60 34v28${young ? '' : 'M88 34v28'}" stroke="${INK}" stroke-width="2.4"/><rect x="196" y="34" width="62" height="28" rx="6" fill="#e5f2e9" stroke="${INK}" stroke-width="2"/><circle cx="280" cy="48" r="7" fill="#e5f2e9" stroke="${INK}" stroke-width="2"/><g font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="${INK}" text-anchor="middle"><text x="${young ? 62 : 56}" y="24">½ in</text>${young ? '' : '<text x="96" y="24">1 in</text>'}</g><path d="M32 92h${x - 32}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><text x="${x + 10}" y="97" font-family="Inter,sans-serif" font-size="14" fill="#3c4540">This much, and no more</text></svg>`; };
  const rectal = () => {
    const u3 = mo() < 3;
    return page('rectal',
      hero('Rectal temperature', 'Nobody loves this one.', 'It’s quick, though, and it’s the reading you can trust most.', shots([['health/thermometer', 'Wash it', 'Add petroleum jelly', 'A digital thermometer'], ['health/temp-position', 'Knees up', 'On {p} back', 'A baby on their back, knees bent up', '72% 50%'], ['health/temp-read', 'Hold still', 'Until it beeps', 'A digital thermometer showing 99.1', '30% 50%']]))
      + sec('So, how far does it go?', mo() < 6 ? 'Only ½ inch before 6 months. If it doesn’t slide in easily, stop.' : 'Just the tip, ½ to 1 inch. If it doesn’t slide in easily, stop.', tip(mo() < 6) + after('Rest your hand on {p} bottom, so it moves when {s} {do|does}.'))
      + media('Too wriggly?', 'health/temp-lap', 'A baby lying belly down across a parent’s lap', 'Try {o} across your lap.', 'Belly down, with your other hand resting on {p} back.', [], '75% 50%')
      + sec('And that number?', `At {p} age, call {p} pediatrician at ${feverTemp(mo())} (${C[feverTemp(mo())]}) or higher${mo() < 6 ? ', day or night' : ''}.`, scale() + after(u3 ? 'Seems sick with a lower number? Call anyway.' : 'Seems very sick, or it lasts over 24 hours? Call at any number.'), [['More about fevers', H('sick-fever')]])
      + gtk('Fresh from the bath?', u3 ? 'Extra warmth can raise the reading, so wait 20–30 minutes first. Already high? Call anyway.' : 'Extra warmth can raise the reading, so wait 20–30 minutes before you take it.', 'tub')
      + foot('Wash it after every use, and label it so it never ends up in a mouth.'));
  };

  // Relaxed breathing beside ribs pulling in. The belly rises and the grooves deepen with each breath (css: hsk-*); both stay visible with motion off.
  const breaths = () => {
    const SKIN = '#d9a27c', DEEP = '#a9683f', LINE = '#7a4a2d';
    const body = (belly, extra) => `<svg viewBox="0 0 160 168" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round"><path d="M34 34C22 40 14 52 9 70 5 84 4 96 10 101c7 5 13-2 17-13l6-18" fill="${SKIN}" stroke="${LINE}" stroke-width="2.4"/><path d="M126 34c12 6 20 18 25 36 4 14 5 26-1 31-7 5-13-2-17-13l-6-18" fill="${SKIN}" stroke="${LINE}" stroke-width="2.4"/><path d="M58 0c1 13-3 20-13 25-12 6-17 16-17 32 0 14-4 24-7 36-6 26 0 54 12 75h94c12-21 18-49 12-75-3-12-7-22-7-36 0-16-5-26-17-32-10-5-14-12-13-25Z" fill="${SKIN}" stroke="${LINE}" stroke-width="2.4"/><ellipse class="hsk-belly" cx="80" cy="130" rx="${belly}" ry="33" fill="#e5b591"/><path d="M80 134v5" stroke="${DEEP}" stroke-width="3.4"/><circle cx="55" cy="62" r="3.2" fill="${DEEP}"/><circle cx="105" cy="62" r="3.2" fill="${DEEP}"/>${extra}</g></svg>`;
    const dips = `<g class="hsk-dips" fill="none" stroke="${DEEP}" stroke-width="4.4"><path d="M73 25q7 9 14 0"/><path d="M42 70q9 7 21 6M42 81q9 8 22 7M43 92q9 8 21 6M118 70q-9 7-21 6M118 81q-9 8-22 7M117 92q-9 8-21 6"/><path d="M47 109q22-3 33-18 11 15 33 18" stroke-width="5"/></g>`;
    const dot = (x, y, n) => `<g><circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="#b9462f" stroke-width="2.2"/><text x="${x}" y="${y + 4.8}" text-anchor="middle" font-family="Inter,sans-serif" font-size="13.5" font-weight="800" fill="#8a3a27">${n}</text></g>`;
    return `<div class="hviz hbreath"><div>${body(45, '')}<b>${F('Relaxed')}</b><small>${F('{P} belly rises and falls, and {p} chest stays smooth.')}</small></div><div class="act">${body(47, dips + dot(100, 17, 1) + dot(131, 78, 2) + dot(80, 110, 3))}<b>${F('Pulling in')}</b><small>${F('Skin sinks in at {p} neck (1), between {p} ribs (2) or under them (3).')}</small></div></div>`;
  };
  // How serious is it? Three steps, least to most, in the fever scale's own bar.
  const levels = l => `<div class="hviz"><div class="fzones hlev n${l.length}">${l.map(([c, a, b]) => `<div class="${c}"><i></i><b>${F(a)}</b><small>${F(b)}</small></div>`).join('')}</div></div>`;

  /* ---------- Colds: is it just stuffy? → how do I clear it? → what about tonight? → why is it green? ---------- */
  const cold = () => {
    const m = mo(), nurse = milk() === 'nurse' || milk() === 'both';
    return page('cold',
      hero('Colds and congestion', '{Are|Is} {s} stuffy, or working to breathe?', 'Lift {p} shirt and watch {p} ribs for a moment.',
        breaths() + levels([['z0', 'Just stuffy', 'Help {o} at home'], ['z1', 'Ribs pull in', 'Go to the ER'], ['z2', 'Struggling', 'Call 911']]))
      + sec('Such a big sniffle for a tiny nose.', 'Babies mostly breathe through their noses, so clear {p} nose before a feed.', shots([['health/nose-1', 'Saline', '2 drops in each side', 'A parent putting a saline drop in a baby’s nose'], ['health/nose-2', 'Suction', 'Squeeze, tip in, let go slowly', 'A parent using a nose bulb on the same baby'], nurse ? ['feeding/hold-cradle', 'Feed', 'While {p} nose is clear', 'A baby nursing'] : ['health/nose-3', 'Feed', 'While {p} nose is clear', 'The same baby drinking from a bottle']]) + after('Up to 3 times a day, so it doesn’t get sore.'))
      + sec('And that cough?', m < 3 ? 'Call {p} pediatrician about any cough this early, and right away if it sounds like one of these.' : 'Coughing helps clear {p} airways, and it can outlast the cold. Call right away if it sounds like one of these.', trio([['dog', 'Barky', 'Like a little dog or seal'], ['whoop', 'Whooping', 'A gasp in after coughing'], ['wheeze', 'Noisy breaths', 'A whistle or a harsh sound']]))
      + sec('What about sleep?', 'The same safe way as always, even with a stuffy nose.', trio([['crib', 'Bed flat', 'Always on {p} back'], ['mist', 'Cool mist', 'By {p} crib, out of reach'], ['med', 'No cold meds', 'They aren’t safe for babies']]) + after('Skip honey until {s’s} 1, too. It can make babies very sick.'))
      + calls({ ped: m < 3 ? 'At the first signs of a cold, since {s’s} under 3 months. A fever of 100.4°F or higher? Call right away.' : `A fever of ${feverTemp(m)} or higher, ear pain or fluid, a cold that lasts past 10 days, or a cough past 3 weeks.`, er: 'Ribs pulling in, or nostrils flaring with each breath.', now: 'Too breathless to cry or feed, turning blue, limp, can’t be woken, or having a seizure.' })
      + foot('Yellow or green snot is common as a cold runs its course.'));
  };

  /* ---------- Tummy bugs: how do I keep milk down? → what can I give? → is it bad? → will we all get it? ---------- */
  const bot = (x, w, h, y, fill) => `<g transform="translate(${x} ${y})"><path d="M${w * .3} 0h${w * .4}v${h * .1}h${-w * .4}Z" fill="#fff"/><rect x="0" y="${h * .13}" width="${w}" height="${h * .87}" rx="${w * .24}" fill="#fff"/><path d="M0 ${h * (1 - fill)}H${w}V${h - w * .24}a${w * .24} ${w * .24} 0 0 1 ${-w * .24} ${w * .24}H${w * .24}a${w * .24} ${w * .24} 0 0 1 ${-w * .24} ${-w * .24}Z" fill="#cfe6d7"/></g>`;
  const dr = (x, w, y) => `<path transform="translate(${x} ${y}) scale(${w / 44})" stroke-width="${2.2 * 44 / w}" fill="#cfe6d7" d="M22 0c12 18 22 28 22 42a22 22 0 0 1-44 0C0 28 10 18 22 0Z"/>`;
  // Fewer, fuller feeds beside little and often: drops of milk for nursing families, bottles for bottle families.
  const little = nurse => {
    const art = x => `<svg viewBox="0 0 130 76" aria-hidden="true"><g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round">${x}</g></svg>`;
    const five = [0, 1, 2, 3, 4].map(i => nurse ? dr(5 + i * 25.5, 17, 46) : bot(4 + i * 25.5, 19, 36, 37, .6)).join('');
    const two = nurse ? dr(18, 40, 14) + dr(73, 40, 14) : bot(18, 38, 70, 3, .72) + bot(74, 38, 70, 3, .72);
    return `<div class="hviz hbot"><div>${art(two)}<b>${F('Usually')}</b><small>${F('Fewer, fuller feeds')}</small></div><div>${art(five)}<b>${F('For now')}</b><small>${F('Little and often')}</small></div></div>`;
  };
  // Spit-up flows, vomit shoots: the difference a parent can see.
  const FLOW = () => { const head = `<path fill="#fff" d="M34 78c-6-8-9-17-9-26 0-19 14-33 33-33 15 0 26 9 29 22l8 11c1 2 0 4-2 4h-5v7c0 5-4 9-9 9h-6v6"/><path d="M71 40h.1" stroke-width="5"/><path d="M50 48c-5-2-9 2-7 7 1 4 5 5 8 3"/>`;
    const art = x => `<svg viewBox="0 0 150 92" aria-hidden="true"><g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${head}${x}</g></svg>`;
    return `<div class="hviz hbot"><div>${art('<path d="M85 62c3 5 1 10-1 14-2 5-3 9-1 13" stroke="#7fb394" stroke-width="6"/>')}<b>${F('Spit-up')}</b><small>${F('Dribbles out, often with a burp. {S} {don’t|doesn’t} seem to mind.')}</small></div><div>${art('<path d="M91 56c20-6 40 0 53 18l-9 10c-9-13-24-19-44-17Z" fill="#a9d0b8" stroke="#5f9878" stroke-width="2.2"/><path d="M146 84h.1M137 89h.1M128 84h.1" stroke="#5f9878" stroke-width="5"/>')}<b>${F('Vomit')}</b><small>${F('Comes up with force, and usually upsets {o}.')}</small></div></div>`; };
  const tummy = () => {
    const m = mo(), u3 = m < 3, k = milk();
    const feed = { nurse: 'Keep nursing, but for less time and more often. Small feeds are easier to keep down.', pumped: 'Give {p} milk in smaller bottles, more often. It’s easier to keep down.', formula: 'Give smaller bottles, more often. If formula keeps coming up, call before the next one.', both: 'Nurse for less time, more often. If formula keeps coming up, call before the next bottle.' }[k];
    const ors = { nurse: 'Many nursing babies don’t. Ask if even short feeds come back up.', pumped: 'Often not. Ask if even small bottles come back up.', formula: '{P} pediatrician may swap formula for an electrolyte drink for a few hours.', both: 'Breast milk is often enough. Ask if it won’t stay down, or if formula won’t.' }[k];
    const lasts = `<div class="hlast"><div><b>${F('Vomiting')}</b><i style="width:16%"></i><small>${F('About a day')}</small></div><div><b>${F('Diarrhea')}</b><i style="width:100%"></i><small>${F('Up to 2 weeks')}</small></div></div>`;
    return page('tummy',
      hero('Vomiting and diarrhea', 'Was that more than spit-up?', u3 ? 'If it was, call {p} pediatrician today, since {s’s} under 3 months.' : 'Watch how it comes out. That tells you more than how much there is.', FLOW())
      + sec('Is this a bad one?', '', u3 ? pair(['Usually okay', 'Milk that dribbles up after feeds, and soft, seedy poop.'], ['Call today', 'Real vomiting or watery poop. Shoots out after every feed? Call right away.'])
        : pair(['Usually okay', 'A few loose poops or a vomit or two, but still feeding and peeing.'], ['Call {p} pediatrician', 'Can’t keep feeds down, bloody poop, a dry mouth, or no pee in 6 hours.']), [['Is {s} drinking enough?', H('ph-drink')]])
      + sec('So, how do I feed {o}?', feed, little(k === 'nurse' || k === 'both'))
      + sec('Does {s} need electrolytes?', ors, trio([['tummy', 'Milk won’t stay', 'Even in small feeds'], ['drop', 'Watery poop', 'Again and again'], ['diaper', 'Dry diapers', 'Fewer wet than usual']]) + after('See any of these? Call and ask how much to give. Don’t use water or juice, or water down formula.'))
      + sec('The vomiting goes first.', 'It often stops in about a day. The diapers take their time.', lasts + after('Diarrhea stings, so use a thick diaper cream. Skip diarrhea medicine, since it isn’t safe for babies.'))
      + calls({ ped: u3 ? 'Right away for a fever of 100.4°F or higher.' : `A fever of ${feverTemp(m)} or higher, or diarrhea that lasts past 2 weeks.`, er: 'Green or bloody vomit.' })
      + foot('Wash with soap and water after every diaper, so it doesn’t go around the whole family.'));
  };

  /* ---------- Not drinking much: is it enough? → how do I get more in? → water? → when is it too little? ---------- */
  const drink = () => {
    const m = mo(), u3 = m < 3, first = days() < 6;
    return page('drink',
      hero('Feeding and hydration', 'Not interested in milk today?', 'Sick babies often drink less. {P} diapers can tell you if {s’s} still getting enough.',
        photo('feeding/wet-diaper', 'A wet diaper beside a dry one', [['Heavy and wet', 31, 42, 'b'], ['Dry', 72, 42, 'b']], '50% 45%'), first ? 'It’s only {p} first week, so call about any skipped feeds.' : 'Six or more wet ones a day is a good sign.')
      + media('Is that diaper even wet?', 'health/diaper-test', 'Water being poured from a spoon into a clean diaper', 'It can be hard to tell.', 'Pour 3 tablespoons of water into a clean one. That’s how a wet one feels.')
      + sec('How do I get a little more in?', 'Offer little and often. A few sips still count.', shots([['health/nose-2', 'Clear {p} nose', 'So it’s easier to drink', 'A parent clearing a baby’s nose with a nose bulb', '', H('cold')], ['health/quiet-feed', 'Go somewhere dim', '{S} may drink better sleepy', 'A dad feeding his baby by lamplight']]) + after(m < 6 ? 'Skip water until 6 months. Milk gives {o} the fluid {s} {need|needs}, and formula should never get extra water.' : 'Small sips of water are fine now, but milk still comes first.'))
      + sec('{Are|Is} {s} getting dehydrated?', 'Call {p} pediatrician right away if you notice any of these.', trio([['lips2', 'Mouth', 'Dry or sticky inside'], ['head2', 'Soft spot', 'Sunken in on {p} head'], u3 ? ['sad', 'Energy', 'Less alert than usual'] : ['sad', 'Tears', 'Few or none when {s} {cry|cries}']]))
      + calls({ ped: 'Under 6 wet diapers a day, or refusing several feeds in a row.', er: 'Sunken eyes, cool or blotchy hands and feet, or only 1 or 2 wet diapers in a day.', now: 'You can’t wake {o}.' }));
  };

  /* ---------- Skin: the press test, then how the baby seems, then the photos in Everyday care ---------- */
  const press = () => {
    const dots = (o) => [[30, 34], [48, 26], [64, 38], [38, 52], [56, 56], [72, 58], [24, 58], [50, 42]].map(([x, y], i) => `<circle cx="${x + 12}" cy="${y + 6}" r="${2.6 + (i % 3) * .6}" fill="${o ? '#8d3550' : '#c9705c'}"/>`).join('');
    const one = (stay) => `<svg viewBox="0 0 120 92" aria-hidden="true"><rect width="120" height="92" rx="14" fill="#f3dccb"/>${dots(stay)}<circle cx="60" cy="48" r="32" fill="${stay ? '#ffffff55' : '#f8e8dcf2'}" stroke="${INK}" stroke-width="2.4"/><path d="M40 34q6-9 15-11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
    return `<div class="hviz hpress"><div>${one(false)}<b>${F('They fade')}</b><small>${F('A good sign, but not an all-clear. Go by how {s’s} acting.')}</small></div><div class="act">${one(true)}<b>${F('They stay')}</b><small>${F('Go to the ER now, even if {s} {seem|seems} fine.')}</small></div></div>`;
  };
  const skin = () => {
    const m = mo(), u3 = m < 3;
    const T = { acne: ['care/rash-acne', 'Baby acne', 'Tiny bumps on {p} face'], cradle: ['care/rash-cradle', 'Cradle cap', 'Flakes on {p} scalp'], heat: ['care/rash-heat', 'Heat rash', 'Bumps where {s} {sweat|sweats}'], drool: ['care/rash-drool', 'Drool rash', 'Chapped skin by {p} mouth'], eczema: ['care/rash-eczema', 'Eczema', 'Dry, itchy patches'] };
    const three = (m < 4 ? ['acne', 'cradle', 'heat'] : ['drool', 'eczema', 'heat']).map(k => [...T[k], '', '', `openPage('chg:Daily rhythm:d:rash:${k}')`]);
    return page('skin',
      hero('Rashes and skin changes', 'Where did that come from?', 'Look at {o} first. How {s’s} acting matters, whatever the spots do.', shots([['health/tired-alert', 'Acting like {r}', 'Feeding, and alert when {s’s} awake. Check the spots next.', 'An alert baby looking up at a parent'], ['health/too-sleepy', 'Not {r}', 'Hard to wake, pale or blotchy. Go to the ER, whatever the spots do.', 'A baby who stays asleep while a parent tries to wake them']]).replace('hshots', 'hshots is-pair'))
      + sec('Now, press a clear glass on the spots.', '', press() + after('On darker skin, check {p} palms, soles and the roof of {p} mouth, too.'))
      + sec('So, which rash is it?', 'These are common around this age.', shots(three), [['See all the common rashes', rashList()]])
      + media('Itchy welts after a new food?', 'care/rash-hives', 'Raised pink welts on a baby’s cheek', 'Those could be hives.', 'Stop the new food or medicine, and call {p} pediatrician.')
      + calls({ ped: `${u3 ? 'Any fever with a rash' : 'A fever with a rash'}, blisters, pus, or a rash that’s spreading.`, er: 'Spots that don’t fade, or {s’s} not acting like {r}.', now: 'You can’t wake {o}, spots that don’t fade with a fever, or hives with a swollen face, repeated vomiting or trouble breathing.' }));
  };

  /* ---------- Fussier or sleepier: is it serious? → why won't it stop? → the thing nobody checks → I can't fix it ---------- */
  const fussy = () => {
    const m = mo(), u3 = m < 3;
    return page('fussy',
      hero('Crying, energy and behavior', 'Something feels off.', 'You know {o} best, so trust that. How {s} {act|acts} when {s’s} awake can tell you a lot.',
        shots([['health/tired-alert', 'Tired, but still {r}', '{S} {wake|wakes}, {look|looks} at you and {drink|drinks}.', 'A tired baby looking up at a parent'], ['health/too-sleepy', 'Too sleepy', '{S’s} limp, hard to wake or too sleepy to feed. Get care now.', 'A baby who stays asleep while a parent tries to wake them']]).replace('hshots', 'hshots is-pair'),
        u3 ? 'Sleeping through a feed? Wake {o} and offer milk.' : 'Sleeping through {p} feeds? Wake {o}. {S} still {need|needs} the fluids.')
      + sec('Won’t stop crying?', 'Run through the easy ones first.', trio([['bottle', 'Hungry?', 'Offer {o} a feed'], ['diaper', 'Wet?', 'Try a fresh diaper'], ['thermo', 'Warm?', 'Check for a fever']]) + after('Shots in the last day or two? Fussy or sleepy is common, and it usually passes quickly.'))
      + media('Now, look at {p} toes.', 'health/check-toes', 'A parent looking between a baby’s toes', 'It could be a hair.', 'One can wrap around a toe, a finger or {p} genitals. Tight or swollen? Call now.')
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
      + sec('Need the steps right now?', '', shots([['health/cpr', 'Infant CPR', 'Won’t wake or breathe', '', '40% 50%', H('cpr')], ['feeding/choke-back', 'Choking', 'Can’t cough or cry', '', '', "openPage('chg:Feeding:safe')"], ['health/fall', 'A fall', 'Or a bump on the head', '', '50% 40%', H('fall')], ['health/med-measure', 'Too much medicine', 'Or the wrong one', '', '', H('medicine')]]))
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
      hero('Sick day kit', 'Your 2 am self will thank you.', 'It’s much easier to find a thermometer now than with {o} crying on your hip.',
        photo('health/kit', 'A basket with a thermometer, saline drops, a nose bulb and a medicine syringe', [['Thermometer', 22, 38, 't'], ['Saline and bulb', 45, 72, 'b'], ['Medicine syringe', 73, 56, 't']]), 'Get a thermometer that works rectally, and petroleum jelly to go with it.')
      + media('Why a pen and paper, too?', 'health/med-log', 'A parent writing in a notebook', 'You’ll be half asleep.', 'Write down each temperature and dose, with the time.')
      + corner('Should I buy medicine now?', m < 3 ? 'Not without asking. Under 3 months, {p} pediatrician needs to okay any medicine.' : m < 6 ? 'Infant acetaminophen is handy. Ask for {p} dose at the next checkup.' : 'Infant acetaminophen or ibuprofen is handy. Ask for {p} dose at the next checkup.', 'med', [['Giving {o} medicine', H('medicine')]])
      + sec('Save these in your phone.', 'Look them up now, while nobody’s crying.', trio([['phone', 'Pediatrician', 'And after hours'], ['house', 'Children’s ER', 'The closest one'], ['heart', 'Poison Help', '24 hours a day']]), [['Poison Help: 1-800-222-1222', 'tel:18002221222']])
      + gtk('A quick check twice a year.', 'Medicine expires, and {p} dose changes as {s} {grow|grows}.', 'cal'));
  };

  /* ---------- A fall or a bump: do I pick {o} up? → is {s} hurt? → can {s} sleep? → what do I watch for? ---------- */
  const fall = () => page('fall',
    hero('A fall or a bump on the head', 'That sound is the worst.', 'Most falls from a bed or couch don’t cause lasting harm. Take a breath first.', photo('health/fall', 'A mom comforting her baby on a bed after a fall', [], '50% 40%'))
    + `<section class="card hurg"><h2>${F('Knocked out or not moving?')}</h2><div class="corner">${A.siren}</div><p>${F('Don’t pick {o} up. Call 911 and keep {o} still.')}</p>${link(['Not breathing? Start infant CPR', H('cpr')])}</section>`
    + sec('Crying? Hold {o} close.', 'Then look {o} over while you cuddle.', trio([['head', '{P} head', 'Is there a lump or a cut?'], ['arms', '{P} body', 'Arms and legs moving?'], ['face', '{P} mood', 'Settling down with you?']]) + after('More than a light bump, or you’re not sure? Call {p} pediatrician. They’ll ask how far {s} fell, and onto what.'))
    + corner('Can I let {o} sleep?', 'Yes. No need to wake {o} to check, either, unless {p} pediatrician asks you to.', 'moon')
    + calls({ h: 'Keep an eye on {o} for a few days.', lead: 'Some signs show up later. Go to the ER for any of these.', plus: [['sad', '{S’s} not acting right', 'Crying you can’t calm, refusing to feed, very sleepy, or not moving or acting as usual.'], ['pupil', 'Something looks wrong', 'Repeated vomiting, a bulging soft spot, one pupil bigger, or fluid or blood from {p} nose or ears.']], now: 'Knocked out, can’t be woken, having a seizure, struggling to breathe, or bleeding that won’t stop.' }));

  /* ---------- Giving medicine: is it okay? → how much? → how do I get it in? → it came back out ---------- */
  const medicine = () => {
    const m = mo();
    return page('medicine',
      hero('Giving medicine', 'Tiny dose, big wriggles.', m < 3 ? 'Under 3 months, ask {p} pediatrician before any medicine, even acetaminophen.' : m < 6 ? 'For now, that means acetaminophen only. Ibuprofen has to wait until 6 months.' : '{P} pediatrician can tell you whether acetaminophen or ibuprofen is the better fit.',
        photo('health/medicine', 'A mom giving her baby medicine with an oral syringe', [['Small squirts', 41, 42, 'l'], ['Semi-upright', 63, 68, 'r']], '50% 30%'), 'Aim inside {p} cheek. The back of {p} throat can make {o} choke.')
      + sec('But first, get the dose right.', 'It goes by weight, so it changes as {s} {grow|grows}.', shots([['health/med-dose', 'Ask', 'Call, then check the label', 'A parent reading a medicine box'], ['health/med-measure', 'Measure', 'Use a syringe, not a spoon', 'A parent filling an oral syringe'], ['health/med-log', 'Write it down', 'So nobody gives it twice', 'A parent writing in a notebook']]) + after('Did {s} spit it out? Don’t give more. Ask {p} pediatrician or pharmacist first.'))
      + sec('Leave these ones on the shelf.', 'They aren’t safe for {o}, even in small amounts.', `<div class="hx">${['Cough and cold medicine', 'Aspirin', 'Adult medicine'].map(t => `<span>${F(t)}</span>`).join('')}</div>`)
      + `<section class="card hcalls"><h2>${F('Too much, or the wrong one?')}</h2>${crow('phone', 'Call Poison Help', 'Right away, even if {s} {seem|seems} fine. It’s free, day or night.')}${link(['Call 1-800-222-1222', 'tel:18002221222'])}${band('Trouble breathing, a swollen face or lips, or {s} won’t wake.')}</section>`);
  };

  /* ---------- Infant CPR: plain and fast, no jokes ---------- */
  const cpr = () => page('cpr',
    hero('Infant CPR', 'If {s} won’t wake or breathe.', 'Shout for help and start now. You don’t have to do it perfectly.',
      photo('health/cpr', 'The heel of one hand on the center of a training manikin’s chest, the other hand on its forehead', [['Heel of one hand', 27, 57, 'br'], ['Other hand on forehead', 82, 24, 'l']], '50% 50%'), 'Press in the center of {p} chest, just below the nipple line.')
    + sec('What to do, in order.', '', steps([['health/cpr-1', 'Tap {p} foot and shout {p} name.', 'No response, and not breathing or only gasping? Start CPR.'],
      ['health/cpr-2', 'Get 911 on the way.', 'Have someone call, or use speakerphone. Alone with no phone? Do 2 minutes of CPR first, then go call.'],
      ['health/cpr-3', 'Lay {o} on {p} back.', 'Use something firm, like the floor or a table.'],
      ['health/cpr-4', 'Push hard and fast, 30 times.', 'About 1½ inches deep, about 2 pushes a second. Let {p} chest come back up each time.'],
      ['health/cpr-5', 'Give 2 small breaths.', 'Tilt {p} head back a little. Cover {p} mouth and nose with your mouth, and puff until {p} chest rises.'],
      ['health/cpr-6', 'Keep going.', '30 pushes, then 2 breaths, until help takes over or {s} {start|starts} breathing.']]))
    + corner('Was {s} choking?', 'If {s’s} awake but can’t cough, cry or breathe, the steps are different.', 'bottle2', [['Infant choking first aid', "openPage('chg:Feeding:safe')"]])
    + gtk('Practice before you need it.', 'A short class lets you feel how hard to push. Many hospitals offer them, often for free.', 'hand'));

  const PAGES = { 'sick-fever': fever, 'sick-temp': fever, 'sick-care': fever, 'sick-rectal': rectal, cold, 'sick-tummy': tummy, fall, medicine, cpr, 'ph-ask': ask, 'ph-drink': drink, 'ph-skin': skin, 'ph-fussy': fussy, 'ph-urgent': urgent, 'ph-kit': kit };
  const base = window.changesRoute;
  window.changesRoute = function (p, ...rest) {
    const [, cat, screen, a] = String(p).split(':');
    if (!window.__hskOld && !window.__hcOld && !window.__hlOld && cat === 'Health' && screen === 'd' && PAGES[a]) {
      try { return PAGES[a](); } catch (e) { console.error('health-sick-pages', a, e); }
    }
    return base.call(this, p, ...rest);
  };
})();
