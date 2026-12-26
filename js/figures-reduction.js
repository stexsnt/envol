"use strict";
/* Figures à manipuler du chapitre 20. Même cadre que js/figures.js (poserFigure). Réutilise planEv, vN, nb1, vue3, axes3 (figures-espaces.js), caseMat,
   versFin, texteSvg, avecMoins, mul13, polyg, mN, bout13, borne13 (figures-determinants.js) et, des exercices, vT, vCo, vL, lin, mT, detM, fac20, plus, pn. */

const deg20 = Math.PI / 180, dir2 = t => [Math.cos(t * deg20), Math.sin(t * deg20)], ent20 = x => Math.abs(x - Math.round(x)) < 1e-9, tr20 = A => A[0][0] + A[1][1];
/* Directions propres d'une matrice réelle 2×2 : liste [valeur propre, vecteur unitaire]. */
const prop20 = A => { const t = tr20(A), d = detM(A), D = t * t - 4 * d; if (D < -1e-9) return []; const s = Math.sqrt(Math.max(D, 0)); return (s < 1e-6 ? [t / 2] : [(t - s) / 2, (t + s) / 2]).map(l => { const v = Math.abs(A[0][1]) > 1e-9 ? [A[0][1], l - A[0][0]] : Math.abs(A[1][0]) > 1e-9 ? [l - A[1][1], A[1][0]] : Math.abs(l - A[0][0]) < 1e-9 ? [1, 0] : [0, 1], n = Math.hypot(...v); return [l, v.map(x => x / n)]; }); };

/* 20.1 : trois droites. Dans l'espace, une seule décomposition ; dans un plan, une infinité. */
FIGURES.sommesfig = F => {
  let g = 0, k = 2; const f = [[1, 0], [0, 1], [1, 1]]; F.choix(["Trois droites du plan", "Trois droites de l'espace"], 0, v => { g = v; });
  const rg = F.regle(v => formule(`t=${nb1(v / 2)}`), -6, 6, 1, k, v => { k = v; });
  return () => {
    const h = 280, t = k / 2;
    if (!g) {
      const R = planEv(F, h, Math.min((F.W - 16) / 12.5, 34), 1, .8), O = R.pt([0, 0]), x = [3, 2], a = [x[0] - t, 0], b = [0, x[1] - t], c = [t, t], ab = vCo([1, 1], [a, b]);
      F.svg(h, R.dans("cad-so", R.droite(f[0], "s-lien") + R.droite(f[1], "s-lien") + R.droite(f[2], "s-lien") + (a[0] ? versFin(O, R.pt(a), "s-courbe", 0) : "") + (b[1] ? versFin(R.pt(a), R.pt(ab), "s-lineaire", 0) : "") + (t ? versFin(R.pt(ab), R.pt(x), "s-escalier", 8) : "") + rond(...R.pt(x), 7, "temoin")));
      F.etiq(R.X(3) + 11, R.Y(2) + (t < 0 ? 14 : -13), "x", "encre"); F.etiq(R.X(-4.6), R.Y(0) - 13, "D_1", "analyse", "c"); F.etiq(R.X(0) + 9, R.Y(-2.9), "D_2", "lineaire"); F.etiq(R.X(-2.5) - 9, R.Y(-2.5), "D_3", "algebre", "g");
      F.tete(formule(T`x=${lin([1, 1, 1], [`(${nb1(a[0])}\\,;\\,0)`, `(0\\,;\\,${nb1(b[1])})`, `(${nb1(t)}\\,;\\,${nb1(t)})`])}`)); rg.disabled = false;
      F.phrase(T`$x=(3,2)$ s'écrit comme somme d'un vecteur de $D_1$, en bleu, d'un de $D_2$, en vert, et d'un de $D_3$, en rose. Change $t$ : il y a une infinité de façons. Les droites se coupent deux à deux en $\{0\}$, mais la somme n'est <strong>pas directe</strong>.`);
      F.alt(`Trois droites d'un même plan. Le vecteur (3 ; 2) est la somme de (${virg(a[0], 1)} ; 0), de (0 ; ${virg(b[1], 1)}) et de (${virg(t, 1)} ; ${virg(t, 1)}).`);
    } else {
      const gx = Math.round(F.W * .16), V = vue3(F, h, Math.min(F.W / 8, 52), .55 + t * .22), O = V([0, 0, 0]), c = [2, 2, 2], B = [[1, 0, 0], [0, 1, 0], [.5, .5, 1]], P = [[0, 0, 0], B[0].map(v => c[0] * v)]; P.push(vCo([1, c[1]], [P[1], B[1]])); P.push(vCo([1, c[2]], [P[2], B[2]]));
      const dr = v => ligne(...V(v.map(z => -1.6 * z)), ...V(v.map(z => 3 * z)), "s-lien"); F.svg(h, `<g transform="translate(${-gx} 34)">` + B.map(dr).join("") + versFin(O, V(P[1]), "s-courbe", 0) + versFin(V(P[1]), V(P[2]), "s-lineaire", 0) + versFin(V(P[2]), V(P[3]), "s-escalier", 8) + ligne(...O, ...V(P[3]), "s-tiret") + rond(...V(P[3]), 7, "temoin") + "</g>");
      ["analyse", "lineaire", "algebre"].forEach((col, i) => { const q = V(B[i].map(z => -1.95 * z)); F.etiq(borne13(q[0] - gx, 16, F.W - 16), q[1] + 34, `D_${i + 1}`, col, "c"); }); const q = V(P[3]); F.etiq(q[0] - gx + 11, q[1] + 22, "x", "encre");
      F.tete(formule(T`x=x_1+x_2+x_3`)); rg.disabled = false;
      F.phrase(T`Les trois directions ne sont pas dans un même plan. Un seul chemin mène de $0$ à $x$ en suivant $D_1$, puis $D_2$, puis $D_3$ : la somme est <strong>directe</strong>, et elle vaut $\mathbb{R}^3$. Ici, $t$ fait seulement tourner la vue.`);
      F.alt("Trois droites de l'espace qui ne sont pas dans un même plan. Un vecteur x est atteint par un seul chemin formé d'un vecteur de chaque droite.");
    }
  };
};

