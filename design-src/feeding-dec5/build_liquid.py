import re
base=open('formula_s0.html').read()
CH='<span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span>'
def pin(t,l): return f'<div class="pin"><span class="i"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6"/></svg></span><div><b>{t}</b><span>{l}</span></div></div>'
SINL='<div class="sinl"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/></svg><span><b>Never stretch it with extra water.</b> Running low? His pediatrician can&nbsp;help.</span></div>'
FOOT_W=re.search(r'<div class="foot">.*?</svg></div>',base,re.S).group(0)
FOOT_B=re.search(r'<div class="foot">.*?</svg></div>',open('formula_s4.html').read(),re.S).group(0)
prep=re.search(r'<div class="pic">.*?</div><div class="mi">(<h2>.*?</p>)',base,re.S)
PREP_PIC=re.search(r'<div class="pic">.*?</div>(?=<div class="mi">)',base,re.S).group(0)
PREP_TXT=prep.group(1)
CHECK_PIC=re.search(r'<div class="pic">.*?</div>(?=<div class="mi">)',open('formula_s4.html').read(),re.S).group(0)
def pic(img,tag,pos='50% 50%'): return f'<div class="pic"><img src="assets/feeding_new/{img}" style="object-position:{pos}"><span class="tag" style="left:6%;top:18%"><i></i>{tag}</span></div>'
VIS=open('ratio_vis.html').read()
SINL='<div class="sinl2"><b>Never stretch it with extra water.</b><span>Running low? His pediatrician can help you find&nbsp;resources.</span></div>'
CSS='<style>.vis{background:linear-gradient(170deg,#fbe2eb,#fdeef3)}.ratio{padding:20px 10px 16px}.rt{display:flex;align-items:flex-start;justify-content:center;gap:2px}.rb{width:96px;text-align:center}.rb svg{width:70px;height:106px;display:block;margin:0 auto}.rb span{display:block;font-size:14px;font-weight:700;color:#5d4b55;margin-top:6px;line-height:1.25}.rt i{font-style:normal;font-size:26px;font-weight:800;color:#8f2f5a;margin-top:40px}.sinl2{background:#fff6e2;border-radius:14px;padding:12px 14px;margin:14px 0}.sinl2 b{display:block;font-size:15.5px}.sinl2 span{display:block;font-size:14px;color:#5d5560;margin-top:2px;line-height:1.4}</style>'
SHAKE='<h2>Shake, wipe, open.</h2><p class="sup">Wiping the top keeps germs out of his&nbsp;milk.</p>'
CHECK='<h2>Warm or cold? His call.</h2><p class="sup">Warming it? Skip the microwave, it makes hot spots. Test a drop on your&nbsp;wrist.</p>'
T={
 'c':dict(h1='Half and half.',lead='Just two things to pour.',on='Concentrate',
   steps=[('Prep',PREP_PIC,PREP_TXT,'',FOOT_W),
          ('Shake',pic('fm-shake.png','Shake as directed'),SHAKE,'',''),
          ('Mix',VIS,'<h2>Measure both, every&nbsp;time.</h2><p class="sup">Use safe water. The label has the&nbsp;amounts.</p>',SINL,''),
          ('Check',CHECK_PIC,CHECK,pin('Saving the rest?','Cover the opened can, pop it in the fridge and follow the&nbsp;label.'),FOOT_B)]),
 'r':dict(h1='Open, pour, done.',lead='No mixing, no measuring. It’s ready as&nbsp;is.',on='Ready-to-feed',
   steps=[('Prep',PREP_PIC,PREP_TXT,'',FOOT_W),
          ('Shake',pic('fm-shake.png','Shake as directed'),SHAKE,'',''),
          ('Pour',pic('fm-rtf-pour.png','Straight into the bottle'),'<h2>Just one feed’s worth.</h2><p class="sup">Pour only what he’ll drink now, so nothing goes to&nbsp;waste.</p>','',''),
          ('Check',CHECK_PIC,CHECK,pin('Saving the rest?','Cover the opened container, pop it in the fridge and follow the&nbsp;label.'),FOOT_B)]),
}
for k,v in T.items():
    labs=[x[0] for x in v['steps']]
    for i,(lab,pc,txt,extra,foot) in enumerate(v['steps']):
        s=base
        stp='<div class="stepper">'+''.join(f'<div class="sp{" on" if j==i else ""}"><i>{j+1}</i><span>{l}</span></div>' for j,l in enumerate(labs))+'</div>'
        s=re.sub(r'<div class="stepper">.*?</div></div>',stp,s,count=1,flags=re.S)
        s=re.sub(r'<h1>.*?</h1>','<h1>'+v['h1']+'</h1>',s,count=1)
        s=re.sub(r'<p class="lead">.*?</p>','<p class="lead">'+v['lead']+'</p>',s,count=1)
        s=s.replace('<span class="on">Powder</span>','<span>Powder</span>').replace('<span>'+v['on']+'</span>','<span class="on">'+v['on']+'</span>')
        nb=f'<div class="nextb">{"Next: "+labs[i+1] if i+1<len(labs) else "Done"}{CH}</div>'
        mo=f'<div class="mo">{pc}<div class="mi">{txt}{extra}{nb}{foot}</div></div>'
        a=s.find('<div class="mo">');b=s.find('\n',a)
        s=s[:a]+mo+s[b:]
        s=s.replace('</head>',CSS+'</head>',1)
        open(f'formula_{k}{i}.html','w').write(s)
    print(k,labs)
