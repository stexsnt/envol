"use strict";
/* Figures à manipuler du chapitre 15. Même cadre que js/figures.js (poserFigure). Réutilise texteSvg (figures-arithmetique.js). */
const boite15 = (x, y, w, h, c, rx = 0) => `<rect class="${c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"${rx ? ` rx="${rx}"` : ""}/>`;
const mil15 = v => String(v).replace(/\B(?=(\d{3})+$)/g, "\\,");
/* Toutes les listes de p éléments de {1..n}. */
const listes15 = (n, p) => p === 0 ? [[]] : listes15(n, p - 1).flatMap(l => Array.from({ length: n }, (_, k) => [...l, k + 1]));
const parties15 = (n, p, d = 1) => p === 0 ? [[]] : Array.from({ length: Math.max(0, n - d + 1) }, (_, k) => d + k).flatMap(a => parties15(n, p - 1, a + 1).map(l => [a, ...l]));

/* 15.1 : deux ensembles qui se chevauchent, chaque point porte autant de marques qu'il est compté de fois. */
FIGURES.cardinauxfig = F => {
  let a = 9, b = 7, c = 3; F.regle(v => formule(T`|A|=${v}`), 0, 12, 1, a, v => { a = v; }); F.regle(v => formule(T`|B|=${v}`), 0, 12, 1, b, v => { b = v; }); F.regle(v => T`Éléments communs demandés : ${v}`, 0, 12, 1, c, v => { c = v; });
  return () => {
    const k = Math.min(a, b, c), h = 190, W = Math.min(F.W, 560), o = (F.W - W) / 2, x = [o + 4, o + W * .36, o + W * .64, o + W - 4]; let s = boite15(x[0], 26, x[2] - x[0], 146, "s-plan-f", 16) + boite15(x[1], 14, x[3] - x[1], 146, "s-plan-g", 16);
    const pts = (n, u, v, cl) => { for (let i = 0; i < n; i++) { const col = i % 3, lig = Math.floor(i / 3), X = u + (v - u) * (col + 1) / 4, Y = 50 + lig * 30; s += rond(X, Y, 5.5, cl ? "temoin" : "") + (cl ? `<circle class="s-escalier" fill="none" cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="9.5"/>` : ""); } };
    pts(a - k, x[0], x[1], 0); pts(k, x[1], x[2], 1); pts(b - k, x[2], x[3], 0); F.svg(h, s); F.etiq(x[0] + 4, 12, `A`, "analyse", "d"); F.etiq(x[3] - 4, 174, `B`, "algebre", "g");
    F.tete(formule(T`|A\cup B|=${a}+${b}-${k}=${a + b - k}`));
    F.phrase((c > k ? T`Impossible d'avoir $${c}$ éléments communs : l'intersection est contenue dans chacun des deux ensembles. ` : "") + (k ? T`Dans $${a}+${b}=${a + b}$, les $${k}$ points roses sont comptés deux fois. On les retire une fois.` : T`Aucun élément commun : les ensembles sont disjoints, il suffit d'additionner.`));
    F.alt(`Deux ensembles de ${a} et ${b} éléments, avec ${k} en commun. La réunion a ${a + b - k} éléments.`);
  };
};

