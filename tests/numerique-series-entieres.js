/* Contrôle indépendant du chapitre 27 : on lit les données dans l'énoncé (formules compilées), puis on calcule autrement.
   - Rayon : croissance du logarithme de |a_n| entre deux rangs énormes (calculs en échelle logarithmique).
   - Coefficients d'un développement : moyennes de la fonction sur un cercle du plan complexe.
   - Sommes : séries additionnées terme à terme, avec accélération pour les séries alternées.
   Usage : node tests/numerique-series-entieres.js 100 ; FAUX=1 pour essayer des réponses faussées. */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "exos-asymptotique.js", "exos-espaces.js", "exos-determinants.js", "exos-integration.js", "exos-denombrement.js", "exos-probabilites.js", "exos-prehilbertiens.js", "exos-series.js", "exos-series2.js", "exos-integrales2.js", "exos-discretes.js", "exos-suites-fonctions.js", "exos-series-entieres.js", "problemes-series-entieres.js"].map(src).join("\n") + ";return{Alea,E:EXOS_SERIES_ENTIERES,PB:PROBLEMES_SERIES_ENTIERES}")();
const N = +process.argv[2] || 100, FAUX = !!process.env.FAUX; let ko = 0, faits = 0; const faitsNoms = new Set(), reperes = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };

/* ---------- Trois façons de compter : réels, complexes, échelle logarithmique ---------- */
const lg = n => { if (n < 170) { let s = 0; for (let k = 2; k <= n; k++) s += Math.log(k); return s; } const x = n + 1; return (x - .5) * Math.log(x) - x + .5 * Math.log(2 * Math.PI) + 1 / 12 / x - 1 / 360 / x ** 3; };
const FR = { sin: Math.sin, cos: Math.cos, arctan: Math.atan, ln: Math.log, ch: Math.cosh, sh: Math.sinh };
const facR = n => { let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
const REEL = { c: x => x, add: (a, b) => a + b, neg: a => -a, mul: (a, b) => a * b, div: (a, b) => a / b, pow: (a, b) => a ** b, fn: (f, a) => FR[f](a), sqrt: Math.sqrt, abs: Math.abs, fact: facR, bin: (n, k) => Math.round(Math.exp(lg(n) - lg(k) - lg(n - k))) };
const cx = { mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], exp: z => [Math.exp(z[0]) * Math.cos(z[1]), Math.exp(z[0]) * Math.sin(z[1])], log: z => [Math.log(Math.hypot(...z)), Math.atan2(z[1], z[0])], div: (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }, add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]] };
const powC = (a, b) => { if (b[1] === 0 && Number.isInteger(b[0]) && Math.abs(b[0]) < 5000) { let r = [1, 0], n = Math.abs(b[0]), p = a; while (n) { if (n & 1) r = cx.mul(r, p); p = cx.mul(p, p); n >>= 1; } return b[0] < 0 ? cx.div([1, 0], r) : r; } return cx.exp(cx.mul(b, cx.log(a))); };
const iz = z => [-z[1], z[0]], moy = (a, b, d) => cx.div(cx.add(a, b), d), FC = { sin: z => cx.div(cx.sub(cx.exp(iz(z)), cx.exp([z[1], -z[0]])), [0, 2]), cos: z => moy(cx.exp(iz(z)), cx.exp([z[1], -z[0]]), [2, 0]), ch: z => moy(cx.exp(z), cx.exp([-z[0], -z[1]]), [2, 0]), sh: z => cx.div(cx.sub(cx.exp(z), cx.exp([-z[0], -z[1]])), [2, 0]), ln: cx.log, arctan: z => cx.div(cx.log(cx.div(cx.add([1, 0], iz(z)), cx.sub([1, 0], iz(z)))), [0, 2]) };
const COMP = { c: x => Array.isArray(x) ? x : [x, 0], add: cx.add, neg: a => [-a[0], -a[1]], mul: cx.mul, div: cx.div, pow: powC, fn: (f, a) => FC[f](a), sqrt: a => powC(a, [.5, 0]), abs: a => [Math.hypot(...a), 0], fact: a => [facR(a[0]), 0], bin: (n, k) => [REEL.bin(n[0], k[0]), 0] };
const deL = a => { const v = a[0] * Math.exp(a[1]), k = Math.round(v); return Math.abs(v - k) <= 1e-12 * Math.abs(v) ? k : v; }, enL = x => Array.isArray(x) ? x : x === 0 ? [0, -Infinity] : [Math.sign(x), Math.log(Math.abs(x))];
const LOG = { c: enL, neg: a => [-a[0], a[1]], mul: (a, b) => [a[0] * b[0], a[1] + b[1]], div: (a, b) => [a[0] * b[0], a[1] - b[1]], abs: a => [Math.abs(a[0]), a[1]], sqrt: a => [a[0], a[1] / 2],
  add: (a, b) => { if (!a[0]) return b; if (!b[0]) return a; if (b[1] > a[1]) [a, b] = [b, a]; const q = a[0] * b[0] * Math.exp(b[1] - a[1]); return q === -1 ? [0, -Infinity] : [a[0], a[1] + Math.log1p(q)]; },
  pow: (a, b) => { const v = deL(b); return [a[0] < 0 ? (Math.abs(v) % 2 === 1 ? -1 : 1) : a[0], a[1] * v]; }, fn: (f, a) => enL(FR[f](deL(a))), fact: a => [1, lg(Math.round(deL(a)))], bin: (n, k) => { const u = Math.round(deL(n)), v = Math.round(deL(k)); return [1, lg(u) - lg(v) - lg(u - v)]; } };

