"""Ahead design check (Dec 18, Yarden: "design best practices everywhere").

Opens every guide page (each stage, plus every page one tap away), measures what a parent sees at 390px,
and flags anything that breaks the mobile design standard in the design skill's brand-system.md:

  SMALL     text under 13px (all-caps labels may be 12px); nothing under 12px ever
  OFFSCALE  a text size that isn't on the type scale
  LONE      a title, lead or caption (3+ words) whose last line is one word
  TAP       a button or link shorter than 40px (finger-size targets are 44px)
  CONTRAST  text too light for its background (WCAG AA: 4.5:1, or 3:1 for large text)
  ICON      a row or card icon not centered on its text (more than 3px off)
  OVERFLOW  anything wider than the screen
  LAYOUT    information not in its best form (a few short bullets that should be an icon grid)
  NOISE     a loud page: two tinted cards back to back, three big full-width photos on one screen (a grid of photo choices is fine), or several bold bits in one short paragraph

Run from the repo root:  python3 tools/qa/design_check.py [out.json] [--quick]
Prints a summary per rule with examples, and writes every finding to out.json.
"""
import asyncio, datetime as dt, json, sys, os, collections
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
APP = 'file://' + ROOT + '/index.html'
BIRTH = dt.datetime(2026, 1, 5, 9)
SCALE = [12, 12.5, 13, 13.5, 14, 15, 16, 17, 18, 20, 22, 24, 28, 32]
QUICK = '--quick' in sys.argv
OUT = next((a for a in sys.argv[1:] if not a.startswith('--')), 'design-check.json')

# (label, baby age in days, route) for each stage page; stages are opened by tapping their pill.
GUIDES = ['Health', 'Development', 'Sleep', 'Daily rhythm', 'Out and about', 'Childcare', 'Safety', 'Feeding']
AGES = [10, 60, 122, 200, 300] if not QUICK else [122]

