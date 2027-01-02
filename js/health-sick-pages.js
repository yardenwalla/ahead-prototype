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
  // The last two words travel together, so a line never ends with one word alone. Copy never gets cut to fix a wrap (Yarden, Dec 30).
  const N = s => window.__hub.F(s); // narrow tiles wrap naturally
  const F = s => { const t = window.__hub.F(s); return typeof t === 'string' && t.length > 20 && !t.includes('<') ? t.replace(/ ([^\s]{1,12})$/, '\u00a0$1') : t; };
  const INK = '#205b42', MINT = '#e3f0e6', PEACH = '#fbebdf', LAV = '#e6e9f8', RED = '#c4553f';
  const mo = () => (typeof actualMonth === 'function' ? actualMonth() : 4);
  const days = () => { try { return Math.floor((NOW - parse(profile.dob)) / 864e5); } catch (e) { return 99; } };
  const milk = () => { const p = typeof profile !== 'undefined' ? profile : {}; return p.feed === 'Formula' ? 'formula' : p.feed === 'Both' ? 'both' : p.feedHow === 'Bottle' ? 'pumped' : 'nurse'; };
  const H = id => `openPage('chg:Health:d:${id}')`;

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
  const qa = l => `<div class="fin-qa">${l.map(([k, q, a], i) => `<div class="q"><span class="hic c${i % 3}">${A[k]}</span><div><b>${F(q)}</b><p>${F(a)}</p></div></div>`).join('')}</div>`;
  const tap = l => `<div class="tapgrid">${l.map(([k, t, go], i) => `<button onclick="${go}"><span class="hic c${i % 3}">${A[k]}</span><b>${F(t)}</b></button>`).join('')}</div>`;
  const rows = l => `<div class="hrows">${l.map(([k, t, d, go], i) => `<${go ? `button onclick="${go}"` : 'div'} class="hr"><span class="hic c${i % 3}">${A[k]}</span><span class="ht"><b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</span>${go ? '<b class="chev">›</b>' : ''}</${go ? 'button' : 'div'}>`).join('')}</div>`;
  const grid = l => `<div class="hgrid">${l.map(([k, t], i) => `<div><span class="hic c${i % 3}">${A[k]}</span><b>${N(t)}</b></div>`).join('')}</div>`;
  const steps = l => `<ol class="hsteps">${l.map(([src, t, d, pos], i) => `<li><span class="hsp"><img src="assets/${src}.jpg?v=1" alt="" loading="lazy"${pos ? ` style="object-position:${pos}"` : ''}><em>${i + 1}</em></span><span class="ht"><b>${F(t)}</b><small>${F(d)}</small></span></li>`).join('')}</ol>`;
  const tiles = l => `<div class="htiles n${l.length}">${l.map(([src, t, d, go], i) => `<${go ? `button onclick="${go}"` : 'div'}><img src="assets/${src}.jpg?v=1" alt="" loading="lazy"><b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</${go ? 'button' : 'div'}>`).join('')}</div>`;
  // Usually okay (green) beside worth a call (soft red). The right-hand box is always the more urgent one.
  const pair = (a, b) => `<div class="hpair">${[a, b].map(([t, d, v], i) => `<div class="${i ? 'act' : 'ok'}"><b>${F(t)}</b><p>${N(d)}</p>${v ? `<strong>${F(v)}</strong>` : ''}</div>`).join('')}</div>`;
  const bubbles = l => `<div class="prompts">${l.map(([k, t], i) => `<div class="prompt still"><span class="qicon c${i}">${A[k]}</span><span class="bubble">${F(t)}</span></div>`).join('')}</div>`;
  const after = t => `<p class="hafter">${F(t)}</p>`;
  const feature = (cls, eb, h, p, k, links = []) => `<section class="card feature ${cls}"><div class="spot">${A[k]}</div><div class="copy">${lab(eb)}<h2>${F(h)}</h2><p>${F(p)}</p>${links.map(link).join('')}</div></section>`;
  const gtk = (...a) => feature('mint', 'Good to know', ...a);
  const headsup = (...a) => feature('hpeach', 'A little heads up', ...a);
  const trick = (...a) => feature('hyellow', 'A little trick', ...a);
  const urg = (h, lines, links = []) => `<section class="card hurg"><h2>${F(h)}</h2>${lines.map(t => `<p>${F(t)}</p>`).join('')}${links.map(link).join('')}</section>`;
  const EMERG = '{S’s} struggling to breathe, blue, limp, having a seizure, or won’t wake.';
  const crow = (k, t, d, cls = '') => `<div class="hcall ${cls}"><span class="hic">${A[k]}</span><span class="ht"><b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</span></div>`;
  const band = d => crow('siren', 'Call 911', d, 'is-911');
  // One help card everywhere (Yarden, Dec 29: "why do we need 3 separate cards for pediatrician, er, and 911"). One sentence on when to call,
  // then at most one red row with only this page's own signs. The row opens Emergencies, which owns the full list.
  const calls = ({ h = 'When to call {p} pediatrician', p = '', now = '', links = [] }) => `<section class="card hcalls${now ? '' : ' has-more'}"><h2>${F(h)}</h2>${p ? `<p>${F(p)}</p>` : ''}${links.map(link).join('')}${now ? `<button class="hcall is-911" onclick="${H('ph-urgent')}"><span class="ht"><b>${F('Signs that can’t wait')}</b><small>${F(now)}</small></span><b class="chev">›</b></button>` : ''}</section>`;
  const CANTWAIT = ['Signs that can’t wait', H('ph-urgent')];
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
    return page('fever',
      hero('Fever', '{S} {feel|feels} warm.', 'Your hand can’t tell you if it’s a fever. A thermometer can.',
        (u3 ? photo('health/thermometer', 'A digital thermometer on a folded towel') : photo('health/temp-forehead', 'A parent holding a thermometer to a baby’s forehead', [], '50% 30%')) + scale())
      + sec('Pick the way that works for you.', u3 ? 'Rectal is the most accurate, but you don’t have to do it. If any of these is high, call.' : 'Rectal is the most accurate, but you’ve got easier options.', shots(WAYS(u3)))
      + (u3 ? corner('At this age, always call.', 'Even if {s} {seem|seems} fine. They may want to see {o} right away and run tests, to be safe.', 'phone') : '')
      + sec(u3 ? 'While you wait for a call back.' : 'The fever’s helping, believe it or not.', u3 ? 'Keep the milk coming. Skip medicine until {p} pediatrician okays it. It could hide the fever.' : m < 6 ? 'It fights the germs. If {s’s} comfy and feeding, let it be. If not, ask about infant Tylenol.' : 'It fights the germs. If {s’s} comfy and feeding, let it be. If not, ask about medicine.',
        (milk() === 'nurse' || milk() === 'both' ? wide('feeding/hold-cradle', 'A mom nursing her baby, who’s dressed in one light layer', [['Extra milk', 53, 45, 'r'], ['One light layer', 58, 62, 'b']], '50% 60%') : wide('health/fever-comfort', 'A mom feeding her baby, who’s dressed in one light layer', [['Extra milk', 45, 49, 'l'], ['One light layer', 63, 68, 'b']], '50% 30%')), u3 ? [] : [['Giving {o} medicine', H('medicine')]])
      + (u3 ? '' : corner('When can {s} go back to childcare?', 'Usually once {s’s} had no fever for 24 hours, without any medicine.', 'house'))
      + (u3 ? calls({ p: `Day or night, at ${t} (${C[t]}) or higher, or under 97.5°F (36.4°C). Same for any number if {s} {seem|seems} very sick or sleepy.`, now: 'Go to the ER if you can’t reach anyone. Call 911 if {s’s} limp, struggling to breathe or won’t wake.' })
        : calls({ p: `At ${t}, or if it lasts past a day. Sooner if {s} {seem|seems} very sick or sleepy, won’t drink, or {have|has} a rash, vomiting or diarrhea.`, links: [CANTWAIT] }))
      + foot(early));
  };

  /* ---------- Taking a temperature (Dec 29, Yarden: not everyone is comfortable with rectal). One way at a time, picked at the top.
     AAP: rectal is most accurate, forehead next (any age), armpit is the least accurate but fine for a first check, ear from 6 months.
     Depth: 1/2 inch under 6 months, 1/2 to 1 inch from 6 months. ---------- */
  const WAYS = u3 => [['health/temp-forehead', 'Forehead', 'Quick and easy', 'A parent holding a thermometer to a baby’s forehead', '50% 30%', H('temp-forehead')], ['health/temp-armpit', 'Armpit', u3 ? 'Call at 99°F' : 'Recheck at 99°F', 'A parent hugging a baby’s arm down against their side', '60% 60%', H('temp-armpit')], ['health/temp-jelly', 'Rectal', 'Most accurate', 'A hand dabbing petroleum jelly on a thermometer tip', '40% 50%', H('sick-rectal')]];
  window.hskWay = k => { const c = document.querySelector('[data-hsk="temp"] .hsk'); if (!c) return; c.querySelectorAll('[data-tab]').forEach(x => { x.hidden = x.dataset.tab !== k; }); c.querySelectorAll('.htabs button').forEach(b => { const on = b.dataset.k === k; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); }); };
  const temps = on => {
    const m = mo(), u3 = m < 3;
    // Seattle Children's: an armpit fever starts at 99°F; rectal, forehead and ear at 100.4°F.
    const check = u3 ? corner('100.4°F or higher? Call.', 'Day or night. Call, too, if {s} {seem|seems} sick with a lower number.', 'phone') : '';
    const pitCheck = u3 ? corner('99°F or higher? Call.', 'Armpit numbers run low, so that can be a fever. Call, too, if {s} {seem|seems} sick.', 'phone') : corner('99°F or higher? Check again.', 'Armpit numbers run low, so that can be a fever. Try forehead or rectal to be sure.', 'phone', [['When a fever means a call', H('sick-fever')]]);
    const bath = gtk('Just had a bath?', u3 ? 'It can raise the number, so wait 20–30 minutes. Already high? Call anyway.' : 'Wait 20–30 minutes. Being warm or bundled up can raise the number.', 'tub');
    const panes = {
      forehead: hero('Forehead temperature', 'No undressing, no wriggling.', 'It’s the next best thing to rectal. Sweep or aim it the way the box shows.', photo('health/temp-forehead', 'A parent holding a thermometer to a baby’s forehead', [], '50% 30%'))
        + (u3 ? check : corner('100.4°F or higher is a fever.', `Call at ${feverTemp(m)}, or sooner if {s} {seem|seems} very sick.`, 'phone', [['When a fever means a call', H('sick-fever')]])) + (m < 6 ? corner('Got an ear thermometer?', 'Wait until about 6 months. {P} ear canals are too small now, so it can read wrong.', 'thermo') : corner('Got an ear thermometer?', 'That works now, too. {P} ear canals are finally big enough.', 'thermo')) + bath,
      armpit: hero('Armpit temperature', 'It’s basically a cuddle.', 'It’s the least exact, but it’s fine for a first check.', photo('health/temp-armpit', 'A parent hugging a baby’s arm down against their side', [['Tip goes in here', 61, 49, 'l'], ['Arm stays down', 72, 84, 'l']], '50% 60%'))
        + sec('Get the tip on bare skin.', 'Slip it under {p} clothes, then hold {p} arm down until it beeps.')
        + pitCheck + bath,
      rectal: hero('Rectal temperature', 'Nobody loves this one.', 'It’s quick, though, and it’s the one pediatricians trust most.', shots([['health/temp-jelly', 'Dab the tip', 'Petroleum jelly', 'A finger dabbing petroleum jelly on the tip of a thermometer'], ['health/temp-position', 'Knees up', 'On {p} back', 'A baby on their back, knees bent up', '72% 50%'], ['health/temp-read', 'Read it', 'After the beep', 'A digital thermometer showing 99.1', '30% 50%']]))
        + corner('Slide a diaper under {o}.', 'This can make {o} poop on the spot.', 'diaper')
        + sec('Only the tip goes in.', `That’s ${m < 6 ? '½ inch' : '½ to 1 inch'}. If it doesn’t slide in easily, stop. Keep a hand on {p} bottom so it can’t slip.`, photo('health/thermometer', 'A digital thermometer with a short gray tip, on a folded towel', [['Just this part', 27, 47, 'b']], '50% 45%'))
        + corner('100.4°F or higher is a fever.', u3 ? 'Call now, day or night.' : `Call at ${feverTemp(m)}, or sooner if {s} {seem|seems} very sick.`, 'phone', u3 ? [] : [['When a fever means a call', H('sick-fever')]])
        + bath + foot('Wash it before and after, and label it “rectal.”') };
    return page('temp', `<div class="seg hseg htabs" role="group" aria-label="Which way">${[['forehead', 'Forehead'], ['armpit', 'Armpit'], ['rectal', 'Rectal']].map(([k, t]) => `<button type="button" data-k="${k}" class="${k === on ? 'active' : ''}" aria-pressed="${k === on}" onclick="hskWay('${k}')">${t}</button>`).join('')}</div>`
      + Object.keys(panes).map(k => `<div class="htab" data-tab="${k}"${k === on ? '' : ' hidden'}>${panes[k]}</div>`).join(''));
  };

  /* ---------- Colds: is it just stuffy? → how do I clear it? → what about tonight? → why is it green? ---------- */
  const cold = () => {
    const m = mo(), nurse = milk() === 'nurse' || milk() === 'both';
    return page('cold',
      hero('Colds and congestion', 'How can such a tiny nose make so much noise?', 'Even a little congestion can make it harder to eat and sleep.', photo('health/runny-nose', 'A parent wiping a grumpy baby’s runny nose', [], '50% 40%') + link(['Mostly coughing? Start here', H('sick-cough')]))
      + sec('Let’s clear that little nose.', 'Too stuffy to eat or sleep? Try this right before, up to 3 times a day.', shots([['health/nose-1', 'Saline', '2 drops a side', 'A parent putting a saline drop in a baby’s nose'], ['health/nose-2', 'Suction', 'Squeeze, slide, let go', 'A parent using a nose bulb on the same baby'], nurse ? ['feeding/hold-cradle', 'Feed', 'While it’s clear', 'A baby nursing'] : ['health/nose-3', 'Feed', 'While it’s clear', 'The same baby drinking from a bottle']]))
      + sec('Make {o} a little more comfortable.', '', rows([[nurse ? 'drop' : 'bottle', 'Let {o} come up for air.', 'It’s hard to drink with a blocked nose. Try smaller feeds, more often.'], ['mist', 'Run a cool mist humidifier.', 'It loosens the snot. Keep it out of {p} reach.'], ['crib', 'Keep {p} bed flat.', 'Propping {o} up to sleep isn’t safe.'], ['med', 'Leave the cold medicine at the store.', 'Honey, too, until age 1. Neither is safe for babies.']]))
      + corner('The snot’s green now. Is that worse?', 'Not by itself. It often turns yellow or green before the cold clears up.', 'sniff')
      + gtk('How long will this last?', 'Most clear up in 7–10 days. And yes, another one may be close behind.', 'cal')
      + sec('Noticing something else, too?', '', tap([['thermo', 'A fever', H('sick-fever')], ['ear', 'Tugging {p} ear', H('sick-ear')], [nurse ? 'drop' : 'bottle', 'Not drinking', H('ph-drink')]]))
      + `<section class="card"><h2>${F('Is it still just a stuffy nose?')}</h2><p>${F('Lift {p} shirt and watch. Snuffly is fine. Skin pulling in around {p} ribs isn’t.')}</p>${video('nRV4yLRbVWQ', 'health/watch-breathing', 'What trouble breathing looks like', 'National Heart, Lung, and Blood Institute')}</section>`
      + calls({ p: m < 3 ? 'At the first sign of a cold, since {s’s} under 3 months.' : 'If {s} won’t drink, {p} cough sounds odd, or {s’s} no better after 10 days.', now: 'Go to the ER if skin pulls in around {p} ribs. Call 911 if {s’s} blue or gasping.' }));
  };

  /* ---------- Ears (Dec 29): does tugging mean an infection? → what does? → can it wait till morning? → tonight → antibiotics?
     Sources: AAP HealthyChildren "Ear Infection Information" (tugging alone is usually self-soothing) and "Today, Gone Tomorrow" (worse lying down, after a cold;
     many clear without medicine, except in young babies); CDC (watchful waiting 2-3 days); KidsHealth. Needs pediatric review. */
  A.ear = A.ear || g(`<path fill="#fff" d="M30 40c-2-18 8-28 20-28s22 9 21 23c-1 12-12 14-14 24-1 8-6 13-13 13-6 0-10-4-11-9"/><path d="M40 38c0-9 4-14 10-14s10 4 10 10-7 8-9 14"/>`);
  const ear = () => {
    const m = mo(), t = m < 3 ? '100.4°F' : m < 6 ? '101°F' : '103°F';
    return page('ear',
      (m < 4 ? heroArt('Ears', 'Is it {p} ear?', '{P} hands still land there by accident, so watch how {s’s} acting instead.', 'ear') : hero('Ears', '{S} {keep|keeps} tugging {p} ear.', 'On its own, that usually just means {s} found it. Lots of babies do it to soothe themselves.', photo('care/ear-tug', 'A baby on a parent’s lap, holding one ear', [], '50% 35%')))
      + sec(m < 4 ? 'So what should I watch for?' : 'So when is it an ear infection?', m < 4 ? 'An ear infection often follows a cold, with signs like these.' : 'It often follows a cold. Look for the tugging plus one of these.', trio([m < 4 ? ['sad', 'Extra fussy', 'Lying flat hurts'] : ['moon', 'Up at night', 'Lying flat hurts'], ['bottle', 'Feeding less', 'Sucking can hurt'], ['thermo', 'A fever', m < 3 ? 'Call right away' : 'New, or back again']]))
      + corner(m < 4 ? 'Nobody can tell from the outside.' : 'You can’t see it from the outside.', 'Only {p} pediatrician can look in {p} ear. So it’s fine to just call.', 'eye')
      + sec('How do I help tonight?', '', rows([m < 3 ? ['med', 'Call before any medicine.', 'Under 3 months, it can hide a fever.'] : ['med', 'Ease the pain first.', `Infant Tylenol${m < 6 ? '' : ' or ibuprofen'} can help {o} sleep. Ask for {p} dose.`, H('medicine')], ['bottle', 'Feed {o} upright.', 'Lying flat puts more pressure on {p} ears.'], ['crib', 'Keep {p} bed flat, though.', 'Propping {o} up to sleep isn’t safe.']]))
      + (m < 6 ? gtk('What if it is one?', 'Young babies usually need medicine for it. Finish all of it, even once {s} {seem|seems} better.', 'med') : gtk('Don’t be surprised if you’re told to wait.', 'Some clear up on their own. Call back if {s’s} no better in 2–3 days. If {s} {get|gets} antibiotics, finish them.', 'clock'))
      + calls({ p: `${m < 3 ? 'The same day, even if you’re not sure.' : 'The same day for any of these signs.'} Right away at ${t}, or if {p} ear leaks fluid.` }));
  };

  /* ---------- Coughs (Dec 29): what does it sound like? → the bark at 1 am → the other two → why won't an ordinary one go away?
     Sources: AAP HealthyChildren "Croup" (keep them calm; stridor at rest), Pediatrics 2023 trial (30 minutes of cold outdoor air eased mild to moderate croup), AAP symptom checker (stridor under 1 year: seek care now),
     CDC (whooping cough in babies), Seattle Children's (an ordinary cough lasts 2-3 weeks). Needs pediatric review. */
  const cough = () => {
    const m = mo();
    return page('cough',
      hero('Coughs', 'What does it sound like?', 'Most coughs come with a cold and sound wet or dry. These three are different, so always call.', `<div class="hviz">${trio([['dog', 'A bark', 'Like a little seal'], ['whoop', 'A whoop', 'A gasp after a coughing fit'], ['wheeze', 'A wheeze', 'A whistle, breathing out']])}</div>`)
      + sec('What if it’s a bark?', 'It’s often croup. Hold {o} upright and calm, since crying makes it harder to breathe.', photo('care/night-hold', 'A dad in an armchair at night, holding his baby upright against his chest', [], '50% 40%'))
      + corner('Try stepping outside.', 'Cool night air can ease it. Bundle {o} up, and head out together.', 'moon')
      + sec('A whoop or a wheeze can’t wait.', 'Call right away for either one, even at night.', rows([['whoop', 'A whoop', 'It may be whooping cough. Young babies may just have long coughing fits.'], ['wheeze', 'A wheeze', 'It’s often a chest virus, like RSV.']]), [['Hear a whoop (Merck Manual)', "window.open('https://www.merckmanuals.com/home/multimedia/audio/whooping_cough_classic_whoop','_blank','noopener')"]])
      + corner('Why is it worse at night?', 'Lying down lets mucus trickle into {p} throat, so {s} {cough|coughs} more.', 'crib')
      + gtk('The cold’s gone. The cough isn’t.', 'It can hang on for 2 to 3 weeks. Cough medicine and honey aren’t safe yet.', 'cal')
      + calls({ p: m < 3 ? 'For any cough, since {s’s} under 3 months.' : 'Right away for a whoop, a wheeze or long coughing fits. The same day for a bark.', now: 'Call 911 if {s’s} blue or struggling to breathe. Go to the ER if each breath in is harsh.' }));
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
  const wets = runs => days() < 6 ? media('Count the wet diapers.', 'feeding/wet-diaper', 'A wet diaper beside a dry one', 'They show milk is staying in.', '{P} count climbs all week, so ask what’s normal today.', [['More on wet diapers', H('ph-drink')]], '25% 50%')
    : media('Count the wet diapers.', 'feeding/wet-diaper', 'A wet diaper beside a dry one', 'Six or more is a good day.', runs ? 'Can’t tell pee from watery poop? That’s common. Call and ask.' : 'It means enough milk is staying in, whatever the laundry says.', [['More on wet diapers', H('ph-drink')]], '25% 50%');
  const vomiting = () => {
    const m = mo(), u3 = m < 3, k = milk();
    return hero('Vomiting', 'That was more than spit-up.', 'The difference is how it comes out, and how {s} {feel|feels} after.', shots([['feeding/spit-up', 'Spit-up', 'It flows out easily, often with a burp. {S’s} fine.', 'A smiling baby with a little milk on a burp cloth'], ['health/vomit', 'Vomiting', 'It comes up with force, and it upsets {o}.', 'A dad wiping the chin of an upset baby']]))
      + sec('Go small, and go often.', (k === 'formula' ? 'Give less in each bottle, but more often. Mix it the usual way.' : k === 'pumped' ? 'Give less in each bottle, but more often.' : k === 'nurse' ? 'Nurse for less time, but more often.' : 'Nurse for less time or give less in each bottle, but more often.') + (m < 6 ? ' Skip water and juice for now.' : ' Skip water, juice and solids for now.'), little(k === 'formula' ? 'formula' : 'breast'))
      + corner('Still coming back up?', '{P} pediatrician may suggest an electrolyte drink. Ask first.', 'bottle')
      + gtk('It’s usually over in a day.', m < 6 ? 'Vomiting often stops that fast. Diarrhea sometimes follows.' : 'Once {s’s} keeping milk down, {s} can go back to {p} usual food. Diarrhea sometimes follows.', 'cal')
      + wets()
      + calls({ p: u3 ? 'Today for any vomiting. Right away with a fever, or if it shoots out after every feed.' : 'For a fever, milk that won’t stay down, under 6 wet diapers, or vomiting past a day.', now: 'Go to the ER for green or bloody vomit, or only 1–2 wet diapers in a day.' });
  };
  const diarrhea = () => {
    const m = mo(), u3 = m < 3, k = milk();
    const bm = ['care/poop-yellow', 'Normal', 'Soft, runny and seedy, even after every feed.', 'A diaper with soft, seedy yellow poop'], fm = ['health/poop-thick', 'Normal', 'Tan or yellow, and thick like peanut butter.', 'A diaper with thick tan poop'], wet = ['health/poop-watery', 'Diarrhea', 'Watery, and more often than usual.', 'A diaper soaked with watery poop'];
    return hero('Diarrhea', 'Baby poop’s already runny.', 'So look for a sudden change. Three or more watery poops is diarrhea.', shots(k === 'both' ? [[bm[0], 'Breast milk', 'Runny and seedy', bm[3]], [fm[0], 'Formula', 'Thick and tan', fm[3]], [wet[0], 'Diarrhea', 'Thin and watery', wet[3]]] : [k === 'formula' ? fm : bm, wet]))
      + sec('Keep the milk coming.', 'Offer extra, to replace what {s’s} losing. Some things can make it worse, though.', pair(['Keep giving', k === 'formula' ? 'Formula, mixed the usual way.' : k === 'both' ? 'Breast milk, and formula mixed the usual way.' : 'Breast milk, as often as {s} {want|wants}.'], ['Skip for now', 'Water, juice and diarrhea medicine.']))
      + corner('Look after {p} bottom, too.', 'All that wiping can irritate {p} skin. Put on a thick layer of diaper cream before it turns red.', 'diaper')
      + gtk('It can hang around a while.', 'A week or two is common. That’s okay as long as {s’s} drinking well.', 'cal')
      + wets(true)
      + calls({ p: u3 ? 'Today for any diarrhea. Right away with a fever, or under 6 wet diapers a day.' : 'For a fever, blood in {p} poop, under 6 wet diapers, or diarrhea past 2 weeks.', now: 'Go to the ER for sunken eyes, or only 1–2 wet diapers in a day. Can’t wake {o}? Call 911.' });
  };
  const tummy = () => tummyPage('vomit');

  /* ---------- Not drinking much: is it enough? → how do I get more in? → water? → when is it too little? ---------- */
  const drink = () => {
    const m = mo(), u3 = m < 3, first = days() < 6;
    return page('drink',
      hero('Feeding and hydration', '{S’s} turning down milk.', first ? 'Sick babies often drink less. It’s only {p} first week, so call about any skipped feeds.' : 'Sick babies often drink less. Six or more wet diapers a day is a good sign.',
        photo('feeding/wet-diaper', 'A wet diaper beside a dry one', [['Heavy and wet', 31, 42, 'b'], ['Dry', 72, 42, 'b']], '50% 45%'))
      + media('Is that diaper even wet?', 'health/diaper-test', 'Water being poured from a spoon into a clean diaper', 'It can be hard to tell.', 'Pour 3 tablespoons of water into a clean one. That’s how a wet one feels.')
      + sec('Little sips still count.', m < 6 ? 'Offer little and often. Skip water until 6 months, and never thin {p} formula.' : 'Offer milk little and often. If {s’s} not interested in solids, they can wait.', shots([['health/nose-2', 'Clear {p} nose', 'Easier to drink', 'A parent clearing a baby’s nose with a nose bulb', '', H('cold')], [...(milk() === 'nurse' || milk() === 'both' ? ['feeding/g-night', 'Go somewhere dim', 'Fewer distractions', 'A mom holding her baby in a chair by lamplight'] : ['health/quiet-feed', 'Go somewhere dim', 'Fewer distractions', 'A dad feeding his baby by lamplight'])]]))
      + calls({ p: 'For under 6 wet diapers a day, a dry mouth or few tears. Right away if there’s no wet one in 8 hours, or {s} won’t feed.', now: 'Go to the ER for sunken eyes, cool or blotchy hands and feet, or only 1–2 wet diapers a day. Can’t wake {o}? Call 911.' }));
  };

  /* ---------- Rashes: one home, in Everyday care (Dec 29, Yarden: we were explaining them twice). Sick days opens that page. ---------- */
  const skin = () => { const m = mo(); return window.changesRoute(`chg:Daily rhythm:d:look:${m < 1 ? 0 : m < 4 ? 1 : m < 6 ? 2 : 3}:rash`); };

  /* ---------- Fussier or sleepier: is it serious? → why won't it stop? → the thing nobody checks → I can't fix it ---------- */
  const fussy = () => {
    const m = mo(), u3 = m < 3;
    return page('fussy',
      hero('Crying, energy and behavior', 'Sleepier or fussier than usual?', 'You know {o} best, so trust that. If {s’s} sleepy, wake {o} for a feed and see how {s} {act|acts}.',
        shots([['health/tired-alert', 'Tired, but still {r}', 'Wakes up and drinks', 'A tired baby looking up at a parent'], ['health/too-sleepy', 'Too sleepy to drink', 'Call now', 'A baby who stays asleep while a parent tries to wake them']]))
      + sec('Won’t stop crying?', 'Run through the easy ones first.', trio([['bottle', 'Hungry?', 'Try a feed'], ['diaper', 'Wet?', 'Fresh diaper'], ['thermo', 'Warm?', u3 ? 'Call at 100.4°F' : 'Take a temp']]))
      + (m < 4 ? corner('Some of this is just {p} age.', 'Crying peaks around 6 to 8 weeks, often in the evening. Then it eases.', 'moon') : '')
      + media('Still crying? Check {p} toes.', 'health/check-toes', 'A parent looking between a baby’s toes', 'A hair may be wrapped around one.', 'Check fingers and genitals, too. If anything’s swollen, call now.')
      + gtk('Nothing’s working?', 'Lay {o} on {p} back in the crib, and step away for a few minutes. Never shake a baby.', 'crib', m < 5 ? [['Ways to calm the crying', `openPage('chg:Sleep:d:crying')`]] : [])
      + calls({ p: 'Right away if nothing calms {o} for 2 hours, or {p} cry is weak or shrill.', now: 'Call 911 if {s’s} limp, blue or won’t wake.' }));
  };

  /* ---------- Urgent signs: complete and plain, no jokes. Six signs you can see at a glance, then the ER ones. ---------- */
  const urgent = () => {
    // Dec 29 (Yarden: it jumped around). One order, most urgent first, and each card is one thing to do: call 911, go to the ER, call someone.
    const u3 = mo() < 3;
    return page('urgent',
      `<section class="hero hurg"><div class="herocopy">${lab('Emergencies')}<h1>${F('Call 911 now.')}</h1></div>${grid([['lungs', 'Choking, or struggling to breathe'], ['lips', 'Blue or gray lips or face'], ['moon', 'Limp, or won’t wake'], ['bolt', 'A seizure'], ['face2', 'Swollen face, lips or tongue'], ['blood', 'Bleeding that won’t stop']])}<a class="hpoison" href="tel:911">${A.phone}<span>Call 911</span></a>${[['Not breathing? Start CPR', H('cpr')], ['Choking? Do this', "openPage('chg:Feeding:safe')"]].map(link).join('')}</section>`
      + sec('Go to the ER.', '', rows([['lungs', 'Skin pulling in at {p} ribs', 'Or {p} nostrils flare when {s} {breathe|breathes}.'], ['spots', 'Purple spots', 'They don’t fade when pressed. Fever, too? Call 911.'], ['tummy', 'Green or bloody vomit', 'Or any vomiting after a head bump.'], ...(days() < 7 ? [] : [['diaper', 'Sunken eyes', 'Or only 1–2 wet diapers a day.']]), ['battery', 'Swallowed something dangerous', 'A battery, magnet or water bead.']]))
      + sec('Call for these.', '', rows([...(u3 ? [['thermo', 'A fever of 100.4°F or higher', 'Call {p} pediatrician, day or night.', H('sick-fever')]] : []), ['med', 'Swallowed a poison', 'Or medicine. Call 1-800-222-1222.', H('ph-poison')], ['head', 'A fall, but {s’s} acting fine', 'Call {p} pediatrician anyway.', H('fall')]]))
      + corner('Not sure? Trust your gut.', 'If {s} {look|looks} very sick to you, that’s enough. Go to the ER.', 'heart'));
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
      + sec('And before you hang up, ask:', '', bubbles([['phone', 'When should I call back?'], ['clock', 'How long might it last?'], ['house', 'Where do we go after hours?']]))
      + sec('You might wonder…', '', qa([['moon', 'It’s 3 am. Can I still call?', 'Yes. Most offices have someone on call overnight, and this is what they’re there for.'], ['house', 'What about urgent care?', 'Call them first. Some don’t see young babies, and you could lose an hour finding out.']]))
      + calls({ h: 'When to skip the office', p: 'Call 911 first if {s’s} blue, limp, struggling to breathe or won’t wake.', links: [CANTWAIT] }));
  };

  /* ---------- Sick day kit: what's in it? → why a pen? → medicine? → who do I call? ---------- */
  // The note one tired parent leaves the other. No dose on it, so it can't be copied.
  const shiftNote = m => `<div class="hnote" role="img" aria-label="An example note: 2:10 am, ${m < 3 ? '99.1' : '100.8'} degrees on the forehead, no medicine yet, drank a little at 2:30."><p><b>2:10 am</b><span>${m < 3 ? '99.1°F' : '100.8°F'}, forehead</span></p><p><b>2:15 am</b><span>No medicine yet</span></p><p><b>2:30 am</b><span>Drank a little, back asleep</span></p></div>`;
  const kit = () => {
    const m = mo();
    return page('kit',
      heroArt('Sick day kit', 'Your 2 am self will thank you.', 'Fevers love the middle of the night. Keep it all in one spot.', 'moon')
      + sec('So, what goes in it?', 'You only need a few things.', photo('health/kit', 'A basket with a thermometer, saline drops, a nose bulb and a medicine syringe', []) + rows([['thermo', 'A thermometer', 'Forehead or regular digital.'], ['drop', 'Saline and a bulb', 'To clear a stuffy nose.'], ['med', 'A syringe', 'To measure medicine, never a spoon.']]))
      + corner('Should I buy medicine now?', m < 3 ? 'Ask first. Under 3 months, any medicine needs {p} pediatrician’s okay.' : m < 6 ? 'Infant Tylenol is handy. Ask for {p} dose at the next checkup.' : 'Infant Tylenol or ibuprofen is handy. Ask for {p} dose at a checkup.', 'med', [['Giving {o} medicine', H('medicine')]])
      + sec('Now toss in a pen and paper.', 'Whoever gets up next will be half asleep, too. A note catches them up.', shiftNote(m))
      + sec('Save these in your phone.', 'Look them up now, while nobody’s crying.', trio([['phone', 'Pediatrician', 'And after hours'], ['house', 'Children’s ER', 'The closest one'], ['heart', 'Poison Help', '24 hours a day']]), [['Poison Help: 1-800-222-1222', 'tel:18002221222']])
      + gtk('A quick check twice a year.', 'Check the dates on everything. If you have medicine, ask for {p} new dose.', 'cal'));
  };

  /* ---------- A fall or a bump: do I pick {o} up? → is {s} hurt? → can {s} sleep? → what do I watch for? ---------- */
  const fall = () => page('fall',
    hero('A fall or a bump on the head', 'Look before you pick {o} up.', '{Are|Is} {s} awake, moving and breathing?', photo('health/fall-look', 'A mom kneeling beside her crying baby on a rug, looking closely before picking {o} up', [], '50% 60%'))
    + `<section class="card hcalls has-more"><h2>${F('No? Don’t move {o}, and call.')}</h2>${band('{S} won’t wake or move, {have|has} a seizure, can’t breathe well, or won’t stop bleeding. Or you think {s} hurt {p} neck or back.')}${link(['Not breathing? Start CPR right away', H('cpr')])}</section>`
    + sec('Crying is a good sign.', 'If {s’s} moving normally, pick {o} up and cuddle. Then look {o} over, head to toe.', rows([['head', 'A bump?', 'Hold a wrapped cold cloth on it. Big or squishy? Go to the ER.'], ['arms', 'Won’t move an arm or leg?', 'Keep it still, and see a doctor today.'], ['face', 'Calm again?', 'That’s a great sign. {S} can eat and play like normal.']]))
    + corner('Call, even if {s} {seem|seems} fine.', 'Any fall is worth a call. If it was from over 3 feet, or down stairs, call right away.', 'phone')
    + corner('Can I let {o} sleep?', 'Yes, if {s’s} acting like {r}. You don’t need to wake {o} unless {p} pediatrician says to.', 'moon')
    + `<section class="card hcalls"><h2>${F('Keep an eye on {o} for a few days.')}</h2><p>${F('Go to the ER for any of these, now or later. Some take a day or two to show.')}</p>${crow('sad', '{S’s} not acting right', '{S} passed out, even for a moment. Or {s’s} very sleepy, won’t feed or can’t be calmed.')}${crow('pupil', 'Something looks wrong', 'Vomiting, a bulging soft spot, uneven pupils, or fluid or blood from {p} nose or ears.')}</section>`);

  /* ---------- Giving medicine: is it okay? → how much? → how do I get it in? → it came back out ---------- */
  // The two lines on a label that matter. Amounts are left out on purpose: the dose comes from {p} doctor.
  const medLabel = () => `<div class="hviz"><svg viewBox="0 0 302 150" role="img" aria-label="A medicine label. The active ingredient, acetaminophen, tells you what is in it. The strength, for example 160 milligrams in 5 milliliters, tells you how strong it is." font-family="Figtree,sans-serif" style="display:block;width:100%!important;height:auto!important;max-width:none!important"><rect x="6" y="6" width="290" height="138" rx="14" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M6 20a14 14 0 0 1 14-14h262a14 14 0 0 1 14 14v22H6Z" fill="#e3f0e6"/><text x="22" y="31" font-size="16" font-weight="750" fill="${INK}">Infants’ pain and fever</text><g font-size="16" font-weight="700" fill="#191c20"><text x="22" y="70">Acetaminophen</text><text x="22" y="120">160 mg / 5 mL</text></g><path d="M22 92h258" stroke="#e1e8e2" stroke-width="1.6"/><g stroke="${INK}" stroke-width="2"><path d="M146 65h26M142 115h30"/></g><g fill="${INK}"><circle cx="146" cy="65" r="4"/><circle cx="142" cy="115" r="4"/></g><g font-size="14" font-weight="700" fill="${INK}"><text x="180" y="70">What’s in it</text><text x="180" y="120">How strong it is</text></g></svg></div>`;
  const medicine = () => {
    const m = mo();
    return page('medicine',
      heroArt('Giving medicine', m < 3 ? 'Ask before you give any.' : m < 6 ? 'Just Tylenol for now.' : 'What can {s} take for a fever?', m < 3 ? 'Under 3 months, that includes Tylenol. It can hide a fever.' : m < 6 ? 'Ibuprofen isn’t safe until 6 months.' : 'Infant Tylenol or ibuprofen can help {o} feel better.', 'med')
      + sec('Two things to check on the bottle.', 'What’s in it, and how strong it is. Look every time.', medLabel() + rows([['med', 'Tylenol is acetaminophen.', 'Store brands use the long name, so never give {o} both.'],
        ...(m < 6 ? [] : [['eye', 'Ibuprofen comes in two strengths.', 'The same amount from a children’s bottle isn’t the same dose.'], ['drop', 'Vomiting, or not drinking?', 'Ask before you give ibuprofen.']])]))
      + sec('Get that little dose right.', 'It goes by weight, so it changes as {s} {grow|grows}. Ask for it in mL, like on the syringe.', shots([['health/calling', 'Ask', 'How much, how often', 'A dad on the phone, holding his baby', '50% 20%'], ['health/med-measure', 'Measure', 'Right to the line', 'A parent filling an oral syringe']]))
      + sec('Tiny dose, big wriggles.', 'Aim inside {p} cheek, so {s} {do|does}n’t choke. Spat some out? Ask before giving more.', photo('health/medicine-cheek', 'A mom giving her baby medicine with an oral syringe', [['Small squirts', 40, 55, 'l'], ['Semi-upright', 62, 74, 'r']], '50% 40%'))
      + sec('“Did you give {o} any?”', 'Write down the medicine, time and dose. Neither of you wants to guess at 3 am.', photo('health/med-log', 'A parent writing in a notebook', [], '50% 60%').replace('class="hph"', 'class="hph is-short"'))
      + (m < 3 ? '' : gtk('Still warm an hour later? That’s okay.', 'It’s meant to help {o} feel better. {S} {do|does}n’t have to be back to 98.6°F.', 'thermo'))
      + sec('Leave these ones on the shelf.', 'They aren’t safe for {o}, even in small amounts.', `<div class="hx">${['Cough and cold medicine', 'Aspirin', 'Adult medicine'].map(t => `<span>${F(t)}</span>`).join('')}</div>`)
      + calls({ h: 'Too much, or the wrong one?', p: 'Call Poison Help, even if {s} {seem|seems} fine. It’s free, day or night.', links: [['Call 1-800-222-1222', 'tel:18002221222']], now: 'Call 911 for trouble breathing, a swollen face, or if {s} won’t wake.' }));
  };

  /* ---------- Too much or the wrong medicine (Dec 28): the call comes first, never the dosing page ----------
     Sources: Poison Control (call right away, before symptoms; have the container, amount, time and weight ready); AAP: don't make a child vomit. */
  // Dec 30 (Yarden): you'd get rid of what's left, THEN call. So the page runs in that order, with the number in the call step.
  const poison = () => page('poison',
    hero('Poison Help', 'Get it away, then call.', 'Call 911 first for trouble breathing, a swollen face or lips, a seizure, or if {s} won’t wake.', `<div class="hcprloop"><div><b>1</b><small>Get it away</small></div><i>→</i><div><b>2</b><small>Call for help</small></div><i>→</i><div><b>3</b><small>Do what they say</small></div></div>`)
    + sec('First, where did it go?', '', rows([['lips2', 'In {p} mouth', 'Wipe out anything you can see with your finger. Don’t make {o} throw up.'], ['hand', 'On {p} skin', 'Take off anything wet. Rinse for 15 minutes, and call while you do.'], ['eye', 'In {p} eyes', 'Pour lukewarm water over {p} nose, so it runs in. Rinse for 15 minutes, and call while you do.']]))
    + `<section class="card hcalls"><h2>${F('Then, call Poison Help.')}</h2><p>${F('Call even if {s} {seem|seems} fine. It’s free, day and night. They’ll ask what it was, how much, and {p} weight.')}</p><a class="hpoison" href="tel:18002221222">${A.phone}<span>1-800-222-1222</span></a><button class="hcall is-911" onclick="${H('ph-urgent')}"><span class="ht"><b>${F('A battery or a magnet?')}</b><small>${F('Skip the call. Go to the ER now, even if {s} {seem|seems} fine.')}</small></span><b class="chev">›</b></button></section>`
    + gtk('You may get to stay home.', 'Lots of these can be handled at home. They’ll tell you what to watch for, and when to call back.', 'house'));

  /* ---------- Infant CPR: plain and fast, no jokes ---------- */
  const cpr = () => page('cpr',
    hero('Infant CPR', 'If {s} won’t wake or breathe.', 'Shout for help and start now. You don’t have to do it perfectly.',
      `<div class="hcprloop"><div><b>30</b><small>pushes</small></div><i>→</i><div><b>2</b><small>breaths</small></div><i>→</i><div><b>Again</b><small>until help comes</small></div></div>`)
    + sec('First, try to wake {o}.', 'No response, and not breathing or only gasping? Call 911 and start CPR.', shots([['health/cpr-1', 'Tap {p} foot', 'And shout {p} name', 'A hand tapping a training manikin’s foot'], ['health/cpr-2', 'Call on speaker', 'Or have someone call', 'A parent kneeling with a phone on the floor beside them']]) + `<a class="hpoison" href="tel:911">${A.phone}<span>Call 911</span></a>`)
    + sec('Then, push hard and fast.', 'Lay {o} on the floor or a table. Push in the center of {p} chest, just below the nipple line.', photo('health/cpr-heel', 'The heel of one hand on the center of a training manikin’s chest, the other hand on its forehead', [['Heel of one hand', 39, 50, 'l'], ['Hand on forehead', 72, 28, 't']], '50% 0%')
      + `<div class="hcprnum"><div><b>30</b><small>pushes</small></div><div><b>1½ in</b><small>deep</small></div><div><b>2</b><small>every second</small></div></div>`)
    + `<section class="card"><h2>${F('Now, 2 small breaths.')}</h2><p>${F('Tilt {p} head back a little, and cover {p} mouth and nose with your mouth.')}</p><div class="hmedia"><img src="assets/health/cpr-5.jpg?v=2" alt="${F('A parent giving a breath to a training manikin')}"><div><b>${F('Puff gently.')}</b><span>${F('Just until you see {p} chest rise.')}</span></div></div></section>`
    + corner('Keep going.', '30 pushes, then 2 breaths. Don’t stop until help takes over or {s’s} breathing normally.', 'heart')
    + corner('Was {s} choking?', 'If {s’s} awake and choking, the steps are different.', 'bottle2', [['Infant choking first aid', "openPage('chg:Feeding:safe')"]])
    + gtk('Practice before you need it.', 'A short class lets you feel how hard to push. Many hospitals offer them, often for free.', 'hand'));

  /* ---------- Visitors and germs, first 3 months (Dec 29): can people hold {o}? → the rules → what if I'm sick? → siblings → how do I say no?
     Sources: AAP HealthyChildren (handwashing, limiting visitors in the first weeks, cold sores and kissing, vaccines for people around a newborn), CDC. */
  const visitors = () => { const k = milk(), n = k !== 'formula';
    return page('visitors',
      hero('Visitors and germs', 'Everyone wants to hold {o}.', 'You get to say who, and when. {S’s} still learning to fight off germs.', photo('health/wash-hands', 'Hands being washed with soap under a tap', [], '50% 50%'))
      + sec('Tell them before they’re at the door.', 'It’s easier by text. Borrow this one.', `<div class="htext"><p class="in">${F('When can we come meet {o}?')}</p><p class="out">${F('We’d love that! Can you wash up when you get here, and save the kisses for later?')}</p></div>`)
      + sec('Three rules cover most of it.', '', rows([['hand', 'Wash hands first.', 'Soap for 20 seconds, every person, every time.'], ['lips2', 'No kisses on the face.', 'Even a cold sore can make a newborn very sick.'], ['house', 'Feeling off? Come next week.', 'A little cold for them can be a big one for {o}.']]))
      + corner('Be strictest in the first 2 months.', 'Germs hit {o} hardest then. Keep the no-kissing rule even longer.', 'cal')
      + sec('But what if…', '', qa([['chat', 'It feels awkward saying no?', 'Blame {p} doctor. “We were told no kissing yet” is a lot easier.'], ['heart', 'There’s an older sibling?', 'Make {p} toes the kissing spot. They still get to say hi, away from {p} face.'], [n ? 'drop' : 'bottle', 'You’re the sick one?', n ? 'Keep nursing, since your milk helps protect {o}. Wear a mask up close.' : 'Wash your hands before you hold or feed {o}, and wear a mask up close.']]))
      + gtk('Ask who’s had their shots.', 'Flu and whooping cough shots help anyone who’ll be around {o} a lot.', 'syringe')
      + calls({ p: 'Right away at 100.4°F or higher, if {s’s} feeding much less, or if {s’s} hard to wake.', links: [CANTWAIT] })); };

  /* ---------- The parent's own body after birth (Dec 30): moved off "How are you?" so that page stays about feelings.
     Source: CDC Hear Her urgent maternal warning signs (up to a year after birth). Needs an OB's review. */
  const body = () => page('body',
    heroArt('After birth', 'And how’s your body doing?', 'Being sore is normal. Here’s what’s worth a call.', 'heart')
    + sec('Please don’t tough these out.', 'Call your doctor right away, any time in the first year. Can’t reach them? Go to the ER.', rows([['drop', 'Heavy bleeding', 'It soaks a pad in an hour, or has clots bigger than an egg.'], ['thermo', 'A fever', 'It’s 100.4°F or higher.'], ['eye', 'A bad headache', 'It won’t go away, or your vision changes.'], ['foot', 'A sore, swollen leg', 'It’s usually only one side.'], ['med', 'A cut or stitches', 'They look red, ooze or open up.']]))
    + corner('What should you say?', 'Start with “I had a baby,” even months later, so they know what to check.', 'chat')
    + `<section class="card hcalls"><h2>Signs that can’t wait</h2><p>Chest pain, trouble breathing, a seizure, or feeling like you might faint.</p><a class="hpoison" href="tel:911">${A.phone}<span>Call 911</span></a></section>`);

  // The card kit, shared with Health's checkup subpages (js/health-checkup-pages.js).
  window.HSK_KIT = { F, A, g, INK, mo, days, milk, H, lab, pins, photo, heroArt, hero, link, sec, corner, rows, tiles, trio, shots, media, bubbles, after, gtk, headsup, urg, crow, band, calls, grid, video, foot, page };
  const PAGES = { 'sick-fever': fever, 'sick-temp': fever, 'sick-care': fever, 'sick-rectal': () => temps('rectal'), 'temp-forehead': () => temps('forehead'), 'temp-armpit': () => temps('armpit'), cold, 'ph-visitors': visitors, 'ph-body': body, 'sick-ear': ear, 'sick-cough': cough, 'sick-tummy': tummy, 'sick-diarrhea': () => tummyPage('runs'), fall, medicine, 'ph-poison': poison, cpr, 'ph-ask': ask, 'ph-drink': drink, 'ph-skin': skin, 'ph-fussy': fussy, 'ph-urgent': urgent, 'ph-kit': kit };
  const base = window.changesRoute;
  window.changesRoute = function (p, ...rest) {
    const [, cat, screen, a] = String(p).split(':');
    if (!window.__hskOld && !window.__hcOld && !window.__hlOld && cat === 'Health' && screen === 'd' && PAGES[a]) {
      try { return PAGES[a](); } catch (e) { console.error('health-sick-pages', a, e); }
    }
    return base.call(this, p, ...rest);
  };
})();
