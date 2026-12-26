"use strict";
/* Problème original du chapitre 23 : le meilleur point de rendez-vous, selon la façon de se déplacer (norme 1, norme infinie, norme 2 : point de Fermat).
   Fiches utiles : 23.1, 23.3, 23.6 et 23.7. Accessible en MP, MPI, PC et PSI. */
const PROBLEMES_NORMES = [{
  id: "rendez-vous", titre: "Trois maisons, trois rendez-vous", minutes: 110, fiches: ["normes-distances", "ouverts-fermes", "continuite-evn", "dimension-finie"], figure: "rendezvousfig",
  intro: T`Trois amis habitent en $A=(-3,0)$, $B=(3,0)$ et $C=(0,5)$. Ils cherchent un point de rendez-vous $M$ pour lequel la somme des trois trajets est la plus petite possible. Fermat posait déjà cette question au XVIIe siècle, pour des trajets en ligne droite. Mais tout dépend du moyen de transport. À pied, dans une ville aux rues perpendiculaires, la longueur d'un trajet est $\|\cdot\|_1$. En drone, c'est $\|\cdot\|_2$. Et le chariot d'un pont roulant, dans une usine, avance en même temps dans les deux directions, à la même vitesse : la durée du trajet est donnée par $\|\cdot\|_\infty$. Le meilleur point existe-t-il toujours ? Est-ce le même ? On note $f_1(M)$, $f_2(M)$ et $f_\infty(M)$ la somme des distances de $M$ aux trois maisons pour ces trois normes.`,
  parties: [
    { titre: "A. Mesurer", questions: [
      { pts: 1, enonce: T`Pour $M=(1,2)$, calculer $f_1(M)$.`,
        attendu: NB(14, [er("9", T`C'est $f_\infty(M)$ : à pied, on additionne les deux déplacements.`), er("11", T`Calcule $|x_M-x|+|y_M-y|$ pour chacune des trois maisons.`)]),
        indices: [T`Que valent les écarts entre les abscisses ? Entre les ordonnées ?`],
        correction: T`Les distances à $A$, $B$ et $C$ sont $4+2=6$, $2+2=4$ et $1+3=4$. La somme est $14$.` },
      { pts: 2, enonce: T`Montrer que $\|(x,y)\|_\infty=\frac12\big(|x+y|+|x-y|\big)$ pour tous réels $x$ et $y$.`,
        indices: [T`Les deux membres ne changent pas quand on change le signe de $x$ ou de $y$, ou quand on les échange.`],
        corrige: [T`Les deux membres ne changent pas si l'on remplace $x$ par $-x$, $y$ par $-y$, ou si l'on échange $x$ et $y$. On peut donc supposer $x\geqslant y\geqslant0$. Alors $|x+y|+|x-y|=(x+y)+(x-y)=2x=2\|(x,y)\|_\infty$.`] }
    ] },
    { titre: "B. Un meilleur point existe toujours", questions: [
      { pts: 2, enonce: T`Dans cette partie, $\|\cdot\|$ est une norme quelconque sur $\mathbb{R}^2$, $A_1,\ldots,A_n$ sont $n$ points donnés, avec $n\geqslant1$, et $f(M)=\sum_{i=1}^{n}\|M-A_i\|$. Montrer que $f$ est $n$-lipschitzienne, donc continue.`,
        indices: [T`Compare $\|M-A_i\|$ et $\|M'-A_i\|$ avec l'inégalité triangulaire renversée.`],
        corrige: [T`Pour chaque $i$, $\big|\|M-A_i\|-\|M'-A_i\|\big|\leqslant\|M-M'\|$. En additionnant ces $n$ inégalités, $|f(M)-f(M')|\leqslant n\|M-M'\|$ : $f$ est $n$-lipschitzienne, donc continue.`] },
      { pts: 1, enonce: T`Montrer que $f(M)\geqslant n\|M\|-\sum_{i=1}^{n}\|A_i\|$ pour tout $M$.`,
        indices: [T`Minore $\|M-A_i\|$.`],
        corrige: [T`$\|M-A_i\|\geqslant\|M\|-\|A_i\|$ pour chaque $i$. On additionne.`] },
      { pts: 2, enonce: T`En déduire que $f$ a un minimum sur $\mathbb{R}^2$. On citera avec soin le théorème utilisé.`,
        indices: [T`Trouve un rayon $R$ tel que $f(M)>f(0)$ dès que $\|M\|>R$.`],
        corrige: [T`Soit $R=\frac2n\sum\|A_i\|$. Comme $f(0)=\sum\|A_i\|$, si $\|M\|>R$, alors $f(M)>2\sum\|A_i\|-\sum\|A_i\|=f(0)$.`, T`La boule fermée $D$ de centre $0$ et de rayon $R$ est non vide, fermée et bornée, en dimension finie (si $R=0$, c'est le point $0$). $f$ y est continue : elle a un minimum sur $D$, atteint en un point $M_0$. On a $f(M_0)\leqslant f(0)$. Hors de $D$, $f(M)>f(0)\geqslant f(M_0)$. Donc $f(M_0)$ est le minimum de $f$ sur $\mathbb{R}^2$.`] },
      { pts: 2, enonce: T`Montrer que l'ensemble $S$ des points où ce minimum $m$ est atteint est fermé, borné et convexe.`,
        indices: [T`$S$ est aussi l'ensemble des $M$ tels que $f(M)\leqslant m$.`],
        corrige: [T`$S=f^{-1}(\{m\})$, où $f$ est continue et $\{m\}$ fermé : $S$ est fermé. D'après la question précédente, $S$ est contenu dans $D$ : il est borné.`, T`Soit $M,M'\in S$, $t\in[0\,;\,1]$ et $P=(1-t)M+tM'$. Pour chaque $i$, $P-A_i=(1-t)(M-A_i)+t(M'-A_i)$, donc $\|P-A_i\|\leqslant(1-t)\|M-A_i\|+t\|M'-A_i\|$. En additionnant, $f(P)\leqslant(1-t)m+tm=m$, donc $f(P)=m$ et $P\in S$.`] }
    ] },
    { titre: "C. À pied", questions: [
      { pts: 2, enonce: T`Soit $a\leqslant b\leqslant c$ trois réels et $g(x)=|x-a|+|x-b|+|x-c|$. Montrer que $g(x)\geqslant c-a$, avec égalité si et seulement si $x=b$.`,
        indices: [T`Regroupe $|x-a|$ et $|x-c|$.`],
        corrige: [T`$|x-a|+|x-c|\geqslant(x-a)-(x-c)=c-a$, et $|x-b|\geqslant0$. Donc $g(x)\geqslant c-a$. S'il y a égalité, $|x-b|=0$, donc $x=b$. Réciproquement, $g(b)=(b-a)+(c-b)=c-a$.`] },
      { pts: 1, enonce: T`En déduire le meilleur point de rendez-vous à pied, c'est-à-dire l'unique point où $f_1$ est minimale.`,
        attendu: CPL("0", "0", [er("0;5/3", T`C'est le centre de gravité. Traite séparément les abscisses et les ordonnées.`), er("0;5", T`Quelle est la valeur du milieu parmi les trois ordonnées, rangées dans l'ordre ?`)]),
        indices: [T`$f_1(x,y)$ est la somme d'une fonction de $x$ et d'une fonction de $y$.`],
        correction: T`$f_1(x,y)=\big(|x+3|+|x|+|x-3|\big)+\big(2|y|+|y-5|\big)$. D'après la question précédente, la première parenthèse est minimale pour $x=0$ et vaut $6$ ; la seconde, avec $a=b=0$ et $c=5$, est minimale pour $y=0$ et vaut $5$. Le meilleur point est $(0,0)$, et le total est $11$.` },
      { pts: 2, enonce: T`Un quatrième ami habite en $D=(4,1)$. Déterminer l'ensemble de tous les meilleurs points à pied. Est-ce cohérent avec la partie B ?`,
        indices: [T`Avec quatre nombres rangés $a\leqslant b\leqslant c\leqslant d$, groupe les extrêmes, puis les deux du milieu.`],
        corrige: [T`Avec quatre nombres rangés, $|x-a|+|x-d|\geqslant d-a$ avec égalité si et seulement si $x\in[a\,;\,d]$, et $|x-b|+|x-c|\geqslant c-b$ avec égalité si et seulement si $x\in[b\,;\,c]$. La somme est minimale exactement sur $[b\,;\,c]$.`, T`Les abscisses rangées sont $-3,0,3,4$ : il faut $x\in[0\,;\,3]$. Les ordonnées rangées sont $0,0,1,5$ : il faut $y\in[0\,;\,1]$. L'ensemble cherché est le rectangle $[0\,;\,3]\times[0\,;\,1]$. Il est bien fermé, borné et convexe. Le meilleur point n'est donc pas toujours unique.`] }
    ] },
    { titre: "D. Au pont roulant, puis en drone", questions: [
      { pts: 2, enonce: T`On revient aux trois maisons $A$, $B$ et $C$. En posant $u=x+y$ et $v=x-y$, trouver l'unique point où $f_\infty$ est minimale, et la valeur de ce minimum.`,
        indices: [T`Utilise la question 2, puis la question 7 pour $u$ et pour $v$.`],
        corrige: [T`D'après la question 2, $f_\infty(x,y)=\frac12\sum\big(|u-u_i|+|v-v_i|\big)$, où $u_i$ et $v_i$ sont les valeurs de $x+y$ et de $x-y$ aux trois maisons. Pour $A$, $B$ et $C$, $u_i$ vaut $-3$, $3$, $5$, et $v_i$ vaut $-3$, $3$, $-5$.`, T`La somme est minimale si et seulement si $u=3$ et $v=-3$, c'est-à-dire $x=0$ et $y=3$. Elle vaut $\frac12\big((5+3)+(3+5)\big)=8$. Le meilleur point est $(0,3)$, et le total est $8$.`] },
      { pts: 1, enonce: T`Pour le drone, soit $P=(0,\sqrt3)$. On note $e_A$, $e_B$ et $e_C$ les vecteurs unitaires (pour $\|\cdot\|_2$) dirigés de $P$ vers $A$, $B$ et $C$. Montrer que $e_A+e_B+e_C=0$.`,
        indices: [T`Calcule $\|A-P\|_2$ et $\|B-P\|_2$.`],
        corrige: [T`$A-P=(-3,-\sqrt3)$ et $B-P=(3,-\sqrt3)$ ont pour norme $\sqrt{9+3}=2\sqrt3$. Donc $e_A=\Big(-\frac{\sqrt3}{2},-\frac12\Big)$ et $e_B=\Big(\frac{\sqrt3}{2},-\frac12\Big)$. Et $e_C=(0,1)$, car $5>\sqrt3$. La somme est nulle : de $P$, on voit les trois maisons sous des angles de $120^\circ$.`] },
      { pts: 2, enonce: T`Soit $M$ un point quelconque. En minorant $\|A-M\|_2$ par $\langle A-M,e_A\rangle$, et de même pour $B$ et $C$, montrer que $f_2(M)\geqslant f_2(P)$. Calculer $f_2(P)$, et comparer les trois meilleurs points.`,
        indices: [T`Additionne les trois inégalités : que devient le terme qui contient $M$ ?`],
        corrige: [T`D'après Cauchy-Schwarz, $\langle A-M,e_A\rangle\leqslant\|A-M\|_2$, car $e_A$ est unitaire. En additionnant, $f_2(M)\geqslant S-\langle M,e_A+e_B+e_C\rangle$, avec $S=\langle A,e_A\rangle+\langle B,e_B\rangle$ $+\langle C,e_C\rangle$. Le dernier terme est nul : le minorant $S$ ne dépend pas de $M$.`, T`Pour $M=P$, chaque inégalité est une égalité, car $A-P=\|A-P\|_2\,e_A$, et de même pour $B$ et $C$. Donc $S=f_2(P)$, et $f_2(M)\geqslant f_2(P)$. Les distances valent $2\sqrt3$, $2\sqrt3$ et $5-\sqrt3$ : $f_2(P)=5+3\sqrt3\approx10{,}2$.`, T`À pied : $(0,0)$. En drone : $(0,\sqrt3)$, soit environ $(0\,;\,1{,}73)$. Au pont roulant : $(0,3)$. Les normes de $\mathbb{R}^2$ sont équivalentes : elles donnent les mêmes suites convergentes, les mêmes ouverts, les mêmes fonctions continues. Mais elles ne donnent pas le même point le plus proche de tous.`] }
    ] }
  ]
}];