/* 20.2 : ce que chaque sous-espace stable fait disparaître dans la matrice. */
FIGURES.blocsfig = F => {
  let d = 2, s = 0; const M = [[2, 1, 3, 1], [1, 4, 2, 5], [3, 2, 1, 2], [1, 2, 4, 3]];
  F.regle(v => formule(T`\dim F=${v}`), 1, 3, 1, d, v => { d = v; }); F.choix([T`Ni $F$ ni $G$`, T`$F$ stable`, T`$G$ stable`, T`$F$ et $G$ stables`], 0, v => { s = v; });
  return () => {
    const fs = s & 1, gs = s & 2, N = M.map((l, i) => l.map((x, j) => fs && i >= d && j < d || gs && i < d && j >= d ? 0 : x)), c = Math.min(62, (F.W - 60) / 4), H = 42, h = 4 * H + 44, x = (F.W - 4 * c) / 2;
    F.svg(h, caseMat(N, x, 34, c, H, (i, j) => i < d && j < d ? "paye" : i >= d && j >= d ? "s-barre" : "") + ligne(x + d * c, 28, x + d * c, 38 + 4 * H, "s-seg") + ligne(x - 5, 34 + d * H, x + 4 * c + 5, 34 + d * H, "s-seg"));
    [1, 2, 3, 4].forEach(j => F.etiq(x + (j - .5) * c, 15, `u(e_${j})`, j <= d ? "analyse" : "algebre", "c"));
    F.tete(formule(T`F=\mathrm{Vect}(${[1, 2, 3, 4].slice(0, d).map(i => `e_${i}`).join(",")})`) + `<span class="n">${formule(T`G=\mathrm{Vect}(${[1, 2, 3, 4].slice(d).map(i => `e_${i}`).join(",")})`)}</span>`);
    F.phrase([T`Aucun bloc nul : les images des vecteurs de $F$ ont des coordonnées sur les vecteurs de $G$, et inversement.`, T`Les images des ${d === 1 ? "" : "vecteurs "}${d === 1 ? "multiples de $e_1$" : T`de $F$`} restent dans $F$ : le bloc du bas à gauche est nul. Le bloc bleu est la matrice de l'endomorphisme induit sur $F$.`, T`Les images des vecteurs de $G$ restent dans $G$ : c'est le bloc du haut à droite qui est nul.`, T`Les deux sont stables : la matrice est diagonale par blocs. $u$ agit séparément sur $F$ et sur $G$, et le déterminant est $${detM(N.slice(0, d).map(l => l.slice(0, d)))}\times${pn(detM(N.slice(d).map(l => l.slice(d))))}=${detM(N)}$.`][s]);
    F.alt(`Matrice de taille 4 découpée en blocs, F étant de dimension ${d}. ${["Aucun bloc nul", "Le bloc en bas à gauche est nul", "Le bloc en haut à droite est nul", "Les deux blocs hors de la diagonale sont nuls"][s]}.`);
  };
};

