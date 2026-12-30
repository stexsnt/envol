/* Contrôle indépendant du chapitre 29 : on lit l'intégrale et ses bornes dans l'énoncé, on les compile, puis on calcule vraiment (méthode « tanh-sinh »).
   Une limite se vérifie en prenant n ou x très grand (ou très petit) ; un chapeau, en calculant l'enveloppe ; une dérivée, par différences finies.
   Usage : node tests/numerique-parametre.js 100 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-ete.js", "exos-raisonnement.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-suites.js", "exos-fonctions.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "exos-asymptotique.js", "exos-espaces.js", "exos-determinants.js", "exos-integration.js", "exos-denombrement.js", "exos-probabilites.js", "exos-prehilbertiens.js", "exos-series.js", "exos-deux-variables.js", "exos-reduction.js", "exos-polynomes-endo.js", "exos-series2.js", "exos-normes.js", "exos-integrales2.js", "exos-discretes.js", "exos-suites-fonctions.js", "exos-series-entieres.js", "exos-euclidiens.js", "exos-parametre.js", "problemes-parametre.js"].map(src).join("\n") + ";return{Alea,E:EXOS_PARAMETRE,PB:PROBLEMES_PARAMETRE}")();
const N = +process.argv[2] || 100, FAUX = !!process.env.FAUX; let ko = 0, faits = 0; const faitsNoms = new Set(), reperes = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };

/* ---------- Compilateur LaTeX → fonction de { t, x, n, k, al, la } ---------- */
const Gam = x => { if (x < .5) return Math.PI / (Math.sin(Math.PI * x) * Gam(1 - x)); let s = x, p = 1; while (s < 12) p *= s++; return Math.exp((s - .5) * Math.log(s) - s + Math.log(2 * Math.PI) / 2 + 1 / (12 * s) - 1 / (360 * s ** 3) + 1 / (1260 * s ** 5)) / p; };
const memo = new Map(), C = s => { if (!memo.has(s)) memo.set(s, compile(s)); return memo.get(s); };
function compile(s) {
  const L = s.replace(/\\mathrm\{(ch|sh)\}(?:\\,)?/g, "\\$1 ").replace(/\$|\\(?:left|right|[bB]igg?)(?![a-z])|\\[,;! ]|\s(?=[^a-z])/g, "").replace(/\{,\}/g, ".").match(/\\[a-zA-Z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+()[\]{}^!|]/g); let i = 0, barre = 0;
  const F = { ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan, arctan: Math.atan, arcsin: Math.asin, ch: Math.cosh, sh: Math.sinh, Gamma: Gam };
  const attend = c => { if (L[i++] !== c) throw Error("lecture de " + s); };
  const arg = () => { if (L[i] === "{") { i++; const f = somme(); attend("}"); return f; } if (/^\d\d/.test(L[i] || "")) { const t = L[i]; L.splice(i, 1, t[0], t.slice(1)); } return base(); };
  const fin = () => i >= L.length || /^[-+)\]}]$/.test(L[i]) || (L[i] === "|" && barre);
  const base = () => {
    const t = L[i++]; if (t === undefined) throw Error("lecture de " + s);
    if (/^\d/.test(t)) return () => +t; if (t === "e") return () => Math.E; if (t === "\\pi") return () => Math.PI; if (t === "\\alpha") return e => e.al; if (t === "\\lambda") return e => e.la;
    if (/^[a-zN]$/.test(t)) return e => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return e[t]; };
    if (t === "\\frac") { const a = arg(), b = arg(); const f = e => { const u = a(e), v = b(e); return (u === Infinity && v > 1e100 || v === Infinity && u > 1e100) && e.n > 1 ? f({ ...e, n: e.n / 4 }) : u / v; }; return f; }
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

