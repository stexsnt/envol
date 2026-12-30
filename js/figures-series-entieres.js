"use strict";
/* Figures à manipuler du chapitre 27. Même cadre que js/figures.js (poserFigure). Réutilise cad14 (figures-integration.js), dec24 (figures-integrales2.js),
   vir (figures-techniques.js), eg16, n16 (figures-probabilites.js), boite15 (figures-denombrement.js). */
const chemin27 = (P, c) => `<path class="${c}" fill="none" d="${P.map(([x, y], k) => (k ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join("")}"/>`, fac27 = n => { let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };

/* 27.1 : le disque, un point, et la taille des termes. */
FIGURES.disquefig = F => {
  let i = 0, q = 14, a = 2; const L = [{ n: T`$\sum\frac{z^n}{2^n}$`, R: 2, a: n => 2 ** -n, t: T`Sur le cercle, $|a_nz^n|=1$ : la série diverge partout.` }, { n: T`$\sum\frac{z^n}{n}$`, R: 1, a: n => n ? 1 / n : 0, t: T`Sur le cercle, elle diverge en $1$, mais converge en $-1$.` }, { n: T`$\sum\frac{z^n}{n!}$`, R: Infinity, a: n => 1 / fac27(n), t: "" }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`|z|=${vir(v / 10, 1)}`), 1, 30, 1, q, v => { q = v; }); F.regle(v => T`angle ${formule(T`${v * 15}^{\circ}`)}`, 0, 23, 1, a, v => { a = v; });
  return () => {
    const l = L[i], r = q / 10, t = a * Math.PI / 12, h1 = 190, h2 = 92, h = h1 + h2, u = h1 / 6.5, cx = F.W / 2, cy = h1 / 2, x = cx + r * u * Math.cos(t), y = cy - r * u * Math.sin(t), d = isFinite(l.R) ? r < l.R - 1e-9 ? 0 : r > l.R + 1e-9 ? 1 : 2 : 0, N = 16, w = (F.W - 30) / N;
    let s = isFinite(l.R) ? `<circle class="s-bande" cx="${cx}" cy="${cy}" r="${(l.R * u).toFixed(1)}"/><circle class="s-lim" cx="${cx}" cy="${cy}" r="${(l.R * u).toFixed(1)}"/>` : `<rect class="s-bande" x="0" y="0" width="${F.W}" height="${h1 - 2}"/>`; s += ligne(8, cy, F.W - 8, cy, "s-axe") + ligne(cx, 4, cx, h1 - 6, "s-axe") + ligne(cx, cy, x, y, "s-tiret") + rond(x, y, 6, d === 1 ? "dehors" : "");
    let b = ""; for (let n = 0; n < N; n++) { const v = Math.min(1.6, l.a(n) * r ** n), H = v * 42; b += boite15(16 + n * w, h - 18 - H, w * .7, H, d === 1 ? "s-plan-g" : "s-plan-f"); }
    F.svg(h, s + ligne(0, h1, F.W, h1, "s-lien") + dec24(F, h, "ea27", b) + ligne(10, h - 18, F.W - 10, h - 18, "s-axe")); F.etiq(Math.min(F.W - 10, x + 9), Math.max(12, y - 11), "z", d === 1 ? "algebre" : "encre2"); F.etiq(16 + w * .35, h - 8, "0", "encre2", "c"); F.etiq(16 + (N - 1) * w + w * .35, h - 8, String(N - 1), "encre2", "c");
    F.tete(formule(isFinite(l.R) ? `R=${l.R}` : T`R=+\infty`) + n16(["convergence absolue", "divergence grossière", "sur le cercle"][d]));
    F.phrase(T`En haut, le plan complexe et le disque de convergence. En bas, les modules $|a_nz^n|$ pour $n$ de $0$ à $${N - 1}$ : ils ne dépendent que de $|z|$, pas de l'angle. ${isFinite(l.R) ? [T`Ici, $|z|<R$ : ils finissent par décroître comme une suite géométrique.`, T`Ici, $|z|>R$ : ils ne tendent pas vers $0$.`, l.t][d] : T`Même s'ils grandissent au début, la factorielle finit toujours par l'emporter.`}`);
    F.alt(`Point de module ${virg(r, 1)} dans le plan complexe. ${isFinite(l.R) ? `Rayon de convergence ${l.R}` : "Rayon de convergence infini"} : ${["convergence absolue", "divergence grossière", "point du cercle"][d]}.`);
  };
};

