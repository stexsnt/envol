/* Contrôle indépendant du chapitre 18 : on lit le terme général dans l'énoncé, on le compile, puis on additionne vraiment les termes (extrapolation de
   Richardson quand la convergence est lente). La nature d'une série vient de la vitesse mesurée des termes, puis des termes groupés par deux.
   Pour les questions « peut-on conclure ? », on essaie l'information sur une collection de suites. Usage : node tests/numerique-series.js 100 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "exos-asymptotique.js", "exos-espaces.js", "exos-determinants.js", "exos-integration.js", "exos-denombrement.js", "exos-probabilites.js", "exos-prehilbertiens.js", "exos-series.js", "problemes-series.js"].map(src).join("\n") + ";return{Alea,E:EXOS_SERIES,PB:PROBLEMES_SERIES}")();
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
  const L = s.replace(/\$|\\(?:left|right|[bB]ig)(?![a-z])|\\[,;!]|\s(?=[^a-z])/g, "").replace(/\{,\}/g, ".").replace(/([uv])_n/g, "$1").match(/\\[a-z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+()[\]{}^!|,]/g); let i = 0, barre = 0;
  const F = { ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan, arctan: Math.atan };
  const attend = c => { if (L[i++] !== c) throw Error("lecture de " + s); };
  const arg = () => { if (L[i] === "{") { i++; const f = somme(); attend("}"); return f; } if (/^\d\d/.test(L[i] || "")) { const t = L[i]; L.splice(i, 1, t[0], t.slice(1)); } return base(); };
  const fin = () => i >= L.length || /^[-+)\]},]$/.test(L[i]) || (L[i] === "|" && barre);
  const base = () => {
    const t = L[i++]; if (t === undefined) throw Error("lecture de " + s);
    if (/^\d/.test(t)) return () => +t; if (t === "e") return () => Math.E; if (t === "i") return () => [0, 1]; if (t === "\\pi") return () => Math.PI; if (t === "\\alpha") return e => e.al;
    if (/^[a-z]$/.test(t)) return e => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return e[t]; };
    if (t === "\\frac") { const a = arg(), b = arg(); return e => mul(a(e), inv(b(e))); }
    if (t === "\\sqrt") { let r = () => 2; if (L[i] === "[") { i++; r = somme(); attend("]"); } const a = arg(); return e => a(e) ** (1 / r(e)); }
    if (t === "\\max") { attend("("); const a = somme(); attend(","); const b = somme(); attend(")"); return e => Math.max(a(e), b(e)); }
    if (F[t.slice(1)]) { const a = facteur(), f = F[t.slice(1)]; return e => { const x = a(e); if (!R(x)) throw Error("argument complexe"); return f(x); }; }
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

/* ---------- Sommes et natures ---------- */
const finie = (f, a, b) => { let s = 0; for (let n = a; n <= b; n++) s = add(s, f(n)); return s; };
const total = (f, a, t = "") => {
  { let s = 0, z = 0; for (let n = a; n < a + 1500; n++) { const x = f(n), g = mod(x); if (Number.isNaN(g) || (z = g < 1e-30 ? z + 1 : 0) > 5) return s; s = add(s, x); } }
  let g = f, d = a; if (/\(-1\)\^/.test(t)) { g = j => add(f(a + 2 * j), f(a + 2 * j + 1)); d = 0; }
  const h = /sqrt/.test(t) ? .5 : 1, T = []; let s = 0, n = d; for (let j = 0; j < 9; j++) { for (; n < 64 * 2 ** j; n++) s += g(n); T.push(s); }
  let l = T; for (let k = 1; l.length > 1; k++) { const w = 2 ** (k * h); l = l.slice(1).map((x, i) => (w * x - l[i]) / (w - 1)); } return l[0];
};
const pente = (f, A = 30, B = 300, w = 20) => { const M = n => Math.max(...S(n, n + w).map(k => mod(f(k)))), a = M(A), b = M(B); if (Number.isNaN(a) || Number.isNaN(b)) throw Error("terme non calculé"); return b === 0 ? Infinity : -Math.log(b / a) / Math.log(B / A); };
/* "abs", "semi", "div" (terme général de limite nulle) ou "gross". */
const nature = f => { const p = pente(f); if (p > 1.04) return "abs"; if (!(p > .05)) return "gross"; return pente(j => add(f(2 * j), f(2 * j + 1))) > 1.04 ? "semi" : "div"; };
const memoF = new Map(), famille = (s, env = {}) => { const c = s + JSON.stringify(env); if (!memoF.has(c)) { const f = C(s); memoF.set(c, pente(n => { let t = 0; for (let p = 1; p < n; p++) t += mod(f({ ...env, p, q: n - p })); return t; }, 300, 3000, 1) > 1.04); } return memoF.get(c); };
const GX = [0, .5384693101056831, -.5384693101056831, .906179845938664, -.906179845938664], GW = [.5688888888888889, .47862867049936647, .47862867049936647, .23692688505618908, .23692688505618908];
const integ = (f, a, b, n = 400) => { const h = (b - a) / n; let s = 0; for (let k = 0; k < n; k++) GX.forEach((x, i) => { s += GW[i] * f(a + h * (k + .5 + x / 2)) * h / 2; }); return s; };
/* Intégrale de 1/t^p entre M et l'infini, après le changement de variable s = 1/t. */
const queue = (p, M) => integ(s => s ** (p - 2), 0, 1 / M);
const borne = x => typeof x === "number" ? x : x.n / x.d;
/* L'intervalle attendu contient exactement les paramètres qui conviennent. */
const inter = (a, bon, bas = -Infinity) => { const v = a.valeur, A = borne(v.a), B = borne(v.b), dans = x => (v.ao ? x > A : x >= A) && (v.bo ? x < B : x <= B), P = [A, B].filter(Number.isFinite).flatMap(x => [x - 1, x - .25, x, x + .25, x + 1]).filter(x => x > bas); const r = P.find(x => dans(x) !== bon(x)); return r === undefined ? "" : `désaccord en ${r}`; };
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; try { r = f(q.enonce.replace(/(\d)\\,(?=\d{3}(?!\d))/g, "$1"), q.attendu, q); } catch (x) { r = x.message; } if (r) { ko++; console.log("ECART", id, nom, k, r, "| attendu", JSON.stringify(q.attendu.valeur), "|", q.enonce.slice(0, 260)); return; } } };
const cochees = (id, nom, juge) => chaque(id, nom, (t, a) => { const l = a.choix.map((c, i) => juge(c) ? i : -1).filter(i => i >= 0).join(";"); return l === String(a.valeur) ? "" : "trouvé " + l; });
const terme = t => m(t, /u_n=(.*?)\$/)[0], infinie = t => { const l = [...t.matchAll(/\\sum_\{n=(\d+)\}\^\{\+\\infty\}(.*?)\$/g)].pop(); if (!l) throw Error("somme non lue"); return total(suite(l[2]), +l[1], l[2]); };
const somme = (id, nom) => chaque(id, nom, (t, a) => eg(a, infinie(t)));

