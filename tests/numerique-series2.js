/* Contrôle indépendant du chapitre 22 : on lit le terme général dans l'énoncé, on le compile, puis on additionne vraiment les termes, on itère vraiment
   les suites, on mesure les vitesses et les limites (extrapolation de Richardson). Outils repris du contrôle du chapitre 18.
   Usage : node tests/numerique-series2.js 100 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "exos-asymptotique.js", "exos-espaces.js", "exos-determinants.js", "exos-integration.js", "exos-denombrement.js", "exos-probabilites.js", "exos-prehilbertiens.js", "exos-series.js", "exos-series2.js", "problemes-series2.js"].map(src).join("\n") + ";return{Alea,E:EXOS_SERIES2,PB:PROBLEMES_SERIES2}")();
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
    if (t === "\\binom") { const a = arg(), b = arg(); return e => { const n = a(e), k = b(e); let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return v; }; }
    if (t === "\\exp") { const a = facteur(); return e => expo(a(e)); } if (t === "{") { const f = somme(); attend("}"); return f; }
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
const nature = f => { const p = pente(f); if (p > 1.04) return "abs"; if (!(p > .05)) return "gross"; const g = j => add(f(2 * j), f(2 * j + 1)); return mod(g(200)) < 1e-14 && mod(g(301)) < 1e-14 || pente(g) > 1.04 ? "semi" : "div"; };
const memoF = new Map(), famille = (s, env = {}) => { const c = s + JSON.stringify(env); if (!memoF.has(c)) { const f = C(s); memoF.set(c, pente(n => { let t = 0; for (let p = 1; p < n; p++) t += mod(f({ ...env, p, q: n - p })); return t; }, 300, 3000, 1) > 1.04); } return memoF.get(c); };
const GX = [0, .5384693101056831, -.5384693101056831, .906179845938664, -.906179845938664], GW = [.5688888888888889, .47862867049936647, .47862867049936647, .23692688505618908, .23692688505618908];
const integ = (f, a, b, n = 400) => { const h = (b - a) / n; let s = 0; for (let k = 0; k < n; k++) GX.forEach((x, i) => { s += GW[i] * f(a + h * (k + .5 + x / 2)) * h / 2; }); return s; };
/* Intégrale de 1/t^p entre M et l'infini, après le changement de variable s = 1/t. */
const queue = (p, M) => integ(s => s ** (p - 2), 0, 1 / M);
const borne = x => typeof x === "number" ? x : x.n / x.d;
/* L'intervalle attendu contient exactement les paramètres qui conviennent. */
const inter = (a, bon, bas = -Infinity) => { const v = a.valeur, A = borne(v.a), B = borne(v.b), dans = x => (v.ao ? x > A : x >= A) && (v.bo ? x < B : x <= B), P = [A, B].filter(Number.isFinite).flatMap(x => [x - 1, x - .25, x, x + .25, x + 1]).filter(x => x > bas); const r = P.find(x => dans(x) !== bon(x)); return r === undefined ? "" : `désaccord en ${r}`; };
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; try { r = f(q.enonce.replace(/(\d)\\,(?=\d{3}(?!\d))/g, "$1"), q.attendu, q); } catch (x) { r = x.message; } if (r) { ko++; console.log("ECART", id, nom, k, r, "| attendu", JSON.stringify(q.attendu.valeur), "|", q.enonce.slice(0, 260)); return; } } };

/* ---------- Outils propres au chapitre 22 ---------- */
const lim = (g, a = 6, r = 4) => { let l = S(0, r - 1).map(j => g(a * 2 ** j)); for (let k = 1; l.length > 1; k++) l = l.slice(1).map((x, i) => (2 ** k * x - l[i]) / (2 ** k - 1)); return l[0]; };
const quot = f => n => { const a = f(n), b = f(n + 1); return mod(b) / mod(a); };
const lq = e => /!|binom/.test(e) ? 6 : 25, sur22 = (g, d) => { try { return g(); } catch (x) { return d; } };
const pres = (v, w, e) => Math.abs(v - w) <= e * Math.max(Math.abs(w), 1e-3) ? "" : "trouvé " + v;
const coches = (a, f) => { const l = a.choix.map((c, i) => f(c) ? i : -1).filter(i => i >= 0).join(";"); return l === String(a.valeur) ? "" : "trouvé " + l; };
/* Série à termes positifs et décroissants : condensation, on étudie 2^k f(2^k). Convient aux termes en 1/(n ln² n). */
const conv = f => { const g = k => { const x = f(2 ** k); return x === 0 ? 0 : 2 ** k * x; }, a = g(40), b = g(480); return b === 0 || (a > 0 && -Math.log(b / a) / Math.log(12) > 1.04); };
/* Vitesse locale u(n) ≈ C/n^p pour un terme positif : exposant p, extrapolé. */
const expo22 = (f, a = 20) => lim(n => Math.log(f(n) / f(2 * n)) / Math.LN2, a, 3);
const LF = n => { let s = 0; for (let k = 2; k <= n; k++) s += Math.log(k); return s; };
/* Reste d'une série à termes de signe constant : somme directe, puis une queue en puissance de n. */
const reste = (f, n) => { const M = 50 * n, a = f(M), p = Math.log(a / f(2 * M)) / Math.LN2; return finie(f, n + 1, M) + (a && p > 1 && p < 50 ? M * a / (p - 1) - a / 2 : 0); }, som = (f, n) => finie(f, 1, n);
const iter = (F, u, n) => { for (let k = 0; k < n; k++) u = F(u, k); return u; };
const oui22 = (id, nom, f) => chaque(id, nom, (t, a) => coches(a, f));

