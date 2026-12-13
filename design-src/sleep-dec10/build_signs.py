# Sleep subpage: "Is he ready for another nap?" (sleepy signs), Yarden's Dec 12 mock.
# Opened from Newborn's "Spot his sleepy signs". Wake window: Cleveland Clinic (newborns awake ~45 minutes at a time),
# HSE Ireland (probably tired after more than 1 hour awake). Tired signs: Raising Children Network, Sleep Foundation.
import build_sleep13 as B

S, svg, CV = B.S, B.svg, B.CV
QUIET = '<path d="M9 18V6l-4 3H3v6h2l4 3z"/><path d="M15 9l5 6M20 9l-5 6"/>'
ARMS = B.I['heart']

css = '''<style>
.sg{padding:4px 0 8px}
.sg .k{font-size:13px;font-weight:700;letter-spacing:.12em;color:#4f6a94}
.sg h1{font-size:30px;line-height:1.12;margin:8px 0 10px;color:#25304a;font-weight:800}
.sg>p{font-size:16.5px;line-height:1.45;color:#5d6478;margin:0}
.sgc{background:#e9effb;border-radius:22px;padding:16px 14px 14px;margin-top:20px}
.sgc>b{display:block;font-size:19px;color:#25304a;padding:0 2px}.sgc>small{display:block;font-size:14.5px;color:#64708a;margin:3px 2px 0;line-height:1.4}
.sgt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.sgt img{width:100%;aspect-ratio:1/1.05;object-fit:cover;border-radius:14px;display:block}
.sgt b{display:block;font-size:14.5px;white-space:nowrap;color:#25304a;margin:8px 2px 1px}.sgt>div>span{display:block;font-size:13px;color:#64708a;margin:0 2px;line-height:1.35}
.sgn{display:flex;gap:10px;align-items:flex-start;border-top:1px solid rgba(61,90,134,.14);margin-top:14px;padding:12px 2px 0}
.sgn .ic{width:20px;height:20px;stroke:#5677a6;flex:none;margin-top:2px}
.sgn p{margin:0;font-size:14.5px;line-height:1.42;color:#5d6478}.sgn p b{color:#3d5a86}
.sgh{font-size:20px;color:#25304a;margin:26px 0 6px;font-weight:700}
.sgr{display:flex;gap:12px;align-items:flex-start;padding:10px 0}
.sgr>div{flex:1}.sgr b{display:block;font-size:15.5px;color:#25304a}.sgr>div>span{display:block;font-size:14.5px;color:#64708a;line-height:1.4;margin-top:2px}
.sgq{border-top:1px solid #e6e3dc;margin-top:14px;padding-top:4px}
.sgq b{display:block;font-size:17px;color:#25304a;margin-top:14px}.sgq p{margin:4px 0 0;font-size:15px;line-height:1.45;color:#5d6478}
.sgl{display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:12px 14px;margin-top:20px;box-shadow:0 1px 3px rgba(50,70,120,.08)}
.sgl img{width:52px;height:52px;border-radius:50%;object-fit:cover;flex:none}
.sgl>div{flex:1}.sgl b{display:block;font-size:15.5px;color:#25304a}.sgl span{display:block;font-size:13.5px;color:#64708a;margin-top:2px}
</style>'''

head = ('<body><div><section class="ph" id="P">'
        '<div class="apb"><span class="logo">ahead<i>.</i></span><span class="av">L</span></div>'
        '<div class="aph"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg><div><b>Sleep</b><small>Leo · 3 weeks</small></div><span></span></div>')

nw = lambda t: f'<span style="white-space:nowrap">{t}</span>'
body = (
 '<div class="sg"><div class="k">NEWBORN SLEEP</div>'
 f'<h1>Is he ready for another nap?</h1>'
 f'<p>Newborns get sleepy fast, sometimes right after a feed and {nw("a cuddle.")}</p></div>'
 '<div class="sgc"><b>He might be telling you already.</b><small>Look for little changes in the way he acts.</small>'
 '<div class="sgt">'
 f'<div><img src="{S}sg-away.jpg"><b>Looking away</b><span>Less interested in your face</span></div>'
 f'<div><img src="{S}sg-stare.jpg"><b>Going quiet</b><span>A faraway stare</span></div>'
 f'<div><img src="{S}sg-yawn.jpg"><b>Heavy eyes</b><span>Slow blinks or yawns</span></div></div>'
 f'<div class="sgn">{svg(B.I["moon"])}<p><b>Time to wind down.</b> You don’t need to wait for him {nw("to cry.")}</p></div></div>'
 '<div class="sgh">Once you spot them</div>'
 f'<div class="sgr"><span class="ib" style="background:#e6edfb">{svg(QUIET)}</span><div><b>Make things a little quieter.</b><span>Pause play, dim the lights and lower {nw("your voice.")}</span></div></div>'
 f'<div class="sgr"><span class="ib" style="background:#f3eafa">{svg(ARMS)}</span><div><b>Help him drift off.</b><span>Rock, cuddle or feed him if he’s hungry. It’s okay if he falls asleep in {nw("your arms.")}</span></div></div>'
 f'<div class="sgr"><span class="ib" style="background:#e5f1f4">{svg(B.CRIB)}</span><div><b>Set him down.</b><span>On his back in his own firm, flat, empty sleep space. Awake or asleep {nw("is fine.")}</span></div></div>'
 '<div class="sgq"><b>What if I can’t tell?</b>'
 '<p>Watch the clock as a clue. Many newborns are ready again after about 45 minutes to an hour awake, feeds included. That’s his wake window. If he seems tired sooner, follow {lead}.</p>'.replace('{lead}', nw('his lead'))
 + '<b>Already crying?</b><p>He may be overtired, hungry or uncomfortable. Check what he needs, then help him settle. You haven’t missed {}</p></div>'.format(nw('your chance.'))
 + f'<div class="sgl"><img src="{S}nb-close-b.jpg"><div><b>Asleep in your arms, awake in the bassinet?</b><span>A little trick for a gentler landing.</span></div>{CV}</div>'
 '</section></div>')

open('sleep13_signs.html', 'w').write(B.page + css + head + body)
print('signs ok')