/* ---------- « Peut-on conclure ? » : une collection de suites, avec leur nature ---------- */
const s1 = n => (Math.abs(n) > 1e15 || n % 2 === 0 ? 1 : -1);
const ZOO = [[n => 1 / n / n, 1], [n => .5 / n / n, 1], [n => 3 / n / n, 1], [n => 2 / n / n, 1], [n => 1 / n, 0], [n => 2 / n, 0], [n => 1 / 3 / n, 0], [n => 1 / n + 1 / n / n, 0], [n => -1 / n, 0], [n => -2 / n, 0], [n => 2 ** -n, 1], [n => 5 * 2 ** -n, 1], [n => -(2 ** -n), 1], [n => 1 / n / Math.log(n + 2), 0], [n => s1(n) / n, 1], [n => 2 * s1(n) / n, 1], [n => s1(n) / n / n, 1], [n => n ** -1.5, 1], [n => -(n ** -1.5), 1], [n => s1(n) * n ** -1.5, 1], [n => n ** -.5, 0], [n => -(n ** -.5), 0], [n => s1(n) * n ** -.5, 1], [() => 1, 0], [() => -1, 0], [s1, 0], [() => .5, 0], [n => .5 + 1 / n, 0], [n => n, 0]];
const verifie = (t, u) => {
  const L = m(t, /^\s*(.*?)(?: pour tout.*)?$/)[0]; let r;
  const v = (s, n) => C(s)({ n, u: u(n) }), loin = s => (/\^n/.test(s) ? [900, 901] : [1e12, 1e12 + 1]);
  if (r = L.match(/^La suite \$\((.*)\)\$ est bornée/)) return S(1, 900).every(n => mod(v(r[1], n)) < 100);
  if (/^\$\\sum\|u_n\|\$ diverge/.test(L)) return !(pente(u) > 1.3);
  const M = L.replace(/\$/g, "").replace(/\.$/, "");
  if (r = M.match(/^(.*)\\to\+\\infty$/)) return mod(v(r[1], 1e100)) > 1e50; if (r = M.match(/^(.*)\\to(.*)$/)) return loin(r[1]).every(n => Math.abs(v(r[1], n) - num(r[2])) < .05);
  if (r = M.match(/^(.*)\\sim(.*)$/)) return [900, 901].every(n => Math.abs(v(r[1], n) / v(r[2], n) - 1) < .01); if (r = M.match(/^(.*)=O\\Big\((.*)\\Big\)$/)) return loin(r[2]).every(n => Math.abs(v(r[1], n) / v(r[2], n)) < 100);
  const P = M.split(/(\\leqslant|\\geqslant|=)/); if (P.length < 3) throw Error("information non lue : " + M);
  return S(1, 200).every(n => { for (let i = 0; i + 2 < P.length; i += 2) { const x = v(P[i], n), y = v(P[i + 2], n), e = 1e-12 * Math.max(Math.abs(x), Math.abs(y)); if (P[i + 1] === "=" ? Math.abs(x - y) > e : P[i + 1] === "\\leqslant" ? x > y + e : x < y - e) return false; } return true; });
};
const conclus = (id, nom) => chaque(id, nom, (t, a) => { const i = t.replace(/u_\{n\+1\}-u_n/g, "u_n").split(" Que peut-on dire")[0], L = ZOO.filter(z => verifie(i, z[0])); if (!L.length) throw Error("aucune suite d'essai"); const c = L.some(z => z[1]), d = L.some(z => !z[1]), s = choisi(a); return (c && d ? /ne peut pas/ : c ? /converge/ : /diverge/).test(s) ? "" : `essais : ${c ? "converge " : ""}${d ? "diverge" : ""}`; });

