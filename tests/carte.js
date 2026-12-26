/* Chaque sommet de la carte doit recevoir le clic, sur toutes les largeurs d'écran.
   Usage : python3 -m http.server 8799, puis NODE_PATH=$(npm root -g) node tests/carte.js */
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(); let essais = 0, fautes = 0;
  for (const w of [901, 950, 1024, 1100, 1180, 1240, 1241, 1280, 1366, 1440, 1536, 1680, 1920, 2560]) for (const fil of ["mpsi", "pcsi", "mp", "pc", "pt"]) for (const etat of ["neuf", "suivi"]) {
    const c = await b.newContext({ viewport: { width: w, height: 1000 } }), p = await c.newPage();
    await p.goto("http://localhost:8799/index.html");
    await p.evaluate(([f, e]) => { if (f.length < 4) { S.annee = 2; S.fil2 = f; } else S.filiere = f; if (e === "suivi") { const l = FICHES().map(x => x.id); l.slice(3, 8).forEach(i => { for (let k = 0; k < 3; k++) noter(i, "franc"); }); S.f[l[4]].next = "2026-01-01"; } sauver(); }, [fil, etat]);
    await p.reload(); await p.waitForTimeout(400);
    const r = await p.evaluate(() => [...document.querySelectorAll(".massif .sommet, .massif .passage, .releve > .passage, .releve-texte a, .releve-texte button")].flatMap(a => {
      a.scrollIntoView({ block: "center" }); const out = [];
      for (const el of a.matches(".sommet") ? [a.querySelector("svg"), a.querySelector("span")] : [a]) {
        const q = el.getBoundingClientRect(), qui = new Set();
        for (let i = 1; i < 12; i++) for (let j = 1; j < 8; j++) { const e = document.elementFromPoint(q.left + q.width * i / 12, q.top + q.height * j / 8); if (!e || !a.contains(e)) qui.add(e ? (e.closest(".sommet, a, button") || e).textContent.trim().slice(0, 30) || e.className : "rien"); }
        if (qui.size) out.push(`${a.textContent.trim()} (${el.tagName}) couvert par ${[...qui].join(" | ")}`);
      } return [...out, null];
    }));
    essais += r.filter(x => x === null).length; const f = r.filter(Boolean); fautes += f.length; if (f.length) console.log(w, fil, etat, f);
    await c.close();
  }
  await b.close(); console.log(fautes ? `${fautes} liens gênés` : `Carte : ${essais} liens essayés, tous accessibles.`); process.exit(fautes ? 1 : 0);
})();
