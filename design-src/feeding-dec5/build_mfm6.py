import sys
src=open('base15.html').read()
headp=src[:src.index('<section class="ph" id="P">')].replace('Newborn · your base + new heads up','Milk feeds · main v6')
CV='<svg class="cv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
DROP='<svg viewBox="0 0 24 24"><path d="M12 5s-4.5 5-4.5 8.2a4.5 4.5 0 0 0 9 0C16.5 10 12 5 12 5z"/></svg>'
FINAL=[7,16,37,46,68,77,93]; START=[34,39,44,49,54,59,64]
MOM=[(26,'A hot coffee?','<path d="M6 11h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M17 12.5h1.5a2.5 2.5 0 0 1 0 5H17"/><path class="stm" d="M9 4c-.8 1.2.8 2.2 0 3.4"/><path class="stm" d="M12.5 4c-.8 1.2.8 2.2 0 3.4"/><path class="stm" d="M16 4c-.8 1.2.8 2.2 0 3.4"/>'),
     (58,'A little outing?','<path d="M4 9h12a0 0 0 0 1 0 0 6 6 0 0 1-6 6H8a4 4 0 0 1-4-4z"/><path d="M4 9a6 6 0 0 1 6-6v6M16 9l2-4h2"/><circle cx="7" cy="19" r="1.8"/><circle cx="14" cy="19" r="1.8"/>'),
     (86,'More sleep?','<path d="M3.5 10c0-2 1.5-3 3.5-3h10c2 0 3.5 1 3.5 3v3c0 2-1.5 3-3.5 3H7c-2 0-3.5-1-3.5-3z"/><path d="M7 7c1 1.5 1 7.5 0 9M17 7c-1 1.5-1 7.5 0 9"/><path class="zz" d="M15 2.5h3l-3 3h3"/>')]
IC={'EYE':'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>','UP':'<path d="M3 17l6-6 4 4 7-7"/><path d="M15 8h5v5"/>','MOON':'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>','HEART':'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
 'BOT':'<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>','BAG':'<path d="M5 9h14l-1 11H6z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>','SHR':'<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>','DROP':'<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>'}
