"use strict";
/* Figures à manipuler du chapitre 3. Même cadre que js/figures.js (poserFigure). */

/* Plan complexe : unité u en pixels, origine (ox, oy). Les étiquettes restent dans le cadre. */
function planC(F, h, u, ox, oy) {
  const W = F.W, X = x => ox + x * u, Y = y => oy - y * u, dans = (v, a, b) => Math.max(a, Math.min(b, v));
  return {
    X, Y, axes: () => ligne(4, oy, W - 4, oy, "s-axe") + ligne(ox, 4, ox, h - 4, "s-axe"),
    grille() { let s = ""; for (let k = Math.ceil((4 - ox) / u); k * u + ox < W - 4; k++) s += ligne(X(k), 4, X(k), h - 4, "s-lien"); for (let k = Math.ceil((oy - h + 4) / u); oy - k * u > 4; k++) s += ligne(4, Y(k), W - 4, Y(k), "s-lien"); return s; },
    seg: (a, b, c) => ligne(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), c), pt: (a, r, c) => rond(X(a[0]), Y(a[1]), r, c),
    /* Étiquette écartée du point dans une direction (par défaut, à l'opposé de l'origine). */
    nom(a, t, c, d) { const v = d || a, n = Math.hypot(v[0], v[1]) || 1, e = 13 + 3.2 * Math.min(5, t.replace(/\\[a-z]+|[{}\\]/g, "x").length); F.etiq(dans(X(a[0]) + v[0] / n * e, 12, W - 16), dans(Y(a[1]) - (Math.abs(v[1] / n) < .15 ? 13 : v[1] / n * 17), 12, h - 12), t, c, "c"); }
  };
}
const polaire = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
const deg = (v, n) => `<span>${formule(n)} : ${String(v).replace("-", "−")}°</span>`;

/* 3.1 : z, son opposé, son conjugué, iz. */
FIGURES.plan = F => {
  let a = 3, b = 1, i = 0;
  const T4 = [[T`$\overline{z}$`, (a, b) => [a, -b], T`\overline{z}`, "Le conjugué : symétrie par rapport à l'axe des réels."], [T`$-z$`, (a, b) => [-a, -b], "-z", T`L'opposé : symétrie par rapport à $O$.`], [T`$-\overline{z}$`, (a, b) => [-a, b], T`-\overline{z}`, "L'opposé du conjugué : symétrie par rapport à l'axe des imaginaires purs."], [T`$iz$`, (a, b) => [-b, a], "iz", T`Multiplier par $i$ : un quart de tour autour de $O$, dans le sens direct.`]];
  F.choix(T4.map(t => t[0]), 0, k => { i = k; }); F.regle(v => formule(`a=${v}`), -4, 4, 1, a, v => { a = v; }); F.regle(v => formule(`b=${v}`), -4, 4, 1, b, v => { b = v; });
  return () => {
    const h = 290, u = Math.min(30, (F.W - 40) / 10), p = planC(F, h, u, F.W / 2, h / 2), z = [a, b], w = T4[i][1](a, b).map(x => x + 0), memes = z[0] === w[0] && z[1] === w[1];
    F.svg(h, p.grille() + p.axes() + p.seg(z, w, "s-tiret") + p.seg([0, 0], z, "s-lim") + p.seg([0, 0], w, "s-seuil") + p.pt(z, 6, "garde") + p.pt(w, 6, "temoin"));
    p.nom(z, memes ? `z=${T4[i][2]}` : "z", "analyse", a || b ? null : [1, 1]); if (!memes) p.nom(w, T4[i][2], "algebre");
    F.tete(formule(`z=${alg(a, b)}`) + `<span class="n">${formule(`${T4[i][2]}=${alg(...w)}`)}</span>`); F.phrase(T4[i][3] + (memes && (a || b) ? T` Ici, les deux points sont confondus : $z$ est ${i === 0 ? "réel" : "imaginaire pur"}.` : ""));
    F.alt(`Plan complexe avec le point d'affixe z, de coordonnées ${a} et ${b}, et son image, de coordonnées ${w[0]} et ${w[1]}.`);
  };
};