/* 15.2 et 15.3 : l'arbre des choix. */
const arbre15 = (F, n, p, garde, choisi) => {
  const h = 260, X = k => 14 + (F.W - 28) * k / p, haut = 8, H = h - 16; let s = "", t = "";
  const suivre = (l, y0, y1) => { const y = (y0 + y1) / 2, k = l.length; if (k === p) return; for (let i = 1; i <= n; i++) { const u = y0 + (y1 - y0) * (i - 1) / n, v = y0 + (y1 - y0) * i / n, z = (u + v) / 2, m = [...l, i], sel = choisi && m.every((c, j) => c === choisi[j]);
    if (garde(m)) { (sel ? () => { t += ligne(X(k), y, X(k + 1), z, "s-escalier") + rond(X(k + 1), z, 5, "temoin"); } : () => { s += ligne(X(k), y, X(k + 1), z, "s-lien15"); })(); suivre(m, u, v); if (!sel && (y1 - y0) / n > 7) s += rond(X(k + 1), z, 2.6); }
    else { const w = .3; s += ligne(X(k), y, X(k) + (X(k + 1) - X(k)) * w, y + (z - y) * w, "s-tiret15"); } } };
  suivre([], haut, haut + H); F.svg(h, s + t + rond(X(0), haut + H / 2, 4));
};
FIGURES.listesfig = F => {
  let n = 3, p = 3, c = 13; F.regle(v => T`$n$ : ${v} éléments`.replace("$n$", formule("n")), 2, 4, 1, n, v => { n = v; }); F.regle(v => formule("p") + ` : ${v} choix`, 1, 4, 1, p, v => { p = v; }); F.regle(() => "Suivre une autre liste", 0, 80, 1, c, v => { c = v; });
  return () => {
    const q = n === 4 ? Math.min(p, 3) : p, L = listes15(n, q), l = L[c % L.length]; arbre15(F, n, q, () => true, l);
    F.tete(formule(T`${n}^{${q}}=${L.length}`) + `<span class="n">${formule(`(${l.join(",\\,")})`)}</span>`);
    F.phrase((q < p ? T`Avec $4$ éléments, la figure s'arrête à $3$ choix. ` : "") + T`À chaque étape, chaque branche se partage en $${n}$ : le nombre de chemins est multiplié par $${n}$. Un chemin est une liste${q > 1 ? ", et rien n'interdit de reprendre le même élément" : ""}.`);
    F.alt(`Arbre de ${q} choix parmi ${n} éléments : ${L.length} chemins. Le chemin suivi est la liste ${l.join(", ")}.`);
  };
};
FIGURES.distinctsfig = F => {
  let n = 4, p = 3, c = 9; F.regle(v => formule("n") + ` : ${v} éléments`, 2, 4, 1, n, v => { n = v; }); F.regle(v => formule("p") + ` : ${v} choix`, 1, 4, 1, p, v => { p = v; }); F.regle(() => "Suivre une autre liste", 0, 23, 1, c, v => { c = v; });
  return () => {
    const q = Math.min(p, n), ok = l => new Set(l).size === l.length, L = listes15(n, q).filter(ok), l = L[c % L.length]; arbre15(F, n, q, ok, l);
    F.tete(formule(T`${Array.from({ length: q }, (_, k) => n - k).join("\\times")}=${L.length}`) + `<span class="n">${formule(`(${l.join(",\\,")})`)}</span>`);
    F.phrase((p > n ? T`Avec $${n}$ éléments, impossible de faire $${p}$ choix distincts : au rang $${n + 1}$, il ne reste rien. ` : "") + T`Les branches coupées, en pointillé, reprendraient un élément déjà choisi. ${q === n ? T`Le dernier choix est imposé : on obtient les $${n}!=${L.length}$ permutations.` : T`Il en reste une de moins à chaque étape.`}`);
    F.alt(`Arbre de ${q} choix sans répétition parmi ${n} éléments : ${L.length} listes. La liste suivie est ${l.join(", ")}.`);
  };
};

