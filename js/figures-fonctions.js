"use strict";
/* Figures à manipuler du chapitre 6. Même cadre que js/figures.js (poserFigure), même repère que js/figures-techniques.js (repereF). */

/* 6.1 : on donne epsilon, la courbe répond par le plus grand eta. */
FIGURES.eta = F => {
  let e = 60, i = 0; const a = 1, L = [
    { n: "Lisse", f: x => .5 * x * x + .5 * x, l: 1 }, { n: "Elle oscille", f: x => x === 1 ? 1 : 1 + 1.3 * (x - 1) * Math.sin(5 / (x - 1)), l: 1 }, { n: "Elle saute", f: x => x < 1 ? .2 + .3 * x : .6 + .5 * x, l: 1.1 }];
  const eta = () => { const { f, l } = L[i]; let h = 0; for (let k = 1; k <= 3000; k++) { const t = k / 1500; if (Math.abs(f(a + t) - l) > e / 100 + 1e-9 || Math.abs(f(a - t) - l) > e / 100 + 1e-9) break; h = t; } return h; };
  F.choix(L.map(l => l.n), 0, k => { i = k; }); F.regle(v => formule(T`\varepsilon=${vir(v / 100)}`), 10, 120, 5, e, v => { e = v; });
  return () => {
    const h = 300, p = repereF(F, h, -1, 3, -.6, 2.8), { f, l } = L[i], n = eta(), b = e / 100, rien = n < .002, br = i === 2 ? p.courbe(f, "s-courbe", -1, .9999) + p.courbe(f, "s-courbe", 1, 3) : p.courbe(f, "s-courbe");
    F.svg(h, p.def + `<rect class="s-bande" x="0" y="${p.Y(l + b)}" width="${F.W}" height="${p.Y(l - b) - p.Y(l + b)}"/>` + (rien ? "" : `<rect class="s-bande" x="${p.X(a - n)}" y="8" width="${p.X(a + n) - p.X(a - n)}" height="${h - 16}"/>` + ligne(p.X(a - n), 8, p.X(a - n), h - 8, "s-seuil") + ligne(p.X(a + n), 8, p.X(a + n), h - 8, "s-seuil")) + p.axes() + ligne(4, p.Y(l), F.W - 4, p.Y(l), "s-tiret") + br + rond(p.X(a), p.Y(f(a)), 6, "temoin"));
    p.nom(-1, l + b, T`\ell+\varepsilon`, "analyse", "d", 6, -11); p.nom(-1, l - b, T`\ell-\varepsilon`, "analyse", "d", 6, 13); p.nom(a, 0, "a", "algebre", "c", 0, 15);
    F.tete(`<span style="color:var(--analyse)">${formule(T`\varepsilon=${vir(b)}`)}</span><span class="n">${rien ? "aucun η ne convient" : formule(T`\eta\approx${dec(n)}`)}</span>`);
    F.phrase(rien ? T`Aussi près de $a$ qu'on se place, d'un côté ou de l'autre, la courbe sort de la bande : $f$ n'a pas de limite en $a$.` : i === 2 ? T`Cette bande est assez large pour contenir les deux morceaux près de $a$. Réduis $\varepsilon$ : tôt ou tard, plus aucun $\eta$ ne convient.` : T`Tant que $x$ reste à une distance de $a$ inférieure ou égale à $\eta$, $f(x)$ reste dans la bande. Réduis $\varepsilon$ : il faut un $\eta$ plus petit, mais il en existe toujours un.`);
    F.alt(`Courbe d'une fonction près d'un point a, bande horizontale de demi-largeur epsilon égal à ${virg(b)}. ${rien ? "Aucun intervalle autour de a ne convient." : `La courbe y reste quand x est à moins de ${virg(n)} de a.`}`);
  };
};

