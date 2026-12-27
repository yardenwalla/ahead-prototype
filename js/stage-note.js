/* Ahead · Dec 18 (Yarden): one small note for browsing a stage that isn't the baby's.
   Replaces the big "Previewing" cards (Sleep, Safety, Health) and Development's bar with one line under the stage pills,
   in every guide: "Looking ahead." or "Looking back.", then "This fits Leo" where the parent can set the stage, and "Back to now ›".
   Dec 21 (Yarden's mock "A calmer guide header"): "Looking ahead" / "Looking back" and "Back to [the baby's stage] ›" only. */
(function () {
  var CSS = '#main .stage-note{display:flex;align-items:center;flex-wrap:wrap;gap:2px 14px;margin:-6px 4px 10px;font:500 14px/1.35 Figtree,system-ui,sans-serif;color:#5d6660}'
    + '#main .stage-note span{flex:1 1 auto}'
    + '#main .stage-note button{background:none!important;border:0!important;box-shadow:none!important;padding:4px 0!important;margin:0!important;min-height:0!important;width:auto!important;font:700 14px/1.35 Figtree,system-ui,sans-serif!important;color:var(--sn-ink,#3c4540)!important;cursor:pointer;white-space:nowrap}'
    + '.stage-note-hidden{display:none!important}';
  var style = document.createElement('style'); style.textContent = CSS; (document.head || document.documentElement || {appendChild: function () {}}).appendChild(style);

  // Each guide's filled-pill color, measured Dec 21 from the guides as they were.
  var INK = { 'Sleep': '#3d5a86', 'Feeding': '#883b5e', 'Safety': '#795b2c', 'Everyday care': '#1a6d7e', 'Development & play': '#5b4888', 'Health': '#24684d', 'Childcare': '#6e5a1f', 'Outings and travel': '#9a5434' };
  // A pill's visible name, without the hidden screen-reader words ("3 naps", not "3 naps, where Ari is now").
  function labelOf(el) { var c = el.cloneNode(true); [].slice.call(c.querySelectorAll('.sr-only, .visually-hidden, [class*=sr-], [aria-hidden=true]')).forEach(function (x) { x.remove(); }); return c.textContent.split(',')[0].replace(/\s+/g, ' ').trim(); }
  // Rows wider than the screen scroll, with a soft fade at the edge, and keep the stage you're reading in view.
  function fit(n) { var over = n.scrollWidth > n.clientWidth + 2; n.classList.toggle('is-scroll', over); if (!over) return; var on = n.querySelector('.active, [aria-current]'); if (on && !n.getAttribute('data-fit')) { var right = on.offsetLeft + on.offsetWidth + 24 - n.clientWidth; n.scrollLeft = right > 0 ? right : 0; n.setAttribute('data-fit', '1'); n.addEventListener('scroll', function () { n.classList.toggle('is-left', n.scrollLeft > 4); }, { passive: true }); } n.classList.toggle('is-left', n.scrollLeft > 4); }
  function apply() {
    var main = document.getElementById('main'); if (!main) return;
    var hero = main.querySelector('section.hero'); if (!hero) return;
    var navs = [].slice.call(main.querySelectorAll('nav.tabs')).filter(function (n) {
      return n.compareDocumentPosition(hero) & Node.DOCUMENT_POSITION_FOLLOWING;
    });
    var nav = navs[navs.length - 1];
    // Dec 21: every guide's stage row takes its color from the guide's own filled pill (css/app-consistency.css).
    var h1 = main.querySelector('.monthly-page-header h1'), tab = INK[h1 ? h1.textContent.trim() : ''];
    if (tab) navs.forEach(function (n) { n.style.setProperty('--tab-ink', tab); });
    navs.forEach(fit);
    var banners = [].slice.call(main.querySelectorAll('section.hub-preview.st-banner, .dv-ahead'));
    var old = main.querySelector('.stage-note');
    if (!nav) { if (old) old.remove(); return; }
    var pills = [].slice.call(nav.querySelectorAll('a,button'));
    var active = nav.querySelector('.active'), now = nav.querySelector('.is-now');
    // Dec 26: on Solids, the road is the stage row. The note compares its stops and sits under the road.
    var road = main.querySelector('.fdx .road'), here = road && road.querySelector('.stop.here');
    if (here) { nav = road; pills = [].slice.call(road.querySelectorAll('.stop')); active = road.querySelector('.stop.on'); now = here; }
    var banner = banners[0];
    var browsing = active && ((now && now !== active) || (!now && banner));
    if (!browsing) { if (old) old.remove(); return; }
    var ahead = now ? pills.indexOf(active) > pills.indexOf(now) : /Coming up|ahead/i.test(banner ? banner.innerText : '');
    var make = banner && banner.querySelector('.st-btn-make');
    var back = banner && banner.querySelector('.st-btn-back');
    var key = (ahead ? 'a' : 'b') + '|' + active.textContent + '|' + (now ? now.textContent : '');
    banners.forEach(function (b) { b.classList.add('stage-note-hidden'); });
    if (old && old.getAttribute('data-k') === key && old.previousElementSibling === nav) return;
    if (old) old.remove();
    var note = document.createElement('div');
    note.className = 'stage-note'; note.setAttribute('data-k', key); note.setAttribute('role', 'status');
    var eb = hero.querySelector('.eyebrow'); var ink = navs[navs.length - 1].style.getPropertyValue('--tab-ink') || (eb ? getComputedStyle(eb).color : '');
    if (ink) note.style.setProperty('--sn-ink', ink);
    if (document.querySelector('#main .fdx .hero.road')) return; // Dec 27 (Yarden): not on Solids. The road already shows which stop you're on.
    var txt = document.createElement('span'); txt.textContent = ahead ? 'Looking ahead' : 'Looking back';
    // Dec 21: the parent can still set this stage: a quiet link on its own line under "Looking ahead", so the row reads like the mock.
    if (make) { var fitb = document.createElement('button'); fitb.type = 'button'; fitb.className = 'sn-fit'; fitb.textContent = make.textContent.trim();
      fitb.onclick = function () { make.click(); }; }
    note.appendChild(txt);
    var b = document.createElement('button'); b.type = 'button';
    var nowName = now ? now.getAttribute('data-l') || labelOf(now) : '';
    if (!nowName && back && /next checkup/i.test(back.textContent)) nowName = 'your next checkup';
    b.textContent = 'Back to ' + (nowName || 'now') + ' ›';
    b.onclick = function () { if (now) now.click(); else if (back) back.click(); };
    note.appendChild(b);
    if (typeof fitb !== 'undefined' && make) note.appendChild(fitb);
    nav.insertAdjacentElement('afterend', note);
  }
  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(apply, 0); }
  function start() {
    var main = document.getElementById('main'); if (!main) return setTimeout(start, 100);
    new MutationObserver(soon).observe(main, { childList: true, subtree: true }); apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
