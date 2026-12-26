"use strict";
/* Figures à manipuler du chapitre 19. Même cadre que js/figures.js (poserFigure). Réutilise vue3, nb1, vN (figures-espaces.js), cad14
   (figures-integration.js), vir, versFin (figures-techniques.js, figures-arithmetique.js), eg16, n16 (figures-probabilites.js), rad17, deg17, zero17, droit17 (figures-prehilbertiens.js). */

/* Carte : le carré [-a ; a]² du plan, centré en (W/2, cy), u pixels par unité. */
const carte19 = (F, cy, a, t) => { const u = t / 2 / a, X = x => F.W / 2 + x * u, Y = y => cy - y * u, p = q => [X(q[0]), Y(q[1])]; return {
  u, a, X, Y, p, axes: () => ligne(X(-a), Y(0), X(a), Y(0), "s-axe") + ligne(X(0), Y(-a), X(0), Y(a), "s-axe"), cadre: () => `<rect class="s-case" x="${X(-a).toFixed(1)}" y="${Y(a).toFixed(1)}" width="${t}" height="${t}"/>`,
  /* Ligne de niveau k de f, par la méthode des carrés marchants. */
  niveau: (f, k, c, n = 46) => { let d = ""; const h = 2 * a / n, G = []; for (let i = 0; i <= n; i++) { G.push([]); for (let j = 0; j <= n; j++) G[i].push(f(-a + i * h, -a + j * h) - k + 1e-9); }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]], q = [[0, 0], [1, 0], [1, 1], [0, 1]], P = []; for (let e = 0; e < 4; e++) { const s = v[e], t = v[(e + 1) % 4]; if (s > 0 !== t > 0 && isFinite(s) && isFinite(t)) { const w = s / (s - t), A = q[e], B = q[(e + 1) % 4]; P.push([-a + (i + A[0] + w * (B[0] - A[0])) * h, -a + (j + A[1] + w * (B[1] - A[1])) * h]); } }
      for (let e = 0; e + 1 < P.length; e += 2) d += `M${X(P[e][0]).toFixed(1)} ${Y(P[e][1]).toFixed(1)}L${X(P[e + 1][0]).toFixed(1)} ${Y(P[e + 1][1]).toFixed(1)}`; } return d ? `<path class="${c}" fill="none" d="${d}"/>` : ""; } }; };
/* Courbe de l'espace t -> (x, y, z), projetée par V. */
const fil19 = (V, g, t0, t1, c, n = 40) => { let d = ""; for (let k = 0; k <= n; k++) { const q = V(g(t0 + (t1 - t0) * k / n)); d += (k ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); } return `<path class="${c}" fill="none" d="${d}"/>`; };
/* Surface z = e·f(x, y) sur [-a ; a]², en facettes dessinées de l'arrière vers l'avant. */
const surf19 = (V, f, a, th, cl = () => "s-plan-f", n = 14, e = 1) => { const h = 2 * a / n, L = [], c = Math.cos(th), s = Math.sin(th); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = -a + i * h, y = -a + j * h, xm = x + h / 2, ym = y + h / 2; L.push([-xm * s + ym * c, cl(xm, ym), [[x, y], [x + h, y], [x + h, y + h], [x, y + h]].map(([p, q]) => V([p, q, e * f(p, q)]))]); } return L.sort((p, q) => q[0] - p[0]).map(([, k, P]) => `<path class="${k} s-facette" d="M${P.map(q => q.map(z => z.toFixed(1)).join(" ")).join("L")}Z"/>`).join(""); };
const fleche19 = (R, A, v, c) => versFin(R.p(A), R.p([A[0] + v[0], A[1] + v[1]]), c, 0);
const RELIEFS = [{ n: "Bol", f: (x, y) => (x * x + y * y) / 3, z: [0, 3.2], k: 1.2, t: T`\frac13(x^2+y^2)` }, { n: "Selle", f: (x, y) => (x * x - y * y) / 3, z: [-1.4, 1.4], k: .5, t: T`\frac13(x^2-y^2)` }, { n: "Gouttière", f: (x, y) => x * x / 3, z: [0, 1.6], k: .6, t: T`\frac13x^2` }, { n: "Deux collines", f: (x, y) => 1.9 * Math.exp(-((x - 1) ** 2 + (y - .3) ** 2)) + 1.3 * Math.exp(-((x + 1.1) ** 2 + (y + .4) ** 2)), z: [0, 1.9], k: .7, t: "" }];

