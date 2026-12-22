#!/usr/bin/env python3
# Agent Mix – Ton und Schnitt in einem Durchgang:
#   python3 mischen.py --prj <projekt> [--nur ton|bild] [--musik synth|ace|bibliothek] [--py <python mit numpy/scipy>]
# „--nur ton“ (Musik, Geräusche, Mischung) braucht das Bild nicht und läuft deshalb neben dem Rendern; „--nur bild“ fügt danach alles zusammen.
# Erwartet: <prj>/audio/voice.wav + <prj>/tts/timing.json (Stimme), <prj>/out/video_noaudio.mp4 +
#           <prj>/audio/sfx_cues.json (Animation), <prj>/sprechertext.json (Redaktion).
# Ergebnis: <prj>/out/<id>_tiktok.mp4 (1080×1920, AAC, −14 LUFS), <prj>/out/cover.jpg, <prj>/out/vorschau.mp4
#           (720×1280, für Kanal/Redaktion), <prj>/kanal/spec.json, <prj>/mix_bericht.json
import argparse, json, os, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--prj", required=True)
ap.add_argument("--id", default=None, help="Kurzname für Dateien (Standard: Ordnername)")
ap.add_argument("--musik", choices=["synth", "ace", "bibliothek"], default="synth")
ap.add_argument("--py", default=sys.executable, help="Python mit numpy + scipy (z. B. VoiceStudio-venv)")
ap.add_argument("--nur", choices=["ton", "bild"], default=None)
ap.add_argument("--musik-pegel", type=float, default=0.50)
A = ap.parse_args()
PRJ = os.path.abspath(A.prj); AU = f"{PRJ}/audio"; OUT = f"{PRJ}/out"
VID = A.id or os.path.basename(PRJ)
os.makedirs(AU, exist_ok=True); os.makedirs(OUT, exist_ok=True); os.makedirs(f"{PRJ}/kanal", exist_ok=True)
DOC = json.load(open(f"{PRJ}/sprechertext.json"))
TM = json.load(open(f"{PRJ}/tts/timing.json"))
SEG = [s["id"] for s in TM["segments"]]
rep = {"id": VID, "schritte": []}
def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode: raise SystemExit(f"FEHLER bei {' '.join(cmd[:3])} …:\n{r.stdout[-1500:]}\n{r.stderr[-2500:]}")
    return r.stdout
for need in ([] if A.nur == "bild" else [f"{AU}/voice.wav", f"{AU}/sfx_cues.json"]) + ([] if A.nur == "ton" else [f"{OUT}/video_noaudio.mp4"]):
    if not os.path.exists(need): raise SystemExit("fehlt: " + need)

