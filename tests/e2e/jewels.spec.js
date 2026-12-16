import { expect, test } from '@playwright/test';
import { echoAlerts } from '../../src/data/echoAlerts.js';

// The Echo Alert UI depends on the measured data, and the daily NISAR refresh
// can honestly move a site from "confident" to "insufficient". Pick the sites
// from the bundled data instead of hard-coding one, so the tests check the
// real contract and not a snapshot of it.
const echoSites = Object.values(echoAlerts);
const confidentEcho = echoSites.find((echo) => echo.insufficient !== true && echo.confidence != null);
const weakEcho = echoSites.find((echo) => echo.insufficient === true);
const consensusEcho = echoSites.find((echo) => echo.insufficient !== true && echo.methodsTotal);
const baselineEcho = echoSites.find(
  (echo) =>
    echo.insufficient !== true &&
    echo.methodErrorDays != null &&
    echo.baselineMidpointErrorDays != null,
);

async function openApp(page, { language = 'en' } = {}) {
  await page.addInitScript(
    ({ savedLanguage }) => {
      try {
        localStorage.setItem('sothis-echo-tour-seen', '1');
        localStorage.setItem('sothis-echo-language', savedLanguage);
      } catch {
        /* storage unavailable */
      }
    },
    { savedLanguage: language },
  );
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
}

async function openCaseFile(page, siteId = 'bigsur') {
  await page.locator('#atlas').scrollIntoViewIfNeeded();
  await page.getByTestId(`atlas-item-${siteId}`).click();
  await expect(page.locator('.casefile-dialog')).toBeVisible();
}

async function caseSection(page, name) {
  await page.locator('.casefile-sidebar').getByRole('button', { name }).click();
}

test('Global Atlas renders the world map, pins and curated list without errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);

  const atlas = page.locator('#atlas');
  await atlas.scrollIntoViewIfNeeded();
  await expect(page.locator('#atlas-title')).toBeVisible();

  const map = page.locator('.atlas-map .leaflet-container');
  await expect(map).toBeVisible();
  const pins = page.locator('.atlas-map path.leaflet-interactive');
  await expect(pins.first()).toBeVisible({ timeout: 10_000 });
  expect(await pins.count()).toBeGreaterThanOrEqual(6);

  const list = page.getByTestId('atlas-list');
  await expect(list).toBeVisible();
  await expect(page.getByTestId('atlas-item-bigsur')).toBeVisible();
  await expect(page.getByTestId('atlas-item-sundarbans')).toBeVisible();
  await expect(page.getByTestId('atlas-item-greece')).toBeVisible();

  expect(errors).toEqual([]);
});

test('Clicking a measured atlas card opens that site case file', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page, 'greece');

  // The case file identity shows the chosen site.
  await expect(page.locator('.casefile-title')).toContainText('Attica');
  // Its overview facet renders the site headline.
  await expect(page.locator('.casefile-single-body')).toContainText(/quiet burn|canopy/i);

  expect(errors).toEqual([]);
});

test('Lenses render an honest offline notice inside the case file', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page);
  await caseSection(page, /Three lenses|العدسات الثلاث/);

  const body = page.locator('.casefile-single-body');
  await expect(body).toContainText(/live NISAR backend|backend/i);

  expect(errors).toEqual([]);
});

test('Explain renders its offline notice inside the case file', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page);
  await caseSection(page, /^Explain$|التفسير/);

  await expect(page.locator('.casefile-single-body')).toContainText(/backend/i);

  expect(errors).toEqual([]);
});

test('Rapid response renders its offline notice inside the case file', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page);
  await caseSection(page, /Rapid response|الاستجابة السريعة/);

  await expect(page.locator('.casefile-single-body')).toContainText(/backend/i);

  expect(errors).toEqual([]);
});

test('GeoJSON export downloads offline with honest nulls, and physics card renders', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page); // bigsur: kind=forest, infra=none, cached ΔHH=-0.3
  await caseSection(page, /Rapid response|الاستجابة السريعة/);

  const geoBtn = page.getByTestId('respond-geojson');
  await expect(geoBtn).toBeVisible();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    geoBtn.click(),
  ]);
  expect(download.suggestedFilename()).toBe('bigsur-nisar-change.geojson');
  const path = await download.path();
  const fs = await import('node:fs');
  const geo = JSON.parse(fs.readFileSync(path, 'utf8'));
  expect(geo.type).toBe('FeatureCollection');
  const props = geo.features[0].properties;
  expect(geo.features[0].geometry.type).toBe('Polygon');
  expect(props.delta_hh_db).toBe(-0.3);
  expect(props.changed_area_km2).toBeNull();
  expect(props._note).toContain('null');
  expect(props.infra_status).toBe('none');

  await caseSection(page, /Validation|التحقق/);
  await expect(page.getByTestId('validation-physics')).toBeVisible();
  await expect(page.getByTestId('validation-physics')).toContainText(/Forest|غابة|C-band|نطاق C/i);

  expect(errors).toEqual([]);
});

