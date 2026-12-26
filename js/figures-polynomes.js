"use strict";
/* Figures à manipuler du chapitre 10. Même cadre que js/figures.js (poserFigure). Réutilise texteSvg, avecMoins
   (figures-arithmetique.js), repereF, vir (figures-techniques.js), caseMat (figures-matrices.js) et, des exercices, pT, pEv, pDe, pFo, pSo, pDi, pRa, facX, sg. */

/* Écrit Σ c_k t^k dans l'ordre donné ; c : fractions Q, t : texte de l'expression élevée à la puissance k. */
const enPuissances = (c, t) => c.map((q, k) => { if (!q.n) return ""; const v = texQ(q), m = k ? (k === 1 ? t : `${t}^{${k}}`) : ""; return m ? (v === "1" ? "+" + m : v === "-1" ? "-" + m : sg(v) + m) : sg(v); }).join("").replace(/^\+/, "") || "0";

/* 10.1 : vu de loin, un polynôme ressemble à son terme dominant. */
FIGURES.degrepoly = F => {
  let i = 0, z = 0; const L = [[4, 1, -4, 1], [3, -2, -5, 0, 1], [-30, 12, 4, -1]], R = [2.5, 4, 6, 10, 20, 50, 100, 1000];
  F.choix(L.map(p => `$${pT(p)}$`), 0, v => { i = v; }); F.regle(v => `fenêtre : ${formule(T`-${vir(R[v], 1)}\leqslant x\leqslant${vir(R[v], 1)}`)}`, 0, R.length - 1, 1, z, v => { z = v; });
  return () => {
    const P = L[i], n = P.length - 1, a = P[n], X = R[z], D = [...Array(n).fill(0), a], M = X ** n, h = 260, p = repereF(F, h, -1, 1, -1.15, 1.15), q = pEv(P, X) / pEv(D, X);
    F.svg(h, p.def + p.axes() + p.courbe(x => pEv(D, x * X) / M, "s-escalier") + p.courbe(x => pEv(P, x * X) / M, "s-courbe"));
    F.tete(`<span style="color:var(--analyse)">${formule("P=" + pT(P))}</span><span style="color:var(--algebre)">${formule(pT(D))}</span><span class="n">${formule(T`\frac{P(${vir(X, 1)})}{${a < 0 ? "-" : ""}${vir(X, 1)}^{${n}}}\approx${vir(q, 3)}`)}</span>`);
    F.phrase(z < 2 ? T`De près, les deux courbes n'ont rien à voir : tous les coefficients comptent. Élargis la fenêtre.` : z < 5 ? T`Les courbes se rapprochent. Le terme $${pT(D)}$ prend le dessus.` : T`De loin, on ne voit plus que le terme dominant : c'est lui qui donne le degré, et le signe à l'infini.`);
    F.alt(`Courbe de P et courbe de son terme dominant, pour x entre moins ${X} et ${X}. Le rapport des deux vaut environ ${virg(q, 3)} au bord droit.`);
  };
};

