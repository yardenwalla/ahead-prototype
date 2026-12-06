import sys
W,S,DW=sys.argv[1:4]
src=open('build_ready2.py').read()
exec(src[:src.index("body=f'''")])
CAL='<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'
DROP='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>'
body=f'''<div><section class="wph" id="C">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · Newborn</b><span></span></div>
 <div class="k">Cleaning</div>
 <h1>How does someone so tiny make so many dishes?</h1>
 <p class="lead">The good news? You don’t need to sanitize everything after every feed.</p>
 <div class="sit">
  {si(W,'After every use','Even the teeny-tiny parts.','Take it all apart, wash in warm, soapy water, rinse and air-dry.')}
  {si(S,'Once a day, for now','A little extra germ protection.','After washing, boil for 5 minutes or use a steamer.',ch(CAL,'Key under 2 months.','#efbccf'))}
  {si(DW,'Dishwasher-safe parts?','One less job for you.','A hot wash with heated drying or a sanitize setting does both jobs.')}
 </div>
 <div class="gtk"><small>A LITTLE TRICK</small><b>His dishes get their own little bathtub.</b><span>Keep a separate basin and brush for his things. The sink is germier than you’d think.</span></div>
</section></div>'''
open('clean.html','w').write(head+body+'</body></html>')
