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
KEYFRAMES = []  # (name, body): animations the Milk feeds main page plays once on open, renamed fv3-<name>
def keyframes(text):
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S); out = []
    for m in re.finditer(r'@keyframes\s+([\w-]+)\s*\{', text):
        depth, k = 1, m.end()
        while k < len(text) and depth: depth += {'{': 1, '}': -1}.get(text[k], 0); k += 1
        out.append((m.group(1), text[m.end():k - 1]))
    return out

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

# Every mock class gets an "x-" prefix, so it can't collide with the app's own classes (.chip, .row, .card…).
PFX = 'x-'
def pfx_sel(part):
    return re.sub(r'\.([A-Za-z_][\w-]*)', lambda m: '.' + PFX + m.group(1), part)

def scope(sel, prefix):
    return ','.join(f'{prefix} {pfx_sel(p.strip())}' for p in sel.split(',') if not DROP_SEL.match(p.strip()))

# ---------------------------------------------------------------- copy
PRON = [(r'\bhe’s (had|been|got)\b', r'{s}{’ve|’s} \1'), (r'\bHe’s (had|been|got)\b', r'{S}{’ve|’s} \1'), (r'\bhe’ll\b', '{s’ll}'), (r'\bHe’ll\b', '{S’ll}'), (r'\bhe’s\b', '{s’s}'), (r'\bHe’s\b', '{S’s}'), (r'\bhimself\b', '{r}'), (r'\bhim\b', '{o}'), (r'\bHim\b', '{O}'), (r'\bHimself\b', '{R}'),
        (r'\bhis\b', '{p}'), (r'\bHis\b', '{P}'), (r'\bis he\b', '{is} {s}'), (r'\bIs he\b', '{Are|Is} {s}'), (r'\bdoes he\b', '{does} {s}'), (r'\bDoes he\b', '{Do|Does} {s}'), (r'\bhas he\b', '{has} {s}'), (r'\bHas he\b', '{Have|Has} {s}'), (r'\bwas he\b', '{were|was} {s}'),
        (r'\bhe\b', '{s}'), (r'\bHe\b', '{S}'), (r'\bLeo\b', 'Maya')]
VERB_AFTER_HE = re.compile(r'\{[sS]\} ([a-z]+s)\b')
VERB_ISSUES = []
IRREG = {'doesn’t': '{don’t|doesn’t}', 'isn’t': '{aren’t|isn’t}', 'hasn’t': '{haven’t|hasn’t}', 'is': '{is}', 'has': '{has}',
         'does': '{does}', 'was': '{were|was}', 'wasn’t': '{weren’t|wasn’t}'}
NOT_VERBS = {'this', 'his', 'is', 'has', 'was', 'does', 'less', 'yes', 'always', 'sometimes', 'perhaps'}

def agree(t):
    """Verb after {s}/{S}: "{s} wakes" -> "{s} {wake|wakes}", "{s} doesn’t" -> "{s} {don’t|doesn’t}"."""
    def fix(m):
        pro, verb = m.group(1), m.group(2)
        if verb in IRREG: return f'{pro} {IRREG[verb]}'
        if verb in NOT_VERBS or not verb.endswith('s'): return m.group(0)
        base = verb[:-3] + 'y' if re.search(r'[^aeiou]ies$', verb) else verb[:-2] if re.search(r'(ch|sh|ss|x|z)es$', verb) else verb[:-1]
        return f'{pro} {{{base}|{verb}}}'
    t = re.sub(r'(\{[sS]\}) ((?:just|still|always|often|also|never|only|usually|even|really) )([a-z’]+)\b',
               lambda m: fix(re.match(r'(.*) (.*)', m.group(1) + ' ' + m.group(3))).replace(m.group(1) + ' ', m.group(1) + ' ' + m.group(2), 1), t)
    t = re.sub(r'(\{[sS]\}) ([a-z’]+)\b', fix, t)
    # A second verb joined by or/and: "{s} {pause|pauses} or squirms" -> "or {squirm|squirms}" (QA Dec 6)
    def second(m):
        v = m.group(2)
        if v in NOT_VERBS or not v.endswith('s') or v in IRREG: return m.group(0)
        base = v[:-3] + 'y' if re.search(r'[^aeiou]ies$', v) else v[:-2] if re.search(r'(ch|sh|ss|x|z)es$', v) else v[:-1]
        return f'{m.group(1)}{{{base}|{v}}}'
    return re.sub(r'(\{[sS]\} \{[a-z’]+\|[a-z’]+\} (?:or|and) )([a-z]+)\b', second, t)

FIX_USED = set()
# Dec 7 (Yarden): no glued words. Headlines and leads that left one word on the last line at 375–390px are shortened instead.
GLOBAL_FIX = [
    # Newborn Vitamin D (brief Dec 7): two lines ended on a lone word once the glue went
    ('absorb calcium and build strong bones.', 'build strong bones.'),
    ('Add the drops to about 1 oz of milk in its own bottle. Give that first, then finish his feed.', 'Mix into about 1 oz of milk in its own bottle. Give that, then finish his feed.'),
    # Yarden, Dec 7: kept her original headlines for the main page, Your milk, flange size, pumped milk ready and food (lone last word is fine there)
    # Two-column labels that wrapped onto a lone word once the glue went (Dec 7): short enough for one line
    ('Common on their own', 'Often normal'), ('Could be mastitis', 'Mastitis?'),
    ('Pinching or burning', 'Pinching'), ('Or pain throughout a feed. Worth fixing.', 'Or pain all feed. Worth fixing.'),
    ('Pinching or rubbing', 'Pinching'), ('Or sore after you pump. Worth fixing.', 'Or rubbing. Worth fixing.'),
    ('Making more milk than he needs?', 'More milk than he needs?'),
    ('Let’s make pumping more comfortable.', 'Let’s make pumping comfier.'),
    ('The one in the box might not be yours.', 'The one in the box may not fit.'),
    ('His digestive system is still getting the hang of things.', 'His tummy is still getting the hang of things.'),
    ('His first bottle can give you a little time to yourself.', 'His first bottle can give you a little time back.'),
    ('Sometimes your supply runs ahead of what he needs.', 'Sometimes supply runs ahead of what he needs.'),
]
def personalize(soup, page_id, fixes):
    for node in list(soup.find_all(string=True)):
        if isinstance(node, NavigableString) and node.parent.name not in ('style', 'script') and node.strip():
            t = str(node)
            for a, b in GLOBAL_FIX:  # lines that wrapped badly once the word glue went (Dec 7): shortened, on every page
                if a in t.replace('\u00a0', ' '): t = t.replace('\u00a0', ' ').replace(a, b)
            for a, b in fixes.get('before', []):
                if a in t: FIX_USED.add((page_id, a))
                t = t.replace(a, b)
            for pat, rep in PRON: t = re.sub(pat, rep, t)
            t = agree(t)
            for m in VERB_AFTER_HE.finditer(t):  # "he wakes" -> needs {wake|wakes}; must be listed by hand
                if m.group(1) not in fixes.get('verbs_ok', []):
                    VERB_ISSUES.append(f'{page_id}: "{m.group(0)}" in "{t.strip()}"')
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
    # Dec 15 (Yarden): vitamin D moves into the "getting enough" card as a photo row, so it leaves the help list below.
    glance = sec.select_one('.c5:has(.gs)')
    glance.append(BeautifulSoup('<div class="vd5"><span class="ib"><svg class="ic" style="stroke:#8f4a68" viewbox="0 0 24 24"><path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"></path></svg></span>'
        '<div><b>A little extra vitamin D.</b><span>Breast milk alone doesn’t provide enough. Daily drops fill the gap.</span></div>'
        '<svg class="cv" viewbox="0 0 24 24"><path d="M9 6l6 6-6 6"></path></svg></div>', 'html.parser'))
    sec.select('.rr')[1].decompose()
    # Styled like the hard-moments row (.pr) right below it: soft tile, white icon circle (Dec 15: icon, not a photo;
    # rows use icons, and a thumbnail cut the baby's face in half). Warm tint for the "sunshine vitamin".
    css.append(('', '.vd5{display:flex;align-items:center;gap:12px;background:#fdf3e3;border-radius:16px;margin-top:14px;padding:11px 12px}'
        '.vd5 .ib{background:#fff}.vd5>div{flex:1}'
        '.vd5 b{display:block;font-size:15.5px;color:#3c1f2e}.vd5>div span{display:block;font-size:13px;color:#6d5a62;line-height:1.35;margin-top:2px}'))
    # Switch: tappable, and the "on" state comes from data-tod, not a class.
    for el, st in zip(card.select('.sw5 > div'), ('day', 'eve', 'night')):
        el['data-tod-btn'] = st; el['role'] = 'button'; el['tabindex'] = '0'
        if 'on' in el.get('class', []): el['class'].remove('on')
    mark(sec, [
        ('.tp6 .k', {'data-slot': 'kicker'}),
        ('.an6[data-s=day] a', {'data-go': 'day'}), ('.an6[data-s=eve] a', {'data-go': 'cluster'}), ('.an6[data-s=night] a', {'data-go': 'wake'}),
        ('.c5:has(.gs) .hd5', {'data-go': 'enough'}), ('.c5:has(.gs) .gs', {'data-go': 'enough'}), ('.c5:has(.gs) .hd5 small', {'data-slot': 'day-label'}),
        ('.vd5', {'data-go': 'vitd'}), ('.vd5 > div span', {'data-slot': 'vitd-s'}),
        ('.gs > div:nth-of-type(1) b', {'data-slot': 'feeds'}), ('.gs > div:nth-of-type(2) b', {'data-slot': 'wet'}), ('.gs > div:nth-of-type(3) b', {'data-slot': 'poops'}),
        ('.c5:has(.ph3)', {'data-go': 'feedwalk'}), ('.ph3 figure:nth-of-type(2) img', {'data-slot': 'drink-img'}),
        ('.pr', {'data-go': 'challenges'}),
        ('.hu5', {'data-go': 'milk'}), ('.hu5 small', {'data-slot': 'hu-k'}), ('.hu5 b', {'data-slot': 'hu-b'}), ('.hu5 span', {'data-slot': 'hu-s'}),
        ('.rr:nth-of-type(1)', {'data-go': 'bottles'}), ('.rr:nth-of-type(1) b', {'data-slot': 'bottles-label'}),
        ('.nx5', {'data-go': 'next'}),
    ])
    personalize(sec, 'nbhome', {})
    return 'nbhome', sec, css

