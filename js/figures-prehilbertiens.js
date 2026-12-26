"use strict";
/* Figures à manipuler du chapitre 17. Même cadre que js/figures.js (poserFigure). Réutilise planEv, vue3, axes3, axes3s, carre3, nb1, vN
   (figures-espaces.js), cad14, integ14 (figures-integration.js), vir, versFin (figures-techniques.js), eg16, n16 (figures-probabilites.js). */
const rad17 = a => a * Math.PI / 180, pol17 = (r, a) => [r * Math.cos(a), r * Math.sin(a)], deg17 = v => formule(v + T`^\circ`), zero17 = v => (Math.abs(v) < 1e-9 ? 0 : v);
/* Le petit carré de l'angle droit, au point P, entre les directions u et v (en pixels, axes de l'écran). */
const droit17 = (P, u, v, c = 9) => { const n = w => { const k = Math.hypot(...w) || 1; return w.map(x => x * c / k); }, a = n(u), b = n(v); return ligne(P[0] + a[0], P[1] + a[1], P[0] + a[0] + b[0], P[1] + a[1] + b[1], "s-axe") + ligne(P[0] + b[0], P[1] + b[1], P[0] + a[0] + b[0], P[1] + a[1] + b[1], "s-axe"); };

/* 17.1 : le signe de <x,y>, pour trois produits scalaires. */
FIGURES.pscalfig = F => {
  let i = 0, t = 60; const x = [2, 1], L = [{ n: "Canonique", g: [1, 0, 1], t: "xx'+yy'" }, { n: "$xx'+4yy'$", g: [1, 0, 4], t: "xx'+4yy'" }, { n: "$xx'-yy'$", g: [1, 0, -1], t: "xx'-yy'" }];
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => `direction de ${formule("v")} : ${deg17(v)}`, 0, 360, 5, t, v => { t = v; });
  return () => {
    const h = 270, R = planEv(F, h, Math.min((F.W - 16) / 7, 44)), O = R.pt([0, 0]), g = L[i].g, w = [g[0] * x[0], g[2] * x[1]], y = pol17(2.4, rad17(t)), p = (a, b) => g[0] * a[0] * b[0] + g[2] * a[1] * b[1], v = zero17(p(x, y)), d = [-w[1], w[0]], pres = Math.abs(v) < .12, m = 40 / Math.hypot(...d);
    const c = [[d[0] * m, d[1] * m], [-d[0] * m, -d[1] * m], [-d[0] * m + w[0] * m, -d[1] * m + w[1] * m], [d[0] * m + w[0] * m, d[1] * m + w[1] * m]].map(q => R.pt(q).map(z => z.toFixed(1)).join(" "));
    F.svg(h, R.dans("cad-pscal", `<path class="s-bande" d="M${c.join("L")}Z"/>` + R.axes() + R.droite(d, "s-tiret") + versFin(O, R.pt(x), "s-courbe", 0) + versFin(O, R.pt(y), "s-escalier", 0)));
    F.etiq(R.X(x[0]) + 6, R.Y(x[1]) - 10, "u", "analyse"); F.etiq(R.X(y[0] * 1.14), R.Y(y[1] * 1.14), "v", "algebre", "c");
    F.tete(formule(T`\langle u,v\rangle${eg16(v, 2)}`) + n16(formule(T`\langle v,v\rangle${eg16(zero17(p(y, y)), 2)}`)));
    F.phrase((pres ? T`$v$ est sur la droite en pointillé, ou tout près : là, $\langle u,v\rangle=0$. ` : v > 0 ? T`$v$ est dans la zone colorée : $\langle u,v\rangle>0$. ` : T`$v$ est hors de la zone colorée : $\langle u,v\rangle<0$. `) + [T`Ici, $u=(2,1)$ et la droite en pointillé lui est perpendiculaire.`, T`C'est un autre produit scalaire, et la droite n'est plus la même : « $\langle u,v\rangle=0$ » dépend du produit scalaire choisi.`, T`Ce n'est <strong>pas</strong> un produit scalaire : ${p(y, y) < -1e-9 ? T`ici, $\langle v,v\rangle$ est négatif` : T`fais tourner $v$, et $\langle v,v\rangle$ finit par devenir négatif`}.`][i]);
    F.alt(`Deux vecteurs u et v, pour ${["le produit scalaire canonique", "le produit scalaire xx' + 4yy'", "l'application xx' − yy'"][i]}. Le nombre obtenu est ${virg(v)}.`);
  };
};

