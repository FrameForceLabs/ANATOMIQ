# fertig17.sh <nr> – Film zu Ende rechnen und messen, dann Probe mit dem Song
export FILM=/home/user/film/s$1; cd /home/user/film; F=n5/film_$1.txt
python3 werkstatt/redakteur.py film > $F 2>&1; while grep -q "LÄUFT NOCH" $F; do python3 werkstatt/redakteur.py film > $F 2>&1; done; head -8 $F | cut -c1-220
P=$(basename $(readlink -f n5/p$1)); ln -sfn s$1/$P $P; bash en/fertig.sh $P 45.41 6.49,58.38
