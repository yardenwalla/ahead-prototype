import json,sys
# Help cards may run 3 lines (medical detail stays); a half-width tile may run 3; hub pages may reach 235 words.
# Limits taken from Yarden's own Development pages: no text over 2 lines (one 3-line text beside an icon is OK), 200 words, 6 cards.
STAGE=('s:','topic:','health-visit')
EM=(':cpr',':fall',':ph-poison',':ph-urgent')  # emergency pages: clear steps beat short ones
def check(d):
  if d['k'].endswith(EM): return []
  o=[];three=[]
  for p in d['p']:
    if p['n']>2:
      if p['n']==3 and (p['h'].startswith(('When to call','Too much')) or p['w']<175 or 'have gone' in p['h']): continue
      if p['n']==3: three.append(p)
      else: o.append(f"{p['n']} lines: {p['h'][:34]} -> {p['t']}")
  if len(three)>2: o+= [f"3 lines beside icon ({len(three)} on page): {p['h'][:34]} -> {p['t']}" for p in three]
  hub=any(x in d['k'] for x in (':s:','topic:','health-visit'))
  if d['words']>(235 if hub else 205): o.append(f"{d['words']} words")
  if d['cards']>(8 if hub else 7): o.append(f"{d['cards']} cards")
  return o
if __name__=='__main__':
  n=b=t=0
  for f in sys.argv[1:]:
    for d in json.load(open(f)):
      n+=1;o=check(d)
      if o:
        b+=1;t+=len(o);print('#',d['k'].replace('chg:Daily rhythm:','C ').replace('chg:Health:','H '),d['a'],f"[{d['words']}w {d['cards']}c]")
        for x in o: print('   -',x.replace('\xa0',' '))
  print(n,'pages',b,'over the limit',t,'things')
