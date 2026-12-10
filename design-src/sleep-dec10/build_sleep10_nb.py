# Sleep · Newborn v10: Yarden's Dec 10 mock (second version), built on the approved Feeding · Newborn components (base15),
# recolored to Sleep, with the style guide's icon rule (Sleep ink #5677a6, a different soft tint per icon).
import re
src=open('../feeding-dec5/base15.html').read()
head=src[:src.find('<body')]
styles=''.join(re.findall(r'<style>.*?</style>',src[src.find('<body'):],flags=re.S))
MAP=[('#3c1f2e','#25304a'),('#2f2430','#25304a'),('#2e2a38','#25304a'),('#8f2f5a','#3d5a86'),('#8f3d63','#3d5a86'),('#8f4a68','#5677a6'),('#884866','#5677a6'),('#a04a6a','#4f6a94'),
     ('#7d6a72','#64708a'),('#6d5a62','#5d6478'),('#6d5562','#5d6478'),('#7d7580','#7a8399'),('#6d6570','#5f6577'),('#5d5560','#5a6176'),('#8d8590','#8a93a8'),('#7a6270','#64708a'),('#9a8290','#8a93a8'),
     ('#fdeef3','#e9effb'),('#fdeef2','#eef3fb'),('#fbe8ef','#e6edfb'),('#fbe3ea','#e3ebfa'),('#fbe2eb','#e3ebfa'),('#fbdbe5','#dde7fa'),('#f9dae5','#dbe5f8'),('#f7d5e1','#d6e2f8'),('#ffd9e6','#d6e2f8'),
     ('#f3c9d8','#c9d8f2'),('#f2d2de','#d3def2'),('#dcb6c6','#b3c4e2'),('#d38aa6','#8fa9d6'),('#c98ea3','#9fb3d6'),('#e0739a','#6f8fc8'),
     ('#f9e6de','#e6edf9'),('#fce8de','#e3ebfa'),('#fdeee6','#e9effb'),('#f8f2ee','#f2f5fb'),('#eadfdd','#dfe6f3'),('#f1ebe8','#eceff5'),('#f3e9e3','#e6edf8'),('#fbf6f2','#f7f4ee'),('#ece6df','#e6ebf4'),
     ('rgba(120,60,60','rgba(50,70,120'),('#f1d6cf','#d6e1f4'),('#a2683f','#4f6a94'),('#ecdfe3','#d3def2')]
