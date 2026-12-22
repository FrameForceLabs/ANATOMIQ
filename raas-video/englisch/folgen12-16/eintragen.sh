# eintragen.sh <nr> <stand-ordner> <video-id> <vorschau-id> <cover-id> "<text>" – Einträge für die Redaktionsseite in n5/hoch/<nr>/db erzeugen
H=/home/user/film/n5/hoch/$1; rm -rf "$H"; mkdir -p "$H"; cp -r $2/stand.json $2/jobs "$H/"; mkdir -p "$H/db"
FILM=$H python3 /home/user/film/werkstatt/redakteur.py fertig --video $3 --vorschau $4 --cover $5 --urteil bestanden --text "$6"
