exec(open('build_mealsub.py').read())
def mcard(mk):
    ar='<i><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></i>'
    return ('<div class="cmpc"><h2 style="margin:0 0 12px;font-size:18px">A little change in timing.</h2>'
      +'<small class="swl">Meal first?</small><div class="sw2">'+tile('','bowl','Meal','Full tummy')+ar+tile('f',mk,'Milk','Less interested')+'</div>'
      +'<div style="border-top:1px solid rgba(143,47,90,.14);margin:14px 0 12px"></div>'
      +'<small class="swl">Try milk first.</small><div class="sw2">'+tile('b',mk,'Milk','Hungry and ready')+ar+tile('','bowl','Meal','A little later')+'</div>'
      +'<div class="dcap" style="margin-top:14px"><span style="margin:0;color:#3c3346;font-size:14.5px">He gets his milk first, then can explore food a little later.</span></div></div>')
for fn,mk,g in (('ff_milk.html','bottle','He may drink a little less as meals grow. Keep offering his usual feeds and follow his cues.'),('ff_milk_n.html','drop','Shorter feeds don’t always mean less milk. Look at his wet diapers and growth.')):
    fpage(fn,'Milk and meals','Less interested in milk?','New tastes are exciting, but he still needs plenty of milk.',
      mcard(mk)+rows('Let’s make milk time easier.',[
        ('eye','Find a quiet spot.','Everything’s interesting now. A calm, dim room helps him focus.'),
        ('drop','Check for a stuffy nose or sore gums.','Both can make drinking uncomfortable for a few days.'),
        ('heart','Let his appetite guide you.','A few tastes are enough to start. Build up gradually.')])
      +gtk('GOOD TO KNOW','A little less can be normal.',g)
      +CALL.format('Drinking much less, fewer wet diapers or unusually sleepy? Call his doctor right away.'))
