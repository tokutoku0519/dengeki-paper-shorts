#!/bin/bash
# 使い方: ./build.sh P007 [P010 ...]  … tts.py 実行後に、映像・音声ミックス・カバー・SRT・完成MP4を out/ に作る
set -e
cd "$(dirname "$0")"; PY=${PY:-${VV:-/home/claude/vv}/ve/bin/python}; mkdir -p out
$PY mix.py "$@"
for v in "$@"; do
 node render.js $v
 M=$(ffmpeg -hide_banner -i wav/${v}_mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
 g(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
 ffmpeg -y -loglevel error -i out/${v}_v.mp4 -i wav/${v}_mix.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest out/$v.mp4
done
node cover.js "$@"; $PY srt.py "$@"
for v in "$@"; do echo "$v $(ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of csv=p=0 out/$v.mp4 | tr '\n' ' ') $(ffmpeg -hide_banner -i out/$v.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak):' | tr '\n' ' ')"; done
