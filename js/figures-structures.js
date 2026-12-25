"use strict";
/* Figures à manipuler du chapitre 8. Même cadre que js/figures.js (poserFigure). Réutilise texteSvg, versFin (figures-arithmetique.js)
   et, des exercices, compose, retourPerm, tours. */

/* 8.1 : la table d'une loi. On y lit la commutativité, le neutre et les inversibles. */
FIGURES.tableloi = F => {
  let i = 0, j = 0; const D = [1, 2, 3, 4, 6, 12], P = ["∅", "{1}", "{2}", "E"], app = ["Id", "τ", "c", "d"], AP = [[1, 2], [2, 1], [1, 1], [2, 2]];
  const L = [
    { n: "PGCD", nom: "PGCD sur les diviseurs de 12", noms: D, op: (a, b) => D.indexOf(pgcd(D[a], D[b])), assoc: 1 },
    { n: T`$+$ modulo $5$`, nom: "reste de x + y dans la division par 5", noms: [0, 1, 2, 3, 4], op: (a, b) => (a + b) % 5, assoc: 1 },
    { n: T`$\cap$`, nom: "intersection sur les parties de E = {1, 2}", noms: P, op: (a, b) => a & b, assoc: 1 },
    { n: T`$\circ$`, nom: "composition des applications de {1, 2} dans {1, 2}", noms: app, op: (a, b) => AP.findIndex(f => f[0] === AP[a][AP[b][0] - 1] && f[1] === AP[a][AP[b][1] - 1]), assoc: 1 },
    { n: T`$|x-y|$`, nom: "|x − y| sur {0, 1, 2, 3}", noms: [0, 1, 2, 3], op: (a, b) => Math.abs(a - b), assoc: 0 }];
  F.choix(L.map(l => l.n), 0, k => { i = k; }); F.choix(["Neutre", "Commutative ?", "Inversibles"], 0, k => { j = k; });
  return () => {
    const l = L[i], n = l.noms.length, e = suiteEnt(n).map(k => k - 1).find(k => suiteEnt(n).every(x => l.op(k, x - 1) === x - 1 && l.op(x - 1, k) === x - 1)), c = Math.min(54, (F.W - 4) / (n + 1)), ch = 38, ox = (F.W - (n + 1) * c) / 2; let s = "", com = true, inv = [];
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { if (l.op(a, b) !== l.op(b, a)) com = false; if (l.op(a, b) === e && l.op(b, a) === e && !inv.includes(a)) inv.push(a); }
    for (let a = -1; a < n; a++) for (let b = -1; b < n; b++) {
      const x = ox + (b + 1) * c, y = 2 + (a + 1) * ch, tete = a < 0 || b < 0, v = tete ? null : l.op(a, b), cl = tete ? "" : j === 0 ? (a === e || b === e ? "paye" : "") : j === 1 ? (l.op(a, b) !== l.op(b, a) ? "sel" : a === b ? "paye" : "") : v === e && l.op(b, a) === e ? "sel" : "";
      if (a < 0 && b < 0) continue; s += tete ? texteSvg(x + c / 2, y + ch / 2, a < 0 ? l.noms[b] : l.noms[a], "tete") : `<rect class="s-case ${cl}" x="${x.toFixed(1)}" y="${y}" width="${(c - 2).toFixed(1)}" height="${ch - 2}"/>` + texteSvg(x + c / 2 - 1, y + ch / 2 - 1, l.noms[v], cl === "sel" ? "sel" : "");
    }
    F.svg((n + 1) * ch + 6, s + ligne(ox + c - 2, 4, ox + c - 2, (n + 1) * ch, "s-axe") + ligne(ox, ch, ox + (n + 1) * c, ch, "s-axe"));
    F.tete(`<span>${l.nom}</span>`);
    F.phrase(j === 0 ? T`Le neutre est ${l.noms[e]} : sa ligne et sa colonne recopient l'en-tête.` : j === 1 ? (com ? T`La table est symétrique par rapport à la diagonale : la loi est commutative.` : T`Les cases dorées changent quand on échange ligne et colonne : la loi n'est pas commutative. $c$ et $d$ sont les deux applications constantes, $\tau$ échange $1$ et $2$.`.replace("$\\tau$", "τ")) : !l.assoc ? T`Chaque élément a un partenaire qui donne le neutre, mais la loi n'est pas associative : $||1-1|-2|=2$ et $|1-|1-2||=0$. On ne parle alors pas d'inverse.` : inv.length === n ? T`Chaque élément a un inverse : c'est un groupe.` : T`Les cases dorées donnent le neutre, ${l.noms[e]}. ${inv.length === 1 ? "Un seul élément est inversible : le neutre." : `${inv.length} éléments sur ${n} sont inversibles.`}`);
    F.alt(`Table de la loi ${l.nom}. Neutre : ${l.noms[e]}. ${com ? "Commutative" : "Non commutative"}. ${inv.length} éléments inversibles sur ${n}.`);
  };
};

