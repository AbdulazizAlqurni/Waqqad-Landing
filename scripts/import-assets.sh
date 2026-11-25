#!/usr/bin/env bash
# Copies the binary assets (client, product and provider logos, icons, the CR certificate) from a local checkout of
# the live-site repository (AbdulazizAlqurni/waqqad-est). Needed only when this repository was received without
# its binary files (for example from a text-only push). Usage: ./scripts/import-assets.sh ../waqqad-est
set -euo pipefail
S="${1:?path to a waqqad-est checkout}"
R="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$R/public/docs" "$R/src/assets/products" "$R/src/assets/clients" "$R/src/assets/techstack"
cp "$S"/public/{apple-touch-icon.png,favicon-48.png,favicon-96.png,favicon.ico,icon-192.png,icon-512.png,og-image.png} "$R/public/"
cp "$S/public/lovable-uploads/CrCertificate_Ar.pdf" "$R/public/docs/cr-certificate.pdf"
cp "$S/public/lovable-uploads/moc-logo.png" "$R/public/moc-logo.png"
cp "$S"/src/assets/clients/*.{png,jpg} "$R/src/assets/clients/"
cp "$S"/src/assets/techstack/*.png "$R/src/assets/techstack/"
for p in hafez makoom masar miqdar mosaed oboor; do cp "$S/src/assets/$p-logo.png" "$R/src/assets/products/"; done
echo "assets imported into $R"
