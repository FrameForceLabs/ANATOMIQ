#!/bin/bash
# Vier Kanalstimmen per Voice Design (VoxCPM2, Apache-2.0), gleicher Probetext
cd /tmp/claude-0/s/174053081317/scratchpad/vs/kandidaten
TXT='Kreatinin zu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden.'
gen() { # name seed description
  curl -s -m 1800 -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    --form-string "instruct=$3" --form-string "text=$TXT" --form-string seed=$2 -D "$1.h" -o "$1.wav"
  echo "$1 $(grep -i 'x-gen-time' $1.h | tr -d '\r') $(grep -i 'x-audio-duration' $1.h | tr -d '\r')"
}
gen A_mann_jung 11 'A young German man in his late twenties, warm and clear voice, energetic and curious, enthusiastic science explainer, crisp articulation, lively pace'
gen B_frau_jung 23 'A young German woman in her late twenties, bright and confident voice, enthusiastic science communicator, clear articulation, lively and engaging intonation'
gen C_mann_ruhig 37 'A German man in his thirties, slightly deep and warm voice, calm but engaged, trustworthy documentary narrator, clear diction'
gen D_frau_podcast 41 'A young German woman, warm mid-range voice, friendly and curious, like a podcast host explaining medicine, natural and lively'
echo FERTIG
