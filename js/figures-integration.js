"use strict";
/* Figures à manipuler du chapitre 14. Même cadre que js/figures.js (poserFigure). Réutilise vir (figures-techniques.js), versFin
   (figures-arithmetique.js), nb1 (figures-espaces.js) et, des exercices, dF. */

/* Cadre d'un graphique : x de x0 à x1, y de y0 à y1, avec les axes. */
const cad14 = (F, h, x0, x1, y0, y1, g = 14, d = 14, b = 20, t = 12) => { const X = x => g + (x - x0) / (x1 - x0) * (F.W - g - d), Y = y => h - b - (y - y0) / (y1 - y0) * (h - b - t); return {
  X, Y, axes: () => ligne(2, Y(0), F.W - 2, Y(0), "s-axe") + (x0 <= 0 && x1 >= 0 ? ligne(X(0), 2, X(0), h - 2, "s-axe") : ""),
  courbe: (f, c = "s-courbe", u = x0, v = x1, n = 200) => { let s = ""; for (let k = 0; k <= n; k++) { const x = u + (v - u) * k / n; s += (k ? "L" : "M") + X(x).toFixed(1) + " " + Y(f(x)).toFixed(1); } return `<path class="${c}" fill="none" d="${s}"/>`; },
  aire: (f, c, u, v, n = 120) => { let s = `M${X(u).toFixed(1)} ${Y(0).toFixed(1)}`; for (let k = 0; k <= n; k++) { const x = u + (v - u) * k / n; s += `L${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; } return `<path class="${c}" d="${s}L${X(v).toFixed(1)} ${Y(0).toFixed(1)}Z"/>`; },
  rect: (u, v, y, c) => `<rect class="${c}" x="${Math.min(X(u), X(v)).toFixed(1)}" y="${Math.min(Y(0), Y(y)).toFixed(1)}" width="${Math.abs(X(v) - X(u)).toFixed(1)}" height="${Math.abs(Y(y) - Y(0)).toFixed(1)}"/>`,
  dans: (id, s) => `<defs><clipPath id="${id}"><rect x="0" y="0" width="${F.W}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>` }; };
const integ14 = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * f(a + k * h); return s * h / 3; };

/* 14.1 : un escalier en dessous, un escalier au-dessus. */
FIGURES.escalierfig = F => {
  let i = 0, n = 4; const L = [{ n: "Croissante", f: x => .35 + .28 * x * x }, { n: "Décroissante", f: x => 2.6 / (1 + x) + .2 }, { n: "Ni l'une ni l'autre", f: x => 1.5 + .9 * Math.sin(2.1 * x) }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 40, 1, n, v => { n = v; });
  return () => {
    const { f } = L[i], h = 230, R = cad14(F, h, 0, 3, 0, 3.1), k = 3 / n; let s = "", bas = 0, haut = 0;
    for (let j = 0; j < n; j++) { let m = Infinity, M = -Infinity; for (let q = 0; q <= 60; q++) { const y = f(j * k + k * q / 60); m = Math.min(m, y); M = Math.max(M, y); } bas += m * k; haut += M * k; s += R.rect(j * k, (j + 1) * k, M, "s-plan-g") + R.rect(j * k, (j + 1) * k, m, "s-bas14") + R.rect(j * k, (j + 1) * k, m, "s-plan-f"); }
    F.svg(h, s + R.axes() + R.courbe(f)); F.tete(formule(T`\int\varphi\approx${vir(bas, 3)}`) + `<span class="n">${formule(T`\int\psi\approx${vir(haut, 3)}`)}</span>`);
    F.phrase(T`En bleu, l'escalier du dessous ; en rose, ce que l'escalier du dessus a en plus. L'écart vaut environ $${vir(haut - bas, 3)}$. ` + (i < 2 ? T`La fonction est monotone : les rectangles roses, glissés les uns sur les autres, forment une seule colonne. Double $n$ : l'écart est divisé par $2$.` : T`Même sans monotonie, l'écart tend vers $0$ : la fonction varie de moins en moins sur chaque intervalle.`));
    F.alt(`Courbe encadrée par deux fonctions en escalier de ${n} marche${n > 1 ? "s" : ""}. Leurs intégrales sont ${virg(bas, 3)} et ${virg(haut, 3)}.`);
  };
};

/* 14.2 : aire algébrique. */
FIGURES.airefig = F => {
  let b = 5, i = 0; const L = [{ n: "$f$", v: x => x }, { n: "$|f|$", v: Math.abs }], g = x => 2 * Math.cos(x) * (1 - x / 14);
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`b=${nb1(v / 4)}`), 0, 28, 1, b * 4, v => { b = v / 4; });
  return () => {
    const f = x => L[i].v(g(x)), h = 240, R = cad14(F, h, 0, 7, -2, 2.2); const Z = [0, Math.PI / 2, 3 * Math.PI / 2, 7]; let s = "", p = 0, m = 0;
    for (let j = 0; j < 3; j++) if (b > Z[j]) { const v = Math.min(b, Z[j + 1]), I = integ14(f, Z[j], v); if (I >= 0) p += I; else m += I; s += R.aire(f, I >= 0 ? "s-plan-f" : "s-plan-g", Z[j], v); }
    F.svg(h, s + R.axes() + R.courbe(f) + ligne(R.X(b), 6, R.X(b), h - 17, "s-tiret")); F.etiq(Math.min(Math.max(R.X(b), 12), F.W - 12), h - 8, "b", "encre", "c");
    const N = i ? "|f(t)|" : "f(t)"; F.tete(formule(T`\int_0^b${N}\,\mathrm{d}t\approx${vir(p + m, 2)}`));
    F.phrase(i ? T`Avec $|f|$, la partie rose est repliée au-dessus de l'axe : tout compte positivement, et l'intégrale ne fait qu'augmenter.` : T`Aire bleue : $${vir(p, 2)}$. Aire rose, comptée négativement : $${vir(-m, 2)}$. ${m < -.005 ? T`Compare avec $|f|$ : l'intégrale y est plus grande.` : T`Avance $b$ au-delà de $\frac\pi2$ : que devient l'intégrale ?`}`);
    F.alt(`Aire algébrique sous une courbe entre 0 et ${virg(b)} : ${virg(p)} au-dessus de l'axe, ${virg(-m)} en dessous.`);
  };
};

/* 14.3 : le rectangle de même aire. */
FIGURES.moyennefig = F => {
  let i = 0, a = 0, b = 4; const L = [{ n: "Une vitesse", f: x => 1.4 + Math.sin(1.7 * x) + .12 * x }, { n: "$t^2$", f: x => x * x / 9 }, { n: T`$\sin t$`, f: x => 1.6 * Math.sin(x) }], N = [1, 9, 1.6];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`a=${nb1(v / 4)}`), 0, 10, 1, 0, v => { a = v / 4; }); F.regle(v => formule(`b=${nb1(v / 4)}`), 11, 24, 1, 16, v => { b = v / 4; });
  return () => {
    const { f } = L[i], h = 250, y1 = i === 2 ? 1.9 : i === 1 ? 4.2 : 3.4, R = cad14(F, h, 0, 6, i === 2 ? -1.8 : 0, y1), mu = integ14(f, a, b) / (b - a), P = []; for (let k = 0; k < 600; k++) { const x = a + (b - a) * k / 600, y = a + (b - a) * (k + 1) / 600; if ((f(x) - mu) * (f(y) - mu) < 0) P.push((x + y) / 2); }
    F.svg(h, R.aire(f, "s-plan-f", a, b) + R.rect(a, b, mu, "s-plan-g") + R.axes() + R.courbe(f) + ligne(R.X(a), R.Y(mu), R.X(b), R.Y(mu), "s-seuil") + P.map(x => rond(R.X(x), R.Y(mu), 6, "temoin")).join(""));
    F.etiq(R.X(b) + (b > 5.6 ? -5 : 6), R.Y(mu) - (b > 5.6 ? 13 : 0), T`\mu`, "algebre", b > 5.6 ? "g" : "d"); F.etiq(R.X(a), h - 8, a === 0 ? "" : "a", "encre", "c"); F.etiq(Math.min(R.X(b), F.W - 8), h - 8, "b", "encre", "c");
    F.tete(formule(T`\mu=\frac{1}{b-a}\int_a^bf(t)\,\mathrm{d}t\approx${vir(mu * (i === 1 ? 9 : i === 2 ? 1 / 1.6 : 1), 2)}`));
    F.phrase(T`Le rectangle rose et le domaine bleu ont la même aire${i === 2 ? " algébrique" : ""}. ${P.length > 1 ? T`La courbe passe $${P.length}$ fois à la hauteur $\mu$` : T`La courbe passe une fois à la hauteur $\mu$`} : la moyenne est une valeur prise par $f$. ${i === 1 ? T`Avec $a=0$, elle n'est pas atteinte au milieu du segment.` : T`Déplace $a$ et $b$ : la moyenne change.`}`);
    F.alt(`Courbe et rectangle de même aire entre ${virg(a)} et ${virg(b)}. La hauteur moyenne est atteinte en ${P.length} point${P.length > 1 ? "s" : ""}.`);
  };
};