page=head+styles
for a,b in MAP: page=page.replace(a,b)
# keep Feeding's warm "help for you" card as it is (peach is shared across guides)
page=page.replace('</head>','''<style>
@font-face{font-family:Figtree;font-weight:400;src:url(fonts/figtree-latin-400-normal.woff2)}
@font-face{font-family:Figtree;font-weight:500;src:url(fonts/figtree-latin-500-normal.woff2)}
@font-face{font-family:Figtree;font-weight:600;src:url(fonts/figtree-latin-600-normal.woff2)}
@font-face{font-family:Figtree;font-weight:700;src:url(fonts/figtree-latin-700-normal.woff2)}
@font-face{font-family:Figtree;font-weight:800;src:url(fonts/figtree-latin-800-normal.woff2)}
.ph{border-radius:0;box-shadow:none}
/* app page header, as on Feeding */
.apb{display:flex;justify-content:space-between;align-items:center;padding:16px 0 6px}
.apb .av{width:40px;height:40px;border-radius:50%;background:#efe9e1;display:grid;place-items:center;font-weight:600;color:#3a3542}
.aph{display:grid;grid-template-columns:32px 1fr 32px;align-items:center;margin:6px 0 12px}
.aph svg{width:20px;height:20px;fill:none;stroke:#302d3c;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.aph div{text-align:center}.aph b{display:block;font-size:19px;font-weight:700;color:#2b2732}.aph small{font-size:13.5px;color:#6d666d}
.pl3 span{white-space:nowrap}
/* icon rule: Sleep ink on a different soft tint per icon */
.ib{width:42px!important;height:42px;border-radius:13px;display:grid!important;place-items:center;margin:0!important;flex:none}.ib .ic{width:23px;height:23px;stroke:#5677a6}
/* top card chart */
.tp6 .band{padding:10px}
.chart{background:rgba(255,255,255,.62);border-radius:16px;padding:12px 12px 10px}
.crow+.crow{margin-top:10px}
.crow .lb{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;font-weight:600;color:#25304a;margin-bottom:6px}
.crow .lb b{font-size:17px;font-weight:800;color:#3d5a86;font-variant-numeric:tabular-nums}
.trk{position:relative;height:22px;border-radius:7px;background:#e8edf6}
.trk i{position:absolute;top:0;bottom:0;border-radius:6px}
.his i{background:#a9bde0}
.you i.g{background:#dde5f2}
.you i.y{background:#5677a6;transition:left 1.4s cubic-bezier(.5,0,.2,1),width 1.4s cubic-bezier(.5,0,.2,1)}
.ax{display:flex;justify-content:space-between;font-size:11.5px;color:#7a8399;margin-top:5px}
.cnote{font-size:12.5px;color:#64708a;margin:10px 0 0;line-height:1.35}
.an6{display:flex;align-items:center;gap:12px}.an6>div{flex:1}
.rp{width:38px;height:38px;border-radius:50%;background:#fff;display:grid;place-items:center;border:0;cursor:pointer;flex:none}
.rp svg{width:18px;height:18px;fill:none;stroke:#3d5a86;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
/* cards */
.lk{display:flex;justify-content:space-between;align-items:center;font-size:14.5px;font-weight:600;color:#3d5a86;margin-top:10px}
.wk{display:flex;gap:12px;align-items:flex-start}.wk>div{flex:1}
.wk b{display:block;font-size:17.5px;color:#25304a;line-height:1.25}.wk span{display:block;font-size:13.5px;color:#64708a;margin-top:3px;line-height:1.4}
.ty{display:flex;gap:12px;align-items:center}.ty>div{flex:1}
.ty img{width:80px;height:80px;border-radius:16px;object-fit:cover;flex:none}
.ph3 figure{position:relative}
.ph3 .n{position:absolute;left:6px;top:6px;width:22px;height:22px;border-radius:50%;background:#fff;color:#3d5a86;font-size:12px;font-weight:700;display:grid;place-items:center}
.dv{border-top:1px solid #eceff5;margin-top:12px;padding-top:2px}
.sw2{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#eef3fb;border-radius:14px;padding:4px;margin-top:12px}
.sw2 button{border:0;background:transparent;font:600 14.5px Figtree;color:#5d6478;padding:9px 0;border-radius:11px;cursor:pointer}
.sw2 button.on{background:#fff;color:#25304a;box-shadow:0 2px 8px rgba(50,70,120,.08)}
.big{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:16px;display:block;margin-top:10px}
.nc b{display:block;font-size:16px;color:#25304a;margin-top:10px}.nc span{display:block;font-size:13.5px;color:#64708a;margin-top:2px;line-height:1.4}
.pr .ib{background:#fff!important}
.sf{display:flex;align-items:center;gap:12px}.sf>div{flex:1}.sf b{display:block;font-size:16px;color:#25304a}.sf span{display:block;font-size:13.5px;color:#64708a;margin-top:1px}
.nx5 span{display:block;font-size:13.5px;color:#64708a;margin-top:2px}
.hu5 img{-webkit-mask-image:none;mask-image:none;width:56px;height:56px;object-fit:contain;flex:none}.hu5 .cv{flex:none}.hu5>div{min-width:0}
.nav{display:flex;justify-content:space-around;border-top:1px solid #ebe6de;margin:18px -20px -32px;padding:10px 0 24px;background:#faf8f4}
.nav div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12.5px;color:#7a8091}
.nav svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.nav .on{color:#25304a;font-weight:700}
</style></head>''')
def svg(p,st=''): return f'<svg class="ic" viewBox="0 0 24 24"{(" style=\""+st+"\"") if st else ""}>{p}</svg>'
CV='<svg class="cv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
CLOCK='<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M5 4 2.8 6.2M19 4l2.2 2.2"/>'
HEART='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'
CRIB='<path d="M4 6v14M20 6v14M4 9h16M4 17h16M8 9v8M12 9v8M16 9v8"/>'
# Scene in Feeding's style (cloud, warm strokes, one big warm shape, a soft hill): a crescent moon instead of the sun
SCENE=('<svg class="sn" viewBox="0 0 120 110"><defs><mask id="cm"><rect width="120" height="110" fill="#fff"/><circle cx="84" cy="50" r="27" fill="#000"/></mask></defs>'
 '<ellipse cx="30" cy="18" rx="22" ry="7" fill="#f6f8ff"/>'
 '<path d="M104 18v8M100 22h8M22 46v6M19 49h6M112 60v4M110 62h4" stroke="#e6b768" stroke-width="3" stroke-linecap="round"/>'
 '<circle cx="70" cy="62" r="30" fill="#eec57c" mask="url(#cm)"/>'
 '<path d="M6 92 Q 60 78 120 64 V110 H6z" fill="#c9d7ef"/></svg>')
