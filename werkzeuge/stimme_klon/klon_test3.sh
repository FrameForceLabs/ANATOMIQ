#!/bin/bash
# Runde 3: Aussprache-Hilfe im Text (Z am Wortanfang als "Ts", Kreatinin mit getrenntem e-a).
S=/tmp/claude-0/s/174053081317/scratchpad; cd $S/klon2/test
while pgrep -f klon_test2.sh >/dev/null; do sleep 3; done
TB="Ask it to open an app, read your emails, or check your calendar, and it does it. And if you're stuck, it can even look at your screen and help you out. And no, you don't need to code. Just paste the setup guide into Claude Code and tell it to install it."
TA="You just say Ultron and it talks back in under a second. $TB"
gen() { t0=$(date +%s)
  curl -s -m 1800 -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    -F "ref_audio=@$S/klon2/ref/ref_A.wav" --form-string "ref_text=$TA" --form-string "text=$2" --form-string seed=19 \
    --form-string guidance_scale=2.5 -o "$1.wav"; echo "$1 $(( $(date +%s) - t0 ))s"; }
gen TS1 'Tsucker, Tsink und Tsellen: Tsu viel ist nicht automatisch besser. Tsum Beispiel braucht dein Herz tswar Salz, aber tsu viel Salz erhöht den Blutdruck.'
gen TS2 'Kre-atinin tsu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Tsystatin C und Eiweiß im Urin mehr als Kre-atinin.'
gen TS3 'Kreh-atinin tsu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Tsystatin C und Eiweiß im Urin mehr als Kreh-atinin.'
echo FERTIG
