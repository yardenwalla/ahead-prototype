import re,sys
src_name=sys.argv[1]; out=sys.argv[2]
s=open(src_name).read()
head=s[:s.find('<body>')]
secs=[s[m.start():s.find('</section>',m.start())] for m in re.finditer(r'<section class="wph"',s)]
def piece(sec):
    a=sec.find('<div class="mo">')+len('<div class="mo">')
    b=sec.find('<div class="mi">',a)
    pic=sec[a:b].strip()
    mi=sec[b+len('<div class="mi">'):]
    t=mi.find('<div class="tipin">'); n=mi.find('<div class="nextb"')
    body=mi[:t if 0<=t<n else n]
    tip=mi[t:n] if 0<=t<n else ''
    foot=re.search(r'<div class="foot"><div><b>(.*?)</b><small>(.*?)</small>',mi)
    return pic,body,tip,foot
labs=re.findall(r'<div class="sp[^"]*"><i>\d</i><span>(.*?)</span>',secs[0])
P=[piece(x) for x in secs]
kick=re.search(r'<div class="k">(.*?)</div>',secs[0]).group(1)
h1=re.search(r'<h1>(.*?)</h1>',secs[0]).group(1)
lead=re.search(r'<p class="lead">(.*?)</p>',secs[0]).group(1)
nv=re.search(r'<div class="nv">.*?</div>',secs[0],re.S).group(0)
edits=json=None
import json
E2=json.loads(sys.argv[3]) if len(sys.argv)>3 else {}
moms=''
for i,(pic,body,tip,foot) in enumerate(P):
    for k,v in E2.get(str(i),{}).items():
        if k=='tip': tip=v; continue
        body=body.replace(k,v); tip=tip.replace(k,v)
    moms+=f'<div class="mom" id="m{i}"><span class="dot">{i+1}</span><div class="mlab">{labs[i]}</div><div class="mo">{pic}<div class="mi">{body}{tip}</div></div></div>\n'
foot=P[0][3]
endline=E2.get('end','In a couple of hours, he’ll start asking again.')
css='''<style>
.path{position:relative;padding-left:32px;margin-top:6px}
.path:before{content:"";position:absolute;left:11px;top:18px;bottom:26px;border-left:2px dashed #e3bccb}
.mom{position:relative;margin-bottom:18px}
.mom .dot{position:absolute;left:-32px;top:-1px;width:24px;height:24px;border-radius:50%;background:#8f2f5a;color:#fff;font-weight:800;font-size:12.5px;display:grid;place-items:center;box-shadow:0 0 0 4px var(--bg)}
.mlab{font-size:12.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#8f2f5a;margin:3px 0 8px}
.mom .pic{height:190px}
.mom h2{font-size:20px!important;margin-bottom:12px!important}
.mom .mi{padding:16px 16px 16px}
.mom .tipin{margin-bottom:0}
.mom.end{margin-bottom:6px}.mom.end .dot{background:#fff;color:#8f2f5a;border:2px solid #8f2f5a;width:20px;height:20px}
.mom.end p{margin:0;font-size:15px;color:#4a4350;line-height:1.45}
.jump{display:flex;gap:6px;position:sticky;top:0;z-index:5;background:var(--bg);padding:12px 0 12px;margin-top:4px}
.jump span{flex:1;text-align:center;padding:8px 0;border-radius:99px;background:#fff;border:1px solid var(--line);font-size:13.5px;font-weight:700;color:#6d6570}
.jump span.on{background:#8f2f5a;color:#fff;border-color:#8f2f5a}
.help2{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:14px 16px;margin-top:16px}
.help2 div{flex:1}.help2 b{display:block;font-size:15.5px}.help2 small{display:block;font-size:13.5px;color:#6d6570;margin-top:1px}
.help2 svg{width:18px;height:18px;stroke:#a8a1a6;fill:none;stroke-width:2}
</style>'''
jump=''.join(f'<span class="{"on" if i==0 else ""}">{l}</span>' for i,l in enumerate(labs))
body=f'''<body><div><section class="wph">
 {nv}
 <div class="k">{kick}</div>
 <h1>{h1}</h1>
 <p class="lead">{lead}</p>
 <div class="jump">{jump}</div>
 <div class="path">
{moms}<div class="mom end"><span class="dot" style="left:-30px">✓</span><div class="mlab">And around again</div><p>{endline}</p></div>
 </div>
 <div class="help2"><div><b>{foot.group(1) if foot else ''}</b><small>{foot.group(2) if foot else ''}</small></div><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>
</section></div></body></html>'''
open(out,'w').write(head.replace('</head>',css+'</head>')+body)
print(len(P),labs)
