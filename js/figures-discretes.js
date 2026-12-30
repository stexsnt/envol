"use strict";
/* Figures à manipuler du chapitre 25. Même cadre que js/figures.js (poserFigure). Réutilise boite15 (figures-denombrement.js), texteSvg (figures-arithmetique.js),
   vir (figures-techniques.js), cad14 (figures-integration.js), eg16, n16, bin16 (figures-probabilites.js). */
/* Barres de L[0], L[1]…, étiquetées à partir de a ; rose(k) : barres en rose. M : hauteur maximale. */
const barres25 = (F, L, a, rose, h = 210, M = Math.max(...L)) => {
  const N = L.length, l = Math.min(36, (F.W - 16) / N), o = (F.W - l * N) / 2, pas = N * 24 <= F.W ? 1 : N * 12 <= F.W ? 2 : 5;
  F.svg(h, L.map((q, i) => q > 0 ? boite15(o + i * l + l * .1, h - 26 - (h - 50) * q / M, l * .8, Math.max((h - 50) * q / M, .6), rose(i + a) ? "s-plan-g" : "s-plan-f") : "").join("") + ligne(4, h - 26, F.W - 4, h - 26, "s-axe"));
  for (let i = 0; i < N; i++) if ((i + a) % pas === 0) F.etiq(o + (i + .5) * l, h - 12, String(i + a), "encre2", "c");
  return { X: k => o + (k - a + .5) * l, Y: q => h - 26 - (h - 50) * q / M, l };
};
const poi25 = (la, n) => { const L = [Math.exp(-la)]; for (let k = 1; k <= n; k++) L.push(L[k - 1] * la / k); return L; };

/* 25.1 : deux façons de numéroter les couples. */
FIGURES.diagonalefig = F => {
  let i = 0, n = 12; const G = 7; F.choix(["En diagonale", T`$2^p(2q+1)-1$`], 0, v => { i = v; }); F.regle(v => T`numéro ${formule(String(v))}`, 0, 40, 1, n, v => { n = v; });
  const num = (p, q) => i ? 2 ** p * (2 * q + 1) - 1 : (p + q) * (p + q + 1) / 2 + q, inv = m => { if (i) { let p = 0, x = m + 1; while (x % 2 === 0) { x /= 2; p++; } return [p, (x - 1) / 2]; } let s = 0; while ((s + 1) * (s + 2) / 2 <= m) s++; const q = m - s * (s + 1) / 2; return [s - q, q]; };
  return () => {
    const c = Math.min(44, (F.W - 40) / G), h = c * G + 46, ox = (F.W - c * G) / 2 + 6, X = p => ox + (p + .5) * c, Y = q => 18 + (G - q - .5) * c, [a, b] = inv(n); let s = "";
    for (let p = 0; p < G; p++) for (let q = 0; q < G; q++) { const m = num(p, q); s += boite15(X(p) - c / 2 + 1.5, Y(q) - c / 2 + 1.5, c - 3, c - 3, m === n ? "s-plan-g" : m < n ? "s-plan-f" : "s-case", 4) + texteSvg(X(p), Y(q) + 5, String(m), m === n ? "fort" : ""); }
    F.svg(h, s); for (let j = 0; j < G; j++) { F.etiq(X(j), h - 14, String(j), "encre2", "c"); F.etiq(ox - 12, Y(j), String(j), "encre2", "c"); }
    F.etiq(ox + c * G + 4, h - 14, "p", "encre2", "d"); F.etiq(ox - 12, 9, "q", "encre2", "c");
    F.tete(formule(T`${n}\ \longmapsto\ (p,q)=(${a},${b})`));
    F.phrase((i ? T`$${n}+1=${n + 1}=2^{${a}}\times${2 * b + 1}$. Chaque entier non nul s'écrit d'une seule façon comme une puissance de $2$ fois un nombre impair : chaque couple reçoit un numéro, et un seul.` : T`On parcourt les diagonales $p+q=0$, puis $1$, puis $2$, et ainsi de suite. Chacune est finie : on arrive à n'importe quel couple au bout d'un temps fini.`) + (a >= G || b >= G ? T` Ce couple est en dehors du dessin : le tableau continue sans fin.` : ""));
    F.alt(`Couples d'entiers numérotés. Le numéro ${n} est celui du couple (${a}, ${b}).`);
  };
};

