INK='#9a7482'
def body(inner):
    return f'''<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M24 10 C18 26 16 52 18 74 C20 98 42 104 60 104 C78 104 100 98 102 74 C104 52 102 26 96 10" fill="#f6eef0" stroke="#cdb3bc" stroke-width="2"/>
<path d="M30 92 C24 92 24 84 32 84 L70 84 C80 84 80 76 72 74" stroke="#cfa9b6" stroke-width="8"/>
<path d="M34 92 L86 92" stroke="#cfa9b6" stroke-width="8"/>
<path d="M55 4 L55 26 C55 32 50 34 46 38" stroke="{INK}" stroke-width="8"/>
<path d="M46 38 C40 46 42 62 54 68 C66 74 84 70 88 56 C92 42 80 30 66 32 C60 33 56 36 52 40" fill="#efd9de" stroke="{INK}" stroke-width="2.4"/>
{inner}</svg>'''
gas=body('''<g fill="#fff" stroke="#8f4a68" stroke-width="2"><circle cx="70" cy="46" r="6.5"/><circle cx="58" cy="56" r="4.5"/><circle cx="79" cy="59" r="3.8"/><circle cx="44" cy="88" r="2.8" stroke-width="1.6"/><circle cx="64" cy="92" r="2.4" stroke-width="1.6"/></g>''')
reflux=body('''<clipPath id="st"><path d="M46 38 C40 46 42 62 54 68 C66 74 84 70 88 56 C92 42 80 30 66 32 C60 33 56 36 52 40"/></clipPath>
<rect x="30" y="52" width="70" height="30" fill="#f1dc9f" clip-path="url(#st)"/>
<path d="M46 38 C40 46 42 62 54 68 C66 74 84 70 88 56 C92 42 80 30 66 32 C60 33 56 36 52 40" stroke="#9a7482" stroke-width="2.4"/>
<path d="M62 58 C60 46 56 40 55 30 L55 12" stroke="#c99a3c" stroke-width="3.4"/><path d="M49.5 17 L55 10 L60.5 17" stroke="#c99a3c" stroke-width="3.4"/>''')