/* 10.2 : la division posée, une étape à la fois. */
FIGURES.divisionpoly = F => {
  let i = 0, e = 0; const L = [{ n: "Un exemple", A: [4, -5, 1, -3, 2], B: [2, -1, 1] }, { n: "Reste nul", A: [4, 0, 0, 0, 1], B: [2, 2, 1] }, { n: T`Par $X-2$`, A: [1, -4, 0, 1], B: [-2, 1] }], nb = l => l.A.length - l.B.length + 1;
  F.choix(L.map(l => l.n), 0, v => { i = v; e = 0; }); F.boutons([["Étape suivante", () => { e = Math.min(nb(L[i]), e + 1); }], ["Revenir en arrière", () => { e = Math.max(0, e - 1); }]]);
  return () => {
    const { A, B } = L[i], n = A.length, d = B.length - 1, m = nb(L[i]), h = 32, c = Math.min(76, (F.W - 6) / n), x0 = (F.W - n * c) / 2, ran = (p, y, cl) => p.map((v, k) => v === null ? "" : caseMat([[v]], x0 + (n - 1 - k) * c, y, c, h, () => cl)).join("");
    let R = A.slice(), Qo = Array(m).fill(0), y = 28, s = ran(A, y, "");
    for (let k = 0; k < e; k++) {
      const j = m - 1 - k, q = R[j + d]; Qo[j] = q; const S = Array(n).fill(null); B.forEach((b, t) => { S[j + t] = -q * b; R[j + t] -= q * b; }); y += h; s += ran(S, y, k === e - 1 ? "paye" : ""); s += ligne(x0, y + h - 1.5, x0 + n * c - 3, y + h - 1.5, "s-axe"); y += h + 1; s += ran(R.map((v, t) => t >= j + d ? null : v), y, k === m - 1 ? "sel" : "");
    }
    F.svg(28 + (2 * m + 1) * h + m + 4, s); for (let k = 0; k < n; k++) F.etiq(x0 + (n - 1 - k) * c + (c - 3) / 2, 14, k ? (k === 1 ? "X" : `X^{${k}}`) : "1", "encre2", "c");
    const j = m - e, q = e ? Qo[j] : 0, mo = q ? coef(q, j === 0 ? "1" : j === 1 ? "X" : `X^{${j}}`).replace(/^(-?)(\d+)1$/, "$1$2") : "0", fini = e === m, Rf = pNet(R);
    F.tete(formule(`A=${pT(A)}`) + formule(`B=${pT(B)}`) + `<span class="n">${formule(`Q=${e ? pT(Qo) + (fini ? "" : T`+\cdots`) : T`\cdots`}`)}</span>`);
    F.phrase(e === 0 ? T`Chaque colonne porte les coefficients d'une puissance de $X$, y compris les $0$. Touche « Étape suivante ».` : (q ? T`On retire $${mo}\times B$ (ligne bleue) pour annuler le terme dominant. ` : T`Le terme de degré $${j + d}$ est déjà nul : le quotient reçoit $0$. `) + (fini ? (pDg(Rf) < 0 ? T`Le reste est nul : $B$ divise $A$.` : T`Il reste $R=${pT(Rf)}$, de degré strictement inférieur à $${d}$ : c'est fini.`) : T`La ligne suivante est ce qu'il reste à diviser.`));
    F.alt(`Division posée, étape ${e} sur ${m}. Ce qu'il reste : coefficients ${R.slice().reverse().map(avecMoins).join(", ")}.`);
  };
};

/* 10.3 : la courbe près d'une racine dépend de sa multiplicité. */
FIGURES.multiplicite = F => {
  let m = 2, k = 1; const a = -1, b = 2;
  F.regle(v => `multiplicité de ${formule("-1")} : ${formule(String(v))}`, 1, 4, 1, m, v => { m = v; }); F.regle(v => `multiplicité de ${formule("2")} : ${formule(String(v))}`, 1, 4, 1, k, v => { k = v; });
  return () => {
    const f = x => (x - a) ** m * (x - b) ** k, h = 250; let M = 0; for (let j = 0; j <= 60; j++) M = Math.max(M, Math.abs(f(a + (b - a) * j / 60)));
    const p = repereF(F, h, -2.4, 3.4, -1.7, 1.7);
    F.svg(h, p.def + p.axes() + p.courbe(x => f(x) / M, "s-courbe") + rond(p.X(a), p.Y(0), 6, "temoin") + rond(p.X(b), p.Y(0), 6, "temoin")); p.nom(a, 0, "-1", "algebre", "c", 0, 20); p.nom(b, 0, "2", "algebre", "c", 0, 20);
    F.tete(formule(`P=${facX([[[1, 1], m], [[-2, 1], k]])}`) + `<span class="n">${formule(T`\deg P=${m + k}`)}</span>`);
    F.phrase(["", T`Racine simple en $-1$ : la courbe traverse l'axe, sans s'y poser. $P(-1)=0$ et $P'(-1)\neq0$.`, T`Racine double en $-1$ : la courbe touche l'axe et repart du même côté. $P$ et $P'$ s'annulent, pas $P''$.`, T`Racine triple en $-1$ : la courbe se pose sur l'axe, puis le traverse. $P$, $P'$ et $P''$ s'annulent.`, T`Racine de multiplicité $4$ : la courbe reste collée à l'axe, et repart du même côté. Le signe de $P$ ne change que si la multiplicité est impaire.`][m]);
    F.alt(`Courbe de P. La racine moins 1 est de multiplicité ${m}, la racine 2 de multiplicité ${k}. En moins 1, la courbe ${m % 2 ? "traverse" : "touche"} l'axe.`);
  };
};

