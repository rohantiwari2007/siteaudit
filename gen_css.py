#!/usr/bin/env python3
"""Builds frontend/css/styles.css by joining css-src/*.css in filename order.
Edit the files in css-src/ (one per area), then run this script (build.sh does it for you).
Order matters: later files override earlier ones, so keep the numeric prefixes."""
import glob, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
parts = sorted(glob.glob(os.path.join(root, "css-src", "*.css")))
out = "/* GENERATED from css-src/*.css by tools-src/gen_css.py — edit those files, not this one. */\n"
out += "".join(open(p, encoding="utf-8").read() for p in parts)
open(os.path.join(root, "frontend", "css", "styles.css"), "w", encoding="utf-8").write(out)
print("styles.css built from", len(parts), "files,", len(out.splitlines()), "lines")
