# Feeding · "A day of feeds" subpages (nursing, exclusively pumping), redesigned Dec 10.
# One pink top card: a switch, one feed cycle (start to start), and the day's total. Then one or two short white cards.
import json
CSS = '''<style>
@font-face{font-family:Figtree;font-weight:400;src:url(fonts/figtree-latin-400-normal.woff2)}
@font-face{font-family:Figtree;font-weight:500;src:url(fonts/figtree-latin-500-normal.woff2)}
@font-face{font-family:Figtree;font-weight:600;src:url(fonts/figtree-latin-600-normal.woff2)}
@font-face{font-family:Figtree;font-weight:700;src:url(fonts/figtree-latin-700-normal.woff2)}
@font-face{font-family:Figtree;font-weight:800;src:url(fonts/figtree-latin-800-normal.woff2)}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#ece6df;font-family:Figtree,sans-serif;color:#2f2430;-webkit-font-smoothing:antialiased}
#P{width:390px;margin:0 auto;background:#f7f4ee;padding:0 20px 28px;min-height:100vh}
.apb{display:flex;justify-content:space-between;align-items:center;padding:16px 0 6px}
.logo{font-weight:800;font-size:27px;letter-spacing:-1px;color:#2b2732}.logo i{font-style:normal;color:#c08a5a}
.av{width:40px;height:40px;border-radius:50%;background:#efe9e1;display:grid;place-items:center;font-weight:600;color:#3a3542}
.aph{display:grid;grid-template-columns:32px 1fr 32px;align-items:center;margin:6px 0 16px}
.aph svg{width:20px;height:20px;fill:none;stroke:#302d3c;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.aph div{text-align:center}.aph b{display:block;font-size:19px;font-weight:700;color:#2b2732}.aph small{font-size:13.5px;color:#6d666d}
.k{font-size:11.5px;font-weight:800;letter-spacing:1px;color:#9b4766}
h1{font-size:25px;line-height:1.18;letter-spacing:-.4px;margin:6px 0 6px;color:#2f2430}
.lead{font-size:15px;color:#6d666d;line-height:1.4}
.top{background:linear-gradient(160deg,#f9dde7,#fcebf0 60%,#fdf0ea);border-radius:24px;margin-top:16px;padding:10px 10px 14px}
.sw{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.sw button{border:0;border-radius:14px;padding:10px 0;font:700 14.5px Figtree;color:#3c1f2e;background:rgba(255,255,255,.45);cursor:pointer}
.sw button.on{background:#fff;box-shadow:0 2px 8px rgba(120,60,60,.08)}
.cy{padding:14px 6px 0}
.cy .tm{display:flex;justify-content:space-between;font-size:12.5px;color:#7d6a72;margin-bottom:6px}
.strip{display:flex;height:58px;border-radius:14px;overflow:hidden;background:#fff}
.strip div{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 3px;line-height:1.15;transition:flex-grow .6s cubic-bezier(.5,0,.2,1);flex:1 1 0;min-width:62px;overflow:hidden}
.strip b{font-size:12.5px;font-weight:700;line-height:1.1}.strip span{font-size:11.5px;white-space:nowrap;margin-top:1px}
.s1{background:#8f4a68;color:#fff}.s2{background:#f3c9d8;color:#3c1f2e}.s3{background:#b8708f;color:#fff}.s4{background:#fff;color:#3c1f2e}
.dl{margin:14px 6px 0;background:rgba(255,255,255,.7);border-radius:16px;padding:12px 12px 10px}
.dl .lb{display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;color:#3c1f2e;margin-bottom:8px}.dl .lb span{color:#8f2f5a}
.dt{position:relative;height:26px;border-radius:13px;background:linear-gradient(90deg,#e3e2f3 0%,#fbf0d9 30%,#fdf3e1 60%,#f3dfe8 78%,#e3e2f3 100%)}
.dt u{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#8f4a68;border:2px solid #fff;transition:left .6s cubic-bezier(.5,0,.2,1),opacity .4s}
.dl .ax2{display:flex;justify-content:space-between;font-size:11.5px;color:#7d6a72;margin-top:5px}
.st{margin-top:10px}
.st{display:grid;grid-template-columns:1fr 1fr;margin:14px 6px 0;background:rgba(255,255,255,.7);border-radius:16px;padding:12px 0}
.st.one{grid-template-columns:1fr}.st div{text-align:center}.st div+div{border-left:1px solid #f1d6dd}
.st b{display:block;font-size:22px;font-weight:800;color:#8f2f5a;letter-spacing:-.3px}.st span{display:block;font-size:12.5px;color:#6d5a62;margin-top:1px}
.cap{padding:14px 8px 2px}.cap b{display:block;font-size:17px;color:#2f2430}.cap span{display:block;font-size:14px;color:#7d6a72;margin-top:3px;line-height:1.4}
.c5{background:#fff;border-radius:22px;padding:16px 16px 6px;margin-top:14px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}
.c5 h2{font-size:19px;line-height:1.22;letter-spacing:-.3px;color:#2f2430;margin-bottom:4px}
.rw{display:flex;gap:12px;align-items:flex-start;padding:12px 0}
.rw+.rw{border-top:1px solid #f1ebe8}
.ib{width:36px;height:36px;border-radius:50%;display:grid!important;place-items:center;flex:none;margin:0!important}
.ib svg{width:19px;height:19px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.rw b{display:block;font-size:15.5px;color:#2f2430}.rw span{display:block;font-size:13.5px;color:#7d6a72;margin-top:2px;line-height:1.4}
.gk{background:#e9effb;border-radius:20px;padding:14px 16px;margin-top:14px}
.gk small{font-size:11px;font-weight:800;letter-spacing:.8px;color:#3d5a86}.gk b{display:block;font-size:17px;margin-top:4px;color:#25304a}.gk span{display:block;font-size:14px;color:#5d6478;margin-top:2px;line-height:1.4}
.nf{text-align:center;font-size:12.5px;color:#8d8590;margin:14px 0 0}
</style>'''
TINTS = ['#e6f5ec', '#e7effc', '#fff3dc', '#fdeee6', '#fdeef2']
IC = dict(
 clock='<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 drop='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',
 up='<path d="M4 16l5-5 4 4 7-7M15 8h5v5"/>',
 smile='<circle cx="12" cy="12" r="8.5"/><path d="M9 14.5a4 4 0 0 0 6 0M9.5 10h0M14.5 10h0"/>',
 parts='<path d="M8 4h8v4H8zM7 8h10l-1 12H8z"/>',
 bed='<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.5h.01"/>',
 people='<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M15 14.5c3 0 5.5 1.5 5.5 4.5"/>',
)
def rows(items):
    return ''.join(f'<div class="rw"><span class="ib" style="background:{TINTS[i%5]}"><svg viewBox="0 0 24 24">{IC[ic]}</svg></span><div><b>{t}</b><span>{s}</span></div></div>' for i, (ic, t, s) in enumerate(items))

