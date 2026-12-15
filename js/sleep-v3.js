/* Sleep stage pages, Dec 12: the five new main pages (Newborn, Longer nights, Sleep matures, Three naps, Two naps).
   Templates come from tools/sleep-v3/gen.py (js/sleep-v3-tpl.js, css/sleep-v3.css). hub.js's sleepSummary puts the
   page for the stage being read under the app's own header and stage timeline. Each page's switches and pickers run
   from SV3_INIT once it's on screen. Every tappable row opens a chg: route (data-go), and a link whose words change
   with a switch is matched by its words (data-link). Link audit: claude/sleep-merge-links-dec12.md. */
(function () {
  const PAGES = ['nb', 'ln', 'sm', 'tn', 'tw'];
  const unesc = s => String(s).replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, '’').replace(/&amp;/g, '&');
  const F = s => (window.__hub && window.__hub.F ? window.__hub.F(s) : s);
  window.SZ = {};
  const open = r => openPage(r.startsWith('stage:') ? 'chg:Sleep:s:' + r.slice(6) : 'chg:' + r);
  window.SV3 = {
    unesc,
    page(view, cur, afterTop) {
      const p = PAGES[view] || PAGES[0], tpl = (window.SV3_TPL || {})[p] || '';
      // Switches, pickers and the header animation start once the page is in the document.
      setTimeout(() => { if (document.querySelector('#main .sv3-' + p)) { try { window.SZ[p] = window.SV3_INIT[p](); } catch (e) { console.error('sleep-v3', p, e); } } }, 0);
      let html = tpl.replace(/>([^<]+)</g, (m, s) => '>' + F(unesc(s)) + '<');
      // A due safety step (from hub.js) goes right under the top card.
      if (afterTop) { const end = firstEnd(html); html = end > 0 ? html.slice(0, end) + afterTop + html.slice(end) : afterTop + html; }
      return `<div class="sv3 sv3-${p}">${html}</div>`;
    },
    // A new-style subpage (Dec 12 on), under the app's own detail header, like Feeding's subpages.
    sub(p) {
      const tpl = (window.SV3_TPL || {})[p]; if (!tpl) return null;
      setTimeout(() => { if (document.querySelector('#main .sv3-' + p) && window.SV3_INIT[p]) { try { window.SZ[p] = window.SV3_INIT[p](); } catch (e) { console.error('sleep-v3', p, e); } } }, 0);
      const y = young();
      // Section targets other guides link to (Safety → rolling, crib height): only the version this baby sees gets the id.
      const html = tpl.replace(/>([^<]+)</g, (m, s) => '>' + F(unesc(s)) + '<')
        .replace(/data-anchor-([yo])=\\?"([^"\\]+)\\?"/g, (m, k, id) => ((k === 'y') === y ? `id="${id}"` : ''));
      return `<div class="quiet-category hub-page hub-detail sv3-page" data-overview="Sleep" style="${typeof yearTheme === 'function' ? yearTheme('Sleep') : ''}">${typeof detailPageTop === 'function' ? detailPageTop('Sleep') : ''}<div class="sv3 sv3-${p}${nurses() ? ' is-nurse' : ''}${y ? ' is-young' : ''} st-${stageIdx()}">${html}</div></div>`;
    }
  };
  // Families who nurse (breast milk at the breast, or both) see the parts marked data-only="nurse".
  function nurses() { try { return /breast|nurs|both/i.test((JSON.parse(localStorage.getItem('ahead-v2-profile') || '{}').feed) || ''); } catch (e) { return false; } }
  // Newborn and Longer nights: swaddling still applies. From Sleep matures on, the moving version shows.
  function stageIdx() { try { return window.chgComputedIndex ? window.chgComputedIndex('Sleep') : 0; } catch (e) { return 0; } }
  function young() { try { return (window.chgComputedIndex ? window.chgComputedIndex('Sleep') : 0) <= 1; } catch (e) { return true; } }
  // Older Sleep routes that now have a new-style page.
  const SUBS = { 'd:steps0': 'signs', 'd:yoursleep': 'yoursleep', 'safe': 'safe', 'd:transfer': 'transfer', 'd:rough': 'rough' };
  // Pages built for only some stages so far: older stages keep the older page.
  const ONLY_YOUNG = { rough: true };
  const base = window.changesRoute;
  if (typeof base === 'function') window.changesRoute = function (r, ...a) {
    const m = String(r).match(/^chg:Sleep:(.+)$/), sub = m && SUBS[m[1]];
    if (sub && !(ONLY_YOUNG[sub] && !young())) { const h = window.SV3.sub(sub); if (h) return h; }
    return base.call(this, r, ...a);
  };
  // Where the first top-level element of the template ends (a small tag walk, so it works without a DOM).
  const VOID = /^(img|br|hr|input|meta|link|source|wbr|col|area)$/i;
  const firstEnd = html => { let d = 0; const re = /<(\/?)([a-zA-Z][\w-]*)[^>]*?(\/?)>/g; let m;
    while ((m = re.exec(html))) { if (m[1]) d--; else if (!m[3] && !VOID.test(m[2])) d++; if (d === 0) return re.lastIndex; } return -1; };
  const routeFor = el => {
    if (el.dataset.go) return el.dataset.go;
    const p = (el.closest('.sv3').className.match(/sv3-(\w+)/) || [])[1], t = el.textContent.replace(/\s+/g, ' ').trim();
    const hit = ((window.SV3_LINKS || {})[p] || []).find(([w]) => unesc(F(w)).trim() === t);
    return hit ? hit[1] : null;
  };
  const go = el => { const r = routeFor(el); if (r) open(r); };
  document.addEventListener('click', e => { const el = e.target.closest('#main .sv3 [data-go], #main .sv3 [data-link]'); if (el) go(el); });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const el = e.target.closest && e.target.closest('#main .sv3 [data-go], #main .sv3 [data-link]'); if (el) { e.preventDefault(); go(el); } });
  // Rows are reachable by keyboard and read as buttons.
  new MutationObserver(() => document.querySelectorAll('#main .sv3 [data-go]:not([role]), #main .sv3 [data-link]:not([role])').forEach(el => { el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); }))
    .observe(document.documentElement, { childList: true, subtree: true });
})();
