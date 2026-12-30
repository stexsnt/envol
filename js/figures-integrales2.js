"use strict";
/* Figures à manipuler du chapitre 24. Même cadre que js/figures.js (poserFigure). Réutilise cad14, integ14 (figures-integration.js), vir (figures-techniques.js),
   eg16, n16 (figures-probabilites.js). */
const dec24 = (F, h, id, s) => `<defs><clipPath id="${id}"><rect x="0" y="0" width="${F.W}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`, grad24 = (F, R, h, l) => l.forEach(k => F.etiq(R.X(k), h - 9, vir(k, 1), "encre2", "c"));

/* 24.1 : l'aire de 1 à x, et ce qui reste. */
FIGURES.queuefig = F => {
  let i = 1, k = 6; const L = [{ n: T`$\frac{1}{\sqrt t}$`, f: t => 1 / Math.sqrt(t), I: x => 2 * Math.sqrt(x) - 2 }, { n: T`$\frac1t$`, f: t => 1 / t, I: Math.log }, { n: T`$\frac{1}{t\sqrt t}$`, f: t => t ** -1.5, I: x => 2 - 2 / Math.sqrt(x), l: 2 }, { n: T`$\frac{1}{t^2}$`, f: t => t ** -2, I: x => 1 - 1 / x, l: 1 }, { n: "$e^{-t}$", f: t => Math.exp(-t), I: x => Math.exp(-1) - Math.exp(-x), l: Math.exp(-1) }], V = [1.5, 2, 3, 4, 5, 7, 10, 20, 50, 100, 1000, 1e4, 1e6];
  F.choix(L.map(l => l.n), 1, v => { i = v; }); F.regle(v => formule(`x=${V[v] >= 1e4 ? mil(V[v]) : vir(V[v], 1)}`), 0, V.length - 1, 1, k, v => { k = v; });
  return () => {
    const l = L[i], x = V[k], h = 230, R = cad14(F, h, 0, 10.6, 0, 1.12, 18, 8, 22, 8), z = Math.min(x, 10.6), I = l.I(x);
    F.svg(h, dec24(F, h, "cq24", R.aire(l.f, "s-plan-f", 1, z) + (l.l && x < 10.6 ? R.aire(l.f, "s-plan-g", z, 10.6) : "") + R.axes() + R.courbe(l.f, "s-courbe", .7, 10.6)) + ligne(R.X(1), R.Y(0), R.X(1), R.Y(l.f(1)), "s-tiret") + (x <= 10 ? ligne(R.X(x), 10, R.X(x), R.Y(0), "s-seuil") : ""));
    grad24(F, R, h, [1, 5, 10].filter(g => Math.abs(g - x) > .4)); if (x <= 10) F.etiq(R.X(x), h - 9, "x", "algebre", "c"); else F.etiq(F.W - 6, 16, T`x\ \to`, "algebre", "g");
    F.tete(formule(T`\int_1^x\approx${vir(I, 4)}`) + n16(l.l ? formule(T`\int_1^{+\infty}${eg16(l.l, 4)}`) : "pas de limite finie"));
    F.phrase(l.l ? T`En bleu, l'aire de $1$ à $x$. Il ne manque que $${vir(l.l - I, l.l - I < 1e-3 ? 6 : 4)}$ : c'est l'aire rose, qui s'étend jusqu'à l'infini. L'intégrale converge.` : i ? T`La courbe descend vers $0$, mais pas assez vite. Multiplier $x$ par $10$ ajoute toujours environ $2{,}3$ : l'aire dépasse tous les nombres. L'intégrale diverge.` : T`La courbe descend vers $0$ très lentement, et l'aire grandit sans limite. L'intégrale diverge.`);
    F.alt(`Aire sous une courbe entre 1 et ${virg(x, 1)} : ${virg(I, 3)}. ${l.l ? `L'intégrale jusqu'à l'infini vaut ${virg(l.l, 3)}.` : "Elle n'a pas de limite finie."}`);
  };
};

/* 24.2 : une borne en 0. */
FIGURES.bordfig = F => {
  let i = 0, k = 3; const L = [{ n: T`$\frac{1}{\sqrt t}$`, f: t => 1 / Math.sqrt(t), I: x => 2 - 2 * Math.sqrt(x), l: 2, y: 6 }, { n: T`$-\ln t$`, f: t => -Math.log(t), I: x => 1 + x * Math.log(x) - x, l: 1, y: 6 }, { n: T`$\frac1t$`, f: t => 1 / t, I: x => -Math.log(x), y: 6 }, { n: T`$\frac{\sin t}{t}$`, f: t => t < 1e-6 ? 1 : Math.sin(t) / t, I: x => .946083 - integ14(t => t < 1e-6 ? 1 : Math.sin(t) / t, 0, x, 60), l: .946083, y: 1.3 }], V = [.5, .3, .2, .1, .05, .02, .01, .001, 1e-4, 1e-6];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(V[v], 6)}`), 0, V.length - 1, 1, k, v => { k = v; });
  return () => {
    const l = L[i], x = V[k], h = 240, R = cad14(F, h, -.04, 1.06, 0, l.y, 14, 10, 22, 8), I = l.I(x), c = t => Math.min(l.f(t), l.y * 1.5), a = Math.max(x, .0008);
    F.svg(h, dec24(F, h - 1, "cb24", R.aire(c, "s-plan-f", a, 1, 400) + R.axes() + R.courbe(c, "s-courbe", .0008, 1.06, 600)) + ligne(R.X(1), R.Y(0), R.X(1), R.Y(Math.min(l.f(1), l.y)), "s-tiret") + ligne(R.X(x), 8, R.X(x), R.Y(0), "s-seuil"));
    F.etiq(R.X(1), h - 9, "1", "encre2", "c"); F.etiq(R.X(x) + (x < .03 ? 9 : 0), h - 9, "x", "algebre", "c");
    F.tete(formule(T`\int_{x}^1\approx${vir(I, 4)}`) + n16(l.l ? formule(T`\int_0^1${eg16(l.l, 4)}`) : "pas de limite finie"));
    F.phrase([T`La fonction tend vers $+\infty$ en $0$, et pourtant l'aire reste finie : le pic est assez fin. L'intégrale converge et vaut $2$.`, T`$-\ln t$ tend vers $+\infty$ très lentement : l'intégrale converge et vaut $1$.`, T`Le pic est trop large : chaque fois que $x$ est divisé par $10$, l'aire augmente d'environ $2{,}3$. L'intégrale diverge.`, T`La fonction n'est pas définie en $0$, mais elle y tend vers $1$ : rien ne se passe, l'intégrale converge.`][i]);
    F.alt(`Aire sous une courbe entre ${virg(x, 4)} et 1 : ${virg(I, 3)}. ${l.l ? `Limite quand x tend vers 0 : ${virg(l.l, 3)}.` : "Pas de limite finie."}`);
  };
};

/* 24.3 : une aire coincée sous une autre. */
FIGURES.dominefig = F => {
  let i = 0, x = 3; const L = [{ n: T`$e^{-t^2}\leqslant e^{-t}$`, f: t => Math.exp(-t * t), g: t => Math.exp(-t), a: 1, G: Math.exp(-1), y: .42, p: T`La plus grande aire, sous $e^{-t}$, ne dépasse jamais $\frac1e\approx0{,}368$. La plus petite est croissante et majorée : elle a une limite finie.` }, { n: T`$\frac{\sin^2t}{t^2}\leqslant\frac{1}{t^2}$`, f: t => (Math.sin(t) / t) ** 2, g: t => 1 / t / t, a: 1, G: 1, y: 1.08, p: T`L'aire sous $\frac{1}{t^2}$ ne dépasse jamais $1$. Celle qui est coincée dessous a donc une limite finie.` }, { n: T`$\frac{1}{2t}\leqslant\frac{2+\sin(3t)}{2t}$`, f: t => 1 / (2 * t), g: t => (2 + Math.sin(3 * t)) / (2 * t), a: 1, y: 1.2, p: T`Ici, c'est la plus petite aire qui grandit sans limite, comme $\frac{\ln x}{2}$. Elle pousse l'autre vers $+\infty$.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(v / 4, 2)}`), 4, 40, 1, 12, v => { x = v / 4; });
  return () => {
    const l = L[i], h = 230, X = i ? 10.3 : 5.4, z = Math.min(x, X), R = cad14(F, h, 0, X, 0, l.y, 14, 8, 22, 8), A = integ14(l.f, 1, x), B = integ14(l.g, 1, x);
    F.svg(h, R.aire(l.g, "s-plan-g", 1, z) + R.aire(l.f, "s-bas14", 1, z) + R.aire(l.f, "s-plan-f", 1, z) + R.axes() + dec24(F, h, "cd24", R.courbe(l.g, "s-escalier", .6, X) + R.courbe(l.f, "s-courbe", .6, X)) + (x <= X ? ligne(R.X(x), 10, R.X(x), R.Y(0), "s-tiret") : ""));
    grad24(F, R, h, i ? [1, 5, 10] : [1, 3, 5]);
    F.tete(formule(T`\int_1^xf\approx${vir(A, 4)}`) + n16(formule(T`\int_1^xg\approx${vir(B, 4)}`)));
    F.phrase(T`En bleu, l'aire sous $f$ ; avec la partie rose, l'aire sous $g$. ${l.p}`);
    F.alt(`Deux courbes positives, l'une sous l'autre. Entre 1 et ${virg(x)}, les aires valent ${virg(A, 3)} et ${virg(B, 3)}.`);
  };
};