/* 18.1 */
chaque("convergence-serie", "Calculer une somme partielle", (t, a) => eg(a, finie(suite(terme(t)), ...m(t, /n\\geqslant(\d)\$.*S_\{(\d+)\}\$ \?/).map(Number))));
chaque("convergence-serie", "Retrouver un terme", (t, a) => { const f = suite(m(t, /S_n=(.*?)\$/)[0]), n = +m(t, /u_\{(\d+)\}\$ \?/)[0]; return eg(a, f(n) - f(n - 1)); });
chaque("convergence-serie", "Des sommes partielles à la somme", (t, a) => eg(a, suite(m(t, /S_n=(.*?)\$/)[0])(1e9), 1e-7));
chaque("convergence-serie", "Avec la linéarité", (t, a) => { const [u, v] = [...t.matchAll(/infty\}[uv]_n=(.*?)\$/g)].map(x => num(x[1])); return eg(a, C(m(t, /Que vaut \$\\sum_\{n=0\}\^\{\+\\infty\}(.*?)\$/)[0])({ u, v })); });
cochees("convergence-serie", "Diverge-t-elle grossièrement ?", c => nature(suite(c)) === "gross");
chaque("convergence-serie", "Enlever des termes", (t, a) => { const s = num(m(t, /infty\}u_n=(.*?)\$/)[0]), u = [0, 1, 2].map(i => +m(t, new RegExp(`u_${i}=(-?\\d+)`))[0]), q = t.split("Que vaut")[1], x = q.match(/R_\{(\d)\}/), y = q.match(/sum_\{n=(\d)\}.*?u_(n|\{n\+(\d)\})/), k = x ? +x[1] + 1 : +y[1] + (+y[3] || 0); return eg(a, s - finie(n => u[n], 0, k - 1)); });
/* suites de sommes partielles d'essai */
const SOM = [n => 1 + 1 / (n + 1), n => 1 + (n % 2 ? 1 : 0) + 1 / (n + 1), n => (n % 2 ? -1 : 1), n => Math.log(n + 1), n => Math.sqrt(n), n => n, n => n / 2 + 1 / (n + 1), n => 3 - 2 / (n + 1)];
const natS = f => { const g = Math.abs(f(1e8 + 1) - f(1e8)), h = Math.abs(f(4e8) - f(1e8)); return g > .1 ? "grossièrement" : h < 1e-6 ? "converge" : "pas grossièrement"; };
chaque("convergence-serie", "Que peut-on conclure ?", (t, a) => { const s = choisi(a), x = t.match(/^\$S_n=(.*?)\$ pour tout/), e = x ? [suite(x[1])] : SOM.filter(f => { const u = n => f(n) - f(n - 1), pr = (v, l) => Math.abs(v - l) < .001; if (/bornée/.test(t)) return S(0, 5000).every(n => Math.abs(f(n)) < 6); const y = t.match(/S_\{2n\}\\to(\d)\$ et \$S_\{2n\+1\}\\to(\d)/); if (y) return pr(f(1e6), +y[1]) && pr(f(1e6 + 1), +y[2]); const l = num(m(t, /^\$u_n\\to(.*?)\$/)[0]); return pr(u(1e7), l) && pr(u(1e7 + 1), l); }), K = [...new Set(e.map(natS))]; if (!K.length) throw Error("aucun essai"); return K.length > 1 ? (/ne peut pas/.test(s) ? "" : "natures " + K) : s === { converge: "Elle converge.", "grossièrement": "Elle diverge grossièrement.", "pas grossièrement": "Elle diverge, mais pas grossièrement." }[K[0]] ? "" : "nature " + K; });

