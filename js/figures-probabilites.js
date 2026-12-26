"use strict";
/* Figures à manipuler du chapitre 16. Même cadre que js/figures.js (poserFigure). Réutilise boite15 (figures-denombrement.js),
   cad14 (figures-integration.js), vir (figures-techniques.js), texteSvg (figures-arithmetique.js) et binom (moteur.js). */
/* « = 0,25 » quand l'écriture est exacte, « ≈ 0,333 » sinon. */
const eg16 = (v, k = 3) => (Math.abs(v * 10 ** k - Math.round(v * 10 ** k)) < 1e-7 ? "=" : T`\approx `) + vir(v, k);
const n16 = html => `<span class="n">${html}</span>`, pour16 = k => T`${k}\,\%`;
const bin16 = (n, p) => { const L = Array(n + 1).fill(0); L[0] = 1; for (let m = 1; m <= n; m++) for (let k = m; k >= 0; k--) L[k] = L[k] * (1 - p) + (k ? L[k - 1] * p : 0); return L; };

/* 16.1 : les 36 résultats de deux dés. */
FIGURES.universfig = F => {
  let i = 0, k = 7; const L = [["La somme", ([a, b]) => a + b, "la somme vaut"], ["Le plus grand", ([a, b]) => Math.max(a, b), "le plus grand numéro vaut"], ["L'écart", ([a, b]) => Math.abs(a - b), "l'écart vaut"]];
  F.choix(L.map(l => l[0]), 0, v => { i = v; }); F.regle(v => T`Valeur choisie : ${v}`, 0, 12, 1, k, v => { k = v; });
  return () => {
    const c = Math.min(38, (F.W - 40) / 6), h = c * 6 + 30, o = (F.W - 6 * c) / 2 + 8; let s = "", n = 0; const vals = new Set();
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) { const v = L[i][1]([a, b]), ok = v === k; vals.add(v); if (ok) n++; const x = o + (a - 1) * c, y = 4 + (6 - b) * c; s += boite15(x + 1.5, y + 1.5, c - 3, c - 3, ok ? "s-plan-g" : "s-plan-f", 4) + texteSvg(x + c / 2, y + c / 2 + 5, String(v), ok ? "fort" : ""); }
    F.svg(h, s); for (let a = 1; a <= 6; a++) { F.etiq(o + (a - .5) * c, h - 14, String(a), "encre2", "c"); F.etiq(o - 12, 4 + (6.5 - a) * c, String(a), "encre2", "c"); }
    const d = [1, 2, 3, 4, 6, 9, 12, 18, 36].filter(x => n % x === 0).pop();
    F.tete(formule(n ? T`P=\frac{${n}}{36}${d > 1 ? T`=\frac{${n / d}}{${36 / d}}` : ""}` : "P=0"));
    F.phrase((n ? T`${n > 1 ? T`$${n}$ couples donnent` : T`Un seul couple donne`} cette valeur, sur $36$ couples équiprobables. ` : T`Aucun couple ne donne cette valeur : l'événement est impossible. `) + T`Les $36$ couples (premier dé, second dé) sont équiprobables ; les $${vals.size}$ valeurs possibles ne le sont pas.`);
    F.alt(`Grille des 36 couples de deux dés. ${L[i][2]} ${k} dans ${n} cas.`);
  };
};

