const fs = require('fs');
// === GROUND TRUTH aus den 14 Screenshots der echten ABW ===
const S = {
  fundament: { name: "Gemeinsames Fundament", note: "jede Welt startet hier", mods: [
    "Onboarding", "Grundverstaendnis (Chart + Fundamental)", "Grundlagen-Analyse (Marktphasen, PA, Volumen, Sessions, ATR, Kontext)", "Spielfeldanalyse", "Technische Grundlagen (ATAS, Bookmap, Datenfeed)"
  ]},
  wege: [
    { id: "scalping", name: "Scalping-Welt", sub: "Traivend Scalping - 498 L", color: "#f6a823", mods: [
      "Die entscheidenden Kernfaktoren", "Die Ausfuehrung - Das Management", "THE SECRET - Der Orderflow", "Fortgeschrittenes Fundament", "Overtrading Webinar", "Die Handelsstrategien", "Vertiefung - Das Research", "Der Tradingplan", "Die Tradingpsychologie", "Umsetzung ins Echtgeld (EK/FK)", "Skalierung & DEIN Weg", "Abschluss"
    ]},
    { id: "intraday", name: "Intradaywelt", sub: "Intraday allgemein - 274 L", color: "#38bdf8", mods: [
      "Einfuehrung", "Smart Money Concept", "Bias", "Edge Schmiede", "Handelssysteme", "Indikatoren", "Management", "Marktzyklen & Handelssessions", "Mindset", "Abschluss Intraday-Welt"
    ]},
    { id: "dominik", name: "Intraday - Dominiks Edge", sub: "89 L - SMC/ICT", color: "#34d399", mods: [
      "Einfuehrung Dominiks Edge", "Orderbloecke", "Breakerbloecke", "FVG & iFVG", "Liquiditaet", "Data High/Low", "VWAP", "SMT", "Abschluss"
    ]},
    { id: "bias", name: "BIAS Mastery", sub: "509 L - Herzstueck", color: "#a78bfa", mods: [
      "Technik (TradingView)", "Price Action (78)", "Volumen", "Handelssessions", "Tagesrange", "Marktphaenomene & fund. Einfluesse", "Bias-Charakteristiken (140)", "Locations, Key Levels & Alarme", "Gewichtung der Faktoren", "Bias-System v1", "Praxisteil der Bias-Analyse", "Bias-System v2", "Anwendung in der Praxis", "Schluss"
    ]}
  ],
  finale: { name: "Finale Phase (gemeinsam)", mods: ["Research-Welt (Orderflow, FPC, Struktur, Bias)", "Umsetzung ins Echtgeld", "Skalierung", "Abschluss"] },
  mastermind: { name: "Mastermind (parallel)", color: "#f472b6", mods: ["Sonntags-Sonderwebinare", "Woechentl. Live-Tradings", "FAQ-Calls / Open Floor", "Special Events", "Footprint-Workshop", "Live Trading Mastermind", "Excellence 1:1 (Kaan)"] }
};
fs.writeFileSync("C:/Users/Slesh/Desktop/ausbildungswelt-roadmap/data/abw-structure.json", JSON.stringify(S, null, 2));

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function wrap(s, max) {
  s = s.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const w = s.split(" "), L = []; let c = "";
  for (const x of w) { if ((c + " " + x).trim().length > max) { if (c) L.push(c); c = x; } else c = (c + " " + x).trim(); }
  if (c) L.push(c); return L.slice(0, 2);
}
const tsp = (arr, x) => arr.map((l, k) => `<tspan x="${x}" dy="${k ? 11 : 0}">${esc(l)}</tspan>`).join("");

