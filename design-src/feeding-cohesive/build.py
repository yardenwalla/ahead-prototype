"""Builds the Feeding stage pages (Dec 18 "cohesive" redesign) from the approved mock sources in this folder.

  fdx.js / fdx-data.js   the renderer and the six stages, exactly as Yarden approved them in the mock
  fdx.css / fdx-extra.css the styles

Output: js/feeding-cohesive.js and css/feeding-cohesive.css. Run from the repo root:
  python3 design-src/feeding-cohesive/build.py

What the build adds on top of the mock:
  - pronouns: he/his/him in the copy become {s}/{p}/{o} tokens (with verb agreement), filled in for each baby;
  - links: every link, question bubble and row opens a real Feeding page (LINKS below);
  - personalization by feeding method and by day of life (the newborn numbers), from js/feed-v3.js;
  - the six stage tabs mark where the baby is now and open each stage.
"""
import re, pathlib

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent.parent

# Link text (as written in the mock) -> key in js/feed-v3.js's GO table.
LINKS = {
    # Newborn
    'Getting the hang of feeding him': 'feedwalk', 'Signs he’s getting enough': 'enough',
    'When feeding isn’t going smoothly': 'challenges', 'Spitting up?': 'spitup', 'Sore nipples?': 'hurts',
    'Too sleepy to feed?': 'challenges', 'Gassy or fussy?': 'gas', 'Pumping & bottles': 'bottles',
    'When feeding hurts': 'hurts', 'Bottles & formula': 'bottles', 'Topping up with formula': 'bottles', 'When feeding is hard': 'challenges',
    'See what a day looks like': 'day', 'Meet cluster feeding': 'cluster', 'When to wake him': 'wake', 'A little extra vitamin D.': 'vitd',
    # Milk feeds
    'A day of feeds': 'mfday', 'How much milk does he need?': 'amount', 'How his night feeds change': 'nights',
    'Distracted, fussy or refusing milk': 'ryb', 'His first bottle': 'mfa', 'Getting ready for time apart': 'mftime',
    # Ready for solids
    'How to tell he’s ready': 'rfsready', 'Fitting food into his day': 'rfsmilk', 'Peanut, egg & other allergens': 'rfsallergens',
    'Foods to wait on': 'rfswaiton', 'Gagging or choking?': 'rfsgag',
    # First foods
    'Find something to try': 'foodlist', 'From kitchen to high chair': 'rfsways', 'Water & his first cup': 'rfscups',
    'How to read his cues': 'ffface', 'Wait, that’s all he ate?': 'ffamount', 'How to introduce & combine foods': 'combine',
    'Introducing allergens safely': 'ffallergens',
    # Learning to eat
    'Getting beyond smooth purées': 'fftextures', 'Finger foods, spoons & cups': 'mlfingers', 'Gagging vs. choking': 'rfsgag',
    'Building up to more meals': 'ffday', 'Choking first aid': 'rfsgag',
    # Family meals
    'Family meal ideas': 'mlideas', 'How to make his portion safe': 'rfswaiton', 'His day of meals & milk': 'mlday',
    'Balancing his milk & meals': 'mlamount', 'All milk, no meals?': 'mlmilk', 'Less interested in milk?': 'ffmilk',
    'Barely touched his dinner?': 'mlamount', 'Milk, cups & meals at one': 'mlone',
}

# he/his/him -> tokens. Verbs after "he" get both forms so "they" reads right.
PRON = [
    (r'\bis he\b', '{is|is} {s}'), (r'\bIs he\b', '{Are|Is} {s}'), (r'\bdoes he need\b', '{does} {s} need'),
    (r'\bhe (cries|sleeps|learns|knows|needs|turns|gets|holds)\b', lambda m: '{s} {%s|%s}' % (
        {'cries': 'cry'}.get(m.group(1), m.group(1)[:-1]), m.group(1))),
    (r'\bHe has\b', '{S} {has}'),
    (r'\bhe grows\b', '{s} {grow|grows}'), (r'\bHe (wants|likes|seems|pulls)\b', lambda m: '{S} {%s|%s}' % (m.group(1)[:-1], m.group(1))), (r'\bthen pulls away\b', 'then {pull|pulls} away'), (r'\bhe pulls away\b', '{s} {pull|pulls} away'), (r'\bDoes he\b', '{Do|Does} {s}'), (r'\bhe (likes|seems|spits|wants|takes|stops|starts|tires|feeds)\b', lambda m: '{s} {%s|%s}' % (m.group(1)[:-1], m.group(1))), (r'\bhe drinks\b', '{s} {drink|drinks}'), (r'\bhe swallows\b', '{s} {swallow|swallows}'), (r'\bHe doesn’t\b', '{S} {don’t|doesn’t}'), (r'\bhe doesn’t\b', '{s} {don’t|doesn’t}'),
    (r'\bHe’s\b', '{S’s}'), (r'\bhe’s\b', '{s’s}'), (r'\bHe\b', '{S}'), (r'\bhe\b', '{s}'),
    (r'\bHis\b', '{P}'), (r'\bhis\b', '{p}'), (r'\bhimself\b', '{r}'), (r'\bhim\b', '{o}'),
]
# "is he getting" reads "are they getting"; fix the one lowercase case above.
PRON[0] = (r'\bis he\b', '{are|is} {s}')


