# ein.sh <nr> <video-id> <vorschau-id> <cover-id>
cd /home/user/film; bash n5/eintragen.sh $1 /home/user/film/s$1 $2 $3 $4 "Folge $1: Alle Bilder angesehen, Zahlen und Quellen mit dem Dossier abgeglichen, Szenenwechsel auf dem Takt. Song „two faced“ bei 45,4 s starten." > /dev/null
python3 -c "import json;v=json.load(open('n5/hoch/$1/db/video.json'));print(v['folge'],v['thema'],v['lauf'],v['titel'],v['pruefung']['urteil'],v['kanal']['desc'][-330:])"
