#!/usr/bin/env python3
"""Bump SITE_DATA_VERSION in src/data/sites.js by one.

Format is `<YYYY>.<MM>-real.<N>` (e.g. 2026.11-real.2 -> 2026.11-real.3).
Called by the automated refresh only after every build gate has passed, so a
browser holding the old version knows a fresh snapshot landed.

Usage: .venv-nisar/bin/python scripts/bump-site-version.py [--dry-run]
"""

import re
import sys

PATH = 'src/data/sites.js'
PATTERN = re.compile(r"(export const SITE_DATA_VERSION = '([^']*?)\.(\d+)';)" )


def main():
    dry = '--dry-run' in sys.argv
    with open(PATH, encoding='utf-8') as handle:
        text = handle.read()
    match = PATTERN.search(text)
    if not match:
        raise SystemExit(f'SITE_DATA_VERSION pattern not found in {PATH}')
    old_n = int(match.group(3))
    new_text = PATTERN.sub(
        lambda m: f"export const SITE_DATA_VERSION = '{m.group(2)}.{old_n + 1}';",
        text, count=1,
    )
    line = [ln for ln in new_text.splitlines() if 'SITE_DATA_VERSION' in ln][0]
    print(f'[bump] {old_n} -> {old_n + 1} | {line.strip()}')
    if not dry:
        with open(PATH, 'w', encoding='utf-8') as handle:
            handle.write(new_text)


if __name__ == '__main__':
    main()
