# film.sh <nr> – Zeichnung einsetzen, Tafeln messen (startet bei „ok“ auch den Film)
cd /home/user/film; cat n5/helfer.js n5/$1_cells.js > n5/p$1/web/cells.js
timeout 110 python3 werkstatt/redakteur.py tafeln 2>&1 | grep -v "^\[\|SPEICH\|steht nicht im Dossier" | cut -c1-260
timeout 40 node en/warn.js n5/p$1/web
