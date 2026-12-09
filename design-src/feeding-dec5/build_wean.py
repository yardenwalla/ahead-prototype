exec(open('build_ffday5.py').read())
NURSE='<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>'
CUP='<path d="M6 8h11l-1.2 11.2A2 2 0 0 1 13.8 21H9.2a2 2 0 0 1-2-1.8z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16.6"/>'
def wtk(seq,sw): return '<div class="dtk">'+''.join(f'<span class="{"b" if c=="s" else ""}"><svg viewBox="0 0 24 24">{sw if c=="s" else NURSE}</svg></span>' for c in seq)+'</div>'
BED='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
def wcard(sw):
    return ('<div class="cmpc"><h2 style="margin:0;font-size:18px">One feed at a time.</h2>'
      +f'<div class="dax"><span><svg viewBox="0 0 24 24">{SUNI}</svg>Morning</span><span>Bedtime<svg viewBox="0 0 24 24">{BED}</svg></span></div>'
      +f'<div class="drw"><div><small>Now</small><em>Nursing all day</em></div>{wtk("ddddd",sw)}</div>'
      +f'<div class="drw"><div><small>First</small><em>Swap the easiest one</em></div>{wtk("ddsdd",sw)}</div>'
      +f'<div class="drw"><div><small>Then</small><em>One more at a time</em></div>{wtk("dsssd",sw)}</div>'
      +f'<div class="drw"><div><small>Last</small><em>Usually bedtime</em></div>{wtk("ssssd",sw)}</div>'
      +'<div class="dcap"><span style="margin:0;color:#3c3346;font-size:14.5px">Drop one feed every few days to a week. Go at whatever pace feels right.</span></div></div>')
UPD='<a class="mlk">Switched how you feed? Update his profile<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>'
for fn,sw,swap in (('wean_f.html',MILK2,('bottle','Offer formula instead.','A bottle of formula, not cow’s milk, until he turns one.')),
                   ('wean_c.html',CUP,('cup','Offer whole milk instead.','In an open or straw cup, with a meal or snack.'))):
    fpage(fn,'Weaning','Ready to stop nursing?','Whenever it happens, going slowly is easier on you both.',
      wcard(sw)
      +rows('Let’s make it gentle.',[
        ('clock','Start with his least favorite feed.','Often one in the middle of the day.'),
        swap,
        ('drop','Go slower if you feel full.','Express just enough to feel comfortable.')])
      +gtk('GOOD TO KNOW','The cuddles stay.','Keep the snuggles and stories at the times you used to nurse.')
      +UPD
      +CALL.format('A hard, red, painful spot in your breast, a fever, or low mood that won’t lift? Call your doctor.'))
