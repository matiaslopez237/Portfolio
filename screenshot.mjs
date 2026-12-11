import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();

// ── Flyer 1080×1920 ──────────────────────────────────────
{
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1920 });
  const url = 'file:///' + path.join(__dirname, 'flyer.html').replace(/\\/g, '/');
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => {
    const wrap = document.querySelector('.flyer-wrap');
    const container = wrap.parentElement;
    wrap.style.transform = 'none';
    container.style.width = '1080px';
    container.style.height = '1920px';
    container.style.overflow = 'visible';
    document.body.style.padding = '0';
    document.body.style.margin = '0';
    document.body.style.minHeight = 'unset';
  });
  await page.locator('.flyer').first().screenshot({ path: path.join(__dirname, 'flyer.png'), type: 'png' });
  console.log('Guardado: flyer.png (1080×1920)');
  await page.close();
}

// ── Catálogo — 3 cards 800×800 ───────────────────────────
{
  const page = await browser.newPage();
  await page.setViewportSize({ width: 900, height: 900 });
  const url = 'file:///' + path.join(__dirname, 'catalogo.html').replace(/\\/g, '/');
  await page.goto(url, { waitUntil: 'networkidle' });

  const cards = await page.locator('.card').all();
  const nombres = ['catalogo-landing.png', 'catalogo-tienda-wp.png', 'catalogo-tienda-pagos.png'];

  for (let i = 0; i < cards.length; i++) {
    await cards[i].screenshot({ path: path.join(__dirname, nombres[i]), type: 'png' });
    console.log(`Guardado: ${nombres[i]} (800×800)`);
  }
  await page.close();
}

await browser.close();