/* 19.1 : la surface, et sa carte. */
FIGURES.surfacefig = F => {
  let i = 0, k = 40, t = 30; F.choix(RELIEFS.map(l => l.n), 0, v => { i = v; }); F.regle(v => { const l = RELIEFS[i]; return `altitude ${formule(`k=${vir(l.z[0] + (l.z[1] - l.z[0]) * v / 100, 2)}`)}`; }, 0, 100, 1, k, v => { k = v; }); F.regle(v => `tourner la surface : ${deg17(v)}`, 0, 90, 5, t, v => { t = v; });
  return () => {
    const l = RELIEFS[i], K = l.z[0] + (l.z[1] - l.z[0]) * k / 100, a = 2, u = Math.min(F.W / 6.6, 50), H = 210, th = rad17(t), V0 = vue3(F, 2 * (i === 1 ? 104 : i === 0 ? 164 : 146), u, th), h = H + 196, R = carte19(F, H + 98, a, 176);
    let s = surf19(V0, l.f, a, th); const n = 60, st = 2 * a / n, C = R.niveau(l.f, K, "s-escalier");
    /* La ligne de niveau portée par la surface : mêmes segments que sur la carte, à l'altitude K. */
    const seg = [...C.matchAll(/M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)/g)].map(m => m.slice(1).map(Number)), inv = (px, py) => [(px - F.W / 2) / R.u, (H + 98 - py) / R.u]; let d = ""; seg.forEach(([a1, b1, a2, b2]) => { const p = V0([...inv(a1, b1), K]), q = V0([...inv(a2, b2), K]); d += `M${p.map(z => z.toFixed(1)).join(" ")}L${q.map(z => z.toFixed(1)).join(" ")}`; }); if (d) s += `<path class="s-escalier" fill="none" d="${d}"/>`;
    s += R.cadre() + R.axes(); for (let j = 1; j < 9; j++) s += R.niveau(l.f, l.z[0] + (l.z[1] - l.z[0]) * j / 8, "s-lien"); s += C; F.svg(h, s); F.etiq(R.X(a) + 9, R.Y(0), "x", "encre2", "c"); F.etiq(R.X(0) + 9, R.Y(a) + 8, "y", "encre2", "c");
    F.tete(formule(T`k=${vir(K, 2)}`) + (l.t ? n16(formule(`f(x,y)=${l.t}`)) : ""));
    const vide = !seg.length; F.phrase(T`En haut, la surface. En bas, sa carte. La ligne rose est la ligne de niveau $k$ : c'est la coupe de la surface par le plan horizontal $z=k$. ` + (vide ? T`Pour cette valeur de $k$, elle est vide ou réduite à un point dans ce cadre.` : [T`C'est un cercle, qui grandit avec $k$ de plus en plus lentement.`, T`C'est une hyperbole, qui change de sens quand $k$ change de signe. Pour $k=0$, ce sont deux droites.`, T`Ce sont deux droites parallèles : $f(x,y)$ ne dépend pas de $y$.`, T`Quand $k$ est petit, une seule courbe fait le tour des deux collines. Quand $k$ augmente, elle se coupe en deux, puis il ne reste que la plus haute.`][i]));
    F.alt(`Surface « ${l.n} » et sa carte. Ligne de niveau ${virg(K)}${vide ? ", vide ou réduite à un point" : ""}.`);
  };
};