/* 6.2 : une courbe coincée entre deux autres ; la fenêtre se resserre autour de 0. */
FIGURES.coince = F => {
  let i = 0, z = 0; const G = [
    { n: T`$x^2\sin\frac1x$`, f: x => x ? x * x * Math.sin(1 / x) : 0, b: x => -x * x, h: x => x * x, y: r => [-1.15 * r * r, 1.15 * r * r], l: 0, nb: "-x^2", nh: "x^2" },
    { n: T`$\frac{\sin x}{x}$`, f: x => x ? Math.sin(x) / x : 1, b: Math.cos, h: () => 1, y: r => [1 - .62 * r * r, 1 + .16 * r * r], l: 1, nb: T`\cos x`, nh: "1" }];
  F.choix(G.map(g => g.n), 0, k => { i = k; }); const nomZ = v => formule(T`|x|\leqslant ${vir(10 ** (-v / 10), 3)}`); F.regle(nomZ, 0, 20, 1, z, v => { z = v; });
  return () => {
    const g = G[i], r = 10 ** (-z / 10), [y0, y1] = g.y(r), h = 280, p = repereF(F, h, -r, r, y0, y1); let s = "";
    if (i === 0) { const n = 1400; for (let k = 0; k <= n; k++) { const x = -r + 2 * r * k / n; s += `${k ? "L" : "M"}${p.X(x).toFixed(1)} ${p.Y(g.f(x)).toFixed(1)}`; } s = `<path class="s-escalier" d="${s}"/>`; } else s = p.courbe(g.f, "s-escalier");
    F.svg(h, p.def + ligne(4, p.Y(g.l), F.W - 4, p.Y(g.l), "s-axe") + ligne(p.X(0), 4, p.X(0), h - 4, "s-axe") + p.courbe(g.b, "s-courbe") + p.courbe(g.h, "s-courbe") + s + rond(p.X(0), p.Y(g.l), 6, "garde"));
    p.nom(-.72 * r, g.b(.72 * r), g.nb, "analyse", "d", i ? 12 : 16, i ? 14 : 4); p.nom(-.72 * r, g.h(.72 * r), g.nh, "analyse", "d", i ? 0 : 16, i ? -14 : -2);
    F.tete(formule(`y=${g.n.slice(1, -1)}`) + `<span class="n">${formule(T`\text{limite en }0:\ ${g.l}`)}</span>`);
    F.phrase(i ? T`Près de $0$, $\cos x\leqslant\frac{\sin x}{x}\leqslant1$. Quand la fenêtre se resserre, l'écart entre les deux courbes bleues devient de l'ordre de $x^2$ : la courbe du milieu n'a pas le choix.` : T`$-x^2\leqslant x^2\sin\frac1x\leqslant x^2$. La courbe oscille sans fin, mais entre deux courbes qui se rejoignent en $0$ : la limite est $0$. $\sin\frac1x$ seul n'en a pas.`);
    F.alt(`Près de 0, pour x entre ${virg(-r, 3)} et ${virg(r, 3)}, une courbe reste entre deux autres qui se rejoignent à la hauteur ${g.l}.`);
  };
};

