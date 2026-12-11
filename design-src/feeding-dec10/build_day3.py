# Day of feeds v3 (Dec 10), Yarden's structure: how often (around the clock) -> how much (total) -> where the break went (one feed).
import json
from build_day import CSS, rows
CSS3 = '''<style>
.sw3{display:grid;grid-template-columns:1fr 1fr;background:rgba(255,255,255,.6);border-radius:16px;padding:4px}
.sw3 button{border:0;border-radius:13px;padding:10px 0;width:100%;text-align:center;font:700 14.5px Figtree,system-ui,sans-serif;color:#8f2f5a;background:transparent;cursor:pointer}
.sw3 button.on{background:#8f2f5a;color:#fff}
.h3{font-size:18px;font-weight:800;letter-spacing:-.2px;color:#2f2430;margin:18px 6px 0}
.ac{display:grid;grid-template-columns:62px 1fr;gap:10px 8px;align-items:center;margin:0 6px}.ac.one{grid-template-columns:1fr}
.ac em{font-style:normal;font-size:13px;font-weight:700;color:#2f2430}
.ac .dt{position:relative;height:32px;border-radius:15px;background:linear-gradient(90deg,#fbf0d9 0%,#fdf3e1 30%,#f6dbe4 58%,#e3e2f3 78%,#e3e2f3 92%,#f3e6ea 100%)}
.ac .dt u{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#8f4a68;border:2px solid #fff;transition:left .6s cubic-bezier(.5,0,.2,1),opacity .4s}
.ac .dt u.p{background:#c497b0;border-radius:4px;width:8px;height:16px;margin:-8px 0 0 -4px}
.ac .dt u.k{border-radius:4px;width:8px;height:16px;margin:-8px 0 0 -4px}
.ax4{display:flex;justify-content:space-between;font-size:12px;color:#7d6a72;margin:6px 6px 0}
.sm{position:relative;height:20px;margin:12px 6px 4px}.sm span{position:absolute;top:0;transform:translateX(-50%)}.sm svg{width:17px;height:17px;fill:none;stroke:#a35a7a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tot{background:rgba(255,255,255,.8);border-radius:16px;margin:16px 6px 0;padding:12px 12px 11px;text-align:center}
.tot b{display:block;font-size:26px;font-weight:800;color:#8f2f5a;letter-spacing:-.4px;line-height:1.1}
.tot span{display:block;font-size:14px;font-weight:600;color:#2f2430;margin-top:2px}.tot small{display:block;font-size:13px;color:#7d6a72;margin:6px auto 0;line-height:1.4}
.dv{height:1px;background:#efc9d6;margin:18px 6px 0}
.cy{padding:8px 6px 0}
.fn3{font-size:13px;color:#6d5a62;margin:10px 6px 0;line-height:1.4}
.ex{font-size:12px;color:#8d8590;text-align:center;margin:12px 6px 0}
.top{padding:10px 10px 14px}.strip div{min-width:72px}.strip b{font-size:12px}.cy .tm{margin-top:2px}
</style>'''
SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>'
MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
P = lambda h: ((h - 6) % 24) / 24 * 100      # 6 am → 6 am
def build(fname, eyebrow, title, lead, S, tracks, h3, cards, gk=None):
    ml = 6 if all(not t[1] for t in tracks) else 76
    a = S['a']; segc = ['s1', 's2', 's3', 's4'] if len(a['seg']) == 4 else ['s1', 's2', 's4']
    trk = ''
    for key, lab, cls in tracks:
        n = max(len(v[key]) for v in S.values())
        trk += (f'<em>{lab}</em>' if lab else '') + f'<div class="dt">' + ''.join(f'<u id="{key}{i}" class="{cls}"></u>' for i in range(n)) + '</div>'
    segs = ''.join(f'<div class="{segc[i]}" id="g{i}"><b>{n}</b><span>{m}</span></div>' for i, (n, m, _) in enumerate(a['seg']))
    html = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS3 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 1 week</small></div><span></span></div>'
      f'<div class="k">{eyebrow}</div><h1>{title}</h1><p class="lead">{lead}</p>'
      '<div class="top"><div class="sw3"><button class="on" data-k="a" onclick="go(this.dataset.k)">These first weeks</button><button data-k="b" onclick="go(this.dataset.k)">As he grows</button></div>'
      + f'<div class="h3">{h3}</div>' +
      f'<div class="sm" style="margin-left:{ml}px"><span style="left:25%">{SUN}</span><span style="left:75%">{MOON}</span></div>'
      f'<div class="ac{" one" if ml==6 else ""}">{trk}</div><div class="ax4" style="margin-left:{ml}px"><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span><span>6 am</span></div>'
      f'<div class="tot"><b id="tb">{a["tot"][0]}</b><span id="tl">{a["tot"][1]}</span><small id="ts">{a["tot"][2]}</small></div>'
      '<div class="dv"></div><div class="h3">Where does the time go?</div>'
      f'<div class="cy"><div class="tm"><span id="t0">{a["t"][0]}</span><span id="t1">{a["t"][1]}</span></div><div class="strip">{segs}</div></div>'
      +
      '<p class="ex">One possible day, not a schedule. Follow his cues.</p></div>'
      + ''.join(f'<div class="c5"><h2>{h}</h2>{rows(r)}</div>' for h, r in cards)
      + (f'<div class="gk"><small>GOOD TO KNOW</small><b>{gk[0]}</b><span>{gk[1]}</span></div>' if gk else '')
      + '</section><script>const S=' + json.dumps(S) + ',TR=' + json.dumps([t[0] for t in tracks]) + ''';
const P=h=>(((h-6)%24+24)%24/24*100)+'%';
function go(k){const d=S[k];document.querySelectorAll('.sw3 button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 TR.forEach(t=>{for(let i=0;;i++){const e=document.getElementById(t+i);if(!e)break;const h=d[t][i];e.style.opacity=h===undefined?0:1;if(h!==undefined)e.style.left=P(h);}});
 d.seg.forEach((s,i)=>{const e=document.getElementById('g'+i);e.style.flexGrow=s[2];e.querySelector('b').textContent=s[0];e.querySelector('span').textContent=s[1]});
 tb.textContent=d.tot[0];ts.textContent=d.tot[2];t0.textContent=d.t[0];t1.textContent=d.t[1];const f=document.getElementById('fn');if(f)f.textContent=d.fn;}
go(location.hash==='#b'?'b':'a');
</script></body></html>''')
    open(fname, 'w').write(html)

