/* Contrôle indépendant du chapitre 19 : on lit la fonction dans l'énoncé, on la compile, puis on la mesure. Les dérivées partielles sont des taux
   d'accroissement, les points critiques viennent de la méthode de Newton lancée de tout un quadrillage, les extremums et les pentes maximales d'un
   balayage. Usage : node tests/numerique-deux-variables.js 100 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "exos-asymptotique.js", "exos-espaces.js", "exos-determinants.js", "exos-integration.js", "exos-denombrement.js", "exos-probabilites.js", "exos-prehilbertiens.js", "exos-series.js", "exos-deux-variables.js", "problemes-deux-variables.js"].map(src).join("\n") + ";return{Alea,E:EXOS_DEUX_VARIABLES,PB:PROBLEMES_DEUX_VARIABLES}")();
const N = +process.argv[2] || 100; let ko = 0, faits = 0; const faitsNoms = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };
const S = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => a + k);

/* ---------- Nombres réels (number) ou complexes ([a, b]) ---------- */
const R = x => typeof x === "number", cx = x => R(x) ? [x, 0] : x, net = z => z[1] === 0 ? z[0] : z;
const add = (x, y) => R(x) && R(y) ? x + y : net(cx(x).map((a, i) => a + cx(y)[i])), neg = x => R(x) ? -x : x.map(a => -a);
const mul = (x, y) => { if (R(x) && R(y)) return x * y; const [a, b] = cx(x), [c, d] = cx(y); return net([a * c - b * d, a * d + b * c]); };
const mod = x => R(x) ? Math.abs(x) : Math.hypot(...x), inv = x => { if (R(x)) return 1 / x; const d = x[0] ** 2 + x[1] ** 2; return [x[0] / d, -x[1] / d]; };
const expo = x => { if (R(x)) return Math.exp(x); const r = Math.exp(x[0]); return [r * Math.cos(x[1]), r * Math.sin(x[1])]; };
const puis = (x, y) => { if (R(x) && R(y)) return x ** y; if (!R(y)) throw Error("exposant complexe"); if (Number.isInteger(y) && Math.abs(y) < 60) { let p = 1; for (let k = 0; k < Math.abs(y); k++) p = mul(p, x); return y < 0 ? inv(p) : p; } const r = mod(x) ** y, t = Math.atan2(x[1], x[0]) * y; return [r * Math.cos(t), r * Math.sin(t)]; };
const facto = n => { if (n > 170) return Infinity; let p = 1; for (let k = 2; k <= n; k++) p *= k; return p; };
const proche = (x, y, e = 1e-8) => mod(add(x, neg(y))) <= e * Math.max(1, mod(x), mod(y));

/* ---------- Compilateur LaTeX → fonction de { n, p, q, k, a, x, u, v, α } ---------- */
const memo = new Map(), C = s => { if (!memo.has(s)) memo.set(s, compile(s)); return memo.get(s); };
function compile(s) {
  const L = s.replace(/\$|\\(?:left|right|[bB]ig)(?![a-z])|\\[,;!]|\s(?=[^a-z])/g, "").replace(/\{,\}/g, ".").match(/\\[a-z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+()[\]{}^!|,]/g); let i = 0, barre = 0;
  const F = { ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan, arctan: Math.atan };
  const attend = c => { if (L[i++] !== c) throw Error("lecture de " + s); };
  const arg = () => { if (L[i] === "{") { i++; const f = somme(); attend("}"); return f; } if (/^\d\d/.test(L[i] || "")) { const t = L[i]; L.splice(i, 1, t[0], t.slice(1)); } return base(); };
  const fin = () => i >= L.length || /^[-+)\]},]$/.test(L[i]) || (L[i] === "|" && barre);
  const base = () => {
    const t = L[i++]; if (t === undefined) throw Error("lecture de " + s);
    if (/^\d/.test(t)) return () => +t; if (t === "e") return () => Math.E; if (t === "i") return () => [0, 1]; if (t === "\\pi") return () => Math.PI; if (t === "\\theta") return e => e.th;
    if (/^[a-z]$/.test(t)) return e => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return e[t]; };
    if (t === "\\frac") { const a = arg(), b = arg(); return e => mul(a(e), inv(b(e))); }
    if (t === "\\sqrt") { let r = () => 2; if (L[i] === "[") { i++; r = somme(); attend("]"); } const a = arg(); return e => a(e) ** (1 / r(e)); }
    if (t === "\\max") { attend("("); const a = somme(); attend(","); const b = somme(); attend(")"); return e => Math.max(a(e), b(e)); }
    if (F[t.slice(1)]) { if (L[i] === "^") { i++; const p = arg(), a = facteur(), f = F[t.slice(1)]; return e => f(a(e)) ** p(e); } const a = facteur(), f = F[t.slice(1)]; return e => { const x = a(e); if (!R(x)) throw Error("argument complexe"); return f(x); }; }
    if (t === "(") { const b = barre; barre = 0; const f = somme(); barre = b; attend(")"); return f; } if (t === "|") { barre++; const f = somme(); barre--; attend("|"); return e => mod(f(e)); }
    throw Error("symbole " + t + " dans " + s);
  };
  const facteur = () => { const exp = L[i] === "e"; let b = base(); for (;;) { if (L[i] === "!") { i++; const c = b; b = e => facto(c(e)); } else if (L[i] === "^") { i++; const c = b, x = arg(); b = exp ? e => expo(x(e)) : e => puis(c(e), x(e)); } else return b; } };
  const terme = () => { let f = facteur(); while (!fin()) { if (L[i] === "\\times") i++; const a = f, b = facteur(); f = e => mul(a(e), b(e)); } return f; };
  const somme = () => { let s0 = 1; if (L[i] === "-" || L[i] === "+") s0 = L[i++] === "-" ? -1 : 1; let f = terme(); if (s0 < 0) { const a = f; f = e => neg(a(e)); } while (L[i] === "+" || L[i] === "-") { const o = L[i++], a = f, b = terme(); f = o === "+" ? e => add(a(e), b(e)) : e => add(a(e), neg(b(e))); } return f; };
  const f = somme(); if (i < L.length) throw Error("reste non lu dans " + s); return f;
}
const num = s => C(String(s))({}), suite = (s, env = {}) => { const f = C(s); return n => f({ ...env, n }); };
const eg = (a, v, e) => proche(num(a.valeur), v, e) ? "" : "trouvé " + v, egL = (a, L) => { const l = String(a.valeur).split(";").map(num); return l.length === L.length && l.every((x, i) => proche(x, L[i])) ? "" : "trouvé " + L.join(";"); };
const choisi = a => a.choix[+a.valeur];

