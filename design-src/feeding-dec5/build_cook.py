# Cook with me, redesigned as a sibling of "A feed, start to finish" (Leo, 10 months).
s=open('deck_feed.html').read(); HEAD=s[:s.find('</head>')]
A='assets/feeding/'
CSS='''<style>
.ckx{display:flex;align-items:center;justify-content:space-between;margin:0 0 6px}.ckx svg{width:24px;height:24px;stroke:#2a2430;fill:none;stroke-width:2}.ckx b{font-size:15px;color:#6d6570}
.ckh2{font-size:20px;margin:0 0 4px}.ckp{margin:0;font-size:15px;line-height:1.45;color:#4f4a55}
.fx{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.fx span{display:inline-flex;align-items:center;gap:6px;background:var(--t1);border-radius:99px;padding:7px 12px;font-size:13.5px;font-weight:700;color:#5d2a42}.fx svg{width:16px;height:16px;stroke:#8f2f5a;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.cknav{display:flex;gap:10px;margin-top:16px}.cknav .bk{width:52px;height:52px;border-radius:16px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;flex:none}.cknav .bk svg{width:20px;height:20px;stroke:#2a2430;fill:none;stroke-width:2}
.cknav .nx{flex:1;display:flex;align-items:center;justify-content:space-between;background:#8f2f5a;color:#fff;border-radius:16px;padding:8px 16px}.cknav .nx small{display:block;font-size:12px;opacity:.8}.cknav .nx b{display:block;font-size:15.5px}.cknav .nx svg{width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2}
.forhim{background:#fff;border-radius:16px;box-shadow:0 0 0 2px #8f2f5a;padding:12px 14px;margin-top:12px}.forhim small{display:block;font-size:12px;font-weight:800;letter-spacing:.6px;color:#a04a6a}.forhim b{display:block;font-size:15.5px;margin-top:3px}.forhim span{display:block;font-size:13.5px;color:#6d6570;margin-top:2px}
.deck{display:block!important;overflow:visible!important;padding:0!important;margin:0!important}.deck .dk{width:auto!important;min-width:0!important;flex:none!important;margin:0!important}.keep{display:flex;gap:10px;align-items:center;font-size:14px;color:#4f4a55;margin-top:12px}.keep svg{width:18px;height:18px;stroke:#8f2f5a;fill:none;stroke-width:1.8;flex:none}
</style>'''
X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'
L='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'; R='<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'
FLAME='<svg viewBox="0 0 24 24"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5.5.5 1.8 1.5 2.5 2.5 3 0-2.5-.5-5 0-7.5z"/></svg>'
CLK='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'
SNOW='<svg viewBox="0 0 24 24"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></svg>'
CHK='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="m8.6 12.2 2.4 2.4 4.4-4.8"/></svg>'
PILLS=['Mix','Whisk','Cook','Serve']
def tags(t): return ''.join(f'<span class="tag" style="{p}"><i></i>{x}</span>' for x,p in t)
def scr(n,pic,tg,h,p,extra,nxt):
    pills=''.join(f'<span class="{"on" if i==n else ""}">{x}</span>' for i,x in enumerate(PILLS))
    nav=f'<div class="cknav"><span class="bk">{L}</span><span class="nx"><span>'+(f'<small>Next</small><b>{nxt}</b>' if nxt else '<b>Done</b>')+f'</span>{R}</span></div>'
    return (f'<section class="wph"><div class="ckx">{X}<b>Step {n+1} of 4</b><span style="width:24px"></span></div>'
      f'<div class="k">Cook with me</div><h1>Banana oat pancakes</h1>'
      f'<div class="jump">{pills}</div>'
      f'<div class="deck"><div class="mo dk"><div class="pic"><img src="{A}{pic}.jpg">{tags(tg)}</div><div class="mi"><h2 class="ckh2">{h}</h2><p class="ckp">{p}</p>{extra}</div></div></div>{nav}</section>')
body=(scr(0,'rs-pan-1',[('1 ripe banana','left:5%;top:10%'),('1 egg','right:6%;top:40%'),('¼ cup oats','left:8%;top:76%')],
        'Mash, then mix.','Mash the banana in a bowl. Stir in the egg and oats.','', 'Whisk it thick.')
     +scr(1,'rs-pan-2',[],'Whisk it thick.','Keep going until it’s thick and spoonable.','', 'Cook them through.')
     +scr(2,'rs-pan-3',[],'Cook them through.','Spoon small rounds into a lightly oiled pan.',
        f'<div class="fx"><span>{FLAME}Medium-low</span><span>{CLK}2–3 min a side</span></div><div class="sleepy" style="margin-top:12px"><b>How do you know they’re done?</b><span>Set all the way through, with no wet batter in the middle.</span></div>','Cool and cut.')
     +scr(3,'rs-pan-4',[],'Cool and cut.','Let them cool, then cut them for his age.',
        f'<div class="forhim"><small>FOR LEO, AT 10 MONTHS</small><b>Small pieces he can pick up.</b><span>At 6–8 months, long finger-size strips.</span></div><div class="keep">{SNOW}<span>Extras: fridge 3 days, freezer 3 months.</span></div>',None))
open('cook_new.html','w').write(HEAD+CSS+'</head><body><div>'+body+'</div></body></html>')