/* 20.3 : l'angle entre x et u(x), pour toutes les directions. Il s'annule sur les directions propres. */
FIGURES.anglesfig = F => {
  let i = 0, t = 20; const L = [{ n: "Deux directions", A: [[2, 1], [1, 2]] }, { n: "Une valeur négative", A: [[1, 1], [2, 0]] }, { n: "Une seule", A: [[1, 1], [0, 1]] }, { n: "Aucune", A: [[1, -1], [1, 1]] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => `direction de ${formule("x")} : ${formule(v + T`^\circ`)}`, 0, 180, 5, t, v => { t = v; });
  const ec = (A, a) => { const x = dir2(a), y = mul13(A, x), c = Math.atan2(x[0] * y[1] - x[1] * y[0], x[0] * y[0] + x[1] * y[1]) / deg20; return c > 90 ? c - 180 : c <= -90 ? c + 180 : c; };
  return () => {
    const { A } = L[i], P = prop20(A).map(([l, v]) => [l, ((Math.atan2(v[1], v[0]) / deg20) + 180) % 180]), large = F.W > 520, w1 = large ? F.W * .44 : F.W, h1 = 250, h2 = large ? 250 : 170, y0 = large ? 0 : h1, x0 = large ? w1 : 0, w2 = large ? F.W - w1 : F.W, h = large ? 250 : h1 + h2, u = Math.min(w1 / 7.4, 34), X = v => w1 / 2 + v[0] * u, Y = v => h1 / 2 - v[1] * u, pt = v => [X(v), Y(v)], O = pt([0, 0]);
    const x = dir2(t), y = mul13(A, x), e = ec(A, t), ok = P.find(p => Math.min(Math.abs(p[1] - t), 180 - Math.abs(p[1] - t)) < 2.6), GX = a => x0 + 34 + a / 180 * (w2 - 50), GY = c => y0 + h2 / 2 - 4 - c / 90 * (h2 / 2 - 26);
    let g = "", pr = null; for (let a = 0; a <= 180; a += 1) { const c = ec(A, a); g += (pr === null || Math.abs(c - pr) > 90 ? "M" : "L") + GX(a).toFixed(1) + " " + GY(c).toFixed(1); pr = c; }
    const lon = (v, m) => ligne(...pt(v.map(z => -m * z)), ...pt(v.map(z => m * z)), "s-tiret");
    F.svg(h, P.map(p => lon(dir2(p[1]), 3.3)).join("") + ligne(X([-3.5, 0]), O[1], X([3.5, 0]), O[1], "s-axe") + ligne(O[0], 6, O[0], h1 - 6, "s-axe") + versFin(O, pt(y), "s-escalier", ok && ok[0] > 0 ? 6 : 0) + versFin(O, pt(x), "s-courbe", 0) + ligne(GX(0), GY(0), GX(180), GY(0), "s-axe") + ligne(GX(0), GY(-90), GX(0), GY(90), "s-axe") + `<path class="s-courbe" d="${g}"/>` + P.map(p => rond(GX(p[1]), GY(0), 5, "garde")).join("") + rond(GX(t), GY(e), 6, "temoin"));
    const cote = x[0] * y[1] - x[1] * y[0] > 0 ? 1 : -1; F.etiq(X(x) + cote * 13 * x[1], Y(x) + cote * 13 * x[0], "x", "analyse", "c"); const n = Math.hypot(...y); if (n > .2) F.etiq(borne13(X(y) + 20 * y[0] / n, 18, w1 - 22), borne13(Y(y) - 16 * y[1] / n, 12, h1 - 12), "u(x)", "algebre", "c");
    F.etiq(GX(0) + 7, GY(90) + 2, T`\text{angle entre }x\text{ et }u(x)`, "encre2"); F.etiq(GX(90), GY(-90) + 12, T`\text{direction de }x`, "encre2", "c");
    F.tete(formule(T`A=${mN(A)}`) + (ok ? `<span class="n">${formule(T`u(x)=${ok[0] === 1 ? "" : ok[0] === -1 ? "-" : nb1(ok[0])}x`)}</span>` : ""));
    F.phrase(ok ? T`Les deux flèches sont alignées : $x$ est un vecteur propre, pour la valeur propre $${nb1(ok[0])}$${ok[0] < 0 ? ", négative : l'image part dans l'autre sens" : ""}. Sur la courbe, l'angle est nul.` : i === 3 ? T`La courbe ne coupe jamais l'axe : $u(x)$ fait toujours un angle de $45^\circ$ avec $x$. Il n'y a pas de vecteur propre réel.` : T`La courbe donne l'angle entre les droites dirigées par $x$ et $u(x)$. Elle coupe l'axe ${P.length > 1 ? "deux fois : il y a deux directions propres" : "une seule fois : il y a une seule direction propre"}. Amène le point rose sur un point bleu.`);
    F.alt(`Direction de x : ${t} degrés. ${ok ? `C'est une direction propre, pour la valeur propre ${virg(ok[0], 0)}.` : `L'image fait un angle de ${virg(e, 0)} degrés avec x.`} Cette matrice a ${P.length} direction${P.length > 1 ? "s propres" : " propre"}.`);
  };
};

/* 20.4 : la parabole du polynôme caractéristique, réglée par la trace et le déterminant. */
FIGURES.polycarfig = F => {
  let t = 3, d = 2; F.regle(v => formule(T`\mathrm{tr}(A)=${v}`), -4, 6, 1, t, v => { t = v; }); F.regle(v => formule(T`\det(A)=${v}`), -5, 9, 1, d, v => { d = v; });
  return () => {
    const D = t * t - 4 * d, h = 270, u = Math.min((F.W - 20) / 11, 36), v = 13, X = x => F.W / 2 + (x - 1) * u, Y = y => h * .6 - y * v, r = D < 0 ? [] : D ? [(t - Math.sqrt(D)) / 2, (t + Math.sqrt(D)) / 2] : [t / 2]; let g = ""; for (let k = 0; k <= 200; k++) { const x = -5 + k * .06, y = x * x - t * x + d; if (Y(y) > -30) g += (g ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); }
    let gr = ""; for (let x = -4; x <= 6; x++) if (x) gr += ligne(X(x), Y(0) - 4, X(x), Y(0) + 4, "s-axe") + texteSvg(X(x), Y(0) + 17, x);
    F.svg(h, `<svg x="0" y="0" width="${F.W}" height="${h}">` + ligne(4, Y(0), F.W - 4, Y(0), "s-axe") + ligne(X(0), 6, X(0), h - 6, "s-axe") + gr + `<path class="s-courbe" d="${g}"/>` + r.map(x => rond(X(x), Y(0), 6, "temoin")).join("") + "</svg>"); if (r.length) r.forEach((x, i) => { if (Math.abs(x - 1) < 5.4) F.etiq(X(x) + (r.length > 1 ? (i ? 9 : -9) : 0), Y(0) + 37, r.length > 1 ? (i ? T`\lambda_2` : T`\lambda_1`) : T`\lambda`, "algebre", "c"); });
    F.tete(formule(T`\chi_A(X)=${pT([d, -t, 1])}`) + `<span class="n">${formule(T`\Delta=${D}`)}</span>`);
    F.phrase(D > 0 ? T`Deux racines réelles${ent20(r[0]) ? T` : $${r[0]}$ et $${r[1]}$` : T`, environ $${nb1(Math.round(r[0] * 100) / 100)}$ et $${nb1(Math.round(r[1] * 100) / 100)}$`}. $A$ a deux valeurs propres réelles distinctes, de somme $${t}$ et de produit $${d}$.` : D === 0 ? T`La parabole touche l'axe : une racine double, $${nb1(t / 2)}$. $A$ a une seule valeur propre.` : T`La parabole ne coupe pas l'axe : aucune valeur propre réelle. Dans $\mathbb{C}$, il y en a deux, conjuguées.`);
    F.alt(`Courbe du polynôme caractéristique pour une trace ${t} et un déterminant ${d}. ${r.length === 2 ? `Elle coupe l'axe en ${virg(r[0])} et ${virg(r[1])}.` : r.length ? `Elle touche l'axe en ${virg(r[0])}.` : "Elle ne coupe pas l'axe."}`);
  };
};

/* 20.5 : un coefficient au-dessus de la diagonale fait perdre une dimension. */
FIGURES.multfig = F => {
  const C = [0, 0, 0]; const B = [["a", 0], ["b", 1], ["c", 2]]; B.forEach(([n, k]) => F.choix([T`$${n}=0$`, T`$${n}=1$`], 0, v => { C[k] = v; }));
  return () => {
    const [a, b, c] = C, A = [[2, a, b], [0, 2, c], [0, 0, 1]], r = rgV(A.map((l, i) => l.map((x, j) => x - (i === j ? 2 : 0)))), d = 3 - r, H = 44, w = Math.min(56, F.W / 6.2), x = Math.max(8, F.W * .06), h = 160, x2 = F.W > 480 ? F.W * .52 : x + 3 * w + 22;
    const car = (n, y, k) => Array.from({ length: k }, (_, i) => `<rect class="s-case ${i < n ? "paye" : ""}" x="${x2 + i * 34}" y="${y}" width="28" height="28" rx="3"/>`).join("");
    F.svg(h, caseMat(A, x, 14, w, H, (i, j) => i === j && i < 2 ? "sel" : "") + car(2, 32, 2) + car(d, 100, 2)); F.etiq(x2, 18, T`\text{multiplicité de }2`, "encre"); F.etiq(x2, 86, T`\dim E_2(A)`, "encre");
    F.tete(formule(T`\chi_A(X)=(X-1)(X-2)^2`) + `<span class="n">${formule(T`\dim E_2(A)=${d}`)}</span>`);
    F.phrase(a ? T`Avec $a=1$, $A-2I_3$ est de rang $2$ : il ne reste qu'une direction propre pour la valeur propre double. La multiplicité promettait deux dimensions, on n'en trouve qu'une.` : T`$A-2I_3$ est de rang $1$, donc $\dim E_2(A)=2$ : la promesse est tenue. ${b || c ? T`$b$ et $c$ n'y changent rien, car ils relient $2$ à une <strong>autre</strong> valeur propre.` : T`Essaie de changer $a$, puis $b$ et $c$. Lequel compte ?`}`);
    F.alt(`Matrice triangulaire de diagonale 2, 2, 1, avec a = ${a}, b = ${b} et c = ${c}. La valeur propre 2 est de multiplicité 2 et son sous-espace propre est de dimension ${d}.`);
  };
};

/* 20.6 : deux directions propres se rapprochent, se confondent, puis disparaissent. */
FIGURES.direcfig = F => {
  let k = 8; F.regle(v => formule(`t=${nb1(v / 8)}`), -8, 16, 1, k, v => { k = v; });
  return () => {
    const t = k / 8, A = [[1, 1], [t, 1]], P = prop20(A), h = 290, R = planEv(F, h, Math.min((F.W - 16) / 9, 42)), O = R.pt([0, 0]); let c = ""; for (let a = 0; a <= 72; a++) c += (a ? "L" : "M") + R.pt(mul13(A, dir2(a * 5))).map(v => v.toFixed(1)).join(" "); let cu = ""; for (let a = 0; a <= 72; a++) cu += (a ? "L" : "M") + R.pt(dir2(a * 5)).map(v => v.toFixed(1)).join(" ");
    F.svg(h, R.dans("cad-di", R.axes() + `<path class="s-lien" fill="none" d="${cu}"/><path class="s-tiret" fill="none" d="${c}"/>` + P.map(([l, v], i) => R.droite(v, i ? "s-seuil" : "s-lim") + (Math.abs(l) > .02 ? rond(...R.pt(v.map(x => l * x)), 6, i ? "temoin" : "garde") : rond(...O, 6, "garde"))).join("")));
    P.forEach(([l, v], i) => { const s = Math.min(3.1 / Math.max(Math.abs(v[1]), .01), 3.9), q = R.pt(v.map(x => s * x)); const pd = v[0] * v[1] > 0 ? 1 : -1; F.etiq(borne13(q[0] + pd * 24 * Math.abs(v[1]), 26, F.W - 26), borne13(q[1] + (Math.abs(v[1]) < .3 ? -15 : 13 * Math.abs(v[0])), 12, h - 12), `E_{${nb1(Math.round(l * 100) / 100)}}`, i ? "algebre" : "analyse", "c"); });
    F.tete(formule(T`A=\begin{pmatrix}1&1\\ ${nb1(t)}&1\end{pmatrix}`) + `<span class="n">${formule(T`\chi_A(X)=(X-1)^2${t ? (t > 0 ? "-" : "+") + nb1(Math.abs(t)) : ""}`)}</span>`);
    F.phrase(t > 0 ? T`Deux valeurs propres distinctes, deux directions propres : $A$ est diagonalisable. Le cercle devient l'ellipse en pointillés. Diminue $t$ : les deux droites se rapprochent.` : t === 0 ? T`Les deux droites se sont confondues. Il n'y a plus qu'une direction propre : $A$ n'est pas diagonalisable.` : T`$\chi_A$ n'a plus de racine réelle : plus aucune direction n'est conservée. $A$ n'est pas diagonalisable sur $\mathbb{R}$, mais elle l'est sur $\mathbb{C}$.`);
    F.alt(`Pour t = ${virg(t)}, la matrice a ${P.length} direction${P.length > 1 ? "s propres" : " propre"}. Le cercle unité et son image sont dessinés.`);
  };
};

/* 20.7 : les itérés d'un vecteur, décomposé sur deux directions propres. */
FIGURES.itererfig = F => {
  let i = 0, a = 2, b = -3, n = 1; const L = [{ n: T`$\lambda=1{,}2$ et $0{,}6$`, l: [1.2, .6] }, { n: T`$\lambda=1$ et $0{,}5$`, l: [1, .5] }, { n: T`$\lambda=1$ et $-0{,}8$`, l: [1, -.8] }], V = [[1, .5], [-.5, 1]];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`k=${v}`), 0, 10, 1, n, v => { n = v; }); F.regle(v => `départ : ${formule(`a=${v}`)}`, -2, 2, 1, a, v => { a = v; }); F.regle(v => `départ : ${formule(`b=${v}`)}`, -3, 3, 1, b, v => { b = v; });
  return () => {
    const { l } = L[i], X = k => vCo([a * l[0] ** k, b * l[1] ** k], V), h = 300, R = planEv(F, h, Math.min((F.W - 16) / 12.5, 38)), O = R.pt([0, 0]); let s = R.droite(V[0], "s-lim") + R.droite(V[1], "s-seuil"); for (let k = 0; k < n; k++) s += ligne(...R.pt(X(k)), ...R.pt(X(k + 1)), "s-lien"); for (let k = 0; k < n; k++) s += rond(...R.pt(X(k)), 4);
    const p = [V[0].map(z => a * l[0] ** n * z), V[1].map(z => b * l[1] ** n * z)]; F.svg(h, R.dans("cad-it", s + ligne(...R.pt(X(n)), ...R.pt(p[0]), "s-tiret") + ligne(...R.pt(X(n)), ...R.pt(p[1]), "s-tiret") + rond(...R.pt(p[0]), 5, "garde") + rond(...R.pt(p[1]), 5, "temoin") + rond(...R.pt(X(n)), 7)));
    F.etiq(borne13(R.X(4.6), 20, F.W - 20), borne13(R.Y(2.3) - 16, 12, h - 12), "V_1", "analyse", "c"); F.etiq(R.X(-1.6) - 16, R.Y(3.2), "V_2", "algebre", "c"); const q = R.pt(X(n)); if (q[0] > 0 && q[0] < F.W && q[1] > 0 && q[1] < h) F.etiq(borne13(q[0] + 13, 6, F.W - 50), borne13(q[1] - 13, 12, h - 12), `A^{${n}}X`, "encre");
    const te = (c, m) => c ? T`${c}\times${m < 0 ? `(${nb1(m)})` : nb1(m)}^{${n}}` : "0"; F.tete(formule(T`A^{${n}}X=${te(a, l[0])}\,V_1${b < 0 ? "-" : "+"}${te(Math.abs(b), l[1])}\,V_2`));
    F.phrase(!a ? T`Sans composante sur $V_1$, la suite reste sur la droite rose.` : !b ? T`$X$ est déjà un vecteur propre : tous les $A^kX$ restent sur la droite bleue.` : i === 0 ? T`Une composante grandit, l'autre s'éteint : $A^kX$ s'approche de la direction de $V_1$ en s'éloignant de l'origine.` : i === 1 ? T`La composante sur $V_1$ ne change pas, l'autre est divisée par $2$ à chaque étape : $A^kX$ tend vers $${a === 1 ? "" : a === -1 ? "-" : a}V_1$.` : T`La valeur propre $-0{,}8$ change de signe à chaque étape : le point saute d'un côté à l'autre de la droite bleue, en s'en rapprochant.`);
    F.alt(`Itérés d'un vecteur jusqu'à k = ${n}. Les composantes sur les deux directions propres valent ${virg(a * l[0] ** n)} et ${virg(b * l[1] ** n)}.`);
  };
};