const laneX = [150, 440, 730, 1020], mmX = 1270;
const topY = 64, hubY = 150, laneTop = 250, rowH = 44, dotR = 8, hubX = 585;
let svg = "";
// fundament band
const fX0 = 150, fX1 = 1020, fy = topY;
svg += `<line x1="${fX0}" y1="${fy}" x2="${fX1}" y2="${fy}" class="ln" stroke="#f6a823"/>`;
S.fundament.mods.forEach((m, i) => { const x = fX0 + i * ((fX1 - fX0) / (S.fundament.mods.length - 1));
  svg += `<circle cx="${x}" cy="${fy}" r="7" class="st" stroke="#f6a823"/>`;
  svg += `<text x="${x}" y="${fy - 16}" class="lbl">${tsp(wrap(m, 16), x)}</text>`; });
svg += `<text x="${fX0}" y="${fy + 24}" class="band" fill="#f6a823">FUNDAMENT - fuer alle Wege Pflicht</text>`;
// hub
svg += `<line x1="${hubX}" y1="${fy}" x2="${hubX}" y2="${hubY}" class="ln" stroke="#f6a823"/>`;
svg += `<rect x="${hubX - 80}" y="${hubY - 18}" width="160" height="36" rx="18" fill="#1a1a1a" stroke="#f6a823" stroke-width="2"/>`;
svg += `<text x="${hubX}" y="${hubY + 5}" class="hub">WAEHLE DEINEN WEG</text>`;
laneX.forEach(x => { svg += `<path d="M${hubX} ${hubY + 18} C ${hubX} ${laneTop - 30}, ${x} ${hubY + 30}, ${x} ${laneTop}" class="ln dash" stroke="#666" fill="none"/>`; });
// lanes
let maxBottom = 0;
S.wege.forEach((w, wi) => { const x = laneX[wi];
  svg += `<rect x="${x - 105}" y="${laneTop - 34}" width="210" height="26" rx="8" fill="${w.color}22" stroke="${w.color}"/>`;
  svg += `<text x="${x}" y="${laneTop - 19}" class="lane" fill="${w.color}">${esc(w.name)}</text>`;
  svg += `<text x="${x}" y="${laneTop - 8}" class="lanesub">${esc(w.sub)}</text>`;
  const n = w.mods.length, yB = laneTop + 24 + (n - 1) * rowH;
  svg += `<line x1="${x}" y1="${laneTop + 24}" x2="${x}" y2="${yB}" class="ln" stroke="${w.color}"/>`;
  w.mods.forEach((m, i) => { const y = laneTop + 24 + i * rowH;
    svg += `<circle cx="${x}" cy="${y}" r="${dotR}" class="st" stroke="${w.color}"/>`;
    svg += `<text x="${x + 16}" y="${y + 4}" class="lblL">${tsp(wrap(m, 26), x + 16)}</text>`; });
  maxBottom = Math.max(maxBottom, yB);
});
// finale
const finY = maxBottom + 60;
svg += `<line x1="150" y1="${finY}" x2="1020" y2="${finY}" class="ln" stroke="#f6a823"/>`;
laneX.forEach((x, wi) => { const n = S.wege[wi].mods.length, yB = laneTop + 24 + (n - 1) * rowH; svg += `<path d="M${x} ${yB} C ${x} ${finY - 30}, ${hubX} ${yB}, ${hubX} ${finY}" class="ln dash" stroke="#666" fill="none"/>`; });
S.finale.mods.forEach((m, i) => { const x = 150 + i * ((1020 - 150) / (S.finale.mods.length - 1));
  svg += `<circle cx="${x}" cy="${finY}" r="7" class="st" stroke="#f6a823"/>`;
  svg += `<text x="${x}" y="${finY + 22}" class="lbl">${tsp(wrap(m, 16), x)}</text>`; });
