#!/usr/bin/env bash
set -euo pipefail
: "${D:?set D to an output directory}"
export VER=v410 LP_NUM_THREADS=${LP_NUM_THREADS:-7} LIBGL_ALWAYS_SOFTWARE=1
R=${R:-tools/probe}
for key in "$@";do
  rate=12 w=1280 h=720 tier=1
  if [[ $key == tour410 ]];then rate=10 w=960 h=540 tier=0;fi
  if [[ $key == movie* ]];then rate=12 w=1024 h=576 tier=1;fi
  node "$R/mix410.mjs" "$D/$key.json" "$D/$key-audio.json" "$D/$key.pcm" "$rate"
  echo "$(date -u) · $key"
  SAMPLES="$key" NAME="video$key" VIDEO=1 node "$R/run.mjs" "$w" "$h" "$tier" 2>"$D/$key.log" |
  ffmpeg -nostdin -hide_banner -loglevel error -y -f rawvideo -pixel_format rgba -video_size "${w}x${h}" -framerate "$rate" -i - -f s16le -ar 32000 -ac 2 -i "$D/$key.pcm" -vf vflip -c:v libx264 -preset veryfast -threads 3 -pix_fmt yuv420p -crf 18 -g 36 -c:a aac -b:a 128k -movflags +faststart -metadata title="四季环线  4.10 / $key" -metadata comment="Three.js 4.10 offline 1x" "$D/$key.mp4"
  if [[ $key == movie* ]];then
    ffmpeg -nostdin -v error -y -i "$D/$key.mp4" -c:v libx264 -threads 3 -crf 24 -maxrate 2300k -bufsize 3300k -g 30 -c:a copy -movflags +faststart "$D/clip${key:5}.mp4"
  fi
  ffprobe -v error -show_entries format=duration,size -of compact "$D/$key.mp4"
done