/* 17.2 : le trinôme ||tx + y||² reste au-dessus de l'axe. */
FIGURES.csfig = F => {
  let a = 60, t = 12; F.regle(v => `angle de ${formule("x")} et ${formule("y")} : ${deg17(v)}`, 0, 180, 5, a, v => { a = v; }); F.regle(v => formule(`t=${vir(v / 10, 1)}`), -35, 35, 1, t, v => { t = v; });
  return () => {
    const h = 306, H = 118, T0 = t / 10, y = pol17(2, rad17(a)), u = Math.min((F.W - 20) / 11.5, 38), X = v => F.W / 2 + v * u, Y = v => H - 14 - v * u, z = [y[0] + T0, y[1]], f = s => s * s + 4 * Math.cos(rad17(a)) * s + 4, m = zero17(4 * Math.sin(rad17(a)) ** 2), k = 160, PX = s => F.W / 2 + s * Math.min((F.W - 20) / 8, 62), PY = v => h - 22 - v * (k - 26) / 16; let d = "";
    for (let j = -40; j <= 40; j++) { const s = j / 10; d += (j > -40 ? "L" : "M") + PX(s).toFixed(1) + " " + PY(f(s)).toFixed(1); }
    F.svg(h, `<defs><clipPath id="cad-cs"><rect x="0" y="${H + 14}" width="${F.W}" height="${h - H - 14}"/></clipPath></defs>` + ligne(4, Y(y[1]), F.W - 4, Y(y[1]), "s-tiret") + versFin([X(0), Y(0)], [X(1), Y(0)], "s-courbe", 0) + versFin([X(0), Y(0)], [X(y[0]), Y(y[1])], "s-courbe", 0) + (Math.hypot(...z) > .12 ? versFin([X(0), Y(0)], [X(z[0]), Y(z[1])], "s-escalier", 0) : "") + rond(X(0), Y(0), 3)
      + ligne(4, PY(0), F.W - 4, PY(0), "s-axe") + ligne(PX(0), H + 18, PX(0), h - 4, "s-axe") + `<g clip-path="url(#cad-cs)"><path class="s-courbe" fill="none" d="${d}"/></g>` + (f(T0) < 16 ? rond(PX(T0), PY(f(T0)), 6, "temoin") : ""));
    F.etiq(X(1) + 5, Y(0) + (a < 25 ? 8 : 4), "x", "analyse"); if (y[1] > .5) F.etiq(X(y[0]), Y(y[1]) - 13, "y", "analyse", "c"); F.etiq(PX(4) - 2, PY(0) + 12, "t", "encre2", "g");
    F.tete(formule(T`\|tx+y\|^2${eg16(zero17(f(T0)), 2)}`) + n16(formule(T`\text{minimum }${eg16(m, 2)}`)));
    F.phrase(T`En haut, $tx+y$ en rose ; en bas, le carré de sa norme en fonction de $t$. Une norme au carré n'est jamais négative : la parabole ne traverse pas l'axe, donc le discriminant est négatif ou nul. ` + (m < 1e-9 ? T`Ici, $x$ et $y$ sont colinéaires : la parabole touche l'axe, et l'inégalité de Cauchy-Schwarz est une égalité.` : T`Pour qu'elle touche l'axe, il faut que $tx+y$ puisse être nul : règle l'angle.`));
    F.alt(`Parabole du trinôme de t, pour un angle de ${a} degrés. Son minimum est ${virg(m)}${m < 1e-9 ? " : elle touche l'axe" : ", au-dessus de l'axe"}.`);
  };
};

