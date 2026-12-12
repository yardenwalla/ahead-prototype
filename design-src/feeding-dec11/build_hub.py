# Newborn "Feeds not going to plan" hub, Dec 12 (Yarden's structure and copy)
import re
from pathlib import Path
S=Path(__file__).resolve().parent.parent/'feeding-dec5'
src=(S/'hub3_nb.html').read_text() if (S/'hub3_nb_orig.html').exists()==False else (S/'hub3_nb_orig.html').read_text()
if not (S/'hub3_nb_orig.html').exists(): (S/'hub3_nb_orig.html').write_text(src)
head=src[:src.index('<body')]
IC={m.group(2):m.group(1) for m in re.finditer(r'<div class="hr"><span class="i"[^>]*>(<svg.*?</svg>)</span><div><b>(.*?)</b>',src,re.S)}
IC['moon']='<svg viewBox="0 0 24 24"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/></svg>'
IC['clock']='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/></svg>'
chev='<svg class="chev" style="color:#a8a1a6" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
def row(ic,t,l): return f'<div class="hr"><span class="i">{IC[ic]}</span><div><b>{t}</b><span>{l}</span></div>{chev}</div>'
A=[('Pulling away or refusing','Pulling away or refusing','Hungry, but won’t stay on.'),('moon','Falling asleep mid-feed','Barely awake long enough to eat.'),
   ('clock','Feeds seem to take forever','Still drinking after 30 or 40 minutes.'),('Won’t take a bottle','Won’t take a bottle','Not a fan of this new way to eat.'),
   ('Worried about weight gain','Not gaining enough weight','Worried he’s not getting enough.')]
B=[('Spitting up','Spitting up','Did his whole feed come back up?'),('Gas or reflux','Squirming, grunting or arching','Gas, reflux or just digestion?'),
   ('Poop looks different','His poop looks different','A new color or consistency.'),('Could it be a milk allergy?','Could it be a milk allergy?','Rashes, vomiting or blood in poop.')]
C=[('Feeding hurts','Nursing hurts','Sore, pinched or cracked nipples.'),('Clogged duct?','A tender lump in your breast','Clogged ducts and mastitis.'),
   ('Worried about your supply?','Worried about your milk supply','Not sure you’re making enough.'),('Making too much milk?','Making more milk than he needs','Always full, leaking or sore.')]
sec=lambda h,rows,cls='': f'<div class="sec{cls}"><div class="gh">{h}</div><div class="hub">'+''.join(row(*r) for r in rows)+'</div></div>'
urg='''<div class="urg"><div class="t"><span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><b>Some things shouldn’t wait.</b></div>
<p class="ul0">Get medical care right away if he’s:</p><ul><li>Too sleepy or weak to feed</li><li>Suddenly feeding poorly</li><li>Vomiting forcefully, or green vomit</li><li>Running a fever of 100.4°F or higher</li></ul><p class="u911">Can’t wake him or he’s struggling to breathe? <b>Call 911.</b></p></div>'''
CSS='''<style>.gh{font-size:17px!important;font-weight:700!important;color:#2f2430!important;margin:24px 4px 10px!important;letter-spacing:-.2px}
.hr .cv{flex:none;width:16px;height:16px;fill:none;stroke:#b39aa6;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.urg .ul0{margin:10px 0 0;font-size:14px;color:#4f4a55}.urg ul{margin:4px 0 0;padding-left:20px;font-size:14px;color:#2f2430;line-height:1.5}
.urg .u911{margin:10px 0 0;padding-top:10px;border-top:1px solid #f3dde5;font-size:14px;color:#4f4a55}.urg .u911 b{color:#8f2f5a}</style>'''
body=f'''<body><section class="wph" id="H"><div class="k">Feeding challenges</div><h1>Something not quite right?</h1><p class="lead">What are you noticing? Let’s figure out what might help.</p>
{sec('He’s having trouble eating.',A)}{sec('Something’s up with his tummy.',B)}{sec('Or maybe it’s you who needs a little help.',C,' you')}{urg}</section></body></html>'''
(S/'hub3_nb2.html').write_text(head.replace('</head>',CSS+'</head>')+body)
