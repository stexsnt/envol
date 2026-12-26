"use strict";
/* Figures à manipuler du chapitre 13. Même cadre que js/figures.js (poserFigure). Réutilise planEv, vN, nb1 (figures-espaces.js),
   caseMat, versFin, texteSvg, avecMoins et, des exercices, vT, vCo, vL, lin, mT, dT13, detM, moinsM, tours, decT. */

const mul13 = (A, v) => A.map(l => vL(l, v)), carreau = (R, A, k = 6) => { let s = ""; for (let i = -k; i <= k; i++) s += ligne(...R.pt(mul13(A, [i, -k])), ...R.pt(mul13(A, [i, k])), "s-lien") + ligne(...R.pt(mul13(A, [-k, i])), ...R.pt(mul13(A, [k, i])), "s-lien"); return s; };
const polyg = (R, l, c) => `<path class="${c}" d="M${l.map(p => R.pt(p).map(x => x.toFixed(1)).join(" ")).join("L")}Z"/>`, borne13 = (x, a, b) => Math.min(Math.max(x, a), b);
const mN = M => T`\begin{pmatrix}${M.map(l => l.map(nb1).join("&")).join(T`\\ `)}\end{pmatrix}`;
/* Étiquette au bout d'un vecteur, à d pixels dans son prolongement, sans sortir du cadre. */
const bout13 = (F, R, h, v, t, c, d = 16) => { const n = Math.hypot(...v) || 1; F.etiq(borne13(R.X(v[0]) + d * v[0] / n, 26, F.W - 26), borne13(R.Y(v[1]) - d * v[1] / n, 12, h - 12), t, c, "c"); };

/* 13.1 : les colonnes sont les images des vecteurs de la base, et elles suffisent. */
FIGURES.matappfig = F => {
  let i = 0, x = 1, y = 1; const L = [{ n: "Une matrice", A: [[2, -1], [1, 1]] }, { n: "Quart de tour", A: [[0, -1], [1, 0]] }, { n: "Projection", A: [[1, 1], [0, 0]] }, { n: "Cisaillement", A: [[1, 1], [0, 1]] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${v}`), -2, 2, 1, x, v => { x = v; }); F.regle(v => formule(`y=${v}`), -2, 2, 1, y, v => { y = v; });
  return () => {
    const { A } = L[i], h = 290, R = planEv(F, h, Math.min((F.W - 16) / 12.6, 32)), O = R.pt([0, 0]), a = [A[0][0], A[1][0]], b = [A[0][1], A[1][1]], p = vCo([x], [a]), r = vCo([x, y], [a, b]);
    F.svg(h, R.dans("cad-ma", R.axes() + (detM(A) ? carreau(R, A, 12) : "") + (x && y ? ligne(...R.pt(p), ...R.pt(r), "s-tiret") + ligne(...R.pt(vCo([y], [b])), ...R.pt(r), "s-tiret") : "") + versFin(O, R.pt(a), "s-courbe", 0) + versFin(O, R.pt(b), "s-escalier", 0) + rond(...R.pt(r), 7, "temoin")));
    const meme = Math.hypot(a[0] - b[0], a[1] - b[1]) < .1; bout13(F, R, h, a, meme ? "u(e_1)=u(e_2)" : "u(e_1)", "analyse", meme ? 62 : 24); if (!meme) bout13(F, R, h, b, "u(e_2)", "algebre", 24);
    F.tete(formule(T`${mN(A)}\begin{pmatrix}${x}\\ ${y}\end{pmatrix}=\begin{pmatrix}${r[0]}\\ ${r[1]}\end{pmatrix}`));
    F.phrase(T`En bleu, $u(e_1)=${vT(a)}$ : c'est la première colonne. En rose, $u(e_2)=${vT(b)}$ : la deuxième. Le point rose est $u(x,y)=${lin([x, y], ["u(e_1)", "u(e_2)"])}$. ` + [T`Les deux colonnes suffisent pour tout calculer.`, T`Le vecteur $(1,0)$ tourne et devient $(0,1)$, et $(0,1)$ devient $(-1,0)$.`, T`Les deux colonnes sont égales : toutes les images sont sur l'axe horizontal.`, T`La première colonne est $(1,0)$ : $e_1$ ne bouge pas.`][i]);
    F.alt(`Images des deux vecteurs de la base : (${a}) et (${b}). L'image du vecteur (${x} ; ${y}) est (${r[0]} ; ${r[1]}).`);
  };
};

/* 13.2 : le rang tombe quand les images s'écrasent sur une droite. */
FIGURES.rangmatfig = F => {
  let m = 4; F.regle(v => formule(`m=${nb1(v / 4)}`), -4, 12, 1, m, v => { m = v; });
  return () => {
    const t = m / 4, A = [[2, 1], [t, 1]], d = 2 - t, nul = d === 0, h = 280, R = planEv(F, h, Math.min((F.W - 16) / 13, 30)), P = []; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) P.push(mul13(A, [a, b]));
    F.svg(h, R.dans("cad-rm", R.axes() + (nul ? R.droite([1, 1], "s-lim") + R.droite([1, -2], "s-seuil") : carreau(R, A, 2)) + P.map(p => rond(...R.pt(p), nul ? 5 : 4)).join("") + versFin(R.pt([0, 0]), R.pt([2, t]), "s-courbe", 0) + versFin(R.pt([0, 0]), R.pt([1, 1]), "s-escalier", 0)));
    if (nul) { F.etiq(R.X(3.6) + 8, R.Y(3.6) + 16, T`\mathrm{Im}\,A`, "analyse", "d"); F.etiq(R.X(1.5) + 10, R.Y(-3), T`\mathrm{Ker}\,A`, "algebre", "d"); }
    F.tete(formule(T`A=\begin{pmatrix}2&1\\ ${nb1(t)}&1\end{pmatrix}`) + `<span class="n">${formule(T`\mathrm{rg}\,A=${nul ? 1 : 2}`)}</span>`);
    F.phrase(nul ? T`Pour $m=2$, les deux colonnes sont colinéaires. Les $25$ points de départ arrivent tous sur une droite, l'image, et une droite entière est envoyée sur $0$ : le noyau, en rose.` : T`On a placé les images de $25$ points d'un quadrillage. Les colonnes, en bleu et en rose, ne sont pas colinéaires : l'image est le plan entier. ${Math.abs(d) <= .5 ? T`Mais le quadrillage est presque écrasé.` : T`Règle $m$ pour écraser le quadrillage.`}`);
    F.alt(nul ? "Les images de 25 points sont toutes sur une même droite : la matrice est de rang 1." : `Les images de 25 points forment un quadrillage déformé, pour m = ${virg(t)} : la matrice est de rang 2.`);
  };
};