/* 17.3 : le produit de deux cosinus, et ses aires qui se compensent. */
FIGURES.orthofig = F => {
  let p = 1, q = 2; F.regle(v => formule(`p=${v}`), 0, 6, 1, p, v => { p = v; }); F.regle(v => formule(`q=${v}`), 0, 6, 1, q, v => { q = v; });
  return () => {
    const h = 250, f = (k, x) => Math.cos(k * Math.PI * x), g = x => f(p, x) * f(q, x), h1 = 100, X = x => 14 + x * (F.W - 28), Ya = y => 50 - 38 * y, Yb = y => h1 + 74 - 62 * y, n = 480; let c1 = "", c2 = "", c3 = "", ap = `M${X(0)} ${Yb(0)}`, am = ap;
    for (let k = 0; k <= n; k++) { const x = k / n, s = k ? "L" : "M", v = g(x); c1 += s + X(x).toFixed(1) + " " + Ya(f(p, x)).toFixed(1); c2 += s + X(x).toFixed(1) + " " + Ya(f(q, x)).toFixed(1); c3 += s + X(x).toFixed(1) + " " + Yb(v).toFixed(1); ap += `L${X(x).toFixed(1)} ${Yb(Math.max(v, 0)).toFixed(1)}`; am += `L${X(x).toFixed(1)} ${Yb(Math.min(v, 0)).toFixed(1)}`; }
    const fin = `L${X(1)} ${Yb(0)}Z`, I = p !== q ? 0 : p ? .5 : 1;
    F.svg(h, `<path class="s-plan-f" d="${ap}${fin}"/><path class="s-plan-g" d="${am}${fin}"/>` + ligne(4, Ya(0), F.W - 4, Ya(0), "s-axe") + ligne(4, Yb(0), F.W - 4, Yb(0), "s-axe") + `<path class="s-courbe" fill="none" d="${c1}"/>` + `<path class="s-escalier" fill="none" d="${c2}"/>` + `<path class="s-lim" fill="none" d="${c3}"/>`);
    F.tete(formule(T`\langle f_p,f_q\rangle=${I === .5 ? T`\frac{1}{2}` : I}`) + n16(formule(T`f_k(t)=\cos(k\pi t)`)));
    F.phrase(T`En haut, $f_{${p}}$ en bleu et $f_{${q}}$ en rose. En bas, leur produit : son intégrale sur $[0\,;\,1]$ est le produit scalaire. ` + (p === q ? T`Le produit d'une fonction avec elle-même est un carré : toute l'aire est au-dessus de l'axe, et c'est $\|f_{${p}}\|^2$.` : T`L'aire bleue et l'aire rose se compensent exactement : ces deux fonctions sont orthogonales.`));
    F.alt(`Courbes des fonctions cosinus de ${p} pi t et cosinus de ${q} pi t, et de leur produit. L'intégrale du produit est ${virg(I, 1)}.`);
  };
};

