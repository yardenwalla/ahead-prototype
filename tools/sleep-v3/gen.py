#!/usr/bin/env python3
"""Turn the five Sleep stage pages (design-src/sleep-dec10/sleep13_*.html) into app templates.

Same idea as tools/feeding-v3/gen.py:
  - take the page's <section class="ph">, minus its own header, stage pills, footer and tab bar (the app has its own);
  - keep only the CSS the markup uses, scoped to `#main .sv3-<page>`; every class gets a "z-" prefix and every id an
    "sz-" prefix, so nothing can collide with the app or with Feeding's "x-" templates;
  - personalize the copy (Leo -> Maya, he/him/his -> {s}/{o}/{p}) with Feeding's rules, so window.__hub.F fills it in;
  - mark every tappable row with data-go (a chg:Sleep route), and the links whose words change with a switch with
    data-link (js/sleep-v3.js matches their current words);
  - turn each page's own script (switches, pickers, the header animation) into an init function that runs after the
    page is on screen.

Writes js/sleep-v3-tpl.js and css/sleep-v3.css. Run from the repo root:  python3 tools/sleep-v3/gen.py
"""
import importlib.util, json, re, sys
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'design-src' / 'sleep-dec10'
OUT_JS = ROOT / 'js' / 'sleep-v3-tpl.js'
OUT_CSS = ROOT / 'css' / 'sleep-v3.css'

spec = importlib.util.spec_from_file_location('fgen', ROOT / 'tools' / 'feeding-v3' / 'gen.py')
fg = importlib.util.module_from_spec(spec); spec.loader.exec_module(fg)
css_rules, keyframes, agree, PRON = fg.css_rules, fg.keyframes, fg.agree, fg.PRON

PFX, IPFX = 'z-', 'sz-'
PAGES = ['nb', 'ln', 'sm', 'tn', 'tw', 'signs', 'yoursleep', 'safe', 'transfer', 'rough']   # stage pages, then the new-style subpages

# Every tappable row, by the words it starts with (Leo/he wording, before personalizing) -> chg:Sleep route.
# "stage:N" opens another Sleep stage. Audit: claude/sleep-merge-links-dec12.md.
LINKS = {
    'nb': [('Spot his sleepy signs', 'Sleep:d:steps0'), ('Ways to get more sleep', 'Sleep:d:yoursleep'),
           ('When can I stop waking him?', 'Feeding:mock:v3:wake'), ('Asleep in your arms.', 'Sleep:d:transfer'),
           ('A safe little spot to sleep', 'Sleep:safe'), ('Not every night goes to plan.', 'Sleep:d:rough'),
           ('HAPPENING NOW', 'Sleep:d:yoursleep'), ('How to swaddle safely', 'Sleep:d:swaddle'), ('Next', 'stage:1')],
    'ln': [('When will he sleep through the night?', 'Sleep:d:stretch'), ('Day and night.', 'Sleep:d:daynight'),
           ('See how his awake time grows', 'Sleep:d:daynight'), ('Help him back to sleep at night', 'Sleep:d:wakes'),
           ('Bedtime can have a rhythm, too.', 'Sleep:d:routine'), ('Not every night goes to plan.', 'Sleep:d:rough'),
           ('Keeping his sleep safe as he rolls', 'Sleep:d:rolling'), ('Next', 'stage:2')],
    'sm': [('What’s changing and how to help', 'Sleep:d:regress'), ('What to do when he wakes', 'Sleep:d:wakes'),
           ('Helping him nap a little longer', 'Sleep:d:shortnap'), ('Could he fall back asleep on his own?', 'Sleep:d:settle4'),
           ('Thinking about sleep training?', 'Sleep:settle'), ('Keeping his sleep safe as he rolls', 'Sleep:d:rolling'),
           ('Next', 'stage:3')],
    'tn': [('Can we put naps on the calendar yet?', 'Sleep:d:predictable'), ('What to do after a short nap', 'Sleep:d:shortnap'),
           ('When to wake him from a nap', 'Sleep:d:napwake'), ('What to do when he won’t nap', 'Sleep:d:naphelp:fight'),
           ('That last little nap has a big job.', 'Sleep:d:day:2'), ('And if he skips it?', 'Sleep:d:naphelp:skip'),
           ('Moving him to his own room', 'Sleep:d:where'), ('Next', 'stage:4')],
    'tw': [('Is that last nap on its way out?', 'Sleep:d:catnap'), ('Two naps today, three tomorrow?', 'Sleep:d:catnap'),
           ('How to set his regular nap times', 'Sleep:d:day:3'), ('When he wakes up too early', 'Sleep:d:hiccup:early'),
           ('What to do after a short nap', 'Sleep:d:shortnap'), ('What if he misses his second nap?', 'Sleep:d:naphelp:skip'),
           ('Don’t go!', 'Sleep:d:goodbye'), ('Lowering his crib mattress', 'Sleep:d:mattress')],
    'signs': [],
    'yoursleep': [],
    'transfer': [],
    'rough': [('Try the bassinet again', 'Sleep:d:transfer')],
    'safe': [('Swaddling him instead?', 'Sleep:d:swaddle'), ('Rolling or sitting up?', 'Sleep:d:rolling'), ('As he grows', 'Sleep:d:safegrow')],
}
# Links whose words change with a switch (element id in the page).
DYNAMIC = {'nb': ['nbl'], 'ln': ['dnl'], 'sm': ['sul'], 'tn': ['npl'], 'tw': ['twl']}
# Run once the page is on screen (the Sleep matures wave draws itself in).
INIT = {'sm': 'smgo();'}