/* 16.2 : sachant que le test est positif. */
FIGURES.bayesfig = F => {
  let p = 5, s1 = 90, f = 10; F.regle(v => T`Malades : ${formule(pour16(v))}`, 1, 60, 1, p, v => { p = v; }); F.regle(v => T`Malades positifs : ${formule(pour16(v))}`, 5, 100, 1, s1, v => { s1 = v; }); F.regle(v => T`Non-malades positifs : ${formule(pour16(v))}`, 1, 60, 1, f, v => { f = v; });
  return () => {
    const h = 250, H = 150, W = F.W - 8, x = 4 + W * p / 100, A = p * s1 / 1e4, B = (100 - p) * f / 1e4, q = A / (A + B); let s = `<rect class="s-case" x="4" y="24" width="${W}" height="${H}"/>`;
    s += boite15(4, 24 + H * (1 - s1 / 100), x - 4, H * s1 / 100, "s-plan-f") + boite15(x, 24 + H * (1 - f / 100), W - x + 4, H * f / 100, "s-plan-g") + ligne(x, 24, x, 24 + H, "s-axe");
    s += boite15(4, 212, W * q, 26, "s-plan-f") + boite15(4 + W * q, 212, W * (1 - q), 26, "s-plan-g") + ligne(4 + W * q, 208, 4 + W * q, 242, "s-axe");
    F.svg(h, s); F.etiq(4, 10, T`\text{malades}`, "analyse", "d"); F.etiq(W + 4, 10, T`\text{non-malades}`, "algebre", "g"); F.etiq(4, 196, T`\text{les positifs seulement}`, "encre2", "d");
    F.tete(formule(T`P(M\mid T)${eg16(q)}`) + n16(formule(T`P(T\mid M)=${vir(s1 / 100)}`)));
    F.phrase(T`Largeurs et hauteurs sont des probabilités, donc les aires aussi. Les deux zones colorées sont les tests positifs. La barre du bas les met à la même échelle : la part bleue est la probabilité d'être malade <strong>sachant</strong> que le test est positif. ${q < .5 ? T`Ici, une personne positive a plus de chances de ne pas être malade.` : T`Rends la maladie plus rare : que devient la part bleue ?`}`);
    F.alt(`${p} % de malades, dont ${s1} % positifs ; ${f} % de positifs chez les autres. La probabilité d'être malade sachant le test positif est ${virg(q, 3)}.`);
  };
};

/* 16.3 : deux hauteurs égales ou non. */
FIGURES.independancefig = F => {
  let a = 40, u = 70, v = 30; F.regle(x => formule(`P(A)=${vir(x / 100)}`), 5, 95, 5, a, x => { a = x; }); F.regle(x => formule(T`P(B\mid A)=${vir(x / 100)}`), 0, 100, 5, u, x => { u = x; }); F.regle(x => formule(T`P(B\mid\overline{A})=${vir(x / 100)}`), 0, 100, 5, v, x => { v = x; });
  return () => {
    const h = 216, H = 180, W = F.W - 8, x = 4 + W * a / 100, i = a * u / 1e4, b = i + (100 - a) * v / 1e4, Y = t => 28 + H * (1 - t); let s = `<rect class="s-case" x="4" y="28" width="${W}" height="${H}"/>` + boite15(4, Y(u / 100), x - 4, H * u / 100, "s-plan-g") + boite15(x, Y(v / 100), W + 4 - x, H * v / 100, "s-plan-f") + ligne(x, 28, x, 28 + H, "s-axe") + ligne(4, Y(b), W + 4, Y(b), "s-tiret");
    F.svg(h, s); F.etiq((4 + x) / 2, 12, "A", "algebre", "c"); F.etiq((x + W + 4) / 2, 12, T`\overline{A}`, "analyse", "c");
    F.tete(formule(T`P(A\cap B)=${vir(i, 4)}`) + n16(formule(T`P(A)P(B)=${vir(a * b / 100, 6)}`)));
    F.phrase(T`La partie colorée est $B$, et la ligne en pointillé est à la hauteur $P(B)=${vir(b, 4)}$. ` + (u === v ? T`Les deux hauteurs sont égales : savoir que $A$ s'est réalisé n'apprend rien sur $B$. $A$ et $B$ sont indépendants.` : T`Les deux hauteurs sont différentes : si $A$ se réalise, $B$ devient ${u > v ? "plus" : "moins"} probable. Donne-leur la même valeur.`));
    F.alt(`A a la probabilité ${virg(a / 100)}. B a la probabilité ${virg(u / 100)} sachant A et ${virg(v / 100)} sachant le contraire. ${u === v ? "Les événements sont indépendants." : "Les événements ne sont pas indépendants."}`);
  };
};

