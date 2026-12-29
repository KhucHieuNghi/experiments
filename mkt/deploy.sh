#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p dist
cp public/robots.txt public/favicon.svg public/modern-seo.png dist/
node english/build.mjs
cp dist/sitemap.xml public/sitemap.xml
cp seo-scope-architecture.md dist/
printf '%s\n' '/seo-scope-architecture.html / 301' '/seo-scope-architecture / 301' > dist/_redirects
printf '%s\n' '/seo-scope-architecture.md' '  Content-Type: text/markdown; charset=utf-8' '  Link: <https://mkt.getgroove.me/>; rel="canonical"' > dist/_headers
if command -v wrangler >/dev/null 2>&1; then exec wrangler deploy "$@"; fi
exec npx --yes wrangler@4.176.2 deploy "$@"
