import re
s = open('firstfoods_main.html').read()
A = 'assets/feeding_new/'
CV = '<svg class="cv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'

# header
s = s.replace('Leo · 6 months', 'Leo · 10 months')
s = s.replace('<span>Ready for solids</span><span class="on">First foods</span><span>Meals</span>',
              '<span>Ready for solids</span><span>First foods</span><span class="on">Meals</span>')

# top card text
s = s.replace('<div class="k">FEEDING · FIRST FOODS</div><h1>Introducing… his first tasting menu.</h1><p>Imagine tasting all this for the very first time.</p>',
              '<div class="k">FEEDING · MEALS</div><h1>Same dinner, smaller diner.</h1><p>One meal for both of you. A few little tweaks for him.</p>')

# top card scene: a big plate and a little plate, same scene style as the bib
INK = '#a8664a'
scene = ('<svg class="sn" viewBox="0 0 120 110"><defs><radialGradient id="sg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6c27a"/><stop offset="1" stop-color="#f3b46f"/></radialGradient></defs>'
  '<ellipse cx="100" cy="12" rx="14" ry="5" fill="#fff" opacity=".85"/><circle cx="92" cy="30" r="16" fill="url(#sg)"/><path d="M0 104 Q 50 82 120 74 V110 H0z" fill="#eecbbf"/>'
  f'<g stroke="{INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
  '<ellipse cx="50" cy="66" rx="40" ry="19" fill="#fbeee4"/><ellipse cx="50" cy="64" rx="28" ry="12" fill="none" opacity=".5"/>'
  '<path d="M32 60c5-6 11 4 17-2s11 4 17-1M34 67c5-5 11 4 17-1s10 3 14-1" fill="none"/></g>'
  '<g fill="#c98b6a"><circle cx="44" cy="58" r="2"/><circle cx="58" cy="63" r="1.8"/><circle cx="50" cy="67" r="1.6"/></g>'
  f'<g stroke="{INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="96" cy="86" rx="22" ry="10.5" fill="#fbeee4"/><ellipse cx="96" cy="84.5" rx="14" ry="6.5" fill="none" opacity=".5"/></g>'
  '<g fill="#f3b46f"><circle cx="91" cy="84" r="2.4"/><circle cx="99" cy="85" r="2"/><circle cx="95" cy="81.5" r="1.8"/></g><g fill="#c98b6a"><circle cx="102" cy="82.5" r="1.5"/><circle cx="88" cy="81.5" r="1.4"/></g>'
  '<g fill="#a9c28f"><circle cx="40" cy="60" r="2"/><circle cx="62" cy="61" r="1.7"/></g>'
  f'<g stroke="{INK}" stroke-width="2" stroke-linecap="round"><path d="M14 38v8M10 42h8"/></g></svg>')
s = re.sub(r'<svg class="sn".*?</svg></div>', lambda m: scene + '</div>', s, count=1, flags=re.S)

# band: meal tabs + your plate / his plate + tip
band = ('<div class="band"><div class="sw5"><div>Breakfast</div><div>Lunch</div><div class="on">Dinner</div></div>'
  '<div class="bw" style="margin-top:0"><figure><img src="' + A + 'ml-your-dinner.jpg"><figcaption><b>Your plate</b><span>Pasta with meat sauce</span></figcaption></figure>'
  '<figure><img src="' + A + 'ml-his-dinner.jpg"><figcaption><b>His plate</b><span>Soft pasta, crumbled meat</span></figcaption></figure></div>'
  '<div class="hw7"><div><b>Same meal, a little makeover.</b><span>Set his portion aside before adding salt. Keep it soft and cut for his skills.</span></div></div></div>'
  '<div class="an6" style="padding:12px 16px 12px"><a style="margin-top:0;gap:8px"><svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#8f4a68;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none"><path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M15 7.5l3.5-4"/></svg>More family meal ideas<span style="flex:1"></span>' + CV + '</a></div>'
  '<div class="an6" style="padding:12px 16px 14px;border-top:1px solid rgba(160,90,90,.18)"><a style="margin-top:0;gap:8px"><svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#8f4a68;stroke-width:1.9;stroke-linecap:round;flex:none"><path d="M12 3.5c3.6 0 6.5 5 6.5 9.5a6.5 6.5 0 0 1-13 0c0-4.5 2.9-9.5 6.5-9.5z"/></svg>Keeping allergens in the mix<span style="flex:1"></span>' + CV + '</a></div></div>')
s = re.sub(r'<div class="band">.*?More foods and how to serve them.*?</a></div></div>', lambda m: band, s, count=1, flags=re.S)

# skill card: little fingers
s = s.replace('<b>Well, that’s a new face.</b><small>A funny face doesn’t always mean he hates it.</small>',
              '<b>Look at those little fingers.</b><small>More and more, he wants to do it himself.</small>')
