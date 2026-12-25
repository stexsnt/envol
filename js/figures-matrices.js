"use strict";
/* Figures à manipuler du chapitre 9. Même cadre que js/figures.js (poserFigure). Réutilise texteSvg, avecMoins, versFin
   (figures-arithmetique.js), repereF, vir (figures-techniques.js) et, des exercices, mP, mS, mTr, mI, mPuis, mT, eAj, eMul, eEch. */

/* Une matrice dessinée case par case. cl(i, j) : classe de la case ; txt : texte affiché. */
const caseMat = (M, x, y, c, h, cl = () => "", txt = v => avecMoins(v)) => M.map((l, i) => l.map((v, j) => { const k = cl(i, j) || ""; return `<rect class="s-case ${k}" x="${(x + j * c).toFixed(1)}" y="${(y + i * h).toFixed(1)}" width="${(c - 3).toFixed(1)}" height="${h - 3}"/>` + texteSvg(x + j * c + (c - 3) / 2, y + i * h + (h - 3) / 2, txt(v, i, j), k === "sel" ? "sel" : ""); }).join("")).join("");

/* 9.1 : le produit posé en équerre. On choisit une case du résultat. */
FIGURES.produitmat = F => {
  let k = 0, i = 1, j = 2, sens = 0;
  const L = [{ n: "Un exemple", A: [[2, 1, 0], [-1, 3, 2], [0, 1, 4]], B: [[1, 0, 2], [3, -1, 1], [0, 2, -2]] }, { n: T`$E_{1,2}$ et $E_{2,3}$`, A: [[0, 1, 0], [0, 0, 0], [0, 0, 0]], B: [[0, 0, 0], [0, 0, 1], [0, 0, 0]] }, { n: T`$I_3$ et $B$`, A: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], B: [[1, 0, 2], [3, -1, 1], [0, 2, -2]] }];
  F.choix(L.map(l => l.n), 0, v => { k = v; }); F.choix(["$AB$", "$BA$"], 0, v => { sens = v; });
  F.regle(v => `ligne ${formule("i=" + v)}`, 1, 3, 1, i, v => { i = v; }); F.regle(v => `colonne ${formule("j=" + v)}`, 1, 3, 1, j, v => { j = v; });
  return () => {
    const { A, B } = L[k], X = sens ? B : A, Y = sens ? A : B, P = mP(X, Y), Q2 = mP(Y, X), c = Math.min(52, (F.W - 26) / 6), h = 34, x0 = (F.W - 6 * c - 20) / 2, x1 = x0 + 3 * c + 20, y1 = 3 * h + 18, nx = sens ? "B" : "A", ny = sens ? "A" : "B", t = X[i - 1].map((a, m) => T`${m ? pn(a) : a}\times${pn(Y[m][j - 1])}`).join("+");
    F.svg(6 * h + 22, caseMat(X, x0, y1, c, h, a => a === i - 1 ? "paye" : "") + caseMat(Y, x1, 2, c, h, (a, b) => b === j - 1 ? "paye" : "") + caseMat(P, x1, y1, c, h, (a, b) => a === i - 1 && b === j - 1 ? "sel" : ""));
    F.etiq(x0 + 1.5 * c, y1 - 18, nx, "analyse", "c"); F.etiq(x1 - 12, 1.5 * h, ny, "analyse", "g");
    F.tete(formule(T`(${nx}${ny})_{${i},${j}}=${t}=${P[i - 1][j - 1]}`));
    F.phrase(T`La ligne $${i}$ de $${nx}$ rencontre la colonne $${j}$ de $${ny}$. ${plat(P) === plat(Q2) ? "Ici, les deux produits sont égaux." : T`Change l'ordre : on n'obtient pas la même matrice.`}`);
    F.alt(`Produit de deux matrices de taille 3. Le coefficient ligne ${i}, colonne ${j} du produit vaut ${avecMoins(P[i - 1][j - 1])}.`);
  };
};

