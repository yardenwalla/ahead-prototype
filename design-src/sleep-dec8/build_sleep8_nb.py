# Sleep · Newborn main page, built as a true sibling of the approved Feeding · Newborn page (base15).
import re
src=open('base15.html').read()
head=src[:src.find('<body')]
styles=''.join(re.findall(r'<style>.*?</style>',src[src.find('<body'):],flags=re.S))
MAP=[('#3c1f2e','#25304a'),('#2f2430','#25304a'),('#2e2a38','#25304a'),('#8f2f5a','#3d5a86'),('#8f3d63','#3d5a86'),('#8f4a68','#4f6a94'),('#884866','#4f6a94'),('#a04a6a','#4f6a94'),
     ('#7d6a72','#64708a'),('#6d5a62','#5d6478'),('#6d5562','#5d6478'),('#7d7580','#7a8399'),('#6d6570','#5f6577'),('#5d5560','#5a6176'),('#8d8590','#8a93a8'),('#7a6270','#64708a'),('#9a8290','#8a93a8'),
     ('#fdeef3','#e9effb'),('#fdeef2','#e9effb'),('#fbe8ef','#e6edfb'),('#fbe3ea','#e3ebfa'),('#fbe2eb','#e3ebfa'),('#fbdbe5','#dde7fa'),('#f9dae5','#dbe5f8'),('#f7d5e1','#d6e2f8'),('#ffd9e6','#d6e2f8'),
     ('#f3c9d8','#c9d8f2'),('#f2d2de','#d3def2'),('#dcb6c6','#b3c4e2'),('#d38aa6','#8fa9d6'),('#c98ea3','#9fb3d6'),('#e0739a','#6f8fc8'),
     ('#f9e6de','#e3ebfa'),('#fce8de','#e3ebfa'),('#fdeee6','#e9effb'),('#f8f2ee','#f2f5fb'),('#eadfdd','#dfe6f3'),('#f1ebe8','#eceff5'),('#f3e9e3','#e6edf8'),('#fbf6f2','#f6f8fc'),('#ece6df','#e6ebf4'),
     ('rgba(120,60,60','rgba(50,70,120'),('#f1d6cf','#d3def5'),('#a2683f','#4f6a94'),('#ecdfe3','#d3def2')]
page=head+styles
for a,b in MAP: page=page.replace(a,b)
ink='#3d5a86'
def svg(p,cls='ic',st=''): return f'<svg class="{cls}" viewBox="0 0 24 24"{(" style=\""+st+"\"") if st else ""}>{p}</svg>'
CV='<svg class="cv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
ALARM='<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 1.5M5 4 2.5 6.5M19 4l2.5 2.5"/>'
MOON='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
HEART='<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'
SHIELD='<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>'
WRAP='<path d="M8 4h8l1 4c2 1 3 4 3 7v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-3c0-3 1-6 3-7z"/>'
PERSON="<circle cx='12' cy='8' r='3.5'/><path d='M5 20c0-3.5 3-6 7-6s7 2.5 7 6'/>"
# Scene: a night sky over a little bassinet (own drawing for Sleep · Newborn)
SCENE=('<svg class="sn" viewBox="0 0 120 110">'
  '<ellipse cx="34" cy="18" rx="20" ry="6" fill="#f6f8ff"/>'
  '<g fill="#f2c14e"><path d="M22 40l1.6 3.4 3.4 1.6-3.4 1.6L22 50l-1.6-3.4L17 45l3.4-1.6z"/><circle cx="110" cy="58" r="2"/><circle cx="12" cy="66" r="1.6"/></g>'
  '<circle cx="84" cy="36" r="22" fill="#eec57c"/><circle cx="94" cy="28" r="19" fill="#e3ebfa"/>'
  '<path d="M6 94 Q 60 80 120 70 V110 H6z" fill="#cfdcf3"/>'
  '<g fill="#fff" stroke="#4f6a94" stroke-width="2.4" stroke-linejoin="round"><path d="M38 70h46c0 11-9 17-23 17s-23-6-23-17z"/><path d="M38 70c1-11 11-17 22-17" fill="none"/></g>'
  '<path d="M61 87v8M50 101l11-6 11 6" fill="none" stroke="#4f6a94" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>')
