"use strict";
/* Exercices du chapitre 2. Même format que js/exos-suites.js (fabriques de réponses dans js/outils.js). */

const PIF = (n, d) => { const q = Q(n, d); return q.n === 0 ? "0" : (q.n < 0 ? "-" : "") + (q.d === 1 ? (Math.abs(q.n) === 1 ? "" : Math.abs(q.n)) + T`\pi` : T`\frac{${Math.abs(q.n) === 1 ? "" : Math.abs(q.n)}\pi}{${q.d}}`); };   // n·π/d
const SOLPI = (l, erreurs = []) => ({ type: "solutions", valeur: l.map(([n, d]) => PIF(n, d)).join(";"), erreurs });
/* n(n+1)(un+v)/6, simplifié. */
const fac6 = (u, v) => { const g = pgcd(pgcd(u, Math.abs(v)), 6), t = `n(n+1)(${texPoly({ 1: u / g, 0: v / g }, "n")})`; return g === 6 ? t : T`\frac{${t}}{${6 / g}}`; };
const NUP = (v, erreurs = [], extra = {}) => ({ type: "nuplet", valeur: v.join(";"), erreurs, ...extra });
const SYS = l => T`\begin{cases}${l.join(T`\\ `)}\end{cases}`;
/* Combinaison linéaire « 2x-y+3z ». */
const lin = (c, v = ["x", "y", "z"]) => c.reduce((s, k, i) => k ? s + (k < 0 ? "-" : s ? "+" : "") + (Math.abs(k) === 1 ? "" : Math.abs(k)) + v[i] : s, "") || "0";
const PX = { lettre: "x", points: [-2.1, -1.3, -.6, .4, .9, 1.4, 2.2] };
const PN = { points: [2, 3, 4, 5, 6, 7] };

