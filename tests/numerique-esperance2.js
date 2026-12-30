/* Contrôle indépendant du chapitre 30 : on relit la loi dans l'énoncé, on la met en tableau, puis on somme, on convole ou on dérive numériquement,
   jamais avec les formules des corrections. Usage : node tests/numerique-esperance2.js 100 ; FAUX=1 pour essayer des réponses faussées. */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, F } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-arithmetique.js", "exos-structures.js", "exos-matrices.js", "exos-polynomes.js", "exos-asymptotique.js", "exos-espaces.js", "exos-determinants.js", "exos-integration.js", "exos-denombrement.js", "exos-probabilites.js", "exos-prehilbertiens.js", "exos-series.js", "exos-series2.js", "exos-discretes.js", "exos-esperance2.js", "cours-esperance2.js"].map(src).join("\n") + ";return{Alea,E:EXOS_ESPERANCE2,F:COURS_ESPERANCE2}")();
const N = +process.argv[2] || 100, FAUX = !!process.env.FAUX; let ko = 0, faits = 0; const faitsNoms = new Set(), reperes = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };

/* ---------- Compilateur LaTeX → fonction de { n, i, j, p, q } ---------- */
const memo = new Map(), C = s => { if (!memo.has(s)) memo.set(s, compile(s)); return memo.get(s); };
const fac = k => { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; };
function compile(s) {
  const L = s.replace(/\$|\\(?:left|right|[bB]igg?)(?![a-z])|\\[,;! ]|\s/g, "").replace(/\{,\}/g, ".").match(/\\(?:frac|times|sqrt|ln|pi)|\\[a-z]+|\d+(?:\.\d+)?|[a-zA-Z]|[-+()[\]{}^!]/g); let i = 0;
  const attend = c => { if (L[i++] !== c) throw Error("lecture de " + s); };
  const arg = () => { if (L[i] === "{") { i++; const f = somme(); attend("}"); return f; } if (/^\d\d/.test(L[i] || "")) { const t = L[i]; L.splice(i, 1, t[0], t.slice(1)); } return base(); };
  const fin = () => i >= L.length || /^[-+)\]}]$/.test(L[i]);
  const base = () => {
    const t = L[i++]; if (t === undefined) throw Error("lecture de " + s);
    if (/^\d/.test(t)) return () => +t; if (t === "e") return () => Math.E; if (t === "\\pi") return () => Math.PI;
    if (/^[a-zA-Z]$/.test(t)) return e => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return e[t]; };
    if (t === "\\frac") { const a = arg(), b = arg(); return e => a(e) / b(e); }
    if (t === "{") { const f = somme(); attend("}"); return f; } if (t === "(") { const f = somme(); attend(")"); return f; }
    if (t === "\\ln") { const a = facteur(); return e => Math.log(a(e)); } if (t === "\\sqrt") { const a = arg(); return e => Math.sqrt(a(e)); }
    throw Error("symbole " + t + " dans " + s);
  };
  const facteur = () => { let b = base(); while (L[i] === "^" || L[i] === "!") { const c = b; if (L[i++] === "!") b = e => fac(c(e)); else { const x = arg(); b = e => c(e) ** x(e); } } return b; };
  const terme = () => { let f = facteur(); while (!fin()) { if (L[i] === "\\times") i++; const a = f, b = facteur(); f = e => a(e) * b(e); } return f; };
  const somme = () => { let g = 1; if (L[i] === "-" || L[i] === "+") g = L[i++] === "-" ? -1 : 1; let f = terme(); if (g < 0) { const a = f; f = e => -a(e); } while (L[i] === "+" || L[i] === "-") { const o = L[i++], a = f, b = terme(); f = o === "+" ? e => a(e) + b(e) : e => a(e) - b(e); } return f; };
  const f = somme(); if (i < L.length) throw Error("reste non lu dans " + s); return f;
}
const num = (s, e = {}) => C(String(s))(e), fn = (s, v = "n") => { const f = C(s); return x => f({ [v]: x }); };

/* ---------- Sommes ---------- */
/* Somme d'une série de terme positif à partir de a : terme à terme, puis accélération de Richardson pour les termes en 1/n², 1/n³… */
function serie(f, a) {
  let s = 0; for (let n = a; n < a + 400; n++) { const t = f(n); s += Number.isFinite(t) ? t : 0; if (n > a + 60 && Math.abs(t) < 1e-18) return s; }
  const S = []; let u = 0, n = a; for (let k = 0; k <= 9; k++) { const M = a + 64 * 2 ** k; for (; n < M; n++) u += f(n); S.push(u); }
  let T = S; for (let r = 1; r < S.length; r++) T = T.slice(1).map((x, k) => (2 ** r * x - T[k]) / (2 ** r - 1)); return T[0];
}
const S = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => a + k), som = (l, f = x => x) => l.reduce((s, x) => s + f(x), 0), double = (f, a = 0, G = 160) => { let s = 0; for (let i = a; i <= G; i++) for (let j = a; j <= G; j++) { const t = f(i, j); if (t) s += t; } return s; };
const bino = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; }, BIN = (n, p, k) => bino(n, k) * p ** k * (1 - p) ** (n - k), POI = (l, k) => { let r = Math.exp(-l); for (let i = 1; i <= k; i++) r *= l / i; return r; };
const proche = (x, y, e = 1e-9) => Math.abs(x - y) <= e * Math.max(1e-3, Math.abs(x), Math.abs(y)), eg = (a, v, e) => proche(num(a.valeur), v, e) ? "" : "trouvé " + v, choisi = a => a.choix[+a.valeur], veut = (a, c) => choisi(a) === c ? "" : "trouvé " + c;
function fausser(a) { const b = JSON.parse(JSON.stringify(a)); if (a.type === "nombre" || a.type === "reel" || a.type === "fonction") b.valeur = "(" + a.valeur + ")+1/97"; else if (a.type === "couple") { const [x, y] = a.valeur.split(";"); b.valeur = `${x};${y}+1`; } else if (a.type === "intervalle") { b.valeur = { ...a.valeur, ao: !a.valeur.ao }; } else if (a.type === "qcm") b.valeur = (+a.valeur + 1) % a.choix.length; else if (a.type === "cases") { const l = String(a.valeur).split(";").filter(x => x !== "").map(Number); b.valeur = (l.includes(0) ? l.filter(x => x) : [0, ...l]).join(";"); } return b; }
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)), a = FAUX ? fausser(q.attendu) : q.attendu; faits++; let r; try { r = f(q.enonce, a, q); } catch (x) { r = "! " + x.message; } if (FAUX) { if (r && r[0] !== "!") reperes.add(id + nom); else if (r) { ko++; console.log("ERREUR", id, nom, r); } } else if (r) { ko++; console.log("ÉCART", id, "|", nom, "|", q.enonce.slice(0, 400), "| attendu", JSON.stringify(q.attendu.valeur), "|", r); } } };
const cases = (id, nom, juge) => chaque(id, nom, (t, a) => { const l = a.choix.map((c, i) => juge(c) ? i : -1).filter(i => i >= 0).join(";"); return l === String(a.valeur) ? "" : "trouvé " + l; });
const cle = (l, t) => { const k = l.filter(([re]) => re.test(t)); if (k.length !== 1) throw Error(k.length + " clés pour " + t.slice(0, 160)); return k[0][1]; };