/* 18.2 */
somme("series-geometriques", "Somme d'une série géométrique"); somme("series-geometriques", "Décomposer et télescoper");
chaque("series-geometriques", "Une écriture décimale périodique", (t, a) => { const [d] = m(t, /0\{,\}(\d+)\\ldots/), [p] = m(t, /chiffres? \$(\d+)\$/); if (!d.endsWith(p)) throw Error("écriture coupée"); return eg(a, +("0." + d + p.repeat(12)), 1e-13); });
chaque("series-geometriques", "Une balle qui rebondit", (t, a) => { let h = num(m(t, /hauteur de \$(.*?)\$/)[0]), q = num(m(t, /remonte à \$(.*?)\$/)[0]), d = h; for (let k = 0; k < 3000; k++) { h *= q; d += 2 * h; } return eg(a, d); });
chaque("series-geometriques", "Pour quelles valeurs de x ?", (t, a) => { const [b] = m(t, /\\sum_\{n\\geqslant\d\}(.*?)\$ converge/); return inter(a, x => /abs|semi/.test(nature(suite(b, { x })))); });
somme("series-geometriques", "Une raison complexe");
chaque("series-geometriques", "Une différence qui se simplifie", (t, a) => { if (/u_\{n\+1\}/.test(t)) { const f = suite(terme(t)); return eg(a, f(1e12) - f(0)); } return eg(a, infinie(t), 1e-7); });

/* 18.3 */
const equiv = (id, nom, n, e) => chaque(id, nom, (t, a) => { const r = suite(terme(t))(n) / suite(String(a.valeur))(n); return Math.abs(r - 1) < e ? "" : "quotient " + r; });
equiv("termes-positifs", "Un équivalent simple", 1e7, 1e-5);
const affirme = n => (t, a) => { const f = suite(terme(t)), [x, c] = m(choisi(a), /u_n\\sim(.*?)\$.*(converge|diverge)/), r = f(n) / suite(x)(n); return Math.abs(r - 1) > .002 ? "quotient " + r : (nature(f) === "abs") === (c === "converge") ? "" : "nature " + nature(f); };
chaque("termes-positifs", "Comparer à une série géométrique", affirme(300));
cochees("termes-positifs", "Quelles séries convergent ?", c => nature(suite(c)) === "abs"); conclus("termes-positifs", "L'information suffit-elle ?");
chaque("termes-positifs", "Majorer une somme", (t, a) => { const [u, v, b] = m(t, /u_0=(\d+)\$, \$u_1=(\d+)\$.*?u_n\\leqslant(.*?)\$/); return eg(a, +u + +v + total(suite(b), 2)); });
const majR = (t, re) => { const [b] = m(t, re), f = C(b); return n => finie(k => f({ k }), n + 1, n + 400); }, plus = (g, e, d = 0) => { for (let n = d; n < 1e6; n++) if (g(n) <= e * (1 + 1e-9)) return n; }, prec = t => 10 ** -+m(t, /10\^\{-(\d+)\}/)[0];
chaque("termes-positifs", "Combien de termes ?", (t, a) => eg(a, plus(majR(t, /u_k\\leqslant(.*?)\$/), prec(t))));
chaque("termes-positifs", "Un paramètre strictement positif", (t, a) => { const [b] = m(t, /\\sum_\{n\\geqslant0\}(.*?)\$ converge/); return inter(a, x => nature(suite(b, { a: x })) === "abs", 0); });

