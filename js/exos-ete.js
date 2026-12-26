"use strict";
/* Exercices de la passerelle (chapitre 0). Même format que js/exos-suites.js (fabriques de réponses dans js/outils.js ; PIF, SOLPI, PX dans js/exos-calcul.js). */
const DIT_ETE = { vrai: "Essaie de le démontrer : quelle règle du cours s'applique ?", faux: "Cherche un contre-exemple avec des valeurs simples.", indice: "Teste l'affirmation sur des valeurs simples, puis cherche la règle qui la justifie." };
/* Puissance « a^{n} » sans exposant 1 ; signe suivi d'un nombre ; racine de n simplifiée k√b. */
const pu0 = (a, n) => n === 1 ? `${a}` : `${a}^{${n}}`, sg0 = c => (c < 0 ? "-" : "+") + Math.abs(c), rac0 = (k, b) => k === 1 ? T`\sqrt{${b}}` : k === -1 ? T`-\sqrt{${b}}` : T`${k}\sqrt{${b}}`;
/* Exposant affine, constante devant e. */
const ex0 = (a, b = 0) => `e^{${texPoly({ 1: a, 0: b })}}`, dev0 = l => texPoly(Object.fromEntries(l.map((c, k) => [l.length - 1 - k, c])));
const FX0 = (v, erreurs = [], extra = {}) => FN(v, erreurs, { ...PX, ...extra }), POS0 = { points: [.3, .7, 1.2, 1.9, 2.6, 3.4] };
const EXP0 = (v, erreurs = [], extra = {}) => ({ type: "expr", valeur: v, erreurs, ...extra });

