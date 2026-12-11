# Feeding · Milk feeds · night pages for nursing and formula families (Dec 10, after the pumping page v5).
# Job (both): "Night feeds are still normal. When do they ease, and how do I get more sleep until then?"
# Nursing: only you can feed, so protect your sleep, and move him back to his own bed after feeding in bed (AAP).
# Formula: anyone can do a night bottle, so take shifts; mix it safely (CDC); no cereal in the bottle (AAP).
import json
from build_day import CSS, rows, IC
from build_night4 import CSS4, N0, NS, P
IC['scoop'] = '<path d="M8 3h8v4l2 3v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V10l2-3z"/><path d="M6 13h12"/>'
IC['fridge'] = '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v2M9 13v3"/>'
CSS6 = '''<style>.tr.wr{background:#fff3d6}.tr.wr small{color:#9a5a12}.nv .lb{color:#fff}</style>'''
S = {
 'a': dict(f=[(24.5,'f'),(27.5,'f')], st=(20,24.5,'4½ hrs'), nf='2 feeds'),
 'b': dict(f=[(25.5,'f'),(29.6,'x')], st=(20,25.5,'5½ hrs'), nf='1 feed'),
 'c': dict(f=[(27.5,'m'),(29.6,'x')], st=(20,27,'7+ hrs'), nf='Maybe 1'),
}
IC['busy'] = '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'
IC['tooth'] = '<path d="M7 3c-2 0-3 2-3 4 0 3 1 5 2 8 1 4 1 6 2.5 6S10 17 12 17s2 4 3.5 4S17 19 18 15c1-3 2-5 2-8 0-2-1-4-3-4-2 0-3 1-5 1S9 3 7 3z"/>'
IC['bowl'] = '<path d="M4 11h16a8 8 0 0 1-16 0zM9 7c0-1 1-2 2-2M13 7c0-1 1-2 2-2"/>'
CAP4 = ('Nights can go either way.', 'Some babies sleep longer. Others wake more for a while. Both are normal.')
COPY = {
 'nurse': dict(
   lead='Night nursing is still normal, and it won’t last forever.',
   cap={'a': ('Night feeds are still normal.', 'Every 3 to 5 hours is typical, nights too.'),
        'b': CAP4,
        'c': ('Many no longer need one.', 'Breastfed babies may still wake for one. That’s normal, too.')},
   h2='What’s new at night.',
   rows=[('busy', 'Busy days, hungry nights.', 'Around 4 months, he may nurse less by day and make up for it at night.'),
         ('moon', 'Not every wake is hunger.', 'His sleep is maturing, so he may wake between sleep cycles.'),
         ('drop', 'Night feeds help your supply.', 'Your milk-making hormone peaks at night.')],
   tr=('', 'A LITTLE TRICK', 'Send in a stand-in.', 'If he settles without a feed, he may have wanted comfort, not milk.')),
 'formula': dict(
   lead='Night bottles are normal, and anyone can do them.',
   cap={'a': ('Night bottles are still normal.', 'Every 3 to 5 hours is typical, nights too.'),
        'b': CAP4,
        'c': ('Many no longer need one.', 'Some still wake for a bottle. That’s normal, too.')},
   h2='What’s new at night.',
   rows=[('moon', 'Not every wake is hunger.', 'If he takes a few sips and drifts off, he may want comfort more than milk.'),
         ('bowl', 'Skip cereal in the bottle.', 'Doctors advise against it. It can mean too many calories.'),
         ('tooth', 'First tooth? Brush before bed.', 'Once teeth come in, brush after the last bottle of the night.')],
   tr=('wr', 'WORTH KNOWING', 'No bottle in the crib.', 'Falling asleep with a bottle can harm new teeth. Feed him, then lay him down.')),
}
def page(kind):
    c = COPY[kind]; a = S['a']
    dots = ''.join(f'<u id="d{i}" class="{"mb" if k=="m" else ""}" style="left:{P(min(h,N0+NS)):.2f}%;opacity:{0 if k=="x" else 1}"></u>' for i,(h,k) in enumerate(a['f']))
    bar = f'<i id="br" style="left:2%;width:{P(a["st"][1])-5:.1f}%">{a["st"][2]}</i>'
    W = (lambda t: t.replace('feeds', 'bottles').replace('feed', 'bottle')) if kind == 'formula' else (lambda t: t)
    a = dict(a, nf=W(a['nf']))
    js = json.dumps({k: dict(f=v['f'], st=v['st'], nf=W(v['nf']), b=c['cap'][k][0], s=c['cap'][k][1]) for k, v in S.items()})
    cls, kick, tb, ts = c['tr']
    return ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' + CSS + CSS4 + CSS6 + '</head><body><section id="P">'
      '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
      '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Feeding</b><small>Leo · 9 weeks</small></div><span></span></div>'
      f'<div class="k">FEEDING AT NIGHT</div><h1>Still on the night shift?</h1><p class="lead">{c["lead"]}</p>'
      '<div class="nv"><div class="sw"><button class="on" data-k="a" onclick="go(this.dataset.k)">Now</button><button data-k="b" onclick="go(this.dataset.k)">4 months</button><button data-k="c" onclick="go(this.dataset.k)">6 months</button></div>'
      f'<div class="tl"><div class="lb">One night<span id="nf">{a["nf"]}</span></div><div class="tk">{bar}{dots}</div></div>'
      '<div class="tl" style="padding-top:0"><div class="ax"><span>8 pm · Bedtime</span><span>6 am</span></div></div>'
      f'<div class="cap"><b id="cb">{c["cap"]["a"][0]}</b><span id="cs">{c["cap"]["a"][1]}</span></div>'
      '<div class="lk">See how his sleep is changing <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div></div>'
      f'<div class="c5"><h2>{c["h2"]}</h2>' + rows(c['rows']) + '</div>'
      f'<div class="tr {cls}"><small>{kick}</small><b>{tb}</b><span>{ts}</span></div>'
      '<p class="nf">Examples, not schedules. Follow his cues.</p></section>'
      '<script>const S=' + js + f',N0={N0},NS={NS};' + '''const P=h=>((h-N0)/NS*100)+'%';
function go(k){const d=S[k];document.querySelectorAll('.sw button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 d.f.forEach(([h,t],i)=>{const e=document.getElementById('d'+i);e.style.left=P(Math.min(h,N0+NS));e.style.opacity=t==='x'?0:1;e.className=t==='m'?'mb':''});
 br.style.width=((d.st[1]-N0)/NS*100-5)+'%';br.textContent=d.st[2];nf.textContent=d.nf;cb.textContent=d.b;cs.textContent=d.s;}
go({'#b':'b','#c':'c'}[location.hash]||'a');
</script></body></html>''')
if __name__ == '__main__':
    open('night6_nurse.html', 'w').write(page('nurse')); open('night6_formula.html', 'w').write(page('formula')); print('ok')
