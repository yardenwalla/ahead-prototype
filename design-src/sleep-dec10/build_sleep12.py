# Sleep v11 (Dec 10): Newborn condensed to Feeding's shape + Longer nights, both on Feeding · Newborn's components.
# Shape of every Sleep stage (same as Feeding): top card with one interaction → "is he sleeping enough?" glance tiles
# → one skill card with photos (+ the hard-moments row) → one more card only if it earns its place → help/heads up + rows → next.
import json
from sleep_common import page, svg, CV

page += '''<style>
.ib{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;flex:none;margin:0}
.ib .ic{width:22px;height:22px;stroke:#5677a6;stroke-width:1.7}
.pr .ib{background:#fff}
.gs b{color:#3d5a86}
.gn a,.gn b{font-weight:600}.gn a{color:#3d5a86}
.gn{display:flex;justify-content:space-between;align-items:center}
.nzr{display:flex;gap:12px;align-items:center;margin-top:12px}
.nzr img{width:128px;height:96px;object-fit:cover;border-radius:14px;flex:none}
.nzr b{display:block;font-size:15.5px;color:#25304a;line-height:1.25}.nzr span{display:block;font-size:13.5px;color:#64708a;margin-top:3px;line-height:1.38}
.rr b small{display:block;font-size:13px;font-weight:400;color:#64708a;margin-top:1px}
.dn2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.dn2>div{border-radius:16px;padding:8px 8px 10px}
.dn2 img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:11px;display:block}
.dn2 small{display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;margin:0 2px 6px}
.dn2 small svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.dn2 b{display:block;font-size:14.5px;color:#25304a;margin:8px 2px 1px}.dn2 span{display:block;font-size:12.5px;color:#64708a;margin:0 2px;line-height:1.35}
.nt{position:absolute;top:-17px;font-size:11px;color:#64708a;white-space:nowrap;transform:translateX(-50%)}
.ln .trk{margin-top:4px}
.ln .you i.y{transition:left .9s cubic-bezier(.5,0,.2,1),width .9s cubic-bezier(.5,0,.2,1)}
.ln .bed{position:absolute;top:-4px;bottom:-4px;width:2px;background:#25304a;border-radius:2px;transition:left .9s cubic-bezier(.5,0,.2,1)}
.tp6 .sw5{grid-template-columns:1fr 1fr;margin:0 0 10px}
.tp6 .sw5 div{cursor:pointer}
.tc .hd5 b{white-space:nowrap}
.tcr{display:flex;gap:12px;align-items:center;margin-top:2px}.tcr>div{flex:1}
.tcr small{display:block;font-size:13.5px;color:#64708a;line-height:1.4}
.tcr img{width:76px;height:76px;border-radius:14px;object-fit:cover;flex:none}
.st{background:#f2f5fb;border-radius:16px;padding:12px 14px;margin-top:12px}
.st .h{display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;color:#64708a;margin-bottom:8px}
.st .r{display:grid;grid-template-columns:86px 1fr 52px;align-items:center;gap:10px;padding:5px 0;font-size:13.5px;color:#25304a}
.st .r i{display:block;height:12px;border-radius:6px;background:#e1e8f3;position:relative;overflow:hidden}
.st .r i u{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:#a9bde0}
.st .r.now i u{background:#5677a6}.st .r.now{font-weight:700}
.st .r b{text-align:right;color:#3d5a86}
.ln .an6{min-height:78px;box-sizing:border-box}
.hu5 img{width:46px!important;height:46px!important}
</style>'''

# icons (outline, 24 grid)
CRIB='<path d="M4 6v14M20 6v14M4 9h16M4 17h16M8 9v8M12 9v8M16 9v8"/>'
I = dict(
 heart='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
 eye='<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 wrap='<path d="M8.5 5.5a3.5 3.5 0 0 1 7 0M6 9c0-1.7 2.7-3 6-3s6 1.3 6 3l-1 9a3 3 0 0 1-3 2.6h-4A3 3 0 0 1 7 18z"/><path d="M7 11l10 4"/>',
 sun='<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
 moon='<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>',
 people='<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M15 14.5c3 0 5.5 1.5 5.5 4.5"/>',
 cup='<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1.2 1 1.3 1 2.5M11.5 3.5c0 1.2 1 1.3 1 2.5"/>',
)
S = '../../assets/sleep_new/'
A = '../../assets/sleep/'
pct = lambda h, span=24, start=0: f'{(h-start)/span*100:.3f}%'

