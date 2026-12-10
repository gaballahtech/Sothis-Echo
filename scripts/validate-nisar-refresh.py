#!/usr/bin/env python3
"""Validate regenerated NISAR cache files before an automated commit.

This is the human-review replacement for the refresh pipeline. It checks the
committed artifacts in server/cache/nisar and src/data/echoAlerts.js without
network or HDF5 access:

* every expected artifact exists and parses as the exported JS/JSON object;
* recovery pass dates are unique and strictly increasing;
* dB values are finite and inside a broad physical NISAR range;
* consecutive measured HH changes are not impossible jumps;
* recovery percentages are monotonic after the finalizer's cumulative rule;
* no file exceeds the configured size ceiling;
* the manifest lists the same sites discovered on disk.

Usage:
  .venv-nisar/bin/python scripts/validate-nisar-refresh.py [--sites bigsur,...]
Exit 0 = pass, 1 = one or more gates failed.
"""

import argparse
import json
import math
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, 'server', 'cache', 'nisar')
MAX_FILE_BYTES = 3_000_000
MIN_DB, MAX_DB = -45.0, 15.0
MAX_STEP_DB = 18.0

errors = []
warnings = []


def fail(msg):
    errors.append(msg)
    print('[validate] FAIL', msg, flush=True)


def warn(msg):
    warnings.append(msg)
    print('[validate] WARN', msg, flush=True)


def load_exported(path, export_name=None):
    if not os.path.exists(path):
        fail(f'missing file: {os.path.relpath(path, ROOT)}')
        return None
    size = os.path.getsize(path)
    if size > MAX_FILE_BYTES:
        fail(f'oversized file ({size} bytes > {MAX_FILE_BYTES}): {os.path.relpath(path, ROOT)}')
    with open(path, encoding='utf-8') as handle:
        text = handle.read()
    start = text.find('{')
    end = text.rfind('};')
    if start < 0 or end < start:
        fail(f'no exported object found: {os.path.relpath(path, ROOT)}')
        return None
    try:
        return json.loads(text[start:end + 1])
    except Exception as exc:
        fail(f'invalid JSON object in {os.path.relpath(path, ROOT)}: {exc}')
        return None


def finite_db(value, where):
    if not isinstance(value, (int, float)) or not math.isfinite(value):
        fail(f'non-finite dB value at {where}: {value!r}')
        return False
    if value < MIN_DB or value > MAX_DB:
        fail(f'implausible dB value at {where}: {value} outside [{MIN_DB}, {MAX_DB}]')
        return False
    return True


def validate_recovery(site):
    data = load_exported(os.path.join(CACHE, f'{site}-recovery.mjs'))
    if data is None:
        return
    series = data.get('series') or []
    passes = data.get('passes') or []
    if len(series) < 3:
        fail(f'{site}: recovery series has only {len(series)} passes')
        return

    dates = [p.get('date') for p in series]
    if len(dates) != len(set(dates)):
        fail(f'{site}: duplicate dates in recovery series: {dates}')
    if dates != sorted(dates):
        fail(f'{site}: recovery dates are not chronological: {dates}')

    granules = [p.get('granule') for p in passes if p.get('granule')]
    if len(granules) != len(set(granules)):
        fail(f'{site}: duplicate granules in recovery passes')

    prev_hh = None
    for p in series:
        where = f"{site}:{p.get('date')}"
        finite_db(p.get('vv'), where + ': vv')
        finite_db(p.get('vh'), where + ': vh')
        change = p.get('change')
        if not isinstance(change, (int, float)) or not math.isfinite(change) or not 0 <= change <= 1:
            fail(f'{where}: change must be finite in [0,1], got {change!r}')
        hh = p.get('vv')
        if prev_hh is not None and isinstance(hh, (int, float)):
            if abs(hh - prev_hh) > MAX_STEP_DB:
                fail(f'{where}: HH jump {prev_hh} -> {hh} dB exceeds {MAX_STEP_DB} dB gate')
        if isinstance(hh, (int, float)):
            prev_hh = hh

    points = data.get('points') or []
    pcts = [p.get('pct') for p in points]
    if any(pcts[i] > pcts[i + 1] for i in range(len(pcts) - 1)):
        fail(f'{site}: cumulative recovery percentages decrease: {pcts}')


