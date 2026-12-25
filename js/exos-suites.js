"use strict";
/* Exercices du chapitre 5. Pour chaque fiche :
     exos    : exercices à réponse vérifiée, tirés au hasard. niv 1 = appliquer, niv 2 = chercher.
               gen(r) renvoie { enonce, attendu, indices, correction } (types de réponse : js/moteur.js).
     rediger : exercices à rédiger sur feuille (niveau 3), avec indices, corrigé et barème sur 10 points.
   Les indices posent une question ou nomment un outil : ils ne donnent pas la ligne à écrire. */

const er = (valeur, msg, etat) => ({ valeur, msg, etat });
const NB = (valeur, erreurs = [], extra = {}) => ({ type: "nombre", valeur: String(valeur), forme: "fini", erreurs, ...extra });
const RE = (valeur, erreurs = [], extra = {}) => ({ type: "reel", valeur, erreurs, ...extra });
const LIM = (valeur, erreurs = [], extra = {}) => ({ type: "limite", valeur: String(valeur), erreurs, ...extra });
const FN = (valeur, erreurs = [], extra = {}) => ({ type: "fonction", valeur, erreurs, lettre: "n", points: [1, 2, 3, 4, 5, 6], ...extra });
const CPL = (x, y, erreurs = [], extra = {}) => ({ type: "couple", valeur: `${x};${y}`, erreurs, ...extra });
const poly = (a, b, x = "n") => texPoly({ 1: a, 0: b }, x);
const plus = c => c ? (c < 0 ? "-" : "+") + Math.abs(c) : "";
const coef = (c, suite) => c === 1 ? suite : c === -1 ? "-" + suite : `${c}${suite}`;
const pn = a => a < 0 ? `(${a})` : String(a);
/* Question à choix : la bonne réponse et des propositions fausses [texte, message]. */
function choixMultiple(r, enonce, bonne, fausses, correction, indices) {
  const l = r.melange([[bonne], ...fausses]);
  return {
    enonce, indices, correction,
    attendu: { type: "qcm", choix: l.map(c => c[0]), valeur: l.findIndex(c => c[0] === bonne), erreurs: l.map((c, i) => c[1] ? er(i, c[1]) : null).filter(Boolean) }
  };
}
/* Vrai ou faux : liste d'affirmations [texte, vrai ?, justification]. */
function vraiFaux(r, liste) {
  const [txt, vrai, pourquoi] = r.choix(liste);
  return {
    enonce: `Vrai ou faux ? <span class="affirmation">« ${txt} »</span>`,
    attendu: { type: "qcm", choix: ["Vrai", "Faux"], valeur: vrai ? 0 : 1, erreurs: [er(vrai ? 1 : 0, vrai ? "Essaie de le démontrer : la définition suffit." : "Cherche un contre-exemple avec des suites simples.")] },
    indices: ["Teste l'affirmation sur des suites simples : constantes, alternées, qui tendent vers l'infini."],
    correction: (vrai ? "<strong>Vrai.</strong> " : "<strong>Faux.</strong> ") + pourquoi
  };
}

