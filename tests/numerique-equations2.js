/* Contrôle indépendant du chapitre 32 : on relit l'équation ou le système dans l'énoncé, on dérive la réponse numériquement pour la remplacer dans l'équation,
   ou on résout par la méthode de Runge-Kutta, ou on somme la série de l'exponentielle. Jamais avec les formules des corrections.
   Usage : node tests/numerique-equations2.js 100 ; FAUX=1 pour essayer des réponses faussées. */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8"), page = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const { Alea, E } = new Function([...page.matchAll(/src="js\/((?:moteur|outils|exos-[^"]*)\.js)"/g)].map(x => src(x[1])).join("\n") + ";return{Alea,E:EXOS_EQUATIONS2}")();
const N = +process.argv[2] || 100, FAUX = !!process.env.FAUX; let ko = 0, faits = 0; const faitsNoms = new Set(), reperes = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };

/* ---------- Compilateur LaTeX → fonction des variables ---------- */
const memo = new Map(), C = s => { if (!memo.has(s)) memo.set(s, compile(s)); return memo.get(s); };
const fac = k => { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; };
function compile(s) {
  const L = s.replace(/\$|\\(?:left|right|[bB]igg?)(?![a-z])|\\[,;! ]|\s/g, "").replace(/\{,\}/g, ".").match(/\\(?:frac|times|sqrt|ln|pi|cos|sin)|\\[a-z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+()[\]{}^!]/g); let i = 0;
  const attend = c => { if (L[i++] !== c) throw Error("lecture de " + s); };
  const arg = () => { if (L[i] === "{") { i++; const f = somme(); attend("}"); return f; } if (/^\d\d/.test(L[i] || "")) { const t = L[i]; L.splice(i, 1, t[0], t.slice(1)); } return base(); };
  const fin = () => i >= L.length || /^[-+)\]}]$/.test(L[i]);
  const base = () => {
    const t = L[i++]; if (t === undefined) throw Error("lecture de " + s);
    if (/^\d/.test(t)) return () => +t; if (t === "e") return () => Math.E; if (t === "\\pi") return () => Math.PI;
    if (/^[a-zA-Z]$/.test(t)) return e => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return e[t]; };
    if (t === "\\frac") { const a = arg(), b = arg(); return e => a(e) / b(e); }
    if (t === "{") { const f = somme(); attend("}"); return f; } if (t === "(") { const f = somme(); attend(")"); return f; }
    if (t === "\\cos" || t === "\\sin") { const g = t === "\\cos" ? Math.cos : Math.sin, k = L[i] === "^" ? (i++, arg()) : () => 1, a = facteur(); return e => g(a(e)) ** k(e); } if (t === "\\ln") { const a = facteur(); return e => Math.log(a(e)); } if (t === "\\sqrt") { const a = arg(); return e => Math.sqrt(a(e)); }
    throw Error("symbole " + t + " dans " + s);
  };
  const facteur = () => { let b = base(); while (L[i] === "^" || L[i] === "!") { const c = b; if (L[i++] === "!") b = e => fac(c(e)); else { const x = arg(); b = e => c(e) ** x(e); } } return b; };
  const terme = () => { let f = facteur(); while (!fin()) { if (L[i] === "\\times") i++; const a = f, b = facteur(); f = e => a(e) * b(e); } return f; };
  const somme = () => { let g = 1; if (L[i] === "-" || L[i] === "+") g = L[i++] === "-" ? -1 : 1; let f = terme(); if (g < 0) { const a = f; f = e => -a(e); } while (L[i] === "+" || L[i] === "-") { const o = L[i++], a = f, b = terme(); f = o === "+" ? e => a(e) + b(e) : e => a(e) - b(e); } return f; };
  const f = somme(); if (i < L.length) throw Error("reste non lu dans " + s); return f;
}
const num = (s, e = {}) => C(String(s))(e), fn = (s, v = "n") => { const f = C(s); return x => f({ [v]: x }); };

const S = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => a + k), proche = (x, y, e = 1e-6) => Math.abs(x - y) <= e * Math.max(1, Math.abs(x), Math.abs(y)), eg = (a, v, e) => proche(num(a.valeur), v, e) ? "" : "trouvé " + v, choisi = a => a.choix[+a.valeur];
function fausser(a) { const b = JSON.parse(JSON.stringify(a)); if (a.type === "nombre" || a.type === "reel" || a.type === "fonction" || a.type === "expr") b.valeur = "(" + a.valeur + ")+1/97"; else if (a.type === "solutions") b.valeur = a.valeur.split(";").slice(1).concat("997").join(";"); else if (a.type === "nuplet") { const l = a.valeur.split(";"); l[l.length - 1] += "+1"; b.valeur = l.join(";"); } else if (a.type === "couple") { const [x, y] = a.valeur.split(";"); b.valeur = `${x};${y}+1`; } else if (a.type === "intervalle") { b.valeur = { ...a.valeur, ao: !a.valeur.ao }; } else if (a.type === "qcm") b.valeur = (+a.valeur + 1) % a.choix.length; else if (a.type === "cases") { const l = String(a.valeur).split(";").filter(x => x !== "").map(Number); b.valeur = (l.includes(0) ? l.filter(x => x) : [0, ...l]).join(";"); } return b; }
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)), a = FAUX ? fausser(q.attendu) : q.attendu; faits++; let r; try { r = f(q.enonce, a, q); } catch (x) { r = "! " + x.message; } if (FAUX) { if (r && r[0] !== "!") reperes.add(id + nom); else if (r) { ko++; console.log("ERREUR", id, nom, r); } } else if (r) { ko++; console.log("ÉCART", id, "|", nom, "|", q.enonce.slice(0, 400), "| attendu", JSON.stringify(q.attendu.valeur), "|", r); } } };
const cases = (id, nom, juge) => chaque(id, nom, (t, a) => { const l = a.choix.map((c, i) => juge(c, t) ? i : -1).filter(i => i >= 0).join(";"); return l === String(a.valeur) ? "" : "trouvé " + l; });
const dit = (nom, x, y, e) => { faits++; if (!(typeof x === "number" ? proche(x, y, e) : x === y)) { ko++; console.log("ÉCART", nom, x, y); } };

