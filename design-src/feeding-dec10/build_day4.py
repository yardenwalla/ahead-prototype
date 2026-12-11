# Day of feeds v4 (Dec 10, evening). Yarden's flow: dots around the clock -> "every dot is more than a feed" -> one feed -> "and you're supposed to eat?"
# Second tab is the payoff: "A little room to breathe." Pumping: his clock changes before yours.
import json
from build_day import CSS, rows, IC
from build_day3 import CSS3, SUN, MOON
IC['hand'] = '<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4.5 13.5a1.5 1.5 0 0 1 2.4-1.8L7 12"/>'
CSS4 = '''<style>
.c1{background:rgba(255,255,255,.8);border-radius:16px;margin:16px 6px 0;padding:13px 14px}.c1 b{display:block;font-size:22px;font-weight:800;color:#8f2f5a;letter-spacing:-.3px}.c1 span{display:block;font-size:15px;line-height:1.42;color:#2f2430;margin-top:3px}
.c2{font-size:15px;line-height:1.42;color:#2f2430;margin:12px 6px 0}.c2 b{display:block;font-size:17px;margin-bottom:2px}
.strip div{min-width:64px}.strip div.s4 b{font-size:15px}.strip div.s4 span{font-size:12.5px}
</style>'''
def build(fname, eyebrow, title, lead, S, tracks, h3, cards, gk=None):
    S = dict(S); EX = S.pop('ex')
    a = S['a']; segc = ['s1', 's2', 's3', 's4'] if len(a['seg']) == 4 else ['s1', 's2', 's4']
    ml = 6 if all(not t[1] for t in tracks) else 76
    trk = ''
    for key, lab, cls in tracks:
        n = max(len(v[key]) for v in S.values())
        trk += (f'<em>{lab}</em>' if lab else '') + '<div class="dt">' + ''.join(f'<u id="{key}{i}" class="{cls}"></u>' for i in range(n)) + '</div>'
    segs = ''.join(f'<div class="{segc[i]}" id="g{i}"><b>{x}</b><span>{y}</span></div>' for i, (x, y, _) in enumerate(a['seg']))
    html = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS3 + CSS4 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 1 week</small></div><span></span></div>'
      f'<div class="k">{eyebrow}</div><h1>{title}</h1><p class="lead">{lead}</p>'
      '<div class="top"><div class="sw3"><button class="on" data-k="a" onclick="go(this.dataset.k)">These first weeks</button><button data-k="b" onclick="go(this.dataset.k)">As he grows</button></div>'
      f'<div class="h3">{h3}</div>'
      f'<div class="sm" style="margin-left:{ml}px"><span style="left:25%">{SUN}</span><span style="left:75%">{MOON}</span></div>'
      f'<div class="ac{" one" if ml == 6 else ""}">{trk}</div><div class="ax4" style="margin-left:{ml}px"><span>6 am</span><span>Noon</span><span>6 pm</span><span>Midnight</span><span>6 am</span></div>'
      f'<div class="c1" id="c1">{a["c1"]}</div><div class="dv"></div><div class="h3" id="h2">{a["h2"]}</div>'
      f'<div class="cy"><div class="tm"><span>9 am · Feed starts</span><span id="t1">{a["t1"]}</span></div><div class="strip">{segs}</div></div>'
      f'<p class="c2" id="c2">{a["c2"]}</p><p class="ex">{EX}</p></div>'
      + ''.join(f'<div class="c5"><h2>{h}</h2>{rows(r)}</div>' for h, r in cards)
      + (f'<div class="gk"><small>GOOD TO KNOW</small><b>{gk[0]}</b><span>{gk[1]}</span></div>' if gk else '')
      + '</section><script>const S=' + json.dumps(S) + ',TR=' + json.dumps([t[0] for t in tracks]) + ''';
const P=h=>(((h-6)%24+24)%24/24*100)+'%';
function go(k){const d=S[k];document.querySelectorAll('.sw3 button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 TR.forEach(t=>{for(let i=0;;i++){const e=document.getElementById(t+i);if(!e)break;const h=d[t][i];e.style.opacity=h===undefined?0:1;if(h!==undefined)e.style.left=P(h);}});
 d.seg.forEach((s,i)=>{const e=document.getElementById('g'+i);e.style.flexGrow=s[2];e.querySelector('b').textContent=s[0];e.querySelector('span').textContent=s[1]});
 c1.innerHTML=d.c1;h2.textContent=d.h2;t1.textContent=d.t1;c2.innerHTML=d.c2;}
go(location.hash==='#b'?'b':'a');
</script></body></html>''')
    open(fname, 'w').write(html)

