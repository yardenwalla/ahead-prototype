/* Nov 28 (Yarden, trial on two pages): a header with the title on the left and a photo on the right,
   soft wave shapes and accent marks — to judge whether it's worth using across every guide. */
(function () {
  const PH = {
    'development-domain:4:Movement': 'assets/dev/ms/hero-4-movement-cut.png?v=1',
    'chg:Feeding:mock:x_gas': 'assets/feeding/gas-head-cut-v.png?v=1'
  };
  const marks = '<svg class="ph-marks" viewBox="0 0 26 24" aria-hidden="true"><path d="M14 19.5 L5 18.5"/><path d="M15.5 13.5 L9 6.5"/><path d="M21 11.5 L20.5 3"/></svg>';
  function apply(html, key) {
    const src = PH[key]; if (!src || typeof html !== 'string') return html;
    const box = document.createElement('div'); box.innerHTML = html;
    const head = box.querySelector('.dev-area-head'); if (!head) return html;
    head.classList.add('ph-head'); const art = head.querySelector('.dev-area-head-art'); if (art) art.remove();
    head.insertAdjacentHTML('beforeend', `<span class="ph-blob" aria-hidden="true"></span><span class="ph-wave" aria-hidden="true"></span><img class="ph-cut" src="${src}" alt="">${marks}`);
    return box.innerHTML;
  }
  const dp = window.developmentDomainPage;
  if (typeof dp === 'function') window.developmentDomainPage = developmentDomainPage = (ref, d) => apply(dp(ref, d), `development-domain:${ref}:${d}`);
  const cr = window.changesRoute;
  if (typeof cr === 'function') window.changesRoute = function (p) { return apply(cr.apply(this, arguments), p); };
})();
