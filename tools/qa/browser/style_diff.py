import asyncio, sys, json, re
sys.path.insert(0,'/home/claude/ahead-prototype/tools/qa/browser')
from common import profile, new_page, load_family
from playwright.async_api import async_playwright
src=open(sys.argv[2]).read()
blk=src[src.find('const PICK'):]; blk=blk[:blk.find('};')]
keys=sorted(set(re.findall(r'(\w+):',blk)))
FAM={'nb_nurse':(10,'Breast milk','Nursing'),'nb_pump':(10,'Breast milk','Pumping'),'nb_formula':(10,'Formula',None),'mf_nurse':(80,'Breast milk','Nursing'),'mf_formula':(80,'Formula',None)}
JS="""()=>{const r=document.querySelector('.fv3');if(!r)return null;const o=[];let i=0;
for(const el of r.querySelectorAll('*')){const s=getComputedStyle(el);o.push([el.tagName,s.display,s.position,s.paddingTop,s.paddingBottom,s.marginTop,s.marginBottom,s.fontSize,s.fontWeight,s.gridTemplateColumns,s.width==='auto'?'':'',s.top,s.transform,s.backgroundColor,s.color].join('|'))}return o}"""
async def main():
    out={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for fk,(d,feed,how) in FAM.items():
            pg=await new_page(b,[]); await pg.set_viewport_size({'width':390,'height':844})
            await load_family(pg, profile(d/30.44,feed,how,'he','Leo'))
            await pg.evaluate("openPage('topic:Feeding')"); await pg.wait_for_timeout(2000)
            out[fk+':HOME']=await pg.evaluate(JS)
            for k in keys:
                try:
                    await pg.evaluate(f"openPage('chg:Feeding:mock:v3:{k}')"); await pg.wait_for_timeout(250)
                    out[fk+':'+k]=await pg.evaluate(JS)
                except Exception as e: out[fk+':'+k]=str(e)[:80]
            await pg.close()
        await b.close()
    json.dump(out,open(sys.argv[1],'w'))
asyncio.run(main())