/* 24.4 : avec ou sans compensation. */
FIGURES.balancefig = F => {
  let i = 0, j = 0, x = 12; const L = [{ n: T`$\frac{\sin t}{t}$`, f: t => t < 1e-6 ? 1 : Math.sin(t) / t, y: 1.1 }, { n: T`$\frac{\sin t}{t\sqrt t}$`, f: t => Math.sin(t) / t ** 1.5, y: 1.1 }]; let memo = {};
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.choix(["$f$", "$|f|$"], 0, v => { j = v; }); F.regle(v => formule(`x=${v}`), 1, 60, 1, x, v => { x = v; });
  const cum = (i, j) => memo[`${i}${j}`] || (memo[`${i}${j}`] = (() => { const s = [0], g = t => j ? Math.abs(L[i].f(t)) : L[i].f(t); for (let k = 1; k <= 590; k++) s.push(s[k - 1] + integ14(g, 1 + (k - 1) / 10, 1 + k / 10, 8)); return s; })());
  return () => {
    const l = L[i], g = t => j ? Math.abs(l.f(t)) : l.f(t), h1 = 150, h2 = 120, h = h1 + h2, N = 20, A = cad14(F, h1, 0, N, j ? 0 : -.32, 1.05, 14, 8, j ? 8 : 6, 8), S = cum(i, j), B = cad14(F, h2, 0, 60, 0, j ? (i ? 1.6 : 3) : 1.05, 14, 8, 20, 8), z = Math.min(x, N); let s = "";
    for (let k = 0; k * Math.PI < z; k++) { const a = Math.max(1, k * Math.PI), b = Math.min(z, (k + 1) * Math.PI); if (b > a) s += A.aire(g, j || k % 2 === 0 ? "s-plan-f" : "s-plan-g", a, b, 40); }
    let d = ""; for (let k = 0; k <= 590; k += 2) d += (k ? "L" : "M") + B.X(1 + k / 10).toFixed(1) + " " + B.Y(S[k]).toFixed(1); const v = S[Math.round((x - 1) * 10)];
    F.svg(h, dec24(F, h1, "ca24", s + A.axes() + A.courbe(g, "s-courbe", .02, N, 500)) + ligne(0, h1, F.W, h1, "s-lien") + `<g transform="translate(0 ${h1})">` + B.axes() + `<path class="s-courbe" fill="none" d="${d}"/>` + ligne(B.X(x), B.Y(0), B.X(x), B.Y(v), "s-tiret") + rond(B.X(x), B.Y(v), 6, "temoin") + "</g>");
    F.etiq(F.W - 8, 14, j ? "|f(t)|" : "f(t)", "analyse", "g"); F.etiq(F.W - 8, h - 42, j ? T`\int_1^x|f|` : T`\int_1^xf`, "algebre", "g"); F.etiq(B.X(x), h - 8, "x", "algebre", "c");
    F.tete(formule(T`\int_1^x${j ? "|f(t)|" : "f(t)"}\,\mathrm{d}t\approx${vir(v, 3)}`));
    F.phrase(i ? (j ? T`Même sans compensation, l'aire se stabilise : $f$ est <strong>intégrable</strong> en $+\infty$. L'intégrale converge absolument.` : T`Les aires se compensent, et la courbe du bas se stabilise vite. Regarde ce qui se passe avec $|f|$.`) : j ? T`Sans compensation, l'aire monte sans cesse, lentement mais sans limite : $f$ n'est <strong>pas intégrable</strong> en $+\infty$.` : T`Les aires bleues et roses se compensent : la courbe du bas oscille de moins en moins autour de sa limite. L'intégrale converge. Mais essaie avec $|f|$.`);
    F.alt(`En haut, une fonction oscillante${j ? " en valeur absolue" : ""}. En bas, son intégrale de 1 à x. Pour x = ${x}, elle vaut ${virg(v, 3)}.`);
  };
};

