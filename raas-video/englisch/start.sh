# start.sh fN altname vorherN  – alten Stand sichern, neue Folge anlegen, Text prüfen und Stimme starten
set -e; cd /home/user/film; F=$1; A=$2; V=$3; ID=${4:-p-$A}-en
(cd en && python3 bauen.py $F)
if [ -n "$V" ]; then mkdir -p alt/$V; [ -e alt/$V/stand.json ] || { mv stand.json jobs db alt/$V/; }; mkdir -p db jobs; fi
python3 werkstatt/redakteur.py start VIDEO $ID /home/user/film/en/dl_$A | cut -c1-700
P=$(python3 -c "import json;print(json.load(open('stand.json'))['prj'])"); echo "PRJ $P"
cp en/text_$A.json $P/sprechertext.json; python3 werkstatt/redakteur.py text | cut -c1-1500; mkdir -p $P/web; cp en/cells_$A.js $P/web/cells.js
