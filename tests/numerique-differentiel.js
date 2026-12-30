/* Contrôle indépendant du chapitre 33 : on relit la fonction dans l'énoncé, et on calcule toutes les dérivées par différences finies ; les extremums sont cherchés
   par balayage du domaine ou de la contrainte ; les solutions d'équations sont remplacées dans l'équation. Jamais avec les formules des corrections.
   Usage : node tests/numerique-differentiel.js 100 ; FAUX=1 pour essayer des réponses faussées. */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8"), page = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const { Alea, E } = new Function([...page.matchAll(/src="js\/((?:moteur|outils|exos-[^"]*)\.js)"/g)].map(x => src(x[1])).join("\n") + ";return{Alea,E:EXOS_DIFFERENTIEL}")();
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

/* ---------- Dériver, balayer ---------- */
const NOMS = ["x", "y", "z"], fv = (s, V = NOMS) => { const f = C(s); return p => f(Object.fromEntries(p.map((x, i) => [V[i], x]))); }, dec = (p, i, h) => p.map((x, k) => k === i ? x + h : x);
const d1 = (f, p, i, h = 2e-3) => (8 * (f(dec(p, i, h)) - f(dec(p, i, -h))) - f(dec(p, i, 2 * h)) + f(dec(p, i, -2 * h))) / (12 * h), grad = (f, p) => p.map((_, i) => d1(f, p, i)), hess = (f, p) => p.map((_, i) => p.map((_, j) => d1(q => d1(f, q, j, 6e-3), p, i, 6e-3))), ps = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), norme = a => Math.sqrt(ps(a, a));
const nb = s => s.split(",").map(x => num(x)), pt = (t, re) => nb(m(t, re)[0]), mats = t => [...t.matchAll(/\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}/g)].map(x => x[1].split("\\\\").map(l => l.split("&").map(z => num(z)))), mul = (A, B) => A.map(l => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0))), plusM = (A, B) => A.map((l, i) => l.map((x, j) => x + B[i][j]));
const eg2 = (a, v, e = 1e-6) => { const w = a.valeur.split(";").map(x => num(x)); return w.length === v.length && w.every((x, i) => proche(x, v[i], e)) ? "" : "trouvé " + v; }, det2 = M => M[0][0] * M[1][1] - M[0][1] * M[1][0], PTS = [[.3, .7], [-1.1, .4], [1.3, -.8]], egF = (a, g, P = PTS, V = NOMS, e = 1e-6) => P.every(p => proche(fv(a.valeur, V)(p), g(p), e)) ? "" : "écart en un point";
const DEF = t => m(t, /f\(x,y(?:,z)?\)=([^$]*)\$/)[0], signe = x => x > 1e-6 ? 1 : x < -1e-6 ? -1 : 0, NOMSNAT = [/^Un minimum/, /^Un maximum/, /col$/, /conclure$/], nature = M => { const d = det2(M), t = M[0][0] + M[1][1]; return signe(d) > 0 ? (t > 0 ? 0 : 1) : signe(d) < 0 ? 2 : 3; };
/* Maximum de f sur une famille de points, puis resserré autour du meilleur. */
const maxi = (f, par, [a, b], [c, d] = [0, 0], tours = 18) => { let u = (a + b) / 2, v = (c + d) / 2, du = (b - a) / 2, dv = (d - c) / 2, best = -Infinity; for (let k = 0; k < tours; k++) { let U = u, V = v; for (let i = -16; i <= 16; i++) for (let j = dv ? -16 : 0; j <= (dv ? 16 : 0); j++) { const s = Math.min(b, Math.max(a, u + du * i / 16)), t = Math.min(d, Math.max(c, v + dv * j / 16)), z = f(par(s, t)); if (z > best) { best = z; U = s; V = t; } } u = U; v = V; du /= 3.5; dv /= 3.5; } return best; };
const disque = R => [(r, t) => [r * Math.cos(t), r * Math.sin(t)], [0, R], [0, 2 * Math.PI]];

