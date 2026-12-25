"use strict";
/* Figures à manipuler du chapitre 2. Même cadre que js/figures.js (poserFigure). */

const dec = (v, k = 2) => virg(v, k).replace(",", "{,}").replace("−", "-");
/* Écriture d'un angle p·π/12, p entier. */
const angle12 = p => { const q = Q(p, 12); return q.n === 0 ? "0" : `${q.n < 0 ? "-" : ""}${q.d === 1 ? (Math.abs(q.n) === 1 ? "" : Math.abs(q.n)) + T`\pi` : T`\frac{${Math.abs(q.n) === 1 ? "" : Math.abs(q.n)}\pi}{${q.d}}`}`; };
const arcSvg = (cx, cy, r, a, b, c) => { let d = ""; const N = 40; for (let k = 0; k <= N; k++) { const t = a + (b - a) * k / N; d += `${k ? "L" : "M"}${(cx + r * Math.cos(t)).toFixed(1)} ${(cy - r * Math.sin(t)).toFixed(1)}`; } return `<path class="${c}" d="${d}"/>`; };

/* 2.1 : chaque différence est une marche ; la somme est la hauteur totale. */
FIGURES.telescope = F => {
  let i = 0, n = 5;
  const S = [
    { t: T`a_k=k^2`, a: k => k * k, d: "2k+1", r: n => T`(n+1)^2-1=${(n + 1) ** 2 - 1}` },
    { t: T`a_k=\sqrt{k}`, a: k => Math.sqrt(k), d: T`\sqrt{k+1}-\sqrt{k}`, r: n => T`\sqrt{n+1}-1\approx${dec(Math.sqrt(n + 1) - 1)}` },
    { t: T`a_k=-\frac1k`, a: k => -1 / k, d: T`\frac{1}{k(k+1)}`, r: n => T`1-\frac{1}{n+1}=\frac{${n}}{${n + 1}}` }
  ];
  F.choix(S.map(s => `$${s.t}$`), 0, k => { i = k; });
  F.regle(v => formule(`n=${v}`), 1, 8, 1, n, v => { n = v; });
  return () => {
    const s = S[i], W = Math.min(F.W, 560), h = 270, a0 = s.a(1), a1 = s.a(9), Y = v => h - 26 - (v - a0) * (h - 58) / (a1 - a0), fin = W - 74, X = k => 20 + (k - 1) * (fin - 20) / 8;
    let g = ligne(X(1), Y(a0), fin + 20, Y(a0), "s-axe") + ligne(X(1), Y(s.a(n + 1)), fin + 20, Y(s.a(n + 1)), "s-tiret");
    for (let k = 1; k <= n; k++) g += ligne(X(k), Y(s.a(k)), X(k + 1), Y(s.a(k)), "s-lien") + ligne(X(k + 1), Y(s.a(k)), X(k + 1), Y(s.a(k + 1)), "s-seg" + (k === n ? " der" : ""));
    g += ligne(fin + 14, Y(a0), fin + 14, Y(s.a(n + 1)), "s-lim");
    F.svg(h, g);
    F.etiq(fin + 20, Y(a0) + 2, "a_1", "encre2"); F.etiq(fin + 20, Math.min(Y(s.a(n + 1)), Y(a0) - 22), `a_{${n + 1}}`, "analyse");
    F.tete(formule(T`\sum_{k=1}^{n}(a_{k+1}-a_k)=a_{n+1}-a_1`));
    F.phrase(T`Ici, $a_{k+1}-a_k=${s.d}$ : c'est la hauteur de la marche numéro $k$. Les $${n}$ marches mises bout à bout montent de $a_1$ à $a_{${n + 1}}$ : la somme vaut $${s.r(n)}$.`);
    F.alt(`Un escalier de ${n} marches. La hauteur totale est la différence entre le dernier et le premier terme.`);
  };
};

