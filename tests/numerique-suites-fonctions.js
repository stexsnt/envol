/* Contrôle indépendant du chapitre 26 : on lit les données dans l'énoncé (formules compilées), puis on calcule autrement : limites prises à un rang très grand,
   plus grands écarts relevés sur une grille serrée près des bornes, intégrales par la méthode de Simpson, séries additionnées terme à terme.
   Les questions « uniforme ou non », « normale ou non », « continue ou non » sont tranchées par ces relevés, jamais avec les textes des corrections.
   Usage : node tests/numerique-suites-fonctions.js 100 ; FAUX=1 pour essayer des réponses faussées. */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB, V } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "exos-asymptotique.js", "exos-espaces.js", "exos-determinants.js", "exos-integration.js", "exos-denombrement.js", "exos-probabilites.js", "exos-prehilbertiens.js", "exos-series.js", "exos-series2.js", "exos-integrales2.js", "exos-discretes.js", "exos-suites-fonctions.js", "problemes-suites-fonctions.js"].map(src).join("\n") + ";return{Alea,E:EXOS_SUITES_FONCTIONS,PB:PROBLEMES_SUITES_FONCTIONS}")();
const N = +process.argv[2] || 100, FAUX = !!process.env.FAUX; let ko = 0, faits = 0; const faitsNoms = new Set(), reperes = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };

/* ---------- Compilateur LaTeX → fonction de { n, x, t } ---------- */
const memo = new Map(), pw_ = (u, v) => { const w = u ** v; return w === Infinity ? 1e308 : w; }, C = s => { if (!memo.has(s)) memo.set(s, compile(s)); return memo.get(s); };
const FN1 = { "\\sin": Math.sin, "\\cos": Math.cos, "\\arctan": Math.atan, "\\ln": Math.log };
function compile(s) {
  const L = s.replace(/\$|\\(?:left|right|[bB]igg?)(?![a-z])|\\[,;! ]/g, " ").replace(/\{,\}/g, ".").match(/\\[a-z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+()[\]{}^!|]/g); let i = 0;
  let prof = 0; const attend = c => { if (L[i++] !== c) throw Error("lecture de " + s); };
  const arg = () => { if (L[i] === "{") { i++; const f = somme(); attend("}"); return f; } if (/^\d\d/.test(L[i] || "")) { const t = L[i]; L.splice(i, 1, t[0], t.slice(1)); } return base(); };
  const fin = () => i >= L.length || /^[-+)\]}]$/.test(L[i]) || L[i] === "|" && prof > 0;
  const base = () => {
    const t = L[i++]; if (t === undefined) throw Error("lecture de " + s);
    if (/^\d/.test(t)) return () => +t; if (t === "e") return () => Math.E; if (t === "\\pi") return () => Math.PI;
    if (/^[a-zA-Z]$/.test(t) || t === "\\alpha") return e => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return e[t]; };
    if (t === "\\frac") { const a = arg(), b = arg(); return e => a(e) / b(e); }
    if (t === "{") { const f = somme(); attend("}"); return f; } if (t === "(") { const f = somme(); attend(")"); return f; } if (t === "[") { const f = somme(); attend("]"); return f; }
    if (t === "|") { prof++; const f = somme(); prof--; attend("|"); return e => Math.abs(f(e)); }
    if (FN1[t]) { let p = null; if (L[i] === "^") { i++; p = arg(); } const a = L[i] === "(" ? base() : terme(true), g = FN1[t]; return p ? e => g(a(e)) ** p(e) : e => g(a(e)); }
    if (t === "\\sqrt") { const a = arg(); return e => Math.sqrt(a(e)); }
    throw Error("symbole " + t + " dans " + s);
  };
  const facteur = () => { let b = base(); while (L[i] === "^") { i++; const c = b, x = arg(); b = e => pw_(c(e), x(e)); } return b; };
  const terme = simple => { let f = facteur(); while (!fin() && !(simple && (L[i] === "\\times" || FN1[L[i]] || L[i] === "("))) { if (L[i] === "\\times") i++; const a = f, b = facteur(); f = e => a(e) * b(e); } return f; };
  const somme = () => { let g = 1; if (L[i] === "-" || L[i] === "+") g = L[i++] === "-" ? -1 : 1; let f = terme(); if (g < 0) { const a = f; f = e => -a(e); } while (L[i] === "+" || L[i] === "-") { const o = L[i++], a = f, b = terme(); f = o === "+" ? e => a(e) + b(e) : e => a(e) - b(e); } return f; };
  const f = somme(); if (i < L.length) throw Error("reste non lu dans " + s + " : " + L.slice(i).join(" ")); return f;
}
const num = (s, e = {}) => C(String(s))(e), f2 = s => { const f = C(s); return (n, x) => f({ n, x, t: x }); };