const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; try { r = f(q.enonce.replace(/(\d)\\,(?=\d{3}(?!\d))/g, "$1"), q.attendu, q); } catch (x) { r = x.message; } if (r) { ko++; console.log("ECART", id, nom, k, r, "| attendu", JSON.stringify(q.attendu.valeur), "|", q.enonce.slice(0, 260)); return; } } };
const cochees = (id, nom, juge) => chaque(id, nom, (t, a) => { const l = a.choix.map((c, i) => juge(c, t) ? i : -1).filter(i => i >= 0).join(";"); return l === String(a.valeur) ? "" : "trouvé " + l; });

/* ---------- Mesures ---------- */
const fn2 = s => { const f = C(s); return (x, y) => f({ x, y }); }, lue = t => fn2(m(t, /f\(x,y\)=(.*?)\$/)[0]);
const PT = [[.7, 1.3], [1.2, .6], [2.1, .4], [.3, 2.2], [1.6, 1.9]], PTS = [...PT, [-.8, .9], [-1.3, -1.7], [1.2, -.6]];
const dx = (F, x, y, h = 1e-4) => (8 * (F(x + h, y) - F(x - h, y)) - (F(x + 2 * h, y) - F(x - 2 * h, y))) / 12 / h, dy = (F, x, y, h = 1e-4) => (8 * (F(x, y + h) - F(x, y - h)) - (F(x, y + 2 * h) - F(x, y - 2 * h))) / 12 / h, gr = (F, [x, y]) => [dx(F, x, y), dy(F, x, y)];
const der = (g, t, h = 1e-4) => (8 * (g(t + h) - g(t - h)) - (g(t + 2 * h) - g(t - 2 * h))) / 12 / h, dot = (a, b) => a[0] * b[0] + a[1] * b[1], vec = s => s.replace(/[()$\s]|\\,/g, "").split(",").map(num), T1 = 1e-6;
const memes = (a, G, P = PTS, L = ["x", "y"]) => { const f = C(String(a.valeur)); for (const [p, q] of P) { const v = f({ [L[0]]: p, [L[1]]: q }), w = G(p, q); if (!proche(v, w, 1e-5)) return `en (${p}, ${q}) : ${v} et ${w}`; } return ""; };
const couple = (a, L) => egL2(a, L), egL2 = (a, L) => { const l = String(a.valeur).split(";").map(num); return l.every((x, i) => proche(x, L[i], T1)) ? "" : "trouvé " + L.join(";"); }, val2 = a => String(a.valeur).split(";").map(num);
const point = (t, re = /\((-?\d+),(-?\d+)\)/) => m(t, re).map(Number);
/* Dérivées secondes d'un polynôme du second degré, son point critique et sa valeur. */
const quad = F => { const A = F(1, 0) + F(-1, 0) - 2 * F(0, 0), Cc = F(0, 1) + F(0, -1) - 2 * F(0, 0), B = (F(1, 1) - F(1, -1) - F(-1, 1) + F(-1, -1)) / 4, g = [(F(1, 0) - F(-1, 0)) / 2, (F(0, 1) - F(0, -1)) / 2], D = A * Cc - B * B, p = D ? [(-g[0] * Cc + g[1] * B) / D, (-g[1] * A + g[0] * B) / D] : null; return { A, B, C: Cc, D, p, v: p && F(...p) }; };
/* Points où le gradient s'annule : Newton, lancé de tout un quadrillage. */
const critiques = F => { const L = []; for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { let p = [a + .013, b - .021]; for (let k = 0; k < 60; k++) { const g = gr(F, p), h = 1e-3, H = [[0, 0], [0, 0]]; [[h, 0], [0, h]].forEach((e, j) => { const u = gr(F, [p[0] + e[0], p[1] + e[1]]), v = gr(F, [p[0] - e[0], p[1] - e[1]]); H[0][j] = (u[0] - v[0]) / 2 / h; H[1][j] = (u[1] - v[1]) / 2 / h; }); const D = H[0][0] * H[1][1] - H[0][1] * H[1][0]; if (Math.abs(D) < 1e-9) { p = [NaN, NaN]; break; } p = [p[0] - (g[0] * H[1][1] - g[1] * H[0][1]) / D, p[1] - (g[1] * H[0][0] - g[0] * H[1][0]) / D]; } if (p.every(Number.isFinite) && Math.hypot(...gr(F, p)) < 1e-6 && !L.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-3)) L.push(p); } return L; };
/* Signes pris par G autour de (0,0), sur des droites et des courbes y = c·t^p. */
const signes = (G, T = [.02, .01]) => { let p = false, n = false; const voir = v => { if (v > 1e-13) p = true; if (v < -1e-13) n = true; }; for (const t0 of T) for (const t of [t0, -t0]) { for (const c of [0, 1, -1, 2, -2, .5, -.5, 1.5, -1.5, 3, -3, .4, -.4, .75, -.75]) for (const e of [1, 2]) { voir(G(t, c * Math.abs(t) ** e * (e === 1 ? Math.sign(t) : 1))); voir(G(c * Math.abs(t) ** e * (e === 1 ? Math.sign(t) : 1), t)); } for (let k = 0; k < 360; k++) voir(G(t0 * Math.cos(k * Math.PI / 180), t0 * Math.sin(k * Math.PI / 180))); } return p && n ? "deux" : p ? "plus" : n ? "moins" : "nul"; };
const borne = x => typeof x === "number" ? x : x.n / x.d;
const inter = (a, bon) => { const v = a.valeur, A = borne(v.a), B = borne(v.b), dans = x => (v.ao ? x > A : x >= A) && (v.bo ? x < B : x <= B), P = [A, B].filter(Number.isFinite).flatMap(x => [x - 1, x - .25, x, x + .25, x + 1]), r = P.find(x => dans(x) !== bon(x)); return r === undefined ? "" : "désaccord en " + r; };
const quelle = t => m(t, /Calcule \$\\frac\{\\partial [fg]\}\{\\partial (\w)\}/)[0];