/* 24.5 : les deux règles de Riemann sur un même dessin. */
FIGURES.bornesfig = F => {
  let q = 2; F.regle(v => formule(T`\alpha=${vir(v / 4, 2)}`), 1, 12, 1, q, v => { q = v; });
  return () => {
    const a = q / 4, f = t => t ** -a, h = 250, R = cad14(F, h, 0, 5, 0, 4, 16, 8, 22, 8), g = a < 1, d = a > 1, c = t => Math.min(f(t), 6);
    F.svg(h, dec24(F, h, "ce24", R.aire(c, g ? "s-plan-f" : "s-plan-g", .001, 1, 300) + R.aire(f, d ? "s-plan-f" : "s-plan-g", 1, 5) + R.axes() + R.courbe(c, "s-courbe", .001, 5, 600)) + ligne(R.X(1), R.Y(0), R.X(1), R.Y(1), "s-tiret") + rond(R.X(1), R.Y(1), 5, "temoin"));
    F.etiq(R.X(1), h - 9, "1", "encre2", "c"); F.etiq(F.W - 8, h - 9, T`+\infty`, "encre2", "g"); F.etiq(R.X(0) - 9, h - 9, "0", "encre2", "c");
    F.tete(formule(T`\int_0^1\frac{\mathrm{d}t}{t^\alpha}${g ? eg16(1 / (1 - a), 3) : T`=+\infty`}`) + n16(formule(T`\int_1^{+\infty}\frac{\mathrm{d}t}{t^\alpha}${d ? eg16(1 / (a - 1), 3) : T`=+\infty`}`)));
    F.phrase((a === 1 ? T`$\alpha=1$ : c'est la frontière, et les deux aires sont infinies.` : g ? T`$\alpha<1$ : l'aire est finie du côté de $0$, infinie du côté de $+\infty$.` : T`$\alpha>1$ : l'aire est infinie du côté de $0$, finie du côté de $+\infty$.`) + T` En bleu, les aires finies ; en rose, les aires infinies. Toutes les courbes passent par le point $(1\,;\,1)$. Aucune valeur de $\alpha$ ne donne deux aires finies.`);
    F.alt(`Courbe de 1 sur t puissance ${virg(a)}. De 0 à 1, l'aire est ${g ? "finie" : "infinie"} ; de 1 à l'infini, elle est ${d ? "finie" : "infinie"}.`);
  };
};

