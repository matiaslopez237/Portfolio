import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const OUT = 'assets/proyectos';
mkdirSync(OUT, { recursive: true });

const sites = [
  { slug: 'bacssa', url: 'https://matiaslopez237.github.io/Bacssa/' },
  { slug: 'zenti', url: 'https://app-zenti-front.onrender.com' },
  { slug: 'quiropraxia', url: 'https://quiropraxiacipolletti.com' },
  { slug: 'tienda', url: 'https://ecommerce-5bt9.onrender.com' },
  { slug: 'cafe', url: 'https://coffea-front.onrender.com' },
];

const views = [
  { name: 'desktop', viewport: { width: 1440, height: 900 }, scale: 1, mobile: false },
  { name: 'mobile', viewport: { width: 390, height: 844 }, scale: 2, mobile: true },
];

const browser = await chromium.launch();
for (const s of sites) {
  for (const v of views) {
    const ctx = await browser.newContext({
      viewport: v.viewport, deviceScaleFactor: v.scale, isMobile: v.mobile, hasTouch: v.mobile,
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    try {
      await page.goto(s.url, { waitUntil: 'networkidle', timeout: 120000 });
      await page.waitForTimeout(2500);
      await page.screenshot({ path: `${OUT}/${s.slug}-${v.name}.jpg`, type: 'jpeg', quality: 82 });
      console.log('ok', s.slug, v.name, await page.title());
    } catch (e) {
      console.log('FAIL', s.slug, v.name, e.message.split('\n')[0]);
    }
    await ctx.close();
  }
}
await browser.close();
