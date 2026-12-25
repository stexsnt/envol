/* Contrôle indépendant du chapitre 2 : on relit l'énoncé, on calcule la réponse par énumération ou numériquement,
   sans utiliser le code qui l'a fabriquée. Usage : node tests/numerique-calcul.js 200 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB, evalNum, lire, verifier } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "problemes-calcul.js"].map(src).join("\n") + "\nreturn { Alea, E: EXOS_CALCUL, PB: PROBLEMES_CALCUL, evalNum, lire, verifier };")();
const K = +process.argv[2] || 200; let ko = 0, faits = 0; const faitsNoms = new Set();
const fac = n => n < 2 ? 1 : n * fac(n - 1), C = (n, k) => k < 0 || k > n ? 0 : Math.round(fac(n) / fac(k) / fac(n - k)), proche = (a, b, e = 1e-8) => Math.abs(a - b) <= e * (1 + Math.abs(b));
const suite = (a, b) => { const l = []; for (let i = a; i <= b; i++) l.push(i); return l; };
/* Évaluateur LaTeX propre au test : traduit en JavaScript, sans passer par le lecteur du site. */
function js(t) {
  t = t.replace(/\\left|\\right|\\,|\\!/g, "").replace(/\\(leqslant|geqslant) /g, "\\$1").replace(/\\frac(\d)(\d|[a-z])/g, "\\frac{$1}{$2}").replace(/\\binom nk/g, "C(n,k)").replace(/\\big[lr]?/g, "");
  let i = 0; const g = () => { while (t[i] === " ") i++; if (t[i] !== "{") { if (t[i] === "\\") { const m = t.slice(i).match(/^\\[a-z]+/)[0]; i += m.length; return js(m); } return t[i++]; } let p = 1, j = ++i; while (p) { if (t[i] === "{") p++; if (t[i] === "}") p--; i++; } return js(t.slice(j, i - 1)); };
  let o = ""; const point = () => { if (/[\w)\]!]$/.test(o)) o += "*"; };
  while (i < t.length) {
    const r = t.slice(i); let m;
    if ((m = r.match(/^\\(frac|binom)/))) { i += m[0].length; const a = g(), b = g(); point(); o += m[1] === "frac" ? `((${a})/(${b}))` : `C(${a},${b})`; }
    else if (r.startsWith("\\sqrt")) { i += 5; const a = g(); point(); o += `Math.sqrt(${a})`; }
    else if ((m = r.match(/^\\(cos|sin|tan|ln)/))) {
      i += m[0].length; let e = ""; if (t[i] === "^") { i++; e = g(); } point(); const f = m[1] === "ln" ? "Math.log" : "Math." + m[1];
      let a; while (t[i] === " ") i++; if (t[i] === "(") { let p = 1, j = ++i; while (p) { if (t[i] === "(") p++; if (t[i] === ")") p--; i++; } a = js(t.slice(j, i - 1)); } else { a = ""; const q = t.slice(i).match(/^(\\frac\{.*?\}\{.*?\}|\d*(?:\\pi|[a-z]))/)[0]; i += q.length; a = js(q); }
      o += e ? `Math.pow(${f}(${a}),${e})` : `${f}(${a})`;
    }
    else if (r.startsWith("\\pi")) { i += 3; point(); o += "Math.PI"; }
    else if (r.startsWith("\\times")) { i += 6; o += "*"; }
    else if (r[0] === "^") { i++; const a = g(); o = puissance(o, a); }
    else if (r[0] === "!") { i++; const [d, b] = coupe(o); o = d + `fac(${b})`; }
    else if (r[0] === "(") { let p = 1, j = ++i; while (p) { if (t[i] === "(") p++; if (t[i] === ")") p--; i++; } const a = js(t.slice(j, i - 1)); point(); o += `(${a})`; }
    else if ((m = r.match(/^\d+/))) { i += m[0].length; point(); o += m[0]; }
    else if (/[a-z]/.test(r[0])) { i++; point(); o += r[0]; }
    else if ("+-*".includes(r[0])) { i++; o += r[0]; }
    else if (r[0] === " ") i++;
    else if (r.startsWith("C(n,k)")) i += 6;
    else throw Error("test : lecture de « " + r + " » dans « " + t + " »");
  }
  return o;
}
function coupe(o) { if (o.endsWith(")")) { let p = 0, j = o.length - 1; for (; j >= 0; j--) { if (o[j] === ")") p++; if (o[j] === "(" && --p === 0) break; } while (j > 0 && /[\w.]/.test(o[j - 1])) j--; return [o.slice(0, j), o.slice(j)]; } const m = o.match(/(?:Math\.PI|\d+|[a-z])$/)[0]; return [o.slice(0, -m.length), m]; }
function puissance(o, a) { const [d, b] = coupe(o); return d + `Math.pow(${b},${a})`; }
const calc = (t, v = {}) => { const e = js(t.replace(/C\(n,k\)/g, "\\binom{n}{k}").replace(/\\binom nk/g, "\\binom{n}{k}")); return new Function("C", "fac", ...Object.keys(v), "return " + e)(C, fac, ...Object.values(v)); };
/* Réponse : un texte LaTeX, évalué par le même évaluateur propre au test. */
const val = (a, v) => calc(String(a.valeur), v), rep = a => String(a.valeur).split(";").map(x => calc(x));
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re + " : " + t); return x.slice(1); };
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error(nom); faitsNoms.add(id + nom); for (let k = 0; k < K; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; try { r = f(q.enonce, q.attendu); } catch (x) { r = x.message; } if (r) { ko++; console.log("ÉCART", id, nom, k, "|", r, "|", q.enonce.slice(0, 260), JSON.stringify(q.attendu.valeur)); break; } } };
const NS = [1, 2, 3, 4, 5, 6];
/* Somme ou produit simple « \sum_{k=a}^{b}terme ». */
const grand = (t, n) => { const [op, x, a, b, u] = m(t, /\\(sum|prod)_\{([kj])=([^}]*)\}\^\{([^}]*)\}(.*)$/), d = calc(a, { n }), f = calc(b, { n }); let s = op === "sum" ? 0 : 1; for (let k = d; k <= f; k++) { const z = calc(u, { n, [x]: k }); s = op === "sum" ? s + z : s * z; } return s; };
const simple = (id, nom, re, N = NS) => chaque(id, nom, (t, a) => { const [S] = m(t, re), n = N.find(n => !proche(grand(S, n), val(a, { n }))); return n !== undefined && `n=${n} : ${grand(S, n)} contre ${val(a, { n })}`; });
const CALC = /[Cc]alcule \$(.*?)\$ (?:en fonction|pour)/;
simple("sommes", "Compter les termes", CALC, [4, 5, 6]);
["Avec les sommes connues", "Somme télescopique", "Télescopage à deux ou trois rangs", "Des bornes qui dépendent de $n$"].forEach(x => simple("sommes", x, CALC));
simple("sommes", "Produit télescopique", CALC, [2, 3, 4, 7]);
chaque("sommes", "Changer d'indice", (t, a) => { const [S] = m(t, /dans \$(.*?)\$/), l = a.choix.map(c => [4, 6, 7].every(n => proche(grand(c.slice(1, -1), n), grand(S, n)))); return l.filter(Boolean).length !== 1 || !l[a.valeur]; });
// 2.2
const double = (t, n) => { const [x, a, b, y, c, d, u] = m(t, /\\sum_\{([ij])=([^}]*)\}\^\{([^}]*)\}\\sum_\{([ij])=([^}]*)\}\^\{([^}]*)\}(.*)$/); let s = 0; for (let p = calc(a, { n }); p <= calc(b, { n }); p++) for (let q = calc(c, { n, [x]: p }); q <= calc(d, { n, [x]: p }); q++) s += u.startsWith("a_") ? Math.sin(({ [x]: p, [y]: q }).i * 7.3 + ({ [x]: p, [y]: q }).j * 2.1) : calc(u, { n, [x]: p, [y]: q }); return s; };
chaque("sommes-doubles", "Additionner un tableau", (t, a) => { const [S] = m(t, CALC); return NS.some(n => !proche(double(S, n), val(a, { n }))); });
const cond = t => (i, j, n) => { const u = t.replace(/\\leqslant ?/g, "<=").replace(/\\neq ?/g, "!=").split(/\\text\{ et \}/); return u.every(c => { const p = c.split(/(<=|!=|<)/); for (let k = 0; k + 2 < p.length + 0; k += 2) { const x = calc(p[k], { i, j, n }), y = calc(p[k + 2], { i, j, n }); if (!(p[k + 1] === "<=" ? x <= y : p[k + 1] === "<" ? x < y : x !== y)) return false; } return true; }); };
chaque("sommes-doubles", "Compter les couples", (t, a) => { const [c] = m(t, /tels que \$(.*?)\$/), f = cond(c); return [2, 3, 4, 5].some(n => { let k = 0; for (const i of suite(-1, n + 1)) for (const j of suite(-1, n + 1)) if (f(i, j, n)) k++; return k !== val(a, { n }); }); });
chaque("sommes-doubles", "Factoriser $x^n-a^n$", (t, a) => { const [g, d] = m(t, /que \$(.*?)=\((.*?)\)Q/); return [-3, .5, 2.2].some(x => !proche(calc(g, { x }), calc(d, { x }) * val(a, { x }))); });
simple("sommes-doubles", "Somme géométrique", CALC, [3, 4, 5]);
chaque("sommes-doubles", "Échanger les deux sommes", (t, a) => { const [S] = m(t, /égale à \$(.*?)\$/), f = s => { try { return [3, 5].map(n => double(s, n)); } catch { return [NaN, NaN]; } }, o = f(S), l = a.choix.map(c => f(c.slice(1, -1)).every((v, i) => proche(v, o[i]))); return l.filter(Boolean).length !== 1 || !l[a.valeur]; });
chaque("sommes-doubles", "Somme triangulaire", (t, a) => { const [u] = m(t, /j\\leqslant n\}(.*?)\$ en/); return NS.some(n => { let s = 0; for (const j of suite(1, n)) for (const i of suite(1, j)) s += calc(u, { i, j }); return !proche(s, val(a, { n })); }); });
chaque("sommes-doubles", "Carré d'une somme", (t, a) => { const [s, c] = m(t, /a_i=(-?\d+)\$.*a_i\^2=(\d+)\$/).map(Number); /* deux réels au moins : somme s, carrés c, donc produit (s²−c)/2 */ const D = 2 * c - s * s; if (D < 0) return s * s - c !== 2 * val(a); const x = (s + Math.sqrt(D)) / 2; return !proche(x * (s - x), val(a)); });
const pg = (a, b) => b ? pg(b, a % b) : a;
chaque("sommes-doubles", "Un diviseur commun à toute une famille", (t, a) => { const [e] = m(t, /divise \$(.*?)\$/); return suite(1, 6).map(n => calc(e, { n })).reduce(pg) !== val(a); });
// 2.3
chaque("binome", "Simplifier des factorielles", (t, a) => { const [e] = m(t, /Simplifie \$(.*?)\$ pour/); return [2, 3, 4, 5].some(n => !proche(calc(e, { n }), val(a, { n }))); });
chaque("binome", "Calculer un coefficient binomial", (t, a) => { const [e] = m(t, /Calcule \$(.*?)\$/); return calc(e) !== val(a); });
chaque("binome", "Développer", (t, a) => { const [e] = m(t, /Développe \$(.*?)\$/); return [-2, .3, 1.7].some(x => !proche(calc(e, { x }), val(a, { x }))); });
const pmul = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((x, i) => q.forEach((y, j) => { r[i + j] += x * y; })); return r; };
chaque("binome", "Un seul coefficient", (t, a) => { const [k, l, n] = m(t, /de \$x\^(\d+)\$.*de \$\((.*?)\)\^(\d+)\$/), b = calc(l, { x: 0 }), c = calc(l, { x: 1 }) - b; let p = [1]; for (let i = 0; i < +n; i++) p = pmul(p, [b, c]); return p[+k] !== val(a); });
simple("binome", "Reconnaître la formule du binôme", CALC); simple("binome", "Avec la formule du chef", CALC);
chaque("binome", "Terme constant", (t, a) => { const [s, c, d, n] = m(t, /x([+-])\\frac\{(\d+)\}\{x(\^2)?\}\\right\)\^(\d+)/), e = d ? 3 : 2, A = (s === "-" ? -1 : 1) * c; /* (x+A/x^{e-1})^n = x^{-(e-1)n}(x^e+A)^n */ let p = [1]; for (let i = 0; i < +n; i++) p = pmul(p, e === 3 ? [A, 0, 0, 1] : [A, 0, 1]); return p[(e - 1) * n] !== val(a); });
// 2.4 : la réponse est un intervalle, on compare à la condition sur une grille fine.
const q = x => x === Infinity || x === -Infinity ? x : x.n / x.d, dansI = (I, x) => (I.ao ? x > q(I.a) + 1e-9 : x >= q(I.a) - 1e-9) && (I.bo ? x < q(I.b) - 1e-9 : x <= q(I.b) + 1e-9);
const JSA = (t, x) => new Function("x", "return " + t.replace(/\\left|\\right|\\!/g, "").replace(/\\leqslant ?/g, "<=").replace(/\\lfloor(.*?)\\rfloor/g, "Math.floor(($1)+1e-10)").replace(/\|(.*?)\|/g, "Math.abs($1)").replace(/\\frac\{(.*?)\}\{(.*?)\}/g, "(($1)/($2))").replace(/(\d)x/g, "$1*x").replace(/([^<>])=([^=])/g, "$1==$2"))(x);
const ineq = (nom, f = (t, x) => { const [g, op, d] = t.replace(/\\leqslant ?/g, "≤").split(/(≤|<|=)/), G = JSA(g, x), D = JSA(d, x); return isFinite(G) && (op === "≤" ? G <= D + 1e-9 : op === "<" ? G < D - 1e-9 : Math.abs(G - D) < 1e-9); }) => chaque("inegalites", nom, (t, a) => { const [e] = m(t, /Résous \$(.*?)\$\.$/); for (let k = -1200; k <= 1200; k++) { const x = k / 60; if (f(e, x) !== dansI(a.valeur, x)) return "en x=" + x; } });
["Valeur absolue et intervalle", "Inéquation avec un quotient", "Équation avec une partie entière", "Comparer deux distances"].forEach(x => ineq(x));
chaque("inegalites", "Partie entière", (t, a) => { const [e] = m(t, /lfloor(.*?)\\right/); return Math.floor(calc(e)) !== val(a); });
chaque("inegalites", "Encadrer une expression", (t, a) => { const [p, r, u, v, k] = m(t, /\$(-?\d+)\\leqslant x\\leqslant(-?\d+)\$ et \$(-?\d+)\\leqslant y\\leqslant(-?\d+)\$.*x-(\d*)y/), l = []; for (const x of [+p, +r]) for (const y of [+u, +v]) l.push(x - (+k || 1) * y); return Math.min(...l) !== q(a.valeur.a) || Math.max(...l) !== q(a.valeur.b) || a.valeur.ao || a.valeur.bo; });
chaque("inegalites", "Majorer un quotient", (t, a) => { const [M, b, c, d] = m(t, /\[0\\,;\\,(\d+)\].*x\^2-(\d*)x\+(\d+)\}\{x\+(\d+)\}/), B = +b || 1, v = val(a); if (!proche(v, (M * M + B * M + +c) / d)) return "valeur"; for (let k = 0; k <= 300; k++) { const x = M * k / 300; if (Math.abs((x * x - B * x + +c) / (x + +d)) > v + 1e-9) return "ce n'est pas un majorant"; } });
const G = suite(-9, 9).map(k => k / 2), G3 = suite(-40, 40).map(k => k / 8), tous2 = f => G.every(x => G.every(y => f(x, y))), F = Math.floor, A = Math.abs, VF1 = [[/x-y\|\\leqslant\|x\|\+/, () => tous2((x, y) => A(x - y) <= A(x) + A(y))], [/x-y\|\\leqslant\|x\|-/, () => tous2((x, y) => A(x - y) <= A(x) - A(y))], [/^Si \$a\\leqslant b\$, alors \$a\^2/, () => tous2((x, y) => !(x <= y) || x * x <= y * y)], [/^Si \$\|a\|/, () => tous2((x, y) => !(A(x) <= A(y)) || x * x <= y * y)], [/ab\\neq0/, () => tous2((x, y) => !(x < y && x * y) || 1 / x > 1 / y)], [/lfloor2x/, () => G3.every(x => F(2 * x) === 2 * F(x))], [/x\+1\\rfloor/, () => G3.every(x => F(x + 1) === F(x) + 1)], [/lfloor-x/, () => G3.every(x => F(-x) === 0 - F(x))], [/^Si \$x\\leqslant y/, () => tous2((x, y) => !(x <= y) || F(x) <= F(y))], [/a-c\\leqslant b-d/, () => { const P = [0, 1, 2]; return P.every(a => P.every(b => P.every(c => P.every(d => !(a <= b && c <= d) || a - c <= b - d)))); }]];
const vf = (id, L) => chaque(id, "Vrai ou faux ?", (t, a) => { const [p] = m(t, /« (.*) »/), c = L.filter(l => l[0].test(p)); if (c.length !== 1) return c.length + " cas reconnus"; return (c[0][1]() ? 0 : 1) !== a.valeur; });
vf("inegalites", VF1);
// 2.5
const eqs = (t, V) => m(t, /\\begin\{cases\}(.*?)\\end\{cases\}/)[0].split("\\\\ ").map(l => { const [g, d] = l.split("="), z = Object.fromEntries(V.map(v => [v, 0])); return { c: V.map(v => calc(g, { ...z, m: 0, [v]: 1 })), g, d }; });
chaque("systemes", "Deux équations, deux inconnues", (t, a) => { const r = rep(a), l = eqs(t, ["x", "y"]); return l.some(e => e.c[0] * r[0] + e.c[1] * r[1] !== +e.d) || l[0].c[0] * l[1].c[1] === l[0].c[1] * l[1].c[0]; });
const det3 = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
chaque("systemes", "Trois équations, trois inconnues", (t, a) => { const r = rep(a), l = eqs(t, ["x", "y", "z"]); return l.some(e => e.c.reduce((s, c, i) => s + c * r[i], 0) !== +e.d) || det3(l.map(e => e.c)) === 0; });
chaque("systemes", "Choisir l'opération", (t, a) => { const l = eqs(t, ["x", "y", "z"]); return l[1].c[0] + val(a) * l[0].c[0] !== 0; });
chaque("systemes", "Combien de solutions ?", (t, a) => { const [p, r] = eqs(t, ["x", "y"]), D = p.c[0] * r.c[1] - p.c[1] * r.c[0], D1 = p.d * r.c[1] - p.c[1] * r.d; return (D ? 0 : D1 ? 1 : 2) !== a.valeur; });
chaque("systemes", "Valeurs critiques d'un paramètre", (t, a) => { const l = m(t, /\\begin\{cases\}(.*?)\\end/)[0].split("\\\\ ").map(x => x.split("=")[0]), D = m => { const c = l.map(g => [calc(g, { x: 1, y: 0, m }), calc(g, { x: 0, y: 1, m })]); return c[0][0] * c[1][1] - c[0][1] * c[1][0]; }; return suite(-30, 30).filter(m => D(m) === 0).join(";") !== a.valeur; });
chaque("systemes", "Une droite de solutions", (t, a) => { const l = eqs(t, ["x", "y", "z"]); return [-2, 0, 3].some(z => { const [[a1, b1, c1], [a2, b2, c2]] = l.map(e => e.c), e = l[0].d - c1 * z, f = l[1].d - c2 * z, D = a1 * b2 - a2 * b1; return !D || !proche((e * b2 - f * b1) / D, val(a, { z })); }); });
chaque("systemes", "Rendre un système compatible", (t, a) => { const l = eqs(t, ["x", "y", "z"]), M = l.map(e => e.c); if (det3(M)) return "déterminant non nul"; const w = val(a), r = [[0, 1], [0, 2], [1, 2]].some(([i, j]) => { const d = M[0][i] * M[1][j] - M[0][j] * M[1][i]; if (!d) return false; const x = (l[0].d * M[1][j] - M[0][j] * l[1].d) / d, y = (M[0][i] * l[1].d - l[0].d * M[1][i]) / d; return proche(M[2][i] * x + M[2][j] * y, w); }); return !r; });
chaque("systemes", "Une parabole par trois points", (t, a) => { const r = rep(a); return [...t.matchAll(/\((-?\d+)\\,;\\,(-?\d+)\)/g)].some(([, x, y]) => r[0] * x * x + r[1] * x + r[2] !== +y); });
// 2.6
const TAU = 2 * Math.PI, eg = (l, r) => l.length === r.length && l.every((x, i) => Math.abs(x - r[i]) < 1e-6);
/* Zéros de f sur [0 ; 2π[, contacts tangents compris : grille fine, puis raffinage du minimum de |f|. */
const zeros = f => { const N = 5040, z = [], g = k => Math.abs(f(k * TAU / N)); for (let k = 0; k < N; k++) if (g(k) <= g(k - 1) && g(k) <= g(k + 1) && g(k) < .02) { let a = (k - 1) * TAU / N, b = (k + 1) * TAU / N; for (let i = 0; i < 90; i++) { const u = a + (b - a) / 3, v = b - (b - a) / 3; if (Math.abs(f(u)) < Math.abs(f(v))) b = v; else a = u; } if (Math.abs(f((a + b) / 2)) < 1e-9) { const x = ((a + b) / 2 + 1e-7) % TAU - 1e-7; if (!z.some(y => Math.abs(x - y) < 1e-5)) z.push(Math.abs(x) < 1e-6 ? 0 : x); } } return z.sort((a, b) => a - b); };
chaque("cercle", "Valeur exacte après des tours", (t, a) => { const [e] = m(t, /exacte de \$(.*?)\$/); return !proche(calc(e), val(a)); });
chaque("cercle", "Simplifier avec les angles associés", (t, a) => { const [e] = m(t, /Simplifie \$(.*?)\$\.$/); return [-2, .4, 1.9].some(x => !proche(calc(e, { x }), val(a, { x }))); });
chaque("cercle", "Mesure principale", (t, a) => { const [e] = m(t, /congru à \$(.*?)\$/), v = val(a), k = (calc(e) - v) / TAU; return !(v > -Math.PI && v <= Math.PI + 1e-9 && proche(k, Math.round(k))); });
chaque("cercle", "Trouver le cosinus à partir du sinus", (t, a) => { const [s, u, w] = m(t, /=(.*?)\$ et \$t\\in\\left\[(.*?)\\,;\\,(.*?)\\right\]/).map(x => calc(x)); let ok; for (let k = 0; k <= 40000; k++) { const x = u + (w - u) * k / 40000; if (Math.abs(Math.sin(x) - s) < 5e-5) ok = Math.cos(x); } return !(Math.abs(ok - val(a)) < 1e-3); });
const eqn = (id, nom) => chaque(id, nom, (t, a) => { const [g, d] = m(t, /l'équation \$(.*?)=(.*?)\$\.$/), z = zeros(x => { const v = calc(g, { x }) - calc(d, { x }); return v; }), r = rep(a).sort((x, y) => x - y); return !eg(z, r) && z.map(x => x.toFixed(3)).join(" "); });
{ const K0 = K; eqn("cercle", "Équation sur un tour"); eqn("formules-trigo", "Équation à factoriser"); eqn("tangente", "Équation avec une tangente"); }
chaque("cercle", "Compter les solutions", (t, a) => { const [g, d] = m(t, /l'équation \$(.*?)=(.*?)\$/); return zeros(x => calc(g, { x }) - calc(d)).length !== val(a); });
chaque("cercle", "Inéquation sur un tour", (t, a) => { const [g, op, d] = m(t, /de \$(.*?)\\(leqslant|geqslant) (.*?)\$/), D = calc(d), I = c => c.slice(1, -1).split("\\cup").map(p => { const [x, y, z] = m(p, /\\left\[(.*?)\\,;\\,(.*?)\\right([\[\]])/); return [calc(x), calc(y), z]; }), l = a.choix.map(c => { const J = I(c); for (let k = 0; k < 2000; k++) { const x = k * TAU / 2000 + 1e-4, v = calc(g, { x }); if ((op === "leqslant" ? v <= D : v >= D) !== J.some(([p, r]) => x >= p && x <= r)) return false; } return true; }); return l.filter(Boolean).length !== 1 || !l[a.valeur]; });
const X = suite(-24, 24).map(k => k * Math.PI / 12), mod = (x, p = TAU) => Math.abs(x / p - Math.round(x / p)) < 1e-9, imp = (h, c) => X.every(a => X.every(b => !h(a, b) || c(a, b))), pr = (a, b) => Math.abs(a - b) < 1e-9;
vf("cercle", [[/^Si \$\\cos a=\\cos b\$, alors/, () => imp((a, b) => pr(Math.cos(a), Math.cos(b)), (a, b) => mod(a - b))], [/\\cos b\$ et \$\\sin a/, () => imp((a, b) => pr(Math.cos(a), Math.cos(b)) && pr(Math.sin(a), Math.sin(b)), (a, b) => mod(a - b))], [/^Si \$2a/, () => imp((a, b) => mod(2 * a - 2 * b), (a, b) => mod(a - b))], [/3a\\equiv/, () => imp((a, b) => mod(a - b), (a, b) => mod(3 * a - 3 * b))], [/leqslant\|\\sin/, () => X.every(x => Math.sin(x) <= Math.abs(Math.sin(x)) && Math.abs(Math.cos(x)) <= 1)], [/infinité/, () => suite(1, 4000).some(k => Math.abs(Math.sin(k / 100) - k / 100) < 1e-9)], [/x\+\\frac\{\\pi\}\{2\}/, () => X.every(x => pr(Math.cos(x + Math.PI / 2), Math.sin(x)))], [/^Si \$\\sin\(a\)=-/, () => imp((a, b) => pr(Math.sin(a), -Math.sin(b)), (a, b) => mod(a + b) || mod(a - Math.PI - b))]]);
// 2.7
["Valeur exacte par addition", "Moitié d'un angle"].forEach(x => chaque("formules-trigo", x, (t, a) => { const [e] = m(t, /exacte de \$(.*?)\$\.$/); return !proche(calc(e), val(a)); }));
chaque("formules-trigo", "Doubler un angle", (t, a) => { const [f, v] = m(t, /\\(cos|sin)\(a\)=(.*?)\$/), x = f === "cos" ? Math.acos(calc(v)) : Math.asin(calc(v)); return !proche(Math.cos(2 * x), val(a)); });
chaque("formules-trigo", "Reconnaître une formule", (t, a) => { const [e] = m(t, /égale à \$(.*?)\$ \?/), l = a.choix.map(c => [[.3, .8, .5], [1.1, -.4, 2.3]].every(([x, b, w]) => proche(calc(e, { a: w, b, x }), calc(c.slice(1, -1), { a: w, b, x })))); return l.filter(Boolean).length !== 1 || !l[a.valeur]; });
chaque("formules-trigo", "Cosinus ou sinus d'une somme", (t, a) => { const [s, c, f] = m(t, /\\sin\(a\)=(.*?)\$ et \$\\cos\(b\)=(.*?)\$\. Que vaut \$\\(cos|sin)\(a\+b\)/), x = Math.asin(calc(s)) + Math.acos(calc(c)); return !proche(Math[f](x), val(a)); });
chaque("formules-trigo", "Transformer un produit en somme", (t, a) => { const [g, d] = m(t, /écrit \$(.*?)=(.*?)\$/), [M, N] = rep(a); return !(0 < M && M < N) || [.3, 1.2, 2.5].some(x => !proche(calc(g, { x }), calc(d, { x, m: M, n: N }))); });
chaque("formules-trigo", "Angle multiple", (t, a) => { const [f] = m(t, /Exprime \$(.*?)\$/); return [.4, 1.3, 2.8].some(x => !proche(calc(f, { a: x }), val(a, { c: Math.cos(x), s: Math.sin(x) }))); });
// 2.8
chaque("tangente", "Valeurs exactes de la tangente", (t, a) => { const [e] = m(t, /exacte de \$(.*?)\$\.$/); return !proche(calc(e), val(a)); });
chaque("tangente", "Tangente d'une somme", (t, a) => { const [p, r, s] = m(t, /\(a\)=(.*?)\$ et \$\\tan\(b\)=(.*?)\$.*a([+-])b/), x = Math.atan(calc(p)), y = Math.atan(calc(r)); return !proche(Math.tan(s === "+" ? x + y : x - y), val(a)); });
chaque("tangente", "Trouver le cosinus à partir de la tangente", (t, a) => { const [v, u] = m(t, /\(t\)=(.*?)\$ et \$t\\in\\left\](.*?)\\,/).map(x => calc(x)); let x = Math.atan(v); while (x < u) x += Math.PI; return !proche(Math.cos(x), val(a)); });
chaque("tangente", "Dériver", (t, a) => { const [f] = m(t, /f\(x\)=(.*?)\$\.$/), h = 1e-5; return [-.3, .2, .41].some(x => !proche((calc(f, { x: x + h }) - calc(f, { x: x - h })) / 2 / h, val(a, { x }), 1e-6)); });
chaque("tangente", "Identifier une somme d'angles", (t, a) => { const [p, r] = m(t, /\(a\)=(.*?)\$ et \$\\tan\(b\)=(.*?)\$/).map(x => calc(x)); return !proche(Math.atan(p) + Math.atan(r), val(a)); });
chaque("tangente", "Avec la tangente de la moitié", (t, a) => { const [u] = m(t, /\\right\)=(.*?)\$/), x = 2 * Math.atan(calc(u)), r = rep(a); return !proche(Math.cos(x), r[0]) || !proche(Math.sin(x), r[1]); });
chaque("tangente", "Limite d'un quotient", (t, a) => { const [f] = m(t, /limite de \$(.*?)\$/); return Math.abs(calc(f, { x: 1e-4 }) - val(a)) > 1e-4; });
/* Une erreur prévue ne doit jamais être une bonne réponse déguisée, et aucun exercice ne doit échapper au contrôle. */
const HORS = new Set(["Remettre une démonstration dans l'ordre"]);
for (const id in E) for (const x of E[id].exos) if (!faitsNoms.has(id + x.nom) && !HORS.has(x.nom)) { ko++; console.log("NON CONTRÔLÉ", id, x.nom); }
// Exercices à rédiger et problème : résultats annoncés dans les corrigés, recalculés.
const somme = (n, f, d = 1) => suite(d, n).reduce((s, k) => s + f(k), 0), prod = (n, f) => suite(1, n).reduce((s, k) => s * f(k), 1), dit = (nom, ok) => { faits++; if (!ok) { ko++; console.log("ÉCART rédigé", nom); } };
for (const n of [1, 2, 3, 6, 9]) {
  dit("cubes impairs", somme(n, k => (2 * k - 1) ** 3) === n * n * (2 * n * n - 1)); dit("produit", proche(prod(n, k => 1 + 1 / k / (k + 2)), 2 * (n + 1) / (n + 2))); dit("k2^k", somme(n, k => k * 2 ** k) === (n - 1) * 2 ** (n + 1) + 2);
  let M = 0, m0 = 0, e = 0; for (const i of suite(1, n)) for (const j of suite(1, n)) { M += Math.max(i, j); m0 += Math.min(i, j); e += Math.abs(i - j); } dit("max", M === n * (n + 1) * (4 * n - 1) / 6); dit("min", m0 === n * (n + 1) * (2 * n + 1) / 6); dit("écart", e === (n - 1) * n * (n + 1) / 3);
  if (n > 1) { dit("k(k-1)C", somme(n, k => k * (k - 1) * C(n, k)) === n * (n - 1) * 2 ** (n - 2)); dit("k²C", somme(n, k => k * k * C(n, k)) === n * (n + 1) * 2 ** (n - 2)); } dit("u_n", (1 + 1 / n) ** n >= 2 && (1 + 1 / n) ** n <= 3);
  for (const x of [.7, 2, -1.3]) { dit("noyau", proche(.5 + somme(n, k => Math.cos(k * x)), Math.sin((n + .5) * x) / 2 / Math.sin(x / 2))); dit("Viète", proche(prod(n, k => Math.cos(x / 2 ** k)), Math.sin(x) / 2 ** n / Math.sin(x / 2 ** n))); } dit("somme -1", proche(somme(n, k => Math.cos(2 * k * Math.PI / (n + 1))), -1));
  const T = somme(2 ** n - 1, k => 1 / Math.sin((2 * k + 1) * Math.PI / 2 ** (n + 2)) ** 2, 0), P = somme(2 ** n - 1, k => 1 / (2 * k + 1) ** 2, 0), S = N => somme(N, k => 1 / k / k), L = Math.PI ** 2 / 8; dit("T_n", proche(T, 2 * 4 ** n)); dit("P_n", P <= L && P >= L - Math.PI ** 2 / 16 / 2 ** n); dit("S", proche(S(2 ** (n + 1)), P + S(2 ** n) / 4));
}
for (let x = -4; x < 4; x += .0371) { dit("⌊x⌋+⌊x+½⌋", F(x) + F(x + .5) === F(2 * x)); for (const n of [1, 3, 7]) dit("⌊⌊nx⌋/n⌋", F(F(n * x) / n) === F(x)); if (Math.abs(Math.sin(x / 2)) > .01) dit("B1", proche(1 / Math.sin(x) ** 2, (1 / Math.sin(x / 2) ** 2 + 1 / Math.cos(x / 2) ** 2) / 4, 1e-6)); }
dit("cos x + cos 3x", eg(zeros(x => Math.cos(3 * x) + Math.cos(x)), [1, 2, 3, 5, 6, 7].map(k => k * Math.PI / 4))); dit("cos 3x + sin x", eg(zeros(x => Math.cos(3 * x) + Math.sin(x)), [Math.PI / 4, 5 * Math.PI / 4, ...[3, 7, 11, 15].map(k => k * Math.PI / 8)].sort((a, b) => a - b)));
dit("2sin²+3cos-3", eg(zeros(x => 2 * Math.sin(x) ** 2 + 3 * Math.cos(x) - 3), [0, Math.PI / 3, 5 * Math.PI / 3]));
dit("trois plans", [0, 1, -2].every(z => { const x = (5 - 3 * z) / 2, y = (1 + z) / 2; return proche(x + y + z, 3) && proche(x - y + 2 * z, 2) && proche(3 * x + y + 4 * z, 8); })); dit("1,2,3", proche(Math.atan(1) + Math.atan(2) + Math.atan(3), Math.PI));
dit("sin 0,1", Math.sin(.1) >= .09983 && Math.sin(.1) <= .1);
const pts = PB[0].parties.flatMap(p => p.questions).reduce((s, x) => s + x.pts, 0); dit("barème sur 20", pts === 20); for (const id in E) for (const r of E[id].rediger) dit("barème " + r.id, r.bareme.reduce((s, b) => s + b[0], 0) === 10);
dit("8", proche(1 / Math.sin(Math.PI / 8) ** 2 + 1 / Math.sin(3 * Math.PI / 8) ** 2, 8));
console.log(ko ? ko + " écart(s)" : `Chapitre 2 : ${faits} calculs refaits, aucun écart.`); process.exit(ko ? 1 : 0);
