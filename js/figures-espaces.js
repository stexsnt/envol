"use strict";
/* Figures à manipuler du chapitre 12. Même cadre que js/figures.js (poserFigure). Réutilise versFin, texteSvg (figures-arithmetique.js),
   vir (figures-techniques.js) et, des exercices, vT, vCo, lin, sg. */

/* Repère plan centré, u pixels par unité ; cadre découpé. */
const planEv = (F, h, u, cx = 0, cy = 0) => { const X = x => F.W / 2 + (x - cx) * u, Y = y => h / 2 - (y - cy) * u, pt = p => [X(p[0]), Y(p[1])], loin = 40; return { X, Y, pt, axes: () => ligne(4, Y(0), F.W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe"), droite: (d, c, o = [0, 0]) => ligne(...pt(vCo([1, -loin], [o, d])), ...pt(vCo([1, loin], [o, d])), c), dans: (id, s) => `<defs><clipPath id="${id}"><rect x="0" y="0" width="${F.W}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>` }; };
const nb1 = x => vir(x, 2), vN = v => `(${v.map(nb1).join(T`\,;\,`)})`;
/* Vue de l'espace : rotation d'angle th autour de l'axe vertical, puis légère plongée. */
const vue3 = (F, h, u, th, el = .38) => p => { const c = Math.cos(th), s = Math.sin(th), a = p[0] * c + p[1] * s, b = -p[0] * s + p[1] * c; return [F.W / 2 + a * u, h / 2 - (p[2] * Math.cos(el) - -b * Math.sin(el) * 1) * u]; };
const axes3 = (F, V, m) => { const o = V([0, 0, 0]); [["x", [m, 0, 0]], ["y", [0, m, 0]], ["z", [0, 0, m]]].forEach(([t, p]) => { const q = V(p); F.etiq(q[0] + (q[0] - o[0]) * .09, q[1] + (q[1] - o[1]) * .09 - 2, t, "encre2", "c"); }); }, axes3s = (V, m) => [[m, 0, 0], [0, m, 0], [0, 0, m]].map(p => versFin(V([0, 0, 0]), V(p), "s-axe", 0)).join("");
const carre3 = (V, a, b, m, c) => `<path class="${c}" d="M${[[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([s, t]) => V(vCo([s * m, t * m], [a, b])).map(x => x.toFixed(1)).join(" ")).join("L")}Z"/>`;

/* 12.1 : une combinaison de deux vecteurs de F reste-t-elle dans F ? */
FIGURES.sevfig = F => {
  let i = 0, l = 1, m = 1; const L = [
    { n: "Une droite", x: [2, 1], y: [-1, -.5], t: T`F=\mathrm{Vect}\big((2,1)\big)`, d: p => Math.abs(p[0] - 2 * p[1]) < 1e-9 }, { n: "Une droite décalée", x: [0, 1], y: [2, 0], t: T`F=\{(x,y),\ x+2y=2\}`, d: p => Math.abs(p[0] + 2 * p[1] - 2) < 1e-9 },
    { n: "Deux droites", x: [2, 0], y: [0, 1], t: T`F=\{(x,y),\ xy=0\}`, d: p => Math.abs(p[0] * p[1]) < 1e-9 }, { n: "Un quart de plan", x: [2, .5], y: [.5, 1], t: T`F=\{x\geqslant0\text{ et }y\geqslant0\}`, d: p => p[0] >= -1e-9 && p[1] >= -1e-9 }];
  F.choix(L.map(x => x.n), 0, v => { i = v; }); F.regle(v => formule(T`\lambda=${nb1(v / 2)}`), -4, 4, 1, 2, v => { l = v / 2; }); F.regle(v => formule(T`\mu=${nb1(v / 2)}`), -4, 4, 1, 2, v => { m = v / 2; });
  return () => {
    const { x, y, t, d } = L[i], h = 270, R = planEv(F, h, Math.min((F.W - 16) / 11, 42)), z = vCo([l, m], [x, y]), ok = d(z), O = R.pt([0, 0]);
    let s = i === 3 ? `<rect class="s-bande" x="${R.X(0)}" y="0" width="${F.W}" height="${R.Y(0)}"/>` : ""; s += R.axes(); if (i === 0) s += R.droite([2, 1], "s-lim"); if (i === 1) s += R.droite([2, -1], "s-lim", [2, 0]); if (i === 2) s += R.droite([1, 0], "s-lim") + R.droite([0, 1], "s-lim");
    s += versFin(O, R.pt(x), "s-courbe", 0) + versFin(O, R.pt(y), "s-courbe", 0) + (Math.hypot(...z) > .01 ? versFin(O, R.pt(z), "s-escalier", 7) : "") + rond(...R.pt(z), 7, ok ? "garde" : "temoin");
    F.svg(h, R.dans("cad-sev", s)); F.etiq(R.X(x[0]) + 5, R.Y(x[1]) + (i === 0 ? 16 : -12), "x", "analyse"); F.etiq(R.X(y[0]) + (i === 0 ? -5 : 6), R.Y(y[1]) - 13, "y", "analyse", i === 0 ? "g" : "d");
    F.tete(formule(t) + `<span class="n">${formule(T`${l === 0 && m === 0 ? "0" : lin2Q([Q(2 * l, 2), Q(2 * m, 2)], ["x", "y"])}=${vN(z)}`)}</span>`);
    F.phrase((ok ? T`Cette combinaison est dans $F$. ` : T`Cette combinaison est <strong>sortie de $F$</strong>. `) + [T`Et tu ne pourras pas en sortir : $F$ est un sous-espace.`, T`Règle $\lambda=\mu=0$ : $F$ ne contient même pas l'origine.`, ok ? T`Mais essaie $\lambda=\mu=1$.` : T`Une seule combinaison qui sort suffit : $F$ n'est pas un sous-espace.`, ok ? T`Avec des coefficients positifs, on y reste. Essaie un coefficient négatif.` : T`$F$ est stable par addition, mais pas par multiplication par un nombre négatif.`][i]);
    F.alt(`Deux vecteurs x et y de F, et la combinaison ${virg(l, 1)} x plus ${virg(m, 1)} y, qui est ${ok ? "dans F" : "hors de F"}.`);
  };
};

/* 12.2 : les combinaisons à coefficients entiers de un, deux ou trois vecteurs. On tourne autour. */
FIGURES.vectfig = F => {
  let i = 1, th = 20; const u = [1, .4, .3], v = [-.3, 1, .4], w = [.7, 1.4, .7], z = [.2, -.2, 1.1], L = [{ n: "$u$", f: [u] }, { n: "$u,v$", f: [u, v] }, { n: "$u,v,u+v$", f: [u, v, w] }, { n: "$u,v,w$", f: [u, v, z] }];
  F.choix(L.map(l => l.n), 1, x => { i = x; }); F.regle(x => `tourner : ${formule(x + T`^\circ`)}`, 0, 180, 2, th, x => { th = x; });
  return () => {
    const f = L[i].f, h = 280, V = vue3(F, h, Math.min((F.W - 20) / 6.6, 50), th * Math.PI / 180), P = [], k = i === 3 ? 1 : 2; for (let a = -k; a <= k; a++) for (let b = f.length > 1 ? -k : 0; b <= (f.length > 1 ? k : 0); b++) for (let c = f.length > 2 ? -1 : 0; c <= (f.length > 2 ? 1 : 0); c++) { const p = vCo([a, b, c].slice(0, f.length), f); if (!P.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-6)) P.push(p); }
    const o = V([0, 0, 0]); let s = axes3s(V, 2.4) + (i === 1 || i === 2 ? carre3(V, u, v, 2.4, "s-plan-f") : "") + (i === 0 ? ligne(...V(u.map(x => -2.8 * x)), ...V(u.map(x => 2.8 * x)), "s-lim") : "") + P.map(p => rond(...V(p), 3.6)).join("") + f.map((x, j) => versFin(o, V(x), j === 2 ? "s-escalier" : "s-courbe", 0)).join("");
    F.svg(h, s); axes3(F, V, 2.4); f.forEach((x, j) => { const q = V(x.map(t => t * 1.32)); F.etiq(q[0], q[1] - 8, j === 2 ? (i === 2 ? "u+v" : "w") : "uv"[j], j === 2 ? "algebre" : "analyse", "c"); });
    F.tete(formule([T`\mathrm{Vect}(u)`, T`\mathrm{Vect}(u,v)`, T`\mathrm{Vect}(u,v,u+v)`, T`\mathrm{Vect}(u,v,w)`][i]));
    F.phrase([T`Les multiples de $u$ : une droite. Chaque point est une combinaison à coefficients entiers.`, T`Deux vecteurs non colinéaires : un plan. Tourne jusqu'à le voir par la tranche, vers $136^\circ$.`, T`Trois vecteurs, mais le même plan : $u+v$ n'apporte rien. Tourne pour t'en convaincre.`, T`$w$ sort du plan : on atteint tout l'espace. Aucune rotation ne met tous les points sur une même ligne.`][i]);
    F.alt(`Combinaisons à coefficients entiers de ${f.length} vecteur${f.length > 1 ? "s" : ""} de l'espace, vues sous un angle de ${th} degrés. Elles forment ${["une droite", "un plan", "un plan", "un réseau qui remplit l'espace"][i]}.`);
  };
};

/* 12.3 : atteindre toujours le même vecteur, dans des bases différentes. */
FIGURES.basefig = F => {
  let i = 1, a = 2, b = 2; const M = [3, 3], L = [{ n: "$(e_1,e_2)$", f: [[1, 0], [0, 1]], s: [3, 3] }, { n: T`$(2,1),(-1,1)$`, f: [[2, 1], [-1, 1]], s: [2, 1] }, { n: T`$(1,1),(1,-1)$`, f: [[1, 1], [1, -1]], s: [3, 0] }, { n: T`$(2,1),(-2,-1)$`, f: [[2, 1], [-2, -1]] }];
  F.choix(L.map(l => l.n), 1, v => { i = v; }); F.regle(v => formule(`a=${v}`), -3, 3, 1, a, v => { a = v; }); F.regle(v => formule(`b=${v}`), -3, 3, 1, b, v => { b = v; });
  return () => {
    const f = L[i].f, h = 290, R = planEv(F, h, Math.min((F.W - 16) / 11.5, 34), .6, .8), O = R.pt([0, 0]), x = vCo([a, b], f), p = vCo([a, 0], f), ok = x[0] === M[0] && x[1] === M[1]; let s = "";
    if (i < 3) for (let k = -14; k <= 14; k++) s += R.droite(f[1], "s-lien", f[0].map(t => t * k)) + R.droite(f[0], "s-lien", f[1].map(t => t * k)); else s += R.droite(f[0], "s-lien");
    s += R.axes() + versFin(O, R.pt(p), "s-courbe", 0) + versFin(R.pt(p), R.pt(x), "s-escalier", 0) + rond(...R.pt(M), 7, "temoin") + rond(...R.pt(x), 5, "garde");
    F.svg(h, R.dans("cad-base", s)); F.etiq(R.X(3) + 11, R.Y(3) - 9, "M", "algebre");
    F.tete(formule(T`${coef(a, vT(f[0])).replace(/^0.*/, "0")}${b ? sg(coef(b, vT(f[1]))) : ""}=${vT(x)}`));
    F.phrase(i === 3 ? T`Les deux vecteurs sont colinéaires : tu ne quittes jamais la droite. $M=(3,3)$ est hors d'atteinte. Et $a=b$ donne toujours $0$ : la famille est liée.` : ok ? T`Tu es en $M$ : ses coordonnées dans cette base sont $${vT(L[i].s)}$, et c'est la seule possibilité. Change de base : le vecteur ne bouge pas, ses coordonnées oui.` : T`Règle $a$ et $b$ pour arriver en $M=(3,3)$. Le quadrillage gris est celui de la base choisie.`);
    F.alt(`Quadrillage d'une base du plan. Le vecteur de coordonnées (${a} ; ${b}) dans cette base est (${x[0]} ; ${x[1]}) dans la base canonique. La cible M est en (3 ; 3).`);
  };
};

/* 12.4 : décomposer x suivant F et G, quand G tourne. */
FIGURES.sommefig = F => {
  let g = 110, t = 60; const f = [Math.cos(.35), Math.sin(.35)];
  F.regle(v => `direction de ${formule("G")} : ${formule(v + T`^\circ`)}`, 20, 200, 5, g, v => { g = v; }); F.regle(v => `position de ${formule("x")}`, 0, 180, 5, t, v => { t = v; });
  return () => {
    const h = 290, R = planEv(F, h, Math.min((F.W - 16) / 9, 46)), O = R.pt([0, 0]), ang = g * Math.PI / 180, G = [Math.cos(ang), Math.sin(ang)], D = f[0] * G[1] - f[1] * G[0], T0 = t * Math.PI / 180, x = [2.3 * Math.cos(T0), 2.3 * Math.sin(T0)], nul = Math.abs(D) < .03, a = (x[0] * G[1] - x[1] * G[0]) / D, b = (f[0] * x[1] - f[1] * x[0]) / D, p = f.map(c => c * a), q = G.map(c => c * b);
    const presque = !nul && Math.abs(D) < .3; let s = R.axes() + R.droite(f, "s-lim") + R.droite(G, "s-seuil");
    if (!nul) s += ligne(...R.pt(p), ...R.pt(x), "s-tiret") + ligne(...R.pt(q), ...R.pt(x), "s-tiret") + (Math.abs(a) > .05 ? versFin(O, R.pt(p), "s-courbe", 0) : "") + (Math.abs(b) > .05 ? versFin(O, R.pt(q), "s-escalier", 0) : ""); s += rond(...R.pt(x), 6);
    F.svg(h, R.dans("cad-somme", s)); F.etiq(R.X(x[0]) + 9, R.Y(x[1]) - 11, "x", "encre"); F.etiq(R.X(-3.1 * f[0]), R.Y(-3.1 * f[1]) - 13, "F", "analyse", "c"); if (!nul) F.etiq(R.X(-2.6 * G[0]) + 14 * G[1], R.Y(-2.6 * G[1]) + 14 * G[0], "G", "algebre", "c");
    F.tete(nul ? formule(T`F=G`) : formule(T`x=f+g`) + `<span class="n">${formule(T`f\approx${vN(p)}`)}</span><span class="n">${formule(T`g\approx${vN(q)}`)}</span>`);
    F.phrase(nul ? T`Les deux droites sont confondues. $F+G=F$ : on ne peut plus atteindre $x$, sauf s'il est sur $F$.` : presque ? T`Les deux droites sont presque confondues : la décomposition existe encore, mais $f$ et $g$ deviennent énormes et se compensent.` : T`$f$ est sur $F$, $g$ est sur $G$, et leur somme est $x$ : c'est un parallélogramme. Tourne $G$ : la composante $f$ change, alors que ni $x$ ni $F$ n'ont bougé.`);
    F.alt(nul ? "Les droites F et G sont confondues." : `Décomposition du vecteur x en une somme d'un vecteur f de F, (${virg(p[0], 1)} ; ${virg(p[1], 1)}), et d'un vecteur g de G, (${virg(q[0], 1)} ; ${virg(q[1], 1)}).`);
  };
};

/* 12.5 : combien de réglages agissent vraiment ? */
FIGURES.degresfig = F => {
  let i = 0, a = 1, b = 1, c = -1; const L = [T`$\mathbb{R}_2[X]$`, T`$u_{n+2}=u_{n+1}+u_n$`, T`$y''+y=0$`];
  F.choix(L, 0, v => { i = v; }); F.regle(v => formule(`a=${v}`), -3, 3, 1, a, v => { a = v; }); F.regle(v => formule(`b=${v}`), -3, 3, 1, b, v => { b = v; }); F.regle(v => formule(`c=${v}`), -3, 3, 1, c, v => { c = v; });
  return () => {
    const h = 250, W = F.W; let s = "";
    if (i === 1) {
      const u = [a, b]; while (u.length < 9) u.push(u[u.length - 1] + u[u.length - 2]); const m = Math.max(3, ...u.map(Math.abs)), X = n => 24 + n * (W - 48) / 8, Y = y => h / 2 - y / m * (h / 2 - 26); s = ligne(4, Y(0), W - 4, Y(0), "s-axe") + u.map((y, n) => ligne(X(n), Y(0), X(n), Y(y), "s-tiret") + rond(X(n), Y(y), n < 2 ? 7 : 4.5, n < 2 ? "temoin" : "")).join(""); F.svg(h, s); u.forEach((y, n) => F.etiq(X(n), Y(y) + (y < 0 ? 17 : -17), String(y), n < 2 ? "algebre" : "encre", "c"));
      F.tete(formule(T`u_0=${a}\qquad u_1=${b}`));
    } else {
      const f = i ? x => a * Math.cos(x) + b * Math.sin(x) : x => a + b * x + c * x * x, x0 = i ? -Math.PI : -2.5, x1 = i ? 2 * Math.PI : 2.5, X = x => (x - x0) / (x1 - x0) * W, Y = y => h / 2 - y * (i ? 24 : 15), n = 160; let d = ""; for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n; d += (k ? "L" : "M") + X(x).toFixed(1) + " " + Y(f(x)).toFixed(1); }
      const R = planEv(F, h, 1); F.svg(h, R.dans("cad-deg", ligne(4, Y(0), W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe") + `<path class="s-courbe" d="${d}"/>`)); const t = i ? lin([a, b], [T`\cos x`, T`\sin x`]) : texPoly({ 2: c, 1: b, 0: a }, "X"); F.tete(formule((i ? "y(x)=" : "P=") + (t || "0")));
    }
    F.phrase([T`Les trois réglages agissent, et des réglages différents donnent des polynômes différents. Dimension $3$, base $(1,X,X^2)$.`, T`$a$ et $b$ fixent les deux premiers termes, et tout le reste en découle. Le réglage $c$ ne sert à rien : dimension $2$.`, T`$y(x)=a\cos x+b\sin x$. Le réglage $c$ ne sert à rien : l'espace des solutions est de dimension $2$.`][i]);
    F.alt([`Courbe du polynôme de coefficients ${a}, ${b} et ${c}.`, `Les neuf premiers termes d'une suite qui commence par ${a} et ${b}.`, `Solution de l'équation y seconde plus y égale zéro, avec les coefficients ${a} et ${b}.`][i]);
  };
};

/* 12.6 : intersection et somme de deux sous-espaces de l'espace. */
FIGURES.grassmannfig = F => {
  let i = 0, th = 30; const a = [1, 0, .15], b = [0, 1, .3], c = [.15, .1, 1], d = [.9, .7, -.6], L = [
    { n: "Deux plans", F: [b, a], G: [b, c], I: b, t: [2, 2, 3, 1] }, { n: "Un plan, une droite", F: [a, b], G: [c], t: [2, 1, 3, 0] }, { n: "Droite dans le plan", F: [a, b], G: [vCo([1, 1], [a, b])], I: vCo([1, 1], [a, b]), t: [2, 1, 2, 1] }, { n: "Deux droites", F: [a], G: [c], t: [1, 1, 2, 0] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(x => `tourner : ${formule(x + T`^\circ`)}`, 0, 180, 2, th, x => { th = x; });
  return () => {
    const l = L[i], h = 290, V = vue3(F, h, Math.min((F.W - 20) / 6.6, 48), th * Math.PI / 180), dr = (x, k, m = 2.2) => ligne(...V(x.map(t => -m * t)), ...V(x.map(t => m * t)), k), obj = (B, k) => B.length === 2 ? carre3(V, B[0], B[1], 1.7, k[0]) : dr(B[0], k[1]);
    F.svg(h, axes3s(V, 2.2) + obj(l.F, ["s-plan-f", "s-lim"]) + obj(l.G, ["s-plan-g", "s-seuil"]) + (l.I ? dr(l.I, "s-epais s-dep", 1.7) : "") + rond(...V([0, 0, 0]), l.I ? 4 : 7, l.I ? "" : "temoin")); axes3(F, V, 2.2);
    F.tete(formule(T`\dim(F+G)=${l.t[0]}+${l.t[1]}-${l.t[3]}=${l.t[2]}`));
    F.phrase([T`$F$ en bleu, $G$ en rose. Deux plans distincts de $\mathbb{R}^3$ ont toujours une droite en commun, ici en trait épais : la somme de leurs dimensions dépasse $3$.`, T`La droite perce le plan en $0$ seulement : $F\cap G=\{0\}$, et $2+1=3$. $F$ et $G$ sont supplémentaires.`, T`La droite est contenue dans le plan : $F+G=F$. Les dimensions $2$ et $1$ ont la bonne somme, et pourtant $F$ et $G$ ne sont pas supplémentaires.`, T`La somme est directe, mais elle n'est qu'un plan : $1+1=2$. $F$ et $G$ ne sont pas supplémentaires dans $\mathbb{R}^3$.`][i]);
    F.alt(`${l.n} dans l'espace, sous un angle de ${th} degrés. Dimension de la somme : ${l.t[2]}. Dimension de l'intersection : ${l.t[3]}.`);
  };
};

/* 12.7 : u(x, y) = (x − 2y, x − 2y). À gauche les solutions de u(x) = a, à droite a et l'image. */
FIGURES.noyaufig = F => {
  let t = 2, k = 0; F.choix([T`$a$ dans l'image`, T`$a$ hors de l'image`], 0, v => { k = v; }); F.regle(v => formule(T`t=${v}`), -3, 3, 1, t, v => { t = v; });
  return () => {
    const W = F.W, h = 220, m = W / 2, u = Math.min((m - 16) / 8.4, 26), P = c => ({ X: x => c + x * u, Y: y => h / 2 - y * u }), A = P(m / 2), B = P(m + m / 2), dr = (R, d, o, c, id) => ligne(R.X(o[0] - 30 * d[0]), R.Y(o[1] - 30 * d[1]), R.X(o[0] + 30 * d[0]), R.Y(o[1] + 30 * d[1]), c), a = k ? [t, t + 2] : [t, t];
    const ax = R => ligne(R.X(-4.1), R.Y(0), R.X(4.1), R.Y(0), "s-axe") + ligne(R.X(0), 6, R.X(0), h - 6, "s-axe"), cad = (id, x, s) => `<clipPath id="${id}"><rect x="${x + 4}" y="0" width="${m - 8}" height="${h}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
    let g = ax(A) + dr(A, [2, 1], [0, 0], "s-lim"); if (!k && t) g += dr(A, [2, 1], [t, 0], "s-seuil"); if (!k) for (let y = -4; y <= 4; y++) g += rond(A.X(t + 2 * y), A.Y(y), 4, t ? "temoin" : "garde");
    F.svg(h, cad("cad-n1", 0, g) + cad("cad-n2", m, ax(B) + dr(B, [1, 1], [0, 0], "s-lim") + rond(B.X(a[0]), B.Y(a[1]), 7, "temoin")) + ligne(m, 10, m, h - 10, "s-lien")); F.etiq(B.X(a[0]) + (a[0] > 1 ? -11 : 11), B.Y(a[1]) - 5, "a", "algebre", a[0] > 1 ? "g" : "d"); F.etiq(A.X(-2.6), A.Y(-1.3) + (t > 0 && !k ? -19 : 19), T`\mathrm{Ker}\,u`, "analyse", "c"); F.etiq(B.X(-2.4) + 24, B.Y(-2.4) + 12, T`\mathrm{Im}\,u`, "analyse", "c");
    F.tete(formule(T`u(x,y)=(x-2y,x-2y)`) + `<span class="n">${formule(`a=${vT(a)}`)}</span>`);
    F.phrase(k ? T`$a$ n'est pas sur la droite $\mathrm{Im}\,u$ : à gauche, il n'y a aucune solution.` : t === 0 ? T`$a=0$ : les solutions forment le noyau, une droite qui passe par l'origine.` : T`À gauche, les solutions de $u(x,y)=a$ : une droite <strong>parallèle au noyau</strong>, qui passe par $(${t},0)$. Quand $a$ bouge, elle se déplace sans tourner.`);
    F.alt(k ? `Le vecteur a, (${a[0]} ; ${a[1]}), n'est pas dans l'image : aucune solution.` : `Les solutions de u(x,y) = (${t} ; ${t}) forment la droite d'équation x − 2y = ${t}, parallèle au noyau.`);
  };
};

/* 12.8 : chaque vecteur d'une base adaptée est écrasé, ou transporté. */
FIGURES.rangfig = F => {
  let i = 0; const L = [
    { n: T`$P\mapsto P'$`, t: T`\mathbb{R}_3[X]\to\mathbb{R}_3[X]`, K: ["1"], S: ["X", "X^2", "X^3"], I: ["1", "2X", "3X^2"], R: ["X^3"], p: T`Les constantes sont écrasées. $X^3$ n'est pas atteint. Ici, $E=F$, et pourtant le noyau et l'image ne sont pas supplémentaires : $1$ est dans les deux.` },
    { n: T`$P\mapsto(P(0),P(1))$`, t: T`\mathbb{R}_3[X]\to\mathbb{R}^2`, K: ["X^2-X", "X^3-X"], S: ["1", "X"], I: ["(1,1)", "(0,1)"], R: [], p: T`Le noyau est formé des polynômes qui s'annulent en $0$ et en $1$. L'application est surjective : tout est atteint.` },
    { n: T`$M\mapsto M-M^\top$`, t: T`\mathcal{M}_2(\mathbb{R})\to\mathcal{M}_2(\mathbb{R})`, K: ["E_{1,1}", "E_{2,2}", "E_{1,2}+E_{2,1}"], S: ["E_{1,2}"], I: ["E_{1,2}-E_{2,1}"], R: ["E_{1,1}", "E_{2,2}", "E_{1,2}+E_{2,1}"], p: T`Les matrices symétriques sont écrasées. L'image est la droite des matrices antisymétriques.` },
    { n: T`$(x,y)\mapsto(x,y,x+y)$`, t: T`\mathbb{R}^2\to\mathbb{R}^3`, K: [], S: ["(1,0)", "(0,1)"], I: ["(1,0,1)", "(0,1,1)"], R: ["(0,0,1)"], p: T`Rien n'est écrasé : l'application est injective. Mais $\mathbb{R}^3$ est trop grand pour être atteint en entier.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; });
  return () => {
    const { t, K, S, I, R, p } = L[i], k = 42, n = K.length + S.length, m = I.length + R.length, h = Math.max(n + 1, m + 1, 4) * k + 8, w = Math.min(130, F.W * .37), x1 = 4, x2 = F.W - w - 4, Y = j => 6 + j * k; let s = "";
    const bte = (x, j, c) => `<rect class="s-case ${c}" x="${x}" y="${Y(j)}" width="${w}" height="${k - 10}" rx="3"/>`; S.forEach((_, j) => { s += bte(x1, j, "paye") + bte(x2, j, "paye") + versFin([x1 + w + 4, Y(j) + 16], [x2 - 4, Y(j) + 16], "s-courbe", 0); }); K.forEach((_, j) => { const y = S.length + j; s += bte(x1, y, "sel") + versFin([x1 + w + 4, Y(y) + 16], [x2 + w / 2 - 14, Y(Math.max(n, m) === n && m < n ? n : m) - 10 + 16 > h - 16 ? h - 20 : Y(m) + 12], "s-fleche", 0); }); R.forEach((_, j) => { s += bte(x2, I.length + j, ""); }); if (K.length) s += texteSvg(x2 + w / 2, Math.min(h - 20, Y(m) + 12), "0", "tete");
    F.svg(h, s); S.forEach((x, j) => F.etiq(x1 + w / 2, Y(j) + 16, x, "encre", "c")); K.forEach((x, j) => F.etiq(x1 + w / 2, Y(S.length + j) + 16, x, "sur-or", "c")); [...I, ...R].forEach((x, j) => F.etiq(x2 + w / 2, Y(j) + 16, x, j < I.length ? "encre" : "encre2", "c"));
    F.tete(formule(t) + `<span class="n">${formule(T`${n}=${K.length}+${S.length}`)}</span>`);
    F.phrase(T`À gauche, une base du départ : $${n}$ vecteurs. En doré, ceux du noyau : il y en a $${K.length}$. En bleu, les $${S.length}$ autres, transportés sur une base de l'image. ` + p);
    F.alt(`Base de l'espace de départ, ${n} vecteurs : ${K.length} dans le noyau, ${S.length} envoyés sur une base de l'image. L'espace d'arrivée est de dimension ${m}.`);
  };
};

/* 12.9 : projection et symétrie, F et G quelconques. */
FIGURES.projfig = F => {
  let g = 115, x = 2, y = 2; const f = [Math.cos(.3), Math.sin(.3)];
  F.regle(v => `direction de ${formule("G")} : ${formule(v + T`^\circ`)}`, 45, 160, 5, g, v => { g = v; }); F.regle(v => formule(`x_1=${v}`), -3, 3, 1, x, v => { x = v; }); F.regle(v => formule(`x_2=${v}`), -3, 3, 1, y, v => { y = v; });
  return () => {
    const h = 300, R = planEv(F, h, Math.min((F.W - 16) / 9.4, 42)), O = R.pt([0, 0]), an = g * Math.PI / 180, G = [Math.cos(an), Math.sin(an)], D = f[0] * G[1] - f[1] * G[0], a = (x * G[1] - y * G[0]) / D, p = f.map(c => c * a), s = [2 * p[0] - x, 2 * p[1] - y], sur = Math.hypot(p[0] - x, p[1] - y) < .12, perp = Math.abs(g - 107) < 3.1;
    F.svg(h, R.dans("cad-proj", R.axes() + R.droite(f, "s-lim") + R.droite(G, "s-seuil") + (sur ? "" : ligne(...R.pt([x, y]), ...R.pt(s), "s-tiret")) + (Math.abs(a) > .1 ? versFin(O, R.pt(p), "s-courbe", 6) : "") + rond(...R.pt([x, y]), 6) + rond(...R.pt(p), 6, "garde") + rond(...R.pt(s), 6, "temoin")));
    const dx = sur ? 0 : p[0] - x, dy = sur ? 1 : p[1] - y, dn = Math.hypot(dx, dy), w = [dx / dn, dy / dn], c = a < 0 ? -1 : 1; F.etiq(R.X(x) - 18 * w[0], R.Y(y) + 16 * w[1], "x", "encre", "c");
    if (!sur) { if (R.X(p[0]) > 50 && R.X(p[0]) < F.W - 50) F.etiq(R.X(p[0]) + c * 27, R.Y(p[1]) + (w[1] > 0 ? -14 : 18) - c * 4, "p(x)", "analyse", "c"); const sx = R.X(s[0]) + 26 * w[0], sy = R.Y(s[1]) - 17 * w[1]; if (sx > 20 && sx < F.W - 20 && sy > 8 && sy < h - 8) F.etiq(sx, sy, "s(x)", "algebre", "c"); } F.etiq(R.X(-c * 3.4 * f[0]), R.Y(-c * 3.4 * f[1]) - 14, "F", "analyse", "c"); F.etiq(R.X(3 * G[0]) + 14 * G[1], R.Y(3 * G[1]) + 14 * G[0], "G", "algebre", "c");
    F.tete(formule(T`p(x)\approx${vN(p)}`) + `<span class="n">${formule(T`s(x)\approx${vN(s)}`)}</span>`);
    F.phrase(sur ? T`$x$ est presque sur $F$ : il ne bouge pas. C'est le cas de tous les vecteurs de $\mathrm{Im}\,p$.` : T`On va de $x$ jusqu'à $F$ en suivant la direction de $G$ : c'est $p(x)$. On continue d'autant : c'est $s(x)$. Projette $p(x)$ à son tour : rien ne change. ` + (perp ? T`Ici, $G$ est perpendiculaire à $F$ : c'est la projection du lycée.` : T`Tourne $G$ : $p(x)$ glisse sur $F$.`));
    F.alt(`Projection et symétrie du vecteur (${x} ; ${y}) : p(x) est environ (${virg(p[0], 1)} ; ${virg(p[1], 1)}) et s(x) environ (${virg(s[0], 1)} ; ${virg(s[1], 1)}).`);
  };
};

/* 12.10 : les lignes de niveau d'une forme linéaire sont parallèles à son noyau. */
FIGURES.hyperfig = F => {
  let a = 1, b = 2, c = 3; F.regle(v => formule(`a=${v}`), -3, 3, 1, a, v => { a = v; }); F.regle(v => formule(`b=${v}`), -3, 3, 1, b, v => { b = v; }); F.regle(v => formule(`c=${v}`), -6, 6, 1, c, v => { c = v; });
  return () => {
    const h = 280, R = planEv(F, h, Math.min((F.W - 16) / 10, 40)), n = a * a + b * b, d = [-b, a]; let s = R.axes();
    if (n) { for (let k = -24; k <= 24; k++) s += R.droite(d, "s-lien", [a * k / n, b * k / n]); s += R.droite(d, "s-lim") + (c ? R.droite(d, "s-seuil", [a * c / n, b * c / n]) : ""); }
    F.svg(h, R.dans("cad-hyp", s)); const bout = (k, t, coul, cote) => { const o = [a * k / n, b * k / n], u = [-b, a].map(x => x / Math.sqrt(n)), q = vCo([1, u[0] > 0 ? 2.7 : -2.7], [o, u]); const m = [a, b].map(x => x * cote / Math.sqrt(n)); F.etiq(Math.min(Math.max(R.X(q[0]) + (t === "H" ? 15 : 32) * m[0], 30), F.W - 30), Math.min(Math.max(R.Y(q[1]) - 15 * m[1], 12), h - 12), t, coul, "c"); };
    if (n) { bout(0, "H", "analyse", c > 0 ? -1 : 1); if (c) bout(c, T`\varphi=${c}`, "algebre", c > 0 ? 1 : -1); }
    F.tete(formule(T`\varphi(x,y)=${lin([a, b], ["x", "y"])}`));
    F.phrase(!n ? T`$\varphi$ est la forme nulle : $\varphi(x,y)=0$ partout. Son noyau est le plan entier, et ce n'est pas un hyperplan.` : T`En bleu, le noyau $H$ : $${eqV([a, b])}$. ${c ? T`En rose, les points où $\varphi$ vaut $${c}$ : une droite parallèle à $H$, qui n'est pas un sous-espace vectoriel.` : T`Pour $c=0$, les deux droites sont confondues.`} Les droites grises correspondent aux valeurs entières de $\varphi$. Multiplie $a$ et $b$ par $-1$ : $H$ ne change pas.`);
    F.alt(n ? `Lignes de niveau de la forme linéaire ${a} x plus ${b} y : des droites parallèles au noyau.` : "La forme linéaire est nulle.");
  };
};
