src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
I.update(SMB='<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3"/>',TAG='<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',SNOW='<path d="M12 2v20M4 7l16 10M20 7L4 17"/>')
CH=gch.replace('#a8a1a6','#b07a92')
H={2:('2–3 oz','',1),4:('4–6 oz','',2),6:('6–9 oz','',3),8:('8–12 oz','',4)}
def sbottle():
    return '<svg class="bt" viewBox="0 0 24 40"><rect x="8" y="1" width="8" height="5" rx="1.5" fill="#e8c7d4"/><path d="M6 9 Q6 6 9 6 H15 Q18 6 18 9 V35 Q18 39 14 39 H10 Q6 39 6 35 Z" fill="#fff" stroke="#c88aa5" stroke-width="1.6" stroke-dasharray="3 2.2"/><path d="M7 18 H17 V35 Q17 38 14 38 H10 Q7 38 7 35 Z" fill="#f1d9a6"/></svg>'
def bottle(fill=True):
    return f'<svg class="bt" viewBox="0 0 24 40"><rect x="8" y="1" width="8" height="5" rx="1.5" fill="#e8c7d4"/><path d="M6 9 Q6 6 9 6 H15 Q18 6 18 9 V35 Q18 39 14 39 H10 Q6 39 6 35 Z" fill="#fff" stroke="#c88aa5" stroke-width="1.6"/>{"<path d=\'M7 18 H17 V35 Q17 38 14 38 H10 Q7 38 7 35 Z\' fill=\'#f1d9a6\'/>" if fill else ""}</svg>'