/* 33.1 */
const di = "differentielle";
chaque(di, "Appliquer une différentielle", (t, a) => eg(a, ps(grad(fv(DEF(t)), pt(t, /a=\(([^)]*)\)/)), pt(t, /h=\(([^)]*)\)/))));
chaque(di, "Les deux coefficients", (t, a) => eg2(a, grad(fv(DEF(t)), pt(t, /a=\(([^)]*)\)/))));
chaque(di, "Avec une norme", (t, a) => { const k = m(t, /f\(x\)=(-?\d*)\\\|x/)[0], c = k === "" ? 1 : k === "-" ? -1 : +k, b = pt(t, /b=\(([^)]*)\)/), s = +(m(t, /\\\|\^2([-+]\d*)\\langle/)[0] + "").replace(/^([-+])$/, "$11"); return eg(a, ps(grad(p => c * ps(p, p) + s * ps(b, p), pt(t, /a=\(([^)]*)\)/)), pt(t, /h=\(([^)]*)\)/))); });
const dirM = (f, A, H, h = 1e-3) => { const g = s => f(A.map((l, i) => l.map((x, j) => x + s * H[i][j]))).flat(), [p, q, r, u] = [g(h), g(-h), g(2 * h), g(-2 * h)]; return p.map((x, i) => (8 * (x - q[i]) - r[i] + u[i]) / (12 * h)); }, inv2 = M => { const d = det2(M); return [[M[1][1] / d, -M[0][1] / d], [-M[1][0] / d, M[0][0] / d]]; };
chaque(di, "Le carré d'une matrice", (t, a) => { const [A, H] = mats(t); return eg2(a, dirM(M => mul(M, M), A, H)); });
chaque(di, "L'inverse d'une matrice", (t, a) => { const [A, H] = mats(t); return eg2(a, dirM(inv2, A, H, 2e-4), 1e-5); });
chaque(di, "Un déterminant qui varie", (t, a) => { const [A, H] = mats(t); return eg(a, dirM(M => [[det2(M)]], A, H)[0]); });

/* 33.2 */
const ja = "jacobienne", deux = (t, v = "x,y", n = "f") => { const s = m(t, new RegExp(n + "\\(" + v + "\\)=(?:\\$ \\$)?\\(([^$]*)\\)\\$"))[0].split("\\,,\\,"); return s.map(x => fv(x)); }, jac = (F, p) => F.map(f => grad(f, p));
chaque(ja, "Écrire une matrice jacobienne", (t, a) => eg2(a, jac(deux(t), pt(t, /au point \$\(([^)]*)\)/)).flat()));
chaque(ja, "Quelle taille ?", (t, a) => { const dim = s => s ? +s : 1, x = [...t.matchAll(/\\mathbb\{R\}(?:\^(\d))?/g)].map(z => dim(z[1])); return x[1] !== x[2] ? "! dimensions" : eg2(a, [x[3], x[0]]); });
chaque(ja, "Multiplier deux jacobiennes", (t, a) => { const [A, B] = mats(t); return eg2(a, dirCol(A, B)); });
function dirCol(A, B) { const f = p => A.map(l => ps(l, p)), g = q => B.map(l => ps(l, q)), c = [0, 1].map(j => g(f([+(j === 0), +(j === 1)]))); return [c[0][0], c[1][0], c[0][1], c[1][1]]; }
chaque(ja, "Un point qui se déplace", (t, a) => { const v = pt(t, /vitesse est \$\(([^)]*)\)/), [A] = mats(t); return eg2(a, A.map(l => ps(l, v))); });
chaque(ja, "Attention au point", (t, a) => { const F = deux(t), g = fv(m(t, /g\(u,v\)=([^$]*)\$/)[0], ["u", "v"]); return eg2(a, grad(p => g(F.map(f => f(p))), pt(t, /a=\(([^)]*)\)/))); });
chaque(ja, "Jacobienne de la réciproque", (t, a) => { const [A] = mats(t), w = a.valeur.split(";").map(x => num(x)), P = mul([[w[0], w[1]], [w[2], w[3]]], A); return P.flat().every((x, i) => proche(x, [1, 0, 0, 1][i])) ? "" : "le produit n'est pas I"; });
chaque(ja, "Agrandir les aires", (t, a) => { const F = deux(t), [x, y] = pt(t, /au point \$\(([^)]*)\)/), e = 1e-4, P = [[x - e, y - e], [x + e, y - e], [x + e, y + e], [x - e, y + e]].map(p => F.map(f => f(p))); let s = 0; P.forEach((p, i) => { const q = P[(i + 1) % 4]; s += (p[0] * q[1] - q[0] * p[1]) / 2; }); return eg(a, Math.abs(s) / 4 / e / e, 1e-4); });

