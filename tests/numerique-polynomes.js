/* Contrôle indépendant du chapitre 10 : on relit les formules de l'énoncé avec un petit évaluateur en nombres complexes, et on refait chaque
   calcul par une autre voie : coefficients par transformée de Fourier, multiplicités et degrés par variation de l'argument, coefficients des
   éléments simples par moyenne sur un cercle, PGCD par l'algorithme d'Euclide en entiers exacts, dés par énumération complète. Rien n'est
   repris du code qui a fabriqué la réponse.   Usage : node tests/numerique-polynomes.js 200 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "problemes-polynomes.js"].map(src).join("\n") + "\nreturn { Alea, E: EXOS_POLYNOMES, PB: PROBLEMES_POLYNOMES };")();
const T = String.raw, N = +process.argv[2] || 200; let ko = 0, faits = 0; const faitsNoms = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; try { r = f(q.enonce, q.attendu, q); } catch (x) { r = x.message; } if (r) { ko++; console.log("ÉCART", id, "|", nom, "|", q.enonce.slice(0, 400), "| attendu", JSON.stringify(q.attendu.valeur), "|", r); if (ko > 25) process.exit(1); } } };

/* ---------- Nombres complexes et lecture des formules ---------- */
const C = (x, y = 0) => [x, y], add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1]], mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], div = (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }, mod = a => Math.hypot(...a);
const pui = (a, n) => { if (n > 20) { const r = mod(a) ** n, t = Math.atan2(a[1], a[0]) * n; return [r * Math.cos(t), r * Math.sin(t)]; } let r = C(1); for (let k = 0; k < n; k++) r = mul(r, a); return r; };
const ev = (t, v) => { if (typeof v === "number") v = C(v); if (Array.isArray(v)) v = { X: v, x: v }; const s = t.replace(/\\left|\\right|\\[Bb]ig|\\,|\s/g, ""); let i = 0;
  const arg = () => { if (s[i] === "{") { i++; const r = S(); if (s[i++] !== "}") throw Error("test : accolade dans " + t); return r; } return C(+s[i++]); };
  const A = () => { if (s.startsWith("\\frac", i)) { i += 5; const a = arg(), b = arg(); return div(a, b); } if (s.startsWith("\\ln", i)) { i += 3; const u = A(); if (Math.abs(u[1]) > 1e-12 || u[0] <= 0) throw Error("test : ln"); return C(Math.log(u[0])); } if (s[i] === "(") { i++; const r = S(); if (s[i++] !== ")") throw Error("test : parenthèse dans " + t); return r; } const d = s.slice(i).match(/^\d+/); if (d) { i += d[0].length; return C(+d[0]); } if (s[i] === "i") { i++; return C(0, 1); } if (s[i] in v) return v[s[i++]]; throw Error("test : lecture de " + t + " en " + s.slice(i)); };
  const P = () => { let r = null; while (i < s.length && !/[-+)}]/.test(s[i])) { if (s.startsWith("\\times", i)) { i += 6; continue; } let a; if (s[i] === "-") break; a = A(); if (s[i] === "^") { i++; let n; if (s[i] === "{") { const x = s.slice(i).match(/^\{(\d+)\}/); n = +x[1]; i += x[0].length; } else n = +s[i++]; a = pui(a, n); } r = r ? mul(r, a) : a; if (s.startsWith("\\times", i) && s[i + 6] === "-") { i += 7; r = mul(r, C(-1)); } } if (!r) throw Error("test : terme vide dans " + t); return r; };
  const S = () => { let r = C(0), g = 1, un = true; if (s[i] === "-") { g = -1; i++; } else if (s[i] === "+") i++; while (un || s[i] === "+" || s[i] === "-") { if (!un) g = s[i++] === "+" ? 1 : -1; un = false; r = add(r, P(), g); } return r; };
  const r = S(); if (i < s.length) throw Error("test : reste de " + t); return r; };
