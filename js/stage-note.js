/* Ahead · Dec 18 (Yarden): one small note for browsing a stage that isn't the baby's.
   Replaces the big "Previewing" cards (Sleep, Safety, Health) and Development's bar with one line under the stage pills,
   in every guide: "Looking ahead." or "Looking back.", then "This fits Leo" where the parent can set the stage, and "Back to now ›". */
(function () {
  var CSS = '#main .stage-note{display:flex;align-items:center;flex-wrap:wrap;gap:2px 14px;margin:-6px 4px 10px;font:500 13px/1.35 Inter,system-ui,sans-serif;color:#5d6660}'
    + '#main .stage-note span{flex:1 1 auto}'
    + '#main .stage-note button{background:none!important;border:0!important;box-shadow:none!important;padding:4px 0!important;margin:0!important;min-height:0!important;width:auto!important;font:700 13px/1.35 Inter,system-ui,sans-serif!important;color:var(--sn-ink,#3c4540)!important;cursor:pointer;white-space:nowrap}'
    + '.stage-note-hidden{display:none!important}';
  var style = document.createElement('style'); style.textContent = CSS; (document.head || document.documentElement || {appendChild: function () {}}).appendChild(style);

  function apply() {
    var main = document.getElementById('main'); if (!main) return;
    var hero = main.querySelector('section.hero'); if (!hero) return;
    var navs = [].slice.call(main.querySelectorAll('nav.tabs')).filter(function (n) {
      return n.compareDocumentPosition(hero) & Node.DOCUMENT_POSITION_FOLLOWING;
    });
    var nav = navs[navs.length - 1];
    var banners = [].slice.call(main.querySelectorAll('section.hub-preview.st-banner, .dv-ahead'));
    var old = main.querySelector('.stage-note');
    if (!nav) { if (old) old.remove(); return; }
    var pills = [].slice.call(nav.querySelectorAll('a,button'));
    var active = nav.querySelector('.active'), now = nav.querySelector('.is-now');
    var banner = banners[0];
    var browsing = active && ((now && now !== active) || (!now && banner));
    if (!browsing) { if (old) old.remove(); return; }
    var ahead = now ? pills.indexOf(active) > pills.indexOf(now) : /Coming up|ahead/i.test(banner ? banner.innerText : '');
    var make = banner && banner.querySelector('.st-btn-make');
    var back = banner && banner.querySelector('.st-btn-back');
    var key = (ahead ? 'a' : 'b') + (make ? 'm' : '') + '|' + active.textContent;
    banners.forEach(function (b) { b.classList.add('stage-note-hidden'); });
    if (old && old.getAttribute('data-k') === key && old.previousElementSibling === nav) return;
    if (old) old.remove();
    var note = document.createElement('div');
    note.className = 'stage-note'; note.setAttribute('data-k', key); note.setAttribute('role', 'status');
    var eb = hero.querySelector('.eyebrow'); var ink = eb ? getComputedStyle(eb).color : '';
    if (ink) note.style.setProperty('--sn-ink', ink);
    var txt = document.createElement('span'); txt.textContent = ahead ? 'Looking ahead.' : 'Looking back.'; note.appendChild(txt);
    if (make) {
      var m = document.createElement('button'); m.type = 'button'; m.textContent = make.textContent.trim();
      m.onclick = function () { make.click(); }; note.appendChild(m);
    }
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Back to now ›';
    b.onclick = function () { if (now) now.click(); else if (back) back.click(); };
    note.appendChild(b);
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
