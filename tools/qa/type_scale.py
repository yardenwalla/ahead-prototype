"""Ahead type scale (Dec 18, Yarden: mobile best practice, nobody should have to squint).

Maps every font size in the app's stylesheets onto one scale, based on iOS and Android guidance
(reading text 16px, secondary text 14-15px, nothing under 13px except all-caps labels at 12.5px):

  labels (all caps / letter-spaced): 12.5 · 13
  small text:   13 · 13.5 · 14 · 15
  body:         16 · 17
  titles:       18 · 20 · 22 · 24 · 28 · 32

Usage: python3 tools/qa/type_scale.py FILE... (rewrites the files in place; run once per file).
Each declaration block is mapped on its own: a block with letter-spacing or uppercase is a label.
"""
import re, sys

BODY = [(11.5, 13), (12, 13.5), (12.5, 14), (13, 14), (13.5, 15), (14, 16), (14.5, 16), (15, 16), (15.5, 17), (16, 17),
        (16.5, 18), (17, 18), (17.5, 18), (18, 20), (18.5, 20), (19, 20), (19.5, 20), (20, 22), (21, 22), (22, 24), (23, 24),
        (24, 24), (27, 28), (28, 28), (31, 32)]
LABEL = [(12.5, 12.5), (13, 13), (13.5, 13.5)]


def step(px, label):
    table = LABEL if label else BODY
    if label and px > 13.5: table = BODY
    for top, to in table:
        if px <= top: return to
    return px


def remap_block(block):
    label = bool(re.search(r'letter-spacing|text-transform:\s*uppercase', block))
    def fs(m): return m.group(1) + fmt(step(float(m.group(2)), label)) + 'px'
    def font(m):  # font: [style] [weight] SIZEpx[/lh] family
        return m.group(1) + fmt(step(float(m.group(2)), label)) + 'px'
    block = re.sub(r'(font-size:\s*)(\d+(?:\.\d+)?)px', fs, block)
    block = re.sub(r'(font:\s*(?:[a-z-]+\s+)?(?:\d{3}\s+)?)(\d+(?:\.\d+)?)px', font, block)
    return block


def fmt(x): return ('%g' % x)


def remap(css):
    return re.sub(r'\{[^{}]*\}', lambda m: remap_block(m.group(0)), css)


if __name__ == '__main__':
    for f in sys.argv[1:]:
        s = open(f).read(); t = remap(s)
        if t != s: open(f, 'w').write(t); print('rescaled', f)