def personalize_text(t):
    for pat, rep in PRON: t = re.sub(pat, rep, t)
    return agree(t)


def personalize(sec):
    for node in list(sec.find_all(string=True)):
        if isinstance(node, NavigableString) and node.parent.name not in ('style', 'script') and node.strip():
            node.replace_with(personalize_text(str(node)))


def route_for(page, text):
    text = ' '.join(text.split())
    for start, r in LINKS[page]:
        if text.startswith(start) or start in text[:len(start) + 40]: return r
    return None


def pfx_sel(part):
    part = re.sub(r'\.([A-Za-z_][\w-]*)', lambda m: '.' + PFX + m.group(1), part)
    return re.sub(r'#([A-Za-z_][\w-]*)', lambda m: '#' + IPFX + m.group(1), part)


DROP = re.compile(r'^(body|html|:root|\*|\.ph|\.apb|\.aph|\.pl3|\.nav|\.nf5|\.logo|\.av|#P)\b')


def used(sel, classes, ids, tags):
    for part in sel.split(','):
        part = part.strip()
        if DROP.match(part): continue
        bare = re.sub(r'\[[^\]]*\]|::?[a-z-]+(\([^)]*\))?', '', part)
        cls = re.findall(r'\.([A-Za-z0-9_-]+)', bare)
        idl = re.findall(r'#([A-Za-z0-9_-]+)', bare)
        tg = [t for t in re.findall(r'(?:^|[\s>+~])([a-z][a-z0-9]*)', bare)]
        if all(c in classes for c in cls) and all(i in ids for i in idl) and all(t in tags for t in tg) and (cls or tg or idl):
            return True
    return False


def js_strings(src, fn):
    """Apply fn to the contents of every double-quoted JS/JSON string."""
    def rep(m):
        if re.match(r'\s*:', src[m.end():m.end() + 3]): return m.group(0)   # an object key stays as it is
        s = json.loads(m.group(0))
        return json.dumps(fn(s), ensure_ascii=False)
    return re.sub(r'"(?:[^"\\]|\\.)*"', rep, src)


def wrap_data(src):
    """NAME={...} JSON literals -> NAME=FF({...}) so the words go through window.__hub.F when the page opens."""
    out, i = [], 0
    for m in re.finditer(r'\b([A-Z][A-Z0-9]*)=\{', src):
        if m.start() < i: continue
        j = m.end() - 1; depth = 0; k = j
        while k < len(src):
            c = src[k]
            if c == '"':
                k += 1
                while src[k] != '"': k += 2 if src[k] == '\\' else 1
            elif c == '{': depth += 1
            elif c == '}':
                depth -= 1
                if depth == 0: break
            k += 1
        out.append(src[i:j] + 'FF(' + src[j:k + 1] + ')'); i = k + 1
    out.append(src[i:])
    return ''.join(out)


