window.newCard = (c, P, nm, ageTxt, IC) => {
  const they = P.s === 'they', S = they ? 'They' : P.s[0].toUpperCase() + P.s.slice(1), v = (a, b) => they ? a : b, ss = they ? 'they’re' : P.s + '’s';
  const INK = '#6b561c', svg = (n, m) => { const [vb, b, k] = IC[n]; return `<svg viewBox="${vb}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`; };
  const and = (x, w = 'and') => x.length < 2 ? x[0] || '' : x.slice(0, -1).join(', ') + ` ${w} ` + x[x.length - 1], cap = s => s[0].toUpperCase() + s.slice(1);
  const clk = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''}\u00a0${h < 12 ? 'am' : 'pm'}`; };
  const first = String(c.pName || '').split(' ')[0], call = (n, p, r) => `<a class="nc-p" href="tel:${p}"><span><b>${n}</b><small>${[r, p].filter(Boolean).join(' · ')}</small></span><em>Call</em></a>`;
  // hungry
  const milk = { Both: 'breast milk or formula', Formula: 'formula', 'Breast milk': 'breast milk' }[c.milk] || 'milk';
  const often = c.often ? (c.often === 'When hungry' ? `whenever ${ss} hungry` : c.often.toLowerCase()) : '';
  const eat = c.oz ? `${c.oz} of ${milk}${often ? ', ' + often : ''}.` : often ? `${cap(milk)}, ${often}.` : `${S} ${v('drink', 'drinks')} ${milk}.`;
  const eat2 = [c.solids === 'A few foods' && `${S} ${v('eat', 'eats')} a few solid foods, too.`, c.solids === 'Most foods' && `${S} ${v('eat', 'eats')} most solid foods, too.`, c.allergy === 'None known' ? 'No known allergies.' : c.allergy !== 'Yes' && `Ask ${first || 'us'} about allergies.`].filter(Boolean).join(' ');
  // tired
  const n = c.naps === '4 or more' ? 4 : +c.naps || 0, times = (c.napTimes || []).slice(0, n).filter(Boolean).map(clk);
  const nap = n ? `${c.naps === '4 or more' ? '4 or more' : c.naps} nap${n === 1 ? '' : 's'} a day${times.length ? ', around ' + and(times) : ''}.` : '';
  const A = { Feeding: 'a feed', Rocking: 'rocking', Pacifier: P.p + ' pacifier', 'White noise': 'white noise' }, as = (c.asleep || []).filter(x => A[x]).map(x => A[x]), own = (c.asleep || []).includes('On their own');
  const sl = [as.length && `${cap(and(as))} ${as.length > 1 ? 'help' : 'helps'} ${P.o} fall asleep.`, own && `${S} can fall asleep on ${P.p} own.`, c.bedtime && `Bedtime is ${clk(c.bedtime)}.`].filter(Boolean);
  // upset
  const U = { Holding: `holding ${P.o}`, Rocking: `rocking ${P.o}`, Singing: 'singing', 'Walking around': 'walking around', Pacifier: P.p + ' pacifier', 'Going outside': 'going outside' };
  const calm = (c.calm || []).length ? `Try ${and(c.calm.map(x => U[x]), 'or')}.` : `Check if ${ss} hungry, tired or ${v('need', 'needs')} a change.`;
  const nb = t => t.replace(/(\d–\d (?:hours|oz))/g, '<span style="white-space:nowrap">$1</span>');
  const line = (a, b) => `${a ? `<p class="nc-a">${nb(a)}</p>` : ''}${b ? `<p class="nc-b">${b}</p>` : ''}`;
  const moment = (ic, h, body, always) => `<section class="card nc nc-m"><div class="nc-row"><div><h2>${h}</h2>${body}</div><img src="assets/childcare/care-${ic}.jpg" alt=""></div><p class="nc-always">${always}</p></section>`;
  const others = [[c.c1Name, c.c1Phone], [c.c2Name, c.c2Phone]].filter(x => x[0] || x[1]).map(([a, b]) => call(a || 'Backup', b, '')).concat(c.docName || c.docPhone ? [call(c.docName || 'Pediatrician', c.docPhone, c.docName ? 'Pediatrician' : '')] : []).join('');
  return `<section class="hero cc nc-hero"><div class="nc-pic"><img src="assets/childcare/care-hero.jpg" alt=""><div><div class="eyebrow">${ageTxt}</div><h1>All about ${nm}.</h1><p>Thanks for looking after ${P.o}.</p></div></div>${c.pPhone ? `<a class="nc-call" href="tel:${c.pPhone}"><b>Call ${first || 'us'}</b><span>${c.pPhone}</span></a>` : ''}</section>`
    + (c.allergy === 'Yes' ? `<section class="card alertc"><h2>${S} ${v('have', 'has')} an allergy.</h2><p>${c.allergyText || `Ask us before ${P.s} ${v('eat', 'eats')} anything new.`}</p></section>` : '')
    + moment('hungry', `When ${ss} hungry`, line(eat, eat2), `Turning away means ${ss} full. Let ${P.o} stop.`)
    + moment('tired', `When ${ss} tired`, line(nap || sl.shift() || `Watch for yawns and rubbing ${P.p} eyes.`, sl.join(' ')), `Always on ${P.p} back in an empty crib, with no blankets or pillows. Car seats, swings and couches aren’t for sleep.`)
    + moment('upset', `When ${ss} upset`, line(calm, c.other || ''), `Need a minute? Lay ${P.o} on ${P.p} back in ${P.p} crib and step away. Never shake a baby.`)
    + `<section class="card nc nc-who"><h2>${others ? `Can’t reach ${first || 'us'}?` : 'In an emergency'}</h2>${others}<p class="nc-911">${others ? 'In an emergency, call 911 first.' : `Call 911 first, then ${first || 'us'}.`}</p></section>`;
};