/* 24.6 : l'aire sous t^n e^{-t}. */
FIGURES.factorielfig = F => {
  let n = 3, x = 6; F.regle(v => formule(`n=${v}`), 0, 8, 1, n, v => { n = v; }); F.regle(v => formule(`x=${v}`), 0, 25, 1, x, v => { x = v; });
  return () => {
    const f = t => t ** n * Math.exp(-t), M = n ? f(n) : 1, h = 230, R = cad14(F, h, 0, 25, 0, M * 1.1, 16, 8, 22, 8), N = dF(n), I = integ14(f, 0, x, 400);
    F.svg(h, (x ? R.aire(f, "s-plan-f", 0, x, 200) : "") + (x < 25 ? R.aire(f, "s-plan-g", x, 25, 200) : "") + R.axes() + R.courbe(f, "s-courbe", 0, 25, 300) + ligne(R.X(x), 10, R.X(x), R.Y(0), "s-tiret"));
    grad24(F, R, h, [5, 10, 15, 20]);
    F.tete(formule(T`\int_0^{${x}}t^{${n}}e^{-t}\,\mathrm{d}t\approx${I > 100 ? mil(Math.round(I)) : vir(I, 3)}`) + n16(formule(T`${n}!=${mil(N)}`)));
    F.phrase(T`En bleu, l'aire de $0$ à $x$ : c'est $${vir(Math.min(100, 100 * I / N), 1)}\,\%$ de $${n}!$. ${n ? T`Le maximum est en $t=${n}$, mais l'aire s'étend bien au-delà.` : T`Pour $n=0$, c'est l'aire sous $e^{-t}$, qui vaut $1$.`} Augmente $x$ : l'aire tend vers $${n}!=${mil(N)}$.`);
    F.alt(`Courbe de t puissance ${n} fois exponentielle de moins t. L'aire de 0 à ${x} vaut ${virg(I, 2)}, pour une limite de ${N}.`);
  };
};