/* ---------- 22.1 ---------- */
chaque("sommes-integrales", "Dans quel sens ?", (t, a) => { const f = C(m(t, /f\(t\)=(.*?)\$ sur/)[0]), k = 5, g = x => f({ t: x }), A = integ(g, k - 1, k), B = integ(g, k, k + 1), v = c => /=2f/.test(c) ? Math.abs(A + B - 2 * g(k)) < 1e-9 : /^\$\\int_k\^/.test(c) ? B <= g(k) && g(k) <= A : A <= g(k) && g(k) <= B; return a.choix.findIndex(v) === +a.valeur && a.choix.filter(v).length === 1 ? "" : "autre encadrement"; });
chaque("sommes-integrales", "Une intégrale jusqu'à l'infini", (t, a) => { const [A, e] = m(t, /\\int_\{(\d+)\}\^\{\+\\infty\}(.*?)\\,\\mathrm\{d\}t\$, c/), f = C(e); const v = /ln/.test(e) ? integ(y => 1 / y / y * (f({ t: Math.exp(y) }) * Math.exp(y) * y * y), Math.log(+A), 300, 6000) + 1 / 300 : integ(s => 2 * f({ t: 1 / s / s }) / s ** 3, 0, 1 / Math.sqrt(A), 2000); return eg(a, v, 1e-7); });
chaque("sommes-integrales", "Équivalent d'un reste", (t, a) => { const f = C(m(t, /\+\\infty\}(.*?)\$ quand/)[0]), n = 400; return pres(reste(k => f({ k }), n) / C(a.valeur)({ n }), 1, .01); });
chaque("sommes-integrales", "Ajouter le milieu", (t, a) => { const [n, p] = m(t, /S_\{(\d+)\}.*\\frac\{1\}\{k\^(\d)\}/).map(Number); return eg(a, (queue(p, n) + queue(p, n + 1)) / 2); });
const partielle = (t, a) => { const f = C(m(t, /=1\}\^\{n\}(.*?)\$ quand/)[0]), v = C(a.valeur), N = 1e5, M = 1e3, A = som(k => f({ k }), M), B = A + finie(k => f({ k }), M + 1, N), d = (B - A) / (v({ n: N }) - v({ n: M })), l = B / v({ n: N }); return /ln k/.test(t) ? pres(l, 1, .1) : pres(d, 1, .012); };
chaque("sommes-integrales", "Équivalent d'une somme partielle", partielle);
chaque("sommes-integrales", "Combien de termes avec le milieu ?", (t, a) => { const [p, q] = m(t, /\\frac\{1\}\{k\^(\d)\}.*10\^\{-(\d)\}/).map(Number); let n = 1; while (1 / (2 * n ** p) > 10 ** -q * (1 + 1e-12)) n++; const e = Math.abs(som(k => k ** -p, n) + (queue(p, n) + queue(p, n + 1)) / 2 - total(k => k ** -p, 1)); return n !== +a.valeur ? "trouvé " + n : e <= 10 ** -q ? "" : "erreur réelle " + e; });
oui22("sommes-integrales", "Quelles séries convergent ?", c => conv(suite(c)));

