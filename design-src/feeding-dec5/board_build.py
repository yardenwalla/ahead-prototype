exec(open('board_screens.py').read())
src=open('delight4.html').read()
css=src[src.index('<style>')+7:src.index('</style>')]
sheet='''<section class="scr on sheetscr" id="s-sheet">
 <div class="dim"></div>
 <div class="sheet">
  <span class="grab"></span>
  <div class="sh-k">A GOOD LATCH</div>
  <h3>It should tug, not pinch</h3>
  <p class="sh-l">The first days take practice for both of you. Here's how it goes.</p>
  <div class="steps4">
   <div class="sp"><span class="ill"><svg viewBox="0 0 64 64"><circle cx="20" cy="32" r="16" fill="#f2d3c4"/><circle cx="46" cy="32" r="13" fill="#e7bfac"/><path d="M34 30h-6" stroke="#c97a99" stroke-width="3" stroke-linecap="round"/></svg></span><div><em>1</em><b>Nose to nipple</b><small>Tummy to tummy, his head tipped back a little</small></div></div>
   <div class="sp"><span class="ill"><svg viewBox="0 0 64 64"><circle cx="20" cy="32" r="16" fill="#f2d3c4"/><circle cx="46" cy="32" r="13" fill="#e7bfac"/><path d="M36 24l-6 6M36 40l-6-6" stroke="#c97a99" stroke-width="3" stroke-linecap="round"/></svg></span><div><em>2</em><b>Wait for a big yawn</b><small>A wide-open mouth, tongue down</small></div></div>
   <div class="sp"><span class="ill"><svg viewBox="0 0 64 64"><circle cx="18" cy="32" r="16" fill="#f2d3c4"/><circle cx="42" cy="32" r="13" fill="#e7bfac"/><path d="M31 22q-5 3-5 10M31 42q-5-3-5-10" stroke="#c97a99" stroke-width="3" fill="none" stroke-linecap="round"/></svg></span><div><em>3</em><b>Bring him in, chin first</b><small>Bring him to you, not you to him</small></div></div>
   <div class="sp"><span class="ill"><svg viewBox="0 0 64 64"><circle cx="18" cy="32" r="16" fill="#f2d3c4"/><circle cx="40" cy="32" r="13" fill="#e7bfac"/><path d="M29 21q-6 2-7 8M29 43q-6-2-7-8" stroke="#c97a99" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg></span><div><em>4</em><b>Check his lips</b><small>Curled out like a fish, chin pressed in</small></div></div>
  </div>
  <div class="feel"><b>It should feel like</b><span>A strong tug. A little tenderness at first is common. Sharp pain isn't.</span></div>
  <div class="hurt"><b>If it pinches</b><span>Slide a clean finger into the corner of his mouth, break the seal, and try again.</span></div>
  <div class="holds-h">Four holds to try</div>
  <div class="holds"><div><img src="assets/feeding/hold-cradle.jpg"><small>Cradle</small></div><div><img src="assets/feeding/hold-crosscradle.jpg"><small>Cross-cradle</small></div><div><img src="assets/feeding/hold-laidback.jpg"><small>Laid-back</small></div><div><img src="assets/feeding/hold-sidelying.jpg"><small>Side-lying</small></div></div>
  <div class="callh">Still hurting after a few days? A lactation consultant can help, often in one visit.</div>
 </div>
</section>'''
extra='''
body{display:flex;gap:28px;align-items:flex-start;background:#ece6df;padding:28px;width:max-content}
.scr{display:block!important;background:var(--bg);border-radius:28px;box-shadow:0 10px 30px #00000014;overflow:hidden;flex:none}
.lbl{font-family:Figtree;font-weight:700;font-size:15px;color:#5d5560;margin:0 0 10px 4px;letter-spacing:.3px}
.col{display:flex;flex-direction:column}
.tiles .tl .tx b{font-size:15px}
.sheetscr{position:relative;height:1450px;padding:0!important}
.sheetscr .dim{position:absolute;inset:0;background:linear-gradient(#2e2a3888,#2e2a3888),url(out/b-newborn.png) top/100% auto no-repeat}
.sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:26px 26px 0 0;padding:10px 20px 28px}
.grab{display:block;width:40px;height:5px;border-radius:3px;background:#e2d8dd;margin:0 auto 14px}
.sh-k{font-size:12px;font-weight:700;letter-spacing:.7px;color:var(--fi)}
.sheet h3{font-size:23px;margin:4px 0 4px}
.sh-l{margin:0;font-size:14.5px;color:#5d5560;line-height:1.45}
.steps4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.sp{background:#fbf6f8;border-radius:16px;overflow:hidden}
.sp .ill{display:block;background:#fdeef3;aspect-ratio:16/10;display:grid;place-items:center}.sp .ill svg{width:70%;height:90%}
.sp div{padding:9px 10px 11px}.sp em{font-style:normal;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--fi);color:#fff;font-size:11px;font-weight:700}
.sp b{display:block;font-size:14px;margin-top:5px;line-height:1.25}.sp small{display:block;font-size:12.5px;color:var(--muted);margin-top:2px;line-height:1.35}
.feel,.hurt{border-radius:16px;padding:12px 14px;margin-top:10px;font-size:14px;line-height:1.45}
.feel{background:#e6f5ec;color:#2b5a40}.hurt{background:#fff3dc;color:#6d5220}
.feel b,.hurt b{display:block;font-size:14.5px;margin-bottom:2px}
.holds-h{font-size:16px;font-weight:700;margin:18px 0 10px}
.holds{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.holds img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px}.holds small{display:block;text-align:center;font-size:11.5px;font-weight:600;margin-top:4px}
.callh{margin-top:16px;font-size:13.5px;color:var(--muted);line-height:1.4}
'''
names={'newborn':'Newborn','milk':'Milk feeds','ready':'Ready for solids','first':'First foods','finger':'Finger foods','family':'Family meals'}
body=''
for k,h in screens:
    body+=f'<div class="col"><div class="lbl">{names[k]}</div><section class="scr on" id="s-{k}">{h}</section></div>'
body+='<div class="col"><div class="lbl">Every tile opens a sheet like this</div>'+sheet+'</div>'
out=f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="base.css"><link rel="stylesheet" href="merged.css"><link rel="stylesheet" href="explore.css"><style>{css}{extra}</style></head><body>{body}</body></html>'
open('board.html','w').write(out)
