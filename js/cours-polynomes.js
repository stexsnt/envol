"use strict";
/* Fiches de cours du chapitre 10 : polynômes. Format décrit en tête de cours-suites.js.
   Fiches 10.1 à 10.6 : toutes les filières (second semestre en PTSI). Fiches 10.7 à 10.9 : MPSI et MP2I.
   En PCSI et PTSI, la décomposition en éléments simples se limite aux pôles simples ; sinon, la forme est donnée. */
const COURS_POLYNOMES = [
/* ================================================================== 10.1 */
{
  id: "polynomes-degre", num: "10.1", titre: "Polynômes et degré", court: "Degré", duree: 35,
  accroche: T`Au lycée, un polynôme est une fonction. Ici, c'est d'abord une liste de coefficients avec laquelle on calcule, comme avec des entiers. Et un seul nombre, le degré, suffit souvent à régler une question.`,
  avant: [["Développer et réduire", "developper"], ["Polynômes de degré 3", "degre3"]],
  vignette: "degrepoly",
  blocs: [
    { type: "def", titre: "Polynôme, degré", figure: "degrepoly",
      texte: T`$\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$. Un polynôme $P\in\mathbb{K}[X]$ est donné par ses coefficients, tous nuls à partir d'un certain rang :`,
      formule: T`P=a_0+a_1X+\cdots+a_nX^n=\sum_{k=0}^{n}a_kX^k`,
      suite: T`Deux polynômes sont égaux si et seulement si leurs coefficients sont égaux. Si $a_n\neq0$, $n$ est le <strong>degré</strong> de $P$, noté $\deg P$, et $a_n$ son <strong>coefficient dominant</strong>. $P$ est <strong>unitaire</strong> si $a_n=1$. Par convention, $\deg0=-\infty$. $\mathbb{K}_n[X]$ est l'ensemble des polynômes de degré au plus $n$.` },
    { type: "def", titre: "Produit et composée",
      texte: T`On additionne coefficient par coefficient. Le produit suit la règle $X^iX^j=X^{i+j}$ : si $P=\sum a_iX^i$ et $Q=\sum b_jX^j$, le coefficient de $X^k$ dans $PQ$ est`,
      formule: T`c_k=\sum_{i=0}^{k}a_i\,b_{k-i}`,
      suite: T`La <strong>composée</strong> $P\circ Q$, notée aussi $P(Q)$, s'obtient en remplaçant $X$ par $Q$ : $P(Q)=\sum a_kQ^k$. Les règles de calcul habituelles et la formule du binôme restent vraies.` },
    { type: "thm", titre: "Degré d'une somme, d'un produit", colle: "le degré d'une somme et d'un produit de polynômes",
      enonce: T`Pour tous $P$ et $Q$ de $\mathbb{K}[X]$ :`,
      liste: [T`$\deg(P+Q)\leqslant\max(\deg P,\deg Q)$, avec égalité si les degrés sont différents.`, T`$\deg(PQ)=\deg P+\deg Q$.`],
      demo: [
        [T`On écarte le polynôme nul. On note $n=\deg P$ et $m=\deg Q$, avec $n\geqslant m$. Quel est le coefficient de $X^k$ dans $P+Q$, pour $k>n$, puis pour $k=n$ ?`, T`Il est nul pour $k>n$. Pour $k=n$, il vaut $a_n+b_n$ ; si $m<n$, $b_n=0$ et il reste $a_n\neq0$.`, T`Si l'un des polynômes est nul, c'est immédiat. Sinon, soit $n=\deg P$ et $m=\deg Q$, avec $n\geqslant m$. Le coefficient de $X^k$ dans $P+Q$ est nul pour $k>n$. Pour $k=n$, il vaut $a_n+b_n$ ; si $m<n$, $b_n=0$ et il reste $a_n\neq0$.`],
        [T`Et dans $PQ$, quels termes donnent $X^{n+m}$ ?`, T`Un terme $a_ib_{k-i}$ n'est non nul que si $i\leqslant n$ et $k-i\leqslant m$. Pour $k>n+m$, il n'y en a pas. Pour $k=n+m$, seul $i=n$ convient, et le coefficient est $a_nb_m\neq0$.`, T`Dans $PQ$, un terme $a_ib_{k-i}$ n'est non nul que si $i\leqslant n$ et $k-i\leqslant m$. Pour $k>n+m$, il n'y en a pas. Pour $k=n+m$, seul $i=n$ convient, et le coefficient est $a_nb_m\neq0$.`]
      ] },
    { type: "thm", titre: "Un produit nul", colle: "un produit de polynômes est nul si et seulement si l'un des facteurs est nul",
      enonce: T`Si $PQ=0$, alors $P=0$ ou $Q=0$. Donc si $AB=AC$ avec $A\neq0$, alors $B=C$.`,
      note: T`Les seuls polynômes qui ont un inverse dans $\mathbb{K}[X]$ sont les constantes non nulles : si $PQ=1$, alors $\deg P+\deg Q=0$.`,
      demo: [
        [T`Si $P$ et $Q$ sont non nuls, que dire du degré de $PQ$ ?`, T`C'est $\deg P+\deg Q$, un entier naturel : $PQ\neq0$. C'est la contraposée.`, T`Si $P$ et $Q$ sont non nuls, $\deg(PQ)=\deg P+\deg Q$ est un entier naturel, donc $PQ\neq0$ : c'est la contraposée.`],
        [T`Comment passer à la simplification ?`, T`$AB=AC$ s'écrit $A(B-C)=0$. Comme $A\neq0$, $B-C=0$.`]
      ] },
    { type: "prop", titre: "Autour du degré", items: [
      T`$\deg(P^k)=k\deg P$, et le coefficient dominant d'un produit est le produit des coefficients dominants.`,
      T`Si $Q$ n'est pas constant, $\deg(P\circ Q)=\deg P\times\deg Q$.`,
      T`$\mathbb{K}_n[X]$ est stable par combinaison linéaire. L'ensemble des polynômes de degré exactement $n$ ne l'est pas.`
    ] },
    { type: "methode", titre: "Chercher des polynômes inconnus",
      texte: T`On commence par le degré : l'équation l'impose souvent. On écrit ensuite $P$ avec des coefficients inconnus, et on identifie.`,
      exemple: T`Trouver tous les polynômes $P$ tels que $P\circ P=P$.`,
      etapes: [
        ["Degré", T`Si $n=\deg P\geqslant1$, on doit avoir $n^2=n$, donc $n=1$. Les constantes conviennent toutes.`],
        ["Identifier", T`Pour $P=aX+b$ avec $a\neq0$ : $P(P)=a^2X+ab+b$. Il faut $a^2=a$ et $ab+b=b$, donc $a=1$ et $b=0$.`],
        ["Conclure", T`Les solutions sont $X$ et les polynômes constants. On vérifie qu'ils conviennent.`]
      ] },
    { type: "pieges", items: [
      ["Croire que le degré d'une somme est le plus grand", T`$(X^2+X)+(1-X^2)=X+1$ : les termes dominants peuvent se simplifier.`],
      ["Confondre degré nul et polynôme nul", T`$\deg5=0$, mais $\deg0=-\infty$.`],
      [T`Mal lire $P(X+1)$`, T`C'est la composée de $P$ avec $X+1$, pas le produit $P\times(X+1)$, ni $P+1$. Pour $P=X^2$, $P(X+1)=X^2+2X+1$.`]
    ] }
  ],
  atoi: T`Soit $n\geqslant1$. Quel est le degré de $(X+1)^n-(X-1)^n$ ? Quel est son coefficient dominant ?`
},
/* ================================================================== 10.2 */
{
  id: "division-polynomes", num: "10.2", titre: "Divisibilité, division euclidienne", court: "Division", duree: 35,
  accroche: T`On divise un polynôme par un autre comme on divise des entiers : un quotient, un reste, et le degré joue le rôle de la taille. Le plus beau : on peut souvent connaître le reste sans poser la division.`,
  avant: [["Développer et réduire", "developper"], ["Polynômes de degré 3", "degre3"]],
  vignette: "divisionpoly",
  blocs: [
    { type: "def", titre: "Diviseur, multiple",
      texte: T`$B$ <strong>divise</strong> $A$, ou $A$ est un multiple de $B$, s'il existe $Q\in\mathbb{K}[X]$ tel que`,
      formule: T`A=BQ`,
      suite: T`On note $B\mid A$. Si $A\neq0$, alors $\deg B\leqslant\deg A$. Si $A\mid B$ et $B\mid A$, il existe une constante $\lambda\neq0$ telle que $A=\lambda B$ : on dit que $A$ et $B$ sont <strong>associés</strong>.` },
    { type: "thm", titre: "Division euclidienne", colle: "l'existence et l'unicité de la division euclidienne des polynômes",
      enonce: T`Soit $A$ et $B$ dans $\mathbb{K}[X]$, avec $B\neq0$. Il existe un unique couple $(Q,R)$ de polynômes tel que $A=BQ+R$ et $\deg R<\deg B$.`,
      note: T`$B$ divise $A$ si et seulement si le reste est nul.`,
      demo: [
        [T`Unicité : suppose $A=BQ+R=BQ_1+R_1$. Compare les degrés de $B(Q-Q_1)$ et de $R_1-R$.`, T`$B(Q-Q_1)=R_1-R$, de degré strictement inférieur à $\deg B$. Si $Q\neq Q_1$, le membre de gauche a un degré au moins égal à $\deg B$ : c'est impossible. Donc $Q=Q_1$, puis $R=R_1$.`, T`<strong>Unicité.</strong> Si $A=BQ+R=BQ_1+R_1$, alors $B(Q-Q_1)=R_1-R$ est de degré strictement inférieur à $\deg B$. Si $Q\neq Q_1$, le membre de gauche a un degré au moins égal à $\deg B$ : c'est impossible. Donc $Q=Q_1$, puis $R=R_1$.`],
        [T`Existence : on raisonne par récurrence sur le degré de $A$. Que faire si $\deg A<\deg B$ ?`, T`On prend $Q=0$ et $R=A$.`, T`<strong>Existence</strong>, par récurrence sur $\deg A$. Si $\deg A<\deg B$, on prend $Q=0$ et $R=A$.`],
        [T`Si $\deg A=n\geqslant d=\deg B$, comment faire disparaître le terme dominant $aX^n$ de $A$ ?`, T`Si $b$ est le coefficient dominant de $B$, $A_1=A-\frac abX^{n-d}B$ est de degré strictement inférieur à $n$. Par hypothèse de récurrence, $A_1=BQ_1+R$, donc $A=B\big(\frac abX^{n-d}+Q_1\big)+R$.`, T`Si $\deg A=n\geqslant d=\deg B$, soit $a$ et $b$ les coefficients dominants. $A_1=A-\frac abX^{n-d}B$ est de degré strictement inférieur à $n$. Par hypothèse de récurrence, $A_1=BQ_1+R$ avec $\deg R<d$, donc $A=B\big(\frac abX^{n-d}+Q_1\big)+R$.`]
      ] },
    { type: "def", titre: "Poser la division", figure: "divisionpoly",
      texte: T`À chaque étape, on annule le terme dominant de ce qui reste, en retranchant un multiple de $B$. On s'arrête quand le degré est plus petit que celui de $B$. Par exemple :`,
      formule: T`X^3-2X+5=(X^2+X-1)(X-1)+4`,
      suite: T`Avant de commencer, on écrit tous les termes de $A$, même ceux dont le coefficient est nul : ici, $X^3+0X^2-2X+5$.` },
    { type: "methode", titre: "Trouver un reste sans poser la division",
      texte: T`On écrit $A=BQ+R$ avec $R$ de coefficients inconnus, et on remplace $X$ par les nombres qui annulent $B$ : le terme $BQ$ disparaît.`,
      exemple: T`Reste de la division de $X^n$ par $X^2-3X+2$, pour $n\in\mathbb{N}$.`,
      etapes: [
        ["Forme du reste", T`$B=(X-1)(X-2)$ est de degré $2$ : $X^n=(X-1)(X-2)Q+aX+b$.`],
        ["Évaluer", T`En $1$ : $1=a+b$. En $2$ : $2^n=2a+b$.`],
        ["Conclure", T`$a=2^n-1$ et $b=2-2^n$ : le reste est $(2^n-1)X+2-2^n$.`]
      ] },
    { type: "prop", titre: "Raccourcis utiles", items: [
      T`Le reste de la division de $A$ par $X-a$ est la constante $A(a)$.`,
      T`Si $B$ divise $A$ et $C$, il divise $AU+CV$ pour tous polynômes $U$ et $V$.`,
      T`Modulo $X^2+1$, on peut remplacer $X^2$ par $-1$ : $X^{2027}=(X^2)^{1013}X$ a pour reste $-X$.`
    ] },
    { type: "pieges", items: [
      ["Arrêter trop tôt, ou trop tard", T`La condition porte sur le reste : $\deg R<\deg B$. Elle ne dit rien sur le degré du quotient.`],
      ["Oublier les termes nuls", T`Diviser $X^3+1$ en écrivant seulement deux termes décale les colonnes. On écrit $X^3+0X^2+0X+1$.`],
      ["Confondre reste et valeur", T`Le reste de la division par $X-a$ est un nombre. Par un polynôme de degré $2$, c'est $aX+b$ : il faut deux conditions.`]
    ] }
  ],
  atoi: T`Le reste de la division de $A$ par $X^3-1$ est $R$, avec $\deg R\leqslant1$. Quel est le reste de la division de $XA$ par $X^3-1$ ?`
},
/* ================================================================== 10.3 */
{
  id: "racines-multiplicite", num: "10.3", titre: "Racines et multiplicité", court: "Racines", duree: 40,
  accroche: T`Une racine, c'est un facteur. Cette phrase a une conséquence énorme : un polynôme de degré $n$ non nul ne peut pas s'annuler plus de $n$ fois. Deux polynômes qui coïncident trop souvent sont donc égaux.`,
  avant: [["Second degré sous forme factorisée", "degre2-factorise"], ["Somme et produit des racines", "factorisation-trinome"]],
  vignette: "multiplicite",
  blocs: [
    { type: "def", titre: "Racine",
      texte: T`À $P=\sum a_kX^k$, on associe la fonction $x\mapsto P(x)=\sum a_kx^k$. Un nombre $a\in\mathbb{K}$ est une <strong>racine</strong> de $P$ si`,
      formule: T`P(a)=0`,
      suite: T`Les racines dépendent de l'ensemble où on les cherche : $X^2+1$ n'a pas de racine dans $\mathbb{R}$, et en a deux dans $\mathbb{C}$.` },
    { type: "thm", titre: "Racine et facteur", colle: T`$a$ est racine de $P$ si et seulement si $X-a$ divise $P$`,
      enonce: T`$a$ est racine de $P$ si et seulement si $X-a$ divise $P$.`,
      demo: [
        [T`Divise $P$ par $X-a$. Quelle forme a le reste ?`, T`$P=(X-a)Q+c$, où $c$ est une constante, car $\deg c<1$.`, T`On divise $P$ par $X-a$ : $P=(X-a)Q+c$, où $c$ est une constante, car son degré est strictement inférieur à $1$.`],
        [T`Que vaut $c$ ?`, T`On évalue en $a$ : $P(a)=c$. Donc $P(a)=0$ si et seulement si le reste est nul, c'est-à-dire si $X-a$ divise $P$.`]
      ] },
    { type: "thm", titre: "Pas plus de racines que le degré", colle: T`un polynôme non nul de degré $n$ a au plus $n$ racines`,
      enonce: T`Un polynôme non nul de degré $n$ a au plus $n$ racines distinctes. Donc un polynôme qui a une infinité de racines est nul, et deux polynômes qui prennent les mêmes valeurs en une infinité de points sont égaux.`,
      demo: [
        [T`On montre d'abord que si $a_1,\ldots,a_k$ sont des racines distinctes, $(X-a_1)\cdots(X-a_k)$ divise $P$. Pour $k=1$, c'est le résultat précédent. Comment passer de $k-1$ à $k$ ?`, T`$P=(X-a_1)\cdots(X-a_{k-1})Q$. On évalue en $a_k$ : comme $a_k-a_i\neq0$ pour $i<k$, on a $Q(a_k)=0$, donc $X-a_k$ divise $Q$.`, T`Soit $a_1,\ldots,a_k$ des racines distinctes de $P$. On montre par récurrence sur $k$ que $(X-a_1)\cdots(X-a_k)$ divise $P$. C'est vrai pour $k=1$. Si $P=(X-a_1)\cdots(X-a_{k-1})Q$, on évalue en $a_k$ : comme $a_k-a_i\neq0$ pour $i<k$, on a $Q(a_k)=0$, donc $X-a_k$ divise $Q$.`],
        [T`Compare les degrés.`, T`$P\neq0$ est un multiple d'un polynôme de degré $k$, donc $k\leqslant n$.`],
        [T`Et si $P$ et $Q$ prennent les mêmes valeurs une infinité de fois ?`, T`$P-Q$ a une infinité de racines : il est nul.`, T`Si $P$ et $Q$ prennent les mêmes valeurs en une infinité de points, $P-Q$ a une infinité de racines : il est nul.`]
      ] },
    { type: "def", titre: "Multiplicité", figure: "multiplicite",
      texte: T`Soit $P\neq0$. $a$ est racine de $P$ <strong>de multiplicité</strong> $m$ si $(X-a)^m$ divise $P$ et si $(X-a)^{m+1}$ ne le divise pas, c'est-à-dire si`,
      formule: T`P=(X-a)^mQ\qquad\text{avec }Q(a)\neq0`,
      suite: T`$P$ est <strong>scindé</strong> s'il est constant ou produit de facteurs de degré $1$. Un polynôme de degré $n$ a au plus $n$ racines, <strong>comptées avec leur multiplicité</strong> ; il est scindé quand il en a exactement $n$.` },
    { type: "thm", titre: "Somme et produit des racines", colle: "la somme et le produit des racines d'un polynôme scindé",
      enonce: T`Soit $P=a_nX^n+a_{n-1}X^{n-1}+\cdots+a_0$ scindé, avec $a_n\neq0$ et $n\geqslant1$, de racines $x_1,\ldots,x_n$ comptées avec leur multiplicité. Alors $x_1+\cdots+x_n=-\frac{a_{n-1}}{a_n}$ et $x_1\cdots x_n=(-1)^n\frac{a_0}{a_n}$.`,
      demo: [
        [T`Écris $P$ sous forme factorisée. Quels produits donnent $X^{n-1}$ ?`, T`$P=a_n(X-x_1)\cdots(X-x_n)$. Pour obtenir $X^{n-1}$, on choisit $X$ dans tous les facteurs sauf un : $a_{n-1}=-a_n(x_1+\cdots+x_n)$.`, T`$P=a_n(X-x_1)\cdots(X-x_n)$. En développant, on obtient $X^{n-1}$ en choisissant $X$ dans tous les facteurs sauf un : $a_{n-1}=-a_n(x_1+\cdots+x_n)$.`],
        [T`Et le terme constant ?`, T`On ne choisit $X$ dans aucun facteur : $a_0=a_n(-1)^nx_1\cdots x_n$.`, T`Pour le terme constant, on ne choisit $X$ dans aucun facteur : $a_0=a_n(-1)^nx_1\cdots x_n$.`]
      ] },
    { type: "prop", mpsi: true, titre: "Toutes les relations entre coefficients et racines", items: [
      T`On pose $\sigma_k$ = somme de tous les produits de $k$ racines d'indices distincts. Alors $\sigma_k=(-1)^k\frac{a_{n-k}}{a_n}$.`,
      T`Pour $n=3$ : $\sigma_1=x_1+x_2+x_3$, $\sigma_2=x_1x_2+x_1x_3+x_2x_3$ et $\sigma_3=x_1x_2x_3$.`,
      T`On en tire par exemple $x_1^2+x_2^2+x_3^2=\sigma_1^2-2\sigma_2$, sans connaître les racines.`
    ] },
    { type: "methode", titre: "La méthode de Horner",
      texte: T`Pour calculer $P(a)$, on part du coefficient dominant ; à chaque pas, on multiplie par $a$ et on ajoute le coefficient suivant. Les nombres intermédiaires sont les coefficients du quotient par $X-a$.`,
      exemple: T`$P=2X^4-3X^3-5X+1$ et $a=2$.`,
      etapes: [
        ["Calculer", T`$2$ ; $2\times2-3=1$ ; $1\times2+0=2$ ; $2\times2-5=-1$ ; $-1\times2+1=-1$.`],
        ["Lire", T`$P(2)=-1$, et $P=(X-2)(2X^3+X^2+2X-1)-1$.`],
        ["Intérêt", T`Quatre multiplications suffisent, au lieu de calculer $2^4$, $2^3$, etc.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la multiplicité", T`Les racines de $(X-1)^2(X-3)$ ont pour somme $1+1+3=5$, et non $4$.`],
      ["Appliquer la formule à un polynôme non scindé", T`$X^3-3X^2+4X-2$ n'a qu'une racine réelle, $1$, et pourtant $-\frac{a_2}{a_3}=3$ : c'est la somme des trois racines complexes, $1$, $1+i$ et $1-i$.`],
      ["Se tromper de signe", T`La somme est $-\frac{a_{n-1}}{a_n}$ quel que soit $n$. Le signe du produit dépend de la parité de $n$.`]
    ] }
  ],
  atoi: T`$P$ est de degré au plus $3$ et prend la même valeur en quatre réels distincts. Que dire de $P$ ?`
},
/* ================================================================== 10.4 */
{
  id: "derivation-taylor", num: "10.4", titre: "Dérivation et formule de Taylor", court: "Dérivation, Taylor", duree: 35,
  accroche: T`Un polynôme est entièrement connu quand on connaît ses dérivées en un seul point. C'est la formule de Taylor, et elle donne en prime un test très simple pour reconnaître une racine multiple.`,
  avant: [["Dériver un polynôme", "derivee-polynome"], ["Calculer une dérivée", "derivees"]],
  vignette: "taylorpoly",
  blocs: [
    { type: "def", titre: "Polynôme dérivé", figure: "taylorpoly",
      texte: T`Le <strong>polynôme dérivé</strong> de $P=\sum_{k=0}^{n}a_kX^k$ se définit par les coefficients, sans aucune limite, donc aussi dans $\mathbb{C}[X]$ :`,
      formule: T`P'=\sum_{k=1}^{n}k\,a_kX^{k-1}`,
      suite: T`Si $\deg P\geqslant1$, $\deg P'=\deg P-1$. On note $P^{(k)}$ la dérivée $k$-ième : elle est nulle si $k>\deg P$. Pour $k\leqslant n$, la dérivée $k$-ième de $(X-a)^n$ est $\frac{n!}{(n-k)!}(X-a)^{n-k}$.` },
    { type: "thm", titre: "Règles de calcul",
      enonce: T`Pour tous $P$ et $Q$ de $\mathbb{K}[X]$ et tous $\lambda$ et $\mu$ de $\mathbb{K}$ :`,
      liste: [T`$(\lambda P+\mu Q)'=\lambda P'+\mu Q'$ et $(PQ)'=P'Q+PQ'$`, T`Formule de Leibniz : $(PQ)^{(n)}=\sum_{k=0}^{n}\binom nkP^{(k)}Q^{(n-k)}$`],
      demo: [
        [T`La linéarité se lit sur les coefficients. Pour le produit, à quels polynômes peut-on se ramener ?`, T`Les deux membres sont linéaires en $P$ et en $Q$ : il suffit de prendre $P=X^i$ et $Q=X^j$.`, T`La linéarité se lit sur les coefficients. Pour le produit, les deux membres sont linéaires en $P$ et en $Q$ : il suffit de prendre $P=X^i$ et $Q=X^j$.`],
        [T`Vérifie la formule dans ce cas.`, T`$(X^{i+j})'=(i+j)X^{i+j-1}=iX^{i-1}X^j+X^i\,jX^{j-1}$ si $i\geqslant1$ et $j\geqslant1$. Si $i=0$ ou $j=0$, c'est immédiat. La formule de Leibniz s'en déduit par récurrence, comme pour les fonctions (fiche 6.8).`]
      ] },
    { type: "thm", titre: "Formule de Taylor", colle: "la formule de Taylor pour les polynômes",
      enonce: T`Soit $P\in\mathbb{K}_n[X]$ et $a\in\mathbb{K}$. Alors $P=\sum_{k=0}^{n}\frac{P^{(k)}(a)}{k!}(X-a)^k$.`,
      note: T`Avec $a=0$ : le coefficient de $X^k$ dans $P$ est $\frac{P^{(k)}(0)}{k!}$.`,
      demo: [
        [T`Pourquoi peut-on écrire $P=\sum_{k=0}^{n}b_k(X-a)^k$ ?`, T`$P(X+a)$ est un polynôme de degré au plus $n$ : on l'écrit $\sum b_kX^k$, puis on remplace $X$ par $X-a$.`, T`$P(X+a)$ est un polynôme de degré au plus $n$ : on l'écrit $\sum_{k=0}^{n}b_kX^k$. On remplace $X$ par $X-a$ : $P=\sum_{k=0}^{n}b_k(X-a)^k$.`],
        [T`Dérive $j$ fois, puis évalue en $a$. Quels termes restent ?`, T`Pour $k<j$, la dérivée $j$-ième de $(X-a)^k$ est nulle. Pour $k>j$, elle s'annule en $a$. Pour $k=j$, elle vaut $j!$. Donc $P^{(j)}(a)=j!\,b_j$.`, T`On dérive $j$ fois et on évalue en $a$. La dérivée $j$-ième de $(X-a)^k$ est nulle si $k<j$, s'annule en $a$ si $k>j$, et vaut $j!$ si $k=j$. Donc $P^{(j)}(a)=j!\,b_j$, soit $b_j=\frac{P^{(j)}(a)}{j!}$.`]
      ] },
    { type: "thm", titre: "Multiplicité et dérivées", colle: "la caractérisation de la multiplicité d'une racine par les dérivées successives",
      enonce: T`Soit $P\neq0$ et $m\geqslant1$. $a$ est racine de $P$ de multiplicité $m$ si et seulement si $P(a)=P'(a)=\cdots=P^{(m-1)}(a)=0$ et $P^{(m)}(a)\neq0$.`,
      demo: [
        [T`Suppose que ces dérivées s'annulent. Que devient la formule de Taylor ?`, T`$P=(X-a)^mQ$, avec $Q=\frac{P^{(m)}(a)}{m!}+\frac{P^{(m+1)}(a)}{(m+1)!}(X-a)+\cdots$. $Q$ vaut $\frac{P^{(m)}(a)}{m!}\neq0$ en $a$ : la multiplicité est $m$.`, T`Si ces conditions sont vérifiées, la formule de Taylor donne $P=(X-a)^mQ$ avec $Q=\frac{P^{(m)}(a)}{m!}+\frac{P^{(m+1)}(a)}{(m+1)!}(X-a)+\cdots$. Comme $Q(a)=\frac{P^{(m)}(a)}{m!}\neq0$, la multiplicité est $m$.`],
        [T`Réciproquement, soit $m$ la multiplicité de $a$, et $j$ le plus petit entier tel que $P^{(j)}(a)\neq0$. Pourquoi existe-t-il, et que vaut-il ?`, T`Si toutes les dérivées étaient nulles en $a$, $P$ serait nul d'après la formule de Taylor. Le premier point, appliqué à $j$, dit que $a$ est de multiplicité $j$ : donc $j=m$.`, T`Réciproquement, soit $m$ la multiplicité de $a$. Les dérivées de $P$ ne sont pas toutes nulles en $a$, sinon $P=0$ d'après la formule de Taylor. Soit $j$ le plus petit entier tel que $P^{(j)}(a)\neq0$. D'après le premier point, $a$ est de multiplicité $j$, donc $j=m$.`]
      ] },
    { type: "methode", titre: "Trouver une multiplicité",
      texte: T`On calcule $P(a)$, $P'(a)$, $P''(a)$… et on s'arrête à la première valeur non nulle. $a$ est racine multiple si et seulement si $P(a)=P'(a)=0$.`,
      exemple: T`$P=nX^{n+1}-(n+1)X^n+1$ avec $n\geqslant1$. Multiplicité de la racine $1$ ?`,
      etapes: [
        [T`$P(1)$`, T`$n-(n+1)+1=0$ : $1$ est racine.`],
        [T`$P'(1)$`, T`$P'=n(n+1)(X^n-X^{n-1})$, donc $P'(1)=0$ : la racine est au moins double.`],
        [T`$P''(1)$`, T`$P''(1)=n(n+1)\big(n-(n-1)\big)=n(n+1)\neq0$ : la multiplicité est exactement $2$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier $P(a)=0$`, T`$P=X^2+1$ vérifie $P'(0)=0$, mais $0$ n'est pas racine de $P$.`],
      ["Oublier les factorielles", T`Le coefficient de $X^3$ est $\frac{P^{(3)}(0)}{6}$, pas $P^{(3)}(0)$.`],
      ["S'arrêter trop tôt", T`$P(a)=P'(a)=0$ dit que la multiplicité est au moins $2$. Pour qu'elle soit égale à $2$, il faut aussi $P''(a)\neq0$.`]
    ] }
  ],
  atoi: T`$a$ est une racine double de $P$. Quelle est sa multiplicité pour $P'$ ? et pour $P^2$ ?`
},
/* ================================================================== 10.5 */
{
  id: "polynomes-irreductibles", num: "10.5", titre: "Polynômes irréductibles, factorisation", court: "Factorisation", duree: 40,
  accroche: T`Les nombres premiers sont les briques des entiers. Pour les polynômes, les briques sont bien plus simples : sur $\mathbb{C}$, elles sont toutes de degré $1$ ; sur $\mathbb{R}$, de degré $1$ ou $2$.`,
  avant: [["Équations du second degré complexes", "complexes-equations"], ["Factoriser un trinôme", "factorisation-trinome"]],
  vignette: "conjuguees",
  blocs: [
    { type: "thm", titre: "Théorème de d'Alembert-Gauss",
      enonce: T`Tout polynôme non constant de $\mathbb{C}[X]$ a au moins une racine dans $\mathbb{C}$. Donc tout polynôme de $\mathbb{C}[X]$ est scindé.`,
      note: T`La démonstration est hors programme. Un polynôme de degré $n\geqslant1$ a donc exactement $n$ racines complexes, comptées avec leur multiplicité.` },
    { type: "def", titre: "Polynôme irréductible", figure: "conjuguees",
      texte: T`Un polynôme $P$ non constant est <strong>irréductible</strong> dans $\mathbb{K}[X]$ si ses seuls diviseurs sont les constantes non nulles et les $\lambda P$, avec $\lambda\neq0$. Autrement dit, si`,
      formule: T`P=AB\ \Rightarrow\ A\text{ ou }B\text{ est constant}`,
      suite: T`Tout polynôme de degré $1$ est irréductible. Tout polynôme non constant est un produit d'irréductibles, et cette écriture est unique, à l'ordre et aux constantes près.` },
    { type: "thm", titre: "Racines conjuguées", colle: "deux racines conjuguées d'un polynôme réel ont la même multiplicité",
      enonce: T`Soit $P\in\mathbb{R}[X]$. Si $z\in\mathbb{C}$ est racine de $P$, alors $\overline z$ l'est aussi, avec la même multiplicité.`,
      demo: [
        [T`$P$ a des coefficients réels. Que vaut $\overline{P(z)}$ ?`, T`$\overline{P(z)}=\sum\overline{a_k}\,\overline z^k=P(\overline z)$, car $\overline{a_k}=a_k$.`, T`Les coefficients $a_k$ de $P$ sont réels, donc $\overline{P(z)}=\sum\overline{a_k}\,\overline z^k=P(\overline z)$.`],
        [T`Et pour la multiplicité ?`, T`Les dérivées de $P$ sont aussi réelles : $P^{(k)}(\overline z)=\overline{P^{(k)}(z)}$. $P^{(k)}$ s'annule en $z$ si et seulement s'il s'annule en $\overline z$. La caractérisation par les dérivées donne la même multiplicité.`]
      ] },
    { type: "thm", titre: "Les irréductibles", colle: T`les polynômes irréductibles de $\mathbb{R}[X]$`,
      enonce: T`Les polynômes irréductibles de $\mathbb{C}[X]$ sont ceux de degré $1$. Ceux de $\mathbb{R}[X]$ sont ceux de degré $1$, et ceux de degré $2$ dont le discriminant est strictement négatif.`,
      demo: [
        [T`Sur $\mathbb{C}$ : que dire d'un polynôme de degré au moins $2$ ?`, T`Il a une racine $a$, donc il s'écrit $(X-a)Q$ avec $Q$ non constant : il n'est pas irréductible.`, T`Dans $\mathbb{C}[X]$, un polynôme de degré au moins $2$ a une racine $a$ : il s'écrit $(X-a)Q$ avec $Q$ non constant, et n'est pas irréductible.`],
        [T`Sur $\mathbb{R}$, quand un polynôme de degré $2$ est-il irréductible ?`, T`S'il n'est pas irréductible, il est produit de deux facteurs de degré $1$ : il a une racine réelle. Il est donc irréductible si et seulement si son discriminant est strictement négatif.`, T`Dans $\mathbb{R}[X]$, un polynôme de degré $2$ non irréductible est produit de deux facteurs de degré $1$ : il a une racine réelle. Il est donc irréductible si et seulement si son discriminant est strictement négatif.`],
        [T`Soit $P\in\mathbb{R}[X]$ de degré au moins $3$, sans racine réelle. Comment le factoriser ?`, T`Il a une racine complexe $z$, non réelle, et $\overline z$ est aussi racine. $B=(X-z)(X-\overline z)=X^2-2\,\mathrm{Re}(z)X+|z|^2$ est réel et divise $P$ dans $\mathbb{C}[X]$. La division de $P$ par $B$ dans $\mathbb{R}[X]$ a le même reste, par unicité : il est nul.`, T`Soit $P\in\mathbb{R}[X]$ de degré au moins $3$. S'il a une racine réelle, il n'est pas irréductible. Sinon, il a une racine complexe $z$ non réelle, et $\overline z$ est aussi racine. $B=(X-z)(X-\overline z)=X^2-2\,\mathrm{Re}(z)X+|z|^2$ est réel et divise $P$ dans $\mathbb{C}[X]$. La division de $P$ par $B$ dans $\mathbb{R}[X]$ a le même reste, par unicité : il est nul, et $P$ n'est pas irréductible.`]
      ] },
    { type: "prop", titre: "Conséquences", items: [
      T`Dans $\mathbb{R}[X]$, tout polynôme non nul est le produit de son coefficient dominant, de facteurs $X-a$ et de facteurs $X^2+pX+q$ avec $p^2-4q<0$.`,
      T`$X^n-1=\prod_{k=0}^{n-1}\big(X-e^{\frac{2ik\pi}{n}}\big)$ : ses $n$ racines sont les racines $n$-ièmes de l'unité.`,
      T`$A$ divise $B$ si et seulement si chaque racine complexe de $A$ est racine de $B$, avec une multiplicité au moins aussi grande.`
    ] },
    { type: "methode", titre: T`Factoriser dans $\mathbb{R}[X]$`,
      texte: T`On peut chercher les racines complexes, puis regrouper chaque racine non réelle avec sa conjuguée. On peut aussi faire apparaître une différence de deux carrés.`,
      exemple: T`Factoriser $X^4+1$.`,
      etapes: [
        ["Différence de carrés", T`$X^4+1=(X^2+1)^2-2X^2=(X^2+1)^2-(\sqrt2X)^2$.`],
        ["Factoriser", T`$X^4+1$ est le produit de $X^2-\sqrt2X+1$ et de $X^2+\sqrt2X+1$.`],
        ["Vérifier", T`Les deux discriminants valent $2-4=-2<0$ : les facteurs sont irréductibles sur $\mathbb{R}$.`]
      ] },
    { type: "pieges", items: [
      ["Croire « sans racine réelle » suffisant", T`$X^4+1$ n'a pas de racine réelle et n'est pas irréductible sur $\mathbb{R}$. Le critère ne vaut qu'en degré $2$ et $3$.`],
      ["Oublier l'hypothèse « à coefficients réels »", T`$X-i$ a pour racine $i$, et $-i$ n'est pas racine.`],
      ["S'arrêter trop tôt", T`$X^4-1=(X^2-1)(X^2+1)$ n'est pas fini : $X^2-1=(X-1)(X+1)$.`]
    ] }
  ],
  atoi: T`$P\in\mathbb{R}[X]$ est de degré impair. Montre qu'il a une racine réelle, en ne parlant que de ses racines complexes et de leurs multiplicités.`
},
/* ================================================================== 10.6 */
{
  id: "elements-simples", num: "10.6", titre: "Décomposer en éléments simples", court: "Éléments simples", duree: 35,
  accroche: T`$\frac{1}{x(x+1)}=\frac1x-\frac{1}{x+1}$ : cette égalité suffit pour calculer une somme de mille termes, une primitive ou une dérivée centième. Voici comment en trouver d'autres du même genre.`,
  avant: [["Calculer une primitive", "primitives"], ["Factoriser un trinôme", "factorisation-trinome"]],
  vignette: "elementsimples",
  blocs: [
    { type: "def", titre: "Fraction rationnelle, pôle simple", figure: "elementsimples",
      texte: T`Soit $F=\frac PQ$, avec $P$ et $Q$ deux polynômes sans racine commune, $Q\neq0$. Les racines de $Q$ sont les <strong>pôles</strong> de $F$. Un pôle est <strong>simple</strong> si c'est une racine simple de $Q$. Un <strong>élément simple</strong> est une fraction de la forme`,
      formule: T`\frac{\lambda}{X-a}`,
      suite: T`(Il en existe d'autres types, pour les pôles multiples et pour les facteurs irréductibles de degré $2$.)` },
    { type: "thm", titre: "Décomposition, pôles simples",
      enonce: T`Si $Q=b(X-a_1)\cdots(X-a_n)$ avec des $a_i$ deux à deux distincts, il existe un unique polynôme $E$ et d'uniques nombres $\lambda_1,\ldots,\lambda_n$ tels que $\frac PQ=E+\frac{\lambda_1}{X-a_1}+\cdots+\frac{\lambda_n}{X-a_n}$.`,
      note: T`La démonstration est hors programme. $E$ est le quotient de la division de $P$ par $Q$ : il est nul si $\deg P<\deg Q$.` },
    { type: "thm", titre: "Calculer les coefficients", colle: T`le coefficient de $\frac{1}{X-a}$, pour un pôle simple $a$, est $\frac{P(a)}{Q'(a)}$`,
      enonce: T`Si $a$ est un pôle simple de $F=\frac PQ$, le coefficient de $\frac{1}{X-a}$ est la valeur en $a$ de $(X-a)F$. Il est égal à $\frac{P(a)}{Q'(a)}$.`,
      demo: [
        [T`Écris $F=\frac{\lambda}{X-a}+G$, où $a$ n'est pas un pôle de $G$. Que donne la multiplication par $X-a$ ?`, T`$(X-a)F=\lambda+(X-a)G$. En $a$, le second terme s'annule : il reste $\lambda$.`, T`On écrit $F=\frac{\lambda}{X-a}+G$, où $a$ n'est pas un pôle de $G$. Alors $(X-a)F=\lambda+(X-a)G$, qui vaut $\lambda$ en $a$.`],
        [T`Comme $a$ est racine simple, $Q=(X-a)Q_1$ avec $Q_1(a)\neq0$. Que vaut $(X-a)F$ en $a$ ? Et $Q'(a)$ ?`, T`$(X-a)F=\frac{P}{Q_1}$, qui vaut $\frac{P(a)}{Q_1(a)}$ en $a$. Et $Q'=Q_1+(X-a)Q_1'$, donc $Q'(a)=Q_1(a)$.`, T`Comme $a$ est racine simple, $Q=(X-a)Q_1$ avec $Q_1(a)\neq0$. Alors $(X-a)F=\frac{P}{Q_1}$ vaut $\frac{P(a)}{Q_1(a)}$ en $a$. Et $Q'=Q_1+(X-a)Q_1'$ donne $Q'(a)=Q_1(a)$ : $\lambda=\frac{P(a)}{Q'(a)}$.`]
      ] },
    { type: "methode", titre: "Décomposer, pas à pas",
      texte: T`On compare les degrés, on factorise le dénominateur, on écrit la forme, puis on calcule chaque coefficient en multipliant par $X-a$ et en remplaçant $X$ par $a$.`,
      exemple: T`$F=\frac{X^3+2}{X^2-X}$`,
      etapes: [
        ["Partie entière", T`$X^3+2=(X^2-X)(X+1)+X+2$, donc $F=X+1+\frac{X+2}{X(X-1)}$.`],
        ["Coefficients", T`En $0$ : $\frac{0+2}{0-1}=-2$. En $1$ : $\frac{1+2}{1}=3$.`],
        ["Conclure", T`$F=X+1-\frac2X+\frac{3}{X-1}$. Contrôle en $2$ : $\frac{10}{2}=5$ et $3-1+3=5$.`]
      ] },
    { type: "prop", titre: "Quand le dénominateur est moins simple", items: [
      T`Pôle double : $\frac{P}{(X-a)^2(X-b)}$, avec $\deg P\leqslant2$, est de la forme $\frac{\alpha}{X-a}+\frac{\beta}{(X-a)^2}+\frac{\gamma}{X-b}$.`,
      T`Facteur irréductible de degré $2$, sur $\mathbb{R}$ : on ajoute un terme de la forme $\frac{\beta X+\gamma}{X^2+pX+q}$.`,
      T`En PCSI et en PTSI, cette forme est donnée dans l'énoncé. Pour trouver les coefficients, on multiplie, on remplace $X$ par des valeurs bien choisies, ou on fait tendre $x$ vers $+\infty$.`
    ] },
    { type: "prop", titre: "À quoi cela sert", items: [
      T`<strong>Primitives.</strong> Sur un intervalle qui ne contient pas $a$, $x\mapsto\frac{1}{x-a}$ a pour primitive $x\mapsto\ln|x-a|$.`,
      T`<strong>Dérivées.</strong> La dérivée $n$-ième de $x\mapsto\frac{1}{x-a}$ est $x\mapsto\frac{(-1)^nn!}{(x-a)^{n+1}}$.`,
      T`<strong>Sommes.</strong> $\sum_{k=1}^{n}\frac{1}{k(k+1)}=\sum_{k=1}^{n}\Big(\frac1k-\frac{1}{k+1}\Big)=1-\frac{1}{n+1}$.`
    ] },
    { type: "pieges", items: [
      ["Oublier la partie entière", T`$\frac{X^2}{X^2-1}$ n'est pas de la forme $\frac{\lambda}{X-1}+\frac{\mu}{X+1}$ : en $+\infty$, elle tend vers $1$ et non vers $0$.`],
      ["Oublier de simplifier d'abord", T`$\frac{X-1}{X^2-1}=\frac{1}{X+1}$ : $1$ n'est pas un pôle.`],
      ["Oublier la valeur absolue", T`Sur $]-\infty\,;\,a[$, une primitive de $\frac{1}{x-a}$ est $\ln(a-x)$, et non $\ln(x-a)$, qui n'y est pas définie.`]
    ] }
  ],
  atoi: T`Décompose $\frac{1}{X(X+2)}$. Quelle est la limite de $\sum_{k=1}^{n}\frac{1}{k(k+2)}$ ?`
},
/* ================================================================== 10.7 */
{
  id: "pgcd-polynomes", num: "10.7", mpsi: true, titre: "PGCD, Bézout et Gauss pour les polynômes", court: "PGCD, Bézout", duree: 40,
  accroche: T`Tout ce que tu sais des entiers se transporte : algorithme d'Euclide, relation de Bézout, lemme de Gauss. Les démonstrations sont presque les mêmes ; il suffit de remplacer « plus petit » par « de degré plus petit ».`,
  avant: [["Développer et réduire", "developper"]],
  vignette: "euclidepoly",
  blocs: [
    { type: "def", titre: "PGCD, PPCM", figure: "euclidepoly",
      texte: T`Soit $A$ et $B$ deux polynômes non tous deux nuls. Leur <strong>PGCD</strong>, noté $A\wedge B$, est leur diviseur commun unitaire de plus grand degré. Si $A$ et $B$ sont non nuls, leur <strong>PPCM</strong>, noté $A\vee B$, est leur multiple commun non nul unitaire de plus petit degré. $A$ et $B$ sont <strong>premiers entre eux</strong> si`,
      formule: T`A\wedge B=1`,
      suite: T`Si $A$ et $B$ sont factorisés en irréductibles unitaires, on prend, pour chaque facteur, le plus petit exposant dans le PGCD et le plus grand dans le PPCM.` },
    { type: "thm", titre: "Algorithme d'Euclide", colle: "l'algorithme d'Euclide pour les polynômes",
      enonce: T`Si $B\neq0$ et $A=BQ+R$, alors $A\wedge B=B\wedge R$. Donc $A\wedge B$ est le dernier reste non nul de l'algorithme d'Euclide, rendu unitaire.`,
      demo: [
        [T`Compare les diviseurs communs à $A$ et $B$ et ceux de $B$ et $R$.`, T`Si $D$ divise $A$ et $B$, il divise $R=A-BQ$. Si $D$ divise $B$ et $R$, il divise $A=BQ+R$. Ce sont les mêmes, donc les PGCD sont égaux.`],
        [T`Pourquoi l'algorithme s'arrête-t-il ?`, T`Le degré du reste diminue strictement à chaque division. Au bout d'un nombre fini d'étapes, le reste est nul, et le PGCD de $R_k$ et de $0$ est $R_k$, divisé par son coefficient dominant.`, T`À chaque division, le degré du reste diminue strictement : au bout d'un nombre fini d'étapes, il est nul. Le PGCD du dernier reste non nul $R_k$ et de $0$ est $R_k$, divisé par son coefficient dominant.`]
      ] },
    { type: "thm", titre: "Relation et théorème de Bézout", colle: "le théorème de Bézout pour les polynômes",
      enonce: T`Il existe $U$ et $V$ dans $\mathbb{K}[X]$ tels que $AU+BV=A\wedge B$. En particulier, $A$ et $B$ sont premiers entre eux si et seulement s'il existe $U$ et $V$ tels que $AU+BV=1$.`,
      demo: [
        [T`Pourquoi chaque reste de l'algorithme d'Euclide est-il de la forme $AU+BV$ ?`, T`$A$ et $B$ le sont. Et si $R_{k-1}$ et $R_k$ le sont, $R_{k+1}=R_{k-1}-R_kQ_k$ l'est aussi. Le dernier reste non nul, puis le PGCD, sont donc de cette forme.`, T`$A$ et $B$ sont de la forme $AU+BV$. Si deux restes successifs $R_{k-1}$ et $R_k$ le sont, $R_{k+1}=R_{k-1}-R_kQ_k$ l'est aussi. Le dernier reste non nul est donc de cette forme, et le PGCD aussi, en divisant par une constante.`],
        [T`Si $AU+BV=1$, que dire d'un diviseur commun ?`, T`Il divise $1$ : il est constant. Donc $A\wedge B=1$.`, T`Si $AU+BV=1$, un diviseur commun à $A$ et $B$ divise $1$ : il est constant, et $A\wedge B=1$.`]
      ] },
    { type: "thm", titre: "Lemme de Gauss", colle: "le lemme de Gauss pour les polynômes",
      enonce: T`Si $A$ divise $BC$ et si $A\wedge B=1$, alors $A$ divise $C$.`,
      note: T`Conséquence : si $A$ et $B$ sont premiers entre eux et divisent $C$, alors $AB$ divise $C$.`,
      demo: [
        [T`Quelle égalité écrire à partir de $A\wedge B=1$ ?`, T`$AU+BV=1$, puis, en multipliant par $C$ : $ACU+BCV=C$.`, T`Comme $A\wedge B=1$, il existe $U$ et $V$ tels que $AU+BV=1$. On multiplie par $C$ : $ACU+BCV=C$.`],
        [T`Pourquoi $A$ divise-t-il $C$ ?`, T`$A$ divise $ACU$, et il divise $BC$ donc $BCV$ : il divise leur somme $C$.`]
      ] },
    { type: "methode", titre: "Trouver une relation de Bézout",
      texte: T`On fait les divisions de l'algorithme d'Euclide, puis on remonte en isolant chaque reste.`,
      exemple: T`$A=X^3-1$ et $B=X^2+1$.`,
      etapes: [
        ["Descendre", T`$A=XB+(-X-1)$, puis $B=(-X-1)(-X+1)+2$. Le reste $2$ est constant : $A\wedge B=1$.`],
        ["Remonter", T`$2=B-(-X-1)(1-X)=B-(A-XB)(1-X)=(X-1)A+(-X^2+X+1)B$.`],
        ["Conclure", T`$U=\frac12(X-1)$ et $V=\frac12(-X^2+X+1)$. Contrôle en $0$ : $\big(-\frac12\big)\times(-1)+\frac12\times1=1$.`]
      ] },
    { type: "prop", titre: "Avec les racines", items: [
      T`Deux polynômes sont premiers entre eux si et seulement s'ils n'ont aucune racine <strong>complexe</strong> commune.`,
      T`Si $a\neq b$, $(X-a)^m$ et $(X-b)^n$ sont premiers entre eux.`,
      T`$P$ n'a que des racines simples dans $\mathbb{C}$ si et seulement si $P\wedge P'=1$.`
    ] },
    { type: "pieges", items: [
      ["Donner un PGCD non unitaire", T`Le dernier reste non nul peut être $-3X+3$ : le PGCD est $X-1$.`],
      ["Ne regarder que les racines réelles", T`$X^2+1$ et $X^3+X$ n'ont pas de racine réelle commune, et leur PGCD est $X^2+1$.`],
      ["Oublier une hypothèse", T`$X^2$ divise $X\times X$ sans diviser $X$ : le lemme de Gauss demande $A\wedge B=1$.`]
    ] }
  ],
  atoi: T`Soit $a\neq b$. Trouve deux constantes $u$ et $v$ telles que $u(X-a)+v(X-b)=1$.`
},
/* ================================================================== 10.8 */
{
  id: "interpolation-lagrange", num: "10.8", mpsi: true, titre: "Interpolation de Lagrange", court: "Lagrange", duree: 30,
  accroche: T`Par deux points passe une droite. Par trois points d'abscisses différentes, une seule courbe de degré au plus $2$. Par $n$ points ? Une formule donne la réponse d'un coup, sans résoudre de système.`,
  avant: [["Second degré sous forme factorisée", "degre2-factorise"]],
  vignette: "lagrangepoly",
  blocs: [
    { type: "def", titre: "Les polynômes de Lagrange", figure: "lagrangepoly",
      texte: T`Soit $x_1,\ldots,x_n$ des éléments de $\mathbb{K}$ deux à deux distincts. Pour $1\leqslant i\leqslant n$, on pose`,
      formule: T`L_i=\prod_{j\neq i}\frac{X-x_j}{x_i-x_j}`,
      suite: T`$L_i$ est de degré $n-1$. Il vaut $1$ en $x_i$ et $0$ en chacun des autres $x_j$.` },
    { type: "thm", titre: "Théorème d'interpolation", colle: "l'existence et l'unicité du polynôme d'interpolation de Lagrange",
      enonce: T`Soit $x_1,\ldots,x_n$ deux à deux distincts et $y_1,\ldots,y_n$ quelconques dans $\mathbb{K}$. Il existe un unique polynôme $P$ de degré au plus $n-1$ tel que $P(x_i)=y_i$ pour tout $i$. C'est $P=y_1L_1+\cdots+y_nL_n$.`,
      demo: [
        [T`Vérifie que $y_1L_1+\cdots+y_nL_n$ convient.`, T`Son degré est au plus $n-1$. En $x_i$, tous les $L_j$ s'annulent sauf $L_i$, qui vaut $1$ : on trouve $y_i$.`, T`<strong>Existence.</strong> $P=y_1L_1+\cdots+y_nL_n$ est de degré au plus $n-1$. En $x_i$, tous les $L_j$ s'annulent sauf $L_i$, qui vaut $1$ : $P(x_i)=y_i$.`],
        [T`Unicité : suppose que $P$ et $P_1$ conviennent. Combien de racines a $P-P_1$ ?`, T`Au moins $n$, et son degré est au plus $n-1$ : il est nul.`, T`<strong>Unicité.</strong> Si $P$ et $P_1$ conviennent, $P-P_1$ a au moins $n$ racines et son degré est au plus $n-1$ : il est nul.`]
      ] },
    { type: "thm", titre: "Tous les polynômes qui passent par ces points", colle: T`la description de tous les polynômes qui prennent des valeurs données en $n$ points`,
      enonce: T`Les polynômes qui prennent les valeurs $y_i$ aux points $x_i$ sont exactement les $P+(X-x_1)\cdots(X-x_n)Q$, avec $Q\in\mathbb{K}[X]$, où $P$ est le polynôme d'interpolation.`,
      demo: [
        [T`Soit $S$ un polynôme. À quoi équivaut $S(x_i)=y_i$ pour tout $i$ ?`, T`À dire que $S-P$ s'annule en $x_1,\ldots,x_n$.`, T`Soit $S$ un polynôme. $S(x_i)=y_i$ pour tout $i$ équivaut à dire que $S-P$ s'annule en $x_1,\ldots,x_n$.`],
        [T`Traduis avec une divisibilité.`, T`Les $x_i$ sont distincts : cela équivaut à dire que $(X-x_1)\cdots(X-x_n)$ divise $S-P$.`]
      ] },
    { type: "prop", titre: "Conséquences", items: [
      T`$L_1+\cdots+L_n=1$ : les deux membres sont de degré au plus $n-1$ et valent $1$ en $n$ points.`,
      T`Plus généralement, si $\deg A\leqslant n-1$, alors $A=A(x_1)L_1+\cdots+A(x_n)L_n$.`,
      T`Pour $A$ quelconque, $A(x_1)L_1+\cdots+A(x_n)L_n$ est le reste de la division de $A$ par $(X-x_1)\cdots(X-x_n)$.`
    ] },
    { type: "methode", titre: "Trouver le polynôme d'interpolation",
      texte: T`Avec peu de points, on écrit les $L_i$, ou on pose des coefficients inconnus. On contrôle toujours en remplaçant.`,
      exemple: T`$P(-1)=2$, $P(0)=1$, $P(2)=5$, avec $\deg P\leqslant2$.`,
      etapes: [
        ["Polynômes de Lagrange", T`$L_1=\frac{X(X-2)}{3}$, $L_2=-\frac{(X+1)(X-2)}{2}$, $L_3=\frac{X(X+1)}{6}$.`],
        ["Combiner", T`$P=2L_1+L_2+5L_3$. Coefficient de $X^2$ : $\frac23-\frac12+\frac56=1$. En réduisant, $P=X^2+1$.`],
        ["Contrôler", T`$P(-1)=2$, $P(0)=1$, $P(2)=5$.`]
      ] },
    { type: "pieges", items: [
      ["Se tromper de degré", T`Avec $n$ points, le degré est au plus $n-1$. Il peut être plus petit, si les points sont bien placés.`],
      ["Oublier que les abscisses sont distinctes", T`Sinon, un dénominateur est nul. Les valeurs $y_i$, elles, peuvent être égales.`],
      ["Croire à l'unicité sans condition de degré", T`Une infinité de polynômes passent par $n$ points donnés. Un seul est de degré au plus $n-1$.`]
    ] }
  ],
  atoi: T`On interpole cinq points d'abscisses distinctes, tous situés sur une même droite. Quel polynôme trouve-t-on ? Quel est son degré ?`
},
/* ================================================================== 10.9 */
{
  id: "fractions-rationnelles", num: "10.9", mpsi: true, titre: "Fractions rationnelles", court: "Fractions", duree: 40,
  accroche: T`Les entiers donnent les rationnels ; les polynômes donnent les fractions rationnelles. Zéros, pôles, degré, partie entière : une fois ce vocabulaire en place, toute fraction se découpe en morceaux élémentaires.`,
  avant: [["Calculer une primitive", "primitives"]],
  vignette: "asymptotefrac",
  blocs: [
    { type: "def", titre: "Forme irréductible, degré, zéros et pôles", figure: "asymptotefrac",
      texte: T`$\mathbb{K}(X)$ est l'ensemble des fractions $F=\frac PQ$, avec $P$ et $Q$ dans $\mathbb{K}[X]$ et $Q\neq0$. On peut toujours choisir $P\wedge Q=1$ et $Q$ unitaire : c'est la <strong>forme irréductible</strong>, et elle est unique. Alors :`,
      formule: T`\deg F=\deg P-\deg Q`,
      suite: T`Les racines de $P$ sont les <strong>zéros</strong> de $F$, celles de $Q$ sont ses <strong>pôles</strong>, avec les mêmes multiplicités. Le degré est un entier relatif, ou $-\infty$ si $F=0$, et ne dépend pas de l'écriture choisie.` },
    { type: "thm", titre: "Partie entière", colle: "l'existence et l'unicité de la partie entière d'une fraction rationnelle",
      enonce: T`Toute fraction $F\in\mathbb{K}(X)$ s'écrit d'une seule façon $F=E+G$, avec $E\in\mathbb{K}[X]$ et $\deg G<0$. $E$ est la <strong>partie entière</strong> de $F$.`,
      demo: [
        [T`Pour $F=\frac PQ$, comment trouver $E$ ?`, T`On divise : $P=QE+R$ avec $\deg R<\deg Q$. Alors $F=E+\frac RQ$, et $\deg\frac RQ<0$.`, T`<strong>Existence.</strong> Soit $F=\frac PQ$. On divise : $P=QE+R$ avec $\deg R<\deg Q$. Alors $F=E+\frac RQ$, et $\deg\frac RQ<0$.`],
        [T`Unicité : si $E+G=E_1+G_1$, que dire de $E-E_1$ ?`, T`$E-E_1=G_1-G$ est de degré strictement négatif. Or c'est un polynôme : il est nul.`, T`<strong>Unicité.</strong> Si $E+G=E_1+G_1$, alors $E-E_1=G_1-G$ est de degré strictement négatif, car le degré d'une somme est au plus le plus grand des degrés. Or c'est un polynôme : il est nul.`]
      ] },
    { type: "thm", titre: "Décomposition en éléments simples",
      enonce: T`Toute fraction s'écrit d'une seule façon comme somme de sa partie entière et d'éléments simples :`,
      liste: [T`Sur $\mathbb{C}$, un pôle $a$ de multiplicité $m$ apporte $\frac{\lambda_1}{X-a}+\frac{\lambda_2}{(X-a)^2}+\cdots+\frac{\lambda_m}{(X-a)^m}$.`, T`Sur $\mathbb{R}$, il s'y ajoute, pour un facteur irréductible $(X^2+pX+q)^m$, des termes $\frac{\beta_kX+\gamma_k}{(X^2+pX+q)^k}$, pour $1\leqslant k\leqslant m$.`],
      note: T`La démonstration est hors programme. Le coefficient $\lambda_m$ est la valeur de $(X-a)^mF$ en $a$.` },
    { type: "thm", titre: T`La fraction $\frac{P'}{P}$`, colle: T`la décomposition en éléments simples de $\frac{P'}{P}$`,
      enonce: T`Soit $P$ scindé, non constant, de racines distinctes $x_1,\ldots,x_r$ et de multiplicités $m_1,\ldots,m_r$. Alors $\frac{P'}{P}=\frac{m_1}{X-x_1}+\cdots+\frac{m_r}{X-x_r}$.`,
      demo: [
        [T`Que vaut $\frac{(AB)'}{AB}$ ?`, T`$\frac{A'B+AB'}{AB}=\frac{A'}{A}+\frac{B'}{B}$. Par récurrence, la formule s'étend à un produit de plusieurs facteurs.`, T`Pour $A$ et $B$ non nuls, $\frac{(AB)'}{AB}=\frac{A'B+AB'}{AB}=\frac{A'}{A}+\frac{B'}{B}$. Par récurrence, cela s'étend à un produit de plusieurs facteurs.`],
        [T`Applique cela à $P=\lambda(X-x_1)^{m_1}\cdots(X-x_r)^{m_r}$.`, T`La constante apporte $0$, et $(X-x_i)^{m_i}$ apporte $\frac{m_i(X-x_i)^{m_i-1}}{(X-x_i)^{m_i}}=\frac{m_i}{X-x_i}$.`, T`On l'applique à $P=\lambda(X-x_1)^{m_1}\cdots(X-x_r)^{m_r}$. La constante apporte $0$, et $(X-x_i)^{m_i}$ apporte $\frac{m_i(X-x_i)^{m_i-1}}{(X-x_i)^{m_i}}=\frac{m_i}{X-x_i}$.`]
      ] },
    { type: "methode", titre: "Décomposer avec un pôle double",
      texte: T`On écrit la forme. Le coefficient du terme de plus haut degré au dénominateur s'obtient en multipliant. Pour les autres : limite de $xF(x)$ en $+\infty$, parité, ou une valeur simple.`,
      exemple: T`$F=\frac{3X+1}{(X-1)^2(X+1)}=\frac{a}{X-1}+\frac{b}{(X-1)^2}+\frac{c}{X+1}$`,
      etapes: [
        ["Multiplier et évaluer", T`$b=\frac{3+1}{1+1}=2$ et $c=\frac{-3+1}{(-2)^2}=-\frac12$.`],
        ["Limite", T`$xF(x)$ tend vers $0$ en $+\infty$, donc $a+c=0$ et $a=\frac12$.`],
        ["Contrôler", T`En $0$ : $F(0)=1$ et $-a+b+c=-\frac12+2-\frac12=1$.`]
      ] },
    { type: "prop", titre: "Calculer avec les degrés", items: [
      T`$\deg(FG)=\deg F+\deg G$ et $\deg(F+G)\leqslant\max(\deg F,\deg G)$, comme pour les polynômes.`,
      T`Si $\deg F\leqslant-2$, la somme des coefficients de tous les $\frac{1}{X-a}$, sur $\mathbb{C}$, est nulle : c'est la limite de $xF(x)$ en $+\infty$.`,
      T`Si $F$ est réelle, les coefficients de deux pôles conjugués sont conjugués.`
    ] },
    { type: "pieges", items: [
      ["Lire les pôles sans simplifier", T`$\frac{X^2-1}{X^2-X}=\frac{X+1}{X}$ : $1$ n'est ni un zéro ni un pôle.`],
      ["Oublier des termes", T`Un pôle triple apporte trois éléments simples, même si certains coefficients sont nuls.`],
      ["Appliquer la formule du pôle simple", T`$\frac{P(a)}{Q'(a)}$ n'a pas de sens pour un pôle multiple : $Q'(a)=0$.`]
    ] }
  ],
  atoi: T`$P$ est unitaire, de degré $n$, avec $n$ racines distinctes $x_1,\ldots,x_n$ et $n\geqslant2$. Que vaut $\frac{1}{P'(x_1)}+\cdots+\frac{1}{P'(x_n)}$ ?`
}
];
