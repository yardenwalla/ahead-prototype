/* Ahead · Development story pages, Dec 21 (approved by Yarden): one page per promise on the stage page.
   d:sitting:<6|9> "How sitting develops" · d:moving "How babies get moving".
   Built from the stage page's own cards (window.DVX_KIT, js/dev-cohesive.js). Styles: design-src/dev-cohesive/extra.css.
   Every milestone keeps its "Seen it" and its CDC photo or video. Copy uses {s}/{o}/{p} pronoun tokens. */
(function () {
  const K = () => window.DVX_KIT;
  const F = s => K().F(s);
  const D = 'assets/dev/', INK = '#584684';
  const key = l => journeySkillKey(l);
  const seen = l => typeof devSkillSeen === 'function' ? devSkillSeen(l) : typeof skillSeen === 'function' && skillSeen(l);

  const ic = b => `<svg viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
  const I = {
    behind: '<circle cx="8" cy="6" r="3"/><path d="M3 20v-4a5 5 0 0 1 8-4"/><circle cx="16.5" cy="11.5" r="2.3"/><path d="M12 20c0-3 2-4.5 4.5-4.5S21 17 21 20Z"/>',
    rug: '<path d="M5 8h14l2 9H3Z"/><path d="M7 11h10M6.5 14h11M3 17v2M7.5 17v2M12 17v2M16.5 17v2M21 17v2"/>',
    sofa: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3Z"/><path d="M4 3l16 18"/>',
    tripod: '<circle cx="13" cy="5.5" r="2.5"/><path d="M12 8.5 8 18h9"/><path d="M12.5 10 17 14v4"/><path d="M4 21h16"/>',
    sit: '<circle cx="12" cy="6" r="3"/><path d="M12 9v6M12 11l-5-3M12 11l5-3M5 19c2-3 4-4 7-4s5 1 7 4Z"/>',
    up: '<path d="M4 19h16M6 15c5 0 9-2 10-9"/><path d="m12.5 8.5 3.5-3.5 3 4"/>',
    belly: '<circle cx="18" cy="11" r="2.5"/><path d="M3 17c5 0 9-1 12.5-4M12 14.5l3 3.5h3"/><path d="M3 21h18"/>',
    bottom: '<circle cx="11" cy="5.5" r="2.5"/><path d="M11 8.5v8h7M11 11l-4 5"/><path d="M4 20h9m5 0h2m-4-2 2 2-2 2"/>',
    roll: '<circle cx="12" cy="13" r="4.5"/><path d="M4 11a8.5 8.5 0 0 1 15-3.5M20 4v4h-4"/><path d="M4 21h16"/>'
  };
  const CRIB = `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 14v56M82 14v56M14 22h68"/><path d="M26 22v30M38 22v30M58 22v30M70 22v30" stroke-width="2"/><path fill="#fff" d="M14 52h68v10H14Z"/><path d="M48 30v14m-5-5 5 5 5-5"/></svg>`;
  const LOOK = `<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M10 42s13-20 34-20 34 20 34 20-13 20-34 20-34-20-34-20Z"/><circle cx="44" cy="42" r="10" fill="#fdeee6"/><circle cx="44" cy="42" r="4" fill="${INK}"/><path d="M8 74h74"/></svg>`;

  const page = (k, html) => `<div class="quiet-category hub-page hub-detail dvx dvst eyebrow-raw" data-overview="Development" data-dev-story="${k}" style="${typeof yearTheme === 'function' ? yearTheme('Development') : ''}">${monthlyPageHeader('Development')}${html}</div>`;
  const hero = (eb, h, lead, vis) => `<section class="hero"><div class="herocopy"><div class="eyebrow">${F(eb).toUpperCase()}</div><h1>${F(h)}</h1><p>${F(lead)}</p></div>${vis}</section>`;
  const sec = (h, p, inner, link) => `<section class="card"><h2>${F(h)}</h2><p>${F(p)}</p>${inner}${link ? K().link(link) : ''}</section>`;
  const heads = (art, h, p, link) => `<section class="card peach feature"><div class="spot">${art}</div><div class="copy"><div class="eyebrow">A LITTLE HEADS UP</div><h2>${F(h)}</h2><p>${F(p)}</p>${K().link(link)}</div></section>`;
  const round = l => `<div class="symptoms">${l.map(([k, b, s], i) => `<div><span class="qicon c${i}">${ic(I[k])}</span><strong>${F(b)}</strong><small>${F(s)}</small></div>`).join('')}</div>`;
  const tiles = l => `<div class="tiles${l.length === 3 ? ' three' : ''}">${l.map(([src, b, s, alt]) => `<div class="t"><img src="${D + src}.jpg" alt="${F(alt || '')}"><b>${F(b)}</b><small>${F(s)}</small></div>`).join('')}</div>`;
  const seeBtn = (l, name) => seen(l) ? `<span class="hub-chip is-done">${F('Seen')} ✓</span>` : `<button class="hub-seen" aria-label="${F('Seen it: ' + name)}" onclick="hubSeen('${key(l)}')">${F('Seen it')}</button>`;
  const rows = l => `<div class="rows">${l.map(([k, b, s, skill], i) => `<div class="r still"><span class="ic c${i}">${ic(I[k])}</span><span class="t"><b>${F(b)}</b><small>${F(s)}</small></span>${seeBtn(skill, b)}</div>`).join('')}</div>`;

  /* A milestone as a tile: its CDC photo, or its CDC video, which opens under the tiles. */
  const demos = l => `<div class="tiles">${l.map(([b, s, skill]) => { const k = key(skill), t = window.devThumb && devThumb(k), img = t ? `<img src="${t.src}" alt="${F(b)}" onerror="this.remove()">` : '';
    const pic = t && t.video ? `<button class="dvst-pic" aria-label="${F('Play the video: ' + b)}" onclick="dvstPlay(this,'${k}')">${img}<i aria-hidden="true"></i></button>` : `<div class="dvst-pic">${img}</div>`;
    return `<div class="t">${pic}<b>${F(b)}</b><small>${F(s)}</small>${seeBtn(skill, b)}</div>`; }).join('')}</div><div class="dvst-media" hidden></div>`;
  window.dvstPlay = (btn, k) => { const box = btn.closest('.card').querySelector('.dvst-media'); if (!box) return;
    if (!box.innerHTML && window.devMediaHTML) box.innerHTML = devMediaHTML(k, '');
    box.querySelectorAll('figcaption small').forEach(x => { x.textContent = 'Video · CDC'; });
    box.hidden = !box.hidden; if (!box.hidden) box.scrollIntoView({ block: 'nearest' }); };

  /* ---------- How sitting develops ---------- */
  const pin = (t, y, dx, dy) => `<i class="dvst-dot" style="left:${dx}%;top:${dy}%"></i><span class="dvst-lab" style="top:${y}%">${F(t)}</span>`;
  const crib = () => {
    const a = typeof answers === 'object' && answers ? answers : {};
    const low = a.mattressLowered === 'Yes' || a.mattressLowest === 'Yes', sits = seen('Sits without support') || a.sit === 'Yes';
    if (low) return '';
    return heads(CRIB, sits ? 'Time to lower {p} crib mattress.' : '{S’ll} practice in the crib, too.', sits ? '{S’s} sitting on {p} own now, so do it before {p} next sleep.' : 'Lower the mattress before {s} can sit without support.', ['How low should it go?', 'chg:Sleep:d:mattress']);
  };
  function sitting(ref) {
    const early = ref < 9;
    return page('sitting', hero('How sitting develops', 'This started back at tummy time.', 'Balance grows from the top down: {p} neck first, then {p} back, then {p} hips.',
      `<div class="dvst-photo"><img class="heroimage" src="${D}sit-own.jpg" alt="${F('A baby sitting on a rug, seen from the side')}">${pin('1 · Neck', 30, 33, 37)}${pin('2 · Back', 53, 30, 54)}${pin('3 · Hips', 77, 27, 78)}</div>`)
      + sec('So why {do|does} {s} still topple?', '{P} hips are the last to steady. Just turning to look at you can tip {o} over.', round([['behind', 'Sit behind', 'Ready to catch'], ['rug', 'On the floor', 'Rug or mat'], ['sofa', 'Skip the sofa', 'Too far to fall']]))
      + sec('Make wobbling a game.', 'Every time {s} {lean|leans} and {come|comes} back up, {p} balance gets some practice.',
        tiles([['play-toy-beside-knee', 'Toy by {p} knee', 'Lean, then back up', 'A baby leaning toward a toy, a parent’s hands at the waist'], early ? ['sit-support', 'Your hands there', 'Hold {p} hips steady', 'A parent’s hands holding a baby’s hips'] : ['play-empty-basket', 'Basket in front', 'Both hands get busy', 'A baby taking toys out of a basket']]), ['More ways to play', 'chg:Development:d:more:' + ref])
      + crib()
      + (early ? sec('And then, look: no hands!', 'Most babies lean on their hands by 6 months, and sit without help by 9.', rows([['tripod', 'Leans on {p} hands', 'Like a little tripod.', 'Leans on hands when sitting'], ['sit', 'Sits without help', 'Both hands free to play.', 'Sits without support']]))
        : sec('And then, look: no hands!', 'Two big moments to watch for. Most babies do both by 9 months.', rows([['sit', 'Sits without help', 'Both hands free to play.', 'Sits without support'], ['up', 'Sits up on {p} own', 'From lying down to sitting.', 'Gets into sitting']]))
          + sec('Look what those free hands can do.', 'Once they stop holding {o} up, they’re free to explore.', demos([['Hand to hand', 'Passes a toy across', 'Passes objects between hands'], ['Raking it in', 'Sweeps up bits of food', 'Rakes food with fingers']]))
          + `<section class="card"><h2>What about crawling?</h2><div class="media"><img src="${D}crawl-go.jpg" alt="${F('A baby crawling toward a ball')}"><div><b>Often 6 to 10 months.</b><span>${F('Some babies skip it, and scoot or roll instead.')}</span></div></div>${K().link(['How babies get moving', 'chg:Development:d:moving'])}</section>`)
      + `<p class="foot">${F('Not sitting on {p} own by 9 months? Bring it up at {p} checkup. Call sooner if {s} {lose|loses} a skill.')}${early ? '' : '<br>Photo and video: CDC, free at cdc.gov. The CDC doesn’t endorse Ahead.'}</p>`);
  }

  /* ---------- How babies get moving ---------- */
  const moving = () => page('moving', hero('How babies get moving', 'And {s’s} off! Well, almost.', 'Crawling often starts with some rocking, like {s’s} revving {p} little engine.',
      tiles([['crawl-fours', 'All fours', 'Up {s} {go|goes}', 'A baby up on hands and knees'], ['crawl-rock', 'Rocking', 'Back and forth', 'A baby rocking on hands and knees'], ['crawl-go', 'Crawling', 'Off to explore', 'A baby crawling toward a ball']]))
    + `<section class="card"><h2>${F('Wait, {are|is} {s} going backward?')}</h2><div class="corner">${K().A.crawl()}</div><p>${F('{P} arms are often stronger than {p} legs, so at first {s} may push back.')}</p></section>`
    + sec('There’s more than one way across a room.', 'Often between 6 and 10 months. Some babies skip crawling altogether.', round([['belly', 'Army crawl', 'On {p} tummy'], ['bottom', 'Scooting', 'On {p} bottom'], ['roll', 'Rolling', 'Over and over']]))
    + heads(LOOK, 'Now, take a look from down there.', 'Cords, coins, the stairs. What could {s} get to?', ['Get the house ready', 'safety-stage:rolling'])
    + sec('Give {o} somewhere to go.', 'A favorite toy, just out of reach, is often all it takes.', `<img class="dvst-wide" src="${D}play-toy-reach.jpg" alt="${F('A baby on hands and knees, looking at a soft ball')}"><p class="after">${F('Getting frustrated? Move it a little closer.')}</p>`)
    + `<p class="foot">${F('What matters is that {s} {find|finds} a way to move. Not getting around by 12 months, or always dragging one side? Talk to {p} pediatrician.')}</p>`);

  const base = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a, b] = String(p).split(':');
    if (cat === 'Development' && screen === 'd' && a === 'sitting') return sitting(Number(b) === 6 ? 6 : 9);
    if (cat === 'Development' && screen === 'd' && a === 'moving') return moving();
    return base.apply(this, arguments);
  };
})();
