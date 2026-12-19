#!/usr/bin/env python3
# Agent Prüfer – automatische Messungen an einem fertig gemischten Video (vor dem Hochladen).
#   python3 pruefen.py --prj <projekt> [--asr <parakeet-ordner>] [--video <datei>]
# Erwartet im Projekt: out/<kurz>_tiktok.mp4, out/vorschau.mp4, out/cover.jpg, tts/timing.json, tts/stimme_bericht.json,
#   sprechertext.json, mix_bericht.json, web/cells.js; wenn vorhanden auch dossier.json, animation_bericht.json, pruefung/bericht.json.
# Ergebnis: <prj>/pruefer/pruefer_bericht.json + Kontaktbögen <prj>/pruefer/bogen_*.jpg (für die Sichtprüfung nach PRUEFER.md).
# Urteil: "bestanden" (keine Fehler) oder "nacharbeit" (mindestens ein Fehler). Warnungen sind Hinweise für die Sichtprüfung.
# Braucht: ffmpeg/ffprobe, numpy; für die Verständlichkeit im Mix sherpa-onnx + Parakeet (sonst wird dieser Teil übersprungen).
import argparse, datetime, difflib, glob, json, os, re, subprocess, sys

import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("--prj", required=True)
ap.add_argument("--asr", default=os.environ.get("PARAKEET_DIR", ""))
ap.add_argument("--video", default=None, help="Standard: out/*_tiktok.mp4")
A = ap.parse_args()
PRJ = os.path.abspath(A.prj); OUT = f"{PRJ}/out"; PR = f"{PRJ}/pruefer"
os.makedirs(PR, exist_ok=True)
for f in glob.glob(f"{PR}/bogen_*.jpg") + glob.glob(f"{PR}/f_*.jpg"): os.remove(f)

fehler, warn, mess = [], [], {}
def F(bereich, was, wo=None, an=None): fehler.append({"bereich": bereich, "was": was, **({"wo": wo} if wo else {}), **({"an": an} if an else {})})
def W(bereich, was, wo=None): warn.append({"bereich": bereich, "was": was, **({"wo": wo} if wo else {})})
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    return r.returncode, r.stdout, r.stderr
def jload(p, d=None):
    try: return json.load(open(p))
    except Exception: return d

DOC = jload(f"{PRJ}/sprechertext.json", {}) or {}
TM = jload(f"{PRJ}/tts/timing.json", {}) or {}
SB = jload(f"{PRJ}/tts/stimme_bericht.json", {}) or {}
MB = jload(f"{PRJ}/mix_bericht.json", {}) or {}
AB = jload(f"{PRJ}/animation_bericht.json")
DOS = jload(f"{PRJ}/dossier.json")
SEGS = TM.get("segments", [])
video = A.video or next(iter(sorted(glob.glob(f"{OUT}/*_tiktok.mp4"))), None)

# ---------------- 1) Technik ----------------
def probe(p):
    c, o, e = run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels",
                   "-of", "json", p])
    return json.loads(o) if c == 0 else None
dauer = None
if not video or not os.path.exists(video):
    F("technik", "Fertiges Video fehlt (out/*_tiktok.mp4)", an="mix")
