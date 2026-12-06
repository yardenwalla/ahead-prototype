import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        await pg.goto('http://localhost:8790/concepts.html'); await pg.wait_for_timeout(900)
        for s in 'ABC':
            await pg.evaluate(f"()=>{{document.querySelectorAll('.scr').forEach(e=>e.classList.remove('on'));document.getElementById('{s}').classList.add('on')}}")
            await pg.wait_for_timeout(200)
            await (await pg.query_selector('#'+s)).screenshot(path=f'out/C{s}.png')
        await b.close()
asyncio.run(main())