/* 25.2 : des poids sur les entiers. */
FIGURES.poidsfig = F => {
  let i = 0, j = 0; const ln2 = Math.log(2), W = [{ n: T`$\frac{1}{2^n}$`, f: n => 2 ** -n, v: [[1 / 3, T`\frac13`], [1 / 7, T`\frac17`], [1 / 8, T`\frac18`]] }, { n: T`$\frac{2}{3^n}$`, f: n => 2 * 3 ** -n, v: [[1 / 4, T`\frac14`], [1 / 13, T`\frac{1}{13}`], [1 / 27, T`\frac{1}{27}`]] }, { n: T`$\frac{1}{n(n+1)}$`, f: n => 1 / n / (n + 1), v: [[1 - ln2, T`1-\ln2`], [.168179, null], [1 / 4, T`\frac14`]] }], A = [["pair", n => n % 2 === 0, "un nombre pair"], ["multiple de 3", n => n % 3 === 0, "un multiple de 3"], ["au moins 4", n => n >= 4, "un nombre au moins égal à 4"]];
  F.choix(W.map(w => w.n), 0, v => { i = v; }); F.choix(A.map(a => a[0]), 0, v => { j = v; });
  return () => {
    const w = W[i], N = F.W < 420 ? 10 : 14, L = Array.from({ length: N }, (_, k) => w.f(k + 1)), [v, t] = w.v[j]; barres25(F, L, 1, A[j][1]);
    F.tete(formule(T`P(A)${t ? "=" + t : ""}${t && Math.abs(v * 1e3 - Math.round(v * 1e3)) < 1e-7 && v !== .125 ? "" : T`\approx${vir(v, 3)}`}`));
    let s = 0; for (let n = 1; n <= N; n++) if (A[j][1](n)) s += w.f(n);
    F.phrase(T`Chaque barre est le poids d'un entier, et la somme de tous les poids est $1$. En rose, l'événement $A$ : « obtenir ${A[j][2]} ». Les barres roses visibles ont pour total $${vir(s, 3)}$ ; il en reste une infinité, trop petites ou trop loin pour être vues${v - s > .005 ? ", mais qui comptent" : ""}.`);
    F.alt(`Diagramme de poids sur les entiers à partir de 1. La probabilité d'obtenir ${A[j][2]} est ${virg(v, 3)}.`);
  };
};

/* 25.3 : la probabilité d'avoir déjà réussi. */
FIGURES.croissancefig = F => {
  let i = 0, n = 6; const L = [{ n: T`$p_n=\frac16$`, p: () => 1 / 6, l: 1 }, { n: T`$p_n=\frac{1}{n+1}$`, p: n => 1 / (n + 1), l: 1 }, { n: T`$p_n=\frac{1}{(n+1)^2}$`, p: n => (n + 1) ** -2, l: .5 }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 40, 1, n, v => { n = v; });
  return () => {
    const l = L[i], h = 220, R = cad14(F, h, 0, 41, 0, 1.08, 30, 8, 22, 8); let s = "", r = 1, u = 0; const w = R.X(1) - R.X(0);
    for (let k = 1; k <= 40; k++) { const av = 1 - r; r *= 1 - l.p(k); const a = 1 - r; if (k === n) u = a; if (k <= n) { s += boite15(R.X(k) - w * .42, R.Y(av), w * .84, R.Y(0) - R.Y(av), "s-plan-f"); s += boite15(R.X(k) - w * .42, R.Y(a), w * .84, Math.max(.5, R.Y(av) - R.Y(a)), "s-plan-g"); } }
    F.svg(h, s + R.axes() + ligne(R.X(0), R.Y(l.l), R.X(41), R.Y(l.l), "s-seuil")); F.etiq(24, R.Y(l.l), l.l === 1 ? "1" : T`\frac12`, "algebre", "g"); F.etiq(24, R.Y(0), "0", "encre2", "g"); [10, 20, 30, 40].forEach(k => F.etiq(R.X(k), h - 9, String(k), "encre2", "c"));
    F.tete(formule(T`P(A_{${n}})${eg16(u, 4)}`) + n16(formule(T`P\Big(\bigcup_nA_n\Big)=${l.l === 1 ? "1" : T`\frac12`}`)));
    F.phrase(T`Au $n$-ième essai, on réussit avec la probabilité $p_n$, indépendamment du reste. $A_n$ : « au moins un succès pendant les $n$ premiers essais ». En rose, ce que chaque essai ajoute. ${["La limite est $1$ : on réussit presque sûrement un jour.", T`Les chances diminuent, mais assez lentement : on réussit encore presque sûrement. Ici, $P(A_n)=1-\frac{1}{n+1}$.`, T`Les chances diminuent trop vite : une fois sur deux, on ne réussit <strong>jamais</strong>. Ici, $P(A_n)=\frac12-\frac{1}{2(n+1)}$.`][i]}`);
    F.alt(`Probabilité d'avoir réussi au moins une fois en ${n} essais : ${virg(u, 3)}. La limite est ${virg(l.l, 1)}.`);
  };
};

