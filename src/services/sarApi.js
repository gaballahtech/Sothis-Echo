import { studyAreas, SITE_DATA_VERSION } from '../data/sites.js';

/**
 * Backend-ready data adapter.
 *
 * With no `VITE_API_BASE_URL`, the app performs ZERO network requests and uses
 * the bundled illustrative dataset (source: "local"). With a base URL, the
 * adapter tries the API first and merges NUMERIC fields into the local
 * narrative. Prose stays in the bundle until the backend ships a CMS; that
 * keeps the UI readable even if an API response is partial.
 *
 * Expected envelope (plain object/array also accepted):
 *   { "data": <payload>, "success": true }
 */

const ENV = import.meta.env || {};
export let API_BASE = (ENV.VITE_API_BASE_URL || '').replace(/\/+$/, '');
// The first request after the function idles rebuilds every study area from the
// archive (~75 s measured), so the client has to outlast that build or the page
// gives up and shows the bundled figures next to live radar imagery.
const TIMEOUT_MS = Number(ENV.VITE_API_TIMEOUT || 150000);

export const isApiConfigured = () => Boolean(API_BASE);

/**
 * Pick the default site for a jewel panel: prefer the first site that actually
 * has real lens data computed, so the "wow" view opens on real numbers instead
 * of an honest-but-empty "unavailable" state. Falls back to the first site.
 */
export function pickDefaultSiteId(sites) {
  if (!Array.isArray(sites) || !sites.length) return undefined;
  const withLenses = sites.find((site) => site?.hasLenses === true);
  return (withLenses || sites[0]).id;
}

const SAME_ORIGIN_API = '/api';
let probe = null;

function isLocalHost() {
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '[::1]' ||
    host === '0.0.0.0' ||
    host.endsWith('.local')
  );
}

/**
 * Resolve the API base once, before the first data request.
 *
 * Vercel mounts this repo's router on the site's own origin, so a deployment
 * needs no build-time URL: probe `/api/health` and use `/api` when it answers.
 * That keeps production and preview builds working even when the environment
 * variable is missing. Local development is left untouched — with no
 * `VITE_API_BASE_URL` it still makes zero requests, by design.
 */
export function ensureApiBase() {
  if (API_BASE) return Promise.resolve(API_BASE);
  if (typeof window === 'undefined' || isLocalHost()) return Promise.resolve('');
  if (!probe) {
    const controller = new AbortController();
    // A freshly deployed serverless function cold-starts while it imports the
    // backend (nisar/sentinel + geo deps), which can exceed a few seconds. Give
    // the probe room so the first visitor after a deploy still resolves the API
    // and gets real imagery — and the imagery-dependent Swipe toggle — instead
    // of silently dropping to the bundled local dataset.
    const timer = setTimeout(() => controller.abort(), 20000);
    probe = fetch(`${SAME_ORIGIN_API}/health`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        const health = payload?.data ?? payload;
        if (health?.status === 'ok') API_BASE = SAME_ORIGIN_API;
        return API_BASE;
      })
      .catch(() => {
        // Don't cache a cold-start miss: let a later load()/refresh retry.
        probe = null;
        return API_BASE;
      })
      .finally(() => clearTimeout(timer));
  }
  return probe;
}

/**
 * URL of a server-rendered scene image. The path is absolute below /api, while
 * the configured base usually ends in /api itself — keep the origin only.
 */
export function sceneImageUrl(siteId, side, source, view) {
  const suffix = source ? `&source=${encodeURIComponent(source)}` : '';
  const extra = view ? `&view=${encodeURIComponent(view)}` : '';
  // Bust stale 24 h browser caches from earlier crops/composites.
  return `${API_BASE.replace(/\/api\/?$/, '')}/api/scene-image?site=${encodeURIComponent(siteId)}&side=${side}${suffix}${extra}&v=20261122a`;
}

export function getApiConfig() {
  return {
    configured: isApiConfigured(),
    base: API_BASE || null,
    timeoutMs: TIMEOUT_MS,
    version: SITE_DATA_VERSION,
  };
}

/**
 * Static, always-on image fallback (offline + online): the committed NISAR
 * RGB composite served from /public/nisar/<site>-rgb.webp (WebP, ~74% smaller
 * than the source PNG). Used when the API has not provided a state imageUrl yet.
 */
export function fallbackImageUrl(siteId, side = 'after') {
  return `/nisar/${siteId}-rgb.webp`;
}

async function request(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    return payload?.data ?? payload;
  } finally {
    clearTimeout(timer);
  }
}

