#!/bin/sh
set -eu
# Run at repository root with esbuild 0.25.12 on PATH.
# library.js is loaded separately on project pages.
for file in assets renderer content media motion nova journeys studio; do
  test -s "$file.js"
done
for file in assets renderer content media motion nova journeys studio; do
  cat "$file.js"
  printf '\n;\n'
done | esbuild --minify --charset=utf8 --target=es2020 >app.min.js
esbuild --minify --charset=utf8 --target=es2020 --loader=css <studio.css > studio.min.css