/* 6.3 : que se passe-t-il quand on s'approche de a des deux côtés ? */
FIGURES.prolongement = F => {
  let i = 0, k = 30; const a = 1, C = [
    { n: "Un trou", f: x => .5 * (x + 1.4) - .12 * (x - 1) ** 2, l: 1.2, d: T`Les deux points se rejoignent : la limite est $${vir(1.2)}$. En posant $f(a)=${vir(1.2)}$, on bouche le trou, et la fonction obtenue est continue en $a$.` },
    { n: "Un saut", f: x => x < 1 ? .9 - .3 * x : 1 + .5 * x, d: T`À gauche, la limite est $${vir(.6)}$ ; à droite, $${vir(1.5)}$. Aucune valeur de $f(a)$ ne convient des deux côtés.` },
    { n: "Une branche infinie", f: x => .4 / (x - 1) ** 2 + .1, d: T`$f(x)\to+\infty$ : la limite n'est pas un réel, on ne peut pas prolonger $f$ par continuité.` },
    { n: "Une oscillation", f: x => 1.1 + Math.sin(2 / (x - 1)), d: T`$f(x)$ reste entre $${vir(.1)}$ et $${vir(2.1)}$, mais oscille sans fin : il n'y a de limite d'aucun côté.` }];
  F.choix(C.map(c => c.n), 0, j => { i = j; }); const H = v => 1.5 * 10 ** (-v / 40); F.regle(v => formule(T`h=${vir(H(v), 3)}`), 0, 80, 2, k, v => { k = v; });
  return () => {
    const h = 290, p = repereF(F, h, -1, 3, -.35, 2.7), c = C[i], d = H(k), u = c.f(a - d), v = c.f(a + d), dansV = y => Math.max(-.3, Math.min(2.66, y)); let s = "";
    if (i === 3) { for (const sg of [-1, 1]) { let t = ""; for (let j = 0; j <= 1500; j++) { const x = a + sg * 2 * Math.pow(j / 1500, 2) + sg * .004; t += `${j ? "L" : "M"}${p.X(x).toFixed(1)} ${p.Y(c.f(x)).toFixed(1)}`; } s += `<path class="s-courbe" clip-path="${p.def.match(/id="(.*?)"/) ? `url(#${p.def.match(/id="(.*?)"/)[1]})` : ""}" d="${t}"/>`; } } else s = p.courbe(c.f, "s-courbe", -1, .999) + p.courbe(c.f, "s-courbe", 1.001, 3);
    F.svg(h, p.def + p.axes() + ligne(p.X(a), 8, p.X(a), h - 8, "s-tiret") + s + ligne(p.X(a - d), p.Y(0), p.X(a - d), p.Y(dansV(u)), "s-seuil") + ligne(p.X(a + d), p.Y(0), p.X(a + d), p.Y(dansV(v)), "s-seuil") + (i === 0 ? `<circle class="s-pt" style="fill:var(--papier);stroke:var(--analyse);stroke-width:2.5" cx="${p.X(a)}" cy="${p.Y(1.2)}" r="6"/>` : "") + rond(p.X(a - d), p.Y(dansV(u)), 6, "temoin") + rond(p.X(a + d), p.Y(dansV(v)), 6, "temoin"));
    p.nom(a, 0, "a", "encre2", "d", 7, 15);
    F.tete(formule(T`f(a-h)\approx${dec(u)}`) + `<span class="n">${formule(T`f(a+h)\approx${dec(v)}`)}</span>`); F.phrase((k < 60 ? "Rapproche les deux points de $a$. " : "") + c.d);
    F.alt(`Courbe d'une fonction non définie en a (${c.n.toLowerCase()}), avec deux points d'abscisses a moins h et a plus h, pour h = ${virg(d, 3)}.`);
  };
};

/* 6.4 : la dichotomie enferme une solution de f(x) = y. */
FIGURES.tvi = F => {
  let y = 1, n = 4; const f = x => .45 * (x - 1) ** 3 - 1.1 * (x - 1) + 1.1 + .28 * x, a = -.9, b = 3.1;
  F.regle(v => formule(`y=${vir(v)}`), -.05, 3.5, .05, y, v => { y = v; }); F.regle(v => formule(T`\text{étapes : }${v}`), 0, 8, 1, n, v => { n = v; });
  return () => {
    const W = F.W, h1 = 250, dh = 11, h = h1 + 9 * dh + 14, p = repereF(F, h1, -1.2, 3.4, -.5, 4.1), S = [[a, b]]; const s0 = f(a) <= y ? 1 : -1;
    for (let k = 0; k < n; k++) { const [u, v] = S[k], c = (u + v) / 2; S.push(s0 * (f(c) - y) <= 0 ? [c, v] : [u, c]); }
    const [u, v] = S[n]; let r = 0; for (let k = 0; k < 4000; k++) { const x = a + (b - a) * k / 4000; if ((f(x) - y) * (f(x + (b - a) / 4000) - y) < 0) r++; }
    F.svg(h, p.def + `<rect class="s-zone" x="${p.X(u).toFixed(1)}" y="8" width="${Math.max(2, p.X(v) - p.X(u)).toFixed(1)}" height="${h1 - 16}"/>` + p.axes() + ligne(4, p.Y(y), W - 4, p.Y(y), "s-seuil") + p.courbe(f, "s-courbe", a, b) + S.map(([c, d], k) => ligne(p.X(c), h1 + 6 + k * dh, Math.max(p.X(d), p.X(c) + 2), h1 + 6 + k * dh, k === n ? "s-epais s-dep" : "s-seg")).join("") + rond(p.X(a), p.Y(f(a)), 5, "garde") + rond(p.X(b), p.Y(f(b)), 5, "garde"));
    p.nom(3.2, y, "y", "algebre", "g", 0, -12); p.nom(a, 0, "a", "encre2", "g", -7, 13); p.nom(b, 0, "b", "encre2", "d", 5, 13);
    F.tete(formule(T`[a_{${n}}\,;\,b_{${n}}]\approx[${dec(u)}\,;\,${dec(v)}]`) + `<span class="n">${formule(T`\frac{b-a}{2^{${n}}}\approx${dec(v - u, 3)}`)}</span>`);
    F.phrase(T`À chaque étape, on garde la moitié où $f$ passe encore d'un côté à l'autre de $y$. Ici, $y$ a ${r > 1 ? `$${r}$ antécédents : la dichotomie en trouve un, le théorème en promet un au moins.` : "un seul antécédent."}`);
    F.alt(`Courbe d'une fonction continue et droite horizontale de hauteur ${virg(y)}. Après ${n} étapes de dichotomie, l'antécédent est entre ${virg(u)} et ${virg(v)}.`);
  };
};

/* 6.5 : on regarde la courbe à la loupe. */
FIGURES.loupe = F => {
  let i = 0, z = 0; const C = [{ n: "Lisse", f: x => .5 * Math.sin(2 * x) + .25 * x * x, m: 1 }, { n: "Un angle", f: x => .8 * Math.abs(x) + .25 * x * x + .2 * x }, { n: "Une oscillation", f: x => x ? x * Math.sin(1.5 / x) : 0 }, { n: "Une tangente verticale", f: x => Math.sign(x) * Math.sqrt(Math.abs(x)) }];
  F.choix(C.map(c => c.n), 0, k => { i = k; }); F.regle(v => formule(T`\text{grossissement : }${vir(2 ** (v / 2), 1)}`), 0, 14, 1, z, v => { z = v; });
  return () => {
    const h = 290, r = 1.6 / 2 ** (z / 2), ry = r * (h - 16) / (F.W - 16), p = repereF(F, h, -r, r, -ry, ry), c = C[i]; let s = "";
    if (i > 1) { const N = 1600; for (let k = 0; k <= N; k++) { const x = -r + 2 * r * k / N, y = c.f(x); s += `${k ? "L" : "M"}${p.X(x).toFixed(1)} ${Math.max(-300, Math.min(h + 300, p.Y(y))).toFixed(1)}`; } s = `<path class="s-courbe" clip-path="url(#${p.def.match(/id="(.*?)"/)[1]})" d="${s}"/>`; } else s = p.courbe(c.f, "s-courbe", -r, 0) + p.courbe(c.f, "s-courbe", 0, r);
    F.svg(h, p.def + p.axes() + (i === 0 ? p.droite(0, 0, 1, "s-tiret") : "") + s + rond(p.X(0), p.Y(0), 6, "temoin")); const d = r / 2, g = [c.f(-d) / -d, c.f(d) / d];
    F.tete(formule(T`\text{taux à gauche : }${dec(g[0])}`) + `<span class="n">${formule(T`\text{à droite : }${dec(g[1])}`)}</span>`);
    F.phrase([T`Plus on grossit, plus la courbe ressemble à sa tangente, en pointillé : $f(a+h)=f(a)+f'(a)h+h\varepsilon(h)$. Le reste $h\varepsilon(h)$ disparaît plus vite que $h$.`, T`L'angle ne s'efface jamais : les taux ont deux limites différentes, $${vir(-.6)}$ à gauche et $1$ à droite. $f$ est continue, mais pas dérivable en ce point.`, T`Les pentes des cordes oscillent entre $-1$ et $1$, à tous les grossissements : $f$ est continue, mais pas dérivable en ce point.`, T`À force de grossir, la courbe devient une droite verticale : les taux tendent vers $+\infty$. $f$ n'est pas dérivable en ce point.`][i]);
    F.alt(`Courbe d'une fonction autour d'un point, grossie ${virg(2 ** (z / 2), 1)} fois. ${c.n}.`);
  };
};

/* 6.6 : une corde, et toutes les tangentes qui lui sont parallèles. */
FIGURES.corde = F => {
  let a = -1.6, b = 2.4; const f = x => 1.1 * Math.sin(1.5 * x) + .3 * x + 1.4, d = x => 1.65 * Math.cos(1.5 * x) + .3;
  F.regle(v => formule(`a=${vir(v, 1)}`), -2.8, .4, .1, a, v => { a = v; }); F.regle(v => formule(`b=${vir(v, 1)}`), .6, 3.8, .1, b, v => { b = v; });
  return () => {
    const h = 300, p = repereF(F, h, -3, 4, -.7, 4), m = (f(b) - f(a)) / (b - a), c = []; for (let k = 1; k < 2000; k++) { const x = a + (b - a) * k / 2000, y = x - (b - a) / 2000; if ((d(x) - m) * (d(y) - m) < 0) c.push((x + y) / 2); }
    F.svg(h, p.def + p.axes() + p.courbe(f, "s-courbe") + p.droite(a, f(a), m, "s-lien") + ligne(p.X(a), p.Y(f(a)), p.X(b), p.Y(f(b)), "s-seg") + c.map(x => p.droite(x, f(x), m, "s-seuil")).join("") + c.map(x => ligne(p.X(x), p.Y(f(x)), p.X(x), p.Y(0), "s-tiret") + rond(p.X(x), p.Y(f(x)), 6, "temoin")).join("") + rond(p.X(a), p.Y(f(a)), 6, "garde") + rond(p.X(b), p.Y(f(b)), 6, "garde"));
    p.nom(a, 0, "a", "analyse", "c", 0, 14); p.nom(b, 0, "b", "analyse", "c", 0, 14); c.forEach((x, k) => p.nom(x, 0, c.length > 1 ? `c_${k + 1}` : "c", "algebre", "c", 0, 14));
    F.tete(formule(T`\frac{f(b)-f(a)}{b-a}\approx${dec(m)}`) + `<span class="n">${c.length > 1 ? `${c.length} tangentes parallèles` : "1 tangente parallèle"}</span>`);
    F.phrase(Math.abs(m) < .03 ? T`La corde est presque horizontale : c'est le cas du théorème de Rolle, $f'(c)=0$ ou presque.` : T`Pente de la corde : environ $${dec(m)}$. Déplace $a$ et $b$ : il reste toujours au moins un point $c$, strictement entre $a$ et $b$, où la tangente a la même pente.`);
    F.alt(`Courbe d'une fonction, corde entre les points d'abscisses ${virg(a, 1)} et ${virg(b, 1)}, et ${c.length} tangente${c.length > 1 ? "s parallèles" : " parallèle"} à cette corde.`);
  };
};

/* 6.7 : la courbe reste-t-elle dans le double cône de pente K ? */
FIGURES.cone = F => {
  let K = 1, x0 = 0; const f = x => 1.3 * Math.sin(x) + .35 * Math.sin(2 * x), M = 2;
  F.regle(v => formule(`K=${vir(v, 1)}`), .2, 3, .1, K, v => { K = v; }); F.regle(v => formule(`x=${vir(v, 1)}`), -3.6, 3.6, .1, x0, v => { x0 = v; });
  return () => {
    const h = 300, p = repereF(F, h, -4, 4, -2.6, 2.6), y0 = f(x0), E = 8; let hors = 0, s = "", leve = true;
    for (let k = 0; k <= 600; k++) { const x = -4 + 8 * k / 600, out = Math.abs(f(x) - y0) > K * Math.abs(x - x0) + 1e-9; if (out) { hors++; s += `${leve ? "M" : "L"}${p.X(x).toFixed(1)} ${p.Y(f(x)).toFixed(1)}`; leve = false; } else leve = true; }
    const tri = sg => `<path class="s-bande" clip-path="url(#${p.def.match(/id="(.*?)"/)[1]})" d="M${p.X(x0)} ${p.Y(y0)}L${p.X(x0 + sg * E)} ${p.Y(y0 + K * E)}L${p.X(x0 + sg * E)} ${p.Y(y0 - K * E)}Z"/>`;
    F.svg(h, p.def + tri(1) + tri(-1) + p.axes() + p.droite(x0, y0, K, "s-tiret") + p.droite(x0, y0, -K, "s-tiret") + p.courbe(f, "s-courbe") + (s ? `<path class="s-escalier" d="${s}"/>` : "") + rond(p.X(x0), p.Y(y0), 7, "temoin"));
    F.tete(formule(T`|f(x)-f(y)|\leqslant ${vir(K, 1)}\,|x-y|`) + `<span class="n">${K >= M ? "vrai partout" : hors ? "faux ici" : "vrai depuis ce point"}</span>`);
    F.phrase(K >= M ? T`Ici, $|f'|\leqslant2$. Avec $K\geqslant2$, la courbe reste dans le double cône, où que l'on place son sommet : $f$ est $K$-lipschitzienne.` : hors ? T`Une partie de la courbe sort du double cône de pentes $\pm${vir(K, 1)}$ : certaines cordes sont trop raides. Augmente $K$.` : T`Vue de ce point, la courbe reste dans le cône. Mais il faut que ce soit vrai de tous les points : déplace le sommet vers $0$, là où la courbe est la plus raide.`);
    F.alt(`Courbe d'une fonction et double cône de pentes plus ou moins ${virg(K, 1)}, de sommet le point d'abscisse ${virg(x0, 1)}. ${hors ? "Une partie de la courbe en sort." : "La courbe y reste."}`);
  };
};

/* 6.8 : f, f' et f'' de part et d'autre d'un raccord. */
FIGURES.raccord = F => {
  let n = 2; F.regle(v => formule(`n=${v}`), 0, 4, 1, n, v => { n = v; });
  return () => {
    const hi = 112, W = F.W, D = [1, n, n * (n - 1)], P = [0, 1, 2].map(k => repereF(F, hi, -1.5, 1.5, -.5, [1.6, 2.4, 3.4][k], k * hi, 8, 8)); let s = "";
    P.forEach((p, k) => { const e = n - k, g = x => e < 0 ? 0 : D[k] * x ** e; s += p.def + ligne(4, p.Y(0), W - 4, p.Y(0), "s-axe") + ligne(p.X(0), k * hi + 8, p.X(0), (k + 1) * hi - 6, "s-axe") + p.courbe(() => 0, "s-courbe", -1.5, 0) + p.courbe(g, "s-escalier", 0, 1.5); if (e === 0) s += ligne(p.X(0), p.Y(0), p.X(0), p.Y(D[k]), "s-tiret") + (n ? [0, D[k]].map((y, j) => `<circle class="s-pt" style="fill:var(--papier);stroke:var(--${j ? "algebre" : "analyse"});stroke-width:2.5" cx="${p.X(0)}" cy="${p.Y(y)}" r="5"/>`).join("") : rond(p.X(0), p.Y(0), 5, "garde") + `<circle class="s-pt" style="fill:var(--papier);stroke:var(--algebre);stroke-width:2.5" cx="${p.X(0)}" cy="${p.Y(1)}" r="5"/>`); });
    F.svg(3 * hi, s); ["f", "f'", "f''"].forEach((t, k) => F.etiq(12, k * hi + 20, t, "encre2"));
    F.tete(formule(T`f(x)=${n === 0 ? "1" : n === 1 ? "x" : `x^${n}`}\text{ si }x>0,\ 0\text{ sinon}`) + `<span class="n">${n ? formule(`C^${n - 1}`) : "non continue"}</span>`);
    F.phrase([T`$n=0$ : $f$ saute en $0$. Elle n'est même pas continue.`, T`$n=1$ : $f$ est continue, avec un angle. $f'$ saute en $0$ : $f$ n'est pas dérivable en $0$.`, T`$n=2$ : $f'$ est continue, avec un angle, et $f''$ saute. $f$ est de classe $C^1$, mais pas deux fois dérivable en $0$. À l'œil, sur la première courbe, on ne voit déjà presque plus rien.`, T`$n=3$ : $f''$ est continue, avec un angle. $f$ est de classe $C^2$, mais pas $C^3$.`, T`$n=4$ : $f''$ est elle-même de classe $C^1$. $f$ est de classe $C^3$ : le saut n'apparaît qu'à la quatrième dérivée.`][n]);
    F.alt(`Courbes de f, f prime et f seconde, où f(x) vaut x puissance ${n} pour x positif et 0 sinon.`);
  };
};

/* 6.9 : sous la corde, au-dessus des tangentes. */
FIGURES.convexe = F => {
  let i = 0, l = .6, y = 2.6, a = 1; const x = -1.4, f = t => .32 * t * t + .22 * Math.exp(.7 * t) - .1, d = t => .64 * t + .154 * Math.exp(.7 * t);
  F.choix(["Corde", "Tangente"], 0, k => { i = k; }); const r1 = F.regle(v => formule(T`\lambda=${vir(v)}`), 0, 1, .05, l, v => { l = v; }), r2 = F.regle(v => formule(`y=${vir(v, 1)}`), 0, 3, .1, y, v => { y = v; }), r3 = F.regle(v => formule(`a=${vir(v, 1)}`), -2, 3, .1, a, v => { a = v; });
  return () => {
    r1.parentNode.style.display = r2.parentNode.style.display = i ? "none" : ""; r3.parentNode.style.display = i ? "" : "none";
    const h = 300, p = repereF(F, h, -2.3, 3.3, -.9, 4.2);
    if (!i) {
      const z = (1 - l) * x + l * y, c = (1 - l) * f(x) + l * f(y); let s = `M${p.X(x).toFixed(1)} ${p.Y(f(x)).toFixed(1)}`; for (let k = 1; k <= 60; k++) { const t = x + (y - x) * k / 60; s += `L${p.X(t).toFixed(1)} ${p.Y(f(t)).toFixed(1)}`; }
      F.svg(h, p.def + p.axes() + `<path class="s-bande" d="${s}Z"/>` + p.courbe(f, "s-courbe") + ligne(p.X(x), p.Y(f(x)), p.X(y), p.Y(f(y)), "s-seg") + ligne(p.X(z), p.Y(0), p.X(z), p.Y(f(z)), "s-tiret") + ligne(p.X(z), p.Y(f(z)), p.X(z), p.Y(c), "s-seuil") + rond(p.X(x), p.Y(f(x)), 5, "garde") + rond(p.X(y), p.Y(f(y)), 5, "garde") + rond(p.X(z), p.Y(f(z)), 6, "garde") + rond(p.X(z), p.Y(c), 6, "temoin"));
      p.nom(x, 0, "x", "encre2", "c", 0, 14); p.nom(y, 0, "y", "encre2", "c", 0, 14); if (z - x > .25 && y - z > .25) p.nom(z, 0, "z", "algebre", "c", 0, 14);
      F.tete(formule(T`f(z)\approx${dec(f(z))}`) + `<span class="n">${formule(T`(1-\lambda)f(x)+\lambda f(y)\approx${dec(c)}`)}</span>`); F.phrase(T`$z=(1-\lambda)x+\lambda y$ parcourt le segment de $x$ à $y$. Au-dessus de lui, le point de la corde est toujours plus haut que celui de la courbe.`); F.alt(`Courbe d'une fonction convexe, sous sa corde entre les abscisses ${virg(x, 1)} et ${virg(y, 1)}.`);
    } else {
      F.svg(h, p.def + p.axes() + [-2, -1, 0, 1, 2, 3].filter(t => Math.abs(t - a) > .05).map(t => p.droite(t, f(t), d(t), "s-lien")).join("") + p.droite(a, f(a), d(a), "s-seuil") + p.courbe(f, "s-courbe") + rond(p.X(a), p.Y(f(a)), 7, "temoin")); p.nom(a, 0, "a", "algebre", "c", 0, 14);
      F.tete(formule(T`f'(a)\approx${dec(d(a))}`) + `<span class="n">${formule(T`f(x)\geqslant f(a)+f'(a)(x-a)`)}</span>`); F.phrase(T`Quand $a$ avance, la pente augmente : $f'$ est croissante. La courbe reste au-dessus de chacune de ses tangentes, et ne les touche qu'une fois.`); F.alt(`Courbe d'une fonction convexe, au-dessus de sa tangente au point d'abscisse ${virg(a, 1)} et de quelques autres.`);
    }
  };
};
