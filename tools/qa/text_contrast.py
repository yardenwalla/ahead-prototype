"""Ahead text contrast (Dec 18): darken any dark-on-light text color that can't reach WCAG AA (4.5:1)
on the app's lighter tinted cards. Light text colors (white on dark fills) are left alone.

Usage: python3 tools/qa/text_contrast.py FILE...   (rewrites `color:` values in place)
"""
import re, sys, colorsys

TINT = (0xef, 0xe8, 0xde)   # a typical light tinted card; white and cream backgrounds are easier
TARGET = 4.6


def lum(c):
    def f(x):
        x /= 255
        return x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4
    r, g, b = c
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


def fix(hexc):
    c = tuple(int(hexc[i:i + 2], 16) for i in (0, 2, 4))
    if lum(c) > 0.35 or ratio(c, TINT) >= TARGET:   # light text, or already fine
        return hexc
    h, l, s = colorsys.rgb_to_hls(*[x / 255 for x in c])
    while l > 0 and ratio(tuple(round(x * 255) for x in colorsys.hls_to_rgb(h, l, s)), TINT) < TARGET:
        l -= 0.01
    return '%02x%02x%02x' % tuple(round(x * 255) for x in colorsys.hls_to_rgb(h, max(l, 0), s))


def run(text):
    def rep(m):
        prop, hx = m.group(1), m.group(2)
        if len(hx) == 3: hx = ''.join(ch * 2 for ch in hx)
        new = fix(hx.lower())
        return m.group(1) + '#' + new if new != hx.lower() else m.group(0)
    return re.sub(r'((?<![-\w])color:\s*)#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b', rep, text)


if __name__ == '__main__':
    for f in sys.argv[1:]:
        s = open(f).read(); t = run(s)
        if t != s: open(f, 'w').write(t); print('darkened text colors in', f)
