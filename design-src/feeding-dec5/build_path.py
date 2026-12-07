import re,sys,json
cfg=json.load(open(sys.argv[1]))
files=cfg['files']; out=cfg['out']
first=open(files[0]).read()
head=first[:first.find('<body>')]
secs=[]
for f in files:
    s=open(f).read()
    secs+=[s[m.start():s.find('</section>',m.start())] for m in re.finditer(r'<section class="wph"',s)]
def piece(sec):
    a=sec.find('<div class="mo">')+len('<div class="mo">')
    b=sec.find('<div class="mi">',a)
    pic=sec[a:b].strip()
    mi=sec[b+len('<div class="mi">'):]
    t=mi.find('<div class="tipin">'); n=mi.find('<div class="nextb"')
    body=mi[:t if 0<=t<n else n]
    tip=mi[t:n] if 0<=t<n else ''
    foot=re.search(r'<div class="foot">.*?</svg></div>',mi,re.S)
    return pic,body,tip,(foot.group(0) if foot else '')
labs=re.findall(r'<div class="sp[^"]*"><i>\d</i><span>(.*?)</span>',secs[0])
P=[piece(x) for x in secs]
g=lambda r:re.search(r,secs[0],re.S).group(1)
kick,h1,lead=g(r'<div class="k">(.*?)</div>'),g(r'<h1>(.*?)</h1>'),g(r'<p class="lead">(.*?)</p>')
nv=re.search(r'<div class="nv">.*?</div>',secs[0],re.S).group(0)
seg=re.search(r'<div class="seg">.*?</div>',secs[0],re.S)
call=re.search(r'<div class="call">.*?</svg></div>',secs[-1],re.S)
E2=cfg.get('edits',{})
moms='';foots=[]
for i,(pic,body,tip,foot) in enumerate(P):
    e=E2.get(str(i),{})
    if 'tip' in e: tip=e['tip']
    for k,v in e.get('rep',{}).items(): body=body.replace(k,v); tip=tip.replace(k,v)
    if foot and foot not in foots: foots.append(foot)
    moms+=f'<div class="mom"><div class="mhd"><span class="dot">{i+1}</span><div class="mlab">{labs[i]}</div></div><div class="mo">{pic}<div class="mi">{body}{tip}</div></div></div>\n'
css=open('/home/claude/mock/path.css').read()
jump=''.join(f'<span class="{"on" if i==0 else ""}">{l}</span>' for i,l in enumerate(labs))
after=''
if cfg.get('foots')=='rows' and foots:
    after='<div class="mo endrows">'+''.join(foots)+'</div>'
elif foots:
    after=foots[0].replace('class="foot"','class="help2"')
if call: after+=call.group(0)
body=f'''<body><div><section class="wph">
 {nv}
 <div class="k">{kick}</div>
 <h1>{cfg.get('h1',h1)}</h1>
 <p class="lead">{cfg.get('lead',lead)}</p>
 {seg.group(0) if seg else ''}
 <div class="jump">{jump}</div>
 <div class="path">
{moms}<div class="mom end"><div class="mhd"><span class="dot">✓</span><div class="mlab">{cfg['endlab']}</div></div><p>{cfg['end']}</p></div>
 </div>
 {after}
</section></div></body></html>'''
open(out,'w').write(head.replace('</head>','<style>'+css+'</style></head>')+body)
print(out,len(P),labs)
