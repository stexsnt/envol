"use strict";
/* Figures à manipuler du chapitre 11. Même cadre que js/figures.js (poserFigure). Réutilise avecMoins (figures-arithmetique.js), repereF, vir
   (figures-techniques.js), caseMat (figures-matrices.js) et, des exercices, DL, dP, dT, dQ, dA. */

/* Nombre court : 0{,}0123, 1{,}5\times10^{6}. */
const sci = v => { if (v === 0) return "0"; const a = Math.abs(v); if (a >= 1e-3 && a < 1e5) return vir(v, a >= 100 ? 0 : a >= 1 ? 2 : 4); let k = Math.floor(Math.log10(a)), m = Math.round(v / 10 ** k * 10) / 10; if (Math.abs(m) >= 10) { m /= 10; k++; } return (m === 1 ? "" : m === -1 ? "-" : vir(m, 1) + T`\times`) + `10^{${k}}`; };
const VERS0 = [1, .5, .2, .1, .05, .01, .001], VERSINF = [5, 10, 20, 50, 100, 1000, 1e6];

/* 11.1 : on s'approche du point. Le quotient tend-il vers 0 ? */
FIGURES.petito = F => {
  let i = 0, z = 0; const L = [[T`x^2`, "x", x => x * x, x => x, 0], [T`\ln x`, T`\sqrt x`, x => Math.log(x), x => Math.sqrt(x), 1], [T`x`, T`\sqrt x`, x => x, x => Math.sqrt(x), 0], ["2x", "x", x => 2 * x, x => x, 0], [T`x\ln x`, "x^2", x => x * Math.log(x), x => x * x, 1]];
  F.choix(L.map(l => `$${l[0]}$ et $${l[1]}$`), 0, v => { i = v; }); F.regle(v => `s'approcher : étape ${v}`, 0, 6, 1, z, v => { z = v; });
  return () => {
    const [f, g, u, v, inf] = L[i], X = (inf ? VERSINF : VERS0)[z], M = Math.max(Math.abs(u(X)), Math.abs(v(X))), h = 230, p = repereF(F, h, 0, 1, -.12, 1.08), q = u(X) / v(X), c = w => t => t === 0 && inf ? NaN : w(t * X) / M;
    F.svg(h, p.def + p.axes() + p.courbe(c(v), "s-escalier", inf ? .002 : 0, 1) + p.courbe(c(u), "s-courbe", inf ? .002 : 0, 1) + rond(p.X(1), p.Y(u(X) / M), 5.5, "garde") + rond(p.X(1), p.Y(v(X) / M), 5.5, "temoin"));
    F.tete(`<span style="color:var(--analyse)">${formule("f(x)=" + f)}</span><span style="color:var(--algebre)">${formule("g(x)=" + g)}</span><span class="n">${formule(T`\frac{f(x)}{g(x)}${i === 3 ? "=" : T`\approx`}${sci(q)}`)}</span>`);
    F.phrase(T`Fenêtre : de $0$ à $x=${sci(X)}$. ` + (i === 3 ? T`Le quotient reste égal à $2$ : $f$ est dominée par $g$, mais pas négligeable.` : z < 2 ? T`Les deux fonctions tendent vers ${inf ? T`$+\infty$` : "$0$"}. Approche-toi ${inf ? T`de $+\infty$` : "de $0$"} : le dessin est agrandi à chaque étape.` : T`$f$ s'écrase devant $g$, et le quotient tend vers $0$ : $f(x)=o(g(x))$.`));
    F.alt(`Courbes de f et de g jusqu'à x égal à ${X}. Le quotient vaut environ ${q.toPrecision(3).replace(".", ",")}.`);
  };
};