/* 25.4 : une infinité de cas, en largeur leur probabilité, en hauteur la probabilité conditionnelle. */
FIGURES.totalesfig = F => {
  let i = 0, k = 2; const L = [{ n: "Aucun pile", c: n => 2 ** -n, t: T`2^{-n}`, v: 1 / 3, s: T`\frac13` }, { n: "Au moins un pile", c: n => 1 - 2 ** -n, t: T`1-2^{-n}`, v: 2 / 3, s: T`\frac23` }, { n: "Exactement un pile", c: n => n * 2 ** -n, t: T`n\,2^{-n}`, v: 4 / 9, s: T`\frac49` }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 6, 1, k, v => { k = v; });
  return () => {
    const l = L[i], h = 192, H = 160, W = F.W - 12; let s = `<rect class="s-case" x="6" y="24" width="${W}" height="${H}"/>`, x = 6, m = 0;
    for (let n = 1; n <= 12; n++) { const w = W * 2 ** -n, c = l.c(n); s += boite15(x, 24 + H * (1 - c), w, H * c, n === k ? "s-plan-g" : "s-plan-f") + ligne(x + w, 24, x + w, 24 + H, "s-axe"); if (n === k) m = x + w / 2; x += w; }
    F.svg(h, s); x = 6; for (let n = 1; n <= (F.W < 420 ? 3 : 4); n++) { const w = W * 2 ** -n; F.etiq(x + w / 2, 11, `A_{${n}}`, n === k ? "algebre" : "encre2", "c"); x += w; }
    F.tete(formule(T`P(B)=\sum_{n=1}^{+\infty}\frac{${l.t}}{2^n}=${l.s}`));
    F.phrase(T`$A_n$ : « $N=n$ », de probabilité $\frac{1}{2^n}$ ; on lance alors $n$ pièces. $B$ : « ${l.n.toLowerCase()} ». Le rectangle numéro $n$ a pour largeur $P(A_n)$ et pour hauteur $P(B\mid A_n)$. L'aire rose est $P(B\cap A_{${k}})${eg16(l.c(k) * 2 ** -k, 4)}$. L'aire colorée totale est $P(B)=${l.s}$ : on additionne une infinité de rectangles.`);
    F.alt(`Rectangles de largeurs 1/2, 1/4, 1/8, etc. L'aire colorée totale est ${virg(l.v, 3)}. Le rectangle ${k} a pour aire ${virg(l.c(k) * 2 ** -k, 4)}.`);
  };
};

/* 25.5 : la loi et sa queue. */
FIGURES.queueloifig = F => {
  let i = 1, k = 4; const L = [{ n: T`$\frac{1}{2^n}$`, q: n => 2 ** (1 - n), t: T`\frac{1}{2^{n-1}}` }, { n: T`$\frac{1}{n(n+1)}$`, q: n => 1 / n, t: T`\frac1n` }, { n: T`$\frac{4}{n(n+1)(n+2)}$`, q: n => 2 / n / (n + 1), t: T`\frac{2}{n(n+1)}` }]; F.choix(L.map(l => l.n), 1, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 10, 1, k, v => { k = v; });
  return () => {
    const l = L[i], N = F.W < 420 ? 11 : 15, P = Array.from({ length: N }, (_, j) => l.q(j + 1) - l.q(j + 2)); barres25(F, P, 1, n => n >= k);
    F.tete(formule(T`P(X\geqslant${k})${eg16(l.q(k), 4)}`) + n16(formule(T`P(X=${k})${eg16(l.q(k) - l.q(k + 1), 4)}`)));
    F.phrase(T`En rose, la queue : toutes les valeurs à partir de $${k}$, y compris celles qui sont hors du dessin. Ici, $P(X\geqslant n)=${l.t}$. En passant de $${k}$ à $${k + 1}$, la queue ne perd que la barre $${k}$ : $P(X=${k})=P(X\geqslant${k})-P(X\geqslant${k + 1})$.`);
    F.alt(`Loi à valeurs entières. Probabilité d'être au moins égal à ${k} : ${virg(l.q(k), 4)}.`);
  };
};