const EXOS_SUITES = {
/* ================================================================== 5.1 */
"borne-superieure": {
  exos: [
    { niv: 1, nom: "Borne supérieure d'une suite de valeurs", gen(r) {
      const a = r.ent(2, 6), c = r.ent(1, 4), b = r.ent(-5, a * c - 1), d = a * c - b;
      return {
        enonce: T`Soit $X=\left\{\frac{${poly(a, b)}}{n+${c}},\ n\in\mathbb{N}\right\}$. Détermine $\sup X$.`,
        attendu: NB(a, [er(texQ(Q(b, c)), T`C'est la valeur pour $n=0$. Les éléments augmentent-ils ou diminuent-ils avec $n$ ?`)], { prefixe: T`\sup X=` }),
        indices: [T`Peux-tu écrire la fraction sous la forme $${a}-\frac{\ldots}{n+${c}}$ ?`, T`Comment évolue cette expression quand $n$ augmente ?`],
        correction: T`$\frac{${poly(a, b)}}{n+${c}}=${a}-\frac{${d}}{n+${c}}<${a}$ : $${a}$ majore $X$. Pour $\varepsilon>0$, dès que $n>\frac{${d}}{\varepsilon}-${c}$, l'élément de rang $n$ dépasse $${a}-\varepsilon$. Donc $\sup X=${a}$, et cette valeur n'est pas atteinte.`
      };
    } },
    { niv: 1, nom: "Maximum ou pas ?", gen(r) {
      const a = r.ent(-3, 2), b = a + r.ent(1, 4), k = r.choix([4, 9, 16]);
      const [x, oui, dit] = r.choix([
        [T`[${a}\,;\,${b}[`, false, T`$\sup X=${b}$, mais $${b}\notin X$.`],
        [T`]${a}\,;\,${b}]`, true, T`$${b}\in X$ et $${b}$ majore $X$.`],
        [T`\left\{\frac1n,\ n\in\mathbb{N}^*\right\}`, true, T`Le plus grand élément est $1$, obtenu pour $n=1$.`],
        [T`\left\{1-\frac1n,\ n\in\mathbb{N}^*\right\}`, false, T`$\sup X=1$, mais $1-\frac1n<1$ pour tout $n$.`],
        [T`\left\{x\in\mathbb{R},\ x^2<${k}\right\}`, false, T`$X=\left]-${Math.sqrt(k)}\,;\,${Math.sqrt(k)}\right[$ : la borne supérieure $${Math.sqrt(k)}$ n'est pas dans $X$.`],
        [T`\left\{x\in\mathbb{R},\ x^2\leqslant${k}\right\}`, true, T`$X=\left[-${Math.sqrt(k)}\,;\,${Math.sqrt(k)}\right]$ : le plus grand élément est $${Math.sqrt(k)}$.`]
      ]);
      return {
        enonce: T`Soit $X=${x}$. L'ensemble $X$ a-t-il un plus grand élément ?`,
        attendu: { type: "qcm", choix: ["Oui", "Non"], valeur: oui ? 0 : 1, erreurs: [er(oui ? 1 : 0, "Cherche d'abord la borne supérieure, puis demande-toi si elle appartient à l'ensemble.")] },
        indices: [T`Que vaut $\sup X$ ? Est-ce un élément de $X$ ?`],
        correction: `<strong>${oui ? "Oui" : "Non"}.</strong> ${dit}`
      };
    } },
    { niv: 1, nom: "Les deux bornes à la fois", gen(r) {
      const a = r.nz(-5, 5), b = r.ent(2, 7);
      return {
        enonce: T`Soit $X=\left\{${a}+\frac{${b}}{n},\ n\in\mathbb{N}^*\right\}$. Donne $\inf X$ puis $\sup X$.`,
        attendu: CPL(a, a + b, [], { prefixe: T`(\inf X\,;\,\sup X)=` }),
        indices: [T`Pour quelle valeur de $n$ l'élément est-il le plus grand ?`, T`De quel nombre s'approche-t-on quand $n$ devient grand ? Est-il atteint ?`],
        correction: T`$0<\frac{${b}}{n}\leqslant${b}$. Le plus grand élément est obtenu pour $n=1$ : $\sup X=\max X=${a + b}$. D'autre part $${a}$ minore $X$, et on s'en approche autant qu'on veut : $\inf X=${a}$, non atteint.`
      };
    } },
    { niv: 1, nom: "Ensemble défini par une inéquation", gen(r) {
      const p = r.ent(-5, 2), q = p + r.ent(2, 6);
      return {
        enonce: T`Soit $X=\left\{x\in\mathbb{R},\ ${texPoly({ 2: 1, 1: -(p + q), 0: p * q })}<0\right\}$. Détermine $\sup X$.`,
        attendu: NB(q, [er(String(p), "C'est la borne inférieure : l'autre racine est plus grande.")], { prefixe: T`\sup X=` }),
        indices: ["Quelles sont les racines du trinôme ?", "Où le trinôme est-il négatif ?"],
        correction: T`Le trinôme a pour racines $${p}$ et $${q}$. Il est strictement négatif entre les racines : $X=\left]${p}\,;\,${q}\right[$, donc $\sup X=${q}$ (non atteint).`
      };
    } },
    { niv: 2, nom: "Trouver le témoin", gen(r) {
      const a = r.ent(2, 6), m = r.choix([10, 20, 50, 100]);
      return {
        enonce: T`Soit $X=\left\{1-\frac{${a}}{n+1},\ n\in\mathbb{N}\right\}$. On a $\sup X=1$. Pour $\varepsilon=\frac{1}{${m}}$, quel est le plus petit entier $n$ tel que $1-\frac{${a}}{n+1}>1-\varepsilon$ ?`,
        attendu: NB(a * m, [er(String(a * m - 1), T`Pour ce rang, on obtient exactement $1-\varepsilon$ : l'inégalité est stricte.`), er(String(a * m + 1), T`Presque : tu as peut-être confondu $n$ et $n+1$.`)], { prefixe: "n=" }),
        indices: [T`Quelle inégalité obtiens-tu sur $\frac{${a}}{n+1}$ ?`, T`L'inégalité obtenue sur $n$ est-elle stricte ?`],
        correction: T`$\frac{${a}}{n+1}<\frac{1}{${m}}$ équivaut à $n+1>${a * m}$, c'est-à-dire $n>${a * m - 1}$. Le plus petit entier qui convient est $${a * m}$.`
      };
    } },
    { niv: 2, nom: "Termes alternés", gen(r) {
      const a = r.ent(2, 5), b = 2 * r.ent(1, Math.min(4, 2 * a - 1));
      return {
        enonce: T`Soit $X=\left\{${a}(-1)^n+\frac{${b}}{n},\ n\in\mathbb{N}^*\right\}$. Donne $\inf X$ puis $\sup X$.`,
        attendu: CPL(-a, a + b / 2, [er(`${-a};${a}`, T`$${a}$ ne majore pas $X$ : calcule le terme de rang $2$.`), er(`${-a};${a + b}`, T`Pour $n=1$, le signe devant $${a}$ est négatif. Quel est le premier rang pair ?`), er(`${b - a};${a + b / 2}`, T`$${b - a}$ est le terme de rang $1$ : les rangs impairs suivants donnent des valeurs plus petites.`)], { prefixe: T`(\inf X\,;\,\sup X)=` }),
        indices: ["Et si tu séparais les rangs pairs et les rangs impairs ?", "Dans chaque famille, le premier terme est-il le plus grand ?"],
        correction: T`Rangs pairs : $${a}+\frac{${b}}{n}$, maximal pour $n=2$, soit $${a + b / 2}$. Rangs impairs : $-${a}+\frac{${b}}{n}$, maximal pour $n=1$, soit $${b - a}$, et on s'approche de $-${a}$ autant qu'on veut. Donc $\sup X=${a + b / 2}$ (atteint) et $\inf X=-${a}$ (non atteint).`
      };
    } },
    { niv: 2, nom: "Combiner deux ensembles", gen(r) {
      const ia = r.ent(-6, 0), sa = ia + r.ent(2, 8), ib = r.ent(-5, 2), sb = ib + r.ent(2, 6), k = r.ent(2, 4);
      return {
        enonce: T`$A$ et $B$ sont deux parties non vides et bornées de $\mathbb{R}$, avec $\inf A=${ia}$, $\sup A=${sa}$, $\inf B=${ib}$ et $\sup B=${sb}$. Que vaut $\sup\left\{a-${k}b,\ a\in A,\ b\in B\right\}$ ?`,
        attendu: NB(sa - k * ib, [er(String(sa - k * sb), T`Pour rendre $a-${k}b$ grand, faut-il choisir $b$ grand ou petit ?`)]),
        indices: [T`Comment choisir $a$ et $b$ pour que $a-${k}b$ soit le plus grand possible ?`],
        correction: T`Pour tous $a$ et $b$, $a-${k}b\leqslant${sa}-${k}\times${pn(ib)}=${sa - k * ib}$. En prenant $a$ proche de $\sup A$ et $b$ proche de $\inf B$, on s'approche de cette valeur autant qu'on veut : c'est la borne supérieure.`
      };
    } }
  ],
  rediger: [
    { id: "union", titre: "Borne supérieure d'une réunion", minutes: 15,
      enonce: T`Soit $A$ et $B$ deux parties de $\mathbb{R}$ non vides et majorées. Montrer que $A\cup B$ admet une borne supérieure et que $\sup(A\cup B)=\max(\sup A,\sup B)$.`,
      indices: [T`Que faut-il vérifier avant même d'écrire $\sup(A\cup B)$ ?`, T`Le nombre $M=\max(\sup A,\sup B)$ est-il un majorant de $A\cup B$ ?`, T`Un majorant de $A\cup B$ est-il un majorant de $A$ ? Que peux-tu en déduire ?`],
      corrige: [
        T`<strong>Existence.</strong> $A\cup B$ est non vide, car $A$ l'est. Posons $M=\max(\sup A,\sup B)$. Si $x\in A\cup B$, alors $x\leqslant\sup A\leqslant M$ ou $x\leqslant\sup B\leqslant M$. Donc $M$ majore $A\cup B$, qui admet une borne supérieure, et $\sup(A\cup B)\leqslant M$.`,
        T`<strong>Autre inégalité.</strong> $\sup(A\cup B)$ majore $A\cup B$, donc majore $A$. Comme $\sup A$ est le plus petit majorant de $A$, $\sup A\leqslant\sup(A\cup B)$. De même, $\sup B\leqslant\sup(A\cup B)$. Donc $M\leqslant\sup(A\cup B)$.`,
        T`<strong>Conclusion.</strong> $\sup(A\cup B)=\max(\sup A,\sup B)$.`
      ],
      bareme: [[2, T`Je dis que $A\cup B$ est non vide et majorée.`], [3, T`Je montre que le maximum des deux bornes est un majorant.`], [4, T`J'obtiens l'autre inégalité avec « plus petit des majorants ».`], [1, "Je conclus par l'égalité."]] },
    { id: "separes", titre: "Deux ensembles séparés", minutes: 20,
      enonce: T`Soit $A$ et $B$ deux parties non vides de $\mathbb{R}$ telles que $a\leqslant b$ pour tous $a\in A$ et $b\in B$.<br>1. Montrer que $\sup A$ et $\inf B$ existent et que $\sup A\leqslant\inf B$.<br>2. Montrer que $\sup A=\inf B$ si et seulement si, pour tout $\varepsilon>0$, il existe $a\in A$ et $b\in B$ tels que $b-a\leqslant\varepsilon$.`,
      indices: [T`Fixe un élément $b$ de $B$. Que représente-t-il pour $A$ ?`, T`Une fois que $\sup A\leqslant b$ est vrai pour tout $b\in B$, que représente $\sup A$ pour $B$ ?`, T`Pour la question 2, dans un sens, à quelle distance de $\sup A$ peux-tu choisir $a$ ? Et $b$ ?`],
      corrige: [
        T`<strong>1.</strong> Soit $b\in B$ (il en existe). Pour tout $a\in A$, $a\leqslant b$ : $b$ majore $A$, qui est non vide, donc $\sup A$ existe et $\sup A\leqslant b$. Ceci est vrai pour tout $b\in B$ : $\sup A$ minore $B$, donc $\inf B$ existe et $\sup A\leqslant\inf B$.`,
        T`<strong>2. Sens direct.</strong> Supposons $\sup A=\inf B=m$ et soit $\varepsilon>0$. Il existe $a\in A$ tel que $a>m-\frac{\varepsilon}{2}$ et $b\in B$ tel que $b<m+\frac{\varepsilon}{2}$. Alors $b-a<\varepsilon$.`,
        T`<strong>Réciproque.</strong> Soit $\varepsilon>0$, et $a$, $b$ tels que $b-a\leqslant\varepsilon$. Comme $a\leqslant\sup A\leqslant\inf B\leqslant b$, on a $0\leqslant\inf B-\sup A\leqslant b-a\leqslant\varepsilon$. C'est vrai pour tout $\varepsilon>0$, donc $\inf B-\sup A=0$.`
      ],
      bareme: [[2, T`Je montre que tout $b\in B$ majore $A$.`], [2, T`J'en déduis que $\sup A$ minore $B$, puis l'inégalité.`], [3, T`Sens direct : j'utilise la caractérisation avec $\frac{\varepsilon}{2}$ deux fois.`], [3, T`Réciproque : j'encadre $\inf B-\sup A$ entre $0$ et $\varepsilon$, puis je conclus.`]] }
  ]
},
/* ================================================================== 5.2 */
"limite": {
  exos: [
    { niv: 1, nom: "Quotient de polynômes", gen(r) {
      const cas = r.ent(0, 2), a = r.nz(-6, 6), b = r.nz(-7, 7), c = r.nz(-7, 7), d = r.ent(1, 5), e = r.ent(1, 6);
      const den = texPoly({ 2: d, 0: e }, "n");
      if (cas === 0) return {
        enonce: T`Détermine la limite de $u_n=\frac{${texPoly({ 2: a, 1: b, 0: c }, "n")}}{${den}}$.`,
        attendu: LIM(texQ(Q(a, d)), [er(texQ(Q(c, e)), T`C'est $u_0$. Que se passe-t-il quand $n$ devient grand ?`)]),
        indices: [T`Quel est le terme dominant au numérateur ? au dénominateur ?`],
        correction: T`On met $n^2$ en facteur : $u_n=\frac{${texQ(Q(a))}${b < 0 ? "-" : "+"}\frac{${Math.abs(b)}}{n}${c < 0 ? "-" : "+"}\frac{${Math.abs(c)}}{n^2}}{${d}+\frac{${e}}{n^2}}\to${texQ(Q(a, d))}$.`
      };
      if (cas === 1) return {
        enonce: T`Détermine la limite de $u_n=\frac{${poly(b, c)}}{${den}}$.`,
        attendu: LIM("0", [er(texQ(Q(b, d)), "Les degrés du numérateur et du dénominateur sont-ils les mêmes ?")]),
        indices: ["Compare les degrés du numérateur et du dénominateur."],
        correction: T`Après factorisation par les termes dominants, $u_n=\frac1n\times\frac{${b}${c < 0 ? "-" : "+"}\frac{${Math.abs(c)}}{n}}{${d}+\frac{${e}}{n^2}}$. Le premier facteur tend vers $0$, le second vers $${texQ(Q(b, d))}$ : $u_n\to0$.`
      };
      return {
        enonce: T`Détermine la limite de $u_n=\frac{${texPoly({ 3: a, 1: b }, "n")}}{${den}}$.`,
        attendu: LIM(a > 0 ? T`+\infty` : T`-\infty`, [er(texQ(Q(a, d)), "Les degrés du numérateur et du dénominateur sont-ils les mêmes ?")]),
        indices: ["Compare les degrés du numérateur et du dénominateur.", "Quel est le signe du quotient des termes dominants ?"],
        correction: T`$u_n=n\times\frac{${a}${b < 0 ? "-" : "+"}\frac{${Math.abs(b)}}{n^2}}{${d}+\frac{${e}}{n^2}}$. Le second facteur tend vers $${texQ(Q(a, d))}$, donc $u_n\to${a > 0 ? "+" : "-"}\infty$.`
      };
    } },
    { niv: 1, nom: "Quantité conjuguée", gen(r) {
      const a = r.ent(1, 9), b = r.ent(1, 9);
      return {
        enonce: T`Détermine la limite de $u_n=\sqrt{n^2+${a === 1 ? "" : a}n+${b}}-n$.`,
        attendu: LIM(texQ(Q(a, 2)), [er("0", T`$\infty-\infty$ est une forme indéterminée : la différence ne tend pas forcément vers $0$.`), er(String(a), T`Au dénominateur, n'oublie pas qu'il y a deux termes de l'ordre de $n$.`)]),
        indices: ["Par quelle expression multiplier pour faire disparaître la racine ?", T`Que peux-tu mettre en facteur au numérateur et au dénominateur ?`],
        correction: T`$u_n=\frac{${a === 1 ? "" : a}n+${b}}{\sqrt{n^2+${a === 1 ? "" : a}n+${b}}+n}=\frac{${a}+\frac{${b}}{n}}{\sqrt{1+\frac{${a}}{n}+\frac{${b}}{n^2}}+1}\to${texQ(Q(a, 2))}$.`
      };
    } },
    { niv: 1, nom: "Donner un rang", gen(r) {
      const l = r.nz(-4, 6), b = r.ent(2, 7), c = r.ent(1, 5), m = r.choix([10, 20, 50, 100]), N = b * m - c;
      return {
        enonce: T`$u_n=${l}+\frac{${b}(-1)^n}{n+${c}}$ tend vers $${l}$. Quel est le plus petit rang $N$ tel que $|u_n${plus(-l)}|\leqslant\frac{1}{${m}}$ pour tout $n\geqslant N$ ?`,
        attendu: NB(N, [er(String(b * m), T`Tu as trouvé une condition sur $n+${c}$, pas sur $n$.`), er(String(N + 1), T`L'inégalité est large : le rang juste avant convient-il ?`)], { prefixe: "N=" }),
        indices: [T`Que vaut exactement $|u_n${plus(-l)}|$ ?`, T`Quelle condition obtiens-tu sur $n$ ?`],
        correction: T`$|u_n${plus(-l)}|=\frac{${b}}{n+${c}}$. Cette distance est inférieure ou égale à $\frac{1}{${m}}$ si et seulement si $n+${c}\geqslant${b * m}$, c'est-à-dire $n\geqslant${N}$.`
      };
    } },
    { niv: 1, nom: "Encadrement", gen(r) {
      const a = r.ent(2, 7), b = r.ent(1, 5), c = r.ent(2, 5), t = r.choix([T`\cos(n)`, T`\sin(n)`, T`(-1)^n`]);
      return {
        enonce: T`Détermine la limite de $u_n=\frac{${a}n+${b === 1 ? "" : b}${t}}{${c}n+1}$.`,
        attendu: LIM(texQ(Q(a, c)), [er(texQ(Q(a + b, c)), T`$${t}$ ne tend pas vers $1$ : cette quantité reste seulement entre $-1$ et $1$.`)]),
        indices: [T`Entre quels nombres se trouve $${t}$ ?`, T`Que deviennent les deux bornes quand $n\to+\infty$ ?`],
        correction: T`$-1\leqslant${t}\leqslant1$, donc $\frac{${a}n-${b}}{${c}n+1}\leqslant u_n\leqslant\frac{${a}n+${b}}{${c}n+1}$. Les deux bornes tendent vers $${texQ(Q(a, c))}$ : par encadrement, $u_n\to${texQ(Q(a, c))}$.`
      };
    } },
    { niv: 1, nom: "Puissances en compétition", gen(r) {
      const q = r.ent(2, 4), p = q + r.ent(1, 3), a = r.nz(-5, 6), b = r.hors(-5, 6, [0, a]), c = r.ent(1, 5), d = r.hors(1, 5, [b * c / a]);     // sinon la suite est constante
      const t = (k, x) => (k === 1 ? "" : k === -1 ? "-" : k + T`\times`) + `${x}^n`;
      const s = (k, x) => (k < 0 ? "-" : "+") + (Math.abs(k) === 1 ? "" : Math.abs(k) + T`\times`) + `${x}^n`;
      return {
        enonce: T`Détermine la limite de $u_n=\frac{${t(a, p)}${s(b, q)}}{${t(c, p)}${s(d, q)}}$.`,
        attendu: LIM(texQ(Q(a, c)), [er(texQ(Q(a + b, c + d)), T`C'est $u_0$. Quelle puissance domine quand $n$ devient grand ?`), er(texQ(Q(b, d)), T`Entre $${p}^n$ et $${q}^n$, laquelle est la plus grande ?`)]),
        indices: ["Quelle puissance domine ?", T`Que tend à faire $\left(${texQ(Q(q, p))}\right)^n$ ?`],
        correction: T`On met $${p}^n$ en facteur : $u_n=\frac{${a}${s(b, T`\left(${texQ(Q(q, p))}\right)`)}}{${c}${s(d, T`\left(${texQ(Q(q, p))}\right)`)}}$. Comme $0<${texQ(Q(q, p))}<1$, $u_n\to${texQ(Q(a, c))}$.`
      };
    } },
    { niv: 2, nom: "Une forme indéterminée célèbre", gen(r) {
      const a = r.nz(-4, 5), k = r.ent(1, 3), p = a * k;
      const e = v => v === 1 ? "e" : `e^{${v}}`;
      return {
        enonce: T`Détermine la limite de $u_n=\left(1${a < 0 ? "-" : "+"}\frac{${Math.abs(a)}}{n}\right)^{${k === 1 ? "" : k}n}$.`,
        attendu: RE(e(p), [er("1", T`La base tend vers $1$, mais l'exposant tend vers $+\infty$ : c'est une forme indéterminée.`), ...(k > 1 ? [er(e(a), "N'oublie pas le coefficient de l'exposant.")] : [])], { prefixe: T`\lim u_n=` }),
        indices: [T`Pour $n$ assez grand, que vaut $\ln(u_n)$ ?`, T`Quelle est la limite de $\frac{\ln(1+x)}{x}$ quand $x\to0$ ?`],
        correction: T`Pour $n$ assez grand, $\ln(u_n)=${k === 1 ? "" : k}n\ln\left(1${a < 0 ? "-" : "+"}\frac{${Math.abs(a)}}{n}\right)=${p}\times\frac{\ln(1+x_n)}{x_n}$ avec $x_n=${a < 0 ? "-" : ""}\frac{${Math.abs(a)}}{n}\to0$. Donc $\ln(u_n)\to${p}$ et, par continuité de l'exponentielle, $u_n\to ${e(p)}$.`
      };
    } },
    { niv: 2, nom: "Une somme dont le nombre de termes augmente", gen(r) {
      const a = r.ent(2, 7);
      if (r.oui()) return {
        enonce: T`Détermine la limite de $u_n=\sum_{k=1}^{n}\frac{${a}n}{n^2+k}$.`,
        attendu: LIM(a, [er("0", T`Chaque terme tend vers $0$, mais il y a $n$ termes : on ne peut pas ajouter $n$ limites.`), er(T`+\infty`, T`Majore la somme : chacun des $n$ termes est inférieur à $\frac{${a}n}{n^2}$.`)]),
        indices: ["Quel est le plus grand terme de la somme ? le plus petit ?", "Combien y a-t-il de termes ?"],
        correction: T`Pour $1\leqslant k\leqslant n$, $\frac{${a}n}{n^2+n}\leqslant\frac{${a}n}{n^2+k}\leqslant\frac{${a}n}{n^2+1}$. On ajoute $n$ inégalités : $\frac{${a}n^2}{n^2+n}\leqslant u_n\leqslant\frac{${a}n^2}{n^2+1}$. Les deux bornes tendent vers $${a}$, donc $u_n\to${a}$.`
      };
      return {
        enonce: T`Détermine la limite de $u_n=\sum_{k=1}^{n}\frac{${a}k}{n^2+k}$.`,
        attendu: LIM(texQ(Q(a, 2)), [er("0", T`Chaque terme tend vers $0$, mais il y a $n$ termes : on ne peut pas ajouter $n$ limites.`), er(String(a), T`Combien vaut $1+2+\ldots+n$ ?`)]),
        indices: [T`Peux-tu encadrer seulement le dénominateur ?`, T`Combien vaut $\sum_{k=1}^{n}k$ ?`],
        correction: T`On encadre le dénominateur : $\frac{${a}}{n^2+n}\sum_{k=1}^{n}k\leqslant u_n\leqslant\frac{${a}}{n^2+1}\sum_{k=1}^{n}k$. Avec $\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$, les deux bornes tendent vers $${texQ(Q(a, 2))}$, donc $u_n\to${texQ(Q(a, 2))}$.`
      };
    } },
    { niv: 2, nom: "Vrai ou faux", gen: r => vraiFaux(r, [
      [T`Si $(u_n)$ converge et si $(v_n)$ diverge, alors $(u_n+v_n)$ diverge.`, true, T`Si $(u_n+v_n)$ convergeait, alors $v_n=(u_n+v_n)-u_n$ serait la différence de deux suites convergentes, donc convergerait.`],
      [T`Si $(u_n)$ et $(v_n)$ divergent, alors $(u_n+v_n)$ diverge.`, false, T`$u_n=n$ et $v_n=-n$ divergent, mais leur somme est nulle.`],
      [T`Si $(|u_n|)$ converge, alors $(u_n)$ converge.`, false, T`$u_n=(-1)^n$ : la suite des valeurs absolues est constante, et $(u_n)$ diverge.`],
      [T`Si $|u_n|\to0$, alors $u_n\to0$.`, true, T`Dans la définition, $|u_n-0|=|u_n|$ : c'est la même propriété.`],
      [T`Si $u_n<v_n$ pour tout $n$ et si les deux suites convergent, alors $\lim u_n<\lim v_n$.`, false, T`$u_n=0$ et $v_n=\frac{1}{n+1}$ : les deux limites sont égales à $0$. On a seulement l'inégalité large.`],
      [T`Si $u_nv_n\to0$, alors $u_n\to0$ ou $v_n\to0$.`, false, T`$u_n=1+(-1)^n$ et $v_n=1-(-1)^n$ : le produit est nul, et aucune des deux suites ne tend vers $0$.`],
      [T`Une suite qui n'est pas bornée tend vers $+\infty$ ou vers $-\infty$.`, false, T`$u_n=n\left(1+(-1)^n\right)$ n'est pas bornée, mais elle s'annule à tous les rangs impairs.`],
      [T`Une suite qui n'est pas bornée diverge.`, true, T`C'est la contraposée de « toute suite convergente est bornée ».`],
      [T`Si $u_n\to0$ et si $(v_n)$ est bornée, alors $u_nv_n\to0$.`, true, T`Si $|v_n|\leqslant M$, alors $|u_nv_n|\leqslant M|u_n|$, qui tend vers $0$.`],
      [T`Si $u_n\to+\infty$, alors $(u_n)$ est croissante à partir d'un certain rang.`, false, T`$u_n=n+2(-1)^n$ tend vers $+\infty$, mais $u_{n+1}<u_n$ pour tout $n$ pair.`]
    ]) }
  ],
  rediger: [
    { id: "positif", titre: "Une limite strictement positive", minutes: 10,
      enonce: T`Soit $(u_n)$ une suite qui converge vers un réel $\ell>0$. Montrer qu'il existe un rang $N$ tel que $u_n\geqslant\frac{\ell}{2}$ pour tout $n\geqslant N$. En déduire que la suite de terme général $\frac{1}{u_n}$ est bornée à partir d'un certain rang.`,
      indices: [T`On a le droit de choisir $\varepsilon$. Quelle valeur empêche $u_n$ de descendre sous $\frac{\ell}{2}$ ?`, T`Pour passer à l'inverse, quel est le signe des nombres en jeu ?`],
      corrige: [
        T`Appliquons la définition avec $\varepsilon=\frac{\ell}{2}$, qui est strictement positif : il existe $N$ tel que, pour tout $n\geqslant N$, $|u_n-\ell|\leqslant\frac{\ell}{2}$.`,
        T`Alors $u_n-\ell\geqslant-\frac{\ell}{2}$, c'est-à-dire $u_n\geqslant\frac{\ell}{2}$.`,
        T`Pour $n\geqslant N$, $u_n\geqslant\frac{\ell}{2}>0$. La fonction inverse est décroissante sur $]0\,;\,+\infty[$, donc $0<\frac{1}{u_n}\leqslant\frac{2}{\ell}$ : la suite des inverses est bornée à partir du rang $N$.`
      ],
      bareme: [[4, T`Je choisis $\varepsilon=\frac{\ell}{2}$ et je dis pourquoi $\varepsilon>0$.`], [3, T`Je déduis l'inégalité $u_n\geqslant\frac{\ell}{2}$ de la valeur absolue.`], [3, T`J'inverse des nombres strictement positifs, avec un encadrement complet.`]] },
    { id: "racines", titre: "Différence de deux racines", minutes: 10,
      enonce: T`Pour $n\in\mathbb{N}$, on pose $u_n=\sqrt{n+1}-\sqrt{n}$. Montrer que $0\leqslant u_n\leqslant\frac{1}{2\sqrt{n}}$ pour $n\geqslant1$, en déduire la limite de $(u_n)$, puis donner un rang $N$ à partir duquel $|u_n|\leqslant0{,}01$.`,
      indices: ["Quelle quantité conjuguée utiliser ?", T`Comment minorer le dénominateur obtenu en n'utilisant que $\sqrt{n}$ ?`],
      corrige: [
        T`$u_n=\frac{(\sqrt{n+1}-\sqrt{n})(\sqrt{n+1}+\sqrt{n})}{\sqrt{n+1}+\sqrt{n}}=\frac{1}{\sqrt{n+1}+\sqrt{n}}$. C'est un nombre positif.`,
        T`Comme $\sqrt{n+1}\geqslant\sqrt{n}$, le dénominateur est supérieur ou égal à $2\sqrt{n}$, donc $u_n\leqslant\frac{1}{2\sqrt{n}}$ pour $n\geqslant1$.`,
        T`$\frac{1}{2\sqrt{n}}\to0$ : par encadrement, $u_n\to0$.`,
        T`$\frac{1}{2\sqrt{n}}\leqslant0{,}01$ équivaut à $\sqrt{n}\geqslant50$, soit $n\geqslant2500$. Le rang $N=2500$ convient. On ne demandait pas le plus petit.`
      ],
      bareme: [[3, "J'utilise la quantité conjuguée."], [2, T`Je minore le dénominateur par $2\sqrt{n}$.`], [2, "Je cite le théorème d'encadrement."], [3, T`Je trouve un rang $N$ et je justifie qu'il convient.`]] },
    { id: "cesaro", titre: "Moyenne des premiers termes", minutes: 25,
      enonce: T`Soit $(u_n)_{n\geqslant1}$ une suite qui tend vers $0$. On pose $m_n=\frac{u_1+u_2+\ldots+u_n}{n}$.<br>1. Montrer que $m_n\to0$.<br>2. En déduire que si $u_n\to\ell$ avec $\ell$ réel, alors $m_n\to\ell$.<br>3. La réciproque est-elle vraie ?`,
      indices: [T`À partir d'un certain rang $N_1$, les termes sont petits. Que faire des termes d'avant ?`, T`Comment couper la somme en deux ? La première partie dépend-elle de $n$ ?`, T`Pour la question 2, à quelle suite appliquer la question 1 ?`],
      corrige: [
        T`<strong>1.</strong> Soit $\varepsilon>0$. Il existe $N_1\geqslant1$ tel que $|u_k|\leqslant\frac{\varepsilon}{2}$ pour tout $k\geqslant N_1$. Posons $C=|u_1|+\ldots+|u_{N_1}|$, qui ne dépend pas de $n$.`,
        T`Pour $n>N_1$, $|m_n|\leqslant\frac{C}{n}+\frac{1}{n}\sum_{k=N_1+1}^{n}|u_k|\leqslant\frac{C}{n}+\frac{n-N_1}{n}\times\frac{\varepsilon}{2}\leqslant\frac{C}{n}+\frac{\varepsilon}{2}$.`,
        T`Comme $\frac{C}{n}\to0$, il existe $N_2$ tel que $\frac{C}{n}\leqslant\frac{\varepsilon}{2}$ pour $n\geqslant N_2$. Pour $n\geqslant\max(N_1+1,N_2)$, on obtient $|m_n|\leqslant\varepsilon$. Donc $m_n\to0$.`,
        T`<strong>2.</strong> Posons $v_n=u_n-\ell$, qui tend vers $0$. La moyenne de $v_1,\ldots,v_n$ est $m_n-\ell$. D'après la question 1, elle tend vers $0$, donc $m_n\to\ell$.`,
        T`<strong>3.</strong> Non : pour $u_n=(-1)^n$, $|m_n|\leqslant\frac1n$, donc $m_n\to0$, alors que $(u_n)$ diverge.`
      ],
      bareme: [[2, T`Je me donne $\varepsilon>0$ et un rang à partir duquel $|u_k|\leqslant\frac{\varepsilon}{2}$.`], [3, "Je coupe la somme en deux et je majore chaque partie."], [2, T`J'explique pourquoi $\frac{C}{n}$ devient petit : $C$ est fixé.`], [2, T`Question 2 : j'applique le résultat à $u_n-\ell$.`], [1, "Question 3 : je donne un contre-exemple."]] }
  ]
},
/* ================================================================== 5.3 */
"monotones": {
  exos: [
    { niv: 1, nom: "Approximation décimale par défaut", gen(r) {
      const q = r.choix([3, 6, 7, 9, 11]), p0 = r.hors(q + 1, 5 * q, [2 * q, 3 * q, 4 * q, 5 * q]);
      const neg = r.oui(.4), p = neg ? -p0 : p0;
      let d = Q(p, q); if (d.d === 1 || qEstDecimal(d)) d = Q(neg ? -(q + 1) : q + 1, q);
      const k = 2, f = Math.floor(d.n * 100 / d.d), def = texDec(Q(f, 100)), exc = texDec(Q(f + 1, 100));
      return {
        enonce: T`Donne la valeur approchée de $${texQ(d)}$ à la précision $10^{-2}$ <strong>par défaut</strong>.`,
        attendu: NB(def, [er(exc, neg ? T`Par défaut, c'est une valeur inférieure au nombre. Pour un nombre négatif, couper les décimales donne une valeur trop grande.` : "C'est la valeur approchée par excès : elle dépasse le nombre.")]),
        indices: [T`Quel est le plus grand décimal à deux chiffres après la virgule qui ne dépasse pas le nombre ?`],
        correction: T`$\lfloor100\times${neg ? `\\left(${texQ(d)}\\right)` : texQ(d)}\rfloor=${f}$, donc $d_{${k}}=${def}$. On vérifie : $${def}\leqslant${texQ(d)}<${exc}$.`
      };
    } },
    { niv: 1, nom: "Précision d'une dichotomie", gen(r) {
      const a = r.ent(0, 3), L = r.ent(1, 4), p = r.ent(2, 5), but = L * 10 ** p;
      let n = 0; while (2 ** n < but) n++;
      const nf = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, T`\,`);
      return {
        enonce: T`Une dichotomie part de l'intervalle $[${a}\,;\,${a + L}]$. À l'étape $n$, l'intervalle $[u_n\,;\,v_n]$ a pour longueur $\frac{${L}}{2^n}$. Quel est le plus petit $n$ pour lequel $v_n-u_n\leqslant10^{-${p}}$ ?`,
        attendu: NB(n, [er(String(n - 1), T`Vérifie la valeur de $\frac{${L}}{2^n}$ pour ce rang : elle dépasse encore $10^{-${p}}$.`), er(String(n + 1), "L'étape d'avant suffit déjà.")], { prefixe: "n=" }),
        indices: [T`Quelle inégalité obtiens-tu sur $2^n$ ?`, T`$2^{10}=1024$ : combien de fois faut-il doubler ?`],
        correction: T`$\frac{${L}}{2^n}\leqslant10^{-${p}}$ équivaut à $2^n\geqslant${nf(but)}$. Or $2^{${n - 1}}=${nf(2 ** (n - 1))}$ et $2^{${n}}=${nf(2 ** n)}$. Le plus petit entier est $${n}$.`
      };
    } },
    { niv: 1, nom: "Ce qu'on a le droit de conclure", gen(r) {
      const M = r.ent(2, 9), up = r.oui();
      return choixMultiple(r,
        up ? T`$(u_n)$ est croissante et $u_n\leqslant${M}$ pour tout $n$. Que peut-on affirmer ?` : T`$(u_n)$ est décroissante et $u_n\geqslant${-M}$ pour tout $n$. Que peut-on affirmer ?`,
        up ? T`$(u_n)$ converge vers un réel $\ell\leqslant${M}$.` : T`$(u_n)$ converge vers un réel $\ell\geqslant${-M}$.`,
        [[T`$(u_n)$ converge vers $${up ? M : -M}$.`, T`$${up ? M : -M}$ est ${up ? "un majorant" : "un minorant"}, pas forcément ${up ? "le plus petit" : "le plus grand"}.`],
          [T`$(u_n)$ converge vers un réel $\ell${up ? "<" : ">"}${up ? M : -M}$.`, T`Une inégalité stricte n'est pas garantie : la limite peut être égale à $${up ? M : -M}$.`],
          [T`$(u_n)$ tend vers $${up ? "+" : "-"}\infty$.`, "Une suite bornée ne peut pas avoir une limite infinie."]],
        T`C'est le théorème de la limite monotone, puis le passage à la limite dans l'inégalité $u_n${up ? T`\leqslant` : T`\geqslant`}${up ? M : -M}$, qui reste large.`,
        ["Quel théorème s'applique ? Donne-t-il la valeur de la limite ?"]);
    } },
    { niv: 1, nom: "Somme géométrique infinie", gen(r) {
      const q = r.ent(2, 7), p = r.ent(1, q - 1), f = Q(p, q), l = Q(f.d, f.d - f.n);
      return {
        enonce: T`$u_n=\sum_{k=0}^{n}\left(${texQ(f)}\right)^k$. La suite $(u_n)$ est croissante et converge. Quelle est sa limite ?`,
        attendu: LIM(texQ(l), [er(texQ(qSub(l, Q(1))), T`La somme commence à $k=0$ : il y a un terme égal à $1$.`), er(T`+\infty`, T`On ajoute de plus en plus de termes, mais ils diminuent assez vite : écris la somme avec une formule.`)]),
        indices: [T`Quelle est la formule de $\sum_{k=0}^{n}q^k$ ?`],
        correction: T`$u_n=\frac{1-\left(${texQ(f)}\right)^{n+1}}{1-${texQ(f)}}\to\frac{1}{1-${texQ(f)}}=${texQ(l)}$.`
      };
    } },
    { niv: 2, nom: T`Calculer $u_{n+1}-u_n$`, gen(r) {
      const cas = r.ent(0, 2), c = r.ent(1, 5), k = c === 1 ? "1" : String(c);
      if (cas === 0) return {
        enonce: T`Pour $n\geqslant1$, $u_n=\sum_{k=1}^{n}\frac{${k}}{n+k}$. Calcule $u_{n+1}-u_n$ en fonction de $n$.`,
        attendu: FN(T`\frac{${c}}{(2n+1)(2n+2)}`, [er(T`\frac{${c}}{2n+2}`, T`Quand $n$ devient $n+1$, tous les dénominateurs changent. Écris les deux sommes côte à côte.`), er(T`\frac{${c}}{2n+1}+\frac{${c}}{2n+2}`, "Un terme de la première somme a disparu : lequel ?")], { prefixe: "u_{n+1}-u_n=" }),
        indices: [T`Quels sont le premier et le dernier terme de $u_{n+1}$ ?`, "Quels termes les deux sommes ont-elles en commun ?"],
        correction: T`$u_{n+1}=\sum_{k=1}^{n+1}\frac{${k}}{n+1+k}$ : ses dénominateurs vont de $n+2$ à $2n+2$. Ceux de $u_n$ vont de $n+1$ à $2n$. Donc $u_{n+1}-u_n=\frac{${k}}{2n+1}+\frac{${k}}{2n+2}-\frac{${k}}{n+1}=\frac{${k}}{2n+1}-\frac{${k}}{2n+2}=\frac{${k}}{(2n+1)(2n+2)}>0$.`
      };
      if (cas === 1) return {
        enonce: T`Pour $n\geqslant1$, $v_n=\sum_{k=n}^{2n}\frac{${k}}{k}$. Calcule $v_{n+1}-v_n$ en fonction de $n$.`,
        attendu: FN(T`-\frac{${c}(3n+2)}{n(2n+1)(2n+2)}`, [er(T`\frac{${c}}{2n+1}+\frac{${c}}{2n+2}`, "Un terme de la première somme a disparu : lequel ?")], { prefixe: "v_{n+1}-v_n=" }),
        indices: [T`Quels sont le premier et le dernier terme de $v_{n+1}$ ?`, "Quels termes les deux sommes ont-elles en commun ?"],
        correction: T`Les dénominateurs de $v_{n+1}$ vont de $n+1$ à $2n+2$, ceux de $v_n$ de $n$ à $2n$. Donc $v_{n+1}-v_n=\frac{${k}}{2n+1}+\frac{${k}}{2n+2}-\frac{${k}}{n}=-\frac{${c === 1 ? "" : c}(3n+2)}{n(2n+1)(2n+2)}<0$.`
      };
      return {
        enonce: T`Pour $n\geqslant1$, $w_n=\sum_{k=1}^{n}\frac{1}{k^2}+\frac{${k}}{n}$. Calcule $w_{n+1}-w_n$ en fonction de $n$.`,
        attendu: FN(T`\frac{1}{(n+1)^2}-\frac{${c}}{n(n+1)}`, [er(T`\frac{1}{(n+1)^2}+\frac{${c}}{n(n+1)}`, T`Attention au signe de $\frac{${k}}{n+1}-\frac{${k}}{n}$.`), er(T`\frac{1}{(n+1)^2}`, T`Le terme $\frac{${k}}{n}$ change aussi quand $n$ devient $n+1$.`)], { prefixe: "w_{n+1}-w_n=" }),
        indices: ["Quel terme s'ajoute à la somme ?", T`Que devient $\frac{${k}}{n}$ ?`],
        correction: T`$w_{n+1}-w_n=\frac{1}{(n+1)^2}+\frac{${k}}{n+1}-\frac{${k}}{n}=\frac{1}{(n+1)^2}-\frac{${k}}{n(n+1)}=\frac{${poly(1 - c, -c)}}{n(n+1)^2}<0$ : $(w_n)$ est décroissante.`
      };
    } },
    { niv: 2, nom: "Somme télescopique", gen(r) {
      const m = r.ent(1, 3), a = r.ent(1, 6), H = [0, Q(1), Q(3, 2), Q(11, 6)][m], l = qMul(Q(a, m), H);
      const som = [0, "1", T`1+\frac12`, T`1+\frac12+\frac13`][m];
      return {
        enonce: T`$u_n=\sum_{k=1}^{n}\frac{${a}}{k(k+${m})}$. Quelle est la limite de $(u_n)$ ?`,
        attendu: LIM(texQ(l), [...(m > 1 ? [er(texQ(Q(a, m)), T`Quand on simplifie, il reste $${m}$ termes au début de la somme, pas un seul.`), er(texQ(qMul(Q(a), H)), T`Vérifie ta décomposition de $\frac{1}{k(k+${m})}$ : il manque un coefficient.`)] : [])]),
        indices: [T`Peux-tu écrire $\frac{1}{k(k+${m})}$ comme une différence de deux fractions ?`, "Écris les premiers et les derniers termes : lesquels se simplifient ?"],
        correction: T`$\frac{1}{k(k+${m})}=${m === 1 ? "" : T`\frac{1}{${m}}`}\left(\frac1k-\frac{1}{k+${m}}\right)$. ${m === 1 ? T`La somme se simplifie : $u_n=${a === 1 ? "" : a}\left(1-\frac{1}{n+1}\right)$` : T`Après simplification, il reste au début $${som}$, et à la fin $${m}$ termes qui tendent vers $0$`}. Donc $u_n\to${m === 1 ? a : T`${texQ(Q(a, m))}\left(${som}\right)=${texQ(l)}`}$.`
      };
    } },
    { niv: 2, nom: "Vrai ou faux", gen: r => vraiFaux(r, [
      [T`Toute suite croissante a une limite, finie ou infinie.`, true, T`C'est le théorème de la limite monotone : soit elle est majorée et elle converge, soit elle tend vers $+\infty$.`],
      [T`Toute suite convergente est monotone à partir d'un certain rang.`, false, T`$u_n=\frac{(-1)^n}{n+1}$ converge vers $0$ sans jamais être monotone.`],
      [T`Si $(u_n)$ est croissante, $(v_n)$ décroissante et $u_n\leqslant v_n$ pour tout $n$, alors les deux suites convergent.`, true, T`$u_n\leqslant v_n\leqslant v_0$ : $(u_n)$ est croissante et majorée. De même, $v_n\geqslant u_0$.`],
      [T`Si $(u_n)$ est croissante, $(v_n)$ décroissante et $u_n\leqslant v_n$ pour tout $n$, alors elles ont la même limite.`, false, T`$u_n=-\frac{1}{n+1}$ et $v_n=1+\frac{1}{n+1}$ : les limites sont $0$ et $1$. Il manque $v_n-u_n\to0$.`],
      [T`Si $(u_n)$ est croissante et si $u_n\leqslant n$ pour tout $n$, alors $(u_n)$ converge.`, false, T`$u_n=\sqrt{n}$ est croissante, vérifie $u_n\leqslant n$ et tend vers $+\infty$. Le majorant doit être fixe.`],
      [T`Une suite décroissante et positive converge vers $0$.`, false, T`$u_n=1+\frac{1}{n+1}$ converge vers $1$. On sait seulement qu'elle converge.`],
      [T`Une suite positive qui tend vers $0$ est décroissante à partir d'un certain rang.`, false, T`$u_n=\frac{2+(-1)^n}{n+1}$ est positive, tend vers $0$, et n'est jamais monotone : les rangs pairs donnent $\frac{3}{n+1}$, les rangs impairs $\frac{1}{n+1}$.`],
      [T`Une suite croissante qui converge est majorée par sa limite.`, true, T`Pour $n$ fixé et $p\geqslant n$, $u_n\leqslant u_p$. On fait tendre $p$ vers $+\infty$ : $u_n\leqslant\ell$.`]
    ]) }
  ],
  rediger: [
    { id: "moyennes", titre: "Moyenne arithmétique, moyenne géométrique", minutes: 25,
      enonce: T`Soit $0<a_0\leqslant b_0$. Pour tout $n$, on pose $a_{n+1}=\sqrt{a_nb_n}$ et $b_{n+1}=\frac{a_n+b_n}{2}$.<br>1. Montrer que $0<a_n\leqslant b_n$ pour tout $n$.<br>2. Montrer que $(a_n)$ est croissante et que $(b_n)$ est décroissante.<br>3. Montrer que $b_{n+1}-a_{n+1}\leqslant\frac12(b_n-a_n)$. Conclure.`,
      indices: [T`Que vaut $(\sqrt{x}-\sqrt{y})^2$ ? Quel est son signe ?`, T`Pour le sens de variation, compare $\sqrt{a_nb_n}$ à $\sqrt{a_n\times a_n}$.`, T`Pour la question 3, par quoi peux-tu minorer $a_{n+1}$ ?`],
      corrige: [
        T`<strong>1.</strong> Par récurrence. C'est vrai pour $n=0$. Si $0<a_n\leqslant b_n$, alors $a_{n+1}>0$ et $b_{n+1}-a_{n+1}=\frac{a_n-2\sqrt{a_nb_n}+b_n}{2}=\frac{(\sqrt{b_n}-\sqrt{a_n})^2}{2}\geqslant0$. Donc $0<a_{n+1}\leqslant b_{n+1}$.`,
        T`<strong>2.</strong> Comme $b_n\geqslant a_n>0$, $a_{n+1}=\sqrt{a_nb_n}\geqslant\sqrt{a_n^2}=a_n$. Et $b_{n+1}-b_n=\frac{a_n-b_n}{2}\leqslant0$.`,
        T`<strong>3.</strong> $a_{n+1}\geqslant a_n$, donc $b_{n+1}-a_{n+1}\leqslant b_{n+1}-a_n=\frac{b_n-a_n}{2}$. Par récurrence, $0\leqslant b_n-a_n\leqslant\frac{b_0-a_0}{2^n}$, donc $b_n-a_n\to0$.`,
        T`Les suites sont adjacentes : elles convergent vers la même limite, appelée moyenne arithmético-géométrique de $a_0$ et $b_0$.`
      ],
      bareme: [[3, "Question 1 : je fais une récurrence complète, avec un carré."], [3, "Question 2 : je donne les deux sens de variation, avec le signe des nombres."], [2, T`Question 3 : je minore $a_{n+1}$ par $a_n$.`], [2, "Je cite le théorème des suites adjacentes, avec ses trois hypothèses."]] },
    { id: "nombre-e", titre: T`Une suite pour le nombre $e$`, minutes: 30,
      enonce: T`Pour $n\geqslant1$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{k!}$ et $v_n=u_n+\frac{1}{n\times n!}$.<br>1. Montrer que $(u_n)$ et $(v_n)$ sont adjacentes, et même strictement monotones.<br>2. On admet que leur limite commune est $e$. Montrer que $e$ est irrationnel. On pourra supposer $e=\frac{p}{q}$ et regarder le rang $n=q$.`,
      indices: [T`Pour le sens de $(v_n)$, réduis au même dénominateur $n(n+1)\times(n+1)!$.`, T`Pour $n=q$, par quel entier multiplier l'encadrement $u_q<e<v_q$ pour n'avoir que des entiers aux extrémités ?`, "Combien y a-t-il d'entiers strictement compris entre deux entiers consécutifs ?"],
      corrige: [
        T`<strong>1.</strong> $u_{n+1}-u_n=\frac{1}{(n+1)!}>0$. Puis $v_{n+1}-v_n=\frac{1}{(n+1)!}+\frac{1}{(n+1)(n+1)!}-\frac{1}{n\times n!}=\frac{n(n+1)+n-(n+1)^2}{n(n+1)(n+1)!}=\frac{-1}{n(n+1)(n+1)!}<0$.`,
        T`Enfin $v_n-u_n=\frac{1}{n\times n!}\to0$ : les suites sont adjacentes. Comme elles sont strictement monotones, $u_n<e<v_n$ pour tout $n\geqslant1$.`,
        T`<strong>2.</strong> Supposons $e=\frac{p}{q}$ avec $p$ et $q$ entiers, $q\geqslant1$. On multiplie $u_q<e<u_q+\frac{1}{q\times q!}$ par $q\times q!$ : $q\,q!\,u_q<p\,q!<q\,q!\,u_q+1$.`,
        T`$q!\,u_q=\sum_{k=0}^{q}\frac{q!}{k!}$ est un entier, car $k!$ divise $q!$ pour $k\leqslant q$. Donc $A=q\,q!\,u_q$ est un entier, et l'entier $p\,q!$ est strictement compris entre $A$ et $A+1$ : c'est impossible. Donc $e$ est irrationnel.`
      ],
      bareme: [[1, T`Je donne le sens de $(u_n)$.`], [3, T`Je calcule $v_{n+1}-v_n$ et j'en donne le signe.`], [1, "Je vérifie la limite de la différence."], [1, T`Je justifie l'encadrement strict de $e$.`], [2, T`Je multiplie par $q\times q!$ au rang $n=q$.`], [2, "Je justifie que les nombres obtenus sont des entiers et je conclus."]] }
  ]
},
/* ================================================================== 5.4 */
"extraites": {
  exos: [
    { niv: 1, nom: "Limite d'une suite extraite", gen(r) {
      const a = r.ent(-4, 5), b = r.nz(1, 5), c = r.ent(1, 4), pair = r.oui();
      return {
        enonce: T`$u_n=\frac{\left(${a}+${b === 1 ? "" : b}(-1)^n\right)n}{n+${c}}$. Quelle est la limite de la suite extraite $(u_{${pair ? "2n" : "2n+1"}})$ ?`,
        attendu: LIM(pair ? a + b : a - b, [er(String(pair ? a - b : a + b), T`C'est la limite pour l'autre parité. Que vaut $(-1)^{${pair ? "2n" : "2n+1"}}$ ?`)]),
        indices: [T`Que vaut $(-1)^{${pair ? "2n" : "2n+1"}}$ ?`],
        correction: T`$(-1)^{${pair ? "2n" : "2n+1"}}=${pair ? 1 : -1}$, donc $u_{${pair ? "2n" : "2n+1"}}=${pn(pair ? a + b : a - b)}\times\frac{${pair ? "2n" : "2n+1"}}{${pair ? "2n+" + c : "2n+" + (c + 1)}}\to${pair ? a + b : a - b}$. Comme l'autre parité donne $${pair ? a - b : a + b}$, la suite $(u_n)$ diverge.`
      };
    } },
    { niv: 1, nom: "Extraction ou pas ?", gen(r) {
      const a = r.ent(2, 5), b = r.ent(1, 6);
      const bon = r.choix([T`$\varphi(n)=${a}n+${b}$`, T`$\varphi(n)=n^2$`, T`$\varphi(n)=2^n$`, T`$\varphi(n)=n^2+${a}n$`]);
      const faux = r.melange([
        [T`$\varphi(n)=n+(-1)^n$`, T`$\varphi(0)=1$ et $\varphi(1)=0$ : cette fonction n'est pas croissante.`],
        [T`$\varphi(n)=${b + 4}$`, "Une fonction constante répète toujours le même terme."],
        [T`$\varphi(n)=\left\lfloor\frac{n}{2}\right\rfloor$`, T`$\varphi(0)=\varphi(1)=0$ : la croissance n'est pas stricte, les termes sont répétés.`],
        [T`$\varphi(n)=(n-${a})^2$`, T`$\varphi(0)=${a * a}$ et $\varphi(${a})=0$ : cette fonction commence par décroître.`]
      ]).slice(0, 3);
      return choixMultiple(r, T`Laquelle de ces fonctions définit une suite extraite $(u_{\varphi(n)})$ ?`, bon, faux,
        T`Il faut une fonction <strong>strictement croissante</strong> de $\mathbb{N}$ dans $\mathbb{N}$ : ici, ${bon}.`, [T`Calcule $\varphi(0)$, $\varphi(1)$, $\varphi(2)$… Les valeurs augmentent-elles strictement ?`]);
    } },
    { niv: 1, nom: "Le bon indice", gen(r) {
      const a = r.ent(2, 6), b = r.ent(0, 5), v = poly(a, b);
      return {
        enonce: T`On pose $v_n=u_{${v}}$. Alors $v_{n+1}=u_p$ : donne $p$ en fonction de $n$.`,
        attendu: { type: "expr", valeur: poly(a, a + b), forme: "developpee", lettre: "n", prefixe: "p=", erreurs: [er(poly(a, b + 1), T`C'est l'indice de $u_n$ qui augmente de $1$, pas celui de $v_n$ : remplace $n$ par $n+1$ partout.`)] },
        indices: [T`Dans l'expression $${v}$, par quoi faut-il remplacer $n$ ?`],
        correction: T`On remplace $n$ par $n+1$ : $p=${a}(n+1)${plus(b)}=${poly(a, a + b)}$.`
      };
    } },
    { niv: 1, nom: "Suites trigonométriques", gen(r) {
      const d = r.choix([2, 3, 4, 6]), k = r.ent(1, 2 * d - 1), g = pgcd(k, d);
      const an = k / g, ad = d / g, ang = (an === 1 ? "" : an) + T`\pi`, angle = ad === 1 ? ang : T`\frac{${ang}}{${ad}}`;
      const val = { 1: "-1", 2: "0" }, c = Math.cos(k * Math.PI / d);
      const tex = Math.abs(c) < 1e-9 ? "0" : Math.abs(c + 1) < 1e-9 ? "-1" : (c < 0 ? "-" : "") + (Math.abs(Math.abs(c) - .5) < 1e-9 ? T`\frac{1}{2}` : Math.abs(Math.abs(c) - Math.SQRT1_2) < 1e-9 ? T`\frac{\sqrt{2}}{2}` : T`\frac{\sqrt{3}}{2}`);
      return {
        enonce: T`$u_n=\cos\left(\frac{n\pi}{${d}}\right)$. La suite extraite $(u_{${2 * d}n+${k}})$ est constante. Quelle est sa valeur ?`,
        attendu: RE(tex, [], { msgFaux: "Simplifie d'abord l'angle : un multiple entier de 2π ne change pas le cosinus." }),
        indices: [T`Que vaut $\frac{(${2 * d}n+${k})\pi}{${d}}$ à un multiple de $2\pi$ près ?`],
        correction: T`$\frac{(${2 * d}n+${k})\pi}{${d}}=2n\pi+${angle}$, donc $u_{${2 * d}n+${k}}=\cos\left(${angle}\right)=${tex}$. Et $u_{${2 * d}n}=1$ : la suite $(u_n)$ diverge.`
      };
    } },
    { niv: 2, nom: "Sommes partielles alternées", gen(r) {
      if (r.oui()) return {
        enonce: T`$S_n=\sum_{k=1}^{n}\frac{(-1)^{k+1}}{k}$. Calcule $S_{2n+2}-S_{2n}$ en fonction de $n$.`,
        attendu: FN(T`\frac{1}{2n+1}-\frac{1}{2n+2}`, [er(T`-\frac{1}{2n+2}`, T`Entre $S_{2n}$ et $S_{2n+2}$, il y a deux termes de plus.`), er(T`-\frac{1}{2n+1}+\frac{1}{2n+2}`, T`Vérifie le signe : que vaut $(-1)^{k+1}$ pour $k=2n+1$ ?`)]),
        indices: [T`Quels termes y a-t-il en plus dans $S_{2n+2}$ ?`, T`Quel est le signe du terme de rang $2n+1$ ?`],
        correction: T`$S_{2n+2}-S_{2n}=\frac{(-1)^{2n+2}}{2n+1}+\frac{(-1)^{2n+3}}{2n+2}=\frac{1}{2n+1}-\frac{1}{2n+2}>0$ : la suite $(S_{2n})$ est croissante.`
      };
      return {
        enonce: T`$S_n=\sum_{k=0}^{n}\frac{(-1)^{k}}{2k+1}$. Calcule $S_{2n+2}-S_{2n}$ en fonction de $n$.`,
        attendu: FN(T`\frac{1}{4n+5}-\frac{1}{4n+3}`, [er(T`\frac{1}{4n+5}`, T`Entre $S_{2n}$ et $S_{2n+2}$, il y a deux termes de plus.`), er(T`\frac{1}{4n+3}-\frac{1}{4n+5}`, T`Vérifie le signe : que vaut $(-1)^{k}$ pour $k=2n+1$ ?`)]),
        indices: [T`Quels termes y a-t-il en plus dans $S_{2n+2}$ ?`, T`Que vaut $2k+1$ pour $k=2n+1$ ?`],
        correction: T`$S_{2n+2}-S_{2n}=\frac{(-1)^{2n+1}}{2(2n+1)+1}+\frac{(-1)^{2n+2}}{2(2n+2)+1}=\frac{1}{4n+5}-\frac{1}{4n+3}<0$ : la suite $(S_{2n})$ est décroissante.`
      };
    } },
    { niv: 2, nom: "Vrai ou faux", gen: r => vraiFaux(r, [
      [T`Si $(u_{2n})$ et $(u_{2n+1})$ convergent, alors $(u_n)$ converge.`, false, T`$u_n=(-1)^n$ : les deux suites extraites convergent, vers $1$ et vers $-1$. Il faut la même limite.`],
      [T`Si $(u_{2n})$, $(u_{2n+1})$ et $(u_{3n})$ convergent, alors $(u_n)$ converge.`, true, T`$(u_{6n})$ est extraite de $(u_{2n})$ et de $(u_{3n})$ ; $(u_{6n+3})$ est extraite de $(u_{2n+1})$ et de $(u_{3n})$. Les trois limites sont donc égales, et les rangs pairs et impairs suffisent pour conclure.`],
      [T`Si $u_{2n}\to\ell$ et $u_{4n}\to\ell$, alors $u_n\to\ell$.`, false, T`$(u_{4n})$ est extraite de $(u_{2n})$ : elle n'apprend rien de plus. On ne sait rien des rangs impairs.`],
      [T`Si $u_{2n}\to+\infty$, alors $(u_n)$ ne converge pas.`, true, T`Si $(u_n)$ convergeait vers un réel, toutes ses suites extraites convergeraient vers ce réel.`],
      [T`Une suite croissante dont une suite extraite converge est convergente.`, true, T`Elle a une limite, finie ou $+\infty$, et ses suites extraites ont la même. Cette limite est donc finie.`],
      [T`Toute suite extraite d'une suite bornée est bornée.`, true, T`Si $|u_n|\leqslant M$ pour tout $n$, c'est vrai en particulier pour les rangs $\varphi(n)$.`],
      [T`Toute suite extraite d'une suite divergente est divergente.`, false, T`$u_n=(-1)^n$ diverge, mais $(u_{2n})$ est constante.`],
      [T`$(u_{n+1})$ est une suite extraite de $(u_n)$.`, true, T`$\varphi(n)=n+1$ est strictement croissante de $\mathbb{N}$ dans $\mathbb{N}$.`]
    ]) }
  ],
  rediger: [
    { id: "monotone-extraite", titre: "Suite monotone et suite extraite", minutes: 10,
      enonce: T`Soit $(u_n)$ une suite croissante qui possède une suite extraite convergente. Montrer que $(u_n)$ converge.`,
      indices: ["Que dit le théorème de la limite monotone sur une suite croissante ?", T`Pourquoi le cas $u_n\to+\infty$ est-il impossible ici ?`],
      corrige: [
        T`$(u_n)$ est croissante. D'après le théorème de la limite monotone, elle converge ou elle tend vers $+\infty$.`,
        T`Si elle tendait vers $+\infty$, toutes ses suites extraites tendraient vers $+\infty$. Or l'une d'elles converge vers un réel : c'est impossible.`,
        T`Donc $(u_n)$ converge, et sa limite est celle de la suite extraite.`
      ],
      bareme: [[4, "Je cite le théorème de la limite monotone, avec ses deux cas."], [4, "J'élimine le cas de la limite infinie avec les suites extraites."], [2, "Je conclus clairement."]] },
    { id: "alternee", titre: "Sommes alternées", minutes: 25,
      enonce: T`Soit $(a_n)$ une suite décroissante qui tend vers $0$. On pose $S_n=\sum_{k=0}^{n}(-1)^ka_k$.<br>1. Montrer que $(S_{2n})$ et $(S_{2n+1})$ sont adjacentes.<br>2. En déduire que $(S_n)$ converge.<br>3. On note $S$ sa limite. Montrer que $|S-S_{2n}|\leqslant a_{2n+1}$ pour tout $n$.`,
      indices: [T`Que vaut $S_{2n+2}-S_{2n}$ ? Quel est son signe ?`, T`Quel théorème permet de passer de $(S_{2n})$ et $(S_{2n+1})$ à $(S_n)$ ?`, T`Où se place $S$ par rapport à $S_{2n}$ et à $S_{2n+1}$ ?`],
      corrige: [
        T`<strong>1.</strong> $S_{2n+2}-S_{2n}=a_{2n+2}-a_{2n+1}\leqslant0$, car $(a_n)$ est décroissante : $(S_{2n})$ est décroissante.`,
        T`$S_{2n+3}-S_{2n+1}=-a_{2n+3}+a_{2n+2}\geqslant0$ : $(S_{2n+1})$ est croissante. Et $S_{2n}-S_{2n+1}=a_{2n+1}\to0$. Les deux suites sont adjacentes.`,
        T`<strong>2.</strong> Elles convergent vers une même limite $S$. Comme les rangs pairs et les rangs impairs donnent la même limite, $(S_n)$ converge vers $S$.`,
        T`<strong>3.</strong> D'après le théorème des suites adjacentes, $S_{2n+1}\leqslant S\leqslant S_{2n}$. Donc $0\leqslant S_{2n}-S\leqslant S_{2n}-S_{2n+1}=a_{2n+1}$.`
      ],
      bareme: [[4, "Je montre les deux sens de variation."], [1, "Je calcule la différence et sa limite."], [2, "Je cite le théorème des suites adjacentes, puis celui des rangs pairs et impairs."], [3, T`J'encadre $S$ et j'en déduis la majoration.`]] },
    { id: "adherence", mpsi: true, titre: "Une seule limite possible", minutes: 25,
      enonce: T`Soit $(u_n)$ une suite réelle bornée. On suppose que toutes ses suites extraites convergentes ont la même limite $\ell$. Montrer que $(u_n)$ converge vers $\ell$.`,
      indices: [T`Raisonne par l'absurde : comment écrire « $(u_n)$ ne converge pas vers $\ell$ » avec des quantificateurs ?`, T`Peux-tu fabriquer une suite extraite dont tous les termes restent loin de $\ell$ ?`, "Cette suite extraite est bornée : quel théorème lui appliquer ?"],
      corrige: [
        T`Supposons que $(u_n)$ ne converge pas vers $\ell$ : il existe $\varepsilon>0$ tel que, pour tout $N$, il existe $n\geqslant N$ avec $|u_n-\ell|>\varepsilon$.`,
        T`On choisit $\varphi(0)$ tel que $|u_{\varphi(0)}-\ell|>\varepsilon$, puis, $\varphi(k)$ étant choisi, un indice $\varphi(k+1)\geqslant\varphi(k)+1$ tel que $|u_{\varphi(k+1)}-\ell|>\varepsilon$. On obtient une suite extraite dont tous les termes sont à une distance de $\ell$ supérieure à $\varepsilon$.`,
        T`Cette suite extraite est bornée. D'après le théorème de Bolzano-Weierstrass, on peut en extraire une suite convergente. C'est encore une suite extraite de $(u_n)$ : par hypothèse, sa limite est $\ell$.`,
        T`Mais en passant à la limite dans l'inégalité, $|\ell-\ell|\geqslant\varepsilon$ : c'est absurde. Donc $u_n\to\ell$.`
      ],
      bareme: [[2, "J'écris correctement la négation de la convergence."], [3, "Je construis une suite extraite, avec des indices strictement croissants."], [3, "J'applique Bolzano-Weierstrass à cette suite extraite."], [2, "J'obtiens la contradiction en passant à la limite."]] }
  ]
},
/* ================================================================== 5.5 */
"recurrences-lineaires": {
  exos: [
    { niv: 1, nom: "Solution constante", gen(r) {
      const a = r.choix([Q(2), Q(3), Q(-1), Q(-2), Q(4), Q(1, 2), Q(1, 3), Q(2, 3), Q(-1, 2)]), c = r.nz(-6, 6) * (a.d === 1 ? 1 : a.d), b = qMul(Q(c), qSub(Q(1), a));
      const ta = a.d === 1 && a.n === -1 ? "-" : texQ(a), tb = (b.n < 0 ? "-" : "+") + texQ(Q(Math.abs(b.n), b.d));
      return {
        enonce: T`Quelle suite constante vérifie $u_{n+1}=${ta}u_n${tb}$ ? Donne sa valeur $c$.`,
        attendu: NB(c, [er(texQ(b), T`C'est le terme constant de la relation. Remplace $u_n$ et $u_{n+1}$ par $c$.`)], { prefixe: "c=" }),
        indices: [T`Que devient la relation si $u_n$ et $u_{n+1}$ valent tous les deux $c$ ?`],
        correction: T`$c=${ta}c${tb}$ équivaut à $${{ "1": "", "-1": "-" }[texQ(qSub(Q(1), a))] ?? texQ(qSub(Q(1), a))}c=${texQ(b)}$, donc $c=${c}$.`
      };
    } },
    { niv: 1, nom: "Terme général", gen(r) {
      const a = r.choix([2, 3, 4, -2]), c = r.nz(-4, 4), d = r.nz(-3, 5), u0 = c + d, b = c * (1 - a);
      const an = T`${pn(a)}^{n}`, dn = d === 1 ? an : d === -1 ? "-" + an : T`${d}\times${an}`;
      return {
        enonce: T`$u_0=${u0}$ et $u_{n+1}=${a}u_n${plus(b)}$. Exprime $u_n$ en fonction de $n$.`,
        attendu: FN(dn + plus(c), [...(u0 !== d && u0 !== 0 ? [er(T`${u0}\times${an}${plus(c)}`, T`C'est $u_n-c$ qui est géométrique : son premier terme est $u_0-c$.`)] : []), er(dn, T`Tu as trouvé $u_n-c$. Il reste à revenir à $u_n$.`)], { prefixe: "u_n=", points: [0, 1, 2, 3, 4, 5] }),
        indices: [T`Quelle est la solution constante $c$ ?`, T`Quelle est la nature de la suite $(u_n-c)$ ? Quel est son premier terme ?`],
        correction: T`Solution constante : $c=${a}c${plus(b)}$ donne $c=${c}$. La suite $(u_n${plus(-c)})$ est géométrique de raison $${a}$ et de premier terme $${d}$. Donc $u_n=${dn}${plus(c)}$.`
      };
    } },
    { niv: 1, nom: "Limite", gen(r) {
      const q = r.ent(2, 5), p = r.hors(-(q - 1), q - 1, [0]), a = Q(p, q), c = r.nz(-4, 5) * a.d, b = qMul(Q(c), qSub(Q(1), a)), u0 = r.hors(-6, 9, [c, 0]);
      const ta = texQ(a), tb = (b.n < 0 ? "-" : "+") + texQ(Q(Math.abs(b.n), b.d));
      return {
        enonce: T`$u_0=${u0}$ et $u_{n+1}=${ta}u_n${tb}$. Quelle est la limite de $(u_n)$ ?`,
        attendu: LIM(c, [er("0", T`C'est $u_n-c$ qui tend vers $0$, pas $u_n$.`), er(texQ(b), "C'est le terme constant de la relation, pas la limite.")]),
        indices: [T`Quelle est la solution constante $c$ ?`, T`Que tend à faire $\left(${ta}\right)^n$ ?`],
        correction: T`La solution constante est $c=${c}$ et $u_n=\left(${ta}\right)^n\times${pn(u0 - c)}${plus(c)}$. Comme $\left|${ta}\right|<1$, $u_n\to${c}$.`
      };
    } },
    { niv: 1, nom: "Équation caractéristique", gen(r) {
      const p = r.nz(-4, 4), q = r.hors(-5, 5, [0, p, -p]), a = p + q, b = -p * q;
      return {
        enonce: T`Résous l'équation caractéristique associée à $u_{n+2}=${coef(a, "u_{n+1}")}${b < 0 ? "-" : "+"}${coef(Math.abs(b), "u_n")}$.`,
        attendu: { type: "solutions", valeur: `${p};${q}`, lettre: "r", erreurs: [er(`${-p};${-q}`, T`Vérifie les signes : l'équation est $r^2=${coef(a, "r")}${plus(b)}$.`)] },
        indices: [T`Par quoi remplace-t-on $u_{n+2}$, $u_{n+1}$ et $u_n$ ?`, "Peux-tu trouver deux nombres dont tu connais la somme et le produit ?"],
        correction: T`$r^2=${coef(a, "r")}${plus(b)}$, soit $${texPoly({ 2: 1, 1: -a, 0: -b }, "r")}=0$. Les racines sont $${p}$ et $${q}$ (somme $${a}$, produit $${p * q}$).`
      };
    } },
    { niv: 2, nom: "Ordre 2, racines distinctes", gen(r) {
      const p = r.choix([-2, -1, 1, 2]), q = r.choix([2, 3, 4, -3].filter(v => v !== p && v !== -p)), l = r.nz(-3, 3), m = r.nz(-3, 3), a = p + q, b = -p * q;
      const pw = (k, x, tete) => { const v = x === 1 ? "1" : `${pn(x)}^{n}`; if (x === 1) return tete ? String(k) : plus(k); return (k < 0 ? "-" : tete ? "" : "+") + (Math.abs(k) === 1 ? "" : Math.abs(k) + T`\times`) + v; };
      const f = pw(m, q, true) + pw(l, p, false);
      return {
        enonce: T`$u_0=${l + m}$, $u_1=${l * p + m * q}$ et $u_{n+2}=${coef(a, "u_{n+1}")}${b < 0 ? "-" : "+"}${coef(Math.abs(b), "u_n")}$. Exprime $u_n$ en fonction de $n$.`,
        attendu: FN(f, l !== m ? [er(pw(l, q, true) + pw(m, p, false), "Tu as échangé les deux constantes : vérifie ton système avec le terme de rang 1.")] : [], { prefixe: "u_n=", points: [0, 1, 2, 3, 4, 5] }),
        indices: ["Quelles sont les racines de l'équation caractéristique ?", T`Quel système obtiens-tu avec $u_0$ et $u_1$ ?`],
        correction: T`Les racines de $${texPoly({ 2: 1, 1: -a, 0: -b }, "r")}=0$ sont $${p}$ et $${q}$. Donc $u_n=\lambda\times${pn(p)}^n+\mu\times${pn(q)}^n$, avec $\lambda+\mu=${l + m}$ et $${coef(p, T`\lambda`)}${q < 0 ? "-" : "+"}${coef(Math.abs(q), T`\mu`)}=${l * p + m * q}$. On trouve $\lambda=${l}$ et $\mu=${m}$ : $u_n=${f}$.`
      };
    } },
    { niv: 2, nom: "Ordre 2, racine double", gen(r) {
      const p = r.choix([2, 3, -1, -2]), l = r.nz(-3, 4), m = r.nz(-3, 3), a = 2 * p, b = -p * p;
      const par = texPoly({ 1: m, 0: l }, "n");
      return {
        enonce: T`$u_0=${l}$, $u_1=${(l + m) * p}$ et $u_{n+2}=${coef(a, "u_{n+1}")}-${coef(-b, "u_n")}$. Exprime $u_n$ en fonction de $n$.`,
        attendu: FN(T`(${par})\times${pn(p)}^{n}`, [], { prefixe: "u_n=", points: [0, 1, 2, 3, 4, 5], msgFaux: "Ce n'est pas la bonne expression : teste ta formule pour n = 0 et n = 1." }),
        indices: ["Combien de racines l'équation caractéristique a-t-elle ?", "Quelle est la forme générale dans ce cas ?"],
        correction: T`$${texPoly({ 2: 1, 1: -a, 0: -b }, "r")}=(r${plus(-p)})^2$ : racine double $${p}$. Donc $u_n=(\lambda+\mu n)\times${pn(p)}^n$, avec $\lambda=${l}$ et $${coef(p, T`(\lambda+\mu)`)}=${(l + m) * p}$, d'où $\mu=${m}$. Ainsi $u_n=\left(${par}\right)\times${pn(p)}^{n}$.`
      };
    } },
    { niv: 2, nom: "Ordre 2, racines complexes", gen(r) {
      const c = r.choix([
        { a: 2, b: -2, rho: T`\left(\sqrt{2}\right)^{n}`, th: T`\frac{n\pi}{4}`, u1: (l, m) => l + m, rac: T`1\pm i=\sqrt{2}\,e^{\pm i\frac{\pi}{4}}`, eq: T`\lambda+\mu` },
        { a: 4, b: -8, rho: T`\left(2\sqrt{2}\right)^{n}`, th: T`\frac{n\pi}{4}`, u1: (l, m) => 2 * (l + m), rac: T`2\pm 2i=2\sqrt{2}\,e^{\pm i\frac{\pi}{4}}`, eq: T`2(\lambda+\mu)` },
        { a: 0, b: -1, rho: "", th: T`\frac{n\pi}{2}`, u1: (l, m) => m, rac: T`\pm i=e^{\pm i\frac{\pi}{2}}`, eq: T`\mu` },
        { a: 0, b: -4, rho: "2^{n}", th: T`\frac{n\pi}{2}`, u1: (l, m) => 2 * m, rac: T`\pm 2i=2e^{\pm i\frac{\pi}{2}}`, eq: T`2\mu` }
      ]), l = r.nz(-3, 4), m = r.nz(-3, 4);
      const t = (k, f, tete) => (k < 0 ? "-" : tete ? "" : "+") + (Math.abs(k) === 1 ? "" : Math.abs(k)) + T`${f}\left(${c.th}\right)`;
      const corps = t(l, T`\cos`, true) + t(m, T`\sin`, false), f = c.rho ? T`${c.rho}\left(${corps}\right)` : corps;
      return {
        enonce: T`$u_0=${l}$, $u_1=${c.u1(l, m)}$ et $u_{n+2}=${c.a ? coef(c.a, "u_{n+1}") : ""}-${coef(-c.b, "u_n")}$. Exprime $u_n$ en fonction de $n$, avec un cosinus et un sinus.`,
        attendu: FN(f, [], { prefixe: "u_n=", points: [0, 1, 2, 3, 4, 5, 6, 7], msgFaux: "Ce n'est pas la bonne expression : teste ta formule pour n = 0 et n = 1." }),
        indices: ["Quelles sont les racines complexes de l'équation caractéristique ?", "Quel est leur module ? leur argument ?"],
        correction: T`$${texPoly({ 2: 1, 1: -c.a, 0: -c.b }, "r")}=0$ a pour racines $${c.rac}$. Donc $u_n=${c.rho}\left(\lambda\cos\left(${c.th}\right)+\mu\sin\left(${c.th}\right)\right)$, avec $\lambda=u_0=${l}$ et $${c.eq}=u_1=${c.u1(l, m)}$, d'où $\mu=${m}$. Ainsi $u_n=${f}$.`
      };
    } }
  ],
  rediger: [
    { id: "couplees", titre: "Deux suites couplées", minutes: 20,
      enonce: T`On donne $u_0$ et $v_0$ réels et, pour tout $n$, $u_{n+1}=\frac{2u_n+v_n}{3}$ et $v_{n+1}=\frac{u_n+2v_n}{3}$.<br>1. Étudier les suites de termes généraux $s_n=u_n+v_n$ et $d_n=u_n-v_n$.<br>2. En déduire $u_n$ et $v_n$ en fonction de $n$, puis leurs limites.`,
      indices: [T`Calcule $s_{n+1}$ et $d_{n+1}$. Reconnais-tu des suites connues ?`, T`Comment retrouver $u_n$ et $v_n$ à partir de $s_n$ et $d_n$ ?`],
      corrige: [
        T`<strong>1.</strong> $s_{n+1}=\frac{3u_n+3v_n}{3}=s_n$ : $(s_n)$ est constante, égale à $u_0+v_0$. $d_{n+1}=\frac{u_n-v_n}{3}=\frac13d_n$ : $(d_n)$ est géométrique de raison $\frac13$, donc $d_n=\frac{u_0-v_0}{3^n}$.`,
        T`<strong>2.</strong> $u_n=\frac{s_n+d_n}{2}=\frac{u_0+v_0}{2}+\frac{u_0-v_0}{2\times3^n}$ et $v_n=\frac{s_n-d_n}{2}=\frac{u_0+v_0}{2}-\frac{u_0-v_0}{2\times3^n}$.`,
        T`Comme $\frac{1}{3^n}\to0$, les deux suites convergent vers $\frac{u_0+v_0}{2}$, la moyenne des deux valeurs de départ.`
      ],
      bareme: [[2, T`Je montre que $(s_n)$ est constante.`], [3, T`Je montre que $(d_n)$ est géométrique et je donne $d_n$.`], [3, T`J'en déduis $u_n$ et $v_n$.`], [2, "Je donne les deux limites, avec une justification."]] },
    { id: "mots", titre: "Compter des mots", minutes: 30,
      enonce: T`On écrit des mots avec les lettres A et B. On note $w_n$ le nombre de mots de $n$ lettres qui ne contiennent jamais deux A à la suite, avec $w_0=1$ (le mot vide).<br>1. Calculer $w_1$, $w_2$ et $w_3$.<br>2. Montrer que $w_{n+2}=w_{n+1}+w_n$ pour tout $n$.<br>3. Exprimer $w_n$ en fonction de $n$. On posera $\alpha=\frac{1+\sqrt{5}}{2}$ et $\beta=\frac{1-\sqrt{5}}{2}$.`,
      indices: ["Pour la relation, trie les mots selon leur dernière lettre.", "Si un mot finit par A, que sait-on de l'avant-dernière lettre ?", T`Quelles relations simples y a-t-il entre $\alpha$ et $\beta$ (somme, produit, carrés) ?`],
      corrige: [
        T`<strong>1.</strong> $w_1=2$ (A, B). $w_2=3$ (AB, BA, BB). $w_3=5$ (ABA, ABB, BAB, BBA, BBB).`,
        T`<strong>2.</strong> Un mot valable de $n+2$ lettres finit par B ou par A. S'il finit par B, les $n+1$ premières lettres forment n'importe quel mot valable : $w_{n+1}$ choix. S'il finit par A, l'avant-dernière lettre est B, et les $n$ premières forment n'importe quel mot valable : $w_n$ choix. Donc $w_{n+2}=w_{n+1}+w_n$.`,
        T`<strong>3.</strong> $r^2=r+1$ a pour racines $\alpha$ et $\beta$. Donc $w_n=\lambda\alpha^n+\mu\beta^n$, avec $\lambda+\mu=1$ et $\lambda\alpha+\mu\beta=2$. Comme $\alpha-\beta=\sqrt{5}$, $\lambda=\frac{2-\beta}{\sqrt{5}}$ et $\mu=\frac{\alpha-2}{\sqrt{5}}$.`,
        T`Or $\alpha+\beta=1$ et $\alpha^2=\alpha+1$, donc $2-\beta=1+\alpha=\alpha^2$. De même, $\alpha-2=-(1+\beta)=-\beta^2$. Ainsi $w_n=\frac{\alpha^{n+2}-\beta^{n+2}}{\sqrt{5}}$. Vérification : $w_0=\frac{\alpha^2-\beta^2}{\sqrt{5}}=\alpha+\beta=1$.`
      ],
      bareme: [[1, "Je liste les mots pour les petites valeurs."], [4, "Je justifie la relation en triant les mots selon la dernière lettre."], [2, "Je donne la forme générale avec l'équation caractéristique."], [3, "Je résous le système et je vérifie sur un terme."]] }
  ]
},
/* ================================================================== 5.6 */
"recurrentes": {
  exos: [
    { niv: 1, nom: "Points fixes", gen(r) {
      const p = r.ent(-3, 2), q = r.ent(p + 1, 5), c = r.hors(-5, 6, [-p, -q, 0, -p - q]), a = c + p + q, b = -p * q;
      return {
        enonce: T`Résous $f(\ell)=\ell$ pour $f:x\mapsto\frac{${poly(a, b, "x")}}{x${plus(c)}}$.`,
        attendu: { type: "solutions", valeur: `${p};${q}`, lettre: T`l`, erreurs: [] },
        indices: ["Peux-tu te ramener à une équation du second degré ?"],
        correction: T`Pour $\ell\neq${-c}$, $f(\ell)=\ell$ équivaut à $${poly(a, b, T`\ell`)}=\ell^2${c === 1 ? "+" : c === -1 ? "-" : plus(c)}\ell$, soit $${texPoly({ 2: 1, 1: c - a, 0: -b }, T`\ell`)}=0$. Les solutions sont $${p}$ et $${q}$. Ce sont les seules limites possibles d'une suite définie par $u_{n+1}=f(u_n)$.`
      };
    } },
    { niv: 1, nom: "Trouver la limite", gen(r) {
      const m = r.ent(2, 9), k = m * (m - 1);
      return {
        enonce: T`$u_0=0$ et $u_{n+1}=\sqrt{${k}+u_n}$. On admet que $(u_n)$ converge. Quelle est sa limite ?`,
        attendu: LIM(m, [er(String(1 - m), T`Les termes de la suite sont positifs : la limite peut-elle être négative ?`), er(T`\sqrt{${k}}`, T`C'est $u_1$. La limite vérifie une équation : laquelle ?`)]),
        indices: [T`Quelle équation la limite $\ell$ vérifie-t-elle ?`, "Les deux solutions de l'équation sont-elles possibles ?"],
        correction: T`La fonction $x\mapsto\sqrt{${k}+x}$ est continue, donc $\ell=\sqrt{${k}+\ell}$ : $\ell^2-\ell-${k}=0$, c'est-à-dire $(\ell-${m})(\ell+${m - 1})=0$. Tous les termes sont positifs, donc $\ell\geqslant0$ et $\ell=${m}$.`
      };
    } },
    { niv: 1, nom: "Intervalle stable", gen(r) {
      const m = r.ent(3, 7), k = m * (m - 1);
      return choixMultiple(r, T`Quel intervalle est stable par $f:x\mapsto\sqrt{x+${k}}$ ?`, T`$[0\,;\,${m}]$`, [
        [T`$[0\,;\,${m - 1}]$`, T`$f(${m - 1})=\sqrt{${k + m - 1}}$ est plus grand que $${m - 1}$ : on sort de l'intervalle.`],
        [T`$[0\,;\,1]$`, T`$f(0)=\sqrt{${k}}$ est plus grand que $1$ : on sort de l'intervalle.`],
        [T`$[${m + 1}\,;\,${m + 3}]$`, T`$f(${m + 1})=\sqrt{${k + m + 1}}$ est plus petit que $${m + 1}$ : on sort de l'intervalle.`]
      ], T`$f$ est croissante, $f(0)=\sqrt{${k}}\geqslant0$ et $f(${m})=\sqrt{${m * m}}=${m}$. Donc, si $0\leqslant x\leqslant${m}$, alors $0\leqslant f(x)\leqslant${m}$.`,
        [T`$f$ est croissante : que suffit-il de calculer ?`]);
    } },
    { niv: 1, nom: "Prévoir le comportement", gen(r) {
      const k = r.ent(2, 5);
      const C = ["Croissante et convergente", T`Croissante, tend vers $+\infty$`, "Décroissante et convergente", T`Décroissante, tend vers $-\infty$`];
      const [rel, u0, i, dit] = r.choix([
        [T`u_n^2`, T`\frac{1}{${k}}`, 2, T`Sur $[0\,;\,1]$, stable par $f$, $f(x)-x=x(x-1)\leqslant0$ : la suite est décroissante et minorée par $0$. Elle converge (vers $0$).`],
        [T`u_n^2`, k, 1, T`Sur $[1\,;\,+\infty[$, stable par $f$, $f(x)-x=x(x-1)\geqslant0$ : la suite est croissante. Une limite finie serait supérieure à $${k}$, or les points fixes sont $0$ et $1$. Donc $u_n\to+\infty$.`],
        [T`u_n+e^{-u_n}`, 0, 1, T`$u_{n+1}-u_n=e^{-u_n}>0$ : la suite est croissante. Il n'y a aucun point fixe, donc aucune limite finie possible : $u_n\to+\infty$.`],
        [T`u_n-u_n^2`, T`\frac12`, 2, T`$[0\,;\,1]$ est stable par $f$, et $u_{n+1}-u_n=-u_n^2\leqslant0$ : la suite est décroissante et minorée par $0$. Elle converge (vers $0$).`],
        [T`u_n-u_n^2`, k, 3, T`$u_{n+1}-u_n=-u_n^2\leqslant0$ : la suite est décroissante. $u_1=${k - k * k}<0$, donc elle ne peut pas converger vers $0$, seul point fixe. Donc $u_n\to-\infty$.`],
        [T`\frac{u_n}{2}+1`, k + 1, 2, T`La solution constante est $2$, et $u_n-2=\frac{${k - 1}}{2^n}$ : la suite est décroissante et converge vers $2$.`],
        [T`\frac{u_n}{2}+${k}`, 0, 0, T`La solution constante est $${2 * k}$, et $u_n=${2 * k}-\frac{${2 * k}}{2^n}$ : la suite est croissante et converge vers $${2 * k}$.`]
      ]);
      return {
        enonce: T`$u_0=${u0}$ et $u_{n+1}=${rel}$. Comment se comporte cette suite ?`,
        attendu: { type: "qcm", choix: C, valeur: i, erreurs: C.map((_, j) => j === i ? null : er(j, (j < 2) === (i < 2) ? "Le sens de variation est bon. Cherche les points fixes : une limite finie est-elle possible ?" : T`Étudie le signe de $u_{n+1}-u_n$.`)).filter(Boolean) },
        indices: [T`Quel est le signe de $f(x)-x$ là où se trouvent les termes ?`, "Quels sont les points fixes ?"],
        correction: dit
      };
    } },
    { niv: 2, nom: "Suite homographique", gen(r) {
      const p = r.ent(-3, 1), q = r.ent(p + 1, 4), c = r.hors(-4, 7, [-p, -q, 0, -p - q, -(p + q) / 2]), a = c + p + q, b = -p * q, k = Q(a - p, a - q);
      const moins = (x, v) => v ? `${x}${plus(-v)}` : x;
      return {
        enonce: T`$u_{n+1}=\frac{${coef(a, "u_n")}${plus(b)}}{u_n${plus(c)}}$. Les points fixes sont $${p}$ et $${q}$. Tant que les termes existent, la suite de terme général $w_n=\frac{${moins("u_n", p)}}{${moins("u_n", q)}}$ est géométrique. Quelle est sa raison ?`,
        attendu: NB(texQ(k), [er(texQ(Q(a - q, a - p)), "C'est l'inverse : vérifie quel point fixe est au numérateur.")], { forme: "irreductible" }),
        indices: [T`Calcule $${moins("u_{n+1}", p)}$ en réduisant au même dénominateur.`, T`Peux-tu factoriser le numérateur par $${moins("u_n", p)}$ ?`],
        correction: T`$${moins("u_{n+1}", p)}=\frac{${coef(a - p, p ? `(${moins("u_n", p)})` : "u_n")}}{u_n${plus(c)}}$ et $${moins("u_{n+1}", q)}=\frac{${coef(a - q, q ? `(${moins("u_n", q)})` : "u_n")}}{u_n${plus(c)}}$. En divisant, $w_{n+1}=${texQ(k)}\,w_n$${k.d === 1 && k.n === 1 ? "" : T` : la raison est $${texQ(k)}$`}.`
      };
    } },
    { niv: 2, nom: "Combien d'itérations ?", gen(r) {
      const k = r.choix([2, 3, 4, 10]), p = r.ent(3, 6), but = 10 ** p; let n = 0; while (k ** n < but) n++;
      return {
        enonce: T`Pour tout $n$, $|u_n-\ell|\leqslant\left(\frac{1}{${k}}\right)^n$. Quel est le plus petit $n$ pour lequel cette majoration garantit une précision de $10^{-${p}}$ ?`,
        attendu: NB(n, [er(String(n - 1), T`Vérifie : $${k}^{${n - 1}}$ est-il au moins égal à $10^{${p}}$ ?`)], { prefixe: "n=" }),
        indices: [T`Quelle inégalité obtiens-tu sur $${k}^n$ ?`],
        correction: T`$\frac{1}{${k}^n}\leqslant10^{-${p}}$ équivaut à $${k}^n\geqslant10^{${p}}$, soit $n\geqslant\frac{${p}\ln(10)}{\ln(${k})}${k === 10 ? `=${p}` : T`\approx${(p * Math.LN10 / Math.log(k)).toFixed(2).replace(".", "{,}")}`}$. Le plus petit entier est $${n}$.`
      };
    } },
    { niv: 2, nom: "Vrai ou faux", gen: r => vraiFaux(r, [
      [T`Si $f$ est croissante sur $\mathbb{R}$, alors la suite définie par $u_{n+1}=f(u_n)$ est croissante.`, false, T`$f(x)=\frac{x}{2}$ et $u_0=1$ : la suite est décroissante. $f$ croissante donne seulement une suite monotone.`],
      [T`Si $f$ est continue et n'a qu'un point fixe $\ell$, alors $(u_n)$ converge vers $\ell$.`, false, T`$f(x)=2x$ et $u_0=1$ : le seul point fixe est $0$, et $u_n=2^n$.`],
      [T`Si $f$ est continue sur $\mathbb{R}$ et n'a aucun point fixe, alors $(u_n)$ diverge.`, true, T`Une limite finie serait un point fixe de $f$.`],
      [T`Si $u_1=u_0$, alors la suite est constante.`, true, T`$u_2=f(u_1)=f(u_0)=u_1$, et ainsi de suite par récurrence.`],
      [T`Si $f$ est décroissante sur un intervalle stable, alors $(u_n)$ est décroissante.`, false, T`$f(x)=1-x$ et $u_0=0$ : la suite vaut $0$, $1$, $0$, $1$… Ce sont $(u_{2n})$ et $(u_{2n+1})$ qui sont monotones.`],
      [T`Si $f(x)\geqslant x$ pour tout réel $x$, alors $(u_n)$ est croissante.`, true, T`$u_{n+1}=f(u_n)\geqslant u_n$ pour tout $n$. Aucune hypothèse de monotonie sur $f$ n'est nécessaire.`]
    ]) }
  ],
  rediger: [
    { id: "ln", titre: T`$u_{n+1}=\ln(1+u_n)$`, minutes: 20,
      enonce: T`Soit $u_0>0$ et $u_{n+1}=\ln(1+u_n)$.<br>1. Montrer que la suite est bien définie et que $u_n>0$ pour tout $n$.<br>2. Montrer que $\ln(1+x)<x$ pour tout $x>0$. En déduire le sens de variation de $(u_n)$.<br>3. Montrer que $(u_n)$ converge et déterminer sa limite.`,
      indices: [T`Quel intervalle est stable par $x\mapsto\ln(1+x)$ ?`, T`Quelle fonction étudier pour comparer $\ln(1+x)$ et $x$ ?`, T`Une limite $\ell\geqslant0$ vérifie $\ln(1+\ell)=\ell$. Que dit la question 2 ?`],
      corrige: [
        T`<strong>1.</strong> Si $x>0$, alors $1+x>1$, donc $\ln(1+x)>0$ : $]0\,;\,+\infty[$ est stable par $f:x\mapsto\ln(1+x)$ et contient $u_0$. Par récurrence, $u_n$ existe et $u_n>0$ pour tout $n$.`,
        T`<strong>2.</strong> Soit $g(x)=x-\ln(1+x)$ sur $[0\,;\,+\infty[$. $g'(x)=\frac{x}{1+x}>0$ pour $x>0$, donc $g$ est strictement croissante, et $g(0)=0$. Ainsi $g(x)>0$ pour $x>0$. Comme $u_n>0$, $u_{n+1}-u_n=-g(u_n)<0$ : la suite est strictement décroissante.`,
        T`<strong>3.</strong> $(u_n)$ est décroissante et minorée par $0$ : elle converge vers un réel $\ell\geqslant0$. Comme $f$ est continue en $\ell$, $\ln(1+\ell)=\ell$, c'est-à-dire $g(\ell)=0$. D'après la question 2, cela impose $\ell=0$. Donc $u_n\to0$.`
      ],
      bareme: [[2, "Question 1 : je donne un intervalle stable et je fais une récurrence."], [3, "Question 2 : j'étudie une fonction auxiliaire."], [1, "J'en déduis le sens de variation."], [2, "Question 3 : je prouve la convergence avant de chercher la limite."], [2, "Je résous l'équation du point fixe et je conclus."]] },
    { id: "inverse", titre: T`$u_{n+1}=\frac{1}{1+u_n}$`, minutes: 25,
      enonce: T`Soit $u_0=1$ et $u_{n+1}=\frac{1}{1+u_n}$. On pose $f(x)=\frac{1}{1+x}$.<br>1. Montrer que $I=\left[\frac12\,;\,1\right]$ est stable par $f$.<br>2. Montrer que $f$ a un seul point fixe $\ell$ dans $I$ et le calculer.<br>3. Montrer que $|f(x)-\ell|\leqslant\frac49|x-\ell|$ pour tout $x\in I$.<br>4. Conclure. À partir de quel rang est-on sûr que $|u_n-\ell|\leqslant10^{-3}$ ?`,
      indices: [T`$f$ est décroissante : que deviennent les bornes de $I$ ?`, T`Pour la question 3, remplace $\ell$ par $f(\ell)$ dans $f(x)-\ell$. Que reste-t-il après réduction ?`, T`Quel est le plus petit dénominateur possible quand $x$ et $\ell$ sont dans $I$ ?`],
      corrige: [
        T`<strong>1.</strong> $f$ est décroissante sur $I$, $f\left(\frac12\right)=\frac23$ et $f(1)=\frac12$. Pour $x\in I$, $\frac12\leqslant f(x)\leqslant\frac23\leqslant1$ : $I$ est stable et contient $u_0$. Donc $u_n\in I$ pour tout $n$.`,
        T`<strong>2.</strong> Pour $x\in I$, $f(x)=x$ équivaut à $x^2+x-1=0$. Les racines sont $\frac{-1-\sqrt{5}}{2}<0$ et $\ell=\frac{-1+\sqrt{5}}{2}\approx0{,}618$, qui est dans $I$.`,
        T`<strong>3.</strong> $f(x)-\ell=f(x)-f(\ell)=\frac{1}{1+x}-\frac{1}{1+\ell}=\frac{\ell-x}{(1+x)(1+\ell)}$. Comme $x\geqslant\frac12$ et $\ell\geqslant\frac12$, le dénominateur est supérieur ou égal à $\frac94$. Donc $|f(x)-\ell|\leqslant\frac49|x-\ell|$.`,
        T`<strong>4.</strong> Par récurrence, $|u_n-\ell|\leqslant\left(\frac49\right)^n|u_0-\ell|\leqslant\frac12\left(\frac49\right)^n$, qui tend vers $0$ : $u_n\to\ell$. On veut $\frac12\left(\frac49\right)^n\leqslant10^{-3}$, soit $n\geqslant\frac{\ln(500)}{\ln(9/4)}\approx7{,}7$ : le rang $8$ convient.`
      ],
      bareme: [[2, "Je montre que l'intervalle est stable."], [2, "Je trouve le point fixe et j'élimine l'autre racine."], [3, "J'obtiens la majoration par réduction au même dénominateur."], [2, "Je conclus sur la convergence par récurrence et encadrement."], [1, "Je donne un rang."]] }
  ]
}
};

