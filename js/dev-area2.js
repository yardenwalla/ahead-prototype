/* Nov 28 (Yarden's direction): milestone rows with a picture, a short line and "Seen it"; area chips to move between areas;
   the All milestones page as one card per area. Wraps the existing pages, so their content and safety lines stay. */
(function () {
  const F = s => window.__hub.F(s);
  const AREAS = ['Social', 'Talking', 'Thinking', 'Movement'];
  const LABEL = { Social: 'Social', Talking: 'Talking', Thinking: 'Thinking', Movement: 'Movement' };
  const ICON = { Social: 'smile', Talking: 'chat', Thinking: 'idea', Movement: 'sit' };
  const art = (n) => (typeof hubArt === 'function' ? hubArt(n, 'Development') : '');
  // Nov 28 (Yarden): Ahead's own photo as each milestone's picture, so every row looks the same. Tapping still opens the CDC photo or video.
  const OWN_THUMB = {"Settles with your voice or touch": "m2-settles", "Looks at your face": "m2-face", "Seems glad to see you": "m2-glad", "Smiles back at you": "m2-smiles", "Makes sounds beyond crying": "m2-sounds", "Responds to loud sounds": "m2-startle", "Watches you move": "m2-watches", "Looks at a toy for a few seconds": "m2-toy", "Lifts head during tummy time": "m2-head", "Moves both arms and legs": "m2-armslegs", "Briefly opens hands": "m2-hands", "Smiles to get your attention": "m4-smiles-first", "Chuckles during play": "m4-chuckles", "Uses sounds or movement to keep your attention": "m4-attention", "Coos": "m4-coos", "Makes sounds back to you": "m4-sounds-back", "Turns toward your voice": "m4-turns", "Opens for breast or bottle when hungry": "m4-hungry", "Studies their hands": "m4-hands", "Keeps head steady while held": "m4-head-steady", "Holds a toy placed in their hand": "m4-holds-toy", "Swipes at toys": "m4-swipes", "Brings hands to mouth": "m4-hands-mouth"};
  let OWN_BY_KEY = null;
  const ownThumb = key => { if (!OWN_BY_KEY && typeof journeySkillKey === 'function') { OWN_BY_KEY = {}; Object.keys(OWN_THUMB).forEach(l => { OWN_BY_KEY[journeySkillKey(l)] = OWN_THUMB[l]; }); } return OWN_BY_KEY && OWN_BY_KEY[key]; };
  const thumb = (key, title, small) => { const own = ownThumb(key), cdc = window.devThumb && devThumb(key), t = own ? { src: `assets/dev/ms/${own}.jpg?v=1`, video: !!(cdc && cdc.video) } : cdc; if (!t) return '';
    return `<button class="dv2-thumb${small ? ' is-small' : ''}" aria-label="${F('See what it looks like')}" data-title="${(title || '').replace(/"/g, '&quot;')}" onclick="dv2Open(this,'${key}')"><img src="${t.src}" alt="" loading="lazy"${t.pos != null ? ` style="object-position:50% ${t.pos}%"` : ''}>${t.video ? '<i class="dv2-play" aria-hidden="true"></i>' : ''}</button>`; };
  // Tapping the picture opens the photo or video under the row (the same media as before).
  window.dv2Open = function (btn, key) {
    const row = btn.closest('.dev-skill'); const box = row && row.querySelector('.dev-media'); if (!box) return;
    if (box.hidden && !box.innerHTML && window.devMediaHTML) box.innerHTML = (box.dataset.full ? `<p class="dev-desc dv2-desc">${box.dataset.full}</p>` : '') + devMediaHTML(key, btn.dataset.title || '');
    box.querySelectorAll('.hub-embed figcaption small').forEach(x => { x.textContent = 'Video · CDC'; });
    box.hidden = !box.hidden;
  };
  // Nov 28 (Yarden): one short line per milestone on the area page. The full description shows when the picture opens.
  const SHORT = {"Settles with your voice or touch": "Calms a little when you talk or cuddle.", "Looks at your face": "While you hold baby or talk.", "Seems glad to see you": "Brightens or wiggles when you come close.", "Smiles back at you": "When you smile or talk first.", "Makes sounds beyond crying": "Little “ah” and “eh” sounds.", "Responds to loud sounds": "Startles or goes still at a sudden sound.", "Watches you move": "Baby’s eyes follow you nearby.", "Looks at a toy for a few seconds": "Then looks away.", "Lifts head during tummy time": "For a moment, with you there.", "Moves both arms and legs": "Both sides, not just one.", "Briefly opens hands": "Often fists, but open now and then.", "Smiles to get your attention": "Smiles first, to start a chat.", "Chuckles during play": "A small laugh, shorter than a full one.", "Uses sounds or movement to keep your attention": "Calls you back when you look away.", "Coos": "Almost like singing.", "Makes sounds back to you": "You talk and pause, and baby answers.", "Turns toward your voice": "When you talk from nearby.", "Opens for breast or bottle when hungry": "Mouth opens as it comes near.", "Studies their hands": "Holds a hand up and looks at it.", "Keeps head steady while held": "Upright, without your hand behind it.", "Holds a toy placed in their hand": "Holds on for a moment.", "Swipes at toys": "Swings an arm toward a toy.", "Brings hands to mouth": "To explore their fingers.", "Pushes onto elbows during tummy time": "Props up on their forearms.", "Knows familiar people": "Lights up around people they see a lot.", "Likes looking at self in a mirror": "Curious, before knowing it’s them.", "Laughs": "Out loud, at a game or a funny face.", "Takes turns making sounds with you": "A sound, your answer, then theirs.", "Blows raspberries": "Tongue out, with a bubbly sound.", "Squeals": "Happy, high sounds. That’s play.", "Puts things in mouth to explore": "To learn what each toy is like.", "Reaches to grab a toy": "Goes after the toy they want.", "Closes lips to show they don’t want more food": "Or turns away when they’ve had enough.", "Rolls tummy to back": "Often the first way babies roll.", "Pushes up with straight arms on tummy": "On their tummy, with you there.", "Leans on hands when sitting": "Props up to stay balanced.", "May be shy or clingy with strangers": "Stays close to you around new people.", "Shows different facial expressions": "Delight, frustration or surprise.", "Looks when you call their name": "Turns toward you.", "Reacts when you leave": "You’re the favorite.", "Enjoys peekaboo": "Watches for your face to come back.", "Makes repeated babbles": "The same sound, again and again.", "Raises arms to be picked up": "To ask to be held.", "Looks for a dropped object": "Looks where it went.", "Bangs objects together": "Just to hear the sound.", "Gets into sitting": "On their own, not only when placed.", "Passes objects between hands": "From one hand to the other.", "Rakes food with fingers": "Sweeps food into the palm.", "Sits without support": "Upright, without hands or help.", "Joins games like pat-a-cake": "Claps along when you start.", "Waves goodbye": "Often after watching you do it.", "Uses a name for a parent": "“Mama,” “dada” or your family’s word.", "Pauses or stops at “no”": "For a moment, at least.", "Puts an object in a container": "Not just takes things out.", "Looks for something you hide": "After watching you hide it.", "Pulls up to stand": "Holding the sofa or something steady.", "Steps while holding furniture": "Cruising along the sofa.", "Drinks from an open cup you hold": "Sips while you hold it.", "Picks up small things with thumb and finger": "Like a small piece of food."};
  let SHORT_BY_KEY = null;
  const shortFor = key => { if (!SHORT_BY_KEY && typeof journeySkillKey === 'function') { SHORT_BY_KEY = {}; Object.keys(SHORT).forEach(l => { SHORT_BY_KEY[journeySkillKey(l)] = SHORT[l]; }); } return SHORT_BY_KEY && SHORT_BY_KEY[key]; };
  window.devShort = shortFor; // Dec 22: shared with js/dev-library.js
  window.devMsThumb = (key, title, src) => { const h = thumb(key, title, true); return src ? h ? h.replace(/<img src="[^"]*"[^>]*>/, `<img src="${src}" alt="" loading="lazy">`) : `<span class="dv2-thumb is-small"><img src="${src}" alt="" loading="lazy"></span>` : h.replace('loading="lazy"', 'loading="lazy" onerror="this.remove()"'); };
  // Nov 28 (Yarden): no photo heroes on area pages; other headers in the app use the illustration, so these do too.
  const HERO = {};
  const chips = (ref, cur) => `<nav class="dv2-chips" aria-label="${F('Areas')}">${AREAS.map(d => `<button class="${d === cur ? 'is-on' : ''}" onclick="openPage('development-domain:${ref}:${d}')">${art(ICON[d])}<span>${F(LABEL[d])}</span></button>`).join('')}</nav>`;
  function upgradeArea(html, ref, domain) {
    const box = document.createElement('div'); box.innerHTML = html;
    const page = box.querySelector('.dev-area-page'); if (!page) return html;
    page.classList.add('dv2');
    page.querySelectorAll('.dev-skill').forEach(row => {
      const key = (row.id || '').replace(/^sk-/, ''), b = row.querySelector('.hub-row-copy b'), t = thumb(key, b ? b.textContent : '');
      const art0 = row.querySelector('.hub-tick-art'); if (t && art0) art0.outerHTML = t;
      const see = row.querySelector('.dev-see'); if (see && t) see.remove();
      const sm = row.querySelector('.hub-row-copy small'), sh = shortFor(key), hb = window.hubBabyify || (x => x);
      if (sm && sh) { const media = row.querySelector('.dev-media'); if (media) media.dataset.full = sm.innerHTML; sm.innerHTML = hb(F(sh)); }
    });
    const head = page.querySelector('.dev-area-head'); if (head) head.insertAdjacentHTML('beforebegin', chips(ref, domain));
    // Nov 28 (Yarden's pick): a real photo in the top card, where one exists for this age and area.
    const hero = HERO[ref] && HERO[ref][domain], hb = window.hubBabyify || (x => x);
    if (head && hero) { head.classList.add('dv2-hero'); const h1 = head.querySelector('h1'), lead = head.querySelector('.hub-lead'), art0 = head.querySelector('.dev-area-head-art');
      if (art0) art0.remove(); if (h1) h1.innerHTML = hb(F(hero.t)); if (lead) lead.innerHTML = hb(F(hero.l));
      head.insertAdjacentHTML('beforeend', `<img class="dv2-hero-ph" src="assets/dev/ms/${hero.img}.jpg?v=1" alt="">`); }
    // Try this together (Yarden's mockup): heading, title and line in one column, the photo on the right at full height.
    page.querySelectorAll('.dev-try').forEach(tr => { const hd = tr.querySelector('.hub-card-head'), cp = tr.querySelector('.hub-row-copy'); if (hd && cp) { hd.insertAdjacentHTML('afterbegin', '<svg class="dv2-marks" viewBox="0 0 26 24" aria-hidden="true"><path d="M14 19.5 L5 18.5"/><path d="M15.5 13.5 L9 6.5"/><path d="M21 11.5 L20.5 3"/></svg>'); cp.prepend(hd); } });
    // All milestones in one card, with dividers.
    const ticks = page.querySelector('.hub-ticks'); if (ticks) ticks.classList.add('dv2-list');
    // The big question: the "not yet" answer as a callout; the bar is dropped (the steps already show the order).
    page.querySelectorAll('.dev-bigq').forEach(q => { const bar = q.querySelector('figure.hub-figure'); if (bar && q.querySelector('.dev-bigsteps')) bar.remove(); const a = q.querySelector('.dev-bigq-a'); if (a) a.classList.add('dv2-note'); });
    const sub = page.querySelector('.dev-sub'); if (sub) sub.outerHTML = `<h2 class="hub-h2">${F(LABEL[domain] + ' milestones')}</h2>`;
    return box.innerHTML;
  }
  const base = window.developmentDomainPage;
  if (typeof base === 'function') window.developmentDomainPage = developmentDomainPage = (ref, domain) => upgradeArea(base(ref, domain), ref, domain);

  // All milestones: one card per area, every milestone in view with its picture and "Seen it". The card's header opens the area.
  const baseRoute = window.changesRoute;
  window.changesRoute = function (p) {
    const [, cat, screen, a, b] = String(p).split(':');
    if (cat === 'Development' && screen === 'd' && a === 'all' && typeof DEVELOPMENT_DOMAINS !== 'undefined') {
      const ref = DEV_STAGES[b] ? Number(b) : devRef(Number(b)), hb = window.hubBabyify || (x => x);
      const seen = l => typeof skillSeen === 'function' && skillSeen(l);
      const NAMES = { Social: 'Social and feelings', Talking: 'Talking and listening', Thinking: 'Thinking and learning', Movement: 'Movement' };
      const age = ref >= 12 ? '12 months' : ref + ' months';
      const cards = AREAS.map(d => { const L = DEVELOPMENT_DOMAINS[ref][d] || [], n = L.filter(seen).length, c = window.devTileColors ? devTileColors(d) : ['#f1ecfa', '#5b4f8a'];
        const rows = L.map(l => { const key = journeySkillKey(l), title = hb(F(clearMilestone(l))), on = seen(l);
          return `<div class="dev-skill dv2-mini"><span class="dv2-mini-ph">${thumb(key, title, true)}</span><b>${title}</b>${on ? `<span class="hub-chip is-done">${F('Seen')} ✓</span>` : `<button class="hub-seen" onclick="hubSeen('${key}')">${F('Seen it')}</button>`}<div class="dev-media" hidden></div></div>`; }).join('');
        return `<section class="dv2-area" style="--area:${c[0]};--area-ink:${c[1]}"><div class="dv2-area-head"><span class="dv2-area-ic">${art(ICON[d])}</span><b>${F(NAMES[d])}</b><small>${F(n + ' of ' + L.length + ' seen')}</small></div>${rows}</section>`; }).join('');
      const call = `<p class="dev-call">${F(`Not all of these by ${ref >= 12 ? 'the first birthday' : ref + ' months'}? Mention it at {p} next checkup. Call sooner if Maya loses a skill {s} had.`)}</p><p class="dev-credit">${F('Photos and videos: Source CDC, free at cdc.gov. The CDC doesn’t endorse Ahead.')}</p>`;
      return `<div class="quiet-category hub-page hub-detail dv2" data-overview="Development" style="${typeof yearTheme === 'function' ? yearTheme('Development') : ''}">${typeof detailPageTop === 'function' ? detailPageTop('Development') : ''}<div class="hub-detail-head"><p class="hub-context">${F('All milestones')}</p><h1>${F(`What Maya may do by ${age}`)}</h1><p class="hub-lead">${F('No score to complete. Every baby gets there at their own pace.')}</p></div>${cards}${call}</div>`;
    }
    return baseRoute.apply(this, arguments);
  };
})();