/* 25.6 : loi géométrique, avant et après n échecs. */
FIGURES.geometriquefig = F => {
  let p = 20, n = 0; F.regle(v => formule(`p=${vir(v / 100)}`), 5, 90, 5, p, v => { p = v; }); F.regle(v => T`échecs déjà subis : ${formule(String(v))}`, 0, 10, 1, n, v => { n = v; });
  return () => {
    const q = p / 100, N = F.W < 420 ? 12 : 18, L = Array.from({ length: N }, (_, j) => j + 1 <= n ? 0 : q * (1 - q) ** (j - n)); barres25(F, L, 1, k => k === n + 1);
    F.tete(formule(T`P(X>${n || 5})=${vir(1 - q)}^{${n || 5}}${eg16((1 - q) ** (n || 5), 4)}`.replace("==", "=")));
    F.phrase(n ? T`Loi de $X$ <strong>sachant</strong> que les $${n}$ premiers essais ont échoué. Le dessin est exactement le même qu'au départ, décalé de $${n}$. L'essai suivant réussit toujours avec la probabilité $${vir(q)}$ : le passé ne compte pas.` : T`Chaque barre est égale à la précédente, multipliée par $1-p=${vir(1 - q)}$. La valeur la plus probable, en rose, est toujours $1$. Ajoute maintenant des échecs : que devient la loi ?`);
    F.alt(`Loi géométrique de paramètre ${virg(q)}${n ? `, sachant que les ${n} premiers essais ont échoué : même forme, décalée de ${n}` : ""}.`);
  };
};

/* 25.7 : binomiale et Poisson. */
FIGURES.poissonfig = F => {
  let la = 4, j = 1; const V = [5, 10, 20, 50, 100, 1000]; F.regle(v => formule(T`\lambda=${vir(v / 2, 1)}`), 1, 9, 1, la, v => { la = v; }); F.regle(v => formule(`n=${mil(V[v])}`), 0, V.length - 1, 1, j, v => { j = v; });
  return () => {
    const l = la / 2, n = V[j], p = l / n, K = 13, P = poi25(l, K - 1), B = Array.from({ length: K }, (_, k) => k > n ? 0 : (() => { let r = 1; for (let i = 0; i < k; i++) r *= (n - i) / (i + 1) * p; return r * (1 - p) ** (n - k); })()), M = Math.max(...P, ...B), h = 214, c = (F.W - 16) / K; let s = "", D = 0;
    for (let k = 0; k < K; k++) { const x = 8 + k * c, H = 164 * B[k] / M, G = 164 * P[k] / M; D = Math.max(D, Math.abs(B[k] - P[k])); s += (H > .2 ? boite15(x + c * .1, h - 26 - H, c * .4, H, "s-plan-f") : "") + (G > .2 ? boite15(x + c * .5, h - 26 - G, c * .4, G, "s-plan-g") : ""); }
    F.svg(h, s + ligne(4, h - 26, F.W - 4, h - 26, "s-axe")); for (let k = 0; k < K; k++) if (c > 22 || k % 2 === 0) F.etiq(8 + (k + .5) * c, h - 12, String(k), "encre2", "c");
    F.etiq(F.W - 8, 14, T`\mathcal{B}\left(${mil(n)},\ ${vir(p, 4)}\right)`, "analyse", "g"); F.etiq(F.W - 8, 42, T`\mathcal{P}(${vir(l, 1)})`, "algebre", "g");
    F.tete(T`écart maximal ${formule(T`\approx${vir(D, 4)}`)}`);
    F.phrase(T`En bleu, la loi binomiale avec $np=${vir(l, 1)}$ ; en rose, la loi de Poisson. ${p > .2 ? T`Ici, $p=${vir(p, 3)}$ n'est pas petit : les deux lois se distinguent bien. Augmente $n$.` : D > .005 ? T`Plus $n$ augmente, avec $np$ fixe, plus les barres se ressemblent.` : T`Les deux lois sont presque confondues : beaucoup d'essais, une petite chance à chaque fois.`}`);
    F.alt(`Loi binomiale de paramètres ${n} et ${virg(p, 4)}, à côté de la loi de Poisson de paramètre ${virg(l, 1)}. Écart maximal ${virg(D, 4)}.`);
  };
};

