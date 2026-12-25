"use strict";
/* Figures à manipuler du chapitre 7. Même cadre que js/figures.js (poserFigure). */
const texteSvg = (x, y, t, c = "") => `<text class="svg-t ${c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${t}</text>`;
const avecMoins = n => String(n).replace("-", "−");

/* 7.1 : la division euclidienne, y compris pour un entier négatif. */
FIGURES.division = F => {
  let a = -17, b = 5;
  F.regle(v => formule(`a=${v}`), -40, 40, 1, a, v => { a = v; }); F.regle(v => formule(`b=${v}`), 2, 12, 1, b, v => { b = v; });
  return () => {
    const W = F.W, h = 150, y = 84, r = modu(a, b), q = (a - r) / b, x0 = b * q - 1.4 * b, x1 = b * q + 2.4 * b, X = v => 10 + (v - x0) * (W - 20) / (x1 - x0); let s = ligne(4, y, W - 4, y, "s-axe");
    for (let k = Math.ceil(x0); k <= x1; k++) s += k % b === 0 ? ligne(X(k), y - 14, X(k), y + 14, "s-lim") : ligne(X(k), y - 5, X(k), y + 5, "s-axe");
    if (r) s += ligne(X(b * q), y - 30, X(a), y - 30, "s-seuil") + `<path class="s-seuil" d="M${X(a) - 7} ${y - 35}L${X(a)} ${y - 30}L${X(a) - 7} ${y - 25}"/>`;
    F.svg(h, s + rond(X(a), y, 7.5, "temoin"));
    for (let k = q - 1; k <= q + 2; k++) if (X(k * b) < W - 14 && X(k * b) > 14) F.etiq(X(k * b), y + 28, String(k * b), "analyse", "c");
    if (r) F.etiq((X(b * q) + X(a)) / 2, y - 48, `r=${r}`, "algebre", "c");
    F.tete(formule(T`${a}=${b}\times${pn(q)}+${r}`) + `<span class="n">${formule(T`q=${q},\ r=${r}`)}</span>`);
    F.phrase(r === 0 ? T`Le reste est nul : $${b}$ divise $${a}$.` : a < 0 ? T`On part du multiple de $${b}$ situé juste <strong>avant</strong> $${a}$, donc plus petit : $${b * q}$. Le reste se compte toujours vers la droite.` : T`$${a}$ est entre $${b * q}$ et $${b * (q + 1)}$. Le reste est ce qui dépasse $${b * q}$, et il est inférieur à $${b}$. Essaie avec $a$ négatif.`);
    F.alt(`Droite graduée avec les multiples de ${b}. ${avecMoins(a)} est ${r ? `à ${r} après` : "égal à"} ${avecMoins(b * q)}.`);
  };
};

