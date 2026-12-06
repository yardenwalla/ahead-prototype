import json
L='#5e2844'; W=2.3
def st(d,w=W,extra=''): return f'<path d="{d}" fill="none" stroke="{L}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def wash(uid,blobs):
    s=f'<defs><filter id="wc{uid}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="{uid}"/><feDisplacementMap in="SourceGraphic" scale="22"/><feGaussianBlur stdDeviation="2.5"/></filter></defs>'
    s+=f'<g filter="url(#wc{uid})">'+''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" opacity="{o}"/>' for x,y,rx,ry,c,o in blobs)+'</g>'
    return s
def spark(x,y,r=6): return st(f'M{x} {y-r} Q{x} {y} {x+r} {y} Q{x} {y} {x} {y+r} Q{x} {y} {x-r} {y} Q{x} {y} {x} {y-r} Z',1.4)
def dot(x,y,r=1.6): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{L}" stroke-width="1.2"/>'
PAPER='rgba(255,250,246,.6)'
# breast, side view, from the right edge
BR='M330 8 C 296 16 262 34 240 56 C 218 78 208 96 207 112 C 206 140 230 170 268 190 L330 196'
def breast(nip=True,areola=True):
    s=f'<path d="{BR} Z" fill="#fdf1ec"/>'+st(BR)
    if areola: s+=st('M211 82 C 220 92 221 120 213 134',1.5,'stroke-dasharray="1 5"')
    if nip: s+=st('M208 96 C 201 96 198 100 198 104 C 198 108 201 112 207 112',2.1)
    return s
def body(tx=0,ty=0):
    d=f'M{60+tx} {200} C {66+tx} {172+ty} {84+tx} {152+ty} {104+tx} {144+ty} M{150+tx} {150+ty} C {160+tx} {164+ty} {166+tx} {182+ty} {168+tx} 200'
    collar=f'M{104+tx} {144+ty} C {118+tx} {152+ty} {136+tx} {154+ty} {150+tx} {150+ty}'
    return st(d)+st(collar,1.6)

def arm(tx=0,ty=0):
    T=lambda x,y:f'{x+tx:.1f} {y+ty:.1f}'
    # her forearm along his back, hand behind his shoulders, fingers toward his nape
    o=(f'M{T(-10,214)} C {T(20,196)} {T(44,178)} {T(62,160)} '
       f'C {T(64,150)} {T(66,140)} {T(72,134)} C {T(74,128)} {T(80,126)} {T(83,131)} '
       f'C {T(85,125)} {T(91,124)} {T(93,130)} C {T(96,125)} {T(102,126)} {T(102,133)} '
       f'C {T(106,131)} {T(110,135)} {T(107,141)} C {T(104,150)} {T(98,160)} {T(92,168)} '
       f'C {T(74,186)} {T(50,204)} {T(30,220)}')
    s=f'<path d="{o} Z" fill="#fdf1ec"/>'+st(o)
    s+=st(f'M{T(83,131)} L{T(82,144)} M{T(93,130)} L{T(92,146)} M{T(102,133)} L{T(100,147)}',1.3)
    return s
