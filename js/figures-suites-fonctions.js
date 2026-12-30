"use strict";
/* Figures à manipuler du chapitre 26. Même cadre que js/figures.js (poserFigure). Réutilise cad14, integ14 (figures-integration.js), dec24, grad24
   (figures-integrales2.js), vir (figures-techniques.js), eg16, n16, bin16 (figures-probabilites.js), boite15 (figures-denombrement.js). */
const sup26 = (f, a, b, n = 800) => { let m = 0; for (let k = 0; k <= n; k++) m = Math.max(m, Math.abs(f(a + (b - a) * k / n))); return m; };

/* 26.1 : un point fixé, et la courbe qui bouge. */
FIGURES.simplefig = F => {
  let i = 0, n = 3, q = 14; const L = [{ n: "$x^n$", f: (n, x) => x ** n, l: x => x >= 1 ? 1 : 0, a: 0, b: 1, y: 1.12, t: T`La limite vaut $0$ sur $[0\,;\,1[$ et $1$ en $1$ : elle n'est pas continue.` }, { n: T`$\frac{x^n}{1+x^n}$`, f: (n, x) => x ** n / (1 + x ** n), l: x => x < 1 ? 0 : x === 1 ? .5 : 1, a: 0, b: 2, y: 1.12, t: T`La limite vaut $0$ avant $1$, $\frac12$ en $1$, et $1$ après.` }, { n: T`$\left(1+\frac xn\right)^n$`, f: (n, x) => (1 + x / n) ** n, l: Math.exp, a: 0, b: 2, y: 7.6, t: T`La limite est $e^x$. Plus $x$ est grand, plus il faut attendre.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 60, 1, n, v => { n = v; }); F.regle(v => T`position de ${formule("x")}`, 0, 20, 1, q, v => { q = v; });
  return () => {
    const l = L[i], x = l.a + (l.b - l.a) * q / 20, h = 230, R = cad14(F, h, l.a, l.b, 0, l.y, 16, 12, 22, 8); let s = ""; [1, 2, 4, 8, 16].filter(k => k < n).forEach(k => { s += R.courbe(t => l.f(k, t), "s-lien", l.a, l.b, 200); });
    F.svg(h, dec24(F, h, "ca26", s + R.axes() + R.courbe(t => l.f(n, t), "s-courbe", l.a, l.b, 400)) + ligne(R.X(x), 6, R.X(x), R.Y(0), "s-tiret") + rond(R.X(x), R.Y(l.l(x)), 6, "dehors") + rond(R.X(x), R.Y(l.f(n, x)), 5));
    F.etiq(Math.min(F.W - 8, Math.max(8, R.X(x))), h - 9, "x", "algebre", "c"); if (l.b - x > .15 || i === 0 && x < .9) F.etiq(R.X(l.b), h - 9, String(l.b), "encre2", "c");
    F.tete(formule(T`f_{${n}}(${vir(x, 2)})\approx${vir(l.f(n, x), 4)}`) + n16(formule(T`f(${vir(x, 2)})${eg16(l.l(x), 4)}`)));
    F.phrase(T`Le point $x$ est fixé : on regarde seulement ce qui se passe sur la ligne en pointillé. Quand $n$ augmente, le point de la courbe rejoint le point rose. ${l.t}`);
    F.alt(`Courbe de la fonction numéro ${n}. En x = ${virg(x)}, elle vaut ${virg(l.f(n, x), 3)} ; la limite est ${virg(l.l(x), 3)}.`);
  };
};

/* 26.2 : le tube autour de la limite. */
FIGURES.tubefig = F => {
  let i = 0, n = 4, e = 15; const L = [{ n: T`$x\,e^{-nx}$`, f: (n, x) => x * Math.exp(-n * x), l: () => 0, a: 0, b: 3, y0: -.32, y: .45, s: n => 1 / n / Math.E }, { n: T`$nx\,e^{-nx}$`, f: (n, x) => n * x * Math.exp(-n * x), l: () => 0, a: 0, b: 3, y0: -.32, y: .45, s: () => 1 / Math.E, k: 1 }, { n: T`$\sqrt{x^2+\frac1n}$`, f: (n, x) => Math.sqrt(x * x + 1 / n), l: Math.abs, a: -1.5, b: 1.5, y0: -.35, y: 1.9, s: n => 1 / Math.sqrt(n) }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 60, 1, n, v => { n = v; }); F.regle(v => formule(T`\varepsilon=${vir(v / 100, 2)}`), 2, 30, 1, e, v => { e = v; });
  return () => {
    const l = L[i], E = e / 100, h = 230, R = cad14(F, h, l.a, l.b, l.y0, l.y, 12, 12, 8, 8), S = l.s(n), ok = S <= E; let p = "", r = ""; for (let k = 0; k <= 120; k++) { const x = l.a + (l.b - l.a) * k / 120; p += (k ? "L" : "M") + R.X(x).toFixed(1) + " " + R.Y(l.l(x) + E).toFixed(1); r = "L" + R.X(x).toFixed(1) + " " + R.Y(l.l(x) - E).toFixed(1) + r; }
    F.svg(h, dec24(F, h, "cb26", `<path class="s-bande" d="${p}${r}Z"/>` + R.axes() + R.courbe(l.l, "s-escalier", l.a, l.b, 200) + R.courbe(t => l.f(n, t), "s-courbe", l.a, l.b, 500)));
    F.tete(formule(T`\|f_{${n}}-f\|_\infty\approx${vir(S, 3)}`) + n16(ok ? "dans le tube" : "hors du tube"));
    F.phrase(T`En rose, la limite simple $f$ ; en bleu, $f_{${n}}$. Le tube contient tous les points à moins de $\varepsilon$ de $f$. ${ok ? T`La courbe entière est dans le tube.` : T`La courbe sort encore du tube.`} ${l.k ? T`La bosse se déplace vers $0$, mais sa hauteur reste $\frac1e$ : pour $\varepsilon<\frac1e$, aucun $n$ ne convient. La convergence n'est <strong>pas uniforme</strong>.` : T`Quel que soit $\varepsilon$, la courbe finit par y entrer, et par y rester : la convergence est uniforme.`}`);
    F.alt(`Tube de demi-largeur ${virg(E)} autour de la limite. Le plus grand écart de la fonction numéro ${n} est ${virg(S, 3)}.`);
  };
};

/* 26.3 : uniforme sur chaque segment, pas sur R. */
FIGURES.segmentsfig = F => {
  let i = 0, n = 5, A = 4; const L = [{ n: T`$\left(1+\frac xn\right)^n$`, f: (n, x) => (1 + x / n) ** n, l: Math.exp, b: 3.2, y: 22, k: "\\left(1+\\frac xn\\right)^n" }, { n: T`$\frac{nx}{n+x}$`, f: (n, x) => n * x / (n + x), l: x => x, b: 3.2, y: 3.4 }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 100, 1, n, v => { n = v; }); F.regle(v => formule(`A=${vir(v / 4, 2)}`), 1, 12, 1, A, v => { A = v; });
  return () => {
    const l = L[i], a = A / 4, h = 230, R = cad14(F, h, 0, l.b, 0, l.y, 14, 10, 22, 8), g = x => Math.abs(l.l(x) - l.f(n, x)), S = g(a);
    F.svg(h, dec24(F, h, "cc26", `<rect class="s-bande" x="${R.X(0).toFixed(1)}" y="4" width="${(R.X(a) - R.X(0)).toFixed(1)}" height="${h - 26}"/>` + R.axes() + R.courbe(l.l, "s-escalier", 0, l.b, 200) + R.courbe(t => l.f(n, t), "s-courbe", 0, l.b, 200)) + ligne(R.X(a), R.Y(l.l(a)), R.X(a), R.Y(l.f(n, a)), "s-seuil") + ligne(R.X(a), R.Y(l.f(n, a)), R.X(a), R.Y(0), "s-tiret")); F.etiq(R.X(a), h - 9, "A", "algebre", "c"); F.etiq(R.X(0) + 4, h - 9, "0", "encre2", "d");
    F.tete(formule(T`\sup_{[0,A]}|f_n-f|\approx${vir(S, 3)}`));
    F.phrase(T`En rose, la limite ; en bleu, $f_{${n}}$. Sur le segment $[0\,;\,A]$, l'écart le plus grand est au bord. Fixe $A$, puis augmente $n$ : il tend vers $0$. Fixe $n$, puis augmente $A$ : il grandit sans limite. La convergence est uniforme sur <strong>chaque segment</strong>, mais pas sur $\mathbb{R}_+$.`);
    F.alt(`Écart entre la fonction numéro ${n} et sa limite sur le segment de 0 à ${virg(a)} : ${virg(S, 3)}.`);
  };
};

/* 26.4 : une bosse, sa hauteur, son aire. */
FIGURES.bossefig = F => {
  let p = 1, n = 8; F.choix(["$p=1$", "$p=2$", "$p=3$"], 1, v => { p = v; }); p = 1; F.regle(v => formule(`n=${v}`), 1, 60, 1, n, v => { n = v; });
  return () => {
    const P = p + 1, f = x => n ** P * x * (1 - x) ** n, h = 230, M = f(1 / (n + 1)), I = n ** P / (n + 1) / (n + 2), Y = [.6, 12, 60][p], R = cad14(F, h, 0, 1, 0, Y, 14, 10, 22, 8);
    F.svg(h, dec24(F, h, "cd26", R.aire(f, "s-plan-f", 0, 1, 500) + R.axes() + R.courbe(f, "s-courbe", 0, 1, 700))); F.etiq(R.X(1), h - 9, "1", "encre2", "c"); F.etiq(R.X(0) + 4, h - 9, "0", "encre2", "d");
    F.tete(T`aire ${formule(T`\approx${vir(I, 3)}`)}` + n16(T`hauteur ${formule(T`\approx${vir(M, 2)}`)}`));
    F.phrase(T`$f_n(x)=n^${P}\,x(1-x)^n$. En chaque point $x$ fixé, la courbe finit par s'écraser sur l'axe : la limite simple est $0$. ${[T`La hauteur tend vers $\frac1e$, mais la bosse s'amincit, et l'aire tend vers $0$.`, T`La hauteur tend vers $+\infty$, la largeur vers $0$, et l'aire vers $1$. À la limite, cette aire a disparu.`, T`La bosse monte trop vite : l'aire tend vers $+\infty$.`][p]}`);
    F.alt(`Bosse de hauteur ${virg(M)} et d'aire ${virg(I, 3)}, pour n = ${n}.`);
  };
};

/* 26.5 : la fonction s'aplatit, pas sa dérivée. */
FIGURES.derivelimfig = F => {
  let i = 0, n = 3; const L = [{ n: T`$\frac{\sin(n^2x)}{n}$`, f: (n, x) => Math.sin(n * n * x) / n, d: (n, x) => n * Math.cos(n * n * x), a: n => 1 / n, b: n => n, y: 7, t: T`La courbe du haut s'aplatit, mais ses vagues sont de plus en plus serrées : la dérivée explose. Aucun théorème ne s'applique.` }, { n: T`$\frac{\sin(nx)}{n^2}$`, f: (n, x) => Math.sin(n * x) / n / n, d: (n, x) => Math.cos(n * x) / n, a: n => 1 / n / n, b: n => 1 / n, y: 1.15, t: T`Cette fois, la dérivée s'aplatit aussi : elle converge uniformément vers $0$, la dérivée de la limite.` }, { n: T`$\sqrt{x^2+\frac{1}{n^2}}$`, f: (n, x) => Math.sqrt(x * x + 1 / n / n), d: (n, x) => x / Math.sqrt(x * x + 1 / n / n), a: n => 1 / n, y: 1.3, r: 1, t: T`La limite est $|x|$, qui n'est pas dérivable en $0$. Les dérivées convergent vers une fonction qui saute : la convergence n'est pas uniforme.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 6, 1, n, v => { n = v; });
  return () => {
    const l = L[i], h1 = 120, h2 = 130, h = h1 + h2, b = l.r ? 1.5 : 3.2, A = cad14(F, h1, -b, b, l.r ? -.15 : -1.15, l.r ? 1.7 : 1.15, 8, 8, 6, 6), B = cad14(F, h2, -b, b, -l.y, l.y, 8, 8, 8, 8);
    F.svg(h, dec24(F, h1, "ce26", A.axes() + (l.r ? A.courbe(Math.abs, "s-lien", -b, b, 200) : "") + A.courbe(x => l.f(n, x), "s-courbe", -b, b, 1200)) + ligne(0, h1, F.W, h1, "s-lien") + `<g transform="translate(0 ${h1})">` + B.axes() + B.courbe(x => l.d(n, x), "s-escalier", -b, b, 1400) + "</g>");
    F.etiq(F.W - 8, 13, "f_n", "analyse", "g"); F.etiq(F.W - 8, h1 + 14, "f_n'", "algebre", "g");
    F.tete(l.r ? formule(T`\|f_{${n}}-f\|_\infty${eg16(l.a(n), 3)}`) : formule(T`\|f_{${n}}\|_\infty${eg16(l.a(n), 3)}`) + n16(formule(T`\|f_{${n}}'\|_\infty${eg16(l.b(n), 3)}`)));
    F.phrase(T`En haut, la fonction ; en bas, sa dérivée. ${l.t}`); F.alt(`En haut, la fonction numéro ${n} ; en bas, sa dérivée.${l.b ? ` Hauteurs maximales : ${virg(l.a(n), 3)} et ${virg(l.b(n), 3)}.` : ""}`);
  };
};

/* 26.6 : sommes partielles, et le reste enfermé dans un tube. */
FIGURES.normalefig = F => {
  let i = 0, N = 3; const z2 = Math.PI ** 2 / 6, L = [{ n: T`$\sum\frac{\sin(nx)}{n^2}$`, u: (n, x) => Math.sin(n * x) / n / n, a: n => n ** -2, s: z2, m: 300 }, { n: T`$\sum\frac{\cos(3^nx)}{2^n}$`, u: (n, x) => Math.cos(3 ** n * x) / 2 ** n, a: n => 2 ** -n, s: 1, m: 9 }]; const memo = {};
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`N=${v}`), 1, 20, 1, N, v => { N = v; });
  const tab = i => memo[i] || (memo[i] = Array.from({ length: 601 }, (_, k) => { const x = 2 * Math.PI * k / 600; let s = 0; for (let n = 1; n <= L[i].m; n++) s += L[i].u(n, x); return s; }));
  return () => {
    const l = L[i], T0 = tab(i); let r = l.s; for (let n = 1; n <= N; n++) r -= l.a(n); r = Math.max(r, 0); const h = 240, R = cad14(F, h, 0, 2 * Math.PI, -1.75, 1.75, 10, 10, 8, 8), S = k => { let s = 0; const x = 2 * Math.PI * k / 600; for (let n = 1; n <= Math.min(N, l.m); n++) s += l.u(n, x); return s; }; let p = "", q = "", d = "", c = "";
    for (let k = 0; k <= 600; k++) { const X = R.X(2 * Math.PI * k / 600).toFixed(1), y = S(k); p += (k ? "L" : "M") + X + " " + R.Y(y + r).toFixed(1); q = "L" + X + " " + R.Y(y - r).toFixed(1) + q; d += (k ? "L" : "M") + X + " " + R.Y(y).toFixed(1); c += (k ? "L" : "M") + X + " " + R.Y(T0[k]).toFixed(1); }
    F.svg(h, dec24(F, h, "cf26", `<path class="s-bande" d="${p}${q}Z"/>` + R.axes() + `<path class="s-escalier" fill="none" d="${c}"/><path class="s-courbe" fill="none" d="${d}"/>`));
    F.tete(formule(T`\sum_{n>${N}}\|u_n\|_\infty\approx${vir(r, 4)}`));
    F.phrase(T`En bleu, la somme des $${N}$ premier${N > 1 ? "s" : ""} terme${N > 1 ? "s" : ""}. En rose, la somme de la série. Le tube a pour demi-largeur la somme des hauteurs qui restent : quel que soit $x$, la courbe rose n'en sort jamais. ${i ? T`Ici, la limite est continue, mais elle paraît hérissée partout.` : T`Augmente $N$ : le tube se referme.`}`);
    F.alt(`Somme partielle de ${N} termes, entourée d'un tube de demi-largeur ${virg(r, 3)} qui contient la somme de la série.`);
  };
};

