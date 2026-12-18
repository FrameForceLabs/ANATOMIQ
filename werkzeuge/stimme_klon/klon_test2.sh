#!/bin/bash
# Zweite Runde: lange Referenz (A), mehrere Seeds und ein Satz mit vielen Z-Lauten.
S=/tmp/claude-0/s/174053081317/scratchpad; cd $S/klon2/test
TXT='Kreatinin zu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Zystatin C und Eiweiß im Urin mehr als Kreatinin.'
TZ='Zucker, Zink und Zellen: Zu viel ist nicht automatisch besser. Zum Beispiel braucht dein Herz zwar Salz, aber zu viel Salz erhöht den Blutdruck.'
TB="Ask it to open an app, read your emails, or check your calendar, and it does it. And if you're stuck, it can even look at your screen and help you out. And no, you don't need to code. Just paste the setup guide into Claude Code and tell it to install it."
TA="You just say Ultron and it talks back in under a second. $TB"
gen() { # name text guidance seed
  t0=$(date +%s)
  curl -s -m 1800 -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    -F "ref_audio=@$S/klon2/ref/ref_A.wav" --form-string "ref_text=$TA" --form-string "text=$2" --form-string seed=$4 \
    --form-string guidance_scale=$3 -o "$1.wav"
  echo "$1 $(( $(date +%s) - t0 ))s"
}
gen K_A_g25_s7 "$TXT" 2.5 7
gen K_A_g25_s31 "$TXT" 2.5 31
gen K_A_g20_s19 "$TXT" 2.0 19
gen Z_A_g25_s19 "$TZ" 2.5 19
gen Z_A_g25_s7 "$TZ" 2.5 7
echo FERTIG
