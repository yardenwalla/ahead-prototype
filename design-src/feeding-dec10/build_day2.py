# Day of feeds, alt top card (Dec 10): one 24-hour bar, every feed filled in, so the whole day reads at a glance.
import json
from build_day import CSS, rows
CSS2 = '''<style>
.dd{padding:16px 8px 0}
.dd .lb{display:flex;justify-content:space-between;align-items:baseline}
.dd .lb small{font-size:12.5px;color:#7d6a72}
.big{font-size:30px;font-weight:800;color:#8f2f5a;letter-spacing:-.5px;line-height:1}.big em{font-style:normal;font-size:15px;font-weight:600;color:#6d5a62;letter-spacing:0;margin-left:4px}
.bar{position:relative;height:48px;border-radius:12px;background:#fff;margin-top:10px;overflow:hidden}
.bar i{position:absolute;top:0;bottom:0;transition:left .6s cubic-bezier(.5,0,.2,1),width .6s cubic-bezier(.5,0,.2,1),opacity .4s}
.bar i.a{background:#8f4a68}.bar i.b{background:#f0c3d3}.bar i.c{background:#b8708f}
.ax3{display:flex;justify-content:space-between;font-size:12px;color:#7d6a72;margin-top:6px}
.lg3{display:flex;gap:14px;font-size:12.5px;color:#6d5a62;margin-top:10px}.lg3 span{display:flex;align-items:center;gap:6px}.lg3 em{width:12px;height:12px;border-radius:3px;display:inline-block}
</style>'''
def build(fname, eyebrow, title, lead, S, legend, cards, gk=None, wk='1 week'):
    a = S['a']; maxn = max(len(v['f']) for v in S.values()); parts = len(a['seg'])
    bars = ''.join(f'<i id="b{i}_{j}" class="{"abc"[j]}"></i>' for i in range(maxn) for j in range(parts))
    leg = ''.join(f'<span><em style="background:{c}"></em>{t}</span>' for t, c in legend)
    html = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS2 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      f'<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · {wk}</small></div><span></span></div>'
      f'<div class="k">{eyebrow}</div><h1>{title}</h1><p class="lead">{lead}</p>'
      '<div class="top"><div class="sw"><button class="on" data-k="a" onclick="go(this.dataset.k)">These first weeks</button><button data-k="b" onclick="go(this.dataset.k)">Around 2 months</button></div>'
      f'<div class="dd"><div class="lb"><div class="big"><span id="hv">{a["h"]}</span><em id="he">{a["he"]}</em></div><small id="fn">{a["fn"]}</small></div>'
      f'<div class="bar">{bars}</div><div class="ax3"><span>Midnight</span><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span></div>'
      f'<div class="lg3">{leg}</div></div>'
      f'<div class="cap"><b id="cb">{a["b"]}</b><span id="cs">{a["s"]}</span></div></div>'
      + ''.join(f'<div class="c5"><h2>{h}</h2>{rows(r)}</div>' for h, r in cards)
      + (f'<div class="gk"><small>GOOD TO KNOW</small><b>{gk[0]}</b><span>{gk[1]}</span></div>' if gk else '')
      + '<p class="nf">Examples, not schedules. Follow his cues.</p></section>'
      '<script>const S=' + json.dumps(S) + f',M={maxn},Q={parts};' + '''
function go(k){const d=S[k];document.querySelectorAll('.sw button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 for(let i=0;i<M;i++){let t=d.f[i];let x=t===undefined?24:t;for(let j=0;j<Q;j++){const e=document.getElementById('b'+i+'_'+j);const w=d.seg[j]/60;
   e.style.left=(x/24*100)+'%';e.style.width=(w/24*100)+'%';e.style.opacity=t===undefined?0:1;x+=w;}}
 hv.textContent=d.h;he.textContent=d.he;fn.textContent=d.fn;cb.textContent=d.b;cs.textContent=d.s;}
go(location.hash==='#b'?'b':'a');
</script></body></html>''')
    open(fname, 'w').write(html)

NURSE = {
 'a': dict(f=[0.3,2.7,5,7.4,9.8,12.3,14.8,17.3,19.4,21.6], seg=[30,20], h='5 hours', he='nursing', fn='10 feeds',
           b='Feels like all you do is feed? You’re right.', s='And your breaks come about an hour at a time.'),
 'b': dict(f=[0.5,3.5,6.5,9.5,12.5,15.5,18.5,21.5], seg=[15,15], h='2 hours', he='nursing', fn='8 feeds',
           b='Now there’s room to breathe.', s='He drinks faster, and the gaps get longer.'),
}
build('day2_nursing.html', 'A DAY OF FEEDS', 'Didn’t we just do this?', 'Newborns feed often, and each feed takes a while.', NURSE,
  [('Nursing', '#8f4a68'), ('Change & settle', '#f0c3d3')],
  [('A few things nobody tells you.', [
     ('clock', 'Count from the start.', 'Time between feeds starts when he starts feeding, not when he finishes.'),
     ('drop', 'Some feeds are just snacks.', 'After a short feed, he may want more soon. That’s normal.'),
     ('up', 'Some days, it’s nonstop again.', 'Growth spurts, often around 2 weeks and 2 months, pass in a few days.')])])

PUMP = {
 'a': dict(f=[0.3,2.7,5,7.4,9.8,12.3,14.8,17.3,19.4,21.6], seg=[20,25], h='7½ hours', he='a day', fn='10 bottles · 10 pumps',
           b='Feels like all you do is feed? You’re right.', s='Every feed comes with a pump and a wash.'),
 'b': dict(f=[0.5,3.5,6.5,9.5,12.5,15.5,18.5,21.5], seg=[15,25], h='5 hours', he='a day', fn='8 bottles · 8 pumps',
           b='A little room to breathe.', s='Longer gaps make it easier to get out.'),
}
build('day2_pumping.html', 'A DAY OF FEEDS · EXCLUSIVELY PUMPING', 'Feed. Pump. Wash. Repeat.', 'Feeding him is only part of the job.', PUMP,
  [('Bottle', '#8f4a68'), ('Pump & wash', '#f0c3d3')],
  [('Him or the pump first?', [
     ('clock', 'Time to pump, but he’s still feeding?', 'Finish his feed first. A late pump is fine.'),
     ('smile', 'Mid-pump and he’s crying?', 'Talk to him or offer a pacifier. Or pause, and finish once he’s settled.')]),
   ('A few ways to get time back.', [
     ('parts', 'Get extra pump parts.', 'A clean set means no waiting for the last one to dry.'),
     ('bed', 'Keep him beside you.', 'His bassinet or play yard nearby. Your voice may settle him.'),
     ('people', 'Split the jobs.', 'If someone else is around, they feed him while you pump.')])],
  gk=('Aim for regular, not perfect.', 'A late or interrupted pump now and then is fine. What counts is pumping regularly.'))
print('ok')
