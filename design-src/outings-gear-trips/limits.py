import json,re,html
d=json.load(open('pages.json'))
def txt(s): return html.unescape(re.sub(r'<!--.*?-->','',re.sub(r'<[^>]+>','',s))).strip()
RULES=[('hero title',r'<section class="hero[^"]*"><div class="eyebrow">.*?</div><h1>(.*?)</h1>',40),
 ('hero lead',r'<div class="oa"><p>(.*?)</p>',60),('hero lead',r'<p class="lead">(.*?)</p>',60),
 ('card title',r'<section class="card[^"]*"><h2>(.*?)</h2>',40),
 ('card body',r'<section class="card [^"]*"><h2>.*?</h2>(?:<div class="corner">.*?</div>)?<p>(.*?)</p>',100),
 ('caption',r'<p class="more">(.*?)</p>',70),
 ('row title',r'<span class="t"><b>(.*?)</b>',40),('row sub',r'<span class="t"><b>.*?</b><small>(.*?)</small>',45),
 ('step sub',r'<li><i class="k">.*?</i><b>.*?</b><small>(.*?)</small>',45),
 ('feature body',r'<div class="copy">(?:<div class="eyebrow">.*?</div>)?<h2>.*?</h2><p>(.*?)</p>',90),
 ('pair sub',r'<figure[^>]*>.*?<small>(.*?)</small>',30),('tile sub',r'class="pt"[^>]*>.*?<small>(.*?)</small>',32),
 ('kit sub',r'<div class="kits">.*?</div>',0),('note',r'<div class="cnote">.*?<span>(.*?)</span>',70),('big sub',r'<div class="gt-big"><b>.*?</b><small>(.*?)</small>',50)]
bad=0
for k,h in d.items():
    h=re.sub(r'<svg[\s\S]*?</svg>','',h)
    for name,rx,lim in RULES:
        if not lim: continue
        for m in re.finditer(rx,h,re.S):
            t=txt(m.group(1))
            # age/feed variants: split
            for v in re.split(r'(?<=[.?!])(?=[A-Z])',t) if False else [t]:
                if len(v)>lim: bad+=1; print(f'{k:11} {name:12} {len(v):3}/{lim}  {v}')
print('over:',bad)
