"use strict";
/* Figures à manipuler du chapitre 23. Même cadre que js/figures.js (poserFigure). Réutilise cad14 (figures-integration.js), vir, versFin
   (figures-techniques.js, figures-arithmetique.js), eg16, n16 (figures-probabilites.js), carte19 (figures-deux-variables.js), rad17, deg17 (figures-prehilbertiens.js). */
const NOR23 = [T`\|\cdot\|_1`, T`\|\cdot\|_2`, T`\|\cdot\|_\infty`], val23 = [v => Math.abs(v[0]) + Math.abs(v[1]), v => Math.hypot(...v), v => Math.max(Math.abs(v[0]), Math.abs(v[1]))], ind23 = ["1", "2", T`\infty`];
/* Boule de centre c et de rayon r pour la norme numéro i, dans un repère R (X, Y). */
const boule23 = (R, i, c, r, cl) => { const P = i === 1 ? Array.from({ length: 73 }, (_, k) => [Math.cos(k * Math.PI / 36), Math.sin(k * Math.PI / 36)]) : i ? [[1, 1], [-1, 1], [-1, -1], [1, -1]] : [[1, 0], [0, 1], [-1, 0], [0, -1]]; return `<path class="${cl}" d="M${P.map(p => `${R.X(c[0] + r * p[0]).toFixed(1)} ${R.Y(c[1] + r * p[1]).toFixed(1)}`).join("L")}Z"/>`; };
const S23 = (a, b, n) => Array.from({ length: n + 1 }, (_, k) => a + (b - a) * k / n);
const poly23 = (R, P, cl, ferme = false) => `<path class="${cl}"${ferme ? "" : ` fill="none"`} d="M${P.map(p => `${R.X(p[0]).toFixed(1)} ${R.Y(p[1]).toFixed(1)}`).join("L")}${ferme ? "Z" : ""}"/>`;

const tt23 = t => `<span>${t}</span>`;

/* 23.1 : trois façons de mesurer le même vecteur. */
FIGURES.boulesfig = F => {
  let i = 0, x = 12, y = 7; F.choix(NOR23.map(t => `$${t}$`), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(v / 10, 1)}`), -18, 18, 1, x, v => { x = v; }); F.regle(v => formule(`y=${vir(v / 10, 1)}`), -18, 18, 1, y, v => { y = v; });
  return () => {
    const M = [x / 10, y / 10], h = 270, R = carte19(F, h / 2, 3, h - 16), r = val23[i](M); let s = R.cadre();
    s += (r > 0 ? boule23(R, i, [0, 0], r, "s-plan-g") : "") + boule23(R, i, [0, 0], 1, "s-plan-f") + R.axes() + (r > 0 ? versFin(R.p([0, 0]), R.p(M), "s-courbe", 0) : "") + rond(...R.p(M), 5.5, "temoin"); F.svg(h, s); F.etiq(R.X(M[0]) + (M[0] < 0 ? -8 : 8), R.Y(M[1]) - 11, "M", "encre", M[0] < 0 ? "g" : "d");
    F.tete(formule(T`\|M\|_${i === 2 ? T`\infty` : ind23[i]}${eg16(r, 2)}`)); const v = val23.map(f => f(M));
    F.phrase(T`En bleu, la boule de rayon $1$. En rose, celle dont le bord passe par $M$ : son rayon est la norme de $M$. Pour ce point, $\|M\|_1${eg16(v[0], 2)}$, $\|M\|_2${eg16(v[1], 2)}$ et $\|M\|_\infty${eg16(v[2], 2)}$. ${v[0] - v[2] < 1e-9 ? "Sur un axe, les trois normes sont égales." : "Les trois normes sont toujours rangées dans cet ordre, de la plus grande à la plus petite."}`);
    F.alt(`Boule de rayon 1 et boule passant par M pour la norme ${["un", "deux", "infinie"][i]}. La norme de M vaut ${virg(r)}.`);
  };
};

/* 23.2 : à partir de quel rang la suite entre-t-elle dans la boule ? */
FIGURES.suitefig = F => {
  let i = 0, e = 50; const L = [{ n: "Une spirale", f: n => [2.4 * .9 ** n * Math.cos(.7 * n), 2.4 * .9 ** n * Math.sin(.7 * n)], c: 1, p: "Quel que soit le rayon, la suite finit par entrer dans la boule pour ne plus en sortir : elle converge vers son centre." }, { n: "Un va-et-vient", f: n => [(n % 2 ? -1.6 : 0) + Math.cos(n) / (n + 1), Math.sin(2 * n) / (n + 1)], p: "Un terme sur deux s'approche du centre. Les autres s'approchent d'un second point, à gauche : deux suites extraites ont deux limites différentes, donc la suite diverge." }, { n: "Un manège", f: n => [2 * Math.cos(n), 2 * Math.sin(n)], p: "Tous les termes sont sur un cercle. La suite est bornée, mais elle ne se rapproche de rien : elle diverge." }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`r=${vir(v / 100, 2)}`), 10, 150, 5, e, v => { e = v; });
  return () => {
    const l = L[i], r = e / 100, h = 270, R = carte19(F, h / 2, 2.6, h - 16), N = 80, P = Array.from({ length: N }, (_, n) => l.f(n)), D = P.map(p => Math.hypot(...p) < r); let s = R.cadre() + boule23(R, 1, [0, 0], r, "s-plan-g"); P.forEach((p, n) => { s += rond(...R.p(p), 3.6, D[n] ? "temoin" : "garde"); }); F.svg(h, s + rond(...R.p([0, 0]), 2.5)); F.etiq(R.X(0) + 7, R.Y(0) - 9, T`\ell`, "encre");
    let k = N; while (k && D[k - 1]) k--; F.tete(`${D.filter(Boolean).length} terme${D.filter(Boolean).length > 1 ? "s" : ""} sur ${N} dans la boule` + n16(l.c ? `à partir du rang ${formule(String(k))}` : "")); F.phrase(`${l.p}${l.c ? T` Pour $r=${vir(r, 2)}$, c'est le cas à partir du rang $${k}$.` : ""}`);
    F.alt(`Les ${N} premiers termes d'une suite du plan et une boule de rayon ${virg(r)}. ${l.c ? `Tous les termes y sont à partir du rang ${k}.` : "La suite diverge."}`);
  };
};