/* 10.4 : reconstruire P à partir de ses dérivées en a. */
FIGURES.taylorpoly = F => {
  let a = 1, n = 1; const P = [1, -3, 0, 1], fac = [1, 1, 2, 6];
  F.regle(v => formule(`a=${vir(v / 2, 1)}`), -4, 4, 1, a, v => { a = v; }); F.regle(v => `jusqu'au degré ${formule(String(v))}`, 0, 3, 1, n, v => { n = v; });
  return () => {
    const t = a / 2, c = [0, 1, 2, 3].map(k => { const D = pDe(P, k); let num = 0; D.forEach((x, j) => { num += x * a ** j * 2 ** (3 - j); }); return Q(num, 8 * fac[k]); }), S = x => c.slice(0, n + 1).reduce((s, q, k) => s + q.n / q.d * (x - t) ** k, 0), h = 260, p = repereF(F, h, -2.8, 2.8, -4.5, 5.5);
    F.svg(h, p.def + p.axes() + p.courbe(x => pEv(P, x), "s-courbe") + p.courbe(S, "s-escalier") + rond(p.X(t), p.Y(pEv(P, t)), 6, "temoin")); p.nom(t, pEv(P, t), "a", "algebre", "c", 0, pEv(P, t) > 2 ? -18 : 18);
    F.tete(`<span style="color:var(--analyse)">${formule("P=" + pT(P))}</span><span class="n">${formule(enPuissances(c.slice(0, n + 1), a ? T`${a % 2 ? T`\Big` : ""}(X${a > 0 ? "-" : "+"}${texQ(Q(Math.abs(a), 2))}${a % 2 ? T`\Big` : ""})` : "X") + (n < 3 ? T`+\cdots` : ""))}</span>`);
    F.phrase([T`Un seul terme, $P(a)$ : on ne connaît que la hauteur du point.`, T`Avec $P'(a)$, on obtient la tangente en $a$${c[1].n ? "" : ", ici horizontale"}.`, T`Avec $\frac{P''(a)}{2!}$, on suit aussi la courbure${a ? "" : T`. Ici elle est nulle : rien ne change`}.`, T`Avec $\frac{P^{(3)}(a)}{3!}$, les deux courbes sont confondues : $P$ est entièrement connu par ses dérivées en un seul point.`][n]);
    F.alt(`Courbe de P et somme de Taylor en ${virg(t, 1)}, jusqu'au degré ${n}.`);
  };
};

