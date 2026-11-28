/* Nov 28 (Yarden, trial on two pages): a header with the title on the left and a photo on the right,
   soft wave shapes and accent marks — to judge whether it's worth using across every guide. */
(function () {
  const PH = {
    'development-domain:4:Movement': 'assets/dev/ms/hero-4-movement-cut.png?v=1',
    'chg:Feeding:mock:x_gas': 'assets/feeding/gas-head-cut-v.png?v=1'
  };
  // Nov 28 trial: shorter header copy so the title stays within two lines beside the photo.
  const COPY = { 'development-domain:4:Movement': ['Floor time is the best play', 'A blanket gives {o} room to push, kick and reach.'],
    'chg:Feeding:mock:x_gas': ['Gas can make feeds fussy', 'A little is common. A lot, past 4 months, is worth a mention at a checkup.'] };
  const marks = '<svg class="ph-marks" viewBox="0 0 26 24" aria-hidden="true"><path d="M14 19.5 L5 18.5"/><path d="M15.5 13.5 L9 6.5"/><path d="M21 11.5 L20.5 3"/></svg>';
  function apply(html, key) {
    const src = PH[key]; if (!src || typeof html !== 'string') return html;
    const box = document.createElement('div'); box.innerHTML = html;
    const head = box.querySelector('.dev-area-head'); if (!head) return html;
    head.classList.add('ph-head'); const cp = COPY[key], Fx = t => (window.hubBabyify || (x => x))(window.__hub.F(t)); if (cp) { const h1 = head.querySelector('h1'), ld = head.querySelector('.hub-lead'); if (h1) h1.innerHTML = Fx(cp[0]); if (ld) ld.innerHTML = Fx(cp[1]); } const art = head.querySelector('.dev-area-head-art'); if (art) art.remove();
    head.insertAdjacentHTML('beforeend', `<span class="ph-blob" aria-hidden="true"></span><span class="ph-wave" aria-hidden="true"></span><img class="ph-cut" src="${src}" alt="">${marks}`);
    return box.innerHTML;
  }
  const dp = window.developmentDomainPage;
  if (typeof dp === 'function') window.developmentDomainPage = developmentDomainPage = (ref, d) => apply(dp(ref, d), `development-domain:${ref}:${d}`);
  const cr = window.changesRoute;
  if (typeof cr === 'function') window.changesRoute = function (p) { return apply(cr.apply(this, arguments), p); };
})();