/* 20.8 : deux villes qui échangent des habitants : la limite ne dépend pas du départ. */
FIGURES.evolfig = F => {
  let p = 10, q = 20, s = 100; F.regle(v => `de ${formule("A")} vers ${formule("B")} : ${formule(v + T`\,\%`)}`, 5, 95, 5, p, v => { p = v; }); F.regle(v => `de ${formule("B")} vers ${formule("A")} : ${formule(v + T`\,\%`)}`, 5, 95, 5, q, v => { q = v; }); F.regle(v => `part de ${formule("A")} au départ : ${formule(v + T`\,\%`)}`, 0, 100, 10, s, v => { s = v; });
  return () => {
    const h = 250, N = 16, X = n => 44 + n * (F.W - 60) / N, Y = y => h - 34 - y * (h - 54) / 100, m = (100 - p - q) / 100, L = 100 * q / (p + q), a = n => L + (s - L) * m ** n; let g = ""; for (let n = 0; n <= N; n++) g += (n ? "L" : "M") + X(n).toFixed(1) + " " + Y(a(n)).toFixed(1);
    F.svg(h, ligne(X(0), Y(0), X(N), Y(0), "s-axe") + ligne(X(0), Y(0), X(0), Y(100), "s-axe") + [0, 50, 100].map(y => texteSvg(26, Y(y) + 0, y)).join("") + [0, 4, 8, 12, 16].map(n => texteSvg(X(n), h - 12, n)).join("") + ligne(X(0), Y(L), X(N), Y(L), "s-tiret") + `<path class="s-lien" fill="none" d="${g}"/>` + Array.from({ length: N + 1 }, (_, n) => rond(X(n), Y(a(n)), 5, "garde")).join(""));
    F.tete(formule(T`M=\begin{pmatrix}${nb1((100 - p) / 100)}&${nb1(q / 100)}\\ ${nb1(p / 100)}&${nb1((100 - q) / 100)}\end{pmatrix}`) + `<span class="n">${formule(T`\lambda=1\ \text{et}\ ${nb1(m)}`)}</span>`);
    F.phrase(T`En ordonnée, la part de la population qui vit en $A$, en $\%$. Elle tend vers $${ent20(L) ? L : T`\frac{${100 * q / pgcd(100 * q, p + q)}}{${(p + q) / pgcd(100 * q, p + q)}}`}$${ent20(L) ? "" : T` $\approx${nb1(Math.round(L * 10) / 10)}$`}, quel que soit le départ. L'écart à la limite est multiplié par $${nb1(m)}$ chaque année : ${m === 0 ? "la limite est atteinte dès la première étape." : m < 0 ? "comme ce nombre est négatif, la suite passe d'un côté à l'autre de sa limite." : m > .7 ? "comme ce nombre est proche de $1$, c'est lent." : "plus ce nombre est proche de $0$, plus c'est rapide."}`);
    F.alt(`Part de la ville A pendant 16 ans, à partir de ${s} pour cent. Elle tend vers ${virg(L, 1)} pour cent.`);
  };
};

