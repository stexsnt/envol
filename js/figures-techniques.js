"use strict";
/* Figures à manipuler du chapitre 4. Même cadre que js/figures.js (poserFigure). */

/* Repère [x0 ; x1] × [y0 ; y1] dans un cadre de hauteur h (décalé de dy). Les courbes sont coupées au bord. */
function repereF(F, h, x0, x1, y0, y1, dy = 0, g = 8, d = 8) {
  const W = F.W, X = x => g + (x - x0) * (W - g - d) / (x1 - x0), Y = y => dy + 8 + (y1 - y) * (h - 16) / (y1 - y0), id = "r" + Math.random().toString(36).slice(2, 8), dans = (v, a, b) => Math.max(a, Math.min(b, v));
  return {
    X, Y, dans: (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1,
    def: `<defs><clipPath id="${id}"><rect x="0" y="${dy + 2}" width="${W}" height="${h - 4}"/></clipPath></defs>`,
    axes: () => ligne(4, Y(0), W - 4, Y(0), "s-axe") + (x0 <= 0 ? ligne(X(0), dy + 4, X(0), dy + h - 4, "s-axe") : ""),
    courbe(f, cl, a = x0, b = x1) { let s = "", leve = true; const n = 220; for (let k = 0; k <= n; k++) { const x = a + (b - a) * k / n, y = f(x); if (!isFinite(y)) { leve = true; continue; } s += `${leve ? "M" : "L"}${X(x).toFixed(1)} ${dans(Y(y), dy - 400, dy + h + 400).toFixed(1)}`; leve = false; } return `<path class="${cl}" clip-path="url(#${id})" d="${s}"/>`; },
    droite: (x, y, m, cl) => `<g clip-path="url(#${id})">${ligne(X(x0), Y(y + m * (x0 - x)), X(x1), Y(y + m * (x1 - x)), cl)}</g>`,
    aire(f, a, b) { const n = 90; let s = `M${X(a).toFixed(1)} ${Y(0).toFixed(1)}`; for (let k = 0; k <= n; k++) { const x = a + (b - a) * k / n; s += `L${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; } return `<path class="s-bande" clip-path="url(#${id})" d="${s}L${X(b).toFixed(1)} ${Y(0).toFixed(1)}Z"/>`; },
    nom(x, y, t, c, cote = "c", ddx = 0, ddy = 0) { F.etiq(dans(X(x) + ddx, 8, W - 8), dans(Y(y) + ddy, dy + 10, dy + h - 10), t, c, cote); }
  };
}
const vir = (v, k = 2) => dec(v, k).replace(/(\{,\}\d*?)0+$/, "$1").replace(/\{,\}$/, "").replace(/^-0$/, "0");      // 1{,}50 → 1{,}5

/* 4.1 : quatre transformations d'une même courbe. */
FIGURES.transformations = F => {
  let i = 0, a = 1.5; const f = x => 2 / (1 + (x - 1) ** 2);
  const C = [[T`$f(x+a)$`, x => f(x + a), T`f(x+a)`], [T`$f(ax)$`, x => f(a * x), T`f(ax)`], [T`$f(-x)$`, x => f(-x), T`f(-x)`], [T`$f(|x|)$`, x => f(Math.abs(x)), T`f(|x|)`]];
  F.choix(C.map(c => c[0]), 0, k => { i = k; }); const r = F.regle(v => formule(`a=${vir(v, 1)}`), -3, 3, .5, a, v => { a = v; });
  return () => {
    r.parentNode.style.display = i < 2 ? "" : "none";
    const h = 250, p = repereF(F, h, -5, 5, -.6, 2.6);
    F.svg(h, p.def + p.axes() + p.courbe(f, "s-courbe") + p.courbe(C[i][1], "s-escalier"));
    F.tete(`<span style="color:var(--analyse)">${formule(T`y=f(x)`)}</span><span class="n">${formule("y=" + C[i][2])}</span>`);
    F.phrase([a === 0 ? T`$a=0$ : les deux courbes sont confondues.` : T`Translation de $${vir(Math.abs(a), 1)}$ vers la ${a > 0 ? "gauche" : "droite"}. ${a > 0 ? T`Le sens surprend : pour lire la même valeur, $x$ doit être plus petit.` : T`Pour lire la même valeur, $x$ doit être plus grand.`}`,
      a === 0 ? T`$f(0x)=f(0)$ : la fonction est constante.` : a === 1 ? T`$a=1$ : les deux courbes sont confondues.` : T`Chaque point garde sa hauteur, et son abscisse est divisée par $${vir(a, 1)}$. ${Math.abs(a) > 1 ? "La courbe est resserrée" : Math.abs(a) === 1 ? "La courbe garde sa largeur" : "La courbe est étirée"}${a < 0 ? ", et retournée." : "."}`,
      T`Symétrie par rapport à l'axe des ordonnées. $f$ est paire quand les deux courbes sont confondues : ce n'est pas le cas ici.`, T`On garde la partie droite de la courbe de $f$ et on la recopie à gauche : la fonction obtenue est toujours paire.`][i]);
    F.alt(`Courbe d'une fonction f en cloche, centrée en 1, et courbe transformée : ${["translation", "changement d'échelle horizontal", "symétrie par rapport à l'axe des ordonnées", "partie droite recopiée à gauche"][i]}.`);
  };
};

/* 4.2 : la famille des puissances. */
FIGURES.puissance = F => {
  let a = .5; F.regle(v => formule(T`\alpha=${vir(v)}`), -2, 3, .25, a, v => { a = v; });
  return () => {
    const h = 290, p = repereF(F, h, 0, 3.2, 0, 3.2, 0, 14, 10), f = x => a > 0 && x === 0 ? 0 : x ** a;
    F.svg(h, p.def + ligne(p.X(0), p.Y(0), p.X(3.2), p.Y(0), "s-axe") + ligne(p.X(0), 4, p.X(0), h - 4, "s-axe") + p.droite(1, 1, a, "s-tiret") + p.courbe(f, "s-escalier", .004, 3.2) + rond(p.X(1), p.Y(1), 6, "garde"));
    p.nom(1, 1, "(1\\,;\\,1)", "analyse", a > .9 ? "d" : "c", a > .9 ? 12 : 0, a > .9 ? 12 : -19); F.tete(formule(T`y=x^{${vir(a)}}`) + `<span class="n">${formule(T`f'(1)=${vir(a)}`)}</span>`);
    F.phrase(a === 0 ? T`$x^0=1$ : la fonction est constante.` : a < 0 ? T`$\alpha<0$ : la fonction décroît, tend vers $+\infty$ en $0$ et vers $0$ en $+\infty$.` : a < 1 ? T`$0<\alpha<1$ : la fonction croît, de moins en moins vite. En $0$, la tangente est verticale, comme pour la racine carrée.` : a === 1 ? T`$\alpha=1$ : c'est la droite d'équation $y=x$, qui sépare les deux familles.` : T`$\alpha>1$ : la fonction croît, de plus en plus vite. Sur $]0\,;\,1[$, elle est sous la droite $y=x$.`);
    F.alt(`Courbe de x puissance ${virg(a)} et sa tangente au point de coordonnées 1 et 1, de pente ${virg(a)}.`);
  };
};

/* 4.3 : une fonction, sa réciproque, des pentes inverses. */
FIGURES.reciproque = F => {
  let i = 0, k = 30; const P = Math.PI / 2;
  const L = [{ n: "\\tan", r: "\\arctan", f: Math.tan, g: Math.atan, d: x => 1 + Math.tan(x) ** 2, a: -P, b: P, t: k => k / 100 * 1.25 }, { n: "\\sin", r: "\\arcsin", f: Math.sin, g: Math.asin, d: Math.cos, a: -P, b: P, t: k => k / 100 * P }, { n: "\\cos", r: "\\arccos", f: Math.cos, g: Math.acos, d: x => -Math.sin(x), a: 0, b: Math.PI, t: k => P + k / 100 * P }];
  F.choix(L.map(l => `$${l.r}$`), 0, j => { i = j; }); const r = F.regle(() => { const l = L[i]; return formule(T`x\approx${dec(l.t(k))}`); }, -100, 100, 5, k, v => { k = v; r.parentNode.querySelector("span").innerHTML = formule(T`x\approx${dec(L[i].t(v))}`); });
  return () => {
    r.parentNode.querySelector("span").innerHTML = formule(T`x\approx${dec(L[i].t(k))}`);
    const l = L[i], W = F.W, h = 330, u = Math.min((h - 16) / 6.6, (W - 16) / 6.6), lx = (W - 16) / u / 2, cx = i === 2 ? 1 : 0, p = repereF(F, h, cx - lx, cx + lx, cx - 3.3, cx + 3.3), x = l.t(k), y = l.f(x), m = l.d(x), plate = Math.abs(m) < 1e-9;
    F.svg(h, p.def + p.axes() + p.droite(0, 0, 1, "s-lien") + p.courbe(l.f, "s-courbe", l.a + (i ? 0 : .02), l.b - (i ? 0 : .02)) + p.courbe(l.g, "s-escalier", i ? -1 : cx - lx, i ? 1 : cx + lx) + p.droite(x, y, m, "s-tiret") + (plate ? `<g>${ligne(p.X(y), 8, p.X(y), h - 8, "s-seuil")}</g>` : p.droite(y, x, 1 / m, "s-seuil")) + ligne(p.X(x), p.Y(y), p.X(y), p.Y(x), "s-lien") + rond(p.X(x), p.Y(y), 6, "garde") + rond(p.X(y), p.Y(x), 6, "temoin"));
    F.tete(`<span style="color:var(--analyse)">${formule(T`y=${l.n} x`)}</span><span class="n">${formule(T`y=${l.r} x`)}</span>`);
    F.phrase(plate ? T`La tangente bleue est horizontale. Sa symétrique est verticale : $${l.r}$ n'est pas dérivable en ce point.` : T`Les deux points sont symétriques par rapport à la droite $y=x$. Les pentes des tangentes sont environ $${dec(m)}$ et $${dec(1 / m)}$ : leur produit vaut $1$.`);
    F.alt(`Courbes de ${l.n.slice(1)}, restreinte à un intervalle, et de ${l.r.slice(1)}, symétriques par rapport à la droite d'équation y = x, avec deux tangentes de pentes inverses.`);
  };
};

/* 4.4 : ch et sh entre deux exponentielles, puis le point (ch t, sh t). */
FIGURES.hyperbolique = F => {
  let i = 0, t = 1; F.choix(["Les deux courbes", "Le point (ch t, sh t)"], 0, k => { i = k; }); F.regle(v => formule(`${i ? "t" : "x"}=${vir(v, 1)}`), -2, 2, .1, t, v => { t = v; });
  return () => {
    const h = 310, c = Math.cosh(t), s = Math.sinh(t), rang = F.reglages.querySelector(".fig-regle span"); rang.innerHTML = formule(`${i ? "t" : "x"}=${vir(t, 1)}`);
    if (!i) {
      const p = repereF(F, h, -2.5, 2.5, -4, 4.4); F.svg(h, p.def + p.axes() + p.courbe(x => Math.exp(x) / 2, "s-tiret") + p.courbe(Math.cosh, "s-courbe") + p.courbe(Math.sinh, "s-escalier") + ligne(p.X(t), p.Y(s), p.X(t), p.Y(c), "s-seg") + rond(p.X(t), p.Y(c), 6, "garde") + rond(p.X(t), p.Y(s), 6, "temoin"));
      p.nom(-1.7, Math.cosh(1.7), CHF, "analyse", "d", 10, -6); p.nom(-1.7, Math.sinh(-1.7), SHF, "algebre", "g", -10, 0); p.nom(-2, 0, T`\frac{e^x}{2}`, "analyse", "c", 0, -26);
      F.phrase(T`L'écart entre les deux courbes est $${CHF}(x)-${SHF}(x)=e^{-x}\approx${dec(Math.exp(-t))}$. Vers la droite, il tend vers $0$ : les deux courbes se rapprochent de celle de $\frac{e^x}{2}$, en pointillé.`); F.alt(`Courbes de ch et de sh. En x = ${virg(t, 1)}, ch vaut environ ${virg(c)} et sh environ ${virg(s)}.`);
    } else {
      const u = Math.min(38, (F.W - 40) / 8.4), lx = (F.W - 16) / u, p = repereF(F, h, 3 - lx / 2 - 1, 3 + lx / 2 - 1, -(h - 16) / u / 2, (h - 16) / u / 2);
      F.svg(h, p.def + p.axes() + p.droite(0, 0, 1, "s-tiret") + p.droite(0, 0, -1, "s-tiret") + `<circle class="s-lien" cx="${p.X(0)}" cy="${p.Y(0)}" r="${u}"/>` + `<path class="s-courbe" d="${entre(0, 80).map(k => { const v = -2.3 + k * 4.6 / 80; return `${k ? "L" : "M"}${p.X(Math.cosh(v)).toFixed(1)} ${p.Y(Math.sinh(v)).toFixed(1)}`; }).join("")}"/>` + ligne(p.X(c), p.Y(0), p.X(c), p.Y(s), "s-seuil") + ligne(p.X(0), p.Y(0), p.X(c), p.Y(0), "s-lim") + rond(p.X(c), p.Y(s), 7, "temoin"));
      p.nom(c, s, "M", "algebre", "d", 11, s >= 0 ? 6 : -6);
      F.phrase(T`$x^2-y^2=${CHF}^2(t)-${SHF}^2(t)=1$ : le point $M$ parcourt une branche d'hyperbole, d'où le nom de ces fonctions. Avec $\cos$ et $\sin$, il parcourrait le cercle.`); F.alt(`Branche d'hyperbole parcourue par le point de coordonnées ch t et sh t, pour t = ${virg(t, 1)}.`);
    }
    F.tete(`<span style="color:var(--analyse)">${formule(T`${CHF}(${vir(t, 1)})\approx${dec(c)}`)}</span><span class="n">${formule(T`${SHF}(${vir(t, 1)})\approx${dec(s)}`)}</span>`);
  };
};

/* 4.5 : l'aire de x0 à x, et la primitive qui s'annule en x0. */
FIGURES.primitive = F => {
  let a = 0, x = 2; const f = t => 1.4 * Math.cos(t) + .3, G = t => 1.4 * Math.sin(t) + .3 * t;
  F.regle(v => formule(`x_0=${vir(v, 1)}`), -3, 3, .5, a, v => { a = v; }); F.regle(v => formule(`x=${vir(v, 1)}`), -4, 5, .1, x, v => { x = v; });
  return () => {
    const h1 = 150, h2 = 200, p = repereF(F, h1, -4.2, 5.2, -1.5, 2), q = repereF(F, h2, -4.2, 5.2, -4.2, 4.2, h1 + 6), v = G(x) - G(a);
    F.svg(h1 + h2 + 6, p.def + q.def + p.aire(f, Math.min(a, x), Math.max(a, x)) + p.axes() + p.courbe(f, "s-courbe") + ligne(p.X(a), p.Y(0) - 7, p.X(a), p.Y(0) + 7, "s-seuil") + q.axes() + [-2.4, -1.2, 1.2, 2.4].map(c => q.courbe(t => G(t) - G(a) + c, "s-lien")).join("") + q.courbe(t => G(t) - G(a), "s-escalier") + ligne(p.X(x), p.Y(0), q.X(x), q.Y(v), "s-tiret") + rond(q.X(a), q.Y(0), 5) + rond(q.X(x), q.Y(v), 7, "temoin"));
    p.nom(1.1, f(1.1), "f", "analyse", "d", 9, -9); p.nom(a, 0, "x_0", "algebre", "c", 0, 19); { const pl = f(x) > 0 === x < 3.6; q.nom(x, v, "F(x)", "algebre", x > 3.6 ? "g" : "d", x > 3.6 ? -13 : 13, pl === (x < 3.6) ? 15 : -15); }
    F.tete(formule(T`F(x)=\int_{${vir(a, 1)}}^{x}f(t)\,\mathrm{d}t`) + `<span class="n">${formule(T`F(${vir(x, 1)})\approx${dec(v)}`)}</span>`);
    F.phrase(x === a ? T`$x=x_0$ : l'aire est nulle, $F(x_0)=0$.` : T`En haut, l'aire algébrique entre $x_0$ et $x$${x < a ? T` (comptée avec un signe moins, car $x<x_0$)` : ""}. En bas, $F(x)$. Change $x_0$ : la courbe glisse verticalement d'une primitive à une autre, sans se déformer.`);
    F.alt(`En haut, la courbe de f et l'aire entre ${virg(a, 1)} et ${virg(x, 1)}. En bas, la primitive qui s'annule en ${virg(a, 1)}, et d'autres primitives, décalées verticalement.`);
  };
};

/* 4.6 : des pas égaux en t donnent des pas inégaux en x = t². */
FIGURES.changement = F => {
  let n = 8, k = 6; const f = x => 3 / (1 + x);
  const r2 = () => { if (k > n) k = n; const e = F.reglages.querySelectorAll("input")[1]; if (e) { e.max = n; e.value = k; e.parentNode.querySelector("span").innerHTML = formule(T`\text{pas n° }${k}`); } };
  F.regle(v => formule(`n=${v}`), 4, 16, 1, n, v => { n = v; r2(); }); F.regle(v => formule(T`\text{pas n° }${v}`), 1, 8, 1, k, v => { k = v; });
  return () => {
    r2(); const W = F.W, h1 = 74, h = 300, Xt = t => 14 + t * (W - 28) / 2, Xx = x => 14 + x * (W - 28) / 4, Y = y => h - 26 - y * (h - 26 - h1 - 46) / 3, y0 = Y(0), dt = 2 / n; let s = ligne(6, 34, W - 6, 34, "s-axe") + ligne(6, y0, W - 6, y0, "s-axe");
    for (let j = 0; j < n; j++) { const a = j * dt, b = a + dt, m = (a + b) / 2, c = j === k - 1; s += `<rect class="${c ? "s-zone" : "s-bande"}" x="${Xx(a * a).toFixed(1)}" y="${Y(f(m * m)).toFixed(1)}" width="${(Xx(b * b) - Xx(a * a)).toFixed(1)}" height="${(y0 - Y(f(m * m))).toFixed(1)}"/>`; }
    for (let j = 0; j <= n; j++) { const a = j * dt, c = j === k || j === k - 1; s += ligne(Xt(a), 28, Xt(a), 40, "s-axe") + ligne(Xt(a), 40, Xx(a * a), y0, c ? "s-seuil" : "s-lien"); }
    let d = ""; for (let j = 0; j <= 160; j++) d += `${j ? "L" : "M"}${Xx(j / 40).toFixed(1)} ${Y(f(j / 40)).toFixed(1)}`;
    F.svg(h, s + `<path class="s-courbe" d="${d}"/>` + ligne(Xt((k - 1) * dt), 34, Xt(k * dt), 34, "s-epais s-dep") + ligne(Xx(((k - 1) * dt) ** 2), y0, Xx((k * dt) ** 2), y0, "s-epais s-dep"));
    F.etiq(14, 13, "t", "encre2"); F.etiq(W - 14, 13, "2", "encre2", "g"); F.etiq(14, h - 9, "x", "encre2"); F.etiq(W - 14, h - 9, "4", "encre2", "g");
    const t = (k - .5) * dt; F.tete(formule(T`x=t^2,\ \mathrm{d}x=2t\,\mathrm{d}t`) + `<span class="n">${formule(T`\frac{\Delta x}{\Delta t}=${vir(2 * t, 3)}`)}</span>`);
    F.phrase(T`En haut, $${n}$ pas égaux en $t$. En bas, les pas correspondants en $x$ : ils s'allongent. Au milieu du pas n° $${k}$, $t=${vir(t, 3)}$, et le pas est multiplié par $2t$. Oublier $\varphi'(t)$, c'est compter tous les rectangles avec la même largeur.`);
    F.alt(`Correspondance entre ${n} pas égaux de la variable t, de 0 à 2, et les pas inégaux de x égal à t au carré, de 0 à 4, sous une courbe.`);
  };
};

/* 4.7 : champ de pentes, une solution par condition initiale. */
FIGURES.cauchy = F => {
  let i = 0, y0 = 2; const E = [[T`y'+y=1`, (x, y) => 1 - y, (x, c) => 1 + (c - 1) * Math.exp(-x), T`Toutes les solutions tendent vers $1$, la solution constante.`], [T`y'+y=x`, (x, y) => x - y, (x, c) => x - 1 + (c + 1) * Math.exp(-x), T`Toutes les solutions se rapprochent de $x\mapsto x-1$, qui est solution.`], [T`y'+xy=0`, (x, y) => -x * y, (x, c) => c * Math.exp(-x * x / 2), T`Équation homogène : les solutions sont proportionnelles, $x\mapsto\lambda e^{-\frac{x^2}{2}}$.`]];
  F.choix(E.map(e => `$${e[0]}$`), 0, k => { i = k; }); F.regle(v => formule(`y(0)=${vir(v, 2)}`), -3, 3, .25, y0, v => { y0 = v; });
  return () => {
    const h = 300, p = repereF(F, h, -1.4, 4.6, -3.2, 3.2), [n, pente, sol, dit] = E[i], nx = F.W < 480 ? 13 : 22, ny = 11; let s = "";
    for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) { const x = -1.4 + 6 * (a + .5) / nx, y = -3.2 + 6.4 * (b + .5) / ny, m = pente(x, y) * (p.Y(0) - p.Y(1)) / (p.X(1) - p.X(0)), l = 8 / Math.hypot(1, m); s += ligne(p.X(x) - l, p.Y(y) + l * m, p.X(x) + l, p.Y(y) - l * m, "s-champ"); }
    F.svg(h, p.def + s + p.axes() + [-3, -2, -1, 0, 1, 2, 3].filter(c => c !== y0).map(c => p.courbe(x => sol(x, c), "s-lien")).join("") + p.courbe(x => sol(x, y0), "s-escalier") + rond(p.X(0), p.Y(y0), 7, "temoin"));
    F.tete(formule(n) + `<span class="n">${formule(`y(0)=${vir(y0, 2)}`)}</span>`); F.phrase(T`Chaque petit trait montre la pente imposée en ce point. Par le point choisi passe une solution et une seule. ${dit}`);
    F.alt(`Champ de pentes d'une équation différentielle et la solution qui vaut ${virg(y0)} en 0, avec quelques autres solutions qui ne la coupent pas.`);
  };
};

/* 4.8 : le trinôme décide du régime ; ses racines se déplacent dans le plan complexe. */
FIGURES.oscillateur = F => {
  let k = .2; F.regle(v => formule(`a=${vir(2 * v, 1)}`), 0, 2, .05, k, v => { k = v; });
  return () => {
    const large = F.W >= 520, h1 = 210, h2 = large ? 210 : 170, w1 = large ? Math.round(F.W * .64) : F.W, H = large ? h1 : h1 + h2 + 4, d = k * k - 1;
    const y = t => Math.abs(d) < 1e-9 ? (1 + t) * Math.exp(-t) : d < 0 ? (b => Math.exp(-k * t) * (Math.cos(b * t) + k / b * Math.sin(b * t)))(Math.sqrt(-d)) : (r => { const p = -k + r, q = -k - r; return (p * Math.exp(q * t) - q * Math.exp(p * t)) / (p - q); })(Math.sqrt(d));
    const p = repereF({ W: w1, etiq: F.etiq }, h1, 0, 26, -1.15, 1.15), ox = large ? w1 + (F.W - w1) * .72 : F.W * .72, oy = large ? h1 / 2 : h1 + 4 + h2 / 2, u = Math.min(large ? (F.W - w1) * .72 / 4.2 : F.W * .72 / 4.2, h2 / 2.9), X = x => ox + u * x, Y = z => oy - u * z;
    const R = d < 0 ? [[-k, Math.sqrt(-d)], [-k, -Math.sqrt(-d)]] : [[-k + Math.sqrt(d), 0], [-k - Math.sqrt(d), 0]];
    F.svg(H, p.def + ligne(4, p.Y(0), w1 - 4, p.Y(0), "s-axe") + ligne(p.X(0), 4, p.X(0), h1 - 4, "s-axe") + (d < 0 && k ? p.courbe(t => Math.exp(-k * t) / Math.sqrt(-d), "s-tiret") + p.courbe(t => -Math.exp(-k * t) / Math.sqrt(-d), "s-tiret") : "") + p.courbe(y, "s-escalier") + rond(p.X(0), p.Y(1), 5, "temoin")
      + ligne(X(-4.05), oy, Math.min(F.W - 4, X(1.4)), oy, "s-axe") + ligne(ox, oy - h2 / 2 + 6, ox, oy + h2 / 2 - 6, "s-axe") + `<circle class="s-lien" cx="${ox}" cy="${oy}" r="${u}"/>` + R.map(r => rond(X(r[0]), Y(r[1]), 7, "garde")).join(""));
    F.etiq(ox + 6, oy - h2 / 2 + 12, "i", "encre2"); F.etiq(X(1) + 7, oy + 13, "1", "encre2"); F.etiq(w1 - 12, p.Y(0) + 14, "x", "encre2", "g");
    F.tete(formule(k === 0 ? "y''+y=0" : `y''+${k === .5 ? "" : vir(2 * k, 1)}y'+y=0`) + `<span class="n">${formule(Math.abs(d) < 1e-9 ? T`\Delta=0` : d < 0 ? T`\Delta<0` : T`\Delta>0`)}</span>`);
    F.phrase((k === 0 ? T`Racines $\pm i$ : aucun frottement, l'oscillation dure toujours.` : Math.abs(d) < 1e-9 ? T`Racine double $-1$ : c'est ici que le système revient le plus vite au repos sans osciller.` : d < 0 ? T`Racines complexes : la partie réelle, $-${vir(k)}$, donne l'amortissement entre les deux courbes en pointillé ; la partie imaginaire donne le rythme.` : T`Deux racines réelles négatives : plus d'oscillation. Plus $a$ augmente, plus la grande racine se rapproche de $0$, et plus le retour est lent.`) + T` Les racines sont dessinées dans le plan complexe.`);
    F.alt(`Solution de y seconde plus ${virg(2 * k, 1)} y prime plus y égale 0, avec y(0) = 1 et y prime (0) = 0, et racines de l'équation caractéristique dans le plan complexe.`);
  };
};