/* 26.7 : une somme de fonctions continues qui saute. */
FIGURES.sautfig = F => {
  let i = 0, N = 4; const L = [{ n: T`$x(1-x)^n$`, S: (N, x) => 1 - (1 - x) ** (N + 1), l: () => 1, y: 1.15, t: T`Pour $x>0$, la somme vaut $1$ ; pour $x=0$, elle vaut $0$. Toutes les courbes partent de $0$, et montent de plus en plus vite.` }, { n: T`$x^2(1-x)^n$`, S: (N, x) => x * (1 - (1 - x) ** (N + 1)), l: x => x, y: 1.15, t: T`Cette fois, la somme vaut $x$, même en $0$ : elle est continue, et la convergence est uniforme sur $[0\,;\,1]$.` }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`N=${v}`), 0, 80, 1, N, v => { N = v; });
  return () => {
    const l = L[i], h = 230, R = cad14(F, h, 0, 1, 0, l.y, 16, 12, 22, 8), g = x => x === 0 ? 0 : Math.abs(l.l(x) - l.S(N, x)), S = i ? sup26(g, 0, 1, 2000) : 1; let s = ""; [0, 1, 3, 7, 15].filter(k => k < N).forEach(k => { s += R.courbe(x => l.S(k, x), "s-lien", 0, 1, 200); });
    F.svg(h, s + R.axes() + ligne(R.X(0), R.Y(l.l(0)), R.X(1), R.Y(l.l(1)), "s-seuil") + R.courbe(x => l.S(N, x), "s-courbe", 0, 1, 400) + (i ? "" : rond(R.X(0), R.Y(1), 5, "pale") + rond(R.X(0), R.Y(0), 5, "dehors"))); F.etiq(R.X(1), h - 9, "1", "encre2", "c"); F.etiq(R.X(0) + 5, h - 9, "0", "encre2", "d");
    F.tete(formule(T`\|S-S_{${N}}\|_\infty${i ? T`\approx${vir(S, 4)}` : "=1"}`)); F.phrase(T`En bleu, la somme partielle $S_{${N}}$ ; en rose, la somme $S$. ${l.t}`);
    F.alt(`Somme partielle numéro ${N} et somme de la série sur l'intervalle de 0 à 1. Plus grand écart : ${virg(S, 3)}.`);
  };
};

