import json
F=json.load(open('/home/claude/mock/latch/frames3.json'))
fw=open('/home/claude/mock/feedwalk.html').read()
head=fw[:fw.find('<body')]
css='''<style>
.lvis{background:#fcf1e8;padding:0;overflow:hidden}
.lvis svg{display:block;width:100%;height:auto}
.lcmp{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px;background:#fcf1e8}
.lcmp figure{margin:0;background:#fff;border-radius:16px;overflow:hidden;text-align:center;padding:0 0 9px}
.lcmp svg{display:block;width:100%;height:auto}
.lcmp b{display:block;font-size:15px;margin-top:8px}
.lcmp .g b{color:#3b5a92}.lcmp .x b{color:#8f2f5a}
.lchk{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px}
.lchk>div{border-radius:16px;padding:10px 12px}
.lchk .g{background:#f3f6fc}.lchk .x{background:#fdf0f4}
.lchk p{margin:0;font-size:14px;line-height:1.3;color:#3d3640;padding:4px 0}
.lchk p+p{border-top:1px solid rgba(120,90,110,.12)}
.lchk .ac{display:block;margin-top:4px;font-size:14.5px;font-weight:700}
.lchk .g .ac{color:#3b5a92}.lchk .x .ac{color:#8f2f5a}
</style>'''
head=head.replace('</head>',css+'</head>')
SV=lambda x,vb='0 0 320 190':f'<svg viewBox="{vb}">{x}</svg>'
labs=['Support','Line up','Open wide','Chin first','Check']
stepper='<div class="stepper">'+''.join(f'<div class="sp{" on" if i==0 else ""}"><i>{i+1}</i><span>{l}</span></div>' for i,l in enumerate(labs))+'</div>'
NB='<div class="nextb">Next<span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></div>'
FOOT='<div class="foot"><div><b>Not latching, or still pinching?</b><small>A lactation consultant can help, and may suggest a nipple shield</small></div><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>'
crop='118 52 140 112'
cmp=f'<div class="lvis lcmp"><figure class="g">{F["in_crop"]}<b>Deep</b></figure><figure class="x">{F["bad_crop"]}<b>Just the tip</b></figure></div>'
chk='<div class="lchk"><div class="g"><p>Lips flipped out</p><p>Round cheeks</p><p>Soft swallows</p><span class="ac">Keep going.</span></div><div class="x"><p>Lips tucked in</p><p>Dimpled cheeks</p><p>Clicking</p><span class="ac">Try again.</span></div></div>'
cards=[
 (f'<div class="vis lvis">{F["support"]}</div>','<h2>Support your breast.</h2><p class="sup">Make a C with your free hand, fingers well back from the darker area, so they’re out of his&nbsp;way.</p>'),
 (f'<div class="vis lvis">{F["line"]}</div>','<h2>Nose to nipple.</h2><p class="sup">Your hand behind his shoulders, not his head, so he can tip&nbsp;back.</p>'),
 (f'<div class="vis lvis">{F["open"]}</div>','<h2>Wait for the big yawn.</h2><p class="sup">Brush his top lip with your nipple. A little opening isn’t enough&nbsp;yet.</p>'),
 (f'<div class="vis lvis">{F["in"]}</div>','<h2>Now bring him in, fast.</h2><p class="sup">Chin first, so his bottom lip lands well below the&nbsp;nipple.</p>'),
 (cmp,'<h2>Is it a good latch?</h2>'+chk),
]
out=head+'<body><div>'
for i,(pic,body) in enumerate(cards):
    st=stepper if i==0 else ''
    foot=FOOT if i==len(cards)-1 else ''
    out+=f'''<section class="wph">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">A feed, start to finish</div>
 <h1>The latch, up close.</h1>
 <p class="lead">It takes a few tries. Most of it is good&nbsp;timing.</p>
 {st}
 <div class="mo">{pic}<div class="mi">{body}{NB}{foot}</div></div>
</section>'''
out+='</div></body></html>'
open('/home/claude/mock/latch_src.html','w').write(out)