/* 24.7 : les tranches gardent leur aire. */
FIGURES.deformefig = F => {
  let i = 0, a = 4; const L = [{ n: T`$u=t^2$`, f: t => 2 * t * Math.exp(-t * t), g: u => Math.exp(-u), p: t => t * t, x1: 2.6, y1: .95, X: 5.6, Y: 1.08, v: T`2t\,e^{-t^2}`, w: "e^{-u}", b: 0 }, { n: T`$u=\frac1t$`, f: t => 1 / (1 + t * t), g: u => 1 / (1 + u * u), p: t => 1 / t, x1: 4.2, y1: 1.08, X: 4.2, Y: 1.08, v: T`\frac{1}{1+t^2}`, w: T`\frac{1}{1+u^2}`, b: .24 }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(T`\text{tranche }${v}`), 1, 8, 1, a, v => { a = v; });
  return () => {
    const l = L[i], h1 = 150, h = 2 * h1, A = cad14(F, h1, 0, l.x1, 0, l.y1, 14, 10, 18, 10), B = cad14(F, h1, 0, l.X, 0, l.Y, 14, 10, 18, 10), T0 = i ? [.24, .4, .6, .8, 1, 1.4, 2, 2.8, 4.1] : [0, .3, .6, .9, 1.2, 1.5, 1.8, 2.1, 2.36]; let s = "", z = "";
    for (let k = 0; k < 8; k++) { const c = k === a - 1 ? "s-plan-g" : "s-plan-f", u = l.p(T0[k]), v = l.p(T0[k + 1]); s += A.aire(l.f, c, T0[k], T0[k + 1], 30); z += B.aire(l.g, c, Math.min(u, v), Math.max(u, v), 30); }
    const t = T0[a - 1], y = T0[a], I = integ14(l.f, t, y, 60), U = [l.p(t), l.p(y)].sort((m, n) => m - n);
    F.svg(h, s + A.axes() + A.courbe(l.f) + ligne(0, h1, F.W, h1, "s-lien") + `<g transform="translate(0 ${h1})">` + z + B.axes() + B.courbe(l.g) + "</g>");
    F.etiq(F.W - 8, 16, l.v, "analyse", "g"); F.etiq(F.W - 8, h1 + 16, l.w, "analyse", "g"); F.etiq(F.W - 8, h1 - 8, "t", "encre2", "g"); F.etiq(F.W - 8, h - 8, "u", "encre2", "g");
    F.tete(formule(T`t\in[${vir(t)}\,;\,${vir(y)}]`) + n16(formule(T`u\in[${vir(U[0])}\,;\,${vir(U[1])}]`)));
    F.phrase(T`La tranche rose du haut devient celle du bas. Elle n'a ni la même largeur, ni la même hauteur, mais son aire est la même : $${vir(I, 4)}$. ` + (i ? T`Avec $u=\frac1t$, les tranches changent aussi d'ordre : la première va tout à droite. C'est la même courbe en haut et en bas.` : T`Avec $u=t^2$, une courbe en bosse devient une exponentielle, dont on connaît l'aire : $1$.`));
    F.alt(`Deux courbes découpées en huit tranches qui se correspondent. La tranche ${a} a une aire de ${virg(I, 4)} en haut comme en bas.`);
  };
};

