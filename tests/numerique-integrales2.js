/* Contrôle indépendant du chapitre 24 : on lit la fonction et les bornes dans l'énoncé, on les compile, puis on calcule vraiment l'intégrale
   (méthode « tanh-sinh » et ses variantes, qui supportent les bornes infinies et les pics). La nature d'une intégrale vient de la vitesse mesurée
   de la fonction près de la borne. Usage : node tests/numerique-integrales2.js 100 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "exos-asymptotique.js", "exos-espaces.js", "exos-determinants.js", "exos-integration.js", "exos-denombrement.js", "exos-probabilites.js", "exos-prehilbertiens.js", "exos-series.js", "exos-series2.js", "exos-integrales2.js", "problemes-integrales2.js"].map(src).join("\n") + ";return{Alea,E:EXOS_INTEGRALES2,PB:PROBLEMES_INTEGRALES2}")();
const N = +process.argv[2] || 100, FAUX = !!process.env.FAUX; let ko = 0, faits = 0; const faitsNoms = new Set(), reperes = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };

/* ---------- Compilateur LaTeX → fonction de { t, x, n, k, al, la } ---------- */
const memo = new Map(), C = s => { if (!memo.has(s)) memo.set(s, compile(s)); return memo.get(s); };
function compile(s) {
  const L = s.replace(/\$|\\(?:left|right|[bB]igg?)(?![a-z])|\\[,;! ]|\s(?=[^a-z])/g, "").replace(/\{,\}/g, ".").match(/\\[a-z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+()[\]{}^!|]/g); let i = 0, barre = 0;
  const F = { ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan, arctan: Math.atan, arcsin: Math.asin };
  const attend = c => { if (L[i++] !== c) throw Error("lecture de " + s); };
  const arg = () => { if (L[i] === "{") { i++; const f = somme(); attend("}"); return f; } if (/^\d\d/.test(L[i] || "")) { const t = L[i]; L.splice(i, 1, t[0], t.slice(1)); } return base(); };
  const fin = () => i >= L.length || /^[-+)\]}]$/.test(L[i]) || (L[i] === "|" && barre);
  const base = () => {
    const t = L[i++]; if (t === undefined) throw Error("lecture de " + s);
    if (/^\d/.test(t)) return () => +t; if (t === "e") return () => Math.E; if (t === "\\pi") return () => Math.PI; if (t === "\\alpha") return e => e.al; if (t === "\\lambda") return e => e.la;
    if (/^[a-z]$/.test(t)) return e => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return e[t]; };
    if (t === "\\frac") { const a = arg(), b = arg(); return e => a(e) / b(e); }
    if (t === "{") { const f = somme(); attend("}"); return f; }
    if (t === "\\sqrt") { let r = () => 2; if (L[i] === "[") { i++; r = somme(); attend("]"); } const a = arg(); return e => a(e) ** (1 / r(e)); }
    if (F[t.slice(1)]) { let p = null; if (L[i] === "^") { i++; p = arg(); } const a = facteur(), f = F[t.slice(1)]; return p ? e => f(a(e)) ** p(e) : e => f(a(e)); }
    if (t === "(") { const b = barre; barre = 0; const f = somme(); barre = b; attend(")"); return f; } if (t === "|") { barre++; const f = somme(); barre--; attend("|"); return e => Math.abs(f(e)); }
    throw Error("symbole " + t + " dans " + s);
  };
  const facteur = () => { let b = base(); while (L[i] === "^") { i++; const c = b, x = arg(); b = e => c(e) ** x(e); } return b; };
  const terme = () => { let f = facteur(); while (!fin()) { if (L[i] === "\\times") i++; const a = f, b = facteur(); f = e => { const u = a(e), v = b(e); return u === 0 || v === 0 ? 0 : u * v; }; } return f; };
  const somme = () => { let s0 = 1; if (L[i] === "-" || L[i] === "+") s0 = L[i++] === "-" ? -1 : 1; let f = terme(); if (s0 < 0) { const a = f; f = e => -a(e); } while (L[i] === "+" || L[i] === "-") { const o = L[i++], a = f, b = terme(); f = o === "+" ? e => a(e) + b(e) : e => a(e) - b(e); } return f; };
  const f = somme(); if (i < L.length) throw Error("reste non lu dans " + s); return f;
}
const num = (s, e = {}) => C(String(s))(e), fT = (s, e = {}) => { const f = C(s); return t => f({ ...e, t }); };
const borne = s => /infty/.test(s) ? (/-/.test(s) ? -Infinity : Infinity) : num(s);

/* ---------- Intégrales, bornes singulières ou infinies comprises ---------- */
const net = v => Number.isFinite(v) ? v : 0;
function demi(f, A, B) {      // A est la borne à étudier (finie ou infinie), B est ordinaire
  let s = 0; const h = 1 / 64, inf = !Number.isFinite(A), sg = inf ? Math.sign(A) : Math.sign(B - A), D = inf ? 0 : Math.abs(B - A);
  for (let k = -64 * 7; k <= 64 * 7; k++) { const u = k * h, w = Math.PI / 2 * Math.sinh(u), c = Math.PI / 2 * Math.cosh(u);
    if (inf) { const e = Math.exp(w); if (e > 1e250 || e < 1e-300) continue; s += net(f(B + sg * e)) * e * c; }
    else { const q = 1 / (1 + Math.exp(-2 * w)); if (q < 1e-300 || q >= 1) continue; s += net(f(A + sg * D * q)) * D * 2 * q * (1 - q) * c; } }
  return s * h;
}
const integ = (f, A, B) => { if (A > B) return -integ(f, B, A); if (A === B) return 0; if (A === -Infinity && B === Infinity) return demi(f, -Infinity, 0) + demi(f, Infinity, 0); if (B === Infinity) return demi(f, A, A + 1) + demi(f, Infinity, A + 1); if (A === -Infinity) return demi(f, B, B - 1) + demi(f, -Infinity, B - 1); const c = (A + B) / 2; return demi(f, A, c) + demi(f, B, c); };
/* Coupe à l'endroit donné (changement de signe, point anguleux). */
const integC = (f, A, B, l = []) => { const P = [A, ...l.filter(x => x > A && x < B), B]; let s = 0; for (let k = 1; k < P.length; k++) s += integ(f, P[k - 1], P[k]); return s; };