def scene(mid):
    return ('<svg class="sn" viewBox="0 0 120 110"><defs><mask id="' + mid + '"><rect width="120" height="110" fill="#fff"/><circle cx="84" cy="50" r="27" fill="#000"/></mask></defs>'
            '<ellipse cx="30" cy="18" rx="22" ry="7" fill="#f6f8ff"/>'
            '<path d="M104 18v8M100 22h8M22 46v6M19 49h6M112 60v4M110 62h4" stroke="#e6b768" stroke-width="3" stroke-linecap="round"/>'
            '<circle cx="70" cy="62" r="30" fill="#eec57c" mask="url(#' + mid + ')"/>'
            '<path d="M6 92 Q 60 78 120 64 V110 H6z" fill="#c9d7ef"/></svg>')

def header(stage, age):
    pills = ''.join(f'<span class="{"on" if s == stage else ""}">{s}</span>' for s in ['Newborn', 'Longer nights', 'Changing sleep'])
    return ('<body><div><section class="ph" id="P">'
            '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
            f'<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · {age}</small></div><span></span></div>'
            f'<div class="pl3">{pills}</div>')

FOOT = ('<p class="nf5">Ages are typical. Every baby moves at their own pace.</p>'
        '<div class="nav"><div><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10H6V10M9 20v-7h6v7"/></svg>Home</div><div class="on"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5Z"/></svg>Guides</div><div><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/></svg>Memories</div></div>'
        '</section></div>')

def glance(sub, tiles, note):
    t = ''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a, b in tiles)
    return (f'<div class="c5"><div class="hd5"><div><b>But is he sleeping enough?</b><small>{sub}</small></div>{CV}</div>'
            f'<div class="gs">{t}</div><p class="gn">{note}</p></div>')

def hub(sub):
    return f'<div class="pr"><span class="ib">{svg(I["heart"])}</span><div><b>Not every night goes to plan.</b><span>{sub}</span></div>{CV}</div>'

def rows(items):
    tints = ['#e6f5ec', '#e7effc', '#fff3dc', '#fdeee6', '#fdeef2']
    r = ''.join(f'<div class="rr"><span class="ib" style="background:{tints[i % 5]}">{svg(I[ic])}</span><b>{t}</b>{CV}</div>' for i, (ic, t) in enumerate(items))
    return f'<div class="c5" style="padding:6px 14px">{r}</div>'

# ---------------- Newborn ----------------
HIS = [(1, 3), (4, 6), (7, 9), (10, 12), (13, 15), (16, 18), (19, 21), (22, 24)]
YOU = [1.5, 1.25, 0, 1.0, 0, 0.75, 0, 1.5]
his = ''.join(f'<i style="left:{pct(a+.06)};width:{pct(b-a-.12+0)}"></i>' for a, b in HIS)
youg = ''.join(f'<i class="g" style="left:{pct(a+.06)};width:{pct(b-a-.12)}"></i>' for a, b in HIS)
youy = ''.join(f'<i class="y" data-a="{a+.06}" data-b="{b-.06}" data-y="{y}" style="left:{pct(a+.06)};width:{pct(b-a-.12)}"></i>' for (a, b), y in zip(HIS, YOU))
NOISY = {'still': ('He’s still asleep. Really.', 'Twitches, grunts, funny faces. He may settle on his own.', S + 'nb-still-sleeping.jpg'),
         'needs': ('Okay, now he needs you.', 'Eyes open, rooting, or crying that builds.', S + 'nb-needs-you.jpg')}
