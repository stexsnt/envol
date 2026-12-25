/* Contrôle indépendant du chapitre 1 : on relit l'énoncé (ensembles, fonctions, relations) et on recalcule la réponse
   par énumération, sans utiliser le code qui l'a fabriquée. Usage : node tests/numerique-raisonnement.js 200 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB, evalNum, lire, verifier } = new Function(["moteur.js", "outils.js", "exos-raisonnement.js", "problemes-raisonnement.js"].map(src).join("\n") + "\nreturn { Alea, E: EXOS_RAISONNEMENT, PB: PROBLEMES_RAISONNEMENT, evalNum, lire, verifier };")();
const K = +process.argv[2] || 200; let ko = 0, faits = 0; const faitsNoms = new Set();
const v = (t, x, n) => evalNum(lire(t.replace(/\\,/g, "")), x || null, n || 0);
const proche = (a, b, e = 1e-7) => Math.abs(a - b) <= e * (1 + Math.abs(b));
const net = t => t.replace(/(\\(?:mapsto|geqslant|leqslant|to|equiv)) /g, "$1");
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error(nom); faitsNoms.add(id + nom); for (let k = 0; k < K; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; if (q.attendu.choix) q.attendu.choix = q.attendu.choix.map(net); try { r = f(net(q.enonce), q.attendu, q); } catch (x) { r = x.message; } if (r) { ko++; if (ko < 15) console.log("ECART", nom, "|", q.enonce, "| attendu", JSON.stringify(q.attendu.valeur), "|", r); } } };
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };
const ens = t => /varnothing/.test(t) || !t.trim() ? [] : t.replace(/\\[{}]/g, "").split("\\,;\\,").map(Number), eg = (a, b) => a.length === b.length && a.every(x => b.some(y => proche(x, y)));
const suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), rep = a => a.valeur === "∅" ? [] : String(a.valeur).split(";").map(x => v(x));
/* Expression ensembliste → booléen, pour un élément dont on sait s'il est dans A, B, C. */
function dans(t, o) {
  let i = 0; const s = t.replace(/\s/g, ""), prends = x => s.startsWith(x, i) && (i += x.length, true);
  const atome = () => { if (prends("\\overline{")) { const x = expr(); prends("}"); return !x; } if (prends("(")) { const x = expr(); prends(")"); return x; } return o[s[i++]]; };
  const expr = () => { let x = atome(); for (;;) { if (prends("\\cap")) { const y = atome(); x = x && y; } else if (prends("\\cup")) { const y = atome(); x = x || y; } else if (prends("\\setminus")) { const y = atome(); x = x && !y; } else return x; } };
  return expr();
}
const CAS = [0, 1, 2, 3, 4, 5, 6, 7].map(k => ({ A: !!(k & 1), B: !!(k & 2), C: !!(k & 4) })), sansD = x => x.replace(/^\$|\$$/g, "");
// 1.1
chaque("logique", "Toutes les phrases vraies", (t, a) => {
  const A = ens(m(t, /A=\\\{(.*?)\\\}/)[0]), vrai = p => { let x;
    if (/exists y\\in A,\\ \\forall x/.test(p)) return A.some(y => A.every(x => x <= y)); if (/forall x\\in A,\\ \\exists y/.test(p)) return A.every(x => A.some(y => x < y));
    if ((x = p.match(/pair\}\\Rightarrow x\\geqslant(\d+)/))) return A.every(z => z % 2 || z >= +x[1]); if ((x = p.match(/impair et \}x>(\d+)/))) return A.some(z => z % 2 && z > +x[1]);
    if ((x = p.match(/x\+y\\leqslant(\d+)/))) return A.every(z => A.every(y => z + y <= +x[1])); if ((x = p.match(/x>(\d+)/))) return A.every(z => z > +x[1]); throw Error(p); };
  const b = a.choix.map((p, i) => vrai(p) ? i : -1).filter(i => i >= 0).join(";"); return b !== a.valeur && b;
});
chaque("logique", "Choisir $y$ en fonction de $x$", (t, a) => { const [p, q, c] = m(t, /R\},\\ (\d+)x\+(\d+)y=(-?\d+)/).map(Number); return [-3, .5, 4].some(x => !proche(p * x + q * v(a.valeur, "x", x), c)) && "égalité"; });
const premier = n => n > 1 && !suite(2, Math.floor(Math.sqrt(n))).some(d => d > 1 && d < n && n % d === 0), fac = n => n < 2 ? 1 : n * fac(n - 1);
chaque("logique", "Le plus petit contre-exemple", (t, a) => { const x = t.match(/n\^2\+n\+(\d+)/), f = x ? n => premier(n * n + n + +x[1]) : /2\^n\\geqslant\s*n\^2/.test(t) ? n => 2 ** n >= n * n : /n!/.test(t) ? n => fac(n) <= 2 ** n : /3\^n/.test(t) ? n => 3 ** n >= n ** 3 + 1 : null; let n = 0; while (f(n)) n++; return n !== +a.valeur && n; });
// 1.2
chaque("raisonnements", "Équation et synthèse", (t, a) => { const [g, d] = m(t, /l'équation \$(.*)=(.*)\$\.$/), s = []; for (let x = -60; x <= 60; x++) { const y = v(g, "x", x); if (isFinite(y) && proche(y, v(d, "x", x))) s.push(x); } return !eg(s, rep(a)) && s; });
chaque("raisonnements", "Trouver une fonction par analyse", (t, a) => { const [k, d] = m(t, /f\(x\)([+-]\d+)f\(-x\)=(.*?)\$/), f = x => v(a.valeur, "x", x); return [-2, 0, 1.5, 3].some(x => !proche(f(x) + k * f(-x), v(d, "x", x))) && "équation"; });
chaque("raisonnements", "Partie paire, partie impaire", (t, a) => { const [f, l] = m(t, /mapsto(.*?)\$ s'écrit.*Donne \$([gh])\(x\)/), s = l === "g" ? 1 : -1; return [-2, .3, 1.7].some(x => !proche(v(a.valeur, "x", x), (v(f, "x", x) + s * v(f, "x", -x)) / 2)) && "partie"; });
const CONDS = [[/^x>(-?\d+)$/, (x, c) => x > c], [/^x<(-?\d+)$/, (x, c) => x < c], [/^x=(-?\d+)$/, (x, c) => x === c], [/^x\^2=(\d+)$/, (x, c) => x * x === c], [/^x\^2<(\d+)$/, (x, c) => x * x < c], [/^\|x\|\\leqslant(\d+)$/, (x, c) => Math.abs(x) <= c], [/^-(\d+)\\leqslant\s*x\\leqslant\d+$/, (x, c) => -c <= x && x <= c], [/^n\\text\{ est un multiple de \}(\d+)$/, (x, c) => Number.isInteger(x) && x % c === 0], [/^n\^2\\text\{ est pair\}(.*)$/, x => (x * x) % 2 === 0], [/^n\\text\{ est pair\}(.*)$/, x => x % 2 === 0]];
chaque("raisonnements", "Nécessaire ou suffisante", (t, a) => { const [P, Q] = m(t, /« \$(.*?)\$ ».*« \$(.*?)\$ »/).map(p => { const [re, f] = CONDS.find(c => c[0].test(p)), c = +(p.match(re)[1] || 0); return x => f(x, c); }), l = /l'entier/.test(t) ? suite(-40, 40) : suite(-120, 120).map(x => x / 4), suf = l.every(x => !P(x) || Q(x)), nec = l.every(x => !Q(x) || P(x)), r = nec && suf ? 2 : nec ? 0 : suf ? 1 : 3; return r !== a.valeur && r; });
// 1.3
const S = (t, n) => { const [d, h, u] = m(t, /\\sum_\{k=(\d)\}\^\{(2?n)\}(.*?)\$/); let s = 0; for (let k = +d; k <= (h === "2n" ? 2 * n : n); k++) s += v(u.replace(/(?<![a-z\\])k/g, "(k)"), "k", k); return s; };
chaque("recurrences", "Ce qu'on ajoute au rang suivant", (t, a) => [1, 2, 3, 4].some(n => !proche(S(t, n + 1) - S(t, n), v(a.valeur, "n", n))) && "somme");
chaque("recurrences", "Conjecturer une formule", (t, a) => [1, 2, 3, 5].some(n => !proche(S(t, n), v(a.valeur, "n", n))) && "somme");
const paye = (n, a, b) => suite(0, Math.floor(n / b)).some(q => (n - q * b) % a === 0);
chaque("recurrences", "La plus grande somme impossible", (t, a) => { const [p, q] = m(t, /de \$(\d+)\$ et de \$(\d+)\$/).map(Number), n = Math.max(...suite(1, 300).filter(n => !paye(n, p, q))); return n !== +a.valeur && n; });
chaque("recurrences", "Combien de rangs vérifier ?", (t, a) => { const [n0, p, q] = m(t, /geqslant(\d+)\$.*de \$(\d+)\$ et de \$(\d+)\$/).map(Number); return (!suite(n0, 300).every(n => paye(n, p, q)) || paye(n0 - 1, p, q) || +a.valeur !== p) && "pièces"; });
chaque("recurrences", "À partir de quel rang ?", (t, a) => { const [g, d] = m(t, /que \$(.*?)\\geqslant(.*?)\$ pour/), ok = n => v(g, "n", n) >= v(d, "n", n), n0 = 1 + Math.max(0, ...suite(1, 18).filter(n => !ok(n))); return n0 !== +a.valeur && n0; });
chaque("recurrences", "Choisir la bonne majoration", (t, a) => { const [r] = m(t, /q\^2\\geqslant(.*?)\$/), b = a.choix.map((c, i) => { const q = v(c.replace(/^\$q=|\$$/g, "")); return q * q >= v(r, "q", q) - 1e-12 ? i : -1; }).filter(i => i >= 0).join(";"); return b !== a.valeur && b; });
// 1.4
chaque("ensembles", "Opérations sur deux ensembles", (t, a) => { const [n, A, B, op] = m(t, /ldots\\,;\\,(\d+)\\\}\$.*A=\\\{(.*?)\\\}\$ et \$B=\\\{(.*?)\\\}\$.*éléments de \$(.*)\$\./), x = ens(A), y = ens(B), r = suite(1, +n).filter(e => dans(op, { A: x.includes(e), B: y.includes(e) })); return !eg(r, rep(a)) && r; });
chaque("ensembles", "La même zone, autrement", (t, a) => { const q = m(t, /égal à \$(.*)\$ \?/)[0]; return a.choix.some((c, i) => CAS.every(o => dans(q, o) === dans(sansD(c), o)) !== (i === a.valeur)) && "zone"; });
chaque("ensembles", "Avec des fonctions indicatrices", (t, a) => { const q = m(t, /l'indicatrice de \$(.*)\$ \?/)[0], val = (c, o) => v(c.replace(/a/g, `(${+o.A})`).replace(/b/g, `(${+o.B})`).replace(/\)\(/g, ")*(").replace(/(\d)\(/g, "$1*(")); return a.choix.some((c, i) => CAS.every(o => val(sansD(c), o) === +dans(q, o)) !== (i === a.valeur)) && "indicatrice"; });
chaque("ensembles", "Appartient ou est inclus", (t, a) => { const X = ens(m(t, /E=\\\{(.*?)\\\}/)[0]), vrai = p => { const [g, r, d] = m(p, /^\$(.*?)(\\in|\\subset)\s?(.*)\$$/), el = /^\d+$/.test(g), P = /mathcal/.test(d), dbl = /^\\\{\\\{/.test(g); if (r === "\\in") return P ? !el && !dbl && ens(g).every(x => X.includes(x)) : el && X.includes(+g); return !el && (P ? dbl : !dbl && ens(g).every(x => X.includes(x))); }; const b = a.choix.map((p, i) => vrai(p) ? i : -1).filter(i => i >= 0).join(";"); return b !== a.valeur && b; });
chaque("ensembles", "Compter des parties", (t, a) => { const n = +m(t, /a \$(\d+)\$ éléments/)[0], P = suite(0, 2 ** n - 1).map(k => suite(0, n - 1).filter(i => k >> i & 1)), r = /contiennent/.test(t) ? P.filter(x => x.includes(0)).length : /au moins deux/.test(t) ? P.filter(x => x.length >= 2).length : /times/.test(t) ? n * m(t, /en a \$(\d+)\$/)[0] : P.length; return r !== +a.valeur && r; });
const inter = (t, x) => { const [g, a, b, d] = m(t, /([\[\]])(-?\d+)\\,;\\,(-?\d+)([\[\]])/); return (g === "[" ? x >= +a : x > +a) && (d === "]" ? x <= +b : x < +b); }, dansI = (I, x) => (I.ao ? x > I.a.n / I.a.d : x >= I.a.n / I.a.d) && (I.bo ? x < I.b.n / I.b.d : x <= I.b.n / I.b.d);
chaque("ensembles", "Avec des intervalles", (t, a) => { const [A, B, op] = m(t, /A=(.*?)\$ et \$B=(.*?)\$\. Détermine \$(.*)\$/); return suite(-60, 80).map(x => x / 4).some(x => dans(op, { A: inter(A, x), B: inter(B, x) }) !== dansI(a.valeur, x)) && "intervalle"; });
chaque("ensembles", "Compter une intersection", (t, a) => { const [n, p, q, z] = m(t, /de \$(\d+)\$ étudiants, \$(\d+)\$.*?\$(\d+)\$.*?\$(\d+)\$/).map(Number); return p + q - (+a.valeur) + z !== n && "effectif"; });
// 1.5
chaque("applications", "Composer dans le bon ordre", (t, a) => { const [f, g, o] = m(t, /mapsto(.*?)\$ et \$g.*?mapsto\s*(.*?)\$\. Calcule \$\((.)/), F = x => v(f, "x", x), G = x => v(g, "x", x); return [-2, .5, 3].some(x => !proche(v(a.valeur, "x", x), o === "g" ? G(F(x)) : F(G(x)))) && "composée"; });
chaque("applications", "Une application donnée par un tableau", (t, a) => { const f = [...t.matchAll(/f\((\d)\)=(\d)/g)].map(x => +x[2]), [r, A] = m(t, /Détermine \$f(\^\{-1\})?\(\\\{(.*?)\\\}\)/), X = ens(A), s = r ? suite(1, 6).filter(x => X.includes(f[x - 1])) : [...new Set(X.map(x => f[x - 1]))]; return !eg(s, rep(a)) && s; });
chaque("applications", "Image directe d'un intervalle", (t, a) => { const [f, p, q] = m(t, /mapsto(.*?)\$\. Détermine \$f\(\[(-?\d+)\\,;\\,(-?\d+)\]/), l = suite(0, 4000).map(i => v(f, "x", +p + (q - p) * i / 4000)); return !(proche(Math.min(...l), a.valeur.a.n, 1e-4) && proche(Math.max(...l), a.valeur.b.n, 1e-4)) && [Math.min(...l), Math.max(...l)]; });
chaque("applications", "Image réciproque", (t, a) => { const [f, B] = m(t, /mapsto(.*?)\$\. Détermine \$f\^\{-1\}\((.*)\)\$/), X = suite(-80, 80).map(x => x / 4), F = x => v(f, "x", x); if (/\\\{/.test(B)) { const y = +m(B, /(-?\d+)/)[0], s = X.filter(x => F(x) === y); return !eg(s, rep(a)) && s; } return X.some(x => inter(B, F(x)) !== dansI(a.valeur, x)) && "image réciproque"; });
chaque("applications", "Retrouver une fonction composée", (t, a) => { const [f, h] = m(t, /f:x\\mapsto(.*?)\$ et \$h:x\\mapsto(.*?)\$/); return [-2, .5, 3].some(x => !proche(v(a.valeur, "x", v(f, "x", x)), v(h, "x", x))) && "g(f(x))"; });
chaque("applications", "Composer plusieurs fois", (t, a) => { const [f, c] = m(t, /mapsto\s*(.*?)\$\. Calcule \$(.*?)\(x\)/), n = (c.match(/f/g) || []).length; return [.5, 1, 3].some(x => { let y = x; for (let i = 0; i < n; i++) y = v(f, "x", y); return !proche(y, v(a.valeur, "x", x)); }) && "itérée"; });
// 1.6
chaque("bijections", "Compter les antécédents", (t, a) => { const [c, y] = m(t, /x\^2-(\d+)\\right\|\$\. Combien le réel \$(-?\d+)\$/).map(Number), s = new Set(); if (y >= 0) [c + y, c - y].forEach(k => { if (k >= 0) { s.add(Math.sqrt(k)); s.add(-Math.sqrt(k) || 0); } }); return s.size !== +a.valeur && s.size; });
chaque("bijections", "Réciproque d'une homographie", (t, a) => { const f = m(t, /mapsto(.*?)\$ est bijective/)[0]; return [-7.3, 6.7, 9.4].some(y => !proche(v(f, "x", v(a.valeur, "y", y)), y)) && "f(f⁻¹(y))"; });
chaque("bijections", "Réciproque d'un trinôme", (t, a) => { const [d, p, f] = m(t, /R?f:(.*?)\\to\[(-?\d+).*?mapsto(.*?)\$ est bijective/), s = +d.match(/-?\d+/g)[0], g = /-\\infty/.test(d), bord = g ? +d.match(/,(-?\d+)\]/)[1] : s; return [.4, 2, 6].some(h => { const x = v(a.valeur, "y", +p + h); return !proche(v(f, "x", x), +p + h) || (g ? x > bord : x < bord); }) && "réciproque"; });
chaque("bijections", "Choisir les bons ensembles", (t, a) => { const f = m(t, /f\(x\)=(.*?)\$/)[0], [p, q] = rep(a); return (!proche(v(f, "x", p), q) || !proche(v(f, "x", p - 1), v(f, "x", p + 1)) || v(f, "x", p + 1) <= q) && "sommet"; });
chaque("bijections", "Résoudre un système pour prouver une bijection", (t, a) => { const [f1, f2, u, w] = m(t, /mapsto\((.*?)\\,;\\,(.*?)\)\$ est bijective.*\((-?\d+)\\,;\\,(-?\d+)\)\$/), [x, y] = rep(a), c = e => v(e.replace(/x/g, `*(${x})`).replace(/y/g, `*(${y})`).replace(/(^|[+-])\*/g, "$1"), null); return (!proche(c(f1), +u) || !proche(c(f2), +w)) && "système"; });
// 1.7 : propriétés vérifiées par énumération sur un morceau fini de l'ensemble
chaque("relations", "Quelles propriétés ?", (t, a) => {
  const X = /N\}\^\*/.test(t) ? suite(1, 14) : /Z\}\^\*/.test(t) ? suite(-9, 9).filter(x => x) : /N\}/.test(t) ? suite(0, 14) : suite(-9, 9); let k;
  const R = (k = t.match(/multiple de \$(\d+)/)) ? (x, y) => (y - x) % k[1] === 0 : /x\\leqslant\s*y/.test(t) ? (x, y) => x <= y : (k = t.match(/\|x-y\|\\leqslant(\d)/)) ? (x, y) => Math.abs(x - y) <= k[1] : /divise/.test(t) ? (x, y) => y % x === 0 : /xy>0/.test(t) ? (x, y) => x * y > 0 : /x\+y\$ est pair/.test(t) ? (x, y) => (x + y) % 2 === 0 : /xy=0/.test(t) ? (x, y) => x * y === 0 : /naturel pair/.test(t) ? (x, y) => y >= x && (y - x) % 2 === 0 : null;
  const p = { "Réflexive": X.every(x => R(x, x)), "Symétrique": X.every(x => X.every(y => !R(x, y) || R(y, x))), "Antisymétrique": X.every(x => X.every(y => x === y || !(R(x, y) && R(y, x)))), "Transitive": X.every(x => X.every(y => !R(x, y) || X.every(z => !R(y, z) || R(x, z)))) };
  const b = a.choix.map((c, i) => p[c] ? i : -1).filter(i => i >= 0).join(";"); return b !== a.valeur && JSON.stringify(p);
});
chaque("relations", "Représentant d'une classe", (t, a) => { const [x, n] = m(t, /congru à \$(-?\d+)\$ modulo \$(\d+)/).map(Number), r = +a.valeur; return (r < 0 || r >= n || (x - r) % n !== 0) && "reste"; });
chaque("relations", "Combien de classes ?", (t, a) => { let k, c; const nb = l => new Set(l).size; if ((k = t.match(/modulo \$(\d+)/))) c = +k[1]; else if ((k = t.match(/\{-(\d+)\\,;\\,\\ldots\\,;\\,(\d+)/))) c = nb(suite(-k[1], +k[2]).map(x => x * x)); else if ((k = t.match(/dizaines/))) c = nb(suite(0, +m(t, /ldots\\,;\\,(\d+)/)[0]).map(x => Math.floor(x / 10) % 10)); else if (/xy>0/.test(t)) c = 2; else c = 1 + +m(t, /ldots\\,;\\,(\d+)/)[0]; return c !== +a.valeur && c; });
chaque("relations", "Classe d'un réel", (t, a) => { const [c, k] = m(t, /y\^2=(-?\d*)\(x-y\)\$\. Donne la classe de \$(-?\d+)/), C = c === "" ? 1 : c === "-" ? -1 : +c, s = suite(-40, 40).filter(y => k * k - y * y === C * (k - y)); return !eg(s, rep(a)) && s; });
chaque("relations", "Majorant commun pour la divisibilité", (t, a) => { const [p, q] = m(t, /\\\{(\d+)\\,;\\,(\d+)\\\}/).map(Number), r = /majorants/.test(t) ? suite(1, p * q).find(x => x % p === 0 && x % q === 0) : Math.max(...suite(1, p).filter(x => p % x === 0 && q % x === 0)); return r !== +a.valeur && r; });
chaque("relations", "Reste d'une puissance", (t, a) => { const [x, k, n] = m(t, /\$(\d+)\^\{(\d+)\}\$ par \$(\d+)/); return String(BigInt(x) ** BigInt(k) % BigInt(n)) !== a.valeur && "reste"; });
// Problème
const q = PB[0].parties.flatMap(p => p.questions).filter(x => x.attendu); const f = n => n % 2 ? -(n + 1) / 2 : n / 2; if (f(39) !== -20 || q[0].attendu.valeur !== "39" || 2 ** 4 * 3 !== 48) { ko++; console.log("problème"); }
const total = Object.entries(E).flatMap(([id, e]) => e.exos.map(x => id + x.nom)), restent = total.filter(x => !faitsNoms.has(x)).length;
console.log(ko ? `\n${ko} écart(s) sur ${faits}.` : `Chapitre 1 : ${faits} exercices recalculés, aucun écart. ${restent} exercices de lecture ou de démonstration ne se recalculent pas.`);
process.exitCode = ko ? 1 : 0;
/* « Qui dépend de qui ? » : une seule proposition doit convenir. On teste chaque choix avec de grandes et de petites valeurs. */
{ let faux = 0; const e = E.logique.exos.find(x => x.nom === "Qui dépend de qui ?");
  for (let k = 0; k < K; k++) { const q = e.gen(Alea(k * 31 + 5)), al = /alpha/.test(q.enonce), c = q.attendu.choix, num = s => s.replace(/\$/g, "").replace(/^.*?(=|\\geqslant)\s*/, "");
    const marche = t => { if (/\|x\||\{n-/.test(t)) return false; const ex = num(t);
      if (al) { const a = +q.enonce.match(/\|(\d)x\|/)[1]; return [1e-3, .4, 5].every(eps => a * v(ex.replace(/\\varepsilon/g, "z"), "z", eps) <= eps + 1e-12); }
      const [a, b] = m(q.enonce, /Rightarrow\s*(\d)n\+(\d)\\geqslant A/).map(Number); return [-50, 0, 7, 1000].every(A => { const N = Math.max(0, Math.ceil(v(ex.replace(/A/g, "z"), "z", A) - 1e-9)); return a * N + b >= A; }); };
    if (c.some((t, i) => marche(t) !== (i === q.attendu.valeur))) { faux++; if (faux < 3) console.log("Qui dépend de qui :", q.enonce, c.map(marche)); } }
  console.log(faux ? `${faux} écart(s) sur « Qui dépend de qui ? »` : "« Qui dépend de qui ? » : une seule proposition convient à chaque fois."); if (faux) process.exitCode = 1; }
