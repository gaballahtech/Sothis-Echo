#!/usr/bin/env python3
"""Build critical-infrastructure counts inside each site's study bbox from OSM.

Precomputed offline (never at request time) so the deployed serverless API only
serves committed numbers. For every site in scripts/build-nisar-snapshots.py we
run ONE Overpass query over the site's bbox rectangle and count distinct mapped
features by category:

  * hospitals  — amenity=hospital or healthcare=hospital
  * schools    — amenity=school | university | college
  * power      — power=plant | substation (utility scale only)

Counts are of features *registered in OpenStreetMap inside the bbox rectangle*,
not features damaged/affected by the change — the UI labels them exactly that
way. Three honest states are written per site:

  * ``measured``    — query succeeded and mapped features were found
  * ``none``        — query succeeded, zero mapped features (completeness of
                      OSM in that area is unknown — the UI says so)
  * ``unavailable`` — every Overpass endpoint failed; counts are null

Data: © OpenStreetMap contributors, ODbL. ``fetchedAt`` stamps when the counts
were taken because OSM changes continuously.

Outputs (regenerated, do not edit by hand):
  * server/cache/nisar/<site>-infra.mjs

Run:
  .venv-nisar/bin/python scripts/build-infrastructure.py [--dry-run] [--only bigsur]

The SITES table (bbox per site) is parsed out of build-nisar-snapshots.py with
``ast`` instead of importing that module, so this script needs no numpy/rasterio
toolchain and can run with a plain python3.
"""

import ast
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, 'server', 'cache', 'nisar')
SNAPSHOTS_PY = os.path.join(ROOT, 'scripts', 'build-nisar-snapshots.py')

OVERPASS_ENDPOINTS = [
    # FOSSGIS mirrors of the public instance (same planet DB, same fair-use
    # policy as overpass-api.de). z.* answers when the main endpoint is at
    # capacity (502) — verified live 2026-12-09 against the Mexico bbox.
    'https://z.overpass-api.de/api/interpreter',
    'https://overpass-api.de/api/interpreter',
    'https://lz4.overpass-api.de/api/interpreter',
]
# NOTE: overpass-api.de bans compact UA strings containing parentheses; the
# plain form below is what the public instance accepts.
USER_AGENT = 'SothisEcho/2.0 research'
TIMEOUT_S = 90
RETRIES = 8

# Frozen category definitions — changing these changes every count, so they live
# in exactly one place at the top of the script.
SCHOOL_AMENITIES = {'school', 'university', 'college'}
POWER_KINDS = {'plant', 'substation'}


def log(*args):
    print('[infra]', *args, flush=True)


def load_sites():
    """Extract the SITES dict (bbox/coords per site) without importing the
    heavy snapshot builder (which pulls numpy/rasterio)."""
    with open(SNAPSHOTS_PY, encoding='utf-8') as handle:
        tree = ast.parse(handle.read())
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(
            isinstance(t, ast.Name) and t.id == 'SITES' for t in node.targets
        ):
            return ast.literal_eval(node.value)
    raise RuntimeError(f'SITES table not found in {SNAPSHOTS_PY}')


def overpass_query(bbox):
    """bbox = (west, south, east, north); Overpass wants (south,west,north,east).

    A random ``/*cache-buster*/`` comment is embedded so a shared HTTP cache /
    corporate proxy can never serve a stale (possibly failed) response for a
    repeat query — cached 502 pages previously masqueraded as empty results.
    """
    w, s, e, n = (repr(float(v)) for v in bbox)
    area = f'({s},{w},{n},{e})'
    return f'''
[out:json][timeout:90];
/* cache-buster {os.getpid()}-{int(time.time()*1000)} */
(
  nwr["amenity"~"^(hospital|school|university|college)$"]{area};
  nwr["healthcare"="hospital"]{area};
  nwr["power"~"^(plant|substation)$"]{area};
);
out center tags;
'''.strip()


def classify(tags):
    """Map an element's tags to one category, or None. Hospitals win ties."""
    amenity = tags.get('amenity', '')
    if amenity == 'hospital' or tags.get('healthcare') == 'hospital':
        return 'hospitals'
    if amenity in SCHOOL_AMENITIES:
        return 'schools'
    if tags.get('power', '') in POWER_KINDS:
        return 'power'
    return None


