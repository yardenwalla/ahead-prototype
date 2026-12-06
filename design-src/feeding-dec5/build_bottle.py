import sys
head=open('bottle_head.html').read()
pause=sys.argv[1] if len(sys.argv)>1 else 'assets/feeding_new/bt-pause-sm.png'
chev='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
gch='<svg class="chev" style="color:#a8a1a6;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
SHIELD='<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>'
SLOW='<circle cx="12" cy="12" r="8"/><path d="M12 8v4"/>'
FAST='<path d="M4 9c2-2 4-2 6 0s4 2 6 0 4-2 4-2M4 14c2-2 4-2 6 0s4 2 6 0 4-2 4-2"/>'
BOT='<path d="M10 3h4M9 6h6l-1 3v10a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9z"/>'
SPK='<path d="M5 15l7-7 4 4M14 6l1.5-1.5a2 2 0 0 1 3 3L17 9M4 20h16"/>'
PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'
def r3(bg,ic,b,sp,top=False):
    st=' style="border-top:1px solid var(--line);margin-top:10px"' if top else ''
    return f'<div class="r3"{st}><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{ic}</svg></span><div><b>{b}</b><span>{sp}</span></div></div>'
def fig(src,n,b,sp,pos='50% 50%'):
    return f'<figure><img src="{src}" style="object-position:{pos}"><span class="n">{n}</span><figcaption><b>{b}</b><span>{sp}</span></figcaption></figure>'
def tile(src,b,sp,pos='50% 50%'):
    return f'<figure><img src="{src}" style="object-position:{pos}"><figcaption><b>{b}</b><span>{sp}</span></figcaption></figure>'
def row(bg,ic,b,sp):
    return f'<div class="r2"><span class="i" style="background:{bg}"><svg viewBox="0 0 24 24">{ic}</svg></span><div><b>{b}</b><span>{sp}</span></div>{gch}</div>'
body=f'''<div><div class="lab">Giving a bottle</div><section class="wph" id="B">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Giving a bottle</div>
 <h1>Let him be in charge of the bottle.</h1>
 <p class="lead">A slow, paced bottle lets him set the speed, so he takes what he needs.</p>
 <div class="cmpc">
  <div class="seq" style="padding:0">{fig('assets/feeding_new/flow-right.png',1,'Keep it level','Milk just fills the tip')}{fig(pause,2,'Little breaks','Tip it down every few sucks','45% 40%')}{fig('assets/feeding/full.jpg',3,"He's done",'Lets go, hands go loose','50% 30%')}</div>
  <div class="same">Slow sips, little breaks, he decides when.</div><span>Often 10–20 minutes. No need to finish it.</span>
 </div>
 <div class="mo" style="margin-top:16px"><div class="mi" style="padding-bottom:12px"><h2 style="margin-bottom:0">Ways to hold him</h2></div>
  <div class="ti3">{tile('assets/feeding_new/bottle-dad.png','Cradle','Head higher than tummy','50% 35%')}{tile('assets/feeding_new/bhold-side.png','Side-lying','Slows the flow')}{tile('assets/feeding_new/bhold-upright.png','Upright','Facing sideways')}</div>
  <div class="mi" style="padding-top:4px;padding-bottom:6px"><div class="rows3">{r3('#eef1fb',SHIELD,'Always hold the bottle.','Never prop it, and never feed him lying flat.',True)}</div></div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Time for a faster nipple?</h2><div class="rows3">
  {r3('var(--t2)',SLOW,'Too slow','Sucks hard, seems frustrated.')}
  {r3('var(--t4)',FAST,'Too fast','Gulping, coughing, spilling.')}
  {r3('var(--t5)',BOT,'Start with the slowest flow.','Go up when it’s too slow, not by age.')}
 </div></div></div>
 <div class="rows2" style="margin-top:12px">{row('var(--t3)',SPK,'A little cleanup after every feed','Hot, soapy water does most of it.')}{row('var(--t1)',BOT,'Not a fan of the bottle yet?','Common for nursing babies.')}</div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{PH}</svg></span><div><b>When to get help</b><span>Coughing or choking at most feeds, or struggling to finish? Call his pediatrician.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
open('bottlepg.html','w').write(head+body+'</body></html>')