/* 23.3 : la même suite de fonctions, vue par trois normes. */
FIGURES.aplatirfig = F => {
  let i = 0, n = 4; const L = [{ n: T`$t^n$`, c: () => 1, p: T`L'aire tend vers $0$, la hauteur reste égale à $1$ : la suite tend vers $0$ pour $\|\cdot\|_1$ et $\|\cdot\|_2$, pas pour $\|\cdot\|_\infty$.` }, { n: T`$\sqrt n\,t^n$`, c: k => Math.sqrt(k), p: T`$\|f_n\|_1$ tend vers $0$, $\|f_n\|_2$ vers $\frac{1}{\sqrt2}$, et $\|f_n\|_\infty$ vers $+\infty$ : trois normes, trois avis.` }, { n: T`$n\,t^n$`, c: k => k, p: T`$\|f_n\|_1$ tend vers $1$, alors que $\|f_n\|_2$ et $\|f_n\|_\infty$ tendent vers $+\infty$.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 40, 1, n, v => { n = v; });
  return () => {
    const l = L[i], c = l.c(n), f = t => c * t ** n, v = [c / (n + 1), c / Math.sqrt(2 * n + 1), c], H = Math.max(1.1, c * 1.08), h = 230, R = cad14(F, h, 0, 1.02, 0, H, 26, 10, 24, 8); let d = ""; for (let k = 0; k <= 200; k++) d += `L${R.X(k / 200).toFixed(1)} ${R.Y(f(k / 200)).toFixed(1)}`;
    F.svg(h, `<path class="s-plan-f" d="M${R.X(0).toFixed(1)} ${R.Y(0).toFixed(1)}${d}L${R.X(1).toFixed(1)} ${R.Y(0).toFixed(1)}Z"/>` + R.axes() + `<path class="s-courbe" fill="none" d="M${d.slice(1)}"/>` + ligne(R.X(0), R.Y(c), R.X(1), R.Y(c), "s-tiret") + rond(R.X(1), R.Y(c), 5, "temoin")); F.etiq(R.X(0) - 5, R.Y(c), c === Math.round(c) ? String(c) : vir(c, 1), "encre2", "g"); F.etiq(R.X(1), h - 11, "1", "encre2", "c");
    F.tete(formule(T`\|f_n\|_1${eg16(v[0], 3)}`) + n16(formule(T`\|f_n\|_2${eg16(v[1], 3)}`)) + n16(formule(T`\|f_n\|_\infty${eg16(v[2], 3)}`))); F.phrase(T`$\|f_n\|_1$ est l'aire colorée, et $\|f_n\|_\infty$ la hauteur. ${l.p}`);
    F.alt(`Courbe de la fonction pour n égal à ${n}. Norme un : ${virg(v[0], 3)}. Norme deux : ${virg(v[1], 3)}. Norme infinie : ${virg(v[2], 3)}.`);
  };
};

/* 23.4 : y a-t-il encore de la place autour du point ? */
FIGURES.ouvertfig = F => {
  let i = 0, d = 70, t = 30; F.choix(["Disque ouvert", "Disque fermé", "Moitié du bord"], 0, v => { i = v; }); F.regle(v => `distance au centre : ${formule(vir(v / 100, 2))}`, 0, 100, 1, d, v => { d = v; }); F.regle(v => `direction : ${deg17(v)}`, -170, 180, 10, t, v => { t = v; });
  return () => {
    const D = d / 100, a = rad17(t), M = [D * Math.cos(a), D * Math.sin(a)], h = 270, R = carte19(F, h / 2, 1.45, h - 16), arc = (a0, a1, cl) => poly23(R, Array.from({ length: 41 }, (_, k) => { const u = a0 + (a1 - a0) * k / 40; return [Math.cos(u), Math.sin(u)]; }), cl), bord = D === 1, dans = !bord || i === 1 || (i === 2 && t >= 0), int = dans && !bord;
    let s = R.cadre() + boule23(R, 1, [0, 0], 1, "s-bande") + (i === 0 ? arc(0, 2 * Math.PI, "s-tiret") : i === 1 ? arc(0, 2 * Math.PI, "s-courbe") : arc(0, Math.PI, "s-courbe") + arc(Math.PI, 2 * Math.PI, "s-tiret")); s += boule23(R, 1, M, int ? 1 - D : .3, "s-plan-g") + rond(...R.p(M), 5.5, "temoin"); F.svg(h, s); F.etiq(R.X(M[0]) + 8, R.Y(M[1]) - 11, "a", "encre");
    F.tete(int ? tt23(`${formule("a")} est intérieur`) : dans ? tt23(`${formule("a")} est dans ${formule("A")}, sur le bord`) : tt23(`${formule("a")} n'est pas dans ${formule("A")}`));
    F.phrase((int ? T`La boule rose, de rayon $1-\|a\|${eg16(1 - D, 2)}$, est contenue dans $A$. ` : dans ? T`Toute boule de centre $a$, même minuscule, sort de $A$ : $a$ n'est pas intérieur, donc $A$ n'est pas un ouvert. ` : T`Toute boule de centre $a$ rencontre pourtant $A$ : le complémentaire de $A$ n'est pas un ouvert, donc $A$ n'est pas fermé. `) + ["Bord en pointillé : il n'appartient pas à $A$, et $A$ est un ouvert.", "Bord plein : il appartient à $A$, et $A$ est un fermé.", "Une moitié du bord seulement appartient à $A$ : $A$ n'est ni ouvert, ni fermé. Essaie les deux moitiés, à la distance $1$."][i]);
    F.alt(`Disque de rayon 1 et point a à la distance ${virg(D)} du centre. Le point ${int ? "est intérieur au disque" : dans ? "est sur le bord et appartient à A" : "est sur le bord et n'appartient pas à A"}.`);
  };
};

/* 23.5 : une partie qui s'approche sans jamais arriver. */
FIGURES.adherentfig = F => {
  let i = 0, y = 5, e = 30; F.choix([T`$y=\sin\frac1x$, $x>0$`, "Une spirale"], 0, v => { i = v; }); F.regle(v => `position de ${formule("P")} : ${formule(vir(v / 10, 1))}`, 0, 14, 1, y, v => { y = v; }); F.regle(v => formule(`r=${vir(v / 100, 2)}`), 4, 60, 2, e, v => { e = v; });
  const spi = t => [(1 - 1 / t) * Math.cos(t), (1 - 1 / t) * Math.sin(t)];
  return () => {
    const v = y / 10, r = e / 100, h = 280, R = i ? carte19(F, h / 2, 1.7, h - 16) : { u: 80, X: x => 40 + x * 80, Y: z => h / 2 - z * 80, p: q => [40 + q[0] * 80, h / 2 - q[1] * 80] }; let s = "", touche, adh, P;
    if (i) { P = [v, 0]; const Q = []; for (let t = 1; t < 130; t += .06) Q.push(spi(t)); s = R.cadre() + poly23(R, Q, "s-courbe"); let m = Math.abs(v - 1); for (let t = 1; t < 400; t += .01) { const q = spi(t); m = Math.min(m, Math.hypot(q[0] - v, q[1])); } touche = m < r - 1e-9 || Math.abs(v - 1) < r; adh = m < 1e-3; }
    else { P = [0, v]; const xm = (F.W - 46) / 80, Q = []; for (let k = 0; k <= 2600; k++) { const w = 1 / xm + (150 - 1 / xm) * k / 2600; Q.push([1 / w, Math.sin(w)]); } s = ligne(R.X(0), 6, R.X(0), h - 6, "s-axe") + ligne(6, R.Y(0), F.W - 4, R.Y(0), "s-axe") + poly23(R, Q, "s-courbe"); touche = r > v - 1 + 1e-9; adh = v <= 1; }
    s += `<circle class="s-plan-g" cx="${R.X(P[0]).toFixed(1)}" cy="${R.Y(P[1]).toFixed(1)}" r="${(r * R.u).toFixed(1)}"/>` + rond(...R.p(P), 5, "temoin"); F.svg(h, s); F.etiq(R.X(P[0]) + (i ? 7 : -8), R.Y(P[1]) - 10, "P", "encre", i ? "d" : "g");
    F.tete(tt23(touche ? `la boule rencontre ${formule("A")}` : `la boule évite ${formule("A")}`));
    F.phrase((adh ? T`Diminue $r$ autant que tu veux : la boule rencontre toujours $A$, la courbe bleue. $P$ est adhérent à $A$. ` : touche ? T`La boule rencontre $A$, la courbe bleue. Mais avec un rayon plus petit, elle l'évite : $P$ n'est pas adhérent à $A$. ` : T`Cette boule évite $A$, la courbe bleue : $P$ n'est pas adhérent à $A$. `) + (i ? T`La spirale s'enroule vers le cercle de rayon $1$ sans le toucher : tous les points de ce cercle sont adhérents.` : T`La courbe oscille de plus en plus vite près de l'axe vertical : tous les points $(0,y)$ avec $-1\leqslant y\leqslant1$ sont adhérents, sans être sur la courbe.`));
    F.alt(`Courbe et boule de rayon ${virg(r)} autour du point P. ${touche ? "La boule rencontre la courbe" : "La boule évite la courbe"}. P ${adh ? "est" : "n'est pas"} adhérent.`);
  };
};

/* 23.6 : l'inégalité est stricte ou large, le bord part ou reste. */
FIGURES.signefig = F => {
  let i = 0, j = 0, c = 10; const L = [{ n: T`$x^2+y^2$`, f: (x, y) => x * x + y * y }, { n: T`$y-x^2$`, f: (x, y) => y - x * x }, { n: T`$xy$`, f: (x, y) => x * y }], Z = [T`>`, T`\geqslant`, "="];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.choix([T`$f>c$`, T`$f\geqslant c$`, "$f=c$"], 0, v => { j = v; }); F.regle(v => formule(`c=${vir(v / 10, 1)}`), -15, 30, 1, c, v => { c = v; });
  return () => {
    const l = L[i], K = c / 10, h = 270, a = 2, t = h - 16, R = carte19(F, h / 2, a, t), n = 90, u = 2 * a / n; let s = "", vide = true, plein = true; for (let q = 0; q < n; q++) { let dep = -1; for (let p = 0; p <= n; p++) { const o = p < n && l.f(-a + (p + .5) * u, -a + (q + .5) * u) > K; if (p < n) { if (o) vide = false; else plein = false; } if (o && dep < 0) dep = p; if (!o && dep >= 0) { if (j < 2) s += `<rect class="s-bande" x="${R.X(-a + dep * u).toFixed(1)}" y="${R.Y(-a + (q + 1) * u).toFixed(1)}" width="${((p - dep) * u * R.u + .3).toFixed(1)}" height="${(u * R.u + .3).toFixed(1)}"/>`; dep = -1; } } }
    const cl = j ? "s-courbe" : "s-tiret", pas = S23(-a, a, 80), br = g => { let L = [], o = ""; for (const p of g) { if (Math.abs(p[0]) <= a + 1e-9 && Math.abs(p[1]) <= a + 1e-9) L.push(p); else { if (L.length > 1) o += poly23(R, L, cl); L = []; } } return o + (L.length > 1 ? poly23(R, L, cl) : ""); };
    const cb = i === 1 ? br(S23(-a, a, 400).map(x => [x, x * x + K])) : i === 2 ? (K ? [1, -1].map(e => br(S23(Math.log(Math.abs(K) / a), Math.log(a), 80).map(u => [e * Math.exp(u), e * K / Math.exp(u)]))).join("") : br(pas.map(x => [x, 0])) + br(pas.map(x => [0, x]))) : K > 0 ? br(S23(0, 2 * Math.PI, 400).map(w => [Math.sqrt(K) * Math.cos(w), Math.sqrt(K) * Math.sin(w)])) : "";
    const B = cb ? cb : K === 0 && j ? rond(...R.p([0, 0]), 4, "garde") : ""; F.svg(h, R.cadre() + s + R.axes() + B);
    F.tete(formule(T`A=\{f${Z[j]}${vir(K, 1)}\}`) + n16(j ? "fermé" : "ouvert"));
    const sp = !i && K < 0 ? (j === 2 ? T` Ici, $A$ est vide : c'est aussi un ouvert.` : T` Ici, $A$ est le plan entier : il est à la fois ouvert et fermé.`) : !i && !K ? [T` Ici, $A$ est le plan privé d'un point.`, T` Ici, $A$ est le plan entier : il est aussi ouvert.`, " Ici, $A$ est réduit à un point."][j] : "";
    F.phrase([T`L'inégalité est stricte : $A$ est l'image réciproque de l'ouvert ${"$"}{]}c\,;\,+\infty[$ par une fonction continue. C'est un ouvert, et son bord, en pointillé, n'en fait pas partie.`, T`L'inégalité est large : $A$ est l'image réciproque du fermé $[c\,;\,+\infty[$ par une fonction continue. C'est un fermé, et son bord en fait partie.`, T`$A$ est l'image réciproque du fermé $\{c\}$ par une fonction continue : c'est un fermé.`][j] + sp);
    F.alt(`Partie du plan définie par f ${["strictement supérieure", "supérieure ou égale", "égale"][j]} à ${virg(K, 1)}. C'est un ${j ? "fermé" : "ouvert"}.`);
  };
};

/* 23.7 : le point le plus bas existe-t-il ? */
FIGURES.atteintfig = F => {
  let i = 0, t = 40; const L = [{ n: "Fermé et borné", p: T`$A$ est fermée et bornée. Le point le plus bas est l'extrémité droite de la courbe : le minimum est atteint.`, g: x => 1.7 - .5 * x + .22 * Math.sin(2.2 * x), b: 3 }, { n: "Borné, pas fermé", p: T`L'extrémité droite n'appartient pas à $A$. On s'approche autant que l'on veut de la hauteur la plus basse, sans jamais l'atteindre : il n'y a pas de minimum.`, g: x => 1.7 - .5 * x + .22 * Math.sin(2.2 * x), b: 3 }, { n: "Fermé, pas borné", p: T`La courbe continue sans fin vers la droite. Sa hauteur tend vers $0$ sans être jamais nulle : la borne inférieure est $0$, et il n'y a pas de minimum.`, g: x => 2 / (1 + x), b: 9 }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(() => `déplacer ${formule("M")}`, 0, 100, 1, t, v => { t = v; });
  return () => {
    const l = L[i], h = 230, R = cad14(F, h, 0, l.b * 1.04, -.05, 2.15, 16, 12, 14, 8), fin = i === 1 && t === 100, x = l.b * (i === 1 ? Math.min(t, 99.5) : t) / 100, y = l.g(x), m = i === 2 ? 0 : l.g(3);
    let s = R.axes() + ligne(R.X(0), R.Y(m), F.W - 8, R.Y(m), "s-tiret") + R.courbe(l.g, "s-courbe", 0, l.b, 200) + rond(R.X(0), R.Y(l.g(0)), 4, "garde"); if (i < 2) s += `<circle class="${i ? "s-case" : "s-pt garde"}" cx="${R.X(3).toFixed(1)}" cy="${R.Y(m).toFixed(1)}" r="5"/>`; s += ligne(R.X(x), R.Y(0), R.X(x), R.Y(y), "s-lien") + rond(R.X(x), R.Y(y), 6, "temoin"); F.svg(h, s); F.etiq(R.X(x), R.Y(y) - 15, "M", "encre", "c");
    F.tete(tt23(`hauteur de ${formule("M")} : ${formule(vir(y, 3))}`) + n16(i === 0 ? `minimum ${formule(T`\approx${vir(m, 3)}`)}` : `borne inférieure ${formule(i === 2 ? "0" : T`\approx${vir(m, 3)}`)}`)); F.phrase(l.p + (fin ? T` Même tout à droite, $M$ reste un peu plus haut.` : ""));
    F.alt(`Point M sur une courbe, à la hauteur ${virg(y, 3)}. ${i === 0 ? "Le minimum est atteint." : "Le minimum n'est pas atteint."}`);
  };
};

/* 23.8 : la boule unité et son image. */
FIGURES.etirerfig = F => {
  let i = 1, k = 0, t = 20; const L = [[[1, 1], [0, 1]], [[1.5, 0], [0, .5]], [[0, -1], [1, 0]], [[1, -1], [.5, 1]]], tx = A => T`\begin{pmatrix}${A.map(l => l.map(x => vir(x, 1).replace("{,}0", "")).join("&")).join(T`\\ `)}\end{pmatrix}`;
  F.choix(NOR23.map(x => `$${x}$`), 1, v => { i = v; }); F.choix(L.map((_, j) => T`$A_{${j + 1}}$`), 0, v => { k = v; }); F.regle(v => `direction de ${formule("X")} : ${deg17(v)}`, 0, 360, 5, t, v => { t = v; });
  return () => {
    const A = L[k], im = v => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]], bo = a => { const v = [Math.cos(a), Math.sin(a)], n = val23[i](v); return [v[0] / n, v[1] / n]; }, h = 280, R = carte19(F, h / 2, 2.3, h - 14), X = bo(rad17(t)), Y = im(X), q = val23[i](Y); let S = 0; for (let a = 0; a < 3600; a++) S = Math.max(S, val23[i](im(bo(a * Math.PI / 1800))));
    const P = Array.from({ length: 181 }, (_, a) => im(bo(a * Math.PI / 90))); F.svg(h, R.cadre() + boule23(R, i, [0, 0], S, "s-case") + poly23(R, P, "s-plan-g", true) + boule23(R, i, [0, 0], 1, "s-plan-f") + R.axes() + versFin(R.p([0, 0]), R.p(X), "s-courbe", 0) + versFin(R.p([0, 0]), R.p(Y), "s-escalier", 0)); F.etiq(R.X(X[0] * 1.17), R.Y(X[1] * 1.17), "X", "analyse", "c"); F.etiq(R.X(Y[0]) + (Y[0] < 0 ? -10 : 10), R.Y(Y[1]) - 9, "AX", "algebre", Y[0] < 0 ? "g" : "d");
    F.tete(formule(T`\|AX\|${eg16(q, 2)}`) + n16(formule(T`\|A\|_{\mathrm{op}}${eg16(S, 2)}`))); F.phrase(T`$A=${tx(A)}$. En bleu, la boule unité ; en rose, son image. $\|X\|=1$, donc $\|AX\|$ est le facteur d'allongement dans cette direction. ${Math.abs(q - S) < .005 ? "Ici, il est maximal." : "Tourne $X$ pour trouver le plus grand."} La plus petite boule qui contient l'image, au trait fin, a pour rayon la norme subordonnée.`);
    F.alt(`Boule unité et son image par une matrice. Allongement dans la direction choisie : ${virg(q)}. Norme subordonnée : ${virg(S)}.`);
  };
};