def build_mfhome():
    """Milk feeds main page: Yarden's Dec 15 story (mf_dec15), built from her mock with:
    the two feed strips as one switch (Those early weeks / As he grows), a bottle version of the "enough" card (runtime),
    every link the older page had (mfm7) kept. Rows and photos change at runtime by how the family feeds."""
    soup, sec = section('mf_dec15.html')
    css = [('', styles(soup))]
    for st in ('0', '1'):
        o = '1' if st == '0' else '0'
        css.append((f'[data-mf="{st}"]', f'.fy[data-s="{o}"]{{visibility:hidden}}.an6[data-s="{o}"]{{visibility:hidden}}'
                    f'.tp6 .sw5 div[data-mf-btn="{st}"]{{background:#fff;box-shadow:0 2px 8px rgba(120,60,60,.08)}}'))
    for sel in ('.top3', '.pl3'): sec.select_one(sel).decompose()
    for el in sec.select('[data-mf-btn]'): el['role'] = 'button'; el['tabindex'] = '0'
    # The answer under the switch is a pair, like Newborn's Day/Evening/Night answers; data-mf shows one.
    mark(sec, [
        ('.an6 a', {'data-go': 'mfday'}),
        ('.ge .hd5', {'data-go': 'mfglance'}), ('.ge .gs', {'data-go': 'mfglance'}),
        ('.ge .hd5 b', {'data-slot': 'gt'}), ('.ge .hd5 small', {'data-slot': 'gsub'}),
        ('.gs > div:nth-of-type(1) b', {'data-slot': 'g1'}), ('.gs > div:nth-of-type(1) span', {'data-slot': 'g1s'}),
        ('.nf .hd5', {'data-go': 'nights'}), ('.nf .np', {'data-go': 'nights'}),
        ('.tw figure:nth-of-type(1)', {'data-go': 'ryb'}), ('.tw figure:nth-of-type(1) img', {'data-slot': 'img-away'}),
        ('.tw figure:nth-of-type(2)', {'data-go': 'hungry'}), ('.tw figure:nth-of-type(2) img', {'data-slot': 'img-hungry'}),
        ('.pr', {'data-go': 'mfchallenges'}),
        ('.hu5', {'data-go': 'mftime'}),
        ('.rows .ra', {'data-go': 'mfa', 'data-row': 'a'}), ('.rows .ra b', {'data-slot': 'mfa'}), ('.rows .ra > div span', {'data-slot': 'mfa-s'}),
        ('.rows .rb', {'data-go': 'mftime'}), ('.rows .rb > div span', {'data-slot': 'mftime-s'}),
        ('.rows .rc', {'data-go': 'cheat'}),
        ('.nx5', {'data-go': 'next2'}),
    ])
    personalize(sec, 'mfhome', {})
    return 'mfhome', sec, css


def build_rfshome():
    """Ready for solids main page (solids_main6). The sign tiles record what the parent has noticed (CTRL rfshome)."""
    soup, sec = section('solids_main6.html')
    css_text = styles(soup)
    for sel in ('.top3', '.pl3'): sec.select_one(sel).decompose()
    for i, f in enumerate(sec.select('.sg figure')): f['class'] = [c for c in f.get('class', []) if c != 'on']; f['data-sign'] = str(i)
    # Dec 15 (Yarden): "what happens when he's ready?" comes straight after the signs, as a white card like its siblings
    # (it replaces the closing "Milk isn't going anywhere." heads up). Its header opens the milk-and-solids page;
    # "Milk feeds not going to plan?" was dropped here (Yarden, Dec 15); it stays on the Milk feeds page.
    sec.select_one('.hu5w').decompose()
    sec.select_one('.tp6').insert_after(BeautifulSoup(
        '<div class="c5 sm7"><div class="hd5"><div><b>So, what happens when he’s ready?</b>'
        '<small>Not much changes at first.</small></div></div>'
        '<div class="eq7"><figure><img src="assets/feeding_new/tu-nurse.jpg" style="object-position:50% 30%"/><figcaption>His usual milk</figcaption></figure>'
        '<span class="pl7">+</span><figure><img src="assets/feeding_new/rs-spoon-use.jpg" style="object-position:50% 35%"/><figcaption>First tastes</figcaption></figure></div>'
        '<a class="lk7">Fitting food into his day <svg class="cv" viewbox="0 0 24 24"><path d="M9 6l6 6-6 6"></path></svg></a></div>', 'html.parser'))
    # Dec 15 (Yarden): the next card teases First foods
    sec.select_one('.nx5').replace_with(BeautifulSoup(
        '<div class="nx5 nx7"><small>NEXT · FIRST FOODS</small><b>Now for the fun part.</b><span>Let’s pick something for him to try.</span>'
        '<a>Explore first foods <svg class="cv" viewbox="0 0 24 24"><path d="M9 6l6 6-6 6"></path></svg></a></div>', 'html.parser'))
    css_text += ('.eq7{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:12px;border-radius:16px;overflow:hidden}'
        '.eq7 figure{position:relative;margin:0}.eq7 img{width:100%;height:150px;object-fit:cover;display:block}'
        '.eq7 figure+figure{border-left:2px solid #fff}'
        '.eq7 figcaption{position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.92);border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:700;color:#3c1f2e}'
        '.pl7{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:1;width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(120,60,60,.18);display:grid;place-items:center;font-size:19px;font-weight:700;color:#8f2f5a;line-height:1}'
        '.sm7 .hd5 b{letter-spacing:-.1px}.lk7{display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:14.5px;font-weight:700;color:#8f2f5a}'
        '.mp7{display:flex;align-items:center;gap:10px;background:#fdeef2;border-radius:16px;padding:11px 10px;margin-top:12px}.mp7>div{flex:1}.mp7 .ib{width:32px;height:32px}'
        '.mp7 b{display:block;font-size:15.5px;color:#3c1f2e}.mp7>div span{display:block;font-size:13px;color:#7d6a72}'
        '.nx7{display:block;padding:14px 16px}.nx7 small{font-size:11.5px;font-weight:800;letter-spacing:1px;color:#a04a6a}'
        '.nx7 b{font-size:19px;margin-top:5px}.nx7 span{display:block;font-size:14px;color:#6d5a62;margin-top:3px}'
        '.nx7 a{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:14.5px;font-weight:700;color:#8f2f5a}')
    mark(sec, [
('.an6 b', {'data-slot': 'signs'}), ('.an6 span', {'data-slot': 'signs-s'}), ('.an6 a', {'data-go': 'rfsready'}),
        ('.c5:has(.ph3)', {'data-go': 'rfssetup'}), ('.c5:has(.bw)', {'data-go': 'rfsways'}),
        ('.rw:nth-of-type(1)', {'data-go': 'rfsallergens'}), ('.rw:nth-of-type(2)', {'data-go': 'rfswaiton'}), ('.pr', {'data-go': 'rfsgag'}),
        ('.sm7 .eq7', {'data-go': 'rfsmilk'}), ('.sm7 .lk7', {'data-go': 'rfsmilk'}), ('.eq7 figure:nth-of-type(1) img', {'data-slot': 'rfs-milk-img'}),
        ('.nx5', {'data-go': 'next3'}),
    ])
    personalize(sec, 'rfshome', {'before': [('2 of 3 signs. Getting close!', 'SIGNS_B'), ('Look for all three together, around 6 months.', 'SIGNS_S')]})
    return 'rfshome', sec, [('', css_text)]


