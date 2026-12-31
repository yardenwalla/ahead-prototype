# Length gate: reads each page as it looks on a phone. python3 lengths.py LIST.json OUT.json [she|they] [name]
import asyncio,json,sys,re
from sshot import *
JS=r"""()=>{const M=document.querySelector('#main');const vis=e=>e&&e.offsetWidth&&e.offsetHeight&&!e.closest('nav');
const L=e=>{const r=document.createRange();r.selectNodeContents(e);const ys=[];for(const q of r.getClientRects()){if(q.width<1)continue;if(!ys.some(y=>Math.abs(y-q.top)<9))ys.push(q.top)}return ys.length};
const P=[...M.querySelectorAll('p,small,dd,li')].filter(e=>vis(e)&&!e.querySelector('p,small')&&!e.closest('button.next,.next,footer,.pin'));
const out=P.map(e=>{const s=e.closest('section,.card')||M,h=s.querySelector('h1,h2');const help=/When to (call|get)|Signs that|can’t wait/.test(s.innerText.slice(0,400));return{t:e.innerText.trim(),n:L(e),w:Math.round(e.getBoundingClientRect().width),help,h:h?h.innerText:''}}).filter(x=>x.t);
const secs=[...M.querySelectorAll('section,.card')].filter(e=>vis(e)&&!e.parentElement.closest('section,.card'));
const words=secs.reduce((a,s)=>a+(s.innerText.match(/\S+/g)||[]).length,0);
return{p:out,cards:secs.length,words,h:Math.round(M.scrollHeight)}}"""
async def m(src,out,pro='she',name='Mia'):
  R=json.load(open(src));res=[]
  async with async_playwright() as pw:
    b=await pw.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844});await c.route(re.compile(r'^https?://(?!localhost)'),lambda r:r.abort());p=await c.new_page();last=None
    for k,a in R:
      if a!=last: await load_family(p,profile(a,'Breast milk','Nursing',pro,name));last=a
      await p.evaluate("k=>{month=actualMonth();openPage(k)}",k);await p.wait_for_timeout(120)
      x=await p.evaluate(JS);res.append({'k':k,'a':a,**x})
    await b.close()
  json.dump(res,open(out,'w'))
if __name__=='__main__': asyncio.run(m(*sys.argv[1:]))
