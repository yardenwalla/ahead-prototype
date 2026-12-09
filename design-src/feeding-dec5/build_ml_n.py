exec(open('build_mealsub.py').read())
# --- nursing: How much (feeds, not ounces). MedlinePlus: 6–8 months about 4–6 feedings a day; 8–12 months breast milk 3–4 times a day; CDC: after 1, it varies.
DROPI=ICON['drop']
def dtile(a,n,on,sc): 
    col="#8f2f5a" if on else "#c99aac"
    return (f'<div class="{"on" if on else ""}"><svg viewBox="0 0 64 110"><path d="M32 {104-86*sc}c0 0 {-22*sc} {26*sc} {-22*sc} {42*sc}a22 22 0 0 0 44 0c0-{16*sc} -22-{42*sc} -22-{42*sc}z" transform="translate(0,0)" fill="{"#8f2f5a" if on else "#e3b6c6"}" stroke="{col}" stroke-width="2.4"/></svg><small>{a}</small><b>{n}</b><em>feeds a day</em></div>')
MBN=[('6–8 months','4–6',False,1.0),('Now','3–4',True,.8),('After 1','It varies',False,.62)]
amtn=('<div class="cmpc"><h2 style="margin:0 0 4px;font-size:18px">His feeds drop on their own.</h2><p style="margin:0 0 16px;font-size:14px;color:#6d6570">He’ll naturally nurse less as he eats more.</p><div class="mb3">'
  +''.join(dtile(a,n,on,sc) for a,n,on,sc in MBN)+'</div>'
  '<div class="gs3" style="margin-top:16px"><div><b>3</b><span>Meals a day</span></div><div><b>1–2</b><span>Snacks a day</span></div><div><b>4–8 oz</b><span>Water a day</span></div></div></div>')
mpage('ml_amount_n.html','How much','How much is enough?','Big days, small days. It evens out over the week.',
  amtn
  +rows('He’s the boss of his tummy.',[
    ('bowl','Start with a spoonful or two.','Of each food. Offer more if he wants it.'),
    ('eye','Watch for “all done.”','Turning away, closing his mouth or playing with food.'),
    ('heart','Skip the “one more bite.”','You pick what. He picks how much.')])
  +'<div class="mo" style="margin-top:16px"><div class="mi"><h2 style="margin-bottom:6px">Signs it’s going well.</h2>'+''.join(f'<div style="display:flex;gap:10px;align-items:center;padding:6px 0;font-size:15px;color:#3c3346">{CHK}{t}</div>' for t in ['Growing steadily at his checkups.','Wet diapers as usual.','Alert and active when he’s awake.'])+'</div></div>'
  +CALL.format('Eating or drinking much less, fewer wet diapers, or worried about his growth? Call his doctor.'))
# --- nursing: His day (nursing, not bottles)
BOT=DROPI
DY=[('Morning',[('m','Nurse','When he wakes'),('b','Breakfast','Oatmeal and mashed berries')]),
    ('After his morning nap',[('m','Nurse','When he wakes'),('b','Lunch','Lentils and sweet potato')]),
    ('After his afternoon nap',[('s','A little snack','Yogurt or soft fruit'),('b','Dinner','What you’re having, his way'),('m','Nurse','Before bed, then brush his teeth')])]
def dyi(k,n,e): return f'<div class="dyi"><span class="dyt {k}"><svg viewBox="0 0 24 24">{BOT if k=="m" else BW if k=="b" else SN}</svg></span><div><b>{n}</b><em>{e}</em></div></div>'
tl=('<div class="cmpc"><h2 style="margin:0 0 4px;font-size:18px">A little mealtime rhythm.</h2><p style="margin:0 0 6px;font-size:14px;color:#6d6570">Here’s one way it could look.</p><div class="mdy">'
  +''.join(f'<div style="padding:10px 0;{"border-top:1px solid rgba(143,47,90,.14)" if n else ""}"><small style="display:block;font-size:13px;font-weight:700;color:#8f4a68;margin-bottom:4px">{p}</small>'+''.join(dyi(*x) for x in its)+'</div>' for n,(p,its) in enumerate(DY))
  +'</div><p style="margin:6px 2px 0;font-size:13.5px;color:#6d6570">Just an example. Nurse whenever he needs it.</p></div>')
mpage('ml_day_n.html','His day','Three meals? When?!','His naps can help you find a rhythm.',
  tl+rows('When the day has other plans.',[
    ('clock','Too tired to eat?','Move the meal, not the nap.'),
    ('bowl','Not hungry at mealtime?','Space out nursing and snacks a bit more.'),
    ('heart','Hungry between meals?','That’s what a snack is for.')])
  +gtk('GOOD TO KNOW','A snack is just a mini meal.','Same good food, just less of it, at the table.'))
# --- nursing: All milk, no meals
mc=mcard.replace(ICON['bottle'],DROPI).replace('Just had a big milk feed?','Just nursed?')
mpage('ml_milk_n.html','Milk and meals','All milk, no meals?','Milk is easy. Eating takes a little more effort.',
  mc+rows('Let’s make meals more inviting.',[
    ('clock','Catch him at the right moment.','Not too full, not too hungry, not too tired.'),
    ('heart','Start with something he loves.','A familiar favorite gets him interested.'),
    ('drop','Keep feeds to about 3–4 a day.','More than that can fill him up.')])
  +gtk('GOOD TO KNOW','Milk still matters.','It’s his main food until he turns one, and he’ll nurse a little less as he eats more.')
  +CALL.format('Not gaining weight, or refusing most foods for weeks? Call his doctor.'))