/* 25.8 : parcourir un tableau infini. */
FIGURES.conjointefig = F => {
  let i = 3, k = 4; const G = 7, N = [["$X=k$", (x, y, k) => x === k, k => [2 ** -k, T`P(X=${k})`, T`Une ligne entière : $\frac{1}{2^{${k}}}\sum_{j\geqslant1}\frac{1}{2^j}=\frac{1}{2^{${k}}}$. C'est la loi marginale de $X$.`]], ["$X=Y$", (x, y) => x === y, () => [1 / 3, "P(X=Y)", T`La diagonale principale : $\sum_{i\geqslant1}\frac{1}{4^i}=\frac13$.`]], ["$X<Y$", (x, y) => x < y, () => [1 / 3, "P(X<Y)", T`Tout ce qui est à droite de la diagonale. Par symétrie, $X<Y$ et $X>Y$ ont la même probabilité, $\frac13$.`]], ["$X+Y=k$", (x, y, k) => x + y === k, k => [Math.max(0, k - 1) / 2 ** k, `P(X+Y=${k})`, k < 2 ? T`Aucune case : $X$ et $Y$ valent au moins $1$, donc $X+Y\geqslant2$.` : T`Une diagonale montante : ${k - 1} case${k > 2 ? "s" : ""}, qui ${k > 2 ? "valent toutes" : "vaut"} $\frac{1}{2^{${k}}}$.${k === 8 ? " Certaines sont hors du dessin." : ""}`]]];
  F.choix(N.map(n => n[0]), 3, v => { i = v; }); F.regle(v => formule(`k=${v}`), 1, 7, 1, k, v => { k = v; });
  return () => {
    const c = Math.min(38, (F.W - 60) / G), h = c * G + 30, ox = (F.W - c * G) / 2 + 4, l = N[i], [v, t, d] = l[2](k); let s = "";
    for (let x = 1; x <= G; x++) for (let y = 1; y <= G; y++) { const ok = l[1](x, y, k), X = ox + (y - 1) * c, Y = 24 + (x - 1) * c; s += `<rect class="${ok ? "s-bande" : "s-case"}" x="${X.toFixed(1)}" y="${Y.toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}"/><circle class="${ok ? "s-plan-g" : "s-plan-f"}" cx="${(X + c / 2).toFixed(1)}" cy="${(Y + c / 2).toFixed(1)}" r="${Math.max(1.4, c * .92 * Math.sqrt(2 ** -(x + y))).toFixed(1)}"/>`; }
    F.svg(h, s); for (let j = 1; j <= G; j++) { F.etiq(ox + (j - .5) * c, 12, String(j), "encre2", "c"); F.etiq(ox - 10, 24 + (j - .5) * c, String(j), "encre2", "c"); } F.etiq(ox + G * c + 6, 12, "Y", "encre2", "d"); F.etiq(ox - 10, 8, "X", "encre2", "g");
    F.tete(formule(T`${t}${eg16(v, 4)}`)); F.phrase(T`$P(X=i,Y=j)=\frac{1}{2^{i+j}}$ : l'aire de chaque disque est proportionnelle à la probabilité de la case. Le tableau continue sans fin. ${d}`);
    F.alt(`Tableau infini d'une loi conjointe. Probabilité de l'événement choisi : ${virg(v, 4)}.`);
  };
};

