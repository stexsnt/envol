"use strict";
/* Problèmes originaux du chapitre 5, dans l'esprit des écrits. Une question est soit vérifiée (attendu),
   soit à rédiger (corrige) : l'élève compare alors sa copie au corrigé et s'attribue les points. */
const PROBLEMES_SUITES = [{
  id: "heron", titre: "La méthode de Héron : calculer une racine, très vite", minutes: 90, fiches: ["monotones", "recurrentes"],
  intro: T`Pour approcher $\sqrt{2}$, on part de $x_0=2$ et on remplace chaque valeur par la moyenne entre elle-même et $2$ divisé par elle : $x_{n+1}=\frac12\left(x_n+\frac{2}{x_n}\right)$. Ce procédé porte le nom de Héron d'Alexandrie. Le but du problème est de mesurer à quelle vitesse il converge, et de le comparer à la dichotomie.`,
  parties: [
    { titre: "A. La suite converge", questions: [
      { pts: 1, enonce: T`Calculer $x_1$ et $x_2$. Donner $x_2$ sous forme de fraction irréductible.`,
        attendu: { type: "nombre", valeur: T`\frac{17}{12}`, forme: "irreductible", prefixe: "x_2=", erreurs: [er(T`\frac{3}{2}`, T`C'est $x_1$. Continue avec une étape de plus.`)] },
        indices: [T`Que vaut $\frac{2}{x_1}$ ?`],
        correction: T`$x_1=\frac12(2+1)=\frac32$, puis $x_2=\frac12\left(\frac32+\frac43\right)=\frac{17}{12}$.` },
      { pts: 2, enonce: T`Montrer que $x_n$ existe et que $x_n>0$ pour tout $n$, puis que $x_{n+1}-\sqrt2=\frac{(x_n-\sqrt2)^2}{2x_n}$.`,
        indices: [T`Quel intervalle est stable par $x\mapsto\frac12\left(x+\frac2x\right)$ ?`, T`Réduis au même dénominateur : quel carré reconnais-tu au numérateur ?`],
        corrige: [T`Si $x>0$, alors $\frac12\left(x+\frac2x\right)$ existe et est strictement positif : $]0\,;\,+\infty[$ est stable et contient $x_0$. Par récurrence, $x_n$ existe et $x_n>0$ pour tout $n$.`, T`$x_{n+1}-\sqrt2=\frac{x_n^2+2-2\sqrt2\,x_n}{2x_n}=\frac{(x_n-\sqrt2)^2}{2x_n}$.`] },
      { pts: 2, enonce: T`En déduire que $x_n\geqslant\sqrt2$ pour tout $n$, puis que $(x_n)$ est décroissante.`,
        indices: [T`Quel est le signe du membre de droite dans l'égalité précédente ?`, T`Peux-tu factoriser $x_{n+1}-x_n$ ?`],
        corrige: [T`$x_0=2\geqslant\sqrt2$ et, pour $n\geqslant0$, $x_{n+1}-\sqrt2\geqslant0$ d'après la question précédente. Donc $x_n\geqslant\sqrt2$ pour tout $n$.`, T`$x_{n+1}-x_n=\frac12\left(\frac{2}{x_n}-x_n\right)=\frac{2-x_n^2}{2x_n}\leqslant0$, car $x_n^2\geqslant2$ et $x_n>0$. La suite est décroissante.`] },
      { pts: 2, enonce: T`Montrer que $(x_n)$ converge et déterminer sa limite.`,
        indices: ["Quel théorème s'applique ? Donne-t-il la valeur de la limite ?"],
        corrige: [T`$(x_n)$ est décroissante et minorée par $\sqrt2$ : elle converge vers un réel $\ell\geqslant\sqrt2$.`, T`La fonction $x\mapsto\frac12\left(x+\frac2x\right)$ est continue en $\ell>0$, donc $\ell=\frac12\left(\ell+\frac2\ell\right)$, soit $\ell^2=2$. Comme $\ell>0$, $\ell=\sqrt2$.`] }
    ] },
    { titre: "B. La vitesse de convergence", questions: [
      { pts: 2, enonce: T`On pose $e_n=x_n-\sqrt2$. Montrer que $0\leqslant e_{n+1}\leqslant\frac{e_n^2}{2\sqrt2}$.`,
        indices: [T`Dans l'égalité de la partie A, comment majorer $\frac{1}{2x_n}$ ?`],
        corrige: [T`$e_{n+1}=\frac{e_n^2}{2x_n}$. Comme $x_n\geqslant\sqrt2$, $\frac{1}{2x_n}\leqslant\frac{1}{2\sqrt2}$, d'où l'inégalité.`] },
      { pts: 3, enonce: T`On pose $q_n=\frac{e_n}{2\sqrt2}$. Montrer que $q_{n+1}\leqslant q_n^2$, puis que $q_n\leqslant q_1^{2^{n-1}}$ pour tout $n\geqslant1$.`,
        indices: [T`Divise l'inégalité précédente par $2\sqrt2$.`, T`Que devient $\left(q_1^{2^{n-1}}\right)^2$ ?`],
        corrige: [T`En divisant par $2\sqrt2$ : $q_{n+1}\leqslant\frac{e_n^2}{(2\sqrt2)^2}=q_n^2$.`, T`Récurrence. Pour $n=1$ : $q_1\leqslant q_1^{1}$. Si $0\leqslant q_n\leqslant q_1^{2^{n-1}}$, alors $q_{n+1}\leqslant q_n^2\leqslant\left(q_1^{2^{n-1}}\right)^2=q_1^{2^{n}}$.`] },
      { pts: 2, enonce: T`On admet que $q_1\leqslant\frac{1}{30}$. Quel est le plus petit $n\geqslant1$ pour lequel la majoration $e_n\leqslant2\sqrt2\left(\frac{1}{30}\right)^{2^{n-1}}$ garantit $e_n\leqslant10^{-10}$ ?`,
        attendu: { type: "nombre", valeur: "4", forme: "fini", prefixe: "n=", erreurs: [er("3", T`Pour $n=3$, la majoration donne environ $3{,}5\times10^{-6}$ : ce n'est pas assez.`), er("5", T`Teste $n=4$ : que vaut $30^8$ ?`)] },
        indices: [T`Calcule $30^{2^{n-1}}$ pour $n=2$, $3$, $4$.`],
        correction: T`$30^4=810\,000$ donne $e_3\leqslant3{,}5\times10^{-6}$. $30^8\approx6{,}6\times10^{11}$ donne $e_4\leqslant4{,}4\times10^{-12}$. Le rang $4$ suffit.` }
    ] },
    { titre: "C. Comparaison avec la dichotomie", questions: [
      { pts: 2, enonce: T`Une dichotomie partie de $[1\,;\,2]$ donne, à l'étape $n$, un encadrement de $\sqrt2$ de longueur $2^{-n}$. Combien d'étapes faut-il pour garantir une précision de $10^{-10}$ ?`,
        attendu: { type: "nombre", valeur: "34", forme: "fini", prefixe: "n=", erreurs: [er("33", T`$2^{33}\approx8{,}6\times10^9$ : c'est un peu trop petit.`)] },
        indices: [T`$2^{10}\approx10^3$ : quel ordre de grandeur attends-tu ?`],
        correction: T`$2^{-n}\leqslant10^{-10}$ équivaut à $n\geqslant\frac{10\ln(10)}{\ln(2)}\approx33{,}2$ : il faut $34$ étapes, contre $4$ pour la méthode de Héron.` },
      { pts: 4, enonce: T`Soit $a>0$, $x_0>0$ et $x_{n+1}=\frac12\left(x_n+\frac{a}{x_n}\right)$. Reprendre rapidement la partie A : montrer que $(x_n)$ converge vers $\sqrt a$ quel que soit $x_0>0$. Qu'est-ce qui change si $x_0<\sqrt a$ ?`,
        indices: [T`Par quoi remplacer $\sqrt2$ dans l'égalité clé ?`, T`Si $x_0<\sqrt a$, où se trouve $x_1$ ?`],
        corrige: [T`Comme dans la partie A, $x_n>0$ pour tout $n$ et $x_{n+1}-\sqrt a=\frac{(x_n-\sqrt a)^2}{2x_n}\geqslant0$. Donc $x_n\geqslant\sqrt a$ pour tout $n\geqslant1$, même si $x_0<\sqrt a$.`, T`Pour $n\geqslant1$, $x_{n+1}-x_n=\frac{a-x_n^2}{2x_n}\leqslant0$ : la suite est décroissante à partir du rang $1$ et minorée par $\sqrt a$. Elle converge vers $\ell\geqslant\sqrt a$, et par continuité $\ell^2=a$, donc $\ell=\sqrt a$.`, T`Si $x_0<\sqrt a$, seul le premier pas change : $x_1\geqslant\sqrt a>x_0$, puis la suite décroît.`] }
    ] }
  ]
}];
