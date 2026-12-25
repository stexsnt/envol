"use strict";
/* Figures à manipuler du chapitre 1. Même cadre que js/figures.js (poserFigure). */

const bloc = (F, classe, html = "") => { const d = document.createElement("div"); d.className = classe; d.innerHTML = html; F.el.querySelector(".fig-trace").after(d); return d; };
const entre = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/* 1.1 : une propriété P(x, y) dans un tableau, et quatre phrases qui n'ont pas le même sens. */
FIGURES.quantificateurs = F => {
  const N = 5, I = entre(1, N), M = [
    [T`$x\leqslant y$`, (x, y) => x <= y], [T`$y=6-x$`, (x, y) => y === 6 - x], [T`$x\neq y$`, (x, y) => x !== y], [T`$xy>9$`, (x, y) => x * y > 9]
  ];
  let P = {}; const cle = (x, y) => x + "." + y, charger = k => { P = {}; I.forEach(x => I.forEach(y => { P[cle(x, y)] = M[k][1](x, y); })); }; charger(0);
  F.tete(`<span>${rendre(T`$x$ et $y$ sont dans $\{1\,;\,\ldots\,;\,5\}$`)}</span>`);
  F.svg(1, ""); F.el.querySelector(".fig-trace").hidden = true;
  const l = bloc(F, "verites-h", `<ul class="verites" aria-live="polite"></ul>`), g = bloc(F, "grille-q", `<span></span>${I.map(y => `<span>${formule("y=" + y)}</span>`).join("")}${I.map(x => `<span class="g-l">${formule("x=" + x)}</span>${I.map(y => `<button type="button" data-c="${cle(x, y)}"></button>`).join("")}`).join("")}`);
  F.choix(M.map(m => m[0]), 0, charger);
  g.querySelectorAll("button").forEach(b => { b.onclick = () => { P[b.dataset.c] = !P[b.dataset.c]; F.maj(); }; });
  return () => {
    const v = (x, y) => P[cle(x, y)], col = I.find(y => I.every(x => v(x, y))), sans = I.find(x => !I.some(y => v(x, y)));
    g.querySelectorAll("button").forEach(b => { const [x, y] = b.dataset.c.split(".").map(Number), ok = v(x, y); b.setAttribute("aria-pressed", ok); b.textContent = ok ? "V" : "·"; b.setAttribute("aria-label", `x = ${x}, y = ${y} : ${ok ? "vraie" : "fausse"}`); b.classList.toggle("temoin", col !== undefined && y === col); });
    const L = [[T`\forall x,\ \exists y,\ P(x,y)`, sans === undefined], [T`\exists y,\ \forall x,\ P(x,y)`, col !== undefined], [T`\forall x,\ \forall y,\ P(x,y)`, I.every(x => I.every(y => v(x, y)))], [T`\exists x,\ \exists y,\ P(x,y)`, I.some(x => I.some(y => v(x, y)))]];
    l.firstElementChild.innerHTML = L.map(([t, ok]) => `<li><b class="${ok ? "v" : "n"}">${ok ? "Vraie" : "Fausse"}</b>${formule(t)}</li>`).join("");
    F.phrase(col !== undefined ? T`La colonne $y=${col}$ est entièrement vraie : le même $y$ convient à tous les $x$.` : sans === undefined ? T`Chaque ligne contient au moins un V, mais jamais dans la même colonne pour toutes : $y$ doit dépendre de $x$.` : T`La ligne $x=${sans}$ ne contient aucun V : cet $x$ n'a pas de $y$. Touche une case pour changer le tableau.`);
  };
};

