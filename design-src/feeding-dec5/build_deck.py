import re,sys,json
exec(open('build_path.py').read().split("E2=cfg.get('edits',{})")[0])
E2=cfg.get('edits',{})
cards=[];foots=[]
for i,(pic,body,tip,foot) in enumerate(P):
    e=E2.get(str(i),{})
    if 'tip' in e: tip=e['tip']
    for k,v in e.get('rep',{}).items(): body=body.replace(k,v); tip=tip.replace(k,v)
    if cfg.get('foots')=='incard' and foot: body=body+foot; foot=''
    if foot and foot not in foots: foots.append(foot)
    cards.append(f'<div class="mo dk">{pic}<div class="mi">{body}{tip}</div></div>')
after=''
if cfg.get('foots')=='rows' and foots: after='<div class="mo endrows">'+''.join(foots)+'</div>'
elif foots: after=foots[0].replace('class="foot"','class="help2"')
if cfg.get('staticfoot'): after+=cfg['staticfoot']
if call: after+=call.group(0)
css=open('path.css').read()+'''
.deck{position:relative;margin:0 -20px 0 0;overflow:hidden}.deck .dk+.dk{position:absolute;left:346px;top:0;bottom:0;overflow:hidden}
.deck .dk{flex:none;width:336px}
.deck .pic{height:200px!important}
.dk h2{font-size:20px!important;margin-bottom:10px!important}
.dk .mi>*:last-child{margin-bottom:0!important}
.jump .n{display:inline-block;font-size:11.5px;opacity:.75;margin-right:4px}
'''
secs_out=''
for i in range(len(P)):
    jump=''.join(f'<span class="{"on" if k==i else ""}">{l}</span>' for k,l in enumerate(labs))
    deck=''.join(cards[i:i+2])
    secs_out+=f'''<div><section class="wph">
 {nv}
 <div class="k">{kick}</div>
 <h1>{h1}</h1>
 <p class="lead">{lead}</p>
 {seg.group(0) if seg else ''}
 <div class="jump">{jump}</div>
 <div class="deck">{deck}</div>
 {after}
</section></div>'''
open(cfg['out'],'w').write(head.replace('</head>','<style>'+css+'</style></head>')+'<body>'+secs_out+'</body></html>')
print(cfg['out'],len(P))
