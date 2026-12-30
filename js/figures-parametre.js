"use strict";
/* Figures à manipuler du chapitre 29. Même cadre que js/figures.js (poserFigure). Réutilise integ14 (figures-integration.js), vir (figures-techniques.js), eg16, n16 (figures-probabilites.js), deg17, rad17 (figures-prehilbertiens.js). */
/* Un repère dans une partie de la figure : x0 et w en pixels. Les courbes sont coupées au cadre. */
let nc29 = 0;
const pan29 = (x0, w, h, a, b, c, d, bas = 22, haut = 10) => {
  const X = x => x0 + (x - a) / (b - a) * w, Y = y => h - bas - (y - c) / (d - c) * (h - bas - haut), id = `p29-${++nc29}`, pts = (f, u, v, n) => Array.from({ length: n + 1 }, (_, k) => { const x = u + (v - u) * k / n, y = f(x); return [X(x), Math.max(-900, Math.min(1500, Y(Number.isFinite(y) ? y : d * 9)))]; }), ch = L => L.map(p => p.map(t => t.toFixed(1)).join(" ")).join("L"), zero = Math.max(c, Math.min(d, 0));
  return { X, Y, courbe: (f, cl, u = a, v = b, n = 200) => `<path class="${cl}" style="fill:none" d="M${ch(pts(f, u, v, n))}"/>`, aire: (f, cl, u = a, v = b, n = 200) => `<path class="${cl}" style="stroke:none" d="M${X(u).toFixed(1)} ${Y(zero).toFixed(1)}L${ch(pts(f, u, v, n))}L${X(v).toFixed(1)} ${Y(zero).toFixed(1)}Z"/>`, entre: (f, g, cl, u = a, v = b, n = 200) => `<path class="${cl}" style="stroke:none" d="M${ch(pts(f, u, v, n))}L${ch(pts(g, u, v, n).reverse())}Z"/>`, axes: () => ligne(x0, Y(zero), x0 + w, Y(zero), "s-axe") + (a <= 0 && b >= 0 ? ligne(X(0), haut - 6, X(0), h - bas + 4, "s-axe") : ligne(x0, haut - 6, x0, h - bas + 4, "s-axe")), dans: s => `<clipPath id="${id}"><rect x="${x0 - 1}" y="0" width="${w + 2}" height="${h - bas + 6}"/></clipPath><g clip-path="url(#${id})">${s}</g>` };
};
const gam29 = x => { if (x < .5) return Math.PI / (Math.sin(Math.PI * x) * gam29(1 - x)); x -= 1; const g = 7, c = [.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; let s = c[0]; for (let i = 1; i < 9; i++) s += c[i] / (x + i); const t = x + g + .5; return Math.sqrt(2 * Math.PI) * t ** (x + .5) * Math.exp(-t) * s; };
const agm29 = (a, b) => { for (let k = 0; k < 40 && Math.abs(a - b) > 1e-15; k++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return (a + b) / 2; };
const deux29 = F => F.W > 560 ? [[12, F.W / 2 - 26, F.W / 2 + 14, F.W / 2 - 26], 230] : [[8, F.W / 2 - 15, F.W / 2 + 9, F.W / 2 - 17], 190];

/* 29.1 : la suite et la borne supérieure de toutes les fonctions. */
FIGURES.chapeaufig = F => {
  let i = 0, n = 3; const tri = (t, c) => Math.max(0, 1 - Math.abs(t - c)), L = [
    { n: T`$e^{-t}\cos\left(\frac tn\right)$`, f: (n, t) => Math.exp(-t) * Math.cos(t / n), s: t => Math.exp(-t), a: n => n * n / (1 + n * n), l: 1, y0: -.12, y: 1.12, p: T`Le chapeau $e^{-t}$ a une aire finie : la suite est dominée. Les aires tendent vers $1$, l'aire sous la limite $e^{-t}$.` },
    { n: "Une bosse qui s'enfuit", f: (n, t) => tri(t, n), s: t => t < 1 ? t : 1, a: () => 1, l: 0, y0: 0, y: 1.4, p: T`Pour couvrir toutes les bosses, il faut un chapeau toujours égal à $1$ : son aire est infinie. À $t$ fixé, $f_n(t)\to0$, mais l'aire reste égale à $1$.` },
    { n: "Une bosse qui s'amincit", f: (n, t) => n * n * t * Math.exp(-n * t), s: t => { let m = 0; for (let k = 1; k <= 60; k++) m = Math.max(m, k * k * t * Math.exp(-k * t)); return m; }, a: () => 1, l: 0, y0: 0, y: 4.6, X: 5, p: T`Près de $0$, le chapeau est comparable à $\frac1t$ : son aire est infinie. L'aire de chaque bosse reste égale à $1$, alors que la limite est nulle.` },
    { n: T`$\frac{1}{1+t^2+t^n}$`, f: (n, t) => 1 / (1 + t * t + t ** n), s: t => 1 / (1 + t * t), l: Math.PI / 4, y0: 0, y: 1.12, p: T`Le chapeau $\frac{1}{1+t^2}$ a une aire finie. La limite vaut $\frac{1}{1+t^2}$ avant $1$, et $0$ après : les aires tendent vers $\frac\pi4$.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 30, 1, n, v => { n = v; });
  return () => {
    const l = L[i], h = 230, B = l.X || 9, R = pan29(12, F.W - 24, h, 0, B, l.y0, l.y), A = l.a ? l.a(n) : integ14(t => l.f(n, t), 0, 60); let s = ""; for (let k = 1; k < n && k < 9; k++) s += R.courbe(t => l.f(k, t), "s-lien15", 0, B, 260);
    F.svg(h, R.dans(R.aire(t => l.f(n, t), "s-plan-f", 0, B, 500) + s + R.courbe(l.s, "s-escalier", 0, B, 500) + R.courbe(t => l.f(n, t), "s-courbe", 0, B, 700)) + R.axes()); F.etiq(R.X(B) - 6, h - 9, String(B), "encre2", "c"); F.etiq(R.X(0) + 4, h - 9, "0", "encre2", "c");
    F.tete(formule(T`\int_0^{+\infty}f_{${n}}${eg16(A, 4)}`) + n16(formule(T`\int_0^{+\infty}f${eg16(l.l, 4)}`))); F.phrase(T`En bleu, $f_{${n}}$ ; en rose, le plus petit chapeau qui couvre toute la suite. ${l.p}`); F.alt(`Fonction de rang ${n}, d'aire ${virg(A, 3)}. L'aire sous la limite vaut ${virg(l.l, 3)}.`);
  };
};

/* 29.2 : la même aire, vue avec t puis avec u = nt. */
FIGURES.concentrefig = F => {
  let i = 0, n = 2; const g = t => (2 + Math.cos(3 * t)) / (1 + t); F.choix([`avec ${formule("t")}`, `avec ${formule("u=nt")}`], 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 40, 1, n, v => { n = v; });
  return () => {
    const h = 230, R = pan29(12, F.W - 24, h, 0, 5, 0, i ? 3.3 : 10), J = integ14(u => Math.exp(-u) * g(u / n), 0, 40), f = i ? u => Math.exp(-u) * g(u / n) : t => n * Math.exp(-n * t) * g(t); F.svg(h, R.dans(R.aire(f, "s-plan-f", 0, 5, 500) + (i ? R.courbe(u => 3 * Math.exp(-u), "s-escalier") : R.courbe(g, "s-escalier")) + R.courbe(f, "s-courbe", 0, 5, 700)) + R.axes()); F.etiq(R.X(5) - 6, h - 9, "5", "encre2", "c"); F.etiq(R.X(0) + 4, h - 9, "0", "encre2", "c");
    F.tete(formule(T`J_{${n}}\approx${vir(J, 4)}`) + n16(formule("g(0)=3"))); F.phrase(i ? T`En bleu, $e^{-u}g\left(\frac u{${n}}\right)$ : quand $n$ grandit, la courbe s'approche de $3\,e^{-u}$, en rose, qui sert aussi de chapeau. L'aire tend vers $3$.` : T`En bleu, $n\,e^{-nt}g(t)$ ; en rose, $g(t)=\frac{2+\cos(3t)}{1+t}$. L'aire bleue se tasse contre $0$ : bientôt, elle ne voit plus que $g(0)$. Aucun chapeau ne résiste.`); F.alt(`Intégrale de rang ${n} : ${virg(J, 3)}, proche de g(0) = 3.`);
  };
};

/* 29.3 : des couches empilées. */
FIGURES.empilefig = F => {
  let N = 3; F.regle(v => `nombre de couches : ${v}`, 1, 40, 1, N, v => { N = v; });
  return () => {
    const h = 240, R = pan29(12, F.W - 24, h, 0, 6, 0, 1.1), S = (k, t) => { let s = 0; for (let n = 1; n <= k; n++) s += t * Math.exp(-n * t); return s; }; let c = "", A = 0; for (let k = 1; k <= N; k++) { A += 1 / k / k; c += R.entre(t => S(k - 1, t), t => S(k, t), k % 2 ? "s-plan-f" : "s-plan-g", 0, 6, 160); } F.svg(h, R.dans(c + R.courbe(t => S(N, t), "s-courbe", 0, 6, 300) + R.courbe(t => t ? t / Math.expm1(t) : 1, "s-tiret", 0, 6, 200)) + R.axes()); F.etiq(R.X(6) - 6, h - 9, "6", "encre2", "c"); F.etiq(R.X(0) + 4, h - 9, "0", "encre2", "c");
    F.tete(formule(N === 1 ? "1" : N === 2 ? T`1+\frac14=${vir(A, 4)}` : T`1+\frac14+\cdots+\frac{1}{${N}^2}\approx${vir(A, 4)}`) + n16(formule(T`\frac{\pi^2}{6}\approx${vir(Math.PI ** 2 / 6, 4)}`))); F.phrase(T`La couche numéro $n$ est $t\,e^{-nt}$ : son aire est $\frac{1}{n^2}$. En pointillés, $\frac{t}{e^t-1}$. Les couches remplissent toute la surface, mais il en faut beaucoup près de $0$ : il manque encore $${vir(Math.PI ** 2 / 6 - A, 4)}$.`); F.alt(`${N} couches, d'aire totale ${virg(A, 3)}. L'aire complète vaut ${virg(Math.PI ** 2 / 6, 3)}.`);
  };
};

/* 29.4 : les sommes partielles d'une série alternée. */
FIGURES.alternefig = F => {
  let N = 2; F.regle(v => formule(`N=${v}`), 0, 40, 1, N, v => { N = v; });
  return () => {
    const h = 250, R = pan29(14, F.W - 28, h, 0, 1, 0, 1.12), S = (k, t) => (1 - (-t) ** (k + 1)) / (1 + t); let A = 0, B = 0, c = ""; for (let n = 0; n <= N; n++) { A += (n % 2 ? -1 : 1) / (n + 1); B += 1 / (n + 1); if (n < N && n > N - 7) c += R.courbe(t => S(n, t), "s-lien15"); } F.svg(h, R.dans(R.aire(t => S(N, t), "s-plan-f") + c + ligne(R.X(0), R.Y(1), R.X(1), R.Y(1), "s-escalier") + R.courbe(t => 1 / (1 + t), "s-tiret") + R.courbe(t => S(N, t), "s-courbe", 0, 1, 400)) + R.axes()); F.etiq(R.X(1) - 4, h - 9, "1", "encre2", "c"); F.etiq(R.X(0) + 4, h - 9, "0", "encre2", "c");
    F.tete(formule(T`\int_0^1S_{${N}}${eg16(A, 4)}`) + n16(formule(T`\ln2\approx0{,}6931`))); F.phrase(T`En bleu, $S_{${N}}$ ; en pointillés, $\frac{1}{1+t}$. Toutes ces courbes restent sous la ligne rose, à hauteur $1$ : voilà le chapeau. En valeur absolue, la somme des aires des termes vaut déjà $${eg16(B, 3).replace(/^=|^\\approx\s*/, "")}$, et elle tend vers $+\infty$.`); F.alt(`Somme partielle de rang ${N}, d'aire ${virg(A, 3)}, proche de ln 2.`);
  };
};

/* 29.5 : une tranche, une aire, un point. */
FIGURES.tranchefig = F => {
  let i = 0, x = 6; const L = [
    { n: T`$\frac{\cos(xt)}{1+t^2}$`, f: (x, t) => Math.cos(x * t) / (1 + t * t), g: x => Math.PI / 2 * Math.exp(-x), B: 8, y0: -.6, y: 1.12, G: 1.7, b: T`\frac{1}{1+t^2}`, s: t => 1 / (1 + t * t), p: T`Toutes les tranches restent sous le chapeau rose $\frac{1}{1+t^2}$ : $g$ est continue.` },
    { n: T`$x\,e^{-xt}$`, f: (x, t) => x * Math.exp(-x * t), g: x => x > 0 ? 1 : 0, B: 8, y0: 0, y: 2.1, G: 1.7, s: t => t < 1 / (Math.E * 2.1) ? 9 : 1 / Math.E / t, saut: 1, p: T`Le plus petit chapeau est $\frac{1}{e\,t}$, d'aire infinie. Quand $x\to0$, la tranche s'étale, son aire reste égale à $1$, et $g$ saute en $0$, où elle vaut $0$.` },
    { n: T`$e^{-xt}\,\frac{\sin t}{t}$`, f: (x, t) => t ? Math.exp(-x * t) * Math.sin(t) / t : 1, g: x => Math.PI / 2 - Math.atan(x), B: 14, y0: -.3, y: 1.12, G: 1.7, p: T`Pour $x\geqslant a>0$, $e^{-at}$ est un chapeau : $g$ est continue sur $]0\,;\,+\infty[$. En $0$, aucun chapeau n'existe, et pourtant la limite est la bonne : il faut une autre preuve.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(v / 10, 1)}`), 0, 40, 1, x, v => { x = v; });
  return () => {
    const l = L[i], u = x / 10, [[a, w, b, v], h] = deux29(F), R = pan29(a, w, h, 0, l.B, l.y0, l.y), Q = pan29(b, v, h, 0, 4, 0, l.G), gu = l.g(u); F.svg(h, R.dans(R.aire(t => l.f(u, t), "s-plan-f", 0, l.B, 400) + (l.s ? R.courbe(l.s, "s-escalier", 0, l.B, 400) : "") + R.courbe(t => l.f(u, t), "s-courbe", 0, l.B, 400)) + R.axes() + Q.dans(Q.courbe(l.g, "s-courbe", l.saut ? .001 : 0)) + Q.axes() + (l.saut ? `<circle cx="${Q.X(0).toFixed(1)}" cy="${Q.Y(1).toFixed(1)}" r="4.5" style="fill:var(--papier);stroke:var(--analyse);stroke-width:2"/>` + rond(Q.X(0), Q.Y(0), 4.5, "garde") : "") + ligne(Q.X(u), Q.Y(0), Q.X(u), Q.Y(gu), "s-tiret") + rond(Q.X(u), Q.Y(gu), 5, "temoin"));
    F.etiq(R.X(l.B) - 6, h - 9, "t", "encre2", "c"); F.etiq(Q.X(4) - 6, h - 9, "x", "encre2", "c"); F.tete(formule(T`g(${vir(u, 1)})${eg16(gu, 4)}`)); F.phrase(T`À gauche, la tranche $t\mapsto f(${vir(u, 1)},t)$ et son aire ; à droite, la courbe de $g$. ${l.p}`); F.alt(`Pour x = ${virg(u, 1)}, l'aire de la tranche vaut ${virg(gu, 3)}.`);
  };
};

/* 29.6 : x L(x), d'un bout à l'autre. */
FIGURES.laplacefig = F => {
  let i = 0, p = 0; const L = [
    { n: T`$2-e^{-t}$`, h: t => 2 - Math.exp(-t), G: x => 2 - x / (x + 1), a: "1", l: "2", p: T`$h(0)=1$ et $h(t)\to2$.` },
    { n: T`$1+e^{-t}\cos(3t)$`, h: t => 1 + Math.exp(-t) * Math.cos(3 * t), G: x => 1 + x * (x + 1) / ((x + 1) ** 2 + 9), a: "2", l: "1", p: T`$h(0)=2$ et $h(t)\to1$. Les oscillations de $h$ ne se voient presque plus.` },
    { n: T`$1+\sin t$`, h: t => 1 + Math.sin(t), G: x => 1 + x / (1 + x * x), a: "1", l: null, p: T`$h(0)=1$, mais $h$ n'a pas de limite en $+\infty$. Pourtant, $x\,L(x)\to1$ quand $x\to0$ : la réciproque est fausse.` }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(10 ** (v / 10), Math.abs(v) > 9 && v < 0 ? 3 : 2)}`), -20, 20, 1, p, v => { p = v; });
  return () => {
    const l = L[i], x = 10 ** (p / 10), [[a, w, b, v], h] = deux29(F), R = pan29(a, w, h, 0, 12, 0, 2.3), Q = pan29(b, v, h, -2, 2, 0, 2.3), g = l.G(x); F.svg(h, R.dans(R.aire(t => l.h(t) * Math.exp(-x * t), "s-plan-f", 0, 12, 400) + R.courbe(l.h, "s-escalier", 0, 12, 300) + R.courbe(t => l.h(t) * Math.exp(-x * t), "s-courbe", 0, 12, 400)) + R.axes() + Q.dans(Q.courbe(e => l.G(10 ** e), "s-courbe")) + ligne(Q.X(-2), Q.Y(0), Q.X(2), Q.Y(0), "s-axe") + rond(Q.X(p / 10), Q.Y(g), 5, "temoin"));
    F.etiq(R.X(12) - 6, h - 9, "t", "encre2", "c"); F.etiq(Q.X(-2) + 12, h - 9, T`0{,}01`, "encre2", "c"); F.etiq(Q.X(0), h - 9, "1", "encre2", "c"); F.etiq(Q.X(2) - 10, h - 9, "100", "encre2", "c"); F.tete(formule(T`x\,L(x)\approx${vir(g, 3)}`)); F.phrase(T`À gauche, $h$ en rose, et l'aire sous $e^{-xt}h(t)$. À droite, $x\,L(x)$, avec une échelle où chaque pas multiplie $x$. ${l.p} Lis les deux limites de $x\,L(x)$ aux deux bouts de la courbe de droite.`); F.alt(`Pour x = ${virg(x, 3)}, x L(x) vaut environ ${virg(g, 3)}.`);
  };
};

/* 29.7 : l'aire entre deux tranches voisines. */
FIGURES.derintfig = F => {
  let x = 5, e = 8; F.regle(v => formule(`x=${vir(v / 10, 1)}`), 0, 30, 1, x, v => { x = v; }); F.regle(v => `écart ${formule(`h=${vir(v / 10, 1)}`)}`, 1, 15, 1, e, v => { e = v; });
  return () => {
    const u = x / 10, d = e / 10, f = (x, t) => Math.exp(-t) * Math.sin(x * t), g = x => x / (1 + x * x), [[a, w, b, v], h] = deux29(F), R = pan29(a, w, h, 0, 6, -.12, .75), Q = pan29(b, v, h, 0, 4.5, 0, .62), dg = (g(u + d) - g(u)) / d, vrai = (1 - u * u) / (1 + u * u) ** 2; F.svg(h, R.dans(R.entre(t => f(u, t), t => f(u + d, t), "s-plan-g", 0, 6, 300) + R.courbe(t => f(u, t), "s-courbe", 0, 6, 300) + R.courbe(t => f(u + d, t), "s-escalier", 0, 6, 300)) + R.axes() + Q.dans(Q.courbe(g, "s-courbe") + Q.courbe(s => g(u) + vrai * (s - u), "s-tiret") + Q.courbe(s => g(u) + dg * (s - u), "s-lim")) + Q.axes() + rond(Q.X(u), Q.Y(g(u)), 5) + rond(Q.X(u + d), Q.Y(g(u + d)), 5, "dehors"));
    F.etiq(R.X(6) - 6, h - 9, "t", "encre2", "c"); F.etiq(Q.X(4.5) - 6, h - 9, "x", "encre2", "c"); F.tete(formule(T`\frac{g(x+h)-g(x)}{h}\approx${vir(dg, 3)}`) + n16(formule(T`g'(x)\approx${vir(vrai, 3)}`))); F.phrase(T`Ici, $f(x,t)=e^{-t}\sin(xt)$. À gauche, deux tranches voisines : la surface rose est comptée négativement là où la courbe rose passe sous la bleue. À droite, la courbe de $g$, la corde et, en pointillés, la tangente, de pente $\int_0^{+\infty}t\,e^{-t}\cos(xt)\,\mathrm{d}t$. Réduis l'écart.`); F.alt(`Taux d'accroissement ${virg(dg, 3)}, dérivée ${virg(vrai, 3)}.`);
  };
};

/* 29.8 : t^k e^{-xt}. */
FIGURES.momentsfig = F => {
  let k = 1, x = 10; F.regle(v => formule(`k=${v}`), 0, 6, 1, k, v => { k = v; }); F.regle(v => formule(`x=${vir(v / 10, 1)}`), 5, 30, 1, x, v => { x = v; });
  return () => {
    const u = x / 10, f = j => t => t ** j * Math.exp(-u * t), fa = [1, 1, 2, 6, 24, 120, 720], m = j => j ? f(j)(j / u) : 1, B = 16, h = 230, y = Math.max(m(k), 1e-3) * 1.15, R = pan29(12, F.W - 24, h, 0, B, 0, y), A = fa[k] / u ** (k + 1); let s = ""; for (let j = 0; j < k; j++) s += R.courbe(f(j), "s-lien15", 0, B, 300); F.svg(h, R.dans(R.aire(f(k), "s-plan-f", 0, B, 400) + s + R.courbe(f(k), "s-courbe", 0, B, 500)) + R.axes() + (k && k / u < B ? ligne(R.X(k / u), R.Y(m(k)), R.X(k / u), R.Y(0), "s-tiret") : "")); F.etiq(R.X(B) - 6, h - 9, String(B), "encre2", "c"); if (k && k / u < B - 1.5) F.etiq(R.X(k / u), h - 9, T`\frac kx`.replace(T`\frac kx`, "k/x"), "analyse", "c");
    F.tete(formule(T`\int_0^{+\infty}${k ? k === 1 ? "t\\," : `t^{${k}}` : ""}e^{-xt}\,\mathrm{d}t`) + n16(formule(T`\frac{${k}!}{x^{${k + 1}}}${eg16(A, 3)}`.replace("^{1}", "")))); F.phrase(T`${k ? T`Le sommet est en $t=\frac kx${eg16(k / u, 2)}$.` : "Sans dériver, la courbe descend tout de suite."} En gris, les fonctions des ordres précédents, à la même échelle. Dériver par rapport à $x$ fait passer d'une courbe à la suivante, au signe près.`); F.alt(`Intégrale de t puissance ${k} fois exponentielle de moins ${virg(u, 1)} t : ${virg(A, 3)}.`);
  };
};

/* 29.9 : la cloche qui oscille. */
FIGURES.cosgaussfig = F => {
  let x = 10; F.regle(v => formule(`x=${vir(v / 10, 1)}`), 0, 80, 1, x, v => { x = v; });
  return () => {
    const u = x / 10, f = t => Math.exp(-t * t) * Math.cos(u * t), g = x => Math.sqrt(Math.PI) * Math.exp(-x * x / 4), [[a, w, b, v], h] = deux29(F), R = pan29(a, w, h, -3, 3, -1.05, 1.1), Q = pan29(b, v, h, 0, 8, 0, 2); F.svg(h, R.dans(R.aire(t => Math.max(0, f(t)), "s-plan-f", -3, 3, 500) + R.aire(t => Math.min(0, f(t)), "s-plan-g", -3, 3, 500) + R.courbe(t => Math.exp(-t * t), "s-tiret") + R.courbe(t => -Math.exp(-t * t), "s-tiret") + R.courbe(f, "s-courbe", -3, 3, 500)) + R.axes() + Q.dans(Q.courbe(g, "s-courbe")) + Q.axes() + rond(Q.X(u), Q.Y(g(u)), 5, "temoin")); F.etiq(R.X(3) - 6, h - 9, "t", "encre2", "c"); F.etiq(Q.X(8) - 6, h - 9, "x", "encre2", "c");
    F.tete(formule(T`g(${vir(u, 1)})\approx${vir(g(u), 4)}`)); F.phrase(T`À gauche, $e^{-t^2}\cos(xt)$ : les aires bleues comptent positivement, les roses négativement. À droite, la courbe de $g$, une autre cloche. ${u > 5 ? "Ici, les aires se compensent presque exactement." : u < .05 ? T`Pour $x=0$, c'est l'intégrale de Gauss : $\sqrt\pi$.` : "Fais grandir $x$ : que deviennent les deux couleurs ?"}`); F.alt(`Pour x = ${virg(u, 1)}, l'intégrale vaut environ ${virg(g(u), 4)}.`);
  };
};

/* 29.10 : l'aire et la courbe de Gamma. */
FIGURES.gammafig = F => {
  let x = 15; F.regle(v => formule(`x=${vir(v / 10, 1)}`), 2, 50, 1, x, v => { x = v; });
  return () => {
    const u = x / 10, f = t => t > 0 ? t ** (u - 1) * Math.exp(-t) : u > 1 ? 0 : u === 1 ? 1 : 99, G = gam29(u), [[a, w, b, v], h] = deux29(F), y = u > 1 ? Math.max(.6, 1.15 * f(u - 1)) : 2.4, R = pan29(a, w, h, 0, 12, 0, y), Q = pan29(b, v, h, 0, 5.2, 0, 7), W = Math.min(G, 7); F.svg(h, R.dans(R.aire(f, "s-plan-f", 0, 12, 600) + R.courbe(f, "s-courbe", 0, 12, 600)) + R.axes() + Q.dans(Q.courbe(gam29, "s-courbe", .12, 5.2, 300)) + Q.axes() + [1, 2, 3, 4].map((n, i) => rond(Q.X(n), Q.Y([1, 1, 2, 6][i]), 3.5)).join("") + (G <= 7 ? rond(Q.X(u), Q.Y(G), 5.5, "temoin") : "")); F.etiq(R.X(12) - 6, h - 9, "t", "encre2", "c"); [1, 2, 3, 4].forEach(n => F.etiq(Q.X(n), h - 9, String(n), "encre2", "c"));
    const fact = { 10: "0!", 20: "1!", 30: "2!", 40: "3!", 50: "4!" }[x]; F.tete(formule(T`\Gamma(${vir(u, 1)})${eg16(G, 4)}`) + (fact ? n16(formule(`=${fact}`)) : x === 5 ? n16(formule(T`=\sqrt\pi`)) : "")); F.phrase(T`À gauche, l'aire sous $t^{x-1}e^{-t}$ ; à droite, la courbe de $\Gamma$, avec les points $1$, $1$, $2$ et $6$ aux entiers. ${u < 1 ? T`Ici, la fonction de gauche n'est pas bornée près de $0$, mais son aire est finie.` : T`Le sommet de la bosse est en $t=x-1$.`} Cherche où $\Gamma$ est la plus petite.`); F.alt(`Gamma de ${virg(u, 1)} vaut environ ${virg(G, 3)}.`);
  };
};

/* Problème : deux pendules lâchés ensemble, l'un de très bas, l'autre de plus haut. */
FIGURES.pendulefig = F => {
  let a = 60, n = 0; F.regle(v => `amplitude du pendule rose : ${deg17(v)}`, 10, 170, 5, a, v => { a = v; }); F.regle(v => `oscillations du pendule bleu : ${formule(vir(v / 4, 2))}`, 0, 80, 1, n, v => { n = v; });
  /* Position du grand pendule, dans l'unité où la période des petites oscillations vaut 2π : θ'' = -sin θ. */
  const ou = (t0, tau) => { let y = [t0, 0]; const N = Math.max(1, Math.ceil(tau / .02)), h = tau / N, d = ([p, v]) => [v, -Math.sin(p)], pl = (y, k, c) => [y[0] + c * k[0], y[1] + c * k[1]]; for (let i = 0; i < N; i++) { const k1 = d(y), k2 = d(pl(y, k1, h / 2)), k3 = d(pl(y, k2, h / 2)), k4 = d(pl(y, k3, h)); y = y.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); } return y[0]; };
  return () => {
    const t0 = rad17(a), r = 1 / agm29(1, Math.cos(t0 / 2)), m = n / 4, tau = (m % r) * 2 * Math.PI, l = Math.min(105, F.W / 4 - 12), h = 2 * l + 36, y = h / 2, A = [F.W / 4, y], B = [3 * F.W / 4, y], p = rad17(8) * Math.cos(2 * Math.PI * m), q = ou(t0, tau), b = (O, t) => [O[0] + l * Math.sin(t), O[1] + l * Math.cos(t)], arc = (O, t) => { const P = Array.from({ length: 41 }, (_, k) => b(O, -t + 2 * t * k / 40)); return `<circle class="s-lien" style="fill:none" cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="${l.toFixed(1)}"/><path class="s-lien15" style="stroke-opacity:1" d="M${P.map(z => z.map(v => v.toFixed(1)).join(" ")).join("L")}"/>`; }, un = (O, t, amp, c, r) => arc(O, amp) + ligne(O[0], O[1] - 14, O[0], O[1] + l + 6, "s-tiret") + ligne(...O, ...b(O, t), "s-axe") + rond(...O, 3) + rond(...b(O, t), 10, r); F.svg(h, un(A, p, rad17(8), "", "garde") + un(B, q, t0, "", "dehors"));
    const f = m / r; F.tete(formule(T`\frac{T}{T_0}\approx${vir(r, 4)}`) + n16(`retard : ${formule(vir(m - f, 2))} oscillation${m - f >= 2 ? "s" : ""}`)); F.phrase(T`Les deux pendules ont la même longueur. Le bleu oscille de $8$ degrés : sa période est presque $T_0$. Le rose part de $${a}$ degrés. Quand le bleu a fait $${vir(m, 2)}$ oscillation${m < 2 ? "" : "s"}, le rose en a fait $${f % 1 < 1e-9 ? "" : T`\approx`}${vir(f, 2)}$.`.replace(T`$\approx`, T`environ $`)); F.alt(`Amplitude ${a} degrés : la période est multipliée par ${virg(r, 4)}. Retard : ${virg(m - f, 2)} oscillation.`);
  };
};