/* ---------- Dériver, intégrer, résoudre ---------- */
const D1 = (f, x, h = 2e-3) => (8 * (f(x + h) - f(x - h)) - f(x + 2 * h) + f(x - 2 * h)) / (12 * h), D2 = (f, x, h = 4e-3) => (-f(x + 2 * h) + 16 * f(x + h) - 30 * f(x) + 16 * f(x - h) - f(x - 2 * h)) / (12 * h * h);
const simpson = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * f(a + k * h); return s * h / 3; };
const pas = (F, t, X, h) => { const add = (U, V, c) => U.map((u, i) => u + c * V[i]), a = F(t, X), b = F(t + h / 2, add(X, a, h / 2)), c = F(t + h / 2, add(X, b, h / 2)), d = F(t + h, add(X, c, h)); return X.map((x, i) => x + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); }, rk = (F, t0, X0, t1, n = 400) => { const h = (t1 - t0) / n; let X = X0.slice(); for (let k = 0; k < n; k++) X = pas(F, t0 + k * h, X, h); return X; };
/* Équation différentielle lue dans l'énoncé : y'' devient C, y' devient B, y devient A. */
const lettres = s => s.replace(/\\,/g, "").replace(/y''/g, "C").replace(/y'/g, "B").replace(/y/g, "A"), eqn = s => { const [g, d] = lettres(s).split("="), G = C(g), H = C(d); return e => G(e) - H(e); };
const residu = (Q, f, X) => X.every(x => { const e = { x, A: f(x), B: D1(f, x), C: D2(f, x) }, k = 1 + Math.abs(e.A) + Math.abs(e.B) + Math.abs(e.C); return Math.abs(Q(e)) < 2e-5 * k * (1 + x * x); });
/* Dérivée la plus haute, tirée de l'équation, qui est affine en cette dérivée. */
const isole = (Q, L) => e => { const q0 = Q({ ...e, [L]: 0 }), q1 = Q({ ...e, [L]: 1 }); return -q0 / (q1 - q0); }, ordre2 = Q => { const f = isole(Q, "C"); return (x, [A, B]) => [B, f({ x, A, B })]; };
const POS = [.3, .7, 1.2, 1.9, 2.6], REEL = [-1.7, -.8, -.3, .4, 1.1, 1.8], F = a => fn(a.valeur, "x"), FT = a => fn(a.valeur, "t");
const sol = (Q, f, X, conds) => !residu(Q, f, X) ? "équation non vérifiée" : conds.every(([x, k, v]) => proche(k ? D1(f, x) : f(x), v)) ? "" : "conditions non vérifiées";
const EQ = t => eqn(m(t, /(?:de|équation) \$([^$]*y'[^$]*=[^$]*)\$/)[0]), co = (t, k, x) => num(m(t, new RegExp((k ? "y'" : "y") + "\\(" + x + "\\)=(-?\\d+)\\$"))[0]);
/* Matrices */
const mat = s => m(s, /\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}/)[0].split("\\\\").map(l => l.split("&").map(x => x.trim())), matn = s => mat(s).map(l => l.map(x => num(x))), toutes = t => [...t.matchAll(/\\begin\{pmatrix\}.*?\\end\{pmatrix\}/g)].map(x => matn(x[0])), mul = (A, B) => A.map(l => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0))), Id = n => S(0, n - 1).map(i => S(0, n - 1).map(j => +(i === j))), ech = (A, c) => A.map(l => l.map(x => c * x)), plusM = (A, B) => A.map((l, i) => l.map((x, j) => x + B[i][j])), ecart = (A, B) => Math.max(...A.flat().map((x, i) => Math.abs(x - B.flat()[i])));
const expo = A => { let k = 0, n = Math.max(...A.flat().map(Math.abs)); while (n > .25) { n /= 2; k++; } const M = ech(A, 2 ** -k); let R = Id(A.length), T = R; for (let i = 1; i < 18; i++) { T = ech(mul(T, M), 1 / i); R = plusM(R, T); } while (k--) R = mul(R, R); return R; }, app = (A, X) => A.map(l => l.reduce((s, x, k) => s + x * X[k], 0));
const linM = A => (t, X) => app(A, X), eg2 = (a, v) => { const w = a.valeur.split(";").map(x => num(x)); return w.length === v.length && w.every((x, i) => proche(x, v[i])) ? "" : "trouvé " + v; }, cramer = (a, b, c, d, u, v) => { const w = a * d - b * c; return [(u * d - b * v) / w, (a * v - c * u) / w]; };
const sys2 = t => { const [f, g] = m(t, /x'=([^$]*)\$ et \$y'=([^$]*)\$/).map(s => C(s)); return (t, [x, y]) => [f({ x, y, t }), g({ x, y, t })]; }, dep = t => [m(t, /x\(0\)=(-?\d+)/)[0], m(t, /y\(0\)=(-?\d+)/)[0]].map(Number), suivi = (a, G, X0, i, T = [.4, .9]) => T.every(t => proche(FT(a)(t), rk(G, 0, X0, t)[i], 1e-6)) ? "" : "Runge-Kutta donne " + rk(G, 0, X0, .9)[i], quelle = t => +/Donne \$y\(t\)/.test(t);

/* 32.1 */
const ra = "raccords";
chaque(ra, "La valeur imposée", (t, a) => { const Q = EQ(t), x = num(m(t, /y\((-?\d+)\)\$ \?/)[0]), v = B => isole(Q, "A")({ x, B }); return proche(v(0), v(5)) ? eg(a, v(0)) : "y' ne disparaît pas"; });
chaque(ra, "Combien de constantes ?", (t, a) => { const f = isole(eqn(m(t, /\$(xy'.*?)\$/)[0]), "B"), r = Math.abs(rk((x, [A]) => [f({ x, A })], 1, [1], 1e-3, 20000)[0] / 1e-3), c = r > 10 ? "Aucune" : r > .1 ? "Une" : "Deux"; return choisi(a).startsWith(c) ? "" : "trouvé " + c + " " + r; });
chaque(ra, "Raccorder deux morceaux", (t, a) => { const [g, d] = m(t, /vaut \$(.*?)\$ pour \$x<0\$, et \$(.*?)\$ pour/), f = fn(g, "x"), h = C(d.replace("\\lambda", "L")); return proche(f(0), h({ x: 0, L: 1 })) ? eg(a, D1(f, 0, 1e-3), 1e-5) : "pas continue"; });
chaque(ra, "Du côté des négatifs", (t, a) => sol(EQ(t), F(a), [-.4, -.9, -1.6], [[-1, 0, co(t, 0, -1)]]));
chaque(ra, "La seule qui traverse zéro", (t, a) => residu(EQ(t), F(a), REEL.concat(POS)) ? Math.abs(F(a)(1e-4) - F(a)(-1e-4)) < .1 ? "" : "pas de limite en 0" : "équation non vérifiée");
chaque(ra, "Valeur et pente au raccord", (t, a) => { const Q = EQ(t), c = Q({ x: 0, A: 1, B: 0 }) - Q({ x: 0, A: 0, B: 0 }), f = x => -Q({ x, A: 0, B: 0 }), y = x => simpson(s => s ** (c - 1) * f(x * s), 0, 1); return eg2(a, [y(0), D1(y, 0)]); });
chaque(ra, "Deux ponts à franchir", (t, a) => { const f = isole(eqn(m(t, /\$(x\(x-1\)y'.*?)\$/)[0]), "B"), h = 1e-6, p = Math.round(h * f({ x: h, A: 1 })), q = Math.round(h * f({ x: 1 + h, A: 1 })); const ok = l => [[p, 0], [q, 1]].every(([e, i]) => { const G = l[i] * (-h) ** e, D = l[i + 1] * h ** e; return Math.abs(G) < .5 && Math.abs(D) < .5 && Math.abs(G / -h - D / h) < .5; }); /* vecteurs de coefficients 0 ou 1 permis : il y en a 2 puissance la dimension */ let v = 0; for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) if (ok([x, y, z])) v++; return eg(a, Math.log2(v)); });

/* 32.2 */
const cl = "cauchy-lineaire", couples = t => [...t.matchAll(/\((-?\d+),(-?\d+)\)/g)].map(x => [+x[1], +x[2]]);
cases(cl, "Le théorème s'applique-t-il ?", c => { const [e, i] = m(c, /^\$(.*)\$ sur \$(.*)\$$/), Q = eqn(e.replace(/\|x\|/, "\\sqrt{x^2}")), X = S(-60, 60).map(k => k / 10).filter(x => i.includes("mathbb") || (i.includes("infty") ? x > 0 : Math.abs(x) < 1)); return X.every(x => { const q = (A, B, C) => Q({ x, A, B, C }), z = q(0, 0, 0), k = [q(1, 0, 0) - z, q(0, 1, 0) - z, q(0, 0, 1) - z]; return k.every(Number.isFinite) && Math.abs(k[2]) > 1e-9 && proche(q(2, 3, 5) - z, 2 * k[0] + 3 * k[1] + 5 * k[2]); }); });
chaque(cl, "La courbure au départ", (t, a) => { const [x, A] = m(t, /y\((-?\d+)\)=(-?\d+)/).map(Number), [B] = m(t, /y'\(-?\d+\)=(-?\d+)/).map(Number); return eg(a, isole(EQ(t), "C")({ x, A, B })); });
chaque(cl, "Combiner deux solutions", (t, a) => { const v = k => +m(t, new RegExp("\\$" + k + "\\(0\\)=(-?\\d+)"))[0]; return eg2(a, cramer(v("u"), v("v"), v("u'"), v("v'"), v("y"), v("y'"))); });
chaque(cl, "Superposer", (t, a) => { const f = fn(m(t, /solution de \$L\(y\)=(.*?)\$/)[0], "x"), v = [1, 2, 3].map(k => +m(t, new RegExp("y_" + k + "\\(1\\)=(-?\\d+)"))[0]), [l, u] = cramer(1, 0, Math.cos(2), 2, f(0), f(2)); return eg(a, l * v[0] + u * v[1] + v[2]); });
chaque(cl, "Une dérivée de plus", (t, a) => { const G = ordre2(EQ(t)), X0 = [co(t, 0, 0), co(t, 1, 0)], y2 = x => G(x, rk(G, 0, X0, x, 40))[1]; return eg(a, D1(y2, 0, 1e-2), 1e-5); });
chaque(cl, "Deux conditions en deux points", (t, a) => { const G = ordre2(eqn(m(t, /équation \$(.*?)\$/)[0])), y0 = +m(t, /y\(0\)=(-?\d+)/)[0]; let c; if (/y'\(0\)/.test(t)) c = "Une seule"; else { const [L, v] = m(t, /y\\left\((.*?)\\right\)=(-?\d+)/), u = rk(G, 0, [1, 0], num(L), 4000)[0], w = rk(G, 0, [0, 1], num(L), 4000)[0]; c = Math.abs(w) > 1e-6 ? "Une seule" : proche(y0 * u, +v) ? "Une infinité" : "Aucune"; } return choisi(a) === c ? "" : "trouvé " + c; });
chaque(cl, "Un développement sans formule", (t, a) => { const G = ordre2(EQ(t)), X0 = [co(t, 0, 0), co(t, 1, 0)], P = F(a); return [-.002, .002].every(h => Math.abs(rk(G, 0, X0, h, 10)[0] - P(h)) < .02 * h ** 4) ? "" : "écart trop grand"; });

/* 32.3 */
const ab = "abaisser-ordre";
chaque(ab, "Deviner une solution", (t, a) => { const Q = eqn(m(t, /de \$([^$]*y''[^$]*)\$/)[0]), l = a.choix.map((c, i) => residu(Q, fn(m(c, /mapsto (.*)\$/)[0], "x"), [1.2, 1.7, 2.3]) ? i : -1).filter(i => i >= 0); return l.length === 1 && l[0] === +a.valeur ? "" : "trouvé " + l; });
chaque(ab, "Le coefficient de z'", (t, a) => { const u = fn(m(t, /\$u\(x\)=(.*?)\$/)[0], "x"), A = C(lettres(m(t, /équation \$y''(.*?)\+b\(x\)y=0/)[0])), L = (f, x) => D2(f, x) + A({ x, B: D1(f, x) }), g = F(a); return POS.every(x => { const b = -L(u, x) / u(x), z = s => Math.sin(1.3 * s), f = s => u(s) * z(s); return Math.abs((L(f, x) + b * f(x)) / u(x) - D2(z, x) - g(x) * D1(z, x)) < 1e-3 * (1 + Math.abs(b)); }) ? "" : "équation en z non vérifiée"; });
chaque(ab, "Il manque une primitive", (t, a) => { const u = fn(m(t, /trouvé \$u\(x\)=(.*?)\$/)[0], "x"), d = fn(m(t, /z'\(x\)=(.*?)\$/)[0], "x"), y = F(a), z = x => y(x) / u(x); return proche(z(1), +m(t, /z\(1\)=(-?\d+)/)[0]) && POS.every(x => proche(D1(z, x), d(x), 1e-4)) ? "" : "z ne convient pas"; });
chaque(ab, "Quelles puissances ?", (t, a) => { const Q = EQ(t), l = S(-9, 9).filter(s => [.8, 1.3].every(x => Math.abs(Q({ x, A: x ** s, B: s * x ** (s - 1), C: s * (s - 1) * x ** (s - 2) })) < 1e-9)); return l.join(";") === a.valeur.split(";").map(Number).sort((x, y) => x - y).join(";") ? "" : "trouvé " + l; });
chaque(ab, "Une racine double cachée", (t, a) => sol(EQ(t), F(a), POS, [[1, 0, co(t, 0, 1)], [1, 1, co(t, 1, 1)]]));
chaque(ab, "Un polynôme solution", (t, a) => { const d = +m(t, /degré \$(\d)\$/)[0]; return Math.abs(F(a)(1e6) / 1e6 ** d - 1) < 1e-4 ? sol(EQ(t), F(a), REEL, []) : "pas unitaire"; });
chaque(ab, "Avec un second membre", (t, a) => sol(EQ(t), F(a), POS, [[0, 0, 0], [0, 1, 0]]));

/* 32.4 */
const cs = "chercher-solutions";
chaque(cs, "Une équation d'Euler", (t, a) => sol(EQ(t), F(a), POS, [[1, 0, co(t, 0, 1)], [1, 1, co(t, 1, 1)]]));
chaque(cs, "Passer aux coefficients constants", (t, a) => { const Q = eqn(m(t, /dans \$(.*?)\$/)[0]), [A, B] = a.valeur.split(";").map(x => num(x)), z = s => Math.sin(1.3 * s) + s * s, y = x => z(Math.log(x)); return POS.every(x => { const s = Math.log(x); return Math.abs(Q({ x, A: y(x), B: D1(y, x), C: D2(y, x) }) - D2(z, s) - A * D1(z, s) - B * z(s)) < 1e-3; }) ? "" : "équation en z non vérifiée"; });
/* Coefficient de la série : on ajuste un polynôme sur les valeurs de la solution calculée par Runge-Kutta. */
chaque(cs, "Un coefficient de la série", (t, a) => { const G = ordre2(EQ(t)), i = /a_1=1/.test(t) ? 1 : 0, H = S(1, 7).map(k => .15 * k), M = H.map(h => [...S(1, 7).map(k => h ** (2 * k)), rk(G, 0, [1 - i, i], h, 200)[0] / h ** i - 1]); for (let c = 0; c < 7; c++) { let p = c; for (let l = c; l < 7; l++) if (Math.abs(M[l][c]) > Math.abs(M[p][c])) p = l; [M[c], M[p]] = [M[p], M[c]]; for (let l = 0; l < 7; l++) if (l !== c) { const k = M[l][c] / M[c][c]; M[l] = M[l].map((x, j) => x - k * M[c][j]); } } return eg(a, M[1][7] / M[1][1], 2e-3); });
chaque(cs, "Un produit caché", (t, a) => { const v = sol(EQ(t), F(a), [.3, .7, 1.1], []); return v || (Math.abs(F(a)(1e-3) - m(t, /vers \$(-?\d+)\$ en/)[0]) < 1e-2 ? "" : "limite fausse"); });
chaque(cs, "Des oscillations en ln x", (t, a) => sol(EQ(t), F(a), POS, [[1, 0, co(t, 0, 1)], [1, 1, co(t, 1, 1)]]));
chaque(cs, "Diviser pour résoudre", (t, a) => sol(EQ(t), F(a), REEL, [[0, 0, co(t, 0, 0)], [0, 1, co(t, 1, 0)]]));
chaque(cs, "Compter les zéros", (t, a) => { const f = isole(EQ(t), "C"), T = num(m(t, /e\^\{(.*?)\}\]/)[0]), n = 3000, h = (T + .02) / n; let X = [0, 1], c = 1; for (let k = 0; k < n; k++) { const Y = pas((s, [A, B]) => { const x = Math.exp(s); return [x * B, x * f({ x, A, B })]; }, k * h, X, h); if (k > 1 && X[0] * Y[0] < 0) c++; X = Y; } return eg(a, c); });

/* 32.5 */
const wr = "wronskien";
chaque(wr, "Calculer un wronskien", (t, a) => { const [u, v] = m(t, /u\(x\)=(.*?)\$ et \$v\(x\)=(.*?)\$/).map(s => fn(s, "x")); return POS.every(x => proche(F(a)(x), u(x) * D1(v, x) - D1(u, x) * v(x), 1e-5)) ? "" : "wronskien différent"; });
chaque(wr, "Suivre le wronskien", (t, a) => { const A = C(lettres(m(t, /\$y''(.*?)\+b\(x\)y=0/)[0])), W = F(a); return proche(W(0), +m(t, /vaut \$(-?\d+)\$ en/)[0]) && REEL.every(x => Math.abs(D1(W, x) + A({ x, B: 1 }) * W(x)) < 1e-4 * (1 + Math.abs(W(x)))) ? "" : "W' + aW n'est pas nul"; });
cases(wr, "Base ou pas ?", c => { const [[a, b], [p, q]] = couples(c); return !S(-9, 9).some(k => S(-9, 9).some(j => (k || j) && k * a + j * p === 0 && k * b + j * q === 0)); });
chaque(wr, "Un seul point suffit", (t, a) => { const v = (k, x) => +m(t, new RegExp("\\$" + k + "\\(" + x + "\\)=(-?\\d+)"))[0]; return eg(a, (v("u", 0) * v("v'", 0) - v("u'", 0) * v("v", 0)) / -v("u'", 1)); });
chaque(wr, "Retrouver un coefficient", (t, a) => { const [u, v] = m(t, /u\(x\)=(.*?)\$ et \$v\(x\)=(.*?)\$/).map(s => fn(s, "x")); return POS.every(x => proche(F(a)(x), cramer(D1(u, x), u(x), D1(v, x), v(x), -D2(u, x), -D2(v, x))[0], 1e-4)) ? "" : "a différent"; });
chaque(wr, "Du wronskien à la seconde solution", (t, a) => { const u = fn(m(t, /\$u\(x\)=(.*?)\$/)[0], "x"), W = fn(m(t, /W\(x\)=(.*?)\$/)[0], "x"), v = F(a); return proche(v(1), 0) && POS.every(x => proche(W(x), u(x) * D1(v, x) - D1(u, x) * v(x), 1e-4)) ? "" : "wronskien différent"; });
/* Avec y''+y=0 : zéros de u aux entiers 0 à n-1 (en unités de pi), zéros de v décalés, extrémités variables. */
chaque(wr, "Des zéros qui s'intercalent", (t, a) => { const n = +m(t, /exactement \$(\d+)\$/)[0], V = new Set(); for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) for (let f = 1; f < 20; f++) V.add(S(-3, n + 3).filter(k => k + f / 20 > -i / 20 && k + f / 20 < n - 1 + j / 20).length); return [...V].sort((x, y) => x - y).join(";") === a.valeur.split(";").map(Number).sort((x, y) => x - y).join(";") ? "" : "trouvé " + [...V]; });

/* 32.6 */
const vc = "variation-constantes";
chaque(vc, "Le système en un point", (t, a) => { const v = k => +m(t, new RegExp("\\$" + k + "=(-?\\d+)\\$"))[0]; return eg2(a, cramer(v("u"), v("v"), v("u'"), v("v'"), 0, +m(t, /vaut \$(-?\d+)\$/)[0])); });
chaque(vc, "Trouver une des deux fonctions", (t, a) => { const [u, v] = m(t, /u\(x\)=(.*?)\$ et \$v\(x\)=(.*?)\$/).map(s => fn(s, "x")), c = fn(m(t, /y=(.*?)\$, on prend/)[0], "x"), i = /Donne \$\\mu/.test(t) ? 1 : 0; return [.1, .2, .33].every(x => proche(F(a)(x), cramer(u(x), v(x), D1(u, x), D1(v, x), 0, c(x))[i], 1e-5)) ? "" : "système non vérifié"; });
chaque(vc, "Le bon second membre", (t, a) => { const [A, B] = m(t, /à \$(.*?)y''\+b\(x\)y'\+c\(x\)y=(.*?)\$/).map(s => fn(s, "x")); return POS.every(x => proche(F(a)(x) * A(x), B(x))) ? "" : "quotient différent"; });
chaque(vc, "Partir du repos", (t, a) => sol(eqn(m(t, /constante : \$(.*?)\$/)[0]), F(a), REEL, [[0, 0, 0], [0, 1, 0]]));
chaque(vc, "Quand la fiche 4.8 ne suffit plus", (t, a) => sol(EQ(t), F(a), POS, [[1, 0, 0], [1, 1, 0]]));
chaque(vc, "Lire la formule intégrale", (t, a) => { const c = fn(m(t, /c\(t\)=(.*?)\$/)[0], "t"), x = num(m(t, /y\\left\((.*?)\\right\)/)[0]); return eg(a, simpson(s => Math.sin(x - s) * c(s), 0, x)); });
chaque(vc, "Une force qui s'arrête", (t, a) => { const [c, T] = m(t, /y''\+y=(\d)\$ pour \$0\\leqslant x\\leqslant(.*?)\$/).map(s => num(s)), X = rk((x, [A, B]) => [B, c - A], 0, [0, 0], T, 2000); let M = 0; for (let k = 0; k <= 720; k++) M = Math.max(M, Math.abs(X[0] * Math.cos(k * Math.PI / 360) + X[1] * Math.sin(k * Math.PI / 360))); return eg(a, M, 1e-4); });

/* 32.7 */
const sd = "systemes-diagonalisables";
chaque(sd, "Résoudre un système", (t, a) => suivi(a, sys2(t), dep(t), quelle(t)));
cases(sd, "Reconnaître des solutions", (c, t) => { const A = matn(t), [k, v] = m(c, /mapsto (.*?)(\\begin.*)\$/), e = fn(k || "1", "t"), V = matn(v).map(l => l[0]), X = s => V.map(x => x * e(s)); return [0, .5].every(s => app(A, X(s)).every((y, i) => proche(y, D1(u => X(u)[i], s), 1e-5))); });
chaque(sd, "Fixer les constantes", (t, a) => { const M = toutes(t).map(x => x.map(l => l[0])); return eg2(a, cramer(M[0][0], M[1][0], M[0][1], M[1][1], ...M[2])); });
chaque(sd, "L'équilibre", (t, a) => sys2(t)(0, a.valeur.split(";").map(x => num(x))).every(x => Math.abs(x) < 1e-9) ? "" : "pas un équilibre");
chaque(sd, "Des valeurs propres complexes", (t, a) => suivi(a, sys2(t), dep(t), quelle(t)));
chaque(sd, "Quand on ne peut pas diagonaliser", (t, a) => suivi(a, sys2(t), dep(t), 0));
chaque(sd, "Deux pièces, une seule température", (t, a) => { const X = rk(sys2(t), 0, dep(t), 12, 3000); return proche(X[0], X[1]) ? eg(a, X[0]) : "pas de limite commune"; });

/* 32.8 */
const sc = "systemes-cauchy", ordre3 = s => { const f = C(s.replace(/x''/g, "C").replace(/x'/g, "B").replace(/x/g, "A")); return (t, [A, B, D]) => [B, D, f({ A, B, C: D })]; };
chaque(sc, "D'une équation à un système", (t, a) => { const G = ordre3(m(t, /x'''=(.*?)\$/)[0]), w = a.valeur.split(";").map(x => num(x)), A = [w.slice(0, 3), w.slice(3, 6), w.slice(6)]; return [[1, 0, 0], [0, 1, 0], [0, 0, 1]].every(X => ecart([app(A, X)], [G(0, X)]) < 1e-9) ? "" : "matrice différente"; });
chaque(sc, "Deux pas vers la solution", (t, a) => { const f = fn(m(t, /x'=(.*?)\$/)[0], "x"), x0 = +m(t, /x\(0\)=(-?\d+)/)[0], x1 = u => x0 + simpson(() => f(x0), 0, u, 4), x2 = u => x0 + simpson(s => f(x1(s)), 0, u, 20); return [.5, 1.3].every(u => proche(FT(a)(u), x2(u))) ? "" : "trouvé une autre fonction"; });
cases(sc, "Ce qui ne change jamais", (c, t) => { const G = sys2(t), q = C(c.replace(/\$/g, "")); return [[1, 2], [-1, 3], [2, .5]].every(X => { const Y = rk(G, 0, X, .1, 50); return Math.abs(q({ x: Y[0], y: Y[1] }) - q({ x: X[0], y: X[1] })) < 1e-7; }); });
chaque(sc, "Une équation d'ordre 3", (t, a) => suivi(a, ordre3(m(t, /x'''=(.*?)\$/)[0]), [m(t, /x\(0\)=(-?\d+)/)[0], m(t, /x'\(0\)=(-?\d+)/)[0], m(t, /x''\(0\)=(-?\d+)/)[0]].map(Number), 0));
chaque(sc, "Des coefficients qui dépendent de t", (t, a) => suivi(a, sys2(t), dep(t), 1));
chaque(sc, "Une distance sans rien résoudre", (t, a) => { const G = sys2(t), X0 = dep(t); return [.4, .9].every(u => proche(FT(a)(u), Math.hypot(...rk(G, 0, X0, u)))) ? "" : "Runge-Kutta donne autre chose"; });

/* 32.9 */
const em = "exponentielle-matrice", egM = (a, M, e = 1e-8) => { const w = a.valeur.split(";").map(x => num(x)); return w.length === M.flat().length && w.every((x, i) => proche(x, M.flat()[i], e)) ? "" : "trouvé " + JSON.stringify(M); }, coefE = (t, a) => { const A = matn(t), [i, j] = m(t, /ligne \$(\d)\$ et à la colonne \$(\d)\$/).map(x => x - 1); return [.3, .7].every(s => proche(FT(a)(s), expo(ech(A, s))[i][j])) ? "" : "trouvé " + expo(A)[i][j]; };
chaque(em, "Exponentielle d'une matrice diagonale", (t, a) => egM(a, expo(matn(t)))); chaque(em, "Une somme qui s'arrête", (t, a) => egM(a, expo(matn(t))));
const det = M => M.length === 2 ? M[0][0] * M[1][1] - M[0][1] * M[1][0] : M[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(M.slice(1).map(l => l.filter((_, k) => k !== j))), 0);
chaque(em, "Un déterminant sans calcul", (t, a) => { const A = ech(matn(t), 1 / 16), d = 16 * Math.log(det(expo(A))); return proche(Math.log(num(a.valeur)), d) ? "" : "trouvé exp " + d; });
const TA = [[.3, -.7], [.5, .2]], TB = [[-.4, .6], [.9, .1]], tra = M => [[M[0][0], M[1][0]], [M[0][1], M[1][1]]], lire9 = s => { let x; if (s === "\\exp(A)^{-1}") { const M = expo(TA), d = det(M); return [[M[1][1] / d, -M[0][1] / d], [-M[1][0] / d, M[0][0] / d]]; } if ((x = s.match(/^\\exp\(A\)\^\{(\d)\}$/))) return S(1, +x[1]).reduce(M => mul(M, expo(TA)), Id(2)); if ((x = s.match(/^\\exp\((-|\d)A\)$/))) return expo(ech(TA, x[1] === "-" ? -1 : +x[1])); if ((x = s.match(/^(\d)\\exp\(A\)$/))) return ech(expo(TA), +x[1]);
  const D = { "\\exp(A+I_n)": () => expo(plusM(TA, Id(2))), "e\\exp(A)": () => ech(expo(TA), Math.E), "\\exp(A^\\top)": () => expo(tra(TA)), "\\exp(A)^\\top": () => tra(expo(TA)), "\\exp(A+B)": () => expo(plusM(TA, TB)), "\\exp(A)\\exp(B)": () => mul(expo(TA), expo(TB)), "\\exp(AB)": () => expo(mul(TA, TB)), "\\exp(A)B": () => mul(expo(TA), TB), "B\\exp(A)": () => mul(TB, expo(TA)) }; if (!D[s]) throw Error("égalité " + s); return D[s](); };
cases(em, "Permis ou interdit ?", c => { const [g, d] = c.replace(/\$/g, "").split("="); return ecart(lire9(g), lire9(d)) < 1e-9; });
chaque(em, "Une valeur propre double", coefE); chaque(em, "Deux valeurs propres", coefE);
/* Logarithme : racines carrées répétées de la matrice (Cayley-Hamilton), jusqu'à être tout près de l'identité. */
chaque(em, "Remonter à la matrice", (t, a) => { let Y = matn(t); const j = +m(t, /colonne \$(\d)\$/)[0] - 1, K = 20; for (let i = 0; i < K; i++) { const s = Math.sqrt(det(Y)), u = Math.sqrt(Y[0][0] + Y[1][1] + 2 * s); Y = ech(plusM(Y, ech(Id(2), s)), 1 / u); } return eg(a, (Y[0][j] - +(j === 0)) * 2 ** K, 1e-4); });

/* 32.10 */
const sk = "systemes-constants", loin = (A, k) => { let M = expo(ech(A, 1 / 8)); for (let i = 0; i < k + 3; i++) M = mul(M, M); return Math.max(...M.flat().map(x => Number.isFinite(x) ? Math.abs(x) : Infinity)); };
chaque(sk, "Un départ, une valeur propre double", (t, a) => { const [A, X] = toutes(t); return suivi(a, linM(A), X.map(l => l[0]), +/seconde coordonnée/.test(t)); });
chaque(sk, "Lire un portrait", (t, a) => { const A = matn(t); let tour = 0, X = [1, .3], gr = 0; for (let k = 0; k < 6000; k++) { const Y = pas(linM(A), 0, X, .01), n = Math.hypot(...Y); tour += Math.atan2(X[0] * Y[1] - X[1] * Y[0], X[0] * Y[0] + X[1] * Y[1]); gr += Math.log(n / Math.hypot(...X)); X = Y.map(x => x / n); } const c = Math.abs(tour) > 7 ? (gr < 0 ? "vers $0$ en tournant" : "Elles s'éloignent") : gr < 0 ? "sans tourner" : "Certaines"; return choisi(a).includes(c) ? "" : "trouvé " + c; });
cases(sk, "Tout s'éteint-il ?", c => loin(matn(c), 8) < 1e-3);
chaque(sk, "La durée d'un tour", (t, a) => { const A = matn(t), T = num(a.valeur), e = k => ecart(expo(ech(A, T / k)), Id(2)); return e(1) < 1e-6 && [2, 3, 5, 7].every(k => e(k) > .1) ? "" : "pas la plus petite période"; });
chaque(sk, "Trois équations en cascade", (t, a) => { const f = ["x", "y", "z"].map(k => C(m(t, new RegExp("\\$?" + k + "'=(.*?)\\$"))[0])); return suivi(a, (s, [x, y, z]) => f.map(g => g({ x, y, z })), ["x", "y", "z"].map(k => +m(t, new RegExp("\\$" + k + "\\(0\\)=(-?\\d+)"))[0]), 0); });
chaque(sk, "Régler un paramètre", (t, a) => { const f = m(t, /x'=(.*?)\$, \$y'=(.*?)\$/).map(s => C(s.replace(/m/g, "M"))), A = M => { const c = (x, y) => f.map(g => g({ x, y, M })), u = c(1, 0), v = c(0, 1); return [[u[0], v[0]], [u[1], v[1]]]; }, I = a.valeur, b = I.b.n / I.b.d, ok = M => loin(A(M), 11) < 1e-3; return (I.a === -Infinity || I.a === null) && I.ao && I.bo && [.1, .5, 2, 7].every(h => ok(b - h) && !ok(b + h)) && !ok(b) ? "" : "la borne " + b + " ne convient pas"; });
chaque(sk, "Le seul chemin du retour", (t, a) => { const X = [+m(t, /x\(0\)=(-?\d+)/)[0], num(a.valeur)], Y = app(expo(ech(matn(t), 3)), X); return Math.hypot(...Y) < .06 * Math.hypot(...X) ? "" : "la solution ne revient pas"; });

if (!FAUX) {
  /* Fiches : questions « À toi » et exemples */
  const v = (nom, e, y, X = POS) => dit(nom, residu(eqn(e), y, X), true);
  v("32.1", "xy'+2y=4x^2", x => x * x); v("32.1 autre", "xy'+2y=4x^2", x => x * x + 3 / x ** 2); v("32.3", "(x-1)y''-xy'+y=0", Math.exp); v("32.3 b", "(x-1)y''-xy'+y=0", x => x);
  v("32.4 a", "x^2y''-2y=0", x => 2 * x * x - 3 / x); v("32.4 b", "x^2y''+xy'+y=0", x => Math.cos(Math.log(x) + 1)); v("32.5", "y''-\\frac{2}{x}y'+\\frac{2}{x^2}y=0", x => x * x + 3 * x); v("32.6", "y''-2y'+y=\\frac{e^{x}}{x}", x => Math.exp(x) * (x * Math.log(x) + 1 - x));
  /* Exercices à rédiger */
  v("goutte", "xy'+3y=9.81x", x => 9.81 * x / 4 + 2 / x ** 3); v("Riccati", "y'+y^2=\\frac{2}{x^2}", x => (2 * x ** 3 - 1) / (x * (x ** 3 + 1)));
  v("Tchebychev 2", "(1-x^2)y''-xy'+4y=0", x => 2 * x * x - 1, [-.6, .2, .7]); v("Tchebychev 3", "(1-x^2)y''-xy'+9y=0", x => 4 * x ** 3 - 3 * x, [-.6, .2, .7]);
  for (const x of [1, 2.5]) { const g = simpson(s => { const u = s / (1 - s); return Math.exp(-x * u) / (1 + u * u) / (1 - s) ** 2; }, 0, 1 - 1e-6, 40000), f = S(0, 4000).reduce((s, k) => s + simpson(t => Math.sin(t) / (t + x), k * Math.PI, (k + 1) * Math.PI, 20), 0); dit("f = g", f, g, 1e-3); }
  const med = (a, b) => t => a / (a - b) * (Math.exp(-b * t) - Math.exp(-a * t)); dit("comprimé", med(3, 1)(.8), rk((t, [x, y]) => [-3 * x, 3 * x - y], 0, [1, 0], .8)[1]); dit("maximum", D1(med(3, 1), Math.log(3) / 2), 0);
  { const k = .1, w = Math.sqrt(1 + 2 * k), X = rk((t, [x, y, u, z]) => [u, z, -x - k * (x - y), -y - k * (y - x)], 0, [1, 0, 0, 0], 7, 2000); dit("pendule x", X[0], Math.cos((w - 1) * 3.5) * Math.cos((w + 1) * 3.5)); dit("pendule y", X[1], Math.sin((w - 1) * 3.5) * Math.sin((w + 1) * 3.5)); }
  dit("Gronwall", 1e-6 * Math.exp(10), .022, 1e-2); dit("trace", D1(t => det(expo(ech([[1, 2], [3, -4]], t))), 0), -3); { const a = [2 / 3, -1 / 3, 2 / 3], M = [[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]], th = 1.1, R = expo(ech(M, th)); dit("rotation", ecart(R, plusM(plusM(Id(3), ech(M, Math.sin(th))), ech(mul(M, M), 1 - Math.cos(th)))) < 1e-12, true); }
  dit("47,1", 10 * Math.log(100 * Math.sqrt(11 / 9)), 47.1, 1e-3); dit("balai", Math.cosh(5), 74.2, 1e-3); dit("balai réglé", rk((t, [x, u]) => [u, -4 * x - 4 * u], 0, [1, 0], 1.3)[0], (1 + 2.6) * Math.exp(-2.6));
  for (let j = 0; j < 40; j++) { let X = [Math.cos(j * .16), Math.sin(j * .16)], c = 0; for (let k = 0; k < 2000; k++) { const Y = pas((x, [A, B]) => [B, -(2 + Math.cos(x)) * A], k * Math.PI / 2000, X, Math.PI / 2000); if (X[0] * Y[0] < 0) c++; X = Y; } dit("zéros comptés", c >= 1, true); }
  /* Problème */
  const z = t => 194 + 5 * Math.exp(.73 * t); [199, 204, 216, 239, 287, 386].forEach((x, t) => dit("Richardson " + t, Math.round(z(t)), x)); dit("s(10)", z(10), 7595, 1e-3); dit("doublement", Math.log(2) / .73, .95, 1e-2); dit("1914", Math.log(194 / 4) / .73, 5.3, 1e-2); dit("26 fois", z(10) / 289 > 26, true);
  { const [k, al, g, h, x0, y0] = [1.4, .9, .6, -.2, 1, 2], X = rk((t, [x, y]) => [k * y - al * x + g, k * x - al * y + h], 0, [x0, y0], 1.5), e = (g + h) / (al - k), l = (g - h) / (k + al), s = e + (x0 + y0 - e) * Math.exp((k - al) * 1.5), d = l + (x0 - y0 - l) * Math.exp(-(k + al) * 1.5); dit("x", X[0], (s + d) / 2); dit("y", X[1], (s - d) / 2); }
  { const [k, al, g, h] = [1.4, .9, -.9, -.4], e = (g + h) / (al - k), s0 = 1.6, T = Math.log(e / (e - s0)) / (k - al); dit("désarmement", rk((t, [s]) => [(k - al) * s + g + h], 0, [s0], T)[0], 0); }
  for (const [k, l, al, be, z] of [[1, 2, 2, 1.1, true], [1, 2, 1, 1.9, false], [3, .2, 1, 1, true], [3, .5, 1, 1, false]]) dit("paix stable", loin([[-al, k], [l, -be]], 11) < 1e-3, z);
}

const seul = []; for (const id of Object.keys(E)) for (const e of E[id].exos) if (!faitsNoms.has(id + e.nom)) seul.push(id + " / " + e.nom);
if (FAUX) { const oublies = [...faitsNoms].filter(x => !reperes.has(x)); console.log(`Réponses faussées : ${reperes.size} séries sur ${faitsNoms.size} les détectent.`); if (oublies.length) console.log(oublies.join("\n")); process.exit(oublies.length ? 1 : 0); }
console.log(`${faits} calculs, ${ko} écart(s). Relus, pas recalculés : ${seul.length} séries.`); if (ko || process.env.LISTE) console.log(seul.join("\n")); process.exit(ko ? 1 : 0);