/* 27.2 : l'équilibre entre a_n et r^n. */
FIGURES.equilibrefig = F => {
  let i = 0, q = 9; const L = [{ n: T`$\frac{n^2}{2^n}$`, R: 2, f: (n, r) => n * n * (r / 2) ** n }, { n: T`$\frac{3^n}{n+1}$`, R: 1 / 3, f: (n, r) => (3 * r) ** n / (n + 1), l: T`\frac13` }, { n: T`$2+(-1)^n$`, R: 1, f: (n, r) => (2 + (-1) ** n) * r ** n }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`r=${v === 10 ? "" : vir(v / 10, 1)}${v === 10 ? "R" : T`\,R`}`), 5, 13, 1, q, v => { q = v; });
  return () => {
    const l = L[i], r = l.R * q / 10, N = 40, V = Array.from({ length: N }, (_, n) => l.f(n, r)), h = 220, m = q < 10 ? Math.max(...V) * 1.12 : Math.max(...V.slice(0, 12)) * 1.6, w = (F.W - 26) / N; let s = "";
    V.forEach((v, n) => { const H = Math.min(v / m, 1.05) * (h - 34); s += boite15(14 + n * w, h - 20 - H, w * .74, H, q > 10 || q === 10 && i < 1 ? "s-plan-g" : "s-plan-f"); }); F.svg(h, dec24(F, h, "eb27", s) + ligne(8, h - 20, F.W - 8, h - 20, "s-axe")); [0, 10, 20, 30].forEach(n => F.etiq(14 + (n + .37) * w, h - 9, String(n), "encre2", "c"));
    F.tete(formule(T`R=${l.l || l.R}`) + n16(q < 10 ? T`${formule("r<R")} : tend vers ${formule("0")}` : q > 10 ? T`${formule("r>R")} : non bornée` : formule("r=R")));
    F.phrase(T`Les barres montrent $|a_n|r^n$, pour $n$ de $0$ à $${N - 1}$. ${q < 10 ? T`Il peut y avoir une bosse au début, mais la suite finit par tendre vers $0$.` : q > 10 ? T`La suite n'est pas bornée : elle sort du cadre.` : [T`Au point d'équilibre, il reste $n^2$ : la suite n'est pas bornée, et la série diverge.`, T`Au point d'équilibre, il reste $\frac{1}{n+1}$ : la suite tend vers $0$, mais la série diverge.`, T`Au point d'équilibre, la suite est bornée, sans tendre vers $0$.`][i]} Le rayon est la valeur de $r$ où tout bascule.`);
    F.alt(`Barres de la suite a n fois r puissance n, avec r égal à ${virg(q / 10, 1)} fois le rayon de convergence.`);
  };
};

