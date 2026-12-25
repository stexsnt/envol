/* Contrôle indépendant du chapitre 4 : on relit l'énoncé avec un petit évaluateur de fonctions propre à ce test, on dérive et
   on intègre numériquement, et on compare à la réponse attendue, sans utiliser le code qui l'a fabriquée.
   Usage : node tests/numerique-techniques.js 200 */
const fs = require("fs"), path = require("path"), src = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
const { Alea, E, PB } = new Function(["moteur.js", "outils.js", "exos-calcul.js", "exos-complexes.js", "exos-techniques.js", "problemes-techniques.js"].map(src).join("\n") + "\nreturn { Alea, E: EXOS_TECHNIQUES, PB: PROBLEMES_TECHNIQUES };")();
const N = +process.argv[2] || 200; let ko = 0, faits = 0; const faitsNoms = new Set();

/* ---------- Évaluateur : une formule LaTeX devient une fonction des lettres ---------- */
const FN1 = { ln: Math.log, cos: Math.cos, sin: Math.sin, tan: Math.tan, arctan: Math.atan, arcsin: Math.asin, arccos: Math.acos, ch: Math.cosh, sh: Math.sinh, th: Math.tanh };
const net = t => t.replace(/\\(left|right|big|Big)(?![a-z])|\\[,!]/g, "").replace(/\\mathrm\{(ch|sh|th)\}/g, "\\$1 ").replace(/\\(frac|sqrt)\s*(\d)(?=\d)/g, "\\$1{$2}").replace(/\\frac\{(\d)\}(\d)/g, "\\frac{$1}{$2}");
function lisF(t) {
  const s = net(t); let i = 0; const sauter = () => { while (s[i] === " ") i++; }, vu = x => { sauter(); return s.startsWith(x, i) && (i += x.length, true); };
  const err = m => { throw Error(`test : ${m} dans « ${t} » près de « ${s.slice(i, i + 20)} »`); };
  const groupe = () => { sauter(); if (s[i] === "{") { i++; const r = somme(); if (!vu("}")) err("} attendue"); return r; } if (/\d/.test(s[i])) { const c = +s[i++]; return () => c; } return simple(); };
  const argument = () => { sauter(); if (s[i] === "(") return simple(); let f = facteur(); for (;;) { sauter(); if (i < s.length && /[a-z]/.test(s[i])) { const g = f, h = facteur(); f = v => g(v) * h(v); } else return f; } };
  function simple() {
    sauter(); let m;
    if ((m = s.slice(i).match(/^\d+(?:\{,\}\d+)?/))) { i += m[0].length; const c = +m[0].replace("{,}", "."); return () => c; }
    for (const [o, f] of [["(", ")"], ["[", "]"]]) if (vu(o)) { const r = somme(); if (!vu(f)) err(f + " attendue"); return r; }
    if (vu("|")) { const r = somme(); if (!vu("|")) err("| attendue"); return v => Math.abs(r(v)); }
    if (vu("\\frac")) { const a = groupe(), b = groupe(); return v => a(v) / b(v); } if (vu("\\sqrt")) { const a = groupe(); return v => Math.sqrt(a(v)); }
    if (vu("\\pi")) return () => Math.PI;
    if (vu("\\log_")) { const b = groupe(), a = argument(); return v => Math.log(a(v)) / Math.log(b(v)); }
    if ((m = s.slice(i).match(/^\\(arctan|arcsin|arccos|ln|cos|sin|tan|ch|sh|th)(?![a-z])/))) { i += m[0].length; let e = null; if (vu("^")) e = groupe(); const a = argument(), f = FN1[m[1]]; return e ? v => Math.pow(f(a(v)), e(v)) : v => f(a(v)); }
    if ((m = s.slice(i).match(/^\\(lambda|mu|nu|alpha|beta)(?![a-z])/))) { i += m[0].length; return v => v[m[1]]; }
    if (/[a-zA-Z]/.test(s[i])) { const c = s[i++]; return v => c in v ? v[c] : c === "e" ? Math.E : NaN; }
    err("lecture");
  }
  function facteur() { const b = simple(); if (!vu("^")) return b; const p = groupe(); return v => Math.pow(b(v), p(v)); }
  const signe = () => vu("-") ? (f => v => -f(v))(facteur()) : facteur();
  function produit() { let r = facteur(); for (;;) { const g = r; if (vu("\\times") || vu("\\cdot")) { const h = signe(); r = v => g(v) * h(v); continue; } sauter(); if (i < s.length && !/[-+)}\]|=;<>]/.test(s[i])) { const h = facteur(); r = v => g(v) * h(v); continue; } return r; } }
  function somme() { let r; if (vu("-")) { const f = produit(); r = v => -f(v); } else { vu("+"); r = produit(); } for (;;) { const g = r; if (vu("+")) { const h = produit(); r = v => g(v) + h(v); } else if (vu("-")) { const h = produit(); r = v => g(v) - h(v); } else return r; } }
  const r = somme(); sauter(); if (i < s.length) err("reste"); return r;
}
const enX = t => { const f = lisF(t); return x => f({ x }); }, val = t => lisF(String(t))({}), rep = a => String(a.valeur).split(";").map(val);
const proche = (a, b, e = 1e-7) => Math.abs(a - b) <= e * (1 + Math.abs(b));
const der = (f, x, h = 1e-3) => (f(x - 2 * h) - 8 * f(x - h) + 8 * f(x + h) - f(x + 2 * h)) / (12 * h), der2 = (f, x, h = 2e-3) => (-f(x - 2 * h) + 16 * f(x - h) - 30 * f(x) + 16 * f(x + h) - f(x + 2 * h)) / (12 * h * h);
/* Intégrale par la méthode tanh-sinh : supporte une dérivée infinie au bord. */
function integ(f, a, b) { let s = 0; const h = .03; for (let k = -140; k <= 140; k++) { const t = k * h, u = Math.PI / 2 * Math.sinh(t), x = Math.tanh(u), w = Math.PI / 2 * Math.cosh(t) / Math.cosh(u) ** 2, X = (a + b) / 2 + (b - a) / 2 * x; if (X <= Math.min(a, b) || X >= Math.max(a, b)) continue; const y = f(X); if (isFinite(y)) s += y * w; } return s * h * (b - a) / 2; }
const PTS = [-2.3, -1.1, -.6, -.13, -.07, .05, .11, .17, .4, .9, 1.3, 2.2, 3.4, 5.3];
/* Racines de g sur une grille exacte : changements de signe et zéros atteints sans changer de signe. */
function racines(g, a = -12, b = 12, pas = 1 / 256) { const r = []; let av = NaN; for (let x = a; x <= b; x += pas) { const y = g(x); if (Math.abs(y) < 1e-10) { r.push(x); av = NaN; continue; } if (isFinite(av) && isFinite(y) && av * y < 0) { let u = x - pas, w = x; for (let k = 0; k < 60; k++) { const m = (u + w) / 2; g(u) * g(m) <= 0 ? w = m : u = m; } if (Math.abs(g(u)) < 1) r.push(u); } av = y; } return r; }
function extremum(f, max, a, b) { const g = max ? f : x => -f(x); let m = a; const n = 6000; for (let k = 0; k <= n; k++) { const x = a + (b - a) * k / n; if (!(g(x) <= g(m)) && isFinite(g(x)) || !isFinite(g(m))) m = x; } let u = m - (b - a) / n, w = m + (b - a) / n; for (let k = 0; k < 100; k++) { const p = u + (w - u) / 3, q = w - (w - u) / 3; g(p) < g(q) ? u = p : w = q; } return f((u + w) / 2); }

