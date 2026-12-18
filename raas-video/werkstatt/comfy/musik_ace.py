#!/usr/bin/env python3
# Musik-Bett mit ACE-Step 1.5 (MIT-Lizenz) über ComfyUI – instrumental, für den Agenten Mix.
#   python3 musik_ace.py --dauer 80 --out music_ace.wav [--stil "…"] [--bpm 96] [--tonart "A minor"] [--seed 7]
# Ohne erreichbaren ComfyUI-Server oder ohne Modelle: Exit-Code 3 (Mix nimmt dann die eingebaute Synth-Musik).
import argparse, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy

STIL = ("instrumental, minimal electronic underscore for a science explainer, warm felt piano arpeggios, soft analog pads, "
        "deep sub bass, light ticking hi-hats, steady pulse, calm but curious, clean modern mix, no vocals")
ap = argparse.ArgumentParser()
ap.add_argument("--dauer", type=float, required=True)
ap.add_argument("--out", required=True)
ap.add_argument("--stil", default=STIL)
ap.add_argument("--bpm", type=int, default=96)
ap.add_argument("--tonart", default="A minor")
ap.add_argument("--seed", type=int, default=7)
ap.add_argument("--schritte", type=int, default=8)
ap.add_argument("--planer", choices=["an", "aus"], default="an", help="LM-Planer (bessere Struktur, langsamer)")
ap.add_argument("--kachel", type=int, default=256, help="VAE-Dekodierung in Stücken (spart Speicher auf CPU-Servern), 0 = am Stück")
A = ap.parse_args()

if not comfy.verfuegbar():
    print("ComfyUI nicht erreichbar:", comfy.URL); sys.exit(3)
need = {"diffusion_models": "acestep_v1.5_turbo.safetensors", "text_encoders": "qwen_0.6b_ace15.safetensors", "vae": "ace_1.5_vae.safetensors"}
for d, f in need.items():
    if f not in comfy.modelle(d):
        print("Modell fehlt:", d, f); sys.exit(3)
lm = "qwen_1.7b_ace15.safetensors" if "qwen_1.7b_ace15.safetensors" in comfy.modelle("text_encoders") else "qwen_0.6b_ace15.safetensors"
dauer = round(A.dauer, 1)
P = {
 "1": {"class_type": "UNETLoader", "inputs": {"unet_name": need["diffusion_models"], "weight_dtype": "default"}},
 "2": {"class_type": "DualCLIPLoader", "inputs": {"clip_name1": need["text_encoders"], "clip_name2": lm, "type": "ace", "device": "default"}},
 "3": {"class_type": "VAELoader", "inputs": {"vae_name": need["vae"]}},
 "4": {"class_type": "ModelSamplingAuraFlow", "inputs": {"model": ["1", 0], "shift": 3.0}},
 "5": {"class_type": "TextEncodeAceStepAudio1.5", "inputs": {"clip": ["2", 0], "tags": A.stil, "lyrics": "[Instrumental]", "seed": A.seed,
       "bpm": A.bpm, "duration": dauer, "timesignature": "4", "language": "en", "keyscale": A.tonart,
       "generate_audio_codes": A.planer == "an", "cfg_scale": 2.0, "temperature": 0.85, "top_p": 0.9, "top_k": 0, "min_p": 0.0}},
 "6": {"class_type": "ConditioningZeroOut", "inputs": {"conditioning": ["5", 0]}},
 "7": {"class_type": "EmptyAceStep1.5LatentAudio", "inputs": {"seconds": dauer, "batch_size": 1}},
 "8": {"class_type": "KSampler", "inputs": {"model": ["4", 0], "positive": ["5", 0], "negative": ["6", 0], "latent_image": ["7", 0],
       "seed": A.seed, "steps": A.schritte, "cfg": 1.0, "sampler_name": "euler", "scheduler": "simple", "denoise": 1.0}},
 "9": ({"class_type": "VAEDecodeAudioTiled", "inputs": {"samples": ["8", 0], "vae": ["3", 0], "tile_size": A.kachel, "overlap": 32}}
       if A.kachel > 0 else {"class_type": "VAEDecodeAudio", "inputs": {"samples": ["8", 0], "vae": ["3", 0]}}),
 "10": {"class_type": "SaveAudio", "inputs": {"audio": ["9", 0], "filename_prefix": "datenblatt/musik"}},
}
tmp = os.path.join(os.path.dirname(os.path.abspath(A.out)), "_comfy")
files = comfy.ausfuehren(P, tmp, timeout=5400)
src = files[0]
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-ar", "44100", "-ac", "2", "-c:a", "pcm_s16le", A.out], check=True)
print(json.dumps({"ok": True, "datei": A.out, "quelle": "ACE-Step 1.5 turbo via ComfyUI", "planer": lm if A.planer == "an" else None,
                  "dauer": dauer, "bpm": A.bpm, "tonart": A.tonart, "seed": A.seed}, ensure_ascii=False))