else:
    p = probe(video)
    if not p: F("technik", "Video lässt sich nicht lesen (ffprobe)", an="mix")
    else:
        v = next((s for s in p["streams"] if s["codec_type"] == "video"), None); a = next((s for s in p["streams"] if s["codec_type"] == "audio"), None)
        dauer = float(p["format"]["duration"]); mb = int(p["format"]["size"]) / 1e6
        num, den = (v or {}).get("r_frame_rate", "0/1").split("/"); fps = float(num) / float(den or 1)
        mess["video"] = {"datei": os.path.basename(video), "breite": (v or {}).get("width"), "hoehe": (v or {}).get("height"), "fps": round(fps, 2),
                         "codec": (v or {}).get("codec_name"), "ton": (a or {}).get("codec_name"), "dauer": round(dauer, 2), "mb": round(mb, 1)}
        if not v or (v["width"], v["height"]) != (1080, 1920): F("technik", f"Bildgröße {v and v.get('width')}×{v and v.get('height')} statt 1080×1920", an="mix")
        if v and v.get("codec_name") != "h264": F("technik", f"Bild-Codec {v.get('codec_name')} statt h264", an="mix")
        if v and v.get("pix_fmt") not in ("yuv420p", "yuvj420p"): W("technik", f"Pixelformat {v.get('pix_fmt')} (TikTok erwartet yuv420p)")
        if abs(fps - 30) > 0.5: W("technik", f"Bildrate {fps:.2f} statt 30")
        if not a: F("technik", "Keine Tonspur", an="mix")
        elif a.get("codec_name") != "aac": F("technik", f"Ton-Codec {a.get('codec_name')} statt AAC", an="mix")
        if mb > 30: W("technik", f"Datei {mb:.1f} MB: über 30 MB, wird nicht als volle Fassung hochgeladen")
        if TM.get("total"):
            d = dauer - TM["total"]
            mess["dauer_abweichung_s"] = round(d, 2)
            if d < -0.5 or d > 2.5: F("technik", f"Videolänge {dauer:.1f} s passt nicht zur Stimme ({TM['total']:.1f} s)", an="mix")
        if dauer < 20 or dauer > 180: F("technik", f"Ungewöhnliche Länge {dauer:.0f} s")
for name, (w, h) in (("vorschau.mp4", (720, 1280)), ("cover.jpg", (1080, 1920))):
    pth = f"{OUT}/{name}"
    if not os.path.exists(pth): F("technik", f"{name} fehlt", an="mix"); continue
    p = probe(pth); s = p and next((x for x in p["streams"] if x["codec_type"] == "video"), None)
    if not s or (s["width"], s["height"]) != (w, h): F("technik", f"{name}: Größe {s and s.get('width')}×{s and s.get('height')} statt {w}×{h}", an="mix")
    if name == "vorschau.mp4" and p and dauer and abs(float(p["format"]["duration"]) - dauer) > 1: F("technik", "Vorschau ist kürzer/länger als das Video", an="mix")
    if name == "vorschau.mp4" and os.path.getsize(pth) > 30e6: F("technik", "Vorschau über 30 MB", an="mix")

