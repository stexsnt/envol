/* Contrôle indépendant de la passerelle (chapitre 0) : on lit l'énoncé, on le compile, puis on mesure. Dérivées par taux d'accroissement, intégrales par la
   méthode de Simpson, équations résolues par balayage d'un intervalle, inéquations et implications essayées sur une grille. Usage : node tests/numerique-ete.js 100 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB, COURS } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "cours-ete.js", "exos-ete.js", "problemes-ete.js"].map(src).join("\n") + ";return{Alea,E:EXOS_ETE,PB:PROBLEMES_ETE,COURS:COURS_ETE}")();
const N = +process.argv[2] || 100; let ko = 0, faits = 0; const faitsNoms = new Set();
const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };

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
    if (/^[a-zX]$/.test(t)) return e => { if (e[t] === undefined) throw Error("variable " + t + " dans " + s); return e[t]; };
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
const num = s => C(String(s).replace(/^(-?\d+)\/(\d+)$/, "\\frac{$1}{$2}"))({}), suite = (s, env = {}) => { const f = C(s); return n => f({ ...env, n }); };
const eg = (a, v, e) => proche(num(a.valeur), v, e) ? "" : "trouvé " + v, egL = (a, L) => { const l = String(a.valeur).split(";").map(num); return l.length === L.length && l.every((x, i) => proche(x, L[i])) ? "" : "trouvé " + L.join(";"); };
const choisi = a => a.choix[+a.valeur];

const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; try { r = f(q.enonce.replace(/(\d)\\,(?=\d{3}(?!\d))/g, "$1"), q.attendu, q); } catch (x) { r = x.message; } if (r) { ko++; console.log("ECART", id, nom, k, r, "| attendu", JSON.stringify(q.attendu.valeur), "|", q.enonce.slice(0, 260)); return; } } };
const cochees = (id, nom, juge) => chaque(id, nom, (t, a) => { const l = a.choix.map((c, i) => juge(c, t) ? i : -1).filter(i => i >= 0).join(";"); return l === String(a.valeur) ? "" : "trouvé " + l; });

/* ---------- Mesures ---------- */
const der = (g, t, h = 1e-3) => (8 * (g(t + h) - g(t - h)) - (g(t + 2 * h) - g(t - 2 * h))) / 12 / h;
const integ = (g, a, b, n = 4000) => { const h = (b - a) / n; let s = g(a) + g(b); for (let k = 1; k < n; k++) s += g(a + k * h) * (k % 2 ? 4 : 2); return s * h / 3; };
const f1 = (s, l = "x") => { const f = C(s); return x => f({ [l]: x }); }, val = a => String(a.valeur).split(";").map(num), tri = l => [...l].sort((a, b) => a - b);
const memes = (l, L, e = 1e-6) => { const p = tri(l), q = tri(L); return p.length === q.length && p.every((x, i) => Math.abs(x - q[i]) < e * (1 + Math.abs(x))) ? "" : "trouvé " + q.join(" ; "); };
/* Zéros d'une fonction sur [a ; b], doubles compris. */
const zeros = (f, a, b, n = 24000) => { const L = [], h = (b - a) / n, g = x => { const y = f(x); return R(y) && isFinite(y) ? y : NaN; }, mets = x => { if (!L.some(y => Math.abs(x - y) < 1e-5)) L.push(x); }; let p = g(a); if (p === 0) mets(a);
  for (let k = 1; k <= n; k++) { const x = a + k * h, y = g(x); if (Math.abs(y) < 1e-13) mets(x); else if (p * y < 0 && Math.abs(p) > 1e-13) { let u = x - h, v = x; for (let i = 0; i < 60; i++) { const w = (u + v) / 2; if (g(u) * g(w) <= 0) v = w; else u = w; } if (Math.abs(g(u)) < 1e-3) mets((u + v) / 2); } else if (k > 1 && Math.abs(p) < Math.abs(g(x - 2 * h)) && Math.abs(p) <= Math.abs(y)) { let u = x - 2 * h, v = x; for (let i = 0; i < 90; i++) { const w1 = u + (v - u) / 3, w2 = v - (v - u) / 3; if (Math.abs(g(w1)) < Math.abs(g(w2))) v = w2; else u = w1; } if (Math.abs(g((u + v) / 2)) < 1e-10) mets((u + v) / 2); } p = y; } return L; };
