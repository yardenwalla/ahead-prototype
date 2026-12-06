import json,math
L='#5e2844'; W=2.1; SKIN='#fdf1ec'
def st(d,w=W,extra=''): return f'<path d="{d}" fill="none" stroke="{L}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def fl(d,fill=SKIN,w=W): return f'<path d="{d}" fill="{fill}" stroke="{L}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def wash(uid,blobs):
    s=f'<defs><filter id="wc{uid}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="{uid}"/><feDisplacementMap in="SourceGraphic" scale="22"/><feGaussianBlur stdDeviation="2.5"/></filter></defs>'
    return s+f'<g filter="url(#wc{uid})">'+''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" opacity="{o}"/>' for x,y,rx,ry,c,o in blobs)+'</g>'
def spark(x,y,r=6): return st(f'M{x} {y-r} Q{x} {y} {x+r} {y} Q{x} {y} {x} {y+r} Q{x} {y} {x-r} {y} Q{x} {y} {x} {y-r} Z',1.3)
def dot(x,y,r=1.6): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{L}" stroke-width="1.1"/>'
LIP='#f0aea6'
# ---- mom
BR='M330 6 C 292 18 252 40 230 66 C 215 84 208 98 207 110 C 206 136 222 160 254 180 C 278 194 306 202 330 204'
def breast(nip=True,ar=True):
    s=f'<path d="{BR} L340 204 L340 6 Z" fill="{SKIN}"/>'+st(BR)
    if ar: s+=st('M212 80 C 221 92 222 124 214 138',1.2,'stroke-dasharray="1 5" opacity=".8"')
    if nip: s+=fl('M208 100 C 202 99 198 102 198 106 C 198 110 202 113 208 112',SKIN,1.9)
    return s
def mhand(tx=0,ty=0):
    T=lambda x,y:f'{x+tx:.1f} {y+ty:.1f}'
    # forearm from lower left along his back; palm on his upper back; four fingers toward his nape/neck side
    o=(f'M{T(-10,222)} C {T(18,200)} {T(40,182)} {T(58,168)} C {T(62,158)} {T(64,148)} {T(70,140)} '
       f'C {T(72,133)} {T(77,131)} {T(80,136)} L {T(82,141)} C {T(83,132)} {T(88,129)} {T(91,134)} L {T(93,141)} '
       f'C {T(95,133)} {T(100,131)} {T(102,137)} L {T(103,145)} C {T(106,140)} {T(111,141)} {T(110,147)} '
       f'C {T(108,156)} {T(102,166)} {T(94,174)} C {T(76,190)} {T(54,208)} {T(34,224)}')
    s=fl(o+' Z')
    s+=st(f'M{T(80,136)} C {T(80,142)} {T(81,148)} {T(83,152)} M{T(91,134)} C {T(91,141)} {T(92,147)} {T(94,151)} M{T(102,137)} C {T(102,143)} {T(102,148)} {T(103,152)}',1.1,'opacity=".7"')
    s+=st(f'M{T(60,166)} C {T(68,170)} {T(76,170)} {T(84,166)}',1.1,'opacity=".6"')  # wrist crease
    return s
# ---- baby
def body(tx=0,ty=0,arm=True):
    T=lambda x,y:f'{x+tx:.1f} {y+ty:.1f}'
    s=fl(f'M{T(92,140)} C {T(80,156)} {T(72,180)} {T(68,214)} L {T(170,214)} C {T(168,186)} {T(156,160)} {T(132,146)} Z')
    s+=st(f'M{T(104,146)} C {T(112,152)} {T(122,152)} {T(130,148)}',1.3)  # collar
    if arm:
        s+=fl(f'M{T(118,164)} C {T(126,176)} {T(138,184)} {T(156,182)} C {T(166,181)} {T(174,178)} {T(180,174)} C {T(186,171)} {T(190,175)} {T(186,180)} C {T(184,184)} {T(178,187)} {T(172,188)} C {T(156,194)} {T(134,194)} {T(120,186)} Z')
        s+=st(f'M{T(176,177)} C {T(179,179)} {T(181,181)} {T(181,184)}',1.1)  # little finger line
    return s