/* 17.4 : l'algorithme, étape par étape, pour deux vecteurs. */
FIGURES.gsfig = F => {
  let k = 0, a = 55; const b = rad17(15), e1 = pol17(2.8, b); F.regle(v => `étape ${v} sur 4`, 0, 4, 1, k, v => { k = v; }); F.regle(v => `angle de ${formule("e_1")} et ${formule("e_2")} : ${deg17(v)}`, 0, 165, 5, a, v => { a = v; });
  return () => {
    const h = 280, R = planEv(F, h, Math.min((F.W - 16) / 7.4, 50), 0, 1), O = R.pt([0, 0]), f1 = pol17(1, b), e2 = pol17(2.6, b + rad17(a)), l = zero17(2.6 * Math.cos(rad17(a))), r = f1.map(x => x * l), g = [e2[0] - r[0], e2[1] - r[1]], ng = zero17(2.6 * Math.sin(rad17(a))), f2 = g.map(x => x / (ng || 1)), stop = ng < 1e-9, E = stop ? Math.min(k, 3) : k; let s = R.axes();
    const V = (p, c) => versFin(O, R.pt(p), c, 0);
    if (E > 0) s += R.droite(f1, "s-tiret"); if (E > 2 && !stop) s += R.droite(f2, "s-tiret");
    s += V(e2, E > 3 ? "s-lien" : "s-courbe") + V(e1, E > 0 ? "s-lien" : "s-courbe");
    if (E === 2 && Math.abs(l) > .08) s += V(r, "s-escalier"); if (E === 3 && !stop) s += ligne(...R.pt(e2), ...R.pt(g), "s-tiret") + (Math.abs(l) > .08 ? ligne(...R.pt(r), ...R.pt(e2), "s-tiret") : "") + V(g, "s-escalier"); if (E > 0 && E !== 2) s += V(f1, "s-escalier"); if (E === 4) s += V(f2, "s-escalier") + droit17(O, [f1[0], -f1[1]], [f2[0], -f2[1]]);
    F.svg(h, R.dans("cad-gs", s));
    const N = (p, t, c, d = 13) => { const m = Math.hypot(...p) || 1; F.etiq(R.X(p[0]) + d * p[0] / m, R.Y(p[1]) - d * p[1] / m, t, c, "c"); };
    if (E !== 4) N(e2, "e_2", "analyse"); if (E === 0) N(e1, "e_1", "analyse"); if (E === 1 || E > 2 && !stop) F.etiq(R.X(f1[0]) + 3, R.Y(f1[1]) + 14, "f_1", "algebre", "c"); if (E === 3 && !stop) N(g, "g_2", "algebre", 17); if (E === 4) N(f2, "f_2", "algebre");
    F.tete(formule([T`(e_1,e_2)\text{ libre ?}`, T`f_1=\frac{e_1}{\|e_1\|}`, T`\langle e_2,f_1\rangle${eg16(l, 2)}`, T`g_2=e_2-\langle e_2,f_1\rangle f_1`, T`f_2=\frac{g_2}{\|g_2\|}`][E]));
    F.phrase(stop && k > 2 ? T`$e_2$ est colinéaire à $e_1$ : une fois sa part retirée, il ne reste rien. $g_2=0$, et l'algorithme s'arrête. Il faut partir d'une famille libre.` : [T`Le départ : deux vecteurs qui ne sont ni unitaires ni orthogonaux, en général. Avance étape par étape.`, T`On divise $e_1$ par sa norme : même direction, même sens, longueur $1$.`, T`En rose, la part de $e_2$ dirigée selon $f_1$ : c'est elle qui empêche $e_2$ d'être orthogonal à $f_1$.${Math.abs(l) < 1e-9 ? " Ici, elle est nulle : il n'y a rien à retirer." : ""}`, T`On retire cette part. Il reste $g_2$, orthogonal à $f_1$. Le vecteur $e_2$ a glissé parallèlement à $f_1$ : le plan engendré n'a pas changé.`, T`On divise $g_2$ par sa norme. $(f_1,f_2)$ est une famille orthonormée, et $\mathrm{Vect}(f_1,f_2)=\mathrm{Vect}(e_1,e_2)$.`][E]);
    F.alt(`Algorithme de Gram-Schmidt pour deux vecteurs faisant un angle de ${a} degrés, étape ${k} sur 4.`);
  };
};