/* ---------- f est-elle intégrable en cette borne ? ---------- */
const taille = (g, k) => { let s = 0; for (let j = 0; j < 32; j++) { const v = Math.abs(g(2 ** k * (1 + j / 32 + .013))); if (Number.isNaN(v)) return NaN; s = Math.max(s, v); } return s; };
function bon(f, a, cote = 1) {      // a = Infinity : g(s) = f(s) ; a réel : g(s) = f(a ± 1/s)/s²
  const g = a === Infinity ? f : a === -Infinity ? s => f(-s) : s => f(a + cote / s) / s / s, u = taille(g, 7), v = taille(g, 9); if (!(u > 0) && !(v > 0)) return true; if (v === 0) return true; const p = Math.log2(u / v) / 2;
  if (p > 1.3) return true; if (p < .75) return false; const A = taille(g, 40) * 2 ** 40, B = taille(g, 200) * 2 ** 200; if (B === 0 || Number.isNaN(B)) return p > 1.04; if (!Number.isFinite(B)) return false; return Math.log(A / B) / Math.log(5) > 1.04;
}
const expo = (f, a) => { const g = a === Infinity ? f : s => f(1 / s), p = k => Math.log2(Math.abs(g(2 ** k) / g(2 ** (k + 1)))), r = 2 * p(9) - p(8), q = Math.abs(6 * r - Math.round(6 * r)) < .12 ? r : 2 * p(5) - p(4); return a === Infinity ? q : -q; };
/* Nature de l'intégrale de f entre A et B, singularités intérieures comprises. */
const converge = (f, A, B, S = []) => { const P = [A, ...S.filter(x => x > A && x < B), B]; for (let k = 1; k < P.length; k++) if (!bon(f, P[k - 1], 1) || !bon(f, P[k], -1)) return false; return true; };

