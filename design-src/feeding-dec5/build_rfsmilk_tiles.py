# Dec 9 (Yarden): real photos in the tiles (menu-6/9/12, cropped from fh3-first, fh3-meals, fl-meals).
# Dec 9 (Yarden): "Milk isn't going anywhere" uses the same three-tile layout as Which formula.
# Tap a tile, its line shows underneath. One file per state (rfsmilk_0..2); the amount card at the top is gone.
import re
src=open('milk_n.html').read()
icons=re.findall(r'<span class="grc">(<svg.*?</svg>)</span>',src,flags=re.S)
assert len(icons)==3
T=[('6 months','First tastes','A few first tastes.','Mostly milk, plus a little food.',True),
   ('9 months','More food','More on his plate.','A few small meals, plus his milk.',False),
   ('12 months','Family meals','A seat at the family table.','Family meals, with milk alongside.',False)]
CSS='<style>.ftw{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}.ft3{position:relative;background:#fff;border-radius:16px;padding:6px 6px 10px;text-align:center;box-shadow:0 0 0 1.5px #f1dbe4 inset}.ft3.on{box-shadow:0 0 0 2.5px #8f2f5a inset}.ft3 img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:11px}.ft3 b{display:block;font-size:15px;margin-top:8px;line-height:1.2}.ft3 span.s{display:block;font-size:13px;color:#6d6168;margin-top:2px}.ft3 i{position:absolute;top:-8px;left:50%;transform:translateX(-50%);font-style:normal;font-size:11px;font-weight:800;color:#fff;background:#8f2f5a;border-radius:99px;padding:2px 8px;white-space:nowrap}.fcap{background:#fff;border-radius:14px;padding:12px 14px;margin-top:12px}.fcap b{display:block;font-size:15.5px}.fcap span{display:block;font-size:14px;color:#4f4a55;margin-top:2px;line-height:1.45}</style>'
for k in range(3):
    tiles=''.join(f'<div class="ft3{" on" if i==k else ""}"><img src="assets/feeding_new/menu-{(6,9,12)[i]}.jpg"><b>{t[0]}</b><span class="s">{t[1]}</span>{"<i>Up next</i>" if t[4] else ""}</div>' for i,t in enumerate(T))
    card=f'<div class="cmpc"><h2 style="margin:0;font-size:18px">How his menu will grow.</h2><div class="ftw">{tiles}</div><div class="fcap"><b>{T[k][2]}</b><span>{T[k][3]}</span></div></div>'
    s=src
    s=re.sub(r'<div class="amt">.*?</svg></div>','',s,count=1,flags=re.S)
    a=s.index('<div class="cmpc">'); b=s.index('<div class="mo"',a)
    s=s[:a]+card+s[b:]
    s=s.replace('</head>',CSS+'</head>',1)
    open(f'rfsmilk_{k}.html','w').write(s)
print('ok')