/* 15.4 : des objets rangés dans des tiroirs. */
FIGURES.tiroirsfig = F => {
  let N = 13, n = 5, g = null; const egal = () => Array.from({ length: N }, (_, k) => k), hasard = () => Array.from({ length: N }, () => Math.floor(Math.random() * 840)); let mode = "egal"; const refaire = () => { g = mode === "egal" ? egal() : hasard(); };
  F.regle(v => formule("N") + ` : ${v} objets`, 1, 24, 1, N, v => { N = v; refaire(); }); F.regle(v => formule("n") + ` : ${v} tiroirs`, 2, 8, 1, n, v => { n = v; }); F.boutons([["Répartir au mieux", () => { mode = "egal"; refaire(); }], ["Répartir au hasard", () => { mode = "hasard"; refaire(); }]]); refaire();
  return () => {
    const t = Array(n).fill(0); g.forEach(x => t[x % n]++); const M = Math.max(...t), v = Math.ceil(N / n), h = 210, l = Math.min(70, (F.W - 8) / n), o = (F.W - l * n) / 2, y0 = h - 24; let s = "";
    for (let j = 0; j < n; j++) { const X = o + j * l; s += boite15(X + 3, 8, l - 6, y0 - 8, t[j] === M ? "s-plan-g" : "s-plan-f", 4); const pas = Math.min(17, (y0 - 22) / Math.max(1, t[j] - 1)); for (let i = 0; i < t[j]; i++) s += rond(X + l / 2, y0 - 10 - i * pas, 6, t[j] === M ? "temoin" : ""); }
    F.svg(h, s); for (let j = 0; j < n; j++) F.etiq(o + (j + .5) * l, h - 10, String(t[j]), t[j] === M ? "algebre" : "encre2", "c");
    F.tete(formule(T`${N}\text{ objets, }${n}\text{ tiroirs}`) + `<span class="n">${formule(T`\text{le plus rempli : }${M}`)}</span>`);
    F.phrase(N > n ? T`$${N}>${v - 1}\times ${n}$ : quelle que soit la répartition, l'un des tiroirs contient au moins $${v}$ objets. ${M === v ? T`Ici, on ne peut pas faire moins.` : T`Ici, il y en a même $${M}$.`} Essaie plusieurs répartitions au hasard : descend-on au-dessous de $${v}$ ?` : T`Avec $${N}$ objet${N > 1 ? "s" : ""} pour $${n}$ tiroirs, chacun peut avoir le sien : on ne peut rien affirmer.`);
    F.alt(`${N} objets dans ${n} tiroirs, qui en contiennent ${t.join(", ")}.`);
  };
};

/* 15.5 : chaque partie à p éléments donne p! listes. */
FIGURES.combinaisonsfig = F => {
  let n = 5, p = 3, c = 4; F.regle(v => formule("n") + ` : ${v} éléments`, 3, 6, 1, n, v => { n = v; }); F.regle(v => formule("p") + ` : ${v} à choisir`, 1, 3, 1, p, v => { p = v; }); F.regle(() => "Choisir une autre partie", 0, 19, 1, c, v => { c = v; });
  return () => {
    const L = parties15(n, p), i = c % L.length, l = L[i], O = listes15(p, p).filter(x => new Set(x).size === p).map(x => x.map(j => l[j - 1])), cols = Math.max(3, Math.min(L.length, Math.floor(F.W / 66))), w = Math.min(90, F.W / cols), lg = Math.ceil(L.length / cols), y1 = lg * 34 + 30, w2 = Math.min(90, F.W / Math.min(6, Math.max(3, Math.floor(F.W / 56)))), c2 = Math.floor(F.W / w2 + .01), h = y1 + Math.ceil(O.length / c2) * 34 + 6; let s = "";
    L.forEach((x, k) => { const X = (k % cols) * w, Y = Math.floor(k / cols) * 34; s += boite15(X + 2, Y + 2, w - 4, 30, k === i ? "s-plan-g" : "s-plan-f", 4) + texteSvg(X + w / 2, Y + 17, `{${x.join(",")}}`); });
    O.forEach((x, k) => { const X = (k % c2) * w2, Y = y1 + Math.floor(k / c2) * 34; s += boite15(X + 2, Y + 2, w2 - 4, 30, "s-plan-g", 4) + texteSvg(X + w2 / 2, Y + 17, `(${x.join(",")})`); });
    F.svg(h, s); F.etiq(2, y1 - 14, T`${p}!=${O.length}\text{ liste${O.length > 1 ? "s" : ""} pour cette partie}`, "algebre", "d");
    F.tete(formule(T`\binom{${n}}{${p}}=\frac{${L.length * O.length}}{${O.length}}=${L.length}`)); F.phrase(T`Il y a $${Array.from({ length: p }, (_, k) => n - k).join("\\times ")}=${L.length * O.length}$ listes d'éléments distincts. Chaque partie, en bleu, est obtenue $${O.length}$ fois${p > 1 ? ", une par ordre possible" : ""} : on divise.`);
    F.alt(`Les ${L.length} parties à ${p} éléments d'un ensemble à ${n} éléments. La partie ${l.join(", ")} donne ${O.length} listes.`);
  };
};