/* 27.3 : tableau des produits et diagonales. */
FIGURES.produitentierfig = F => {
  let i = 0, n = 3; const L = [{ n: T`$\frac{1}{1-x}\times\frac{1}{1-x}$`, a: () => 1, b: () => 1, c: n => `${n + 1}`, g: "n+1" }, { n: T`$\frac{1}{1-x}\times\frac{1}{1-2x}$`, a: () => 1, b: k => 2 ** k, c: n => `${2 ** (n + 1) - 1}`, g: "2^{n+1}-1" }, { n: T`$(1+x)\times\frac{1}{1-x}$`, a: k => k < 2 ? 1 : 0, b: () => 1, c: n => `${n ? 2 : 1}`, g: T`2\text{ si }n\geqslant1` }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 0, 5, 1, n, v => { n = v; });
  return () => {
    const l = L[i], G = 6, u = Math.min(40, (F.W - 60) / G), x0 = (F.W - u * G) / 2 + 12, y0 = 28, h = y0 + u * G + 8; let s = ""; for (let k = 0; k < G; k++) for (let j = 0; j < G; j++) s += boite15(x0 + k * u, y0 + j * u, u, u, k + j === n ? "s-bande" : "s-case") + (k + j === n ? `<rect class="s-lim" fill="none" x="${(x0 + k * u + 1).toFixed(1)}" y="${(y0 + j * u + 1).toFixed(1)}" width="${(u - 2).toFixed(1)}" height="${(u - 2).toFixed(1)}"/>` : "");
    F.svg(h, s); for (let k = 0; k < G; k++) { F.etiq(x0 + (k + .5) * u, y0 - 12, String(l.a(k)), "analyse", "c"); F.etiq(x0 - 8, y0 + (k + .5) * u, String(l.b(k)), "algebre", "g"); for (let j = 0; j < G; j++) F.etiq(x0 + (k + .5) * u, y0 + (j + .5) * u, String(l.a(k) * l.b(j)), k + j === n ? "encre" : "encre2", "c"); }
    F.tete(formule(T`c_{${n}}=${l.c(n)}`) + n16(formule(`c_n=${l.g}`)));
    F.phrase(T`En haut, les coefficients $a_k$ ; à gauche, les coefficients $b_j$. Chaque case contient $a_kb_j$, le coefficient de $x^{k+j}$ dans le produit. Les cases encadrées sont celles où $k+j=${n}$ : leur somme est $c_{${n}}=${l.c(n)}$.`); F.alt(`Tableau des produits des coefficients. La somme de la diagonale numéro ${n} vaut ${l.c(n)}.`);
  };
};

/* 27.4 : la somme et ses sommes partielles. */
FIGURES.sommesentfig = F => {
  let i = 0, N = 4; const L = [{ n: T`$\ln(1+x)$`, f: x => x > -1 ? Math.log(1 + x) : NaN, a: n => n ? (-1) ** (n - 1) / n : 0, R: 1, g: -.98, y: [-3.2, 2.4] }, { n: T`$\arctan x$`, f: Math.atan, a: n => n % 2 ? (-1) ** ((n - 1) / 2) / n : 0, R: 1, g: -2.2, y: [-2.6, 2.6] }, { n: T`$\frac{1}{1-x}$`, f: x => 1 / (1 - x), a: () => 1, R: 1, g: -2.2, d: .9, y: [-3, 8] }, { n: "$e^x$", f: Math.exp, a: n => 1 / fac27(n), R: 9, g: -2.2, y: [-2, 9] }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`N=${v}`), 1, 25, 1, N, v => { N = v; });
  return () => {
    const l = L[i], h = 240, R = cad14(F, h, -2.2, 2.2, ...l.y, 8, 8, 22, 8), P = x => { let s = 0, p = 1; for (let n = 0; n <= N; n++) { s += l.a(n) * p; p *= x; } return Math.max(-1e4, Math.min(1e4, s)); }, x1 = Math.min(l.R, 2.2);
    F.svg(h, dec24(F, h - 20, "ec27", `<rect class="s-bande" x="${R.X(-x1).toFixed(1)}" y="0" width="${(R.X(x1) - R.X(-x1)).toFixed(1)}" height="${h - 22}"/>` + R.axes() + R.courbe(l.f, "s-escalier", l.g, l.d || 2.2, 300) + R.courbe(P, "s-courbe", -2.2, 2.2, 500))); if (l.R < 2) { F.etiq(R.X(-1), h - 9, "-1", "encre2", "c"); F.etiq(R.X(1), h - 9, "1", "encre2", "c"); } F.etiq(R.X(0) - 9, h - 9, "0", "encre2", "c");
    F.tete(formule(T`S_{${N}}\left(\tfrac12\right)\approx${vir(P(.5), 5)}`) + n16(formule(T`S\left(\tfrac12\right)\approx${vir(l.f(.5), 5)}`)));
    F.phrase(T`En rose, la fonction ; en bleu, la somme partielle $S_{${N}}$, qui est un polynôme. ${l.R > 2 ? T`Le rayon est infini : la bande couvre tout, et les polynômes finissent par suivre la courbe partout.` : T`Dans la bande $]-1\,;\,1[$, les polynômes se rapprochent de la courbe. En dehors, ils s'envolent${i < 2 ? T`, alors que la fonction n'y a rien de particulier` : ""}.`}`); F.alt(`Fonction et somme partielle d'ordre ${N} de son développement en série entière.`);
  };
};

