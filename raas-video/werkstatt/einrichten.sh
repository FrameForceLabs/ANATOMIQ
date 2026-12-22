#!/usr/bin/env bash
# Richtet in einer frischen Cloud-Sitzung alle Werkzeuge für Stimme, Animation und Mix ein (meist 2–3 Minuten; das Sprachmodell lädt danach beim ersten Satz, etwa 4 Minuten).
#   bash einrichten.sh            → Werkzeuge nach $WERK/tools (Standard: $HOME/werk/tools)
# Danach: VoiceStudio läuft auf http://127.0.0.1:3900 (Engine VoxCPM2, Apache-2.0), Parakeet-ASR liegt bereit.
# Ergebnis steht in $WERK/tools/umgebung.sh (mit „source“ laden).
set -euo pipefail
WERK=${WERK:-$HOME/werk}; T=$WERK/tools; mkdir -p "$T"
if [ -f /root/.ccr/ca-bundle.crt ]; then export SSL_CERT_FILE=/root/.ccr/ca-bundle.crt REQUESTS_CA_BUNDLE=/root/.ccr/ca-bundle.crt; fi
export UV_LINK_MODE=copy
log(){ echo "[einrichten $(date +%H:%M:%S)] $*"; }

# 0) Grundwerkzeuge prüfen
for x in ffmpeg ffprobe node git uv curl python3; do command -v $x >/dev/null || { echo "FEHLT: $x"; exit 2; }; done
node -e "require('playwright')" 2>/dev/null || { echo "FEHLT: Playwright (node)"; exit 2; }

# 1) VoiceStudio (AGPL-3.0, gepinnter Stand) – nur das Python-Backend, ohne Oberfläche
VS=$T/voicestudio
if [ ! -d "$VS/.git" ]; then
  log "VoiceStudio laden"
  git clone -q https://github.com/debpalash/VoiceStudio "$VS"
  git -C "$VS" checkout -q 1e88718f3f3adce08b442edfdd132c5632f356c2
fi
log "VoiceStudio: Python-Umgebung (CPU)"
(cd "$VS" && uv sync --no-dev --no-group cuda --group cpu --frozen -q)
export OMNIVOICE_DATA_DIR=$T/vsdata HF_HOME=$T/hf OMNIVOICE_DEVICE=cpu OMNIVOICE_ANALYTICS_DISABLED=1 \
       OMNIVOICE_DIAGNOSTICS_DISABLED=1 OMNIVOICE_IDLE_TIMEOUT_S=14400 OMNIVOICE_SIDECAR_IDLE_TIMEOUT_S=14400
mkdir -p "$OMNIVOICE_DATA_DIR" "$HF_HOME"
if ! curl -s -m 3 http://127.0.0.1:3900/health | grep -q ok; then
  log "VoiceStudio starten"
  # eigene Sitzung und keine geerbten Ausgaben: der Server darf das aufrufende Programm nicht festhalten
  (cd "$VS" && exec setsid nohup uv run --no-sync uvicorn main:app --app-dir backend --host 127.0.0.1 --port 3900) > "$T/voicestudio.log" 2>&1 < /dev/null &
  for i in $(seq 1 90); do curl -s -m 3 http://127.0.0.1:3900/health | grep -q '"ok"' && break; sleep 2; done
fi
curl -s -m 5 http://127.0.0.1:3900/health | grep -q '"ok"' || { echo "VoiceStudio startet nicht"; tail -30 "$T/voicestudio.log"; exit 3; }
ST=http://127.0.0.1:3900/engines/sidecar/voxcpm2/install/status
if ! curl -s -m 10 $ST | grep -q '"installed": *true'; then
  log "VoxCPM2-Engine installieren"
  curl -s -m 60 -X POST http://127.0.0.1:3900/engines/sidecar/voxcpm2/install > /dev/null || true
  for i in $(seq 1 120); do curl -s -m 10 $ST | grep -q '"installed": *true' && break; sleep 5; done
  curl -s -m 10 $ST | grep -q '"installed": *true' || { echo "VoxCPM2-Installation fehlgeschlagen: $(curl -s -m 10 $ST)"; exit 4; }
fi

# 2) Parakeet TDT 0.6b v3 (int8, CC-BY-4.0) für die Aussprache-Prüfung
PK=$T/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8
if [ ! -f "$PK/tokens.txt" ]; then
  log "Parakeet laden"
  curl -sSL --retry 4 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8.tar.bz2 | tar xj -C "$T"
fi

# 3) Python mit numpy/scipy/soundfile/sherpa-onnx/pedalboard = VoiceStudio-Umgebung
PY=$VS/.venv/bin/python
$PY -c "import numpy, scipy, soundfile, sherpa_onnx, pedalboard" || { echo "VoiceStudio-venv unvollständig"; exit 5; }

cat > "$T/umgebung.sh" <<EOF
export WERK=$WERK VOICESTUDIO_URL=http://127.0.0.1:3900 PARAKEET_DIR=$PK PY=$PY
export SSL_CERT_FILE=\${SSL_CERT_FILE:-} REQUESTS_CA_BUNDLE=\${REQUESTS_CA_BUNDLE:-}
EOF
log "fertig – source $T/umgebung.sh"
