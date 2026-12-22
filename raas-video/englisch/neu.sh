# neu.sh fN altname  – Text oder Takt geändert: neu bauen, Text prüfen, Stimme (aus dem Zwischenspeicher) neu legen, Tafeln messen, Film starten
cd /home/user/film; F=$1; A=$2; P=$(python3 -c "import json;print(json.load(open('stand.json'))['prj'])"); (cd en && { [ $F = f10 ] && python3 f10.py || python3 bauen.py $F | tail -3; })
cp en/text_$A.json $P/sprechertext.json; python3 werkstatt/redakteur.py text | grep -i "ok ·\|fehler\|takt" | cut -c1-200; cp en/cells_$A.js $P/web/cells.js
for i in $(seq 40); do grep -q '"stand": "laeuft"' jobs/stimme.json || break; sleep 2; done
python3 werkstatt/redakteur.py stimme | tail -1 | cut -c1-150; grep -o '"takt".\{120\}' jobs/stimme.log
timeout 100 python3 werkstatt/redakteur.py tafeln 2>&1 | grep -v "^\[\|SPEICH\|steht nicht im Dossier" | cut -c1-250 | tee /tmp/tafeln.txt
cd en; timeout 40 node warn.js $P/web; cd ..
if grep -q "TAFELN ok" /tmp/tafeln.txt; then nohup python3 werkstatt/redakteur.py film > en/film_$F.txt 2>&1 & echo "FILM gestartet"; fi