def fetch_counts(bbox):
    """Query Overpass once; return (counts, error). Distinct (type,id) only."""
    query = overpass_query(bbox)
    body = urllib.parse.urlencode({'data': query}).encode('utf-8')
    last_error = None
    for attempt in range(RETRIES):
        endpoint = OVERPASS_ENDPOINTS[attempt % len(OVERPASS_ENDPOINTS)]
        request = urllib.request.Request(
            endpoint,
            data=body,
            headers={'User-Agent': USER_AGENT, 'Content-Type': 'application/x-www-form-urlencoded'},
            method='POST',
        )
        try:
            with urllib.request.urlopen(request, timeout=TIMEOUT_S) as response:
                payload = json.loads(response.read().decode('utf-8'))
            # Overpass sometimes answers 200 with an error object (rate-limit /
            # ban / queue-full as JSON). Treat that as a failed fetch, never as
            # zero mapped features — zero must mean the query really ran.
            if not isinstance(payload, dict) or 'elements' not in payload:
                raise RuntimeError(f'error payload from {endpoint}: {str(payload)[:200]}')
        except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, json.JSONDecodeError, RuntimeError) as exc:
            last_error = f'{endpoint} attempt {attempt + 1}: {exc}'
            log('  ', last_error)
            time.sleep(15 * (attempt + 1))
            continue
        seen = set()
        counts = {'hospitals': 0, 'schools': 0, 'power': 0}
        for element in payload.get('elements', []):
            key = (element.get('type'), element.get('id'))
            if key in seen:
                continue
            seen.add(key)
            category = classify(element.get('tags', {}) or {})
            if category:
                counts[category] += 1
        return counts, None
    return None, last_error


def write_module(site_id, record):
    export = f'{site_id}Infra'
    header = (
        '/**\n'
        ' * OpenStreetMap critical-infrastructure counts inside the study bbox.\n'
        ' *\n'
        ' * Generated by scripts/build-infrastructure.py — do not edit by hand.\n'
        ' * Counts are features *registered in OSM* inside the bbox rectangle,\n'
        ' * not features damaged by the change. © OpenStreetMap contributors (ODbL).\n'
        ' */\n'
    )
    path = os.path.join(CACHE, f'{site_id}-infra.mjs')
    with open(path, 'w', encoding='utf-8') as handle:
        handle.write(f"{header}export const {export} = {json.dumps(record, indent=2, ensure_ascii=False)};\n")
    log('wrote', os.path.relpath(path, ROOT))


def main():
    dry_run = '--dry-run' in sys.argv
    only = None
    if '--only' in sys.argv:
        only = sys.argv[sys.argv.index('--only') + 1]
    sites = load_sites()
    ids = [only] if only else sorted(sites)
    fetched_at = datetime.now(timezone.utc).strftime('%Y-%m-%d')
    rows = []

    for site_id in ids:
        site = sites.get(site_id)
        if not site:
            log(site_id, 'UNKNOWN SITE')
            continue
        bbox = [float(v) for v in site['bbox']]
        counts, error = fetch_counts(bbox)
        if counts is None:
            status, counts_out = 'unavailable', None
        elif sum(counts.values()) == 0:
            status, counts_out = 'none', {'hospitals': 0, 'schools': 0, 'power': 0}
        else:
            status, counts_out = 'measured', counts
        record = {
            'site': site_id,
            'fetchedAt': fetched_at,
            'bbox': bbox,
            'source': 'OpenStreetMap',
            'status': status,
            'counts': counts_out,
        }
        rows.append((site_id, status, counts_out, error))
        if not dry_run:
            write_module(site_id, record)

    log(f"{'site':<12} {'status':<13} hospitals schools power")
    for site_id, status, counts, error in rows:
        c = counts or {}
        log(f"{site_id:<12} {status:<13} {c.get('hospitals', '-'):>9} "
            f"{c.get('schools', '-'):>7} {c.get('power', '-')}")
        if error:
            log('   last error:', error)
    if dry_run:
        log('dry run — nothing written')


if __name__ == '__main__':
    main()