/* 19.2 : tendre vers (0,0) dans une direction. */
FIGURES.approchefig = F => {
  let i = 0, t = 30, d = 60; const L = [{ n: T`$\frac{xy}{x^2+y^2}$`, f: (x, y) => (x || y ? x * y / (x * x + y * y) : 0), m: .75 }, { n: T`$\frac{x^2y}{x^2+y^2}$`, f: (x, y) => (x || y ? x * x * y / (x * x + y * y) : 0), m: .75 }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => `direction : ${deg17(v)}`, 0, 180, 5, t, v => { t = v; }); F.regle(v => `distance à ${formule("(0,0)")} : ${formule(vir(v / 100, 2))}`, 0, 150, 1, d, v => { d = v; });
  return () => {
    const l = L[i], H = 184, R = carte19(F, 92, 1.6, 172), c = Math.cos(rad17(t)), s0 = Math.sin(rad17(t)), g = r => l.f(r * c, r * s0), r = d / 100, v = r ? g(r) : 0, h = H + 124; let s = R.cadre() + R.axes(); for (const k of i ? [-.8, -.6, -.4, -.2, .2, .4, .6, .8] : [-.45, -.35, -.2, .2, .35, .45]) s += R.niveau(l.f, k, "s-lien", 40);
    s += ligne(...R.p([0, 0]), ...R.p([1.55 * c, 1.55 * s0]), "s-courbe") + rond(...R.p([0, 0]), 3.5) + rond(...R.p([r * c, r * s0]), 6, "temoin"); const X = x => 26 + x / 1.55 * (F.W - 44), Y = y => H + 66 - y / l.m * 48;
    s += ligne(X(0) - 6, Y(0), X(1.55), Y(0), "s-axe") + ligne(X(0), Y(l.m), X(0), Y(-l.m), "s-axe"); let p = ""; for (let k = 1; k <= 80; k++) p += (k > 1 ? "L" : "M") + X(1.55 * k / 80).toFixed(1) + " " + Y(g(1.55 * k / 80)).toFixed(1); s += `<path class="s-courbe" fill="none" d="${p}"/>` + rond(X(0), Y(0), 3.5) + rond(X(r), Y(v), 6, "temoin"); F.svg(h, s); F.etiq(X(0) - 12, Y(0), "0", "encre2", "c");
    F.tete(formule(T`f(M)${eg16(zero17(v), 3)}`) + n16(`${formule("f(0,0)=0")}`)); const m = c * s0;
    F.phrase(T`En haut, on avance vers $(0,0)$ dans une direction. En bas, la valeur de $f$ en fonction de la distance. ` + (i ? T`Quelle que soit la direction, la courbe arrive en $0$. Comme $|f(x,y)|\leqslant|y|$, c'est vrai pour tous les chemins : $f$ est continue en $(0,0)$.` : T`Dans cette direction, $f$ est constante, égale à $${vir(zero17(m), 2)}$. ${Math.abs(m) < 1e-9 ? "Essaie une autre direction." : T`Elle ne tend pas vers $f(0,0)=0$ : $f$ n'est pas continue en $(0,0)$.`} Toutes les lignes de niveau se rejoignent en $(0,0)$.`));
    F.alt(`Approche de l'origine dans la direction ${t} degrés. À la distance ${virg(r)}, la fonction vaut ${virg(zero17(v), 3)}.`);
  };
};

/* 19.3 : une coupe de la surface, et la pente de la courbe de coupe. */
FIGURES.coupefig = F => {
  let i = 0, b = 5, x0 = -8; const f = (x, y) => 1.5 - .35 * x * x - .2 * y * y + .3 * x * y, dx = (x, y) => -.7 * x + .3 * y, dy = (x, y) => -.4 * y + .3 * x;
  F.choix([T`On fixe $y$`, T`On fixe $x$`], 0, v => { i = v; }); F.regle(v => formule(`${i ? "x" : "y"}=${vir(v / 10, 1)}`) + ", fixé", -18, 18, 1, b, v => { b = v; }); F.regle(v => formule(`${i ? "y" : "x"}=${vir(v / 10, 1)}`) + ", variable", -18, 18, 1, x0, v => { x0 = v; });
  return () => {
    const B = b / 10, A = x0 / 10, th = rad17(28), u = Math.min(F.W / 6.8, 48), H = 214, V = vue3(F, 2 * 108, u, th), pt = t => (i ? [B, t] : [t, B]), g = t => f(...pt(t)), p = i ? dy(B, A) : dx(A, B), h = H + 166, R = { X: x => F.W / 2 + x * (F.W - 40) / 4.2, Y: y => H + 88 - (y - .3) * 34 };
    let s = surf19(V, f, 2, th) + fil19(V, t => [...pt(t), g(t)], -2, 2, "s-escalier") + rond(...V([...pt(A), g(A)]), 5.5, "temoin"); const tg = (t0, t1, c) => fil19(V, t => [...pt(t), g(A) + p * (t - A)], t0, t1, c, 1); s += tg(Math.max(-2, A - .9), Math.min(2, A + .9), "s-courbe");
    s += ligne(R.X(-2.1), R.Y(0), R.X(2.1), R.Y(0), "s-axe"); let d = ""; for (let k = 0; k <= 60; k++) { const t = -2 + k / 15; d += (k ? "L" : "M") + R.X(t).toFixed(1) + " " + R.Y(g(t)).toFixed(1); } s += `<path class="s-escalier" fill="none" d="${d}"/>` + ligne(R.X(A - .9), R.Y(g(A) - .9 * p), R.X(A + .9), R.Y(g(A) + .9 * p), "s-courbe") + rond(R.X(A), R.Y(g(A)), 5.5, "temoin"); F.svg(h, s); F.etiq(R.X(2.1) - 6, R.Y(0) + 12, i ? "y" : "x", "encre2", "c");
    F.tete(formule(T`\frac{\partial f}{\partial ${i ? "y" : "x"}}${eg16(zero17(p), 2)}`) + n16(formule(T`f${eg16(g(A), 2)}`)));
    F.phrase(T`On fixe $${i ? "x" : "y"}=${vir(B, 1)}$ : la surface est coupée par un plan vertical, et il reste la courbe rose, celle d'une fonction de $${i ? "y" : "x"}$ seul. Sa pente au point marqué est la dérivée partielle par rapport à $${i ? "y" : "x"}$. ${Math.abs(p) < .03 ? "Ici, elle est presque nulle : la tangente est horizontale." : p > 0 ? T`Elle est positive : $f$ augmente quand $${i ? "y" : "x"}$ augmente.` : T`Elle est négative : $f$ diminue quand $${i ? "y" : "x"}$ augmente.`}`);
    F.alt(`Coupe d'une surface par le plan où ${i ? "x" : "y"} vaut ${virg(B, 1)}. La pente de la courbe au point marqué est ${virg(p)}.`);
  };
};

/* 19.4 : la surface et son plan tangent. */
FIGURES.tangentfig = F => {
  let i = 0, a = 6, b = 4, e = 40; const L = [{ n: "Bosse", f: (x, y) => 1.5 - .3 * x * x - .22 * y * y, p: (x, y) => [-.6 * x, -.44 * y], y: 116 }, { n: "Selle", f: (x, y) => .32 * (x * x - y * y), p: (x, y) => [.64 * x, -.64 * y], y: 126 }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`a=${vir(v / 10, 1)}`), -14, 14, 1, a, v => { a = v; }); F.regle(v => formule(`b=${vir(v / 10, 1)}`), -14, 14, 1, b, v => { b = v; }); F.regle(v => `écart ${formule(`h=${vir(v / 100, 2)}`)}, ${formule(`k=${vir(v / 200, 3)}`)}`, 0, 100, 10, e, v => { e = v; });
  return () => {
    const l = L[i], A = [a / 10, b / 10], z = l.f(...A), [p, q] = l.p(...A), P = (x, y) => z + p * (x - A[0]) + q * (y - A[1]), th = rad17(28), V = vue3(F, 2 * l.y, Math.min(F.W / 6.8, 48), th), E = e / 100, M = [A[0] + E, A[1] + E / 2], w = .95, co = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([s, t]) => V([A[0] + s * w, A[1] + t * w, P(A[0] + s * w, A[1] + t * w)]).map(x => x.toFixed(1)).join(" ")), ec = l.f(...M) - P(...M);
    F.svg(236, surf19(V, l.f, 2, th) + `<path class="s-plan-g" d="M${co.join("L")}Z"/>` + ligne(...V([...M, l.f(...M)]), ...V([...M, P(...M)]), "s-seuil") + rond(...V([...M, l.f(...M)]), 3.5) + rond(...V([...A, z]), 5.5, "temoin"));
    F.tete(formule(T`f${eg16(l.f(...M), 3)}`) + n16(`plan : ${formule(vir(P(...M), 3))}`));
    F.phrase(T`En rose, un morceau du plan tangent en $(a,b)$. On s'en écarte de $h$ et de $k$ : l'altitude de la surface et celle du plan diffèrent de $${vir(Math.abs(ec), 3)}$. ${E === 0 ? "Au point de contact, il n'y a pas d'écart." : T`Divise $h$ et $k$ par $2$ : l'écart est divisé par $4$. Il est négligeable devant la distance.`} ${i ? "Pour la selle, la surface passe des deux côtés du plan." : "Pour la bosse, la surface reste sous le plan."}`);
    F.alt(`Surface et plan tangent au point ${virg(A[0], 1)} ; ${virg(A[1], 1)}. Écart entre la surface et le plan : ${virg(Math.abs(ec), 3)}.`);
  };
};

/* 19.5 : la pente selon la direction. */
const colline19 = (x, y) => 3 - .5 * x * x - .28 * y * y + .22 * x * y, grad19 = (x, y) => [-x + .22 * y, -.56 * y + .22 * x];
FIGURES.gradientfig = F => {
  let i = 0, t = 80; const P = [[-1.5, -.6], [1.4, -1.1], [.4, 1.6]]; F.choix(["Point A", "Point B", "Point C"], 0, v => { i = v; }); F.regle(v => `direction de ${formule("u")} : ${deg17(v)}`, 0, 360, 5, t, v => { t = v; });
  return () => {
    const h = 262, R = carte19(F, 131, 2.6, Math.min(F.W - 24, 250)), A = P[i], g = grad19(...A), u = [Math.cos(rad17(t)), Math.sin(rad17(t))], N = Math.hypot(...g), p = g[0] * u[0] + g[1] * u[1], n = [-g[1] / N, g[0] / N]; let s = R.cadre(); for (let k = -4; k < 3; k += .5) s += R.niveau(colline19, k, "s-lien");
    s += R.niveau(colline19, colline19(...A), "s-seuil") + ligne(...R.p([A[0] - 1.1 * n[0], A[1] - 1.1 * n[1]]), ...R.p([A[0] + 1.1 * n[0], A[1] + 1.1 * n[1]]), "s-tiret") + fleche19(R, A, g, "s-courbe") + fleche19(R, A, u, "s-escalier") + rond(...R.p([0, 0]), 3) + rond(...R.p(A), 5, "temoin"); F.svg(h, s);
    F.etiq(R.X(A[0] + g[0] * (1 + .3 / N)), R.Y(A[1] + g[1] * (1 + .3 / N)), T`\nabla f`, "analyse", "c"); F.etiq(R.X(A[0] + u[0] * 1.2), R.Y(A[1] + u[1] * 1.2), "u", "algebre", "c");
    F.tete(`pente : ${formule(vir(zero17(p), 2))}` + n16(formule(T`\|\nabla f\|\approx${vir(N, 2)}`))); const r = p / N;
    F.phrase((r > .985 ? T`$u$ est dans la direction du gradient : c'est la plus grande pente, égale à $\|\nabla f\|$.` : r < -.985 ? "$u$ est à l'opposé du gradient : c'est la descente la plus raide." : Math.abs(r) < .07 ? T`$u$ est perpendiculaire au gradient : la pente est presque nulle, on suit la ligne de niveau.` : r > 0 ? "On monte, mais il y a plus raide." : "On descend, mais il y a plus raide.") + T` Le gradient est perpendiculaire à la ligne de niveau, en rose. Le petit point au centre est le sommet : en général, le gradient ne le montre pas exactement.`);
    F.alt(`Carte d'une colline. Au point ${"ABC"[i]}, la pente dans la direction ${t} degrés est ${virg(p)}.`);
  };
};

/* 19.6 : l'altitude le long d'un chemin. */
FIGURES.cheminfig = F => {
  let i = 0, t = 20; const L = [{ n: "Un cercle", g: s => [1.5 * Math.cos(2 * Math.PI * s), 1.5 * Math.sin(2 * Math.PI * s)] }, { n: "Une droite", g: s => [-2.2 + 4.4 * s, -1.4 + 2.2 * s] }, { n: "Une ligne de niveau", g: s => { const w = 2 * Math.PI * s, c = Math.cos(w), d = Math.sin(w), r = Math.sqrt(1.3 / (.5 * c * c + .28 * d * d - .22 * c * d)); return [r * c, r * d]; } }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`t=${vir(v / 100, 2)}`), 0, 100, 1, t, v => { t = v; });
  return () => {
    const g = L[i].g, s0 = t / 100, H = 236, R = carte19(F, 118, 2.6, 226), A = g(s0), e = 1e-4, v = [0, 1].map(k => (g(s0 + e)[k] - g(s0 - e)[k]) / 2 / e), G = grad19(...A), p = v[0] * G[0] + v[1] * G[1], q = v.map(x => x / Math.hypot(...v)); let s = R.cadre(); for (let k = -4; k < 3; k += .5) s += R.niveau(colline19, k, "s-lien"); let d = ""; for (let k = 0; k <= 100; k++) d += (k ? "L" : "M") + R.p(g(k / 100)).map(x => x.toFixed(1)).join(" ");
    s += `<path class="s-tiret" fill="none" d="${d}"/>` + fleche19(R, A, G, "s-courbe") + fleche19(R, A, q, "s-escalier") + rond(...R.p(A), 5, "temoin"); const X = x => 24 + x * (F.W - 44), Y = z => H + 96 - z * 26; s += ligne(X(0), Y(0), X(1), Y(0), "s-axe") + ligne(X(0), Y(0) + 4, X(0), Y(3.2), "s-axe"); d = ""; for (let k = 0; k <= 100; k++) d += (k ? "L" : "M") + X(k / 100).toFixed(1) + " " + Y(colline19(...g(k / 100))).toFixed(1); const z = colline19(...A), w = .11; s += `<path class="s-courbe" fill="none" d="${d}"/>` + ligne(X(s0 - w), Y(z - p * w), X(s0 + w), Y(z + p * w), "s-escalier") + rond(X(s0), Y(z), 5, "temoin"); F.svg(H + 112, s);
    F.etiq(R.X(A[0] + G[0] * (1 + .3 / Math.hypot(...G))), R.Y(A[1] + G[1] * (1 + .3 / Math.hypot(...G))), T`\nabla f`, "analyse", "c"); F.etiq(R.X(A[0] + q[0] * 1.25), R.Y(A[1] + q[1] * 1.25), T`\gamma'`, "algebre", "c"); F.etiq(X(1) - 4, Y(0) + 11, "t", "encre2", "c");
    F.tete(formule(T`g(t)${eg16(z, 2)}`) + n16(formule(T`g'(t)${eg16(zero17(Math.abs(p) < 5e-6 ? 0 : p), 2)}`)));
    F.phrase(T`En haut, la carte et le chemin. En bas, l'altitude $g(t)=f(\gamma(t))$. ` + (i === 2 ? T`On reste à la même altitude : $\nabla f$ et $\gamma'(t)$ sont perpendiculaires à chaque instant.` : Math.abs(p) < .25 ? T`$\nabla f$ et $\gamma'(t)$ sont presque perpendiculaires : l'altitude ne change presque pas.` : p > 0 ? T`L'angle entre $\nabla f$ et $\gamma'(t)$ est aigu : on monte.` : T`L'angle entre $\nabla f$ et $\gamma'(t)$ est obtus : on descend.`) + T` La flèche $\gamma'$ donne seulement la direction de la marche.`);
    F.alt(`Chemin sur la carte d'une colline à l'instant ${virg(s0)}. Altitude ${virg(z)}, vitesse d'altitude ${virg(p)}.`);
  };
};

