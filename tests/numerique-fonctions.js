/* Contrôle indépendant du chapitre 6 : on relit l'énoncé avec un évaluateur propre à ce test, on calcule les limites, dérivées,
   images et bornes numériquement, et on compare à la réponse attendue, sans utiliser le code qui l'a fabriquée.
   Usage : node tests/numerique-fonctions.js 200 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "exos-fonctions.js", "problemes-fonctions.js"].map(src).join("\n") + "\nreturn { Alea, E: EXOS_FONCTIONS, PB: PROBLEMES_FONCTIONS };")();
const T = String.raw;
const N = +process.argv[2] || 200; let ko = 0, faits = 0; const faitsNoms = new Set();

/* ---------- Évaluateur : une formule LaTeX devient une fonction des lettres ---------- */
const FN1 = { ln: Math.log, cos: Math.cos, sin: Math.sin, tan: Math.tan, arctan: Math.atan, arcsin: Math.asin, arccos: Math.acos, ch: Math.cosh, sh: Math.sinh, th: Math.tanh };
const net = t => t.replace(/\\(left|right|big|Big)(?![a-z])|\\[,!]/g, "").replace(/\\mathrm\{(ch|sh|th)\}/g, "\\$1 ").replace(/\\(frac|sqrt)\s*(\d)(?=\d)/g, "\\$1{$2}").replace(/\\frac\{(\d)\}(\d)/g, "\\frac{$1}{$2}");
function lisF(t) {
  const s = net(t); let i = 0, barre = 0; const sauter = () => { while (s[i] === " ") i++; }, vu = x => { sauter(); return s.startsWith(x, i) && (i += x.length, true); };
  const err = m => { throw Error(`test : ${m} dans « ${t} » près de « ${s.slice(i, i + 20)} »`); };
  const groupe = () => { sauter(); if (s[i] === "{") { i++; const r = somme(); if (!vu("}")) err("} attendue"); return r; } if (/\d/.test(s[i])) { const c = +s[i++]; return () => c; } return simple(); };
  const argument = () => { sauter(); if (s[i] === "(") return simple(); let f = facteur(); for (;;) { sauter(); if (i < s.length && /[a-z]/.test(s[i])) { const g = f, h = facteur(); f = v => g(v) * h(v); } else return f; } };
  function simple() {
    sauter(); let m;
    if ((m = s.slice(i).match(/^\d+(?:\{,\}\d+)?/))) { i += m[0].length; const c = +m[0].replace("{,}", "."); return () => c; }
    for (const [o, f] of [["(", ")"], ["[", "]"]]) if (vu(o)) { const r = somme(); if (!vu(f)) err(f + " attendue"); return r; }
    if (vu("|")) { barre++; const r = somme(); barre--; if (!vu("|")) err("| attendue"); return v => Math.abs(r(v)); }
    if (vu("\\frac")) { const a = groupe(), b = groupe(); return v => a(v) / b(v); } if (vu("\\sqrt")) { const a = groupe(); return v => Math.sqrt(a(v)); }
    if (vu("\\lfloor")) { const r = somme(); if (!vu("\\rfloor")) err("partie entière"); return v => Math.floor(r(v)); }
    if (vu("\\pi")) return () => Math.PI;
    if (vu("\\log_")) { const b = groupe(), a = argument(); return v => Math.log(a(v)) / Math.log(b(v)); }
    if ((m = s.slice(i).match(/^\\(arctan|arcsin|arccos|ln|cos|sin|tan|ch|sh|th)(?![a-z])/))) { i += m[0].length; let e = null; if (vu("^")) e = groupe(); const a = argument(), f = FN1[m[1]]; return e ? v => Math.pow(f(a(v)), e(v)) : v => f(a(v)); }
    if ((m = s.slice(i).match(/^\\(lambda|mu|nu|alpha|beta)(?![a-z])/))) { i += m[0].length; return v => v[m[1]]; }
    if (/[fg]/.test(s[i]) && s[i + 1] === "(") { const c = s[i++], a = simple(); return v => v[c](a(v)); }
    if (/[a-zA-Z]/.test(s[i])) { const c = s[i++]; return v => c in v ? v[c] : c === "e" ? Math.E : NaN; }
    err("lecture");
  }
  function facteur() { const b = simple(); if (!vu("^")) return b; const p = groupe(); return v => Math.pow(b(v), p(v)); }
  const signe = () => vu("-") ? (f => v => -f(v))(facteur()) : facteur();
  function produit() { let r = facteur(); for (;;) { const g = r; if (vu("\\times") || vu("\\cdot")) { const h = signe(); r = v => g(v) * h(v); continue; } sauter(); if (i < s.length && !/[-+)}\]=;<>]/.test(s[i]) && !(s[i] === "|" && barre) && !s.startsWith("\\rfloor", i)) { const h = facteur(); r = v => g(v) * h(v); continue; } return r; } }
  function somme() { let r; if (vu("-")) { const f = produit(); r = v => -f(v); } else { vu("+"); r = produit(); } for (;;) { const g = r; if (vu("+")) { const h = produit(); r = v => g(v) + h(v); } else if (vu("-")) { const h = produit(); r = v => g(v) - h(v); } else return r; } }
  const r = somme(); sauter(); if (i < s.length) err("reste"); return r;
}
const enX = t => { const f = lisF(t); return x => f({ x }); }, val = t => lisF(String(t))({}), rep = a => String(a.valeur).split(";").map(val);
const proche = (a, b, e = 1e-7) => Math.abs(a - b) <= e * (1 + Math.abs(b));
const der = (f, x, h = 1e-3) => (f(x - 2 * h) - 8 * f(x - h) + 8 * f(x + h) - f(x + 2 * h)) / (12 * h), der2 = (f, x, h = 2e-3) => (-f(x - 2 * h) + 16 * f(x - h) - 30 * f(x) + 16 * f(x + h) - f(x + 2 * h)) / (12 * h * h);
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; try { r = f(q.enonce, q.attendu, q); } catch (x) { r = x.message; } if (r) { ko++; console.log("ÉCART", id, nom, k, "|", r, "|", q.enonce.slice(0, 260), JSON.stringify(q.attendu.valeur)); break; } } };
const w = z => typeof z === "number" ? z : z.n / z.d, LA = /f:x\\mapsto ?(.*?)\$/, laF = t => enX(m(t, LA)[0]), INF = Infinity;
const tirage = (() => { let s = 12345; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; })();
/* Points de plus en plus proches de p, d'un côté (s = 1 : à droite) ; p peut être infini. */
const vers = (p, s, k0 = 1, k1 = 9) => isFinite(p) ? Array.from({ length: 4 * (k1 - k0) }, (_, i) => p + s * 10 ** -(k0 + i / 4)) : [1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 12, 20, 40, 80, 150, 290].map(k => Math.sign(p) * 10 ** k);
const tend = (f, p, s, v) => { const L = vers(p, s).map(f).filter(y => !Number.isNaN(y)); if (v === 0 && !isFinite(p)) return Math.abs(L[L.length - 1]) < .02 ? "" : "ne tend pas vers 0"; return isFinite(v) ? (L.some(y => Math.abs(y - v) < 1e-4 * (1 + Math.abs(v))) ? "" : `valeurs ${L.slice(-4).join(" ; ")} au lieu de ${v}`) : L[L.length - 1] * Math.sign(v) > 1e4 ? "" : `valeurs ${L.slice(-3).join(" ; ")}`; };
const lim = a => /infty/.test(a.valeur) ? (a.valeur.startsWith("-") ? -INF : INF) : val(a.valeur), point = p => /infty/.test(p) ? (p.startsWith("-") ? -INF : INF) : val(p);
const limite = (id, nom) => chaque(id, nom, (t, a) => { const [e, x, p] = m(t, /limite de \$(.*?)\$ quand \$([xh])\$ tend vers \$(.*?)\$/), g = lisF(e), f = u => g({ [x]: u }), P = point(p), cotes = !isFinite(P) || /avec \$x>0\$/.test(t) ? [1] : [1, -1]; for (const s of cotes) { const r = tend(f, P, s, lim(a)); if (r) return r; } return ""; });
/* Un nombre fini de valeurs prises près de p : ont-elles l'air d'avoir une limite finie ? */
const stable = (f, p = 0, k = 4) => { const L = []; for (let i = 0; i < 40; i++) L.push(f(p + (i % 2 ? 1 : -1) * 10 ** -k * (.2 + tirage()))); return L.every(isFinite) && Math.max(...L) - Math.min(...L) < .03; };
const cases = t => { const [A, , B, c] = t.match(/\\begin\{cases\}(.*?) & \\text\{si \}(.*?)\\\\ (.*?) & \\text\{si \}x\\geqslant(.*?)\\end/).slice(1); return [lisF(A), lisF(B), +c]; };
const coches = (a, f) => a.choix.map((c, i) => f(c, i) ? i : -1).filter(i => i >= 0).join(";") !== a.valeur;
const der1 = (f, x) => der(f, x, 1e-4 * Math.max(1, Math.abs(x)));
const bornes = s => { const x = s.match(/([[\]])(.*?)\\,;\\,(.*?)([[\]])$/); return { a: point(x[2]), b: point(x[3]), ao: x[1] === "]", bo: x[4] === "[" }; };
const grille = ({ a, b, ao, bo }, n = 4000) => { const A = isFinite(a) ? a : -40, B = isFinite(b) ? b : isFinite(a) ? a + 60 : 40, l = []; for (let k = 0; k <= n; k++) l.push(A + (B - A) * k / n); if (ao && isFinite(a)) l[0] = a + 1e-9; if (bo && isFinite(b)) l[n] = b - 1e-9; for (let k = Math.ceil(A); k <= B; k++) if (k > A && k < B) l.push(k); return l; };
const dIntervalle = t => /sur \$\\mathbb\{R\}\$/.test(t) ? { a: -INF, b: INF } : bornes(m(t, /sur \$((?:\\left)?[[\]].*?\\,;\\,.*?[[\]])\$/)[0].replace(/\\left|\\right/g, ""));

