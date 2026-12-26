"use strict";
/* Problème original du chapitre 10 : deux dés dont la somme se comporte comme celle de deux dés ordinaires.
   Seules les fiches 10.1, 10.3 et 10.5, communes à toutes les filières, sont nécessaires. */
const PROBLEMES_POLYNOMES = [{
  id: "des-truques", titre: "Des dés différents, les mêmes sommes", minutes: 110, fiches: ["polynomes-degre", "racines-multiplicite", "polynomes-irreductibles"],
  intro: T`Avec deux dés ordinaires, tout le monde sait que la somme $7$ est la plus fréquente. Un fabricant de jeux propose deux dés dont les faces portent d'autres nombres entiers strictement positifs, et il affirme que personne ne verra la différence : chaque somme, de $2$ à $12$, s'obtient exactement d'autant de façons qu'avec des dés ordinaires. Est-ce possible ? Et peut-on truquer des dés pour que toutes les sommes aient la même probabilité ? Compter des cas ne suffit pas. Mais si l'on range les faces d'un dé dans un polynôme, additionner deux dés devient une multiplication, et il ne reste qu'à factoriser.`,
  parties: [
    { titre: "A. Un dé, un polynôme", questions: [
      { pts: 1, enonce: T`À un dé dont les faces portent les entiers $a_1,\ldots,a_m$, on associe $A=X^{a_1}+X^{a_2}+\cdots+X^{a_m}$. Que représente le coefficient de $X^k$ dans $A$ ? Que vaut $A(1)$ ?`,
        indices: [T`Prends l'exemple d'un dé dont les faces portent $1$, $1$, $2$ et $5$.`],
        corrige: [T`Le coefficient de $X^k$ est le nombre de faces qui portent l'entier $k$. $A(1)=1+\cdots+1=m$ : c'est le nombre de faces.`] },
      { pts: 2, enonce: T`On lance deux dés, de polynômes $A$ et $B$. Montrer que le coefficient de $X^s$ dans $AB$ est le nombre de couples de faces dont la somme est $s$.`,
        indices: [T`Quel est le coefficient de $X^s$ dans un produit ?`],
        corrige: [T`Soit $\alpha_i$ et $\beta_j$ les coefficients de $A$ et de $B$. Le coefficient de $X^s$ dans $AB$ est $\sum_{i=0}^{s}\alpha_i\beta_{s-i}$.`, T`$\alpha_i\beta_{s-i}$ est le nombre de couples formés d'une face $i$ du premier dé et d'une face $s-i$ du second. En additionnant sur $i$, on compte tous les couples de somme $s$.`] },
      { pts: 1, enonce: T`Soit $D=X+X^2+X^3+X^4+X^5+X^6$, le polynôme d'un dé ordinaire. Quel est le coefficient de $X^9$ dans $D^2$ ?`,
        attendu: { type: "nombre", valeur: "4", forme: "fini", erreurs: [er("2", T`On compte des couples : $(4,5)$ et $(5,4)$ sont différents.`), er("8", T`$1+8$ ne convient pas : les faces vont de $1$ à $6$.`)] },
        indices: ["De combien de façons obtient-on la somme 9 avec deux dés ordinaires ?"],
        correction: T`Les couples de somme $9$ sont $(3,6)$, $(4,5)$, $(5,4)$ et $(6,3)$ : le coefficient est $4$.` },
      { pts: 2, enonce: T`Factoriser $D$ en produit d'irréductibles de $\mathbb{R}[X]$.`,
        attendu: { type: "expr", lettre: "X", valeur: "X(X+1)(X^2+X+1)(X^2-X+1)", forme: "irreductibles", prefixe: "D=", erreurs: [er("(X+1)(X^2+X+1)(X^2-X+1)", T`Il manque un facteur : que vaut $D(0)$ ?`)] },
        indices: [T`Mets $X$ en facteur. Que reconnais-tu ?`, T`$(X-1)(1+X+\cdots+X^5)=X^6-1=(X^3-1)(X^3+1)$.`],
        correction: T`$D=X(1+X+\cdots+X^5)$ et $(X-1)(1+X+\cdots+X^5)=X^6-1=(X^3-1)(X^3+1)$. Or $X^3-1=(X-1)(X^2+X+1)$ et $X^3+1=(X+1)(X^2-X+1)$. On simplifie par $X-1$ : $D$ est le produit de $X$, $X+1$, $X^2+X+1$ et $X^2-X+1$. Les deux trinômes ont pour discriminant $-3$ : ils sont irréductibles.` }
    ] },
    { titre: "B. Chercher d'autres dés", questions: [
      { pts: 2, enonce: T`On cherche deux dés à $6$ faces, de polynômes $A$ et $B$, dont les faces portent des entiers strictement positifs, et tels que chaque somme s'obtienne d'autant de façons qu'avec deux dés ordinaires. Montrer que $AB=D^2$, que $A(1)=B(1)=6$, et que $A$ et $B$ sont unitaires et divisibles par $X$.`,
        indices: [T`Que vaut $A(0)$ si aucune face ne porte $0$ ?`, T`Les coefficients dominants de $A$ et de $B$ sont des entiers naturels. Que vaut leur produit ?`],
        corrige: [T`D'après la question 2, les coefficients de $AB$ et de $D^2$ comptent les mêmes couples : ils sont égaux, donc $AB=D^2$. Chaque dé a $6$ faces : $A(1)=B(1)=6$.`, T`Aucune face ne porte $0$, donc $A(0)=B(0)=0$ : $X$ divise $A$ et $B$. Les coefficients dominants de $A$ et de $B$ sont des entiers strictement positifs de produit $1$, le coefficient dominant de $D^2$ : ils valent $1$.`] },
      { pts: 2, enonce: T`On pose $J=X^2+X+1$ et $K=X^2-X+1$. En déduire que $A$ s'écrit $X^a(X+1)^bJ^cK^d$, avec $a$, $b$, $c$, $d$ entiers naturels au plus égaux à $2$, puis que $a=b=c=1$.`,
        indices: [T`Quels sont les facteurs irréductibles de $D^2$ ?`, T`Calcule $A(1)$ en fonction de $b$ et de $c$. Et pour $a$, pense aussi à $B$.`],
        corrige: [T`$A$ est unitaire et divise $D^2=X^2(X+1)^2J^2K^2$. Par unicité de la décomposition en irréductibles, il est de la forme annoncée.`, T`$J(1)=3$ et $K(1)=1$, donc $A(1)=2^b\times3^c=6$ et $b=c=1$. $X$ divise $A$ et $B$, et l'exposant de $X$ dans $AB$ est $2$ : il vaut $1$ dans chacun, donc $a=1$.`] },
      { pts: 1, enonce: T`Le cas $d=1$ redonne le dé ordinaire. On prend $d=0$ : $A=X(X+1)(X^2+X+1)$. Développer $A$.`,
        attendu: { type: "expr", lettre: "X", valeur: "X^4+2X^3+2X^2+X", forme: "developpee", prefixe: "A=", erreurs: [er("X^3+2X^2+2X+1", T`N'oublie pas le facteur $X$.`)] },
        indices: [T`Commence par $(X+1)(X^2+X+1)$.`],
        correction: T`$(X+1)(X^2+X+1)=X^3+2X^2+2X+1$, donc $A=X^4+2X^3+2X^2+X$. Les faces du premier dé portent $1$, $2$, $2$, $3$, $3$, $4$.` },
      { pts: 2, enonce: T`Pour l'autre dé, $B=D(X^2-X+1)$. Donner, dans l'ordre croissant, les nombres inscrits sur ses six faces.`,
        attendu: { type: "nuplet", valeur: "1;3;4;5;6;8", erreurs: [er("1;2;3;4;5;6", T`C'est le dé ordinaire : as-tu multiplié $D$ par $X^2-X+1$ ?`)] },
        indices: [T`Développe $(X+X^2+\cdots+X^6)(X^2-X+1)$ : beaucoup de termes se simplifient.`],
        correction: T`$B=(X^3+\cdots+X^8)-(X^2+\cdots+X^7)+(X+\cdots+X^6)$. On trouve $B=X+X^3+X^4+X^5+X^6+X^8$ : les faces portent $1$, $3$, $4$, $5$, $6$, $8$.` },
      { pts: 1, enonce: T`Conclure : combien y a-t-il de façons de choisir les deux dés, sans tenir compte de leur ordre ? Vérifier le nombre de façons d'obtenir la somme $4$ avec les nouveaux dés.`,
        indices: [T`Que devient $B$ quand $d$ vaut $0$, $1$ ou $2$ ?`],
        corrige: [T`$d$ vaut $0$, $1$ ou $2$, et $d=0$ et $d=2$ donnent les mêmes dés, échangés. Il y a donc deux possibilités : les dés ordinaires, et la paire $1,2,2,3,3,4$ et $1,3,4,5,6,8$. Le fabricant dit vrai, et il n'y avait qu'une seule autre solution.`, T`Somme $4$ : $1+3$, une façon, et $3+1$, deux façons, car il y a deux faces $3$ sur le premier dé. On trouve $3$, comme avec les dés ordinaires : $1+3$, $2+2$ et $3+1$.`] }
    ] },
    { titre: "C. Des sommes équiprobables ?", questions: [
      { pts: 1, enonce: T`On garde maintenant les faces $1$ à $6$, mais on truque les dés : la face $k$ sort avec la probabilité $p_k$ pour le premier, $q_k$ pour le second. Les deux lancers sont indépendants. On pose $P=p_1+p_2X+\cdots+p_6X^5$ et $Q=q_1+q_2X+\cdots+q_6X^5$. Que représente le coefficient de $X^{s-2}$ dans $PQ$ ?`,
        indices: [T`Reprends la question 2. Pourquoi l'exposant $s-2$ ?`],
        corrige: [T`Ce coefficient est la somme des $p_iq_j$ avec $(i-1)+(j-1)=s-2$, c'est-à-dire $i+j=s$. Par indépendance, $p_iq_j$ est la probabilité d'obtenir $i$, puis $j$ : le coefficient est la probabilité que la somme soit $s$.`] },
      { pts: 1, enonce: T`On suppose que les onze sommes, de $2$ à $12$, ont la même probabilité. Que vaut alors $PQ$ ? Montrer que $P$ et $Q$ sont de degré exactement $5$.`,
        indices: [T`Quel est le coefficient de $X^{10}$ dans $PQ$ ?`],
        corrige: [T`Chaque somme a la probabilité $\frac{1}{11}$ : $PQ=\frac{1}{11}(1+X+\cdots+X^{10})$. Le coefficient de $X^{10}$ est $p_6q_6=\frac{1}{11}\neq0$, donc $p_6\neq0$ et $q_6\neq0$ : $P$ et $Q$ sont de degré $5$.`] },
      { pts: 1, enonce: T`Montrer que $1+X+\cdots+X^{10}$ n'a aucune racine réelle.`,
        indices: [T`Multiplie par $X-1$. Quelles sont les racines réelles de $X^{11}-1$ ?`],
        corrige: [T`Ses racines sont celles de $X^{11}-1$, sauf $1$, car il vaut $11$ en $1$. Or, sur $\mathbb{R}$, $x\mapsto x^{11}$ est strictement croissante : $x^{11}=1$ a pour seule solution $1$. Il n'a donc aucune racine réelle.`] },
      { pts: 1, enonce: T`Conclure.`,
        indices: [T`Que sais-tu d'un polynôme réel de degré impair ?`],
        corrige: [T`$P$ est réel, de degré $5$, impair : il a une racine réelle. Elle serait racine de $PQ$, donc de $1+X+\cdots+X^{10}$, qui n'en a pas. C'est absurde : aucun truquage ne rend les onze sommes équiprobables.`] }
    ] },
    { titre: "D. À toi de fabriquer", questions: [
      { pts: 2, enonce: T`On passe à des dés à $4$ faces, numérotées ordinairement de $1$ à $4$. L'une des autres paires de dés possibles comporte un dé dont le polynôme est $X(X+1)^2$. Donner, dans l'ordre croissant, les quatre nombres inscrits sur l'<strong>autre</strong> dé.`,
        attendu: { type: "nuplet", valeur: "1;3;3;5", erreurs: [er("1;2;2;3", T`C'est le dé de polynôme $X(X+1)^2$. Quel est l'autre ?`), er("1;2;3;4", "C'est le dé ordinaire.")] },
        indices: [T`Factorise $X+X^2+X^3+X^4$ dans $\mathbb{R}[X]$, puis élève au carré.`],
        correction: T`$X+X^2+X^3+X^4=X(X+1)(X^2+1)$. Son carré est $X^2(X+1)^2(X^2+1)^2$. L'autre dé a donc pour polynôme $X(X^2+1)^2=X+2X^3+X^5$ : ses faces portent $1$, $3$, $3$, $5$.` }
    ] }
  ]
}];