const eqn = s => { const [u, v] = s.split("=").map(x => f1(x)); return x => u(x) - v(x); };
const memeFn = (a, G, P) => { const f = f1(a.valeur, a.lettre || "x"); for (const x of P || a.points || [-2.3, -1.1, .4, 1.7, 3.2]) if (!proche(f(x), G(x), 1e-6)) return `en ${x} : ${f(x)} et ${G(x)}`; return ""; };
const borne = x => typeof x === "number" ? x : x.n / x.d;
const inter = (a, bon) => { const v = a.valeur, A = borne(v.a), B = borne(v.b), dans = x => (v.ao ? x > A : x >= A) && (v.bo ? x < B : x <= B), P = [A, B].filter(Number.isFinite).flatMap(x => [x - 40, x - 1, x - .01, x, x + .01, x + 1, x + 40]), r = P.find(x => dans(x) !== bon(x)); return r === undefined ? "" : "désaccord en " + r; };
/* Une condition « u < v », « u = v », « … ou … » sur x. */
const cond = c => { const s = c.replace(/\$/g, "").trim(); if (/ ou /.test(s)) { const L = s.split(" ou ").map(cond); return e => L.some(f => f(e)); } const p = s.split(/(<|>|\\leqslant|\\geqslant|\\neq|=)/), F = p.map((u, i) => i % 2 ? u : C(u)); return e => { for (let i = 1; i < p.length; i += 2) { const u = F[i - 1](e), v = F[i + 1](e), z = Math.abs(u - v) < 1e-9, o = p[i]; if (!R(u) || !R(v) || !isFinite(u) || !isFinite(v)) return false; if (!(o === "<" ? u < v && !z : o === ">" ? u > v && !z : o === "=" ? z : o === "\\neq" ? !z : o === "\\leqslant" ? u < v || z : u > v || z)) return false; } return true; }; };
const dans = (t, re) => m(t, re)[0], solution = t => dans(t, /Résous \$(.*?)\$/), cle = (nom, id, table) => chaque(id, nom, (t, a) => { const l = table.filter(([u]) => t.includes(u)); return l.length !== 1 ? `${l.length} lignes de la seconde liste` : choisi(a).includes(l[0][1]) ? "" : l[0][1]; });

/* 0.1 */
chaque("ete-calcul", "Fractions à étages", (t, a) => eg(a, num(dans(t, /Calcule \$(.*?)\$ et/))));
chaque("ete-calcul", "Une seule puissance", (t, a) => { const [e, b] = m(t, /que \$(.*)=(\d+)\^n\$/); return eg(a, Math.log(num(e)) / Math.log(+b)); });
chaque("ete-calcul", "Un produit avec une racine", (t, a) => { const [e, c] = m(t, /écrit \$(.*?)=p\+q\\sqrt\{(\d+)\}\$/), [p, q] = val(a); return Number.isInteger(p) && Number.isInteger(q) && proche(num(e), p + q * Math.sqrt(c)) ? "" : "égalité fausse"; });
chaque("ete-calcul", "Chasser la racine du dénominateur", (t, a) => { const [e, c] = m(t, /écrit \$(.*?)=a\+b\\sqrt\{(\d+)\}\$/), [p, q] = val(a); return Number.isInteger(p) && Number.isInteger(q) && proche(num(e), p + q * Math.sqrt(c)) ? "" : "égalité fausse"; });
chaque("ete-calcul", "Une racine sous une racine", (t, a) => { const [e, c] = m(t, /que \$(.*?)=a\+b\\sqrt\{(\d+)\}\$/), [p, q] = val(a); return proche(num(e), p + q * Math.sqrt(c)) ? "" : "égalité fausse"; });
chaque("ete-calcul", "Comparer sans calculatrice", (t, a) => { const [x, y] = m(t, /A=(.*?)\$ et \$B=(.*?)\$/).map(num), r = Math.abs(x - y) < 1e-12 ? "=" : x < y ? "<" : ">"; return choisi(a) === `$A${r}B$` ? "" : r; });
chaque("ete-calcul", "Écriture scientifique", (t, a) => { const [e, b] = m(t, /écrit \$(.*)=([\d{},]+)\\times10\^n\$/); return eg(a, Math.log10(num(e) / num(b)), 1e-9); });