test('Atlas renders in Arabic without errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page, { language: 'ar' });

  const atlas = page.locator('#atlas');
  await atlas.scrollIntoViewIfNeeded();
  await expect(page.locator('#atlas-title')).toBeVisible();
  await expect(page.locator('.atlas-map .leaflet-container')).toBeVisible();

  // Arabic case file opens and its sidebar is on the inline-end (right).
  await openCaseFile(page, 'bigsur');
  const shellDir = await page.locator('.casefile-shell').getAttribute('dir');
  expect(shellDir).toBe('rtl');

  expect(errors).toEqual([]);
});

test('Compare pins a second site with synced sections and layout toggle', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page, 'bigsur');

  // Switch to a facet, then enable compare.
  await caseSection(page, /Three lenses|العدسات الثلاث/);
  await page.getByTestId('casefile-compare-toggle').click();
  await expect(page.locator('.compare-pane')).toHaveCount(2);
  await expect(page.locator('.compare-panes--side')).toHaveCount(1);

  // Stacked layout toggle.
  await page.getByRole('button', { name: /Stacked|فوق\/تحت/ }).first().click();
  await expect(page.locator('.compare-panes--stacked')).toHaveCount(1);

  // Both panes show the same (synced) section.
  await expect(page.locator('.compare-pane').first()).toContainText(/lens|عدسة/i);

  expect(errors).toEqual([]);
});

test('Selecting a story-only place shows a full radar story card', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);

  await page.locator('#atlas').scrollIntoViewIfNeeded();
  await page.getByTestId('atlas-item-peru-earthquake').click();

  const preview = page.getByTestId('atlas-preview');
  await expect(preview).toContainText('Peru earthquake');
  await expect(preview).toContainText('Why radar sees it');
  await expect(preview).toContainText('What NISAR measures');
  await expect(preview).toContainText(/field-guide entry/i);

  expect(errors).toEqual([]);
});

test('Echo Alert times a confident site when the measured data supports a date', async ({ page }) => {
  test.skip(!confidentEcho, 'no confident Echo site in the current measured data');
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);

  await openCaseFile(page, confidentEcho.site);
  await caseSection(page, /Echo Alert|إنذار الصدى/);
  await expect(page.getByTestId('echo-index')).toBeVisible();
  await expect(page.getByTestId('echo-index')).not.toContainText(/Insufficient|غير كافٍ/);
  await expect(page.getByTestId('echo-source')).toBeVisible();

  expect(errors).toEqual([]);
});

test('Echo Alert marks a weak record insufficient instead of guessing a date', async ({ page }) => {
  test.skip(!weakEcho, 'no insufficient Echo site in the current measured data');
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);

  await openCaseFile(page, weakEcho.site);
  await caseSection(page, /Echo Alert|إنذار الصدى/);
  await expect(page.getByTestId('echo-insufficient')).toBeVisible();
  await expect(page.getByTestId('echo-index')).toContainText(/Insufficient|غير كافٍ/);

  expect(errors).toEqual([]);
});

test('Atlas shows the cross-site change-timing detectability matrix', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);

  await page.locator('#atlas').scrollIntoViewIfNeeded();
  const matrix = page.getByTestId('echo-matrix');
  await expect(matrix).toBeVisible();
  await expect(page.getByTestId('echo-row-bigsur')).toBeVisible();
  await expect(page.getByTestId('echo-row-cantzama')).toBeVisible();

  expect(errors).toEqual([]);
});

test('Mobile case file shows content and a slide-in menu drawer', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  await openCaseFile(page, 'bigsur');

  const shell = page.locator('.casefile-shell');
  const menu = page.getByRole('button', { name: /Menu|القائمة/ });

  // Main content is visible by default; the sidebar drawer is closed.
  await expect(page.locator('.casefile-single-body')).toBeVisible();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(shell).not.toHaveClass(/is-sidebar-open/);

  // Menu opens the drawer.
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(shell).toHaveClass(/is-sidebar-open/);

  // The sidebar close button hides it again.
  await page.locator('.casefile-sidebar-close').click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(shell).not.toHaveClass(/is-sidebar-open/);

  expect(errors).toEqual([]);
});

test('Atlas card details toggle expands/collapses without opening the case file', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);

  await page.locator('#atlas').scrollIntoViewIfNeeded();
  const card = page.getByTestId('atlas-item-bigsur');
  const toggle = page.getByTestId('atlas-details-bigsur');
  const details = card.locator('.atlas-card-details');

  // Collapsed by default.
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(details).not.toHaveClass(/is-open/);

  // Expand — details open, but no case file opens.
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(details).toHaveClass(/is-open/);
  await expect(page.locator('.casefile-dialog')).toBeHidden();

  // Collapse again.
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(details).not.toHaveClass(/is-open/);

  // Clicking the card itself (not the toggle) opens the case file.
  await card.click();
  await expect(page.locator('.casefile-dialog')).toBeVisible();

  expect(errors).toEqual([]);
});