/* 33.3 */
const su = "suivre-gradient", champ = t => m(t, /\\nabla f\(x,y\)=\(([^$]*)\)\$/)[0].split("\\,,\\,").map(x => fv(x)), simpson = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * f(a + k * h); return s * h / 3; };
chaque(su, "Un gradient à trois variables", (t, a) => eg2(a, grad(fv(DEF(t)), pt(t, /\\nabla f\(([-\d,]*)\)/))));
chaque(su, "La plus grande pente", (t, a) => { const g = pt(t, /\\nabla f\(a\)=\(([^)]*)\)/); return eg(a, maxi(v => ps(v, g), (u, w) => [Math.cos(u) * Math.sin(w), Math.sin(u) * Math.sin(w), Math.cos(w)], [0, 2 * Math.PI], [0, Math.PI])); });
chaque(su, "La hauteur gagnée", (t, a) => { const G = champ(t), [b, c] = [...m(t, /Que vaut \$([^$]*)\$/)[0].matchAll(/f\(([^)]*)\)/g)].map(x => nb(x[1])), d = b.map((x, i) => x - c[i]); return eg(a, simpson(s => ps(G.map(g => g(c.map((x, i) => x + s * d[i]))), d), 0, 1)); });
chaque(su, "Majorer un accroissement", (t, a) => { const k = +m(t, /\\leqslant (\d+)/)[0], x = pt(t, /a=\(([^)]*)\)/), y = pt(t, /b=\(([^)]*)\)/); return eg(a, k * norme(x.map((z, i) => z - y[i]))); });
chaque(su, "Retrouver une fonction", (t, a) => { const G = champ(t), f = fv(a.valeur), c = +m(t, /f\(0,0\)=(-?\d+)/)[0]; return !proche(f([0, 0]), c) ? "valeur en 0" : PTS.every(p => grad(f, p).every((x, i) => proche(x, G[i](p)))) ? "" : "mauvais gradient"; });
chaque(su, "Marcher vers un point", (t, a) => { const A = pt(t, /a=\(([^)]*)\)/), B = pt(t, /b=\(([^)]*)\)/), g = pt(t, /\\nabla f\(a\)=\(([^)]*)\)/), d = B.map((x, i) => x - A[i]); return eg(a, ps(g, d.map(x => x / norme(d)))); });
chaque(su, "Un tour complet", (t, a) => { const F = m(t, /F\(x,y\)=\(([^$]*)\)\$/)[0].split("\\,,\\,").map(x => fv(x)), G = m(t, /\\gamma\(t\)=\(([^$]*)\)\$/)[0].split("\\,,\\,").map(x => fn(x, "t")); return eg(a, simpson(s => { const p = G.map(g => g(s)), e = 1e-4, v = G.map(g => (g(s + e) - g(s - e)) / 2 / e); return ps(F.map(f => f(p)), v); }, 0, 2 * Math.PI)); });

/* 33.4 */
const sw = "schwarz";
chaque(sw, "Une dérivée croisée", (t, a) => { const f = fv(DEF(t)); return egF(a, p => hess(f, p)[0][1]); });
chaque(sw, "Ordre 2 en un point", (t, a) => { const H = hess(fv(DEF(t)), [0, 0]), q = m(t, /Calcule \$([^$]*)\(0,0\)\$/)[0]; return eg(a, /x\\partial y/.test(q) ? H[0][1] : /x\^2/.test(q) ? H[0][0] : H[1][1], 1e-5); });
chaque(sw, "Calculer un laplacien", (t, a) => { const f = fv(DEF(t)); return egF(a, p => { const H = hess(f, p); return H[0][0] + H[1][1]; }); });
cases(sw, "Gradient ou non ?", c => { const [P, Q] = m(c, /P=([^$]*)\$ et \$Q=([^$]*)\$/).map(x => fv(x)), T = (a, b) => a.map((x, i) => simpson(s => ps([P, Q].map(f => f(a.map((x, j) => x + s * (b[j] - x)))), b.map((y, j) => y - a[j])), 0, 1, 40)).slice(0, 1)[0]; return Math.abs(T([0, 0], [1, .3]) + T([1, .3], [.4, 1.2]) + T([.4, 1.2], [0, 0])) < 1e-7; });
chaque(sw, "Choisir un coefficient", (t, a) => { const [P, Q] = m(t, /le champ \$\(([^$]*)\)\$/)[0].split("\\,,\\,").map(x => C(x)), k = num(a.valeur), p = [.7, 1.3]; return proche(d1(q => P({ x: q[0], y: q[1], k }), p, 1), d1(q => Q({ x: q[0], y: q[1], k }), p, 0)) ? "" : "dérivées croisées différentes"; });
chaque(sw, "Dériver deux fois une composée", (t, a) => { const [X, Y] = m(t, /g\(t\)=f\(([^$]*)\)\$/)[0].split("\\,,\\,").map(x => fn(x, "t")), v = re => +m(t, re)[0], D = v(/\{\\partial f\}\{\\partial x\}=(-?\d+)/), F = v(/\{\\partial f\}\{\\partial y\}=(-?\d+)/), A = v(/\{\\partial x\^2\}=(-?\d+)/), B = v(/\{\\partial x\\partial y\}=(-?\d+)/), G = v(/\{\\partial y\^2\}=(-?\d+)/), f = (x, y) => D * x + F * y + (A * x * x + 2 * B * x * y + G * y * y) / 2 + x ** 3 - x * y * y, h = 1e-2, g = s => f(X(s), Y(s)); return eg(a, (-g(2 * h) + 16 * g(h) - 30 * g(0) + 16 * g(-h) - g(-2 * h)) / 12 / h / h, 1e-5); });
chaque(sw, "Un laplacien en dimension p", (t, a) => { const p = +m(t, /R\}\^\{(\d)\}/)[0], n = m(t, /f\(x\)=\\\|x\\\|(?:\^\{(\d)\})?\$/)[0], k = n ? +n : 1, x = S(1, p).map(i => .3 + .2 * i), f = q => norme(q) ** k; let s = 0; for (let i = 0; i < p; i++) s += d1(q => d1(f, q, i, 6e-3), x, i, 6e-3); return eg(a, s / norme(x) ** (k - 2)); });

