"""Ahead consistency check: does every page use the same building blocks, built the same way?

The design check asks "is this readable?". This one asks "does this match the rest of the app?".
It visits every guide page at five ages (the same crawl as design_check.py), finds the shared building
blocks on each page, and compares them with the spec (claude/component-spec.md in the project, mirrored
in SPEC below). The numbers in SPEC were measured from the approved Childcare and Outings pages.

Run from the repo root:  python3 tools/qa/consistency_check.py [out.json] [--quick]

Rules
  TOPCARD  the first card on a page doesn't match the top-card spec (size, padding, title, label, lead, drawing)
  TITLE    a section title isn't the section-title style
  CARD     a white card isn't the card style (corner, padding, edge, width)
  BODY     body text isn't the body font
  TAG      a label on a photo isn't the photo pin style (ring + one-line tag inside the photo)
  ARROW    a photo uses arrows (no guide does)
  UNEVEN   tiles in one grid or row have different heights
  ONEOFF   a building block that appears in only one guide
"""
import asyncio, datetime as dt, json, sys, os, collections
from playwright.async_api import async_playwright

QUICK = '--quick' in sys.argv
OUT = next((a for a in sys.argv[1:] if not a.startswith('--')), 'consistency-check.json')
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
APP = 'file://' + ROOT + '/index.html'
BIRTH = dt.datetime(2026, 1, 5, 9)
AGES = [10, 60, 122, 200, 300] if not QUICK else [122]
GUIDES = ['Health', 'Development', 'Sleep', 'Daily rhythm', 'Out and about', 'Childcare', 'Safety', 'Feeding']

# Measured Dec 20 from Childcare (d:sitter, d:pay) and Outings (d:hot). Tolerance is in px.
SPEC = {
    'topcard': {'width': 358, 'pad': 16, 'radius': 20,
                'title': {'family': 'Inter Display', 'size': 24, 'weight': 800, 'color': 'rgb(25, 28, 32)'},
                'label': {'family': 'Figtree', 'size': 12.5, 'weight': 700, 'transform': 'uppercase'},
                'lead': {'family': 'Figtree', 'size': 15, 'color': 'rgb(60, 69, 64)'},
                'art': 112},
    'title': {'family': 'Inter Display', 'size': 20, 'weight': 800, 'color': 'rgb(25, 28, 32)'},
    'card': {'width': 358, 'pad': 16, 'radius': 20, 'border': 0},
    'body': {'family': 'Figtree', 'sizes': [14, 15, 16]},
    'tag': {'family': 'Inter', 'size': 13, 'weight': 750, 'radius': 20, 'nowrap': True},
}