/* 16.4 : loi uniforme et loi binomiale. */
FIGURES.loisfig = F => {
  let i = 0, n = 10, p = 30; F.choix(["Binomiale", "Uniforme"], 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 1, 30, 1, n, v => { n = v; }); F.regle(v => formule(`p=${vir(v / 100)}`) + (i ? " (sans effet)" : ""), 0, 100, 5, p, v => { p = v; });
  return () => {
    const L = i ? [0, ...Array(n).fill(1 / n)] : bin16(n, p / 100), M = Math.max(...L), h = 210, N = L.length, l = Math.min(34, (F.W - 16) / N), o = (F.W - l * N) / 2; let s = "";
    L.forEach((q, k) => { const H = 160 * q / M; if (q > 0) s += boite15(o + k * l + l * .1, h - 26 - H, l * .8, Math.max(H, .6), !i && q > M - 1e-12 ? "s-plan-g" : "s-plan-f"); });
    F.svg(h, s + ligne(4, h - 26, F.W - 4, h - 26, "s-axe")); const pas = N > 20 ? 5 : N > 11 ? 2 : 1; for (let k = i; k < N; k += pas) F.etiq(o + (k + .5) * l, h - 12, String(k), "encre2", "c");
    const m = L.map((q, k) => [q, k]).filter(([q]) => q > M - 1e-12).map(([, k]) => k);
    F.tete(i ? formule(T`P(X=k)=\frac{1}{${n}}`) : formule(T`P(X=${m[0]})${eg16(M)}`));
    F.phrase(i ? T`Sur $\{1,\ldots,${n}\}$, toutes les valeurs ont la même probabilité.` : p % 100 === 0 ? T`Le résultat est certain : $X$ vaut toujours $${p ? n : 0}$.` : n === 1 ? T`Un seul essai : c'est la loi de Bernoulli.` : m.length > 1 ? T`Deux valeurs sont les plus probables, $${m[0]}$ et $${m[1]}$ : $(n+1)p$ est un entier.` : T`La valeur la plus probable, en rose, est $${m[0]}$ ; le nombre moyen de succès est $np=${vir(n * p / 100)}$. Les autres valeurs restent possibles, mais elles deviennent vite très rares.`);
    F.alt(i ? `Loi uniforme sur ${n} valeurs.` : `Loi binomiale de paramètres ${n} et ${virg(p / 100)}. Valeur la plus probable : ${m.join(" et ")}.`);
  };
};

