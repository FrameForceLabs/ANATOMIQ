#!/usr/bin/env python3
"""Sofortstart: Countdown als feste Leiste unten, immer sichtbar."""
P = '/home/user/raas-video/redaktion/index.html'
s = open(P, encoding='utf-8').read()


def rep(a, b):
    global s
    n = s.count(a)
    assert n == 1, (n, a[:90])
    s = s.replace(a, b)


rep(".kick{margin:14px max(4vw,16px) 0;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;background:#11272a;border:2px solid #2ec4b6;padding:10px 12px 12px 14px;box-shadow:0 7px 0 rgba(0,0,0,.28);animation:cin .25s ease both;position:relative;overflow:hidden}",
    ".kick{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);width:min(880px,calc(100% - 24px));z-index:45;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;background:#11272a;border:2px solid #2ec4b6;padding:10px 12px 12px 14px;box-shadow:0 8px 0 rgba(0,0,0,.35),0 18px 44px rgba(0,0,0,.5);animation:kin .35s cubic-bezier(.2,1.3,.4,1) both;overflow:hidden}\n"
    "@keyframes kin{from{transform:translate(-50%,28px);opacity:0}to{transform:translate(-50%,0);opacity:1}}\n"
    "body.kon{padding-bottom:calc(var(--kh,0px) + 28px)}\n"
    "body.kon .toast{bottom:calc(var(--kh,0px) + 30px)}")
rep("@media(max-width:700px){.kick .cd{font-size:24px}.kick .row{flex-basis:100%}.kick .row .b{flex:1}}",
    "@media(max-width:700px){.kick{bottom:8px;width:calc(100% - 16px);align-items:flex-start;gap:8px 10px;padding:10px 10px 12px}.kick .kl{margin-top:3px}.kick .kt{flex:1 1 150px;font-size:15px}.kick .kt small{font-size:13px}.kick .cd{font-size:22px}.kick .row{flex-basis:100%}.kick .row .b{flex:1}body.kon .toast{bottom:calc(var(--kh,0px) + 18px)}}")
# Element aus der Bühne nehmen und neben den Toast setzen
rep('<div class="wrap"><div class="rail" id="rail"></div></div>\n  <div class="kick" id="kick" role="region" aria-label="Fakten-Start" hidden></div>',
    '<div class="wrap"><div class="rail" id="rail"></div></div>')
rep('<div class="toast" id="toast" hidden role="status">',
    '<div class="kick" id="kick" role="region" aria-label="Fakten-Start" hidden></div>\n<div class="toast" id="toast" hidden role="status">')
# Höhe merken, damit Toast und Seitenende Platz machen
rep("  el.dataset.k = key; el.className = 'kick' + (cls ? ' ' + cls : ''); el.innerHTML = h; el.hidden = !h;\n}",
    "  el.dataset.k = key; el.className = 'kick' + (cls ? ' ' + cls : ''); el.innerHTML = h; el.hidden = !h;\n"
    "  document.body.classList.toggle('kon', !!h); kickH();\n}\n"
    "function kickH() { const el = $('#kick'); if (el && !el.hidden) document.body.style.setProperty('--kh', el.offsetHeight + 'px'); }\n"
    "if (window.ResizeObserver) new ResizeObserver(kickH).observe($('#kick'));")
open(P, 'w', encoding='utf-8').write(s)
b = '// ---------- Sofortstart: Fakten startet nach Freigaben ----------'
open('index.test.html', 'w', encoding='utf-8').write(s.replace(b, 'window.__KS = KS; window.__Q = QUEUE; window.__needsRec = needsRec; window.__fire = fireKick; window.__renderAll = renderAll;\n' + b))
print('ok', len(s))