day10 = [6.8, 9, 11.4, 13.8, 16, 18.3, 20.4, 22.6, 1.2, 3.8]
day8 = [7, 10, 13, 16, 19, 22, 1.5, 4.3]
NURSE = {
 'a': dict(f=day10, tot=('8+ hours', 'Nursing, changing and settling, every day', 'A full workday, nights included. It’s not just you.'),
           t=['9 am · He starts nursing', '11 am · Next feed'], seg=[('Nurse', '30 min', 30), ('Change & settle', '20 min', 20), ('Your break', '70 min', 70)]),
 'b': dict(f=day8, tot=('About 4 hours', 'Nursing, changing and settling, every day', 'Still a lot. But your breaks are growing.'),
           t=['9 am · He starts nursing', 'Noon · Next feed'], seg=[('Nurse', '15 min', 15), ('Burp & play', '15 min', 15), ('Your break', '2½ hours', 150)]),
}
build('day3_nursing.html', 'NURSING', 'Didn’t we just do this?', 'If it feels like feeding is your whole day, you’re not imagining it.', NURSE,
  [('f', '', '')], 'Milk, around the clock.',
  [('A few things nobody tells you.', [
     ('clock', 'The clock starts with the first sip.', 'Started at 9? Expect the next one near 11.'),
     ('drop', 'Some feeds are just snacks.', 'He may want more soon after. That’s normal.'),
     ('up', 'Some days, it’s nonstop again.', 'Likely a growth spurt. It passes in a few days.')])],
  gk=('You don’t have to do it all.', 'Feeding is a lot right now. Let others take diapers, burps and dinner.'))

PUMP = {
 'a': dict(b=day10, p=[7.6, 9.8, 12.2, 14.6, 16.8, 19.1, 21.2, 23.4, 2, 4.6], tot=('12+ hours', 'Bottles, baby care, pumping and washing', 'Over half your day. It’s not just you.'),
           t=['9 am · He starts feeding', '11 am · Next feed'], seg=[('Bottle', '20 min', 20), ('Baby care', '30 min', 30), ('Pump & wash', '25 min', 25), ('Your break', '45 min', 45)],
           fn='Just 45 minutes until his next feed. And somewhere in there, you need to eat, too.'),
 'b': dict(b=[7, 10, 13, 16, 19, 22, 2.5], p=[7.8, 10.8, 13.8, 16.8, 19.8, 22.8, 1.5, 4.5], tot=('About 7 hours', 'Bottles, baby care, pumping and washing', 'Still a lot. But your breaks are growing.'),
           t=['9 am · He starts feeding', 'Noon · Next feed'], seg=[('Bottle', '15 min', 15), ('Baby care', '20 min', 20), ('Pump & wash', '25 min', 25), ('Your break', '2 hours', 120)],
           fn='Two hours until his next feed. Enough to eat, rest or get out.'),
}
build('day3_pumping.html', 'EXCLUSIVELY PUMPING', 'Feed. Pump. Wash. Repeat.', 'If it feels like feeding is your whole day, you’re not imagining it.', PUMP,
  [('b', 'Bottles', ''), ('p', 'Pumps', 'p')], 'Bottles and pumps, around the clock.',
  [('A few ways to get time back.', [
     ('parts', 'Get extra pump parts.', 'A clean set means no waiting for the last one to dry.'),
     ('bed', 'Give him a spot beside you.', 'A bassinet or play yard nearby. Your voice may settle him.'),
     ('people', 'Split the jobs.', 'If someone else is around, they feed him while you pump.')]),
   ('When both need you at once.', [
     ('clock', 'Time to pump, but he’s still eating?', 'Finish his feed first. Regular matters more than the exact minute.'),
     ('smile', 'Mid-pump and he needs you?', 'Pause and set the bottles upright. Finish once he’s settled.')])],
  gk=('Aim for regular, not perfect.', 'A late or interrupted pump now and then is fine.'))
print('ok')
