# Graph Report - anatomiq  (2026-12-22)

## Corpus Check
- 285 files · ~582,555 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .bin 1)

## Summary
- 2213 nodes · 3954 edges · 162 communities (103 shown, 59 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d44bba9f`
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
- redakteur.py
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
- geruest.py
- leber/audio/music.py
- mitochondrien/audio/music.py
- niere/audio/music.py
- kreatin/audio/music.py
- mix/music.py
- main.js
- engine/render.js
- shot5.js
- englisch/bauen.py
- blutwerte/audio/music.py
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
- check_pubmed.py
- mitochondrien/web/cells_a.js
- scenes2.js
- anabolika/web/engine.js
- blutwerte/web/engine.js
- leber/web/engine.js
- mitochondrien/web/engine.js
- niere/web/engine.js
- kreatin/web/engine.js
- engine/engine.js
- web_raas/pruefen.js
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
- sprecher.py
- laden.py
- cells_mitochondrien.js
- cells_niere.js
- cells_leber.js
- cells_schilddruese.js
- f7.js
- web_raas/cells.js
- cells_nachanabolika.js
- f9.js
- cells_sarms.js
- f8.js
- cells_blutwerte.js
- web_raas/engine.js
- ref_path
- helfer.js
- check_dossiers.py
- fertig.sh
- sichern.sh
- film.sh
- fix_kreatin.py
- cells_abnehmspritze.js
- f10.js
- 13_cells.js
- 15_cells.js
- 16_cells.js
- 14_cells.js
- 12_cells.js
- folgen12-16/film.sh
- kette.sh
- folgen12-16/probe.sh
- folgen12-16/start.sh
- eintragen.sh

## God Nodes (most connected - your core abstractions)
1. `lies()` - 24 edges
2. `build()` - 23 edges
3. `schreib()` - 21 edges
4. `build()` - 15 edges
5. `ende()` - 15 edges
6. `job_film()` - 15 edges
7. `el()` - 14 edges
8. `el()` - 14 edges
9. `el()` - 14 edges
10. `el()` - 14 edges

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

## Communities (162 total, 59 thin omitted)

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
Nodes (15): auf(), aufTakt(), imTakt(), mitte(), popStamp(), SECTIONS, SEG, SFX (+7 more)

### Community 18 - "engine/kit_bib.js"
Cohesion: 0.06
Nodes (3): blobPath(), Macrophage(), Neuron()

### Community 19 - "engine/lib.js"
Cohesion: 0.14
Nodes (25): Anim, Arrow(), arrowHead(), Badge(), Box(), C, Callout(), clamp() (+17 more)

### Community 20 - "numpy"
Cohesion: 0.11
Nodes (23): add(), env_adsr(), heart(), ir(), kick(), mtof(), pad(), piano() (+15 more)

### Community 26 - "page.js"
Cohesion: 0.17
Nodes (24): bubbleOf(), card(), closePanel(), connect(), counts(), dossierHTML(), drawPanel(), emptyState() (+16 more)

### Community 27 - "package.json"
Cohesion: 0.11
Nodes (22): author, dependencies, @fontsource/ibm-plex-mono@^5.3.2, @fontsource/ibm-plex-sans-condensed@^5.3.1, @fontsource/ibm-plex-serif@^5.3.1, @ibm/plex-mono@^2.5.0, @ibm/plex-sans-condensed@^3.0.0, @ibm/plex-serif@^2.0.0 (+14 more)

### Community 28 - "json"
Cohesion: 0.12
Nodes (6): l(), load(), load(), load(), epmc(), load()

### Community 29 - "stimme.py"
Cohesion: 0.05
Nodes (31): bildtexte(), inhalt(), js_strings(), norm_en(), sichtbar(), zahl_en(), zahlen(), zahlen_en() (+23 more)

### Community 30 - "re"
Cohesion: 0.14
Nodes (11): run(), run(), run(), run(), run(), run(), run(), run() (+3 more)

### Community 31 - "redakteur.py"
Cohesion: 0.11
Nodes (51): agent_doc(), alle(), braucht_video(), cmd_bild(), cmd_dossier(), cmd_fehler(), cmd_fertig(), cmd_film() (+43 more)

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
Nodes (12): f0(), load(), f0(), load(), f0(), load(), f0(), load() (+4 more)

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
Cohesion: 0.13
Nodes (10): { chromium }, CRF, crypto, fs, GRUND, os, OUT, path (+2 more)

### Community 53 - "shot5.js"
Cohesion: 0.18
Nodes (7): { chromium }, fs, log, open(), src, tab(), wait()

### Community 54 - "englisch/bauen.py"
Cohesion: 0.10
Nodes (8): uebersetze(), w(), lit(), w(), neu.sh script, probe.sh script, start1.sh script, start.sh script

### Community 55 - "blutwerte/audio/music.py"
Cohesion: 0.27
Nodes (13): add(), env_adsr(), heart(), intensity(), ir(), kick(), mtof(), pad() (+5 more)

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
Cohesion: 0.15
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 63 - "raas-video/web/render.js"
Cohesion: 0.17
Nodes (6): { chromium }, fs, OUT, path, { spawn }, TMP

### Community 64 - "leber/cells.js"
Cohesion: 0.26
Nodes (8): BileDuct(), build(), crPath(), ENZ, Enz(), Eye(), Gut(), Tubeway()

### Community 65 - "web/_server.js"
Cohesion: 0.12
Nodes (11): { chromium }, fs, fs, http, path, TYPES, { chromium }, {chromium} (+3 more)

### Community 66 - "scenes3.js"
Cohesion: 0.35
Nodes (10): build(), Card(), CellDetail(), DrugTag(), Enzyme(), FlowDots(), NodeBox(), setState() (+2 more)

### Community 67 - "einrichten.sh"
Cohesion: 0.90
Nodes (4): log(), modelle_(), python_(), einrichten.sh script

### Community 68 - "shot7.js"
Cohesion: 0.11
Nodes (12): { chromium }, fs, log, serve, src, { chromium }, fs, log (+4 more)

### Community 69 - "shot4.js"
Cohesion: 0.22
Nodes (7): approveOne(), { chromium }, fs, log, open(), src, wait()

### Community 70 - "check_pubmed.py"
Cohesion: 0.27
Nodes (6): load(), main(), norm(), page_title(), fetch(), load()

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

### Community 80 - "web_raas/pruefen.js"
Cohesion: 0.09
Nodes (13): { chromium }, fs, { spawnSync }, { chromium }, crypto, fs, path, { spawnSync } (+5 more)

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
Cohesion: 0.25
Nodes (7): bild(), jload(), norm(), probe(), run(), score(), zahl()

### Community 119 - "sprecher.py"
Cohesion: 0.08
Nodes (5): lauf(), sag(), Speicher, Stapel, vorlage()

### Community 120 - "laden.py"
Cohesion: 0.18
Nodes (9): ausfuehren(), _get(), modelle(), verfuegbar(), hole(), main(), pruefe(), schreibe() (+1 more)

### Community 121 - "cells_mitochondrien.js"
Cohesion: 0.24
Nodes (15): blobPath(), build(), Can(), Cardiomyocyte(), Electron(), iconHeart(), Macrophage(), Mark() (+7 more)

### Community 123 - "cells_niere.js"
Cohesion: 0.17
Nodes (6): Body(), build(), DialysisIcon(), DocIcon(), PowderTub(), Steak()

### Community 124 - "cells_leber.js"
Cohesion: 0.27
Nodes (7): BileDuct(), build(), ENZ, Enz(), Eye(), Gut(), Tubeway()

### Community 125 - "cells_schilddruese.js"
Cohesion: 0.29
Nodes (5): blend(), build(), ekgPfad(), WaageFlach(), zeig()

### Community 126 - "f7.js"
Cohesion: 0.29
Nodes (5): blend(), build(), ekgPfad(), WaageFlach(), zeig()

### Community 127 - "web_raas/cells.js"
Cohesion: 0.14
Nodes (26): ACEglyph(), alongPath(), Bead(), build(), Card(), CellDetail(), DrugTag(), Enzyme() (+18 more)

### Community 128 - "cells_nachanabolika.js"
Cohesion: 0.42
Nodes (8): AnteilBalken(), blend(), build(), HodenQuer(), Kippschalter(), Pegel(), teil(), zeig()

### Community 129 - "f9.js"
Cohesion: 0.42
Nodes (8): AnteilBalken(), blend(), build(), HodenQuer(), Kippschalter(), Pegel(), teil(), zeig()

### Community 130 - "cells_sarms.js"
Cohesion: 0.60
Nodes (5): build(), MiniDose(), PumpeTor(), PumpZelle(), RezeptorAR()

### Community 131 - "f8.js"
Cohesion: 0.60
Nodes (5): build(), MiniDose(), PumpeTor(), PumpZelle(), RezeptorAR()

### Community 132 - "cells_blutwerte.js"
Cohesion: 0.67
Nodes (3): build(), Marrow(), ROWS8

### Community 142 - "web_raas/engine.js"
Cohesion: 0.20
Nodes (11): AK, chunkWords(), E(), FL, header(), init(), S(), SEG (+3 more)

### Community 143 - "ref_path"
Cohesion: 0.08
Nodes (17): { chromium }, { chromium }, fs, path, { spawnSync }, { chromium }, fs, path (+9 more)

### Community 145 - "check_dossiers.py"
Cohesion: 0.27
Nodes (4): check_dossier(), load(), main(), texts()

### Community 150 - "cells_abnehmspritze.js"
Cohesion: 0.36
Nodes (6): build(), FallFigure(), InjPen(), lab(), LimbCut(), mono()

### Community 151 - "f10.js"
Cohesion: 0.36
Nodes (6): build(), FallFigure(), InjPen(), lab(), LimbCut(), mono()

### Community 152 - "13_cells.js"
Cohesion: 0.38
Nodes (3): build(), Faser(), Kniebeuge()

### Community 153 - "15_cells.js"
Cohesion: 0.43
Nodes (4): Bein(), build(), Kette(), Laeufer()

### Community 154 - "16_cells.js"
Cohesion: 0.47
Nodes (3): Blatt(), build(), Schlafbeere()

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 946 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **59 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `main.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1054421768707483 - nodes in this community are weakly interconnected._
- **Should `main_check.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1054421768707483 - nodes in this community are weakly interconnected._
- **Should `anabolika/web/kit.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06747638326585695 - nodes in this community are weakly interconnected._
- **Should `ref_playwright` be split into smaller, more focused modules?**
  _Cohesion score 0.06685633001422475 - nodes in this community are weakly interconnected._
- **Should `anabolika/web/lib.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1411764705882353 - nodes in this community are weakly interconnected._
- **Should `blutwerte/web/kit.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06050420168067227 - nodes in this community are weakly interconnected._