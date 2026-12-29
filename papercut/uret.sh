#!/bin/bash
# bash uret.sh ID cikti.mp4 : render + ses + kontrol özeti
set -e
node render.js $1; ffmpeg -v error -y -f concat -i $1.txt -i $1_mix.wav -af loudnorm=I=-14:TP=-1.5 -c:v copy -c:a aac -b:a 160k -ar 48000 -shortest -movflags +faststart ../$2
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 ../$2; ffmpeg -hide_banner -i ../$2 -af volumedetect -vn -f null - 2>&1 | grep -E "mean|max_v"; ffmpeg -v error -y -i ../$2 -vf "fps=2,scale=180:-1,tile=11x5" -frames:v 1 $1_son.png