/* 13.3 : la base s'agrandit, les coordonnées diminuent. */
FIGURES.passagefig = F => {
  let i = 0, k = 1; const M = [4, 2], L = [{ n: "$(1,0),(0,1)$", f: [[1, 0], [0, 1]] }, { n: "$(1,1),(1,-1)$", f: [[1, 1], [1, -1]] }, { n: "$(2,1),(0,1)$", f: [[2, 1], [0, 1]] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.choix([T`Base $(f_1,f_2)$`, T`Base $(2f_1,2f_2)$`], 0, v => { k = v + 1; });
  return () => {
    const f = L[i].f.map(v => v.map(x => k * x)), P = mTr(f), D = detM(P), x = [(M[0] * P[1][1] - M[1] * P[0][1]) / D, (P[0][0] * M[1] - P[1][0] * M[0]) / D], h = 270, R = planEv(F, h, Math.min((F.W - 16) / 11, 36), 1.6, .4), O = R.pt([0, 0]);
    let s = ""; for (let j = -14; j <= 14; j++) s += R.droite(f[1], "s-lien", f[0].map(t => t * j)) + R.droite(f[0], "s-lien", f[1].map(t => t * j));
    F.svg(h, R.dans("cad-pa", s + R.axes() + ligne(...O, ...R.pt(M), "s-tiret") + versFin(O, R.pt(f[0]), "s-courbe", x[0] === 1 && !x[1] ? 9 : 0) + versFin(O, R.pt(f[1]), "s-escalier", 0) + rond(...R.pt(M), 7, "temoin")));
    F.etiq(R.X(4) + 10, R.Y(2) - 12, "x", "encre"); const a = f[0], b = f[1]; F.etiq(R.X(a[0]) - 2, R.Y(a[1]) + (i !== 1 ? 17 : -15), k === 2 ? "2f_1" : "f_1", "analyse", "c"); F.etiq(R.X(b[0]) - (i === 1 ? 0 : 20), R.Y(b[1]) + (i === 1 ? 17 : 0), k === 2 ? "2f_2" : "f_2", "algebre", "c");
    F.tete(formule(T`P=${mN(P)}`) + `<span class="n">${formule(T`X'=\begin{pmatrix}${nb1(x[0])}\\ ${nb1(x[1])}\end{pmatrix}`)}</span>`);
    F.phrase(T`Le vecteur $x=(4,2)$ ne bouge pas. Dans la base choisie, ses coordonnées sont ${`$${vN(x)}$`} : c'est $X'=P^{-1}X$. ${k === 2 ? T`Les vecteurs de la base ont doublé, et les coordonnées ont été divisées par $2$ : elles varient à l'inverse de la base.` : T`Compte les pas sur le quadrillage : on retrouve $X=PX'$. Double ensuite les vecteurs de la base.`}`);
    F.alt(`Quadrillage de la base formée de (${a}) et (${b}). Le vecteur (4 ; 2) y a pour coordonnées (${virg(x[0], 1)} ; ${virg(x[1], 1)}).`);
  };
};

/* 13.4 : chercher les directions que u conserve : ce sont elles qui rendent la matrice diagonale. */
FIGURES.semblablesfig = F => {
  let i = 0, t = 15; const L = [{ n: "Deux directions", A: [[1.5, .5], [.5, 1.5]], d: [[45, 2], [135, 1]] }, { n: "Une seule", A: [[1, 1], [0, 1]], d: [[0, 1], [180, 1]] }, { n: "Aucune", A: [[0, -1], [1, 0]], d: [] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => `direction de ${formule("x")} : ${formule(v + T`^\circ`)}`, 0, 180, 5, t, v => { t = v; });
  return () => {
    const { A, d } = L[i], h = 290, R = planEv(F, h, Math.min((F.W - 16) / 7.4, 48)), O = R.pt([0, 0]), a = t * Math.PI / 180, x = [1.5 * Math.cos(a), 1.5 * Math.sin(a)], y = mul13(A, x), z = d.find(l => l[0] === t); let c = ""; for (let k = 0; k <= 72; k++) c += (k ? "L" : "M") + R.pt(mul13(A, [1.5 * Math.cos(k * Math.PI / 36), 1.5 * Math.sin(k * Math.PI / 36)])).map(v => v.toFixed(1)).join(" ");
    F.svg(h, R.dans("cad-sb", R.axes() + `<path class="s-tiret" fill="none" d="${c}"/>` + (z ? R.droite(x, "s-lien") : "") + versFin(O, R.pt(y), "s-escalier", 6) + versFin(O, R.pt(x), "s-courbe", 0) + rond(...R.pt(y), 5, z ? "garde" : "temoin")));
    const n = Math.hypot(...x), w = [-x[1] / n, x[0] / n], cote = x[0] * y[1] - x[1] * y[0] > .01 ? -1 : 1, o = z ? 17 : 15; F.etiq(R.X(x[0]) + (z ? cote * o * w[0] - 14 * x[0] / n : cote * o * w[0]), R.Y(x[1]) - (z ? cote * o * w[1] - 14 * x[1] / n : cote * o * w[1]), "x", "analyse", "c"); if (!(z && z[1] === 1)) bout13(F, R, h, y, "u(x)", "algebre", 22);
    F.tete(formule(T`A=${mN(A)}`) + (z ? `<span class="n">${formule(T`u(x)=${z[1] === 1 ? "" : z[1]}x`)}</span>` : ""));
    F.phrase(z ? [T`$u(x)$ est proportionnel à $x$ : cette direction est conservée. Il y en a deux, à $45^\circ$ et à $135^\circ$. Dans une base formée d'un vecteur de chacune, la matrice est $\begin{pmatrix}2&0\\0&1\end{pmatrix}$.`, T`$u(x)=x$. C'est la seule direction conservée : on ne peut pas former une base avec, et $A$ n'est semblable à aucune matrice diagonale.`][i] : i === 2 ? T`C'est un quart de tour : $u(x)$ n'est jamais proportionnel à $x$. Aucune base de $\mathbb{R}^2$ ne rend cette matrice diagonale.` : T`$u(x)$ n'a pas la direction de $x$. Tourne $x$ jusqu'à ce que les deux flèches soient alignées.`);
    F.alt(`Le vecteur x fait un angle de ${t} degrés avec l'axe horizontal. ${z ? `Son image est ${z[1]} fois x.` : "Son image n'a pas la même direction."}`);
  };
};

/* 13.5 : aire signée, qui ne change pas quand on fait glisser un côté. */
FIGURES.airedet = F => {
  let a = 1, b = 2, l = 0; const u = [3, 1]; F.regle(v => formule(`v_1=${v}`), -3, 3, 1, a, v => { a = v; }); F.regle(v => formule(`v_2=${v}`), -2, 3, 1, b, v => { b = v; }); F.regle(v => formule(T`\lambda=${nb1(v / 4)}`), -4, 4, 1, l, v => { l = v; });
  return () => {
    const v = [a, b], w = vCo([1, l / 4], [v, u]), d = u[0] * b - u[1] * a, h = 270, R = planEv(F, h, Math.min((F.W - 16) / 12.5, 34), .8, .9), O = R.pt([0, 0]);
    F.svg(h, R.dans("cad-ai", R.axes() + (l && d ? polyg(R, [[0, 0], u, vCo([1, 1], [u, v]), v], "s-tiret s-vide") : "") + (d ? polyg(R, [[0, 0], u, vCo([1, 1], [u, w]), w], d > 0 ? "s-plan-f" : "s-plan-g") : "") + (l ? R.droite(u, "s-lien", v) : "") + versFin(O, R.pt(u), "s-courbe", 0) + (Math.hypot(...w) > .05 ? versFin(O, R.pt(w), "s-escalier", 0) : "")));
    F.etiq(R.X(3) + 6, R.Y(1) + (d > 0 ? 15 : -13), "u", "analyse"); if (Math.hypot(...w) > .05) bout13(F, R, h, w, l ? T`v+\lambda u` : "v", "algebre", l ? 28 : 15);
    F.tete(formule(T`\det(u,v)=\begin{vmatrix}3&${a}\\ 1&${b}\end{vmatrix}=${d}`));
    F.phrase((d ? T`L'aire du parallélogramme est $${Math.abs(d)}$. ${d > 0 ? T`On tourne de $u$ vers $v$ dans le sens direct : le déterminant est positif.` : T`On tourne de $u$ vers $v$ dans l'autre sens : le déterminant est négatif.`} ` : T`$u$ et $v$ sont colinéaires : le parallélogramme est aplati, et le déterminant est nul. `) + (l ? T`Remplacer $v$ par $v+\lambda u$ fait glisser le côté parallèle à $u$ : la base et la hauteur ne changent pas, l'aire non plus.` : T`Règle $\lambda$ pour ajouter à $v$ un multiple de $u$.`));
    F.alt(`Parallélogramme construit sur u = (3 ; 1) et v = (${a} ; ${b})${l ? `, où v est remplacé par v plus ${virg(l / 4)} u` : ""}. Le déterminant vaut ${d}.`);
  };
};

/* 13.6 : ce que chaque opération fait au déterminant. */
FIGURES.operationsdet = F => {
  const D = [[2, 1, 0], [1, 3, 1], [0, 1, 1]]; let M = D, msg = "", prec = null; const op = (f, t) => () => { if (Math.max(...f(M).flat().map(Math.abs)) > 99) { msg = "Les nombres deviennent trop grands : recommence."; prec = null; return; } prec = detM(M); M = f(M); msg = t; };
  F.boutons([["Échanger C1 et C2", op(m => m.map(l => [l[1], l[0], l[2]]), T`On a échangé deux colonnes : le déterminant <strong>change de signe</strong>.`)], ["C2 ← C2 − C1", op(m => m.map(l => [l[0], l[1] - l[0], l[2]]), T`On a retranché $C_1$ à $C_2$ : le déterminant <strong>ne change pas</strong>.`)], ["C3 ← 2 C3", op(m => m.map(l => [l[0], l[1], 2 * l[2]]), T`On a doublé une colonne : le déterminant est <strong>multiplié par $2$</strong>.`)], ["Tout doubler", op(m => m.map(l => l.map(x => 2 * x)), T`On a doublé les trois colonnes : le déterminant est multiplié par $2^3=8$, et non par $2$.`)], ["Transposer", op(m => mTr(m), T`On a échangé lignes et colonnes : le déterminant <strong>ne change pas</strong>.`)], ["Recommencer", () => { M = D; msg = ""; prec = null; }]]);
  return () => {
    const c = Math.min(74, (F.W - 40) / 3), H = 44, h = 3 * H + 40, x = (F.W - 3 * c) / 2, d = detM(M);
    F.svg(h, caseMat(M, x, 34, c, H) + ligne(x - 9, 30, x - 9, h - 4, "s-lim") + ligne(x + 3 * c + 6, 30, x + 3 * c + 6, h - 4, "s-lim")); [1, 2, 3].forEach(j => F.etiq(x + (j - .5) * c - 1, 15, `C_${j}`, "encre2", "c"));
    F.tete(formule(T`\det=${d}`) + (prec === null ? "" : `<span class="n">${formule(T`\text{avant : }${prec}`)}</span>`));
    F.phrase(msg || T`Choisis une opération et devine son effet sur le déterminant avant de regarder.`);
    F.alt(`Matrice de lignes ${M.map(l => `(${l.join(" ; ")})`).join(", ")}. Son déterminant vaut ${d}.${prec === null ? "" : ` Avant l'opération, il valait ${prec}.`}`);
  };
};

/* 13.7 : on supprime une ligne et une colonne ; le signe vient de l'échiquier. */
FIGURES.cofacteursfig = F => {
  const M = [[2, 0, 1, 3], [1, 0, 0, 2], [4, 5, 1, 1], [0, 0, 2, 1]]; let i = 3, j = 2; F.regle(v => `ligne ${formule(`i=${v}`)}`, 1, 4, 1, i, v => { i = v; }); F.regle(v => `colonne ${formule(`j=${v}`)}`, 1, 4, 1, j, v => { j = v; });
  return () => {
    const c = Math.min(66, (F.W - 20) / 4), H = 46, h = 4 * H + 6, x = (F.W - 4 * c) / 2, S = moinsM(M, i - 1, j - 1), m = detM(S), s = (i + j) % 2 ? -1 : 1, z = colM(M, j - 1).filter(t => t).length, D = detM(M);
    F.svg(h, caseMat(M, x, 4, c, H, (a, b) => a === i - 1 && b === j - 1 ? "sel" : a === i - 1 || b === j - 1 ? "s-barre" : (a + b) % 2 ? "" : "paye"));
    F.tete(formule(T`(-1)^{${i}+${j}}\,\Delta_{${i},${j}}=${s < 0 ? "-" : ""}${dT13(S)}`));
    F.phrase(T`On supprime la ligne $${i}$ et la colonne $${j}$ : il reste $\Delta_{${i},${j}}=${m}$. Le signe est $${s < 0 ? "-" : "+"}$ : les cases à fond bleu sont celles du signe $+$. Le cofacteur vaut donc $${s * m || 0}$. ` + (z === 1 ? T`La colonne $2$ n'a qu'un coefficient non nul, le $5$ de la troisième ligne : tout le déterminant tient en un seul terme, $5\times${pn(-detM(moinsM(M, 2, 1)))}=${D}$.` : T`Développer suivant la colonne $${j}$ demande $${z}$ déterminants de taille $3$. Y a-t-il une meilleure colonne ?`));
    F.alt(`Matrice de taille 4. En supprimant la ligne ${i} et la colonne ${j}, on obtient un déterminant de taille 3 qui vaut ${m} ; le signe est ${s < 0 ? "moins" : "plus"}.`);
  };
};

/* 13.8 : l'image d'une figure, son aire et son orientation. */
FIGURES.detendofig = F => {
  let i = 0, t = 10; const L = [{ n: "Étirement", f: s => [[1 + s, 0], [0, 1 + s / 2]] }, { n: "Cisaillement", f: s => [[1, 1.5 * s], [0, 1]] }, { n: "Rotation", f: s => { const a = s * Math.PI / 2; return [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]]; } }, { n: "Vers une symétrie", f: s => [[1 - 2 * s, 0], [0, 1]] }], G = [[.4, .2], [.8, .2], [.8, .9], [1.4, .9], [1.4, 1.3], [.8, 1.3], [.8, 1.8], [1.7, 1.8], [1.7, 2.2], [.4, 2.2]];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`t=${nb1(v / 10)}`), 0, 10, 1, t, v => { t = v; });
  return () => {
    const A = L[i].f(t / 10), d = detM(A), r = Math.round(d * 100) / 100 + 0, h = 280, R = planEv(F, h, Math.min((F.W - 16) / 10.4, 40), .5, 1.6), q = l => l.map(p => mul13(A, p));
    F.svg(h, R.dans("cad-de", R.axes() + polyg(R, G, "s-tiret s-vide") + (Math.abs(d) > .02 ? polyg(R, q([[0, 0], [1, 0], [1, 1], [0, 1]]), "s-lien s-vide") + polyg(R, q(G), d > 0 ? "s-plan-f" : "s-plan-g") : ligne(...R.pt([0, .2]), ...R.pt([0, 2.2]), "s-escalier")) + versFin(R.pt([0, 0]), R.pt(mul13(A, [1, 0])), "s-courbe", 0) + versFin(R.pt([0, 0]), R.pt(mul13(A, [0, 1])), "s-escalier", 0)));
    F.tete(formule(T`${mN(A.map(l => l.map(x => Math.round(x * 100) / 100)))}`) + `<span class="n">${formule(T`\det(u)${Math.abs(r - d) > 1e-9 ? T`\approx` : "="}${nb1(r)}`)}</span>`);
    F.phrase(!t ? T`Pour $t=0$, $u=\mathrm{id}$ : l'image est la figure de départ, en pointillés.` : Math.abs(d) < .02 ? T`Le déterminant est nul : le plan est écrasé sur une droite, et l'aire de l'image est nulle.` : d < 0 ? T`Le déterminant est négatif : la figure est retournée, comme dans un miroir. Les aires sont multipliées par $${nb1(Math.abs(r))}$.` : i === 0 ? T`Les aires sont multipliées par $${nb1(r)}$, celle de la lettre F comme celle du petit carré gris.` : i === 3 ? T`Les aires sont multipliées par $${nb1(r)}$. Continue : que se passe-t-il quand le déterminant s'annule, puis devient négatif ?` : T`Le déterminant vaut $1$ : la figure ${i === 1 ? "se déforme" : "tourne"}, mais son aire ne change pas.`);
    F.alt(`Image d'une lettre F par un endomorphisme de déterminant ${virg(r)}.`);
  };
};

/* 13.9 : chaque croisement est une inversion ; un échange change la parité. */
FIGURES.croisementsfig = F => {
  let s = [3, 1, 5, 2, 4], m = null; const ech = (a, b) => () => { m = [a, b]; s = s.slice(); [s[a - 1], s[b - 1]] = [s[b - 1], s[a - 1]]; };
  F.boutons([["Échanger 1 et 2", ech(1, 2)], ["Échanger 3 et 4", ech(3, 4)], ["Échanger 2 et 5", ech(2, 5)], ["Échanger 1 et 4", ech(1, 4)], ["Recommencer", () => { s = [3, 1, 5, 2, 4]; m = null; }]]);
  return () => {
    const h = 210, p = (F.W - 60) / 4, X = k => 30 + (k - 1) * p, a = 34, b = h - 34, P = []; let g = s.map((v, i) => `<path class="${m && m.includes(i + 1) ? "s-escalier" : "s-courbe"}" fill="none" d="M${X(i + 1).toFixed(1)} ${a}L${X(v).toFixed(1)} ${b}"/>`).join("");
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (s[i] > s[j]) { const t = (j - i) / ((j - i) + (s[i] - s[j])); P.push([X(i + 1 + t * (s[i] - i - 1)), a + t * (b - a)]); }
    g += P.map(q => rond(...q, 5, "temoin")).join("") + [1, 2, 3, 4, 5].map(k => rond(X(k), a, 4) + rond(X(k), b, 4) + texteSvg(X(k), a - 18, k) + texteSvg(X(k), b + 18, k)).join(""); const N = P.length, D = decT(s);
    F.svg(h, g); F.tete(formule(T`\sigma=${D}`) + `<span class="n">${formule(T`\varepsilon(\sigma)=(-1)^{${N}}=${N % 2 ? -1 : 1}`)}</span>`);
    F.phrase(T`$\sigma$ relie chaque $i$, en haut, à $\sigma(i)$, en bas. ${N ? T`Il y a $${N}$ croisement${N > 1 ? "s" : ""}, donc $${N}$ inversion${N > 1 ? "s" : ""}.` : T`Aucun croisement : $\sigma=\mathrm{id}$.`} ${m ? T`Tu viens d'échanger les images de $${m[0]}$ et de $${m[1]}$ : le nombre de croisements a changé, et toujours d'un nombre <strong>impair</strong>. La signature change donc de signe.` : T`Échange deux images : le nombre de croisements change-t-il de parité ?`}`);
    F.alt(`Permutation qui envoie 1, 2, 3, 4, 5 sur ${s.join(", ")}. Les traits se croisent ${N} fois : la signature est ${N % 2 ? "moins un" : "un"}.`);
  };
};