/* 33.5 */
const ed = "edp", XT = ["x", "t"], u1 = (f, p, i) => d1(f, p, i, 1e-3), u2 = (f, p, i) => d1(q => d1(f, q, i, 5e-3), p, i, 5e-3), init = (t, f, re) => { const g = fn(m(t, re)[0], "x"); return [-.6, .3, 1.1].every(x => proche(f([x, 0]), g(x))) ? "" : "valeur initiale"; };
cases(ed, "Solution du transport ?", (c, t) => { const v = +m(t, /\+(\d)\\frac/)[0], f = fv(c, XT); return PTS.every(p => { const q = p.map(x => x / 4); return Math.abs(u1(f, q, 1) + v * u1(f, q, 0)) < 1e-4 * (1 + Math.abs(u1(f, q, 0))); }); });
chaque(ed, "Une forme qui avance", (t, a) => { const s = m(t, /\\partial t\}([-+]\d?)\\frac/)[0], c = s === "+" ? 1 : s === "-" ? -1 : +s, f = fv(a.valeur, XT); return PTS.every(p => proche(u1(f, p, 1), -c * u1(f, p, 0), 1e-5)) ? init(t, f, /u\(x,0\)=([^$]*)\$/) : "équation non vérifiée"; });
chaque(ed, "La constante est une fonction", (t, a) => { const f = fv(a.valeur), g = fv(m(t, /\(x,y\)=([^$]*)\$/)[0]), h = fn(m(t, /f\(0,y\)=([^$]*)\$/)[0], "y"); return PTS.every(p => proche(d1(f, p, 0), g(p)) && proche(f([0, p[1]]), h(p[1]))) ? "" : "ne convient pas"; });
chaque(ed, "Quelle vitesse ?", (t, a) => { const f = fv(m(t, /u\(x,t\)=([^$]*)\$/)[0], XT), p = [.13, .11]; return eg(a, Math.sqrt(u2(f, p, 1) / u2(f, p, 0)), 1e-3); });
chaque(ed, "Suivre des droites", (t, a) => { const s = m(t, /vérifie \$(-?\d?)\\frac/)[0], c = s === "" ? 1 : s === "-" ? -1 : +s, f = fv(a.valeur); return PTS.every(p => proche(c * d1(f, p, 0), -d1(f, p, 1), 1e-5)) ? init(t, f, /f\(x,0\)=([^$]*)\$/) : "équation non vérifiée"; });
chaque(ed, "Une corde lâchée sans vitesse", (t, a) => { const c2 = +m(t, /=(\d+)\\frac/)[0], f = fv(a.valeur, XT), P = [[.3, .07], [.9, .15], [-.4, .02]]; return !P.every(p => Math.abs(u2(f, p, 1) - c2 * u2(f, p, 0)) < 2e-2 * (1 + Math.abs(u2(f, p, 1)))) ? "équation non vérifiée" : Math.abs(u1(f, [.4, 0], 1)) > 1e-6 ? "vitesse initiale" : init(t, f, /u\(x,0\)=([^$]*)\$/); });
chaque(ed, "La chaleur s'étale", (t, a) => { const s = m(t, /=(\d?)\\frac\{\\partial\^2u/)[0], D = s ? +s : 1, f = fv(a.valeur, XT), P = [[.3, .07], [.9, .05], [-.4, .02]]; return !P.every(p => Math.abs(u1(f, p, 1) - D * u2(f, p, 0)) < 2e-3 * (1 + Math.abs(u1(f, p, 1)))) ? "équation non vérifiée" : init(t, f, /u\(x,0\)=([^$]*)\$/); });

/* 33.6 */
const st = "surfaces-tangentes", M0 = t => pt(t, /M_0=\(([^)]*)\)/), eqs = t => { const [g, d] = m(t, /d'équation \$([^$]*)\$/)[0].split("="); return [fv(g), num(d)]; };
chaque(st, "La pente d'une tangente", (t, a) => { const [f, k] = eqs(t), [x0, y0] = M0(t), e = 1e-4, suit = h => { let y = y0; for (let i = 0; i < 60; i++) y -= (f([x0 + h, y]) - k) / d1(f, [x0 + h, y], 1); return y; }; return !proche(f([x0, y0]), k) ? "! point hors courbe" : eg(a, (suit(e) - suit(-e)) / 2 / e, 1e-4); });
chaque(st, "Un vecteur normal", (t, a) => { const [f, k] = eqs(t); return !proche(f(M0(t)), k) ? "! point hors surface" : eg2(a, grad(f, M0(t))); });
chaque(st, "Équation d'un plan tangent", (t, a) => { const [f, k] = eqs(t), M = M0(t), n = fv(m(t, /pour équation \$([^$=]*)=d/)[0]), g = grad(f, M), l = [n([1, 0, 0]), n([0, 1, 0]), n([0, 0, 1])]; return !proche(f(M), k) ? "! point hors surface" : !proche(g[0] * l[1], g[1] * l[0]) || !proche(g[1] * l[2], g[2] * l[1]) ? "! mauvaise direction" : eg(a, n(M)); });
cases(st, "Point régulier ou non ?", c => { const [g, d] = c.split("=").map(x => fv(x)); return norme(grad(p => g(p) - d(p), [0, 0, 0])) > 1e-3; });
chaque(st, "Un plan tangent bien orienté", (t, a) => { const R2 = +m(t, /=(\d+)\$/)[0], n = fv(m(t, /au plan \$([^$=]*)=0/)[0]), l = [n([1, 0, 0]), n([0, 1, 0]), n([0, 0, 1])], k = Math.sqrt(R2) / norme(l) * Math.sign(l[2]); return eg2(a, l.map(x => k * x)); });
chaque(st, "La tangente à une intersection", (t, a) => { const u = pt(t, /\\nabla f\(M_0\)=\(([^)]*)\)/), v = pt(t, /\\nabla g\(M_0\)=\(([^)]*)\)/), w = a.valeur.split(";").map(x => num(x)), D = u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]); return Math.abs(ps(u, w)) < 1e-9 && Math.abs(ps(v, w)) < 1e-9 && proche(ps(w, w), ps(u, u) * ps(v, v) - ps(u, v) ** 2) && D > 0 ? "" : "ce n'est pas le produit vectoriel"; });
chaque(st, "Un volume qui ne change pas", (t, a) => { const M = pt(t, /tangent en \$\(([^)]*)\)/), g = grad(p => p[0] * p[1] * p[2], M), d = ps(g, M); return eg(a, g.reduce((s, x) => s * d / x, 1) / 6); });

