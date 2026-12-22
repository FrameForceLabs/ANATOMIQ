# fertig.sh <video-ordner> <song-start> <wechsel1,wechsel2> – Film mit dem Song zusammen prüfen (Verständlichkeit, Wechsel an der richtigen Stelle)
. /root/werk/tools/umgebung.sh; cd /tmp/claude-0/s/174053081317/scratchpad/song; P=/home/user/film/$1; timeout 115 $PY probe2.py $P/out/$1_tiktok.mp4 $P $2 $3 2>&1 | tail -8
