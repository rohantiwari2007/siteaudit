#!/bin/bash
# Minify frontend/ -> dist/frontend/ (sources stay readable in frontend/).
set -e
cd "$(dirname "$0")"
ESB=${ESBUILD:-/tmp/claude-0/eb/node_modules/.bin/esbuild}
python3 tools-src/gen_css.py >/dev/null
rm -rf dist && mkdir -p dist && cp -r frontend dist/frontend
for f in dist/frontend/js/*.js dist/frontend/js/report/*.js dist/frontend/js/reports/*.js; do $ESB "$f" --minify --target=es2022 --format=esm --allow-overwrite --outfile="$f" --log-level=error; done
$ESB dist/frontend/css/styles.css --minify --allow-overwrite --outfile=dist/frontend/css/styles.css --log-level=error
du -cb frontend/js/*.js frontend/js/report/*.js frontend/js/reports/*.js frontend/css/*.css | tail -1; du -cb dist/frontend/js/*.js dist/frontend/js/report/*.js dist/frontend/js/reports/*.js dist/frontend/css/*.css | tail -1
