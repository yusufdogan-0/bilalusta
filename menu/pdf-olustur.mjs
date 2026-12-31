// Menüden bilal-usta-menu.pdf dosyasını üretir.  Kullanım: npm i playwright && npx playwright install chromium && node pdf-olustur.mjs
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const yol = (ad) => fileURLToPath(new URL(ad, import.meta.url));
const tarayici = await chromium.launch();
const sayfa = await tarayici.newPage();
await sayfa.goto(new URL('index.html?duz', import.meta.url).href);
await sayfa.waitForSelector('html[data-hazir]', { state: 'attached' });
await sayfa.pdf({ path: yol('bilal-usta-menu.pdf'), preferCSSPageSize: true, printBackground: true });
await tarayici.close();
console.log('bilal-usta-menu.pdf hazır');