/* 19.7 : les deux directions des coordonnées polaires. */
FIGURES.polairefig = F => {
  let i = 0, r = 14, t = 35; const L = [{ n: "$x$", f: (x, y) => x, g: () => [1, 0] }, { n: "$x^2+y^2$", f: (x, y) => x * x + y * y, g: (x, y) => [2 * x, 2 * y] }, { n: "$xy$", f: (x, y) => x * y, g: (x, y) => [y, x] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`r=${vir(v / 10, 1)}`), 3, 22, 1, r, v => { r = v; }); F.regle(v => formule(T`\theta=${v}^\circ`), 0, 360, 5, t, v => { t = v; });
  return () => {
    const l = L[i], h = 262, R = carte19(F, 131, 2.6, Math.min(F.W - 24, 250)), q = r / 10, a = rad17(t), er0 = [Math.cos(a), Math.sin(a)], et = [-Math.sin(a), Math.cos(a)], A = er0.map(x => q * x), g = l.g(...A), gr = g[0] * er0[0] + g[1] * er0[1], gt = q * (g[0] * et[0] + g[1] * et[1]), cer = (x, c) => `<circle class="${c}" fill="none" cx="${R.X(0).toFixed(1)}" cy="${R.Y(0).toFixed(1)}" r="${(x * R.u).toFixed(1)}"/>`;
    let s = R.cadre() + R.axes(); for (const k of i === 1 ? [.5, 1, 2, 3, 4, 5, 6] : [-3, -2, -1, 1, 2, 3].map(x => x * .7)) s += R.niveau(l.f, k, "s-lien"); const d0 = rad17(20), dr = .4, arc = (x, a0, a1) => { let z = ""; for (let k = 0; k <= 12; k++) { const b = a0 + (a1 - a0) * k / 12; z += "L" + R.p([x * Math.cos(b), x * Math.sin(b)]).map(y => y.toFixed(1)).join(" "); } return z; };
    s += `<path class="s-plan-g" d="M${(arc(q, a, a + d0) + arc(q + dr, a + d0, a)).slice(1)}Z"/>` + cer(q, "s-tiret") + ligne(...R.p([0, 0]), ...R.p(er0.map(x => 2.5 * x)), "s-tiret") + fleche19(R, A, er0.map(x => .8 * x), "s-courbe") + fleche19(R, A, et.map(x => .8 * x), "s-escalier") + rond(...R.p(A), 5, "temoin"); F.svg(h, s);
    F.etiq(R.X(A[0] + er0[0] * 1.08), R.Y(A[1] + er0[1] * 1.08), "r", "analyse", "c"); F.etiq(R.X(A[0] + et[0] * 1.02), R.Y(A[1] + et[1] * 1.02), T`\theta`, "algebre", "c");
    F.tete(formule(T`\frac{\partial g}{\partial r}${eg16(zero17(gr), 2)}`) + n16(formule(T`\frac{\partial g}{\partial\theta}${eg16(zero17(gt), 2)}`)));
    F.phrase(T`En bleu, la direction où $r$ augmente ; en rose, celle où $\theta$ augmente. La case rose correspond à une variation fixe de $r$ et de $\theta$ : elle s'élargit quand $r$ grandit. C'est le facteur $r$ de $\frac{\partial g}{\partial\theta}$. ` + [T`Pour $f(x,y)=x$, $g(r,\theta)=r\cos\theta$.`, T`Pour $f(x,y)=x^2+y^2$, $g(r,\theta)=r^2$ ne dépend pas de $\theta$ : tourner ne change pas l'altitude.`, T`Pour $f(x,y)=xy$, $g(r,\theta)=\frac{r^2}{2}\sin(2\theta)$.`][i]);
    F.alt(`Repérage polaire : r vaut ${virg(q, 1)} et l'angle ${t} degrés. Les dérivées partielles par rapport à r et à l'angle valent ${virg(gr)} et ${virg(gt)}.`);
  };
};

