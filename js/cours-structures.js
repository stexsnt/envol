"use strict";
/* Fiches de cours du chapitre 8 : structures algébriques. Format décrit en tête de cours-suites.js.
   Tout le chapitre est réservé à MPSI et MP2I : il est absent des programmes de PCSI et de PTSI.
   Le programme demande d'éviter les lois artificielles : les exemples viennent tous d'une situation déjà rencontrée. */
const COURS_STRUCTURES = [
/* ================================================================== 8.1 */
{
  id: "lois-internes", num: "8.1", mpsi: true, titre: "Loi de composition interne", court: "Lois internes", duree: 30,
  accroche: T`Additionner deux nombres, composer deux applications, prendre l'intersection de deux ensembles : à chaque fois, deux objets en donnent un troisième, de même nature. On étudie l'opération, et on oublie les objets.`,
  avant: [["Évolutions successives", "evolutions"], ["Matrices", "matrices"]],
  vignette: "tableloi",
  blocs: [
    { type: "def", titre: "Loi de composition interne", figure: "tableloi",
      texte: T`Une <strong>loi de composition interne</strong> sur un ensemble $E$ est une application de $E\times E$ dans $E$. L'image de $(x\,;\,y)$ se note $x\ast y$. La loi est <strong>associative</strong> si, pour tous $x$, $y$ et $z$ de $E$ :`,
      formule: T`(x\ast y)\ast z=x\ast(y\ast z)`,
      suite: T`Elle est <strong>commutative</strong> si $x\ast y=y\ast x$ pour tous $x$ et $y$. Exemples : $+$ et $\times$ sur $\mathbb{C}$ ; $\cap$ et $\cup$ sur $\mathcal{P}(E)$ ; $\circ$ sur l'ensemble des applications de $E$ dans $E$, associative mais pas commutative dès que $E$ a deux éléments.` },
    { type: "def", titre: "Élément neutre, élément inversible",
      texte: T`$e\in E$ est un <strong>élément neutre</strong> si, pour tout $x\in E$, $x\ast e=e\ast x=x$. La loi étant associative et de neutre $e$, $x\in E$ est <strong>inversible</strong> s'il existe $y\in E$ tel que`,
      formule: T`x\ast y=y\ast x=e`,
      suite: T`$y$ est alors l'<strong>inverse</strong> de $x$, noté $x^{-1}$. Quand la loi est notée $+$, on dit l'opposé, et on le note $-x$.` },
    { type: "thm", titre: "Unicité", colle: "l'unicité de l'élément neutre et celle de l'inverse",
      enonce: T`Une loi a au plus un élément neutre. Si elle est associative et de neutre $e$, un élément a au plus un inverse.`,
      demo: [
        [T`Soit $e$ et $e'$ deux neutres. Que vaut $e\ast e'$ ?`, T`$e\ast e'=e'$ car $e$ est neutre, et $e\ast e'=e$ car $e'$ est neutre : $e=e'$.`, T`<strong>Neutre.</strong> Soit $e$ et $e'$ deux neutres. $e\ast e'=e'$ car $e$ est neutre, et $e\ast e'=e$ car $e'$ est neutre : $e=e'$.`],
        [T`Soit $y$ et $z$ deux inverses de $x$. De quelles deux façons peut-on calculer $y\ast x\ast z$ ?`, T`$(y\ast x)\ast z=e\ast z=z$ et $y\ast(x\ast z)=y\ast e=y$. La loi est associative : $y=z$.`, T`<strong>Inverse.</strong> Soit $y$ et $z$ deux inverses de $x$. $(y\ast x)\ast z=e\ast z=z$ et $y\ast(x\ast z)=y\ast e=y$. La loi est associative : $y=z$.`]
      ] },
    { type: "thm", titre: "Inverse d'un produit", colle: "l'inverse d'un produit de deux éléments inversibles",
      enonce: T`La loi est associative et a un neutre. Si $x$ et $y$ sont inversibles, $x\ast y$ aussi, et $(x\ast y)^{-1}=y^{-1}\ast x^{-1}$.`,
      note: T`L'ordre s'inverse : on enfile ses chaussettes puis ses chaussures, on retire ses chaussures puis ses chaussettes.`,
      demo: [
        [T`Que faut-il calculer pour vérifier que $y^{-1}\ast x^{-1}$ convient ?`, T`Les deux produits, dans les deux sens. $(x\ast y)\ast(y^{-1}\ast x^{-1})=x\ast(y\ast y^{-1})\ast x^{-1}=x\ast x^{-1}=e$.`, T`On calcule $(x\ast y)\ast(y^{-1}\ast x^{-1})=x\ast(y\ast y^{-1})\ast x^{-1}=x\ast x^{-1}=e$.`],
        [T`Et dans l'autre sens ?`, T`$(y^{-1}\ast x^{-1})\ast(x\ast y)=y^{-1}\ast(x^{-1}\ast x)\ast y=y^{-1}\ast y=e$. C'est donc l'inverse de $x\ast y$.`]
      ] },
    { type: "prop", titre: "Partie stable, distributivité", items: [
      T`Une partie $F$ de $E$ est <strong>stable</strong> par $\ast$ si, pour tous $x$ et $y$ de $F$, $x\ast y\in F$. $\ast$ définit alors une loi sur $F$, associative ou commutative si elle l'était sur $E$.`,
      T`Une loi $\times$ est <strong>distributive</strong> sur une loi $+$ si $x\times(y+z)=x\times y+x\times z$ et $(y+z)\times x=y\times x+z\times x$.`,
      T`Pour une loi associative de neutre $e$ : $x^0=e$, $x^{n+1}=x^n\ast x$, et $x^m\ast x^n=x^{m+n}$ pour $m$ et $n$ dans $\mathbb{N}$.`
    ] },
    { type: "methode", titre: "Étudier une loi",
      texte: T`On vérifie d'abord que le résultat reste dans $E$. Puis on calcule $(x\ast y)\ast z$ et $x\ast(y\ast z)$ séparément, et on compare.`,
      exemple: T`Une hausse de $25\,\%$ correspond au taux $x=0{,}25$. Deux évolutions de taux $x$ et $y$, l'une après l'autre, donnent le taux $x\ast y=x+y+xy$. Étudier cette loi sur $]-1\,;\,+\infty[$.`,
      etapes: [
        ["Loi interne", T`$1+x\ast y=(1+x)(1+y)>0$, donc $x\ast y>-1$.`],
        ["Associativité", T`$1+(x\ast y)\ast z=(1+x)(1+y)(1+z)=1+x\ast(y\ast z)$. La loi est aussi commutative.`],
        ["Neutre et inverses", T`$0$ est neutre. $x\ast y=0$ équivaut à $1+y=\frac{1}{1+x}$ : l'inverse de $x$ est $\frac{-x}{1+x}$. Pour annuler une hausse de $25\,\%$, il faut une baisse de $20\,\%$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier un des deux côtés", T`Sur les applications de $\mathbb{N}$ dans $\mathbb{N}$, avec $f(n)=n+1$, $g(0)=0$ et $g(n)=n-1$ si $n\geqslant1$, on a $g\circ f=\mathrm{Id}$ mais $f\circ g\neq\mathrm{Id}$ : $f$ n'est pas inversible.`],
      ["Une loi qui n'est pas associative", T`Pour la soustraction, $(5-3)-1=1$ et $5-(3-1)=3$. Les parenthèses sont alors obligatoires.`],
      ["Simplifier trop vite", T`$x\ast y=x\ast z$ n'entraîne pas $y=z$ : $\{1\}\cap\{1,2\}=\{1\}\cap\{1,3\}$. Il faut que $x$ soit inversible.`]
    ] }
  ],
  atoi: T`Sur l'ensemble des parties de $E$, l'intersection est associative. Quel est son neutre ? Quelles sont les parties inversibles ?`
},
/* ================================================================== 8.2 */
{
  id: "groupes", num: "8.2", mpsi: true, titre: "Groupes", court: "Groupes", duree: 40,
  accroche: T`Mélanger des cartes, tourner une figure, ajouter un entier : ces gestes ont un point commun, on peut toujours les annuler. Un groupe, c'est exactement cela.`,
  avant: [["Puissances", "puissances"], ["Nombres complexes de module 1", "complexes-module"]],
  vignette: "tresse",
  blocs: [
    { type: "def", titre: "Groupe",
      texte: T`Un <strong>groupe</strong> $(G,\ast)$ est un ensemble $G$ muni d'une loi de composition interne associative, qui a un élément neutre, et pour laquelle tout élément est inversible. Si la loi est commutative, on dit que le groupe est <strong>commutatif</strong>, ou abélien.`,
      suite: T`Additifs : $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$. Multiplicatifs : $\mathbb{Q}^*$, $\mathbb{Q}_+^*$, $\mathbb{R}^*$, $\mathbb{R}_+^*$, $\mathbb{C}^*$, $\mathbb{U}$, $\mathbb{U}_n$. Mais ni $(\mathbb{N},+)$, ni $(\mathbb{Z}^*,\times)$, ni $(\mathbb{C},\times)$.` },
    { type: "def", titre: "Groupe des permutations", figure: "tresse",
      texte: T`Une <strong>permutation</strong> d'un ensemble $X$ est une bijection de $X$ dans $X$. Leur ensemble se note $S_X$, et $S_n$ si $X=\{1,\ldots,n\}$. On écrit une permutation de $S_n$ en deux lignes, chaque image sous son antécédent :`,
      formule: T`\sigma=\begin{pmatrix}1&2&3&4\\3&1&4&2\end{pmatrix}`,
      suite: T`$S_n$ a $n!$ éléments. Sur la figure, on applique plusieurs fois la même permutation : elle finit toujours par revenir au départ.`, suiteEcran: true },
    { type: "thm", titre: T`$(S_X,\circ)$ est un groupe`, colle: T`$(S_X,\circ)$ est un groupe, non commutatif dès que $X$ a au moins trois éléments`,
      enonce: T`$(S_X,\circ)$ est un groupe. Il n'est pas commutatif dès que $X$ a au moins trois éléments.`,
      demo: [
        [T`Quelles propriétés de la composition connaît-on déjà ?`, T`La composée de deux bijections de $X$ dans $X$ en est une, $\circ$ est associative, $\mathrm{Id}_X$ est neutre, et l'inverse de $\sigma$ est sa bijection réciproque $\sigma^{-1}$.`, T`La composée de deux bijections de $X$ dans $X$ en est une, et $\circ$ est associative. $\mathrm{Id}_X$ est neutre, et l'inverse de $\sigma$ est sa réciproque $\sigma^{-1}$.`],
        [T`Soit $a$, $b$, $c$ trois éléments distincts, $\sigma$ qui échange $a$ et $b$, $\tau$ qui échange $b$ et $c$. Que valent $\sigma(\tau(a))$ et $\tau(\sigma(a))$ ?`, T`$\sigma(\tau(a))=\sigma(a)=b$ et $\tau(\sigma(a))=\tau(b)=c$. Donc $\sigma\circ\tau\neq\tau\circ\sigma$.`, T`Soit $a$, $b$, $c$ trois éléments distincts, $\sigma$ qui échange $a$ et $b$ et fixe les autres, $\tau$ qui échange $b$ et $c$ et fixe les autres. $\sigma(\tau(a))=\sigma(a)=b$ et $\tau(\sigma(a))=\tau(b)=c$ : $\sigma\circ\tau\neq\tau\circ\sigma$.`]
      ] },
    { type: "thm", titre: "Simplifier, résoudre", colle: T`dans un groupe, on peut simplifier, et $a\ast x=b$ a une unique solution`,
      enonce: T`Soit $(G,\ast)$ un groupe et $a$, $b$ dans $G$. L'équation $a\ast x=b$ a une unique solution, $x=a^{-1}\ast b$. En particulier, $a\ast x=a\ast y$ entraîne $x=y$.`,
      note: T`De même, $x\ast a=b$ a pour unique solution $b\ast a^{-1}$. Dans la table d'un groupe fini, chaque élément apparaît donc une fois et une seule par ligne et par colonne.`,
      demo: [
        [T`Que donne la multiplication à gauche par $a^{-1}$ ?`, T`$a\ast x=b$ entraîne $a^{-1}\ast(a\ast x)=a^{-1}\ast b$, soit $x=a^{-1}\ast b$.`, T`Si $a\ast x=b$, on multiplie à gauche par $a^{-1}$ : $x=(a^{-1}\ast a)\ast x=a^{-1}\ast b$. C'est la seule solution possible.`],
        [T`Cette valeur convient-elle ? Et la simplification ?`, T`$a\ast(a^{-1}\ast b)=b$ : elle convient. Avec $b=a\ast y$, $x$ et $y$ sont deux solutions de la même équation : $x=y$.`]
      ] },
    { type: "prop", titre: "Puissances, groupe produit", items: [
      T`Pour $x$ dans un groupe et $n\in\mathbb{N}$, on pose $x^{-n}=(x^{-1})^n$. Pour tous $m$ et $n$ dans $\mathbb{Z}$ : $x^m\ast x^n=x^{m+n}$ et $(x^m)^n=x^{mn}$. En notation additive, $x^n$ se note $nx$.`,
      T`$(x\ast y)^n=x^n\ast y^n$ si $x$ et $y$ <strong>commutent</strong>, c'est-à-dire si $x\ast y=y\ast x$.`,
      T`Si $G$ et $H$ sont deux groupes, $G\times H$ est un groupe pour la loi $(g\,;\,h)\ast(g'\,;\,h')=(g\ast g'\,;\,h\ast h')$. Son neutre est $(e_G\,;\,e_H)$.`
    ] },
    { type: "methode", titre: "Montrer qu'un ensemble est un groupe",
      texte: T`Quatre points, dans l'ordre : la loi est interne, elle est associative, il y a un neutre, chaque élément a un inverse <strong>dans l'ensemble</strong>.`,
      exemple: T`Montrer que l'ensemble $G$ des applications $f_{a,b}:x\mapsto ax+b$ de $\mathbb{R}$ dans $\mathbb{R}$, avec $a\neq0$, est un groupe pour $\circ$.`,
      etapes: [
        ["Loi interne", T`$f_{a,b}(f_{c,d}(x))=acx+(ad+b)$ : $f_{a,b}\circ f_{c,d}=f_{ac,\,ad+b}$, avec $ac\neq0$.`],
        ["Associativité, neutre", T`$\circ$ est associative. $\mathrm{Id}=f_{1,0}\in G$ est neutre.`],
        ["Inverses", T`$y=ax+b$ équivaut à $x=\frac1ay-\frac ba$ : l'inverse de $f_{a,b}$ est $x\mapsto\frac1ax-\frac ba$, qui est dans $G$.`],
        ["Commutatif ?", T`Non : $f_{2,0}\circ f_{1,1}=f_{2,2}$ et $f_{1,1}\circ f_{2,0}=f_{2,1}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'appartenance de l'inverse", T`Dans $(\mathbb{Z}^*,\times)$, $2$ a bien un inverse, $\frac12$, mais il n'est pas dans $\mathbb{Z}^*$.`],
      ["Développer une puissance", T`$(x\ast y)^2=x\ast y\ast x\ast y$. Sans commuter, ce n'est pas $x^2\ast y^2$.`],
      ["Multiplier du mauvais côté", T`De $a\ast x=b$, on tire $x=a^{-1}\ast b$, et non $b\ast a^{-1}$.`]
    ] }
  ],
  atoi: T`Soit $G$ un groupe tel que $(x\ast y)^2=x^2\ast y^2$ pour tous $x$ et $y$. Montre que $G$ est commutatif.`
},
/* ================================================================== 8.3 */
{
  id: "sous-groupes", num: "8.3", mpsi: true, titre: "Sous-groupes", court: "Sous-groupes", duree: 35,
  accroche: T`Refaire les quatre vérifications à chaque nouvel ensemble serait long. Si l'on vit déjà dans un groupe connu, il en reste deux fois moins.`,
  avant: [["PGCD, théorèmes de Bézout et de Gauss", "pgcd-bezout"], ["Nombres complexes de module 1", "complexes-module"]],
  vignette: "sousgroupe",
  blocs: [
    { type: "def", titre: "Sous-groupe", figure: "sousgroupe",
      texte: T`Soit $(G,\ast)$ un groupe de neutre $e$. Une partie $H$ de $G$ est un <strong>sous-groupe</strong> de $G$ si $H$ contient $e$, si $H$ est stable par $\ast$, et si l'inverse de tout élément de $H$ est dans $H$.`,
      suite: T`$H$ est alors un groupe pour la même loi. $\{e\}$ et $G$ sont toujours des sous-groupes de $G$. La figure montre les sous-groupes $a\mathbb{Z}$ et $b\mathbb{Z}$ de $\mathbb{Z}$, leur intersection et leur somme.`, suiteEcran: true },
    { type: "thm", titre: "Caractérisation", colle: "la caractérisation des sous-groupes",
      enonce: T`$H\subset G$ est un sous-groupe de $G$ si et seulement si $H\neq\varnothing$ et, pour tous $x$ et $y$ de $H$, $x\ast y^{-1}\in H$.`,
      demo: [
        [T`Sens direct : pourquoi $x\ast y^{-1}$ est-il dans $H$ ?`, T`$y^{-1}\in H$, et $H$ est stable. De plus, $e\in H$, donc $H$ n'est pas vide.`, T`<strong>Sens direct.</strong> $e\in H$, donc $H\neq\varnothing$. Si $x$ et $y$ sont dans $H$, $y^{-1}\in H$, donc $x\ast y^{-1}\in H$.`],
        [T`Réciproque : quel choix de $x$ et $y$ donne $e$ ? Puis l'inverse de $y$ ?`, T`Soit $h\in H$. Avec $x=y=h$ : $e\in H$. Avec $x=e$ : $y^{-1}\in H$ pour tout $y\in H$.`, T`<strong>Réciproque.</strong> Soit $h\in H$. Avec $x=y=h$, on obtient $e\in H$. Avec $x=e$, on obtient $y^{-1}\in H$ pour tout $y\in H$.`],
        [T`Et la stabilité ?`, T`Si $x$ et $y$ sont dans $H$, $y^{-1}$ aussi, donc $x\ast(y^{-1})^{-1}=x\ast y\in H$.`]
      ] },
    { type: "thm", titre: T`Sous-groupes de $(\mathbb{Z},+)$`, colle: T`les sous-groupes de $(\mathbb{Z},+)$`,
      enonce: T`Les sous-groupes de $(\mathbb{Z},+)$ sont les $n\mathbb{Z}=\{nk,\ k\in\mathbb{Z}\}$, avec $n\in\mathbb{N}$.`,
      demo: [
        [T`Pourquoi $n\mathbb{Z}$ est-il un sous-groupe ?`, T`$0\in n\mathbb{Z}$, et $nk-nk'=n(k-k')\in n\mathbb{Z}$.`, T`$n\mathbb{Z}$ est un sous-groupe : il contient $0$, et $nk-nk'=n(k-k')$.`],
        [T`Réciproquement, soit $H\neq\{0\}$ un sous-groupe. Quel entier $n$ choisir ?`, T`$H$ contient un entier non nul et son opposé, donc un entier strictement positif. Soit $n$ le plus petit. $n\in H$, donc $n\mathbb{Z}\subset H$.`, T`Réciproquement, soit $H$ un sous-groupe. Si $H=\{0\}$, $H=0\mathbb{Z}$. Sinon, $H$ contient un entier non nul et son opposé : soit $n$ son plus petit élément strictement positif. $H$ est stable, donc $n\mathbb{Z}\subset H$.`],
        [T`Soit $h\in H$. Quelle opération montre que $n$ divise $h$ ?`, T`La division euclidienne : $h=nq+r$ avec $0\leqslant r<n$. $r=h-nq\in H$. Par définition de $n$, $r$ n'est pas strictement positif : $r=0$ et $h\in n\mathbb{Z}$.`, T`Soit $h\in H$. On divise : $h=nq+r$ avec $0\leqslant r<n$. $r=h-nq\in H$ et, par définition de $n$, $r$ n'est pas strictement positif : $r=0$ et $h\in n\mathbb{Z}$. Donc $H=n\mathbb{Z}$.`]
      ] },
    { type: "thm", titre: "Intersection", colle: "l'intersection de deux sous-groupes est un sous-groupe",
      enonce: T`Si $H$ et $K$ sont deux sous-groupes de $G$, $H\cap K$ est un sous-groupe de $G$.`,
      note: T`C'est encore vrai pour une famille quelconque de sous-groupes.`,
      demo: [
        [T`Comment appliquer la caractérisation ?`, T`$e\in H\cap K$. Si $x$ et $y$ sont dans $H\cap K$, $x\ast y^{-1}$ est dans $H$ et dans $K$, donc dans $H\cap K$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$\mathbb{U}_n\subset\mathbb{U}\subset\mathbb{C}^*$ : ce sont des sous-groupes de $(\mathbb{C}^*,\times)$.`,
      T`Pour $a$ et $b$ dans $\mathbb{Z}$, non tous les deux nuls : $a\mathbb{Z}+b\mathbb{Z}=(a\wedge b)\mathbb{Z}$. Pour $a$ et $b$ dans $\mathbb{N}^*$, $a\mathbb{Z}\cap b\mathbb{Z}=(a\vee b)\mathbb{Z}$.`,
      T`Pour $x\in G$, l'ensemble $\{x^k,\ k\in\mathbb{Z}\}$ des puissances de $x$ est un sous-groupe de $G$.`
    ] },
    { type: "methode", titre: "Montrer qu'un ensemble est un groupe, sans tout vérifier",
      texte: T`On cherche un groupe connu qui le contient, et on applique la caractérisation. L'associativité est alors gratuite.`,
      exemple: T`Montrer que $H=\{2^a3^b,\ (a\,;\,b)\in\mathbb{Z}^2\}$ est un groupe pour la multiplication.`,
      etapes: [
        ["Un groupe plus grand", T`$H\subset\mathbb{Q}_+^*$, et $(\mathbb{Q}_+^*,\times)$ est un groupe.`],
        ["Non vide", T`$1=2^0\times3^0\in H$.`],
        ["Stable par quotient", T`Soit $x=2^a3^b$ et $y=2^c3^d$ dans $H$. $xy^{-1}=2^{a-c}3^{b-d}\in H$, car $a-c$ et $b-d$ sont dans $\mathbb{Z}$.`],
        ["Conclure", T`$H$ est un sous-groupe de $(\mathbb{Q}_+^*,\times)$, donc un groupe.`]
      ] },
    { type: "pieges", items: [
      ["La réunion", T`$2\mathbb{Z}\cup3\mathbb{Z}$ contient $2$ et $3$, mais pas $5=2+3$ : ce n'est pas un sous-groupe.`],
      ["Traduire en notation additive", T`Dans $(\mathbb{Z},+)$, $x\ast y^{-1}$ s'écrit $x-y$, et non $\frac xy$.`],
      ["Stable ne suffit pas", T`$\mathbb{N}$ est stable par $+$ et contient $0$, mais ce n'est pas un sous-groupe de $\mathbb{Z}$.`]
    ] }
  ],
  atoi: T`Soit $G$ un groupe. Montre que l'ensemble $Z$ des éléments de $G$ qui commutent avec tous les autres est un sous-groupe de $G$.`
},
/* ================================================================== 8.4 */
{
  id: "morphismes", num: "8.4", mpsi: true, titre: "Morphismes de groupes", court: "Morphismes", duree: 40,
  accroche: T`Avant les calculatrices, on multipliait en faisant glisser deux règles l'une contre l'autre. Le logarithme change les produits en sommes : c'est un morphisme.`,
  avant: [["Logarithme", "logarithme"], ["Fonction exponentielle", "exponentielle"]],
  vignette: "glissiere",
  blocs: [
    { type: "def", titre: "Morphisme de groupes", figure: "glissiere",
      texte: T`Soit $(G,\ast)$ et $(H,\star)$ deux groupes. Un <strong>morphisme</strong> de $G$ dans $H$ est une application $f:G\to H$ telle que, pour tous $x$ et $y$ de $G$ :`,
      formule: T`f(x\ast y)=f(x)\star f(y)`,
      suite: T`Exemples : $\ln:(\mathbb{R}_+^*,\times)\to(\mathbb{R},+)$ ; $z\mapsto|z|$ de $\mathbb{C}^*$ dans $\mathbb{R}_+^*$ ; $\theta\mapsto e^{i\theta}$ de $(\mathbb{R},+)$ dans $(\mathbb{U},\times)$ ; $k\mapsto x^k$ de $(\mathbb{Z},+)$ dans $G$, pour $x\in G$ fixé.` },
    { type: "def", titre: "Image et noyau",
      texte: T`Soit $f:G\to H$ un morphisme, $e_H$ le neutre de $H$. L'<strong>image</strong> de $f$ est $\mathrm{Im}\,f=f(G)$. Son <strong>noyau</strong> est l'ensemble des antécédents du neutre :`,
      formule: T`\mathrm{Ker}\,f=\{x\in G,\ f(x)=e_H\}` },
    { type: "thm", titre: "Neutre et inverses", colle: "l'image du neutre et l'image d'un inverse par un morphisme",
      enonce: T`Soit $f:G\to H$ un morphisme. $f(e_G)=e_H$ et, pour tout $x\in G$, $f(x^{-1})=f(x)^{-1}$.`,
      demo: [
        [T`Que donne la définition avec $x=y=e_G$ ?`, T`$f(e_G)=f(e_G)\star f(e_G)$. On simplifie par $f(e_G)$ dans le groupe $H$ : $e_H=f(e_G)$.`, T`$f(e_G)=f(e_G\ast e_G)=f(e_G)\star f(e_G)$. On simplifie par $f(e_G)$ dans le groupe $H$ : $e_H=f(e_G)$.`],
        [T`Que vaut $f(x)\star f(x^{-1})$ ?`, T`$f(x\ast x^{-1})=f(e_G)=e_H$, et de même dans l'autre sens : $f(x^{-1})$ est l'inverse de $f(x)$.`, T`$f(x)\star f(x^{-1})=f(x\ast x^{-1})=f(e_G)=e_H$, et de même dans l'autre sens : $f(x^{-1})$ est l'inverse de $f(x)$.`]
      ] },
    { type: "thm", titre: "Images de sous-groupes", colle: "l'image directe et l'image réciproque d'un sous-groupe par un morphisme",
      enonce: T`Soit $f:G\to H$ un morphisme. Si $G'$ est un sous-groupe de $G$, $f(G')$ est un sous-groupe de $H$. Si $H'$ est un sous-groupe de $H$, $f^{-1}(H')$ est un sous-groupe de $G$. En particulier, $\mathrm{Im}\,f$ et $\mathrm{Ker}\,f$ sont des sous-groupes.`,
      demo: [
        [T`Image directe : comment écrire deux éléments de $f(G')$ ?`, T`$f(x)$ et $f(y)$ avec $x$ et $y$ dans $G'$. $f(x)\star f(y)^{-1}=f(x\ast y^{-1})\in f(G')$.`, T`<strong>Image directe.</strong> $e_H=f(e_G)\in f(G')$. Si $x$ et $y$ sont dans $G'$, $f(x)\star f(y)^{-1}=f(x\ast y^{-1})\in f(G')$.`],
        [T`Image réciproque : que faut-il vérifier pour $x$ et $y$ dans $f^{-1}(H')$ ?`, T`Que $f(x\ast y^{-1})\in H'$. Or $f(x\ast y^{-1})=f(x)\star f(y)^{-1}$, et $f(x)$ et $f(y)$ sont dans $H'$.`, T`<strong>Image réciproque.</strong> $f(e_G)=e_H\in H'$. Si $f(x)$ et $f(y)$ sont dans $H'$, $f(x\ast y^{-1})=f(x)\star f(y)^{-1}\in H'$ : $x\ast y^{-1}\in f^{-1}(H')$.`],
        [T`Et pour l'image et le noyau ?`, T`$\mathrm{Im}\,f=f(G)$ et $\mathrm{Ker}\,f=f^{-1}(\{e_H\})$.`]
      ] },
    { type: "thm", titre: "Injectivité et noyau", colle: T`un morphisme est injectif si et seulement si son noyau est $\{e_G\}$`,
      enonce: T`Un morphisme $f:G\to H$ est injectif si et seulement si $\mathrm{Ker}\,f=\{e_G\}$.`,
      demo: [
        [T`Si $f$ est injectif, combien $e_H$ a-t-il d'antécédents ?`, T`Un au plus, et $e_G$ en est un : $\mathrm{Ker}\,f=\{e_G\}$.`, T`Si $f$ est injectif, $e_H$ a au plus un antécédent, et $e_G$ en est un : $\mathrm{Ker}\,f=\{e_G\}$.`],
        [T`Réciproquement, si $f(x)=f(y)$, quel élément est dans le noyau ?`, T`$x\ast y^{-1}$, car $f(x\ast y^{-1})=f(x)\star f(y)^{-1}=e_H$. Donc $x\ast y^{-1}=e_G$, soit $x=y$.`, T`Réciproquement, supposons $\mathrm{Ker}\,f=\{e_G\}$. Si $f(x)=f(y)$, $f(x\ast y^{-1})=f(x)\star f(y)^{-1}=e_H$ : $x\ast y^{-1}=e_G$, soit $x=y$.`]
      ] },
    { type: "prop", titre: "Isomorphismes", items: [
      T`La composée de deux morphismes est un morphisme.`,
      T`Un <strong>isomorphisme</strong> est un morphisme bijectif. Sa réciproque est aussi un isomorphisme : $\ln$ et $\exp$ en sont un exemple.`,
      T`Deux groupes sont <strong>isomorphes</strong> s'il existe un isomorphisme de l'un vers l'autre. Ils ont alors les mêmes propriétés, sous d'autres noms.`
    ] },
    { type: "methode", titre: "Étudier un morphisme",
      texte: T`On vérifie la définition, puis on résout $f(x)=e_H$ pour le noyau. Pour l'image, on cherche quels éléments ont un antécédent.`,
      exemple: T`Étudier $f:\mathbb{C}^*\to\mathbb{C}^*$, $z\mapsto z^3$.`,
      etapes: [
        ["Morphisme", T`$(zz')^3=z^3z'^3$, car la multiplication est commutative.`],
        ["Noyau", T`$z^3=1$ équivaut à $z\in\mathbb{U}_3$ : $\mathrm{Ker}\,f=\mathbb{U}_3$. $f$ n'est pas injectif.`],
        ["Image", T`Tout complexe non nul a une racine cubique : $\mathrm{Im}\,f=\mathbb{C}^*$, $f$ est surjectif.`],
        ["Utiliser le noyau", T`$z^3=z'^3$ équivaut à $\frac{z}{z'}\in\mathbb{U}_3$ : chaque image a exactement trois antécédents.`]
      ] },
    { type: "pieges", items: [
      ["Oublier de changer de loi", T`$\exp$ va de $(\mathbb{R},+)$ dans $(\mathbb{R}_+^*,\times)$ : son noyau est formé des solutions de $e^x=1$, et non de $e^x=0$.`],
      ["Croire que le noyau peut être vide", T`Il contient toujours $e_G$. « Noyau vide » n'a pas de sens.`],
      ["Appliquer le théorème à une application quelconque", T`$x\mapsto x^2$ de $\mathbb{R}$ dans $\mathbb{R}$ ne s'annule qu'en $0$, mais n'est pas injective : ce n'est pas un morphisme de $(\mathbb{R},+)$.`]
    ] }
  ],
  atoi: T`Soit $G$ un groupe. Montre que $x\mapsto x^{-1}$ est un morphisme de $G$ dans $G$ si et seulement si $G$ est commutatif.`
},
/* ================================================================== 8.5 */
{
  id: "anneaux", num: "8.5", mpsi: true, titre: "Anneaux", court: "Anneaux", duree: 40,
  accroche: T`Dans $\mathbb{Z}$, on ajoute, on retranche, on multiplie, mais on ne divise pas toujours. C'est le cas dans beaucoup d'ensembles, et le binôme y reste vrai, à une condition près.`,
  avant: [["Développer", "developper"], ["Produit nul", "produit-nul"]],
  vignette: "produitnul",
  blocs: [
    { type: "def", titre: "Anneau",
      texte: T`Un <strong>anneau</strong> $(A,+,\times)$ est un ensemble muni de deux lois telles que $(A,+)$ est un groupe commutatif, de neutre $0_A$ ; $\times$ est associative, de neutre $1_A$ ; $\times$ est distributive sur $+$. Il est <strong>commutatif</strong> si $\times$ l'est.`,
      suite: T`$\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$ et $\mathbb{C}$ sont des anneaux. L'ensemble $\mathbb{R}^X$ des fonctions de $X$ dans $\mathbb{R}$ aussi, avec $(f+g)(x)=f(x)+g(x)$ et $(fg)(x)=f(x)g(x)$. Les matrices carrées, au chapitre 9, donneront un anneau non commutatif.` },
    { type: "def", titre: "Anneau intègre", figure: "produitnul",
      texte: T`Un anneau $A$ est <strong>intègre</strong> s'il est commutatif, s'il n'est pas réduit à $\{0_A\}$, et si un produit n'est nul que lorsque l'un des facteurs est nul :`,
      formule: T`ab=0_A\Rightarrow(a=0_A\ \text{ou}\ b=0_A)`,
      suite: T`$\mathbb{Z}$ et $\mathbb{C}$ sont intègres. La figure montre pourquoi l'anneau des fonctions de $\mathbb{R}$ dans $\mathbb{R}$ ne l'est pas.`, suiteEcran: true },
    { type: "thm", titre: "Règles de calcul", colle: T`dans un anneau, $a\times0_A=0_A$ et $(-a)b=-(ab)$`,
      enonce: T`Pour tous $a$ et $b$ d'un anneau $A$ : $a\times0_A=0_A\times a=0_A$ et $(-a)b=a(-b)=-(ab)$.`,
      demo: [
        [T`Comment faire apparaître $a\times0_A$ deux fois ?`, T`$a\times0_A=a\times(0_A+0_A)=a\times0_A+a\times0_A$. On simplifie dans le groupe $(A,+)$ : $a\times0_A=0_A$. De même à droite.`],
        [T`Que faut-il montrer pour $(-a)b$ ?`, T`Que sa somme avec $ab$ est nulle : $(-a)b+ab=(-a+a)b=0_A\times b=0_A$. De même pour $a(-b)$.`, T`$(-a)b+ab=(-a+a)b=0_A\times b=0_A$, donc $(-a)b=-(ab)$. De même pour $a(-b)$.`]
      ] },
    { type: "thm", titre: "Deux formules quand on commute", colle: T`la factorisation de $a^n-b^n$ dans un anneau, quand $a$ et $b$ commutent`,
      enonce: T`Soit $a$ et $b$ dans un anneau $A$ tels que $ab=ba$, et $n\in\mathbb{N}^*$. Alors $(a+b)^n=\sum_{k=0}^{n}\binom nka^kb^{n-k}$ et $a^n-b^n=(a-b)\sum_{k=0}^{n-1}a^kb^{n-1-k}$.`,
      note: T`La formule du binôme se démontre par récurrence, comme dans $\mathbb{C}$ (fiche 2.3).`,
      demo: [
        [T`Développe $(a-b)\sum_{k=0}^{n-1}a^kb^{n-1-k}$. Où sert l'hypothèse $ab=ba$ ?`, T`Pour écrire $b\,a^kb^{n-1-k}=a^kb^{n-k}$. On obtient $\sum_{k=0}^{n-1}a^{k+1}b^{n-1-k}-\sum_{k=0}^{n-1}a^kb^{n-k}$.`, T`Comme $ab=ba$, $b\,a^kb^{n-1-k}=a^kb^{n-k}$. Donc $(a-b)\sum_{k=0}^{n-1}a^kb^{n-1-k}=\sum_{k=0}^{n-1}a^{k+1}b^{n-1-k}-\sum_{k=0}^{n-1}a^kb^{n-k}$.`],
        [T`Comment ces deux sommes se simplifient-elles ?`, T`On décale l'indice de la première : $\sum_{k=1}^{n}a^kb^{n-k}-\sum_{k=0}^{n-1}a^kb^{n-k}$. Il reste $a^n-b^n$.`]
      ] },
    { type: "thm", titre: "Groupe des inversibles", colle: "les éléments inversibles d'un anneau forment un groupe pour la multiplication",
      enonce: T`Les éléments d'un anneau $A$ inversibles pour $\times$ forment un groupe pour la loi $\times$.`,
      note: T`Pour $\mathbb{Z}$, c'est $\{-1,1\}$ ; pour $\mathbb{R}$, c'est $\mathbb{R}^*$.`,
      demo: [
        [T`Quels points de la définition d'un groupe viennent de la fiche 8.1 ?`, T`Le produit de deux inversibles est inversible, $\times$ est associative, $1_A$ est inversible et neutre.`, T`Le produit de deux inversibles est inversible (fiche 8.1), $\times$ est associative, et $1_A$ est inversible et neutre.`],
        [T`Que reste-t-il à vérifier ?`, T`Que l'inverse d'un inversible est inversible : l'inverse de $a^{-1}$ est $a$.`, T`Enfin, si $a$ est inversible, $a^{-1}$ l'est aussi, et son inverse est $a$.`]
      ] },
    { type: "methode", titre: "Inverser avec une puissance nulle",
      texte: T`Quand $a^n=0_A$, la factorisation de $1_A-a^n$ donne l'inverse de $1_A-a$, car $1_A$ et $a$ commutent.`,
      exemple: T`Soit $a$ un élément d'un anneau $A$ tel que $a^3=0_A$. Montrer que $1_A-a$ est inversible, puis calculer $(1_A+a)^{10}$.`,
      etapes: [
        ["Factoriser", T`$1_A=1_A-a^3=(1_A-a)(1_A+a+a^2)$, et de même dans l'autre ordre.`],
        ["Conclure", T`$1_A-a$ est inversible, d'inverse $1_A+a+a^2$.`],
        ["Développer", T`$1_A$ et $a$ commutent : $(1_A+a)^{10}=\sum_{k=0}^{10}\binom{10}{k}a^k=1_A+10a+45a^2$, car $a^k=0_A$ dès que $k\geqslant3$.`]
      ] },
    { type: "pieges", items: [
      ["Le binôme sans vérifier", T`En général, $(a+b)^2=a^2+ab+ba+b^2$. On ne peut réunir $ab$ et $ba$ que s'ils sont égaux.`],
      ["Simplifier un produit", T`$ab=ac$ avec $a\neq0_A$ n'entraîne $b=c$ que si $a$ est inversible, ou si l'anneau est intègre.`],
      ["Confondre les deux inverses", T`Tout élément a un opposé. Il n'a pas toujours un inverse.`]
    ] }
  ],
  atoi: T`Soit $a$ et $b$ deux éléments d'un anneau tels que $1_A-ab$ soit inversible, d'inverse $c$. Montre que $1_A-ba$ est inversible, d'inverse $1_A+bca$.`
},
/* ================================================================== 8.6 */
{
  id: "corps", num: "8.6", mpsi: true, titre: "Corps, sous-anneaux, morphismes d'anneaux", court: "Corps", duree: 40,
  accroche: T`Entre $\mathbb{Z}$ et $\mathbb{C}$, il y a beaucoup de monde. On peut ajouter à $\mathbb{Z}$ un seul nombre, $i$ ou $\sqrt2$, et tout l'art du calcul recommence.`,
  avant: [["Forme algébrique", "complexes-algebrique"], ["Racines carrées", "racines"]],
  vignette: "gaussien",
  blocs: [
    { type: "def", titre: "Corps",
      texte: T`Un <strong>corps</strong> est un anneau commutatif, non réduit à $\{0\}$, dans lequel tout élément non nul est inversible.`,
      suite: T`$\mathbb{Q}$, $\mathbb{R}$ et $\mathbb{C}$ sont des corps. $\mathbb{Z}$ n'en est pas un : $2$ n'y a pas d'inverse.` },
    { type: "def", titre: "Sous-anneau", figure: "gaussien",
      texte: T`Une partie $B$ d'un anneau $A$ est un <strong>sous-anneau</strong> de $A$ si $1_A\in B$ et si, pour tous $x$ et $y$ de $B$, $x-y\in B$ et $xy\in B$. Exemple, l'anneau des <strong>entiers de Gauss</strong> :`,
      formule: T`\mathbb{Z}[i]=\{a+ib,\ (a\,;\,b)\in\mathbb{Z}^2\}`,
      suite: T`Un sous-anneau est un anneau pour les mêmes lois. S'il est de plus un corps, on parle de sous-corps : $\mathbb{Q}$ est un sous-corps de $\mathbb{R}$.` },
    { type: "thm", titre: "Un corps est intègre", colle: "tout corps est un anneau intègre",
      enonce: T`Tout corps est un anneau intègre.`,
      note: T`La réciproque est fausse : $\mathbb{Z}$ est intègre et n'est pas un corps.`,
      demo: [
        [T`Soit $ab=0$ avec $a\neq0$. Par quoi multiplier ?`, T`Par $a^{-1}$, qui existe : $b=a^{-1}(ab)=a^{-1}\times0=0$.`, T`Soit $a$ et $b$ dans un corps, avec $ab=0$. Si $a\neq0$, $a$ est inversible et $b=a^{-1}(ab)=a^{-1}\times0=0$. Donc $a=0$ ou $b=0$.`]
      ] },
    { type: "thm", titre: "Un anneau intègre fini est un corps", colle: "tout anneau intègre fini est un corps",
      enonce: T`Tout anneau intègre qui n'a qu'un nombre fini d'éléments est un corps.`,
      demo: [
        [T`Soit $a\neq0$ dans l'anneau $A$. Que peut-on dire de l'application $f:x\mapsto ax$ de $A$ dans $A$ ?`, T`Elle est injective : si $ax=ay$, $a(x-y)=0$ et $a\neq0$, donc $x=y$, car $A$ est intègre.`, T`Soit $a\neq0$ dans l'anneau $A$, et $f:A\to A$, $x\mapsto ax$. $f$ est injective : si $ax=ay$, $a(x-y)=0$ et $a\neq0$, donc $x=y$, car $A$ est intègre.`],
        [T`Où sert l'hypothèse « fini » ?`, T`Une injection d'un ensemble fini dans lui-même est bijective. $1$ a donc un antécédent : il existe $x$ tel que $ax=1$, et $a$ est inversible.`]
      ] },
    { type: "def", titre: "Morphisme d'anneaux",
      texte: T`Soit $A$ et $B$ deux anneaux. $f:A\to B$ est un <strong>morphisme d'anneaux</strong> si, pour tous $x$ et $y$ de $A$ :`,
      formule: T`f(x+y)=f(x)+f(y),\quad f(xy)=f(x)f(y),\quad f(1_A)=1_B`,
      suite: T`Un <strong>isomorphisme</strong> d'anneaux est un morphisme bijectif. La conjugaison $z\mapsto\overline z$ en est un, de $\mathbb{C}$ dans $\mathbb{C}$.` },
    { type: "prop", titre: "À connaître", items: [
      T`Un morphisme d'anneaux est un morphisme de groupes additifs : il est injectif si et seulement si $f(x)=0_B$ n'a que la solution $x=0_A$.`,
      T`Si $x$ est inversible dans $A$, $f(x)$ l'est dans $B$, et $f(x)^{-1}=f(x^{-1})$.`,
      T`Un morphisme d'anneaux d'un corps dans un anneau non nul est toujours injectif : si $x\neq0$, $f(x)$ est inversible, donc non nul.`
    ] },
    { type: "methode", titre: "Montrer qu'un ensemble de nombres est un corps",
      texte: T`On montre que c'est un sous-anneau de $\mathbb{R}$ ou de $\mathbb{C}$, puis on calcule un inverse avec la quantité conjuguée.`,
      exemple: T`Montrer que $\mathbb{Q}(\sqrt2)=\{a+b\sqrt2,\ (a\,;\,b)\in\mathbb{Q}^2\}$ est un corps.`,
      etapes: [
        ["Sous-anneau", T`$1=1+0\sqrt2$. La différence de deux éléments en est un, et $(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2$.`],
        ["Dénominateur non nul", T`Soit $a+b\sqrt2\neq0$. Si $a^2-2b^2=0$ avec $b\neq0$, $\sqrt2=\left|\frac ab\right|$ serait rationnel. Si $b=0$, $a\neq0$. Donc $a^2-2b^2\neq0$.`],
        ["Inverse", T`$\frac{1}{a+b\sqrt2}=\frac{a}{a^2-2b^2}-\frac{b}{a^2-2b^2}\sqrt2$ : ses coefficients sont rationnels.`]
      ] },
    { type: "pieges", items: [
      ["Oublier $1$", T`$2\mathbb{Z}$ est stable par différence et par produit, mais ne contient pas $1$ : ce n'est pas un sous-anneau de $\mathbb{Z}$.`],
      ["Oublier $f(1_A)=1_B$", T`L'application nulle respecte la somme et le produit, mais ce n'est pas un morphisme d'anneaux.`],
      ["Inversible, mais où ?", T`$2$ est inversible dans $\mathbb{Q}$, pas dans $\mathbb{Z}$. Précise toujours l'anneau.`]
    ] }
  ],
  atoi: T`Montre que l'ensemble $\mathbb{D}$ des nombres décimaux est un sous-anneau de $\mathbb{Q}$. Est-ce un corps ?`
}
];