/* 16.5 : les mêmes marges, une infinité de lois conjointes. */
FIGURES.couplesfig = F => {
  let a = 12, b = 10, c = 6; F.regle(v => formule(`P(X=1)=${vir(v / 20)}`), 1, 19, 1, a, v => { a = v; }); F.regle(v => formule(`P(Y=1)=${vir(v / 20)}`), 1, 19, 1, b, v => { b = v; }); F.regle(v => T`Case ${formule("(1,1)")} : ${formule(vir(v / 20))}`, 0, 19, 1, c, v => { c = v; });
  return () => {
    const mn = Math.max(0, a + b - 20), mx = Math.min(a, b), k = Math.max(mn, Math.min(mx, c)), t = [[20 - a - b + k, b - k], [a - k, k]], C = Math.min(92, (F.W - 96) / 2), h = 2 * C + 62, ox = (F.W - 2 * C - 96) / 2 + 44, oy = 26; let s = "";
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x = ox + j * C, y = oy + i * C, r = Math.sqrt(t[i][j] / 20) * C * .47; s += `<rect class="s-case" x="${x}" y="${y}" width="${C}" height="${C}"/>` + (r ? `<circle class="${i && j ? "s-plan-g" : "s-plan-f"}" cx="${x + C / 2}" cy="${y + C / 2}" r="${r.toFixed(1)}"/>` : ""); }
    F.svg(h, s); for (let i = 0; i < 2; i++) { F.etiq(ox + (i + .5) * C, 12, `Y=${i}`, "encre2", "c"); F.etiq(ox - 6, oy + (i + .5) * C, `X=${i}`, "encre2", "g"); F.etiq(ox + 2 * C + 8, oy + (i + .5) * C, vir((i ? a : 20 - a) / 20), "encre2", "d"); F.etiq(ox + (i + .5) * C, h - 18, vir((i ? b : 20 - b) / 20), "encre2", "c"); for (let j = 0; j < 2; j++) F.etiq(ox + (j + .5) * C, oy + (i + .5) * C, vir(t[i][j] / 20), "", "c"); }
    F.tete(formule(T`P(X=1,Y=1)=${vir(k / 20)}`) + n16(formule(T`P(X=1)P(Y=1)=${vir(a * b / 400, 4)}`)));
    F.phrase((c !== k ? T`Avec ces marges, la case $(1,1)$ doit rester entre $${vir(mn / 20)}$ et $${vir(mx / 20)}$. ` : "") + T`Les totaux, au bord du tableau, ne bougent pas quand tu changes la case $(1,1)$ : connaître les deux lois marginales ne suffit pas pour connaître la loi conjointe.${20 * k === a * b ? T` Ici, chaque case est le produit de ses deux marges : les variables sont indépendantes.` : ""}`);
    F.alt(`Loi conjointe de deux variables à valeurs 0 et 1. Première ligne ${virg(t[0][0] / 20)} et ${virg(t[0][1] / 20)}, seconde ligne ${virg(t[1][0] / 20)} et ${virg(t[1][1] / 20)}.`);
  };
};

/* 16.6 : indépendance, chaque case est un rectangle. */
FIGURES.produitfig = F => {
  let a = 4, b = 6, c = 4; F.regle(v => formule(`P(X=0)=${vir(v / 20)}`), 1, 17, 1, a, v => { a = v; }); F.regle(v => formule(`P(Y=0)=${vir(v / 20)}`), 1, 17, 1, b, v => { b = v; }); F.regle(v => T`Case choisie : ${formule(`(${Math.floor(v / 3)},${v % 3})`)}`, 0, 8, 1, c, v => { c = v; });
  return () => {
    const part = m => { const r = 20 - m, u = Math.ceil(r * .6); return [m, u, r - u]; }, X = part(a), Y = part(b), h = 236, H = 190, W = F.W - 48, i0 = Math.floor(c / 3), j0 = c % 3; let s = "", x = 40, xs = [], ys = [];
    X.forEach((u, i) => { let y = 28; Y.forEach((v, j) => { s += boite15(x, y, W * u / 20, H * v / 20, i === i0 && j === j0 ? "s-plan-g" : "s-plan-f"); if (!i) ys.push(y + H * v / 40); y += H * v / 20; }); xs.push(x + W * u / 40); x += W * u / 20; });
    F.svg(h, s); X.forEach((u, i) => { if (u > 2) F.etiq(xs[i], 12, `X=${i}`, i === i0 ? "algebre" : "encre2", "c"); }); Y.forEach((v, j) => { if (v > 1) F.etiq(34, ys[j], `Y=${j}`, j === j0 ? "algebre" : "encre2", "g"); });
    F.tete(formule(T`P(X=${i0},Y=${j0})=${vir(X[i0] / 20)}\times${vir(Y[j0] / 20)}=${vir(X[i0] * Y[j0] / 400, 4)}`));
    F.phrase(T`La largeur est $P(X=${i0})$, la hauteur $P(Y=${j0})$, et l'aire est la probabilité de la case. Pour des variables indépendantes, les découpages sont les mêmes dans toutes les colonnes : les deux lois suffisent pour tout connaître.`);
    F.alt(`Carré découpé en neuf rectangles. Celui de la case ${i0}, ${j0} a pour aire ${virg(X[i0] * Y[j0] / 400, 4)}.`);
  };
};

