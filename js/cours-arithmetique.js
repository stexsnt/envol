"use strict";
/* Fiches de cours du chapitre 7 : arithmétique. Format décrit en tête de cours-suites.js.
   Les trois premières fiches sont communes. Les quatre suivantes sont réservées à MPSI et MP2I : en PCSI et en PTSI,
   le programme se limite à la division euclidienne, au PGCD, au PPCM et aux nombres premiers. */
const COURS_ARITHMETIQUE = [
/* ================================================================== 7.1 */
{
  id: "divisibilite", num: "7.1", titre: "Divisibilité et division euclidienne", court: "Division euclidienne", duree: 30,
  accroche: T`Entre deux entiers, tout ne se divise pas. Accepter un reste, et exiger qu'il soit plus petit que le diviseur : c'est de cette seule contrainte que vient tout le chapitre.`,
  avant: [["Multiples, diviseurs, parité", "multiples"], ["Démontrer par récurrence", "recurrence"]],
  vignette: "division",
  blocs: [
    { type: "def", titre: "Divisibilité", figure: "division",
      texte: T`Soit $a$ et $b$ dans $\mathbb{Z}$. $a$ <strong>divise</strong> $b$, ou $b$ est un <strong>multiple</strong> de $a$, s'il existe un entier qui permet de passer de l'un à l'autre :`,
      formule: T`a\mid b\iff\exists k\in\mathbb{Z},\ b=ka`,
      suite: T`Tout entier divise $0$. $0$ ne divise que $0$. La figure montre l'autre cas : quand $b$ ne divise pas $a$, il y a un reste.`, suiteEcran: true },
    { type: "prop", titre: "Ce qu'on utilise tout le temps", items: [
      T`Si $d\mid a$ et $d\mid b$, alors $d\mid au+bv$ pour tous $u$ et $v$ dans $\mathbb{Z}$.`,
      T`Si $a\mid b$ et $b\mid c$, alors $a\mid c$.`,
      T`Si $a\mid b$ et $b\neq0$, alors $|a|\leqslant|b|$ : un entier non nul n'a qu'un nombre fini de diviseurs.`
    ] },
    { type: "thm", titre: "Entiers associés", colle: T`$a\mid b$ et $b\mid a$ si et seulement si $|a|=|b|$`,
      enonce: T`Soit $a$ et $b$ dans $\mathbb{Z}$. $a\mid b$ et $b\mid a$ si et seulement si $|a|=|b|$, c'est-à-dire $b=a$ ou $b=-a$.`,
      demo: [
        [T`Si $b=ka$ et $a=k'b$, quelle relation obtient-on entre $a$, $k$ et $k'$ ?`, T`$a=kk'a$, donc $a(1-kk')=0$.`, T`Supposons $b=ka$ et $a=k'b$ avec $k$ et $k'$ entiers. Alors $a=kk'a$, soit $a(1-kk')=0$.`],
        [T`Quels sont les deux cas ?`, T`Si $a=0$, alors $b=0$. Sinon, $kk'=1$ : $k$ est un entier dont l'inverse est entier, donc $k=1$ ou $k=-1$, et $b=\pm a$. Réciproquement, $a$ et $-a$ se divisent l'un l'autre.`]
      ] },
    { type: "thm", titre: "Division euclidienne", colle: "le théorème de la division euclidienne",
      enonce: T`Soit $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$. Il existe un unique couple $(q\,;\,r)\in\mathbb{Z}\times\mathbb{N}$ tel que $a=bq+r$ et $0\leqslant r<b$.`,
      note: T`$q$ est le quotient, $r$ le reste. $b$ divise $a$ si et seulement si $r=0$.`,
      demo: [
        [T`Pour l'existence, quel entier $q$ choisir ? Pense à $\frac ab$.`, T`$q=\left\lfloor\frac ab\right\rfloor$ : $q\leqslant\frac ab<q+1$.`, T`<strong>Existence.</strong> Soit $q=\left\lfloor\frac ab\right\rfloor$ : $q\leqslant\frac ab<q+1$.`],
        [T`Que devient cet encadrement quand on multiplie par $b$ ? Quel est le reste ?`, T`$bq\leqslant a<bq+b$, car $b>0$. Avec $r=a-bq$, on a $0\leqslant r<b$, et $r$ est entier.`, T`Comme $b>0$, $bq\leqslant a<bq+b$. On pose $r=a-bq$ : c'est un entier, et $0\leqslant r<b$.`],
        [T`Pour l'unicité, on suppose $a=bq+r=bq'+r'$. Que peut-on dire de $r'-r$ ?`, T`$r'-r=b(q-q')$ est un multiple de $b$, et $-b<r'-r<b$. Le seul multiple de $b$ strictement compris entre $-b$ et $b$ est $0$ : $r=r'$, puis $q=q'$.`, T`<strong>Unicité.</strong> Si $a=bq+r=bq'+r'$, alors $r'-r=b(q-q')$ est un multiple de $b$, et $-b<r'-r<b$. Le seul multiple de $b$ strictement compris entre $-b$ et $b$ est $0$ : $r=r'$, puis $q=q'$ car $b\neq0$.`]
      ] },
    { type: "methode", titre: "Traiter une divisibilité qui dépend d'un entier",
      texte: T`On retranche un multiple du diviseur pour faire disparaître $n$.`,
      exemple: T`Trouver les entiers naturels $n$ tels que $n+2$ divise $3n+17$.`,
      etapes: [
        ["Faire disparaître $n$", T`$3n+17=3(n+2)+11$. Donc $n+2\mid3n+17$ si et seulement si $n+2\mid11$.`],
        ["Lister", T`$n+2\geqslant2$, et les diviseurs positifs de $11$ sont $1$ et $11$ : $n+2=11$.`],
        ["Conclure", T`$n=9$ est la seule solution. Contrôle : $3\times9+17=44=4\times11$.`]
      ] },
    { type: "pieges", items: [
      ["Un reste négatif", T`$-17=5\times(-3)-2$ n'est pas la division euclidienne. C'est $-17=5\times(-4)+3$.`],
      ["Diviser au lieu de divisibilité", T`$a\mid b$ est une phrase, vraie ou fausse. $\frac ba$ est un nombre.`],
      ["Croire à la réciproque", T`$d\mid a+b$ n'entraîne pas $d\mid a$ : $5\mid2+3$.`]
    ] }
  ],
  atoi: T`Montre que le carré d'un entier impair a toujours $1$ pour reste dans la division par $8$.`
},
/* ================================================================== 7.2 */
{
  id: "pgcd-euclide", num: "7.2", titre: "PGCD, PPCM, algorithme d'Euclide", court: "PGCD et Euclide", duree: 35,
  accroche: T`Pour simplifier $\frac{1071}{462}$, inutile de factoriser. Trois divisions suffisent, par une méthode vieille de vingt-trois siècles qui tourne encore dans tous les ordinateurs.`,
  avant: [["Multiples, diviseurs, parité", "multiples"], ["PGCD, théorèmes de Bézout et de Gauss", "pgcd-bezout"]],
  vignette: "euclide",
  blocs: [
    { type: "def", titre: "PGCD et PPCM", figure: "euclide",
      texte: T`Soit $a$ et $b$ deux entiers non tous les deux nuls. Leur <strong>PGCD</strong>, noté $a\wedge b$, est le plus grand de leurs diviseurs communs. Si $a$ et $b$ sont tous deux différents de $0$, leur <strong>PPCM</strong>, noté $a\vee b$, est le plus petit de leurs multiples communs strictement positifs.`,
      suite: T`Le signe ne compte pas : $a\wedge b=|a|\wedge|b|$. Et $a\wedge0=|a|$ si $a\neq0$.` },
    { type: "thm", titre: "L'étape d'Euclide", colle: T`$a\wedge b=b\wedge r$, où $r$ est le reste de $a$ par $b$`,
      enonce: T`Soit $a\in\mathbb{Z}$, $b\in\mathbb{N}^*$ et $r$ le reste de la division de $a$ par $b$. Les diviseurs communs de $a$ et $b$ sont ceux de $b$ et $r$. En particulier, $a\wedge b=b\wedge r$.`,
      demo: [
        [T`On écrit $a=bq+r$. Si $d$ divise $a$ et $b$, pourquoi divise-t-il $r$ ?`, T`$r=a-bq$ est une combinaison de $a$ et $b$ : $d\mid r$.`, T`On écrit $a=bq+r$. Si $d$ divise $a$ et $b$, il divise $r=a-bq$, qui en est une combinaison.`],
        [T`Et dans l'autre sens ?`, T`Si $d$ divise $b$ et $r$, il divise $a=bq+r$. Les deux ensembles de diviseurs communs sont égaux, donc leurs plus grands éléments aussi.`]
      ] },
    { type: "thm", titre: "Algorithme d'Euclide", colle: "l'algorithme d'Euclide et les diviseurs communs",
      enonce: T`Soit $a\geqslant b>0$. On pose $r_0=a$, $r_1=b$ et, tant que $r_{k}\neq0$, $r_{k+1}$ est le reste de $r_{k-1}$ par $r_k$. On finit par obtenir un reste nul, et le <strong>dernier reste non nul</strong> est $a\wedge b$. De plus, les diviseurs communs de $a$ et $b$ sont exactement les diviseurs de $a\wedge b$.`,
      demo: [
        [T`Pourquoi le calcul s'arrête-t-il ?`, T`$r_1>r_2>r_3>\cdots\geqslant0$ : une suite strictement décroissante d'entiers naturels est finie. Un reste est donc nul.`, T`Les restes vérifient $r_1>r_2>r_3>\cdots\geqslant0$. Une suite strictement décroissante d'entiers naturels est finie : un reste est nul.`],
        [T`Soit $r_n$ le dernier reste non nul. Qu'est-ce qui ne change pas d'une ligne à la suivante ?`, T`L'ensemble des diviseurs communs. Ceux de $a$ et $b$ sont donc ceux de $r_n$ et $0$, c'est-à-dire tous les diviseurs de $r_n$.`, T`Soit $r_n$ le dernier reste non nul. D'une ligne à la suivante, l'ensemble des diviseurs communs ne change pas : ceux de $a$ et $b$ sont ceux de $r_n$ et $0$, c'est-à-dire tous les diviseurs de $r_n$.`],
        [T`Comment conclure ?`, T`Le plus grand diviseur de $r_n$ est $r_n$ : $a\wedge b=r_n$, et les diviseurs communs de $a$ et $b$ sont ses diviseurs.`]
      ] },
    { type: "thm", titre: "Multiples communs", colle: "tout multiple commun est un multiple du PPCM",
      enonce: T`Soit $a$ et $b$ non nuls. Tout multiple commun de $a$ et $b$ est un multiple de $a\vee b$.`,
      demo: [
        [T`Soit $m=a\vee b$ et $M$ un multiple commun. Quelle opération relie $M$ et $m$ ?`, T`La division euclidienne : $M=mq+r$ avec $0\leqslant r<m$.`, T`Soit $m=a\vee b$ et $M$ un multiple commun. On divise : $M=mq+r$ avec $0\leqslant r<m$.`],
        [T`Que peut-on dire de $r$ ?`, T`$r=M-mq$ est un multiple commun de $a$ et $b$, positif ou nul, strictement plus petit que $m$. Comme $m$ est le plus petit multiple commun strictement positif, $r=0$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Pour $k\in\mathbb{N}^*$ : $(ka)\wedge(kb)=k\,(a\wedge b)$. On multiplie par $k$ toutes les lignes de l'algorithme.`,
      T`Pour $a$ et $b$ dans $\mathbb{N}^*$ : $(a\wedge b)\times(a\vee b)=ab$. On le voit avec les nombres premiers (fiche 7.3).`
    ] },
    { type: "methode", titre: "Calculer un PGCD, puis un PPCM",
      texte: T`On divise, puis on décale : le diviseur devient le dividende, le reste devient le diviseur.`,
      exemple: T`Calculer $1071\wedge462$ et $1071\vee462$.`,
      etapes: [
        ["Diviser", T`$1071=462\times2+147$, puis $462=147\times3+21$, puis $147=21\times7+0$.`],
        ["Lire le PGCD", T`Le dernier reste non nul est $21$ : $1071\wedge462=21$.`],
        ["En déduire le PPCM", T`$1071\vee462=\frac{1071\times462}{21}=1071\times22=23\,562$.`]
      ] },
    { type: "pieges", items: [
      ["Répondre le dernier reste", T`Le dernier reste est toujours $0$. C'est le dernier reste <strong>non nul</strong> qu'on cherche.`],
      ["Oublier le cas nul", T`$a\wedge0=|a|$, et non $0$ : tout entier divise $0$.`],
      ["Généraliser à trois nombres", T`$(a\wedge b)\times(a\vee b)=ab$ n'a pas d'équivalent avec trois nombres.`]
    ] }
  ],
  atoi: T`Soit $n\in\mathbb{N}$. Calcule $(5n+3)\wedge(3n+2)$, puis explique pourquoi la fraction $\frac{5n+3}{3n+2}$ est toujours irréductible.`
},
/* ================================================================== 7.3 */
{
  id: "nombres-premiers", num: "7.3", titre: "Nombres premiers", court: "Nombres premiers", duree: 40,
  accroche: T`Multiplier, c'est facile. Revenir en arrière et retrouver les facteurs, c'est une autre histoire. Mais le résultat est toujours le même, et il dit tout du nombre de départ.`,
  avant: [["Multiples, diviseurs, parité", "multiples"], ["Nombres premiers, petit théorème de Fermat", "premiers"]],
  vignette: "crible",
  blocs: [
    { type: "def", titre: "Nombre premier", figure: "crible",
      texte: T`Un entier $p\geqslant2$ est <strong>premier</strong> si ses seuls diviseurs positifs sont $1$ et $p$. Un entier $n\geqslant2$ qui n'est pas premier est <strong>composé</strong> :`,
      formule: T`n=ab\quad\text{avec }1<a<n\text{ et }1<b<n`,
      suite: T`$1$ n'est ni premier ni composé. La figure est le <strong>crible d'Ératosthène</strong> : on barre les multiples de chaque nombre premier.`, suiteEcran: true },
    { type: "thm", titre: "Un diviseur premier, et où le chercher", colle: "l'existence d'un diviseur premier, et le test jusqu'à la racine carrée",
      enonce: T`Tout entier $n\geqslant2$ a au moins un diviseur premier. Si $n$ est composé, il en a un inférieur ou égal à $\sqrt n$.`,
      demo: [
        [T`Parmi les diviseurs de $n$ supérieurs ou égaux à $2$, lequel choisir ?`, T`Le plus petit, noté $p$. Il existe, car $n$ lui-même en est un.`, T`Soit $p$ le plus petit diviseur de $n$ supérieur ou égal à $2$ : il existe, car $n$ en est un.`],
        [T`Pourquoi $p$ est-il premier ?`, T`Un diviseur $d$ de $p$ avec $1<d<p$ diviserait $n$ : ce serait un diviseur plus petit que $p$. C'est impossible.`, T`$p$ est premier : un diviseur $d$ de $p$ avec $1<d<p$ diviserait $n$, ce qui contredit le choix de $p$.`],
        [T`Si $n$ est composé, comment comparer $p$ et $\sqrt n$ ?`, T`$n=pm$ avec $m\geqslant2$, et $m$ divise $n$ : $m\geqslant p$. Donc $n=pm\geqslant p^2$, soit $p\leqslant\sqrt n$.`, T`Si $n$ est composé, $n=pm$ avec $m\geqslant2$. Comme $m$ divise $n$, $m\geqslant p$. Donc $n\geqslant p^2$, soit $p\leqslant\sqrt n$.`]
      ] },
    { type: "thm", titre: "Une infinité de nombres premiers", colle: "l'infinité des nombres premiers",
      enonce: T`L'ensemble des nombres premiers est infini.`,
      demo: [
        [T`Par l'absurde : supposons qu'il n'y en ait que $r$, notés $p_1,\ldots,p_r$. Quel nombre aucun d'eux ne divise ?`, T`$N=p_1p_2\cdots p_r+1$. Le reste de $N$ par chacun des $p_i$ est $1$.`, T`Par l'absurde, supposons qu'il n'y ait que $r$ nombres premiers, $p_1,\ldots,p_r$. Soit $N=p_1p_2\cdots p_r+1$. Le reste de $N$ par chacun des $p_i$ est $1$.`],
        [T`Où est la contradiction ?`, T`$N\geqslant2$ a un diviseur premier, qui devrait être l'un des $p_i$. Or aucun ne divise $N$.`]
      ] },
    { type: "thm", titre: "Décomposition en facteurs premiers", admis: true,
      enonce: T`Tout entier $n\geqslant2$ s'écrit $n=p_1^{\alpha_1}p_2^{\alpha_2}\cdots p_r^{\alpha_r}$, où $p_1<p_2<\cdots<p_r$ sont premiers et où les $\alpha_i$ sont dans $\mathbb{N}^*$. Cette écriture est unique.`,
      note: T`En PCSI et en PTSI, la démonstration est hors programme. En MPSI et MP2I, elle est à la fiche 7.5.` },
    { type: "prop", titre: "Tout lire sur la décomposition", items: [
      T`Les diviseurs positifs de $n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$ sont les $p_1^{\beta_1}\cdots p_r^{\beta_r}$ avec $0\leqslant\beta_i\leqslant\alpha_i$. Il y en a $(\alpha_1+1)\cdots(\alpha_r+1)$.`,
      T`On écrit $a$ et $b$ avec les mêmes nombres premiers, quitte à mettre des exposants nuls. Pour $a\wedge b$, on garde le plus petit des deux exposants ; pour $a\vee b$, le plus grand.`,
      T`Comme $\min(\alpha,\beta)+\max(\alpha,\beta)=\alpha+\beta$, on retrouve $(a\wedge b)\times(a\vee b)=ab$.`
    ] },
    { type: "methode", titre: "Décomposer un entier et compter ses diviseurs",
      texte: T`On divise par $2$, $3$, $5$, $7$… autant de fois que possible. On s'arrête quand le nombre premier testé dépasse la racine carrée de ce qui reste.`,
      exemple: T`Décomposer $5544$. Combien a-t-il de diviseurs positifs ?`,
      etapes: [
        ["Diviser", T`$5544=2^3\times693$, puis $693=3^2\times77$, puis $77=7\times11$.`],
        ["Écrire", T`$5544=2^3\times3^2\times7\times11$.`],
        ["Compter", T`$(3+1)(2+1)(1+1)(1+1)=48$ diviseurs positifs.`]
      ] },
    { type: "pieges", items: [
      ["Croire que $N$ est premier", T`Dans la démonstration d'Euclide, $N$ peut être composé : $2\times3\times5\times7\times11\times13+1=30\,031=59\times509$.`],
      ["Compter $1$ parmi les nombres premiers", T`La décomposition ne serait plus unique : $6=2\times3=1\times2\times3$.`],
      ["Tester trop loin", T`Pour savoir si $211$ est premier, il suffit d'essayer $2$, $3$, $5$, $7$, $11$ et $13$, car $17^2>211$.`]
    ] }
  ],
  atoi: T`Soit $n\geqslant2$. Montre que si $2^n-1$ est premier, alors $n$ est premier. Pense à $x^b-1=(x-1)(1+x+\cdots+x^{b-1})$.`
},
/* ================================================================== 7.4 */
{
  id: "bezout-gauss", num: "7.4", mpsi: true, titre: "Bézout et Gauss", court: "Bézout et Gauss", duree: 45,
  accroche: T`Avec une règle de $15$ cm et une de $7$ cm, on peut mesurer $1$ cm : $15-2\times7=1$. Deux entiers sans facteur commun permettent d'atteindre tous les autres.`,
  avant: [["PGCD, théorèmes de Bézout et de Gauss", "pgcd-bezout"], ["Point d'intersection de deux droites", "intersection"]],
  vignette: "reseau",
  blocs: [
    { type: "def", titre: "Entiers premiers entre eux", figure: "reseau",
      texte: T`Deux entiers $a$ et $b$, non tous les deux nuls, sont <strong>premiers entre eux</strong> si leur seul diviseur commun positif est $1$ :`,
      formule: T`a\wedge b=1`,
      suite: T`Pour plus de deux entiers, on distingue : premiers entre eux <strong>dans leur ensemble</strong> (aucun diviseur commun à tous, sauf $1$) et <strong>deux à deux</strong>. $6$, $10$ et $15$ le sont dans leur ensemble, pas deux à deux.` },
    { type: "thm", titre: "Relation de Bézout", colle: "l'existence d'une relation de Bézout",
      enonce: T`Soit $a$ et $b$ deux entiers non tous les deux nuls. Il existe $u$ et $v$ dans $\mathbb{Z}$ tels que $au+bv=a\wedge b$.`,
      note: T`Ce couple n'est pas unique : on peut ajouter $b$ à $u$ et retirer $a$ à $v$.`,
      demo: [
        [T`On se ramène à $a\geqslant b>0$ et on déroule l'algorithme d'Euclide. Que peut-on dire de $r_0=a$ et $r_1=b$ ?`, T`Ce sont des combinaisons de $a$ et $b$ : $a=1\times a+0\times b$ et $b=0\times a+1\times b$.`, T`Quitte à changer des signes et à échanger, on suppose $a\geqslant b\geqslant0$. Si $b=0$, $a\wedge b=a=1\times a+0\times b$. Sinon, dans l'algorithme d'Euclide, $r_0=a$ et $r_1=b$ sont des combinaisons de $a$ et $b$ à coefficients entiers.`],
        [T`Si $r_{k-1}$ et $r_k$ sont des combinaisons de $a$ et $b$, pourquoi $r_{k+1}$ aussi ?`, T`$r_{k+1}=r_{k-1}-q_kr_k$ : une combinaison de combinaisons. Par récurrence, tous les restes en sont, et le dernier non nul est $a\wedge b$.`, T`Si $r_{k-1}$ et $r_k$ le sont, $r_{k+1}=r_{k-1}-q_kr_k$ aussi. Par récurrence, tous les restes sont des combinaisons de $a$ et $b$, en particulier le dernier non nul, qui est $a\wedge b$.`]
      ] },
    { type: "thm", titre: "Théorème de Bézout", colle: "le théorème de Bézout",
      enonce: T`$a$ et $b$ sont premiers entre eux si et seulement s'il existe $u$ et $v$ dans $\mathbb{Z}$ tels que $au+bv=1$.`,
      demo: [
        [T`Quel sens vient d'être démontré ?`, T`Si $a\wedge b=1$, la relation de Bézout donne $au+bv=1$.`],
        [T`Réciproquement, si $au+bv=1$, que dire d'un diviseur commun de $a$ et $b$ ?`, T`Il divise $au+bv=1$ : c'est $1$ ou $-1$. Donc $a\wedge b=1$.`, T`Réciproquement, si $au+bv=1$, un diviseur commun de $a$ et $b$ divise $au+bv=1$ : c'est $1$ ou $-1$. Donc $a\wedge b=1$.`]
      ] },
    { type: "thm", titre: "Lemme de Gauss", colle: "le lemme de Gauss",
      enonce: T`Si $a\mid bc$ et si $a\wedge b=1$, alors $a\mid c$.`,
      demo: [
        [T`Que donne le théorème de Bézout ? Comment y faire apparaître $c$ ?`, T`$au+bv=1$. On multiplie par $c$ : $acu+bcv=c$.`, T`Comme $a\wedge b=1$, il existe $u$ et $v$ tels que $au+bv=1$. On multiplie par $c$ : $acu+bcv=c$.`],
        [T`Pourquoi $a$ divise-t-il ce premier membre ?`, T`$a$ divise $acu$, et $a$ divise $bc$, donc $bcv$. Il divise la somme, qui est $c$.`]
      ] },
    { type: "thm", titre: "Deux conséquences", colle: "si deux entiers premiers entre eux divisent n, leur produit aussi",
      enonce: T`Si $a\mid n$, $b\mid n$ et $a\wedge b=1$, alors $ab\mid n$. Si $a\wedge n=1$ et $b\wedge n=1$, alors $(ab)\wedge n=1$.`,
      demo: [
        [T`Première phrase : on écrit $n=ak$. Que dire de $b$ ?`, T`$b\mid ak$ et $a\wedge b=1$ : d'après Gauss, $b\mid k$. Donc $k=bk'$ et $n=abk'$.`, T`On écrit $n=ak$. $b\mid ak$ et $a\wedge b=1$ : d'après Gauss, $b\mid k$. Donc $k=bk'$ et $n=abk'$.`],
        [T`Seconde phrase : on a $au+nv=1$ et $bu'+nv'=1$. Que faire de ces deux égalités ?`, T`On les multiplie : $1=(au+nv)(bu'+nv')=ab\,uu'+n(\ldots)$, où la parenthèse est un entier. D'après Bézout, $(ab)\wedge n=1$.`, T`On écrit $au+nv=1$ et $bu'+nv'=1$, et on multiplie : $1=ab\,uu'+n(auv'+bu'v+nvv')$. D'après Bézout, $(ab)\wedge n=1$.`]
      ] },
    { type: "prop", titre: "Autres usages", items: [
      T`Si $d=a\wedge b$, on écrit $a=da'$ et $b=db'$ avec $a'\wedge b'=1$. Tout rationnel a une écriture irréductible, unique si le dénominateur est positif.`,
      T`Pour $a_1,\ldots,a_n$ non tous nuls, le PGCD est encore une combinaison $a_1u_1+\cdots+a_nu_n$ à coefficients entiers.`
    ] },
    { type: "methode", titre: T`Résoudre $ax+by=c$ dans $\mathbb{Z}^2$`,
      texte: T`Une solution existe si et seulement si $a\wedge b$ divise $c$. On en trouve une, puis Gauss donne toutes les autres.`,
      exemple: T`Résoudre $26x+11y=3$ dans $\mathbb{Z}^2$.`,
      etapes: [
        ["Euclide, puis remonter", T`$26=11\times2+4$, $11=4\times2+3$, $4=3+1$. Donc $1=4-3=4-(11-2\times4)=3\times4-11=3\times26-7\times11$.`],
        ["Une solution", T`On multiplie par $3$ : $26\times9+11\times(-21)=3$.`],
        ["Toutes les solutions", T`On soustrait : $26(x-9)=-11(y+21)$. $11\mid26(x-9)$ et $11\wedge26=1$, donc $x=9+11k$, puis $y=-21-26k$, avec $k\in\mathbb{Z}$. Réciproquement, ces couples conviennent.`]
      ] },
    { type: "pieges", items: [
      ["Utiliser Gauss sans son hypothèse", T`$6\mid4\times9$, mais $6\nmid4$ et $6\nmid9$ : $6\wedge4\neq1$.`],
      ["Étendre la réciproque de Bézout", T`$au+bv=2$ ne prouve pas que $a\wedge b=2$, seulement que $a\wedge b$ divise $2$.`],
      ["Oublier la vérification", T`Dans $ax+by=c$, le raisonnement donne des solutions possibles : on vérifie qu'elles conviennent.`]
    ] }
  ],
  atoi: T`Soit $a$, $b$ et $c$ des entiers tels que $a\wedge b=1$ et $c\mid a+b$. Montre que $c\wedge a=1$.`
},
/* ================================================================== 7.5 */
{
  id: "valuations", num: "7.5", mpsi: true, titre: T`Valuations $p$-adiques`, titreSimple: "Valuations p-adiques", court: "Valuations", duree: 40,
  accroche: T`Regarder un entier à travers un seul nombre premier : combien de fois le divise-t-il ? Les produits deviennent des sommes, et la divisibilité une simple comparaison.`,
  avant: [["Nombres premiers, petit théorème de Fermat", "premiers"], ["Puissances", "puissances"]],
  vignette: "diviseurs",
  blocs: [
    { type: "def", titre: "Valuation", figure: "diviseurs",
      texte: T`Soit $p$ un nombre premier et $n\in\mathbb{N}^*$. La <strong>valuation $p$-adique</strong> de $n$, notée $v_p(n)$, est le plus grand entier $k$ tel que $p^k$ divise $n$ :`,
      formule: T`n=p^{v_p(n)}\,m\quad\text{avec }p\nmid m`,
      suite: T`$v_p(n)=0$ si et seulement si $p$ ne divise pas $n$. Exemple : $360=2^3\times3^2\times5$, donc $v_2(360)=3$, $v_3(360)=2$ et $v_7(360)=0$.` },
    { type: "thm", titre: "Lemme d'Euclide", colle: "si un nombre premier divise un produit, il divise un des facteurs",
      enonce: T`Soit $p$ un nombre premier. Si $p\mid ab$, alors $p\mid a$ ou $p\mid b$.`,
      demo: [
        [T`Si $p$ ne divise pas $a$, que vaut $p\wedge a$ ?`, T`C'est un diviseur positif de $p$, donc $1$ ou $p$. Ce n'est pas $p$, qui ne divise pas $a$ : $p\wedge a=1$.`, T`Supposons que $p$ ne divise pas $a$. $p\wedge a$ est un diviseur positif de $p$, donc $1$ ou $p$, et ce n'est pas $p$ : $p\wedge a=1$.`],
        [T`Quel résultat conclut ?`, T`Le lemme de Gauss : $p\mid ab$ et $p\wedge a=1$, donc $p\mid b$.`]
      ] },
    { type: "thm", titre: "Décomposition : existence et unicité", colle: "l'existence et l'unicité de la décomposition en facteurs premiers",
      enonce: T`Tout entier $n\geqslant2$ est un produit de nombres premiers, unique à l'ordre près des facteurs.`,
      demo: [
        [T`Pour l'existence, quel type de récurrence convient ?`, T`Une récurrence forte. Si $n$ est premier, c'est fini. Sinon, $n=ab$ avec $2\leqslant a<n$ et $2\leqslant b<n$ : $a$ et $b$ sont des produits de nombres premiers, donc $n$ aussi.`, T`<strong>Existence</strong>, par récurrence forte sur $n\geqslant2$. Si $n$ est premier, c'est fini. Sinon, $n=ab$ avec $2\leqslant a<n$ et $2\leqslant b<n$ : $a$ et $b$ sont des produits de nombres premiers, donc $n$ aussi.`],
        [T`Pour l'unicité, on suppose que $p_1\cdots p_r=q_1\cdots q_s$, tous premiers. Que donne le lemme d'Euclide ?`, T`$p_1$ divise le produit des $q_j$, donc l'un d'eux. Comme $q_j$ est premier et $p_1\neq1$, $p_1=q_j$.`, T`<strong>Unicité</strong>, par récurrence forte aussi. Si $n=p_1\cdots p_r=q_1\cdots q_s$ avec tous ces nombres premiers, $p_1$ divise l'un des $q_j$. Comme $q_j$ est premier et $p_1\neq1$, $p_1=q_j$.`],
        [T`Comment continuer ?`, T`On simplifie par $p_1$. Si $n=p_1$, il ne reste rien des deux côtés. Sinon, $\frac{n}{p_1}<n$ : par hypothèse de récurrence, les facteurs restants sont les mêmes.`]
      ] },
    { type: "thm", titre: "Produit et divisibilité", colle: "la valuation d'un produit et le critère de divisibilité",
      enonce: T`Soit $a$ et $b$ dans $\mathbb{N}^*$. Pour tout $p$ premier, $v_p(ab)=v_p(a)+v_p(b)$. De plus, $a\mid b$ si et seulement si $v_p(a)\leqslant v_p(b)$ pour tout $p$ premier.`,
      demo: [
        [T`On écrit $a=p^\alpha a'$ et $b=p^\beta b'$, où $p$ ne divise ni $a'$ ni $b'$. Que dire de $ab$ ?`, T`$ab=p^{\alpha+\beta}a'b'$, et $p\nmid a'b'$ d'après le lemme d'Euclide. Donc $v_p(ab)=\alpha+\beta$.`, T`On écrit $a=p^\alpha a'$ et $b=p^\beta b'$, où $p$ ne divise ni $a'$ ni $b'$. Alors $ab=p^{\alpha+\beta}a'b'$, et $p\nmid a'b'$ d'après le lemme d'Euclide. Donc $v_p(ab)=\alpha+\beta$.`],
        [T`Si $b=ak$, que devient cette formule ?`, T`$v_p(b)=v_p(a)+v_p(k)\geqslant v_p(a)$.`, T`Si $b=ak$, alors $v_p(b)=v_p(a)+v_p(k)\geqslant v_p(a)$.`],
        [T`Réciproquement, comment fabriquer $k$ ?`, T`$k=\prod p^{v_p(b)-v_p(a)}$, produit pris sur les nombres premiers qui divisent $b$. Les exposants sont positifs ou nuls : $k$ est un entier, et $ak=b$.`, T`Réciproquement, si $v_p(a)\leqslant v_p(b)$ pour tout $p$, on pose $k=\prod p^{v_p(b)-v_p(a)}$, produit pris sur les nombres premiers qui divisent $b$. C'est un entier, et $ak=b$.`]
      ] },
    { type: "prop", titre: "PGCD et PPCM", items: [
      T`$v_p(a\wedge b)=\min(v_p(a),v_p(b))$ et $v_p(a\vee b)=\max(v_p(a),v_p(b))$.`,
      T`Pour une somme, on a seulement $v_p(a+b)\geqslant\min(v_p(a),v_p(b))$. Il y a égalité si $v_p(a)\neq v_p(b)$.`
    ] },
    { type: "methode", titre: "Montrer une irrationalité avec une valuation",
      texte: T`On écrit l'égalité avec des entiers, puis on compare la valuation des deux membres pour un nombre premier bien choisi.`,
      exemple: T`Montrer que $\sqrt{12}$ est irrationnel.`,
      etapes: [
        ["Une égalité entre entiers", T`Par l'absurde, $\sqrt{12}=\frac ab$ avec $a$ et $b$ dans $\mathbb{N}^*$ : $a^2=12b^2$.`],
        ["Choisir $p$", T`$12=2^2\times3$ : l'exposant de $3$ est impair. On prend $p=3$.`],
        ["Comparer", T`$v_3(a^2)=2v_3(a)$ est pair, $v_3(12b^2)=1+2v_3(b)$ est impair : c'est absurde.`]
      ] },
    { type: "pieges", items: [
      ["Ajouter les valuations d'une somme", T`$v_2(2+6)=3$, alors que $v_2(2)=v_2(6)=1$.`],
      ["Oublier que $p$ est premier", T`$6\mid4\times9$, mais $6\nmid4$ et $6\nmid9$ : le lemme d'Euclide est faux pour $6$.`],
      ["Choisir un mauvais nombre premier", T`Pour $\sqrt{12}$, $p=2$ ne donne aucune contradiction : les deux valuations sont paires.`]
    ] }
  ],
  atoi: T`Soit $a$ et $b$ dans $\mathbb{N}^*$ et $n\in\mathbb{N}^*$. Montre que si $a^n$ divise $b^n$, alors $a$ divise $b$.`
},
/* ================================================================== 7.6 */
{
  id: "congruences-modulo", num: "7.6", mpsi: true, titre: "Congruences", court: "Congruences", duree: 35,
  accroche: T`Il est $22$ h. Dans $5$ heures, il sera $3$ h. Compter en oubliant les tours complets : on garde les restes, et on calcule avec eux comme avec des nombres.`,
  avant: [["Division euclidienne et congruences", "congruences"], ["Démontrer par récurrence", "recurrence"]],
  vignette: "horloge",
  blocs: [
    { type: "def", titre: "Congruence", figure: "horloge",
      texte: T`Soit $n\in\mathbb{N}^*$. Deux entiers $a$ et $b$ sont <strong>congrus modulo $n$</strong> si leur différence est un multiple de $n$ :`,
      formule: T`a\equiv b\ [n]\iff n\mid a-b`,
      suite: T`C'est une relation d'équivalence sur $\mathbb{Z}$. $a\equiv b\ [n]$ si et seulement si $a$ et $b$ ont le même reste dans la division par $n$. Tout entier est congru à un seul des nombres $0,1,\ldots,n-1$.` },
    { type: "thm", titre: "Calculer avec des congruences", colle: "la compatibilité de la congruence avec la somme, le produit et les puissances",
      enonce: T`Si $a\equiv a'\ [n]$ et $b\equiv b'\ [n]$, alors $a+b\equiv a'+b'\ [n]$, $ab\equiv a'b'\ [n]$, et $a^k\equiv a'^k\ [n]$ pour tout $k\in\mathbb{N}$.`,
      demo: [
        [T`Pour la somme, que vaut $(a+b)-(a'+b')$ ?`, T`$(a-a')+(b-b')$ : une somme de deux multiples de $n$.`, T`<strong>Somme.</strong> $(a+b)-(a'+b')=(a-a')+(b-b')$ est une somme de deux multiples de $n$.`],
        [T`Pour le produit, comment faire apparaître $a-a'$ et $b-b'$ dans $ab-a'b'$ ?`, T`On ajoute et on retire $a'b$ : $ab-a'b'=(a-a')b+a'(b-b')$, multiple de $n$.`, T`<strong>Produit.</strong> $ab-a'b'=(a-a')b+a'(b-b')$ est un multiple de $n$.`],
        [T`Et pour les puissances ?`, T`Par récurrence sur $k$, avec le produit : $a^{k+1}=a^k\times a\equiv a'^k\times a'$.`, T`<strong>Puissances.</strong> Par récurrence sur $k$ : c'est vrai pour $k=0$, et $a^{k+1}=a^k\times a\equiv a'^k\times a'\ [n]$.`]
      ] },
    { type: "thm", titre: "Critères de divisibilité par 9 et par 11", colle: "les critères de divisibilité par 9 et par 11",
      enonce: T`Soit $N=\sum_{i=0}^{k}c_i\,10^i$, où les $c_i$ sont les chiffres de $N$. Alors $N\equiv\sum_{i=0}^{k}c_i\ [9]$ et $N\equiv\sum_{i=0}^{k}(-1)^ic_i\ [11]$.`,
      demo: [
        [T`À quoi $10$ est-il congru modulo $9$ ? modulo $11$ ?`, T`$10\equiv1\ [9]$ et $10\equiv-1\ [11]$.`],
        [T`Que deviennent les puissances de $10$ ?`, T`$10^i\equiv1\ [9]$ et $10^i\equiv(-1)^i\ [11]$. On multiplie par $c_i$, puis on additionne.`]
      ] },
    { type: "prop", titre: "Changer de modulo, simplifier", items: [
      T`Si $a\equiv b\ [n]$ et $d\mid n$, alors $a\equiv b\ [d]$.`,
      T`Pour $k\in\mathbb{N}^*$ : $ka\equiv kb\ [kn]$ si et seulement si $a\equiv b\ [n]$.`,
      T`Si $ka\equiv kb\ [n]$ et si $k\wedge n=1$, alors $a\equiv b\ [n]$ : c'est le lemme de Gauss.`
    ] },
    { type: "methode", titre: "Trouver le reste d'une grande puissance",
      texte: T`On cherche un exposant qui donne $1$ ou $-1$, puis on divise l'exposant demandé.`,
      exemple: T`Quel est le reste de $5^{2026}$ dans la division par $13$ ?`,
      etapes: [
        ["Premières puissances", T`$5^2=25\equiv-1\ [13]$, donc $5^4\equiv1\ [13]$.`],
        ["Diviser l'exposant", T`$2026=4\times506+2$.`],
        ["Conclure", T`$5^{2026}=(5^4)^{506}\times5^2\equiv1\times(-1)\equiv12\ [13]$. Le reste est $12$.`]
      ] },
    { type: "pieges", items: [
      ["Simplifier sans condition", T`$2\times1\equiv2\times4\ [6]$, mais $1\not\equiv4\ [6]$.`],
      ["Réduire l'exposant modulo $n$", T`$2^5\not\equiv2^2\ [3]$, alors que $5\equiv2\ [3]$. La base se réduit modulo $n$, pas l'exposant.`],
      ["Répondre un nombre négatif", T`$-1\equiv12\ [13]$ : la congruence est juste, mais le reste est $12$.`]
    ] }
  ],
  atoi: T`Montre que, pour tout $n\in\mathbb{N}$, $3^{2n+1}+2^{n+2}$ est divisible par $7$.`
},
/* ================================================================== 7.7 */
{
  id: "inverses-fermat", num: "7.7", mpsi: true, titre: T`Inverse modulo $n$, petit théorème de Fermat`, titreSimple: "Inverse modulo n, petit théorème de Fermat", court: "Inverses et Fermat", duree: 45,
  accroche: T`Diviser par $7$ sur un cadran de $26$ heures ? C'est multiplier par $15$. On sait exactement quand c'est possible, et c'est sur ce tour de main que repose le chiffrement d'internet.`,
  avant: [["Division euclidienne et congruences", "congruences"], ["Nombres premiers, petit théorème de Fermat", "premiers"]],
  vignette: "cordes",
  blocs: [
    { type: "def", titre: T`Inverse modulo $n$`, figure: "cordes",
      texte: T`Soit $n\geqslant2$ et $a\in\mathbb{Z}$. Un <strong>inverse de $a$ modulo $n$</strong> est un entier $u$ tel que`,
      formule: T`au\equiv1\ [n]`,
      suite: T`Exemple : $7\times15=105=4\times26+1$, donc $15$ est un inverse de $7$ modulo $26$. L'étude des anneaux $\mathbb{Z}/n\mathbb{Z}$ est hors programme.` },
    { type: "thm", titre: "Quand l'inverse existe", colle: T`$a$ a un inverse modulo $n$ si et seulement si $a\wedge n=1$`,
      enonce: T`$a$ a un inverse modulo $n$ si et seulement si $a\wedge n=1$. Dans ce cas, deux inverses de $a$ sont congrus modulo $n$.`,
      demo: [
        [T`Comment traduire $au\equiv1\ [n]$ par une égalité ?`, T`Il existe $v\in\mathbb{Z}$ tel que $au+nv=1$. D'après Bézout, un tel couple $(u\,;\,v)$ existe si et seulement si $a\wedge n=1$.`, T`$au\equiv1\ [n]$ signifie qu'il existe $v\in\mathbb{Z}$ tel que $au+nv=1$. D'après Bézout, un tel couple $(u\,;\,v)$ existe si et seulement si $a\wedge n=1$.`],
        [T`Si $u$ et $u'$ sont deux inverses, comment les comparer ?`, T`$u\equiv u(au')=(ua)u'\equiv u'\ [n]$.`, T`Si $u$ et $u'$ sont deux inverses de $a$, alors $u\equiv u(au')=(ua)u'\equiv u'\ [n]$.`]
      ] },
    { type: "thm", titre: "Un lemme sur les coefficients binomiaux", colle: T`$p$ divise $\binom pk$ pour $1\leqslant k\leqslant p-1$`,
      enonce: T`Soit $p$ un nombre premier et $1\leqslant k\leqslant p-1$. Alors $p$ divise $\binom pk$.`,
      demo: [
        [T`Quelle formule fait sortir un facteur $p$ ?`, T`$k\binom pk=p\binom{p-1}{k-1}$. Donc $p$ divise $k\binom pk$.`, T`On a $k\binom pk=p\binom{p-1}{k-1}$. Donc $p$ divise $k\binom pk$.`],
        [T`Pourquoi $p$ ne divise-t-il pas $k$ ?`, T`$1\leqslant k<p$. Donc $p\wedge k=1$ et, d'après Gauss, $p\mid\binom pk$.`]
      ] },
    { type: "thm", titre: "Petit théorème de Fermat", colle: "le petit théorème de Fermat",
      enonce: T`Soit $p$ un nombre premier et $a\in\mathbb{Z}$. Alors $a^p\equiv a\ [p]$. Si de plus $p$ ne divise pas $a$, alors $a^{p-1}\equiv1\ [p]$.`,
      demo: [
        [T`On raisonne par récurrence sur $a\in\mathbb{N}$. Que donne la formule du binôme pour $(a+1)^p$ ?`, T`$(a+1)^p=a^p+1+\sum_{k=1}^{p-1}\binom pka^k\equiv a^p+1\ [p]$, d'après le lemme.`, T`Par récurrence sur $a\in\mathbb{N}$. $0^p=0$. Si $a^p\equiv a\ [p]$, le lemme donne $(a+1)^p=a^p+1+\sum_{k=1}^{p-1}\binom pka^k\equiv a^p+1\equiv a+1\ [p]$.`],
        [T`Et si $a$ est négatif ?`, T`$a$ est congru modulo $p$ à son reste $r\in\mathbb{N}$ : $a^p\equiv r^p\equiv r\equiv a\ [p]$.`, T`Si $a<0$, $a$ est congru modulo $p$ à son reste $r\in\mathbb{N}$ : $a^p\equiv r^p\equiv r\equiv a\ [p]$.`],
        [T`Comment passer à la seconde forme ?`, T`$p\mid a(a^{p-1}-1)$ et $p\wedge a=1$. D'après Gauss, $p\mid a^{p-1}-1$.`, T`Si $p\nmid a$, $p\mid a(a^{p-1}-1)$ et $p\wedge a=1$. D'après Gauss, $p\mid a^{p-1}-1$.`]
      ] },
    { type: "methode", titre: T`Résoudre $ax\equiv b\ [n]$`,
      texte: T`Si $a\wedge n=1$, on multiplie par un inverse de $a$. Sinon, on simplifie d'abord par $a\wedge n$, si ce nombre divise $b$ ; s'il ne divise pas $b$, il n'y a pas de solution.`,
      exemple: T`Résoudre $7x\equiv12\ [26]$, d'inconnue $x\in\mathbb{Z}$.`,
      etapes: [
        ["Chercher un inverse", T`$26=7\times3+5$, $7=5+2$, $5=2\times2+1$. On remonte : $1=5-2\times2=3\times5-2\times7=3\times26-11\times7$. Donc $-11\equiv15$ est un inverse de $7$.`],
        ["Multiplier", T`Si $7x\equiv12$, alors $x\equiv15\times12=180\equiv24\ [26]$.`],
        ["Vérifier et conclure", T`$7\times24=168=6\times26+12$ : les solutions sont les entiers $24+26k$, avec $k\in\mathbb{Z}$.`]
      ] },
    { type: "pieges", items: [
      ["Écrire une fraction", T`$\frac17$ n'a pas de sens modulo $26$. On écrit « $15$ est un inverse de $7$ ».`],
      ["Oublier que $p$ est premier", T`$2^{8}\equiv4\ [9]$ : l'exposant $n-1$ ne marche pas pour $n=9$.`],
      ["Lire la réciproque", T`$2^{340}\equiv1\ [341]$, et pourtant $341=11\times31$.`]
    ] }
  ],
  atoi: T`Montre que, pour tout $n\in\mathbb{Z}$, $42$ divise $n^7-n$.`
}
];