/* ---------- Outils du chapitre ---------- */
const lireB = t => { let i = t.indexOf("\\int_"); if (i < 0) throw Error("pas d'intégrale"); i += 5; const g = () => { if (t[i] === "{") { let d = 0, j = i; do { if (t[j] === "{") d++; if (t[j] === "}") d--; j++; } while (d); const s = t.slice(i + 1, j - 1); i = j; return s; } return t[i++]; }; const A = g(); i++; const B = g(), r = t.slice(i), j = r.search(/\\,\\mathrm\{d\}t|\\mathrm\{d\}t/); return { A: x => /infty/.test(A) ? borne(A) : num(A, x), B: x => /infty/.test(B) ? borne(B) : num(B, x), s: r.slice(0, j) }; };
const lisG = t => { const z = t.match(/avec \$g\(t\)=(.*?)\$/) || t.match(/Soit \$h\(t\)=(.*?)\$/); return z ? t.replace(/([gh])\(t\)(?=\\,\\mathrm)/, () => `(${z[1]})`) : t; };
const val = (I, e, l = [1]) => { const A = I.A(e), B = I.B(e); return integC(fT(I.s, e), A, B, l.concat(B === Infinity || A === -Infinity ? [] : [])); };
/* La suite F(k) tend-elle vers v ? k désigne la taille de la variable. */
const tend = (F, v, K = [400, 1600, 6400]) => { const d = K.map(k => Math.abs(F(k) - v)), M = Math.max(1, Math.abs(v)); return d[2] < 1e-7 * M || (d[2] < .04 * M && d[2] < .75 * d[1] && d[1] < .75 * d[0]) ? "" : "écarts " + d.map(x => x.toExponential(2)).join(" "); };
const enN = (id, nom, p = () => 1) => chaque(id, nom, (t, a) => { const I = lireB(lisG(t)); return tend(n => p(n) * val(I, { n }), num(a.valeur)); });
const sansCadre = c => c.replace(/^\$|\$$/g, "");
const grille = [.003, .02, .07, .15, .3, .5, .7, .9, .999, 1.001, 1.2, 1.7, 2.5, 3, 4, 6, 9, 15, 30];
const unique = (a, ok) => { const l = a.choix.map(ok); return l.filter(Boolean).length === 1 && l[+a.valeur] ? "" : "bons choix : " + l.map(Number).join(""); };
const dansI = (I, x) => { const [, a, b] = I.match(/^\{?[[\]]\}?(.*?)\\,;\\,(.*?)[[\]]$/); return x >= num(a) && (b.includes("infty") || x <= num(b)); }, bouts = I => { const [, a, b] = I.match(/^\{?[[\]]\}?(.*?)\\,;\\,(.*?)[[\]]$/); return [num(a), borne(b)]; };
const integrable = (s, A, B) => converge(fT(s), A, B);
const deriv = (F, x, k = 1, h = .02) => { const D = h => { let s = 0, c = 1; for (let i = 0; i <= k; i++) { s += (i % 2 ? -1 : 1) * c * F(x + (k / 2 - i) * h); c = c * (k - i) / (i + 1); } return s / h ** k; }; return (4 * D(h / 2) - D(h)) / 3; };
/* Enveloppe d'une famille : borne supérieure en p à t fixé. Est-elle intégrable sur ]0, +∞[ ? */
const enveloppe = (s, l, P) => { const f = C(s), S = t => { let m = 0; for (const p of P) m = Math.max(m, Math.abs(f({ t, [l]: p }))); return m; }, A = (u, v) => { let s = 0; const n = 240, h = (v - u) / n; for (let k = 0; k < n; k++) { const x = 10 ** (u + (k + .5) * h); s += S(x) * x * h * Math.LN10; } return s; }; return A(-5, -3) + A(3, 5) < .12; };

/* ---------- 29.1 ---------- */
["La limite d'une intégrale", "Une puissance qui coupe en 1", "Deux régimes", "Une puissance n, une exponentielle"].forEach(n => enN("convergence-dominee", n));
chaque("convergence-dominee", "Le bon chapeau", (t, a) => { const [f, I] = m(t, /f_n\(t\)=(.*?)\$ sur \$(.*?)\$/), F = C(f), [A, B] = bouts(I); return unique(a, c => { c = sansCadre(c); if (/n/.test(c.replace(/\\(sin|infty)/g, ""))) return false; const G = fT(c); return grille.filter(x => dansI(I, x)).every(x => { for (let n = 1; n < 60; n++) if (Math.abs(F({ t: x, n })) > G(x) + 1e-12) return false; return true; }) && integrable(c, A, B); }); });
const NN = [...new Set(Array.from({ length: 150 }, (_, k) => Math.round(1.12 ** k)))].slice(0, 160);
chaque("convergence-dominee", "Dominée ou pas ?", (t, a) => coches(a, c => enveloppe(sansCadre(c), "n", NN)));
chaque("convergence-dominee", "Une aire qui s'échappe", (t, a) => { const f = m(t, /f_n\(t\)=(.*?)\$ sur/)[0], F = n => integ(fT(f, { n }), 0, Infinity), u = F(50), v = F(5000); return /infty/.test(a.valeur) ? (v > 50 * u * .9 ? "" : "limite finie") : tend(F, num(a.valeur), [50, 500, 5000]); });

