src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
I.update(SMB='<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3"/>',TAG='<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',SNOW='<path d="M12 2v20M4 7l16 10M20 7L4 17"/>')
CH=gch.replace('#a8a1a6','#b07a92')
H={2:('2–3 oz','',1),4:('4–6 oz','',2),6:('6–9 oz','',3),8:('8–12 oz','',4)}
def bottle(fill=True):
    return f'<svg class="bt" viewBox="0 0 24 40"><rect x="8" y="1" width="8" height="5" rx="1.5" fill="#e8c7d4"/><path d="M6 9 Q6 6 9 6 H15 Q18 6 18 9 V35 Q18 39 14 39 H10 Q6 39 6 35 Z" fill="#fff" stroke="#c88aa5" stroke-width="1.6"/>{"<path d=\'M7 18 H17 V35 Q17 38 14 38 H10 Q7 38 7 35 Z\' fill=\'#fbf1d8\'/>" if fill else ""}</svg>'
css='''<style>
.chs{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:4px}.chs span{text-align:center;padding:9px 0;border-radius:12px;background:rgba(255,255,255,.45);font-size:14px;font-weight:600;color:#7a6470;border:1.5px solid transparent}.chs span.on{background:#fff;color:#2f2430;border-color:#c88aa5}
.pq{margin:4px 2px 10px;font-size:14px;font-weight:600;color:#6d5562}
.ans{display:flex;align-items:center;gap:14px;background:#fff;border-radius:18px;padding:14px 16px;margin-top:12px}.ans .tx{flex:1}.ans b{display:block;font-size:30px;color:var(--fi);letter-spacing:-.02em;line-height:1}.ans small{display:block;font-size:13.5px;color:#7d7580;margin-top:4px}
.bts{display:flex;gap:4px;align-items:flex-end}.bt{width:20px;height:34px}
.pkh h3{margin:14px 0 4px;font-size:19px;color:#2a2430}.pkh p{margin:0;font-size:14.5px;color:#5d5560;line-height:1.45}
.pt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:2px 0 4px}.pt div{background:#fbf6f2;border-radius:14px;padding:12px 8px;text-align:center}.pt svg{display:block;margin:0 auto 6px;width:22px;height:22px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.pt b{display:block;font-size:13.5px;color:#3c2f38}.pt span{display:block;font-size:12px;color:#8d8590;margin-top:2px;line-height:1.3}
.pph{position:relative;border-radius:16px;overflow:hidden}.pph img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}.pph span{position:absolute;background:rgba(255,255,255,.94);border-radius:9px;padding:3px 8px;font-size:12px;font-weight:700;color:#3c2f38}.pph .l1{left:10px;top:10px}.pph .l2{right:10px;top:10px}.pph .l3{left:10px;bottom:10px}.dif{display:flex;align-items:center;gap:4px;margin:10px 2px 0;font-size:14px;font-weight:700;color:var(--fi)}.dif svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4}.pkh p.fp{margin-top:6px;font-size:12.5px;color:#8d7a84}.lr2{display:flex;align-items:center;gap:12px;padding:11px 0}.lr2+.lr2{border-top:1px solid #f1ebe8}.lr2 b{flex:1;font-size:15.5px;color:#2a2430}.lr2>svg{width:18px;height:18px;stroke:#b89aa8;fill:none;stroke-width:2.2}.i2{width:36px;height:36px;border-radius:11px;display:grid;place-items:center}.i2 svg{width:19px;height:19px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.lk5{display:flex;align-items:center;justify-content:space-between;padding:12px 0 0;margin-top:12px;border-top:1px solid #f1ebe8;font-size:15px;font-weight:600;color:var(--fi)}.lk5+.dif{display:flex;align-items:center;gap:4px;margin:10px 2px 0;font-size:14px;font-weight:700;color:var(--fi)}.dif svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4}.pkh p.fp{margin-top:6px;font-size:12.5px;color:#8d7a84}.lk5{margin-top:0}
.hu6{background:#fdf0dc;border-radius:20px;padding:15px 16px;margin-top:14px}.hu6 small{font-size:12px;font-weight:800;letter-spacing:.8px;color:#a3601f}.hu6 b{display:block;font-size:17px;color:#2a2430;margin:4px 0 3px}.hu6 span{font-size:14.5px;color:#5d5560}
</style>'''
for hrs,(oz,bt,n) in H.items():
    chips=''.join(f'<span class="{"on" if h==hrs else ""}">{h} hrs</span>' for h in H)
    bots=''.join(bottle() for _ in range(n))
    body=f'''<div><section class="wph" id="PK">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">Time apart</div>
 <h1>No big stash needed.</h1>
 <p class="lead">Heading out? Let’s figure out what to leave him.</p>
 <div class="cmpc pkh"><p class="pq">How long are you heading out for?</p>
  <div class="chs">{chips}</div>
  <div class="dif">A different amount of time? <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>
  <div class="ans"><div class="tx"><b>{oz}</b><small>Estimated breast milk for {hrs} hours</small></div><div class="bts">{bots}</div></div>
  <h3>A rough plan, not a target.</h3><p>About 1–1½ oz per hour apart. Adjust to his usual intake and leave a little extra, just in case.</p></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:12px">A little milk to go.</h2>
  <div class="pph"><img src="assets/feeding_new/pk-cooler.png"><span class="l1">Small portions</span><span class="l2">Name + date</span><span class="l3">Frozen ice packs · up to 24 hrs</span></div>
  </div></div>
 <div class="mo" style="margin-top:12px"><div class="mi" style="padding-top:4px;padding-bottom:4px"><div class="lr2"><span class="i2" style="background:var(--t3)"><svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v2M9 13v3"/></svg></span><b>Milk storage &amp; safety</b>{CH}</div><div class="lr2"><span class="i2" style="background:var(--t4)"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg></span><b>His caregiver’s cheat sheet</b>{CH}</div></div></div>
 <div class="hu6"><small>A LITTLE HEADS UP</small><b>Your pump might be coming too.</b><span>To maintain your supply, try to pump around the times he’d usually drink milk.</span></div>
</section></div>'''
    open(f'pk_{hrs}.html','w').write(head+css+body+'</body></html>')
