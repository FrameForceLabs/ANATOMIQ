# warte.sh <nr> – warten bis Stimme <nr> fertig ist, dann Tafeln messen und Film starten
for i in $(seq 180); do [ -f /home/user/film/s$1/jobs/stimme.json ] && ! grep -q laeuft /home/user/film/s$1/jobs/stimme.json && break; sleep 3; done
sleep 4; grep "STIMME\|TAKT" /home/user/film/n5/stimmen.txt | tail -2; bash /home/user/film/n5/film17.sh $1 | head -6 | cut -c1-220