/* 3.2 : l'inégalité triangulaire, avec un angle variable. */
FIGURES.somme = F => {
  let t = 60, r = 2; F.regle(v => deg(v, T`\text{angle entre }z\text{ et }w`), 0, 180, 5, t, v => { t = v; }); F.regle(v => formule(`|w|=${dec(v / 2, 1).replace("{,}0", "")}`), 0, 8, 1, 4, v => { r = v / 2; });
  return () => {
    const h = 250, u = Math.min(46, (F.W - 50) / 7.4), z = [3, 0], w = polaire(r, t * Math.PI / 180), s = [z[0] + w[0], z[1] + w[1]], rot = 12 * Math.PI / 180, R = ([x, y]) => [x * Math.cos(rot) - y * Math.sin(rot), x * Math.sin(rot) + y * Math.cos(rot)], p = planC(F, h, u, 22 + Math.max(0, .4 * u), h - 26), Z = R(z), S = R(s), n = Math.hypot(...s);
    F.svg(h, p.seg([0, 0], Z, "s-epais s-dep") + p.seg(Z, S, "s-epais s-arr") + p.seg([0, 0], S, "s-lim") + p.pt([0, 0], 5) + p.pt(Z, 5) + p.pt(S, 6, "garde"));
    F.etiq(p.X(0) - 4, p.Y(0) + 15, "O", "encre2", "c"); F.etiq(p.X(Z[0] / 2), p.Y(Z[1] / 2) + 17, "z", "algebre", "c"); if (r) { const W0 = R(w); F.etiq(p.X((Z[0] + S[0]) / 2) + W0[1] / r * 17, p.Y((Z[1] + S[1]) / 2) + W0[0] / r * 17, "w", "lineaire", "c"); p.nom(S, "z+w", "analyse", t > 100 && r <= 2 ? [-.7, 1] : [.2, 1]); }
    F.tete(formule(T`|z+w|\leqslant|z|+|w|`) + `<span class="n">${formule(`${dec(n)}${Math.abs(n - 3 - r) < 1e-9 ? "=" : "<"}${dec(3 + r)}`)}</span>`);
    F.phrase(r === 0 ? T`$w=0$ : il y a égalité.` : t === 0 ? T`Les deux vecteurs ont le même sens : $w=\lambda z$ avec $\lambda\geqslant0$. C'est le cas d'égalité.` : t === 180 ? T`Les sens sont contraires : $|z+w|=\big||z|-|w|\big|$, la plus petite valeur possible.` : T`Aller droit de $O$ à l'arrivée est plus court que de faire un détour par $z$.`);
    F.alt(`Triangle formé par z, w et leur somme. Le module de la somme vaut environ ${virg(n)}, la somme des modules ${virg(3 + r)}.`);
  };
};