const m = (t, re) => { const x = t.match(re); if (!x) throw Error("énoncé non reconnu " + re); return x.slice(1); };
const chaque = (id, nom, f) => { const e = E[id].exos.find(x => x.nom === nom); if (!e) throw Error("exercice introuvable : " + nom); faitsNoms.add(id + nom); for (let k = 0; k < N; k++) { const q = e.gen(Alea(k * 613 + 7)); faits++; let r; try { r = f(q.enonce, q.attendu, q); } catch (x) { r = x.message; } if (r) { ko++; console.log("ÉCART", id, nom, k, "|", r, "|", q.enonce.slice(0, 260), JSON.stringify(q.attendu.valeur)); break; } } };
const direct = (id, nom, re = /(?:Calcule|Simplifie) \$(.*?)\$/) => chaque(id, nom, (t, a) => !proche(val(m(t, re)[0]), val(a.valeur)));
/* La fonction de l'énoncé, et les points de l'intervalle annoncé. */
const LA = /f:x\\mapsto (.*?)\$|f:x\\mapsto(.*?)\$/, laF = t => { const x = m(t, LA); return enX(x[0] || x[1]); };
const intervalle = t => { const x = t.match(/(?:sur|Sur) \$(?:\\left)?([[\]])(.*?)\\,;\\,(.*?)(?:\\right)?([[\]])\$/); if (!x) return [-Infinity, Infinity]; const b = u => /infty/.test(u) ? (/-/.test(u) ? -Infinity : Infinity) : val(u); return [b(x[2]), b(x[3])]; };
const points = t => { const [a, b] = intervalle(t); if (isFinite(a) && isFinite(b)) return [.13, .31, .5, .68, .87].map(k => a + k * (b - a)); if (isFinite(a)) return [.21, .6, 1.1, 1.9, 3.2].map(k => a + k); if (isFinite(b)) return [.21, .6, 1.1, 1.9, 3.2].map(k => b - k); return PTS; };
const tousProches = (l, f, g, e) => { let n = 0; for (const x of l) { const u = f(x), w = g(x); if (!isFinite(u) && !isFinite(w) || Math.abs(u) > 1e12) continue; if (!proche(u, w, e)) return `en ${x} : ${u} au lieu de ${w}`; n++; } return n >= 3 ? "" : "pas assez de points"; };
const derivee = (id, nom) => chaque(id, nom, (t, a) => { const f = laF(t); return tousProches(points(t), enX(a.valeur), x => der(f, x, 1e-4 * Math.max(1, Math.abs(x))), 1e-6); });
const primitive = (id, nom, plus) => chaque(id, nom, (t, a) => { const f = laF(t), F = enX(a.valeur); return tousProches(points(t), x => der(F, x, 1e-4 * Math.max(1, Math.abs(x))), f, 1e-6) || (plus ? plus(t, F) : ""); });
const lisInt = s => { const x = net(s).replace(/\\int_([^{\\])/, "\\int_{$1}").replace(/(\\int_\{[^^]*?\})\^([^{])/, "$1^{$2}").match(/\\int_\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}\^\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}(.*?)\\mathrm\{d\}([a-z])/); if (!x) throw Error("intégrale : " + s); const f = lisF(x[3]); return integ(y => f({ [x[4]]: y }), val(x[1]), val(x[2])); };
const integrale = (id, nom) => chaque(id, nom, (t, a) => { const v = lisInt(m(t, /Calcule \$(.*?)\$/)[0]), w = val(a.valeur); return proche(v, w, 1e-6) ? "" : `${v} au lieu de ${w}`; });
/* Équation : toutes les solutions, et elles seules. Une équation dont les membres n'existent pas est écartée. */
const equation = (id, nom, a0 = -12, b0 = 12) => chaque(id, nom, (t, a) => { const [g, d] = m(t, /l'équation \$(.*)=(.*?)\$/), G = enX(g), D = enX(d), r = racines(x => G(x) - D(x), a0, b0), s = a.valeur === "∅" ? [] : rep(a); return r.length !== s.length || !s.every(x => r.some(y => proche(x, y, 1e-6)) && x >= a0 && x <= b0) ? "solutions trouvées : " + r.join(" ; ") : ""; });
const limite = (id, nom) => chaque(id, nom, (t, a) => {
  const [e, ou] = m(t, /limite de \$(.*?)\$ quand \$x\$ tend vers \$(.*?)\$/), f = enX(e), v = /infty/.test(a.valeur) ? (a.valeur.startsWith("-") ? -Infinity : Infinity) : val(a.valeur);
  const L = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 12, 20, 40, 80, 150, 290].map(k => ou === "0" ? 10 ** -k : (ou.startsWith("-") ? -1 : 1) * 10 ** k).map(f).filter(y => !Number.isNaN(y));
  return isFinite(v) ? (L.some(y => Math.abs(y - v) < 1e-4 * (1 + Math.abs(v))) ? "" : "valeurs : " + L.slice(0, 9).join(" ; ")) : (L[L.length - 1] * Math.sign(v) > 1e6 || L[L.length - 1] === v ? "" : "valeurs : " + L.slice(-3).join(" ; "));
});
/* Équation différentielle : reste nul en plusieurs points, conditions initiales vérifiées. */
const ED = s => { const [g, d] = s.replace(/y''/g, "s").replace(/y'/g, "p").split("="), G = lisF(g), D = lisF(d); return (y, x) => { const v = { x, y: y(x), p: der(y, x), s: der2(y, x) }; const a = G(v), b = D(v), taille = 1 + Math.abs(v.y) + Math.abs(v.p) + Math.abs(v.s); return Math.abs(a - b) / taille; }; };
const solution = (l, R, y) => { for (const x of l) if (!(R(y, x) < 1e-5)) return `reste ${R(y, x)} en ${x}`; return ""; };
const ici = t => /\]0\\,;\\,\+\\infty\[/.test(t) ? [.4, .8, 1.3, 1.9] : [-1.1, -.4, .3, .9];
const differentielle = (id, nom) => chaque(id, nom, (t, a) => {
  const R = ED(m(t, /\$((?:[^$]*y'[^$]*)=[^$]*)\$/)[0]), y = enX(a.valeur), r = solution(ici(t), R, y); if (r) return r;
  for (const [, d, x, v] of t.matchAll(/\$y('?)\((\d)\)=(-?\d+)\$/g)) if (!proche(d ? der(y, +x) : y(+x), +v, 1e-6)) return `condition y${d}(${x})`;
  return "";
});

// 4.1
chaque("etude-fonction", "Ensemble de définition", (t, a) => { const f = laF(t), { a: A, b: B, ao, bo } = a.valeur, w = z => typeof z === "number" ? z : z.n / z.d; for (let x = -14; x <= 14; x += 1 / 16) { const dans = (ao ? x > w(A) : x >= w(A)) && (bo ? x < w(B) : x <= w(B)); if (isFinite(f(x)) !== dans) return "en " + x; } });
chaque("etude-fonction", "Paire, impaire ou ni l'une ni l'autre ?", (t, a) => { const f = laF(t), l = [.31, .77, 1.21, 1.83], p = l.every(x => proche(f(-x), f(x))), i = l.every(x => proche(f(-x), -f(x))); return a.valeur !== (p ? 0 : i ? 1 : 2); });
derivee("etude-fonction", "Dériver une composée");
chaque("etude-fonction", "Trouver une période", (t, a) => { const f = laF(t), T = val(a.valeur), l = [.13, .47, 1.03, 2.2], per = T => l.every(x => proche(f(x + T), f(x), 1e-6)); if (!per(T)) return "pas une période"; for (let k = 2; k < 13; k++) if (per(T / k)) return "période plus petite : /" + k; });
chaque("etude-fonction", "Trouver un extremum", (t, a) => { const f = laF(t), R = /mathbb/.test(t); return !proche(extremum(f, /maximum/.test(t), R ? -4 : .01, 14), val(a.valeur), 1e-6); });
chaque("etude-fonction", "Une dérivée d'ordre élevé", (t, a) => {
  const [n] = m(t, /f\^\{\((\d+)\)\}/).map(Number), fact = k => k < 2 ? 1 : k * fact(k - 1); if (/\\cos|\\sin/.test(t)) { const c = [1, 0, -1, 0]; return +a.valeur !== c[(n + (/\\sin/.test(t) ? 3 : 0)) % 4]; }
  if (/frac/.test(t)) return +a.valeur !== fact(n); const k = m(t, /e\^\{(-?\d*)x\}/)[0], c = k === "" ? 1 : k === "-" ? -1 : +k; let u = [0, 1]; for (let j = 0; j < n; j++) u = [u[0] * c + u[1], u[1] * c]; return +a.valeur !== u[0];       // (αx+β)e^{cx} : on dérive n fois
});
chaque("etude-fonction", "Compter les solutions d'une équation", (t, a) => { const [g, d] = m(t, /l'équation \$(.*)=(.*?)\$/), G = enX(g), D = enX(d); return racines(x => G(x) - D(x)).length !== +a.valeur; });
// 4.2
direct("puissances-reelles", "Un seul logarithme", /Écris \$(.*?)\$/); direct("puissances-reelles", "Logarithmes de base 2, de base 10");
chaque("puissances-reelles", "Regrouper des exposants", (t, a) => { const f = enX(m(t, /écrit \$(.*?)\$/)[0]); return [.4, 2.3, 7].some(x => !proche(f(x), x ** val(a.valeur))); });
derivee("puissances-reelles", "Dériver une puissance"); derivee("puissances-reelles", "Dériver $u(x)^{v(x)}$"); limite("puissances-reelles", "Limites par croissances comparées");
chaque("puissances-reelles", "Équations avec des puissances", (t, a) => { const [g, d] = m(t, /l'équation \$(.*)=(.*?)\$/), G = enX(g), D = enX(d), s = rep(a), h = x => G(x) - D(x); if (!s.every(x => proche(G(x), D(x), 1e-9))) return "ne vérifie pas"; return racines(h, -30, Math.max(...s) + 30, 1 / 64).length !== s.length && "nombre de solutions"; });
// 4.3
direct("reciproques", "Valeurs à connaître"); direct("reciproques", "Revenir dans le bon intervalle"); direct("reciproques", "Composer sans calculatrice"); direct("reciproques", "Somme de deux arctangentes");
derivee("reciproques", "Dériver avec arctan et arcsin"); equation("reciproques", "Résoudre une équation", -10, 10);
chaque("reciproques", "Constante, mais laquelle ?", (t, a) => { const f = laF(t); return points(t).some(x => !proche(f(x), val(a.valeur), 1e-6)); });
// 4.4
direct("hyperboliques", "Calculer une valeur"); derivee("hyperboliques", "Dériver avec ch et sh"); equation("hyperboliques", "Équation avec ch et sh", -6, 6); limite("hyperboliques", "Chercher une limite");
chaque("hyperboliques", "De l'un à l'autre", (t, a) => { const [f, v] = m(t, /\$\\mathrm\{(ch|sh)\}\(x\)=(.*?)\$/), y = val(v), x = f === "sh" ? Math.asinh(y) : Math.acosh(y) * (/x<0/.test(t) ? -1 : 1), g = m(t, /Calcule \$\\mathrm\{(ch|sh)\}/)[0]; return !proche(g === "ch" ? Math.cosh(x) : Math.sinh(x), val(a.valeur)); });
chaque("hyperboliques", "Tangente hyperbolique", (t, a) => /Résous/.test(t) ? !proche(Math.tanh(val(a.valeur)), val(m(t, /\(x\)=(.*?)\$/)[0])) : /dérivée/.test(t) ? tousProches(PTS.slice(2, 10), enX(a.valeur), x => der(laF(t), x), 1e-6) : !proche(val(m(t, /Calcule \$(.*?)\$/)[0]), val(a.valeur)));
chaque("hyperboliques", "Trouver un minimum", (t, a) => !proche(extremum(laF(t), false, -8, 8), +a.valeur, 1e-6));
// 4.5
["Terme à terme", "Reconnaître une composée", "Arctan ou arcsin ?", "Inverse d'un trinôme", "Exponentielle fois cosinus"].forEach(n => primitive("primitives", n)); integrale("primitives", "Calculer une intégrale");
primitive("primitives", "La primitive qui passe par un point", (t, F) => { const [x, y] = m(t, /F\((\d)\)=(-?\d+)/).map(Number); return proche(F(x), y) ? "" : "condition"; });
// 4.6
integrale("ipp", "Une intégration par parties"); integrale("ipp", "Changer de variable"); integrale("ipp", "Deux intégrations par parties"); integrale("ipp", "Faire disparaître arctan ou ln"); primitive("ipp", "Une primitive par parties");
chaque("ipp", "Traduire un changement de variable", (t, a) => { const v = lisInt(m(t, /calcule \$(.*?)\$/)[0]), l = a.choix.map(c => proche(lisInt(c.slice(1, -1)), v, 1e-6)); return l.filter(Boolean).length !== 1 || !l[a.valeur]; });
chaque("ipp", "Trouver une relation de récurrence", (t, a) => { const s = m(t, /I_n=(.*?)\$/)[0], I = n => lisInt(s.replace(/([)a-z])\^n/g, `$1^{${n}}`)), J = [0, 1, 2, 3, 4, 5].map(I); const l = a.choix.map(c => { const [, k, d] = c.slice(1, -1).match(/^I_\{n\+(\d)\}=(.*)$/), f = lisF(d.replace(/I_n/g, "q")); return [0, 1, 2, 3].every(n => proche(f({ n, q: J[n] }), J[n + +k], 1e-6)); }); return l.filter(Boolean).length !== 1 || !l[a.valeur]; });
// 4.7
["Équation homogène", "Second membre constant", "Une solution particulière", "Variation de la constante", "Coefficient variable"].forEach(n => differentielle("ordre-un", n));
chaque("ordre-un", "Reconnaître des solutions", (t, a) => { const R = ED(m(t, /\$([^$]*y'[^$]*=[^$]*)\$/)[0]), b = a.choix.map((c, i) => solution([.4, .8, 1.3], R, enX(c.replace(/^\$x\\mapsto ?/, "").slice(0, -1))) ? -1 : i).filter(i => i >= 0).join(";"); return b !== a.valeur && b; });
chaque("ordre-un", "Un café qui refroidit", (t, a) => { const [Ta] = m(t, /\\theta-(\d+)\)/).map(Number), [T0] = m(t, /\\theta\(0\)=(\d+)/).map(Number), [tau, T1] = m(t, /\\theta\(([1-9]\d*)\)=(\d+)\$\./).map(Number), [T2] = m(t, /sera-t-il à \$(\d+)\$/).map(Number), k = Math.log((T0 - Ta) / (T1 - Ta)) / tau; return !proche(Math.log((T0 - Ta) / (T2 - Ta)) / k, +a.valeur); });
// 4.8
["Deux racines réelles", "Une racine double", "Des racines complexes", "Second membre polynomial", "Second membre exponentiel", "Second membre sinusoïdal"].forEach(n => differentielle("ordre-deux", n));
chaque("ordre-deux", "Retrouver l'équation", (t, a) => { const [A, B] = rep(a), f = lisF(m(t, /fonctions \$x\\mapsto ?(.*?)\$/)[0]); return [[1, 0], [0, 1], [.7, -1.3]].some(([lambda, mu]) => { const y = x => f({ x, lambda, mu }); return [-.8, .3, 1.1].some(x => Math.abs(der2(y, x) + A * der(y, x) + B * y(x)) > 1e-5 * (1 + Math.abs(y(x)) * 20)); }); });

/* ---------- Résultats des exercices à rédiger et du problème ---------- */
const dit = (nom, ok) => { faits++; if (!ok) { ko++; console.log("ÉCART", nom); } }, somme = (a, b, f) => { let s = 0; for (let k = a; k <= b; k++) s += f(k); return s; };
{ let p = 1; const n = 200000; for (let k = 1; k <= n; k++) p *= 1 + k / n / n; dit("produit vers √e", proche(p, Math.sqrt(Math.E), 1e-5)); }
dit("n^(1/n)", [1, 2, 4, 5, 6, 9].every(n => n ** (1 / n) < 3 ** (1 / 3))); dit("a^b = b^a", (() => { const l = []; for (let a = 1; a < 12; a++) for (let b = a + 1; b < 40; b++) if (BigInt(a) ** BigInt(b) === BigInt(b) ** BigInt(a)) l.push([a, b].join()); return l.join(";") === "2,4"; })());
{ const s = String(2n ** 2026n); dit("chiffres de 2^2026", s.length === 610 && s[0] === "7"); }
dit("Machin", proche(4 * Math.atan(1 / 5) - Math.atan(1 / 239), Math.PI / 4) && 16 * (1 / 5 - 1 / 375) - 4 / 239 > 3.14 && 16 / 5 - 4 * (1 / 239 - 1 / 3 / 239 ** 3) < 3.19);
dit("sommes d'arctangentes", proche(somme(0, 50, k => Math.atan(1 / (1 + k + k * k))), Math.atan(51)) && proche(somme(1, 40, k => Math.atan(2 / k / k)), Math.atan(41) + Math.atan(40) - Math.PI / 4));
for (const x of [.3, -1.2]) { const n = 6, R = Math.sinh((n + 1) * x / 2) / Math.sinh(x / 2); dit("somme de ch", proche(somme(0, n, k => Math.cosh(k * x)), Math.cosh(n * x / 2) * R) && proche(somme(0, n, k => Math.sinh(k * x)), Math.sinh(n * x / 2) * R)); }
dit("câble", [-1, .4, 2].every(x => { const a = 1.7, y = u => a * Math.cosh(u / a); return proche(der2(y, x), Math.sqrt(1 + der(y, x) ** 2) / a, 1e-5); }));
dit("fractions décomposées", proche(integ(x => 1 / x / (x * x + 1), 1, Math.sqrt(3)), Math.log(1.5) / 2) && proche(integ(x => 1 / x / x / (x * x + 1), 1, Math.sqrt(3)), 1 - Math.sqrt(3) / 3 - Math.PI / 12));
dit("sinus amorti", proche(somme(0, 12, k => integ(x => Math.exp(-x) * Math.abs(Math.sin(x)), k * Math.PI, (k + 1) * Math.PI)), Math.cosh(Math.PI / 2) / Math.sinh(Math.PI / 2) / 2));
{ const W = n => integ(t => Math.sin(t) ** n, 0, Math.PI / 2); dit("Wallis", [0, 1, 2, 5].every(n => proche(W(n + 2), (n + 1) / (n + 2) * W(n)) && proche((n + 1) * W(n) * W(n + 1), Math.PI / 2))); }
dit("intégrale sans primitive", proche(integ(t => Math.log(1 + Math.tan(t)), 0, Math.PI / 4), Math.PI * Math.LN2 / 8) && proche(integ(x => Math.log(1 + x) / (1 + x * x), 0, 1), Math.PI * Math.LN2 / 8));
dit("équation et arctan", !solution([-2, .3, 1.7], (y, x) => Math.abs((1 + x * x) * der(y, x) + 2 * x * y(x) - 1 / (1 + x * x)), x => (Math.atan(x) + .8) / (1 + x * x)));
dit("rumeur", !solution([0, 1, 3], (y, t) => Math.abs(der(y, t) - .7 * y(t) * (1 - y(t))), t => 1 / (1 + (1 / .1 - 1) * Math.exp(-.7 * t))));
dit("changement d'inconnue", !solution([.4, 1, 3], (y, x) => Math.abs(x * x * der2(y, x) + x * der(y, x) + y(x)), x => .6 * Math.cos(Math.log(x)) - 1.1 * Math.sin(Math.log(x))));
{ const x = t => Math.exp(t) * Math.cos(2 * t), y = t => Math.exp(t) * Math.sin(2 * t); dit("spirale", [-1, .3, 1].every(t => proche(der(x, t), x(t) - 2 * y(t)) && proche(der(y, t), 2 * x(t) + y(t)))); }
{ const y = w => t => (Math.cos(w * t) - Math.cos(t)) / (1 - w * w), y1 = t => t * Math.sin(t) / 2; dit("balançoire A", [.5, 3, 9].every(t => Math.abs(der2(y(.9), t) + y(.9)(t) - Math.cos(.9 * t)) < 1e-6 && proche(y(.9)(t), 2 / (1 - .81) * Math.sin(.05 * t) * Math.sin(.95 * t))));
  dit("balançoire B", [.5, 3, 9].every(t => Math.abs(der2(y1, t) + y1(t) - Math.cos(t)) < 1e-6 && Math.abs(y(1.0001)(t) - y1(t)) < .01) && proche(y1(Math.PI / 2 + 4 * Math.PI) - y1(Math.PI / 2 + 2 * Math.PI), Math.PI));
  const A = (w, k) => 1 / Math.hypot(1 - w * w, 2 * k * w); dit("balançoire C", proche(extremum(w => A(w, .3), true, .1, 2), 1 / (.6 * Math.sqrt(1 - .09)), 1e-6) && proche(A(1, .05), 10)); }
const relus = Object.entries(E).flatMap(([id, e]) => e.exos.filter(x => !faitsNoms.has(id + x.nom)).map(x => x.nom));
if (relus.some(n => !/^Vrai ou faux/.test(n))) { ko++; console.log("Exercices non contrôlés :", relus.filter(n => !/^Vrai ou faux/.test(n)).join(", ")); }
console.log(ko ? `\n${ko} écart(s).` : `Chapitre 4 : ${faits} calculs refaits, aucun écart. Les huit séries « vrai ou faux » sont relues, pas recalculées.`);
process.exitCode = ko ? 1 : 0;