async function requestJson(path, { method = 'GET', body, headers = {}, timeout = TIMEOUT_MS } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      method,
      headers: { Accept: 'application/json', ...headers },
      body,
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const error = new Error(payload?.error || `HTTP ${response.status}`);
      error.status = response.status;
      error.detail = payload?.detail;
      throw error;
    }
    return payload?.data ?? payload;
  } finally {
    clearTimeout(timer);
  }
}

const toNumber = (value) => (Number.isFinite(Number(value)) ? Number(value) : null);
const clamp01 = (value, fallback) => {
  const number = toNumber(value);
  return number == null ? fallback : Math.max(0, Math.min(1, number));
};

function mergeParams(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  return {
    water: clamp01(remote.water, local.water),
    emergent: clamp01(remote.emergent, local.emergent),
    burn: clamp01(remote.burn, local.burn),
    cloud: clamp01(remote.cloud, local.cloud),
  };
}

function mergeSceneState(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  const merged = {
    ...local,
    date: typeof remote.date === 'string' && remote.date.length >= 4 ? remote.date : local.date,
    params: mergeParams(local.params, remote.params),
  };
  for (const key of [
    'imageUrl',
    'opticalUrl',
    'opticalDate',
    'opticalCloudCover',
    'opticalPlatform',
    'opticalAttribution',
    'opticalCrop',
    'attribution',
    'acquiredAt',
    'product',
    'notSimulated',
    'nisarImageUrl',
    'nisarCrop',
    'nisarDate',
    'nisarAttribution',
    'nisarAcquiredAt',
    'nisarProduct',
    'nisarGranule',
  ]) {
    if (remote[key] != null) merged[key] = remote[key];
  }
  // Scene images are rendered by the API itself (/api/scene-image), which is
  // same-origin in production but a separate port under `npm run dev`.
  // The path already starts with /api, while the base usually ends with it too —
  // keep only the origin part so we never ask for /api/api/scene-image.
  if (typeof merged.imageUrl === 'string' && merged.imageUrl.startsWith('/') && API_BASE) {
    merged.imageUrl = `${API_BASE.replace(/\/api\/?$/, '')}${merged.imageUrl}`;
  }
  return merged;
}

function mergeMeasurements(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  const merged = { ...local };
  for (const key of ['vv', 'vh', 'crossPol']) {
    const before = toNumber(remote[key]?.before);
    const after = toNumber(remote[key]?.after);
    if (before != null && after != null) merged[key] = { before, after };
  }
  for (const key of ['dateBefore', 'dateAfter', 'source', 'unit', 'calibration', 'bands']) {
    if (typeof remote[key] === 'string') merged[key] = remote[key];
  }
  for (const key of ['calibrated', 'validPct']) {
    if (remote[key] != null) merged[key] = remote[key];
  }
  return merged;
}

function mergeSeries(local, remote) {
  if (!Array.isArray(remote)) return local;
  const cleaned = remote
    .filter((point) => point && typeof point.date === 'string' && toNumber(point.vv) != null && toNumber(point.vh) != null)
    .map((point) => ({
      ...point,
      vv: toNumber(point.vv),
      vh: toNumber(point.vh),
      change: clamp01(point.change, 0),
      ...(point.water != null ? { water: clamp01(point.water, 0) } : {}),
      ...(point.burn != null ? { burn: clamp01(point.burn, 0) } : {}),
    }));
  return cleaned.length >= 2 ? cleaned : local;
}

function mergePulse(local, remote) {
  if (!Array.isArray(remote) || remote.length !== 16) return local;
  const cleaned = remote.map((value) => clamp01(value, 0));
  return cleaned.some((value) => value > 0) ? cleaned : local;
}

