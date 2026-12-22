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
  const EMERG = 'Struggling to breathe, turning blue, limp, can’t be woken, or having a seizure.';
  const crow = (k, t, d, cls = '') => `<div class="hcall ${cls}"><span class="hic">${A[k]}</span><span class="ht"><b>${F(t)}</b><small>${F(d)}</small></span></div>`;
  const band = d => crow('siren', 'Call 911', d, 'is-911');
  // ped, er and 911 in order; links sit above the 911 band.
  const calls = ({ h = 'When to get help', ped, er, now = EMERG, links = [], more = [] }) => `<section class="card hcalls${more.length ? ' has-more' : ''}"><h2>${F(h)}</h2>${ped ? crow('phone', 'Call {p} pediatrician', ped) : ''}${er ? crow('hosp', 'Go to the ER', er) : ''}${links.map(link).join('')}${band(now)}${more.map(link).join('')}</section>`;
  const page = (key, html) => `<div class="quiet-category hub-page hub-detail eyebrow-raw" data-overview="Health" data-ss="1" data-hsk="${key}" style="${typeof yearTheme === 'function' ? yearTheme('Health') : ''}">${typeof detailPageTop === 'function' ? detailPageTop('Health') : ''}<div class="hc hsk">${html}</div></div>`;

  /* ---------- Fever: is it one? → when do I call? → do I bring it down? ---------- */
  const C = { '100.4°F': '38°C', '101°F': '38.3°C', '103°F': '39.4°C' };
  function scale() {
    const n = parseFloat(feverTemp(mo())), u3 = n === 100.4;
    const top = (n - .1).toFixed(1), z = u3 ? [['z0', 'Under 100.4°', 'Not a fever'], ['z2', '100.4° or higher', 'Call now']] : [['z0', 'Under 100.4°', 'Not a fever'], ['z1', `100.4–${top}°`, 'A fever'], ['z2', `${n}° or higher`, 'Time to call']];
    return `<div class="hviz"><p class="hvh">${F((u3 ? 'Before 3 months' : n === 101 ? 'From 3 to 6 months' : 'From 6 months') + ' · in °F')}</p><div class="fzones n${z.length}">${z.map(([c, a, b]) => `<div class="${c}"><i></i><b>${F(b)}</b><small>${a}</small></div>`).join('')}</div></div>`;
  }
  const fever = () => {
    const m = mo(), u3 = m < 3, t = feverTemp(m), early = (typeof feverEarlyNote === 'function' ? feverEarlyNote() : '').trim();
    return page('fever',
      hero('Fever', u3 ? 'Warm, or a fever?' : 'Is that a fever, or {is} {s} just warm?', u3 ? 'At this age, the number matters even if {s} {seem|seems} fine. Take {p} temperature first.' : 'Your hand can’t always tell. A thermometer can.', scale(),
        u3 ? '100.4°F (38°C) or higher? Call right away, day or night.' : `${t} (${C[t]}) or higher? Call {p} pediatrician${m < 6 ? ', day or night' : ''}.`)
      + side('How do I get a number I can trust?', 'health/thermometer', u3 ? 'Rectal is most accurate. Double-check any high reading that way.' : m < 6 ? 'Rectal is most accurate. Forehead works well, too.' : 'Rectal is most accurate. Forehead or ear works well, too.', [['Take a rectal temperature', H('sick-rectal')]])
      + sec('The number isn’t the only clue.', u3 ? 'Even with no fever, call if you notice any of these.' : 'With any fever, call if you notice one of these.',
        grid([['sad', 'Looks or acts very sick'], ['moon', 'Unusually sleepy'], ['spots', 'A new rash'], ['diaper', 'Under 6 wet diapers a day'], ['tummy', 'Vomiting or diarrhea'], u3 ? ['thermo', 'Under 97.5°F (36.4°C)'] : ['clock', 'Over 24 hours of fever']])
        + (early ? after(early) : ''))
      + (u3 ? sec('What can I do while I wait?', '', rows([['bottle', 'Keep feeding {o}.', 'A fever uses up fluids. Offer milk little and often.'], ['shirt', 'Take off the extra layers.', 'One light layer keeps {o} from getting too warm.'], ['syringe', 'Hold off on medicine.', 'It could hide the fever before {s’s} checked. Ask first.']]))
        : sec('Do I need to bring it down?', 'Not always. A fever helps {o} fight a bug. If {s’s} comfortable and feeding, you can let it be.', rows([['bottle', 'Offer extra feeds.', 'A fever uses up fluids. Try little and often.'], ['shirt', 'Dress {o} lightly.', 'One layer is enough. More can hold the heat in.'], ['syringe', 'Consider medicine.', m < 6 ? 'If {s’s} miserable, acetaminophen can help. Ask {p} pediatrician for the dose.' : 'If {s’s} miserable, acetaminophen or ibuprofen can help. Ask for the dose.', H('medicine')]])))
      + calls({}));
  };

  /* ---------- Rectal temperature ---------- */
  const rectal = () => {
    const u3 = mo() < 3;
    return page('rectal',
      heroArt('Rectal temperature', 'Nobody loves this one.', 'It’s quick, though, and it’s the reading you can trust most.', 'thermo')
      + sec('Okay, let’s do this.', '', steps([['health/thermometer', 'Get it ready.', 'Wash the tip with soap and water, turn it on, and add petroleum jelly.'], ['health/temp-position', 'On {p} back, knees up.', 'Slide the tip in ½ to 1 inch. Stop if it doesn’t go in easily.', '70% 60%'], ['health/temp-read', 'Hold still until it beeps.', 'Cup {p} bottom so your hand moves with {o}. Note the number and time.', '35% 50%']]) + after('Wash it after every use, and label it so it never ends up in a mouth.'))
      + corner('Too wriggly?', 'Try {o} belly down across your lap, with your other hand resting on {p} back.', 'arms')
      + sec('So, what does it mean?', '', pair(['Under 100.4°F', 'Not a fever. Still seem off to you? It’s okay to call.'], ['100.4°F or higher', u3 ? 'A fever. Call {p} pediatrician right away, day or night.' : 'A fever. When to call depends on {p} age.']), [['When a fever needs a call', H('sick-fever')]])
      + gtk('Just out of the bath?', 'Or all bundled up? Wait 20–30 minutes first. Extra warmth can raise the reading.', 'clock'));
  };

  /* ---------- Colds ---------- */
  const cold = () => {
    const m = mo(), nurse = milk() === 'nurse' || milk() === 'both';
    return page('cold',
      hero('Colds and congestion', 'Such a big sniffle for a tiny nose.', 'Babies mostly breathe through their noses, so a little stuffiness can make feeding harder.',
        photo('health/cold-kit', 'Saline drops, a nose bulb and a cool-mist humidifier on a dresser', [['Saline', 21, 60, 't'], ['Nose bulb', 45, 58, 't'], ['Cool mist', 76, 22, 'l']]))
      + sec('Is {s} stuffy, or working to breathe?', 'Lift {p} shirt and watch {p} ribs for a moment.', photo('health/watch-breathing', 'A baby lying on a blanket with the shirt lifted to show the ribs and tummy', []) + pair(['Just stuffy', 'Snuffly and noisy, but {p} chest looks relaxed and {s’s} still feeding.'], ['Working hard', 'Ribs pulling in, nostrils flaring, or breathing much faster than usual.', 'Get care now.']))
      + sec('Just stuffy? Clear {p} nose first.', 'Right before a feed or sleep is when it helps most.', tiles([['health/cold-saline', 'Saline', '2 drops a side. Wait a minute.'], ['health/cold-bulb', 'Suction', 'Squeeze, tip in, let go slowly.'], [nurse ? 'sleep/feed-nurse' : 'health/cold-feed', 'Feed', 'While {p} nose is clear.']])
        + after('Up to 3 times a day, so {p} nose doesn’t get sore. Skip it after a feed, when it can bring milk up.'))
      + gtk('Yellow or green snot?', 'That’s common as a cold runs its course. Most colds clear within 10 days.', 'drop')
      + sec('Still sounding stuffy?', '', rows([['mist', 'Run a cool-mist humidifier.', 'Near {p} crib at night, out of reach.'], ['bottle', 'Offer smaller feeds, more often.', 'It’s easier when {s} can stop for air.'], ['crib', 'Keep {p} bed flat.', 'On {p} back, even now. Propping {o} up isn’t safe.'], ['syringe', 'Skip cough and cold medicine.', 'It isn’t safe for babies. Neither is honey before age 1.']]))
      + calls({ ped: m < 3 ? 'At the first signs of a cold, since {s’s} under 3 months. A fever of 100.4°F or higher? Call right away.' : `A fever of ${feverTemp(m)} or higher, ear pain or fluid, or a cold that lasts past 10 days.` }));
  };

  /* ---------- Tummy bugs ---------- */
  const tummy = () => {
    const m = mo(), u3 = m < 3, k = milk();
    const feed = { nurse: ['Keep nursing.', 'Shorter feeds, more often. Offer again after {s} {settle|settles}.'], pumped: ['Keep giving {p} milk.', 'Smaller bottles, more often.'], formula: ['Keep giving {p} usual formula.', 'Mix it the same way, in smaller bottles.'], both: ['Keep {p} usual milk going.', 'Smaller feeds, more often, by breast or bottle.'] }[k];
    const bits = (n, w) => Array.from({ length: n }, () => `<i style="flex:0 0 ${w}%"></i>`).join('');
    return page('tummy',
      hero('Vomiting and diarrhea', 'That was more than spit-up.', u3 ? 'Under 3 months, call {p} pediatrician the same day. Until then, keep the feeds going.' : 'Most tummy bugs pass within a few days. Your main job is keeping {o} hydrated.',
        `<div class="hviz"><p class="hvh">${F('Same milk, smaller amounts')}</p><div class="lan"><b>${F('Usually')}</b><div>${bits(2, 40)}</div></div><div class="lan"><b>${F('For now')}</b><div>${bits(6, 11)}</div></div></div>`, 'Little and often is easier to keep down.')
      + sec('So, what do I offer {o}?', '', rows([['bottle', ...feed], ['drop', 'Ask before an electrolyte drink.', '{P} pediatrician can tell you if {s} {need|needs} one, and how much.'], ['syringe', 'Skip anti-diarrhea medicine.', 'It isn’t safe for babies.']]))
      + sec('How do I know {s’s} okay?', '', u3 ? pair(['Usually okay', 'Milk that dribbles up after feeds, and soft, seedy poop.'], ['Call today', 'Real vomiting, watery poop, a dry mouth or far fewer wet diapers.'])
        : pair(['Usually okay', 'A few loose poops or a vomit or two, but still feeding and peeing.'], ['Call {p} pediatrician', 'Can’t keep feeds down, bloody poop, a dry mouth, or no pee in 6 hours.']), [['Is {s} drinking enough?', H('ph-drink')]])
      + sec('And all those diapers?', '', rows([['diaper', 'Change {o} as soon as you notice.', 'Diarrhea stings. A thick layer of diaper cream protects {p} skin.'], ['hand', 'Wash your hands every time.', 'Tummy bugs love to make their way around a family.']]))
      + calls({ ped: u3 ? 'Right away for a fever of 100.4°F or higher.' : '', er: 'Green or bloody vomit.' }));
  };

  /* ---------- Not drinking much ---------- */
  const drink = () => {
    const m = mo(), u3 = m < 3, first = days() < 6;
    return page('drink',
      hero('Feeding and hydration', 'Not interested in milk today?', 'Sick babies often drink less. {P} diapers can tell you if {s’s} still getting enough.',
        photo('feeding/wet-diaper', 'A wet diaper beside a dry one', [['Heavy and wet', 31, 42, 'b'], ['Dry', 72, 42, 'b']], '50% 45%'), first ? 'It’s only {p} first week, so call about any skipped feeds.' : 'Six or more wet diapers a day is a good sign.')
      + sec('How do I get a little more in?', '', rows([['clock', 'Offer little and often.', 'A few sips still count, even if {s} {don’t|doesn’t} finish.'], ['mist', 'Clear a stuffy nose first.', 'It’s hard to drink and breathe at the same time.', H('cold')], ['moon', 'Try somewhere dim and quiet.', '{S} may drink better when {s’s} a bit sleepy.']]))
      + corner('What about water?', m < 6 ? 'Not before 6 months. Milk gives {o} the fluid {s} {need|needs}. Never add extra water to formula.' : 'Milk comes first. Small sips of water are fine, but they shouldn’t replace {p} milk.', 'drop')
      + sec('Is {s} getting dehydrated?', 'Call {p} pediatrician right away if you see any of these.', grid([['diaper', 'Under 6 wet diapers a day'], ['lips2', 'A dry mouth'], ['head2', 'A sunken soft spot'], u3 ? ['sad', 'Less alert than usual'] : ['sad', 'Few or no tears']]))
      + calls({ ped: 'Refusing several feeds in a row.', er: 'Sunken eyes, cool or blotchy hands and feet, or only 1 or 2 wet diapers in a day.', now: 'You can’t wake {o}.' }));
  };
  A.lips2 = g(`<path fill="#f2c3b4" d="M12 42c12-14 22-18 28-15 4 2 6 3 8 3s4-1 8-3c6-3 16 1 28 15-12 16-24 22-36 22S24 58 12 42Z"/><path d="M12 42c22 6 50 6 72 0"/>`);
  A.head2 = g(`<path fill="#fff" d="M18 48c0-18 9-31 21-31 5 0 5 5 9 5s4-5 9-5c12 0 21 13 21 31 0 16-13 26-30 26S18 64 18 48Z"/><path d="M48 6v8M44 10l4 4 4-4" stroke="${RED}"/><circle cx="38" cy="48" r="1.6" fill="${INK}"/><circle cx="58" cy="48" r="1.6" fill="${INK}"/><path d="M42 60h12"/>`);

  /* ---------- Skin: the press test, then how the baby seems, then the photos in Everyday care ---------- */
  const press = () => {
    const dots = (o) => [[30, 34], [48, 26], [64, 38], [38, 52], [56, 56], [72, 58], [24, 58], [50, 42]].map(([x, y], i) => `<circle cx="${x + 12}" cy="${y + 6}" r="${2.6 + (i % 3) * .6}" fill="${o ? '#8d3550' : '#c9705c'}"/>`).join('');
    const one = (stay) => `<svg viewBox="0 0 120 92" aria-hidden="true"><rect width="120" height="92" rx="14" fill="#f3dccb"/>${dots(stay)}<circle cx="60" cy="48" r="32" fill="${stay ? '#ffffff55' : '#f8e8dcf2'}" stroke="${INK}" stroke-width="2.4"/><path d="M40 34q6-9 15-11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
    return `<div class="hviz hpress"><div>${one(false)}<b>${F('They fade')}</b><small>${F('Usually less worrying')}</small></div><div class="act">${one(true)}<b>${F('They stay')}</b><small>${F('Get care now')}</small></div></div>`;
  };
  const skin = () => {
    const m = mo(), u3 = m < 3;
    const T = { acne: ['care/rash-acne', 'Baby acne'], cradle: ['care/rash-cradle', 'Cradle cap'], heat: ['care/rash-heat', 'Heat rash'], drool: ['care/rash-drool', 'Drool rash'], eczema: ['care/rash-eczema', 'Eczema'] };
    const three = (m < 4 ? ['acne', 'cradle', 'heat'] : ['drool', 'eczema', 'heat']).map(k => [...T[k], '', `openPage('chg:Daily rhythm:d:rash:${k}')`]);
    return page('skin',
      hero('Rashes and skin changes', 'Where did that come from?', 'Most baby rashes look worse than they are. Start by pressing a clear glass on the spots.', press(), 'On darker skin, check {p} palms, soles and the roof of {p} mouth, too.')
      + sec('And how’s {s} doing otherwise?', '', pair(['Happy and feeding', 'You can usually keep an eye on it at home.'], ['Sick, too', `${u3 ? 'Any fever' : 'A fever'}, blisters, pus, or a rash that’s spreading.`, 'Call {p} pediatrician.']))
      + sec('Now, which one looks like it?', 'These are common around this age.', tiles(three), [['See all the common rashes', rashList()]])
      + `<section class="card"><h2>${F('Itchy welts after a new food?')}</h2><div class="hside"><img src="assets/care/rash-hives.jpg?v=1" alt="${F('Raised pink welts on a baby’s cheek')}"><p>${F('Those could be hives. Stop the new food or medicine, and call {p} pediatrician.')}</p></div></section>`
      + calls({ er: 'Spots that don’t fade when you press them.', now: 'Those spots with a fever, or hives with a swollen face, repeated vomiting or trouble breathing.' }));
  };

  /* ---------- Fussier or sleepier ---------- */
  const fussy = () => {
    const m = mo(), u3 = m < 3;
    return page('fussy',
      hero('Crying, energy and behavior', 'Something feels off.', 'You know {o} best, so trust that. How {s} {act|acts} when {s’s} awake can tell you a lot.',
        `<div class="hviz hpp"><div><img src="assets/health/tired-alert.jpg?v=1" alt="${F('A tired baby looking up at a parent')}"><b>${F('Tired, but still {r}')}</b><small>${F('{S} {wake|wakes} up, {look|looks} at you and {drink|drinks} {p} milk.')}</small></div><div class="act"><img src="assets/health/too-sleepy.jpg?v=1" alt="${F('A baby who stays asleep while a parent tries to wake them')}"><b>${F('Too sleepy')}</b><small>${F('{S’s} hard to wake, limp, or too sleepy to feed. Get care now.')}</small></div></div>`)
      + sec('{S} won’t stop crying?', 'Once you’ve tried a feed, a fresh diaper and a cuddle, check for these.', `<div class="hside"><img src="assets/health/check-toes.jpg?v=1" alt="${F('A parent looking between a baby’s toes')}"><div class="ht"><b>${F('A hair around a toe')}</b><small>${F('Look at {p} fingers and genitals, too. Tight or swollen? Call right away.')}</small></div></div>` + rows([['thermo', 'A fever', 'Take {p} temperature, even if {s} {don’t|doesn’t} feel warm.', H('sick-fever')], ['syringe', 'Shots in the last day or two', 'Fussy or sleepy is common, and it usually passes quickly.']]))
      + gtk('Nothing’s working?', 'Lay {o} on {p} back in the crib and take a few minutes. Never shake a baby.', 'crib', m < 5 ? [['Ways to calm the crying', `openPage('chg:Sleep:d:crying')`]] : [])
      + corner('Sleeping through {p} feeds?', u3 ? 'Wake {o} to eat. Too sleepy to feed? Call {p} pediatrician right away.' : 'Sick babies sleep more, but they still need fluids. Wake {o} to offer milk.', 'moon')
      + calls({ ped: 'Right away for crying you can’t calm, or a cry that sounds weak or unusually high-pitched.', links: [['What they’ll probably ask you', H('ph-ask')]] }));
  };

  /* ---------- Other signs {s} needs urgent care ---------- */
  const urgent = () => {
    const m = mo(), u3 = m < 3;
    const li = l => `<ul class="hulist">${l.map(([k, t, d]) => `<li><span class="hic">${A[k]}</span><span class="ht"><b>${F(t)}</b>${d ? `<small>${F(d)}</small>` : ''}</span></li>`).join('')}</ul>`;
    return page('urgent',
      `<section class="hero hurg"><div class="herocopy">${lab('Urgent care')}<h1>${F('Call 911 now.')}</h1><p>${F('If you see any of these, don’t wait to see if they pass.')}</p></div>${li([['lungs', 'Struggling to breathe', 'Ribs pulling in, grunting, or barely able to cry'], ['lips', 'Blue, purple or gray lips or face', ''], ['moon', 'Limp, or you can’t wake {o}', ''], ['bolt', 'A seizure', 'Stiff or jerking, and not responding to you'], ['face2', 'A swollen face or lips with hives', 'Or trouble breathing after a food or medicine'], ['blood', 'Bleeding that won’t stop', '']])}</section>`
      + `<section class="card"><h2>${F('Go to the ER now.')}</h2>${li([['battery', 'A swallowed battery or magnet', 'Even if you’re not sure, and even if {s} {seem|seems} fine'], ['spots', 'Spots that don’t fade when pressed', 'With a fever? Call 911.'], ['tummy', 'Green or bloody vomit', ''], ['diaper', 'Hardly any wet diapers', 'Especially with sunken eyes, or if {s’s} very sleepy'], ['head', 'Vomiting after a bump on the head', 'Or acting differently']])}</section>`
      + (u3 ? headsup('Under 3 months, a fever can’t wait.', '100.4°F (38°C) or higher? Call {p} pediatrician right away, day or night.', 'thermo', [['How to check for a fever', H('sick-fever')]]) : '')
      + sec('Need to do something right now?', '', rows([['heart', 'Infant CPR', 'If {s} won’t wake and {aren’t|isn’t} breathing', H('cpr')], ['bottle2', 'Choking first aid', 'If {s} can’t cough, cry or breathe', "openPage('chg:Feeding:safe')"], ['bed', 'A fall or a bump on the head', 'What to check, and when to call', H('fall')], ['syringe', 'Too much medicine', 'Or the wrong one. Call Poison Help.', H('medicine')]]))
      + gtk('Not on the list?', 'If {s} {look|looks} very sick to you, that’s enough. You don’t need a match to get help.', 'heart'));
  };
  A.face2 = g(`<circle cx="48" cy="42" r="30" fill="#fff"/><path d="M34 34q4-3 8 0M54 34q4-3 8 0"/><path d="M36 54q12-9 24 0-12 10-24 0Z" fill="#f2c3b4"/><g fill="${RED}" stroke="none"><circle cx="27" cy="44" r="3"/><circle cx="69" cy="42" r="3"/><circle cx="32" cy="51" r="2"/></g>`);
  A.bottle2 = g(`<circle cx="48" cy="30" r="20" fill="#fff"/><ellipse cx="48" cy="38" rx="6" ry="5" fill="#f2c3b4"/><path d="M40 27h.1M56 27h.1" stroke-width="4"/><path d="M22 74c2-14 12-20 26-20s24 6 26 20M38 60l10 6 10-6"/>`);

  /* ---------- What they'll probably ask you ---------- */
  const ask = () => {
    const m = mo(), d = days(), age = d < 14 ? `${Math.max(d, 1)} day${d > 1 ? 's' : ''} old` : m < 2 ? `${Math.floor(d / 7)} weeks old` : `${m} months old`;
    return page('ask',
      hero('Calling the doctor', 'What do I even say?', 'You don’t need the right words. Start here, and they’ll ask you the rest.',
        photo('health/calling', 'A dad holding his baby while he talks on the phone', [], '50% 20%') + `<div class="hviz hsay"><p>${F('“Hi, I’m calling about Maya. {S’s} ' + age + ', and {s’s} not acting like {r}.”')}</p></div>`)
      + sec('They’ll probably want to know:', 'Don’t have it all? Call anyway.', rows([['eye', 'What’s changed', 'What you noticed first, and when it started.'], ['thermo', '{P} temperature', 'The number, the time, and how you took it.'], ['diaper', 'Feeds and wet diapers', 'About how many in the last 24 hours.'], ['syringe', 'Any medicine', 'What you gave, how much, and when.'], ['scale', '{P} last weight', 'If {s} {need|needs} medicine, the dose depends on it.'], ['pen', '{P} health history', 'Allergies, conditions, or being born early.']])
        + after('Got a rash or an odd cough? Take a photo or video. It may be gone by the time they see {o}.'))
      + gtk('It’s 3 am. Can I still call?', 'Yes. Most offices have someone on call overnight, and this is what they’re there for.', 'moon')
      + sec('And before you hang up, ask:', '', bubbles([['phone', 'When should I call back?'], ['clock', 'How long might it last?'], ['house', 'Where do we go after hours?']]))
      + calls({ h: 'When to skip the office', more: [['Other signs {s} {need|needs} urgent care', H('ph-urgent')]] }));
  };

  /* ---------- Sick day kit ---------- */
  const kit = () => {
    const m = mo();
    return page('kit',
      hero('Sick day kit', 'Your 2 am self will thank you.', 'It’s much easier to find a thermometer now than with {o} crying on your hip.',
        photo('health/kit', 'A basket with a thermometer, saline drops, a nose bulb and a medicine syringe', []))
      + sec('What goes in the basket?', '', rows([['thermo', 'A digital thermometer', 'One that works rectally, plus petroleum jelly.'], ['drop', 'Saline drops and a nose bulb', 'For clearing {p} nose before feeds and sleep.'], ['syringe', 'An oral syringe', 'For measuring medicine. Kitchen spoons aren’t accurate.'], ['pen', 'A pen and a notepad', 'For temperatures, doses and the time of each one.']]) + after('A cool-mist humidifier can help with stuffy nights, too.'))
      + corner('Should I buy medicine now?', m < 3 ? 'Not without asking. Under 3 months, {p} pediatrician needs to okay any medicine.' : m < 6 ? 'Infant acetaminophen is handy. Ask for {p} dose at the next checkup.' : 'Infant acetaminophen or ibuprofen is handy. Ask for {p} dose at the next checkup.', 'med', [['Giving {o} medicine', H('medicine')]])
      + sec('Save these in your phone, too.', '', rows([['phone', '{P} pediatrician’s number', 'Ask who answers after hours.'], ['house', 'The closest ER for children', 'Not every hospital has one, so look now.'], ['heart', 'Poison Help', '1-800-222-1222, free, day or night.']]))
      + gtk('A quick check twice a year.', 'Medicine expires, and {p} dose changes as {s} {grow|grows}.', 'clock'));
  };

  /* ---------- A fall or a bump ---------- */
  const fall = () => page('fall',
    hero('A fall or a bump on the head', 'That sound is the worst.', 'Most falls from a bed or couch don’t cause lasting harm. Take a breath first.', photo('health/fall', 'A mom comforting her baby on a bed after a fall', [], '50% 40%'))
    + sec('First, don’t rush to pick {o} up.', 'Knocked out, not moving or having a seizure? Keep {o} still and call 911.', '', [['Not breathing? Start infant CPR', H('cpr')]])
    + sec('Crying? Hold {o} close.', 'It usually settles within about 10 minutes. While you cuddle, look {o} over.', rows([['head', '{P} head', 'Feel for a lump, a cut or a soft, swollen spot.'], ['arms', '{P} arms and legs', 'Is {s} moving all of them the way {s} usually {do|does}?'], ['ice', 'Any bump', 'Hold a cool cloth on it for up to 20 minutes.']]))
    + sec('Do I still need to call?', 'Yes, for anything more than a light bump, or if you’re not sure. They’ll ask you:', bubbles([['bed', 'How far did {s} fall?'], ['floor', 'What did {s} land on?'], ['face', 'How’s {s} acting now?']]))
    + corner('Can I let {o} sleep?', 'Yes. No need to wake {o} to check, either, unless {p} pediatrician asks you to.', 'moon')
    + `<section class="card hcalls"><h2>${F('Then watch {o} for a few days.')}</h2><p>${F('Some signs show up later. Go to the ER if you notice:')}</p>${grid([['tummy', 'Repeated vomiting'], ['sad', 'Crying you can’t calm'], ['clock', 'Very sleepy, hard to wake'], ['bottle', 'Refusing to feed'], ['head2', 'A bulging soft spot'], ['pupil', 'One pupil bigger'], ['blood', 'Fluid or blood from {p} nose or ears'], ['heart', 'Not moving or acting as usual']])}${band('Knocked out, can’t be woken, having a seizure, struggling to breathe, or bleeding that won’t stop.')}</section>`);

  /* ---------- Giving medicine ---------- */
  const medicine = () => {
    const m = mo();
    return page('medicine',
      hero('Giving medicine', 'Tiny dose, big wriggles.', m < 3 ? 'Under 3 months, ask {p} pediatrician before any medicine, even acetaminophen.' : m < 6 ? 'For now, that means acetaminophen only. Ibuprofen has to wait until 6 months.' : '{P} pediatrician can tell you whether acetaminophen or ibuprofen is the better fit.',
        photo('health/medicine', 'A mom giving her baby medicine with an oral syringe', [], '50% 30%'), 'Hold {o} semi-upright, and give a little at a time.')
      + sec('But first, get the dose right.', '', steps([['health/med-dose', 'Ask for {p} dose.', 'It goes by weight, so it changes as {s} {grow|grows}. Check the label, too.'], ['health/med-measure', 'Use the syringe in the box.', 'Measure in mL. A kitchen spoon can give too much or too little.'], ['health/med-log', 'Write it down.', 'Note the time and amount, so nobody gives a second dose by mistake.']]))
      + sec('Now, how do I get {o} to take it?', '', rows([['syringe', 'Aim for the cheek.', 'The back of {p} throat can make {o} choke or gag.'], ['clock', 'Go slowly.', 'A small squirt, a swallow, then another.'], ['drop', 'Spat it out? Don’t give more.', 'Call {p} pediatrician or pharmacist and ask what to do.']]))
      + sec('Leave these ones on the shelf.', '', `<div class="hx">${['Cough and cold medicine', 'Aspirin', 'Adult medicine'].map(t => `<span>${F(t)}</span>`).join('')}</div>` + after('They aren’t safe for {o}, even in small amounts.'))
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
    + gtk('Practice before you need it.', 'A short class lets you feel how hard to push. Many hospitals offer them, often for free.', 'heart'));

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