/* 23.9 : couper en quatre, garder une case, recommencer. */
FIGURES.boitesfig = F => {
  let k = 2; const fr = x => x - Math.floor(x), S = Array.from({ length: 4000 }, (_, n) => [fr((n + 1) * .6180339887), fr((n + 1) * .7548776662)]), cible = [.36, .67]; F.regle(v => `étapes : ${formule(String(v))}`, 0, 5, 1, k, v => { k = v; });
  return () => {
    const h = 290, t = h - 12, x0 = (F.W - t) / 2, X = x => x0 + x * t, Y = y => 6 + (1 - y) * t; let s = `<rect class="s-case" x="${x0}" y="6" width="${t}" height="${t}"/>`, B = [0, 0, 1], L = [], der = -1; const bo = [], ok = (p, b) => p[0] >= b[0] && p[0] <= b[0] + b[2] && p[1] >= b[1] && p[1] <= b[1] + b[2];
    for (let j = 0; j <= k; j++) { if (j) { const c = B[2] / 2; B = [B[0] + (cible[0] >= B[0] + c ? c : 0), B[1] + (cible[1] >= B[1] + c ? c : 0), c]; } bo.push(B); der = S.findIndex((p, n) => n > der && ok(p, B)); L.push(der); }
    bo.slice(1).forEach((b, j) => { s += `<rect class="${j === k - 1 ? "s-plan-g" : "s-case"}" x="${X(b[0]).toFixed(1)}" y="${Y(b[1] + b[2]).toFixed(1)}" width="${(b[2] * t).toFixed(1)}" height="${(b[2] * t).toFixed(1)}"/>`; }); const N = 300; for (let n = 0; n < N; n++) s += rond(X(S[n][0]), Y(S[n][1]), 1.8, "garde"); L.forEach(n => { s += rond(X(S[n][0]), Y(S[n][1]), 4.5, "temoin"); }); F.svg(h, s);
    F.tete(tt23(`case de côté ${formule(k ? T`\frac{1}{${2 ** k}}` : "1")}`) + n16(`${S.filter(p => ok(p, B)).length} termes sur ${formule(mil(4000))}`)); F.phrase(T`On voit les ${N} premiers termes. À chaque étape, on coupe la case en quatre : l'une au moins contient une infinité de termes, et on la garde. On y choisit un terme, de rang plus grand que les précédents : $${L.map(n => n + 1).join("<")}$. Les termes choisis, en rose, sont enfermés dans des cases de plus en plus petites : ils convergent.`);
    F.alt(`Points d'une suite dans un carré, coupé ${k} fois en quatre. Rangs des termes extraits : ${L.map(n => n + 1).join(", ")}.`);
  };
};