/* 18.4 */
chaque("serie-integrale", "Quel exposant ?", (t, a) => { const f = suite(terme(t)); return eg(a, Math.log(f(1e12) / f(8e12)) / Math.log(8), 1e-5); });
cochees("serie-integrale", "Quelles séries convergent ?", c => nature(suite(c)) === "abs");
chaque("serie-integrale", "Encadrer un reste", (t, a) => { const [K, p] = m(t, /k=(\d+)\}.*?k\^(\d)/).map(Number), r = total(k => k ** -p, K), I = [queue(p, K - 1), queue(p, K)], v = I.find(x => /majorant/.test(t) ? x >= r : x <= r); return eg(a, v); });
chaque("serie-integrale", "Pour quelles valeurs de α ?", (t, a) => { const [b] = m(t, /\\sum_\{n\\geqslant1\}(.*?)\$ converge/); return inter(a, al => nature(suite(b, { al })) === "abs"); });
chaque("serie-integrale", "Encadrer une grande somme", (t, a) => {
  if (/ln N/.test(t)) { const M = +m(t, /ln N\\leqslant(\d+)/)[0]; let h = 0, n = 0; while (Math.log(n + 1) <= Math.min(M, 14)) h += 1 / ++n; return h > num(a.valeur) ? "somme trop grande" : eg(a, 1 + integ(x => 1, 0, M)); }
  if (/t\\mapsto t[\^$]/.test(t)) { const p = +(t.match(/t\\mapsto t\^(\d)/) || [0, 1])[1], [n] = m(t, /\[0\\,;\\,(\d+)\]/), I = integ(x => x ** p, 0, +n); return finie(k => k ** p, 1, +n) < I ? "pas un minorant" : eg(a, I); }
  const [n] = m(t, /\\sum_\{k=1\}\^\{(\d+)\}/), [A, B] = m(t, /entre \$(\d+)\$ et \$(\d+)\$/).map(Number), s = finie(k => k ** -.5, 1, +n), I = integ(x => x ** -.5, A, B, 40000), mx = /majorant/.test(t), v = mx ? 1 + I : I; return (mx ? s > v : s < v) ? "mauvais sens" : eg(a, v); });