/* 11.2 : le quotient tend vers 1, la différence fait ce qu'elle veut. */
FIGURES.equivalentfig = F => {
  let i = 0, z = 0; const L = [[T`\sin x`, "x", x => Math.sin(x), x => x, 0], ["x^2+10x", "x^2", x => x * x + 10 * x, x => x * x, 1], ["e^x-1", "x", x => Math.exp(x) - 1, x => x, 0], [T`x+\sqrt x`, "x", x => x + Math.sqrt(x), x => x, 1]];
  F.choix(L.map(l => `$${l[0]}$`), 0, v => { i = v; }); F.regle(v => `s'approcher : étape ${v}`, 0, 6, 1, z, v => { z = v; });
  return () => {
    const [f, g, u, v, inf] = L[i], X = (inf ? VERSINF : [2.5, 1.5, 1, .5, .2, .1, .01])[z], M = Math.max(u(X), v(X)), h = 240, p = repereF(F, h, inf ? 0 : -1, 1, inf ? -.05 : -1.1, 1.1), q = u(X) / v(X), d = u(X) - v(X);
    F.svg(h, p.def + p.axes() + p.courbe(t => v(t * X) / M, "s-escalier") + p.courbe(t => u(t * X) / M, "s-courbe") + rond(p.X(1), p.Y(u(X) / M), 5.5, "garde") + rond(p.X(1), p.Y(v(X) / M), 5.5, "temoin"));
    F.tete(`<span style="color:var(--analyse)">${formule("f(x)=" + f)}</span><span style="color:var(--algebre)">${formule("g(x)=" + g)}</span><span class="n">${formule(T`\frac{f(x)}{g(x)}\approx${vir(q, 4)}`)}</span><span>${formule(T`f(x)-g(x)\approx${sci(d)}`)}</span>`);
    F.phrase(T`Bord droit : $x=${sci(X)}$. ` + (z < 2 ? "Regarde le quotient et la différence, puis approche-toi." : inf ? T`Le quotient tend vers $1$ : $f\sim g$. Et pourtant, la différence tend vers $+\infty$ : elle est seulement négligeable devant $g$.` : T`Le quotient tend vers $1$, et les deux courbes se confondent : $f\sim g$. Ici, la différence tend aussi vers $0$, plus vite que $x$.`));
    F.alt(`Courbes de f et de g jusqu'à x égal à ${X}. Quotient environ ${virg(q, 4)}, différence environ ${d.toPrecision(3).replace(".", ",")}.`);
  };
};

/* 11.3 : une fonction et ses polynômes. */
FIGURES.dlfig = F => {
  let i = 0, n = 1; const L = [["e^x", DL.exp(8), Math.exp, [-3, 3, -1, 6]], [T`\cos x`, DL.cos(8), Math.cos, [-6, 6, -2, 2]], [T`\ln(1+x)`, DL.ln(8), x => x > -1 ? Math.log(1 + x) : NaN, [-1.4, 2.4, -3, 2.5]], [T`\frac{1}{1-x}`, DL.geo(8), x => x < 1 ? 1 / (1 - x) : NaN, [-1.8, 1.6, -2, 6]]];
  F.choix(L.map(l => `$${l[0]}$`), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 0, 8, 1, n, v => { n = v; });
  return () => {
    const [t, A, f, [a, b, c, d]] = L[i], B = A.slice(0, n + 1), P = x => B.reduce((s, q, k) => s + q.n / q.d * x ** k, 0), h = 270, p = repereF(F, h, a, b, c, d), e = x => Math.abs(f(x) - P(x));
    F.svg(h, p.def + p.axes() + p.courbe(f, "s-courbe") + p.courbe(P, "s-escalier") + rond(p.X(0), p.Y(f(0)), 5.5, "temoin"));
    F.tete(`<span style="color:var(--analyse)">${formule("f(x)=" + t)}</span><span class="n">${formule(dT(B.slice(0, 5)) + (n > 4 ? T`+\cdots` : ""))}</span>`);
    F.phrase(T`Ordre $${n}$. En $x=0{,}5$, l'écart vaut environ $${sci(e(.5))}$ ; en $x=0{,}1$, environ $${sci(e(.1))}$. ` + (n < 2 ? T`Augmente $n$ : le polynôme colle à la courbe de plus en plus loin.` : i > 1 ? T`Près de $0$, c'est excellent. Au-delà de $1$, augmenter $n$ n'arrange rien : un DL ne parle que du voisinage de $0$.` : T`Près de $0$, l'écart est minuscule devant $x^{${n}}$ : c'est le sens du $o(x^{${n}})$.`));
    F.alt(`Courbe de f et polynôme d'ordre ${n}. Écart en 0,5 : environ ${e(.5).toPrecision(2).replace(".", ",")}.`);
  };
};

