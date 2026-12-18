#!/bin/bash
# Zweite Generation: deutsche Sprechvorlage (aus der KI-Stimme des Nutzers) → kurze und lange Testzeilen.
S=/tmp/claude-0/s/174053081317/scratchpad; cd $S/klon2/de
PT='Hey, schön, dass du da bist! Heute schauen wir uns an, wie dein Körper wirklich funktioniert. Klar erklärt, mit Studien belegt, und ganz ohne Mythen. Denn dein Gehirn braucht Energie, genau wie deine Muskeln.'
gen() { t0=$(date +%s)
  curl -s -m 1800 -H "Expect:" -X POST http://127.0.0.1:3900/generate --form-string engine=voxcpm2 --form-string language=German \
    -F "ref_audio=@$S/klon2/de/prompt_de_s$2.wav" --form-string "ref_text=$PT" --form-string "text=$3" --form-string seed=1153 \
    --form-string guidance_scale=2.5 -o "G2_$1_p$2.wav"; echo "G2_$1_p$2 $(( $(date +%s) - t0 ))s"; }
for p in 43 19; do
  gen h1 $p 'Kreh-atin kennst du für Muskeln.'
  gen h2 $p 'Aber dein Gehirn nutzt denselben Energie-Puffer.'
  gen kr $p 'Kreh-atinin tsu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Tsystatin C und Eiweiß im Urin mehr als Kreh-atinin.'
done
echo FERTIG