MEASURE = r"""(SPEC) => {
const main = document.querySelector('#main'); const out = [];
const vis = e => { const r = e.getBoundingClientRect(); const c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none' && c.opacity !== '0'; };
const fam = c => c.fontFamily.split(',')[0].replace(/["']/g, '').trim();
const name = e => e.tagName.toLowerCase() + (e.getAttribute('class') ? '.' + e.getAttribute('class').trim().split(/\s+/).slice(0, 2).join('.') : '');
const txt = e => (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 50);
const bg = e => getComputedStyle(e).backgroundColor;
const isWhite = c => /^rgba?\(255, 255, 255(, 1)?\)$/.test(c) || c === 'rgb(255, 253, 250)' || c === 'rgb(255, 255, 254)';
const tinted = c => c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent' && !isWhite(c);
const px = v => Math.round(parseFloat(v) * 10) / 10;
const near = (a, b) => { const x = (a.match(/\d+/g) || []).map(Number), y = (b.match(/\d+/g) || []).map(Number); return x.length >= 3 && y.length >= 3 && Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) + Math.abs(x[2] - y[2]) <= 16; };
const urgent = c => { const x = (c.match(/\d+/g) || []).map(Number); return x[0] > 120 && x[1] < 90 && x[2] < 80; };  // red titles on urgent cards are the urgent-card style
const blocks = [];  // signatures of building blocks on this page, for ONEOFF
// Top card: the first tinted, rounded, full-width block holding the page's h1.
const cardOf = h => { let c = h.parentElement; while (c && c !== main && !(tinted(bg(c)) && parseFloat(getComputedStyle(c).borderTopLeftRadius) >= 12)) c = c.parentElement; return c && c !== main ? c : null; };
const h1 = [...main.querySelectorAll('h1')].find(h => vis(h) && cardOf(h));
if (h1) {
  let card = cardOf(h1);
  if (card && card !== main) {
    const c = getComputedStyle(card), r = card.getBoundingClientRect(), t = getComputedStyle(h1), S = SPEC.topcard, bad = [];
    if (Math.abs(r.width - S.width) > 2) bad.push('width ' + Math.round(r.width));
    if (Math.abs(parseFloat(c.paddingLeft) - S.pad) > 1 || Math.abs(parseFloat(c.paddingTop) - S.pad) > 1) bad.push('padding ' + c.padding);
    if (Math.abs(parseFloat(c.borderTopLeftRadius) - S.radius) > 1) bad.push('corner ' + c.borderTopLeftRadius);
    if (fam(t) !== S.title.family) bad.push('title font ' + fam(t));
    if (px(t.fontSize) !== S.title.size) bad.push('title size ' + t.fontSize);
    if (+t.fontWeight < S.title.weight) bad.push('title weight ' + t.fontWeight);
    if (!near(t.color, S.title.color)) bad.push('title color ' + t.color);
    const kids = [...card.querySelectorAll('*')].filter(e => vis(e) && e.children.length === 0 && txt(e) && !e.closest('svg') && !e.closest('button'));
    const before = kids.filter(e => e.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING && !h1.contains(e));
    const after = kids.filter(e => h1.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING && !h1.contains(e));
    const lab = before[before.length - 1];
    if (lab) { const l = getComputedStyle(lab);
      if (px(l.fontSize) !== S.label.size || l.textTransform !== S.label.transform || +l.fontWeight < S.label.weight) bad.push(`label "${txt(lab)}" ${l.fontSize} ${l.textTransform}`); }
    const lead = after.find(e => /^(P|DIV|SPAN)$/.test(e.tagName) && txt(e).length > 20);
    if (lead) { const l = getComputedStyle(lead);
      if (px(l.fontSize) !== S.lead.size) bad.push('lead size ' + l.fontSize);
      if (fam(l) !== S.lead.family) bad.push('lead font ' + fam(l));
      if (!near(l.color, S.lead.color)) bad.push('lead color ' + l.color); }
    // the top card's picture is a 112px drawing (or a full-width photo), never a small icon in a box
    const art = [...card.querySelectorAll('svg, img')].filter(e => vis(e) && !e.closest('button, .eyebrow, .care-verdict, .hub-context')).map(e => e.getBoundingClientRect()).filter(b => b.width >= 16).sort((a, b) => b.width - a.width)[0];
    if (art && art.width < r.width * 0.8 && Math.abs(art.width - S.art) > 8) bad.push(art.width < 70 ? 'small icon instead of a drawing (' + Math.round(art.width) + 'px)' : 'drawing ' + Math.round(art.width) + 'px');
    if (bad.length) out.push({ rule: 'TOPCARD', el: name(card), text: txt(h1), detail: bad.join('; ') });
    blocks.push('topcard');
  }
}
// Section titles and the white cards that hold them.
for (const h of main.querySelectorAll('h2')) {
  if (!vis(h) || !txt(h)) continue;
  const t = getComputedStyle(h), S = SPEC.title, bad = [];
  if (fam(t) !== S.family) bad.push('font ' + fam(t));
  if (px(t.fontSize) !== S.size) bad.push('size ' + t.fontSize);
  if (+t.fontWeight < S.weight) bad.push('weight ' + t.fontWeight);
  if (!near(t.color, S.color) && !urgent(t.color)) bad.push('color ' + t.color);
  if (bad.length) out.push({ rule: 'TITLE', el: name(h), text: txt(h), detail: bad.join('; ') });
  let card = h; while (card && card !== main && !isWhite(bg(card))) card = card.parentElement;
  if (card && card !== main) {
    const c = getComputedStyle(card), r = card.getBoundingClientRect(), C = SPEC.card, cb = [];
    if (Math.abs(r.width - C.width) > 2 && r.width > 250) cb.push('width ' + Math.round(r.width));
    if (Math.abs(parseFloat(c.borderTopLeftRadius) - C.radius) > 1) cb.push('corner ' + c.borderTopLeftRadius);
    if (parseFloat(c.borderTopWidth) > C.border) cb.push('edge ' + c.borderTopWidth + ' ' + c.borderTopColor);
    if (Math.abs(parseFloat(c.paddingLeft) - C.pad) > 2 && parseFloat(c.paddingLeft) > 0) cb.push('padding ' + c.paddingLeft);
    if (cb.length) out.push({ rule: 'CARD', el: name(card), text: txt(h), detail: cb.join('; ') });
  }
}
// Body text.
for (const e of main.querySelectorAll('p, li, small')) {
  if (!vis(e) || txt(e).length < 30 || e.closest('svg, button, h1, h2, h3')) continue;
  const c = getComputedStyle(e), bad = [];
  if (fam(c) !== SPEC.body.family && fam(c) !== 'Inter') bad.push('font ' + fam(c));
  if (bad.length) out.push({ rule: 'BODY', el: name(e), text: txt(e), detail: bad.join('; ') });
}
// Labels on photos, and arrows.
for (const img of main.querySelectorAll('img')) {
  if (!vis(img)) continue; const box = img.parentElement; const ir = img.getBoundingClientRect(); if (ir.width < 150) continue;
  for (const e of box.querySelectorAll('span, b, em, small, button, div')) {
    if (e === img || !vis(e) || e.contains(img)) continue; const c = getComputedStyle(e);
    if (c.position !== 'absolute' || !txt(e) || txt(e).length > 48 || e.children.length > 2 || e.closest('.ah-pin, .sf-pin, .ssw-pin, .pin') !== e && e.closest('.ah-pin, .sf-pin, .ssw-pin, .pin') || e.matches('.nb, button.lab.hs')) continue;  // .nb = step numbers, .lab.hs = tappable photo buttons
    // a pin is a ring (<i>) plus a tag (<span>): check the tag, and that the ring is there
    const isPin = e.matches('.ah-pin, .sf-pin, .ssw-pin, .pin') && !!e.querySelector(':scope > i'); const tag = isPin ? e.querySelector(':scope > span') : e; if (!tag) continue;
    const S = SPEC.tag, bad = []; const tc = getComputedStyle(tag);
    if (fam(tc) !== S.family) bad.push('font ' + fam(tc));
    if (px(tc.fontSize) !== S.size) bad.push('size ' + tc.fontSize);
    if (+tc.fontWeight < 700) bad.push('weight ' + tc.fontWeight);
    if (Math.abs(parseFloat(tc.borderTopLeftRadius) - S.radius) > 2 && parseFloat(tc.borderTopLeftRadius) < 99) bad.push('corner ' + tc.borderTopLeftRadius);
    if (tag.getBoundingClientRect().height > 30) bad.push('wraps to ' + Math.round(tag.getBoundingClientRect().height) + 'px tall');
    const br = box.getBoundingClientRect(), tr = tag.getBoundingClientRect();
    if (tr.left < br.left - 1 || tr.right > br.right + 1 || tr.top < br.top - 1) bad.push('runs off the photo');
    if (isPin && !e.querySelector(':scope > i')) bad.push('no ring');
    if (bad.length) out.push({ rule: 'TAG', el: name(e), text: txt(e), detail: bad.join('; ') });
    blocks.push('photo-tag');
  }
  if ([...box.querySelectorAll('svg path[marker-end], svg .arrow, svg.ct-arrows, svg.arrows')].some(vis)) out.push({ rule: 'ARROW', el: name(box), text: img.getAttribute('src') || '', detail: 'arrows on a photo' });
}
// Tiles in one grid or flex row should be one height.
const grids = new Set();
for (const e of main.querySelectorAll('*')) { const c = getComputedStyle(e); if ((c.display === 'grid' || c.display === 'flex' && c.flexDirection === 'row') && e.children.length >= 2) grids.add(e); }
for (const g of grids) {
  const kids = [...g.children].filter(vis); if (kids.length < 2) continue;
  const cls = kids.map(k => k.className && k.className.baseVal === undefined ? k.className : ''); if (new Set(cls).size !== 1 || !cls[0]) continue;
  const rs = kids.map(k => k.getBoundingClientRect()); if (rs[0].width < 80 || rs[0].height < 60) continue;
  // tiles side by side (two or more in one row) must match; a vertical list of rows may differ
  const rows = {}; rs.forEach(r => { (rows[Math.round(r.top / 6)] = rows[Math.round(r.top / 6)] || []).push(r); });
  if (!Object.values(rows).some(rw => rw.length >= 2)) continue;
  const hs = rs.map(r => Math.round(r.height)); const spread = Math.max(...hs) - Math.min(...hs);
  if (spread > 4 && getComputedStyle(kids[0]).backgroundColor !== 'rgba(0, 0, 0, 0)') out.push({ rule: 'UNEVEN', el: name(g) + ' > ' + name(kids[0]), text: kids.slice(0, 3).map(txt).join(' / '), detail: 'heights ' + [...new Set(hs)].join(', ') });
}
// Building-block signatures for ONEOFF.
for (const e of main.querySelectorAll('section, figure, [class*=card], [class*=tile]')) { if (!vis(e)) continue; const c = getComputedStyle(e);
  const sig = [e.tagName, tinted(c.backgroundColor) ? 'tint' : isWhite(c.backgroundColor) ? 'white' : 'clear', Math.round(parseFloat(c.borderTopLeftRadius)), parseFloat(c.borderTopWidth) > 0 ? 'edge' : 'noedge'].join('/');
  blocks.push(sig + ' ' + (e.getAttribute('class') || '').split(/\s+/)[0]); }
out.push({ rule: '_BLOCKS', blocks });
return out; }"""

