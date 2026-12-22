#!/usr/bin/env bash
# Richtet in einer frischen Cloud-Sitzung alles für Stimme und Ton ein (gemessen etwa 1 Minute).
#   bash einrichten.sh            → Werkzeuge nach $WERK/tools (Standard: $HOME/werk/tools)
# Danach stehen bereit: VoxCPM2 (Apache-2.0) mit den Bausteinen von VoiceStudio (AGPL-3.0, gepinnter Stand), Parakeet-Spracherkennung (CC-BY-4.0)
# und ein Python für alles. Es läuft kein Server. Ergebnis steht in $WERK/tools/umgebung.sh (mit „source“ laden).
set -euo pipefail
HIER=$(cd "$(dirname "$0")" && pwd); WERK=${WERK:-$HOME/werk}; T=$WERK/tools; mkdir -p "$T"
if [ -f /root/.ccr/ca-bundle.crt ]; then export SSL_CERT_FILE=/root/.ccr/ca-bundle.crt REQUESTS_CA_BUNDLE=/root/.ccr/ca-bundle.crt; fi
log(){ echo "[einrichten $(date +%H:%M:%S)] $*"; }
for x in ffmpeg ffprobe node uv python3; do command -v $x >/dev/null || { echo "FEHLT: $x"; exit 2; }; done
node -e "require('playwright')" 2>/dev/null || { echo "FEHLT: Playwright (node)"; exit 2; }

VENV=$T/py; PY=$VENV/bin/python; VOX=$T/voxcpm2; PK=$T/parakeet; VS=$T/voicestudio_teile
HF=https://huggingface.co/openbmb/VoxCPM2/resolve/7936080b41163874f38610f46f438e2c0757f9fd
NE=https://huggingface.co/csukuangfj/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8/resolve/47ae16ffe8296c615b38407145d645adf5f9e8c0
GH=https://raw.githubusercontent.com/debpalash/VoiceStudio/1e88718f3f3adce08b442edfdd132c5632f356c2/backend

# 1) Python-Umgebung (Versionen wie in VoiceStudio festgelegt)
python_() {
  if [ ! -f "$VENV/.fertig" ]; then
    export UV_LINK_MODE=hardlink UV_CONCURRENT_DOWNLOADS=16; rm -rf "$VENV"; uv venv -q --python 3.11 "$VENV"
    # Die CPU-Fassung von PyTorch liegt auf dem PyTorch-Server; alles andere kommt von PyPI.
    uv pip install -q --python "$PY" --index https://download.pytorch.org/whl/cpu --index-strategy unsafe-best-match \
      "torch==2.11.0+cpu" "torchaudio==2.11.0+cpu" "voxcpm==2.0.3" "kaldifst==1.9.0" --only-binary kaldifst \
      "numpy==2.4.6" "scipy==1.17.1" "soundfile==0.14.0" "librosa==0.11.0" "transformers==5.27.1" "sherpa-onnx==1.13.6" "pedalboard==0.9.20"
    touch "$VENV/.fertig"
  fi
  log "Python fertig"
}
# 2) Modelle und die zwei benötigten Dateien aus VoiceStudio
modelle_() {
  cat > "$T/laden.json" <<EOF
[{"url":"$HF/model.safetensors","datei":"voxcpm2/model.safetensors","groesse":4580080592,"sha256":"f7f964cfa9da23653baec6e6f7750719977ad944ed9f95fe52fe3a620506891d"},
 {"url":"$HF/audiovae.pth","datei":"voxcpm2/audiovae.pth","groesse":376951122,"sha256":"94b5d51e107e0507d4acc976cfdadb64edd6fd06d1f751dadbf2fd1594274bf1"},
 {"url":"$HF/config.json","datei":"voxcpm2/config.json"},{"url":"$HF/tokenizer.json","datei":"voxcpm2/tokenizer.json"},
 {"url":"$HF/tokenizer_config.json","datei":"voxcpm2/tokenizer_config.json"},{"url":"$HF/special_tokens_map.json","datei":"voxcpm2/special_tokens_map.json"},
 {"url":"$HF/tokenization_voxcpm2.py","datei":"voxcpm2/tokenization_voxcpm2.py"},
 {"url":"$NE/encoder.int8.onnx","datei":"parakeet/encoder.int8.onnx","groesse":653312901,"sha256":"269c3819b33395c9a85b68afa6378d76cb52ccb2f38cb9e657285c23e0a1ebe8"},
 {"url":"$NE/decoder.int8.onnx","datei":"parakeet/decoder.int8.onnx","sha256":"0222a86147299d4dee90edf95b6d13827edb42ad8b7c9cf0b2582f030937c0b5"},
 {"url":"$NE/joiner.int8.onnx","datei":"parakeet/joiner.int8.onnx","sha256":"cbd02f3696e9944970111fb439d9c3fd365a80374565f13f2b9c7007d253fc98"},
 {"url":"$NE/tokens.txt","datei":"parakeet/tokens.txt","sha256":"d58544679ea4bc6ac563d1f545eb7d474bd6cfa467f0a6e2c1dc1c7d37e3c35d"},
 {"url":"$GH/engines/voxcpm2_subprocess/main.py","datei":"voicestudio_teile/voxcpm2_subprocess/main.py","sha256":"8360f1e4a85849dcad70623b0f19cb0cc3ce8e6e0281665639cdfc93c69b559e"},
 {"url":"$GH/services/audio_dsp.py","datei":"voicestudio_teile/audio_dsp.py","sha256":"cbf7b31af1f3323b09746b760fd224dd14f867b225faf51778d1c89d89f35697"}]
EOF
  log "Modelle: $(python3 "$HIER/laden.py" "$T" "$T/laden.json")"
}
python_ & P1=$!; modelle_ & P2=$!
OK=0; wait $P1 || OK=3; wait $P2 || OK=4
[ $OK = 0 ] || { echo "Einrichtung gescheitert ($OK: 3 = Python, 4 = Modelle)"; exit $OK; }

cat > "$T/umgebung.sh" <<EOF
export WERK=$WERK PY=$PY VOXCPM_DIR=$VOX PARAKEET_DIR=$PK VOICESTUDIO_TEILE=$VS
export SSL_CERT_FILE=\${SSL_CERT_FILE:-} REQUESTS_CA_BUNDLE=\${REQUESTS_CA_BUNDLE:-}
EOF
log "fertig – source $T/umgebung.sh"
