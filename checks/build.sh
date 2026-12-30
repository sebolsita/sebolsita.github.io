#!/bin/sh
set -eu
# Run at repository root with esbuild 0.25.12 on PATH.
# library.js is loaded separately on project pages.
# Keep the embedded shader in sync with its editable source.
node -e 'const fs=require("node:fs"),s=fs.readFileSync("assets.js","utf8"),i=s.indexOf(";const assets=");if(i<0) throw Error("Missing texture manifest");fs.writeFileSync("assets.js","const fragmentSource="+JSON.stringify(fs.readFileSync("world.frag","utf8"))+s.slice(i))'
for file in assets renderer content media motion nova journeys studio; do
  test -s "$file.js"
done
for file in assets renderer content media motion nova journeys studio; do
  cat "$file.js"
  printf '\n;\n'
done | esbuild --minify --charset=utf8 --target=es2020 >app.min.js
esbuild --minify --charset=utf8 --target=es2020 --loader=css <studio.css > studio.min.css