# One example day (hours). His sleep: 2 hours after each feed, 8 times. Your sleep: what's left after feeds, meals, bottles and getting back to sleep.
HIS=[(1,3),(4,6),(7,9),(10,12),(13,15),(16,18),(19,21),(22,24)]
YOU=[1.5,1.25,0,1.0,0,0.75,0,1.5]
pct=lambda h:f'{h/24*100:.3f}%'
his=''.join(f'<i style="left:{pct(a+.06)};width:{pct(b-a-.12)}"></i>' for a,b in HIS)
youg=''.join(f'<i class="g" style="left:{pct(a+.06)};width:{pct(b-a-.12)}"></i>' for a,b in HIS)
youy=''.join(f'<i class="y" data-a="{a+.06}" data-b="{b-.06}" data-y="{y}" style="left:{pct(a+.06)};width:{pct(b-a-.12)}"></i>' for (a,b),y in zip(HIS,YOU))
S='../../assets/sleep_new/'
NOISY={'still':('Believe it or not, he’s sleeping.','Closed eyes, twitches, funny faces and grunts. He may settle on his own.',S+'nb-still-sleeping.jpg'),
       'needs':('Okay, now he needs you.','Eyes open, rooting or crying that builds. Time for a feed or a cuddle.',S+'nb-needs-you.jpg')}
