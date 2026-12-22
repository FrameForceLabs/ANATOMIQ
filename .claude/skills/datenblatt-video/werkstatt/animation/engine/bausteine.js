// node bausteine.js [ziel.md]  → Kurzreferenz aller Bausteine, automatisch aus dem Code: Parameter, Größe und Lage bei s = 1, Optionen, Rückgabe.
// Nach jeder Änderung an lib.js, kit*.js oder katalog_draw.js neu erzeugen (packen.py ruft das selbst auf).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), serve = require('./_server');
(async () => {
  const srv = await serve(__dirname), b = await chromium.launch(), pg = await b.newPage();
  await pg.goto(srv.url + '/katalog.html?kompakt=1'); await pg.waitForFunction(() => window.READY === true);
  const box = await pg.evaluate(() => { const aus = {}, einzeln = { Badge: p => Badge(p, 0, 0, 1), Mark: p => Mark(p, 0, 0, true, 1), Trend: p => Trend(p, 0, 0, 1, C.red, 1), Ion: p => Ion(p, 0, 0, 'na'), Electron: p => Electron(p, 0, 0), Proton: p => Proton(p, 0, 0), Spark: p => Spark(p, 0, 0) };
    for (const [titel, , fn] of [...Object.entries(einzeln).map(([n, f]) => [n, '', f]), ...ITEMS]) { const n = titel.match(/^\w+/)[0]; if (aus[n] || (!einzeln[n] && / · \w+\(/.test(titel))) continue; const g = G(document.getElementById('stage')); try { fn(g); const q = g.getBBox(); aus[n] = [q.x, q.y, q.x + q.width, q.y + q.height].map(Math.round); } catch (e) {} g.remove(); } return aus; });
  await b.close(); srv.close();
  const gruppen = { 'Schrift, Linien, Kästen': [], 'Marken, Messgeräte, Texte': [], 'Organe, Zellen, Moleküle, Dinge': [] };
  const kasten = /^(T|txt|Arrow|arrowHead|Inhib|Callout|Dim|Box|Card|Detail|LabSheet|Tubeway|Vessel|crPath|blobPath|samplePath|riseBar|counter)$/, marke = /^(Badge|Stamp|popStamp|Tag|Token|Mark|Trend|StudyTag|Gauge|Counter|Calendar|auf)$/, weg = /^(el|G|makeDefs|RNG|S|E|W|WE|clean|clamp|lerp|sstep|eOut|eIn|eIO|P|pol|pts|mitte|imTakt|aufTakt|shot|wshot|section|sfx|vor|fmtDE|arrowHead|blobPath|txt|counter|auf)$/;
  for (const f of ['lib.js', 'kit.js', 'kit_lab.js', 'kit_bib.js']) {
    const s = fs.readFileSync(path.join(__dirname, f), 'utf8'), koepfe = [...s.matchAll(/^function (\w+)\((.*)\) \{/gm)];
    koepfe.forEach((m, i) => {
      const [, name, par] = m; if (weg.test(name)) return;
      const rumpf = s.slice(m.index, i + 1 < koepfe.length ? koepfe[i + 1].index : s.length).replace(/\n\}\r?\n[\s\S]*$/, '').replace(/\/\/[^\n]*/g, '');
      const opt = {}; for (const x of rumpf.matchAll(/\bo\.(\w+)(?:\s*\|\|\s*('[^']*'|[\w.\-]+)(?![\w.]*\()|\s*==\s*null\s*\?\s*('[^']*'|[\w.\-]+)(?![\w.]*\()|\s*!==\s*(false))?/g)) { const v = (x[2] || x[3] || '').replace(/^(Math\.\w+|\w+\.length)$/, '') || (x[4] ? 'true' : ''); if (!(x[1] in opt) || (!opt[x[1]] && v)) opt[x[1]] = v; }
      const rueck = new Set([...rumpf.matchAll(/\bg\.(\w+)\s*=(?!=)/g)].map(x => x[1])); for (const x of rumpf.matchAll(/Object\.assign\(g, \{([^}]*)\}/g)) x[1].split(',').forEach(y => rueck.add(y.split(':')[0].trim())); ['style', 'textContent', ''].forEach(x => rueck.delete(x));
      const q = box[name], o = Object.entries(opt).map(([k, v]) => v ? `${k}=${v.replace(/'/g, '')}` : k).join(', ');
      const z = `${name}(${par.replace(/, o = \{\}/, ', o').replace(/ = /g, '=')})` + (q ? ` [${q}]` : '') + (o ? ` o: ${o}` : '') + (rueck.size ? ` → ${[...rueck].map(x => '.' + x).join(' ')}` : '');
      gruppen[kasten.test(name) ? 'Schrift, Linien, Kästen' : marke.test(name) ? 'Marken, Messgeräte, Texte' : 'Organe, Zellen, Moleküle, Dinge'].push(z);
    });
  }
  const text = `# Alle Bausteine (automatisch aus dem Code erzeugt, vollständig)
\`Name(Parameter) [x0,y0,x1,y1] o: Option=Vorgabe → Rückgabe\`. Die eckige Klammer ist der belegte Platz bei x = y = 0 und s = 1 (bei Bausteinen mit w/h/r mit den Beispielmaßen aus dem Katalogbild). Body mit m = 1 ist 188 breit. Fehlt sie, ergibt sich die Größe aus den Parametern.
` + Object.entries(gruppen).map(([k, z]) => `\n**${k}**\n${z.join('\n')}\n`).join('');
  const ziel = process.argv[2]; if (ziel) fs.writeFileSync(ziel, text); else process.stdout.write(text);
})();