const EXOS_ETE = {
/* ================================================================== 0.1 */
"ete-calcul": {
  exos: [
    { niv: 1, nom: "Fractions à étages", gen(r) {
      const [b, d] = r.choix([[2, 3], [3, 4], [4, 6], [5, 2], [6, 9], [3, 5]]), a = r.ent(1, 4), c = r.ent(1, 5), s = r.signe(), e = r.ent(2, 5), f = r.hors(2, 7, [e]), h = qAdd(Q(a, b), Q(s * c, d));
      if (h.n === 0) return this.gen(r);
      const v = qDiv(h, Q(e, f)), faux = qDiv(Q(a + s * c, b + s * d || 1), Q(e, f)), inv = qMul(h, Q(e, f));
      return {
        enonce: T`Calcule $\frac{\frac{${a}}{${b}}${s < 0 ? "-" : "+"}\frac{${c}}{${d}}}{\frac{${e}}{${f}}}$ et donne une fraction irréductible.`,
        attendu: NB(v.d === 1 ? v.n : `${v.n}/${v.d}`, [er(`${inv.n}/${inv.d}`, "Diviser par une fraction, c'est multiplier par quelle fraction ?"), er(`${faux.n}/${faux.d}`, "On n'ajoute pas les dénominateurs. Quel dénominateur commun choisir ?")], { forme: "irreductible" }),
        indices: ["Que vaut le numérateur, seul ?", "Par quelle fraction faut-il ensuite multiplier ?"],
        correction: T`Le numérateur vaut $${texQ(h)}$. On multiplie par l'inverse de $\frac{${e}}{${f}}$ : $${par(h)}\times\frac{${f}}{${e}}=${texQ(v)}$.`
      };
    } },
    { niv: 1, nom: "Une seule puissance", gen(r) {
      const p = r.choix([[2, 3], [2, 5], [3, 2], [3, 5], [5, 2]]), [a, b] = p, m = r.ent(3, 7), k = r.ent(2, 4), n = r.ent(2, 4), v = m + k - 2 * n;
      return {
        enonce: T`Trouve l'entier $n$ tel que $\frac{${a * b}^{${m}}\times${a}^{${k}}}{${b}^{${m}}\times${a * a}^{${n}}}=${a}^n$.`,
        attendu: NB(v, [er(m + k - n, T`$${a * a}^{${n}}$ n'est pas $${a}^{${n}}$. Écris $${a * a}$ comme une puissance de $${a}$.`), er(m * k - 2 * n, "Quand on multiplie deux puissances d'un même nombre, que fait-on des exposants ?")].filter(e => +e.valeur !== v)),
        indices: [T`Comment écrire $${a * b}^{${m}}$ avec $${a}$ et $${b}$ ? Et $${a * a}^{${n}}$ avec $${a}$ ?`],
        correction: T`$${a * b}^{${m}}=${a}^{${m}}\times${b}^{${m}}$ et $${a * a}^{${n}}=${a}^{${2 * n}}$. Il reste $${a}^{${m}+${k}-${2 * n}}$, donc $n=${v}$.`
      };
    } },
    { niv: 1, nom: "Un produit avec une racine", gen(r) {
      const c = r.choix([2, 3, 5, 7]), a = r.ent(1, 5), b = r.nz(-3, 3), d = r.nz(-4, 4), e = r.nz(-3, 3), m = a * d + b * e * c, n = a * e + b * d;
      if (!m || !n) return this.gen(r);
      const f = (x, y) => `${x}${y < 0 ? "-" : "+"}${rac0(Math.abs(y), c)}`;
      return {
        enonce: T`On écrit $(${f(a, b)})(${f(d, e)})=p+q\sqrt{${c}}$, avec $p$ et $q$ entiers. Donne $(p\,;\,q)$.`,
        attendu: CPL(m, n, [er(`${a * d + b * e};${n}`, T`Que vaut $\sqrt{${c}}\times\sqrt{${c}}$ ?`), er(`${a * d};${b * e}`, "Il y a quatre produits à écrire quand on développe.")]),
        indices: [T`Quels sont les quatre produits ? Lesquels contiennent encore $\sqrt{${c}}$ ?`],
        correction: T`$p=${a}\times${pn(d)}+${pn(b)}\times${pn(e)}\times${c}=${m}$ et $q=${a}\times${pn(e)}+${pn(b)}\times${pn(d)}=${n}$.`
      };
    } },
    { niv: 1, nom: "Chasser la racine du dénominateur", gen(r) {
      const [p, c] = r.choix([[2, 3], [3, 7], [3, 5], [3, 2], [4, 11], [4, 13], [2, 2], [5, 7]]), s = r.signe(), D = p * p - c, k = r.ent(1, 3), N = D * k;
      return {
        enonce: T`On écrit $\frac{${N}}{${p}${s < 0 ? "-" : "+"}\sqrt{${c}}}=a+b\sqrt{${c}}$, avec $a$ et $b$ entiers. Donne $(a\,;\,b)$.`,
        attendu: CPL(k * p, -s * k, [er(`${k * p};${s * k}`, "Par quoi faut-il multiplier pour que la racine disparaisse du dénominateur ?"), er(`${N * p};${-s * N}`, T`Que vaut le nouveau dénominateur, $${p}^2-${c}$ ?`)].filter(e => D > 1 || !e.valeur.startsWith(N * p + ";"))),
        indices: ["Quelle est la quantité conjuguée du dénominateur ?", "Que donne alors le dénominateur ?"],
        correction: T`On multiplie en haut et en bas par $${p}${s < 0 ? "+" : "-"}\sqrt{${c}}$. Le dénominateur devient $${p * p}-${c}=${D}$. On trouve ${k === 1 ? "" : T`$${k}(${p}${s < 0 ? "+" : "-"}\sqrt{${c}})$, soit `}$${k * p}${s < 0 ? "+" : "-"}${rac0(k, c)}$.`
      };
    } },
    { niv: 2, nom: "Une racine sous une racine", gen(r) {
      const [a, b, c] = r.choix([[2, 1, 3], [1, 1, 2], [1, 1, 3], [2, 1, 5], [3, 1, 2], [3, 1, 5], [3, 1, 7], [1, 2, 2], [3, 2, 2], [1, 2, 3]]), P2 = a * a + b * b * c, D = 2 * a * b, pos = a * a > b * b * c;
      return {
        enonce: T`Trouve les entiers $a$ et $b$ tels que $\sqrt{${P2}-${rac0(D, c)}}=a+b\sqrt{${c}}$. Donne $(a\,;\,b)$.`,
        attendu: CPL(pos ? a : -a, pos ? -b : b, [er(`${pos ? -a : a};${pos ? b : -b}`, "Le carré est le bon. Mais une racine carrée peut-elle être négative ?"), er(`${a};${b}`, "Le double produit doit être négatif.")]),
        indices: [T`Le nombre sous la racine est-il le carré d'une différence ? Regarde le double produit : $${rac0(D, c)}$.`, T`Entre les deux candidats opposés, lequel est positif ?`],
        correction: T`$(${a}-${rac0(b, c)})^2=${a * a}-${rac0(D, c)}+${b * b * c}=${P2}-${rac0(D, c)}$. Or $${a}-${rac0(b, c)}$ est ${pos ? "positif" : "négatif"} : la racine vaut $${pos ? `${a}-${rac0(b, c)}` : `-${a}+${rac0(b, c)}`}$.`
      };
    } },
    { niv: 2, nom: "Comparer sans calculatrice", gen(r) {
      const t = r.oui();
      if (t) { const n = r.ent(3, 60); return choixMultiple(r, T`Compare $A=\sqrt{${n}}+\sqrt{${n + 2}}$ et $B=2\sqrt{${n + 1}}$.`, "$A<B$", [["$A>B$", "Compare les carrés. Attention au double produit."], ["$A=B$", T`Les carrés sont-ils vraiment égaux ? $${n}\times${n + 2}$ est-il un carré ?`]], T`$A^2=${2 * n + 2}+2\sqrt{${n}\times${n + 2}}$ et $B^2=${4 * n + 4}$. Il reste à comparer $\sqrt{${n * (n + 2)}}$ et $${n + 1}$. Or $${n}\times${n + 2}=${(n + 1)}^2-1$, donc $A^2<B^2$. Les deux nombres sont positifs : $A<B$.`, ["Peut-on comparer les carrés ? Pourquoi ?"]); }
      let p, a, q, b; do { p = r.ent(2, 7); q = r.hors(2, 7, [p]); a = r.choix([2, 3, 5, 6, 7, 10, 11]); b = r.choix([2, 3, 5, 6, 7, 10, 11]); } while (a === b || Math.abs(p * p * a - q * q * b) > 12);
      const A = p * p * a, B = q * q * b, w = A < B ? "$A<B$" : A > B ? "$A>B$" : "$A=B$";
      return choixMultiple(r, T`Compare $A=${p}\sqrt{${a}}$ et $B=${q}\sqrt{${b}}$.`, w, ["$A<B$", "$A>B$", "$A=B$"].filter(x => x !== w).map(x => [x, "Que valent $A^2$ et $B^2$ ?"]), T`$A^2=${p * p}\times${a}=${A}$ et $B^2=${q * q}\times${b}=${B}$. Les deux nombres sont positifs, donc rangés comme leurs carrés : ${w}.`, ["Peut-on comparer les carrés ? Pourquoi ?"]);
    } },
    { niv: 2, nom: "Écriture scientifique", gen(r) {
      const [a, b, c, m] = r.choix([[3, 4, 6, 2], [6, 5, 1.5, 20], [8, 9, 2.4, 30], [4, 5, 8, 2.5], [2, 6, 4, 3], [7, 6, 1.4, 30]]), i = r.ent(-7, 9), j = r.ent(-9, 6), k = r.nz(-5, 5), e = i + j - k, dix = m >= 10 ? 1 : 0, f = e + dix, M = m / (dix ? 10 : 1), d = x => String(x).replace(".", "{,}"), pt = x => x === 1 ? "10" : x === 0 ? "10^0" : `10^{${x}}`;
      return {
        enonce: T`On écrit $\frac{${d(a)}\times${pt(i)}\times${d(b)}\times${pt(j)}}{${d(c)}\times${pt(k)}}=${d(M)}\times10^n$. Trouve l'entier $n$.`,
        attendu: NB(f, [er(i + j + k + dix, T`Diviser par $${pt(k)}$ : que fait-on de l'exposant ?`), ...(dix ? [er(e, T`$\frac{${d(a)}\times${d(b)}}{${d(c)}}=${d(m)}$, et non $${d(M)}$.`)] : [])]),
        indices: ["Regroupe d'un côté les nombres, de l'autre les puissances de $10$.", "Que fait-on de l'exposant du dénominateur ?"].slice(1),
        correction: T`$\frac{${d(a)}\times${d(b)}}{${d(c)}}=${d(m)}$${dix ? T`, qui s'écrit $${d(M)}\times10$` : ""}. Pour les puissances : $${i}+${pn(j)}-${pn(k)}=${e}$. ${dix ? T`Avec le facteur $10$, on trouve $n=${f}$.` : T`Donc $n=${f}$.`}`
      };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tout réel $x$, $\sqrt{x^2}=x$.`, false, T`Pour $x=-3$, $\sqrt{9}=3$. En général, $\sqrt{x^2}=|x|$.`],
      [T`Pour tous réels positifs $a$ et $b$, $\sqrt{a+b}=\sqrt a+\sqrt b$.`, false, T`Pour $a=b=1$ : $\sqrt2$ d'un côté, $2$ de l'autre.`],
      [T`Pour tout réel $x>0$, $\frac{1}{\sqrt x}=\frac{\sqrt x}{x}$.`, true, T`On multiplie le numérateur et le dénominateur par $\sqrt x$.`],
      [T`Pour tout entier $n$, $2^n+2^n=2^{n+1}$.`, true, T`$2^n+2^n=2\times2^n=2^{n+1}$.`],
      [T`Pour tout entier $n$, $2^n\times3^n=6^{2n}$.`, false, T`$2^n\times3^n=6^n$. Teste avec $n=1$ : $6$ et $36$.`],
      [T`Pour tout réel $x$ non nul, $\frac{x+2}{x}=2$.`, false, T`On ne simplifie pas un terme d'une somme : $\frac{x+2}{x}=1+\frac2x$.`],
      [T`$(-2)^{10}=-2^{10}$.`, false, T`$(-2)^{10}=1024$ et $-2^{10}=-1024$.`],
      [T`La moitié de $2^{20}$ est $2^{19}$.`, true, T`$\frac{2^{20}}{2}=2^{19}$.`],
      [T`$\sqrt{12}+\sqrt{27}=\sqrt{75}$.`, true, T`$2\sqrt3+3\sqrt3=5\sqrt3$, et $5\sqrt3=\sqrt{25\times3}$.`]
    ], DIT_ETE) }
  ],
  rediger: [
    { id: "approcher-racine", titre: T`Approcher $\sqrt2$ avec des fractions`, minutes: 25,
      enonce: T`1. Montrer que $\sqrt2=1+\frac{1}{1+\sqrt2}$.<br>2. On pose $r_0=1$ et, pour tout $n\in\mathbb{N}$, $r_{n+1}=1+\frac{1}{1+r_n}$. Calculer $r_1$, $r_2$ et $r_3$ sous forme de fractions.<br>3. On admet que $r_n\geqslant1$ pour tout $n$. Montrer que $r_{n+1}-\sqrt2=\frac{\sqrt2-r_n}{(1+r_n)(1+\sqrt2)}$.<br>4. En déduire que $|r_{n+1}-\sqrt2|\leqslant\frac14|r_n-\sqrt2|$, puis que $|r_5-\sqrt2|\leqslant\frac{1}{2000}$.`,
      indices: [T`Question 1 : quelle est la quantité conjuguée de $1+\sqrt2$ ?`, T`Question 3 : que donne la différence des deux égalités, celle de la question 1 et celle qui définit $r_{n+1}$ ?`, T`Question 4 : comment minorer $(1+r_n)(1+\sqrt2)$ ? Combien de fois faut-il appliquer l'inégalité ?`],
      corrige: [
        T`<strong>1.</strong> $\frac{1}{1+\sqrt2}=\frac{\sqrt2-1}{(\sqrt2+1)(\sqrt2-1)}=\sqrt2-1$. En ajoutant $1$, on trouve $\sqrt2$.`,
        T`<strong>2.</strong> $r_1=1+\frac12=\frac32$. $r_2=1+\frac{1}{\frac52}=1+\frac25=\frac75$. $r_3=1+\frac{1}{\frac{12}{5}}=1+\frac{5}{12}=\frac{17}{12}$.`,
        T`<strong>3.</strong> On soustrait : $r_{n+1}-\sqrt2=\frac{1}{1+r_n}-\frac{1}{1+\sqrt2}=\frac{(1+\sqrt2)-(1+r_n)}{(1+r_n)(1+\sqrt2)}=\frac{\sqrt2-r_n}{(1+r_n)(1+\sqrt2)}$.`,
        T`<strong>4.</strong> $1+r_n\geqslant2$ et $1+\sqrt2\geqslant2$, donc $(1+r_n)(1+\sqrt2)\geqslant4$. En passant aux valeurs absolues, $|r_{n+1}-\sqrt2|\leqslant\frac14|r_n-\sqrt2|$.`,
        T`On applique cette inégalité cinq fois : $|r_5-\sqrt2|\leqslant\frac{1}{4^5}|r_0-\sqrt2|=\frac{\sqrt2-1}{1024}$. Comme $\sqrt2-1<\frac12$, l'écart est inférieur à $\frac{1}{2048}$, donc à $\frac{1}{2000}$.`
      ],
      bareme: [[2, "Question 1 : j'utilise la quantité conjuguée."], [2, "Question 2 : mes trois fractions sont justes."], [2, "Question 3 : je soustrais les deux égalités et je réduis au même dénominateur."], [2, T`Question 4 : je minore le dénominateur par $4$.`], [2, "Question 4 : j'applique l'inégalité cinq fois et je conclus."]] },
    { id: "grands-nombres", titre: "De grands nombres, sans calculatrice", minutes: 20,
      enonce: T`1. Montrer que $2^{30}>10^9$.<br>2. Ranger dans l'ordre croissant $2^{300}$, $3^{200}$ et $10^{90}$.<br>3. Montrer que $1<1{,}024^{10}<2$.<br>4. En déduire le nombre de chiffres de $2^{100}$.`,
      indices: [T`Question 1 : à quelle puissance de $10$ ressemble $2^{10}$ ?`, T`Question 2 : peut-on écrire les trois nombres avec le même exposant ?`, T`Question 3 : calcule $1{,}024^2$, puis majore à chaque étape par un nombre plus simple. Que vaut $1{,}05^5$, à peu près ?`],
      corrige: [
        T`<strong>1.</strong> $2^{10}=1024>10^3$. On élève au cube deux nombres positifs : $2^{30}>10^9$.`,
        T`<strong>2.</strong> $2^{300}=(2^3)^{100}=8^{100}$ et $3^{200}=(3^2)^{100}=9^{100}$, donc $2^{300}<3^{200}$. D'après la question 1, $2^{300}=(2^{30})^{10}>(10^9)^{10}=10^{90}$. Donc $10^{90}<2^{300}<3^{200}$.`,
        T`<strong>3.</strong> $1{,}024>1$, donc $1{,}024^{10}>1$. De plus, $1{,}024^2=1{,}048576<1{,}05$, donc $1{,}024^{10}<1{,}05^5$. Or $1{,}05^2=1{,}1025<1{,}11$ et $1{,}11^2=1{,}2321<1{,}24$. Donc $1{,}05^5<1{,}24\times1{,}05=1{,}302<2$.`,
        T`<strong>4.</strong> $2^{100}=(2^{10})^{10}=(1{,}024\times10^3)^{10}=1{,}024^{10}\times10^{30}$. D'après la question 3, $10^{30}<2^{100}<2\times10^{30}$ : $2^{100}$ s'écrit avec $31$ chiffres.`
      ],
      bareme: [[2, T`Question 1 : je pars de $2^{10}>10^3$.`], [3, "Question 2 : j'écris les nombres avec le même exposant, et je conclus."], [3, "Question 3 : j'enchaîne des majorations justes, sans calculatrice."], [2, T`Question 4 : j'encadre $2^{100}$ et je compte les chiffres.`]] }
  ]
},
/* ================================================================== 0.2 */
"ete-algebre": {
  exos: [
    { niv: 1, nom: "Développer une différence de carrés", gen(r) {
      const a = r.ent(2, 5), b = r.nz(-5, 5), c = r.hors(1, 5, [a]), d = r.nz(-5, 5), f = (u, v) => `(${texPoly({ 1: u, 0: v })})^2`;
      const v = texPoly({ 2: a * a - c * c, 1: 2 * a * b - 2 * c * d, 0: b * b - d * d });
      return {
        enonce: T`Développe et réduis $${f(a, b)}-${f(c, d)}$.`,
        attendu: EXP0(v, [er(texPoly({ 2: a * a - c * c, 1: 2 * a * b + 2 * c * d, 0: b * b + d * d }), "Le signe moins s'applique à tout le second carré."), er(texPoly({ 2: a * a - c * c, 0: b * b - d * d }), "Et les doubles produits ?")].filter(e => e.valeur !== v), { forme: "developpee" }),
        indices: ["Combien de termes donne chaque carré ? Que fait le signe moins devant le second ?"],
        correction: T`$${f(a, b)}=${texPoly({ 2: a * a, 1: 2 * a * b, 0: b * b })}$ et $${f(c, d)}=${texPoly({ 2: c * c, 1: 2 * c * d, 0: d * d })}$. La différence est $${v}$.`
      };
    } },
    { niv: 1, nom: "Un facteur commun", gen(r) {
      const a = r.ent(1, 3), b = r.nz(-5, 5), c = r.ent(1, 4), d = r.nz(-5, 5), e = r.ent(1, 4), f = r.nz(-5, 5), s = r.signe();
      if (pgcd(a, b) > 1 || c + s * e === 0 || pgcd(c + s * e, d + s * f) > 1 || d + s * f === 0) return this.gen(r);
      const L = (x, y) => `(${texPoly({ 1: x, 0: y })})`, v = `${L(a, b)}${L(c + s * e, d + s * f)}`;
      return {
        enonce: T`Factorise $${L(a, b)}${L(c, d)}${s < 0 ? "-" : "+"}${L(a, b)}${L(e, f)}$.`,
        attendu: EXP0(v, s < 0 ? [er(`${L(a, b)}${c - e === 0 && d + f === 0 ? "(1)" : L(c - e, d + f)}`, "Le signe moins s'applique à toute la seconde parenthèse.")] : [], { forme: "factorisee" }),
        indices: ["Quel facteur apparaît deux fois ?", "Que reste-t-il dans la seconde parenthèse, une fois ce facteur sorti ?"],
        correction: T`On met $${texPoly({ 1: a, 0: b })}$ en facteur : $${L(a, b)}\big[${L(c, d)}${s < 0 ? "-" : "+"}${L(e, f)}\big]=${v}$.`
      };
    } },
    { niv: 1, nom: "Forme canonique", gen(r) {
      const h = r.nz(-6, 6), c = r.ent(-9, 12), k = c - h * h;
      if (!k || !c) return this.gen(r);
      const v = `(x${sg0(h)})^2${sg0(k)}`;
      return {
        enonce: T`Mets $${texPoly({ 2: 1, 1: 2 * h, 0: c })}$ sous forme canonique.`,
        attendu: EXP0(v, [er(`(x${sg0(h)})^2${sg0(c)}`, T`$(x${sg0(h)})^2$ contient déjà $${h * h}$ : il faut le retirer.`), er(`(x${sg0(2 * h)})^2${sg0(c - 4 * h * h)}`, "Le double produit fait apparaître un facteur $2$.")].filter(e => !/[+-]0$/.test(e.valeur)), { forme: "canonique" }),
        indices: [T`$${texPoly({ 2: 1, 1: 2 * h })}$ est le début du développement de quel carré ?`],
        correction: T`$${texPoly({ 2: 1, 1: 2 * h })}=(x${sg0(h)})^2-${h * h}$. On ajoute $${pn(c)}$ : $${v}$.`
      };
    } },
    { niv: 1, nom: "Deux nombres, leur somme, leur produit", gen(r) {
      const a = r.nz(-7, 8), b = r.hors(-7, 8, [a, 0, -a]), s = a + b, p = a * b;
      return {
        enonce: T`Trouve les deux nombres dont la somme est $${s}$ et le produit $${p}$.`,
        attendu: { type: "solutions", valeur: `${a};${b}`, erreurs: [er(`${-a};${-b}`, "Le produit est le bon, mais la somme est de signe contraire.")], msgManque: "Il faut les deux nombres." },
        indices: [T`Ces nombres sont les racines de quel trinôme ?`],
        correction: T`Ce sont les racines de $${texPoly({ 2: 1, 1: -s, 0: p })}$, dont le discriminant est $${pn(s)}^2-4\times${pn(p)}=${s * s - 4 * p}=${Math.abs(a - b)}^2$. On trouve $${Math.min(a, b)}$ et $${Math.max(a, b)}$.`
      };
    } },
    { niv: 2, nom: "Avec un cube", gen(r) {
      const a = r.ent(2, 5), s = r.signe(), k = r.oui() ? 1 : r.ent(2, 3), A = k === 1 ? "x^3" : `${k ** 3}x^3`, f = `(${texPoly({ 1: k, 0: -s * a })})`, v = texPoly({ 2: k * k, 1: s * k * a, 0: a * a });
      if (pgcd(k, a) > 1) return this.gen(r);
      return {
        enonce: T`On écrit $${A}${s > 0 ? "-" : "+"}${a ** 3}=${f}\times Q(x)$. Donne $Q(x)$ sous forme développée.`,
        attendu: EXP0(v, [er(texPoly({ 2: k * k, 1: 2 * s * k * a, 0: a * a }), "Ce n'est pas un carré parfait : le terme du milieu n'est pas doublé."), er(texPoly({ 2: k * k, 1: -s * k * a, 0: a * a }), "Le signe du milieu n'est pas le bon. Développe pour contrôler."), er(texPoly({ 2: k * k, 0: a * a }), "Développe : reste-t-il des termes en trop ?")], { forme: "developpee" }),
        indices: [T`$${a ** 3}$ est le cube de quel nombre ?${k > 1 ? T` Et $${k ** 3}x^3$ ?` : ""}`, "Quelle identité donne la différence ou la somme de deux cubes ?"],
        correction: T`$${A}${s > 0 ? "-" : "+"}${a ** 3}=${k > 1 ? `(${k}x)^3` : "x^3"}${s > 0 ? "-" : "+"}${a}^3$. L'identité des cubes donne $Q(x)=${v}$.`
      };
    } },
    { niv: 2, nom: "Simplifier une fraction", gen(r) {
      const a = r.nz(-6, 6), b = r.hors(-6, 6, [0, a, -a]);
      const num = texPoly({ 2: 1, 0: -a * a }), den = texPoly({ 2: 1, 1: -(a + b), 0: a * b }), v = texPoly({ 1: 1, 0: -b });
      return {
        enonce: T`Quand elle est définie, la fraction $\frac{${num}}{${den}}$ est égale à $\frac{${texPoly({ 1: 1, 0: a })}}{D(x)}$. Donne $D(x)$.`,
        attendu: EXP0(v, [er(texPoly({ 1: 1, 0: b }), T`Teste $x=${b}$ dans le dénominateur de départ : obtient-on $0$ ?`), er(texPoly({ 1: 1, 0: -a }), "C'est le facteur qui se simplifie.")]),
        indices: ["Quelle identité factorise le numérateur ?", T`Le dénominateur s'annule-t-il pour $x=${a}$ ?`],
        correction: T`$${num}=(${texPoly({ 1: 1, 0: -a })})(${texPoly({ 1: 1, 0: a })})$ et $${den}=(${texPoly({ 1: 1, 0: -a })})(${v})$. On simplifie par $${texPoly({ 1: 1, 0: -a })}$ : $D(x)=${v}$.`
      };
    } },
    { niv: 2, nom: "Une racine évidente", gen(r) {
      const a = r.choix([1, -1, 2]), b = r.hors(-5, 5, [0, a]), c = r.hors(-5, 5, [0, a, b]), e2 = a * b + a * c + b * c, p = { 3: 1, 2: -(a + b + c), 1: e2, 0: -a * b * c };
      return {
        enonce: T`Résous $${texPoly(p)}=0$.`,
        attendu: { type: "solutions", valeur: [a, b, c].join(";"), erreurs: [er([-a, -b, -c].join(";"), T`Si $x-\alpha$ est en facteur, la racine est $\alpha$, et non $-\alpha$.`)], msgManque: "Il manque au moins une solution. L'autre facteur est un trinôme : l'as-tu résolu ?" },
        indices: [T`Essaie $x=1$, $x=-1$, $x=2$. Laquelle de ces valeurs convient ?`, "Quel est l'autre facteur ? Quelles sont ses racines ?"],
        correction: T`$${a}$ est racine évidente. On trouve $${texPoly(p)}=(${texPoly({ 1: 1, 0: -a })})(${texPoly({ 2: 1, 1: -(b + c), 0: b * c })})$. Le trinôme a pour racines $${Math.min(b, c)}$ et $${Math.max(b, c)}$.`
      };
    } },
    { niv: 2, nom: "Séparer une fraction", gen(r) {
      const p = r.nz(-4, 4), q = r.hors(-4, 5, [0, p]), a = r.nz(-4, 4), b = r.nz(-4, 4), f = u => texPoly({ 1: 1, 0: -u }), num = texPoly({ 1: a + b, 0: -a * q - b * p });
      if (a + b === 0 && a * q + b * p === 0) return this.gen(r);
      return {
        enonce: T`Trouve les réels $a$ et $b$ tels que, pour tout réel $x$ différent de $${p}$ et de $${q}$, $\frac{${num}}{(${f(p)})(${f(q)})}=\frac{a}{${f(p)}}+\frac{b}{${f(q)}}$. Donne $(a\,;\,b)$.`,
        attendu: CPL(a, b, a === b ? [] : [er(`${b};${a}`, T`Tu as échangé les deux nombres : $a$ est au-dessus de $${f(p)}$.`)]),
        indices: ["Réduis le membre de droite au même dénominateur. Quelles sont les deux équations obtenues en comparant les numérateurs ?"],
        correction: T`On veut $a(${f(q)})+b(${f(p)})=${num}$ pour tout $x$. En comparant les coefficients : $a+b=${a + b}$ et $${lin([-q, -p], ["a", "b"])}=${-a * q - b * p}$. On trouve $a=${a}$ et $b=${b}$.`
      };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tous réels $a$ et $b$, $(a+b)^3=a^3+b^3$.`, false, T`Pour $a=b=1$ : $8$ d'un côté, $2$ de l'autre. En fait $(a+b)^3=a^3+3a^2b+3ab^2+b^3$.`],
      [T`Pour tous réels $a$ et $b$, $(a-b)^2=(b-a)^2$.`, true, T`$b-a=-(a-b)$, et deux nombres opposés ont le même carré.`],
      [T`Pour tout réel $x$, $x^2+6x+10>0$.`, true, T`$x^2+6x+10=(x+3)^2+1\geqslant1$.`],
      [T`Le trinôme $x^2+4$ se factorise en $(x+2)(x+2)$.`, false, T`$(x+2)^2=x^2+4x+4$. Le trinôme $x^2+4$ n'a pas de racine réelle.`],
      [T`Pour tous réels $a$ et $b$, $a^4-b^4=(a-b)(a+b)(a^2+b^2)$.`, true, T`$a^4-b^4=(a^2-b^2)(a^2+b^2)$, et $a^2-b^2=(a-b)(a+b)$.`],
      [T`Si un trinôme $ax^2+bx+c$ vérifie $a+b+c=0$, alors $1$ est une racine.`, true, T`Pour $x=1$, le trinôme vaut $a+b+c$.`],
      [T`Pour tous réels $a$ et $b$, $a^2+b^2\geqslant2ab$.`, true, T`$a^2+b^2-2ab=(a-b)^2\geqslant0$.`],
      [T`Pour tout réel $x$ différent de $-1$, $\frac{x^2+1}{x+1}=x+1$.`, false, T`$(x+1)^2=x^2+2x+1$. Pour $x=1$ : $1$ d'un côté, $2$ de l'autre.`]
    ], DIT_ETE) }
  ],
  rediger: [
    { id: "coefficients-symetriques", titre: "Une équation de degré quatre qui se lit dans les deux sens", minutes: 25,
      enonce: T`On veut résoudre l'équation $(E)$ : $x^4-4x^3+5x^2-4x+1=0$.<br>1. Vérifier que $0$ n'est pas solution, puis montrer que $(E)$ équivaut à $\left(x^2+\frac{1}{x^2}\right)-4\left(x+\frac1x\right)+5=0$.<br>2. On pose $t=x+\frac1x$. Exprimer $x^2+\frac{1}{x^2}$ en fonction de $t$, et trouver les valeurs possibles de $t$.<br>3. Résoudre $(E)$.<br>4. Que peut-on dire du produit des solutions ? Était-ce prévisible ?`,
      indices: [T`Question 1 : par quoi peut-on diviser, une fois que l'on sait que $x\neq0$ ?`, T`Question 2 : que donne le carré de $x+\frac1x$ ?`, T`Question 4 : si $x$ est solution, que peut-on dire de $\frac1x$ ?`],
      corrige: [
        T`<strong>1.</strong> Pour $x=0$, le membre de gauche vaut $1$ : $0$ n'est pas solution. Pour $x\neq0$, on divise par $x^2$ : $(E)$ équivaut à $x^2-4x+5-\frac4x+\frac{1}{x^2}=0$, et il suffit de regrouper.`,
        T`<strong>2.</strong> $t^2=x^2+2+\frac{1}{x^2}$, donc $x^2+\frac{1}{x^2}=t^2-2$. L'équation devient $t^2-2-4t+5=0$, soit $t^2-4t+3=0$. Donc $t=1$ ou $t=3$.`,
        T`<strong>3.</strong> $x+\frac1x=1$ équivaut à $x^2-x+1=0$, dont le discriminant est $-3$ : aucune solution réelle. $x+\frac1x=3$ équivaut à $x^2-3x+1=0$, dont le discriminant est $5$. Les solutions de $(E)$ sont $\frac{3-\sqrt5}{2}$ et $\frac{3+\sqrt5}{2}$.`,
        T`<strong>4.</strong> Leur produit est $\frac{9-5}{4}=1$ : elles sont inverses l'une de l'autre. C'était prévisible : les coefficients se lisent de la même façon dans les deux sens, donc si $x$ est solution, $\frac1x$ l'est aussi.`
      ],
      bareme: [[2, T`Question 1 : je traite le cas $x=0$ avant de diviser.`], [3, T`Question 2 : j'exprime $x^2+\frac{1}{x^2}$ avec $t$ et je trouve $1$ et $3$.`], [3, "Question 3 : je résous les deux équations et je conclus."], [2, "Question 4 : je calcule le produit et j'explique la symétrie."]] },
    { id: "quatre-puissance-quatre", titre: T`Quand $n^4+4$ est-il premier ?`, minutes: 25,
      enonce: T`1. Soit $x$ et $y$ deux réels. En partant de $(x^2+2y^2)^2$, factoriser $x^4+4y^4$.<br>2. En déduire une factorisation de $n^4+4$, pour $n\in\mathbb{N}$.<br>3. Pour quels entiers naturels $n$ le nombre $n^4+4$ est-il premier ?<br>4. Factoriser de la même façon $x^4+1$ en produit de deux trinômes.`,
      indices: [T`Question 1 : quel terme faut-il retirer à $(x^2+2y^2)^2$ pour obtenir $x^4+4y^4$ ? Est-ce un carré ?`, T`Question 3 : un produit de deux entiers est premier à quelle condition ? Peux-tu écrire chaque facteur avec un carré ?`, T`Question 4 : quel carré commence par $x^4$ et finit par $1$ ?`],
      corrige: [
        T`<strong>1.</strong> $(x^2+2y^2)^2=x^4+4x^2y^2+4y^4$, donc $x^4+4y^4=(x^2+2y^2)^2-(2xy)^2=(x^2-2xy+2y^2)(x^2+2xy+2y^2)$.`,
        T`<strong>2.</strong> Avec $x=n$ et $y=1$ : $n^4+4=(n^2-2n+2)(n^2+2n+2)$.`,
        T`<strong>3.</strong> $n^2-2n+2=(n-1)^2+1$ et $n^2+2n+2=(n+1)^2+1$. Le second facteur est toujours au moins égal à $2$. Le premier vaut $1$ seulement si $n=1$. Pour $n\neq1$, les deux facteurs sont donc supérieurs ou égaux à $2$, et $n^4+4$ n'est pas premier. Pour $n=1$, $n^4+4=5$ est premier. La seule réponse est $n=1$.`,
        T`<strong>4.</strong> $x^4+1=(x^2+1)^2-2x^2=(x^2+1)^2-(\sqrt2\,x)^2=(x^2-\sqrt2\,x+1)(x^2+\sqrt2\,x+1)$.`
      ],
      bareme: [[3, "Question 1 : je fais apparaître une différence de deux carrés."], [1, "Question 2 : j'obtiens les deux facteurs."], [4, "Question 3 : je montre que les deux facteurs dépassent $1$ sauf dans un cas, que je traite."], [2, T`Question 4 : je factorise $x^4+1$.`]] }
  ]
},
/* ================================================================== 0.3 */
"ete-equations": {
  exos: [
    { niv: 1, nom: "Où l'expression a-t-elle un sens ?", gen(r) {
      const a = r.ent(-5, 2), b = a + r.ent(2, 6), t = r.ent(0, 2), g = u => texPoly({ 1: 1, 0: -u }), d = u => u === 0 ? "-x" : `${u}-x`;
      if (b === 0) return this.gen(r);
      const [e, ao, bo] = [[T`\sqrt{${g(a)}}+\ln(${d(b)})`, false, true], [T`\ln(${g(a)})+\sqrt{${d(b)}}`, true, false], [T`\frac{\sqrt{${g(a)}}}{\sqrt{${d(b)}}}`, false, true]][t];
      return {
        enonce: T`Sur quel intervalle l'expression $${e}$ est-elle définie ?`,
        attendu: INT(a, b, ao, bo, null, [er(interv(a, b, false, false), "Une des deux bornes donne un calcul impossible. Laquelle ?"), er(interv(a, b, true, true), "Une des deux bornes est permise. Que vaut la racine carrée de $0$ ?")]),
        indices: ["Quelle condition impose chaque morceau ?", "Les conditions sont-elles strictes ou larges ?"],
        correction: T`${t === 1 ? T`Il faut $x>${a}$ pour le logarithme et $x\leqslant${b}$ pour la racine carrée.` : t === 0 ? T`Il faut $x\geqslant${a}$ pour la racine carrée et $x<${b}$ pour le logarithme.` : T`Il faut $x\geqslant${a}$ pour la racine du haut. En bas, il faut $x\leqslant${b}$, et un dénominateur non nul : $x<${b}$.`} L'ensemble est $${ao ? "]" : "["}${a}\,;\,${b}${bo ? "[" : "]"}$.`
      };
    } },
    { niv: 1, nom: "Ne pas perdre de solution", gen(r) {
      const a = r.ent(2, 6), b = r.nz(-5, 5), t = r.ent(0, 2);
      if (t === 0) return { enonce: T`Résous $x^3=${a * a}x$.`, attendu: ENS([-a, 0, a], null, [er(`${-a};${a}`, T`As-tu divisé par $x$ ? Que se passe-t-il si $x=0$ ?`), er(`0;${a}`, T`$x^2=${a * a}$ a deux solutions.`), er(`${a}`, "Il en manque deux : une que tu as divisée, une que tu as oubliée en prenant la racine.")]), indices: ["Que peut-on mettre en facteur, une fois tout passé du même côté ?"], correction: T`$x^3-${a * a}x=x(x^2-${a * a})=x(x-${a})(x+${a})$. Les solutions sont $-${a}$, $0$ et $${a}$.` };
      if (t === 1) { const c = r.hors(-6, 6, [0, b]), f = texPoly({ 1: 1, 0: -b }), g = texPoly({ 1: 2, 0: -b - c }); return { enonce: T`Résous $(${f})^2=(${texPoly({ 1: 2, 0: -b - c })})(${f})$.`, attendu: ENS([b, c], null, [er(`${c}`, T`As-tu simplifié par $${f}$ ? Que se passe-t-il quand il est nul ?`)]), indices: ["Quel facteur est commun aux deux membres ? A-t-on le droit de simplifier ?"], correction: T`On passe tout à gauche : $(${f})\big[(${f})-(${g})\big]=0$, soit $(${f})(${texPoly({ 1: -1, 0: c })})=0$. Les solutions sont $${b}$ et $${c}$.` }; }
      const k = r.ent(2, 7); return { enonce: T`Résous $(${texPoly({ 1: 1, 0: -b })})^2=${k * k}$.`, attendu: ENS([b - k, b + k], null, [er(`${b + k}`, "Deux nombres opposés ont le même carré."), er(`${-k};${k}`, T`C'est $${texPoly({ 1: 1, 0: -b })}$ qui vaut $${k}$ ou $-${k}$, pas $x$.`)]), indices: [T`Quels sont les nombres dont le carré est $${k * k}$ ?`], correction: T`$${texPoly({ 1: 1, 0: -b })}=${k}$ ou $${texPoly({ 1: 1, 0: -b })}=-${k}$. Les solutions sont $${b + k}$ et $${b - k}$.` };
    } },
    { niv: 1, nom: "Une valeur interdite", gen(r) {
      const p = r.nz(-5, 5), q = r.hors(-5, 5, [p, 0]), g = u => texPoly({ 1: 1, 0: -u }), s = p + q;
      return {
        enonce: T`Résous $\frac{${texPoly({ 2: 1, 1: -s, 0: p * q })}}{${g(p)}}=0$.`,
        attendu: ENS([q], null, [er(`${p};${q}`, T`Remplace $x$ par $${p}$ dans l'équation de départ. Le calcul est-il possible ?`), er(`${p}`, T`Cette valeur annule le dénominateur.`)]),
        indices: ["Pour quelle valeur de $x$ l'équation n'a-t-elle pas de sens ?", "Quand un quotient est-il nul ?"],
        correction: T`L'équation n'a de sens que pour $x\neq${p}$. Le numérateur s'annule pour $x=${p}$ et $x=${q}$. Seul $${q}$ est permis : c'est la seule solution.`
      };
    } },
    { niv: 1, nom: "Signe d'un trinôme", gen(r) {
      const a = r.ent(-6, 3), b = a + r.ent(1, 7), s = r.signe(), st = r.oui(), op = s > 0 ? (st ? "<0" : T`\leqslant0`) : (st ? ">0" : T`\geqslant0`), P1 = texPoly({ 2: s, 1: -s * (a + b), 0: s * a * b });
      return {
        enonce: T`Résous $${P1}${op}$. La réponse est un intervalle.`,
        attendu: INT(a, b, st, st, null, [er(interv(-b, -a, st, st), "Les racines sont de signe contraire. Contrôle-les dans le trinôme.")].filter(() => a + b !== 0)),
        indices: ["Quelles sont les racines du trinôme ?", T`Le coefficient de $x^2$ est-il positif ou négatif ? Quel est le signe entre les racines ?`],
        correction: T`Les racines sont $${a}$ et $${b}$. Le coefficient de $x^2$ est ${s > 0 ? "positif : le trinôme est négatif" : "négatif : le trinôme est positif"} entre les racines. L'ensemble des solutions est $${st ? "]" : "["}${a}\,;\,${b}${st ? "[" : "]"}$.`
      };
    } },
    { niv: 2, nom: "Une équation avec une racine", gen(r) {
      const x1 = r.ent(-2, 6), k = r.ent(1, 5), h = k - x1, c = k * k - x1;                 // √(x+c) = x+h, avec k = x1+h > 1
      const autre = 1 - 2 * h - x1; if (h === 0 && c === 0 || autre === x1 || autre + h >= 0) return this.gen(r);
      return {
        enonce: T`Résous $\sqrt{${texPoly({ 1: 1, 0: c })}}=${texPoly({ 1: 1, 0: h })}$.`,
        attendu: ENS([x1], null, [er(`${x1};${autre}`, T`Remplace $x$ par $${autre}$ dans l'équation de départ. Une racine carrée peut-elle être négative ?`), er(`${autre}`, T`Remplace $x$ par $${autre}$ : le membre de droite est négatif.`)]),
        indices: ["Que devient l'équation quand on élève au carré ? A-t-on encore une équivalence ?", "Les candidats trouvés conviennent-ils tous ?"],
        correction: T`Si $x$ est solution, $${texPoly({ 1: 1, 0: c })}=${h ? `(${texPoly({ 1: 1, 0: h })})^2` : "x^2"}$, soit $${texPoly({ 2: 1, 1: 2 * h - 1, 0: h * h - c })}=0$. Les candidats sont $${x1}$ et $${autre}$. Pour $x=${autre}$, le membre de droite vaut $${autre + h}<0$ : on l'écarte. Pour $x=${x1}$, les deux membres valent $${k}$. La seule solution est $${x1}$.`
      };
    } },
    { niv: 2, nom: "Une inéquation avec un inverse", gen(r) {
      const a = r.nz(-5, 5), k = r.ent(2, 6), n = r.ent(1, 3), st = r.oui(), g = texPoly({ 1: 1, 0: -a });
      if (pgcd(n, k) > 1) return this.gen(r);
      const B = a + n * k;
      return {
        enonce: T`Résous $\frac{${n * k}}{${g}}${st ? ">" : T`\geqslant`}1$. La réponse est un intervalle.`,
        attendu: INT(a, B, true, st, null, [er(interv(-Infinity, B, true, st), T`Tu as multiplié par $${g}$ sans connaître son signe. Teste $x=${a - 1}$.`), er(interv(a, B, false, st), T`Peut-on prendre $x=${a}$ ?`)]),
        indices: [T`Peut-on multiplier les deux membres par $${g}$ ? Que faut-il savoir pour cela ?`, T`Si $${g}<0$, quel est le signe du membre de gauche ?`],
        correction: T`Si $${g}<0$, le quotient est négatif : il n'est pas ${st ? "strictement supérieur" : "supérieur ou égal"} à $1$. Donc $${g}>0$, et l'inéquation équivaut à $${n * k}${st ? ">" : T`\geqslant `}${g}$, soit $x${st ? "<" : T`\leqslant `}${B}$. L'ensemble des solutions est $]${a}\,;\,${B}${st ? "[" : "]"}$.`
      };
    } },
    { niv: 2, nom: "Selon la valeur d'un paramètre", gen(r) {
      const t = r.ent(0, 2), k = r.ent(1, 6);
      if (t === 0) return { enonce: T`Pour quels réels $m$ l'équation $x^2+mx+${k * k}=0$ n'a-t-elle aucune solution réelle ? La réponse est un intervalle.`, attendu: INT(-2 * k, 2 * k, true, true, null, [er(interv(-Infinity, 2 * k, true, true), T`$m^2<${4 * k * k}$ : teste $m=-${10 * k}$.`), er(interv(-k, k, true, true), T`Le discriminant est $m^2-4\times${k * k}$.`)]), indices: ["Quelle condition sur le discriminant ?"], correction: T`$\Delta=m^2-${4 * k * k}$. Il n'y a pas de solution réelle si et seulement si $m^2<${4 * k * k}$, soit $-${2 * k}<m<${2 * k}$.` };
      if (t === 1) return { enonce: T`Pour quels réels $m$ l'équation $x^2-${2 * k}x+m=0$ a-t-elle deux solutions réelles distinctes ? La réponse est un intervalle.`, attendu: INT(-Infinity, k * k, true, true, null, [er(interv(-Infinity, k * k, true, false), "Avec un discriminant nul, combien y a-t-il de solutions ?"), er(interv(k * k, Infinity, true, true), "Pour ces valeurs, le discriminant est négatif.")]), indices: ["Quelle condition sur le discriminant ?"], correction: T`$\Delta=${4 * k * k}-4m$. Il y a deux solutions distinctes si et seulement si $\Delta>0$, soit $m<${k * k}$.` };
      return { enonce: T`Pour quels réels $m$ a-t-on $x^2+${2 * k}x+m\geqslant0$ pour tout réel $x$ ? La réponse est un intervalle.`, attendu: INT(k * k, Infinity, false, true, null, [er(interv(k * k, Infinity, true, true), T`Pour $m=${k * k}$, le trinôme est un carré. Est-il positif ou nul ?`), er(interv(0, Infinity, false, true), T`Teste $m=0$ et $x=-1$.`)]), indices: ["Quelle est la forme canonique du trinôme ? Quel est son minimum ?"], correction: T`$x^2+${2 * k}x+m=(x+${k})^2+m-${k * k}$. Le minimum est $m-${k * k}$ : il faut et il suffit que $m\geqslant${k * k}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tous réels $a$ et $b$, si $a<b$, alors $a^2<b^2$.`, false, T`$-3<2$, mais $9>4$. Il faut que les deux nombres soient positifs.`],
      [T`Pour tous réels $a$ et $b$, si $0<a<b$, alors $\frac1b<\frac1a$.`, true, T`$\frac1a-\frac1b=\frac{b-a}{ab}>0$.`],
      [T`Les équations $x=2$ et $x^2=4$ ont les mêmes solutions.`, false, T`La seconde a aussi la solution $-2$.`],
      [T`Pour tout réel $x$, si $x^2>9$, alors $x>3$.`, false, T`Pour $x=-4$, $x^2=16>9$. En fait $x>3$ ou $x<-3$.`],
      [T`Pour tous réels $a$, $b$, $c$, si $a\leqslant b$, alors $a+c\leqslant b+c$.`, true, T`La différence $b-a$ ne change pas.`],
      [T`Pour tous réels $a$, $b$, $c$, si $a\leqslant b$, alors $ac\leqslant bc$.`, false, T`Avec $c=-1$, l'inégalité change de sens.`],
      [T`Pour tous réels $a$ et $b$, si $a^3=b^3$, alors $a=b$.`, true, T`La fonction cube est strictement croissante sur $\mathbb{R}$.`],
      [T`L'inéquation $(x-1)^2\leqslant0$ n'a pas de solution.`, false, T`$x=1$ est solution : $0\leqslant0$.`],
      [T`Pour tout réel $x$, $|x|<2$ équivaut à $-2<x<2$.`, true, T`$|x|$ est la distance de $x$ à $0$.`]
    ], DIT_ETE) }
  ],
  rediger: [
    { id: "racines-equations", titre: "Trois équations avec des racines", minutes: 25,
      enonce: T`1. Résoudre $\sqrt{x+6}=x$.<br>2. Résoudre $\sqrt{x+6}\geqslant x$.<br>3. Résoudre $\sqrt{x+5}+\sqrt x=5$. On pourra montrer que la fonction $f:x\mapsto\sqrt{x+5}+\sqrt x$ est strictement croissante.<br>4. Résoudre l'équation de la question 3 par une autre méthode : multiplier par $\sqrt{x+5}-\sqrt x$.`,
      indices: [T`Question 2 : que se passe-t-il quand $x$ est négatif ? A-t-on besoin d'élever au carré ?`, T`Question 3 : si $f$ est strictement croissante, combien de fois peut-elle prendre la valeur $5$ ?`, T`Question 4 : que vaut $(\sqrt{x+5}+\sqrt x)(\sqrt{x+5}-\sqrt x)$ ?`],
      corrige: [
        T`<strong>1.</strong> Si $x$ est solution, alors $x\geqslant0$ et $x+6=x^2$, soit $(x-3)(x+2)=0$. Comme $x\geqslant0$, $x=3$. Réciproquement, $\sqrt9=3$. La seule solution est $3$.`,
        T`<strong>2.</strong> L'inéquation a un sens pour $x\geqslant-6$. Si $-6\leqslant x<0$, le membre de gauche est positif et celui de droite négatif : elle est vraie. Si $x\geqslant0$, les deux membres sont positifs : elle équivaut à $x+6\geqslant x^2$, soit $(x-3)(x+2)\leqslant0$, donc à $x\leqslant3$. L'ensemble des solutions est $[-6\,;\,3]$.`,
        T`<strong>3.</strong> $f$ est définie sur $[0\,;\,+\infty[$. C'est la somme de deux fonctions strictement croissantes : elle est strictement croissante, donc elle prend la valeur $5$ au plus une fois. Or $f(4)=3+2=5$. La seule solution est $4$.`,
        T`<strong>4.</strong> $(\sqrt{x+5}+\sqrt x)(\sqrt{x+5}-\sqrt x)=(x+5)-x=5$. Si $x$ est solution, alors $5(\sqrt{x+5}-\sqrt x)=5$, donc $\sqrt{x+5}-\sqrt x=1$. En soustrayant cette égalité de la première : $2\sqrt x=4$, donc $x=4$. On vérifie que $4$ convient.`
      ],
      bareme: [[2, "Question 1 : je vérifie le candidat, ou je justifie l'équivalence."], [3, "Question 2 : je donne le domaine et je sépare selon le signe de $x$."], [3, "Question 3 : j'utilise la stricte croissance pour prouver l'unicité."], [2, "Question 4 : je trouve la valeur de la différence, puis $x$."]] },
    { id: "rectangles", titre: "Des rectangles d'aire et de périmètre donnés", minutes: 25,
      enonce: T`1. On veut un rectangle d'aire $24$ et de périmètre $22$. Montrer que ses côtés sont les racines d'un trinôme, et les trouver.<br>2. Existe-t-il un rectangle d'aire $24$ et de périmètre $18$ ?<br>3. Soit $p>0$. À quelle condition sur $p$ existe-t-il un rectangle d'aire $100$ et de périmètre $p$ ? Quel est le rectangle de plus petit périmètre ?<br>4. Un rectangle a des côtés entiers $x\leqslant y$, et son aire s'écrit avec le même nombre que son périmètre. Montrer que $(x-2)(y-2)=4$, et trouver tous ces rectangles.`,
      indices: [T`Question 1 : si $x+y=s$ et $xy=q$, que vaut $(X-x)(X-y)$ ?`, T`Question 3 : quel doit être le signe du discriminant ?`, T`Question 4 : quelles sont les façons d'écrire $4$ comme produit de deux entiers, négatifs compris ?`],
      corrige: [
        T`<strong>1.</strong> Soit $x$ et $y$ les côtés : $xy=24$ et $x+y=11$. Ce sont les racines de $(X-x)(X-y)=X^2-11X+24$. Le discriminant est $121-96=25$ : les racines sont $3$ et $8$. Le rectangle de côtés $3$ et $8$ convient.`,
        T`<strong>2.</strong> Cette fois $x+y=9$ et le discriminant de $X^2-9X+24$ est $81-96<0$. Il n'y a aucun rectangle.`,
        T`<strong>3.</strong> $xy=100$ et $x+y=\frac p2$. Les côtés sont les racines de $X^2-\frac p2X+100$. Il faut $\frac{p^2}{4}-400\geqslant0$, soit $p\geqslant40$ puisque $p>0$. Dans ce cas, les racines sont réelles, de somme et de produit strictement positifs, donc strictement positives : le rectangle existe. Pour $p=40$, la racine est double : c'est le carré de côté $10$.`,
        T`<strong>4.</strong> $xy=2x+2y$ équivaut à $xy-2x-2y+4=4$, soit $(x-2)(y-2)=4$. Avec $1\leqslant x\leqslant y$, $x-2\geqslant-1$. Si $x-2=-1$, alors $y-2=-4$ et $y=-2$ : impossible. Il reste $1\times4$ et $2\times2$ : on trouve les rectangles $3\times6$ et $4\times4$. Leurs aires sont $18$ et $16$, comme leurs périmètres.`
      ],
      bareme: [[2, "Question 1 : j'écris le trinôme et je trouve les deux côtés."], [1, "Question 2 : je conclus avec le signe du discriminant."], [4, "Question 3 : je trouve la condition, je vérifie que les racines sont positives, et je reconnais le carré."], [3, "Question 4 : je factorise et j'examine tous les cas."]] }
  ]
},
/* ================================================================== 0.4 */
"ete-exp-ln": {
  exos: [
    { niv: 1, nom: "Une seule exponentielle", gen(r) {
      const a = r.ent(2, 5), b = r.ent(2, 3), c = r.nz(-5, 5), d = r.nz(-4, 4), v = a * b + c - d;
      if (v === 0 || c === 1 || d === 1) return this.gen(r);
      return {
        enonce: T`Trouve l'entier $n$ tel que $\frac{(e^{${a}})^{${b}}\times e^{${c}}}{e^{${d}}}=e^n$.`,
        attendu: NB(v, [er(a + b + c - d, T`$(e^{${a}})^{${b}}$ est un produit de $${b}$ facteurs $e^{${a}}$.`), er(a * b + c + d, T`Diviser par $e^{${d}}$ : que fait-on de l'exposant ?`), er(a * b * c - d, "Pour un produit, que fait-on des exposants ?")].filter(e => +e.valeur !== v)),
        indices: [T`Que vaut $(e^a)^b$ ? Et $e^a\times e^b$ ?`],
        correction: T`$${a}\times${b}+${pn(c)}-${pn(d)}=${v}$.`
      };
    } },
    { niv: 1, nom: "Calculer sans calculatrice", gen(r) {
      const n = r.ent(2, 6), p = r.ent(1, 4), a = r.ent(3, 6), t = r.ent(0, 3);
      const [e, v, f, c] = [
        [T`\ln(e^{${n}})-\ln\left(\frac{1}{e^{${p + 1}}}\right)`, Q(n + p + 1), [n - p - 1, T`$\frac{1}{e^{${p + 1}}}=e^{-${p + 1}}$ : attention aux deux signes.`], T`$${n}-(-${p + 1})=${n + p + 1}$.`],
        [T`e^{2\ln ${a}}`, Q(a * a), [2 * a, T`$2\ln ${a}=\ln(${a}^2)$.`], T`$e^{2\ln ${a}}=(e^{\ln ${a}})^2=${a}^2=${a * a}$.`],
        [T`\ln(e^{${n}}\sqrt e)`, Q(2 * n + 1, 2), [`${n}/2`, T`Le logarithme d'un produit est une somme, pas un produit.`], T`$\ln(e^{${n}})+\ln(\sqrt e)=${n}+\frac12=${texQ(Q(2 * n + 1, 2))}$.`],
        [T`e^{-\ln ${a}}+e^{\ln ${p}}`, qAdd(Q(1, a), Q(p)), [p - a, T`$e^{-\ln ${a}}$ est l'inverse de $e^{\ln ${a}}$, pas son opposé.`], T`$\frac{1}{${a}}+${p}=${texQ(qAdd(Q(1, a), Q(p)))}$.`]
      ][t];
      return { enonce: T`Calcule $${e}$.`, attendu: NB(`${v.n}/${v.d}`, [er(String(f[0]), f[1])]), indices: [T`Que valent $\ln(e^x)$ et $e^{\ln y}$ ?`], correction: c };
    } },
    { niv: 1, nom: "Une équation avec une exponentielle", gen(r) {
      const a = r.ent(2, 4), b = r.nz(-4, 4), c = r.ent(2, 9), k = r.ent(1, 3), g = texPoly({ 1: a, 0: b }), m = k === 1 ? "" : k;
      return {
        enonce: T`Résous $${m}e^{${g}}=${k * c}$. Donne la valeur exacte de $x$.`,
        attendu: RE(T`\frac{\ln(${c})${sg0(-b)}}{${a}}`, [er(T`\frac{\ln(${c})${sg0(b)}}{${a}}`, T`Quel est le signe de $${pn(b)}$ quand on le passe de l'autre côté ?`), er(T`\ln(${c})${sg0(-b)}`, T`Il reste un facteur $${a}$ devant $x$.`), ...(k > 1 ? [er(T`\frac{\ln(${k * c})${sg0(-b)}}{${a}}`, T`As-tu divisé par $${k}$ avant de prendre le logarithme ?`)] : [])], { prefixe: "x=" }),
        indices: [k > 1 ? "Peut-on isoler l'exponentielle ?" : "Quelle fonction fait disparaître l'exponentielle ?"],
        correction: T`${k > 1 ? T`On divise par $${k}$ : $e^{${g}}=${c}$, donc ` : "On prend le logarithme des deux membres : "}$${g}=\ln ${c}$, et $x=\frac{\ln ${c}${sg0(-b)}}{${a}}$.`
      };
    } },
    { niv: 1, nom: "Une équation avec des logarithmes", gen(r) {
      const p = r.ent(2, 7), h = r.ent(1, 5), q = h - p;                      // ln x + ln(x−h) = ln(p(p−h)), x > h
      if (q >= 0) return this.gen(r);
      const m = p * (p - h);
      return {
        enonce: T`Résous $\ln(x)+\ln(${texPoly({ 1: 1, 0: -h })})=\ln(${m})$.`,
        attendu: ENS([p], null, [er(`${p};${q}`, T`Peut-on prendre $\ln(${q})$ ?`), er(`${q}`, T`Peut-on prendre $\ln(${q})$ ?`)]),
        indices: ["Pour quels $x$ l'équation a-t-elle un sens ?", "Comment écrire le membre de gauche avec un seul logarithme ?"],
        correction: T`L'équation a un sens pour $x>${h}$. Elle équivaut alors à $x(${texPoly({ 1: 1, 0: -h })})=${m}$, soit $${texPoly({ 2: 1, 1: -h, 0: -m })}=0$. Les racines sont $${p}$ et $${q}$. Seul $${p}$ est supérieur à $${h}$.`
      };
    } },
    { niv: 2, nom: T`Poser $X=e^x$`, gen(r) {
      const p = r.ent(2, 7), neg = r.oui(), q = neg ? -r.ent(1, 6) : r.hors(2, 7, [p]), s = p + q; if (s === 0) return this.gen(r);
      const eq = `e^{2x}${s === 1 ? "-" : s === -1 ? "+" : sg0(-s)}e^x${sg0(p * q)}`;
      return {
        enonce: T`Résous $${eq}=0$.`,
        attendu: { type: "solutions", valeur: neg ? T`\ln(${p})` : T`\ln(${p});\ln(${q})`, erreurs: [er(`${p};${q}`, T`Ce sont les valeurs de $X=e^x$, pas celles de $x$.`), ...(neg ? [] : [er(T`\ln(${p})`, "Il manque une solution : le trinôme a deux racines positives.")])], msgTrop: "Une exponentielle peut-elle être négative ?" },
        indices: [T`Que devient l'équation avec $X=e^x$ ? Quel est le signe de $X$ ?`],
        correction: T`$X^2${s === 1 ? "-" : s === -1 ? "+" : sg0(-s)}X${sg0(p * q)}=0$ a pour racines $${p}$ et $${q}$. ${neg ? T`Comme $e^x>0$, il reste $e^x=${p}$, donc $x=\ln ${p}$.` : T`Donc $x=\ln ${p}$ ou $x=\ln ${q}$.`}`
      };
    } },
    { niv: 2, nom: "À partir de quel rang ?", gen(r) {
      const [q, t] = r.choix([[.9, "0{,}9"], [.8, "0{,}8"], [.95, "0{,}95"], [.7, "0{,}7"], [.99, "0{,}99"]]), [m, u] = r.choix([[.1, "0{,}1"], [.01, "0{,}01"], [.001, "0{,}001"], [.5, "0{,}5"]]), x = Math.log(m) / Math.log(q), v = Math.floor(x) + 1;
      if (Math.abs(x - Math.round(x)) < .01) return this.gen(r);
      return {
        enonce: T`Quel est le plus petit entier $n$ tel que $${t}^n<${u}$ ? La calculatrice est permise.`,
        attendu: NB(v, [er(v - 1, T`Contrôle : $${t}^{${v - 1}}$ est-il inférieur à $${u}$ ?`)]),
        indices: ["Comment faire descendre l'exposant ?", T`Quel est le signe de $\ln(${t})$ ? Que devient l'inégalité ?`],
        correction: T`$n\ln(${t})<\ln(${u})$. Comme $\ln(${t})<0$, on obtient $n>\frac{\ln(${u})}{\ln(${t})}\approx${x.toFixed(2).replace(".", "{,}")}$. Le plus petit entier est $${v}$.`
      };
    } },
    { niv: 2, nom: "Croissances comparées", gen(r) {
      const n = r.ent(2, 4), k = r.ent(2, 5), l = r.choix([
        [T`x^{${n}}e^{-x}`, T`+\infty`, "0", T`$\frac{x^{${n}}}{e^x}$ : l'exponentielle l'emporte sur les puissances.`, T`+\infty`],
        [T`e^x-x^{${n}}`, T`+\infty`, T`+\infty`, T`On met $e^x$ en facteur : $e^x\left(1-\frac{x^{${n}}}{e^x}\right)$, et la parenthèse tend vers $1$.`, "0"],
        [T`\frac{\ln x}{x^{${n}}}`, T`+\infty`, "0", T`$\frac{\ln x}{x}\times\frac{1}{x^{${n - 1}}}$ : les deux facteurs tendent vers $0$.`.replace("x^{1}", "x"), T`+\infty`],
        [T`x-${k}\ln x`, T`+\infty`, T`+\infty`, T`On met $x$ en facteur : $x\left(1-${k}\frac{\ln x}{x}\right)$, et la parenthèse tend vers $1$.`, T`-\infty`],
        [T`${k}x\ln x`, "0^+", "0", T`$x\ln x\to0$ quand $x\to0^+$.`, T`-\infty`],
        [T`\frac{e^{x}+${k}}{e^{x}+x}`, T`+\infty`, "1", T`On met $e^x$ en facteur en haut et en bas : $\frac{1+${k}e^{-x}}{1+xe^{-x}}\to1$.`, T`+\infty`],
        [T`(x+${k})e^{x}`, T`-\infty`, "0", T`$xe^x\to0$ et $${k}e^x\to0$ quand $x\to-\infty$.`, T`-\infty`]
      ]);
      return { enonce: T`Quelle est la limite de $${l[0]}$ quand $x$ tend vers $${l[1]}$ ?`, attendu: LIM(l[2], [er(l[4], "Deux quantités se combattent. Laquelle l'emporte ?")]), indices: ["Quel est le terme le plus fort ? Peut-on le mettre en facteur ?"], correction: l[3] };
    } },
    { niv: 2, nom: "Une inéquation avec un logarithme", gen(r) {
      const a = r.nz(-4, 5), c = r.ent(2, 8), st = r.oui(), g = texPoly({ 1: 1, 0: -a });
      return {
        enonce: T`Résous $\ln(${g})${st ? "<" : T`\leqslant`}\ln(${c})$. La réponse est un intervalle.`,
        attendu: INT(a, a + c, true, st, null, [er(interv(-Infinity, a + c, true, st), T`Essaie $x=${a - 1}$ : que vaut $${g}$ ?`), er(interv(a, a + c, false, st), T`Peut-on prendre $\ln(0)$ ?`)]),
        indices: [T`Pour quels $x$ peut-on écrire $\ln(${g})$ ?`, "La fonction logarithme conserve-t-elle l'ordre ?"],
        correction: T`Il faut $x>${a}$. Dans ce cas, comme $\ln$ est strictement croissante, l'inéquation équivaut à $${g}${st ? "<" : T`\leqslant `}${c}$. L'ensemble des solutions est $]${a}\,;\,${a + c}${st ? "[" : "]"}$.`
      };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tous réels $a>0$ et $b>0$, $\ln(a+b)=\ln a+\ln b$.`, false, T`Pour $a=b=1$ : $\ln2$ d'un côté, $0$ de l'autre. La règle porte sur $\ln(ab)$.`],
      [T`Pour tout réel $x$, $e^{2x}=(e^x)^2$.`, true, T`$e^{x+x}=e^x\times e^x$.`],
      [T`Pour tout réel $x$, $e^{-x}<0$.`, false, T`$e^{-x}=\frac{1}{e^x}>0$.`],
      [T`Pour tout réel $x$ non nul, $\ln(x^2)=2\ln x$.`, false, T`Pour $x<0$, $\ln x$ n'existe pas. On a $\ln(x^2)=2\ln|x|$.`],
      [T`Pour tout réel $x>0$, $\ln\frac1x=-\ln x$.`, true, T`$\ln\frac1x+\ln x=\ln1=0$.`],
      [T`L'équation $e^x=-2$ a une solution négative.`, false, T`Une exponentielle est toujours strictement positive : il n'y a aucune solution.`],
      [T`Si $0<x<1$, alors $\ln x<0$.`, true, T`$\ln$ est strictement croissante et $\ln1=0$.`],
      [T`Pour tous réels $a$ et $b$, $e^a<e^b$ équivaut à $a<b$.`, true, T`L'exponentielle est strictement croissante sur $\mathbb{R}$.`],
      [T`$\frac{\ln8}{\ln2}=\ln4$.`, false, T`$\ln8=3\ln2$ : le quotient vaut $3$. La règle porte sur $\ln\frac82$.`]
    ], DIT_ETE) }
  ],
  rediger: [
    { id: "e-pi-pi-e", titre: T`Qui est le plus grand, $e^\pi$ ou $\pi^e$ ?`, minutes: 25,
      enonce: T`On étudie $f:x\mapsto\frac{\ln x}{x}$ sur $]0\,;\,+\infty[$. On pose $\pi^e=e^{e\ln\pi}$.<br>1. Dresser le tableau de variations de $f$, avec ses limites.<br>2. Soit $a$ et $b$ deux entiers strictement positifs. Montrer que $a^b=b^a$ équivaut à $f(a)=f(b)$.<br>3. Trouver tous les couples d'entiers $1\leqslant a<b$ tels que $a^b=b^a$.<br>4. Sans calculatrice, comparer $e^\pi$ et $\pi^e$.`,
      indices: [T`Question 2 : quelle fonction transforme une puissance en produit ?`, T`Question 3 : si $f(a)=f(b)$ avec $a<b$, où se trouvent $a$ et $b$ par rapport au maximum de $f$ ? Combien d'entiers sont possibles pour $a$ ?`, T`Question 4 : quel est le maximum de $f$ ?`],
      corrige: [
        T`<strong>1.</strong> $f'(x)=\frac{1-\ln x}{x^2}$, du signe de $1-\ln x$. $f$ est strictement croissante sur $]0\,;\,e]$ et strictement décroissante sur $[e\,;\,+\infty[$. Son maximum est $f(e)=\frac1e$. $f(x)\to-\infty$ quand $x\to0^+$, et $f(x)\to0$ quand $x\to+\infty$, par croissances comparées.`,
        T`<strong>2.</strong> Le logarithme est strictement croissant : $a^b=b^a$ équivaut à $b\ln a=a\ln b$. On divise par $ab>0$ : cela équivaut à $\frac{\ln a}{a}=\frac{\ln b}{b}$.`,
        T`<strong>3.</strong> Si $f(a)=f(b)$ avec $a<b$, les deux nombres ne sont pas du même côté de $e$, puisque $f$ est strictement monotone de chaque côté. Donc $a<e<b$, et $a=1$ ou $a=2$. Si $a=1$, $f(b)=0$ donne $b=1$ : impossible. Si $a=2$, $b=4$ convient, car $2^4=16=4^2$. Et $f$ ne prend chaque valeur qu'une fois sur $[e\,;\,+\infty[$ : c'est le seul. Le seul couple est $(2,4)$.`,
        T`<strong>4.</strong> $\pi\neq e$, donc $f(\pi)<f(e)$, soit $\frac{\ln\pi}{\pi}<\frac1e$. On multiplie par $e\pi>0$ : $e\ln\pi<\pi$. L'exponentielle est strictement croissante : $\pi^e<e^\pi$.`
      ],
      bareme: [[3, "Question 1 : la dérivée, les variations et les deux limites."], [2, "Question 2 : je travaille par équivalences."], [3, T`Question 3 : je place $a$ avant $e$, j'examine les deux cas, et je prouve qu'il n'y a pas d'autre solution.`], [2, "Question 4 : je compare grâce au maximum."]] },
    { id: "concentration", titre: "Un produit qui disparaît de moitié toutes les quatre heures", minutes: 25,
      enonce: T`On verse dans un étang une quantité $Q_0$ d'un colorant. À l'instant $t$, en heures, il en reste $q(t)=Q_0e^{-kt}$, avec $k>0$. La quantité est divisée par deux toutes les quatre heures.<br>1. Montrer que $k=\frac{\ln2}{4}$.<br>2. Au bout de combien de temps reste-t-il moins de $10\,\%$ du colorant ? Donner la valeur exacte, puis une valeur approchée au dixième d'heure.<br>3. On verse maintenant une quantité $Q_0$ à l'instant $0$, puis à nouveau $Q_0$ toutes les quatre heures. On note $a_n$ la quantité présente juste après le $n$-ième versement. Exprimer $a_{n+1}$ en fonction de $a_n$, puis montrer que $a_n=2Q_0\left(1-\frac{1}{2^n}\right)$ pour tout $n\geqslant1$.<br>4. Vers quoi tend $a_n$ ? Que devient cette limite si l'on verse toutes les huit heures ?`,
      indices: [T`Question 1 : que vaut $q(4)$ ?`, T`Question 3 : que reste-t-il de $a_n$ juste avant le versement suivant ?`, T`Question 4 : par combien la quantité est-elle divisée en huit heures ? Quelle équation vérifie la limite ?`],
      corrige: [
        T`<strong>1.</strong> $q(4)=\frac{Q_0}{2}$ donne $e^{-4k}=\frac12$, donc $-4k=-\ln2$ et $k=\frac{\ln2}{4}$.`,
        T`<strong>2.</strong> $e^{-kt}<\frac{1}{10}$ équivaut à $-kt<-\ln10$, soit $t>\frac{\ln10}{k}=\frac{4\ln10}{\ln2}\approx13{,}3$. Il faut un peu plus de $13{,}3$ heures.`,
        T`<strong>3.</strong> En quatre heures, $a_n$ est divisé par deux, puis on ajoute $Q_0$ : $a_{n+1}=\frac{a_n}{2}+Q_0$. Par récurrence : pour $n=1$, $a_1=Q_0$ et $2Q_0\left(1-\frac12\right)=Q_0$. Soit $n\geqslant1$ tel que $a_n=2Q_0\left(1-\frac{1}{2^n}\right)$. Alors $a_{n+1}=Q_0\left(1-\frac{1}{2^n}\right)+Q_0=2Q_0-\frac{Q_0}{2^n}=2Q_0\left(1-\frac{1}{2^{n+1}}\right)$. La formule est vraie pour tout $n\geqslant1$.`,
        T`<strong>4.</strong> $\frac{1}{2^n}\to0$, donc $a_n\to2Q_0$. Toutes les huit heures, la quantité est divisée par $4$ entre deux versements : $a_{n+1}=\frac{a_n}{4}+Q_0$. En posant $b_n=a_n-\frac43Q_0$, on trouve $b_{n+1}=\frac{b_n}{4}$, donc $b_n\to0$ et $a_n\to\frac43Q_0$.`
      ],
      bareme: [[2, T`Question 1 : je traduis la phrase par $q(4)=\frac{Q_0}{2}$.`], [2, "Question 2 : je résous l'inéquation en faisant attention au sens."], [4, "Question 3 : la relation, puis une récurrence complète."], [2, "Question 4 : les deux limites, justifiées."]] }
  ]
},
/* ================================================================== 0.5 */
"ete-derivation": {
  exos: [
    { niv: 1, nom: "Dériver un produit ou un quotient", gen(r) {
      const a = r.ent(2, 5), b = r.nz(-4, 4), c = r.nz(-4, 4), L = r.choix([
        [`(${texPoly({ 1: a, 0: b })})e^x`, `(${texPoly({ 1: a, 0: a + b })})e^x`, `${a}e^x`, PX.points, T`$u(x)=${texPoly({ 1: a, 0: b })}$ et $v(x)=e^x$ : $${a}e^x+(${texPoly({ 1: a, 0: b })})e^x$`],
        [`x^{${a}}\\ln x`, `${a === 2 ? "2x" : `${a}x^{${a - 1}}`}\\ln x+x${a === 2 ? "" : `^{${a - 1}}`}`, `${a === 2 ? "2x" : `${a}x^{${a - 1}}`}\\times\\frac1x`, POS0.points, T`$u(x)=x^{${a}}$ et $v(x)=\ln x$ : $u'(x)v(x)+u(x)\times\frac1x$`],
        [`\\frac{x}{x^2+${a}}`, `\\frac{${a}-x^2}{(x^2+${a})^2}`, `\\frac{1}{2x}`, PX.points, T`$\frac{1\times(x^2+${a})-x\times2x}{(x^2+${a})^2}$`],
        [`\\frac{\\ln x}{x^{${a}}}`, `\\frac{1-${a}\\ln x}{x^{${a + 1}}}`, `\\frac{\\frac1x}{${a}x^{${a - 1}}}`, POS0.points, T`$\frac{\frac1x\times x^{${a}}-\ln x\times${a === 2 ? "2x" : `${a}x^{${a - 1}}`}}{x^{${2 * a}}}$`],
        [`x\\cos x${sg0(c)}\\sin x`, c === -1 ? `-x\\sin x` : `${coef(1 + c, "\\cos x")}-x\\sin x`, `-\\sin x${sg0(c)}\\cos x`, PX.points, T`$\cos x-x\sin x${c === 1 ? "+" : c === -1 ? "-" : sg0(c)}\cos x$`]
      ]);
      const net = s => s.replace(/([+-])1(\\|e)/g, "$1$2");
      return {
        enonce: T`Dérive $f(x)=${net(L[0])}$.`,
        attendu: FN(net(L[1]), [er(net(L[2]), "La dérivée d'un produit ou d'un quotient n'est pas le produit ou le quotient des dérivées.")], { lettre: "x", points: L[3], prefixe: "f'(x)=" }),
        indices: ["Est-ce un produit, un quotient, une somme ? Quelle formule correspond ?"], correction: T`${L[4]}. Après simplification : $f'(x)=${net(L[1])}$.`
      };
    } },
    { niv: 1, nom: "Reconnaître la fonction intérieure", gen(r) {
      const a = r.ent(2, 5), b = r.ent(1, 5), n = r.ent(3, 5), L = r.choix([
        [`(${a}x^2+${b})^{${n}}`, `${2 * a * n}x(${a}x^2+${b})^{${n - 1}}`, `${n}(${a}x^2+${b})^{${n - 1}}`, PX.points, T`u^{${n}}`, `${a}x^2+${b}`],
        [`e^{-${a}x^2}`, `-${2 * a}x\\,e^{-${a}x^2}`, `e^{-${a}x^2}`, [-1.1, -.6, .4, .9, 1.2], "e^u", `-${a}x^2`],
        [`\\ln(x^2+${b})`, `\\frac{2x}{x^2+${b}}`, `\\frac{1}{x^2+${b}}`, PX.points, T`\ln u`, `x^2+${b}`],
        [`\\sqrt{${a}x^2+${b}}`, `\\frac{${a}x}{\\sqrt{${a}x^2+${b}}}`, `\\frac{1}{2\\sqrt{${a}x^2+${b}}}`, PX.points, T`\sqrt u`, `${a}x^2+${b}`],
        [`\\sin(${a}x+${b})`, `${a}\\cos(${a}x+${b})`, `\\cos(${a}x+${b})`, PX.points, T`\sin u`, `${a}x+${b}`],
        [`\\frac{1}{e^x+${b}}`, `-\\frac{e^x}{(e^x+${b})^2}`, `-\\frac{1}{(e^x+${b})^2}`, PX.points, T`\frac1u`, `e^x+${b}`]
      ]);
      return {
        enonce: T`Dérive $f(x)=${L[0]}$.`,
        attendu: FN(L[1], [er(L[2], T`Et la dérivée de l'intérieur, $u'$ ?`)], { lettre: "x", points: L[3], prefixe: "f'(x)=" }),
        indices: [T`$f$ est de la forme $${L[4]}$. Qui est $u$ ? Que vaut $u'$ ?`], correction: T`$f=${L[4]}$, avec $u(x)=${L[5]}$. On trouve $f'(x)=${L[1]}$.`
      };
    } },
    { niv: 1, nom: "Équation d'une tangente", gen(r) {
      const a = r.nz(-3, 3), t = r.ent(0, 2), p = r.nz(-3, 3), q = r.nz(-5, 5);
      const [f, m, y, d] = t === 0 ? [texPoly({ 2: 1, 1: p, 0: q }), 2 * a + p, a * a + p * a + q, texPoly({ 1: 2, 0: p })] : t === 1 ? [texPoly({ 3: 1, 1: p }), 3 * a * a + p, a ** 3 + p * a, texPoly({ 2: 3, 0: p })] : [`(${texPoly({ 1: p, 0: q })})e^{${texPoly({ 1: 1, 0: -a })}}`, p * a + q + p, p * a + q, `(${texPoly({ 1: p, 0: p + q })})e^{${texPoly({ 1: 1, 0: -a })}}`];
      const v = texPoly({ 1: m, 0: y - m * a }) || "0";
      if (!m) return this.gen(r);
      return {
        enonce: T`Soit $f(x)=${f}$. Donne l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${a}$.`,
        attendu: EXP0(v, [er(texPoly({ 1: m, 0: y }), T`Pour $x=${a}$, ta droite passe-t-elle par le point de la courbe ?`), er(texPoly({ 1: m, 0: y + m * a }), T`Attention au signe : $x-${pn(a)}$.`)].filter(e => e.valeur !== v), { prefixe: "y=" }),
        indices: [T`Que valent $f(${a})$ et $f'(${a})$ ?`], correction: T`$f'(x)=${d}$, donc $f'(${a})=${m}$. De plus, $f(${a})=${y}$. La tangente a pour équation $y=${m === 1 ? "" : m === -1 ? "-" : m}(x${sg0(-a)})${y ? sg0(y) : ""}$, soit $y=${v}$.`
      };
    } },
    { niv: 1, nom: "Sur quel intervalle ?", gen(r) {
      const a = r.ent(1, 5), t = r.ent(0, 2), c = r.nz(-9, 9);
      if (t === 0) return { enonce: T`Sur quel intervalle la fonction $f:x\mapsto ${texPoly({ 3: 1, 1: -3 * a * a, 0: c })}$ est-elle décroissante ? Donne le plus grand.`, attendu: INT(-a, a, false, false, null, [er(interv(-Infinity, a, true, false), T`Quel est le signe de $f'(x)$ pour $x=-${10 * a}$ ?`), er(interv(-a, a, true, true), T`$f$ est encore décroissante sur l'intervalle fermé.`)]), indices: [T`Que vaut $f'(x)$ ? Entre quelles racines est-elle négative ?`], correction: T`$f'(x)=3x^2-${3 * a * a}=3(x-${a})(x+${a})$ est négative entre ses racines : $f$ est décroissante sur $[-${a}\,;\,${a}]$.` };
      if (t === 1) { const u = r.nz(-4, 4); return { enonce: T`Sur quel intervalle la fonction $f:x\mapsto(${texPoly({ 1: 1, 0: u })})e^{-x}$ est-elle croissante ? Donne le plus grand.`, attendu: INT(-Infinity, 1 - u, true, false, null, [er(interv(1 - u, Infinity, false, true), T`Quel est le signe de $f'$ sur cet intervalle ?`), er(interv(-Infinity, -u, true, false), T`C'est là que $f$ est négative ou nulle, pas là que $f'$ est positive.`)]), indices: [T`Factorise $f'(x)$ par $e^{-x}$. Quel est le signe de l'autre facteur ?`], correction: T`$f'(x)=e^{-x}-(${texPoly({ 1: 1, 0: u })})e^{-x}=(${texPoly({ 1: -1, 0: 1 - u })})e^{-x}$, du signe de $${texPoly({ 1: -1, 0: 1 - u })}$ : $f$ est croissante sur $]-\infty\,;\,${1 - u}]$.` }; }
      const k = a + 1; return { enonce: T`Sur quel intervalle la fonction $f:x\mapsto x-${k}\ln x$, définie sur $]0\,;\,+\infty[$, est-elle décroissante ? Donne le plus grand.`, attendu: INT(0, k, true, false, null, [er(interv(-Infinity, k, true, false), T`Où $f$ est-elle définie ?`), er(interv(k, Infinity, false, true), T`Quel est le signe de $f'$ sur cet intervalle ?`)]), indices: [T`Réduis $f'(x)$ au même dénominateur. De quoi dépend son signe ?`], correction: T`$f'(x)=1-\frac{${k}}{x}=\frac{x-${k}}{x}$, négative sur $]0\,;\,${k}]$ : $f$ est décroissante sur $]0\,;\,${k}]$.` };
    } },
    { niv: 2, nom: "La plus petite valeur", gen(r) {
      const a = r.ent(2, 6), b = r.ent(1, 4), t = r.ent(0, 3);
      const [f, D, v, x, e, c] = [
        [T`x+\frac{${a * a}}{x}`, T`]0\,;\,+\infty[`, String(2 * a), String(a), [String(a), T`C'est la valeur de $x$ où le minimum est atteint.`], T`$f'(x)=1-\frac{${a * a}}{x^2}$ s'annule en $${a}$, en passant du négatif au positif. Le minimum est $f(${a})=${2 * a}$.`],
        [T`e^x-${a}x`, T`\mathbb{R}`, T`${a}-${a}\ln(${a})`, T`\ln ${a}`, [T`\ln(${a})`, T`C'est la valeur de $x$ où le minimum est atteint.`], T`$f'(x)=e^x-${a}$ s'annule en $\ln ${a}$, en passant du négatif au positif. Le minimum est $f(\ln ${a})=${a}-${a}\ln ${a}$.`],
        [T`${b === 1 ? "" : b}x\ln x`, T`]0\,;\,+\infty[`, T`-\frac{${b}}{e}`, T`\frac1e`, [T`\frac1e`, T`C'est la valeur de $x$ où le minimum est atteint.`], T`$f'(x)=${b === 1 ? T`\ln x+1` : T`${b}(\ln x+1)`}$ s'annule en $\frac1e$, en passant du négatif au positif. Le minimum est $f\left(\frac1e\right)=-\frac{${b}}{e}$.`],
        [T`x-\ln(${a}x)`, T`]0\,;\,+\infty[`, T`1-\ln(${a})`, "1", ["1", T`C'est la valeur de $x$ où le minimum est atteint.`], T`$f'(x)=1-\frac1x$ s'annule en $1$, en passant du négatif au positif. Le minimum est $f(1)=1-\ln ${a}$.`]
      ][t];
      return { enonce: T`Quel est le minimum de $f:x\mapsto ${f}$ sur $${D}$ ?`, attendu: RE(v, [er(e[0], e[1])]), indices: [T`Où $f'$ s'annule-t-elle ? Change-t-elle de signe ?`, "On demande la valeur de $f$, pas celle de $x$."].slice(0, 1), correction: c };
    } },
    { niv: 2, nom: "Compter les solutions", gen(r) {
      const a = r.ent(1, 3), M = 2 * a ** 3, k = r.choix([0, M, -M, M + r.ent(1, 9), -M - r.ent(1, 9), r.nz(-M + 1, M - 1)]), v = Math.abs(k) < M ? 3 : Math.abs(k) === M ? 2 : 1;
      return {
        enonce: T`Combien l'équation $x^3-${3 * a * a}x=${k}$ a-t-elle de solutions réelles ?`,
        attendu: NB(v, [er(v === 3 ? 1 : 3, "Quels sont les deux extremums locaux de la fonction ? Où se place le membre de droite par rapport à eux ?"), er(v === 2 ? 1 : 2, T`Compare avec les valeurs $${M}$ et $-${M}$.`)]),
        indices: [T`Quel est le tableau de variations de $x\mapsto x^3-${3 * a * a}x$ ?`, "Combien de fois la courbe coupe-t-elle la droite horizontale ?"],
        correction: T`$f(x)=x^3-${3 * a * a}x$ croît jusqu'à $f(-${a})=${M}$, décroît jusqu'à $f(${a})=-${M}$, puis croît. ${v === 3 ? T`$${k}$ est strictement entre $-${M}$ et $${M}$ : une solution sur chacun des trois intervalles.` : v === 2 ? T`$${k}$ est un extremum local : une solution en ce point, et une autre plus loin.` : T`$${k}$ est hors de $[-${M}\,;\,${M}]$ : une seule solution.`}`
      };
    } },
    { niv: 2, nom: "Retrouver une fonction", gen(r) {
      const a = r.nz(-4, 4), b = r.nz(-5, 5), k = r.ent(1, 3), E1 = k === 1 ? "e^x" : `e^{${k}x}`, d = a + k * b;
      return {
        enonce: T`Soit $f(x)=(ax+b)${E1}$. On sait que $f(0)=${b}$ et $f'(0)=${d}$. Trouve $(a\,;\,b)$.`,
        attendu: CPL(a, b, [er(`${d};${b}`, T`$f'(0)$ contient aussi la dérivée de l'exponentielle.`)].concat(k > 1 ? [er(`${d - b};${b}`, T`La dérivée de $${E1}$ est $${k}${E1}$.`)] : [])),
        indices: [T`Que vaut $f(0)$ en fonction de $a$ et $b$ ? Et $f'(0)$ ?`],
        correction: T`$f(0)=b=${b}$. $f'(x)=a${E1}+${k === 1 ? "" : k}(ax+b)${E1}$, donc $f'(0)=a+${k === 1 ? "" : k}b=${d}$ et $a=${a}$.`
      };
    } },
    { niv: 2, nom: "Que dit la dérivée ?", gen: r => plusieurs(r, T`Soit $f$ une fonction dérivable sur $\mathbb{R}$. Sa dérivée est strictement positive sur $]-\infty\,;\,1[$, nulle en $1$, strictement négative sur $]1\,;\,4[$, nulle en $4$, et strictement négative sur $]4\,;\,+\infty[$. Coche toutes les phrases dont on est sûr.`, r.melange([
        [T`$f(1)$ est le maximum de $f$ sur $\mathbb{R}$.`, true], [T`$f(2)>f(3)$.`, true], [T`$f(0)<f(1)$.`, true], [T`$f(5)<f(2)$.`, true]]).slice(0, 2).concat(r.melange([
        [T`$f$ a un minimum local en $4$.`, false, T`En $4$, $f'$ s'annule sans changer de signe.`], [T`$f(1)>0$.`, false, T`On connaît les variations de $f$, pas ses valeurs : on peut ajouter une constante.`], [T`$f(0)<f(4)$.`, false, T`$0$ et $4$ sont de part et d'autre du maximum : on ne peut pas comparer.`], [T`$f$ tend vers $-\infty$ en $+\infty$.`, false, T`Une fonction décroissante peut avoir une limite finie, comme $e^{-x}$.`]]).slice(0, 2)),
      T`$f$ croît jusqu'en $1$, puis décroît : la dérivée nulle en $4$ ne change pas de signe. Le tableau de variations donne l'ordre des valeurs d'un même côté du maximum. Il ne donne ni les valeurs, ni les limites.`, ["Dresse le tableau de variations. Que se passe-t-il en $4$ ?"]) }
  ],
  rediger: [
    { id: "boite-conserve", titre: "La boîte de conserve la plus économe", minutes: 25,
      enonce: T`Une boîte cylindrique a un rayon $r$, une hauteur $h$ et un volume $V$ fixé. On note $S$ la surface de métal : le tour et les deux disques.<br>1. Montrer que $S=\frac{2V}{r}+2\pi r^2$.<br>2. Étudier les variations de $S$ en fonction de $r$, sur $]0\,;\,+\infty[$.<br>3. Montrer que, pour la boîte la plus économe, $h=2r$.<br>4. Une boîte du commerce a un diamètre de $10$ cm et une hauteur de $11$ cm. Une autre a un diamètre de $6{,}6$ cm et une hauteur de $12$ cm. Laquelle est la plus proche de la forme idéale ? Citer une raison pour laquelle un fabricant peut s'en éloigner.`,
      indices: [T`Question 1 : quelle relation lie $V$, $r$ et $h$ ? Quelle est la surface du tour, une fois déroulée ?`, T`Question 2 : réduis $S'(r)$ au même dénominateur.`, T`Question 3 : que vaut $V$ quand $S'(r)=0$ ?`],
      corrige: [
        T`<strong>1.</strong> $V=\pi r^2h$, donc $h=\frac{V}{\pi r^2}$. Le tour, déroulé, est un rectangle de côtés $2\pi r$ et $h$. Donc $S=2\pi rh+2\pi r^2=\frac{2V}{r}+2\pi r^2$.`,
        T`<strong>2.</strong> $S'(r)=-\frac{2V}{r^2}+4\pi r=\frac{4\pi r^3-2V}{r^2}$. Elle est du signe de $r^3-\frac{V}{2\pi}$ : $S$ décroît, puis croît, avec un minimum en $r_0$ tel que $r_0^3=\frac{V}{2\pi}$.`,
        T`<strong>3.</strong> En $r_0$, $V=2\pi r_0^3$. Donc $h=\frac{V}{\pi r_0^2}=2r_0$ : la hauteur est égale au diamètre.`,
        T`<strong>4.</strong> Pour la première, $\frac{h}{2r}=1{,}1$. Pour la seconde, $\frac{h}{2r}\approx1{,}8$. La première est la plus proche. Un fabricant tient aussi compte d'autres choses : la prise en main, le rangement, les chutes de métal autour des disques, l'épaisseur du couvercle.`
      ],
      bareme: [[2, T`Question 1 : j'élimine $h$ grâce au volume.`], [4, "Question 2 : la dérivée, son signe et le minimum."], [2, T`Question 3 : je trouve $h=2r$.`], [2, "Question 4 : je compare les deux rapports et je donne une raison."]] },
    { id: "tangentes-axe", titre: "Où la tangente coupe-t-elle l'axe ?", minutes: 25,
      enonce: T`Soit $f$ une fonction dérivable. Quand $f'(a)\neq0$, la tangente au point d'abscisse $a$ coupe l'axe des abscisses en un point d'abscisse $c(a)$.<br>1. Montrer que $c(a)=a-\frac{f(a)}{f'(a)}$.<br>2. Calculer $c(a)$ pour $f(x)=e^x$. Que remarque-t-on ?<br>3. Calculer $c(a)$ pour $f(x)=x^n$, avec $n\geqslant1$ et $a>0$. En déduire une façon de tracer, à la règle, la tangente à la parabole d'équation $y=x^2$.<br>4. Trouver toutes les fonctions $f$ dérivables sur $\mathbb{R}$, dont ni $f$ ni $f'$ ne s'annulent, telles que $c(a)=a-2$ pour tout réel $a$.`,
      indices: [T`Question 1 : quelle est l'équation de la tangente ? Que vaut $y$ sur l'axe ?`, T`Question 3 : où se trouve $c(a)$ par rapport à $0$ et à $a$ quand $n=2$ ?`, T`Question 4 : quelle équation différentielle obtient-on ?`],
      corrige: [
        T`<strong>1.</strong> La tangente a pour équation $y=f'(a)(x-a)+f(a)$. Pour $y=0$, comme $f'(a)\neq0$, $x-a=-\frac{f(a)}{f'(a)}$. Donc $c(a)=a-\frac{f(a)}{f'(a)}$.`,
        T`<strong>2.</strong> $f'(a)=f(a)=e^a$, donc $c(a)=a-1$ : la tangente coupe l'axe exactement une unité avant $a$, quel que soit $a$.`,
        T`<strong>3.</strong> $\frac{f(a)}{f'(a)}=\frac{a^n}{na^{n-1}}=\frac an$, donc $c(a)=a-\frac an$. Pour $n=2$, $c(a)=\frac a2$. Pour tracer la tangente au point $M(a,a^2)$, on joint $M$ au milieu du segment qui va de l'origine au point de l'axe d'abscisse $a$.`,
        T`<strong>4.</strong> $c(a)=a-2$ équivaut à $\frac{f(a)}{f'(a)}=2$, soit $f'(a)=\frac12f(a)$ pour tout $a$. Les solutions de cette équation différentielle sont les fonctions $x\mapsto Ce^{\frac x2}$, avec $C\in\mathbb{R}$. $f$ ne s'annule pas, donc $C\neq0$. Réciproquement, ces fonctions conviennent.`
      ],
      bareme: [[2, T`Question 1 : je pars de l'équation de la tangente.`], [2, T`Question 2 : je trouve $a-1$ et je l'interprète.`], [3, T`Question 3 : le calcul, puis la construction.`], [3, T`Question 4 : je reconnais $f'=\frac12f$ et j'écarte $C=0$.`]] }
  ]
},
/* ================================================================== 0.6 */
"ete-integration": {
  exos: [
    { niv: 1, nom: "Primitives usuelles", gen(r) {
      const a = r.ent(2, 5), b = r.nz(-5, 5), k = r.ent(2, 4), n = r.ent(2, 4), L = r.choix([
        [`${a * (n + 1)}x^{${n}}${sg0(b)}`, `${a}x^{${n + 1}}${sg0(b)}x`, `${a * (n + 1) * n}x^{${n - 1}}`, PX.points],
        [`e^{${k}x}${sg0(2 * b)}x`, `\\frac{e^{${k}x}}{${k}}${sg0(b)}x^2`, `${k}e^{${k}x}${sg0(2 * b)}`, [-1.1, -.6, .4, .9, 1.2]],
        [`\\frac{${a}}{x}+\\frac{${k}}{x^2}`, `${a}\\ln x-\\frac{${k}}{x}`, `-\\frac{${a}}{x^2}-\\frac{${2 * k}}{x^3}`, POS0.points],
        [`\\cos(${k}x)${sg0(b)}\\sin x`, `\\frac{\\sin(${k}x)}{${k}}${sg0(-b)}\\cos x`, `-${k}\\sin(${k}x)${sg0(b)}\\cos x`, PX.points],
        [`\\frac{${a}}{\\sqrt x}${sg0(b)}`, `${2 * a}\\sqrt x${sg0(b)}x`, `-\\frac{${a}}{2x\\sqrt x}`, POS0.points]
      ]).map(s => typeof s === "string" ? s.replace(/([+-])1(x|\\)/g, "$1$2") : s);
      return {
        enonce: T`Donne une primitive de $f(x)=${L[0]}$${/ln|sqrt/.test(L[1]) ? T` sur $]0\,;\,+\infty[$` : ""}.`,
        attendu: FN(L[1], [er(L[2], T`Tu as dérivé $f$. On cherche $F$ telle que $F'=f$.`)], { lettre: "x", points: L[3], prefixe: "F(x)=", constante: true }),
        indices: ["Quelle fonction, une fois dérivée, donne chaque terme ?"], correction: T`$F(x)=${L[1]}$ convient. On le contrôle en dérivant.`
      };
    } },
    { niv: 1, nom: "Reconnaître une dérivée", gen(r) {
      const a = r.ent(1, 5), n = r.ent(2, 4), k = r.ent(2, 4), L = r.choix([
        [`x(x^2+${a})^{${n}}`, `\\frac{(x^2+${a})^{${n + 1}}}{${2 * n + 2}}`, `\\frac{(x^2+${a})^{${n + 1}}}{${n + 1}}`, "u'u^n", `x^2+${a}`, PX.points],
        [`x\\,e^{-x^2}`, `-\\frac{e^{-x^2}}{2}`, `e^{-x^2}`, "u'e^u", "-x^2", PX.points],
        [`\\frac{x}{x^2+${a}}`, `\\frac{\\ln(x^2+${a})}{2}`, `\\ln(x^2+${a})`, T`\frac{u'}{u}`, `x^2+${a}`, PX.points],
        [`\\frac{e^x}{\\sqrt{e^x+${a}}}`, `2\\sqrt{e^x+${a}}`, `\\sqrt{e^x+${a}}`, T`\frac{u'}{\sqrt u}`, `e^x+${a}`, PX.points],
        [`\\frac{(\\ln x)^{${n}}}{x}`, `\\frac{(\\ln x)^{${n + 1}}}{${n + 1}}`, `(\\ln x)^{${n + 1}}`, "u'u^n", T`\ln x`, POS0.points],
        [`\\cos x\\,(\\sin x)^{${k}}`, `\\frac{(\\sin x)^{${k + 1}}}{${k + 1}}`, `(\\sin x)^{${k + 1}}`, "u'u^n", T`\sin x`, PX.points]
      ]);
      return {
        enonce: T`Donne une primitive de $f(x)=${L[0]}$${/ln x/.test(L[0]) ? T` sur $]0\,;\,+\infty[$` : ""}.`,
        attendu: FN(L[1], [er(L[2], "Dérive ta réponse : quel facteur est en trop, ou manque ?")], { lettre: "x", points: L[5], prefixe: "F(x)=", constante: true }),
        indices: [T`Avec $u(x)=${L[4]}$, que vaut $u'(x)$ ? Vois-tu la forme $${L[3]}$, à un facteur près ?`], correction: T`Avec $u(x)=${L[4]}$, $f$ est de la forme $${L[3]}$, à un facteur constant près. $F(x)=${L[1]}$ convient.`
      };
    } },
    { niv: 1, nom: "Calculer une intégrale", gen(r) {
      const a = r.ent(1, 4), b = r.nz(-4, 4), k = r.ent(2, 4), t = r.ent(0, 3);
      if (t === 0) { const v = Q(k ** 3 * a + 3 * b * k, 3); return { enonce: T`Calcule $\int_0^{${k}}(${texPoly({ 2: a, 0: b })})\,\mathrm{d}x$.`, attendu: NB(`${v.n}/${v.d}`, [er(String(a * k * k + b), "Tu as calculé la valeur de la fonction. Quelle est la primitive ?")]), indices: [T`Quelle est une primitive de $x^2$ ?`], correction: T`$\left[${a === 1 ? "" : a}\frac{x^3}{3}${b === 1 ? "+" : b === -1 ? "-" : sg0(b)}x\right]_0^{${k}}=${texQ(v)}$.` }; }
      if (t === 1) return { enonce: T`Calcule $\int_0^1e^{${k}x}\,\mathrm{d}x$.`, attendu: RE(T`\frac{e^{${k}}-1}{${k}}`, [er(T`e^{${k}}-1`, T`Dérive $e^{${k}x}$ : quel facteur apparaît ?`), er(T`\frac{e^{${k}}}{${k}}`, T`La primitive vaut-elle $0$ en $0$ ?`)]), indices: [T`Quelle est une primitive de $e^{${k}x}$ ? Que vaut-elle en $0$ ?`], correction: T`$\left[\frac{e^{${k}x}}{${k}}\right]_0^1=\frac{e^{${k}}-1}{${k}}$.` };
      if (t === 2) return { enonce: T`Calcule $\int_1^{${k}}\frac{${a}}{x}\,\mathrm{d}x$.`, attendu: RE(T`${a}\ln(${k})`, [er(T`-\frac{${a}}{${k * k}}+${a}`, T`C'est la dérivée de $\frac1x$ qui donne $-\frac{1}{x^2}$. Ici, il faut une primitive.`)]), indices: [T`Quelle est une primitive de $\frac1x$ sur $]0\,;\,+\infty[$ ?`], correction: T`$\left[${a === 1 ? "" : a}\ln x\right]_1^{${k}}=${a === 1 ? "" : a}\ln ${k}$.` };
      const [B, s, c] = r.choix([[T`\frac\pi2`, 1, 1], [T`\pi`, 0, 2], [T`\frac\pi3`, 0, .5]]); return s && r.oui() ? { enonce: T`Calcule $\int_0^{${B}}${a === 1 ? "" : a}\cos x\,\mathrm{d}x$.`, attendu: NB(a, [er(-a, T`Une primitive de $\cos$ est $\sin$, pas $-\sin$.`)]), indices: [T`Quelle est une primitive de $\cos$ ?`], correction: T`$\left[${a === 1 ? "" : a}\sin x\right]_0^{${B}}=${a}$.` } : { enonce: T`Calcule $\int_0^{${B}}${2 * a}\sin x\,\mathrm{d}x$.`, attendu: NB(2 * a * c, [er(-2 * a * c, T`Une primitive de $\sin$ est $-\cos$.`)]), indices: [T`Quelle est une primitive de $\sin$ ? Que vaut $\cos0$ ?`], correction: T`$\left[-${2 * a}\cos x\right]_0^{${B}}=${2 * a * c}$.` };
    } },
    { niv: 1, nom: "Une aire entre deux courbes", gen(r) {
      const a = r.ent(-3, 2), k = r.ent(1, 4), b = a + k, s = a + b, v = Q(k ** 3, 6), d = texPoly({ 1: s, 0: -a * b });
      if (a * b === 0 && s === 0) return this.gen(r);
      return {
        enonce: T`Les courbes d'équations $y=x^2$ et $y=${d}$ se coupent aux points d'abscisses $${a}$ et $${b}$. Quelle est l'aire du domaine compris entre elles ?`,
        attendu: NB(`${v.n}/${v.d}`, [er(`${-v.n}/${v.d}`, "Une aire est positive. Quelle courbe est au-dessus de l'autre ?")]),
        indices: [T`Entre $${a}$ et $${b}$, quelle courbe est au-dessus ?`, "Quelle fonction faut-il intégrer ?"],
        correction: T`Entre $${a}$ et $${b}$, $${d}-x^2=-(${texPoly({ 1: 1, 0: -a })})(${texPoly({ 1: 1, 0: -b })})\geqslant0$ : la droite est au-dessus. L'aire est $\int_{${a}}^{${b}}(${texPoly({ 2: -1, 1: s, 0: -a * b })})\,\mathrm{d}x=${texQ(v)}$.`
      };
    } },
    { niv: 2, nom: "Intégration par parties", gen(r) {
      const k = r.ent(1, 3), t = r.ent(0, 3), a = r.ent(1, 4), E1 = k === 1 ? "e^x" : `e^{${k}x}`;
      if (t === 0) return { enonce: T`Calcule $\int_0^1x${E1}\,\mathrm{d}x$.`, attendu: RE(k === 1 ? "1" : T`\frac{${k - 1}e^{${k}}+1}{${k * k}}`, [er(T`\frac{${k + 1}e^{${k}}-1}{${k * k}}`, "Dans la formule, quel est le signe devant la seconde intégrale ?"), er(T`\frac{e^{${k}}}{${2 * k}}`, "Une primitive d'un produit n'est pas le produit des primitives.")]), indices: [T`Laquelle des deux fonctions se simplifie quand on la dérive ?`], correction: T`$u(x)=x$ et $v'(x)=${E1}$ : $\left[${k === 1 ? "xe^x" : T`\frac{x}{${k}}${E1}`}\right]_0^1-${k === 1 ? "" : T`\frac{1}{${k}}`}\int_0^1${E1}\,\mathrm{d}x=${k === 1 ? "e-(e-1)=1" : T`\frac{${k === 2 ? "" : k - 1}e^{${k}}+1}{${k * k}}`}$.` };
      if (t === 1) return { enonce: T`Calcule $\int_0^1(x+${a})e^{-x}\,\mathrm{d}x$.`, attendu: RE(T`${a + 1}-\frac{${a + 2}}{e}`, [er(T`${a - 1}-\frac{${a}}{e}`, "Dans la formule, quel est le signe devant la seconde intégrale ? Et celui de la primitive de $e^{-x}$ ?")]), indices: [T`Laquelle des deux fonctions se simplifie quand on la dérive ?`], correction: T`$u(x)=x+${a}$ et $v(x)=-e^{-x}$ : $\left[-(x+${a})e^{-x}\right]_0^1+\int_0^1e^{-x}\,\mathrm{d}x=${a}-\frac{${a + 1}}{e}+1-\frac1e=${a + 1}-\frac{${a + 2}}{e}$.` };
      if (t === 2) { const n = r.ent(1, 3); return { enonce: T`Calcule $\int_1^ex${n === 1 ? "" : `^{${n}}`}\ln x\,\mathrm{d}x$.`, attendu: RE(T`\frac{${n}e^{${n + 1}}+1}{${(n + 1) ** 2}}`, [er(T`\frac{e^{${n + 1}}}{${n + 1}}`, "Il manque la seconde intégrale."), er(T`\frac{${n + 2}e^{${n + 1}}-1}{${(n + 1) ** 2}}`, "Dans la formule, quel est le signe devant la seconde intégrale ?")]), indices: [T`Que devient $\ln x$ quand on le dérive ?`], correction: T`$u(x)=\ln x$ et $v(x)=\frac{x^{${n + 1}}}{${n + 1}}$ : $\frac{e^{${n + 1}}}{${n + 1}}-\frac{1}{${n + 1}}\int_1^ex${n === 1 ? "" : `^{${n}}`}\,\mathrm{d}x=\frac{${n === 1 ? "" : n}e^{${n + 1}}+1}{${(n + 1) ** 2}}$.` }; }
      return { enonce: T`Calcule $\int_0^{\pi}${a === 1 ? "" : a}x\sin x\,\mathrm{d}x$.`, attendu: RE(T`${a}\pi`, [er(T`-${a}\pi`, T`Une primitive de $\sin$ est $-\cos$, et $\cos\pi=-1$.`), er("0", T`Que vaut $\left[-x\cos x\right]_0^\pi$ ?`)]), indices: [T`Laquelle des deux fonctions se simplifie quand on la dérive ?`], correction: T`$\left[-${a === 1 ? "" : a}x\cos x\right]_0^\pi+${a === 1 ? "" : a}\int_0^\pi\cos x\,\mathrm{d}x=${a === 1 ? "" : a}\pi+0$.` };
    } },
    { niv: 2, nom: "Valeur moyenne", gen(r) {
      const T0 = r.ent(2, 6), a = r.ent(1, 4), b = r.ent(1, 6), t = r.oui(), v = t ? Q(a * T0 * T0 + 3 * b, 3) : Q(a * T0 * T0, 6);
      return {
        enonce: t ? T`Quelle est la valeur moyenne de $f(x)=${texPoly({ 2: a, 0: b })}$ sur $[0\,;\,${T0}]$ ?` : T`Quelle est la valeur moyenne de $f(x)=${a === 1 ? "" : a}x(${T0}-x)$ sur $[0\,;\,${T0}]$ ?`,
        attendu: NB(`${v.n}/${v.d}`, [er(`${v.n * T0}/${v.d}`, "C'est l'intégrale. Par quoi faut-il encore diviser ?"), t ? er(`${a * T0 * T0 + 2 * b}/2`, "La moyenne des valeurs aux deux bouts n'est pas la valeur moyenne.") : er("0", "La moyenne des valeurs aux deux bouts n'est pas la valeur moyenne.")]),
        indices: ["Quelle est la formule de la valeur moyenne ? Que représente-t-elle sur un dessin ?"],
        correction: T`$\frac{1}{${T0}}\int_0^{${T0}}f(x)\,\mathrm{d}x=${texQ(v)}$.`
      };
    } },
    { niv: 2, nom: "Encadrer une intégrale", gen(r) {
      const n = r.ent(2, 9), L = r.choix([
        [T`I_n=\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x`, T`$\frac{1}{2(n+1)}\leqslant I_n\leqslant\frac{1}{n+1}$`, T`$\frac{1}{n+1}\leqslant I_n\leqslant\frac{2}{n+1}$`, T`Sur $[0\,;\,1]$, $1\leqslant1+x\leqslant2$, donc $\frac{x^n}{2}\leqslant\frac{x^n}{1+x}\leqslant x^n$.`, T`Quelles sont les valeurs extrêmes de $1+x$ sur $[0\,;\,1]$ ? Que devient l'encadrement quand on passe à l'inverse ?`],
        [T`I_n=\int_0^1x^ne^{x}\,\mathrm{d}x`, T`$\frac{1}{n+1}\leqslant I_n\leqslant\frac{e}{n+1}$`, T`$0\leqslant I_n\leqslant\frac{1}{n+1}$`, T`Sur $[0\,;\,1]$, $1\leqslant e^x\leqslant e$, donc $x^n\leqslant x^ne^x\leqslant e\,x^n$.`, T`Quelles sont les valeurs extrêmes de $e^x$ sur $[0\,;\,1]$ ?`],
        [T`I_n=\int_0^1x^ne^{-x}\,\mathrm{d}x`, T`$\frac{1}{e(n+1)}\leqslant I_n\leqslant\frac{1}{n+1}$`, T`$\frac{1}{n+1}\leqslant I_n\leqslant\frac{e}{n+1}$`, T`Sur $[0\,;\,1]$, $\frac1e\leqslant e^{-x}\leqslant1$, donc $\frac{x^n}{e}\leqslant x^ne^{-x}\leqslant x^n$.`, T`Quelles sont les valeurs extrêmes de $e^{-x}$ sur $[0\,;\,1]$ ?`]
      ]);
      return choixMultiple(r, T`On pose $${L[0]}$ pour $n\in\mathbb{N}$. Quel encadrement est vrai pour tout $n$ ?`, L[1], [[L[2], L[2].startsWith("$0") ? T`Sur $[0\,;\,1]$, la fonction que l'on intègre est-elle plus petite que $x^n$ ?` : T`Compare la fonction que l'on intègre à $x^n$ sur $[0\,;\,1]$.`], [T`$1\leqslant I_n\leqslant2$`, T`La fonction $x\mapsto x^n$ est très petite sur presque tout l'intervalle. $I_n$ tend vers $0$.`], [T`$I_n\leqslant0$`, "On intègre une fonction positive."]], T`${L[3]} On intègre de $0$ à $1$, avec $\int_0^1x^n\,\mathrm{d}x=\frac{1}{n+1}$ : ${L[1]}.`, [L[4]]);
    } },
    { niv: 2, nom: "Une équation différentielle", gen(r) {
      const a = r.nz(-3, 3), l = r.nz(-4, 4), b = -a * l, c = r.hors(-5, 6, [l]), E1 = a === 1 ? "e^x" : a === -1 ? "e^{-x}" : `e^{${a}x}`, K = c - l, kt = K === 1 ? "" : K === -1 ? "-" : K;
      return {
        enonce: T`Quelle est la solution $f$ de $y'=${coef(a, "y")}${sg0(b)}$ telle que $f(0)=${c}$ ?`,
        attendu: FN(`${kt}${E1}${sg0(l)}`, [er(`${c}${E1}${sg0(l)}`, T`Calcule $f(0)$ avec ta réponse.`), er(`${kt}${E1}`, "Tu as oublié la solution constante."), er(`${c - b}${E1}${sg0(b)}`, T`La solution constante n'est pas $${b}$ : remplace-la dans l'équation.`)].filter((e, i) => !/^0/.test(e.valeur) && (i < 2 || a !== -1)), { lettre: "x", points: [-1.2, -.7, .4, .9, 1.3], prefixe: "f(x)=" }),
        indices: ["Quelle fonction constante est solution ?", T`Quelles sont toutes les solutions ? Que vaut la constante si $f(0)=${c}$ ?`],
        correction: T`La constante $${l}$ est solution, car $${a}\times${pn(l)}${sg0(b)}=0$. Les solutions sont $x\mapsto C${E1}${sg0(l)}$. $f(0)=C${sg0(l)}=${c}$ donne $C=${K}$.`
      };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Si $f$ et $g$ sont continues sur $[0\,;\,1]$, $\int_0^1f(x)g(x)\,\mathrm{d}x=\int_0^1f(x)\,\mathrm{d}x\times\int_0^1g(x)\,\mathrm{d}x$.`, false, T`Avec $f(x)=g(x)=x$ : $\frac13$ d'un côté, $\frac14$ de l'autre.`],
      [T`Si $f$ est continue et positive sur $[a\,;\,b]$, avec $a<b$, alors $\int_a^bf(x)\,\mathrm{d}x\geqslant0$.`, true, "L'intégrale est une aire."],
      [T`Si $\int_0^1f(x)\,\mathrm{d}x\geqslant0$, alors $f$ est positive sur $[0\,;\,1]$.`, false, T`$f(x)=x-\frac14$ a une intégrale égale à $\frac14$, et $f(0)<0$.`],
      [T`Pour toute fonction $f$ continue sur $\mathbb{R}$, $\int_1^3f(x)\,\mathrm{d}x+\int_3^5f(x)\,\mathrm{d}x=\int_1^5f(x)\,\mathrm{d}x$.`, true, "C'est la relation de Chasles."],
      [T`Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante.`, true, "Leur différence a une dérivée nulle sur cet intervalle."],
      [T`Une primitive de $x\mapsto e^{x^2}$ est $x\mapsto\frac{e^{x^2}}{2x}$.`, false, T`Dérive : on obtient $e^{x^2}-\frac{e^{x^2}}{2x^2}$, et ce n'est pas $e^{x^2}$.`],
      [T`$\int_{-1}^1x^3\,\mathrm{d}x=0$.`, true, T`$\left[\frac{x^4}{4}\right]_{-1}^1=0$. Les deux aires se compensent.`],
      [T`Si $f$ est décroissante et positive, ses primitives sont décroissantes.`, false, T`Une primitive $F$ vérifie $F'=f\geqslant0$ : elle est croissante.`]
    ], DIT_ETE) }
  ],
  rediger: [
    { id: "puissances-ln", titre: "Une suite d'intégrales avec des logarithmes", minutes: 25,
      enonce: T`Pour $n\in\mathbb{N}$, on pose $I_n=\int_1^e(\ln x)^n\,\mathrm{d}x$, avec $I_0=\int_1^e1\,\mathrm{d}x$.<br>1. Calculer $I_0$ et $I_1$.<br>2. Montrer que, pour tout $n\in\mathbb{N}$, $I_{n+1}=e-(n+1)I_n$. En déduire $I_2$ et $I_3$.<br>3. Montrer que la suite $(I_n)$ est décroissante et positive.<br>4. En déduire que $I_n\leqslant\frac{e}{n+1}$, puis la limite de $(I_n)$.`,
      indices: [T`Question 2 : écris $(\ln x)^{n+1}=1\times(\ln x)^{n+1}$. Que dérives-tu ?`, T`Question 3 : quel est le signe de $(\ln x)^{n+1}-(\ln x)^n$ sur $[1\,;\,e]$ ?`, T`Question 4 : quel est le signe de $I_{n+1}$ dans la relation de la question 2 ?`],
      corrige: [
        T`<strong>1.</strong> $I_0=e-1$. Par parties, avec $u(x)=\ln x$ et $v(x)=x$ : $I_1=\big[x\ln x\big]_1^e-\int_1^e1\,\mathrm{d}x=e-(e-1)=1$.`,
        T`<strong>2.</strong> On pose $u(x)=(\ln x)^{n+1}$ et $v(x)=x$. $u'(x)=\frac{(n+1)(\ln x)^n}{x}$, donc $I_{n+1}=\big[x(\ln x)^{n+1}\big]_1^e-(n+1)\int_1^e(\ln x)^n\,\mathrm{d}x=e-(n+1)I_n$. Donc $I_2=e-2$ et $I_3=e-3(e-2)=6-2e$.`,
        T`<strong>3.</strong> Sur $[1\,;\,e]$, $0\leqslant\ln x\leqslant1$. Donc $0\leqslant(\ln x)^{n+1}\leqslant(\ln x)^n$. En intégrant, $0\leqslant I_{n+1}\leqslant I_n$.`,
        T`<strong>4.</strong> $I_{n+1}\geqslant0$ donne $(n+1)I_n\leqslant e$, soit $0\leqslant I_n\leqslant\frac{e}{n+1}$. Par encadrement, $I_n\to0$.`
      ],
      bareme: [[2, "Question 1 : les deux valeurs, avec une intégration par parties."], [3, "Question 2 : la relation, puis les deux valeurs."], [3, "Question 3 : je compare les fonctions avant de comparer les intégrales."], [2, "Question 4 : l'encadrement et la limite."]] },
    { id: "reservoir", titre: "Un réservoir qui se vide", minutes: 25,
      enonce: T`Un réservoir cylindrique se vide par un trou au fond. La hauteur d'eau $h(t)$, en mètres, vérifie $h'(t)=-k\sqrt{h(t)}$ tant qu'il reste de l'eau, avec $k>0$ et $t$ en minutes. Au départ, $h(0)=1$.<br>1. On pose $g(t)=\sqrt{h(t)}$. Calculer $g'(t)$ tant que $h(t)>0$.<br>2. En déduire $h(t)$ en fonction de $k$ et de $t$.<br>3. Au bout de $10$ minutes, il reste $25$ cm d'eau. Trouver $k$, puis le temps nécessaire pour vider le réservoir.<br>4. À quel instant le réservoir est-il à moitié vide ? Donner la valeur exacte, puis l'arrondi au dixième. Est-ce la moitié du temps total ? Expliquer.`,
      indices: [T`Question 1 : quelle est la dérivée de $\sqrt u$ ?`, T`Question 2 : quelles sont les fonctions de dérivée constante ?`, T`Question 4 : quand l'eau coule-t-elle le plus vite ?`],
      corrige: [
        T`<strong>1.</strong> $g'(t)=\frac{h'(t)}{2\sqrt{h(t)}}=\frac{-k\sqrt{h(t)}}{2\sqrt{h(t)}}=-\frac k2$.`,
        T`<strong>2.</strong> $g'$ est constante et $g(0)=1$ : $g(t)=1-\frac k2t$. Donc $h(t)=\left(1-\frac k2t\right)^2$, tant que $t<\frac2k$.`,
        T`<strong>3.</strong> $h(10)=0{,}25$ donne $g(10)=0{,}5$, soit $1-5k=0{,}5$ et $k=0{,}1$. Le réservoir est vide quand $1-\frac{t}{20}=0$, donc au bout de $20$ minutes.`,
        T`<strong>4.</strong> $h(t)=\frac12$ équivaut à $1-\frac{t}{20}=\frac{1}{\sqrt2}$, soit $t=20\left(1-\frac{1}{\sqrt2}\right)\approx5{,}9$ minutes. C'est bien moins que $10$ minutes : l'eau coule plus vite au début, quand la hauteur est grande.`
      ],
      bareme: [[2, T`Question 1 : je dérive $\sqrt h$.`], [3, T`Question 2 : j'en déduis $g$, puis $h$, en précisant jusqu'à quand.`], [2, T`Question 3 : je trouve $k$ et la durée.`], [3, "Question 4 : la valeur exacte, l'arrondi, et une explication."]] }
  ]
},
/* ================================================================== 0.7 */
"ete-trigo": {
  exos: [
    { niv: 1, nom: "Valeurs exactes", gen(r) {
      const d = r.choix([3, 4, 6]), n = r.choix({ 3: [2, 4, 5, -1, -2, 7], 4: [3, 5, 7, -1, -3, 9], 6: [5, 7, 11, -1, -5, 13] }[d]), co = r.oui(), x = n * Math.PI / d, V = { 3: ["1/2", T`\frac{\sqrt3}{2}`], 4: [T`\frac{\sqrt2}{2}`, T`\frac{\sqrt2}{2}`], 6: [T`\frac{\sqrt3}{2}`, "1/2"] }[d], [c, s] = V.map(t => t === "1/2" ? T`\frac12` : t), v = co ? Math.cos(x) : Math.sin(x), b = co ? c : s, o = co ? s : c;
      return {
        enonce: T`Donne la valeur exacte de $${co ? T`\cos` : T`\sin`}\left(${PIF(n, d)}\right)$.`,
        attendu: RE((v < 0 ? "-" : "") + b, c === s ? [] : [er((v < 0 ? "-" : "") + o, "Tu as échangé le cosinus et le sinus."), er((v < 0 ? "" : "-") + o, "Tu as échangé le cosinus et le sinus, et le signe est à revoir.")]),
        indices: ["Place le point sur le cercle. Dans quel quart se trouve-t-il ?", T`À quel point du premier quart est-il symétrique ?`],
        correction: T`Le point associé à $${PIF(n, d)}$ est symétrique de celui de $${PIF(1, d)}$, ou confondu avec lui. ${co ? "Son abscisse" : "Son ordonnée"} est ${v < 0 ? "négative" : "positive"} : on trouve $${v < 0 ? "-" : ""}${b}$.`
      };
    } },
    { niv: 1, nom: "Lire les symétries du cercle", gen(r) {
      const C = T`\cos x`, S1 = T`\sin x`, L = [[T`\cos(\pi-x)`, "-" + C, T`$\pi-x$ : symétrie par rapport à l'axe des ordonnées. L'abscisse change de signe.`], [T`\sin(\pi-x)`, S1, T`$\pi-x$ : symétrie par rapport à l'axe des ordonnées. L'ordonnée ne change pas.`], [T`\cos(\pi+x)`, "-" + C, T`$\pi+x$ : symétrie par rapport au centre. Les deux coordonnées changent de signe.`], [T`\sin(\pi+x)`, "-" + S1, T`$\pi+x$ : symétrie par rapport au centre. Les deux coordonnées changent de signe.`], [T`\cos(-x)`, C, T`$-x$ : symétrie par rapport à l'axe des abscisses. L'abscisse ne change pas.`], [T`\sin(-x)`, "-" + S1, T`$-x$ : symétrie par rapport à l'axe des abscisses. L'ordonnée change de signe.`], [T`\cos\left(\frac\pi2-x\right)`, S1, T`$\frac\pi2-x$ : symétrie par rapport à la droite $y=x$. Les coordonnées s'échangent.`], [T`\sin\left(\frac\pi2-x\right)`, C, T`$\frac\pi2-x$ : symétrie par rapport à la droite $y=x$. Les coordonnées s'échangent.`], [T`\sin(x+2\pi)`, S1, T`$x+2\pi$ : un tour complet. Rien ne change.`]];
      const [e, v, c] = r.choix(L);
      return choixMultiple(r, T`Pour tout réel $x$, $${e}$ est égal à`, `$${v}$`, [C, "-" + C, S1, "-" + S1].filter(u => u !== v).map(u => [`$${u}$`, "Dessine le point associé à un petit angle, puis son symétrique."]), c, ["Où se place le nouveau point par rapport à celui de $x$ ?"]);
    } },
    { niv: 1, nom: "Résoudre une équation", gen(r) {
      const co = r.oui(), d = r.choix([3, 4, 6]), m = r.signe(), V = { 3: [T`\frac12`, T`\frac{\sqrt3}{2}`], 4: [T`\frac{\sqrt2}{2}`, T`\frac{\sqrt2}{2}`], 6: [T`\frac{\sqrt3}{2}`, T`\frac12`] }[d][co ? 0 : 1], a = co ? (m > 0 ? 1 : d - 1) : (m > 0 ? 1 : d + 1), b = co ? 2 * d - a : (m > 0 ? d - 1 : 2 * d - 1), autre = co ? [a, m > 0 ? d - 1 : 1] : [a, 2 * d - a];
      return {
        enonce: T`Résous $${co ? T`\cos` : T`\sin`}(x)=${m < 0 ? "-" : ""}${V}$ dans $[0\,;\,2\pi[$.`,
        attendu: SOLPI([[a, d], [b, d]], [er(PIF(a, d), "Trace la droite : elle coupe le cercle en deux points."), er(`${PIF(autre[0], d)};${PIF(autre[1], d)}`, co ? "Une valeur du cosinus se lit sur l'axe horizontal : la droite à tracer est verticale." : "Une valeur du sinus se lit sur l'axe vertical : la droite à tracer est horizontale.")].filter(e => e.valeur !== `${PIF(a, d)};${PIF(b, d)}`)),
        indices: [co ? "Quelle droite verticale faut-il tracer ?" : "Quelle droite horizontale faut-il tracer ?", "Quels sont les deux points du cercle ?"],
        correction: T`Les deux points du cercle sont symétriques par rapport à l'axe des ${co ? "abscisses" : "ordonnées"}. Dans $[0\,;\,2\pi[$, on trouve $${PIF(a, d)}$ et $${PIF(b, d)}$.`
      };
    } },
    { niv: 1, nom: "Dériver avec un cosinus ou un sinus", gen(r) {
      const a = r.ent(2, 5), b = r.ent(2, 4), n = r.ent(2, 4), L = r.choix([
        [T`${b}\cos(${a}x)`, T`-${a * b}\sin(${a}x)`, T`-${b}\sin(${a}x)`, T`$\cos(${a}x)$ a pour dérivée $-${a}\sin(${a}x)$.`],
        [T`x\sin(${a}x)`, T`\sin(${a}x)+${a}x\cos(${a}x)`, T`${a}\cos(${a}x)`, T`C'est un produit : $1\times\sin(${a}x)+x\times${a}\cos(${a}x)$.`],
        [T`(\sin x)^{${n}}`, T`${n}\cos x\,(\sin x)^{${n - 1}}`, T`${n}(\sin x)^{${n - 1}}`, T`$u^{${n}}$ a pour dérivée $${n}u'u^{${n - 1}}$, avec $u=\sin$ et $u'=\cos$.`],
        [T`e^{-x}\cos x`, T`-e^{-x}(\cos x+\sin x)`, T`e^{-x}\sin x`, T`C'est un produit : $-e^{-x}\cos x+e^{-x}\times(-\sin x)$.`],
        [T`\frac{\sin x}{${a}+\cos x}`, T`\frac{${a}\cos x+1}{(${a}+\cos x)^2}`, T`-\frac{\cos x}{\sin x}`, T`$\frac{\cos x(${a}+\cos x)-\sin x(-\sin x)}{(${a}+\cos x)^2}$, et $\cos^2x+\sin^2x=1$.`]
      ]).map(s => s.replace(/\^\{1\}/g, ""));
      return { enonce: T`Dérive $f(x)=${L[0]}$.`, attendu: FX0(L[1], [er(L[2], "Regarde la forme de la fonction : manque-t-il un facteur ou un terme ?")], { prefixe: "f'(x)=" }), indices: ["Est-ce un produit, un quotient, une composée ?"], correction: T`${L[3]} On trouve $f'(x)=${L[1]}$.` };
    } },
    { niv: 2, nom: "Factoriser avant de résoudre", gen(r) {
      const L = r.choix([
        [T`2\sin^2x-\sin x=0`, [[0, 1], [1, 1], [1, 6], [5, 6]], [[1, 6], [5, 6]], T`\sin x(2\sin x-1)=0`, T`$\sin x=0$ ou $\sin x=\frac12$`, T`\sin x`],
        [T`2\cos^2x+\cos x=0`, [[1, 2], [3, 2], [2, 3], [4, 3]], [[2, 3], [4, 3]], T`\cos x(2\cos x+1)=0`, T`$\cos x=0$ ou $\cos x=-\frac12$`, T`\cos x`],
        [T`2\cos^2x-\cos x=0`, [[1, 2], [3, 2], [1, 3], [5, 3]], [[1, 3], [5, 3]], T`\cos x(2\cos x-1)=0`, T`$\cos x=0$ ou $\cos x=\frac12$`, T`\cos x`],
        [T`2\sin x\cos x+\sin x=0`, [[0, 1], [1, 1], [2, 3], [4, 3]], [[2, 3], [4, 3]], T`\sin x(2\cos x+1)=0`, T`$\sin x=0$ ou $\cos x=-\frac12$`, T`\sin x`],
        [T`2\sin x\cos x-\cos x=0`, [[1, 2], [3, 2], [1, 6], [5, 6]], [[1, 6], [5, 6]], T`\cos x(2\sin x-1)=0`, T`$\cos x=0$ ou $\sin x=\frac12$`, T`\cos x`],
        [T`2\sin^2x+\sin x=0`, [[0, 1], [1, 1], [7, 6], [11, 6]], [[7, 6], [11, 6]], T`\sin x(2\sin x+1)=0`, T`$\sin x=0$ ou $\sin x=-\frac12$`, T`\sin x`]
      ]), t = l => l.map(([n, d]) => PIF(n, d));
      return { enonce: T`Résous $${L[0]}$ dans $[0\,;\,2\pi[$.`, attendu: SOLPI(L[1], [er(t(L[2]).join(";"), T`As-tu simplifié par $${L[5]}$ ? Que se passe-t-il quand il est nul ?`)]), indices: ["Que peut-on mettre en facteur ?", "Combien de points du cercle donne chaque facteur ?"], correction: T`L'équation s'écrit $${L[3]}$ : ${L[4]}. Les solutions sont $${t(L[1]).join(T`,\ `)}$.` };
    } },
    { niv: 2, nom: "Un trinôme en cosinus ou en sinus", gen(r) {
      const co = r.oui(), f = co ? T`\cos` : T`\sin`, L = r.choix([[2, -3, 1, "1", "1/2"], [2, 3, 1, "-1", "-1/2"], [2, -1, -1, "1", "-1/2"], [2, 1, -1, "-1", "1/2"], [2, -5, 2, "2", "1/2"], [2, 3, -2, "-2", "1/2"]]);
      const S0 = { c: { "1": [[0, 1]], "-1": [[1, 1]], "1/2": [[1, 3], [5, 3]], "-1/2": [[2, 3], [4, 3]], "2": [], "-2": [] }, s: { "1": [[1, 2]], "-1": [[3, 2]], "1/2": [[1, 6], [5, 6]], "-1/2": [[7, 6], [11, 6]], "2": [], "-2": [] } }[co ? "c" : "s"], l = [...S0[L[3]], ...S0[L[4]]], q = u => u.replace("1/2", T`\frac12`);
      return {
        enonce: T`Résous $2${f}^2x${L[1] === 1 ? "+" : L[1] === -1 ? "-" : sg0(L[1])}${f} x${sg0(L[2])}=0$ dans $[0\,;\,2\pi[$.`,
        attendu: { ...SOLPI(l), msgManque: "Il manque des solutions : chaque racine du trinôme donne un ou deux points du cercle, ou aucun." },
        indices: [T`Pose $X=${f} x$. Quelles sont les racines du trinôme ?`, T`Entre quelles valeurs se trouve $${f} x$ ?`],
        correction: T`Avec $X=${f} x$, les racines du trinôme sont $${q(L[3])}$ et $${q(L[4])}$. ${S0[L[3]].length ? "Les deux valeurs sont possibles." : T`$${f} x=${L[3]}$ est impossible.`} Les solutions sont $${l.map(([n, d]) => PIF(n, d)).join(T`,\ `)}$.`
      };
    } },
    { niv: 2, nom: "Une limite avec un sinus ou un cosinus", gen(r) {
      const a = r.ent(2, 5), b = r.hors(2, 5, [a]), L = r.choix([
        [T`\frac{\sin(${a}x)}{x}`, "0", String(a), "1", T`$${a}\times\frac{\sin(${a}x)}{${a}x}$, et $\frac{\sin X}{X}\to1$ quand $X\to0$.`],
        [T`\frac{\sin(${a}x)}{\sin(${b}x)}`, "0", T`\frac{${a}}{${b}}`, "1", T`On divise en haut et en bas par $x$ : $\frac{${a}}{${b}}$.`],
        [T`\frac{\cos x-1}{x}`, "0", "0", T`+\infty`, T`C'est le taux d'accroissement de $\cos$ en $0$ : il tend vers $-\sin0=0$.`],
        [T`\frac{\cos(${a}x)}{x}`, T`+\infty`, "0", String(a), T`$-\frac1x\leqslant\frac{\cos(${a}x)}{x}\leqslant\frac1x$ pour $x>0$, et on conclut par encadrement.`],
        [T`\frac{x+\sin x}{${a}x+1}`, T`+\infty`, T`\frac{1}{${a}}`, T`+\infty`, T`On divise en haut et en bas par $x$ : $\frac{1+\frac{\sin x}{x}}{${a}+\frac1x}$, et $\frac{\sin x}{x}\to0$ en $+\infty$.`],
        [T`x+${a}\cos x`, T`+\infty`, T`+\infty`, "0", T`$x+${a}\cos x\geqslant x-${a}$, qui tend vers $+\infty$.`]
      ]);
      return { enonce: T`Quelle est la limite de $${L[0]}$ quand $x$ tend vers $${L[1]}$ ?`, attendu: LIM(L[2], [er(L[3], L[1] === "0" ? T`Quel taux d'accroissement reconnais-tu ?` : T`Un cosinus et un sinus restent entre $-1$ et $1$ : que peux-tu en déduire ?`)]), indices: [L[1] === "0" ? T`Reconnais-tu un taux d'accroissement en $0$ ?` : "Entre quelles valeurs reste le cosinus ou le sinus ?"], correction: L[4] };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tout réel $x$, $\cos(2x)=2\cos x$.`, false, T`Pour $x=0$ : $1$ d'un côté, $2$ de l'autre.`],
      [T`Pour tout réel $x$, $\cos^2x=1-\sin^2x$.`, true, T`$\cos^2x+\sin^2x=1$.`],
      [T`Si $\cos x=\frac35$, alors $\sin x=\frac45$.`, false, T`$\sin x=\frac45$ ou $\sin x=-\frac45$ : cela dépend de la position du point.`],
      [T`La fonction $x\mapsto\sin(3x)$ a pour période $\frac{2\pi}{3}$.`, true, T`$\sin\left(3\left(x+\frac{2\pi}{3}\right)\right)=\sin(3x+2\pi)=\sin(3x)$.`],
      [T`La fonction $x\mapsto x\sin x$ est paire.`, true, T`$(-x)\sin(-x)=(-x)(-\sin x)=x\sin x$.`],
      [T`L'équation $\cos x=2$ a des solutions.`, false, T`Pour tout réel $x$, $-1\leqslant\cos x\leqslant1$.`],
      [T`La fonction $x\mapsto\sin x$ a pour limite $1$ en $+\infty$.`, false, T`Elle reprend sans fin toutes les valeurs entre $-1$ et $1$ : elle n'a pas de limite.`],
      [T`Pour tout réel $x$, $\sin x+\cos x\leqslant2$.`, true, T`Chacun des deux termes est inférieur ou égal à $1$.`],
      [T`Pour tous réels $a$ et $b$, si $\sin a=\sin b$, alors $a=b$.`, false, T`$\sin0=\sin\pi=0$.`]
    ], DIT_ETE) }
  ],
  rediger: [
    { id: "tour-inaccessible", titre: "Mesurer une tour sans s'en approcher", minutes: 20,
      enonce: T`Une rivière sépare un promeneur d'une tour. Depuis la rive, il voit le sommet sous un angle $\beta$ avec l'horizontale. Il recule d'une distance $d$, en ligne droite : l'angle devient $\alpha$, avec $0<\alpha<\beta<\frac\pi2$. On néglige la taille du promeneur.<br>1. On note $x$ la distance entre la rive et le pied de la tour, et $H$ la hauteur de la tour. Écrire deux relations entre $H$, $x$ et les angles, avec la tangente : $\tan\theta=\frac{\sin\theta}{\cos\theta}$.<br>2. Montrer que $H=\frac{d\,\tan\alpha\,\tan\beta}{\tan\beta-\tan\alpha}$.<br>3. Calculer la valeur exacte de $H$ pour $d=50$ m, $\alpha=\frac\pi6$ et $\beta=\frac\pi4$, sans racine au dénominateur. En donner une valeur approchée au mètre.<br>4. Le promeneur a mal lu : en réalité, $\alpha=31^\circ$. De combien de mètres environ s'est-il trompé ?`,
      indices: [T`Question 1 : dans un triangle rectangle, à quel quotient de longueurs la tangente est-elle égale ?`, T`Question 2 : comment éliminer $x$ ?`, T`Question 3 : que vaut $\tan\frac\pi6$ ? Et $\tan\frac\pi4$ ?`],
      corrige: [
        T`<strong>1.</strong> $\tan\beta=\frac Hx$ et $\tan\alpha=\frac{H}{x+d}$.`,
        T`<strong>2.</strong> $x=\frac{H}{\tan\beta}$ et $x+d=\frac{H}{\tan\alpha}$. Par différence, $d=H\left(\frac{1}{\tan\alpha}-\frac{1}{\tan\beta}\right)=H\,\frac{\tan\beta-\tan\alpha}{\tan\alpha\tan\beta}$. Comme $\tan\beta>\tan\alpha>0$, on obtient la formule annoncée.`,
        T`<strong>3.</strong> $\tan\frac\pi6=\frac{1}{\sqrt3}$ et $\tan\frac\pi4=1$. $H=\frac{50\times\frac{1}{\sqrt3}}{1-\frac{1}{\sqrt3}}=\frac{50}{\sqrt3-1}=\frac{50(\sqrt3+1)}{2}=25(\sqrt3+1)\approx68$ m.`,
        T`<strong>4.</strong> Avec $\alpha=31^\circ$, $\tan\alpha\approx0{,}6009$ et $H\approx\frac{50\times0{,}6009}{0{,}3991}\approx75$ m. L'écart est d'environ $7$ mètres pour un seul degré : cette méthode demande des angles précis.`
      ],
      bareme: [[2, "Question 1 : les deux relations."], [3, T`Question 2 : j'élimine $x$ et je justifie que le dénominateur n'est pas nul.`], [3, "Question 3 : la valeur exacte, puis l'arrondi."], [2, "Question 4 : le nouveau calcul et un commentaire."]] },
    { id: "rectangle-demi-disque", titre: "Le plus grand rectangle dans un demi-disque", minutes: 25,
      enonce: T`On place un rectangle dans un demi-disque de rayon $1$. Un côté est sur le diamètre, et les deux autres sommets sont sur le demi-cercle. On repère le sommet de droite par l'angle $\theta\in\left]0\,;\,\frac\pi2\right[$ : ses coordonnées sont $(\cos\theta,\sin\theta)$.<br>1. Exprimer l'aire $A(\theta)$ et le périmètre $P(\theta)$ du rectangle.<br>2. Montrer que $A'(\theta)=2(\cos\theta-\sin\theta)(\cos\theta+\sin\theta)$. Pour quel angle l'aire est-elle maximale ? Que vaut-elle ?<br>3. Retrouver ce maximum sans dériver, en utilisant $(\cos\theta-\sin\theta)^2\geqslant0$.<br>4. Montrer que le périmètre maximal est obtenu quand $\sin\theta=\frac12\cos\theta$. Que vaut-il ?`,
      indices: [T`Question 1 : quelle est la longueur du côté posé sur le diamètre ?`, T`Question 2 : sur $\left]0\,;\,\frac\pi2\right[$, quand a-t-on $\cos\theta>\sin\theta$ ?`, T`Question 4 : quel est le signe de $P'(\theta)$ au début et à la fin de l'intervalle ? Que donne $\cos^2\theta+\sin^2\theta=1$ ?`],
      corrige: [
        T`<strong>1.</strong> Le rectangle a pour largeur $2\cos\theta$ et pour hauteur $\sin\theta$. $A(\theta)=2\cos\theta\sin\theta$ et $P(\theta)=4\cos\theta+2\sin\theta$.`,
        T`<strong>2.</strong> $A'(\theta)=2(\cos^2\theta-\sin^2\theta)=2(\cos\theta-\sin\theta)(\cos\theta+\sin\theta)$. Le second facteur est positif. Le premier est positif avant $\frac\pi4$ et négatif après. Le maximum est atteint en $\frac\pi4$ : $A\left(\frac\pi4\right)=2\times\frac{\sqrt2}{2}\times\frac{\sqrt2}{2}=1$.`,
        T`<strong>3.</strong> $0\leqslant(\cos\theta-\sin\theta)^2=1-2\cos\theta\sin\theta=1-A(\theta)$. Donc $A(\theta)\leqslant1$, avec égalité si et seulement si $\cos\theta=\sin\theta$, c'est-à-dire $\theta=\frac\pi4$.`,
        T`<strong>4.</strong> $P'(\theta)=-4\sin\theta+2\cos\theta$. Elle est strictement décroissante sur l'intervalle, car $-\sin$ et $\cos$ le sont. Elle est positive près de $0$ et négative près de $\frac\pi2$ : elle s'annule une seule fois, quand $\sin\theta=\frac12\cos\theta$, et $P$ y est maximal. Alors $\cos^2\theta\left(1+\frac14\right)=1$, donc $\cos\theta=\frac{2}{\sqrt5}$ et $\sin\theta=\frac{1}{\sqrt5}$. Le périmètre vaut $\frac{8}{\sqrt5}+\frac{2}{\sqrt5}=\frac{10}{\sqrt5}=2\sqrt5$.`
      ],
      bareme: [[2, "Question 1 : l'aire et le périmètre."], [3, "Question 2 : la dérivée, son signe, le maximum."], [2, "Question 3 : l'inégalité, et le cas d'égalité."], [3, "Question 4 : je justifie que c'est un maximum, puis je calcule."]] }
  ]
},
/* ================================================================== 0.8 */
"ete-logique": {
  exos: [
    { niv: 1, nom: "Lire à voix haute", gen(r) {
      const L = r.choix([
        [T`$\forall x\in\mathbb{R},\ x^2+1>0$`, T`Pour tout réel $x$, $x^2+1$ est strictement positif.`, [[T`Il existe un réel $x$ tel que $x^2+1$ soit strictement positif.`, T`Que signifie le symbole $\forall$ ?`], [T`Pour tout réel $x$, $x^2+1$ est positif ou nul.`, "L'inégalité est stricte."]]],
        [T`$\exists n\in\mathbb{N},\ n^2=n$`, T`Il existe un entier naturel égal à son carré.`, [[T`Tout entier naturel est égal à son carré.`, T`Que signifie le symbole $\exists$ ?`], [T`Il existe un seul entier naturel égal à son carré.`, T`$\exists$ veut dire « au moins un ». Ici, $0$ et $1$ conviennent.`]]],
        [T`$\forall n\in\mathbb{N},\ \exists p\in\mathbb{N},\ p>n$`, T`Pour tout entier naturel, il en existe un plus grand.`, [[T`Il existe un entier naturel plus grand que tous les autres.`, "Lis les symboles dans l'ordre. Lequel vient en premier ?"], [T`Pour tout entier naturel, il en existe un plus petit.`, T`Dans $p>n$, lequel est le plus grand ?`]]],
        [T`$\exists M\in\mathbb{R},\ \forall x\in\mathbb{R},\ f(x)\leqslant M$`, T`Un même nombre $M$ est plus grand que toutes les valeurs de $f$, ou égal.`, [[T`Pour chaque $x$, on peut trouver un nombre plus grand que $f(x)$.`, T`C'est toujours vrai. Ici, $M$ est choisi avant $x$.`], [T`$M$ est une valeur de $f$.`, T`La phrase ne dit pas que $M$ est atteint.`]]],
        [T`$\forall x\in\mathbb{R},\ (x>1\Rightarrow x^2>x)$`, T`Tout réel strictement supérieur à $1$ est strictement inférieur à son carré.`, [[T`Tout réel est strictement supérieur à $1$, et inférieur à son carré.`, T`$\Rightarrow$ se lit « si… alors… », et non « et ».`], [T`Si un réel est strictement inférieur à son carré, il est strictement supérieur à $1$.`, "C'est la réciproque. Et elle est fausse : essaie un nombre négatif."]]]
      ]);
      return choixMultiple(r, T`Que dit cette phrase ? <span class="affirmation">${L[0]}</span>`, L[1], L[2], T`On lit de gauche à droite : $\forall$ « pour tout », $\exists$ « il existe ». La bonne traduction est : « ${L[1]} »`, [T`Que signifie le premier symbole ? Et le suivant ?`]);
    } },
    { niv: 1, nom: "Chercher un contre-exemple", gen(r) {
      const L = r.choix([
        [T`\forall x\in\mathbb{R},\ x^2\geqslant x`, [[T`$x=\frac12$`, true], [T`$x=\frac14$`, true], [T`$x=0$`, false, T`$0\geqslant0$ : l'inégalité est vraie.`], [T`$x=-2$`, false, T`$4\geqslant-2$ est vrai.`], [T`$x=3$`, false, T`$9\geqslant3$ est vrai.`]], T`$x^2<x$ quand $0<x<1$.`],
        [T`\forall x\in\mathbb{R},\ (x^2>4\Rightarrow x>2)`, [[T`$x=-3$`, true], [T`$x=-5$`, true], [T`$x=-1$`, false, T`$(-1)^2=1$ : l'hypothèse $x^2>4$ n'est pas vérifiée.`], [T`$x=3$`, false, T`$9>4$ et $3>2$ : l'implication est vraie pour ce $x$.`], [T`$x=0$`, false, T`L'hypothèse $x^2>4$ n'est pas vérifiée.`]], T`Il faut $x^2>4$ et $x\leqslant2$ : donc $x<-2$.`],
        [T`\forall n\in\mathbb{N},\ n^2+n+5\ \text{est premier}`, [[T`$n=4$`, true], [T`$n=5$`, true], [T`$n=0$`, false, T`On trouve $5$, qui est premier.`], [T`$n=1$`, false, T`On trouve $7$, qui est premier.`], [T`$n=2$`, false, T`On trouve $11$, qui est premier.`]], T`Pour $n=4$, $25=5\times5$. Pour $n=5$, $35=5\times7$.`],
        [T`\forall x\in\mathbb{R},\ |x+1|=|x|+1`, [[T`$x=-1$`, true], [T`$x=-4$`, true], [T`$x=0$`, false, T`$1=1$ : l'égalité est vraie.`], [T`$x=2$`, false, T`$3=3$ : l'égalité est vraie.`], [T`$x=\frac12$`, false, T`$\frac32=\frac32$ : l'égalité est vraie.`]], T`L'égalité est fausse dès que $x<0$.`],
        [T`\forall(a,b)\in\mathbb{R}^2,\ (a^2=b^2\Rightarrow a=b)`, [[T`$a=1$ et $b=-1$`, true], [T`$a=-3$ et $b=3$`, true], [T`$a=2$ et $b=2$`, false, T`Ici, $a=b$ : l'implication est vraie.`], [T`$a=1$ et $b=2$`, false, T`$a^2\neq b^2$ : l'hypothèse n'est pas vérifiée.`], [T`$a=0$ et $b=0$`, false, T`Ici, $a=b$ : l'implication est vraie.`]], T`Il faut $a^2=b^2$ et $a\neq b$ : deux nombres opposés, non nuls.`]
      ]);
      return plusieurs(r, T`La phrase $${L[0]}$ est fausse. Coche tous les contre-exemples.`, L[1], T`${L[2]} Un contre-exemple vérifie l'hypothèse, mais pas la conclusion.`, ["Que doit vérifier un contre-exemple ? Teste chaque valeur."]);
    } },
    { niv: 1, nom: "Dans quel sens va la flèche ?", gen(r) {
      const L = r.choix([
        [T`$x>3$`, T`$x>1$`, 0, T`Tout réel supérieur à $3$ est supérieur à $1$. Mais $2>1$ et $2\leqslant3$.`], [T`$x^2=9$`, T`$x=3$`, 1, T`Si $x=3$, $x^2=9$. Mais $(-3)^2=9$ aussi.`], [T`$x^2=0$`, T`$x=0$`, 2, T`Seul $0$ a un carré nul.`], [T`$x(x-1)=0$`, T`$x=1$`, 1, T`Si $x=1$, le produit est nul. Mais $x=0$ convient aussi.`], [T`$|x|\leqslant1$`, T`$x^2\leqslant1$`, 2, T`$|x|$ et $1$ sont positifs, donc rangés comme leurs carrés.`], [T`$x>0$`, T`$x^2>0$`, 0, T`Si $x>0$, $x^2>0$. Mais $(-1)^2>0$ aussi.`], [T`$x\geqslant0$`, T`$x\leqslant5$`, 3, T`$6\geqslant0$ mais $6>5$. Et $-1\leqslant5$ mais $-1<0$.`], [T`$e^x>1$`, T`$x>0$`, 2, T`L'exponentielle est strictement croissante et $e^0=1$.`], [T`$\sin x=0$`, T`$x=0$`, 1, T`$\sin0=0$. Mais $\sin\pi=0$ aussi.`], [T`$x<-1$`, T`$x^2>1$`, 0, T`Si $x<-1$, $x^2>1$. Mais $2^2>1$ aussi.`], [T`$x^2>4$`, T`$x>-1$`, 3, T`$(-3)^2>4$ mais $-3\leqslant-1$. Et $0>-1$ mais $0^2\leqslant4$.`]
      ]), C = [T`$P\Rightarrow Q$ seulement`, T`$Q\Rightarrow P$ seulement`, T`$P\Leftrightarrow Q$`, "Aucune des deux implications"];
      return choixMultiple(r, T`Soit $x$ un réel. $P$ : « ${L[0]} ». $Q$ : « ${L[1]} ». Qu'est-ce qui est vrai pour tout $x$ ?`, C[L[2]], C.map((c, i) => [c, i]).filter(([, i]) => i !== L[2]).map(([c, i]) => [c, i === 3 ? T`Un des deux sens est vrai. Lequel ?` : L[2] === 3 ? T`Cherche un réel qui vérifie l'une des deux conditions sans vérifier l'autre.` : i === 2 ? "Un des deux sens a un contre-exemple. Lequel ?" : L[2] === 2 ? "L'autre sens est vrai aussi." : T`Tu as inversé le sens. Si $P$ est vraie, $Q$ l'est-elle toujours ?`]), T`${L[3]} Réponse : ${C[L[2]].charAt(0).toLowerCase() + C[L[2]].slice(1)}.`, [T`Quels sont les réels qui vérifient $P$ ? Et ceux qui vérifient $Q$ ? L'un des ensembles est-il contenu dans l'autre ?`]);
    } },
    { niv: 1, nom: "Trouver la contraposée", gen(r) {
      const L = r.choix([
        [T`si $n^2$ est impair, alors $n$ est impair`, T`Si $n$ est pair, alors $n^2$ est pair.`, T`Si $n$ est impair, alors $n^2$ est impair.`, T`Si $n^2$ est pair, alors $n$ est pair.`],
        [T`si $xy=0$, alors $x=0$ ou $y=0$`, T`Si $x\neq0$ et $y\neq0$, alors $xy\neq0$.`, T`Si $x=0$ ou $y=0$, alors $xy=0$.`, T`Si $xy\neq0$, alors $x\neq0$ et $y\neq0$.`],
        [T`si $x>2$, alors $x^2>4$`, T`Si $x^2\leqslant4$, alors $x\leqslant2$.`, T`Si $x^2>4$, alors $x>2$.`, T`Si $x\leqslant2$, alors $x^2\leqslant4$.`],
        [T`si $a+b>10$, alors $a>5$ ou $b>5$`, T`Si $a\leqslant5$ et $b\leqslant5$, alors $a+b\leqslant10$.`, T`Si $a>5$ ou $b>5$, alors $a+b>10$.`, T`Si $a+b\leqslant10$, alors $a\leqslant5$ et $b\leqslant5$.`],
        [T`si $x$ est irrationnel, alors $x+1$ est irrationnel`, T`Si $x+1$ est rationnel, alors $x$ est rationnel.`, T`Si $x+1$ est irrationnel, alors $x$ est irrationnel.`, T`Si $x$ est rationnel, alors $x+1$ est rationnel.`]
      ]);
      return choixMultiple(r, T`Quelle est la contraposée de « ${L[0]} » ?`, L[1], [[L[2], "C'est la réciproque : on a échangé les deux parties sans les nier."], [L[3], "On a nié les deux parties sans les échanger : c'est la contraposée de la réciproque."]], T`« Si $P$, alors $Q$ » devient « si non $Q$, alors non $P$ » : on échange et on nie. On obtient : « ${L[1]} »`, ["Quelle est la négation de la conclusion ? Où va-t-elle se placer ?"]);
    } },
    { niv: 2, nom: "Quel ordre pour les quantificateurs ?", gen(r) {
      const A = T`$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R}$`, B = T`$\exists y\in\mathbb{R},\ \forall x\in\mathbb{R}$`, C = [T`Les deux : ${A} et ${B}`, T`Seulement ${A}`, T`Seulement ${B}`, "Aucun des deux"];
      const L = r.choix([[T`x+y=0`, 1, T`Pour chaque $x$, $y=-x$ convient. Mais aucun $y$ ne convient à tous les $x$ à la fois.`], [T`xy=0`, 0, T`$y=0$ convient à tous les $x$ : la phrase la plus forte est vraie, donc l'autre aussi.`], [T`y>x^2`, 1, T`Pour chaque $x$, $y=x^2+1$ convient. Mais aucun $y$ ne dépasse tous les carrés.`], [T`y\leqslant x^2`, 0, T`$y=0$ convient à tous les $x$, car un carré est positif ou nul.`], [T`xy=1`, 3, T`Pour $x=0$, aucun $y$ ne convient. Les deux phrases sont fausses.`], [T`x+y=x`, 0, T`$y=0$ convient à tous les $x$.`], [T`y^3=x`, 1, T`Tout réel a une racine cubique, mais elle change avec $x$.`], [T`y^2=x`, 3, T`Pour $x=-1$, aucun $y$ ne convient. Les deux phrases sont fausses.`]]);
      return choixMultiple(r, T`Quel début donne une phrase vraie, si l'on termine par $${L[0]}$ ?`, C[L[1]], C.map((c, i) => [c, i]).filter(([, i]) => i !== L[1] && i !== 2).map(([c, i]) => [c, i === 3 ? T`Prends $x$ quelconque : peux-tu trouver un $y$ ?` : L[1] === 3 ? T`Essaie avec $x=0$ et avec $x=-1$ : trouves-tu toujours un $y$ ?` : i === 0 ? T`Peux-tu annoncer $y$ avant de connaître $x$ ?` : T`Un même $y$ convient-il à tous les $x$ ?`]), L[2], [T`Dans chaque phrase, qui est choisi en premier ? $y$ peut-il dépendre de $x$ ?`]);
    } },
    { niv: 2, nom: "De quoi dépend le résultat ?", gen(r) {
      const L = r.choix([
        [T`\sum_{k=1}^{n}kx^k`, ["n", "x"], ["k"], T`$k$ est muette : elle prend toutes les valeurs de $1$ à $n$.`],
        [T`\int_0^xe^{-t}\,\mathrm{d}t`, ["x"], ["t"], T`$t$ est muette : elle parcourt l'intervalle. Le résultat est $1-e^{-x}$.`],
        [T`\int_a^bnx^{n-1}\,\mathrm{d}x`, ["a", "b", "n"], ["x"], T`$x$ est muette. Le résultat est $b^n-a^n$.`],
        [T`\lim_{h\to0}\frac{f(x+h)-f(x)}{h}`, ["f", "x"], ["h"], T`$h$ est muette : elle tend vers $0$. Le résultat est $f'(x)$.`],
        [T`\sum_{i=1}^{p}(a_i+m)`, ["p", "m"], ["i"], T`$i$ est muette. Les nombres $a_1,\ldots,a_p$ sont fixés, et le résultat est $a_1+\cdots+a_p+pm$.`]
      ]), N = { f: T`de la fonction $f$` }, t = v => N[v] || T`de $${v}$`;
      return plusieurs(r, T`De quoi dépend le résultat de $${L[0]}$ ? Coche toutes les bonnes réponses.`, [...L[1].map(v => [t(v), true]), ...L[2].map(v => [t(v), false, T`Peut-on remplacer $${v}$ par une autre lettre sans changer le résultat ?`])], L[3], ["Quelles lettres pourrait-on renommer sans rien changer ?"]);
    } },
    { niv: 2, nom: "Décrire un ensemble", gen(r) {
      const a = r.ent(2, 5), I = (x, y, o, f) => `$${o ? "]" : "["}${x}\\,;\\,${y}${f ? "[" : "]"}$`, inf = T`+\infty`, L = r.choix([
        [T`\{x\in\mathbb{R}\ \text{tels que}\ x^2\leqslant${a * a}\}`, I(-a, a, 0, 0), [[I(0, a, 0, 0), "Les réels négatifs ont aussi un carré."], [T`$]-\infty\,;\,${a}]$`, T`Teste $x=-${a + 5}$.`]], T`$x^2\leqslant${a * a}$ équivaut à $|x|\leqslant${a}$.`],
        [T`\{x^2\,,\ x\in[-${a}\,;\,1]\}`, I(0, a * a, 0, 0), [[I(1, a * a, 0, 0), T`$x$ peut valoir $0$.`], [I(-a * a, 1, 0, 0), "Un carré n'est jamais négatif."]], T`Quand $x$ va de $-${a}$ à $1$, $x^2$ descend de $${a * a}$ à $0$, puis remonte à $1$.`],
        [T`\{x\in\mathbb{R}\ \text{tels que}\ \exists y\in\mathbb{R},\ x=y^2+${a}\}`, T`$[${a}\,;\,${inf}[$`, [[T`$]${a}\,;\,${inf}[$`, T`Avec $y=0$, on obtient $x=${a}$.`], [T`$\mathbb{R}$`, T`$y^2+${a}$ peut-il être négatif ?`]], T`$y^2$ prend toutes les valeurs positives ou nulles, donc $y^2+${a}$ prend toutes les valeurs à partir de $${a}$.`],
        [T`\{x\in\mathbb{R}\ \text{tels que}\ \forall n\in\mathbb{N}^*,\ x\leqslant\frac1n\}`, T`$]-\infty\,;\,0]$`, [[T`$]-\infty\,;\,1]$`, T`$x$ doit être inférieur à tous les $\frac1n$, pas seulement au premier.`], [T`$]-\infty\,;\,0[$`, T`$0\leqslant\frac1n$ est-il vrai pour tout $n$ ?`]], T`Si $x>0$, on trouve $n$ tel que $\frac1n<x$. Si $x\leqslant0$, $x\leqslant\frac1n$ pour tout $n$.`],
        [T`]-\infty\,;\,${a}]\cap\,]-${a}\,;\,${inf}[`, I(-a, a, 1, 0), [[I(-a, a, 0, 0), T`$-${a}$ est-il dans le second intervalle ?`], [T`$\mathbb{R}$`, "C'est la réunion, pas l'intersection."]], T`On garde les réels qui sont dans les deux intervalles : $-${a}<x\leqslant${a}$.`]
      ]);
      return choixMultiple(r, T`Quel est cet ensemble : $${L[0]}$ ?`, L[1], L[2], T`${L[3]} L'ensemble est ${L[1]}.`, ["Quels réels vérifient la condition ? Teste quelques valeurs, puis les bornes."]);
    } },
    { niv: 2, nom: "Repérer la faute de logique", gen(r) {
      const F = ["On a prouvé la réciproque.", "Un exemple ne prouve pas « pour tout ».", "On a divisé par un nombre qui peut être nul.", "Le raisonnement est correct."];
      const L = r.choix([
        [T`Montrons que, pour tout réel $x$, si $x^2>1$, alors $x>1$. Si $x>1$, alors $x^2>1$. C'est démontré.`, 0, T`On a montré « si $x>1$, alors $x^2>1$ ». L'énoncé de départ est faux, avec $x=-2$.`],
        [T`Montrons que $n^2-n+11$ est premier pour tout entier $n$. Pour $n=1,2,3,4,5$, on trouve $11,13,17,23,31$, tous premiers. C'est démontré.`, 1, T`Cinq exemples ne suffisent pas. Pour $n=11$, $n^2-n+11=11^2$ n'est pas premier.`],
        [T`Montrons que, si $x^2=5x$, alors $x=5$. On divise par $x$ : on obtient $x=5$.`, 2, T`$x=0$ vérifie $x^2=5x$. On n'a pas le droit de diviser par $x$ sans exclure ce cas.`],
        [T`Montrons que, si $n^2$ est impair, alors $n$ est impair. Si $n$ est pair, $n=2k$ et $n^2=2(2k^2)$ est pair. C'est démontré.`, 3, T`C'est un raisonnement par contraposée : il est correct.`],
        [T`Montrons que tout entier divisible par $6$ est divisible par $3$. Soit $n$ divisible par $3$ : par exemple $n=12$, qui est divisible par $6$. C'est démontré.`, 0, T`On est parti de la conclusion, « divisible par $3$ ». Et un seul exemple ne suffirait pas non plus.`],
        [T`Montrons qu'il existe un réel $x$ tel que $x^3=x+6$. Pour $x=2$, $x^3=8$ et $x+6=8$. C'est démontré.`, 3, T`Pour démontrer « il existe », un exemple suffit.`],
        [T`Montrons que, si $ab=ac$, alors $b=c$. On simplifie par $a$. C'est démontré.`, 2, T`Avec $a=0$, $b=1$ et $c=2$, on a $ab=ac$ et $b\neq c$.`]
      ]);
      return choixMultiple(r, T`Que penser de ce raisonnement ? <span class="affirmation">« ${L[0]} »</span>`, F[L[1]], F.filter((_, i) => i !== L[1]).map(f => [f, L[1] === 3 ? "Vérifie chaque étape : elle est justifiée." : f === F[3] ? "Cherche un cas où la conclusion est fausse, ou regarde d'où l'on part." : "Relis : quelle est l'hypothèse, quelle est la conclusion ?"]), L[2], ["D'où part-on ? Où veut-on arriver ? Chaque opération est-elle permise ?"]);
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`$\exists x\in\mathbb{R},\ x^2=-1$.`, false, T`Le carré d'un réel est positif ou nul.`],
      [T`$\forall x\in\mathbb{R},\ \exists n\in\mathbb{N},\ n\geqslant x$.`, true, T`Tout réel est dépassé par un entier assez grand.`],
      [T`$\exists n\in\mathbb{N},\ \forall x\in\mathbb{R},\ n\geqslant x$.`, false, T`Aucun entier ne dépasse tous les réels : prends $x=n+1$.`],
      [T`La négation de “tous les élèves ont fini” est “aucun élève n'a fini”.`, false, "C'est “au moins un élève n'a pas fini”."],
      [T`$\{1\}\in\{1,2\}$.`, false, T`$1\in\{1,2\}$ et $\{1\}\subset\{1,2\}$. L'ensemble $\{1\}$ n'est pas un élément de $\{1,2\}$.`],
      [T`Si $P\Rightarrow Q$ est vraie, alors $Q\Rightarrow P$ est vraie.`, false, T`$x=2\Rightarrow x^2=4$ est vraie, mais $x^2=4\Rightarrow x=2$ est fausse.`],
      [T`Si $A\subset B$, alors $A\cap B=A$.`, true, T`Les éléments communs à $A$ et $B$ sont exactement ceux de $A$.`],
      [T`En maths, dans une phrase “$P$ ou $Q$”, les deux conditions ne peuvent pas être vraies à la fois.`, false, T`“$P$ ou $Q$” est vraie aussi quand $P$ et $Q$ sont vraies toutes les deux.`]
    ], DIT_ETE) }
  ],
  rediger: [
    { id: "trois-coffres", titre: "Trois coffres et une clé", minutes: 20,
      enonce: T`Une clé est cachée dans un seul de ces trois coffres. Sur le coffre $A$, on lit : « La clé est ici ». Sur le coffre $B$ : « La clé n'est pas ici ». Sur le coffre $C$ : « La clé n'est pas dans le coffre $A$ ».<br>1. On sait qu'une seule des trois phrases est vraie. Où est la clé ? Rédiger un raisonnement qui examine tous les cas.<br>2. Quelles sont les deux phrases qui sont toujours la négation l'une de l'autre ? En déduire une solution plus courte.<br>3. On sait maintenant qu'une seule des trois phrases est fausse. Peut-on trouver la clé ?`,
      indices: [T`Question 1 : quelle est la valeur de chaque phrase si la clé est dans $A$ ? Un tableau aide.`, T`Question 2 : entre deux phrases contraires, combien sont vraies ?`, T`Question 3 : dans combien de cas du tableau y a-t-il exactement une phrase fausse ?`],
      corrige: [
        T`<strong>1.</strong> Si la clé est dans $A$ : la phrase $A$ est vraie, la phrase $B$ aussi. Il y a deux phrases vraies : impossible. Si la clé est dans $C$ : les phrases $B$ et $C$ sont vraies. Impossible aussi. Si la clé est dans $B$ : $A$ et $B$ sont fausses, $C$ est vraie. Une seule phrase est vraie. La clé est donc dans le coffre $B$.`,
        T`<strong>2.</strong> Les phrases $A$ et $C$ sont contraires : exactement l'une des deux est vraie. Comme il n'y a qu'une phrase vraie en tout, la phrase $B$ est fausse. La clé est donc dans le coffre $B$. On vérifie que c'est possible : $A$ est alors fausse et $C$ vraie.`,
        T`<strong>3.</strong> Exactement une phrase est fausse quand la clé est dans $A$ ($C$ est fausse) et quand elle est dans $C$ ($A$ est fausse). Les deux cas sont possibles : on sait seulement que la clé n'est pas dans $B$.`
      ],
      bareme: [[4, "Question 1 : j'examine les trois cas et je conclus."], [3, T`Question 2 : j'utilise les phrases contraires, et je vérifie.`], [3, "Question 3 : je montre que deux cas restent possibles."]] },
    { id: "paire-croissante", titre: "Paire, croissante : écrire, nier, combiner", minutes: 25,
      enonce: T`Soit $f$ une fonction de $\mathbb{R}$ dans $\mathbb{R}$.<br>1. Écrire avec des symboles : « $f$ est paire » et « $f$ est croissante sur $\mathbb{R}$ ».<br>2. Écrire la négation de chacune. Montrer que $x\mapsto x^2$ n'est pas croissante sur $\mathbb{R}$, et que $x\mapsto x^2+x$ n'est pas paire.<br>3. Montrer que, si $f$ est à la fois paire et croissante sur $\mathbb{R}$, alors $f$ est constante.<br>4. Que peut-on dire d'une fonction paire et <strong>strictement</strong> croissante sur $\mathbb{R}$ ?`,
      indices: [T`Question 1 : pour la croissance, combien de réels faut-il choisir ?`, T`Question 2 : que devient $\forall$ dans une négation ? Quelle est la négation de « si $P$, alors $Q$ » ?`, T`Question 3 : soit $x\geqslant0$. Compare $f(-x)$, $f(0)$ et $f(x)$.`],
      corrige: [
        T`<strong>1.</strong> $f$ est paire : $\forall x\in\mathbb{R},\ f(-x)=f(x)$. $f$ est croissante : $\forall(x,y)\in\mathbb{R}^2,\ (x\leqslant y\Rightarrow f(x)\leqslant f(y))$.`,
        T`<strong>2.</strong> $f$ n'est pas paire : $\exists x\in\mathbb{R},\ f(-x)\neq f(x)$. $f$ n'est pas croissante : $\exists(x,y)\in\mathbb{R}^2,\ x\leqslant y$ et $f(x)>f(y)$. Pour $x\mapsto x^2$, on prend $x=-1$ et $y=0$ : $-1\leqslant0$ et $1>0$. Pour $x\mapsto x^2+x$, on prend $x=1$ : $f(1)=2$ et $f(-1)=0$.`,
        T`<strong>3.</strong> Soit $x\geqslant0$. Comme $-x\leqslant0\leqslant x$ et que $f$ est croissante, $f(-x)\leqslant f(0)\leqslant f(x)$. Or $f(-x)=f(x)$, donc les trois nombres sont égaux : $f(x)=f(-x)=f(0)$. C'est vrai pour tout $x\geqslant0$, donc $f$ est constante sur $\mathbb{R}$.`,
        T`<strong>4.</strong> Une fonction strictement croissante est croissante. Si elle était paire, elle serait constante d'après la question 3, ce qui est impossible pour une fonction strictement croissante. Il n'en existe donc pas.`
      ],
      bareme: [[2, "Question 1 : les deux phrases."], [3, "Question 2 : les deux négations et les deux contre-exemples, avec des valeurs précises."], [3, T`Question 3 : j'encadre $f(0)$, et je conclus pour tous les réels.`], [2, "Question 4 : je raisonne par l'absurde."]] }
  ]
},
/* ================================================================== 0.9 */
"ete-redaction": {
  exos: [
    { niv: 1, nom: "Par quelle phrase commencer ?", gen(r) {
      const L = r.choix([
        [T`Montrer que, pour tout réel $x>1$, $\ln x<x$.`, T`Soit $x$ un réel tel que $x>1$.`, [[T`Prenons $x=2$.`, "Un exemple ne prouve pas « pour tout »."], [T`Pour tout $x>1$, on a $\ln x<x$.`, "C'est ce que l'on veut démontrer."], [T`Soit $x$ un réel tel que $\ln x<x$.`, "On suppose déjà la conclusion."]]],
        [T`Montrer que la somme de deux entiers impairs est paire.`, T`Soit $a$ et $b$ deux entiers impairs.`, [[T`Soit $a$ et $b$ deux entiers dont la somme est paire.`, "On suppose déjà la conclusion."], [T`Soit $a$ un entier impair, et $b=a+2$.`, T`$a$ et $b$ doivent être quelconques : ici, $b$ dépend de $a$.`], [T`Prenons $a=3$ et $b=5$.`, "Un exemple ne prouve pas « pour tout »."]]],
        [T`Montrer qu'il n'existe pas d'entier $n$ tel que $n^2=2n+4$.`, T`Supposons, par l'absurde, qu'il existe un entier $n$ tel que $n^2=2n+4$.`, [[T`Soit $n$ un entier. Supposons $n^2\neq2n+4$.`, "On suppose déjà la conclusion."], [T`Prenons $n=1$ : $1\neq6$.`, "Il faudrait essayer tous les entiers."]]],
        [T`Montrer que $f:x\mapsto x^2$ n'est pas croissante sur $\mathbb{R}$.`, T`On a $-2<1$, et pourtant $f(-2)=4>f(1)=1$.`, [[T`Soit $x$ et $y$ deux réels tels que $x<y$.`, "Pour réfuter un « pour tout », de quoi a-t-on besoin ?"], [T`On a $1<2$ et $f(1)<f(2)$.`, "Cet exemple ne contredit rien."]]],
        [T`Montrer que, si $n^2$ est pair, alors $n$ est pair.`, T`On démontre la contraposée. Soit $n$ un entier impair.`, [[T`Soit $n$ un entier pair. Alors $n^2$ est pair.`, "C'est la réciproque."], [T`Soit $n$ un entier tel que $n$ et $n^2$ soient pairs.`, "On suppose déjà la conclusion."]]]
      ]);
      return choixMultiple(r, T`On veut répondre à cette question : <span class="affirmation">${L[0]}</span> Quelle phrase convient pour commencer ?`, L[1], L[2], T`« ${L[1]} » On présente les objets, ou on annonce la méthode, sans jamais supposer ce que l'on veut démontrer.`, ["Que sait-on ? Que veut-on démontrer ? De quoi a-t-on le droit de partir ?"]);
    } },
    { niv: 1, nom: "Donc, car, or, si et seulement si", gen(r) {
      const L = r.choix([
        [T`L'équation $x^2=-1$ n'a pas de solution réelle … un carré est positif ou nul.`, "car", ["donc", "or"], "La seconde partie explique la première : c'est elle qui justifie."],
        [T`$n$ et $n+1$ sont deux entiers qui se suivent … l'un des deux est pair.`, "donc", ["car", "or"], T`La seconde partie est une conséquence de la première.`],
        [T`$x^2=9$ … $x=3$ ou $x=-3$.`, "si et seulement si", ["or", "mais"], T`Les deux phrases disent la même chose, et on peut passer de l'une à l'autre dans les deux sens.`],
        [T`On sait que $x\geqslant5$ … $x^2\geqslant25$.`, "donc", ["car", "or"], T`La seconde inégalité est une conséquence de la première, mais elle ne l'explique pas : $x$ pourrait valoir $-6$.`],
        [T`On peut diviser les deux membres par $x$ … $x$ est strictement positif.`, "car", ["donc", "mais"], T`Le signe de $x$ est la raison qui permet de diviser.`],
        [T`$ab=0$. … $a\neq0$. Donc $b=0$.`, "Or", ["Donc", "Car"], T`« Or » apporte une information nouvelle, que l'on va combiner avec la précédente.`],
        [T`$e^a=e^b$ … $a=b$.`, "si et seulement si", ["or", "mais"], T`L'exponentielle est strictement croissante : les deux égalités sont équivalentes.`]
      ]);
      return choixMultiple(r, T`Quel mot convient le mieux à la place des points ? <span class="affirmation">${L[0]}</span>`, `« ${L[1]} »`, L[2].map(w => [`« ${w} »`, /car/i.test(w) ? "« Car » annonce une raison. La seconde partie est-elle la raison de la première ?" : /or|mais/i.test(w) && !/donc/i.test(w) ? "Ce mot ajoute une information. Est-ce le cas ici ?" : "« Donc » annonce une conséquence. Est-ce le cas ici ?"]), T`${L[3]} On écrit « ${L[1]} ».`, ["La seconde partie est-elle une raison, une conséquence, ou une information nouvelle ?"]);
    } },
    { niv: 1, nom: "Remettre une démonstration dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Montrer que la somme de deux entiers impairs est paire.`, l: [T`Soit $a$ et $b$ deux entiers impairs.`, T`Il existe des entiers $k$ et $m$ tels que $a=2k+1$ et $b=2m+1$.`, T`Alors $a+b=2k+2m+2=2(k+m+1)$.`, T`Comme $k+m+1$ est un entier, $a+b$ est pair.`], x: [[T`Il existe un entier $k$ tel que $a=b=2k+1$.`, T`Avec le même $k$, on aurait $a=b$ : le cas général serait oublié.`]] },
        { e: T`Montrer que, pour tous réels $a$ et $b$, $ab\leqslant\frac{a^2+b^2}{2}$.`, l: [T`Soit $a$ et $b$ deux réels.`, T`Un carré est positif ou nul, donc $(a-b)^2\geqslant0$.`, T`En développant, $a^2-2ab+b^2\geqslant0$.`, T`Donc $2ab\leqslant a^2+b^2$.`, T`En divisant par $2>0$, $ab\leqslant\frac{a^2+b^2}{2}$.`], x: [[T`On sait que $ab\leqslant\frac{a^2+b^2}{2}$.`, "C'est ce que l'on veut démontrer."]] },
        { e: T`Soit $x$ un réel tel que $0\leqslant x\leqslant\frac1n$ pour tout entier $n\geqslant1$. Montrer que $x=0$.`, l: [T`Supposons, par l'absurde, que $x\neq0$. Alors $x>0$.`, T`Soit $n$ un entier strictement plus grand que $\frac1x$.`, T`Comme $n>\frac1x>0$, on a $\frac1n<x$.`, T`Cela contredit l'hypothèse $x\leqslant\frac1n$.`, T`Donc $x=0$.`], x: [[T`Quand $n=0$, on obtient $x=0$.`, T`$\frac1n$ n'existe pas pour $n=0$.`]] },
        { e: T`Montrer que $f:x\mapsto x^3+x$ ne prend jamais deux fois la même valeur.`, l: [T`La fonction $f$ est dérivable sur $\mathbb{R}$, et $f'(x)=3x^2+1$ pour tout réel $x$.`, T`Cette dérivée est strictement positive, donc $f$ est strictement croissante sur $\mathbb{R}$.`, T`Soit $a$ et $b$ deux réels tels que $a<b$. D'après ce qui précède, $f(a)<f(b)$.`, T`Donc $f(a)\neq f(b)$ : $f$ ne prend pas deux fois la même valeur.`], x: [[T`On a $f(0)=0$ et $f(1)=2$, donc $f$ est croissante.`, "Deux valeurs ne suffisent pas pour connaître les variations."]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Quelle phrase présente les objets, ou annonce la méthode ?", "Quelle phrase conclut ?"]);
    } },
    { niv: 1, nom: T`Écrire $P(n+1)$`, gen(r) {
      const a = r.ent(3, 7), q = r.ent(2, 4), L = r.choix([
        [T`${a}^n-1\text{ est un multiple de }${a - 1}`, T`${a}^{n+1}-1\text{ est un multiple de }${a - 1}`, T`${a}^n\text{ est un multiple de }${a - 1}`, T`${a}^{n+1}-1\text{ est un multiple de }${a}`],
        [T`1+2+\cdots+n=\frac{n(n+1)}{2}`, T`1+2+\cdots+(n+1)=\frac{(n+1)(n+2)}{2}`, T`1+2+\cdots+n=\frac{n(n+1)}{2}+1`, T`1+2+\cdots+(n+1)=\frac{(n+1)(n+1)}{2}`],
        [T`u_n=${q}^n+1`, T`u_{n+1}=${q}^{n+1}+1`, T`u_{n+1}=${q}^n+2`, T`u_n+1=${q}^n+2`],
        [T`2^n\geqslant n+1`, T`2^{n+1}\geqslant n+2`, T`2^n+1\geqslant n+2`, T`2^{n+1}\geqslant n+1`],
        [T`0\leqslant u_n\leqslant${a}`, T`0\leqslant u_{n+1}\leqslant${a}`, T`1\leqslant u_n+1\leqslant${a + 1}`, T`0\leqslant u_{n+1}\leqslant${a + 1}`]
      ]);
      return choixMultiple(r, T`On note $P(n)$ : « $${L[0]}$ ». Quelle est la propriété $P(n+1)$ ?`, `« $${L[1]}$ »`, [[`« $${L[2]}$ »`, T`On remplace $n$ par $n+1$, on n'ajoute pas $1$ à l'égalité ou à l'inégalité.`], [`« $${L[3]}$ »`, T`As-tu remplacé $n$ par $n+1$ partout où il apparaît, et seulement là ?`]], T`On remplace chaque $n$ par $n+1$ : « $${L[1]}$ ».`, [T`Où la lettre $n$ apparaît-elle ?`]);
    } },
    { niv: 2, nom: "Corriger une copie", gen(r) {
      const L = r.choix([
        [T`Montrer que $2^n>n$ pour tout $n\in\mathbb{N}$.`, [T`On note $P(n)$ : « $2^n>n$ ». $2^0=1>0$, donc $P(0)$ est vraie.`, T`Supposons $P(n)$ vraie pour tout $n\in\mathbb{N}$.`, T`Alors $2^{n+1}=2\times2^n\geqslant2(n+1)$, car $2^n\geqslant n+1$.`, T`Or $2(n+1)>n+1$, donc $P(n+1)$ est vraie.`], 1, T`Il faut écrire « Soit $n\in\mathbb{N}$ tel que $P(n)$ soit vraie ». Ici, on suppose tout ce que l'on veut démontrer.`],
        [T`Montrer que, pour tout réel $x>0$, $x+\frac1x\geqslant2$.`, [T`Soit $x>0$.`, T`On a $x+\frac1x\geqslant2$, donc $x^2+1\geqslant2x$.`, T`Donc $(x-1)^2\geqslant0$.`, T`C'est vrai, donc l'inégalité est démontrée.`], 1, T`On part de la conclusion avec « on a ». Il faut partir de $(x-1)^2\geqslant0$ et remonter, en divisant par $x>0$, ou écrire des équivalences.`],
        [T`Montrer que le produit de deux entiers pairs est un multiple de $4$.`, [T`Soit $a$ et $b$ deux entiers pairs.`, T`Il existe un entier $k$ tel que $a=2k$ et $b=2k$.`, T`Alors $ab=4k^2$.`, T`Donc $ab$ est un multiple de $4$.`], 1, T`Avec le même $k$, on a supposé $a=b$. Il faut deux lettres : $a=2k$ et $b=2m$.`],
        [T`Résoudre $\sqrt{x+2}=x$.`, [T`Soit $x$ une solution. En élevant au carré, $x+2=x^2$.`, T`Donc $x^2-x-2=0$, soit $(x-2)(x+1)=0$.`, T`Donc $x=2$ ou $x=-1$.`, T`Les solutions sont $2$ et $-1$.`], 3, T`Il manque la vérification. Pour $x=-1$ : $\sqrt1=1\neq-1$. La seule solution est $2$.`],
        [T`Soit $f(x)=\frac{1}{x-1}$. Étudier les variations de $f$.`, [T`$f$ est définie pour $x\neq1$.`, T`Pour $x\neq1$, $f'(x)=-\frac{1}{(x-1)^2}$.`, T`Cette dérivée est strictement négative.`, T`Donc $f$ est décroissante sur l'ensemble des réels différents de $1$.`], 3, T`Cet ensemble n'est pas un intervalle. $f$ est décroissante sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$, mais $f(0)=-1<f(2)=1$.`],
        [T`Montrer que $u_n=\frac{n}{n+1}$ converge vers $1$.`, [T`Soit $n\geqslant1$. On met $n$ en facteur : $u_n=\frac{1}{1+\frac1n}$.`, T`$\frac1n\to0$ quand $n\to+\infty$.`, T`Donc $1+\frac1n=1$.`, T`Donc $u_n\to1$.`], 2, T`$1+\frac1n$ n'est jamais égal à $1$ : il tend vers $1$. On écrit $1+\frac1n\to1$.`]
      ]);
      return { enonce: T`Un élève répond à la question « ${L[0]} » Quelle est la première ligne à corriger ?`, attendu: { type: "qcm", choix: L[1].map((t, i) => `${i + 1}. ${t}`), valeur: L[2], erreurs: L[1].map((_, i) => i === L[2] ? null : er(i, i < L[2] ? "Cette ligne est correcte. Regarde plus loin." : "Il y a un défaut avant.")).filter(Boolean) }, indices: ["À chaque ligne : les lettres sont-elles présentées ? De quoi se sert-on ? En a-t-on le droit ?"], correction: `Ligne ${L[2] + 1}. ${L[3]}` };
    } },
    { niv: 2, nom: "Quel raisonnement choisir ?", gen(r) {
      const M = ["Une récurrence", "Un raisonnement par l'absurde", "Une contraposée", "Un contre-exemple", "Une étude de fonction"];
      const L = r.choix([
        [T`Montrer que $u_n\leqslant3$ pour tout $n$, sachant que $u_0=1$ et $u_{n+1}=\sqrt{2u_n+3}$.`, 0, [1, 3, 4], T`Chaque terme dépend du précédent : l'hérédité est toute prête.`],
        [T`Montrer que $e^x\geqslant ex$ pour tout réel $x$.`, 4, [0, 3, 2], T`$x$ est un réel, pas un entier : la récurrence est exclue. On étudie $x\mapsto e^x-ex$, dont le minimum est $0$, en $1$.`],
        [T`Montrer que l'équation $x^2=3$ n'a pas de solution dans l'ensemble des rationnels.`, 1, [0, 4, 3], T`On veut montrer qu'un objet n'existe pas : on suppose qu'il existe, sous forme de fraction irréductible, et on cherche une contradiction.`],
        [T`Montrer que l'affirmation « toute suite croissante tend vers $+\infty$ » est fausse.`, 3, [0, 1, 2], T`Une seule suite suffit, par exemple $u_n=1-\frac{1}{n+1}$.`],
        [T`Soit $n$ un entier. Montrer que, si $n^2-1$ n'est pas divisible par $8$, alors $n$ est pair.`, 2, [0, 3, 4], T`Deux négations se cachent dans l'énoncé. La contraposée est directe : si $n$ est impair, alors $n^2-1$ est divisible par $8$.`],
        [T`Montrer que $10^n-1$ est divisible par $9$ pour tout $n\in\mathbb{N}$.`, 0, [3, 4, 2], T`$10^{n+1}-1=10(10^n-1)+9$ : on passe facilement d'un rang au suivant.`],
        [T`Montrer que l'affirmation « pour tous réels $a$ et $b$, $\sqrt{a^2+b^2}=a+b$ » est fausse.`, 3, [0, 2, 4], T`$a=b=1$ suffit : $\sqrt2\neq2$.`],
        [T`Montrer que $\ln(1+x)\leqslant x$ pour tout réel $x\geqslant0$.`, 4, [0, 1, 3], T`On étudie la différence $x\mapsto x-\ln(1+x)$ sur $[0\,;\,+\infty[$.`]
      ]);
      return choixMultiple(r, T`Quel outil est le mieux adapté ? <span class="affirmation">${L[0]}</span>`, M[L[1]], L[2].map(i => [M[i], i === 0 ? "Une récurrence demande une propriété qui dépend d'un entier, et un passage simple d'un rang au suivant." : i === 3 ? "Un contre-exemple sert à montrer qu'une affirmation « pour tout » est fausse." : i === 4 ? "Où est la fonction d'une variable réelle à étudier ?" : i === 1 ? "On peut toujours essayer, mais un chemin plus direct existe ici." : "Où sont l'hypothèse et la conclusion que l'on pourrait nier ?"]), L[3], ["De quoi parle l'énoncé : d'un entier, d'un réel, d'une impossibilité, d'une affirmation fausse ?"]);
    } },
    { niv: 2, nom: "Une récurrence à remettre dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Montrer que $4^n-1$ est un multiple de $3$ pour tout $n\in\mathbb{N}$.`, l: [T`On note $P(n)$ : « $4^n-1$ est un multiple de $3$ ».`, T`$4^0-1=0$ est un multiple de $3$, donc $P(0)$ est vraie.`, T`Soit $n\in\mathbb{N}$ tel que $P(n)$ soit vraie.`, T`On écrit $4^{n+1}-1=4(4^n-1)+3$.`, T`C'est la somme de deux multiples de $3$, donc $P(n+1)$ est vraie.`, T`Par récurrence, $P(n)$ est vraie pour tout $n\in\mathbb{N}$.`], x: [[T`Supposons $P(n)$ vraie pour tout $n\in\mathbb{N}$.`, "On supposerait ce que l'on veut démontrer."]] },
        { e: T`Soit $u_0=5$ et $u_{n+1}=\frac{u_n}{2}+1$. Montrer que $u_n\geqslant2$ pour tout $n\in\mathbb{N}$.`, l: [T`On note $P(n)$ : « $u_n\geqslant2$ ».`, T`$u_0=5\geqslant2$, donc $P(0)$ est vraie.`, T`Soit $n\in\mathbb{N}$ tel que $P(n)$ soit vraie.`, T`Alors $\frac{u_n}{2}\geqslant1$.`, T`Donc $u_{n+1}=\frac{u_n}{2}+1\geqslant2$ : $P(n+1)$ est vraie.`, T`Par récurrence, $P(n)$ est vraie pour tout $n\in\mathbb{N}$.`], x: [[T`On a $u_1=\frac72\geqslant2$ et $u_2=\frac{11}{4}\geqslant2$, donc $P(n)$ est toujours vraie.`, "Quelques termes ne prouvent pas « pour tout »."]] },
        { e: T`Montrer que $1+3+5+\cdots+(2n-1)=n^2$ pour tout $n\geqslant1$.`, l: [T`On note $P(n)$ : « $1+3+\cdots+(2n-1)=n^2$ ».`, T`$1=1^2$, donc $P(1)$ est vraie.`, T`Soit $n\geqslant1$ tel que $P(n)$ soit vraie.`, T`On ajoute $2n+1$ : $1+3+\cdots+(2n-1)+(2n+1)=n^2+2n+1$.`, T`Or $n^2+2n+1=(n+1)^2$, donc $P(n+1)$ est vraie.`, T`Par récurrence, $P(n)$ est vraie pour tout $n\geqslant1$.`], x: [[T`On ajoute $1$ : $1+3+\cdots+(2n-1)+1=n^2+1$.`, T`Au rang $n+1$, le nouveau terme est $2(n+1)-1=2n+1$.`]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Quels sont les quatre temps d'une récurrence ?", "Où l'hypothèse de récurrence est-elle utilisée ?"]);
    } },
    { niv: 2, nom: "Quelle hypothèse manque ?", gen(r) {
      const L = r.choix([
        [T`« Si $a<b$, alors $a^2<b^2$. »`, T`$a$ et $b$ sont positifs.`, [[T`$a$ et $b$ sont des entiers.`, T`$-3<2$ et ce sont des entiers.`], [T`$a$ et $b$ sont différents de $0$.`, T`$-3<2$, et aucun n'est nul.`]], T`Pour $0\leqslant a<b$, $b^2-a^2=(b-a)(b+a)>0$.`],
        [T`« Si $a<b$, alors $\frac1a>\frac1b$. »`, T`$a$ et $b$ sont non nuls et de même signe.`, [[T`$a$ et $b$ sont non nuls.`, T`$-1<1$, mais $\frac{1}{-1}<\frac11$.`], [T`$a$ et $b$ sont supérieurs ou égaux à $0$.`, T`Que vaut $\frac1a$ si $a=0$ ?`]], T`$\frac1a-\frac1b=\frac{b-a}{ab}$, qui est positif quand $ab>0$.`],
        [T`« Si $f'=0$ sur $D$, alors $f$ est constante sur $D$. »`, T`$D$ est un intervalle.`, [[T`$f$ est positive sur $D$.`, T`On peut prendre $f=1$ sur $[0\,;\,1]$ et $f=2$ sur $[3\,;\,4]$.`], [T`$D$ contient $0$.`, T`On peut prendre $f=1$ sur $[0\,;\,1]$ et $f=2$ sur $[3\,;\,4]$.`]], T`Sur deux intervalles séparés, $f$ peut prendre deux valeurs constantes différentes.`],
        [T`« Si $(u_n)$ est croissante, alors elle converge. »`, T`$(u_n)$ est majorée.`, [[T`$(u_n)$ est positive.`, T`$u_n=n$ est croissante et positive.`], [T`$(u_n)$ est minorée.`, T`Une suite croissante est toujours minorée par son premier terme.`]], T`C'est le théorème de la limite monotone : croissante et majorée.`],
        [T`« Si $f(a)<0<f(b)$, avec $a<b$, alors $f$ s'annule entre $a$ et $b$. »`, T`$f$ est continue sur $[a\,;\,b]$.`, [[T`$f$ est définie sur $[a\,;\,b]$.`, "Une fonction peut sauter d'une valeur à une autre."], [T`$f$ est croissante sur $[a\,;\,b]$.`, "Une fonction croissante peut faire un saut."]], T`C'est le théorème des valeurs intermédiaires.`]
      ]);
      return choixMultiple(r, T`Cette affirmation est fausse telle quelle. Quelle hypothèse faut-il ajouter ? <span class="affirmation">${L[0]}</span>`, L[1], L[2], T`${L[3]} Il manquait : « ${L[1]} »`, ["Cherche un contre-exemple. Quelle hypothèse l'interdirait ?"]);
    } }
  ],
  rediger: [
    { id: "recrire-copie", titre: "Récrire une copie", minutes: 20,
      enonce: T`Voici la copie d'un élève, à la question « Montrer que, pour tous réels positifs $a$ et $b$, $\sqrt{ab}\leqslant\frac{a+b}{2}$ ».<br>« $\sqrt{ab}\leqslant\frac{a+b}{2}\Rightarrow ab\leqslant\frac{(a+b)^2}{4}\Rightarrow4ab\leqslant a^2+2ab+b^2\Rightarrow0\leqslant(a-b)^2$. C'est vrai, donc c'est bon. »<br>1. Relever trois défauts de cette rédaction.<br>2. Utiliser la même méthode pour « démontrer » que $-1=1$. Que montre cet exemple ?<br>3. Récrire la démonstration correctement.<br>4. Dans quel cas y a-t-il égalité ? Le démontrer.`,
      indices: [T`Question 1 : les lettres sont-elles présentées ? Dans quel sens vont les flèches ? Où se sert-on de l'hypothèse ?`, T`Question 2 : que se passe-t-il quand on élève au carré les deux membres de $-1=1$ ?`, T`Question 3 : de quelle inégalité certaine peut-on partir ?`],
      corrige: [
        T`<strong>1.</strong> Les nombres $a$ et $b$ ne sont pas présentés. La copie part de la conclusion : elle montre que, si l'inégalité est vraie, alors $0\leqslant(a-b)^2$, ce que l'on savait déjà. L'hypothèse « positifs » n'est jamais citée. Enfin, « c'est bon » n'est pas une conclusion.`,
        T`<strong>2.</strong> « $-1=1\Rightarrow(-1)^2=1^2\Rightarrow1=1$. C'est vrai. » L'implication est correcte, mais une phrase fausse peut impliquer une phrase vraie. Arriver à une chose vraie ne prouve pas ce dont on est parti.`,
        T`<strong>3.</strong> Soit $a$ et $b$ deux réels positifs. On a $(\sqrt a-\sqrt b)^2\geqslant0$. En développant, $a-2\sqrt a\sqrt b+b\geqslant0$. Comme $a$ et $b$ sont positifs, $\sqrt a\sqrt b=\sqrt{ab}$. Donc $2\sqrt{ab}\leqslant a+b$, et $\sqrt{ab}\leqslant\frac{a+b}{2}$.`,
        T`<strong>4.</strong> Dans ce calcul, il y a égalité si et seulement si $(\sqrt a-\sqrt b)^2=0$, c'est-à-dire $\sqrt a=\sqrt b$, soit $a=b$.`
      ],
      bareme: [[3, "Question 1 : je relève trois défauts différents."], [2, "Question 2 : l'exemple et sa leçon."], [3, "Question 3 : je pars d'un fait certain, je présente les lettres, je cite l'hypothèse."], [2, "Question 4 : je traite l'égalité par équivalence."]] },
    { id: "carres-impairs", titre: T`Quand $n^2-1$ est-il un multiple de $8$ ?`, minutes: 20,
      enonce: T`Soit $n$ un entier naturel.<br>1. Montrer que le produit de deux entiers consécutifs est pair.<br>2. Montrer que, si $n$ est impair, alors $n^2-1$ est un multiple de $8$.<br>3. Énoncer la réciproque. Est-elle vraie ? Le démontrer.<br>4. Résumer les questions 2 et 3 en une seule phrase, avec « si et seulement si ». Peut-on remplacer $8$ par $16$ dans cette phrase ?`,
      indices: [T`Question 1 : que peut-on dire de la parité de deux entiers qui se suivent ?`, T`Question 2 : que donne $n^2-1$ quand $n=2k+1$ ? Où la question 1 sert-elle ?`, T`Question 3 : la contraposée est-elle plus simple ?`],
      corrige: [
        T`<strong>1.</strong> Soit $k$ un entier. L'un des deux nombres $k$ et $k+1$ est pair, donc leur produit $k(k+1)$ est pair.`,
        T`<strong>2.</strong> Supposons $n$ impair : il existe un entier $k$ tel que $n=2k+1$. Alors $n^2-1=4k^2+4k=4k(k+1)$. D'après la question 1, il existe un entier $m$ tel que $k(k+1)=2m$. Donc $n^2-1=8m$ est un multiple de $8$.`,
        T`<strong>3.</strong> Réciproque : si $n^2-1$ est un multiple de $8$, alors $n$ est impair. On démontre la contraposée. Supposons $n$ pair. Alors $n^2$ est pair et $n^2-1$ est impair : ce n'est pas un multiple de $8$. La réciproque est vraie.`,
        T`<strong>4.</strong> $n^2-1$ est un multiple de $8$ si et seulement si $n$ est impair. Avec $16$, la phrase est fausse : pour $n=3$, qui est impair, $n^2-1=8$ n'est pas un multiple de $16$.`
      ],
      bareme: [[1, "Question 1 : j'utilise la parité de deux entiers consécutifs."], [4, T`Question 2 : je présente $k$, je calcule, je cite la question 1.`], [3, "Question 3 : l'énoncé de la réciproque, puis sa démonstration."], [2, "Question 4 : la phrase et le contre-exemple."]] }
  ]
}
};
