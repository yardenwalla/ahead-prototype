import re
def styles(f):
    t=open(f).read(); return ''.join(re.findall(r'<style>.*?</style>',t[:t.find('<body')],flags=re.S))
base=open('store.html').read(); HEAD=base[:base.find('</head>')]
HEAD+=styles('tq4.html')+styles('ready2.html')+styles('tq2.html')+'''<style>
.gl3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gl3>div{background:#fff;border-radius:16px;padding:12px 10px;text-align:center}
.gl3 small{display:block;font-size:12.5px;font-weight:700;color:#8f4a68}.gl3 b{display:block;font-size:20px;color:#2a2430;margin:4px 0 2px;letter-spacing:-.01em}.gl3 span{display:block;font-size:12.5px;color:#6d6570;line-height:1.3}
.dayd{display:flex;justify-content:space-between;align-items:center;margin:6px 4px 4px}.dayd i{width:22px;height:22px;border-radius:50%;background:#e9a9c0;display:block}.dayd i.b{background:#8f4a68}
.lgd2{display:flex;gap:14px;font-size:12.5px;color:#7d7580;margin:10px 4px 0}.lgd2 i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}
.gkb{background:#eaf0fb!important}.gkb small{color:#4a6aa6!important}
.cap2{font-size:15px;color:#3d3640;margin:12px 4px 0;line-height:1.45}.cap2 b{display:block;font-size:17px;color:#2a2430;margin-bottom:2px}
</style>'''
CALL='<div class="call" style="margin-top:16px"><span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><div><b>When to get help</b><span>{}</span></div><svg class="chev" style="color:#c9a3b2;align-self:center" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>'
ICON={'drop':'<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>','clock':'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
'fish':'<path d="M3 12c3-5 9-6 14-2l4-3v10l-4-3c-5 4-11 3-14-2z"/><circle cx="8" cy="11" r=".8"/>','pill':'<rect x="4" y="9" width="16" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M10 8l4 6"/>',
'pump':'<path d="M9 3h6v4l3 3v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9l3-3z"/>','bottle':'<path d="M10 3h4v3l2 2v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8l2-2z"/><path d="M8 12h8"/>',
'people':'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M15 14c3 0 6 2 6 5"/>','heart':'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
'leaf':'<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l7-7"/>','wave':'<path d="M3 12c3-3 5-3 7 0s4 3 7 0 3-2 4-1"/>','eye':'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
'flame':'<path d="M12 3c2 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-2-1-4 0-7z"/>','milk':'<path d="M8 3h8v3l2 3v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9l2-3z"/><path d="M6 11h12"/>','snow':'<path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"/>','hand':'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.4-1.8L8 13"/>','up':'<path d="M4 17l6-6 4 4 6-7"/><path d="M15 8h5v5"/>','pad':'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/>'}
def rows(title,items,sub=None):
    tints=['var(--t2)','var(--t3)','var(--t1)','var(--t4)']
    r=''.join(f'<div class="r3"><span class="i" style="background:{tints[i%4]}"><svg viewBox="0 0 24 24">{ICON[ic]}</svg></span><div><b>{b}</b><span>{s}</span></div></div>' for i,(ic,b,s) in enumerate(items))
    sb=f'<p class="hsub" style="margin:0 0 6px;font-size:14px;color:#7d7580">{sub}</p>' if sub else ''
    return f'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:4px">{title}</h2>{sb}<div class="rows3">{r}</div></div></div>'
def page(fn,kick,h1,lead,body,stage='Newborn'):
    nv=f'<div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · {stage}</b><span></span></div>'
    html=HEAD+f'</head><body><div><section class="wph">\n {nv}\n <div class="k">{kick}</div>\n <h1>{h1}</h1>\n <p class="lead">{lead}</p>\n{body}\n</section></div></body></html>'
    open(fn,'w').write(html)
gtk=lambda lab,b,s,blue=True:f'<div class="gtk{" gkb" if blue else ""}" style="margin-top:16px"><small>{lab}</small><b>{b}</b><span>{s}</span></div>'

# ---------- FOOD AND DRINKS
glance='''<div class="cmpc"><div class="gl3">
<div><small>Coffee</small><b>2–3 cups</b><span>Spread over the day</span></div>
<div><small>Alcohol</small><b>1 drink</b><span>Then wait 2&nbsp;hrs</span></div>
<div><small>Most foods</small><b>Fine</b><span>No special diet</span></div></div></div>'''
page('food.html','Food and drinks','Yes, you can still have coffee.','Nursing doesn’t come with a food rulebook. A few things are worth&nbsp;knowing.',
 glance+rows('No need to skip these.',[
  ('leaf','Eat the broccoli.','Gassy foods don’t make him gassy. The gas stays with you, not your&nbsp;milk.'),
  ('flame','Go ahead with spice.','It may flavor your milk a little. Most babies don’t&nbsp;mind.'),
  ('milk','Keep the dairy.','Only cut it if his pediatrician suspects a milk&nbsp;allergy.')])
 +rows('A few real rules.',[
  ('wave','Skip the pump and dump.','It doesn’t clear alcohol any faster. Waiting&nbsp;does.'),
  ('fish','Pick low-mercury fish.','Salmon, sardines or shrimp. Skip shark, swordfish and king&nbsp;mackerel.'),
  ('pill','Check before taking medicine.','Most are fine while nursing. Your doctor or pharmacist can&nbsp;confirm.')])
 +gtk('GOOD TO KNOW','Fussy after a certain food?','If it happens every time, try skipping it for a few days and&nbsp;see.'))