/* ---------- Intervalles et grilles ---------- */
const nb = s => /infty/.test(s) ? (/-/.test(s) ? -Infinity : Infinity) : num(s);
function intervalle(s) { s = s.replace(/\{\]\}/g, "]").replace(/\\left|\\right|\$|\\,|\{,\}/g, x => x === "{,}" ? "." : "").trim(); if (/^\\mathbb\{R\}_\+/.test(s)) return { a: 0, b: Infinity, ao: false, bo: true }; if (/^\\mathbb\{R\}/.test(s)) return { a: -Infinity, b: Infinity, ao: true, bo: true }; const x = s.match(/^([\][])(.*?);(.*?)([\][])$/); if (!x) throw Error("intervalle " + s); return { a: nb(x[2]), b: nb(x[3]), ao: x[1] === "]", bo: x[4] === "[" }; }
const dansI = (I, x) => (x > I.a || !I.ao && x === I.a) && (x < I.b || !I.bo && x === I.b);
/* Points réguliers, points de plus en plus serrés près des bornes, de 0 et de ±1, points très grands. */
function grille(I, H = 1e5) { const a = Math.max(I.a, -H), b = Math.min(I.b, H), g = new Set(), P = [a, b, 0, 1, -1, Math.PI / 2]; for (let k = 0; k <= 200; k++) { const w = Math.min(b, a + 12), u = Math.max(a, w - 12); g.add(u + (w - u) * k / 200); if (I.a === -Infinity) g.add(-6 + 12 * k / 200); } for (let k = 1; k <= 60; k++) { const d = 10 ** (-k / 10); P.forEach(p => { g.add(p + d); g.add(p - d); }); g.add(10 ** (k / 12)); g.add(-(10 ** (k / 12))); } P.forEach(p => g.add(p)); return [...g].filter(x => dansI(I, x)); }
const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * f(a + k * h); return s * h / 3; };
/* Intégrale raffinée près des deux bornes et de 1, pour les bosses et les paliers. */
const integ = (f, a, b) => { const c = [a]; for (let k = 7; k >= 0; k--) c.push(a + (b - a) * 10 ** -k / 2); for (let k = 1; k <= 7; k++) c.push(b - (b - a) * 10 ** -k / 2); c.push(b); if (a < 1 && b > 1) for (let k = 1; k <= 7; k++) c.push(1 - 10 ** -k / 2, 1 + 10 ** -k / 2); if (a < 1 && b > 1) c.push(1); c.sort((x, y) => x - y); let s = 0; for (let k = 1; k < c.length; k++) if (c[k] > c[k - 1]) s += simpson(f, c[k - 1], c[k], 200); return s; };
/* Somme d'une série : terme à terme ; alternée : moyennes répétées ; en 1/n^p : accélération de Richardson en puissances entières. */
function serie(u, a) {
  let s = 0, petits = 0; for (let n = a; n < a + 6000; n++) { const t = u(n); s += t; petits = Math.abs(t) < 1e-17 ? petits + 1 : 0; if (petits > 8) return s; }
  if (u(a + 50) * u(a + 51) < 0) { let P = []; s = 0; for (let n = a; n < a + 60; n++) { s += u(n); if (n >= a + 30) P.push(s); } while (P.length > 1) P = P.slice(1).map((x, k) => (x + P[k]) / 2); return P[0]; }
  const T0 = []; s = 0; let n = a; for (let k = 0; k <= 9; k++) { const M = a + 64 * 2 ** k; for (; n < M; n++) s += u(n); T0.push(s); } let T = T0; for (let r = 1; r < T0.length; r++) T = T.slice(1).map((x, k) => (2 ** r * x - T[k]) / (2 ** r - 1)); return T[0];
}
const S = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => a + k), proche = (x, y, e = 1e-9) => Math.abs(x - y) <= e * Math.max(1, Math.abs(x), Math.abs(y));
const eg = (a, v, e) => proche(num(a.valeur), v, e) ? "" : "trouvé " + v, choisi = a => a.choix[+a.valeur], veut = (a, i, L) => choisi(a) === L[i] ? "" : "trouvé " + L[i];
const egF = (a, g, e = 1e-5) => { const F = C(a.valeur), P = a.points || [1, 2, 3], v = a.lettre || "x"; for (const p of P) { const w = g(p); if (!proche(F({ [v]: p }), w, e)) return `en ${p} : trouvé ${w}`; } return ""; };
const couple = (a, u, v, e = 1e-9) => { const [x, y] = a.valeur.split(";").map(z => num(z)); return proche(x, u, e) && proche(y, v, e) ? "" : `trouvé ${u};${v}`; };
const bornes = (a, I) => { const w = a.valeur, q = z => typeof z === "number" ? z : z === null ? Infinity : z.n / z.d; return proche(q(w.a) === -Infinity ? -1e9 : q(w.a), I.a === -Infinity ? -1e9 : I.a) && proche(q(w.b) === Infinity ? 1e9 : q(w.b), I.b === Infinity ? 1e9 : I.b) && !!w.ao === I.ao && !!w.bo === I.bo ? "" : "trouvé " + JSON.stringify(I); };
function fausser(a) { const b = JSON.parse(JSON.stringify(a)); if (a.type === "nombre" || a.type === "reel" || a.type === "fonction") b.valeur = "(" + a.valeur + ")+1/97"; else if (a.type === "couple") { const [x, y] = a.valeur.split(";"); b.valeur = `${x};${y}+1`; } else if (a.type === "intervalle") { b.valeur = { ...a.valeur, ao: !a.valeur.ao }; } else if (a.type === "qcm") b.valeur = (+a.valeur + 1) % a.choix.length; else if (a.type === "cases") { const l = String(a.valeur).split(";").filter(x => x !== "").map(Number); b.valeur = (l.includes(0) ? l.filter(x => x) : [0, ...l]).join(";"); } return b; }
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)), a = FAUX ? fausser(q.attendu) : q.attendu; faits++; let r; try { r = f(q.enonce, a, q); } catch (x) { r = "! " + x.message; } if (FAUX) { if (r && r[0] !== "!") reperes.add(id + nom); else if (r) { ko++; console.log("ERREUR", id, nom, r); } } else if (r) { ko++; console.log("ÉCART", id, "|", nom, "|", q.enonce.slice(0, 400), "| attendu", JSON.stringify(q.attendu.valeur), "|", r); } } };
const dit = (nom, x, y, e = 1e-9) => { faits++; if (!proche(x, y, e)) { ko++; console.log("ÉCART", nom, x, y); } };
const parM = new Map(), garde = (k, f) => { if (!parM.has(k)) parM.set(k, f()); return parM.get(k); };
/* Coche-t-on exactement les phrases vraies ? juge(phrase) répond vrai ou faux. */
const cases = (a, juge) => { const b = String(a.valeur).split(";").filter(x => x !== "").map(Number); for (let i = 0; i < a.choix.length; i++) if (juge(a.choix[i]) !== b.includes(i)) return "désaccord sur « " + a.choix[i] + " »"; return ""; };
const EXPR = /^\$(.*?)\$ sur \$(.*)\$$/;

/* ---------- Suites de fonctions : diagnostic par relevés ---------- */
const GRAND = 1e12;
/* Limite simple : { ok, f } ; ok = false si, en un point de la grille, les valeurs ne se stabilisent pas ou explosent. */
const limiteEn = (f, x) => { const v = [GRAND, GRAND + 1, 1.37e12 + 2, 3e12 + 7].map(n => f(n, x)); if (v.some(z => !Number.isFinite(z) || Math.abs(z) > 1e100)) return null; return Math.max(...v) - Math.min(...v) < 1e-3 * Math.max(1, Math.abs(v[0])) ? v[0] : null; };
const grilleS = I => grille(I, 100).filter(x => Math.abs(x) <= 100).filter(x => x === Math.round(x) || Math.abs(Math.abs(x) - 1) > 1e-6 && Math.abs(x) > 1e-4 && Math.abs(x - Math.PI / 2) > 1e-4 || x === 0 || x === Math.PI / 2);
function diagnostic(t, dom) {
  return garde("D" + t + dom, () => {
    const f = f2(t), I = intervalle(dom), pts = grilleS(I), L = pts.map(x => limiteEn(f, x)); if (L.some(v => v === null)) return { simple: false };
    /* Continuité de la limite : en 0, ±1, π/2 et aux bornes, compare la valeur au point et juste à côté. */
    let continue_ = true; for (const p of [0, 1, -1, Math.PI / 2, I.a, I.b]) if (Number.isFinite(p) && dansI(I, p)) for (const s of [1, -1]) { const y = p + s * 1e-3; if (dansI(I, y)) { const u = limiteEn(f, p), w = limiteEn(f, y); if (Math.abs(u - w) > .1) continue_ = false; } }
    /* Plus grand écart pour des n croissants. La grille suit les bosses : points c/n, c/√n, c·n, et leurs symétriques. */
    const ecart = n => { const X = [...grille(I, 1e5)]; for (const c of [.5, 1, 1.5, 2, Math.PI / 2, 3]) for (const p of [c / n, c / Math.sqrt(n), c * n, 1 - c / n, 1 + c / n, -1 + c / n, -c / n, c / n / n, Math.PI / 2 - c / Math.sqrt(n)]) if (dansI(I, p)) X.push(p); let M = 0; for (const x of X) { const l = Math.abs(x) > 1e5 || Math.abs(Math.abs(x) - 1) < 1e-6 && Math.abs(x) !== 1 || Math.abs(x) < 1e-6 && x !== 0 ? limiteProche(f, x) : limiteEn(f, x); if (l !== null) M = Math.max(M, Math.abs(f(n, x) - l)); } return M; };
    const e1 = ecart(30), e2 = ecart(3000); return { simple: true, continue_, unif: e2 < .25 * e1 && e2 < .06, e1, e2 };
  });
}
/* Limite en un point très proche d'une singularité, ou très grand : on prend un rang bien plus grand encore. */
const limiteProche = (f, x) => { const z = limiteEn(f, x); if (z !== null) return z; const v = [1e15, 1.7e15].map(n => f(n, x)); return v.every(Number.isFinite) && Math.abs(v[0] - v[1]) < .05 ? v[0] : null; };

