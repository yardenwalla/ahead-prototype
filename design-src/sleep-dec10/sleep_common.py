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
CSS='''<style>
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
</style>'''
page=page+CSS

def svg(p,st=''): return f'<svg class="ic" viewBox="0 0 24 24"{(" style=\""+st+"\"") if st else ""}>{p}</svg>'
CV='<svg class="cv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
