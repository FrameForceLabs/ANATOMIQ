# Graph Report - anatomiq  (2026-12-19)

## Corpus Check
- 203 files · ~403,111 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 1783 nodes · 3138 edges · 118 communities (82 shown, 36 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1b93394d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- main.mjs
- main_check.mjs
- anabolika/web/kit.js
- ref_playwright
- anabolika/web/lib.js
- blutwerte/web/kit.js
- blutwerte/web/lib.js
- leber/web/kit.js
- leber/web/lib.js
- mitochondrien/web/kit.js
- mitochondrien/web/lib.js
- niere/web/kit.js
- niere/web/lib.js
- kreatin/web/kit.js
- web/kit_bib.js
- kreatin/web/lib.js
- raas-video/web/lib.js
- engine/kit.js
- engine/kit_bib.js
- engine/lib.js
- numpy
- blutwerte/web/kit_lab.js
- leber/web/kit_lab.js
- niere/web/kit_lab.js
- kreatin/web/kit_lab.js
- engine/kit_lab.js
- page.js
- package.json
- json
- stimme.py
- re
- ref_path
- cells_v6.js
- niere/cells.js
- shot6.js
- scipy_signal
- klon_de_test.sh
- anabolika/audio/sfx.py
- blutwerte/audio/sfx.py
- leber/audio/sfx.py
- mitochondrien/audio/sfx.py
- niere/audio/sfx.py
- kreatin/audio/sfx.py
- mix/sfx.py
- scipy_signal
- anabolika/audio/music.py
- leber/audio/music.py
- mitochondrien/audio/music.py
- niere/audio/music.py
- kreatin/audio/music.py
- mix/music.py
- main.js
- engine/render.js
- shot5.js
- geruest.py
- check_pubmed.py
- anabolika/web/render.js
- blutwerte/web/render.js
- cells_v5.js
- leber/web/render.js
- mitochondrien/web/render.js
- niere/web/render.js
- kreatin/web/render.js
- raas-video/web/render.js
- leber/cells.js
- web/_server.js
- scenes3.js
- einrichten.sh
- shot7.js
- shot4.js
- check_dossiers.py
- mitochondrien/web/cells_a.js
- scenes2.js
- anabolika/web/engine.js
- blutwerte/web/engine.js
- leber/web/engine.js
- mitochondrien/web/engine.js
- niere/web/engine.js
- kreatin/web/engine.js
- engine/engine.js
- web/pruefen.js
- organs.js
- scenes1.js
- mitochondrien/web/cells_b.js
- mitochondrien/web/cells_c.js
- cells_v4.js
- cells_d.js
- blutwerte/cells.js
- session-start.sh
- katalog_draw.js
- McpError
- McpError
- McpError
- klon_test.sh
- kandidaten.sh
- reel.sh
- klon_mix_test.sh
- klon_test2.sh
- klon_test3.sh
- klon_traeger_test.sh
- klon_de_vorlage.sh
- pruefen.py
- McpError

## God Nodes (most connected - your core abstractions)
1. `el()` - 14 edges
2. `el()` - 14 edges
3. `el()` - 14 edges
4. `el()` - 14 edges
5. `el()` - 14 edges
6. `el()` - 14 edges
7. `el()` - 14 edges
8. `el()` - 14 edges
9. `drawPanel()` - 13 edges
10. `renderList()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `build()` --indirect_call--> `iconBone()`  [INFERRED]
  raas-video/anabolika/web/cells_b.js → raas-video/anabolika/web/kit.js
- `build()` --indirect_call--> `iconBrain()`  [INFERRED]
  raas-video/anabolika/web/cells_b.js → raas-video/anabolika/web/kit.js
- `build()` --indirect_call--> `iconBreast()`  [INFERRED]
  raas-video/anabolika/web/cells_b.js → raas-video/anabolika/web/kit.js
- `build()` --indirect_call--> `iconFollicle()`  [INFERRED]
  raas-video/anabolika/web/cells_b.js → raas-video/anabolika/web/kit.js
- `build()` --indirect_call--> `iconMuscle()`  [INFERRED]
  raas-video/anabolika/web/cells_b.js → raas-video/anabolika/web/kit.js

## Import Cycles
- None detected.

## Communities (118 total, 36 thin omitted)

### Community 0 - "main.mjs"
Cohesion: 0.11
Nodes (45): armKick(), bubbleOf(), card(), closePanel(), connect(), counts(), dossierHTML(), drawKick() (+37 more)

### Community 1 - "main_check.mjs"
Cohesion: 0.11
Nodes (45): armKick(), bubbleOf(), card(), closePanel(), connect(), counts(), dossierHTML(), drawKick() (+37 more)

### Community 2 - "anabolika/web/kit.js"
Cohesion: 0.07
Nodes (21): build(), build(), iconBone(), iconBrain(), iconBreast(), iconFollicle(), iconLarynx(), iconLiver() (+13 more)

### Community 3 - "ref_playwright"
Cohesion: 0.07
Nodes (22): { chromium }, fs, { chromium }, { chromium }, fs, { chromium }, { chromium }, fs (+14 more)

### Community 4 - "anabolika/web/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 5 - "blutwerte/web/kit.js"
Cohesion: 0.06
Nodes (8): popStamp(), SECTIONS, SEG, SFX, sfx(), shot(), SHOTS, wshot()

### Community 6 - "blutwerte/web/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 7 - "leber/web/kit.js"
Cohesion: 0.06
Nodes (8): popStamp(), SECTIONS, SEG, SFX, sfx(), shot(), SHOTS, wshot()

### Community 8 - "leber/web/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 9 - "mitochondrien/web/kit.js"
Cohesion: 0.06
Nodes (8): popStamp(), SECTIONS, SEG, SFX, sfx(), shot(), SHOTS, wshot()

### Community 10 - "mitochondrien/web/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 11 - "niere/web/kit.js"
Cohesion: 0.06
Nodes (8): popStamp(), SECTIONS, SEG, SFX, sfx(), shot(), SHOTS, wshot()

### Community 12 - "niere/web/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 13 - "kreatin/web/kit.js"
Cohesion: 0.06
Nodes (8): popStamp(), SECTIONS, SEG, SFX, sfx(), shot(), SHOTS, wshot()

### Community 14 - "web/kit_bib.js"
Cohesion: 0.06
Nodes (3): blobPath(), Macrophage(), Neuron()

### Community 15 - "kreatin/web/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 16 - "raas-video/web/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 17 - "engine/kit.js"
Cohesion: 0.06
Nodes (8): popStamp(), SECTIONS, SEG, SFX, sfx(), shot(), SHOTS, wshot()

### Community 18 - "engine/kit_bib.js"
Cohesion: 0.06
Nodes (3): blobPath(), Macrophage(), Neuron()

### Community 19 - "engine/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 20 - "numpy"
Cohesion: 0.12
Nodes (25): line_alpha(), add(), env_adsr(), heart(), intensity(), ir(), kick(), mtof() (+17 more)

### Community 26 - "page.js"
Cohesion: 0.17
Nodes (24): bubbleOf(), card(), closePanel(), connect(), counts(), dossierHTML(), drawPanel(), emptyState() (+16 more)

### Community 27 - "package.json"
Cohesion: 0.11
Nodes (22): author, dependencies, @fontsource/ibm-plex-mono@^5.3.2, @fontsource/ibm-plex-sans-condensed@^5.3.1, @fontsource/ibm-plex-serif@^5.3.1, @ibm/plex-mono@^2.5.0, @ibm/plex-sans-condensed@^3.0.0, @ibm/plex-serif@^2.0.0 (+14 more)

### Community 28 - "json"
Cohesion: 0.10
Nodes (10): ausfuehren(), _get(), modelle(), verfuegbar(), load(), load(), load(), load() (+2 more)

### Community 29 - "stimme.py"
Cohesion: 0.16
Nodes (13): asr(), cap_words(), chain(), hint_ok(), line(), norm(), recognizer(), score() (+5 more)

### Community 30 - "re"
Cohesion: 0.12
Nodes (9): run(), run(), run(), run(), run(), run(), run(), run() (+1 more)

### Community 31 - "ref_path"
Cohesion: 0.11
Nodes (13): { chromium }, fs, { chromium }, path, { chromium }, fs, path, { spawnSync } (+5 more)

### Community 32 - "cells_v6.js"
Cohesion: 0.16
Nodes (7): Body(), build(), crPath(), DialysisIcon(), DocIcon(), PowderTub(), Steak()

### Community 33 - "niere/cells.js"
Cohesion: 0.16
Nodes (7): Body(), build(), crPath(), DialysisIcon(), DocIcon(), PowderTub(), Steak()

### Community 34 - "shot6.js"
Cohesion: 0.15
Nodes (10): agent(), { chromium }, close(), fs, log, open(), serve, src (+2 more)

### Community 35 - "scipy_signal"
Cohesion: 0.12
Nodes (13): f0(), load(), f0(), load(), f0(), load(), f0(), load() (+5 more)

### Community 37 - "anabolika/audio/sfx.py"
Cohesion: 0.29
Nodes (13): boom(), bp(), chime(), lp(), place(), plot(), pop(), rise() (+5 more)

### Community 38 - "blutwerte/audio/sfx.py"
Cohesion: 0.29
Nodes (13): boom(), bp(), chime(), lp(), place(), plot(), pop(), rise() (+5 more)

### Community 39 - "leber/audio/sfx.py"
Cohesion: 0.29
Nodes (13): boom(), bp(), chime(), lp(), place(), plot(), pop(), rise() (+5 more)

### Community 40 - "mitochondrien/audio/sfx.py"
Cohesion: 0.29
Nodes (13): boom(), bp(), chime(), lp(), place(), plot(), pop(), rise() (+5 more)

### Community 41 - "niere/audio/sfx.py"
Cohesion: 0.29
Nodes (13): boom(), bp(), chime(), lp(), place(), plot(), pop(), rise() (+5 more)

### Community 42 - "kreatin/audio/sfx.py"
Cohesion: 0.29
Nodes (13): boom(), bp(), chime(), lp(), place(), plot(), pop(), rise() (+5 more)

### Community 43 - "mix/sfx.py"
Cohesion: 0.29
Nodes (13): boom(), bp(), chime(), lp(), place(), plot(), pop(), rise() (+5 more)

### Community 44 - "scipy_signal"
Cohesion: 0.31
Nodes (8): add(), env_adsr(), ir(), mtof(), pad(), piano(), sub(), tick()

### Community 45 - "anabolika/audio/music.py"
Cohesion: 0.22
Nodes (11): add(), env_adsr(), heart(), ir(), kick(), mtof(), pad(), piano() (+3 more)

### Community 46 - "leber/audio/music.py"
Cohesion: 0.27
Nodes (13): add(), env_adsr(), heart(), intensity(), ir(), kick(), mtof(), pad() (+5 more)

### Community 47 - "mitochondrien/audio/music.py"
Cohesion: 0.27
Nodes (13): add(), env_adsr(), heart(), intensity(), ir(), kick(), mtof(), pad() (+5 more)

### Community 48 - "niere/audio/music.py"
Cohesion: 0.27
Nodes (13): add(), env_adsr(), heart(), intensity(), ir(), kick(), mtof(), pad() (+5 more)

### Community 49 - "kreatin/audio/music.py"
Cohesion: 0.27
Nodes (13): add(), env_adsr(), heart(), intensity(), ir(), kick(), mtof(), pad() (+5 more)

### Community 50 - "mix/music.py"
Cohesion: 0.27
Nodes (13): add(), env_adsr(), heart(), intensity(), ir(), kick(), mtof(), pad() (+5 more)

### Community 51 - "main.js"
Cohesion: 0.19
Nodes (7): chunkWords(), E(), FL, header(), init(), SEG, stage

### Community 52 - "engine/render.js"
Cohesion: 0.15
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 53 - "shot5.js"
Cohesion: 0.18
Nodes (7): { chromium }, fs, log, open(), src, tab(), wait()

### Community 55 - "check_pubmed.py"
Cohesion: 0.23
Nodes (6): load(), main(), norm(), page_title(), fetch(), load()

### Community 56 - "anabolika/web/render.js"
Cohesion: 0.17
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 57 - "blutwerte/web/render.js"
Cohesion: 0.17
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 58 - "cells_v5.js"
Cohesion: 0.26
Nodes (8): BileDuct(), build(), crPath(), ENZ, Enz(), Eye(), Gut(), Tubeway()

### Community 59 - "leber/web/render.js"
Cohesion: 0.17
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 60 - "mitochondrien/web/render.js"
Cohesion: 0.17
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 61 - "niere/web/render.js"
Cohesion: 0.17
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 62 - "kreatin/web/render.js"
Cohesion: 0.17
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 63 - "raas-video/web/render.js"
Cohesion: 0.17
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 64 - "leber/cells.js"
Cohesion: 0.26
Nodes (8): BileDuct(), build(), crPath(), ENZ, Enz(), Eye(), Gut(), Tubeway()

### Community 65 - "web/_server.js"
Cohesion: 0.18
Nodes (7): { chromium }, fs, fs, http, path, TYPES, { chromium }

### Community 66 - "scenes3.js"
Cohesion: 0.35
Nodes (10): build(), Card(), CellDetail(), DrugTag(), Enzyme(), FlowDots(), NodeBox(), setState() (+2 more)

### Community 67 - "einrichten.sh"
Cohesion: 0.20
Nodes (10): HF_HOME, log(), OMNIVOICE_ANALYTICS_DISABLED, OMNIVOICE_DATA_DIR, OMNIVOICE_DEVICE, OMNIVOICE_DIAGNOSTICS_DISABLED, OMNIVOICE_IDLE_TIMEOUT_S, OMNIVOICE_SIDECAR_IDLE_TIMEOUT_S (+2 more)

### Community 68 - "shot7.js"
Cohesion: 0.11
Nodes (12): { chromium }, fs, log, serve, src, { chromium }, fs, log (+4 more)

### Community 69 - "shot4.js"
Cohesion: 0.22
Nodes (7): approveOne(), { chromium }, fs, log, open(), src, wait()

### Community 70 - "check_dossiers.py"
Cohesion: 0.27
Nodes (4): check_dossier(), load(), main(), texts()

### Community 71 - "mitochondrien/web/cells_a.js"
Cohesion: 0.39
Nodes (7): build(), Electron(), Mark(), Mito(), Proton(), RespChain(), Token()

### Community 72 - "scenes2.js"
Cohesion: 0.44
Nodes (8): ACEglyph(), Bead(), build(), Liver(), Lungs(), Panel(), Steroid(), SteroidIcon()

### Community 73 - "anabolika/web/engine.js"
Cohesion: 0.29
Nodes (5): buildCaptions(), FL, init(), SHAKES, stage

### Community 74 - "blutwerte/web/engine.js"
Cohesion: 0.29
Nodes (5): buildCaptions(), FL, init(), SHAKES, stage

### Community 75 - "leber/web/engine.js"
Cohesion: 0.29
Nodes (5): buildCaptions(), FL, init(), SHAKES, stage

### Community 76 - "mitochondrien/web/engine.js"
Cohesion: 0.29
Nodes (5): buildCaptions(), FL, init(), SHAKES, stage

### Community 77 - "niere/web/engine.js"
Cohesion: 0.29
Nodes (5): buildCaptions(), FL, init(), SHAKES, stage

### Community 78 - "kreatin/web/engine.js"
Cohesion: 0.29
Nodes (5): buildCaptions(), FL, init(), SHAKES, stage

### Community 79 - "engine/engine.js"
Cohesion: 0.29
Nodes (5): buildCaptions(), FL, init(), SHAKES, stage

### Community 80 - "web/pruefen.js"
Cohesion: 0.29
Nodes (4): { chromium }, fs, path, { spawnSync }

### Community 81 - "organs.js"
Cohesion: 0.48
Nodes (6): alongPath(), Glomerulus(), Kidney(), polyFromPath(), rayDist(), Tube()

### Community 82 - "scenes1.js"
Cohesion: 0.53
Nodes (4): build(), Gauge(), Hex(), MLabel()

### Community 83 - "mitochondrien/web/cells_b.js"
Cohesion: 0.70
Nodes (3): blobPath(), build(), Macrophage()

### Community 84 - "mitochondrien/web/cells_c.js"
Cohesion: 0.70
Nodes (4): build(), Cardiomyocyte(), iconHeart(), Neuron()

### Community 85 - "cells_v4.js"
Cohesion: 0.67
Nodes (3): build(), Marrow(), ROWS8

### Community 86 - "cells_d.js"
Cohesion: 0.83
Nodes (3): build(), Can(), TestTube()

### Community 87 - "blutwerte/cells.js"
Cohesion: 0.67
Nodes (3): build(), Marrow(), ROWS8

### Community 116 - "pruefen.py"
Cohesion: 0.24
Nodes (7): jload(), norm(), probe(), run(), score(), zahl(), zahlen()

## Knowledge Gaps
- **9 isolated node(s):** `HF_HOME`, `OMNIVOICE_ANALYTICS_DISABLED`, `OMNIVOICE_DATA_DIR`, `OMNIVOICE_DEVICE`, `OMNIVOICE_DIAGNOSTICS_DISABLED` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 794 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `boom()` connect `blutwerte/audio/sfx.py` to `numpy`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **What connects `HF_HOME`, `OMNIVOICE_ANALYTICS_DISABLED`, `OMNIVOICE_DATA_DIR` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `main.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1054421768707483 - nodes in this community are weakly interconnected._
- **Why does `check_dossier()` connect `check_dossiers.py` to `check_pubmed.py`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `main_check.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1054421768707483 - nodes in this community are weakly interconnected._
- **Why does `plot()` connect `anabolika/audio/sfx.py` to `numpy`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `anabolika/web/kit.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06747638326585695 - nodes in this community are weakly interconnected._