nb = (header('Newborn', '3 weeks') +
 f'<div class="tp6"><div class="tt"><div class="tx"><div class="k">SLEEP · NEWBORN</div><h1>“Sleep when the baby sleeps,” they said.</h1><p>Great in theory. Trickier in real life.</p></div>{scene("m1")}</div>'
 '<div class="band"><div class="chart">'
 f'<div class="crow"><div class="lb">His sleep<b>16 hrs</b></div><div class="trk his">{his}</div></div>'
 f'<div class="crow"><div class="lb">Your sleep<b id="yh">16 hrs</b></div><div class="trk you">{youg}{youy}</div>'
 '<div class="ax"><span>12 am</span><span>12 pm</span><span>12 am</span></div></div>'
 '<p class="cnote">Feeds, meals, showers, washing bottles… and just getting back to sleep.</p></div></div>'
 '<div class="an6"><div><b>Turns out, you need to eat, too.</b><span>*An example day. No wonder you’re tired.</span></div>'
 '<button class="rp" onclick="play()" aria-label="Play again"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg></button></div></div>'
 + glance('What’s typical · Week 3', [('16–17', 'Hours a day'), ('1–2', 'Hours at a go'), ('3 hrs', 'Wake to feed')],
          '<a>When can I stop waking him?</a><span style="color:#3d5a86">›</span>') +
 '<div class="c5 tc"><div class="hd5"><div><b>Just like that, he’s tired again.</b></div></div><div class="tcr"><div><small>A feed and a diaper change can be all the awake time he needs.</small><div class="lk" style="justify-content:flex-start;gap:4px">Spot his sleepy signs <span>›</span></div></div><img src="'+A+'yawn.jpg" style="object-position:50% 35%"></div></div>' +
 # noisy (compact switch card)
 f'<div class="c5"><div class="hd5"><div><b>Goodness, he’s a noisy sleeper.</b><small>Not every grunt or wiggle means he’s awake.</small></div></div>'
 '<div class="sw2"><button class="on" data-k="still" onclick="nz(this.dataset.k)">Still asleep</button><button data-k="needs" onclick="nz(this.dataset.k)">Needs you</button></div>'
 f'<div class="nzr"><img id="nzi" src="{NOISY["still"][2]}" style="object-position:50% 45%"><div><b id="nzb">{NOISY["still"][0]}</b><span id="nzs">{NOISY["still"][1]}</span></div></div></div>'
 # transfer = the skill card, with the hard-moments row
 f'<div class="c5"><div class="hd5"><div><b>Asleep in your arms.<br>Wide awake in the bassinet.</b><small>A little trick for a gentler landing.</small></div>{CV}</div>'
 f'<div class="ph3"><figure><img src="{S}nb-floppy-arms.jpg" style="object-position:50% 45%"><span class="n">1</span><figcaption><b>Keep him close</b><span>Head &amp; bottom</span></figcaption></figure>'
 f'<figure><img src="{S}nb-bottom-first.jpg" style="object-position:40% 60%"><span class="n">2</span><figcaption><b>Bottom first</b><span>Then back &amp; head</span></figcaption></figure>'
 f'<figure><img src="{S}nb-hand-chest.jpg" style="object-position:50% 55%"><span class="n">3</span><figcaption><b>Hand on chest</b><span>Let go slowly</span></figcaption></figure></div>'
 + hub('Only naps on you, or up again?') + '</div>'
 f'<div class="c5"><div class="sf"><span class="ib" style="background:#e7effc">{svg(CRIB)}</span><div><b>A safe little spot to sleep.</b><span>On his back. Firm, flat &amp; empty.</span></div>{CV}</div></div>'
 '<h2 class="s5">Now, let’s get you some rest.</h2>'
 f'<div class="hu5"><div><small>HAPPENING NOW · THESE FIRST WEEKS</small><b>Make his next stretch yours, too.</b><span>Take turns, say yes to help, and check in on you.</span></div><img src="{S}hu-moon.svg">{CV}</div>' +
 f'<div class="nx5"><div><small>Next · around 6–8 weeks</small><b>Longer nights are ahead.</b><span>Little by little, sleep starts to stretch.</span></div>{CV}</div>'
 + FOOT +
 '<script>'
 f'const NZ={json.dumps(NOISY)};'
 '''function nz(k){document.querySelectorAll('.sw2 button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));nzi.src=NZ[k][2];nzb.textContent=NZ[k][0];nzs.textContent=NZ[k][1];}
const ys=[...document.querySelectorAll('.you i.y')],P=h=>h/24*100+'%';let tmr;
function setFull(){ys.forEach(e=>{e.style.transition='none';e.style.left=P(+e.dataset.a);e.style.width=P(e.dataset.b-e.dataset.a)});yh.textContent='16 hrs';}
function setEnd(){ys.forEach(e=>{const y=+e.dataset.y;e.style.left=P(e.dataset.b-y);e.style.width=y?P(y-.06):'0%'});}
function play(){clearInterval(tmr);setFull();void document.body.offsetWidth;setTimeout(()=>{ys.forEach((e,i)=>{e.style.transition='';e.style.transitionDelay=(i*0.12)+'s'});setEnd();let v=16;tmr=setInterval(()=>{v--;yh.textContent=(v<=6?'6 hrs*':v+' hrs');if(v<=6)clearInterval(tmr)},160)},500);}
if(location.hash==='#start'){setFull()}else if(location.hash==='#end'||location.hash==='#needs'){setEnd();yh.textContent='6 hrs*';if(location.hash==='#needs')nz('needs')}else play();
</script></body></html>''')
open('sleep12_nb.html', 'w').write(page + nb)