/* 27.5 : dériver ne change pas le rayon. */
FIGURES.derentfig = F => {
  let k = 1, N = 6; F.regle(v => T`dérivations : ${formule(String(v))}`, 0, 3, 1, k, v => { k = v; }); F.regle(v => formule(`N=${v}`), 1, 40, 1, N, v => { N = v; });
  return () => {
    const c = n => { let r = 1; for (let j = 1; j <= k; j++) r *= n + j; return r; }, f = x => fac27(k) / (1 - x) ** (k + 1), P = x => { let s = 0, p = 1; for (let n = 0; n <= N; n++) { s += c(n) * p; p *= x; } return Math.max(-1e5, Math.min(1e5, s)); }, h = 240, Y = [8, 12, 24, 60][k], R = cad14(F, h, -1.25, 1.25, -Y * .35, Y, 8, 8, 22, 8), co = [T`x^n`, T`(n+1)x^n`, T`(n+1)(n+2)x^n`, T`(n+1)(n+2)(n+3)x^n`][k];
    F.svg(h, dec24(F, h - 20, "ed27", `<rect class="s-bande" x="${R.X(-1).toFixed(1)}" y="0" width="${(R.X(1) - R.X(-1)).toFixed(1)}" height="${h - 22}"/>` + R.axes() + R.courbe(f, "s-escalier", -1.25, .985, 400) + R.courbe(P, "s-courbe", -1.25, 1.25, 500))); [-1, 0, 1].forEach(x => F.etiq(R.X(x) - (x ? 0 : 9), h - 9, String(x), "encre2", "c"));
    F.tete(formule(T`S${["", "'", "''", "'''"][k]}(x)=\sum${co}`) + n16(formule(T`=\frac{${fac27(k)}}{${k ? `(1-x)^${k + 1}` : "1-x"}}`)));
    F.phrase(T`${k ? T`On a dérivé $${k}$ fois la série géométrique.` : "C'est la série géométrique."} Les coefficients ${k ? T`grandissent comme $n${k > 1 ? "^" + k : ""}$` : T`valent tous $1$`}, et pourtant la bande de convergence reste $]-1\,;\,1[$. Plus on dérive, plus il faut de termes près des bords.`); F.alt(`Dérivée d'ordre ${k} de la série géométrique, avec ${N + 1} termes. Le rayon de convergence reste 1.`);
  };
};