/* 19.8 : chercher les points où le gradient s'annule. */
FIGURES.critiquefig = F => {
  let i = 0, x = 4, y = 12; const L = [{ n: T`$x^3-3x+y^2$`, f: (x, y) => x ** 3 - 3 * x + y * y, g: (x, y) => [3 * x * x - 3, 2 * y], c: [[1, 0, "un creux"], [-1, 0, "un col"]], k: [-1.9, -1.5, -1, -.4, .3, 1, 2, 3, 4.5, 6] }, { n: T`$x^3+y^3-3xy$`, f: (x, y) => x ** 3 + y ** 3 - 3 * x * y, g: (x, y) => [3 * x * x - 3 * y, 3 * y * y - 3 * x], c: [[1, 1, "un creux"], [0, 0, "un col"]], k: [-.9, -.6, -.3, 0, .4, 1, 2, 3.5, 5, -1.5, -3] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(v / 10, 1)}`), -19, 19, 1, x, v => { x = v; }); F.regle(v => formule(`y=${vir(v / 10, 1)}`), -19, 19, 1, y, v => { y = v; });
  return () => {
    const l = L[i], h = 262, R = carte19(F, 131, 2, Math.min(F.W - 24, 250)), A = [x / 10, y / 10], g = l.g(...A), N = Math.hypot(...g), pt = l.c.find(c => c[0] === A[0] && c[1] === A[1]); let s = R.cadre() + R.axes(); l.k.forEach(k => { s += R.niveau(l.f, k, "s-lien"); }); const m = Math.min(1, .75 / Math.max(N * .3, 1e-9)) * .3; s += (N > .05 ? fleche19(R, A, g.map(z => z * m), "s-courbe") : "") + rond(...R.p(A), pt ? 7 : 5, "temoin"); F.svg(h, s);
    F.tete(formule(T`\nabla f=(${g.map(z => vir(zero17(Math.round(z * 100) / 100), 2)).join(T`\,;\,`)})`) + n16(formule(T`f${eg16(zero17(l.f(...A)), 2)}`)));
    F.phrase(pt ? T`Le gradient est nul : c'est un point critique, et ici c'est ${pt[2]}. Le plan tangent est horizontal.` : T`Déplace le point pour annuler le gradient. Il y a deux points critiques dans ce cadre : l'un est entouré de courbes fermées, à l'autre deux lignes de niveau se croisent. ${N < .8 ? "Tu en es tout près." : "La flèche bleue montre la montée la plus raide."}`);
    F.alt(`Carte d'une fonction. Au point ${virg(A[0], 1)} ; ${virg(A[1], 1)}, le gradient est ${virg(g[0])} ; ${virg(g[1])}. ${pt ? "C'est un point critique." : ""}`);
  };
};