def ic(k,st='#8f4a68'): return f'<svg class="ic" viewBox="0 0 24 24" style="stroke:{st}">{IC[k]}</svg>'
css='''<style>
.ph{background:#fbf6f2}
.pl3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 12px}.pl3 span{text-align:center;border:1.5px solid #ecdfe3;background:#fff;border-radius:20px;padding:9px 0;font-size:14px;font-weight:700;color:#8f2f5a}.pl3 .on{background:#8f3d63;border-color:#8f3d63;color:#fff}
.tc{background:linear-gradient(90deg,#fde9d6 0%,#f9e3e1 55%,#ebe2f3 100%);border-radius:24px;padding:16px 0 0;overflow:hidden}.tc .kk,.tc .h3,.tc .ld{margin-left:16px;margin-right:16px}.tc .kk{margin-top:0}.tc .h3{font-size:23px}
.tc .scn{margin:6px 0 0;background:none;height:212px}.tc .ln{top:162px;left:16px;right:16px}.tc .dr{top:149px}.tc .ax{top:182px}.tc .mom{top:48px}.tc .sun{top:30px}
.lk2{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid rgba(160,90,100,.18);margin:0 16px;padding:12px 0 14px}.lk2 a{display:flex;align-items:center;gap:7px;font-size:14.5px;font-weight:700;color:#8f2f5a;justify-content:center}.lk2 a+a{border-left:1px solid rgba(160,90,100,.18)}.lk2 svg{width:19px;height:19px;fill:none;stroke:#8f2f5a;stroke-width:1.8;stroke-linecap:round}.lk2 i,.ht i{font-style:normal}
.ht{display:grid;grid-template-columns:1fr 1fr}.ht>div{padding:2px 10px}.ht>div+div{border-left:1px solid #f1ebe8}.ht .sq3{margin-bottom:8px}.ht b{display:block;font-size:15.5px;color:#3c1f2e;line-height:1.25}.ht .sb{display:block;font-size:13.5px;color:#7d7580;margin-top:3px;line-height:1.35}

.top3{display:flex;justify-content:space-between;align-items:center;padding:18px 0 8px}.chip3{display:flex;align-items:center;gap:6px;background:#f3e9e3;border-radius:20px;padding:7px 12px;font-size:14px;font-weight:600;color:#8f2f5a}.chip3 svg{width:16px;height:16px;fill:none;stroke:#8f2f5a;stroke-width:2}
.kk{font-size:12px;font-weight:800;letter-spacing:1px;color:#a04a6a;margin:8px 2px 4px}.h3{font-size:25px;line-height:1.15;margin:0 2px 4px;color:#2f2430}.ld{font-size:14.5px;color:#6d5a62;margin:0 2px;line-height:1.4}
.scn{position:relative;height:232px;margin:12px -20px 0;overflow:hidden;background:linear-gradient(90deg,#fde9d6 0%,#f9e3e1 50%,#ebe2f3 100%)}
.scn .hill{position:absolute;left:0;right:0;bottom:0;width:100%;height:150px}
.sun{position:absolute;left:12px;top:22px;width:46px;height:46px;border-radius:50%;background:#f5c165;opacity:.95}
.moon{position:absolute;right:22px;top:22px;width:46px;height:46px}
.mom{position:absolute;top:58px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;opacity:0;animation:pop .7s ease-out forwards}
.mom svg{width:42px;height:42px;fill:none;stroke:#3c2f38;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.mom span{margin-top:6px;background:#fff;border-radius:14px;padding:5px 10px;font-size:12.5px;font-weight:600;color:#3c1f2e;white-space:nowrap;box-shadow:0 2px 6px rgba(120,60,80,.08)}
.ln{position:absolute;left:20px;right:20px;top:170px;border-top:2px dotted #dcb2c1}
.dr{position:absolute;top:157px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 1px 4px rgba(120,60,80,.12);animation:spread 1.4s cubic-bezier(.4,0,.2,1) .2s both}
.dr svg{width:16px;height:16px;fill:none;stroke:#b14d76;stroke-width:2}
.ax{position:absolute;top:192px;font-size:12.5px;color:#6d5a62}
@keyframes spread{from{left:var(--s)}to{left:var(--f)}}
@keyframes pop{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translate(-50%,0)}}
.glc{background:#fff;border-radius:22px;margin:14px 0 0;position:relative;padding:16px 16px 14px;box-shadow:0 2px 14px rgba(60,30,45,.06)}
.glc .t{display:flex;align-items:flex-start}.glc .t>div{flex:1}.glc b.h{display:block;font-size:18px;color:#2f2430}.glc small{display:block;font-size:13.5px;color:#7d7580;margin-top:2px}
.gs2{display:grid;grid-template-columns:1fr 1fr;background:#f8f0ee;border-radius:16px;margin-top:12px;padding:12px 0}.gs2 div{padding:0 14px}.gs2 div+div{border-left:1px solid #eadfdd}.gs2 b{display:block;font-size:22px;color:#8f2f5a}.gs2 span{display:block;font-size:13px;color:#6d6570;line-height:1.3}
.glc p{margin:10px 2px 0;font-size:13.5px;color:#7d7580}
.rw{display:flex;align-items:center;gap:12px;padding:11px 2px}.rw+.rw{border-top:1px solid #f1ebe8}.rw>div{flex:1}.rw b{display:block;font-size:15.5px;color:#3c1f2e}.rw div>span{display:block;font-size:13.5px;color:#7d7580;margin-top:1px}
.sq3 .ic{width:20px;height:20px;margin:0}.sq3{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none}
.pr3{display:flex;align-items:center;gap:12px;background:#fdeef2;border-radius:16px;padding:11px 12px;margin:6px 0 8px}.pr3>div{flex:1}.pr3 b{display:block;font-size:15.5px;color:#3c1f2e}.pr3 div>span{font-size:13px;color:#7d6a72}
.rl{display:flex;align-items:center;gap:14px;padding:12px 2px}.rl+.rl{border-top:1px solid #f1ebe8}.rl b{flex:1;font-size:15.5px;color:#3c1f2e}.rl .ic{width:22px;height:22px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.two div{display:flex;align-items:center;gap:8px;background:#fff;border-radius:18px;padding:13px 12px;font-weight:700;font-size:14.5px;color:#3c1f2e;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}.two div span{flex:1}.two .ic{width:20px;height:20px}
</style>'''
def page(t=None):
    drops=''.join(f'<span class="dr" style="--s:{s}%;--f:{f}%">{DROP}</span>' for s,f in zip(START,FINAL))
    moms=''.join(f'<div class="mom" style="left:{x}%;animation-delay:{1.2+i*.25}s"><svg viewBox="0 0 24 24">{p}</svg><span>{l}</span></div>' for i,(x,l,p) in enumerate(MOM))
    body=f'''<section class="ph" id="P">
 <div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>Leo · 2 months</span></div>
 <div class="pl3"><span>Newborn</span><span class="on">Milk feeds</span><span>Ready for solids</span></div>
 <div class="tc"><div class="kk">FEEDING · MILK FEEDS</div>
 <h1 class="h3">A little more breathing room.</h1>
 <p class="ld">Milk is still his whole menu. But it might not be your whole day anymore.</p>
 <div class="scn"><div class="sun"></div><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="#fbf3dc"/></svg>
  <svg class="hill" viewBox="0 0 390 150" preserveAspectRatio="none"><path d="M0 70 Q 110 30 220 62 T 390 50 V150 H0z" fill="#f6dcd3" opacity=".7"/><path d="M0 100 Q 140 70 260 92 T 390 84 V150 H0z" fill="#f3d3d3" opacity=".8"/></svg>
  {moms}<div class="ln"></div>{drops}<span class="ax" style="left:16px">Morning</span><span class="ax" style="right:16px">Overnight</span></div>
 <div class="lk2"><a><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>A day of feeds <i>›</i></a><a><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>Feeding at night <i>›</i></a></div></div>
 <div class="glc"><div class="t"><div><b class="h">But is he drinking enough?</b></div>{CV}</div>
  <div class="gs2"><div><b>2–4 hrs</b><span>Often between feeds</span></div><div><b>6+</b><span>Wet diapers a day</span></div></div>
  <p>His diapers, drinking and growth tell the story.</p></div>
 <h2 class="s5">Just when you had him figured out.</h2>
 <div class="c5" style="padding:4px 14px 12px">
  <div class="rw"><span class="sq3" style="background:#efe9f7">{ic('EYE')}</span><div><b>Was that a whole feed?</b><span>Quicker, distracted feeds.</span></div>{CV}</div>
  <div class="rw"><span class="sq3" style="background:#fbe3ea">{ic('UP')}</span><div><b>Hungry again?!</b><span>Those extra-hungry days.</span></div>{CV}</div>
  <div class="pr3" style="margin:6px 0 0"><span class="sq3" style="background:#fbdbe5;border-radius:50%">{ic('HEART')}</span><div><b>Not every feed goes to plan.</b><span>Fussy, frustrated or refusing?</span></div>{CV}</div></div>
 <h2 class="s5">Someone else can take a turn.</h2>
 <div class="c5" style="padding:4px 16px">
  <div class="rl">{ic('BOT')}<b>Getting started with bottles</b>{CV}</div><div class="rl">{ic('BAG')}<b>How much milk to leave</b>{CV}</div><div class="rl">{ic('SHR')}<b>His caregiver’s cheat sheet</b>{CV}</div></div>
 <div class="nx5"><div><small>Next · from about 4 months</small><b>Ready for solids</b></div>{CV}</div>
</section></div></body></html>'''
    return headp+css+body
open('mfm6.html','w').write(page())
