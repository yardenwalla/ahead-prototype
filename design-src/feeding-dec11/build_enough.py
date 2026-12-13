import re
from pathlib import Path
S=Path('../feeding-dec5')
c=(S/'cluster2.html').read_text(); head=c[:c.index('<body')]
CSS='''<style>
.gtop{background:#fff;border-radius:22px;padding:14px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}
.gtop h2{margin:0 2px 12px;font-size:20px;line-height:1.22;letter-spacing:-.3px;color:#2f2430}
.jaw{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.jaw>div{background:#fbf1f4;border-radius:16px;padding:14px 10px 14px}
.jaw img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block}
.jaw svg.wv{display:block;width:100%;height:40px;margin:6px 0 10px;fill:none;stroke:#8f4a68;stroke-width:2;stroke-linecap:round}
.jaw b{display:block;font-size:15px;color:#2f2430;line-height:1.25;margin:0 2px}.jaw span{display:block;font-size:13.5px;color:#6d5a62;margin:2px 2px 0}
.gtop .note{font-size:14.5px;color:#2f2430;margin:12px 2px 0;line-height:1.4}
.gtop .div{height:1px;background:#f1e2e7;margin:14px 2px}
.wrow{display:flex;gap:12px;align-items:center}.wrow img{width:72px;height:60px;object-fit:cover;border-radius:12px;flex:none}
.wrow b{display:block;font-size:15.5px;color:#2f2430}.wrow span{display:block;font-size:13.5px;color:#6d5a62;margin-top:2px;line-height:1.4}
.bt3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;text-align:center}
.bt3>div{border-radius:16px;padding:8px 4px 10px}.bt3>div.now{background:#fbf1f4}
.bt3 small{display:block;height:15px;font-size:11px;font-weight:800;letter-spacing:.6px;color:#9b4766}
.bt3 svg{width:42px;height:62px;display:block;margin:4px auto 6px}
.bt3 b{display:block;font-size:20px;font-weight:800;color:#8f2f5a}.bt3 span{display:block;font-size:13px;color:#6d5a62}
.gtop .cap{text-align:center;font-size:12.5px;color:#7d6a72;margin:8px 0 0}
.dg small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.8px;color:#9b4766;margin:0 2px 6px}
.dg .r{display:flex;gap:12px;align-items:center;margin:0 2px}.dg b{font-size:30px;font-weight:800;color:#8f2f5a;letter-spacing:-.5px;white-space:nowrap}
.dg .r span{font-size:14.5px;color:#2f2430;line-height:1.3;display:flex;flex-direction:column;justify-content:center}.dg .r em{display:block;font-style:normal;font-size:13px;color:#7d6a72;margin-top:2px}
.dg p{font-size:12.5px;color:#7d6a72;margin:8px 2px 0}
.clue{position:relative;display:grid;grid-template-columns:26px 1fr;column-gap:10px;margin:0 2px 12px;padding-top:30px}.clue.first{padding-top:22px}.clue:not(.first)::before{content:'';position:absolute;left:12px;top:4px;height:20px;border-left:2px dotted #dcb3c4}.clue .cnum{grid-row:1/3;width:26px;height:26px;border-radius:50%;background:#8f2f5a;color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center;margin-top:1px}.clue small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#9b4766;line-height:1.2}.clue h2{font-size:20px;line-height:1.22;letter-spacing:-.3px;color:#2f2430;margin:3px 0 0}.clue p{grid-column:2;font-size:14.5px;color:#6d6570;margin:4px 0 0;line-height:1.4}.sec{margin:22px 2px 10px}.sec h2{font-size:20px;line-height:1.22;letter-spacing:-.3px;color:#2f2430;margin:0}.sec p{font-size:14.5px;color:#6d6570;margin:4px 0 0;line-height:1.4}
.wc{background:#fff;border-radius:22px;padding:16px;box-shadow:0 1px 2px rgba(60,30,45,.04),0 4px 14px rgba(60,30,45,.05)}
.who3{font-size:13px;font-weight:700;color:#6d5a62}.who3 i{font-style:normal;font-weight:500;color:#8d8590}
.dp{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 2px 2px}
.dp b{display:block;font-size:32px;font-weight:800;color:#8f2f5a;letter-spacing:-.5px;line-height:1.1}.dp strong{display:block;font-size:15.5px;color:#2f2430;margin:2px 0 6px}
.mini4{display:flex;gap:4px;flex-wrap:wrap}.mini4 svg{width:16px;height:20px;fill:#b9cde6;stroke:#7d9cc4;stroke-width:1.2}
.pc4{display:flex;align-items:center;gap:6px;font-size:14px;color:#6d5a62}.pc4 i{width:14px;height:14px;border-radius:50%;display:inline-block}
.seg{display:grid;grid-template-columns:repeat(4,1fr);background:#f6eff0;border-radius:14px;padding:4px;gap:2px}
.seg span{text-align:center;font-size:14px;font-weight:600;color:#6d5a62;padding:8px 0;border-radius:11px;cursor:pointer}.seg span.on{background:#8f2f5a;color:#fff}
.bulb{display:flex;gap:10px;align-items:flex-start;margin-top:12px;font-size:14px;color:#5d5560;line-height:1.4}.bulb svg{flex:none;width:22px;height:22px;fill:none;stroke:#b8862a;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.chart svg{width:100%;height:auto;display:block}
.gw b.t{display:block;font-size:17px;color:#2f2430;margin-top:10px}.gw p{font-size:14px;color:#6d6570;margin:3px 0 0;line-height:1.4}
.gw .div{height:1px;background:#f1e2e7;margin:14px 0}
.gw small.lb{display:block;font-size:11.5px;font-weight:800;letter-spacing:.8px;color:#8d8590;margin-bottom:8px}
.gb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:end}
.gb i{display:block;background:#d7aac0;border-radius:6px}.gb b{display:block;font-size:20px;font-weight:800;color:#8f2f5a;margin-top:6px}.gb span{display:block;font-size:12.5px;color:#7d6a72;line-height:1.35}
.gw .fine{font-size:13px;color:#7d6a72;margin-top:10px}
.ss{background:#fff6e2;border-radius:20px;padding:14px 16px;margin-top:16px}.ss small{display:block;font-size:11px;font-weight:800;letter-spacing:.8px;color:#9a6a1e}
.ss b{display:block;font-size:17px;color:#2f2430;margin-top:4px}.ss span{display:block;font-size:14px;color:#6d6570;margin-top:2px;line-height:1.4}
.call .tier{display:block;margin-top:2px}
.eqh{font-size:15px;font-weight:700;color:#2f2430;margin:0 2px 10px}.eq{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px;text-align:center}.eq>div{background:#fbf1f4;border-radius:14px;padding:10px 4px}.eq>div.res{background:#8f2f5a}.eq b{display:block;font-size:19px;font-weight:800;color:#8f2f5a;letter-spacing:-.3px}.eq span{display:block;font-size:12.5px;color:#6d5a62;margin-top:1px}.eq .res b,.eq .res span{color:#fff}.eq i{font-style:normal;font-size:16px;font-weight:700;color:#b98aa0}.one{display:flex;align-items:center;justify-content:center;gap:12px;background:#fbf1f4;border-radius:14px;padding:12px}.one b{font-size:26px;font-weight:800;color:#8f2f5a;letter-spacing:-.4px}.one span{font-size:14px;color:#2f2430;line-height:1.3}.dgc{text-align:center;font-size:12.5px;color:#7d6a72;margin:10px 0 0}
.k+h1{font-size:25px;line-height:1.18}
.clue.in{margin:0 0 14px;padding-top:0}.clue.in h2{font-size:19px}.clue.in::before{display:none}
.gtop,.wc{margin-top:16px}
</style>'''
A='assets/'
wv1='<svg class="wv" viewBox="0 0 200 18" preserveAspectRatio="none"><path d="M4 9 Q12 1 20 9 T36 9 T52 9 T68 9 T84 9 T100 9 T116 9 T132 9 T148 9 T164 9 T180 9 T196 9"/></svg>'
wv2='<svg class="wv" viewBox="0 0 200 18" preserveAspectRatio="none"><path d="M4 4 Q20 22 36 4 L52 4 Q68 22 84 4 L100 4 Q116 22 132 4 L148 4 Q164 22 180 4 L196 4"/></svg>'
def clue(n,when,title,sub='',first=False):
    return f'<div class="clue{" first" if first else ""}"><span class="cnum">{n}</span><div><small>{when}</small><h2>{title}</h2></div>{f"<p>{sub}</p>" if sub else ""}</div>'