/* 24.8 : l'étau autour de la courbe en cloche. */
FIGURES.gaussfig = F => {
  let n = 2; F.regle(v => formule(`n=${v}`), 1, 40, 1, n, v => { n = v; });
  return () => {
    const b = t => t * t < n ? (1 - t * t / n) ** n : 0, H = t => (1 + t * t / n) ** -n, g = t => Math.exp(-t * t), h = 240, R = cad14(F, h, 0, 3.2, 0, 1.08, 14, 8, 22, 8), W = m => { let w = m % 2 ? 1 : Math.PI / 2; for (let k = m % 2 ? 3 : 2; k <= m; k += 2) w *= (k - 1) / k; return w; }, A = Math.sqrt(n) * W(2 * n + 1), B = Math.sqrt(n) * W(2 * n - 2); let d = "", e = ""; for (let k = 0; k <= 200; k++) { const t = 3.2 * k / 200; d += (k ? "L" : "M") + R.X(t).toFixed(1) + " " + R.Y(H(t)).toFixed(1); e = "L" + R.X(t).toFixed(1) + " " + R.Y(b(t)).toFixed(1) + e; }
    F.svg(h, `<path class="s-bande" d="${d}${e}Z"/>` + R.axes() + R.courbe(H, "s-escalier") + R.courbe(b, "s-lineaire") + R.courbe(g)); grad24(F, R, h, [1, 2, 3]);
    F.tete(formule(T`${vir(A, 4)}\leqslant\int_0^{+\infty}\!e^{-t^2}\,\mathrm{d}t\leqslant${vir(B, 4)}`));
    F.phrase(T`En bleu, $e^{-t^2}$. En vert, $\Big(1-\frac{t^2}{n}\Big)^n$, nulle à partir de $\sqrt n$. En rose, $\Big(1+\frac{t^2}{n}\Big)^{-n}$. On sait intégrer les deux fonctions de l'étau. Pour $n=${n}$, l'écart entre les deux aires est de $${vir(B - A, 4)}$. Augmente $n$ : elles se rejoignent en $\frac{\sqrt\pi}{2}\approx0{,}8862$.`);
    F.alt(`La courbe en cloche entre deux autres courbes, pour n = ${n}. L'intégrale est comprise entre ${virg(A, 4)} et ${virg(B, 4)}.`);
  };
};

/* 24.9 : comparer les restes ou les intégrales partielles. */
FIGURES.restesfig = F => {
  let i = 0, k = 4; const V = [1.5, 2, 3, 5, 8, 15, 30, 60, 150, 500, 2000, 1e4], L = [{ n: "Intégrable", f: T`\frac{1}{t^2+t}`, g: T`\frac{1}{t^2}`, F: x => Math.log(2 * x / (x + 1)), G: x => 1 - 1 / x, rf: x => Math.log(1 + 1 / x), rg: x => 1 / x }, { n: "Non intégrable", f: T`\frac{1}{t+2}`, g: T`\frac1t`, F: x => Math.log((x + 2) / 3), G: Math.log }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${mil(V[v]).replace(".", "{,}")}`), 0, V.length - 1, 1, k, v => { k = v; });
  return () => {
    const l = L[i], h = 220, R = cad14(F, h, 0, V.length + .2, 0, 1.12, 26, 8, 24, 8), P = x => l.F(x) / l.G(x), Z = x => l.rf ? l.rf(x) / l.rg(x) : null; let s = ligne(R.X(0), R.Y(1), F.W - 4, R.Y(1), "s-seuil") + R.axes();
    V.forEach((x, j) => { s += rond(R.X(j + 1), R.Y(P(x)), j === k ? 7 : 4.5, "garde"); if (l.rf) s += rond(R.X(j + 1), R.Y(Z(x)), j === k ? 7 : 4.5, "temoin"); }); F.svg(h, s + ligne(R.X(k + 1), R.Y(0), R.X(k + 1), 8, "s-tiret")); F.etiq(R.X(0) - 5, R.Y(1), "1", "algebre", "g"); F.etiq(R.X(k + 1), h - 10, "x", "encre2", "c");
    const x = V[k]; F.tete(formule(T`f(t)=${l.f}\ \sim\ g(t)=${l.g}`));
    F.phrase(i ? T`$g$ n'est pas intégrable. Les points bleus sont les quotients $\frac{\int_1^xf}{\int_1^xg}$ : ils montent lentement vers $1$. Pour $x=${mil(x).replace(".", "{,}")}$, le quotient vaut $${vir(P(x), 3)}$. Les restes n'existent pas.` : T`$g$ est intégrable. En rose, les quotients des <strong>restes</strong>, de $x$ à $+\infty$ : ils tendent vers $1$. En bleu, ceux des intégrales de $1$ à $x$ : ils tendent vers $\ln2\approx0{,}693$. Pour $x=${mil(x).replace(".", "{,}")}$ : $${vir(Z(x), 3)}$ et $${vir(P(x), 3)}$.`);
    F.alt(`Quotients d'intégrales de deux fonctions équivalentes. Pour x = ${virg(x, 1)} : ${i ? "" : `restes ${virg(Z(x), 3)}, `}intégrales partielles ${virg(P(x), 3)}.`);
  };
};