def pronouns(text):
    def fix(m):
        q, body = m.group(1), m.group(2)
        if re.search(r'\.(jpg|png)$', body) or body.startswith(('assets/', 'object-position')):
            return m.group(0)
        for pat, rep in PRON:
            body = re.sub(pat, rep, body)
        return q + body + q
    # Only inside string literals: '…' and `…` (the TOD markup), never file names.
    return re.sub(r"(')((?:[^'\\\n]|\\.)*)'", fix, text)


def links(text):
    # [['Text']] -> [['Text','key']] for links; bubbles [icon,'Text'] -> [icon,'Text','key']; rows likewise.
    for t, k in sorted(LINKS.items(), key=lambda x: -len(x[0])):
        text = text.replace("['%s']" % t, "['%s','%s']" % (t, k))
        text = re.sub(r"(\['[a-z]+','%s')(\])" % re.escape(t), r"\1,'%s'\2" % k, text)
        text = re.sub(r"(\['[a-z]+','%s','[^']*')(\])" % re.escape(t), r"\1,'%s'\2" % k, text)
    return text


data = (HERE / 'fdx-data.js').read_text()
data = links(data)
data = re.sub(r"link:'([^']+)'", lambda m: "link:'%s',linkGo:'%s'" % (m.group(1), LINKS[m.group(1)]), data)
# TOD answers and the picks: give their links real taps.
for t, k in LINKS.items():
    data = data.replace('<a class="tl">%s <i>›</i></a>' % t, '<a class="tl" data-go="%s">%s <i>›</i></a>' % (k, t))
data = pronouns(data)
# The day/evening/night card and the picker lines are markup and JSON, not '…' strings: tokens there too.
a, b = data.find('const TOD'), data.find('window.FDX_STAGES')
mid = data[a:b]
for pat, rep in PRON:
    mid = re.sub(pat, rep, mid)
data = data[:a] + mid + data[b:]
# Newborn: the day label and numbers come from js/feed-v3.js (by day of life and feeding method).
data = data.replace("p:'What to look for today · Day 6'", "p:'@daylabel'")

js = (HERE / 'fdx.js').read_text()
# Subpage: "A feed, start to finish" (nursing), Dec 18. Pronoun tokens over the whole file (no file names hold he/his/him).
walk = (HERE / 'feed-walk.js').read_text() + '\n' + (HERE / 'feed-subs.js').read_text() + '\n' + (HERE / 'feed-subs2.js').read_text() + '\n' + (HERE / 'feed-pump.js').read_text() + '\n' + (HERE / 'feed-subs3.js').read_text() + '\n' + (HERE / 'feed-subs4.js').read_text() + '\n' + (HERE / 'feed-subs5.js').read_text()
for pat, rep in PRON:
    walk = re.sub(pat, rep, walk)
data = data + '\n' + walk
APP = (HERE / 'app.js').read_text()

out = ('/* Ahead · Feeding stage pages, Dec 18 ("cohesive" redesign, to sit with Sleep, Health, Childcare and Development).\n'
       '   GENERATED by design-src/feeding-cohesive/build.py from the approved mock. Edit the sources there, then rebuild.\n'
       '   Six stages: Newborn, Milk feeds, Ready for solids, First foods, Learning to eat, Family meals.\n'
       '   window.__fdxOld = true brings back the Dec 7–15 pages (js/feed-v3.js). */\n'
       + js + '\n' + data + '\n' + APP)
(ROOT / 'js/feeding-cohesive.js').write_text(out)

css = (HERE / 'fdx.css').read_text() + (HERE / 'fdx-extra.css').read_text() + (HERE / 'feed-walk.css').read_text() + (HERE / 'feed-subs.css').read_text() + (HERE / 'feed-subs4.css').read_text()
css = css.replace('#main .st-pills,#main .hub-page:has(.fdx)>.hub-foot{display:none!important}',
                  '#main .hub-page:has(.fdx) .hub-stagebar,#main .hub-page:has(.fdx)>.st-pills,#main .hub-page:has(.fdx)>.hub-foot{display:none!important}')
(ROOT / 'css/feeding-cohesive.css').write_text('/* GENERATED by design-src/feeding-cohesive/build.py. */\n' + css)
print('built', len(out), 'bytes js,', len(css), 'bytes css')
