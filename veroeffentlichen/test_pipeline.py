"""Spielt den ganzen Ablauf gegen einen nachgebauten Buffer-Server durch.

Das prüft unsere Logik, NICHT die echte Verbindung zu Buffer.
    python test_pipeline.py [beispielvideo.mp4]
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HIER = Path(__file__).resolve().parent
BEISPIEL = None


class Falsch(BaseHTTPRequestHandler):
    posts, uploads, tiktok_fehlt = [], [], False

    def log_message(self, *a):
        pass

    def antwort(self, daten, code=200):
        roh = json.dumps(daten).encode()
        self.send_response(code)
        self.send_header("Content-Length", str(len(roh)))
        self.end_headers()
        self.wfile.write(roh)

    def do_POST(self):
        koerper = self.rfile.read(int(self.headers["Content-Length"]))
        if self.headers["Authorization"] != "Bearer test":
            return self.antwort({}, 401)
        if self.path == "/uploads":
            assert self.headers["Tus-Resumable"] == "1.0.0"
            assert int(self.headers["Upload-Length"]) == len(koerper)
            Falsch.uploads.append(len(koerper))
            return self.antwort({"id": f"asset{len(Falsch.uploads)}", "status": "ready"}, 201)
        q = json.loads(koerper)
        text, v = q["query"], q["variables"]
        if "organizations" in text:
            return self.antwort({"data": {"account": {"organizations": [{"id": "org", "name": "x"}]}}})
        if "channels(" in text:
            dienste = ["instagram"] if Falsch.tiktok_fehlt else ["instagram", "tiktok"]
            return self.antwort({"data": {"channels": [
                {"id": "k_" + d, "name": d, "displayName": d, "service": d,
                 "isQueuePaused": False} for d in dienste]}})
        if "createPost" in text:
            i = v["i"]
            Falsch.posts.append(i)
            return self.antwort({"data": {"createPost": {
                "__typename": "PostActionSuccess",
                "post": {"id": f"p{len(Falsch.posts)}", "status": "scheduled", "dueAt": None}}}})
        if "posts(" in text:
            kanal = v["i"]["filter"]["channelIds"][0]
            n = sum(1 for p in Falsch.posts if p["channelId"] == kanal and not p.get("saveToDraft"))
            return self.antwort({"data": {"posts": {"edges": [{"node": {"id": "a"}}] * n}}})
        return self.antwort({"data": {"post": {
            "id": v["i"]["id"], "status": "sent", "sentAt": None, "error": None}}})


class Ablauf(unittest.TestCase):
    def setUp(self):
        Falsch.posts, Falsch.uploads, Falsch.tiktok_fehlt = [], [], False
        self.server = ThreadingHTTPServer(("127.0.0.1", 0), Falsch)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.ordner = Path(tempfile.mkdtemp())
        (self.ordner / "eingang").mkdir()
        self.video = self.ordner / "eingang" / "69-Ameisen.mp4"
        if BEISPIEL:
            shutil.copy(BEISPIEL, self.video)
        else:
            subprocess.run(
                ["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "testsrc=s=720x1280:d=4:r=30",
                 "-f", "lavfi", "-i", "sine=d=4", "-c:v", "libx264", "-pix_fmt", "yuv420p",
                 "-c:a", "aac", "-shortest", str(self.video)], check=True)
        basis = f"http://127.0.0.1:{self.server.server_port}"
        self.env = {**os.environ, "PIPELINE_ORDNER": str(self.ordner), "BUFFER_API_KEY": "test",
                    "BUFFER_API_URL": basis, "BUFFER_UPLOAD_URL": basis + "/uploads",
                    "NO_PROXY": "127.0.0.1", "no_proxy": "127.0.0.1"}

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        shutil.rmtree(self.ordner)

    def rufe(self, *befehl):
        r = subprocess.run([sys.executable, str(HIER / "pipeline.py"), *befehl],
                           env=self.env, capture_output=True, text=True, timeout=120)
        return r.returncode, r.stderr

    def test_ohne_freigabe_nichts(self):
        code, aus = self.rufe("lauf")
        self.assertEqual((code, len(Falsch.posts)), (1, 0), aus)
        self.assertEqual(self.rufe("freigeben")[0], 1)

    def test_entwurf_freigabe_lauf_ohne_doppelte(self):
        code, aus = self.rufe("entwurf", str(self.video))
        self.assertEqual(code, 0, aus)
        self.assertEqual([p["saveToDraft"] for p in Falsch.posts], [True, True])
        self.assertEqual(self.rufe("freigeben")[0], 0)
        self.assertEqual(self.rufe("lauf")[0], 0)
        self.assertEqual(len(Falsch.posts), 4)
        ig, tt = Falsch.posts[2], Falsch.posts[3]
        self.assertEqual(ig["metadata"]["instagram"]["type"], "reel")
        self.assertTrue(tt["metadata"]["tiktok"]["isAiGenerated"])
        self.assertEqual(ig["mode"], "addToQueue")
        self.assertIn("#eigentlich", ig["text"])
        self.assertEqual(self.rufe("lauf")[0], 0)  # zweiter Lauf: nichts Neues
        self.assertEqual((len(Falsch.posts), len(Falsch.uploads)), (4, 1))

    def test_fehlender_kanal_wird_gemeldet(self):
        self.rufe("entwurf", str(self.video))
        self.rufe("freigeben")
        Falsch.tiktok_fehlt = True
        code, aus = self.rufe("lauf")
        self.assertEqual(code, 1, aus)
        self.assertIn("tiktok", (self.ordner / "PROBLEME.txt").read_text())

    def test_probe_braucht_keinen_schluessel(self):
        self.env.pop("BUFFER_API_KEY")
        code, aus = self.rufe("probe")
        self.assertEqual(code, 0, aus)
        self.assertEqual(len(Falsch.uploads), 0)

    def test_serie_kommt_nach_teilen_zuerst(self):
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        import pipeline
        eingang = Path(tempfile.mkdtemp())
        for name in ("052-a.mp4", "121-b.mp4", "144-c.mp4", "189-d.mp4"):
            (eingang / name).touch()
        self.assertEqual([v.name[:3] for v in pipeline.videos({"eingang": eingang})], ["144", "189", "121", "052"])

    def test_bildunterschriften_ohne_notizen(self):
        import medien
        for nr, text in medien._geschriebene().items():
            self.assertNotIn("- Szene", text, nr)
            self.assertLessEqual(len(text), 2200, nr)   # Grenze bei Instagram und TikTok


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1].endswith(".mp4"):
        BEISPIEL = sys.argv.pop(1)
    unittest.main(verbosity=2)