/* 1.2 : quelles cartes retourner pour vérifier « si voyelle, alors nombre pair au dos » ? */
FIGURES.cartes = F => {
  const C = [["E", "7"], ["K", "4"], ["6", "R"], ["3", "A"]], BON = [0, 3]; let pris = [], vu = false;
  F.tete(`<span>Chaque carte a une lettre d'un côté et un nombre de l'autre.</span>`);
  F.svg(1, ""); F.el.querySelector(".fig-trace").hidden = true;
  const d = bloc(F, "cartes-w", C.map((c, i) => `<button type="button" class="carte-w" data-i="${i}">${c[0]}</button>`).join("")), b = [...d.children];
  b.forEach((x, i) => { x.onclick = () => { if (vu) return; pris = pris.includes(i) ? pris.filter(k => k !== i) : [...pris, i]; F.maj(); }; });
  const bt = F.boutons([["Retourner ces cartes", () => { if (pris.length) vu = true; }], ["Recommencer", () => { pris = []; vu = false; }]]);
  return () => {
    b.forEach((x, i) => { const dos = vu && pris.includes(i); x.textContent = C[i][dos ? 1 : 0]; x.classList.toggle("dos", dos); x.setAttribute("aria-pressed", pris.includes(i)); x.setAttribute("aria-label", `Carte ${C[i][0]}${dos ? `, au dos : ${C[i][1]}` : ""}`); });
    bt.children[0].disabled = vu || !pris.length;
    const ok = pris.length === 2 && BON.every(i => pris.includes(i));
    F.phrase(!vu ? T`Règle à vérifier : « s'il y a une voyelle d'un côté, alors il y a un nombre pair de l'autre ». Choisis les cartes qu'il faut retourner, et seulement celles-là.`
      : ok ? T`Exact. E est une voyelle : son dos doit être pair. Et 3 est impair : son dos ne doit pas être une voyelle, c'est la contraposée. Ici, la règle est fausse dans les deux cas.`
      : pris.includes(2) ? T`Le 6 ne peut pas mettre la règle en défaut : elle ne dit rien sur le dos d'un nombre pair. Croire le contraire, c'est utiliser la réciproque.`
      : pris.includes(1) ? T`K n'est pas une voyelle : la règle ne dit rien sur cette carte.`
      : T`Il en manque une. Pense à la contraposée : que dit la règle sur un nombre impair ?`);
  };
};

/* 1.3 : payer avec deux sortes de pièces. L'hérédité avance de a en a. */
FIGURES.monnaie = F => {
  const C = [[3, 5], [4, 5], [3, 7]]; let i = 0, n = 14;
  const paye = (n, a, b) => { for (let q = 0; b * q <= n; q++) if ((n - b * q) % a === 0) return [(n - b * q) / a, q]; return null; };
  F.choix(C.map(([a, b]) => `Pièces de ${a} et de ${b}`), 0, k => { i = k; });
  F.regle(v => formule(`n=${v}`), 1, 30, 1, n, v => { n = v; });
  return () => {
    const [a, b] = C[i], W = F.W, col = W < 480 ? 6 : 10, L = Math.ceil(30 / col), g = 6, c = (W - g * (col - 1)) / col, hc = 38, n0 = (a - 1) * (b - 1), X = k => ((k - 1) % col) * (c + g), Y = k => Math.floor((k - 1) / col) * (hc + g) + 3;
    let s = "";
    for (const k of entre(1, 30)) { const ok = paye(k, a, b); s += `<rect class="s-case ${ok ? "paye" : ""} ${k >= n0 && k < n0 + a ? "init" : ""} ${k === n ? "sel" : ""}" x="${X(k).toFixed(1)}" y="${Y(k)}" width="${c.toFixed(1)}" height="${hc}" rx="4"/><text class="svg-t ${k === n ? "sel" : ""}" x="${(X(k) + c / 2).toFixed(1)}" y="${Y(k) + hc / 2 + 1}">${ok ? k : k + " ✕"}</text>`; }
    F.svg(L * (hc + g) + 2, s);
    const p = paye(n, a, b), t = p && [p[0] ? T`${p[0]}\times ${a}` : "", p[1] ? T`${p[1]}\times ${b}` : ""].filter(Boolean).join("+");
    F.tete(p ? formule(`${n}=${t}`) : `<span>${n} ne se paie pas</span>`);
    F.phrase(n >= n0 + a ? T`$${n - a}$ se paie, donc $${n}$ aussi : on ajoute une pièce de $${a}$. Cette hérédité suffit parce que les $${a}$ sommes encadrées, de $${n0}$ à $${n0 + a - 1}$, ont été vérifiées à la main.` : n >= n0 ? T`$${n}$ fait partie des $${a}$ sommes de départ, de $${n0}$ à $${n0 + a - 1}$ : l'initialisation porte sur $${a}$ rangs.` : T`Avant $${n0}$, certaines sommes se paient et d'autres non : l'hérédité ne peut pas encore démarrer.`);
    F.alt(`Sommes de 1 à 30 avec des pièces de ${a} et de ${b}. ${p ? n + " se paie." : n + " ne se paie pas."} Tout se paie à partir de ${n0}.`);
  };
};