/* 27.6 : trois fonctions lisses, trois séries de Taylor. */
FIGURES.taylorentfig = F => {
  let i = 0, N = 5; const L = [{ n: T`$\sin x$`, f: Math.sin, a: n => n % 2 ? (-1) ** ((n - 1) / 2) / fac27(n) : 0, x: 8, y: [-2.4, 2.4], t: T`La série de Taylor converge partout, et sa somme est $\sin$ : la fonction est développable sur $\mathbb{R}$.` }, { n: T`$\frac{1}{1+x^2}$`, f: x => 1 / (1 + x * x), a: n => n % 2 ? 0 : (-1) ** (n / 2), x: 2.5, y: [-1, 2], t: T`Elle est développable sur $]-1\,;\,1[$ seulement, alors que la fonction est lisse sur $\mathbb{R}$. L'obstacle est invisible sur la droite réelle : il est en $i$ et en $-i$.` }, { n: T`$e^{-\frac{1}{x^2}}$`, f: x => x ? Math.exp(-1 / x / x) : 0, a: () => 0, x: 3, y: [-.4, 1.2], t: T`Toutes les dérivées en $0$ sont nulles : la série de Taylor est nulle. Elle converge, mais pas vers la fonction. Regarde comme la courbe est plate près de $0$.` }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => T`degré ${formule(String(v))}`, 1, 25, 1, N, v => { N = v; });
  return () => {
    const l = L[i], h = 230, R = cad14(F, h, -l.x, l.x, ...l.y, 8, 8, 8, 8), P = x => { let s = 0, p = 1; for (let n = 0; n <= N; n++) { s += l.a(n) * p; p *= x; } return Math.max(-1e4, Math.min(1e4, s)); }, x = i ? .9 : 3;
    F.svg(h, dec24(F, h, "ee27", R.axes() + R.courbe(l.f, "s-escalier", -l.x, l.x, 400) + R.courbe(P, "s-courbe", -l.x, l.x, 600)));
    F.tete(T`<span>en ${formule(vir(x, 1))} : ${formule(T`f\approx${vir(l.f(x), 4)}`)}</span>` + n16(T`Taylor : ${formule(eg16(P(x), 4).replace("=", "").replace(T`\approx `, T`\approx`))}`)); F.phrase(T`En rose, la fonction ; en bleu, son polynôme de Taylor en $0$, de degré au plus $${N}$. ${l.t}`); F.alt(`Fonction et polynôme de Taylor en 0 de degré ${N}.`);
  };
};

/* 27.7 : nombre de décimales exactes. */
FIGURES.decimalesfig = F => {
  let q = 10; F.regle(v => formule(`x=${vir(v / 20, 2)}`), 1, 20, 1, q, v => { q = v; });
  return () => {
    const x = q / 20, M = 25, G = [["s-courbe", "analyse", "e^x", n => { let s = 0; for (let k = n; k < n + 30; k++) s += Math.exp(k * Math.log(x) - lf(k)); return s; }], ["s-escalier", "algebre", T`\arctan x`, n => reste(k => x ** (2 * k + 1) / (2 * k + 1), n)], ["s-lineaire", "lineaire", T`\ln(1+x)`, n => reste(k => x ** (k + 1) / (k + 1), n)]], h = 240, R = cad14(F, h, 0, M, 0, 16, 26, 12, 22, 10); function lf(k) { let s = 0; for (let j = 2; j <= k; j++) s += Math.log(j); return s; } function reste(u, n) { let P = [], s = 0; for (let k = n; k < n + 40; k++) { s += (k - n) % 2 ? -u(k) : u(k); if (k >= n + 12) P.push(s); } while (P.length > 1) P = P.slice(1).map((y, j) => (y + P[j]) / 2); return Math.abs(P[0]); }
    let s = R.axes(); [5, 10, 15].forEach(d => { s += ligne(R.X(0), R.Y(d), R.X(M), R.Y(d), "s-lien"); }); const D = G.map(([c, , , e]) => { const V = Array.from({ length: M }, (_, k) => -Math.log10(Math.max(e(k + 1), 1e-300))); s += chemin27(V.map((d, k) => [R.X(k + 1), R.Y(Math.max(0, d))]), c); return V; }); F.svg(h, dec24(F, h, "ef27", s)); [5, 10, 15].forEach(d => F.etiq(R.X(0) - 5, R.Y(d), String(d), "encre2", "g")); [5, 10, 15, 20].forEach(n => F.etiq(R.X(n), h - 9, String(n), "encre2", "c"));
    F.tete(G.map(([, c, n]) => `<span style="color:var(--${c === "encre2" ? "encre" : c})">${formule(n)}</span>`).join(" &nbsp; "));
    F.phrase(T`En abscisse, le nombre de termes ; en ordonnée, le nombre de décimales exactes au point $x$. Avec dix termes, on obtient environ $${Math.floor(D[0][9])}$ décimales de $e^x$ (bleu), $${Math.max(0, Math.floor(D[1][9]))}$ de $\arctan x$ (rose) et $${Math.max(0, Math.floor(D[2][9]))}$ de $\ln(1+x)$ (vert). ${q === 20 ? T`En $x=1$, au bord, les deux dernières convergent encore, mais désespérément lentement.` : T`La factorielle fait gagner de plus en plus de décimales à chaque terme. Sans elle, le gain est constant.`}`); F.alt(`Nombre de décimales exactes selon le nombre de termes, en x = ${virg(x)}.`);
  };
};

