#!/usr/bin/env python3
"""Detect whether NISAR has published a newer post-event pass for any site.

Lightweight pre-flight for the automated refresh pipeline: it only queries the
ASF CMR search API (no HDF5 reads) and compares against the dates already
recorded in server/cache/nisar/<site>-recovery.mjs, on the track that recovery
builder recorded as best.  A hit means "run the full rebuild"; a miss means
"exit quietly, commit nothing".

Outputs (file + stdout):
  /tmp/nisar-refresh-report.json  {generatedAt, hasNew, sites:{...}}
  lines prefixed with [check]

Exit codes: 0 = new pass found, 3 = nothing new, 1 = real failure.
GitHub Actions uses the exit code / report to decide whether to rebuild.

Usage:
  .venv-nisar/bin/python scripts/check-new-passes.py [--site bigsur] [--json PATH]
"""

import argparse
import ast
import json
import os
import re
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from urllib.parse import urlencode

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, 'server', 'cache', 'nisar')
SNAPSHOTS_PY = os.path.join(ROOT, 'scripts', 'build-nisar-snapshots.py')
ASF = 'https://api.daac.asf.alaska.edu/services/search/param'
FETCH_TIMEOUT = 40


def log(*args):
    print('[check]', *args, flush=True)


def load_sites():
    """Extract the SITES dict (bbox/coords per site) without importing the
    heavy snapshot builder (same approach as build-infrastructure.py)."""
    with open(SNAPSHOTS_PY, encoding='utf-8') as handle:
        tree = ast.parse(handle.read())
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(
            isinstance(t, ast.Name) and t.id == 'SITES' for t in node.targets
        ):
            return ast.literal_eval(node.value)
    raise RuntimeError(f'SITES table not found in {SNAPSHOTS_PY}')


def load_recovery(site_id):
    path = os.path.join(CACHE, f'{site_id}-recovery.mjs')
    if not os.path.exists(path):
        return None
    with open(path, encoding='utf-8') as handle:
        text = handle.read()
    start, end = text.index('{'), text.rindex('};')
    return json.loads(text[start:end + 1]) if end >= start else None


def site_wkt(site):
    b = site['bbox']
    return (
        f'POLYGON (({b[0]} {b[1]}, {b[2]} {b[1]}, {b[2]} {b[3]}, '
        f'{b[0]} {b[3]}, {b[0]} {b[1]}))'
    )


def month_window(days_back=370):
    """Wide search window ending today so late-season granules are caught
    without hard-coding a year end that goes stale."""
    now = datetime.now(timezone.utc).date()
    from datetime import timedelta
    start = now - timedelta(days=days_back)
    return f'{start.isoformat()}T00:00:00Z', f'{now.isoformat()}T23:59:59Z'


def asf_granules(wkt):
    start, end = month_window()
    query = urlencode({
        'dataset': 'NISAR',
        'processingLevel': 'GCOV',
        'intersectsWith': wkt,
        'start': start,
        'end': end,
        'output': 'json',
        'maxResults': 500,
    })
    out = subprocess.run(
        ['curl', '-sS', '-m', str(FETCH_TIMEOUT), f'{ASF}?{query}'],
        capture_output=True, text=True, timeout=FETCH_TIMEOUT + 10,
    )
    if out.returncode != 0:
        raise RuntimeError(f'ASF search failed rc={out.returncode}: {out.stderr[:200]}')
    payload = json.loads(out.stdout or '[]')
    rows = payload[0] if payload and isinstance(payload[0], list) else payload
    return [r for r in rows if isinstance(r, dict) and r.get('granuleName')]


def day_of(row):
    return (row.get('startTime') or '')[:10]


def check_site(site_id, site, only_track=None):
    rec = load_recovery(site_id)
    result = {
        'site': site_id,
        'hasNew': False,
        'track': only_track,
        'recordedLastDate': None,
        'newestGranule': None,
        'newestDate': None,
        'error': None,
    }
    if rec is None:
        result['error'] = 'no recovery snapshot yet'
        return result

    event_date = rec.get('eventDate') or site.get('eventDate')
    series = rec.get('series') or []
    recorded_dates = [p.get('date') for p in series if p.get('date')]
    last_recorded = max(recorded_dates) if recorded_dates else None
    track = only_track or rec.get('track')
    result['track'] = track
    result['recordedLastDate'] = last_recorded
    result['eventDate'] = event_date

    rows = asf_granules(site_wkt(site))
    on_track = [r for r in rows if str(r.get('track')) == str(track) and '_DHDH_' in r['granuleName']]
    post = [r for r in on_track if day_of(r) > event_date] if event_date else on_track
    if not post:
        result['error'] = 'no DHDH post-event granule on recorded track'
        return result

    newest = max(post, key=lambda r: r.get('startTime') or '')
    result['newestGranule'] = newest['granuleName']
    result['newestDate'] = day_of(newest)
    result['trackGranules'] = len(on_track)
    result['hasNew'] = bool(last_recorded and result['newestDate'] > last_recorded)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site', help='Check a single site id (e.g. bigsur)')
    parser.add_argument('--json', default='/tmp/nisar-refresh-report.json')
    args = parser.parse_args()

    sites = load_sites()
    ids = [args.site] if args.site else sorted(sites)
    for site_id in ids:
        if site_id not in sites:
            raise SystemExit(f'unknown site: {site_id} (have {sorted(sites)})')

    started = time.time()
    results = {}

    def run(site_id):
        try:
            return check_site(site_id, sites[site_id])
        except Exception as exc:  # noqa: BLE001 - one bad site must not hide the rest
            return {'site': site_id, 'hasNew': False, 'error': str(exc)}

    with ThreadPoolExecutor(max_workers=4) as pool:
        for res in pool.map(run, ids):
            results[res['site']] = res
            flag = 'NEW' if res.get('hasNew') else '----'
            log(f"{flag} {res['site']:12s} track={res.get('track')} "
                f"recorded={res.get('recordedLastDate')} newest={res.get('newestDate')} "
                f"err={res.get('error')}")

    has_new = any(r.get('hasNew') for r in results.values())
    report = {
        'generatedAt': datetime.now(timezone.utc).isoformat(),
        'hasNew': has_new,
        'sites': results,
        'elapsedSeconds': round(time.time() - started, 1),
    }
    os.makedirs(os.path.dirname(os.path.abspath(args.json)), exist_ok=True)
    with open(args.json, 'w', encoding='utf-8') as handle:
        json.dump(report, handle, indent=2)
    log('wrote', args.json, '| hasNew =', has_new,
        '| elapsed', report['elapsedSeconds'], 's')

    return 0 if has_new else 3


if __name__ == '__main__':
    sys.exit(main())