/* 14.4 : sommes de Riemann à gauche, à droite, au milieu. */
FIGURES.riemannfig = F => {
  let i = 0, n = 5; const d = [0, 1, .5], f = x => 1 / (1 + x * x), I = Math.PI / 4;
  F.choix(["À gauche", "À droite", "Au milieu"], 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 50, 1, n, v => { n = v; });
  return () => {
    const h = 240, R = cad14(F, h, 0, 1, 0, 1.12, 16, 16); let s = "", S = 0; for (let k = 0; k < n; k++) { const x = (k + d[i]) / n; S += f(x) / n; s += R.rect(k / n, (k + 1) / n, f(x), "s-plan-f") + (n <= 25 ? rond(R.X(x), R.Y(f(x)), 3.4, "temoin") : ""); }
    F.svg(h, s + R.axes() + R.courbe(f)); F.etiq(R.X(1), h - 8, "1", "encre2", "c");
    F.tete(formule(T`S_{${n}}\approx${vir(S, 4)}`) + `<span class="n">${formule(T`\int_0^1\frac{\mathrm{d}t}{1+t^2}=\frac\pi4\approx0{,}7854`)}</span>`);
    F.phrase(T`L'erreur est d'environ $${vir(S - I, 5)}$. ` + [T`La fonction décroît : lue à gauche, la hauteur est trop grande. Multiplie $n$ par $10$ : l'erreur est à peu près divisée par $10$.`, T`La fonction décroît : lue à droite, la hauteur est trop petite. L'erreur est presque l'opposée de celle de gauche.`, T`Au milieu, le morceau en trop et le morceau en moins se compensent presque : l'erreur est bien plus petite.`][i]);
    F.alt(`${n} rectangle${n > 1 ? "s" : ""} sous la courbe de 1 sur 1 plus t carré, entre 0 et 1. Leur aire totale est ${virg(S, 4)}, pour une intégrale de 0,7854.`);
  };
};