/* 27.8 : sommes partielles de la solution de x y'' + y' + x y = 0. */
FIGURES.tambourfig = F => {
  let N = 4; F.regle(v => formule(`N=${v}`), 0, 20, 1, N, v => { N = v; });
  return () => {
    const P = (x, M) => { let s = 0, u = 1; for (let k = 0; k <= M; k++) { s += u; u *= -x * x / 4 / (k + 1) ** 2; } return Math.max(-50, Math.min(50, s)); }, h = 230, R = cad14(F, h, 0, 14, -1.1, 1.25, 12, 10, 8, 8); let z = 0; for (let x = 0; x < 14; x += .01) if (Math.abs(P(x, N) - P(x, 45)) < .02) z = x; else break;
    F.svg(h, dec24(F, h, "eg27", `<rect class="s-bande" x="${R.X(0).toFixed(1)}" y="0" width="${(R.X(z) - R.X(0)).toFixed(1)}" height="${h}"/>` + R.axes() + R.courbe(x => P(x, 45), "s-escalier", 0, 14, 400) + R.courbe(x => P(x, N), "s-courbe", 0, 14, 600)) + rond(R.X(2.4048), R.Y(0), 4.5, "temoin")); F.etiq(R.X(2.4048) + 4, R.Y(0) - 14, "2{,}405", "encre2", "d");
    F.tete(formule(T`y(x)\approx\sum_{k=0}^{${N}}\frac{(-1)^kx^{2k}}{4^k(k!)^2}`)); F.phrase(T`En rose, la solution ; en bleu, la somme de ses $${N + 1}$ premier${N ? "s" : ""} terme${N ? "s" : ""}, un polynôme de degré $${2 * N}$. Dans la bande, l'écart est inférieur à $0{,}02$. Cette courbe est le profil d'une peau de tambour : le bord fixe se place en un point où elle s'annule, le premier étant voisin de $2{,}405$.`); F.alt(`Solution de l'équation du tambour et somme de ${N + 1} termes. L'écart est inférieur à 0,02 jusqu'à x = ${virg(z, 1)}.`);
  };
};