/* 1.4 : deux ensembles et leurs quatre zones. */
FIGURES.venn = F => {
  const Z = [
    [T`$A\cap B$`, (a, b) => a && b, T`Dans $A$ et dans $B$.`], [T`$A\cup B$`, (a, b) => a || b, T`Dans $A$ ou dans $B$, ou dans les deux.`], [T`$A\setminus B$`, (a, b) => a && !b, T`Dans $A$ mais pas dans $B$ : c'est aussi $A\cap\overline{B}$.`],
    [T`$\overline{A\cup B}$`, (a, b) => !(a || b), T`Ni dans $A$, ni dans $B$. C'est $\overline{A}\cap\overline{B}$ : la première loi de De Morgan.`], [T`$\overline{A\cap B}$`, (a, b) => !(a && b), T`Pas dans les deux à la fois. C'est $\overline{A}\cup\overline{B}$ : la seconde loi de De Morgan.`], [T`$\overline{A}\cup B$`, (a, b) => !a || b, T`L'implication « si $x\in A$, alors $x\in B$ » est vraie exactement pour ces $x$.`]
  ]; let i = 0;
  F.choix(Z.map(z => z[0]), 0, k => { i = k; });
  return () => {
    const W = F.W, h = 230, r = Math.min(82, W / 4.4), cx = W / 2, cy = h / 2, e = r * .62, A = `cx="${cx - e}" cy="${cy}" r="${r}"`, B = `cx="${cx + e}" cy="${cy}" r="${r}"`, id = "v" + Math.random().toString(36).slice(2, 7), f = Z[i][1], plein = `<rect x="1" y="1" width="${W - 2}" height="${h - 2}"`;
    const m = (nom, dans, dehors) => `<mask id="${id}${nom}">${plein} fill="${dans === null ? "#fff" : "#000"}"/>${dans || ""}${dehors || ""}</mask>`, bl = c => `<circle ${c} fill="#fff"/>`, no = c => `<circle ${c} fill="#000"/>`;
    const clip = `<clipPath id="${id}c"><circle ${A}/></clipPath>`;
    const zones = [f(true, false) ? `<circle ${A} mask="url(#${id}a)"/>` : "", f(false, true) ? `<circle ${B} mask="url(#${id}b)"/>` : "", f(true, true) ? `<circle ${B} clip-path="url(#${id}c)"/>` : "", f(false, false) ? `${plein} rx="4" mask="url(#${id}e)"/>` : ""].join("");
    F.svg(h, `<defs>${clip}${m("a", bl(A), no(B))}${m("b", bl(B), no(A))}${m("e", null, no(A) + no(B))}</defs><g class="s-zone">${zones}</g>${plein} class="s-cercle" rx="4"/><circle class="s-cercle" ${A}/><circle class="s-cercle" ${B}/>`);
    F.etiq(cx - e - r * .74, cy - r * .74 - 12, "A", "encre", "g"); F.etiq(cx + e + r * .74, cy - r * .74 - 12, "B", "encre"); F.etiq(12, 18, "E", "encre");
    F.tete(rendre(Z[i][0])); F.phrase(Z[i][2]); F.alt("Deux ensembles A et B qui se coupent dans un ensemble E. La zone choisie est coloriée.");
  };
};

