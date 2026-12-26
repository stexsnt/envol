"use strict";
/* Figures à manipuler de la passerelle (chapitre 0). Même cadre que js/figures.js (poserFigure). Réutilise dec, arcSvg (figures-calcul.js),
   vir, versFin (figures-techniques.js, figures-arithmetique.js), eg16, n16 (figures-probabilites.js), rad17, deg17, zero17 (figures-prehilbertiens.js). */
const trace0 = (g, x0, x1, X, Y, cl, n = 90, lo = -1e9, hi = 1e9) => { let d = "", b = false; for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, y = g(x); if (!isFinite(y) || y < lo || y > hi) { b = false; continue; } d += `${b ? "L" : "M"}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; b = true; } return `<path class="${cl}" fill="none" d="${d}"/>`; };

/* 0.1 : le chemin direct est plus court que le détour. */
FIGURES.racinefig = F => {
  let a = 3, b = 4; F.regle(v => formule(`a=${v}`), 0, 8, 1, a, v => { a = v; }); F.regle(v => formule(`b=${v}`), 0, 8, 1, b, v => { b = v; });
  return () => {
    const u = Math.min(26, (F.W - 110) / 8.5), h = 8 * u + 46, x0 = (F.W - 8 * u) / 2 + 14, y0 = h - 30, A = [x0, y0], B = [x0 + a * u, y0], C = [x0 + a * u, y0 - b * u], c = Math.hypot(a, b);
    F.svg(h, ligne(x0 - 8, y0, x0 + 8 * u + 8, y0, "s-axe") + ligne(...A, ...B, "s-lim") + ligne(...B, ...C, "s-lim") + ligne(...A, ...C, "s-escalier") + rond(...A, 4) + rond(...B, 4) + rond(...C, 4));
    if (a) F.etiq((A[0] + B[0]) / 2, y0 + 14, "a", "analyse", "c"); if (b) F.etiq(B[0] + 9, (B[1] + C[1]) / 2, "b", "analyse"); if (a && b) F.etiq((A[0] + C[0]) / 2 - 8 - 6 * b / c, (A[1] + C[1]) / 2 - 12, T`\sqrt{a^2+b^2}`, "algebre", "g");
    F.tete(formule(T`a+b=${a + b}`) + n16(formule(T`\sqrt{${a * a}+${b * b}}${eg16(c, 2)}`)));
    F.phrase(a && b ? T`En bleu, le détour : $a+b=${a + b}$. En rose, le chemin direct : $\sqrt{a^2+b^2}${eg16(c, 2)}$. La racine d'une somme de carrés n'est pas la somme des nombres.` : T`Quand l'un des deux nombres est nul, le triangle est aplati : les deux longueurs sont égales. C'est le seul cas.`);
    F.alt(`Triangle rectangle de côtés ${a} et ${b}. L'hypoténuse mesure ${virg(c)}, le détour ${a + b}.`);
  };
};

