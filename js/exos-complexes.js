"use strict";
/* Exercices du chapitre 3. Même format que js/exos-suites.js (fabriques de réponses dans js/outils.js). */

const CX = (valeur, erreurs = [], extra = {}) => ({ type: "complexe", valeur, erreurs, ...extra });
const CA = (valeur, erreurs = []) => CX(valeur, erreurs, { forme: "algebrique" });
const CE = (valeur, erreurs = []) => CX(valeur, erreurs, { forme: "exponentielle" });
/* Forme algébrique : z = x + iy, x et y entiers ou fractions Q. */
const alg = (x, y) => { const a = typeof x === "number" ? Q(x) : x, b = typeof y === "number" ? Q(y) : y, m = Q(Math.abs(b.n), b.d), t = m.n === m.d ? "i" : texQ(m) + "i"; return b.n === 0 ? texQ(a) : a.n === 0 ? (b.n < 0 ? "-" : "") + t : texQ(a) + (b.n < 0 ? "-" : "+") + t; };
const pa = (x, y) => x !== 0 && y !== 0 || (x === 0 ? y < 0 : x < 0) ? `(${alg(x, y)})` : alg(x, y);
/* Exponentielle e^{i n π / d}. */
const expi = (n, d) => { const q = Q(n, d), a = Math.abs(q.n), h = (a === 1 ? "" : a) + T`i\pi`; return q.n === 0 ? "1" : `e^{${q.n < 0 ? "-" : ""}${q.d === 1 ? h : T`\frac{${h}}{${q.d}}`}}`; };
const mod2 = (n, d) => { const q = Q(n, d), k = 2 * q.d; let m = ((q.n % k) + k) % k; if (m > q.d) m -= k; return Q(m, q.d); };          // angle ramené dans ]−π ; π], en π
const cmul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], cpow = (z, n) => n ? cmul(cpow(z, n - 1), z) : [1, 0];
const gauss = (r, m = 5) => [r.nz(-m, m), r.nz(-m, m)], moins = s => s.startsWith("-") ? s.slice(1) : "-" + s;
/* Terme « −Sz » d'une équation du second degré, S = x + iy. */
const moinsSz = ([x, y]) => x && y ? (x < 0 ? `+(${alg(-x, -y)})z` : `-(${alg(x, y)})z`) : x || y ? (x + y > 0 ? "-" : "+") + (Math.abs(x + y) === 1 ? "" : Math.abs(x + y)) + (y ? "iz" : "z") : "";
/* Formes usuelles : [forme algébrique, module, n, d], argument nπ/d. */
const USUELS = [["1+i", T`\sqrt{2}`, 1, 4], ["1-i", T`\sqrt{2}`, -1, 4], ["-1+i", T`\sqrt{2}`, 3, 4], ["-1-i", T`\sqrt{2}`, -3, 4], [T`1+i\sqrt{3}`, "2", 1, 3], [T`1-i\sqrt{3}`, "2", -1, 3], [T`-1+i\sqrt{3}`, "2", 2, 3], [T`-1-i\sqrt{3}`, "2", -2, 3], [T`\sqrt{3}+i`, "2", 1, 6], [T`\sqrt{3}-i`, "2", -1, 6], [T`-\sqrt{3}+i`, "2", 5, 6], [T`-\sqrt{3}-i`, "2", -5, 6]];
const LISTE = (l, erreurs = [], extra = {}) => CX(l.join(";"), erreurs, { prefixe: "S=", ...extra });
/* Racine carrée d'un entier ou d'une fraction, simplifiée. */
const racQ = q => { let n = q.n * q.d, k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } const f = Q(k, q.d); return n === 1 ? texQ(f) : f.d === 1 ? (f.n === 1 ? "" : f.n) + T`\sqrt{${n}}` : T`\frac{${f.n === 1 ? "" : f.n}\sqrt{${n}}}{${f.d}}`; };
const racT = n => racQ(Q(n));

