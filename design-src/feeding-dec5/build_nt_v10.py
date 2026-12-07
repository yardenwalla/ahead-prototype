src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
I.update(PLAN='<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4v2h6V4M9 11h6M9 15h4"/>',SMILE='<circle cx="12" cy="12" r="9"/><path d="M8.5 14c1.8 2 5.2 2 7 0M9 9.5h.01M15 9.5h.01"/>',MOON='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>')
def night(lbl,cnt,xs,stretch=None):
    W=300
    st=''
    if stretch:
        a,b=stretch
        st=f'<rect x="{a}" y="6" width="{b-a}" height="22" rx="11" fill="#f1e3b8" opacity=".9"/><text x="{(a+b)/2}" y="21" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="11.5" fill="#5a4a2a">Longer stretch</text>'
    dots=''.join(f'<circle cx="{x}" cy="17" r="11" fill="#e7b3cf" opacity=".22"/><circle cx="{x}" cy="17" r="6" fill="#f2bfd8"/>' for x in xs)
    track=f'<rect x="2" y="6" width="{W-4}" height="22" rx="11" fill="#454a68"/>'
    ends='<g fill="none" stroke="#9e98b4" stroke-width="1.6" stroke-linecap="round"><path d="M-14 17h0"/></g>'
    return f'<div class="nr2"><div class="nl"><b>{lbl}</b><span>{cnt}</span></div><svg viewBox="0 0 {W} 34" preserveAspectRatio="none">{track}{st}{dots}</svg></div>'
