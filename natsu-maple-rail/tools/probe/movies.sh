#!/usr/bin/env bash
# Run after compiling the render, audio and July replay entries.
set -euo pipefail
export LP_NUM_THREADS=${LP_NUM_THREADS:-7}
probe=${PROBE:-tools/probe}
: "${D:?set D to the capture directory}"
for key in "$@"; do
  echo "$key" "$(date -u)"
  node "$probe/mix41.mjs" "$D/$key.json" "$D/$key-audio.json" "$D/$key.pcm" 15
  VER=v41 SAMPLES="$key" NAME="video$key" VIDEO=1 node "$probe/run.mjs" 1280 720 1 2>"$D/$key.log" |
  ffmpeg -hide_banner -loglevel error -y -f rawvideo -pixel_format rgba -video_size 1280x720 -framerate 15 -i - -f s16le -ar 32000 -ac 2 -i "$D/$key.pcm" -vf vflip -c:v libx264 -preset veryfast -threads 3 -pix_fmt yuv420p -crf 18 -g 45 -c:a aac -b:a 144k -movflags +faststart -metadata title="盛夏的云与风 ・ 4.1 / $key" -metadata comment="Three.js 4.1 · 离线逐帧 · 原速回放 15 fps" "$D/$key.mp4"
  ffprobe -v error -show_entries format=duration,size -of compact "$D/$key.mp4"
done