NURSE = {
 'a': dict(f=[6.2, 8.6, 10.1, 12.4, 14.8, 16.4, 17.6, 18.9, 22, 1.2],
           c1='<b>8–12 feeds a day</b><span>That’s about every 2–3 hours, day and night. Sometimes even closer.</span>',
           h2='Every two hours goes fast.', t1='11 am · Next feed',
           seg=[('Nurse', '30 min', 30), ('Change & settle', '20 min', 20), ('70 min', 'Until the next feed', 70)],
           c2='Once he’s fed, changed and settled, you’ve got about an hour before it all starts again.'),
 'b': dict(f=[6.5, 9.5, 12.5, 15.5, 18.5, 21.2, 0.8, 4],
           c1='<b>7–9 feeds a day</b><span>About every 3 hours now, and he’s getting quicker at it.</span>',
           h2='And now, a real break.', t1='Noon · Next feed',
           seg=[('Nurse', '15 min', 15), ('Burp & play', '15 min', 15), ('2½ hours', 'Until the next feed', 150)],
           c2='<b>A little room to breathe.</b>More time for a walk, coffee with a friend or a lunch you actually finish.'),
 'ex': 'An example, not a schedule. Follow his cues and your plan.',
}
build('day4_nursing.html', 'NURSING', 'Didn’t we just do this?', 'If it feels like feeding is your whole day, you’re not imagining it.', NURSE,
  [('f', '', '')], 'Milk, around the clock.',
  [('A few things nobody tells you.', [
     ('clock', 'The clock starts with the first sip.', 'A feed at 9 means the next one comes around 11, not 2 hours after he’s done.'),
     ('drop', 'Some feeds are just snacks.', 'He might eat a little, then want more soon.'),
     ('up', 'Just when you found a rhythm…', 'A growth spurt can make him extra hungry for a few days. It passes.')])],
  gk=('You don’t have to do it all.', 'Feeding is a lot right now. Let others take the diapers, burps and dinner.'))

PUMP = {
 'a': dict(b=[6.2, 8.6, 10.1, 12.4, 14.8, 16.4, 17.6, 18.9, 22, 1.2], p=[6.7, 9.4, 10.9, 13.1, 15.4, 17, 18.3, 19.6, 22.9, 2.2],
           c1='<b>8–12 feeds a day</b><span>Plus 8–12 pumps of your own, and those come day and night, too.</span>',
           h2='About that two-hour break…', t1='11 am · Next feed',
           seg=[('Bottle', '20 min', 20), ('Burp & settle', '30 min', 30), ('Pump & wash', '25 min', 25), ('45 min', 'Until next feed', 45)],
           c2='By the time you’ve fed him, pumped and washed up, it’s almost time to start again.'),
 'b': dict(b=[7, 10, 13, 16, 19, 22, 2.5], p=[7.5, 10.5, 13.5, 16.5, 19.5, 22.5, 1.5, 4.5],
           c1='<b>Feeds start to spread out.</b><span>He may go longer between bottles, even if you’re still pumping just as often.</span>',
           h2='And now, a real break.', t1='Noon · Next feed',
           seg=[('Bottle', '15 min', 15), ('Burp & settle', '20 min', 20), ('Pump & wash', '25 min', 25), ('2 hours', 'Until next feed', 120)],
           c2='<b>A little room to breathe.</b>More time for a walk, coffee with a friend or a lunch you actually finish.'),
 'ex': 'An example, not a schedule. Tasks may overlap.',
}
build('day4_pumping.html', 'EXCLUSIVELY PUMPING', 'Feed. Pump. Wash. Repeat.', 'Feeding him is only part of the job.', PUMP,
  [('b', 'Bottles', ''), ('p', 'Pumps', 'p')], 'Two routines, one day.',
  [('When feeding and pumping collide.', [
     ('clock', 'It’s pump time, but he’s still eating.', 'Finish his feed, then pump. You don’t have to start at the exact minute.'),
     ('smile', 'He’s fussing and you’re nearly done.', 'A pacifier or your voice can buy you a few more minutes.'),
     ('hand', 'He needs picking up mid-pump.', 'Remove your flanges and set the bottles upright. Settle him, then finish pumping.')]),
   ('A few ways to get time back.', [
     ('parts', 'Get extra pump parts.', 'No more waiting for the last set to dry.'),
     ('bed', 'Pump while he’s awake.', 'No need to wait for a nap. Set him in a bassinet or play yard beside you.'),
     ('people', 'Split the jobs.', 'If someone else is around, they can feed him while you pump.')])],
  gk=('Aim for regular, not perfect.', 'A late or interrupted pump now and then is fine. What matters is pumping regularly.'))
print('ok')