/* 20.9 : les deux valeurs propres dans le plan complexe, quand le déterminant change. */
FIGURES.spectrefig = F => {
  let t = 4, k = 6; F.regle(v => formule(`t=${v}`), -4, 4, 2, t, v => { t = v; }); F.regle(v => formule(`d=${nb1(v / 2)}`), -10, 24, 1, k, v => { k = v; });
  return () => {
    const d = k / 2, D = t * t - 4 * d, h = 290, R = planEv(F, h, Math.min((F.W - 16) / 11.5, 36)), m = t / 2, z = D >= 0 ? [[m - Math.sqrt(D) / 2, 0], [m + Math.sqrt(D) / 2, 0]] : [[m, Math.sqrt(-D) / 2], [m, -Math.sqrt(-D) / 2]], O = R.pt([0, 0]);
    F.svg(h, R.dans("cad-sp", R.axes() + R.droite([0, 1], "s-tiret", [m, 0]) + (D < 0 ? `<circle class="s-lien" fill="none" cx="${O[0]}" cy="${O[1]}" r="${(R.X(Math.sqrt(d)) - R.X(0)).toFixed(1)}"/>` : "") + ligne(...R.pt(z[0]), ...R.pt(z[1]), "s-lien") + rond(...R.pt([m, 0]), 4) + z.map((p, i) => rond(...R.pt(p), 7, i ? "temoin" : "garde")).join("")));
    if (D) z.forEach((p, i) => { const q = R.pt(p); F.etiq(borne13(q[0] + (D < 0 ? 14 : i ? 8 : -8), 14, F.W - 14), borne13(q[1] - (D < 0 ? 0 : 17), 12, h - 12), T`\lambda_${i + 1}`, i ? "algebre" : "analyse", D < 0 ? "d" : "c"); });
    F.tete(formule(T`X^2${t ? (t > 0 ? "-" : "+") + Math.abs(t) + "X" : ""}${d ? (d > 0 ? "+" : "-") + nb1(Math.abs(d)) : ""}`) + `<span class="n">${formule(T`\Delta=${nb1(D)}`)}</span>`);
    F.phrase(D > 0 ? T`Deux valeurs propres réelles, symétriques par rapport à la droite en pointillés, d'abscisse $\frac t2$ : leur somme est la trace, $${t}$. Augmente $d$ : elles se rapprochent.` : D === 0 ? T`Les deux valeurs propres se rejoignent en $${nb1(m)}$ : $\chi_A$ a une racine double.` : T`Elles ont quitté l'axe réel : elles sont conjuguées. Leur somme vaut toujours $${t}$, et leur produit $${nb1(d)}$ est le carré de leur distance à l'origine.`);
    F.alt(`Valeurs propres dans le plan complexe pour une trace ${t} et un déterminant ${virg(d, 1)} : ${D > 0 ? `deux réels, ${virg(z[0][0])} et ${virg(z[1][0])}` : D === 0 ? `une valeur double, ${virg(m)}` : `deux complexes conjugués de partie réelle ${virg(m)}`}.`);
  };
};