/* 0.2 : trois découpages d'un carré. */
FIGURES.identitefig = F => {
  let i = 0, b = 35; F.choix([T`$(a+b)^2$`, T`$(a-b)^2$`, T`$a^2-b^2$`], 0, k => { i = k; }); F.regle(v => formule(T`\frac ba=${vir(v / 100, 2)}`), 15, 60, 5, b, v => { b = v; });
  return () => {
    const q = b / 100, L = Math.min(230, F.W - 80), a = i === 0 ? L / (1 + q) : L * (i === 2 ? .72 : 1), B = a * q, h = i === 2 ? a + B + 34 : L + 34, x0 = (F.W - (i === 2 ? a : L)) / 2, y0 = 24, R = (x, y, w, k, c) => `<rect class="${c}" x="${(x0 + x).toFixed(1)}" y="${(y0 + y).toFixed(1)}" width="${w.toFixed(1)}" height="${k.toFixed(1)}"/>`;
    let s; if (i === 0) { s = R(0, 0, a, a, "s-plan-f") + R(a, a, B, B, "s-plan-g") + R(a, 0, B, a, "s-case") + R(0, a, a, B, "s-case"); }
    else if (i === 1) { s = R(0, 0, a, a, "s-case") + R(0, 0, a - B, a - B, "s-plan-f") + R(a - B, a - B, B, B, "s-plan-g") + ligne(x0 + a - B, y0, x0 + a - B, y0 + a, "s-axe") + ligne(x0, y0 + a - B, x0 + a, y0 + a - B, "s-axe"); }
    else { s = R(0, 0, a - B, a, "s-plan-f") + R(a - B, 0, B, a - B, "s-plan-g") + `<rect class="s-tiret" x="${x0 + a - B}" y="${y0 + a - B}" width="${B}" height="${B}"/>` + `<rect class="s-tiret" x="${x0}" y="${y0 + a}" width="${a - B}" height="${B}"/>`; }
    F.svg(h, s); const E = (x, y, t, c = "encre") => F.etiq(x0 + x, y0 + y, t, c, "c");
    if (i === 0) { E(a / 2, a / 2, "a^2"); E(a + B / 2, a + B / 2, "b^2"); E(a + B / 2, a / 2, "ab"); E(a / 2, a + B / 2, "ab"); E(a / 2, -12, "a", "encre2"); E(a + B / 2, -12, "b", "encre2"); }
    else if (i === 1) { E((a - B) / 2, (a - B) / 2, "(a-b)^2"); E(a - B / 2, a - B / 2, "b^2"); E((a - B) / 2, -12, "a-b", "encre2"); E(a - B / 2, -12, "b", "encre2"); }
    else { E((a - B) / 2, a / 2, T`a(a-b)`); E((a - B) / 2, -12, "a-b", "encre2"); E(a - B / 2, -12, "b", "encre2"); E(-12, a / 2, "a", "encre2"); E(-12, a + B / 2, "b", "encre2"); }
    F.tete(formule([T`(a+b)^2=a^2+2ab+b^2`, T`(a-b)^2=a^2-2ab+b^2`, T`a^2-b^2=(a-b)(a+b)`][i]));
    F.phrase([T`Le grand carré a pour côté $a+b$. Il contient un carré d'aire $a^2$, un carré d'aire $b^2$, et <strong>deux</strong> rectangles d'aire $ab$ : c'est le double produit.`, T`Le grand carré a pour côté $a$. On retire deux bandes d'aire $ab$, celle de droite et celle du bas. Le petit carré rose, d'aire $b^2$, a été retiré deux fois : il faut le remettre une fois.`, T`Dans un carré de côté $a$, on enlève un coin d'aire $b^2$. On coupe la partie rose, large de $b$ et haute de $a-b$, et on la tourne : placée sous le rectangle bleu, elle le prolonge. On obtient un rectangle de côtés $a-b$ et $a+b$.`][i]);
    F.alt(["Carré de côté a plus b, découpé en quatre morceaux.", "Carré de côté a, avec un carré de côté a moins b et deux bandes.", "Carré de côté a privé d'un coin de côté b, découpé en deux rectangles."][i]);
  };
};