def bottle(level):
    fy=22+34*(1-level)
    return f'<svg viewBox="0 0 42 62"><path d="M15 2h12v6H15z" fill="#d7aac0" stroke="#8f4a68" stroke-width="1.3"/><path d="M13 8h16v6H13z" fill="#c8869f" stroke="#8f4a68" stroke-width="1.3"/><path d="M9 14h24a2 2 0 0 1 2 2v40a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V16a2 2 0 0 1 2-2z" fill="#fff" stroke="#8f4a68" stroke-width="1.4"/><path d="M8 {fy:.1f}h26v{56-fy:.1f}a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z" fill="#ead5b0"/><path d="M9 14h24a2 2 0 0 1 2 2v40a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V16a2 2 0 0 1 2-2z" fill="none" stroke="#8f4a68" stroke-width="1.4"/><path d="M8 26h5M8 34h5M8 42h5M8 50h5" stroke="#b98aa0" stroke-width="1.1"/></svg>'
def bottles(tiles,cap):
    return '<div class="bt3">'+''.join(f'<div data-age="{i}"{" class=\"now\"" if i==0 else ""}><small>{"Leo now" if i==0 else ""}</small>{bottle(lv)}{f"<b>{oz}</b>" if oz else ""}<span>{lab}</span></div>' for i,(lv,oz,lab) in enumerate(tiles))+f'</div><p class="cap">{cap}</p>'