/* 11.4 : les coefficients des développements usuels, en bâtons. */
FIGURES.usuelsfig = F => {
  let i = 0; const N = 6, L = [["e^x", DL.exp(N), T`Des factorielles, tous les signes sont positifs. $\mathrm{ch}$ garde les rangs pairs, $\mathrm{sh}$ les rangs impairs.`], [T`\cos x`, DL.cos(N), T`Fonction paire : un rang sur deux. Les coefficients sont ceux de $\mathrm{ch}$, avec des signes qui alternent.`], [T`\sin x`, DL.sin(N), T`Fonction impaire : les rangs impairs, avec des signes qui alternent.`], [T`\ln(1+x)`, DL.ln(N), T`Pas de factorielle : les dénominateurs sont $1$, $2$, $3$… et les coefficients diminuent bien plus lentement que ceux de l'exponentielle.`], [T`\arctan x`, DL.arctan(N), T`Impaire comme le sinus, mais sans factorielle : $1$, $\frac13$, $\frac15$.`], [T`\sqrt{1+x}`, DL.puis(N, Q(1, 2)), T`$\alpha=\frac12$ : les signes alternent à partir du rang $1$.`]];
  F.choix(L.map(l => `$${l[0]}$`), 0, v => { i = v; });
  return () => {
    const [t, A, dit] = L[i], h = 250, w = (F.W - 12) / (N + 1), X = k => 6 + k * w + w / 2, Y = v => 118 - v * 82; let s = ligne(4, Y(0), F.W - 4, Y(0), "s-axe");
    A.forEach((q, k) => { const v = q.n / q.d; if (v) s += `<rect class="s-case ${v > 0 ? "paye" : "sel"}" x="${(X(k) - w * .32).toFixed(1)}" y="${Math.min(Y(0), Y(v)).toFixed(1)}" width="${(w * .64).toFixed(1)}" height="${Math.max(1.5, Math.abs(Y(v) - Y(0))).toFixed(1)}"/>`; else s += rond(X(k), Y(0), 3, "pale"); });
    F.svg(h, s); A.forEach((q, k) => { F.etiq(X(k), 238, String(k), "encre2", "c"); if (q.n) F.etiq(X(k), q.n > 0 ? Y(q.n / q.d) - 17 : Y(q.n / q.d) + 18, texQ(q), "encre", "c"); });
    F.tete(`<span style="color:var(--analyse)">${formule(t)}</span><span class="n">${formule(dT(A.slice(0, 4)) + T`+\cdots`)}</span>`); F.phrase(T`Chaque bâton est le coefficient de $x^k$, avec $k$ en bas. ` + dit);
    F.alt(`Coefficients du développement, du rang 0 au rang ${N} : ${A.map(q => q.d === 1 ? avecMoins(q.n) : avecMoins(q.n) + "/" + q.d).join(", ")}.`);
  };
};

/* 11.5 : le tableau d'un produit, coupé à l'ordre n. */
FIGURES.produitdl = F => {
  let i = 0, n = 2, k = 2; const L = [["e^x", T`\frac{1}{1-x}`, DL.exp(4), DL.geo(4)], [T`\sin x`, T`\cos x`, DL.sin(4), DL.cos(4)], ["e^x", T`\cos x`, DL.exp(4), DL.cos(4)]];
  F.choix(L.map(l => `$${l[0]}$ et $${l[1]}$`), 0, v => { i = v; }); F.regle(v => `ordre ${formule("n=" + v)}`, 0, 4, 1, n, v => { n = v; }); F.regle(v => `terme en ${formule(v ? dX(v) : "1")}`, 0, 4, 1, k, v => { k = v; });
  return () => {
    const [f, g, A, B] = L[i], c = Math.min(66, (F.W - 42) / 5), h = 38, x0 = 38 + (F.W - 42 - 5 * c) / 2, y0 = 30, fr = q => q.d === 1 ? avecMoins(q.n) : avecMoins(q.n) + "/" + q.d, M = A.map(a => B.map(b => qMul(a, b))), P = dP(A, B);
    F.svg(5 * h + y0 + 4, caseMat(M, x0, y0, c, h, (a, b) => a + b > n ? "" : a + b === k ? "sel" : "paye", (q, a, b) => a + b > n ? "·" : fr(q)));
    for (let j = 0; j < 5; j++) { F.etiq(x0 + j * c + c / 2, 14, dX(j) || "1", "encre2", "c"); F.etiq(x0 - 6, y0 + j * h + h / 2, dX(j) || "1", "encre2", "g"); }
    F.tete(formule("f(x)=" + f) + formule("g(x)=" + g) + `<span class="n">${formule("f(x)g(x)=" + dTO(P.slice(0, n + 1)))}</span>`);
    F.phrase(k > n ? T`Le terme en $${dX(k)}$ dépasse l'ordre $${n}$ : il est déjà dans le $o$, on ne le calcule pas.` : T`Les cases dorées donnent $${dX(k) || "1"}$ : leur somme est $${texQ(P[k])}$. Les cases marquées d'un point dépassent l'ordre $${n}$ : elles sont déjà dans le $o(${dX(n) || "1"})$.`);
    F.alt(`Tableau des produits des coefficients. À l'ordre ${n}, le coefficient du terme de degré ${k} est ${k > n ? "sans objet" : fr(P[k])}.`);
  };
};

