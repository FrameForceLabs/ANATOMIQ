# sichern.sh "Nachricht" – Übersetzungswerkzeug ins Repo kopieren, Graph erneuern, committen, pushen
set -e; R=/home/user/anatomiq; Z=$R/raas-video/englisch; cd /home/user/film/en
cp bauen.py bau1.py f*.py start.sh neu.sh probe.sh takte.py schau.js warn.js film.sh fertig.sh start1.sh takte_lang.py sichern.sh texte.py cells_*.js text_*.json $Z/; mkdir -p $Z/quelle $Z/web_raas; cp quelle/* $Z/quelle/ ; cp web_raas/{cells.js,engine.js,index.html,pruefen.js} $Z/web_raas/
cd $R; test "$(git branch --show-current)" = claude/datenblatt-koerper-stand
env -u AWS_SECRET_ACCESS_KEY -u AWS_ACCESS_KEY_ID -u AWS_SESSION_TOKEN -u ANTHROPIC_BASE_URL -u ANTHROPIC_API_KEY -u CLOUDSDK_AUTH_ACCESS_TOKEN -u GH_TOKEN -u GITHUB_TOKEN -u CLAUDE_CODE_MESSAGING_TOKEN GRAPHIFY_BACKEND=none PATH=$HOME/.local/bin:$PATH graphify update . 2>&1 | tail -1
git add raas-video graphify-out/graph.json graphify-out/GRAPH_REPORT.md; git status --short | head -30
git commit -q -m "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Msepz8S4GsSDge3WcdcM1z"
git -c push.negotiate=true push -q -u origin claude/datenblatt-koerper-stand; git rev-parse --short HEAD; git ls-remote origin claude/datenblatt-koerper-stand | cut -c1-7
