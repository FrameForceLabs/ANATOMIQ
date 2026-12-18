# Adds a finished video to the channel artifact folder.
#   python3 add_video.py spec.json
# spec.json: {"id": "kebab-id", "src": "/abs/path/final.mp4", "cover_at": 3.0, "title": "...", "hook": "...",
#             "desc": "...", "tags": ["..."], "chapters": [{"t": 0, "l": "..."}], "sources": [{"t": "...", "u": "https://..."}]}
# Writes v/<id>.mp4 (720x1280, <= 30 MiB), c/<id>.jpg and updates videos.json (newest gets the highest n).
# Then publish these three files to the artifact (publish_files, patch mode) — see KANAL.md.
import json, os, re, subprocess, sys, datetime
K = os.path.dirname(os.path.abspath(__file__))
spec = json.load(open(sys.argv[1]))
vid = spec["id"]; assert re.fullmatch(r"[A-Za-z0-9-]+", vid), "id: letters, digits, hyphens only"
src = spec["src"]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src],
                           capture_output=True, text=True, check=True).stdout.strip())
out = f"{K}/v/{vid}.mp4"; os.makedirs(f"{K}/v", exist_ok=True); os.makedirs(f"{K}/c", exist_ok=True)
for crf in (24, 27, 30, 33):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vf", "scale=720:1280:flags=lanczos", "-c:v", "libx264",
                    "-preset", "slow", "-crf", str(crf), "-tune", "animation", "-pix_fmt", "yuv420p", "-profile:v", "high",
                    "-c:a", "aac", "-b:a", "128k", "-ac", "2", "-movflags", "+faststart", out], check=True)
    if os.path.getsize(out) <= 30 * 2**20: break
print("video", out, round(os.path.getsize(out) / 2**20, 1), "MiB, crf", crf)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(spec.get("cover_at", 2.0)), "-i", src, "-frames:v", "1",
                "-vf", "scale=540:960:flags=lanczos", "-q:v", "4", f"{K}/c/{vid}.jpg"], check=True)
V = json.load(open(f"{K}/videos.json"))
old = next((d for d in V if d["id"] == vid), None)
n = old["n"] if old else max([d.get("n", 0) for d in V] + [0]) + 1
entry = {"id": vid, "n": n, "date": spec.get("date") or datetime.date.today().isoformat(), "dur": round(dur, 2),
         "src": f"v/{vid}.mp4", "cover": f"c/{vid}.jpg"}
for k in ("title", "hook", "desc", "tags", "chapters", "sources"): entry[k] = spec.get(k, [] if k in ("tags", "chapters", "sources") else "")
V = [d for d in V if d["id"] != vid] + [entry]
V.sort(key=lambda d: -d.get("n", 0))
with open(f"{K}/videos.json", "w") as f:
    f.write("[\n" + ",\n".join(json.dumps(d, ensure_ascii=False, separators=(",", ":")) for d in V) + "\n]\n")
print("videos.json:", len(V), "Folgen; neu/aktualisiert:", vid, "als Folge", n)
