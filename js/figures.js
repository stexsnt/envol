"use strict";
/* Figures à manipuler des fiches de cours. Chaque figure est dessinée à la largeur réelle de son cadre
   (redessinée si elle change), avec des étiquettes HTML : le texte garde une taille lisible sur téléphone. */

const virg = (x, k = 2) => x.toFixed(k).replace(".", ",").replace("-", "−");
const FIGURES = {};
function poserFigure(hote, nom) {
  const el = document.createElement("div"); el.className = "fig"; hote.appendChild(el);
  el.innerHTML = `<div class="fig-tete"></div><div class="fig-trace"><svg role="img"></svg><div class="etiqs" aria-hidden="true"></div></div><div class="fig-reglages"></div><p class="fig-phrase" aria-live="polite"></p>`;
  const q = s => el.querySelector(s), svg = q("svg"), etiqs = q(".etiqs");
  const F = {
    el, reglages: q(".fig-reglages"), W: 600,
    tete(h) { q(".fig-tete").innerHTML = h; }, phrase(t) { q(".fig-phrase").innerHTML = rendre(t); }, alt(t) { svg.setAttribute("aria-label", t); },
    svg(h, contenu) { svg.setAttribute("viewBox", `0 0 ${F.W} ${h}`); svg.setAttribute("height", h); svg.innerHTML = contenu; etiqs.innerHTML = ""; },
    /* cote : "d" (à droite du point), "g" (à gauche), "c" (centré) */
    etiq(x, y, latex, couleur, cote = "d") {
      const s = document.createElement("span"); s.className = "e"; s.innerHTML = formule(latex);
      s.style.cssText = `left:${x}px;top:${y}px;color:var(--${couleur || "encre"});transform:translate(${cote === "g" ? "-100%" : cote === "c" ? "-50%" : "0"},-50%)`;
      etiqs.appendChild(s);
    },
    choix(liste, actif, f) {
      const d = document.createElement("div"); d.className = "fig-choix"; d.setAttribute("role", "group");
      d.innerHTML = liste.map((t, i) => `<button type="button" class="btn mini" aria-pressed="${i === actif}">${rendre(t)}</button>`).join("");
      [...d.children].forEach((b, i) => { b.onclick = () => { [...d.children].forEach(x => x.setAttribute("aria-pressed", x === b)); f(i); F.maj(); }; });
      F.reglages.appendChild(d); return d;
    },
    regle(nomR, min, max, pas, val, f) {
      const l = document.createElement("label"); l.className = "fig-regle";
      l.innerHTML = `<span></span><input type="range" min="${min}" max="${max}" step="${pas}" value="${val}">`;
      const i = l.querySelector("input"), s = l.querySelector("span"), dire = () => { s.innerHTML = nomR(+i.value); };
      i.oninput = () => { dire(); f(+i.value); F.maj(); }; dire(); F.reglages.appendChild(l); return i;
    },
    boutons(liste) {
      const d = document.createElement("div"); d.className = "fig-choix";
      liste.forEach(([t, f]) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn mini"; b.textContent = t; b.onclick = () => { f(); F.maj(); }; d.appendChild(b); });
      F.reglages.appendChild(d); return d;
    },
    maj() {}
  };
  F.maj = FIGURES[nom](F);
  const redessiner = () => { const w = Math.round(q(".fig-trace").clientWidth); if (w && w !== F.W) { F.W = w; F.maj(); } };
  F.W = Math.round(q(".fig-trace").clientWidth) || 600; F.maj();
  if (typeof ResizeObserver !== "undefined") { const ro = new ResizeObserver(redessiner); ro.observe(q(".fig-trace")); }
  return F;
}
const rond = (x, y, r, c = "") => `<circle class="s-pt ${c}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const ligne = (x1, y1, x2, y2, c) => `<line class="${c}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;

/* 5.1 : dès qu'on descend sous la borne supérieure, un élément dépasse. X = { 1 − 1/n } */
FIGURES.borne = F => {
  let e = 30;                                                     // epsilon en centièmes : calculs exacts
  F.tete(formule(T`X=\left\{1-\frac1n,\ n\in\mathbb{N}^*\right\}`) + `<span class="n">${formule(T`M=\sup X=1`)}</span>`);
  F.regle(v => formule(T`\varepsilon=${virg(v / 100).replace(",", "{,}")}`), 3, 60, 1, e, v => { e = v; });
  return () => {
    const W = F.W, h = 150, y = 78, X = v => 14 + v * (W - 70), n = Math.floor(100 / e) + 1, x0 = X(1 - e / 100);
    let s = `<rect class="s-bande" x="${x0}" y="${y - 34}" width="${X(1) - x0}" height="68"/>` + ligne(4, y, W - 4, y, "s-axe") + ligne(x0, y - 34, x0, y + 34, "s-tiret") + ligne(X(1), y - 40, X(1), y + 40, "s-seuil");
    for (let k = 1; k <= 60; k++) if (k !== n) s += rond(X(1 - 1 / k), y, 4.5);
    s += rond(X(1 - 1 / n), y, 7.5, "temoin");
    F.svg(h, s);
    F.etiq(X(1) + 7, y - 32, "M", "algebre"); F.etiq(x0 - 6, y - 26, T`M-\varepsilon`, "analyse", "g"); F.etiq(X(0), y + 26, "0", "encre2", "c"); F.etiq(X(1 - 1 / n), y + 50, `x_{${n}}`, "algebre", "c");
    F.phrase(T`Avec $\varepsilon=${virg(e / 100).replace(",", "{,}")}$, l'élément $x_{${n}}=1-\frac{1}{${n}}$ dépasse $M-\varepsilon=${virg(1 - e / 100).replace(",", "{,}")}$ : ce nombre n'est donc pas un majorant.`);
    F.alt(`Les éléments de X sur un axe. Pour epsilon égal à ${virg(e / 100)}, l'élément de rang ${n} se trouve entre M moins epsilon et M.`);
  };
};

/* 5.2 : on donne epsilon, la suite répond par un rang N. */
FIGURES.epsilon = F => {
  let e = 60, i = 0;
  const S = [
    { t: T`2+\frac{3(-1)^n}{n}`, u: n => 2 + 3 * (n % 2 ? -1 : 1) / n },
    { t: T`2+\frac{4\sin(2n)}{n+1}`, u: n => 2 + 4 * Math.sin(2 * n) / (n + 1) },
    { t: T`2+\frac{3}{2}(-1)^n`, u: n => 2 + 1.5 * (n % 2 ? -1 : 1) }
  ];
  const rang = () => { if (i === 0) return Math.ceil(300 / e); let d = 0; for (let n = 1; n <= 4000; n++) if (Math.abs(S[i].u(n) - 2) > e / 100 + 1e-12) d = n; return d === 0 ? 1 : d > 3000 ? null : d + 1; };
  F.choix(["Elle alterne", "Elle hésite", "Elle diverge"], 0, k => { i = k; });
  F.regle(v => formule(T`\varepsilon=${virg(v / 100).replace(",", "{,}")}`), 15, 200, 5, e, v => { e = v; });
  return () => {
    const W = F.W, h = W < 480 ? 270 : 320, NB_T = W < 480 ? 24 : 34, X = n => 12 + (n - .5) * (W - 62) / NB_T, Y = v => 16 + (4.2 - v) * (h - 32) / 5.4;
    const N = rang(), a = Y(2 + e / 100), b = Y(2 - e / 100), fin = W - 48;
    F.tete(formule(`u_n=${S[i].t}`) + `<span style="color:var(--analyse)">${formule(T`\ell=2`)}</span><span class="n">${N === null ? "aucun rang ne convient" : formule(`N=${N}`)}</span>`);
    let s = `<rect class="s-bande" x="0" y="${a}" width="${fin}" height="${b - a}"/>` + ligne(0, a, fin, a, "s-tiret") + ligne(0, b, fin, b, "s-tiret") + ligne(0, Y(2), fin, Y(2), "s-lim");
    const xN = N === null || N > NB_T ? null : X(N) - (X(2) - X(1)) / 2; if (xN !== null) s += ligne(xN, 4, xN, h - 4, "s-seuil");
    for (let n = 1; n <= NB_T; n++) s += rond(X(n), Y(S[i].u(n)), 4.8, Math.abs(S[i].u(n) - 2) > e / 100 + 1e-12 ? "dehors" : "");
    F.svg(h, s);
    if (xN !== null) F.etiq(xN + 6, h - 14, "N", "algebre");
    F.etiq(fin + 5, Y(2), T`\ell`, "analyse"); if (b - a > 34) { F.etiq(fin + 2, a, T`\ell\!+\!\varepsilon`, "analyse"); F.etiq(fin + 2, b, T`\ell\!-\!\varepsilon`, "analyse"); }
    F.phrase(i === 2 ? (N === null ? T`La suite sort de la bande un terme sur deux, ou plus : aucun rang $N$ ne convient. Un seul $\varepsilon$ sans réponse suffit pour dire que la suite ne converge pas vers $2$.` : T`Avec une bande aussi large, tous les termes sont dedans. Mais il faut une réponse pour <strong>tout</strong> $\varepsilon$ : resserre la bande.`)
      : T`À partir du rang $${N}$, tous les termes sont dans la bande, et ils n'en sortent plus.${i === 1 ? " Avant, certains termes y entrent puis en ressortent : ce n'est pas le premier terme dans la bande qui compte." : ""}`);
    F.alt(`Nuage des termes de la suite. Pour epsilon égal à ${virg(e / 100)}, ${N === null ? "aucun rang ne convient." : "tous les termes sont dans la bande à partir du rang " + N + "."}`);
  };
};

/* 5.3 : dichotomie pour racine de 2. */
FIGURES.dichotomie = F => {
  let k = 3; const MAX = 12;
  const inter = [[1, 2]]; for (let j = 0; j < MAX; j++) { const [a, b] = inter[j], m = (a + b) / 2; inter.push(m * m <= 2 ? [m, b] : [a, m]); }
  const bt = F.boutons([["Étape suivante", () => { k = Math.min(MAX, k + 1); }], ["Recommencer", () => { k = 0; }]]);
  return () => {
    const W = F.W, vus = 7, d = Math.max(0, k - vus), pas = 30, h = 34 + pas * (vus + 1), X = v => 16 + (v - 1) * (W - 32), Y = j => 40 + (j - d) * pas;
    let s = ligne(X(Math.SQRT2), 22, X(Math.SQRT2), h - 4, "s-seuil");
    for (let j = d; j <= k; j++) { const [a, b] = inter[j]; if (j > d) { s += ligne(X(a), Y(j - 1), X(a), Y(j), "s-lien") + ligne(X(b), Y(j - 1), X(b), Y(j), "s-lien"); } s += ligne(X(a), Y(j), Math.max(X(b), X(a) + 1), Y(j), "s-seg" + (j === k ? " der" : "")); }
    F.svg(h, s); F.etiq(X(Math.SQRT2), 11, T`\sqrt{2}`, "algebre", "c"); if (!d) { F.etiq(X(1) - 4, 16, "1", "encre2"); F.etiq(X(2) + 4, 16, "2", "encre2", "g"); }
    const [a, b] = inter[k], p = Math.min(k, 6) || 1, tx = v => v.toFixed(Math.max(p, 1)).replace(/0+$/, "").replace(/\.$/, "").replace(".", "{,}"), eg = k <= 6 ? "=" : T`\approx`;
    F.tete(`${formule(`n=${k}`)}<span>${formule(`u_{${k}}${eg}${tx(a)}`)}</span><span>${formule(`v_{${k}}${eg}${tx(b)}`)}</span><span class="n">${formule(T`v_{${k}}-u_{${k}}=\frac{1}{${2 ** k}}`)}</span>`);
    F.phrase(k === 0 ? "On part de l'intervalle $[1\\,;\\,2]$, car $1^2\\leqslant2\\leqslant2^2$. Avance étape par étape." : T`La borne de gauche ne fait qu'avancer, celle de droite ne fait que reculer, et l'écart est divisé par $2$ à chaque étape.`);
    F.alt(`Intervalles emboîtés de la dichotomie, étape ${k} : entre ${virg(a, 6)} et ${virg(b, 6)}.`);
    bt.children[0].disabled = k >= MAX;
  };
};

/* 5.4 : choisir des termes d'une suite. u_n = (−1)^n (1 + 1/(n+1)) */
FIGURES.extraction = F => {
  let i = 1; const u = n => (n % 2 ? -1 : 1) * (1 + 1 / (n + 1));
  const C = [
    ["Tous", () => true, T`La suite $(u_n)$ a deux tendances à la fois : elle ne peut pas avoir de limite.`],
    ["$2n$", n => n % 2 === 0, T`La suite extraite $(u_{2n})$ converge vers $1$.`],
    ["$2n+1$", n => n % 2 === 1, T`La suite extraite $(u_{2n+1})$ converge vers $-1$. Avec $(u_{2n})$, cela prouve que $(u_n)$ diverge.`],
    ["$3n$", n => n % 3 === 0, T`Les rangs $3n$ sont tantôt pairs, tantôt impairs : cette suite extraite n'a pas de limite non plus.`],
    ["$n^2$", n => Number.isInteger(Math.sqrt(n)), T`$n^2$ a la même parité que $n$ : cette suite extraite alterne encore. Remarque l'écart entre les rangs gardés.`]
  ];
  F.tete(formule(T`u_n=(-1)^n\left(1+\frac{1}{n+1}\right)`)); F.choix(C.map(c => c[0]), i, k => { i = k; });
  return () => {
    const W = F.W, h = 250, NB_T = W < 480 ? 27 : 38, X = n => 14 + n * (W - 50) / (NB_T - 1), Y = v => h / 2 - v * (h / 2 - 14) / 2.05;
    let s = ligne(0, Y(0), W, Y(0), "s-axe") + ligne(0, Y(1), W - 30, Y(1), "s-tiret") + ligne(0, Y(-1), W - 30, Y(-1), "s-tiret");
    for (let n = 0; n < NB_T; n++) { const g = C[i][1](n); s += rond(X(n), Y(u(n)), g ? 5.6 : 4, g ? "garde" : "pale"); }
    F.svg(h, s); F.etiq(W - 24, Y(1), "1", "analyse"); F.etiq(W - 28, Y(-1), "-1", "analyse"); F.phrase(C[i][2]);
    F.alt("Termes de la suite, au-dessus et en dessous de zéro. Les termes gardés sont mis en couleur.");
  };
};

/* 5.5 : les trois cas d'une récurrence linéaire d'ordre 2. */
FIGURES.ordre2 = F => {
  let i = 2, m = 95;
  const C = [
    { t: "Deux racines réelles", f: (n, r) => r ** n + (r / 2) ** n, eq: T`u_n=\rho^n+\left(\frac{\rho}{2}\right)^n`, un: T`Avec $\rho=1$, la suite converge vers $1$.` },
    { t: "Racine double", f: (n, r) => (1 + .6 * n) * r ** n, eq: T`u_n=\left(1+\frac{3n}{5}\right)\rho^n`, un: T`Avec $\rho=1$, le facteur $1+\frac{3n}{5}$ reste seul : la suite tend vers $+\infty$.` },
    { t: "Racines complexes", f: (n, r) => 2 * r ** n * Math.cos(n * Math.PI / 6), eq: T`u_n=2\rho^n\cos\left(\frac{n\pi}{6}\right)`, un: T`Avec $\rho=1$, la suite est périodique : elle ne s'amortit pas et n'a pas de limite.` }
  ];
  F.choix(C.map(c => c.t), i, k => { i = k; });
  F.regle(v => formule(T`\rho=${virg(v / 100).replace(",", "{,}")}`), 70, 110, 1, m, v => { m = v; });
  return () => {
    const W = F.W, h = 250, NB_T = W < 480 ? 26 : 38, r = m / 100, v = Array.from({ length: NB_T }, (_, n) => C[i].f(n, r)), hi = Math.max(2, ...v), lo = Math.min(i === 2 ? -2 : 0, ...v);
    const X = n => 12 + n * (W - 24) / (NB_T - 1), Y = y => 14 + (hi - y) * (h - 28) / (hi - lo);
    F.svg(h, ligne(0, Y(0), W, Y(0), "s-axe") + `<path class="s-lien" d="M${v.map((y, n) => `${X(n).toFixed(1)} ${Y(y).toFixed(1)}`).join("L")}"/>` + v.map((y, n) => rond(X(n), Y(y), 4.8, "garde")).join(""));
    F.tete(formule(C[i].eq));
    F.phrase(m === 100 ? C[i].un : m < 100 ? T`$\rho<1$ : la suite tend vers $0$${i === 2 ? ", en oscillant." : i === 1 ? T`, même si le facteur $n$ la fait d'abord grandir quand $\rho$ est proche de $1$.` : "."}` : T`$\rho>1$ : ${i === 2 ? "les oscillations sont de plus en plus grandes." : T`la suite tend vers $+\infty$.`}`);
    F.alt(`${C[i].t}, module ${virg(r)} : premiers termes de la suite.`);
  };
};

/* 5.6 : l'escalier (ou la spirale). */
FIGURES.escalier = F => {
  let i = 0, k = 3, x0 = 0;
  const C = [
    { t: T`$\sqrt{2+x}$`, f: x => Math.sqrt(2 + x), max: 3.2, dep: 0, l: 2, dit: T`$f$ est croissante : la suite est monotone et converge vers $2$, d'un côté ou de l'autre.` },
    { t: T`$\frac{1}{1+x}$`, f: x => 1 / (1 + x), max: 1.4, dep: 1.3, l: (Math.sqrt(5) - 1) / 2, dit: T`$f$ est décroissante : la suite tourne autour du point fixe. $(u_{2n})$ et $(u_{2n+1})$ s'en approchent chacune de son côté.` },
    { t: "$x^2$", f: x => x * x, max: 1.5, dep: .9, l: null, dit: "" }
  ];
  x0 = C[0].dep;
  const pose = F.choix(C.map(c => c.t), 0, j => { i = j; k = 3; x0 = C[j].dep; reg.value = 100 * x0 / C[j].max; reg.dispatchEvent(new Event("input")); }); pose.setAttribute("aria-label", "Choix de la fonction f");
  const reg = F.regle(v => formule(T`u_0=${virg(v * C[i].max / 100).replace(",", "{,}")}`), 0, 100, 1, 0, v => { x0 = v * C[i].max / 100; });
  F.boutons([["Terme suivant", () => { k = Math.min(30, k + 1); }], ["Recommencer", () => { k = 0; }]]);
  return () => {
    const c = C[i], T0 = Math.min(F.W, 430), dx = (F.W - T0) / 2, h = T0 * .86, X = v => dx + 14 + v * (T0 - 40) / c.max, Y = v => h - 30 - v * (h - 44) / c.max;
    let d = "", s = ligne(X(0), Y(0), X(c.max), Y(0), "s-axe") + ligne(X(0), Y(0), X(0), Y(c.max), "s-axe") + ligne(X(0), Y(0), X(c.max), Y(c.max), "s-tiret");
    for (let j = 0; j <= 120; j++) { const x = c.max * j / 120, y = c.f(x); if (y > c.max) break; d += `${j ? "L" : "M"}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; }
    s += `<path class="s-courbe" d="${d}"/>`;
    let x = x0, p = `M${X(x)} ${Y(0)}`, sorti = false; const t = [x];
    for (let j = 0; j < k; j++) { const y = c.f(x); if (y > c.max) { sorti = true; p += `L${X(x).toFixed(1)} ${Y(c.max).toFixed(1)}`; break; } p += `L${X(x).toFixed(1)} ${Y(y).toFixed(1)}L${X(y).toFixed(1)} ${Y(y).toFixed(1)}`; x = y; t.push(x); }
    s += `<path class="s-escalier" d="${p}"/>` + rond(X(x0), Y(0), 5.5, "dehors") + (t.length > 1 ? rond(X(x), Y(x), 5.5, "dehors") : "");
    F.svg(h, s); F.etiq(X(x0), Y(0) + 18, "u_0", "algebre", "c"); F.etiq(X(c.max * .84) - 12, Y(c.max * .84) - 6, "y=x", "analyse", "g");
    const nb = t.length - 1; F.tete(formule(`u_{n+1}=${["\\sqrt{2+u_n}", "\\frac{1}{1+u_n}", "u_n^2"][i]}`) + `<span class="n">${sorti ? "hors du cadre" : formule(T`u_{${nb}}\approx${virg(x, 3).replace(",", "{,}")}`)}</span>`);
    F.phrase(i === 2 ? (x0 < .9999 ? T`En partant de $u_0<1$, la suite décroît vers $0$. Et si tu pars au-dessus de $1$ ?` : x0 > 1.0001 ? T`En partant de $u_0>1$, la suite croît et tend vers $+\infty$ : les points fixes $0$ et $1$ existent, mais aucun n'est la limite.` : T`$u_0=1$ est un point fixe : la suite est constante.`) : c.dit);
    F.alt(`Courbe de la fonction, droite y égale x et construction des ${nb} premiers termes à partir de ${virg(x0)}.`);
  };
};