# ---------------- Longer nights ----------------
# Night axis 7 pm → 7 am (12 hours). Example night: bedtime 8 pm, longest stretch first (8 pm–12 am), then shorter ones.
N0, NS = 19, 12
LHIS = [(20, 24), (24.5, 27.5), (28, 31)]           # 8–12, 12:30–3:30, 4–7
STATES = {
 'up':   dict(bed=23.0, you=[(23.25, 24), (24.75, 27.5), (28.25, 31)], b='You catch 45 minutes of it.', s='Lovely quiet evening. Then he’s up at midnight.'),
 'early':dict(bed=20.5, you=[(20.5, 24), (24.75, 27.5), (28.25, 31)], b='You catch 3½ hours of it.', s='His longest sleep usually comes first. Go to bed with it.'),
}
lp = lambda h: pct(h, NS, N0)
lw = lambda a, b: pct(b - a + N0, NS, N0)
lhis = ''.join(f'<i style="left:{lp(a+.06)};width:{lw(a,b-.12)}"></i>' for a, b in LHIS)
lyou = ''.join(f'<i class="y" id="y{i}" style="left:{lp(a)};width:{lw(a,b-.06)}"></i>' for i, (a, b) in enumerate(STATES['up']['you']))
CHAIR = '<path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2M19 17v2"/>'
SUNI=svg(I['sun']).replace('class="ic"','')
MOONI=svg(I['moon']).replace('class="ic"','')
ln = (header('Longer nights', '7 weeks') +
 f'<div class="tp6 ln"><div class="tt"><div class="tx"><div class="k">SLEEP · LONGER NIGHTS</div><h1>Wait… was that<br>four hours?!</h1><p>Here’s how to get some of it, too.</p></div>{scene("m2")}</div>'
 '<div class="band"><div class="sw5">'
 f'<div class="on" data-k="up" onclick="ln(this.dataset.k)">{svg(CHAIR,"stroke:#4f6a94")}Stay up a bit</div>'
 f'<div data-k="early" onclick="ln(this.dataset.k)">{svg(I["moon"],"stroke:#4f6a94")}Bed when he goes</div></div>'
 '<div class="chart">'
 f'<div class="crow"><div class="lb">His first stretch<b>4 hrs</b></div><div class="trk his">{lhis}</div></div>'
 f'<div class="crow"><div class="lb">Yours<b id="lh">45 min</b></div><div class="trk you">{lyou}</div>'
 '<div class="ax"><span>7 pm</span><span>1 am</span><span>7 am</span></div></div></div></div>'
 f'<div class="an6"><div><b id="lb">{STATES["up"]["b"]}</b><span id="ls">{STATES["up"]["s"]}</span></div></div></div>'
 + glance('What’s typical · 7 weeks', [('14–17', 'Hours a day'), ('1–1½', 'Hours awake'), ('Back', 'Every sleep')],
          '<span>Over 24 hours · Every baby varies</span>') +
 f'<div class="c5"><div class="hd5"><div><b>So, when do I get a full night?</b><small>His longest stretch keeps growing.</small></div>{CV}</div>'
 '<div class="st"><div class="h"><span>Longest stretch</span><span>Example</span></div>'
 '<div class="r now"><span>Now</span><i><u style="width:40%"></u></i><b>4 hrs</b></div>'
 '<div class="r"><span>3–4 months</span><i><u style="width:55%"></u></i><b>5½ hrs</b></div>'
 '<div class="r"><span>6 months+</span><i><u style="width:80%"></u></i><b>8 hrs</b></div></div>'
 '<div class="lk">What does “sleeping through” mean? <span>›</span></div></div>' +
 # skill card: the goodnight ritual + hard-moments row
 f'<div class="c5"><div class="hd5"><div><b>Time for a little goodnight ritual.</b><small>Same steps each night help him wind down.</small></div>{CV}</div>'
 f'<div class="ph3"><figure><img src="{A}pajamas.jpg" style="object-position:50% 40%"><span class="n">1</span><figcaption><b>Pajamas</b><span>Lights low</span></figcaption></figure>'
 f'<figure><img src="{A}feed.jpg" style="object-position:50% 40%"><span class="n">2</span><figcaption><b>A calm feed</b><span>No playing</span></figcaption></figure>'
 f'<figure><img src="{A}nap.jpg" style="object-position:50% 40%"><span class="n">3</span><figcaption><b>Song &amp; bed</b><span>Down drowsy</span></figcaption></figure></div>'
 + hub('Fussy evenings, or up again already?') + '</div>'
 # day & night
 '<div class="c5"><div class="hd5"><div><b>Day and night. It’s finally clicking.</b><small>Help him tell them apart.</small></div></div>'
 f'<div class="dn2"><div style="background:#fff6e6"><small style="color:#9a6a1f">{SUNI}Day</small><img src="{A}hero-1.jpg" style="object-position:50% 30%"><b>Bright and chatty</b><span>Daylight, talking, play</span></div>'
 f'<div style="background:#eaf0fb"><small style="color:#4f6a94">{MOONI}Night</small><img src="{A}nightfeed.jpg" style="object-position:50% 40%"><b>Quiet and boring</b><span>Dim, quiet, back down</span></div></div></div>'
 + '<div class="c5 tc"><div class="hd5"><div><b>Hello, little playmate.</b></div></div><div class="tcr"><div><small>More smiles, chats and play. Naps are still on his terms, though.</small><div class="lk" style="justify-content:flex-start;gap:4px">See how his awake time grows <span>›</span></div></div><img src="'+S+'ln-playmate.jpg" style="object-position:40% 50%"></div></div>'
 '<h2 class="s5">A little heads up.</h2>'
 f'<div class="hu5"><div><small>COMING UP · ANY WEEK NOW</small><b>Those little arms want out.</b><span>Stop swaddling at the first signs of rolling.</span></div><img src="{S}hu-sack.svg">{CV}</div>' +
 f'<div class="nx5"><div><small>Next · around 4 months</small><b>Changing sleep</b><span>Your evenings may be coming back.</span></div>{CV}</div>'
 + FOOT +
 '<script>'
 f'const LS={json.dumps(STATES)},N0={N0},NS={NS};'
 '''const Lp=h=>(h-N0)/NS*100+'%',Lw=(a,b)=>(b-a)/NS*100+'%';
function ln(k){const d=LS[k];document.querySelectorAll('.tp6 .sw5 div').forEach(e=>e.classList.toggle('on',e.dataset.k===k));
 d.you.forEach(([a,b],i)=>{const e=document.getElementById('y'+i);e.style.left=Lp(a);e.style.width=Lw(a,b-.06)});
 const first=d.you[0][1]-d.you[0][0];lh.textContent=first>=1?(Math.round(first*2)/2+' hrs').replace('.5','½'):Math.round(first*60)+' min';
 lb.textContent=d.b;ls.textContent=d.s;}
if(location.hash==='#early')ln('early');
</script></body></html>''')
open('sleep12_ln.html', 'w').write(page + ln)
print('ok')