FFOODS = [('A little creamy goodness.', 'Soft and full of healthy fats. Just mash a ripe avocado with a fork.'),
          ('Iron in every spoonful.', 'Stir iron-fortified baby oatmeal into his usual milk until smooth.'),
          ('Small, but mighty.', 'Full of iron and protein. Cook until very soft, then mash until smooth.')]

def ffhome_variant(n):
    """First foods main page (firstfoods_main), one template per food in the picker."""
    def build():
        soup, sec = section('firstfoods_main.html')
        css_text = styles(soup)
        for sel in ('.top3', '.pl3'): sec.select_one(sel).decompose()
        figs = sec.select('.sg figure'); figs[0].select_one('.tk7').decompose()  # Dec 9 (Yarden): no checkmark, nothing is being signed off; the chosen photo is highlighted instead
        css_text += '.sg figure .im{border-radius:16px;transition:box-shadow .15s}.sg figure.on .im{box-shadow:0 0 0 3px #fff,0 0 0 5.5px #8f2f5a!important}.sg figure:not(.on) .im img{opacity:.78}.sg figure.on figcaption{color:#8f2f5a!important;font-weight:750!important}'
        for i, f in enumerate(figs):
            f['class'] = [c for c in f.get('class', []) if c != 'on'] + (['on'] if i == n else [])
            f['data-ffood'] = str(i)
        hw = sec.select_one('.hw7'); hw.select_one('b').string = FFOODS[n][0]; hw.select_one('span').string = FFOODS[n][1]
        mark(sec, [
            ('.an6 a', {'data-go': 'foodlist'}), ('.c5:has(.ph3) .hd5', {'data-go': 'ffface'}), ('.c5:has(.ph3) .pr', {'data-go': 'ffhub'}),
            ('.c5:has(.gs) .hd5', {'data-go': 'ffamount'}), ('.rw:nth-of-type(1)', {'data-go': 'ffallergens'}), ('.rw:nth-of-type(2)', {'data-go': 'fftextures'}),
            ('.c5:not(:has(.ph3)):not(:has(.gs)) .pr', {'data-go': 'rfsgag'}), ('.hu5', {'data-go': 'recipes'}), ('.nx5', {'data-go': 'next4'}),
            ('.c5:has(.gs) .an6 a', {'data-go': 'ffday'}),  # Dec 11 (Yarden): under the milk line, like Meals' "His day of meals and milk"
        ])
        personalize(sec, f'ffhome_{n}', {})
        return f'ffhome_{n}', sec, [('', css_text)]
    return build

MEALTABS = [('ml-your-breakfast.jpg', 'Scrambled eggs on toast', 'ml-his-breakfast.jpg', 'Egg, toast, mashed berries'),
            ('ml-your-lunch.jpg', 'Chicken, rice and veggies', 'ml-his-lunch.jpg', 'Soft chicken and veggies'),
            ('ml-your-dinner.jpg', 'Pasta with meat sauce', 'ml-his-dinner.jpg', 'Soft pasta, crumbled meat')]

def mlhome_variant(n):
    """Meals main page (meals_main), one template per Breakfast / Lunch / Dinner tab."""
    def build():
        soup, sec = section('meals_main.html')
        css_text = styles(soup)
        for sel in ('.top3', '.pl3'): sec.select_one(sel).decompose()
        for i, d in enumerate(sec.select('.sw5 > div')):
            d['class'] = ['on'] if i == n else []; d['data-mtab'] = str(i)
        yi, yt, hi, ht = MEALTABS[n]
        figs = sec.select('.pl2 figure')
        figs[0].select_one('img')['src'] = 'assets/feeding_new/' + yi; figs[0].select_one('figcaption span').string = yt
        figs[1].select_one('img')['src'] = 'assets/feeding_new/' + hi; figs[1].select_one('figcaption span').string = ht
        mark(sec, [
            ('.lk8 a:nth-of-type(1)', {'data-go': 'mlideas'}), ('.lk8 a:nth-of-type(2)', {'data-go': 'mlallergens'}),
            ('.c5:has(.ph3) .hd5', {'data-go': 'mlfingers'}), ('.c5:has(.ph3) .pr', {'data-go': 'mlhub'}), ('.c5:has(.ph3) .an6 a', {'data-go': 'rfsgag'}),
            ('.c5:has(.gs) .hd5', {'data-go': 'mlamount'}), ('.c5:has(.gs) .an6 a', {'data-go': 'mlday'}), ('.hu5', {'data-go': 'mlone'}),
        ])
        personalize(sec, f'mlhome_{n}', {'before': [('Set his aside before', 'Set his portion aside before')]})
        return f'mlhome_{n}', sec, [('', css_text)]
    return build

# ---------------------------------------------------------------- subpages
TAPPABLE = ['hr', 'r3', 'r2', 'row', 't', 'call', 'cof', 'urg', 'gtkl']

CHEV_PATH = re.compile(r'M9 ?6l6 6-6 6|M9 ?5l7 7-7 7|M10 6l6 6-6 6')
def strip_dead_chevrons(sec):
    """A chevron promises a page. Rows and cards that don't open one (help cards, rows with no page behind them) lose it."""
    for svg in sec.find_all('svg'):
        if not CHEV_PATH.search(' '.join(x.get('d', '') for x in svg.find_all('path'))): continue
        if svg.find_parent(attrs={'data-go': True}) or svg.find_parent(attrs={'data-stage-btn': True}): continue
        if svg.find_parent(class_='lkr'): continue  # 'See all 59 foods' and friends get their data-go from marks, applied later (Yarden, Dec 9: add the chevron)
        svg.decompose()

def tap_target(sec, text):
    """The smallest tappable element (a, or a row class) whose text contains `text`."""
    best = None
    for el in sec.find_all(True):
        if el.name == 'a' or set(el.get('class', [])) & set(TAPPABLE):
            if text in el.get_text(' ', strip=True) and (best is None or len(el.get_text()) < len(best.get_text())):
                best = el
    if best is None: sys.exit(f'no tappable element with text: {text}')
    return best

CHEV = '<svg class="chev" style="width:18px;height:18px;stroke:#a8a1a6;fill:none;stroke-width:2.2;align-self:center;flex:none" viewbox="0 0 24 24"><path d="M9 6l6 6-6 6"></path></svg>'

