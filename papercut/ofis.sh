#!/bin/bash
# bash ofis.sh pp-klasörü ID... : depodaki pp-NN-ID.mp4/.jpg'den ofis dosyaları (360 px önizleme, 540 px kapak, tam kapak). Tam video depodan iner.
O=$1;shift;cd "$(dirname "$0")/..";for i in "$@";do f=$(ls pp-*-$i.mp4);ffmpeg -v error -y -i $f -vf scale=360:-2 -c:v libx264 -crf 36 -preset medium -threads 2 -c:a aac -b:a 64k -movflags +faststart $O/$i.mp4;ffmpeg -v error -y -i ${f%.mp4}.jpg -vf scale=540:-1 -q:v 4 $O/$i.jpg;cp ${f%.mp4}.jpg $O/$i-kapak.jpg;done
