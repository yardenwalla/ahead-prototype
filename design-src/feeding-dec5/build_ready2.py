import re
bh=open('bottle_head.html').read()
head=bh.replace('</style>','''
.sit{background:linear-gradient(170deg,#fbe2eb,#fdeef3);border-radius:26px;padding:6px 14px;margin-top:20px}
.si{display:flex;gap:14px;padding:14px 0;align-items:flex-start}
.si+.si{border-top:1px solid #f1cbd8}
.si img{width:104px;height:96px;border-radius:16px;object-fit:cover;flex:none}
.si small{display:block;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--fi)}
.si b{display:block;font-size:16px;line-height:1.25;margin-top:3px;color:#2a2430}
.si p{margin:4px 0 0;font-size:13.5px;line-height:1.4;color:#5d5560}
.chip{font-style:normal;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;margin-top:8px;background:#fff;border-radius:99px;padding:5px 10px 5px 8px;font-size:12.5px;font-weight:700;color:#4a4350}
.chip svg{width:15px;height:15px;stroke:var(--fi);fill:none;stroke-width:2;stroke-linecap:round}
.gtk{background:#fff6e2;border-radius:20px;padding:16px 18px;margin-top:16px}
.gtk small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.08em;color:#b07a2c}
.gtk b{display:block;font-size:17px;margin-top:6px}
.gtk span{display:block;font-size:14px;color:#5d5560;margin-top:3px;line-height:1.45}
</style>''',1)
gch='<svg class="chev" style="color:#a8a1a6;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
SNOW='<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>'
TEMP='<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z"/>'
CLOCK='<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'
def si(img,lab,b,p,chip=''): return f'<div class="si"><img src="{img}"><div><small>{lab}</small><b>{b}</b><p>{p}</p>{chip}</div></div>'
def ch(ic,t,bg='#fff'): return f'<em class="chip" style="background:{bg}"><svg viewBox="0 0 24 24">{ic}</svg>{t}</em>'
body=f'''<div><section class="wph" id="R">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Getting pumped milk ready</div>
 <h1>From the fridge to his little tummy.</h1>
 <p class="lead">Good news: getting a bottle ready can be pretty simple.</p>
 <div class="sit">
  {si('assets/feeding_new/rd-thaw.png','If it’s frozen','A little planning goes a long way.','Thaw overnight in the fridge. In a hurry? Use lukewarm water.',ch(SNOW,'Never refreeze thawed milk.','#efbccf'))}
  {si('assets/feeding_new/rd-warm.png','If he likes it warm','A warm bath, not the microwave.','Sit the sealed bottle in warm water, then check a few drops on your wrist.',ch(TEMP,'Cold milk is fine, too!','#e6edfb'))}
  {si('assets/feeding_new/rd-swirl.png','Before you serve','That creamy layer? Totally normal.','That’s the fat rising to the top. Give it a little swirl to mix it back in.')}
 </div>
 <div class="gtk"><small>GOOD TO KNOW</small><b>Smells a little like soap?</b><span>Natural changes in milk fats can do that. It doesn’t necessarily mean it’s spoiled.</span></div>
 <div class="rows2" style="margin-top:12px"><div class="r2"><span class="i" style="background:var(--t5)"><svg viewBox="0 0 24 24">{CLOCK}</svg></span><div><b>Can I still use this milk?</b><span>Use within 2 hours once it’s warmed.</span></div>{gch}</div></div>
</section></div>'''
open('ready2.html','w').write(head+body+'</body></html>')