/* 1.5 : image directe et image réciproque d'un intervalle par x → x². */
FIGURES.images = F => {
  let dir = true, a = -1, b = 2; const f = x => x * x, n1 = v => virg(v, 1).replace(",0", "").replace(",", "{,}").replace("−", "-");
  F.choix(["Image directe", "Image réciproque"], 0, k => { dir = !k; regler(); });
  const ra = F.regle(v => formule(`${dir ? "a" : "c"}=${n1(v / 10)}`), -20, 20, 5, -10, v => { a = v / 10; }), rb = F.regle(v => formule(`${dir ? "b" : "d"}=${n1(v / 10)}`), -20, 25, 5, 20, v => { b = v / 10; });
  function regler() { ra.min = dir ? -20 : -10; ra.max = dir ? 20 : 30; rb.min = dir ? -20 : -10; rb.max = dir ? 25 : 60; ra.value = dir ? -10 : 10; rb.value = dir ? 20 : 40; [ra, rb].forEach(x => x.dispatchEvent(new Event("input"))); }
  return () => {
    const W = Math.min(F.W, 460), dx = (F.W - W) / 2, h = 280, X = x => dx + 34 + (x + 2.6) * (W - 50) / 5.2, Y = y => h - 34 - (y + .9) * (h - 56) / 7.4, [m, M] = [Math.min(a, b), Math.max(a, b)];
    let d = ""; for (let k = 0; k <= 100; k++) { const x = -2.5 + k * .05; d += `${k ? "L" : "M"}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; }
    let s = ligne(X(-2.6), Y(0), X(2.6), Y(0), "s-axe") + ligne(X(0), Y(-.9), X(0), Y(6.4), "s-axe") + `<path class="s-courbe" d="${d}"/>`, dit;
    const seg = (x1, y1, x2, y2, c) => ligne(x1, y1, x2, y2, "s-epais " + c), vert = x => ligne(X(x), Y(0), X(x), Y(f(x)), "s-tiret"), horiz = (x, y) => ligne(X(x), Y(y), X(0), Y(y), "s-tiret");
    if (dir) {
      const lo = m <= 0 && M >= 0 ? 0 : Math.min(f(m), f(M)), hi = Math.max(f(m), f(M));
      s += vert(m) + vert(M) + horiz(m, f(m)) + horiz(M, f(M)) + seg(X(m), Y(0), X(M), Y(0), "s-dep") + seg(X(0), Y(lo), X(0), Y(hi), "s-arr");
      const dep = T`[${n1(m)}\,;\,${n1(M)}]`; F.tete(formule(T`f(x)=x^2`) + `<span class="n">${formule(`f(${dep})=${lo === hi ? T`\{${n2(lo)}\}` : T`[${n2(lo)}\,;\,${n2(hi)}]`}`)}</span>`);
      dit = m === M ? "Un seul réel : une seule image." : m < 0 && M > 0 ? T`L'intervalle contient $0$ : le minimum de $f$ y est atteint. Les images des deux bornes ne suffisent pas.` : T`$f$ est monotone sur cet intervalle : les images des bornes donnent les bornes de l'image.`;
      F.alt(`Parabole. L'intervalle de ${virg(m, 1)} à ${virg(M, 1)} sur l'axe des abscisses et son image sur l'axe des ordonnées.`);
    } else {
      s += seg(X(0), Y(m), X(0), Y(Math.min(M, 6.2)), "s-arr"); let t;
      if (M < 0) { t = T`\varnothing`; dit = "Un carré n'est jamais négatif : aucun réel n'a son image dans cet intervalle."; }
      else {
        const B = Math.sqrt(M), A = Math.sqrt(Math.max(m, 0)), rc = v => v === 0 ? "0" : Number.isInteger(Math.sqrt(v)) ? String(Math.sqrt(v)) : T`\sqrt{${n1(v)}}`;
        s += [-B, B, ...(m > 0 ? [-A, A] : [])].map(x => vert(x) + horiz(x, f(x))).join("");
        if (M === 0) { s += rond(X(0), Y(0), 6, "dehors"); t = T`\{0\}`; dit = T`Seul $0$ a pour image $0$.`; }
        else if (m <= 0) { s += seg(X(-B), Y(0), X(B), Y(0), "s-dep"); t = T`[-${rc(M)}\,;\,${rc(M)}]`; dit = m < 0 ? T`La condition $x^2\geqslant ${n1(m)}$ est toujours vraie : seule la borne du haut compte.` : T`$0\leqslant x^2\leqslant ${n1(M)}$ équivaut à $|x|\leqslant ${rc(M)}$.`; }
        else if (m === M) { s += rond(X(-B), Y(0), 6, "dehors") + rond(X(B), Y(0), 6, "dehors"); t = T`\{-${rc(M)}\,;\,${rc(M)}\}`; dit = T`Deux réels opposés ont la même image.`; }
        else { s += seg(X(-B), Y(0), X(-A), Y(0), "s-dep") + seg(X(A), Y(0), X(B), Y(0), "s-dep"); t = T`[-${rc(M)}\,;\,-${rc(m)}]\cup[${rc(m)}\,;\,${rc(M)}]`; dit = T`Deux morceaux : $f$ n'a pas de réciproque sur $\mathbb{R}$, mais $f^{-1}(B)$ existe quand même.`; }
      }
      F.tete(formule(T`f(x)=x^2`) + `<span class="n">${formule(T`f^{-1}([${n1(m)}\,;\,${n1(M)}])=${t}`)}</span>`);
      F.alt(`Parabole. L'intervalle de ${virg(m, 1)} à ${virg(M, 1)} sur l'axe des ordonnées et son image réciproque sur l'axe des abscisses.`);
    }
    F.svg(h, s); F.etiq(X(2.6) - 4, Y(0) + 17, "x", "encre2", "g"); F.etiq(X(0) + 9, Y(6.4) + 4, "y", "encre2");
    F.phrase(dit);
  };
  function n2(v) { return virg(v, 2).replace(/,?0+$/, "").replace(",", "{,}").replace("−", "-") || "0"; }
};

