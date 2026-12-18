/* Ahead · corner drawings sit beside the text they illustrate (Dec 17 design pass).
   In a white card the corner drawing floats beside the paragraph under the heading. When that paragraph is
   shorter than the drawing (one line, or two short ones), the drawing hangs below the text and pushes the
   rest of the card down, leaving a hole on the left. If the heading's last line leaves room on the right,
   the drawing moves up beside it, so the card is only as tall as its words. Sizes and copy never change.
   Runs on Health, Development, Sleep, Everyday care, Outings and Childcare. */
(function () {
  const ROOTS = '#main .hc, #main .dvx, #main .slx, #main .ecx, #main .oax, #main .ccx';
  function lastLine(el) {
    const r = document.createRange(); r.selectNodeContents(el);
    const rects = [...r.getClientRects()].filter(x => x.width > 0);
    return rects.length ? rects[rects.length - 1] : null;
  }
  function place(corner) {
    corner.style.marginTop = '';
    const h = corner.previousElementSibling, p = corner.nextElementSibling;
    if (!h || !p || !/^H[23]$/.test(h.tagName) || p.tagName !== 'P') return;
    const cr = corner.getBoundingClientRect(), pr = p.getBoundingClientRect();
    const overhang = cr.bottom - pr.bottom;
    if (overhang <= 6) return;                          // the paragraph is already as tall as the drawing
    const line = lastLine(h); if (!line) return;
    const room = (cr.left - 10) - line.right;           // 10px = the drawing's left margin
    if (room < 8) return;                               // a long heading: leave the drawing where it is
    // Line the drawing up with the heading's last line, so it never crowds the tiles or bubbles under it
    const lift = cr.top - line.top;
    if (lift > 0) corner.style.marginTop = (-lift) + 'px';
    // Keep at least 16px between a moved drawing and whatever comes under the paragraph (tiles, icons)
    const next = p.nextElementSibling;
    if (next) {
      next.style.marginTop = '';
      const gap = next.getBoundingClientRect().top - corner.getBoundingClientRect().bottom;
      if (gap < 16) next.style.marginTop = (parseFloat(getComputedStyle(next).marginTop) + 16 - gap) + 'px';
    }
  }
  // A long heading leaves no room, but question bubbles are narrow: if the bubbles under the paragraph
  // stop short of the drawing, the drawing may sit beside the first of them instead of above them.
  function besideBubbles(corner) {
    corner.style.marginBottom = '';
    if (corner.style.marginTop) return;
    const p = corner.nextElementSibling, next = p && p.nextElementSibling;
    if (!next || !next.classList.contains('prompts')) return;
    const cr = corner.getBoundingClientRect(), pr = p.getBoundingClientRect();
    const overhang = cr.bottom - pr.bottom; if (overhang <= 6) return;
    const clear = [...next.querySelectorAll('.bubble, .who, .chev')].every(b => {
      const r = b.getBoundingClientRect();
      return r.top > pr.bottom + overhang + 14 || r.right < cr.left - 8;
    });
    if (clear) corner.style.marginBottom = (-overhang) + 'px';
  }
  window.cohesiveCorners = function () {
    document.querySelectorAll(ROOTS).forEach(root => root.querySelectorAll('section.card > .corner').forEach(c => { if (c.offsetParent) { place(c); besideBubbles(c); } }));
  };
  let queued = false;
  const soon = () => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false; cohesiveCorners();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(cohesiveCorners);
    });
  };
  const start = () => {
    const main = document.getElementById('main'); if (!main) return;
    // Page changes add cards; moving a drawing only changes a style, so this never loops.
    new MutationObserver(m => { if (m.some(x => x.type === 'childList')) soon(); }).observe(main, { childList: true, subtree: true });
    soon();
  };
  addEventListener('resize', soon);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
