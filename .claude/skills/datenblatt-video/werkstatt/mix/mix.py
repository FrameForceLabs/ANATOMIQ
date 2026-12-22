# Voice + music (ducked under the voice) + SFX → two-pass loudness to -14 LUFS (static gain + limiter) → AAC
import json, subprocess, sys, re
import os
B = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else f"{B}/mix.m4a"
MUSIC = float(sys.argv[2]) if len(sys.argv) > 2 else 0.50
SFXV = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
# Stimmkette: "handy" (Standard) formt den Klang für Handy-Lautsprecher; "neutral" lässt den Klang der Kanalstimme,
# wie er ist (nur Rumpeln weg), und gleicht nur den Pegel an, damit Musik und Effekte gleich laut darunter liegen.
VOICE = sys.argv[4] if len(sys.argv) > 4 else "handy"
VCHAIN = ("volume=VGAIN,highpass=f=60," if VOICE == "neutral" else
          "volume=0.8,highpass=f=70,lowpass=f=11000,equalizer=f=3200:t=q:w=1.2:g=2,"
          "acompressor=threshold=0.10:ratio=2.5:attack=5:release=120:makeup=1.5,")
if VOICE == "neutral":   # Stimme auf −20,4 LUFS bringen = Pegel, mit dem sie bisher nach der Handy-Kette in die Mischung ging
    r0 = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{B}/voice.wav", "-af", "loudnorm=print_format=json", "-f", "null", "-"],
                        capture_output=True, text=True)
    vi = float(json.loads(re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", r0.stderr, re.S)[-1])["input_i"])
    VCHAIN = VCHAIN.replace("VGAIN", f"{-20.4 - vi:.2f}dB")
GRAPH = (
    "[0:a]aresample=48000,aformat=sample_fmts=fltp," + VCHAIN +
    "pan=stereo|c0=c0|c1=c0,asplit=2[v][vk];"
    f"[1:a]aresample=48000,aformat=sample_fmts=fltp,volume={MUSIC}[m];"
    "[m][vk]sidechaincompress=threshold=0.015:ratio=7:attack=30:release=500:level_sc=1[md];"
    f"[2:a]aresample=48000,aformat=sample_fmts=fltp,volume={SFXV}[s];"
    "[v][md][s]amix=inputs=3:duration=first:dropout_transition=0:normalize=0"
)
def run(extra, out_args):
    cmd = ["ffmpeg", "-y", "-hide_banner", "-i", f"{B}/voice.wav", "-i", f"{B}/music.wav", "-i", f"{B}/sfx.wav",
           "-filter_complex", GRAPH + extra] + out_args
    return subprocess.run(cmd, capture_output=True, text=True)
r = run(",loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json[out]", ["-map", "[out]", "-f", "null", "-"])
m = json.loads(re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S)[-1])
print("pass1:", {k: m[k] for k in ("input_i", "input_tp", "input_lra", "input_thresh")})
gain = -14.0 - float(m['input_i'])
# Begrenzer bei 192 kHz: Sonst rutschen Spitzen zwischen den Abtastwerten durch und das Video übersteuert auf dem Handy.
r = run(f",volume={gain + 0.3:.2f}dB,aresample=192000,alimiter=limit=0.68:attack=4:release=60:level=disabled,aresample=48000[out]",
        ["-map", "[out]", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", OUT])
if r.returncode: print(r.stderr[-1500:])
v = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "loudnorm=I=-14:TP=-1.5:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
mm = json.loads(re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", v.stderr, re.S)[-1])
print(f"gain {gain:+.2f} dB ->", {k: mm[k] for k in ("input_i", "input_tp", "input_lra")})
