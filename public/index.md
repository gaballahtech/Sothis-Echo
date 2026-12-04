# Sothis Echo — the honest NISAR atlas

> Radar sees what a camera can't. The honest NISAR tool that tells you what changed, when, and how sure it is.

Sothis Echo is a bilingual (English/Arabic) NISAR L-band atlas: 9 measured sites, 7 hazard types (fire, flood, volcano, landslide, subsidence, deforestation, glacier), with a training-free change-point (Echo Alert) that reports an estimated onset date, a 95% interval, and a 0–100 confidence index — and says "insufficient" when the record is too short.

- Live: https://sothisecho.vercel.app
- API health: https://sothisecho.vercel.app/api/health
- Data: real NASA NISAR GCOV/GSLC granules (Alaska Satellite Facility), committed as static rasters.
- Open source (MIT).

## What it does
- Interactive case files per site (overview, scene, change map, three lenses, recovery, Echo Alert, impact, sources, submission, time series).
- Accessibility: sonification, bilingual EN/AR + RTL, CVD-safe palette.
- Honesty: every number is computed from real granules; `insufficient` states are shown rather than fabricated.

## API
- `GET /api/health` → `{ "status": "ok", "realData": true }`
- `GET /api/sites` → study areas
- `GET /api/sites/:id` → site detail
- See `/.well-known/api-catalog` (RFC 9727).