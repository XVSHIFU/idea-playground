#!/usr/bin/env bash
# Run from natsu-maple-rail after npm ci and npm install --prefix tools/probe.
# Requires EGL and GLES 3, Mesa llvmpipe, Node 22+, ffmpeg (movies only).
set -euo pipefail
export D="${D:-$(mktemp -d)}" LP_NUM_THREADS="${LP_NUM_THREADS:-7}" LIBGL_ALWAYS_SOFTWARE=1
mkdir -p "$D"
echo "Output: $D"
work=$(mktemp -d tools/probe/year-XXXXXXXX)
trap 'rm -rf "$work"' EXIT
cp tools/probe/{window-run,gl}.mjs "$work"
builder=node_modules/.bin/esbuild
for pair in ride:year13 company:wardrobe quality:adapt13 exposure:exposure;do
  "$builder" "src/${pair%:*}.ts" --bundle --format=esm --platform=node --packages=external --outfile="$work/${pair#*:}.mjs"
done
"$builder" tools/probe/windows.ts --bundle --platform=node --outfile="$work/windows.cjs"
node "$work/windows.cjs" "$D"
cp tools/probe/year-views.json "$D/compare.json"
case ${1:-measure} in
  frames)
    NAME=hd SAMPLES=compare node "$work/window-run.mjs" 1920 1080 2 ;;
  movies)
    "$builder" tools/mix.ts --bundle --packages=external --platform=node --format=esm --outfile="$work/sound.mjs"
    for id in spring summer fall snow fuji; do
      node "$work/sound.mjs" "$D/$id.json" "$D/$id-audio.json" "$work/field.raw" 12
      SAMPLES=$id NAME=film$id VIDEO=1 node "$work/window-run.mjs" 960 540 1 |
        ffmpeg -loglevel error -y -f rawvideo -pixel_format rgba -video_size 960x540 -framerate 12 -i - \
          -f s16le -ar 32000 -ac 2 -i "$work/field.raw" -vf vflip -c:v libx264 -preset veryfast \
          -threads 3 -pix_fmt yuv420p -crf 17 -g 48 -c:a aac -b:a 128k -movflags +faststart "$D/$id.mp4"
    done ;;
  measure)
    export BENCH=1
    for sample in commute shifts;do
      SAMPLES=$sample NAME=year13$sample node "$work/window-run.mjs" 960 540 1
    done
    ADAPT=1 SAMPLES=commute NAME=year13auto node "$work/window-run.mjs" 960 540 1 0 115
    SAMPLES=shifts NAME=gc node --expose-gc "$work/window-run.mjs" 480 270 1 106 186 ;;
  *) echo 'Use measure, frames or movies' >&2;exit 2 ;;
esac