drop='<svg viewBox="0 0 16 20"><path d="M8 1.5s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/></svg>'
diapers=clue(2,'Throughout the day','His diapers tell you how it’s adding up.','What to look for as he gets a little older.')+f'''
<div class="wc"><div class="seg"><span>Day 1</span><span>Day 3</span><span>Day 5</span><span class="on">Day 6+</span></div>
<div class="dp"><div class="wet"><b>6+</b><strong>Wet diapers a day</strong><div class="mini4">{drop*6}</div></div><div class="poo"><b>3+</b><strong>Poops a day</strong><div class="pc4"><i style="background:#e2b43c"></i>Yellow, seedy</div></div></div>
<div class="bulb"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg><span>Not sure what wet feels like? Pour a little water into a clean diaper.</span></div></div>'''
chart='''<div class="chart"><svg viewBox="0 0 320 120"><defs><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1c7d7" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<path d="M22 34 C40 60 60 68 80 70 C140 66 190 52 232 34 C260 24 280 18 300 10 L300 104 L22 104Z" fill="url(#gf)"/>
<line x1="22" y1="34" x2="310" y2="34" stroke="#bfb3b8" stroke-width="1.2" stroke-dasharray="4 4"/>
<path d="M22 34 C40 60 60 68 80 70 C140 66 190 52 232 34 C260 24 280 18 300 10" fill="none" stroke="#9b5577" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="22" cy="34" r="4.5" fill="#9b5577" stroke="#fff" stroke-width="1.6"/><circle cx="80" cy="70" r="4.5" fill="#9b5577" stroke="#fff" stroke-width="1.6"/><circle cx="232" cy="34" r="4.5" fill="#9b5577" stroke="#fff" stroke-width="1.6"/>
<text x="80" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#8f2f5a" font-family="Figtree,sans-serif">Normal dip</text>
<text x="132" y="27" font-size="11" fill="#9a9096" font-family="Figtree,sans-serif">Birth weight</text>
<text x="306" y="60" text-anchor="end" font-size="11.5" font-weight="700" fill="#8f2f5a" font-family="Figtree,sans-serif">then ~1 oz a day</text>
<text x="10" y="118" font-size="11.5" fill="#7d6a72" font-family="Figtree,sans-serif">Birth</text><text x="56" y="118" font-size="11.5" fill="#7d6a72" font-family="Figtree,sans-serif">First days</text><text x="210" y="118" font-size="11.5" fill="#7d6a72" font-family="Figtree,sans-serif">~2 weeks</text></svg></div>'''
grow=clue(3,'Over the weeks','His weight tells you how well he’s growing.')+f'''
<div class="wc gw">{chart}<b class="t">A little dip, then up we go.</b><p>Most full-term babies are back to birth weight by about two weeks.</p></div>'''
sleepy='<div class="ss"><small>FOR BABIES NEEDING EXTRA FEEDING SUPPORT</small><b>Sleepy doesn’t always mean full.</b><span>Babies who tire easily may stop before they’ve had enough. Follow his feeding plan.</span></div>'
phone='<span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span>'
help_=f'<div class="call" style="margin-top:16px">{phone}<div><b>Something not adding up?</b><span>Fewer wet diapers or weight worries? Call his pediatrician.</span><span class="tier">Can’t wake him? Call 911.</span></div></div>'
def inside(html):
    """Dec 12 (Yarden): each step's number, kicker and title sit inside the card with its visual."""
    from bs4 import BeautifulSoup
    soup=BeautifulSoup(html,'html.parser')
    for c in soup.select('.clue'):
        card=c.find_next_sibling()
        if card is None: continue
        c['class']=c.get('class',[])+['in']; c.extract(); card.insert(0,c)
    return str(soup)
