#!/usr/bin/env python3
"""Export the approved Outings mocks (Dec 16) into the prototype: page bodies (with age versions), scoped CSS.
Run after `python3 build_oa.py` (peach, MOCKAGE=6), which writes site/<page>.raw.html with every age version in it."""
import re, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
SITE = HERE + '/site'
REPO = '/home/claude/yardenwalla/ahead-prototype'
C = 'Out and about'
PAGES = {'s0': 'main', 'errands': 'town', 'road': 'road', 'fly': 'fly', 'away': 'away', 'abroad': 'abroad', 'water': 'water',
         'hot': 'hot', 'cold': 'cold', 'ofeed-nursing': 'feed-nursing', 'ofeed-pumping': 'feed-pumping', 'ofeed-formula': 'feed-formula'}
D = lambda a: f"openPage('chg:{C}:d:{a}')"
LINK = {
 # main
 'His everyday diaper bag': D('bag'), 'Feeding away from home': D('ofeed'), 'Trip packing list': 'oaTripOpen()',
 'Your gear': D('gear'), 'Hot and cold days': D('weather'),
 # places
 'Feeding on the go': D('ofeed'),
 'Seats, bassinets &amp; car-seat labels': D('fly-more'), 'Milk &amp; baby gear at security': D('fly-more') + ";oaPhase('fly',1)",
 'New time zones and sleep': "openPage('chg:Sleep:d:away')", 'Advice for where you’re going': D('abroad-more'),
 'What to pack for the water': D('water-more'), 'Sun protection by age': "openPage('chg:Daily rhythm:d:sun')",
 'Preparing his formula safely': "openPage('chg:Feeding:mock:formula')",
}
TILES = {'Around town': 'errands', 'Road trips': 'road', 'Flying': 'fly', 'Staying away': 'away', 'Going abroad': 'abroad', 'Pool or beach': 'water'}
TABS = {'Nursing': 'ofeed-nursing', 'Pumping': 'ofeed-pumping', 'Formula': 'ofeed-formula', 'Hot days': 'hot', 'Cold days': 'cold'}
NEXT = {'road': D('away'), 'fly': D('away'), 'water': D('hot')}
used = set()

def pron(html):
    def fix(txt):
        R = [(r"\bHe’s\b", "{S’s}"), (r"\bhe’s\b", "{s’s}"), (r"\bhe’ll\b", "{s}’ll"), (r"\bhimself\b", "{r}"), (r"\bHe\b", "{S}"), (r"\bhe\b", "{s}"),
             (r"\bHis\b", "{P}"), (r"\bhis\b", "{p}"), (r"\bhim\b", "{o}")]
        for a, b in R: txt = re.sub(a, b, txt)
        return txt.replace('Theo', 'Maya')
    return re.sub(r'>([^<]+)<', lambda m: '>' + fix(m.group(1)) + '<', html)

def links(h, key):
    def L(m):
        inner = m.group(1); lab = re.search(r'<span>(.*?)</span>', inner).group(1); used.add(lab)
        return f'<button class="link" onclick="{LINK[lab]}">{inner}</button>'
    h = re.sub(r'<div class="link">(.*?)</div>', L, h, flags=re.S)
    def R(m):
        inner = m.group(1); lab = re.search(r'<b>(.*?)</b>', inner).group(1)
        if lab not in LINK: return m.group(0)
        used.add(lab); return f'<button class="r" onclick="{LINK[lab]}">{inner}</button>'
    h = re.sub(r'<div class="r">((?:(?!<div class="r">).)*?<b class="chev">›</b>)</div>', R, h, flags=re.S)
    def T(m):
        inner = m.group(1); lab = re.search(r'<b>(.*?)</b>', inner).group(1); used.add(lab)
        return f'<button class="dt" onclick="{D(TILES[lab])}">{inner}</button>'
    h = re.sub(r'<div>(<span class="tile".*?</b>)</div>', T, h, flags=re.S)
    h = re.sub(r'<a class="next">(.*?)</a>', lambda m: f'<button class="next" onclick="{NEXT[key]}">{m.group(1)}</button>', h, flags=re.S)
    h = h.replace('<div class="explore">Explore other outings ›</div>', f'<button class="explore" onclick="openPage(\'chg:{C}:s:0\')">Explore other outings ›</button>')
    h = h.replace('<button class="prompt" aria-pressed="false">', '<button class="prompt" aria-pressed="false" onclick="this.setAttribute(\'aria-pressed\',this.getAttribute(\'aria-pressed\')!==\'true\')">')
    return h

def tabs(header):
    m = re.search(r'<nav class="tabs">(.*?)</nav>', header, flags=re.S)
    if not m: return ''
    out = []
    for cls, lab in re.findall(r'<a class="([^"]*)">(.*?)</a>', m.group(1)):
        on = 'active' in cls
        out.append(f'<a role="button" tabindex="0" class="{"active" if on else ""}" onclick="{D(TABS[lab])}"{" aria-current=\"page\"" if on else ""}>{lab}</a>')
    return f'<nav class="tabs" aria-label="Choose one">{"".join(out)}</nav>'

data = {}
for key, f in PAGES.items():
    t = open(f'{SITE}/{f}.raw.html').read()
    header, body = t.split('</header>', 1)
    body = body.replace('src="img/', 'src="assets/outings/')
    data[key] = pron(tabs(header) + links(body, key))
print('unused labels:', set(LINK) - used, '| tiles:', set(TILES) - used)
open(f'{REPO}/js/outings-cohesive-data.js', 'w').write('/* Ahead · Outings and travel, Dec 16: page bodies generated from the approved mocks (design-src/outings-cohesive). Edit copy there, then re-export. <!--Aa:lo-hi--> marks a line for an age range. */\nwindow.OAX_DATA=' + json.dumps(data, ensure_ascii=False) + ';\n')
css = re.search(r'<style>(.*?)</style>', open(f'{SITE}/main.html').read(), flags=re.S).group(1)
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
out = []
for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', css):
    sel, body = m.group(1).strip(), m.group(2)
    if sel.startswith('@'): continue
    parts = []
    for s in sel.split(','):
        s = s.strip()
        if s in ('html', 'body', '.phone', 'html,body'): continue
        if s in (':root', 'body'): parts.append('#main .oax'); continue
        if s == '*': parts.append('#main .oax,#main .oax *'); continue
        parts.append('#main .oax ' + s)
    if parts: out.append(','.join(parts) + '{' + body + '}')
open(f'{REPO}/css/outings-cohesive.css', 'w').write('/* Ahead · Outings and travel, Dec 16: the approved mock styles, scoped to .oax */\n' + '\n'.join(out) + '\n')
print('ok', len(json.dumps(data)))