const re1 = t => { const r = ev(t, {}); if (Math.abs(r[1]) > 1e-9) throw Error("non réel"); return r[0]; }, rep = a => String(a.valeur).split(";").map(re1);
const egal = (a, l) => { const r = rep(a); return r.length === l.length && r.every((x, i) => Math.abs(x - l[i]) < 1e-6 * (1 + Math.abs(x))) ? "" : "trouvé " + l.join(" ; "); }, dol = c => m(c, /^\$([\s\S]*)\$$/)[0];
const coches = (a, f) => { const l = a.choix.map((c, i) => f(c, i) ? i : -1).filter(i => i >= 0).join(";"); return l !== String(a.valeur) ? "trouvé " + l : ""; };
/* Coefficients d'un polynôme donné par une formule ou une fonction : transformée de Fourier sur 48 points du cercle unité. */
const net = p => { const M = Math.max(1, ...p.map(Math.abs)); p = p.map(x => Math.abs(x - Math.round(x)) < 1e-9 * M ? Math.round(x) + 0 : x); while (p.length > 1 && !p[p.length - 1]) p.pop(); return p; }, deg = p => p.length === 1 && !p[0] ? -Infinity : p.length - 1;
const co = f => { const n = 48, g = typeof f === "string" ? z => ev(f, z) : f, v = Array.from({ length: n }, (_, k) => g([Math.cos(2 * Math.PI * k / n), Math.sin(2 * Math.PI * k / n)])); return net(v.map((_, j) => v.reduce((s, y, k) => add(s, mul(y, [Math.cos(2 * Math.PI * k * j / n), -Math.sin(2 * Math.PI * k * j / n)])), C(0))[0] / n)); };
const val = (p, x) => p.reduceRight((s, c) => s * x + c, 0), pareil = (p, q) => p.length === q.length && p.every((x, k) => Math.abs(x - q[k]) < 1e-6 * (1 + Math.abs(x))) ? "" : "trouvé " + JSON.stringify(q), prod = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { r[i + j] += a * b; })); return net(r); }, som = (p, q, k = 1) => net(Array.from({ length: Math.max(p.length, q.length) }, (_, i) => (p[i] || 0) + k * (q[i] || 0))), der = p => p.length === 1 ? [0] : p.slice(1).map((c, k) => c * (k + 1));
const comb = (n, k) => k ? comb(n, k - 1) * (n - k + 1) / k : 1, rp = a => co(String(a.valeur));
/* Zéros moins pôles dans le disque de centre a et de rayon r : variation de l'argument. */
const tour = (f, a, r) => { const g = typeof f === "string" ? z => ev(f, z) : f, n = 720; let s = 0, u = g([a + r, 0]); for (let k = 1; k <= n; k++) { const w = g([a + r * Math.cos(2 * Math.PI * k / n), r * Math.sin(2 * Math.PI * k / n)]), q = div(w, u); s += Math.atan2(q[1], q[0]); u = w; } return Math.round(s / 2 / Math.PI); };
/* Coefficient de 1/(X−a)^k : moyenne de F(z)(z−a)^k sur un cercle qui n'entoure que a. */
const laurent = (f, a, k = 1, r = .3) => { if (typeof a === "number") a = C(a); let s = C(0); const n = 96; for (let j = 0; j < n; j++) { const h = [r * Math.cos(2 * Math.PI * j / n), r * Math.sin(2 * Math.PI * j / n)]; s = add(s, mul(ev(f, add(a, h)), pui(h, k))); } return [s[0] / n, s[1] / n]; }, reL = (f, a, k) => { const v = laurent(f, a, k); if (Math.abs(v[1]) > 1e-7) throw Error("non réel"); return v[0]; };
/* Euclide exact sur des polynômes entiers (pseudo-division, puis on retire le facteur commun des coefficients). */
const ent = p => p.map(x => { if (Math.abs(x - Math.round(x)) > 1e-4) throw Error("test : coefficient non entier"); return BigInt(Math.round(x)); }), ab = x => x < 0n ? -x : x, gg = (a, b) => b ? gg(b, a % b) : ab(a), prim = p => { while (p.length > 1 && !p[p.length - 1]) p.pop(); const g = p.reduce(gg, 0n) || 1n; return p.map(x => x / g); };
const reste = (a, b) => { a = a.slice(); while (a.length >= b.length && !(a.length === 1 && !a[0])) { const l = b[b.length - 1], c = a[a.length - 1], d = a.length - b.length; a = a.map((x, i) => x * l - (i >= d ? c * b[i - d] : 0n)); a.pop(); if (!a.length) a = [0n]; a = prim(a); } return a; }, euclide = (p, q) => { let a = prim(ent(p)), b = prim(ent(q)); while (b.length > 1 || b[0]) [a, b] = [b, b.length === 1 ? [0n] : reste(a, b)]; return a.map(Number).map((x, _, l) => x / l[l.length - 1]); }, divise = (b, a) => { const r = reste(prim(ent(a)), prim(ent(b))); return r.length === 1 && !r[0]; };
const P1 = t => m(t, /\$P=(.*?)\$/)[0], AB = t => [m(t, /\$A=(.*?)\$/)[0], m(t, /\$B=(.*?)\$/)[0]], racines = t => [...t.matchAll(/P\((-?\d+)\)=(-?\d+)/g)].map(x => [+x[1], +x[2]]);
const passe = (p, l, d) => p.length > d + 1 ? "degré" : l.some(([x, y]) => Math.abs(val(p, x) - y) > 1e-6) ? "ne passe pas par les points" : "", points = t => m(t, /x_1=(-?\d+)\$, \$x_2=(-?\d+)\$ et \$x_3=(-?\d+)/).map(Number), lag = (l, i, x) => l.reduce((s, a, j) => j === i ? s : s * (x - a) / (l[i] - a), 1);

