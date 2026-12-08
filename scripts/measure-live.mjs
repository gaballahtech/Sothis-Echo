/**
 * One-off live performance probe: LCP, CLS, long tasks and transferred bytes on
 * the deployed site. Run: node scripts/measure-live.mjs https://sothisecho.vercel.app
 */
import { chromium } from 'playwright';

const url = process.argv[2] || 'https://sothisecho.vercel.app';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 } });
const page = await ctx.newPage();

await page.addInitScript(() => {
  window.__lt = [];
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration));
  }).observe({ type: 'longtask', buffered: true });
  window.__cls = 0;
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
  }).observe({ type: 'layout-shift', buffered: true });
  window.__lcp = null;
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      window.__lcp = {
        t: Math.round(e.startTime),
        size: Math.round(e.size),
        tag: e.element ? e.element.tagName : null,
        src: e.url ? e.url.split('/').pop() : null,
        text: e.element ? (e.element.textContent || '').trim().slice(0, 60) : null,
      };
    }
  }).observe({ type: 'largest-contentful-paint', buffered: true });
});

const t0 = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
const loadMs = Date.now() - t0;

await page.waitForTimeout(4000);

const m = await page.evaluate(() => {
  const nav = performance.getEntriesByType('navigation')[0] || {};
  const paints = Object.fromEntries(
    performance.getEntriesByType('paint').map((p) => [p.name, Math.round(p.startTime)])
  );
  const resources = performance.getEntriesByType('resource');
  return {
    ttfb: Math.round(nav.responseStart || 0),
    domContentLoaded: Math.round(nav.domContentLoadedEventEnd || 0),
    load: Math.round(nav.loadEventEnd || 0),
    paint: paints,
    lcp: window.__lcp,
    domNodes: document.querySelectorAll('*').length,
    cls: Number((window.__cls || 0).toFixed(3)),
    longTasks: window.__lt || [],
    transferredKB: Math.round(resources.reduce((s, r) => s + (r.transferSize || 0), 0) / 1024),
    biggest: resources
      .slice()
      .sort((a, b) => (b.transferSize || 0) - (a.transferSize || 0))
      .slice(0, 8)
      .map((r) => `${Math.round((r.transferSize || 0) / 1024)}KB ${r.name.split('/').pop().slice(0, 60)}`),
    h1: (document.querySelector('h1') || {}).textContent?.trim().slice(0, 80) || null,
  };
});

console.log(`\nURL: ${url}`);
console.log(`wall time to load event : ${loadMs} ms`);
console.log(`TTFB                    : ${m.ttfb} ms`);
console.log(`First paint / FCP       : ${m.paint['first-paint'] ?? '?'} / ${m.paint['first-contentful-paint'] ?? '?'} ms`);
console.log(
  `LCP                     : ${m.lcp ? `${m.lcp.t} ms  (${m.lcp.tag} ${m.lcp.src || ''} ${m.lcp.text || ''}, size ${m.lcp.size})` : 'not observed'}`
);
console.log(`DOM nodes               : ${m.domNodes}`);
console.log(`CLS                     : ${m.cls}`);
console.log(`DOMContentLoaded / load : ${m.domContentLoaded} / ${m.load} ms`);
console.log(`Long tasks              : ${m.longTasks.length ? m.longTasks.join(', ') + ' ms' : 'none'}`);
console.log(`Transferred (resources) : ~${m.transferredKB} KB`);
console.log(`H1                      : ${m.h1 || 'NOT RENDERED'}`);
console.log(`Biggest resources:\n  ${m.biggest.join('\n  ')}`);

await browser.close();
