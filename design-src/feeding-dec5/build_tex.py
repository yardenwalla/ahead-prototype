exec(open('build_ff.py').read())
HEAD_S+='<style>.apr{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:13px;color:#6d5f66}.apr b{font-weight:650}.apr .sg{display:flex;background:rgba(255,255,255,.7);border-radius:999px;padding:3px;margin-left:auto}.apr .sg span{padding:5px 11px;border-radius:999px;font-size:13px;font-weight:650;color:#8f4a68}.apr .sg span.on{background:#fff;color:#2a2430;box-shadow:0 1px 3px rgba(60,30,45,.12)}</style>'
def apr(blw): return f'<div class="apr"><b>Starting with</b><div class="sg"><span{"" if blw else " class=on"}>Purées</span><span{" class=on" if blw else ""}>Finger foods</span></div></div>'
BLW=[('Strips',[('ff-avospear','Avocado'),('../feeding_new/rs-ban-hand','Banana'),('ff-broc','Broccoli')],'To start','Something to get his hands on.','Soft and finger-length, so a little sticks out of his fist.','Move on when he picks things up with his thumb and finger.'),
     ('Pieces',[('ff-ban-dice','Banana'),('ff-egg-dice','Egg'),('ff-sp-dice','Sweet potato')],'Once he pinches','Look at that little pinch!','Soft and pea-size, so he can pick them up.','Move on when he chews soft pieces easily.'),
     ('More to chew',[('../feeding/plate-chicken','Chicken'),('ff-toast','Toast'),('../feeding/rc-shrimprice','Rice')],'Once he chews well','A little more like your plate.','Shredded meat, toast and soft-cooked rice.','Up next: family meals, cut his size.')]
def tex(SET,blw,pre):
  for k,(lab,fs,when,t,l,ready) in enumerate(SET):
    tabs=''.join(f'<span{" class=\"on\"" if i==k else ""}>{x[0]}</span>' for i,x in enumerate(SET))
    card=(f'<div class="cmpc">{apr(blw)}<div class="tb3">{tabs}</div>'
          +'<div class="lb3">'+''.join(f'<figure><img src="{A}{im}.jpg"><figcaption>{n}</figcaption></figure>' for im,n in fs)+'</div>'
          +f'<div class="cap3" style="margin-top:14px"><small style="display:block;font-size:12.5px;font-weight:700;color:#8f4a68;margin-bottom:2px">{when}</small><b>{t}</b><span>{l}</span></div>'
          +'<div class="rdy">'+CK2+'<span>'+ready+'</span></div></div>')
    fpage(f'{pre}_{k}.html','Textures',*(('What’s next on his tray?','His pieces change as his grab gets better.') if blw else ('Ready for a few lumps?','Here’s how to thicken things up, step by step.')),
      card+rows('Chewing takes practice.' if blw else 'Lumps don’t have to be scary.',[
         ('heart','No teeth? No problem.','His gums can mash it. If it squashes between your fingers, it’s ready.'),
         ('drop','Expect a little gagging.','It’s a reflex that protects him while he learns. Stay close and calm.'),
         (('leaf','Try a favorite a new way.','Same taste, new shape, so only one thing is new.') if blw else ('leaf','Make a favorite lumpier.','He already knows the taste, so only the texture is new.'))])
      +gtk('GOOD TO KNOW','Earlier is easier.','New textures before 9 months help him take to more foods later.')
      +'<a class="mlk">Gagging or choking? Know the difference.<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>')
TEX[2]=('Pieces',)+TEX[2][1:]
TEX[1]=TEX[1][:3]+('A few little lumps.','Swap the blender for a fork.','Move on when he handles them without much fuss.')
tex(TEX,False,'ff_lumps')
tex(BLW,True,'ff_lumps_blw')