/* 10.5 : les racines de X^n − 1, regroupées par paires de conjuguées. */
FIGURES.conjuguees = F => {
  let n = 5, k = 1; const rn = F.regle(v => formule(`n=${v}`), 2, 12, 1, n, v => { n = v; const m = Math.floor(n / 2); rk.max = m; if (k > m) { k = m; } rk.value = k; rk.previousElementSibling.innerHTML = formule(`k=${k}`); }), rk = F.regle(v => formule(`k=${v}`), 0, 2, 1, k, v => { k = v; }); rn.setAttribute("aria-label", "n");
  return () => {
    const h = 280, r = 104, cx = F.W / 2, cy = h / 2, pt = j => [cx + r * Math.cos(2 * Math.PI * j / n), cy - r * Math.sin(2 * Math.PI * j / n)], reel = k === 0 || 2 * k === n; let s = ligne(cx - r - 26, cy, cx + r + 26, cy, "s-axe") + ligne(cx, 4, cx, h - 4, "s-axe") + `<circle class="s-lien" fill="none" cx="${cx}" cy="${cy}" r="${r}"/>`;
    for (let j = 1; 2 * j < n; j++) s += ligne(...pt(j), ...pt(n - j), j === k ? "s-escalier" : "s-lien");
    for (let j = 0; j < n; j++) s += rond(...pt(j), j === k || j === n - k ? 7 : 4.6, j === k || j === n - k ? "temoin" : "garde");
    const g = pgcd(2 * k, n), nu = 2 * k / g, de = n / g, ang = T`\frac{${nu === 1 ? "" : nu}\pi}{${de}}`, spe = { "1/2": T`X^2+1`, "2/3": "X^2+X+1", "1/3": "X^2-X+1", "1/4": T`X^2-\sqrt2X+1`, "3/4": T`X^2+\sqrt2X+1`, "1/6": T`X^2-\sqrt3X+1`, "5/6": T`X^2+\sqrt3X+1` }[`${nu}/${de}`], fa = k === 0 ? "X-1" : reel ? "X+1" : T`X^2-2\cos\Big(${ang}\Big)X+1`;
    F.svg(h, s); if (!reel) { const [x, y] = pt(k); F.etiq(x + (x < cx ? -12 : 12), y - 12, "z", "algebre", x < cx ? "g" : "d"); F.etiq(x + (x < cx ? -12 : 12), h - y + 12, T`\overline z`, "algebre", x < cx ? "g" : "d"); }
    const d = Math.floor((n - 1) / 2);
    F.tete(formule(`X^{${n}}-1`) + `<span class="n">${formule(fa + (spe ? "=" + spe : ""))}</span>`);
    F.phrase((reel ? T`Cette racine est réelle : elle donne le facteur $${fa}$, de degré $1$.` : T`$z$ et $\overline z$ sont deux racines. Le produit $(X-z)(X-\overline z)$ est réel, et irréductible sur $\mathbb{R}$.`) + (d ? T` En tout : ${n % 2 ? "un facteur" : "deux facteurs"} de degré $1$ et ${d === 1 ? "un facteur" : `$${d}$ facteurs`} de degré $2$.` : T` Ici, tout se factorise sur $\mathbb{R}$.`));
    F.alt(`Les ${n} racines de X puissance ${n} moins 1 sur le cercle unité. La racine numéro ${k} ${reel ? "est réelle." : "est reliée à sa conjuguée."}`);
  };
};

/* 10.6 : une fraction est la somme de deux hyperboles. */
FIGURES.elementsimples = F => {
  let l = 2, m = -1;
  F.regle(v => formule(T`\lambda=${v}`), -3, 3, 1, l, v => { l = v; }); F.regle(v => formule(T`\mu=${v}`), -3, 3, 1, m, v => { m = v; });
  return () => {
    const h = 270, p = repereF(F, h, -5, 6, -5, 5), f = x => l / (x + 1), g = x => m / (x - 2), br = (u, cl, t) => t.map(([a, b]) => p.courbe(u, cl, a, b)).join(""), N = pNet([m - 2 * l, l + m]), G = [[-5, -1.02], [-.98, 6]], H = [[-5, 1.98], [2.02, 6]], A = [[-5, -1.02], [-.98, 1.98], [2.02, 6]];
    F.svg(h, p.def + p.axes() + (l ? ligne(p.X(-1), 6, p.X(-1), h - 6, "s-tiret") : "") + (m ? ligne(p.X(2), 6, p.X(2), h - 6, "s-tiret") : "") + (l ? br(f, "s-axe", G) : "") + (m ? br(g, "s-escalier", H) : "") + (l || m ? br(x => f(x) + g(x), "s-courbe", A) : "")); p.nom(-1, 0, "-1", "encre2", "g", -5, 14); p.nom(2, 0, "2", "encre2", "d", 5, 14);
    const el = [[l, "X+1"], [m, "X-2"]].filter(x => x[0]).map(([c, d], i) => T`${c < 0 ? "-" : i ? "+" : ""}\frac{${Math.abs(c)}}{${d}}`).join("") || "0";
    F.tete(`<span style="color:var(--analyse)">${formule(`F=${el}`)}</span>` + (l && m ? `<span class="n">${formule(`F=${fracX(N, "(X+1)(X-2)")}`)}</span>` : ""));
    F.phrase(l && m ? T`Près de $-1$, la courbe bleue suit $\frac{\lambda}{x+1}$ : l'autre terme reste fini. Près de $2$, elle suit $\frac{\mu}{x-2}$. Chaque pôle a son coefficient.` : l ? T`$\mu=0$ : $2$ n'est plus un pôle, il ne reste qu'une hyperbole.` : m ? T`$\lambda=0$ : $-1$ n'est plus un pôle, il ne reste qu'une hyperbole.` : T`Les deux coefficients sont nuls : $F=0$.`);
    F.alt(`Courbe de F, somme de ${avecMoins(l)} sur x plus 1 et de ${avecMoins(m)} sur x moins 2.`);
  };
};