function mergeRecovery(local, remote) {
  // `fromApi` tells the UI whether this curve was actually fitted to passes.
  // When the live record is too short, the bundled reference curve is kept —
  // and must be shown as illustrative instead of presented as a measurement.
  if (remote?.insufficient) {
    return {
      ...local,
      fromApi: false,
      insufficient: true,
      model: null,
      validation: null,
      eventStep: toNumber(remote.eventStep),
      scatter: toNumber(remote.scatter),
      eventChange: toNumber(remote.eventChange),
      noise: toNumber(remote.noise),
      gapDays: toNumber(remote.gapDays),
      noPeakPass: Boolean(remote.noPeakPass),
    };
  }
  if (!remote || !Array.isArray(remote.points)) return { ...local, fromApi: false };
  const seen = new Set();
  const points = remote.points
    .filter((point) => point && toNumber(point.month) != null && toNumber(point.pct) != null)
    .map((point) => ({
      month: Math.max(0, toNumber(point.month)),
      pct: Math.max(0, Math.min(100, toNumber(point.pct))),
      projected: Boolean(point.projected),
    }))
    .filter((point) => {
      if (seen.has(point.month)) return false;
      seen.add(point.month);
      return true;
    })
    .sort((a, b) => a.month - b.month);
  if (points.length < 2) return { ...local, fromApi: false };
  const threshold = toNumber(remote.thresholdDefault);
  return {
    ...local,
    thresholdDefault: threshold != null ? Math.max(50, Math.min(95, threshold)) : local.thresholdDefault,
    points,
    // Parametric fit + validation ride along when the live record carries
    // them, so the recovery panel can draw the fitted curve and (opt-in)
    // its illustrative extension. Sanitised: only a params array is kept.
    model:
      remote.model && Array.isArray(remote.model.params) && remote.model.params.every((v) => Number.isFinite(toNumber(v)))
        ? {
            name: typeof remote.model.name === 'string' ? remote.model.name : 'exponential',
            params: remote.model.params.map((v) => toNumber(v)),
            r2: toNumber(remote.model.r2),
            sigma: toNumber(remote.model.sigma),
            ci95Days: toNumber(remote.model.ci95Days),
            recoveryMonth: toNumber(remote.model.recoveryMonth),
            target: toNumber(remote.model.target),
          }
        : (local.model ?? null),
    validation: remote.validation && typeof remote.validation === 'object' ? remote.validation : (local.validation ?? null),
    eventChange: toNumber(remote.eventChange),
    noise: toNumber(remote.noise),
    gapDays: toNumber(remote.gapDays),
    fromApi: true,
  };
}

function mergeEcho(local, remote) {
  // The change-point result is precomputed from the calibrated series; prefer
  // the live record when present, otherwise keep the bundled reference.
  if (!remote || typeof remote !== 'object') return local;
  return { ...local, ...remote };
}

function mergeSite(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  const lat = toNumber(remote.coords?.lat);
  const lng = toNumber(remote.coords?.lng);
  return {
    ...local,
    coords: lat != null && lng != null ? { lat, lng } : local.coords,
    wkt: typeof remote.wkt === 'string' && remote.wkt.startsWith('POLYGON') ? remote.wkt : local.wkt,
    states: {
      before: mergeSceneState(local.states.before, remote.states?.before),
      after: mergeSceneState(local.states.after, remote.states?.after),
    },
    measurements: mergeMeasurements(local.measurements, remote.measurements),
    series: mergeSeries(local.series, remote.series),
    pulse: mergePulse(local.pulse, remote.pulse),
    stablePulse: mergePulse(local.stablePulse, remote.stablePulse),
    recovery: mergeRecovery(local.recovery, remote.recovery),
    echo: mergeEcho(local.echo, remote.echo),
    updatedAt: typeof remote.updatedAt === 'string' ? remote.updatedAt : null,
    source: typeof remote.source === 'string' ? remote.source : local.source,
    hasLenses: remote.hasLenses === true,
    provenance: remote.provenance && typeof remote.provenance === 'object' ? remote.provenance : local.provenance,
    degraded: Boolean(remote.degraded),
    degradedReason: typeof remote.degradedReason === 'string' ? remote.degradedReason : null,
  };
}

/**
 * Load the study areas.
 * @returns {Promise<{sites: typeof studyAreas, source: 'api'|'local', error: string|null}>}
 */
export async function loadStudyAreas() {
  if (!isApiConfigured()) {
    return { sites: studyAreas, source: 'local', error: null };
  }
  try {
    const payload = await request('/study-areas');
    const list = Array.isArray(payload) ? payload : payload?.sites;
    if (!Array.isArray(list) || !list.length) {
      throw new Error('Empty /study-areas payload');
    }
    const sites = studyAreas.map((local) => mergeSite(local, list.find((s) => s.id === local.id)));
    return { sites, source: 'api', error: null };
  } catch (error) {
    return {
      sites: studyAreas,
      source: 'local',
      error: error instanceof Error ? error.message : 'Unknown API error',
    };
  }
}

/** Optional live mission/receiver status for the hero panel. */
export async function loadMissionStatus() {
  if (!isApiConfigured()) return null;
  try {
    return await request('/nisar/status');
  } catch {
    return null;
  }
}

