import { echoAlerts } from '../data/echoAlerts.js';
import { lensesNumeric } from '../data/lensesNumeric.js';
import { alpsInfra } from '../../server/cache/nisar/alps-infra.mjs';
import { bigsurInfra } from '../../server/cache/nisar/bigsur-infra.mjs';
import { brazilInfra } from '../../server/cache/nisar/brazil-infra.mjs';
import { cantzamaInfra } from '../../server/cache/nisar/cantzama-infra.mjs';
import { greeceInfra } from '../../server/cache/nisar/greece-infra.mjs';
import { kilaueaInfra } from '../../server/cache/nisar/kilauea-infra.mjs';
import { limpopoInfra } from '../../server/cache/nisar/limpopo-infra.mjs';
import { mexicoInfra } from '../../server/cache/nisar/mexico-infra.mjs';
import { sundarbansInfra } from '../../server/cache/nisar/sundarbans-infra.mjs';

/**
 * Frontend-only GeoJSON export for one study site.
 *
 * Geometry comes from the site's bundled WKT window. Properties are assembled
 * strictly from data already shipped to the browser:
 *  - NISAR granule pair + window-mean amplitude/coherence/mechanism from the
 *    cached Three-Lenses snapshots (numeric excerpt, see lensesNumeric.js);
 *    when the live API has merged richer states/measurements, those win.
 *  - OSM infrastructure counts imported directly from the committed
 *    server/cache/nisar/*-infra.mjs snapshots (offline-capable).
 *  - Echo change-point summary from the bundled echoAlerts.
 * Anything not available offline is emitted as JSON null (never 0, never a
 * string placeholder) and explained in properties._note. In particular the
 * per-pixel change statistics (extent km², changed %) are API-only products,
 * so offline they stay null — the window-mean ΔHH/ΔHV above are real cached
 * means over the window, and are labelled as such.
 */

const INFRA_BY_SITE = {
  alps: alpsInfra,
  bigsur: bigsurInfra,
  brazil: brazilInfra,
  cantzama: cantzamaInfra,
  greece: greeceInfra,
  kilauea: kilaueaInfra,
  limpopo: limpopoInfra,
  mexico: mexicoInfra,
  sundarbans: sundarbansInfra,
};

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const str = (v) => (typeof v === 'string' && v.length ? v : null);

/** Parse 'POLYGON ((lng lat, ...))' (single ring) into a GeoJSON Polygon, or null. */
export function wktToPolygon(wkt) {
  if (typeof wkt !== 'string') return null;
  const m = wkt.match(/POLYGON\s*\(\(([^)]*)\)\)/i);
  if (!m) return null;
  const ring = m[1]
    .split(',')
    .map((pair) => pair.trim().split(/\s+/).map(Number))
    .filter((p) => p.length === 2 && p.every(Number.isFinite));
  if (ring.length < 4) return null;
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) ring.push([...first]);
  return { type: 'Polygon', coordinates: [ring] };
}

function decodeTimes(granule) {
  // Granule IDs embed acquisition start/end as YYYYMMDDTHHMMSS; decode for
  // convenience but keep the raw ID as the authoritative field.
  const m = typeof granule === 'string' && granule.match(/_(\d{8}T\d{6})_(\d{8}T\d{6})_/);
  if (!m) return { start: null, end: null };
  const iso = (s) => `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}T${s.slice(9, 11)}:${s.slice(11, 13)}:${s.slice(13, 15)}Z`;
  return { start: iso(m[1]), end: iso(m[2]) };
}

/**
 * Build one GeoJSON Feature for a site object (bundled shape, optionally
 * API-merged). `live` may carry API-only products (changeStats / lenses /
 * infrastructure / rapid response) when present; absent fields stay null.
 */
