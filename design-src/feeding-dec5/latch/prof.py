import json,sys
sys.path.insert(0,'/home/claude/mock')
exec(open('/home/claude/mock/build_latch.py').read().split('# 1 shape')[0])
LIP='#e59a8e'
def phead(state='closed'):
    s=f'<circle cx="118" cy="96" r="48" fill="{BB}"/>'
    if state=='closed':
        face='M120 48 C150 50 164 66 165 84 C170 88 175 92 174 96 C173 100 168 101 166 102 C169 105 169 109 166 112 C169 115 169 120 165 123 C165 132 158 140 146 143 C134 146 120 144 108 140 Z'
        mouth=f'<path d="M158 112 L166 112" stroke="#c97a72" stroke-width="2" stroke-linecap="round"/>'
    elif state in('open','latched'):
        face='M120 48 C150 50 164 66 165 84 C170 88 175 92 174 96 C173 100 168 101 166 102 C170 104 172 108 169 111 L152 116 L167 134 C171 138 170 143 165 145 C163 152 155 158 143 156 C132 154 120 150 108 142 Z'
        mouth=f'<path d="M169 111 L152 116 L167 134 Z" fill="{"#b65a63" if state=="open" else AR}"/>'
        mouth+=f'<ellipse cx="169" cy="107" rx="6" ry="3.6" transform="rotate(-35 169 107)" fill="{LIP}"/><ellipse cx="168" cy="138" rx="7" ry="4" transform="rotate(40 168 138)" fill="{LIP}"/>'
    if state=='shallow':
        face='M120 48 C150 50 164 66 165 84 C170 88 175 92 174 96 C173 100 168 101 166 102 C169 105 169 109 166 112 C169 115 169 120 165 123 C165 132 158 140 146 143 C134 146 120 144 108 140 Z'
        mouth=f'<ellipse cx="167" cy="116" rx="3.5" ry="6" fill="{LIP}"/><path d="M167 114 L177 114 L177 118 L167 118 Z" fill="{NP}"/><path d="M152 106 q3 5 0 10" stroke="#c98676" stroke-width="2" fill="none" stroke-linecap="round"/>'
    s+=f'<path d="{face}" fill="{BB}"/>'+mouth
    s+=f'<path d="M72 80 C76 58 96 45 120 46 C138 47 150 55 156 65 C140 57 118 57 100 65 C88 71 78 78 72 80 Z" fill="{HAIR}"/>'
    s+=f'<ellipse cx="104" cy="100" rx="9" ry="11" fill="#eab79f"/>'
    s+=f'<path d="M140 84 q7 5 14 0" stroke="{LINE}" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    s+=f'<circle cx="146" cy="110" r="9" fill="{BL}" opacity=".7"/>'
    return s
def bod(tx=0,ty=0): return f'<path d="M{86+tx} {136+ty} C {70+tx} {160+ty} {48+tx} {178+ty} {24+tx} 210 L {168+tx} 210 C {160+tx} {176+ty} {146+tx} {156+ty} {132+tx} {146+ty} Z" fill="{ONE}"/>'
F={}
F['line']=breast()+bod()+phead()+f'<path d="M180 97 L 196 99" stroke="{PL}" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/>'
F['open']=breast()+bod()+'<g transform="rotate(-10 120 140)">'+phead('open')+'</g>'
F['in']=breast(nip=False)+bod(52,-16)+'<g transform="translate(54 -16) rotate(-14 120 140)">'+phead('latched')+'</g>'
F['bad']=breast()+bod(33,-16)+'<g transform="translate(33 -16)">'+phead('shallow')+'</g>'
json.dump(F,open('/home/claude/mock/latch/frames2.json','w'))
html='<html><body style="background:#fbe2eb">'+''.join(f'<div style="display:inline-block;width:320px;margin:8px;background:#fdeef3">{svg(x)}</div>' for x in F.values())+'</body></html>'
open('/home/claude/mock/latch/test.html','w').write(html)