// 6.1
chaque("limite-fonction", T`Choisir $\eta$`, (t, a) => { const f = laF(t), [l, e, x0] = m(t, /On veut \$\|f\(x\)([^|]*)\|\\leqslant(.*?)\$ dès que \$\|x([^|]*)\|/), L = l ? -val(l) : 0, X = x0 ? -val(x0) : 0, eta = val(a.valeur); return !proche(Math.abs(f(X + eta) - L), val(e)) || !proche(Math.abs(f(X - eta) - L), val(e)) || !proche(f(X), L); });
chaque("limite-fonction", "À partir de quel $x$ ?", (t, a) => { const f = laF(t), [l, e] = m(t, /que \$\|f\(x\)([^|]*)\|\\leqslant(.*?)\$/), B = val(a.valeur), d = x => Math.abs(f(x) + val(l)); return !proche(d(B), val(e)) || !(d(B * 1.01) < val(e)) || !(d(B * .99) > val(e)); });
chaque("limite-fonction", "Lire une définition", (t, a) => {
  const x = /x\\geqslant B/.test(t) ? "+\\infty" : /x\\leqslant B/.test(t) ? "-\\infty" : (t.match(/\|x([+-]\d+)\|\\leqslant\\eta/) || [])[1], y = /f\(x\)\\geqslant A/.test(t) ? "+\\infty" : (t.match(/\|f\(x\)([+-]\d+)\|\\leqslant\\varepsilon/) || [])[1], nb = u => /infty/.test(u) ? u : String(-+u);
  return a.choix[a.valeur] !== (/exists M/.test(t) ? "$f$ est bornée" : `$f(x)\\to${nb(y)}$ quand $x\\to${nb(x)}$`);
});
chaque("limite-fonction", "Limite à droite, limite à gauche", (t, a) => { const [c, p] = m(t, /limite à (droite|gauche) en \$(-?\d+)\$/); return tend(laF(t), +p, c === "droite" ? 1 : -1, lim(a)); });
chaque("limite-fonction", "Nier une limite", (t, a) => { const b = c => /^\$\\exists(\\varepsilon>0| A)/.test(c) && /\\forall(\\eta>0| B)/.test(c) && /\\exists x/.test(c) && !/>\\eta|x<B/.test(c); return a.choix.filter(b).length !== 1 || !b(a.choix[a.valeur]); });
chaque("limite-fonction", "La bonne suite", (t, a) => { const f = laF(t), v = +m(t, /f\(x_n\)\\to(-?\d)\$/)[0], ok = a.choix.map(c => { const u = lisF(c.slice(5, -1)); return [2000, 2001, 5003].every(n => Math.abs(u({ n })) < .01 && Math.abs(f(u({ n })) - v) < 1e-6); }); return ok.filter(Boolean).length !== 1 || !ok[a.valeur]; });
chaque("limite-fonction", T`Majorer pour trouver $\eta$`, (t, a) => {
  const f = enX(m(t, /f:x\\mapsto ?(.*?)\$/)[0]), [x0, R] = m(t, /On suppose \$\|x-(\d+)\|\\leqslant(.*?)\$/).map(val), e = val(m(t, /entraîne \$.*?\\leqslant([\d{},]+)\$/)[0]), eta = val(a.valeur); let K = 0; for (let k = -1000; k <= 1000; k++) if (k) { const h = R * k / 1000; K = Math.max(K, Math.abs((f(x0 + h) - f(x0)) / h)); }
  return !proche(eta, e / K, 1e-6) || eta > R;
});
// 6.2
["Quotients de polynômes à l'infini", T`Une forme $\frac00$ à factoriser`, "Quantité conjuguée", "Avec les limites usuelles", "Encadrer pour conclure", T`Une forme $1^\infty$`, "Ailleurs qu'en zéro"].forEach(n => limite("calcul-limites", n));
chaque("calcul-limites", "Limite, ou pas de limite ?", (t, a) => coches(a, c => stable(enX(c.slice(1, -1)), 0, 3)));
// 6.3
chaque("continuite-point", "Raccorder deux morceaux", (t, a) => { const [A, B, c] = cases(t), M = val(a.valeur); return Math.abs(A({ x: c - 1e-7 }) - B({ x: c, m: M })) > 1e-4; });
chaque("continuite-point", "Prolonger par continuité", (t, a) => { const p = val(m(t, /continuité en \$(.*?)\$/)[0]); return tend(laF(t), p, 1, val(a.valeur)); });
chaque("continuite-point", "Que se passe-t-il en ce point ?", (t, a) => {
  const f = laF(t), p = +m(t, /voisinage de \$(\d+)\$/)[0], C = [1, -1].map(s => Array.from({ length: 60 }, (_, i) => f(p + s * 10 ** -(4 + i / 10 + tirage())))); if (C.flat().some(y => !isFinite(y) || Math.abs(y) > 1e4) || Math.abs(f(p + 2e-14 * 32)) > 25) return a.valeur !== 2;
  const e = C.map(l => Math.max(...l) - Math.min(...l)); if (e[0] > .5 && e[1] > .5) return a.valeur !== 3; return a.valeur !== (Math.abs(C[0][59] - C[1][59]) < .01 ? 0 : 1);
});
chaque("continuite-point", "Compter les sauts", (t, a) => { const [n, e] = m(t, /\\,;\\,(\d+)\]\$ la fonction \$x\\mapsto(.*?)\$/), f = enX(e); let s = 0, x = 1e-9; for (let k = 1; k <= 7919 * n; k++) { const y = (k / 7919) * (1 + 1e-12); if (f(y) !== f(x)) s++; x = y; } return s !== +a.valeur; });
chaque("continuite-point", "Deux raccords", (t, a) => { const [A, p, q, B] = m(t, /cases\}(.*?) & .*?si \}(-?\d+)\\leqslant x\\leqslant(-?\d+)\\\\ (.*?) & /), [u, v] = rep(a); return !proche(enX(A)(+p), u * p + v) || !proche(enX(B)(+q), u * q + v); });
chaque("continuite-point", "Limite d'une suite récurrente", (t, a) => { const f = enX(m(t, /u_\{n\+1\}=(.*?)\$/)[0].replace(/u_n/g, "x")), d = t.match(/u_0=(\d+)\{,\}5/); let u = d ? +d[1] + .5 : 1; for (let k = 0; k < 4000; k++) u = f(u); return !proche(u, val(a.valeur), 1e-7); });
chaque("continuite-point", "Une équation fonctionnelle", (t, a) => { const c = +m(t, /f\(1\)=(\d+)/)[0], x = val(m(t, /vaut \$f(?:\\left)?\((.*?)(?:\\right)?\)\$ \?/)[0]); return !proche(/f\(x\)f\(y\)/.test(t) ? c ** x : c * x, val(a.valeur)); });
// 6.4
chaque("continuite-intervalle", "Combien d'étapes de dichotomie ?", (t, a) => { const [u, v, p] = m(t, /\[(-?\d+)\\,;\\,(-?\d+)\].*10\^\{-(\d)\}/).map(Number); let n = 0, l = v - u; while (l > 10 ** -p * (1 + 1e-12)) { l /= 2; n++; } return n !== +a.valeur; });
chaque("continuite-intervalle", "Deux étapes à la main", (t, a) => { const f = laF(t); let [u, v] = m(t, /partant de \$\[(\d+)\\,;\\,(\d+)\]/).map(Number); if (!(f(u) < 0 && f(v) > 0)) return "pas de changement de signe"; for (let k = 0; k < 2; k++) { const c = (u + v) / 2; if (Math.abs(f(c)) < 1e-9) return "zéro au milieu"; if (f(c) < 0) u = c; else v = c; } return u !== w(a.valeur.a) || v !== w(a.valeur.b) || a.valeur.ao || a.valeur.bo; });
chaque("continuite-intervalle", "Image d'un intervalle", (t, a) => {
  const f = laF(t), I = bornes(m(t, /intervalle \$(.*?)\$ par/)[0].replace(/\\left|\\right/g, "")), J = a.valeur, l = grille(I); if (!isFinite(I.b)) l.push(1e3, 1e9, 700); const y = l.map(f), mi = Math.min(...y), ma = Math.max(...y), ouvert = (v, i) => ((i === 0 && I.ao) || (I.bo && i === 4000) || (!isFinite(I.b) && l[i] > 15));
  const basOuvert = y.every((v, i) => v > mi + 1e-7 || ouvert(v, i)), hautOuvert = y.every((v, i) => v < ma - 1e-7 || ouvert(v, i));
  return Math.abs(mi - w(J.a)) > 1e-5 || (J.b === INF ? ma < 1e6 : Math.abs(ma - w(J.b)) > 1e-5) || J.ao !== basOuvert || J.bo !== (J.b === INF || hautOuvert);
});
chaque("continuite-intervalle", "Localiser une solution", (t, a) => { const [g, d] = m(t, /L'équation \$(.*?)=(\d+)\$/), G = enX(g), k = +a.valeur; return !(G(k) < +d && G(k + 1) > +d); });
chaque("continuite-intervalle", "Au moins combien de solutions ?", (t, a) => { const y = m(t, /dans l'ordre : \$(.*?)\$/)[0].split("\\ ;\\ ").map(Number), k = +m(t, /f\(x\)=(-?\d+)/)[0]; let n = 0; for (let i = 1; i < y.length; i++) { if (y[i] === k || y[i - 1] === k) return "valeur atteinte"; if ((y[i] > k) !== (y[i - 1] > k)) n++; } return n !== +a.valeur; });
// 6.5
limite("derivabilite", "Reconnaître un nombre dérivé");
chaque("derivabilite", "Dérivée à droite, dérivée à gauche", (t, a) => { const f = laF(t), [c, p] = m(t, /à (droite|gauche) en \$(\d+)\$/), h = c === "droite" ? 1e-7 : -1e-7; return Math.abs((f(+p + h) - f(+p)) / h - val(a.valeur)) > 1e-3; });
chaque("derivabilite", T`Développer à l'ordre $1$`, (t, a) => { const g = lisF(m(t, /\$h\\to0\$, \$(.*?)=P\(h\)/)[0]), P = lisF(a.valeur), p = h => P({ h }), f = h => g({ h }); return !proche(p(0), f(0)) || !proche(p(1) - p(0), p(3) - p(2)) || Math.abs((f(1e-5) - p(1e-5)) / 1e-5) > 1e-2; });
chaque("derivabilite", "Dériver au point imposé", (t, a) => { const [p, k, q] = m(t, /dérivable en \$(\d+)\$, avec \$f\(\d+\)=(-?\d+)\$ et \$f'\(\d+\)=(-?\d+)\$/).map(Number), e = m(t, /limite de \$(.*?)\$ quand/)[0], F = lisF(e), f = x => k + q * (x - p) + .7 * (x - p) ** 2; return Math.abs(F({ f, h: 1e-5, x: p + 1e-5, n: 1e5 }) - +a.valeur) > 1e-2; });
chaque("derivabilite", "Raccorder sans angle", (t, a) => { const [A, , c] = cases(t), [p, q] = rep(a), f = x => A({ x }); return Math.abs(f(c - 1e-9) - (p * c + q)) > 1e-6 || Math.abs((f(c - 1e-6) - f(c - 2e-6)) / 1e-6 - p) > 1e-3; });
chaque("derivabilite", "Dériver une réciproque", (t, a) => { const f = laF(t), y = +m(t, /\(f\^\{-1\}\)'\((-?\d+)\)/)[0]; let u = /\\ln/.test(t) ? 1e-9 : -9, v = 9; for (let k = 0; k < 200; k++) { const c = (u + v) / 2; if (f(c) < y) u = c; else v = c; } return !proche(1 / der(f, u, 1e-4), val(a.valeur), 1e-6); });
const enZero = f => x => x === 0 ? (isFinite(f(0)) ? f(0) : 0) : f(x), taux = f => t => (f(t) - f(0)) / t;
chaque("derivabilite", "Dérivable en zéro, ou pas ?", (t, a) => coches(a, c => stable(taux(enZero(enX(m(c, /\\mapsto ?(.*)\$/)[0]))), 0, 5)));
// 6.6
chaque("rolle", "Trouver le point $c$", (t, a) => { const f = laF(t), [A, B] = m(t, /entre \$(\d+)\$ et \$(\d+)\$/).map(Number), c = val(a.valeur); return !(c > A && c < B) || !proche(der(f, c, 1e-3), (f(B) - f(A)) / (B - A), 1e-7); });
chaque("rolle", "Rolle s'applique-t-il ?", (t, a) => {
  const f = laF(t), { a: A, b: B } = dIntervalle(t); if (!proche(f(A), f(B), 1e-9)) return a.valeur !== 3; const P = [(A + B) / 2]; for (let k = Math.ceil(A); k <= B; k++) P.push(k); let r = 0;
  for (const p of P) { const l = []; if (p > A) l.push(f(p - 1e-9)); if (p < B) l.push(f(p + 1e-9)); if (l.some(y => !isFinite(y) || Math.abs(y) > 1e6 || Math.abs(y - f(p)) > .01)) { r = 1; break; } if (p > A && p < B && Math.abs((f(p + 1e-6) - f(p)) - (f(p) - f(p - 1e-6))) > 1e-8) r = 2; } return a.valeur !== r;
});
chaque("rolle", "Un radar de tronçon", (t, a) => { const [d, min] = m(t, /parcourt \$(.*?)\$ km .* en \$(\d+)\$ minutes/).map(val); return !proche(d / (min / 60), +a.valeur); });
chaque("rolle", "Points critiques et extremums", (t, a) => { const f = enX(m(t, /f'\(x\)=(.*?)\$/)[0]); let n = 0; for (let k = -6; k <= 6; k++) if (Math.sign(f(k - .5)) !== Math.sign(f(k + .5))) n++; return n !== +a.valeur; });
chaque("rolle", "Au plus combien de zéros ?", (t, a) => { let x, v; if (x = t.match(/s'annule exactement \$(\d+)\$/)) v = +x[1] + 1; else if (x = t.match(/dérivable \$(\d+)\$ fois/)) v = +x[1]; else if (x = t.match(/degré \$(\d+)\$ qui a .* \$P('+)\$/)) v = +x[1] - x[2].length; else v = +m(t, /polynôme de degré \$(\d+)\$/)[0] + 1; return v !== +a.valeur; });
chaque("rolle", "Encadrer une valeur", (t, a) => { const [p, y, u, v, q] = m(t, /\$f\((-?\d+)\)=(-?\d+)\$ et \$(-?\d+)\\leqslant f'\(x\)\\leqslant(-?\d+)\$.*sûrement \$f\((-?\d+)\)\$/).map(Number), l = [y + u * (q - p), y + v * (q - p)].sort((x, y) => x - y); return l[0] !== w(a.valeur.a) || l[1] !== w(a.valeur.b); });
chaque("rolle", "À quelle fonction appliquer Rolle ?", (t, a) => {
  const [G, D] = m(t, /\$((?:c)?f'\(c\))=(.*?)\$/).map(e => lisF(e.replace(/f'\(c\)/g, "p").replace(/f\(c\)/g, "q"))), Fs = [x => Math.sin(3 * x) + .4 * x * x, x => Math.exp(-x) - 2 * x + .3, x => 1 / (1 + x) - x ** 3 / 9, x => 2 * x - 5, x => .1 + x ** 4 / 7, x => 1.1 * x * x, x => .9 * x * x, x => 1.5 * x];
  const ok = a.choix.map(c => { const g = lisF(c.replace("$g(x)=", "").slice(0, -1)); return Fs.every(f => [.21, .47, .83].map(x => /\[1/.test(t) ? 1 + x : x).every(x => { const v = { c: x, p: der(f, x), q: f(x) }, e = G(v) - D(v), d = der(u => g({ x: u, f }), x); return Math.abs(e) < 1e-3 || Math.sign(e) === Math.sign(d); })); }); return ok.filter(Boolean).length !== 1 || !ok[a.valeur];
});
// 6.7
const supDer = (f, I) => Math.max(...grille(I).map(x => Math.abs(der(f, x === I.a ? x + 1e-7 : x, 1e-6 * Math.max(.1, Math.abs(x))))).filter(isFinite));
chaque("lipschitz", "La meilleure constante", (t, a) => !proche(supDer(laF(t), dIntervalle(t)), val(a.valeur), 1e-3));
chaque("lipschitz", "Majorer un petit écart", (t, a) => { const I = dIntervalle(t); return !proche(supDer(laF(t), I) * (I.b - I.a), val(a.valeur), 1e-3); });
chaque("lipschitz", "Erreur garantie", (t, a) => { const [K] = m(t, /\|f'\|\\leqslant(.*?)\$/).map(val), d = +m(t, /\|u_0-\\ell\|\\leqslant(\d+)/)[0], n = +m(t, /\|u_\{(\d+)\}/)[0]; let e = d; for (let k = 0; k < n; k++) e *= K; return !proche(e, val(a.valeur)); });
chaque("lipschitz", "Lipschitzienne ou pas ?", (t, a) => coches(a, c => { const f = enX(m(c, /\\mapsto ?(.*?)\$/)[0]), I = dIntervalle(c), l = grille(I, 500); if (I.ao) l.push(...[-12, -10, -8].map(k => I.a + 10 ** k)); if (I.a === 0 && !I.ao) l.push(1e-10); if (I.b === INF) l.push(1e6, 1e6 + 1, 600, 601); l.sort((x, y) => x - y); let K = 0; for (let i = 1; i < l.length; i++) if (l[i] > l[i - 1]) K = Math.max(K, Math.abs((f(l[i]) - f(l[i - 1])) / (l[i] - l[i - 1]))); return K < 50; }));
chaque("lipschitz", "Combiner deux fonctions lipschitziennes", (t, a) => { const [K, L] = m(t, /\$f\$ est \$(\d+)\$.*\$g\$ est \$(\d+)\$/).map(Number), e = m(t, /garantie pour \$(.*?)\$ \?/)[0]; let M = 0; for (const s of [1, -1]) for (const u of [1, -1]) { const f = x => s * K * x, g = x => u * L * x; let F; if (e === "f\\circ g") F = x => f(g(x)); else if (/mapsto/.test(e)) { const G = lisF(e.replace(/x\\mapsto ?/, "")); F = x => G({ x, f, g }); } else { const G = lisF(e); F = x => G({ f: f(x), g: g(x) }); } M = Math.max(M, Math.abs(F(1) - F(0))); } return M !== +a.valeur; });
chaque("lipschitz", "Attirée ou repoussée ?", (t, a) => { const f = laF(t), l = val(m(t, /\$\\ell=(.*?)\$/)[0]), e = 1e-5, d = f(l + e) - l; return !proche(f(l), l, 1e-9) || a.valeur !== (Math.abs(d) < e ? (d > 0 ? 0 : 1) : d > 0 ? 2 : 3); });
chaque("lipschitz", "Assez d'étapes", (t, a) => { const K = supDer(laF(t), { a: -INF, b: INF }), p = +m(t, /10\^\{-(\d+)\}/)[0], k = Math.round(1 / K); if (!proche(1 / K, k, 1e-3)) return "constante " + K; let n = 0; while (BigInt(k) ** BigInt(n) < 10n ** BigInt(p)) n++; return n !== +a.valeur; });
// 6.8
const fac = n => n < 2 ? 1 : n * fac(n - 1);
chaque("classe-ck", "Un coefficient de la formule de Leibniz", (t, a) => { const [n, k] = m(t, /\(fg\)\^\{\((\d+)\)\}.*f\^\{\((\d+)\)\}g/).map(Number); let l = [1]; for (let i = 0; i < n; i++) { const s = Array(l.length + 1).fill(0); l.forEach((c, j) => { s[j] += c; s[j + 1] += c; }); l = s; } return l[k] !== +a.valeur; });
chaque("classe-ck", T`Une dérivée $n$-ième en zéro`, (t, a) => { const n = +m(t, /f\^\{\((\d+)\)\}/)[0], e = m(t, LA)[0]; let x, v; if (x = e.match(/^x\^(\d)e\^(?:\{(-?\d*)x\}|x)$/)) { const p = +x[1], b = x[2] === undefined || x[2] === "" ? 1 : x[2] === "-" ? -1 : +x[2]; v = fac(n) * b ** (n - p) / fac(n - p); } else { const j = n - 1; v = (/cos/.test(e) ? j % 2 === 0 : j % 2 === 1) ? n * (Math.floor(j / 2) % 2 ? -1 : 1) : 0; } return Math.round(v) !== +a.valeur; });
chaque("classe-ck", "Un polynôme fois une exponentielle", (t, a) => { const n = +m(t, /f\^\{\((\d+)\)\}/)[0], P = enX(m(t, /mapsto(.*?)e\^x\$/)[0]), c0 = P(0), c2 = (P(1) + P(-1)) / 2 - c0, c1 = P(1) - c0 - c2; let l = [c0, c1, c2]; for (let k = 0; k < n; k++) l = [l[0] + l[1], l[1] + 2 * l[2], l[2]]; const f = enX(a.valeur); return [-1, .4, 2].some(x => !proche(f(x), (l[0] + l[1] * x + l[2] * x * x) * Math.exp(x))); });
chaque("classe-ck", "Jusqu'à quel ordre ?", (t, a) => { let f, c = 0; if (/cases/.test(t)) { const A = enX(m(t, /cases\}(.*?) &/)[0]); f = x => x >= 0 ? A(x) : 0; } else { const e = m(t, /f\(x\)=(.*?)\$/)[0]; f = enX(e); const x = e.match(/^\|x([+-]\d+)\|/); c = x ? -+x[1] : 0; } const d = f(c + 1), n = Math.round(Math.log2(f(c + 2) / d)), g = f(c - 1) / (n % 2 ? -1 : 1); return proche(d, g) ? "polynôme" : n - 1 !== +a.valeur; });
chaque("classe-ck", T`Un raccord de classe $C^2$`, (t, a) => { const A = enX(m(t, /cases\}(.*?) &/)[0]), [p, q, r] = rep(a); return !proche(A(0), r) || !proche(der(A, 0), q, 1e-6) || !proche(der2(A, 0), 2 * p, 1e-5); });
chaque("classe-ck", "Vers quoi tend la dérivée ?", (t, a) => { const f = laF(t), v = lim(a), d = x => der(f, x, x * 1e-3); if (isFinite(v)) return [1e-3, 1e-5, 1e-7, 1e-9].map(d).some(y => Math.abs(y - v) < 2e-3) ? "" : [1e-3, 1e-7].map(d).join(); return d(1e-200) * Math.sign(v) > 100 ? "" : "pas infinie"; });
chaque("classe-ck", "De quelle régularité ?", (t, a) => { const f = enZero(laF(t)), d = x => der(f, x, Math.abs(x) * 1e-4); let r; if (!stable(taux(f), 0, 5) || Math.abs(f(1e-9) - f(0)) > .01) r = 0; else if (!stable(d, 0, 5)) r = 1; else { const l = [1e-2, -1e-2, 1e-4, -1e-4].map(x => (d(x) - taux(f)(1e-9)) / x); r = Math.max(...l) - Math.min(...l) > .2 ? 2 : 3; } if (f(0) !== +m(t, /avec \$f\(0\)=(\d)/)[0]) return "valeur en 0"; return r !== a.valeur && `trouvé ${r}`; });
// 6.9
const dansI = I => { const A = isFinite(I.a) ? I.a : isFinite(I.b) ? I.b - 9 : -9, B = isFinite(I.b) ? I.b : A + 18; return A + (B - A) * (.002 + .996 * tirage()); };
chaque("convexite", "Convexe, concave ou ni l'un ni l'autre ?", (t, a) => { const f = laF(t), I = dIntervalle(t); let c = 0, d = 0; for (let k = 0; k < 400; k++) { const x = dansI(I), y = dansI(I), l = tirage(), e = f((1 - l) * x + l * y) - (1 - l) * f(x) - l * f(y), z = 1e-9 * (1 + Math.abs(f(x)) + Math.abs(f(y))); if (e < -z) c++; if (e > z) d++; } return a.valeur !== (c && d ? 2 : c ? 0 : 1); });
chaque("convexite", "Entre deux nombres", (t, a) => { const [z, x, y] = m(t, /tel que \$(-?\d+)=\(1-\\lambda\)\\times\(?(-?\d+)\)?\+\\lambda\\times\(?(-?\d+)\)?\$/).map(Number), l = val(a.valeur); return l < 0 || l > 1 || !proche((1 - l) * x + l * y, z); });
chaque("convexite", "Où est-elle convexe ?", (t, a) => { const f = laF(t), s = /est convexe/.test(t) ? 1 : -1, A = w(a.valeur.a), B = w(a.valeur.b), d = x => s * der2(f, x, 1e-3); return [.05, .4, 1].some(h => (isFinite(A) && (d(A + h) <= 0 || d(A - h) >= 0)) || (isFinite(B) && (d(B - h) <= 0 || d(B + h) >= 0))) || (isFinite(A) && a.valeur.ao) || (isFinite(B) && a.valeur.bo); });
const affineOk = g => [.7, 1.9, 5].every(x => proche(g(x), g(0) + x * (g(1) - g(0)), 1e-9));
chaque("convexite", "Au-dessus de sa tangente", (t, a) => { const f = laF(t), g = enX(a.valeur), p = +m(t, /g\((\d+)\)=f/)[0], s = /f\(x\)\\geqslant/.test(t) ? 1 : -1; return !affineOk(g) || !proche(f(p), g(p)) || [.01, .3, .9, 1.7, 3, 6, 30].some(x => s * (f(x) - g(x)) < -1e-9 * (1 + Math.abs(f(x)))); });
chaque("convexite", "Sous sa corde", (t, a) => { const f = laF(t), g = enX(a.valeur), I = dIntervalle(t), s = /f\(x\)\\leqslant/.test(t) ? 1 : -1; return !affineOk(g) || !proche(f(I.a), g(I.a)) || !proche(f(I.b), g(I.b)) || [.1, .5, .8].some(k => { const x = I.a + k * (I.b - I.a); return s * (g(x) - f(x)) <= 0; }); });
chaque("convexite", "Dans quel sens ?", (t, a) => { const [G, D] = m(t, /ordre, \$(.*?)\$ et \$(.*?)\$\./).map(lisF), pos = /\]0/.test(t); let c = 0, d = 0; for (let k = 0; k < 200; k++) { const v = { a: pos ? 9 * tirage() + .01 : 10 * tirage() - 5, b: pos ? 9 * tirage() + .01 : 10 * tirage() - 5 }, e = G(v) - D(v); if (e < -1e-9) c++; if (e > 1e-9) d++; } return a.valeur !== (c && d ? 2 : c ? 0 : 1); });
chaque("convexite", "Avec l'inégalité de Jensen", (t, a) => { const [n, s] = m(t, /x_\{(\d+)\}\$ sont .* est \$(\d+)\$/).map(Number), F = /frac/.test(t) ? x => 1 / x : /sqrt/.test(t) ? Math.sqrt : /\^2/.test(t) ? x => x * x : Math.exp, som = l => l.reduce((u, x) => u + F(x), 0), v = val(a.valeur), sg = /minimum/.test(t) ? 1 : -1; if (!proche(som(Array(n).fill(s / n)), v)) return "valeur au centre"; for (let k = 0; k < 20; k++) { const l = Array.from({ length: n }, () => .05 + tirage()), q = s / l.reduce((x, y) => x + y); if (sg * (som(l.map(x => x * q)) - v) < -1e-9) return "dépassé"; } return ""; });

/* ---------- Résultats des fiches, des exercices à rédiger et du problème ---------- */
const dit = (nom, ok) => { faits++; if (!ok) { ko++; console.log("ÉCART", nom); } }, somme = (a, b, f) => { let s = 0; for (let k = a; k <= b; k++) s += f(k); return s; };
dit("cos x puissance 1/x²", proche(Math.cos(1e-3) ** 1e6, Math.exp(-.5), 1e-5)); { let u = 1; for (let k = 0; k < 43; k++) u = Math.cos(u); dit("cos x = x", Math.abs(Math.cos(u) - u) < 1e-6 && .85 ** 43 <= 1e-3 && .85 ** 42 > 1e-3 && Math.sin(1) < .85); }
{ let p = 1; for (let k = 1; k < 30; k++) p *= Math.cos(1.2 / 2 ** k); dit("produit de cosinus", proche(p, Math.sin(1.2) / 1.2)); }
{ const f = x => x * Math.floor(1 / x); dit("x fois partie entière de 1/x", [1, 2, 5].every(n => Math.abs(f(1 / n - 1e-9) - 1) < 1e-6 && Math.abs(f(1 / n + 1e-9) - (n - 1) / n) < 1e-6) && f(3) === 0); }
{ const n = 4000; dit("somme de taux", Math.abs(somme(1, n, k => Math.sin(k / n / n)) - .5) < 1e-3 && Math.abs(Math.exp(somme(1, n, k => Math.log1p(k / n / n))) - Math.sqrt(Math.E)) < 1e-3); }
{ const u = n => somme(1, n, k => 1 / k) - Math.log(n); dit("constante d'Euler", Math.abs(u(1e6) - .577) < 1e-3 && u(10) > u(11)); }
{ let l = .5; for (let k = 0; k < 90; k++) l = Math.cos(l) / 2; const e = n => { let u = 0; for (let k = 0; k < n; k++) u = Math.cos(u) / 2; return Math.abs(u - l); }; dit("demi-cosinus", l > 0 && l < .5 && [0, 1, 5, 9].every(n => e(n) <= 2 ** -(2 * n + 1)) && e(10) < 1e-6 && Math.sin(.5) / 2 <= .25 && 2 ** 21 > 1e6); }
dit("carrés des binomiaux", [0, 1, 4, 7].every(n => somme(0, n, k => (fac(n) / fac(k) / fac(n - k)) ** 2) === fac(2 * n) / fac(n) ** 2));
{ const p = 3, q = 1.5; dit("Young", [[1, 2], [3, .4], [.2, 7]].every(([a, b]) => a * b <= a ** p / p + b ** q / q + 1e-12 && a * b <= .7 * a * a / 2 + b * b / 1.4 + 1e-12)); }
{ let a = 0, b = 0; for (let k = 0; k < 5000; k++) { const x = tirage() * Math.PI, y = tirage() * (Math.PI - x), z = Math.PI - x - y; a = Math.max(a, Math.sin(x) + Math.sin(y) + Math.sin(z)); b = Math.max(b, Math.sin(x) * Math.sin(y) * Math.sin(z)); } dit("angles d'un triangle", a <= 1.5 * Math.sqrt(3) && a > 2.58 && b <= 3 * Math.sqrt(3) / 8 && b > .64); }
{ const d = t => 11 * t + 3 * Math.sin(Math.PI * t / 2) ** 2, c = val(PB[0].parties[1].questions[2].attendu.valeur); dit("course", proche(d(3), 36) && [0, .3, 1].every(t => proche(d(t + 2) - d(t), 22)) && [0, .5, 1.7].every(t => proche(d(t + 1) - d(t), 11 + 3 * Math.cos(Math.PI * t))) && proche(d(c + 1) - d(c), 12) && Math.abs(c * 60 - 23) < 1 && [...Array(300).keys()].every(k => der(d, k / 100) > 0)); }
const RELUS = /^Vrai ou faux|^Une démonstration à remettre|^Quel théorème appliquer|^Choisir la fonction auxiliaire/, relus = Object.entries(E).flatMap(([id, e]) => e.exos.filter(x => !faitsNoms.has(id + x.nom)).map(x => x.nom)), oublis = relus.filter(n => !RELUS.test(n));
if (oublis.length) { ko++; console.log("Exercices non contrôlés :", oublis.join(", ")); }
console.log(ko ? `\n${ko} écart(s).` : `Chapitre 6 : ${faits} calculs refaits, aucun écart. ${relus.length} séries sont relues, pas recalculées (vrai ou faux, démonstrations à ordonner, choix d'un théorème).`);
process.exitCode = ko ? 1 : 0;