/* 33.7 */
const he = "hessienne";
chaque(he, "Écrire une matrice hessienne", (t, a) => eg2(a, hess(fv(DEF(t)), pt(t, /a=\(([^)]*)\)/)).flat(), 1e-5));
chaque(he, "Trois variables", (t, a) => eg2(a, hess(fv(DEF(t)), [.3, -.4, .7]).flat(), 1e-5));
chaque(he, "Le terme d'ordre 2", (t, a) => { const [H] = mats(t), h = pt(t, /h=\(([^)]*)\)/); return eg(a, ps(h, H.map(l => ps(l, h))) / 2); });
chaque(he, "Lire la hessienne dans un développement", (t, a) => eg2(a, hess(fv(m(t, /\)=([^$]*)\+o\(/)[0], ["u", "v"]), [0, 0]).flat(), 1e-5));
chaque(he, "Développer à l'ordre 2", (t, a) => { const f = fv(DEF(t)), g = fv(a.valeur), z = [0, 0], A = [f(z), ...grad(f, z), ...hess(f, z).flat()], B = [g(z), ...grad(g, z), ...hess(g, z).flat()]; return A.every((x, i) => proche(x, B[i], 1e-5)) ? "" : "dérivées différentes en 0"; });
chaque(he, "La courbure dans une direction", (t, a) => { const f = fv(DEF(t)), A = pt(t, /a=\(([^)]*)\)/), h = pt(t, /h=\(([^)]*)\)/), g = s => f(A.map((x, i) => x + s * h[i])), e = 1e-2; return eg(a, (-g(2 * e) + 16 * g(e) - 30 * g(0) + 16 * g(-e) - g(-2 * e)) / 12 / e / e, 1e-6); });
chaque(he, "Une valeur approchée plus précise", (t, a) => { const f = fv(DEF(t)), h = m(t, /approchée de \$f\(([^$]*)\)\$/)[0].split("\\,;\\,").map(x => num(x)), z = [0, 0]; return eg(a, f(z) + ps(grad(f, z), h) + ps(h, hess(f, z).map(l => ps(l, h))) / 2, 1e-6); });