/* 17.5 : les coordonnées changent avec la base, pas la somme de leurs carrés. */
FIGURES.bonfig = F => {
  let a = 20; const x = [3, 2]; F.regle(v => `la base tourne de ${deg17(v)}`, 0, 360, 5, a, v => { a = v; });
  return () => {
    const h = 300, R = planEv(F, h, Math.min((F.W - 16) / 8.4, 38)), O = R.pt([0, 0]), f = pol17(1, rad17(a)), g = [-f[1], f[0]], c = zero17(x[0] * f[0] + x[1] * f[1]), d = zero17(x[0] * g[0] + x[1] * g[1]), p = f.map(t => t * c), q = g.map(t => t * d);
    F.svg(h, R.dans("cad-bon", R.droite(f, "s-lim") + R.droite(g, "s-lim") + ligne(...R.pt(p), ...R.pt(x), "s-tiret") + ligne(...R.pt(q), ...R.pt(x), "s-tiret") + versFin(O, R.pt(x), "s-escalier", 0) + versFin(O, R.pt(f), "s-courbe", 0) + versFin(O, R.pt(g), "s-courbe", 0) + (Math.abs(c) > .1 ? rond(...R.pt(p), 5, "garde") : "") + (Math.abs(d) > .1 ? rond(...R.pt(q), 5, "garde") : "")));
    F.etiq(R.X(x[0]) + 6, R.Y(x[1]) - 11, "x", "algebre"); const cote = (e, o, t) => { const s = (o[0] * x[0] + o[1] * x[1]) > 0 ? -1 : 1; F.etiq(R.X(e[0] * .8 + s * o[0] * .42), R.Y(e[1] * .8 + s * o[1] * .42), t, "analyse", "c"); }; cote(f, g, "f_1"); cote(g, f, "f_2");
    F.tete(formule(T`\langle x,f_1\rangle${eg16(c, 2)}`) + n16(formule(T`\langle x,f_2\rangle${eg16(d, 2)}`)));
    F.phrase(T`Les deux coordonnées se lisent en projetant $x$ sur les axes de la base. Elles changent quand la base tourne, mais la somme de leurs carrés reste la même : $${vir(c * c, 2)}+${vir(d * d, 2)}${Math.abs(c * c * 100 - Math.round(c * c * 100)) < 1e-7 ? "=" : T`\approx `}13=\|x\|^2$. C'est le théorème de Pythagore.`);
    F.alt(`Le vecteur (3 ; 2) dans une base orthonormée tournée de ${a} degrés. Ses coordonnées sont ${virg(c)} et ${virg(d)}.`);
  };
};

/* 17.6 : un plan de l'espace et sa normale. On tourne autour. */
FIGURES.perpfig = F => {
  let i = 0, th = 30; const A = [[1, 1, 2], [0, 0, 1], [2, -1, 1], [1, 0, 0]], L = A.map(a => eqV(a, 0));
  F.choix(L.map(l => `$${l}$`), 0, v => { i = v; }); F.regle(x => `tourner : ${deg17(x)}`, 0, 360, 2, th, x => { th = x; });
  return () => {
    const a = A[i], n = Math.hypot(...a), N = a.map(x => x / n), o = Math.abs(N[2]) > .9 ? [1, 0, 0] : [0, 0, 1], v3 = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], u0 = v3(N, o), nu = Math.hypot(...u0), u = u0.map(x => x / nu), w = v3(N, u), h = 290, V = vue3(F, h, Math.min((F.W - 20) / 6.6, 50), rad17(th)), O = V([0, 0, 0]), b = V(N.map(x => 2.1 * x)), P = k => N.map(x => k * x), m = .32;
    const dr = [[...u.map(x => m * x)], [0, 1, 2].map(j => m * (u[j] + N[j])), P(m)].map(p => V(p)), pr = (p, q) => zero17(Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]));
    F.svg(h, axes3s(V, 2.3) + carre3(V, u, w, 1.7, "s-plan-f") + ligne(...V(P(-2.4)), ...V(P(2.4)), "s-seuil") + versFin(O, b, "s-escalier", 0) + versFin(O, V(u.map(x => 1.3 * x)), "s-courbe", 0) + ligne(...dr[0], ...dr[1], "s-axe") + ligne(...dr[1], ...dr[2], "s-axe") + rond(...O, 4)); axes3(F, V, 2.3);
    F.etiq(b[0] + 12, b[1] - 6, "a", "algebre"); /* le nom H va dans le coin le plus loin des axes et de la normale */ const traits = [[2.3, 0, 0], [0, 2.3, 0], [0, 0, 2.3], P(2.4), P(-2.4), u.map(x => 1.3 * x)].flatMap(q => [.2, .4, .6, .8, 1].map(k => V(q.map(x => k * x)))), coins = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([s, r]) => V([0, 1, 2].map(j => 1.4 * (s * u[j] + r * w[j])))), loin = q => Math.min(...traits.map(p => Math.hypot(p[0] - q[0], p[1] - q[1]))), c = coins.reduce((a, b) => loin(b) > loin(a) + 1 ? b : a); F.etiq(c[0], c[1], "H", "analyse", "c");
    F.tete(formule(T`H=\mathrm{Vect}(a)^\perp`) + n16(formule(T`a=${vT(a)}`)));
    F.phrase(T`Les coefficients de l'équation $${L[i]}$ donnent un vecteur normal $a$. $H$ est un plan, et la droite rose est $H^\perp$ : $2+1=3$. Tourne jusqu'à voir le plan par la tranche, quand c'est possible : l'angle droit se voit alors directement.`);
    F.alt(`Plan d'équation à coefficients ${a.join(", ")} et sa droite normale, vus sous un angle de ${th} degrés.`);
  };
};