def convert_script(page, src, ids):
    src = src.replace('../../assets/', 'assets/')
    # Opening a page by hash is a design-file convenience only.
    src = re.sub(r'(?:const h=location\.hash\.slice\(1\);)?(?:if\([^;]*location\.hash[^;]*;|if\(LNS\[h\]\)[^;]*;|if\(h===[^;]*;|else [^;]*;)', '', src)
    src = js_strings(src, lambda s: personalize_text(s) if re.search(r'[A-Za-z]{3}', s) and not s.startswith('assets/') else s)
    src = wrap_data(src)
    # Selectors and class names get the prefixes.
    src = re.sub(r'(querySelector(?:All)?\()([\'"])(.*?)\2', lambda m: m.group(1) + m.group(2) + pfx_sel(m.group(3)) + m.group(2), src)
    src = re.sub(r'(classList\.(?:toggle|add|remove|contains)\()([\'"])([\w-]+)\2', lambda m: m.group(1) + m.group(2) + PFX + m.group(3) + m.group(2), src)
    src = src.replace('document.getElementById(', '$(')
    for i in sorted(ids, key=len, reverse=True):
        src = re.sub(r'(?<![\w.\'"$])' + re.escape(i) + r'(?=\.)', f"$('{i}')", src)
    fns = re.findall(r'function ([A-Za-z_]\w*)\(', src)
    body = (f"const $=i=>document.getElementById('{IPFX}'+i),F=s=>window.__hub&&window.__hub.F?window.SV3.unesc(window.__hub.F(s)):s,"
            "FF=o=>typeof o==='string'?F(o):Array.isArray(o)?o.map(FF):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,FF(v)])):o;\n"
            + src + '\n' + INIT.get(page, '') + f'\nreturn {{{", ".join(fns)}}};')
    return fns, body


def build(page):
    soup = BeautifulSoup((SRC / f'sleep13_{page}.html').read_text(), 'lxml')
    sec = soup.select_one('section.ph')
    for sel in ('.apb', '.aph', '.pl3', '.nav', '.nf5'):
        for el in sec.select(sel): el.decompose()
    css_text = '\n'.join(s.get_text() for s in soup.find_all('style'))
    script = '\n'.join(s.get_text() for s in soup.find_all('script'))
    # Tappable rows: the element that holds a chevron.
    for cv in sec.select('svg.cv'):
        el = cv.parent
        dyn = DYNAMIC.get(page, [])
        if el.get('id') in dyn or any(d.get('id') in dyn for d in el.find_all(True)): el['data-link'] = '1'; continue
        r = route_for(page, el.get_text(' ', strip=True))
        if not r: sys.exit(f'{page}: no route for "{el.get_text(" ", strip=True)[:80]}"')
        el['data-go'] = r
    for d in DYNAMIC.get(page, []):   # a link with changing words and no chevron of its own (Longer nights' day/night link)
        el = sec.find(id=d)
        if el is not None and not el.has_attr('data-link') and not el.find_parent(attrs={'data-link': True}): el['data-link'] = '1'
    dyn_words = []
    for k, v in re.findall(r'"(\w+)": \[([^\]]*)\]', script):
        pass
    personalize(sec)
    ids = [el['id'] for el in sec.find_all(True) if el.get('id')]
    classes = set(c for el in sec.find_all(True) for c in el.get('class', [])) | {'on', 'is-you', 'isn', 'pk', 'smplay'}
    tags = set(el.name for el in sec.find_all(True))
    fns, js = convert_script(page, script, ids)
    for el in sec.find_all(True):
        if el.get('class'): el['class'] = [PFX + c for c in el['class']]
        if el.get('id'): el['id'] = IPFX + el['id']
        for a in ('fill', 'stroke', 'filter', 'clip-path', 'mask', 'style'):
            if el.has_attr(a): el[a] = re.sub(r'url\(#([\w-]+)\)', lambda m: f'url(#{IPFX}{m.group(1)})', el[a])
        if el.has_attr('href') and el['href'].startswith('#'): el['href'] = '#' + IPFX + el['href'][1:]
        if el.has_attr('src'): el['src'] = el['src'].replace('../../assets/', 'assets/')
        if el.has_attr('onclick'):
            el['onclick'] = re.sub(r'\b(' + '|'.join(map(re.escape, fns)) + r')\(', f'SZ.{page}.\\1(', el['onclick']) if fns else el['onclick']
    html = sec.decode_contents().strip()
    html = re.sub(r' ', ' ', html)
    # CSS
    kf = keyframes(css_text)
    for n, _ in kf: css_text = re.sub(r'(animation(?:-name)?:[^;}]*?)\b' + n + r'\b', r'\1sv3-' + n, css_text)
    rules = []
    for sel, body in css_rules(css_text):
        if used(sel, classes, set(ids), tags):
            body = re.sub(r'url\(#([\w-]+)\)', lambda m: f'url(#{IPFX}{m.group(1)})', body).replace('../../assets/', '../assets/')
            body = re.sub(r'\b(Figtree|Nunito)\b(?!\s*,)', r'\1,system-ui,sans-serif', body)   # a fallback while the web font loads
            sc = ','.join(f'#main .sv3-{page} {pfx_sel(p.strip())}' for p in sel.split(',') if not DROP.match(p.strip()))
            if sc: rules.append(f'{sc}{{{body}}}')
    return html, js, rules, [(f'sv3-{n}', b) for n, b in kf]