/* 26.8 : S_N et S_N', selon l'exposant. */
FIGURES.derivesommefig = F => {
  let a = 1, N = 8; F.choix(["$a=1$", "$a=2$", "$a=3$"], 1, v => { a = v; }); a = 1; F.regle(v => formule(`N=${v}`), 1, 60, 1, N, v => { N = v; });
  return () => {
    const e = a + 1, f = x => { let s = 0; for (let n = 1; n <= N; n++) s += Math.sin(n * x) / n ** e; return s; }, g = x => { let s = 0; for (let n = 1; n <= N; n++) s += Math.cos(n * x) / n ** (e - 1); return s; }, h1 = 118, h2 = 132, h = h1 + h2, b = 2 * Math.PI, A = cad14(F, h1, 0, b, -2, 2, 8, 8, 6, 6), B = cad14(F, h2, 0, b, [-9, -1.2, -1.1][a], [14, 4.8, 1.9][a], 8, 8, 6, 6);
    F.svg(h, dec24(F, h1, "ch26", A.axes() + A.courbe(f, "s-courbe", 0, b, 500)) + ligne(0, h1, F.W, h1, "s-lien") + `<g transform="translate(0 ${h1})">` + dec24(F, h2, "ci26", B.axes() + B.courbe(g, "s-escalier", 0, b, 700)) + "</g>"); F.etiq(F.W - 8, 13, "S_N", "analyse", "g"); F.etiq(F.W / 2, h1 + 15, "S_N'", "algebre", "c");
    F.tete(formule(T`u_n(x)=\frac{\sin(nx)}{${e === 1 ? "n" : `n^${e}`}}`) + n16(formule(T`u_n'(x)=${e === 1 ? T`\cos(nx)` : T`\frac{\cos(nx)}{${e === 2 ? "n" : "n^2"}}`}`)));
    F.phrase(T`En haut, la somme des $${N}$ premiers termes ; en bas, sa dérivée. ${[T`La somme tend vers une fonction en dents de scie, qui saute en $0$ et en $2\pi$. Les dérivées ne convergent même pas.`, T`La somme converge normalement, donc elle est continue. En bas, les dérivées montent sans limite près de $0$ : la courbe du haut y a une tangente verticale.`, T`Les deux séries convergent normalement : la somme est de classe $C^1$, et sa dérivée est la courbe du bas.`][a]}`);
    F.alt(`Somme partielle de ${N} termes de sinus de nx sur n puissance ${e}, et sa dérivée.`);
  };
};

