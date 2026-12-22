# start.sh <nr> <vorher> – alten Stand sichern, Folge anlegen, Text prüfen, Stimme starten
cd /home/user/film; N=$1; V=$2
if [ -n "$V" ]; then mkdir -p alt/$V; [ -e alt/$V/stand.json ] || mv stand.json jobs db alt/$V/; fi; mkdir -p db jobs
T=$(cd n5 && python3 -c "from texte12 import F;print(F[$N]['tid'])")
python3 werkstatt/redakteur.py start VIDEO $T /home/user/film/n5/$N | cut -c1-300 | head -4
P=$(python3 -c "import json;print(json.load(open('stand.json'))['prj'])"); echo "PRJ $P"; ln -sfn $P n5/p$N
cp n5/${N}_text.json $P/sprechertext.json; python3 werkstatt/redakteur.py text | cut -c1-1600; mkdir -p $P/web