/* 33.8 */
const na = "nature-hessienne";
chaque(na, "Déterminant et trace", (t, a) => NOMSNAT[nature(mats(t)[0])].test(choisi(a)) ? "" : "autre nature");
chaque(na, "Un point critique en (0,0)", (t, a) => { const f = fv(DEF(t)); return norme(grad(f, [0, 0])) > 1e-6 ? "! pas critique" : NOMSNAT[nature(hess(f, [0, 0]).map(l => l.map(x => Math.round(x * 1e5) / 1e5)))].test(choisi(a)) ? "" : "autre nature"; });
chaque(na, "Avec les valeurs propres", (t, a) => { const l = m(t, /H_f\(a\)\$ sont ([^.]*)\./)[0].replace(/\$/g, "").split(",").map(Number), k = l.some(x => x > 0) && l.some(x => x < 0) ? 2 : l.includes(0) ? 3 : l[0] > 0 ? 0 : 1; return NOMSNAT[k].test(choisi(a)) ? "" : "autre nature"; });
const critiques = f => { const L = []; for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) { let p = [i / 2 + .013, j / 2 - .017]; for (let k = 0; k < 60; k++) { const g = grad(f, p), H = hess(f, p), d = det2(H); if (Math.abs(d) < 1e-9) break; p = [p[0] - (H[1][1] * g[0] - H[0][1] * g[1]) / d, p[1] - (H[0][0] * g[1] - H[1][0] * g[0]) / d]; } if (norme(p) < 12 && norme(grad(f, p)) < 1e-7 && !L.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-3)) L.push(p); } return L; }, gardes = new Map(), crit = s => { if (!gardes.has(s)) gardes.set(s, critiques(fv(s))); return gardes.get(s); };
chaque(na, "Creux, bosses et cols", (t, a) => { const f = fv(DEF(t)); return eg(a, crit(DEF(t)).filter(p => nature(hess(f, p)) === 2).length); });
chaque(na, "Un seul extremum local", (t, a) => { const f = fv(DEF(t)), L = crit(DEF(t)).filter(p => nature(hess(f, p)) < 2); return L.length !== 1 ? "! nombre d'extremums " + L.length : a.type === "couple" ? eg2(a, L[0], 1e-5) : eg(a, f(L[0]), 1e-5); });
chaque(na, "Selon un paramètre", (t, a) => { const s = C(DEF(t).replace(/2m\\,xy/, "2m(xy)")), ok = k => nature(hess(p => s({ x: p[0], y: p[1], m: k }), [0, 0]).map(l => l.map(x => Math.round(x * 1e4) / 1e4))) === 0; if (a.type === "intervalle") { const I = a.valeur, [u, v] = [I.a, I.b].map(q => q.n / q.d); return I.ao && I.bo && ok(u + .01) && ok(v - .01) && !ok(u) && !ok(v) && !ok(u - .01) && !ok(v + .01) ? "" : "bornes"; } const k = num(a.valeur); return ok(k) && !S(1, 8).some(j => ok(k + j)) ? "" : "un autre entier convient mieux"; });
cases(na, "Quand la hessienne se tait", c => { const f = fv(c); for (const r of [.3, .1, .03, .01]) for (const q of [1, 1.5, 2]) for (let k = 0; k < 180; k++) { const x = r * Math.cos(k * Math.PI / 90), y = r * Math.sin(k * Math.PI / 90); for (const P of [[x, y], [Math.sign(x) * Math.abs(x) ** q, y], [x, Math.sign(y) * Math.abs(y) ** q]]) if (f(P) < -1e-14) return false; } return true; });

/* 33.9 */
const eg0 = "extremums-globaux", but = t => (/Quel est le maximum/.test(t) ? 1 : -1);
chaque(eg0, "Une fonction affine sur un disque", (t, a) => { const f = fv(DEF(t)), s = but(t), R = Math.sqrt(+m(t, /\\leqslant (\d+)/)[0]); return eg(a, s * maxi(p => s * f(p), ...disque(R))); });
chaque(eg0, "Sur un rectangle", (t, a) => { const f = fv(DEF(t)), s = but(t), [A, B] = [...t.matchAll(/\\leqslant (\d+)/g)].map(x => +x[1]); return eg(a, s * maxi(p => s * f(p), (x, y) => [x, y], [0, A], [0, B])); });
cases(eg0, "Un minimum sur tout le plan ?", c => { const f = fv(c); let mn = Infinity; for (let k = 0; k < 20000; k++) { const w = k * Math.PI / 10000; mn = Math.min(mn, f([1e4 * Math.cos(w), 1e4 * Math.sin(w)])); } return mn > 1e6; });
chaque(eg0, "Dedans, puis au bord", (t, a) => { const f = fv(DEF(t)), s = but(t), R = Math.sqrt(+m(t, /\\leqslant (\d+)/)[0]); return eg(a, s * maxi(p => s * f(p), ...disque(R)), 1e-6); });
chaque(eg0, "Un produit sur un triangle", (t, a) => { const f = fv(DEF(t)), k = +m(t, /x\+y\\leqslant (\d+)/)[0]; return eg(a, maxi(f, (u, v) => [u, v * (k - u)], [0, k], [0, 1]), 1e-6); });
chaque(eg0, "La boîte la moins chère", (t, a) => { const V = +m(t, /volume de \$([^$]*)\$/)[0].replace(/\\,/g, ""), f = ([x, y]) => -(x * y + 2 * V / x + 2 * V / y), mn = -maxi(f, (x, y) => [x, y], [.5, 40], [.5, 40], 24); if (/surface de carton possible/.test(t)) return eg(a, mn, 1e-6); const h = num(a.valeur), c = Math.sqrt(V / h); return proche(-f([c, c]), mn, 1e-6) ? "" : "cette boîte n'est pas la meilleure"; });

