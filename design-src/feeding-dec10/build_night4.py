# Feeding · Milk feeds · night page v4 (Dec 10). One job: "When will night feeds ease, and how do I get through until then?"
import json
from build_day import CSS, rows, IC
IC['moon'] = '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
IC['crib'] = '<path d="M4 6v14M20 6v14M4 16h16M4 10h16M8 10v6M12 10v6M16 10v6"/>'
IC['cool'] = '<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6h6v2M4 12h16"/>'
CSS4 = '''<style>
.nv{background:#363852;border-radius:24px;margin-top:16px;padding:10px 10px 14px;color:#fff}
.nv .sw{grid-template-columns:1fr 1fr 1fr}.nv .sw button{background:rgba(255,255,255,.08);color:#d9dbec;font-size:13.5px}.nv .sw button.on{background:#fff;color:#2f2a45}
.tl{padding:16px 6px 0}.tl .lb{display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:6px}.tl .lb span{color:#f2b5cf;font-weight:600}
.tk{position:relative;height:32px;border-radius:16px;background:rgba(255,255,255,.1)}
.tk i{position:absolute;top:8px;bottom:8px;border-radius:8px;background:#e6d7b0;color:#3a3050;font-style:normal;font-size:11.5px;font-weight:700;display:grid;place-items:center;white-space:nowrap;overflow:hidden;transition:all .6s cubic-bezier(.5,0,.2,1)}
.tk u{position:absolute;top:50%;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#f2b5cf;border:3px solid #4b4d6c;transition:all .6s cubic-bezier(.5,0,.2,1)}
.tk u.mb{background:transparent;border:2px dashed #f2b5cf}
.tk u.pm{background:#c9b8e6}
.tl2{margin-top:10px}.tl2 .lb span{color:#c9b8e6}
.ax{display:flex;justify-content:space-between;font-size:12px;color:#aeb0c8;margin-top:6px}
.nv .cap{padding:16px 8px 0}.nv .cap b{color:#fff}.nv .cap span{color:#c9cade}
.nv .lk{display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,.12);margin:14px 8px 0;padding-top:12px;font-size:14.5px;font-weight:600;color:#f2b5cf}
.nv .lk svg{width:16px;height:16px;fill:none;stroke:#f2b5cf;stroke-width:2.2;stroke-linecap:round}
.tr{background:#fff6e3;border-radius:20px;padding:14px 16px;margin-top:14px}.tr small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#a3601f}
.tr b{display:block;font-size:17px;margin-top:4px}.tr span{display:block;font-size:14px;color:#6d5a62;margin-top:2px;line-height:1.4}
</style>'''
N0, NS = 20, 10   # 8 pm bedtime → 6 am
# feeds: list of (hour, kind) kind f=feed, m=maybe; pumps: hours; st=(label for first stretch, from, to)
S = {
 'a': dict(f=[(24.5,'f'),(27.5,'f')], st=(20,24.5,'4½ hrs'), nf='2 feeds', p=[22.5,26.5], np='2 pumps',
           b='Night feeds are still normal.', s='Every 3 to 5 hours is typical, nights too.',
           pb='He’s asleep. Why aren’t you?', ps='Your supply still needs a night pump for now.'),
 'b': dict(f=[(25.5,'f'),(29.6,'x')], st=(20,25.5,'5½ hrs'), nf='1 feed', p=[22.5,27.5], np='2 pumps',
           b='His first stretch grows.', s='By 4 months, many go 5+ hours between feeds.',
           pb='Supply steady? Stretch the gap.', ps='Often around 3–4 months. Go little by little.'),
 'c': dict(f=[(27.5,'m'),(29.6,'x')], st=(20,27,'7+ hrs'), nf='Maybe 1', p=[22.5,31], np='1 pump',
           b='Many no longer need one.', s='Some still wake for one. That’s normal too.',
           pb='Some drop the night pump.', ps='Too full? Pump just enough for comfort.'),
}
P = lambda h: (h - N0) / NS * 100
def page(pump):
    a = S['a']
    dots = ''.join(f'<u id="d{i}" class="{"mb" if k=="m" else ""}" style="left:{P(min(h,N0+NS)):.2f}%;opacity:{0 if k=="x" else 1}"></u>' for i,(h,k) in enumerate(a['f']))
    bar = f'<i id="br" style="left:2%;width:{P(a["st"][1])-5:.1f}%">{a["st"][2]}</i>'
    you = ''
    if pump:
        pd = ''.join(f'<u id="p{i}" class="pm" style="left:{P(min(h,N0+NS)):.2f}%;opacity:1"></u>' for i,h in enumerate(a['p']))
        you = f'<div class="tl tl2" style="padding-top:0"><div class="lb">You<span id="np">{a["np"]}</span></div><div class="tk">{pd}</div></div>'
    him = 'Him' if pump else 'One night'
    cb, cs = (a['pb'], a['ps']) if pump else (a['b'], a['s'])
    if pump:
        rws = rows([('moon','Pump right before bed.','Then sleep when he does. His first stretch is often the longest.'),
                    ('cool','Set up by your bed.','A cooler and spare parts mean no midnight trips to the kitchen.'),
                    ('people','Split the night shift.','Someone feeds him while you pump.')])
    else:
        rws = rows([('moon','Go to bed when he does.','His first stretch is often the longest.'),
                    ('crib','Keep him close.','Room-sharing makes night feeds easier. His own safe sleep space, in your room.'),
                    ('people','Share one feed.','If he takes a bottle, someone else can do one while you sleep.')])
    js = json.dumps({k:dict(f=v['f'],st=v['st'],nf=v['nf'],p=v['p'],np=v['np'],b=(v['pb'] if pump else v['b']),s=(v['ps'] if pump else v['s'])) for k,v in S.items()})
    return ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS4 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>'
      '<div class="k">FEEDING AT NIGHT</div><h1>Still on the night shift?</h1><p class="lead">' + ('Feeds, then pumps. Here’s when it gets easier.' if pump else 'Night feeds won’t last forever. Here’s when they start to ease.') + '</p>'
      '<div class="nv"><div class="sw"><button class="on" data-k="a" onclick="go(this.dataset.k)">Now</button><button data-k="b" onclick="go(this.dataset.k)">4 months</button><button data-k="c" onclick="go(this.dataset.k)">6 months</button></div>'
      f'<div class="tl"><div class="lb">{him}<span id="nf">{a["nf"]}</span></div><div class="tk">{bar}{dots}</div></div>' + you +
      '<div class="tl" style="padding-top:0"><div class="ax"><span>8 pm · Bedtime</span><span>6 am</span></div></div>'
      f'<div class="cap"><b id="cb">{cb}</b><span id="cs">{cs}</span></div>'
      '<div class="lk">See how his sleep is changing <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div></div>'
      '<div class="c5"><h2>' + ('Until then, protect your sleep.') + '</h2>' + rws + '</div>'
      '<div class="tr"><small>A LITTLE TRICK</small><b>Keep nights boring.</b><span>Low lights, soft voices, diapers only if needed. He’ll learn night is for sleeping.</span></div>'
      '<p class="nf">Examples, not schedules. Follow his cues.</p></section>'
      '<script>const S=' + js + f',N0={N0},NS={NS},PU={"true" if pump else "false"};' + '''const P=h=>((h-N0)/NS*100)+'%';
function go(k){const d=S[k];document.querySelectorAll('.sw button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 d.f.forEach(([h,t],i)=>{const e=document.getElementById('d'+i);e.style.left=P(Math.min(h,N0+NS));e.style.opacity=t==='x'?0:1;e.className=t==='m'?'mb':''});
 br.style.width=((d.st[1]-N0)/NS*100-5)+'%';br.textContent=d.st[2];nf.textContent=d.nf;
 if(PU){d.p.forEach((h,i)=>{const e=document.getElementById('p'+i);e.style.left=P(Math.min(h,N0+NS));e.style.opacity=h<N0+NS?1:0});np.textContent=d.np;}
 cb.textContent=d.b;cs.textContent=d.s;}
go({'#b':'b','#c':'c'}[location.hash]||'a');
</script></body></html>''')
if __name__=='__main__': open('night4_nurse.html','w').write(page(False)); open('night4_pump.html','w').write(page(True)); print('ok')