def main():
    tpl, init, css, kfs = {}, {}, [], {}
    for p in PAGES:
        html, js, rules, kf = build(p)
        tpl[p] = html; init[p] = js; css += rules
        for n, b in kf: kfs[n] = b
    links = {p: [] for p in PAGES}
    # Words a dynamic link can show (from each page's switch data), personalized, with their routes.
    for p in PAGES:
        for start, r in LINKS[p]: links[p].append([personalize_text(start), r])
    head = ['/* Generated by tools/sleep-v3/gen.py from design-src/sleep-dec10. Do not edit by hand. */',
            '#main .sv3{--ink:#25304a;font-family:Figtree,system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;line-height:normal;font-size:16px}',
            '#main .sv3 *{box-sizing:border-box}',
            '#main .sv3 h1,#main .sv3 h2,#main .sv3 h3,#main .sv3 p,#main .sv3 small,#main .sv3 span,#main .sv3 a,#main .sv3 button{font-family:inherit;letter-spacing:normal;line-height:inherit;text-transform:none}',
            '#main .sv3 h1,#main .sv3 h2,#main .sv3 h3,#main .sv3 b{font-weight:700}#main .sv3 img{max-width:none}#main .sv3 a{text-decoration:none}',
            '#main :where(.sv3) svg{width:auto;height:auto}',
            '#main .sv3 button{text-align:center}',
            '#main .sv3:not(.is-nurse) [data-only=nurse],#main .sv3.is-nurse [data-only=bottle]{display:none}',
            '#main .sv3:not(.is-young) [data-only=young],#main .sv3.is-young [data-only=older]{display:none}',
            *[f'#main .sv3.st-{n} [data-s]:not([data-s*="{n}"]){{display:none}}' for n in range(5)],   # parts written for one Sleep stage   # swaddling vs moving, by Sleep stage   # shown only to families who nurse   # the app left-aligns buttons; switch labels sit in the middle
            '#main .sv3 [data-go],#main .sv3 [data-link]{cursor:pointer}',
            '#main .sv3 [data-go]:focus-visible,#main .sv3 [data-link]:focus-visible{outline:2px solid #3d5a86;outline-offset:2px}']
    out_css = head + css + [f'@keyframes {n}{{{b}}}' for n, b in kfs.items()] + ['@media (prefers-reduced-motion:reduce){#main .sv3 *{animation:none!important;transition:none!important}}']
    OUT_CSS.write_text('\n'.join(out_css) + '\n')
    js = ['/* Generated by tools/sleep-v3/gen.py from design-src/sleep-dec10. Do not edit by hand. */',
          'window.SV3_TPL = ' + json.dumps(tpl, ensure_ascii=False, indent=0) + ';',
          'window.SV3_LINKS = ' + json.dumps(links, ensure_ascii=False) + ';',
          'window.SV3_INIT = {'] + [f'{p}: function () {{\n{init[p]}\n}},' for p in PAGES] + ['};']
    OUT_JS.write_text('\n'.join(js) + '\n')
    print(f'{len(PAGES)} pages → {OUT_JS.relative_to(ROOT)}, {OUT_CSS.relative_to(ROOT)} ({len(out_css)} rules)')


if __name__ == '__main__':
    main()
