// Vérifie le contenu d'Envol sans navigateur : des centaines de tirages par exercice.
// - la réponse attendue est reconnue juste, chaque erreur prévue est reconnue fausse et lisible ;
// - pas d'écriture abîmée (commande LaTeX perdue, « +- », « 1x », accolades ou $ déséquilibrés) ;
// - barèmes sur 10, problème sur 20, liens entre fiches et exercices.
// Usage : node tests/verifier.js 300   (code de sortie 1 en cas d'échec)
const fs = require("fs"), path = require("path");
const src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const M = new Function(src("moteur.js") + src("cours-suites.js") + src("exos-suites.js") + src("problemes-suites.js") + "\nreturn { verifier, Alea, COURS_SUITES, EXOS_SUITES, CALCULS, PROBLEMES_SUITES };")();
const { verifier, Alea, COURS_SUITES, EXOS_SUITES, CALCULS, PROBLEMES_SUITES } = M, N = +process.argv[2] || 300;
let echecs = 0; const vus = new Set();
const echec = (ou, ...m) => { echecs++; const c = ou.replace(/#.*/, "") + m[0]; if (!vus.has(c)) { vus.add(c); console.log("ECHEC", ou, ...m); } };
const MAUVAIS = [[/[\t\f\v\x08]/, "commande abîmée"], [/\+\s*-/, "+-"], [/-\s*-/, "--"], [/(?<!\\frac|\d|[}.,^_])1(?:[a-z]|\\(?:lambda|mu|times\s*(?:u|x|n)))/, "1x"], [/(^|[^0-9.,}])0[xnk]/, "0x"], [/[a-z)]\^\{?1\}?(?![\d])/, "puissance 1"], [/undefined|NaN|\[object|Infinity/, "valeur manquante"], [/\+\s*\$/, "+ final"], [/\(\+/, "(+"]];
function propre(t, ou) {
  if (typeof t !== "string") return;
  for (const f of t.split(/(?<!\\)\$/).filter((_, i) => i % 2)) for (const [re, nom] of MAUVAIS) if (re.test(f)) { echec(ou, `écriture « ${nom} » :`, f.slice(0, 200)); return; }
  if (/undefined|NaN|\[object/.test(t)) echec(ou, "valeur manquante :", t.slice(0, 160));
  if ((t.match(/(?<!\\)\$/g) || []).length % 2) echec(ou, "nombre impair de $ :", t.slice(0, 160));
  if (/[\t\f\v\x08]/.test(t)) echec(ou, "commande LaTeX abîmée :", t.slice(0, 160));
  let p = 0; for (const c of t.replace(/\\[{}]/g, "")) { if (c === "{") p++; if (c === "}") p--; if (p < 0) break; } if (p) echec(ou, "accolades :", t.slice(0, 160));
}
function controle(q, ou) {
  const a = q.attendu; propre(q.enonce, ou); propre(q.correction, ou + " correction"); (q.indices || []).forEach(i => propre(i, ou + " indice")); (a.choix || []).forEach(c => propre(c, ou + " choix"));
  if (!q.correction) echec(ou, "pas de correction");
  if (a.type === "qcm" && new Set(a.choix).size < a.choix.length) echec(ou, "propositions en double", a.choix.join(" | "));
  const r = verifier(a, a.valeur); if (r.etat !== "juste") echec(ou, "bonne réponse refusée :", JSON.stringify(a.valeur), r.etat, r.msg);
  for (const e of a.erreurs || []) { propre(e.msg, ou + " message"); const v = verifier(a, e.valeur); if (v.etat === "juste") { degen[ou.replace(/#.*/, "")] = (degen[ou.replace(/#.*/, "")] || 0) + 1; } else if (v.etat === "illisible") echec(ou, "erreur prévue illisible :", JSON.stringify(e.valeur), v.msg); }
}
const degen = {};
for (const f of COURS_SUITES) {
  const p = (t, n) => propre(t, `fiche ${f.num} ${n}`); [f.titre, f.accroche, f.atoi].forEach(t => p(t, "texte"));
  for (const b of f.blocs) { [b.titre, b.texte, b.suite, b.colle, b.enonce, b.note, b.exemple].forEach(t => p(t, b.type)); if (b.formule) propre(`$${b.formule}$`, `fiche ${f.num} formule`); (b.items || []).flat().forEach(t => p(t, b.type)); (b.liste || []).forEach(t => p(t, "liste")); (b.demo || b.etapes || []).flat().forEach(t => p(t, "étape")); if (b.colle && (!b.demo || typeof b.colle !== "string")) echec(f.id, "question de colle sans démonstration", b.titre); }
  const E = EXOS_SUITES[f.id]; if (!E) { echec(f.id, "pas d'exercices"); continue; }
  for (const n of [1, 2]) if (E.exos.filter(e => e.niv === n).length < 2) echec(f.id, "moins de deux exercices de niveau", n);
  E.exos.forEach((e, i) => { for (let k = 0; k < N; k++) { try { controle(e.gen(Alea(k * 7919 + i)), `${f.num} ${e.nom}#${k}`); } catch (x) { echec(`${f.num} ${e.nom}#${k}`, "plante :", x.stack.split("\n").slice(0, 3).join(" ")); } } });
  for (const x of E.rediger) { [x.enonce, x.titre, ...x.indices, ...x.corrige, ...x.bareme.map(b => b[1])].forEach(t => propre(t, `${f.num} rédiger ${x.id}`)); const t = x.bareme.reduce((s, b) => s + b[0], 0); if (t !== 10) echec(`${f.num} rédiger ${x.id}`, "barème sur", t); }
}
CALCULS.forEach((g, i) => { for (let k = 0; k < N; k++) { try { controle(g(Alea(k * 104729 + i)), `calcul ${g.name}#${k}`); } catch (x) { echec(`calcul ${g.name}#${k}`, "plante :", x.stack.split("\n").slice(0, 3).join(" ")); } } });
for (const p of PROBLEMES_SUITES) { propre(p.intro, p.id); const q = p.parties.flatMap(a => a.questions); q.forEach((x, i) => { if (x.attendu) controle(x, `${p.id} q${i + 1}`); else { [x.enonce, ...x.indices, ...x.corrige].forEach(t => propre(t, `${p.id} q${i + 1}`)); } }); const t = q.reduce((s, x) => s + x.pts, 0); if (t !== 20) echec(p.id, "barème sur", t); }
for (const [k, n] of Object.entries(degen)) if (n > N * .03) echec(k, `erreur prévue égale à la bonne réponse dans ${n} tirages sur ${N}`);
echecs += require("./gabarits.js");
const nb = Object.values(EXOS_SUITES).reduce((s, e) => s + e.exos.length + e.rediger.length, 0) + CALCULS.length;
console.log(echecs ? `\n${echecs} échec(s).` : `Tout est bon : ${COURS_SUITES.length} fiches, ${nb} exercices, ${N} tirages chacun.`);
process.exitCode = echecs ? 1 : 0;