/** Load one study area by id. */
export async function loadSite(id) {
  if (!isApiConfigured()) return null;
  try {
    const payload = await request(`/study-areas/${encodeURIComponent(id)}`);
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** In-memory promise cache so reopening a case file / compare doesn't refetch. */
const _memo = new Map();
function memo(key, fn) {
  if (_memo.has(key)) return _memo.get(key);
  const promise = Promise.resolve()
    .then(fn)
    .catch(() => null);
  _memo.set(key, promise);
  return promise;
}

/** Backscatter time series for one site. */
export async function loadSeries(id, { start, end } = {}) {
  if (!isApiConfigured()) return null;
  try {
    const params = new URLSearchParams();
    if (start) params.set('start', start);
    if (end) params.set('end', end);
    const qs = params.toString();
    const payload = await request(`/sites/${encodeURIComponent(id)}/series${qs ? `?${qs}` : ''}`);
    return Array.isArray(payload) ? payload : payload?.series ?? null;
  } catch {
    return null;
  }
}

/** Pixel-level calibrated change stats (NISAR GCOV). */
export async function loadChangeStats(id, threshold = 3) {
  if (!studyAreas.some((item) => item.id === id)) return null;
  if (!isApiConfigured()) return null;
  return memo(`cs:${id}:${threshold}`, async () => {
    try {
      const payload = await request(
        `/nisar/change-stats?site=${encodeURIComponent(id)}&threshold=${encodeURIComponent(threshold)}`,
      );
      return payload && typeof payload === 'object' ? payload : null;
    } catch {
      return null;
    }
  });
}

/** "Three Lenses" block: amplitude + InSAR coherence + dual-pol mechanism. */
export async function loadLenses(id) {
  if (!studyAreas.some((item) => item.id === id)) return null;
  if (!isApiConfigured()) return null;
  return memo(`lenses:${id}`, async () => {
    try {
      const payload = await request(`/nisar/lenses?site=${encodeURIComponent(id)}`);
      return payload && typeof payload === 'object' ? payload : null;
    } catch {
      return null;
    }
  });
}

/** Grounded physical explanation (headline + numbers + citations). */
export async function loadExplanation(id, language = 'en') {
  if (!studyAreas.some((item) => item.id === id)) return null;
  if (!isApiConfigured()) return null;
  return memo(`explain:${id}:${language}`, async () => {
    try {
      const payload = await request(`/explain?site=${encodeURIComponent(id)}&lang=${encodeURIComponent(language)}`);
      return payload && typeof payload === 'object' ? payload : null;
    } catch {
      return null;
    }
  });
}

/** Ask the Radar — grounded Q&A over the site's real metrics. */
export async function askExplain(id, question, language = 'en') {
  if (!studyAreas.some((item) => item.id === id)) return null;
  if (!isApiConfigured()) return null;
  try {
    const payload = await requestJson(`/explain/ask?site=${encodeURIComponent(id)}&lang=${encodeURIComponent(language)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** Rapid-response situation report (extent + population + optional PNG). */
export async function loadRapidResponse(id, { report = false, lang = 'en' } = {}) {
  if (!studyAreas.some((item) => item.id === id)) return null;
  if (!isApiConfigured()) return null;
  return memo(`rapid:${id}:${lang}:${report ? 1 : 0}`, async () => {
    try {
      const qs = report ? '&report=1' : '';
      const payload = await request(`/rapid-response?site=${encodeURIComponent(id)}&lang=${encodeURIComponent(lang)}${qs}`);
      return payload && typeof payload === 'object' ? payload : null;
    } catch {
      return null;
    }
  });
}

/** Recovery curve + fit for one site. */
export async function loadRecovery(id, threshold = 80) {
  if (!isApiConfigured()) return null;
  try {
    const payload = await request(`/sites/${encodeURIComponent(id)}/recovery?threshold=${encodeURIComponent(threshold)}`);
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** 16-pass sonification series. */
export async function loadSonification(id) {
  if (!isApiConfigured()) return null;
  try {
    const payload = await request(`/sonification/${encodeURIComponent(id)}`);
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** Optional scene image metadata + attribution. */
export async function loadSceneMeta(id, state) {
  if (!isApiConfigured()) return null;
  try {
    const payload = await request(`/scenes/${encodeURIComponent(id)}/${encodeURIComponent(state)}`);
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** Provenance block. */
export async function loadAttribution(id) {
  if (!isApiConfigured()) return null;
  try {
    const payload = await request(`/attribution/${encodeURIComponent(id)}`);
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** Health check. */
export async function loadHealth() {
  if (!isApiConfigured()) return null;
  try {
    const payload = await request('/health');
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** Search the live SAR backend for scenes over a WKT polygon. */
export async function searchScenes({ wkt, startDate, endDate, platform = 'SENTINEL-1' } = {}) {
  if (!isApiConfigured() || !wkt) return null;
  try {
    return await requestJson('/search/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ wkt, start_date: startDate, end_date: endDate, platform }),
    });
  } catch {
    return null;
  }
}

/** List saved scenes from the live backend. */
export async function loadScenes() {
  if (!isApiConfigured()) return null;
  try {
    const payload = await requestJson('/scenes/');
    return Array.isArray(payload) ? payload : null;
  } catch {
    return null;
  }
}

/** Load one saved scene. */
export async function loadScene(id) {
  if (!isApiConfigured()) return null;
  try {
    return await requestJson(`/scenes/${encodeURIComponent(id)}/`);
  } catch {
    return null;
  }
}

/** Upload VV/VH GeoTIFFs and build a compressed preview. */
export async function buildGeotiff(id, { vvFile, vhFile, maxBytes } = {}) {
  if (!isApiConfigured() || !vvFile) return null;
  const form = new FormData();
  form.append('vv_file', vvFile);
  if (vhFile) form.append('vh_file', vhFile);
  if (maxBytes) form.append('max_bytes', String(maxBytes));
  try {
    return await requestJson(`/scenes/${encodeURIComponent(id)}/geotiff/`, {
      method: 'POST',
      body: form,
      timeout: Math.max(TIMEOUT_MS, 120000),
    });
  } catch {
    return null;
  }
}

/** Send the built preview to GeoAI and return the saved scene + report. */
export async function analyzeScene(id, { prompt, requestedModel = 'auto', point, box } = {}) {
  if (!isApiConfigured() || !prompt) return null;
  try {
    return await requestJson(`/scenes/${encodeURIComponent(id)}/analyze/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        requested_model: requestedModel,
        ...(point ? { point } : {}),
        ...(box ? { box } : {}),
      }),
      timeout: Math.max(TIMEOUT_MS, 180000),
    });
  } catch {
    return null;
  }
}