chaque("serie-integrale", "Combien de termes pour une précision ?", (t, a) => { const [p] = m(t, /\{k\^(\d)\}/), [b] = m(t, /c'est-à-dire \$(.*?)\$/), e = prec(t), n = +a.valeur, g = x => queue(+p, x); return !proche(suite(b)(7), g(7), 1e-9) ? "majorant faux" : g(n) <= e * (1 + 1e-9) && g(n - 1) > e * (1 + 1e-9) ? "" : "n ne convient pas"; });
chaque("serie-integrale", "Équivalent, puis nature", affirme(1e4));

/* 18.5 */
cochees("convergence-absolue", "Absolument convergente ou non ?", c => nature(suite(c)) === "abs");
chaque("convergence-absolue", "La somme et la somme des valeurs absolues", (t, a) => { const f = suite(terme(t)); return egL(a, [total(f, 0), total(n => Math.abs(f(n)), 0)]); });
chaque("convergence-absolue", "Dominer par une puissance", (t, a) => { const p = pente(suite(terme(t)), 1e5, 1e6, 700); return Math.abs(p - num(a.valeur)) < .002 ? "" : "trouvé " + p; });
chaque("convergence-absolue", "Pour quelles valeurs de x ?", (t, a) => { const [b] = m(t, /\\sum_\{n\\geqslant1\}(.*?)\$ converge/); return inter(a, x => nature(suite(b, { x })) === "abs"); });
conclus("convergence-absolue", "Que peut-on conclure ?");
chaque("convergence-absolue", "Séparer les rangs pairs et impairs", (t, a) => { const [u, v] = m(t, /u_n=(.*?)\$ si \$n\$ est pair, et \$u_n=(.*?)\$ si \$n\$ est impair/).map(s => suite(s)); return eg(a, total(n => (n % 2 ? v : u)(n), 0)); });
chaque("convergence-absolue", "Majorer une erreur", (t, a) => eg(a, majR(t, /\|u_k\|\\leqslant(.*?)\$/)(+m(t, /S=?.*?S_\{(\d+)\}/)[0])));

/* 18.6 */
for (const n of ["Reconnaître une exponentielle", "Cosinus, sinus, ch, sh", "Un polynôme sur une factorielle", "Décaler l'indice"]) somme("serie-exponentielle", n);
chaque("serie-exponentielle", "Un coefficient de la série", (t, a) => { const [f] = m(t, /On écrit \$(.*?)=\\sum/), g = C(f), n = +m(t, /a_\{(\d+)\}\$ \?/)[0], K = 64; let s = 0; for (let k = 0; k < K; k++) { const w = 2 * Math.PI * k / K; s = add(s, mul(g({ x: [Math.cos(w), Math.sin(w)] }), [Math.cos(n * w), -Math.sin(n * w)])); } return eg(a, cx(s)[0] / K, 1e-9); });
chaque("serie-exponentielle", "Combien de termes ?", (t, a) => { const f = suite(m(t, /\{k!\}\\leqslant(.*?)\$/)[0]); for (const n of S(0, 12)) { const r = finie(k => 1 / facto(k), n + 1, 60); if (r > f(n)) return "majoration fausse"; } return eg(a, plus(f, prec(t))); });
chaque("serie-exponentielle", "Quelle est la somme ?", (t, a) => { const s = num(choisi(a)), v = infinie(t.replace("$ ?", "$")); return proche(s, v, 1e-9) ? "" : "trouvé " + v; });

/* 18.7 */
equiv("series-et-suites", "Développer le terme général", 1000, .02);
chaque("series-et-suites", "Retrouver une limite", (t, a) => { const [u, b] = m(t, /u_0=(-?\d+)\$ et \$u_\{n\+1\}-u_n=(.*?)\$/); return eg(a, +u + total(suite(b), 0)); });
chaque("series-et-suites", "Quelle méthode choisir ?", (t, a) => { const f = suite(terme(t)), k = nature(f), l = S(20, 200).map(f), cst = l.every(x => R(x) && x > 0) || l.every(x => R(x) && x < 0), b = k === "gross" ? /ne tend pas/ : cst ? /équivalent/ : k === "abs" ? /absolue/ : /sommes partielles/; return b.test(choisi(a)) ? "" : "nature " + k; });
chaque("series-et-suites", "Le paramètre qui fait converger", (t, a) => { const [b] = m(t, /terme général \$(.*?)\$ converge/), v = num(a.valeur), g = x => { const f = suite(b, { a: x }); return Math.abs(1e5 * f(1e5)); }; return g(v) < .001 && g(v + .25) > .05 && g(v - .25) > .05 ? "" : "ne convient pas"; });
conclus("series-et-suites", "La suite converge-t-elle ?");
chaque("series-et-suites", "Estimer un accroissement", (t, a) => { const p = t.match(/\\cdots\(n\+(\d+)\)\}/), n = 1e5; let v; if (p) v = n * finie(k => Math.log1p(k / n), 1, +p[1]); else { const x = m(t, /ln(?:\(n(?:\+(\d+))?\)| n)/)[0], c = +(t.match(/u_n=(\d)\\Big/) || [0, 1])[1], b = +(x || 0); v = c * n * n * (1 / (n + 1) - Math.log1p(1 / (n + b))); } return Math.abs(v - num(a.valeur)) < .002 ? "" : "trouvé " + v; });
cochees("series-et-suites", "Quelles séries convergent ?", c => /abs|semi/.test(nature(suite(c))));

/* 18.8 */
cochees("series-alternees", "Les hypothèses sont-elles vérifiées ?", c => { const f = suite(c.replace("a_n=", "")); return pente(f) > .05 && S(2, 400).every(n => f(n + 1) <= f(n)); });
chaque("series-alternees", "Encadrer la somme", (t, a) => { const [d, b] = m(t, /\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$/), [k, l] = m(t, /par \$S_\{(\d+)\}\$ et \$S_\{(\d+)\}\$/), f = suite(b), s = total(f, +d, b), P = [k, l].map(n => finie(f, +d, +n)).sort((x, y) => x - y); return s < P[0] || s > P[1] ? "somme hors de l'encadrement" : egL(a, P); });
chaque("series-alternees", "De quel côté se trouve la somme ?", (t, a) => { const [d, b] = m(t, /\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$/), f = suite(b), s = total(f, +d, b), [x, k, y] = m(choisi(a), /\$(.*?)\\leqslant S-S_\{(\d+)\}\\leqslant(.*?)\$/), e = s - finie(f, +d, +k), u = f(+k + 1); return e >= num(x) && e <= num(y) && proche(num(x), Math.min(0, u), 1e-12) && proche(num(y), Math.max(0, u), 1e-12) ? "" : "reste " + e; });
chaque("series-alternees", "Combien de termes ?", (t, a) => { const [d, b] = m(t, /\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$/), f = suite(b); return eg(a, plus(n => Math.abs(f(n + 1)), prec(t), +d)); });
chaque("series-alternees", "Convergence absolue ou non ?", (t, a) => { const k = nature(suite(terme(t))); return choisi(a) === { abs: "Elle converge absolument.", semi: "Elle converge, mais pas absolument.", div: "Elle diverge.", gross: "Elle diverge." }[k] ? "" : "nature " + k; });
chaque("series-alternees", "Pour quelles valeurs de α ?", (t, a) => { const [b] = m(t, /\\sum_\{n\\geqslant1\}(.*?)\$ converge/), ab = /absolument/.test(t); return inter(a, al => (ab ? /abs/ : /abs|semi/).test(nature(suite(b, { al })))); });
somme("series-alternees", "À partir de sommes connues");

/* 18.9 */
const couples = (t, garde = () => true) => { const [b] = m(t, /Calcule \$\\sum(?:_\{.*?\})?(\\frac.*?)\$/), f = C(b), d = /N\}\^\*/.test(t) ? 1 : 0; let s = 0; for (let p = d; p < 130; p++) for (let q = d; q < 130; q++) if (garde(p, q)) s += f({ p, q }); return s; };
chaque("familles-positives", "Un produit de deux sommes", (t, a) => eg(a, couples(t)));
chaque("familles-positives", "Pairs, impairs, multiples", (t, a) => { const p = +m(t, /somme des \$\\frac\{1\}\{n\^(\d)\}/)[0], q = t.split("Que vaut")[1], k = +(q.match(/multiples de \$(\d)/) || [0, 2])[1], bon = /impairs|ne sont pas/.test(q) ? n => n % k : n => n % k === 0; return eg(a, total(j => finie(n => (bon(n) ? n ** -p : 0), k * j + 1, k * j + k), 0), 1e-9); });
cochees("familles-positives", "Somme finie ou infinie ?", c => famille(c)); somme("familles-positives", "Échanger deux sommes");
chaque("familles-positives", "Regrouper par couronnes", (t, a) => eg(a, couples(t)));
chaque("familles-positives", "Une somme sur un triangle", (t, a) => eg(a, couples(t, (p, q) => p <= q)));
chaque("familles-positives", "Pour quelles valeurs de α ?", (t, a) => { const [b] = m(t, /famille \$\\Big\((.*)\\Big\)\$/); return inter(a, al => famille(b, { al })); });

/* 18.10 */
const cau = t => { const [f, g] = m(t, /a_n=(.*?)\$ et \$b_n=(.*?)\$/).map(s => suite(s)), n = +m(t, /c_\{(\d+)\}/)[0]; return finie(k => f(k) * g(n - k), 0, n); };
chaque("familles-sommables", "Un terme du produit de Cauchy", (t, a) => eg(a, cau(t))); chaque("familles-sommables", "Avec la formule du binôme", (t, a) => eg(a, cau(t)));
chaque("familles-sommables", "Somme d'un produit de Cauchy", (t, a) => { const [b] = m(t, /c_n=\\sum_\{k=0\}\^\{n\}(.*?)\$/), f = C(b); return eg(a, finie(n => finie(k => f({ n, k }), 0, n), 0, 170)); });
chaque("familles-sommables", "Une somme sur les entiers relatifs", (t, a) => eg(a, finie(suite(m(t, /mathbb\{Z\}\}(.*?)\$/)[0]), -400, 400)));
cochees("familles-sommables", "Sommable ou non ?", c => famille(c)); somme("familles-sommables", "Une série géométrique dérivée");
chaque("familles-sommables", "Une double somme avec des signes", (t, a) => eg(a, couples(t, /p\\leqslant q/.test(t) ? (p, q) => p <= q : undefined)));

