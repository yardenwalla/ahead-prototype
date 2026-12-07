import json,sys
sys.path.insert(0,'/home/claude/mock/latch')
exec(open('/home/claude/mock/latch/real.py').read().split('# ---- mom')[0])
SKIN='#fdf1ec'; P1='#f9cfc6';P2='#fbe0d6';P3='#f6c3c0'
def breast_front():
    s=fl('M196 22 a84 84 0 1 0 0.1 0',SKIN)
    s+=f'<circle cx="196" cy="106" r="26" fill="#f8e3dc"/>'+st('M196 80 a26 26 0 1 0 0.1 0',1.3,'stroke-dasharray="2 4"')
    s+=fl('M196 98 a8 8 0 1 0 0.1 0','#f3d3c8',1.8)
    return s
def pads(rot=0,cue=True):
    g=f'<g transform="rotate({rot} 196 106)">'
    if cue: g+=st('M184 52 C 130 46 108 82 110 108 C 112 136 136 164 184 160',1.5,'stroke-dasharray="3 5" opacity=".8"')
    g+=fl('M196 43 m-16 0 a16 10 0 1 0 32 0 a16 10 0 1 0 -32 0',SKIN,2)+fl('M196 169 m-16 0 a16 10 0 1 0 32 0 a16 10 0 1 0 -32 0',SKIN,2)
    g+=st('M188 41 q8 -4 16 0',1.1,'opacity=".6"')+st('M188 167 q8 -4 16 0',1.1,'opacity=".6"')
    return g+'</g>'
hand_c=lambda rot=0: pads(rot)
def svg2(inner,uid):
    return f'<svg viewBox="0 0 320 200">'+wash(uid,[(90,100,95,80,P2,.95),(230,90,110,95,P1,.6),(170,150,120,50,P3,.35)])+inner+spark(36,36)+dot(50,54)+'</svg>'
ARR=lambda d:st(d,2.2)
F={}
F['h1']=svg2(breast_front()+ARR('M126 58 C 146 70 160 84 170 96 M162 96 l8 1 -1 -8')+ARR('M128 160 C 146 150 160 140 172 128 M164 128 l8 -1 0 8')+ARR('M272 60 C 252 72 238 84 224 96 M224 88 l0 8 8 0'),11)
F['h2']=svg2(breast_front()+hand_c(),12)
F['h3']=svg2(breast_front()+hand_c()+ARR('M196 20 L196 30 M190 25 l6 6 6-6')+ARR('M196 192 L196 182 M190 187 l6-6 6 6')+
       ''.join(f'<path d="M{x} {y} q3 5 0 8 q-3-3 0-8z" fill="#f6e6d7" stroke="{L}" stroke-width="1.3"/>' for x,y in [(206,110),(214,118),(208,126)]),13)
F['h4']=svg2(breast_front()+pads(60,False)+st('M248 64 A66 66 0 0 1 252 150',1.8,'stroke-dasharray="3 5"')+ARR('M246 146 l6 6 4-9')+
       f'<path d="M262 178 L 300 166" fill="none" stroke="{L}" stroke-width="2.1" stroke-linecap="round"/><ellipse cx="240" cy="180" rx="22" ry="8" fill="{SKIN}" stroke="{L}" stroke-width="2.1"/>'
       +''.join(f'<path d="M{x} {y} q3 5 0 8 q-3-3 0-8z" fill="#f6e6d7" stroke="{L}" stroke-width="1.3"/>' for x,y in [(200,122),(204,140),(206,158)]),14)
json.dump(F,open('/home/claude/mock/latch/hand.json','w'))
open('/home/claude/mock/latch/htest.html','w').write('<body style="margin:0">'+''.join(f'<div style="display:inline-block;width:380px;margin:5px;background:#fcf1e8">{v}</div>' for v in F.values()))
