#!/usr/bin/env python3
"""Turn the final Feeding mocks (design-src/feeding-dec5) into app templates.

For each page in PAGES:
  - take the mock's <section class="ph"> markup, minus the mock's own header and stage pills
    (the app keeps its own header and pills);
  - keep only the CSS rules the markup uses, scoped under `#main .fv3` when two or more pages
    use the same rule, or `#main .fv3-<id>` when only that page does;
  - personalize the copy: Leo -> Maya, he/him/his -> {s}/{o}/{p}, so window.__hub.F can swap in
    the baby's name and pronouns at runtime;
  - mark the parts that change at runtime (data-slot) and the tappable parts (data-go).

Writes js/feed-v3-tpl.js (window.FV3_TPL) and css/feed-v3.css. Run from the repo root:
    python3 tools/feeding-v3/gen.py
"""
import json, re, sys
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'design-src' / 'feeding-dec5'
OUT_JS = ROOT / 'js' / 'feed-v3-tpl.js'
OUT_CSS = ROOT / 'css' / 'feed-v3.css'

# ---------------------------------------------------------------- CSS
def css_rules(text):
    """Top-level rules as (selector, body). At-rules other than @media are dropped (fonts come from the app)."""
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    out, i, n = [], 0, len(text)
    while i < n:
        j = text.find('{', i)
        if j < 0: break
        sel = text[i:j].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            depth += {'{': 1, '}': -1}.get(text[k], 0); k += 1
        body = text[j + 1:k - 1].strip()
        if not sel.startswith('@'): out.append((sel, body))
        i = k
    return out

DROP_SEL = re.compile(r'^(body|html|:root|\*|\.lab|\.ph|\.top3|\.pl3|\.chip3|\.logo|\.bar|\.av|\.hd|\.pills|\.pill)\b')

def used(sel, classes, tags):
    """Does any comma-part of the selector match something in the markup? (class/tag presence check)"""
    for part in sel.split(','):
        part = part.strip()
        if DROP_SEL.match(part): continue
        cls = re.findall(r'\.([A-Za-z0-9_-]+)', re.sub(r'\[[^\]]*\]|::?[a-z-]+(\([^)]*\))?', '', part))
        tg = [t for t in re.findall(r'(?:^|[\s>+~])([a-z][a-z0-9]*)', part) if t not in ('on',)]
        if all(c in classes for c in cls) and all(t in tags for t in tg) and (cls or tg):
            return True
    return False

def scope(sel, prefix):
    return ','.join(f'{prefix} {p.strip()}' for p in sel.split(',') if not DROP_SEL.match(p.strip()))

# ---------------------------------------------------------------- copy
PRON = [(r'\bhe’s\b', '{s’s}'), (r'\bHe’s\b', '{S’s}'), (r'\bhimself\b', '{r}'), (r'\bhim\b', '{o}'),
        (r'\bhis\b', '{p}'), (r'\bHis\b', '{P}'), (r'\bis he\b', '{is} {s}'), (r'\bIs he\b', 'Is {s}'),
        (r'\bhe\b', '{s}'), (r'\bHe\b', '{S}'), (r'\bLeo\b', 'Maya')]
VERB_AFTER_HE = re.compile(r'\{[sS]\} ([a-z]+s)\b')

def personalize(soup, page_id, fixes):
    for node in list(soup.find_all(string=True)):
        if isinstance(node, NavigableString) and node.parent.name not in ('style', 'script') and node.strip():
            t = str(node)
            for a, b in fixes.get('before', []): t = t.replace(a, b)
            for pat, rep in PRON: t = re.sub(pat, rep, t)
            for m in VERB_AFTER_HE.finditer(t):  # "he wakes" -> needs {wake|wakes}; must be listed by hand
                if m.group(1) not in fixes.get('verbs_ok', []):
                    sys.exit(f'{page_id}: verb after a pronoun needs a hand fix: "{m.group(0)}" in "{t.strip()}"')
            node.replace_with(t)

# ---------------------------------------------------------------- pages
def section(path):
    soup = BeautifulSoup((SRC / path).read_text(), 'lxml')
    return soup, soup.select_one('section.ph')

def styles(soup):
    return '\n'.join(s.get_text() for s in soup.find_all('style'))

def mark(sec, rules):
    """rules: list of (css selector, attrs) applied with bs4 select."""
    for sel, attrs in rules:
        hits = sec.select(sel)
        if not hits: sys.exit(f'selector found nothing: {sel}')
        for el in hits:
            for k, v in attrs.items(): el[k] = v

