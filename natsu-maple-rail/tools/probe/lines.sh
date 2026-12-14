#!/bin/bash
# From the checkout root. A matched 4.10 directory is required to rerun the baseline.
set -eo pipefail
export D=${D:-/tmp/kohan}
R=${PROBE:-tools/probe}
mkdir -p "$D"
export LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=7 VER=v5
bundle(){ node_modules/.bin/esbuild "$1" --bundle --packages=external --platform=node --format=esm --outfile="$R/$2.mjs"; }
cp tools/probe/walk.json "$D/"
bundle src/ride.ts v5
bundle src/exposure.ts exposure
node_modules/.bin/esbuild tests/lake.ts --bundle --platform=node --outfile="$D/trip.cjs"
LAKE_DIR="$D" node "$D/trip.cjs"
python3 tools/probe/lake-samples.py
unset MSAA SHADOW SWITCH VIDEO DETAIL PRINT MORI
measure(){
 export NAME="$1" SAMPLES="$2"
 echo "$NAME" "$(date -u)"
 BENCH=1 node "$R/five.mjs" 960 540 "$3" 2>"$D/$NAME.log"
 tail -1 "$D/$NAME.log"
}
if [[ -n "$1" ]];then
 bundle "$1/src/ride.ts" old
 for level in 1 0;do VER=old MORI="$1/public/mori/" measure "old$level" walk "$level";done
fi
if [[ -n "$WAIT_FOR_VIDEO" ]];then
 for level in 0 1 2;do
  if [[ $level == 2 ]]; then export MSAA=1;fi
  measure "route$level" every "$level"
 done
 unset MSAA
 measure recovery recheck 0
 while [[ ! -f $D/movies-ready ]];do sleep 2;done
fi
measure new1 walk 1
measure new0 walk 0
measure zones1 regions 1
measure zones0 regions 0
MSAA=1 measure zones2 regions 2
if [[ -z "$WAIT_FOR_VIDEO" ]];then
 for level in 0 1 2;do
  if [[ $level == 2 ]]; then export MSAA=1;fi
  measure "route$level" every "$level"
 done
 unset MSAA
 measure recovery recheck 0
fi
echo done
