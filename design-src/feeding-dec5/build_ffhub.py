s=open('hub3.html').read()
head=s[:s.index('<body')]
CH='<svg class="chev" style="color:#a8a1a6" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
IC={
 'spoon':'<path d="M7 3c-2 0-3 2-3 4s1.5 3 3 3 3-1 3-3-1-4-3-4zM7 10v11"/><path d="M15 3v18M13 3v5a2 2 0 0 0 4 0V3"/>',
 'tooth':'<path d="M7 4c-2 0-3 2-3 4 0 3 1 5 2 8 .5 2 1 4 2 4s1.5-3 2-5c.4-1 1.6-1 2 0 .5 2 1 5 2 5s1.5-2 2-4c1-3 2-5 2-8 0-2-1-4-3-4-2 0-3 1-5 1S9 4 7 4z"/>',
 'therm':'<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 11v5"/>',
 'poop':'<path d="M4 6h16v3c0 6-4 9-8 9s-8-3-8-9z"/>',
 'tummy':'<circle cx="12" cy="12" r="8"/><path d="M8.5 13c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2"/>',
 'rash':'<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10" r=".8" fill="currentColor"/><circle cx="14.5" cy="9" r=".8" fill="currentColor"/><circle cx="11" cy="14.5" r=".8" fill="currentColor"/><circle cx="15" cy="14" r=".8" fill="currentColor"/>',
 'gag':'<circle cx="12" cy="12" r="8"/><path d="M9 9.5h.01M15 9.5h.01"/><ellipse cx="12" cy="15" rx="2" ry="1.6"/>',
 'bottle':'<path d="M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h8"/>',
}
def row(ic,tint,b,sp): return f'<div class="hr"><span class="i" style="background:{tint}"><svg viewBox="0 0 24 24">{IC[ic]}</svg></span><div><b>{b}</b><span>{sp}</span></div>{CH}</div>'
def grp(t,rows): return f'<div class="gh">{t}</div><div class="hub">'+''.join(row(*r) for r in rows)+'</div>'
body=(grp('At the table',[
  ('spoon','var(--t3)','Turning down food?','Even yesterday’s favorite can get a no.'),
  ('tooth','var(--t2)','Teething and off his food?','Cool, soft foods can soothe sore gums.'),
  ('therm','var(--t5)','Eating less while he’s sick?','Keep him drinking. His appetite may dip.'),
  ('bottle','var(--t1)','Less interested in milk?','Milk is still his main food.')])
 +grp('In his diaper',[
  ('tummy','var(--t1)','Struggling to poop?','Common with solids. Some foods help.'),
  ('poop','var(--t4)','Poop looks different?','New foods can bring surprising colors.')])
 +grp('After a bite',[
  ('rash','#f3eefa','A rash after a new food?','Skin irritation or an allergic reaction?'),
  ('gag','var(--t5)','Gagging or choking?','Know the difference, and what to do.')])
 +'''<div class="urg"><div class="t"><span class="i"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><b>When to get help</b></div>
  <p style="margin:10px 0 0;font-size:14px;color:#4f4a55">Call 911 if he:</p><ul style="margin-top:4px"><li>Has trouble breathing</li><li>Has a swollen face, lips or tongue</li><li>Has hives all over, or hives with vomiting</li></ul></div>''')
html=head+f'''<body><div><section class="wph" id="H">
 <div class="nv"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><b>Feeding · First foods</b><span></span></div>
 <div class="k">Mealtime bumps</div>
 <h1>Not going to plan?</h1>
 <p class="lead">He’s learning a lot. Let’s figure it out together.</p>
 {body}
</section></div></body></html>'''
open('ff_hub.html','w').write(html)