/* 3.3 : les puissances de e^{it} et la somme géométrique, bout à bout. */
FIGURES.moivre = F => {
  let t = 40, n = 4, i = 0;
  F.choix(["Les puissances", "La somme, bout à bout"], 0, k => { i = k; }); F.regle(v => deg(v, "t"), 5, 180, 5, t, v => { t = v; }); F.regle(v => formule(`n=${v}`), 1, 9, 1, n, v => { n = v; });
  return () => {
    const h = 300, x = t * Math.PI / 180, L = entre(0, n).map(k => polaire(1, k * x)); let s = "";
    if (i === 0) {
      const R = Math.min(108, F.W / 2 - 44), p = planC(F, h, R, F.W / 2, h / 2);
      s = p.axes() + `<circle class="s-cercle" cx="${F.W / 2}" cy="${h / 2}" r="${R}"/>` + L.map((z, k) => p.seg([0, 0], z, k === n ? "s-seuil" : "s-lien")).join("") + L.map((z, k) => p.pt(z, k === n ? 7 : 5, k === n ? "temoin" : "garde")).join(""); F.svg(h, s);
      const vus = []; L.forEach((z, k) => { const a = (k * t) % 360; if (vus.some(b => Math.min(Math.abs(a - b), 360 - Math.abs(a - b)) < 17) && k !== n) return; if (k === n && vus.some(b => Math.min(Math.abs(a - b), 360 - Math.abs(a - b)) < 17)) return; vus.push(a); p.nom(z, k === 0 ? "1" : k === 1 ? "e^{it}" : `e^{${k}it}`, k === n ? "algebre" : "analyse"); });
      F.tete(formule(T`\left(e^{it}\right)^{${n}}=e^{${n === 1 ? "" : n}it}`)); F.phrase(T`Élever à la puissance $${n}$, c'est tourner $${n}$ fois du même angle : $${n}\times${t}=${n * t}$ degrés${n * t >= 360 ? T`, soit ${n * t % 360} degrés après ${Math.floor(n * t / 360)} tour${n * t >= 720 ? "s" : ""} complet${n * t >= 720 ? "s" : ""}` : ""}. Le module reste $1$.`);
    } else {
      const P = [[0, 0]]; L.forEach(z => { const q = P[P.length - 1]; P.push([q[0] + z[0], q[1] + z[1]]); }); const xs = P.map(q => q[0]), ys = P.map(q => q[1]), dx = Math.max(...xs) - Math.min(...xs) || 1, dy = Math.max(...ys) - Math.min(...ys) || 1, u = Math.min((F.W - 90) / dx, (h - 70) / dy, 70), p = planC(F, h, u, (F.W - dx * u) / 2 - Math.min(...xs) * u, h - (h - dy * u) / 2 + Math.min(...ys) * u);
      s = p.axes() + P.slice(1).map((q, k) => p.seg(P[k], q, "s-seg")).join("") + p.seg([0, 0], P[n + 1], "s-seuil") + P.map((q, k) => p.pt(q, k === n + 1 ? 7 : 4, k === n + 1 ? "temoin" : "")).join(""); F.svg(h, s); const f = P[n + 1]; p.nom(f, "E", "algebre", Math.hypot(...f) < .05 ? [-1, -1] : null);
      F.tete(formule(T`E=\sum_{k=0}^{${n}}e^{ikt}`)); F.phrase(Math.hypot(...f) < 1e-9 ? T`La ligne se referme : la somme est nulle. C'est le cas quand $e^{i(n+1)t}=1$, avec $e^{it}\neq1$.` : T`Chaque pas mesure $1$ et tourne de $${t}$ degrés. Le point d'arrivée $E$ a pour coordonnées la somme des cosinus, environ $${dec(f[0])}$, et celle des sinus, environ $${dec(f[1])}$.`);
    }
    F.alt(i === 0 ? `Cercle trigonométrique avec les puissances de e puissance i t, de 0 à ${n}, pour t égal à ${t} degrés.` : `Ligne brisée de ${n + 1} pas de longueur 1, chacun tourné de ${t} degrés.`);
  };
};

/* 3.4 : multiplier, c'est tourner et agrandir. */
FIGURES.produit = F => {
  let a = 30, b = 45, r = 3; F.regle(v => deg(v, T`\arg z`), 0, 180, 5, a, v => { a = v; }); F.regle(v => deg(v, T`\arg w`), 0, 180, 5, b, v => { b = v; }); F.regle(v => formule(`|w|=${dec(v / 2, 1).replace("{,}0", "")}`), 1, 4, 1, r, v => { r = v / 2; });
  r = 1.5;
  return () => {
    const h = 310, u = Math.min(42, (F.W / 2 - 30) / 3.1), f = Math.PI / 180, z = polaire(1.5, a * f), w = polaire(r, b * f), q = polaire(1.5 * r, (a + b) * f), p = planC(F, h, u, F.W / 2, h / 2);
    F.svg(h, p.axes() + `<circle class="s-lien" cx="${F.W / 2}" cy="${h / 2}" r="${u}"/>` + p.seg([0, 0], z, "s-lim") + p.seg([0, 0], w, "s-escalier") + p.seg([0, 0], q, "s-epais s-arr") + (b ? arcSvg(F.W / 2, h / 2, 26, 0, b * f, "s-fleche") + arcSvg(F.W / 2, h / 2, 40, a * f, (a + b) * f, "s-fleche") : "") + p.pt(z, 6, "garde") + p.pt(w, 6, "temoin") + p.pt(q, 7));
    const proche = Math.hypot(z[0] - w[0], z[1] - w[1]) < .5; p.nom(z, "z", "analyse", proche ? polaire(1, (a - 50) * f) : null); p.nom(w, "w", "algebre", proche ? polaire(1, (b + 50) * f) : null); if (Math.hypot(q[0] - z[0], q[1] - z[1]) > .35 && Math.hypot(q[0] - w[0], q[1] - w[1]) > .35) p.nom(q, "zw", "lineaire");
    F.tete(formule(T`|zw|=${dec(1.5, 1)}\times${dec(r, 1).replace("{,}0", "")}=${dec(1.5 * r).replace(/0$/, "").replace(/\{,\}0?$/, "")}`) + `<span>${a} + ${b} = ${a + b}°</span>`);
    F.phrase(r === 1 ? T`$|w|=1$ : multiplier par $w$ fait seulement tourner $z$, sans changer son module.` : b === 0 ? T`$w$ est un réel positif : multiplier par $w$ ne fait pas tourner, on change seulement le module.` : T`Les deux arcs marqués sont égaux : on part de $z$, on tourne de l'argument de $w$ et on multiplie la distance à $O$ par $|w|$.`);
    F.alt(`Plan complexe : z d'argument ${a} degrés, w d'argument ${b} degrés, et leur produit d'argument ${a + b} degrés.`);
  };
};