/* 2.2 : le même tableau, additionné par lignes ou par colonnes. */
FIGURES.tableau = F => {
  const n = 5; let tri = false, col = false, m = 2;
  F.choix(["Tout le tableau", T`$i\leqslant j$ seulement`], 0, k => { tri = !!k; }); F.choix(["Par lignes", "Par colonnes"], 0, k => { col = !!k; });
  const r = F.regle(v => formule(`${col ? "j" : "i"}=${v}`), 1, n, 1, m, v => { m = v; });
  return () => {
    r.previousElementSibling.innerHTML = formule(`${col ? "j" : "i"}=${m}`);
    const W = Math.min(F.W, 420), c = Math.min(46, (W - 60) / n), x0 = 54, y0 = 34, h = y0 + n * c + 12; let s = "", k = 0;
    for (const i of entre(1, n)) for (const j of entre(1, n)) { const dans = !tri || i <= j, sel = dans && (col ? j : i) === m; if (sel) k++; if (dans) s += `<rect class="s-case paye ${sel ? "sel" : ""}" x="${x0 + (j - 1) * c + 2}" y="${y0 + (i - 1) * c + 2}" width="${c - 4}" height="${c - 4}" rx="3"/>`; else s += rond(x0 + (j - .5) * c, y0 + (i - .5) * c, 2.5, "pale"); }
    F.svg(h, s);
    for (const j of entre(1, n)) { F.etiq(x0 + (j - .5) * c, 16, `j=${j}`, col && j === m ? "algebre" : "encre2", "c"); F.etiq(x0 - 10, y0 + (j - .5) * c, `i=${j}`, !col && j === m ? "algebre" : "encre2", "g"); }
    const a = col ? T`\sum_{j=1}^{n}\sum_{i=1}^{${tri ? "j" : "n"}}a_{i,j}` : T`\sum_{i=1}^{n}\sum_{j=${tri ? "i" : "1"}}^{n}a_{i,j}`;
    F.tete(formule(a));
    F.phrase(!tri ? T`${col ? "Colonne" : "Ligne"} $${m}$ : ${col ? "$i$" : "$j$"} prend les $n$ valeurs. Changer d'ordre ne change rien aux bornes, parce que le tableau est un carré.` : col ? T`Dans la colonne $j=${m}$, $i$ va de $1$ à $j=${m}$ : ${k} case${k > 1 ? "s" : ""}. La borne du haut dépend de $j$.` : T`Dans la ligne $i=${m}$, $j$ va de $i=${m}$ à $n$ : ${k} case${k > 1 ? "s" : ""}. La borne du bas dépend de $i$.`);
    F.alt(`Tableau de 5 lignes et 5 colonnes${tri ? ", limité aux cases où i est inférieur ou égal à j" : ""}. ${col ? "Colonne" : "Ligne"} ${m} mise en évidence : ${k} cases.`);
  };
};

/* 2.3 : le triangle de Pascal. On touche une case pour voir d'où elle vient. */
FIGURES.pascal = F => {
  let n = 5, k = 2;
  F.regle(v => formule(`n=${v}`), 1, 8, 1, n, v => { n = v; k = Math.min(k, n); rk.max = n; rk.value = k; rk.previousElementSibling.innerHTML = formule(`k=${k}`); });
  const rk = F.regle(v => formule(`k=${v}`), 0, 8, 1, k, v => { k = Math.min(v, n); }); rk.max = n;
  return () => {
    const W = Math.min(F.W, 500), c = Math.min(50, W / 9), hl = 34, h = 9 * hl + 4, X = (i, j) => W / 2 + (j - i / 2) * c, Y = i => i * hl + 18; let s = "";
    const par = (i, j) => i === n - 1 && (j === k || j === k - 1) && j >= 0 && j <= i;
    for (let i = 0; i <= 8; i++) for (let j = 0; j <= i; j++) { const sel = i === n && j === k; s += `<rect class="s-case ${sel ? "sel" : i === n ? "paye" : ""} ${par(i, j) ? "init" : ""}" x="${(X(i, j) - c / 2 + 2).toFixed(1)}" y="${Y(i) - 14}" width="${(c - 4).toFixed(1)}" height="28" rx="4"/><text class="svg-t ${sel ? "sel" : ""}" x="${X(i, j).toFixed(1)}" y="${Y(i) + 1}">${binom(i, j)}</text>`; }
    F.svg(h, s);
    const b = binom(n, k), B = (a, c) => T`\binom{${a}}{${c}}`;
    F.tete(formule(k === 0 || k === n ? T`${B(n, k)}=1` : T`${B(n, k)}=${B(n - 1, k - 1)}+${B(n - 1, k)}=${binom(n - 1, k - 1)}+${binom(n - 1, k)}=${b}`));
    F.phrase(T`La ligne $n=${n}$ donne les coefficients de $(a+b)^{${n}}$ : le terme en $a^{${k}}b^{${n - k}}$ a pour coefficient $${b}$. ${k * 2 === n ? "Cette case est au centre de sa ligne." : T`Par symétrie, le terme en $a^{${n - k}}b^{${k}}$ a le même.`} La somme de la ligne vaut $2^{${n}}=${2 ** n}$.`);
    F.alt(`Triangle de Pascal jusqu'à la ligne 8. La case de la ligne ${n}, colonne ${k}, vaut ${b}.`);
  };
};