def subpage(pid, file, links=None, only=None, fixes=None, drop=(), raw=(), chev=(), marks=(), src_fixes=()):
    """A subpage: the mock's section minus its own back bar (the app adds its header).
    links: {text in a row: go-key}. only: {text in a row: condition} rows shown only to some families.
    Help cards aren't tappable; every coffee strip opens 'food', unless links says otherwise."""
    def build():
        text = (SRC / file).read_text()
        for a, b in src_fixes:  # markup changes (an icon, say), applied to the mock before parsing
            assert a in text, f'{pid}: not in {file}: {a[:50]}'
            text = text.replace(a, b)
        soup = BeautifulSoup(text, 'lxml')
        sec = soup.select_one('section.wph') or soup.select_one('section')
        for sel in ('.nv', '.lab') + tuple(drop):
            for el in sec.select(sel): el.decompose()
        # Help cards aren't tappable (Yarden, Dec 5): the guidance one tap in was never designed. No chevron either.
        for el in sec.select('.call svg.chev'): el.decompose()
        for el in sec.select('.cof'):
            if 'coffee' in el.get_text(): el['data-go'] = 'food'
        for text in (chev or ()):  # rows the brief links that the mock drew without a chevron: add the standard one
            row = tap_target(sec, text)
            if row.div: row.div['style'] = 'flex:1'
            row.append(BeautifulSoup(CHEV, 'html.parser'))
        for text, key in (links or {}).items(): tap_target(sec, text)['data-go'] = key
        for text, cond in (only or {}).items(): tap_target(sec, text)['data-only'] = cond
        for i, el in enumerate(sec.select('.drops .dr')): el['data-stage-btn'] = str(i)
        strip_dead_chevrons(sec)
        for sel in raw:
            for el in sec.select(sel): el['data-raw'] = '1'
        for sel, attrs in marks:  # runtime hooks for interactive pages: [(css selector, {attr: value})]
            hits = sec.select(sel)
            if not hits: sys.exit(f'{pid}: selector found nothing: {sel}')
            for i, el in enumerate(hits):
                for k, v in attrs.items(): el[k] = v.replace('{i}', str(i))
        personalize(sec, pid, fixes or {})
        missed = [a for a, _ in (fixes or {}).get('before', []) if (pid, a) not in FIX_USED]
        if missed: sys.exit(f'{pid}: copy fix found nothing: {missed}')
        return pid, sec, [('', styles(soup))]
    build.__name__ = f'build_{pid}'
    return build

def deck(pid, file, links=None, only=None, fixes=None):
    """A swipe walkthrough. The mock file holds one section per step (card i, with card i+1 peeking).
    Build one page: the header and pills once, every step's card side by side in a swipeable track, the footer once."""
    def build():
        soup = BeautifulSoup((SRC / file).read_text(), 'lxml')
        secs = soup.select('section.wph')
        sec = secs[0]
        cards = [str(s2.select('.deck > .dk')[0]) for s2 in secs]
        track = sec.select_one('.deck'); track.clear(); track['data-deck'] = '1'
        for c in cards: track.append(BeautifulSoup(c, 'html.parser'))
        for el in sec.select('.nv'): el.decompose()
        for el in sec.select('.call svg.chev'): el.decompose()
        for i, el in enumerate(sec.select('.jump > span')):
            el['data-jump'] = str(i); el['class'] = [c for c in el.get('class', []) if c] or []
        for i, el in enumerate(sec.select('.seg > *')): el['data-seg'] = str(i)
        # Dec 11 (Yarden): the links under a walkthrough were loose cards that looked thrown in. They become
        # one rows card (the formula deck's endrows pattern), so every deck ends the same way.
        loose = [el for el in sec.find_all('div', class_='help2', recursive=False)]
        if loose:
            card = soup.new_tag('div', attrs={'class': 'mo endrows'})
            loose[0].insert_before(card)
            for el in loose:
                el.extract(); el['class'] = ['foot']; el.attrs.pop('style', None); card.append(el)
        for text, key in (links or {}).items(): tap_target(sec, text)['data-go'] = key
        for text, cond in (only or {}).items(): tap_target(sec, text)['data-only'] = cond
        strip_dead_chevrons(sec)
        personalize(sec, pid, fixes or {})
        missed = [a for a, _ in (fixes or {}).get('before', []) if (pid, a) not in FIX_USED]
        if missed: sys.exit(f'{pid}: copy fix found nothing: {missed}')
        return pid, sec, [('', styles(soup) + (ENDROWS_CSS if loose else ''))]
    build.__name__ = f'build_{pid}'
    return build

ENDROWS_CSS = ('.foot{display:flex;justify-content:space-between;align-items:center;gap:10px}.foot b{display:block;font-size:15px;color:#2a2430}'
               '.foot small{display:block;font-size:13.5px;color:#6d6570;margin-top:1px}.foot svg{width:18px;height:18px;flex:none;stroke:#a8a1a6;fill:none;stroke-width:2}'
               '.endrows{margin-top:18px;padding:2px 16px}.endrows .foot{margin:0;padding:14px 0;border-top:1px solid var(--line)}.endrows .foot:first-child{border-top:0}')

TAPPABLE.extend(['help2', 'foot', 'lnk', 'fl', 'lr2', 'rw', 'pr3', 'rl', 'lk6', 'lr', 'mlk', 'lk7', 'lk8', 'hrow'])
FEED_LINKS = {'Is he getting enough?': 'enough'}
DECKS = [
    deck('deck_feed', 'deck_feed.html', {'Is he getting enough?': 'enough', 'See it up close': 'latchdeck', 'Feeding hurts or not going smoothly?': 'challenges', 'How long should a feed take?': 'flnurse'}),
    deck('deck_latch', 'deck_latch.html', {'Not latching, or still pinching?': 'hurts'}),
    deck('deck_bottle', 'deck_bottle.html', {'Is he getting enough?': 'enough', 'Feed not going smoothly?': 'challenges', 'How long should a bottle take?': 'flbottle'}),
    deck('deck_bottle_bm', 'deck_bottle_bm.html', {'Is he getting enough?': 'enough', 'Feed not going smoothly?': 'challenges', 'How long should a bottle take?': 'flbottle'}),
    deck('deck_hand', 'deck_hand.html', {'Not getting much yet?': 'hurtshelp'}),
    deck('deck_pump', 'deck_pump.html', {'How to find your size': 'size', 'You’ve got milk! Now what?': 'bottles'}),
    deck('deck_pumpe', 'deck_pumpe.html', {'How to find your size': 'size', 'You’ve got milk! Now what?': 'bottles', 'How often should you pump?': 'ep'},
         fixes={'before': [('Normal after nursing.', 'Some sessions are smaller.')]}),
    deck('deck_formula', 'deck_formula.html', {'Which formula?': 'whichformula', 'Can I still use this bottle?': 'bottlekeep'}),
    deck('deck_formula_b', 'deck_formula_b.html', {'Which formula?': 'whichformula', 'Can I still use this bottle?': 'bottlekeep'}),
    deck('deck_formula_c', 'deck_formula_c.html', {'Which formula?': 'whichformula', 'Can I still use this bottle?': 'bottlekeep'}),
    deck('deck_formula_r', 'deck_formula_r.html', {'Which formula?': 'whichformula', 'Can I still use this bottle?': 'bottlekeep'}),
]

# Getting enough, Dec 11 (design-src/feeding-dec11/build_enough.py from Yarden's mocks): nursing, formula, pumping
ENOUGH3 = [subpage(f'enough3_{k}', f'enough3_{k}.html') for k in 'nfp']
ENOUGH = subpage('enough2', 'enough2.html', {'What to listen for': 'listen', 'How his weight changes': 'weight'},
    marks=[('.who2', {'data-slot': 'who'}), ('.duo2 .tl:nth-of-type(1) b', {'data-slot': 'wet'}), ('.duo2 .tl:nth-of-type(1) .mini3', {'data-slot': 'minis'}),
           ('.duo2 .tl:nth-of-type(2) b', {'data-slot': 'poops'}), ('.duo2 .tl:nth-of-type(2) .pc', {'data-slot': 'poopc'}),
           ('.scale .fill', {'data-slot': 'fill'}), ('.scale .kn', {'data-slot': 'knob'}), ('.sl > span', {'data-day': '{i}'})])