/* ---------- Lois : tableau des probabilités de 0 à M, lu dans l'énoncé ---------- */
const M = 700, tab = f => Array.from({ length: M + 1 }, (_, k) => f(k));
const GEOt = p => tab(k => k ? p * (1 - p) ** (k - 1) : 0), POIt = l => { let r = Math.exp(-l); return tab(k => { if (k) r *= l / k; return r; }); }, BINt = (n, p) => tab(k => BIN(n, p, k));
const LRE = /\\mathcal\{([GPB])\}(?:\((\d+)\)|\\left\((.*?)\\right\))/g;
const lois = t => [...t.matchAll(LRE)].map(x => { const a = (x[2] || x[3]); if (x[1] === "B") { const [n, p] = a.split(/,(?=\\)/); return p === undefined ? BINt(1, num(n)) : BINt(+n, num(p)); } return x[1] === "G" ? GEOt(num(a)) : POIt(num(a)); });
const E1 = (L, f = x => x) => { let s = 0; for (let k = 0; k <= M; k++) if (L[k]) s += f(k) * L[k]; return s; }, V1 = L => E1(L, x => x * x) - E1(L) ** 2, queue = L => { const q = Array(M + 2).fill(0); for (let k = M; k >= 0; k--) q[k] = q[k + 1] + L[k]; return q; };
const conv = (A, B, K = 60) => Array.from({ length: K + 1 }, (_, k) => { let s = 0; for (let i = 0; i <= k; i++) s += (A[i] || 0) * (B[k - i] || 0); return s; });
const Gt = (L, t) => { let s = 0, u = 1; for (let k = 0; k <= M; k++) { s += L[k] * u; u *= t; } return s; };
/* Premiers coefficients d'une fonction de t : interpolation aux points de Tchebychev de [-1/2, 1/2]. */
const coefs = (g, K = 12) => { const n = 26, x = S(0, n - 1).map(i => .5 * Math.cos((2 * i + 1) * Math.PI / 2 / n)), d = x.map(g); for (let j = 1; j < n; j++) for (let i = n - 1; i >= j; i--) d[i] = (d[i] - d[i - 1]) / (x[i] - x[i - j]); let P = [0]; for (let i = n - 1; i >= 0; i--) { const Z = Array(P.length + 1).fill(0); P.forEach((c, k) => { Z[k + 1] += c; Z[k] -= c * x[i]; }); Z[0] += d[i]; P = Z; } return P.slice(0, K); };
const deriv = (g, x = 1, h = 1e-4) => (g(x - 2 * h) - 8 * g(x - h) + 8 * g(x + h) - g(x + 2 * h)) / 12 / h, deriv2 = (g, x = 1, h = 1e-3) => (-g(x - 2 * h) + 16 * g(x - h) - 30 * g(x) + 16 * g(x + h) - g(x + 2 * h)) / 12 / h / h;
const egF = (a, f) => { const g = fn(a.valeur, "t"); for (const t of [.12, .37, .61, .88, 1]) if (!proche(g(t), f(t), 1e-8)) return `en ${t} : ${g(t)} au lieu de ${f(t)}`; return ""; };
const G0 = t => fn(m(t, /G_X\(t\)=(.*?)\$/)[0], "t"), pr1 = t => num(m(t, /probabilité \$(.*?)\$/)[0]), affine = s => { const f = C(s); return (X, Y) => f({ X, Y }); };
const dit = (nom, x, y, e = 1e-9) => { faits++; if (!(Math.abs(x - y) <= e * Math.max(1, Math.abs(y)))) { ko++; console.log("ÉCART", nom, x, y); } };

/* 30.1 */
const pSucces = t => /pièce/.test(t) ? 1 / 2 : /dix faces/.test(t) ? .2 : /huit faces/.test(t) ? .25 : /au moins \$5/.test(t) ? 1 / 3 : /au plus \$4/.test(t) ? 2 / 3 : 1 / 6;
chaque("esperance-discrete", "Une loi connue, une expérience", (t, a) => { const L = GEOt(pSucces(t)); return eg(a, E1(L, /échecs/.test(t) ? k => k - 1 : k => k)); });
/* Convergence : exposant apparent du terme général entre 2^20 et 2^30. */
const exposant = f => { const x = f(2 ** 20), y = f(2 ** 30); return !y ? 99 : -Math.log2(y / x) / 10; }, pC = c => { const s = m(c, /P\(X=n\)=(.*?)\$/)[0].replace(/c/g, "1"); if (/!|\d\^n/.test(s)) return () => 0; return fn(s.replace(/\\fra1/g, "\\frac").replace(/n\\sqrt n/g, "n\\sqrt{n}")); };
cases("esperance-discrete", "Espérance finie ou non ?", c => exposant(pC(c)) - 1 > 1.001);
chaque("esperance-discrete", "Une série à reconnaître", (t, a) => { const s = m(t, /P\(X=n\)=(.*?)\$/)[0], f = fn(s), d = /N\}\^\*/.test(t) ? 1 : 0, L = S(d, 120); return proche(som(L, f), 1, 1e-9) ? eg(a, som(L, n => n * f(n))) : "somme " + som(L, f); });
chaque("esperance-discrete", "Payer à chaque essai", (t, a) => { const L = GEOt(pr1(t)), c = +m(t, /coûte \$(\d+)\$/)[0], b = +m(t, /rapporte \$(\d+)\$/)[0]; return proche(num(a.valeur) + 100, E1(L, k => b - c * k) + 100, 1e-8) ? "" : "trouvé " + E1(L, k => b - c * k); });
chaque("esperance-discrete", "Pour quels paramètres ?", (t, a) => { const v = a.valeur, dans = x => { const lo = v.a ? v.a.n / v.a.d : -Infinity, hi = v.b && Number.isFinite(v.b.n) ? v.b.n / v.b.d : Infinity; return (v.ao ? x > lo : x >= lo) && (v.bo ? x < hi : x <= hi); }; if (/\\alpha/.test(t)) { const e = /valeur \$n\$/.test(t) ? 1 : +m(t, /valeur \$n\^(\d)\$/)[0]; for (const al of [1.3, 1.9, 2, 2.4, 3, 3.5, 4, 4.7, 6]) if (dans(al) !== (al - e > 1 + 1e-12)) return "en " + al; return ""; } const b = +m(t, /valeur \$(\d)\^n\$/)[0]; for (const q of [.02, .1, 1 / b - .001, 1 / b, 1 / b + .001, .7, .95]) if (dans(q) !== (b * q < 1 - 1e-12)) return "en " + q; return ""; });
chaque("esperance-discrete", "Un télescopage", (t, a) => { const d = +m(t, /entiers \$n\\geqslant(\d)\$/)[0], f = fn(m(t, /est égale à \$(.*?)\$/)[0]); return proche(serie(f, d), 1, 1e-7) ? eg(a, serie(n => n * f(n), d), 1e-6) : "ce n'est pas une loi"; });
chaque("esperance-discrete", "Une banque aux poches limitées", (t, a) => { const [u, N] = m(t, /plus de \$(?:(\d)\\times)?2\^\{(\d+)\}\$/); let s = 0; for (let k = 1; k <= 60; k++) s += (u ? +u : 1) * 2 ** Math.min(k, +N) / 2 ** k; return eg(a, s); });

