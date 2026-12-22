# film17.sh <nr> – Zeichnung einsetzen und Tafeln messen (eigener Ordner s<nr>; startet bei „ok“ auch den Film)
export FILM=/home/user/film/s$1; cd /home/user/film; [ -L n5/p$1 ] || { echo "Folge $1 noch nicht angelegt"; exit 1; }; mkdir -p n5/p$1/web; cat n5/helfer.js n5/helfer17.js n5/$1_cells.js > n5/p$1/web/cells.js
timeout 170 python3 werkstatt/redakteur.py tafeln 2>&1 | grep -v "^\[\|SPEICH\|steht nicht im Dossier" | cut -c1-260
timeout 60 node en/warn.js n5/p$1/web