test('Atlas collapsed cards show the right actions', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await page.locator('#atlas').scrollIntoViewIfNeeded();

  // Measured card: both "Open file" and "Details".
  const measured = page.getByTestId('atlas-item-bigsur');
  await expect(measured.locator('.atlas-open')).toBeVisible();
  await expect(page.getByTestId('atlas-details-bigsur')).toBeVisible();

  // Story-only card: only "Details" (no Open file).
  const story = page.getByTestId('atlas-item-peru-earthquake');
  await expect(story.locator('.atlas-open')).toHaveCount(0);
  await expect(page.getByTestId('atlas-details-peru-earthquake')).toBeVisible();

  expect(errors).toEqual([]);
});

test('Mobile coachmark "Got it" is tappable', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    try {
      localStorage.removeItem('sothis-guide:v1');
      localStorage.setItem('sothis-echo-tour-seen', '1');
    } catch {
      /* storage unavailable */
    }
  });
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();

  // Open the guide via the "?" beacon (programmatic click avoids the
  // launcher's own hit-testing), then "Got it" must be tappable — not covered
  // by the AI launcher.
  await page.evaluate(() => {
    document.querySelector('[data-testid="tour-beacon"]')?.click();
  });
  const gotIt = page.locator('.coachmark').getByRole('button', { name: /Got it|فهمت/ });
  await expect(gotIt).toBeVisible({ timeout: 6000 });
  await gotIt.click();
  await expect(page.locator('.coachmark')).toHaveCount(0);

  expect(errors).toEqual([]);
});

test('Impact & access facet renders in the case file', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page, 'bigsur');
  await caseSection(page, /Impact & access|الأثر والوصول/);
  // Scoped to the case file: the judge-facing Submission section also uses
  // .impact-grid on the page behind the overlay.
  await expect(page.locator('.casefile-facet .impact-grid')).toBeVisible();
  await expect(
    page.getByText(/What it would take to make it real|ما الذي يتطلبه ليصبح حقيقيًا/),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test('Echo Alert shows the multi-method consensus', async ({ page }) => {
  test.skip(!consensusEcho, 'no confident Echo site with a method consensus in the current data');
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page, consensusEcho.site);
  await caseSection(page, /Echo Alert|إنذار الصدى/);
  await expect(page.locator('.casefile-single-body')).toContainText(/Consensus:|توافق:/);
  expect(errors).toEqual([]);
});

test('Echo Alert shows a confidence badge and baseline comparison', async ({ page }) => {
  test.skip(!baselineEcho, 'no confident Echo site with a baseline comparison in the current data');
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page, baselineEcho.site);
  await caseSection(page, /Echo Alert|إنذار الصدى/);
  await expect(page.getByTestId('echo-confidence')).toBeVisible();
  await expect(page.getByTestId('echo-baseline')).toBeVisible();
  await expect(page.locator('.casefile-single-body')).toContainText(
    /Baseline: midpoint pass|خط أساس: الممر الأوسط/,
  );
  expect(errors).toEqual([]);
});

test('Sources & methods facet renders with references', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page, 'bigsur');
  await caseSection(page, /Sources & methods|المصادر والمنهج/);
  await expect(page.locator('.sources-list')).toBeVisible();
  expect(errors).toEqual([]);
});

test('Mobile has no horizontal overflow at 390px', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test('Palette toggle switches to CVD-safe colors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  const pal = page.getByTestId('palette-toggle');
  await expect(pal).toBeVisible();
  await pal.click();
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'cvd');
  expect(errors).toEqual([]);
});

test('SARI discloses AI use', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await page.locator('.ai-chat-toggle').click();
  await expect(page.locator('.ai-chat-disclosure')).toBeVisible();
  expect(errors).toEqual([]);
});

test('Impact facet shows what-breaks-first and company panels', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  await openCaseFile(page, 'bigsur');
  await caseSection(page, /Impact & access|الأثر والوصول/);
  await expect(page.getByText(/What breaks first|إيه اللي بيكسر الأول/)).toBeVisible();
  await expect(page.getByText(/Could this be a company\?|ممكن تكون شركة؟/)).toBeVisible();
  expect(errors).toEqual([]);
});

test('Submission section maps the five criteria', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openApp(page);
  // Submission is a first-class page section now ("For judges"), not a tab
  // buried inside one site's case file.
  const section = page.locator('#submission');
  await section.scrollIntoViewIfNeeded();
  await expect(section.locator('.submission-table')).toBeVisible();
  await expect(page.getByText(/Category fit|ملاءمة الفئة/)).toBeVisible();
  expect(errors).toEqual([]);
});