/* 27.9 : colonnes et lignes. */
FIGURES.lignescolonnesfig = F => {
  let q = 12, j = 2; F.regle(v => formule(`x=${vir(v / 20, 2)}`), 6, 16, 1, q, v => { q = v; }); F.regle(v => T`ligne ${formule(String(v))}`, 1, 5, 1, j, v => { j = v; });
  return () => {
    const x = q / 20, tot = x / (1 - x), M = 40, H = 7, h = 230, R = cad14(F, h, 0, tot, 0, H, 14, 10, 10, 8); let s = "", X = 0; for (let n = 1; n <= M; n++) { const w = x ** n; for (let k = 1; k <= Math.min(n, H); k++) s += boite15(R.X(X), R.Y(k), Math.max(.3, R.X(X + w) - R.X(X)), R.Y(k - 1) - R.Y(k), k === j ? "s-plan-g" : "s-plan-f"); X += w; }
    F.svg(h, dec24(F, h, "eh27", s) + ligne(8, R.Y(0), F.W - 6, R.Y(0), "s-axe"));
    F.tete(formule(T`\sum_{n=1}^{+\infty}nx^n${eg16(x / (1 - x) ** 2, 3)}`) + n16(T`ligne $${j}$ : $\frac{x^{${j === 1 ? "" : j}}}{1-x}${eg16(x ** j / (1 - x), 3)}$`.replace("x^{}", "x").replace(/\$(.*?)\$/g, (_, f) => formule(f))));
    F.phrase(T`La colonne $n$ a pour largeur $x^n$ et contient $n$ cases de hauteur $1$ : son aire est $nx^n$. La ligne $${j}$, en rose, commence à la colonne $${j}$ : son aire est $x^{${j}}+x^{${j + 1}}+\cdots$ Le dessin montre les sept premières lignes. Additionner les colonnes ou les lignes donne le même total, $\frac{x}{(1-x)^2}$.`.replace("x^{1}+", "x+")); F.alt(`Colonnes de largeur x puissance n et de hauteur n, pour x = ${virg(x)}. L'aire totale vaut ${virg(x / (1 - x) ** 2, 3)}.`);
  };
};