s = s.replace('<figure><img src="assets/feeding_new/ff-scrunch.jpg"><figcaption><b>The scrunch</b><span>Give it a sec</span></figcaption></figure><figure><img src="assets/feeding_new/ff-reach.jpg"><figcaption><b>Reaches out</b><span>Offer more</span></figcaption></figure><figure><img src="assets/feeding_new/ff-cue-away.jpg"><figcaption><b>Turns away</b><span>Let him stop</span></figcaption></figure>',
              f'<figure><img src="{A}ml-pinch.jpg"><figcaption><b>Pinches</b><span>Soft little pieces</span></figcaption></figure><figure><img src="{A}ml-scoop.jpg"><figcaption><b>Scoops</b><span>Spoon practice</span></figcaption></figure><figure><img src="{A}ml-sip.jpg"><figcaption><b>Sips</b><span>From an open cup</span></figcaption></figure>')
s = s.replace('<b>Not every meal goes to plan.</b><span>Refusing food, constipation or a rash?</span>',
              '<b>Not every meal goes to plan.</b><span>Throwing food, picky days or a rash?</span>')
CHOKE=('<div class="an6" style="padding-top:12px"><a style="margin-top:0;gap:8px;width:100%"><svg viewBox=\"0 0 24 24\" style=\"width:18px;height:18px;fill:none;stroke:#8f4a68;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none\"><path d=\"M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z\"/></svg>Choking first aid &amp; food safety<span style="flex:1"></span>'+CV+'</a></div>')
i=s.index('Throwing food, picky days or a rash?</span></div>'); j=s.index('</div></div>',i)+6
s=s[:j]+CHOKE+s[j:]

# glance card
s = s.replace('<b>Wait, that’s all he ate?</b><small>A few bites is a great start. He’ll build up.</small>',
              '<b>Seconds today,<br>two bites tomorrow?</b><small>His appetite can change from day to day.</small>')
s = s.replace('<div class="gs"><div><b>1–2 tsp</b><span>Each meal</span></div><div><b>1–2</b><span>Meals a day</span></div><div><b>4–8 oz</b><span>Water a day</span></div></div>',
              '<div class="gs"><div><b>3</b><span>Meals a day</span></div><div><b>1–2</b><span>Snacks a day</span></div><div><b>24 oz</b><span>Milk a day</span></div></div>')
s = s.replace('And remember, milk is still his main food.</p></div>',
              'Milk is still his main food until he turns one.</p>'
              '<div class="an6" style="padding:12px 2px 2px;border-top:1px solid #f0e6ea;margin-top:10px"><a style="margin-top:0;gap:8px"><svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:#8f4a68;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>His day of meals and milk<span style="flex:1"></span>' + CV + '</a></div></div>')

# drop the First foods rows; Meals keeps allergens and safety as quick links at the end
s = re.sub(r' <h2 class="s5">His little menu is growing\.</h2>.*?</div></div>\n', '', s, count=1, flags=re.S)

# heads up: almost one (whole card is the link)
cup = '<img src="'+A+'hu-cup.svg" style="width:64px;height:64px;transform:scale(1.25)">'
hu = ('<div class="hu5w" style="margin-top:12px;background:#fcecdf;border-radius:22px"><div class="hu5" style="padding:12px 14px 12px 16px"><div><small>ALMOST ONE</small><b>Already?!</b><span>Cups now, and a new milk chapter at 12 months.</span></div>' + cup + CV + '</div></div>')
s = re.sub(r'<div class="hu5w".*?</div></div>\n', lambda m: hu + '\n', s, count=1, flags=re.S)

# no next stage: quick links instead
ql = ('<div class="c5" style="padding:4px 14px 6px">'
  '<div class="rw"><span class="ib" style="background:#fdeedd"><svg class="ic" viewBox="0 0 24 24" style="stroke:#8f4a68"><path d="M12 3.5c3.6 0 6.5 5 6.5 9.5a6.5 6.5 0 0 1-13 0c0-4.5 2.9-9.5 6.5-9.5z"/></svg></span><div><b>Peanut, egg &amp; other allergens</b><span>Keep them on his menu.</span></div>'+CV+'</div>'
  '<div class="rw" style="border-bottom:0"><span class="ib" style="background:#fbdbe5"><svg class="ic" viewBox="0 0 24 24" style="stroke:#8f4a68"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/></svg></span><div><b>Choking &amp; food safety</b><span>First aid steps, and foods to wait on.</span></div>'+CV+'</div></div>')
s = re.sub(r'<div class="nx5">.*?</div>\n', '', s, count=1, flags=re.S)
s = s.replace('</style><section', '''.ql8{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
.ql8 a{display:flex;align-items:center;gap:8px;background:#fff;border-radius:16px;padding:12px 12px;font-size:14px;font-weight:700;color:#8f2f5a;box-shadow:0 1px 2px rgba(60,30,45,.04)}
.ql8 a svg:first-child{width:20px;height:20px;fill:none;stroke:#8f4a68;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.ql8 a .cv{margin-left:auto}
.bw figcaption span{font-size:12.5px}
.tt h1,.tt p,.hd5 b{text-wrap:balance}
</style><section''', 1)
s = s.replace('class="an6" style="padding-top:12px"><a style="margin-top:0;gap:8px;width:100%">','class="an6" style="padding:12px 2px 2px"><a style="margin-top:0;gap:8px;width:100%">')
open('meals_main.html', 'w').write(s)
