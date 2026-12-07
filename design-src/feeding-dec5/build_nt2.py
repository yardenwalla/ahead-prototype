src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
def night(lbl,cnt,xs,stretch=None):
    W=300; st=''
    if stretch:
        a,b=stretch
        st=f'<rect x="{a}" y="6" width="{b-a}" height="22" rx="11" fill="#fbe6c4"/><text x="{(a+b)/2}" y="21" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="11.5" fill="#8a5a1e">Longer stretch</text>'
    dots=''.join(f'<circle cx="{x}" cy="17" r="7" fill="#b05a7f" stroke="#fff" stroke-width="3"/>' for x in xs)
    return f'<div class="nr2"><div class="nl"><b>{lbl}</b><span>{cnt}</span></div><svg viewBox="0 0 {W} 34" preserveAspectRatio="none"><rect x="2" y="6" width="{W-4}" height="22" rx="11" fill="#fff" opacity=".75"/>{st}{dots}</svg></div>'
moon='<svg class="mn" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
CH=gch.replace('#a8a1a6','#b07a92')
css='''<style>
.nh{display:flex;align-items:center;justify-content:space-between;margin:2px 4px 2px}.nh small{font-size:12.5px;font-weight:700;color:#8f4a68}.mn{width:22px;height:22px;fill:#f0c97a;stroke:#d8a64e;stroke-width:1.2}
.nr2{margin-top:10px}.nl{display:flex;justify-content:space-between;align-items:baseline;margin:0 4px 5px}.nl b{font-size:13.5px;color:#3c2f38;font-weight:600}.nl span{font-size:12.5px;color:#8f4a68;font-weight:600}
.nr2 svg{display:block;width:100%;height:34px}
.ntl2{display:flex;justify-content:space-between;margin:6px 6px 0;font-size:12px;color:#9a8590}
.nhd h3{margin:16px 0 4px;font-size:19px;color:#2a2430}.nhd p{margin:0;font-size:15px;color:#5d5560;line-height:1.45}
.czs{margin:0 0 12px;font-size:14.5px;color:#7d7580}.cz2{display:grid;grid-template-columns:1fr 1fr;gap:9px}.col{border-radius:18px;padding:8px 8px 12px}.c-a{background:#f3f6fc}.c-b{background:#fdf0f4}.col .im{position:relative}.col img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;display:block}.tg{position:absolute;left:7px;bottom:7px;background:rgba(255,255,255,.94);border-radius:9px;padding:3px 8px;font-size:12px;font-weight:700;color:#3c2f38}.ds{margin:9px 4px 10px;font-size:13.5px;color:#4d4550;line-height:1.38;min-height:2.76em}.ac{border-top:1px solid rgba(120,90,110,.15);padding:9px 4px 0}.ac b{display:block;font-size:14.5px;color:#2a2430;line-height:1.3}.c-a .ac b{color:#3b5a92}.c-b .ac b{color:#8f2f5a}
.lk3{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid #f1ebe8;font-size:15px;font-weight:600;color:var(--fi)}
.gtk .sfs{display:block;margin-top:8px;font-style:normal}
</style>'''
body=f'''<div><section class="wph" id="NT">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">Nights</div>
 <h1>Still on the night shift?</h1>
 <p class="lead">Some babies are starting to sleep a little longer. Others are still regulars at the midnight milk bar.</p>
 <div class="cmpc nhd">
  <div class="nh"><small>Two example nights</small>{moon}</div>
  {night('One night','3 milk feeds',[38,150,262])}
  {night('Another night','2 milk feeds',[38,268],(62,244))}
  <div class="ntl2"><span>Bedtime</span><span>Morning</span></div>
  <h3>Three hours last night. Five tonight? Maybe.</h3><p>Longer stretches don’t always stick, and night feeds are still normal.</p></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Finally asleep. Do I really wake him?</h2><p class="czs">His growth matters more than the clock.</p>
  <div class="cz2">
   <div class="col c-a"><div class="im"><img src="assets/feeding_new/wk-feet.png"><span class="tg">Wake him</span></div><p class="ds">Still on a feeding plan from his pediatrician?</p><div class="ac"><b>Keep following it, overnight too.</b></div></div>
   <div class="col c-b"><div class="im"><img src="assets/feeding_new/wake-hero.png" style="object-position:50% 40%"><span class="tg">Let him sleep</span></div><p class="ds">Growing well, with his pediatrician’s OK?</p><div class="ac"><b>Let him wake you for milk.</b></div></div>
  </div>
  <div class="lk3">See how his sleep is changing {CH}</div></div></div>
 <div class="gtk"><small>A LITTLE TRICK</small><b>Keep the night shift boring.</b><span>Low lights, soft voices, cuddles and milk. Save the fun for daylight.</span><span class="sfs">Dozed off feeding? That’s okay. Then back to his own flat sleep space.</span></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Very sleepy and feeding poorly? Get care now. Can’t wake him? Call 911.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
open('nt.html','w').write(head+css+body+'</body></html>')