svg += `<text x="150" y="${finY - 16}" class="band" fill="#f6a823">FINALE - gemeinsam (Research, Echtgeld, Skalierung, Abschluss)</text>`;
// mastermind rail
const mm = S.mastermind, mmTop = topY, mmBot = finY;
svg += `<line x1="${mmX}" y1="${mmTop}" x2="${mmX}" y2="${mmBot}" class="ln dash2" stroke="${mm.color}"/>`;
svg += `<text x="${mmX}" y="${mmTop - 30}" class="lane" fill="${mm.color}">MASTERMIND</text>`;
svg += `<text x="${mmX}" y="${mmTop - 18}" class="lanesub">parallel - ab Tag 1</text>`;
mm.mods.forEach((m, i) => { const y = mmTop + 10 + i * ((mmBot - mmTop - 20) / (mm.mods.length - 1));
  svg += `<circle cx="${mmX}" cy="${y}" r="7" class="st" stroke="${mm.color}"/>`;
  svg += `<text x="${mmX - 14}" y="${y + 4}" class="lblR">${tsp(wrap(m, 22), mmX - 14)}</text>`; });
const W = 1360, H = finY + 70;
const html = `<h2>Eure Roadmap als Wege-Netz</h2>
<p class="subtitle">Aus euren echten Screenshots gebaut. Gemeinsames Fundament -&gt; <b>4 Welten zur Wahl</b> -&gt; gemeinsame Finale. Mastermind laeuft parallel.</p>
<style>
 .wbox{background:#121212;border:1px solid #333;border-radius:12px;padding:12px;overflow:auto}
 .ln{stroke-width:4;stroke-linecap:round}.ln.dash{stroke-width:2;stroke-dasharray:4 5;opacity:.6}.ln.dash2{stroke-width:3;stroke-dasharray:2 6;opacity:.8}
 .st{fill:#1a1a1a;stroke-width:3}
 .lbl{fill:#cfcfcf;font:600 9px Inter,sans-serif;text-anchor:middle}
 .lblL{fill:#dcdcdc;font:600 11px Inter,sans-serif;text-anchor:start}
 .lblR{fill:#dcdcdc;font:600 10px Inter,sans-serif;text-anchor:end}
 .band{font:700 10px Inter;letter-spacing:.05em}
 .lane{font:800 12px Inter;text-anchor:middle}.lanesub{fill:#888;font:600 9px Inter;text-anchor:middle}
 .hub{fill:#f6a823;font:800 11px Inter;text-anchor:middle;letter-spacing:.04em}
 .legend{display:flex;gap:16px;flex-wrap:wrap;margin:10px 2px;font:600 11px Inter;color:#a6a6a6}
 .legend i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:5px;vertical-align:-1px}
</style>
<div class="wbox"><svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:1180px">${svg}</svg></div>
<div class="legend">
 <span><i style="border:2px solid #f6a823;background:#1a1a1a"></i>Scalping</span>
 <span><i style="border:2px solid #38bdf8;background:#1a1a1a"></i>Intradaywelt</span>
 <span><i style="border:2px solid #34d399;background:#1a1a1a"></i>Dominiks Edge</span>
 <span><i style="border:2px solid #a78bfa;background:#1a1a1a"></i>BIAS Mastery</span>
 <span><i style="border:2px solid #f472b6;background:#1a1a1a"></i>Mastermind</span>
</div>
<div class="options" style="margin-top:16px">
 <div class="option" data-choice="ok" onclick="toggleSelect(this)"><div class="letter">A</div><div class="content"><h3>Topologie passt</h3><p>Fundament -&gt; 4 Welten -&gt; Finale, Mastermind parallel. Weiter zur Spec.</p></div></div>
 <div class="option" data-choice="fix" onclick="toggleSelect(this)"><div class="letter">B</div><div class="content"><h3>Wege/Beziehung anpassen</h3><p>z.B. kein gemeinsames Finale, oder Welten ganz unabhaengig, oder Reihenfolge anders.</p></div></div>
 <div class="option" data-choice="mod" onclick="toggleSelect(this)"><div class="letter">C</div><div class="content"><h3>Module korrigieren</h3><p>Ein Modul fehlt/falsch einsortiert/falsch benannt.</p></div></div>
</div>`;
fs.writeFileSync("C:/Users/Slesh/Desktop/ausbildungswelt-roadmap/.superpowers/brainstorm/8651-1780166284/content/wege-map.html", html);
console.log("OK wege:", S.wege.map(w => w.id + ":" + w.mods.length).join(", "), "| H:", H);
