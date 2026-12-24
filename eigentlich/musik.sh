#!/usr/bin/env bash
# Legt einen Song unter ein fertiges Video: musik.sh <video.mp4> <song> <ziel.mp4> [start_s] [prozent]
# 100 % = Song so laut wie die Stimme (-14 LUFS). Wunsch des Nutzers: 34 %, gleichbleibend.
# Songs liegen außerhalb des Repositorys und werden nie committet.
set -euo pipefail
V="$1"; S="$2"; Z="$3"; A="${4:-0}"; P="${5:-34}"
laut() { awk '/^ +I:/{i=$2}END{print i}'; }
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
I=$(ffmpeg -hide_banner -ss "$A" -t "$D" -i "$S" -vn -af ebur128 -f null - 2>&1 | laut)
G=$(python3 -c "import math;print(round(-14-($I)+20*math.log10($P/100),2))"); F=$(python3 -c "print($D-1.2)"); T="$(mktemp -d)"; N=0
for _ in 1 2 3; do
  ffmpeg -v error -y -i "$V" -ss "$A" -t "$D" -i "$S" -filter_complex \
   "[1:a]aresample=48000,volume=${G}dB,afade=t=in:d=0.3,afade=t=out:st=${F}:d=1.2[m];[0:a][m]amix=inputs=2:duration=first:normalize=0,volume=${N}dB,alimiter=limit=0.74:attack=4:release=60:level=disabled,aresample=48000[a]" \
   -map "[a]" -c:a pcm_s16le "$T/t.wav"
  L=$(ffmpeg -hide_banner -i "$T/t.wav" -af ebur128 -f null - 2>&1 | laut); N=$(python3 -c "print(round($N-14-($L),2))")
done
ffmpeg -v error -y -i "$V" -i "$T/t.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$Z"; rm -rf "$T"
ffmpeg -hide_banner -i "$Z" -af ebur128=peak=true -f null - 2>&1 | awk '/^ +I:/{i=$2}/Peak:/{p=$2}END{print "Lautheit",i,"LUFS, Spitze",p,"dBTP"}'