def page(eyebrow, title, lead, states, cards, gk=None):
    first = states['a']
    cls = ['s1','s2','s4'] if len(first['seg'])==3 else ['s1','s2','s3','s4']
    segs = ''.join(f'<div class="{cls[i]}" id="g{i}"><b>{n}</b><span>{m}</span></div>' for i, (n, m, _) in enumerate(first['seg']))
    html = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 1 week</small></div><span></span></div>'
      f'<div class="k">{eyebrow}</div><h1>{title}</h1><p class="lead">{lead}</p>'
      '<div class="top"><div class="sw"><button class="on" data-k="a" onclick="go(this.dataset.k)">These first weeks</button><button data-k="b" onclick="go(this.dataset.k)">Around 2 months</button></div>'
      f'<div class="cy"><div class="tm"><span id="t0">{first["t"][0]}</span><span id="t1">{first["t"][1]}</span></div><div class="strip">{segs}</div></div>'
      + (f'<div class="dl"><div class="lb">Around the clock</div><div class="dt">' + ''.join(f'<u id="u{i}" style="left:{h/24*100:.1f}%"></u>' for i,h in enumerate(first['d'])) + f'</div><div class="ax2"><span>Midnight</span><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span></div></div>' if 'd' in first else '')
      + (f'<div class="st"><div><b id="n0">{first["n"][0][0]}</b><span id="l0">{first["n"][0][1]}</span></div><div><b id="n1">{first["n"][1][0]}</b><span id="l1">{first["n"][1][1]}</span></div></div>' if len(first['n'])==2 else f'<div class="st one"><div><b id="n0">{first["n"][0][0]}</b><span id="l0">{first["n"][0][1]}</span></div></div>') +
      f'<div class="cap"><b id="cb">{first["b"]}</b><span id="cs">{first["s"]}</span></div></div>'
      + ''.join(f'<div class="c5"><h2>{h}</h2>{rows(r)}</div>' for h, r in cards)
      + (f'<div class="gk"><small>GOOD TO KNOW</small><b>{gk[0]}</b><span>{gk[1]}</span></div>' if gk else '')
      + '<p class="nf">Examples, not schedules. Follow his cues.</p></section>'
      '<script>const S=' + json.dumps(states) + ''';
function go(k){const d=S[k];document.querySelectorAll('.sw button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 const tot=d.seg.reduce((a,s)=>a+s[2],0);d.seg.forEach((s,i)=>{const e=document.getElementById('g'+i);e.style.flexGrow=s[2];e.querySelector('b').textContent=s[0];e.querySelector('span').textContent=s[1]});
 t0.textContent=d.t[0];t1.textContent=d.t[1];n0.textContent=d.n[0][0];l0.textContent=d.n[0][1];if(d.n[1]){n1.textContent=d.n[1][0];l1.textContent=d.n[1][1];}if(d.d){for(let i=0;i<12;i++){const e=document.getElementById('u'+i);if(!e)break;const h=d.d[i];e.style.opacity=h===undefined?0:1;if(h!==undefined)e.style.left=(h/24*100)+'%';}}
 cb.textContent=d.b;cs.textContent=d.s;}
go(location.hash==='#b'?'b':'a');
</script></body></html>''')
    return html