# The time tiles are gone from both storage pages (Yarden, Dec 6): they read as a second answer and looked tappable.
STORE = subpage('store', 'store.html', {'That creamy layer? Totally normal.': 'ready'}, drop=('.tri',),
    marks=[('.mad .ch', {'data-pick': '{i}'}), ('.res2 .big2', {'data-slot': 'big'}), ('.res2 > p', {'data-slot': 'line'}),
])
# Formula: "Can I still use this bottle?" was only ever a row; built on the breast milk checker's pattern (CDC formula storage).
STORE_F = subpage('store_f', 'store.html', drop=('.rows2', '.tri'), fixes={'before': [
        ('Storing breast milk', 'Storing formula'), ('Can I still use this milk?', 'Can I still use this bottle?'),
        ('You worked hard for those ounces. Let’s see how long they’ll keep.', 'Mixed formula doesn’t keep for long. Here’s how long you’ve got.'),
        ('My milk is ', 'This bottle is '), ('freshly pumped', 'freshly mixed'),
        ('Let’s save every little drop.', 'Less formula down the drain.'),
        ('Date every bag.', 'Date the tin.'), ('Use the oldest first. Future you will thank\xa0you.', 'Most are good for a month once opened. Check the\xa0label.'),
        ('Freeze small bags.', 'Make smaller bottles.'), ('2–4 oz at a time. You can always thaw\xa0more.', 'He can always have more. Leftovers can’t be\xa0saved.'),
        ('Trust the clock, not your nose. Old milk can still smell\xa0fine.', 'Never save leftovers for the next feed. Germs from his mouth grow in the\xa0bottle.')]},
    # "Make smaller bottles." gets the bottle icon (the snowflake was for freezing breast milk)
    src_fixes=[('<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>', '<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>')],
    marks=[('.mad .ch', {'data-pick': '{i}'}), ('.res2 .big2', {'data-slot': 'big'}), ('.res2 > p', {'data-slot': 'line'}),
])
SIZE = subpage('size', 'size.html', marks=[('.mad .ch', {'data-pick': '0'}), ('.ans .big2 em', {'data-slot': 'flange'}), ('svg.ring text', {'data-slot': 'ringtext'})])
# How much milk (Yarden, Dec 6): no pickers and no tiles. Ahead already knows his age and milk from onboarding,
# so the card just answers for him, under a small "Maya · 3 days old" label.
AMOUNT_MARKS = [('.res2', {'data-slot': 'res'}), ('.res2 .big2', {'data-slot': 'big'}), ('.res2 > p', {'data-slot': 'line'})]
AMOUNT_DROP = ('.mad', '.tri')
# "How much should she drink?" leaves "drink?" alone on line 2 for she/they; "How much per feed?" fits for everyone.
AMOUNT_FIX = {'before': [('How much should he drink?', 'How much per feed?')]}
AMOUNTS = [subpage('amount_f', 'amount_f.html', marks=AMOUNT_MARKS, drop=AMOUNT_DROP, fixes=AMOUNT_FIX), subpage('amount_b', 'amount_b.html', marks=AMOUNT_MARKS, drop=AMOUNT_DROP, fixes=AMOUNT_FIX),
           subpage('amount_b_combo', 'amount_b_combo.html', marks=AMOUNT_MARKS, drop=AMOUNT_DROP, fixes=AMOUNT_FIX)]