def page(h1,lead,top):
    body=inside(f'{top}{diapers}{grow}')
    return head.replace('</head>',CSS+'</head>')+f'<body><section class="wph" id="E"><div class="k">Getting enough</div><h1>{h1}</h1><p class="lead">{lead}</p>{body}{sleepy}{help_}</section></body></html>'
JAW1,JAW2,WEIGH='feeding_new/en-quick.jpg','feeding_new/en-deep.jpg','feeding_new/en-weigh.jpg'
nurse_top=clue(1,'During a feed','Those little swallows tell you he’s drinking.',first=True)+f'''<div class="gtop"><div class="jaw"><div>{wv1}<b>Quick, light sucks</b><span>Getting milk flowing.</span></div><div>{wv2}<b>Deep sucks &amp; swallows</b><span>He’s drinking milk.</span></div></div>
<p class="note">Look for a little pause in his jaw as he swallows.</p><div class="div"></div>
<div class="wrow"><img src="{A}{WEIGH}"><div><b>Want to know how much he drank?</b><span>A lactation consultant can weigh him before and after a feed.</span></div></div></div>'''
form_top=clue(1,'During a feed','How much he’d typically drink.',first=True)+'<div class="gtop">'+bottles([(.22,'1–2 oz','First week'),(.55,'3–4 oz','By 1 month'),(.72,'4–5 oz','By 2 months')],'Typical formula amounts per feed')+'''<div class="div"></div>
<p class="eqh">And over a whole day?</p><div class="eq"><div><b>8 lb</b><span>his weight</span></div><i>×</i><div><b>2½ oz</b><span>per pound</span></div><i>=</i><div class="res"><b>~20 oz</b><span>a day</span></div></div><p class="dgc">After the early weeks. A guide, not a target.</p></div>'''
pump_top=clue(1,'During a feed','How much he’d typically drink.',first=True)+'<div class="gtop">'+bottles([(.22,'1–2 oz','First week'),(.42,'2–3 oz','Weeks 2–3'),(.6,'3–4 oz','1–6 months')],'Typical breast milk amounts per feed')+'''<div class="div"></div>
<p class="eqh">And over a whole day?</p><div class="one"><b>19–30 oz</b><span>of breast milk a day,<br>from 1 to 6 months</span></div><p class="dgc">Daily needs level off. A guide, not a target.</p></div>'''
(S/'enough3_n.html').write_text(page('If only you could see the ounces.','You don’t need exact amounts to know he’s getting enough. Look for these three things.',nurse_top))
(S/'enough3_f.html').write_text(page('Every little ounce adds up.','Some bottles will be bigger than others. The bigger picture shows he’s getting enough.',form_top))
(S/'enough3_p.html').write_text(page('Every little ounce adds up.','Some bottles will be bigger than others. The bigger picture shows he’s getting enough.',pump_top))