/* 11.6 : la courbe et sa tangente, selon le premier terme qui reste. */
FIGURES.tangentedl = F => {
  let p = 2, c = 1, m = 1;
  F.regle(v => formule(`p=${v}`), 2, 5, 1, p, v => { p = v; }); F.regle(v => formule(`a_p=${v}`), -2, 2, 1, c, v => { c = v; }); F.choix(["Tangente oblique", "Tangente horizontale"], 0, v => { m = v ? 0 : 1; });
  return () => {
    const f = x => .5 * m * x + c * .6 * x ** p, h = 250, r = repereF(F, h, -1.6, 1.6, -1.5, 1.5);
    F.svg(h, r.def + r.axes() + r.droite(0, 0, .5 * m, "s-escalier") + r.courbe(f, "s-courbe") + rond(r.X(0), r.Y(0), 6, "temoin")); r.nom(0, 0, "a", "algebre", "c", 12, 16);
    F.tete(formule(T`f(a+h)=f(a)${m ? "+f'(a)h" : ""}${c ? sg(coef(c, `h^${p}`)) : ""}+o(h^${p})`));
    F.phrase(c === 0 ? T`$a_p=0$ : ce terme ne dit rien. Il faut développer plus loin.` : p % 2 ? T`$h^${p}$ change de signe : la courbe traverse sa tangente. C'est un point d'inflexion${m ? "" : ", et $f$ n'a pas d'extremum en $a$, même si $f'(a)=0$"}.` : T`$h^${p}\geqslant0$ : la courbe reste ${c > 0 ? "au-dessus" : "en dessous"} de sa tangente${m ? "" : T`. Comme $f'(a)=0$, c'est un ${c > 0 ? "minimum" : "maximum"} local`}.`);
    F.alt(`Courbe et tangente au point a. Premier terme restant : ${avecMoins(c)} h puissance ${p}.`);
  };
};