/* 2.4 : |x|, |y|, |x+y| et |x−y| comme longueurs. */
FIGURES.triangulaire = F => {
  let x = 3, y = -2; const R = 10;
  F.regle(v => formule(`x=${v}`), -5, 5, 1, x, v => { x = v; }); F.regle(v => formule(`y=${v}`), -5, 5, 1, y, v => { y = v; });
  return () => {
    const W = F.W, L = 74, pl = W - L - 14, lg = [["|x|", Math.abs(x), "s-dep"], ["|y|", Math.abs(y), "s-arr"], ["|x+y|", Math.abs(x + y), "s-seg"], ["|x-y|", Math.abs(x - y), "s-seg"]], X = v => L + v * pl / R, h = 176; let s = "";
    for (let k = 0; k <= R; k++) s += ligne(X(k), 8, X(k), 150, "s-lien");
    const ax = Math.abs(x), ay = Math.abs(y);
    if (ax) s += ligne(X(0), 28, X(ax), 28, "s-epais s-dep"); if (ay) s += ligne(X(ax), 28, X(ax + ay), 28, "s-epais s-arr");
    [[78, Math.abs(x + y)], [128, Math.abs(x - y)]].forEach(([yy, v]) => { s += v ? ligne(X(0), yy, X(v), yy, "s-epais s-seg") : rond(X(0), yy, 5); });
    F.svg(h, s);
    F.etiq(L - 10, 28, "|x|+|y|", "encre", "g"); F.etiq(L - 10, 78, lg[2][0], "encre", "g"); F.etiq(L - 10, 128, lg[3][0], "encre", "g"); [0, 5, 10].forEach(k => F.etiq(X(k), 163, String(k), "encre2", "c"));
    F.tete(formule(T`\big||x|-|y|\big|\leqslant|x\pm y|\leqslant|x|+|y|`));
    const p = x * y;
    F.phrase(T`$|x|+|y|=${ax + ay}$, $|x+y|=${Math.abs(x + y)}$ et $|x-y|=${Math.abs(x - y)}$. ` + (p > 0 ? T`$x$ et $y$ ont le même signe : l'égalité a lieu pour $x+y$, et $|x-y|$ atteint la plus petite valeur possible, $\big||x|-|y|\big|$.` : p < 0 ? T`$x$ et $y$ sont de signes contraires : $x+y$ est plus court, et l'égalité a lieu pour $x-y$.` : T`L'un des deux nombres est nul : tout est égal.`));
    F.alt(`Longueurs comparées : somme des valeurs absolues ${ax + ay}, valeur absolue de la somme ${Math.abs(x + y)}, valeur absolue de la différence ${Math.abs(x - y)}.`);
  };
};

