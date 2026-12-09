// Capture updated README screenshots from the LIVE deployed site
// (https://sothisecho.vercel.app): the frontend-only gates (granule
// decoder, recovery future toggle, OSM infrastructure card) depend on the
// API-fed `nisarGranule` / `model` / `fromApi` fields, which the live
// same-origin /api serves. Local dev with VITE_API_BASE_URL was flaky here.
//
// Run: node scripts/capture-readme-shots.mjs
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const BASE = process.env.SCREENSHOT_BASE || 'https://sothisecho.vercel.app';
const OUT = 'docs/screenshots';

mkdirSync(OUT, { recursive: true });

async function openApp(page, siteId, section) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('sothis-echo-tour-seen', '1');
      localStorage.setItem('sothis-echo-language', 'en');
      localStorage.removeItem('sothis-guide:v1');
    } catch { /* storage unavailable */ }
  });
  await page.goto(`${BASE}/?case=${siteId}&section=${section}`, { waitUntil: 'domcontentloaded' });
  await page.locator('.casefile-dialog').waitFor({ state: 'visible', timeout: 45000 });
}

async function shot(page, name, target, scrollFirst = true) {
  const el = page.locator(target);
  if (scrollFirst) await el.scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(900);
  await el.screenshot({ path: `${OUT}/${name}`, animations: 'disabled' });
  console.log(`captured ${name}`);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.route('**/Demo.mp4', (route) => route.abort());

// 1) Granule decoder popover: Mexico overview, click the NISAR granule id.
try {
  await openApp(page, 'mexico', 'overview');
  const btn = page.getByTestId('granule-before');
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await page.getByTestId('granule-before-popover').waitFor({ state: 'visible', timeout: 10000 });
  await page.waitForTimeout(500);
  await shot(page, '14-granule-decoder.webp', '[data-testid="granule-before-popover"]', false);
} catch (e) {
  console.error('granule shot failed:', e.message.split('\n')[0]);
}

// 2) Recovery future toggle: Big Sur with the illustrative 6-month extension on.
try {
  await openApp(page, 'bigsur', 'recovery');
  const toggle = page.getByTestId('recovery-future-toggle');
  await toggle.scrollIntoViewIfNeeded();
  await toggle.check({ force: true }).catch(() => {});
  await page.waitForTimeout(1500);
  await shot(page, '15-recovery-future.webp', '.casefile-single-body');
} catch (e) {
  console.error('recovery-future shot failed:', e.message.split('\n')[0]);
}

// 3) Rapid response stats + OSM infrastructure (Mexico = measured counts).
try {
  await openApp(page, 'mexico', 'respond');
  await page.getByTestId('respond-infra').waitFor({ state: 'visible', timeout: 20000 });
  await page.waitForTimeout(900);
  await shot(page, '16-rapid-response-infra.webp', '.casefile-single-body');
} catch (e) {
  console.error('rapid-response shot failed:', e.message.split('\n')[0]);
}

// 4) GeoJSON export button in the live respond facet.
try {
  await page.getByTestId('respond-geojson').scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(600);
  await shot(page, '17-geojson-export.webp', '.casefile-single-body');
} catch (e) {
  console.error('geojson shot failed:', e.message.split('\n')[0]);
}

await browser.close();
console.log('done');