const proche = (x, y, e = 1e-6) => Math.abs(x - y) <= e * Math.max(1, Math.abs(x), Math.abs(y));
const eg = (a, v, e) => proche(num(a.valeur), v, e) ? "" : "trouvé " + v, choisi = a => a.choix[+a.valeur];
const coches = (a, f) => { const l = a.choix.map((c, i) => f(c) ? i : -1).filter(i => i >= 0).join(";"); return l === String(a.valeur) ? "" : "trouvé " + l; };
const bq = x => typeof x === "number" ? x : x.n / x.d;
const inter = (a, bon) => { const v = a.valeur, A = bq(v.a), B = bq(v.b), dans = x => (v.ao ? x > A : x >= A) && (v.bo ? x < B : x <= B), P = [A, B].filter(Number.isFinite).flatMap(x => [x - 1.5, x - .34, x, x + .34, x + 1.5]); const r = P.find(x => dans(x) !== bon(x)); return r === undefined ? "" : `désaccord en ${r}`; };
const fausser = a => { a = JSON.parse(JSON.stringify(a), (k, v) => v === null && (k === "a" || k === "b") ? undefined : v); if (a.type === "qcm") a.valeur = (a.valeur + 1) % a.choix.length; else if (a.type === "cases") a.valeur = String(a.valeur).split(";").slice(1).join(";") || "9"; else if (a.type === "couple") a.valeur = a.valeur.replace(";", "+1;"); else if (a.type === "fonction") a.valeur = `\\frac87(${a.valeur})`; else if (a.type !== "intervalle") a.valeur = `${a.valeur}+\\frac17`; return a; };
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)); let a = q.attendu; if (FAUX) { a = fausser(a); if (a.type === "intervalle") { const w = q.attendu.valeur, d = x => typeof x === "object" ? { n: x.n + x.d, d: x.d } : x; a.valeur = { ...w, a: d(w.a), b: d(w.b) }; } } faits++; let r; try { r = f(q.enonce.replace(/(\d)\\,(?=\d{3}(?!\d))/g, "$1"), a, q); } catch (x) { r = x.message; } if (r) { ko++; if (FAUX) reperes.add(id + nom); else console.log("ECART", id, nom, k, r, "| attendu", JSON.stringify(q.attendu.valeur), "|", q.enonce.slice(0, 260)); return; } } };
/* « \int_{A}^{B} f \mathrm{d}t » : bornes et fonction. */
const lireI = t => { let i = t.indexOf("\\int_"); if (i < 0) throw Error("pas d'intégrale"); i += 5; const g = () => { if (t[i] === "{") { let d = 0, j = i; do { if (t[j] === "{") d++; if (t[j] === "}") d--; j++; } while (d); const s = t.slice(i + 1, j - 1); i = j; return s; } if (t[i] === "\\") { const s = t.slice(i).match(/^\\[a-z]+/)[0]; i += s.length; return s; } return t[i++]; }; const A = g(); if (t[i++] !== "^") throw Error("borne"); const B = g(), r = t.slice(i), j = r.search(/\\mathrm\{d\}[tu]/); let s = r.slice(0, j).replace(/^\\!/, ""); if (/\\frac\{$/.test(s)) s += "1" + r.slice(j + 11); else if (/\\frac\{.*$/.test(s) && !eq(s)) s = s + r.slice(j + 11); return { A: borneT(A), B: borneT(B), s: s.replace(/\\,$/, "").replace(/\$[^]*$/, "") }; };
const eq = s => { let d = 0; for (const c of s) { if (c === "{") d++; if (c === "}") d--; } return d === 0; }, borneT = s => s === "x" ? "x" : borne(s);
const valeur = (t, e, l) => { const I = lireI(t); if (I.B === Infinity && /^\\frac\{1\}\{t(\\big)?\(.*\\ln t/.test(I.s)) { const f = C(I.s.replace(/\\ln t/g, "u").replace("{t", "{")); return integ(u => f({ u }), Math.log(I.A), Infinity); } return integC(fT(I.s, e), I.A, I.B, l); };
const calc = (id, nom, e) => chaque(id, nom, (t, a) => eg(a, valeur(t.slice(t.lastIndexOf("alcule"))), e));
const nat = (t, S = [], e = {}) => { const I = lireI(t); return converge(fT(I.s, e), I.A, I.B, S); };

/* ---------- 24.1 ---------- */
calc("integrale-infinie", "Une primitive, puis une limite");
chaque("integrale-infinie", "Converge ou diverge ?", (t, a) => (choisi(a) === "Elle converge.") === nat(t) ? "" : "autre nature");
calc("integrale-infinie", "Riemann avec une racine");
const param = (S = []) => (t, a) => { const I = lireI(t.replace(/\{\\alpha\}/g, "{\\alpha}")); return inter(a, al => converge(fT(I.s, { al }), I.A, I.B, S)); };
chaque("integrale-infinie", "Pour quelles valeurs du paramètre ?", param());
calc("integrale-infinie", "Décomposer sans couper");
chaque("integrale-infinie", "Fixer la constante", (t, a) => { const I = lireI(t.slice(t.indexOf("que $\\int"))); return proche(integ(fT(I.s, { c: num(a.valeur) }), I.A, I.B), 1) ? "" : "l'intégrale ne vaut pas 1"; });
chaque("integrale-infinie", "Où s'arrêter ?", (t, a) => { const f = fT(lireI(t).s), [q] = m(t, /10\^\{-(\d)\}/), r = x => integ(f, x, Infinity), x = num(a.valeur); return r(x) <= 10 ** -q * (1 + 1e-9) && r(x - 1) > 10 ** -q * (1 + 1e-9) ? "" : "reste " + r(x); });
const surI = (id, nom, A, B) => chaque(id, nom, (t, a) => coches(a, c => converge(fT(c), A, B)));
surI("integrale-infinie", "Quelles intégrales convergent ?", 2, Infinity);

/* ---------- 24.2 ---------- */
chaque("integrale-intervalle", "Repérer les bornes", (t, a) => { const f = fT(lireI(t).s), I = lireI(t); return coches(a, c => { if (/infty/.test(c)) return I.B === Infinity; const x = num(m(c, /\$(.*)\$/)[0]), y = f(x); return !Number.isFinite(y) || Math.abs(y) > 1e7 || Math.abs(y) > 36 && Math.abs(f(x - 1e-3)) < 8; }); });
calc("integrale-intervalle", "Riemann du côté de zéro");
chaque("integrale-intervalle", "Zéro ou l'infini ?", (t, a) => (choisi(a) === "Elle converge.") === nat(t) ? "" : "autre nature");
chaque("integrale-intervalle", "Des bornes sans danger", (t, a) => coches(a, c => { const f = fT(c), u = f(1e-3), v = f(1e-4), w = f(1e-5); return Math.abs(v - w) < .02 && Math.abs(u - v) < .05 && Math.abs(w) < 5; }));
chaque("integrale-intervalle", "Un paramètre du côté de zéro", (t, a) => { const I = lireI(t); return inter(a, al => { const f = fT(I.s, { al }), g = s => f(I.A + 2 ** -s), p = -Math.log2(Math.abs(f(I.A + 2 ** -21) / f(I.A + 2 ** -20))); return -p < .999; }); });
calc("integrale-intervalle", "Deux bornes, une primitive", 1e-5);
calc("integrale-intervalle", "Un logarithme en zéro");
calc("integrale-intervalle", "Utiliser la parité");

/* ---------- 24.3 ---------- */
chaque("integrales-positives", "Choisir la bonne inégalité", (t, a) => { const f = fT(lireI(t.slice(t.indexOf("prouve"))).s), cv = /"?converge"?/.test(t.slice(t.lastIndexOf("$")) + "") && !/diverge/.test(t.slice(t.lastIndexOf("$"))); if (cv !== converge(f, 1, Infinity)) return "autre nature"; const ok = c => { const [, , op, g] = c.replace(/\$/g, "").match(/^(.*?)(\\leqslant|\\geqslant)(.*)$/) ? [0, 0, RegExp.$2, RegExp.$3] : []; const G = fT(g); for (let x = 1; x < 60; x += .37) if (op === "\\leqslant" ? f(x) > G(x) + 1e-12 : f(x) < G(x) - 1e-12) throw Error("inégalité fausse " + c); const n = g === "0" ? true : converge(G, 1, Infinity); return cv ? op === "\\leqslant" && n : op === "\\geqslant" && !n; }; const b = a.choix.map(ok); return b.filter(Boolean).length === 1 && b[+a.valeur] ? "" : "autre inégalité"; });
const seconde = (id, nom, l) => chaque(id, nom, (t, a) => { const k = Object.keys(l).filter(x => t.includes(x)).sort((x, y) => y.length - x.length)[0]; return k === undefined ? "phrase absente de la seconde liste" : l[k] === +a.valeur || a.choix[+a.valeur][0] + a.choix[+a.valeur].length === l[k] ? "" : "seconde liste : " + l[k]; });
/* Que peut-on conclure ? On essaie des fonctions qui vérifient la condition, et on regarde si leurs intégrales sont toutes de même nature. */
const EX = [t => 1 / t, t => 1 / t / t, t => 1 / (2 * t), t => 1 / (3 * t * t), t => 0, t => 2 / t / t, t => 5 / (t * t + t), t => 1 / (5 * t + 1), t => 1 / ((t + 1) * Math.log(t + 1)), t => 3 / (t * t + 1), t => 1 / Math.sqrt(t + 1), t => Math.exp(-t), t => 1, t => -1, t => -1 / t, t => -1 / t / t, t => Math.sin(t) / t, t => Math.sin(t) / t / t, t => 1 + 1 / t, t => 2 / t, t => -3 / (t * Math.sqrt(t)), t => t, t => 1 / t ** 1.05, t => 1 / t ** 1.2, t => 1 / (t * t + Math.sqrt(t)), t => Math.cos(t) * Math.exp(-t)];
const NC = [1, 0, 1, 0, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0], ABS = [1, 0, 1, 0, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0, 0];      // 1 : diverge ; 1 : non intégrable
const X = [1, 1.5, 2, 3, 5, 8, 13, 40, 200, 3000, 1e9, 1e30, 1e90], pos = f => X.every(x => f(x) >= 0), le = (f, g) => X.every(x => f(x) <= g(x) + 1e-9 * Math.abs(g(x))), lim = (f, l) => { const a = Math.abs(f(1e8) - l), b = Math.abs(f(1e40) - l); return b < .02 || (a > 0 && b < a / 3); };
const conclus = (id, nom, conds, T0 = NC) => chaque(id, nom, (t, a) => { const c = conds.find(([re]) => re.test(t)); if (!c) return "condition non lue"; const n = new Set(EX.map((f, i) => c[1](f, i) ? T0[i] : -1).filter(x => x >= 0)); if (!n.size) return "aucun exemple"; const r = n.size === 2 ? 2 : n.has(0) ? 0 : 1; return [["Elle converge.", "Elle est intégrable."], ["Elle diverge.", "Elle n'est pas intégrable."], ["On ne peut pas conclure."]][r].includes(choisi(a)) ? "" : "nature " + r; });
const ilExiste = p => f => EX.some((g, j) => p(f, g, j));
conclus("integrales-positives", "Que peut-on conclure ?", [[/^\$0\\leqslant f\\leqslant g\$, et \$\\int_1\^\{\+\\infty\}g\$ converge/, ilExiste((f, g, j) => pos(f) && le(f, g) && !NC[j])], [/^\$0\\leqslant g\\leqslant f\$, et \$\\int_1\^\{\+\\infty\}g\$ diverge/, ilExiste((f, g, j) => pos(g) && le(g, f) && NC[j])], [/^\$0\\leqslant f\\leqslant g\$, et .*diverge\./, ilExiste((f, g, j) => pos(f) && le(f, g) && NC[j])], [/^\$0\\leqslant g\\leqslant f\$, et .*converge\./, ilExiste((f, g, j) => pos(g) && le(g, f) && !NC[j])], [/leqslant100/, (f, i) => pos(f) && !NC[i]], [/sim\s*\\frac\{5\}\{t\^2\}/, f => pos(f) && lim(t => t * t * f(t) / 5, 1)], [/sim\s*\\frac\{1\}\{5t\}/, f => pos(f) && lim(t => 5 * t * f(t), 1)], [/\$t\\,f\(t\)\\to0/, f => pos(f) && lim(t => t * f(t), 0)], [/t\^2f\(t\)\\to3/, f => pos(f) && lim(t => t * t * f(t), 3)], [/sqrt t\\,f\(t\)\\to1/, f => pos(f) && lim(t => Math.sqrt(t) * f(t), 1)]]);
const alph = (id, nom, b) => chaque(id, nom, (t, a) => { const v = num(a.valeur), f = fT(m(t, /f\(t\)=(.*?)\$\. En/)[0]), p = expo(f, b); return Math.abs(p - v) < .03 ? "" : "exposant " + p; });
alph("integrales-positives", "L'exposant en l'infini", Infinity); alph("integrales-positives", "L'exposant en zéro", 0);
surI("integrales-positives", "Convergentes en l'infini", 2, Infinity); surI("integrales-positives", "Convergentes en zéro", 0, 1);
chaque("integrales-positives", "Majorer la valeur", (t, a) => { const [f, g, A] = m(t, /On majore \$(.*?)\$ par \$(.*?)\$ sur \$\[(\d+)/), F = fT(f), G = fT(g); for (let x = +A; x < 90; x += .31) if (F(x) > G(x) + 1e-12) return "majoration fausse"; return eg(a, integ(G, +A, Infinity)); });

/* ---------- 24.4 ---------- */
const module2 = c => { const z = c.replace(/\$/g, ""); if (z === "e^{it}") return "1"; return z.replace("e^{it}", "1").replace("e^{(-1+3i)t}", "e^{-t}").replace("e^{(1+i)t}", "e^t"); };
chaque("fonctions-integrables", "Intégrables ou pas ?", (t, a) => coches(a, c => bon(fT(module2(c)), Infinity)));
conclus("fonctions-integrables", "Que peut-on conclure ?", [[/\|f\|\$ converge/, (f, i) => !ABS[i]], [/f\$ est négative et/, (f, i) => X.every(x => f(x) <= 0) && ABS[i]], [/\|f\|\$ diverge/, (f, i) => ABS[i]], [/\|f\(t\)\|\\leqslant\\frac\{1\}\{t\^2\}/, f => X.every(x => Math.abs(f(x)) <= (1 + 1e-9) / x / x)], [/\|f\(t\)\|\\leqslant\\frac1t/, f => X.every(x => Math.abs(f(x)) <= (1 + 1e-9) / x)], [/est bornée/, f => X.every(x => Math.abs(f(x)) < 10)], [/f=gh/, ilExiste((f, g, j) => !ABS[j] && g(2) && X.every(x => Math.abs(f(x)) <= 5 * Math.abs(g(x)) + 1e-300))], [/geqslant1\$ pour tout/, f => X.every(x => Math.abs(f(x)) >= 1)], [/f=g\+h/, (f, i) => !ABS[i]]]);
chaque("fonctions-integrables", "Une exponentielle complexe", (t, a) => { const [c, p, q] = m(t.replace(/\^\{\+\\infty\}/, "^{I}"), /\^\{I\}(\d*)e\^\{\(-(\d+)([+-]\d*)i\)t\}/), k = +(c || 1), b = q === "+" ? 1 : q === "-" ? -1 : +q, R = integ(x => k * Math.exp(-p * x) * Math.cos(b * x), 0, Infinity), J = integ(x => k * Math.exp(-p * x) * Math.sin(b * x), 0, Infinity), v = a.valeur, z = v.match(/^(-?(?:\\frac\{\d+\}\{\d+\}|\d+))([+-])(\\frac\{\d+\}\{\d+\}|\d*)i$/); return z && proche(num(z[1]), R, 1e-5) && proche((z[2] === "-" ? -1 : 1) * (z[3] ? num(z[3]) : 1), J, 1e-5) ? "" : `trouvé ${R} ${J}`; });
chaque("fonctions-integrables", "Quel majorant ?", (t, a) => { const f = m(t, /f\(t\)=(.*?)\$\. En/)[0], A = +m(t, /\\int_\{(\d)\}/)[0]; let s; const z = f.match(/^\\frac\{(\d+)\\sin t-(\d+)\\cos t\}(.*)$/); if (z) s = `\\frac{${+z[1] + +z[2]}}${z[3]}`; else s = f.replace(/\\sin\(\d+t\)/, "").replace("\\,e^{it}", ""); return eg(a, integ(fT(s), A, Infinity)); });
calc("fonctions-integrables", "Exponentielle et oscillation", 1e-5);
chaque("fonctions-integrables", "Avec et sans valeur absolue", (t, a) => eg(a, valeur(t, {}, [+(t.match(/t-(\d+)/) || [0, 0])[1]])));
chaque("fonctions-integrables", "La meilleure constante", (t, a) => { const I = lireI(t), g = la => integ(fT(I.s, { la }), 0, Infinity), v = num(a.valeur); return g(v) < g(v - .05) && g(v) < g(v + .05) ? "" : "pas le minimum"; });

/* ---------- 24.5 ---------- */
chaque("etudier-integrabilite", "Où est-elle intégrable ?", (t, a) => { const f = fT(m(t, /f\(t\)=(.*?)\$ sur/)[0]), z = bon(f, 0, 1), y = bon(f, Infinity); return choisi(a) === (z ? y ? "En $0$ et en $+\\infty$" : "En $0$ seulement" : y ? "En $+\\infty$ seulement" : "Ni en $0$, ni en $+\\infty$") ? "" : `trouvé ${z} ${y}`; });
chaque("etudier-integrabilite", "Quel exposant choisir ?", (t, a) => { const [s, b] = m(t, /f\(t\)=(.*?)\$ est intégrable en \$(.*?)\$/), f = fT(s), inf = b !== "0"; const ok = c => { const al = num(c.replace(/\$/g, "")), g = k => Math.abs((inf ? 2 ** k : 2 ** -k) ** al * f(inf ? 2 ** k : 2 ** -k)); return (inf ? al > 1 : al < 1) && g(200) < 1e-3; }; const l = a.choix.map(ok); return l.filter(Boolean).length === 1 && l[+a.valeur] ? "" : "autre exposant"; });
conclus("etudier-integrabilite", "Que peut-on conclure ?", [[/=O\\Big\(\\frac\{1\}\{t\^2\}/, f => Math.abs(f(1e6)) * 1e12 < 100 && Math.abs(f(1e9)) * 1e18 < 100], [/=o\\Big\(\\frac1t/, f => lim(t => t * f(t), 0)], [/sim\s*-\\frac\{3\}\{t\\sqrt t\}/, f => lim(t => t * Math.sqrt(t) * f(t), -3)], [/sim\s*\\frac\{\\sin t\}\{t\^2\}/, (f, i) => i === 17], [/t\\,f\(t\)\\to2/, f => lim(t => t * f(t), 2)], [/\$t\\,f\(t\)\\to0/, f => lim(t => t * f(t), 0)], [/t\^\{1\{,\}1\}/, f => lim(t => t ** 1.1 * f(t), 0)], [/=O\(e\^\{-t\}\)/, f => [20, 40, 80].every(x => Math.abs(f(x)) < 10 * Math.exp(-x))], [/^\$f\(t\)\\to1/, f => lim(f, 1)], [/sqrt t\\,f\(t\)\\to0/, f => lim(t => Math.sqrt(t) * f(t), 0)]], ABS);
const param2 = (t, a) => { const f = m(t, /f:t\\mapsto\s?(.*?)\$ est-elle/)[0]; return inter(a, al => { const g = fT(f, { al }); return bon(g, 0, 1) && bon(g, Infinity); }); };
chaque("etudier-integrabilite", "Une seule borne à régler", param2); chaque("etudier-integrabilite", "Deux bornes, deux conditions", param2);
chaque("etudier-integrabilite", "Développer pour comparer", (t, a) => { const f = fT(m(t, /f\(t\)=(.*?)\$\. En/)[0]), [k, al] = a.valeur.split(";").map(x => num(x)), q = x => x ** al * f(x), v = 2 * q(400) - q(200); return Math.abs(v - k) < .012 * Math.max(1, k) ? "" : "trouvé k = " + v; });
surI("etudier-integrabilite", "Intégrables sur tout l'intervalle", 0, Infinity);

/* ---------- 24.6 ---------- */
calc("ipp-generalisee", "Des factorielles");
const crochet = (s, A, B) => { const f = fT(s), v = (x, c) => { if (x === Infinity) { const u = f(1e6), w = f(1e7); return Math.abs(w) < 1e-4 ? 0 : w; } const y = f(x); return Number.isFinite(y) ? y : f(x + c * 1e-9); }; return v(B, -1) - v(A, 1); };
chaque("ipp-generalisee", "Calculer un crochet", (t, a) => { const [f, A, B] = m(t, /crochet \$\\Big\[(.*)\\Big\]_\{(.*?)\}\^\{(.*?)\}\$/); const v = crochet(f, borne(A), borne(B)); return Math.abs(v - num(a.valeur)) < 1e-4 * Math.max(1, Math.abs(v)) ? "" : "trouvé " + v; });
chaque("ipp-generalisee", "Quelle primitive choisir ?", (t, a) => { const I = lireI(t), g = fT(m(t, /en primitivant \$(.*?)\$/)[0]), f = fT(I.s), v = x => f(x) / g(x), fini = u => { const p = (c, k) => { const x = c === Infinity ? 10 ** k : c === I.A ? c + 10 ** -k : c - 10 ** -k; return u(x) * v(x); }; return [I.A, I.B].every(c => Math.abs(p(c, 7) - p(c, 5)) < .01); }, prim = u => [.2, .5, .8].every(x => Math.abs((u(x + 1e-5) - u(x - 1e-5)) / 2e-5 - g(x)) < 1e-5); const l = a.choix.map(c => { const u = fT(c); return prim(u) && fini(u); }); return l.filter(Boolean).length === 1 && l[+a.valeur] ? "" : "autre primitive"; });
calc("ipp-generalisee", "Un logarithme et une puissance"); calc("ipp-generalisee", "Puissances et logarithme en zéro"); calc("ipp-generalisee", "Une exponentielle plus rapide"); calc("ipp-generalisee", "Des classiques par parties", 1e-5);
chaque("ipp-generalisee", "Une relation de récurrence", (t, a) => { const I = lireI(t), d = +m(t, /I_\{n\+(\d)\}=c_n/)[0], J = n => integ(fT(I.s, { n }), I.A, I.B); return [1, 2, 3, 4].every(n => proche(J(n + d), num(a.valeur, { n }) * J(n), 1e-5)) ? "" : "relation fausse"; });

/* ---------- 24.7 ---------- */
chaque("changement-generalise", "Réécrire une intégrale", (t, a) => { const v = valeur(t), l = a.choix.map(c => { const I = lireI(c), f = C(I.s); const w = integ(u => f({ u }), I.A, I.B); return proche(w, v, 1e-5); }); return l.filter(Boolean).length === 1 && l[+a.valeur] ? "" : "autre intégrale, départ " + v; });
/* Changer d'échelle : on remplace f par deux fonctions d'intégrale connue. */
chaque("changement-generalise", "Changer d'échelle", (t, a) => { const I0 = +m(t, /=(\d+)\$\. Calcule/)[0], J = lireI(t.slice(t.indexOf("Calcule"))); return [[u => I0 * Math.exp(-u), "e"], [u => 2 * I0 / Math.PI / (1 + u * u), "a"]].every(([F]) => { const p = J.s.match(/^(.*?)f(?:\\Big)?\((.*?)(?:\\Big)?\)(.*)$/), d = J.s.match(/^\\frac\{f\(\\sqrt t\)\}\{\\sqrt t\}$/); const g = d ? x => F(Math.sqrt(x)) / Math.sqrt(x) : x => (p[1] ? fT(p[1])(x) : 1) * F(fT(p[2])(x)); return proche(integ(g, J.A, J.B), num(a.valeur), 1e-5); }) ? "" : "échelle fausse"; });
calc("changement-generalise", "Faire disparaître une racine", 1e-5); calc("changement-generalise", "Exponentielle ou logarithme", 1e-5);
chaque("changement-generalise", "Ramener l'infini en zéro", (t, a) => { const f = fT(lireI(t).s); return [.15, .3, .55, .8, .95].every(x => proche(f(1 / x) / x / x, num(a.valeur, { x }), 1e-9)) ? "" : "autre fonction"; });
calc("changement-generalise", "Quand l'intégrale revient", 1e-5);
chaque("changement-generalise", "Des changements permis", (t, a) => coches(a, c => { const [s, A, B] = m(c.replace(/\\Big/g, ""), /varphi\(t\)=(.*?)\$, de \$(.*?)\$ sur/).concat(""), I = /mathbb/.test(A) ? [-6, 6] : (() => { const [u, v] = m(A, /^\](.*?)\\,;\\,(.*?)\[$/); return [borne(u), Math.min(borne(v), 40)]; })(), f = fT(s), P = Array.from({ length: 400 }, (_, k) => f(I[0] + (I[1] - I[0]) * (k + .5) / 400)), D = P.slice(1).map((y, k) => Math.sign(y - P[k])); return D.every(x => x === D[0] && x !== 0); }));

/* ---------- 24.8 ---------- */
["Un coefficient dans l'exposant", "Compléter le carré", "Polynôme et courbe en cloche", "Puissances paires", "Puissances impaires", "Gauss déguisée"].forEach(n => calc("integrale-gauss", n, 1e-5));
chaque("integrale-gauss", "La constante de la loi normale", (t, a) => proche(integ(fT(lireI(t).s, { c: num(a.valeur) }), -Infinity, Infinity), 1, 1e-5) ? "" : "l'intégrale ne vaut pas 1");
calc("integrale-gauss", "Autour du logarithme du sinus", 1e-5);

/* ---------- 24.9 ---------- */
chaque("integration-comparaisons", "Reste ou intégrale partielle ?", (t, a) => { const g = fT(m(t, /f\(t\)\\sim\s?(.*?)\$ en/)[0]), c = choisi(a); return (bon(g, Infinity) ? /^\$\\int_x\^\{\+\\infty\}f/ : /^\$\\int_2\^xf.*\\sim/).test(c) ? "" : "autre relation"; });
const quotient = (nom, X0, tol) => chaque("integration-comparaisons", nom, (t, a) => { const I = lireI(t), f = fT(I.s), v = x => integ(f, I.A === "x" ? x : I.A, I.B === "x" ? x : I.B), q = x => v(x) / num(a.valeur, { x }), l = X0(I.s, a).map(q); const d = l.map(y => Math.abs(y - 1)); return d[d.length - 1] < tol || (d[2] < d[1] && d[1] < d[0] && Math.abs(l[2] - 1) < .2 && Math.log(d[0] / d[2]) > .25) ? "" : "quotients " + l.map(y => y.toFixed(4)).join(" "); });
quotient("Équivalent d'un reste", () => [50, 200, 1000], .02); 
/* Pour une intégrale qui tend vers l'infini, on compare les accroissements : la constante d'intégration disparaît. */
chaque("integration-comparaisons", "Équivalent d'une intégrale partielle", (t, a) => { const I = lireI(t), f = fT(I.s), v = x => num(a.valeur, { x }), q = integ(f, 1e6, 1e9) / (v(1e9) - v(1e6)); return Math.abs(q - 1) < .003 ? "" : "quotient " + q; });
quotient("Par parties, puis négliger", s => /e\^/.test(s) ? (/t\^2\}/.test(s) && !/frac/.test(s) ? [3, 5, 9] : [30, 60, 120]) : [1e3, 1e8, 1e20], .02);
quotient("Du côté de zéro", s => /ln\(1/.test(s) ? [.1, .03, .01] : [1e-3, 1e-5, 1e-9], .02);
chaque("integration-comparaisons", "Que peut-on conclure ?", (t, a) => { const c = choisi(a), [x] = m(t, /et \$(.*?)\$ en/); return ({ "f(t)\\to0": "o(x)", "f(t)\\to3": "3x", "t^2f(t)\\to0": "frac1x", "t\\,f(t)\\to0": "\\ln x" })[x] && c.includes(({ "f(t)\\to0": "o(x)", "f(t)\\to3": "3x", "t^2f(t)\\to0": "frac1x", "t\\,f(t)\\to0": "\\ln x" })[x]) ? "" : "seconde liste"; });
chaque("integration-comparaisons", "Des relations justes", (t, a) => coches(a, c => { const s = c.replace(/^\$|\$$/g, ""), k = s.search(/=o|\\sim/), petit = s[k] === "=", I = lireI(s.slice(0, k)), d = s.slice(k).replace(/^=o|^\\sim/, "").replace(/\\[bB]ig/g, ""), v = (J, x) => integ(fT(J.s), J.A === "x" ? x : J.A, J.B === "x" ? x : J.B), D = /int/.test(d) ? (J => x => v(J, x))(lireI(d)) : x => num(d, { x }), P = /e\^/.test(s) ? [4, 8, 16] : [1e2, 1e8, 1e25], sn = /sin t/.test(s), r = P.map(x => (sn ? .62 : v(I, x)) / D(x)); return petit ? Math.abs(r[2]) < .1 && Math.abs(r[2]) < .6 * Math.abs(r[0]) : Math.abs(r[2] - 1) < .02; }));

/* ---------- Problème ---------- */
const dit = (c, v, e, n) => { if (!proche(v, e, n || 1e-3)) { ko++; console.log("ECART problème", c, v, e); } }; faits += 9;
{ const Cn = 179, mm = .99, D = 2026.87, P = t => Cn / (D - t) ** mm, k = mm / Cn ** (1 / mm), al = 1 + 1 / mm;
  dit("équation", (P(1950 + 1e-3) - P(1950 - 1e-3)) / 2e-3, k * P(1950) ** al, 1e-6); dit("alpha", al, 2.0101, 1e-3); dit("4^0,99", 4 ** .99, 3.945, 2e-4); dit("milliards", Math.round(P(D - 4)), 45);
  dit("heures", (Cn / 149000) ** (1 / mm) * 365.25 * 24, 9.84, .01); dit("raison", 2 ** (-1 / mm), .497, 2e-3); dit("temps total", integ(y => 1 / (k * y ** al), P(1960), Infinity), D - 1960, 1e-6); dit("an 2000", P(2000), 6.9, .01);
  const jour = Math.round((new Date(Date.UTC(2026, 10, 13)) - new Date(Date.UTC(2026, 0, 0))) / 864e5); dit("jour", jour, 317); if (new Date(Date.UTC(2026, 10, 13)).getUTCDay() !== 5 || Math.abs(jour / 365 - .87) > .003) { ko++; console.log("ECART date"); }
  const a = .7, K = 5, N0 = 1.2, x = 3.3, G = integ(y => 1 / (a * y * (1 - y / K)), N0, x); dit("logistique", G, Math.log(x * (K - N0) / (N0 * (K - x))) / a, 1e-8); dit("logistique N", K / (1 + (K - N0) / N0 * Math.exp(-a * G)), x, 1e-8); dit("ln carré", integ(y => 1 / (y * Math.log(y) ** 2), Math.E, 1e12), 1 - 1 / Math.log(1e12), 1e-5); }
/* ---------- Valeurs annoncées dans les fiches et les exercices à rédiger ---------- */
{ const V = [["dt/(t²-1)", integ(t => 1 / (t * t - 1), 2, Infinity), Math.log(3) / 2], ["ln(1+1/t²)", integ(t => Math.log(1 + 1 / t / t), 0, Infinity), Math.PI], ["e^-√t", integ(t => Math.exp(-Math.sqrt(t)), 0, Infinity), 2], ["e^-∛t", integ(t => Math.exp(-Math.cbrt(t)), 0, Infinity), 6], ["1/(1+t⁴)", integ(t => 1 / (1 + t ** 4), 0, Infinity), Math.PI / 2 / Math.SQRT2], ["Frullani", integ(t => (Math.exp(-2 * t) - Math.exp(-3 * t)) / t, 0, Infinity), Math.log(1.5)], ["(s²-s)/ln s", integ(s => (s * s - s) / Math.log(s), 0, 1), Math.log(1.5)], ["bêta", integ(t => t ** 3 * (1 - t) ** 2, 0, 1), 6 * 2 / 720], ["G2", integ(t => t ** 4 * Math.exp(-t * t), 0, Infinity), 3 * Math.sqrt(Math.PI) / 8], ["arctan √t", integ(t => 1 / Math.sqrt(t) / (1 + t), 0, Infinity), Math.PI], ["pendule", Math.SQRT2 * integ(t => 1 / Math.sqrt(4 - t * t), 0, 2), Math.PI / Math.SQRT2], ["cuve", integ(y => 1 / Math.sqrt(y), 0, 4), 4], ["1-cos", integ(t => t < 1e-4 ? .5 : (1 - Math.cos(t)) / t / t, 0, 400), Math.PI / 2 - 1 / 400]];
  V.forEach(([n, v, e]) => { faits++; if (!proche(v, e, n === "1-cos" ? 1e-3 : 1e-5)) { ko++; console.log("ECART fiche", n, v, e); } });
  const Q3 = integ(t => Math.exp(-t * t), 3, Infinity); if (!(Q3 > 1.94e-5 && Q3 < 2.06e-5)) { ko++; console.log("ECART Q(3)", Q3); }
  const L = integ(t => 1 / Math.log(t), 2, 1e6); if (Math.abs(L - 78627) > 1.5) { ko++; console.log("ECART Li", L); } if (Math.abs(1e6 / Math.log(1e6) - 72382) > 1 || Math.abs(1e6 / Math.log(1e6) ** 2 - 5239) > 1) { ko++; console.log("ECART x/ln x"); } }

const tous = Object.entries(E).flatMap(([id, e]) => e.exos.map(x => id + "|" + x.nom)), relus = tous.filter(x => !faitsNoms.has(x.replace("|", "")));
if (FAUX) { const non = [...faitsNoms].filter(x => !reperes.has(x)); console.log(`Réponses faussées : ${reperes.size} exercices sur ${faitsNoms.size} repérés.`, non.join(" ; ")); }
else console.log(`${faits} calculs, ${ko} écart(s). Exercices recalculés : ${faitsNoms.size}. Relus seulement : ${relus.length} (${relus.map(x => x.split("|")[1]).join(", ")}).`);
process.exitCode = ko && !FAUX ? 1 : 0;