/* 19.1 */
chaque("surfaces-niveaux", "Calculer une altitude", (t, a) => eg(a, lue(t)(...point(t))));
chaque("surfaces-niveaux", "Reconnaître une surface", (t, a) => { const q = quad(fn2(m(t, /z=(.*?)\$/)[0])), k = !q.A && !q.B && !q.C ? "un plan" : q.D < 0 ? "une selle" : q.D === 0 ? "une gouttière" : q.A > 0 ? "un bol, ouvert vers le haut" : "un bol renversé"; return choisi(a) === k ? "" : k; });
chaque("surfaces-niveaux", "Reconnaître une ligne de niveau", (t, a) => { const F = lue(t), k = +m(t, /ligne de niveau \$(-?\d+)\$/)[0], q = quad(F); let r; if (!q.A && !q.B && !q.C) r = "une seule droite"; else if (q.D < 0) r = q.v === k ? "deux droites sécantes" : "hyperbole"; else if (q.D > 0) r = Math.sign(k - q.v) * Math.sign(q.A) > 0 ? "un cercle" : k === q.v ? "un seul point" : "l'ensemble vide"; else r = (k - F(0, 0)) * (q.A + q.C) > 0 ? "deux droites parallèles" : "autre"; return choisi(a) === r ? "" : r; });
chaque("surfaces-niveaux", "Un cercle de niveau", (t, a) => { const q = quad(lue(t)), k = +m(t, /ligne de niveau \$(-?\d+)\$/)[0]; return /centre/.test(t) ? couple(a, q.p) : eg(a, Math.sqrt((k - q.v) / (q.A / 2))); });
chaque("surfaces-niveaux", "Quelles altitudes sont atteintes ?", (t, a) => { const F = lue(t), V = []; for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) V.push(F(x, y)); for (const R of [5, 10, 18]) V.push(F(R, 0)); if (!/e\^/.test(t)) V.push(F(1e6, 0)); const lo = Math.min(...V), hi = Math.max(...V); return inter(a, k => k >= lo && k <= hi); });
chaque("surfaces-niveaux", "Où la fonction est-elle définie ?", (t, a) => {
  const s = m(t, /f\(x,y\)=(.*?)\$ est/)[0], F = fn2(s), D = (x, y) => Number.isFinite(F(x, y)), G = []; for (let x = -12; x <= 12; x++) for (let y = -12; y <= 12; y++) G.push([x, y], [x + .37, y + .11]); const non = G.filter(p => !D(...p)); let r;
  if (!non.length) r = "le plan tout entier"; else if (non.length === 1) r = "le plan privé d'un point"; else if (non.length < 40) r = "le plan privé d'une droite";
  else if ([[99, 0], [-99, 0], [0, 99], [0, -99], [70, 70], [-70, 70]].every(p => !D(...p))) { let R = 0; while (D(R + 1, 0)) R++; r = D(R + 1e-6, 0) ? "un disque, sans son bord" : "un disque, avec son bord"; } else { const I = m(s, /(?:\\ln\(|\\sqrt\{)(.*)[)}]$/)[0]; r = Number.isFinite(C(s.replace(I, "x"))({ x: 0 })) ? "un demi-plan, avec son bord" : "un demi-plan, sans son bord"; }
  return choisi(a) === r ? "" : r; });
cochees("surfaces-niveaux", "Sur la même ligne de niveau", (c, t) => { const F = lue(t); return F(...vec(c)) === F(...point(t, /A=\((-?\d+),(-?\d+)\)/)); });

