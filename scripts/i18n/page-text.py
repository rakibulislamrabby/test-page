"""Dump the visible text of every exported English page, for before/after diffs.

Usage: python3 scripts/i18n/page-text.py <out dir> <dump dir>
"""

import html
import pathlib
import re
import sys

out_dir, dump_dir = map(pathlib.Path, sys.argv[1:3])
dump_dir.mkdir(parents=True, exist_ok=True)

for page in sorted(out_dir.rglob("index.html")):
    rel = page.relative_to(out_dir)
    if rel.parts[0] in ("th", "id", "ms", "zh", "zh-TW"):
        continue
    source = page.read_text(encoding="utf-8")
    head = "\n".join(
        re.findall(r'<title>[^<]*</title>|<meta name="description"[^>]*>|<link rel="canonical"[^>]*>', source)
    )
    body = re.sub(r"<(script|style|template)\b.*?</\1>", " ", source, flags=re.S)
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r"<[^>]+>", "\n", body)
    lines = [re.sub(r"\s+", " ", html.unescape(line)).strip() for line in body.split("\n")]
    text = "\n".join(line for line in lines if line)
    name = "_".join(rel.parts[:-1]) or "home"
    (dump_dir / f"{name}.txt").write_text(head + "\n" + text + "\n", encoding="utf-8")