/* 9.2 : une matrice, son miroir, et ses deux morceaux. */
FIGURES.miroirmat = F => {
  let k = 0, v = 0; const L = [[[2, 7, -1, 4], [1, 0, 3, 6], [5, -3, 4, 2], [0, 2, 8, -2]], [[1, 4, 2, 0], [4, 3, -2, 5], [2, -2, 0, 1], [0, 5, 1, 6]], [[0, 3, -5, 1], [-3, 0, 2, 4], [5, -2, 0, -6], [-1, -4, 6, 0]]];
  F.choix(["Quelconque", "Symétrique", "Antisymétrique"], 0, x => { k = x; }); F.choix(["$M$", T`$M^\top$`, "$S$", "$A$"], 0, x => { v = x; });
  return () => {
    const M = L[k], N = mTr(M), S = mS(.5, M, .5, N), A = mS(.5, M, -.5, N), R = [M, N, S, A][v], c = Math.min(62, (F.W - 10) / 4), h = 44, x0 = (F.W - 4 * c) / 2;
    F.svg(4 * h + 6, caseMat(R, x0, 3, c, h, (i, j) => i === j ? "" : i < j ? "paye" : "sel", x => virg(x, Number.isInteger(x) ? 0 : 1)));
    F.tete([formule("M"), formule(T`M^\top`), formule(T`S=\frac12(M+M^\top)`), formule(T`A=\frac12(M-M^\top)`)][v]);
    F.phrase([k === 0 ? T`Chaque case bleue fait face à une case dorée, de l'autre côté de la diagonale. Ici, elles n'ont rien à voir. Touche $M^\top$ : elles s'échangent.` : k === 1 ? T`Deux cases qui se font face sont égales : $M^\top=M$.` : T`Deux cases qui se font face sont opposées, et la diagonale est nulle : $M^\top=-M$.`, T`Les lignes sont devenues les colonnes. La diagonale n'a pas bougé.`, k === 2 ? T`La partie symétrique d'une matrice antisymétrique est nulle.` : T`Chaque case est la moyenne des deux cases de $M$ qui se font face : $S$ est symétrique.`, k === 1 ? T`La partie antisymétrique d'une matrice symétrique est nulle.` : T`Chaque case est la moitié de l'écart entre les deux cases de $M$ qui se font face. Et $S+A=M$.`][v]);
    F.alt(`${["La matrice M", "La transposée de M", "La partie symétrique de M", "La partie antisymétrique de M"][v]} : ${R.map(l => l.map(x => virg(x, Number.isInteger(x) ? 0 : 1)).join(" ")).join(" ; ")}.`);
  };
};