/* 1.6 : la même formule x², quatre applications différentes. */
FIGURES.antecedents = F => {
  const C = [[T`$\mathbb{R}\to\mathbb{R}$`, -2.6, -1], [T`$\mathbb{R}_+\to\mathbb{R}$`, 0, -1], [T`$\mathbb{R}\to\mathbb{R}_+$`, -2.6, 0], [T`$\mathbb{R}_+\to\mathbb{R}_+$`, 0, 0]]; let i = 0, y = 2;
  const reg = F.choix(C.map(c => c[0]), 0, k => { i = k; }), r = F.regle(v => formule(`y=${virg(v / 2, 1).replace(",0", "").replace(",", "{,}").replace("−", "-")}`), -2, 12, 1, 4, v => { y = v / 2; });
  reg.setAttribute("aria-label", "Ensembles de départ et d'arrivée");
  return () => {
    const [, x0, y0] = C[i], W = Math.min(F.W, 460), dx = (F.W - W) / 2, h = 270, X = x => dx + 24 + (x + 2.6) * (W - 40) / 5.2, Y = v => h - 24 - (v + 1.1) * (h - 40) / 7.6, hors = y < y0, l = hors || y < 0 ? [] : y === 0 ? [0] : [-Math.sqrt(y), Math.sqrt(y)].filter(x => x >= x0);
    let d = ""; for (let k = 0; k <= 100; k++) { const x = Math.max(x0, -2.5) + k * (2.5 - Math.max(x0, -2.5)) / 100; d += `${k ? "L" : "M"}${X(x).toFixed(1)} ${Y(x * x).toFixed(1)}`; }
    let s = ligne(X(-2.6), Y(0), X(2.6), Y(0), "s-axe") + ligne(X(0), Y(-1.1), X(0), Y(6.4), "s-axe") + ligne(X(x0), Y(0), X(2.6), Y(0), "s-epais s-dep") + ligne(X(0), Y(y0 < 0 ? -1.1 : 0), X(0), Y(6.4), "s-epais s-arr") + `<path class="s-courbe" d="${d}"/>`;
    if (!hors) s += ligne(X(-2.6), Y(y), X(2.6), Y(y), "s-tiret") + l.map(x => ligne(X(x), Y(y), X(x), Y(0), "s-tiret") + rond(X(x), Y(y), 5.5, "dehors") + rond(X(x), Y(0), 5.5, "")).join("");
    F.svg(h, s); F.etiq(X(2.6) - 2, Y(0) + 17, "x", "algebre", "g"); F.etiq(X(0) + 10, Y(6.4) + 3, "y", "lineaire");
    F.tete(formule(T`x\mapsto x^2`) + `<span class="n">${hors ? "hors de l'arrivée" : l.length === 0 ? "aucun antécédent" : l.length === 1 ? "un antécédent" : "deux antécédents"}</span>`);
    F.phrase([T`Ni injective ($1$ et $-1$ ont la même image), ni surjective ($-1$ n'a pas d'antécédent).`, T`Injective : jamais deux antécédents. Mais les $y$ négatifs n'en ont aucun : pas surjective.`, T`Surjective : chaque $y\geqslant0$ a au moins un antécédent. Mais souvent deux : pas injective.`, T`Bijective : chaque $y\geqslant0$ a exactement un antécédent. La réciproque est $y\mapsto\sqrt{y}$.`][i]);
    F.alt(`Parabole restreinte à l'ensemble de départ. Le réel y égal à ${virg(y, 1)} a ${l.length} antécédent${l.length > 1 ? "s" : ""}.`);
  };
};

