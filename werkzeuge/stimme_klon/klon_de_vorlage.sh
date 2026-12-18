#!/bin/bash
# Deutsche Sprechvorlage aus der freigegebenen KI-Stimme (englische Vorlage → deutscher Klon), mehrere Seeds.
S=/tmp/claude-0/s/174053081317/scratchpad; cd $S/klon2/de
TB="Ask it to open an app, read your emails, or check your calendar, and it does it. And if you're stuck, it can even look at your screen and help you out. And no, you don't need to code. Just paste the setup guide into Claude Code and tell it to install it."
TA="You just say Ultron and it talks back in under a second. $TB"
TXT='Hey, schön, dass du da bist! Heute schauen wir uns an, wie dein Körper wirklich funktioniert. Klar erklärt, mit Studien belegt, und ganz ohne Mythen. Denn dein Gehirn braucht Energie, genau wie deine Muskeln.'
for seed in 19 31 7 43; do t0=$(date +%s)
  curl -s -m 1800 -H "Expect:" -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    -F "ref_audio=@$S/klon2/ref/ref_A.wav" --form-string "ref_text=$TA" --form-string "text=$TXT" --form-string seed=$seed \
    --form-string guidance_scale=2.5 -o "DE_s$seed.wav"; echo "DE_s$seed $(( $(date +%s) - t0 ))s"; done
echo FERTIG