/* 9.3 : l'image d'une lettre F par les puissances de A. */
FIGURES.imagemat = F => {
  let i = 0, k = 1; const L = [{ n: "Tourne", A: [[0, -1], [1, 1]] }, { n: "Glisse", A: [[1, .5], [0, 1]], t: [["1", T`\frac12`], ["0", "1"]] }, { n: "Étire", A: [[1.25, 0], [0, .8]], t: [[T`\frac54`, "0"], ["0", T`\frac45`]] }, { n: "Projette", A: [[.5, .5], [.5, .5]], t: [[T`\frac12`, T`\frac12`], [T`\frac12`, T`\frac12`]] }, { n: "S'annule", A: [[0, 1], [0, 0]] }];
  const lettre = [[.3, 0], [.3, 2], [1.5, 2], [1.5, 1.55], [.75, 1.55], [.75, 1.2], [1.3, 1.2], [1.3, .75], [.75, .75], [.75, 0]];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`k=${v}`), 0, 6, 1, k, v => { k = v; });
  return () => {
    const { A, t } = L[i], P = mPuis(A, k), h = 280, x1 = i === 0 ? 3.7 : i === 1 ? 8 : i === 2 ? 6.2 : 3.2, x0 = i === 0 ? -3.7 : -1.2, y1 = i === 0 ? 3.7 : 2.6, y0 = i === 0 ? -3.7 : -.8, u = Math.min((F.W - 16) / (x1 - x0), (h - 16) / (y1 - y0)), X = x => F.W / 2 + (x - (x0 + x1) / 2) * u, Y = y => h / 2 - (y - (y0 + y1) / 2) * u, che = M => "M" + lettre.map(([x, y]) => `${X(M[0][0] * x + M[0][1] * y).toFixed(1)} ${Y(M[1][0] * x + M[1][1] * y).toFixed(1)}`).join("L") + "Z", e = x => Number.isInteger(x) ? String(x) : vir(x, 2);
    F.svg(h, ligne(4, Y(0), F.W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe") + `<path class="s-bande" d="${che(mI(2))}"/><path class="s-courbe" d="${che(P)}"/>` + rond(X(0), Y(0), i === 4 && k > 1 ? 7 : 3.5, i === 4 && k > 1 ? "temoin" : ""));
    F.tete(formule(T`A=${mT(t || A)}`) + `<span class="n">${formule(T`${k === 1 ? "A" : `A^{${k}}`}${P.flat().every(x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9) ? "=" : T`\approx`}${mT(P.map(l => l.map(e)))}`)}</span>`);
    F.phrase([k === 6 ? T`$A^6=I_2$ : la lettre est revenue. Ensuite, tout recommence.` : k === 3 ? T`$A^3=-I_2$ : c'est un demi-tour.` : T`$A$ n'est pas exactement une rotation, elle déforme un peu. Mais $A^6=I_2$ : va jusqu'à $k=6$.`, T`$A=I_2+N$ avec $N^2=0$, donc $A^k=I_2+kN$. Les hauteurs ne changent pas, et le décalage est proportionnel à $k$.`, T`$A$ est diagonale : $A^k$ s'obtient en élevant $\frac54$ et $\frac45$ à la puissance $k$. L'aire de la lettre, elle, ne change pas.`, k === 0 ? T`$A^0=I_2$. Augmente $k$.` : T`$A^2=A$ : une fois la lettre écrasée sur une droite, recommencer ne change plus rien.`, k < 2 ? T`Toute la lettre est envoyée sur l'axe horizontal. Encore une fois ?` : T`$A^2=0$ : toute la lettre est au point $O$. $A$ est nilpotente, et pourtant $A\neq0$.`][i]);
    F.alt(`Une lettre F et son image par la puissance ${k} d'une matrice.`);
  };
};

/* 9.4 : l'algorithme du pivot, une opération à la fois. */
FIGURES.pivotmat = F => {
  let i = 0, e = 0; const L = [
    { n: "Une solution", M: [[1, 2, -1, 2], [2, 3, 1, 9], [-1, 1, 2, 3]], E: [[oAj(2, 1, -2), eAj(3, 2, 1, -2), 0], [oAj(3, 1, 1), eAj(3, 3, 1, 1), 0], [oAj(3, 2, 3), eAj(3, 3, 2, 3), 1]] },
    { n: "Il faut échanger", M: [[0, 1, 2, 1], [1, 3, 1, 2], [2, 6, 3, 5]], E: [[oEch(1, 2), eEch(3, 1, 2), 0], [oAj(3, 1, -2), eAj(3, 3, 1, -2), 0]] },
    { n: "Une ligne nulle", M: [[1, 1, 2, 3], [2, 3, 1, 4], [1, 2, -1, 1]], E: [[oAj(2, 1, -2), eAj(3, 2, 1, -2), 0], [oAj(3, 1, -1), eAj(3, 3, 1, -1), 0], [oAj(3, 2, -1), eAj(3, 3, 2, -1), 1]] },
    { n: "Incompatible", M: [[1, 1, 2, 3], [2, 3, 1, 4], [1, 2, -1, 5]], E: [[oAj(2, 1, -2), eAj(3, 2, 1, -2), 0], [oAj(3, 1, -1), eAj(3, 3, 1, -1), 0], [oAj(3, 2, -1), eAj(3, 3, 2, -1), 1]] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; e = 0; }); F.boutons([["Opération suivante", () => { e = Math.min(L[i].E.length, e + 1); }], ["Revenir en arrière", () => { e = Math.max(0, e - 1); }]]);
  return () => {
    const { M, E } = L[i]; let R = M; for (let k = 0; k < e; k++) R = mP(E[k][1], R);
    const fini = e === E.length, c = Math.min(66, (F.W - 30) / 4), h = 44, x0 = (F.W - 4 * c - 14) / 2, pre = R.map(l => l.findIndex(x => x)), change = e ? E[e - 1][1].findIndex((l, a) => l.some((x, b) => x !== +(a === b))) : -1, cl = (a, b) => fini ? (pre[a] === b && b < 3 ? "sel" : pre[a] === 3 && b === 3 ? "init" : "") : a === change ? "paye" : "";
    F.svg(3 * h + 8, caseMat(R.map(l => l.slice(0, 3)), x0, 3, c, h, cl) + caseMat(R.map(l => [l[3]]), x0 + 3 * c + 14, 3, c, h, a => cl(a, 3)) + ligne(x0 + 3 * c + 5, 2, x0 + 3 * c + 5, 3 * h + 2, "s-lim"));
    F.tete(e ? formule(E[e - 1][0]) + `<span class="n">${formule("E=" + mT(E[e - 1][1]))}</span>` : `<span>Le système, sous forme de tableau</span>`);
    F.phrase(e === 0 ? T`À gauche du trait, $A$ ; à droite, $B$. Touche « Opération suivante ».` : !fini ? T`La ligne en bleu vient de changer. On a multiplié le tableau à gauche par $E$, qui est $I_3$ après la même opération.` : [T`Trois pivots, en doré : une seule solution. En remontant, $z=${R[2][3] / R[2][2]}$, puis $y$, puis $x$.`, T`Le premier coefficient était nul : l'échange a donné un pivot. À la fin, il y a trois pivots, donc une seule solution.`, T`Deux pivots et une ligne $0=0$ : $z$ est libre, et il y a une infinité de solutions.`, T`La dernière ligne dit $0=${R[2][3]}$ : le système est incompatible.`][i]);
    F.alt(`Tableau du système après ${e} opérations : ${R.map(l => l.map(avecMoins).join(" ")).join(" ; ")}.`);
  };
};

/* 9.5 : atteindre B en combinant les deux colonnes de A. */
FIGURES.colonnesmat = F => {
  let i = 0, x = 10, y = 10; const L = [{ n: "Une solution", C: [2, 1], D: [-1, 1], B: [3, 3] }, { n: "Aucune", C: [2, 1], D: [-2, -1], B: [1, 3] }, { n: "Une infinité", C: [2, 1], D: [-2, -1], B: [4, 2] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(v / 10, 1)}`), -30, 30, 1, x, v => { x = v; }); F.regle(v => formule(`y=${vir(v / 10, 1)}`), -30, 30, 1, y, v => { y = v; });
  return () => {
    const { C, D, B } = L[i], h = 280, u = Math.min((F.W - 20) / 12.4, 40), X = v => F.W / 2 + (v - .6) * u, Y = v => h / 2 - (v - 1.2) * u, a = x / 10, b = y / 10, P = [a * C[0], a * C[1]], S = [P[0] + b * D[0], P[1] + b * D[1]], pt = p => [X(p[0]), Y(p[1])], d = Math.hypot(S[0] - B[0], S[1] - B[1]), ok = d < 1e-9;
    const o = pt([0, 0]), m = 6.5; let s = ligne(4, Y(0), F.W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe") + (i ? ligne(...pt([-m * 2, -m]), ...pt([m * 2, m]), "s-lien") : "");
    s += versFin(o, pt(C), "s-lien", 0) + versFin(o, pt(D), "s-lien", 0) + versFin(o, pt(P), "s-courbe", 0) + versFin(pt(P), pt(S), "s-courbe", 0) + versFin(o, pt(S), "s-escalier", 0) + rond(...pt(B), 7, "temoin");
    F.svg(h, `<defs><clipPath id="cad-col"><rect x="0" y="0" width="${F.W}" height="${h}"/></clipPath></defs><g clip-path="url(#cad-col)">${s}</g>`);
    F.etiq(X(B[0]) + 11, Y(B[1]) + (i === 2 ? 14 : -8), "B", "algebre"); F.etiq(X(C[0]) + 2, Y(C[1]) + 14, "C_1", "encre2"); F.etiq(X(D[0]) - 6, Y(D[1]) + (i ? 16 : -8), "C_2", "encre2", "g");
    F.tete(formule(T`xC_1+yC_2=${mT([[vir(S[0], 1)], [vir(S[1], 1)]])}`) + `<span class="n">${formule(`B=${mCol(B)}`)}</span>`);
    F.phrase(ok ? (i === 0 ? T`C'est atteint : $x=2$ et $y=1$, et c'est la seule façon.` : T`C'est atteint. Augmente $x$ et $y$ de la même quantité : on reste en $B$, car $C_1+C_2=0$.`) : i === 0 ? T`Règle $x$ et $y$ pour que la flèche arrive en $B$.` : i === 1 ? T`Les deux colonnes ont la même direction : on ne quitte jamais la droite. $B$ n'est pas dessus, le système est incompatible.` : T`On ne quitte jamais la droite, mais $B$ est dessus. Règle $x$ et $y$ pour l'atteindre : il y a plusieurs façons.`);
    F.alt(`Combinaison ${virg(a, 1)} fois C1 plus ${virg(b, 1)} fois C2, égale à (${virg(S[0], 1)} ; ${virg(S[1], 1)}). La cible B est en (${B[0]} ; ${B[1]}).`);
  };
};

/* 9.6 : une matrice transforme un quadrillage. Quand ad − bc = 0, elle l'écrase. */
FIGURES.ecrase = F => {
  let c = 1, d = 3; const a = 2, b = 1;
  F.regle(v => formule(`c=${v}`), -2, 4, 1, c, v => { c = v; }); F.regle(v => formule(`d=${v}`), -2, 4, 1, d, v => { d = v; });
  return () => {
    const D = a * d - b * c, h = 270, W = F.W, u = Math.min((W - 20) / 7, (h - 16) / (2 * Math.max(3, Math.abs(c) + Math.abs(d)))), X = x => W / 2 + x * u, Y = y => h / 2 - y * u, bout = (x, y) => { const n = Math.hypot(x, y); return [X(x) + 17 * x / n + (D ? 0 : 15 * Math.abs(y) / n), Y(y) - 15 * y / n + (D ? 0 : 15)]; }, f = (x, y) => [X(a * x + b * y), Y(c * x + d * y)]; let s = ligne(4, Y(0), W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe");
    for (let k = -1; k <= 1; k++) s += ligne(...f(k, -1), ...f(k, 1), "s-lien") + ligne(...f(-1, k), ...f(1, k), "s-lien");
    const q = [[0, 0], [1, 0], [1, 1], [0, 1]]; s += `<path class="s-bande" d="M${q.map(p => f(...p).map(z => z.toFixed(1)).join(" ")).join("L")}Z"/>` + (D ? "" : ligne(...f(-1, -1), ...f(1, 1), "s-seuil")) + versFin([X(0), Y(0)], f(1, 0), "s-courbe", 0) + versFin([X(0), Y(0)], f(0, 1), "s-escalier", 0);
    F.svg(h, s); F.etiq(...bout(a, c), "C_1", "analyse", "c"); F.etiq(...bout(b, d), "C_2", "algebre", "c");
    const g = (n, k = D) => texQ(Q(n, k));
    F.tete(formule(T`A=${mT([[a, b], [c, d]])}`) + `<span class="n">${D ? formule(T`A^{-1}=${mT([[g(d), g(-b)], [g(-c), g(a)]])}`) : "non inversible"}</span>`);
    F.phrase(D ? T`$ad-bc=${D}$. Le quadrillage est déformé mais pas écrasé : chaque point vient d'un seul point, et $A^{-1}$ fait le chemin inverse.` : T`$ad-bc=0$ : les deux colonnes ont la même direction, et tout le plan est écrasé sur une droite. On ne peut plus revenir en arrière : $A$ n'est pas inversible.`);
    F.alt(`Image d'un quadrillage par la matrice (2, 1 ; ${c}, ${d}). ad moins bc vaut ${avecMoins(D)}.`);
  };
};

/* 9.7 : les puissances de N (que des 1 au-dessus de la diagonale) et de T = I + N. */
FIGURES.escaliermat = F => {
  let i = 0, k = 1; const n = 5;
  F.choix(["$N$", "$T=I_5+N$"], 0, v => { i = v; }); F.regle(v => formule(`k=${v}`), -3, 5, 1, k, v => { k = v; });
  return () => {
    const N = mF(n, n, (a, b) => +(b > a)), Tm = mS(1, mI(n), 1, N), inv = mF(n, n, (a, b) => a === b ? 1 : b === a + 1 ? -1 : 0), neg = i === 0 && k < 0, P = i ? (k < 0 ? mPuis(inv, -k) : mPuis(Tm, k)) : mPuis(N, Math.max(0, k)), c = Math.min(56, (F.W - 8) / n), h = 38, x0 = (F.W - n * c) / 2;
    F.svg(n * h + 6, caseMat(P, x0, 3, c, h, (a, b) => neg ? "" : a === b ? (P[a][b] ? "sel" : "") : P[a][b] ? "paye" : "", v => neg ? "?" : avecMoins(v)));
    F.tete(formule(neg ? `N^{${k}}` : (i ? "T" : "N") + (k === 1 ? "" : `^{${k}}`)) + `<span class="n">${neg ? "n'existe pas" : P.flat().every(x => !x) ? "matrice nulle" : ""}</span>`);
    F.phrase(i === 0 ? (k < 0 ? T`La diagonale de $N$ est nulle : $N$ n'est pas inversible, et $N^{${k}}$ n'a pas de sens.` : k === 0 ? T`$N^0=I_5$.` : k === 5 ? T`$N^5=0$ : tout a disparu. $N$ est nilpotente.` : T`À chaque puissance, une diagonale de plus s'annule. Continue jusqu'à $k=5$.`) : (k < 0 ? T`La diagonale de $T$ ne contient que des $1$ : $T$ est inversible. Son inverse est encore triangulaire, avec des $1$ sur la diagonale.` : T`Les produits de matrices triangulaires restent triangulaires, et la diagonale ne bouge pas : $1^{${k}}=1$.`));
    F.alt(neg ? `La puissance ${k} de N n'existe pas.` : `Puissance ${k} de ${i ? "T" : "N"} : ${P.map(l => l.map(avecMoins).join(" ")).join(" ; ")}.`);
  };
};