/* 1.7 : les classes de congruence, une ligne par reste. */
FIGURES.classes = F => {
  let n = 3, k = 7;
  F.regle(v => formule(`n=${v}`), 2, 6, 1, n, v => { n = v; }); F.regle(v => formule(`x=${v}`), -8, 12, 1, k, v => { k = v; });
  return () => {
    const W = F.W, p = 34, h = 22 + n * p, X = v => 34 + (v + 8) * (W - 56) / 20, res = v => ((v % n) + n) % n, R = res(k), Y = v => 24 + v * p;
    let s = ""; for (const i of entre(0, n - 1)) s += ligne(26, Y(i), W - 8, Y(i), i === R ? "s-lim" : "s-lien");
    for (const v of entre(-8, 12)) s += rond(X(v), Y(res(v)), v === k ? 8 : 5.5, v === k ? "temoin" : res(v) === R ? "garde" : "pale");
    F.svg(h, s); for (const i of entre(0, n - 1)) F.etiq(4, Y(i), String(i), i === R ? "analyse" : "encre2");
    const q = (k - R) / n; F.tete(formule(T`${k}=${n}\times ${q < 0 ? `(${q})` : q}+${R}`) + `<span class="n">${formule(T`${k}\equiv ${R}\ [${n}]`)}</span>`);
    F.phrase(T`Chaque entier est sur une seule ligne : les classes modulo $${n}$ forment une partition de $\mathbb{Z}$ en $${n}$ morceaux. La classe de $${k}$ contient aussi $${k - n}$ et $${k + n}$.`);
    F.alt(`Les entiers de −8 à 12 répartis sur ${n} lignes selon leur reste modulo ${n}. ${k} est sur la ligne ${R}.`);
  };
};
