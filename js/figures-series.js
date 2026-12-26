"use strict";
/* Figures à manipuler du chapitre 18. Même cadre que js/figures.js (poserFigure). Réutilise cad14, integ14 (figures-integration.js),
   vir, versFin (figures-techniques.js, figures-arithmetique.js), boite15 (figures-denombrement.js), eg16, n16 (figures-probabilites.js), zero17. */
const pas18 = n => (n <= 12 ? 1 : n <= 30 ? 5 : n <= 60 ? 10 : n <= 150 ? 25 : n <= 400 ? 100 : n <= 1200 ? 250 : 1000);
/* Cadre d'un chemin de points du plan complexe : tout tient dans la largeur, même échelle sur les deux axes. */
const plan18 = (F, h, P) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), u = Math.min((F.W - 70) / Math.max(x1 - x0, .6), (h - 56) / Math.max(y1 - y0, .6)); return { u, X: x => F.W / 2 + (x - (x0 + x1) / 2) * u, Y: y => h / 2 - (y - (y0 + y1) / 2) * u }; };
const chemin18 = (R, P, c) => `<path class="${c}" fill="none" d="${P.map((p, i) => (i ? "L" : "M") + R.X(p[0]).toFixed(1) + " " + R.Y(p[1]).toFixed(1)).join("")}"/>`;