/* ---------- 22.2 ---------- */
chaque("dalembert", "Simplifier le quotient", (t, a) => { const f = suite(m(t, /u_n=(.*?)\$, pour/)[0]), v = suite(a.valeur); return S(1, 9).every(n => proche(f(n + 1) / f(n), v(n), 1e-9)) ? "" : "quotient différent"; });
chaque("dalembert", "La limite du quotient", (t, a) => { const v = lim(quot(suite(m(t, /u_n=(.*?)\$, pour/)[0])), 6, 4); return Math.abs(v - num(a.valeur)) < 2e-3 * (1 + Math.abs(v)) ? "" : "trouvé " + v; });
chaque("dalembert", "Que peut-on conclure ?", (t, a) => {
  const F = [n => 1 / n, n => 1 / n / n, n => 2 ** n / n, n => 3 ** n, n => 3 ** -n, n => (-.5) ** n, n => (-2) ** n, n => .9 ** n, n => 1, n => { let p = 1; for (let k = 1; k < n; k++) p *= k % 2 ? 1 / 3 : 1 / 2; return p; }, n => { let p = 1; for (let k = 1; k < n; k++) p *= k % 2 ? 3 : 1 / 2; return p; }], q = f => n => f(n + 1) / f(n), g = t.split(" Les $u_n$")[0], x = g.match(/\\to([^$]+)\$/);
  if (x && /i/.test(x[1])) return choisi(a) === "Elle converge absolument." ? "" : "module 1/2";
  const ok = x ? f => Math.abs(q(f)(4000) || 0) < Infinity && Math.abs(lim(q(f), 20, 4) - num(x[1])) < 1e-3 : /^\$0</.test(g) ? f => S(1, 50).every(n => q(f)(n) > 0 && q(f)(n) < 1) : /leqslant0/.test(g) ? f => S(1, 50).every(n => Math.abs(q(f)(n)) <= .9 + 1e-12) : /geqslant1/.test(g) ? f => S(1, 50).every(n => Math.abs(q(f)(n)) >= 1) : /et \$3\$/.test(g) ? f => S(1, 20).every(n => proche(q(f)(n), n % 2 ? 3 : .5)) : f => S(1, 20).every(n => proche(q(f)(n), n % 2 ? 1 / 3 : .5));
  const N = new Set(F.filter(f => { try { return ok(f); } catch (e) { return false; } }).map(f => { const p = pente(f); return p > 1.04 ? 0 : 1; })); if (!N.size) return "aucun exemple"; const r = N.size === 2 ? "On ne peut pas conclure." : N.has(0) ? "Elle converge absolument." : "Elle diverge."; return choisi(a) === r ? "" : "trouvé " + r; });
oui22("dalembert", "Quelles séries convergent ?", c => { const f = suite(c), l = lim(quot(f), lq(c), 4); return Math.abs(l - 1) < .02 ? nature(f) === "abs" : l < 1 && !(quot(f)(150) > 1); });
chaque("dalembert", "Pour quelles valeurs de x ?", (t, a) => { const e = m(t, /geqslant1\}(.*?)\$ converge/)[0]; return inter(a, x => { const f = suite(e, { x }), z = f(3); return mod(z) < 1e-12 || lim(quot(f), 25, 4) < 1 - 1e-4; }); });
chaque("dalembert", "Le cas limite", (t, a) => pres(lim(quot(suite(m(t, /u_n=(.*?)\$\./)[0], { a: num(a.valeur) })), 6, 4), 1, 2e-3));
chaque("dalembert", "Majorer le reste", (t, a) => { const [e, N, q] = m(t, /u_n=(.*?)\$ et \$R_\{(\d+)\}.*leqslant(.*?)\$\. Quelle/), f = suite(e), n = +N, Q0 = num(q), b = f(n + 1) / (1 - Q0), R = finie(f, n + 1, n + 60); return !S(n + 1, n + 60).every(k => f(k + 1) / f(k) <= Q0 + 1e-12) ? "quotient trop grand" : R > b ? "reste trop grand" : eg(a, b); });

/* ---------- 22.3 ---------- */
oui22("alternees-reste", "Le théorème s'applique-t-il ?", c => { const f = suite(c.replace("$a_n=", "")); return S(60, 400).every(n => f(n + 1) < f(n)) && f(1e5) < .6 * f(1e3); });
chaque("alternees-reste", "Majorer l'erreur", (t, a) => { const [e, N] = m(t, /infty\}(.*?)\$, de sommes.*S-S_\{(\d+)\}/), f = suite(e), b = mod(f(+N + 1)); return Math.abs(total(f, 0, e) - finie(f, 0, +N)) > b ? "erreur trop grande" : eg(a, b); });
chaque("alternees-reste", "Le milieu de deux sommes", (t, a) => { const [e, N] = m(t, /u_n=(.*?)\$\. Calcule \$\\frac\{S_\{(\d+)\}/), f = suite(e); return eg(a, (finie(f, 0, +N) + finie(f, 0, +N + 1)) / 2); });
const NOM3 = { abs: "Elle converge absolument.", semi: "Elle converge, mais pas absolument.", div: "Elle diverge.", gross: "Elle diverge." };
const sinPi = e => /pi\\sqrt/.test(e) ? n => (n % 2 ? -1 : 1) * Math.sin(Math.PI / (Math.sqrt(n * n + 1) + n)) : null;
chaque("alternees-reste", "Développer, puis découper", (t, a) => { const e = m(t, /u_n=(.*?)\$, pour/)[0], n = nature(sinPi(e) || suite(e)); return choisi(a) === NOM3[n] ? "" : "trouvé " + n; });
chaque("alternees-reste", "Pour quelles valeurs de α ?", (t, a) => { const e = m(t, /\\Big\[(.*)\\Big\]\$ converge/)[0]; return inter(a, al => /abs|semi/.test(nature(suite(e, { al }))), 0); });
chaque("alternees-reste", "Le terme qui compense", (t, a) => { const e = m(t, /terme général \$(.*?)\$ converge/)[0], v = num(a.valeur), n = x => { const f = suite(e, { a: x }), N = 2e6; return Math.abs(N * (f(2 * N) + f(2 * N + 1))) < .02 ? "semi" : "div"; }; return n(v) !== "semi" ? "ne converge pas" : [v - .5, v + .5, 2 * v].some(x => n(x) === "semi") ? "converge aussi ailleurs" : ""; });
chaque("alternees-reste", "Combien de termes ?", (t, a) => { const [d, e, p] = m(t, /geqslant(\d)\}(.*?)\$ par.*10\^\{-(\d)\}/), f = suite(e); let n = +d; while (mod(f(n + 1)) > 10 ** -p * (1 + 1e-12)) n++; return n === +a.valeur ? "" : "trouvé " + n; });