/* 14.5 : rectangles contre trapèzes. */
FIGURES.trapezefig = F => {
  let i = 0, n = 2; const L = [{ n: "Convexe", f: x => .3 + 1.9 * Math.exp(-1.1 * x) }, { n: "Concave", f: x => 1.3 * Math.sqrt(x + .05) }, { n: "Les deux", f: x => 1.2 + .8 * Math.cos(1.3 * x) }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 20, 1, n, v => { n = v; });
  return () => {
    const { f } = L[i], h = 240, R = cad14(F, h, 0, 3, 0, 2.5), k = 3 / n, I = integ14(f, 0, 3); let s = "", S = 0, G = 0; for (let j = 0; j < n; j++) { const a = j * k, b = a + k; S += k * (f(a) + f(b)) / 2; G += k * f(a); s += `<path class="s-plan-g" d="M${R.X(a).toFixed(1)} ${R.Y(0).toFixed(1)}L${R.X(a).toFixed(1)} ${R.Y(f(a)).toFixed(1)}L${R.X(b).toFixed(1)} ${R.Y(f(b)).toFixed(1)}L${R.X(b).toFixed(1)} ${R.Y(0).toFixed(1)}Z"/>`; }
    F.svg(h, s + R.axes() + R.courbe(f) + Array.from({ length: n + 1 }, (_, j) => rond(R.X(j * k), R.Y(f(j * k)), n > 12 ? 3 : 4.5, "temoin")).join(""));
    F.tete(formule(T`T_{${n}}\approx${vir(S, 4)}`) + `<span class="n">${formule(T`I\approx${vir(I, 4)}`)}</span>`);
    F.phrase(T`Erreur des trapèzes : $${vir(S - I, 4)}$. Erreur des rectangles à gauche, avec le même $n$ : $${vir(G - I, 4)}$. ` + [T`La courbe est convexe : les cordes sont au-dessus, et $T_n$ est toujours trop grand.`, T`La courbe est concave : les cordes sont en dessous, et $T_n$ est toujours trop petit.`, T`La courbe est concave, puis convexe : les erreurs se compensent en partie.`][i] + T` Double $n$ : l'erreur des trapèzes est à peu près divisée par $4$.`);
    F.alt(`${n} trapèze${n > 1 ? "s" : ""} sous une courbe. Le résultat est ${virg(S, 4)}, l'intégrale vaut ${virg(I, 4)}.`);
  };
};

