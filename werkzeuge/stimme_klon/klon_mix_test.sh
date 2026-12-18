#!/bin/bash
S=/tmp/claude-0/s/174053081317/scratchpad; cd $S/klon2/de
TB="Ask it to open an app, read your emails, or check your calendar, and it does it. And if you're stuck, it can even look at your screen and help you out. And no, you don't need to code. Just paste the setup guide into Claude Code and tell it to install it."
TA="You just say Ultron and it talks back in under a second. $TB"
PT='Hey, schön, dass du da bist! Heute schauen wir uns an, wie dein Körper wirklich funktioniert. Klar erklärt, mit Studien belegt, und ganz ohne Mythen. Denn dein Gehirn braucht Energie, genau wie deine Muskeln.'
gen() { t0=$(date +%s)  # name prompt prompttext text
  curl -s -m 1800 -H "Expect:" -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    -F "ref_audio=@$2" --form-string "ref_text=$3" --form-string "text=$4" --form-string seed=1153 \
    --form-string guidance_scale=2.5 -o "$1.wav"; echo "$1 $(( $(date +%s) - t0 ))s"; }
H1='Kre-atin kennst du für Muskeln.'; H2='Aber dein Gehirn nutzt denselben Energie-Puffer.'
KR='Kre-atinin tsu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Tsystatin C und Eiweiß im Urin mehr als Kre-atinin.'
gen MX_h1 $S/klon2/de/prompt_mix.wav "$TB $PT" "$H1"
gen MX_h2 $S/klon2/de/prompt_mix.wav "$TB $PT" "$H2"
gen MX_kr $S/klon2/de/prompt_mix.wav "$TB $PT" "$KR"
gen RO_h1 $S/klon2/ref/ref_A.wav "" "$H1"
gen RO_h2 $S/klon2/ref/ref_A.wav "" "$H2"
gen RO_kr $S/klon2/ref/ref_A.wav "" "$KR"
echo FERTIG
