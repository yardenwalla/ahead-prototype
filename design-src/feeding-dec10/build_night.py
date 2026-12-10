# Feeding · Milk feeds · "A night of feeds" (Dec 10): same shape as the day pages.
import json
from build_day import CSS, rows
CSS2 = '''<style>
.nt{position:relative;height:46px;border-radius:14px;background:#fff;margin-top:2px;overflow:hidden}
.nt i{position:absolute;top:8px;bottom:8px;border-radius:9px;background:#f6dbe4;transition:left .6s cubic-bezier(.5,0,.2,1),width .6s cubic-bezier(.5,0,.2,1)}
.nt i.lg{background:#b8708f;color:#fff;font-style:normal;font-size:12.5px;font-weight:700;display:grid;place-items:center;white-space:nowrap}
.nt u{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#8f4a68;border:2.5px solid #fff;box-shadow:0 0 0 1px #e9c6d3;transition:left .6s cubic-bezier(.5,0,.2,1),opacity .4s}
.ax{display:flex;justify-content:space-between;font-size:12px;color:#7d6a72;margin-top:6px}
.lg2{display:flex;gap:14px;font-size:12.5px;color:#6d5a62;margin-top:8px}.lg2 span{display:flex;align-items:center;gap:6px}
.lg2 em{width:10px;height:10px;border-radius:50%;background:#8f4a68;display:inline-block}.lg2 em.s{border-radius:3px;background:#f6dbe4;width:14px}
.wk h2{font-size:19px}.wk .sub{font-size:14px;color:#7d6a72;margin:2px 0 4px}
.lk{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f1ebe8;padding:12px 0;font-size:15px;font-weight:600;color:#8f2f5a}
.lk svg{width:16px;height:16px;fill:none;stroke:#8f4a68;stroke-width:2.2;stroke-linecap:round}
.tr{background:#fff6e3;border-radius:20px;padding:14px 16px;margin-top:14px}.tr small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#a3601f}
.tr b{display:block;font-size:17px;margin-top:4px}.tr span{display:block;font-size:14px;color:#6d5a62;margin-top:2px;line-height:1.4}
.hp{display:flex;gap:12px;align-items:center;background:#fff;border:1.5px solid #f3d3de;border-radius:20px;padding:12px 14px;margin-top:14px}
.hp .ib{background:#fdeef2}.hp b{display:block;font-size:15.5px}.hp span{display:block;font-size:13.5px;color:#7d6a72;margin-top:1px;line-height:1.4}
</style>'''
# Night 8 pm → 6 am (10 hrs). Feeds as points; sleep as the blocks between them; the longest stretch highlighted.
N0, NS = 20, 10
NIGHTS = {
 'a': dict(feeds=[23, 26, 28.5], n=[('3 feeds', 'after bedtime'), ('3 hrs', 'longest stretch')],
           b='Night feeds are still normal.', s='And it’s okay if he falls asleep feeding.'),
 'b': dict(feeds=[25, 28.5, 99], n=[('2 feeds', 'after bedtime'), ('5 hrs', 'longest stretch')],
           b='Longer stretches come and go.', s='A long night, then a short one. That’s normal now.'),
}
def blocks(feeds):
    pts=[N0]+[f for f in feeds if f<N0+NS]+[N0+NS]; out=[]
    for a,b in zip(pts,pts[1:]):
        out.append((a+(0.25 if a>N0 else 0.05), b-(0.25 if b<N0+NS else 0.05)))
    while len(out)<4: out.append((N0+NS,N0+NS))
    return out
P=lambda h:(h-N0)/NS*100
for k,d in NIGHTS.items():
    bl=blocks(d['feeds']); lens=[b-a for a,b in bl]; d['bl']=bl; d['lg']=lens.index(max(lens)); d['lgh']=d['n'][1][0]
A=NIGHTS['a']
blk=''.join(f'<i id="k{i}" class="{"lg" if i==A["lg"] else ""}" style="left:{P(a):.2f}%;width:{P(b)-P(a)+0:.2f}%">{A["lgh"] if i==A["lg"] else ""}</i>' for i,(a,b) in enumerate(A['bl']))
dots=''.join(f'<u id="f{i}" style="left:{P(min(f,N0+NS)):.2f}%;opacity:{1 if f<N0+NS else 0}"></u>' for i,f in enumerate(A['feeds']))
CLK='<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
html=('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">'+CSS+CSS2+'</head><body><section id="P">'
 '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
 '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 8 weeks</small></div><span></span></div>'
 '<div class="k">A NIGHT OF FEEDS</div><h1>Still on the night shift?</h1><p class="lead">Some babies are sleeping a little longer. Others are still regulars at the midnight milk bar.</p>'
 '<div class="top"><div class="sw"><button class="on" data-k="a" onclick="go(this.dataset.k)">One night</button><button data-k="b" onclick="go(this.dataset.k)">Another night</button></div>'
 f'<div class="cy"><div class="tm"><span>8 pm · Bedtime</span><span>6 am · Morning</span></div><div class="nt">{blk}{dots}</div>'
 '<div class="lg2"><span><em></em>A feed</span><span><em class="s"></em>Asleep</span></div></div>'
 f'<div class="st"><div><b id="n0">{A["n"][0][0]}</b><span>after bedtime</span></div><div><b id="n1">{A["n"][1][0]}</b><span>longest stretch</span></div></div>'
 f'<div class="cap"><b id="cb">{A["b"]}</b><span id="cs">{A["s"]}</span></div></div>'
 '<div class="c5 wk"><h2>Finally asleep. Do I wake him?</h2><p class="sub">It depends on how he’s feeding and growing.</p>'
 + rows([('up','Growing well at checkups?','With his pediatrician’s OK, let him sleep until he wakes hungry.'),
         ('clock','Gaining slowly or born early?','Ask his pediatrician how long he can go at night.')])
 + '<div class="lk">See how his sleep is changing <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div></div>'
 '<div class="tr"><small>A LITTLE TRICK</small><b>Keep nights boring.</b><span>Low lights, soft voices, diapers only if needed. Then back to bed, on his back.</span></div>'
 f'<div class="hp"><span class="ib"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></span><div><b>When to get help</b><span>Very sleepy and feeding poorly? Get care right away. Can’t wake him? Call 911.</span></div></div>'
 '<p class="nf">Examples, not schedules. Follow his cues.</p></section>'
 '<script>const N='+json.dumps(NIGHTS)+f',N0={N0},NS={NS};'+'''const P=h=>(h-N0)/NS*100+'%';
function go(k){const d=N[k];document.querySelectorAll('.sw button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 d.bl.forEach(([a,b],i)=>{const e=document.getElementById('k'+i);e.style.left=P(a);e.style.width=((b-a)/NS*100)+'%';e.className=i===d.lg?'lg':'';e.textContent=i===d.lg?d.lgh:''});
 d.feeds.forEach((f,i)=>{const e=document.getElementById('f'+i);e.style.left=P(Math.min(f,N0+NS));e.style.opacity=f<N0+NS?1:0});
 n0.textContent=d.n[0][0];n1.textContent=d.n[1][0];cb.textContent=d.b;cs.textContent=d.s;}
go(location.hash==='#b'?'b':'a');
</script></body></html>''')
open('night_milk.html','w').write(html)
print('ok')