/* ---------- 26.1 ---------- */
{ const id = "convergence-simple";
  chaque(id, "Trouver la limite simple", (t, a) => { const [d, f] = m(t, /^Sur \$(.*?)\$, on pose \$f_n\(x\)=(.*?)\$\. Quelle/), I = intervalle(d), g = f2(f); return egF({ ...a, points: a.points.map(p => I.b === 1 ? p / 4 : I.a === 1 ? p + 1.05 : p) }, x => g(/x\^n/.test(f) ? 600 : 1e6, x), 2e-3); });
  chaque(id, "La limite en un point", (t, a) => { const [f, x] = m(t, /f_n\(x\)=(.*?)\$\. Quelle est la limite de \$f_n\\left\((.*)\\right\)\$/); return eg(a, f2(f)(400, num(x)), 1e-9); });
  const SG = ["La limite vaut $-1$ si $|x|<1$, $0$ si $|x|=1$, et $1$ si $|x|>1$", "La limite vaut $-1$ si $x<0$, $0$ si $x=0$, et $1$ si $x>0$", "La limite est la fonction nulle", "La limite est la fonction constante $1$"], ref = [x => Math.sign(Math.abs(x) - 1), Math.sign, () => 0, () => 1];
  chaque(id, "Reconnaître la limite", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$ sur/)[0]), i = ref.findIndex(h => [-2, -1, -.5, 0, .5, 1, 2].every(x => Math.abs(g(400, x) - h(x)) < 1e-2)); return veut(a, i, SG); });
  /* Domaine : on essaie des points des deux côtés des bornes, et les bornes. */
  chaque(id, "Où y a-t-il convergence ?", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$ converge/)[0]), cv = x => { const v = [2000, 2001, 9000].map(n => g(n, x)); return v.every(Number.isFinite) && Math.max(...v) - Math.min(...v) < 1e-6 && Math.abs(v[0]) < 1e6; }, X = S(-1200, 1200).map(k => k / 120), ok = X.filter(cv), lo = ok[0], hi = ok[ok.length - 1], w = a.valeur, q = z => typeof z === "number" ? z : z === null ? -Infinity : z.n / z.d, A = w.a && w.a.d ? q(w.a) : -Infinity, B = q(w.b); if (A === -Infinity ? lo !== -10 : Math.abs(lo - A) > .09) return "borne gauche : " + lo; if (Math.abs(hi - B) > .09) return "borne droite : " + hi; if (A !== -Infinity && cv(A) !== !w.ao) return "borne gauche incluse ? " + cv(A); return cv(B) !== !w.bo ? "borne droite incluse ? " + cv(B) : A === -Infinity && !w.ao ? "infini exclu" : ""; });
  const LC = ["La limite simple existe, et elle est continue", "La limite simple existe, mais elle n'est pas continue", "La suite ne converge pas simplement sur cet intervalle"];
  chaque(id, "Une limite continue ?", (t, a) => { const [f, d] = m(t, /^\$f_n\(x\)=(.*?)\$ sur \$(.*?)\$\. Que/), D = diagnostic(f, d); return veut(a, !D.simple ? 2 : D.continue_ ? 0 : 1, LC); });
  chaque(id, "Une suite récurrente de fonctions", (t, a) => { const [r] = m(t, /f_\{n\+1\}\(x\)=(.*?)\$\. Quelle/); const F = C(r.replace(/f_n\(x\)/g, "y")); return egF(a, x => { let y = 1; for (let k = 0; k < 120; k++) y = F({ x, y }); return y; }, 1e-9); });
}
/* ---------- 26.2 ---------- */
{ const id = "convergence-uniforme";
  const sup = (g, I, n) => { let X = grille(I); for (let k = 1; k <= 400; k++) X.push(k / 100 / n, k / 100 * n, k / 100 / Math.sqrt(n), k / 100 / n / n); let M = 0; for (const x of X) if (dansI(I, x)) M = Math.max(M, Math.abs(g(n, x))); return M; };
  chaque(id, "Calculer une norme infinie", (t, a) => { const [f, d] = m(t, /f_n\(x\)=(.*?)\$\. Que vaut .*? sur \$(.*?)\$ \?/); return garde(f + d + a.valeur, () => egF(a, n => sup(f2(f), intervalle(d), n), 1e-4)); });
  chaque(id, "L'écart avec la limite", (t, a) => { const [d, f, l, n] = m(t, /^Sur \$(.*?)\$, \$f_n\(x\)=(.*?)\$ converge vers \$f\(x\)=(.*?)\$\. Que vaut \$\\\|f_\{(\d+)\}/), I = intervalle(d), g = f2(f), h = f2(l); return eg(a, Math.max(...S(0, 1000).map(k => { const x = I.a + (I.b - I.a) * k / 1000; return Math.abs(g(+n, x) - h(1, x)); })), 1e-9); });
  chaque(id, "Suivre la bosse", (t, a) => { const [f, x] = m(t, /f_n\(x\)=(.*?)\$ converge.*?x_n=(.*?)\$\. Que/), X = C(x); return eg(a, f2(f)(1e4, X({ n: 1e4 })), 1e-9); });
  const LU = ["Elle converge uniformément sur cet intervalle", "Elle converge simplement, mais pas uniformément", "Elle ne converge pas simplement sur tout l'intervalle"];
  chaque(id, "Uniforme ou non ?", (t, a) => { const [f, d] = m(t, /^\$f_n\(x\)=(.*?)\$ sur \$(.*?)\$\. Que/), D = diagnostic(f, d); return veut(a, !D.simple ? 2 : D.unif ? 0 : 1, LU); });
  chaque(id, "Sur quel intervalle ?", (t, a) => { const [f] = m(t, /f_n\(x\)=(.*?)\$, qui/), g = f2(f); return cases(a, c => garde("I" + f + c, () => { const I = intervalle(c), X = n => [...grille(I), 1 / n, -1 / n, 1 - 1 / n / 50, -1 + 1 / n / 50].filter(x => dansI(I, x)); const M = n => Math.max(...X(n).map(x => Math.abs(g(n, x)))); return M(1e5) < .02; })); });
  chaque(id, "Pour quels exposants ?", (t, a) => { const [f] = m(t, /f_n\(x\)=(.*?)\$ sur/), h = C(f.replace(/^n\^\\alpha/, "")), M = n => { let v = 0; for (let k = -900; k <= 300; k++) v = Math.max(v, h({ n, x: 10 ** (k / 60) })); return v; }; return garde(f, () => eg(a, -Math.log(M(1e4) / M(10)) / Math.log(1e3), 1e-3)); });
  chaque(id, "À partir de quel rang ?", (t, a) => { const [d, f, e] = m(t, /^Sur \$(.*?)\$, on pose \$f_n\(x\)=(.*?)\$\. À.*?\\frac\{1\}\{(\d+)\}\$ \?/), I = intervalle(d), g = f2(f), n = num(a.valeur); const dedans = k => sup(g, I, k) <= 1 / e + 1e-9; return Number.isInteger(n) && dedans(n) && (n === 1 || !dedans(n - 1)) ? "" : `sup(${n})=${sup(g, I, Math.round(n))}`; });
}
/* ---------- 26.3 ---------- */
{ const id = "limite-continue";
  chaque(id, "La hauteur du saut", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$, et/)[0]); return eg(a, g(1e12, 1e-3) - g(1e12, 0), 1e-5); });
  chaque(id, "Suivre un point mobile", (t, a) => { const [f, x] = m(t, /f_n\(x\)=(.*?)\$ et \$x_n=(.*?)\$\. Quelle/), n = 1e8; return eg(a, f2(f)(n, num(x, { n })), 1e-6); });
  chaque(id, "Deux limites dans les deux ordres", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$\. Donne/)[0]); return couple(a, g(1e14, 1e4), g(1e4, 1e14), 1e-8); });
  chaque(id, "Les points de rupture", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$\. La/)[0]), n = 5e4, r = []; let u = g(n, -12.013); for (let k = 1; k <= 2600; k++) { const x = -12.013 + k / 100, w = g(n, x); if (Math.abs(w - u) > .5) r.push(x - .005); u = w; } return r.length !== 2 ? "sauts : " + r : couple(a, Math.round(r[0]), Math.round(r[1])); });
  const LQ = ["La convergence est uniforme sur cet intervalle", "La limite n'est pas continue, donc la convergence n'est pas uniforme", "La limite est continue, et pourtant la convergence n'est pas uniforme"];
  chaque(id, "Quelle conclusion ?", (t, a) => { const [f, d] = m(t, /^\$f_n\(x\)=(.*?)\$ sur \$(.*?)\$\. Quelle/), D = diagnostic(f, d); return !D.simple ? "pas de limite simple" : veut(a, D.unif ? 0 : D.continue_ ? 2 : 1, LQ); });
  chaque(id, "Uniforme sur tout segment ?", (t, a) => cases(a, c => { const [f, d] = m(c, EXPR), I = intervalle(d), D = diagnostic(f, d), seg = `[${Number.isFinite(I.a) ? (I.ao ? I.a + .3 : I.a) : -3};${Number.isFinite(I.b) ? (I.bo ? I.b - .3 : I.b) : 3}]`; return !D.unif && diagnostic(f, seg).unif === true; }));
  chaque(id, "Un écart garanti sur un segment", (t, a) => { const [v, e, A] = m(t, /est au plus \$(.*?)\$\. Quel.*?\\frac\{1\}\{(.*?)\}\$ sur tout le segment \$\[0\\,;\\,(\d+)\]/), V1 = C(v), E1 = +e.replace(/\\,/g, ""), n = num(a.valeur), ok = k => V1({ n: k, x: +A }) <= 1 / E1 + 1e-12; const [f] = m(t, /f_n\(x\)=(.*?)\$ et/); const vrai = S(0, 50).every(k => { const x = A * k / 50; return Math.abs(x - f2(f)(n, x)) <= V1({ n, x }) + 1e-9; }); return Number.isInteger(n) && ok(n) && !ok(n - 1) && vrai ? "" : "n trouvé autre que " + n; });
}
/* ---------- 26.4 ---------- */
{ const id = "limite-integrale", IN = /\\int_0\^\{?(\d+)\}?(.*?)\\,\\mathrm\{d\}x/;
  chaque(id, "Passer à la limite", (t, a) => { const [b, f] = m(t, IN), g = f2(f); return eg(a, integ(x => g(1e7, x), 0, +b), 2e-3); });
  chaque(id, "L'intégrale exacte", (t, a) => { const [f] = m(t, /\\int_0\^1(.*?)\\,\\mathrm\{d\}x/), g = f2(f); return egF({ ...a, points: [1, 2, 3, 5, 8] }, n => simpson(x => g(n, x), 0, 1), 1e-8); });
  chaque(id, "Majorer l'erreur", (t, a) => { const [A, B, e] = m(t, /^Sur \$\[(-?\d+)\\,;\\,(-?\d+)\]\$.*?leqslant(\\frac.*?)\$ pour/), h = C(e); return egF(a, n => simpson(() => h({ n }), +A, +B, 10)); });
  chaque(id, "Une bosse qui garde son aire", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$ converge/)[0]); return Math.abs(g(1e6, .37)) > 1e-6 ? "ne tend pas vers 0" : eg(a, integ(x => g(2e4, x), 0, 1), 2e-3); });
  chaque(id, "Une limite en escalier", (t, a) => { const [b, f] = m(t, IN), g = f2(f); return eg(a, integ(x => { const v = g(1e5, x); return Number.isFinite(v) ? v : g(400, x); }, 0, +b), 2e-3); });
  chaque(id, "La limite des primitives", (t, a) => { const [f] = m(t, /\\int_0\^x(.*?)\\,\\mathrm\{d\}t/), g = f2(f); return egF(a, x => integ(u => g(1e7, u), 0, x), 1e-3); });
  const LE = ["La convergence est uniforme sur le segment : l'échange est justifié", "La convergence n'est pas uniforme, mais l'intégrale tend quand même vers celle de la limite", "L'intégrale ne tend pas vers celle de la limite"];
  chaque(id, "A-t-on le droit d'échanger ?", (t, a) => garde("E" + t + a.valeur, () => { const [B, f] = m(t, /\\int_0\^(\d|\{.*?\}\}|\{\\frac\\pi2\})(.*?)\\,\\mathrm/), b = num(B), g = f2(f), D = diagnostic(f, `[0;${B === "1" || B === "5" ? B : T_(B)}]`), l = integ(x => limiteProche(g, x) ?? 0, 1e-9, b - 1e-9), v = integ(x => g(1e5, x), 0, b); return veut(a, D.unif ? 0 : Math.abs(v - l) < 2e-2 ? 1 : 2, LE); }));
  function T_(s) { return s.replace(/^\{|\}$/g, ""); }
}
/* ---------- 26.5 ---------- */
{ const id = "limite-derivee", der = (g, x, h) => (g(x + h) - g(x - h)) / (2 * h);
  chaque(id, "La taille des dérivées", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$\. Que/)[0]); return egF({ ...a, points: [2, 3, 5] }, n => { let M = 0; const h = 1e-5 / n ** 3; for (let k = 0; k < 4000; k++) M = Math.max(M, Math.abs(der(x => g(n, x), k / 4000 * 2 * Math.PI, h))); return M; }, 2e-3); });
  chaque(id, "Dériver la limite", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$\. Quelle/)[0]); return egF({ ...a, points: [.3, .7, 1.4] }, x => der(u => g(1e7, u), x, 1e-3), 2e-3); });
  chaque(id, "Deux limites différentes", (t, a) => { const g = f2(m(t, /f_n\(x\)=(.*?)\$, et/)[0]); return couple(a, der(x => g(1e4, x), 0, 1e-7), der(x => g(1e14, x), 0, 1e-2), 1e-4); });
  chaque(id, "Retrouver la limite", (t, a) => { const [z, g] = m(t, /f_n\(0\)=(.*?)\$, et.*?x\\mapsto (.*?)\$\. Quelle/), h = f2(g); return egF(a, x => num(z, { n: 1e9 }) + simpson(u => h(1, u), 0, x), 1e-7); });
  chaque(id, "Jusqu'à quel ordre ?", (t, a) => { const [w, p] = m(t, /\((n(?:\^\{?\d\}?)?)x\)\}\{n\^(\d+)\}/), h = k => num(w, { n: 1e4 }) ** k / 1e4 ** p, k = num(a.valeur); return h(k) < 1e-3 && h(k + 1) >= 1 - 1e-9 ? "" : "ordre " + k; });
  const OUI = [["\\frac{\\sin(nx)}{n^2}", "R"], ["\\frac{x}{n}", "R"], ["1+\\frac xn", "R_+"], ["$x^n$", "[0"], ["\\sqrt{x^2+\\frac1n}", "]0"], ["\\frac{x^{n+1}}{n+1}", "[0\\,;\\,1["]];
  chaque(id, "Le théorème s'applique-t-il ?", (t, a) => cases(a, c => { const [f, d] = m(c, EXPR), I = intervalle(d), g = f2(f), lo = Number.isFinite(I.a) ? (I.ao ? I.a + .2 : I.a) : -2, hi = Number.isFinite(I.b) ? (I.bo ? I.b - .2 : I.b) : 2; return garde("T" + c, () => { /* pentes maximales entre f_n' et la pente de la limite, sur un segment */ const e = n => { let M = 0; const X = S(0, 400).map(k => lo + (hi - lo) * k / 400); for (const s of [.3, 1, 2]) X.push(s / n, -s / n, s / Math.sqrt(n), -s / Math.sqrt(n), s / n / n, 1 - s / n); for (const x of X) { if (x < lo + 1e-9 || x > hi - 1e-9) continue; const h = Math.min(1e-7 / Math.sqrt(n), hi - x, x - lo) / 2, L = limiteProche((_, u) => der(v => g(n * 1e5, v), u, 1e-9 * Math.max(1, Math.abs(u))), x); M = Math.max(M, Math.abs(der(u => g(n, u), x, h) - (x === 0 || L === null ? pente(g, x) : pente(g, x)))); } return M; }; return e(3000) < .1; }); }));
  /* Pente de la limite, avec la limite prise à un rang énorme. */
  function pente(g, x) { const h = Math.max(1e-3, 1e-4 * Math.abs(x)), L = u => Math.abs(u) > 5e-4 && Math.abs(Math.abs(u) - 1) > 5e-4 ? g(1e9, u) : limiteProche(g, u) ?? 0; return (L(x + h) - L(x - h)) / (2 * h); }
}
/* ---------- 26.6 ---------- */
{ const id = "convergence-normale";
  const sup = (g, I, n) => { let M = 0; for (const x of grille(I, 1e12)) M = Math.max(M, Math.abs(g(n, x))); for (let k = 1; k <= 300; k++) for (const p of [k / 100 / n, k / 100 * n, k / 100 / Math.sqrt(n), k / 100 / n / n]) if (dansI(I, p)) M = Math.max(M, Math.abs(g(n, p))); return M; };
  chaque(id, "La norme du terme général", (t, a) => { const [f, d] = m(t, /u_n\(x\)=(.*?)\$ sur \$(.*?)\$\. Que/); return garde("N" + f + d + a.valeur, () => egF(a, n => sup(f2(f), intervalle(d), n), 1e-4)); });
  const cvS = (g, x) => { const p = n => Math.log(Math.abs(g(n, x))) , v = [150, 300].map(n => g(n, x)); if (v.some(z => !Number.isFinite(z))) return false; if (Math.abs(v[0]) < 1e-12) return true; const s = (p(150) - p(300)) / Math.log(2); return s > 1.004; };
  chaque(id, "Où la série converge-t-elle ?", (t, a) => { const g = f2(m(t, /\\geqslant1\}(.*?)\$ converge/)[0]), X = S(-1200, 1200).map(k => k / 120), ok = X.filter(x => cvS(g, x)), q = z => z && z.d ? z.n / z.d : Infinity, A = q(a.valeur.a), B = q(a.valeur.b); if (Math.abs(ok[0] - A) > .15) return "borne gauche " + ok[0]; if (B === Infinity ? ok[ok.length - 1] !== 10 : Math.abs(ok[ok.length - 1] - B) > .15) return "borne droite " + ok[ok.length - 1]; return cvS(g, A) !== !a.valeur.ao ? "borne gauche incluse ?" : B !== Infinity && cvS(g, B) !== !a.valeur.bo ? "borne droite incluse ?" : ""; });
  const SM = /S\(x\)=\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$\./;
  chaque(id, "Une somme géométrique", (t, a) => { const [k, f] = m(t, SM), g = f2(f); return egF(a, x => serie(n => g(n, x), +k), 1e-8); });
  /* Normale : la série des normes converge (exposant relevé). Uniforme : le reste, majoré sur la grille, tend vers 0. */
  const LN = ["Elle converge normalement", "Elle converge uniformément, mais pas normalement", "Elle converge simplement, mais pas uniformément"];
  chaque(id, "Normale ou non ?", (t, a) => garde("M" + t + a.valeur, () => { const [f, d] = m(t, /\\sum(.*?)\$ sur \$(.*?)\$, avec/), g = f2(f.replace(/\(-1\)\^n/, "1")), alt = /\(-1\)\^n/.test(f), I = intervalle(d), M = [500, 4000].map(n => sup(g, I, n)), s = M[1] < 1e-12 ? 99 : Math.log(M[0] / M[1]) / Math.log(8); if (M[0] > 1e3) return veut(a, 2, LN); if (s > 1.02) return veut(a, 0, LN);
    if (alt) { for (const x of grille(I, 1e3)) if (Math.abs(g(4001, x)) > Math.abs(g(4000, x)) + 1e-15) return "pas alternée décroissante"; return veut(a, sup(g, I, 1e6) < .01 ? 1 : 2, LN); }
    /* Séries positives : reste entre n et l'infini, aux points où il est le plus grand. */
    const R = n => { let v = 0; for (const x of [...grille(I, 1e3).filter(x => Math.abs(x) < 1e3), .5 / n, 1 / n, 1 - .5 / n, 1 / Math.sqrt(n), n, n / 2].filter(x => dansI(I, x))) { let r = 0; for (let k = n; k < 60 * n; k++) r += g(k, x); v = Math.max(v, Math.abs(r)); } return v; }; const r1 = R(20), r2 = R(300); return veut(a, r2 < .3 * r1 && r2 < .1 ? 1 : 2, LN); }));
  chaque(id, "Pour quels exposants ?", (t, a) => { const [f, d] = m(t, /u_n\(x\)=(.*?)\$ sur \$(.*?)\$\. La/), h = C(f), M = (n, al) => { let v = 0; if (/cos/.test(f)) return h({ n, x: 0, "\\alpha": al }); for (let k = -600; k <= 240; k++) v = Math.max(v, h({ n, x: 10 ** (k / 100), "\\alpha": al })); return v; }, ex = al => Math.log(M(1e3, al) / M(1e4, al)) / Math.log(10); return garde("X" + f + a.valeur, () => { const e0 = ex(0), e1 = ex(1); return eg(a, (1 - e0) / (e1 - e0), 2e-3); }); });
  chaque(id, "Majorer le reste", (t, a) => { const [f, k] = m(t, /leqslant(\\frac.*?)\$\. On.*?par \$S_\{(\d+)\}/), h = C(f); return eg(a, serie(n => h({ n }), +k + 1), 1e-10); });
  chaque(id, "Quelles séries convergent normalement ?", (t, a) => cases(a, c => garde("Q" + c, () => { const g = f2(m(c, /\\sum(.*?)\$$/)[0].replace(/\(-1\)\^n/, "1")), I = intervalle("\\mathbb{R}"), q = n => sup(g, I, n), M = [1e3, 8e3].map(q); return M[1] < 1e-12 || M[0] < 1e3 && Math.log(M[0] / M[1]) / Math.log(8) > 1.02; })));
}
/* ---------- 26.7 ---------- */
{ const id = "somme-continue", SM = /\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$/;
  chaque(id, "Une valeur de la somme", (t, a) => { const [f] = m(t, /\\infty\}(.*?)\$\. Que/), [x] = m(t, /S\\left\((.*?)\\right\)\$ \?/), g = f2(f), X = num(x); let s = 0; for (let n = 0; n < 80; n++) s += g(n, X); return eg(a, s, 1e-9); });
  chaque(id, "Limite à l'infini", (t, a) => { const [k, f] = m(t, SM), g = f2(f); return eg(a, serie(n => g(n, 1e9), +k), 1e-6); });
  chaque(id, "Une somme explicite", (t, a) => { const [k, f] = m(t, SM), g = f2(f); return egF(a, x => serie(n => g(n, x), +k), 1e-7); });
  const cv = (g, x) => { const v = [150, 300].map(n => Math.max(...S(0, 30).map(j => Math.abs(g(n + j, x))))); if (v.some(z => !Number.isFinite(z) || z > 1e10)) return false; if (v[0] < 1e-12) return true; return Math.log(v[0] / v[1]) / Math.log(2) > (g.log ? .9 : 1.004); };
  chaque(id, "Où la somme est-elle continue ?", (t, a) => { const [f] = m(t, /\\sum_\{n=1\}\^\{\+\\infty\}(.*?)\$ est/), g = f2(f.replace(/\\ln n/, "1")), X = S(-1200, 1200).map(k => k / 120), ok = X.filter(x => cv(g, x)), q = z => z && z.d ? z.n / z.d : Infinity, A = q(a.valeur.a), B = q(a.valeur.b); if (Math.abs(ok[0] - A) > .15) return "borne gauche " + ok[0]; if (B === Infinity ? ok[ok.length - 1] !== 10 : Math.abs(ok[ok.length - 1] - B) > .15) return "borne droite " + ok[ok.length - 1]; return cv(g, A) !== !a.valeur.ao ? "borne gauche incluse ?" : B !== Infinity && cv(g, B) !== !a.valeur.bo ? "borne droite incluse ?" : ""; });
  chaque(id, "Échanger deux limites ?", (t, a) => { const [f] = m(t, /\\infty\}(.*?)\$\. Donne/), g = f2(f); const x = 1e-3; let s = 0; for (let n = 0; n < 60000; n++) s += g(n, x); return couple(a, s, S(0, 20).reduce((u, n) => u + g(n, 1e-13), 0), 1e-2); });
  const LS = ["Sa somme est définie et continue sur l'intervalle", "Sa somme est définie sur l'intervalle, mais elle n'y est pas continue", "La série ne converge pas en tout point de l'intervalle"];
  chaque(id, "Continue ou non ?", (t, a) => garde("K" + t + a.valeur, () => { const [k, f, d] = m(t, /\\sum_\{n\\geqslant(\d)\}(.*?)\$ sur \$(.*?)\$\. Que/), I = intervalle(d), g = f2(f), B = [I.a, I.b, 0].filter(x => Number.isFinite(x) && dansI(I, x)), somme = x => { const u = n => g(n, x); if (u(+k) !== 0 || u(+k + 1) !== 0) { if (!(Math.abs(u(5000)) < 1e-12 || u(5000) * u(5001) < 0 || cv(g, x))) return null; } return serieL(u, +k); }; for (const x of [...B, ...(I.b > 1 ? [1.5, 2] : [.5])]) if (dansI(I, x) && somme(x) === null) return veut(a, 2, LS); for (const p of B) for (const s of [1, -1]) if (dansI(I, p + s * .12) && Math.abs(somme(p) - somme(p + s * .12)) > .6) return veut(a, 1, LS); return veut(a, 0, LS); }));
  function serieL(u, a) { if (u(a + 50) * u(a + 51) < 0) return serie(u, a); let s = 0; for (let n = a; n < a + 40000; n++) s += u(n); return s; }
  chaque(id, "Lesquelles tendent vers 0 ?", (t, a) => cases(a, c => garde("Z" + c, () => { const [k, f] = m(c, SM), g = f2(f), som = x => { if (/\(-1\)/.test(f)) return serie(n => g(n, x), +k); let s = 0; const M = Math.max(2000, 200 * x); for (let n = +k; n < M; n++) s += g(n, x); return s; }; return Math.abs(som(300)) < .5 * Math.abs(som(5) || 1e-9) || Math.abs(som(300)) < 1e-3; })));
}
/* ---------- 26.8 ---------- */
{ const id = "somme-derivee", IS = /\\int_0\^\{(.*?)\}\\left\(\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*)\\right\)\\,\\mathrm/;
  const inte = (t, a) => garde("J" + t + a.valeur, () => { const [b, k, f] = m(t, IS), g = f2(f); return eg(a, simpson(x => { let s = 0; for (let n = +k; n < 70; n++) s += g(n, x); return s; }, 0, num(b), 3000), 1e-7); });
  chaque(id, "Intégrer terme à terme", inte); chaque(id, "Intégrer une série géométrique", inte);
  chaque(id, "La dérivée en 0", (t, a) => { const g = f2(m(t, /S\(x\)=\\sum_\{n=1\}\^\{\+\\infty\}(.*?)\$ pour/)[0]), s = x => { let r = 0; for (let n = 1; n < 80; n++) r += g(n, x); return r; }; return eg(a, (s(1e-5) - s(-1e-5)) / 2e-5, 1e-5); });
  chaque(id, "Dériver une somme géométrique", (t, a) => { const g = f2(m(t, /\\infty\}(.*?)\$\. Que/)[0]), [x] = m(t, /S\((\\ln \d)\)/); let s = 0; for (let n = 0; n < 150; n++) s += g(n, num(x)); return eg(a, s, 1e-9); });
  chaque(id, "Combien de fois peut-on dériver ?", (t, a) => { const [w, p] = m(t, /\((n(?:\^\{?\d\}?)?)x\)\}\{n\^\{(\d+)\}\}/), e = k => Math.log(num(w, { n: 10 }) ** k / 10 ** p) / Math.LN10, k = num(a.valeur); return e(k) < -1 - 1e-9 && e(k + 1) >= -1 - 1e-9 ? "" : "ordre " + k; });
  chaque(id, "Retrouver une somme connue", (t, a) => { const [k, f] = m(t, /S\(x\)=\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$\./), g = f2(f); return egF(a, x => { let s = 0; for (let n = +k; n < 400; n++) { const v = g(n, x); if (Number.isFinite(v)) s += v; } return s; }, 1e-6); });
  /* Dériver terme à terme : la série converge-t-elle, puis celle des dérivées, sur des points et près des bornes incluses ? */
  const LD = ["Le théorème s'applique sur cet intervalle", "La série des dérivées diverge en au moins un point : le théorème ne s'applique pas", "La série de départ ne converge pas : le théorème ne s'applique pas"];
  chaque(id, "Dériver terme à terme ?", (t, a) => garde("O" + t + a.valeur, () => { const [f, d] = m(t, /série \$\\sum(.*?)\$ sur \$(.*?)\$, avec/), I = intervalle(d), g = f2(f), X = [0, .5, 1.5, 2.5].filter(x => dansI(I, x)), exp_ = h => { const v = n => Math.max(...S(0, 40).map(j => Math.abs(h(n + j)))), a1 = v(1000), a2 = v(8000); return a2 < 1e-13 ? 99 : Math.log(a1 / a2) / Math.log(8); }, d1 = (n, x) => { const h = 1e-3 / n; return dansI(I, x - h) ? (g(n, x + h) - g(n, x - h)) / (2 * h) : (g(n, x + h) - g(n, x)) / h; }; if (X.some(x => exp_(n => g(n, x)) < 1.02 && exp_(n => g(n, x)) !== 99)) return veut(a, 2, LD); return veut(a, X.some(x => exp_(n => d1(n, x)) < 1.02) ? 1 : 0, LD); }));
}
/* ---------- 26.9 ---------- */
{ const id = "etude-somme", alt = x => serie(n => (-1) ** n / (n + x), 0);
  chaque(id, "Avec la relation fonctionnelle", (t, a) => { const [x] = m(t, /Que vaut \$S\\left\((.*?)\\right\)\$/); return eg(a, alt(num(x)), 1e-9); });
  chaque(id, "Encadrer une somme alternée", (t, a) => { const [f, x, p] = m(t, /\\infty\}(.*?)\$ pour.*?leqslant S\((\d+)\).*?partielles à \$(\d)\$/), g = f2(f), s = k => S(0, k - 1).reduce((r, n) => r + g(n, +x), 0), v = [s(+p), s(+p + 1)].sort((x, y) => x - y), w = serie(n => g(n, +x), 0); return w < v[0] || w > v[1] ? "somme hors de l'encadrement" : couple(a, ...v); });
  chaque(id, "Encadrer par une intégrale", (t, a) => { const [f] = m(t, /pour \$\\sum_\{n=1\}\^\{\+\\infty\}(.*?)\$ \?/), h = C(f), p = n => h({ n }); let I = 0; /* t = e^u */ I = simpson(u => p(Math.exp(u)) * Math.exp(u), 0, 400, 200000); return couple(a, I, I + p(1), 1e-5); });
  chaque(id, "Trouver un équivalent", (t, a) => garde("V" + t + a.valeur, () => { const [k, f, l] = m(t, /S\(x\)=\\sum_\{n=(\d)\}\^\{\+\\infty\}(.*?)\$ quand \$x\\to(.*?)\$/), g = f2(f), x = /0/.test(l) ? 1e-6 : 2e3; let s = 0; if (/0/.test(l)) { for (let n = +k; n < 2e7; n++) { const v = g(n, x); s += v; if (v < 1e-14) break; } } else { const M = 4e5; for (let n = +k; n < M; n++) s += g(n, x); s += simpson(u => g(Math.exp(u), x) * Math.exp(u), Math.log(M - .5), 40, 20000); } const F = C(a.valeur)({ x }); return Math.abs(s / F - 1) < .01 ? "" : "rapport " + s / F; }));
  chaque(id, "Une somme de différences", (t, a) => { const [f, x] = m(t, /\\infty\}(.*?)\$\. Que vaut \$S\((\d+)\)/), g = f2(f); return eg(a, serie(n => g(n, +x), 1), 1e-8); });
  chaque(id, "Combien de termes ?", (t, a) => { const n = num(a.valeur); if (/zeta/.test(t)) { const [s, e] = m(t, /zeta\((\d)\).*?\\frac\{1\}\{([\d\\,]+)\}\$ \?/), E1 = +e.replace(/\\,/g, ""), I = k => simpson(u => Math.exp(u * (1 - s)), Math.log(k), Math.log(k) + 60, 4000); return I(n) <= 1 / E1 * (1 + 1e-7) && I(n - 1) > 1 / E1 * (1 + 1e-7) ? "" : "majoration " + I(n); } const [f, e] = m(t, /\\infty\}(.*?)\$ par.*?\\frac\{1\}\{([\d\\,]+)\}\$ \?/), E1 = +e.replace(/\\,/g, ""), g = C(f), u = k => Math.abs(g({ n: k })); return u(n) <= 1 / E1 + 1e-15 && (n === 0 || u(n - 1) > 1 / E1 + 1e-15) || n === 1 && u(1) <= 1 / E1 ? "" : "premier terme négligé " + u(n); });
  const Z = x => { let s = 0; for (let n = 1; n < 60; n++) s += n ** -x; return s + 60 ** (1 - x) / (x - 1) + .5 * 60 ** -x + x / 12 * 60 ** (-x - 1) - x * (x + 1) * (x + 2) / 720 * 60 ** (-x - 3); }, XS = [1.001, 1.01, 1.1, 1.5, 2, 3, 5, 8, 12, 20];
  const JZ = [["strictement décroissante", () => XS.every((x, i) => !i || Z(x) < Z(XS[i - 1]))], ["\\to+\\infty$ quand $x\\to1", () => Z(1.001) > 900], ["(x-1)\\,\\zeta(x)\\to1", () => Math.abs(.0001 * Z(1.0001) - 1) < 1e-3], ["convexe", () => S(12, 60).every(k => Z(k / 10 - .1) + Z(k / 10 + .1) > 2 * Z(k / 10))], ["\\zeta(x)-1\\sim", () => Math.abs((Z(30) - 1) * 2 ** 30 - 1) < 1e-4], ["1\\leqslant\\zeta(x)", () => XS.every(x => Z(x) >= 1 && Z(x) <= x / (x - 1))], ["bornée", () => Z(1.0001) < 100], ["\\zeta(x)\\to0", () => Z(40) < .5], ["converge normalement", () => false], ["définie et continue en $1$", () => false], ["\\zeta'(x)", () => (Z(2.001) - Z(1.999)) / .002 > 0], ["\\zeta(3)>\\zeta(2)", () => Z(3) > Z(2)]];
  chaque(id, "La fonction zêta", (t, a) => cases(a, c => { const j = JZ.find(([k]) => c.includes(k)); if (!j) throw Error("phrase inconnue " + c); return j[1](); }));
}
/* ---------- 26.10 ---------- */
{ const id = "approximation-uniforme";
  chaque(id, "L'erreur d'un escalier", (t, a) => { const [A, B, f, n] = m(t, /^Sur \$\[(-?\d+)\\,;\\,(-?\d+)\]\$, on approche \$f\(x\)=(.*?)\$ par.*? à \$(\d+)\$ marches/), g = f2(f), h = (B - A) / n; let M = 0; for (let k = 0; k < n; k++) for (const s of [.25, .5, 1 - 1e-12]) M = Math.max(M, Math.abs(g(1, +A + (k + s) * h) - g(1, +A + k * h))); return eg(a, M, 1e-8); });
  chaque(id, "Un polynôme de Bernstein", (t, a) => { const [n, f] = m(t, /Donne \$B_\{(\d)\}\(x\)\$ pour \$f\(x\)=(.*?)\$\./), g = f2(f), b = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; }; return egF(a, x => S(0, +n).reduce((s, k) => s + b(n, k) * g(1, k / n) * x ** k * (1 - x) ** (n - k), 0), 1e-9); });
  chaque(id, "Approcher un arc par une corde", (t, a) => { const [L, f, p] = m(t, /^Sur \$\[0\\,;\\,(\d)\]\$, on approche \$f\(x\)=(.*?)\$ par.*?aux \$(\d+)\$ points/), g = f2(f), n = p - 1, h = L / n; let M = 0; for (let k = 0; k < n; k++) for (let j = 0; j <= 40; j++) { const x = (k + j / 40) * h; M = Math.max(M, Math.abs(g(1, x) - g(1, k * h) - (g(1, (k + 1) * h) - g(1, k * h)) * j / 40)); } return eg(a, M, 1e-9); });
  chaque(id, "Combien de marches ?", (t, a) => { const [k, L, e] = m(t, /est \$(\d)\$-lip.*?longueur \$(\d)\$.*?\\frac\{1\}\{(\d+)\}/).map(Number), n = num(a.valeur), pire = n => k * (L / n) * (/milieu/.test(t) ? .5 : 1); return Number.isInteger(n) && pire(n) <= 1 / e + 1e-12 && (n === 1 || pire(n - 1) > 1 / e + 1e-12) ? "" : "écart " + pire(n); });
  chaque(id, "Retrouver une fonction par ses moments", (t, a) => { const [M] = m(t, /\\mathrm\{d\}x=(.*?)\$ pour/), h = C(M), g = f2(a.valeur); for (const n of [0, 1, 2, 5, 9]) if (!proche(simpson(x => g(1, x) * x ** n, 0, 1), h({ n }), 1e-8)) return "moment " + n; return ""; });
  chaque(id, "La meilleure constante", (t, a) => { const [L, f] = m(t, /^Sur \$\[0\\,;\\,(\d)\]\$.*?\$f\(x\)=(.*?)\$ par/), g = f2(f), Y = S(0, 1000).map(k => g(1, L * k / 1000)); let best = Infinity; const lo = Math.min(...Y), hi = Math.max(...Y); for (let j = 0; j <= 200; j++) { const c = lo + (hi - lo) * j / 200; best = Math.min(best, Math.max(hi - c, c - lo)); } return eg(a, best, 1e-5); });
}
/* ---------- Fiches, exercices à rédiger, problème ---------- */
if (!FAUX) {
  const st = (x) => Math.abs(x - Math.round(x)), Sw = (w, x, K = 45) => { let r = 0, c = 1, t = x; for (let k = 0; k < K; k++) { r += c * st(t); c *= w; t *= 2; } return r; }, Q0 = PB[0].parties;
  dit("S1/2(1/3)", Sw(.5, 1 / 3, 26), 2 / 3, 1e-6); dit("attendu 1/3", num(Q0[0].questions[2].attendu.valeur), 2 / 3); for (const w of [.1, .25, .5, .8]) { dit("aire", num(Q0[0].questions[3].attendu.valeur, { w }), 1 / (4 * (1 - w))); let s = 0; const n = 1 << 14; for (let k = 0; k < n; k++) s += Sw(w, (k + .3717) / n, 40); dit("aire relevée", s / n, 1 / (4 * (1 - w)), w > .6 ? .02 : 1e-3); }
  for (const x of [.1, .37, .5, .81, .999]) { dit("parabole", Sw(.25, x), 2 * x * (1 - x), 1e-9); for (const w of [.2, .5, .7]) dit("relation", Sw(w, x), st(x) + w * Sw(w, 2 * x), 1e-6); }
  { let p = 0; for (let n = 1; n < 20; n++) { const x = .3141592653, k = Math.floor(x * 2 ** n), d = (Sw(.5, (k + 1) / 2 ** n) - Sw(.5, k / 2 ** n)) * 2 ** n; if (n > 1) dit("pentes ±1", Math.abs(d - p), 1, 1e-6); p = d; } }
  for (const w of [.1, .2, .25, .3, .4]) { const h = 2 ** -26; dit("pente en 1/2", (Sw(w, .5) - Sw(w, .5 - h)) / h, (1 - 4 * w) / (1 - 2 * w), w > .35 ? .02 : 2e-3); }
  const Z = serie(n => 1 / n ** 2, 1); dit("π²/6", Z, Math.PI ** 2 / 6, 1e-9); for (const x of [1e3, 1e4]) { let s = 0; for (let n = 1; n < 1e5; n++) s += x * x / (n * (1 + n * x * x)); dit("xS(x)", s, Math.PI ** 2 / 6, 1e-4); }
  for (const p of [1, 2, 3]) for (const n of [3, 10, 30]) dit("bosse", simpson(x => n ** p * x * (1 - x) ** n, 0, 1), n ** p / (n + 1) / (n + 2), 1e-9);
  for (const n of [1, 3, 8, 20]) { dit("max x e^-nx", Math.max(...S(1, 4000).map(k => k / 1000 * Math.exp(-n * k / 1000))), 1 / n / Math.E, 1e-6); for (const A of [1, 3]) { const e = Math.exp(A) - (1 + A / n) ** n; dit("(1+x/n)^n", +(e >= 0 && e <= A * A * Math.exp(A) / 2 / n), 1); } }
  dit("(ne^x+x)/(n+x)", simpson(x => (1e7 * Math.exp(x) + x) / (1e7 + x), 0, 1), Math.E - 1, 1e-6); for (const n of [50, 200]) dit("1/(1+x^n)", integ(x => 1 / (1 + x ** n), 0, 1), 1 - Math.LN2 / n, 1.1 / n / n); dit("I100", integ(x => 1 / (1 + x ** 100), 0, 1), .99307, 1.2e-4);
  { let f = x => 0; const P = [f]; for (let k = 0; k < 14; k++) { const g = P[k]; P.push(x => { const y = g(x); return y + (x - y * y) / 2; }); } P.forEach((g, n) => dit("racine", +(S(0, 200).every(k => { const x = k / 200, e = Math.sqrt(x) - g(x); return e >= -1e-12 && e <= 2 / (n + 1) + 1e-12; })), 1)); dit("f2", P[2](.7), .7 - .49 / 8); }
  for (const n of [1, 5, 40]) dit("noyau", +(simpson(t => (1 - t * t) ** n, -1, 1) >= 2 / (n + 1)), 1); { const n = 6, c = k => simpson(t => (1 - t * t) ** k, -1, 1); dit("noyau t²", simpson(t => t * t * (1 - t * t) ** n, -1, 1), c(n + 1) / 2 / (n + 1), 1e-9); }
  dit("x^-x", integ(x => x ? x ** -x : 1, 0, 1), serie(n => n ** -n, 1), 1e-7); dit("x^-x valeur", serie(n => n ** -n, 1), 1.29129, 1e-5); dit("ln 2", serie(n => 1 / n / 2 ** n, 1), Math.LN2);
  for (const x of [.6, .9, .99]) { const l = -Math.log(x); let s = 0; for (let n = 0; n < 4e4; n++) s += x ** n / (1 + x ** (2 * n)); dit("somme symétrique", +(s >= Math.PI / 4 / l && s <= .5 + Math.PI / 4 / l), 1); } dit("π/4", simpson(u => 1 / (Math.exp(u) + Math.exp(-u)), 0, 40, 8000), Math.PI / 4, 1e-9);
  { const h = x => serie(n => x / n / (n + x), 1); dit("h(1/2)", h(.5), 2 - 2 * Math.LN2, 1e-8); dit("h(3)", h(3), 11 / 6, 1e-8); } { let s = 0; for (let n = 1; n < 2e6; n++) s += 1 / n; dit("γ", s - Math.log(2e6), .5772157, 1e-5); const x = 1.0005; let z = 0; for (let n = 1; n < 1000; n++) z += n ** -x; z += 1000 ** (1 - x) / (x - 1) + .5 * 1000 ** -x; dit("ζ - 1/(x-1)", z - 1 / (x - 1), .5772157, 1e-3); }
  for (const a of [n => 1, n => 1 / Math.log(n + 1), n => 1 / n]) for (const n of [2, 9]) for (const x of [.3, .9, .99]) { let r = 0; for (let k = n + 1; k < 8000; k++) r += a(k) * x ** k * (1 - x); dit("reste", +(r <= a(n + 1) * x ** (n + 1) + 1e-12), 1); }
  { const n = 4e5, x = 1e-4; let s = 0; for (let k = 0; k < 2000; k++) s += Math.exp(-k * k * x); dit("Gauss", s * 2 * Math.sqrt(x / Math.PI), 1, .02); }
  for (const n of [4, 25]) { const b = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; }; for (const f of [x => Math.abs(x - .5), x => x]) dit("Bernstein lipschitz", +(S(0, 50).every(j => { const x = j / 50; return Math.abs(S(0, n).reduce((s, k) => s + b(n, k) * f(k / n) * x ** k * (1 - x) ** (n - k), 0) - f(x)) <= .5 / Math.sqrt(n) + 1e-12; })), 1); }
  for (const n of [0, 1, 2]) { let s = 0; const g = u => 4 * u ** 3 * u ** (4 * n) * Math.exp(-u) * Math.sin(u); s = simpson(g, 0, 120, 60000); dit("moments nuls", s / simpson(u => Math.abs(g(u)), 0, 120, 60000), 0, 1e-6); }
}
const seul = []; for (const id of Object.keys(E)) for (const e of E[id].exos) if (!faitsNoms.has(id + e.nom)) seul.push(id + " / " + e.nom);
if (FAUX) { const manque = [...faitsNoms].filter(x => !reperes.has(x)); console.log(`Réponses faussées : ${reperes.size} séries repérées sur ${faitsNoms.size}.`); if (manque.length) console.log("Non repérées :\n" + manque.join("\n")); process.exit(manque.length ? 1 : 0); }
console.log(`${faits} calculs, ${ko} écart(s). Relus, pas recalculés : ${seul.length} séries.`); if (ko || process.env.LISTE) console.log(seul.join("\n")); process.exit(ko ? 1 : 0);
