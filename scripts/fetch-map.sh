#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
cache="$PWD/node_modules/.cache/travel-map"
target="$PWD/public/map"
mkdir -p "$cache" "$target"
temp=$(mktemp -d "$cache/fetch.XXXXXX")
trap 'rm -rf "$temp"' EXIT
out="$temp/map"
mkdir "$out"
download() { curl -fsSL --retry 3 --connect-timeout 12 "$1" -o "$2"; }

cli=$(command -v pmtiles || echo "$cache/pmtiles")
if [[ ! -x "$cli" ]]; then
  version=1.31.2
  platform="$(uname -s)_$(uname -m)"
  case "$platform" in
    Darwin_arm64) sha=40528f7f616fcbf91207cd48c8fc023d213f6d86c0cbf1f748732803d1880f3d ;;
    Darwin_x86_64) sha=1f0dc02eee6c58312dd6c509faee1b5c32f0596568af1bf51f1b034e7a88a65b ;;
    Linux_arm64|Linux_aarch64) platform=Linux_arm64; sha=f8bd47e7ea866863489cad588fbaf2f31f42e5821f7a03f009b3769f05801cb1 ;;
    Linux_x86_64) sha=3ed7dbf4ec2e6dfe5e25b6f70d1ffc932729f93c86db353bf514dd71010a312f ;;
    *) echo "No bundled CLI for $platform. Put go-pmtiles on PATH." >&2; exit 1 ;;
  esac
  file="go-pmtiles_${version}_$platform.tar.gz"
  if [[ "$platform" = Darwin* ]]; then file="go-pmtiles-${version}_$platform.zip"; fi
  download "https://github.com/protomaps/go-pmtiles/releases/download/v$version/$file" "$temp/$file"
  if command -v shasum >/dev/null; then
    echo "$sha  $temp/$file" | shasum -a 256 -c -
  else
    echo "$sha  $temp/$file" | sha256sum -c -
  fi
  if [[ "$platform" = Darwin* ]]; then
    unzip -q "$temp/$file" pmtiles -d "$temp"
  else
    tar -xzf "$temp/$file" -C "$temp" pmtiles
  fi
  mv "$temp/pmtiles" "$cli"
fi

for days in {0..7}; do
  datekey=$(node -p "new Date(Date.now()-$days*86400000).toISOString().slice(0,10).replaceAll('-','')")
  url="https://build.protomaps.com/$datekey.pmtiles"
  status=$(curl -sSL --max-time 12 --max-filesize 127 -r 0-126 -o "$temp/header" -w '%{http_code}' "$url" || true)
  if [[ "$status" = 206 && "$(head -c 7 "$temp/header")" = PMTiles ]]; then break; fi
  url=""
done
if [[ -z "$url" ]]; then echo "No recent Protomaps range build available" >&2; exit 1; fi
echo "Extracting $url"
extract() {
  local file=$1
  shift
  for attempt in 1 2 3; do
    if "$cli" extract "$url" "$file" "$@"; then return 0; fi
    rm -f "$file"
    sleep "$attempt"
  done
  return 1
}
extract "$out/world.pmtiles" --maxzoom=6
node -e 'for (const r of require("./src/engine/regions.json")) console.log(r.name, r.bbox.join(","), r.maxZoom)' > "$temp/regions"
while read -r name bbox zoom; do
  file="$out/$name.pmtiles"
  while (( zoom >= 7 )); do
    echo "Extracting $name z7–$zoom"
    args=(--minzoom=7 --maxzoom="$zoom" --bbox="$bbox")
    estimate=$("$cli" extract "$url" "$file" "${args[@]}" --dry-run 2>&1) || { echo "$estimate" >&2; exit 1; }
    echo "$estimate"
    if ! echo "$estimate" | grep -Eq 'archive size of ([3-9][0-9]{2}|[1-9][0-9]{3,}) MB|archive size of .* GB'; then
      extract "$file" "${args[@]}"
      if (( $(wc -c < "$file") <= 300000000 )); then break; fi
      rm "$file"
    fi
    zoom=$((zoom-1))
  done
  test -s "$file"
done < "$temp/regions"

assets=https://raw.githubusercontent.com/protomaps/basemaps-assets/main
mkdir -p "$out/fonts/Noto Sans Medium" "$out/sprites"
for first in 0 256 512 768 7680 8192; do
  range="$first-$((first+255)).pbf"
  download "$assets/fonts/Noto%20Sans%20Medium/$range" "$out/fonts/Noto Sans Medium/$range"
done
download "$assets/fonts/OFL.txt" "$out/fonts/OFL.txt"
for name in light dark; do
  for ext in png json; do download "$assets/sprites/v4/$name.$ext" "$out/sprites/$name.$ext"; done
done
download https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HSMIF8y.ttf "$out/BeVietnamPro-Bold.ttf"
download https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/OFL.txt "$out/BeVietnamPro-OFL.txt"
# Publish only after every archive and asset has downloaded successfully.
# Include existing unrelated assets when checking the final directory size.
node - "$target" "$out" <<'NODE'
const fs = require("node:fs")
const files = new Map()
for (const dir of process.argv.slice(2)) {
  for (const name of fs.readdirSync(dir, {recursive: true})) {
    const stat = fs.statSync(dir + "/" + name)
    if (stat.isFile()) files.set(name, stat.size)
  }
}
const bytes = [...files.values()].reduce((sum, size) => sum + size, 0)
if (bytes >= 1e9) throw Error("Map exceeds 1 GB. Reduce maxZoom in src/engine/regions.json.")
console.log("Total map bytes:", bytes)
NODE
cp -R "$out/fonts" "$out/sprites" "$target/"
mv "$out/"*.ttf "$out/"*.txt "$out/"*.pmtiles "$target/"
du -sh "$target"/*
