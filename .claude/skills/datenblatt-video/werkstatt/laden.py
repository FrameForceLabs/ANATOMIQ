# Lädt große Dateien in vielen gleichzeitigen Stücken und prüft sie mit SHA-256.
#   python3 laden.py <zielordner> <liste.json>      liste = [{"url", "datei", "sha256"?, "groesse"?}]
# Grund: Eine einzelne Verbindung schafft in der Cloud nur etwa 25 MB/s, viele zusammen das Sieben- bis Achtfache.
import hashlib, json, os, sys, threading, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
STUECK, LEITUNGEN = 32 << 20, 20

def hole(url, von=None, bis=None, versuche=6):
    for v in range(versuche):
        try:
            r = urllib.request.Request(url, headers={"User-Agent": "curl/8", **({"Range": f"bytes={von}-{bis}"} if von is not None else {})})
            with urllib.request.urlopen(r, timeout=60) as a: d = a.read()
            if von is None or len(d) == bis - von + 1: return d
            raise OSError(f"{len(d)} statt {bis - von + 1} Bytes")
        except OSError as e:
            if v == versuche - 1: raise RuntimeError(f"{url}: {e}") from e
            time.sleep(1.5 * (v + 1))
def summe(p):
    with open(p, "rb") as f: return hashlib.file_digest(f, "sha256").hexdigest()

def main():
    ziel, liste = sys.argv[1], json.load(open(sys.argv[2])); os.makedirs(ziel, exist_ok=True); t0 = time.time(); fertig = []
    offen = [x for x in liste if not os.path.exists(f"{ziel}/{x['datei']}")]
    with ThreadPoolExecutor(LEITUNGEN) as P:
        jobs = []
        for x in offen:
            tmp = f"{ziel}/{x['datei']}.teil"; os.makedirs(os.path.dirname(tmp), exist_ok=True); n = x.get("groesse")
            fd = os.open(tmp, os.O_RDWR | os.O_CREAT | os.O_TRUNC)
            if not n: jobs.append(P.submit(lambda fd=fd, x=x: os.pwrite(fd, hole(x["url"]), 0)))
            else:
                os.ftruncate(fd, n)
                for a in range(0, n, STUECK): jobs.append(P.submit(lambda fd=fd, x=x, a=a, b=min(n, a + STUECK) - 1: schreibe(fd, hole(x["url"], a, b), a)))
            fertig.append((fd, tmp, x))
        for j in jobs: j.result()
    def pruefe(z):
        fd, tmp, x = z; os.close(fd)
        if x.get("sha256") and summe(tmp) != x["sha256"]: os.unlink(tmp); raise RuntimeError(f"{x['datei']}: Prüfsumme stimmt nicht")
        os.replace(tmp, f"{ziel}/{x['datei']}")
    with ThreadPoolExecutor(3) as P: list(P.map(pruefe, fertig))
    print(f"{len(offen)} Dateien, {sum(x.get('groesse', 0) for x in offen) / 1e9:.1f} GB in {time.time() - t0:.0f} s")
def schreibe(fd, d, a):
    while d: n = os.pwrite(fd, d, a); d = d[n:]; a += n
if __name__ == "__main__": main()