/* 8.2 : une permutation répétée k fois, dessinée comme une tresse. */
FIGURES.tresse = F => {
  let i = 0, k = 3; const L = [[2, 3, 1, 5, 4], [3, 1, 4, 2, 5], [2, 1, 4, 3, 5], [2, 3, 4, 5, 1]]; let reg;
  F.choix(L.map(s => `$${texPerm(s)}$`), 0, j => { i = j; }); reg = F.regle(v => formule(`k=${v}`), 0, 6, 1, k, v => { k = v; });
  return () => {
    const s = L[i], n = 5, W = F.W, u = (W - 60) / 4, X = j => 30 + (j - 1) * u, pas = k > 4 ? 40 : 48, h = k * pas + 62, T0 = tours(s), t = retourPerm(s), coul = ["s-courbe", "s-escalier", "s-tresse3"]; let g = "", p = suiteEnt(n);
    for (let e = 0; e < k; e++) for (let j = 1; j <= n; j++) { const x = X(j), y = 30 + e * pas, z = X(s[j - 1]), w = y + pas, o = T0.findIndex(c => c.includes(j)); g += `<path class="${coul[o % 3]}" d="M${x.toFixed(1)} ${y}C${x.toFixed(1)} ${y + pas * .55} ${z.toFixed(1)} ${w - pas * .55} ${z.toFixed(1)} ${w}"/>`; }
    for (let e = 0; e <= k; e++) { for (let j = 1; j <= n; j++) g += rond(X(j), 30 + e * pas, e === 0 || e === k ? 5 : 3, ""); }
    for (let e = 0; e < k; e++) p = compose(s, p); const q = suiteEnt(n).map(v => p.indexOf(v) + 1), id = estId(p);
    F.svg(h, g + suiteEnt(n).map(j => texteSvg(X(j), 12, j) + texteSvg(X(j), h - 14, q[j - 1])).join(""));
    F.tete(formule(T`\sigma^{${k}}=${id ? T`\mathrm{Id}` : texPerm(p)}`));
    F.phrase(T`Le fil parti de $j$ arrive à la place $\sigma^{${k}}(j)$. ${id ? (k ? T`Tout le monde est revenu : $\sigma^{${k}}=\mathrm{Id}$.` : T`$\sigma^0=\mathrm{Id}$ : rien n'a bougé. Augmente $k$.`) : T`Ici, $\sigma^{${t}}=\mathrm{Id}$ pour la première fois : les trajets ont pour longueur ${[...new Set(T0.map(c => c.length))].sort().map(c => `$${c}$`).join(" et ")}.`}`);
    F.alt(`Cinq fils numérotés de 1 à 5, permutés ${k} fois de suite. En bas, de gauche à droite : ${q.join(", ")}.`);
  };
};

/* 8.3 : aZ, bZ, leur intersection et leur somme, sur la même droite. */
FIGURES.sousgroupe = F => {
  let a = 6, b = 4;
  F.regle(v => formule(`a=${v}`), 1, 12, 1, a, v => { a = v; }); F.regle(v => formule(`b=${v}`), 1, 12, 1, b, v => { b = v; });
  return () => {
    const W = F.W, R = W < 480 ? 13 : 24, d = pgcd(a, b), m = ppcm(a, b), X = v => W / 2 + v * (W - 24) / (2 * R), S = [[a, `${a === 1 ? "" : a}\\mathbb{Z}`, "analyse", "garde"], [b, `${b === 1 ? "" : b}\\mathbb{Z}`, "analyse", "garde"], [m, T`${a}\mathbb{Z}\cap${b}\mathbb{Z}`, "algebre", "temoin"], [d, T`${a}\mathbb{Z}+${b}\mathbb{Z}`, "algebre", "temoin"]], H = 58, h = 4 * H + 6; let s = "";
    S.forEach(([n, , , c], l) => { const y = 40 + l * H; s += ligne(4, y, W - 4, y, "s-axe"); for (let v = -R; v <= R; v++) s += v % n === 0 ? rond(X(v), y, 6, c) : rond(X(v), y, 2, "pale"); });
    F.svg(h, s); S.forEach(([, t, c], l) => F.etiq(8, 19 + l * H, t, c)); S.forEach((_, l) => { if (l === 3) F.etiq(X(0), 40 + l * H + 17, "0", "encre2", "c"); });
    F.tete(formule(T`${a}\mathbb{Z}\cap${b}\mathbb{Z}=${m}\mathbb{Z}`) + `<span class="n">${formule(T`${a}\mathbb{Z}+${b}\mathbb{Z}=${d}\mathbb{Z}`)}</span>`);
    F.phrase(m % a === 0 && (a % b === 0 || b % a === 0) ? (a === b ? T`Les deux sous-groupes sont égaux.` : T`$${Math.max(a, b)}\mathbb{Z}\subset${Math.min(a, b)}\mathbb{Z}$, car $${Math.min(a, b)}\mid${Math.max(a, b)}$ : leur réunion est un sous-groupe, le plus grand des deux.`) : T`L'intersection est formée des multiples du PPCM, $${m}$. La somme contient $${a}$ et $${b}$, mais aussi leur PGCD, $${d}$. La réunion, elle, ne contient pas $${a}+${b}=${a + b}$ : ce n'est pas un sous-groupe.`);
    F.alt(`Quatre droites graduées : multiples de ${a}, multiples de ${b}, multiples communs (${m}), sommes (multiples de ${d}).`);
  };
};

/* 8.4 : la règle à calcul. Deux échelles logarithmiques ; ajouter des longueurs multiplie les nombres. */
FIGURES.glissiere = F => {
  let a = 20, b = 30;
  F.regle(v => formule(`a=${vir(v / 10, 1)}`), 10, 50, 1, a, v => { a = v; }); F.regle(v => formule(`b=${vir(v / 10, 1)}`), 10, 50, 1, b, v => { b = v; });
  return () => {
    const W = F.W, u = (W - 24) / Math.log10(30), X = v => 12 + u * Math.log10(v), dx = u * Math.log10(a / 10), h = 190, yb = 120, G = []; let s = "";
    for (let v = 10; v < 100; v += v < 50 ? 1 : 5) G.push(v / 10); for (let v = 10; v <= 30; v++) G.push(v);
    const gr = (y, sens, dec0, max) => { let t = ""; for (const v of G) { const x = X(v) + dec0; if (x > W - 6 || v > max) continue; const gd = Number.isInteger(v) && (v <= 10 || v % 5 === 0); t += ligne(x, y, x, y + sens * (gd ? 16 : 8), "s-axe"); if (gd && (v <= 5 || v === 10 || v === 7 || v === 20 || v === 30 || (W > 600 && v <= 15))) t += texteSvg(x, y + sens * 26, v); } return t; };
    s += `<rect class="s-case" x="6" y="${yb}" width="${W - 12}" height="44"/>` + `<rect class="s-case paye" x="${(6 + dx).toFixed(1)}" y="${yb - 44}" width="${Math.max(20, W - 12 - dx).toFixed(1)}" height="44"/>` + gr(yb, 1, 0, 30) + gr(yb, -1, dx, 30);
    const xa = X(a / 10), xp = X(a * b / 100); s += ligne(xp, yb - 58, xp, yb + 52, "s-seuil") + rond(xa, yb, 5, "garde") + ligne(12, 30, xa, 30, "s-lim") + ligne(xa, 30, xp, 30, "s-seuil") + ligne(12, 24, 12, 36, "s-lim") + ligne(xa, 24, xa, 36, "s-lim") + ligne(xp, 24, xp, 36, "s-seuil");
    F.svg(h, s); if (xa > 48) F.etiq((12 + xa) / 2, 12, T`\ln a`, "analyse", "c"); if (xp - xa > 36) F.etiq((xa + xp) / 2, 12, T`\ln b`, "algebre", "c");
    F.tete(formule(T`${vir(a / 10, 1)}\times${vir(b / 10, 1)}=${vir(a * b / 100)}`) + `<span class="n">${formule(T`\ln(ab)=\ln a+\ln b`)}</span>`);
    F.phrase(T`Chaque nombre $x$ est placé à une distance proportionnelle à $\ln x$. On fait glisser la règle du haut : son $1$ vient en face de $a$. En face de $b$, on lit $ab$ sur la règle du bas : on a ajouté des longueurs, et multiplié des nombres.`);
    F.alt(`Règle à calcul : le 1 de la règle du haut est en face de ${virg(a / 10, 1)} ; en face de ${virg(b / 10, 1)}, on lit ${virg(a * b / 100)}.`);
  };
};

/* 8.5 : deux fonctions non nulles dont le produit est la fonction nulle. */
FIGURES.produitnul = F => {
  let a = -10, b = 10;
  F.regle(v => formule(`a=${vir(v / 10, 1)}`), -20, 20, 5, a, v => { a = v; }); F.regle(v => formule(`b=${vir(v / 10, 1)}`), -20, 20, 5, b, v => { b = v; });
  return () => {
    const A = a / 10, B = b / 10, f = x => Math.max(A - x, 0), g = x => Math.max(x - B, 0), h1 = 190, h2 = 130, p = repereF(F, h1, -3, 3, -.4, 3.2), q = repereF(F, h2, -3, 3, -.35, 1.6, h1 + 8), nul = A <= B;
    F.svg(h1 + h2 + 8, p.def + q.def + p.axes() + p.courbe(f, "s-courbe") + p.courbe(g, "s-escalier") + q.axes() + q.courbe(x => f(x) * g(x), "s-produit"));
    p.nom(-2.5, Math.min(2.9, f(-2.5)), "f", "analyse", "d", 12, -10); p.nom(2.5, Math.min(2.9, g(2.5)), "g", "algebre", "g", -12, -10); q.nom(-2.9, 1.3, "fg", "encre", "d");
    F.tete(`<span style="color:var(--analyse)">${formule(T`f(x)=\max(a-x,0)`)}</span><span class="n">${formule(T`g(x)=\max(x-b,0)`)}</span>`);
    F.phrase(nul ? T`Pour chaque $x$, l'une des deux valeurs est nulle : $fg$ est la fonction nulle. Pourtant, ni $f$ ni $g$ n'est la fonction nulle. L'anneau des fonctions de $\mathbb{R}$ dans $\mathbb{R}$ n'est pas intègre.` : T`Entre $b$ et $a$, les deux fonctions sont strictement positives : leur produit n'est pas nul. Choisis $a\leqslant b$.`);
    F.alt(`Deux fonctions, nulles l'une après ${virg(A, 1)}, l'autre avant ${virg(B, 1)}. ${nul ? "Leur produit est nul partout." : "Leur produit n'est pas nul."}`);
  };
};

/* 8.6 : les entiers de Gauss, et ceux d'un même cercle. */
FIGURES.gaussien = F => {
  let N = 5; F.regle(v => formule(`N=${v}`), 1, 50, 1, N, v => { N = v; });
  return () => {
    const R = 7.6, c = Math.min(F.W, 380), h = c, u = c / 2 / R, cx = F.W / 2, X = a => cx + a * u, Y = b => h / 2 - b * u, L = []; let s = "";
    const K = Math.min(Math.floor(F.W / 2 / u), 14); for (let a = -K; a <= K; a++) for (let b = -7; b <= 7; b++) { if (a * a + b * b === N) L.push([a, b]); else s += rond(X(a), Y(b), 2.4, "pale"); }
    F.svg(h, ligne(4, Y(0), F.W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe") + s + `<circle class="s-lim" cx="${cx}" cy="${h / 2}" r="${(Math.sqrt(N) * u).toFixed(1)}"/>` + L.map(([a, b]) => rond(X(a), Y(b), 7, "temoin")).join(""));
    F.etiq(X(1) + 5, Y(0) + 13, "1", "encre2"); F.etiq(X(0) + 7, Y(1) - 10, "i", "encre2");
    const P = L.filter(([a, b]) => a >= b && b >= 0);
    F.tete(formule(`|z|^2=${N}`) + `<span class="n">${L.length} entier${L.length > 1 ? "s" : ""} de Gauss</span>`);
    F.phrase(N === 1 ? T`$1$, $-1$, $i$ et $-i$ : ce sont les seuls éléments inversibles de $\mathbb{Z}[i]$.` : L.length ? T`$${N}$ est une somme de deux carrés : $${P.map(([a, b]) => `${N}=${a}^2+${b}^2`).join(T`,\ `)}$. Les autres points s'obtiennent en multipliant par $i$ et en prenant le conjugué.` : T`Le cercle passe entre les points : $${N}$ n'est pas une somme de deux carrés.`);
    F.alt(`Points à coordonnées entières du plan complexe et cercle de rayon racine de ${N}, qui passe par ${L.length} d'entre eux.`);
  };
};
