# builds latch_src.html (5 step sections) for build_deck.py
SK='#f6dccf'; AR='#ecbfa9'; NP='#e7a690'; BB='#f3d1ba'; HAIR='#a07a6a'; BL='#efb3a4'; LINE='#7a564a'; PL='#8f2f5a'; ONE='#fffaf6'; HAND='#efcbb8'
BREAST=f'M330 -5 L330 200 L300 200 C 248 188 212 150 208 110 C 205 86 220 62 244 44 C 268 26 300 14 330 10 Z'
def breast(nip=True):
    s=f'<defs><clipPath id="bc"><path d="{BREAST}"/></clipPath></defs><path d="{BREAST}" fill="{SK}"/>'
    s+=f'<ellipse cx="210" cy="100" rx="15" ry="25" fill="{AR}" clip-path="url(#bc)"/>'
    if nip: s+=f'<path d="M209 93 C 201 93 199 97 199 100 C 199 103 201 107 209 107 Z" fill="{NP}"/>'
    return s
def body(): return f'<path d="M86 138 C 70 160 48 178 24 200 L 168 200 C 160 176 146 156 132 146 Z" fill="{ONE}"/>'
def head(mouth='closed',dimple=False):
    s=f'<circle cx="118" cy="98" r="50" fill="{BB}"/>'
    s+=f'<path d="M72 82 C 76 60 96 46 120 47 C 138 48 150 56 156 66 C 140 58 118 58 100 66 C 88 72 78 80 72 82 Z" fill="{HAIR}"/>'
    s+=f'<ellipse cx="104" cy="102" rx="9" ry="11" fill="#eab79f"/>'
    s+=f'<path d="M139 85 q7 5 14 0" stroke="{LINE}" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    s+=f'<ellipse cx="167" cy="94" rx="6" ry="5.5" fill="{BB}"/>'
    s+=f'<circle cx="146" cy="110" r="9" fill="{BL}" opacity=".7"/>'
    if mouth=='closed': s+=f'<path d="M157 117 q5 3 10 0" stroke="{LINE}" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
    if mouth in('open','latched'):
        s+=f'<path d="M148 117 L171 102 Q178 120 171 138 Z" fill="#b65a63"/>'
        s+=f'<path d="M148 117 L171 102" stroke="#e38c86" stroke-width="4" stroke-linecap="round"/><path d="M148 117 L171 138" stroke="#e38c86" stroke-width="4" stroke-linecap="round"/>'
    if mouth=='shallow':
        s+=f'<path d="M156 114 q6 -3 11 -2 M156 120 q6 3 11 2" stroke="#e38c86" stroke-width="4" fill="none" stroke-linecap="round"/>'
    if dimple: s+=f'<path d="M150 113 q3 4 0 8" stroke="#c98676" stroke-width="2" fill="none" stroke-linecap="round"/>'
    return s
def svg(inner,vb='0 0 320 190'): return f'<svg viewBox="{vb}" class="lsv">{inner}</svg>'
ARROW=lambda d,extra='': f'<path d="{d}" stroke="{PL}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" {extra}/>'

