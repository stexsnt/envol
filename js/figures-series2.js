"use strict";
/* Figures à manipuler du chapitre 22. Même cadre que js/figures.js (poserFigure). Réutilise cad14 (figures-integration.js), vir, versFin
   (figures-techniques.js, figures-arithmetique.js), boite15 (figures-denombrement.js), eg16, n16 (figures-probabilites.js), pas18 (figures-series.js). */
const grad22 = (F, R, h, N) => { const pas = pas18(N); for (let k = pas; k <= N; k += pas) F.etiq(R.X(k), h - 10, mil(k), "encre2", "c"); };

/* 22.1 : l'encadrement de la somme se referme bien avant les sommes partielles. */
FIGURES.resteintfig = F => {
  let i = 1, n = 5; const L = [{ n: T`$\frac{1}{k\sqrt k}$`, a: 1.5, s: 2.612375349 }, { n: T`$\frac{1}{k^2}$`, a: 2, s: Math.PI ** 2 / 6 }, { n: T`$\frac{1}{k^3}$`, a: 3, s: 1.202056903 }];
  F.choix(L.map(l => l.n), 1, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 20, 1, n, v => { n = v; });
  return () => {
    const l = L[i], I = x => 1 / ((l.a - 1) * x ** (l.a - 1)), S = [0]; for (let k = 1; k <= 20; k++) S.push(S[k - 1] + k ** -l.a); const N = Math.max(n, 8), h = 240, hi = S[1] + I(1), R = cad14(F, h, 0, N + .6, Math.min(.9, S[1]), hi + (hi - 1) * .06, 12, 10, 24, 10); let s = ligne(2, h - 24, F.W - 2, h - 24, "s-axe") + ligne(4, R.Y(l.s), F.W - 4, R.Y(l.s), "s-seuil");
    const e = Math.min(9, (F.W - 22) / N * .3); for (let k = 1; k <= N; k++) { const a = R.Y(S[k] + I(k)), b = R.Y(S[k] + I(k + 1)); s += ligne(R.X(k), R.Y(S[k]), R.X(k), b, "s-lien") + boite15(R.X(k) - e, a, 2 * e, Math.max(b - a, 1.5), k === n ? "s-plan-g" : "s-plan-f") + rond(R.X(k), R.Y(S[k]), k === n ? 6 : 3.5, k === n ? "temoin" : "garde"); }
    F.svg(h, s); grad22(F, R, h, N); const m = S[n] + (I(n) + I(n + 1)) / 2;
    F.tete(formule(T`S_{${n}}\approx${vir(S[n], 4)}`) + n16(formule(T`S\approx${vir(l.s, 4)}`)));
    F.phrase(T`Les points sont les sommes partielles. Chaque boîte va de $S_n+\int_{n+1}^{+\infty}f$ à $S_n+\int_n^{+\infty}f$ : la somme $S$, le trait rose, est toujours dedans. Pour $n=${n}$, il manque $${vir(l.s - S[n], 4)}$ à $S_n$. Le milieu de la boîte vaut $${vir(m, 4)}$ : son erreur n'est que de $${vir(Math.abs(m - l.s), Math.abs(m - l.s) < 1e-4 ? 6 : 4)}$.`);
    F.alt(`Sommes partielles et encadrement de la somme jusqu'au rang ${N}. Au rang ${n}, la somme partielle vaut ${virg(S[n], 4)} et le milieu de l'encadrement ${virg(m, 4)}.`);
  };
};