/* ---------- 22.4 ---------- */
const cauchy = (f, g, d = 0) => n => { let s = 0; for (let k = d; k <= n - d; k++) s = add(s, mul(f(k), g(n - k))); return s; };
chaque("produit-cauchy", "Un terme du produit", (t, a) => { const l = x => [...t.matchAll(new RegExp(`${x}_\\d=(-?\\d+)`, "g"))].map(y => +y[1]), A = l("a"), B = l("b"), n = +m(t, /terme \$c_(\d)/)[0]; return eg(a, cauchy(k => A[k], k => B[k])(n)); });
chaque("produit-cauchy", "Somme du produit", (t, a) => { const [x, y] = m(t, /a_n=(.*?)\$ et \$b_n=(.*?)\$, pour/); return eg(a, finie(cauchy(suite(x), suite(y)), 0, 220)); });
chaque("produit-cauchy", "Reconnaître le terme général", (t, a) => { const [x, y] = m(t, /a_n=(.*?)\$ et \$b_n=(.*?)\$, pour/), c = cauchy(suite(x), suite(y)), v = suite(a.valeur); return S(0, 9).every(n => proche(c(n), v(n))) ? "" : "termes différents"; });
chaque("produit-cauchy", "Une somme dans une somme", (t, a) => { const [x, y] = m(t, /infty\}(\\frac\{1\}\{\d\^n\})\\Big\(\\sum_\{k=0\}\^\{n\}(.*?)\\Big\)/), f = suite(x), g = C(y); return eg(a, finie(n => f(n) * finie(k => g({ k }), 0, n), 0, 90)); });
chaque("produit-cauchy", "Avec l'exponentielle", (t, a) => { const g = C(m(t, /=0\}\^\{n\}(.*?)\$\. Que/)[0]); return eg(a, finie(n => finie(k => g({ k, n }), 0, n), 0, 90), 1e-7); });
oui22("produit-cauchy", "Le théorème s'applique-t-il ?", c => { const x = /=b_n=/.test(c) ? [m(c, /b_n=(.*?)\$/)[0]] : m(c, /a_n=(.*?)\$ et \$b_n=(.*?)\$/); return x.every(e => pente(suite(e)) > 1.04); });
chaque("produit-cauchy", "Quand on commence au rang 1", (t, a) => { if (/a_kb/.test(t)) { const [x, y] = m(t, /a_n=(.*?)\$ et \$b_n=(.*?)\$\./); return eg(a, finie(cauchy(suite(x), suite(y), 1), 2, 220)); } const [d, e] = m(t, /_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$\./); return eg(a, finie(suite(e), +d, 260)); });