/* ---------- 10.1 ---------- */
chaque("polynomes-degre", "Développer un produit", (t, a) => pareil(rp(a), co(m(t, /\$(.*?)\$/)[0])));
const degDom = (t, a) => { const p = co(m(t, /dominant \$c\$ de \$(.*?)\$/)[0]); return egal(a, [deg(p), p[deg(p)]]); };
chaque("polynomes-degre", "Degré et coefficient dominant", degDom); chaque("polynomes-degre", "Quand le degré chute", degDom);
chaque("polynomes-degre", "Un seul coefficient", (t, a) => { const [p, q, k] = m(t, /\$P=(.*?)\$ et \$Q=(.*?)\$.*coefficient de \$X\^?\{?(\d*)\}?\$/); return egal(a, [co(`(${p})(${q})`)[+k || 1] || 0]); });
chaque("polynomes-degre", "Composer", (t, a) => { const [p, q] = m(t, /\$P=(.*?)\$\. Développe \$P\((.*)\)\$/); return pareil(rp(a), co(z => ev(p, ev(q, z)))); });
chaque("polynomes-degre", "Le carré d'un polynôme", (t, a) => { const p = rp(a); return p[p.length - 1] !== 1 ? "non unitaire" : pareil(prod(p, p), co(m(t, /^\$(.*?)\$/)[0])); });
chaque("polynomes-degre", "Calculer un degré", (t, a) => { const p = +m(t, /\\deg P=(\d+)/)[0], q = +m(t, /\\deg Q=(\d+)/)[0], P = z => add(pui(z, p), C(3)), Q = z => add(pui(z, q), z, -2); let k = 0; const e = m(t, /degré de \$(.*?)\$/)[0].replace(/\(P\\circ Q\)|P\\circ Q/, "R").replace(/P\(X\^\{(\d)\}\)/, (_, d) => { k = +d; return "S"; }), g = x => { const z = C(x); return mod(ev(e, { X: z, P: P(z), Q: Q(z), R: P(Q(z)), S: P(pui(z, k)) })); }; return egal(a, [Math.round(Math.log(g(80) / g(40)) / Math.log(2))]); });
/* ---------- 10.2 ---------- */
const euc = t => m(t, /division euclidienne de \$(.*?)\$ par \$(.*?)\$/).map(co);
chaque("division-polynomes", "Trouver le quotient", (t, a) => { const [A, B] = euc(t); return deg(som(A, prod(B, rp(a)), -1)) >= deg(B); });
chaque("division-polynomes", "Trouver le reste", (t, a) => { const [A, B] = euc(t), R = rp(a); return deg(R) >= deg(B) || !divise(B, som(A, R, -1)); });
chaque("division-polynomes", "Diviser par $X-a$", (t, a) => { const [A, B] = euc(t); return egal(a, [val(A, -B[0] / B[1])]); });
chaque("division-polynomes", "Qui divise ?", (t, a) => { const A = co(m(t, /\$A=(.*?)\$/)[0]); return coches(a, c => divise(co(dol(c)), A)); });
chaque("division-polynomes", "Un reste avec deux valeurs", (t, a) => passe(rp(a), racines(t), 1));
chaque("division-polynomes", "Imposer une divisibilité", (t, a) => { const [B, c] = m(t, /que \$(.*?)\$ divise \$X\^3\+aX\^2\+bX(.*?)\$/), [u, v] = rep(a); return !divise(co(B), [+c, v, u, 1]); });
chaque("division-polynomes", "Très grands exposants", (t, a) => { const [A, B] = m(t, /division de \$(.*?)\$ par \$(.*?)\$/), b = co(B), R = rp(a); if (deg(R) >= deg(b)) return "degré"; let n = 0; for (let k = 0; k < 12; k++) { const z = [Math.cos(Math.PI * k / 6), Math.sin(Math.PI * k / 6)]; if (mod(ev(B, z)) > 1e-9) continue; n++; if (mod(add(ev(A, z), ev(String(a.valeur), z), -1)) > 1e-6) return "valeur en une racine"; } return n !== deg(b) && "racines vues : " + n; });
/* ---------- 10.3 ---------- */
chaque("racines-multiplicite", "Évaluer avec Horner", (t, a) => egal(a, [ev(P1(t), +m(t, /P\((-?\d+)\)/)[0])[0]]));
const facteurs = (v, irr) => { const s = v.replace(/^-?\d*/, ""), l = [...s.matchAll(/(?:\(([^()]*)\)|(X))(?:\^\{?(\d+)\}?)?/g)]; if (l.map(x => x[0]).join("") !== s) return "écriture " + v; for (const x of l) { const p = co(x[1] || "X"), d = deg(p); if (d !== 1 && !(irr && d === 2 && p[1] ** 2 - 4 * p[0] * p[2] < -1e-9)) return "facteur réductible " + x[0]; } return ""; };
chaque("racines-multiplicite", "Finir une factorisation", (t, a) => facteurs(a.valeur) || pareil(rp(a), co(P1(t))));
const multi = (t, a) => egal(a, [tour(P1(t), +m(t, /racine \$(-?\d+)\$/)[0], .05)]);
chaque("racines-multiplicite", "Lire une multiplicité", multi);
chaque("racines-multiplicite", "Somme et produit", (t, a) => { const p = co(P1(t)), n = deg(p), r = []; for (let x = -12; x <= 12; x++) if (Math.abs(val(p, x)) < 1e-6) for (let k = tour(P1(t), x, .4); k > 0; k--) r.push(x); return r.length !== n ? "racines vues : " + r : egal(a, [r.reduce((s, x) => s + x, 0), r.reduce((s, x) => s * x, 1)]); });
const rac2 = p => { const D = p[1] ** 2 - 4 * p[0] * p[2], s = Math.sqrt(Math.abs(D)), d = 2 * p[2]; return D >= 0 ? [C((-p[1] + s) / d), C((-p[1] - s) / d)] : [[-p[1] / d, s / d], [-p[1] / d, -s / d]]; };
chaque("racines-multiplicite", "Sans calculer les racines", (t, a) => { const [u, v] = rac2(co(m(t, /complexes de \$(.*?)\$/)[0])), e = m(t, /Calcule \$(.*?)\$/)[0].replace(/\\alpha/g, "a").replace(/\\beta/g, "b"), w = ev(e.replace(/\\frac(\d)([ab])/g, "\\frac{$1}{$2}"), { a: u, b: v }); return Math.abs(w[1]) > 1e-7 ? "non réel" : egal(a, [w[0]]); });
chaque("racines-multiplicite", "Reconstituer le polynôme", (t, a) => { const [d, s, x, y] = m(t, /qui a \$(-?\d+)\$ pour racine double, \$(-?\d+)\$ pour racine simple, et tel que \$P\((-?\d+)\)=(-?\d+)/).map(Number), p = rp(a); return deg(p) !== 3 || tour(a.valeur, d, .4) !== 2 || tour(a.valeur, s, .4) !== 1 || Math.abs(val(p, x) - y) > 1e-6; });
/* Racines d'un polynôme de degré 3 : méthode de Weierstrass. */
const racN = p => { const n = deg(p), l = p[n]; let z = Array.from({ length: n }, (_, k) => pui([.4, .9], k + 1)); for (let t = 0; t < 400; t++) z = z.map((x, i) => { let d = C(l); z.forEach((y, j) => { if (j !== i) d = mul(d, add(x, y, -1)); }); return add(x, div(p.reduceRight((s, c) => add(mul(s, x), C(c)), C(0)), d), -1); }); return z; };
chaque("racines-multiplicite", "Relations entre coefficients et racines", (t, a) => { const z = racN(co(P1(t))), e = m(t, /Calcule \$(.*?)\$/)[0].replace(/x_(\d)/g, (_, d) => "abc"[d - 1]), w = ev(e.replace(/\\frac(\d)([abc])/g, "\\frac{$1}{$2}"), { a: z[0], b: z[1], c: z[2] }); return Math.abs(w[1]) > 1e-5 || Math.abs(w[0] - rep(a)[0]) > 1e-5 ? "trouvé " + w : ""; });
/* ---------- 10.4 ---------- */
const dn = (p, k) => k ? dn(der(p), k - 1) : p, fact = n => n ? n * fact(n - 1) : 1;
chaque("derivation-taylor", "Dériver deux fois", (t, a) => pareil(rp(a), net(dn(co(P1(t)), 2))));
chaque("derivation-taylor", "Écrire avec Taylor", (t, a) => { const c = rep(a), u = (m(t, /c_1(\(.*?\)|X)/)[0]).replace(/[()]/g, ""); return pareil(co(z => c.reduce((s, x, k) => add(s, pui(ev(u, z), k), x), C(0))), co(P1(t))); });
chaque("derivation-taylor", "Trouver une multiplicité", multi);
const ordre = s => s[0] === "'" ? s.length : +m(s, /\((\d+)\)/)[0];
chaque("derivation-taylor", "Dérivées en zéro", (t, a) => { const k = ordre(m(t, /vaut \$P(?:\^\{)?(.*?)\}?\(0\)/)[0]); return egal(a, [val(dn(co(P1(t)), k), 0)]); });
chaque("derivation-taylor", "Imposer une racine double", (t, a) => { const [r, c] = m(t, /que \$(-?\d+)\$ soit racine double de \$X\^3\+aX\^2\+bX(.*?)\$/).map(Number), [u, v] = rep(a), p = [c, v, u, 1]; return Math.abs(val(p, r)) + Math.abs(val(der(p), r)) > 1e-6 || Math.abs(val(dn(p, 2), r)) < 1e-6; });
chaque("derivation-taylor", "Retrouver le polynôme", (t, a) => { const p = rp(a), l = [...t.matchAll(/P('*)\((-?\d+)\)=(-?\d+)/g)]; return deg(p) > 2 || l.length !== 3 || l.some(x => Math.abs(val(dn(p, x[1].length), +x[2]) - x[3]) > 1e-6); });
chaque("derivation-taylor", "Une dérivée d'ordre élevé", (t, a) => { const [o, x] = m(t, /Calcule \$P(?:\^\{)?(.*?)\}?\((-?\d+)\)\$/), u = laurent(P1(t).replace(/^/, ""), +x, 0); const k = ordre(o), c = co(z => ev(P1(t), add(z, C(+x)))); return egal(a, [fact(k) * c[k]]); });
/* ---------- 10.5 ---------- */
chaque("polynomes-irreductibles", T`Factoriser sur $\mathbb{R}$`, (t, a) => facteurs(a.valeur, true) || pareil(rp(a), co(P1(t))));
chaque("polynomes-irreductibles", "Irréductible ou non ?", (t, a) => coches(a, c => { const p = co(dol(c)); return deg(p) === 1 || deg(p) === 2 && p[1] ** 2 - 4 * p[0] * p[2] < 0; }));
chaque("polynomes-irreductibles", "Toutes les racines complexes", (t, a) => { const p = P1(t), l = a.valeur.split(";").map(x => ev(x, {})); return l.length !== deg(co(p)) || l.some(z => mod(ev(p, z)) > 1e-7) || l.some((z, i) => l.some((w, j) => j < i && mod(add(z, w, -1)) < 1e-9)); });
chaque("polynomes-irreductibles", "Une racine en donne une autre", (t, a) => { const z = ev(m(t, /pour racine \$(.*?)\$/)[0], {}), p = rp(a); return deg(p) !== 2 || p[2] !== 1 || mod(ev(a.valeur, z)) > 1e-7; });
chaque("polynomes-irreductibles", "Une différence de carrés", (t, a) => facteurs(a.valeur, true) || pareil(rp(a), co(P1(t))));
chaque("polynomes-irreductibles", "Racines communes", (t, a) => { const [u, v] = m(t, /X\^\{?(\d+)\}?-1\$ et \$X\^\{?(\d+)\}?-1/).map(Number); let n = 0; for (let k = 0; k < u; k++) if (k * v % u === 0) n++; return egal(a, [n]); });
chaque("polynomes-irreductibles", "Reconstituer un polynôme réel", (t, a) => { const [z, r, o] = m(t, /pour racines \$(.*?)\$ et \$(-?\d+)\$, cette dernière (double|simple)/), p = rp(a), k = o === "double" ? 2 : 1; return p[deg(p)] !== 1 || deg(p) !== 2 + k || mod(ev(a.valeur, ev(z, {}))) > 1e-7 || tour(a.valeur, +r, .4) !== k; });
/* ---------- 10.6 ---------- */
const frac = t => { const i = t.indexOf("\\frac{"); let p = 0, j = i + 5, n = 0; for (; j < t.length; j++) { if (t[j] === "{") p++; if (t[j] === "}" && !--p && ++n === 2) break; } return t.slice(i, j + 1); }, pole = d => { const p = co(d.replace(/[()]/g, "")); return -p[0] / p[1]; }, denom = t => [...t.matchAll(/\\frac\{(?:1|\\lambda|\\mu|\\alpha|\\gamma)\}\{([^{}^]*?)\}/g)].map(x => pole(x[1]));
chaque("elements-simples", "Deux pôles simples", (t, a) => { const F = frac(t); return egal(a, denom(t.slice(t.indexOf(F) + F.length)).map(p => reL(F, p, 1))); });
chaque("elements-simples", "Trois pôles simples", (t, a) => { const F = frac(t); return egal(a, denom(t.slice(t.indexOf(F) + F.length)).map(p => reL(F, p, 1))); });
chaque("elements-simples", "Avec la dérivée du dénominateur", (t, a) => egal(a, [reL(frac(t.slice(t.indexOf("décomposition"))), denom(t)[0], 1)]));
chaque("elements-simples", "Avec une partie entière", (t, a) => { const F = frac(t), z = [1e6, 0]; return Math.abs(ev(F, z)[0] - rep(a)[0]) > 1e-3 ? "limite" : egal(a, [rep(a)[0], ...denom(t.slice(t.indexOf(F) + F.length)).map(p => reL(F, p, 1))]); });
chaque("elements-simples", "Un pôle double, forme donnée", (t, a) => { const F = frac(t), [p, q] = denom(t.slice(t.indexOf("s'écrit"))); return egal(a, [reL(F, p, 1), reL(F, p, 2), reL(F, q, 1)]); });
chaque("elements-simples", "Un facteur de degré 2, forme donnée", (t, a) => { const F = frac(t), u = t.slice(t.indexOf("s'écrit")), p = denom(u)[0], d = m(u, /\\frac\{\\beta X\+\\gamma\}\{(.*?)\}\$/)[0], [x, y, z] = rep(a); return [.37, 5.2, -7.7, 11].some(v => Math.abs(ev(F, v)[0] - x / (v - p) - (y * v + z) / ev(d, v)[0]) > 1e-7); });
chaque("elements-simples", "Une primitive", (t, a) => { const f = frac(t), M = +m(t, /\]\s*(-?\d+)/)[0], h = 1e-4; return [.4, 1.1, 2.7, 5].some(d => { const x = M + d; return Math.abs((ev(a.valeur, x + h)[0] - ev(a.valeur, x - h)[0]) / 2 / h - ev(f, x)[0]) > 1e-4 * (1 + Math.abs(ev(f, x)[0])); }); });
/* ---------- 10.7 ---------- */
const pg = (t, a) => { const [A, B] = AB(t).map(co); return pareil(rp(a), euclide(A, B)); };
chaque("pgcd-polynomes", "Lire un PGCD", pg); chaque("pgcd-polynomes", "L'algorithme d'Euclide", pg);
chaque("pgcd-polynomes", "Un PPCM", (t, a) => { const [A, B] = AB(t).map(co), M = rp(a); return !divise(A, M) || !divise(B, M) || M[deg(M)] !== 1 || deg(M) !== deg(A) + deg(B) - deg(euclide(A, B)); });
chaque("pgcd-polynomes", "Premiers entre eux ?", (t, a) => coches(a, c => { const [p, q] = m(c, /^\$(.*?)\$ et \$(.*?)\$$/).map(co); return deg(euclide(p, q)) === 0; }));
chaque("pgcd-polynomes", "Une relation de Bézout", (t, a) => { const [A, B] = AB(t).map(co), V = rp(a), S = prod(B, V), u = -S[2] / A[2]; return pareil([1], som(S, A, u)); });
chaque("pgcd-polynomes", "Avec le lemme de Gauss", (t, a) => { const [A, B] = AB(t).map(co), P = rp(a); return !divise(A, prod(B, P)) || P[deg(P)] !== 1 || deg(P) !== deg(A) - deg(euclide(A, B)); });
chaque("pgcd-polynomes", "Avoir une racine commune", (t, a) => { const [A, c] = m(t, /polynômes \$(.*?)\$ et \$X\^2\+mX(.*?)\$/), p = co(A), l = rep(a), bon = x => deg(euclide(p, [+c, x, 1])) > 0; if (!l.every(bon)) return "valeur fausse"; for (let x = -60; x <= 60; x++) if (bon(x) && !l.includes(x)) return "manque " + x; });
/* ---------- 10.8 ---------- */
chaque("interpolation-lagrange", "Un polynôme de Lagrange", (t, a) => { const l = points(t), i = m(t, /L_(\d)/)[0] - 1, v = t.match(/vaut \$L_\d\((-?\d+)\)/); return egal(a, [v ? lag(l, i, +v[1]) : co(z => l.reduce((s, x, j) => j === i ? s : mul(s, div(add(z, C(x), -1), C(l[i] - x))), C(1)))[2]]); });
chaque("interpolation-lagrange", "Par deux points", (t, a) => passe(rp(a), racines(t), 1)); chaque("interpolation-lagrange", "Par trois points", (t, a) => racines(t).length !== 3 || passe(rp(a), racines(t), 2));
/* Différences successives : pour un degré au plus 3, la quatrième est nulle. */
chaque("interpolation-lagrange", "La valeur suivante", (t, a) => { const y = racines(t).map(x => x[1]), d = l => l.slice(1).map((x, i) => x - l[i]), D = [y, d(y), d(d(y)), d(d(d(y)))]; return egal(a, [D.reduce((s, l) => s + l[l.length - 1], 0)]); });
chaque("interpolation-lagrange", "Un point de plus", (t, a) => { const P = co(P1(t)), S = rp(a), l = m(t, /que \$P\$ en \$(-?\d+)\$, \$(-?\d+)\$ et \$(-?\d+)\$/).map(Number), [d, v] = m(t, /S\((-?\d+)\)=(-?\d+)/).map(Number); return passe(S, [...l.map(x => [x, val(P, x)]), [d, v]], 3); });
chaque("interpolation-lagrange", "Une somme de polynômes de Lagrange", (t, a) => { const l = points(t), e = m(t, /Développe \$(.*?)\$/)[0], y = [0, 0, 0]; let n = 0; for (const x of e.matchAll(/([+-]?)(\d*)L_(\d)/g)) { y[x[3] - 1] = (x[1] === "-" ? -1 : 1) * (x[2] || 1); n += x[0].length; } return n !== e.length ? "lecture" : passe(rp(a), l.map((x, i) => [x, y[i]]), 2); });
chaque("interpolation-lagrange", "Un reste par interpolation", (t, a) => { const A = m(t, /\$A=(.*?)\$/)[0], R = rp(a); return deg(R) > 2 || [-1, 0, 1].some(x => { let v = 0; for (const u of A.matchAll(/([+-]?)(\d*)X\^\{(\d+)\}/g)) v += (u[1] === "-" ? -1 : 1) * (u[2] || 1) * x ** u[3]; const c = A.match(/[+-]\d+$/); return Math.abs(val(R, x) - v - (c ? +c[0] : 0)) > 1e-7; }); });
/* ---------- 10.9 ---------- */
chaque("fractions-rationnelles", "Degré d'une fraction", (t, a) => egal(a, [tour(m(t, /degré de \$(.*)\$ \?/)[0], 0, 50)]));
chaque("fractions-rationnelles", "Trouver les pôles", (t, a) => { const F = frac(t), l = []; for (let x = -12; x <= 12; x++) if (tour(F, x, .4) < 0) l.push(x); return l.join() === rep(a).sort((x, y) => x - y).join() ? "" : "trouvé " + l; });
chaque("fractions-rationnelles", "Partie entière", (t, a) => { const F = frac(t); return [1e4, -1e4].some(x => Math.abs(ev(F, x)[0] - val(rp(a), x)) > 1e-2); });
chaque("fractions-rationnelles", "Multiplicité d'un pôle", (t, a) => egal(a, [-tour(frac(t), +m(t, /pôle \$(-?\d+)\$/)[0], .4)]));
chaque("fractions-rationnelles", "Décomposer un pôle double", (t, a) => { const F = frac(t), p = denom(t.slice(t.indexOf("Donne")))[0]; return egal(a, [reL(F, p, 1), reL(F, p, 2)]); });
chaque("fractions-rationnelles", T`Avec $\frac{P'}{P}$`, (t, a) => { const x = +m(t, /P'\((-?\d+)\)/)[0], p = co(P1(t)); return egal(a, [val(der(p), x) / val(p, x)]); });
chaque("fractions-rationnelles", "Un pôle complexe", (t, a) => { const F = frac(t), z = ev(m(t, /\\frac\{1\}\{X-(.*?)\}\$ \?/)[0], {}), v = laurent(F, z, 1), w = ev(a.valeur, {}); return mod(add(v, w, -1)) > 1e-7 ? "trouvé " + v : ""; });

/* ---------- Problème : énumération de toutes les paires de dés ---------- */
const dit = (n, ok) => { faits++; if (!ok) { ko++; console.log("ÉCART", n); } };
const sommes = (A, B) => { const r = {}; for (const a of A) for (const b of B) r[a + b] = (r[a + b] || 0) + 1; return JSON.stringify(r); };
const paires = f => { const base = Array.from({ length: f }, (_, i) => i + 1), vise = sommes(base, base), max = 2 * f, l = []; const D2 = Array(max + 1).fill(0); base.forEach(a => base.forEach(b => D2[a + b]++));
  const va = (A, min) => { if (A.length === f) { const R = D2.slice(), B = [], m0 = A[0], c0 = A.filter(x => x === m0).length; for (let s = 0; s <= max; s++) { if (!R[s]) continue; const b = s - m0, q = R[s] / c0; if (b < 1 || !Number.isInteger(q) || q < 0) return; for (let k = 0; k < q; k++) B.push(b); for (const a of A) { if (a + b > max) return; R[a + b] -= q; } if (R.some(x => x < 0)) return; } if (B.length === f && sommes(A, B) === vise) l.push(A.join() + "|" + B.join()); return; } for (let x = min; x < max; x++) va([...A, x], x); };
  va([1], 1); return l.sort(); };
const six = paires(6), quatre = paires(4), q = PB[0].parties.flatMap(p => p.questions).filter(x => x.attendu).map(x => x.attendu);
dit("dés à six faces : " + six, six.join(" ") === "1,2,2,3,3,4|1,3,4,5,6,8 1,2,3,4,5,6|1,2,3,4,5,6 1,3,4,5,6,8|1,2,2,3,3,4");
dit("dés à quatre faces : " + quatre, quatre.includes("1,2,2,3|1,3,3,5"));
dit("coefficient de X^9", JSON.parse(sommes([1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6]))[9] === +q[0].valeur); dit("factorisation de D", !facteurs(q[1].valeur, true) && !pareil(co(q[1].valeur), [0, 1, 1, 1, 1, 1, 1]));
dit("polynôme A", !pareil(co(q[2].valeur), [0, 1, 2, 2, 1])); dit("dé B", q[3].valeur === "1;3;4;5;6;8"); dit("dé D", q[4].valeur === "1;3;3;5" && !pareil(co("X(X+1)^2"), [0, 1, 2, 1]));
/* ---------- Résultats annoncés dans les corrigés et les fiches ---------- */
for (let n = 2; n < 9; n++) { let p = 1; for (let k = 1; k < n; k++) p *= Math.sin(k * Math.PI / n); dit("produit de sinus " + n, Math.abs(p - n / 2 ** (n - 1)) < 1e-12); }
dit("Bézout X^5-1, X^3-1", !pareil(co("(X^5-1)(-X)+(X^3-1)(X^3+1)"), [-1, 1])); dit("Bézout (X-1)^2", !pareil(co(T`(X-1)^2\frac{X+2}{4}+(X+1)^2\frac{2-X}{4}`), [1]));
dit("X^4+1", !pareil(prod([1, -Math.SQRT2, 1], [1, Math.SQRT2, 1]), [1, 0, 0, 0, 1])); dit("X^15-1 et X^6-1", deg(euclide([-1, ...Array(14).fill(0), 1], [-1, 0, 0, 0, 0, 0, 1])) === 3);
for (const p of [[1], [0, 1], [2, -3, 5], [1, 4, -2, 7]]) { const I = p.reduce((s, c, k) => s + (k % 2 ? 0 : 2 * c / (k + 1)), 0); dit("formule des trois points", Math.abs(I - (val(p, -1) + 4 * val(p, 0) + val(p, 1)) / 3) < 1e-12); }
dit("25/36", Math.abs((1 / 2 + 4 / 3 + 1 / 4) / 3 - 25 / 36) < 1e-12 && Math.abs(25 / 36 - Math.log(2)) < .0014);

const reste2 = Object.keys(E).flatMap(id => E[id].exos.filter(e => !faitsNoms.has(id + e.nom)).map(e => e.nom)), hors = reste2.filter(n => !/Vrai ou faux|démonstration/.test(n)); if (hors.length) { ko++; console.log("Non recalculés :", hors.join(" ; ")); }
console.log(`Chapitre 10 : ${faits} calculs refaits, ${ko ? ko + " écart(s)." : `aucun écart. ${reste2.length} séries sont relues, pas recalculées (vrai ou faux, démonstrations à ordonner).`}`); process.exit(ko ? 1 : 0);
