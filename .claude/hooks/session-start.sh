#!/bin/bash
# Stellt in Claude-Code-Cloud-Sitzungen das Graphify-CLI bereit (PyPI-Paket "graphifyy"),
# in der Version, mit der der Projekt-Skill unter .claude/skills/graphify/ installiert wurde.
# Läuft bei jedem Sitzungsstart; installiert nur, wenn graphify fehlt oder die Version nicht passt.
set -euo pipefail

# Nur in Cloud-Sitzungen (auf eigenen Rechnern installiert man Graphify selbst: uv tool install graphifyy)
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}"
VERSION="$(tr -d '[:space:]' < .claude/skills/graphify/.graphify_version 2>/dev/null || true)"
VERSION="${VERSION:-0.9.131}"
export PATH="$HOME/.local/bin:$PATH"

# ~/.local/bin für die ganze Sitzung in den Suchpfad, auch wenn graphify schon installiert ist
if [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$CLAUDE_ENV_FILE"
fi

if command -v graphify >/dev/null 2>&1 && graphify --version 2>/dev/null | grep -qx "graphify $VERSION"; then
  exit 0
fi

if command -v uv >/dev/null 2>&1; then
  uv tool install --force --quiet "graphifyy==$VERSION"
else
  python3 -m pip install --quiet --user "graphifyy==$VERSION"
fi
graphify --version
