"use strict";
/* Figures à manipuler du chapitre 21. Même cadre que js/figures.js (poserFigure). Réutilise planEv, nb1, vue3 (figures-espaces.js), caseMat, versFin,
   texteSvg, mN, borne13 (figures-determinants.js), dia20 et, des exercices, mP, mS, mI, mPuis, pT, pEv, facX, vCo. */

const courbe21 = (f, a, b, X, Y, n = 160) => { let g = ""; for (let k = 0; k <= n; k++) { const x = a + (b - a) * k / n; g += (k ? "L" : "M") + X(x).toFixed(1) + " " + Math.max(-900, Math.min(900, Y(f(x)))).toFixed(1); } return g; };

/* 21.1 : P(u) multiplie chaque composante propre par P(λ). */
FIGURES.evalfig = F => {
  let i = 0; const L = [[0, 1], [0, 0, 1], [-1, 0, 1], [0, -2, 1], [-2, -1, 1]], V = [[1, .4], [-.4, 1]];
  F.choix(L.map(p => T`$P=${pT(p)}$`.replace("{2}", "2")), 0, v => { i = v; });
  return () => {
    const p = L[i], a = pEv(p, 2), b = pEv(p, -1), large = F.W > 520, w1 = large ? F.W * .42 : F.W, h1 = large ? 270 : 180, h2 = 270, x0 = large ? w1 : 0, y0 = large ? 0 : h1, h = large ? 270 : h1 + h2, u1 = Math.min(w1 / 6.4, 44), X = x => w1 / 2 + (x - .5) * u1, Y = y => h1 * .62 - y * h1 / 9;
    const u = Math.min((F.W - x0 - 16) / 9, 34), PX = v => x0 + (F.W - x0) * .42 + v[0] * u, PY = v => y0 + h2 * .8 - v[1] * u, pt = v => [PX(v), PY(v)], O = pt([0, 0]), A1 = V[0].map(z => a * z), B1 = V[1].map(z => b * z), x = vCo([1, 1], V), y = vCo([1, 1], [A1, B1]);
    const lon = (v, c) => ligne(...pt(v.map(z => -1.2 * z)), ...pt(v.map(z => 4.6 * z)), c);
    F.svg(h, `<svg x="0" y="0" width="${w1}" height="${h1}">` + ligne(6, Y(0), w1 - 6, Y(0), "s-axe") + ligne(X(0), 6, X(0), h1 - 6, "s-axe") + `<path class="s-courbe" d="${courbe21(z => pEv(p, z), -2.4, 3.4, X, Y)}"/>` + ligne(X(2), Y(0), X(2), Y(a), "s-tiret") + ligne(X(-1), Y(0), X(-1), Y(b), "s-tiret") + rond(X(2), Y(a), 6, "garde") + rond(X(-1), Y(b), 6, "temoin") + texteSvg(X(2), Y(0) + 17, "2") + texteSvg(X(-1), Y(0) + (b < 0 ? -8 : 17), "−1") + "</svg>" + lon(V[0], "s-lim") + lon(V[1], "s-seuil") + versFin(O, pt(x), "s-tiret", 0) + (a ? versFin(O, pt(A1), "s-courbe", 0) : "") + (b ? versFin(O, pt(B1), "s-escalier", 0) : "") + (a && b ? ligne(...pt(A1), ...pt(y), "s-lien") + ligne(...pt(B1), ...pt(y), "s-lien") + versFin(O, pt(y), "s-lineaire", 0) : "") + (!a && !b ? rond(...O, 7, "temoin") : ""));
    F.etiq(PX(V[0].map(z => 4.3 * z)), PY(V[0].map(z => 4.3 * z)) + 18, "E_2", "analyse", "c"); F.etiq(PX(V[1].map(z => 4.3 * z)) - 20, PY(V[1].map(z => 4.3 * z)), "E_{-1}", "algebre", "c"); F.etiq(PX(x) + 12, PY(x) + (Math.hypot(x[0] - y[0], x[1] - y[1]) < 1.1 ? 14 : -12), "x", "encre2"); if (a || b) F.etiq(borne13(PX(y) + (b ? 8 : 0), 30, F.W - 60), borne13(PY(y) - 16, 12, h - 12), "P(u)(x)", "lineaire", b ? "" : "c");
    F.tete(formule(T`P(2)=${a}\quad P(-1)=${b}`)); const s = (c, v) => c === 1 ? v : c === -1 ? "-" + v : c + v;
    F.phrase(T`$x=x_1+x_2$ avec $u(x_1)=2x_1$ et $u(x_2)=-x_2$. Donc $P(u)(x)=P(2)\,x_1+P(-1)\,x_2${a && b ? `=${s(a, "x_1")}${b < 0 ? "-" : "+"}${s(Math.abs(b), "x_2")}` : a ? `=${s(a, "x_1")}` : b ? `=${s(b, "x_2")}` : "=0"}$. ${!a && !b ? T`$P$ s'annule en $2$ et en $-1$ : $P(u)$ est nul sur tout le plan.` : !a || !b ? T`Une des valeurs propres est racine de $P$ : la composante correspondante disparaît.` : T`Les droites propres sont les mêmes pour $u$ et pour $P(u)$. Seules les valeurs propres changent.`}`);
    F.alt(`Courbe de P, qui vaut ${a} en 2 et ${b} en -1. À côté, un vecteur x décomposé sur deux droites propres, et son image par P(u).`);
  };
};

/* 21.2 : quelle matrice est annulée par quel polynôme ? */
FIGURES.annulfig = F => {
  let i = 0, j = 0; const M = [["Projection", [[1, 1], [0, 0]]], ["Symétrie", [[0, 1], [1, 0]]], ["Quart de tour", [[0, -1], [1, 0]]], ["De carré nul", [[0, 1], [0, 0]]]], P = [[0, -1, 1], [-1, 0, 1], [1, 0, 1], [0, 0, 1]];
  F.choix(M.map(m => m[0]), 0, v => { i = v; }); F.choix(P.map(p => `$${pT(p).replace("{2}", "2")}$`), 0, v => { j = v; });
  return () => {
    const A = M[i][1], B = pA21(P[j], A), z = B.flat().every(x => !x), c = Math.min(58, (F.W - 70) / 4), H = 46, h = 150, x1 = F.W / 2 - 2 * c - 26, x2 = F.W / 2 + 26;
    F.svg(h, caseMat(A, x1, 42, c, H, () => "") + caseMat(B, x2, 42, c, H, () => z ? "paye" : "sel") + versFin([F.W / 2 - 17, 42 + H], [F.W / 2 + 17, 42 + H], "s-escalier", 0));
    F.etiq(x1 + c, 20, "A", "encre", "c"); F.etiq(x2 + c, 20, "P(A)", z ? "analyse" : "algebre", "c");
    F.tete(formule(T`P(A)=${tP21(P[j], 2)}`) + `<span class="n">${z ? "nul" : "pas nul"}</span>`);
    F.phrase(z ? T`$P$ annule $A$. ${[T`Une projection laisse fixe ce qu'elle a déjà projeté : $A^2=A$.`, T`Une symétrie appliquée deux fois ramène au départ : $A^2=I_2$.`, T`Deux quarts de tour font un demi-tour : $A^2=-I_2$.`, T`$A\neq0$, et pourtant $A^2=0$.`][i]}` : T`$P$ n'annule pas $A$. Un seul de ces quatre polynômes convient : lequel ?`);
    F.alt(`Matrice ${M[i][0].toLowerCase()} et résultat de P(A) : ${z ? "la matrice nulle" : "une matrice non nulle"}.`);
  };
};

/* 21.3 : le reste de X^k par (X-a)(X-b) est la corde de la courbe y = x^k. */
FIGURES.cordefig = F => {
  let k = 3, a = -4, b = 8; F.regle(v => formule(`k=${v}`), 0, 8, 1, k, v => { k = v; }); F.regle(v => formule(`a=${nb1(v / 8)}`), -10, 10, 1, a, v => { a = v; }); F.regle(v => formule(`b=${nb1(v / 8)}`), -10, 10, 1, b, v => { b = v; });
  return () => {
    const p = a / 8, q = b / 8, f = x => x ** k, dble = a === b, al = dble ? (k ? k * p ** (k - 1) : 0) : (f(q) - f(p)) / (q - p), be = f(p) - al * p, h = 290, R = planEv(F, h, Math.min((F.W - 16) / 3.6, 96), 0, .2), g = x => al * x + be;
    F.svg(h, R.dans("cad-co", R.axes() + `<path class="s-courbe" fill="none" d="${courbe21(f, -1.8, 1.8, R.X, R.Y)}"/>` + ligne(R.X(-3), R.Y(g(-3)), R.X(3), R.Y(g(3)), "s-escalier") + rond(...R.pt([p, f(p)]), 7, "temoin") + (dble ? "" : rond(...R.pt([q, f(q)]), 7, "temoin")) + ligne(R.X(p), R.Y(0), R.X(p), R.Y(f(p)), "s-tiret") + ligne(R.X(q), R.Y(0), R.X(q), R.Y(f(q)), "s-tiret")));
    F.etiq(R.X(p), R.Y(0) + (f(p) < -.05 ? -13 : 15), dble ? "a=b" : "a", "algebre", "c"); if (!dble) F.etiq(R.X(q), R.Y(0) + (f(q) < -.05 ? -13 : 15), "b", "algebre", "c");
    const d2 = x => nb1(Math.round(x * 100) / 100 + 0), eg = v => Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; F.tete(formule(T`A^{${k}}${eg(al) && eg(be) ? "=" : T`\approx`}${d2(al)}\,A${be < -.005 ? "-" : "+"}${d2(Math.abs(be))}\,I`));
    F.phrase(dble ? T`$a=b$ : la corde devient la <strong>tangente</strong> en $a$. Son coefficient directeur est $ka^{k-1}$ : c'est la dérivée de $X^k$ qui sert.` : k < 2 ? T`Pour $k=${k}$, la courbe est déjà une droite : le reste est $${k ? "X" : "1"}$ lui-même.` : T`La courbe bleue est $y=x^{${k}}$. La corde rose, entre $a$ et $b$, est la courbe du reste $R_k$ : $A^{${k}}=R_k(A)$ dès que $(X-a)(X-b)$ annule $A$. Rapproche $a$ et $b$.`);
    F.alt(`Courbe de x puissance ${k} et ${dble ? "sa tangente" : "sa corde"} aux abscisses ${virg(p)} et ${virg(q)}. Reste : ${virg(al)} X plus ${virg(be)}.`);
  };
};

/* 21.4 : P est la somme des y_i L_i. */
FIGURES.lagrange2fig = F => {
  const x = [-2, 0, 2], y = [1, 3, -1], C = ["s-seuil", "s-tiret", "s-lineaire"]; [0, 1, 2].forEach(i => F.regle(v => formule(`P(${x[i]})=${v}`), -3, 3, 1, y[i], v => { y[i] = v; }));
  return () => {
    const l = [t => t * (t - 2) / 8, t => 1 - t * t / 4, t => t * (t + 2) / 8], f = t => y.reduce((s, c, i) => s + c * l[i](t), 0), h = 290, R = planEv(F, h, Math.min((F.W - 16) / 7.4, 44)), a = (y[0] + y[2]) / 8 - y[1] / 4, b = (y[2] - y[0]) / 4;
    F.svg(h, R.dans("cad-la", R.axes() + l.map((g, i) => y[i] ? `<path class="${C[i]}" fill="none" d="${courbe21(t => y[i] * g(t), -3.6, 3.6, R.X, R.Y)}"/>` : "").join("") + `<path class="s-courbe" d="${courbe21(f, -3.6, 3.6, R.X, R.Y)}"/>` + x.map((t, i) => rond(...R.pt([t, y[i]]), 7, "temoin")).join(""))); x.forEach((t, i) => F.etiq(R.X(t) + (i === 1 ? 12 : 0), R.Y(0) + (y[i] < 0 || i === 1 ? -14 : 15), String(t), "encre2", i === 1 ? "" : "c"));
    const te = (c, m) => c ? `${c < 0 ? "-" : "+"}${Math.abs(c) === 1 && m ? "" : vir(Math.abs(c), 3)}${m}` : "", s = (te(a, "X^2") + te(b, "X") + te(y[1], "")).replace(/^\+/, "") || "0"; F.tete(formule(`P=${s}`));
    F.phrase(T`En bleu épais, $P=${lin(y, ["L_0", "L_1", "L_2"])}$. Les trois courbes fines sont les termes de cette somme : chacune passe par un des trois points, et s'annule aux deux autres abscisses. Change une seule valeur : une seule courbe fine bouge.`);
    F.alt(`Polynôme de degré au plus 2 passant par les points d'abscisses -2, 0 et 2, d'ordonnées ${y.join(", ")}.`);
  };
};

/* 21.5 : u²(x) = tr(u) u(x) - det(u) x. */
FIGURES.cayleyfig = F => {
  let t = 2, d = 2; F.regle(v => formule(T`\mathrm{tr}(u)=${nb1(v / 2)}`), -4, 4, 1, t, v => { t = v; }); F.regle(v => formule(T`\det(u)=${nb1(v / 2)}`), -4, 4, 1, d, v => { d = v; });
  return () => {
    const T0 = t / 2, D = d / 2, x = [2, .3], y = [.5, 1.6], a = y.map(v => T0 * v), b = x.map(v => -D * v), z = vCo([1, 1], [a, b]), h = 330, R = planEv(F, h, Math.min((F.W - 16) / 12, 40)), O = R.pt([0, 0]);
    F.svg(h, R.dans("cad-ch", R.droite(x, "s-lien") + R.droite(y, "s-lien") + (T0 && D ? ligne(...R.pt(a), ...R.pt(z), "s-tiret") + ligne(...R.pt(b), ...R.pt(z), "s-tiret") : "") + (T0 ? rond(...R.pt(a), 5) : "") + (D ? rond(...R.pt(b), 5) : "") + versFin(O, R.pt(x), "s-courbe", 0) + versFin(O, R.pt(y), "s-lineaire", 0) + (T0 || D ? versFin(O, R.pt(z), "s-escalier", 0) : rond(...O, 7, "temoin"))));
    F.etiq(R.X(2) + 10, R.Y(.3) + 16, "x", "analyse"); F.etiq(R.X(.5) - 28, R.Y(1.6) - 14, "u(x)", "lineaire", "c"); if (T0 || D) { const n = Math.hypot(...z); F.etiq(borne13(R.X(z[0]) + 26 * z[0] / n, 26, F.W - 28), borne13(R.Y(z[1]) - 18 * z[1] / n + (Math.abs(z[1]) < .5 ? 16 : 0), 12, h - 12), "u^2(x)", "algebre", "c"); }
    const c = (k, v) => k === 1 ? v : k === -1 ? "-" + v : nb1(k) + T`\,` + v, s = [T0 ? c(T0, "u(x)") : "", D ? c(-D, "x") : ""].filter(Boolean).join("+").replace("+-", "-") || "0"; F.tete(formule(`u^2(x)=${s}`));
    F.phrase(T0 || D ? T`Connaître $x$, $u(x)$, la trace et le déterminant suffit pour placer $u^2(x)$ : c'est le sommet d'un parallélogramme. En recommençant avec $u(x)$ et $u^2(x)$, on obtient $u^3(x)$, puis tous les autres.` : T`Trace et déterminant nuls : $u^2(x)=0$, quel que soit $x$. $u$ n'est pourtant pas nul.`);
    F.alt(`Vecteurs x, u(x) et u au carré de x, égal à ${virg(T0)} u(x) moins ${virg(D)} x.`);
  };
};

/* 21.6 : les racines de l'annulateur dans le plan complexe. */
FIGURES.racinesfig = F => {
  let i = 0; const r3 = Math.sqrt(3) / 2, L = [["X^2-1", [[1, 0], [-1, 0]], 0], ["X^2+1", [[0, 1], [0, -1]], 1], ["X^3-4X", [[0, 0], [2, 0], [-2, 0]], 0], ["X^3-1", [[1, 0], [-.5, r3], [-.5, -r3]], 1], ["(X-1)^2", [[1, 0, 2]], 2], ["X^6-1", [0, 1, 2, 3, 4, 5].map(k => [Math.cos(k * Math.PI / 3), k % 3 ? Math.sin(k * Math.PI / 3) : 0]), 1]];
  F.choix(L.map(l => `$${l[0]}$`), 0, v => { i = v; });
  return () => {
    const [n, z, v] = L[i], h = 270, R = planEv(F, h, Math.min((F.W - 16) / 5.6, 74)), O = R.pt([0, 0]);
    F.svg(h, R.dans("cad-ra", R.axes() + `<circle class="s-lien" fill="none" cx="${O[0]}" cy="${O[1]}" r="${(R.X(1) - R.X(0)).toFixed(1)}"/>` + z.map(p => (p[2] ? `<circle class="s-escalier" fill="none" cx="${R.X(p[0]).toFixed(1)}" cy="${R.Y(p[1]).toFixed(1)}" r="13"/>` : "") + rond(...R.pt(p), 7, p[1] ? "temoin" : "garde")).join("")));
    F.etiq(R.X(1) + 9, R.Y(0) + 16, "1", "encre2"); F.etiq(R.X(0) + 8, R.Y(1) - 14, "i", "encre2"); if (z[0][2]) F.etiq(R.X(1) + 20, R.Y(0) - 20, T`\text{racine double}`, "algebre");
    F.tete(formule(`P=${n}`) + `<span class="n">${["sur ℝ et sur ℂ", "sur ℂ", "on ne peut rien dire"][v]}</span>`);
    F.phrase([T`Racines simples, toutes réelles (en bleu) : si $P$ annule $A\in\mathcal{M}_n(\mathbb{R})$, $A$ est diagonalisable sur $\mathbb{R}$, et sur $\mathbb{C}$.`, T`Racines simples, mais certaines ne sont pas réelles (en rose) : si $P$ annule $A$, $A$ est diagonalisable sur $\mathbb{C}$. Sur $\mathbb{R}$, elle peut l'être ou non.`, T`$1$ est racine double. $I_n$ est annulée par $P$, et elle est diagonale. $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ aussi, et elle n'est pas diagonalisable. Ce polynôme ne suffit pas pour conclure.`][v]);
    F.alt(`Racines du polynôme dans le plan complexe : ${z.length} racine${z.length > 1 ? "s" : ""}${v === 2 ? ", double" : ""}. ${["Toutes réelles et simples", "Simples, pas toutes réelles", "Une racine double"][v]}.`);
  };
};

/* 21.7 : à partir de quel exposant le produit est-il nul ? */
FIGURES.minimalfig = F => {
  let j = 1, k = 1; F.choix([T`aucun $1$`, T`un $1$`, T`deux $1$`], 1, v => { j = v; }); F.regle(v => formule(`k=${v}`), 1, 3, 1, k, v => { k = v; });
  return () => {
    const A = [[2, j > 0 ? 1 : 0, 0, 0], [0, 2, j > 1 ? 1 : 0, 0], [0, 0, 2, 0], [0, 0, 0, 3]], B = nz13(mP(mPuis(mS(1, A, -2, mI(4)), k), mS(1, A, -3, mI(4)))), z = B.flat().every(x => !x), m = j + 1, large = F.W > 480, c = Math.min(large ? 46 : 58, (large ? F.W / 2 - 24 : F.W - 40) / 4), H = 36, h = large ? 4 * H + 44 : 8 * H + 84, x1 = large ? F.W / 4 - 2 * c : F.W / 2 - 2 * c, x2 = large ? F.W * 3 / 4 - 2 * c : x1, y2 = large ? 36 : 4 * H + 76;
    F.svg(h, caseMat(A, x1, 36, c, H, (a, b) => a < 3 && b === a + 1 && A[a][b] ? "sel" : "") + caseMat(B, x2, y2, c, H, (a, b) => z ? "paye" : B[a][b] ? "sel" : ""));
    F.etiq(x1 + 2 * c, 16, "A", "encre", "c"); F.etiq(x2 + 2 * c, y2 - 20, T`(A-2I_4)${k > 1 ? `^${k}` : ""}(A-3I_4)`, z ? "analyse" : "algebre", "c");
    F.tete(formule(T`\chi_A=(X-2)^3(X-3)`) + `<span class="n">${formule(T`\pi_A=(X-2)${m > 1 ? `^${m}` : ""}(X-3)`)}</span>`);
    F.phrase(z ? (k === m ? T`Le produit est nul pour la première fois : $\pi_A=(X-2)${m > 1 ? `^${m}` : ""}(X-3)$. ${m === 1 ? T`Les racines sont simples : $A$ est diagonalisable.` : T`$2$ est racine multiple de $\pi_A$ : $A$ n'est pas diagonalisable.`}` : T`Le produit est nul, mais il l'était déjà pour un exposant plus petit : ce n'est pas le polynôme minimal.`) : T`Le produit n'est pas nul. Augmente $k$ : il le sera au plus tard pour $k=3$, d'après Cayley-Hamilton.`);
    F.alt(`Matrice de taille 4 avec ${j} coefficient${j > 1 ? "s" : ""} égal à 1 au-dessus de la diagonale. Pour k = ${k}, le produit est ${z ? "nul" : "non nul"}.`);
  };
};

/* 21.8 : quart de tour autour d'un axe, x = composante sur l'axe + composante dans le plan. */
FIGURES.noyauxfig = F => {
  let k = 0; F.regle(v => formule(`k=${v}`), 0, 8, 1, k, v => { k = v; });
  return () => {
    const h = 300, u = Math.min(F.W / 6.4, 62), W = vue3(F, h, u, .5), V = p => { const q = W(p); return [q[0], q[1] + 34]; }, O = V([0, 0, 0]), y = [0, 0, 2.1], z0 = [2, .5], rot = (v, n) => { for (let i = 0; i < n % 4; i++) v = [-v[1], v[0]]; return v; }, z = [...rot(z0, k), 0], x = vCo([1, 1], [y, z]), cer = (r, zz) => { let g = ""; for (let i = 0; i <= 60; i++) { const a = i * Math.PI / 30; g += (i ? "L" : "M") + V([r * Math.cos(a), r * Math.sin(a), zz]).map(t => t.toFixed(1)).join(" "); } return g; }, rr = Math.hypot(...z0);
    F.svg(h, `<path class="s-plan-f" d="${cer(2.7, 0)}Z"/><path class="s-lien" fill="none" d="${cer(rr, 2.1)}"/>` + ligne(...V([0, 0, -1.2]), ...V([0, 0, 3.1]), "s-lim") + ligne(...V(y), ...V(x), "s-tiret") + ligne(...V(z), ...V(x), "s-tiret") + versFin(O, V(z), "s-lineaire", 0) + versFin(O, V(y), "s-courbe", 0) + versFin(O, V(x), "s-escalier", 0));
    F.etiq(V(y)[0] - 14, V(y)[1] + 4, "y", "analyse", "g"); const q = V(z), g = V(x); F.etiq(borne13(q[0] + (q[0] < O[0] ? -22 : 22), 22, F.W - 24), q[1] + 12, k ? `u^{${k}}(z)` : "z", "lineaire", "c"); F.etiq(borne13(g[0] + (g[0] < O[0] ? -24 : 24), 24, F.W - 26), g[1] - 13, k ? `u^{${k}}(x)` : "x", "algebre", "c");
    F.tete(formule(T`\mathbb{R}^3=\mathrm{Ker}(u-\mathrm{id})\oplus\mathrm{Ker}(u^2+\mathrm{id})`));
    F.phrase(T`$u$ est le quart de tour autour de l'axe bleu : $(X-1)(X^2+1)$ l'annule. $x=y+z$, avec $y$ sur l'axe, où $u(y)=y$, et $z$ dans le plan, où $u^2(z)=-z$. ${k === 0 ? T`Augmente $k$ pour appliquer $u$.` : T`Quand on applique $u$, $y$ ne bouge pas et $z$ tourne dans son plan : chaque morceau vit sa vie.`}`);
    F.alt(`Quart de tour autour d'un axe, appliqué ${k} fois à un vecteur. La composante sur l'axe ne bouge pas, celle du plan tourne.`);
  };
};

/* 21.9 : les chaînes d'un nilpotent de R^5, et le noyau de u^k. */
FIGURES.chainefig = F => {
  let i = 1, k = 1; const L = [[5], [3, 2], [3, 1, 1], [2, 2, 1]]; F.choix(["5", "3 + 2", "3 + 1 + 1", "2 + 2 + 1"], 1, v => { i = v; }); F.regle(v => formule(`k=${v}`), 1, 5, 1, k, v => { k = v; });
  return () => {
    const c = L[i], H = 54, h = c.length * H + 14, w = Math.min(46, (F.W - 40) / 9.4), g = Math.min(40, (F.W - 50 - 5 * w) / 5.4), x0 = Math.max(26, (F.W - 5 * (w + g) - 24) / 2); let s = "", n = 0; const E = [];
    c.forEach((l, r) => { const y = 14 + r * H; E.push([x0, y + 18, "0", "encre2"]); for (let j = 0; j < l; j++) { n++; const x = x0 + 24 + g + j * (w + g); s += `<rect class="s-case ${j < k ? "paye" : ""}" x="${x}" y="${y}" width="${w}" height="36" rx="3"/>` + versFin([x - 3, y + 18], [x - g + 3, y + 18], "s-escalier", 0); E.push([x + w / 2, y + 18, `e_${n}`, "encre"]); } });
    const dim = c.reduce((t, l) => t + Math.min(l, k), 0); F.svg(h, s); E.forEach(e => F.etiq(...e, "c")); F.tete(formule(T`\dim\mathrm{Ker}\,u${k > 1 ? `^${k}` : ""}=${dim}`) + `<span class="n">indice ${c[0]}</span>`);
    F.phrase(T`Chaque flèche est une application de $u$ : un vecteur est envoyé sur le précédent, et le premier de la chaîne sur $0$. ${dim === 5 ? T`Tout a disparu : $u${k > 1 ? `^${k}` : ""}=0$${k > c[0] ? T`, et c'était déjà vrai pour $k=${c[0]}$` : T`, et $${k}$ est l'indice de nilpotence`}.` : T`Les cases bleues sont les vecteurs que $u${k > 1 ? `^${k}` : ""}$ envoie sur $0$ : ils forment une base du noyau.`}`);
    F.alt(`Chaînes de longueurs ${c.join(", ")} dans un espace de dimension 5. Le noyau de u puissance ${k} est de dimension ${dim}.`);
  };
};

/* 21.10 : les noyaux grandissent jusqu'à la multiplicité, puis s'arrêtent. */
FIGURES.caracfig = F => {
  let j = 1; F.choix([T`aucun $1$`, T`un $1$`, T`deux $1$`], 1, v => { j = v; });
  return () => {
    const A = [[2, j > 0 ? 1 : 0, 0, 0], [0, 2, j > 1 ? 1 : 0, 0], [0, 0, 2, 0], [0, 0, 0, 5]], d = [1, 2, 3, 4].map(k => Math.min(3, 3 - j + (k - 1) * (j ? 1 : 0))), large = F.W > 480, c = Math.min(46, (large ? F.W * .45 - 10 : F.W - 60) / 4), H = 36, h1 = 4 * H + 16, h = large ? 196 : h1 + 186, x1 = large ? 4 : F.W / 2 - 2 * c, bx = large ? F.W * .5 : 20, bw = (F.W - bx - 14) / 4, by = large ? 4 : h1 + 4, Y = v => by + 150 - v * 38;
    F.svg(h, caseMat(A, x1, 8, c, H, (a, b) => b === a + 1 && A[a][b] ? "sel" : a < 3 && b < 3 && a === b ? "paye" : "") + ligne(bx, Y(0), F.W - 8, Y(0), "s-axe") + ligne(bx, Y(3), F.W - 8, Y(3), "s-tiret") + d.map((v, i) => `<rect class="s-case paye" x="${bx + i * bw + bw * .2}" y="${Y(v)}" width="${bw * .6}" height="${v * 38}"/>` + texteSvg(bx + (i + .5) * bw, Y(v) + 19, v) + texteSvg(bx + (i + .5) * bw, Y(0) + 18, `k = ${i + 1}`)).join(""));
    F.tete(formule(T`\dim\mathrm{Ker}(A-2I_4)^k`) + `<span class="n">multiplicité ${formule("3")}</span>`);
    F.phrase(j === 0 ? T`Dès $k=1$, le noyau est de dimension $3$ : le sous-espace propre est déjà le sous-espace caractéristique, et $A$ est diagonalisable.` : T`Pour $k=1$, le sous-espace propre n'est que de dimension $${3 - j}$. En augmentant $k$, le noyau grandit, atteint la multiplicité $3$ pour $k=${j + 1}$, puis ne bouge plus : c'est le sous-espace caractéristique.`);
    F.alt(`Dimensions du noyau de (A - 2I) puissance k pour k de 1 à 4 : ${d.join(", ")}. La multiplicité de 2 est 3.`);
  };
};
