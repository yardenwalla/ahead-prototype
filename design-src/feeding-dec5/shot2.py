import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        await pg.goto('http://localhost:8790/feeding.html#s1'); await pg.reload(); await pg.wait_for_timeout(500)
        await (await pg.query_selector('#s1 .hero')).screenshot(path='out/h1.png')
        for s in ['s2','s3','s3b']:
            await pg.goto(f'http://localhost:8790/feeding.html#{s}'); await pg.reload(); await pg.wait_for_timeout(500)
            await (await pg.query_selector(f'#{s} .hero')).screenshot(path=f'out/h-{s}.png')
        await b.close()
asyncio.run(main())
