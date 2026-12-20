/* ---------- In the app: pronouns, personalization, stage tabs, and where the page goes ---------- */
(function () {
  const pr = () => (typeof babyPronouns === 'function' ? babyPronouns() : { s: 'they', o: 'them', p: 'their', r: 'themselves', is: 'are', has: 'have', does: 'do' });
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  // Same rules as hub.js's F, run over the whole page (the copy is ours, so no escaping).
  const T = str => { const p = pr(), they = p.s === 'they';
    return String(str)
      .replace(/\{s’(s|ve|ll)\}/g, (_, k) => they ? 'they’' + ({ s: 're', ve: 've', ll: 'll' })[k] : p.s + '’' + ({ s: 's', ve: 's', ll: 'll' })[k])
      .replace(/\{S’(s|ve|ll)\}/g, (_, k) => cap(they ? 'they’' + ({ s: 're', ve: 've', ll: 'll' })[k] : p.s + '’' + ({ s: 's', ve: 's', ll: 'll' })[k]))
      .replace(/\{([A-Za-z’'-]+)\|([A-Za-z’'-]+)\}/g, (_, a, b) => they ? a : b)
      .replace(/\{(s|o|p|r|S|P|is|has|does)\}/g, (_, k) => k === 'S' ? cap(p.s) : k === 'P' ? cap(p.p) : p[k]); };
  const feed = () => (typeof profile !== 'undefined' && profile.feed) || 'Both';
  const live = () => { try { return typeof isCurrent !== 'function' || isCurrent(); } catch (e) { return true; } };
  const cur6 = () => { try { return typeof chgStageIndex === 'function' ? Math.max(0, Math.min(5, chgStageIndex('Feeding'))) : 1; } catch (e) { return 1; } };
  const group = i => (typeof feedGroup === 'function' ? feedGroup(i) : [0, 1, 2, 3, 3, 4][i]);
  const GOA = k => (window.FV3 && window.FV3.goAttr ? window.FV3.goAttr(k) : '');

  // Stage 0 for this baby: today's numbers by day of life and feeding method (js/feed-v3.js), the right milk words and photo.
  function newborn(s) {
    const g = window.FV3 && window.FV3.glance ? window.FV3.glance() : null, f = feed();
    const nurse = window.FV3 && window.FV3.nurse ? window.FV3.nurse() : f !== 'Formula';
    const cards = s.cards.map(c => {
      if (c.p === '@daylabel') return Object.assign({}, c, { p: g ? g['day-label'] : 'What to look for each day', statsF: null,
        stats: g ? [['Feeds', g.feeds, 'In 24 hours'], ['Wet diapers', g.wet, 'A day'], ['Poops', g.poops, 'A day']] : c.stats });
      if (c.flinks && f === 'Both') return Object.assign({}, c, { flinks: [['Topping up with formula', 'bottles'], c.flinks[1]] });
      return c; });
    let viz = s.viz; if (!nurse) viz = viz.replace(/assets\/feeding\/hold-crosscradle\.jpg"([^>]*)style="[^"]*"/, 'assets/feeding_new/bottle-paced.png"$1style="object-position:50% 45%"');
    return Object.assign({}, s, { cards, viz });
  }
  const todNow = () => (window.FV3 && window.FV3.todNow ? window.FV3.todNow() : 'day');

  window.fdxPage = function (v, cur) {
    if (cur == null) cur = cur6();
    window.__fdxFM = feed() === 'Formula';
    let s = window.FDX_STAGES[v] || window.FDX_STAGES[0]; if (v === 0) s = newborn(s);
    const L = live();
    // Not started yet, but past the usual start: point to the checkup instead of "around 6 months".
    if (v === 2 && L && cur === 2 && window.FV3 && window.FV3.days && window.FV3.days() >= 213) s = Object.assign({}, s, { cap: 'Most start around 6 months. Bring your feeding questions to the checkup.' });
    const tabs = `<nav class="tabs ftabs" aria-label="Feeding stages">${window.FDX_TABS.map((l, i) => `<a role="button" tabindex="0" class="${i === v ? 'active' : ''}${L && i === cur ? ' is-now' : ''}" onclick="__fdxGo(${i})"${i === v ? ' aria-current="page"' : ''}>${l}${L && i === cur && i !== v ? '<span class="sl-sr">, where Maya is now</span>' : ''}</a>`).join('')}</nav>`;
    const hero = `<section class="hero"><div class="herocopy"><div class="eyebrow">${s.eyebrow.toUpperCase()}</div><h1>${s.title}</h1><p>${s.lead}</p></div>${s.viz}${s.cap ? `<p class="cap">${s.cap}</p>` : ''}${s.link ? window.FDX_link([s.link, s.linkGo]) : ''}${window.FDX_SPARK}</section>`;
    const n = s.next, next = !n ? '' : `<a class="next" role="button" tabindex="0" onclick="__fdxGo(${v + 1})"><small>Next · ${n[0]}</small><strong>${n[1]}</strong><p>${n[2]}</p><b>›</b></a>`;
    let html = `<div class="fdx" data-fdx="${v}">${tabs}${hero}@NOTE${s.cards.map(window.FDX_card).join('')}${next}<p class="foot">Ages are typical. Every baby moves at their own pace.</p></div>`;
    // The newborn day / evening / night card opens on the time it is now.
    if (v === 0) { const t = todNow(); html = html.replace(/data-tod="[a-z]+"/, `data-tod="${t}"`).replace(/(<a data-t="[a-z]+") class="on"/g, '$1').replace(`<a data-t="${t}"`, `<a data-t="${t}" class="on"`); }
    html = html.replace(/ data-go="([a-z0-9]+)"/g, (m, k) => GOA(k));
    requestAnimationFrame(() => { const nav = document.querySelector('#main .fdx .ftabs'), on = nav && nav.querySelector('.active'); if (nav && on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = Math.max(0, on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2);
      if (window.fdxFit) { fdxFit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fdxFit); } });
    // "Maya" becomes the baby's name the same way hub.js does it.
    const nm = typeof name === 'function' ? name() : 'your baby';
    return T(html).replace(/Maya/g, nm);
  };

  // A tab or Next card: read that stage (it never changes the baby's stage).
  window.__fdxGo = i => { window.__fdxView = i; openPage('chg:Feeding:mock:dirD:' + group(i)); };

  // Taps inside the page: the day / evening / night switch and the first-food picker.
  document.addEventListener('click', e => {
    const dd = e.target.closest && e.target.closest('#main .fdx [data-dd]');
    if (dd) { const i = +dd.dataset.dd, D = window.FDX_DD[i], c = dd.closest('.card');
      c.querySelectorAll('[data-dd]').forEach(x => x.classList.toggle('on', x === dd));
      c.querySelector('[data-dw]').textContent = D.wet; c.querySelector('[data-dp]').textContent = D.poop;
      c.querySelector('[data-dc]').innerHTML = `<i style="background:${D.c[0]}"></i>${D.c[1]}`; return; }
    const sp = e.target.closest && e.target.closest('#main .fdx [data-sp]');
    if (sp) { const w = sp.closest('.spick'); w.dataset[sp.dataset.sp] = sp.dataset.v;
      w.querySelectorAll(`[data-sp="${sp.dataset.sp}"]`).forEach(x => x.classList.toggle('on', x === sp));
      w.querySelectorAll('[data-ans]').forEach(x => { x.hidden = x.dataset.ans !== w.dataset.a + w.dataset.b; }); return; }
    const tb = e.target.closest && e.target.closest('#main .fdx [data-tab]');
    if (tb) { const c = tb.closest('section') || tb.parentNode.parentNode, i = tb.dataset.tab;
      c.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === tb));
      c.querySelectorAll('[data-pn]').forEach(x => { x.hidden = x.dataset.pn !== i; }); return; }
    const a = e.target.closest && e.target.closest('#main .fdx .todtabs a');
    if (a) { const w = a.closest('.tod'); w.dataset.tod = a.dataset.t; w.querySelectorAll('.todtabs a').forEach(x => x.classList.toggle('on', x === a)); return; }
    const p = e.target.closest && e.target.closest('#main .fdx .picks .t');
    if (p) { const i = +p.dataset.i, X = ['16.6%', '50%', '83.4%'], w = p.closest('.viz'), b = w.querySelector('.fbub');
      w.querySelectorAll('.picks .t').forEach(x => { x.classList.toggle('on', x === p); x.setAttribute('aria-pressed', x === p); });
      b.style.setProperty('--x', X[i]); b.querySelector('b').textContent = window.FDX_PICKS[i][0]; b.querySelector('span').textContent = window.FDX_PICKS[i][1]; }
  });
  addEventListener('resize', () => { if (document.querySelector('#main .fdx') && window.fdxFit) fdxFit(); });

  // Hook: the Feeding page keeps the app's header and preview card; the stage body is the new page.
  const install = () => {
    const base = window.changesRoute; if (!base || base.__fdx) return;
    const wrapped = function (r, ...a) {
      let h = base.call(this, r, ...a);
      // Newborn subpages rebuilt in the card kit (Dec 18). Each replaces one template, only where that template is shown.
      if (/^chg:Feeding:mock:v3:/.test(String(r)) && !window.__fdxOld && typeof h === 'string') {
        const SUBS = [['walk_nurse', () => window.FDX_feedWalk && window.FDX_feedWalk()], ['dayn_0', () => window.FDX_SUBS.dayn()],
          ['cluster"', () => window.FDX_SUBS.cluster()], ['wake"', () => window.FDX_SUBS.wake()],
          ['enough3_n', () => window.FDX_SUBS.enough()], ['vd3_n', () => window.FDX_SUBS.vitd()],
          ['spitup"', () => window.FDX_SUBS2.spitup()], ['tq2"', () => window.FDX_SUBS2.hurts()], ['gas_n', () => window.FDX_SUBS2.gas()],
          ['hub3_nb', () => window.FDX_SUBS2.challenges()], ['bhub5_pump', () => window.FDX_SUBS2.bottles()],
          ['deck_pump"', () => window.FDX_pumpWalk(false)], ['deck_pumpe"', () => window.FDX_pumpWalk(true)],
          ['poop_n"', () => window.FDX_SUBS3.poop()], ['tq5"', () => window.FDX_SUBS3.allergy()], ['pa_', () => window.FDX_SUBS3.pullaway()],
          ['tq3"', () => window.FDX_SUBS3.bottlerefuse()], ['wt_', () => window.FDX_SUBS3.weight()], ['topup"', () => window.FDX_SUBS3.topup()],
          ['clog"', () => window.FDX_SUBS3.clog()], ['tq6"', () => window.FDX_SUBS3.toomuch()], ['tq7"', () => window.FDX_SUBS3.toomuch()],
          ['nholds"', () => window.FDX_SUBS4.nholds()], ['store"', () => window.FDX_SUBS5.store()], ['store_f"', () => window.FDX_SUBS5.storef()], ['ready2"', () => window.FDX_SUBS5.ready()], ['clean"', () => window.FDX_SUBS5.clean()], ['amount_f"', () => window.FDX_SUBS5.amount()], ['amount_b"', () => window.FDX_SUBS5.amount()], ['amount_b_combo"', () => window.FDX_SUBS5.amount()], ['nip"', () => window.FDX_SUBS5.nipples()], ['size"', () => window.FDX_SUBS5.flange()], ['fl_nurse"', () => window.FDX_SUBS4.flnurse()]];
        for (const [tpl, fn] of SUBS) {
          const st = h.indexOf('<div class="fv3 fv3-' + tpl), en = h.lastIndexOf('</div>');
          if (st < 0 || en <= st || !window.FDX_SUBS) continue;
          const out = fn(); if (!out) break;
          requestAnimationFrame(() => { if (window.fdxFit) fdxFit(); });
          const nm = typeof name === 'function' ? name() : 'your baby';
          return h.slice(0, st) + T(out).replace(/Maya/g, nm) + h.slice(en);
        }
      }
      const m = String(r).match(/^chg:Feeding:mock:dirD(?::(\d))?$/);
      if (!m || window.__fdxOld || typeof h !== 'string' || !window.FDX_STAGES) return h;
      const cur = cur6(), g = m[1] == null ? null : +m[1];
      let v;
      if (g == null) { v = cur; window.__fdxView = null; }
      else if (window.__fdxView != null && group(window.__fdxView) === g) v = window.__fdxView;
      else v = g === group(cur) ? cur : [0, 1, 2, 3, 5][g];
      let start = h.indexOf('<div class="fv3 '); if (start < 0) start = h.indexOf('<header class="hub-hero');
      const end = h.lastIndexOf('</div>'); if (start < 0 || end <= start) return h;
      const note = (h.slice(start).match(/<div class="hub-browse fd-assumed">[\s\S]*?<\/div>/) || [''])[0];
      return h.slice(0, start) + window.fdxPage(v, cur).replace('@NOTE', note) + h.slice(end);
    };
    wrapped.__fdx = true; window.changesRoute = wrapped;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install); else install();
})();