/* 15.6 : chemins comptés selon l'endroit où ils traversent une diagonale. */
FIGURES.vandermondefig = F => {
  let a = 4, b = 3, n = 3, k = 2; F.regle(v => formule("a") + ` : ${v} pas avant la ligne rose`, 1, 5, 1, a, v => { a = v; }); F.regle(v => formule("b") + ` : ${v} pas après`, 1, 5, 1, b, v => { b = v; }); F.regle(v => formule("n") + ` : ${v} pas vers la droite`, 1, 6, 1, n, v => { n = v; }); F.regle(() => "Changer de point de passage", 0, 5, 1, k, v => { k = v; });
  return () => {
    const N = Math.min(n, a + b), m = a + b - N, lo = Math.max(0, N - b), hi = Math.min(a, N), q = lo + k % (hi - lo + 1), u = Math.min(44, (F.W - 60) / Math.max(1, N), 230 / Math.max(1, m)), h = m * u + 40, o = (F.W - N * u) / 2, X = x => o + x * u, Y = y => h - 20 - y * u; let s = "";
    for (let x = 0; x <= N; x++) s += ligne(X(x), Y(0), X(x), Y(m), "s-lien15"); for (let y = 0; y <= m; y++) s += ligne(X(0), Y(y), X(N), Y(y), "s-lien15");
    if (q || a - q) s += boite15(X(0), Y(a - q), q * u, (a - q) * u, "s-plan-f"); s += boite15(X(q), Y(m), (N - q) * u, (m - a + q) * u, "s-plan-f"); s += ligne(X(lo) - 12, Y(a - lo) - 12, X(hi) + 12, Y(a - hi) + 12, "s-escalier");
    for (let j = lo; j <= hi; j++) s += rond(X(j), Y(a - j), j === q ? 7 : 4.5, "temoin"); s += rond(X(0), Y(0), 5, "garde") + rond(X(N), Y(m), 5, "garde"); F.svg(h, s);
    const P = j => binom(a, j) * binom(b, N - j), S = Array.from({ length: hi - lo + 1 }, (_, i) => P(lo + i)); F.tete(formule(T`\binom{${a + b}}{${N}}=${binom(a + b, N)}`) + `<span class="n">${formule(T`${S.join("+")}=${binom(a + b, N)}`)}</span>`);
    F.phrase((n > N ? T`Avec $${a + b}$ pas en tout, on ne peut pas en faire $${n}$ vers la droite. ` : "") + T`Un chemin a $${a + b}$ pas, dont $${N}$ vers la droite. Par le gros point rose passent $${Cb15(a, q)}\times ${Cb15(b, N - q)}=${P(q)}$ chemins : on y arrive avec $${q}$ pas vers la droite parmi les $${a}$ premiers. Chaque chemin traverse la ligne rose en un seul point : on additionne.`);
    F.alt(`Chemins sur un quadrillage : ${binom(a + b, N)} en tout, répartis en ${S.join(", ")} selon le point de passage.`);
  };
};
const Cb15 = (n, p) => T`\binom{${n}}{${p}}`;