/* 16.7 : l'espérance est le point d'équilibre. */
FIGURES.esperancefig = F => {
  let p = [3, 2, 1], a = 30; const x = [0, 3, 8], r = []; x.forEach((v, i) => r.push(F.regle(w => T`Poids en ${v} : ${w}`, 0, 6, 1, p[i], w => { p[i] = w; }))); F.regle(v => T`Pivot : ${formule(`a=${vir(v / 10, 1)}`)}`, 0, 80, 1, a, v => { a = v; });
  return () => {
    const S = p[0] + p[1] + p[2], h = 200; if (!S) { F.svg(h, ""); F.tete(""); F.phrase("Il faut au moins un poids : la somme des probabilités doit être égale à 1."); F.alt("Aucun poids."); return; }
    const e = (3 * p[1] + 8 * p[2]) / S, d = e - a / 10, al = Math.abs(d) < .051 ? 0 : Math.sign(d) * Math.min(.2, .06 + Math.abs(d) * .05), l = (F.W - 60) / 8, X0 = 30 + l * a / 10, Y0 = 138, pt = (v, z = 0) => [X0 + (v - a / 10) * l * Math.cos(al) + z * Math.sin(al), Y0 + (v - a / 10) * l * Math.sin(al) - z * Math.cos(al)]; let s = "";
    const [u1, v1] = pt(-.4), [u2, v2] = pt(8.4); s += ligne(u1, v1, u2, v2, "s-courbe"); for (let k = 0; k <= 8; k++) { const A = pt(k), B = pt(k, 6); s += ligne(A[0], A[1], B[0], B[1], "s-axe"); }
    x.forEach((v, i) => { for (let k = 0; k < p[i]; k++) { const P = pt(v, 11 + k * 17); s += rond(P[0], P[1], 8, "temoin"); } });
    s += `<path class="s-plan-f" d="M${X0.toFixed(1)} ${Y0 + 2}l-13 26h26z"/>`; F.svg(h, s); x.forEach((v, i) => { F.etiq(30 + l * v, h - 12, String(v), "encre2", "c"); });
    F.tete(formule(T`E(X)${eg16(e, 2)}`) + n16(formule(T`E(X)-a${eg16(d, 2)}`)));
    F.phrase(T`Un poids sur $${S}$ représente la probabilité $\frac{1}{${S}}$. ` + (al ? T`La planche penche vers la ${d > 0 ? "droite" : "gauche"} : le pivot est trop à ${d > 0 ? "gauche" : "droite"}.` : T`Le pivot est au point d'équilibre, l'espérance${Math.abs(d) < 1e-9 ? "" : ", à un dixième près"}.${x.some((v, i) => p[i] && Math.abs(v - e) < 1e-9) ? "" : T` Ce n'est pas une valeur de $X$ : une moyenne n'est pas la valeur « la plus attendue ».`}`));
    F.alt(`Planche avec ${p[0]} poids en 0, ${p[1]} en 3 et ${p[2]} en 8. Point d'équilibre : ${virg(e)}.`);
  };
};