def head(mouth='closed'):
    # cranium + profile in one outline
    if mouth=='closed':
        face='M108 142 C 84 138 66 118 68 92 C 70 64 92 46 120 46 C 146 46 162 62 165 82 C 170 86 175 91 174 96 C 173 100 168 101 166 102 C 169 105 169 109 166 112 C 169 116 169 120 165 123 C 165 133 158 140 146 143 C 134 146 120 145 108 142'
        m=st('M159 112 L166 112',1.6)
    elif mouth=='open':
        face='M108 142 C 84 138 66 118 68 92 C 70 64 92 46 120 46 C 146 46 162 62 165 82 C 170 86 175 91 174 96 C 173 100 168 101 166 102 C 171 104 173 109 169 111 L 153 117 L 167 133 C 172 137 171 143 165 146 C 163 153 155 158 143 156 C 130 154 118 148 108 142'
        m=f'<path d="M169 111 L153 117 L167 133 Z" fill="#f2b9b3" opacity=".8"/>'
    elif mouth=='latched':
        face='M108 142 C 84 138 66 118 68 92 C 70 64 92 46 120 46 C 146 46 162 62 165 82 C 170 86 175 91 174 96 C 173 100 168 101 166 102 C 171 104 173 109 169 111 L 153 117 L 167 133 C 172 137 171 143 165 146 C 163 153 155 158 143 156 C 130 154 118 148 108 142'
        m=(f'<path d="M170 109 L156 117 L168 135 L215 142 L215 100 Z" fill="#fdf1ec"/>'
           + st('M171 110 C 163 112 158 115 157 117 C 159 121 163 128 168 134',2)
           + st('M160 117 l-5 0',1.6,'stroke-dasharray="1 4"')
           + f'<path d="M166 102 C 172 98 180 100 179 106 C 178 110 173 111 170 109 Z" fill="#f2b3ac" stroke="{L}" stroke-width="{W}" stroke-linejoin="round"/>'
           + f'<path d="M167 135 C 172 133 180 136 179 142 C 178 147 172 147 166 145 Z" fill="#f2b3ac" stroke="{L}" stroke-width="{W}" stroke-linejoin="round"/>')
    elif mouth=='shallow':
        face='M108 142 C 84 138 66 118 68 92 C 70 64 92 46 120 46 C 146 46 162 62 165 82 C 170 86 175 91 174 96 C 173 100 168 101 166 102 C 168 106 168 110 166 113 C 168 116 168 120 165 123 C 165 133 158 140 146 143 C 134 146 120 145 108 142'
        m=st('M150 106 q3 5 0 10',1.4)
    s=f'<path d="{face}" fill="#fdf1ec"/>'+st(face)+m
    s+=st('M104 96 C 98 96 96 104 98 110 C 100 114 104 114 106 111',1.8)        # ear
    s+=st('M139 84 q7 5 14 0',2)+st('M141 86 l-2 3 M146 88 l0 3.4 M151 86 l2 3',1.3)  # closed eye + lashes
    s+=st('M112 47 C 118 40 128 40 130 47 C 131 52 125 54 122 50',1.8)         # hair curl
    s+=f'<ellipse cx="146" cy="113" rx="8" ry="5.5" fill="#f4b7ae" opacity=".55"/>' # cheek blush
    return s
def svg(inner,blobs,uid,sp=True,vb='0 0 320 200'):
    s=f'<svg viewBox="{vb}">'+wash(uid,blobs)+inner
    if sp: s+=spark(40,40)+dot(54,58)+spark(286,168,5)+dot(272,180,1.3)
    return s+'</svg>'
P1='#f9cfc6';P2='#fbe0d6';P3='#f6c3c0'
blobs=[(90,100,95,80,P2,.95),(230,90,110,95,P1,.6),(170,150,120,50,P3,.35),(60,40,60,40,P2,.7)]
F={}
F['line']=svg(breast()+body()+arm()+head()+st('M180 98 L194 101',1.8,'stroke-dasharray="2 5"'),blobs,1)
F['open']=svg(breast()+body()+arm()+'<g transform="rotate(-10 120 140)">'+head('open')+'</g>'+st('M84 34 q-12 8 -10 22 M70 50 l4 6 6-4',1.8),blobs,2)
inn=breast(nip=False)+body(47,-1)+arm(47,-1)+'<g transform="translate(51 -1) rotate(-16 120 140)">'+head('latched')+'</g>'
F['in']=svg(inn+st('M40 150 h34 M64 142 l10 8 -10 8',2.2),blobs,3)
F['in_crop']=svg(inn,blobs,4,False,'110 24 176 146')
bad=breast()+body(31,-12)+arm(31,-12)+'<g transform="translate(32 -12)">'+head('shallow')+'</g>'
F['bad_crop']=svg(bad,[(190,100,90,70,P2,.9),(230,90,60,60,P1,.5)],5,False,'110 24 176 146')
json.dump(F,open('/home/claude/mock/latch/frames3.json','w'))
open('/home/claude/mock/latch/test.html','w').write('<html><body style="margin:0;background:#fff">'+''.join(f'<div style="display:inline-block;width:320px;margin:8px;background:#fdf3ee">{F[k]}</div>' for k in ['line','open','in','in_crop','bad_crop'])+'</body></html>')