# ---------- COMBO FEEDING
dots=''.join('<i class="b"></i>' if k in (3,7) else '<i></i>' for k in range(9))
combo=f'''<div class="cmpc"><div style="font-size:12.5px;font-weight:800;letter-spacing:.9px;color:var(--fi);margin:0 4px 10px">ONE POSSIBLE DAY</div>
<div class="dayd">{dots}</div>
<div class="lgd2"><span><i style="background:#e9a9c0"></i>Nursing</span><span><i style="background:#8f4a68"></i>Bottle</span></div>
<p class="cap2"><b>Every family’s mix looks different.</b>A bottle at night, top-ups after nursing, or something in between. All of it&nbsp;counts.</p></div>'''
page('combo.html','Breast milk and formula','Doing both? Fed is fed.','Lots of families mix breast milk and formula. There’s no wrong&nbsp;mix.',
 combo+rows('Making it work.',[
  ('heart','Nurse first, then top up.','Nursing first tells your body to keep making&nbsp;milk.'),
  ('pump','Pump when he gets a bottle.','Want to keep your supply? Pump around the time he’d&nbsp;nurse.'),
  ('bottle','Keep bottles slow.','A fast bottle can make the breast feel like hard work. Slow, level bottles keep both&nbsp;easy.'),
  ('people','Make a plan together.','A lactation consultant can help you choose how much and&nbsp;when.')])
 +gtk('GOOD TO KNOW','Every drop of breast milk counts.','And formula gives him everything he needs. You’re feeding him well either&nbsp;way.')
 +CALL.format('Fewer wet diapers, or not gaining at checkups? Call his pediatrician.'))

# ---------- HOW MUCH MILK (formula / breast milk)
def amount(fn,kind,tiles,on,big,line,extra_rows):
    tri=''.join(f'<div{" class=\"on\"" if i==on else ""}><b>{a}</b><span>{b}</span></div>' for i,(a,b) in enumerate(tiles))
    chev='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>'
    card=f'''<div class="cmpc"><div class="mad">Leo is <span class="ch">3 days old{chev}</span><br>He drinks <span class="ch">{kind}{chev}</span>.</div>
<div class="res2"><div class="big2">{big}</div><p>{line}</p><div class="tri tri4">{tri}</div></div></div>'''
    page(fn,'How much milk','How much should he drink?','A rough guide by age. His cues matter more than the line on the&nbsp;bottle.',
     card.replace('class="tri tri4"',f'class="tri" style="grid-template-columns:repeat({len(tiles)},1fr)"')+rows('Let him lead.',extra_rows)
     +gtk('GOOD TO KNOW','Taking a little less than average?','Plenty of wet diapers and steady gains at checkups mean he’s getting&nbsp;enough.')
     +CALL.format('Fewer wet diapers, or refusing most feeds? Call his pediatrician.'))
amount('amount_f.html','formula',[('1–2 oz','First days'),('2–3 oz','First month'),('4 oz','By 1 month'),('6–8 oz','By 6 months')],0,'1–2 oz a feed',
 'Every 2–3 hours for now. Tiny tummy, tiny amounts.',[
  ('eye','Watch him, not the bottle.','Turns away or relaxes his hands? He’s done, even with milk&nbsp;left.'),
  ('up','Offer more as he grows.','Still hungry after a bottle? Most babies add about an ounce a&nbsp;month.'),
  ('bottle','Check the daily total.','After the first month, most take about 24 to 32 oz a day. More than 32 is rarely&nbsp;needed.')])
amount('amount_b.html','breast milk',[('1–2 oz','First days'),('2–3 oz','First weeks'),('3–4 oz','1–6 months')],0,'1–2 oz a feed',
 'Every 2–3 hours for now. Tiny tummy, tiny amounts.',[
  ('eye','Watch him, not the bottle.','Turns away or relaxes his hands? He’s done, even with milk&nbsp;left.'),
  ('drop','Check the daily total.','From 1 to 6 months, most take 19–30 oz a day. About 25 oz is&nbsp;average.'),
  ('clock','Offer smaller bottles, more often.','Breastfed babies often drink a little less at a time than formula&nbsp;babies.')])
print('built')

# ---------- CLOGGED DUCT
cmp2='''<div class="wg"><div class="cmp c2"><div><small style="color:#3b5a92"><i style="background:#3b5a92"></i>Clogged duct</small><span style="color:#4a4350;margin-top:6px">A tender, firm spot. Otherwise, you feel&nbsp;fine.</span></div><div><small style="color:#8f2f5a"><i style="background:#8f2f5a"></i>Could be mastitis</small><span style="color:#4a4350;margin-top:6px">Red, hot and painful, with fever or&nbsp;chills.</span></div></div></div>'''
page('clog.html','Clogged duct','A tender lump? Let’s calm it down.','Milk can back up in one spot. It often eases in a day or&nbsp;two.',
 cmp2+rows('What helps.',[
  ('heart','Keep nursing on both sides.','Feed as often as usual. No need to pump extra to drain&nbsp;it.'),
  ('snow','Ice, not heat.','A wrapped cold pack, 10–20 minutes at a time, eases the&nbsp;swelling.'),
  ('hand','Go gentle.','Skip deep massage. Light strokes toward your armpit can&nbsp;help.'),
  ('pill','Ask about ibuprofen.','It eases pain and swelling. Check with your doctor&nbsp;first.')])
 +CALL.format('Fever, chills, or a red, hot breast? Call your doctor today.'))
