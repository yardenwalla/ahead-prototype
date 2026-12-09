exec(open('build_mealsub.py').read())
def mcard(mk):
    ar='<i><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></i>'
    return ('<div class="cmpc"><h2 style="margin:0 0 12px;font-size:18px">A little change in timing.</h2>'
      +'<small class="swl">Meal first?</small><div class="sw2">'+tile('','bowl','Meal','Full tummy')+ar+tile('f',mk,'Milk','Less interested')+'</div>'
      +'<div style="border-top:1px solid rgba(143,47,90,.14);margin:14px 0 12px"></div>'
      +'<small class="swl">Try milk first.</small><div class="sw2">'+tile('b',mk,'Milk','Hungry and ready')+ar+tile('','bowl','Meal','A little later')+'</div>'
      +'<div class="dcap" style="margin-top:14px"><span style="margin:0;color:#3c3346;font-size:14.5px">He gets the milk he needs, and still comes to meals curious.</span></div></div>')
for fn,mk in (('ff_milk.html','bottle'),('ff_milk_n.html','drop')):
    fpage(fn,'Milk and meals','Less interested in milk?','Food is exciting. For now, milk is still his main food.',
      mcard(mk)+rows('Let’s make milk time easier.',[
        ('eye','Find a quiet spot.','Everything’s interesting now. A calm, dim room helps him focus.'),
        ('drop','Check for a stuffy nose or sore gums.','Both can make drinking uncomfortable for a few days.'),
        ('heart','Keep meals small for now.','1–2 tsp is plenty. Bigger meals come later.')])
      +gtk('GOOD TO KNOW','A little less can be normal.','Shorter feeds are fine if he has plenty of wet diapers and keeps growing.')
      +CALL.format('Refusing milk for most of a day, or fewer wet diapers? Call his doctor.'))
