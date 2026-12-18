/* Ahead · one-line fitting for Health, Everyday care, Childcare and Outings (Dec 17 consistency pass).
   The same rule Development (dvxFit) and Sleep (slxFit) already use, from Yarden's Dec 14 note: titles,
   captions and tips never wrap. A line a little too long gets slightly smaller type, the same size for every
   line of its kind in the same group, down to a floor. If it still doesn't fit, it wraps at full size.
   Copy stays as written. */
(function () {
  const ROOTS = '#main .hc, #main .ecx, #main .ccx, #main .oax';
  const FIT = [['.hero h1', null, 18], ['.card > h2', null, 16], ['.feature h2', null, 14.5], ['.next strong', null, 14],
    ['.rows .r b', '.rows', 12], ['.rows .r small', '.rows', 12], ['.tiles .t b', '.tiles', 12], ['.tiles .t small', '.tiles', 12],
    ['.symptoms strong', '.symptoms', 12], ['.symptoms small', '.symptoms', 12], ['.stat span', '.stats', 12],
    ['.bubble', '.prompts', 12], ['.link span', null, 12], ['.next p', null, 12], ['h3.sub', null, 13]];
  function fitRoot(root) {
    FIT.forEach(([sel, grp, min]) => {
      const groups = new Map();
      root.querySelectorAll(sel).forEach(el => {
        if (!el.offsetParent) return;
        el.style.fontSize = ''; el.style.whiteSpace = ''; el.style.maxWidth = '';
        const box = el.matches('.bubble') ? (el.closest('.prompt') || el) : el;
        // Measure the room the line has before it's kept on one line, and hold it to that width while fitting,
        // so a one-line caption can't widen a grid column or a photo tile.
        const avail = Math.floor(box.getBoundingClientRect().width);
        box.style.maxWidth = avail + 'px'; el.style.whiteSpace = 'nowrap';
        const over = () => box.scrollWidth > avail + 1;
        let size = parseFloat(getComputedStyle(el).fontSize);
        while (over() && size > min) { size -= 0.5; el.style.fontSize = size + 'px'; }
        const fits = !over();
        box.style.maxWidth = '';
        if (!fits) { el.style.whiteSpace = ''; el.style.fontSize = ''; }
        const key = grp ? el.closest(grp) : el;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push([el, fits ? size : null]);
      });
      groups.forEach(list => {
        const s = list.map(x => x[1]).filter(x => x != null); if (!s.length) return;
        const m = Math.min(...s);
        list.forEach(([el, sz]) => { if (sz != null) el.style.fontSize = m + 'px'; });
      });
    });
  }
  window.cohesiveFit = function () { document.querySelectorAll(ROOTS).forEach(fitRoot); };
  let queued = false;
  const soon = () => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false; cohesiveFit();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(cohesiveFit);
    });
  };
  const start = () => {
    const main = document.getElementById('main'); if (!main) return;
    // Only page changes (new cards) trigger a fit; the fit itself only changes styles, so it never loops.
    new MutationObserver(muts => { if (muts.some(m => m.type === 'childList')) soon(); }).observe(main, { childList: true, subtree: true });
    soon();
  };
  addEventListener('resize', soon);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