/* 23.10 : aller de a à b sans sortir. */
FIGURES.trajetfig = F => {
  let i = 0, t = 35; F.choix(["Une couronne", "Une étoile", "Deux disques"], 0, v => { i = v; }); F.regle(v => formule(`t=${vir(v / 100, 2)}`), 0, 100, 1, t, v => { t = v; });
  return () => {
    const h = 270, R = carte19(F, h / 2, 2, h - 16), u = t / 100; let s = R.cadre(), a, b, g, dehors = false; const et = Array.from({ length: 10 }, (_, k) => { const r = k % 2 ? .7 : 1.8, w = Math.PI / 2 + k * Math.PI / 5; return [r * Math.cos(w), r * Math.sin(w)]; });
    if (i === 0) { s += boule23(R, 1, [0, 0], 1.8, "s-plan-f") + `<circle class="s-trou" cx="${R.X(0).toFixed(1)}" cy="${R.Y(0).toFixed(1)}" r="${(R.u * .8).toFixed(1)}"/>`; a = [-1.3, 0]; b = [1.3, 0]; g = v => [-1.3 * Math.cos(Math.PI * v), 1.3 * Math.sin(Math.PI * v)]; }
    else if (i === 1) { s += poly23(R, et, "s-plan-f", true); a = [et[2][0] * .85, et[2][1] * .85]; b = [et[6][0] * .85, et[6][1] * .85]; g = v => v < .5 ? [a[0] * (1 - 2 * v), a[1] * (1 - 2 * v)] : [b[0] * (2 * v - 1), b[1] * (2 * v - 1)]; }
    else { s += boule23(R, 1, [-1, 0], .8, "s-plan-f") + boule23(R, 1, [1, 0], .8, "s-plan-f"); a = [-1.3, -.2]; b = [1.2, .3]; g = v => [a[0] + v * (b[0] - a[0]), a[1] + v * (b[1] - a[1])]; const p = g(u); dehors = Math.hypot(p[0] + 1, p[1]) > .8 && Math.hypot(p[0] - 1, p[1]) > .8; }
    s += poly23(R, Array.from({ length: 81 }, (_, k) => g(k / 80)), i === 2 ? "s-tiret" : "s-escalier") + rond(...R.p(a), 5, "garde") + rond(...R.p(b), 5, "garde") + rond(...R.p(g(u)), 6, "temoin"); F.svg(h, s); F.etiq(R.X(a[0]), R.Y(a[1]) + 15, "a", "encre", "c"); F.etiq(R.X(b[0]), R.Y(b[1]) + 15, "b", "encre", "c"); if (i === 1) F.etiq(R.X(0), R.Y(0) + 15, "c", "encre", "c");
    F.tete(tt23(i === 2 ? (dehors ? `${formule(T`\gamma(t)`)} est sorti de ${formule("A")}` : `${formule(T`\gamma(t)`)} est dans ${formule("A")}`) : `${formule(T`\gamma(t)`)} reste dans ${formule("A")}`));
    F.phrase([T`Le segment $[a\,;\,b]$ sort de la couronne, mais on peut la contourner : elle est connexe par arcs, sans être convexe.`, T`On voit tous les points de l'étoile depuis son centre $c$. Pour aller de $a$ à $b$, on passe par $c$ : une partie étoilée est connexe par arcs.`, T`Aucun chemin ne convient : la première coordonnée passerait de $-1{,}3$ à $1{,}2$ sans prendre la valeur $0$. Ces deux disques sont les deux composantes de $A$.`][i]);
    F.alt(`Deux points a et b dans ${["une couronne", "une étoile", "une réunion de deux disques"][i]}. ${i === 2 ? "Aucun chemin ne les relie sans sortir." : "Un chemin les relie."}`);
  };
};

