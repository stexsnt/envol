// Vérifie le contenu d'Envol sans navigateur : des centaines de tirages par exercice.
// - la réponse attendue est reconnue juste, chaque erreur prévue est reconnue fausse et lisible ;
// - pas d'écriture abîmée (commande LaTeX perdue, « +- », « 1x », accolades ou $ déséquilibrés) ;
// - barèmes sur 10, problème sur 20, liens entre fiches et exercices.
// Usage : node tests/verifier.js 300   (code de sortie 1 en cas d'échec)
const fs = require("fs"), path = require("path");
const src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const CHAP = ["ete", "raisonnement", "calcul", "complexes", "techniques", "suites", "fonctions", "arithmetique", "structures", "matrices", "polynomes", "asymptotique", "espaces", "determinants", "integration", "denombrement", "probabilites", "prehilbertiens", "series", "deux-variables", "reduction", "polynomes-endo", "series2", "normes", "integrales2", "discretes", "suites-fonctions", "series-entieres", "euclidiens", "parametre", "esperance2", "groupes", "equations2", "differentiel"], maj = c => c.toUpperCase().replace(/-/g, "_");
const M = new Function(["moteur.js", "outils.js", ...CHAP.flatMap(c => [`cours-${c}.js`, `exos-${c}.js`, `problemes-${c}.js`])].map(src).join("\n") + `\nreturn { verifier, Alea, texBorne, CALCULS, COURS: [${CHAP.map(c => "...COURS_" + maj(c))}], EXOS: Object.assign({}, ${CHAP.map(c => "EXOS_" + maj(c))}), PB: [${CHAP.map(c => "...PROBLEMES_" + maj(c))}] };`)();
const { verifier, Alea, texBorne, COURS, EXOS, CALCULS, PB } = M, N = +process.argv[2] || 300;
let echecs = 0; const vus = new Set();
const echec = (ou, ...m) => { echecs++; const c = ou.replace(/#.*/, "") + m[0]; if (!vus.has(c)) { vus.add(c); console.log("ECHEC", ou, ...m); } };
const MAUVAIS = [[/[\t\f\v\x08]/, "commande abîmée"], [/\+\s*-/, "+-"], [/-\s*-/, "--"], [/(?<!\\frac|\d|[}.,^_])1(?:[a-z]|\\(?:lambda|mu|times\s*(?:u|x|n)))/, "1x"], [/(^|[^0-9.,}])0[xnk]/, "0x"], [/(?<!\\pi|\\int)[a-zA-Z)]\^\d\d/, "exposant à deux chiffres sans accolades"], [/[a-zA-Z)]\^-\d/, "exposant négatif sans accolades"], [/[a-z)]\^(?:1(?!\d)|\{1\})/, "puissance 1"], [/undefined|NaN|\[object|Infinity/, "valeur manquante"], [/\+\s*\$/, "+ final"], [/\(\+/, "(+"]];
const COMMANDES = new Set("bar Sigma kappa zeta Pi Phi chi partial nabla langle rangle perp tfrac widetilde det vdots sigma tau dim oplus top varphi psi Delta delta triangle ast star array mid nmid wedge vee longmapsto frac binom sqrt left right in notin subset cap cup setminus varnothing overline forall exists Rightarrow Leftrightarrow iff mapsto to infty mathbb mathcal mathrm mathbf text sum int ln cos sin times cdot cdots ldots pi leqslant geqslant neq equiv approx circ varepsilon alpha lambda mu ell rho varphi Delta theta sup inf max min lim quad qquad preccurlyeq not Id cl pm sim displaystyle dfrac exp Big prime lfloor rfloor beta Longrightarrow leftrightarrow leftarrow prod tan min max begin end lambda big omega Omega arg delta eta gamma overrightarrow mathring bigcap bigcup pm bigl bigr nu gamma varphi arctan arcsin arccos Gamma log top middle deg sqrt".split(" "));
function propre(t, ou) {
  if (typeof t !== "string") return;
  if (/(?<!\\)\$\$/.test(t)) { echec(ou, "deux dollars à la suite", t.slice(Math.max(0, t.indexOf("$$") - 60), t.indexOf("$$") + 100)); return; }
  for (const f of t.split(/(?<!\\)\$/).filter((_, i) => i % 2)) for (const [, c] of f.matchAll(/\\([a-zA-Z]+)/g)) if (!COMMANDES.has(c)) { echec(ou, "commande inconnue \\" + c, f.slice(0, 160)); return; }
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
  (a.lignes || []).forEach(c => propre(c, ou + " ligne")); (a.msgs || []).forEach(c => propre(c, ou + " message"));
  if (a.type === "cases") { const b = a.valeur.split(";").filter(Boolean); if (!b.length) echec(ou, "aucune bonne réponse à cocher"); if (new Set(a.choix).size < a.choix.length) echec(ou, "phrases en double"); a.choix.forEach((_, i) => { if (!b.includes(String(i)) && !a.msgs[i]) echec(ou, "phrase fausse sans message :", a.choix[i]); }); if (verifier(a, a.choix.map((_, i) => i).join(";")).etat === "juste" && b.length < a.choix.length) echec(ou, "tout cocher est accepté"); }
  if (a.type === "ordre") { const b = a.valeur.split(";"); if (verifier(a, [...b].reverse().join(";")).etat === "juste" || verifier(a, b.slice(1).join(";")).etat === "juste" || verifier(a, b.slice(0, -1).join(";")).etat === "juste") echec(ou, "un mauvais ordre est accepté"); a.lignes.forEach((l, i) => { if (!b.includes(String(i)) && !a.msgs[i]) echec(ou, "intrus sans message"); }); }
  const saisir = v => a.type === "intervalle" ? { a: texBorne(v.a), b: texBorne(v.b), ao: v.ao, bo: v.bo } : v;
  const r = verifier(a, saisir(a.valeur)); if (r.etat !== "juste") echec(ou, "bonne réponse refusée :", JSON.stringify(a.valeur), r.etat, r.msg);
  for (const e of a.erreurs || []) { propre(e.msg, ou + " message"); const v = verifier(a, saisir(e.valeur)); if (v.etat === "juste") { degen[ou.replace(/#.*/, "")] = (degen[ou.replace(/#.*/, "")] || 0) + 1; } else if (v.etat === "illisible") echec(ou, "erreur prévue illisible :", JSON.stringify(e.valeur), v.msg); }
}
const degen = {};
for (const f of COURS) {
  const p = (t, n) => propre(t, `fiche ${f.num} ${n}`); [f.titre, f.accroche, f.atoi].forEach(t => p(t, "texte"));
  for (const b of f.blocs) { [b.titre, b.texte, b.suite, b.colle, b.enonce, b.note, b.exemple].forEach(t => p(t, b.type)); [].concat(b.formule || []).forEach(x => propre(`$${x}$`, `fiche ${f.num} formule`)); (b.items || []).flat().forEach(t => p(t, b.type)); (b.liste || []).forEach(t => p(t, "liste")); (b.demo || b.etapes || []).flat().forEach(t => p(t, "étape")); if (b.colle && (!b.demo || typeof b.colle !== "string")) echec(f.id, "question de colle sans démonstration", b.titre); }
  const E = EXOS[f.id]; if (!E) { echec(f.id, "pas d'exercices"); continue; }
  for (const n of [1, 2]) if (E.exos.filter(e => e.niv === n).length < 2) echec(f.id, "moins de deux exercices de niveau", n);
  E.exos.forEach((e, i) => { for (let k = 0; k < N; k++) { try { controle(e.gen(Alea(k * 7919 + i)), `${f.num} ${e.nom}#${k}`); } catch (x) { echec(`${f.num} ${e.nom}#${k}`, "plante :", x.stack.split("\n").slice(0, 3).join(" ")); } } });
  for (const x of E.rediger) { [x.enonce, x.titre, ...x.indices, ...x.corrige, ...x.bareme.map(b => b[1])].forEach(t => propre(t, `${f.num} rédiger ${x.id}`)); const t = x.bareme.reduce((s, b) => s + b[0], 0); if (t !== 10) echec(`${f.num} rédiger ${x.id}`, "barème sur", t); }
}
CALCULS.forEach((g, i) => { for (let k = 0; k < N; k++) { try { controle(g(Alea(k * 104729 + i)), `calcul ${g.name}#${k}`); } catch (x) { echec(`calcul ${g.name}#${k}`, "plante :", x.stack.split("\n").slice(0, 3).join(" ")); } } });
for (const p of PB) { propre(p.intro, p.id); const q = p.parties.flatMap(a => a.questions); q.forEach((x, i) => { if (x.attendu) controle(x, `${p.id} q${i + 1}`); else { [x.enonce, ...x.indices, ...x.corrige].forEach(t => propre(t, `${p.id} q${i + 1}`)); } }); const t = q.reduce((s, x) => s + x.pts, 0); if (t !== 20) echec(p.id, "barème sur", t); }
for (const [k, n] of Object.entries(degen)) if (n > N * .03) echec(k, `erreur prévue égale à la bonne réponse dans ${n} tirages sur ${N}`);
/* Figures : chaque nom est défini une seule fois, et chaque fiche a sa figure et sa vignette. */
{ const noms = fs.readdirSync(path.join(__dirname, "..", "js")).filter(f => /^figures/.test(f)).flatMap(f => [...src(f).matchAll(/^FIGURES\.(\w+)/gm)].map(m => m[1])), app = src("app.js"); noms.filter((n, i) => noms.indexOf(n) !== i).forEach(n => echec(n, "figure définie deux fois"));
  for (const f of COURS) { if (!app.includes(`    ${f.vignette}: \``)) echec(f.id, "pas de vignette", f.vignette); for (const b of f.blocs) if (b.figure) { if (!noms.includes(b.figure)) echec(f.id, "figure inconnue", b.figure); if (b.type !== "def") echec(f.id, "figure hors d'un bloc def", b.figure); } } for (const p of PB) if (p.figure && !noms.includes(p.figure)) echec(p.id, "figure inconnue", p.figure); }
echecs += require("./gabarits.js");
const nb = Object.values(EXOS).reduce((s, e) => s + e.exos.length + e.rediger.length, 0) + CALCULS.length;
console.log(echecs ? `\n${echecs} échec(s).` : `Tout est bon : ${COURS.length} fiches, ${nb} exercices, ${N} tirages chacun.`);
process.exitCode = echecs ? 1 : 0;