/* 10.7 : le PGCD et le PPCM se lisent sur les exposants. */
FIGURES.euclidepoly = F => {
  let f = 0; const P = [[-1, 1], [2, 1], [1, 0, 1]], E = [[3, 1], [1, 2], [0, 2]];
  F.choix(P.map(p => `$${pT(p)}$`), 0, v => { f = v; [ra, rb].forEach((r, j) => { r.value = E[f][j]; r.previousElementSibling.innerHTML = nom[j](E[f][j]); }); });
  const nom = [v => `exposant dans ${formule("A")} : ${v}`, v => `exposant dans ${formule("B")} : ${v}`], ra = F.regle(nom[0], 0, 4, 1, E[0][0], v => { E[f][0] = v; }), rb = F.regle(nom[1], 0, 4, 1, E[0][1], v => { E[f][1] = v; });
  return () => {
    const u = 34, b = Math.min(46, (F.W - 60) / 6), h = 4 * u + 44, g = F.W / 3, fa = k => facX(P.map((p, i) => [p, k(E[i])])), mi = e => Math.min(...e), ma = e => Math.max(...e); let s = ligne(6, 4 * u + 8, F.W - 6, 4 * u + 8, "s-axe");
    E.forEach((e, i) => e.forEach((n, j) => { for (let t = 0; t < n; t++) s += `<rect class="s-case ${t < mi(e) ? "sel" : "paye"}" x="${(g * i + g / 2 + (j ? 1 : -b + 1)).toFixed(1)}" y="${4 * u + 8 - (t + 1) * u + 2}" width="${(b - 3).toFixed(1)}" height="${u - 4}"/>`; }));
    F.svg(h, s); E.forEach((e, i) => { F.etiq(g * i + g / 2, 4 * u + 36, pT(P[i]), i === f ? "algebre" : "encre", "c"); F.etiq(g * i + g / 2 - b / 2, 4 * u + 18, "A", "encre2", "c"); F.etiq(g * i + g / 2 + b / 2, 4 * u + 18, "B", "encre2", "c"); });
    const D = fa(mi);
    F.tete(formule("A=" + fa(e => e[0])) + formule("B=" + fa(e => e[1])) + `<span class="n">${formule(T`A\wedge B=${D}`)}</span>`);
    F.phrase(D === "1" ? T`Aucun bloc doré : $A$ et $B$ n'ont aucun facteur commun. Ils sont premiers entre eux, et leur PPCM est leur produit.` : T`En doré, ce que $A$ et $B$ ont en commun : c'est le PGCD. Pour chaque facteur, la plus haute des deux colonnes donne le PPCM : $${fa(ma)}$.`);
    F.alt(`Exposants des trois facteurs dans A : ${E.map(e => e[0]).join(", ")} ; dans B : ${E.map(e => e[1]).join(", ")}. En commun : ${E.map(mi).join(", ")}.`);
  };
};