def build_nbhome():
    """Newborn main page: base15 (day) with the evening and night states folded in, switched by data-tod."""
    soup, sec = section('base15.html')
    css = [('', styles(soup))]
    for sel in ('.top3', '.pl3'): sec.select_one(sel).decompose()
    card = sec.select_one('.tp6')
    # States: each mock differs in an extra <style>, the scene drawing and the answer under the switch.
    scene = card.select_one('svg.sn')
    day_g = soup.new_tag('g', attrs={'data-s': 'day'})
    for ch in list(scene.children): day_g.append(ch.extract())
    scene.append(day_g)
    ans_day = card.select_one('.an6'); ans_day['data-s'] = 'day'
    for st, f in (('eve', 'base15_eve.html'), ('night', 'base15_night.html')):
        s2, sec2 = section(f)
        base_css = styles(soup)
        extra = styles(s2).replace(base_css, '')  # the state's own override block
        css.append((f'[data-tod={st}]', extra))
        g = soup.new_tag('g', attrs={'data-s': st})
        for ch in list(sec2.select_one('svg.sn').children): g.append(BeautifulSoup(str(ch), 'html.parser'))
        scene.append(g)
        a2 = BeautifulSoup(str(sec2.select_one('.an6')), 'html.parser').select_one('.an6'); a2['data-s'] = st
        card.append(a2)
    # Switch: tappable, and the "on" state comes from data-tod, not a class.
    for el, st in zip(card.select('.sw5 > div'), ('day', 'eve', 'night')):
        el['data-tod-btn'] = st; el['role'] = 'button'; el['tabindex'] = '0'
        if 'on' in el.get('class', []): el['class'].remove('on')
    mark(sec, [
        ('.tp6 .k', {'data-slot': 'kicker'}),
        ('.an6[data-s=day] a', {'data-go': 'day'}), ('.an6[data-s=eve] a', {'data-go': 'cluster'}), ('.an6[data-s=night] a', {'data-go': 'wake'}),
        ('.c5:has(.gs)', {'data-go': 'enough'}), ('.c5:has(.gs) .hd5 small', {'data-slot': 'day-label'}),
        ('.gs > div:nth-of-type(1) b', {'data-slot': 'feeds'}), ('.gs > div:nth-of-type(2) b', {'data-slot': 'wet'}), ('.gs > div:nth-of-type(3) b', {'data-slot': 'poops'}),
        ('.c5:has(.ph3)', {'data-go': 'feedwalk'}), ('.ph3 figure:nth-of-type(2) img', {'data-slot': 'drink-img'}),
        ('.pr', {'data-go': 'challenges'}),
        ('.hu5', {'data-go': 'milk'}), ('.hu5 small', {'data-slot': 'hu-k'}), ('.hu5 b', {'data-slot': 'hu-b'}), ('.hu5 span', {'data-slot': 'hu-s'}),
        ('.rr:nth-of-type(1)', {'data-go': 'bottles'}), ('.rr:nth-of-type(1) b', {'data-slot': 'bottles-label'}),
        ('.rr:nth-of-type(2)', {'data-go': 'vitd'}),
        ('.nx5', {'data-go': 'next'}),
    ])
    personalize(sec, 'nbhome', {})
    return 'nbhome', sec, css

PAGES = [build_nbhome]
RUNTIME_CLASSES = {'on'}  # classes the app toggles at runtime, so their rules are kept

# ---------------------------------------------------------------- write
def main():
    built = []
    for fn in PAGES:
        pid, sec, css_blocks = fn()
        html = sec.decode_contents().strip()
        html = re.sub(r'(src=")assets/', r'\1assets/', html)
        classes = set(c for el in sec.find_all(True) for c in el.get('class', [])) | RUNTIME_CLASSES
        tags = set(el.name for el in sec.find_all(True))
        rules = []
        for state, text in css_blocks:
            for sel, body in css_rules(text):
                if used(sel, classes, tags): rules.append((state, sel, body))
        built.append((pid, html, rules))
    # A rule is shared when two or more pages use the same selector and body.
    count = {}
    for pid, _, rules in built:
        for r in set((s, sel, b) for s, sel, b in rules if not s): count[r] = count.get(r, 0) + 1
    out_css = ['/* Generated by tools/feeding-v3/gen.py from design-src/feeding-dec5. Do not edit by hand. */',
               '#main .fv3{--fi:#884866;--ink:#2e2a38;--muted:#6c6875;--line:#ece6df;--t1:#e6f5ec;--t2:#e7effc;--t3:#fff3dc;--t4:#fdeee6;--t5:#fdeef2;font-family:Figtree,system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased}',
               # The mocks rely on browser defaults; the app styles #main h1, p, b and img, so reset those first.
               '#main .fv3{line-height:normal;font-size:16px}#main .fv3 *{box-sizing:border-box}',
               '#main .fv3 h1,#main .fv3 h2,#main .fv3 h3,#main .fv3 p,#main .fv3 small,#main .fv3 span,#main .fv3 a{font-family:inherit;letter-spacing:normal;line-height:inherit;text-transform:none}',
               '#main .fv3 h1,#main .fv3 h2,#main .fv3 h3,#main .fv3 b{font-weight:700}#main .fv3 img{max-width:none}#main .fv3 a{text-decoration:none}',
               '#main .fv3 [data-go],#main .fv3 [data-tod-btn]{cursor:pointer}',
               '#main .fv3 [data-go]:focus-visible,#main .fv3 [data-tod-btn]:focus-visible{outline:2px solid var(--fi);outline-offset:2px}']
    shared_done = set()
    for pid, _, rules in built:
        for s, sel, body in rules:
            if not s and count.get((s, sel, body), 0) > 1:
                if (sel, body) in shared_done: continue
                shared_done.add((sel, body)); out_css.append(f'{scope(sel, "#main .fv3")}{{{body}}}')
    for pid, _, rules in built:
        for s, sel, body in rules:
            if not s and count.get((s, sel, body), 0) > 1: continue
            pre = f'#main .fv3-{pid}{s}'
            sc = scope(sel, pre)
            if sc: out_css.append(f'{sc}{{{body}}}')
    OUT_CSS.write_text('\n'.join(out_css) + '\n')
    OUT_JS.write_text('/* Generated by tools/feeding-v3/gen.py from design-src/feeding-dec5. Do not edit by hand. */\n'
                      'window.FV3_TPL = ' + json.dumps({pid: html for pid, html, _ in built}, ensure_ascii=False, indent=0) + ';\n')
    print(f'{len(built)} page(s) → {OUT_JS.relative_to(ROOT)}, {OUT_CSS.relative_to(ROOT)} ({len(out_css)} rules)')

if __name__ == '__main__':
    main()
