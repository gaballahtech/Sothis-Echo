<div align="center">

<img src="public/logo.webp" alt="Sothis Echo" width="150" />

# Sothis Echo

### Radar stories of a changing Earth — the accessible, honest NISAR atlas

> **The honest NISAR tool that tells you what changed, when, and how sure it is.** A camera stops at cloud. Radar doesn't. Sothis Echo is a bilingual, data-honest **NISAR** atlas: 9 sites, 7 hazards, 2 languages, and a **change-confidence index**. Every number is computed from real satellite granules, and the tool says **insufficient** rather than inventing a date.

[![Live demo](https://img.shields.io/badge/Live%20Demo-sothisecho.vercel.app-brightgreen?style=for-the-badge)](https://sothisecho.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](./CONTRIBUTING.md)

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![English + العربية](https://img.shields.io/badge/i18n-English%20%7C%20العربية-blue)](https://sothisecho.vercel.app)
[![Data](https://img.shields.io/badge/data-real%20NISAR%20L--band-3D7068?style=for-the-badge)](https://nisar.jpl.nasa.gov)

</div>

---

**Sothis Echo** turns raw **NISAR L-band** data into a story you can see, hear and question. It follows nine measured 2026 events on five continents — the **Big Sur megafire** (California), the **Attica megafire** (Greece), the **Central Vietnam flood**, the **Limpopo floods** (Southern Africa), the **Kilauea volcano** (Hawaii), the **Cantzama landslide** (Ecuador), **Mexico City subsidence**, **Amazon deforestation** (Brazil) and the **Alpine glacier** (Switzerland) — across seven hazard types (fire, flood, volcano, landslide, subsidence, deforestation, glacier), and lets you open any of them as a full-screen **case file**, then **compare two places side by side** with a single click.

> **Live:** <https://sothisecho.vercel.app> · Built for the **NASA Space Apps Challenge**.

> **Reproducible & honest:** every number is computed from public NISAR granules (committed scripts + `manifest.mjs`); where data is missing the site says *unavailable* — never a fabricated value.

> **Uncertainty-aware, data-first:** a change date is published only when the step clears the pass-to-pass noise floor and four independent methods agree; otherwise the row says *insufficient*. Adding a new place is **data-only** (no code), so the platform scales with the data, not with developers.

<details open>
<summary><strong>Table of contents</strong></summary>

- [A quick tour](#a-quick-tour-screenshots-from-the-live-site)
- [Why this project](#why-this-project)
- [Highlights](#highlights)
- [What's inside](#whats-inside)
- [Quick start](#quick-start)
- [Data honesty](#data-honesty)
- [Architecture](#architecture)
- [Testing](#testing)
- [Contributing](#contributing)
- [Team](#team)
- [License](#license)
- [Acknowledgments](#acknowledgments)

</details>

## A quick tour (screenshots from the live site)

> Every screenshot below is captured from the deployed site with real NISAR data — no mock-ups, no retouched numbers.

### 1 · Hero — the mission, live

The landing view introduces NISAR and the idea: a radar sees what a camera can't — day or night, through cloud and smoke. **Play the 30-second demo** runs the pitch video right there.

![Hero](docs/screenshots/01-hero.webp)

### 2 · Camera vs radar — the same place, two eyes

Drag the divider between a cloud-blinded optical basemap and the **same** place in radar. Smooth water goes dark; structure stays bright — the change a camera physically cannot show.

![Camera vs radar](docs/screenshots/02-see-through.webp)

### 3 · Global Atlas — the entry point

A world map of change sites coloured by hazard. **Measured** sites carry a cover card — click one to open its full case file; the rest are clearly-labelled field-guide entries.

![Global Atlas](docs/screenshots/03-atlas.webp)

### 4 · The Case File — every site, one dossier

Each measured site opens a **near-fullscreen case file**: a dedicated sidebar (identity + at-a-glance vitals + section navigation) and a main pane that shows one facet at a time — overview, Echo Alert, three lenses, recovery, validation, impact & access, sources & methods, submission, time series, rapid response, sonification, camera vs radar, and explain. Numbers are real NISAR GCOV/GSLC.

![Case file](docs/screenshots/04-casefile-overview.webp)

### 5 · Three Lenses — amplitude · coherence · mechanism

The same before/after pair read three independent ways: **L-band amplitude** (HH/HV), **InSAR coherence** (where the ground stayed the same vs broke up) and a **dual-pol scattering mechanism** (surface / volume / low-return). Where a lens is genuinely unavailable, the UI says so — never a fabricated value.

![Three lenses](docs/screenshots/05-lenses.webp)

### 6 · Echo Alert — when did it change?

A training-free Bayesian change-point estimate of the first changed pass, with a 95% interval, a 0–100 Echo Alert Index, and a **multi-algorithm consensus** (Bayesian + binary segmentation + window-sliding + bottom-up). Where the step sits inside the noise floor, the panel reports *insufficient* instead of a date.

![Echo Alert](docs/screenshots/06-echo-alert.webp)

### 7 · Recovery — how fast the signal returns

A physics-informed recovery curve with a target-percentage slider, confidence interval and internal validation (AIC/BIC). Where the amplitude never dropped (a low-intensity surface fire), the panel honestly reports *insufficient* and plots the real per-pass series instead.

![Recovery](docs/screenshots/07-recovery.webp)

### 8 · Compare — two places, one question

Pin a second site and the workspace splits into two panes that **share the same section** (synced), with a vitals strip on top. Switch the layout between **side-by-side** and **stacked** — a stronger, apples-to-apples comparison.

![Compare](docs/screenshots/08-compare.webp)

### 9 · Radar Detective — learn by doing

A timed reasoning game over real change maps: choose an answer, then read the evidence. Nine rounds across the sites.

![Detective](docs/screenshots/09-detective.webp)

### 10 · The data, in the open

What is measured, what is assumed, and how to reproduce it: API contract, limits, sources and downloads — plus the explicit provenance note that every figure, map and date is computed from cited granules.

![Data and methods](docs/screenshots/10-data.webp)

### 11 · Sonification — hear the passes

The satellite-pass series as sound: one pulse per 12-day pass, pitch for the amount of change, rhythm for its speed, and a texture for surface roughness. The bar chart and the audio read the same 16 steps.

![Sonification](docs/screenshots/11-sonification.webp)

### 12 · Impact & access — who it is for

A plain-language "what it's for, who it helps, where it works, and what it would take to make it real" panel, alongside the accessibility choices (sonification, bilingual EN/AR + RTL, CVD-safe palette, honest *insufficient* states).

![Impact and access](docs/screenshots/12-impact.webp)

### 13 · العربية — full RTL, not a translation bolt-on

The whole interface, every case file and every chart label ship in Arabic with a true right-to-left layout, and the language choice persists.

![Arabic RTL](docs/screenshots/13-arabic-hero.webp)

### 14 · Granule ID decoder — read the filename

Every NISAR card names its exact granule. Click the ID and a popover decodes the stored filename field by field: product level (L2 GCOV, preliminary), reference track and frame, ascending/descending direction, relative orbit, the printed bandwidth code (shown raw, never converted), the dual-pol `DHDH` code explained as HH co-pol + HV cross-pol L-band (24 cm), the ISO acquisition window, and the processing version. IDs that do not match the strict NISAR template (e.g. a Sentinel-1 fallback name) render as plain text — no popover, no invented fields.

![Granule ID decoder popover](docs/screenshots/14-granule-decoder.webp)

### 15 · Recovery future — the next six months, honestly labelled

Where the parametric fit is strong enough (R² ≥ 0.5, at least two measured passes, not already recovered), a switch extends the fitted curve six months beyond the last measured pass with a widening uncertainty band. The label is explicit — *illustrative model extrapolation, not a forecast and not measured* — and the headline time-to-target never changes with the toggle.

![Recovery with the illustrative 6-month future extension](docs/screenshots/15-recovery-future.webp)

### 16 · Rapid response + infrastructure — facts, then what's near

The live situation report: extent changed, population exposed (WorldPop estimate), dominant mechanism and changed-area share — plus **critical infrastructure (OSM)**: hospitals, schools and power facilities registered in OpenStreetMap inside the study window (Mexico City: 166 / 1,170 / 63, © OpenStreetMap contributors, ODbL). Counts are *registered facilities inside the study area*, never a damage claim; the three honest states (`measured` / `none` / `unavailable`) are shown verbatim.

![Rapid response stats with OSM infrastructure counts](docs/screenshots/16-rapid-response-infra.webp)

### 17 · GeoJSON export — take the numbers with you

One click downloads `<site>-nisar-change.geojson`: the study-window polygon with the cached ΔHH/ΔHV window means, coherence, mechanism, granule pair, OSM infrastructure status and Echo summary. It works **fully offline** from bundled data — values the offline bundle cannot supply (per-pixel changed area, population) stay `null` with an explicit `properties._note` explaining why, instead of a fabricated number. Useful straight into QGIS, ArcGIS or any GIS.

![GeoJSON export button in Rapid response](docs/screenshots/17-geojson-export.webp)

### 18 · L-band vs C-band physics — why two radars can disagree

A validation card that explains, per hazard type, what each band actually sees: NISAR's 24 cm L-band interacts with trunks, branches and wet ground and penetrates canopy and dry snow further, while the ~5.6 cm C-band (Sentinel-1 class) reacts to leaves, fine surface roughness and surface wetness. It is an **interpretation guide, not a live check** — no Sentinel-1 measurement is fetched, plotted or exported here; every number on the page remains the cited NISAR L-band measurement.

![L-band vs C-band physics card](docs/screenshots/18-physics-band.webp)

### 19 · Mobile — the atlas in your pocket

The same site, untouched: the hero, the atlas and the **near-fullscreen case file** all reflow to a phone-width layout (390 px) with touch targets, the poster image instead of the video, and the same real NISAR numbers — case files, tables and charts scroll inside their panels instead of clipping.

![Mobile hero](docs/screenshots/19-mobile-hero.webp)

![Mobile case file](docs/screenshots/20-mobile-casefile.webp)

## Why this project

- **A camera stops at cloud.** NISAR's radar sees shape, roughness and moisture day or night — the story a camera cannot tell.
- **NISAR returns data no one is reading.** Launched in 2025, it maps nearly all of Earth's land and ice every 12 days, free and open, but the data is hard to parse.
- **Radar is learnable.** Most people meet radar as a pretty image with no bridge to *why* it looks that way. Sothis Echo is that bridge.
- **Honest by design.** Every number is computed from a real granule and names its source; where a measurement is unavailable, the site says so instead of inventing one.

## Highlights

| | |
|---|---|
| 🛰️ **Real NISAR L-band data** | GCOV cards + calibrated HH/HV series + GSLC coherence, computed from real granules |
| 🔬 **Three independent lenses** | Amplitude · InSAR coherence · dual-pol scattering mechanism |
| 📂 **Per-site case files** | A full-screen dossier for each measured site, with a dedicated sidebar |
| ⚖️ **Strong comparison** | Pin a second site; synced sections; side-by-side or stacked; vitals diff |
| 🌍 **Global field guide** | Change sites across five continents, nine fully measured (7 hazard types) |
| 🔤 **Granule ID decoder** | Click any NISAR granule ID to decode track / frame / direction / orbit / polarisation from the filename |
| 🗺️ **GeoJSON export (offline)** | One-click `<site>-nisar-change.geojson` with honest `null`s — works fully offline |
| 🏥 **OSM infrastructure counts** | Hospitals / schools / power facilities registered in OpenStreetMap inside the study window |
| 🔮 **Recovery future (6 mo)** | Illustrative model extrapolation with a widening band — clearly labelled, never a forecast |
| 📡 **L-band vs C-band physics** | Per-hazard interpretation card: why 24 cm and ~5.6 cm can legitimately disagree |
| 🤖 **SARI** | Grounded, context-aware chat about NISAR, radar and the data |
| 🔄 **Daily NISAR refresh** | Scheduled GitHub Actions pipeline detects newer passes, rebuilds committed artifacts, validates them, and only then publishes |
| 🔊 **Sonification** | Hear the satellite-pass series as sound |
| 🗣️ **Fully bilingual** | English + العربية with full RTL, persisted choice |
| 👁️ **CVD-safe palette** | One-tap Okabe–Ito colours for colour-vision-deficient users |

## What's inside

- **NISAR 101** — the mission, the two radar bands, the 12-day repeat, and why radar sees structure and moisture instead of colour.
- **Camera vs radar slider** — drag a divider between a cloud-blinded optical basemap and the same place in radar.
- **Nine measured study areas** — the **2026 Big Sur megafire**, **Attica megafire (Greece)**, **Central Vietnam flood**, **Limpopo floods (Southern Africa)**, **Kilauea volcano (Hawaii)**, **Cantzama landslide (Ecuador)**, **Mexico City subsidence**, **Amazon deforestation (Brazil)** and the **Alpine glacier (Switzerland)** — seven hazard types across five continents. Each has before/after scenes, "what happened / why radar saw it / read the polarization" boxes, and a swipe comparison. Scene images are committed as static WebPs (`public/nisar/`), so they render offline too.
- **Case files** — open any measured site as a near-fullscreen dossier: sidebar (identity + vitals + section nav) and a main pane that shows one facet at a time.
- **Three lenses** — amplitude, InSAR coherence and dual-pol mechanism, each computed from real NISAR granules.
- **Compare mode** — pin a second site, synced sections, side-by-side/stacked layouts, and a vitals strip (ΔHH / ΔHV / cross-pol).
- **Global atlas** — a world map of change sites across five continents; measured sites open case files, the rest are labelled field-guide entries. A **change-timing detectability matrix** summarises, per hazard, where NISAR L-band can and cannot time a change.
- **Recovery clock** — parametric recovery curves with confidence intervals, or an honest *insufficient* state with the real per-pass series. Where the fit is strong (R² ≥ 0.5, ≥ 2 measured passes, not already recovered), an optional **6-month illustrative future extension** (`futureExtension` in `src/services/recovery.js`) draws the fitted curve beyond the last measured pass with a widening uncertainty band — explicitly labelled *not a forecast, not measured*; the headline estimate never changes. Shown only for bigsur, kilauea and sundarbans.
- **Granule ID decoder** — every NISAR card's granule filename is clickable (`src/components/GranuleId.jsx` + the strict decoder in `src/services/granule.js`): product, track, frame, ascending/descending, relative orbit, polarisation code explained (DHDH = dual-pol HH + HV, L-band), the raw bandwidth code, ISO acquisition window and processing version. IDs that fail the strict template render as plain text with no popover.
- **GeoJSON export** — `Download GeoJSON` in Rapid response (`src/services/geojson.js`) writes a `<site>-nisar-change.geojson` FeatureCollection: closed study-window polygon, cached ΔHH/ΔHV window means, coherence, mechanism, the granule pair, Echo summary and OSM infrastructure status. It imports the committed `*-infra.mjs` caches and a numeric-only lens bundle (`src/data/lensesNumeric.js`), so it works **fully offline**; per-pixel changed area and population stay `null` offline with an explicit `properties._note`.
- **OSM infrastructure** — hospitals / schools / power facilities registered in OpenStreetMap inside the study bbox (`scripts/build-infrastructure.py` → `server/cache/nisar/*-infra.mjs`), shown in Rapid response with three honest states (`measured` / `none` / `unavailable`) and the © OpenStreetMap contributors (ODbL) credit. Registered ≠ damaged — the copy says so.
- **L-band vs C-band physics card** — in the Validation facet (`data-testid="validation-physics"`), tied to each site's hazard `kind`: what the 24 cm L-band sees vs the ~5.6 cm C-band, and why they can legitimately disagree. Interpretation only — no Sentinel-1 measurement is fetched, plotted or exported.
- **Echo Alert (change-timing)** — a **training-free Bayesian change-point** method that estimates the satellite pass where the surface first changed, with a 95% interval, confidence and an *Echo Alert Index* (0–100). A **multi-algorithm consensus** (Bayesian + binary segmentation + window-sliding + bottom-up, majority vote) reports how many methods agree. Where the record is too short or the step is inside the noise, it honestly reports *insufficient* — never a fabricated date. A cross-site **detectability matrix** shows, per hazard, where NISAR L-band amplitude can and cannot time a change. Reproduce with `.venv-nisar/bin/python scripts/build-echo-alert.py`.
- **Impact & access** — a plain-language "what it's for, who it helps, where it works, and what it would take to make it real" section, plus the accessibility choices (sonification, bilingual EN/AR + RTL, CVD-safe palette, honest *insufficient* states).
- **Sources & methods** — cites the exact datasets/granules and methods, with reference links and a reproducibility note.
- **Submission** — an explicit map of Sothis Echo to the five judging criteria (Impact · Creativity · Validity · Relevance · Presentation), category fit, breadth/accessibility/honesty, and the eligibility checklist.
- **Rapid response** — extent (km²), population exposed (WorldPop, labelled an estimate), dominant mechanism, OSM infrastructure counts inside the study window, a shareable PNG report, and a one-click **GeoJSON export** that works fully offline with honest `null`s (see above).
- **Sonification & time series** — hear and watch every real pass in order.
- **Radar detective** — a timed reasoning game over real change maps (9 rounds across the sites).
- **SARI** — a bilingual, grounded chat assistant (Google Gemini with a provider fallback chain) — no image analysis, just the science.
- **Automated NISAR refresh** — `.github/workflows/nisar-refresh.yml` checks ASF daily for a newer post-event pass on each site's recorded best track (`scripts/check-new-passes.py`). Only when a newer pass exists does it rerun the snapshot, recovery, lenses, Echo and manifest builders, run `scripts/validate-nisar-refresh.py`, bump `SITE_DATA_VERSION` (`scripts/bump-site-version.py`), and pass the i18n parity, Vite build and E2E gates before committing to `main` for Vercel to deploy. If nothing is new — or any gate fails — no files change. Required secret: `EARTHDATA_TOKEN`.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run preview
```

No API key is required for the core demo. A complete local backend ships in [`server/`](./server/README.md):

```bash
npm run api     # http://127.0.0.1:3001
# then set VITE_API_BASE_URL=http://127.0.0.1:3001/api in .env.local
```

To enable the **SARI** chat, set `GEMINI_API_KEY` (and optionally `COHERE_KEY` / `OPENROUTER_KEY`) in the environment. Without it, the assistant shows a graceful "temporarily unavailable" message instead of failing.

## Data honesty

Narrative, mission facts, event dates and scattering physics are real or literature-informed. With the backend running (or the deployed API), the measured sites combine real sources:

- **Cards show the official Granule ID and acquisition time** — and the ID is clickable: the decoder popover (§14) breaks the filename into track, frame, direction, relative orbit, polarisation, bandwidth code and processing version. The bandwidth is shown as the printed code, never converted.
- **NISAR GSLC coherence** — InSAR coherence from the same-track GSLC pair.
- **WorldPop** — population exposed is an **estimate** (changed area × density), clearly labelled; if unreachable it reads **unavailable**.
- **OpenStreetMap (ODbL)** — hospitals / schools / power facilities registered inside the study window, counted by `scripts/build-infrastructure.py`; the UI shows `measured` / `none` / `unavailable` verbatim and never claims damage.

The **Attica (Greece)** and **Limpopo** sites are genuinely low-signal for recovery: Attica's co-pol amplitude barely moved (a surface fire), and Limpopo's HH keeps declining through March rather than returning — so both recovery panels honestly report *insufficient* and plot the real per-pass backscatter. That honesty is the point.

See [`BACKEND_API_SPEC.md`](./BACKEND_API_SPEC.md) for the full API contract.

## Reproducibility — how it's made

Every measured number is reproducible from public data with the committed scripts (Python + NumPy only):

```
ASF DAAC (NISAR GCOV + GSLC)
   → scripts/build-nisar-snapshots.py   → server/cache/nisar/<site>.mjs + RGB/HH/change PNGs
   → scripts/build-lenses.py            → <site>-lenses.mjs  (amplitude · coherence · mechanism)
   → scripts/build-nisar-recovery.py    → <site>-recovery.mjs (parametric fit + CI + validation)
   → scripts/build-echo-alert.py        → <site>-echo.mjs (training-free change-point + consensus)
   → scripts/build-infrastructure.py    → <site>-infra.mjs (OSM hospitals/schools/power counts in the study bbox)
   → scripts/build-static-images.py     → public/nisar/<site>-rgb.webp (offline image fallback)
   → scripts/build-nisar-manifest.py    → server/cache/nisar/manifest.mjs (auto site registry)
```

- **Same track/frame, pre/post** GCOV pair → calibrated HH/HV gamma-0 (own mask), read directly from the ASF HDF5 over HTTPS byte ranges.
- **Coherence** from the same-track GSLC pair.
- **Recovery** = parametric fit (exp / logistic / Gompertz) with AIC/BIC, 95% CI and internal validation.
- The server is **data-driven**: `manifest.mjs` is regenerated by the build, so a new site is added by **data + a build run** — no renderer or registry edits.

### Automated refresh pipeline

The same builders now also run unattended. Every day at 06:17 UTC, GitHub Actions runs a cheap ASF check and compares the newest post-event granule on the recorded best track with the last date already in each `<site>-recovery.mjs`. Greece and the Alps are reported without a recovery snapshot until one exists; they are never given synthesized passes. Each recovery series stays on the track recorded in its snapshot: the builder does not re-pick a "best" track on refresh, so a new pass at one site cannot rewrite another site's measured history. When a newer pass is found, the workflow rebuilds the committed artifacts, validates dates/granules/dB ranges/file sizes/manifest consistency, bumps `SITE_DATA_VERSION`, and only commits after parity, build and E2E pass. Manual runs support `only` (one site) and `force` inputs for controlled testing.

## Architecture

```
src/
  data/            study areas, global atlas, quiz rounds, glossary, observations, numeric lens bundle (lensesNumeric.js)
  services/        sonifier, recovery maths (+ future extension), granule decoder, GeoJSON export, API adapter (cached)
  context/         language, theme, site data, case-file / compare state
  components/      one section per idea + CaseFileOverlay (full-screen dossier + compare) + GranuleId popover
  i18n/            English + Arabic UI strings (581 keys, parity-checked)
server/
  api.mjs          HTTP router (study areas, lenses, explain, rapid-response, ask)
  nisar.mjs        NISAR snapshot/lens access (driven by a generated manifest)
  sentinel.mjs     Sentinel-1 GRD fallback series
  explain.mjs      grounded, numbers-first explanation engine
  rapid.mjs        rapid-response stats + WorldPop population + OSM infrastructure counts
  ai.mjs           multi-provider LLM fallback chain (Gemini → Cohere → OpenRouter)
  cache/nisar/     committed real-granule snapshots + auto-generated manifest.mjs
scripts/
  check-new-passes.py       daily ASF check for newer post-event passes (no HDF5 reads)
  validate-nisar-refresh.py automated gates for regenerated artifacts (dates, granules, dB, sizes, manifest)
  bump-site-version.py      increments SITE_DATA_VERSION after a successful refresh
  build-lenses.py           GCOV/GSLC lens builder
  build-nisar-snapshots.py  NISAR GCOV cards + change stats
  build-nisar-recovery.py   recovery-curve fit from real passes
  build-echo-alert.py       training-free change-point + consensus per site
  build-infrastructure.py   OSM hospitals/schools/power counts per study bbox
  build-static-images.py    exports committed NISAR PNGs to public/nisar/
  build-nisar-manifest.py   regenerates the server site registry (data-driven)
  capture-readme-shots.mjs  refreshes the README screenshots from the live site
  i18n-parity.mjs           EN/AR key-parity check
```

The visual system is built on Blueprint.js with zero-radius panes and monospace accents: a restrained, high-contrast palette, monospace for telemetry, and zero border-radius throughout. Motion respects `prefers-reduced-motion`; the scene slider is keyboard-operable, and all controls are real buttons/inputs.

## Testing

```bash
npm run test:e2e                    # Playwright end-to-end suite (38 tests)
node scripts/i18n-parity.mjs        # EN/AR key parity (581 keys)
```

## Contributing

Contributions are welcome! Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) for local setup, testing, and pull-request guidelines, and our [Code of Conduct](./CODE_OF_CONDUCT.md).

## Team

| Role | Member |
|------|--------|
| Frontend & project lead | Abdelrahman Gaballah |
| Backend | Mohamed Khider |
| Research | Jana Ayman · Nouran Ahmed |
| Visual identity | Ahd Fayez · Mariam Emad |

## License

Released under the [MIT License](./LICENSE).

## Acknowledgments

- [NASA NISAR](https://nisar.jpl.nasa.gov/mission/quick-facts) and [ISRO](https://bhoonidhi.nrsc.gov.in/NISAR/NisarProducts.html) for the mission and open data.
- [NISAR Science Users' Handbook](https://dataverse.jpl.nasa.gov/api/access/datafile/97405?gbrecs=true).
- [ASF DAAC](https://asf.alaska.edu/) for NISAR GCOV/GSLC data.
- [WorldPop](https://www.worldpop.org/) for population estimates.
- [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (ODbL) for the registered-infrastructure counts inside each study window.
- Built for the **NASA Space Apps Challenge**.

<div align="center">

**NISAR facts:** Launched 30 July 2025 on GSLV-F16 · 747 km sun-synchronous orbit · 12-day exact repeat · L-band 24 cm (NASA) + S-band 9.4 cm (ISRO) · >240 km swath · 3–10 m resolution · free and open data.

</div>

## Evidence-Based UX & Science Communication

Every interface and content decision in Sothis Echo is grounded in published NASA mission facts and university science-communication research — not guesswork. The table below maps each design choice to its source.

| Design decision | Evidence |
|---|---|
| **Hero leads with the “So what?”** (why it matters + 3 learn points) | COMPASS *Message Box* — the “So what?” is the crux; structure = Issue / Problem / So‑What / Solution / Benefit. https://www.compassscicomm.org/leadership-development/the-message-box/ |
| **Plain “shared language”, every technical term defined on first use** (inline glossary) | Michigan State University, *Writing Clear Messages* — jargon‑free shared language; define technical terms; use comparisons. https://comms.msu.edu/academic-toolkit/telling-your-story/writing-clear-messages |
| **Progressive disclosure — ~3–5 top-level items; detail in the case file** | UCSB / COMPASS (NCEAS) — cognitive research: the brain absorbs ~3–5 pieces of information at a time. https://learning.nceas.ucsb.edu/2024-03-ucsb-faculty/session_09.html |
| **Message = What we know / What’s new / Why it matters; no information dump** | CIRES, University of Colorado — *Constructing your message*. https://cires.colorado.edu/api/files/sites/default/files/2025-02/how%20to%20construct%20your%20message%20for%20media.pdf |
| **Floods shown as dark water; burn scars as a volume→surface mechanism change (not brightness)** | NASA JPL *Hazards* — SAR detects surface water (specular = dark) and delineates burn scars via a change in scattering mechanism. https://www.jpl.nasa.gov/go/radar-science/hazards/ |
| **Coherence / mechanism are the reliable burn indicator (used for the subtle Greece fire)** | NASA/JPL *NISAR Applications: Fire Management* — InSAR/coherence from pre/post pairs map burn severity where optical can’t. https://assets.science.nasa.gov/content/dam/science/missions/nisar/nisar-jpl/pdf/NISAR_Applications_Fire_Management1.pdf |
| **Mission facts, “free & open”, and data via ASF** | NASA *NISAR Quick Facts* — 12‑day repeat, L/S‑band, 240 km swath, free & open, L‑band via ASF. https://science.nasa.gov/mission/nisar/mission-overview/ |
| **Honest “unavailable / insufficient” states (no fabricated numbers)** | NASA data‑honesty practice + the project’s own contract: where a lens or recovery curve is not measured, the UI says so. |

> The design is intentionally evidence-led: clarity, honesty, and cognitive load are treated as requirements with sources, not stylistic preferences.
## For the judges — the five questions, answered

1. **What problem does it solve, and why?** Disasters increasingly happen under cloud, smoke and darkness, when optical satellites fail. In 2026 NISAR recorded a Nepal slope moving weeks before a flood that killed at least 1,451 people — but no one read the signal in time (ISRO NRSC study, *J. Indian Soc. Remote Sens.*, 2026; ICIMOD synthesis, 13 Oct 2026). Sothis Echo reads it.
2. **Which NASA data, and how processed?** NISAR L-band GCOV (HH/HV) + GSLC coherence via the Alaska Satellite Facility, per site with exact granules and calibration (10·log10 gamma-0). Change timing = training-free Bayesian change-point + multi-algorithm consensus; baselines and 95% intervals reported.
3. **How is it different?** Bilingual (EN/AR + RTL), sonification, a single decision index (Echo Index + lead time), and explicit *insufficient* states — an accessible, honest NISAR tool, not just an atlas.
4. **How tested, with what results?** Reproducible from the committed cache (`scripts/build-*.py`); 38 Playwright e2e tests (36 passing locally, 2 live-only contract tests skipped without `LIVE_BASE_URL`); every number traceable to a granule. Where the record is too short, it says *insufficient* rather than guessing.
5. **Next steps?** The daily automated ingest is already live (new-pass detection → rebuild → validation → version bump → gated publish). Next: validated GUNW interferometry for cm displacement; local-language / local-partner expansion. Open-source (MIT) and data-driven, so this is a path, not a rewrite.

## Meet SARI — the AI guide (ساري)

SARI is Sothis Echo's built-in AI guide — a grounded data companion, not a generic chatbot. She lives in the case files (a guide bar at the top of every section) and in the chat panel, and she only ever talks about the real NISAR data loaded on the page.

<div align="center">
  <img src="public/sari/S.webp" alt="SARI — the AI guide" width="200">
</div>

### What makes her different

- **Grounded, never guessing.** Every answer is built from the current site's real measurements — calibrated HH/HV backscatter, coherence, scattering mechanism, change statistics, recovery curve, Echo Alert index and granule IDs — assembled server-side (`buildGrounding` in `server/api.mjs`). If the data isn't there, she says *"not measured here"* instead of inventing a number.
- **Two answer depths.** A keyword check picks **Learner** mode (plain language + one everyday analogy) or **Researcher** mode (technical terms, dB units, thresholds, exact values) automatically.
- **Multilingual.** She replies in the language of your question — Arabic, Egyptian Arabic, French, Spanish, Hindi… — falling back to the page language only when unclear.
- **She speaks.** Her avatar's mouth animates (S/T states) while an answer is streaming, and in each case-file section she gives one plain-language line explaining what you're looking at.
- **Source chips, never made-up links.** Every answer carries up to three ranked sources (NASA NISAR, ASF DAAC, NASA JPL Hazards…) picked deterministically by relevance to your question.
- **Honest science voice.** She says *"indicates / suggests / likely"* and never claims a radar signal proves a cause — the radar measures change; people interpret why.

### How she works

1. You ask a question in the chat (or tap her in a case file).
2. `POST /api/ask` builds the grounding block from the bundled calibrated snapshots for the site you're viewing, plus the last turns of conversation.
3. `callAI` (`server/ai.mjs`) tries providers in order — **Gemini** (several keys × three models) → **Cohere** → **OpenRouter** — keeping the full history on every attempt, so a rate-limit never resets the conversation.
4. SARI answers **only** from those measurements, cites the exact number she used, and attaches the source chips.
5. If no provider answers, you get an honest *"temporarily unavailable"* message — never a fabricated figure.

> Disclosure: answers are AI-assisted and grounded in real NISAR data — always verify against the cited sources.

## Submission checklist (eligibility)

- [x] Respond to the official challenge (Dancing with the SARs).
- [x] All team members registered for the same Local/Universal Event; ≤6 members.
- [x] All required Project Submission fields completed.
- [x] English on the submission page and linked materials (video may be another language **with English subtitles**).
- [x] Demo: 7-slide deck **or** a 30-second video.
- [x] Live URL: sothisecho.vercel.app · Open source (MIT).