/* ================================================================== Calcul du jour
   Dix minutes de calcul pur, sans calculatrice. Le tirage dépend de la date : le même pour tout le monde ce jour-là. */
const CALCULS = [
  function sommeAffine(r) {
    const a = r.ent(2, 5), b = r.nz(-4, 5);
    return { enonce: T`Calcule $\sum_{k=1}^{n}(${poly(a, b, "k")})$ en fonction de $n$.`, attendu: FN(T`\frac{${a}n(n+1)}{2}${b < 0 ? "-" : "+"}${Math.abs(b)}n`, [er(T`\frac{${a}n(n+1)}{2}${plus(b)}`, T`La constante est ajoutée $n$ fois.`)]),
      indices: [T`Combien vaut $\sum_{k=1}^{n}k$ ?`], correction: T`$${a}\times\frac{n(n+1)}{2}${b < 0 ? "-" : "+"}${coef(Math.abs(b), "n")}$` };
  },
  function sommePuissances(r) {
    const q = r.ent(2, 5);
    return { enonce: T`Calcule $\sum_{k=0}^{n}${q}^k$ en fonction de $n$.`, attendu: FN(q === 2 ? "2^{n+1}-1" : T`\frac{${q}^{n+1}-1}{${q - 1}}`, [er(q === 2 ? "2^{n}-1" : T`\frac{${q}^{n}-1}{${q - 1}}`, T`De $0$ à $n$, combien y a-t-il de termes ?`)], { points: [0, 1, 2, 3, 4, 5] }),
      indices: [T`Combien y a-t-il de termes ? Quelle est la raison ?`], correction: T`$\frac{${q}^{n+1}-1}{${q}-1}${q === 2 ? "=2^{n+1}-1" : T`=\frac{${q}^{n+1}-1}{${q - 1}}`}$` };
  },
  function factorielles(r) {
    const k = r.ent(2, 4), v = [0, 0, 2, 6, 24][k];
    const f = r.oui() ? 1 : 0;
    return f ? { enonce: T`Simplifie $\frac{(n+${k})!}{n!}$ pour $n=${v > 6 ? 2 : 4}$, puis donne le résultat.`, attendu: NB(Array.from({ length: k }, (_, i) => (v > 6 ? 2 : 4) + i + 1).reduce((x, y) => x * y, 1)), indices: ["Quels facteurs restent après simplification ?"], correction: T`$${Array.from({ length: k }, (_, i) => (v > 6 ? 2 : 4) + i + 1).join(T`\times`)}=${Array.from({ length: k }, (_, i) => (v > 6 ? 2 : 4) + i + 1).reduce((x, y) => x * y, 1)}$` }
      : { enonce: T`Calcule $\binom{${k + 5}}{${2}}$.`, attendu: NB((k + 5) * (k + 4) / 2, [er(String((k + 5) * (k + 4)), T`N'oublie pas de diviser par $2!$.`)]), indices: [T`Quelle est la formule de $\binom{n}{2}$ ?`], correction: T`$\frac{${k + 5}\times${k + 4}}{2}=${(k + 5) * (k + 4) / 2}$` };
  },
  function logarithmes(r) {
    const [a, b, c] = r.choix([[2, 3, 6], [3, 2, 9], [2, 5, 10], [3, 4, 8], [5, 2, 10], [2, 6, 8], [3, 10, 15]]), v = Q(a * a * b, c);
    return { enonce: T`Écris $2\ln(${a})+\ln(${b})-\ln(${c})$ avec un seul logarithme.`, attendu: RE(T`\ln\left(${texQ(v)}\right)`, [], { forme: "un-ln" }), indices: [T`Comment faire entrer le $2$ dans le logarithme ?`], correction: T`$\ln\left(\frac{${a}^2\times${b}}{${c}}\right)=\ln\left(${texQ(v)}\right)$` };
  },
  function racines(r) {
    const b = r.choix([2, 3, 5]), p = r.ent(2, 5), q = r.hors(2, 6, [p]), s = r.signe();
    return { enonce: T`Trouve l'entier $k$ tel que $\sqrt{${p * p * b}}${s < 0 ? "-" : "+"}\sqrt{${q * q * b}}=k\sqrt{${b}}$.`, attendu: NB(p + s * q, [er(String(p * p + s * q * q), T`$\sqrt{${p * p}\times${b}}=${p}\sqrt{${b}}$ : il faut sortir la racine du carré.`)], { prefixe: "k=" }), indices: [T`Quel carré parfait divise $${p * p * b}$ ?`], correction: T`$${p}\sqrt{${b}}${s < 0 ? "-" : "+"}${q}\sqrt{${b}}$, donc $k=${p + s * q}$` };
  },
  function trigo(r) {
    const [a, c, s] = r.choix([[T`\frac{2\pi}{3}`, T`-\frac{1}{2}`, T`\frac{\sqrt{3}}{2}`], [T`\frac{3\pi}{4}`, T`-\frac{\sqrt{2}}{2}`, T`\frac{\sqrt{2}}{2}`], [T`\frac{5\pi}{6}`, T`-\frac{\sqrt{3}}{2}`, T`\frac{1}{2}`], [T`\frac{7\pi}{6}`, T`-\frac{\sqrt{3}}{2}`, T`-\frac{1}{2}`], [T`\frac{4\pi}{3}`, T`-\frac{1}{2}`, T`-\frac{\sqrt{3}}{2}`], [T`-\frac{\pi}{3}`, T`\frac{1}{2}`, T`-\frac{\sqrt{3}}{2}`]]), co = r.oui();
    return { enonce: T`Donne la valeur exacte de $${co ? T`\cos` : T`\sin`}\left(${a}\right)$.`, attendu: RE(co ? c : s), indices: ["Où se place cet angle sur le cercle trigonométrique ?"], correction: T`$${co ? T`\cos` : T`\sin`}\left(${a}\right)=${co ? c : s}$` };
  },
  function complexe(r) {
    const a = r.ent(1, 4), b = r.nz(-3, 3), n = a * a + b * b, k = r.oui();
    const z = `${a}${b < 0 ? "-" : "+"}${Math.abs(b) === 1 ? "" : Math.abs(b)}i`, tex = (x, y) => { const p = texQ(x), q = texQ(Q(Math.abs(y.n), y.d)); return (x.n ? p : "") + (y.n ? (y.n < 0 ? "-" : x.n ? "+" : "") + (q === "1" ? "" : q) + "i" : "") || "0"; };
    const v = k ? tex(Q(a, n), Q(-b, n)) : tex(Q(a * a - b * b), Q(2 * a * b));
    return { enonce: T`Écris sous forme algébrique : $${k ? T`\frac{1}{${z}}` : `(${z})^2`}$.`, attendu: { type: "complexe", valeur: v, forme: "algebrique", erreurs: [] }, indices: [k ? "Par quoi multiplier le numérateur et le dénominateur ?" : T`Que vaut $i^2$ ?`], correction: k ? T`$\frac{${a}${b < 0 ? "+" : "-"}${Math.abs(b) === 1 ? "" : Math.abs(b)}i}{${n}}=${v}$` : T`$${a * a}${b < 0 ? "-" : "+"}${2 * a * Math.abs(b)}i-${b * b}=${v}$` };
  },
  function derivee(r) {
    const a = r.ent(2, 5), F = r.choix([
      [T`x\,e^{${a}x}`, T`(1+${a}x)e^{${a}x}`, T`e^{${a}x}+x\times${a}e^{${a}x}`],
      [T`\ln(1+${a}x^2)`, T`\frac{${2 * a}x}{1+${a}x^2}`, T`\frac{u'}{u}\text{ avec }u(x)=1+${a}x^2`],
      [T`\frac{x}{x^2+${a}}`, T`\frac{${a}-x^2}{(x^2+${a})^2}`, T`\frac{(x^2+${a})-x\times2x}{(x^2+${a})^2}`],
      [T`\cos(x^${a})`, T`-${a}x${a === 2 ? "" : `^{${a - 1}}`}\sin(x^{${a}})`, T`-u'\sin(u)\text{ avec }u(x)=x^{${a}}`]
    ]);
    return { enonce: T`Dérive $f(x)=${F[0]}$.`, attendu: FN(F[1], [], { lettre: "x", points: [-1.3, -.6, .4, .9, 1.4], prefixe: "f'(x)=" }), indices: ["Quelle est la forme : produit, quotient, composée ?"], correction: T`$f'(x)=${F[2]}$, donc $f'(x)=${F[1]}$` };
  },
  function limiteUsuelle(r) {
    const a = r.ent(2, 5);
    const [t, v, d] = r.choix([[T`\frac{\ln(n)}{n^{${a}}}`, "0", "Les puissances l'emportent sur le logarithme."], [T`n^{${a}}e^{-n}`, "0", "L'exponentielle l'emporte sur les puissances."], [T`\frac{e^{n}}{n^{${a}}}`, T`+\infty`, "L'exponentielle l'emporte sur les puissances."], [T`n\sin\left(\frac{${a}}{n}\right)`, String(a), T`$\frac{\sin(x)}{x}\to1$ quand $x\to0$, avec $x=\frac{${a}}{n}$.`], [T`n\left(e^{\frac{${a}}{n}}-1\right)`, String(a), T`$\frac{e^x-1}{x}\to1$ quand $x\to0$, avec $x=\frac{${a}}{n}$.`]]);
    return { enonce: T`Donne la limite de $${t}$ quand $n\to+\infty$.`, attendu: LIM(v), indices: ["Quelle limite usuelle reconnais-tu ?"], correction: T`${d} La limite est $${v}$.` };
  },
  function integrale(r) {
    const a = r.ent(2, 5);
    const [t, v, d] = r.choix([[T`\int_{0}^{1}x^{${a}}\,dx`, T`\frac{1}{${a + 1}}`, T`\left[\frac{x^{${a + 1}}}{${a + 1}}\right]_{0}^{1}`], [T`\int_{0}^{1}\frac{x}{1+x^2}\,dx`, T`\frac{\ln(2)}{2}`, T`\left[\frac{\ln(1+x^2)}{2}\right]_{0}^{1}`], [T`\int_{0}^{\ln(${a})}e^{x}\,dx`, String(a - 1), T`\left[e^x\right]_{0}^{\ln(${a})}`], [T`\int_{0}^{\pi}\sin(x)\,dx`, "2", T`\left[-\cos(x)\right]_{0}^{\pi}`], [T`\int_{1}^{e}\frac{${a}}{x}\,dx`, String(a), T`\left[${a}\ln(x)\right]_{1}^{e}`]]);
    return { enonce: T`Calcule $${t}$.`, attendu: RE(v), indices: ["Quelle est une primitive ?"], correction: T`$${d}=${v}$` };
  },
  function decomposition(r) {
    const a = r.ent(-3, 2), b = r.hors(a + 1, 4, [0, a]), bb = b <= a ? a + 2 : b, d = bb - a, c = r.nz(1, 3) * d;
    const f = v => v ? `x${plus(v)}` : "x";
    return { enonce: T`Trouve $A$ et $B$ tels que $\frac{${c}}{${a ? `(${f(a)})` : "x"}${bb ? `(${f(bb)})` : "x"}}=\frac{A}{${f(a)}}+\frac{B}{${f(bb)}}$.`, attendu: CPL(c / d, -c / d, [er(`${-c / d};${c / d}`, "Les signes sont inversés : vérifie en remplaçant x par une valeur simple.")], { prefixe: "(A\\,;\\,B)=" }), indices: [T`Que se passe-t-il si tu multiplies les deux membres par $${f(a)}$, puis que tu prends $x=${-a}$ ?`], correction: T`En réduisant au même dénominateur : $A+B=0$ et $${coef(bb, "A")}${a ? (a < 0 ? "-" : "+") + coef(Math.abs(a), "B") : ""}=${c}$. Donc $A=${c / d}$ et $B=${-c / d}$.` };
  }
];
