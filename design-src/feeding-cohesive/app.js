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
    // 'His first bottle' is only for nursing families; everyone else gets the page that fits how they feed.
    if (v === 1) { const f = feed(), nu = !window.FV3 || !window.FV3.nurse || window.FV3.nurse(), first = f === 'Formula' ? null : f === 'Both' ? ['Topping up with formula', 'bottles'] : nu ? 0 : ['Pumping & bottles', 'bottles'];
      if (first !== 0) s = Object.assign({}, s, { cards: s.cards.map(c => c.flinks ? Object.assign({}, c, { flinks: (first ? [first] : []).concat([c.flinks[1]]) }) : c) }); }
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
    const tb = e.target.closest && e.target.closest('#main .fdx [data-tab]');
    if (tb) { let c = tb.closest('section') || tb.parentNode.parentNode; const i = tb.dataset.tab;
      c = c.closest('[data-tracker]') || c;
      c.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x.dataset.tab === i));
      c.querySelectorAll('[data-pn]').forEach(x => { x.hidden = x.dataset.pn !== i; }); return; }
    const near = s => e.target.closest && e.target.closest('#main .fdx ' + s);
    // A choice that switches bigger parts of the page (kind of formula, how he started).
    const pt = near('[data-pt]');
    if (pt) { const w = pt.closest('.fdx'); w.querySelectorAll('[data-pt]').forEach(x => x.classList.toggle('on', x === pt)); w.querySelectorAll('[data-pp]').forEach(x => { x.hidden = x.dataset.pp !== pt.dataset.pt; }); return; }
    // Flange size: start about 2 mm bigger than the nipple.
    const mm = near('[data-mm]');
    if (mm) { const w = mm.closest('.mmr'), b = w.querySelector('[data-mmv]'), n = Math.max(12, Math.min(26, parseInt(b.textContent) + (+mm.dataset.mm))); b.textContent = n + ' mm'; w.querySelector('[data-mmf]').textContent = (n + 2) + ' mm'; return; }
    // Packing formula: a bottle for each feed while you're out (rounded up), plus one spare.
    const pk = near('[data-out],[data-ev]');
    if (pk) { const w = pk.closest('[data-pkf]'); [...pk.parentNode.children].forEach(x => x.classList.toggle('on', x === pk));
      const n = Math.max(1, Math.ceil(+w.querySelector('[data-out].on').dataset.out / +w.querySelector('[data-ev].on').dataset.ev)), b = window.FDX_SUBS4._k.btl(.7);
      w.querySelector('[data-nb]').textContent = (n + 1) + ' bottles'; w.querySelector('[data-nbs]').textContent = n + ' for the outing + 1 spare'; w.querySelector('[data-bts]').innerHTML = b.repeat(n) + '<i>+</i>' + b; return; }
    const tr = near('[data-try]'), un = near('[data-untry]');
    if (tr) return window.__fdxTried(tr.dataset.try, true); if (un) return window.__fdxTried(un.dataset.untry, false);
    const sh = near('[data-cshare]'); if (sh) return shareCheat(sh);
    const a = e.target.closest && e.target.closest('#main .fdx .todtabs a');
    if (a) { const w = a.closest('.tod'); w.dataset.tod = a.dataset.t; w.querySelectorAll('.todtabs a').forEach(x => x.classList.toggle('on', x === a)); return; }
    const p = e.target.closest && e.target.closest('#main .fdx .picks .t');
    if (p) { const i = +p.dataset.i, X = ['16.6%', '50%', '83.4%'], w = p.closest('.viz'), b = w.querySelector('.fbub');
      w.querySelectorAll('.picks .t').forEach(x => { x.classList.toggle('on', x === p); x.setAttribute('aria-pressed', x === p); });
      b.style.setProperty('--x', X[i]); b.querySelector('b').textContent = window.FDX_PICKS[i][0]; b.querySelector('span').textContent = window.FDX_PICKS[i][1]; }
  });
  // Taps on the choices work from a keyboard, too.
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const b = e.target.closest && e.target.closest('#main .fdx [role="button"]'); if (b && b === e.target && !b.hasAttribute('onkeydown')) { e.preventDefault(); b.click(); } });
  // "He's tried it": saved per baby, with Undo in the toast (an accidental tap shouldn't stick).
  window.__fdxTried = (k, on, quiet) => { const A = window.FDX_SUBS5._al, t = A.tried().filter(x => x !== k); if (on) t.push(k); A.save(t); A.open(k);
    document.querySelectorAll('.hub-toast').forEach(x => x.remove());
    const w = document.querySelector('#main [data-tracker]'); if (w) w.outerHTML = babyName(window.FDX_SUBS5.tracker());
    if (on && !quiet && typeof hubToast === 'function') hubToast(T(A.names[k] + (k === 'treenuts' ? ' are' : ' is') + ' on {p} menu'), `${t.length} of 9 tried.`, ['Undo', `__fdxTried('${k}',false)`]); };
  // Caregiver cheat sheet: remember the choices, and share the page as text in the order a caregiver uses it.
  document.addEventListener('change', e => { const s = e.target.closest && e.target.closest('#main [data-cg]'); if (!s) return;
    const w = s.closest('.fdx'), v = {}; w.querySelectorAll('[data-cg]').forEach(x => { v[x.dataset.cg] = +x.value; });
    try { localStorage.setItem(window.FDX_SUBS4._k.CGK, JSON.stringify(v)); } catch (err) {}
    const warm = w.querySelector('[data-warm]'); if (warm) warm.hidden = v.tp !== 0; });
  const shareCheat = b => { const w = b.closest('.fdx'), g = k => { const s = w.querySelector(`[data-cg="${k}"]`); return s.options[s.selectedIndex].text; };
    const nm = typeof name === 'function' ? name() : 'the baby', lines = [T(`How ${nm} likes to eat`), T(`Usually ${g('oz')} every ${g('ev')}. {S} {like|likes} it ${g('tp')}.`)];
    w.querySelectorAll('[data-share-rows] .ir2').forEach(r => { if (r.closest('[hidden]')) return; lines.push('• ' + [r.querySelector('b'), r.querySelector('div > span')].filter(Boolean).map(x => x.textContent.trim()).join(' ')); });
    const text = lines.join('\n');
    if (navigator.share) navigator.share({ title: 'Feeding instructions', text }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { const o = b.textContent; b.textContent = 'Copied. Paste it in a message.'; setTimeout(() => { b.textContent = o; }, 2000); }, () => {}); };
  addEventListener('resize', () => { if (document.querySelector('#main .fdx') && window.fdxFit) fdxFit(); });

  // The food guide and recipes keep their own search, filters and tabs; their openings become the same top card.
  // "Which formula?" and the older allergens page open the new pages.
  const babyName = s => T(s).replace(/Maya/g, typeof name === 'function' ? name() : 'your baby');
  const library = (r, h) => {
    const m = r.match(/^chg:Feeding:mock:(nb_mix|z_allergens|serve(?:-[a-z]+)?|recipes|recipe-[a-z]+)$/); if (!m) return '';
    const t = document.createElement('template'); t.innerHTML = h; const root = t.content.firstElementChild; if (!root) return '';
    const top = root.querySelector('.guide-detail-top'), q = s => root.querySelector(s), k = m[1];
    if (k === 'nb_mix' || k === 'z_allergens') {
      if (!top) return ''; const page = top.closest('.hub-page') || root; [...page.children].forEach(c => { if (c !== top && !c.contains(top)) c.remove(); });
      page.insertAdjacentHTML('beforeend', babyName(k === 'nb_mix' ? window.FDX_SUBS4.which() : window.FDX_SUBS5.tracker())); return t.innerHTML; }
    const H = (eb, h1, lead, pic) => `<section class="hero"><div class="herocopy"><div class="eyebrow">${eb.toUpperCase()}</div><h1>${h1}</h1><p>${lead}</p></div>${pic || ''}${window.FDX_SPARK}</section>`;
    root.classList.add('fdx-lib');
    if (/^serve/.test(k)) { const hd = q('header.fb-plain'); if (!hd) return '';
      const w = document.createElement('div'); w.className = 'fdx fw libtop'; w.innerHTML = H(hd.querySelector('.fb-eb') ? hd.querySelector('.fb-eb').innerHTML : 'How to serve', hd.querySelector('h1').innerHTML, hd.querySelector('h1 + p') ? hd.querySelector('h1 + p').innerHTML : '');
      hd.replaceWith(w);
      // The first bite, step by step, under the 6-month choices; and a way in for anyone who doesn't know where to start.
      const six = q('[data-tab="6"] .fb-ways'), fb = k !== 'serve' && window.FDX_SUBS5.firstBite ? window.FDX_SUBS5.firstBite(k.slice(6)) : '';
      if (six && fb) six.insertAdjacentHTML('afterend', babyName(fb));
      const srch = k === 'serve' && q('.fb-search'); if (srch) srch.insertAdjacentHTML('beforebegin', `<div class="fdx fw fbite"><section class="card fwc"><h2>Not sure where to start?</h2>${window.FDX_link(['Popular first foods', 'firsts'])}</section></div>`);
    } else { const f = q('.fv3'), kk = q('.x-k'), h1 = q('.fv3 h1'), ld = q('.fv3 .x-lead'), mt = q('.fv3 > .x-mt'), im = q('.fv3 > img.x-hero'); if (!f || !h1) return '';
      const w = document.createElement('div'); w.className = 'fdx fw libtop';
      w.innerHTML = H(kk ? kk.innerHTML : 'Recipes', h1.innerHTML, ld ? ld.innerHTML : '', (im ? `<div class="heroimg">${im.outerHTML}</div>` : '') + (mt ? `<div class="libmeta">${mt.innerHTML}</div>` : ''));
      [kk, h1, ld, mt, im].forEach(e => e && e.remove()); f.before(w); }
    return t.innerHTML; };

  // Hook: the Feeding page keeps the app's header and preview card; the stage body is the new page.
  const install = () => {
    const base = window.changesRoute; if (!base || base.__fdx) return;
    const wrapped = function (r, ...a) {
      let h = base.call(this, r, ...a);
      // Newborn subpages rebuilt in the card kit (Dec 18). Each replaces one template, only where that template is shown.
      if (/^chg:Feeding:mock:v3:/.test(String(r)) && !window.__fdxOld && typeof h === 'string') {
        const S1 = window.FDX_SUBS, S2 = window.FDX_SUBS2, S3 = window.FDX_SUBS3, S4 = window.FDX_SUBS4, S5 = window.FDX_SUBS5;
        const SUBS = [['walk_nurse', () => window.FDX_feedWalk && window.FDX_feedWalk()], ['dayn_', () => S1.dayn()],
          ['cluster"', () => S1.cluster()], ['wake"', () => S1.wake()],
          ['enough3_n', () => S1.enough()], ['vd3_n', () => S1.vitd()], ['vd3_p', () => S1.vitd()],
          ['spitup"', () => S2.spitup()], ['tq2"', () => S2.hurts()], ['gas_n', () => S2.gas()],
          ['hub3', () => S2.challenges() || S4.challengesB()], ['bhub5_pump', () => S2.bottles()],
          ['deck_pump"', () => window.FDX_pumpWalk(false)], ['deck_pumpe"', () => window.FDX_pumpWalk(true)],
          ['poop_n"', () => S3.poop()], ['tq5"', () => S3.allergy()], ['pa_', () => S3.pullaway()],
          ['tq3"', () => S3.bottlerefuse()], ['wt_', () => S3.weight()], ['topup"', () => S3.topup()],
          ['clog"', () => S3.clog()], ['tq6"', () => S3.toomuch()], ['tq7"', () => S3.toomuch()],
          // Dec 22: bottle and pumping versions, Milk feeds
          ['exday_', () => S4.exday()], ['dayp_', () => S4.exdayPump()], ['walk_bottle', () => S4.bottleWalk()], ['deck_bottle', () => S4.bottleWalk()],
          ['bhub5_formula', () => S4.bottlesF()], ['cluster_b', () => S4.clusterB()], ['enough3_', () => S4.enoughB()], ['gas_b', () => S4.gasB()],
          ['poop_f', () => S4.poopF()], ['vd3_f', () => S4.vitdF()], ['vdi3_', () => S4.vitdIron()], ['tq8"', () => S4.hurtsP()],
          ['store"', () => S4.store()], ['store_f"', () => S4.storeF()], ['deck_formula', () => S4.formula()], ['clean"', () => S4.clean()],
          ['nip"', () => S4.nipples()], ['fl_bottle"', () => S4.flbottle()], ['ready2"', () => S4.readyMilk()], ['size"', () => S4.size()],
          ['deck_latch"', () => S4.latch()], ['nholds"', () => S4.holds()], ['fl_nurse"', () => S4.flnurse()],
          ['amount_', () => S4.amount()], ['exmf_', () => S4.mfday()], ['nt"', () => S4.nights()], ['ntp"', () => S4.nightsP()], ['tq1_mf', () => S4.pullMf()],
          ['ryb"', () => S4.ryb()], ['fb"', () => S4.firstBottle()], ['pk"', () => S4.packM()], ['pkf"', () => S4.packF()], ['cg_', () => S4.cheat()],
          ['wean_nurse', () => S4.wean()], ['wean_pump', () => S4.weanP()],
          // Dec 22: Ready for solids, First foods, Learning to eat, Family meals
          ['rd_', () => S5.ready()], ['rfsmilk_', () => S5.milkSolids()], ['al_', () => S5.allergens()], ['waiton"', () => /v3:portion$/.test(String(r)) ? S5.portion() : /v3:firsts$/.test(String(r)) ? S5.firsts() : S5.wait()], ['gag"', () => S5.gag()],
          ['ways_', () => S5.ways()], ['rfs_cups"', () => S5.cups()], ['ff_face"', () => S5.face()], ['ff_amount', () => S5.amt()], ['ff_day"', () => S5.day()],
          ['ff_hub', () => S5.combine()], ['ffal_', () => S5.tracker()], ['mlal_', () => S5.tracker()], ['ff_milk', () => S5.lessMilk()], ['ff_lumps_', () => S5.textures()], ['ml_fingers_', () => S5.fingers()],
          ['ml_day', () => S5.mlday()], ['ml_amount', () => S5.mlamt()], ['ml_milk', () => S5.allMilk()], ['ml_ideas"', () => S5.ideas()], ['ml_one"', () => S5.one()]];
        for (const [tpl, fn] of SUBS) {
          const st = h.indexOf('<div class="fv3 fv3-' + tpl), en = h.lastIndexOf('</div>');
          if (st < 0 || en <= st || !window.FDX_SUBS) continue;
          const out = fn(); if (!out) break;
          requestAnimationFrame(() => { if (window.fdxFit) fdxFit(); });
          const nm = typeof name === 'function' ? name() : 'your baby';
          return h.slice(0, st) + T(out).replace(/Maya/g, nm) + h.slice(en);
        }
      }
      if (!window.__fdxOld && typeof h === 'string' && window.FDX_SUBS5) { const x = library(String(r), h); if (x) return x; }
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