# 1 shape: front view, sandwich hold
f1=f'<circle cx="200" cy="100" r="78" fill="{SK}"/><ellipse cx="200" cy="100" rx="30" ry="17" fill="{AR}"/><ellipse cx="200" cy="100" rx="9" ry="7" fill="{NP}"/>'
f1+=f'<path d="M40 84 C 60 70 120 64 168 68 C 180 69 182 80 170 82 C 130 84 92 88 70 100 Z" fill="{HAND}"/>'
f1+=f'<path d="M40 116 C 60 132 120 138 168 134 C 180 133 182 122 170 120 C 130 118 92 114 70 102 Z" fill="{HAND}"/>'
f1+=f'<path d="M0 70 C 20 70 36 78 44 88 L 44 114 C 36 124 20 132 0 132 Z" fill="{HAND}"/>'
f1+=f'<path d="M168 127 C 150 127 118 124 92 116 M168 120.5 C 140 119 110 114 86 108" stroke="#e3b29e" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
f1+=ARROW('M264 62 l0 22 M258 78 l6 7 6-7')+ARROW('M264 138 l0 -22 M258 122 l6 -7 6 7')
# 2 line up
f2=breast()+body()+head()+f'<path d="M176 96 L 196 99" stroke="{PL}" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/>'
# 3 open wide
f3=breast()+body()+f'<g transform="rotate(-16 110 140)">'+head('open')+'</g>'+ARROW('M60 40 q-14 14 -6 32 M50 64 l4 9 9 -4')
# 4 in, chin first
f4=body().replace('M86','M112').replace('24 200','50 200').replace('168 200','194 200').replace('146 156 132 146','172 156 158 146')
f4=breast(nip=False)+f4+f'<g transform="translate(32 0) rotate(-10 110 140)">'+head()+'</g>'
f4+=f'<path d="M196 108 C 202 104 210 103 214 104 L 214 136 C 206 138 198 136 192 132 Z" fill="{BB}"/>'
f4+=f'<path d="M193 106 C 199 101 207 100 212 102" stroke="#e38c86" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M190 134 C 197 139 206 140 213 138" stroke="#e38c86" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
f4+=ARROW('M44 150 h30 M66 143 l8 7 -8 7')
import json
open('/home/claude/mock/latch/frames.json','w').write(json.dumps({'f1':f1,'f2':f2,'f3':f3,'f4':f4}))
html='<html><body style="background:#fbe2eb">'+''.join(f'<div style="display:inline-block;width:320px;margin:8px;background:#fdeef3">{svg(x)}</div>' for x in (f1,f2,f3,f4))+'</body></html>'
open('/home/claude/mock/latch/test.html','w').write(html)
# v2 frames
f3=breast()+body()+f'<g transform="rotate(-12 110 140)">'+head('open')+'</g>'
def latched(tx,ty,rot,flange=True):
    s=body().replace('M86','M%d'%(86+tx)).replace('24 200','%d 200'%(24+tx)).replace('168 200','%d 200'%(168+tx)).replace('146 156 132 146','%d 156 %d 146'%(146+tx,132+tx))
    s+=f'<g transform="translate({tx} {ty}) rotate({rot} 110 140)">'+head('latched' if flange else 'shallow',dimple=not flange)+'</g>'
    s+=f'<path d="{BREAST}" fill="{SK}"/>'
    return s
f4=latched(40,0,-12)
import math
def pt(x,y,tx,ty,rot):
    r=math.radians(rot);x0,y0=x-110,y-140
    return (110+x0*math.cos(r)-y0*math.sin(r)+tx,140+x0*math.sin(r)+y0*math.cos(r)+ty)
print([tuple(round(v) for v in pt(x,y,40,0,-12)) for x,y in [(171,102),(171,138),(167,94)]])
open('latch/frames.json','w').write(json.dumps({'f2':f2,'f3':f3,'f4':f4}))
html='<html><body style="background:#fbe2eb">'+''.join(f'<div style="display:inline-block;width:320px;margin:8px;background:#fdeef3">{svg(x)}</div>' for x in (f2,f3,f4))+'</body></html>'
open('latch/test.html','w').write(html)
def latched2(tx,ty,rot,good=True):
    s=body().replace('M86','M%d'%(86+tx)).replace('24 200','%d 200'%(24+tx)).replace('168 200','%d 200'%(168+tx)).replace('146 156 132 146','%d 156 %d 146'%(146+tx,132+tx))
    s+=f'<g transform="translate({tx} {ty}) rotate({rot} 110 140)">'+head('none',dimple=not good)+'</g>'
    s+=f'<path d="{BREAST}" fill="{SK}"/>'
    P=lambda x,y:'%.1f %.1f'%pt(x,y,tx,ty,rot)
    if good:
        s+=f'<path d="M{P(150,117)} L{P(172,100)} L{P(200,96)} L{P(200,142)} L{P(172,140)} Z" fill="{SK}"/>'
        s+=f'<path d="M{P(150,117)} L{P(170,102)} q3 -2 6 -7" stroke="#e38c86" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        s+=f'<path d="M{P(150,117)} L{P(170,138)} q3 3 8 9" stroke="#e38c86" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    else:
        s+=f'<path d="M{P(156,116)} L{P(200,108)} L{P(200,124)} Z" fill="{NP}"/>'
        s+=f'<path d="M{P(154,116)} L{P(166,110)} q-2 4 -6 4 M{P(154,117)} L{P(166,123)} q-2 -4 -6 -4" stroke="#e38c86" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    return s
f4=latched2(42,4,-12)
bad=latched2(20,0,0,False)
open('latch/frames.json','w').write(json.dumps({'f2':f2,'f3':f3,'f4':f4,'good':f4,'bad':bad}))
html='<html><body style="background:#fbe2eb">'+''.join(f'<div style="display:inline-block;width:320px;margin:8px;background:#fdeef3">{svg(x)}</div>' for x in (f2,f3,f4,bad))+'</body></html>'
open('latch/test.html','w').write(html)
