"use strict";
/* Figures à manipuler du chapitre 31. Même cadre que js/figures.js (poserFigure). Réutilise texteSvg (figures-arithmetique.js), boite15 (figures-denombrement.js),
   cad14 (figures-integration.js), deux29 et pan29 (figures-parametre.js), et, des exercices, puisMod, diviseursDe, modu, facto. */
const rose31 = (F, h, n) => { const R = h / 2 - 20, cx = F.W / 2, cy = h / 2; return { R, cx, cy, p: (k, r = R) => { const t = 2 * Math.PI * k / n - Math.PI / 2; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }, cercle: `<circle class="s-lien15" style="fill:none" cx="${cx}" cy="${cy}" r="${R}"/>` }; };
const trace31 = (P, c) => `<path class="${c}" style="fill:none" d="${P.map((q, i) => (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1)).join("")}"/>`;
const ordre31 = (a, n) => { let x = modu(a, n), k = 1; while (x !== 1 % n) { x = x * a % n; k++; } return k; };
const pasto31 = (x, y, t, c, r = 11) => ["s-case", ...(c ? [c === "garde" ? "s-plan-f" : "s-plan-g"] : [])].map(k => `<circle class="${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`).join("") + texteSvg(x, y + .5, t, c ? "tete" : "");

/* 31.1 : le sous-groupe de Z² engendré par deux vecteurs. */
FIGURES.reseaufig = F => {
  const L = [[[2, 1], [1, 3]], [[2, 0], [1, 1]], [[2, 1], [1, 1]], [[1, 2], [2, 4]]]; let i = 0, k = 1, l = 1; const cv = v => `(${v[0]},${v[1]})`; F.choix(L.map(x => `$${cv(x[0])}$ et $${cv(x[1])}$`), 0, v => { i = v; }); F.regle(v => formule(`k=${v}`), -3, 3, 1, k, v => { k = v; }); F.regle(v => formule(`l=${v}`), -3, 3, 1, l, v => { l = v; });
  return () => {
    const [u, v] = L[i], h = 260, e = 26, X = x => F.W / 2 + x * e, Y = y => h / 2 - y * e, nx = Math.floor((F.W / 2 - 6) / e), ny = 4, d = u[0] * v[1] - u[1] * v[0], dans = (x, y) => d ? (x * v[1] - y * v[0]) % d === 0 && (u[0] * y - u[1] * x) % d === 0 : y === 2 * x; let s = ""; for (let x = -nx; x <= nx; x++) for (let y = -ny; y <= ny; y++) s += rond(X(x), Y(y), dans(x, y) ? 6 : 2.2, dans(x, y) ? "dehors" : "");
    const w = [k * u[0] + l * v[0], k * u[1] + l * v[1]], a = [k * u[0], k * u[1]], hors = Math.abs(w[0]) > nx || Math.abs(w[1]) > ny; F.svg(h, `<defs><clipPath id="res31"><rect x="0" y="0" width="${F.W}" height="${h}"/></clipPath></defs><g clip-path="url(#res31)">` + ligne(4, Y(0), F.W - 4, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe") + s + trace31([[X(0), Y(0)], [X(a[0]), Y(a[1])], [X(w[0]), Y(w[1])]], "s-courbe") + rond(X(w[0]), Y(w[1]), 8, "temoin") + "</g>");
    F.tete(formule(`k${cv(u)}+l${cv(v)}=${cv(w)}`)); F.phrase(T`En rose, le sous-groupe de $\mathbb{Z}^2$ engendré par $${cv(u)}$ et $${cv(v)}$. ${Math.abs(d) === 1 ? T`Il contient tous les points : ces deux vecteurs engendrent $\mathbb{Z}^2$.` : d ? T`Il contient environ un point sur $${Math.abs(d)}$ : les autres sont hors d'atteinte, quels que soient $k$ et $l$.` : T`Les deux vecteurs sont sur une même droite. $${cv(u)}$ suffit : le sous-groupe est monogène.`}${hors ? " Le point choisi sort du cadre." : ""}`); F.alt(`Réseau engendré par ${cv(u)} et ${cv(v)}. Point obtenu : ${cv(w)}.`);
  };
};

/* 31.2 : avancer de k en k sur un cercle à n points. */
FIGURES.horlogefig = F => {
  let n = 12, k = 5; F.regle(v => formule(`n=${v}`), 3, 16, 1, n, v => { n = v; }); F.regle(v => formule(`k=${v}`), 1, 15, 1, k, v => { k = v; });
  return () => {
    const h = 260, C = rose31(F, h, n), d = pgcd(k, n), m = n / d, vus = Array.from({ length: m }, (_, i) => i * k % n); let s = C.cercle + trace31([...vus, 0].map(a => C.p(a)), "s-courbe"); for (let a = 0; a < n; a++) { const [x, y] = C.p(a); s += pasto31(x, y, String(a), vus.includes(a) ? "dehors" : ""); }
    F.svg(h, s); F.tete(formule(T`${k}\wedge ${n}=${d}`) + n16(formule(T`\frac{${n}}{${d}}=${m}`))); F.phrase(T`On part de $\overline0$ et on ajoute $\overline{${k}}$ jusqu'au retour. ${m === 1 ? T`$\overline{${k}}=\overline0$ : on ne bouge pas.` : d === 1 ? T`On visite les $${n}$ points : $\overline{${k}}$ engendre $\mathbb{Z}/${n}\mathbb{Z}$.` : T`On ne visite que $${m}$ points, les multiples de $${d}$ : $\langle\overline{${k}}\rangle=\langle\overline{${d}}\rangle$.`}`); F.alt(`Cercle à ${n} points. En avançant de ${k} en ${k}, on visite ${vus.slice().sort((a, b) => a - b).join(", ")}.`);
  };
};

/* 31.3 : un sous-groupe pour chaque diviseur. */
FIGURES.sousgroupesfig = F => {
  const L = [12, 18, 20, 7]; let i = 0, j = 3; F.choix(L.map(n => `$n=${n}$`), 0, v => { i = v; }); F.regle(v => { const D = diviseursDe(L[i]); return formule(`d=${D[Math.min(v, D.length) - 1]}`); }, 1, 6, 1, j, v => { j = v; });
  return () => {
    const n = L[i], D = diviseursDe(n), d = D[Math.min(j, D.length) - 1], m = n / d, h = 260, C = rose31(F, h, n), H = Array.from({ length: d }, (_, k) => k * m), G = H.filter(a => pgcd(a / m, d) === 1 || d === 1); let s = C.cercle + (d > 1 ? trace31([...H, 0].map(a => C.p(a)), "s-escalier") : ""); for (let a = 0; a < n; a++) { const [x, y] = C.p(a); s += pasto31(x, y, String(a), G.includes(a) ? "garde" : H.includes(a) ? "dehors" : "", n > 16 ? 10 : 11); }
    F.svg(h, s); F.tete(formule(T`H_{${d}}=\langle\overline{${m === n ? 0 : m}}\rangle`)); F.phrase(T`$${n}$ a $${D.length}$ diviseurs : $${D.join(T`,\ `)}$. $\mathbb{Z}/${n}\mathbb{Z}$ a donc $${D.length}$ sous-groupes. En couleur, celui qui a $${d}$ élément${d > 1 ? "s" : ""}. ${d > 1 ? T`En bleu, ses générateurs : $${G.join(T`,\ `)}$.` : T`Il est réduit à $\overline0$.`}`); F.alt(`Sous-groupe à ${d} éléments de Z/${n}Z : ${H.join(", ")}. Générateurs : ${G.join(", ")}.`);
  };
};

/* 31.4 : les puissances de a modulo p. */
FIGURES.ordrefig = F => {
  const L = [7, 11, 13, 17]; let i = 2, a = 3; F.choix(L.map(p => `$p=${p}$`), 2, v => { i = v; }); F.regle(v => formule(`a=${Math.min(v, L[i] - 1)}`), 1, 16, 1, a, v => { a = v; });
  return () => {
    const p = L[i], b = Math.min(a, p - 1), d = ordre31(b, p), P = Array.from({ length: d }, (_, k) => puisMod(b, k, p)), h = 260, C = rose31(F, h, p - 1); let s = C.cercle + trace31([...P, 1].map(x => C.p(x - 1)), "s-courbe"); for (let x = 1; x < p; x++) { const [u, v] = C.p(x - 1); s += pasto31(u, v, String(x), x === 1 ? "garde" : P.includes(x) ? "dehors" : ""); }
    F.svg(h, s); F.tete(`<span>ordre de ${formule(String(b))} : ${formule(String(d))}</span>` + n16(formule(`${p - 1}=${d}\\times ${(p - 1) / d}`))); F.phrase(T`Les puissances de $${b}$ modulo $${p}$ : $${P.slice(0, 8).join(T`,\ `)}${d > 8 ? T`,\ \ldots` : ""}$, puis on revient à $1$. ${d === p - 1 ? T`On passe par tous les éléments non nuls : $${b}$ est un générateur.` : d === 1 ? "On ne quitte pas le neutre." : T`On en visite $${d}$ sur $${p - 1}$, et $${d}$ divise $${p - 1}$.`} Essaie toutes les valeurs de $a$ : l'ordre divise toujours $${p - 1}$.`); F.alt(`Puissances de ${b} modulo ${p} : ${P.join(", ")}. L'ordre est ${d}.`);
  };
};

/* 31.5 : les idéaux de Z qui contiennent NZ. */
FIGURES.ideauxfig = F => {
  const L = [12, 30, 36]; let i = 0, a = 3, b = 4; const D = () => diviseursDe(L[i]), q = v => { const d = D(); return d[Math.min(v, d.length) - 1]; }; F.choix(L.map(n => T`idéaux qui contiennent $${n}\mathbb{Z}$`), 0, v => { i = v; }); F.regle(v => formule(`a=${q(v)}`), 1, 9, 1, a, v => { a = v; }); F.regle(v => formule(`b=${q(v)}`), 1, 9, 1, b, v => { b = v; });
  return () => {
    const N = L[i], d = D(), x = q(a), y = q(b), g = pgcd(x, y), m = ppcm(x, y), rg = k => facto(k).reduce((s, [, e]) => s + e, 0), T0 = rg(N), h = 80 + 52 * T0, pos = {}; for (let r = 0; r <= T0; r++) { const l = d.filter(k => rg(k) === r); l.forEach((k, j) => { pos[k] = [F.W / 2 + (j - (l.length - 1) / 2) * Math.min(104, (F.W - 70) / Math.max(1, l.length - 1)), 26 + 52 * r]; }); }
    let s = ""; d.forEach(k => d.forEach(l => { if (l > k && l % k === 0 && rg(l) === rg(k) + 1) s += ligne(...pos[k], ...pos[l], "s-lien15"); })); d.forEach(k => { const c = k === x || k === y ? "s-plan-g" : k === g || k === m ? "s-plan-f" : "s-case"; s += boite15(pos[k][0] - 24, pos[k][1] - 14, 48, 28, "s-case", 8) + (c === "s-case" ? "" : boite15(pos[k][0] - 24, pos[k][1] - 14, 48, 28, c, 8)); });
    F.svg(h - 28, s); d.forEach(k => F.etiq(pos[k][0], pos[k][1], k === 1 ? T`\mathbb{Z}` : T`${k}\mathbb{Z}`, "", "c")); F.tete(formule(T`${x}\mathbb{Z}+${y}\mathbb{Z}=${g === 1 ? "" : g}\mathbb{Z}`) + n16(formule(T`${x}\mathbb{Z}\cap ${y}\mathbb{Z}=${m === 1 ? "" : m}\mathbb{Z}`)));
    F.phrase(T`Un trait relie un idéal à un idéal plus grand, placé au-dessus. En rose, $${x === 1 ? "" : x}\mathbb{Z}$ et $${y === 1 ? "" : y}\mathbb{Z}$. ${x % y === 0 || y % x === 0 ? T`L'un contient l'autre : la somme est le plus grand, l'intersection est le plus petit.` : T`En bleu, au-dessus, le plus petit idéal qui contient les deux : leur somme. En dessous, le plus grand qui est contenu dans les deux : leur intersection.`}`); F.alt(`Idéaux de Z contenant ${N}Z. La somme de ${x}Z et ${y}Z est ${g}Z, leur intersection est ${m}Z.`);
  };
};

/* 31.6 : la table de multiplication de Z/nZ. */
FIGURES.tablefig = F => {
  let n = 6, a = 2; F.regle(v => formule(`n=${v}`), 2, 12, 1, n, v => { n = v; }); F.regle(v => `ligne de ${formule(String(Math.min(v, n - 1)))}`, 0, 11, 1, a, v => { a = v; });
  return () => {
    const k = Math.min(a, n - 1), c = Math.min(38, (F.W - 8) / (n + 1)), ch = Math.min(30, c), ox = (F.W - (n + 1) * c) / 2; let s = ""; for (let i = -1; i < n; i++) for (let j = -1; j < n; j++) { if (i < 0 && j < 0) continue; const x = ox + (j + 1) * c, y = 4 + (i + 1) * ch, v = i * j % n, t = i < 0 || j < 0; s += t ? texteSvg(x + c / 2, y + ch / 2, String(i < 0 ? j : i), i === k ? "tete" : "") : `<rect class="${v === 0 ? "s-plan-g" : v === 1 ? "s-plan-f" : "s-case"}" x="${(x + 1).toFixed(1)}" y="${(y + 1).toFixed(1)}" width="${(c - 2).toFixed(1)}" height="${(ch - 2).toFixed(1)}"/>` + texteSvg(x + c / 2, y + ch / 2, String(v)); }
    s += `<rect class="s-escalier" style="fill:none" x="${(ox + 1).toFixed(1)}" y="${(4 + (k + 1) * ch).toFixed(1)}" width="${((n + 1) * c - 2).toFixed(1)}" height="${ch.toFixed(1)}" rx="5"/>`; F.svg((n + 1) * ch + 10, s); const inv = Array.from({ length: n }, (_, x) => x).filter(x => pgcd(x, n) === 1), u = inv.find(x => x * k % n === 1 % n), z = Array.from({ length: n }, (_, x) => x).filter(x => x && x * k % n === 0);
    F.tete(`<span>${inv.length > 1 ? "Inversibles :" : "Inversible :"} ${formule(inv.join(T`,\ `))}</span>`); F.phrase(T`En rose, les zéros ; en bleu, les $1$. ${k === 0 ? T`La ligne de $0$ est nulle.` : pgcd(k, n) === 1 ? T`$${k}$ est inversible, et son inverse est $${u}$. Sa ligne contient chaque élément une seule fois.` : T`$${k}$ est un diviseur de zéro : $${k}\times${z[0]}=0$. Sa ligne ne contient jamais $1$.`} ${facto(n).length === 1 && facto(n)[0][1] === 1 ? T`$${n}$ est premier : à part $0$, toutes les lignes sont comme cela. C'est un corps.`.replace("à part $0$, toutes les lignes sont comme cela", "tous les éléments non nuls sont inversibles") : T`$${n}$ n'est pas premier : ce n'est pas un corps.`}`); F.alt(`Table de multiplication de Z/${n}Z. Éléments inversibles : ${inv.join(", ")}.`);
  };
};

/* 31.7 : ranger les entiers dans un tableau à m lignes et n colonnes. */
FIGURES.chinoisfig = F => {
  const L = [[3, 5], [4, 5], [4, 6], [3, 6]]; let i = 0, a = 8; F.choix(L.map(([m, n]) => `$m=${m}$, $n=${n}$`), 0, v => { i = v; }); F.regle(v => formule(`a=${v}`), 0, 40, 1, a, v => { a = v; });
  return () => {
    const [m, n] = L[i], M = ppcm(m, n), c = Math.min(54, (F.W - 40) / n), ch = 40, ox = (F.W - n * c) / 2 + 12; let s = ""; const v = {}; for (let k = 0; k <= Math.min(a, M - 1); k++) v[k % m + ";" + k % n] = k; for (let r = 0; r < m; r++) for (let q = 0; q < n; q++) { const k = v[r + ";" + q], ici = r === a % m && q === a % n; s += boite15(ox + q * c + 1, 24 + r * ch, c - 2, ch - 2, ici ? "s-plan-g" : k !== undefined ? "s-plan-f" : "s-case", 5) + (k !== undefined ? texteSvg(ox + q * c + c / 2, 24 + r * ch + ch / 2 - 1, String(ici ? a : k)) : ""); } for (let r = 0; r < m; r++) s += texteSvg(ox - 14, 24 + r * ch + ch / 2, String(r), "tete"); for (let q = 0; q < n; q++) s += texteSvg(ox + q * c + c / 2, 11, String(q), "tete");
    F.svg(30 + m * ch, s); F.tete(formule(T`${a}\longmapsto(${a % m}\ ;\ ${a % n})`)); F.phrase(T`En ligne, le reste par $${m}$ ; en colonne, le reste par $${n}$. ${a >= M ? T`$${a}$ retombe sur la case de $${a % M}$.` : ""} ${M === m * n ? T`$${m}\wedge ${n}=1$ : les $${M}$ premiers nombres, de $0$ à $${M - 1}$, remplissent les $${M}$ cases, une fois chacune.` : T`$${m}\wedge ${n}=${pgcd(m, n)}$ : on revient au départ au bout de $${M}$ nombres seulement. $${m * n - M}$ cases restent vides pour toujours : ce sont les systèmes sans solution.`}`); F.alt(`Tableau à ${m} lignes et ${n} colonnes. Le nombre ${a} est à la ligne ${a % m}, colonne ${a % n}.`);
  };
};

/* 31.8 : le nuage des points (n, φ(n)). */
FIGURES.eulerfig = F => {
  let n = 12; const phi = k => facto(k).reduce((r, [p]) => r / p * (p - 1), k); F.regle(v => formule(`n=${v}`), 1, 100, 1, n, v => { n = v; });
  return () => {
    const h = 260, C = cad14(F, h, 0, 101, 0, 100, 30, 8, 22, 8); let s = ligne(C.X(0), C.Y(0), C.X(101), C.Y(0), "s-axe") + ligne(C.X(0), C.Y(0), C.X(0), C.Y(100), "s-axe") + [[1, 1], [1 / 2, 1], [4 / 15, 1]].map(([p]) => ligne(C.X(0), C.Y(0), C.X(100), C.Y(100 * p), "s-lien15")).join(""); for (let k = 1; k <= 100; k++) s += rond(C.X(k), C.Y(phi(k)), 2.6, phi(k) === k - 1 ? "garde" : ""); const f = phi(n); s += ligne(C.X(n), C.Y(0), C.X(n), C.Y(f), "s-tiret") + rond(C.X(n), C.Y(f), 6, "temoin");
    F.svg(h, s); [50, 100].forEach(k => { F.etiq(C.X(k) - (k === 100 ? 6 : 0), h - 9, String(k), "encre2", "c"); F.etiq(26, C.Y(k) + (k === 100 ? 4 : 0), String(k), "encre2", "g"); }); const P = facto(n); F.tete(formule(T`\varphi(${n})=${f}`) + (n > 1 ? n16(formule(`${n}=${P.map(([p, k]) => k === 1 ? p : `${p}^${k}`).join(T`\times `)}`)) : "")); F.phrase(T`Un point pour chaque entier $n$ de $1$ à $100$ : en abscisse $n$, en ordonnée $\varphi(n)$. En bleu, les nombres premiers. ${n === 1 ? T`$\varphi(1)=1$.` : f === n - 1 ? T`$${n}$ est premier : $\varphi(${n})=${n}-1$.` : T`Ici, $\varphi(${n})=${n}${P.map(([p]) => T`\times\frac{${p - 1}}{${p}}`).join("")}$.`} ${n % 2 === 0 ? T`$n$ est pair : $\varphi(n)\leqslant\frac n2$, sous la deuxième droite.` : ""}`); F.alt(`Nuage des points de coordonnées n et phi de n. Pour n égal à ${n}, phi vaut ${f}.`);
  };
};

/* 31.9 : les combinaisons uA + vB. */
FIGURES.faisceaufig = F => {
  const L = [{ n: "Une racine commune", A: [2, -3, 1], B: [-1, 0, 1], a: "(X-1)(X-2)", b: "(X-1)(X+1)", r: 1 }, { n: "Aucune racine commune", A: [-1, 0, 1], B: [-4, 0, 1], a: "X^2-1", b: "X^2-4", r: null }]; let i = 0, u = 1, v = 1; F.choix(L.map(l => l.n), 0, k => { i = k; }); F.regle(k => formule(`U=${k}`), -3, 3, 1, u, k => { u = k; }); F.regle(k => formule(`V=${k}`), -3, 3, 1, v, k => { v = k; });
  return () => {
    const l = L[i], h = 250, R = pan29(10, F.W - 20, h, -3.2, 3.4, -5, 6), f = p => x => p.reduceRight((s, c) => s * x + c, 0), P = l.A.map((c, k) => u * c + v * l.B[k]); let s = ""; for (let a = 0; a <= 2; a++) for (let b = -2; b <= 2; b++) if ((a || b > 0) && pgcd(a, b) === 1) for (const e of [1, -1]) s += R.courbe(f(l.A.map((c, k) => e * (a * c + b * l.B[k]))), "s-lien15", -3.2, 3.4, 60); F.svg(h, R.dans(s + R.courbe(f(P), "s-courbe")) + R.axes() + (l.r ? rond(R.X(l.r), R.Y(0), 6, "dehors") : ""));
    F.tete(formule(`UA+VB=${pT(pNet(P)) || "0"}`)); F.phrase(T`$A=${l.a}$ et $B=${l.b}$. En gris, d'autres combinaisons. ${l.r ? T`Toutes les courbes passent par le point rose : $1$ est racine de $A$ et de $B$, donc de $AU+BV$. L'idéal est formé des multiples de $X-1$. Avec $U=1$ et $V=-1$, on trouve $-3(X-1)$.` : T`Aucun point n'est commun à toutes les courbes. Avec $U=1$ et $V=-1$, on trouve la constante $3$ : l'idéal contient $1$, donc tous les polynômes.`}`); F.alt(`Courbe de ${u} fois A plus ${v} fois B. ${l.r ? "Elle passe par le point d'abscisse 1 de l'axe." : ""}`);
  };
};

/* 31.10 : multiplier par x + yM. */
FIGURES.algebrefig = F => {
  let i = 0, x = 4, y = 2; const L = [{ n: T`$\varepsilon=-1$`, e: -1, M: [[0, -1], [1, 0]] }, { n: T`$\varepsilon=0$`, e: 0, M: [[0, 1], [0, 0]] }, { n: T`$\varepsilon=1$`, e: 1, M: [[0, 1], [1, 0]] }]; F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`x=${vir(v / 4, 2)}`), -8, 8, 1, x, v => { x = v; }); F.regle(v => formule(`y=${vir(v / 4, 2)}`), -8, 8, 1, y, v => { y = v; });
  return () => {
    const l = L[i], a = x / 4, b = y / 4, h = 260, u = 34, X = p => F.W / 2 + p * u, Y = p => h / 2 - p * u, g = p => [a * p[0] + b * (l.M[0][0] * p[0] + l.M[0][1] * p[1]), a * p[1] + b * (l.M[1][0] * p[0] + l.M[1][1] * p[1])], Q = [[0, 0], [1, 0], [1, 1], [0, 1]], pt = L2 => L2.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" "), d = a * a - l.e * b * b;
    F.svg(h, ligne(6, Y(0), F.W - 6, Y(0), "s-axe") + ligne(X(0), 4, X(0), h - 4, "s-axe") + `<polygon class="s-case" points="${pt(Q)}"/><polygon class="s-plan-f" points="${pt(Q.map(g))}"/>` + rond(X(g([1, 0])[0]), Y(g([1, 0])[1]), 5.5, "dehors") + rond(X(g([0, 1])[0]), Y(g([0, 1])[1]), 5.5, "garde")); F.tete(formule(T`\det(xI_2+yM)=x^2${l.e < 0 ? "+y^2" : l.e ? "-y^2" : ""}=${vir(d, 3)}`));
    F.phrase(T`Le carré clair devient la figure bleue ; en rose et en bleu, les images de $(1,0)$ et de $(0,1)$. ${l.e < 0 ? T`$M$ est un quart de tour : multiplier par $xI_2+yM$, c'est multiplier par le complexe $x+iy$. Le carré reste un carré.` : l.e === 0 ? T`$M^2=0$ : le carré est penché, puis agrandi. $yM$ n'est jamais inversible.` : T`$M$ est une symétrie : le carré s'étire le long d'une diagonale.`} ${Math.abs(d) < 1e-9 ? T`Ici, le déterminant est nul : la figure est aplatie, l'élément n'est pas inversible.` : ""}`); F.alt(`Image d'un carré par x I + y M, avec x = ${virg(a, 2)} et y = ${virg(b, 2)}. Déterminant : ${virg(d, 2)}.`);
  };
};

/* Problème : les restes successifs de 1 divisé par n, et les chiffres. */
FIGURES.periodefig = F => {
  const L = [7, 13, 17, 21]; let i = 0, k = 3; F.choix(L.map(n => T`$\frac{1}{${n}}$`), 0, v => { i = v; }); F.regle(v => `étape ${formule(String(Math.min(v, ordre31(10, L[i]))))}`, 1, 16, 1, k, v => { k = v; });
  return () => {
    const n = L[i], l = ordre31(10, n), h = 270, C = rose31(F, h, n - 1), R = Array.from({ length: l + 1 }, (_, j) => puisMod(10, j, n)), c = R.slice(0, l).map(r => Math.floor(10 * r / n)), m = Math.min(k, l), r = R[m - 1]; let s = C.cercle + trace31(R.map(x => C.p(x - 1)), "s-lien15") + trace31([C.p(R[m - 1] - 1), C.p(R[m] - 1)], "s-escalier"); for (let x = 1; x < n; x++) { const [u, v] = C.p(x - 1); s += pasto31(u, v, String(x), x === r ? "dehors" : R.includes(x) ? "garde" : "", n > 17 ? 10 : 11); }
    F.svg(h, s); F.tete(formule(T`10\times${r}=${n}\times\mathbf{${c[m - 1]}}+${R[m]}`)); F.phrase(T`On pose la division de $1$ par $${n}$. À l'étape $${m}$, le reste est $${r}$ ; le chiffre suivant est $${c[m - 1]}$, et le nouveau reste est $${R[m]}$. Chiffres : $0{,}${c.slice(0, m).join("")}${m < l ? T`\ldots$` : "$, puis les mêmes."} ${m === l ? T`Le reste $1$ est revenu : tout recommence. La période a $${l}$ chiffres.` : ""} ${l === n - 1 ? "Tous les restes sont visités." : T`Seuls $${l}$ restes sur $${n - 1}$ sont visités.`}`); F.alt(`Restes successifs de la division de 1 par ${n} : ${R.join(", ")}. Période : ${c.join("")}.`);
  };
};