# ---------------- 2) Ton: Lautheit, Spitzen, Stille ----------------
if video and os.path.exists(video) and dauer:
    c, o, e = run(["ffmpeg", "-hide_banner", "-nostats", "-i", video, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-"])
    m_i = re.findall(r"I:\s+(-?[\d.]+) LUFS", e); m_tp = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)
    if m_i:
        lufs = float(m_i[-1]); tp = float(m_tp[-1]) if m_tp else None
        mess["lufs"] = lufs; mess["true_peak"] = tp
        if not -15.5 <= lufs <= -12.5: F("ton", f"Lautheit {lufs:.1f} LUFS statt etwa −14", an="mix")
        if tp is not None and tp > -0.3: F("ton", f"Spitzenpegel {tp:.1f} dBFS (Übersteuerung möglich)", an="mix")
    else: W("ton", "Lautheit nicht messbar")
    c, o, e = run(["ffmpeg", "-hide_banner", "-nostats", "-i", video, "-map", "0:a:0", "-af", "silencedetect=noise=-50dB:d=1.0", "-f", "null", "-"])
    st = [float(x) for x in re.findall(r"silence_start:\s*(-?[\d.]+)", e)]; en = [float(x) for x in re.findall(r"silence_end:\s*([\d.]+)", e)]
    stille = [(round(s, 1), round(en[i] if i < len(en) else dauer, 1)) for i, s in enumerate(st)]
    stille = [x for x in stille if x[0] < dauer - 2.5 and x[1] > 0.5]
    mess["stille"] = stille
    for s0, s1 in stille: F("ton", f"Stille von {s0} bis {s1} s", wo=f"{s0} s", an="mix")

# ---------------- 3) Verständlichkeit im fertigen Mix (Musik darf die Stimme nicht verdecken) ----------------
ZAHL = {0: "null", 1: "eins", 2: "zwei", 3: "drei", 4: "vier", 5: "fünf", 6: "sechs", 7: "sieben", 8: "acht", 9: "neun", 10: "zehn",
        11: "elf", 12: "zwölf", 16: "sechzehn", 17: "siebzehn", 20: "zwanzig", 30: "dreißig", 40: "vierzig", 50: "fünfzig",
        60: "sechzig", 70: "siebzig", 80: "achtzig", 90: "neunzig"}
def zahl(n):
    if n in ZAHL: return ZAHL[n]
    if n < 20: return ZAHL[n - 10].rstrip("s") + "zehn"
    if n < 100:
        e, z = n % 10, n - n % 10
        return ("ein" if e == 1 else ZAHL[e]) + "und" + ZAHL[z]
    if n < 1000:
        h, r = divmod(n, 100); return ("ein" if h == 1 else ZAHL[h]) + "hundert" + (zahl(r) if r else "")
    if n < 10000:
        t, r = divmod(n, 1000); return ("ein" if t == 1 else ZAHL[t]) + "tausend" + (zahl(r) if r else "")
    return str(n)
def norm(x):
    x = x.lower().replace("%", " prozent").replace("+", " plus")
    x = re.sub(r"\d+", lambda m: zahl(int(m.group())), x)
    return re.sub(r"[^a-zäöüß]", "", x)
def score(h, c): return difflib.SequenceMatcher(None, norm(h), norm(c), autojunk=False).ratio()

asr_dir = A.asr
if asr_dir and not os.path.isfile(f"{asr_dir}/tokens.txt"):
    sub = glob.glob(f"{asr_dir}/*/tokens.txt"); asr_dir = os.path.dirname(sub[0]) if sub else asr_dir
if video and os.path.exists(video) and SEGS:
    rec = None
    try:
        import sherpa_onnx
        if asr_dir and os.path.isfile(f"{asr_dir}/tokens.txt"):
            rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{asr_dir}/encoder.int8.onnx", decoder=f"{asr_dir}/decoder.int8.onnx",
                    joiner=f"{asr_dir}/joiner.int8.onnx", tokens=f"{asr_dir}/tokens.txt", model_type="nemo_transducer", num_threads=4)
    except Exception as ex:
        W("ton", f"Spracherkennung nicht verfügbar ({type(ex).__name__}) – Verständlichkeit im Mix nicht gemessen")
    if rec is None and not any(w["bereich"] == "ton" and "Spracherkennung" in w["was"] for w in warn):
        W("ton", "Spracherkennung (Parakeet) nicht gefunden – Verständlichkeit im Mix nicht gemessen (--asr setzen)")
    if rec is not None:
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-map", "0:a:0", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True)
        y = np.frombuffer(r.stdout, np.float32)
        zeilen, werte = [], []
        for s in SEGS:
            a0, a1 = max(0, int((s["start"] - 0.08) * 16000)), min(len(y), int((s["end"] + 0.12) * 16000))
            st = rec.create_stream(); pad = np.zeros(4000, np.float32)
            st.accept_waveform(16000, np.concatenate([pad, y[a0:a1], pad])); rec.decode_stream(st)
            soll = s.get("cap") or s.get("say") or ""
            sc = round(score(st.result.text, soll), 3); werte.append(sc)
            zeilen.append({"id": s["id"], "mix": sc, "stimme": s.get("score"), "erkannt": st.result.text.strip()[:120]})
        mess["verstaendlichkeit"] = {"mittel": round(float(np.mean(werte)), 3), "min": round(float(np.min(werte)), 3), "zeilen": zeilen}
        for z in zeilen:
            if z["mix"] < 0.70: F("ton", f"Zeile {z['id']} im Mix kaum verständlich ({z['mix']:.2f}): „{z['erkannt']}“", wo=z["id"], an="mix")
            elif z["mix"] < 0.85: W("ton", f"Zeile {z['id']} im Mix schwer verständlich ({z['mix']:.2f}): „{z['erkannt']}“", wo=z["id"])
        if np.mean(werte) < 0.90: F("ton", f"Stimme im Mix insgesamt schlecht verständlich (Mittel {np.mean(werte):.2f}); Musik zu laut?", an="mix")

