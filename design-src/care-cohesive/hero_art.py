INK='#17697a'
def art(inner, key):
    return (f'<svg class="sd-art" viewBox="22 30 156 156" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><filter id="bc{key}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs>'
            f'<g filter="url(#bc{key})" opacity=".95"><circle cx="100" cy="110" r="54" fill="#ffffff"/><circle cx="124" cy="92" r="30" fill="#f2fbfc"/><circle cx="80" cy="130" r="26" fill="#bfe6ee" opacity=".7"/></g>'
            f'<g fill="none" stroke="{INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">{inner}</g>'
            f'<g stroke="{INK}" stroke-width="2.6" stroke-linecap="round"><path d="M44 62v10M39 67h10"/><path d="M158 150v8M154 154h8"/></g></svg>')
ART={
 # newborn: a little swaddled baby
 'swaddle': art('<path d="M74 120c0-30 12-46 26-46s26 16 26 46c0 22-12 34-26 34s-26-12-26-34Z" fill="#fffaf6"/>'
                '<circle cx="100" cy="88" r="16" fill="#fdeee6"/><path d="M93 88q3 3 6 0M101 88q3 3 6 0"/>'
                '<path d="M76 104q24 18 48 0M80 128q20 12 40 0"/>','n'),
 # 1-3 months: a rubber duck on a little wave
 'duck': art('<path d="M70 120c0-18 14-26 30-26 2-14 12-22 24-20 11 2 17 12 14 23l10 3-12 6c-2 4-5 6-9 7 8 6 11 14 9 22-3 12-16 17-36 17-20 0-30-12-30-32Z" fill="#fffaf6"/>'
             '<circle cx="124" cy="88" r="2.6" fill="'+INK+'"/><path d="M92 120q12 10 26 2"/>'
             '<path d="M56 160q10-8 20 0t20 0 20 0 20 0 20 0"/>','d'),
 # 4-5 months: a teething ring and a drop of drool
 'teether': art('<circle cx="94" cy="112" r="32" fill="#fffaf6"/><circle cx="94" cy="112" r="14" fill="#d6eef3"/>'
                '<path d="M142 66c7 11 11 17 11 23a11 11 0 0 1-22 0c0-6 4-12 11-23Z" fill="#d6eef3"/>','t'),
 # 6-12 months: a bib with a few crumbs, and a little spoon
 'bib': art('<path d="M66 76q0-10 10-10h10a14 14 0 0 0 28 0h10q10 0 10 10v40q0 34-34 34t-34-34Z" fill="#fffaf6"/>'
            '<circle cx="88" cy="112" r="3" fill="#17697a" stroke="none"/><circle cx="106" cy="124" r="3" fill="#17697a" stroke="none"/><circle cx="94" cy="134" r="2.6" fill="#17697a" stroke="none"/>'
            '<ellipse cx="150" cy="88" rx="8" ry="12" fill="#d6eef3"/><path d="M150 100v40"/>','b'),
}