export function buildSiteGeoJSON(site, live = {}) {
  const notes = [];
  if (!site) return null;

  const numeric = lensesNumeric[site.id] || null;
  const amp = live.lenses?.amplitude || numeric?.amplitude || null;
  const coh = live.lenses?.coherence || numeric?.coherence || null;
  const mech = live.lenses?.mechanism || numeric?.mechanism || null;
  const pair = live.lenses?.pair || numeric?.pair || null;

  const meas = site.measurements || {};
  // Site measurements use legacy vv/vh keys that hold L-band HH/HV (see
  // sites.js note). Prefer the cached lenses amplitude (window means from the
  // granule pair); fall back to measurements, then null.
  const hhBefore = num(amp?.hhBeforeDb) ?? num(meas.vv?.before);
  const hhAfter = num(amp?.hhAfterDb) ?? num(meas.vv?.after);
  const hvBefore = num(amp?.hvBeforeDb) ?? num(meas.vh?.before);
  const hvAfter = num(amp?.hvAfterDb) ?? num(meas.vh?.after);
  const dHH = num(amp?.dHH) ?? (hhBefore != null && hhAfter != null ? +(hhAfter - hhBefore).toFixed(2) : null);
  const dHV = num(amp?.dHV) ?? (hvBefore != null && hvAfter != null ? +(hvAfter - hvBefore).toFixed(2) : null);
  if (dHH == null && dHV == null) notes.push('ΔHH/ΔHV unavailable: no cached NISAR lenses amplitude for this site.');

  const granuleBefore = str(site.states?.before?.nisarGranule) || str(pair?.before) || str(live.changeStats?.before?.granule);
  const granuleAfter = str(site.states?.after?.nisarGranule) || str(pair?.after) || str(live.changeStats?.after?.granule);
  const tBefore = decodeTimes(granuleBefore);
  const tAfter = decodeTimes(granuleAfter);
  if (!granuleBefore || !granuleAfter) notes.push('NISAR granule pair incomplete in the bundled data for this site.');

  const cs = live.changeStats || null;
  const extentKm2 = num(cs?.changedAreaKm2) ?? num(cs?.extentKm2) ?? num(live.rapid?.extentKm2);
  const changedPct = num(cs?.changedPct) ?? num(live.rapid?.changedPct);
  if (extentKm2 == null) {
    notes.push('changed_area_km2 is null offline: extent is computed per-pixel by the API (/nisar/change-stats) and is not shipped in the frontend bundle. Window-mean amplitude/coherence/mechanism from the cached granule pair ARE included.');
  }

  const infraSnap = live.infrastructure || INFRA_BY_SITE[site.id] || null;
  const infraStatus = str(infraSnap?.status);
  const infraCounts = infraSnap?.counts || null;
  // 'none' is a verified zero (queried, nothing mapped); keep 0 there.
  // No snapshot at all -> null counts.
  const infraHospitals = infraCounts ? num(infraCounts.hospitals) : null;
  const infraSchools = num(infraCounts?.schools);
  const infraPower = num(infraCounts?.power);
  if (!infraSnap) notes.push('OSM infrastructure counts unavailable: no committed snapshot for this site.');

  const echo = site.echo || echoAlerts[site.id] || live.echo || null;
  if (!echo) notes.push('Echo change-point summary unavailable in the bundled data for this site.');

  const geometry = wktToPolygon(site.wkt) || (site.coords
    ? { type: 'Point', coordinates: [num(site.coords.lng), num(site.coords.lat)] }
    : null);
  if (!geometry) notes.push('Geometry fell back to the site centre point: no parseable WKT window.');

  const properties = {
    site_id: site.id,
    name_en: str(site.name?.en),
    name_ar: str(site.name?.ar),
    kind: str(site.kind),
    event_date: str(site.eventDate),
    sensor: 'NISAR',
    band: 'L',
    wavelength_cm: 24,
    polarisations: ['HH', 'HV'],
    granule_before: granuleBefore,
    granule_after: granuleAfter,
    acquired_before_start: tBefore.start,
    acquired_before_end: tBefore.end,
    acquired_after_start: tAfter.start,
    acquired_after_end: tAfter.end,
    measurements_date_before: str(meas.dateBefore) || (tBefore.start ? tBefore.start.slice(0, 10) : null),
    measurements_date_after: str(meas.dateAfter) || (tAfter.start ? tAfter.start.slice(0, 10) : null),
    hh_before_db: hhBefore,
    hh_after_db: hhAfter,
    hv_before_db: hvBefore,
    hv_after_db: hvAfter,
    delta_hh_db: dHH,
    delta_hv_db: dHV,
    delta_source: amp ? 'NISAR GCOV window means from the cached granule pair (gamma-0 dB)' : (dHH != null ? 'derived from bundled site measurements (L-band HH/HV)' : null),
    coherence_mean: num(coh?.mean),
    coherence_low_pct: num(coh?.lowCoherencePct),
    mechanism_changed_pct: num(mech?.changedPct),
    changed_area_km2: extentKm2,
    changed_pct: changedPct,
    extent_source: extentKm2 != null ? 'API per-pixel change statistics' : null,
    population_exposed: num(live.rapid?.populationExposed),
    infra_status: infraStatus,
    infra_hospitals_osm: infraHospitals,
    infra_schools_osm: infraSchools,
    infra_power_osm: infraPower,
    infra_fetched_at: str(infraSnap?.fetchedAt),
    infra_source: infraSnap ? 'OpenStreetMap contributors (ODbL) — facilities registered inside the study window, not damaged facilities' : null,
    echo_index: num(echo?.echoIndex),
    echo_onset_date: str(echo?.onsetDate),
    echo_confidence: num(echo?.confidence),
    echo_insufficient: typeof echo?.insufficient === 'boolean' ? echo.insufficient : null,
    echo_ci_low: str(echo?.ciLow),
    echo_ci_high: str(echo?.ciHigh),
    data_source: site.source || (cs || live.lenses ? 'api' : 'bundled'),
    lenses_computed_at: str(numeric?.computedAt) || str(live.lenses?.computedAt),
    _note: notes.length
      ? `Offline export. ${notes.join(' ')} Null means NOT measured/shipped — never read null as zero.`
      : 'Offline export. All fields present were measured from the cited NISAR granules / OSM snapshot; extent/population require the live API when null.',
  };

  return {
    type: 'Feature',
    id: site.id,
    geometry,
    properties,
  };
}

/** Wrap a site feature in a FeatureCollection with provenance extras. */
export function buildSiteGeoJSONCollection(site, live = {}) {
  const feature = buildSiteGeoJSON(site, live);
  if (!feature) return null;
  return {
    type: 'FeatureCollection',
    name: `${site.id}-nisar-change`,
    features: [feature],
  };
}

export const geoJsonFilename = (siteId) => `${siteId}-nisar-change.geojson`;
