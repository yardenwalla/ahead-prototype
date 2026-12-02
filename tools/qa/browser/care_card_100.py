"""Care card: 100 realistic mixes of answers. Flags overflow, near-empty sections, art over text, tiles or facts that wrap
too far, and saves a screenshot of each card to look through. usage: care_card_100.py [port] [count] [outdir]"""
import asyncio, sys, json, random
sys.path.insert(0, __import__('os').path.dirname(__file__))
from common import profile, opener
from playwright.async_api import async_playwright
PORT=sys.argv[1] if len(sys.argv)>1 else '8765'; N=int(sys.argv[2]) if len(sys.argv)>2 else 100
random.seed(11)
OUT=sys.argv[3] if len(sys.argv)>3 else '/tmp/care_card_100'; __import__('os').makedirs(OUT, exist_ok=True)
NAMES=['Yarden','Yarden Berkman','Sam','Alex Johnson-Rivera']
def scen(i):
  r=random.random; c={}
  if r()<.85: c['milk']=random.choice(['Breast milk','Formula','Both'])
  if c.get('milk') and r()<.55: c['often']=random.choice(['Every 2 hours','Every 3 hours','Every 3–4 hours','On demand'])
  if c.get('milk') in ('Formula','Both') and r()<.4: c['oz']=random.choice(['4 oz','6 oz','8 oz'])
  age=random.choice([1,2,4,6,8,10,11])
  if age>=6 and r()<.6:
    c['solids']=random.choice(['Not yet','A few foods','Most foods'])
    if c['solids']!='Not yet' and r()<.6: c['likes']=random.choice(['banana','banana, avocado','sweet potato, lentils and yogurt'])
  if r()<.75: c['naps']=random.choice(['1','2','3','4 or more'])
  if c.get('naps') and r()<.35: c['napTimes']=random.choice([['09:30'],['09:30','13:30'],['09:00','12:00','15:30']])
  if r()<.45: c['bedtime']=random.choice(['19:00','19:30','20:00'])
  if r()<.4: c['dress']=random.sample(['Sleep sack','Footed pajamas','Swaddle','Bodysuit'],random.choice([1,1,2]))
  if r()<.35: c['asleep']=random.sample(['Rocking','White noise','Feeding','On their own','Pacifier'],random.choice([1,2,3]))
  if r()<.55: c['calm']=random.sample(['Singing','Pacifier','Walking around','Being held','Bath','Going outside'],random.choice([1,2,3]))
  if r()<.2: c['other']=random.choice(['Loves the dog','Hates the car seat at first, then settles','Likes the ceiling fan'])
  if r()<.6: c['allergy']=random.choice(['None known','None known','Yes'])
  if c.get('allergy')=='Yes' and r()<.85: c['allergyText']=random.choice(['Peanuts','Dairy','Amoxicillin','Eggs and tree nuts'])
  if r()<.75: c['pName']=random.choice(NAMES)
  if r()<.65: c['pPhone']='650-555-0101'
  if r()<.35: c['c1Name']=random.choice(['Grandma','Uncle Dave','Maria']); 
  if r()<.3: c['c1Phone']='650-555-0122'
  if r()<.2: c['docName']=random.choice(['Lee','Dr. Patel']); c['docPhone']='650-555-0199'
  if r()<.25: c['day']=random.sample([{'t':'07:00','what':'Bottle'},{'t':'09:30','what':'Nap'},{'t':'12:00','what':'Lunch'},{'t':'18:30','what':'Bath and book'}],random.choice([1,2,4]))
  # Dec 1: a card exists only once the must-haves are in.
  c.setdefault('pPhone','650-555-0101'); c.setdefault('milk',random.choice(['Breast milk','Formula','Both'])); c.setdefault('naps',random.choice(['1','2','3','No set naps yet'])); c.setdefault('allergy','None known')
  if c.get('allergy')=='Yes' and not c.get('allergyText'): c['allergyText']='Peanuts'
  return age,c
async def main():
  out=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await (await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1)).new_page()
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(f'http://localhost:{PORT}/index.html')
    for i in range(N):
      age,c=scen(i); c['saved']=True
      await pg.evaluate("([p,c])=>{localStorage.clear();localStorage.setItem('ahead-v2-profile',JSON.stringify(p));localStorage.setItem('ahead-carecard',JSON.stringify(c))}",[profile(age,'Formula','',random.choice(['he','she','they']),'Maya',0),c])
      await pg.reload(); await pg.wait_for_timeout(200); await pg.evaluate(opener('chg:Childcare:d:card')); await pg.wait_for_timeout(250)
      res=await pg.evaluate("""()=>{const r=document.querySelector('.acc2');if(!r)return {err:'no card'};const W=r.getBoundingClientRect();const issues=[];
        r.querySelectorAll('*').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>W.right+1||b.left<W.left-1))issues.push('overflow '+e.className)});
        r.querySelectorAll('section').forEach(s=>{const t=s.innerText.trim().split('\\n').filter(Boolean);if(t.length<2&&!s.classList.contains('algp'))issues.push('thin section '+s.className+': '+t.join('|'))});
        r.querySelectorAll('.acc-art').forEach(a=>{const ab=a.getBoundingClientRect();a.parentElement.querySelectorAll('p,b,span,small').forEach(t=>{if(t.closest('header'))return;const rg=document.createRange();rg.selectNodeContents(t);const rs=[...rg.getClientRects()];if(!rs.length)return;const tb={left:Math.min(...rs.map(x=>x.left)),right:Math.max(...rs.map(x=>x.right)),top:Math.min(...rs.map(x=>x.top)),bottom:Math.max(...rs.map(x=>x.bottom)),width:1};if(tb.width&&tb.right>ab.left+4&&tb.bottom>ab.top+4&&tb.top<ab.bottom-4&&tb.left<ab.right)issues.push('art overlaps text: '+t.innerText.slice(0,30))})});
        r.querySelectorAll('.mt span').forEach(s=>{const lh=parseFloat(getComputedStyle(s).lineHeight)||19;if(s.getBoundingClientRect().height>lh*3.2)issues.push('tile text 4+ lines: '+s.innerText.replace(/\\n/g,' / '))});
        r.querySelectorAll('.col b').forEach(e=>{const lh=parseFloat(getComputedStyle(e).lineHeight)||24;if(e.getBoundingClientRect().height>lh*2.2)issues.push('fact 3+ lines: '+e.innerText)});
        return {issues:[...new Set(issues)],text:r.innerText}}""")
      await pg.add_style_tag(content='#nav{display:none!important}')
      el=pg.locator('.acc2').first
      await el.screenshot(path=f'{OUT}/{i:03d}.png')
      out.append({'i':i,'age':age,'c':c,**res})
    await b.close()
  json.dump(out,open(OUT+'/results.json','w'),indent=1)
  bad=[o for o in out if o.get('issues')]
  print('scenarios',len(out),'with issues',len(bad),'js errors',len(errs))
  for o in bad[:30]: print(o['i'],o['issues'][:3])
asyncio.run(main())