LINKS = r"""() => [...new Set([...document.querySelectorAll('main [onclick]')].map(e => (e.getAttribute('onclick') || '').match(/openPage\('([^']+)'\)/)).filter(Boolean).map(m => m[1]))]"""
PILLS = r"""() => [...document.querySelectorAll('main nav.tabs a, main nav.st-pills a, main nav.st-pills button')].map(a => a.getAttribute('onclick')).filter(Boolean)"""


async def main():
    findings, pages, blocks = [], set(), collections.defaultdict(set)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await (await b.new_context(viewport={'width': 390, 'height': 844})).new_page()
        await pg.clock.install(time=BIRTH + dt.timedelta(days=30))
        await pg.goto(APP); await pg.evaluate("localStorage.clear()"); await pg.reload()
        await pg.evaluate("useDemo();profile.name='Leo';profile.pronouns='he';profile.dob='2026-01-05';persist();render()")

        async def measure(label, route, days, guide):
            for f in await pg.evaluate(MEASURE, SPEC):
                if f['rule'] == '_BLOCKS':
                    for s in f['blocks']: blocks[s].add(guide)
                    continue
                f.update(page=label, route=route, age=days, guide=guide); findings.append(f)

        async def visit(route, days, label, guide):
            if (route, days) in pages: return
            pages.add((route, days))
            try:
                await pg.evaluate(f"navigate('categories');openPage({json.dumps(route)})") if not route.startswith('js:') else await pg.evaluate(route[3:])
                await pg.wait_for_timeout(350)
                await measure(label, route, days, guide)
            except Exception as e:
                findings.append({'rule': 'ERROR', 'page': label, 'route': route, 'guide': guide, 'text': str(e)[:120]})

        for days in AGES:
            await pg.clock.set_fixed_time(BIRTH + dt.timedelta(days=days)); await pg.reload(); await pg.wait_for_timeout(300)
            await visit('js:navigate("categories")', days, f'Guides page @{days}d', 'Guides page')
            for g in GUIDES:
                await visit(f'topic:{g}', days, f'{g} @{days}d', g)
                subs = await pg.evaluate(LINKS)
                for oc in await pg.evaluate(PILLS):
                    await pg.evaluate(oc); await pg.wait_for_timeout(300)
                    if (oc, days) not in pages:
                        pages.add((oc, days)); await measure(f'{g} stage @{days}d', oc, days, g)
                    subs += await pg.evaluate(LINKS)
                for r in dict.fromkeys(subs):
                    if r.startswith('topic:'): continue
                    if QUICK and len([k for k in pages if k[1] == days]) > 80: break
                    await visit(r, days, f'{g} › {r} @{days}d', g)
        await b.close()

    guides_all = set(GUIDES)
    oneoff = {s: sorted(gs) for s, gs in blocks.items() if len(gs) == 1 and not s.startswith('topcard')}
    json.dump({'findings': findings, 'pages': len(pages), 'oneoff': oneoff}, open(OUT, 'w'), indent=1)

    print(f'Pages checked: {len(pages)}\n')
    by_guide = collections.defaultdict(lambda: collections.Counter())
    for f in findings: by_guide[f.get('guide', '?')][f['rule']] += 1
    print('Findings by guide:')
    for g in ['Guides page'] + GUIDES:
        c = by_guide.get(g, {}); print(f'  {g:16} ' + (', '.join(f'{r} {n}' for r, n in sorted(c.items())) or 'clean'))
    by = collections.defaultdict(list)
    for f in findings: by[f['rule']].append(f)
    for rule in ['ERROR', 'TOPCARD', 'TITLE', 'CARD', 'BODY', 'TAG', 'ARROW', 'UNEVEN']:
        fs = by.get(rule, [])
        uniq = collections.Counter((f.get('guide'), f.get('el'), f.get('detail', '')[:70]) for f in fs)
        print(f'\n{rule}: {len(fs)} ({len(uniq)} distinct)')
        for (g, el, d), n in uniq.most_common(15): print(f'   {n:3}x  {g:14} {el}  {d}')
    print(f'\nBuilding blocks used by only one guide: {len(oneoff)} (listed in the json)')
    if not findings: print('\nAll consistency checks passed.')


if __name__ == '__main__':
    asyncio.run(main())
