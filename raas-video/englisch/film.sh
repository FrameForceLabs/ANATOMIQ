# film.sh fN – Tafeln mit echten Zeiten messen, bei „ok“ den Film im Hintergrund starten
cd /home/user/film; timeout 100 python3 werkstatt/redakteur.py tafeln 2>&1 | grep -v "^\[\|SPEICH\|steht nicht im Dossier" | cut -c1-250 | tee /tmp/tafeln.txt
grep -q "TAFELN ok" /tmp/tafeln.txt && { nohup python3 werkstatt/redakteur.py film > en/film_$1.txt 2>&1 & echo "FILM gestartet"; }
