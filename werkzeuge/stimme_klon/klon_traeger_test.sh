#!/bin/bash
# Träger-Test: deutsches Einleitewort vor kurzen Zeilen (Klon direkt aus der Original-Vorlage).
S=/tmp/claude-0/s/174053081317/scratchpad; mkdir -p $S/klon2/tr; cd $S/klon2/tr
TB="Ask it to open an app, read your emails, or check your calendar, and it does it. And if you're stuck, it can even look at your screen and help you out. And no, you don't need to code. Just paste the setup guide into Claude Code and tell it to install it."
TA="You just say Ultron and it talks back in under a second. $TB"
gen() { t0=$(date +%s)
  curl -s -m 1800 -H "Expect:" -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    -F "ref_audio=@$S/klon2/ref/ref_A.wav" --form-string "ref_text=$TA" --form-string "text=$3" --form-string seed=$2 \
    --form-string guidance_scale=2.5 -o "$1.wav"; echo "$1 $(( $(date +%s) - t0 ))s"; }
gen TR_h1_s1153 1153 'Also gut. Kre-atin kennst du für Muskeln.'
gen TR_h2_s1153 1153 'Also gut. Aber dein Gehirn nutzt denselben Energie-Puffer.'
gen TR_h1_s1190 1190 'Also gut. Kre-atin kennst du für Muskeln.'
gen TR_h2_s1190 1190 'Also gut. Aber dein Gehirn nutzt denselben Energie-Puffer.'
gen NO_h1_s1190 1190 'Kre-atin kennst du für Muskeln.'
gen NO_h2_s1190 1190 'Aber dein Gehirn nutzt denselben Energie-Puffer.'
echo FERTIG