/* 33.10 */
const la = "lagrange";
cases(la, "Tangent à la sphère ?", (c, t) => Math.abs(ps(pt(t, /x=\(([^)]*)\)/), nb(c.replace(/[$()]/g, "")))) < 1e-9);
chaque(la, "Compléter un vecteur tangent", (t, a) => { const g = pt(t, /\\nabla g\(x\)=\(([^)]*)\)/), [u, v] = m(t, /vecteur \$\((-?\d+),(-?\d+),t\)/).map(Number); return proche(ps(g, [u, v, num(a.valeur)]), 0) ? "" : "pas orthogonal"; });
chaque(la, "Trouver le multiplicateur", (t, a) => { const f = pt(t, /\\nabla f\(x\)=\(([^)]*)\)/), g = pt(t, /\\nabla g\(x\)=\(([^)]*)\)/), l = num(a.valeur); return f.every((x, i) => proche(x, l * g[i])) ? "" : "ne convient pas"; });
cases(la, "Suspect ou non ?", c => { const [u, v] = [...c.matchAll(/=\(([^)]*)\)/g)].map(x => nb(x[1])); return u[0] * v[1] === u[1] * v[0]; });
const ellipse = g => (w => { const c = Math.cos(w), s = Math.sin(w), q = g([c, s]); return [c / Math.sqrt(q), s / Math.sqrt(q)]; });
chaque(la, "Une fonction linéaire sur une ellipse", (t, a) => eg(a, maxi(fv(DEF(t)), ellipse(fv(m(t, /l'ellipse \$([^$]*)=1\$/)[0])), [0, 2 * Math.PI])));
chaque(la, "Un produit sur une ellipse", (t, a) => { const [g, c] = m(t, /contrainte \$([^$]*)=(\d+)\$/), G = fv(g); return eg(a, maxi(p => p[0] * p[1], ellipse(p => G(p) / +c), [0, 2 * Math.PI])); });
chaque(la, "Partager un budget", (t, a) => { const S0 = +m(t, /x\+y\+z=(\d+)/)[0], f = fv(DEF(t)), v = a.valeur.split(";").map(x => num(x)); return !proche(v[0] + v[1] + v[2], S0) ? "somme" : proche(f(v), maxi(f, (u, w) => [u, w * (S0 - u), (1 - w) * (S0 - u)], [0, S0], [0, 1]), 1e-6) ? "" : "un autre partage est meilleur"; });

if (!FAUX) {
  const P3 = [.4, -.7, 1.1], lap = (f, p) => p.reduce((s, _, i) => s + u2(f, p, i), 0), v = (nom, x, y, e) => dit(nom, proche(x, y, e || 1e-5) || Math.abs(x - y) < (e || 1e-5), true);
  /* Fiches : « À toi » */
  { const Sy = [[1, 2], [2, -3]], h = [.3, .5], p = [.7, -.2]; v("33.1 a", ps(grad(x => ps(x, Sy.map(l => ps(l, x))), p), h), 2 * ps(p, Sy.map(l => ps(l, h)))); const A = [[1, 2], [3, -1]], H = [[0, 1], [2, 1]], MH = mul(A, H); v("33.1 b", dirM(M => { const q = mul(M, M); return [[q[0][0] + q[1][1]]]; }, A, H)[0], 2 * (MH[0][0] + MH[1][1])); }
  v("33.2", d1(([x, y]) => Math.atan2(y, x), [1, 2], 0), -Math.sin(Math.atan2(2, 1)) / Math.sqrt(5)); v("33.4", lap(([x, y]) => Math.exp(x) * Math.cos(y), [.3, .8]), 0); v("33.5", (Math.sin(.4 - .9) + Math.sin(.4 + .9)) / 2, Math.sin(.4) * Math.cos(.9));
  { const f = ([x, y]) => Math.log(1 + x + y * y), g = ([x, y]) => x + y * y - x * x / 2, e = 1e-3; v("33.7", (f([e, e]) - g([e, e])) / e / e, 0, 2e-3); }
  /* Exercices à rédiger */
  { const f = ([x, y]) => x || y ? x * y * (x * x - y * y) / (x * x + y * y) : 0; v("croisées 1", d1(p => d1(f, p, 0, 1e-6), [0, 0], 1), -1, 1e-4); v("croisées 2", d1(p => d1(f, p, 1, 1e-6), [0, 0], 0), 1, 1e-4); }
  { const f = ([x, y]) => x ** 3 * y + Math.sin(x - 2 * y), th = .6, c = Math.cos(th), s = Math.sin(th), g = ([u, w]) => f([u * c - w * s, u * s + w * c]), q = [.5, .3]; v("laplacien tourné", lap(g, q), lap(f, [q[0] * c - q[1] * s, q[0] * s + q[1] * c]), 1e-4); const M = r => simpson(t => f([.4 + r * Math.cos(t), -.2 + r * Math.sin(t)]), 0, 2 * Math.PI) / 2 / Math.PI; v("moyenne sur un cercle", (M(.02) - f([.4, -.2])) / .0001, lap(f, [.4, -.2]), 1e-3); }
  { const x = [0, 1, 2, 3], y = [1, 3, 4, 4], Sm = ([a, b]) => x.reduce((s, t, i) => s + (y[i] - a * t - b) ** 2, 0); v("moindres carrés", norme(grad(Sm, [1, 1.5])), 0); v("déterminant", det2(hess(Sm, [0, 0])), 4 * 16 * 1.25, 1e-5); }
  { const f = ([x, y]) => (y - x * x) * (y - 3 * x * x); v("piège", f([.1, .02]), -1e-4, 1e-9); } { const f = ([x, y]) => Math.exp(x + y) + x * x + y * y; dit("un seul point critique", critiques(f).length, 1); }
  { const f = ([x, y]) => Math.sin(x) + Math.sin(y) - Math.sin(x + y), p = [2 * Math.PI / 3, 2 * Math.PI / 3], H = hess(f, p); v("triangle", maxi(f, (u, w) => [u, w * (2 * Math.PI - u)], [0, 2 * Math.PI], [0, 1]) / 2, 3 * Math.sqrt(3) / 4); v("H triangle", det2(H), 9 / 4); v("H triangle 2", H[0][0], -Math.sqrt(3)); }
  { const f = ([x, y]) => x * x + y * y * (1 - x) ** 3; dit("un seul creux", crit("x^2+y^2(1-x)^3").length, 1); dit("pas de fond", f([2, 100]) < -9000, true); }
  { const H = p => -p.reduce((s, x) => s + (x ? x * Math.log(x) : 0), 0); v("dé truqué", H([.5, .1, .1, .1, .1, .1]), 1.5, 2e-3); v("dé", H(Array(6).fill(1 / 6)), 1.79, 2e-3); v("entropie", H([.5, .1, .1, .1, .1, .1]), Math.log(2) / 2 + Math.log(10) / 2); }
  { const f = ([x, y, z]) => x * x + y * y - z * z; for (const t of [-2, .5, 3]) v("droites", f([1, t, t]), 1); }
  { const E1 = t => simpson(x => (Math.sin(Math.PI * x) * Math.exp(-(Math.PI ** 2) * t)) ** 2, 0, 1); dit("chaleur", (E1(.11) - E1(.09)) / .02 <= -2 * E1(.1), true); }
  /* Problème */
  const inv = c => p => 1 / norme(p.map((x, i) => x - c[i])), V = p => inv([0, 0, 1])(p) + inv([0, 0, -1])(p); v("1/r harmonique", lap(inv([0, 0, 0]), P3), 0, 1e-4); { const r = norme(P3); v("laplacien radial", lap(p => Math.sin(norme(p)), P3), -Math.sin(r) + 2 / r * Math.cos(r), 1e-4); }
  { const H = hess(V, [0, 0, 0]); [[-2, 0, 0], [0, -2, 0], [0, 0, 4]].forEach((l, i) => l.forEach((x, j) => v("deux charges", H[i][j], x, 1e-4))); v("sur l'axe", V([0, 0, .4]), 2 / (1 - .16)); v("à côté", V([.4, 0, 0]), 2 / Math.sqrt(1.16)); }
  v("1400", 4 * Math.PI * 1e-7 * 1000 * 9.8 / 9e-6, 1368.3, 1e-3);
  for (const [B0, b, c] of [[2, .7, .3], [1.5, -.8, -.2]]) { const Ph = ([x, y, z]) => B0 * z + b * (z * z - (x * x + y * y) / 2) + c * (z ** 3 - 1.5 * z * (x * x + y * y)), B2 = p => { const g = grad(Ph, p); return ps(g, g); }, H = hess(B2, [0, 0, 0]); v("Φ harmonique", lap(Ph, P3), 0, 1e-4); v("pente", d1(B2, [0, 0, 0], 2), 4 * B0 * b); v("zz", H[2][2], 2 * (4 * b * b + 6 * B0 * c), 1e-4); v("xx", H[0][0], 2 * (b * b - 3 * B0 * c), 1e-4); v("croisée", H[0][2], 0, 1e-4); let s = 0; hess(Ph, P3).flat().forEach(x => { s += 2 * x * x; }); v("Δ(B²)", lap(B2, P3), s, 1e-4); }
}

const seul = []; for (const id of Object.keys(E)) for (const e of E[id].exos) if (!faitsNoms.has(id + e.nom)) seul.push(id + " / " + e.nom);
if (FAUX) { const oublies = [...faitsNoms].filter(x => !reperes.has(x)); console.log(`Réponses faussées : ${reperes.size} séries sur ${faitsNoms.size} les détectent.`); if (oublies.length) console.log(oublies.join("\n")); process.exit(oublies.length ? 1 : 0); }
console.log(`${faits} calculs, ${ko} écart(s). Relus, pas recalculés : ${seul.length} séries.`); if (ko || process.env.LISTE) console.log(seul.join("\n")); process.exit(ko ? 1 : 0);
