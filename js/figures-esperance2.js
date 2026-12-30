"use strict";
/* Figures à manipuler du chapitre 30. Même cadre que js/figures.js (poserFigure). Réutilise barres25, poi25 (figures-discretes.js), pan29 (figures-parametre.js),
   vir (figures-techniques.js), eg16, n16, bin16 (figures-probabilites.js), boite15 (figures-denombrement.js). */
const geo30 = (p, n) => Array.from({ length: n + 1 }, (_, k) => k ? p * (1 - p) ** (k - 1) : 0);
/* Hasard reproductible : une graine, une suite de réels de [0, 1[. */
const des30 = g => { let a = (g * 2654435761 + 12345) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const tirePoi30 = (u, la) => { let k = 0, p = Math.exp(-la), s = p; const x = u(); while (x > s && k < 400) { p *= la / ++k; s += p; } return k; };

/* 30.1 : les sommes de n P(X=n), qui se stabilisent ou non. */
FIGURES.cumulfig = F => {
  let i = 0, N = 12; const L = [
    { n: T`$\mathcal{G}\left(\frac16\right)$`, f: n => (5 / 6) ** (n - 1) / 6, y: 8, l: 6, t: T`Pour un dé, le premier $6$ : la somme se stabilise à $6$.` },
    { n: T`$\frac{4}{n(n+1)(n+2)}$`, f: n => 4 / n / (n + 1) / (n + 2), y: 3, l: 2, t: T`Elle se stabilise aussi, plus lentement : la limite est $2$.` },
    { n: T`$\frac{1}{n(n+1)}$`, f: n => 1 / n / (n + 1), y: 5, l: null, t: T`Les probabilités ont bien pour somme $1$, mais la somme rose grandit sans fin, comme $\ln n$ : l'espérance est infinie.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`N=${v}`), 1, 60, 1, N, v => { N = v; });
  return () => {
    const l = L[i], h = 220, R = pan29(24, F.W - 34, h, 0, 60, 0, l.y); let s = 0, c = "", p = 0; for (let n = 1; n <= N; n++) { const a = s; s += n * l.f(n); p += l.f(n); const w = R.X(1) - R.X(0); c += `<rect class="s-plan-g" x="${(R.X(n) - w * .9).toFixed(1)}" y="${R.Y(s).toFixed(1)}" width="${(w * .8).toFixed(1)}" height="${(R.Y(0) - R.Y(s)).toFixed(1)}"/><rect class="s-plan-f" x="${(R.X(n) - w * .9).toFixed(1)}" y="${R.Y(s).toFixed(1)}" width="${(w * .8).toFixed(1)}" height="${Math.max(.6, R.Y(a) - R.Y(s)).toFixed(1)}"/>`; }
    F.svg(h, R.dans(c) + R.axes() + (l.l ? ligne(R.X(0), R.Y(l.l), R.X(60), R.Y(l.l), "s-seuil") : "")); [20, 40, 60].forEach(k => F.etiq(R.X(k) - (k === 60 ? 6 : 0), h - 9, String(k), "encre2", "c")); if (l.l) F.etiq(18, R.Y(l.l), String(l.l), "algebre", "g");
    F.tete(formule(T`\sum_{n=1}^{${N}}n\,P(X=n)${eg16(s, 3)}`) + n16(formule(l.l ? `E(X)=${l.l}` : T`E(X)=+\infty`))); F.phrase(T`En bleu, ce qu'ajoute le terme de rang $n$ ; en rose, le total des termes précédents. ${l.t} Les ${N} premières probabilités ont pour somme $${eg16(p, 3).replace(/^=|^\\approx\s*/, "")}$.`.replace(`Les 1 premières probabilités ont`, "La première probabilité a").replace(/Les (\d+) premières/, (_, k) => `Les $${k}$ premières`)); F.alt(`Somme des ${N} premiers termes : ${virg(s, 3)}. ${l.l ? "Espérance : " + l.l : "L'espérance est infinie."}`);
  };
};

/* 30.2 : la même surface, par valeurs ou par étages. */
FIGURES.etagesfig = F => {
  let i = 0, k = 2; const P = [.1, .25, .3, .2, .1, .05]; F.choix(["Par valeurs", "Par étages"], 0, v => { i = v; }); F.regle(v => i ? T`étage ${formule(`k=${v}`)}` : formule(`n=${v}`), 1, 5, 1, k, v => { k = v; });
  return () => {
    const h = 230, W = F.W - 44, X = p => 30 + W * p, Y = n => h - 28 - n * 36; let s = "", x = 0; const D = P.map(p => { const a = x; x += p; return a; });
    if (i) for (let j = 1; j <= 5; j++) s += boite15(X(D[j]), Y(j) + 1, X(1) - X(D[j]), 34, j === k ? "s-plan-g" : "s-plan-f", 0); else P.forEach((p, n) => { if (n) s += boite15(X(D[n]) + .8, Y(n), W * p - 1.6, Y(0) - Y(n), n === k ? "s-plan-g" : "s-plan-f", 0); });
    F.svg(h, s + ligne(X(0), Y(0), X(1), Y(0), "s-axe") + ligne(X(0), Y(0) + 4, X(0), Y(5) - 8, "s-axe")); for (let n = 1; n <= 5; n++) F.etiq(20, Y(n), String(n), "encre2", "g"); P.forEach((p, n) => { if (W * p > 16) F.etiq(X(D[n] + p / 2), h - 14, `p_{${n}}`, "encre2", "c"); });
    const q = P.slice(k).reduce((a, b) => a + b, 0); F.tete(formule(i ? T`P(X\geqslant${k})=${vir(q, 2)}` : T`${k}\times P(X=${k})=${vir(k * P[k], 2)}`) + n16(formule(`E(X)=${vir(P.reduce((a, p, n) => a + n * p, 0), 2)}`)));
    F.phrase(i ? T`En rose, l'étage numéro $${k}$ : sa hauteur est $1$, et sa largeur est la somme des $p_n$ pour $n\geqslant${k}$, c'est-à-dire $P(X\geqslant${k})$. La surface totale est la somme des cinq étages.` : T`$p_n=P(X=n)$. En rose, le rectangle de largeur $p_{${k}}$ et de hauteur $${k}$. La surface totale est la somme des $n\,p_n$ : c'est l'espérance. Passe maintenant à « Par étages ».`); F.alt(`Escalier de six marches. ${i ? `L'étage ${k} a pour aire ${virg(q, 2)}` : `Le rectangle ${k} a pour aire ${virg(k * P[k], 2)}`}. L'aire totale est ${virg(P.reduce((a, p, n) => a + n * p, 0), 2)}.`);
  };
};

/* 30.3 : f(n) P(X=n) pour une loi de Poisson. */
FIGURES.transfertfig = F => {
  let i = 1, la = 3; const L = [{ n: T`$f(x)=1$`, f: () => 1, e: () => 1, t: "1" }, { n: T`$f(x)=x$`, f: x => x, e: l => l, t: T`\lambda` }, { n: T`$f(x)=x^2$`, f: x => x * x, e: l => l * l + l, t: T`\lambda^2+\lambda` }, { n: T`$f(x)=2^x$`, f: x => 2 ** x, e: l => Math.exp(l), t: T`e^\lambda` }];
  F.choix(L.map(l => l.n), 1, v => { i = v; }); F.regle(v => formule(T`\lambda=${v}`), 1, 6, 1, la, v => { la = v; });
  return () => {
    const l = L[i], N = F.W < 420 ? 16 : 20, P = poi25(la, N - 1), V = P.map((p, n) => p * l.f(n)), M = Math.max(...V), m = V.indexOf(M), e = l.e(la); barres25(F, V, 0, n => n === m, 210, M); F.tete(formule(T`E\big(f(X)\big)=${l.t === "1" ? "1" : `${l.t}${eg16(e, 2)}`}`));
    F.phrase(T`$X\sim\mathcal{P}(${la})$. La barre numéro $n$ représente $f(n)\,P(X=n)$, et la somme de toutes les barres est $E\big(f(X)\big)$. En rose, la plus haute : $n=${m}$. ${["Ce sont les probabilités elles-mêmes.", "Avec $f(x)=x$, on retrouve l'espérance.", "Avec le carré, les grandes valeurs comptent davantage : la bosse se décale.", T`Avec $2^x$, elle se décale encore : on retrouve la forme d'une loi $\mathcal{P}(${2 * la})$.`][i]}`); F.alt(`Diagramme en barres. L'espérance de f(X) vaut environ ${virg(e, 2)}. La plus haute barre est au rang ${m}.`);
  };
};

/* 30.4 : espérance plus ou moins écart type. */
FIGURES.dispersionfig = F => {
  let i = 0, m = 6; F.choix(["Loi de Poisson", "Loi géométrique"], 0, v => { i = v; }); F.regle(v => `espérance : ${formule(String(v))}`, 2, 16, 1, m, v => { m = v; });
  return () => {
    const N = F.W < 420 ? 30 : 40, L = i ? geo30(1 / m, N) : poi25(m, N), s = i ? Math.sqrt(m * (m - 1)) : Math.sqrt(m); let d = 0; L.forEach((p, k) => { if (Math.abs(k - m) <= s + 1e-9) d += p; }); if (!i) { const Z = poi25(m, 80); d = Z.reduce((a, p, k) => a + (Math.abs(k - m) <= s + 1e-9 ? p : 0), 0); } else { d = 0; for (let k = 1; k <= 200; k++) if (Math.abs(k - m) <= s + 1e-9) d += (1 / m) * (1 - 1 / m) ** (k - 1); }
    barres25(F, L, 0, k => Math.abs(k - m) <= s + 1e-9, 210); F.tete(formule(T`\sigma(X)=${i ? T`\sqrt{${m * (m - 1)}}` : T`\sqrt{${m}}`}${Number.isInteger(s) ? `=${s}` : T`\approx${vir(s, 2)}`}`) + n16(formule(`E(X)=${m}`)));
    F.phrase(T`En rose, les valeurs à moins d'un écart type de l'espérance. Leur probabilité totale est environ $${vir(d, 2)}$. ${i ? T`Pour une loi géométrique, $\sigma=\frac{\sqrt q}{p}$ : l'écart type est presque aussi grand que l'espérance. L'attente est très irrégulière.` : T`Pour une loi de Poisson, $\sigma=\sqrt\lambda$ : quand la moyenne est multipliée par $4$, la dispersion est seulement doublée.`}`); F.alt(`Loi d'espérance ${m} et d'écart type ${virg(s, 2)}.`);
  };
};

/* 30.5 : le trinôme E((tX+Y)²). */
FIGURES.trinomefig = F => {
  let c = 6; F.regle(v => formule(T`E(XY)=${vir(v / 5, 1)}`), -10, 10, 1, c, v => { c = v; });
  return () => {
    const b = c / 5, h = 230, R = pan29(12, F.W - 24, h, -4.4, 4.4, -.6, 8), f = t => t * t + 2 * b * t + 4, m = 4 - b * b; F.svg(h, R.dans(R.courbe(f, "s-courbe")) + R.axes() + ligne(R.X(-b), R.Y(0), R.X(-b), R.Y(m), "s-tiret") + rond(R.X(-b), R.Y(m), 5.5, "temoin")); F.etiq(R.X(4.4) - 6, h - 6, "t", "encre2", "c");
    F.tete(formule(T`E(XY)^2=${vir(b * b, 2)}`) + n16(formule(T`E(X^2)\,E(Y^2)=4`))); F.phrase(T`Ici, $E(X^2)=1$ et $E(Y^2)=4$. La courbe est celle de $t\mapsto E\big((tX+Y)^2\big)$, qui est toujours positive. Son minimum est $4-E(XY)^2=${vir(m, 2)}$. ${m < 1e-9 ? T`La parabole touche l'axe : $Y=${b > 0 ? "" : "-"}2X$ presque sûrement. C'est le cas d'égalité, et on ne peut pas aller plus loin.` : T`Pour que la courbe reste au-dessus de l'axe, $E(XY)$ doit rester entre $-2$ et $2$.`}`); F.alt(`Parabole de minimum ${virg(m, 2)}, pour une espérance du produit égale à ${virg(b, 1)}.`);
  };
};

/* 30.6 : trajectoires de la moyenne. */
FIGURES.loifaiblefig = F => {
  let i = 0, g = 1, e = 4; const L = [
    { n: "Loi de Poisson", d: u => tirePoi30(u, 2), m: 2, v: 2, y: 4, t: T`$X_1\sim\mathcal{P}(2)$` }, { n: "Loi géométrique", d: u => 1 + Math.floor(Math.log(1 - u()) / Math.log(.5)), m: 2, v: 2, y: 4, t: T`$X_1\sim\mathcal{G}\left(\frac12\right)$` },
    { n: "Sans espérance finie", d: u => Math.floor(1 / (1 - u())), m: null, y: 16, t: T`$P(X_1=n)=\frac{1}{n(n+1)}$` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => `tirage numéro ${formule(String(v))}`, 1, 30, 1, g, v => { g = v; }); F.regle(v => formule(T`\varepsilon=${vir(v / 10, 1)}`), 1, 8, 1, e, v => { e = v; });
  return () => {
    const l = L[i], N = 1000, h = 240, R = pan29(24, F.W - 34, h, 0, N, 0, l.y), ep = e / 10; let c = "", fin = [];
    for (let j = 0; j < 4; j++) { const u = des30(g * 17 + j + 100 * i); let s = 0, d = ""; for (let n = 1; n <= N; n++) { s += l.d(u); if (n < 40 || n % 5 === 0) d += `${d ? "L" : "M"}${R.X(n).toFixed(1)} ${Math.max(-50, R.Y(s / n)).toFixed(1)}`; } fin.push(s / N); c += `<path class="${j ? "s-lien15" : "s-courbe"}" style="fill:none" d="${d}"/>`; }
    F.svg(h, (l.m ? `<rect class="s-bande" x="${R.X(0)}" y="${R.Y(l.m + ep).toFixed(1)}" width="${(R.X(N) - R.X(0)).toFixed(1)}" height="${(R.Y(l.m - ep) - R.Y(l.m + ep)).toFixed(1)}"/>` + ligne(R.X(0), R.Y(l.m), R.X(N), R.Y(l.m), "s-seuil") : "") + R.dans(c) + R.axes()); [500, 1000].forEach(k => F.etiq(R.X(k) - (k === N ? 14 : 0), h - 9, k === N ? T`1\,000` : "500", "encre2", "c")); (l.m ? [2, 4] : [5, 10, 15]).forEach(k => F.etiq(18, R.Y(k), String(k), k === l.m ? "algebre" : "encre2", "g"));
    F.tete(formule(T`M_{1\,000}${eg16(fin[0], 3)}`) + (l.m ? n16(formule(T`m=2`)) : "")); F.phrase(l.m ? T`${l.t}. Quatre suites de $1\,000$ tirages, et leur moyenne $M_n$. La bande va de $m-\varepsilon$ à $m+\varepsilon$. Pour $n=1\,000$, la loi faible majore la probabilité d'en sortir par $\frac{V(X_1)}{n\,\varepsilon^2}${eg16(l.v / N / ep / ep, 3)}$.` : T`${l.t}. Quatre suites de $1\,000$ tirages. De temps en temps, une valeur énorme fait sauter la moyenne. Aucune bande ne la retient : il n'y a pas d'espérance finie. Change le tirage : l'arrivée est à chaque fois différente.`); F.alt(`Moyennes de quatre suites de tirages. La première finit à ${virg(fin[0], 2)}.`);
  };
};

/* 30.7 : les barres P(X=n) t^n, et la courbe de G. */
FIGURES.generatricefig = F => {
  let i = 0, t = 7; const L = [{ n: T`$\mathcal{B}(p)$, somme de quatre`, p: bin16(4, .5), G: t => ((1 + t) / 2) ** 4, e: T`\left(\frac{1+t}{2}\right)^4` }, { n: T`$\mathcal{G}\left(\frac12\right)$`, p: geo30(.5, 14), G: t => t / (2 - t), e: T`\frac{t}{2-t}` }, { n: T`$\mathcal{P}(2)$`, p: poi25(2, 14), G: t => Math.exp(2 * t - 2), e: T`e^{2(t-1)}` }]; L[0].n = T`$\mathcal{B}\left(4,\frac12\right)$`;
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`t=${vir(v / 10, 1)}`), 0, 10, 1, t, v => { t = v; });
  return () => {
    const l = L[i], u = t / 10, [[a, w, b, v], h] = deux29(F), N = 9, c = w / N, H = h - 46, M = Math.max(...l.p); let s = ""; for (let n = 0; n < N; n++) { const p = l.p[n] || 0, q = p * u ** n; if (p > 0) s += `<rect class="s-case" x="${(a + n * c + c * .1).toFixed(1)}" y="${(h - 24 - H * p / M).toFixed(1)}" width="${(c * .8).toFixed(1)}" height="${(H * p / M).toFixed(1)}"/>` + boite15(a + n * c + c * .1, h - 24 - H * q / M, c * .8, Math.max(.5, H * q / M), "s-plan-f"); }
    const R = pan29(b, v, h, 0, 1.05, 0, 1.08, 24), G = l.G(u); F.svg(h, s + ligne(a, h - 24, a + w, h - 24, "s-axe") + R.dans(R.courbe(l.G, "s-courbe", 0, 1)) + R.axes() + ligne(R.X(u), R.Y(0), R.X(u), R.Y(G), "s-tiret") + rond(R.X(1), R.Y(1), 4) + rond(R.X(u), R.Y(G), 5.5, "temoin")); for (let n = 0; n < N; n += 2) F.etiq(a + (n + .5) * c, h - 11, String(n), "encre2", "c"); F.etiq(R.X(1), h - 11, "1", "encre2", "c"); F.etiq(R.X(0) + 2, h - 11, "0", "encre2", "c");
    F.tete(formule(T`G_X(${vir(u, 1)})${eg16(G, 3)}`) + n16(formule(T`G_X(t)=${l.e}`))); F.phrase(T`À gauche, le contour est $P(X=n)$, et la partie pleine est $P(X=n)\,t^n$. La somme des parties pleines est la hauteur du point, à droite. ${t === 10 ? T`Pour $t=1$, rien n'est réduit : la somme est $1$.` : t === 0 ? T`Pour $t=0$, il ne reste que $P(X=0)${eg16(l.p[0], 3)}$.` : T`Plus $n$ est grand, plus la barre est réduite.`}`); F.alt(`La fonction génératrice vaut ${virg(G, 3)} en ${virg(u, 1)}.`);
  };
};

/* 30.8 : la corde entre t et 1. */
FIGURES.cordeunfig = F => {
  let i = 0, t = 5; const L = [{ n: T`$\mathcal{G}\left(\frac12\right)$`, G: t => t / (2 - t), l: 2 }, { n: T`$\mathcal{P}\left(\frac12\right)$`, G: t => Math.exp((t - 1) / 2), l: .5 }, { n: T`$1-\sqrt{1-t}$`, G: t => 1 - Math.sqrt(Math.max(0, 1 - t)), l: null }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`t=${vir(1 - .5 ** (v / 2), v < 11 ? 3 : 4)}`), 0, 20, 1, t, v => { t = v; });
  return () => {
    const l = L[i], u = 1 - .5 ** (t / 2), h = 240, R = pan29(14, Math.min(F.W - 28, 420), h, 0, 1.12, -.12, 1.15), G = l.G(u), p = (1 - G) / (1 - u); F.svg(h, R.dans(R.courbe(l.G, "s-courbe", 0, 1, 400) + R.courbe(x => 1 + p * (x - 1), "s-escalier", 0, 1.12) + (l.l ? R.courbe(x => 1 + l.l * (x - 1), "s-tiret", 0, 1.12) : ligne(R.X(1), R.Y(0), R.X(1), R.Y(1.15), "s-tiret"))) + R.axes() + rond(R.X(1), R.Y(1), 5) + rond(R.X(u), R.Y(G), 5, "dehors")); F.etiq(R.X(1), h - 8, "1", "encre2", "c"); F.etiq(R.X(0) + 2, h - 8, "0", "encre2", "c");
    F.tete(formule(T`\frac{G(1)-G(t)}{1-t}\approx${vir(p, 3)}`) + n16(formule(l.l ? T`E(X)=G'(1)=${l.l === 2 ? "2" : T`\frac12`}` : T`E(X)=+\infty`))); F.phrase(l.l ? T`En rose, la corde entre les points d'abscisses $t$ et $1$ ; en pointillés, la tangente en $1$. Quand $t$ s'approche de $1$, la pente de la corde augmente et tend vers l'espérance.` : T`Ici, $P(X=1)=\frac12$, $P(X=2)=\frac18$, $P(X=3)=\frac{1}{16}$, et ainsi de suite. La courbe arrive verticalement en $1$ : la pente vaut $\frac{1}{\sqrt{1-t}}$, et elle dépasse tous les nombres. L'espérance est infinie.`); F.alt(`Pente de la corde : ${virg(p, 3)}. ${l.l ? "Espérance : " + virg(l.l, 1) : "Espérance infinie."}`);
  };
};

/* 30.9 : puissances d'une fonction génératrice. */
FIGURES.sommeindepfig = F => {
  let i = 0, n = 3; const L = [{ n: "Un dé", p: [0, 1, 1, 1, 1, 1, 1].map(x => x / 6), e: T`\frac{t+t^2+\cdots+t^6}{6}` }, { n: "Une pièce", p: [.5, .5], e: T`\frac{1+t}{2}` }, { n: "Une loi bizarre", p: [.5, 0, 0, .3, 0, 0, .2], e: T`\frac{5+3t^3+2t^6}{10}` }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 12, 1, n, v => { n = v; });
  return () => {
    const l = L[i]; let S = [1]; for (let k = 0; k < n; k++) { const Z = Array(S.length + l.p.length - 1).fill(0); S.forEach((a, x) => l.p.forEach((b, y) => { Z[x + y] += a * b; })); S = Z; } const m = l.p.reduce((a, p, k) => a + k * p, 0), a = i === 0 ? n : 0, M = S.indexOf(Math.max(...S)); barres25(F, S.slice(a), a, k => k === M, 210);
    F.tete(formule(T`P(S_{${n}}=${M})${eg16(S[M], 4)}`) + n16(formule(`G_X(t)=${l.e}`))); F.phrase(T`On développe $G_X(t)^{${n}}$ : le coefficient de $t^k$ est $P(S_{${n}}=k)$. En rose, une valeur la plus probable. L'espérance est $${n}\times${vir(m, 1)}=${vir(n * m, 1)}$. ${n < 4 ? T`Augmente $n$.` : i === 2 ? "Même en partant d'une loi très irrégulière, une cloche finit par se dessiner, avec quelques dents." : "La même cloche apparaît."}`.replace("{1}$ : le", "{1}$ : le").replace("G_X(t)^{1}", "G_X(t)")); F.alt(`Loi de la somme de ${n} variables. La valeur la plus probable est ${M}, avec la probabilité ${virg(S[M], 3)}.`);
  };
};

/* 30.10 : un nombre aléatoire de lignes, un nombre aléatoire de points par ligne. */
FIGURES.grappefig = F => {
  let i = 0, g = 3; const L = [{ n: "Œufs et poussins", N: u => tirePoi30(u, 6), X: u => u() < .5 ? 1 : 0, EN: 6, EX: .5, x: T`\frac12`, t: T`$N\sim\mathcal{P}(6)$ œufs, et chacun éclot une fois sur deux.`, m: 1 }, { n: "Clients et achats", N: u => tirePoi30(u, 4), X: u => tirePoi30(u, 2), EN: 4, EX: 2, x: "2", t: T`$N\sim\mathcal{P}(4)$ clients, et chacun achète $X\sim\mathcal{P}(2)$ articles.`, m: 8 }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => `tirage numéro ${formule(String(v))}`, 1, 200, 1, g, v => { g = v; });
  return () => {
    const l = L[i], tir = k => { const u = des30(k * 31 + i * 5000), N = l.N(u), A = Array.from({ length: N }, () => l.X(u)); return [N, A, A.reduce((a, b) => a + b, 0)]; }, [N, A, S] = tir(g), h = i ? 210 : 160, d = i ? Math.min(20, (F.W - 80) / 9) : 22; let s = ""; const nl = i ? 8 : 5;
    if (i) A.slice(0, 9).forEach((x, k) => { const y = 16 + k * 21; s += rond(16, y, 6, "garde") + ligne(26, y, 34, y, "s-axe"); for (let j = 0; j < x; j++) s += rond(46 + j * d, y, 5.5, "dehors"); }); else A.forEach((x, k) => { const c = Math.floor((F.W - 20) / 40), px = 24 + (k % c) * 40, py = 30 + Math.floor(k / c) * 46; s += `<ellipse class="${x ? "s-plan-g" : "s-case"}" cx="${px}" cy="${py}" rx="13" ry="17"/>` + (x ? rond(px, py, 5, "dehors") : ""); });
    F.svg(h, s || texteSvg(F.W / 2, 100, i ? "aucun client" : "aucun œuf")); let m = 0; for (let k = 1; k <= g; k++) m += tir(k)[2]; F.tete(formule(`N=${N},\\quad S=${S}`) + n16(formule(T`E(S)=${l.EN}\times${l.x}=${l.EN * l.EX}`))); F.phrase(T`${l.t} ${i ? "En bleu, un client par ligne ; en rose, ses articles." : "En rose, les œufs éclos."} Sur les $${g}$ premiers tirages, la moyenne de $S$ est $${eg16(m / g, 2).replace(/^=|^\\approx\s*/, "")}$. Avance dans les tirages : elle se rapproche de $E(N)\,E(X)$.`.replace(T`Sur les $1$ premiers tirages, la moyenne de $S$ est`, "Au premier tirage, $S$ vaut")); F.alt(`Tirage numéro ${g} : N vaut ${N}, et la somme vaut ${S}.`);
  };
};

/* Problème : la suite des x_n, en escargot sur la courbe de G. */
FIGURES.extinctionfig = F => {
  let m = 13, n = 4; F.regle(v => `nombre moyen de fils : ${formule(`m=${vir(v / 10, 1)}`)}`, 5, 20, 1, m, v => { m = v; }); F.regle(v => `génération ${formule(`n=${v}`)}`, 0, 25, 1, n, v => { n = v; });
  return () => {
    /* Loi : P(X=0)=a, P(X=k)=(1-a)(1-c)c^(k-1), avec c = 0,6 et a = 1-m(1-c). */
    const M = m / 10, c = .6, a = 1 - M * (1 - c), G = t => a + (1 - a) * (1 - c) * t / (1 - c * t), q = Math.min(1, a / c), h = Math.min(F.W - 20, 300), R = pan29((F.W - h) / 2 + 8, h - 16, h, 0, 1, 0, 1.03, 22, 8); let x = 0, s = ""; for (let k = 0; k < n; k++) { const y = G(x); s += ligne(R.X(x), R.Y(x), R.X(x), R.Y(y), "s-escalier") + ligne(R.X(x), R.Y(y), R.X(y), R.Y(y), "s-escalier"); x = y; }
    F.svg(h, R.dans(ligne(R.X(0), R.Y(0), R.X(1), R.Y(1), "s-axe") + R.courbe(G, "s-courbe") + s) + R.axes() + rond(R.X(q), R.Y(q), 5, "garde") + rond(R.X(x), R.Y(0), 5.5, "temoin")); F.etiq(R.X(0) + 2, h - 8, "0", "encre2", "c"); F.etiq(R.X(1), h - 8, "1", "encre2", "c");
    F.tete(formule(T`x_{${n}}=P(Z_{${n}}=0)${eg16(x, 3)}`) + n16(formule(T`q${eg16(q, 3)}`))); F.phrase(T`En bleu, la courbe de $G$, et le premier point où elle coupe la droite $y=x$. L'escalier part de $0$ et monte vers ce point. ${M <= 1 ? T`Ici, $m\leqslant1$ : la seule intersection est en $1$, et le nom disparaît presque sûrement${M === 1 ? ", mais très lentement" : ""}.` : T`Ici, $m>1$ : la courbe coupe la droite avant $1$. Le nom a une chance de durer toujours, égale à environ $${vir(1 - q, 3)}$.`}`); F.alt(`Probabilité d'extinction à la génération ${n} : ${virg(x, 3)}. Limite : ${virg(q, 3)}.`);
  };
};
