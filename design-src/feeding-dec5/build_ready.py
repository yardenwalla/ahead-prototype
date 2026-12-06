import sys
P=dict(zip(['thaw','warm','swirl'],sys.argv[1:4])) if len(sys.argv)>3 else {'thaw':'assets/feeding_new/sp-spoon.png','warm':'assets/feeding_new/sp-spoon.png','swirl':'assets/feeding_new/sp-spoon.png'}
s=open('feedwalk_bottle2.html').read(); head=s[:s.index('<body>')+6]
import re
bh=open('bottle_head.html').read()
css=[]
for m in re.finditer(r'([^{}]+)\{([^}]*)\}',bh):
    sel=m.group(1).strip()
    if any(sel.startswith(p) for p in ['.rows2','.r2','.rows3','.r3']): css.append(sel+'{'+m.group(2)+'}')
head=head.replace('</style>','\n'.join(css)+'''
.chev{width:18px;height:18px;fill:none;stroke-width:2}.r2 .chev{stroke:#a8a1a6}
.stepper{grid-template-columns:repeat(3,1fr)!important}.stepper:before{left:17%!important;right:17%!important}
.sup{margin:4px 0 12px;font-size:15px;line-height:1.45;color:#4a4350}
</style>''',1)
chev='<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
I=dict(NOSE='<path d="M12 4c-2 4-3 7-3 10a3 3 0 0 0 6 0c0-3-1-6-3-10z"/>',TEMP='<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z"/>',CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>')
def r3(bg,ic,b,sp): return f'<div class="r3"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{I[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
def tag(x,y,t): return f'<span class="tag" style="left:{x};top:{y}"><i></i>{t}</span>'
labels=['Thaw','Warm','Swirl']
def stepper(on): return '<div class="stepper">'+''.join(f'<div class="sp{" done" if i<on else (" on" if i==on else "")}"><i>{i+1}</i><span>{l}</span></div>' for i,l in enumerate(labels))+'</div>'
V=[dict(img=P['thaw'],tag=tag('6%','14%','In a hurry? Warm water'),h='Plan ahead, if you can.',p='Thaw it overnight in the fridge. In a hurry? A bowl of warm water works too.',nxt='Next: Warm'),
   dict(img=P['warm'],tag=tag('6%','14%','A warm bath, not a hot one'),h='A warm bath, not the microwave.',p='A few minutes in warm water is plenty. Microwaves heat unevenly and can scald.',nxt='Next: Swirl'),
   dict(img=P['swirl'],tag=tag('50%','14%','That creamy layer'),h='That creamy layer? Totally normal.',p='The fat rises to the top. Give it a gentle swirl, then a few drops on your wrist.',nxt='Done')]
for on,v in enumerate(V):
    body=f'''<div><section class="wph" id="R{on}">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Getting pumped milk ready</div>
 <h1>From the fridge to his little tummy.</h1>
 <p class="lead">Your milk might look a little different after a stay in the fridge. That’s okay.</p>
 {stepper(on)}
 <div class="mo"><div class="pic"><img src="{v['img']}" style="object-position:50% 55%">{v['tag']}</div><div class="mi"><h2>{v['h']}</h2><p class="sup">{v['p']}</p><div class="nextb">{v['nxt']}<span>{chev}</span></div></div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Good to know</h2><div class="rows3">
  {r3('var(--t3)','NOSE','Smells a little soapy?','Often totally normal. If he drinks it, it’s fine.')}
  {r3('var(--t2)','TEMP','Warm is optional.','Room temperature or even cold is fine if he takes it.')}
 </div></div></div>
 <div class="rows2" style="margin-top:12px"><div class="r2"><span class="i" style="background:var(--t5)"><svg viewBox="0 0 24 24">{I['CLOCK']}</svg></span><div><b>Can I still use this milk?</b><span>The clock changes once it’s warmed.</span></div>{chev}</div></div>
</section></div>'''
    open(f'ready_s{on}.html','w').write(head+body+'</body></html>')