# ---------------- 4) Stimme und Untertitel-Zeiten ----------------
if SB:
    mess["stimme"] = {k: SB.get(k) for k in ("dauer", "min_asr", "mittel_asr", "stimme", "klangkette")}
    if "Kanalstimme" not in str(SB.get("stimme", "")): F("stimme", f"Nicht die freigegebene Kanalstimme: {SB.get('stimme')}", an="stimme")
    if (SB.get("mittel_asr") or 0) < 0.97: W("stimme", f"Aussprache Mittel {SB.get('mittel_asr')} (< 0,97)")
    if (SB.get("min_asr") or 0) < 0.85: W("stimme", f"Schwächste Zeile {SB.get('min_asr')} (< 0,85): {SB.get('schwach')}")
else: F("stimme", "stimme_bericht.json fehlt", an="stimme")
ids_text = [z["id"] for z in DOC.get("zeilen", [])]; ids_tm = [s["id"] for s in SEGS]
if ids_text and ids_text != ids_tm: F("untertitel", f"Zeilen in timing.json passen nicht zum Sprechertext (fehlen: {sorted(set(ids_text) - set(ids_tm))})", an="stimme")
letzt = 0.0
for s in SEGS:
    if s["start"] < letzt - 0.05: F("untertitel", f"Zeile {s['id']} beginnt vor dem Ende der vorigen", wo=s["id"], an="stimme")
    letzt = s["end"]; ws = s.get("words") or []
    if not ws: F("untertitel", f"Zeile {s['id']} hat keine Wort-Zeiten", wo=s["id"], an="stimme"); continue
    if any(w[1] > w[2] + 1e-3 for w in ws) or any(ws[i][1] < ws[i - 1][1] - 1e-3 for i in range(1, len(ws))): W("untertitel", f"Wort-Zeiten in {s['id']} nicht geordnet", wo=s["id"])
    if ws[0][1] < s["start"] - 0.3 or ws[-1][2] > s["end"] + 0.3: W("untertitel", f"Wort-Zeiten in {s['id']} außerhalb der Zeile", wo=s["id"])
    soll = [w.replace("*", "") for w in next((z["text"] for z in DOC.get("zeilen", []) if z["id"] == s["id"]), "").split()]
    if soll and [w[0] for w in ws] != soll: W("untertitel", f"Untertitel-Wörter in {s['id']} weichen vom Text ab", wo=s["id"])

# ---------------- 5) Animation ----------------
if AB is None: F("animation", "animation_bericht.json fehlt: nur Grundfassung ohne gezeichnete Tafeln", an="animation")
else:
    mess["animation"] = {"ok": AB.get("ok"), "tafeln": len(AB.get("tafeln") or [])}
    if not AB.get("ok"): F("animation", "Animation meldet Probleme: " + "; ".join(map(str, AB.get("hinweise") or []))[:300], an="animation")
