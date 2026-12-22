# kette.sh <nr> – wartet auf die Stimme, misst die Tafeln, rechnet den Film
cd /home/user/film; N=$1
[ -n "$2" ] || until ! grep -q laeuft jobs/stimme.json; do sleep 3; done
python3 werkstatt/redakteur.py stimme | cut -c1-900 | head -12
bash n5/film.sh $N
python3 werkstatt/redakteur.py film > n5/film_$N.txt 2>&1
while grep -q "LÄUFT NOCH" n5/film_$N.txt; do python3 werkstatt/redakteur.py film > n5/film_$N.txt 2>&1; done
head -8 n5/film_$N.txt | cut -c1-200