/* Problème : le temps pour atteindre une population est une aire sous 1/f. */
FIGURES.explosionfig = F => {
  let i = 1, q = 6; const V = [1, 1.5, 2, 2.5, 3, 4, 5, 7, 10, 20, 50, 100, 1000, 1e6], L = [{ n: "$y$", f: y => y, G: Math.log, d: 0 }, { n: "$y^2$", f: y => y * y, G: x => 1 - 1 / x, l: 1 }, { n: T`$y\sqrt y$`, f: y => y ** 1.5, G: x => 2 - 2 / Math.sqrt(x), l: 2 }, { n: T`$\frac87y\Big(1-\frac y8\Big)$`, f: y => 8 / 7 * y * (1 - y / 8), G: x => 7 / 8 * Math.log(7 * x / (8 - x)), K: 8 }];
  F.choix(L.map(l => l.n), 1, v => { i = v; }); F.regle(v => formule(`x=${mil(V[v]).replace(".", "{,}")}`), 0, V.length - 1, 1, q, v => { q = v; });
  return () => {
    const l = L[i], x = V[q], h = 240, R = cad14(F, h, 0, 10.4, 0, 1.6, 16, 8, 22, 8), g = y => l.K && y >= l.K ? 9 : Math.min(1 / l.f(y), 9), z = Math.min(x, l.K || 10.4, 10.4), hors = l.K && x >= l.K, t = hors ? Infinity : l.G(x);
    F.svg(h, dec24(F, h, "cx24", (z > 1 ? R.aire(g, "s-plan-f", 1, z, 300) : "") + R.axes() + R.courbe(g, "s-courbe", .66, l.K || 10.4, 400)) + ligne(R.X(1), R.Y(0), R.X(1), R.Y(1), "s-tiret") + (l.K ? ligne(R.X(l.K), 6, R.X(l.K), R.Y(0), "s-seuil") : "") + (x <= 10 && !hors ? ligne(R.X(x), 14, R.X(x), R.Y(0), "s-tiret") : ""));
    grad24(F, R, h, [1, 5, 10]); if (l.K) F.etiq(R.X(l.K), h - 9, "K", "algebre", "c"); F.etiq(F.W - 8, 16, T`\frac{1}{f(y)}`, "analyse", "g");
    F.tete(hors ? "population jamais atteinte" : formule(T`G(x)${eg16(t, 3)}`) + n16(l.l ? formule(T`\int_1^{+\infty}\frac{\mathrm{d}y}{f(y)}=${l.l}`) : ""));
    F.phrase((hors ? T`La population ne dépasse jamais $K=8$ : l'aire sous $\frac1f$ est infinie avant $K$.` : T`On part de $N_0=1$. L'aire bleue est le temps qu'il faut pour que la population atteigne $x$.`) + " " + (l.l ? T`Même pour $x$ immense, ce temps reste inférieur à $${l.l}$ : la population devient <strong>infinie</strong> à l'instant $${l.l}$.` : l.K ? T`Plus on approche de $K$, plus il faut de temps.` : T`Ce temps vaut $\ln x$ : il grandit sans limite. La population est finie à chaque instant.`));
    F.alt(hors ? "La population ne dépasse jamais K égal à 8." : `Aire sous la courbe de 1 sur f, de 1 à ${virg(x, 1)} : ${virg(t, 3)}. C'est le temps nécessaire pour atteindre cette population.`);
  };
};