/* 0.3 : élever au carré ajoute les points communs avec l'autre branche. */
FIGURES.fantomefig = F => {
  let c = 7; F.regle(v => formule(`c=${v}`), 0, 13, 1, c, v => { c = v; });
  return () => {
    const x0 = -8, x1 = 8, y0 = -4, y1 = 5, W = Math.min(F.W, 560), o = (F.W - W) / 2, X = x => o + 8 + (x - x0) * (W - 16) / (x1 - x0), h = 250, Y = y => h - 8 - (y - y0) * (h - 16) / (y1 - y0), D = 4 * c - 3;
    let s = ligne(X(x0), Y(0), X(x1), Y(0), "s-axe") + ligne(X(0), Y(y0), X(0), Y(y1), "s-axe") + trace0(x => Math.sqrt(x + c), -c, x1, X, Y, "s-courbe", 160, y0, y1).replace('d="', `d="M${X(Math.max(-c, x0)).toFixed(1)} ${Y(Math.sqrt(Math.max(0, x0 + c))).toFixed(1)}`) + trace0(x => -Math.sqrt(x + c), Math.max(-c, x0), x1, X, Y, "s-tiret", 160, y0, y1) + trace0(x => x + 1, x0, x1, X, Y, "s-escalier", 90, y0, y1);
    const L = D >= 0 ? [(-1 + Math.sqrt(D)) / 2, (-1 - Math.sqrt(D)) / 2] : [], bon = L.filter(x => x + 1 >= -1e-9), faux = L.filter(x => x + 1 < -1e-9); bon.forEach(x => { s += rond(X(x), Y(x + 1), 6.5, "garde"); }); faux.forEach(x => { s += rond(X(x), Y(x + 1), 6.5, "dehors"); }); F.svg(h, s);
    F.etiq(X(x1) - 4, Y(Math.min(4.5, Math.sqrt(x1 + c))) + (c > 11 ? 26 : 18), T`\sqrt{x+c}`, "analyse", "g"); F.etiq(X(x1) - 4, Y(-Math.min(3.4, Math.sqrt(x1 + c))) - 16, T`-\sqrt{x+c}`, "analyse", "g");
    F.tete(formule(T`\sqrt{${c ? `x+${c}` : "x"}}=x+1`)); const v = x => vir(zero17(x), 2), e = x => eg16(zero17(x), 2).trim();
    F.phrase(D < 0 ? T`La droite rose ne coupe aucune des deux branches : ni l'équation de départ, ni l'équation élevée au carré n'ont de solution.` : T`Au carré, on obtient $x+c=(x+1)^2$ : les points communs de la droite rose avec les <strong>deux</strong> branches. ${bon.length === 2 ? T`Ici, ils sont tous les deux sur la branche pleine : $x${e(bon[0])}$ et $x${e(bon[1])}$ sont solutions.` : T`Le point bleu, $x${e(bon[0])}$, est une vraie solution. Le point rose, $x${e(faux[0])}$, est sur la branche en pointillé : c'est une solution fantôme, car $x+1$ y est négatif.`}`);
    F.alt(`Courbes de racine de x plus ${c}, de son opposée, et de la droite d'équation y égale x plus 1. ${L.length ? `${bon.length} vraie solution, ${faux.length} solution fantôme.` : "Aucun point commun."}`);
  };
};

/* 0.4 : comparer exp(x) et x^n en comparant leurs logarithmes. */
FIGURES.coursefig = F => {
  let n = 4; F.regle(v => formule(`n=${v}`), 1, 12, 1, n, v => { n = v; });
  return () => {
    let r = 0; if (n >= 3) { r = 3 * n * Math.log(n + 1); for (let k = 0; k < 60; k++) r -= (r - n * Math.log(r)) / (1 - n / r); } const x1 = Math.max(12, r * 1.35), W = Math.min(F.W, 600), o = (F.W - W) / 2, h = 250, X = x => o + 12 + x * (W - 66) / x1, Y = y => h - 22 - y * (h - 44) / x1;
    let s = ligne(X(0), Y(0), X(x1) + 10, Y(0), "s-axe") + ligne(X(0), Y(0) + 6, X(0), 8, "s-axe") + trace0(x => x, 0, x1, X, Y, "s-courbe", 2) + trace0(x => n * Math.log(x), 1, x1, X, Y, "s-escalier", 140); if (r) s += ligne(X(r), Y(0), X(r), Y(r), "s-tiret") + rond(X(r), Y(r), 6, "temoin"); F.svg(h, s);
    F.etiq(X(x1) + 6, Y(x1) + 4, "x", "analyse"); F.etiq(X(x1) + 6, Math.max(Y(n * Math.log(x1)), Y(x1) + 26), T`${n === 1 ? "" : n}\ln x`, "algebre"); if (r) F.etiq(X(r), Y(0) + 13, T`${vir(r, 1)}`, "encre2", "c");
    F.tete(formule(T`e^x>x^{${n}}\iff x>${n === 1 ? "" : n}\ln x`).replace("x^{1}", "x"));
    F.phrase((n < 3 ? T`Pour $n=${n}$, la droite reste au-dessus de la courbe rose : $e^x>${n === 1 ? "x" : "x^2"}$ pour tout $x>0$.` : T`Pour $n=${n}$, $x^{${n}}$ l'emporte pendant un moment. Mais à partir de $x\approx${vir(r, 1)}$, l'exponentielle repasse devant, et elle y reste.`) + T` Plus $n$ est grand, plus il faut attendre. Mais une droite finit toujours par dépasser un multiple de $\ln x$.`);
    F.alt(`La droite y égale x et la courbe de ${n} fois logarithme de x. ${r ? `Elles se coupent pour la dernière fois vers x égale ${virg(r, 1)}.` : "La droite reste au-dessus."}`);
  };
};

/* 0.5 : une tangente qui glisse, et la dérivée dessous. */
FIGURES.pentefig = F => {
  let i = 0, x = -12; const L = [{ n: T`$x^3-3x$`, f: x => x ** 3 - 3 * x, d: x => 3 * x * x - 3, a: -2.2, b: 2.2, z: [-1, 1] }, { n: T`$x^3$`, f: x => x ** 3, d: x => 3 * x * x, a: -1.6, b: 1.6, z: [0] }, { n: T`$xe^{-x}$`, f: x => x * Math.exp(-x), d: x => (1 - x) * Math.exp(-x), a: -.8, b: 4, z: [1] }];
  F.choix(L.map(l => l.n), 0, k => { i = k; }); F.regle(v => { const l = L[i]; return formule(`x=${vir(Math.max(l.a, Math.min(l.b, v / 10)), 1)}`); }, -22, 40, 1, x, v => { x = v; });
  return () => {
    const l = L[i], t = Math.max(l.a, Math.min(l.b, x / 10)), W = Math.min(F.W, 560), o = (F.W - W) / 2, H = 170, h = 2 * H + 6, X = x => o + 10 + (x - l.a) * (W - 34) / (l.b - l.a), pts = Array.from({ length: 81 }, (_, k) => l.a + (l.b - l.a) * k / 80), ech = (g, y) => { const v = pts.map(g), lo = Math.min(0, ...v), hi = Math.max(0, ...v), Y = u => y + H - 12 - (u - lo) * (H - 28) / (hi - lo); Y.lo = lo; Y.hi = hi; return Y; }, Y1 = ech(l.f, 0), Y2 = ech(l.d, H + 6), p = zero17(l.d(t)), q = (l.b - l.a) * .16;
    let s = ligne(X(l.a), Y1(0), X(l.b) + 8, Y1(0), "s-axe") + ligne(X(l.a), Y2(0), X(l.b) + 8, Y2(0), "s-axe"); pts.slice(0, -1).forEach((u, k) => { if (l.d((u + pts[k + 1]) / 2) > 0) s += `<rect class="s-bande" x="${X(u).toFixed(1)}" y="4" width="${(X(pts[k + 1]) - X(u) + .4).toFixed(1)}" height="${h - 8}"/>`; });
    let k = q; while (k > .05 && (Math.abs(p * k) > (Y1.hi - Y1.lo) * .42)) k *= .9; s += trace0(l.f, l.a, l.b, X, Y1, "s-courbe") + trace0(l.d, l.a, l.b, X, Y2, "s-escalier") + ligne(X(t - k), Y1(l.f(t) - p * k), X(t + k), Y1(l.f(t) + p * k), "s-seuil") + ligne(X(t), Y1(l.f(t)), X(t), Y2(p), "s-tiret") + rond(X(t), Y1(l.f(t)), 6, "garde") + rond(X(t), Y2(p), 6, "temoin"); F.svg(h, s);
    F.etiq(X(l.b) - 2, Y1(l.f(l.b)) + (i === 2 ? -14 : 12), "f", "analyse", i === 2 ? "g" : "d"); F.etiq(X(l.b) - 2, Y2(l.d(l.b)) + (i === 2 ? 14 : 12), "f'", "algebre", i === 2 ? "g" : "d");
    F.tete(formule(T`f(x)${eg16(zero17(l.f(t)), 2)}`) + n16(formule(T`f'(x)${eg16(p, 2)}`)));
    F.phrase(T`En haut, $f$ et sa tangente. En bas, $f'$, la pente de cette tangente. ` + (Math.abs(p) < 1e-9 ? (i === 1 ? T`Ici, $f'(x)=0$, mais $f'$ ne change pas de signe : il n'y a pas d'extremum.` : T`Ici, $f'(x)=0$ et $f'$ change de signe : $f$ a un extremum local.`) : p > 0 ? T`Ici, la pente est positive : $f$ monte. C'est le cas sur les bandes colorées.` : T`Ici, la pente est négative : $f$ descend.`));
    F.alt(`Courbe d'une fonction et de sa dérivée. En x égale ${virg(t, 1)}, la pente vaut ${virg(p)}.`);
  };
};

/* 0.6 : intégration par parties, deux aires dans un rectangle. La courbe est le chemin du point (u(t), v(t)). */
FIGURES.partiesfig = F => {
  let i = 0, b = 100; const L = [{ n: T`$u(t)=t$ et $v(t)=e^t-1$`, u: t => t, v: t => Math.exp(t) - 1, m: 1.5, B: b => b * (Math.exp(b) - 1) - (Math.exp(b) - 1 - b) }, { n: T`$u(t)=t$ et $v(t)=\sin t$`, u: t => t, v: t => Math.sin(t), m: 1.5, B: b => b * Math.sin(b) + Math.cos(b) - 1 }];
  F.choix(L.map(l => l.n), 0, k => { i = k; }); F.regle(v => formule(`b=${vir(v / 100, 2)}`), 20, 150, 5, b, v => { b = v; });
  return () => {
    const l = L[i], B = b / 100, W = Math.min(F.W - 40, 380), o = (F.W - W) / 2, h = 260, vm = l.v(l.m), X = x => o + 20 + x * (W - 60) / l.m, Y = y => h - 28 - y * (h - 56) / vm, P = []; for (let k = 0; k <= 60; k++) { const t = B * k / 60; P.push(`${X(l.u(t)).toFixed(1)} ${Y(l.v(t)).toFixed(1)}`); }
    const U = l.u(B), V = l.v(B), a1 = l.B(B), tot = U * V; let s = `<path class="s-plan-f" d="M${P.join("L")}L${X(0).toFixed(1)} ${Y(V).toFixed(1)}Z"/><path class="s-plan-g" d="M${P.join("L")}L${X(U).toFixed(1)} ${Y(0).toFixed(1)}Z"/>` + ligne(X(0), Y(0), X(l.m) + 14, Y(0), "s-axe") + ligne(X(0), Y(0), X(0), 6, "s-axe") + rond(X(U), Y(V), 6, "temoin"); F.svg(h, s);
    F.etiq(X(l.m) + 18, Y(0), "u", "encre2"); F.etiq(X(0) - 10, 12, "v", "encre2", "c"); F.etiq(X(U), Y(0) + 13, "u(b)", "encre2", "c"); if (V > vm * .16) F.etiq(X(0) - 5, Y(V), "v(b)", "encre2", "g"); if (B > .75) { F.etiq(X(U * .3), Y(V * .72), T`\int uv'`, "analyse", "c"); F.etiq(X(U * .74), Y(V * (i ? .28 : .17)), T`\int u'v`, "algebre", "c"); }
    F.tete(formule(T`u(b)v(b)${eg16(tot, 2)}`) + `<span style="color:var(--analyse)">${formule(eg16(a1, 2).replace(/^=/, T`\int uv'=`).replace(/^\\approx/, T`\int uv'\approx`))}</span>` + n16(formule(eg16(tot - a1, 2).replace(/^=/, T`\int u'v=`).replace(/^\\approx/, T`\int u'v\approx`))));
    F.phrase(T`Quand $t$ va de $0$ à $b$, le point $(u(t),v(t))$ parcourt la courbe. Il coupe en deux le rectangle d'aire $u(b)v(b)$. L'aire bleue est $\int_0^bu(t)v'(t)\,\mathrm{d}t$, l'aire rose est $\int_0^bu'(t)v(t)\,\mathrm{d}t$. Si l'une est facile à calculer, on connaît l'autre.`);
    F.alt(`Un rectangle d'aire ${virg(tot)} coupé en deux par une courbe : une aire de ${virg(a1)} et une aire de ${virg(tot - a1)}.`);
  };
};

/* 0.7 : un point du cercle et ses symétriques. */
FIGURES.associesfig = F => {
  let i = 0, a = 35; const L = [{ n: T`$\pi-x$`, g: x => Math.PI - x, c: T`\cos(\pi-x)=-\cos x`, s: T`\sin(\pi-x)=\sin x`, t: "Symétrie par rapport à l'axe vertical : l'abscisse change de signe, l'ordonnée ne change pas.", ax: [0, 1] }, { n: T`$-x$`, g: x => -x, c: T`\cos(-x)=\cos x`, s: T`\sin(-x)=-\sin x`, t: "Symétrie par rapport à l'axe horizontal : l'abscisse ne change pas, l'ordonnée change de signe.", ax: [1, 0] }, { n: T`$\pi+x$`, g: x => Math.PI + x, c: T`\cos(\pi+x)=-\cos x`, s: T`\sin(\pi+x)=-\sin x`, t: "Symétrie par rapport au centre : les deux coordonnées changent de signe.", ax: null }, { n: T`$\frac\pi2-x$`, g: x => Math.PI / 2 - x, c: T`\cos\left(\frac\pi2-x\right)=\sin x`, s: T`\sin\left(\frac\pi2-x\right)=\cos x`, t: T`Symétrie par rapport à la droite $y=x$ : l'abscisse et l'ordonnée s'échangent.`, ax: [Math.SQRT1_2, Math.SQRT1_2] }];
  F.choix(L.map(l => l.n), 0, k => { i = k; }); F.regle(v => `${formule("x")} : ${deg17(v)}`, 0, 360, 5, a, v => { a = v; });
  return () => {
    const l = L[i], R = Math.min(112, F.W / 2 - 46), h = 2 * R + 52, cx = F.W / 2, cy = h / 2, x = rad17(a), y = l.g(x), P = (t, r = R) => [cx + r * Math.cos(t), cy - r * Math.sin(t)], M = P(x), N = P(y);
    let s = ligne(cx - R - 16, cy, cx + R + 16, cy, "s-axe") + ligne(cx, cy - R - 16, cx, cy + R + 16, "s-axe") + `<circle class="s-cercle" cx="${cx}" cy="${cy}" r="${R}"/>`; if (l.ax) s += ligne(cx - l.ax[0] * (R + 18), cy + l.ax[1] * (R + 18), cx + l.ax[0] * (R + 18), cy - l.ax[1] * (R + 18), "s-tiret");
    const pr = (Q, c) => ligne(Q[0], Q[1], Q[0], cy, c) + ligne(Q[0], Q[1], cx, Q[1], c); s += pr(M, "s-lien") + pr(N, "s-lien") + ligne(cx, cy, ...M, "s-lim") + ligne(cx, cy, ...N, "s-seuil") + rond(...M, 6.5, "garde") + rond(...N, 6.5, "temoin"); F.svg(h, s);
    const meme = Math.hypot(M[0] - N[0], M[1] - N[1]) < 26, e1 = P(x, R + 17), e2 = P(y, R + 17); F.etiq(...e1, "M", "analyse", "c"); if (!meme) F.etiq(...e2, "M'", "algebre", "c");
    F.tete(`<span style="color:var(--analyse)">${formule(T`(\cos x,\sin x)\approx(${vir(zero17(Math.cos(x)), 2)}\,;\,${vir(zero17(Math.sin(x)), 2)})`)}</span>`); F.phrase(T`En bleu, le point $M$ associé à $x$. En rose, le point $M'$ associé à ${l.n}. ${l.t} Donc $${l.c}$ et $${l.s}$.`);
    F.alt(`Cercle trigonométrique. Le point associé à ${a} degrés et son symétrique.`);
  };
};

/* 0.8 : une implication est une inclusion. On teste des valeurs de x. */
FIGURES.sensfig = F => {
  let i = 0, x = 25; const L = [{ p: "x>2", q: "x^2>4", P: x => x > 2, Q: x => x * x > 4 }, { p: "x^2=x", q: "x=1", P: x => x === 0 || x === 1, Q: x => x === 1 }, { p: T`|x|<2`, q: "x^2<4", P: x => Math.abs(x) < 2, Q: x => x * x < 4 }, { p: "x>-1", q: "x<3", P: x => x > -1, Q: x => x < 3 }];
  F.choix(L.map(l => T`$${l.p}$ et $${l.q}$`), 0, k => { i = k; }); F.regle(v => formule(`x=${vir(v / 10, 1)}`), -40, 40, 5, x, v => { x = v; });
  return () => {
    const l = L[i], W = Math.min(F.W, 560), o = (F.W - W) / 2, h = 168, X = v => o + 34 + (v + 4.4) * (W - 48) / 8.8, y1 = 38, y2 = 96, t = x / 10, G = Array.from({ length: 881 }, (_, k) => (k - 440) / 100);
    const bande = (g, y, c) => { let s = ligne(X(-4.4), y, X(4.4), y, "s-axe"), d = null; const pas = (a, b) => { s += b - a < .03 ? rond(X((a + b) / 2), y, 6, c === "s-zone" ? "garde" : "dehors") : `<rect class="${c}" x="${X(a).toFixed(1)}" y="${y - 9}" width="${(X(b) - X(a)).toFixed(1)}" height="18"/>`; }; G.forEach((v, k) => { if (g(v)) { if (d === null) d = v; } else if (d !== null) { pas(d, G[k - 1]); d = null; } }); if (d !== null) pas(d, 4.4); return s; };
    let s = bande(l.P, y1, "s-zone") + bande(l.Q, y2, "s-plan-g"); for (let v = -4; v <= 4; v++) s += ligne(X(v), 124, X(v), 130, "s-axe"); s += ligne(X(t), 14, X(t), 124, "s-tiret") + rond(X(t), 124, 5.5, "temoin"); F.svg(h, s);
    F.etiq(X(-4.4) - 14, y1, "P", "analyse", "c"); F.etiq(X(-4.4) - 14, y2, "Q", "algebre", "c"); for (let v = -4; v <= 4; v += 2) F.etiq(X(v), 146, String(v), "encre2", "c");
    const p = l.P(t), q = l.Q(t), S = G.filter((_, k) => k % 5 === 0), pq = S.every(v => !l.P(v) || l.Q(v)), qp = S.every(v => !l.Q(v) || l.P(v)), vf = b => (b ? "vraie" : "fausse");
    F.tete(`<span style="color:var(--analyse)">${formule("P")} : ${formule(l.p)}, ${vf(p)}</span>` + n16(`${formule("Q")} : ${formule(l.q)}, ${vf(q)}`));
    F.phrase((p === q ? T`Pour $x=${vir(t, 1)}$, les deux conditions sont ${p ? "vraies" : "fausses"} : ce $x$ ne contredit rien. ` : p ? T`$x=${vir(t, 1)}$ vérifie $P$ sans vérifier $Q$ : c'est un contre-exemple à $P\Rightarrow Q$. ` : T`$x=${vir(t, 1)}$ vérifie $Q$ sans vérifier $P$ : c'est un contre-exemple à $Q\Rightarrow P$. `) + (pq && qp ? T`Les deux bandes sont identiques : $P\Leftrightarrow Q$.` : pq ? T`La bande de $P$ est contenue dans celle de $Q$ : $P\Rightarrow Q$ est vraie pour tout $x$. La réciproque ne l'est pas.` : qp ? T`La bande de $Q$ est contenue dans celle de $P$ : $Q\Rightarrow P$ est vraie pour tout $x$. La réciproque ne l'est pas.` : T`Aucune des deux bandes ne contient l'autre : aucune des deux implications n'est vraie pour tout $x$.`));
    F.alt(`Deux bandes sur un axe : les réels qui vérifient P, puis ceux qui vérifient Q. Pour x égale ${virg(t, 1)}, P est ${vf(p)} et Q est ${vf(q)}.`);
  };
};

/* 0.9 : la récurrence, avec des dominos. */
FIGURES.dominofig = F => {
  let i = 0, k = 4; F.choix(["Tout est démontré", "Sans initialisation", "Une hérédité qui échoue"], 0, v => { i = v; }); F.regle(v => `rang particulier : ${formule(String(v))}`, 1, 8, 1, k, v => { k = v; });
  return () => {
    const n = 10, W = Math.min(F.W, 560), o = (F.W - W) / 2, h = 128, p = (W - 46) / n, H = Math.min(62, p * 1.6), y = 92, X = j => o + 12 + j * p, tombe = j => (i === 0 ? true : i === 1 ? false : j <= k); let s = ligne(o + 2, y, o + W - 2, y, "s-axe");
    for (let j = 0; j < n; j++) { const f = tombe(j), der = i === 2 && j === k, a = f ? (der ? 90 : 58) : 0, w = Math.max(5, p * .2), l = der ? Math.min(H, p * .8) : H; s += `<rect class="${f ? "s-plan-f" : "s-case"}" x="${X(j).toFixed(1)}" y="${y - l}" width="${w.toFixed(1)}" height="${l}" transform="rotate(${a} ${(X(j) + w).toFixed(1)} ${y})"/>`; }
    F.svg(h, s); for (let j = 0; j < n; j++) F.etiq(X(j) + p * .1, y + 15, String(j), i === 2 && j === k + 1 ? "algebre" : "encre2", "c"); F.etiq(o + W - 12, y - H - 6, T`\cdots`, "encre2", "c");
    F.tete(`<span>${formule("P(0)")}${i === 1 ? " non vérifiée" : " vraie"}</span>` + n16(i === 2 ? formule(T`P(${k})\Rightarrow P(${k + 1})`) + " fausse" : formule(T`P(n)\Rightarrow P(n+1)`) + " vraie"));
    F.phrase([T`Le premier domino tombe, et chacun fait tomber le suivant : ils tombent tous. $P(n)$ est vraie pour tout $n\in\mathbb{N}$. Par exemple, $P(${k})$ est vraie.`, T`Chaque domino ferait tomber le suivant, mais personne n'a poussé le premier. On ne sait rien, pas même pour $P(${k})$.`, T`Le passage de $${k}$ à $${k + 1}$ n'est pas démontré. $P(0)$, …, $P(${k})$ sont vraies, et l'on ne sait rien à partir du rang $${k + 1}$. Un seul maillon manque, et la chaîne s'arrête.`][i].replace("$P(0)$, …, $P(1)$", "$P(0)$ et $P(1)$"));
    F.alt(["Tous les dominos tombent.", "Aucun domino ne tombe.", `Les dominos tombent jusqu'au rang ${k}, puis s'arrêtent.`][i]);
  };
};