/* 10.8 : trois points, trois morceaux, une somme. */
FIGURES.lagrangepoly = F => {
  let i = 0; const y = [2, -1, 1], x = [-1, 1, 2], L = [[2, -3, 1], [6, 3, -3], [-2, 0, 2]];       // 6L₁, 6L₂ et 6L₃
  F.choix(["Les trois morceaux", "Seulement la somme"], 0, v => { i = v; }); y.forEach((v, j) => F.regle(w => formule(`y_${j + 1}=${w}`), -3, 3, 1, v, w => { y[j] = w; }));
  return () => {
    const h = 280, p = repereF(F, h, -2.2, 3.2, -4.4, 4.4), ev = (l, t) => (l[0] + l[1] * t + l[2] * t * t) / 6, S = [0, 1, 2].map(k => L.reduce((s, l, j) => s + y[j] * l[k], 0));
    F.svg(h, p.def + p.axes() + (i ? "" : L.map((l, j) => y[j] ? p.courbe(t => y[j] * ev(l, t), "s-axe") : "").join("")) + p.courbe(t => ev(S, t), "s-courbe") + x.map((t, j) => ligne(p.X(t), p.Y(0), p.X(t), p.Y(y[j]), "s-tiret") + rond(p.X(t), p.Y(y[j]), 6.5, "temoin")).join(""));
    x.forEach((t, j) => p.nom(t, 0, `x_${j + 1}`, "encre2", "c", 0, y[j] < 0 ? -14 : 16));
    const po = texPoly({ 0: Q(S[0], 6), 1: Q(S[1], 6), 2: Q(S[2], 6) }, "X") || "0";
    F.tete(formule(T`P=${y.map((v, j) => v ? sg(coef(v, `L_${j + 1}`)) : "").join("").replace(/^\+/, "") || "0"}`) + `<span class="n">${formule("P=" + po)}</span>`);
    F.phrase(y.every(v => !v) ? T`Les trois valeurs sont nulles : le seul polynôme de degré au plus $2$ qui s'annule en trois points est $0$.` : !S[2] ? T`Les trois points sont alignés : le polynôme de degré au plus $2$ est ici de degré ${S[1] ? "$1$" : "$0$"}.` : i ? T`Une seule parabole passe par ces trois points.` : T`Chaque courbe fine s'annule en deux des trois points : elle ne règle qu'une seule valeur. Leur somme passe par les trois points.`);
    F.alt(`Polynôme d'interpolation prenant les valeurs ${y.map(avecMoins).join(", ")} en moins 1, 1 et 2.`);
  };
};

/* 10.9 : loin de l'origine, une fraction se confond avec sa partie entière. */
FIGURES.asymptotefrac = F => {
  let i = 0, t = 20; const L = [{ n: "Degré $0$", N: [1, 2], D: [-1, 1], y: [-4, 8] }, { n: "Degré $1$", N: [2, -1, 1], D: [-1, 1], y: [-8, 9] }, { n: "Degré $2$", N: [6, -4, 0, 1], D: [0, 2], y: [-7, 12], E: [-2, 0, .5], tE: T`\frac12X^2-2`, tR: T`\frac3X` }, { n: "Degré $-1$", N: [0, 4], D: [1, 0, 1], y: [-3, 3] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(v / 10, 1)}`), 12, 60, 1, t, v => { t = v; });
  return () => {
    const { N, D, y, E: E0, tE, tR } = L[i], q = E0 ? [E0] : pDi(N, D), E = q[0], h = 280, p = repereF(F, h, -6.3, 6.3, y[0], y[1]), f = v => pEv(N, v) / pEv(D, v), po = i === 2 ? 0 : i === 3 ? null : 1, x = t / 10, e = f(x) - pEv(E, x);
    F.svg(h, p.def + p.axes() + (po ? ligne(p.X(po), 6, p.X(po), h - 6, "s-tiret") : "") + p.courbe(v => pEv(E, v), "s-escalier") + (po === null ? p.courbe(f, "s-courbe") : p.courbe(f, "s-courbe", -6.3, po - .02) + p.courbe(f, "s-courbe", po + .02, 6.3)) + (p.dans(x, f(x)) ? ligne(p.X(x), p.Y(f(x)), p.X(x), p.Y(pEv(E, x)), "s-seg") : ""));
    F.tete(`<span style="color:var(--analyse)">${formule(`F=${fracX(N, pT(D))}`)}</span><span style="color:var(--algebre)">${formule(`E=${tE || pT(E) || 0}`)}</span><span class="n">${formule(T`F(x)-E(x)\approx${vir(e, 2)}`)}</span>`);
    F.phrase(i === 3 ? T`Le degré est strictement négatif : la partie entière est nulle, et $F$ tend vers $0$.` : T`$F=${tE || pT(E)}+${tR || fracX(q[1], pT(D))}$. Le second terme est de degré strictement négatif : il tend vers $0$, et les deux courbes se rejoignent à l'infini.`);
    F.alt(`Courbe d'une fraction rationnelle et de sa partie entière. En ${virg(x, 1)}, l'écart vaut ${virg(e, 2)}.`);
  };
};