MILK_ROWS = {'cof': 'food'}
SUBPAGES = [
    # A day of feeds, Dec 11 (design-src/feeding-dec11, export_app.py): the toggle only changes the pink card; both states stay stacked so it keeps one height
    *[subpage(f'exday_{i}', f'exday2_{i}.html', marks=[('.lkr', {'data-go': 'amount'}), ('.sw3 > button', {'data-tab': 'exd:{i}'})]) for i in range(2)],
    # Dec 11 (Yarden's mock): a feed, start to finish as one scrolling page with a numbered rail (design-src/feeding-dec5/build_feed2.py).
    # Dec 11 evening (Yarden's two full-page mocks): a feed, start to finish, rebuilt (design-src/feeding-dec5/build_feed3.py).
    subpage('walk_nurse', 'walk_nurse.html', {'Other nursing positions': 'nholds', 'See a good latch up close': 'latchdeck', 'How long should a feed take?': 'flnurse', 'Feeding not going smoothly?': 'challenges'},
        marks=[('.jp > span', {'data-to': '{i}'}), ('.stp', {'data-step': '{i}'})]),
    *[subpage(n, n + '.html', {'How long should a bottle take?': 'flbottle', 'Feeding not going smoothly?': 'challenges'}, marks=[('.jp > span', {'data-to': '{i}'}), ('.stp', {'data-step': '{i}'})]) for n in ('walk_bottle_f', 'walk_bottle_bm')],
    subpage('nholds', 'nholds.html'),
    subpage('deck_feed2', 'deck_feed2.html', {'See a good latch up close': 'latchdeck', 'Still not quite right?': 'challenges',
        'How long should a feed take?': 'flnurse', 'Is he getting enough?': 'enough'},
        marks=[('.jp > span', {'data-to': '{i}'}), ('.stp', {'data-step': '{i}'})]),
    # A day of feeds, Dec 10 (design-src/feeding-dec10, export_v3.py): nursing and exclusively pumping versions; formula keeps exday_*
    *[subpage(f'dayn_{i}', f'dayn2_{i}.html', {'Make nursing more comfortable': 'hurts'}, marks=[('.sw3 > button', {'data-tab': 'exd:{i}'})]) for i in range(2)],
    *[subpage(f'dayp_{i}', f'dayp2_{i}.html', marks=[('.lkr', {'data-go': 'amount'}), ('.sw3 > button', {'data-tab': 'exd:{i}'})]) for i in range(2)],
    # Cluster feeding and waking to feed, Dec 11 (design-src/feeding-dec11/build_cw.py from Yarden's mocks); bottle families get cluster_b
    subpage('cluster', 'cluster2.html', marks=[('.lkr', {'data-go': 'enough'})]), subpage('cluster_b', 'cluster2_b.html', marks=[('.lkr', {'data-go': 'enough'})]),
    subpage('wake', 'wake2.html'),
    subpage('hub3_nb', 'hub3_nb.html', {
        'Spitting up': 'spitup', 'Gas or reflux': 'gas', 'Poop looks different': 'poop', 'Could it be a milk allergy?': 'allergy',
        'Pulling away or refusing': 'pullaway', 'Won’t take a bottle': 'bottlerefuse', 'Worried about weight gain': 'weight',
        'Need to top up with formula?': 'topup', 'Feeding hurts': 'hurts', 'Clogged duct?': 'clog',
        'Worried about your supply?': 'enough', 'Making too much milk?': 'toomuch'},
        only={'Won’t take a bottle': 'nurse', 'Need to top up with formula?': 'breastonly', 'Feeding hurts': 'breast',
              'Clogged duct?': 'breast', 'Worried about your supply?': 'breast', 'Making too much milk?': 'breast'},
        # QA Dec 6: "if they: Is very hard to wake" didn't read for they; trouble breathing is a 911 call (AAP).
        fixes={'before': [('Get help right away if he:', 'Get help right away if you see:'),
                          ('Is very hard to wake, or too sleepy to feed', 'Very hard to wake, or too sleepy to feed'),
                          ('Has trouble breathing', 'Trouble breathing. Call 911.'), ('Vomits green, or with force', 'Green vomit, or vomiting with force'),
                          ('Has a fever of 100.4°F or higher', 'A fever of 100.4°F or higher')]}),
    # Dec 12 (Yarden's mocks): Spitting up, Weight gain and Low supply rebuilt (design-src/feeding-dec12/build_worry.py).
    subpage('spitup', 'spit2.html', {'Fussy at feeds, too? See gas or reflux': 'gas'}),
    subpage('wt_n', 'wt2_n.html'), subpage('wt_b', 'wt2_b.html'),
    subpage('poop_n', 'poop2_n.html', {'Is he getting enough?': 'enough'}), subpage('poop_f', 'poop2_f.html', {'Is he getting enough?': 'enough'}),
    # Dec 9 (Yarden): Gassy or fussy became Gas or reflux (silent reflux too); arching and fast flow link through.
    # Dec 12 (Yarden's mocks): Gas or reflux and newborn Pulling away, nursing and bottle versions (design-src/feeding-dec12/build_tummy.py).
    subpage('gas_n', 'gas2_n.html', {'Help him swallow less air.': 'latch'}),
    subpage('gas_b', 'gas2_b.html', {'Help him swallow less air.': 'nipples'}),
    *[subpage(f'pa_{m}{i}', f'pa2_{m}_{i}.html', {**(({'Lean back a little': 'toomuch'} if m == 'n' else {'Try a slower nipple': 'nipples'}) if i == 1 else {}), 'Arching or squirming': 'gas'},
              marks=[('.t2seg > span', {'data-tab': 'pull:{i}'})]) for m in ('n', 'b') for i in range(3)],
    # Dec 9: which bottle, which nipple, and how to tell flow from shape (Mass General, Nationwide Children's, Pados 2016/2019).
    subpage('nip', 'nipples.html', {'Won’t take it at all?': 'bottlerefuse'}),
    # How long feeds take (Yarden, Dec 9): nursing by age, bottles by pace. Opened from the feed walkthroughs.
    subpage('fl_nurse', 'fl_nurse.html'),
    subpage('fl_bottle', 'fl_bottle.html', {'Taking forever?': 'nipples', 'Squirming or pulling off?': 'gas'}),
    subpage('tq2', 'tq2.html', {'See a deep latch, up close.': 'latch'}, fixes={'before': [('Soothe them between feeds.', 'Soothe sore nipples.')]}), subpage('tq8', 'tq8.html'), subpage('clog', 'clog.html', src_fixes=[('<div><b>Ask about ibuprofen.</b><span>It eases pain and swelling. Check with your doctor&nbsp;first.</span></div></div>', '<div><b>Ask about ibuprofen.</b><span>It eases pain and swelling. Check with your doctor&nbsp;first.</span></div></div><div class="r3"><span class="i" style="background:var(--t3)"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.9 2.9M15.5 15.5l2.9 2.9M5.6 18.4l2.9-2.9M15.5 8.5l2.9-2.9"/></svg></span><div><b>Ask about sunflower lecithin.</b><span>It makes milk less sticky, so it flows more&nbsp;easily.</span></div></div>')]),  # Yarden Dec 7: lecithin (Academy of Breastfeeding Medicine protocol 36; no dose in the app)
   
    subpage('tq3', 'tq3.html'), subpage('tq4', 'tq4.html', {'Been told to top up?': 'topup'}, only={'Been told to top up?': 'nurse'}),
    # Weight gain, Dec 8 designs: newborn dip chart (gr_nb) and Milk feeds percentile curve (gr_mf)
    subpage('gr_nb', 'gr_nb.html'),  # Dec 9: 'Been told to top up?' removed, the main page has it subpage('gr_mf', 'gr_mf.html', src_fixes=[('the biggest baby', 'the biggest ba\u200dby')]),  # zero-width joiner: the app's name swap would make it 'the biggest Leo'
    # Pulling away, Milk feeds: distraction first, newborn crying row dropped (Dec 8)
    subpage('tq1_mf', 'tq1_mf.html'), subpage('tq1_mf_b', 'tq1_mf.html', fixes={'before': [('Try leaning back, and', 'Lower the bottle and')]}), subpage('tq5', 'tq5.html'),
    subpage('tq6', 'tq6.html', src_fixes=[('<div class="r3"><span class="i" style="background:var(--t2)"><svg viewBox="0 0 24 24"><path d="M4 18l8-12 8 12"/><path d="M8 18h8"/></svg></span><div><b>Lean back to nurse.</b>', '<div class="r3"><span class="i" style="background:var(--t1)"><svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4" stroke-dasharray="2 2"/></svg></span><div><b>Try one side per feed.</b><span>A side left fuller tells your body to make less. Offer the other next&nbsp;time.</span></div></div><div class="r3"><span class="i" style="background:var(--t2)"><svg viewBox="0 0 24 24"><path d="M4 18l8-12 8 12"/><path d="M8 18h8"/></svg></span><div><b>Lean back to nurse.</b>')]),
    subpage('tq7', 'tq7.html'),  # (tq6 Dec 7: one side per feed, with why)
    # Your milk as a story (Dec 12, Yarden's mocks; design-src/feeding-dec12/build_milkstory.py writes the ms_* mocks).
    # Breast milk: 4 stages x nursing/pumping; formula: 3 stages. Drops switch stage (data-tab milk:i); [data-here] marks his stage.
    *[subpage(f'ms_{i}_{h}', f'ms_{i}_{h}.html') for i in range(4) for h in 'np'],
    *[subpage(f'ms_f{i}', f'ms_f{i}.html') for i in range(3)],
    # Vitamin D and Vitamin D & iron (Dec 12, Yarden's mocks; design-src/feeding-dec12/build_vit.py writes vd3_*, vdi3_*).
    *[subpage(f'vd3_{k}', f'vd3_{k}.html') for k in 'npf'], *[subpage(f'vdi3_{k}', f'vdi3_{k}.html') for k in 'bcf'],
    subpage('food', 'food.html'), subpage('ep', 'ep.html'), subpage('clean', 'clean.html'),
    subpage('ready2', 'ready2.html', {'Can I still use this milk?': 'store'}),
    subpage('bhub5_pump', 'bhub5_pump.html', {'Pump in comfort.': 'pumpdeck', 'Store it safely.': 'store', 'Get it ready.': 'ready',
        'Pick the right nipple.': 'nipples', 'Give him the bottle.': 'bottledeck', 'Wash up after.': 'clean', 'Ready to stop pumping?': 'wean'},
        src_fixes=[('</section>', '<a class="mlk" style="display:flex;justify-content:space-between;align-items:center;margin:18px 4px 0;font-size:15px;font-weight:650;color:#8f2f5a;text-decoration:none">Ready to stop pumping?<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round"><path d="M9 6l6 6-6 6"/></svg></a></section>')]),
    subpage('bhub5_formula', 'bhub5_formula.html', {'Check how much to make.': 'amount', 'Make a bottle.': 'formuladeck', 'Know how long it keeps.': 'bottlekeep', 'Pick the right nipple.': 'nipples',
        'Give him the bottle.': 'bottledeck', 'Wash up after.': 'clean'},
        # QA Dec 7: formula parents look here for "how much do I put in the bottle?" (Yarden asked to see it)
        src_fixes=[('<div class="st"><span class="n" style="background:var(--t2)"><svg viewBox="0 0 24 24"><path d="M4 10h10a5 5 0 0 1-10 0zM14 10l6-4"/></svg></span><div class="t"><div><b>Make a bottle.</b>',
                    '<div class="st"><span class="n" style="background:var(--t1)"><svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v3L8 9v11a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V9l-2-3V3M10 13h2M10 16h2"/></svg></span><div class="t"><div><b>Check how much to make.</b><span class="s">What to expect at his&nbsp;age.</span></div><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div></div>'
                    '<div class="st"><span class="n" style="background:var(--t2)"><svg viewBox="0 0 24 24"><path d="M4 10h10a5 5 0 0 1-10 0zM14 10l6-4"/></svg></span><div class="t"><div><b>Make a bottle.</b>')]),
    # Dec 9/11 (Yarden): topping up replaces the old combo bottle page (bhub9_combo, removed).
    subpage('topup', 'topup.html', raw=('h1',), links={'Do I need to pump, too?': 'pumpdeck'}),
]

# ---------------------------------------------------------------- Milk feeds (6 weeks to about 4 months)
HELP_FIX = [('Get help right away if he:', 'Get help right away if you see:'),
            ('Is very hard to wake, or too sleepy to feed', 'Very hard to wake, or too sleepy to feed'),
            ('Has trouble breathing', 'Trouble breathing. Call 911.'), ('Vomits green, or with force', 'Green vomit, or vomiting with force'),
            ('Has a fever of 100.4°F or higher', 'A fever of 100.4°F or higher')]