/* 19.9 : bol ou selle, selon le coefficient du terme croisé. */
FIGURES.naturefig = F => {
  let b = 5, t = 25; F.regle(v => formule(T`\beta=${vir(v / 10, 1)}`), -20, 20, 1, b, v => { b = v; }); F.regle(v => `tourner la surface : ${deg17(v)}`, 0, 90, 5, t, v => { t = v; });
  return () => {
    const B = b / 10, q = (h, k) => h * h + 2 * B * h * k + k * k, f = (h, k) => q(h, k) / 3.4, th = rad17(t), H = 230, V = vue3(F, 2 * 146, Math.min(F.W / 5.4, 62), th), R = carte19(F, H + 84, 1.4, 156), D = 1 - B * B; let s = surf19(V, f, 1.4, th, (h, k) => (q(h, k) >= 0 ? "s-plan-f" : "s-plan-g")) + rond(...V([0, 0, 0]), 5, "temoin"); s += R.cadre() + R.axes(); for (const k of [.3, .8, 1.5, 2.4, 3.5]) s += R.niveau(q, k, "s-courbe"); for (const k of [-.3, -.8, -1.5, -2.4, -3.5]) s += R.niveau(q, k, "s-escalier"); s += rond(...R.p([0, 0]), 4, "temoin"); F.svg(H + 170, s); F.etiq(R.X(1.4) + 9, R.Y(0), "h", "encre2", "c"); F.etiq(R.X(0) + 9, R.Y(1.4) + 8, "k", "encre2", "c");
    F.tete(formule(T`\alpha\gamma-\beta^2=${vir(zero17(D), 2)}`) + n16(D > 1e-9 ? "minimum" : D < -1e-9 ? "col" : "cas limite"));
    F.phrase(T`$\Delta(h,k)=h^2${B ? T`${B < 0 ? "-" : "+"}${Math.abs(2 * B) === 1 ? "" : vir(Math.abs(2 * B), 1)}hk` : ""}+k^2$. En bleu, les valeurs positives ; en rose, les négatives. ` + (D > 1e-9 ? T`Il n'y a pas de rose : $(0,0)$ est un minimum. Les lignes de niveau sont des ovales.` : D < -1e-9 ? T`Le rose apparaît dans la direction ${B > 0 ? T`$(1,-1)$` : T`$(1,1)$`}, alors que les deux axes restent bleus. Regarder seulement les axes ne suffit pas.` : T`C'est un carré, $(h${B > 0 ? "+" : "-"}k)^2$ : $\Delta$ est nul sur toute une droite. C'est la frontière entre le bol et la selle.`));
    F.alt(`Surface de h² + ${virg(2 * B, 1)} hk + k². ${D > 1e-9 ? "Minimum à l'origine." : D < -1e-9 ? "Col à l'origine." : "Cas limite."}`);
  };
};