PB = jload(f"{PRJ}/pruefung/bericht.json")
if PB:
    mess["tafelpruefung"] = {k: len(PB.get(k) or []) for k in ("seitenfehler", "wort_warnungen", "ueberlauf", "ueberlappung")}
    if PB.get("seitenfehler"): F("animation", f"Seitenfehler in der Animation: {PB['seitenfehler'][:2]}", an="animation")
    for u in (PB.get("ueberlauf") or [])[:6]: W("animation", f"Tafel {u.get('tafel')}: „{u.get('was')}“ ragt {u.get('um_px')} px aus dem Bild", wo=f"{u.get('t')} s")
    for u in (PB.get("ueberlappung") or [])[:6]: W("animation", f"Tafel {u.get('tafel')}: Texte überdecken sich („{u.get('a')}“ / „{u.get('b')}“)", wo=f"{u.get('t')} s")
else: W("animation", "Keine Tafelprüfung (pruefung/bericht.json) – node pruefen.js wurde nicht ausgeführt")

# ---------------- 6) Bilder: schwarz, leer, eingefroren + Kontaktbögen ----------------
if video and os.path.exists(video) and dauer:
    W_, H_ = 108, 192; fps_s = 2
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vf", f"fps={fps_s},scale={W_}:{H_},format=gray", "-f", "rawvideo", "-"], capture_output=True)
    fr = np.frombuffer(r.stdout, np.uint8)
    n = len(fr) // (W_ * H_); fr = fr[: n * W_ * H_].reshape(n, H_, W_).astype(np.int16)
    if n:
        mean = fr.mean(axis=(1, 2))
        schwarz = [round(i / fps_s, 1) for i in np.where(mean < 25)[0]]
        if schwarz: F("bild", f"Schwarze Bilder bei {schwarz[:5]} s", wo=f"{schwarz[0]} s", an="animation")
        # Tinte im Tafelbereich (y ≈ 300–1150 von 1920): Pixel deutlich dunkler als das Papier
        y0, y1 = int(H_ * 300 / 1920), int(H_ * 1150 / 1920)
        tafel = fr[:, y0:y1, :]; papier = np.median(tafel.reshape(n, -1), axis=1)
        tinte = ((tafel < (papier[:, None, None] - 45)).mean(axis=(1, 2)))
        mess["tinte_median"] = round(float(np.median(tinte)), 4)
        leer = tinte < 0.004; i = 0; leer_st = []
        while i < n:
            if leer[i]:
                j = i
                while j < n and leer[j]: j += 1
                if (j - i) / fps_s >= 2.5: leer_st.append((round(i / fps_s, 1), round(j / fps_s, 1)))
                i = j
            else: i += 1
        mess["leere_tafel"] = leer_st
        for a_, b_ in leer_st: (F if b_ - a_ >= 5 else W)("bild", f"Tafel fast leer von {a_} bis {b_} s", wo=f"{a_} s", **({"an": "animation"} if b_ - a_ >= 5 else {}))
        if tinte[: 2 * fps_s].max() < 0.01: W("bild", "Die ersten 2 Sekunden zeigen kaum Bild (Hook zu leer?)")
        diff = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2)); i = 0; still = []
        while i < len(diff):
            if diff[i] < 0.15:
                j = i
                while j < len(diff) and diff[j] < 0.15: j += 1
                if (j - i) / fps_s >= 6: still.append((round(i / fps_s, 1), round(j / fps_s, 1)))
                i = j
            else: i += 1
        mess["standbild"] = still
        for a_, b_ in still: W("bild", f"Bild steht still von {a_} bis {b_} s", wo=f"{a_} s")
    # Kontaktbögen: je Zeile ein Bild kurz nach der Zeilenmitte (12 pro Bogen, 6 × 2)
    zeiten = [round(min(s["end"] - 0.05, s["start"] + (s["end"] - s["start"]) * 0.6), 2) for s in SEGS] or [round(dauer * k / 12, 2) for k in range(12)]
    zeiten = [0.6] + [t for t in zeiten if t < dauer - 0.1]
    bilder = []
    for k, t in enumerate(zeiten):
        f = f"{PR}/f_{k:03d}.jpg"
        c, _, _ = run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t}", "-i", video, "-frames:v", "1", "-vf", "scale=360:640", "-q:v", "4", f])
        if c == 0 and os.path.exists(f): bilder.append({"t": t, "datei": os.path.basename(f), "zeile": (SEGS[k - 1]["id"] if 0 < k <= len(SEGS) else None)})
    boegen = []
    for s in range(0, len(bilder), 12):
        b = f"{PR}/bogen_{s // 12 + 1}.jpg"
        c, _, e = run(["ffmpeg", "-v", "error", "-y", "-start_number", str(s), "-i", f"{PR}/f_%03d.jpg", "-frames:v", "1",
                       "-vf", "scale=300:533,tile=6x2:padding=6:color=0x231F1C", "-q:v", "3", b])
        if c == 0: boegen.append({"datei": os.path.basename(b), "zeiten": [x["t"] for x in bilder[s:s + 12]], "zeilen": [x["zeile"] for x in bilder[s:s + 12]]})
    mess["boegen"] = boegen