const EXOS_CALCUL = {
/* ================================================================== 2.1 */
"sommes": {
  exos: [
    { niv: 1, nom: "Compter les termes", gen(r) {
      const m = r.ent(0, 4), p = r.ent(0, 3), c = r.ent(2, 7), h = p ? `n+${p}` : "n", N = p - m + 1;
      const f = k => k === 0 ? "n" : `n${plus(k)}`, g = k => k === 0 ? `${c}n` : `${c}(${f(k)})`;
      return {
        enonce: T`Calcule $\sum_{k=${m}}^{${h}}${c}$ en fonction de $n$${m > p + 1 ? T` (pour $n\geqslant${m - p}$)` : ""}.`,
        attendu: FN(g(N), [er(g(N - 1), T`Combien y a-t-il d'entiers de $${m}$ à $${h}$, les deux compris ?`), ...(m > 1 || p ? [er(`${c}n`, T`La somme ne va pas de $1$ à $n$. Compte les termes.`)].filter(() => N !== 0) : [])], PN),
        indices: [T`Le terme ne dépend pas de $k$. Combien de fois l'additionne-t-on ?`],
        correction: T`De $${m}$ à $${h}$, il y a $${h}-${m}+1=${f(N)}$ termes, tous égaux à $${c}$. La somme vaut $${g(N)}$.`
      };
    } },
    { niv: 1, nom: "Avec les sommes connues", gen(r) {
      const a = r.ent(1, 3), b = r.nz(-4, 5), t = r.oui();
      const A = a === 1 ? "" : a, B = Math.abs(b) === 1 ? "" : Math.abs(b), s = b < 0 ? "-" : "+";
      return t ? {
        enonce: T`Calcule $\sum_{k=1}^{n}(${texPoly({ 2: a, 1: b }, "k")})$ en fonction de $n$.`,
        attendu: FN(T`${A}\frac{n(n+1)(2n+1)}{6}${s}${B}\frac{n(n+1)}{2}`, [er(T`${A}\frac{n^2(n+1)^2}{4}${s}${B}\frac{n(n+1)}{2}`, T`La somme des carrés n'est pas le carré de la somme. Teste avec $n=2$.`)]),
        indices: ["Comment séparer cette somme en deux ?", T`Quelles sont les formules de $\sum k$ et de $\sum k^2$ ?`],
        correction: T`Par linéarité : $${A}\sum_{k=1}^{n}k^2${s}${B}\sum_{k=1}^{n}k=${A}\frac{n(n+1)(2n+1)}{6}${s}${B}\frac{n(n+1)}{2}$. En factorisant : $${fac6(2 * a, a + 3 * b)}$.`
      } : {
        enonce: T`Calcule $\sum_{k=1}^{n}(k${plus(b)})^2$ en fonction de $n$.`,
        attendu: FN(T`\frac{n(n+1)(2n+1)}{6}${s}${Math.abs(b)}n(n+1)+${b * b === 1 ? "" : b * b}n`, [er(T`\frac{n(n+1)(2n+1)}{6}${s}${Math.abs(b)}n(n+1)+${b * b}`, T`La somme de la constante $${b * b}$ : combien de termes ?`), er(T`\frac{n(n+1)(2n+1)}{6}+${b * b === 1 ? "" : b * b}n`, "Et le double produit ?")]),
        indices: ["Que donne le développement du carré ? Combien de sommes connues obtiens-tu ?"],
        correction: T`$(k${plus(b)})^2=${texPoly({ 2: 1, 1: 2 * b, 0: b * b }, "k")}$. Donc la somme vaut $\frac{n(n+1)(2n+1)}{6}${s}${2 * Math.abs(b)}\times\frac{n(n+1)}{2}+${b * b === 1 ? "" : b * b}n$.`
      };
    } },
    { niv: 1, nom: "Changer d'indice", gen(r) {
      const d = r.ent(1, 3), m = r.ent(1, 2), up = r.oui(), t = up ? `k+${d}` : `k-${d}`, D = up ? d : -d;
      const S = (a, b, e) => T`$\sum_{j=${a}}^{${b === 0 ? "n" : `n${plus(b)}`}}${e}$`, [F, G] = r.choix([[`(${t})^2`, "j^2"], [T`\frac{1}{(${t})^3}`, T`\frac{1}{j^3}`], [`(${t})!`, "j!"]]), deb = up ? m : m + d;
      return choixMultiple(r, T`On pose $j=${t}$ dans $\sum_{k=${deb}}^{n}${F}$. Quelle somme obtient-on ?`, S(deb + D, D, G),
        [[S(deb, 0, G), "Les bornes n'ont pas changé. Que vaut $j$ quand $k$ prend sa première valeur ?"], [S(deb + D, 0, G), "La borne du haut n'a pas suivi."], [S(deb, D, G), "La borne du bas n'a pas suivi."]],
        T`Quand $k=${deb}$, $j=${deb + D}$. Quand $k=n$, $j=n${plus(D)}$. On obtient ${S(deb + D, D, G)}.`, [T`Que vaut $j$ pour la première et pour la dernière valeur de $k$ ?`]);
    } },
    { niv: 1, nom: "Somme télescopique", gen(r) {
      const c = r.ent(1, 4), l = r.choix([
        [T`\left(\frac{1}{k+${c}}-\frac{1}{k+${c + 1}}\right)`, T`\frac{1}{${c + 1}}-\frac{1}{n+${c + 1}}`, T`\frac{1}{${c + 1}}-\frac{1}{n+${c}}`, T`\frac{1}{k+${c}}`],
        [T`\left(\sqrt{k+${c}}-\sqrt{k+${c - 1 || ""}}\right)`.replace("+}", "}"), T`\sqrt{n+${c}}-${c === 1 ? "1" : c === 4 ? "2" : T`\sqrt{${c}}`}`, T`\sqrt{n+${c}}-${c === 3 ? "2" : T`\sqrt{${c + 1}}`}`, T`\sqrt{k+${c}}`],
        [T`\ln\left(\frac{k+${c + 1}}{k+${c}}\right)`, T`\ln(n+${c + 1})-\ln(${c + 1})`, T`\ln(n+${c + 1})`, T`\ln(k+${c})`],
        [T`\left((k+1)^2-k^2\right)`, "(n+1)^2-1", "(n+1)^2", "k^2"]
      ]);
      return {
        enonce: T`Calcule $\sum_{k=1}^{n}${l[0]}$ en fonction de $n$.`, attendu: FN(l[1], [er(l[2], T`Écris les termes pour $k=1$ et pour $k=n$. Lesquels ne se simplifient pas ?`)]),
        indices: ["Écris les trois premiers termes. Que se passe-t-il ?"], correction: T`La somme est télescopique : presque tout se simplifie, il reste $${l[1]}$. Contrôle avec $n=1$.`
      };
    } },
    { niv: 2, nom: "Produit télescopique", gen(r) {
      const a = r.ent(2, 4);
      const l = r.choix([
        [T`\prod_{k=1}^{n}\left(1+\frac{1}{k}\right)`, "n+1", T`1+\frac1k=\frac{k+1}{k}`],
        [T`\prod_{k=1}^{n}\left(1+\frac{2}{k}\right)`, T`\frac{(n+1)(n+2)}{2}`, T`1+\frac2k=\frac{k+2}{k}`],
        [T`\prod_{k=2}^{n}\left(1-\frac{1}{k^2}\right)`, T`\frac{n+1}{2n}`, T`1-\frac{1}{k^2}=\frac{k-1}{k}\times\frac{k+1}{k}`],
        [T`\prod_{k=1}^{n}\frac{k+${a}}{k+${a - 1}}`, T`\frac{n+${a}}{${a}}`, T`\frac{k+${a}}{k+${a - 1}}=\frac{a_{k+1}}{a_k}\text{ avec }a_k=k+${a - 1}`],
        [T`\prod_{k=1}^{n}\left(1-\frac{1}{(k+1)^2}\right)`, T`\frac{n+2}{2(n+1)}`, T`1-\frac{1}{(k+1)^2}=\frac{k}{k+1}\times\frac{k+2}{k+1}`]
      ]);
      return { enonce: T`Calcule $${l[0]}$ en fonction de $n$ (pour $n\geqslant2$).`, attendu: FN(l[1], [], PN), indices: ["Peux-tu écrire chaque facteur comme un quotient ?", "Écris les trois premiers facteurs : que se simplifie-t-il ?"], correction: T`$${l[2]}$. Après simplification en chaîne, il reste $${l[1]}$.` };
    } },
    { niv: 2, nom: "Télescopage à deux ou trois rangs", gen(r) {
      const d = r.ent(2, 3), s = d === 2, v = s ? T`\frac32-\frac{1}{n+1}-\frac{1}{n+2}` : T`\frac{11}{6}-\frac{1}{n+1}-\frac{1}{n+2}-\frac{1}{n+3}`;
      return {
        enonce: T`Calcule $\sum_{k=1}^{n}\frac{${d}}{k(k+${d})}$ en fonction de $n$.`,
        attendu: FN(v, [er(T`1-\frac{1}{n+${d}}`, T`Les termes ne se simplifient pas avec leur voisin immédiat, mais $${d}$ rangs plus loin. Combien en reste-t-il au début ?`)]),
        indices: [T`Peux-tu écrire $\frac{${d}}{k(k+${d})}$ comme une différence de deux fractions ?`, "Décale l'indice de la seconde somme. Quels termes restent ?"],
        correction: T`$\frac{${d}}{k(k+${d})}=\frac1k-\frac{1}{k+${d}}$. Il reste les $${d}$ premiers termes de la première somme et les $${d}$ derniers de la seconde : $${s ? T`1+\frac12` : T`1+\frac12+\frac13`}-\left(${s ? T`\frac{1}{n+1}+\frac{1}{n+2}` : T`\frac{1}{n+1}+\frac{1}{n+2}+\frac{1}{n+3}`}\right)$.`
      };
    } },
    { niv: 2, nom: T`Des bornes qui dépendent de $n$`, gen(r) {
      const [S, v, e, c] = r.choix([
        [T`\sum_{k=n+1}^{2n}k`, T`\frac{n(3n+1)}{2}`, T`\frac{n(n+1)}{2}`, T`\frac{2n(2n+1)}{2}-\frac{n(n+1)}{2}`],
        [T`\sum_{k=n}^{2n}k`, T`\frac{3n(n+1)}{2}`, T`\frac{n(3n+1)}{2}`, T`\frac{2n(2n+1)}{2}-\frac{(n-1)n}{2}`],
        [T`\sum_{k=n}^{3n}k`, "2n(2n+1)", "4n^2+n", T`\frac{3n(3n+1)}{2}-\frac{(n-1)n}{2}`],
        [T`\sum_{k=0}^{n}(n-k)`, T`\frac{n(n+1)}{2}`, "n^2", T`n(n+1)-\frac{n(n+1)}{2}`],
        [T`\sum_{k=1}^{n}(n+k)`, T`\frac{n(3n+1)}{2}`, T`n+\frac{n(n+1)}{2}`, T`n\times n+\frac{n(n+1)}{2}`]
      ]);
      return { enonce: T`Calcule $${S}$ en fonction de $n$.`, attendu: FN(v, [er(e, T`Teste ta formule avec $n=2$ en écrivant tous les termes.`)]), indices: [T`Peux-tu l'écrire comme une différence, ou séparer ce qui dépend de $k$ ?`, T`Dans la somme, laquelle des deux lettres $n$ et $k$ varie ?`], correction: T`$${S}=${c}=${v}$.` };
    } },
    { niv: 2, nom: "Remettre une démonstration dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Montrer que $\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}$.`, l: [T`Pour tout $k$, $(k+1)^3-k^3=3k^2+3k+1$.`, T`On additionne ces égalités pour $k$ de $1$ à $n$. À gauche, la somme est télescopique : elle vaut $(n+1)^3-1$.`, T`À droite, on obtient $3C+\frac{3n(n+1)}{2}+n$, où $C$ est la somme cherchée.`, T`Donc $3C=(n+1)^3-(n+1)-\frac{3n(n+1)}{2}=\frac{n(n+1)(2n+1)}{2}$.`, T`On divise par $3$ pour conclure.`], x: [[T`On élève au carré la formule $\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$.`, "Le carré d'une somme n'est pas la somme des carrés."]] },
        { e: T`Montrer que $\sum_{k=1}^{n}k\times k!=(n+1)!-1$, sans récurrence.`, l: [T`Soit $k$ un entier entre $1$ et $n$. On écrit $k=(k+1)-1$.`, T`Alors $k\times k!=(k+1)\times k!-k!=(k+1)!-k!$.`, T`La somme cherchée est donc $\sum_{k=1}^{n}\left((k+1)!-k!\right)$, qui est télescopique.`, T`Elle vaut $(n+1)!-1!=(n+1)!-1$.`], x: [[T`On met $k$ en facteur devant la somme.`, T`$k$ est l'indice : il ne peut pas sortir de la somme.`]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Quelle égalité fait naître un télescopage ?"]);
    } }
  ],
  rediger: [
    { id: "cubes", titre: "La somme des cubes", minutes: 20,
      enonce: T`1. Pour $k\in\mathbb{N}$, on pose $a_k=\left(\frac{(k-1)k}{2}\right)^2$. Calculer $a_{k+1}-a_k$.<br>2. En déduire $\sum_{k=1}^{n}k^3$, puis montrer que cette somme est égale à $\left(\sum_{k=1}^{n}k\right)^2$.<br>3. Calculer $\sum_{k=1}^{n}(2k-1)^3$ en fonction de $n$.`,
      indices: [T`Question 1 : $a_{k+1}=\left(\frac{k(k+1)}{2}\right)^2$. Quelle identité remarquable factorise la différence ?`, T`Question 3 : que manque-t-il aux cubes impairs pour avoir tous les cubes de $1$ à $2n$ ?`],
      corrige: [
        T`<strong>1.</strong> $a_{k+1}-a_k=\frac{k^2}{4}\left((k+1)^2-(k-1)^2\right)=\frac{k^2}{4}\times4k=k^3$.`,
        T`<strong>2.</strong> $\sum_{k=1}^{n}k^3=\sum_{k=1}^{n}(a_{k+1}-a_k)=a_{n+1}-a_1=\left(\frac{n(n+1)}{2}\right)^2$, car $a_1=0$. C'est le carré de $\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$.`,
        T`<strong>3.</strong> La somme des cubes de $1$ à $2n$ se sépare en impairs et pairs : $\sum_{k=1}^{2n}k^3=\sum_{k=1}^{n}(2k-1)^3+\sum_{k=1}^{n}(2k)^3$. Donc $\sum_{k=1}^{n}(2k-1)^3=n^2(2n+1)^2-8\times\frac{n^2(n+1)^2}{4}=n^2\left((2n+1)^2-2(n+1)^2\right)=n^2(2n^2-1)$.`
      ],
      bareme: [[2, T`Question 1 : j'obtiens $k^3$.`], [2, "Question 2 : je reconnais un télescopage et j'écris les deux termes qui restent."], [1, "Je fais le lien avec le carré de la somme des entiers."], [2, "Question 3 : je sépare les pairs et les impairs, ou je développe le cube."], [2, "Je calcule sans erreur."], [1, T`Je contrôle le résultat avec $n=1$ ou $n=2$.`]] },
    { id: "produit-limite", titre: "Un produit et sa limite", minutes: 15,
      enonce: T`Pour $n\geqslant1$, on pose $P_n=\prod_{k=1}^{n}\left(1+\frac{1}{k(k+2)}\right)$.<br>1. Montrer que $1+\frac{1}{k(k+2)}=\frac{(k+1)^2}{k(k+2)}$.<br>2. En déduire une expression simple de $P_n$.<br>3. Quelle est la limite de $(P_n)$ ?`,
      indices: [T`Question 2 : peux-tu écrire ce quotient comme un produit de deux quotients télescopiques ?`, T`Que vaut $\prod_{k=1}^{n}\frac{k+1}{k}$ ? Et $\prod_{k=1}^{n}\frac{k+1}{k+2}$ ?`],
      corrige: [
        T`<strong>1.</strong> $1+\frac{1}{k(k+2)}=\frac{k^2+2k+1}{k(k+2)}=\frac{(k+1)^2}{k(k+2)}$.`,
        T`<strong>2.</strong> $P_n=\prod_{k=1}^{n}\frac{k+1}{k}\times\prod_{k=1}^{n}\frac{k+1}{k+2}$. Les deux produits sont télescopiques : le premier vaut $n+1$, le second $\frac{2}{n+2}$. Donc $P_n=\frac{2(n+1)}{n+2}$.`,
        T`<strong>3.</strong> $P_n=\frac{2\left(1+\frac1n\right)}{1+\frac2n}\to2$.`
      ],
      bareme: [[2, "Question 1 : je réduis au même dénominateur et je reconnais un carré."], [3, "Question 2 : je sépare en deux produits télescopiques."], [2, "Je calcule correctement les deux produits."], [1, T`Je contrôle avec $n=1$.`], [2, "Question 3 : je justifie la limite."]] }
  ]
},
/* ================================================================== 2.2 */
"sommes-doubles": {
  exos: [
    { niv: 1, nom: "Additionner un tableau", gen(r) {
      const a = r.ent(1, 4), b = r.ent(1, 4), A = a === 1 ? "" : a, B = b === 1 ? "" : b, t = r.oui(.6);
      return t ? {
        enonce: T`Calcule $\sum_{i=1}^{n}\sum_{j=1}^{n}(${A}i+${B}j)$ en fonction de $n$.`,
        attendu: FN(T`\frac{${a + b}n^2(n+1)}{2}`, [er(T`\frac{${a + b}n(n+1)}{2}`, T`Quand on additionne sur $j$, le terme $${A}i$ est répété. Combien de fois ?`)]),
        indices: [T`Pour la somme intérieure, $i$ est une constante. Combien de fois est-elle additionnée ?`],
        correction: T`À $i$ fixé : $\sum_{j=1}^{n}(${A}i+${B}j)=${A}in+${B}\frac{n(n+1)}{2}$. On additionne sur $i$ : $${A}n\frac{n(n+1)}{2}+${B}n\frac{n(n+1)}{2}=${(a + b) % 2 ? T`\frac{${a + b}n^2(n+1)}{2}` : `${a + b === 2 ? "" : (a + b) / 2}n^2(n+1)`}$.`
      } : {
        enonce: T`Calcule $\sum_{i=1}^{n}\sum_{j=1}^{n}${a * b === 1 ? "" : a * b}ij$ en fonction de $n$.`,
        attendu: FN(T`\frac{${a * b === 1 ? "" : a * b}n^2(n+1)^2}{4}`, [er(T`\frac{${a * b}n(n+1)(2n+1)}{6}`, T`C'est la somme des termes de la diagonale, $i=j$. Il y a tout le tableau à additionner.`)]),
        indices: [T`Que peux-tu mettre en facteur dans la somme intérieure ?`],
        correction: T`C'est un produit de deux sommes : $${a * b === 1 ? "" : a * b}\left(\sum_{i=1}^{n}i\right)\left(\sum_{j=1}^{n}j\right)=${a * b === 1 ? "" : a * b}\left(\frac{n(n+1)}{2}\right)^2$.`
      };
    } },
    { niv: 1, nom: "Compter les couples", gen(r) {
      const [t, v, e, m] = r.choix([
        [T`1\leqslant i\leqslant j\leqslant n`, T`\frac{n(n+1)}{2}`, T`\frac{n(n-1)}{2}`, T`Tu as oublié les couples où $i=j$.`],
        [T`1\leqslant i<j\leqslant n`, T`\frac{n(n-1)}{2}`, T`\frac{n(n+1)}{2}`, T`Les couples où $i=j$ sont exclus.`],
        [T`1\leqslant i\leqslant n\text{ et }1\leqslant j\leqslant n\text{ et }i\neq j`, "n(n-1)", T`\frac{n(n-1)}{2}`, T`Les couples $(1,2)$ et $(2,1)$ sont différents.`],
        [T`1\leqslant i\leqslant n\text{ et }0\leqslant j\leqslant n`, "n(n+1)", "n^2", T`Combien de valeurs $j$ prend-il ?`]
      ]);
      return { enonce: T`Combien y a-t-il de couples d'entiers $(i,j)$ tels que $${t}$ ?`, attendu: FN(v, [er(e, m)], PN), indices: [T`Dessine le tableau des couples pour $n=4$. Lesquels gardes-tu ?`, T`À $i$ fixé, combien de valeurs de $j$ conviennent ?`], correction: T`En additionnant ligne par ligne, on trouve $${v}$. Contrôle pour $n=2$.` };
    } },
    { niv: 1, nom: T`Factoriser $x^n-a^n$`, gen(r) {
      const a = r.ent(2, 4), s = r.signe(), n = r.oui(.6) ? 3 : 4, c = s * a;
      const cst = c ** n, F = texPoly(Object.fromEntries(Array.from({ length: n }, (_, i) => [i, c ** (n - 1 - i)])));
      return {
        enonce: T`Trouve le polynôme $Q(x)$ tel que $x^${n}${plus(-cst)}=(x${plus(-c)})Q(x)$.`,
        attendu: { type: "expr", valeur: F, forme: "developpee", prefixe: "Q(x)=", erreurs: [er(texPoly({ [n - 1]: 1, 0: c ** (n - 1) }), T`Développe : que deviennent les termes en $x^{${n - 1}}$ et en $x$ ?`), er(texPoly(Object.fromEntries(Array.from({ length: n }, (_, i) => [i, Math.abs(c) ** (n - 1 - i) * (s < 0 ? 1 : (-1) ** (n - 1 - i))]))), "Vérifie les signes en développant.")] },
        indices: [T`Dans la formule de $a^n-b^n$, que valent ici $a$, $b$ et $n$ ?`],
        correction: T`$x^${n}${plus(-cst)}=x^${n}-${pn(c)}^${n}$. Avec $a=x$ et $b=${c}$ : $Q(x)=${F}$.`
      };
    } },
    { niv: 1, nom: "Somme géométrique", gen(r) {
      const q = r.ent(2, 4), m = r.ent(1, 3), t = r.oui();
      return t ? {
        enonce: T`Calcule $\sum_{k=${m}}^{n}${q}^k$ en fonction de $n$ (pour $n\geqslant${m}$).`,
        attendu: FN(q === 2 ? `2^{n+1}-${2 ** m}` : T`\frac{${q}^{n+1}-${q ** m}}{${q - 1}}`, [er(q === 2 ? "2^{n+1}-1" : T`\frac{${q}^{n+1}-1}{${q - 1}}`, T`La somme commence à $k=${m}$, pas à $0$.`)], { points: [3, 4, 5, 6, 7] }),
        indices: [T`Quel est le premier terme ? Combien y a-t-il de termes ?`], correction: T`$${q ** m === q ? q : `${q}^${m}`}\times\frac{${q}^{n-${m}+1}-1}{${q}-1}=${q === 2 ? `2^{n+1}-${2 ** m}` : T`\frac{${q}^{n+1}-${q ** m}}{${q - 1}}`}$.`
      } : {
        enonce: T`Calcule $\sum_{k=0}^{n}${q}^{2k}$ en fonction de $n$.`,
        attendu: FN(T`\frac{${q * q}^{n+1}-1}{${q * q - 1}}`, [er(T`\frac{${q}^{2n+1}-1}{${q - 1}}`, T`Entre deux termes consécutifs, par combien multiplie-t-on ?`)]),
        indices: [T`Quelle est la raison de cette suite géométrique ?`], correction: T`$${q}^{2k}=${q * q}^k$ : la raison est $${q * q}$. La somme vaut $\frac{${q * q}^{n+1}-1}{${q * q}-1}$.`
      };
    } },
    { niv: 2, nom: "Échanger les deux sommes", gen(r) {
      const S = (a, b, c, d, x, y) => T`$\sum_{${x}=${a}}^{${b}}\sum_{${y}=${c}}^{${d}}a_{i,j}$`;
      const [q, b, f, c] = r.choix([
        [S("1", "n", "i", "n", "i", "j"), S("1", "n", "1", "j", "j", "i"), [S("1", "n", "j", "n", "j", "i"), S("i", "n", "1", "n", "j", "i"), S("1", "n", "1", "n", "j", "i")], T`1\leqslant i\leqslant j\leqslant n`],
        [S("1", "n", "1", "i", "i", "j"), S("1", "n", "j", "n", "j", "i"), [S("1", "n", "1", "j", "j", "i"), S("1", "i", "1", "n", "j", "i"), S("1", "n", "1", "n", "j", "i")], T`1\leqslant j\leqslant i\leqslant n`],
        [S("1", "n-1", "i+1", "n", "i", "j"), S("2", "n", "1", "j-1", "j", "i"), [S("1", "n", "1", "j", "j", "i"), S("i+1", "n", "1", "n-1", "j", "i"), S("1", "n-1", "j+1", "n", "j", "i")], T`1\leqslant i<j\leqslant n`],
        [S("0", "n", "0", "n-i", "i", "j"), S("0", "n", "0", "n-j", "j", "i"), [S("0", "n", "0", "j", "j", "i"), S("0", "n-i", "0", "n", "j", "i"), S("0", "n", "j", "n", "j", "i")], T`i\geqslant0,\ j\geqslant0\text{ et }i+j\leqslant n`]
      ]);
      return choixMultiple(r, `Quelle somme est toujours égale à ${q} ?`, b, f.map((x, i) => [x, i === 1 ? T`La somme extérieure porte sur $j$ : ses bornes ne peuvent pas contenir $i$.` : T`Écris les couples $(i,j)$ gardés pour $n=3$, de chaque côté.`]), T`Les couples additionnés vérifient $${c}$. À $j$ fixé, on lit les valeurs de $i$ : ${b}.`, [T`Quelle double inégalité vérifient $i$ et $j$ ?`, T`À $j$ fixé, entre quelles valeurs $i$ varie-t-il ?`]);
    } },
    { niv: 2, nom: "Somme triangulaire", gen(r) {
      const [t, v, o, d] = r.choix([
        ["i", T`\frac{n(n+1)(n+2)}{6}`, "j", T`\sum_{j=1}^{n}\frac{j(j+1)}{2}`], ["j", T`\frac{n(n+1)(2n+1)}{6}`, "i", T`\sum_{j=1}^{n}j\times j`],
        [T`\frac1j`, "n", "i", T`\sum_{j=1}^{n}j\times\frac1j`], [T`\frac{i}{j+1}`, T`\frac{n(n+1)}{4}`, "i", T`\sum_{j=1}^{n}\frac{1}{j+1}\times\frac{j(j+1)}{2}=\sum_{j=1}^{n}\frac{j}{2}`],
        ["(j-i)", T`\frac{(n-1)n(n+1)}{6}`, "i", T`\sum_{j=1}^{n}\left(j^2-\frac{j(j+1)}{2}\right)=\sum_{j=1}^{n}\frac{j(j-1)}{2}`]
      ]);
      return { enonce: T`Calcule $\sum_{1\leqslant i\leqslant j\leqslant n}${t}$ en fonction de $n$.`, attendu: FN(v, []), indices: [T`Par quel indice est-il plus simple de commencer ?`, T`À $j$ fixé, $i$ va de $1$ à $j$. Que vaut la somme intérieure ?`], correction: T`On additionne d'abord sur $i$, de $1$ à $j$ : on obtient $${d}=${v}$. Contrôle avec $n=2$.` };
    } },
    { niv: 2, nom: "Carré d'une somme", gen(r) {
      const l = Array.from({ length: 4 }, () => r.nz(-5, 6)), s = l.reduce((a, b) => a + b, 0), c = l.reduce((a, b) => a + b * b, 0), v = (s * s - c) / 2;
      return {
        enonce: T`Des réels $a_1,\ldots,a_n$ vérifient $\sum_{i=1}^{n}a_i=${s}$ et $\sum_{i=1}^{n}a_i^2=${c}$. Que vaut $\sum_{1\leqslant i<j\leqslant n}a_ia_j$ ?`,
        attendu: NB(v, [er(String(s * s - c), T`Chaque produit $a_ia_j$ apparaît deux fois dans le carré de la somme.`)].filter(() => v !== 0)),
        indices: [T`Que donne le développement de $\left(\sum_{i=1}^{n}a_i\right)^2$ ?`], correction: T`$\left(\sum_{i=1}^{n}a_i\right)^2=\sum_{i=1}^{n}a_i^2+2\sum_{i<j}a_ia_j$, donc la somme cherchée vaut $\frac{${pn(s)}^2-${c}}{2}=${v}$.`
      };
    } },
    { niv: 2, nom: "Un diviseur commun à toute une famille", gen(r) {
      const b = r.ent(2, 7), d = r.ent(3, 8), a = b + d, e = r.oui();
      return {
        enonce: e ? T`Quel est le plus grand entier qui divise $${a}^n-${b}^n$ pour tout $n\in\mathbb{N}^*$ ?` : T`Quel est le plus grand entier qui divise $${a}^n-1$ pour tout $n\in\mathbb{N}^*$ ?`,
        attendu: NB(e ? d : a - 1, [er(String(e ? a + b : a + 1), T`Teste avec $n=1$.`)]),
        indices: [T`Par quel nombre peut-on toujours factoriser ?`, T`Que donne $n=1$ ?`],
        correction: e ? T`$${a}^n-${b}^n=(${a}-${b})\sum_{k=0}^{n-1}${a}^{n-1-k}\,${b}^k$ : $${d}$ divise tous ces nombres. Pour $n=1$, on obtient $${d}$ : on ne peut pas faire mieux.` : T`$${a}^n-1=(${a}-1)\sum_{k=0}^{n-1}${a}^{k}$ : $${a - 1}$ divise tous ces nombres. Pour $n=1$, on obtient $${a - 1}$ : on ne peut pas faire mieux.`
      };
    } }
  ],
  rediger: [
    { id: "k-deux-k", titre: T`La somme des $k2^k$`, minutes: 20,
      enonce: T`On veut calculer $S_n=\sum_{k=1}^{n}k2^k$ pour $n\geqslant1$.<br>1. En écrivant $k=\sum_{j=1}^{k}1$, exprimer $S_n$ comme une somme triangulaire.<br>2. Échanger les deux sommes et en déduire $S_n$.<br>3. Retrouver ce résultat en calculant $2S_n-S_n$ avec un changement d'indice.`,
      indices: [T`Question 2 : à $j$ fixé, entre quelles valeurs $k$ varie-t-il ?`, T`Que vaut $\sum_{k=j}^{n}2^k$ ?`, T`Question 3 : $2S_n=\sum_{k=1}^{n}k2^{k+1}$. Quel changement d'indice fait réapparaître $2^k$ ?`],
      corrige: [
        T`<strong>1.</strong> $S_n=\sum_{k=1}^{n}\sum_{j=1}^{k}2^k=\sum_{1\leqslant j\leqslant k\leqslant n}2^k$.`,
        T`<strong>2.</strong> À $j$ fixé entre $1$ et $n$, $k$ va de $j$ à $n$ : $S_n=\sum_{j=1}^{n}\sum_{k=j}^{n}2^k=\sum_{j=1}^{n}(2^{n+1}-2^j)=n2^{n+1}-(2^{n+1}-2)=(n-1)2^{n+1}+2$.`,
        T`<strong>3.</strong> $2S_n=\sum_{k=1}^{n}k2^{k+1}=\sum_{k=2}^{n+1}(k-1)2^k$. Le terme $k=1$ serait nul, donc on peut commencer à $1$. Alors $S_n=2S_n-S_n=n2^{n+1}+\sum_{k=1}^{n}(k-1-k)2^k=n2^{n+1}-(2^{n+1}-2)$ : c'est le même résultat.`
      ],
      bareme: [[2, "Question 1 : j'écris la somme double avec les bonnes bornes."], [2, "Question 2 : j'échange correctement les deux sommes."], [2, "Je calcule la somme géométrique, puis la somme sur $j$."], [3, "Question 3 : je décale l'indice et je simplifie."], [1, T`Je contrôle avec $n=1$ ou $n=2$.`]] },
    { id: "max-ecart", titre: "Le plus grand, le plus petit, l'écart", minutes: 25,
      enonce: T`Pour $n\geqslant1$, on pose $A_n=\sum_{i=1}^{n}\sum_{j=1}^{n}\max(i,j)$ et $B_n=\sum_{i=1}^{n}\sum_{j=1}^{n}\min(i,j)$.<br>1. Exprimer $A_n+B_n$ sans maximum ni minimum, puis calculer cette somme.<br>2. Pour $1\leqslant k\leqslant n$, combien de couples $(i,j)$ vérifient $\max(i,j)=k$ ? En déduire $A_n$.<br>3. En déduire $B_n$, puis $\sum_{i=1}^{n}\sum_{j=1}^{n}|i-j|$.`,
      indices: [T`Que vaut $\max(i,j)+\min(i,j)$ ?`, T`Question 2 : dans le tableau, où se trouvent les cases où le maximum vaut $k$ ?`, T`Question 3 : que vaut $\max(i,j)-\min(i,j)$ ?`],
      corrige: [
        T`<strong>1.</strong> $\max(i,j)+\min(i,j)=i+j$. Donc $A_n+B_n=\sum_{i=1}^{n}\sum_{j=1}^{n}(i+j)=2n\times\frac{n(n+1)}{2}=n^2(n+1)$.`,
        T`<strong>2.</strong> $\max(i,j)=k$ si $i=k$ et $j\leqslant k$ ($k$ couples), ou si $j=k$ et $i\leqslant k$ ($k$ couples). Le couple $(k,k)$ est compté deux fois : il y a $2k-1$ couples. Donc $A_n=\sum_{k=1}^{n}k(2k-1)=\frac{n(n+1)(2n+1)}{3}-\frac{n(n+1)}{2}=\frac{n(n+1)(4n-1)}{6}$.`,
        T`<strong>3.</strong> $B_n=n^2(n+1)-A_n=\frac{n(n+1)(6n-4n+1)}{6}=\frac{n(n+1)(2n+1)}{6}$. Et $|i-j|=\max(i,j)-\min(i,j)$ : la dernière somme vaut $A_n-B_n=\frac{n(n+1)(2n-2)}{6}=\frac{(n-1)n(n+1)}{3}$.`
      ],
      bareme: [[2, T`Question 1 : je remarque que la somme du maximum et du minimum est $i+j$.`], [1, T`Je calcule $A_n+B_n$.`], [2, T`Question 2 : je trouve $2k-1$ couples, en ne comptant pas deux fois $(k,k)$.`], [2, T`Je calcule $A_n$.`], [2, T`Question 3 : j'en déduis $B_n$ et la somme des écarts.`], [1, "Je contrôle un des résultats sur un petit tableau."]] }
  ]
},
/* ================================================================== 2.3 */
"binome": {
  exos: [
    { niv: 1, nom: "Simplifier des factorielles", gen(r) {
      const [t, v, e, m, c] = r.choix([
        [T`\frac{(n+2)!}{n!}`, "(n+1)(n+2)", "n+2", "Il reste deux facteurs.", T`(n+2)!=(n+2)(n+1)\times n!`], [T`\frac{n!}{(n-2)!}`, "n(n-1)", "n", "Il reste deux facteurs.", T`n!=n(n-1)\times(n-2)!`],
        [T`\frac{(n+1)!-n!}{n!}`, "n", "1", T`$(n+1)!-n!$ n'est pas $1!$. Mets $n!$ en facteur.`, T`(n+1)!-n!=n!\,(n+1-1)`], [T`\frac{1}{n!}-\frac{1}{(n+1)!}`, T`\frac{n}{(n+1)!}`, T`\frac{1}{(n+1)!}`, T`Réduis au même dénominateur : par combien multiplies-tu $\frac{1}{n!}$ ?`, T`\frac{1}{n!}=\frac{n+1}{(n+1)!}`],
        [T`\frac{(2n+2)!}{(2n)!}`, "(2n+1)(2n+2)", "(n+1)(n+2)", T`$(2n)!$ n'est pas $2\times n!$.`, T`(2n+2)!=(2n+2)(2n+1)\times(2n)!`]
      ]);
      return { enonce: T`Simplifie $${t}$ pour $n\geqslant2$.`, attendu: FN(v, [er(e, m)], { points: [2, 3, 4, 5, 6] }), indices: ["Comment écrire la plus grande factorielle à l'aide de la plus petite ?"], correction: T`$${c}$. On obtient $${v}$.` };
    } },
    { niv: 1, nom: "Calculer un coefficient binomial", gen(r) {
      const n = r.ent(6, 12), k = r.ent(2, 4), s = r.oui(), v = binom(n, k), K = s ? n - k : k;
      return { enonce: T`Calcule $\binom{${n}}{${K}}$ sans calculatrice.`, attendu: NB(v, [er(String(v * fact(k)), T`N'oublie pas de diviser par $${k}!$.`)]), indices: [s ? T`Par symétrie, à quel coefficient plus simple est-il égal ?` : T`Combien de facteurs au numérateur ? Et au dénominateur ?`], correction: T`$${s ? T`\binom{${n}}{${K}}=` : ""}\binom{${n}}{${k}}=\frac{${Array.from({ length: k }, (_, i) => n - i).join(T`\times`)}}{${Array.from({ length: k }, (_, i) => k - i).join(T`\times`)}}=${v}$.` };
    } },
    { niv: 1, nom: "Développer", gen(r) {
      const a = r.nz(-3, 3), n = r.oui() ? 3 : 4, F = {}; for (let k = 0; k <= n; k++) F[k] = binom(n, k) * a ** (n - k);
      return { enonce: T`Développe $(x${plus(a)})^${n}$.`, attendu: { type: "expr", valeur: texPoly(F), forme: "developpee", erreurs: [er(texPoly({ [n]: 1, 0: a ** n }), T`Il manque les termes du milieu. Teste avec $x=1$.`), ...(a < 0 ? [er(texPoly(Object.fromEntries(Object.entries(F).map(([k, c]) => [k, Math.abs(c)]))), "Les signes doivent alterner.")] : [])] }, indices: [T`Quelle est la ligne $${n}$ du triangle de Pascal ?`, T`Quel exposant accompagne $${a}$ dans chaque terme ?`], correction: T`Coefficients : $${Array.from({ length: n + 1 }, (_, k) => binom(n, k)).join("$, $")}$. On obtient $${texPoly(F)}$.` };
    } },
    { niv: 1, nom: "Un seul coefficient", gen(r) {
      const n = r.ent(5, 8), k = r.ent(2, 3), a = r.ent(1, 2), b = r.nz(-2, 2), v = binom(n, k) * a ** k * b ** (n - k);
      return { enonce: T`Quel est le coefficient de $x^${k}$ dans le développement de $(${affine(a, b)})^${n}$ ?`, attendu: NB(v, [...(v !== binom(n, k) ? [er(String(binom(n, k)), T`Et les puissances de $${a === 1 ? b : `${a}$ et de $${b}`}$ ?`)] : [])]), indices: [T`Écris le terme général de la formule du binôme. Pour quelle valeur de l'indice obtient-on $x^${k}$ ?`], correction: T`Le terme en $x^${k}$ est $\binom{${n}}{${k}}${a === 1 ? "x" : `(${a}x)`}^${k}\times${pn(b)}^{${n - k}}$. Son coefficient est $${binom(n, k)}\times${a ** k}\times${pn(b ** (n - k))}=${v}$.` };
    } },
    { niv: 2, nom: "Reconnaître la formule du binôme", gen(r) {
      const q = r.ent(2, 5), [t, v, e, m, c] = r.choix([
        [T`\sum_{k=0}^{n}\binom nk${q}^k`, `${q + 1}^n`, T`\frac{${q}^{n+1}-1}{${q - 1}}`, "C'est la somme géométrique : les coefficients binomiaux ont disparu.", `a=${q},\\ b=1`],
        [T`\sum_{k=0}^{n}\binom nk(-1)^k${q}^{n-k}`, q === 2 ? "1" : `${q - 1}^n`, `${q + 1}^n`, T`Le signe $(-1)^k$ change la valeur de $a$.`, `a=-1,\\ b=${q}`],
        [T`\sum_{k=0}^{n}\binom nk2^k${Math.max(q, 3)}^{n-k}`, `${Math.max(q, 3) + 2}^n`, `${2 * Math.max(q, 3)}^n`, T`On additionne $a$ et $b$, on ne les multiplie pas.`, `a=2,\\ b=${Math.max(q, 3)}`],
        [T`\sum_{k=0}^{n}\binom nk\frac{1}{${q}^k}`, T`\left(\frac{${q + 1}}{${q}}\right)^n`, T`\frac{2^n}{${q}^n}`, T`Quelle valeur de $a$ donne $\frac{1}{${q}^k}$ ?`, T`a=\frac{1}{${q}},\ b=1`]
      ]);
      return { enonce: T`Calcule $${t}$ en fonction de $n$.`, attendu: FN(v, [er(e, m)]), indices: [T`Pour quelles valeurs de $a$ et $b$ reconnais-tu $\binom nka^kb^{n-k}$ ?`], correction: T`C'est la formule du binôme avec $${c}$ : la somme vaut $${v}$.` };
    } },
    { niv: 2, nom: "Avec la formule du chef", gen(r) {
      const q = r.ent(2, 4), [t, v, i, c] = r.choix([
        [T`\sum_{k=1}^{n}k\binom nk`, "n\\times 2^{n-1}", T`Que devient $k\binom nk$ avec la formule du chef ?`, T`n\sum_{k=1}^{n}\binom{n-1}{k-1}`],
        [T`\sum_{k=1}^{n}k\binom nk${q}^{k-1}`, `n${q + 1}^{n-1}`.replace("n", "n\\times "), T`Que devient $k\binom nk$ avec la formule du chef ?`, T`n\sum_{k=1}^{n}\binom{n-1}{k-1}${q}^{k-1}`],
        [T`\sum_{k=0}^{n}\frac{1}{k+1}\binom nk`, T`\frac{2^{n+1}-1}{n+1}`, T`La formule du chef au rang suivant s'écrit $(k+1)\binom{n+1}{k+1}=(n+1)\binom nk$. Que devient $\frac{1}{k+1}\binom nk$ ?`, T`\frac{1}{n+1}\sum_{k=0}^{n}\binom{n+1}{k+1}`]
      ]);
      return { enonce: T`Calcule $${t}$ pour $n\geqslant1$.`, attendu: FN(v, []), indices: [i, "Décale l'indice, puis cherche la formule du binôme. Manque-t-il un terme ?"], correction: T`La somme s'écrit $${c}$. Après un décalage d'indice, la formule du binôme donne $${v}$.` };
    } },
    { niv: 2, nom: "Terme constant", gen(r) {
      const a = r.nz(-3, 3), m = r.ent(2, 3), t = r.oui(), n = t ? 2 * m : 3 * m, k = t ? m : 2 * m;     // (x+a/x)^{2m} ; (x+a/x²)^{3m}
      const v = binom(n, k) * a ** (n - k);
      return { enonce: T`Quel est le terme constant (sans $x$) dans le développement de $\left(x${a < 0 ? "-" : "+"}\frac{${Math.abs(a)}}{${t ? "x" : "x^2"}}\right)^${n}$, pour $x\neq0$ ?`, attendu: NB(v, v === binom(n, k) ? [] : [er(String(binom(n, k)), T`N'oublie pas la puissance de $${a}$.`)]), indices: [T`Dans le terme général, quel est l'exposant de $x$ ? Quand vaut-il $0$ ?`], correction: T`Le terme de rang $k$ contient $x^k\times x^{-${t ? "" : "2"}(${n}-k)}=x^{${t ? `2k-${n}` : `3k-${2 * n}`}}$. L'exposant est nul pour $k=${k}$. Le terme vaut $\binom{${n}}{${k}}\times${pn(a)}^{${n - k}}=${v}$.` };
    } },
    { niv: 2, nom: "Remettre une démonstration dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Montrer que $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$.`, l: [T`On calcule de deux façons le coefficient de $x^n$ dans $(1+x)^{2n}$.`, T`D'un côté, la formule du binôme donne $\binom{2n}{n}$.`, T`De l'autre, $(1+x)^{2n}=(1+x)^n(1+x)^n$. Pour obtenir $x^n$, on multiplie un terme en $x^k$ par un terme en $x^{n-k}$.`, T`Le coefficient de $x^n$ est donc $\sum_{k=0}^{n}\binom nk\binom{n}{n-k}$.`, T`Par symétrie, $\binom{n}{n-k}=\binom nk$ : on obtient $\sum_{k=0}^{n}\binom nk^2$.`], x: [[T`On élève au carré l'égalité $\sum_{k=0}^{n}\binom nk=2^n$.`, "Le carré d'une somme n'est pas la somme des carrés."]] },
        { e: T`Montrer que, pour $1\leqslant k\leqslant n$, $k\binom nk=n\binom{n-1}{k-1}$.`, l: [T`Soit $k$ et $n$ deux entiers tels que $1\leqslant k\leqslant n$.`, T`On a $k\binom nk=\frac{k\times n!}{k!(n-k)!}$.`, T`Comme $k!=k\times(k-1)!$, on simplifie par $k$ : on obtient $\frac{n!}{(k-1)!(n-k)!}$.`, T`Or $n!=n\times(n-1)!$ et $n-k=(n-1)-(k-1)$.`, T`On reconnaît $n\binom{n-1}{k-1}$.`], x: [[T`On simplifie par $k!$ en haut et en bas.`, T`$k!$ n'est pas en facteur au numérateur.`]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Quelle phrase annonce la méthode ou introduit les objets ?"]);
    } }
  ],
  rediger: [
    { id: "carres-chef", titre: T`Une somme avec $k^2$`, minutes: 20,
      enonce: T`Soit $n\geqslant2$.<br>1. Montrer que, pour $2\leqslant k\leqslant n$, $k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}$.<br>2. En déduire $\sum_{k=0}^{n}k(k-1)\binom nk$, puis $\sum_{k=0}^{n}k^2\binom nk$.<br>3. Retrouver ces deux sommes en dérivant deux fois la fonction $x\mapsto(1+x)^n$.`,
      indices: [T`Question 1 : combien de fois peux-tu appliquer la formule du chef ?`, T`Question 2 : comment écrire $k^2$ à l'aide de $k(k-1)$ ?`, T`Question 3 : développe d'abord $(1+x)^n$. En quel réel faut-il se placer ?`],
      corrige: [
        T`<strong>1.</strong> $k\binom nk=n\binom{n-1}{k-1}$, donc $k(k-1)\binom nk=n(k-1)\binom{n-1}{k-1}=n(n-1)\binom{n-2}{k-2}$, en appliquant deux fois la formule du chef.`,
        T`<strong>2.</strong> Les termes $k=0$ et $k=1$ sont nuls. Donc $\sum_{k=0}^{n}k(k-1)\binom nk=n(n-1)\sum_{k=2}^{n}\binom{n-2}{k-2}=n(n-1)2^{n-2}$. Comme $k^2=k(k-1)+k$ et $\sum_{k=0}^{n}k\binom nk=n2^{n-1}$, la seconde somme vaut $n(n-1)2^{n-2}+n2^{n-1}=n(n+1)2^{n-2}$.`,
        T`<strong>3.</strong> $(1+x)^n=\sum_{k=0}^{n}\binom nkx^k$. En dérivant : $n(1+x)^{n-1}=\sum_{k=1}^{n}k\binom nkx^{k-1}$, puis $n(n-1)(1+x)^{n-2}=\sum_{k=2}^{n}k(k-1)\binom nkx^{k-2}$. Avec $x=1$, on retrouve $n2^{n-1}$ et $n(n-1)2^{n-2}$, donc les mêmes résultats.`
      ],
      bareme: [[2, "Question 1 : j'applique deux fois la formule du chef."], [2, "Question 2 : je calcule la première somme en soignant les bornes."], [2, T`J'écris $k^2=k(k-1)+k$ et je conclus.`], [3, "Question 3 : je dérive deux fois la formule du binôme."], [1, T`Je remplace $x$ par $1$.`]] },
    { id: "bernoulli-binome", titre: T`Encadrer $\left(1+\frac1n\right)^n$`, minutes: 25,
      enonce: T`Pour $n\geqslant1$, on pose $u_n=\left(1+\frac1n\right)^n$.<br>1. Montrer que, pour $0\leqslant k\leqslant n$, $\binom nk\frac{1}{n^k}\leqslant\frac{1}{k!}$.<br>2. Montrer que, pour $k\geqslant1$, $k!\geqslant2^{k-1}$.<br>3. En déduire que $2\leqslant u_n\leqslant3$ pour tout $n\geqslant1$.`,
      indices: [T`Question 1 : écris $\binom nk=\frac{n(n-1)\cdots(n-k+1)}{k!}$. Combien de facteurs au numérateur ?`, T`Question 2 : chaque facteur de $k!$, sauf le premier, est supérieur ou égal à quel nombre ?`, T`Question 3 : quelle formule donne $u_n$ sous forme de somme ? Que dit la question 1 sur chaque terme ?`],
      corrige: [
        T`<strong>1.</strong> $\binom nk\frac{1}{n^k}=\frac{1}{k!}\times\frac{n(n-1)\cdots(n-k+1)}{n^k}$. Le numérateur du second quotient a $k$ facteurs, tous compris entre $0$ et $n$ : ce quotient est inférieur ou égal à $1$.`,
        T`<strong>2.</strong> $k!=1\times2\times3\times\cdots\times k$ : les $k-1$ derniers facteurs sont supérieurs ou égaux à $2$. Donc $k!\geqslant2^{k-1}$.`,
        T`<strong>3.</strong> $u_n=\sum_{k=0}^{n}\binom nk\frac{1}{n^k}$. Tous les termes sont positifs, et les deux premiers valent $1$ : $u_n\geqslant2$. D'autre part, $u_n\leqslant1+\sum_{k=1}^{n}\frac{1}{k!}\leqslant1+\sum_{k=1}^{n}\frac{1}{2^{k-1}}=1+2\left(1-\frac{1}{2^n}\right)\leqslant3$.`
      ],
      bareme: [[3, "Question 1 : je compte les facteurs et je les majore."], [2, "Question 2 : je justifie la minoration de la factorielle."], [1, T`Question 3 : je développe $u_n$ avec la formule du binôme.`], [1, "J'obtiens la minoration."], [3, "J'obtiens la majoration avec une somme géométrique."]] }
  ]
},
/* ================================================================== 2.4 */
"inegalites": {
  exos: [
    { niv: 1, nom: "Valeur absolue et intervalle", gen(r) {
      const c = r.ent(-5, 5), b = r.ent(1, 6), k = r.oui() ? 1 : 2, lg = r.oui(), t = k === 1 ? `x${plus(-c)}` : `2x${plus(-c)}`, a = Q(c, k), d = Q(b, k), lo = qSub(a, d), hi = qAdd(a, d);
      const I = (x, y, o) => ({ a: x, b: y, ao: o, bo: o });
      return {
        enonce: T`Résous $|${t}|${lg ? T`\leqslant ` : "<"}${b}$.`,
        attendu: { type: "intervalle", valeur: I(lo, hi, !lg), erreurs: [...(c ? [er(I(qNeg(hi), qNeg(lo), !lg), T`Quel est le centre de l'intervalle ? Vérifie avec cette valeur.`)] : []), ...(k === 2 ? [er(I(Q(c - b), Q(c + b), !lg), T`N'oublie pas de diviser par $2$.`)] : [])] },
        indices: [T`Quel encadrement de $${t}$ obtiens-tu ?`],
        correction: T`$-${b}${lg ? T`\leqslant ` : "<"}${t}${lg ? T`\leqslant ` : "<"}${b}$ équivaut à $${texQ(lo)}${lg ? T`\leqslant ` : "<"}x${lg ? T`\leqslant ` : "<"}${texQ(hi)}$ : c'est l'intervalle $${texIntervalle(I(lo, hi, !lg))}$.`
      };
    } },
    { niv: 1, nom: "Partie entière", gen(r) {
      const d = r.ent(3, 9), q = r.ent(-6, 5), s = r.ent(1, d - 1), n = d * q + s;
      return { enonce: T`Calcule $\left\lfloor${texQ(Q(n, d))}\right\rfloor$.`, attendu: NB(q, [er(String(q + 1), n < 0 ? T`La partie entière est l'entier juste <strong>en dessous</strong>. Place ce nombre sur un axe.` : "C'est l'entier juste au-dessus.")]), indices: ["Entre quels entiers consécutifs se trouve ce nombre ?"], correction: T`$${q}\leqslant${texQ(Q(n, d))}<${q + 1}$, donc la partie entière est $${q}$.` };
    } },
    { niv: 1, nom: "Encadrer une expression", gen(r) {
      const a = r.ent(-4, 3), b = a + r.ent(1, 4), c = r.ent(-3, 3), d = c + r.ent(1, 4), k = r.ent(1, 3), K = k === 1 ? "" : k;
      return {
        enonce: T`On sait que $${a}\leqslant x\leqslant${b}$ et $${c}\leqslant y\leqslant${d}$. Quel est l'ensemble des valeurs possibles de $x-${K}y$ ?`,
        attendu: INT(a - k * d, b - k * c, false, false, "", a - k * c < b - k * d ? [er(interv(a - k * c, b - k * d, false, false), "On ne soustrait pas deux inégalités. Que devient la seconde quand on la multiplie par un nombre négatif ?")] : []),
        indices: [T`Quel encadrement de $-${K}y$ obtiens-tu ?`], correction: T`$${-k * d}\leqslant-${K}y\leqslant${-k * c}$. On ajoute à $${a}\leqslant x\leqslant${b}$ : $${a - k * d}\leqslant x-${K}y\leqslant${b - k * c}$. Toutes ces valeurs sont atteintes.`
      };
    } },
    { niv: 1, nom: "Inéquation avec un quotient", gen(r) {
      const a = r.ent(-5, 4), b = r.hors(-5, 5, [a]), lo = Math.min(a, b), hi = Math.max(a, b), num = a === 0 ? "x" : `x${plus(-a)}`, den = b === 0 ? "x" : `x${plus(-b)}`;
      const v = INT(lo, hi, b === lo, b === hi, "", [er(interv(lo, hi, false, false), T`Le quotient existe-t-il pour $x=${b}$ ?`), er(interv(lo, hi, true, true), T`Le quotient peut être nul. Pour quelle valeur de $x$ ?`)]);
      return { enonce: T`Résous $\frac{${num}}{${den}}\leqslant0$.`, attendu: v, indices: ["Fais un tableau de signes. Quelle valeur est interdite ?"], correction: T`Le quotient est négatif entre $${lo}$ et $${hi}$. Il s'annule en $${a}$, qui convient, et n'existe pas en $${b}$, qui est exclu : $${texIntervalle(v.valeur)}$.` };
    } },
    { niv: 2, nom: "Majorer un quotient", gen(r) {
      const m = r.ent(1, 3), b = r.ent(1, 5), c = r.ent(1, 6), d = r.ent(1, 5), v = Q(m * m + b * m + c, d);
      return {
        enonce: T`Pour $x\in[0\,;\,${m}]$, on majore le numérateur de $\left|\frac{x^2-${b === 1 ? "" : b}x+${c}}{x+${d}}\right|$ avec l'inégalité triangulaire et on minore le dénominateur. Quel majorant obtient-on ?`,
        attendu: NB(texQ(v), [er(texQ(Q(m * m + b * m + c, m + d)), "Pour majorer un quotient, faut-il majorer ou minorer le dénominateur ?"), er(texQ(Q(Math.abs(m * m - b * m + c), d)), T`L'inégalité triangulaire transforme $-${b === 1 ? "" : b}x$ en $+${b === 1 ? "" : b}|x|$.`)]),
        indices: [T`Quel est le plus grand numérateur possible, avec des signes $+$ partout ?`, T`Quelle est la plus petite valeur de $x+${d}$ ?`],
        correction: T`$|x^2-${b === 1 ? "" : b}x+${c}|\leqslant x^2+${b === 1 ? "" : b}|x|+${c}\leqslant${m * m}+${b * m}+${c}=${m * m + b * m + c}$, et $x+${d}\geqslant${d}$. Le quotient est majoré par $${texQ(v)}$.`
      };
    } },
    { niv: 2, nom: "Équation avec une partie entière", gen(r) {
      const a = r.ent(2, 5), b = r.ent(-4, 4), k = r.ent(-4, 5), lo = Q(k - b, a), hi = Q(k + 1 - b, a);
      const v = { type: "intervalle", valeur: { a: lo, b: hi, ao: false, bo: true }, erreurs: [er({ a: lo, b: hi, ao: false, bo: false }, T`Que vaut la partie entière à la borne de droite ?`)] };
      return { enonce: T`Résous $\left\lfloor${affine(a, b)}\right\rfloor=${k}$.`, attendu: v, indices: [T`Que signifie $\lfloor y\rfloor=${k}$ pour le réel $y$ ?`], correction: T`$${k}\leqslant${affine(a, b)}<${k + 1}$ équivaut à $${texQ(lo)}\leqslant x<${texQ(hi)}$ : c'est l'intervalle $${texIntervalle(v.valeur)}$.` };
    } },
    { niv: 2, nom: "Comparer deux distances", gen(r) {
      const a = r.ent(-6, 4), d = r.ent(1, 5), b = a + d, g = r.oui(), m = Q(a + b, 2), f = v => v === 0 ? "|x|" : `|x${plus(-v)}|`;
      const v = { type: "intervalle", valeur: g ? { a: -Infinity, b: m, ao: true, bo: false } : { a: m, b: Infinity, ao: false, bo: true }, erreurs: [er(g ? { a: m, b: Infinity, ao: false, bo: true } : { a: -Infinity, b: m, ao: true, bo: false }, T`Teste avec $x=${a}$.`)] };
      return { enonce: T`Résous $${g ? f(a) : f(b)}\leqslant${g ? f(b) : f(a)}$.`, attendu: v, indices: [T`Traduis avec des distances : $x$ est plus proche de quel nombre ?`], correction: T`$x$ est au moins aussi proche de $${g ? a : b}$ que de $${g ? b : a}$. Le milieu est $${texQ(m)}$. L'ensemble des solutions est $${texIntervalle(v.valeur)}$. On peut aussi élever au carré, car les deux membres sont positifs.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tous réels $x$ et $y$, $|x-y|\leqslant|x|+|y|$.`, true, T`C'est l'inégalité triangulaire avec $-y$ à la place de $y$, car $|-y|=|y|$.`],
      [T`Pour tous réels $x$ et $y$, $|x-y|\leqslant|x|-|y|$.`, false, T`Avec $x=0$ et $y=1$ : $1$ à gauche, $-1$ à droite.`],
      [T`Si $a\leqslant b$, alors $a^2\leqslant b^2$.`, false, T`Avec $a=-2$ et $b=1$ : $4>1$.`],
      [T`Si $|a|\leqslant|b|$, alors $a^2\leqslant b^2$.`, true, T`On élève au carré deux nombres positifs, et $|a|^2=a^2$.`],
      [T`Si $a<b$ et $ab\neq0$, alors $\frac1a>\frac1b$.`, false, T`Avec $a=-1$ et $b=1$ : $-1<1$.`],
      [T`Pour tout réel $x$, $\lfloor2x\rfloor=2\lfloor x\rfloor$.`, false, T`Avec $x=\frac12$ : $1$ à gauche, $0$ à droite.`],
      [T`Pour tout réel $x$, $\lfloor x+1\rfloor=\lfloor x\rfloor+1$.`, true, T`Si $n\leqslant x<n+1$, alors $n+1\leqslant x+1<n+2$.`],
      [T`Pour tout réel $x$, $\lfloor-x\rfloor=-\lfloor x\rfloor$.`, false, T`Avec $x=\frac12$ : $-1$ à gauche, $0$ à droite.`],
      [T`Si $x\leqslant y$, alors $\lfloor x\rfloor\leqslant\lfloor y\rfloor$.`, true, T`$\lfloor x\rfloor$ est un entier inférieur ou égal à $x$, donc à $y$. Or $\lfloor y\rfloor$ est le plus grand entier inférieur ou égal à $y$.`],
      [T`Si $0\leqslant a\leqslant b$ et $0\leqslant c\leqslant d$, alors $a-c\leqslant b-d$.`, false, T`Avec $a=b=1$, $c=0$ et $d=1$ : $1$ à gauche, $0$ à droite.`]
    ], { faux: "Cherche un contre-exemple avec 0, 1, un négatif ou un demi.", indice: "Teste avec des nombres négatifs, puis avec un nombre à virgule." }) }
  ],
  rediger: [
    { id: "moyennes", titre: "Trois moyennes", minutes: 20,
      enonce: T`Soit $a$ et $b$ deux réels tels que $0<a\leqslant b$. On pose $A=\frac{a+b}{2}$, $G=\sqrt{ab}$ et $H=\frac{2ab}{a+b}$.<br>1. Montrer que $a\leqslant H\leqslant G\leqslant A\leqslant b$.<br>2. Dans quel cas a-t-on $G=A$ ?<br>3. En déduire que, pour tous réels strictement positifs $x$ et $y$, $(x+y)\left(\frac1x+\frac1y\right)\geqslant4$.`,
      indices: [T`Pour comparer $G$ et $A$, quel est le signe de $A-G$ ? Fais apparaître un carré.`, T`Quel lien y a-t-il entre les trois nombres $H$, $G$ et $A$ ?`, T`Question 3 : que dit $H\leqslant A$ ?`],
      corrige: [
        T`<strong>1.</strong> $A-G=\frac{a-2\sqrt{ab}+b}{2}=\frac{(\sqrt b-\sqrt a)^2}{2}\geqslant0$, donc $G\leqslant A$. De plus $H=\frac{G^2}{A}=G\times\frac GA\leqslant G$, car $0<\frac GA\leqslant1$.`,
        T`$A\leqslant\frac{b+b}{2}=b$. Enfin $H=\frac{2ab}{a+b}\geqslant\frac{2ab}{2b}=a$, car $0<a+b\leqslant2b$. D'où $a\leqslant H\leqslant G\leqslant A\leqslant b$.`,
        T`<strong>2.</strong> $G=A$ équivaut à $(\sqrt b-\sqrt a)^2=0$, c'est-à-dire à $a=b$.`,
        T`<strong>3.</strong> $H\leqslant A$ s'écrit $\frac{2xy}{x+y}\leqslant\frac{x+y}{2}$. On multiplie par $\frac{2(x+y)}{xy}>0$ : $4\leqslant\frac{(x+y)^2}{xy}=(x+y)\left(\frac1x+\frac1y\right)$.`
      ],
      bareme: [[3, T`Question 1 : je montre $G\leqslant A$ avec un carré.`], [2, T`Je montre $H\leqslant G$.`], [2, "Je montre les deux inégalités extrêmes en justifiant les signes."], [1, "Question 2 : je trouve le cas d'égalité."], [2, "Question 3 : je me ramène à l'inégalité entre les moyennes."]] },
    { id: "entiere-emboitee", titre: "Deux identités avec la partie entière", minutes: 25,
      enonce: T`1. Soit $x\in\mathbb{R}$. Montrer que $\lfloor x\rfloor+\left\lfloor x+\frac12\right\rfloor=\lfloor2x\rfloor$.<br>2. Soit $x\in\mathbb{R}$ et $n\in\mathbb{N}^*$. Montrer que $\left\lfloor\frac{\lfloor nx\rfloor}{n}\right\rfloor=\lfloor x\rfloor$.`,
      indices: [T`Question 1 : pose $m=\lfloor x\rfloor$. Où faut-il couper l'intervalle $[m\,;\,m+1[$ ?`, T`Question 2 : pose $m=\lfloor x\rfloor$. Quel encadrement de $nx$ obtiens-tu ? Que dire de l'entier $\lfloor nx\rfloor$ ?`],
      corrige: [
        T`<strong>1.</strong> Posons $m=\lfloor x\rfloor$ : $m\leqslant x<m+1$. <strong>Premier cas :</strong> $m\leqslant x<m+\frac12$. Alors $m+\frac12\leqslant x+\frac12<m+1$, donc le membre de gauche vaut $m+m=2m$. Et $2m\leqslant2x<2m+1$, donc $\lfloor2x\rfloor=2m$.`,
        T`<strong>Second cas :</strong> $m+\frac12\leqslant x<m+1$. Alors $m+1\leqslant x+\frac12<m+\frac32$ : le membre de gauche vaut $m+(m+1)=2m+1$. Et $2m+1\leqslant2x<2m+2$, donc $\lfloor2x\rfloor=2m+1$.`,
        T`<strong>2.</strong> Posons $m=\lfloor x\rfloor$. De $m\leqslant x<m+1$, on déduit $nm\leqslant nx<nm+n$. L'entier $nm$ est inférieur ou égal à $nx$, donc $nm\leqslant\lfloor nx\rfloor$. Et $\lfloor nx\rfloor\leqslant nx<nm+n$. On divise par $n>0$ : $m\leqslant\frac{\lfloor nx\rfloor}{n}<m+1$. Donc $\left\lfloor\frac{\lfloor nx\rfloor}{n}\right\rfloor=m$.`
      ],
      bareme: [[1, T`Question 1 : j'introduis $m=\lfloor x\rfloor$ avec son encadrement.`], [2, "Je distingue deux cas selon la moitié de l'intervalle."], [2, "Je calcule les trois parties entières dans chaque cas."], [2, T`Question 2 : j'encadre $nx$.`], [2, T`Je justifie que $nm\leqslant\lfloor nx\rfloor$.`], [1, T`Je divise par $n$ et je conclus.`]] }
  ]
},
/* ================================================================== 2.5 */
"systemes": {
  exos: [
    { niv: 1, nom: "Deux équations, deux inconnues", gen(r) {
      const x = r.ent(-5, 5), y = r.nz(-5, 5), [a, b, c, d] = r.choix([[2, 1, 1, -1], [3, 2, 1, 1], [2, -3, 1, 1], [1, 2, 3, -1], [2, 5, 1, 2], [3, -2, 2, 1]]), e = a * x + b * y, f = c * x + d * y;
      return { enonce: T`Résous $${SYS([`${lin([a, b])}=${e}`, `${lin([c, d])}=${f}`])}$`, attendu: CPL(x, y, x !== y ? [er(`${y};${x}`, T`Dans quel ordre faut-il donner $x$ et $y$ ?`)] : [], { prefixe: "(x\\,;\\,y)=" }), indices: ["Quelle combinaison des deux lignes élimine une inconnue ?"], correction: T`$${lin([a * d - b * c])}=${d * e - b * f}$ en éliminant $y$, donc $x=${x}$. On remplace : $y=${y}$.` };
    } },
    { niv: 1, nom: "Choisir l'opération", gen(r) {
      const p = r.oui() ? 1 : 2, k = r.nz(-4, 4), a = [p, r.nz(-3, 3), r.nz(-3, 3)], b = [p * k, r.nz(-4, 4), r.nz(-4, 4)], s = r.ent(-6, 6), t = r.ent(-6, 6);
      return { enonce: T`Dans le système $${SYS([`${lin(a)}=${s}`, `${lin(b)}=${t}`])}$ on veut éliminer $x$ de la deuxième ligne avec $L_2\leftarrow L_2+\lambda L_1$. Que vaut $\lambda$ ?`, attendu: NB(-k, [er(String(k), T`Calcule le nouveau coefficient de $x$ : est-il nul ?`)], { prefixe: T`\lambda=` }), indices: [T`Quel est le coefficient de $x$ dans $L_2+\lambda L_1$ ?`], correction: T`Le coefficient de $x$ devient $${p * k}+${p === 1 ? "" : p}\lambda$. Il est nul pour $\lambda=${-k}$.` };
    } },
    { niv: 1, nom: "Combien de solutions ?", gen(r) {
      const a = r.ent(1, 4), b = r.nz(-4, 4), c = r.nz(-6, 6), k = r.choix([2, 3, -1, -2]), v = r.ent(0, 2);
      const l2 = v === 0 ? [k * a, k * b + 1, k * c] : [k * a, k * b, v === 1 ? k * c + r.choix([1, 2, -1]) : k * c], R = ["Une seule", "Aucune", "Une infinité"];
      return { enonce: T`Combien de solutions a le système $${SYS([`${lin([a, b])}=${c}`, `${lin(l2.slice(0, 2))}=${l2[2]}`])}$ ?`, attendu: { type: "qcm", choix: R, valeur: v, erreurs: R.map((_, i) => i === v ? null : er(i, [T`Que donne $L_2${lin([-k], ["L_1"]).replace(/^(?!-)/, "+")}$ ?`, "Les deux droites sont-elles parallèles ? Ont-elles un point commun ?", "Les deux équations sont-elles proportionnelles jusqu'au bout ?"][i])).filter(Boolean) }, indices: [T`Quelle opération élimine $x$ ? Que devient la deuxième ligne ?`], correction: `<strong>${R[v]}.</strong> ` + [T`Les coefficients de $x$ et $y$ ne sont pas proportionnels : les droites sont sécantes.`, T`Les premiers membres sont proportionnels, pas les seconds : après $L_2${lin([-k], ["L_1"]).replace(/^(?!-)/, "+")}$, on obtient $0=${l2[2] - k * c}$. Les droites sont strictement parallèles.`, T`La deuxième ligne est la première multipliée par $${k}$ : les deux droites sont confondues.`][v] };
    } },
    { niv: 1, nom: "Trois équations, trois inconnues", gen(r) {
      const v = [r.ent(-3, 4), r.ent(-3, 4), r.ent(-3, 4)], M = r.choix([[[1, 1, 1], [1, -1, 2], [2, 1, -1]], [[1, 2, -1], [2, 1, 1], [-1, 1, 1]], [[1, -1, 1], [2, 1, 1], [1, 2, -1]], [[1, 1, -2], [1, 2, 1], [2, 1, 1]], [[1, -2, 1], [2, 1, -1], [1, 1, 1]]]);
      const s = M.map(l => l.reduce((t, c, i) => t + c * v[i], 0));
      return { enonce: T`Résous $${SYS(M.map((l, i) => `${lin(l)}=${s[i]}`))}$`, attendu: NUP(v, [], { prefixe: "(x\\,;\\,y\\,;\\,z)=" }), indices: [T`Avec quelles opérations élimines-tu $x$ dans les lignes $2$ et $3$ ?`, "Une fois le système triangulaire, par quelle ligne commencer ?"], correction: T`$L_2\leftarrow L_2${plus(-M[1][0])}L_1$ et $L_3\leftarrow L_3${plus(-M[2][0])}L_1$ éliminent $x$. `.replace(/([+-])1L/g, "$1L") + T`Il reste un système en $y$ et $z$, qui donne $y=${v[1]}$ et $z=${v[2]}$, puis $x=${v[0]}$. Vérifie dans les trois équations.` };
    } },
    { niv: 2, nom: "Valeurs critiques d'un paramètre", gen(r) {
      const k = r.ent(2, 5), t = r.oui(), d = r.choix([[1, k * k], [k, k]]), [a, b] = d;
      return {
        enonce: T`Pour quelles valeurs du réel $m$ le système $${SYS([`mx+${a === 1 ? "" : a}y=1`, `${b}x+my=2`])}$ n'a-t-il pas une solution unique ?`,
        attendu: { type: "solutions", valeur: `${-k};${k}`, lettre: "m", erreurs: [er(String(k), T`Il y a une autre valeur : que vaut $(-${k})^2$ ?`)] },
        indices: [T`À quelle condition sur $ad-bc$ la solution est-elle unique ?`], correction: T`$ad-bc=m\times m-${a}\times${b}=m^2-${k * k}$. Il s'annule pour $m=${k}$ et $m=-${k}$.`
      };
    } },
    { niv: 2, nom: "Une droite de solutions", gen(r) {
      const p = r.nz(-3, 3), q = r.nz(-4, 4), s = r.nz(-3, 3), t = r.nz(-4, 4), [a, b, c, d] = r.choix([[1, 1, 1, 2], [1, -1, 2, -1], [1, 2, 1, 3], [1, 1, 2, 3]]);   // x = p z + q ; y = s z + t
      const l1 = [a, b, -(a * p + b * s)], l2 = [c, d, -(c * p + d * s)], e = a * q + b * t, f = c * q + d * t;
      return {
        enonce: T`Le système $${SYS([`${lin(l1)}=${e}`, `${lin(l2)}=${f}`])}$ a une infinité de solutions. Exprime $x$ en fonction de $z$.`,
        attendu: FN(affine(p, q, "z"), [er(affine(s, t, "z"), T`C'est l'expression de $y$.`)].filter(() => p !== s || q !== t), { lettre: "z", points: [-2, -1, 0, 1, 2, 3], prefixe: "x=" }),
        indices: [T`Traite $z$ comme un nombre connu. Quel système en $x$ et $y$ obtiens-tu ?`], correction: T`En gardant $z$ comme paramètre, on résout le système en $x$ et $y$ : $x=${affine(p, q, "z")}$ et $y=${affine(s, t, "z")}$. Les solutions forment une droite de l'espace.`
      };
    } },
    { niv: 2, nom: "Rendre un système compatible", gen(r) {
      const a = [1, r.nz(-2, 3), r.nz(-3, 3)], b = [2, r.hors(-3, 3, [0, 2 * a[1]]), r.nz(-2, 2)], u = r.ent(1, 3), v = r.choix([-1, 1, 2]), c = a.map((x, i) => u * x + v * b[i]), s = r.ent(-4, 5), t = r.ent(-4, 5), w = u * s + v * t;
      return {
        enonce: T`Pour quelle valeur de $c$ le système $${SYS([`${lin(a)}=${s}`, `${lin(b)}=${t}`, `${lin(c)}=c`])}$ a-t-il des solutions ?`,
        attendu: NB(w, [er(String(s + t), T`La troisième ligne est-elle vraiment la somme des deux premières ?`)].filter(() => w !== s + t), { prefixe: "c=" }),
        indices: ["Le premier membre de la troisième ligne est-il une combinaison des deux autres ?"], correction: T`Le premier membre de $L_3$ est celui de $${u === 1 ? "" : u}L_1${v < 0 ? "-" : "+"}${Math.abs(v) === 1 ? "" : Math.abs(v)}L_2$. Il faut donc $c=${u}\times${pn(s)}${v < 0 ? "-" : "+"}${Math.abs(v)}\times${pn(t)}=${w}$. Sinon, une ligne devient $0=k$ avec $k\neq0$.`
      };
    } },
    { niv: 2, nom: "Une parabole par trois points", gen(r) {
      const a = r.nz(-3, 3), b = r.ent(-4, 4), c = r.ent(-5, 5), X = r.choix([[-1, 0, 1], [0, 1, 2], [-1, 1, 2], [1, 2, 3]]), f = x => a * x * x + b * x + c;
      return {
        enonce: T`La parabole d'équation $y=ax^2+bx+c$ passe par les points $${X.map(x => T`(${x}\,;\,${f(x)})`).join("$, $")}$. Trouve $a$, $b$ et $c$.`,
        attendu: NUP([a, b, c], [], { prefixe: "(a\\,;\\,b\\,;\\,c)=" }), indices: ["Quelle équation chaque point donne-t-il ? Quelles sont les inconnues ?"],
        correction: T`On résout $${SYS(X.map(x => `${lin([x * x, x, 1], ["a", "b", "c"])}=${f(x)}`))}$ : $a=${a}$, $b=${b}$ et $c=${c}$.`
      };
    } }
  ],
  rediger: [
    { id: "discussion", titre: "Un système à discuter", minutes: 25,
      enonce: T`Soit $m$ un réel. Résoudre, selon la valeur de $m$, le système $\begin{cases}mx+y+z=1\\ x+my+z=1\\ x+y+mz=1\end{cases}$`,
      indices: [T`Les trois lignes se ressemblent. Que donne leur somme ?`, T`Que donnent $L_1-L_2$ et $L_2-L_3$ ?`, T`Pour quelles valeurs de $m$ ne peux-tu pas diviser ?`],
      corrige: [
        T`$L_1-L_2$ donne $(m-1)(x-y)=0$ et $L_2-L_3$ donne $(m-1)(y-z)=0$.`,
        T`<strong>Si $m=1$ :</strong> les trois équations sont identiques : $x+y+z=1$. Les solutions sont les triplets $(1-y-z,\ y,\ z)$, avec $y$ et $z$ réels : c'est un plan.`,
        T`<strong>Si $m\neq1$ :</strong> $x=y=z$, et la première ligne devient $(m+2)x=1$. <strong>Si de plus $m=-2$ :</strong> on obtient $0=1$, il n'y a pas de solution. <strong>Sinon :</strong> $x=y=z=\frac{1}{m+2}$, et ce triplet vérifie bien les trois équations.`,
        T`<strong>Conclusion.</strong> Une infinité de solutions si $m=1$, aucune si $m=-2$, une seule sinon.`
      ],
      bareme: [[2, "Je combine les lignes sans multiplier par une expression qui peut s'annuler."], [2, T`Je traite le cas $m=1$ et je décris toutes les solutions.`], [2, T`Pour $m\neq1$, j'obtiens $x=y=z$.`], [2, T`Je traite le cas $m=-2$.`], [1, "Je donne la solution dans le cas général."], [1, "Je conclus en trois cas."]] },
    { id: "trois-plans", titre: "Trois plans qui se rencontrent", minutes: 20,
      enonce: T`Soit $k$ un réel et les plans d'équations $x+y+z=3$, $x-y+2z=2$ et $3x+y+4z=k$.<br>1. Résoudre le système formé par les deux premières équations. Quelle est la nature de l'ensemble obtenu ?<br>2. Pour quelle valeur de $k$ les trois plans ont-ils un point commun ? Que vaut alors leur intersection ?<br>3. Décrire la situation dans les autres cas.`,
      indices: [T`Question 1 : quelle inconnue prendre comme paramètre ?`, T`Question 2 : remplace dans la troisième équation. Que devient le paramètre ?`],
      corrige: [
        T`<strong>1.</strong> $L_1+L_2$ donne $2x+3z=5$, donc $x=\frac{5-3z}{2}$. Puis $y=3-x-z=\frac{1+z}{2}$. Les solutions sont les triplets $\left(\frac{5-3z}{2},\ \frac{1+z}{2},\ z\right)$, avec $z\in\mathbb{R}$ : c'est la droite passant par $\left(\frac52,\ \frac12,\ 0\right)$ et dirigée par le vecteur de coordonnées $(-3,\ 1,\ 2)$.`,
        T`<strong>2.</strong> On remplace : $3x+y+4z=\frac{15-9z+1+z+8z}{2}=8$. L'équation devient $8=k$. Les trois plans ont un point commun si et seulement si $k=8$. Leur intersection est alors toute la droite trouvée. On remarque que la troisième équation est $2L_1+L_2$.`,
        T`<strong>3.</strong> Si $k\neq8$, le système n'a pas de solution. Les plans se coupent deux à deux selon des droites parallèles : le troisième plan est parallèle à la droite commune aux deux premiers.`
      ],
      bareme: [[3, "Question 1 : je résous avec un paramètre."], [1, "Je reconnais une droite et je donne un point et un vecteur directeur."], [3, T`Question 2 : je remplace et je trouve la valeur de $k$.`], [1, "Je précise que l'intersection est la droite entière."], [2, "Question 3 : je décris le cas incompatible."]] }
  ]
},
/* ================================================================== 2.6 */
"cercle": {
  exos: [
    { niv: 1, nom: "Valeur exacte après des tours", gen(r) {
      const [d, k] = r.choix([[6, 1], [6, 5], [6, 7], [6, 11], [4, 1], [4, 3], [4, 5], [4, 7], [3, 1], [3, 2], [3, 4], [3, 5]]), n = k + 2 * d * r.nz(-2, 2), co = r.oui(), ref = { 6: ["\\frac{\\sqrt{3}}{2}", "\\frac{1}{2}"], 4: ["\\frac{\\sqrt{2}}{2}", "\\frac{\\sqrt{2}}{2}"], 3: ["\\frac{1}{2}", "\\frac{\\sqrt{3}}{2}"] }[d];
      const a = k * Math.PI / d, s = Math.sign(co ? Math.cos(a) : Math.sin(a)), v = (s < 0 ? "-" : "") + ref[co ? 0 : 1], w = ref[co ? 1 : 0];
      return { enonce: T`Donne la valeur exacte de $${co ? T`\cos` : T`\sin`}\left(${PIF(n, d)}\right)$.`, attendu: RE(v, w !== ref[co ? 0 : 1] ? [er((s < 0 ? "-" : "") + w, "Tu as peut-être échangé sinus et cosinus.")] : []), indices: [T`Combien de tours complets peux-tu enlever ?`, "Dans quel quart de cercle se trouve le point ?"], correction: T`$${PIF(n, d)}\equiv${PIF(k, d)}\ [2\pi]$. On lit sur le cercle : $${v}$.` };
    } },
    { niv: 1, nom: "Simplifier avec les angles associés", gen(r) {
      const C = [[T`\cos(-x)`, "c", 1], [T`\cos(\pi-x)`, "c", -1], [T`\cos(\pi+x)`, "c", -1], [T`\sin\left(\frac{\pi}{2}-x\right)`, "c", 1], [T`\sin\left(\frac{\pi}{2}+x\right)`, "c", 1], [T`\sin(\pi-x)`, "s", 1], [T`\sin(\pi+x)`, "s", -1], [T`\sin(-x)`, "s", -1], [T`\cos\left(\frac{\pi}{2}-x\right)`, "s", 1], [T`\cos\left(\frac{\pi}{2}+x\right)`, "s", -1]];
      const t = r.choix(["c", "s"]), [A, B] = r.melange(C.filter(x => x[1] === t)).slice(0, 2), a = r.ent(2, 4), b = r.nz(-3, 3), S = a * A[2] + b * B[2], f = t === "c" ? T`\cos(x)` : T`\sin(x)`;
      const E = S === 0 ? "0" : (S === 1 ? "" : S === -1 ? "-" : S) + f;
      return { enonce: T`Simplifie $${a}${A[0]}${b < 0 ? "-" : "+"}${Math.abs(b) === 1 ? "" : Math.abs(b)}${B[0]}$.`, attendu: FN(E, a + b !== S ? [er(a + b === 0 ? "0" : (a + b === 1 ? "" : a + b === -1 ? "-" : a + b) + f, "Vérifie les signes sur le cercle, avec un petit angle.")] : [], PX), indices: [T`Où sont les deux angles de l'expression sur le cercle, quand $x$ est petit ?`], correction: T`$${A[0]}=${A[2] < 0 ? "-" : ""}${f}$ et $${B[0]}=${B[2] < 0 ? "-" : ""}${f}$. On obtient $${E}$.` };
    } },
    { niv: 1, nom: "Mesure principale", gen(r) {
      const d = r.choix([3, 4, 5, 6, 7]), k = r.hors(1 - d, d - 1, [0]), t = r.nz(-4, 4), n = k + 2 * d * t;
      return { enonce: T`Quel est le réel de $]-\pi\,;\,\pi]$ congru à $${PIF(n, d)}$ modulo $2\pi$ ?`, attendu: RE(PIF(k, d), [er(PIF(k + (k > 0 ? -d : d), d), T`Tu as enlevé un nombre impair de demi-tours.`), er(PIF(k + (k > 0 ? -2 * d : 2 * d), d), T`Ce réel est congru, mais il n'est pas dans l'intervalle demandé.`)]), indices: [T`Combien de fois faut-il ajouter ou retrancher $2\pi$ ?`], correction: T`$${PIF(n, d)}=${PIF(k, d)}${t < 0 ? "-" : "+"}${Math.abs(t)}\times2\pi$.` };
    } },
    { niv: 1, nom: "Trouver le cosinus à partir du sinus", gen(r) {
      const [a, b, c] = r.choix([[3, 4, 5], [5, 12, 13], [8, 15, 17], [4, 3, 5], [12, 5, 13]]), q = r.ent(0, 3), ss = q < 2 ? 1 : -1, sc = q === 0 || q === 3 ? 1 : -1, I = [T`\left[0\,;\,\frac{\pi}{2}\right]`, T`\left[\frac{\pi}{2}\,;\,\pi\right]`, T`\left[\pi\,;\,\frac{3\pi}{2}\right]`, T`\left[\frac{3\pi}{2}\,;\,2\pi\right]`][q];
      return { enonce: T`On sait que $\sin(t)=${texQ(Q(ss * a, c))}$ et $t\in${I}$. Que vaut $\cos(t)$ ?`, attendu: NB(texQ(Q(sc * b, c)), [er(texQ(Q(-sc * b, c)), T`Regarde l'intervalle : l'abscisse du point est-elle positive ou négative ?`), er(texQ(Q(c - a, c)), T`C'est $\cos^2t+\sin^2t$ qui vaut $1$, pas $\cos t+\sin t$.`)]), indices: [T`Que vaut $\cos^2(t)$ ?`, "Quel est le signe du cosinus dans cet intervalle ?"], correction: T`$\cos^2(t)=1-\frac{${a * a}}{${c * c}}=\frac{${b * b}}{${c * c}}$. Dans cet intervalle, le cosinus est ${sc > 0 ? "positif" : "négatif"} : $\cos(t)=${texQ(Q(sc * b, c))}$.` };
    } },
    { niv: 2, nom: "Équation sur un tour", gen(r) {
      const co = r.oui(), k = r.ent(1, 3), V = r.choix([[T`\frac{1}{2}`, 3, 6], [T`\frac{\sqrt{2}}{2}`, 4, 4], [T`\frac{\sqrt{3}}{2}`, 6, 3]]), s = r.signe(), d = co ? V[1] : V[2];
      let base = co ? [[1, d], [2 * d - 1, d]] : [[1, d], [d - 1, d]]; if (s < 0) base = co ? [[d - 1, d], [d + 1, d]] : [[d + 1, d], [2 * d - 1, d]];
      const l = []; for (const [n, q] of base) for (let j = 0; j < k; j++) l.push([n + 2 * q * j, q * k]); l.sort((a, b) => a[0] / a[1] - b[0] / b[1]);
      const x = k === 1 ? "x" : `${k}x`, f = co ? T`\cos` : T`\sin`;
      return {
        enonce: T`Résous dans $[0\,;\,2\pi[$ l'équation $${f}(${x})=${s < 0 ? "-" : ""}${V[0]}$.`,
        attendu: SOLPI(l, k > 1 ? [er(base.map(([n, q]) => PIF(n, q * k)).join(";"), T`Quand on divise par $${k}$, le modulo aussi est divisé : il y a d'autres solutions sur un tour.`)] : [er(PIF(...base[0]), "Il manque le second point du cercle.")]),
        indices: [T`Quels sont les deux points du cercle qui conviennent ?`, ...(k > 1 ? [T`Si $${x}$ est connu modulo $2\pi$, modulo combien connaît-on $x$ ?`] : [])],
        correction: T`$${x}\equiv${PIF(...base[0])}$ ou $${x}\equiv${PIF(...base[1])}\ [2\pi]$.${k > 1 ? T` On divise par $${k}$ : le modulo devient $${PIF(2, k)}$.` : ""} Dans $[0\,;\,2\pi[$, il y a $${l.length}$ solutions : $${l.map(z => PIF(...z)).join("$, $")}$.`
      };
    } },
    { niv: 2, nom: "Compter les solutions", gen(r) {
      const n = r.ent(2, 6), co = r.oui(), c = r.choix([T`\frac{1}{3}`, "1", "-1", "0", T`\frac{5}{4}`, T`-\frac{2}{7}`]), v = c === T`\frac{5}{4}` ? 0 : /^-?1$/.test(c) ? n : 2 * n;
      return { enonce: T`Combien l'équation $${co ? T`\cos` : T`\sin`}(${n}x)=${c}$ a-t-elle de solutions dans $[0\,;\,2\pi[$ ?`, attendu: NB(v, [er(String(v === 0 ? 2 * n : v === n ? 2 * n : 2), v === 0 ? T`Quelles valeurs un cosinus ou un sinus peut-il prendre ?` : v === n ? "Combien de points du cercle ont cette coordonnée ?" : T`Quand $x$ fait un tour, combien de tours fait $${n}x$ ?`)]), indices: [T`Quand $x$ parcourt $[0\,;\,2\pi[$, combien de tours fait $${n}x$ ?`, "Sur un tour, combien de points conviennent ?"], correction: v === 0 ? T`$${c}>1$ : aucune solution.` : T`$${n}x$ fait $${n}$ tours complets. À chaque tour, ${v === n ? "un seul point convient" : "deux points conviennent"} : $${v}$ solutions.` };
    } },
    { niv: 2, nom: "Inéquation sur un tour", gen(r) {
      const co = r.oui(), inf = r.oui(), V = r.choix([[T`\frac{1}{2}`, 3, 6], [T`\frac{\sqrt{2}}{2}`, 4, 4], [T`\frac{\sqrt{3}}{2}`, 6, 3]]), d = co ? V[1] : V[2], a = PIF(1, d), b = co ? PIF(2 * d - 1, d) : PIF(d - 1, d), I = (x, y, f = false) => T`\left[${x}\,;\,${y}\right${f ? "[" : "]"}`;
      const mil = I(a, b), ext = T`${I("0", a)}\cup${I(b, T`2\pi`, true)}`, ok = co === inf ? mil : ext, no = co === inf ? ext : mil, b2 = co ? PIF(d + 1, d) : PIF(d + 1, d), a2 = PIF(d - 1, d);
      const f3 = co ? I("0", a) : I(a2 === b ? PIF(1, 2) : a2, b2), f4 = co ? I(a2, b2) : I("0", b);
      return choixMultiple(r, T`Quelles sont les solutions de $${co ? T`\cos` : T`\sin`}(x)${inf ? T`\leqslant ` : T`\geqslant `}${V[0]}$ dans $[0\,;\,2\pi[$ ?`, `$${ok}$`, [[`$${no}$`, T`Teste avec $x=0$ : l'inégalité est-elle vraie ?`], [`$${f3}$`, "Il manque une partie du cercle, ou les bornes ne sont pas les bonnes."], [`$${f4}$`, T`Teste une borne : la valeur est-elle bien $${V[0]}$ ?`]], T`$${co ? T`\cos` : T`\sin`}(x)=${V[0]}$ pour $x=${a}$ et $x=${b}$. Sur le cercle, les points dont ${co ? "l'abscisse" : "l'ordonnée"} est ${inf ? "inférieure" : "supérieure"} ou égale à $${V[0]}$ donnent $${ok}$.`, ["Trace la droite qui correspond à la valeur demandée. Quel arc faut-il garder ?"]);
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Si $\cos a=\cos b$, alors $a\equiv b\ [2\pi]$.`, false, T`$\cos\frac\pi3=\cos\left(-\frac\pi3\right)$, et ces deux réels ne sont pas congrus.`],
      [T`Si $\cos a=\cos b$ et $\sin a=\sin b$, alors $a\equiv b\ [2\pi]$.`, true, T`$a$ et $b$ sont associés au même point du cercle.`],
      [T`Si $2a\equiv2b\ [2\pi]$, alors $a\equiv b\ [2\pi]$.`, false, T`Avec $a=\pi$ et $b=0$. On obtient seulement $a\equiv b\ [\pi]$.`],
      [T`Si $a\equiv b\ [2\pi]$, alors $3a\equiv3b\ [2\pi]$.`, true, T`Si $a=b+2k\pi$, alors $3a=3b+2(3k)\pi$.`],
      [T`Pour tout réel $x$, $\sin(x)\leqslant|\sin(x)|$ et $|\cos(x)|\leqslant1$.`, true, T`Tout nombre est inférieur ou égal à sa valeur absolue, et $\cos^2x\leqslant1$.`],
      [T`L'équation $\sin(x)=x$ a une infinité de solutions.`, false, T`Si $x$ est solution, $|x|\leqslant1$. De plus $x\mapsto x-\sin x$ est strictement croissante : $0$ est la seule solution.`],
      [T`Pour tout réel $x$, $\cos\left(x+\frac{\pi}{2}\right)=\sin(x)$.`, false, T`Avec $x=\frac\pi2$ : $\cos\pi=-1$ et $\sin\frac\pi2=1$. C'est $-\sin(x)$.`],
      [T`Si $\sin(a)=-\sin(b)$, alors $a\equiv-b\ [2\pi]$ ou $a\equiv\pi+b\ [2\pi]$.`, true, T`$-\sin(b)=\sin(-b)$, et $\pi-(-b)=\pi+b$.`]
    ], { faux: "Cherche un contre-exemple avec des angles usuels.", indice: "Fais un dessin du cercle, puis teste avec des angles usuels." }) }
  ],
  rediger: [
    { id: "trinome-trigo", titre: "Un trinôme caché", minutes: 20,
      enonce: T`1. Résoudre dans $\mathbb{R}$ l'inéquation $2X^2-3X+1\leqslant0$.<br>2. En déduire les solutions dans $[0\,;\,2\pi[$ de $2\cos^2x-3\cos x+1\leqslant0$.<br>3. Résoudre dans $\mathbb{R}$ l'équation $2\sin^2x+3\cos x-3=0$.`,
      indices: [T`Question 2 : que dit l'encadrement de $X$ quand $X=\cos x$ ? Lis-le sur le cercle.`, T`Question 3 : comment n'avoir que des cosinus ?`],
      corrige: [
        T`<strong>1.</strong> Les racines sont $\frac12$ et $1$. Le trinôme est négatif ou nul entre elles : $X\in\left[\frac12\,;\,1\right]$.`,
        T`<strong>2.</strong> L'inéquation équivaut à $\frac12\leqslant\cos x\leqslant1$, soit $\cos x\geqslant\frac12$. Sur le cercle : $x\in\left[0\,;\,\frac\pi3\right]\cup\left[\frac{5\pi}{3}\,;\,2\pi\right[$.`,
        T`<strong>3.</strong> $\sin^2x=1-\cos^2x$. L'équation devient $-2\cos^2x+3\cos x-1=0$, soit $2\cos^2x-3\cos x+1=0$. Donc $\cos x=1$ ou $\cos x=\frac12$ : $x\equiv0\ [2\pi]$, ou $x\equiv\frac\pi3\ [2\pi]$, ou $x\equiv-\frac\pi3\ [2\pi]$.`
      ],
      bareme: [[2, "Question 1 : je trouve les racines et l'intervalle."], [2, T`Question 2 : je traduis par un encadrement de $\cos x$.`], [2, "Je donne les deux intervalles avec les bons crochets."], [2, "Question 3 : je remplace le sinus et je reconnais le même trinôme."], [2, "Je donne toutes les solutions, avec leur modulo."]] },
    { id: "deux-cosinus", titre: "Une somme de deux cosinus nulle", minutes: 20,
      enonce: T`1. Résoudre dans $\mathbb{R}$ l'équation $\cos(3x)+\cos(x)=0$, en l'écrivant sous la forme $\cos(3x)=\cos(\ldots)$.<br>2. Combien y a-t-il de solutions dans $[0\,;\,2\pi[$ ? Les placer sur le cercle.<br>3. Résoudre de même $\cos(3x)+\sin(x)=0$ dans $\mathbb{R}$.`,
      indices: [T`Quel angle a pour cosinus $-\cos(x)$ ?`, T`Quand tu divises une congruence, que devient le modulo ?`, T`Question 3 : quel angle a pour cosinus $-\sin(x)$ ?`],
      corrige: [
        T`<strong>1.</strong> $-\cos(x)=\cos(\pi-x)$. L'équation équivaut à $3x\equiv\pi-x\ [2\pi]$ ou $3x\equiv x-\pi\ [2\pi]$, soit $4x\equiv\pi\ [2\pi]$ ou $2x\equiv-\pi\ [2\pi]$. Donc $x\equiv\frac\pi4\ \left[\frac\pi2\right]$ ou $x\equiv\frac\pi2\ [\pi]$.`,
        T`<strong>2.</strong> La première famille donne $\frac\pi4$, $\frac{3\pi}{4}$, $\frac{5\pi}{4}$ et $\frac{7\pi}{4}$. La seconde donne $\frac\pi2$ et $\frac{3\pi}{2}$. Il y a $6$ solutions.`,
        T`<strong>3.</strong> $-\sin(x)=\cos\left(x+\frac\pi2\right)$. L'équation équivaut à $3x\equiv x+\frac\pi2\ [2\pi]$ ou $3x\equiv-x-\frac\pi2\ [2\pi]$, soit $x\equiv\frac\pi4\ [\pi]$ ou $x\equiv-\frac\pi8\ \left[\frac\pi2\right]$.`
      ],
      bareme: [[2, T`Question 1 : j'écris $-\cos(x)=\cos(\pi-x)$ ou $\cos(\pi+x)$.`], [3, "J'obtiens les deux familles, avec le bon modulo."], [2, "Question 2 : je compte et je place les six solutions."], [1, T`Question 3 : j'écris $-\sin(x)$ comme un cosinus.`], [2, "J'obtiens les deux familles."]] }
  ]
},
/* ================================================================== 2.7 */
"formules-trigo": {
  exos: [
    { niv: 1, nom: "Valeur exacte par addition", gen(r) {
      const co = r.oui(), [n, c, s, dec] = r.choix([[1, "+", "-", T`\frac{\pi}{3}-\frac{\pi}{4}`], [5, "-", "+", T`\frac{\pi}{4}+\frac{\pi}{6}`], [7, "-", "+", T`\frac{\pi}{3}+\frac{\pi}{4}`], [11, "+", "-", T`\frac{2\pi}{3}+\frac{\pi}{4}`]]);
      const neg = co && n > 6, op = co ? c : s, v = (neg ? "-" : "") + T`\frac{\sqrt{6}${op}\sqrt{2}}{4}`;
      return { enonce: T`Donne la valeur exacte de $${co ? T`\cos` : T`\sin`}\left(${PIF(n, 12)}\right)$.`, attendu: RE(v, [er((neg ? "-" : "") + T`\frac{\sqrt{6}${op === "+" ? "-" : "+"}\sqrt{2}}{4}`, "Vérifie le signe de la formule d'addition.")]), indices: [T`Comment écrire $${PIF(n, 12)}$ avec deux angles usuels ?`], correction: T`$${PIF(n, 12)}=${dec}$. Avec la formule d'addition, on obtient $${v}$.` };
    } },
    { niv: 1, nom: "Doubler un angle", gen(r) {
      const q = r.ent(3, 7), p = r.ent(1, q - 1), co = r.oui(), v = co ? Q(2 * p * p - q * q, q * q) : Q(q * q - 2 * p * p, q * q), s = r.signe();
      return { enonce: T`On sait que $${co ? T`\cos` : T`\sin`}(a)=${texQ(Q(s * p, q))}$. Que vaut $\cos(2a)$ ?`, attendu: NB(texQ(v), [er(texQ(Q(2 * s * p, q)), T`$\cos(2a)$ n'est pas $2\cos(a)$.`), er(texQ(qNeg(v)), T`Quelle est la formule de $\cos(2a)$ avec ${co ? "un cosinus" : "un sinus"} ?`)]), indices: [T`Laquelle des trois formules de $\cos(2a)$ n'utilise que ce que tu connais ?`], correction: T`$\cos(2a)=${co ? T`2\cos^2(a)-1` : T`1-2\sin^2(a)`}=${texQ(v)}$.` };
    } },
    { niv: 1, nom: "Reconnaître une formule", gen(r) {
      const [g, b, f] = r.choix([
        [T`\cos(a)\cos(b)-\sin(a)\sin(b)`, T`\cos(a+b)`, [T`\cos(a-b)`, T`\sin(a+b)`, T`\sin(a-b)`]], [T`\sin(a)\cos(b)-\cos(a)\sin(b)`, T`\sin(a-b)`, [T`\sin(a+b)`, T`\cos(a+b)`, T`\sin(b-a)`]],
        [T`\cos(3x)\cos(x)+\sin(3x)\sin(x)`, T`\cos(2x)`, [T`\cos(4x)`, T`\sin(2x)`, T`\sin(4x)`]], [T`\sin(2x)\cos(x)+\cos(2x)\sin(x)`, T`\sin(3x)`, [T`\sin(x)`, T`\cos(3x)`, T`\cos(x)`]],
        [T`2\sin(3x)\cos(3x)`, T`\sin(6x)`, [T`\sin(9x)`, T`2\sin(6x)`, T`\cos(6x)`]], [T`\cos^2(2x)-\sin^2(2x)`, T`\cos(4x)`, ["1", T`\cos(2x)`, T`\cos^2(4x)`]], [T`1-2\sin^2\left(\frac{x}{2}\right)`, T`\cos(x)`, [T`\sin(x)`, T`\cos(2x)`, T`\cos\left(\frac{x}{4}\right)`]]
      ]);
      return choixMultiple(r, T`Quelle expression est toujours égale à $${g}$ ?`, `$${b}$`, f.map(x => [`$${x}$`, "Teste avec des valeurs simples, comme $0$ et $\\frac{\\pi}{2}$."]), T`$${g}=${b}$.`, ["Est-ce une formule d'addition ou de duplication ? Quels sont les deux angles ?"]);
    } },
    { niv: 1, nom: "Cosinus ou sinus d'une somme", gen(r) {
      const TR = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]], [A, B] = r.melange(TR).slice(0, 2), co = r.oui(), v = co ? Q(A[1] * B[1] - A[0] * B[0], A[2] * B[2]) : Q(A[0] * B[1] + A[1] * B[0], A[2] * B[2]), w = co ? Q(A[1] * B[1] + A[0] * B[0], A[2] * B[2]) : Q(A[0] * B[1] - A[1] * B[0], A[2] * B[2]);
      return { enonce: T`$a$ et $b$ sont dans $\left]0\,;\,\frac{\pi}{2}\right[$, avec $\sin(a)=${texQ(Q(A[0], A[2]))}$ et $\cos(b)=${texQ(Q(B[1], B[2]))}$. Que vaut $${co ? T`\cos` : T`\sin`}(a+b)$ ?`, attendu: NB(texQ(v), [er(texQ(w), T`C'est $${co ? T`\cos` : T`\sin`}(a-b)$. Vérifie le signe.`)]), indices: [T`Que valent $\cos(a)$ et $\sin(b)$ ? Quel est leur signe ?`], correction: T`$\cos(a)=${texQ(Q(A[1], A[2]))}$ et $\sin(b)=${texQ(Q(B[0], B[2]))}$, positifs tous les deux. Donc $${co ? T`\cos(a+b)=\cos a\cos b-\sin a\sin b` : T`\sin(a+b)=\sin a\cos b+\cos a\sin b`}=${texQ(v)}$.` };
    } },
    { niv: 2, nom: "Transformer un produit en somme", gen(r) {
      const p = r.ent(3, 6), q = r.ent(1, p - 1), k = r.ent(0, 2), L = [[T`\cos(${p}x)\cos(${q === 1 ? "" : q}x)`, T`\frac{1}{2}\left(\cos(mx)+\cos(nx)\right)`], [T`\sin(${p}x)\sin(${q === 1 ? "" : q}x)`, T`\frac{1}{2}\left(\cos(mx)-\cos(nx)\right)`], [T`\sin(${q === 1 ? "" : q}x)\cos(${p}x)`, T`\frac{1}{2}\left(\sin(nx)-\sin(mx)\right)`]][k];
      return { enonce: T`On écrit $${L[0]}=${L[1]}$, avec $0<m<n$. Donne $m$ et $n$.`, attendu: CPL(p - q, p + q, [er(`${q};${p}`, T`Ce sont les angles de départ. Que deviennent-ils dans la formule ?`)].filter(() => p - q !== q), { prefixe: "(m\\,;\\,n)=" }), indices: [T`Dans les formules, quels sont les deux angles qui apparaissent à droite ?`], correction: T`Les angles sont la différence et la somme : $m=${p}-${q}=${p - q}$ et $n=${p}+${q}=${p + q}$.` };
    } },
    { niv: 2, nom: "Angle multiple", gen(r) {
      const [t, l, v, e, c] = r.choix([
        [T`\cos(3a)`, "c", "4c^3-3c", "3c-4c^3", T`\cos(2a+a)=(2c^2-1)c-2s^2c=(2c^2-1)c-2(1-c^2)c`], [T`\sin(3a)`, "s", "3s-4s^3", "4s^3-3s", T`\sin(2a+a)=2sc\times c+(1-2s^2)s=2s(1-s^2)+s-2s^3`],
        [T`\cos(4a)`, "c", "8c^4-8c^2+1", "4c^4-4c^2+1", T`2\cos^2(2a)-1=2(2c^2-1)^2-1`]
      ]);
      return { enonce: T`On pose $c=\cos(a)$ et $s=\sin(a)$. Exprime $${t}$ en fonction de $${l}$ seulement, sous forme développée.`, attendu: { type: "expr", valeur: v, lettre: l, forme: "developpee", prefixe: `${t}=`, erreurs: [er(e, T`Vérifie avec $a=0$ ou $a=\frac{\pi}{2}$.`)] }, indices: [t.includes("4") ? T`$4a$ est le double de quel angle ?` : T`$3a=2a+a$. Quelle formule utiliser ?`, T`Comment remplacer l'autre lettre ?`], correction: T`$${c}=${v}$.` };
    } },
    { niv: 2, nom: "Moitié d'un angle", gen(r) {
      const [t, v, e, c] = r.choix([
        [T`\cos^2\left(\frac{\pi}{8}\right)`, T`\frac{2+\sqrt{2}}{4}`, T`\frac{2-\sqrt{2}}{4}`, T`\frac{1+\cos\frac{\pi}{4}}{2}`], [T`\sin^2\left(\frac{\pi}{8}\right)`, T`\frac{2-\sqrt{2}}{4}`, T`\frac{2+\sqrt{2}}{4}`, T`\frac{1-\cos\frac{\pi}{4}}{2}`],
        [T`\cos\left(\frac{\pi}{8}\right)`, T`\frac{\sqrt{2+\sqrt{2}}}{2}`, T`\frac{\sqrt{2-\sqrt{2}}}{2}`, T`\sqrt{\frac{1+\cos\frac{\pi}{4}}{2}}`], [T`\sin\left(\frac{\pi}{12}\right)\cos\left(\frac{\pi}{12}\right)`, T`\frac{1}{4}`, T`\frac{1}{2}`, T`\frac12\sin\frac{\pi}{6}`],
        [T`\cos^2\left(\frac{\pi}{12}\right)-\sin^2\left(\frac{\pi}{12}\right)`, T`\frac{\sqrt{3}}{2}`, "1", T`\cos\frac{\pi}{6}`]
      ]);
      return { enonce: T`Donne la valeur exacte de $${t}$.`, attendu: RE(v, [er(e, e === "1" ? T`C'est la somme des carrés qui vaut $1$, pas leur différence.` : "Relis la formule de duplication : le signe et le coefficient sont-ils bons ?")]), indices: [T`L'angle double est un angle usuel. Quelle formule relie les deux ?`], correction: T`$${t}=${c}=${v}$.` };
    } },
    { niv: 2, nom: "Équation à factoriser", gen(r) {
      const [t, l, c] = r.choix([
        [T`\sin(2x)=\sin(x)`, [[0, 1], [1, 3], [1, 1], [5, 3]], T`2\sin x\cos x-\sin x=\sin x(2\cos x-1)`], [T`\sin(2x)=\cos(x)`, [[1, 6], [1, 2], [5, 6], [3, 2]], T`2\sin x\cos x-\cos x=\cos x(2\sin x-1)`],
        [T`\cos(2x)=\cos(x)`, [[0, 1], [2, 3], [4, 3]], T`2\cos^2x-\cos x-1=(\cos x-1)(2\cos x+1)`], [T`\cos(2x)=\sin(x)`, [[1, 6], [5, 6], [3, 2]], T`1-2\sin^2x-\sin x=(1+\sin x)(1-2\sin x)`]
      ]);
      const sin2 = /^\\sin\(2x\)/.test(t);
      return { enonce: T`Résous dans $[0\,;\,2\pi[$ l'équation $${t}$.`, attendu: SOLPI(l, sin2 ? [er([l[1 - (l[0][0] === 0 ? 0 : 1)], l[l[0][0] === 0 ? 3 : 2]].map(z => PIF(...z)).join(";"), "Tu as sans doute divisé par une expression qui peut s'annuler. Factorise plutôt.")] : []), indices: [T`Avec une formule de duplication, peux-tu tout écrire avec les mêmes lettres ?`, "Une fois tout du même côté, peux-tu factoriser ?"], correction: T`On passe tout du même côté : $${c}=0$. Solutions : $${l.map(z => PIF(...z)).join("$, $")}$.` };
    } }
  ],
  rediger: [
    { id: "noyau-dirichlet", titre: "Une somme de cosinus", minutes: 25,
      enonce: T`Soit $x$ un réel tel que $x\not\equiv0\ [2\pi]$ et $n\in\mathbb{N}^*$. On pose $D_n=\frac12+\sum_{k=1}^{n}\cos(kx)$.<br>1. Montrer que, pour tout $k$, $2\sin\left(\frac x2\right)\cos(kx)=\sin\left(\left(k+\frac12\right)x\right)-\sin\left(\left(k-\frac12\right)x\right)$.<br>2. En déduire que $D_n=\frac{\sin\left(\left(n+\frac12\right)x\right)}{2\sin\left(\frac x2\right)}$.<br>3. Que vaut $\sum_{k=1}^{n}\cos\left(\frac{2k\pi}{n+1}\right)$ ?`,
      indices: [T`Question 1 : quelle formule transforme ce produit en somme ?`, T`Question 2 : additionne les égalités de la question 1. Que reconnais-tu ?`, T`Question 3 : quel réel $x$ choisir ? Que vaut $\left(n+\frac12\right)x$ ?`],
      corrige: [
        T`<strong>1.</strong> $\sin a\cos b=\frac12\left(\sin(a+b)+\sin(a-b)\right)$ avec $a=\frac x2$ et $b=kx$ : $2\sin\left(\frac x2\right)\cos(kx)=\sin\left(\left(k+\frac12\right)x\right)+\sin\left(\left(\frac12-k\right)x\right)$. Le sinus est impair, d'où l'égalité.`,
        T`<strong>2.</strong> On additionne pour $k$ de $1$ à $n$ : la somme est télescopique et vaut $\sin\left(\left(n+\frac12\right)x\right)-\sin\left(\frac x2\right)$. Donc $2\sin\left(\frac x2\right)D_n=\sin\left(\frac x2\right)+\sin\left(\left(n+\frac12\right)x\right)-\sin\left(\frac x2\right)=\sin\left(\left(n+\frac12\right)x\right)$. Comme $x\not\equiv0\ [2\pi]$, $\sin\left(\frac x2\right)\neq0$ : on peut diviser.`,
        T`<strong>3.</strong> Avec $x=\frac{2\pi}{n+1}$, qui n'est pas congru à $0$ modulo $2\pi$ car $n\geqslant1$ : $\left(n+\frac12\right)x=2\pi-\frac x2$, donc $\sin\left(\left(n+\frac12\right)x\right)=-\sin\left(\frac x2\right)$ et $D_n=-\frac12$. La somme cherchée vaut $D_n-\frac12=-1$.`
      ],
      bareme: [[2, "Question 1 : j'utilise la formule qui transforme un produit en somme."], [3, "Question 2 : je reconnais un télescopage."], [1, T`Je justifie que $\sin\left(\frac x2\right)\neq0$.`], [1, T`Question 3 : je choisis la bonne valeur de $x$.`], [3, "Je calcule et je conclus."]] },
    { id: "produit-viete", titre: "Un produit de cosinus", minutes: 25,
      enonce: T`Soit $x$ un réel non nul de $]-\pi\,;\,\pi[$. Pour $n\geqslant1$, on pose $P_n=\prod_{k=1}^{n}\cos\left(\frac{x}{2^k}\right)$.<br>1. Montrer que $\sin\left(\frac{x}{2^{k-1}}\right)=2\sin\left(\frac{x}{2^k}\right)\cos\left(\frac{x}{2^k}\right)$ pour tout $k\geqslant1$.<br>2. En déduire que $P_n=\frac{\sin(x)}{2^n\sin\left(\frac{x}{2^n}\right)}$.<br>3. Déterminer la limite de $(P_n)$.<br>4. Qu'obtient-on pour $x=\frac\pi2$ ? Calculer $P_1$ et $P_2$ dans ce cas.`,
      indices: [T`Question 2 : écris chaque cosinus comme un quotient de deux sinus. Le produit est-il télescopique ?`, T`Question 3 : $2^n\sin\left(\frac{x}{2^n}\right)=x\times\frac{\sin h}{h}$. Que vaut $h$ ?`],
      corrige: [
        T`<strong>1.</strong> C'est la formule $\sin(2a)=2\sin a\cos a$ avec $a=\frac{x}{2^k}$.`,
        T`<strong>2.</strong> Pour $k\geqslant1$, $0<\left|\frac{x}{2^k}\right|<\pi$, donc $\sin\left(\frac{x}{2^k}\right)\neq0$ et $\cos\left(\frac{x}{2^k}\right)=\frac12\times\frac{\sin\left(\frac{x}{2^{k-1}}\right)}{\sin\left(\frac{x}{2^k}\right)}$. Le produit est télescopique : $P_n=\frac{1}{2^n}\times\frac{\sin(x)}{\sin\left(\frac{x}{2^n}\right)}$.`,
        T`<strong>3.</strong> Posons $h=\frac{x}{2^n}$, qui tend vers $0$. $2^n\sin\left(\frac{x}{2^n}\right)=x\times\frac{\sin h}{h}\to x$. Donc $P_n\to\frac{\sin(x)}{x}$.`,
        T`<strong>4.</strong> Pour $x=\frac\pi2$, la limite est $\frac2\pi$. $P_1=\cos\frac\pi4=\frac{\sqrt2}{2}$ et $P_2=\frac{\sqrt2}{2}\times\cos\frac\pi8=\frac{\sqrt2}{2}\times\frac{\sqrt{2+\sqrt2}}{2}$. On retrouve une formule de Viète, qui date de 1593.`
      ],
      bareme: [[1, "Question 1 : je cite la formule de duplication."], [2, "Question 2 : je justifie que les sinus ne sont pas nuls."], [2, "Je reconnais un produit télescopique."], [3, T`Question 3 : j'utilise la limite de $\frac{\sin h}{h}$.`], [2, T`Question 4 : je calcule $P_1$, $P_2$ et la limite.`]] }
  ]
},
/* ================================================================== 2.8 */
"tangente": {
  exos: [
    { niv: 1, nom: "Valeurs exactes de la tangente", gen(r) {
      const [n, d, v, e] = r.choix([[2, 3, T`-\sqrt{3}`, T`\sqrt{3}`], [3, 4, "-1", "1"], [5, 6, T`-\frac{1}{\sqrt{3}}`, T`\frac{1}{\sqrt{3}}`], [7, 6, T`\frac{1}{\sqrt{3}}`, T`-\frac{1}{\sqrt{3}}`], [5, 4, "1", "-1"], [4, 3, T`\sqrt{3}`, T`-\sqrt{3}`], [-1, 3, T`-\sqrt{3}`, T`\sqrt{3}`], [1, 6, T`\frac{1}{\sqrt{3}}`, T`\sqrt{3}`]]), t = r.ent(0, 2);
      return { enonce: T`Donne la valeur exacte de $\tan\left(${PIF(n + t * d, d)}\right)$.`, attendu: RE(v, [er(e, "Place le point sur le cercle et trace la droite. Sa pente est-elle positive ou négative ? Faible ou forte ?")]), indices: [T`La tangente a pour période $\pi$. À quel angle peux-tu te ramener ?`], correction: T`$\tan$ a pour période $\pi$. On trouve $${v}$, en lisant la pente de la droite sur le cercle.` };
    } },
    { niv: 1, nom: "Tangente d'une somme", gen(r) {
      let p, q, u, w, m, D; do { p = Q(r.ent(1, 4), r.ent(1, 4)); q = Q(r.ent(1, 4), r.ent(1, 5)); m = r.oui(); D = m ? qSub(Q(1), qMul(p, q)) : qAdd(Q(1), qMul(p, q)); } while (D.n === 0 || qEq(p, q));
      u = qDiv(m ? qAdd(p, q) : qSub(p, q), D); w = m ? qAdd(p, q) : qSub(p, q); const z = qDiv(w, m ? qAdd(Q(1), qMul(p, q)) : (qEq(qMul(p, q), Q(1)) ? Q(1) : qSub(Q(1), qMul(p, q))));
      return { enonce: T`On sait que $\tan(a)=${texQ(p)}$ et $\tan(b)=${texQ(q)}$. Que vaut $\tan(a${m ? "+" : "-"}b)$ ?`, attendu: NB(texQ(u), [er(texQ(w), "La tangente d'une somme n'est pas la somme des tangentes."), er(texQ(z), "Vérifie le signe du dénominateur.")].filter(x => x.valeur !== texQ(u))), indices: [T`Quelle est la formule ? Quel est le signe au dénominateur ?`], correction: T`$\frac{\tan a${m ? "+" : "-"}\tan b}{1${m ? "-" : "+"}\tan a\tan b}=\frac{${texQ(w)}}{${texQ(D)}}=${texQ(u)}$.` };
    } },
    { niv: 1, nom: "Trouver le cosinus à partir de la tangente", gen(r) {
      const [a, b, c] = r.choix([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]), q = r.ent(0, 3), st = q % 2 ? -1 : 1, sc = q === 0 || q === 3 ? 1 : -1, I = [T`\left]0\,;\,\frac{\pi}{2}\right[`, T`\left]\frac{\pi}{2}\,;\,\pi\right[`, T`\left]\pi\,;\,\frac{3\pi}{2}\right[`, T`\left]\frac{3\pi}{2}\,;\,2\pi\right[`][q];
      return { enonce: T`On sait que $\tan(t)=${texQ(Q(st * a, b))}$ et $t\in${I}$. Que vaut $\cos(t)$ ?`, attendu: NB(texQ(Q(sc * b, c)), [er(texQ(Q(-sc * b, c)), "Quel est le signe du cosinus dans cet intervalle ?")]), indices: [T`Quelle formule relie $\tan^2(t)$ et $\cos^2(t)$ ?`], correction: T`$\frac{1}{\cos^2(t)}=1+\tan^2(t)=\frac{${c * c}}{${b * b}}$, donc $|\cos(t)|=\frac{${b}}{${c}}$. Dans cet intervalle, le cosinus est ${sc > 0 ? "positif" : "négatif"} : $\cos(t)=${texQ(Q(sc * b, c))}$.` };
    } },
    { niv: 1, nom: "Dériver", gen(r) {
      const a = r.ent(2, 4), [f, v, e, m, c] = r.choix([
        [T`\sin(${a}x)`, T`${a}\cos(${a}x)`, T`\cos(${a}x)`, T`Dans une fonction composée, il reste un facteur.`, T`u(x)=${a}x`], [T`\cos(${a}x)`, T`-${a}\sin(${a}x)`, T`${a}\sin(${a}x)`, "Quel est le signe de la dérivée du cosinus ?", T`u(x)=${a}x`],
        [T`\sin^${a}(x)`, T`${a}\cos(x)\sin^${a - 1}(x)`.replace("^1(", "("), T`${a}\sin^${a - 1}(x)`.replace("^1(", "("), T`$\sin^${a}(x)$ est de la forme $u^${a}$ : sa dérivée est $${a}u'u^${a - 1}$.`.replace("^1$", "$"), T`u(x)=\sin(x)`],
        [T`\tan(${a}x)`, T`\frac{${a}}{\cos^2(${a}x)}`, T`\frac{1}{\cos^2(${a}x)}`, "Dans une fonction composée, il reste un facteur.", T`u(x)=${a}x`], [T`x\sin(x)`, T`\sin(x)+x\cos(x)`, T`\cos(x)`, "La dérivée d'un produit n'est pas le produit des dérivées.", T`u(x)=x\text{ et }v(x)=\sin(x)`]
      ]);
      return { enonce: T`Dérive $f(x)=${f}$.`, attendu: FN(v, [er(e, m)], { lettre: "x", points: [-.31, -.17, .12, .23, .37, 1.1], prefixe: "f'(x)=" }), indices: ["Quelle est la forme de cette fonction : composée, produit, puissance ?"], correction: T`Avec $${c}$, on obtient $f'(x)=${v}$.` };
    } },
    { niv: 2, nom: "Équation avec une tangente", gen(r) {
      const k = r.ent(1, 2), [V, n, d] = r.choix([["1", 1, 4], ["-1", 3, 4], [T`\sqrt{3}`, 1, 3], [T`-\sqrt{3}`, 2, 3], [T`\frac{1}{\sqrt{3}}`, 1, 6], [T`-\frac{1}{\sqrt{3}}`, 5, 6]]), l = Array.from({ length: 2 * k }, (_, j) => [n + j * d, d * k]), x = k === 1 ? "x" : "2x";
      return { enonce: T`Résous dans $[0\,;\,2\pi[$ l'équation $\tan(${x})=${V}$.`, attendu: SOLPI(l, [er(PIF(...l[0]), T`La tangente a pour période $\pi$ : il y a d'autres solutions.`)]), indices: [T`Modulo combien connaît-on $${x}$ ?`], correction: T`$${x}\equiv${PIF(n, d)}\ [\pi]$${k === 2 ? T`, donc $x\equiv${PIF(n, 2 * d)}\ \left[\frac{\pi}{2}\right]$` : ""}. Dans $[0\,;\,2\pi[$ : $${l.map(z => PIF(...z)).join("$, $")}$.` };
    } },
    { niv: 2, nom: "Identifier une somme d'angles", gen(r) {
      const [p, q, n] = r.choix([[Q(1, 2), Q(1, 3), 1], [Q(1, 4), Q(3, 5), 1], [Q(1, 5), Q(2, 3), 1], [Q(2, 5), Q(3, 7), 1], [Q(2), Q(3), 3], [Q(4), Q(5, 3), 3], [Q(3, 2), Q(5), 3]]);
      return { enonce: T`$a$ et $b$ sont dans $\left]0\,;\,\frac{\pi}{2}\right[$, avec $\tan(a)=${texQ(p)}$ et $\tan(b)=${texQ(q)}$. Que vaut $a+b$ ?`, attendu: RE(PIF(n, 4), [er(PIF(n === 1 ? 5 : -1, 4), T`Cette valeur a la bonne tangente. Est-elle dans l'intervalle où se trouve $a+b$ ?`), er(n === 1 ? "1" : "-1", T`C'est $\tan(a+b)$. Quel est l'angle ?`)]), indices: [T`Que vaut $\tan(a+b)$ ?`, T`Dans quel intervalle se trouve $a+b$ ?`], correction: T`$\tan(a+b)=\frac{${texQ(qAdd(p, q))}}{${texQ(qSub(Q(1), qMul(p, q)))}}=${n === 1 ? "1" : "-1"}$, donc $a+b\equiv${n === 1 ? T`\frac{\pi}{4}` : T`-\frac{\pi}{4}`}\ [\pi]$. Comme $0<a+b<\pi$, $a+b=${PIF(n, 4)}$.` };
    } },
    { niv: 2, mpsi: true, nom: "Avec la tangente de la moitié", gen(r) {
      const p = r.nz(-4, 4), q = r.hors(1, 5, [Math.abs(p)]), u = Q(p, q), n = u.n, d = u.d, S = n * n + d * d, c = Q(d * d - n * n, S), s = Q(2 * n * d, S);
      return { enonce: T`On sait que $\tan\left(\frac{t}{2}\right)=${texQ(u)}$. Donne $\cos(t)$ puis $\sin(t)$.`, attendu: CPL(texQ(c), texQ(s), [er(`${texQ(qNeg(c))};${texQ(s)}`, T`Le numérateur du cosinus est $1-u^2$, pas $u^2-1$.`)], { prefixe: T`\left(\cos t\,;\,\sin t\right)=` }), indices: [T`Quelles sont les deux formules avec $u=\tan\left(\frac{t}{2}\right)$ ?`, T`Contrôle : la somme des carrés vaut-elle $1$ ?`], correction: T`$\cos t=\frac{1-u^2}{1+u^2}=${texQ(c)}$ et $\sin t=\frac{2u}{1+u^2}=${texQ(s)}$.` };
    } },
    { niv: 2, nom: "Limite d'un quotient", gen(r) {
      const a = r.ent(1, 6), b = r.hors(2, 7, [a]), A = a === 1 ? "" : a, B = b, [t, v, c] = r.choix([
        [T`\frac{\sin(${A}x)}{${B}x}`, Q(a, b), T`\frac{${a}}{${b}}\times\frac{\sin(${A}x)}{${A}x}`], [T`\frac{\sin(${A}x)}{\sin(${B}x)}`, Q(a, b), T`\frac{${a}}{${b}}\times\frac{\sin(${A}x)}{${A}x}\times\frac{${B}x}{\sin(${B}x)}`],
        [T`\frac{\tan(${B}x)}{${A}x}`, Q(b, a), T`\frac{${b}}{${a}}\times\frac{\sin(${B}x)}{${B}x}\times\frac{1}{\cos(${B}x)}`], [T`\frac{1-\cos(${B}x)}{x^2}`, Q(b * b, 2), T`\frac{2\sin^2\left(\frac{${B}x}{2}\right)}{x^2}=\frac{${b * b}}{2}\left(\frac{\sin\left(\frac{${B}x}{2}\right)}{\frac{${B}x}{2}}\right)^2`]
      ]);
      return { enonce: T`Donne la limite de $${t}$ quand $x$ tend vers $0$.`, attendu: LIM(texQ(v), [er("0", T`Le numérateur tend vers $0$, mais le dénominateur aussi.`), ...(/sin\(/.test(t) && a !== b ? [er("1", T`Les deux angles ne sont pas les mêmes.`)] : [])].filter(x => x.valeur !== texQ(v))), indices: [T`Comment faire apparaître $\frac{\sin h}{h}$ ?`], correction: T`$${t}=${c}$, qui tend vers $${texQ(v)}$.` };
    } }
  ],
  rediger: [
    { id: "encadrer-sinus", titre: "Encadrer le sinus et le cosinus", minutes: 25,
      enonce: T`1. On sait que $\sin x\leqslant x$ pour tout $x\geqslant0$. En étudiant $x\mapsto\cos x-1+\frac{x^2}{2}$, montrer que $\cos x\geqslant1-\frac{x^2}{2}$ pour tout $x\geqslant0$.<br>2. En déduire que $x-\frac{x^3}{6}\leqslant\sin x\leqslant x$ pour tout $x\geqslant0$.<br>3. Donner un encadrement de $\sin(0{,}1)$ d'amplitude inférieure à $2\times10^{-4}$.<br>4. Déterminer la limite de $\frac{x-\sin x}{x^2}$ quand $x$ tend vers $0$ par valeurs supérieures.`,
      indices: [T`Question 1 : quel est le signe de la dérivée ?`, T`Question 2 : quelle fonction étudier ? Sa dérivée ressemble à la question 1.`, T`Question 4 : quel encadrement du quotient la question 2 donne-t-elle ?`],
      corrige: [
        T`<strong>1.</strong> Soit $f(x)=\cos x-1+\frac{x^2}{2}$. $f'(x)=x-\sin x\geqslant0$ sur $[0\,;\,+\infty[$ : $f$ est croissante et $f(0)=0$. Donc $f(x)\geqslant0$.`,
        T`<strong>2.</strong> Soit $g(x)=\sin x-x+\frac{x^3}{6}$. $g'(x)=\cos x-1+\frac{x^2}{2}=f(x)\geqslant0$, et $g(0)=0$. Donc $g(x)\geqslant0$, c'est-à-dire $\sin x\geqslant x-\frac{x^3}{6}$. L'autre inégalité est donnée.`,
        T`<strong>3.</strong> $0{,}1-\frac{0{,}001}{6}\leqslant\sin(0{,}1)\leqslant0{,}1$. Comme $\frac{0{,}001}{6}<0{,}00017$, on obtient $0{,}09983\leqslant\sin(0{,}1)\leqslant0{,}1$, d'amplitude $0{,}00017$.`,
        T`<strong>4.</strong> Pour $x>0$, $0\leqslant x-\sin x\leqslant\frac{x^3}{6}$, donc $0\leqslant\frac{x-\sin x}{x^2}\leqslant\frac x6$. Par encadrement, la limite est $0$.`
      ],
      bareme: [[3, "Question 1 : je dérive, j'étudie le signe et je conclus avec la valeur en $0$."], [3, "Question 2 : je recommence avec la bonne fonction."], [2, "Question 3 : je donne l'encadrement numérique."], [2, "Question 4 : j'encadre le quotient et je conclus."]] },
    { id: "triangle-tangentes", titre: "Les tangentes d'un triangle", minutes: 20,
      enonce: T`Soit $ABC$ un triangle qui n'est pas rectangle. On note $a$, $b$, $c$ les mesures de ses angles en radians.<br>1. Exprimer $\tan c$ en fonction de $\tan(a+b)$.<br>2. Montrer que $\tan a+\tan b+\tan c=\tan a\times\tan b\times\tan c$.<br>3. Trouver tous les triangles dont les angles ont pour tangentes trois entiers strictement positifs. On pourra supposer $\tan a\leqslant\tan b\leqslant\tan c$.`,
      indices: [T`Question 1 : que vaut $a+b+c$ ?`, T`Question 2 : pourquoi $1-\tan a\tan b$ n'est-il pas nul ?`, T`Question 3 : pose $x\leqslant y\leqslant z$. Que dit $xyz=x+y+z\leqslant3z$ sur le produit $xy$ ?`],
      corrige: [
        T`<strong>1.</strong> $a+b+c=\pi$, donc $\tan c=\tan(\pi-(a+b))=-\tan(a+b)$. Ces tangentes existent, car aucun angle n'est droit.`,
        T`<strong>2.</strong> $\cos(a+b)=-\cos c\neq0$, donc $1-\tan a\tan b=\frac{\cos(a+b)}{\cos a\cos b}\neq0$. On a $\tan c=-\frac{\tan a+\tan b}{1-\tan a\tan b}$. En multipliant : $\tan c-\tan a\tan b\tan c=-\tan a-\tan b$, d'où l'égalité.`,
        T`<strong>3.</strong> Notons $x\leqslant y\leqslant z$ les trois tangentes. $xyz=x+y+z\leqslant3z$, donc $xy\leqslant3$. Les couples possibles sont $(1,1)$, $(1,2)$ et $(1,3)$. $(1,1)$ : $z=2+z$, impossible. $(1,2)$ : $2z=3+z$, donc $z=3$. $(1,3)$ : $3z=4+z$, donc $z=2<3$, exclu par l'ordre.`,
        T`Il reste $(1,2,3)$. Réciproquement, soit $a$, $b$, $c$ les angles de $\left]0\,;\,\frac\pi2\right[$ de tangentes $1$, $2$, $3$. $\tan(a+b)=\frac{3}{1-2}=-3=\tan(\pi-c)$, et $a+b$ et $\pi-c$ sont dans $\left]\frac\pi2\,;\,\pi\right[$ : $a+b=\pi-c$. Un tel triangle existe, et il est unique à la forme près.`
      ],
      bareme: [[1, T`Question 1 : j'utilise $a+b+c=\pi$.`], [3, "Question 2 : j'applique la formule d'addition et je justifie que je peux diviser."], [2, T`Question 3 : je montre que $xy\leqslant3$.`], [2, "J'étudie tous les cas."], [2, "Je vérifie que le triangle trouvé existe."]] }
  ]
}
};
