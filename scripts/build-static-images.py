#!/usr/bin/env python3
"""Extract the committed base64 NISAR RGB composites into public/nisar/ as
WebP for a static, always-on image fallback (offline + online, no API needed).

Reads server/cache/nisar/<site>-rgb.mjs (each exports `<site>RgbBase64`),
decodes the base64 and writes public/nisar/<site>-rgb.webp — the one asset
src/services/sarApi.js actually requests (fallbackImageUrl). The HH and change
composites stay server-side in the manifest; they are not shipped as files.

WebP keeps the same pixels at roughly a quarter of the PNG size, so the whole
fallback set costs ~1.3 MB instead of ~5 MB.

Run:  .venv-nisar/bin/python scripts/build-static-images.py
"""

import base64
import io
import os
import re

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, 'server', 'cache', 'nisar')
OUT = os.path.join(ROOT, 'public', 'nisar')

QUALITY = 82


def log(*a):
    print('[static-images]', *a, flush=True)


def extract_base64(path):
    """The .mjs files are `export const x = { before: '...', after: '...' };`.
    Grab the longest base64 string in the file — that is the composite."""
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
        path = os.path.join(CACHE, f'{site}-rgb.mjs')
        b64 = extract_base64(path)
        if not b64:
            continue
        image = Image.open(io.BytesIO(base64.b64decode(b64))).convert('RGB')
        out_path = os.path.join(OUT, f'{site}-rgb.webp')
        image.save(out_path, 'WEBP', quality=QUALITY, method=6)
        count += 1
    log('wrote', count, 'WebP fallbacks to public/nisar/ |', len(sites), 'sites')


if __name__ == '__main__':
    main()