/* 19.2 */
cochees("ouverts-continuite", "Dans la boule ou dehors ?", (c, t) => { const [x, y, R] = m(t, /A=\((-?\d+),(-?\d+)\).*B\(A,(\d+)\)/).map(Number), p = vec(c); return Math.hypot(p[0] - x, p[1] - y) < R; });
const condition = c => { const L = c.split(" et ").map(p => p.replace(/\$/g, "")); return (x, y) => L.every(p => { if (p.startsWith("(x,y)\\neq")) return x !== 0 || y !== 0; const q = p.split(/(<|>|\\leqslant|\\geqslant|\\neq|=)/), v = q.map((s, i) => (i % 2 ? s : fn2(s)(x, y))); for (let i = 1; i < q.length; i += 2) { const [u, o, w] = [v[i - 1], q[i], v[i + 1]]; if (!(o === "<" ? u < w : o === ">" ? u > w : o === "=" ? u === w : o === "\\neq" ? u !== w : o === "\\leqslant" ? u <= w : u >= w)) return false; } return true; }); };
cochees("ouverts-continuite", "Ouvert ou non ?", c => { const D = condition(c); let n = 0; for (let x = -3; x <= 3; x += .25) for (let y = -3; y <= 3; y += .25) if (D(x, y)) { n++; for (let k = 0; k < 16; k++) if (!D(x + 1e-6 * Math.cos(k * Math.PI / 8), y + 1e-6 * Math.sin(k * Math.PI / 8))) return false; } if (!n) throw Error("ensemble non exploré"); return true; });
chaque("ouverts-continuite", "Le plus grand rayon possible", (t, a) => { const M = point(t, /M=\((-?\d+),(-?\d+)\)/), b = t.match(/B\(O,(\d+)\)/); if (b) { let d = Infinity; for (let k = 0; k < 60000; k++) { const u = k * Math.PI / 30000; d = Math.min(d, Math.hypot(b[1] * Math.cos(u) - M[0], b[1] * Math.sin(u) - M[1])); } return eg(a, d, 1e-6); } return eg(a, M[0] - +m(t, /x>(-?\d+)/)[0]); });
chaque("ouverts-continuite", "Le long d'une droite", (t, a) => { const F = lue(t), y = C(m(t, /droite \$y=(.*?)\$/)[0]); return eg(a, F(1e-3, y({ x: 1e-3 }))); });
chaque("ouverts-continuite", "Deux chemins, deux limites", (t, a) => { const F = lue(t), c = t.match(/(?:droite|parabole) \$y=(.*?)\$/), h = 1e-3; return couple(a, [F(h, 0), c ? F(h, C(c[1])({ x: h })) : F(0, h)]); });
cochees("ouverts-continuite", "Continue en (0,0) ?", c => { const F = fn2(c.replace(/\$/g, "")); let M = 0; for (let k = 0; k < 720; k++) M = Math.max(M, Math.abs(F(1e-6 * Math.cos(k * Math.PI / 360), 1e-6 * Math.sin(k * Math.PI / 360)))); return M < 1e-4; });
chaque("ouverts-continuite", "Majorer avec la distance", (t, a) => { const F = fn2(m(t, /\\Big\|(.*?)\\Big\|/)[0]), M = r => Math.max(...S(0, 359).map(k => Math.abs(F(r * Math.cos(k * Math.PI / 180), r * Math.sin(k * Math.PI / 180))))); return eg(a, Math.log(M(.02) / M(.01)) / Math.LN2, 1e-6); });

/* 19.3 */
for (const n of ["Dériver un polynôme", "Avec une fonction usuelle", "Dériver un quotient", "Dériver un produit"]) chaque("derivees-partielles", n, (t, a) => { const F = lue(t), d = quelle(t) === "x" ? dx : dy; return memes(a, (x, y) => d(F, x, y), /x>0/.test(t) ? PT : PTS); });
chaque("derivees-partielles", "Une dérivée partielle en un point", (t, a) => { const F = lue(t), [l, x, y] = m(t, /Que vaut \$\\frac\{\\partial f\}\{\\partial (\w)\}\((-?\d+),(-?\d+)\)/); return eg(a, (l === "x" ? dx : dy)(F, +x, +y), T1); });
chaque("derivees-partielles", "Retrouver la fonction", (t, a) => { const [p, q, c] = m(t, /partial x\}\(x,y\)=(.*?)\$, .*?partial y\}\(x,y\)=(.*?)\$ et \$f\(0,0\)=(-?\d+)/), F = fn2(a.valeur), P = fn2(p), R = fn2(q); return F(0, 0) !== +c ? "valeur en (0,0)" : PTS.every(([x, y]) => proche(dx(F, x, y), P(x, y), 1e-6) && proche(dy(F, x, y), R(x, y), 1e-6)) ? "" : "dérivées partielles fausses"; });
chaque("derivees-partielles", "En un point particulier", (t, a) => { const F = lue(t); return couple(a, [F(1e-3, 0) / 1e-3, F(0, 1e-3) / 1e-3]); });

/* 19.4 */
chaque("plan-tangent", "Équation du plan tangent", (t, a) => { const F = lue(t), A = point(t, /au point \$\((-?\d+),(-?\d+)\)/), g = gr(F, A); return memes(a, (x, y) => F(...A) + (x - A[0]) * g[0] + (y - A[1]) * g[1]); });
chaque("plan-tangent", "Lire un plan tangent", (t, a) => { const P = fn2(m(t, /z=(.*?)\$/)[0]), A = point(t); return /Que vaut/.test(t) ? eg(a, P(...A)) : couple(a, gr(P, A)); });
chaque("plan-tangent", "Une valeur approchée", (t, a) => { const F = lue(t), A = point(t), [x, y] = m(t, /approchée de \$([\d{},]+?)(?:\^\d)?\\times ([\d{},]+?)(?:\^\d)?\$/).map(num), g = gr(F, A); return Math.max(Math.abs(x - A[0]), Math.abs(y - A[1])) > .031 ? "écart trop grand" : eg(a, F(...A) + (x - A[0]) * g[0] + (y - A[1]) * g[1], 1e-8); });
chaque("plan-tangent", "Où le plan tangent est-il horizontal ?", (t, a) => couple(a, quad(lue(t)).p));
chaque("plan-tangent", "Un développement limité en (0,0)", (t, a) => { const F = lue(t), z = m(t, /f\(h,k\)=(?:(\d)\+)?ph/)[0]; return F(0, 0) !== +(z || 0) ? "terme constant" : couple(a, gr(F, [0, 0])); });
chaque("plan-tangent", "Estimer une petite variation", (t, a) => { const [x, y] = m(t, /\$x=(\d+)\$ cm.*?\$y=(\d+)\$ cm/).map(Number), [h, k] = [...t.matchAll(/(augmente|diminue) de \$(.*?)\$/g)].map(z => (z[1] === "augmente" ? 1 : -1) * num(z[2])), F = /rectangle/.test(t) ? (x, y) => x * y : (x, y) => x * x * y, g = gr(F, [x, y]); return eg(a, h * g[0] + k * g[1], 1e-6); });
chaque("plan-tangent", "Que contient le reste ?", (t, a) => { const F = lue(t), A = [m(t, /f\((-?\d+)\+h,(-?\d+)\+k\)/)].map(z => z.map(Number))[0], g = gr(F, A); return memes(a, (h, k) => F(A[0] + h, A[1] + k) - F(...A) - h * g[0] - k * g[1], PTS, ["h", "k"]); });

