"use strict";
/* Problème original de la passerelle : plier une feuille de papier. La formule de la longueur perdue a été trouvée par Britney Gallivan (2001-2002). */
const PROBLEMES_ETE = [{
  id: "plier-une-feuille", titre: "Plier une feuille douze fois", minutes: 90, fiches: ["ete-equations", "ete-exp-ln", "ete-logique", "ete-redaction"],
  intro: T`On a longtemps répété qu'il est impossible de plier une feuille en deux plus de sept ou huit fois. En janvier $2002$, une lycéenne américaine, Britney Gallivan, a plié douze fois un rouleau de papier long d'environ $1\,200$ mètres. Elle avait d'abord fait le calcul. À toi de le refaire, avec les outils de terminale. La calculatrice est permise.`,
  parties: [
    { titre: "A. Le premier calcul", questions: [
      { pts: 1, enonce: T`Une feuille a une épaisseur de $0{,}1$ mm. À chaque pliage en deux, l'épaisseur de la pile double. Combien de pliages faudrait-il, au minimum, pour que la pile dépasse la tour Eiffel, haute de $330$ m ?`,
        attendu: NB(22, [er("21", T`$2^{21}\times0{,}1$ mm vaut environ $210$ m.`), er("12", T`As-tu converti les mètres en millimètres ?`)]),
        indices: [T`Combien de millimètres y a-t-il dans $330$ m ? Quelle inégalité vérifie $2^n$ ?`],
        correction: T`Après $n$ pliages, l'épaisseur est $2^n\times0{,}1$ mm. On veut $2^n\times0{,}1>330\,000$, soit $2^n>3{,}3\times10^6$, donc $n>\frac{\ln(3{,}3\times10^6)}{\ln2}\approx21{,}7$. Il faut $22$ pliages.` },
      { pts: 1, enonce: T`On plie toujours dans la même direction. Au départ, la feuille a pour longueur $297$ mm. Si l'on ne perdait rien, la pile aurait après $n$ pliages une longueur de $\frac{297}{2^n}$ mm et une épaisseur de $2^n\times0{,}1$ mm. Pour quelle valeur de $n$ l'épaisseur dépasse-t-elle la longueur pour la première fois ?`,
        attendu: NB(6, [er("5", T`Pour $n=5$, l'épaisseur est $3{,}2$ mm et la longueur environ $9{,}3$ mm.`), er("12", T`Tu as peut-être résolu $2^n>2970$. Or on multiplie par $2^n$ des deux côtés.`)]),
        indices: [T`Que devient l'inégalité quand on multiplie les deux membres par $2^n$ ?`],
        correction: T`$2^n\times0{,}1>\frac{297}{2^n}$ équivaut à $4^n>2970$. Or $4^5=1024$ et $4^6=4096$ : c'est $n=6$. À ce stade, la pile est plus haute que longue, et on ne peut plus la plier.` }
    ] },
    { titre: "B. Le papier perdu dans les plis", questions: [
      { pts: 2, enonce: T`En réalité, chaque pli consomme du papier. On note $t$ l'épaisseur de la feuille. Au pliage numéro $i$, la pile compte $N=2^{i-1}$ couches. En se repliant, ces couches forment des demi-cercles de rayons $t$, $2t$, …, $Nt$. On note $p_i$ la longueur de papier utilisée dans ces demi-cercles. Montrer que $p_i=\frac{\pi t}{2}\,2^{i-1}\left(2^{i-1}+1\right)$.`,
        indices: [T`Quelle est la longueur d'un demi-cercle de rayon $r$ ?`, T`Que vaut $1+2+\cdots+N$ ?`],
        corrige: [T`Un demi-cercle de rayon $r$ a pour longueur $\pi r$. Donc $p_i=\pi t+2\pi t+\cdots+N\pi t=\pi t(1+2+\cdots+N)$.`, T`Or $1+2+\cdots+N=\frac{N(N+1)}{2}$. Avec $N=2^{i-1}$, on obtient $p_i=\frac{\pi t}{2}\,2^{i-1}\left(2^{i-1}+1\right)$.`] },
      { pts: 1, enonce: T`On écrit $p_1=a\pi t$, $p_2=b\pi t$ et $p_3=c\pi t$. Donner $a$, $b$ et $c$.`,
        attendu: { type: "nuplet", valeur: "1;3;10", erreurs: [er("3;10;36", T`Tu as pris $N=2^i$. Combien y a-t-il de couches avant le premier pliage ?`)] },
        indices: [T`Combien vaut $N$ pour $i=1$, pour $i=2$, pour $i=3$ ?`],
        correction: T`Pour $i=1$, $N=1$ et la somme vaut $1$. Pour $i=2$, $N=2$ et $1+2=3$. Pour $i=3$, $N=4$ et $1+2+3+4=10$.` },
      { pts: 4, enonce: T`Pour $n\geqslant1$, on note $L_n=p_1+p_2+\cdots+p_n$. Démontrer par récurrence que, pour tout $n\geqslant1$, $L_n=\frac{\pi t}{6}\left(2^n+4\right)\left(2^n-1\right)$.`,
        indices: [T`Comment passe-t-on de $L_n$ à $L_{n+1}$ ?`, T`Pose $X=2^n$. Que devient $2^{n+1}$ ? Quelle égalité entre polynômes en $X$ reste-t-il à vérifier ?`],
        corrige: [T`Pour $n\geqslant1$, on note $P(n)$ : « $L_n=\frac{\pi t}{6}\left(2^n+4\right)\left(2^n-1\right)$ ». <strong>Initialisation.</strong> $L_1=p_1=\pi t$, et $\frac{\pi t}{6}\times6\times1=\pi t$ : $P(1)$ est vraie.`,
          T`<strong>Hérédité.</strong> Soit $n\geqslant1$ tel que $P(n)$ soit vraie. On pose $X=2^n$. Alors $L_{n+1}=L_n+p_{n+1}=\frac{\pi t}{6}(X+4)(X-1)+\frac{\pi t}{2}X(X+1)$.`,
          T`On met $\frac{\pi t}{6}$ en facteur. Comme $(X+4)(X-1)=X^2+3X-4$ et $3X(X+1)=3X^2+3X$, on obtient $L_{n+1}=\frac{\pi t}{6}\left(4X^2+6X-4\right)$.`,
          T`Or $(2X+4)(2X-1)=4X^2+6X-4$, et $2X=2^{n+1}$. Donc $L_{n+1}=\frac{\pi t}{6}\left(2^{n+1}+4\right)\left(2^{n+1}-1\right)$ : $P(n+1)$ est vraie.`,
          T`<strong>Conclusion.</strong> Par récurrence, l'égalité est vraie pour tout $n\geqslant1$.`] }
    ] },
    { titre: "C. Combien de pliages ?", questions: [
      { pts: 1, enonce: T`On admet que l'on peut plier $n$ fois une bande de longueur $L$ si et seulement si $L\geqslant L_n$. Quelle longueur faut-il, au minimum, pour plier douze fois un papier d'épaisseur $0{,}1$ mm ? Donner la réponse en mètres, arrondie à l'unité.`,
        attendu: NB(879, [er("880", T`Regarde la première décimale : $879{,}1$.`), er("879096", T`Tu as la longueur en millimètres.`), er("220", T`C'est la longueur pour $11$ pliages.`)], { suffixe: T`\text{ m}` }),
        indices: [T`Dans quelle unité obtiens-tu $L_{12}$ si $t=0{,}1$ mm ?`],
        correction: T`$L_{12}=\frac{0{,}1\pi}{6}\times4100\times4095\approx879\,096$ mm, soit environ $879$ m. Le rouleau de Britney Gallivan, plus long, suffisait pour un papier de cette épaisseur.` },
      { pts: 3, enonce: T`Soit $L>0$. Montrer que $L\geqslant L_n$ si et seulement si $2^n\leqslant\frac12\left(-3+\sqrt{25+\frac{24L}{\pi t}}\right)$.`,
        indices: [T`Pose $X=2^n$. De quel degré est l'inéquation obtenue ?`, T`Quel est le signe d'un trinôme entre ses racines ? Où se trouve $X$ par rapport à la racine négative ?`],
        corrige: [T`On pose $X=2^n>0$. $L\geqslant L_n$ équivaut à $(X+4)(X-1)\leqslant\frac{6L}{\pi t}$, soit $X^2+3X-4-\frac{6L}{\pi t}\leqslant0$.`,
          T`Le discriminant est $\Delta=9+16+\frac{24L}{\pi t}=25+\frac{24L}{\pi t}>0$. Les racines sont $X_1=\frac{-3-\sqrt\Delta}{2}<0$ et $X_2=\frac{-3+\sqrt\Delta}{2}$.`,
          T`Le coefficient de $X^2$ est positif : le trinôme est négatif ou nul si et seulement si $X_1\leqslant X\leqslant X_2$. Comme $X>0>X_1$, la première inégalité est toujours vraie. Il reste $X\leqslant X_2$, c'est-à-dire l'inégalité annoncée.`] },
      { pts: 2, enonce: T`Combien de fois peut-on plier, toujours dans la même direction, une feuille de longueur $297$ mm et d'épaisseur $0{,}1$ mm ?`,
        attendu: NB(6, [er("7", T`$2^7=128$. Quelle valeur maximale as-tu trouvée pour $2^n$ ?`), er("73", T`C'est à peu près la valeur maximale de $2^n$, pas celle de $n$.`), er("5", T`$2^6=64$ convient-il ?`)]),
        indices: [T`Que vaut le membre de droite de l'inégalité précédente ? Entre quelles puissances de $2$ se trouve-t-il ?`],
        correction: T`$\frac12\left(-3+\sqrt{25+\frac{24\times297}{0{,}1\pi}}\right)\approx73{,}9$. Or $2^6=64$ et $2^7=128$ : on peut plier $6$ fois. Essaie avec une feuille A4.` },
      { pts: 2, enonce: T`Quelle est la limite de $\frac{L_{n+1}}{L_n}$ quand $n$ tend vers $+\infty$ ?`,
        attendu: LIM("4", [er("2", T`Il y a deux facteurs, et chacun double à peu près.`), er("+\\infty", T`$L_{n+1}$ et $L_n$ tendent vers $+\infty$, mais que devient leur quotient ?`)]),
        indices: [T`Écris le quotient avec $X=2^n$. Quels sont les termes de plus haut degré ?`],
        correction: T`$\frac{L_{n+1}}{L_n}=\frac{(2X+4)(2X-1)}{(X+4)(X-1)}$ avec $X=2^n\to+\infty$. On met $X^2$ en facteur en haut et en bas : la limite est $4$. Pour un pliage de plus, il faut une bande environ quatre fois plus longue.` },
      { pts: 3, enonce: T`On considère les deux phrases : (A) $\forall n\in\mathbb{N}^*,\ \exists L>0,\ L\geqslant L_n$ et (B) $\exists L>0,\ \forall n\in\mathbb{N}^*,\ L\geqslant L_n$. Traduire chacune en français, en parlant de papier. Dire si elle est vraie ou fausse, et le démontrer.`,
        indices: [T`Dans quelle phrase choisit-on le papier avant de connaître le nombre de pliages ?`, T`Vers quoi tend $L_n$ ?`],
        corrige: [T`<strong>(A)</strong> « Quel que soit le nombre de pliages voulu, il existe une bande assez longue. » Elle est vraie : soit $n\geqslant1$, on choisit $L=L_n$, qui est strictement positif.`,
          T`<strong>(B)</strong> « Il existe une bande que l'on peut plier autant de fois que l'on veut. » Elle est fausse. Soit $L>0$. Comme $L_n\to+\infty$, il existe un entier $n$ tel que $L_n>L$ : cette bande ne peut pas être pliée $n$ fois.`,
          T`Les deux phrases contiennent les mêmes mots, dans un autre ordre.`] }
    ] }
  ]
}];