def ton():
    # 1) Skripte in den Projektordner (sie finden ihre Dateien relativ zu sich selbst)
    for f in ("music.py", "sfx.py", "mix.py"): shutil.copy2(f"{HERE}/{f}", f"{AU}/{f}")

    # 2) Musik-Dramaturgie: drop = Beginn der kritischen Szene (Studien/Risiken), bend = Merke, out = letzte Zeile
    if not os.path.exists(f"{AU}/cfg.json"):
        scenes = []
        for z in DOC["zeilen"]:
            if z["id"] in SEG and (not scenes or scenes[-1][0] != z["scene"]): scenes.append((z["scene"], z["id"]))
        first = [i for _, i in scenes]
        crit = re.compile(r"Studie|Meta-Analyse|Risiko|Schaden|Mythos|Placebo|Nebenwirk|Gefahr|kein", re.I)
        cand = [sid for (sc, sid) in scenes[2:-1] if any(crit.search(z["text"]) for z in DOC["zeilen"] if z["scene"] == sc)]
        drop = cand[0] if cand else (first[len(first) // 2] if len(first) > 2 else SEG[len(SEG) // 2])
        bend = first[-1] if len(first) > 1 and first[-1] != drop else SEG[-2]
        out = SEG[-1]
        levels = []
        for k, sid in enumerate(first[1:]):
            if sid in (drop,): continue
            levels.append([sid, 1 if k == 0 else 2])
        cfg = {"drop": drop, "bend": bend, "out": out, "levels": levels}
        json.dump(cfg, open(f"{AU}/cfg.json", "w"), ensure_ascii=False)
    cfg = json.load(open(f"{AU}/cfg.json")); rep["musik_dramaturgie"] = cfg

    # 3) Musik. Legt der Nutzer später selbst einen Song darunter (Feld „musik“ im Sprechertext), bleibt das Video ohne Hintergrundmusik.
    quelle = "eigener Song kommt später" if DOC.get("musik") else "synth"
    if A.musik == "ace" and quelle == "synth":
        r = subprocess.run([sys.executable, os.path.join(os.path.dirname(HERE), "comfy", "musik_ace.py"), "--dauer", f"{TM['total'] + 1.5:.1f}",
                            "--out", f"{AU}/music_ace.wav"], capture_output=True, text=True)
        print(r.stdout[-800:], r.stderr[-800:])
        if r.returncode == 0 and os.path.exists(f"{AU}/music_ace.wav"): quelle = "ace"
        else: rep["schritte"].append("ComfyUI/ACE nicht verfügbar → eingebaute Synth-Musik")
    if A.musik == "bibliothek" and quelle == "synth":
        lib = sorted(f for f in os.listdir(f"{HERE}/bibliothek") if f.endswith((".ogg", ".wav", ".flac", ".mp3"))) if os.path.isdir(f"{HERE}/bibliothek") else []
        if lib:
            pick = lib[sum(map(ord, VID)) % len(lib)]
            run(["ffmpeg", "-v", "error", "-y", "-stream_loop", "-1", "-i", f"{HERE}/bibliothek/{pick}", "-t", f"{TM['total'] + 1.5:.2f}",
                 "-ar", "44100", "-ac", "2", f"{AU}/music_ace.wav"])
            quelle = "bibliothek:" + pick
        else: rep["schritte"].append("Musik-Bibliothek leer → eingebaute Synth-Musik")
    if DOC.get("musik"):
        run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-t", f"{TM['total'] + .5:.2f}", f"{AU}/music.wav"])
    elif quelle == "synth":
        print(run([A.py, f"{AU}/music.py"]).strip())
    else:
        # KI-Musik als Bett: Einblenden, kurzer Stopp vor dem „drop“ wie in den Folgen 1–6, langes Ausblenden
        T = TM["total"] + 0.5
        td = next(s["start"] for s in TM["segments"] if s["id"] == cfg["drop"])
        af = (f"afade=t=in:d=0.4,volume='if(between(t,{td - 0.40:.2f},{td:.2f}),0,1)':eval=frame,"
              f"afade=t=out:st={T - 4:.2f}:d=4,atrim=0:{T:.2f},aformat=sample_fmts=s16:channel_layouts=stereo")
        run(["ffmpeg", "-v", "error", "-y", "-i", f"{AU}/music_ace.wav", "-af", af, "-ar", "44100", f"{AU}/music.wav"])
    rep["musik"] = quelle

    # 4) Soundeffekte + Mischung (−14 LUFS, Musik unter der Stimme geduckt)
    print(run([A.py, f"{AU}/sfx.py"]).strip())
    # Klangkette der Stimme (stimme.py schreibt sie in den Bericht): "neutral" = Klang der Kanalstimme nicht verändern
    try: kette = json.load(open(f"{PRJ}/tts/stimme_bericht.json")).get("klangkette", "handy")
    except Exception: kette = "handy"
    rep["stimmkette"] = kette
    mix_out = run([sys.executable, f"{AU}/mix.py", f"{AU}/mix.m4a", str(A.musik_pegel if quelle == "synth" else A.musik_pegel * 0.8), "1.0", kette])
    print(mix_out.strip()); rep["lautheit"] = mix_out.strip().split("\n")[-1]
    import re as _re
    _m = _re.search(r"input_i'?\s*:\s*'?(-?[0-9.]+)", rep["lautheit"])
    rep["lufs"] = round(float(_m.group(1)), 1) if _m else None
    json.dump(rep, open(f"{AU}/ton.json", "w"), ensure_ascii=False)

if A.nur != "bild": ton()
if A.nur == "ton": raise SystemExit(0)
rep = json.load(open(f"{AU}/ton.json"))

# 5) Bild + Ton zusammen, Titelbild, Vorschau
final = f"{OUT}/{VID}_tiktok.mp4"
run(["ffmpeg", "-v", "error", "-y", "-i", f"{OUT}/video_noaudio.mp4", "-i", f"{AU}/mix.m4a", "-map", "0:v:0", "-map", "1:a:0",
     "-c:v", "copy", "-c:a", "copy", "-shortest", "-movflags", "+faststart", final])
# Upload-Grenze der Redaktion: höchstens 32 MiB pro Datei → TikTok-Fassung bei Bedarf auf ≈ 28 MB verkleinern
LIM = 29.5e6
if os.path.getsize(final) > LIM:
    pr = json.loads(run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,bit_rate", "-of", "json", final]))
    dur = float(pr["format"]["duration"])
    ab = max([int(s.get("bit_rate") or 0) for s in pr["streams"] if s.get("codec_type") == "audio"] + [0]) or 200000
    vb = int(LIM * 0.95 * 8 / dur - ab)
    gross = f"{OUT}/_gross.mp4"; os.replace(final, gross)
    run(["ffmpeg", "-v", "error", "-y", "-i", gross, "-c:v", "libx264", "-preset", "medium", "-b:v", str(vb), "-maxrate", str(int(vb * 1.4)),
         "-bufsize", str(int(vb * 2)), "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", final])
    os.remove(gross)
    rep["schritte"].append(f"TikTok-Fassung auf {vb / 1e6:.1f} Mbit/s verkleinert (Upload-Grenze 32 MB)")
cover_t = 1.9
run(["ffmpeg", "-v", "error", "-y", "-ss", str(cover_t), "-i", final, "-frames:v", "1", "-q:v", "3", f"{OUT}/cover.jpg"])
if os.path.exists(f"{OUT}/klein_noaudio.mp4"):              # hat render.js schon im selben Durchgang geschrieben
    run(["ffmpeg", "-v", "error", "-y", "-i", f"{OUT}/klein_noaudio.mp4", "-i", f"{AU}/mix.m4a", "-map", "0:v:0", "-map", "1:a:0", "-c", "copy", "-shortest",
         "-movflags", "+faststart", f"{OUT}/vorschau.mp4"])
else:
    run(["ffmpeg", "-v", "error", "-y", "-i", final, "-vf", "scale=720:1280:flags=lanczos", "-c:v", "libx264", "-preset", "medium",
         "-crf", "24", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", f"{OUT}/vorschau.mp4"])
probe = json.loads(run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size:stream=width,height,codec_name",
                        "-of", "json", final]))
rep["datei"] = final; rep["vorschau"] = f"{OUT}/vorschau.mp4"; rep["cover"] = f"{OUT}/cover.jpg"
rep["dauer_s"] = round(float(probe["format"]["duration"]), 2); rep["groesse_mb"] = round(int(probe["format"]["size"]) / 1e6, 1)
rep["vorschau_mb"] = round(os.path.getsize(f"{OUT}/vorschau.mp4") / 1e6, 1)

# 6) Kanal-Steckbrief (wie kanal/spec.json der Folgen 1–6)
chapters = [{"t": 0, "l": (DOC.get("hook") or "").split(".")[0][:40]}]
seen = set()
for z in DOC["zeilen"]:
    s = next((s for s in TM["segments"] if s["id"] == z["id"]), None)
    if s and z["scene"] not in seen and z["scene"] != 0:
        seen.add(z["scene"]); kap = next((x.get("kapitel") for x in DOC.get("szenen", []) if x.get("scene") == z["scene"]), None)
        chapters.append({"t": round(s["start"], 2), "l": kap or z["text"][:30]})
spec = {"id": VID, "src": final, "cover_at": cover_t, "title": DOC.get("videotitel") or DOC.get("titel"), "hook": DOC.get("hook"),
        "desc": DOC.get("beschreibung"), "tags": DOC.get("tags", []), "chapters": chapters,
        "sources": [{"t": q.get("t"), "u": q.get("u")} for q in DOC.get("quellen", [])]}
json.dump(spec, open(f"{PRJ}/kanal/spec.json", "w"), ensure_ascii=False, indent=1)
rep["ok"] = True
json.dump(rep, open(f"{PRJ}/mix_bericht.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(rep, ensure_ascii=False))