const EXOS_COMPLEXES = {
/* ================================================================== 3.1 */
"forme-algebrique": {
  exos: [
    { niv: 1, nom: "Produit de deux complexes", gen(r) {
      const z = gauss(r), w = gauss(r), p = cmul(z, w);
      return { enonce: T`Écris sous forme algébrique : $(${alg(...z)})(${alg(...w)})$.`, attendu: CA(alg(...p), [er(alg(z[0] * w[0] + z[1] * w[1], p[1]), T`Que vaut $i^2$ ?`), er(alg(z[0] * w[0], z[1] * w[1]), "Un produit de deux sommes a quatre termes.")]), indices: [T`Combien de termes obtient-on en développant ? Que devient $i^2$ ?`], correction: T`On développe : $${z[0] * w[0]}${plus(z[0] * w[1])}i${plus(z[1] * w[0])}i${plus(z[1] * w[1])}i^2$, avec $i^2=-1$. On obtient $${alg(...p)}$.`.replace(/([+-])1i/g, "$1i") };
    } },
    { niv: 1, nom: "Quotient", gen(r) {
      const z = gauss(r), w = r.choix([[1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [1, 3], [3, -1], [2, 3], [3, -2], [1, -3]]), n = w[0] ** 2 + w[1] ** 2, p = cmul(z, [w[0], -w[1]]), f = cmul(z, w);
      return { enonce: T`Écris sous forme algébrique : $\frac{${alg(...z)}}{${alg(...w)}}$.`, attendu: CA(alg(Q(p[0], n), Q(p[1], n)), [er(alg(...p), "N'oublie pas de diviser par le nouveau dénominateur."), er(alg(Q(f[0], n), Q(f[1], n)), "Par quel nombre faut-il multiplier le numérateur ?")]), indices: ["Par quel nombre multiplier en haut et en bas pour obtenir un dénominateur réel ?"], correction: T`On multiplie en haut et en bas par $${alg(w[0], -w[1])}$. En bas : $${n}$. En haut : $${alg(...p)}$. On obtient $${alg(Q(p[0], n), Q(p[1], n))}$.` };
    } },
    { niv: 1, nom: T`Puissances de $i$`, gen(r) {
      const V = ["1", "i", "-1", "-i"], t = r.oui(.6);
      if (t) { const n = r.ent(15, 2030), s = r.oui(.3); const v = s ? (4 - n % 4) % 4 : n % 4; return { enonce: T`Calcule $i^{${s ? "-" : ""}${n}}$.`, attendu: CX(V[v], v % 2 ? [] : [er(moins(V[v]), T`Que vaut $i^4$ ? Écris la division par $4$.`)]), indices: [T`Que vaut $i^4$ ?`, T`Quel est le reste de la division de $${n}$ par $4$ ?`], correction: T`$i^4=1$ et $${n}=4\times${Math.floor(n / 4)}${plus(n % 4)}$. Donc $i^{${n}}=${V[n % 4]}$${s ? T`, et son inverse est $${V[v]}$` : ""}.` }; }
      const n = r.ent(9, 60), v = ["1", "1+i", "i", "0"][n % 4];
      return { enonce: T`Calcule $1+i+i^2+\cdots+i^{${n}}$.`, attendu: CX(v), indices: [T`Que vaut la somme de quatre puissances consécutives de $i$ ?`], correction: T`Quatre termes consécutifs ont une somme nulle : $1+i-1-i=0$. Il y a $${n + 1}=4\times${Math.floor((n + 1) / 4)}${plus((n + 1) % 4)}$ termes : ${["il ne reste rien", "il reste le premier", "il reste les deux premiers", "il reste les trois premiers"][(n + 1) % 4]}. La somme vaut $${v}$.` };
    } },
    { niv: 1, nom: "Parties réelle et imaginaire", gen(r) {
      const z = gauss(r, 4), t = r.ent(0, 2), a = r.nz(-4, 4), [e, p] = t === 0 ? [T`(${alg(...z)})^2`, cmul(z, z)] : t === 1 ? [T`i(${alg(...z)})${plus(a)}`, [a - z[1], z[0]]] : [T`${a === 1 ? "" : a === -1 ? "-" : a}(${alg(...z)})-i`, [a * z[0], a * z[1] - 1]];
      return { enonce: T`Soit $z=${e}$. Donne $\mathrm{Re}(z)$ et $\mathrm{Im}(z)$.`, attendu: CPL(p[0], p[1], p[0] !== p[1] ? [er(`${p[1]};${p[0]}`, "Tu as échangé les deux parties.")] : [], { prefixe: T`\left(\mathrm{Re}(z)\,;\,\mathrm{Im}(z)\right)=` }), indices: ["Quelle est la forme algébrique de ce nombre ?"], correction: T`$z=${alg(...p)}$. Donc $\mathrm{Re}(z)=${p[0]}$ et $\mathrm{Im}(z)=${p[1]}$ : la partie imaginaire est un réel, sans $i$.` };
    } },
    { niv: 2, nom: "Équation avec un conjugué", gen(r) {
      const z = [r.ent(-4, 4), r.nz(-4, 4)], a = r.ent(2, 5), b = r.hors(-4, 4, [0, a, -a]), c = (a + b) * z[0], d = (a - b) * z[1], sb = b === 1 ? "+" : b === -1 ? "-" : plus(b);
      return { enonce: T`Résous dans $\mathbb{C}$ l'équation $${a}z${sb}\overline{z}=${alg(c, d)}$.`, attendu: CX(alg(...z), [...((a + b) !== 0 ? [er(alg(Q(c, a + b), Q(d, a + b)), T`Le conjugué change le signe de la partie imaginaire.`)] : [])], { prefixe: "z=" }), indices: [T`Pose $z=x+iy$ avec $x$ et $y$ réels. Combien d'équations réelles obtiens-tu ?`], correction: T`Avec $z=x+iy$, $x$ et $y$ réels : $${coef(a + b, "x")}${a - b < 0 ? "-" : "+"}${Math.abs(a - b) === 1 ? "" : Math.abs(a - b)}iy=${alg(c, d)}$. On identifie : $x=${z[0]}$ et $y=${z[1]}$. La solution est $${alg(...z)}$.` };
    } },
    { niv: 2, nom: "Conjugué d'une expression", gen(r) {
      const a = r.ent(1, 4), b = r.ent(1, 5), Z = T`\overline{z}`, A = a === 1 ? "i" : `${a}i`, [e, ok, ...f] = r.choix([
        [T`\frac{z+${A}}{${Z}-${b}}`, T`\frac{${Z}-${A}}{z-${b}}`, T`\frac{${Z}+${A}}{z-${b}}`, T`\frac{z-${A}}{${Z}-${b}}`, T`\frac{${Z}-${A}}{z+${b}}`],
        [T`i(z-${b})^2`, T`-i(${Z}-${b})^2`, T`i(${Z}-${b})^2`, T`-i(z-${b})^2`, T`-i(${Z}+${b})^2`],
        [T`(${b}+${A})z-i${Z}`, T`(${b}-${A})${Z}+iz`, T`(${b}-${A})${Z}-iz`, T`(${b}+${A})${Z}+iz`, T`(${b}-${A})z+i${Z}`],
        [T`\frac{1+${A}z}{z^2+${b}}`, T`\frac{1-${A}${Z}}{${Z}^2+${b}}`, T`\frac{1+${A}${Z}}{${Z}^2+${b}}`, T`\frac{1-${A}${Z}}{${Z}^2-${b}}`, T`\frac{1-${A}z}{z^2+${b}}`]
      ]);
      return choixMultiple(r, T`Quel est le conjugué de $${e}$ ?`, `$${ok}$`, f.map(x => [`$${x}$`, T`Teste avec $z=1$, puis avec $z=i$. Le conjugué d'un réel est lui-même, celui de $i$ est $-i$.`]), T`Le conjugué respecte la somme, le produit et le quotient. On remplace $z$ par $\overline{z}$, $\overline{z}$ par $z$ et $i$ par $-i$, sans toucher aux réels : $${ok}$.`, [T`Que devient chaque morceau : un réel, le nombre $i$, la lettre $z$ ?`]);
    } },
    { niv: 2, nom: "Avec la formule du binôme", gen(r) {
      const z = [r.nz(-3, 3), r.nz(-2, 2)], n = r.oui(.6) ? 3 : 4, p = cpow(z, n), [a, b] = z;
      return { enonce: T`Écris sous forme algébrique : $(${alg(a, b)})^${n}$.`, attendu: CA(alg(...p), [er(alg(a ** n, 0), T`Il manque les termes du milieu et la puissance de $i$.`), ...(n === 3 ? [er(alg(a ** 3 + 3 * a * b * b, 3 * a * a * b + b ** 3), T`Que valent $i^2$ et $i^3$ ?`)] : [er(alg(a ** 4 + 6 * a * a * b * b + b ** 4, 4 * a ** 3 * b + 4 * a * b ** 3), T`Que valent $i^2$ et $i^3$ ?`)])]), indices: [T`Quelle est la ligne $${n}$ du triangle de Pascal ?`, T`Que valent $i^2$, $i^3$${n === 4 ? " et $i^4$" : ""} ?`], correction: T`${n === 3 ? T`$a^3+3a^2(ib)+3a(ib)^2+(ib)^3=(a^3-3ab^2)+i(3a^2b-b^3)$` : T`$(a+ib)^4=(a^4-6a^2b^2+b^4)+i(4a^3b-4ab^3)$`} avec $a=${a}$ et $b=${b}$. On obtient $${alg(...p)}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tout $z\in\mathbb{C}$, $z+\overline{z}$ est réel.`, true, T`$z+\overline{z}=2\,\mathrm{Re}(z)$.`],
      [T`Pour tout $z\in\mathbb{C}$, $z^2$ est un réel positif.`, false, T`$i^2=-1$, et $(1+i)^2=2i$ n'est même pas réel.`],
      [T`Si $z^2$ est réel, alors $z$ est réel.`, false, T`$i^2=-1$ est réel. On peut seulement dire que $z$ est réel ou imaginaire pur.`],
      [T`Si $z$ et $w$ sont imaginaires purs, alors $zw$ est réel.`, true, T`$(ia)(ib)=-ab$, avec $a$ et $b$ réels.`],
      [T`Pour tout $z\in\mathbb{C}$, $\mathrm{Re}(iz)=\mathrm{Im}(z)$.`, false, T`Avec $z=i$ : $\mathrm{Re}(i\times i)=-1$ et $\mathrm{Im}(i)=1$. L'égalité vraie est $\mathrm{Re}(iz)=-\mathrm{Im}(z)$.`],
      [T`Si $z+w$ et $zw$ sont réels, alors $z$ et $w$ sont réels.`, false, T`Avec $z=i$ et $w=-i$ : la somme vaut $0$ et le produit $1$.`],
      [T`Pour tous complexes $z$ et $w$, $z\overline{w}+\overline{z}w$ est réel.`, true, T`Ce nombre est égal à son conjugué.`],
      [T`Si $z+iw=0$, alors $z=0$ et $w=0$.`, false, T`Avec $z=1$ et $w=i$ : $1+i\times i=0$. C'est vrai seulement si $z$ et $w$ sont réels.`]
    ], { faux: T`Cherche un contre-exemple avec $i$, $1+i$ ou des nombres conjugués.`, indice: T`Teste avec $i$, puis avec $1+i$. Que donne la forme algébrique ?` }) }
  ],
  rediger: [
    { id: "quotient-reel", titre: "Un quotient réel ou imaginaire pur", minutes: 20,
      enonce: T`Pour $z\neq1$, on pose $f(z)=\frac{z-2i}{z-1}$. On note $A$ et $B$ les points d'affixes $1$ et $2i$.<br>1. Avec $z=x+iy$, $x$ et $y$ réels, calculer la partie réelle et la partie imaginaire de $f(z)$.<br>2. Déterminer l'ensemble $D$ des points $M$ d'affixe $z$ tels que $f(z)$ soit réel.<br>3. Déterminer l'ensemble $C$ des points $M$ d'affixe $z$ tels que $f(z)$ soit imaginaire pur. Le décrire avec $A$ et $B$.`,
      indices: [T`Question 1 : par quel nombre multiplier en haut et en bas ?`, T`Question 2 : quels points de la droite obtenue faut-il enlever ?`, T`Question 3 : quelle équation de cercle reconnais-tu ? Où est son centre ?`],
      corrige: [
        T`<strong>1.</strong> $f(z)=\frac{(z-2i)(\overline{z}-1)}{|z-1|^2}$. Le dénominateur vaut $d=(x-1)^2+y^2>0$. Le numérateur vaut $(x+i(y-2))(x-1-iy)=x(x-1)+y(y-2)+i\left((y-2)(x-1)-xy\right)$. Donc $\mathrm{Re}(f(z))=\frac{x^2+y^2-x-2y}{d}$ et $\mathrm{Im}(f(z))=\frac{2-2x-y}{d}$.`,
        T`<strong>2.</strong> $f(z)$ est réel si et seulement si $2x+y=2$ et $z\neq1$. Cette droite passe par $A(1,0)$ et $B(0,2)$ : $D$ est la droite $(AB)$ privée de $A$.`,
        T`<strong>3.</strong> $f(z)$ est imaginaire pur si et seulement si $x^2+y^2-x-2y=0$ et $z\neq1$, c'est-à-dire $\left(x-\frac12\right)^2+(y-1)^2=\frac54$. Le centre $\left(\frac12,1\right)$ est le milieu de $[AB]$ et $AB=\sqrt5$ : $C$ est le cercle de diamètre $[AB]$, privé de $A$. Le point $B$ convient : $f(2i)=0$ est à la fois réel et imaginaire pur.`
      ],
      bareme: [[3, "Question 1 : je multiplie par le conjugué et je sépare les deux parties."], [1, "Je précise que le dénominateur est un réel non nul."], [2, "Question 2 : je trouve la droite."], [1, T`J'enlève le point $A$.`], [2, "Question 3 : je trouve le cercle, son centre et son rayon."], [1, T`Je le décris avec $[AB]$ et j'enlève $A$.`]] },
    { id: "deux-carres", titre: "Sommes de deux carrés", minutes: 20,
      enonce: T`On dit qu'un entier naturel est une <em>somme de deux carrés</em> s'il s'écrit $a^2+b^2$ avec $a$ et $b$ entiers.<br>1. Soit $a,b,c,d$ quatre entiers. En calculant $(a+ib)(c+id)$ et son conjugué, montrer que $(a^2+b^2)(c^2+d^2)$ est une somme de deux carrés.<br>2. Écrire $5$ et $13$ comme sommes de deux carrés, puis écrire $65$ de deux façons différentes.<br>3. Montrer que, pour tout $n\in\mathbb{N}$, $5^n$ est une somme de deux carrés.`,
      indices: [T`Question 1 : que vaut $z\overline{z}$ quand $z=a+ib$ ?`, T`Question 2 : que change-t-on en remplaçant $c+id$ par son conjugué ?`, T`Question 3 : quel raisonnement permet de passer de $5^n$ à $5^{n+1}$ ?`],
      corrige: [
        T`<strong>1.</strong> Posons $z=a+ib$ et $w=c+id$. $zw=(ac-bd)+i(ad+bc)$, donc $zw\,\overline{zw}=(ac-bd)^2+(ad+bc)^2$. Or $zw\,\overline{zw}=z\overline{z}\,w\overline{w}=(a^2+b^2)(c^2+d^2)$. Comme $ac-bd$ et $ad+bc$ sont entiers, c'est une somme de deux carrés.`,
        T`<strong>2.</strong> $5=1^2+2^2$ et $13=2^2+3^2$. $(1+2i)(2+3i)=-4+7i$ donne $65=4^2+7^2$. $(1+2i)(2-3i)=8+i$ donne $65=8^2+1^2$.`,
        T`<strong>3.</strong> Par récurrence. $5^0=1=1^2+0^2$. Soit $n\in\mathbb{N}$ tel que $5^n$ soit une somme de deux carrés. $5=1^2+2^2$ aussi, donc $5^{n+1}=5^n\times5$ est une somme de deux carrés d'après la question 1. La propriété est vraie pour tout $n\in\mathbb{N}$.`
      ],
      bareme: [[2, T`Question 1 : je calcule $zw$.`], [2, T`J'utilise $z\overline{z}$ et le conjugué d'un produit.`], [1, "Je précise que les nombres obtenus sont entiers."], [2, T`Question 2 : je trouve les deux écritures de $65$.`], [3, "Question 3 : je rédige une récurrence complète."]] }
  ]
},
/* ================================================================== 3.2 */
"module": {
  exos: [
    { niv: 1, nom: "Calculer un module", gen(r) {
      const [a, b] = r.choix([[3, 4], [5, 12], [8, 6], [1, 2], [2, 3], [1, 1], [4, 2], [5, 5], [1, 7], [3, 6]]), x = a * r.signe(), y = b * r.signe(), n = x * x + y * y, v = racT(n);
      return { enonce: T`Calcule $|${alg(x, y)}|$.`, attendu: RE(v, [er(String(Math.abs(x) + Math.abs(y)), "Le module n'est pas la somme des deux valeurs. Pense au théorème de Pythagore."), er(String(n), "N'oublie pas la racine carrée.")]), indices: ["Quelle distance représente ce nombre ?"], correction: T`$\sqrt{${pn(x)}^2+${pn(y)}^2}=\sqrt{${n}}${v === `\\sqrt{${n}}` ? "" : "=" + v}$.` };
    } },
    { niv: 1, nom: "Module d'un produit ou d'un quotient", gen(r) {
      const z = r.choix([[1, 1], [1, 2], [2, 1], [3, 4], [1, 3], [2, 2]]), w = r.choix([[3, 4], [1, 1], [2, 1], [1, 2], [6, 8]]), n = r.ent(2, 4), q = r.oui(), a = z[0] ** 2 + z[1] ** 2, b = w[0] ** 2 + w[1] ** 2, zz = [z[0], z[1] * r.signe()], ww = [w[0] * r.signe(), w[1]];
      const N = q ? Q(a ** n, b) : Q(a ** n * b, 1), v = racQ(N);
      return { enonce: T`Calcule le module de $${q ? T`\frac{(${alg(...zz)})^${n}}{${alg(...ww)}}` : T`(${alg(...zz)})^${n}(${alg(...ww)})`}$ sans développer.`, attendu: RE(v, []), indices: ["Quel est le module de chaque nombre ?", "Que devient le module dans un produit, une puissance, un quotient ?"], correction: T`$|${alg(...zz)}|=${racT(a)}$ et $|${alg(...ww)}|=${racT(b)}$. Le module cherché est $${q ? T`\frac{${racT(a).length > 2 ? `(${racT(a)})` : racT(a)}^${n}}{${racT(b)}}` : T`${racT(a).length > 2 ? `(${racT(a)})` : racT(a)}^${n}\times${racT(b)}`}=${v}$.` };
    } },
    { niv: 1, nom: "Distance entre deux points", gen(r) {
      const a = [r.ent(-4, 4), r.ent(-4, 4)], d = r.choix([[3, 4], [4, 3], [1, 2], [5, 12], [2, 2], [1, 3], [6, 8], [2, 3]]), b = [a[0] + d[0] * r.signe(), a[1] + d[1] * r.signe()], n = d[0] ** 2 + d[1] ** 2, s = (a[0] + b[0]) ** 2 + (a[1] + b[1]) ** 2;
      return { enonce: T`$A$ et $B$ ont pour affixes $${alg(...a)}$ et $${alg(...b)}$. Calcule $AB$.`, attendu: RE(racT(n), s !== n ? [er(racT(s), T`Quelle est l'affixe de $\overrightarrow{AB}$ ? Est-ce une somme ou une différence ?`)] : []), indices: [T`Quelle est l'affixe de $\overrightarrow{AB}$ ?`], correction: T`$AB=|b-a|=|${alg(b[0] - a[0], b[1] - a[1])}|=${racT(n)}$.` };
    } },
    { niv: 1, nom: "Cercle ou disque", gen(r) {
      const x = r.nz(-5, 5), y = r.nz(-5, 5), R = r.ent(1, 7), d = r.oui(), k = r.oui() ? 1 : 2;
      const e = k === 1 ? `z${plus(-x)}${y < 0 ? "+" : "-"}${Math.abs(y) === 1 ? "" : Math.abs(y)}i` : `2z${plus(-2 * x)}${y < 0 ? "+" : "-"}${2 * Math.abs(y)}i`;
      return { enonce: T`L'ensemble des points d'affixe $z$ tels que $|${e}|${d ? T`\leqslant ` : "="}${k * R}$ est un ${d ? "disque" : "cercle"} de centre $\Omega(x_0,y_0)$ et de rayon $R$. Donne $x_0$, $y_0$ et $R$.`, attendu: { type: "nuplet", valeur: `${x};${y};${R}`, prefixe: T`\left(x_0\,;\,y_0\,;\,R\right)=`, erreurs: [er(`${-x};${-y};${R}`, T`$|z-\omega|$ est la distance entre $M$ et $\Omega$. Quel est le signe devant $\omega$ ?`), ...(k === 2 ? [er(`${x};${y};${2 * R}`, T`Mets $2$ en facteur dans le module. Que devient le rayon ?`)] : [])] }, indices: [T`Peux-tu écrire l'expression sous la forme $z-\omega$ ?`], correction: T`$|${e}|=${k === 2 ? "2" : ""}|z-(${alg(x, y)})|$. Le centre a pour affixe $${alg(x, y)}$ et le rayon est $${R}$.` };
    } },
    { niv: 2, nom: "Reconnaître un cercle", gen(r) {
      const p = r.nz(-4, 4), q = r.nz(-4, 4), R = r.ent(1, 6), s = R * R - p * p - q * q, w = pa(p, -q), wb = pa(p, q);
      return { enonce: T`L'équation $z\overline{z}-${w}z-${wb}\overline{z}=${s}$ est celle d'un cercle. Donne l'abscisse et l'ordonnée de son centre, puis son rayon.`, attendu: { type: "nuplet", valeur: `${p};${q};${R}`, prefixe: T`\left(x_0\,;\,y_0\,;\,R\right)=`, erreurs: [er(`${p};${-q};${R}`, T`Quel nombre multiplie $\overline{z}$ dans le développement de $|z-\omega|^2$ ?`), ...(R > 1 ? [er(`${p};${q};${R * R}`, "C'est le carré du rayon.")] : [])] }, indices: [T`Que donne le développement de $|z-\omega|^2=(z-\omega)(\overline{z}-\overline{\omega})$ ?`], correction: T`$|z-\omega|^2=z\overline{z}-\overline{\omega}z-\omega\overline{z}+|\omega|^2$. Avec $\omega=${alg(p, q)}$ et $|\omega|^2=${p * p + q * q}$, l'équation s'écrit $|z-\omega|^2=${s}+${p * p + q * q}=${R * R}$. Le centre est $\Omega(${p},${q})$ et le rayon $${R}$.` };
    } },
    { niv: 2, nom: "Plus petit, plus grand module", gen(r) {
      const [a, b, c] = r.choix([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5]]), x = a * r.signe(), y = b * r.signe(), R = r.hors(1, 14, [c]), m = Math.max(0, c - R), M = c + R;
      return { enonce: T`$z$ décrit le disque $|z-${pa(x, y)}|\leqslant ${R}$. Donne la plus petite, puis la plus grande valeur de $|z|$.`, attendu: CPL(m, M, [...(R > c ? [er(`${R - c};${M}`, T`L'origine est-elle dans le disque ?`)] : []), ...(R !== c - R && R < c ? [er(`${R};${c}`, T`Ce sont le rayon et la distance du centre à l'origine. Fais un dessin.`)] : [])], { prefixe: T`(\min\,;\,\max)=` }), indices: ["À quelle distance de l'origine se trouve le centre ?", "Sur un dessin, où sont le point le plus proche et le point le plus éloigné de l'origine ?"], correction: T`Le centre est à la distance $|${alg(x, y)}|=${c}$ de l'origine. D'après l'inégalité triangulaire, $${c}-${R}\leqslant|z|\leqslant${c}+${R}$. Le maximum $${M}$ est atteint. ${R > c ? T`Comme $${R}>${c}$, l'origine est dans le disque : le minimum est $0$.` : T`Le minimum $${m}$ aussi, sur la même droite.`}` };
    } },
    { niv: 2, nom: "Le cas d'égalité", gen(r) {
      const z = r.choix([[1, 2], [2, 1], [3, 1], [1, 3], [2, 3], [-1, 2], [2, -1], [-3, 1], [3, -2], [-2, -1], [-1, -3]]), k = r.ent(2, 4), l = [[[k * z[0], k * z[1]], true], [[-k * z[0], -k * z[1]], false, T`Les deux vecteurs ont des sens contraires.`], [[-z[1], z[0]], false, T`Les deux vecteurs sont orthogonaux : fais un dessin.`], [[z[0], -z[1]], false, T`Ces deux nombres sont conjugués, pas proportionnels.`]];
      return plusieurs(r, T`Soit $z=${alg(...z)}$. Pour quelles valeurs de $w$ a-t-on $|z+w|=|z|+|w|$ ?`, [...l.map(([w, v, m]) => [`$w=${alg(...w)}$`, v, m]), ["$w=0$", true, T`Que devient chaque membre ?`]], T`Il y a égalité quand $w=\lambda z$ avec $\lambda\geqslant0$ : c'est le cas de $0$ et de $${alg(k * z[0], k * z[1])}=${k}z$.`, ["Que dit le cas d'égalité de l'inégalité triangulaire ? Comment le voir sur un dessin ?"]);
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Si $|z|=|w|$, alors $z=w$ ou $z=-w$.`, false, T`$|1|=|i|=1$. C'est vrai seulement pour des réels.`],
      [T`Si $|z|=1$, alors $\overline{z}=\frac1z$.`, true, T`$z\overline{z}=|z|^2=1$.`],
      [T`Pour tout $z\in\mathbb{C}$, $|z^2|=|z|^2$.`, true, T`C'est le module d'un produit, avec $w=z$.`],
      [T`Pour tout $z\in\mathbb{C}$, $|z+1|=|z|+1$.`, false, T`Avec $z=-1$ : $0$ d'un côté, $2$ de l'autre.`],
      [T`Pour tout $z\in\mathbb{C}$, $|z|\leqslant|\mathrm{Re}(z)|+|\mathrm{Im}(z)|$.`, true, T`C'est l'inégalité triangulaire avec $z=a+ib$, car $|ib|=|b|$.`],
      [T`Si $|z-1|=|z+1|$, alors $z$ est imaginaire pur.`, true, T`$M$ est à égale distance des points d'affixes $1$ et $-1$ : il est sur la médiatrice, qui est l'axe des ordonnées.`],
      [T`Si $|z|<1$ et $|w|<1$, alors $|z+w|<1$.`, false, T`Avec $z=w=\frac34$ : $|z+w|=\frac32$.`],
      [T`Pour tous complexes $z$ et $w$, $|z-w|\geqslant|z|-|w|$.`, true, T`$|z|=|(z-w)+w|\leqslant|z-w|+|w|$.`]
    ], { faux: T`Cherche un contre-exemple avec $1$, $-1$, $i$ ou $1+i$.`, indice: T`Que devient l'affirmation pour $1$, $-1$ et $i$ ? Peux-tu la lire comme une distance ?` }) }
  ],
  rediger: [
    { id: "disque-unite", titre: "Une application du disque dans lui-même", minutes: 25,
      enonce: T`Soit $a$ un complexe tel que $|a|<1$. Pour $z\in\mathbb{C}$ tel que $\overline{a}z\neq1$, on pose $f(z)=\frac{z-a}{1-\overline{a}z}$.<br>1. Montrer que, si $|z|\leqslant1$, alors $\overline{a}z\neq1$.<br>2. Montrer que $|1-\overline{a}z|^2-|z-a|^2=(1-|a|^2)(1-|z|^2)$ pour tout $z\in\mathbb{C}$.<br>3. En déduire que, si $|z|<1$, alors $|f(z)|<1$, et que, si $|z|=1$, alors $|f(z)|=1$.`,
      indices: [T`Question 1 : quel est le module de $\overline{a}z$ ?`, T`Question 2 : que donne $|w|^2=w\overline{w}$ pour chacun des deux carrés ?`, T`Question 3 : quel est le signe du second membre ?`],
      corrige: [
        T`<strong>1.</strong> Si $|z|\leqslant1$, $|\overline{a}z|=|a|\,|z|\leqslant|a|<1$, donc $\overline{a}z\neq1$.`,
        T`<strong>2.</strong> $|1-\overline{a}z|^2=(1-\overline{a}z)(1-a\overline{z})=1-a\overline{z}-\overline{a}z+|a|^2|z|^2$ et $|z-a|^2=(z-a)(\overline{z}-\overline{a})=|z|^2-\overline{a}z-a\overline{z}+|a|^2$. La différence est $1+|a|^2|z|^2-|z|^2-|a|^2=(1-|a|^2)(1-|z|^2)$.`,
        T`<strong>3.</strong> $1-|a|^2>0$. Si $|z|<1$, le second membre est strictement positif, donc $|z-a|^2<|1-\overline{a}z|^2$. Ces nombres sont positifs et $1-\overline{a}z\neq0$ : $|f(z)|<1$. Si $|z|=1$, le second membre est nul : les deux modules sont égaux et $|f(z)|=1$.`
      ],
      bareme: [[2, "Question 1 : je majore un module."], [2, T`Question 2 : j'utilise $|w|^2=w\overline{w}$.`], [2, "Je développe et je factorise sans erreur."], [3, "Question 3 : je traite les deux cas."], [1, "Je justifie le passage des carrés aux modules."]] },
    { id: "somme-difference", titre: "Une somme et une différence", minutes: 20,
      enonce: T`Soit $z$ et $w$ deux complexes.<br>1. Montrer que $|z|+|w|\leqslant|z+w|+|z-w|$.<br>2. Montrer que $|z+w|^2+|z-w|^2=2\left(|z|^2+|w|^2\right)$. Que dit cette égalité sur un parallélogramme ?<br>3. En déduire que $|z+w|+|z-w|\leqslant2\sqrt{|z|^2+|w|^2}$.<br>4. On suppose $z\neq0$. Trouver un nombre $w\neq0$ pour lequel il y a égalité dans la question 3.`,
      indices: [T`Question 1 : comment écrire $2z$ avec $z+w$ et $z-w$ ? Et $2w$ ?`, T`Question 3 : pour deux réels $x$ et $y$, compare $(x+y)^2$ et $2(x^2+y^2)$. Quel est le signe de la différence ?`, T`Question 4 : à quelle condition a-t-on $|z+w|=|z-w|$ ?`],
      corrige: [
        T`<strong>1.</strong> $2z=(z+w)+(z-w)$, donc $2|z|\leqslant|z+w|+|z-w|$. De même, $2w=(z+w)-(z-w)$ donne $2|w|\leqslant|z+w|+|z-w|$. On additionne et on divise par $2$.`,
        T`<strong>2.</strong> $|z+w|^2=|z|^2+2\,\mathrm{Re}(z\overline{w})+|w|^2$ et $|z-w|^2=|z|^2-2\,\mathrm{Re}(z\overline{w})+|w|^2$. On additionne. Dans un parallélogramme, la somme des carrés des deux diagonales est égale à la somme des carrés des quatre côtés.`,
        T`<strong>3.</strong> Pour $x$ et $y$ réels, $2(x^2+y^2)-(x+y)^2=(x-y)^2\geqslant0$. Avec $x=|z+w|$ et $y=|z-w|$ : $(x+y)^2\leqslant2(x^2+y^2)=4(|z|^2+|w|^2)$. On prend la racine carrée de nombres positifs.`,
        T`<strong>4.</strong> Il y a égalité quand $x=y$, c'est-à-dire $|z+w|=|z-w|$, soit $\mathrm{Re}(z\overline{w})=0$. Avec $w=iz$ : $z\overline{w}=-i|z|^2$, dont la partie réelle est nulle. Dans ce cas, le parallélogramme est un carré.`
      ],
      bareme: [[2, T`Question 1 : j'écris $2z$ et $2w$ avec $z+w$ et $z-w$.`], [2, "Question 2 : je développe les deux carrés."], [1, "J'interprète avec les diagonales."], [3, "Question 3 : je démontre l'inégalité entre réels et je l'applique."], [2, T`Question 4 : je donne un $w$ et je vérifie.`]] }
  ]
},
/* ================================================================== 3.3 */
"module-un": {
  exos: [
    { niv: 1, nom: "De l'exponentielle à la forme algébrique", gen(r) {
      const [n, d, x, y] = r.choix([[1, 6, 3, 1], [1, 3, 1, 3], [2, 3, -1, 3], [5, 6, -3, 1], [-1, 6, 3, -1], [-1, 3, 1, -3], [-2, 3, -1, -3], [-5, 6, -3, -1], [1, 4, 2, 2], [3, 4, -2, 2], [-1, 4, 2, -2], [-3, 4, -2, -2], [1, 2, 0, 4], [1, 1, -4, 0], [-1, 2, 0, -4]]), k = r.ent(1, 4) * 2, t = n + 2 * d * r.ent(-1, 1);
      const m = v => { const a = Math.abs(v), h = k / 2; return a === 0 ? "" : a === 1 ? String(h) : a === 4 ? String(2 * h) : (h === 1 ? "" : h) + T`\sqrt{${a}}`; }, re = x ? (x < 0 ? "-" : "") + m(x) : "", im = y ? (y < 0 ? "-" : x ? "+" : "") + (m(y) === "1" ? "" : m(y)) + "i" : "", v = re + im;
      return { enonce: T`Écris $${k}${expi(t, d)}$ sous forme algébrique.`, attendu: CA(v), indices: [T`Que valent le cosinus et le sinus de l'angle ?`], correction: T`$${k}\left(\cos\left(${PIF(t, d)}\right)+i\sin\left(${PIF(t, d)}\right)\right)=${v}$.` };
    } },
    { niv: 1, nom: "Formule de Moivre", gen(r) {
      const U = { 1: ["1", "-1"], 2: ["1", "i", "-1", "-i"], 3: ["1", T`\frac{1}{2}+\frac{\sqrt{3}}{2}i`, T`-\frac{1}{2}+\frac{\sqrt{3}}{2}i`, "-1", T`-\frac{1}{2}-\frac{\sqrt{3}}{2}i`, T`\frac{1}{2}-\frac{\sqrt{3}}{2}i`], 4: ["1", T`\frac{\sqrt{2}}{2}+\frac{\sqrt{2}}{2}i`, "i", T`-\frac{\sqrt{2}}{2}+\frac{\sqrt{2}}{2}i`], 6: ["1", T`\frac{\sqrt{3}}{2}+\frac{1}{2}i`] };
      const q = r.choix([1, 2, 3, 4, 6]), k = r.ent(1, U[q].length - 1), m = q < 3 ? r.ent(5, 9) : r.ent(3, 5), D = q * m, N = m * k, V = U[q][k];      // N × π/D = kπ/q
      return { enonce: T`Calcule $\left(\cos\left(\frac{\pi}{${D}}\right)+i\sin\left(\frac{\pi}{${D}}\right)\right)^{${N}}$ et donne le résultat sous forme algébrique.`, attendu: CA(V), indices: ["Avec quelle notation la puissance devient-elle facile ?", "Quel angle obtient-on ?"], correction: T`D'après la formule de Moivre, c'est $${expi(N, D)}$, car $${N}\times\frac{\pi}{${D}}=${PIF(N, D)}$. On obtient $${V}$.` };
    } },
    { niv: 1, nom: "Avec les formules d'Euler", gen(r) {
      const k = r.ent(2, 6), t = r.choix([0, 1, 2, 3]), [e, ok, f] = [
        [T`e^{${k}ix}+e^{-${k}ix}`, T`2\cos(${k}x)`, [T`2\sin(${k}x)`, T`2i\sin(${k}x)`, T`\cos(${2 * k}x)`]], [T`e^{${k}ix}-e^{-${k}ix}`, T`2i\sin(${k}x)`, [T`2\sin(${k}x)`, T`2i\cos(${k}x)`, T`-2i\sin(${k}x)`]],
        [T`\frac{e^{-${k}ix}-e^{${k}ix}}{2i}`, T`-\sin(${k}x)`, [T`\sin(${k}x)`, T`-i\sin(${k}x)`, T`\cos(${k}x)`]], [T`e^{ix}\left(e^{${k}ix}+e^{-${k + 2}ix}\right)`, T`2\cos(${k + 1}x)`, [T`2\cos(${k}x)`, T`2\cos(x)`, T`2\cos(${2 * k + 2}x)`]]
      ][t];
      return choixMultiple(r, T`Pour tout réel $x$, $${e}$ est égal à :`, `$${ok}$`, f.map(x => [`$${x}$`, T`Teste avec $x=0$, puis avec un petit angle : le résultat est-il réel ou imaginaire ?`]), T`On utilise $e^{i\theta}+e^{-i\theta}=2\cos\theta$ et $e^{i\theta}-e^{-i\theta}=2i\sin\theta$. On obtient $${ok}$.`, [T`Que donnent $e^{i\theta}+e^{-i\theta}$ et $e^{i\theta}-e^{-i\theta}$ ?`]);
    } },
    { niv: 1, nom: "Mettre l'angle moitié en facteur", gen(r) {
      const [n, d, m] = r.choix([[1, 3, T`\sqrt{3}`], [2, 3, "1"], [1, 2, T`\sqrt{2}`], [-1, 3, T`\sqrt{3}`], [-2, 3, "1"], [-1, 2, T`\sqrt{2}`]]), k = r.ent(-3, 3), dd = r.choix([5, 7]), a = Q(k, dd), b = qAdd(a, Q(n, d)), s = qDiv(qAdd(a, b), Q(2)), ms = mod2(s.n, s.d);
      return { enonce: k === 0 ? T`Écris $1+${expi(n, d)}$ sous forme trigonométrique, c'est-à-dire $re^{i\theta}$ avec $r>0$.` : T`Écris $${expi(a.n, a.d)}+${expi(b.n, b.d)}$ sous forme trigonométrique, c'est-à-dire $re^{i\theta}$ avec $r>0$.`, attendu: CE((m === "1" ? "" : m) + expi(ms.n, ms.d), [er(expi(a.n + 0, a.d) === "1" ? expi(n, d) : expi(qAdd(a, b).n, qAdd(a, b).d), "L'exponentielle d'une somme n'est pas la somme des exponentielles.")]), indices: [T`Quel est l'angle à mi-chemin entre les deux ? Que reste-t-il quand on le met en facteur ?`], correction: T`On met en facteur l'exponentielle de l'angle moyen, $${PIF(s.n, s.d)}$. Il reste $2\cos\left(${PIF(Math.abs(n), 2 * d)}\right)=${m}$. On obtient $${(m === "1" ? "" : m) + expi(ms.n, ms.d)}$.` };
    } },
    { niv: 2, nom: "Linéariser", gen(r) {
      const L = [
        [T`\cos^3(x)`, T`a\cos(3x)+b\cos(x)`, [Q(1, 4), Q(3, 4)]], [T`\sin^3(x)`, T`a\sin(3x)+b\sin(x)`, [Q(-1, 4), Q(3, 4)]], [T`\cos^2(x)\sin(x)`, T`a\sin(3x)+b\sin(x)`, [Q(1, 4), Q(1, 4)]], [T`\sin^2(x)\cos(x)`, T`a\cos(3x)+b\cos(x)`, [Q(-1, 4), Q(1, 4)]],
        [T`\cos^4(x)`, T`a\cos(4x)+b\cos(2x)+c`, [Q(1, 8), Q(1, 2), Q(3, 8)]], [T`\sin^4(x)`, T`a\cos(4x)+b\cos(2x)+c`, [Q(1, 8), Q(-1, 2), Q(3, 8)]], [T`\cos^5(x)`, T`a\cos(5x)+b\cos(3x)+c\cos(x)`, [Q(1, 16), Q(5, 16), Q(5, 8)]], [T`\sin^5(x)`, T`a\sin(5x)+b\sin(3x)+c\sin(x)`, [Q(1, 16), Q(-5, 16), Q(5, 8)]]
      ], [f, g, l] = r.choix(L), v = l.map(texQ).join(";"), trois = l.length === 3, nm = trois ? T`(a\,;\,b\,;\,c)=` : T`(a\,;\,b)=`, neg = l.map(q => texQ(Q(Math.abs(q.n), q.d))).join(";");
      const errs = neg !== v ? [er(neg, T`Vérifie les signes : $(2i)^2=-4$ et $(2i)^3=-8i$.`)] : [];
      return { enonce: T`Pour tout réel $x$, $${f}=${g}$. Trouve $a$${trois ? ", $b$ et $c$" : " et $b$"}.`, attendu: trois ? { type: "nuplet", valeur: v, prefixe: nm, erreurs: errs } : CPL(texQ(l[0]), texQ(l[1]), errs, { prefixe: nm }), indices: ["Que donnent les formules d'Euler, puis le développement avec le binôme ?", T`Quelle valeur de $x$ permet de contrôler le résultat ?`], correction: T`On remplace par les formules d'Euler, on développe et on regroupe les exponentielles conjuguées : $${l.map((q, i) => `${"abc"[i]}=${texQ(q)}`).join("$, $")}$. Contrôle avec $x=0$ ou $x=\frac{\pi}{2}$.` };
    } },
    { niv: 2, nom: "Développer un cosinus ou un sinus", gen(r) {
      const [t, l, v, e, c] = r.choix([
        [T`\cos(4x)`, "c", "8c^4-8c^2+1", "c^4-6c^2+1", T`\cos(4x)=c^4-6c^2s^2+s^4`], [T`\cos(5x)`, "c", "16c^5-20c^3+5c", "c^5-10c^3+5c", T`\cos(5x)=c^5-10c^3s^2+5cs^4`],
        [T`\sin(5x)`, "s", "16s^5-20s^3+5s", "s^5-10s^3+5s", T`\sin(5x)=5c^4s-10c^2s^3+s^5`], [T`\sin(3x)`, "s", "3s-4s^3", "4s^3-3s", T`\sin(3x)=3c^2s-s^3`]
      ]);
      return { enonce: T`On pose $c=\cos(x)$ et $s=\sin(x)$. Avec la formule de Moivre, exprime $${t}$ en fonction de $${l}$ seulement, sous forme développée.`, attendu: { type: "expr", valeur: v, lettre: l, forme: "developpee", prefixe: `${t}=`, erreurs: [er(e, T`Contrôle avec $x=0$ ou $x=\frac{\pi}{2}$.`)] }, indices: [T`Quelle partie de $(c+is)^n$ faut-il garder ?`, T`Comment remplacer $${l === "c" ? "s^2" : "c^2"}$ ?`], correction: T`On développe $(c+is)^${t.match(/\d/)[0]}$ et on garde la partie ${l === "c" ? "réelle" : "imaginaire"} : $${c}$. Avec $c^2+s^2=1$, on obtient $${v}$.` };
    } },
    { niv: 2, nom: "Additionner des cosinus", gen(r) {
      const n = r.ent(5, 12), m = 2 * r.ent(2, 5) + 1, [S, v, c, e] = r.choix([
        [T`\sum_{k=0}^{${n - 1}}\cos\left(\frac{2k\pi}{${n}}\right)`, "0", T`C'est la partie réelle de $\sum_{k=0}^{${n - 1}}\left(${expi(2, n)}\right)^k=\frac{1-1}{1-${expi(2, n)}}=0$.`, "1"],
        [T`\sum_{k=1}^{${n - 1}}\cos\left(\frac{2k\pi}{${n}}\right)`, "-1", T`Avec le terme $k=0$, qui vaut $1$, la somme serait nulle : c'est la partie réelle d'une somme géométrique de raison $${expi(2, n)}$. Il reste $-1$.`, "0"],
        [T`\sum_{k=1}^{${(m - 1) / 2}}\cos\left(\frac{2k\pi}{${m}}\right)`, T`-\frac{1}{2}`, T`La somme de $k=0$ à $${m - 1}$ est nulle. Le terme $k=0$ vaut $1$, et les termes de rangs $k$ et $${m}-k$ sont égaux. Donc $1+2S=0$.`, "-1"],
        [T`\sum_{k=0}^{${n}}\cos\left(\frac{k\pi}{${n}}\right)`, "0", T`Les termes de rangs $k$ et $${n}-k$ sont opposés, car $\cos(\pi-t)=-\cos t$.`, "1"],
        [T`\sum_{k=0}^{${n - 1}}\cos\left(\frac{\pi}{7}+\frac{2k\pi}{${n}}\right)`, "0", T`C'est la partie réelle de $${expi(1, 7)}\sum_{k=0}^{${n - 1}}\left(${expi(2, n)}\right)^k=0$.`, T`\cos\left(\frac{\pi}{7}\right)`]
      ]);
      return { enonce: T`Calcule $${S}$.`, attendu: RE(v, [er(e, "Compte bien les termes : lesquels sont présents, lesquels se compensent ?")]), indices: ["De quelle somme d'exponentielles est-ce la partie réelle ?", "Quels termes se compensent ? Place les points sur le cercle."], correction: c };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tous réels $a$ et $b$, $e^{ia}+e^{ib}=e^{i(a+b)}$.`, false, T`Avec $a=b=0$ : $2$ d'un côté, $1$ de l'autre.`],
      [T`Pour tout réel $t$, $|1+e^{it}|=2\left|\cos\frac t2\right|$.`, true, T`$1+e^{it}=2\cos\left(\frac t2\right)e^{i\frac t2}$ et $\left|e^{i\frac t2}\right|=1$.`],
      [T`Pour tout réel $t$, $\mathrm{Re}(e^{3it})=\cos^3t$.`, false, T`$\mathrm{Re}(e^{3it})=\cos(3t)$. Avec $t=\frac\pi3$ : $-1$ d'un côté, $\frac18$ de l'autre.`],
      [T`Si $z$ et $w$ sont dans $\mathbb{U}$, alors $zw$ et $\frac zw$ aussi.`, true, T`Le module d'un produit ou d'un quotient de deux nombres de module $1$ vaut $1$.`],
      [T`Si $z$ et $w$ sont dans $\mathbb{U}$, alors $z+w$ aussi.`, false, T`Avec $z=w=1$ : $|z+w|=2$.`],
      [T`Si $e^{ia}=e^{ib}$, alors $a=b$.`, false, T`$e^{2i\pi}=e^0$. On a seulement $a\equiv b\ [2\pi]$.`],
      [T`Pour tout réel $t$, $e^{it}-e^{-it}$ est imaginaire pur.`, true, T`Ce nombre vaut $2i\sin t$.`],
      [T`Pour tout réel $t$, le module de $1-e^{it}$ est $2\sin\frac t2$.`, false, T`Avec $t=-\pi$ : le module vaut $2$, et $2\sin\left(-\frac\pi2\right)=-2$. Il faut une valeur absolue.`]
    ], { faux: T`Cherche un contre-exemple avec $0$, $\pi$ ou $\frac\pi2$.`, indice: T`Que devient l'affirmation pour $t=0$ et $t=\pi$ ? Peux-tu la lire sur le cercle ?` }) }
  ],
  rediger: [
    { id: "binome-cosinus", titre: "Le binôme et les cosinus", minutes: 25,
      enonce: T`Soit $n\in\mathbb{N}$ et $x\in\mathbb{R}$. On pose $C_n=\sum_{k=0}^{n}\binom nk\cos(kx)$ et $S_n=\sum_{k=0}^{n}\binom nk\sin(kx)$.<br>1. Calculer $C_n+iS_n$ à l'aide de la formule du binôme.<br>2. En déduire que $C_n=2^n\cos^n\left(\frac x2\right)\cos\left(\frac{nx}{2}\right)$, et donner $S_n$.<br>3. Que vaut $\sum_{k=0}^{n}\binom nk\cos\left(\frac{2k\pi}{3}\right)$ ?`,
      indices: [T`Question 1 : comment écrire $\cos(kx)+i\sin(kx)$ ? Quels nombres jouent les rôles de $a$ et $b$ ?`, T`Question 2 : comment factoriser $1+e^{ix}$ ?`, T`Question 3 : quelle valeur de $x$ choisir ?`],
      corrige: [
        T`<strong>1.</strong> $C_n+iS_n=\sum_{k=0}^{n}\binom nke^{ikx}=\sum_{k=0}^{n}\binom nk(e^{ix})^k=(1+e^{ix})^n$.`,
        T`<strong>2.</strong> $1+e^{ix}=e^{i\frac x2}\left(e^{-i\frac x2}+e^{i\frac x2}\right)=2\cos\left(\frac x2\right)e^{i\frac x2}$. Donc $C_n+iS_n=2^n\cos^n\left(\frac x2\right)e^{i\frac{nx}{2}}$. Le facteur $2^n\cos^n\left(\frac x2\right)$ est réel : on lit $C_n=2^n\cos^n\left(\frac x2\right)\cos\left(\frac{nx}{2}\right)$ et $S_n=2^n\cos^n\left(\frac x2\right)\sin\left(\frac{nx}{2}\right)$.`,
        T`<strong>3.</strong> Avec $x=\frac{2\pi}{3}$, $2\cos\frac\pi3=1$ : la somme vaut $\cos\left(\frac{n\pi}{3}\right)$.`
      ],
      bareme: [[3, "Question 1 : je passe aux exponentielles et je reconnais le binôme."], [3, "Question 2 : je factorise par l'angle moitié."], [2, "Je justifie que le facteur est réel et je lis les deux parties."], [2, "Question 3 : je choisis la valeur et je simplifie."]] },
    { id: "somme-sinus", titre: "Une somme de sinus et sa limite", minutes: 25,
      enonce: T`Soit $n\geqslant2$ un entier et $S_n=\sum_{k=1}^{n-1}\sin\left(\frac{k\pi}{n}\right)$.<br>1. Montrer que $S_n$ est la partie imaginaire de $E=\sum_{k=0}^{n-1}e^{\frac{ik\pi}{n}}$, puis que $E=\frac{2}{1-e^{\frac{i\pi}{n}}}$.<br>2. En déduire que $S_n=\frac{\cos\left(\frac{\pi}{2n}\right)}{\sin\left(\frac{\pi}{2n}\right)}$.<br>3. Déterminer la limite de $\frac{S_n}{n}$.`,
      indices: [T`Question 1 : quelle est la raison ? Que vaut-elle à la puissance $n$ ?`, T`Question 2 : comment factoriser $1-e^{it}$ ?`, T`Question 3 : quelle limite connais-tu avec $\frac{\sin h}{h}$ ?`],
      corrige: [
        T`<strong>1.</strong> $\mathrm{Im}(E)=\sum_{k=0}^{n-1}\sin\left(\frac{k\pi}{n}\right)=S_n$, car le terme $k=0$ est nul. $E$ est une somme géométrique de raison $q=e^{\frac{i\pi}{n}}\neq1$, et $q^n=e^{i\pi}=-1$. Donc $E=\frac{1-q^n}{1-q}=\frac{2}{1-e^{\frac{i\pi}{n}}}$.`,
        T`<strong>2.</strong> $1-e^{\frac{i\pi}{n}}=-2i\sin\left(\frac{\pi}{2n}\right)e^{\frac{i\pi}{2n}}$. Donc $E=\frac{2}{-2i\sin\left(\frac{\pi}{2n}\right)}e^{-\frac{i\pi}{2n}}=\frac{i}{\sin\left(\frac{\pi}{2n}\right)}\left(\cos\left(\frac{\pi}{2n}\right)-i\sin\left(\frac{\pi}{2n}\right)\right)$. La partie imaginaire est $\frac{\cos\left(\frac{\pi}{2n}\right)}{\sin\left(\frac{\pi}{2n}\right)}$.`,
        T`<strong>3.</strong> Posons $h=\frac{\pi}{2n}$, qui tend vers $0$. $\frac{S_n}{n}=\frac{2h}{\pi}\times\frac{\cos h}{\sin h}=\frac2\pi\times\frac{h}{\sin h}\times\cos h$, qui tend vers $\frac2\pi$.`
      ],
      bareme: [[2, T`Question 1 : je relie $S_n$ à $E$.`], [2, T`Je calcule la somme géométrique en justifiant que la raison n'est pas $1$.`], [2, "Question 2 : j'utilise l'angle moitié."], [2, "Je lis la partie imaginaire."], [2, T`Question 3 : je fais apparaître $\frac{\sin h}{h}$ et je conclus.`]] }
  ]
},
/* ================================================================== 3.4 */
"forme-trigo": {
  exos: [
    { niv: 1, nom: "Trouver le module et un argument", gen(r) {
      const [z, m, n, d] = r.choix(USUELS), k = r.ent(1, 4), K = k === 1 ? "" : k, e = k === 1 ? z : `${k}(${z})`, M = m === "2" ? String(2 * k) : K + m, f = Q(n, d).n < 0 ? qAdd(Q(n, d), Q(1)) : qSub(Q(n, d), Q(1));
      return { enonce: T`Écris $${e}$ sous forme trigonométrique $re^{i\theta}$.`, attendu: CE(M + expi(n, d), [er(M + expi(f.n, f.d), T`Place le point : dans quel quart de plan se trouve-t-il ? La tangente seule ne suffit pas.`), ...(k > 1 ? [er((m === "2" ? "2" : m) + expi(n, d), T`N'oublie pas le facteur $${k}$.`)] : [])]), indices: ["Quel est le module ?", T`Une fois le module en facteur, quels cosinus et sinus reconnais-tu ?`], correction: T`$|${z}|=${m}$${k > 1 ? T`, donc le module cherché est $${M}$` : ""}. Un argument est $${PIF(n, d)}$ : on obtient $${M}${expi(n, d)}$.` };
    } },
    { niv: 1, nom: "Produit et quotient", gen(r) {
      const a = r.ent(2, 6), b = r.ent(2, 6), m = r.oui(); let p, q, s;
      do { p = Q(r.ent(1, 5) * r.signe(), r.choix([3, 4, 5, 6])); q = Q(r.ent(1, 5) * r.signe(), r.choix([3, 4, 6])); s = m ? qAdd(p, q) : qSub(p, q); } while (mod2(s.n, s.d).n === 0 || p.d === 1 || q.d === 1);
      const t = m ? qSub(p, q) : qAdd(p, q), R = m ? String(a * b) : texQ(Q(a, b)), K = R === "1" ? "" : R, M = mod2(s.n, s.d), x = q.n < 0 ? `\\left(${PIF(q.n, q.d)}\\right)` : PIF(q.n, q.d);
      return { enonce: T`Soit $z=${a}${expi(p.n, p.d)}$ et $w=${b}${expi(q.n, q.d)}$. Écris $${m ? "zw" : T`\frac{z}{w}`}$ sous forme trigonométrique $re^{i\theta}$.`, attendu: CE(K + expi(M.n, M.d), t.n ? [er(K + expi(t.n, t.d), "Faut-il additionner ou soustraire les arguments ?")] : []), indices: ["Que deviennent les modules ? Et les arguments ?"], correction: T`On ${m ? "multiplie" : "divise"} les modules et on ${m ? "additionne" : "soustrait"} les arguments : $${PIF(p.n, p.d)}${m ? "+" : "-"}${x}=${PIF(s.n, s.d)}$. On obtient $${K}${expi(s.n, s.d)}$${M.n * s.d !== s.n * M.d ? T`, c'est-à-dire $${K}${expi(M.n, M.d)}$` : ""}.` };
    } },
    { niv: 1, nom: "Une grande puissance", gen(r) {
      const [z, m, n, d] = r.choix(USUELS), k = d === 4 ? 2 * r.ent(3, 8) : r.ent(4, 9), a = mod2(n * k, d), R = d === 4 ? 2 ** (k / 2) : 2 ** k;
      const w = q => { const t = q.n * Math.PI / q.d, f = (v) => Math.abs(v) < 1e-9 ? null : Math.abs(Math.abs(v) - 1) < 1e-9 ? [R, ""] : Math.abs(Math.abs(v) - .5) < 1e-9 ? [R / 2, ""] : [R / 2, T`\sqrt{3}`], x = Math.cos(t), y = Math.sin(t), X = f(x), Y = f(y), s = ([c, u]) => (c === 1 && u ? "" : c) + u; return (X ? (x < 0 ? "-" : "") + s(X) : "") + (Y ? (y < 0 ? "-" : X ? "+" : "") + (s(Y) === "1" ? "" : s(Y)) + "i" : ""); }, v = w(a);
      return { enonce: T`Écris $(${z})^{${k}}$ sous forme algébrique.`, attendu: CA(v, [er(w(mod2(n * k + d, d)), T`Vérifie l'argument : combien de tours complets peux-tu enlever ?`)]), indices: [T`Quelle forme rend le calcul d'une puissance facile ?`, "Combien de tours complets peux-tu enlever à l'angle ?"], correction: T`$${z}=${m}${expi(n, d)}$, donc la puissance vaut $${R}${expi(n * k, d) === "1" ? "" : expi(n * k, d)}$. ${qEq(Q(n * k, d), a) ? "On" : T`$${PIF(n * k, d)}\equiv${PIF(a.n, a.d)}\ [2\pi]$ : on`} obtient $${v}$.` };
    } },
    { niv: 1, nom: "Un module négatif ?", gen(r) {
      const k = r.ent(2, 7), q = Q(r.ent(1, 4), r.choix([5, 7, 9])), t = r.ent(0, 2), [e, m] = t === 0 ? [`-${k}${expi(q.n, q.d)}`, qSub(q, Q(1))] : t === 1 ? [`${k}i${expi(q.n, q.d)}`, qAdd(q, Q(1, 2))] : [`-${k}i${expi(q.n, q.d)}`, qSub(q, Q(1, 2))], M = mod2(m.n, m.d);
      return { enonce: T`Écris $${e}$ sous forme trigonométrique $re^{i\theta}$, avec $r>0$.`, attendu: CE(k + expi(M.n, M.d), [er(k + expi(q.n, q.d), T`Que devient le facteur $${t === 0 ? "-1" : t === 1 ? "i" : "-i"}$ ?`)]), indices: [T`Comment écrire $${t === 0 ? "-1" : t === 1 ? "i" : "-i"}$ sous forme trigonométrique ?`], correction: T`$${t === 0 ? T`-1=e^{-i\pi}` : t === 1 ? T`i=e^{\frac{i\pi}{2}}` : T`-i=e^{-\frac{i\pi}{2}}`}$. On additionne les arguments : $${k}${expi(m.n, m.d)}$. Le module est $${k}$.` };
    } },
    { niv: 2, nom: T`Transformer $a\cos t+b\sin t$`, gen(r) {
      const [z, m, n, d] = r.choix(USUELS), k = r.ent(1, 3), M = m === "2" ? String(2 * k) : (k === 1 ? "" : k) + m;
      const P = { "1": k === 1 ? "" : String(k), "s": (k === 1 ? "" : k) + T`\sqrt{3}` }, a = Math.cos(n * Math.PI / d), b = Math.sin(n * Math.PI / d), c = v => d === 4 || Math.abs(Math.abs(v) - .5) < 1e-9 ? P["1"] : P["s"];
      const e = (a < 0 ? "-" : "") + c(a) + T`\cos(t)` + (b < 0 ? "-" : "+") + c(b) + T`\sin(t)`;
      return { enonce: T`Pour tout réel $t$, $${e}=A\cos(t-\varphi)$ avec $A>0$ et $\varphi\in]-\pi\,;\,\pi]$. Trouve $A$ et $\varphi$.`, attendu: { type: "nuplet", valeur: `${M};${PIF(n, d)}`, prefixe: T`(A\,;\,\varphi)=`, erreurs: [er(`${M};${PIF(-n, d)}`, T`Contrôle avec $t=0$, puis avec $t=\frac\pi2$ : quel est le signe de $\varphi$ ?`), er(`${m === "2" ? T`\sqrt{3}` : "1"};${PIF(n, d)}`, T`Comment calcule-t-on $A$ à partir de $a$ et $b$ ?`)].filter(x => x.valeur !== `${M};${PIF(n, d)}`) }, indices: [T`Quel nombre complexe $a+ib$ faut-il écrire sous forme trigonométrique ?`], correction: T`$a+ib=${k === 1 ? z : `${k}(${z})`}=${M}${expi(n, d)}$. Donc $A=${M}$ et $\varphi=${PIF(n, d)}$. Contrôle avec $t=0$.` };
    } },
    { niv: 2, nom: "La première puissance réelle", gen(r) {
      const t = r.ent(0, 2), [z, , n, d] = r.choix(USUELS.filter(u => t < 2 || u[3] !== 3)); let k = 1; const ok = j => { const m = mod2(n * j, d); return t === 0 ? m.d === 1 : t === 1 ? m.n === 0 : m.d === 2; }; while (!ok(k)) k++;
      return { enonce: T`Quel est le plus petit entier $n\geqslant1$ tel que $(${z})^n$ soit ${["réel", "un réel strictement positif", "imaginaire pur"][t]} ?`, attendu: NB(k, t === 1 ? [er(String(k / 2), T`Pour cet entier, la puissance est réelle. Quel est son signe ?`)].filter(() => k % 2 === 0) : []), indices: ["Quel est un argument de ce nombre ? Et de sa puissance ?", `À quelle condition sur l'argument un nombre est-il ${["réel", "réel et strictement positif", "imaginaire pur"][t]} ?`], correction: T`Un argument de $(${z})^n$ est $n\times\left(${PIF(n, d)}\right)$. Il faut que cet angle soit congru à $${["0", "0", T`\frac{\pi}{2}`][t]}$ modulo $${t === 1 ? T`2\pi` : T`\pi`}$. Le premier entier qui convient est $${k}$.` };
    } },
    { niv: 2, nom: T`Équation $a\cos x+b\sin x=c$`, gen(r) {
      const [z, m, n, d] = r.choix(USUELS), [c, v, w] = m === "2" ? r.choix([["1", 1, 3], [T`\sqrt{3}`, 1, 6], [T`\sqrt{2}`, 1, 4], ["-1", 2, 3], ["0", 1, 2]]) : r.choix([["1", 1, 4], ["-1", 3, 4], ["0", 1, 2]]);
      const a = Math.cos(n * Math.PI / d), b = Math.sin(n * Math.PI / d), f = x => d === 4 || Math.abs(Math.abs(x) - .5) < 1e-9 ? "" : T`\sqrt{3}`, e = (a < 0 ? "-" : "") + f(a) + T`\cos(x)` + (b < 0 ? "-" : "+") + f(b) + T`\sin(x)`;
      const tour = u => { const k = 2 * u.d; return Q(((u.n % k) + k) % k, u.d); }, l = [tour(qAdd(Q(n, d), Q(v, w))), tour(qSub(Q(n, d), Q(v, w)))].sort((x, y) => qVal(x) - qVal(y));
      return { enonce: T`Résous dans $[0\,;\,2\pi[$ l'équation $${e}=${c}$.`, attendu: SOLPI(l.map(q => [q.n, q.d]), [er(PIF(l[0].n, l[0].d), "Il manque le second point du cercle.")]), indices: [T`Peux-tu écrire le premier membre sous la forme $A\cos(x-\varphi)$ ?`], correction: T`Le premier membre vaut $${m}\cos\left(x${n < 0 ? "+" : "-"}${PIF(Math.abs(n), d)}\right)$. L'équation devient $\cos\left(x${n < 0 ? "+" : "-"}${PIF(Math.abs(n), d)}\right)=\cos\left(${PIF(v, w)}\right)$. Dans $[0\,;\,2\pi[$ : $${l.map(q => PIF(q.n, q.d)).join("$ et $")}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Si $\arg z\equiv\arg w\ [2\pi]$, alors $z=w$.`, false, T`$1$ et $2$ ont le même argument. Il faut aussi le même module.`],
      [T`Pour tout $z\neq0$, $\arg\overline{z}\equiv-\arg z\ [2\pi]$.`, true, T`$\overline{|z|e^{i\theta}}=|z|e^{-i\theta}$.`],
      [T`Pour tout $z\neq0$, $\arg(-z)\equiv-\arg z\ [2\pi]$.`, false, T`Avec $z=1$ : $\arg(-1)\equiv\pi$ et $-\arg1\equiv0$. En fait $\arg(-z)\equiv\arg z+\pi$.`],
      [T`Si $z\neq0$ et $\lambda\in\mathbb{R}^*$, alors $\arg(\lambda z)\equiv\arg z\ [2\pi]$.`, false, T`C'est faux si $\lambda<0$ : l'argument augmente de $\pi$.`],
      [T`Si $z\neq0$, $\frac{z}{\overline{z}}$ est de module $1$ et a pour argument $2\arg z$.`, true, T`$\frac{|z|e^{i\theta}}{|z|e^{-i\theta}}=e^{2i\theta}$.`],
      [T`Un nombre non nul $z$ est réel si et seulement si $\arg z\equiv0\ [2\pi]$.`, false, T`$-1$ est réel et a pour argument $\pi$. La bonne condition est $\arg z\equiv0\ [\pi]$.`],
      [T`Si $z$ a pour argument $\frac\pi5$, alors $z^5$ est un réel strictement négatif.`, true, T`Un argument de $z^5$ est $\pi$.`],
      [T`Si $|z|=|w|=1$ et $z+w\neq0$, alors $\arg(z+w)\equiv\frac{\arg z+\arg w}{2}\ [\pi]$.`, true, T`$e^{ia}+e^{ib}=2\cos\left(\frac{a-b}{2}\right)e^{i\frac{a+b}{2}}$, et le facteur réel peut être négatif : l'argument est connu modulo $\pi$.`]
    ], { faux: T`Cherche un contre-exemple avec $1$, $-1$, $2$ ou $i$.`, indice: T`Écris les nombres sous la forme $re^{i\theta}$. Que se passe-t-il si un facteur est négatif ?` }) }
  ],
  rediger: [
    { id: "binome-alterne", titre: "Deux sommes de coefficients binomiaux", minutes: 20,
      enonce: T`Soit $n\in\mathbb{N}$. On pose $A_n=\binom n0-\binom n2+\binom n4-\cdots$ et $B_n=\binom n1-\binom n3+\binom n5-\cdots$, sommes où l'on s'arrête quand les coefficients deviennent nuls.<br>1. Développer $(1+i)^n$ avec la formule du binôme et montrer que $(1+i)^n=A_n+iB_n$.<br>2. En déduire $A_n$ et $B_n$ à l'aide de $\cos\left(\frac{n\pi}{4}\right)$ et $\sin\left(\frac{n\pi}{4}\right)$.<br>3. Pour quels entiers $n$ a-t-on $A_n=0$ ? Montrer que $A_n^2+B_n^2=2^n$.`,
      indices: [T`Question 1 : que vaut $i^k$ quand $k$ est pair ? Quand $k$ est impair ?`, T`Question 2 : quelle est la forme trigonométrique de $1+i$ ?`, T`Question 3 : que représente $A_n^2+B_n^2$ pour le nombre $(1+i)^n$ ?`],
      corrige: [
        T`<strong>1.</strong> $(1+i)^n=\sum_{k=0}^{n}\binom nki^k$. Si $k=2p$, $i^k=(-1)^p$ ; si $k=2p+1$, $i^k=i(-1)^p$. Les termes pairs donnent $A_n$ et les termes impairs $iB_n$.`,
        T`<strong>2.</strong> $1+i=\sqrt2e^{i\frac\pi4}$, donc $(1+i)^n=2^{\frac n2}\left(\cos\left(\frac{n\pi}{4}\right)+i\sin\left(\frac{n\pi}{4}\right)\right)$. $A_n$ et $B_n$ sont réels : $A_n=2^{\frac n2}\cos\left(\frac{n\pi}{4}\right)$ et $B_n=2^{\frac n2}\sin\left(\frac{n\pi}{4}\right)$.`,
        T`<strong>3.</strong> $A_n=0$ équivaut à $\frac{n\pi}{4}\equiv\frac\pi2\ [\pi]$, c'est-à-dire à $n\equiv2\ [4]$. Enfin $A_n^2+B_n^2=|(1+i)^n|^2=|1+i|^{2n}=2^n$.`
      ],
      bareme: [[3, T`Question 1 : je sépare les termes pairs et impairs et je calcule $i^k$.`], [3, "Question 2 : j'utilise la forme trigonométrique et j'identifie."], [2, T`Question 3 : je résous $A_n=0$.`], [2, "Je reconnais le carré d'un module."]] },
    { id: "spirale", titre: "Une ligne brisée en spirale", minutes: 25,
      enonce: T`On pose $a=\frac{1+i}{2}$ et, pour $n\in\mathbb{N}$, on note $M_n$ le point d'affixe $z_n=a^n$.<br>1. Écrire $a$ sous forme trigonométrique, puis donner le module et un argument de $z_n$.<br>2. Montrer que le triangle $OM_nM_{n+1}$ est rectangle isocèle en $M_{n+1}$.<br>3. Calculer la longueur $L_n=\sum_{k=0}^{n-1}M_kM_{k+1}$, puis sa limite.`,
      indices: [T`Question 2 : exprime $M_nM_{n+1}$ et $OM_{n+1}$ avec $|z_n|$. Que vaut $|a-1|$ ?`, T`Question 2 : que vaut $\frac{z_n-z_{n+1}}{-z_{n+1}}$ ?`, T`Question 3 : quelle est la nature de la suite des longueurs ?`],
      corrige: [
        T`<strong>1.</strong> $|a|=\frac{\sqrt2}{2}$ et $a=\frac{\sqrt2}{2}e^{i\frac\pi4}$. Donc $|z_n|=\left(\frac{\sqrt2}{2}\right)^n$ et $\frac{n\pi}{4}$ est un argument de $z_n$.`,
        T`<strong>2.</strong> $\frac{z_n-z_{n+1}}{0-z_{n+1}}=\frac{a^n(1-a)}{-a^{n+1}}=\frac{a-1}{a}=1-\frac1a=1-(1-i)=i$. Le module est $1$ : $M_{n+1}M_n=M_{n+1}O$. L'argument est $\frac\pi2$ : l'angle en $M_{n+1}$ est droit. Le triangle est rectangle isocèle en $M_{n+1}$.`,
        T`<strong>3.</strong> $M_kM_{k+1}=OM_{k+1}=\left(\frac{\sqrt2}{2}\right)^{k+1}$. Avec $q=\frac{\sqrt2}{2}$, $L_n=q\times\frac{1-q^n}{1-q}$. Comme $0<q<1$, $q^n\to0$ et $L_n\to\frac{q}{1-q}=\frac{\sqrt2}{2-\sqrt2}=\sqrt2+1$. La spirale fait une infinité de tours, mais sa longueur est finie.`
      ],
      bareme: [[2, "Question 1 : je donne la forme trigonométrique, le module et un argument."], [2, "Question 2 : je calcule un quotient ou les trois longueurs."], [2, "J'en déduis l'égalité de longueurs et l'angle droit."], [2, "Question 3 : je reconnais une somme géométrique."], [2, "Je calcule la limite et je la simplifie."]] }
  ]
},
/* ================================================================== 3.5 */
"second-degre": {
  exos: [
    { niv: 1, nom: "Racines carrées", gen(r) {
      const x = r.ent(1, 6), y = r.nz(-5, 5), w = cmul([x, y], [x, y]), n = x * x + y * y;
      return { enonce: T`Trouve les deux racines carrées de $${alg(...w)}$.`, attendu: LISTE([alg(x, y), alg(-x, -y)], [er(`${alg(x, -y)};${alg(-x, y)}`, T`Regarde le signe de $2xy$ : $x$ et $y$ ont-ils le même signe ?`)], { msgManque: "C'est une racine carrée. Quelle est l'autre ?" }), indices: [T`Pose $\delta=x+iy$. Quelles sont les trois équations, en comptant celle des modules ?`], correction: T`$|${alg(...w)}|=${n}$. Donc $x^2-y^2=${w[0]}$ et $x^2+y^2=${n}$ : $x^2=${x * x}$ et $y^2=${y * y}$. Comme $2xy=${w[1]}$, $x$ et $y$ sont de ${y > 0 ? "même signe" : "signes contraires"} : $${alg(x, y)}$ et $${alg(-x, -y)}$.` };
    } },
    { niv: 1, nom: "Coefficients réels", gen(r) {
      const p = r.ent(-4, 4), s = r.oui(.6), q = s ? r.ent(1, 5) : r.choix([2, 3, 5]), Qq = s ? q * q : q, b = -2 * p, c = p * p + Qq, im = s ? (q === 1 ? "i" : `${q}i`) : T`i\sqrt{${q}}`, P = p === 0 ? "" : String(p), l = [`${P}${P ? "+" : ""}${im}`, `${P}-${im}`];
      return { enonce: T`Résous dans $\mathbb{C}$ l'équation $${texPoly({ 2: 1, 1: b, 0: c }, "z")}=0$.`, attendu: LISTE(l, p ? [er(l.map(x => moins(x).replace(/^-(-?\d+)([+-])/, (_, a, o) => `${-a}${o === "+" ? "-" : "+"}`)).join(";"), T`Le début de la formule est $-b$.`)] : [], { msgManque: "Il manque une solution. Les coefficients sont réels : que dire des deux solutions ?" }), indices: [T`Quel est le signe du discriminant ? Quelle est une de ses racines carrées ?`], correction: T`$\Delta=${b * b - 4 * c}$. Une racine carrée de $\Delta$ est $${s ? `${2 * q}i` : T`2i\sqrt{${q}}`}$. Les solutions sont $${l[0]}$ et $${l[1]}$ : elles sont conjuguées.` };
    } },
    { niv: 1, nom: "Somme et produit donnés", gen(r) {
      const t = r.oui(), u = t ? [r.ent(-4, 4), r.nz(1, 4)] : [r.ent(-3, 3), 0], v = t ? [u[0], -u[1]] : [r.ent(-3, 3), r.nz(-3, 3)], S = [u[0] + v[0], u[1] + v[1]], P = cmul(u, v);
      return { enonce: T`Trouve deux nombres complexes dont la somme est $${alg(...S)}$ et le produit $${alg(...P)}$.`, attendu: CX(`${alg(...u)};${alg(...v)}`, [], { prefixe: "S=", msgManque: "L'un des deux est bon. Quel est l'autre ?" }), indices: [T`De quelle équation du second degré ces deux nombres sont-ils les solutions ?`], correction: T`Ce sont les solutions de $z^2-Sz+P=0$, avec $S=${alg(...S)}$ et $P=${alg(...P)}$. On trouve $${alg(...u)}$ et $${alg(...v)}$. Contrôle la somme et le produit.` };
    } },
    { niv: 1, nom: "L'autre solution", gen(r) {
      const u = gauss(r, 3); let v; do v = gauss(r, 3); while (v[0] === u[0] && v[1] === u[1] || (u[0] + v[0] === 0 && u[1] + v[1] === 0)); const S = [u[0] + v[0], u[1] + v[1]], P = cmul(u, v);
      const m = moinsSz(S), c = alg(...P);
      return { enonce: T`$${alg(...u)}$ est une solution de $z^2${m}${c.startsWith("-") ? c : "+" + c}=0$. Quelle est l'autre ?`, attendu: CX(alg(...v), [er(alg(u[0], -u[1]), "Les coefficients ne sont pas réels : les solutions ne sont pas conjuguées.")].filter(() => !(v[0] === u[0] && v[1] === -u[1]))), indices: ["Que vaut la somme des deux solutions ?"], correction: T`La somme des solutions est $${alg(...S)}$. L'autre est donc $${alg(...S)}-(${alg(...u)})=${alg(...v)}$. Le produit vaut bien $${c}$.` };
    } },
    { niv: 2, nom: "Coefficients complexes", gen(r) {
      const d = r.choix([[1, 1], [1, -1], [2, 1], [1, 2], [3, 1], [1, -2], [2, -1], [1, 3]]), u = [r.ent(-3, 3), r.ent(-3, 3)], v = [u[0] + d[0], u[1] + d[1]], S = [u[0] + v[0], u[1] + v[1]], P = cmul(u, v), D = cmul(d, d);
      const m = moinsSz(S), c = P[0] === 0 && P[1] === 0 ? "" : alg(...P).startsWith("-") ? alg(...P) : "+" + alg(...P);
      return { enonce: T`Résous dans $\mathbb{C}$ l'équation $z^2${m}${c}=0$.`, attendu: LISTE([alg(...u), alg(...v)], [er(`${alg(-u[0], -u[1])};${alg(-v[0], -v[1])}`, T`Contrôle avec la somme : quel est le signe de $-\frac ba$ ?`)]), indices: ["Que vaut le discriminant ?", T`Cherche une racine carrée de $\Delta$ sous la forme $x+iy$. Quelles équations obtiens-tu ?`], correction: T`$\Delta=${alg(...D)}$, et $(${alg(...d)})^2=${alg(...D)}$. Les solutions sont $${alg(...v)}$ et $${alg(...u)}$. Leur somme vaut bien $${alg(...S)}$.` };
    } },
    { niv: 2, nom: "Une équation de degré quatre", gen(r) {
      const t = r.oui(), a = r.ent(1, 3), b = r.hors(1, 4, [a]), l = [], add = (x, y) => l.push(alg(x, y), alg(-x, -y)); let A, B;
      if (t) { A = -a * a; B = -b * b; add(0, a); add(0, b); } else { A = a * a; B = -b * b; add(a, 0); add(0, b); }
      return { enonce: T`Résous dans $\mathbb{C}$ l'équation $${texPoly({ 4: 1, 2: -(A + B), 0: A * B }, "z")}=0$.`, attendu: LISTE(l, [er(`${A};${B}`, T`Ce sont les valeurs de $z^2$. Que vaut $z$ ?`)]), indices: [T`Quel changement d'inconnue donne une équation du second degré ?`, "Combien de solutions chaque valeur donne-t-elle ?"], correction: T`Avec $Z=z^2$ : $${texPoly({ 2: 1, 1: -(A + B), 0: A * B }, "Z")}=0$, donc $Z=${A}$ ou $Z=${B}$. Chaque valeur a deux racines carrées : $${l.join("$, $")}$.` };
    } },
    { niv: 2, nom: "Degré trois, avec une racine évidente", gen(r) {
      const a = r.choix([-2, -1, 1, 2]), p = r.ent(-3, 3), q = r.ent(1, 4), b = -2 * p, c = p * p + q * q;
      return { enonce: T`Le polynôme $P(z)=${texPoly({ 3: 1, 2: b - a, 1: c - a * b, 0: -a * c }, "z")}$ s'annule pour $z=${a}$. Résous $P(z)=0$ dans $\mathbb{C}$.`, attendu: LISTE([String(a), alg(p, q), alg(p, -q)], [er(`${alg(p, q)};${alg(p, -q)}`, T`N'oublie pas la racine donnée par l'énoncé.`)]), indices: [T`Par quel facteur peut-on factoriser $P(z)$ ?`, "Comment trouver les coefficients de l'autre facteur ?"], correction: T`$P(z)=(z${plus(-a)})(${texPoly({ 2: 1, 1: b, 0: c }, "z")})$. Le second facteur a pour discriminant $${b * b - 4 * c}$ et s'annule en $${alg(p, q)}$ et $${alg(p, -q)}$. Les solutions sont $${a}$, $${alg(p, q)}$ et $${alg(p, -q)}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Tout complexe non nul a exactement deux racines carrées.`, true, T`Elles sont opposées : $\delta$ et $-\delta$.`],
      [T`Si $z_0$ est solution de $z^2+iz+1=0$, alors $\overline{z_0}$ aussi.`, false, T`Les coefficients ne sont pas tous réels. Les solutions sont imaginaires pures : $i\frac{-1+\sqrt5}{2}$ et $i\frac{-1-\sqrt5}{2}$, qui ne sont pas conjuguées.`],
      [T`Si $a$ et $c$ sont deux complexes non nuls, l'équation $az^2+c=0$ a deux solutions opposées.`, true, T`$z^2=-\frac ca$, qui n'est pas nul et a donc deux racines carrées opposées.`],
      [T`Une équation du second degré à coefficients réels a toujours des solutions conjuguées non réelles.`, false, T`$z^2-1=0$ a pour solutions $1$ et $-1$. Elles ne sont non réelles que si $\Delta<0$.`],
      [T`Un polynôme de degré $3$ à coefficients réels qui s'annule en $1+i$ s'annule aussi en $1-i$.`, true, T`Le conjugué d'une racine est une racine, car les coefficients sont réels.`],
      [T`Les racines carrées de $-4$ sont $2i$ et $-2i$.`, true, T`$(2i)^2=(-2i)^2=-4$.`],
      [T`Les racines carrées de $i$ sont $1$ et $-1$.`, false, T`$1^2=1$. Les racines carrées de $i$ sont $\frac{\sqrt2}{2}(1+i)$ et son opposé.`],
      [T`Si les solutions de $z^2+bz+c=0$ sont conjuguées, alors $b$ et $c$ sont réels.`, true, T`$b=-(z_0+\overline{z_0})=-2\,\mathrm{Re}(z_0)$ et $c=z_0\overline{z_0}=|z_0|^2$.`]
    ], { faux: "Cherche un contre-exemple avec des coefficients simples.", indice: "Que disent la somme et le produit des racines ? Les coefficients sont-ils réels ?" }) }
  ],
  rediger: [
    { id: "degre-trois", titre: "Une équation de degré trois", minutes: 25,
      enonce: T`On considère l'équation $(E)$ : $z^3-(4+2i)z^2+(5+8i)z-10i=0$.<br>1. Montrer que $(E)$ a une solution imaginaire pure, et une seule.<br>2. Trouver deux complexes $b$ et $c$ tels que le premier membre soit égal à $(z-2i)(z^2+bz+c)$ pour tout $z$.<br>3. Résoudre $(E)$. Les solutions sont les affixes de trois points $A$, $B$, $C$ : calculer l'aire du triangle $ABC$.`,
      indices: [T`Question 1 : pose $z=iy$ avec $y$ réel. Que dire de la partie réelle et de la partie imaginaire ?`, T`Question 2 : que donne la comparaison des termes constants ? Et des termes en $z^2$ ?`, T`Question 3 : quel côté du triangle est parallèle à un axe ?`],
      corrige: [
        T`<strong>1.</strong> Avec $z=iy$, $y$ réel : $z^2=-y^2$ et $z^3=-iy^3$. L'équation devient $-iy^3+(4+2i)y^2+(5+8i)iy-10i=0$. Partie réelle : $4y^2-8y=0$, donc $y=0$ ou $y=2$. Partie imaginaire : $-y^3+2y^2+5y-10=0$. $y=0$ donne $-10\neq0$ ; $y=2$ donne $-8+8+10-10=0$. La seule solution imaginaire pure est $2i$.`,
        T`<strong>2.</strong> $(z-2i)(z^2+bz+c)=z^3+(b-2i)z^2+(c-2ib)z-2ic$. Avec les termes constants, $-2ic=-10i$ donne $c=5$. Avec les termes en $z^2$, $b-2i=-4-2i$ donne $b=-4$. Le terme en $z$ vaut alors $5+8i$ : c'est le bon.`,
        T`<strong>3.</strong> $z^2-4z+5=0$ a pour discriminant $-4$ et pour solutions $2+i$ et $2-i$. Les solutions de $(E)$ sont $2i$, $2+i$ et $2-i$. Avec $A(0,2)$, $B(2,1)$ et $C(2,-1)$ : $BC=2$ et la hauteur issue de $A$ est horizontale, de longueur $2$. L'aire vaut $2$.`
      ],
      bareme: [[2, T`Question 1 : je pose $z=iy$ et je sépare les deux parties.`], [1, "Je garde seulement la valeur commune aux deux équations."], [2, "Question 2 : j'identifie les coefficients et je contrôle le dernier."], [3, "Question 3 : je résous l'équation du second degré et je conclus."], [2, "Je calcule l'aire."]] },
    { id: "inverse-somme", titre: T`Quand $z+\frac1z$ est donné`, minutes: 25,
      enonce: T`Soit $\alpha\in\mathbb{R}$.<br>1. Résoudre dans $\mathbb{C}$ l'équation $z^2-2\cos(\alpha)z+1=0$.<br>2. En déduire que, si $z+\frac1z=2\cos\alpha$, alors $z^n+\frac{1}{z^n}=2\cos(n\alpha)$ pour tout $n\in\mathbb{N}$.<br>3. Un complexe $z$ vérifie $z+\frac1z=\sqrt3$. Que vaut $z^{2026}+\frac{1}{z^{2026}}$ ?`,
      indices: [T`Question 1 : quel est le signe du discriminant ? Quelle est une de ses racines carrées ?`, T`Question 2 : à quelle équation du second degré la condition est-elle équivalente ?`, T`Question 3 : quelle valeur de $\alpha$ convient ? Quel est le reste de $2026$ dans la division par $12$ ?`],
      corrige: [
        T`<strong>1.</strong> $\Delta=4\cos^2\alpha-4=-4\sin^2\alpha=(2i\sin\alpha)^2$. Les solutions sont $\cos\alpha+i\sin\alpha=e^{i\alpha}$ et $\cos\alpha-i\sin\alpha=e^{-i\alpha}$, confondues si $\sin\alpha=0$.`,
        T`<strong>2.</strong> $z\neq0$ et, en multipliant par $z$, $z^2-2\cos(\alpha)z+1=0$. Donc $z=e^{i\alpha}$ ou $z=e^{-i\alpha}$. Dans les deux cas, $z^n+\frac{1}{z^n}=e^{in\alpha}+e^{-in\alpha}=2\cos(n\alpha)$.`,
        T`<strong>3.</strong> $\sqrt3=2\cos\frac\pi6$ : on prend $\alpha=\frac\pi6$. $2026=12\times168+10$, donc $\frac{2026\pi}{6}\equiv\frac{10\pi}{6}=\frac{5\pi}{3}\ [2\pi]$. Le nombre cherché vaut $2\cos\frac{5\pi}{3}=1$.`
      ],
      bareme: [[3, "Question 1 : je trouve une racine carrée du discriminant et je reconnais des exponentielles."], [1, T`Question 2 : je précise que $z\neq0$.`], [3, T`Je me ramène à la question 1 et je calcule $z^n+\frac{1}{z^n}$ dans les deux cas.`], [1, T`Question 3 : je trouve $\alpha$.`], [2, "Je réduis l'angle et je conclus."]] }
  ]
},
/* ================================================================== 3.6 */
"racines-unite": {
  exos: [
    { niv: 1, nom: T`Écrire les racines $n$-ièmes de l'unité`, gen(r) {
      const n = r.choix([3, 4, 6]), A = { 3: ["1", T`-\frac{1}{2}+\frac{\sqrt{3}}{2}i`, T`-\frac{1}{2}-\frac{\sqrt{3}}{2}i`], 4: ["1", "i", "-1", "-i"], 6: ["1", T`\frac{1}{2}+\frac{\sqrt{3}}{2}i`, T`-\frac{1}{2}+\frac{\sqrt{3}}{2}i`, "-1", T`-\frac{1}{2}-\frac{\sqrt{3}}{2}i`, T`\frac{1}{2}-\frac{\sqrt{3}}{2}i`] }[n], s = r.oui(.4), P = n, l = s ? A.filter(x => !["1", "-1"].includes(x)) : A;
      return { enonce: s ? T`Donne toutes les solutions <strong>non réelles</strong> de $z^{${P}}=1$.` : T`Donne toutes les solutions dans $\mathbb{C}$ de $z^{${P}}=1$.`, attendu: LISTE(l, s ? [er(A.join(";"), "On demande seulement celles qui ne sont pas réelles.")] : [], { msgManque: T`Ces nombres conviennent, mais il en manque. Combien y a-t-il de racines $${n}$-ièmes de l'unité ?` }), indices: ["Où sont ces points sur le cercle ? Combien y en a-t-il ?"], correction: T`Ce sont les $e^{\frac{2ik\pi}{${n}}}$, pour $k$ de $0$ à $${n - 1}$${s ? ", sans $1$" + (n % 2 ? "" : " ni $-1$") : ""} : $${l.join("$, $")}$.` };
    } },
    { niv: 1, nom: "Réduire un exposant", gen(r) {
      const n = r.ent(5, 12), k = r.ent(20, 300) * (r.oui(.3) ? -1 : 1), v = ((k % n) + n) % n, t = r.oui(.6);
      if (t) return { enonce: T`Soit $\omega=e^{\frac{2i\pi}{${n}}}$. Quel est l'entier $m$ de $0$ à $${n - 1}$ tel que $\omega^{${k}}=\omega^m$ ?`, attendu: NB(v, [], { prefixe: "m=" }), indices: [T`Que vaut $\omega^{${n}}$ ?`], correction: T`$\omega^{${n}}=1$ et $${k}=${n}\times${pn((k - v) / n)}+${v}$. Donc $\omega^{${k}}=${v === 0 ? "1" : v === 1 ? T`\omega` : T`\omega^{${v}}`}$ : $m=${v}$.` };
      const m = r.ent(1, n - 1), w = n - m;
      return { enonce: T`Soit $\omega=e^{\frac{2i\pi}{${n}}}$. Quel est l'entier $m$ de $0$ à $${n - 1}$ tel que $${m === 1 ? T`\overline{\omega}` : T`\overline{\omega^{${m}}}`}=\omega^m$ ?`, attendu: NB(w, w !== m ? [er(String(m), "Le conjugué est de l'autre côté de l'axe des réels.")] : [], { prefixe: "m=" }), indices: [T`Quel lien y a-t-il entre le conjugué et l'inverse d'un nombre de module $1$ ?`], correction: T`$${m === 1 ? T`\overline{\omega}` : T`\overline{\omega^{${m}}}`}=\omega^{-${m}}=\omega^{${n}-${m}}=${w === 1 ? T`\omega` : T`\omega^{${w}}`}$ : $m=${w}$.` };
    } },
    { niv: 1, nom: T`Calculer avec $j$`, gen(r) {
      const n = r.ent(2, 40), a = r.ent(2, 6), [e, v, c] = r.choix([
        [T`1+j^{${n}}+j^{${2 * n}}`, n % 3 ? "0" : "3", n % 3 ? T`$j^{${n}}=${n % 3 === 1 ? "j" : "j^2"}$ et $j^{${2 * n}}=${n % 3 === 1 ? "j^2" : "j"}$ : la somme vaut $1+j+j^2=0$.` : T`$${n}$ est un multiple de $3$ : les trois termes valent $1$.`],
        [T`(${a}-j)(${a}-j^2)`, String(a * a + a + 1), T`On développe : $${a * a}-${a}(j+j^2)+j^3=${a * a}+${a}+1$.`], [T`(${a}+j)(${a}+j^2)`, String(a * a - a + 1), T`On développe : $${a * a}+${a}(j+j^2)+j^3=${a * a}-${a}+1$.`],
        [T`(1+j)^{${6 * (n % 5 + 1)}}`, "1", T`$1+j=-j^2$, donc la puissance vaut $j^{${12 * (n % 5 + 1)}}=1$.`], [T`(1+j)^{${6 * (n % 5) + 3}}`, "-1", T`$1+j=-j^2$ et l'exposant est impair : on obtient $-j^{${12 * (n % 5) + 6}}=-1$.`],
        [T`(j-j^2)^2`, "-3", T`On développe : $j^2-2j^3+j^4=j^2+j-2=-1-2=-3$.`], [T`\frac{1}{1+j}+\frac{1}{1+j^2}`, "1", T`$1+j=-j^2$ et $1+j^2=-j$. La somme vaut $-\frac{1}{j^2}-\frac1j=-j-j^2=1$.`]
      ]);
      return { enonce: T`Calcule $${e}$.`, attendu: CX(v), indices: [T`Que valent $j^3$ et $1+j+j^2$ ?`], correction: c };
    } },
    { niv: 1, nom: "Racines communes", gen(r) {
      const d = r.ent(1, 6), [a, b] = r.choix([[2, 3], [3, 4], [1, 2], [2, 5], [1, 3], [3, 5]]), m = a * d + 0, n = b * d, M = Math.max(m, 2), N = n < 2 ? 3 : n, g = pgcd(M, N);
      return { enonce: T`Combien de complexes vérifient à la fois $z^{${M}}=1$ et $z^{${N}}=1$ ?`, attendu: NB(g, g !== 1 ? [er("1", T`$1$ convient, mais y en a-t-il d'autres ?`)] : [er(String(Math.min(M, N)), "Teste une solution de chaque équation.")]), indices: [T`Que dire de $z^{${N}-${M}}$ ? Et si l'on recommence ?`], correction: T`Si $z^{${M}}=z^{${N}}=1$, alors $z^d=1$ pour toute combinaison $d=${M}u+${N}v$ avec $u$ et $v$ entiers, en particulier pour le PGCD, qui vaut $${g}$. Réciproquement, toute solution de $z^{${g}}=1$ convient : il y en a $${g}$.`.replace(/z\^\{1\}/g, "z") };
    } },
    { niv: 2, nom: T`Résoudre $z^n=w$`, gen(r) {
      const k = r.ent(1, 3), K = k === 1 ? "" : k, s3 = T`\sqrt{3}`, h = (a, b) => { const f = (v, u) => v === 0 ? "" : (v < 0 ? "-" : u) + (Math.abs(v) === 3 ? `${K}${s3}` : Math.abs(v) === 1 ? String(k) : String(2 * k)); const x = f(a, ""), y = f(b, a ? "+" : ""); return x + (y ? y.replace(/^([+-]?)1$/, "$1") + "i" : ""); };
      const [e, l, c] = r.choix([
        [T`z^3=${8 * k ** 3}`, [[2, 0], [-1, 3], [-1, -3]], T`8`], [T`z^3=-${8 * k ** 3}`, [[-2, 0], [1, 3], [1, -3]]], [T`z^3=${8 * k ** 3}i`, [[3, 1], [-3, 1], [0, -2]]], [T`z^3=-${8 * k ** 3}i`, [[0, 2], [3, -1], [-3, -1]]],
        [T`z^4=${16 * k ** 4}`, [[2, 0], [0, 2], [-2, 0], [0, -2]]], [T`z^4=-${4 * k ** 4}`, [[1, 1], [-1, 1], [-1, -1], [1, -1]]], [T`z^6=${64 * k ** 6}`, [[2, 0], [1, 3], [-1, 3], [-2, 0], [-1, -3], [1, -3]]]
      ]), L = l.map(([a, b]) => h(a, b));
      return { enonce: T`Résous dans $\mathbb{C}$ l'équation $${e}$. Donne les solutions sous forme algébrique.`, attendu: LISTE(L, []), indices: ["Quelle est la forme trigonométrique du second membre ?", "Une fois une solution trouvée, de quel angle faut-il tourner ?"], correction: T`On trouve une solution, puis on la multiplie par les racines $${e[2]}$-ièmes de l'unité. Les solutions sont $${L.join("$, $")}$. Leur somme est nulle.` };
    } },
    { niv: 2, nom: "Sommes de racines", gen(r) {
      const n = r.ent(4, 9), p = r.ent(2, 25), a = r.ent(2, 4), [e, v, c] = r.choix([
        [T`\sum_{k=0}^{${n - 1}}\omega^{${p}k}`, p % n ? "0" : String(n), p % n ? T`C'est une somme géométrique de raison $\omega^{${p}}\neq1$, car $${n}$ ne divise pas $${p}$. Et $(\omega^{${p}})^{${n}}=1$ : la somme est nulle.` : T`$${n}$ divise $${p}$ : tous les termes valent $1$, et il y en a $${n}$.`],
        [T`\sum_{k=1}^{${n - 1}}\omega^k`, "-1", T`La somme complète, avec $\omega^0=1$, est nulle.`],
        [T`\sum_{k=0}^{${n - 1}}(${a}+\omega^k)`, String(a * n), T`On sépare : $${n}\times${a}+0$.`],
        [T`\sum_{k=0}^{${n - 1}}|\omega^k-1|^2`, String(2 * n), T`$|\omega^k-1|^2=2-\omega^k-\overline{\omega^k}$. Les deux dernières sommes sont nulles : il reste $2\times${n}$.`],
        [T`\sum_{k=0}^{${n - 1}}(1+\omega^k)^2`, String(n), T`On développe : $${n}+2\times0+\sum_{k=0}^{${n - 1}}\omega^{2k}=${n}$, car $${n}$ ne divise pas $2$.`]
      ]);
      return { enonce: T`Soit $\omega=e^{\frac{2i\pi}{${n}}}$. Calcule $${e}$.`, attendu: NB(v, v !== "0" ? [er("0", "Tous les termes se compensent-ils vraiment ?")] : [er(String(n), T`La raison vaut-elle $1$ ?`)]), indices: ["Est-ce une somme géométrique ? Quelle est sa raison ?", "Que vaut la somme de toutes les racines de l'unité ?"], correction: c };
    } },
    { niv: 2, nom: "Avec un changement d'inconnue", gen(r) {
      const a = [r.ent(-3, 3), r.ent(-3, 3)], m = r.ent(1, 3), A = a[0] || a[1] ? a : [1, 1], z = T`z${alg(-A[0], -A[1]).startsWith("-") ? "" : "+"}${alg(-A[0], -A[1])}`, l = [[m, 0], [0, m], [-m, 0], [0, -m]].map(([x, y]) => alg(A[0] + x, A[1] + y));
      return { enonce: T`Résous dans $\mathbb{C}$ l'équation $(${z})^4=${m ** 4}$.`, attendu: LISTE(l, m !== 0 ? [er(`${alg(A[0] + m, A[1])};${alg(A[0] - m, A[1])}`, T`Dans $\mathbb{C}$, combien l'équation $Z^4=${m ** 4}$ a-t-elle de solutions ?`)] : []), indices: [T`Quelle inconnue auxiliaire simplifie l'équation ?`], correction: T`Avec $Z=${z}$ : $Z^4=${m ** 4}$, donc $Z$ vaut $${m}$, $${alg(0, m)}$, $-${m}$ ou $${alg(0, -m)}$. On ajoute $${alg(...A)}$ : $${l.join("$, $")}$. Les images forment un carré.` };
    } },
    { niv: 2, nom: "Remettre une démonstration dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Montrer que les solutions de $z^n=1$ sont les $e^{\frac{2ik\pi}{n}}$, avec $k\in\mathbb{Z}$.`, l: [T`Soit $z$ un complexe tel que $z^n=1$.`, T`Alors $|z|^n=1$ et $|z|$ est un réel positif, donc $|z|=1$.`, T`Il existe donc un réel $\theta$ tel que $z=e^{i\theta}$.`, T`L'équation devient $e^{in\theta}=1$, donc $n\theta=2k\pi$ avec $k\in\mathbb{Z}$, et $z=e^{\frac{2ik\pi}{n}}$.`, T`Réciproquement, $\left(e^{\frac{2ik\pi}{n}}\right)^n=e^{2ik\pi}=1$ pour tout $k\in\mathbb{Z}$.`], x: [[T`On prend la racine $n$-ième des deux membres : $z=1$.`, T`Dans $\mathbb{C}$, $z^n=1$ n'entraîne pas $z=1$.`]] },
        { e: T`Soit $n\geqslant2$ et $\omega=e^{\frac{2i\pi}{n}}$. Montrer que $\sum_{k=0}^{n-1}\omega^k=0$.`, l: [T`Comme $n\geqslant2$, l'angle $\frac{2\pi}{n}$ est dans $]0\,;\,\pi]$, donc $\omega\neq1$.`, T`On peut donc appliquer la formule de la somme géométrique : la somme vaut $\frac{1-\omega^n}{1-\omega}$.`, T`Or $\omega^n=e^{2i\pi}=1$.`, T`Le numérateur est nul : la somme est nulle.`], x: [[T`Les $n$ termes sont opposés deux à deux.`, T`C'est faux quand $n$ est impair : pour $n=3$, aucun terme n'est l'opposé d'un autre.`]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Quelle phrase introduit l'objet ou justifie qu'on a le droit de calculer ?"]);
    } }
  ],
  rediger: [
    { id: "plus-moins", titre: T`L'équation $(z+1)^n=(z-1)^n$`, minutes: 25,
      enonce: T`Soit $n\geqslant2$ un entier. On cherche les complexes $z$ tels que $(z+1)^n=(z-1)^n$.<br>1. Montrer que $z=1$ n'est pas solution, puis que l'équation équivaut à $\frac{z+1}{z-1}=e^{\frac{2ik\pi}{n}}$ pour un entier $k$ entre $1$ et $n-1$.<br>2. Montrer que les solutions sont les nombres $z_k=-i\frac{\cos\left(\frac{k\pi}{n}\right)}{\sin\left(\frac{k\pi}{n}\right)}$, pour $k$ de $1$ à $n-1$.<br>3. Pouvait-on prévoir, sans calcul, que les solutions sont imaginaires pures ?`,
      indices: [T`Question 1 : pourquoi $k=0$ est-il exclu ?`, T`Question 2 : si $\frac{z+1}{z-1}=u$, que vaut $z$ ? Quel facteur simplifie ensuite le quotient ?`, T`Question 3 : que dit l'égalité des modules de $z+1$ et $z-1$ ?`],
      corrige: [
        T`<strong>1.</strong> Pour $z=1$, on aurait $2^n=0$ : c'est impossible. On peut donc diviser par $(z-1)^n$ : l'équation équivaut à $\left(\frac{z+1}{z-1}\right)^n=1$, donc à $\frac{z+1}{z-1}=e^{\frac{2ik\pi}{n}}$ avec $0\leqslant k\leqslant n-1$. Pour $k=0$, on aurait $z+1=z-1$, impossible.`,
        T`<strong>2.</strong> Posons $u=e^{\frac{2ik\pi}{n}}\neq1$. $z+1=u(z-1)$ équivaut à $z(u-1)=u+1$, soit $z=\frac{u+1}{u-1}$. Avec l'angle moitié, $u+1=2\cos\left(\frac{k\pi}{n}\right)e^{\frac{ik\pi}{n}}$ et $u-1=2i\sin\left(\frac{k\pi}{n}\right)e^{\frac{ik\pi}{n}}$. Donc $z=\frac{\cos\left(\frac{k\pi}{n}\right)}{i\sin\left(\frac{k\pi}{n}\right)}=z_k$. Le sinus n'est pas nul, car $0<\frac{k\pi}{n}<\pi$.`,
        T`<strong>3.</strong> Oui. Si $z$ est solution, $|z+1|^n=|z-1|^n$, donc $|z+1|=|z-1|$ : le point $M$ d'affixe $z$ est à égale distance des points d'affixes $-1$ et $1$. Il est sur la médiatrice du segment, c'est-à-dire sur l'axe des imaginaires purs.`
      ],
      bareme: [[1, T`Question 1 : j'élimine $z=1$ avant de diviser.`], [2, T`Je reconnais une racine $n$-ième de l'unité et j'exclus $k=0$.`], [2, T`Question 2 : j'exprime $z$ avec $u$.`], [3, "J'utilise l'angle moitié et je justifie que le sinus n'est pas nul."], [2, "Question 3 : je passe aux modules et j'interprète."]] },
    { id: "heptagone", titre: T`Une somme avec $\sqrt7$`, minutes: 25,
      enonce: T`On pose $\omega=e^{\frac{2i\pi}{7}}$, $S=\omega+\omega^2+\omega^4$ et $T=\omega^3+\omega^5+\omega^6$.<br>1. Montrer que $T=\overline{S}$ et que $S+T=-1$.<br>2. Calculer $ST$.<br>3. Montrer que $\mathrm{Im}(S)>0$, puis donner $S$ sous forme algébrique.<br>4. En déduire $\sin\frac{2\pi}{7}+\sin\frac{4\pi}{7}+\sin\frac{8\pi}{7}$.`,
      indices: [T`Question 1 : que vaut $\overline{\omega^k}$ ?`, T`Question 2 : que devient $\omega^m$ quand $m\geqslant7$ ?`, T`Question 3 : $\sin\frac{8\pi}{7}=-\sin\frac\pi7$. Quel autre terme le compense ? De quelle équation $S$ est-il solution ?`],
      corrige: [
        T`<strong>1.</strong> $\overline{\omega^k}=\omega^{-k}=\omega^{7-k}$. Donc $\overline{S}=\omega^6+\omega^5+\omega^3=T$. De plus $S+T=\sum_{k=1}^{6}\omega^k=-1$, car la somme des racines $7$-ièmes de l'unité est nulle.`,
        T`<strong>2.</strong> On développe et on utilise $\omega^7=1$ : $ST=\omega^4+\omega^6+\omega^7+\omega^5+\omega^7+\omega^8+\omega^7+\omega^9+\omega^{10}=3+(\omega+\omega^2+\omega^3+\omega^4+\omega^5+\omega^6)=3-1=2$.`,
        T`<strong>3.</strong> $\mathrm{Im}(S)=\sin\frac{2\pi}{7}+\sin\frac{4\pi}{7}-\sin\frac\pi7$. Sur $\left[0\,;\,\frac\pi2\right]$ le sinus est croissant, donc $\sin\frac{2\pi}{7}>\sin\frac\pi7$, et $\sin\frac{4\pi}{7}>0$ : $\mathrm{Im}(S)>0$. $S$ et $T$ sont les solutions de $z^2+z+2=0$, dont le discriminant est $-7$. Donc $S=\frac{-1+i\sqrt7}{2}$.`,
        T`<strong>4.</strong> Cette somme est $\mathrm{Im}(S)=\frac{\sqrt7}{2}$.`
      ],
      bareme: [[2, "Question 1 : je calcule les conjugués et la somme."], [3, T`Question 2 : je développe et je réduis les exposants.`], [2, T`Question 3 : je justifie le signe de $\mathrm{Im}(S)$.`], [2, "Je résous l'équation du second degré et je choisis la bonne solution."], [1, "Question 4 : je lis la partie imaginaire."]] }
  ]
},
/* ================================================================== 3.7 */
"exp-complexe": {
  exos: [
    { niv: 1, nom: "Forme algébrique d'une exponentielle", gen(r) {
      const a = r.ent(2, 6), [n, d, x, y] = r.choix([[1, 3, [1, ""], [1, "3"]], [1, 6, [1, "3"], [1, ""]], [1, 4, [1, "2"], [1, "2"]], [2, 3, [-1, ""], [1, "3"]], [1, 2, null, [2, ""]], [1, 1, [-2, ""], null], [-1, 3, [1, ""], [-1, "3"]], [-1, 2, null, [-2, ""]], [3, 4, [-1, "2"], [1, "2"]]]), f = u => { const q = Q(a * Math.abs(u[0]), 2), R = u[1] ? T`\sqrt{${u[1]}}` : ""; return R ? (q.d === 1 ? (q.n === 1 ? "" : q.n) + R : T`\frac{${q.n === 1 ? "" : q.n}${R}}{${q.d}}`) : texQ(q); };
      const v = (x ? (x[0] < 0 ? "-" : "") + f(x) : "") + (y ? (y[0] < 0 ? "-" : x ? "+" : "") + (f(y) === "1" ? "" : f(y)) + "i" : ""), t = PIF(n, d);
      return { enonce: T`Écris $e^{\ln(${a})${t.startsWith("-") ? "-" : "+"}i${t.replace(/^-/, "")}}$ sous forme algébrique.`, attendu: CA(v), indices: [T`Quel est le module ? Quel est un argument ?`], correction: T`$e^{\ln(${a})}=${a}$, donc le nombre vaut $${a}\left(\cos\left(${t}\right)+i\sin\left(${t}\right)\right)=${v}$.` };
    } },
    { niv: 1, nom: "Module d'une exponentielle", gen(r) {
      const a = r.nz(-4, 4), b = r.nz(-5, 5), t = r.oui(), z = [a, b], w = [r.nz(-3, 3), r.nz(-3, 3)], p = cmul(z, w), x = t ? a : p[0];
      return { enonce: T`Quel est le module de $e^{${t ? alg(a, b) : T`${pa(...z)}${pa(...w)}`}}$ ?`, attendu: RE(x === 0 ? "1" : x === 1 ? "e" : `e^{${x}}`, t ? [er(`e^{${Math.abs(a) + Math.abs(b)}}`, T`Seule la partie réelle de l'exposant compte.`), er(`e^{${racT(a * a + b * b)}}`, T`$|e^z|$ n'est pas $e^{|z|}$.`)].filter(e => Math.abs(a) + Math.abs(b) !== x) : []), indices: [T`Comment lire le module sur $e^{x+iy}=e^xe^{iy}$ ?`], correction: T`${t ? "" : T`$${pa(...z)}${pa(...w)}=${alg(...p)}$. `}$|e^z|=e^{\mathrm{Re}(z)}$ : le module est $${x === 0 ? "e^0=1" : x === 1 ? "e" : `e^{${x}}`}$.` };
    } },
    { niv: 1, nom: "Simplifier", gen(r) {
      const a = r.ent(2, 5), b = r.hors(2, 5, [a]), [n, d, V] = r.choix([[1, 1, -1], [1, 2, "i"], [-1, 2, "-i"], [2, 1, 1]]), k = r.ent(1, 3), q = Q(k, r.choix([5, 7, 9])), s = qSub(Q(n, d), q), im = x => { const t = PIF(x.n, x.d); return (t.startsWith("-") ? "-" : "+") + "i" + t.replace(/^-/, ""); }, m = r.oui(), N = m ? a * b : a;
      const v = V === 1 ? String(N) : V === -1 ? String(-N) : V === "i" ? `${N}i` : `-${N}i`;
      return { enonce: m ? T`Calcule $e^{\ln(${a})${im(q)}}\times e^{\ln(${b})${im(s)}}$.` : T`Calcule $e^{\ln(${a})${im(q)}}\times e^{${im(s).replace(/^\+/, "")}}$.`, attendu: CX(v, [er(V === 1 ? String(-N) : V === -1 ? String(N) : V === "i" ? `-${N}i` : `${N}i`, T`Quel est l'argument du produit ?`), ...(m ? [er(v.replace(String(N), String(a + b)), T`$e^{\ln a}e^{\ln b}$ vaut-il $a+b$ ou $ab$ ?`)] : [])]), indices: ["Que devient un produit d'exponentielles ?"], correction: T`On additionne les exposants. Le module est $${m ? T`${a}\times${b}=${N}` : N}$ et l'argument $${PIF(q.n, q.d)}+\left(${PIF(s.n, s.d)}\right)=${PIF(n, d)}$. On obtient $${v}$.` };
    } },
    { niv: 1, nom: "Des exponentielles égales", gen(r) {
      const a = r.ent(1, 5), b = r.ent(1, 3), t = (x, k) => T`$${x}${k < 0 ? "-" : "+"}${Math.abs(k) === 1 ? "" : Math.abs(k)}i\pi$`, u = r.choix([2, 4, 6]);
      return plusieurs(r, T`Soit $w=${t(a, b).slice(1, -1)}$. Quels nombres $z$ vérifient $e^z=e^w$ ?`, [[t(a, b + u), true, T`Quel est l'écart avec $w$ ? Est-ce un multiple de $2i\pi$ ?`], [t(a, b - 4), true, T`Quel est l'écart avec $w$ ? Est-ce un multiple de $2i\pi$ ?`], [t(a, b + 1), false, T`L'écart est $i\pi$ : que vaut $e^{i\pi}$ ?`], [t(a + 2, b), false, T`Les parties réelles sont différentes : que dire des modules ?`]], T`Il faut la même partie réelle, $${a}$, et des parties imaginaires qui diffèrent d'un multiple de $2\pi$.`, [T`Quel écart entre $z$ et $w$ est permis ?`]);
    } },
    { niv: 2, nom: T`Résoudre $e^z=w$`, gen(r) {
      const [z, m, n, d] = r.choix(USUELS), k = r.ent(1, 3), M = m === "2" ? 2 * k : null, L = M ? T`\ln(${M})` : k === 1 ? T`\frac{1}{2}\ln(2)` : T`\ln(${k}\sqrt{2})`, t = PIF(n, d), v = x => L + (x.startsWith("-") ? "-" : "+") + "i" + x.replace(/^-/, "");
      return { enonce: T`Trouve la solution de $e^z=${k === 1 ? z : `${k}(${z})`}$ dont la partie imaginaire est dans $]-\pi\,;\,\pi]$.`, attendu: CX(v(t), [er(`${M || (k === 1 ? "" : k) + T`\sqrt{2}`}${t.startsWith("-") ? "-" : "+"}i${t.replace(/^-/, "")}`, T`La partie réelle de $z$ n'est pas le module : comment écrire ce module comme une exponentielle ?`), er(v(PIF(-n, d)), "Vérifie le signe de l'argument.")], { prefixe: "z=" }), indices: ["Quelle est la forme trigonométrique du second membre ?", "Comment écrire son module comme une exponentielle ?"], correction: T`Le second membre vaut $${M || (k === 1 ? "" : k) + T`\sqrt{2}`}${expi(n, d)}$. Donc $\mathrm{Re}(z)=${L}$ et $\mathrm{Im}(z)\equiv${t}\ [2\pi]$ : $z=${v(t)}$.` };
    } },
    { niv: 2, nom: T`Une équation en $e^z$`, gen(r) {
      const t = r.ent(0, 2), a = r.ent(2, 5), b = r.hors(2, 6, [a]);
      const [e, l, c, w] = t === 0 ? [T`e^{2z}-${a + b}e^z+${a * b}=0`, [T`\ln(${a})`, T`\ln(${b})`], T`$Z=${a}$ ou $Z=${b}$`, `${a};${b}`] : t === 1 ? [T`e^{2z}+${a * a}=0`, [T`\ln(${a})+\frac{i\pi}{2}`, T`\ln(${a})+\frac{3i\pi}{2}`], T`$Z=${a}i$ ou $Z=-${a}i$`, `${a}i;-${a}i`] : [T`e^{2z}${a === b + 1 ? "-" : a > b ? "-" + (a - b) : "+" + (b - a === 1 ? "" : b - a)}e^z-${a * b}=0`.replace("-1e", "-e"), [T`\ln(${a})`, T`\ln(${b})+i\pi`], T`$Z=${a}$ ou $Z=-${b}$`, `${a};-${b}`];
      return { enonce: T`Trouve les solutions de $${e}$ dont la partie imaginaire est dans $[0\,;\,2\pi[$.`, attendu: LISTE(l, [er(w, T`Ce sont les valeurs de $e^z$. Que vaut $z$ ?`)]), indices: [T`Quelle inconnue auxiliaire donne une équation du second degré ?`, T`Pour chaque valeur trouvée, combien de solutions ont leur partie imaginaire dans $[0\,;\,2\pi[$ ?`], correction: T`Avec $Z=e^z$ : ${c}. On écrit chaque valeur comme une exponentielle, avec un argument dans $[0\,;\,2\pi[$ : $${l.join("$ et $")}$.` };
    } },
    { niv: 2, nom: "Compter les solutions", gen(r) {
      const a = r.ent(1, 3), R = r.ent(7, 40), t = r.oui(), W = t ? "1" : "-1", v = t ? 2 * Math.floor(R / (2 * Math.PI)) + 1 : 2 * Math.floor((R / Math.PI + 1) / 2);
      return { enonce: T`Combien l'équation $e^z=${W}$ a-t-elle de solutions dans le disque $|z|\leqslant ${R}$ ?`, attendu: NB(v, [er(String((v - (t ? 1 : 0)) / 2), "N'oublie pas les solutions dont la partie imaginaire est négative.")]), indices: [T`Quelles sont toutes les solutions dans $\mathbb{C}$ ? Où sont-elles dans le plan ?`], correction: T`Les solutions sont les $${t ? T`2ik\pi` : T`i(2k+1)\pi`}$, avec $k\in\mathbb{Z}$ : elles sont sur l'axe des imaginaires purs. Il faut $${t ? T`2|k|\pi` : T`|2k+1|\pi`}\leqslant${R}$, et $\frac{${R}}{\pi}\approx${texDec(Q(Math.floor(R / Math.PI * 100), 100))}$. Il y en a $${v}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tout $z\in\mathbb{C}$, $e^z\neq0$.`, true, T`$|e^z|=e^{\mathrm{Re}(z)}>0$.`],
      [T`Pour tout $z\in\mathbb{C}$, $e^z$ est un réel strictement positif.`, false, T`$e^{i\pi}=-1$ et $e^{i\frac\pi2}=i$.`],
      [T`Pour tout $z\in\mathbb{C}$, $\overline{e^z}=e^{\overline{z}}$.`, true, T`$\overline{e^xe^{iy}}=e^xe^{-iy}=e^{x-iy}$.`],
      [T`Si $e^z$ est réel, alors $z$ est réel.`, false, T`$e^{i\pi}=-1$. La condition est $\mathrm{Im}(z)\equiv0\ [\pi]$.`],
      [T`$|e^z|=1$ si et seulement si $z$ est imaginaire pur.`, true, T`$|e^z|=e^{\mathrm{Re}(z)}$ vaut $1$ si et seulement si $\mathrm{Re}(z)=0$.`],
      [T`Si $|z|\leqslant1$, alors $|e^z|\leqslant1$.`, false, T`Avec $z=1$ : $|e^z|=e>1$.`],
      [T`Pour tout complexe $w$, l'équation $e^z=w$ a une infinité de solutions.`, false, T`Pour $w=0$, il n'y en a aucune. C'est vrai pour tout $w\neq0$.`],
      [T`Pour tout $z\in\mathbb{C}$ et tout $n\in\mathbb{Z}$, $(e^z)^n=e^{nz}$.`, true, T`Cela se déduit de $e^{z+w}=e^ze^w$.`]
    ], { faux: T`Cherche un contre-exemple avec $z=i\pi$ ou $z=0$.`, indice: T`Écris $z=x+iy$. Que valent le module et l'argument de $e^z$ ?` }) }
  ],
  rediger: [
    { id: "bande", titre: "Ce que l'exponentielle fait d'une droite", minutes: 20,
      enonce: T`On note $f$ l'application $z\mapsto e^z$, de $\mathbb{C}$ dans $\mathbb{C}$.<br>1. Soit $a\in\mathbb{R}$. Quel est l'ensemble des $f(z)$ quand $z$ décrit la droite $\mathrm{Re}(z)=a$ ?<br>2. Soit $b\in\mathbb{R}$. Même question pour la droite $\mathrm{Im}(z)=b$.<br>3. $f$ est-elle injective ? surjective ?<br>4. On note $B$ l'ensemble des complexes dont la partie imaginaire est dans $]-\pi\,;\,\pi]$. Montrer que $f$ réalise une bijection de $B$ sur $\mathbb{C}^*$.`,
      indices: [T`Question 1 : que vaut le module de $e^{a+iy}$ ? Que devient l'argument quand $y$ varie ?`, T`Question 3 : que valent $e^0$ et $e^{2i\pi}$ ? Quel nombre n'est jamais atteint ?`, T`Question 4 : pour $w\neq0$, combien d'arguments $w$ a-t-il dans $]-\pi\,;\,\pi]$ ?`],
      corrige: [
        T`<strong>1.</strong> $e^{a+iy}=e^ae^{iy}$ avec $y\in\mathbb{R}$ quelconque : on obtient tous les nombres de module $e^a$, c'est-à-dire le cercle de centre $O$ et de rayon $e^a$.`,
        T`<strong>2.</strong> $e^{x+ib}=e^xe^{ib}$. Quand $x$ décrit $\mathbb{R}$, $e^x$ décrit $]0\,;\,+\infty[$ : on obtient la demi-droite issue de $O$, privée de $O$, dont les points ont pour argument $b$.`,
        T`<strong>3.</strong> $e^0=e^{2i\pi}=1$ : $f$ n'est pas injective. $e^z$ n'est jamais nul : $0$ n'a pas d'antécédent, $f$ n'est pas surjective.`,
        T`<strong>4.</strong> Soit $w\in\mathbb{C}^*$, $w=re^{i\theta}$ avec $r>0$ et $\theta\in]-\pi\,;\,\pi]$ ; cet argument est unique dans cet intervalle. $e^z=w$ avec $z=x+iy$ équivaut à $e^x=r$ et $y\equiv\theta\ [2\pi]$. Dans $B$, cela donne $x=\ln r$ et $y=\theta$ : il y a exactement un antécédent. $f$ réalise donc une bijection de $B$ sur $\mathbb{C}^*$.`
      ],
      bareme: [[2, "Question 1 : je trouve le cercle complet."], [2, "Question 2 : je trouve la demi-droite, sans l'origine."], [2, "Question 3 : je justifie les deux réponses."], [3, "Question 4 : je montre que chaque nombre non nul a exactement un antécédent."], [1, "Je conclus avec le bon ensemble d'arrivée."]] },
    { id: "cosinus-complexe", titre: "Un cosinus qui dépasse 1", minutes: 25,
      enonce: T`Pour $z\in\mathbb{C}$, on pose $c(z)=\frac{e^{iz}+e^{-iz}}{2}$.<br>1. Que vaut $c(z)$ quand $z$ est réel ?<br>2. Résoudre dans $\mathbb{C}$ l'équation $c(z)=2$.<br>3. Résoudre dans $\mathbb{C}$ l'équation $c(z)=0$. Obtient-on de nouvelles solutions par rapport à l'équation dans $\mathbb{R}$ ?`,
      indices: [T`Question 2 : pose $Z=e^{iz}$. Quelle équation du second degré obtiens-tu ?`, T`Question 2 : comment écrire $2+\sqrt3$ comme une exponentielle ?`, T`Question 3 : à quoi est égal $e^{2iz}$ ?`],
      corrige: [
        T`<strong>1.</strong> Si $z$ est réel, c'est une formule d'Euler : $c(z)=\cos z$.`,
        T`<strong>2.</strong> Posons $Z=e^{iz}$, qui n'est pas nul. $c(z)=2$ équivaut à $Z+\frac1Z=4$, soit $Z^2-4Z+1=0$. Donc $Z=2+\sqrt3$ ou $Z=2-\sqrt3$, deux réels strictement positifs. $e^{iz}=e^{\ln(2+\sqrt3)}$ équivaut à $iz=\ln(2+\sqrt3)+2ik\pi$, soit $z=2k\pi-i\ln(2+\sqrt3)$. Comme $2-\sqrt3=\frac{1}{2+\sqrt3}$, l'autre valeur donne $z=2k\pi+i\ln(2+\sqrt3)$. Les solutions sont ces nombres, avec $k\in\mathbb{Z}$.`,
        T`<strong>3.</strong> $c(z)=0$ équivaut à $e^{iz}=-e^{-iz}$, soit $e^{2iz}=-1=e^{i\pi}$. Donc $2iz=i\pi+2ik\pi$ et $z=\frac\pi2+k\pi$, avec $k\in\mathbb{Z}$. Toutes les solutions sont réelles : on n'en gagne aucune.`
      ],
      bareme: [[1, "Question 1 : je reconnais une formule d'Euler."], [2, T`Question 2 : je pose $Z=e^{iz}$ et je résous l'équation du second degré.`], [3, "Je résous les deux équations avec l'exponentielle, sans oublier la période."], [3, "Question 3 : je me ramène à une égalité de deux exponentielles."], [1, "Je conclus sur les solutions réelles."]] }
  ]
},
/* ================================================================== 3.8 */
"geometrie-complexe": {
  exos: [
    { niv: 1, nom: "Calculer la fraction", gen(r) {
      const a = [r.ent(-3, 3), r.ent(-3, 3)], u = gauss(r, 3), [k, d] = r.choix([[[0, 1], ""], [[0, -1], ""], [[0, 2], ""], [[2, 0], ""], [[-1, 0], ""], [[1, 1], ""], [[1, -1], ""], [[-2, 0], ""]]), v = cmul(u, k), b = [a[0] + u[0], a[1] + u[1]], c = [a[0] + v[0], a[1] + v[1]], n = k[0] ** 2 + k[1] ** 2;
      return { enonce: T`$A$, $B$, $C$ ont pour affixes $a=${alg(...a)}$, $b=${alg(...b)}$ et $c=${alg(...c)}$. Calcule $\frac{c-a}{b-a}$.`, attendu: CX(alg(...k), [er(alg(Q(k[0], n), Q(-k[1], n)), "Tu as peut-être inversé la fraction.")].filter(() => !(n === 1 && k[1] === 0))), indices: [T`Que valent $b-a$ et $c-a$ ?`], correction: T`$b-a=${alg(...u)}$ et $c-a=${alg(...v)}$. En multipliant par le conjugué, on trouve $${alg(...k)}$${k[0] === 0 ? " : l'angle en $A$ est droit" : k[1] === 0 ? " : les points sont alignés" : ""}.` };
    } },
    { niv: 1, nom: "Quatrième sommet d'un parallélogramme", gen(r) {
      const a = [r.ent(-4, 4), r.ent(-4, 4)], u = gauss(r, 4); let v; do v = gauss(r, 4); while (u[0] * v[1] === u[1] * v[0]); const b = [a[0] + u[0], a[1] + u[1]], d = [a[0] + v[0], a[1] + v[1]], c = [b[0] + v[0], b[1] + v[1]];
      return { enonce: T`$A$, $B$, $C$ ont pour affixes $${alg(...a)}$, $${alg(...b)}$ et $${alg(...c)}$. Quelle est l'affixe du point $D$ tel que $ABCD$ soit un parallélogramme ?`, attendu: CX(alg(...d), [er(alg(b[0] + c[0] - a[0], b[1] + c[1] - a[1]), T`Avec ce point, c'est $ABDC$ qui est un parallélogramme. Quels vecteurs doivent être égaux ?`), er(alg(a[0] + b[0] - c[0], a[1] + b[1] - c[1]), T`Quels vecteurs doivent être égaux ? Fais un dessin.`)]), indices: [T`Quelle égalité de vecteurs traduit « $ABCD$ est un parallélogramme » ?`], correction: T`$\overrightarrow{AB}=\overrightarrow{DC}$ donne $b-a=c-d$, donc $d=a-b+c=${alg(...d)}$.` };
    } },
    { niv: 1, nom: "Image d'un point", gen(r) {
      const z = gauss(r, 5), t = r.ent(0, 5), b = gauss(r, 4), k = r.choix([-3, -2, 2, 3]), [e, p, c] = [
        [T`la rotation de centre $O$ et d'angle $\frac{\pi}{2}$`, cmul(z, [0, 1]), T`On multiplie par $${T`e^{i\frac{\pi}{2}}`}=i$`], [T`la rotation de centre $O$ et d'angle $-\frac{\pi}{2}$`, cmul(z, [0, -1]), T`On multiplie par $-i$`], [T`la rotation de centre $O$ et d'angle $\pi$`, [-z[0], -z[1]], T`On multiplie par $-1$`],
        [T`la translation de vecteur d'affixe $${alg(...b)}$`, [z[0] + b[0], z[1] + b[1]], T`On ajoute $${alg(...b)}$`], [T`l'homothétie de centre $O$ et de rapport $${k}$`, [k * z[0], k * z[1]], T`On multiplie par $${k}$`], [T`la symétrie par rapport à l'axe des réels`, [z[0], -z[1]], "On prend le conjugué"]
      ][t];
      return { enonce: T`$M$ a pour affixe $${alg(...z)}$. Quelle est l'affixe de son image par ${e} ?`, attendu: CX(alg(...p), t < 2 ? [er(alg(-p[0], -p[1]), "Tu as tourné dans l'autre sens.")] : []), indices: ["Quelle opération sur les affixes correspond à cette transformation ?"], correction: T`${c} : on obtient $${alg(...p)}$.` };
    } },
    { niv: 1, nom: "Nature d'un triangle", gen(r) {
      const L = [[T`i`, 0], [T`-i`, 0], [T`e^{\frac{i\pi}{3}}`, 1], [T`e^{-\frac{i\pi}{3}}`, 1], [T`2i`, 2], [T`-\frac{1}{3}i`, 2], [T`e^{\frac{i\pi}{5}}`, 3], [T`e^{-\frac{2i\pi}{5}}`, 3], ["-2", 4], [T`\frac{3}{2}`, 4]], R = [T`$ABC$ est rectangle isocèle en $A$`, T`$ABC$ est équilatéral`, T`$ABC$ est rectangle en $A$, non isocèle`, T`$ABC$ est isocèle en $A$, sans être rectangle ni équilatéral`, T`$A$, $B$, $C$ sont alignés`], [q, k] = r.choix(L);
      const M = ["Le module vaut-il $1$ ? L'angle est-il droit ?", "Le module vaut-il $1$ ? L'angle vaut-il $\\frac{\\pi}{3}$ ?", "Que dire du module et de l'argument ?", "Que dire du module et de l'argument ?", "Le quotient est-il réel ?"];
      return { enonce: T`Trois points distincts $A$, $B$, $C$ vérifient $\frac{c-a}{b-a}=${q}$. Que peut-on dire ?`, attendu: { type: "qcm", choix: R, valeur: k, erreurs: R.map((_, i) => i === k ? null : er(i, M[i])).filter(Boolean) }, indices: ["Que donnent le module et l'argument de ce quotient ?"], correction: T`Le module donne $\frac{AC}{AB}$, l'argument donne l'angle en $A$. <strong>${R[k]}.</strong>` };
    } },
    { niv: 2, nom: "Trouver un sommet", gen(r) {
      const a = [r.ent(-3, 3), r.ent(-3, 3)], u = gauss(r, 4), s = r.signe(), v = cmul(u, [0, s]), b = [a[0] + u[0], a[1] + u[1]], t = r.oui(), c = t ? [a[0] + v[0], a[1] + v[1]] : [b[0] + v[0], b[1] + v[1]], f = t ? [a[0] - v[0], a[1] - v[1]] : [b[0] - v[0], b[1] - v[1]];
      return { enonce: t ? T`$A$ et $B$ ont pour affixes $${alg(...a)}$ et $${alg(...b)}$. Quelle est l'affixe du point $C$ tel que $ABC$ soit rectangle isocèle en $A$, avec $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv${s > 0 ? "" : "-"}\frac{\pi}{2}\ [2\pi]$ ?` : T`$A$ et $B$ ont pour affixes $${alg(...a)}$ et $${alg(...b)}$. Quelle est l'affixe du point $C$ tel que $ABCD$ soit un carré de sens ${s > 0 ? "direct" : "indirect"} ?`, attendu: CX(alg(...c), [er(alg(...f), "Ce point est de l'autre côté : vérifie le sens."), ...(t ? [] : [er(alg(a[0] + v[0], a[1] + v[1]), T`C'est l'affixe de $D$.`)])]), indices: [t ? T`Par quel nombre faut-il multiplier l'affixe de $\overrightarrow{AB}$ ?` : T`Comment passe-t-on de $\overrightarrow{AB}$ à $\overrightarrow{BC}$ ?`], correction: t ? T`$c-a=${s > 0 ? "" : "-"}i(b-a)=${s > 0 ? "" : "-"}i(${alg(...u)})=${alg(...v)}$. Donc $c=${alg(...c)}$.` : T`$\overrightarrow{BC}$ s'obtient en tournant $\overrightarrow{AB}$ d'un quart de tour : $c-b=${s > 0 ? "" : "-"}i(b-a)=${alg(...v)}$. Donc $c=${alg(...c)}$.` };
    } },
    { niv: 2, nom: "Alignement", gen(r) {
      const a = [r.ent(-3, 3), r.ent(-3, 3)], u = [r.nz(-3, 3), r.nz(-4, 4)], k = r.hors(-3, 4, [0, 1]), b = [a[0] + u[0], a[1] + u[1]], c = [a[0] + k * u[0], a[1] + k * u[1]];
      return { enonce: T`$A$, $B$, $C$ ont pour affixes $${alg(...a)}$, $${alg(...b)}$ et $${c[0]}+it$, avec $t$ réel. Pour quelle valeur de $t$ sont-ils alignés ?`.replace("$0+it$", "$it$"), attendu: NB(c[1], [], { prefixe: "t=" }), indices: [T`Que doit-on dire de $\frac{c-a}{b-a}$ ?`, T`Quand un nombre est-il égal à son conjugué ?`], correction: T`$b-a=${alg(...u)}$ et $c-a=${k * u[0]}+${a[1] ? `i(t${plus(-a[1])})` : "it"}$. Le quotient est réel quand $c-a=\lambda(b-a)$ avec $\lambda$ réel : $\lambda=${k}$, donc ${a[1] ? T`$t${plus(-a[1])}=${k * u[1]}$ et ` : ""}$t=${c[1]}$.` };
    } },
    { niv: 2, mpsi: true, nom: "Centre d'une similitude", gen(r) {
      const a = r.choix([[0, 1], [0, -1], [1, 1], [1, -1], [0, 2], [2, 0], [-1, 0], [0, -2], [1, 2], [3, 0]]), w = [r.ent(-3, 3), r.nz(-3, 3)], um = [1 - a[0], -a[1]], b = cmul(w, um), A = a[1] === 0 ? (a[0] === -1 ? "-" : a[0]) : a[0] === 0 ? alg(...a) : `(${alg(...a)})`, B = alg(...b);
      return { enonce: T`L'application $z\mapsto ${A}z${B.startsWith("-") ? B : "+" + B}$ a un unique point fixe. Quelle est son affixe ?`, attendu: CX(alg(...w), [er(B, T`C'est l'image de l'origine. Quelle équation vérifie un point fixe ?`)].filter(() => b[0] !== w[0] || b[1] !== w[1])), indices: ["Quelle équation vérifie un point fixe ?"], correction: T`On résout $z=${A}z${B.startsWith("-") ? B : "+" + B}$ : $${um[1] ? `(${alg(...um)})` : um[0] === -1 ? "-" : um[0]}z=${B}$, donc $z=${alg(...w)}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Si $\frac{c-a}{b-a}=2$, alors $B$ est le milieu de $[AC]$.`, true, T`$\overrightarrow{AC}=2\overrightarrow{AB}$.`],
      [T`Si $\left|\frac{c-a}{b-a}\right|=1$, alors $ABC$ est équilatéral.`, false, T`On sait seulement que $AC=AB$ : le triangle est isocèle en $A$. Il faut aussi l'angle.`],
      [T`Le milieu de $[AB]$ a pour affixe $\frac{a+b}{2}$.`, true, T`C'est la moyenne des coordonnées.`],
      [T`L'application $z\mapsto-\overline{z}$ correspond à la symétrie par rapport à l'axe des imaginaires purs.`, true, T`Si $z=x+iy$, $-\overline{z}=-x+iy$ : l'ordonnée est conservée, l'abscisse change de signe.`],
      [T`$ABCD$ est un parallélogramme si et seulement si $a+b=c+d$.`, false, T`Il faut $\overrightarrow{AB}=\overrightarrow{DC}$, soit $a+c=b+d$ : les diagonales ont le même milieu.`],
      [T`Si $a+jb+j^2c=0$ et si $A$, $B$, $C$ sont distincts, alors $ABC$ est équilatéral.`, true, T`C'est la caractérisation des triangles équilatéraux directs.`],
      [T`Multiplier une affixe par $1+i$, c'est tourner de $\frac\pi4$ autour de $O$ sans changer les distances.`, false, T`$|1+i|=\sqrt2$ : les distances sont aussi multipliées par $\sqrt2$.`],
      [T`Les droites $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si $\frac{d-c}{b-a}$ est imaginaire pur (avec $A\neq B$ et $C\neq D$).`, true, T`L'argument de ce quotient est l'angle entre les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$.`]
    ], { faux: "Cherche un contre-exemple avec des points simples, dont l'origine.", indice: "Que disent le module et l'argument ? Fais un dessin." }) }
  ],
  rediger: [
    { id: "carres-exterieurs", titre: "Quatre carrés autour d'un quadrilatère", minutes: 25,
      enonce: T`$ABCD$ est un quadrilatère convexe direct, de sommets d'affixes $a$, $b$, $c$, $d$. On construit à l'extérieur un carré sur chaque côté. On note $P$, $Q$, $R$, $S$ les centres des carrés construits sur $[AB]$, $[BC]$, $[CD]$, $[DA]$, d'affixes $p$, $q$, $r$, $s$.<br>1. Expliquer pourquoi $a-p=i(b-p)$, et en déduire que $p=\frac{(1+i)a+(1-i)b}{2}$.<br>2. Donner de même $q$, $r$ et $s$.<br>3. Montrer que $s-q=i(r-p)$. Que peut-on en conclure pour les segments $[PR]$ et $[QS]$ ?`,
      indices: [T`Question 1 : le triangle $PAB$ est rectangle isocèle en $P$. Dans quel sens tourne-t-on de $\overrightarrow{PB}$ à $\overrightarrow{PA}$ ?`, T`Question 2 : quelles lettres faut-il échanger ?`, T`Question 3 : que valent $i(1+i)$ et $i(1-i)$ ?`],
      corrige: [
        T`<strong>1.</strong> $P$ est le centre d'un carré de côté $[AB]$ : $PAB$ est rectangle isocèle en $P$. $ABCD$ est direct et $P$ est à l'extérieur, donc à droite quand on va de $A$ vers $B$ : on passe de $\overrightarrow{PB}$ à $\overrightarrow{PA}$ par un quart de tour dans le sens direct. Donc $a-p=i(b-p)$, soit $(1-i)p=a-ib$. On multiplie par $1+i$ : $2p=(1+i)a+(1-i)b$.`,
        T`<strong>2.</strong> On avance d'une lettre à chaque fois : $q=\frac{(1+i)b+(1-i)c}{2}$, $r=\frac{(1+i)c+(1-i)d}{2}$ et $s=\frac{(1+i)d+(1-i)a}{2}$.`,
        T`<strong>3.</strong> $r-p=\frac{(1+i)(c-a)+(1-i)(d-b)}{2}$. Comme $i(1+i)=-(1-i)$ et $i(1-i)=1+i$, $i(r-p)=\frac{(1-i)(a-c)+(1+i)(d-b)}{2}=s-q$. Les vecteurs $\overrightarrow{PR}$ et $\overrightarrow{QS}$ ont la même longueur, et on passe du premier au second par un quart de tour : $[PR]$ et $[QS]$ ont la même longueur et sont portés par des droites perpendiculaires. C'est le théorème de Van Aubel.`
      ],
      bareme: [[2, "Question 1 : je traduis « rectangle isocèle » avec le bon sens."], [2, T`J'en tire $p$.`], [2, "Question 2 : je donne les trois autres affixes."], [2, "Question 3 : je démontre l'égalité."], [2, "Je conclus sur les longueurs et sur l'angle."]] },
    { id: "napoleon", titre: "Trois triangles équilatéraux", minutes: 25,
      enonce: T`On rappelle qu'un triangle $XYZ$, de sommets d'affixes $x$, $y$, $z$, est équilatéral direct si et seulement si $x+jy+j^2z=0$.<br>$ABC$ est un triangle direct, de sommets d'affixes $a$, $b$, $c$. On construit à l'extérieur trois triangles équilatéraux $BCA'$, $CAB'$ et $ABC'$. On note $P$, $Q$, $R$ leurs centres de gravité, d'affixes $p$, $q$, $r$.<br>1. Expliquer pourquoi le triangle $A'CB$ est direct. En déduire que $a'=-jc-j^2b$, puis que $3p=(1-j^2)b+(1-j)c$.<br>2. Donner de même $q$ et $r$.<br>3. Montrer que $PQR$ est équilatéral, et qu'il a le même centre de gravité que $ABC$.`,
      indices: [T`Question 1 : de quel côté de $(BC)$ se trouve $A'$ ? Et $A$ ?`, T`Question 2 : que deviennent les lettres quand on tourne $a\to b\to c\to a$ ?`, T`Question 3 : que vaut le coefficient de $a$ dans $p+jq+j^2r$ ?`],
      corrige: [
        T`<strong>1.</strong> $ABC$ est direct, donc $BCA$ aussi. $A'$ est de l'autre côté de $(BC)$ : $BCA'$ est indirect, donc $A'CB$ est direct. Le critère donne $a'+jc+j^2b=0$. Alors $3p=a'+b+c=(1-j^2)b+(1-j)c$.`,
        T`<strong>2.</strong> En avançant d'une lettre : $3q=(1-j^2)c+(1-j)a$ et $3r=(1-j^2)a+(1-j)b$.`,
        T`<strong>3.</strong> Dans $3(p+jq+j^2r)$, le coefficient de $a$ est $j(1-j)+j^2(1-j^2)=j-j^2+j^2-j^4=0$, car $j^4=j$. Celui de $b$ est $(1-j^2)+j^2(1-j)=1-j^3=0$. Celui de $c$ est $(1-j)+j(1-j^2)=1-j^3=0$. Donc $p+jq+j^2r=0$ : $PQR$ est équilatéral direct (ces trois points sont distincts : $p=q$ donnerait $a+jc+j^2b=0$, donc un triangle $ABC$ indirect).`,
        T`Enfin $3(p+q+r)=(2-j-j^2)(a+b+c)=3(a+b+c)$, car $j+j^2=-1$. Les deux triangles ont donc le même centre de gravité. Ce résultat porte le nom de théorème de Napoléon.`
      ],
      bareme: [[2, "Question 1 : je justifie le sens du triangle."], [2, T`J'obtiens $a'$ puis $p$.`], [1, "Question 2 : je donne les deux autres affixes."], [3, "Question 3 : je calcule les trois coefficients et je conclus avec le critère."], [2, "Je calcule le centre de gravité."]] }
  ]
}
};