/* 3.5 : les deux racines carrées de w. */
FIGURES.carree = F => {
  let t = 100, r = 4; F.regle(v => deg(v, T`\arg w`), 0, 360, 10, t, v => { t = v; }); F.regle(v => formule(`|w|=${dec(v / 2, 1).replace("{,}0", "")}`), 1, 8, 1, 6, v => { r = v / 2; }); r = 3;
  return () => {
    const h = 300, u = Math.min(33, (F.W / 2 - 24) / 4.3), f = Math.PI / 180, w = polaire(r, t * f), d = polaire(Math.sqrt(r), t * f / 2), e = d.map(x => -x), p = planC(F, h, u, F.W / 2, h / 2);
    F.svg(h, p.axes() + `<circle class="s-lien" cx="${F.W / 2}" cy="${h / 2}" r="${(Math.sqrt(r) * u).toFixed(1)}"/>` + p.seg([0, 0], w, "s-lim") + p.seg(d, e, "s-seuil") + p.pt(w, 7, "garde") + p.pt(d, 6, "temoin") + p.pt(e, 6, "temoin"));
    const pres = Math.hypot(w[0] - d[0], w[1] - d[1]) < .6; p.nom(w, "w", "analyse", pres ? polaire(1, t * f + 1) : null); p.nom(d, T`\delta`, "algebre", pres ? polaire(1, t * f / 2 - 1) : null); p.nom(e, T`-\delta`, "algebre");
    F.tete(formule(T`\delta^2=w`) + `<span class="n">${formule(T`|\delta|=\sqrt{|w|}\approx${dec(Math.sqrt(r))}`)}</span>`);
    F.phrase(t % 360 === 0 ? (t ? T`Après un tour complet, $w$ est revenu à sa place, mais $\delta$ et $-\delta$ ont échangé les leurs. C'est pourquoi on ne peut pas choisir une racine carrée « par nature ».` : T`$w$ est un réel positif : ses racines carrées sont les deux réels habituels.`) : t === 180 ? T`$w$ est un réel négatif : ses racines carrées sont imaginaires pures.` : T`L'argument de $\delta$ est la moitié de celui de $w$ : ${t / 2} degrés. L'autre racine carrée est en face.`);
    F.alt(`Plan complexe : w d'argument ${t} degrés et ses deux racines carrées, symétriques par rapport à l'origine.`);
  };
};