/* Le problème « La fourmi et l'élastique » : on simule la marche. */
{
  const Q = PB[0].parties.flatMap(p => p.questions), dit = (ok, quoi) => { faits++; if (!ok) { ko++; console.log("ECART problème :", quoi); } };
  let f = 0; for (let k = 1; k <= 4; k++) f += 1 / (100 * k); dit(proche(f, num(Q[1].attendu.valeur)), "fraction après 4 minutes"); dit(Math.floor(Math.log10(Math.E) * 100) === +Q[5].attendu.valeur, "ordre de grandeur de exp(100)");
  dit(Q.reduce((s, q) => s + q.pts, 0) === 20 && Q.length === 10, "barème"); const G = .5772156649015329, d = [0]; let h = 0, n = 0; for (let L = 1; L <= 16; L++) { while (h < L) h += 1 / ++n; d.push(n); }
  dit(Math.abs(d[16] / Math.exp(16 - G) - 1) < 1e-5 && Math.abs(d[16] / d[15] - Math.E) < 1e-4, "durée équivalente à exp(L - γ)"); dit(S(2, 16).every(L => d[L] >= Math.exp(L - 1) && d[L] <= Math.exp(L)), "encadrement de la durée");
  dit(finie(k => 2 ** (1 - k), 1, 900) / 2 <= 1 && finie(k => k ** -2, 1, 1e5) < 2 && finie(k => k ** -2, 1, 1e5) > 1.6, "élastiques qui doublent, élastiques en k²");
}
/* Valeurs numériques annoncées dans les fiches et les corrigés. */
{
  const dit = (v, w, e, quoi) => { faits++; if (Math.abs(v - w) > e) { ko++; console.log("ECART valeur :", quoi, v, w); } }, H = n => finie(k => 1 / k, 1, n), A = n => finie(k => (k % 2 ? 1 : -1) / k, 1, n);
  dit(total(n => 1 / n / n, 1), Math.PI ** 2 / 6, 1e-10, "ζ(2)"); dit(total(n => n ** -4, 1), Math.PI ** 4 / 90, 1e-10, "ζ(4)"); dit((A(9) + A(10)) / 2, .6956, 6e-5, "moyenne de deux sommes partielles"); dit(Math.abs((A(9) + A(10)) / 2 - Math.LN2), .0025, 6e-5, "son erreur"); dit(H(1e6) - Math.log(1e6), .5772, 5e-5, "constante d'Euler"); dit(finie(k => 27 * 100 ** -k, 1, 40), 3 / 11, 1e-14, "0,2727…");
  dit(finie(n => 3 / 2 ** n - 2 / 3 ** n, 0, 200), 3, 1e-12, "produit de Cauchy de 18.10"); dit(finie(k => 1 / facto(k), 10, 60) < 1e-6 && finie(k => 1 / facto(k), 9, 60) > 1e-6 ? 1 : 0, 1, 0, "dix termes pour e");
}
const manque = Object.entries(E).flatMap(([i, e]) => e.exos.filter(x => !faitsNoms.has(i + x.nom) && !/^(Une démonstration|Vrai)/.test(x.nom)).map(x => i + " | " + x.nom));
if (manque.length) { ko++; console.log("Exercices sans contrôle :", manque.join(", ")); }
console.log(ko ? `${ko} écart(s) sur ${faits} calculs.` : `Chapitre 18 : ${faits} calculs refaits, aucun écart. 20 séries sont relues, pas recalculées (vrai ou faux, démonstrations à ordonner).`); process.exitCode = ko ? 1 : 0;