body=(
 '<body><div><section class="ph" id="P">'
 '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
 '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>'
 '<div class="pl3"><span class="on">Newborn</span><span>Longer nights</span><span>Changing sleep</span></div>'
 # 1 · why you're tired
 f'<div class="tp6"><div class="tt"><div class="tx"><div class="k">SLEEP · NEWBORN</div><h1>“Sleep when the baby sleeps,” they said.</h1><p>Great in theory. Trickier in real life.</p></div>{SCENE}</div>'
 '<div class="band"><div class="chart">'
 f'<div class="crow"><div class="lb">His sleep<b>16 hrs</b></div><div class="trk his">{his}</div></div>'
 f'<div class="crow"><div class="lb">Your sleep<b id="yh">16 hrs</b></div><div class="trk you">{youg}{youy}</div>'
 '<div class="ax"><span>12 am</span><span>12 pm</span><span>12 am</span></div></div>'
 '<p class="cnote">Feeds, meals, showers, washing bottles… and just getting back to sleep.</p></div></div>'
 '<div class="an6"><div><b>Turns out, you need to eat, too.</b><span>*An example day. No wonder you’re tired.</span></div>'
 '<button class="rp" onclick="play()" aria-label="Play again"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg></button></div></div>'
 # 2 · wake him
 f'<div class="c5"><div class="wk"><span class="ib" style="background:#e6f5ec">{svg(CLOCK)}</span><div><b>Finally asleep. Do I wake him?</b>'
 '<span>Yes. Early on, wake him to feed about every 3 hours, or as his pediatrician advises.</span>'
 '<div class="lk" style="justify-content:flex-start;gap:4px">When can I stop waking him? <span style="margin:0;color:inherit">›</span></div></div></div></div>'
 # 3 · tired again
 f'<div class="c5"><div class="ty"><div><div class="hd5"><div><b>Just like that, he’s tired again.</b><small>A feed and a diaper change can be all the awake time he needs.</small></div></div>'
 f'<div class="lk" style="justify-content:flex-start;gap:4px">Spot his sleepy signs <span>›</span></div></div><img src="{S}nb-yawn.jpg" style="object-position:50% 40%"></div></div>'
 # 4 · transfer
 f'<div class="c5"><div class="hd5"><div><b>Asleep in your arms.<br>Wide awake in the bassinet.</b><small>A little trick for a gentler landing.</small></div>{CV}</div>'
 f'<div class="ph3"><figure><img src="{S}nb-floppy-arms.jpg" style="object-position:50% 45%"><span class="n">1</span><figcaption><b>Keep him close</b><span>Head &amp; bottom</span></figcaption></figure>'
 f'<figure><img src="{S}nb-bottom-first.jpg" style="object-position:40% 60%"><span class="n">2</span><figcaption><b>Bottom first</b><span>Then back &amp; head</span></figcaption></figure>'
 f'<figure><img src="{S}nb-hand-chest.jpg" style="object-position:50% 55%"><span class="n">3</span><figcaption><b>Hand on chest</b><span>Let go slowly</span></figcaption></figure></div>'
 f'<div class="dv"><div class="lk">Only naps on you? {CV}</div></div></div>'
 # 5 · noisy
 f'<div class="c5"><div class="hd5"><div><b>Goodness, he’s a noisy sleeper.</b><small>Not every grunt or wiggle means he’s awake.</small></div></div>'
 '<div class="sw2"><button class="on" data-k="still" onclick="nz(this.dataset.k)">Still asleep</button><button data-k="needs" onclick="nz(this.dataset.k)">Needs you</button></div>'
 f'<img class="big" id="nzi" src="{NOISY["still"][2]}" style="object-position:50% 45%"><div class="nc"><b id="nzb">{NOISY["still"][0]}</b><span id="nzs">{NOISY["still"][1]}</span></div>'
 f'<div class="pr"><span class="ib">{svg(HEART)}</span><div><b>Not every night goes to plan.</b><span>Won’t settle, or up again already?</span></div>{CV}</div></div>'
 # 6 · safe
 f'<div class="c5"><div class="sf"><span class="ib" style="background:#e7effc">{svg(CRIB)}</span><div><b>A safe little spot to sleep.</b><span>On his back. Firm, flat &amp; empty.</span></div>{CV}</div></div>'
 # 7 · rest
 '<h2 class="s5">Now, let’s get you some rest.</h2>'
 f'<div class="hu5"><div><small>HAPPENING NOW · THESE FIRST WEEKS</small><b>Make his next stretch yours, too.</b><span>Ways to get a little more sleep, with help or on your own.</span></div><img src="{S}hu-moon.svg">{CV}</div>'
 # next
 f'<div class="nx5"><div><small>Next · around 6–8 weeks</small><b>Longer nights are ahead.</b><span>Little by little, sleep starts to stretch.</span></div>{CV}</div>'
 '<p class="nf5">Ages are typical. Every baby moves at their own pace.</p>'
 '<div class="nav"><div><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10H6V10M9 20v-7h6v7"/></svg>Home</div><div class="on"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5Z"/></svg>Guides</div><div><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/></svg>Memories</div></div>'
 '</section></div>'
 '<script>'
 f'const NZ={__import__("json").dumps(NOISY)};'
 '''function nz(k){document.querySelectorAll('.sw2 button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));nzi.src=NZ[k][2];nzb.textContent=NZ[k][0];nzs.textContent=NZ[k][1];}
const ys=[...document.querySelectorAll('.you i.y')],P=h=>h/24*100+'%';let tmr;
function setFull(){ys.forEach(e=>{e.style.transition='none';e.style.left=P(+e.dataset.a);e.style.width=P(e.dataset.b-e.dataset.a)});yh.textContent='16 hrs';}
function setEnd(){ys.forEach(e=>{const y=+e.dataset.y;e.style.left=P(e.dataset.b-y);e.style.width=y?P(y-.06):'0%'});}
function play(){clearInterval(tmr);setFull();void document.body.offsetWidth;setTimeout(()=>{ys.forEach((e,i)=>{e.style.transition='';e.style.transitionDelay=(i*0.12)+'s'});setEnd();let v=16;tmr=setInterval(()=>{v--;yh.textContent=(v<=6?'6 hrs*':v+' hrs');if(v<=6)clearInterval(tmr)},160)},500);}
if(location.hash==='#start'){setFull()}else if(location.hash==='#end'||location.hash==='#needs'){setEnd();yh.textContent='6 hrs*';if(location.hash==='#needs')nz('needs')}else play();
</script></body></html>''')
open('sleep10_nb.html','w').write(page+body)