/* 2.5 : deux droites, un paramètre, trois situations. */
FIGURES.droites = F => {
  let m = 3, c = 2;
  F.regle(v => formule(`m=${dec(v / 2, 1).replace("{,}0", "")}`), -4, 6, 1, 6, v => { m = v / 2; }); F.regle(v => formule(`c=${v}`), -2, 4, 1, c, v => { c = v; });
  return () => {
    const W = Math.min(F.W, 440), h = 270, u = Math.min(W / 10.4, 30), X = x => W / 2 + (x - 1) * u, Y = y => h / 2 - (y - 1) * u, B = 6, id = "d" + Math.random().toString(36).slice(2, 7), M = dec(m, 1).replace("{,}0", ""), P = v => Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-9 && Math.abs(v * 2 - Math.round(v * 2)) < 1e-9 ? dec(v, 1).replace("{,}0", "") : T`${dec(v)}`;
    let s = `<defs><clipPath id="${id}"><rect x="4" y="4" width="${W - 8}" height="${h - 8}"/></clipPath></defs>` + ligne(4, Y(0), W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe");
    const L = (f, cl) => `<g clip-path="url(#${id})">${ligne(X(-9), Y(f(-9)), X(11), Y(f(11)), cl)}</g>`;
    s += L(x => 2 - x, "s-lim") + L(x => c - m * x, "s-seuil"); const un = m !== 1, x0 = (c - 2) / (m - 1), y0 = 2 - x0, vu = un && X(x0) > 6 && X(x0) < W - 6 && Y(y0) > 6 && Y(y0) < h - 6; if (vu) s += rond(X(x0), Y(y0), 6, "temoin");
    F.svg(h, s);
    F.tete(formule(SYS2("x+y=2", `${m === 1 ? "" : m === -1 ? "-" : m === 0 ? "" : M}${m === 0 ? "" : "x+"}y=${c}`)) + `<span class="n">${un ? "une solution" : c === 2 ? "une infinité" : "aucune"}</span>`);
    F.phrase(un ? T`$L_2\leftarrow L_2-L_1$ donne $${m - 1 === 1 ? "" : m - 1 === -1 ? "-" : dec(m - 1, 1).replace("{,}0", "")}x=${c - 2}$. Le pivot n'est pas nul : une seule solution, $x${P(x0) === dec(x0) ? T`\approx` : "="}${P(x0) === "-0" ? "0" : P(x0)}$${vu ? "" : ", hors du cadre"}.` : c === 2 ? T`$L_2\leftarrow L_2-L_1$ donne $0=0$ : la deuxième ligne n'apporte rien. Les droites sont confondues.` : T`$L_2\leftarrow L_2-L_1$ donne $0=${c - 2}$ : c'est impossible. Les droites sont strictement parallèles.`);
    F.alt(`Deux droites : ${un ? "elles se coupent en un point." : c === 2 ? "elles sont confondues." : "elles sont strictement parallèles."}`);
  };
};
const SYS2 = (a, b) => T`\begin{cases}${a}\\ ${b}\end{cases}`;

/* 2.6 : les angles associés. */
FIGURES.cercle = F => {
  let p = 35, i = 0;
  const A = [
    [T`$-t$`, p => -p, T`\cos(-t)=\cos t,\quad\sin(-t)=-\sin t`, "Symétrie par rapport à l'axe horizontal : même abscisse, ordonnées opposées."],
    [T`$\pi-t$`, p => 180 - p, T`\cos(\pi-t)=-\cos t,\quad\sin(\pi-t)=\sin t`, "Symétrie par rapport à l'axe vertical : même ordonnée, abscisses opposées."],
    [T`$\pi+t$`, p => 180 + p, T`\cos(\pi+t)=-\cos t,\quad\sin(\pi+t)=-\sin t`, "Demi-tour : les deux coordonnées changent de signe."],
    [T`$\frac{\pi}{2}-t$`, p => 90 - p, T`\cos\left(\frac{\pi}{2}-t\right)=\sin t,\quad\sin\left(\frac{\pi}{2}-t\right)=\cos t`, T`Symétrie par rapport à la droite d'équation $y=x$ : les deux coordonnées s'échangent.`],
    [T`$\frac{\pi}{2}+t$`, p => 90 + p, T`\cos\left(\frac{\pi}{2}+t\right)=-\sin t,\quad\sin\left(\frac{\pi}{2}+t\right)=\cos t`, "Quart de tour : la nouvelle ordonnée est l'ancienne abscisse, la nouvelle abscisse est l'opposé de l'ancienne ordonnée."]
  ];
  F.choix(A.map(a => a[0]), 0, k => { i = k; }); F.regle(v => `<span>${formule("t")} : ${v}°</span>`, 0, 360, 5, p, v => { p = v; });
  return () => {
    const W = Math.min(F.W, 460), h = 300, r = 106, cx = W / 2, cy = h / 2, f = Math.PI / 180, t = p * f, u = A[i][1](p) * f, X = a => cx + r * Math.cos(a), Y = a => cy - r * Math.sin(a);
    let s = `<circle class="s-cercle" cx="${cx}" cy="${cy}" r="${r}"/>` + ligne(cx - r - 26, cy, cx + r + 26, cy, "s-axe") + ligne(cx, cy - r - 26, cx, cy + r + 26, "s-axe") + (i === 3 ? ligne(cx - r * .8, cy + r * .8, cx + r * .8, cy - r * .8, "s-tiret") : "");
    s += ligne(X(t), Y(t), X(u), Y(u), "s-lien") + ligne(cx, cy, X(t), Y(t), "s-lim") + ligne(cx, cy, X(u), Y(u), "s-seuil") + ligne(cx, cy, X(t), cy, "s-epais s-dep") + ligne(cx, cy, cx, Y(t), "s-epais s-arr") + ligne(X(t), Y(t), X(t), cy, "s-lien") + ligne(X(t), Y(t), cx, Y(t), "s-lien") + rond(X(t), Y(t), 6, "garde") + rond(X(u), Y(u), 6, "temoin");
    F.svg(h, s); const pres = Math.hypot(X(t) - X(u), Y(t) - Y(u)) < 26, E = (a, l, c, k = l.length > 8 ? 34 : 22) => F.etiq(cx + (r + k) * Math.cos(a), cy - (r + k - 3) * Math.sin(a), l, c, "c");
    E(t, "t", "analyse"); if (!pres) E(u, A[i][0].replace(/\$/g, ""), "algebre");
    F.tete(A[i][2].split(",\\quad").map(x => formule(x)).join("")); F.phrase(A[i][3]);
    F.alt(`Cercle trigonométrique avec le point associé à t, ${p} degrés, et le point obtenu par la transformation choisie.`);
  };
};

/* 2.7 : l'angle entre les deux rayons, et son cosinus. */
FIGURES.addition = F => {
  let a = 8, b = 3; const f = Math.PI / 12;
  F.regle(v => formule(`a=${angle12(v)}`), 0, 12, 1, a, v => { a = v; }); F.regle(v => formule(`b=${angle12(v)}`), 0, 12, 1, b, v => { b = v; });
  return () => {
    const W = Math.min(F.W, 460), h = 210, r = 142, cx = W / 2, cy = h - 34, R = Math.min(r, cx - 26), X = (t, k = 1) => cx + k * R * Math.cos(t), Y = (t, k = 1) => cy - k * R * Math.sin(t), u = a * f, v = b * f;
    let s = arcSvg(cx, cy, R, 0, Math.PI, "s-cercle") + ligne(cx - R - 14, cy, cx + R + 14, cy, "s-axe") + ligne(cx, cy, X(u), Y(u), "s-seuil") + ligne(cx, cy, X(v), Y(v), "s-lim") + (a !== b ? arcSvg(cx, cy, 40, v, u, "s-fleche") : "") + rond(X(u), Y(u), 6, "temoin") + rond(X(v), Y(v), 6, "garde");
    F.svg(h, s); const C = Math.cos(u) * Math.cos(v), S = Math.sin(u) * Math.sin(v), z = x => Math.abs(x) < .005 ? 0 : x;
    if (Math.abs(a - b) > 1) F.etiq(cx + 66 * Math.cos((u + v) / 2), cy - 62 * Math.sin((u + v) / 2), "a-b", "algebre", "c");
    F.etiq(X(u, 1 + 18 / R), Y(u, 1 + 16 / R), a === b ? "A=B" : "A", "algebre", "c"); if (a !== b) F.etiq(X(v, 1 + 18 / R), Y(v, 1 + 16 / R), "B", "analyse", "c"); F.etiq(cx - 8, cy + 16, "O", "encre2", "g");
    F.tete(formule(T`\cos(a-b)=\cos a\cos b+\sin a\sin b`));
    F.phrase(T`Avec les coordonnées : $${dec(z(C))}${S < -.005 ? "-" : "+"}${dec(Math.abs(z(S)))}$, soit environ $${dec(z(C + S))}$. Avec l'angle : $a-b=${angle12(a - b)}$, dont le cosinus est environ $${dec(z(Math.cos(u - v)))}$. C'est le même produit scalaire.` + (Math.abs(a - b) === 6 ? T` Il est nul : les deux rayons sont perpendiculaires.` : ""));
    F.alt(`Demi-cercle trigonométrique. A est associé à a et B à b. L'angle entre les deux rayons mesure ${Math.abs(a - b) * 15} degrés.`);
  };
};

/* 2.8 : la tangente se lit sur la droite x = 1. */
FIGURES.tangente = F => {
  let p = 40;
  F.regle(v => `<span>${formule("t")} : ${virg(v, 0)}°</span>`, -80, 260, 5, p, v => { p = v; });
  return () => {
    const W = Math.min(F.W, 460), h = 320, r = Math.min(82, W / 4.6), cx = W * .42, cy = h / 2, t = p * Math.PI / 180, X = cx + r * Math.cos(t), Y = cy - r * Math.sin(t), def = Math.abs(Math.cos(t)) > 1e-9, v = Math.tan(t), yT = cy - r * v, vu = def && yT > 8 && yT < h - 8, id = "t" + Math.random().toString(36).slice(2, 7);
    let s = `<defs><clipPath id="${id}"><rect x="2" y="2" width="${W - 4}" height="${h - 4}"/></clipPath></defs><circle class="s-cercle" cx="${cx}" cy="${cy}" r="${r}"/>` + ligne(cx - r - 22, cy, cx + r + 34, cy, "s-axe") + ligne(cx, 6, cx, h - 6, "s-axe") + ligne(cx + r, 4, cx + r, h - 4, "s-tiret");
    const g = 4 * h; s += `<g clip-path="url(#${id})">${ligne(cx - g * Math.cos(t), cy + g * Math.sin(t), cx + g * Math.cos(t), cy - g * Math.sin(t), "s-seuil")}${def ? ligne(cx + r, cy, cx + r, Math.max(-50, Math.min(h + 50, yT)), "s-epais s-dep") : ""}</g>` + rond(X, Y, 6, "garde") + (vu ? rond(cx + r, yT, 6, "temoin") : "");
    F.svg(h, s);
    F.etiq(cx + (r + 17) * Math.cos(t + .24), cy - (r + 17) * Math.sin(t + .24), "M", "analyse", "c"); if (vu) F.etiq(cx + r + 12, yT + (v >= .35 ? 17 : -19), T`\tan t`, "algebre"); F.etiq(cx + r + 8, h - 16, "x=1", "encre2");
    F.tete(formule(def ? T`\tan t=\frac{\sin t}{\cos t}${Math.abs(v) < 1e-9 ? "=0" : Math.abs(Math.abs(v) - 1) < 1e-9 ? `=${v > 0 ? 1 : -1}` : T`\approx${dec(v)}`}` : T`\tan t\text{ n'existe pas}`));
    F.phrase(!def ? T`$\cos t=0$ : la droite $(OM)$ est parallèle à la droite d'équation $x=1$. Il n'y a pas de point d'intersection, donc pas de tangente.` : Math.cos(t) < 0 ? T`$M$ est à gauche : on prolonge la droite $(OM)$ de l'autre côté. On lit la même valeur qu'un demi-tour plus tôt : $\tan(t+\pi)=\tan t$.` : Math.abs(v) > 1.9 ? T`Près de $\frac{\pi}{2}$ ou de $-\frac{\pi}{2}$, le cosinus est proche de $0$ : la tangente devient très grande en valeur absolue.` : T`$\tan t$ est la pente de la droite $(OM)$. On la lit à la verticale du point d'abscisse $1$.`);
    F.alt(`Cercle trigonométrique, droite passant par O et M, et droite verticale d'abscisse 1. ${def ? "La tangente vaut environ " + virg(v) + "." : "La tangente n'existe pas."}`);
  };
};
