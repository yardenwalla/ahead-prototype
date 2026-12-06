import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        for n in ['nb_v3','nb_v3_week1']:
            await pg.goto(f'http://localhost:8790/{n}.html'); await pg.wait_for_timeout(700)
            await (await pg.query_selector('#P')).screenshot(path=f'out/{n}.png')
            if n=='nb_v3':
                print(await pg.evaluate("()=>{const r=document.querySelector('.hero').getBoundingClientRect();return [r.height]}"))
                await (await pg.query_selector('.hero')).screenshot(path='out/v3hero.png')
            else:
                await (await pg.query_selector('.hero')).screenshot(path='out/v3hero_w1.png')
        await b.close()
asyncio.run(main())