/* 30.2 */
chaque("esperance-queue", "Additionner les queues", (t, a) => { const [s, f] = m(t, /P\(X(>|\\geqslant) ?n\)=(.*?)\$/), q = fn(f), P = s === ">" ? k => k ? q(k - 1) - q(k) : 1 - q(0) : k => q(k) - q(k + 1); return eg(a, som(S(0, 600), k => k * P(k)), 1e-7); });
{ const essais = [[0, .2, .5, .3], [.3, .1, 0, .6], [0, 1], [.5, 0, .25, .25]]; cases("esperance-queue", "Le bon indice", c => { const x = m(c, /sum_\{n=(\d)\}\^\{\+\\infty\}(.*)\$$/), d = +x[0], b = x[1]; return essais.every(p => { const P = k => p[k] || 0, ge = k => som(S(k, 9), P), T = b === "P(X\\geqslant n)" ? ge : b === "P(X>n)" ? n => ge(n + 1) : b === "n\\,P(X=n)" ? n => n * P(n) : /1-P/.test(b) ? n => 1 - som(S(0, n), P) : /^n\\,P\(n/.test(b) ? n => n * (ge(n) - ge(n + 1)) : b === "P(X\\leqslant n)" ? n => som(S(0, n), P) : b === "P(X=n)" ? P : null; return proche(som(S(d, 40), T), som(S(0, 9), k => k * P(k)), 1e-9); }); }); }
const couple = (A, B, f, K = 150) => { let s = 0; for (let i = 0; i <= K; i++) if (A[i]) for (let j = 0; j <= K; j++) if (B[j]) s += A[i] * B[j] * f(i, j); return s; };
chaque("esperance-queue", "Le premier des deux", (t, a) => { const [A, B] = lois(t); return eg(a, couple(A, B, Math.min), 1e-7); });
chaque("esperance-queue", "Le plus petit ou le plus grand dé", (t, a) => { const f = +m(t, /\$(\d+)\$ faces/)[0], n = /trois/.test(t) ? 3 : 2, g = /petit/.test(t) ? Math.min : Math.max; let s = 0; for (let i = 1; i <= f; i++) for (let j = 1; j <= f; j++) if (n === 2) s += g(i, j); else for (let k = 1; k <= f; k++) s += g(i, j, k); return eg(a, s / f ** n); });
chaque("esperance-queue", "Le dernier des deux", (t, a) => { const [p, q] = [...t.matchAll(/probabilité \$(.*?)\$/g)].map(x => num(x[1])); return eg(a, couple(GEOt(p), GEOt(q), Math.max), 1e-7); });
chaque("esperance-queue", "Des queues qui font une série célèbre", (t, a) => { const q = fn(m(t, /P\(X>n\)=(.*?)\$/)[0].replace(/(\d+)\^n\\,n!/, "$1^n\\times n!")); if (!proche(q(0), 1)) return "P(X>0) différent de 1"; const s = serie(q, 0); return eg(a, s, 1e-7); });
chaque("esperance-queue", "Le carré avec les queues", (t, a) => { const f = fn(m(t, /donne \$P\(X\\geqslant n\)=(.*?)\$/)[0]), fini = /leqslant n\\leqslant(\d)\$, et \$0\$/.exec(t), q = n => fini && n > +fini[1] ? 0 : f(n); return eg(a, som(S(1, 600), n => n * n * (q(n) - q(n + 1))), 1e-7); });

/* 30.3 */
chaque("transfert-discret", "Transfert et loi de Poisson", (t, a) => { const g = fn(m(t, /E\\left\((.*?)\\right\)\$/)[0], "X"); return eg(a, E1(lois(t)[0].map((p, k) => k > 160 ? 0 : p), g)); });
chaque("transfert-discret", "Linéarité", (t, a) => { const [A, B] = lois(t), f = affine(m(t, /Calcule \$E\((.*)\)\$/)[0]); return proche(num(a.valeur) + 500, E1(A, x => f(x, 0)) + E1(B, y => f(0, y)) - f(0, 0) + 500, 1e-9) ? "" : "écart"; });
chaque("transfert-discret", "Produit de variables indépendantes", (t, a) => { const [A, B] = lois(t), f = affine(m(t, /E\\big\((.*)\\big\)\$/)[0]); return proche(num(a.valeur) + 500, couple(A, B, f) + 500, 1e-9) ? "" : "écart"; });
chaque("transfert-discret", "Transfert et loi géométrique", (t, a) => { const c = +m(t, /frac\{1\}\{(\d)\^X/)[0]; return eg(a, E1(lois(t)[0], k => c ** -k)); });
chaque("transfert-discret", "Avec un inverse", (t, a) => { const z = m(t, /E\\left\((.*?)\\right\)\$/)[0], g = /X\+1/.test(z) ? k => 1 / (k + 1) : k => k ? 1 / k : 0; if (/P\(X=k\)/.test(t)) { const P = fn(m(t, /P\(X=k\)=(.*?)\$/)[0], "k"); if (!proche(som(S(0, 300), P), 1)) return "ce n'est pas une loi"; return eg(a, som(S(0, 300), k => g(k) * P(k))); } return eg(a, E1(lois(t)[0], g)); });
chaque("transfert-discret", "Collectionner", (t, a) => { const N = +m(t, /parmi \$(\d)\$/)[0], i = /sans aucune/.test(t) ? 0 : +m(t, /possède déjà \$(\d)\$/)[0], j = +m(t, /pour avoir (?:les )?\$(\d)\$/)[0]; let d = Array(N + 1).fill(0), s = 0; d[i] = 1; for (let k = 0; k < 4000; k++) { let v = 0; for (let x = 0; x < j; x++) v += d[x]; s += v; const e = Array(N + 1).fill(0); for (let x = 0; x < j; x++) { e[x] += d[x] * x / N; e[x + 1] += d[x] * (N - x) / N; } d = e; } return eg(a, s, 1e-8); });
chaque("transfert-discret", "S'arrêter au bout d'un moment", (t, a) => { const p = pr1(t), N = +m(t, /bout de \$(\d)\$ essais/)[0]; return eg(a, E1(GEOt(p), k => Math.min(k, N))); });

/* 30.4 */
chaque("variance-discrete", "Transformer une variable", (t, a) => { const f = fn(m(t, /Calcule \$V\((.*)\)\$/)[0], "X"), L = lois(t)[0], e = E1(L, f); return eg(a, E1(L, x => (f(x) - e) ** 2), 1e-7); });
chaque("variance-discrete", "L'espérance du carré", (t, a) => eg(a, E1(lois(t)[0], x => x * x), 1e-7));
chaque("variance-discrete", "Retrouver le paramètre", (t, a) => { const v = num(a.valeur); return /mathcal\{G\}/.test(t) ? (v > 0 && v < 1 && proche(V1(GEOt(v)), +m(t, /V\(X\)=(\d+)/)[0], 1e-6) ? "" : "écart") : proche(E1(POIt(v), x => x * x), +m(t, /E\(X\^2\)=(\d+)/)[0], 1e-7) ? "" : "écart"; });
chaque("variance-discrete", "Variance d'une somme", (t, a) => { const [A, B] = lois(t), f = affine(m(t, /Calcule \$V\((.*)\)\$/)[0]), e = couple(A, B, f); return eg(a, couple(A, B, (x, y) => (f(x, y) - e) ** 2), 1e-6); });
chaque("variance-discrete", "Des moments factoriels", (t, a) => eg(a, E1(lois(t)[0], /X-2/.test(t) ? x => x * (x - 1) * (x - 2) : x => x * (x - 1)), 1e-7));
chaque("variance-discrete", "Espérance, variance, ou rien ?", (t, a) => { const e = /2\^n|n!/.test(t) ? 99 : exposant(pC(t.replace(/avec /, ""))); return veut(a, e - 1 <= 1.001 ? "Ni espérance finie, ni variance" : e - 2 <= 1.001 ? "Une espérance finie, mais pas de variance" : "Une espérance finie et une variance"); });
const ORD = { premier: 1, "deuxième": 2, "troisième": 3, "quatrième": 4, "cinquième": 5, "sixième": 6 };
/* Rang du k-ième succès : on suit le nombre de succès, essai après essai. */
const rang = (p, k, K = 1500) => { let d = Array(k).fill(0); d[0] = 1; const L = [0]; for (let n = 1; n <= K; n++) { L.push(d[k - 1] * p); d = d.map((x, i) => x * (1 - p) + (i ? d[i - 1] * p : 0)); } return L; };
chaque("variance-discrete", "Le rang du r-ième succès", (t, a) => { const L = rang(pr1(t), ORD[m(t, /jusqu'au (\S+) succès/)[0]]), e = som(L.map((p, k) => p * k)); return eg(a, /V\(S\)/.test(t) ? som(L.map((p, k) => p * k * k)) - e * e : e, 1e-6); });

/* 30.5 */
chaque("cauchy-schwarz-proba", "Calculer une covariance", (t, a) => { const [A, B] = lois(t), [f, g] = m(t, /Cov\}\((.*?),\\ (.*?)\)\$/).map(affine), v = couple(A, B, (x, y) => f(x, y) * g(x, y)) - couple(A, B, f) * couple(A, B, g); return Math.abs(v - num(a.valeur)) < 1e-6 * Math.max(1, Math.abs(v)) ? "" : "trouvé " + v; });
chaque("cauchy-schwarz-proba", "La plus grande covariance possible", (t, a) => { const [x, y] = m(t, /V\(X\)=(\d+)\$ et \$V\(Y\)=(\d+)/).map(Number); let lo = Infinity, hi = -Infinity; for (let k = 0; k <= 200; k++) { const r = -1 + k / 100, c = r * Math.sqrt(x * y), v = /Cov/.test(t) ? c : x + y + 2 * c; lo = Math.min(lo, v); hi = Math.max(hi, v); } const v = /petite/.test(t) ? lo : hi; return Math.abs(v - num(a.valeur)) < 1e-9 ? "" : "trouvé " + v; });
chaque("cauchy-schwarz-proba", "Une variance avec covariance", (t, a) => { const [x, y, c] = m(t, /V\(X\)=(\d+)\$, \$V\(Y\)=(\d+)\$ et \$\\mathrm\{Cov\}\(X,Y\)=(-?\d+)/).map(Number), f = affine(m(t, /Calcule \$V\((.*)\)\$/)[0]), u = f(1, 0), w = f(0, 1); if (c * c > x * y) return "covariance impossible"; /* X et Y combinaisons de deux variables réduites décorrélées */ const s = Math.sqrt(x), b = c / s, d = Math.sqrt(y - b * b); return eg(a, (u * s + w * b) ** 2 + (w * d) ** 2, 1e-8); });
{ const al = Alea(5), couples = Array.from({ length: 300 }, () => { const n = al.ent(1, 3), w = Array.from({ length: n }, () => al.ent(1, 5)), T = som(w); return w.map(p => [p / T, al.ent(-4, 4) / 2, al.ent(-4, 4) / 2]); }); cases("cauchy-schwarz-proba", "Des inégalités justes", c => couples.every(L => { const Es = f => som(L, ([p, x, y]) => p * f(x, y)), X = Es(x => x), Y = Es((x, y) => y), X2 = Es(x => x * x), Y2 = Es((x, y) => y * y), XY = Es((x, y) => x * y), VX = Math.max(0, X2 - X * X), VY = Math.max(0, Y2 - Y * Y), cv = XY - X * Y, VS = Math.max(0, VX + VY + 2 * cv); const [g, d] = cle([[/^\$E\(XY\)\^2/, [XY ** 2, X2 * Y2]], [/^\$E\(X\)\^2/, [X * X, X2]], [/Cov/, [Math.abs(cv), Math.sqrt(VX * VY)]], [/^\$2/, [2 * XY, X2 + Y2]], [/sigma\(X\+Y\)/, [Math.sqrt(VS), Math.sqrt(VX) + Math.sqrt(VY)]], [/^\$E\(XY\)\\leqslant E\(X\)\\/, [XY, X * Y]], [/^\$E\(XY\)\\leqslant E\(X\^2\)/, [XY, X2 * Y2]], [/^\$V/, [VS, VX + VY]], [/^\$E\(X\^2\)/, [X2, X * X]]], c); return g <= d + 1e-7; })); }
chaque("cauchy-schwarz-proba", "Au moins un, avec quelle probabilité ?", (t, a) => { let e, e2; if (/mathcal\{P\}/.test(t)) { const L = lois(t)[0]; e = E1(L); e2 = E1(L, x => x * x); if (1 - L[0] < num(a.valeur) - 1e-9 && !FAUX) return "minoration fausse"; } else { const [x, v] = m(t, /E\(X\)=(\d+)\$ et \$V\(X\)=(\d+)/).map(Number); e = x; e2 = v + x * x; } return eg(a, e * e / e2, 1e-8); });
chaque("cauchy-schwarz-proba", "Le tout et la partie", (t, a) => { const l = +m(t, /N\\sim\\mathcal\{P\}\((\d+)\)/)[0], p = num(m(t, /avec la probabilité \$(.*?)\$/)[0]), A = POIt(l); let en = 0, ex = 0, exn = 0; const s = /Cov\}\(X/.test(t) ? p : 1 - p; for (let n = 0; n <= 80; n++) for (let k = 0; k <= n; k++) { const w = A[n] * BIN(n, s, k); en += w * n; ex += w * k; exn += w * n * k; } const [d] = m(t, /X\\sim\\mathcal\{P\}\\left\((.*?)\\right\)/); return proche(num(d), l * p) ? eg(a, exn - en * ex, 1e-7) : "paramètre de X"; });
chaque("cauchy-schwarz-proba", "Le minimum et le maximum", (t, a) => { const A = lois(t)[0]; return eg(a, couple(A, A, (x, y) => x * y) - couple(A, A, Math.min) * couple(A, A, Math.max), 1e-6); });

/* 30.6 */
chaque("loi-faible", "L'inégalité de Markov", (t, a) => { const e = +m(t, /moyenne \$(\d+)\$/)[0], s = +m(t, /(?:au moins|moins de) \$(\d+)\$/)[0], v = /majore/.test(t) ? e / s : 1 - e / s; return e < s ? eg(a, v) : "hors sujet"; });
chaque("loi-faible", "L'inégalité de Bienaymé-Tchebychev", (t, a) => { const L = lois(t)[0], [c, e] = m(t, /\|X-(.*?)\\right\|\\geqslant(\d+)/).map(x => num(x)); if (!proche(c, E1(L), 1e-7)) return "centre"; const v = num(a.valeur), vrai = E1(L, x => +(Math.abs(x - c) >= e - 1e-9)); return v < 1 && vrai <= v + 1e-9 ? eg(a, V1(L) / e / e, 1e-6) : "majoration " + v + " pour " + vrai; });
chaque("loi-faible", "Combien de répétitions ?", (t, a) => { const l = +m(t, /mathcal\{P\}\((\d+)\)/)[0], e = num(m(t, /\\geqslant(\d\{,\}\d+)\\big/)[0]), r = num(m(t, /leqslant(\\frac.*?)\$/)[0]), n = num(a.valeur), f = k => l / k / e / e; return f(n) <= r * (1 + 1e-9) && f(n - 1) > r * (1 + 1e-9) ? "" : "n = " + n; });
cases("loi-faible", "Peut-on appliquer la loi faible ?", c => cle([[/même truqué/, 1], [/toutes de loi \$\\mathcal\{P\}\(3\)/, 1], [/indicatrices/, 1], [/carrés/, 1], [/^Des variables indépendantes, qui valent/, 1], [/^\$X_n=X_1/, 0], [/k\(k\+1\)/, 0], [/mathcal\{P\}\(n\)/, 0], [/\(-1\)\^n/, 0]], c));
chaque("loi-faible", "Vers quoi tend cette moyenne ?", (t, a) => { const L = lois(t); return eg(a, /sans aucun/.test(t) ? L[0][0] : /X_1Y_1/.test(t) ? couple(L[0], L[1], (x, y) => x * y) : E1(L[0], x => x * x), 1e-7); });
chaque("loi-faible", "Markov, mais en mieux", (t, a) => { const L = lois(t)[0], [k, b] = m(t, /X\\geqslant(\d+)\$ équivaut à \$(\d)\^X/).map(Number), v = E1(L.map((p, n) => n > 150 ? 0 : p), n => b ** n) / b ** k, vrai = som(S(k, 200), n => L[n]); return vrai <= v && v < E1(L) / k ? eg(a, v, 1e-8) : "inutile"; });
chaque("loi-faible", "Un seul côté", (t, a) => { const f = fn(m(t, /big\)\\leqslant(\\frac\{.*?\}\{.*?\}\^?2?\}?)\$/)[0].replace(/\{\((\d)\+t\)\^2$/, "{($1+t)^2}"), "t"); let b = Infinity; for (let x = 0; x <= 40; x += .001) b = Math.min(b, f(x)); return eg(a, b, 1e-5); });

/* 30.7 */
chaque("fonction-generatrice", "Écrire une fonction génératrice", (t, a) => { const [v, p] = m(t, /valeurs (.*?), avec les probabilités (.*?)\. Écris/).map(s => [...s.matchAll(/\$(.*?)\$/g)].map(x => num(x[1]))); return v.length === 3 && proche(som(p), 1) ? egF(a, x => som(v.map((k, i) => p[i] * x ** k))) : "loi"; });
chaque("fonction-generatrice", "Lire une probabilité", (t, a) => eg(a, coefs(G0(t))[+m(t, /P\(X=(\d)\)/)[0]], 1e-6));
chaque("fonction-generatrice", "Quelle est cette loi ?", (t, a) => { const c = coefs(G0(t)), L = s => { if (/échecs/.test(s)) { const p = num(m(s, /probabilité \$(.*?)\$/)[0]); return tab(k => p * (1 - p) ** k); } return lois(s)[0]; }, bons = a.choix.filter(s => { const l = L(s); return S(0, 6).every(k => Math.abs(l[k] - c[k]) < 1e-6); }); return bons.length === 1 ? veut(a, bons[0]) : bons.length + " réponses"; });
chaque("fonction-generatrice", "Trouver la constante", (t, a) => { const s = m(t, /G_X\(t\)=(.*?)\$/)[0].replace(/c(?![a-z])/g, m => m).replace(/\\frac/g, "@").replace(/c/g, `(${a.valeur})`).replace(/@/g, "\\frac"), g = fn(s, "t"), c = coefs(g); return proche(g(1), 1) && c.slice(0, 7).every(x => x > -1e-5) ? "" : "G(1) = " + g(1); });
chaque("fonction-generatrice", "Changer de variable", (t, a) => { const L = lois(t)[0], y = fn(m(t, /de \$Y=(.*?)\$/)[0], "X"); if (!proche(G0(t)(.6), Gt(L, .6))) return "G_X"; return egF(a, x => E1(L.map((p, k) => k > 300 ? 0 : p), k => x ** y(k))); });
chaque("fonction-generatrice", "Pair ou impair ?", (t, a) => eg(a, E1(lois(t)[0], k => +((k % 2 === 1) === /soit impair/.test(t)))));
chaque("fonction-generatrice", "Une fraction à développer", (t, a) => { const g = G0(t); return proche(g(1), 1) ? eg(a, coefs(g)[+m(t, /P\(X=(\d)\)/)[0]], 1e-6) : "G(1)"; });

/* 30.8 */
chaque("generatrice-moments", "L'espérance avec une dérivée", (t, a) => { const g = G0(t); return proche(g(1), 1) ? eg(a, deriv(g), 1e-6) : "G(1)"; });
chaque("generatrice-moments", "La variance avec deux nombres", (t, a) => { const [e, s] = m(t, /G_X'\(1\)=(\d+)\$ et \$G_X''\(1\)=(\d+)/).map(Number); return eg(a, s + e - e * e); });
{ const L = [0, .3, .2, .1, .4], g = t => som(L.map((p, k) => p * t ** k)), g1 = t => som(L.map((p, k) => k ? p * k * t ** (k - 1) : 0)), g2 = t => som(L.map((p, k) => k > 1 ? p * k * (k - 1) * t ** (k - 2) : 0)), ex = f => som(L.map((p, k) => p * f(k))), val = { "$E\\big(X(X-1)\\big)$": ex(k => k * (k - 1)), "$E(X^2)$": ex(k => k * k), "$V(X)$": ex(k => k * k) - ex(k => k) ** 2, "$E(X)$": ex(k => k), "$P(X=1)$": L[1], "$P(X=2)$": L[2] };
  chaque("generatrice-moments", "Que vaut cette expression ?", (t, a) => { const v = cle([[/égal \$G_X''\(1\)\$/, g2(1)], [/G_X''\(1\)\+G_X'\(1\)\$/, g2(1) + g1(1)], [/G_X'\(1\)\^2/, g2(1) + g1(1) - g1(1) ** 2], [/égal \$G_X'\(1\)\$/, g1(1)], [/G_X'\(0\)/, g1(0)], [/G_X''\(0\)/, g2(0) / 2]], t), b = a.choix.filter(c => proche(val[c], v)); return b.length === 1 ? veut(a, b[0]) : b.length + " réponses"; }); }
cases("generatrice-moments", "Dérivable en 1 ?", c => { const g = fn(c.replace(/\\frac(\d)(\d)/g, "\\frac{$1}{$2}").replace(/^\$|\$$/g, ""), "t"), p = h => (1 - g(1 - h)) / h; const co = coefs(g, 8); if (co.some(x => x < -1e-6)) throw Error("coefficient négatif " + c); return p(1e-8) / p(1e-4) < 1.1; });
chaque("generatrice-moments", "La variance avec G", (t, a) => { const g = G0(t), d = deriv(g); return proche(g(1), 1) ? eg(a, deriv2(g) + d - d * d, 1e-5) : "G(1)"; });
chaque("generatrice-moments", "Un produit de fonctions connues", (t, a) => { const g = G0(t), d = deriv(g); return proche(g(1), 1) ? eg(a, /Calcule \$V/.test(t) ? deriv2(g) + d - d * d : d, 1e-5) : "G(1)"; });
chaque("generatrice-moments", "Une équation pour G", (t, a) => { const h = m(t, /G\(t\)=t\\times ?(.*?)\$/)[0].replace(/G\(t\)/g, "x"), H = C(h), G = u => { let x = 0; for (let i = 0; i < 6000; i++) x = u * H({ x }); return x; }; const e = 1e-4, d1 = (1 - G(1 - e)) / e, d2 = (1 - G(1 - 2 * e)) / 2 / e; return eg(a, 2 * d1 - d2, 1e-3); });

/* 30.9 */
chaque("generatrice-somme", "Une somme de lois connues", (t, a) => { const [A, B] = lois(t); return eg(a, conv(A, B)[+m(t, /P\(X\+Y=(\d)\)/)[0]]); });
chaque("generatrice-somme", "Multiplier deux fonctions", (t, a) => { const [A, B] = lois(t), D = conv(A, B, 500); return egF(a, x => som(D.map((p, k) => p * x ** k))); });
chaque("generatrice-somme", "Le bon coefficient", (t, a) => { const [g, h] = m(t, /G_X\(t\)=(.*?)\$ et \$G_Y\(t\)=(.*?)\$/).map(s => fn(s, "t")); return proche(g(1), 1) && proche(h(1), 1) ? eg(a, conv(coefs(g), coefs(h))[+m(t, /X\+Y=(\d)/)[0]], 1e-6) : "G(1)"; });
cases("generatrice-somme", "Stable ou non ?", c => { const L = lois(c), pareil = (A, B) => S(0, 12).every(k => Math.abs(A[k] - B[k]) < 1e-9); if (/2X/.test(c)) return pareil(tab(k => k % 2 ? 0 : L[0][k / 2]), L[1]); if (/uniforme/.test(c)) return false; if (/P\(X\+Y=2\)/.test(c)) return proche(conv(L[0], L[1])[2], .25); if (/suit une loi géom/.test(c)) { const D = conv(L[0], L[1]); return pareil(D, GEOt(D[1] || 1e-9)); } if (/suit une loi binom/.test(c)) { const D = conv(L[0], L[1]), e = som(D.map((p, k) => p * k)), v = som(D.map((p, k) => p * k * k)) - e * e, p = 1 - v / e, n = Math.round(e / p); return n >= 1 && pareil(D, BINt(n, e / n)); } return pareil(conv(L[0], L[1] && L.length === 3 ? L[1] : L[0]), L[L.length - 1]); });
chaque("generatrice-somme", "Attendre plusieurs succès", (t, a) => eg(a, rang(pr1(t), ORD[m(t, /<strong>(\S+)<\/strong> succès/)[0]], 20)[+m(t, /numéro \$(\d)\$/)[0]]));
chaque("generatrice-somme", "La somme de trois dés", (t, a) => { const f = +m(t, /à \$(\d)\$ faces/)[0], k = +m(t, /égale à \$(\d+)\$/)[0]; let n = 0; for (let i = 1; i <= f; i++) for (let j = 1; j <= f; j++) for (let l = 1; l <= f; l++) n += +(i + j + l === k); return eg(a, n / f ** 3); });
chaque("generatrice-somme", "Des ventes par un ou par deux", (t, a) => { const [A, B] = lois(t), n = +m(t, /exactement \$(\d)\$/)[0]; let s = 0; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) if (i + 2 * j === n) s += A[i] * B[j]; return eg(a, s); });

/* 30.10 : loi de la somme, terme après terme. */
const composee = (N, X, K = 60, H = 90) => { let D = [1], T = Array(K + 1).fill(0); for (let n = 0; n <= H; n++) { D.forEach((p, k) => { if (k <= K) T[k] += N[n] * p; }); D = conv(D, X, K); } return T; };
const momS = (N, X) => { const e = E1(X), v = V1(X); let s1 = 0, s2 = 0; for (let n = 0; n <= M; n++) { s1 += N[n] * n * e; s2 += N[n] * (n * v + n * n * e * e); } return [s1, s2 - s1 * s1]; };
chaque("somme-aleatoire", "Une moyenne à deux étages", (t, a) => { const [N, X] = lois(t); return eg(a, momS(N, X)[0], 1e-7); });
chaque("somme-aleatoire", "Composer dans le bon ordre", (t, a) => { const N = lois(t.replace(/\\frac12/g, "\\frac{1}{2}"))[0], p = num(m(t, /avec la probabilité \$(.*?)\$/)[0]), D = composee(N, BINt(1, p), 40, 60); return egF(a, x => som(D.map((q, k) => q * x ** k))); });
chaque("somme-aleatoire", "Trier une loi de Poisson", (t, a) => eg(a, composee(lois(t)[0], BINt(1, num(m(t, /avec la probabilité \$(.*?)\$/)[0])), 8)[+m(t, /exactement \$(\d)\$/)[0]]));
chaque("somme-aleatoire", "La somme est nulle", (t, a) => { if (/clients/.test(t)) { const N = lois(t)[0], q = num(m(t, /avec la probabilité \$(.*?)\$/)[0]); return eg(a, E1(N, n => q ** n)); } const [p, b] = [...t.matchAll(/probabilité \$(.*?)\$/g)].map(x => num(x[1])); return eg(a, E1(GEOt(p), n => (1 - b) ** n)); });
chaque("somme-aleatoire", "La variance à deux étages", (t, a) => { const [N, X] = lois(t); return eg(a, momS(N, X)[1], 1e-6); });
chaque("somme-aleatoire", "Des attentes emboîtées", (t, a) => { const [N, X] = lois(t); return eg(a, composee(N, X, 6, 12)[+m(t, /P\(S=(\d)\)/)[0]]); });
chaque("somme-aleatoire", "Des paquets de tailles variées", (t, a) => { const N = lois(t)[0], p = [...m(t, /avec les probabilités (.*?)\. Calcule/)[0].matchAll(/\$(.*?)\$/g)].map(x => num(x[1])); return proche(som(p), 1) ? eg(a, composee(N, p, 4)[+m(t, /exactement \$(\d)\$/)[0]]) : "loi"; });

/* ---------- Valeurs numériques des cours, des corrigés et du problème ---------- */
if (!FAUX) {
  const e1 = Math.exp(-1);
  /* Cours */
  dit("30.1 méthode", serie(n => 4 / (n + 1) / (n + 2), 1), 2, 1e-7); dit("30.1 atoi 2^X", som(S(1, 200), n => 2 * (2 / 3) ** n), 4); dit("30.1 atoi E", som(S(1, 200), n => 2 * n / 3 ** n), 1.5);
  dit("30.2 max", couple(GEOt(.5), GEOt(.5), Math.max), 8 / 3, 1e-8); { const q = n => 1 / (n * (1 + Math.log(n))); dit("30.2 piège", +(q(1) === 1 && S(1, 50).every(n => q(n + 1) < q(n))), 1); }
  dit("30.4 dé", V1(GEOt(1 / 6)), 30, 1e-7); dit("30.5 atoi", +(S(1, 9).every(l => Math.exp(-l) <= 1 / l)), 1);
  { const c = coefs(t => 2 / (2 - t) / (3 - t)); for (let n = 0; n < 6; n++) dit("30.7 méthode", c[n], 2 ** -n - 2 / 3 ** (n + 1), 1e-7); }
  { const g = t => t / (2 - t) ** 2, d = deriv(g); dit("30.8 E", d, 3, 1e-7); dit("30.8 V", deriv2(g) + d - d * d, 4, 1e-5); }
  { const D = composee(GEOt(1 / 6), [.5, .5], 12, 400); dit("30.10 zéro", D[0], 1 / 7, 1e-9); for (let n = 1; n < 9; n++) dit("30.10 loi", D[n], 12 / 35 * (5 / 7) ** n, 1e-9); }
  { const D = composee(tab(k => k >= 1 && k <= 6 ? 1 / 6 : 0), [.5, .5], 6); dit("30.10 atoi", D[0], 21 / 128); }
  { for (const [n, k] of [[2, 3], [4, 4]]) dit("30.9 atoi", som(S(0, n), i => BIN(n, .5, i) * BIN(k, .5, i)), bino(n + k, n) / 2 ** (n + k)); }
  /* Corrigés */
  { const N = 365; let P = 1, s = 0; for (let k = 0; k <= N; k++) { s += P; P *= 1 - k / N; } dit("anniversaires", s, 24.6166, 1e-5); dit("majoration", 2 + Math.sqrt(Math.PI * N / 2), 25.94, 1e-3); let I = 0; for (let x = 0; x < 400; x += .01) I += .01 * (x ? 1 : .5) * Math.exp(N * Math.log1p(x / N) - x); dit("intégrale", I, s, 1e-5); }
  for (const [n, p] of [[5, .2], [40, .1]]) { const L = GEOt(p); let c = 0, e = 0, H = 0; for (let k = 0; k <= M; k++) { c += L[k]; e += 1 - c ** n; } for (let k = 1; k <= n; k++) H += 1 / k; const J = H / -Math.log(1 - p); dit("ampoules", +(J <= e + 1e-9 && e <= 1 + J), 1); }
  { let A = [0, 0, .25], B = [0, 0]; for (let n = 3; n < 400; n++) A.push(A[n - 1] / 2 + A[n - 2] / 4); for (let n = 2; n < 200; n++) B.push((n - 1) / 2 ** n); const suite = (f, n) => { let c = 0; for (let w = 0; w < 2 ** n; w++) { const b = S(0, n - 1).map(i => w >> i & 1); let r = 0; for (let i = 1; i < n && !r; i++) if (b[i - 1] === f[0] && b[i] === f[1]) r = i + 1; c += +(r === n); } return c / 2 ** n; }; for (let n = 2; n <= 10; n++) { dit("pile-pile", A[n], suite([1, 1], n)); dit("pile-face", B[n], suite([1, 0], n)); } dit("E pile-pile", som(A.map((p, n) => p * n)), 6, 1e-8); dit("E pile-face", som(B.map((p, n) => p * n)), 4, 1e-8); }
  dit("bus", (60 / 30 + 60 / 90) / 2, 4 / 3); { let h = 0; for (let k = 1; k <= 50; k++) h += 50 / k; dit("collection", h, 225, 1e-3); dit("collection 500", Math.PI ** 2 * 2500 / 6 / 275 ** 2, .054, .01); }
  { const X = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], c = som(X, x => x[0] * x[1]) / 3 - 1 / 9; dit("trois faces", c / (2 / 9), -.5); }
  { let d = [1, ...Array(9).fill(0)], n = 0, f = 0; while (f < .9) { n++; const z = Array(10).fill(0); d.forEach((x, i) => { z[0] += x / 2; if (i < 9) z[i + 1] += x / 2; else f += x / 2; }); d = z; } dit("dix piles", +(n < 5000), 1); dit("dix piles maj", 200 * 1024 + 9, 204809); }
  for (const [s2, e] of [[2, 3], [1, 5]]) { const p = s2 / (s2 + e * e), u = -s2 / e; dit("Cantelli E", p * e + (1 - p) * u, 0); dit("Cantelli V", p * e * e + (1 - p) * u * u, s2); }
  { let c = 0; for (let w = 0; w < 8; w++) c += +(w === 7); dit("mesures liées", c / 8 - 1 / 16, 1 / 16); }
  { const p = [0, .5]; for (let n = 1; n < 20; n++) p.push(p[n] * (2 * n - 1) / (2 * n + 2)); const c = coefs(t => 1 - Math.sqrt(1 - t), 6); for (let n = 1; n < 6; n++) { dit("racine", c[n], p[n], 1e-6); dit("racine binôme", p[n], bino(2 * n, n) / (2 * n - 1) / 4 ** n); } dit("racine reste", 1 - p[1] - p[2] - p[3], 5 / 16); }
  for (const n of [3, 4, 7]) dit("multiple de 3", som(S(0, n).filter(k => k % 3 === 0), k => BIN(n, .5, k)), (1 + 2 * Math.cos(n * Math.PI / 3) / 2 ** n) / 3); { let D = [1]; const de = [0, 1, 1, 1, 1, 1, 1].map(x => x / 6); for (let n = 1; n <= 4; n++) { D = conv(D, de, 30); dit("dés multiple de 3", som(D.filter((_, k) => k % 3 === 0)), 1 / 3); } }
  { const perm = n => n ? perm(n - 1).flatMap(p => S(0, n - 1).map(i => [...p.slice(0, i), n - 1, ...p.slice(i)])) : [[]]; for (const n of [2, 4, 6]) { const F = perm(n).map(p => p.filter((x, i) => x === i).length), T = F.length; dit("points fixes E", som(F) / T, 1); dit("points fixes V", som(F, x => x * x) / T - 1, 1); dit("points fixes 0", F.filter(x => !x).length / T, som(S(0, n), k => (-1) ** k / fac(k))); } }
  for (const p of [.2, .4]) { const q = 1 - p, g = t => (1 - Math.sqrt(1 - 4 * p * q * t * t)) / 2 / p / t; dit("lignée", deriv(g), 1 / (1 - 2 * p), 1e-5); dit("lignée équation", g(.7), .7 * (q + p * g(.7) ** 2)); }
  { const c = coefs(t => 1 / Math.sqrt(2) / Math.sqrt(1 - t / 2)); dit("moitié 0", c[0], Math.SQRT1_2, 1e-8); dit("moitié 1", c[1], 1 / 4 / Math.SQRT2, 1e-8); dit("moitié 2", c[2], 3 / 32 / Math.SQRT2, 1e-7); }
  { const D = composee(POIt(2), [0, .5, .5], 6), e2 = Math.exp(-2); [1, 1, 1.5, 7 / 6].forEach((x, k) => dit("sinistres", D[k], x * e2)); }
  /* Problème */
  { const a = .4825, c = .5893, b = (1 - a) * (1 - c), G = t => a + b * t / (1 - c * t), mm = (1 - a) / (1 - c), r = a / c; dit("m", mm, 1.26, 1e-3); dit("q", r, .819, 1e-3); let x = 0; const X = [0]; for (let n = 1; n <= 400; n++) { x = G(x); X.push(x); if (n < 30) dit("x_n", x, r * (mm ** n - 1) / (mm ** n - r)); } dit("limite", x, r); dit("x_5", X[5], .756, 1e-3); dit("neuf sur dix", +(X[5] / r > .9), 1); dit("29 générations", +(.9 ** 29 <= .05 && .9 ** 28 > .05), 1);
    const u = .6, H = t => u + (1 - u) ** 2 * t / (1 - u * t); let y = 0; for (let n = 1; n <= 40; n++) { y = H(y); dit("critique", 1 / (1 - y), 1 + n * u / (1 - u)); } }
}

const seul = []; for (const id of Object.keys(E)) for (const e of E[id].exos) if (!faitsNoms.has(id + e.nom)) seul.push(id + " / " + e.nom);
if (FAUX) { const oublies = [...faitsNoms].filter(x => !reperes.has(x)); console.log(`Réponses faussées : ${reperes.size} séries sur ${faitsNoms.size} les détectent.`); if (oublies.length) console.log(oublies.join("\n")); process.exit(oublies.length ? 1 : 0); }
console.log(`${faits} calculs, ${ko} écart(s). Relus, pas recalculés : ${seul.length} séries.`); if (ko || process.env.LISTE) console.log(seul.join("\n")); process.exit(ko ? 1 : 0);