/* 19.5 */
chaque("gradient", "Calculer un gradient", (t, a) => couple(a, gr(lue(t), point(t, /nabla f\((-?\d+),(-?\d+)\)/))));
const affine = ([p, q], c = 0) => (x, y) => p * x + q * y + c, grad0 = t => vec(m(t, /nabla f(?:\([^)]*\))?=(\([^$]*?\))\$/)[0]);
chaque("gradient", "Dériver selon un vecteur", (t, a) => { const F = affine(grad0(t)), u = vec(m(t, /u=(\(.*?\))/)[0]); return eg(a, der(s => F(s * u[0], s * u[1]), 0), T1); });
chaque("gradient", "Monter, descendre, rester à plat", (t, a) => { const F = affine(grad0(t)), p = a.choix.map(c => { const v = vec(c), n = Math.hypot(...v); return F(v[0] / n, v[1] / n); }), i = +a.valeur, N = Math.hypot(...grad0(t)); return (/augmente/.test(t) ? proche(p[i], N) : /diminue/.test(t) ? proche(p[i], -N) : Math.abs(p[i]) < 1e-9) && p.filter(x => proche(x, p[i])).length === 1 ? "" : "pentes " + p; });
chaque("gradient", "La pente dans une direction", (t, a) => { const F = lue(t), [x, y] = point(t, /en \$\((-?\d+),(-?\d+)\)/), u = point(t, /vecteur \$\((-?\d+),(-?\d+)\)/), n = Math.hypot(...u); return eg(a, der(s => F(x + s * u[0] / n, y + s * u[1] / n), 0), T1); });
chaque("gradient", "La plus grande pente", (t, a) => { const F = lue(t), [x, y] = point(t, /au point \$\((-?\d+),(-?\d+)\)/); let M = 0; for (let k = 0; k < 3600; k++) { const c = Math.cos(k * Math.PI / 1800), s = Math.sin(k * Math.PI / 1800); M = Math.max(M, (F(x + 1e-4 * c, y + 1e-4 * s) - F(x - 1e-4 * c, y - 1e-4 * s)) / 2e-4); } return eg(a, M, 2e-6); });
chaque("gradient", "Retrouver un gradient", (t, a) => { const l = [...t.matchAll(/=\((-?\d+),(-?\d+)\)\$ vaut \$(-?\d+)\$/g)].map(z => z.slice(1).map(Number)), F = affine(val2(a)); return l.length === 2 && l.every(([u, v, d]) => F(u, v) === d) ? "" : "ne convient pas"; });
chaque("gradient", "Gradient d'un produit, d'une composée", (t, a) => { const l = n => { const c = t.match(new RegExp(`${n}\\(A\\)=(-?\\d+)\\$`)), g = t.match(new RegExp(`nabla ${n}\\(A\\)=(\\([^$]*\\))\\$`)); return affine(g ? vec(g[1]) : [0, 0], c ? +c[1] : 1); }, f = l("f"), g = l("g"), h = C(m(t, /gradient de \$(.*?)\$/)[0]); return couple(a, gr((x, y) => h({ f: f(x, y), g: g(x, y) }), [0, 0])); });

