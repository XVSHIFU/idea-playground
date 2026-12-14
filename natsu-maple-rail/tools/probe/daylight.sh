#!/usr/bin/env bash
# Run from natsu-maple-rail after npm ci and npm install --prefix tools/probe.
# Requires EGL and GLES 3, Mesa llvmpipe, Node 22+, ffmpeg (movies only).
set -euo pipefail
export VER=year15 D="${D:-$(mktemp -d)}" LP_NUM_THREADS="${LP_NUM_THREADS:-7}" LIBGL_ALWAYS_SOFTWARE=1
mkdir -p "$D"
echo "Output: $D"
work=$(mktemp -d tools/probe/year-XXXXXXXX)
trap 'rm -rf "$work"' EXIT
cp tools/probe/{window-run,gl}.mjs "$work"
builder=node_modules/.bin/esbuild
for pair in ride:year15 company:wardrobe quality:adapt13 exposure:exposure;do
  "$builder" "src/${pair%:*}.ts" --bundle --format=esm --platform=node --packages=external --outfile="$work/${pair#*:}.mjs"
done
"$builder" tools/probe/windows.ts --bundle --platform=node --outfile="$work/windows.cjs"
TWO=1 node "$work/windows.cjs" "$D"
"$builder" tests/coast.ts --bundle --platform=node --outfile="$work/shiomi.cjs"
TIDE_DIR="$D" node "$work/shiomi.cjs"
node tools/probe/coast-cut.mjs
case ${1:-measure} in
  stay|rooms|journeys)
    "$builder" tests/life.ts --bundle --platform=node --outfile="$work/life.cjs"
    LIFE_DIR="$D" node "$work/life.cjs"
    case "$1" in
      stay)
        node tools/probe/stay.mjs
        BENCH=1 SAMPLES=livebench NAME=traffic node --expose-gc "$work/window-run.mjs" 960 540 1 ;;
      rooms)
        SAMPLES=scenes NAME=room node "$work/window-run.mjs" 1920 1080 2 ;;
      journeys)
        "$builder" tools/mix.ts --bundle --packages=external --platform=node --format=esm --outfile="$work/sound.mjs"
        for id in miss night pass; do
          node "$work/sound.mjs" "$D/$id.json" "$D/$id-audio.json" "$work/field.raw" 8
          SAMPLES=$id NAME=film$id VIDEO=1 node "$work/window-run.mjs" 960 540 1 |
            ffmpeg -loglevel error -y -f rawvideo -pixel_format rgba -video_size 960x540 -framerate 8 -i - \
              -f s16le -ar 32000 -ac 2 -i "$work/field.raw" -vf vflip -c:v libx264 -preset veryfast \
              -threads 3 -pix_fmt yuv420p -crf 18 -g 32 -c:a aac -b:a 128k -movflags +faststart "$D/$id.mp4"
        done ;;
    esac ;;
  frames)
    NAME=hd SAMPLES=views node "$work/window-run.mjs" 1920 1080 2 ;;
  movies)
    "$builder" tools/mix.ts --bundle --packages=external --platform=node --format=esm --outfile="$work/sound.mjs"
    for id in fuji summer port; do
      node "$work/sound.mjs" "$D/$id.json" "$D/$id-audio.json" "$work/field.raw" 12
      SAMPLES=$id NAME=film$id VIDEO=1 node "$work/window-run.mjs" 960 540 1 |
        ffmpeg -loglevel error -y -f rawvideo -pixel_format rgba -video_size 960x540 -framerate 12 -i - \
          -f s16le -ar 32000 -ac 2 -i "$work/field.raw" -vf vflip -c:v libx264 -preset veryfast \
          -threads 3 -pix_fmt yuv420p -crf 18 -g 48 -c:a aac -b:a 128k -movflags +faststart "$D/$id.mp4"
    done ;;
  measure)
    export BENCH=1
    for sample in commute branch shifts;do
      SAMPLES=$sample NAME=year15$sample node --expose-gc "$work/window-run.mjs" 960 540 1
    done
    for pass in cold warm;do SAMPLES=probe NAME=year15$pass node "$work/window-run.mjs" 960 540 1;done ;;
  *) echo 'Use measure, frames, movies, stay, rooms or journeys' >&2;exit 2 ;;
esac