/* Problème du chapitre 23 : trois maisons, trois façons de se déplacer. */
FIGURES.rendezvousfig = F => {
  let i = 0, x = 10, y = 20; const P = [[-3, 0], [3, 0], [0, 5]], N = "ABC"; F.choix(["À pied", "En drone", "Au pont roulant"], 0, v => { i = v; }); F.regle(v => formule(`x=${vir(v / 10, 1)}`), -35, 35, 1, x, v => { x = v; }); F.regle(v => formule(`y=${vir(v / 10, 1)}`), -5, 55, 1, y, v => { y = v; });
  return () => {
    const M = [x / 10, y / 10], h = 300, u = Math.min((F.W - 20) / 8, (h - 16) / 7), X = v => F.W / 2 + v * u, Y = v => h / 2 - (v - 2.5) * u, R = { X, Y, p: q => [X(q[0]), Y(q[1])] }, f = m => P.reduce((s, p) => s + val23[i]([m[0] - p[0], m[1] - p[1]]), 0), D = P.map(p => val23[i]([M[0] - p[0], M[1] - p[1]])), T0 = D.reduce((a, b) => a + b, 0); let s = "";
    for (let k = -4; k <= 4; k++) s += ligne(X(k), Y(-1), X(k), Y(6), "s-lien"); for (let k = -1; k <= 6; k++) s += ligne(X(-4), Y(k), X(4), Y(k), "s-lien");
    P.forEach(p => { const m = i === 0 ? [[p[0], p[1]], [M[0], p[1]], M] : i === 1 ? [p, M] : (() => { const dx = M[0] - p[0], dy = M[1] - p[1], d = Math.min(Math.abs(dx), Math.abs(dy)); return [p, [p[0] + Math.sign(dx) * d, p[1] + Math.sign(dy) * d], M]; })(); s += poly23(R, m, "s-courbe"); }); P.forEach(p => { s += rond(...R.p(p), 6, "garde"); }); F.svg(h, s + rond(...R.p(M), 7, "temoin")); P.forEach((p, j) => F.etiq(X(p[0]) + (j === 0 ? -9 : 9), Y(p[1]) + (j === 2 ? -10 : 12), N[j], "encre", j === 0 ? "g" : "d")); F.etiq(X(M[0]) + 9, Y(M[1]) - 12, "M", "algebre");
    F.tete(tt23(`total : ${formule(vir(T0, 2))}`)); const b = [11, 5 + 3 * Math.sqrt(3), 8][i]; F.phrase(T`Distances : $${D.map(d => vir(d, 2)).join("+")}${Math.abs(T0 - +T0.toFixed(2)) < 1e-9 && D.every(d => Math.abs(d - +d.toFixed(2)) < 1e-9) ? "=" : T`\approx`}${vir(T0, 2)}$. ${T0 < b + .012 ? T`Tu ne feras guère mieux : garde ce point pour la suite.` : "Cherche le point $M$ qui rend ce total le plus petit possible."} ${["À pied, on suit les rues : horizontalement, puis verticalement.", "Un drone vole en ligne droite.", "Le chariot d'un pont roulant avance en même temps dans les deux directions : seule compte la plus longue."][i]}`);
    F.alt(`Trois points fixes A, B, C et un point mobile M de coordonnées ${virg(M[0], 1)} et ${virg(M[1], 1)}. Somme des trois distances : ${virg(T0)}.`);
  };
};