/* 7.2 : l'algorithme d'Euclide, vu comme un pavage par des carrés. */
FIGURES.euclide = F => {
  let i = 0, n = 1; const L = [[30, 18], [34, 21], [35, 15], [29, 12]];
  F.choix(L.map(([a, b]) => T`$${a}\times${b}$`), 0, k => { i = k; n = 1; if (reg) { reg.max = euclide(...L[i]).length; reg.value = 1; reg.dispatchEvent(new Event("input")); } });
  const reg = F.regle(v => formule(T`\text{étapes : }${v}`), 0, euclide(...L[0]).length, 1, n, v => { n = v; });
  return () => {
    const [a, b] = L[i], E = euclide(a, b), u = Math.min((F.W - 12) / a, 300 / b), h = b * u + 12, ox = (F.W - a * u) / 2; let x = 0, y = 0, s = "", c = true;
    for (let k = 0; k < n; k++) { const [, B, q] = E[k]; for (let j = 0; j < q; j++) { s += `<rect class="s-case ${k === n - 1 ? "sel" : "paye"}" x="${(ox + x * u).toFixed(1)}" y="${(6 + y * u).toFixed(1)}" width="${(B * u).toFixed(1)}" height="${(B * u).toFixed(1)}"/>`; if (B * u > 34) s += texteSvg(ox + (x + B / 2) * u, 6 + (y + B / 2) * u, B, k === n - 1 ? "sel" : ""); if (c) x += B; else y += B; } c = !c; }
    F.svg(h, s + `<rect class="s-cercle" x="${ox.toFixed(1)}" y="6" width="${(a * u).toFixed(1)}" height="${(b * u).toFixed(1)}"/>`);
    const e = n ? E[n - 1] : null, g = pgcd(a, b);
    F.tete(formule(e ? T`${e[0]}=${e[1]}\times${e[2]}+${e[3]}` : T`${a}\wedge${b}=\,?`) + `<span class="n">${formule(e && !e[3] ? T`${a}\wedge${b}=${g}` : e ? T`\text{reste }${e[3]}` : T`${a}\text{ sur }${b}`)}</span>`);
    F.phrase(!e ? T`Dans ce rectangle, on place les plus grands carrés possible. Avance d'une étape.` : e[3] ? T`On place $${e[2]}$ carré${e[2] > 1 ? "s" : ""} de côté $${e[1]}$. Il reste un rectangle de $${e[1]}$ sur $${e[3]}$, qu'on traite de la même façon.` : T`Les derniers carrés, de côté $${g}$, remplissent tout : ${g > 1 ? T`$${g}$ est le PGCD, et le côté des plus grands carreaux qui paveraient tout le rectangle.` : T`le PGCD est $1$, les deux nombres sont premiers entre eux.`}`);
    F.alt(`Rectangle de ${a} sur ${b}, rempli de carrés de plus en plus petits. ${n} étape${n > 1 ? "s" : ""} de l'algorithme d'Euclide.`);
  };
};

