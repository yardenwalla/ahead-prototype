#!/usr/bin/env python3
"""Export the approved Childcare mocks (Dec 16) into the prototype: page bodies, scoped CSS and images."""
import re, json, os, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
SITE = HERE + '/site'
REPO = '/home/claude/yardenwalla/ahead-prototype'
PAGES = {'s0': 'find-care', 's1': 'get-ready', 's2': 'settle-in', 'center': 'daycare-center', 'nanny': 'nanny', 'home': 'home-daycare',
         'family': 'family-care', 'sitter': 'babysitter', 'share': 'nanny-share'}
D = lambda a: f"openPage('chg:Childcare:d:{a}')"
LINK = {
 # Find care
 'Not sure which fits? Take the quick quiz': D('fit'), 'Compare your options': D('compare'), 'Ways to help pay for care': D('pay') + ";openAt('There may be')",
 'When to start looking': D('plan'), 'Your shortlist': D('ph-shortlist'),
 'Daycare center ›': D('center'), 'Home daycare ›': D('home'), 'Nanny ›': D('nanny'), 'Family care ›': D('family'),
 'Just need an extra pair of hands?': D('help'),
 # Get ready
 'Make his care card': D('card'), 'What to pack or set out': D('ready'), 'Your countdown': D('ready'), 'Who’s your backup?': D('backup'),
 # Settle in
 'What’s worth speaking up about': D('start'), 'When to act right away': D('start'), 'When care falls through': D('backup'), 'Update his care card': D('card'),
 # Kinds of care
 'When and where to start looking': D('plan'), 'Tour questions &amp; what to listen for': D('hire-center'), 'Before you sign': D('hire-center'),
 'Where to find a nanny': D('hire-nanny'), 'Interview questions &amp; good answers': D('hire-nanny'), 'Hiring &amp; paying a nanny': D('pay'),
 'Check licensing &amp; inspections': D('hire-home'), 'Questions &amp; what to listen for': D('hire-home'), 'Your home daycare checklist': D('hire-home'),
 'Talk through safety and routines': D('hire-family'), 'Ways to talk it through': D('hire-family'),
 'Where to find a sitter': D('hire-sitter'), 'Babysitter questions &amp; good answers': D('hire-sitter'),
 'Where to find a share family': D('share'), 'Share questions &amp; good answers': D('share'),
}
SAVE = {'center': 'center', 'nanny': 'nanny', 'home': 'home', 'sitter': 'sitter', 'share': 'nanny'}
NEXT = {'s0': "openPage('chg:Childcare:s:1')", 's1': "openPage('chg:Childcare:s:2')", 'center': D('home'), 'nanny': D('share')}
used = set()

def pron(html):
    def fix(txt):
        R = [(r"\bHe’s\b", "{S’s}"), (r"\bhe’s\b", "{s’s}"), (r"\bhimself\b", "{r}"), (r"\bHe\b", "{S}"), (r"\bhe\b", "{s}"),
             (r"\bHis\b", "{P}"), (r"\bhis\b", "{p}"), (r"\bhim\b", "{o}")]
        for a, b in R: txt = re.sub(a, b, txt)
        return txt.replace('Theo', 'Maya')
    return re.sub(r'>([^<]+)<', lambda m: '>' + fix(m.group(1)) + '<', html)

def links(h, key):
    def L(m):
        inner = m.group(1); lab = re.search(r'<span>(.*?)</span>', inner).group(1); used.add(lab)
        return f'<button class="link" onclick="{LINK[lab]}">{inner}</button>'
    h = re.sub(r'<div class="link">(.*?)</div>', L, h, flags=re.S)
    def T(m):
        inner = m.group(1); lab = re.search(r'<b>(.*?)</b>', inner).group(1); used.add(lab)
        return f'<button class="t" onclick="{LINK[lab]}">{inner}</button>'
    h = re.sub(r'<div class="t">(.*?)</div>', T, h, flags=re.S)
    def R(m):
        inner = m.group(1); lab = re.search(r'<b>(.*?)</b>', inner).group(1)
        if lab not in LINK: return m.group(0)   # the example update rows don't open anything
        used.add(lab); return f'<button class="r" onclick="{LINK[lab]}">{inner}</button>'
    h = re.sub(r'<div class="r">((?:(?!<div class="r">).)*?<b class="chev">›</b>)</div>', R, h, flags=re.S)
    def X(m):
        inner = m.group(1); lab = re.search(r'<b>(.*?)</b>', inner).group(1); used.add(lab)
        return f'<button class="xrow" onclick="{LINK[lab]}">{inner}</button>'
    h = re.sub(r'<div class="xrow">(.*?<b class="chev">›</b>)</div>', X, h, flags=re.S)
    # Next card, shortlist button and Explore link: the app decides these (stage, what's chosen), so mark their places.
    h = re.sub(r'<a class="next">(.*?)</a>', lambda m: f'<button class="next" onclick="{NEXT[key]}">{m.group(1)}</button>' if key in NEXT else '', h, flags=re.S)
    h = re.sub(r'<button class="complete">(.*?)</button>', lambda m: '@@ACTION@@' if key in ('s0', 's1') else f'@@SHORT@@<button class="complete" onclick="{D("cand-" + SAVE[key] + "-new")}">{m.group(1)}</button>', h)
    h = h.replace('<div class="explore">Explore other care options ›</div>', '<button class="explore" onclick="openPage(\'chg:Childcare:s:0\')">Explore other care options ›</button>')
    h = h.replace('<button class="prompt" aria-pressed="false">', '<button class="prompt" aria-pressed="false" onclick="this.setAttribute(\'aria-pressed\',this.getAttribute(\'aria-pressed\')!==\'true\')">')
    return h

data = {}
for key, f in PAGES.items():
    t = open(f'{SITE}/{f}.html').read()
    body = t.split('</header>', 1)[1].split('</main>')[0].replace('src="img/', 'src="assets/childcare/cohesive/')
    data[key] = pron(links(body, key))
missing = set(LINK) - used
print('unused labels:', missing)
os.makedirs(f'{REPO}/assets/childcare/cohesive', exist_ok=True)
for fn in os.listdir(f'{SITE}/img'): shutil.copy(f'{SITE}/img/{fn}', f'{REPO}/assets/childcare/cohesive/{fn}')
open(f'{REPO}/js/childcare-cohesive-data.js', 'w').write('/* Ahead · Childcare, Dec 16: page bodies generated from the approved mocks (design-src/childcare-cohesive). Edit copy there, then re-export. */\nwindow.CCX_DATA=' + json.dumps(data, ensure_ascii=False) + ';\n')
css = re.search(r'<style>(.*?)</style>', open(f'{SITE}/find-care.html').read(), flags=re.S).group(1)
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
out = []
for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', css):
    sel, body = m.group(1).strip(), m.group(2)
    if sel.startswith('@'): continue
    parts = []
    for s in sel.split(','):
        s = s.strip()
        if s in ('html', 'body', '.phone', 'html,body'): continue
        if s in (':root', 'body'): parts.append('#main .ccx'); continue
        if s == '*': parts.append('#main .ccx,#main .ccx *'); continue
        parts.append('#main .ccx ' + s)
    if parts: out.append(','.join(parts) + '{' + body + '}')
open(f'{REPO}/css/childcare-cohesive.css', 'w').write('/* Ahead · Childcare, Dec 16: the approved mock styles, scoped to .ccx */\n' + '\n'.join(out) + '\n')
print('ok', len(json.dumps(data)))