# ---------------- 7) Inhalt: Anleitungs-Verbot, Bezugsquellen, Zahlen ohne Beleg ----------------
texte = []  # (wo, text)
for z in DOC.get("zeilen", []): texte.append((f"Sprechertext {z['id']}", z["text"].replace("*", "")))
for k in ("videotitel", "hook", "beschreibung"):
    if DOC.get(k): texte.append((k, str(DOC[k])))
cells = ""
if os.path.exists(f"{PRJ}/web/cells.js"):
    cells = open(f"{PRJ}/web/cells.js", encoding="utf-8").read()
    def js_strings(src):
        i, n = 0, len(src)
        while i < n:
            c = src[i]
            if src.startswith("//", i): i = src.find("\n", i); i = n if i < 0 else i; continue
            if src.startswith("/*", i): i = src.find("*/", i + 2); i = n if i < 0 else i + 2; continue
            if c in "'\"`":
                j = i + 1; buf = []
                while j < n and src[j] != c:
                    if src[j] == "\\": buf.append(src[j + 1:j + 2]); j += 2; continue
                    if c != "`" and src[j] == "\n": break
                    buf.append(src[j]); j += 1
                yield i, "".join(buf); i = j + 1; continue
            i += 1
    for pos, s in js_strings(cells):
        if len(s) < 2: continue
        if re.search(r"[A-Za-zÄÖÜäöüß]{2}|\d", s) and not re.fullmatch(r"#?[0-9A-Fa-f]{3,8}|[\w.-]+\.(png|jpg|svg|js)|[a-z_]+|[\d.\s,-]+|rgba?\([\d.,\s]+\)", s.strip()):
            texte.append((f"Bild cells.js:{cells.count(chr(10), 0, pos) + 1}", s))
DOSIS = re.compile(r"\d+(?:[.,]\d+)?\s*(?:mg|µg|mcg|g|IE|I\.E\.|IU|ml|mL|Einheiten|Tabletten|Kapseln|Spritzen)\s*(?:/|pro|je|am|täglich|wöchentlich|alle)\s*(?:Tag|Woche|kg|Kilo|Körpergewicht|\d)?", re.I)
QUELLE = re.compile(r"\b(?:kaufen|bestellen|bestell|Shop|Onlineshop|Rabatt\w*|Gutschein\w*|Darknet|UGL|Underground[- ]?Lab|Bezugsquelle\w*|ohne Rezept)\b", re.I)
PLAN = re.compile(r"\b(?:Kur(?:plan)?|Stack|Cycle|Zyklusplan|Absetzplan|Dosierungsplan|Einnahmeplan|PCT|Blast|Cruise)\b", re.I)
for wo, t in texte:
    for m in DOSIS.finditer(t): F("inhalt", f"Dosierungsangabe „{m.group(0).strip()}“ – verboten (erklären statt anleiten)", wo=wo, an=("animation" if wo.startswith("Bild") else "skript"))
    for m in QUELLE.finditer(t): F("inhalt", f"Bezugsquelle/Kaufhinweis „{m.group(0)}“ – verboten", wo=wo, an=("animation" if wo.startswith("Bild") else "skript"))
    for m in PLAN.finditer(t): W("inhalt", f"Wort „{m.group(0)}“ klingt nach Anwendungsplan – im Zusammenhang prüfen", wo=wo)
