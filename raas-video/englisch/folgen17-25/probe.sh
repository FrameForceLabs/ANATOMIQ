# probe.sh <nr> – Zeichnung mit geschätzten Zeiten messen, ohne das laufende Projekt anzufassen
cd /home/user/film/n5; W=plan$1/web; cp -r ../werkstatt/animation/engine/* $W/; cat helfer.js helfer17.js $1_cells.js > $W/cells.js; mkdir -p plan$1/pruefung; cd $W; timeout 110 node pruefen.js --out ../pruefung 2>&1 | cut -c1-240; node /home/user/film/en/warn.js . | cut -c1-300
