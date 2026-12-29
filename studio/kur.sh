#!/bin/bash
# Ses modelini ve Python paketlerini kurar (depo dışına).
set -e
D=/home/user/ses-model; U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0; mkdir -p $D
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $D/$f ] || { curl -fsSL -o $D/$f.part $U/$f && mv $D/$f.part $D/$f; }; done
[ -x $D/v/bin/python ] || python3 -m venv $D/v
$D/v/bin/pip install -q kokoro-onnx==0.7.0 soundfile==0.14.0
echo hazir