# Zahlen: jede Zahl in Bild und Ton muss im Dossier (oder im Sprechertext) vorkommen
NW = {"drei": 3, "vier": 4, "fünf": 5, "sechs": 6, "sieben": 7, "acht": 8, "neun": 9, "zehn": 10, "elf": 11, "zwölf": 12, "fünfzehn": 15, "zwanzig": 20,
      "dreißig": 30, "vierzig": 40, "fünfzig": 50, "sechzig": 60, "siebzig": 70, "achtzig": 80, "neunzig": 90, "hundert": 100, "tausend": 1000}
def zahlen(t):
    out = set(m.group(0).replace(".", "").replace(" ", "") for m in re.finditer(r"(?<![\w#])\d{1,3}(?:[.\s]\d{3})+(?![\d])|(?<![\w#])\d+(?:,\d+)?(?![\d])", t))
    for m in re.finditer(r"\b(" + "|".join(NW) + r")\s*(?:Prozent|%|mal|fach|Jahre|Wochen|Monate|Studien|Teilnehmer)", t, re.I): out.add(str(NW[m.group(1).lower()]))
    return out
quelle = json.dumps(DOS, ensure_ascii=False) if DOS else ""
if not DOS: W("inhalt", "dossier.json fehlt – Zahlen konnten nicht gegen das Dossier geprüft werden")
else:
    bel = zahlen(quelle) | set(x.replace(",", ".") for x in zahlen(quelle))
    sprech = set().union(*[zahlen(t) for wo, t in texte if not wo.startswith("Bild")]) if texte else set()
    offen = []
    for wo, t in texte:
        for z in zahlen(t):
            if z in bel or z.replace(",", ".") in bel: continue
            if wo.startswith("Bild") and (z in sprech or len(z) == 1 or (z.isdigit() and int(z) <= 12)): continue  # Nummern, Aufzählungen, Werte aus dem Text
            if not wo.startswith("Bild") and z.isdigit() and int(z) <= 2: continue
            offen.append({"zahl": z, "wo": wo, "text": t[:80]})
    mess["zahlen_ohne_beleg"] = offen[:30]
    for o in offen[:12]: W("inhalt", f"Zahl {o['zahl']} steht nicht im Dossier – belegt? „{o['text']}“", wo=o["wo"])
mess["vorsicht"] = DOC.get("vorsicht") or []

# ---------------- Urteil ----------------
an = None
for f in fehler:
    if f.get("an") in ("skript",): an = "skript"; break
if not an:
    for k in ("stimme", "animation", "mix"):
        if any(f.get("an") == k for f in fehler): an = k; break
rep = {"agent": "pruefer", "version": 1, "zeit": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
       "urteil": "bestanden" if not fehler else "nacharbeit", "nacharbeit_an": an, "fehler": fehler, "warnungen": warn, "messwerte": mess}
json.dump(rep, open(f"{PR}/pruefer_bericht.json", "w"), ensure_ascii=False, indent=1)
kurz = {"urteil": rep["urteil"], "nacharbeit_an": an, "fehler": len(fehler), "warnungen": len(warn), "lufs": mess.get("lufs"),
        "verstaendlichkeit": (mess.get("verstaendlichkeit") or {}).get("mittel"), "boegen": [b["datei"] for b in mess.get("boegen", [])]}
print("PRUEFER", json.dumps(kurz, ensure_ascii=False))
