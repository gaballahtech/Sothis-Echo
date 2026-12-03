#!/usr/bin/env python3
"""Extract the committed base64 NISAR PNGs into public/nisar/ for a static,
always-on image fallback (offline + online, no API needed).

Reads server/cache/nisar/<site>-rgb.mjs / -hh.mjs / -change.mjs (each exports
`<site><Kind>Base64`), decodes the base64, and writes
public/nisar/<site>-<kind>.png.

Run:  .venv-nisar/bin/python scripts/build-static-images.py
"""

import base64
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, 'server', 'cache', 'nisar')
OUT = os.path.join(ROOT, 'public', 'nisar')

KINDS = ('rgb', 'hh', 'change')


def log(*a):
    print('[static-images]', *a, flush=True)


def extract_base64(path):
    """The .mjs files are `export const x = { before: '...', after: '...' };`
    (rgb) or `export const x = '...';` (hh/change). Grab the longest base64
    string in the file — that is the image payload."""
    with open(path, encoding='utf-8') as handle:
        text = handle.read()
    candidates = re.findall(r"'([A-Za-z0-9+/=]{500,})'", text)
    if not candidates:
        return None
    return max(candidates, key=len)


def main():
    os.makedirs(OUT, exist_ok=True)
    sites = sorted(
        f[:-len('-rgb.mjs')]
        for f in os.listdir(CACHE)
        if f.endswith('-rgb.mjs')
    )
    count = 0
    for site in sites:
        for kind in KINDS:
            path = os.path.join(CACHE, f'{site}-{kind}.mjs')
            if not os.path.exists(path):
                continue
            b64 = extract_base64(path)
            if not b64:
                continue
            out_path = os.path.join(OUT, f'{site}-{kind}.png')
            with open(out_path, 'wb') as handle:
                handle.write(base64.b64decode(b64))
            count += 1
    log('wrote', count, 'PNGs to public/nisar/ |', len(sites), 'sites')


if __name__ == '__main__':
    main()