MEASURE = r"""() => {
const out = [], main = document.querySelector('main'); if (!main) return out;
const vis = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
  return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.05; };
const nav = document.querySelector('nav.bottom-nav, .bottom-nav, nav.tabbar');
const name = e => { let s = e.tagName.toLowerCase(); if (e.className && typeof e.className === 'string') s += '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.');
  const p = e.parentElement; let ps = p ? p.tagName.toLowerCase() + (p.className && typeof p.className === 'string' ? '.' + p.className.trim().split(/\s+/)[0] : '') : '';
  return ps + ' > ' + s; };
const rgb = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(',').map(x => parseFloat(x)); return v.length === 3 ? v.concat(1) : v; };
const lum = ([r, g, b]) => { const f = x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const lumText = e => { const c = rgb(getComputedStyle(e).color); return c ? lum(c) : 0; };
const bgOf = e => { for (let n = e; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.backgroundImage && cs.backgroundImage !== 'none') { const g = cs.backgroundImage.match(/rgba?\([^)]+\)/); if (/gradient/.test(cs.backgroundImage)) { const stops = (cs.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(rgb).filter(x => x && x[3] > 0.6); if (stops.length) return stops.sort((a, b) => lum(a) - lum(b))[lumText(e) > 0.4 ? 0 : stops.length - 1]; } return null; }
  const c = rgb(cs.backgroundColor); if (c && c[3] > 0.6) return c; } return [245, 241, 234, 1]; };
const textOf = e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
// 1. text
for (const e of main.querySelectorAll('*')) {
  if (!vis(e) || e.closest('svg') || (nav && nav.contains(e))) continue;
  const t = textOf(e); if (!t || !/[A-Za-z0-9]/.test(t)) continue;
  if (e.closest('.ec-sr,.sl-sr,.dv-sr,.cc-sr,.sr-only,[aria-hidden="true"]')) continue;
  const cs = getComputedStyle(e), fs = parseFloat(cs.fontSize), up = cs.textTransform === 'uppercase' || (t === t.toUpperCase() && /[A-Z]{3}/.test(t));
  const rec = { el: name(e), text: t.slice(0, 60), fs, fw: cs.fontWeight };
  if (fs > 0 && (fs < 12 || (fs < 13 && !up))) out.push(Object.assign({ rule: 'SMALL' }, rec));
  const fc = rgb(cs.color), bg = bgOf(e);
  if (fc && bg) { const a = fc[3]; const mix = [0, 1, 2].map(i => fc[i] * a + bg[i] * (1 - a));
    const L1 = lum(mix), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const large = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) out.push(Object.assign({ rule: 'CONTRAST', ratio: Math.round(ratio * 100) / 100 }, rec)); }
}
// 2. one word alone on the last line (titles, leads, captions, row titles)
for (const e of main.querySelectorAll('h1,h2,h3,section.hero p,figcaption b,.r .t b,.link span,.room b,.next strong')) {
  if (!vis(e)) continue; const words = []; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n;
  while (n = w.nextNode()) { const re = /\S+/g; let m; while (m = re.exec(n.textContent)) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
    const b = r.getBoundingClientRect(); if (b.width) words.push({ w: m[0], top: Math.round(b.top) }); } }
  const tops = [...new Set(words.map(x => x.top))]; const last = words.filter(x => x.top === tops[tops.length - 1]);
  if (tops.length > 1 && last.length < 2 && words.length >= 3) out.push({ rule: 'LONE', el: name(e), text: e.innerText.trim().slice(0, 70), lines: tops.length });
}
// 3. finger-size targets
for (const e of main.querySelectorAll('button,a,[role=button],[onclick]')) {
  if (!vis(e) || (nav && nav.contains(e))) continue;
  if (e.closest('p') && e.tagName === 'A') continue;                      // links inside a sentence
  if (/inline/.test(getComputedStyle(e).display) && e.parentElement && /inline/.test(getComputedStyle(e.parentElement).display)) continue; // a link inside a line of text
  if (getComputedStyle(e).display === 'inline') continue;
  if (/(^|\s)(sf-)?pin(\s|-|$)/.test(e.className)) continue;             // photo pins: the tap area is widened with ::after
  const r = e.getBoundingClientRect(); if (r.height < 40 && r.width < 300) out.push({ rule: 'TAP', el: name(e), text: (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 40), h: Math.round(r.height), w: Math.round(r.width) });
}
// 4. icons centered on their text
const C = r => (r.top + r.bottom) / 2;
for (const row of main.querySelectorAll('.r, .link.step, .card.feature, .sd-row')) { if (!vis(row)) continue;
  const ic = row.querySelector(':scope > .ic, :scope > .linkart, :scope > .spot, :scope > .sd-ic'); const tx = row.querySelector(':scope > .t, :scope > span:not(.linkart), :scope > .copy, :scope > .sd-t');
  if (!ic || !tx) continue; const a = ic.getBoundingClientRect(), b = tx.getBoundingClientRect(); if (!a.height || !b.height) continue;
  const d = Math.round(C(a) - C(b)); if (Math.abs(d) > 3) out.push({ rule: 'ICON', el: name(row), text: tx.innerText.trim().split('\n')[0].slice(0, 50), off: d }); }
// 5. sideways overflow
if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push({ rule: 'OVERFLOW', el: 'page', text: 'page is ' + document.documentElement.scrollWidth + 'px wide' });
// 6. calm, not loud: tinted cards stacked back to back, too many big photos on one screen, too much bold in one sentence
{ const cards = [...main.querySelectorAll('section')].filter(e => vis(e) && e.getBoundingClientRect().width > 300);
  const tinted = e => { const c = rgb(getComputedStyle(e).backgroundColor); return c && c[3] > 0.6 && !(c[0] > 248 && c[1] > 245 && c[2] > 238); };
  for (let i = 1; i < cards.length; i++) { const a = cards[i - 1], b = cards[i];
    if (a.contains(b) || b.contains(a)) continue;
    if (tinted(a) && tinted(b) && !a.classList.contains('hero') && Math.abs(b.getBoundingClientRect().top - a.getBoundingClientRect().bottom) < 40)
      out.push({ rule: 'NOISE', el: name(b), text: 'two tinted cards in a row: ' + (a.querySelector('h1,h2,h3,b') || a).innerText.trim().split('\n')[0].slice(0, 30) + ' / ' + (b.querySelector('h1,h2,h3,b') || b).innerText.trim().split('\n')[0].slice(0, 30) }); }
  const pics = [...main.querySelectorAll('img')].filter(e => vis(e) && e.getBoundingClientRect().height > 150 && e.getBoundingClientRect().width > innerWidth * 0.6 && e.getBoundingClientRect().left >= 0 && e.getBoundingClientRect().right <= innerWidth + 1).map(e => e.getBoundingClientRect().top + scrollY).sort((x, y) => x - y);
  for (let i = 2; i < pics.length; i++) if (pics[i] - pics[i - 2] < 700) { out.push({ rule: 'NOISE', el: 'page', text: '3 big photos within one screen' }); break; }
  for (const p of main.querySelectorAll('p')) { if (!vis(p)) continue; const n = p.querySelectorAll('b,strong').length; if (n > 1 && p.innerText.length < 220) out.push({ rule: 'NOISE', el: name(p), text: n + ' bold bits in one short paragraph: ' + p.innerText.trim().slice(0, 40) }); }
}
// 7. best form for the information: a bulleted list of a few short items wastes space (use an icon grid)
for (const ul of main.querySelectorAll('ul,ol')) { if (!vis(ul) || ul.closest('nav')) continue;
  const li = [...ul.children].filter(e => e.tagName === 'LI' && vis(e)); if (li.length < 2 || li.length > 6) continue;
  const short = li.every(e => e.innerText.trim().split(/\s+/).length <= 6 && !e.querySelector('img,button,a,input'));
  if (short && getComputedStyle(li[0]).listStyleType !== 'none' || short && /elist|bul|dots/.test(ul.className)) out.push({ rule: 'LAYOUT', el: name(ul), text: li.length + ' short bullets: ' + li.map(e => e.innerText.trim()).join(' / ').slice(0, 60) }); }
// font sizes in use (for OFFSCALE)
const sizes = {}; for (const e of main.querySelectorAll('*')) { if (!vis(e) || !textOf(e) || e.closest('svg')) continue; const fs = parseFloat(getComputedStyle(e).fontSize); sizes[fs] = (sizes[fs] || 0) + 1; }
out.push({ rule: '_SIZES', sizes });
return out; }"""