/* ---------- Lecture d'une formule ---------- */
const memo = new Map(), C = s => { if (!memo.has(s)) memo.set(s, compile(s)); return memo.get(s); };
function compile(s) {
  const L = s.replace(/\\mathrm\{(ch|sh)\}/g, "\\$1 ").replace(/\$|\\(?:left|right|[bB]igg?)(?![a-z])|\\[,;! ]/g, " ").replace(/\{,\}/g, ".").match(/\\[a-z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+()[\]{}^!|]/g); let i = 0, prof = 0;
  const attend = c => { if (L[i++] !== c) throw Error("lecture de " + s); };
  const arg = () => { if (L[i] === "{") { i++; const f = somme(); attend("}"); return f; } if (/^\d\d/.test(L[i] || "")) { const t = L[i]; L.splice(i, 1, t[0], t.slice(1)); } return base(); };
  const fin = () => i >= L.length || /^[-+)\]}]$/.test(L[i]) || L[i] === "|" && prof > 0;
  const base = () => {
    const t = L[i++]; if (t === undefined) throw Error("lecture de " + s);
    if (/^\d/.test(t)) return (A) => A.c(+t); if (t === "e") return A => A.c(Math.E); if (t === "\\pi") return A => A.c(Math.PI); if (t === "i") return A => A.c([0, 1]);
    if (/^[a-zA-Z]$/.test(t)) return (A, e) => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return A.c(e[t]); };
    if (t === "\\frac") { const a = arg(), b = arg(); return (A, e) => A.div(a(A, e), b(A, e)); } if (t === "\\binom") { const a = arg(), b = arg(); return (A, e) => A.bin(a(A, e), b(A, e)); }
    if (t === "{") { const f = somme(); attend("}"); return f; } if (t === "(") { const f = somme(); attend(")"); return f; } if (t === "[") { const f = somme(); attend("]"); return f; }
    if (t === "|") { prof++; const f = somme(); prof--; attend("|"); return (A, e) => A.abs(f(A, e)); } if (t === "\\sqrt") { const a = arg(); return (A, e) => A.sqrt(a(A, e)); }
    const g = t.slice(1); if (FR[g]) { let p = null; if (L[i] === "^") { i++; p = arg(); } const a = L[i] === "(" ? base() : terme(true); return p ? (A, e) => A.pow(A.fn(g, a(A, e)), p(A, e)) : (A, e) => A.fn(g, a(A, e)); }
    throw Error("symbole " + t + " dans " + s);
  };
  const facteur = () => { let b = base(); for (;;) { if (L[i] === "!") { i++; const c = b; b = (A, e) => A.fact(c(A, e)); } else if (L[i] === "^") { i++; const c = b, x = arg(); b = (A, e) => A.pow(c(A, e), x(A, e)); } else return b; } };
  const terme = simple => { let f = facteur(); while (!fin() && !(simple && (L[i] === "\\times" || FR[L[i].slice(1)] || L[i] === "("))) { if (L[i] === "\\times") i++; const a = f, b = facteur(); f = (A, e) => A.mul(a(A, e), b(A, e)); } return f; };
  const somme = () => { let g = 1; if (L[i] === "-" || L[i] === "+") g = L[i++] === "-" ? -1 : 1; let f = terme(); if (g < 0) { const a = f; f = (A, e) => A.neg(a(A, e)); } while (L[i] === "+" || L[i] === "-") { const o = L[i++], a = f, b = terme(); f = o === "+" ? (A, e) => A.add(a(A, e), b(A, e)) : (A, e) => A.add(a(A, e), A.neg(b(A, e))); } return f; };
  const f = somme(); if (i < L.length) throw Error("reste non lu dans " + s + " : " + L.slice(i).join(" ")); return f;
}
const num = (s, e = {}) => C(String(s))(REEL, e), numC = (s, e = {}) => C(String(s))(COMP, e), val = s => /infty/.test(s) ? Infinity : num(s);

