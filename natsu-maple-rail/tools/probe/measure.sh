#!/usr/bin/env bash
# Run from the app root. The supplied 4.1 release must be unpacked separately.
set -euo pipefail
previous=$(realpath "${1:?Pass the extracted 4.1 directory}")
export D=$(realpath -m "${2:-tools/probe/results}")
export LP_NUM_THREADS=${LP_NUM_THREADS:-7}
mkdir -p "$D"
probe=${PROBE:-tools/probe}
cp tools/probe/{walk,pair,perf}.json "$D/"
bundle() {
  node_modules/.bin/esbuild "$1" --bundle --packages=external --platform=node --format=esm --outfile="$probe/$2.mjs"
}
bundle src/ride.ts v410
bundle "$previous/src/ride.ts" v41
unset MSAA SHADOW SWITCH VIDEO DETAIL
export BENCH=1
for level in 0 1 2; do
  if [[ $level = 2 ]]; then export MSAA=1; fi
  for sample in perf walk; do
    if [[ $sample = walk && $level = 2 ]]; then continue; fi
    if [[ $sample = perf ]]; then
      export SHADOW=1
      tag=std
      order=(v41 v410)
    else
      unset SHADOW
      tag=live
      order=(v410 v41)
    fi
    for VER in "${order[@]}"; do
      export VER
      if [[ $VER = v41 ]]; then export MORI="$previous/public/mori/"; else unset MORI; fi
      name="${VER}${tag}$level"
      echo "$name" "$(date -u)"
      NAME="$name" SAMPLES="$sample" node "$probe/run.mjs" 960 540 "$level" 2>"$D/$name.log"
      tail -1 "$D/$name.log"
    done
  done
done
python3 tools/probe/report.py "$D"