MILKFEEDS = [
    subpage('exmf_nurse', 'exmf_nurse.html'), subpage('exmf_bottle', 'exmf_bottle.html'),
    subpage('nt', 'nt.html', {'See how his sleep is changing': 'sleep'}),
    subpage('ntp', 'ntp.html'),  # Nights for exclusively pumping families: when to drop the night pump (Dec 10)
    subpage('hd_nurse', 'hd_nurse.html'), subpage('hd_bottle', 'hd_bottle.html'),
    # Rows read as topics, like the solids hubs ("Turning down food"), not questions (Yarden, Dec 9).
    subpage('hub3', 'hub3.html', {
        'Spitting up': 'spitup', 'Gas or reflux': 'gas', 'Poop looks different': 'poop', 'A possible milk allergy': 'allergy',
        'Pulling away or refusing': 'pullaway', 'Won’t take a bottle': 'bottlerefuse', 'Slow weight gain': 'weight',
        'Feeding hurts': 'hurts', 'A clogged duct': 'clog', 'Low milk supply': 'supply', 'Oversupply': 'toomuch', 'Weaning': 'wean'},
        only={'Won’t take a bottle': 'nurse', 'Feeding hurts': 'breast', 'A clogged duct': 'breast', 'Low milk supply': 'breast', 'Oversupply': 'breast', 'Weaning': 'nurse'},
        src_fixes=[('<b>Could it be a milk allergy?</b>', '<b>A possible milk allergy</b>'), ('<b>Worried about weight gain</b>', '<b>Slow weight gain</b>'),
                   ('<b>Clogged duct?</b>', '<b>A clogged duct</b>'), ('<b>Worried about your supply?</b>', '<b>Low milk supply</b>'),
                   ('<b>Making too much milk?</b>', '<b>Oversupply</b>'), ('<b>Ready to stop nursing?</b>', '<b>Weaning</b>')],
        fixes={'before': HELP_FIX}),
    subpage('fb', 'fb.html', {'Give it step by step.': 'bottledeck', 'Try again if he refuses.': 'bottlerefuse', 'Pump around his bottle time.': 'pumpdeck'}),
    # Read your baby: one page, three behaviors. The photo and the answer change with the choice (CTRL.ryb).
    subpage('ryb', 'ryb_away.html', raw=('.k',), marks=[('.rp img', {'data-slot': 'ryb-img'}), ('.bs > div', {'data-ryb': '{i}'}),
        ('.ra h3', {'data-slot': 'ryb-h'}), ('.ra p', {'data-slot': 'ryb-p'}), ('.dl', {'data-slot': 'ryb-done'})]),
    # Packing breast milk: how long you'll be out → about 1–1½ oz an hour (CTRL.pk). "A different amount of time?" had no page behind it.
    subpage('pk', 'pk_4.html', {'Milk storage & safety': 'store', 'His caregiver’s cheat sheet': 'cheat'}, drop=('.dif',),
        marks=[('.chs > span', {'data-hrs': '{i}'}), ('.ans .tx b', {'data-slot': 'oz'}), ('.ans .tx small', {'data-slot': 'ozs'}), ('.ans .bts', {'data-slot': 'bts'})]),
    # Packing formula: out for N hours, a bottle every M → bottles for the outing plus one spare (CTRL.pkf).
    subpage('pkf', 'pkfs_4.html', {'Making formula safely': 'formuladeck', 'His caregiver’s cheat sheet': 'cheat'},
        marks=[('.snt .ch2', {'data-pick': '{i}'}), ('.ans .tx b', {'data-slot': 'nb'}), ('.ans .tx small', {'data-slot': 'nbs'}), ('.ans .bts', {'data-slot': 'bts'})]),
    # Caregiver cheat sheet: the parent sets amount, interval and temperature; the rows follow (CTRL.cg).
    subpage('cg_bm', 'cg_bm.html', marks=[('.who', {'data-slot': 'who'}), ('.mad .ch', {'data-pick': '{i}'}), ('.sec .lr:nth-of-type(1)', {'data-warm': '1'}), ('.shr', {'data-share': '1'})], raw=('h1',)),
    # Worried about your supply (6 weeks+, Yarden Dec 7): what feels like low milk vs what tells you more, and what helps.
    subpage('sup_n', 'sup2_n.html', {'How to tell he’s getting enough': 'enough', 'Make feeds count': 'latch'}),
    subpage('sup_p', 'sup2_p.html', {'How to tell he’s getting enough': 'enough', 'Make each session count': 'size'}),
    subpage('cg_fm', 'cg_fm.html', marks=[('.who', {'data-slot': 'who'}), ('.mad .ch', {'data-pick': '{i}'}), ('.shr', {'data-share': '1'})], raw=('h1',)),
]

# Ready for solids (Dec 7 designs, see claude/ready-for-solids-brief.md). Pages with a picker are one template per choice;
# tapping a choice re-renders with the other template (data-tab, pick.<key>).
RFS = [subpage(f'rd_{i}', f'rd_{i}.html', marks=[('.tb3 > span', {'data-tab': 'rd:{i}'})]) for i in range(3)] + [
    subpage('setup', 'setup.html', {'Pick a small cup.': 'rfscups'}, raw=('.gtk',)),
    *[subpage(f'ways_{i}', f'ways_{i}.html', marks=[('.fch > span', {'data-tab': 'ways:{i}'}), ('.lkr', {'data-go': 'foodlist'})]) for i in range(4)],
    # Allergens: rfs_allergens2 (first-foods-brief, Dec 7), one template per allergen; "Peek ahead" opens that food in the food guide.
    *[subpage(f'al_{k}', f'rfs_al_{k}.html', marks=[('.alg > figure', {'data-tab': 'al:{i}'}), ('.lkr', {'data-go': 'srv' + food})]) for k, food in
      [('peanut', 'nutbutter'), ('egg', 'egg'), ('dairy', 'yogurt'), ('wheat', 'pasta'), ('soy', 'tofu'), ('fish', 'salmon'), ('shellfish', 'shrimp'), ('sesame', 'hummus'), ('treenuts', 'nutbutter')]],
    subpage('waiton', 'waiton.html', marks=[('.lkr', {'data-go': 'foodlist'})]), subpage('gag', 'gag.html'),
    *[subpage(f'rfsmilk_{i}', f'rfsmilk_{i}.html', marks=[('.ft3', {'data-tab': 'menu:{i}'})]) for i in range(3)],  # Dec 9: three tiles, tap to read; no amount card
    subpage('vdi_b', 'vitd_iron.html'), subpage('vdi_c', 'vitd_iron_combo.html'), subpage('vdi_f', 'vitd_iron_f.html'),
]

# First foods (Dec 7 designs, see claude/first-foods-brief.md)
FF = [
    subpage('ff_face', 'ff_face.html'),
    subpage('ff_amount', 'ff_amount.html', {'How milk and meals fit together': 'ffday'}), subpage('ff_amount_n', 'ff_amount_n.html', {'How milk and meals fit together': 'ffday'}),
    # Dec 8 (meals brief): textures by path. "Starting with Purées | Finger foods" switch; each path has its own 3 tabs.
    *[subpage(f'ff_lumps_{b}{i}', f'ff_lumps_{b}{i}.html', marks=[('.tb3 > span', {'data-tab': 'lumps:{i}'}), ('.sg > span', {'data-tab': 'lpath:{i}'}), ('.mlk', {'data-go': 'rfsgag'})]) for b in ('', 'blw_') for i in range(3)],
    *[subpage(f'ffal_{k}{t}', f'ff_al_{k}{t}.html', marks=[('.alg > figure', {'data-tab': 'ffal:{i}'})] + ([('.lkr', {'data-go': 'srv' + food})] if t else [('.altry', {'data-fftry': k})]))
      for k, food in [('peanut', 'nutbutter'), ('egg', 'egg'), ('dairy', 'yogurt'), ('wheat', 'pasta'), ('soy', 'tofu'), ('fish', 'salmon'), ('shellfish', 'shrimp'), ('sesame', 'hummus'), ('treenuts', 'nutbutter')]
      for t in ('', '_t')],
    subpage('ff_day', 'ff_day5.html'),
    # Weaning (weaning-and-recipes brief, Dec 9): pumping (Fewer pumps / Shorter pumps / Longer gaps) and nursing (Replace / Shorten a feed)
    *[subpage(f'wean_pump{i}', f'wean_pump{sfx}.html', marks=[('.wtb > span', {'data-tab': 'wpump:{i}'})]) for i, sfx in enumerate(['', '_s1', '_s2'])],
    *[subpage(f'wean_nurse{i}', f'wean_nurse{sfx}.html', marks=[('.wtb > span', {'data-tab': 'wnurse:{i}'})]) for i, sfx in enumerate(['', '_s1'])],
    # Recipes redesign (weaning-and-recipes brief): CSS shells; feedback-1130.js fills them from RECIPES
    subpage('rc_lib', 'rc_lib.html'), subpage('rc_page', 'rc_pancakes.html'),
    subpage('ff_milk', 'ff_milk.html'), subpage('ff_milk_n', 'ff_milk_n.html'),  # Less interested in milk? (Dec 8)
    subpage('ff_hub', 'ff_hub.html', marks=[('.hub .hr', {'data-go': 'ffhub{i}'})]),
    *[subpage(f'ff_{k}', f'ff_{k}.html') for k in ('refuse', 'teeth', 'sick', 'poop_firm', 'rash')],
    subpage('ff_poop_color', 'ff_poop_color.html', marks=[('.mlk', {'data-go': 'carepoop'})]),
]