/* 26.9 : la fonction zêta et son encadrement. */
FIGURES.zetafig = F => {
  let q = 10; const zeta = x => { let s = 0; for (let n = 1; n < 40; n++) s += n ** -x; return s + 40 ** (1 - x) / (x - 1) + .5 * 40 ** -x + x / 12 * 40 ** (-x - 1); }; F.regle(v => formule(`x=${vir(1 + v / 20, 2)}`), 1, 80, 1, q, v => { q = v; });
  return () => {
    const x = 1 + q / 20, h = 250, R = cad14(F, h, .7, 5.2, 0, 8, 10, 10, 22, 8), z = zeta(x), c = t => Math.min(t, 40), u = 1.02;
    let p = "", r = ""; for (let k = 0; k <= 300; k++) { const t = u + (5.2 - u) * (k / 300) ** 2; p += (k ? "L" : "M") + R.X(t).toFixed(1) + " " + R.Y(c(1 + 1 / (t - 1))).toFixed(1); r = "L" + R.X(t).toFixed(1) + " " + R.Y(c(1 / (t - 1))).toFixed(1) + r; }
    F.svg(h, dec24(F, h, "cj26", `<path class="s-bande" d="${p}${r}Z"/>` + ligne(2, R.Y(0), F.W - 2, R.Y(0), "s-axe") + ligne(R.X(1), 4, R.X(1), R.Y(0), "s-tiret") + ligne(R.X(.7), R.Y(1), R.X(5.2), R.Y(1), "s-lien") + R.courbe(t => c(zeta(t)), "s-courbe", u, 5.2, 600)) + (z < 8 ? rond(R.X(x), R.Y(z), 6, "temoin") : "")); [1, 2, 3, 4, 5].forEach(k => F.etiq(R.X(k), h - 9, String(k), "encre2", "c")); F.etiq(R.X(.7) + 2, R.Y(1) - 10, "1", "encre2", "d");
    F.tete(formule(T`\zeta(${vir(x, 2)})\approx${vir(z, 4)}`) + n16(formule(T`(x-1)\,\zeta(x)\approx${vir((x - 1) * z, 3)}`)));
    F.phrase(T`La courbe de $\zeta$ reste dans la bande, entre $\frac{1}{x-1}$ et $1+\frac{1}{x-1}$. ${x < 1.35 ? T`Près de $1$, la hauteur de la bande est négligeable devant $\frac{1}{x-1}$ : le produit $(x-1)\,\zeta(x)$ tend vers $1$.` : x > 3.5 ? T`Loin de $1$, il ne reste presque que le premier terme : $\zeta(x)\to1$.` : T`Approche $x$ de $1$, puis éloigne-le.`}`);
    F.alt(`Fonction zêta. En ${virg(x)}, elle vaut ${virg(z, 3)}, entre ${virg(1 / (x - 1), 3)} et ${virg(1 + 1 / (x - 1), 3)}.`);
  };
};