/* ---------- 29.2 ---------- */
["Tout se passe en 0", "Tout se passe en 1", "Des bornes qui bougent", "Presque une exponentielle"].forEach(n => enN("limites-integrales", n));
chaque("limites-integrales", "La bonne loupe", (t, a) => { const I = lireB(t.replace("\\frac{\\mathrm{d}t}{(1+t)^n}", "\\frac{1}{(1+t)^n}\\,\\mathrm{d}t")), n = 1e4, f = fT(I.s, { n }), T0 = val(I, { n }), inv = { "u=nt": u => u / n, "u=t\\sqrt n": u => u / Math.sqrt(n), "u=t^n": u => u ** (1 / n), "u=n^2t": u => u / n / n }; return unique(a, c => { const g = inv[sansCadre(c)], lo = g(.02), hi = Math.min(g(50), I.B({ n })); return lo < hi && integC(f, lo, hi, [1]) / T0 > .7; }); });
enN("limites-integrales", "Un équivalent en racine de n", n => Math.sqrt(n)); enN("limites-integrales", "Un logarithme inattendu", n => n);

/* ---------- 29.3 ---------- */
["L'aire d'une couche", "Autour de π²/6", "Un cosinus hyperbolique", "Avec des puissances quatrièmes"].forEach(n => calc("terme-a-terme", n, 1e-5));
const serie = (s, e, N = 3000) => { const z = s.match(/^(\d*)\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*)$/), f = C(z[3]); let r = 0; for (let n = N; n >= +z[2]; n--) r += f({ ...e, n }); return r * (z[1] ? +z[1] : 1); };
chaque("terme-a-terme", "Le bon développement", (t, a) => { const f = fT(m(t, /, \$(.*?)\$ est égal/)[0]); return unique(a, c => [.3, 1, 2.2].every(x => proche(serie(sansCadre(c), { t: x }, 200), f(x), 1e-9))); });
chaque("terme-a-terme", "Le théorème s'applique-t-il ?", (t, a) => { const [f, v] = m(t, /f_n\(t\)=(.*?)\$ pour[^]*\\mathrm\{d\}t=(.*?)\$/), F = C(f), G = C(v); for (const n of [1, 2, 5]) if (!proche(integ(x => Math.abs(F({ t: x, n })), 0, Infinity), G({ n }), 1e-5)) return "intégrale annoncée fausse"; return (Math.log2(G({ n: 1000 }) / G({ n: 2000 })) > 1.05) === choisi(a).startsWith("Oui") ? "" : "autre nature"; });
chaque("terme-a-terme", "Quand l'échange est faux", (t, a) => { const [p, f] = m(t, /geqslant\s?(\d)\$, soit \$f_n\(t\)=(.*?)\$ sur/), F = C(f), S = x => { let s = 0; for (let n = +p; n * x < 60; n++) s += F({ t: x, n }); return s; }; if (!/\\int_0\^\{\+\\infty\}\\left\(\\sum/.test(t)) return eg(a, [2, 3, 4, 5, 6, 7].reduce((s, n) => s + integ(x => F({ t: x, n }), 0, Infinity), 0), 1e-6); let s = 0; const h = .02; for (let u = -7; u < 5; u += h) { const x = Math.exp(u); s += S(x) * x * h; } return Math.abs(s - num(a.valeur)) < .012 * num(a.valeur) ? "" : "trouvé " + s; });

/* ---------- 29.4 ---------- */
/* Somme alternée : moyennes répétées des sommes partielles. */
const alternee = s => { const f = C(s); let r = 0, L = []; for (let n = 0; n < 640; n++) { r += f({ n }); if (n >= 600) L.push(r); } while (L.length > 1) L = L.slice(1).map((x, i) => (x + L[i]) / 2); return L[0]; }, terme = t => m(t, /\\sum_\{n=0\}\^\{\+\\infty\}(.*?)\$/)[0];
chaque("sommes-partielles", "Quelle intégrale ?", (t, a) => { const v = alternee(terme(t)); return unique(a, c => { const z = sansCadre(c), I = lireI(z); return proche(integ(fT(I.s), I.A, I.B), v, 1e-6); }); });
["Des voisines de ln 2", "Des voisines de π/4", "Un produit au dénominateur"].forEach(n => chaque("sommes-partielles", n, (t, a) => eg(a, alternee(terme(t)), 1e-8)));
chaque("sommes-partielles", "Plan A ou plan B ?", (t, a) => { const [I, f] = m(t, /sur \$(.*?)\$, avec \$f_n\(t\)=(.*?)\$/), F = C(f), [A, B] = bouts(I), J = n => integ(x => Math.abs(F({ t: x, n })), A, B); return (Math.log2(J(200) / J(400)) > 1.2) === choisi(a).startsWith("Plan A") ? "" : "autre plan"; });
chaque("sommes-partielles", "Un chapeau pour les sommes partielles", (t, a) => { const [I, f] = m(t, /Sur \$(.*?)\$, soit \$f_n\(t\)=(.*?)\$/), F = C(f), [A, B] = bouts(I); return unique(a, c => { c = sansCadre(c); if (/N/.test(c)) return false; const G = fT(c); return grille.concat(A === 0 && I[0] === "[" ? [0] : []).filter(x => x < B).every(x => { let s = 0; for (let n = 0; n < 40; n++) { s += F({ t: x, n }); if (Math.abs(s) > G(x) + 1e-12) return false; } return true; }) && integrable(c, A, B); }); });
calc("sommes-partielles", "Une exponentielle au dénominateur", 1e-5);

/* ---------- 29.5 ---------- */
const domaine = (id, nom) => chaque(id, nom, (t, a) => { const I = lireI(t); return inter(a, x => converge(fT(I.s, { x }), I.A, I.B)); });
domaine("parametre-continuite", "Pour quels x ?");
const lisA = A => A === "\\mathbb{R}" ? [-30, -7, -2.2, -1, -.3, 0, .2, 1, 1.6, 3, 11, 40] : (([a, b]) => b === Infinity ? [a, a + .01, a + .4, a + 1, a + 3, a + 10, a + 60] : [0, .1, .4, .8, 1].map(u => a + u * (b - a)))(bouts(A));
chaque("parametre-continuite", "Un chapeau sans x", (t, a) => { const [A, I, f] = m(t, /Pour \$x\\in\s?(.*?)\$ et \$t\\in\s?(.*?)\$, quel chapeau convient pour \$f\(x,t\)=(.*?)\$ \?/), F = C(f), [u, v] = bouts(I); return unique(a, c => { c = sansCadre(c); if (/x/.test(c)) return false; const G = fT(c); return lisA(A).every(x => grille.filter(y => y >= u && y <= v).every(y => Math.abs(F({ x, t: y })) <= G(y) + 1e-12)) && integrable(c, u, v); }); });
const enX = (id, nom, p = () => 1, X = u => 1 / u, K) => chaque(id, nom, (t, a) => { const I = lireB(lisG(t)); return tend(u => p(X(u)) * val(I, { x: X(u) }), num(a.valeur), K); });
enX("parametre-continuite", "Une limite par continuité", undefined, undefined, [50, 200, 800]);
const XX = [0, ...Array.from({ length: 220 }, (_, k) => 10 ** (-7 + k * 14 / 219))];
chaque("parametre-continuite", "Un même chapeau pour tous les x ?", (t, a) => coches(a, c => enveloppe(sansCadre(c), "x", XX) && enveloppe(sansCadre(c).replace(/^x\\,e\^\{-t\}$/, "x"), "x", XX)));
chaque("parametre-continuite", "Un saut en zéro", (t, a) => eg(a, val(lireB(t), { x: 1e-3 }), 1e-6));
const enFonction = (id, nom, X, F, tol = 1e-5) => chaque(id, nom, (t, a) => { const l = F(t), P = X(t); return P.every(x => proche(l(x), num(a.valeur, { x }), tol)) ? "" : "autre fonction : " + P.map(l); });
enFonction("parametre-continuite", "Une valeur absolue", t => { const [b] = m(t, /0\\,;\\,(\d)/); return [.2, .5, .85].map(u => u * b); }, t => { const I = lireI(t); return x => integC(fT(I.s, { x }), I.A, I.B, [x]); }, 1e-7);
chaque("parametre-continuite", "Combler un trou", (t, a) => { if (/Sans refaire/.test(t)) { const I = lireI(t), [x] = m(t, /donne \$g\((\d)\)/); const g = m(t, /\\mathrm\{d\}t=(.*?)\$\. Sans/)[0]; if (!proche(val(lireB(t), { x: 7.3 }), num(g, { x: 7.3 }), 1e-6)) return "formule annoncée fausse"; return eg(a, val(lireB(t), { x: +x }), 1e-6); } const I = lireI(t), g = m(t, /\\mathrm\{d\}t=(.*?)\$/)[0]; if (!proche(val(lireB(t), { x: .4 }), num(g, { x: .4 }), 1e-6)) return "formule annoncée fausse"; return eg(a, valeur(t.slice(t.indexOf("Que vaut"))), 1e-6); });

/* ---------- 29.6 ---------- */
enX("parametre-limites", "Lire la valeur initiale", x => x, u => u); enX("parametre-limites", "Lire la valeur finale", x => x);
chaque("parametre-limites", "Vers une borne du domaine", (t, a) => { const I = lireB(t), z = /0\^\+\$, de/.test(t); return tend(u => val(I, { x: z ? 1 / u : u }), num(a.valeur), [4e2, 4e3, 4e4]); });
enX("parametre-limites", "Un équivalent en c/x", x => x, u => u); enX("parametre-limites", "Quand h s'annule en zéro", x => x * x, u => u); enX("parametre-limites", "Une puissance très grande", x => x, u => u); enX("parametre-limites", "Une cloche de plus en plus étroite", x => Math.sqrt(x), u => u);

/* ---------- 29.7 ---------- */
const PTS = [[.7, 1.3], [1.2, .6], [.8, 1.9], [2.1, .4]];
const partielle = (id, nom, k) => chaque(id, nom, (t, a) => { const F = C(m(t, /f\(x,t\)=(.*?)\$/)[0]), K = k(t); return PTS.every(([x, y]) => { const u = deriv(z => F({ x: z, t: y }), x, K, K > 3 ? .03 : .01), v = num(a.valeur, { x, t: y }); return Math.abs(u - v) < 2e-3 * Math.max(.3, Math.abs(v)); }) ? "" : "autre dérivée"; });
partielle("parametre-derivee", "Dériver par rapport à x", () => 1);
chaque("parametre-derivee", "La pente au départ", (t, a) => { const I = lireB(t); return eg(a, deriv(x => val(I, { x }), 0, 1, 2e-4), 2e-3); });
const domine = (id, nom, K) => chaque(id, nom, (t, a) => { const [f, A] = m(t, /\\int_0\^\{\+\\infty\}(.*?)\\,\\mathrm\{d\}t\$ est de classe \$C\^\d\$ sur \$(.*?)\$/), F = C(f), k = K(t); return unique(a, c => { c = sansCadre(c); if (/x/.test(c)) return false; const G = fT(c); return lisA(A).filter(x => Math.abs(x) < 20).map(x => A === "\\mathbb{R}" ? x : x + .06).every(x => grille.filter(y => y > .05 && y < 10).every(y => Math.abs(deriv(z => F({ x: z, t: y }), x, k, k > 3 ? .05 : .01)) <= G(y) * (1 + 1e-3) + 1e-4)) && integrable(c, 0, Infinity); }); });
domine("parametre-derivee", "Que faut-il dominer ?", () => 1);
const derF = t => { const I = lireB(t); return x => deriv(z => val(I, { x: z }), x, 1, .02); };
enFonction("parametre-derivee", "Une dérivée plus simple que la fonction", () => [.8, 1.4, 2.3], derF, 1e-4); enFonction("parametre-derivee", "Dériver une transformée de Laplace", () => [1.1, 1.8, 3], derF, 1e-4);
enFonction("parametre-derivee", "Quand la borne dépend de x", () => [.6, 1.1, 1.7], t => { const I = lireB(t), g = x => integ(fT(I.s, { x }), 0, x); return /Calcule \$g'/.test(t) ? x => deriv(g, x, 1, .02) : g; }, 1e-4);
calc("parametre-derivee", "Dériver pour calculer", 1e-5);

/* ---------- 29.8 ---------- */
chaque("parametre-classe", "Dériver k fois une formule connue", (t, a) => { const [k, x] = m(t, /g\^\{\((\d)\)\}\((\d)\)/).map(Number); return eg(a, /e\^/.test(t) ? integ(u => (-u) ** k * Math.exp(-x * u), 0, Infinity) : integ(u => Math.log(u) ** k * u ** x, 0, 1), 1e-6); });
partielle("parametre-classe", "Une dérivée partielle d'ordre k", t => +m(t, /\\partial\^(\d)f/)[0]); domine("parametre-classe", "Dominer la dernière dérivée", t => +m(t, /d'ordre \$(\d)\$/)[0]);
["Un moment de la cloche", "Plus haut que le moment d'ordre 2", "Dériver un résultat à deux lettres"].forEach(n => calc("parametre-classe", n, 1e-6));
enFonction("parametre-classe", "Une équation différentielle cachée", () => [1.2, 2, 3.1], t => { const I = lireB(t), g = x => val(I, { x }), [c] = m(t, /g''\(x\)\+(\d*)g\(x\)/); return x => deriv(g, x, 2, .04) + (c ? +c : 1) * g(x); }, 2e-4);

/* ---------- 29.9 ---------- */
["Un logarithme au dénominateur", "Une différence d'exponentielles", "La cloche et le cosinus", "Un arc tangente à faire disparaître"].forEach(n => calc("calculer-parametre", n, 1e-5));
chaque("calculer-parametre", "De l'équation à la fonction", (t, a) => { const [d, c] = m(t, /g'\(x\)=(.*?)\$ sur .*?g\(0\)=(\d)/), g = x => num(a.valeur, { x }); return proche(g(0), +c) && [.4, 1.1, -.7].every(x => Math.abs(deriv(g, x) - num(d.replace("g(x)", `(${g(x).toFixed(12)})`), { x })) < 1e-5 * Math.max(1, Math.abs(g(x))) * 40) ? "" : "équation non vérifiée"; });
chaque("calculer-parametre", "Un angle dans une intégrale", (t, a) => { const [x] = m(t, /Calcule \$g\((\d)\)/), I = lireB(t), [d] = m(t, /g'\(x\)=(.*?)\$/); return proche(deriv(z => val(I, { x: z }), 1.7), num(d, { x: 1.7 }), 1e-4) ? eg(a, val(I, { x: +x }), 1e-5) : "dérivée annoncée fausse"; });
chaque("calculer-parametre", "Une constante à l'infini", (t, a) => { const [c, x] = m(t, /Donne \$(\d)\\,g\((\d)\)/).map(Number); return eg(a, c * val(lireB(t), { x }), 1e-5); });

/* ---------- 29.10 ---------- */
chaque("fonction-gamma", "Des valeurs entières", (t, a) => eg(a, num(m(t, /Calcule \$(.*?)\$/)[0]), 1e-9)); chaque("fonction-gamma", "Gamma aux demi-entiers", (t, a) => eg(a, num(m(t, /Calcule \$(.*?)\$/)[0]), 1e-9));
domaine("fonction-gamma", "Un domaine à trouver");
["Reconnaître une fonction Gamma", "Une puissance dans l'exponentielle", "Des logarithmes sous une racine", "Gamma et une série"].forEach(n => calc("fonction-gamma", n, 1e-5));

/* ---------- Valeurs annoncées dans les fiches, les exercices à rédiger et le problème ---------- */
{ const G2 = Math.sqrt(Math.PI) / 2, lg = Math.log, Z2 = Math.PI ** 2 / 6, V = []; const dit = (n, v, e, tol = 1e-5) => V.push([n, v, e, tol]);
  dit("ln(1+t)", 2 * lg(2) - 1, integ(t => lg(1 + t), 0, 1)); dit("moyenne géométrique", integ(t => (1 + t) ** 1e-5, 0, 1) ** 1e5, 4 / Math.E, 1e-4);
  dit("K", integ(u => lg(1 + u) / u, 0, 1), Math.PI ** 2 / 12); { const I = n => integ(t => 1 / (1 + t ** n), 0, 1), n = 400; dit("deux termes", (I(n) - 1 + lg(2) / n) * n * n, Math.PI ** 2 / 12, 1e-2); }
  dit("corps noir", integ(t => t ** 3 / Math.expm1(t), 0, Infinity), Math.PI ** 4 / 15); dit("Sirius", (9900 / 5800) ** 4, 8.5, .01); dit("deux logarithmes", integ(t => lg(t) * lg(1 - t), 0, 1), 2 - Z2);
  dit("sin/(e^t-1)", integ(t => Math.sin(t) / Math.expm1(t), 0, Infinity), Array.from({ length: 2e5 }, (_, n) => 1 / ((n + 1) ** 2 + 1)).reduce((s, x) => s + x) + 5e-6); dit("un sur trois", integ(t => 1 / (1 + t ** 3), 0, 1), lg(2) / 3 + Math.PI / 3 / Math.sqrt(3)); dit("0,836", lg(2) / 3 + Math.PI / 3 / Math.sqrt(3), .836, 1e-3);
  dit("Catalan", integ(t => Math.atan(t) / t, 0, 1), .915966, 1e-5); dit("Catalan bis", -integ(u => lg(Math.tan(u)), 0, Math.PI / 4), .915966, 1e-5);
  { const L = x => integ(t => Math.sqrt(1 + x * x * t * t), 0, 1); dit("câble", L(3.2692), 2, 1e-4); } dit("9!/10^10", 362880 / 1e10, 3.6e-5, .02);
  { const g = x => integ(t => Math.exp(-x * t) / (1 + t), 0, Infinity); let s = 0, f = 1; for (let k = 0; k <= 8; k++) { s += (k % 2 ? -1 : 1) * f / 10 ** (k + 1); f *= k + 1; } if (Math.abs(g(10) - s) > 3.63e-5) V.push(["reste", g(10), s, 0]); dit("-ln x", g(1e-9) / lg(1e9), 1, .05); }
  { const g = x => integ(t => Math.exp(-x * t) / Math.sqrt(1 + t), 0, Infinity); dit("deux bouts", g(1e-6) * Math.sqrt(1e-6 / Math.PI), 1, 5e-3); dit("deux bouts, formule", g(.7), 2 * Math.exp(.7) / Math.sqrt(.7) * integ(w => Math.exp(-w * w), Math.sqrt(.7), Infinity)); }
  { const J = x => integ(t => Math.cos(x * Math.sin(t)), 0, Math.PI) / Math.PI, x = 1.6; dit("Bessel", x * deriv(J, x, 2, .05) + deriv(J, x, 1, .05) + x * J(x), 0, 1e-4); dit("J''(0)", deriv(J, 0, 2, .05), -.5, 1e-4); }
  { const x = 1.3, a = integ(t => Math.exp(-x * t) / (1 + t * t), 0, Infinity); let b = 0; for (let k = 0; k < 60; k++) b += integ(t => Math.sin(t) / (t + x), k * Math.PI, (k + 1) * Math.PI); b += .5 * integ(t => Math.sin(t) / (t + x), 60 * Math.PI, 61 * Math.PI); dit("deux fonctions", a, b, 1e-4); }
  dit("Poisson", integ(t => lg(1 - 1.2 * Math.cos(t) + .36), 0, Math.PI), 0, 1e-6); dit("Poisson dehors", integ(t => lg(1 - 5 * Math.cos(t) + 6.25), 0, Math.PI), 2 * Math.PI * lg(2.5)); dit("noyau", integ(t => .64 / (1 - 1.2 * Math.cos(t) + .36), 0, Math.PI), Math.PI);
  { const x = .9; dit("Gauss", integ(u => Math.exp(-u * u), 0, x) ** 2 + integ(t => Math.exp(-x * x * (1 + t * t)) / (1 + t * t), 0, 1), Math.PI / 4); }
  { const v = n => Math.PI ** (n / 2) / Gam(n / 2 + 1); dit("V3", v(3), 4 * Math.PI / 3); dit("V5", v(5), 8 * Math.PI ** 2 / 15); dit("V6", v(6), Math.PI ** 3 / 6); dit("5,26", v(5), 5.26, 1e-3); dit("5,17", v(6), 5.17, 1e-3); if (!(v(100) < 1e-39)) V.push(["V100", v(100), 0, 0]); for (let n = 2; n < 9; n++) dit("K" + n, v(n) / v(n - 1), integ(t => (1 - t * t) ** ((n - 1) / 2), -1, 1)); for (let n = 1; n < 40; n++) if (n !== 5 && v(n) >= v(5)) V.push(["maximum", n, 5, 0]); }
  dit("À toi 29.1", (() => { const n = 1e6; return integ(t => n * Math.log(1 + 1 / n / (1 + t * t)), 0, Infinity); })(), Math.PI / 2, 1e-4); dit("À toi 29.5", integ(t => t ** .4 / (1 + t), 0, 1) + integ(t => t ** 1.4 / (1 + t), 0, 1), 1 / 1.4); dit("À toi 29.7", -integ(t => t * Math.exp(-t) * Math.sin(.8 * t), 0, Infinity), -1.6 / 1.64 ** 2);
  /* Problème */
  const K = k => integ(p => 1 / Math.sqrt(1 - k * k * Math.sin(p) ** 2), 0, Math.PI / 2), M = (a, b) => { for (let i = 0; i < 40; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return a; }, I = (a, b) => integ(p => 1 / Math.hypot(a * Math.cos(p), b * Math.sin(p)), 0, Math.PI / 2);
  for (const k of [.2, .5, .8, .95]) { let c = 1, s = 0; for (let n = 0; n < 900; n++) { s += c * c * k ** (2 * n); c *= (2 * n + 1) / (2 * n + 2); } dit("série de K", K(k), Math.PI / 2 * s); dit("K et M", K(k), Math.PI / 2 / M(1, Math.sqrt(1 - k * k))); const q = 2 * K(k) / Math.PI; if (q < 1 + k * k / 4 || q > 1 + k * k / 4 / (1 - k * k)) V.push(["encadrement", q, k, 0]); if (K(k) < integ(p => 1 / Math.hypot(p, Math.sqrt(1 - k * k)), 0, Math.PI / 2)) V.push(["minoration", K(k), k, 0]); }
  dit("I(a,b)", I(3, 1.2), I(2.1, Math.sqrt(3.6))); dit("I et t", I(3, 1.2), integ(t => 1 / Math.sqrt((t * t + 9) * (t * t + 1.44)), 0, Infinity));
  const r = 2 * K(.5) / Math.PI, d3 = 86400 * (2 * K(Math.sin(Math.PI / 120)) / Math.PI - 1), d2 = 86400 * (2 * K(Math.sin(Math.PI / 180)) / Math.PI - 1); dit("60 degrés", r, 1.0732, 5e-5); dit("oscillation", 1 / (r - 1), 13.7, 5e-3); if (Math.ceil(1 / (r - 1)) !== 14) V.push(["quatorzième", 1 / (r - 1), 14, 0]); dit("3 degrés", d3, 14.8, 5e-3); dit("2 degrés", d2, 6.6, 5e-3); dit("avance", d3 - d2, 8.2, 1e-2);
  V.forEach(([n, v, e, tol]) => { faits++; if (!proche(v, e, tol)) { ko++; console.log("ECART valeur", n, v, e); } }); }
const tous = Object.entries(E).flatMap(([id, e]) => e.exos.map(x => id + "|" + x.nom)), relus = tous.filter(x => !faitsNoms.has(x.replace("|", "")));
if (FAUX) { const non = [...faitsNoms].filter(x => !reperes.has(x)); console.log(`Réponses faussées : ${reperes.size} exercices sur ${faitsNoms.size} repérés.`, non.join(" ; ")); }
else console.log(`${faits} calculs, ${ko} écart(s). Exercices recalculés : ${faitsNoms.size}. Relus seulement : ${relus.length} (${relus.map(x => x.split("|")[1]).join(", ")}).`);
process.exitCode = ko && !FAUX ? 1 : 0;