/* 17.7 : le projeté orthogonal, quand la droite tourne. */
FIGURES.projorthofig = F => {
  let g = 30, t = 80; F.regle(v => `direction de ${formule("F")} : ${deg17(v)}`, 0, 180, 5, g, v => { g = v; }); F.regle(v => `direction de ${formule("x")} : ${deg17(v)}`, 0, 360, 5, t, v => { t = v; });
  return () => {
    const h = 290, R = planEv(F, h, Math.min((F.W - 16) / 7.6, 44)), O = R.pt([0, 0]), f = pol17(1, rad17(g)), x = pol17(2.8, rad17(t)), l = zero17(2.8 * Math.cos(rad17(t - g))), p = f.map(c => zero17(c * l)), r = [x[0] - p[0], x[1] - p[1]], d = zero17(Math.abs(2.8 * Math.sin(rad17(t - g)))), P = R.pt(p), sur = d < .1, nul = Math.abs(l) < .1;
    F.svg(h, R.dans("cad-po", R.axes() + R.droite(f, "s-lim") + versFin(O, R.pt(x), "s-lien", 0) + (nul ? "" : versFin(O, P, "s-courbe", 0)) + (sur ? "" : versFin(P, R.pt(x), "s-escalier", 0) + droit17(P, [f[0] * (l > 0 ? -1 : 1), -f[1] * (l > 0 ? -1 : 1)], [r[0], -r[1]])) + rond(...R.pt(x), 5)));
    const m = Math.hypot(...x), sg1 = sur ? [f[1], -f[0]] : r.map(c => -c / d); F.etiq(R.X(x[0]) + 14 * x[0] / m, R.Y(x[1]) - 14 * x[1] / m, "x", "encre", "c"); if (!nul) F.etiq(P[0] + 24 * sg1[0], P[1] - 15 * sg1[1], "p_F(x)", "analyse", "c"); const s = l > 0 ? -1 : 1; F.etiq(R.X(s * 3 * f[0]) + 13 * f[1], R.Y(s * 3 * f[1]) + 13 * f[0], "F", "analyse", "c");
    F.tete(formule(T`p_F(x)\approx${vN(p)}`) + n16(formule(T`\|x-p_F(x)\|${eg16(d, 2)}`)));
    F.phrase(sur ? T`$x$ est sur $F$ : il est son propre projeté.` : nul ? T`$x$ est orthogonal à $F$ : son projeté est nul, et $x\in F^\perp$.` : T`$x$ est la somme de $p_F(x)$, en bleu, dans $F$, et de $x-p_F(x)$, en rose, orthogonal à $F$. L'angle droit ne dépend pas de la droite : tourne $F$. Et $\|p_F(x)\|\leqslant\|x\|$, comme un côté de l'angle droit et l'hypoténuse.`);
    F.alt(`Projeté orthogonal du vecteur x sur la droite F, de direction ${g} degrés. La distance de x à F est ${virg(d)}.`);
  };
};

