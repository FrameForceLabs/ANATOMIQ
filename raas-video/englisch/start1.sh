# start1.sh vorherN – wie start.sh, aber für Folge 1 mit eigener Zeichenmaschine (web_raas)
set -e; cd /home/user/film; V=$1; (cd en && python3 bau1.py >/dev/null)
mkdir -p alt/$V; [ -e alt/$V/stand.json ] || { mv stand.json jobs db alt/$V/; }; mkdir -p db jobs
python3 werkstatt/redakteur.py start VIDEO p-raas-en /home/user/film/en/dl_raas | cut -c1-400
P=$(python3 -c "import json;print(json.load(open('stand.json'))['prj'])"); echo "PRJ $P"
cp en/text_raas.json $P/sprechertext.json; python3 werkstatt/redakteur.py text | cut -c1-600; mkdir -p $P/web; cp en/web_raas/* $P/web/
