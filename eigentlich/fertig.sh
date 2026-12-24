#!/usr/bin/env bash
# Nach der Stimme: fertig.sh <NN> <arbeitsordner> <name>   → <name>.mp4 (Original) und drive/<name>.mp4 (unter 7 MB)
# Der Arbeitsordner ist der --out-Ordner von stimme.py. PY = Python mit numpy, scipy, soundfile.
set -euo pipefail
HIER="$(cd "$(dirname "$0")" && pwd)"; F="$HIER/folge$1"; A="$2"; N="$3"; PY="${PY:-python3}"
echo "window.TIMING=$(cat "$A/tts/timing.json");" > "$F/timing.js"
cd "$HIER/web"; node render.js "$F" klang "$A/klang.json"
"$PY" "$HIER/ton.py" "$A/audio/voice.wav" "$A/klang.json" "$A/ton.wav"
[ "${NUR_TON:-}" ] || node render.js "$F" film "$A/bild.mp4" | tail -1
ffmpeg -v error -y -i "$A/bild.mp4" -i "$A/ton.wav" -c:v copy -c:a aac -b:a 192k -movflags +faststart "$A/$N.mp4"
mkdir -p "$A/drive"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/$N.mp4"); V=$("$PY" -c "print(int(6.35e6*8/$D/1000-98))")
X=(-c:v libx264 -preset slow -tune animation -b:v "${V}k" -passlogfile "$A/drive/p" -pix_fmt yuv420p)
ffmpeg -v error -y -i "$A/$N.mp4" "${X[@]}" -pass 1 -an -f null -
ffmpeg -v error -y -i "$A/$N.mp4" "${X[@]}" -pass 2 -c:a aac -b:a 96k -movflags +faststart "$A/drive/$N.mp4"
rm -f "$A"/drive/p-*; ls -l "$A/$N.mp4" "$A/drive/$N.mp4"
