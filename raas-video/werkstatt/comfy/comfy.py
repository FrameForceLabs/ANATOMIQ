#!/usr/bin/env python3
# Kleiner ComfyUI-Client (nur Standardbibliothek): Workflow im API-Format schicken, warten, Ergebnis-Dateien holen.
# Adresse: Umgebungsvariable COMFY_URL (Standard http://127.0.0.1:8188) – später z. B. ein GPU-Rechner.
import json, os, time, urllib.parse, urllib.request, uuid

URL = os.environ.get("COMFY_URL", "http://127.0.0.1:8188").rstrip("/")

def _get(path, timeout=30):
    with urllib.request.urlopen(URL + path, timeout=timeout) as r:
        return r.read()

def verfuegbar(timeout=3):
    """True, wenn ein ComfyUI-Server antwortet."""
    try:
        json.loads(_get("/system_stats", timeout))
        return True
    except Exception:
        return False

def modelle(ordner):
    """Liste der Modelldateien in einem Ordner (z. B. 'diffusion_models', 'text_encoders', 'vae', 'checkpoints')."""
    try:
        return json.loads(_get(f"/models/{ordner}"))
    except Exception:
        return []

def ausfuehren(prompt, ziel_ordner, timeout=3600, melde=print):
    """Schickt einen Workflow (API-Format: {knoten_id: {class_type, inputs}}) und lädt alle Ausgabedateien
    nach ziel_ordner. Gibt die Liste der lokalen Dateipfade zurück. Wirft RuntimeError bei Fehlern."""
    cid = uuid.uuid4().hex
    body = json.dumps({"prompt": prompt, "client_id": cid}).encode()
    req = urllib.request.Request(URL + "/prompt", data=body, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            pid = json.loads(r.read())["prompt_id"]
    except urllib.error.HTTPError as e:
        raise RuntimeError("ComfyUI lehnt den Workflow ab: " + e.read().decode()[:1500])
    t0 = time.time(); last = 0
    while True:
        h = json.loads(_get(f"/history/{pid}"))
        if pid in h:
            st = h[pid].get("status", {})
            if st.get("status_str") == "error":
                msgs = [m for m in st.get("messages", []) if m[0] == "execution_error"]
                raise RuntimeError("ComfyUI-Fehler: " + json.dumps(msgs, ensure_ascii=False)[:1500])
            if st.get("completed") or h[pid].get("outputs"):
                break
        if time.time() - t0 > timeout:
            raise RuntimeError(f"ComfyUI: Zeitlimit {timeout} s überschritten")
        if time.time() - last > 60:
            melde(f"  ComfyUI rechnet … {time.time() - t0:.0f} s"); last = time.time()
        time.sleep(2)
    os.makedirs(ziel_ordner, exist_ok=True)
    dateien = []
    for node in h[pid]["outputs"].values():
        for key in ("audio", "images", "gifs", "videos"):
            for f in node.get(key, []):
                q = urllib.parse.urlencode({"filename": f["filename"], "subfolder": f.get("subfolder", ""), "type": f.get("type", "output")})
                p = os.path.join(ziel_ordner, f["filename"])
                open(p, "wb").write(_get("/view?" + q, timeout=300))
                dateien.append(p)
    melde(f"  ComfyUI fertig in {time.time() - t0:.0f} s: {', '.join(os.path.basename(d) for d in dateien)}")
    return dateien