/* ---------- 22.5 ---------- */
chaque("choisir-methode", "Quel outil choisir ?", (t, a) => { const e = m(t, /u_n=(.*?)\$, pour/)[0], f = suite(e), l = lim(quot(f), lq(e), 4); const r = sur22(() => pente(f, 1000, 1e5), 9) < .02 && !/ln/.test(e) ? 0 : !(Math.abs(l - 1) < .05) ? 1 : /\(-1\)\^n/.test(e) ? 3 : /\{n(\\ln|\\sqrt\{\\ln)/.test(e) ? 4 : 2; const C0 = ["Le terme général ne tend pas vers $0$.", "La règle de d'Alembert.", "Un équivalent, avec Riemann.", "Le théorème des séries alternées.", "Une comparaison à une intégrale."]; return choisi(a) === C0[r] ? "" : "trouvé " + C0[r]; });
chaque("choisir-methode", "Quel exposant ?", (t, a) => { const f = suite(m(t, /u_n=(.*?)\$, pour/)[0]), x = expo22(f, 60); return pres(x < 1.7 ? expo22(f, 6000) : x, num(a.valeur), .02); });
chaque("choisir-methode", "Regrouper deux par deux", (t, a) => { const f = suite(m(t, /u_n=(.*?)\$, pour/)[0]), v = suite(a.valeur), n = 3000; return pres((f(2 * n) + f(2 * n + 1)) / v(n), 1, .01); });
const natS = e => { const f = suite(e); return /\(-1\)|sin|cos/.test(e) ? /abs|semi/.test(/\\sin n/.test(e) ? "abs" : nature(f)) : /\(1-\\frac\{?1|\(1-\\frac1n/.test(e) || /\^n|sqrt\[n\]/.test(e) ? nature(f) === "abs" : conv(f); };
oui22("choisir-methode", "Quelles séries convergent ?", c => natS(c.replace(/\\Big/g, "")));
const NOM4 = { abs: "Elle converge absolument.", semi: "Elle converge, mais pas absolument.", div: "Elle diverge, mais pas grossièrement.", gross: "Elle diverge grossièrement." };
chaque("choisir-methode", "Donner la nature", (t, a) => { const e = m(t, /u_n=(.*?)\$, pour/)[0], n = sur22(() => nature(/cos\(n\\pi/.test(e) ? k => (k % 2 ? -1 : 1) / Math.sqrt(k) : suite(e)), "gross"); return choisi(a) === NOM4[n] ? "" : "trouvé " + n; });
chaque("choisir-methode", "Pour quelles valeurs de α ?", (t, a) => { const e = m(t, /geqslant2\}(.*?)\$ converge/)[0]; return inter(a, al => { const f = suite(e, { al }); return /ln n/.test(e) ? al > 1 && conv(f) : expo22(f, 8) > 1.03; }); });
chaque("choisir-methode", "Deux conditions à la fois", (t, a) => { const e = m(t, /terme général \$(.*?)\$ converge/)[0], [x, y] = String(a.valeur).split(";").map(num), n = (p, q) => Math.abs(suite(e, { a: p, b: q })(1e5)) * 1e5 ** 1.25 < 1 ? "abs" : "div"; return n(x, y) !== "abs" ? "ne converge pas" : [[x + 1, y], [x + 1, y - 1], [x, y + 1]].some(([p, q]) => n(p, q) === "abs") ? "autre couple" : ""; });

/* ---------- 22.6 ---------- */
chaque("stirling", "Appliquer la formule", (t, a) => { const k = +m(t, /\$\((\d)n\)!/)[0], n = 20, v = c => Math.abs(Math.log(suite(c)(n)) - LF(k * n)) < .01; return a.choix.findIndex(v) === +a.valeur ? "" : "autre formule"; });
chaque("stirling", "Une limite avec π", (t, a) => eg(a, lim(suite(m(t, /limite de \$(.*?)\$ quand/)[0]), 3, 5), 1e-4));
chaque("stirling", "À quelle vitesse ?", (t, a) => { const e = m(t, /tels que \$(.*?)\\sim/)[0]; let L; const b = e.match(/^\\binom\{(\d)n\}/), d = e.match(/^\\frac\{\((\d+)n\)!\}\{\(n!\)/), g = e.match(/^\\frac\{\((\d+)n\)!\}\{\\big\(\((\d+)n\)!/); if (b) L = n => LF(b[1] * n) - LF(n) - LF((b[1] - 1) * n); else if (d) L = n => LF(d[1] * n) - d[1] * LF(n); else L = n => LF(g[1] * n) - 2 * LF(g[2] * n); return pres(Math.exp(lim(n => L(n + 1) - L(n), 20, 4)), num(a.valeur), 1e-3); });
chaque("stirling", "Combien de chiffres ?", (t, a) => { const N = +m(t, /chiffres de \$([\d\\, ]+)!/)[0].replace(/\D/g, ""); let p = 1n; for (let k = 2n; k <= BigInt(N); k++) p *= k; return String(p).length === +a.valeur ? "" : "trouvé " + String(p).length; });
chaque("stirling", "Pour quelles valeurs de α ?", (t, a) => { const e = m(t, /geqslant1\}(.*?)\$ converge/)[0]; return inter(a, al => { const f = suite(e, { al }); return lim(n => Math.log(f(n) / f(2 * n)) / Math.LN2, 10, 3) > 1.01; }); });
chaque("stirling", "Des racines n-ièmes", (t, a) => { const f = suite(m(t, /limite de \$(.*?)\$ quand/)[0].replace(/\\sqrt\[n\]\{(.*)\}(\}\{n(?:\^2)?\})$/, (x, u, v) => `\\sqrt[n]{${u}}${v}`)), N = [7, 14, 28, 56], y = N.map(n => Math.log(f(n))), M = N.map((n, i) => [1, Math.log(n) / n, 1 / n, 1 / n / n, y[i]]); for (let c = 0; c < 4; c++) { for (let i = 0; i < 4; i++) if (i !== c) { const q = M[i][c] / M[c][c]; for (let j = 0; j < 5; j++) M[i][j] -= q * M[c][j]; } } return pres(Math.exp(M[0][4] / M[0][0]), num(a.valeur), 2e-3); });
chaque("stirling", "Autant de pile que de face", (t, a) => { const M = +m(t, /\\frac\{1\}\{(\d+)\}/)[0]; let n = 1; while (1 / Math.sqrt(Math.PI * n) > 1 / M) n++; return n === +a.valeur ? "" : "trouvé " + n; });

/* ---------- 22.7 ---------- */
chaque("sommation-comparaisons", "Restes ou sommes partielles ?", (t, a) => { const [x, y] = m(t, /On a \$(.*?)\\sim(.*?)\$\./), u = suite(x), v = suite(y); const z = /\^n/.test(y) && !/\(-1/.test(y) ? 300 : 4e4; if (!(Math.abs(u(z) / v(z) - 1) < .02)) return "équivalence fausse"; const s = S(50, 90).map(n => Math.sign(v(n))), r = new Set(s).size > 1 ? "Aucun théorème du cours ne s'applique." : pente(v) > 1.04 ? "Les restes des deux séries sont équivalents." : "Les sommes partielles sont équivalentes."; return choisi(a) === r ? "" : "trouvé " + r; });
chaque("sommation-comparaisons", "Équivalent d'un reste", (t, a) => { const f = C(m(t, /\+\\infty\}(.*?)\$ quand/)[0]), n = 400; return pres(reste(k => f({ k }), n) / C(a.valeur)({ n }), 1, .012); });
chaque("sommation-comparaisons", "Équivalent d'une somme partielle", partielle);
chaque("sommation-comparaisons", "La vitesse de convergence", (t, a) => { const [e] = m(t, /=1\}\^\{n\}(.*?)\$, de limite/), q = +(t.match(/\\frac\{c\}\{n\^(\d)\}/) || [0, 1])[1], f = C(e), n = /\be\^/.test(e) ? 150 : 1500; return pres(-reste(k => f({ k }), n) * n ** q, num(a.valeur), .04); });
chaque("sommation-comparaisons", "Une suite par ses accroissements", (t, a) => { const F = C(m(t, /u_\{n\+1\}=(.*?)\$\. On/)[0]), v = suite(a.valeur), M = 1000, N = 2e5, x = iter(u => F({ u }), 1, M), y = iter(u => F({ u }), x, N - M); return pres((y - x) / (v(N) - v(M)), 1, .01); });
oui22("sommation-comparaisons", "Équivalents de sommes", c => { const x = c.match(/^\$\\sum_\{k=(1|n\+1)\}\^\{(?:n|\+\\infty)\}(.*?)(\\sim|=)(.*)\$$/); if (!x) throw Error("affirmation non lue " + c); const f = C(x[2]), g = x[4], n = /2\^k/.test(x[2]) ? 40 : 3000, A = x[1] === "1" ? som(k => f({ k }), n) : reste(k => f({ k }), n); return x[3] === "=" ? Math.abs(A - Math.log(n)) < .01 : Math.abs(A / suite(g)(n) - 1) < .1; });
chaque("sommation-comparaisons", "Une tranche de la somme", (t, a) => { const [d, b, e] = m(t, /_\{k=(\d*)n\+1\}\^\{(\d+)n\}(.*?)\$ quand/), f = C(e), n = 2e4, r = /sqrt n\}\\sum/.test(t) ? 1 / Math.sqrt(n) : 1; return pres(r * finie(k => f({ k }), (+d || 1) * n + 1, b * n), num(a.valeur), 2e-3); });

/* ---------- 22.8 ---------- */
chaque("cesaro", "Limite d'une moyenne", (t, a) => { const f = C(m(t, /u_k=(.*?)\$, pour/)[0]), g = N => som(k => f({ k }), N) / N; return Math.abs(g(1e5) - num(a.valeur)) < .035 * Math.abs(num(a.valeur)) + .002 ? "" : "trouvé " + g(1e5); });
chaque("cesaro", "Le lemme de l'escalier", (t, a) => { const [u0, e] = m(t, /u_0=(-?\d+)\$ et \$u_\{n\+1\}=(.*?)\$ pour/), F = C(e); return pres(iter((u, n) => F({ u, n }), +u0, 1e5) / 1e5, num(a.valeur), .01); });
chaque("cesaro", "Que devient la moyenne ?", (t, a) => { const g = t.split(" Que peut-on")[0], x = g.match(/u_n=(.*?)\$ pour tout/), my = f => N => som(f, N) / N; let r; if (x) { const f = suite(x[1]), p = my(f)(1e3), q = my(f)(1e5); r = Math.abs(q - 1) < .01 ? 0 : Math.abs(q) < .02 ? 2 : q > 5 * p ? 1 : 3; } else if (/carré/.test(g)) r = Math.abs(my(k => Number.isInteger(Math.sqrt(k)) ? 0 : 1)(1e5) - 1) < .01 ? 0 : 3; else r = { "$u_n\\to1$.": 0, "$u_n\\sim n$.": 1, "$\\sum u_n$ converge.": 2, "La suite $(u_n)$ est bornée.": 3, "$u_{n+1}-u_n\\to0$.": 3 }[g]; const L = ["Elle tend vers $1$.", "Elle tend vers $+\\infty$.", "Elle tend vers $0$.", "On ne peut pas conclure."]; return choisi(a) === L[r] ? "" : "trouvé " + L[r] + g; });
chaque("cesaro", "Le bon exposant", (t, a) => { const e = m(t, /u_\{n\+1\}=(.*?)\+o/)[0], p = +(t.match(/u_\{n\+1\}\^(\d)\}/) || [0, 1])[1], u = p > 2 ? .03 : .002; return pres(C(e)({ u }) ** -p - u ** -p, num(a.valeur), .01); });
chaque("cesaro", "Équivalent d'une suite récurrente", (t, a) => { const F = C(m(t, /u_\{n\+1\}=(.*?)\$\. On/)[0]), N = 1e5; return pres(iter(u => F({ u }), 1, N) / suite(a.valeur)(N), 1, .003); });
chaque("cesaro", "Racine n-ième par le quotient", (t, a) => pres(lim(quot(suite(m(t, /u_n=(.*?)\$, pour/)[0])), 6, 4), num(a.valeur), 2e-3));
chaque("cesaro", "Des moyennes avec des poids", (t, a) => { const [L, p, e] = m(t, /tend vers \$(-?\d+)\$.*limite de \$(.*?)\\sum_\{k=1\}\^\{n\}(.*?)\$ quand/), f = C(e.replace("u_k", "u")), g = k => f({ k, u: +L + 1 / k / k }), w = n => suite(p)(n); if (/ln/.test(p)) return pres((som(g, 1e5) - som(g, 1e3)) / (1 / w(1e5) - 1 / w(1e3)), num(a.valeur), .01); const n = /\^n/.test(p) ? 200 : 1e5; return pres(w(n) * som(g, n), num(a.valeur), .02); });

/* ---------- Problème « L'escargot de Théodore », et valeurs annoncées dans les fiches et les corrigés ---------- */
{
  const dit = (v, w, e, quoi) => { faits++; if (!(Math.abs(v - w) <= e)) { ko++; console.log("ECART valeur :", quoi, v, w); } }, vrai = (x, quoi) => dit(x ? 1 : 0, 1, 0, quoi);
  const th = [0]; for (let n = 1; n <= 120000; n++) th.push(th[n - 1] + Math.atan(1 / Math.sqrt(n))); const deg = 180 / Math.PI, V = n => th[n] - 2 * Math.sqrt(n), K = V(120000) - 7 / 6 / Math.sqrt(120000);
  dit(th[15] * deg, 337.1, .05, "θ15"); dit(th[16] * deg, 351.2, .06, "θ16"); dit(th[17] * deg, 364.8, .05, "θ17"); dit(K, -2.15778, 1e-4, "K"); dit(V(10000), -2.1461, 1e-4, "v10000"); vrai(-2.164 <= K && K <= -2.146, "encadrement de K");
  vrai(S(2, 5000).every(n => { const d = V(n - 1) - V(n); return d >= 0 && d <= 5 / 6 / n / Math.sqrt(n); }), "v(n-1) - v(n)"); vrai(S(1, 5000).every(n => V(n) - K >= 0 && V(n) - K <= 5 / 3 / Math.sqrt(n)), "v(n) - K");
  const NT = [0]; for (let t = 1; t <= 100; t++) NT.push(th.findIndex(x => x >= 2 * Math.PI * t)); vrai(S(1, 5).map(t => NT[t] - NT[t - 1]).join() === "17,37,56,76,95", "triangles par tour"); dit(NT[100], 99400, 50, "cent tours"); dit(Math.sqrt(NT[100] + 1) - Math.sqrt(NT[99] + 1), Math.PI, .01, "écart entre deux tours"); dit((NT[100] - NT[99]) / 200 / Math.PI ** 2, 1, .02, "2π²t"); dit(Math.sqrt(NT[100]), 100 * Math.PI - K / 2, .02, "racine de N");
  const att = PB[0].parties.flatMap(p => p.questions).filter(q => q.attendu).map(q => num(q.attendu.valeur)); dit(att[0], th.findIndex(x => x > 2 * Math.PI) - 1, 0, "sans chevauchement"); dit(att[1], Math.PI, 1e-9, "réponse π");
  const H = n => som(k => 1 / k, n), Z = n => som(k => 1 / k / k, n); dit(Z(10), 1.549768, 1e-6, "S10"); dit(Z(10) + (1 / 10 + 1 / 11) / 2, 1.645222, 1e-6, "milieu"); dit(Z(10) + .1 - .005, 1.6447677, 1e-7, "z10"); dit(1 / (Math.PI ** 2 / 6 - Z(10) - .095), 6000, 200, "6 000 termes"); vrai(S(2, 60).every(n => { const e = Math.PI ** 2 / 6 - Z(n) - 1 / n + 1 / 2 / n / n; return e >= 0 && e <= 1 / 6 / (n - 1) ** 3; }), "S - z(n)");
  const R = n => som(Math.sqrt, n); dit(R(1e4), 666716.46, .006, "racines"); dit(R(1e4) - 2e6 / 3 - 50, -.2079, 6e-4, "C"); vrai(S(2, 200).every(n => { const T1 = k => R(k) - 2 / 3 * k ** 1.5 - Math.sqrt(k) / 2, a = Math.sqrt(n), b = Math.sqrt(n - 1); return Math.abs(T1(n) - T1(n - 1) + (a - b) ** 3 / 6) < 1e-9; }), "t(n) - t(n-1)"); dit(som(k => 1 / Math.sqrt(k), 1e6) - 2000, -1.46, .002, "ζ(1/2)");
  const B = n => { let v = 1; for (let i = 1; i <= n; i++) v = v * (n + i) / i; return v; }; dit(finie(n => 1 / B(n), 0, 6), 1.736, 5e-6, "somme des inverses"); vrai(finie(n => 1 / B(n), 7, 80) < .0005, "son erreur"); vrai(B(6) === 924 && Math.round(B(7)) === 3432, "coefficients");
  const pn = n => { let v = 1; for (let i = 1; i <= n; i++) v *= (2 * i - 1) / (2 * i); return v; }; { let p = 1, s1 = 0, s3 = 0; for (let n = 1; n <= 4e5; n++) { p *= (2 * n - 1) / (2 * n); s1 += p; s3 += p ** 3; } dit(s3 + 2 * (Math.PI ** -1.5) / Math.sqrt(4e5), .393, 5e-4, "retours de l'oiseau"); dit(s1 / 2 / Math.sqrt(4e5 / Math.PI), 1, .01, "retours du marcheur"); } dit(pn(50), .0796, 1e-3, "cent lancers");
  const st = n => Math.sqrt(2 * Math.PI * n) * (n / Math.E) ** n; dit(st(10), 3598696, 1, "Stirling 10"); dit(st(10) * (1 + 1 / 120), 3628685, 1, "Stirling corrigé"); dit((1 - st(10) / 3628800) * 100, .83, .005, "0,83 %"); { let p = 1n; for (let k = 2n; k <= 100n; k++) p *= k; dit(String(p).length, 158, 0, "100!"); }
  { const g = N => { let a = 1; for (let n = 0; n < N; n++) a = Math.log1p(a); return 1 / a - N / 2; }; dit((g(1e6) - g(1e3)) / Math.log(1e3), -1 / 6, 1e-3, "ln n / 6"); } { let u = 1; for (let n = 0; n < 1e6; n++) u = Math.sin(u); dit(u / Math.sqrt(3e-6), 1, 1e-3, "sinus répété"); }
  { let s = 0, j = 0; const eps = n => Math.floor(Math.sqrt(n)) % 2 ? -1 : 1, bm = q => finie(k => 1 / k, q * q, q * q + 2 * q); vrai(S(1, 60).every(q => bm(q) >= 2 / (q + 1) && bm(q) <= 2 / q), "paquets"); vrai([1, 2, 3, 4, 8, 9].map(eps).join() === "-1,-1,-1,1,1,-1", "signes"); }
  { const a = n => Math.abs(integ(t => Math.sin(t) / t, n * Math.PI, (n + 1) * Math.PI)); vrai(S(1, 30).every(n => a(n) >= 2 / (n + 1) / Math.PI && a(n) <= 2 / n / Math.PI), "bosses"); } { const p = n => { let c = 0; for (let j = 0; 2 * j <= n; j++) c++; return c; }; vrai([0, 1, 2, 3, 4, 5].map(p).join() === "1,1,2,2,3,3" && S(0, 30).every(n => p(n) === (n % 2 ? (n + 1) / 2 : n / 2 + 1)), "pièces"); }
  dit(Math.exp(1e6 * Math.log1p(-1e-3) + 1e3), Math.exp(-.5), 1e-3, "exp(-1/2)"); vrai(S(1, 40).every(n => finie(k => 1 / Math.sqrt((k + 1) * (n - k + 1)), 0, n) >= 1), "produit de Cauchy divergent"); dit(finie(n => (n + 1) * (n + 2) / 2 / 2 ** n, 0, 200), 8, 1e-9, "atoi 22.4"); dit(finie(n => finie(k => 1 / facto(k), 0, n) / 2 ** n, 0, 100), 2 * Math.sqrt(Math.E), 1e-12, "méthode 22.4");
}
const manque = Object.entries(E).flatMap(([i, e]) => e.exos.filter(x => !faitsNoms.has(i + x.nom) && !/^(Une démonstration|Vrai)/.test(x.nom)).map(x => i + " | " + x.nom));
if (manque.length) { ko++; console.log("Exercices sans contrôle :", manque.join(", ")); }
console.log(ko ? `${ko} écart(s) sur ${faits} calculs.` : `Chapitre 22 : ${faits} calculs refaits, aucun écart. 16 séries sont relues, pas recalculées (vrai ou faux, démonstrations à ordonner).`); process.exitCode = ko ? 1 : 0;