/* 27.10 : le chemin des sommes partielles. */
FIGURES.spiraleentfig = F => {
  let i = 0, q = 17, a = 4; F.choix([T`$\frac{1}{1-z}$`, "$e^z$"], 0, v => { i = v; }); F.regle(v => formule(`|z|=${vir(i ? v / 5 : v / 20, 2)}`), 1, 21, 1, q, v => { q = v; }); F.regle(v => T`angle ${formule(T`${v * 15}^{\circ}`)}`, 0, 12, 1, a, v => { a = v; });
  return () => {
    const r = i ? q / 5 : q / 20, t = a * Math.PI / 12, z = [r * Math.cos(t), r * Math.sin(t)], P = [[0, 0]]; let u = [1, 0], s = [0, 0]; for (let n = 0; n < 70; n++) { s = [s[0] + u[0], s[1] + u[1]]; P.push(s); const v = [u[0] * z[0] - u[1] * z[1], u[0] * z[1] + u[1] * z[0]]; u = i ? [v[0] / (n + 1), v[1] / (n + 1)] : v; }
    const conv = i || r < 1, d = (1 - z[0]) ** 2 + z[1] ** 2, S = i ? [Math.exp(z[0]) * Math.cos(z[1]), Math.exp(z[0]) * Math.sin(z[1])] : [(1 - z[0]) / d, z[1] / d], Q = conv ? P : P.slice(0, 30), B = [...Q.slice(0, 26), ...(conv ? [S] : [])], xs = B.map(p => p[0]), ys = B.map(p => p[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, h = 250, e = Math.min((F.W - 50) / Math.max(1e-6, Math.max(...xs) - Math.min(...xs)), (h - 44) / Math.max(1e-6, Math.max(...ys) - Math.min(...ys)), 110), X = x => F.W / 2 + (x - mx) * e, Y = y => h / 2 - (y - my) * e;
    F.svg(h, dec24(F, h, "ei27", ligne(0, Y(0), F.W, Y(0), "s-axe") + ligne(X(0), 0, X(0), h, "s-axe") + chemin27(Q.map(p => [X(p[0]), Y(p[1])]), "s-courbe") + Q.slice(1, 26).map(p => rond(X(p[0]), Y(p[1]), 2.6)).join("") + (conv ? rond(X(S[0]), Y(S[1]), 6, "dehors") : ""))); const c = v => vir(v, 2), T1 = T`${c(S[0])}${Math.abs(S[1]) < .005 ? "" : (S[1] < 0 ? "-" : "+") + c(Math.abs(S[1])) + T`\,i`}`;
    F.tete(conv ? formule(T`${i ? "e^z" : T`\frac{1}{1-z}`}\approx${T1}`) : "la série diverge"); F.phrase(T`Chaque segment ajoute un terme : il tourne de l'angle de $z$, et sa longueur est ${i ? T`multipliée par $\frac{|z|}{n}$. Elle peut grandir au début, puis elle fond : le chemin s'arrête toujours, au point rose $e^z$.` : conv ? T`multipliée par $|z|$. Le chemin spirale vers le point rose, $\frac{1}{1-z}$.` : r > 1 + 1e-9 ? T`multipliée par $|z|>1$ : le chemin s'enfuit.` : T`toujours $1$ : ${a ? "le chemin tourne sans jamais s'arrêter" : "le chemin avance sans fin"}. Sur le cercle, la série géométrique diverge partout.`}`);
    F.alt(`Chemin des sommes partielles de la série ${i ? "exponentielle" : "géométrique"} pour un point de module ${virg(r)} et d'angle ${a * 15} degrés. ${conv ? `Limite : ${virg(S[0])} + ${virg(S[1])} i.` : "Divergence."}`);
  };
};

/* Problème : toutes les triangulations d'un polygone convexe. */
FIGURES.triangulationfig = F => {
  const memo = {}, tri = (i, j) => { const c = i + "," + j; if (memo[c]) return memo[c]; if (j - i < 2) return memo[c] = [[]]; const L = []; for (let k = i + 1; k < j; k++) for (const a of tri(i, k)) for (const b of tri(k, j)) L.push([[i, k, j], ...a, ...b]); return memo[c] = L; };
  let m = 5, q = 1; F.regle(v => T`côtés : ${formule(String(v))}`, 3, 8, 1, m, v => { m = v; }); F.regle(v => { const C = tri(0, m - 1).length; return T`découpage ${formule(T`${Math.min(C, 1 + Math.floor((v - 1) / 131 * (C - 1) + 1e-9))}`)}`; }, 1, 132, 1, q, v => { q = v; });
  return () => {
    const L = tri(0, m - 1), C = L.length, k = Math.min(C - 1, Math.floor((q - 1) / 131 * (C - 1) + 1e-9)), h = 240, r = 98, cx = F.W / 2, cy = h / 2, P = j => { const t = Math.PI / 2 + Math.PI / m + 2 * Math.PI * j / m; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }; let s = "";
    L[k].forEach((t, j) => { s += `<path class="${j ? "s-plan-f" : "s-plan-g"}" style="stroke-width:2;stroke-linejoin:round" d="M${t.map(a => P(a).map(v => v.toFixed(1)).join(" ")).join("L")}Z"/>`; }); s += ligne(...P(0), ...P(m - 1), "s-seuil") + Array.from({ length: m }, (_, j) => rond(...P(j), 3.6)).join(""); F.svg(h, s);
    F.tete(formule(T`C_{${m - 2}}=${C}`) + n16(T`découpage ${formule(String(k + 1))}`)); F.phrase(T`Un polygone à $${m}$ côtés, découpé en $${m - 2}$ triangle${m > 3 ? "s" : ""} par $${m - 3}$ diagonale${m > 4 ? "s" : ""}. Il y a $${C}$ découpage${C > 1 ? "s" : ""} possible${C > 1 ? "s" : ""}. En rose, le triangle qui s'appuie sur le côté du bas : ${m > 3 ? "de chaque côté de lui, il reste un polygone plus petit, ou rien." : "il est seul."}`); F.alt(`Découpage numéro ${k + 1} sur ${C} d'un polygone à ${m} côtés en triangles.`);
  };
};