/* 15.7 : deux objets parmi n, dans les quatre cas. */
FIGURES.modelesfig = F => {
  let n = 5, o = 0, r = 0; F.choix(["L'ordre compte", "L'ordre ne compte pas"], 0, v => { o = v; }); F.choix(["On peut répéter", "Sans répétition"], 0, v => { r = v; }); F.regle(v => formule("n") + ` : ${v} objets`, 2, 7, 1, n, v => { n = v; });
  return () => {
    const c = Math.min(40, F.W / n), x0 = (F.W - c * n) / 2, h = c * n + 4; let s = "", v = 0; for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) { const ok = !(r && i === j) && !(o && i > j); v += ok; const X = x0 + (j - 1) * c, Y = 2 + (i - 1) * c; s += boite15(X + 1.5, Y + 1.5, c - 3, c - 3, ok ? "s-plan-f" : "s-case s-barre", 3) + `<g${ok ? "" : ' opacity=".55"'}>${texteSvg(X + c / 2, Y + c / 2, `${i},${j}`)}</g>`; }
    F.svg(h, s); F.tete(formule([[`${n}^2=${v}`, T`${n}\times ${n - 1}=${v}`], [T`\frac{${n}\times ${n + 1}}{2}=${v}`, T`\binom{${n}}{2}=${v}`]][o][r]));
    F.phrase([[T`Tirages avec remise : toutes les cases comptent.`, T`Tirages sans remise : la diagonale disparaît, car on ne reprend pas le même objet.`], [T`Le cas inhabituel : on garde la diagonale et une seule des deux moitiés. Ce modèle n'est pas au programme.`, T`Tirage simultané : la diagonale disparaît, et $(1,2)$ et $(2,1)$ ne comptent plus que pour un. Il y a deux fois moins de tirages que lorsque l'ordre compte.`]][o][r]);
    F.alt(`Tableau des ${n * n} couples d'objets. ${v} cases sont comptées.`);
  };
};

/* 15.8 : tous les pavages d'une bande 2 × n, classés selon leur fin. */
FIGURES.dominosfig = F => {
  let n = 5; F.regle(v => formule("n") + ` : longueur ${v}`, 1, 7, 1, n, v => { n = v; }); const P = m => m === 0 ? [[]] : m === 1 ? [[1]] : [...P(m - 1).map(l => [...l, 1]), ...P(m - 2).map(l => [...l, 2])];
  return () => {
    const L = P(n), u = n > 5 ? 11 : 14, w = n * u + 16, c = Math.max(1, Math.floor(F.W / w)), H = 2 * u + 14, h = Math.ceil(L.length / c) * H + 4, o = (F.W - Math.min(c, L.length) * w) / 2 + 8; let s = "";
    L.forEach((l, k) => { let x = o + (k % c) * w; const y = 6 + Math.floor(k / c) * H, cl = l[l.length - 1] === 1 ? "s-plan-f" : "s-plan-g"; for (const d of l) { s += d === 1 ? boite15(x + .8, y, u - 1.6, 2 * u, cl, 2) : boite15(x + .8, y, 2 * u - 1.6, u - .8, cl, 2) + boite15(x + .8, y + u + .8, 2 * u - 1.6, u - .8, cl, 2); x += d * u; } });
    const A = L.filter(l => l[l.length - 1] === 1).length; F.svg(h, s); F.tete(formule(n > 2 ? T`u_{${n}}=u_{${n - 1}}+u_{${n - 2}}=${A}+${L.length - A}=${L.length}` : T`u_{${n}}=${L.length}`));
    F.phrase(T`En bleu, les pavages qui finissent par un domino debout${n > 2 ? T` : enlève-le, il reste un pavage de longueur $${n - 1}$` : ""}. ${n > 1 ? T`En rose, ceux qui finissent par deux dominos couchés${n > 2 ? T` : il reste un pavage de longueur $${n - 2}$` : ""}.` : "Il n'y en a qu'un."}`);
    F.alt(`Les ${L.length} pavages d'une bande de longueur ${n} : ${A} finissent par un domino debout, ${L.length - A} par deux dominos couchés.`);
  };
};