/* 14.6 : en haut l'aire balayée, en bas sa valeur ; la pente en bas est la hauteur en haut. */
FIGURES.primitivefig = F => {
  let x = 2; const f = t => 1.6 * Math.cos(1.15 * t) + .35, G = t => 1.6 / 1.15 * Math.sin(1.15 * t) + .35 * t; F.regle(v => formule(`x=${nb1(v / 10)}`), 0, 60, 1, 20, v => { x = v / 10; });
  return () => {
    const h1 = 170, h2 = 170, h = h1 + h2, A = cad14(F, h1, 0, 6, -1.4, 2.1), B = cad14(F, h2, 0, 6, -1, 2.9), dec2 = s => `<g transform="translate(0 ${h1})">${s}</g>`, y = G(x), p = f(x), Z = [0, (Math.PI - Math.acos(.35 / 1.6)) / 1.15, (Math.PI + Math.acos(.35 / 1.6)) / 1.15, 6.01]; let s = ""; for (let j = 0; j < 3; j++) if (x > Z[j]) s += A.aire(f, j % 2 ? "s-plan-g" : "s-plan-f", Z[j], Math.min(x, Z[j + 1]));
    const u = .9; F.svg(h, s + A.axes() + A.courbe(f) + ligne(A.X(x), A.Y(0), A.X(x), A.Y(p), "s-escalier") + ligne(0, h1, F.W, h1, "s-lien") + dec2(B.dans("cad-pr", B.axes() + B.courbe(G, "s-tiret") + (x ? B.courbe(G, "s-courbe", 0, x) : "") + ligne(B.X(x - u), B.Y(y - u * p), B.X(x + u), B.Y(y + u * p), "s-escalier") + rond(B.X(x), B.Y(y), 6, "temoin"))));
    F.etiq(F.W - 8, 14, "f", "analyse", "g"); F.etiq(A.X(0) + 6, h - 24, T`F(x)=\int_0^xf(t)\,\mathrm{d}t`, "analyse", "d");
    F.tete(formule(T`F(x)\approx${vir(y, 2)}`) + `<span class="n">${formule(T`F'(x)=f(x)\approx${vir(p, 2)}`)}</span>`);
    F.phrase(Math.abs(p) < .09 ? T`$f(x)$ est presque nul : la tangente rose est horizontale. $F$ a un extremum là où $f$ change de signe.` : p > 0 ? T`$f(x)>0$ : on ajoute de l'aire bleue, et $F$ augmente. La hauteur rose, en haut, est la <strong>pente</strong> de la tangente, en bas.` : T`$f(x)<0$ : l'aire rose se retranche, et $F$ diminue. La hauteur rose, en haut, est la <strong>pente</strong> de la tangente, en bas.`);
    F.alt(`En haut, l'aire sous la courbe de f entre 0 et ${virg(x)}. En bas, la courbe de F : F(x) vaut environ ${virg(y)}, et sa tangente a pour pente ${virg(p)}.`);
  };
};

/* 14.7 : somme de Taylor de cos, avec la bande garantie. */
FIGURES.taylorfig = F => {
  let n = 4, x = 3; F.regle(v => formule(`n=${2 * v}`), 0, 8, 1, 2, v => { n = 2 * v; }); F.regle(v => formule(`x=${nb1(v / 4)}`), 0, 28, 1, 12, v => { x = v / 4; });
  return () => {
    /* cos n'a que des termes pairs : la somme jusqu'à n est aussi la somme jusqu'à n + 1. */
    const P = t => { let s = 0; for (let k = 0; k <= n / 2; k++) s += (k % 2 ? -1 : 1) * t ** (2 * k) / dF(2 * k); return s; }, B = t => t ** (n + 2) / dF(n + 2), h = 260, R = cad14(F, h, 0, 7.4, -2.6, 2.6, 14, 14, 10, 10), c = v => Math.min(Math.max(v, -9), 9); let hb = "", bb = ""; for (let k = 0; k <= 200; k++) { const t = 7.4 * k / 200; hb += (k ? "L" : "M") + R.X(t).toFixed(1) + " " + R.Y(c(P(t) + B(t))).toFixed(1); bb = "L" + R.X(t).toFixed(1) + " " + R.Y(c(P(t) - B(t))).toFixed(1) + bb; }
    const e = Math.abs(Math.cos(x) - P(x)), m = B(x);
    F.svg(h, R.dans("cad-ta", `<path class="s-bande" d="${hb}${bb}Z"/>` + R.axes() + R.courbe(Math.cos) + R.courbe(t => c(P(t)), "s-escalier") + ligne(R.X(x), 4, R.X(x), h - 4, "s-tiret") + rond(R.X(x), R.Y(Math.cos(x)), 5, "garde") + rond(R.X(x), R.Y(c(P(x))), 5, "temoin")));
    F.etiq(F.W - 12, R.Y(1) - 13, T`\cos`, "analyse", "g"); const t = v => v < 1e-9 ? "0" : v < .001 ? T`${sci14(v)}` : v < 1000 ? vir(v, 3) : sci14(v);
    F.tete(formule(T`\text{erreur }\approx${t(e)}`) + `<span class="n">${formule(T`\text{majoration}\approx${t(m)}`)}</span>`);
    F.phrase(T`En rose, la somme de Taylor $P_{${n}}$. La bande bleue est la zone garantie par l'inégalité de Taylor-Lagrange, avec $\frac{x^{${n + 2}}}{${n + 2}!}$ : la courbe de $\cos$ n'en sort jamais. ${m > 1 ? T`Ici, la garantie ne sert à rien : elle dépasse $1$. Augmente $n$.` : T`Ici, l'erreur est inférieure à $${t(m)}$.`}`);
    F.alt(`Courbe de cosinus et somme de Taylor d'ordre ${n}. En x = ${virg(x)}, l'erreur est environ ${virg(Math.min(e, 1e6), 4)}.`);
  };
};

/* 14.8 : trois suites de fonctions qui tendent vers 0 sur [0 ; 1[. */
FIGURES.puissancefig = F => {
  let i = 0, n = 5; const L = [{ n: "$t^n$", f: (t, n) => t ** n, I: n => 1 / (n + 1), m: n => 1, y: 1.1 }, { n: "$nt^n$", f: (t, n) => n * t ** n, I: n => n / (n + 1), y: 12 }, { n: "$n^2t^n(1-t)$", f: (t, n) => n * n * t ** n * (1 - t), I: n => n * n / (n + 1) / (n + 2), y: 12 }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 30, 1, n, v => { n = v; });
  return () => {
    const { f, I, y } = L[i], h = 240, g = t => f(t, n), R = cad14(F, h, 0, 1, 0, i ? Math.max(3, Math.min(y, (i === 1 ? n : n * .4) * 1.1)) : y, 16, 16), v = I(n);
    F.svg(h, R.dans("cad-pu", R.aire(g, "s-plan-f", 0, 1, 300)) + R.axes() + R.dans("cad-pu2", R.courbe(g, "s-courbe", 0, 1, 400))); F.etiq(R.X(1), h - 8, "1", "encre2", "c");
    F.tete(formule(T`\int_0^1f_{${n}}(t)\,\mathrm{d}t=${texQ([Q(1, n + 1), Q(n, n + 1), Q(n * n, (n + 1) * (n + 2))][i])}\approx${vir(v, 3)}`));
    F.phrase([T`La courbe s'aplatit sur l'axe, sauf tout près de $1$ : l'aire tend vers $0$.`, T`À $t<1$ fixé, $nt^n\to0$. Pourtant l'aire tend vers $1$ : elle se concentre près de $1$, sous un pic de hauteur $n$.`, T`Cette fois, la fonction tend vers $0$ en tout point de $[0\,;\,1]$, même en $1$. L'aire tend quand même vers $1$ : on ne peut pas passer à la limite sous l'intégrale.`][i] + (i ? " L'échelle verticale change avec $n$." : ""));
    F.alt(`Aire sous la courbe de ${["t puissance n", "n fois t puissance n", "n carré fois t puissance n fois 1 moins t"][i]} pour n = ${n} : ${virg(v, 3)}.`);
  };
};

/* 14.9 : le chemin parcouru et la distance à vol d'oiseau. */
FIGURES.complexefig = F => {
  let i = 0, t = 4; const L = [{ n: "Tourner en rond", a: s => s, e: "e^{it}" }, { n: "Onduler", a: s => 1.1 * Math.sin(1.6 * s), e: T`e^{i\,\sin(1{,}6t)}` }, { n: "Tout droit", a: () => .5, e: T`e^{0{,}5i}` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${nb1(v / 5)}`), 0, 35, 1, 20, v => { t = v / 5; });
  return () => {
    const l = L[i], h = 260, N = 300, P = [[0, 0]]; let x = 0, y = 0; for (let k = 0; k < N; k++) { const s = t * (k + .5) / N; x += Math.cos(l.a(s)) * t / N; y += Math.sin(l.a(s)) * t / N; P.push([x, y]); }
    const box = [[-1.3, 1.3, -.4, 2.4], [-.3, 5.8, -1.2, 2], [-.3, 6.5, -.3, 3.7]][i], u = Math.min((F.W - 20) / (box[1] - box[0]), (h - 20) / (box[3] - box[2])), X = v => F.W / 2 + (v - (box[0] + box[1]) / 2) * u, Y = v => h / 2 - (v - (box[2] + box[3]) / 2) * u, r = Math.hypot(x, y);
    F.svg(h, ligne(2, Y(0), F.W - 2, Y(0), "s-axe") + ligne(X(0), 2, X(0), h - 2, "s-axe") + `<path class="s-courbe" fill="none" d="M${P.map(p => X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join("L")}"/>` + (r > .05 ? ligne(X(0), Y(0), X(x), Y(y), "s-escalier") : "") + rond(X(x), Y(y), 6, "temoin"));
    F.tete(formule(T`\Big|\int_0^x${l.e}\,\mathrm{d}t\Big|\approx${vir(r, 2)}`) + `<span class="n">${formule(T`\int_0^x|${l.e}|\,\mathrm{d}t=${nb1(t)}`)}</span>`);
    F.phrase(T`En bleu, le chemin parcouru par $\int_0^x${l.e}\,\mathrm{d}t$ : sa longueur est $x$. En rose, la distance à vol d'oiseau. ` + [T`Après un tour complet, vers $x=6{,}3$, on revient au départ : l'intégrale est nulle, alors que le chemin est long de $2\pi$.`, T`Le chemin ondule : la distance directe est plus courte.`, T`La direction est constante : c'est le seul cas où les deux nombres sont égaux.`][i]);
    F.alt(`Chemin de longueur ${virg(t, 1)} dans le plan complexe. La distance entre le départ et l'arrivée est ${virg(r)}.`);
  };
};