NURSE = {
 'a': dict(t=['9 am · He starts feeding', '11 am · Next feed'], seg=[('Nurse', '30 min', 30), ('Change & settle', '20 min', 20), ('Left for you', '70 min', 70)],
           d=[1.5,4,6.5,9,11,14,16.5,19,20.5,22.5], n=[('10 feeds', 'in 24 hours'), ('5 hours', 'spent nursing')], b='Why it feels like a marathon.', s='About an hour, then it all starts again.'),
 'b': dict(t=['9 am · He starts feeding', 'Noon · Next feed'], seg=[('Nurse', '15 min', 15), ('Burp & play', '15 min', 15), ('Left for you', '2½ hours', 150)],
           d=[3,6.5,9,12,15,18,20,22.5], n=[('8 feeds', 'in 24 hours'), ('2 hours', 'spent nursing')], b='Now there’s room to breathe.', s='He drinks faster, and the gaps get longer.'),
}
open('day_nursing.html', 'w').write(page('A DAY OF FEEDS', 'Didn’t we just do this?', 'Newborns feed often, and each feed takes a while.', NURSE,
  [('A few things nobody tells you.', [
     ('clock', 'Count from the start.', 'Time between feeds starts when he starts feeding, not when he finishes.'),
     ('drop', 'Some feeds are just snacks.', 'After a short feed, he may want more soon. That’s normal.'),
     ('up', 'Some days, it’s nonstop again.', 'Growth spurts, often around 2 weeks and 2 months, pass in a few days.')])]))

PUMP = {
 'a': dict(t=['9 am · He starts feeding', '11 am · Next feed'], seg=[('Bottle', '20 min', 20), ('Burp & settle', '30 min', 30), ('Pump & wash', '25 min', 25), ('Until next feed', '45 min', 45)],
           n=[('7½ hours a day', '10 bottles, 10 pumps, and all the washing')], b='Why it feels like a marathon.', s='And somewhere in there, you’re supposed to eat and sleep.'),
 'b': dict(t=['9 am · He starts feeding', 'Noon · Next feed'], seg=[('Bottle', '15 min', 15), ('Burp & play', '20 min', 20), ('Pump & wash', '25 min', 25), ('Until next feed', '2 hours', 120)],
           n=[('About 5 hours a day', '7 bottles, 7 pumps, and the washing')], b='A little room to breathe.', s='Longer gaps make it easier to get out.'),
}
open('day_pumping.html', 'w').write(page('A DAY OF FEEDS · EXCLUSIVELY PUMPING', 'Feed. Pump. Wash. Repeat.', 'Feeding him is only part of the job.', PUMP,
  [('Him or the pump first?', [
     ('clock', 'Time to pump, but he’s still feeding?', 'Finish his feed first. A late pump is fine.'),
     ('smile', 'Mid-pump and he’s crying?', 'Talk to him or offer a pacifier. Or pause, and finish once he’s settled.')]),
   ('A few ways to get time back.', [
     ('parts', 'Get extra pump parts.', 'A clean set means no waiting for the last one to dry.'),
     ('bed', 'Keep him beside you.', 'His bassinet or play yard nearby. Your voice may settle him.'),
     ('people', 'Split the jobs.', 'If someone else is around, they feed him while you pump.')])],
  gk=('Aim for regular, not perfect.', 'A late or interrupted pump now and then is fine. What counts is pumping regularly.')))
print('ok')