/* 19.6 */
chaque("regle-chaine", "Une dérivée le long d'un arc", (t, a) => { const A = vec(m(t, /gamma\(\d\)=(\(.*?\))/)[0]), v = vec(m(t, /gamma'\(\d\)=(\(.*?\))/)[0]), F = affine(grad0(t)); return eg(a, der(s => F(A[0] + s * v[0], A[1] + s * v[1]), 0), T1); });
chaque("regle-chaine", "Dériver une fonction composée", (t, a) => { const F = lue(t), [X, Y] = m(t, /x\(t\)=(.*?)\$ et \$y\(t\)=(.*?)\$/).map(C), v = C(a.valeur); return [-1.3, -.4, .6, 1.7].every(s => proche(v({ t: s }), der(u => F(X({ t: u }), Y({ t: u })), s), 1e-6)) ? "" : "dérivée fausse"; });
chaque("regle-chaine", "Un vecteur normal à la courbe", (t, a) => { const [e, k, x, y] = m(t, /équation \$(.*?)=(-?\d+)\$ passe par \$A=\((-?\d+),(-?\d+)\)/), F = fn2(e), g = gr(F, [+x, +y]), n = a.choix.map(vec).map(v => Math.abs(v[0] * g[1] - v[1] * g[0]) < 1e-5); return F(+x, +y) !== +k ? "point hors de la courbe" : n[+a.valeur] && n.filter(Boolean).length === 1 ? "" : "vecteur faux"; });
chaque("regle-chaine", "Tangente à une ligne de niveau", (t, a) => { const [e, k, x, y] = m(t, /équation \$(.*?)=(-?\d+)\$ passe par \$A=\((-?\d+),(-?\d+)\)/), F = fn2(e), D = C(a.valeur), X = +x, Y = +y; if (F(X, Y) !== +k || !proche(D({ x: X }), Y)) return "point"; /* point voisin de la courbe, cherché par Newton sur y */ let w = Y; const h = 1e-4; for (let i = 0; i < 40; i++) w -= (F(X + h, w) - +k) / dy(F, X + h, w); return Math.abs(w - D({ x: X + h })) < 1e-6 ? "" : "pas tangente"; });
chaque("regle-chaine", "À quelle vitesse monte-t-on ?", (t, a) => { const F = lue(t), [X, Y] = m(t, /gamma\(t\)=\((.*?)\\,,\\,(.*?)\)\$\./).map(C), s = num(m(t, /pour \$t=(.*?)\$/)[0]); return eg(a, der(u => F(X({ t: u }), Y({ t: u })), s), T1); });
cochees("regle-chaine", "Quels vecteurs sont tangents ?", (c, t) => dot(vec(c), grad0(t)) === 0);
chaque("regle-chaine", "Retrouver une dérivée partielle", (t, a) => { const v = vec(m(t, /gamma'\(0\)=(\(.*?\))/)[0]), [s, p] = m(t, /gamma\)'\(0\)=(-?\d+)\$.*?\(A\)=(-?\d+)\$/).map(Number); return proche(p * v[0] + num(a.valeur) * v[1], s) ? "" : "ne convient pas"; });

/* 19.7 */
chaque("changer-variables", "Un changement de variables affine", (t, a) => { const [X, Y] = m(t, /g\(u,v\)=f\((.*?)\\,,\\,(.*?)\)\$/).map(C), [p, q] = m(t, /partial x\}=(-?\d+)\$ et .*?partial y\}=(-?\d+)\$/).map(Number), l = m(t, /Que vaut \$\\frac\{\\partial g\}\{\\partial (\w)\}/)[0], G = (u, v) => p * X({ u, v }) + q * Y({ u, v }); return eg(a, (l === "u" ? dx : dy)(G, .4, -.7), T1); });
chaque("changer-variables", "Écrire une fonction en polaires", (t, a) => { const F = fn2(m(t, /Que devient \$(.*?)\$/)[0]), P = [[1.3, .4], [.6, 1.1], [2.2, 2.5], [1.7, -.8]], bon = c => { const f = C(c); return P.every(([r, th]) => proche(f({ r, th }), F(r * Math.cos(th), r * Math.sin(th)), 1e-9)); }, l = a.choix.map(bon); return l[+a.valeur] && l.filter(Boolean).length === 1 ? "" : "égalités " + l; });
const polaire = t => { const [r, th] = m(t, /r=(\d+)\$ et \$\\theta=(.*?)\$/).map(num), g = grad0(t), F = affine(g); return { r, th, G: (r, th) => F(r * Math.cos(th), r * Math.sin(th)) }; };
chaque("changer-variables", "S'éloigner de l'origine", (t, a) => { const p = polaire(t); return eg(a, dx(p.G, p.r, p.th), T1); }); chaque("changer-variables", "Tourner autour de l'origine", (t, a) => { const p = polaire(t); return eg(a, dy(p.G, p.r, p.th), T1); });
chaque("changer-variables", "Une pente en coordonnées polaires", (t, a) => { const [r, A, B] = m(t, /r=(\d+)\$, .*?partial r\}=(-?\d+)\$ et .*?theta\}=(-?\d+)\$/).map(Number), th = Math.PI / 5, c = Math.cos(th), s = Math.sin(th), D = r, p = (A * r * c - s * B) / D, q = (c * B + r * s * A) / D, F = affine([p, q]), G = (r, th) => F(r * Math.cos(th), r * Math.sin(th)); return !proche(dx(G, r, th), A, 1e-6) || !proche(dy(G, r, th), B, 1e-6) ? "reconstruction" : eg(a, p * p + q * q); });
chaque("changer-variables", "Composer, puis dériver", (t, a) => { const F = lue(t), [X, Y] = m(t, /g\(u,v\)=f\((.*?)\\,,\\,(.*?)\)\$/).map(C), G = (u, v) => F(X({ u, v }), Y({ u, v })), d = quelle(t) === "u" ? dx : dy; return memes(a, (u, v) => d(G, u, v), PTS, ["u", "v"]); });
chaque("changer-variables", "Reconnaître toutes les solutions", (t, a) => { const [p, s, q] = m(t, /telles que \$(\d?)\\frac\{\\partial f\}\{\\partial x\}([=+])(\d?)\\frac/), P = +(p || 1), R = +(q || 1), sol = c => { const x = c.match(/\\varphi\((.*?)\)\$/); if (!x) return null; const L = fn2(x[1]), F = (x, y) => Math.sin(L(x, y)); return PTS.every(([x, y]) => Math.abs(P * dx(F, x, y) - (s === "=" ? 1 : -1) * R * dy(F, x, y)) < 1e-6); }, l = a.choix.map(sol); return l[+a.valeur] === true && l.filter(x => x === true).length === 1 ? "" : "vérifications " + l; });

/* 19.8 */
chaque("points-critiques", "Le point critique d'un polynôme du second degré", (t, a) => couple(a, quad(lue(t)).p));
cochees("points-critiques", "Critique ou non ?", (c, t) => Math.hypot(...gr(lue(t), vec(c))) < 1e-6);
chaque("points-critiques", "Combien de points critiques ?", (t, a) => eg(a, critiques(lue(t)).length));
chaque("points-critiques", "Un système qui n'est pas linéaire", (t, a) => { const L = critiques(lue(t)), o = L.filter(p => Math.hypot(...p) > .1); return L.length === 2 && o.length === 1 ? couple(a, o[0]) : "points " + JSON.stringify(L); });
chaque("points-critiques", "Choisir les coefficients", (t, a) => { const [e] = m(t, /f\(x,y\)=(.*?)\+px\+qy/), [p, q] = val2(a), F = fn2(e); return Math.hypot(...gr((x, y) => F(x, y) + p * x + q * y, point(t, /en \$\((-?\d+),(-?\d+)\)/))) < 1e-6 ? "" : "gradient non nul"; });
/* « Que peut-on conclure ? » : une collection de fonctions étudiées en (0,0), avec leur nature. */
const ZOO = [["x^2+y^2", 1], ["x^2-y^2", 0], ["x^2+y", 0], ["3y", 0], ["3y+x^2", 0], ["x^2+3xy+y^2", 0], ["-x^2-y^2", 1], ["x+y", 0], ["x", 0], ["x^4+y^4", 1], ["x-y", 0]].map(([s, e]) => [fn2(s), e]).concat([[(x, y) => 2 + Math.sign(x), 0]]);
chaque("points-critiques", "Que peut-on conclure ?", (t, a) => { const s = choisi(a); if (/disque/.test(t)) return /a un extremum/.test(s) ? "" : "maximum au bord"; const min = g => S(1, 50).every(k => g(k * 1e-3) >= g(0) - 1e-15 && g(-k * 1e-3) >= g(0) - 1e-15), z = v => Math.abs(v) < 1e-9, L = ZOO.filter(([F]) => { const g = gr(F, [0, 0]); if (/=\(0,3\)/.test(t)) return z(g[0]) && proche(g[1], 3, 1e-6); if (/=\(0,0\)/.test(t)) return z(g[0]) && z(g[1]); if (/partial x\}\(A\)=0/.test(t)) return z(g[0]); if (/\\geqslant f\(A\)/.test(t)) return /plus|nul/.test(signes((x, y) => F(x, y) - F(0, 0))); if (/f\(A\)=2/.test(t)) return F(0, 0) === 2 && F(1e-9, 0) === 3 && F(-1e-9, 0) === 1; if (/\\\|M-A\\\|\^2/.test(t)) return PTS.every(([x, y]) => proche(F(x, y) - F(0, 0), x * x + y * y)); if (/dérivée non nulle/.test(t)) return Math.abs(g[0] + g[1]) > 1e-6; if (/t\(1,0\).*t\(0,1\)/.test(t)) return min(u => F(u, 0)) && min(u => F(0, u)); throw Error("information non lue"); }); if (!L.length) throw Error("aucune fonction d'essai"); const o = L.some(l => l[1]), n = L.some(l => !l[1]); return (o && n ? /ne peut pas/ : o ? /a un extremum/ : /n'a pas/).test(s) ? "" : `essais : ${o ? "extremum " : ""}${n ? "pas d'extremum" : ""}`; });
chaque("points-critiques", "Un extremum au bord", (t, a) => { const F = lue(t), R = Math.sqrt(+m(t, /leqslant(\d+)\$/)[0]); let lo = Infinity, hi = -Infinity; for (let k = 0; k < 7200; k++) for (const r of [R, R / 2]) { const v = F(r * Math.cos(k * Math.PI / 3600), r * Math.sin(k * Math.PI / 3600)); lo = Math.min(lo, v); hi = Math.max(hi, v); } return eg(a, /maximum/.test(t) ? hi : lo, 1e-6); });

/* 19.9 */
chaque("etudier-point-critique", "Compléter un carré", (t, a) => { const [u, v] = m(t, /\$, \$(.*?)=(.*?)\+m/).map(C), M = num(a.valeur); return PTS.every(([h, k]) => proche(u({ h, k }), v({ h, k }) + M * k * k)) ? "" : "identité fausse"; });
chaque("etudier-point-critique", "Le signe d'une forme du second degré", (t, a) => { const q = C(m(t, /q\(h,k\)=(.*?)\$/)[0]), s = signes((h, k) => q({ h, k }), [1]); return choisi(a) === { plus: "Elle est strictement positive.", moins: "Elle est strictement négative.", deux: "Elle prend les deux signes." }[s] ? "" : s; });
const autour = (F, A, T) => signes((h, k) => F(A[0] + h, A[1] + k) - F(...A), T), NAT = { plus: "minimum", moins: "maximum", deux: "pas d'extremum" };
chaque("etudier-point-critique", "Creux, bosse ou col ?", (t, a) => { const F = lue(t), A = point(t), s = autour(F, A, [1, 40]); return Math.hypot(...gr(F, A)) > 1e-6 ? "point non critique" : choisi(a).includes(NAT[s]) ? "" : s; });
chaque("etudier-point-critique", "Valeur du minimum", (t, a) => { const F = lue(t), p = critiques(F); return p.length !== 1 ? "points critiques" : autour(F, p[0].map(x => Math.round(x * 1e6) / 1e6), [1, 30]) !== "plus" ? "pas un minimum" : eg(a, F(...p[0]), 1e-6); });
chaque("etudier-point-critique", "Selon un paramètre", (t, a) => { const f = C(m(t, /f\(x,y\)=(.*?)\$/)[0]); return inter(a, M => { let lo = Infinity; for (let k = 0; k < 3600; k++) lo = Math.min(lo, f({ x: Math.cos(k * Math.PI / 1800), y: Math.sin(k * Math.PI / 1800), m: M })); const q = quad((x, y) => f({ x, y, m: M })); return lo > 0 && q.D > 1e-9; }); });
cochees("etudier-point-critique", "Un extremum en (0,0) ?", c => { const F = fn2(c.replace(/\$/g, "")); if (Math.hypot(...gr(F, [0, 0])) > 1e-6) throw Error("point non critique"); return autour(F, [0, 0]) !== "deux"; });
chaque("etudier-point-critique", "Deux variables séparées", (t, a) => { const F = lue(t), A = point(t); return Math.hypot(...gr(F, A)) > 1e-6 ? "point non critique" : choisi(a).includes(NAT[autour(F, A)]) ? "" : autour(F, A); });

/* Le problème « Descendre dans le brouillard » : on fait vraiment marcher le randonneur. */
{
  const Q = PB[0].parties.flatMap(p => p.questions), dit = (ok, quoi) => { faits++; if (!ok) { ko++; console.log("ECART problème :", quoi); } }, pas = (F, p, M, n) => { for (let k = 0; k < n; k++) { const g = gr(F, M); M = [M[0] - p * g[0], M[1] - p * g[1]]; } return M; }, F = (x, y) => x * x + 9 * y * y;
  dit(Q.length === 10 && Q.reduce((s, q) => s + q.pts, 0) === 20, "barème"); dit(couple(Q[0].attendu, gr(F, [3, 1])) === "", "gradient en (3,1)");
  dit(Math.hypot(...pas(F, .11, [3, 1], 2000)) < 1e-6 && Math.hypot(...pas(F, .112, [3, 1], 2000)) > 1e3, "seuil du pas"); let mieux = [9, 0]; for (let p = 1; p < 1200; p++) { const q = p / 10800 * 1, r = Math.max(Math.abs(1 - 2 * q), Math.abs(1 - 18 * q)); if (r < mieux[0]) mieux = [r, q]; } dit(Math.abs(mieux[1] - num(Q[4].attendu.valeur)) < 1e-3, "meilleur pas");
  let n = 0, M = [1, 1]; while (Math.hypot(...M) > Math.SQRT2 / 1000) { M = pas(F, .1, M, 1); n++; } dit(n === +Q[5].attendu.valeur, "nombre de pas : " + n);
  const J = (a, b) => [[0, 1], [1, 3], [2, 4]].reduce((s, [x, y]) => s + (a * x + b - y) ** 2, 0), c = critiques(J); dit(c.length === 1 && couple(Q[6].attendu, c[0]) === "" && signes((h, k) => J(c[0][0] + h, c[0][1] + k) - J(...c[0]), [1, 50]) === "plus", "droite des moindres carrés");
  const R = (x, y) => x ** 4 - 2 * x * x + y * y; dit(critiques(R).length === 3 && autour(R, [0, 0]) === "deux" && autour(R, [1, 0], [.5, 3]) !== "deux" && autour(R, [-1, 0], [.5, 3]) !== "deux", "relief à deux creux"); dit([.01, .3, .9].every(x => { const e = pas(R, .125, [x, 2], 400); return Math.hypot(e[0] - 1, e[1]) < 1e-6; }) && Math.hypot(...pas(R, .125, [0, 2], 400)) < 1e-6, "descente vers (1,0)");
}
/* Valeurs et exemples des fiches et des corrigés. */
{
  const dit = (ok, quoi) => { faits++; if (!ok) { ko++; console.log("ECART fiche :", quoi); } }, S2 = (x, y) => x * y + 8 / x + 8 / y, U = (x, y) => x * x + y * y * (1 - x) ** 3, P = (x, y) => x * y * (12 - x - y), D = (x, y) => x ** 3 + y ** 3 - 3 * x * y;
  dit(Math.abs(3.02 ** 2 * 1.99 - 18.149596) < 1e-9, "3,02² × 1,99"); dit(critiques(D).length === 2 && autour(D, [1, 1], [.25]) === "plus" && autour(D, [0, 0]) === "deux", "x³+y³−3xy"); dit(Math.hypot(...gr(S2, [2, 2])) < 1e-6 && S2(2, 2) === 12 && S(1, 60).every(i => S(1, 60).every(j => S2(i / 8, j / 8) >= 12 - 1e-12)), "la boîte");
  dit(Math.hypot(...gr(U, [0, 0])) < 1e-9 && U(4, 1) < 0 && autour(U, [0, 0], [.9]) === "plus", "un seul creux"); dit(P(4, 4) === 64 && S(1, 47).every(i => S(1, 47).every(j => P(i / 4, j / 4) <= 64)), "partager 12 en trois");
  const h = t => 1 / (1 + (6 - 3 * t) ** 2); let b = [0, 0]; for (let k = 0; k < 30000; k++) { const v = der(h, k / 1e4); if (v > b[0]) b = [v, k / 1e4]; } dit(Math.abs(b[1] - (2 - 1 / 3 / Math.sqrt(3))) < 2e-4, "la vague"); const V = [[0, 0], [6, 0], [0, 3]], f = (x, y) => V.reduce((s, p) => s + (x - p[0]) ** 2 + (y - p[1]) ** 2, 0); dit(f(2, 1) === 30 && Math.abs(f(2.6, 1.8) - 33) < 1e-9, "l'antenne");
  const q = (x, y) => x * x + x * y + y * y - 3 * x; dit(Math.hypot(...gr(q, [2, -1])) < 1e-6 && q(2, -1) === -3, "À toi de 19.9");
}
const manque = Object.entries(E).flatMap(([i, e]) => e.exos.filter(x => !faitsNoms.has(i + x.nom) && !/^(Une démonstration|Vrai)/.test(x.nom)).map(x => i + " | " + x.nom));
if (manque.length) { ko++; console.log("Exercices sans contrôle :", manque.join(", ")); }
console.log(ko ? `${ko} écart(s) sur ${faits} calculs.` : `Chapitre 19 : ${faits} calculs refaits, aucun écart. 18 séries sont relues, pas recalculées (vrai ou faux, démonstrations à ordonner).`); process.exitCode = ko ? 1 : 0;