/* 16.8 : moyenne des carrés des écarts à a. */
FIGURES.variancefig = F => {
  let i = 0, a = 10; const L = [{ n: "Resserrée", x: [3, 4, 5], p: [.25, .5, .25] }, { n: "Étalée", x: [1, 4, 7], p: [.25, .5, .25] }, { n: "Dissymétrique", x: [1, 2, 8], p: [.4, .4, .2] }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`a=${vir(v / 10, 1)}`), 0, 80, 1, a, v => { a = v; });
  return () => {
    const { x, p } = L[i], m = x.reduce((s, v, k) => s + v * p[k], 0), f = t => x.reduce((s, v, k) => s + p[k] * (v - t) ** 2, 0), V = f(m), A = a / 10, h = 260, R = cad14(F, h, 0, 8, -3, 18, 14, 14, 6, 8), sig = Math.sqrt(V); let s = "";
    s += boite15(R.X(m - sig), R.Y(0) - 4, R.X(m + sig) - R.X(m - sig), 8, "s-plan-f"); x.forEach((v, k) => { const H = 60 * p[k]; s += boite15(R.X(v) - 5, R.Y(0) + 6, 10, H, "s-plan-g"); });
    s += R.axes() + ligne(R.X(0), R.Y(V), R.X(8), R.Y(V), "s-tiret") + R.dans("cv16", R.courbe(f)) + ligne(R.X(A), R.Y(0), R.X(A), Math.max(4, R.Y(f(A))), "s-tiret") + (f(A) < 18 ? rond(R.X(A), R.Y(f(A)), 6, "temoin") : "") + rond(R.X(m), R.Y(0), 4);
    F.svg(h, s); F.etiq(R.X(8), R.Y(V) - 11, "V(X)", "analyse", "g");
    F.tete(formule(T`E\big((X-a)^2\big)=${vir(f(A), 3)}`) + n16(formule(T`V(X)=${vir(V, 3)}`)));
    F.phrase(T`Sous l'axe, en rose, les probabilités des valeurs $${x.join("$, $")}$. La courbe donne la moyenne des carrés des écarts à $a$. ` + (Math.abs(A - m) < 1e-9 ? T`Elle est minimale en $a=E(X)=${vir(m)}$ : ce minimum est la variance.` : T`Déplace $a$ : où la courbe est-elle la plus basse ?`) + T` La bande bleue s'étend de $E(X)-\sigma(X)$ à $E(X)+\sigma(X)$, avec $\sigma(X)${eg16(sig, 2)}$.`);
    F.alt(`Courbe de la moyenne des carrés des écarts à a. Pour a = ${virg(A, 1)}, elle vaut ${virg(f(A), 2)}. Son minimum, ${virg(V, 2)}, est atteint en ${virg(m, 1)}.`);
  };
};

/* 16.9 : des rectangles comptés avec leur signe. */
FIGURES.covariancefig = F => {
  let i = 0, r = 60; const u = [-1.5, -1.1, -.8, -.5, -.2, .2, .5, .8, 1.1, 1.5], z0 = [.9, -.9, .7, -1.1, .4, .4, -1.1, .7, -.9, .9], K = Math.sqrt(u.reduce((s, x) => s + x * x, 0) / z0.reduce((s, x) => s + x * x, 0)), z = z0.map(x => x * K);
  F.choix(["Un nuage", "Un arc de parabole"], 0, v => { i = v; }); F.regle(v => T`Lien : ${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v)}` + (i ? " (sans effet)" : ""), -100, 100, 10, r, v => { r = v; });
  return () => {
    const t = r / 100, y = i ? u.map(x => x * x - u.reduce((s, x) => s + x * x, 0) / u.length) : u.map((x, k) => t * x + Math.sqrt(1 - t * t) * z[k]), n = u.length, mz = y.reduce((s, x) => s + x, 0) / n, w = y.map(x => x - mz), c = u.reduce((s, x, k) => s + x * w[k], 0) / n, h = 250, R = cad14(F, h, -1.9, 1.9, -2, 2, 10, 10, 6, 6); let s = "", P = 0, N = 0;
    u.forEach((x, k) => { const q = x * w[k]; if (q > 0) P += q / n; else N -= q / n; s += R.rect(0, x, w[k], q > 0 ? "s-plan-f" : "s-plan-g"); }); s += R.axes(); u.forEach((x, k) => { s += rond(R.X(x), R.Y(w[k]), 4.5, x * w[k] < 0 ? "temoin" : ""); });
    F.svg(h, s); const v = Math.abs(c) < 5e-4 ? 0 : c; F.tete(formule(T`\mathrm{Cov}(X,Y)${v ? eg16(v, 2) : "=0"}`) + n16(formule(T`${vir(P, 2)}-${vir(N, 2)}`)));
    F.phrase(T`$10$ points équiprobables, placés autour du point moyen. Chaque point compte pour l'aire de son rectangle, avec le signe $+$ en bleu et $-$ en rose. ` + (i ? T`Les aires se compensent : la covariance est nulle. Pourtant, $Y$ se calcule à partir de $X$ : décorrélées ne veut pas dire indépendantes.` : v > 0 ? T`Le bleu l'emporte : quand $X$ est grande, $Y$ a tendance à l'être aussi.` : v < 0 ? T`Le rose l'emporte : quand $X$ est grande, $Y$ a tendance à être petite.` : T`Les aires se compensent.`));
    F.alt(`Nuage de 10 points autour de leur point moyen. Covariance : ${virg(v)}.`);
  };
};