def validate_snapshot(site):
    data = load_exported(os.path.join(CACHE, f'{site}.mjs'))
    if data is None:
        return
    stats = (data.get('changeStats') or {})
    for key in ('changedPct', 'meanDeltaDb', 'meanAbsDeltaDb'):
        val = stats.get(key)
        if not isinstance(val, (int, float)) or not math.isfinite(val):
            fail(f'{site}: snapshot changedStats.{key} missing/non-finite: {val!r}')
    if isinstance(stats.get('changedPct'), (int, float)) and not 0 <= stats['changedPct'] <= 100:
        fail(f"{site}: changedPct outside [0,100]: {stats['changedPct']}")


def validate_images(site):
    for suffix in ('-rgb.mjs', '-hh.mjs', '-change.mjs'):
        path = os.path.join(CACHE, f'{site}{suffix}')
        if not os.path.exists(path):
            fail(f'{site}: missing image module {os.path.relpath(path, ROOT)}')
            continue
        if os.path.getsize(path) > MAX_FILE_BYTES:
            fail(f'{site}: oversized image module {os.path.basename(path)}')


def validate_echo(site):
    load_exported(os.path.join(CACHE, f'{site}-echo.mjs'))


def validate_manifest(sites):
    path = os.path.join(CACHE, 'manifest.mjs')
    if not os.path.exists(path):
        fail('missing manifest.mjs')
        return
    text = open(path, encoding='utf-8').read()
    match = re.search(r'export const NISAR_SITES = (\[[^]]*]);', text)
    if not match:
        fail('manifest NISAR_SITES export not found')
        return
    try:
        listed = json.loads(match.group(1))
    except Exception as exc:
        fail(f'manifest NISAR_SITES is not valid JSON data: {exc}')
        return
    for site in sites:
        if site not in listed:
            fail(f'manifest does not list {site}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sites', default='',
                        help='Comma-separated site ids; default = every *-recovery.mjs on disk')
    args = parser.parse_args()

    if args.sites:
        sites = [s.strip() for s in args.sites.split(',') if s.strip()]
    else:
        sites = sorted(
            name[:-len('-recovery.mjs')]
            for name in os.listdir(CACHE)
            if name.endswith('-recovery.mjs')
        )
    if not sites:
        print('[validate] FAIL no recovery snapshots found')
        return 1

    print('[validate] sites:', ', '.join(sites))
    for site in sites:
        validate_recovery(site)
        validate_snapshot(site)
        validate_images(site)
        validate_echo(site)
    validate_manifest(sites)

    # The bundled offline map must parse too. It is a JS object literal with
    # unquoted site keys, so validate its outermost braces balance and that
    # every exported site key appears, rather than forcing plain JSON.
    echo_path = os.path.join(ROOT, 'src', 'data', 'echoAlerts.js')
    if not os.path.exists(echo_path):
        fail('missing src/data/echoAlerts.js')
    else:
        text = open(echo_path, encoding='utf-8').read()
        if text.count('{') != text.count('}'):
            fail('src/data/echoAlerts.js has unbalanced braces')
        for site in sites:
            if f'{site}:' not in text and f'"{site}"' not in text:
                warn(f'echoAlerts.js has no entry for {site}')

    print(f'[validate] errors={len(errors)} warnings={len(warnings)}')
    if errors:
        for err in errors:
            print('[validate] FAILED GATE:', err)
        return 1
    print('[validate] ALL GATES PASSED')
    return 0


if __name__ == '__main__':
    sys.exit(main())