/* 11.7 : qui gagne à l'infini ? Logarithme décimal du quotient. */
FIGURES.suitescomp = F => {
  let i = 0, N = 60; const lf = [0]; for (let k = 1; k <= 2000; k++) lf.push(lf[k - 1] + Math.log10(k));
  const L = [["n^{10}", "2^n", n => 10 * Math.log10(n) - n * Math.log10(2)], ["100^n", "n!", n => 2 * n - lf[n]], ["n!", "n^n", n => lf[n] - n * Math.log10(n)], [T`(\ln n)^3`, "n", n => n < 2 ? NaN : 3 * Math.log10(Math.log(n)) - Math.log10(n)]];
  F.choix(L.map(l => `$${l[0]}$ et $${l[1]}$`), 0, v => { i = v; }); F.regle(v => formule(T`n\leqslant${v}`), 10, 400, 10, N, v => { N = v; });
  return () => {
    const [u, v, f] = L[i], P = []; for (let n = 1; n <= N; n++) P.push([n, f(n)]); const V = P.filter(a => isFinite(a[1])), hi = Math.max(1, ...V.map(a => a[1])), lo = Math.min(-1, ...V.map(a => a[1])), h = 250, X = n => 12 + (n - 1) * (F.W - 24) / (N - 1), Y = y => 14 + (hi - y) * (h - 28) / (hi - lo), M = V.reduce((a, b) => b[1] > a[1] ? b : a), d = V[V.length - 1], pas = Math.max(1, Math.ceil(N / 60)), dix = y => Math.abs(y) < 3 ? sci(10 ** y) : T`10^{${Math.round(y)}}`;
    F.svg(h, ligne(4, Y(0), F.W - 4, Y(0), "s-tiret") + `<path class="s-lien" d="M${V.map(a => `${X(a[0]).toFixed(1)} ${Y(a[1]).toFixed(1)}`).join("L")}"/>` + V.filter(a => a[0] % pas === 0 || N <= 60).map(a => rond(X(a[0]), Y(a[1]), 3.4, a[1] > 0 ? "temoin" : "garde")).join(""));
    F.etiq(F.W - 8, Y(0) - 13, "1", "analyse", "g"); F.tete(formule("u_n=" + u) + formule("v_n=" + v) + `<span class="n">${formule(T`\frac{u_{${N}}}{v_{${N}}}\approx${dix(d[1])}`)}</span>`);
    F.phrase((M[1] > .02 ? T`Au rang $${M[0]}$, le quotient atteint environ $${dix(M[1])}$ : au début, $u_n$ semble gagner. ` : T`Le quotient ne dépasse jamais $1$. `) + (d[1] < 0 ? T`Mais au rang $${N}$, il ne vaut plus qu'environ $${dix(d[1])}$, et il tend vers $0$ : $u_n=o(v_n)$.` : T`Augmente $n$ : la fin de l'histoire est plus loin.`) + T` De bas en haut, l'échelle compte les puissances de $10$.`);
    F.alt(`Quotient de u n par v n jusqu'au rang ${N}, sur une échelle de puissances de 10. Dernière valeur : environ 10 puissance ${virg(d[1], 1)}.`);
  };
};

/* 11.8 : les solutions de tan x = x, et trois approximations de plus en plus fines. */
FIGURES.implicite = F => {
  let n = 1; const sol = n => { let x = n * Math.PI + 1.4; for (let k = 0; k < 60; k++) x = n * Math.PI + Math.atan(x); return x; };
  F.regle(v => formule(`n=${v}`), 1, 6, 1, n, v => { n = v; });
  return () => {
    const h = 260, pi = Math.PI, p = repereF(F, h, 0, 6.6 * pi, -4, 23), x = sol(n), a = n * pi + pi / 2, b = a - 1 / (n * pi); let s = p.def + p.axes() + p.droite(0, 0, 1, "s-escalier");
    for (let k = 0; k <= 6; k++) s += p.courbe(Math.tan, "s-courbe", Math.max(0, k * pi - pi / 2 + .02), Math.min(6.6 * pi, k * pi + pi / 2 - .02)) + ligne(p.X(k * pi + pi / 2), 6, p.X(k * pi + pi / 2), h - 6, k === n ? "s-tiret" : "s-lien");
    for (let k = 1; k <= 6; k++) s += rond(p.X(sol(k)), p.Y(sol(k)), k === n ? 6.5 : 4, k === n ? "temoin" : "garde");
    F.svg(h, s); F.etiq(Math.min(p.X(x) - 9, F.W - 14), p.Y(x) - 13, `x_{${n}}`, "algebre", "g");
    F.tete(formule(T`\tan x=x`) + `<span class="n">${formule(T`x_{${n}}\approx${vir(x, 4)}`)}</span>`);
    F.phrase(T`$n\pi+\frac\pi2\approx${vir(a, 4)}$ : l'écart avec $x_{${n}}$ est $${sci(Math.abs(a - x))}$. Avec un terme de plus, $n\pi+\frac\pi2-\frac{1}{n\pi}\approx${vir(b, 4)}$, et l'écart n'est plus que $${sci(Math.abs(b - x))}$. ${n < 4 ? T`Augmente $n$ : les deux écarts diminuent, le second bien plus vite.` : T`Plus $n$ grandit, plus la solution se rapproche de l'asymptote verticale.`}`);
    F.alt(`Courbe de la tangente et droite y égale x. La solution numéro ${n} vaut environ ${virg(x, 4)}.`);
  };
};