/* 0.2 */
chaque("ete-algebre", "Développer une différence de carrés", (t, a) => memeFn(a, f1(dans(t, /réduis \$(.*?)\$/))));
chaque("ete-algebre", "Un facteur commun", (t, a) => memeFn(a, f1(dans(t, /Factorise \$(.*?)\$/))));
chaque("ete-algebre", "Forme canonique", (t, a) => (a.valeur.match(/x/g).length === 1 ? "" : "x apparaît deux fois") || memeFn(a, f1(dans(t, /Mets \$(.*?)\$/))));
chaque("ete-algebre", "Deux nombres, leur somme, leur produit", (t, a) => { const [s, p] = m(t, /somme est \$(-?\d+)\$ et le produit \$(-?\d+)\$/).map(Number); return memes(val(a), zeros(x => x * x - s * x + p, -20, 20)); });
chaque("ete-algebre", "Avec un cube", (t, a) => { const [u, v] = m(t, /écrit \$(.*?)=(\(.*?\))\\times Q/).map(s => f1(s)); return memeFn(a, x => u(x) / v(x)); });
chaque("ete-algebre", "Simplifier une fraction", (t, a) => { const [u, v] = m(t, /fraction \$(.*?)\$ est égale à \$\\frac\{(.*?)\}\{D/).map(s => f1(s)), D = f1(a.valeur); return [-9.3, -.4, .7, 8.1].every(x => proche(u(x), v(x) / D(x), 1e-7)) ? "" : "égalité fausse"; });
chaque("ete-algebre", "Une racine évidente", (t, a) => memes(val(a), zeros(eqn(solution(t)), -12, 12)));
chaque("ete-algebre", "Séparer une fraction", (t, a) => { const [u, v] = m(t, /\$(\\frac\{[^=]*?)=(.*?)\$\. Donne/).map(C), [p, q] = val(a); return [-9.3, -.4, .7, 8.1].every(x => proche(u({ x }), v({ x, a: p, b: q }), 1e-7)) ? "" : "égalité fausse"; });

/* 0.3 */
chaque("ete-equations", "Où l'expression a-t-elle un sens ?", (t, a) => { const f = f1(dans(t, /expression \$(.*?)\$ est/)); return inter(a, x => { try { const y = f(x); return R(y) && isFinite(y); } catch (e) { return false; } }); });
for (const [id, n] of [["ete-equations", "Ne pas perdre de solution"], ["ete-equations", "Une valeur interdite"], ["ete-equations", "Une équation avec une racine"], ["ete-exp-ln", "Une équation avec des logarithmes"], ["ete-exp-ln", "Poser $X=e^x$"], ["ete-exp-ln", "Une équation avec une exponentielle"]]) chaque(id, n, (t, a) => memes(val(a), zeros(eqn(solution(t)), /e\^/.test(solution(t)) ? -6 : -20, /e\^/.test(solution(t)) ? 6 : 20)));
chaque("ete-equations", "Signe d'un trinôme", (t, a) => { const c = cond(solution(t)); return inter(a, x => c({ x })); });
chaque("ete-equations", "Une inéquation avec un inverse", (t, a) => { const c = cond(solution(t)); return inter(a, x => c({ x })); });
chaque("ete-equations", "Selon la valeur d'un paramètre", (t, a) => { const e = dans(t, /\$(x\^2[^$]*)\$/), f = C(e.replace(/(=0|\\geqslant0)$/, "")); return inter(a, M => { let lo = Infinity; const c = [f({ x: 1, m: M }), f({ x: 0, m: M }), f({ x: -1, m: M })], B = (c[0] - c[2]) / 2, xm = -B / 2; lo = f({ x: xm, m: M }); return /aucune solution/.test(t) ? lo > 1e-9 : /deux solutions/.test(t) ? lo < -1e-9 : lo > -1e-9; }); });

/* 0.4 */
chaque("ete-exp-ln", "Une seule exponentielle", (t, a) => eg(a, Math.log(num(dans(t, /que \$(.*)=e\^n\$/)))));
chaque("ete-exp-ln", "Calculer sans calculatrice", (t, a) => eg(a, num(dans(t, /Calcule \$(.*?)\$/))));
chaque("ete-exp-ln", "À partir de quel rang ?", (t, a) => { const [q, u] = m(t, /que \$(.*?)\^n<(.*?)\$/).map(num); let n = 0, p = 1; while (!(p < u)) { p *= q; n++; } return eg(a, n); });
const enPoint = p => p === "+\\infty" ? [30, 60, 120, 400] : p === "-\\infty" ? [-30, -60, -120, -400] : p === "0^+" ? [1e-3, 1e-5, 1e-7, 1e-9] : [1e-2, 1e-3, 1e-4];
const limite = (id, nom) => chaque(id, nom, (t, a) => { const [e, p] = m(t, /limite de \$(.*?)\$ quand \$x\$ tend vers \$(.*?)\$/), f = f1(e), L = enPoint(p).map(f), v = L[L.length - 1], u = L[L.length - 2]; const w = a.valeur; return w === "+\\infty" ? (v > 50 && v > u ? "" : "mesuré " + v) : w === "-\\infty" ? (v < -50 && v < u ? "" : "mesuré " + v) : Math.abs(v - num(w)) < .03 && Math.abs(v - num(w)) <= Math.abs(L[0] - num(w)) + 1e-9 ? "" : "mesuré " + v; });
limite("ete-exp-ln", "Croissances comparées"); limite("ete-trigo", "Une limite avec un sinus ou un cosinus");
chaque("ete-exp-ln", "Une inéquation avec un logarithme", (t, a) => { const c = cond(solution(t)); return inter(a, x => c({ x })); });

/* 0.5 */
for (const [id, n] of [["ete-derivation", "Dériver un produit ou un quotient"], ["ete-derivation", "Reconnaître la fonction intérieure"], ["ete-trigo", "Dériver avec un cosinus ou un sinus"]]) chaque(id, n, (t, a) => { const f = f1(dans(t, /Dérive \$f\(x\)=(.*?)\$/)); return memeFn(a, x => der(f, x)); });
chaque("ete-derivation", "Équation d'une tangente", (t, a) => { const f = f1(dans(t, /Soit \$f\(x\)=(.*?)\$/)), x0 = +dans(t, /abscisse \$(-?\d+)\$/), p = der(f, x0); return memeFn(a, x => p * (x - x0) + f(x0)); });
chaque("ete-derivation", "Sur quel intervalle ?", (t, a) => { const f = f1(dans(t, /f:x\\mapsto ?(.*?)\$/)), s = /décroissante/.test(t) ? -1 : 1, v = a.valeur, A = borne(v.a), B = borne(v.b), d = x => s * der(f, x, 1e-4), I = Number.isFinite(A) ? [A + .02, (Number.isFinite(B) ? (A + B) / 2 : A + 5), Number.isFinite(B) ? B - .02 : A + 30] : [B - 8, B - 1, B - .02]; if (I.some(x => d(x) < -1e-9)) return "mauvais signe à l'intérieur"; for (const x of [Number.isFinite(A) ? A - .05 : null, Number.isFinite(B) ? B + .05 : null]) if (x !== null && isFinite(f(x)) && d(x) > 0) return "intervalle trop petit"; return (Number.isFinite(A) && isFinite(f(A)) && v.ao) || (Number.isFinite(B) && isFinite(f(B)) && v.bo) ? "crochet" : ""; });
chaque("ete-derivation", "La plus petite valeur", (t, a) => { const [e, D] = m(t, /f:x\\mapsto ?(.*?)\$ sur \$(.*?)\$/), f = f1(e); let b = Infinity; for (let k = 1; k <= 60000; k++) { const x = D.includes("0") ? k / 4000 : -8 + k / 4000; b = Math.min(b, f(x)); } return Math.abs(b - num(a.valeur)) < 1e-6 ? "" : "mesuré " + b; });
chaque("ete-derivation", "Compter les solutions", (t, a) => eg(a, zeros(eqn(dans(t, /équation \$(.*?)\$/)), -14.001, 14.3).length));
chaque("ete-derivation", "Retrouver une fonction", (t, a) => { const [e, y, d] = m(t, /f\(x\)=(.*?)\$.*?f\(0\)=(-?\d+)\$ et \$f'\(0\)=(-?\d+)\$/), [p, q] = val(a), F = C(e), f = x => F({ x, a: p, b: q }); return proche(f(0), +y) && proche(der(f, 0), +d, 1e-6) ? "" : "ne convient pas"; });
{ /* « Que dit la dérivée ? » : les phrases sont essayées sur quatre fonctions qui ont le bon tableau de variations. */
  const p = x => (1 - x) * (x - 4) ** 2 * Math.exp(-x * x / 20), G = x => integ(p, 1, x, 400), Z = [x => G(x), x => G(x) - 50, x => G(x) + 9, x => (x < 1 ? 5 * G(x) : G(x)), x => (x < 1 ? .001 * G(x) : G(x))];
  const PH = [["est le maximum", f => [-3, 0, 2, 4, 6].every(x => f(x) < f(1))], ["$f(2)>f(3)$", f => f(2) > f(3)], ["$f(0)<f(1)$", f => f(0) < f(1)], ["$f(5)<f(2)$", f => f(5) < f(2)], ["minimum local en $4$", f => f(4) < f(3.9) && f(4) < f(4.1)], ["$f(1)>0$", f => f(1) > 0], ["$f(0)<f(4)$", f => f(0) < f(4)], ["$-\\infty$", f => f(60) < f(12) - 1]];
  cochees("ete-derivation", "Que dit la dérivée ?", c => { const l = PH.filter(([u]) => c.includes(u)); if (l.length !== 1) throw Error("phrase non lue " + c); return Z.every(f => l[0][1](f)); }); }

/* 0.6 */
for (const n of ["Primitives usuelles", "Reconnaître une dérivée"]) chaque("ete-integration", n, (t, a) => { const f = f1(dans(t, /de \$f\(x\)=(.*?)\$/)), F = f1(a.valeur); return a.points.every(x => proche(der(F, x), f(x), 1e-6)) ? "" : "la dérivée n'est pas f"; });
for (const n of ["Calculer une intégrale", "Intégration par parties"]) chaque("ete-integration", n, (t, a) => { const e = dans(t, /Calcule \$(.*?)\$/).replace(/\\,\\mathrm\{d\}x$/, ""), [b0, b1, g] = m(e, /^\\int_(\d|\{-?\d+\})\^(\d|e|\{(?:[^{}]|\{[^{}]*\})*\})(.*)$/), f = f1(g); return eg(a, integ(f, num(b0.replace(/[{}]/g, "")), num(b1.replace(/^\{(.*)\}$/, "$1"))), 1e-7); });
chaque("ete-integration", "Une aire entre deux courbes", (t, a) => { const g = f1(dans(t, /et \$y=(.*?)\$/)), h = x => x * x - g(x), z = tri(zeros(h, -12, 12)); return z.length === 2 ? eg(a, integ(x => Math.abs(h(x)), ...z), 1e-6) : "points communs"; });
chaque("ete-integration", "Valeur moyenne", (t, a) => { const [e, b] = m(t, /f\(x\)=(.*?)\$ sur \$\[0\\,;\\,(\d+)\]/), f = f1(e); return eg(a, integ(f, 0, +b) / b, 1e-9); });
chaque("ete-integration", "Encadrer une intégrale", (t, a) => { const g = C(dans(t, /\\int_0\^1(.*?)\\,\\mathrm/)), vrai = c => [0, 1, 2, 5, 12, 40].every(n => { const v = integ(x => g({ x, n }), 0, 1, 2000), p = c.replace(/\$/g, "").split("\\leqslant").map(s => s.trim() === "I_n" ? v : C(s)({ n })); return p.every((u, i) => !i || p[i - 1] <= u + 1e-9); }), l = a.choix.map(vrai); return l[+a.valeur] && l.filter(Boolean).length === 1 ? "" : "encadrements vrais : " + l; });
chaque("ete-integration", "Une équation différentielle", (t, a) => { const [e, y0] = m(t, /y'=(.*?)\$ telle que \$f\(0\)=(-?\d+)\$/), G = C(e), f = f1(a.valeur); return proche(f(0), +y0) && [-1, -.3, .5, 1.1].every(x => proche(der(f, x), G({ y: f(x) }), 1e-6)) ? "" : "ne convient pas"; });

/* 0.7 */
chaque("ete-trigo", "Valeurs exactes", (t, a) => eg(a, num(dans(t, /exacte de \$(.*?)\$/))));
chaque("ete-trigo", "Lire les symétries du cercle", (t, a) => { const f = f1(dans(t, /réel \$x\$, \$(.*?)\$ est/)), l = a.choix.map(c => { const g = f1(c); return [.3, 1.2, 2.5, 4.4].every(x => proche(f(x), g(x))); }); return l[+a.valeur] && l.filter(Boolean).length === 1 ? "" : "égalités " + l; });
for (const n of ["Résoudre une équation", "Factoriser avant de résoudre", "Un trinôme en cosinus ou en sinus"]) chaque("ete-trigo", n, (t, a) => memes(val(a), zeros(eqn(solution(t)), 0, 2 * Math.PI - .003)));

/* 0.8 */
cochees("ete-logique", "Chercher un contre-exemple", (c, t) => {
  const p = dans(t, /La phrase \$(.*?)\$ est fausse/), v = Object.fromEntries(c.split(" et ").map(u => { const [k, w] = u.replace(/\$/g, "").split("="); return [k, num(w)]; })); if (/est premier/.test(p)) { const q = v.n * v.n + v.n + 5; for (let d = 2; d * d <= q; d++) if (q % d === 0) return true; return false; }
  const s = p.replace(/^\\forall.*?\\mathbb\{R\}(\^2)?,\\ /, "").replace(/^\((.*\\Rightarrow.*)\)$/, "$1").split("\\Rightarrow").map(cond); return s.length === 2 ? s[0](v) && !s[1](v) : !s[0](v); });
const grille = [...Array(1201)].map((_, k) => (k - 600) / 100).concat([Math.PI, -Math.PI]);
chaque("ete-logique", "Dans quel sens va la flèche ?", (t, a) => { const [P, Q] = m(t, /\$P\$ : « (.*?) »\. \$Q\$ : « (.*?) »/).map(cond), pq = grille.every(x => !P({ x }) || Q({ x })), qp = grille.every(x => !Q({ x }) || P({ x })), r = pq && qp ? "Leftrightarrow" : pq ? "$P\\Rightarrow" : qp ? "$Q\\Rightarrow" : "Aucune"; return choisi(a).includes(r) ? "" : r; });
chaque("ete-logique", "Quel ordre pour les quantificateurs ?", (t, a) => { const c = cond(dans(t, /termine par \$(.*?)\$/)), X = [-4, -2, -1, 0, 1, 2, 4], Y = [...new Set([...Array(81)].map((_, k) => (k - 40) / 2).concat(X.map(x => Math.cbrt(x)), X.map(x => Math.sqrt(Math.abs(x))), X.filter(x => x).map(x => 1 / x)))], ae = X.every(x => Y.some(y => c({ x, y }))), ea = Y.some(y => [...X, -9, 9, 30].every(x => c({ x, y }))), r = ae && ea ? "Les deux" : ae ? "Seulement $\\forall" : ea ? "Seulement $\\exists" : "Aucun"; return choisi(a).startsWith(r) ? "" : r; });
/* « De quoi dépend le résultat ? » : on change une lettre à la fois et on recalcule. */
{ const S0 = [["\\sum_{k=1}^{n}kx^k", { n: 3, x: 2 }, e => { let s = 0; for (let k = 1; k <= e.n; k++) s += k * e.x ** k; return s; }], ["\\int_0^xe^{-t}", { x: 1 }, e => integ(t => Math.exp(-t), 0, e.x)], ["\\int_a^bnx", { a: 1, b: 2, n: 3 }, e => integ(x => e.n * x ** (e.n - 1), e.a, e.b)], ["\\lim_{h", { f: 1, x: 2 }, e => der(e.f === 1 ? x => x * x * x : x => Math.sin(x), e.x)], ["\\sum_{i=1}", { p: 2, m: 5 }, e => { let s = 0; for (let i = 1; i <= e.p; i++) s += i * i + e.m; return s; }]];
  cochees("ete-logique", "De quoi dépend le résultat ?", (c, t) => { const [, e, f] = S0.find(([u]) => t.includes(u)), v = /fonction/.test(c) ? "f" : m(c, /\$(\w)\$/)[0]; return v in e && Math.abs(f({ ...e, [v]: e[v] + 1 }) - f(e)) > 1e-6; }); }
chaque("ete-logique", "Décrire un ensemble", (t, a) => {
  const s = dans(t, /ensemble : \$(.*?)\$ \?/), k = +(s.match(/\d+(?=\]\\cap)|(?<=\[-)\d+|(?<=y\^2\+)\d+/) || [0])[0]; let P;
  if (/cap/.test(s)) P = x => x <= k && x > -k; else if (/^\\\{x\^2/.test(s)) P = x => { for (let u = -k; u <= 1 + 1e-9; u += .001) if (Math.abs(u * u - x) < .004) return true; return false; }; else if (/y\^2/.test(s)) P = x => x - k >= 0; else if (/frac1n/.test(s)) P = x => { for (let n = 1; n < 400; n++) if (!(x <= 1 / n)) return false; return true; }; else { const c = cond(m(s, /tels que\}\\ (.*)\\\}/)[0]); P = x => c({ x }); }
  const lireI = c => { if (/mathbb/.test(c)) return () => true; const [, o, u, v, f] = c.match(/^\$([[\]])(.*?)\\,;\\,(.*?)([[\]])\$$/), b = z => /infty/.test(z) ? (/-/.test(z) ? -Infinity : Infinity) : +z, A = b(u), B = b(v); return x => (o === "]" ? x > A : x >= A) && (f === "[" ? x < B : x <= B); }, G = []; for (let x = -30; x <= 30; x += .5) G.push(x); G.push(.25, .01); const l = a.choix.map(c => { const I = lireI(c); return G.every(x => I(x) === P(x)); });
  return l[+a.valeur] && l.filter(Boolean).length === 1 ? "" : "ensembles " + l; });

/* Seconde liste, écrite à part, pour les questions de langue et de méthode. */
cle("Lire à voix haute", "ete-logique", [["x^2+1>0", "Pour tout réel $x$, $x^2+1$ est strictement positif"], ["n^2=n", "Il existe un entier naturel égal"], ["p>n", "il en existe un plus grand"], ["f(x)\\leqslant M", "Un même nombre"], ["x>1\\Rightarrow", "Tout réel strictement supérieur à $1$ est strictement inférieur"]]);
cle("Trouver la contraposée", "ete-logique", [["$n^2$ est impair", "Si $n$ est pair, alors $n^2$ est pair"], ["$xy=0$", "Si $x\\neq0$ et $y\\neq0$, alors"], ["$x>2$", "Si $x^2\\leqslant4$, alors $x\\leqslant2$"], ["$a+b>10$", "Si $a\\leqslant5$ et $b\\leqslant5$, alors"], ["irrationnel", "Si $x+1$ est rationnel"]]);
cle("Repérer la faute de logique", "ete-logique", [["si $x^2>1$", "réciproque"], ["n^2-n+11", "Un exemple"], ["x^2=5x", "divisé"], ["$n^2$ est impair", "correct"], ["divisible par $6$ est", "réciproque"], ["x^3=x+6", "correct"], ["ab=ac", "divisé"]]);
cle("Par quelle phrase commencer ?", "ete-redaction", [["$\\ln x<x$.</span>", "Soit $x$ un réel tel que $x>1$"], ["deux entiers impairs est paire", "Soit $a$ et $b$ deux entiers impairs"], ["n^2=2n+4", "par l'absurde"], ["n'est pas croissante", "et pourtant"], ["si $n^2$ est pair", "contraposée"]]);
cle("Donc, car, or, si et seulement si", "ete-redaction", [["x^2=-1", "« car »"], ["qui se suivent", "« donc »"], ["x^2=9", "si et seulement si"], ["x\\geqslant5", "« donc »"], ["On peut diviser", "« car »"], ["$ab=0$", "« Or »"], ["e^a=e^b", "si et seulement si"]]);
cle("Écrire $P(n+1)$", "ete-redaction", [["multiple", "^{n+1}-1\\text{ est un multiple"], ["1+2+", "=\\frac{(n+1)(n+2)}{2}"], ["« $u_n=", "u_{n+1}="], ["2^n\\geqslant", "2^{n+1}\\geqslant n+2"], ["0\\leqslant u_n", "0\\leqslant u_{n+1}"]]);
cle("Corriger une copie", "ete-redaction", [["2^n>n", "2. Supposons"], ["x+\\frac1x\\geqslant2$. »", "2. On a"], ["deux entiers pairs", "2. Il existe un entier"], ["\\sqrt{x+2}=x", "4. Les solutions"], ["\\frac{1}{x-1}", "4. Donc"], ["\\frac{n}{n+1}", "3. Donc"]]);
cle("Quel raisonnement choisir ?", "ete-redaction", [["\\sqrt{2u_n+3}", "récurrence"], ["e^x\\geqslant ex", "étude"], ["x^2=3", "absurde"], ["toute suite croissante", "contre-exemple"], ["n^2-1", "contraposée"], ["10^n-1", "récurrence"], ["a^2+b^2", "contre-exemple"], ["\\ln(1+x)", "étude"]]);
cle("Quelle hypothèse manque ?", "ete-redaction", [["a^2<b^2", "sont positifs"], ["\\frac1a>\\frac1b", "de même signe"], ["f'=0", "est un intervalle"], ["(u_n)", "est majorée"], ["f(a)<0<f(b)", "est continue"]]);

/* Le problème : on additionne vraiment les demi-cercles, pli après pli. */
{
  const Q = PB[0].parties.flatMap(p => p.questions), dit = (ok, quoi) => { faits++; if (!ok) { ko++; console.log("ECART problème :", quoi); } }, pli = i => { let s = 0; for (let j = 1; j <= 2 ** (i - 1); j++) s += Math.PI * j; return s; }, L = n => { let s = 0; for (let i = 1; i <= n; i++) s += pli(i); return s; }, form = n => Math.PI / 6 * (2 ** n + 4) * (2 ** n - 1), att = k => Q[k].attendu;
  dit(Q.length === 10 && Q.reduce((s, q) => s + q.pts, 0) === 20, "barème"); let n = 0, e = .1; while (e <= 330000) { e *= 2; n++; } dit(n === +att(0).valeur, "tour Eiffel : " + n); n = 0; while (2 ** n * .1 <= 297 / 2 ** n) n++; dit(n === +att(1).valeur, "épaisseur et longueur : " + n);
  dit([1, 2, 3].every(i => proche(pli(i) / Math.PI, +att(3).valeur.split(";")[i - 1])), "trois premiers plis"); dit([1, 2, 5, 9, 14].every(n => proche(L(n), form(n))), "formule de la longueur"); dit(Math.round(.1 * L(12) / 1000) === +att(5).valeur, "douze plis : " + .1 * L(12)); n = 0; while (.1 * L(n + 1) <= 297) n++; dit(n === +att(7).valeur, "feuille A4 : " + n); dit(Math.abs(L(20) / L(19) - num(att(8).valeur)) < 1e-4, "limite du quotient");
  dit([1, 50, 297, 5000, 880000].every(l => [1, 2, 4, 6, 7, 11, 12, 13].every(n => (l >= .1 * form(n)) === (2 ** n <= (-3 + Math.sqrt(25 + 24 * l / .1 / Math.PI)) / 2))), "équivalence de la question 7");
}
/* Valeurs des fiches et des corrigés. */
{
  const dit = (ok, quoi) => { faits++; if (!ok) { ko++; console.log("ECART fiche :", quoi); } }, p = (x, y, e = 1e-9) => Math.abs(x - y) < e, q2 = Math.SQRT2, lg = Math.log;
  dit(p(Math.sqrt(3 + 2 * q2) - Math.sqrt(3 - 2 * q2), 2), "À toi 0.1"); let r = 1; const S = [1]; for (let k = 0; k < 5; k++) { r = 1 + 1 / (1 + r); S.push(r); } dit(p(S[1], 3 / 2) && p(S[2], 7 / 5) && p(S[3], 17 / 12) && Math.abs(S[5] - q2) < 1 / 2000, "fractions vers racine de 2"); dit(2n ** 30n > 10n ** 9n && 10n ** 90n < 2n ** 300n && 2n ** 300n < 3n ** 200n && String(2n ** 100n).length === 31, "grands nombres");
  dit(!memes(zeros(x => x ** 4 - 4 * x ** 3 + 5 * x * x - 4 * x + 1, -10, 10), [(3 - Math.sqrt(5)) / 2, (3 + Math.sqrt(5)) / 2]), "équation symétrique"); dit([...Array(60).keys()].filter(n => { const v = n ** 4 + 4; for (let d = 2; d * d <= v; d++) if (v % d === 0) return false; return true; }).join() === "1", "n⁴+4 premier"); dit([-1.3, .4, 2.2].every(x => p(x ** 4 + 1, (x * x - q2 * x + 1) * (x * x + q2 * x + 1), 1e-6)), "x⁴+1");
  dit(!memes(zeros(x => Math.abs(x * x - 4) - 3 * x, -10, 10), [1, 4]), "À toi 0.3"); dit(!memes(zeros(x => Math.sqrt(x + 5) + Math.sqrt(x) - 5, 0, 30), [4]) && p(Math.sqrt(0), 0) && Math.sqrt(3 + 6) === 3, "racines"); const T = []; for (let x = 1; x < 60; x++) for (let y = x; y < 60; y++) if (x * y === 2 * (x + y)) T.push(x + "x" + y); dit(T.join() === "3x6,4x4", "rectangles " + T);
  dit(Math.E ** Math.PI > Math.PI ** Math.E, "e^pi"); const Z = []; for (let x = 1; x < 30; x++) for (let y = x + 1; y < 30; y++) if (p(y * lg(x), x * lg(y))) Z.push([x, y]); dit(Z.join() === "2,4", "a^b=b^a"); dit(p(4 * lg(10) / lg(2), 13.29, .01), "colorant 10 %"); let a = 1, b = 1; for (let k = 0; k < 60; k++) { a = a / 2 + 1; b = b / 4 + 1; } dit(p(a, 2) && p(b, 4 / 3), "versements");
  const s = r => 2 / r + 2 * Math.PI * r * r; let m0 = [1e9, 0]; for (let k = 100; k < 200000; k++) { const r = k / 1e5; if (s(r) < m0[0]) m0 = [s(r), r]; } dit(Math.abs(1 / Math.PI / m0[1] ** 2 / m0[1] - 2) < 1e-3, "boîte de conserve"); dit(p(12 / 6.6, 1.8, .03) && p(11 / 10, 1.1), "deux boîtes");
  const I = n => integ(x => Math.log(x) ** n, 1, Math.E); dit(p(I(0), Math.E - 1, 1e-8) && p(I(1), 1, 1e-8) && p(I(2), Math.E - 2, 1e-8) && p(I(3), 6 - 2 * Math.E, 1e-8), "suite d'intégrales"); let h = 1, t = 0, d2 = 0; const pas = 1e-4; while (h > 1e-6) { if (!d2 && h <= .5) d2 = t; if (p(t, 10, pas / 2)) dit(p(h, .25, 1e-3), "réservoir à 10 min"); h -= .1 * Math.sqrt(h) * pas; t += pas; } dit(p(t, 20, .05) && p(d2, 20 * (1 - 1 / q2), 1e-2) && p(d2, 5.9, .05), "réservoir vide : " + t);
  dit(zeros(x => Math.sin(x) - x / 10, -12, 12.3).length === 7, "À toi 0.7"); const H = (d, a, b) => d * Math.tan(a) * Math.tan(b) / (Math.tan(b) - Math.tan(a)); dit(p(H(50, Math.PI / 6, Math.PI / 4), 25 * (Math.sqrt(3) + 1)) && Math.round(H(50, Math.PI / 6, Math.PI / 4)) === 68 && Math.round(H(50, 31 * Math.PI / 180, Math.PI / 4)) === 75, "tour"); let A = 0, P0 = 0; for (let k = 1; k < 90000; k++) { const u = k * Math.PI / 180000; A = Math.max(A, 2 * Math.cos(u) * Math.sin(u)); P0 = Math.max(P0, 4 * Math.cos(u) + 2 * Math.sin(u)); } dit(p(A, 1, 1e-8) && p(P0, 2 * Math.sqrt(5), 1e-8), "rectangle dans le demi-disque");
  const cof = c => [c === "A", c !== "B", c !== "A"].filter(Boolean).length; dit("ABC".split("").filter(c => cof(c) === 1).join("") === "B" && "ABC".split("").filter(c => cof(c) === 2).join("") === "AC", "trois coffres"); dit([...Array(200).keys()].every(n => ((n * n - 1) % 8 === 0) === (n % 2 === 1)), "n²−1 et 8"); dit([...Array(100).keys()].every(n => (n ** 3 + 2 * n) % 3 === 0 && (n * n % 3 !== 0 || n % 3 === 0)), "multiples de 3"); dit(p(integ(x => x * Math.exp(2 * x), 0, 1), (Math.E ** 2 + 1) / 4, 1e-8), "exemple de 0.6");
}
const manque = Object.entries(E).flatMap(([i, e]) => e.exos.filter(x => !faitsNoms.has(i + x.nom) && !/^(Remettre|Une récurrence à remettre|Vrai)/.test(x.nom)).map(x => i + " | " + x.nom)), relus = Object.values(E).flatMap(e => e.exos).length - faitsNoms.size;
if (manque.length) { ko++; console.log("Exercices sans contrôle :", manque.join(", ")); }
console.log(ko ? `${ko} écart(s) sur ${faits} calculs.` : `Passerelle : ${faits} calculs refaits, aucun écart. ${relus} séries sont relues, pas recalculées (vrai ou faux, démonstrations à ordonner).`); process.exitCode = ko ? 1 : 0;