ML = [
    subpage('ml_ideas', 'ml_ideas.html', marks=[('.tb4 > span', {'data-tab': 'idea:{i}'}), ('.cmpc .mlk', {'data-go': 'recipes'}), ('.wph > .mlk', {'data-go': 'rfsgag'})]),
    *[subpage(f'ml_fingers_{i}', f'ml_fingers_{i}.html', marks=[('.tb3 > span', {'data-tab': 'fing:{i}'})] + ([('.mlk', {'data-go': 'rfscups'})] if i == 2 else [])) for i in range(3)],
    subpage('ml_hub', 'ml_hub.html', marks=[('.hub .hr', {'data-go': 'mlhub{i}'})]),
    subpage('ml_throw', 'ml_throw.html', marks=[('.mlk', {'data-go': 'devsigns'})]),
    subpage('ml_milk', 'ml_milk.html'), subpage('ml_amount', 'ml_amount.html'), subpage('ml_day', 'ml_day.html'), subpage('ml_one', 'ml_one.html', {'Ready to stop? Here’s how': 'wean'}, src_fixes=[('<span>Keep going for as long as you both want.</span></div>', '<span>Keep going for as long as you both want.</span></div><a class="mlk">Ready to stop? Here’s how<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round"><path d="M9 6l6 6-6 6"/></svg></a>')]),
    # Nursing families: feeds, not ounces (Yarden, Dec 8)
    subpage('ml_milk_n', 'ml_milk_n.html'), subpage('ml_amount_n', 'ml_amount_n.html'), subpage('ml_day_n', 'ml_day_n.html'),
    *[subpage(f'mlal_{k}', f'ml_al_{k}.html', marks=[('.alg > figure', {'data-tab': 'mlal:{i}'}), ('.lkr', {'data-go': 'srv' + food})])
      for k, food in [('peanut', 'nutbutter'), ('egg', 'egg'), ('dairy', 'yogurt'), ('wheat', 'pasta'), ('soy', 'tofu'), ('fish', 'salmon'), ('shellfish', 'shrimp'), ('sesame', 'hummus'), ('treenuts', 'nutbutter')]],
    subpage('rfs_cups', 'rfs_cups.html'),
]

PAGES = [build_nbhome, build_mfhome, build_rfshome] + [ffhome_variant(n) for n in range(3)] + [mlhome_variant(n) for n in range(3)] + SUBPAGES + DECKS + [ENOUGH] + ENOUGH3 + [STORE, STORE_F, SIZE] + AMOUNTS + MILKFEEDS + RFS + FF + ML
RUNTIME_CLASSES = {'on'}  # classes the app toggles at runtime, so their rules are kept

# ---------------------------------------------------------------- write
KEEP_TOGETHER = {'nbhome': ('the difference?',)}
LEGACY_SHARED = set((ROOT / 'tools/feeding-v3/shared-v1.css').read_text().splitlines())

def main():
    built = []
    for fn in PAGES:
        pid, sec, css_blocks = fn()
        classes = set(c for el in sec.find_all(True) for c in el.get('class', [])) | RUNTIME_CLASSES
        tags = set(el.name for el in sec.find_all(True))
        for el in sec.find_all(True):
            if el.get('class'): el['class'] = [PFX + c for c in el['class']]
            # data-raw: the app's hubNameEverywhere leaves "baby" alone here (it skips .eyebrow-raw).
            if el.has_attr('data-raw'): el['class'] = el.get('class', []) + ['eyebrow-raw']; del el['data-raw']
        html = sec.decode_contents().strip()
        # No glued words (Yarden, Dec 7): no-break spaces become normal spaces, except between a number and its unit.
        html = re.sub(r'(?<!\d)\u00a0|\u00a0(?!(?:oz|hrs?|mm|°F|IU|ml|months?|weeks?|days?|minutes?|min)\b)', ' ', html)
        html = re.sub(r'(src=")assets/', r'\1assets/', html)
        # Lines Yarden chose to keep together anyway (Dec 7: only the Newborn main page headline)
        for t in KEEP_TOGETHER.get(pid, ()): html = html.replace(t, t.replace(' ', '\u00a0'))
        rules = []
        for state, text in css_blocks:
            for sel, body in css_rules(text):
                if used(sel, classes, tags): rules.append((state, sel, body))
        built.append((pid, html, rules))
    if VERB_ISSUES: sys.exit('Verbs after a pronoun need a hand fix (add them to the page fixes):\n  ' + '\n  '.join(VERB_ISSUES))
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
               # The app sizes every svg at 21px (layout.css). Undo that with the lowest specificity that still beats it,
               # so the mocks' own svg rules decide. "auto" lets an svg's width/height attributes set its size again.
               '#main :where(.fv3) svg{width:auto;height:auto}',
               '#main .fv3 [data-go],#main .fv3 [data-tod-btn]{cursor:pointer}',
               '#main .fv3 [data-go]:focus-visible,#main .fv3 [data-tod-btn]:focus-visible{outline:2px solid var(--fi);outline-offset:2px}']
    shared_done = set()
    for pid, _, rules in built:
        for s, sel, body in rules:
            if not s and count.get((s, sel, body), 0) > 1:
                if (sel, body) in shared_done: continue
                # Scoped to the pages that brought the rule, so it can't restyle another page that shares a class name
                # (QA Dec 7: Milk feeds' floating band icons moved the Newborn Day/Evening/Night icons).
                owners = ','.join(f'.fv3-{q}' for q, _, rs in built if (s, sel, body) in rs)
                wide = scope(sel, "#main .fv3")
                pre = "#main .fv3" if f'{wide}{{{body}}}' in LEGACY_SHARED else f"#main :is({owners})"
                shared_done.add((sel, body)); out_css.append(f'{scope(sel, pre)}{{{body}}}')
    for pid, _, rules in built:
        for s, sel, body in rules:
            if not s and count.get((s, sel, body), 0) > 1: continue
            pre = f'#main .fv3-{pid}{s}'
            sc = scope(sel, pre)
            if sc: out_css.append(f'{sc}{{{body}}}')
    for n, body in KEYFRAMES: out_css.append(f'@keyframes fv3-{n}{{{body}}}')
    out_css.append('@media (prefers-reduced-motion:reduce){#main .fv3 *{animation:none!important}}')
    OUT_CSS.write_text('\n'.join(out_css) + '\n')
    OUT_JS.write_text('/* Generated by tools/feeding-v3/gen.py from design-src/feeding-dec5. Do not edit by hand. */\n'
                      'window.FV3_TPL = ' + json.dumps({pid: html for pid, html, _ in built}, ensure_ascii=False, indent=0) + ';\n')
    print(f'{len(built)} page(s) → {OUT_JS.relative_to(ROOT)}, {OUT_CSS.relative_to(ROOT)} ({len(out_css)} rules)')

if __name__ == '__main__':
    main()
