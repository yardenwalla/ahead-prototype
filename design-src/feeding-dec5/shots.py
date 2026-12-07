import asyncio, json
from playwright.async_api import async_playwright
F=["base5","feedwalk","feedwalk_bottle2","enough2","cluster","wake","exday","hub2","spitup","tq0","tq1","tq2","tq8","tq3","tq4","tq5","tq6","tq7",
"stage_n0","milk_nurse","stage_n2","stage_n3","milk_pump","milk_formula","stage_f1","stage_f2","vitd",
"bhub4_pump","bhub4_formula","pump5n_s0","pump5n_s1","pump5n_s2","pump5e_s0","size","ep","store","ready2","clean",
"formula_s0","formula_s1","formula_s2","formula_s3","formula_s4"]
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1900,'height':900},device_scale_factor=2)
        ok=[]
        for f in F:
            try:
                await pg.goto(f'file:///home/claude/mock/{f}.html'); await pg.wait_for_timeout(500)
                el=await pg.query_selector('section.wph') or await pg.query_selector('section')
                await el.screenshot(path=f'preview/{f}.png'); ok.append(f)
            except Exception as e: print(f,e)
        print(len(ok))
        await b.close()
asyncio.run(m())