/* 26.10 : polynômes de Bernstein. */
FIGURES.bernsteinfig = F => {
  let i = 0, n = 6; const L = [{ n: T`$\left|x-\frac12\right|$`, f: x => Math.abs(x - .5) * 1.6 + .1 }, { n: "Zigzag", f: x => { const t = 3 * x; return .15 + .7 * Math.abs(t - 2 * Math.round(t / 2)); } }, { n: T`$\sqrt x$`, f: x => Math.sqrt(x) * .95 }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 150, 1, n, v => { n = v; });
  return () => {
    const { f } = L[i], h = 230, R = cad14(F, h, 0, 1, 0, 1.05, 14, 10, 22, 8), B = x => { if (x <= 0) return f(0); if (x >= 1) return f(1); return bin16(n, x).reduce((s, p, k) => s + p * f(k / n), 0); }, V = Array.from({ length: 121 }, (_, k) => B(k / 120)), S = Math.max(...V.map((y, k) => Math.abs(y - f(k / 120)))); let d = ""; V.forEach((y, k) => { d += (k ? "L" : "M") + R.X(k / 120).toFixed(1) + " " + R.Y(y).toFixed(1); });
    F.svg(h, R.axes() + R.courbe(f, "s-escalier", 0, 1, 300) + `<path class="s-courbe" fill="none" d="${d}"/>` + (n <= 20 ? Array.from({ length: n + 1 }, (_, k) => rond(R.X(k / n), R.Y(f(k / n)), 3.4, "dehors")).join("") : "")); F.etiq(R.X(1), h - 9, "1", "encre2", "c"); F.etiq(R.X(0) + 5, h - 9, "0", "encre2", "d");
    F.tete(formule(T`\|f-B_{${n}}\|_\infty\approx${vir(S, 3)}`) + n16(T`degré au plus ${formule(String(n))}`));
    F.phrase(T`En rose, une fonction continue ; en bleu, un polynôme de degré au plus $${n}$, le polynôme de Bernstein : une moyenne des valeurs $f\left(\frac kn\right)$, avec les poids de la loi binomiale $\mathcal{B}(n,x)$. Il arrondit les angles, mais il finit par suivre la courbe partout à la fois. La convergence est lente.`);
    F.alt(`Fonction continue et son polynôme de Bernstein de degré ${n}. Plus grand écart : ${virg(S, 3)}.`);
  };
};