S='assets/sleep/'
body=(
 '<body><div><section class="ph" id="P">'
 f'<div class="top3"><span class="logo">ahead<i>.</i></span><span class="chip3">{svg(PERSON,"")}Leo · 3 weeks</span></div>'
 '<div class="pl3"><span class="on">Newborn</span><span>Longer nights</span><span>Changing sleep</span></div>'
 f'<div class="tp6"><div class="tt"><div class="tx"><div class="k">SLEEP · NEWBORN</div><h1>Shh… he’s asleep.<br>Now what?</h1><p>Little sleeps, all around the clock.</p></div>{SCENE}</div>'
 f'<div class="band"><div class="sw5" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="on">{svg(ALARM,"ic","stroke:#e39a3a")}First weeks</div><div>{svg(MOON,"ic","stroke:#4f6a94")}After that</div></div></div>'
 f'<div class="an6"><b>Wake him if it’s been 4 hours.</b><span>His tummy is tiny. He needs those feeds.</span><a>See what a day looks like {CV}</a></div></div>'
 f'<div class="c5"><div class="hd5"><div><b>But is he sleeping enough?</b><small>What’s typical · Week 3</small></div>{CV}</div>'
 '<div class="gs"><div><b>16–17</b><span>Hours a day</span></div><div><b>1–3</b><span>Hours at a go</span></div><div><b>Back</b><span>Every sleep</span></div></div>'
 '<p class="gn">Over 24 hours · Every baby varies</p></div>'
 f'<div class="c5"><div class="hd5"><div><b>From fussy to drifting off.</b><small>Whatever helps him settle, for now.</small></div>{CV}</div>'
 f'<div class="ph3"><figure><img src="{S}cry-shush.jpg" style="object-position:50% 40%"><figcaption><b>Fussy</b><span>Rock or cuddle</span></figcaption></figure>'
 f'<figure><img src="{S}bassinetnap.jpg" style="object-position:55% 40%"><figcaption><b>Drowsy</b><span>Lay him down</span></figcaption></figure>'
 f'<figure><img src="{S}hero-0.jpg" style="object-position:50% 35%"><figcaption><b>Twitchy</b><span>Give it a sec</span></figcaption></figure></div>'
 f'<div class="pr"><span class="ib" style="background:#dde7fa">{svg(HEART)}</span><div><b>Not every night goes to plan.</b><span>Only sleeps on you, or hard to wake?</span></div>{CV}</div></div>'
 '<h2 class="s5">A little help for you, too.</h2>'
 f'<div class="hu5"><div><small>HAPPENING NOW · THESE FIRST WEEKS</small><b>Sleep in shifts.</b><span>Take turns, so you both get some rest.</span></div><img src="assets/sleep_new/hu-moon.svg" style="width:62px;height:62px;object-fit:contain;-webkit-mask-image:none;mask-image:none">{CV}</div>'
 '<div class="c5" style="padding:6px 14px">'
 f'<div class="rr"><span class="ib" style="background:#e3ebfa">{svg(SHIELD)}</span><b>His safe sleep space</b>{CV}</div>'
 f'<div class="rr"><span class="ib" style="background:#ece9f7">{svg(WRAP)}</span><b>Swaddling</b>{CV}</div></div>'
 f'<div class="nx5"><div><small>Next · from about 6 weeks</small><b>Longer nights</b></div>{CV}</div>'
 '<p class="nf5">Ages are typical. Every baby moves at their own pace.</p>'
 '</section></div></body></html>')
open('sleep8_nb.html','w').write(page+body)
# second state of the switch
s2=(page+body).replace('<div class="on">'+svg(ALARM,"ic","stroke:#e39a3a")+'First weeks</div><div>'+svg(MOON,"ic","stroke:#4f6a94")+'After that</div>',
                       '<div>'+svg(ALARM,"ic","stroke:#e39a3a")+'First weeks</div><div class="on">'+svg(MOON,"ic","stroke:#4f6a94")+'After that</div>')
s2=s2.replace('<b>Wake him if it’s been 4 hours.</b><span>His tummy is tiny. He needs those feeds.</span>','<b>Let him sleep. He’ll wake you.</b><span>Once his doctor says his weight is on track.</span>')
open('sleep8_nb_s1.html','w').write(s2)