LINKS = r"""() => [...new Set([...document.querySelectorAll('main [onclick]')].map(e => (e.getAttribute('onclick') || '').match(/openPage\('([^']+)'\)/)).filter(Boolean).map(m => m[1]))]"""
PILLS = r"""() => [...document.querySelectorAll('main nav.tabs a, main nav.st-pills a, main nav.st-pills button')].map(a => a.getAttribute('onclick')).filter(Boolean)"""


async def main():
    findings, pages, sizes = [], set(), collections.Counter()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await (await b.new_context(viewport={'width': 390, 'height': 844})).new_page()
        await pg.clock.install(time=BIRTH + dt.timedelta(days=30))
        await pg.goto(APP); await pg.evaluate("localStorage.clear()"); await pg.reload()
        await pg.evaluate("useDemo();profile.name='Leo';profile.pronouns='he';profile.dob='2026-01-05';persist();render()")

        async def visit(route, days, label):
            key = (route, days)
            if key in pages: return
            pages.add(key)
            try:
                await pg.evaluate(f"navigate('categories');openPage({json.dumps(route)})") if not route.startswith('js:') else await pg.evaluate(route[3:])
                await pg.wait_for_timeout(350)
                for f in await pg.evaluate(MEASURE):
                    if f['rule'] == '_SIZES': sizes.update({float(k): v for k, v in f['sizes'].items()}); continue
                    f.update(page=label, route=route, age=days); findings.append(f)
            except Exception as e:
                findings.append({'rule': 'ERROR', 'page': label, 'route': route, 'text': str(e)[:120]})

        for days in AGES:
            await pg.clock.set_fixed_time(BIRTH + dt.timedelta(days=days)); await pg.reload(); await pg.wait_for_timeout(300)
            await visit('js:navigate("home")', days, f'Home @{days}d')
            for g in GUIDES:
                await visit(f'topic:{g}', days, f'{g} @{days}d')
                stage_routes = [x for x in await pg.evaluate(PILLS)]
                subs = await pg.evaluate(LINKS)
                for oc in stage_routes:
                    await pg.evaluate(oc); await pg.wait_for_timeout(300)
                    label = f'{g} stage {oc[-18:]} @{days}d'
                    if (oc, days) not in pages:
                        pages.add((oc, days))
                        for f in await pg.evaluate(MEASURE):
                            if f['rule'] == '_SIZES': sizes.update({float(k): v for k, v in f['sizes'].items()}); continue
                            f.update(page=label, route=oc, age=days); findings.append(f)
                    subs += await pg.evaluate(LINKS)
                for r in dict.fromkeys(subs):
                    if r.startswith('topic:'): continue
                    if QUICK and len([k for k in pages if k[1] == days]) > 60: break
                    await visit(r, days, f'{g} › {r} @{days}d')
        await b.close()
    off = {s: n for s, n in sizes.items() if s not in SCALE}
    json.dump({'findings': findings, 'pages': len(pages), 'sizes': dict(sizes), 'offscale': off}, open(OUT, 'w'), indent=1)
    by = collections.defaultdict(list)
    for f in findings: by[f['rule']].append(f)
    print(f'Pages checked: {len(pages)}')
    for rule in ['ERROR', 'OVERFLOW', 'SMALL', 'LONE', 'TAP', 'CONTRAST', 'ICON', 'NOISE', 'LAYOUT']:
        fs = by.get(rule, [])
        uniq = collections.Counter((f.get('el'), f.get('text', '')[:40]) for f in fs)
        print(f'\n{rule}: {len(fs)} ({len(uniq)} distinct)')
        for (el, t), n in uniq.most_common(12): print(f'   {n:3}x  {el}  "{t}"')
    print('\nText sizes off the scale:', sorted(off.items()))
    if not any(by.get(r) for r in ['ERROR', 'OVERFLOW', 'SMALL', 'LONE', 'CONTRAST', 'ICON']) and not off:
        print('\nAll design checks passed.')

asyncio.run(main())