/* 3.6 : les solutions de z^n = w forment un polygone régulier. */
FIGURES.polygone = F => {
  let n = 5, t = 0; F.regle(v => formule(`n=${v}`), 2, 12, 1, n, v => { n = v; }); F.regle(v => deg(v, T`\arg w`), 0, 360, 10, t, v => { t = v; });
  return () => {
    const h = 310, R = Math.min(112, F.W / 2 - 46), p = planC(F, h, R, F.W / 2, h / 2), f = Math.PI / 180, S = entre(0, n - 1).map(k => polaire(1, (t * f + 2 * k * Math.PI) / n)), w = polaire(1, t * f), un = t % 360 === 0;
    F.svg(h, p.axes() + `<circle class="s-cercle" cx="${F.W / 2}" cy="${h / 2}" r="${R}"/>` + (n > 2 ? S.map((z, k) => p.seg(z, S[(k + 1) % n], "s-lim")).join("") : p.seg(S[0], S[1], "s-lim")) + (un ? "" : p.pt(w, 6, "dehors")) + S.map((z, k) => p.pt(z, k ? 5.5 : 7.5, k ? "garde" : "temoin")).join(""));
    const lab = k => un ? (k === 0 ? "1" : k === 1 ? T`\omega` : T`\omega^{${k}}`) : k === 0 ? "z_0" : `z_{${k}}`; S.forEach((z, k) => { if (n <= 9 || k % 2 === 0) p.nom(z, lab(k), k ? "analyse" : "algebre"); }); if (!un && S.every(z => Math.hypot(z[0] - w[0], z[1] - w[1]) > .02)) F.etiq(p.X(w[0] * .84), p.Y(w[1] * .84), "w", "algebre", "c");
    F.tete(formule(un ? `z^{${n}}=1` : T`z^{${n}}=w,\ |w|=1`) + `<span class="n">${n} solutions</span>`);
    F.phrase(un ? T`Les solutions partagent le cercle en $${n}$ arcs égaux, à partir de $1$. ${n % 2 ? T`$-1$ n'en fait pas partie, car $${n}$ est impair.` : T`$-1$ en fait partie, car $${n}$ est pair.`} Leur somme est nulle.` : T`Un argument de $z_0$ est celui de $w$ divisé par $${n}$ : ${Number.isInteger(t / n) ? t / n : "environ " + virg(t / n, 1)} degrés. Les autres s'obtiennent en tournant d'un $${n}$-ième de tour. La somme reste nulle.`);
    F.alt(`Cercle trigonométrique avec les ${n} solutions de l'équation z puissance ${n} égale w : elles forment un polygone régulier.`);
  };
};

/* 3.7 : à gauche z, à droite e^z. */
FIGURES.expo = F => {
  let x = 2, y = 60, i = 0; F.choix([T`$z$ parcourt une verticale`, T`$z$ parcourt une horizontale`], 0, k => { i = k; }); F.regle(v => formule(`x=${dec(v / 4).replace(/0$/, "").replace("{,}0", "")}`), -4, 4, 1, 2, v => { x = v / 4; }); x = .5; F.regle(v => deg(v, "y"), -180, 360, 15, y, v => { y = v; });
  return () => {
    const W = F.W, h = 270, m = Math.min(W, 620), g = (W - m) / 2, c1 = g + m * .24, c2 = g + m * .72, u = Math.min(42, m * .24 / 1.35), R = Math.min(44, m * .25 / 2.8), Y = v => h / 2 - v / 360 * (h - 40) * .62 + 30, f = Math.PI / 180, X = v => c1 + v * u, e = Math.exp(x), P = [c2 + R * e * Math.cos(y * f), h / 2 - R * e * Math.sin(y * f)];
    let s = ligne(g + 4, Y(0), g + m * .46, Y(0), "s-axe") + ligne(c1, 6, c1, h - 6, "s-axe") + ligne(c2 - m * .25, h / 2, Math.min(W - 2, c2 + m * .27), h / 2, "s-axe") + ligne(c2, 6, c2, h - 6, "s-axe") + `<circle class="s-lien" cx="${c2}" cy="${h / 2}" r="${R}"/>`;
    s += i === 0 ? ligne(X(x), Y(-180), X(x), Y(360), "s-lim") + `<circle class="s-lim" cx="${c2}" cy="${h / 2}" r="${(R * e).toFixed(1)}"/>` : ligne(X(-1.2), Y(y), X(1.2), Y(y), "s-lim") + ligne(c2 + R * .28 * Math.cos(y * f), h / 2 - R * .28 * Math.sin(y * f), c2 + R * 2.8 * Math.cos(y * f), h / 2 - R * 2.8 * Math.sin(y * f), "s-lim");
    s += rond(X(x), Y(y), 7, "temoin") + rond(P[0], P[1], 7, "temoin") + (i === 0 ? "" : `<circle class="s-pt pale" cx="${c2}" cy="${h / 2}" r="3"/>`); F.svg(h, s);
    F.etiq(X(x) + 11, Y(y) - 13, "z", "algebre"); F.etiq(P[0] + (Math.cos(y * f) < -.1 ? -11 : 11), P[1] - 13, "e^z", "algebre", Math.cos(y * f) < -.1 ? "g" : "d");
    F.tete(formule(T`|e^z|=e^x\approx${dec(e)}`) + `<span>${formule(T`\arg(e^z)`)} : ${((y % 360) + 360) % 360}°</span>`);
    F.phrase(i === 0 ? T`Quand $y$ varie, $e^z$ tourne sur le cercle de rayon $e^x$. Il fait un tour complet chaque fois que $y$ augmente de $2\pi$, soit $360$ degrés : c'est la période.` : T`Quand $x$ varie, $e^z$ parcourt une demi-droite issue de $O$, sans jamais atteindre $O$. Son argument reste $y$.`);
    F.alt(`À gauche, z d'abscisse ${virg(x)} et d'ordonnée ${y} degrés. À droite, son exponentielle, de module ${virg(e)} et d'argument ${y} degrés.`);
  };
};

/* 3.8 : le quotient (c − a)/(b − a) donne un rapport et un angle. */
FIGURES.rapport = F => {
  let t = 60, r = 1; const A = [-1.9, -1.1], B = [1.3, -.5];
  const rt = F.regle(v => deg(v, T`\left(\overrightarrow{AB},\overrightarrow{AC}\right)`), -180, 180, 15, t, v => { t = v; }), rr = F.regle(v => formule(T`\frac{AC}{AB}=${dec(v / 4).replace(/0$/, "").replace("{,}0", "")}`), 1, 6, 1, 4, v => { r = v / 4; });
  const poser = (a, b) => { rt.value = a; rr.value = b; [rt, rr].forEach(x => x.dispatchEvent(new Event("input"))); }; F.boutons([["Rectangle isocèle", () => poser(90, 4)], ["Équilatéral", () => poser(60, 4)], ["Alignés", () => poser(180, 3)]]);
  return () => {
    const h = 330, u = Math.min(38, (F.W - 40) / 9.4), p = planC(F, h, u, F.W / 2 + u * .9, h / 2 - u * .9), f = Math.PI / 180, v = [B[0] - A[0], B[1] - A[1]], q = polaire(r, t * f), C = [A[0] + v[0] * q[0] - v[1] * q[1], A[1] + v[0] * q[1] + v[1] * q[0]], a0 = Math.atan2(v[1], v[0]);
    const re = Math.abs(q[1]) < 1e-9, im = Math.abs(q[0]) < 1e-9, un = r === 1, val = re ? dec(q[0]).replace(/0$/, "").replace("{,}0", "") : im ? `${q[1] < 0 ? "-" : ""}${un ? "" : dec(r).replace(/0$/, "").replace("{,}0", "")}i` : `${un ? "" : dec(r).replace(/0$/, "").replace("{,}0", "")}${expi(t, 180)}`;
    F.svg(h, p.seg(A, B, "s-lim") + p.seg(A, C, "s-seuil") + p.seg(B, C, "s-tiret") + (t ? arcSvg(p.X(A[0]), p.Y(A[1]), 30, a0, a0 + t * f, "s-fleche") : "") + p.pt(A, 6) + p.pt(B, 6, "garde") + p.pt(C, 7, "temoin"));
    const m = polaire(1, a0 + (t + 360) / 2 * f); p.nom(A, "A", "encre", t === 0 ? [-1, 0] : m); p.nom(B, "B", "analyse", Math.hypot(C[0] - B[0], C[1] - B[1]) < .4 ? [0, -1] : [v[0] + .5, v[1] - 1]); p.nom(C, "C", "algebre", [C[0] - A[0], C[1] - A[1]]);
    F.tete(formule(T`\frac{c-a}{b-a}=${val}`));
    F.phrase(re ? T`Le quotient est réel : les trois points sont alignés.` : im ? (un ? T`Le quotient vaut $${val}$ : même longueur et angle droit. Le triangle est rectangle isocèle en $A$.` : T`Le quotient est imaginaire pur : l'angle en $A$ est droit.`) : un ? (Math.abs(t) === 60 ? T`Module $1$ et angle de $60$ degrés : le triangle est équilatéral, de sens ${t > 0 ? "direct" : "indirect"}.` : T`Le module vaut $1$ : $AB=AC$, le triangle est isocèle en $A$.`) : T`Le module donne le rapport $\frac{AC}{AB}$, l'argument donne l'angle, de ${t} degrés.`);
    F.alt(`Triangle ABC. Le rapport AC sur AB vaut ${virg(r)} et l'angle en A mesure ${t} degrés.`);
  };
};
