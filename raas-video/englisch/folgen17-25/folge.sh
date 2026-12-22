# folge.sh <nr> – Folge in eigenem Ordner s<nr> anlegen, Text prüfen, Stimme starten und abwarten (mehrere Folgen dürfen so nacheinander im Hintergrund laufen)
N=$1; export FILM=/home/user/film/s$N; mkdir -p $FILM/db $FILM/jobs; cd $FILM; W=/home/user/film/werkstatt/redakteur.py
T=$(cd /home/user/film/n5 && python3 -c "from texte17 import F;print(F[$N]['tid'])")
[ -e stand.json ] || python3 $W start VIDEO $T /home/user/film/n5/$N > start.txt; cut -c1-200 start.txt | sed -n 1,3p
P=$(python3 -c "import json;print(json.load(open('stand.json'))['prj'])"); echo "PRJ $P"; ln -sfn $P /home/user/film/n5/p$N
cp /home/user/film/n5/${N}_text.json $P/sprechertext.json; mkdir -p $P/web; python3 $W text > text.txt; cut -c1-260 text.txt | sed -n 1,12p
[ -e jobs/stimme.json ] || { echo "KEINE STIMME $N"; exit 1; }
until ! grep -q laeuft jobs/stimme.json; do sleep 3; done; python3 $W stimme | cut -c1-700 | head -8
