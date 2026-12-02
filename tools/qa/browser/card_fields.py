"""Care card: every field a parent fills in must show on the card, whatever shape it takes. usage: card_fields.py [port]"""
import asyncio, sys, json, itertools, random
sys.path.insert(0, __import__('os').path.dirname(__file__))
from common import profile, opener
from playwright.async_api import async_playwright
FIELDS = {
 'milk': ('Formula', ['Formula']), 'often': ('Every 3 hours', ['3 hours']), 'oz': ('6 oz', ['6 oz']),
 'solids': ('A few foods', ['Mashed and soft pieces']), 'likes': ('banana, avocado', ['banana, avocado']),
 'naps': ('2', ['2']), 'napTimes': (['09:30','13:30'], ['9:30']), 'bedtime': ('19:00', ['7']),
 'dress': (['Sleep sack','Footed pajamas'], ['Sleep sack','Footed pajamas']), 'asleep': (['Rocking','White noise'], ['rocking','white noise']),
 'calm': (['Singing','Pacifier'], ['inging','acifier']), 'other': ('Loves the dog', ['oves the dog']),
 'allergy': ('None known', ['No known allergies']), 'pName': ('Yarden', ['Yarden']), 'pPhone': ('650-555-0101', ['650-555-0101']),
 'c1Name': ('Grandma', ['Grandma']), 'c1Phone': ('650-555-0122', ['650-555-0122']), 'docName': ('Lee', ['Dr. Lee']),
 'day': ([{'t':'07:00','what':'Bottle'}], ['Bottle']),
}
PORT = sys.argv[1] if len(sys.argv) > 1 else '8765'
async def main():
  random.seed(3); combos=[]
  keys=list(FIELDS)
  for n in range(1,len(keys)+1, 2):
    for _ in range(6): combos.append(random.sample(keys, n))
  combos += [[k] for k in keys]
  bad=0
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await (await b.new_context(viewport={'width':390,'height':844})).new_page()
    await pg.goto('http://localhost:'+PORT+'/index.html')
    for ks in combos:
      if 'likes' in ks and 'solids' not in ks: ks=ks+['solids']
      if 'napTimes' in ks and 'naps' not in ks: ks=ks+['naps']
      if 'oz' in ks and 'milk' not in ks: ks=ks+['milk']
      c={k:FIELDS[k][0] for k in ks}; c['saved']=True
      # Dec 1: a card exists only once the must-haves are in (phone, milk, naps, allergies).
      c.setdefault('pPhone','650-555-0101'); c.setdefault('milk','Formula'); c.setdefault('naps','2'); c.setdefault('allergy','None known')
      await pg.evaluate("([p,c])=>{localStorage.clear();localStorage.setItem('ahead-v2-profile',JSON.stringify(p));localStorage.setItem('ahead-carecard',JSON.stringify(c))}",[profile(8,'Formula','','he','Finley',0),c])
      await pg.reload(); await pg.wait_for_timeout(250); await pg.evaluate(opener('chg:Childcare:d:card')); await pg.wait_for_timeout(250)
      txt=await pg.evaluate("(document.querySelector('.acc2')||{}).innerText||''")
      miss=[k for k in ks if not all(w.lower() in txt.lower() for w in FIELDS[k][1])]
      if miss: bad+=1; print('MISSING', miss, 'for', sorted(ks))
    print('combos', len(combos), 'with missing', bad)
    await b.close()
asyncio.run(main())
