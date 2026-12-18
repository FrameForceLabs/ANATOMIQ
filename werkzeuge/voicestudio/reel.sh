#!/bin/bash
# Neue Kanalstimmen per Voice Design (VoxCPM2, Apache-2.0): Wirkung wie das Reel (tief, druckvoll, schnell), aber eigene, synthetische Stimmen.
cd /tmp/claude-0/s/174053081317/scratchpad/vs/reel
TXT='Kreatinin zu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Zystatin C und Eiweiß im Urin mehr als Kreatinin.'
gen() { # name seed description
  curl -s -m 1800 -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    --form-string "instruct=$3" --form-string "text=$TXT" --form-string seed=$2 -D "$1.h" -o "$1.wav"
  echo "$1 $(grep -i 'x-gen-time' $1.h | tr -d '\r') $(grep -i 'x-audio-duration' $1.h | tr -d '\r')"
}
D1='A German man in his early thirties, deep and resonant voice, confident and punchy, fast-paced social media narrator, high energy, crisp articulation, strong emphasis on key words'
D2='A young German man, low slightly raspy voice, excited and hyped like a viral tech video narrator, rapid delivery, persuasive, direct'
D3='A German man with a deep warm baritone, energetic and urgent storyteller, quick tempo, clear and punchy, like a movie trailer voice but conversational'
D4='A young German man in his late twenties, deep voice, fast and energetic, casual and direct like talking to a friend, crisp consonants, confident'
gen R1_s5 5 "$D1"; gen R2_s5 5 "$D2"; gen R3_s5 5 "$D3"; gen R4_s5 5 "$D4"
gen R1_s13 13 "$D1"; gen R2_s13 13 "$D2"; gen R3_s13 13 "$D3"; gen R4_s13 13 "$D4"
echo FERTIG