/* 16.10 : la moyenne se resserre. */
FIGURES.concentrationfig = F => {
  let i = 0, n = 20, e = 10; const L = [["Une pièce", 1 / 2, T`\frac12`], ["Un dé : obtenir 6", 1 / 6, T`\frac16`]], N = v => [5, 10, 20, 50, 100, 200, 400, 1000][v];
  F.choix(L.map(l => l[0]), 0, v => { i = v; }); F.regle(v => formule(`n=${mil15(N(v))}`), 0, 7, 1, 2, v => { n = N(v); }); F.regle(v => formule(T`\varepsilon=${vir(v / 100)}`), 2, 30, 1, e, v => { e = v; });
  return () => {
    const p = L[i][1], P = bin16(n, p), M = Math.max(...P), h = 210, E = e / 100, R = cad14(F, h, 0, 1, 0, 1, 14, 14, 38, 8), l = Math.max(1, Math.min(22, (R.X(1) - R.X(0)) / (n + 1) * .8)); let s = boite15(R.X(Math.max(0, p - E)), 6, R.X(Math.min(1, p + E)) - R.X(Math.max(0, p - E)), h - 44, "s-bande"), q = 0;
    P.forEach((v, k) => { const hors = Math.abs(k - n * p) >= n * E - 1e-9; if (hors) q += v; if (v > M / 400) s += boite15(R.X(k / n) - l / 2, R.Y(v / M * .95), l, R.Y(0) - R.Y(v / M * .95), hors ? "s-plan-g" : "s-plan-f"); });
    F.svg(h, s + ligne(4, R.Y(0), F.W - 4, R.Y(0), "s-axe")); [[0, "0"], [p, L[i][2]], [1, "1"]].forEach(([x, t]) => F.etiq(R.X(x), h - 16, t, "encre2", "c"));
    const B = p * (1 - p) / (n * E * E), pt = q < 5e-4; F.tete(formule(T`P(|M_n-p|\geqslant\varepsilon)${pt ? T`<0{,}001` : eg16(q)}`) + n16(formule(T`\text{majorant : }${vir(B, B < .01 ? 4 : 3)}`)));
    F.phrase(T`La bande claire va de $p-\varepsilon$ à $p+\varepsilon$. En rose, la probabilité que la moyenne en sorte. ` + (B >= 1 ? T`Ici, le majorant de Bienaymé-Tchebychev est au moins $1$ : il n'apprend rien. Augmente $n$.` : T`Le majorant $\frac{p(1-p)}{n\varepsilon^2}$ est bien supérieur à la vraie valeur : il est grossier, mais il vaut pour toutes les lois.`));
    F.alt(`Loi de la moyenne de ${n} essais. Probabilité de s'écarter d'au moins ${virg(E)} : ${virg(q, 3)} ; majorant : ${virg(B, 3)}.`);
  };
};