css='''<style>
.chs{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:4px}.chs span{text-align:center;padding:9px 0;border-radius:12px;background:rgba(255,255,255,.45);font-size:14px;font-weight:600;color:#7a6470;border:1.5px solid transparent}.chs span.on{background:#fff;color:#2f2430;border-color:#c88aa5}
.pq{margin:4px 2px 10px;font-size:14px;font-weight:600;color:#6d5562}
.ans{display:flex;align-items:center;gap:14px;background:#fff;border-radius:18px;padding:14px 16px;margin-top:12px}.ans .tx{flex:1}.ans b{display:block;font-size:30px;color:var(--fi);letter-spacing:-.02em;line-height:1}.ans small{display:block;font-size:13.5px;color:#7d7580;margin-top:4px}
.bts{display:flex;gap:4px;align-items:flex-end}.pl2{align-self:center;color:#b98a9e;font-weight:700;font-size:16px;margin:0 2px}.bt{width:20px;height:34px}
.pkh h3{margin:14px 0 4px;font-size:19px;color:#2a2430}.pkh p{margin:0;font-size:14.5px;color:#5d5560;line-height:1.45}
.pt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:2px 0 4px}.pt div{background:#fbf6f2;border-radius:14px;padding:12px 8px;text-align:center}.pt svg{display:block;margin:0 auto 6px;width:22px;height:22px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.pt b{display:block;font-size:13.5px;color:#3c2f38}.pt span{display:block;font-size:12px;color:#8d8590;margin-top:2px;line-height:1.3}
.pph{position:relative;border-radius:16px;overflow:hidden}.pph img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}.pph span{position:absolute;background:rgba(255,255,255,.94);border-radius:9px;padding:3px 8px;font-size:12px;font-weight:700;color:#3c2f38}.pph .l1{left:10px;top:10px}.pph .l2{right:10px;top:10px}.pph .l3{left:10px;bottom:10px}.dif{display:flex;align-items:center;gap:4px;margin:10px 2px 0;font-size:14px;font-weight:700;color:var(--fi)}.dif svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4}.pkh p.fp{margin-top:6px;font-size:12.5px;color:#8d7a84}.lk5{display:flex;align-items:center;justify-content:space-between;padding:12px 0 0;margin-top:12px;border-top:1px solid #f1ebe8;font-size:15px;font-weight:600;color:var(--fi)}.lk5+.dif{display:flex;align-items:center;gap:4px;margin:10px 2px 0;font-size:14px;font-weight:700;color:var(--fi)}.dif svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4}.pkh p.fp{margin-top:6px;font-size:12.5px;color:#8d7a84}.lk5{margin-top:0}
.hu6{background:#fdf0dc;border-radius:20px;padding:15px 16px;margin-top:14px}.hu6 small{font-size:12px;font-weight:800;letter-spacing:.8px;color:#a3601f}.hu6 b{display:block;font-size:17px;color:#2a2430;margin:4px 0 3px}.hu6 span{font-size:14.5px;color:#5d5560}
</style>'''
import math
I.update(PWD='<rect x="6" y="7" width="12" height="13" rx="2.5"/><path d="M8 7V4.5h8V7"/><path d="M9.5 12.5h5M9.5 15.5h5"/>',SNW='<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',RTF='<path d="M8.5 3h7v3l2 3v11.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V9l2-3z"/><path d="M6.5 12h11"/>')
EX=""".sr{display:flex;gap:12px;padding:14px 0;border-top:1px solid #f1ebe8}.sr:first-of-type{border-top:0;padding-top:4px}.sr>div{flex:1}.sr b{display:block;font-size:15.5px;color:#2a2430}.sr span.t{display:block;font-size:13.5px;color:#7d7580;margin-top:2px;line-height:1.4}
.sr .i{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none}.sr .i svg{width:21px;height:21px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cp{display:inline-block;margin-top:7px;font-size:12.5px;font-weight:700;border-radius:10px;padding:3px 9px}.cp.bl{background:#e3eefb;color:#3d5f8a}.cp.pk{background:#fbdce6;color:#8f2f5a}.cp.wh{background:#f4efec;color:#5d5560}.every{margin:14px 2px 0;padding-top:12px;border-top:1px solid rgba(160,90,110,.18);font-size:15px;font-weight:600;color:#3c2f38}.ch2{display:inline-flex;align-items:center;gap:2px;background:#fff;color:var(--fi);border-radius:12px;padding:3px 6px 3px 10px;font-weight:700;margin-left:4px}.ch2 svg{width:15px;height:15px;stroke:var(--fi);fill:none;stroke-width:2.4}
.lr2{display:flex;align-items:center;gap:12px;padding:11px 0}.lr2+.lr2{border-top:1px solid #f1ebe8}.lr2 b{flex:1;font-size:15.5px;color:#2a2430}.lr2>svg{width:18px;height:18px;stroke:#b89aa8;fill:none;stroke-width:2.2}.i2{width:36px;height:36px;border-radius:11px;display:grid;place-items:center}.i2 svg{width:19px;height:19px;fill:none;stroke:var(--fi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.pph2{position:relative;border-radius:16px;overflow:hidden;margin-bottom:6px}.pph2 img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}.pph2 span{position:absolute;background:rgba(255,255,255,.94);border-radius:9px;padding:3px 8px;font-size:12px;font-weight:700;color:#3c2f38}.snt{font-size:19px;font-weight:700;line-height:1.75;color:#2a2430;margin:2px 2px 4px}.snt .ch2{display:inline-flex!important;width:auto!important;margin:0 2px!important;padding:2px 6px 2px 10px!important;font-size:17px;vertical-align:baseline}.ys{display:flex;align-items:center;gap:10px;background:#fff3d6;border-radius:16px;padding:12px 14px;margin-top:12px}.ys svg{width:20px;height:20px;flex:none;fill:none;stroke:#b07a2c;stroke-width:1.9;stroke-linecap:round}.ys span{font-size:14px;color:#4f4a55;line-height:1.4}.ys b{color:#2a2430}</style>"""
css2=css.replace('</style>',EX)
for hrs in [2,4,6,8]:
    n=math.ceil(hrs/3)
    chips=''.join(f'<span class="{"on" if h==hrs else ""}">{h} hrs</span>' for h in [2,4,6,8])
    bots=''.join(bottle() for _ in range(n))+'<span class="pl2">+</span>'+sbottle()
    word='bottle' if n==1 else 'bottles'
    rows=f"""<div class="sr"><span class="i" style="background:var(--t3)"><svg viewBox="0 0 24 24">{I['PWD']}</svg></span><div><b>Mix it when he needs it.</b><span class="t">Measured powder and safe water, packed separately. Mix as directed.</span><span class="cp bl">No cooler needed.</span></div></div>
<div class="sr"><span class="i" style="background:#eef1fb"><svg viewBox="0 0 24 24">{I['SNW']}</svg></span><div><b>Mix before you go.</b><span class="t">Refrigerate right after mixing, then pack with frozen ice packs.</span><span class="cp pk">40°F or colder. Use within 24 hrs.</span></div></div>
<div class="sr"><span class="i" style="background:var(--t5)"><svg viewBox="0 0 24 24">{I['RTF']}</svg></span><div><b>Open, pour, done.</b><span class="t">Ready-to-feed. No measuring, no mixing.</span><span class="cp wh">Store it as the label says.</span></div></div>"""
    body=f"""<div><section class="wph" id="PK">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">Time apart</div>
 <h1>Formula to go.</h1>
 <p class="lead">Heading out? Let’s get his little meals packed.</p>
 <div class="cmpc pkh"><div class="snt">I’ll be out for <span class="ch2">{hrs} hrs<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>, and he usually drinks every <span class="ch2">3 hrs<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>.</div>
  <div class="ans"><div class="tx"><b>{n+1} bottles</b><small>{n} for the outing + 1 spare</small></div><div class="bts">{bots}</div></div>
  <p style="margin-top:12px">His usual amount in each. The spare is for a hungry day or a spill.</p></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:10px">Three ways to pack it.</h2>
  {rows}
</div></div>
 <div class="ys"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg><span><b>Once he starts drinking,</b> use it within an hour. Then toss what’s left.</span></div>
 <div class="mo" style="margin-top:12px"><div class="mi" style="padding-top:4px;padding-bottom:4px"><div class="lr2"><span class="i2" style="background:var(--t2)"><svg viewBox="0 0 24 24">{I['PWD']}</svg></span><b>Making formula safely</b>{CH}</div><div class="lr2"><span class="i2" style="background:var(--t4)"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg></span><b>His caregiver’s cheat sheet</b>{CH}</div></div></div>
</section></div>"""
    open(f'pkfs_{hrs}.html','w').write(head+css2+body+'</body></html>')