def head(mouth='closed'):
    top='M98 142 C 68 138 52 116 54 90 C 56 58 84 40 118 40 C 143 40 158 54 163 74 C 165 80 165 85 164 89 C 168 92 172 96 172 100 C 172 104 168 106 165 106'
    if mouth=='closed':
        face=top+' C 167 108 168 111 166 113 C 167 115 167 118 165 119 C 164 124 161 128 157 130 C 152 133 146 134 140 134 C 134 138 128 142 122 146 C 114 148 104 146 98 142 Z'
        m=st('M159 116 C 162 117 164 117 166 116',1.3)
    elif mouth in ('open','latched'):
        face=top+' C 168 108 170 111 167 113 L 152 119 L 162 134 C 165 138 164 143 160 145 C 156 148 150 149 144 149 C 136 150 128 150 122 150 C 112 150 104 147 98 142 Z'
        m=''
        if mouth=='open':
            m=f'<path d="M167 113 L152 119 L162 134 Z" fill="#e9a29d" opacity=".75"/>'+st('M156 122 C 158 125 160 127 161 130',1.2)  # tongue hint
        else:
            m=(f'<path d="M168 110 L154 119 L163 136 L215 146 L215 100 Z" fill="{SKIN}"/>'
               + st('M168 112 C 161 114 156 117 155 119 C 157 124 160 130 163 135',1.9))
    elif mouth=='shallow':
        face=top+' C 167 108 167 111 166 113 C 167 115 167 118 165 119 C 164 124 161 128 157 130 C 152 133 146 134 140 134 C 134 138 128 142 122 146 C 114 148 104 146 98 142 Z'
        m=st('M147 108 C 150 112 150 116 147 120',1.2)
    s=fl(face)+m
    # ear
    s+=fl('M111 88 C 101 86 96 94 97 103 C 98 112 104 117 110 115 C 114 113 114 108 111 106 C 113 100 114 94 111 88 Z',SKIN,1.8)
    s+=st('M106 95 C 103 99 103 105 106 109',1.1)
    # eye, brow, hair, cheek, chin fold
    s+=st('M139 85 C 143 89 149 89 153 86',1.8)+st('M141 88 l-1.5 2.5 M146 89.5 l0 2.8 M151 88 l1.5 2.3',1)
    s+=st('M139 76 C 144 73.5 150 74 155 76.5',1,'opacity=".55"')
    s+=st('M92 52 C 98 46 106 45 112 48 M104 46 C 110 40 118 40 124 44 M116 43 C 122 39 130 40 134 44',1.1,'opacity=".75"')
    s+=f'<ellipse cx="143" cy="113" rx="9" ry="6" fill="#f4b3aa" opacity=".5"/>'
    s+=st('M130 120 C 135 126 141 128 147 127',1,'opacity=".5"')   # cheek fullness
    return s
def svg(inner,blobs,uid,sp=True,vb='0 0 320 200'):
    s=f'<svg viewBox="{vb}">'+wash(uid,blobs)+inner
    if sp: s+=spark(40,40)+dot(54,58)+spark(292,182,5)+dot(278,192,1.3)
    return s+'</svg>'
P1='#f9cfc6';P2='#fbe0d6';P3='#f6c3c0'
blobs=[(90,100,95,80,P2,.95),(230,90,110,95,P1,.6),(170,150,120,50,P3,.35),(60,40,60,40,P2,.7)]
def place(tx,ty,rot,mouth,arm=True):
    return body(tx-2,ty,arm)+mhand(tx-2,ty)+f'<g transform="translate({tx} {ty}) rotate({rot} 120 140)">'+head(mouth)+'</g>'
F={}
F['line']=svg(breast()+place(18,4,0,'closed',False)+st('M193 105 L197 106',1.6,'stroke-dasharray="2 3"'),blobs,1)
F['open']=svg(breast()+place(36,10,-14,'open',False)+st('M116 34 q-12 8 -10 22 M102 50 l4 6 6-4',1.6),blobs,2)
rot=-16;r=math.radians(rot);x0,y0=166-120,124-140
X=120+x0*math.cos(r)-y0*math.sin(r);Y=140+x0*math.sin(r)+y0*math.cos(r);tx,ty=round(210-X),round(108-Y)
inn=breast(False,False)+place(tx,ty,rot,'latched',False)
F['in']=svg(inn+st('M22 186 C 40 184 56 174 64 160 M54 160 l10 0 0 10',2),blobs,3)
F['in_crop']=svg(inn,blobs,4,False,'106 22 180 150')
bad=breast()+place(31,-8,0,'shallow',False)
F['bad_crop']=svg(bad,[(190,100,90,70,P2,.9),(230,90,60,60,P1,.5)],5,False,'106 22 180 150')
json.dump(F,open('/home/claude/mock/latch/frames3.json','w'))