/* 17.8 : la meilleure approximation d'une fonction par un polynôme de degré au plus n, sur [-1 ; 1]. */
const leg17 = (n, t) => { let a = 1, b = t; if (!n) return a; for (let k = 1; k < n; k++) [a, b] = [b, ((2 * k + 1) * t * b - k * a) / (k + 1)]; return b; };
FIGURES.distfig = F => {
  let i = 0, n = 1; const L = [{ n: T`$\mathrm{e}^t$`, f: Math.exp, t: T`\mathrm{e}^t`, y: [-.6, 3] }, { n: "$|t|$", f: Math.abs, t: "|t|", y: [-.5, 1.4] }, { n: T`$\sin(\pi t)$`, f: t => Math.sin(Math.PI * t), t: T`\sin(\pi t)`, y: [-1.5, 1.5] }];
  const I = g => integ14(g, -1, 0) + integ14(g, 0, 1); L.forEach(l => { l.c = Array.from({ length: 9 }, (_, k) => { const c = (2 * k + 1) / 2 * I(t => l.f(t) * leg17(k, t)); return Math.abs(c) < 1e-9 ? 0 : c; }); l.q = I(t => l.f(t) ** 2); });
  F.choix(L.map(l => l.n), 0, v => { i = v; }); F.regle(v => formule(`n=${v}`), 0, 8, 1, n, v => { n = v; });
  const dist = (l, m) => Math.sqrt(Math.max(0, I(t => (l.f(t) - l.c.slice(0, m + 1).reduce((s, c, k) => s + c * leg17(k, t), 0)) ** 2)));
  return () => {
    const l = L[i], h = 240, R = cad14(F, h, -1, 1, ...l.y), P = t => l.c.slice(0, n + 1).reduce((s, c, k) => s + c * leg17(k, t), 0), d = dist(l, n), av = n ? dist(l, n - 1) : null, E = d >= .001 ? eg16(d, 3) : d >= 1e-6 ? T`<10^{${Math.ceil(Math.log10(d) - 1e-9)}}` : T`<10^{-6}`;
    F.svg(h, R.dans("cad-dist", R.axes() + R.courbe(l.f, "s-courbe") + R.courbe(P, "s-escalier"))); F.etiq(R.X(-1), h - 9, "-1", "encre2", "d"); F.etiq(R.X(1), h - 9, "1", "encre2", "g");
    F.tete(formule(T`d(f,F)${E}`) + n16(formule(T`F=\mathbb{R}_{${n}}[X]`)));
    F.phrase(T`En bleu, $f:t\mapsto ${l.t}$. En rose, son projeté orthogonal sur les polynômes de degré au plus $${n}$, pour $\langle f,g\rangle=\int_{-1}^{1}fg$ : aucun autre polynôme de $F$ n'est plus près de $f$. ` + (n && Math.abs(av - d) < 1e-7 ? T`Le degré $${n}$ n'apporte rien de plus que le degré $${n - 1}$ : $f$ est ${i === 1 ? "paire" : "impaire"}, son projeté aussi.` : i === 1 && n > 1 ? T`La distance diminue lentement : le coin en $0$ est difficile à imiter.` : T`Augmente $n$ : $F$ grandit, donc la distance ne peut que diminuer.`));
    F.alt(`Courbe d'une fonction et de sa meilleure approximation par un polynôme de degré au plus ${n}. Distance : ${d.toFixed(5).replace(".", ",")}.`);
  };
};