/**
 * CSV export of a site's numeric series + recovery table. Every row carries the
 * sensor, polarisations, unit and calibration context, and the bundled recovery
 * curve is withheld unless it was actually fitted to API passes.
 */
export function buildSiteCsv(site) {
  const localizedName = site.name?.en ?? site.id;
  const provenance = site.provenance || {};
  const numbers = provenance.numbers || {};
  const cards = provenance.cards || {};
  const source = site.source || numbers.source || '';
  const sensor = numbers.sensor || 'NISAR';
  const polarizations = (numbers.polarizations || (sensor === 'NISAR' ? ['HH', 'HV'] : ['VV', 'VH'])).join('/');
  const unit = numbers.unit || 'relative_amplitude_db';
  const calibration = numbers.calibration || 'uncalibrated relative amplitude';
  const granuleBefore = cards.granules?.before || site.states?.before?.nisarGranule || '';
  const granuleAfter = cards.granules?.after || site.states?.after?.nisarGranule || '';
  const recoveryFitted = site.recovery?.fromApi === true;
  const echo = site.echo || null;

  const rows = [
    [
      'site', 'date_or_month', 'vv_db', 'vh_db', 'water_proxy', 'burn_proxy',
      'change_index', 'recovery_pct', 'projected', 'sensor', 'polarizations',
      'unit', 'calibration', 'source', 'granule_before', 'granule_after', 'illustrative',
      'echo_index', 'echo_onset', 'echo_confidence', 'echo_insufficient',
    ],
  ];
  const context = [sensor, polarizations, unit, calibration, source, granuleBefore, granuleAfter];
  const echoContext = [
    echo?.echoIndex ?? '',
    echo?.onsetDate ?? '',
    echo?.confidence ?? '',
    echo?.insufficient ? 'yes' : 'no',
  ];
  for (const point of site.series || []) {
    rows.push([
      localizedName,
      point.date,
      point.vv ?? '',
      point.vh ?? '',
      point.water ?? '',
      point.burn ?? '',
      point.change ?? '',
      '',
      '',
      ...context,
      site.degraded || !site.provenance ? 'yes' : 'no',
      ...echoContext,
    ]);
  }
  if (recoveryFitted) {
    for (const point of site.recovery?.points || []) {
      rows.push([
        localizedName,
        `month_${point.month}`,
        '', '', '', '', '', point.pct,
        point.projected ? 'yes' : 'no',
        ...context,
        'no',
        ...echoContext,
      ]);
    }
  }
  return rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
}
