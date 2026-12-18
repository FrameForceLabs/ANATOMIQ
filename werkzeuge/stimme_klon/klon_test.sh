#!/bin/bash
# Deutsche Testsätze mit der freigegebenen KI-Stimme des Nutzers (Referenz aus dem Reel, Musik/Effekte per Demucs entfernt).
# K = Fortsetzungs-Klon (Referenz + englisches Transkript), R = nur Referenz (ohne Transkript).
S=/tmp/claude-0/s/174053081317/scratchpad; cd $S/klon2/test
TXT='Kreatinin zu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Zystatin C und Eiweiß im Urin mehr als Kreatinin.'
TB="Ask it to open an app, read your emails, or check your calendar, and it does it. And if you're stuck, it can even look at your screen and help you out. And no, you don't need to code. Just paste the setup guide into Claude Code and tell it to install it."
TA="You just say Ultron and it talks back in under a second. $TB"
gen() { # name ref reftext guidance seed
  t0=$(date +%s)
  curl -s -m 1800 -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    -F "ref_audio=@$S/klon2/ref/$2" --form-string "ref_text=$3" --form-string "text=$TXT" --form-string seed=$5 \
    --form-string guidance_scale=$4 -D "$1.h" -o "$1.wav"
  echo "$1 $(head -1 $1.h | tr -d '\r') $(( $(date +%s) - t0 ))s"
}
gen K_B_g25 ref_B.wav "$TB" 2.5 19
gen R_B_g25 ref_B.wav "" 2.5 19
gen K_B_g20 ref_B.wav "$TB" 2.0 19
gen K_A_g25 ref_A.wav "$TA" 2.5 19
gen K_B_g30 ref_B.wav "$TB" 3.0 19
echo FERTIG