/* 7.3 : le crible d'Ératosthène jusqu'à 120. */
FIGURES.crible = F => {
  let n = 0; const P = [2, 3, 5, 7];
  F.regle(v => v ? formule(T`\text{on barre les multiples de }${P.slice(0, v).join(",\\ ")}`) : "on n'a rien barré", 0, 4, 1, n, v => { n = v; });
  return () => {
    const col = F.W < 480 ? 10 : 15, lig = 120 / col, c = Math.min(46, (F.W - 4) / col), ch = Math.min(c, 34), ox = (F.W - col * c) / 2; let s = "", reste = 0;
    for (let k = 1; k <= 120; k++) {
      const x = ox + ((k - 1) % col) * c, y = 2 + Math.floor((k - 1) / col) * ch, par = P.slice(0, n).find(p => k % p === 0 && k > p), cr = P.indexOf(k) >= 0 && P.indexOf(k) < n, fini = n === 4 && k > 1 && !par; if (k > 1 && !par) reste++;
      s += `<rect class="s-case ${par ? "" : fini || cr ? "sel" : k === 1 ? "" : "paye"}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(c - 2).toFixed(1)}" height="${(ch - 2).toFixed(1)}"/>` + texteSvg(x + c / 2 - 1, y + ch / 2 - 1, k, fini || cr ? "sel" : "") + (par ? ligne(x + 5, y + ch - 7, x + c - 7, y + 5, P.indexOf(par) === n - 1 ? "s-seuil" : "s-axe") : "");
    }
    F.svg(lig * ch + 4, s);
    F.tete(formule(T`2\leqslant n\leqslant120`) + `<span class="n">${reste} nombres non barrés</span>`);
    F.phrase(n === 0 ? T`On part de tous les entiers à partir de $2$. À chaque étape, le premier nombre non barré est premier : on barre ses autres multiples.` : n < 4 ? T`Le premier nouveau nombre barré par $${P[n - 1]}$ est ${n === 1 ? T`$4=2^2$` : T`$${P[n - 1]}^2=${P[n - 1] ** 2}$ : les multiples plus petits l'étaient déjà`}.` : T`Le suivant serait $11$, mais $11^2=121$ dépasse la grille : c'est fini. Les $30$ nombres qui restent sont premiers.`);
    F.alt(`Grille des entiers de 1 à 120. ${n ? `Les multiples de ${P.slice(0, n).join(", ")} sont barrés.` : "Aucun n'est barré."} Il reste ${reste} nombres.`);
  };
};

/* 7.4 : les points entiers d'une droite ax + by = c. */
FIGURES.reseau = F => {
  let i = 0, c = 1; const L = [[3, 5], [4, 6], [3, 7]];
  F.choix(L.map(([a, b]) => T`$${a}x+${b}y=c$`), 0, k => { i = k; }); F.regle(v => formule(`c=${v}`), 0, 24, 1, c, v => { c = v; });
  return () => {
    const [a, b] = L[i], g = pgcd(a, b), R = F.W < 480 ? 9 : 13, u = (F.W - 20) / (2 * R), V = 6, h = 2 * V * u + 16, X = x => F.W / 2 + x * u, Y = y => h / 2 - y * u, S = []; let s = "";
    for (let x = -R; x <= R; x++) for (let y = -V; y <= V; y++) { const ok = a * x + b * y === c; if (ok) S.push([x, y]); else s += rond(X(x), Y(y), 2, "pale"); }
    const y = x => (c - a * x) / b, xa = Math.max(-R - .3, (c - b * (V + .3)) / a), xb = Math.min(R + .3, (c + b * (V + .3)) / a);
    F.svg(h, s + ligne(4, Y(0), F.W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe") + ligne(X(xa), Y(y(xa)), X(xb), Y(y(xb)), "s-courbe") + S.map(([p, q]) => rond(X(p), Y(q), 7, p >= 0 && q >= 0 ? "temoin" : "garde")).join(""));
    F.tete(formule(T`${a}x+${b}y=${c}`) + `<span class="n">${formule(T`${a}\wedge${b}=${g}`)}</span>`);
    const nat = []; for (let x = 0; a * x <= c; x++) if ((c - a * x) % b === 0) nat.push(x);
    F.phrase(c % g ? T`$${g}$ divise $${a}x+${b}y$ mais pas $${c}$ : la droite passe entre les points, elle n'en touche aucun.` : T`D'un point entier au suivant, on avance de $${b / g}$ et on descend de $${a / g}$. ${nat.length ? T`${nat.length > 1 ? `$${nat.length}$ solutions ont` : "Une solution a"} ses deux coordonnées positives ou nulles (en rouge).`.replace("ont ses", "ont leurs") : T`Aucune solution n'a ses deux coordonnées positives ou nulles.`}`);
    F.alt(`Points à coordonnées entières et droite ${a}x + ${b}y = ${c}. ${S.length ? `Elle passe par ${S.length} points entiers du cadre.` : "Elle ne passe par aucun point entier."}`);
  };
};

/* 7.5 : les entiers 2^i × 3^j rangés dans un tableau ; PGCD et PPCM sont deux coins. */
FIGURES.diviseurs = F => {
  let i = 0, x = 4, y = 1; const B = [[2, 3], [1, 2], [3, 0]], tx = (p, q) => 2 ** p * 3 ** q;
  F.choix(B.map(([p, q]) => T`$b=${tx(p, q)}$`), 0, k => { i = k; }); F.regle(v => formule(T`v_2(a)=${v}`), 0, 5, 1, x, v => { x = v; }); F.regle(v => formule(T`v_3(a)=${v}`), 0, 4, 1, y, v => { y = v; });
  return () => {
    const [p, q] = B[i], W = F.W, c = Math.min(86, (W - 46) / 6), ch = 44, ox = (W - 40 - 6 * c) / 2 + 40, h = 5 * ch + 34, X = k => ox + k * c, Y = k => 4 + (4 - k) * ch, cadre = (m, n, cl) => `<rect class="${cl}" style="fill:none;stroke-width:3.5" x="${(X(0) - 1).toFixed(1)}" y="${(Y(n) - 1).toFixed(1)}" width="${((m + 1) * c).toFixed(1)}" height="${((n + 1) * ch).toFixed(1)}"/>`; let s = "";
    for (let k = 0; k < 6; k++) for (let l = 0; l < 5; l++) { const g = k === Math.min(p, x) && l === Math.min(q, y), m = k === Math.max(p, x) && l === Math.max(q, y); s += `<rect class="s-case ${g || m ? "sel" : k <= p && l <= q && k <= x && l <= y ? "paye" : ""}" x="${X(k).toFixed(1)}" y="${Y(l)}" width="${(c - 2).toFixed(1)}" height="${ch - 2}"/>` + texteSvg(X(k) + c / 2 - 1, Y(l) + ch / 2 - 1, tx(k, l), g || m ? "sel" : ""); }
    F.svg(h, s + cadre(p, q, "s-lim") + cadre(x, y, "s-seuil"));
    for (let k = 0; k < 6; k++) F.etiq(X(k) + c / 2, 5 * ch + 18, `2^${k}`, "encre2", "c"); for (let l = 0; l < 5; l++) F.etiq(ox - 8, Y(l) + ch / 2, `3^${l}`, "encre2", "g");
    const a = tx(x, y), b = tx(p, q), g = pgcd(a, b);
    F.tete(`<span style="color:var(--algebre)">${formule(T`a=${a}`)}</span><span class="n">${formule(T`a\wedge b=${g},\ a\vee b=${a * b / g}`)}</span>`);
    F.phrase(T`Dans chaque cadre, les diviseurs de $a$ (rouge) et de $b$ (bleu). ${a % b === 0 && b % a === 0 ? T`Ici $a=b$.` : a % b === 0 ? T`Le cadre de $b$ est dans celui de $a$ : $b\mid a$.` : b % a === 0 ? T`Le cadre de $a$ est dans celui de $b$ : $a\mid b$.` : T`Leur partie commune donne les diviseurs communs, et son coin en haut à droite est $a\wedge b$. L'autre case dorée est $a\vee b$.`}`);
    F.alt(`Tableau des entiers 2 puissance i fois 3 puissance j. a = ${a}, b = ${b}, leur PGCD est ${g} et leur PPCM ${a * b / g}.`);
  };
};

/* Cadran modulo n : positions des n points, étiquettes comprises. */
function cadran(F, n, R) { const cx = F.W / 2, cy = R + 30, P = k => [cx + R * Math.sin(2 * Math.PI * k / n), cy - R * Math.cos(2 * Math.PI * k / n)], N = k => [cx + (R + 17) * Math.sin(2 * Math.PI * k / n), cy - (R + 17) * Math.cos(2 * Math.PI * k / n)]; return { P, h: 2 * R + 60, fond: `<circle class="s-lien" cx="${cx}" cy="${cy}" r="${R}"/>`, noms: Array.from({ length: n }, (_, k) => texteSvg(...N(k), k)).join("") }; }
const versFin = ([x, y], [z, t], cl, r = 9) => { const d = Math.hypot(z - x, t - y); if (d < 1) return ""; const u = (z - x) / d, v = (t - y) / d, a = z - u * r, b = t - v * r; return ligne(x, y, a, b, cl) + `<path class="${cl}" d="M${(a - 9 * u + 5 * v).toFixed(1)} ${(b - 9 * v - 5 * u).toFixed(1)}L${a.toFixed(1)} ${b.toFixed(1)}L${(a - 9 * u - 5 * v).toFixed(1)} ${(b - 9 * v + 5 * u).toFixed(1)}"/>`; };

/* 7.6 : les puissances de a sur un cadran modulo n. */
FIGURES.horloge = F => {
  let a = 2, n = 7, k = 3;
  F.regle(v => formule(`n=${v}`), 3, 19, 1, n, v => { n = v; }); F.regle(v => formule(`a=${v}`), 2, 10, 1, a, v => { a = v; }); F.regle(v => formule(`k=${v}`), 0, 20, 1, k, v => { k = v; });
  return () => {
    const C = cadran(F, n, Math.min(130, F.W / 2 - 34)), L = [1 % n]; for (let j = 0; j < k; j++) L.push(L[j] * a % n); const vus = new Set(L), v = L[k];
    let s = C.fond; const tr = new Set(); for (let j = 0; j < k; j++) { const cle = L[j] + "-" + L[j + 1]; if (!tr.has(cle) && j < k - 1) { tr.add(cle); s += versFin(C.P(L[j]), C.P(L[j + 1]), "s-lim"); } } if (k) s += versFin(C.P(L[k - 1]), C.P(v), "s-seuil", 11);
    for (let j = 0; j < n; j++) s += rond(...C.P(j), j === v ? 8 : 5, j === v ? "temoin" : vus.has(j) ? "garde" : "pale");
    F.svg(C.h, s + C.noms);
    const T0 = []; let x = 1 % n; while (!T0.includes(x)) { T0.push(x); x = x * a % n; } const deb = T0.indexOf(x), per = T0.length - deb;
    F.tete(formule(T`${a}^{${k}}\equiv${v}\ [${n}]`) + `<span class="n">${formule(T`${a}\wedge${n}=${pgcd(a, n)}`)}</span>`);
    F.phrase(deb === 0 ? (per === 1 ? T`$${a}\equiv1\ [${n}]$ : toutes les puissances de $${a}$ sont congrues à $1$.` : T`$${a}^{${per}}\equiv1\ [${n}]$ : les puissances tournent en boucle, tous les $${per}$ rangs. Pour connaître $${a}^k$, il suffit du reste de $k$ dans la division par $${per}$.`) : per === 1 ? T`Ici $${a}$ et $${n}$ ne sont pas premiers entre eux : les puissances ne reviennent jamais à $1$, elles se bloquent sur $${x}$.` : T`Ici $${a}$ et $${n}$ ne sont pas premiers entre eux : les puissances finissent par tourner en boucle, tous les $${per}$ rangs, mais sans jamais revenir à $1$.`);
    F.alt(`Cadran des restes modulo ${n}. Les puissances de ${a} jusqu'à l'exposant ${k} passent par ${[...vus].join(", ")} ; la dernière est congrue à ${v}.`);
  };
};

/* 7.7 : multiplier par a modulo n, est-ce mélanger les restes ou en perdre ? */
FIGURES.cordes = F => {
  let a = 3, n = 10;
  F.regle(v => formule(`n=${v}`), 5, 24, 1, n, v => { n = v; }); F.regle(v => formule(`a=${v}`), 1, 23, 1, a, v => { a = v; });
  return () => {
    const C = cadran(F, n, Math.min(135, F.W / 2 - 34)), im = new Set(Array.from({ length: n }, (_, x) => a * x % n)), g = pgcd(a, n), u = invMod(a, n);
    let s = C.fond; for (let x = 0; x < n; x++) if (a * x % n !== x) s += versFin(C.P(x), C.P(a * x % n), g === 1 && a * x % n === 1 ? "s-seuil" : "s-lim", 8);
    for (let x = 0; x < n; x++) s += rond(...C.P(x), im.has(x) ? 5.5 : 4.5, g === 1 && x === 1 ? "temoin" : im.has(x) ? "garde" : "pale");
    F.svg(C.h, s + C.noms);
    F.tete(formule(T`x\longmapsto ${a}x\ [${n}]`) + `<span class="n">${formule(T`${a}\wedge${n}=${g}`)}</span>`);
    F.phrase(g === 1 ? (u === 1 ? T`$${a}\equiv1\ [${n}]$ : multiplier par $${a}$ ne déplace rien.` : T`Chaque reste est atteint une seule fois, donc $1$ aussi : la flèche rouge part de $${u}$, et $${a}\times${u}\equiv1\ [${n}]$. $${u}$ est un inverse de $${a}$.`) : T`Seuls les multiples de $${g}$ sont atteints. $1$ ne l'est pas : $${a}$ n'a pas d'inverse modulo $${n}$.`);
    F.alt(`Cadran des restes modulo ${n}, avec une flèche de chaque reste x vers ${a}x. ${g === 1 ? `Tous les restes sont atteints ; l'inverse de ${a} est ${u}.` : `Seuls ${im.size} restes sont atteints.`}`);
  };
};
