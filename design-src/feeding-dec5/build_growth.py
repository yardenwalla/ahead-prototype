# Weight gain pages: a Newborn version (the birth-weight dip) and a Milk feeds version (his own curve).
src=open('build_friend.py').read(); exec(src[:src.find('# ---------- FOOD AND DRINKS')])
HEAD+='''<style>
.gch{background:#fff;border-radius:16px;padding:12px 10px 8px}.gch svg{width:100%;display:block}
.gcap{margin:14px 4px 0}.gcap b{display:block;font-size:17px;color:#2a2430}.gcap span{display:block;font-size:14px;color:#4f4a55;margin-top:3px;line-height:1.4}
.gnote{font-size:12.5px;color:#8a8088;text-align:center;margin-top:4px}
</style>'''
INK='#8f2f5a'; LAB='font-family:inherit;font-size:13px;font-weight:700;fill:#8f4a68'
DIA='<path d="M4 7h16v3a8 8 0 0 1-16 0z"/><path d="M8 7v2M16 7v2"/>'
ICON['diaper']=DIA
def lrow(ic,tint,b,s):
    return (f'<div class="mo" style="margin-top:16px"><div class="mi" style="padding:4px 16px"><div class="rows3"><div class="r3" style="border:0"><span class="i" style="background:{tint}"><svg viewBox="0 0 24 24">{ic}</svg></span>'
            f'<div style="flex:1"><b>{b}</b><span>{s}</span></div><svg class="chev" style="width:18px;height:18px;stroke:#a8a1a6;fill:none;stroke-width:2.2;align-self:center;flex:none" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div></div></div></div>')
BOT='<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>'

# ---------- NEWBORN: the dip
nb_svg=('<svg viewBox="0 0 340 190">'
  '<path d="M20 92 C 45 92, 50 120, 78 122 C 108 124, 115 92, 160 92 C 200 92, 240 60, 320 22 L320 168 L20 168Z" fill="#f8eef2"/>'
  '<line x1="20" y1="92" x2="320" y2="92" stroke="#d9b8c6" stroke-width="1.5" stroke-dasharray="5 5"/>'
  f'<path d="M20 92 C 45 92, 50 120, 78 122 C 108 124, 115 92, 160 92 C 200 92, 240 60, 320 22" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
  f'<g fill="{INK}" stroke="#fff" stroke-width="2.5"><circle cx="20" cy="92" r="6"/><circle cx="78" cy="122" r="6"/><circle cx="160" cy="92" r="6"/><circle cx="276" cy="44" r="6"/></g>'
  f'<text x="22" y="78" style="{LAB}">Birth weight</text><text x="56" y="146" style="{LAB}">A little dip</text>'
  f'<text x="128" y="114" style="{LAB}">Back to birth weight</text><text x="150" y="50" style="{LAB}">Growing steadily</text>'
  '<g style="font-size:12px;fill:#8a8088"><text x="20" y="185">Birth</text><text x="128" y="185">About 2 weeks</text><text x="282" y="185">Then</text></g></svg>')
page('gr_nb.html','Weight gain','A little dip, then up we go.','His weight dips before it climbs. That’s normal.',
  f'<div class="cmpc"><div class="gch">{nb_svg}</div><div class="gcap"><b>Down a little before going up.</b><span>Most babies are back to their birth weight by about 2 weeks.</span></div></div>'
  +rows('Three clues to look for.',[
    ('diaper','Diapers.','At least 6 wet a day by day 5–6.'),
    ('drop','Frequent feeds.','8–12 a day, relaxed after most.'),
    ('up','Weight checks.','His first checkups track the dip and the climb.')])
  +lrow(BOT,'var(--t4)','Been told to top up?','How to add formula and keep nursing.')
  +CALL.format('Poor feeding, fewer wet diapers or very sleepy? Get medical care now.'))

# ---------- MILK FEEDS: his own curve
mf_svg=('<svg viewBox="0 0 340 200">'
  '<g stroke="#eadde3" stroke-width="1" stroke-dasharray="4 5"><line x1="20" y1="40" x2="320" y2="40"/><line x1="20" y1="85" x2="320" y2="85"/><line x1="20" y1="130" x2="320" y2="130"/></g>'
  '<path d="M20 120 C 90 70, 200 40, 320 22" fill="none" stroke="#dcc9d1" stroke-width="2.5"/>'
  '<path d="M20 170 C 90 140, 200 118, 320 104" fill="none" stroke="#dcc9d1" stroke-width="2.5"/>'
  '<path d="M20 148 C 90 108, 200 80, 320 62 L320 104 C 200 118, 90 140, 20 170Z" fill="#f8eef2" opacity=".6"/>'
  f'<path d="M20 148 C 90 108, 200 80, 320 62" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
  f'<g fill="{INK}" stroke="#fff" stroke-width="2.5"><circle cx="20" cy="148" r="6"/><circle cx="96" cy="111" r="6"/><circle cx="170" cy="89" r="6"/><circle cx="320" cy="62" r="6"/></g>'
  f'<text x="196" y="104" style="{LAB}">His curve</text>'
  '<g style="font-size:12px;fill:#8a8088"><text x="10" y="194">Birth</text><text x="80" y="194">1 mo</text><text x="154" y="194">2 mo</text><text x="300" y="194">4 mo</text></g></svg>')
page('gr_mf.html','Weight gain','Growing at his own pace.','It’s not about being the biggest baby. It’s how he grows over time.',
  f'<div class="cmpc"><h2 style="margin:0 0 10px;font-size:18px">His curve tells the story.</h2><div class="gch">{mf_svg}<div class="gnote">An example, not Leo’s chart. Dots are checkups.</div></div>'
  '<div class="gcap"><b>Small babies can be thriving babies.</b><span>No prize for the 90th percentile. His pediatrician watches the pattern.</span></div></div>'
  +rows('Three clues to look for.',[
    ('up','Following his own curve.','Checkup to checkup, about the same line.'),
    ('diaper','Wet diapers as usual.','A good sign he’s getting enough milk.'),
    ('heart','Content between feeds.','Alert when awake, relaxed after he eats.')])
  +lrow('<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>','var(--t3)','Vitamin D & iron drops','Extra iron starts around 4 months.')
  +CALL.format('Crossing down his curve, fewer wet diapers or very sleepy? Call his doctor.'),stage='Milk feeds')
