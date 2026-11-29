/* Nov 28 (Yarden): a row labelled with a category ("Sleep", "Safety", "Health"...) shows that category's color,
   for its icon tile and its label, everywhere, even inside a page that tints its other rows. */
(function () {
  const CATS = /^(Sleep|Feeding|Safety|Health|Play|Development|Development & play|Everyday care|Childcare|Outings|Out and about|Daily rhythm|Memories)$/;
  function paint() {
    document.querySelectorAll('#main .hub-row-eyebrow').forEach(e => {
      if (!CATS.test(e.textContent.trim())) return;
      const row = e.closest('.hub-row'); if (!row) return;
      const dot = row.querySelector('.hub-dot'), svg = dot && dot.querySelector('svg[stroke]');
      if (svg) { const ink = svg.getAttribute('stroke'); e.style.setProperty('color', ink, 'important');
        [svg, ...svg.querySelectorAll('[stroke]')].forEach(x => x.style.setProperty('stroke', x.getAttribute('stroke'), 'important'));
        svg.querySelectorAll('[fill]:not([fill="none"])').forEach(x => x.style.setProperty('fill', x.getAttribute('fill'), 'important')); }
      if (dot && dot.style.background) dot.style.setProperty('background', dot.style.background, 'important');
    });
  }
  const prev = window.render;
  if (typeof prev === 'function') window.render = function () { const r = prev.apply(this, arguments); try { paint(); } catch (err) {} return r; };
})();
