src=open('build_size.py').read()
exec(src[:src.index("\nbody=f'''")+1])
I.update(MILK='<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>',STOP='<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.4-1.8L8 13"/>',DROP2='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>',HUG='<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/><path d="M9 12h6"/>',INFO='<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>')
curve='''<svg class="cvz" viewBox="0 0 320 120">
<defs><linearGradient id="gf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e9a9c0" stop-opacity=".55"/><stop offset="1" stop-color="#e9a9c0" stop-opacity="0"/></linearGradient></defs>
<path d="M0 78 C 30 78, 45 30, 70 30 S 105 80, 135 82 S 170 76, 190 72 S 220 22, 245 24 S 285 78, 320 76 V120 H0z" fill="url(#gf)"/>
<path d="M0 78 C 30 78, 45 30, 70 30 S 105 80, 135 82 S 170 76, 190 72 S 220 22, 245 24 S 285 78, 320 76" fill="none" stroke="#b05a7f" stroke-width="3" stroke-linecap="round"/>
<circle cx="70" cy="30" r="6" fill="#8f2f5a" stroke="#fff" stroke-width="2.5"/><circle cx="245" cy="24" r="6" fill="#8f2f5a" stroke="#fff" stroke-width="2.5"/>
<text x="70" y="14" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="12.5" fill="#8f2f5a">Hungrier days</text>
<text x="245" y="10" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="12.5" fill="#8f2f5a">Hungrier days</text>
<text x="160" y="104" text-anchor="middle" font-family="Figtree" font-size="12.5" fill="#8d7a84">Quieter days</text></svg>'''
V={'nurse':dict(a1='Offer more, even if he just ate.',a2='Let him linger, or swap nursing for a cuddle.',p1='assets/feeding/hold-crosscradle.jpg',o1='55% 60%',p2='assets/feeding/full.jpg',o2='40% 40%',t2='Comfort sucking',d1='Deep, rhythmic sucks with little swallows.',d2='Gentle, fluttery sucks, fewer swallows.',ic='DROP2',r3t='Just wants to suck?',r3='If he’s fed well and seems satisfied, it’s okay to let him linger or swap nursing for a cuddle.',top='Those extra feeds send your body a little memo: make more milk.',r1='Offer more milk, even if he just ate.',r2='Let him decide when he’s done.',gk_t='Sucking isn’t always drinking.',gk='Rarely hearing swallows during his feeds? A lactation consultant can check how much milk he’s getting.'),
'bottle':dict(a1='Offer a little more milk.',a2='If he seems full, try a cuddle or a&nbsp;pacifier.',p1='assets/feeding_new/ryb-fast.png',o1='50% 40%',p2='assets/feeding_new/ryb-slow.png',o2='40% 40%',t2='Comfort sucking',d1='Deep, steady sucks with little swallows.',d2='Light, fluttery sucks. Barely any swallows.',ic='MILK',r3t='Sucking, but not hungry?',r3='Just had a full feed? Try a cuddle or a pacifier instead of more milk.',top='Growing is hungry work. He may want a little extra milk for a few days.',r1='Offer a little more milk, even if he just ate.',r2='No need to finish the bottle.',gk_t='A little milk left behind? That’s okay.',gk='Quieter days come too. Follow his fullness cues, not the line on the bottle.')}
css='''<style>.cvz{display:block;width:100%;height:auto;margin:4px 0 6px}.hdc h3{margin:12px 0 4px;font-size:19px;color:#2a2430}.hdc p{margin:0;font-size:15px;color:#5d5560;line-height:1.45}
.cap2{text-align:center;font-size:13px!important;color:#8d7a84!important;margin:-2px 0 4px!important}.cz{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cz figure{margin:0}.cz img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;display:block}.cz figcaption{margin-top:8px}.cz b{display:block;font-size:15.5px;color:#2a2430}.cz span{display:block;font-size:13.5px;color:#6d6570;line-height:1.35;margin-top:2px}.czr{border-top:1px solid #f1ebe8;margin-top:12px;padding-top:12px}.czr b{display:block;font-size:15.5px;color:#2a2430}.czr span{display:block;font-size:14px;color:#6d6570;margin-top:2px;line-height:1.4}.czs{margin:0 0 12px;font-size:14.5px;color:#7d7580}.cz2{display:grid;grid-template-columns:1fr 1fr;gap:9px}.col{border-radius:18px;padding:8px 8px 12px;display:flex;flex-direction:column}.c-a{background:#f3f6fc}.c-b{background:#fdf0f4}.col .im{position:relative}.col img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;display:block}.tg{position:absolute;left:7px;bottom:7px;background:rgba(255,255,255,.94);border-radius:9px;padding:3px 8px;font-size:12px;font-weight:700;color:#3c2f38}.ds{margin:9px 4px 10px;font-size:13.5px;color:#4d4550;line-height:1.38;min-height:4.14em}.ac{border-top:1px solid rgba(120,90,110,.15);padding:9px 4px 0}.ac b{display:block;font-size:14.5px;color:#2a2430}.ac span{display:block;font-size:13.5px;color:#6d6570;line-height:1.35;margin-top:1px}.c-a .ac b{color:#3b5a92}.c-b .ac b{color:#8f2f5a}.lk3{display:flex;align-items:center;justify-content:space-between;margin-top:6px;padding-top:12px;border-top:1px solid #f1ebe8;font-size:15px;font-weight:600;color:var(--fi)}
.gk2{background:#eaf0fb;border-radius:20px;padding:15px 16px;margin-top:14px}.gk2 small{font-size:12px;font-weight:800;letter-spacing:.8px;color:#4a6aa6}.gk2 b{display:block;font-size:17px;color:#2a2430;margin:4px 0 3px}.gk2 span{font-size:14.5px;color:#4d5566;line-height:1.4}</style>'''
for k,v in V.items():
    body=f'''<div><section class="wph" id="HD">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Milk feeds</b><span></span></div>
 <div class="k">Hungrier days</div>
 <h1>Hungrier than yesterday?</h1>
 <p class="lead">Just when you thought you knew his rhythm! Some days he wants a lot more milk.</p>
 <div class="cmpc hdc">{curve}<p class="cap2">Appetite changes from day to day.</p>
  <h3>Let him ask for seconds.</h3><p>{v['top']}</p></div>
 <div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">Hungry or just getting cozy?</h2><p class="czs">Watch his sucks, and listen for swallows.</p>
  <div class="cz2">
   <div class="col c-a"><div class="im"><img src="{v['p1']}" style="object-position:{v['o1']}"><span class="tg">Drinking</span></div>
    <p class="ds">{v['d1']}</p><div class="ac"><b>Still hungry?</b><span>{v['a1']}</span></div></div>
   <div class="col c-b"><div class="im"><img src="{v['p2']}" style="object-position:{v['o2']}"><span class="tg">Comfort sucking</span></div>
    <p class="ds">{v['d2']}</p><div class="ac"><b>Just cozy?</b><span>{v['a2']}</span></div></div>
  </div></div></div>
 <div class="gk2"><small>GOOD TO KNOW</small><b>{v['gk_t']}</b><span>{v['gk']}</span></div>
 <div class="call"><span class="i"><svg viewBox="0 0 24 24">{I['PH']}</svg></span><div><b>When to get help</b><span>Hungry for days on end, or fewer wet diapers? Call his pediatrician.</span></div>{gch.replace('#a8a1a6','#c9a3b2')}</div>
</section></div>'''
    open(f'hd_{k}.html','w').write(head+css+body+'</body></html>')