/* ---------- Outils numériques ---------- */
const S = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => a + k), proche = (x, y, e = 1e-9) => x === y || Math.abs(x - y) <= e * Math.max(1, Math.abs(x), Math.abs(y));
/* Rayon d'une série de terme général t (qui contient z ou x) : la pente de ln|u_n| est affine en ln|z|. */
const G1 = 1e6, crete = (f, n, z) => Math.max(...S(0, 23).map(k => f(LOG, { n: n + k, z, x: z })[1])), pente = (f, z) => (crete(f, 2 * G1, z) - crete(f, G1, z)) / G1;
const rayonF = f => { const p = pente(f, 1), q = pente(f, Math.E) - p; return p / q > 8 ? 0 : p / q < -8 ? Infinity : Math.exp(-p / q); };
const rayon = t => { if (/\\ln\\left\(1\+\\frac\{1\}\{\d|1-\\cos/.test(t)) { const f = C(t.replace(/z\^n$/, "")), k = /cos/.test(t) ? 5 : 14; return f(REEL, { n: k }) / f(REEL, { n: k + 1 }); } return rayonF(C(t)); };
const memR = new Map(), ray = t => { if (!memR.has(t)) memR.set(t, rayon(t)); return memR.get(t); }, egR = (a, R, e = 2e-3) => { const v = val(a.valeur); return v === R || Number.isFinite(v) && Number.isFinite(R) && Math.abs(v - R) <= e * Math.max(v, R) ? "" : "trouvé rayon " + R; };
/* Somme d'une série : terme à terme ; alternée : moyennes répétées ; sinon Richardson. */
function serie(u, a) {
  let s = 0, petits = 0; for (let n = a; n < a + 1500; n++) { const t = u(n); if (!Number.isFinite(t)) break; s += t; petits = Math.abs(t) < 1e-17 ? petits + 1 : 0; if (petits > 8) return s; }
  if (u(a + 50) * u(a + 51) < 0) { let P = []; s = 0; for (let n = a; n < a + 60; n++) { s += u(n); if (n >= a + 30) P.push(s); } while (P.length > 1) P = P.slice(1).map((x, k) => (x + P[k]) / 2); return P[0]; }
  const T0 = []; s = 0; let n = a; for (let k = 0; k <= 9; k++) { const M = a + 64 * 2 ** k; for (; n < M; n++) s += u(n); T0.push(s); } let T = T0; for (let r = 1; r < T0.length; r++) T = T.slice(1).map((x, k) => (2 ** r * x - T[k]) / (2 ** r - 1)); return T[0];
}
/* Terme d'une série à factorielles : passage par les logarithmes, pour éviter ∞/∞. */
const uL = t => { const f = C(t); return (n, x = 1) => { const v = f(LOG, { n, x, z: x }); return v[0] ? deL(v) : 0; }; };
const SOM = /\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$\.?(?:$| )/;
const somme = (t, a, e = 1e-9) => { const [k, f] = m(t, SOM), u = uL(f); return eg(a, serie(n => u(n), +k), e); };
const sommeF = (t, a, e = 1e-9) => { const [k, f] = m(t, SOM), u = uL(f); return egF(a, x => serie(n => u(n, x), +k), e); };
/* Coefficient de x^k d'une fonction, par moyenne sur un cercle de rayon r. */
const coeff = (t, k, r = .08, M = 64) => { const f = typeof t === "string" ? C(t) : null; let s = 0; for (let j = 0; j < M; j++) { const w = 2 * Math.PI * (j + .5) / M, z = [r * Math.cos(w), r * Math.sin(w)], v = f ? f(COMP, { x: z, z }) : t(z); s += v[0] * Math.cos(k * w) + v[1] * Math.sin(k * w); } return s / M / r ** k; };
const eg = (a, v, e) => proche(num(a.valeur), v, e) ? "" : "trouvé " + v, veut = (a, i, L) => a.choix[+a.valeur] === L[i] ? "" : "trouvé " + L[i];
const egF = (a, g, e = 1e-9) => { const F = C(a.valeur), P = a.points || [1, 2, 3], v = a.lettre || "x"; for (const p of P) { const w = g(p), y = F(REEL, { [v]: p }); if (!proche(y, w, e)) return `en ${p} : trouvé ${w}, attendu ${y}`; } return ""; };
const couple = (a, u, v, e = 1e-9) => { const [x, y] = a.valeur.split(";").map(z => num(z)); return proche(x, u, e) && proche(y, v, e) ? "" : `trouvé ${u};${v}`; };
const egC = (a, z, e = 1e-9) => { const w = numC(a.valeur); return Math.hypot(w[0] - z[0], w[1] - z[1]) < e * (1 + Math.hypot(...z)) ? "" : "trouvé " + z; };
const qv = z => z && z.d ? z.n / z.d : z;
/* Nature d'une série de réels au point x : 0 absolue, 1 semi-convergente, 2 divergente. */
const nature = (t, x) => { const f = C(t), u = n => f(LOG, { n, x, z: x }), s = -(u(2e6)[1] - u(1e6)[1]) / Math.LN2; if (s > 1.01) return 0; const alt = S(1000, 1009).every(n => u(n)[0] * u(n + 1)[0] < 0); return alt && u(1e6)[1] < u(1e3)[1] - .3 ? 1 : 2; };
function fausser(a) { const b = JSON.parse(JSON.stringify(a)); if (["nombre", "reel", "fonction", "limite", "complexe"].includes(a.type)) b.valeur = /infty/.test(a.valeur) ? "7" : "(" + a.valeur + ")+1/7"; else if (a.type === "couple") { const [x, y] = a.valeur.split(";"); b.valeur = `${x};${y}+1`; } else if (a.type === "intervalle") { b.valeur = { ...a.valeur, bo: !a.valeur.bo }; } else if (a.type === "qcm") b.valeur = (+a.valeur + 1) % a.choix.length; else if (a.type === "cases") { const l = String(a.valeur).split(";").filter(x => x !== "").map(Number); b.valeur = (l.includes(0) ? l.filter(x => x) : [0, ...l]).join(";"); } return b; }
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)), a = FAUX ? fausser(q.attendu) : q.attendu; faits++; let r; try { r = f(q.enonce, a, q); } catch (x) { r = "! " + x.message; } if (FAUX) { if (r && r[0] !== "!") reperes.add(id + nom); else if (r) { ko++; console.log("ERREUR", id, nom, r); } } else if (r) { ko++; console.log("ÉCART", id, "|", nom, "|", q.enonce.slice(0, 400), "| attendu", JSON.stringify(q.attendu.valeur), "|", r); } } };
const dit = (nom, x, y, e = 1e-9) => { faits++; if (!proche(x, y, e)) { ko++; console.log("ÉCART", nom, x, y); } };
const cases = (a, juge) => { const b = String(a.valeur).split(";").filter(x => x !== "").map(Number); for (let i = 0; i < a.choix.length; i++) if (juge(a.choix[i]) !== b.includes(i)) return "désaccord sur « " + a.choix[i] + " »"; return ""; };