import random
random.seed(4)
stars=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#efe9f7" opacity="{o}"/>' for x,y,r,o in [(24,20,1.6,.9),(62,46,1.2,.7),(110,16,1.4,.8),(150,52,1,.6),(210,24,1.6,.9),(248,50,1.2,.7),(286,18,1.4,.8),(318,42,1,.6),(180,10,1,.6),(90,60,1,.5)])+''.join(f'<path d="M{x} {y-6}v12M{x-6} {y}h12" stroke="#efe9f7" stroke-width="1.6" stroke-linecap="round"/>' for x,y in [(42,40),(236,14),(300,58)])
CHV='<svg class="cv2" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
css='''<style>
.nk{background:#343852;border-radius:24px;padding:4px 16px 16px;margin-top:16px;color:#f1ecf5;overflow:hidden}
.nk .sky{display:block;width:100%;height:70px}
.nr{display:flex;align-items:center;gap:10px;margin-top:4px}.nr span{width:92px;flex:none;font-size:12.5px;color:#c9c3d8}.nr svg{flex:1;height:44px}
.ntl{display:flex;justify-content:space-between;margin:2px 0 0 102px;font-size:11.5px;color:#9e98b4}
.nk h3{margin:14px 0 4px;font-size:18px;color:#fff}.nk p{margin:0;font-size:14.5px;color:#d3cde0;line-height:1.45}
.wz{display:grid;grid-template-columns:1fr 1fr;gap:9px}.wz>div{border-radius:18px;padding:14px 12px 13px}.w1{background:#f3f6fc}.w2{background:#fdf0f4}
.wz .ic3{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#fff}.wz .ic3 svg{width:19px;height:19px;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.w1 .ic3 svg{stroke:#3b5a92}.w2 .ic3 svg{stroke:#8f2f5a}
.wz small{display:block;font-size:13.5px;color:#4d4550;line-height:1.35;margin:10px 0 9px;min-height:2.7em}.wz b{display:block;border-top:1px solid rgba(120,90,110,.15);padding-top:9px;font-size:14.5px;line-height:1.3}.w1 b{color:#3b5a92}.w2 b{color:#8f2f5a}
.nr2{margin-top:12px}.nl{display:flex;justify-content:space-between;align-items:baseline;margin:0 4px 5px}.nl b{font-size:13.5px;color:#f4eef6;font-weight:600}.nl span{font-size:12.5px;color:#e7b3cf}
.nr2 svg{display:block;width:100%;height:34px}
.ntl2{display:flex;justify-content:space-between;margin:6px 6px 0;font-size:11.5px;color:#9e98b4}
.sfs{display:flex!important;align-items:center;gap:8px}.sfs svg{width:20px;height:20px;flex:none;fill:none;stroke:#a3601f;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.nk{padding:6px 18px 18px!important}.nk .sky{height:74px!important}.nk h3{margin-top:18px!important}
.cz2{display:grid;grid-template-columns:1fr 1fr;gap:9px}.col{border-radius:18px;padding:8px 8px 12px}.c-a{background:#f3f6fc}.c-b{background:#fdf0f4}.col .im{position:relative}.col img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;display:block}.tg{position:absolute;left:7px;bottom:7px;background:rgba(255,255,255,.94);border-radius:9px;padding:3px 8px;font-size:12px;font-weight:700;color:#3c2f38}.ds{margin:9px 4px 9px;font-size:14px;font-weight:600;color:#2a2430;line-height:1.35}.ac{border-top:1px solid rgba(120,90,110,.15);padding:9px 4px 0}.ac b{display:block;font-size:13.5px;font-weight:500;line-height:1.38}.c-a .ac b{color:#3b5a92}.c-b .ac b{color:#8f2f5a}.col h4{margin:10px 4px 2px;font-size:16px;color:#2a2430}.col .ds{margin-top:2px!important;font-weight:400!important;color:#4d4550!important}.cfn{margin:12px 2px 0;font-size:13.5px;color:#7d7580;line-height:1.4}.lgd2{margin:8px 0 0;text-align:center;font-size:12.5px;color:#c9c3d8}.lgd2 i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#e7b3cf;margin-right:6px}.sfs{display:block;font-style:normal;border-top:1px solid rgba(180,120,40,.18);margin-top:10px;padding-top:9px;font-size:14px;color:#6d5a40}.wzs{margin:0 0 12px;font-size:14.5px;color:#7d7580}
.lk4{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid #f1ebe8;font-size:15px;font-weight:600;color:var(--fi)}.cv2{width:16px;height:16px;fill:none;stroke:#b07a92;stroke-width:2.2;stroke-linecap:round}
.wa{background:#eef1fb;border-radius:16px;padding:14px 15px}.wa b{display:block;font-size:19px;color:#2a2f58}.wa span{display:block;font-size:14.5px;color:#4f4a55;margin-top:3px;line-height:1.45}.wp{display:flex;gap:10px;align-items:center;padding:12px 2px 2px}.wp svg{width:20px;height:20px;flex:none;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round}.wp span{font-size:14px;color:#5d5560;line-height:1.4}.wp b{color:#2a2430}.lk6{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:12px;border-top:1px solid #f1ebe8;font-size:15px;font-weight:600;color:var(--fi)}.lk6 svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2}.ns{display:flex;align-items:stretch;gap:4px}.ns>div{flex:1;background:#2f3458;border-radius:16px;padding:12px 6px;display:flex;flex-direction:column;align-items:center;text-align:center}.ns>span{align-self:center;color:#9aa0c8}.ns svg{width:24px;height:24px;fill:none;stroke:#f4e3b5;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.ns b{font-size:13.5px;color:#fff;margin-top:6px}.ns small{font-size:12px;color:#c7c9e3;margin-top:2px;line-height:1.3}</style>'''
body=f'''<div><section class="wph" id="NT">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">Feeding at night</div>
 <h1>Still on the night shift?</h1>
 <p class="lead">Some babies are sleeping a little longer. Others are still regulars at the midnight milk bar.</p>
 <div class="nk"><svg class="sky" viewBox="0 0 330 74"><circle cx="160" cy="38" r="26" fill="#f1e3b8" opacity=".12"/><path d="M156 20a19 19 0 1 0 12 32a15 15 0 1 1-12-32z" fill="#f1e3b8"/>{stars}</svg>
  {night('One night','3 milk feeds',[38,150,262])}
  {night('Another night','2 milk feeds',[38,268],(62,244))}
  <div class="ntl2"><span>Bedtime</span><span>Morning</span></div>
  <h3>Longer stretches come and go.</h3><p>Night feeds are still normal, and it’s okay if he falls asleep feeding.</p></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:10px">Finally asleep. Do I wake him?</h2>
  <div class="wa"><b>Usually not anymore.</b><span>Feeding and growing well? With his pediatrician’s OK, let him sleep until he wakes hungry.</span></div>
  <div class="wp"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg><span><b>On a feeding plan?</b> Stick with his care team’s plan, nights too.</span></div>
  <div class="lk6">See how his sleep is changing <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div></div></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin:0 0 4px">When he does wake.</h2><p class="wzs" style="margin-bottom:12px">Keep nights boring. Save the fun for daytime.</p>
  <div class="ns"><div><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg><b>Dim and quiet</b><small>Low lights, soft voice</small></div><span>→</span><div><svg viewBox="0 0 24 24"><path d="M9.5 2.5h5M10 2.5v3l-2.2 3.2V20a1.5 1.5 0 0 0 1.5 1.5h5.4a1.5 1.5 0 0 0 1.5-1.5V8.7L14 5.5v-3"/><path d="M8 13h8"/></svg><b>Feed and burp</b><small>Change only if needed</small></div><span>→</span><div><svg viewBox="0 0 24 24"><path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg><b>Back down</b><small>Firm, flat, on his back</small></div></div></div></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Unusually sleepy and feeding poorly? Seek medical care right away. Can’t wake him? Call 911.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
open('nt.html','w').write(head+css+body+'</body></html>')
