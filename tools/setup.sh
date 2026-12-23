#!/bin/bash
# 新しい環境で1回だけ実行する。音声エンジン一式と描画ライブラリを入れ、最後に SETUP_OK を出す
set -e
T="$(cd "$(dirname "$0")" && pwd)"; VV=${VV:-/home/claude/vv}; mkdir -p "$VV"/{ort,dic}; cd "$VV"
get(){ [ -s "$2" ] || curl -fsSL --retry 3 -o "$2" "$1"; }
W=voicevox_core-0.17.1-cp310-abi3-manylinux_2_34_x86_64.whl
get https://github.com/VOICEVOX/voicevox_core/releases/download/0.17.1/$W $W
get https://github.com/VOICEVOX/onnxruntime-builder/releases/download/voicevox_onnxruntime-1.17.3/voicevox_onnxruntime-linux-x64-1.17.3.tgz ort.tgz
get https://github.com/r9y9/open_jtalk/releases/download/v1.11.1/open_jtalk_dic_utf_8-1.11.tar.gz dic.tgz
get https://raw.githubusercontent.com/VOICEVOX/voicevox_vvm/main/vvms/0.vvm 0.vvm
tar xzf ort.tgz -C ort; tar xzf dic.tgz -C dic
[ -x ve/bin/python ] || python3 -m venv ve
ve/bin/pip -q install ./$W numpy
cd "$T"; npm ci --silent
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
fc-list | grep -q "Noto Sans CJK JP" || (apt-get update -qq && apt-get install -y -qq fonts-noto-cjk)
VV="$VV" "$VV/ve/bin/python" kana.py P036 > /dev/null
node -e "require('./kit.js')"
echo SETUP_OK