/* 22.2 : le quotient de deux termes consécutifs. */
FIGURES.quotientfig = F => {
  let i = 0, n = 5; const L = [{ n: T`$\frac{n^2}{2^n}$`, q: k => ((k + 1) / k) ** 2 / 2, u: 1 / 2, l: .5, t: T`\frac12`, p: T`Il passe sous $1$, puis s'approche de $\frac12$ : la série converge, presque aussi vite qu'une série géométrique de raison $\frac12$.` }, { n: T`$\frac{5^n}{n!}$`, q: k => 5 / (k + 1), u: 5, l: 0, t: "0", p: T`Les premiers termes grandissent, puis le quotient descend vers $0$ : la série converge. Ce qui se passe au début ne compte pas.` }, { n: T`$\frac{n!}{n^n}$`, q: k => (k / (k + 1)) ** k, u: 1, l: Math.exp(-1), t: T`\frac1e`, p: T`Il tend vers $\frac1e\approx0{,}368$ : la série converge.` }, { n: T`$\frac1n$`, q: k => k / (k + 1), u: 1, l: 1, t: "1", p: T`Il est toujours inférieur à $1$, mais il tend vers $1$ : la règle ne dit rien. Cette série diverge.` }, { n: T`$\frac{(1{,}2)^n}{n}$`, q: k => 1.2 * k / (k + 1), u: 1.2, l: 1.2, t: "1{,}2", p: T`Il finit par dépasser $1$ : les termes finissent par grandir, et la série diverge grossièrement.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 30, 1, n, v => { n = v; });
  return () => {
    const l = L[i], N = Math.max(n, 10), Qk = Array.from({ length: N }, (_, k) => l.q(k + 1)), h = 230, R = cad14(F, h, 0, N + .6, 0, Math.max(1.35, ...Qk) * 1.05, 14, 10, 24, 8); let u = l.u; for (let k = 1; k < n; k++) u *= l.q(k);
    let s = `<rect class="s-bande" x="0" y="${R.Y(1).toFixed(1)}" width="${F.W}" height="${(R.Y(0) - R.Y(1)).toFixed(1)}"/>` + R.axes() + ligne(4, R.Y(1), F.W - 4, R.Y(1), "s-seuil") + (l.l && l.l !== 1 ? ligne(4, R.Y(l.l), F.W - 4, R.Y(l.l), "s-tiret") : "");
    Qk.forEach((v, k) => { s += rond(R.X(k + 1), R.Y(v), k + 1 === n ? 6.5 : 4, k + 1 === n ? "temoin" : "garde"); }); F.svg(h, s); grad22(F, R, h, N); F.etiq(R.X(0) + 4, R.Y(1) - 11, "1", "algebre");
    F.tete(formule(T`\frac{u_{${n + 1}}}{u_{${n}}}${eg16(l.q(n), 3)}`) + n16(formule(T`u_{${n}}${u < 1e-3 ? "<0{,}001" : u >= 1e5 ? ">100\\,000" : eg16(u, 3)}`)));
    F.phrase(T`Chaque point est le quotient $\frac{u_{n+1}}{u_n}$. Dans la bande colorée, les termes diminuent. ${l.p}`);
    F.alt(`Quotients de deux termes consécutifs jusqu'au rang ${N}. Au rang ${n}, le quotient vaut ${virg(l.q(n), 3)}.`);
  };
};

/* 22.3 : un pas en avant, un pas en arrière. */
FIGURES.zigzagfig = F => {
  let i = 0, N = 5; const L = [{ n: T`$\frac{1}{n+1}$`, a: k => 1 / (k + 1), s: Math.LN2 }, { n: T`$\frac{1}{\sqrt{n+1}}$`, a: k => 1 / Math.sqrt(k + 1), s: .6048986434 }, { n: T`$\frac{1}{(n+1)^2}$`, a: k => 1 / (k + 1) ** 2, s: Math.PI ** 2 / 12 }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 0, 11, 1, N, v => { N = v; });
  return () => {
    const l = L[i], S = [0]; for (let k = 0; k <= 12; k++) S.push(S[k] + (k % 2 ? -1 : 1) * l.a(k)); const e = 19, h = 13 * e + 40, X = x => 16 + x * (F.W - 32), y = k => 16 + k * e, m = (S[N + 1] + S[N + 2]) / 2, a = Math.min(S[N + 1], S[N + 2]), b = Math.max(S[N + 1], S[N + 2]);
    let s = `<rect class="s-bande" x="${X(a).toFixed(1)}" y="4" width="${(X(b) - X(a)).toFixed(1)}" height="${(h - 30).toFixed(1)}"/>` + ligne(X(0), 4, X(0), h - 26, "s-axe") + ligne(X(l.s), 4, X(l.s), h - 26, "s-seuil");
    for (let k = 0; k <= N + 1; k++) s += (k ? ligne(X(S[k]), y(k - 1), X(S[k]), y(k), "s-lien") : "") + versFin([X(S[k]), y(k)], [X(S[k + 1]), y(k)], k > N ? "s-tiret" : k % 2 ? "s-escalier" : "s-courbe", 0); s += rond(X(m), h - 34, 5, "temoin");
    F.svg(h, s); F.etiq(X(0), h - 12, "0", "encre2", "c"); F.etiq(X(1), h - 12, "1", "encre2", "c"); F.etiq(X(l.s), h - 12, "S", "algebre", "c");
    F.tete(formule(T`S_{${N}}${eg16(S[N + 1], 4)}`) + n16(formule(T`S\approx${vir(l.s, 4)}`)));
    F.phrase(T`Les flèches bleues avancent, les roses reculent. La somme $S$ est toujours entre $S_{${N}}$ et $S_{${N + 1}}$, dans la bande : elle est à moins de $a_{${N + 1}}${eg16(l.a(N + 1), 3)}$ de $S_{${N}}$. Le point rose, au milieu de la bande, est bien plus proche : son erreur est d'environ $${vir(Math.abs(m - l.s), Math.abs(m - l.s) < 1e-4 ? 6 : 4)}$.`);
    F.alt(`Sommes partielles d'une série alternée, dessinées comme une marche. La somme est comprise entre ${virg(a, 4)} et ${virg(b, 4)}.`);
  };
};

/* 22.4 : le carré est pris entre deux triangles. */
FIGURES.carretrianglefig = F => {
  let n = 3, x = 70, y = 60; F.regle(v => formule(`n=${v}`), 0, 5, 1, n, v => { n = v; }); F.regle(v => formule(T`a_n=${vir(v / 100)}^n`), 10, 90, 10, x, v => { x = v; }); F.regle(v => formule(T`b_n=${vir(v / 100)}^n`), 10, 90, 10, y, v => { y = v; });
  return () => {
    const G = 11, X = x / 100, Y = y / 100, c = Math.min(25, (F.W - 40) / G), h = c * G + 28, ox = (F.W - c * G) / 2 + 8, pw = (a, k) => (k ? a ** k : 1); let s = "", C = 0, K = 0, D = 0;
    for (let p = 0; p < G; p++) for (let q = 0; q < G; q++) { const v = pw(X, p) * pw(Y, q), t = p + q <= n, k = p <= n && q <= n, d = p + q <= 2 * n; if (t) C += v; if (k) K += v; if (d) D += v; s += boite15(ox + q * c, 22 + p * c, c, c, t ? "s-plan-f" : k ? "s-plan-g" : d ? "s-bande" : "s-case"); }
    F.svg(h, s); for (let j = 0; j < G; j += 2) { F.etiq(ox + (j + .5) * c, 11, String(j), "encre2", "c"); F.etiq(ox - 10, 22 + (j + .5) * c, String(j), "encre2", "c"); }
    F.tete(formule(T`A_{${n}}B_{${n}}${eg16(K, 3)}`) + n16(formule(T`AB${eg16(1 / (1 - X) / (1 - Y), 3)}`)));
    F.phrase(T`La case de la ligne $p$ et de la colonne $q$ contient $a_pb_q$. En bleu, le triangle $p+q\leqslant${n}$ : sa somme est $C_{${n}}${eg16(C, 3)}$. Avec les cases roses, on obtient le carré : $A_{${n}}B_{${n}}$. ${n ? T`Avec la bande autour, on a le triangle $p+q\leqslant${2 * n}$ : $C_{${2 * n}}${eg16(D, 3)}$. Le carré est toujours pris entre les deux triangles.` : T`Pour $n=0$, il n'y a qu'une case. Augmente $n$.`}`);
    F.alt(`Tableau des produits. Triangle de taille ${n} : somme ${virg(C, 3)}. Carré : ${virg(K, 3)}. Triangle de taille ${2 * n} : ${virg(D, 3)}.`);
  };
};

/* 22.5 : la vitesse des termes, sur deux échelles logarithmiques. */
FIGURES.echellefig = F => {
  let i = 0, al = 12; const L = [{ n: T`$\frac{\ln n}{n^2}$`, y: t => Math.log10(Math.max(t * Math.LN10, 1e-9)) - 2 * t, c: 1, p: T`Pour tout $\alpha<2$, la courbe finit sous la droite : on peut choisir $\alpha=1{,}5$. La série converge.` }, { n: T`$\frac{1}{n\ln n}$`, y: t => -t - Math.log10(Math.max(t * Math.LN10, 1e-9)), c: 0, p: T`La courbe repasse au-dessus de la droite dès que $\alpha>1$, parfois très loin. L'échelle ne permet pas de conclure : c'est une intégrale qui montre que la série diverge.` }, { n: T`$e^{-\sqrt n}$`, y: t => -Math.sqrt(10 ** t) / Math.LN10, c: 1, p: T`La courbe plonge sous toutes les droites, quel que soit $\alpha$. La série converge.` }, { n: T`$\frac{\sqrt n}{n+1}$`, y: t => t / 2 - Math.log10(10 ** t + 1), c: 0, p: T`La courbe reste au-dessus de la droite $\alpha=1$ : la série diverge.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(T`\alpha=${vir(v / 10, 1)}`), 5, 25, 1, al, v => { al = v; });
  return () => {
    const l = L[i], A = al / 10, h = 250, x1 = 6, R = cad14(F, h, 0, x1, -10, 1, 34, 10, 26, 6), dep = i === 0 || i === 1 ? .3 : 0; let s = "", fin = x1; while (l.y(fin) < -10) fin -= .01; for (let k = 0; k <= x1; k += 2) s += ligne(R.X(k), 4, R.X(k), h - 26, "s-lien"); for (let k = -10; k <= 0; k += 2) s += ligne(R.X(0), R.Y(k), F.W - 10, R.Y(k), "s-lien");
    s += R.courbe(t => -A * t, "s-escalier", 0, Math.min(x1, 10 / A)) + R.courbe(l.y, "s-courbe", dep, fin, 400); F.svg(h, R.dans("ech22", s)); for (let k = 0; k <= x1; k += 2) F.etiq(Math.min(R.X(k), F.W - 14), h - 11, k ? `10^{${k}}` : "1", "encre2", "c"); for (let k = -8; k <= 0; k += 4) F.etiq(30, R.Y(k), k ? `10^{${k}}` : "1", "encre2", "g");
    F.tete(`courbe bleue : ${L[i].n.replace(/\$(.*)\$/, (_, x) => formule(x))}` + n16(`droite rose : ${formule(T`\frac{1}{n^{${vir(A, 1)}}}`)}`));
    F.phrase(T`Les deux axes avancent en multipliant par $10$ : ainsi, $\frac{1}{n^\alpha}$ devient une droite. On cherche $\alpha>1$ pour lequel la courbe finit au-dessous de la droite. ${l.p}`);
    F.alt(`Terme général comparé à 1 sur n puissance ${virg(A, 1)}, en échelles logarithmiques. La série ${l.c ? "converge" : "diverge"}.`);
  };
};

/* 22.6 : le quotient tend vers 1, et très vite. */
FIGURES.stirlingfig = F => {
  let n = 5; F.regle(v => formule(`n=${v}`), 1, 100, 1, n, v => { n = v; });
  return () => {
    const q = []; let lf = 0; for (let k = 1; k <= 100; k++) { lf += Math.log(k); q.push(Math.exp(lf - (.5 * Math.log(2 * Math.PI * k) + k * Math.log(k) - k))); if (k === n) q.lf = lf; } const N = Math.max(n, 12), h = 230, R = cad14(F, h, 0, N + .8, .99, 1.092, 14, 10, 24, 8);
    let s = ligne(2, h - 24, F.W - 2, h - 24, "s-axe") + ligne(4, R.Y(1), F.W - 4, R.Y(1), "s-seuil"); for (let k = 1; k <= N; k++) s += rond(R.X(k), R.Y(q[k - 1]), k === n ? 6.5 : N > 50 ? 2.6 : 4, k === n ? "temoin" : "garde"); F.svg(h, s); grad22(F, R, h, N); F.etiq(R.X(0), R.Y(1) - 11, "1", "algebre");
    const ch = Math.floor(q.lf / Math.LN10 + 1e-9) + 1, ex = n <= 10 ? fact(n) : null, ap = Math.sqrt(2 * Math.PI * n) * (n / Math.E) ** n;
    F.tete(ex ? formule(T`${n}!=${mil(ex)}`) + n16(formule(T`\approx${ap < 1000 ? vir(ap, 2) : mil(Math.round(ap))}`)) : formule(T`${n}!`) + n16(`${ch} chiffres`));
    F.phrase(T`Chaque point est le quotient de $n!$ par $\sqrt{2\pi n}\,\Big(\frac ne\Big)^n$. Pour $n=${n}$, il vaut environ $${vir(q[n - 1], 5)}$ : la formule se trompe de $${vir((1 - 1 / q[n - 1]) * 100, 2)}\,\%$. ${ex ? T`En valeur, l'écart est d'environ $${ex - ap < 1000 ? vir(ex - ap, 2) : mil(Math.round(ex - ap))}$, et il grandit avec $n$ : c'est le quotient qui tend vers $1$, pas la différence qui tend vers $0$.` : T`L'erreur relative est environ $\frac{1}{12n}$.`}`);
    F.alt(`Quotient de factorielle n par la formule de Stirling, jusqu'à ${N}. Pour n égal à ${n}, il vaut ${virg(q[n - 1], 5)}.`);
  };
};

/* 22.7 : restes ou sommes partielles ? */
FIGURES.sommerfig = F => {
  let i = 0, n = 10; const L = [{ n: T`$\frac{1}{k(k+1)}\sim\frac{1}{k^2}$`, u: k => 1 / k / (k + 1), v: k => 1 / k / k, U: 1, V: Math.PI ** 2 / 6 }, { n: T`$\sin\frac1k\sim\frac1k$`, u: k => Math.sin(1 / k), v: k => 1 / k }, { n: T`$\frac{k+2}{k^3}\sim\frac{1}{k^2}$`, u: k => (k + 2) / k ** 3, v: k => 1 / k / k, U: Math.PI ** 2 / 6 + 2 * 1.2020569031596, V: Math.PI ** 2 / 6 }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 60, 1, n, v => { n = v; });
  return () => {
    const l = L[i], N = Math.max(n, 12), a = [], b = []; let U = 0, V = 0; for (let k = 1; k <= N; k++) { U += l.u(k); V += l.v(k); a.push(U / V); if (l.U) b.push((l.U - U) / (l.V - V)); }
    const T0 = [...a, ...b, 1], lo = Math.min(...T0), hi = Math.max(...T0), m = Math.max((hi - lo) * .12, .02), h = 236, R = cad14(F, h, 0, N + .8, lo - m, hi + m, 14, 10, 24, 8); let s = ligne(2, h - 24, F.W - 2, h - 24, "s-axe") + ligne(4, R.Y(1), F.W - 4, R.Y(1), "s-tiret"); a.forEach((v, k) => { s += rond(R.X(k + 1), R.Y(v), k + 1 === n ? 6 : 3.4, "garde"); }); b.forEach((v, k) => { s += rond(R.X(k + 1), R.Y(v), k + 1 === n ? 6 : 3.4, "dehors"); });
    F.svg(h, s); grad22(F, R, h, N); F.etiq(R.X(0), R.Y(1) - 11, "1", "analyse");
    F.tete(`sommes ${formule(T`${vir(a[n - 1], 3)}`)}` + n16(l.U ? `restes ${formule(T`${vir(b[n - 1], 3)}`)}` : "pas de restes"));
    F.phrase(l.U ? T`Les deux séries convergent. En rose, le quotient des <strong>restes</strong> : il tend vers $1$. En bleu, celui des <strong>sommes partielles</strong> : il tend vers le quotient des deux sommes, environ $${vir(l.U / l.V, 3)}$. Les premiers termes ne s'oublient pas.` : T`Les deux séries divergent. En bleu, le quotient des <strong>sommes partielles</strong> : il tend vers $1$, lentement. Les premiers termes ne comptent plus quand la somme tend vers $+\infty$. Les restes n'existent pas.`);
    F.alt(`Quotient des sommes partielles au rang ${n} : ${virg(a[n - 1], 3)}.${l.U ? ` Quotient des restes : ${virg(b[n - 1], 3)}.` : ""}`);
  };
};

/* 22.8 : la moyenne suit, avec du retard. */
FIGURES.cesarofig = F => {
  let i = 0, n = 15; const L = [{ n: "Un mauvais départ", u: k => 15 - 12 * .7 ** (k - 1), l: 15, p: T`$u_n$ rejoint vite $15$. La moyenne traîne le souvenir des premiers termes, mais elle y va aussi.` }, { n: "Des hauts et des bas", u: k => 10 + 8 * Math.cos(2 * k) / Math.sqrt(k), l: 10, p: T`Les écarts se compensent en partie : la moyenne est bien plus régulière que la suite. Toutes deux tendent vers $10$.` }, { n: "Sans limite", u: k => 10 + (k % 2 ? 6 : -6), p: T`$u_n$ vaut tour à tour $16$ et $4$ : elle n'a pas de limite. Pourtant, la moyenne tend vers $10$. La réciproque du théorème est fausse.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 80, 1, n, v => { n = v; });
  return () => {
    const l = L[i], N = Math.max(n, 12), h = 236, R = cad14(F, h, 0, N + .8, 0, 20, 14, 10, 24, 8); let s = R.axes() + ligne(4, R.Y(l.l || 10), F.W - 4, R.Y(l.l || 10), "s-tiret"), S = 0, m = 0, d = ""; for (let k = 1; k <= N; k++) { S += l.u(k); s += rond(R.X(k), R.Y(l.u(k)), k === n ? 6 : 3, "garde"); d += `${k > 1 ? "L" : "M"}${R.X(k).toFixed(1)} ${R.Y(S / k).toFixed(1)}`; if (k === n) m = S / k; }
    F.svg(h, s + `<path class="s-escalier" fill="none" d="${d}"/>` + rond(R.X(n), R.Y(m), 6.5, "temoin")); grad22(F, R, h, N);
    F.tete(formule(T`u_{${n}}${eg16(l.u(n), 2)}`) + n16(formule(T`m_{${n}}${eg16(m, 2)}`)));
    F.phrase(T`Points bleus : la suite. Ligne rose : la moyenne $m_n$ de ses $n$ premiers termes. ${l.p}`);
    F.alt(`Suite et moyenne de ses premiers termes. Au rang ${n}, la suite vaut ${virg(l.u(n), 2)} et la moyenne ${virg(m, 2)}.`);
  };
};

/* Problème du chapitre 22 : les triangles s'enroulent autour de O. */
FIGURES.escargotfig = F => {
  let n = 6; F.regle(v => formule(`n=${v}`), 1, 110, 1, n, v => { n = v; });
  return () => {
    const P = [[1, 0]]; let a = 0; for (let k = 1; k <= n; k++) { a += Math.atan(1 / Math.sqrt(k)); const r = Math.sqrt(k + 1); P.push([r * Math.cos(a), r * Math.sin(a)]); }
    const h = Math.min(400, F.W - 10), xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(0, ...xs), x1 = Math.max(...xs), y0 = Math.min(0, ...ys), y1 = Math.max(...ys), u = Math.min((F.W - 28) / (x1 - x0), (h - 28) / (y1 - y0), 90), X = p => F.W / 2 + (p[0] - (x0 + x1) / 2) * u, Y = p => h / 2 - (p[1] - (y0 + y1) / 2) * u, O = [0, 0], tri = k => `<path class="${k === n ? "s-plan-g" : "s-plan-f"}" d="M${X(O).toFixed(1)} ${Y(O).toFixed(1)}L${X(P[k - 1]).toFixed(1)} ${Y(P[k - 1]).toFixed(1)}L${X(P[k]).toFixed(1)} ${Y(P[k]).toFixed(1)}Z"/>`;
    let s = ""; for (let k = 1; k <= n; k++) s += k > 16 ? ligne(X(P[k - 1]), Y(P[k - 1]), X(P[k]), Y(P[k]), k === n ? "s-escalier" : "s-courbe") : tri(k); if (n > 16) s += ligne(X(O), Y(O), X(P[n]), Y(P[n]), "s-escalier"); F.svg(h, s + rond(X(O), Y(O), 4)); if (n < 7) F.etiq(X(O) - 7, Y(O) + 9, "O", "encre", "g");
    F.tete(formule(`n=${n}`) + n16(`dernière hypoténuse ${formule(T`\sqrt{${n + 1}}`)}`));
    F.phrase(n <= 16 ? T`Chaque triangle est posé sur l'hypoténuse du précédent. Le dernier est en rose. Augmente $n$.` : T`Quand les triangles se recouvrent, on ne dessine plus que leur côté extérieur, de longueur $1$. Regarde l'écart entre deux tours successifs.`);
    F.alt(`Spirale formée de ${n} triangles rectangles autour d'un même sommet.`);
  };
};