/* Problème : la même recette, de la parabole à la montagne. */
FIGURES.montagnefig = F => {
  let w = 10, N = 8; const s = x => Math.abs(x - Math.round(x)); F.regle(v => formule(`w=${vir(v / 20, 2)}`), 1, 16, 1, w, v => { w = v; }); F.regle(v => T`étapes : ${formule(String(v))}`, 1, 12, 1, N, v => { N = v; });
  return () => {
    const W = w / 20, h = 260, n = 2048, S = x => { let r = 0, c = 1, t = x; for (let k = 0; k < N; k++) { r += c * s(t); c *= W; t *= 2; } return r; }, H = Array.from({ length: n + 1 }, (_, k) => S(k / n)), M = Math.max(...H), R = cad14(F, h, 0, 1, 0, Math.max(M * 1.06, .56), 10, 10, 20, 10); let d = ""; H.forEach((y, k) => { d += (k ? "L" : "M") + R.X(k / n).toFixed(2) + " " + R.Y(y).toFixed(2); });
    F.svg(h, `<path class="s-plan-f" d="${d}L${R.X(1).toFixed(1)} ${R.Y(0).toFixed(1)}L${R.X(0).toFixed(1)} ${R.Y(0).toFixed(1)}Z"/>` + ligne(2, R.Y(0), F.W - 2, R.Y(0), "s-axe")); F.etiq(R.X(1), h - 8, "1", "encre2", "c"); F.etiq(R.X(0) + 3, h - 8, "0", "encre2", "c");
    F.tete(formule(T`S_{${N - 1}}(x)=\sum_{n=0}^{${N - 1}}w^n\,s(2^nx)`) + n16(T`sommet ${formule(T`\approx${vir(M, 3)}`)}`));
    F.phrase((W === .25 ? T`$w=\frac14$ : les zigzags s'additionnent pour former une <strong>parabole</strong>, parfaitement lisse.` : W === .5 ? T`$w=\frac12$ : la courbe de Takagi. Elle est continue, mais elle n'est dérivable en aucun point.` : W < .25 ? T`$w<\frac14$ : les zigzags s'écrasent vite. La courbe garde un angle visible au milieu.` : W < .5 ? T`Entre $\frac14$ et $\frac12$, le sommet se creuse au milieu, et des angles apparaissent partout.` : T`$w>\frac12$ : les petits zigzags comptent de plus en plus. Le relief devient abrupt.`) + T` À chaque étape, on ajoute des dents deux fois plus serrées, dont la hauteur est multipliée par $w$.`);
    F.alt(`Somme de ${N} zigzags avec le facteur ${virg(W)}. Point le plus haut : ${virg(M, 3)}.`);
  };
};
