/* Contrôle indépendant : on recalcule suites, sommes et limites à partir du seul énoncé, avec des nombres décimaux,
   et on compare à la réponse attendue. Une erreur de raisonnement dans un générateur se voit ici.
   Usage : node tests/numerique.js 200 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, EXOS_SUITES: E, CALCULS, evalNum, lire } = new Function(src("moteur.js") + src("outils.js") + src("cours-suites.js") + src("exos-suites.js") + "\nreturn { Alea, EXOS_SUITES, CALCULS, evalNum, lire };")();
const K = +process.argv[2] || 200; let ko = 0, faits = 0;
const v = (t, x, n) => evalNum(lire(t.replace(/\\,/g, "")), x || null, n || 0), dit = (n, q, m) => { ko++; if (ko < 15) console.log("ECART", n, "|", q.enonce, "| attendu", q.attendu.valeur, "|", m); };
const proche = (a, b, e = 1e-6) => Math.abs(a - b) <= e * (1 + Math.abs(b));
const lim = a => a === "+\\infty" ? Infinity : a === "-\\infty" ? -Infinity : v(a);
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error(nom); for (let k = 0; k < K; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; f(q, m => dit(nom, q, m)); } };
const apres = (t, re) => { const m = t.match(re); if (!m) throw Error("énoncé non reconnu : " + t); return m[1]; };
// Limites de suites explicites
for (const nom of ["Quotient de polynômes", "Quantité conjuguée", "Encadrement", "Une forme indéterminée célèbre"]) chaque("limite", nom, (q, non) => {
  const u = apres(q.enonce, /u_n=(.*)\$\.$/), L = lim(q.attendu.valeur), x = v(u, "n", 1e5);
  if (isFinite(L) ? !proche(x, L, 2e-3) : !(Math.sign(x) === Math.sign(L) && Math.abs(x) > 1e3)) non("u(100000) = " + x);
});
chaque("limite", "Puissances en compétition", (q, non) => { const x = v(apres(q.enonce, /u_n=(.*)\$\.$/), "n", 150); if (!proche(x, lim(q.attendu.valeur), 1e-3)) non("u(150) = " + x); });
chaque("limite", "Une somme dont le nombre de termes augmente", (q, non) => { const t = apres(q.enonce, /\^\{n\}(.*)\$\.$/), n = 20000; let s = 0; const m = t.match(/\\frac\{(\d+)([nk])\}/); for (let k = 1; k <= n; k++) s += m[1] * (m[2] === "n" ? n : k) / (n * n + k); if (!proche(s, lim(q.attendu.valeur), 1e-3)) non(s); });
chaque("limite", "Donner un rang", (q, non) => { const m = q.enonce.match(/^\$u_n=(.*)\$ tend vers \$(-?\d+)\$.*\\frac\{1\}\{(\d+)\}/), N = +q.attendu.valeur, d = n => Math.abs(v(m[1], "n", n) - m[2]) <= 1 / m[3] + 1e-12; if (!d(N) || !d(N + 1) || d(N - 1)) non("rang"); });
// Bornes supérieures par balayage
const balaye = (u, d) => { let a = Infinity, b = -Infinity; for (let n = d; n < 4000; n++) { const x = v(u, "n", n); a = Math.min(a, x); b = Math.max(b, x); } return [a, b]; };
chaque("borne-superieure", "Borne supérieure d'une suite de valeurs", (q, non) => { const [, b] = balaye(apres(q.enonce, /\\\{(.*),\\ n/), 0); if (!proche(b, +q.attendu.valeur, 1e-2)) non(b); });
for (const nom of ["Les deux bornes à la fois", "Termes alternés"]) chaque("borne-superieure", nom, (q, non) => { const [a, b] = balaye(apres(q.enonce, /\\\{(.*),\\ n/), 1), [x, y] = q.attendu.valeur.split(";").map(Number); if (!proche(a, x, 1e-2) || !proche(b, y, 1e-2)) non([a, b]); });
chaque("borne-superieure", "Trouver le témoin", (q, non) => { const m = q.enonce.match(/1-\\frac\{(\d+)\}.*?varepsilon=\\frac\{1\}\{(\d+)\}/); let n = 0; while (!(m[1] * m[2] < n + 1)) n++; if (n !== +q.attendu.valeur) non(n); });
// Récurrences : on simule la relation écrite dans l'énoncé
const pas = (rel, a, b) => /u_\{n\+1\}/.test(rel) ? b * v(rel.replace(/u_\{n\+1\}/g, "(1)").replace(/u_n/g, "(0)")) + a * v(rel.replace(/u_\{n\+1\}/g, "(0)").replace(/u_n/g, "(1)")) : v(rel.replace(/u_n/g, "x"), "x", a);   // les relations d'ordre 2 sont linéaires
for (const nom of ["Terme général", "Limite"]) chaque("recurrences-lineaires", nom, (q, non) => { const m = q.enonce.match(/u_0=(-?\d+)\$ et \$u_\{n\+1\}=(.*?)\$/); let u = +m[1]; for (let n = 0; n < (nom === "Limite" ? 90 : 7); n++) { if (nom !== "Limite" && !proche(u, v(q.attendu.valeur, "n", n))) return non([n, u]); u = pas(m[2], u, 0); } if (nom === "Limite" && !proche(u, lim(q.attendu.valeur), 1e-4)) non(u); });
for (const nom of ["Ordre 2, racines distinctes", "Ordre 2, racine double", "Ordre 2, racines complexes"]) chaque("recurrences-lineaires", nom, (q, non) => { const m = q.enonce.match(/u_0=(-?\d+)\$, \$u_1=(-?\d+)\$ et \$u_\{n\+2\}=(.*?)\$/); let a = +m[1], b = +m[2]; for (let n = 0; n < 9; n++) { if (!proche(a, v(q.attendu.valeur, "n", n), 1e-5)) return non([n, a]); [a, b] = [b, pas(m[3], a, b)]; } });
chaque("recurrences-lineaires", "Équation caractéristique", (q, non) => { const rel = apres(q.enonce, /u_\{n\+2\}=(.*?)\$/); for (const r of q.attendu.valeur.split(";").map(Number)) if (!proche(pas(rel, 1, r), r * r)) non(r); });
chaque("recurrences-lineaires", "Solution constante", (q, non) => { const c = +q.attendu.valeur; if (!proche(pas(apres(q.enonce, /u_\{n\+1\}=(.*?)\$/), c, 0), c)) non(c); });
chaque("recurrentes", "Points fixes", (q, non) => { const f = apres(q.enonce, /mapsto(.*)\$\.$/); for (const l of q.attendu.valeur.split(";").map(Number)) if (!proche(v(f, "x", l), l)) non(l); });
chaque("recurrentes", "Suite homographique", (q, non) => { const m = q.enonce.match(/u_\{n\+1\}=(.*?)\$.*fixes sont \$(-?\d+)\$ et \$(-?\d+)\$/), w = u => (u - m[2]) / (u - m[3]), u0 = 7.317, u1 = pas(m[1], u0, 0); if (!proche(w(u1) / w(u0), v(q.attendu.valeur))) non(w(u1) / w(u0)); });
chaque("recurrentes", "Trouver la limite", (q, non) => { const f = apres(q.enonce, /u_\{n\+1\}=(.*?)\$/); let u = 0; for (let n = 0; n < 60; n++) u = pas(f, u, 0); if (!proche(u, +q.attendu.valeur)) non(u); });
chaque("recurrentes", "Prévoir le comportement", (q, non) => { const m = q.enonce.match(/u_0=(.*?)\$ et \$u_\{n\+1\}=(.*?)\$/); let u = v(m[1]), s = 0; const u0 = u; for (let n = 0; n < 400; n++) { const w = pas(m[2], u, 0); if (!s) s = Math.sign(w - u); if (s * (w - u) < -1e-9) return non("pas monotone"); u = w; if (Math.abs(u) > 1e6) break; } const g = [[1], [1], [-1], [-1]][q.attendu.valeur][0], infini = q.attendu.valeur % 2 === 1; if (g !== s) non("sens"); if (infini !== (Math.abs(u) > 1e6 || /e\^/.test(m[2]))) non("limite " + u); });
// Sommes et suites extraites
const som = (n, f, d = 1) => { let s = 0; for (let k = d; k <= n; k++) s += f(k); return s; };
chaque("monotones", "Somme télescopique", (q, non) => { const m = q.enonce.match(/frac\{(\d+)\}\{k\(k\+(\d)\)/); if (!proche(som(200000, k => m[1] / (k * (k + +m[2]))), lim(q.attendu.valeur), 1e-4)) non("somme"); });
chaque("monotones", "Somme géométrique infinie", (q, non) => { const p = v(apres(q.enonce, /left\((.*?)\\right/)); if (!proche(1 / (1 - p), lim(q.attendu.valeur))) non(p); });
chaque("monotones", "Calculer $u_{n+1}-u_n$", (q, non) => { const c = +(q.enonce.match(/frac\{(\d+)\}\{(?:n\+k|k|n)\}(?!\^)\$/) || [])[1], F = /u_n=/.test(q.enonce) && /n\+k/.test(q.enonce) ? n => som(n, k => c / (n + k)) : /v_n=/.test(q.enonce) ? n => som(2 * n, k => c / k, n) : n => som(n, k => 1 / k ** 2) + c / n; for (let n = 1; n < 8; n++) if (!proche(F(n + 1) - F(n), v(q.attendu.valeur, "n", n))) return non([n, F(n + 1) - F(n)]); });
chaque("monotones", "Approximation décimale par défaut", (q, non) => { const x = v(apres(q.enonce, /approchée de \$(.*?)\$/)), d = v(q.attendu.valeur); if (!(d <= x && x < d + .01)) non(x); });
chaque("extraites", "Limite d'une suite extraite", (q, non) => { const u = apres(q.enonce, /^\$u_n=(.*?)\$/), i = /\(u_\{2n\}\)/.test(q.enonce) ? 200000 : 200001; if (!proche(v(u, "n", i), +q.attendu.valeur, 1e-3)) non(v(u, "n", i)); });
chaque("extraites", "Suites trigonométriques", (q, non) => { const m = q.enonce.match(/\{n\\pi\}\{(\d)\}.*u_\{(\d+)n\+(\d+)\}/); if (!proche(Math.cos((3 * m[2] + +m[3]) * Math.PI / m[1]), v(q.attendu.valeur))) non("cos"); });
chaque("extraites", "Sommes partielles alternées", (q, non) => { const F = /k\+1\}\}\{k\}/.test(q.enonce) ? n => som(n, k => (k % 2 ? 1 : -1) / k) : n => som(n, k => (k % 2 ? -1 : 1) / (2 * k + 1), 0); for (let n = 1; n < 7; n++) if (!proche(F(2 * n + 2) - F(2 * n), v(q.attendu.valeur, "n", n))) return non(n); });
console.log(ko ? `${ko} écart(s).` : `Contrôle numérique : ${faits} exercices recalculés à partir de l'énoncé, aucun écart.`); process.exitCode = ko ? 1 : 0;