/* ---------- 27.1 ---------- */
{ const id = "rayon-convergence", CN = ["Elle converge absolument", "Elle converge, mais pas absolument", "Elle diverge"];
  chaque(id, "Dedans ou dehors ?", (t, a) => { const [R, z] = m(t, /convergence \$(\d+)\$.*?a_n\((.*?)\)\^n\$/), w = numC(z), d = w[0] ** 2 + w[1] ** 2 - R * R; return veut(a, d < 0 ? 0 : d > 0 ? 1 : 2, ["Elle converge absolument", "Elle diverge grossièrement", "On ne peut pas conclure"]); });
  chaque(id, "Ce que disent deux points", (t, a) => { const L = [...t.matchAll(/a_n(?:\(?(-?\d+)\)?\^n)?(?:\\big\)|\$)/g)].slice(0, 2).map(x => Math.abs(+(x[1] || 1))); return qv(a.valeur.a) === L[0] && qv(a.valeur.b) === L[1] && !a.valeur.ao && !a.valeur.bo ? "" : "trouvé " + L; });
  chaque(id, "Avec une suite bornée", (t, a) => { const [f] = m(t, /a_n=(.*?)\$/); return egR(a, ray(f.replace("d_n", "5").replace("e^{in}", "1") + " z^n")); });
  chaque(id, "Pour quels r la suite est-elle bornée ?", (t, a) => { const f = C(m(t, /a_n=(.*?)\$/)[0]), R = rayonF((A, e) => A.mul(f(A, e), A.pow(A.c(e.z), A.c(e.n)))), v = a.valeur, l = n => f(LOG, { n })[1] + n * Math.log(qv(v.b)); return proche(qv(v.b), R, 1e-3) && qv(v.a) === 0 && !v.ao && !!v.bo === (l(1e6) > l(1e3) + .5) ? "" : "trouvé " + R; });
  chaque(id, "Sur le bord", (t, a) => { const [f, z] = m(t, /^\$\\sum(.*?)\$, en \$z=(.*?)\$/); return veut(a, nature(f, z === "i" ? 1 : num(z)), CN); });
  chaque(id, "Où la convergence est-elle certaine ?", (t, a) => { const [R] = m(t, /rayon \$(\d+)\$/); return cases(a, c => Math.hypot(...numC(c)) < R - 1e-9); });
  chaque(id, "Deux régimes", (t, a) => { const [u, v] = m(t, /a_n=(.*?)\$ si \$n\$ est pair, et \$a_n=(.*?)\$/), U = C(u), V = C(v), r = [U, V].map((f, i) => { const g = n => f(LOG, { n })[1]; return g(1e6 + i) === -Infinity ? Infinity : Math.exp(-(g(2e6 + i) - g(1e6 + i)) / 1e6); }); return egR(a, Math.min(...r)); });
}
/* ---------- 27.2 ---------- */
{ const id = "calculer-rayon", An = t => m(t, /a_n=(.*?)\$ \?/)[0] + " z^n";
  chaque(id, "Avec la règle de d'Alembert", (t, a) => egR(a, ray(An(t)))); chaque(id, "Avec un équivalent", (t, a) => egR(a, ray(An(t)), 1e-2));
  chaque(id, "Transformer une série", (t, a) => { if (/a_\{n\+1\}/.test(t)) { const [k] = m(t, /\\to(\d+)\$/); return egR(a, ray(`(${k}^n)^2 z^n`)); } const [R, f] = m(t, /rayon \$(\d+)\$.*?de \$\\sum ?(.*?)\$ \?/); return egR(a, ray(f.replace("a_n", `\\frac{1}{${R}^n}`))); });
  chaque(id, "Une série à trous", (t, a) => egR(a, ray(m(t, /\\geqslant1\}(.*?)\$ \?/)[0])));
  chaque(id, "Celles de rayon 1", (t, a) => cases(a, c => { const R = ray(/\\ln\\left/.test(c) ? "\\frac1n z^n" : /n\^\{2\}\}|\{n\^2\}\$$/.test(c) ? "e^n z^n" : c.replace(/\$/g, "") + " z^n"); return Math.abs(R - 1) < 5e-3; }));
  chaque(id, "Encadrer les coefficients", (t, a) => { const [u, v] = m(t, /que \$(.*?)\\leqslant\|a_n\|\\leqslant (.*?)\$/); return egR(a, ray(`(${u}) z^n`)) || egR(a, ray(`(${v}) z^n`)); });
  chaque(id, "Trouver le paramètre", (t, a) => { const [f, R] = m(t, /\\geqslant1\}\\left\((.*)\\right\)z\^n\$.*?rayon \$(.*?)\$/), g = C(f), v = num(a.valeur), r = rayonF((A, e) => A.mul(g(A, { ...e, a: v }), A.pow(A.c(e.z), A.c(e.n)))); return proche(r, num(R), 1e-3) ? "" : "rayon " + r; });
  chaque(id, "Avec les bornes", (t, a) => { const [f] = m(t, /\\geqslant1\}(.*?)\$ converge/), R = ray(f), v = a.valeur; return proche(qv(v.b), R, 1e-3) && proche(qv(v.a), -R, 1e-3) && !v.ao === nature(f, qv(v.a)) < 2 && !v.bo === nature(f, qv(v.b)) < 2 ? "" : "rayon " + R + " natures " + nature(f, qv(v.a)) + nature(f, qv(v.b)); });
}
/* ---------- 27.3 ---------- */
{ const id = "operations-entieres";
  chaque(id, "Un coefficient du produit", (t, a) => { const [s, u, p] = m(t, /S\(x\)=(.*?)\+\\cdots\$ et \$T\(x\)=(.*?)\+\\cdots\$.*?coefficient de \$(x(?:\^2)?)\$/); return eg(a, coeff(`(${s})(${u})`, p === "x" ? 1 : 2, .5), 1e-9); });
  chaque(id, "Multiplier par la série géométrique", (t, a) => { const f = C(m(t, /a_n=(.*?)\$\. Quel/)[0]); return egF(a, n => S(0, n).reduce((s, k) => s + f(REEL, { n: k }), 0)); });
  chaque(id, "Rayon d'une somme", (t, a) => egR(a, ray(m(t, /\\geqslant1\}(.*?)\$ \?/)[0])));
  chaque(id, "Un produit avec l'exponentielle", (t, a) => { const [k, f] = m(t, /x\^(\d)\$ dans.*?de \$(.*?)\$ \?/); return eg(a, coeff(f, +k, .2), 1e-8); });
  chaque(id, "Deux séries géométriques", (t, a) => { const [f] = m(t, /, \$(\\frac.*?)=\\sum/); return egF(a, n => coeff(f, n, .1), 1e-7); });
  chaque(id, "L'inverse d'une série", (t, a) => { const [f] = m(t, /S\(x\)=(.*?)\+\\cdots/); return couple(a, coeff(`\\frac{1}{${f}}`, 1, .08), coeff(`\\frac{1}{${f}}`, 2, .08), 1e-7); });
  chaque(id, "Rayon d'un produit", (t, a) => { const [f, g] = m(t, /développe \$(.*?)\$ et \$(.*?)\$ en/), F = C(f), H = C(g), h = z => cx.mul(F(COMP, { x: z }), H(COMP, { x: z })), v = val(a.valeur); if (v === Infinity) return S(3, 6).every(k => Math.abs(coeff(h, k, .1)) < 1e-6) ? "" : "coefficients non nuls"; const r = v * .55, q = n => coeff(h, n, r, 128) ; return egR(a, Math.abs(q(14) / q(16)) ** .5, 1e-3); });
  chaque(id, "Reconnaître un produit", (t, a) => { const [f] = m(t, /entière de \$(.*?)\$ \?/); return egF(a, n => coeff(f, n, .1), 1e-6); });
}
/* ---------- 27.4 ---------- */
{ const id = "continuite-entiere";
  chaque(id, "Un coefficient de la primitive", (t, a) => { const f = C(m(t, /a_n=(.*?)\$\. Quel/)[0]); return egF(a, n => f(REEL, { n }) / (n + 1)); });
  chaque(id, "Reconnaître un logarithme", (t, a) => sommeF(t, a)); for (const n of ["Une valeur exacte", "Avec les puissances impaires", "Valeur au bord"]) chaque(id, n, (t, a) => somme(t, a, 1e-9));
  chaque(id, "Une primitive sans formule", (t, a) => { const [e, f] = m(t, /x\^\{(.*?)\}\$ dans.*?\\int_0\^x(.*?)\\,\\mathrm/), g = f.replace(/t(?![a-z])/g, "x"); return egF({ ...a, points: [0, 1, 2] }, n => { const k = num(e, { n }); return coeff(g, k - 1, .8, 256) / k; }, 1e-7); });
  chaque(id, "Que se passe-t-il au bord ?", (t, a) => { const [k, f] = m(t, /\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$\./), L = [/finie, égale/, /finie, mais/, /infty/].map(r => a.choix.find(c => r.test(c))); if (nature(f, 1) < 2) return veut(a, 0, L); const u = uL(f), s = x => { let r = 0; for (let n = +k; n < 40 / (1 - x); n++) r += u(n, x); return r; }; return veut(a, Math.abs(s(.9995) - s(.99)) < .1 ? 1 : 2, L); });
}
/* ---------- 27.5 ---------- */
{ const id = "derivation-entiere";
  chaque(id, "Un coefficient de la dérivée", (t, a) => { const f = C(m(t, /a_n=(.*?)\$\. Quel/)[0]); return egF(a, n => (n + 1) * f(REEL, { n: n + 1 })); });
  chaque(id, "Une dérivée en 0", (t, a) => { const [f, k] = m(t, /a_n=(.*?)\$\. Calcule \$S\^\{\((\d)\)\}/); return eg(a, facR(+k) * num(f, { n: +k })); });
  chaque(id, "Une somme avec n", (t, a) => sommeF(t, a)); chaque(id, "Des sommes numériques", (t, a) => somme(t, a));
  chaque(id, "Une dérivée d'ordre élevé", (t, a) => { const [f, k] = m(t, /f\(x\)=(.*?)\$\. Calcule \$f\^\{\((\d+)\)\}/); return eg(a, facR(+k) * coeff(f, +k, /[23]x\}$/.test(f) ? .25 : .7, 512), 1e-6); });
  chaque(id, "Identifier les coefficients", (t, a) => { const [e, x] = m(t, /avec \$(.*?)\$ près.*?coefficient de \$(x\^.*?)\$ \?/), c = C(a.valeur), p = n => num(x.slice(2).replace(/[{}]/g, ""), { n }), y = (d, X) => S(0, 40).reduce((s, n) => { const k = p(n); if (k < d) return s; const f = d === 0 ? 1 : d === 1 ? k : k * (k - 1), w = c(REEL, { n }); return Number.isFinite(w) ? s + f * w * X ** (k - d) : s; }, 0), [u, v] = e.replace(/S''\(x\)/g, "w").replace(/S'\(x\)/g, "v").replace(/S\(x\)/g, "y").split("="), i = m(t, /S\(0\)=(\d)/)[0]; for (const X of [.1, -.15]) { const E1 = { x: X, w: y(2, X), v: y(1, X), y: y(0, X) }; if (!proche(num(u, E1), num(v, E1), 1e-9)) return "équation non vérifiée"; } return proche(y(0, 0), +i) ? "" : "valeur en 0"; });
  chaque(id, "Espérance et variance par dérivation", (t, a) => { const [p, q, w] = m(t, /P\(X=n\)=(.*?)\\times\\left\((.*?)\\right\)\^\{n-1\}\$.*?calcule \$(.*?)\$/), P = num(p), Qq = num(q), M = f => { let s = 0; for (let n = 1; n < 900; n++) s += f(n) * P * Qq ** (n - 1); return s; }, e1 = M(n => n), e2 = M(n => n * (n - 1)); return eg(a, w[0] === "V" ? e2 + e1 - e1 * e1 : /big/.test(w) ? e2 : e1, 1e-9); });
}
/* ---------- 27.6 ---------- */
{ const id = "developpable";
  chaque(id, "Écrire la série de Taylor", (t, a) => { const f = C(m(t, /\(0\)=(.*?)\$ pour/)[0]); return egF(a, n => f(REEL, { n }) / facR(n)); });
  chaque(id, "Retrouver les dérivées", (t, a) => { const f = C(m(t, /a_n=(.*?)\$\. Donne/)[0]); return egF(a, n => f(REEL, { n }) * facR(n)); });
  chaque(id, "Prolonger en 0", (t, a) => { const [f] = m(t, /f\(x\)=(.*?)\$\. On/); return couple(a, coeff(f, 0, .12), coeff(f, 1, .12), 1e-8); });
  chaque(id, "Une dérivée d'ordre élevé", (t, a) => { const [f, k] = m(t, /f\(x\)=(.*?)\$ par.*?f\^\{\((\d)\)\}/); return eg(a, facR(+k) * coeff(f, +k, .6, 256), 1e-8); });
  chaque(id, "Contrôler l'erreur", (t, a) => { const [b, p] = m(t, /par \$(.*?)\$\. Quel.*?10\^\{-(\d)\}/), f = C(b.replace(/N/g, "n")), n = num(a.valeur), M = k => f(REEL, { n: k }); return M(n) <= 10 ** -p && M(n - 1) > 10 ** -p ? "" : "N trouvé autre"; });
  chaque(id, "Identifier la fonction", (t, a) => { const [d] = m(t, /, et \$(.*?)\$(?: pour|\. Donne)/), f = C(d.match(/f\^\{\(n\)\}\(0\)=(.*?)(?:\\text|$)/)[1]), i = /text/.test(d) ? 1 : 0; for (let n = i; n < 5; n++) if (!proche(facR(n) * coeff(a.valeur, n, .08), f(REEL, { n }), 1e-5)) return "dérivée d'ordre " + n; return i && Math.abs(coeff(a.valeur, 0)) > 1e-9 ? "valeur en 0" : ""; });
}
/* ---------- 27.7 ---------- */
{ const id = "developpements-usuels", FE = t => m(t, /entière de \$(.*?)\$ \?/)[0];
  chaque(id, "Reconnaître une somme", (t, a) => sommeF(t, a)); chaque(id, "Donner un coefficient", (t, a) => egF({ ...a, points: [1, 2, 3, 4] }, n => coeff(FE(t), n, .1), 1e-6)); chaque(id, "Valeur d'une somme", (t, a) => somme(t, a));
  chaque(id, "Rayon d'un développement", (t, a) => { const f = FE(t), v = val(a.valeur), r = v === Infinity ? 1 : v * .9, q = n => Math.abs(coeff(f, n, r, 1024)), g = n => { const L = S(n, n + 1).map(k => [k, q(k)]).sort((x, y) => y[1] * r ** y[0] - x[1] * r ** x[0])[0][0]; return (q(L) / q(L + 2)) ** .5; }; return v === Infinity ? (g(16) > 1.4 * g(6) ? "" : "rayon fini") : egR(a, 2 * g(56) - g(28), .02); });
  chaque(id, "Avec les éléments simples", (t, a) => egF(a, n => coeff(FE(t), n, .5, 256), 1e-9));
  chaque(id, "Le binôme généralisé", (t, a) => { const [k, f] = m(t, /x\^(\d)\$ dans.*?entière de \$(.*?)\$ \?/); return eg(a, coeff(f, +k, .12), 1e-7); });
  chaque(id, "Le logarithme d'un produit", (t, a) => egF({ ...a, points: [1, 2, 3, 4] }, n => coeff(FE(t), n, .1), 1e-6));
  chaque(id, "Quels développements sont exacts ?", (t, a) => cases(a, c => { const e = c.replace(/\$/g, ""), k = e.indexOf("="), g = C(e.slice(0, k)), d = e.slice(k + 1); if (/cdots/.test(d)) { const h = C(d.replace("+\\cdots", "")); return [.01, -.02].every(x => Math.abs(g(REEL, { x }) - h(REEL, { x })) < Math.abs(x) ** 3); } const [s, n0, f] = m(d, /^(-?)\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*)$/), u = uL(f); return [.3, -.4].every(x => proche(g(REEL, { x }), (s ? -1 : 1) * serie(n => u(n, x), +n0), 1e-9)); }));
}
/* ---------- 27.8 ---------- */
{ const id = "entieres-equations";
  /* Coefficients d'une expression linéaire en y', y'' à partir d'une suite test. */
  const A0 = Array.from({ length: 40 }, (_, n) => Math.cos(n * n + 1) + 2), D = L => L.slice(1).map((c, k) => (k + 1) * c), X = (L, k) => [...Array(k).fill(0), ...L];
  chaque(id, "Tout écrire avec la même puissance", (t, a) => { const [e] = m(t, /développement de \$(.*?)\$ \?/), y1 = D(A0), y2 = D(y1), F = { "y'": y1, "xy'": X(y1, 1), "y''": y2, "xy''": X(y2, 1), "x^2y''": X(y2, 2), xy: X(A0, 1), "x^2y'": X(y1, 2), "(1-x)y'": y1.map((c, k) => c - (k ? y1[k - 1] : 0)) }[e], juste = c => S(2, 9).every(n => proche(num(c.replace(/\$/g, "").replace(/a_n/g, "a_{n}").replace(/a_\{(.*?)\}/g, (_, k) => `(${A0[num(k, { n })]})`), { n }), F[n])); return a.choix.every((c, i) => juste(c) === (i === +a.valeur)) ? "" : "mauvais choix"; });
  chaque(id, "Les premiers coefficients", (t, a) => { const [P, c] = m(t, /y'=\((.*?)\)y\$ avec \$y\(0\)=(\d)/), p = C(P), b = p(REEL, { x: 0 }), k = p(REEL, { x: 1 }) - b, f = `${c}e^{\\frac{(${k})x^2}{2}+(${b})x}`; return couple(a, coeff(f, 1, .3), coeff(f, 2, .3), 1e-8); });
  chaque(id, "De la récurrence à la formule", (t, a) => { const [i, e] = m(t, /a_0=(\d)\$ et \$a_\{n\+1\}=(.*?)\$ pour/), f = C(e.replace("a_n", "(y)")); return egF(a, n => { let y = +i; for (let k = 0; k < n; k++) y = f(REEL, { n: k, y }); return y; }); });
  chaque(id, "Une équation d'ordre 2", (t, a) => { const [e] = m(t, /y''=(.*?)\$, avec/), f = C(e.replace(/y'/g, "(v)").replace(/y/g, "(y)")), g = (x, y, v) => f(REEL, { x, y, v }), sol = h => { let y = 1, v = 0, x = 0; const s = h / 400; for (let k = 0; k < 400; k++) { const k1 = [v, g(x, y, v)], k2 = [v + s / 2 * k1[1], g(x + s / 2, y + s / 2 * k1[0], v + s / 2 * k1[1])], k3 = [v + s / 2 * k2[1], g(x + s / 2, y + s / 2 * k2[0], v + s / 2 * k2[1])], k4 = [v + s * k3[1], g(x + s, y + s * k3[0], v + s * k3[1])]; y += s / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); v += s / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); x += s; } return y; }; /* y pair : on interpole en t = x² */ const T = [.02, .04, .06, .08, .1, .12], M = T.map(u => [...S(1, 6).map(k => u ** k), sol(Math.sqrt(u)) - 1]); for (let i = 0; i < 6; i++) { let p = i; for (let j = i; j < 6; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; for (let j = 0; j < 6; j++) if (j !== i) { const q = M[j][i] / M[i][i]; for (let k = i; k < 7; k++) M[j][k] -= q * M[i][k]; } } return eg(a, M[1][6] / M[1][1], 1e-4); });
  chaque(id, "Le rayon de la solution", (t, a) => { const [p, f] = m(t, /a_\{n\+(\d)\}=(.*?)a_n/), c = Math.abs(num(f, { n: 1e8 })); return egR(a, c > 1e5 ? 0 : c < 1e-5 ? Infinity : c ** (-1 / p), 1e-5); });
  chaque(id, "Quelle équation ?", (t, a) => { const F = C(m(t, /f\(x\)=(.*?)\$ avec/)[0]), f = x => F(REEL, { x }), ok = c => { const [u, v] = c.replace(/\$/g, "").replace(/y'/g, "(v)").replace(/y/g, "(y)").split("="); return [.2, -.3].every(x => { const e = { x, y: f(x), v: (f(x + 1e-5) - f(x - 1e-5)) / 2e-5 }; return proche(num(u, e), num(v, e), 1e-7); }); }; return a.choix.every((c, i) => ok(c) === (i === +a.valeur)) ? "" : "mauvais choix"; });
  chaque(id, "La synthèse", (t, a) => { const R = ray(m(t, /a_n=(.*?)\$/)[0] + " z^n"), L = [/sur \$\\mathbb/, /borné/, /aucune/].map(r => a.choix.find(c => r.test(c))); return veut(a, R === Infinity ? 0 : R ? 1 : 2, L); });
}
/* ---------- 27.9 ---------- */
{ const id = "sommes-entieres";
  for (const n of ["Un polynôme sur une puissance", "Un polynôme sur une factorielle", "Un dénominateur décalé", "Un produit au dénominateur", "Une seule puissance sur deux", "Des coefficients binomiaux"]) chaque(id, n, (t, a) => somme(t.replace(/^On rappelle.*?Calcule/, "Calcule"), a, 1e-9));
  chaque(id, "Une somme de fonctions", (t, a) => sommeF(t, a));
}
/* ---------- 27.10 ---------- */
{ const id = "entieres-complexes", sC = u => { let s = [0, 0]; for (let n = 0; n < 170; n++) s = cx.add(s, u(n)); return s; };
  chaque(id, "Une somme géométrique complexe", (t, a) => { const z = numC(m(t, /z=(.*?)\$/)[0]); let s = [0, 0], p = [1, 0]; for (let n = 0; n < 900; n++) { s = cx.add(s, p); p = cx.mul(p, z); } return egC(a, s); });
  chaque(id, "L'exponentielle d'un complexe", (t, a) => { const z = numC(m(t, /z=(.*?)\$/)[0]); return egC(a, sC(n => { const p = powC(z, [n, 0]); return [p[0] / facR(n), p[1] / facR(n)]; })); });
  chaque(id, "Des coefficients complexes", (t, a) => { const f = C(m(t, /\\geqslant1\}(.*?)\\,z\^n/)[0]), l = n => Math.log(Math.hypot(...f(COMP, { n: [n, 0] }))), g = n => l(2 * n) - l(n), p = (2 * g(80) - 0 * g(40)) / 160; if (/n!/.test(t)) return g(60) / 60 < g(20) / 20 - .8 ? egR(a, Infinity) : "rayon fini"; return egR(a, Math.exp(-p), .03); });
  chaque(id, "La distance au point interdit", (t, a) => { const f = C(m(t, /f\(z\)=\\frac\{1\}\{(.*)\}\$ \?/)[0]); let R = Infinity; for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) if (Math.hypot(...f(COMP, { z: [x, y] })) < 1e-9) R = Math.min(R, Math.hypot(x, y)); return egR(a, R, 1e-9); });
  for (const n of ["Une somme de cosinus", "Une somme de sinus", "Avec des factorielles"]) chaque(id, n, (t, a) => { const [k, f] = m(t, SOM), g = C(f); let s = 0; for (let n = +k; n < 100; n++) s += g(REEL, { n }); return eg(a, s, 1e-9); });
  chaque(id, "Sur le cercle unité", (t, a) => { const [f, z] = m(t, /^\$\\sum ?(.*?)\$, en \$z=(.*?)\$/), Z = numC(z), g = C(f), u = n => g(COMP, { z: Z, n: [n, 0] }), l = n => Math.log(Math.hypot(...u(n))), L = ["Elle converge absolument", "Elle converge, mais pas absolument", "Elle diverge"], s = -(l(2400) - l(1200)) / Math.LN2; if (s > 1.01) return veut(a, 0, L); let P = [0, 0], M = []; for (let n = 1; n <= 4096; n++) { P = cx.add(P, u(n)); if (n > 1023 && n % 1024 < 2) M.push(P); } const d = Math.max(...M.map(p => Math.hypot(p[0] - P[0], p[1] - P[1]))); return veut(a, d < .05 ? 1 : 2, L); });
}

/* ---------- Valeurs citées dans les corrigés et le problème ---------- */
if (!FAUX) {
  const Cat = [1]; for (let n = 0; n < 24; n++) Cat.push(S(0, n).reduce((s, k) => s + Cat[k] * Cat[n - k], 0));
  /* Découpages comptés un par un, sans la relation de Segner : choix de diagonales deux à deux non croisées. */
  const compte = c => { const d = []; for (let i = 0; i < c; i++) for (let j = i + 2; j < c; j++) if (!(i === 0 && j === c - 1)) d.push([i, j]); const croise = (p, q) => p[0] < q[0] && q[0] < p[1] && p[1] < q[1] || q[0] < p[0] && p[0] < q[1] && q[1] < p[1]; let n = 0; const va = (k, L) => { if (L.length === c - 3) { n++; return; } for (let i = k; i < d.length; i++) if (L.every(q => !croise(q, d[i]))) va(i + 1, [...L, d[i]]); }; va(0, []); return n; };
  [[3, 1], [4, 2], [5, 5], [6, 14], [7, 42], [8, 132]].forEach(([c, v]) => { dit("polygone " + c, compte(c), v); dit("Catalan", Cat[c - 2], v); }); dit("Catalan 10", Cat[10], 16796); S(0, 12).forEach(n => { dit("formule " + n, Cat[n], facR(2 * n) / facR(n) / facR(n + 1)); dit("quotient", Cat[n + 1] / Cat[n], (4 * n + 2) / (n + 2)); });
  { const s = M => { let c = 1, r = 0; for (let n = 0; n < M; n++) { r += c; c *= (4 * n + 2) / (n + 2) / 4; } return r; }; dit("somme C_n/4^n", (4 * s(4e4) - 0) / 4 + 2 / Math.sqrt(Math.PI * 4e4), 2, 1e-5); }
  const q = PB[0].parties.flatMap(p => p.questions).filter(x => x.attendu).map(x => num(x.attendu.valeur)); dit("problème", q.join(), "132,16796,2");
  dit("pi²/12", serie(n => (-1) ** (n - 1) / n / n, 1), Math.PI ** 2 / 12); dit("un terme sur trois", serie(n => (-1) ** n / (3 * n + 1), 0), Math.LN2 / 3 + Math.PI * Math.sqrt(3) / 9); dit("arcsin²", serie(p => 1 / p / p / REEL.bin(2 * p, p), 1), Math.PI ** 2 / 18, 1e-8);
  { const T = [0, 1]; for (let n = 1; n < 8; n++) T.push(S(0, n).reduce((s, k) => s + REEL.bin(n, k) * T[k] * T[n - k], 0)); dit("tangente", T.slice(2, 6).join(), "0,2,0,16"); dit("tangente 5", facR(5) * coeff("\\frac{\\sin x}{\\cos x}", 5, .6, 256), 16, 1e-8); }
  { const B = [1]; for (let k = 0; k < 5; k++) B.push(S(0, k).reduce((s, j) => s + REEL.bin(k, j) * B[j], 0)); dit("Bell", B.join(), "1,1,2,5,15,52"); dit("Bell 5", serie(n => n ** 5 / facR(n), 0) / Math.E, 52); }
  { let a = 0, b = .25, s0 = .25, s1 = .5; for (let n = 3; n < 400; n++) { const c = b / 2 + a / 4; s0 += c; s1 += n * c; a = b; b = c; } dit("deux piles", s0, 1); dit("deux piles, moyenne", s1, 6); }
  dit("un terme sur trois, binomiaux", S(0, 10).reduce((s, k) => s + REEL.bin(30, 3 * k), 0), 357913942); dit("1/cos", 24 * coeff("\\frac{1}{\\cos x}", 4, .8, 256), 5, 1e-8); dit("ln 2", 2 / 3 + 2 / 81 + 2 / 1215 + 2 / 15309, .69313, 1e-5); dit("racine de 2", 1.4 * 20203 / 20000, 1.41421); dit("racine de 2, écart", Math.SQRT2 > 1.41421 && Math.SQRT2 < 1.41421 + 5.8e-6 ? 1 : 0, 1);
  { const u = [1, 0, 0], v = [0, 1, 0]; for (let n = 0; n < 5; n++) { u.push(u[n] / (n + 2) / (n + 3)); v.push(v[n] / (n + 2) / (n + 3)); } dit("Airy", [1 / u[3], 1 / u[6], 1 / v[4], 1 / v[7]].map(Math.round).join(), "6,180,12,504"); }
  { const y = x => serie(k => (-1) ** k * (x / 2) ** (2 * k) / facR(k) ** 2, 0), h = 1e-3; for (const x of [.7, 2, 4]) dit("tambour", x * (y(x + h) + y(x - h) - 2 * y(x)) / h / h + (y(x + h) - y(x - h)) / 2 / h + x * y(x), 0, 1e-5); dit("tambour, zéro", y(2.4048), 0, 1e-4); }
  { const f = x => Math.asin(x) / Math.sqrt(1 - x * x); dit("arcsin/racine", f(.1), .1 + 2 / 3 * .001 + 8 / 15 * 1e-5, 1e-6); } dit("exemple 27.9", serie(n => (n * n + 1) / 3 ** n, 1), 2); dit("exemple 27.10", serie(n => Math.cos(n * .7) / 2 ** n, 0), (4 - 2 * Math.cos(.7)) / (5 - 4 * Math.cos(.7)));
}
const noms = Object.entries(E).flatMap(([i, x]) => x.exos.map(e => i + e.nom)), lus = noms.filter(n => !faitsNoms.has(n));
if (FAUX) { console.log(`${reperes.size} exercices sur ${faitsNoms.size} : une réponse faussée est repérée.`); [...faitsNoms].filter(n => !reperes.has(n)).forEach(n => { ko++; console.log("NON REPÉRÉ", n); }); }
else { console.log(`${ko ? "ÉCARTS : " + ko : "Aucun écart"}. ${faits} calculs, ${faitsNoms.size} exercices recalculés, ${lus.length} relus seulement.`); if (process.env.LISTE) console.log(lus.join("\n")); }
process.exit(ko ? 1 : 0);
