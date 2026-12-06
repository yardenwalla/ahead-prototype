import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        await pg.goto('http://localhost:8790/nb_pretty.html'); await pg.wait_for_timeout(700)
        await (await pg.query_selector('#P')).screenshot(path='out/P.png')
        h=await pg.evaluate("()=>{const r=document.querySelector('.hero').getBoundingClientRect();const s=document.querySelector('h2.sec').getBoundingClientRect();return [r.top,r.height,s.top]}")
        print('hero top,height, next section top:',h)
        await pg.screenshot(path='out/P-fold.png')
        await b.close()
asyncio.run(main())
