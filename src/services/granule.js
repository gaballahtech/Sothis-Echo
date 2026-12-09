/**
 * Strict decoder for NASA NISAR L2 granule identifiers stored in the bundled
 * snapshots. Every cached ID follows exactly this template (verified against
 * all 18 IDs in server/cache/nisar/*.mjs on 2026-12-09):
 *
 *   NISAR_L2_PR_GCOV_<track>_<frame>_<A|D>_<relOrbit>_<bandwidth>_<polCode>_<A>_
 *        <startISO>_<endISO>_P<procVersion>_<N>_<F|P>_J_<version>
 *   e.g. NISAR_L2_PR_GCOV_010_019_A_011_4005_DHDH_A_20260110T120542_20260110T120616_P05023_N_F_J_001
 *
 * Anything that does not match the full template returns null — the UI then
 * renders the raw text without a decoder popover (e.g. Sentinel-1 fallback
 * imagery), instead of inventing fields it cannot verify.
 *
 * Field meanings (NISAR product naming convention):
 *   track        — NISAR reference ground track number (3 digits)
 *   frame        — frame number along the track (3 digits)
 *   direction    — A = ascending, D = descending
 *   relOrbit     — relative orbit number (3 digits)
 *   bandwidth    — frequency code as printed (e.g. 4005, 2005; raw code, not MHz)
 *   polCode      — polarisation code as printed (DHDH = dual-pol HH+HV)
 *   processing   — processing version tag (P + 5 digits)
 *   level        — L2, PR = preliminary product
 *   product      — GCOV (L2 geocoded covariance) in this project
 */

const GRANULE_RE =
  /^NISAR_(L2)_(PR)_(GCOV)_(?<track>\d{3})_(?<frame>\d{3})_(?<direction>[AD])_(?<relOrbit>\d{3})_(?<bandwidth>\d{4})_(?<polCode>[A-Z]{4})_A_(?<start>\d{8}T\d{6})_(?<end>\d{8}T\d{6})_(?<processing>P\d{5})_(?<flag1>[A-Z])_(?<flag2>[A-Z])_J_(?<version>\d{3})$/;

function isoDateTime(compact) {
  // 20260110T120542 -> 2026-01-10T12:05:42Z (acquisition timestamps are UTC)
  return `${compact.slice(0, 4)}-${compact.slice(4, 6)}-${compact.slice(6, 8)}T${compact.slice(9, 11)}:${compact.slice(11, 13)}:${compact.slice(13, 15)}Z`;
}

/**
 * Decode one NISAR granule ID. Returns the field map, or null when the ID does
 * not match the strict template (Sentinel fallback names, display strings…).
 */
export function decodeGranule(id) {
  if (typeof id !== 'string') return null;
  const m = GRANULE_RE.exec(id.trim());
  if (!m) return null;
  return {
    id: id.trim(),
    level: m[1],
    maturity: m[2],
    product: m[3],
    track: m.groups.track,
    frame: m.groups.frame,
    direction: m.groups.direction,
    ascending: m.groups.direction === 'A',
    relOrbit: m.groups.relOrbit,
    bandwidth: m.groups.bandwidth,
    polCode: m.groups.polCode,
    startISO: isoDateTime(m.groups.start),
    endISO: isoDateTime(m.groups.end),
    processing: m.groups.processing,
    version: m.groups.version,
  };
}