/* 18.1 : les sommes partielles, terme après terme. */
FIGURES.partiellesfig = F => {
  let i = 0, N = 6; const L = [{ n: T`$\frac{1}{2^n}$`, u: n => 1 / 2 ** n, s: 1, p: T`Les termes tendent vers $0$, et les sommes partielles s'approchent de $1$ : la série converge.` }, { n: T`$\frac1n$`, u: n => 1 / n, p: T`Les termes tendent vers $0$, et pourtant les sommes montent sans jamais plafonner : la série diverge. Le dessin seul ne le prouve pas.` }, { n: "$(-1)^n$", u: n => (n % 2 ? -1 : 1), p: T`Les sommes partielles valent tour à tour $-1$ et $0$ : elles n'ont pas de limite. Le terme général ne tend pas vers $0$, la série diverge grossièrement.` }, { n: T`$\frac{(-1)^n}{n}$`, u: n => (n % 2 ? -1 : 1) / n, s: -Math.LN2, p: T`Les sommes partielles oscillent de moins en moins : elles semblent converger. Nous le démontrerons.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 40, 1, N, v => { N = v; });
  return () => {
    const l = L[i], S = [0]; for (let k = 1; k <= N; k++) S.push(S[k - 1] + l.u(k)); const lo = Math.min(0, ...S, l.s ?? 0), hi = Math.max(.35, ...S, l.s ?? 0), m = (hi - lo) * .08, h = 240, B = Math.max(N, 8), R = cad14(F, h, 0, B + .6, lo - m, hi + m, 12, 12, 24, 10); let s = R.axes();
    if (l.s !== undefined) s += ligne(4, R.Y(l.s), F.W - 4, R.Y(l.s), "s-tiret");
    for (let k = 1; k <= N; k++) s += ligne(R.X(k), R.Y(S[k - 1]), R.X(k), R.Y(S[k]), k === N ? "s-escalier" : "s-courbe") + (N <= 25 || k === N ? rond(R.X(k), R.Y(S[k]), k === N ? 6 : 3.5, k === N ? "temoin" : "garde") : "");
    F.svg(h, s); const pas = pas18(B); for (let k = pas; k <= B; k += pas) F.etiq(R.X(k), h - 10, String(k), "encre2", "c");
    F.tete(formule(T`S_{${N}}${eg16(zero17(S[N]), 3)}`) + n16(formule(T`u_{${N}}${eg16(l.u(N), 3)}`)));
    F.phrase(T`Chaque trait vertical est un terme : il mène de $S_{n-1}$ à $S_n$. ${l.p}`);
    F.alt(`Sommes partielles d'une série jusqu'au rang ${N}. La dernière vaut ${virg(S[N], 3)}.`);
  };
};

/* 18.2 : chaque pas est q fois le précédent. */
FIGURES.geoseriefig = F => {
  let q = 60; F.regle(v => formule(`q=${vir(v / 100)}`), -110, 110, 5, q, v => { q = v; });
  return () => {
    const Q0 = q / 100, K = 11, S = [0]; for (let k = 0; k < K; k++) S.push(S[k] + Q0 ** k); const cv = Math.abs(q) < 100, L = 1 / (1 - Q0), V = cv ? [...S, L] : S, lo = Math.min(...V), hi = Math.max(...V), h = 264, e = 20, X = x => 18 + (x - lo) / (hi - lo) * (F.W - 36); let s = ligne(X(0), 4, X(0), h - 26, "s-axe");
    if (cv) s += ligne(X(L), 4, X(L), h - 26, "s-seuil");
    for (let k = 0; k < K; k++) { const y = 18 + k * e; s += versFin([X(S[k]), y], [X(S[k + 1]), y], k % 2 ? "s-escalier" : "s-courbe", 0) + (k ? ligne(X(S[k]), y - e, X(S[k]), y, "s-lien") : ""); }
    F.svg(h, s); F.etiq(X(0), h - 12, "0", "encre2", "c"); if (cv && Math.abs(X(L) - X(0)) > 26) F.etiq(Math.min(Math.max(X(L), 30), F.W - 34), h - 12, T`\frac{1}{1-q}`, "algebre", "c");
    F.tete(formule(T`S_{10}${eg16(S[K], 3)}`) + n16(cv ? formule(T`\frac{1}{1-q}${eg16(L, 3)}`) : "pas de somme"));
    F.phrase(cv ? T`Chaque pas est ${q < 0 ? "dans l'autre sens, et " : ""}$${vir(Math.abs(q) / 100)}$ fois plus long que le précédent${q === 0 ? " : il n'y en a qu'un" : ""}. Les pas raccourcissent, et l'on s'approche de $\frac{1}{1-q}$.${Math.abs(q) >= 85 ? T` Mais lentement : après $11$ pas, on en est encore loin.` : ""}` : T`Les pas ne raccourcissent pas : $|q|\geqslant1$, et la série diverge grossièrement. La formule $\frac{1}{1-q}$ n'a plus de sens ici${q === 100 ? T`, et pour $q=1$ elle divise par $0$` : ""}.`);
    F.alt(`Onze pas successifs d'une série géométrique de raison ${virg(Q0)}. ${cv ? `Ils s'approchent de ${virg(L)}.` : "La série diverge."}`);
  };
};

/* 18.3 : un plafond est-il dépassé ? */
FIGURES.positifsfig = F => {
  let i = 1, M = 30; const L = [{ n: T`$\frac{1}{n^2}$`, u: n => 1 / n / n, s: Math.PI ** 2 / 6 }, { n: T`$\frac1n$`, u: n => 1 / n }, { n: T`$\frac{1}{\sqrt n}$`, u: n => 1 / Math.sqrt(n) }];
  F.choix(L.map(l => l.n), 1, v => { i = v; }); F.regle(v => T`plafond : ${formule(vir(v / 10, 1))}`, 10, 70, 1, M, v => { M = v; });
  return () => {
    const l = L[i], P = M / 10, S = [0]; let n0 = null; for (let k = 1; k <= 3000; k++) { S.push(S[k - 1] + l.u(k)); if (S[k] > P) { n0 = k; break; } }
    const jamais = l.s !== undefined && P >= l.s, B = jamais ? 40 : Math.max(12, Math.ceil(n0 * 1.25)); while (S.length <= B) S.push(S[S.length - 1] + l.u(S.length)); const h = 230, R = cad14(F, h, 0, B, 0, Math.max(P, S[B]) * 1.12, 12, 12, 24, 8); let d = `M${R.X(0).toFixed(1)} ${R.Y(0).toFixed(1)}`;
    const st = Math.max(1, Math.floor(B / 400)); for (let k = 1; k <= B; k += st) d += B <= 60 ? `H${R.X(k).toFixed(1)}V${R.Y(S[k]).toFixed(1)}` : `L${R.X(k).toFixed(1)} ${R.Y(S[k]).toFixed(1)}`;
    F.svg(h, R.axes() + ligne(4, R.Y(P), F.W - 4, R.Y(P), "s-seuil") + (jamais ? ligne(4, R.Y(l.s), F.W - 4, R.Y(l.s), "s-tiret") : "") + `<path class="s-courbe" fill="none" d="${d}"/>` + (jamais ? "" : rond(R.X(n0), R.Y(S[n0]), 6, "temoin"))); const pas = pas18(B); for (let k = pas; k <= B; k += pas) if (k < B * .97) F.etiq(R.X(k), h - 10, mil(k), "encre2", "c");
    F.tete(jamais ? formule(T`S_n\leqslant\frac{\pi^2}{6}\approx1{,}645`) : formule(T`S_{${mil(n0)}}\approx${vir(S[n0], 3)}`) + n16(`plafond dépassé`));
    F.phrase(jamais ? T`Les sommes partielles montent, mais restent sous le plafond : la suite est croissante et majorée, donc elle converge.` : T`Le plafond est dépassé pour la première fois au rang $${mil(n0)}$. ${i === 0 ? T`Mais essaie $1{,}7$ : ce plafond-là ne sera jamais atteint.` : i === 1 ? T`Relève-le de $1$ : il faut environ $2{,}7$ fois plus de termes, mais il sera dépassé aussi. Aucun plafond ne résiste.` : T`Aucun plafond ne résiste : les sommes tendent vers $+\infty$.`}`);
    F.alt(`Sommes partielles d'une série à termes positifs et plafond ${virg(P, 1)}. ${jamais ? "Le plafond n'est jamais atteint." : `Il est dépassé au rang ${n0}.`}`);
  };
};

/* 18.4 : rectangles au-dessus, rectangles au-dessous. */
FIGURES.rectseriefig = F => {
  let i = 0, a = 10, n = 6; F.choix(["Rectangles au-dessus", "Rectangles au-dessous"], 0, v => { i = v; }); F.regle(v => formule(T`\alpha=${vir(v / 10, 1)}`), 3, 30, 1, a, v => { a = v; }); F.regle(v => formule(`n=${v}`), 2, 14, 1, n, v => { n = v; });
  return () => {
    const A = a / 10, f = t => t ** -A, G = (u, v) => Math.abs(A - 1) < 1e-9 ? Math.log(v / u) : (v ** (1 - A) - u ** (1 - A)) / (1 - A), h = 236, x1 = Math.max(n + 1.5, 8), R = cad14(F, h, 0, x1, 0, 1.15, 14, 10, 24, 8); let S = 0, s = ""; for (let k = 1; k <= n; k++) { S += f(k); s += i ? (k > 1 ? R.rect(k - 1, k, f(k), "s-plan-f") : R.rect(0, 1, 1, "s-plan-g")) : R.rect(k, k + 1, f(k), "s-plan-f"); }
    F.svg(h, s + R.axes() + R.courbe(f, "s-escalier", .87, x1)); for (let k = 1; k <= n + (i ? 0 : 1); k += n > 9 ? 2 : 1) F.etiq(R.X(k), h - 10, String(k), "encre2", "c");
    F.tete(formule(T`\sum_{k=1}^{${n}}\frac{1}{k^\alpha}${eg16(S, 3)}`) + n16(formule(T`\int_1^{${i ? n : n + 1}}\frac{\mathrm{d}t}{t^\alpha}\approx${vir(G(1, i ? n : n + 1), 3)}`)));
    F.phrase((i ? T`Le rectangle de hauteur $\frac{1}{k^\alpha}$ est posé à gauche de $k$ : il est sous la courbe. Le premier, en rose, est mis à part. Donc la somme est au plus $1$ plus l'intégrale.` : T`Le rectangle de hauteur $\frac{1}{k^\alpha}$ est posé à droite de $k$ : il dépasse la courbe. Donc la somme est au moins égale à l'intégrale.`) + (A > 1 ? T` Pour $\alpha=${vir(A, 1)}$, l'intégrale reste inférieure à $${vir(1 / (A - 1), 2)}$ : la série converge.` : T` Pour $\alpha=${vir(A, 1)}$, l'intégrale tend vers $+\infty$ : la série diverge.`));
    F.alt(`Courbe de 1 sur t puissance ${virg(A, 1)} et ${n} rectangles ${i ? "au-dessous" : "au-dessus"}. La somme vaut ${virg(S, 3)}.`);
  };
};

/* 18.5 : la longueur du chemin et son arrivée. */
FIGURES.absoluefig = F => {
  let i = 0, t = 50; const L = [{ n: T`$\frac{e^{in\theta}}{n^2}$`, a: 2 }, { n: T`$\frac{e^{in\theta}}{n}$`, a: 1 }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(T`\theta=${v}^\circ`), 10, 180, 5, t, v => { t = v; });
  return () => {
    const N = 60, th = rad17(t), P = [[0, 0]]; let l = 0; for (let n = 1; n <= N; n++) { const r = n ** -L[i].a; l += r; P.push([P[n - 1][0] + r * Math.cos(n * th), P[n - 1][1] + r * Math.sin(n * th)]); }
    const h = 250, R = plan18(F, h, P), E = P[N], d = Math.hypot(...E); F.svg(h, ligne(4, R.Y(0), F.W - 4, R.Y(0), "s-axe") + ligne(R.X(0), 4, R.X(0), h - 4, "s-axe") + chemin18(R, P, "s-courbe") + ligne(R.X(0), R.Y(0), R.X(E[0]), R.Y(E[1]), "s-tiret") + rond(R.X(0), R.Y(0), 4) + rond(R.X(E[0]), R.Y(E[1]), 6, "temoin"));
    F.tete(formule(T`|S_{60}|\approx${vir(d, 2)}`) + n16(`longueur ${formule(T`\approx${vir(l, 2)}`)}`));
    F.phrase(T`On met bout à bout les nombres complexes $u_1,\ldots,u_{60}$. La distance à vol d'oiseau est plus courte que le chemin. ` + (i ? T`Ici, $\sum\frac1n$ diverge : le chemin entier est infiniment long. La série n'est pas absolument convergente, et le théorème ne dit rien. Le dessin suggère qu'elle converge quand même.` : T`Le chemin entier a une longueur finie, $\sum\frac{1}{n^2}=\frac{\pi^2}{6}\approx1{,}64$ : la série converge absolument, donc le marcheur arrive quelque part.`));
    F.alt(`Chemin de 60 pas dans le plan complexe, pour un angle de ${t} degrés. Longueur ${virg(l)}, distance à l'origine ${virg(d)}.`);
  };
};

/* 18.6 : les sommes partielles de la série exponentielle dans le plan complexe. */
FIGURES.expseriefig = F => {
  let N = 4, m = 30, t = 90; F.regle(v => formule(`n=${v}`), 0, 16, 1, N, v => { N = v; }); F.regle(v => formule(`|z|=${vir(v / 10, 1)}`), 1, 45, 1, m, v => { m = v; }); F.regle(v => T`argument de ${formule("z")} : ${formule(v + T`^\circ`)}`, 0, 180, 5, t, v => { t = v; });
  return () => {
    const z = pol17(m / 10, rad17(t)), P = [[1, 0]]; let u = [1, 0]; for (let k = 1; k <= 24; k++) { u = [(u[0] * z[0] - u[1] * z[1]) / k, (u[0] * z[1] + u[1] * z[0]) / k]; P.push([P[k - 1][0] + u[0], P[k - 1][1] + u[1]]); }
    const E = pol17(Math.exp(z[0]), z[1]), h = 260, R = plan18(F, h, [[0, 0], E, ...P]), D = P.slice(0, N + 1), er0 = Math.hypot(P[N][0] - E[0], P[N][1] - E[1]);
    F.svg(h, ligne(4, R.Y(0), F.W - 4, R.Y(0), "s-axe") + ligne(R.X(0), 4, R.X(0), h - 4, "s-axe") + chemin18(R, D, "s-courbe") + D.map((p, k) => rond(R.X(p[0]), R.Y(p[1]), k === N ? 5 : 3, "garde")).join("") + `<circle class="s-seuil" fill="none" cx="${R.X(E[0]).toFixed(1)}" cy="${R.Y(E[1]).toFixed(1)}" r="9"/>`);
    const dx = R.X(E[0]) - F.W / 2, dy = R.Y(E[1]) - h / 2, dl = Math.hypot(dx, dy) || 1; F.etiq(Math.min(Math.max(R.X(E[0]) + 23 * dx / dl, 14), F.W - 16), Math.min(Math.max(R.Y(E[1]) + 21 * dy / dl, 11), h - 11), "e^z", "algebre", "c"); F.etiq(R.X(1) + 4, R.Y(0) + 13, "1", "encre2");
    F.tete(formule(T`n=${N}`) + n16(formule(er0 >= .001 ? T`|e^z-S_n|\approx${vir(er0, 3)}` : T`|e^z-S_n|<0{,}001`)));
    F.phrase((t === 180 ? T`$z$ est un réel négatif : les pas vont et viennent sur l'axe réel, et finissent par s'amortir. ` : t === 0 ? T`$z$ est un réel positif : on avance toujours dans le même sens. ` : t === 90 ? T`$z$ est imaginaire pur : on arrive sur le cercle de centre $0$ et de rayon $1$, et à chaque pas on tourne d'un quart de tour. ` : T`À chaque pas, on tourne de l'argument de $z$. `) + T`Le pas numéro $k$ mesure $\frac{|z|^k}{k!}$. Tant que $k<|z|$, les pas grandissent ; ensuite, ils diminuent très vite.`);
    F.alt(`Sommes partielles de la série exponentielle dans le plan complexe, jusqu'au rang ${N}. Distance à la limite : ${virg(er0, 3)}.`);
  };
};

/* 18.7 : la constante d'Euler, rangée dans un carré. */
FIGURES.gammaseriefig = F => {
  let n = 4; F.regle(v => formule(`n=${v}`), 1, 40, 1, n, v => { n = v; });
  return () => {
    const h = 236, x1 = Math.max(n + .6, 6.6), R = cad14(F, h, 0, x1, 0, 1.12, 16, 8, 24, 8), f = t => 1 / t; let s = "", H = 0;
    const bout = (k, x) => { let d = `M${R.X(x).toFixed(1)} ${R.Y(1 / k).toFixed(1)}H${R.X(x + 1).toFixed(1)}`; for (let j = 12; j >= 0; j--) d += `L${R.X(x + j / 12).toFixed(1)} ${R.Y(1 / (k + j / 12)).toFixed(1)}`; return `<path class="s-plan-g" d="${d}Z"/>`; };
    for (let k = 1; k <= n; k++) { H += 1 / k; if (k < n) s += R.rect(k, k + 1, 1 / k, "s-plan-f") + bout(k, k) + bout(k, 0); } s += R.rect(0, 1, 1 / n, "s-plan-g");
    F.svg(h, `<rect class="s-case" x="${R.X(0).toFixed(1)}" y="${R.Y(1).toFixed(1)}" width="${(R.X(1) - R.X(0)).toFixed(1)}" height="${(R.Y(0) - R.Y(1)).toFixed(1)}"/>` + s + R.axes() + R.courbe(f, "s-escalier", .9, x1)); const pas = pas18(Math.ceil(x1)); for (let k = pas === 1 ? 1 : pas; k <= x1; k += pas) F.etiq(R.X(k), h - 10, String(k), "encre2", "c");
    F.tete(formule(T`u_{${n}}${n === 1 ? "=1" : T`\approx${vir(H - Math.log(n), 4)}`}`) + n16(formule(T`\gamma\approx0{,}5772`)));
    F.phrase(n === 1 ? T`$u_1=1-\ln1=1$ : le carré est plein. Augmente $n$.` : T`Chaque morceau rose, entre la courbe et le haut du rectangle, est glissé vers la gauche, dans le carré de côté $1$. On y ajoute le rectangle de hauteur $\frac{1}{${n}}$. L'aire rose dans ce carré est exactement $u_{${n}}$ : elle diminue quand $n$ augmente, sans descendre sous $\gamma$.`);
    F.alt(`Courbe de la fonction inverse et rectangles jusqu'à ${n}. L'aire des morceaux rangés dans le premier carré vaut ${virg(H - Math.log(n), 4)}.`);
  };
};

/* 18.8 : la somme est toujours entre deux sommes partielles consécutives. */
FIGURES.alterneefig = F => {
  let i = 0, N = 5; const L = [{ n: T`$\frac{1}{n+1}$`, a: n => 1 / (n + 1), s: Math.LN2 }, { n: T`$\frac{1}{\sqrt{n+1}}$`, a: n => 1 / Math.sqrt(n + 1), s: .6048986434 }, { n: T`$\frac{2+(-1)^n}{n+1}$`, a: n => (2 + (n % 2 ? -1 : 1)) / (n + 1) }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 0, 30, 1, N, v => { N = v; });
  return () => {
    const l = L[i], M = Math.max(N + 1, 9), S = []; for (let k = 0; k <= M; k++) S.push((k ? S[k - 1] : 0) + (k % 2 ? -1 : 1) * l.a(k)); const D = S.slice(0, N + 2), hi = Math.max(1, ...D) * 1.06, h = 240, R = cad14(F, h, -.5, M + .5, Math.min(0, ...D), hi, 12, 12, 24, 10), y1 = R.Y(Math.max(D[N], D[N + 1])), y2 = R.Y(Math.min(D[N], D[N + 1]));
    let s = `<rect class="s-bande" x="0" y="${y1.toFixed(1)}" width="${F.W}" height="${Math.max(y2 - y1, 1).toFixed(1)}"/>` + R.axes() + (l.s ? ligne(4, R.Y(l.s), F.W - 4, R.Y(l.s), "s-seuil") : "");
    D.forEach((v, k) => { if (k) s += ligne(R.X(k - 1), R.Y(D[k - 1]), R.X(k), R.Y(v), "s-lien"); }); D.forEach((v, k) => { s += rond(R.X(k), R.Y(v), k >= N ? 6 : 4, k >= N ? "temoin" : "garde"); }); F.svg(h, s); const pas = pas18(M); for (let k = 0; k <= M; k += pas) F.etiq(R.X(k) - (k ? 0 : 8), h - 10, String(k), "encre2", "c");
    F.tete(formule(T`S_{${N}}${eg16(S[N], 3)}`) + n16(formule(T`S_{${N + 1}}${eg16(S[N + 1], 3)}`)));
    F.phrase(l.s ? T`$(a_n)$ décroît vers $0$. La somme, le trait rose, est toujours dans la bande colorée, entre les deux dernières sommes partielles. La bande mesure $a_{${N + 1}}\approx${vir(l.a(N + 1), 3)}$ : c'est la plus grande erreur possible.` : T`Ici, $a_n\to0$ mais $(a_n)$ n'est pas décroissante : les pas vers le haut l'emportent. Augmente $n$ : les sommes partielles montent sans limite, et la série diverge.`);
    F.alt(`Sommes partielles d'une série alternée jusqu'au rang ${N + 1}. Les deux dernières valent ${virg(S[N], 3)} et ${virg(S[N + 1], 3)}.`);
  };
};

/* 18.9 : la même foule, comptée de trois façons. */
FIGURES.paquetsfig = F => {
  let i = 0, k = 1; const G = 7; F.choix(["Lignes", "Colonnes", "Diagonales"], 0, v => { i = v; }); F.regle(v => `paquet numéro ${formule(String(v))}`, 0, 6, 1, k, v => { k = v; });
  return () => {
    const c = Math.min(34, (F.W - 40) / G), h = c * G + 30, ox = (F.W - c * G) / 2 + 8; let s = ""; const D = (p, q) => (i === 0 ? p : i === 1 ? q : p + q);
    for (let p = 0; p < G; p++) for (let q = 0; q < G; q++) { const d = D(p, q), x = ox + q * c, y = 24 + p * c, r = Math.max(1.6, c * .46 * Math.sqrt(2 ** -(p + q))); s += `<rect class="${d === k ? "s-bande" : "s-case"}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}"/><circle class="${d === k ? "s-plan-g" : "s-plan-f"}" cx="${(x + c / 2).toFixed(1)}" cy="${(y + c / 2).toFixed(1)}" r="${r.toFixed(1)}"/>`; }
    F.svg(h, s); for (let j = 0; j < G; j++) { F.etiq(ox + (j + .5) * c, 12, String(j), "encre2", "c"); F.etiq(ox - 10, 24 + (j + .5) * c, String(j), "encre2", "c"); }
    const pq = i < 2 ? 2 / 2 ** k : (k + 1) / 2 ** k; let cu = 0; for (let j = 0; j <= k; j++) cu += i < 2 ? 2 / 2 ** j : (j + 1) / 2 ** j;
    F.tete(formule(T`\sigma_{${k}}=${vir(pq, 6)}`) + n16(formule(T`${["\\sigma_0", T`\sigma_0+\sigma_1`][k] || T`\sigma_0+\cdots+\sigma_{${k}}`}=${vir(cu, 6)}`)));
    F.phrase(T`Dans la case de la ligne $p$ et de la colonne $q$ se trouve $\frac{1}{2^{p+q}}$. Le tableau continue sans fin. ` + [T`La ligne $${k}$ a pour somme $\frac{2}{2^{${k}}}$.`, T`La colonne $${k}$ a pour somme $\frac{2}{2^{${k}}}$.`, T`La diagonale $p+q=${k}$ contient ${k + 1} case${k ? "s" : ""}, et sa somme est $\frac{${k + 1}}{2^{${k}}}$.`][i] + T` De chacune des trois façons, le total est $4$.`);
    F.alt(`Tableau de nombres positifs, regroupés par ${["lignes", "colonnes", "diagonales"][i]}. Le paquet ${k} a pour somme ${virg(pq, 4)}.`);
  };
};

/* 18.10 : le produit de Cauchy additionne les diagonales. */
FIGURES.cauchyfig = F => {
  let x = 50, y = -50, n = 2; const G = 7; F.regle(v => formule(T`a_n=${v < 0 ? `(${vir(v / 100)})` : vir(v / 100)}^n`), -90, 90, 10, x, v => { x = v; }); F.regle(v => formule(T`b_n=${v < 0 ? `(${vir(v / 100)})` : vir(v / 100)}^n`), -90, 90, 10, y, v => { y = v; }); F.regle(v => formule(`n=${v}`), 0, 6, 1, n, v => { n = v; });
  return () => {
    const X = x / 100, Y = y / 100, c = Math.min(34, (F.W - 40) / G), h = c * G + 30, ox = (F.W - c * G) / 2 + 8, pw = (a, k) => (k ? a ** k : 1); let s = "", cn = 0, C = 0;
    for (let p = 0; p < G; p++) for (let q = 0; q < G; q++) { const v = pw(X, p) * pw(Y, q), d = p + q, u = ox + q * c, w = 24 + p * c, r = c * .46 * Math.sqrt(Math.abs(v)); if (d === n) cn += v; if (d <= n) C += v; s += `<rect class="${d === n ? "s-bande" : "s-case"}" x="${u.toFixed(1)}" y="${w.toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}"/>` + (r > .4 ? `<circle class="${v > 0 ? "s-plan-f" : "s-plan-g"}" cx="${(u + c / 2).toFixed(1)}" cy="${(w + c / 2).toFixed(1)}" r="${r.toFixed(1)}"${d <= n ? "" : ` opacity=".35"`}/>` : ""); }
    F.svg(h, s); for (let j = 0; j < G; j++) { F.etiq(ox + (j + .5) * c, 12, String(j), "encre2", "c"); F.etiq(ox - 10, 24 + (j + .5) * c, String(j), "encre2", "c"); }
    const A = 1 / (1 - X), B = 1 / (1 - Y); F.tete(formule(T`c_{${n}}${eg16(zero17(cn), 3)}`) + n16(formule(T`${["c_0", "c_0+c_1"][n] || T`c_0+\cdots+c_{${n}}`}${eg16(zero17(C), 3)}`)));
    F.phrase(T`Dans la case de la ligne $p$ et de la colonne $q$ se trouve $a_pb_q$ : en bleu s'il est positif, en rose s'il est négatif. $c_{${n}}$ est la somme de la diagonale $p+q=${n}$. Quand $n$ augmente, on finit par compter toutes les cases, et le total tend vers $\frac{1}{1-${X < 0 ? `(${vir(X)})` : vir(X)}}\times\frac{1}{1-${Y < 0 ? `(${vir(Y)})` : vir(Y)}}${eg16(A * B, 3)}$.`);
    F.alt(`Tableau des produits, diagonale ${n} mise en évidence. Sa somme est ${virg(cn, 3)}, et le cumul ${virg(C, 3)}.`);
  };
};
