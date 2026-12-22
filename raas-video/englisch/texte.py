# listet alle Textstellen einer cells-Datei: Zeile | Text | Rest des Aufrufs (Größe)
import re,sys
SK=re.compile(r"^(#[0-9A-Fa-f]{3,8}|[MLHVCSQTAZmlhvcsqtaz][\d ,.\-MLHVCSQTAZmlhvcsqtaz]*|[a-z][a-z\-]*|[a-h]\d|[\d .,%\-+]*|none|evenodd|(translate|rotate|scale|url)\(.*|[A-H]\d|[MA\d .,\-]+)$")
LIT=re.compile(r"'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"|`((?:[^`\\]|\\.)*)`")
if __name__=="__main__":
    for p in sys.argv[1:]:
        print("##",p)
        for n,l in enumerate(open(p,encoding="utf-8"),1):
            c=l.split(" // ")[0] if not l.strip().startswith("//") else ""
            H=[]
            for m in LIT.finditer(c):
                s=next(x for x in m.groups() if x is not None)
                if not s or SK.match(s) or "${" in s and not re.search("[A-Za-zäöü]{4}",re.sub(r"\$\{[^}]*\}","",s)) or not re.search("[A-Za-zÄÖÜäöüα%]",s): continue
                v=c[max(0,m.start()-14):m.start()]; w="W" if re.search(r"\bWE?\($|\bWE?\('\w+', $",v) or re.search(r"\bWE?\('\w+', $",c[max(0,m.start()-14):m.start()]) else ""
                z=re.search(r"size: ?(\d+)",c[m.end():m.end()+60]); H.append(f"{w}{'¦' if w else ''}{s}"+(f" [{z.group(1)}]" if z and not w else ""))
            if H: print(n,"|".join(H))