/* 25.9 : des suites de pile ou face. */
FIGURES.attentefig = F => {
  let p = 30, r = 1, g = 1; F.regle(v => formule(`p=${vir(v / 100)}`), 10, 90, 10, p, v => { p = v; }); F.choix(["1er succès", "2e succès", "3e succès"], 0, v => { r = v + 1; }); F.boutons([["Relancer", () => { g++; }]]);
  return () => {
    const a = Alea(g * 7919 + 13), N = F.W < 420 ? 16 : 26, R = 6, c = Math.min(22, (F.W - 12) / N), h = R * (c + 7) + 8, q = p / 100; let s = ""; const T1 = [];
    for (let j = 0; j < R; j++) { let n = 0, t = 0; for (let k = 1; k <= N; k++) { const ok = a.ent(1, 100) <= p; if (ok && ++n === r && !t) t = k; s += boite15(6 + (k - 1) * c + 1, 6 + j * (c + 7), c - 2, c - 2, t === k ? "s-plan-g" : ok ? "s-plan-f" : "s-case", 3) + (ok ? rond(6 + (k - .5) * c, 5 + j * (c + 7) + c / 2, c * .17) : ""); } T1.push(t); }
    const b = Alea(g * 104729 + 7), D = Array(9).fill(0); for (let e = 0; e < 1000; e++) { let n = 0, k = 0; while (n < r && k < 400) { k++; if (b.ent(1, 100) <= p) n++; } if (k < 9) D[k]++; }
    const m = Math.min(8, r + 1), th = r === 1 ? q * (1 - q) ** (m - 1) : (r === 2 ? m - 1 : (m - 1) * (m - 2) / 2) * q ** r * (1 - q) ** (m - r);
    F.svg(h, s); F.tete(formule(T`P(T_${r}=${m})${eg16(th, 3)}`) + n16(T`sur ${formule(T`1\,000`)} suites : ${formule(vir(D[m] / 1000, 3))}`));
    F.phrase(T`Six suites de lancers indépendants ; un point marque un succès. En rose, le ${["premier", "deuxième", "troisième"][r - 1]} succès de chaque suite, au rang $T_${r}$. Entre deux succès, l'attente recommence à zéro : ces attentes sont indépendantes et suivent toutes la loi $\mathcal{G}(${vir(q)})$.`);
    F.alt(`Six suites de lancers avec une probabilité de succès ${virg(q)}. Rangs du succès numéro ${r} : ${T1.map(t => t || "au-delà du dessin").join(", ")}.`);
  };
};

/* Problème : combien de frappes pour écrire un texte ? */
FIGURES.singefig = F => {
  let i = 1, n = 9; const L = [[3, "trois lettres"], [7, "« bananes »"], [12, "douze caractères"], [20, "vingt caractères"]]; F.choix(L.map(l => l[1]), 1, v => { i = v; }); F.regle(v => T`frappes : ${formule(`10^{${v}}`)}`, 1, 34, 1, n, v => { n = v; });
  return () => {
    const m = L[i][0], lo = m * Math.log10(30), f = x => 1 - Math.exp(-(10 ** (x - lo))), h = 220, R = cad14(F, h, 0, 35, 0, 1.08, 26, 8, 24, 8), v = -Math.expm1(-(10 ** (n - lo)));
    F.svg(h, R.axes() + ligne(R.X(0), R.Y(1), R.X(35), R.Y(1), "s-tiret") + R.courbe(f, "s-courbe", 0, 35, 500) + ligne(R.X(n), R.Y(0), R.X(n), R.Y(f(n)), "s-seuil") + rond(R.X(n), R.Y(f(n)), 6, "temoin")); F.etiq(20, R.Y(1), "1", "encre2", "g"); [10, 20, 30].forEach(k => F.etiq(R.X(k), h - 10, `10^{${k}}`, "encre2", "c"));
    const e = Math.floor(Math.log10(v)), t = v > .001 ? T`\approx${vir(v, 3)}` : T`\approx${vir(v / 10 ** e, 1)}\times10^{${e}}`;
    F.tete(formule(v > .9995 ? T`\text{probabilité}>0{,}999` : T`\text{probabilité}${t}`) + n16(formule(T`30^{${m}}\approx${vir(10 ** (lo - Math.floor(lo)), 1)}\times10^{${Math.floor(lo)}}`)));
    F.phrase(T`Un clavier de $30$ touches, frappées au hasard. L'axe est gradué en puissances de $10$. Tant que le nombre de frappes est petit devant $30^{${m}}$, la probabilité est presque nulle ; dès qu'il est nettement plus grand, elle est presque égale à $1$. Un singe qui frappe une touche par seconde pendant trente ans fait environ $10^9$ frappes.`);
    F.alt(`Probabilité d'avoir écrit un texte de ${m} caractères après 10 puissance ${n} frappes : ${v > .001 ? virg(v, 3) : "presque nulle"}.`);
  };
};
