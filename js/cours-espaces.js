"use strict";
/* Fiches de cours du chapitre 12 : espaces vectoriels et applications linéaires. Format décrit en tête de cours-suites.js.
   Les matrices d'applications linéaires et les changements de base sont au chapitre suivant. « Tout développement théorique sur les
   espaces de dimension infinie est hors programme. » Hyperplans : absents du programme de PTSI ; sous-espaces affines : MPSI et MP2I. */
const COURS_ESPACES = [
/* ================================================================== 12.1 */
{
  id: "sous-espaces", num: "12.1", titre: "Espaces et sous-espaces vectoriels", court: "Sous-espaces", duree: 35,
  accroche: T`Des flèches, des polynômes, des suites, des fonctions, des matrices : on sait les additionner et les multiplier par un nombre. Cela suffit pour tout traiter avec un seul cours.`,
  avant: [["Coordonnées de vecteurs", "vecteurs"], ["Calculer avec des matrices", "matrices"]],
  vignette: "sevfig",
  blocs: [
    { type: "def", titre: "Espace vectoriel",
      texte: T`$\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$. Un <strong>$\mathbb{K}$-espace vectoriel</strong> est un ensemble $E$ muni d'une addition et d'une multiplication par les éléments de $\mathbb{K}$. L'addition est associative et commutative, elle a un élément neutre $0_E$, et tout vecteur $x$ a un opposé $-x$. De plus :`,
      formule: [T`\lambda(x+y)=\lambda x+\lambda y`, T`(\lambda+\mu)x=\lambda x+\mu x`, T`\lambda(\mu x)=(\lambda\mu)x\qquad 1\cdot x=x`],
      suite: T`Les exemples à connaître : $\mathbb{K}^n$, $\mathcal{M}_{n,p}(\mathbb{K})$, $\mathbb{K}[X]$, l'ensemble $\mathbb{K}^{\Omega}$ des fonctions de $\Omega$ dans $\mathbb{K}$, et l'ensemble $\mathbb{K}^{\mathbb{N}}$ des suites. Les opérations sont celles que tu connais.` },
    { type: "thm", titre: "Produit nul", colle: T`$\lambda x=0_E$ si et seulement si $\lambda=0$ ou $x=0_E$`,
      enonce: T`Pour $\lambda\in\mathbb{K}$ et $x\in E$ : $\lambda x=0_E$ si et seulement si $\lambda=0$ ou $x=0_E$.`,
      demo: [
        [T`Pourquoi $0\cdot x$ est-il nul ?`, T`$0\cdot x=(0+0)x=0\cdot x+0\cdot x$. On retranche $0\cdot x$ : $0\cdot x=0_E$. De même, $\lambda0_E=\lambda0_E+\lambda0_E$ donne $\lambda0_E=0_E$.`],
        [T`Si $\lambda x=0_E$ avec $\lambda\neq0$, par quoi multiplier ?`, T`Par $\frac1\lambda$ : $x=\frac1\lambda(\lambda x)=\frac1\lambda0_E=0_E$.`, T`Réciproquement, si $\lambda x=0_E$ avec $\lambda\neq0$, on multiplie par $\frac1\lambda$ : $x=\frac1\lambda(\lambda x)=\frac1\lambda0_E=0_E$.`]
      ] },
    { type: "def", titre: "Sous-espace vectoriel", figure: "sevfig",
      texte: T`Une partie $F$ de $E$ est un <strong>sous-espace vectoriel</strong> de $E$ si elle contient $0_E$ et si elle est stable par combinaison linéaire :`,
      formule: T`\forall x,y\in F,\ \forall\lambda,\mu\in\mathbb{K},\ \ \lambda x+\mu y\in F`,
      suite: T`$F$ est alors lui-même un espace vectoriel, pour les mêmes opérations. Exemples : $\{0_E\}$, $E$, une droite vectorielle, un plan vectoriel de $\mathbb{R}^3$, l'ensemble $\mathbb{K}_n[X]$ des polynômes de degré au plus $n$.` },
    { type: "thm", titre: "Intersection", colle: "l'intersection de deux sous-espaces vectoriels",
      enonce: T`L'intersection de sous-espaces vectoriels de $E$ est un sous-espace vectoriel de $E$.`,
      note: T`Une réunion, en général, n'en est pas un : dans $\mathbb{R}^2$, la somme de deux vecteurs pris sur les deux axes sort des axes.`,
      demo: [
        [T`$0_E$ est-il dans l'intersection ?`, T`Oui : $0_E$ appartient à chacun des sous-espaces.`, T`$0_E$ appartient à chacun des sous-espaces, donc à leur intersection.`],
        [T`Prends $x$ et $y$ dans l'intersection. Où se trouve $\lambda x+\mu y$ ?`, T`$x$ et $y$ sont dans chacun des sous-espaces, donc $\lambda x+\mu y$ aussi. Il est dans l'intersection.`, T`Soit $x$ et $y$ dans l'intersection, et $\lambda,\mu\in\mathbb{K}$. $x$ et $y$ sont dans chacun des sous-espaces, donc $\lambda x+\mu y$ aussi : il est dans l'intersection.`]
      ] },
    { type: "thm", titre: "Solutions d'un problème linéaire", colle: "les solutions d'un système linéaire homogène",
      enonce: T`Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$. L'ensemble des solutions du système homogène $AX=0$ est un sous-espace vectoriel de $\mathcal{M}_{p,1}(\mathbb{K})$, que l'on identifie à $\mathbb{K}^p$.`,
      note: T`Même chose pour les solutions de $y'+ay=0$, de $y''+ay'+by=0$, et pour les suites telles que $u_{n+2}=au_{n+1}+bu_n$. Avec un second membre non nul, $0$ n'est pas solution : ce n'est plus un sous-espace.`,
      demo: [
        [T`La colonne nulle convient-elle ?`, T`Oui : $A0=0$.`, T`La colonne nulle est solution : $A0=0$.`],
        [T`Si $AX=0$ et $AY=0$, que vaut $A(\lambda X+\mu Y)$ ?`, T`$\lambda AX+\mu AY=0$ : $\lambda X+\mu Y$ est encore solution.`, T`Si $AX=0$ et $AY=0$, alors $A(\lambda X+\mu Y)=\lambda AX+\mu AY=0$ : $\lambda X+\mu Y$ est encore solution.`]
      ] },
    { type: "methode", titre: "Montrer qu'une partie est un sous-espace",
      texte: T`On regarde d'abord si $0_E$ y est. S'il n'y est pas, c'est fini. S'il y est, on prend deux vecteurs quelconques et une combinaison linéaire. Souvent, on va plus vite en reconnaissant des solutions d'équations linéaires homogènes, ou une intersection.`,
      exemple: T`$F=\{f\in\mathcal{C}^1(\mathbb{R},\mathbb{R}),\ f'(0)=2f(1)\}$ est-il un sous-espace de $\mathcal{C}^1(\mathbb{R},\mathbb{R})$ ?`,
      etapes: [
        ["Le vecteur nul", T`La fonction nulle vérifie $0=2\times0$ : elle est dans $F$.`],
        ["Une combinaison", T`Soit $f,g\in F$ et $h=\lambda f+\mu g$. Alors $h'(0)=\lambda f'(0)+\mu g'(0)=2\lambda f(1)+2\mu g(1)=2h(1)$.`],
        ["Conclusion", T`$h\in F$ : $F$ est un sous-espace vectoriel.`]
      ] },
    { type: "pieges", items: [
      ["S'arrêter au vecteur nul", T`$\{(x,y)\in\mathbb{R}^2,\ xy=0\}$ contient $(0,0)$. Mais $(1,0)+(0,1)=(1,1)$ n'y est pas.`],
      ["Oublier les coefficients négatifs", T`$\{(x,y),\ x\geqslant0\}$ est stable par addition, mais pas par multiplication par $-1$.`],
      ["Le degré exact", T`Les polynômes de degré <strong>égal</strong> à $n$ ne forment pas un sous-espace : $X^2+X$ et $-X^2$ ont une somme de degré $1$.`]
    ] }
  ],
  atoi: T`L'ensemble des suites réelles convergentes est-il un sous-espace vectoriel de $\mathbb{R}^{\mathbb{N}}$ ? Et celui des suites monotones ?`
},
/* ================================================================== 12.2 */
{
  id: "familles-generatrices", num: "12.2", titre: "Vect et familles génératrices", court: "Vect", duree: 30,
  accroche: T`Quelques vecteurs suffisent pour fabriquer tout un espace. Encore faut-il savoir passer de cette description à l'autre, celle par des équations.`,
  avant: [["Plans de l'espace", "plans-espace"], ["Coordonnées de vecteurs", "vecteurs"]],
  vignette: "vectfig",
  blocs: [
    { type: "def", titre: "Combinaisons linéaires et Vect", figure: "vectfig",
      texte: T`Soit $x_1,\ldots,x_p$ des vecteurs de $E$. Une <strong>combinaison linéaire</strong> de cette famille est un vecteur $\lambda_1x_1+\cdots+\lambda_px_p$, avec des $\lambda_i\in\mathbb{K}$. On note`,
      formule: T`\mathrm{Vect}(x_1,\ldots,x_p)=\Big\{\sum_{i=1}^{p}\lambda_ix_i\Big\}`,
      suite: T`Si $u\neq0_E$, $\mathrm{Vect}(u)$ est la <strong>droite vectorielle</strong> dirigée par $u$. Si $u$ et $v$ ne sont pas colinéaires, $\mathrm{Vect}(u,v)$ est un <strong>plan vectoriel</strong>.` },
    { type: "thm", titre: "Le plus petit sous-espace", colle: T`$\mathrm{Vect}(x_1,\ldots,x_p)$ est le plus petit sous-espace contenant les $x_i$`,
      enonce: T`$\mathrm{Vect}(x_1,\ldots,x_p)$ est un sous-espace vectoriel de $E$. Tout sous-espace vectoriel qui contient $x_1,\ldots,x_p$ contient $\mathrm{Vect}(x_1,\ldots,x_p)$.`,
      demo: [
        [T`Pourquoi est-ce un sous-espace ?`, T`Il contient $0_E$ (tous les $\lambda_i$ nuls), et $\alpha\sum\lambda_ix_i+\beta\sum\mu_ix_i=\sum(\alpha\lambda_i+\beta\mu_i)x_i$ est encore une combinaison linéaire des $x_i$.`, T`$\mathrm{Vect}(x_1,\ldots,x_p)$ contient $0_E$ (tous les $\lambda_i$ nuls), et $\alpha\sum\lambda_ix_i+\beta\sum\mu_ix_i=\sum(\alpha\lambda_i+\beta\mu_i)x_i$ est encore une combinaison linéaire des $x_i$ : c'est un sous-espace.`],
        [T`Soit $F$ un sous-espace qui contient les $x_i$. Que contient-il d'autre ?`, T`$F$ est stable par combinaison linéaire : il contient toutes les combinaisons des $x_i$, donc $\mathrm{Vect}(x_1,\ldots,x_p)$.`, T`Soit $F$ un sous-espace qui contient les $x_i$. $F$ est stable par combinaison linéaire : il contient toutes les combinaisons des $x_i$, donc $\mathrm{Vect}(x_1,\ldots,x_p)$.`]
      ] },
    { type: "thm", titre: "Modifier la famille sans changer Vect", colle: T`ce qui ne change pas $\mathrm{Vect}(x_1,\ldots,x_p)$`,
      enonce: T`$\mathrm{Vect}(x_1,\ldots,x_p)$ ne change pas :`,
      liste: [T`si l'on échange deux vecteurs ;`, T`si l'on multiplie un vecteur par un nombre non nul ;`, T`si l'on ajoute à un vecteur une combinaison linéaire des autres ;`, T`si l'on retire un vecteur qui est combinaison linéaire des autres.`],
      note: T`Les trois premières opérations sont celles du pivot de Gauss.`,
      demo: [
        [T`Pour montrer que deux Vect sont égaux, que suffit-il de vérifier ?`, T`Que les vecteurs de chaque famille sont dans l'autre Vect : le théorème précédent donne alors les deux inclusions.`, T`Il suffit de vérifier que les vecteurs de chaque famille sont dans l'autre Vect : le théorème précédent donne alors les deux inclusions.`],
        [T`Fais-le pour la troisième opération.`, T`Soit $x_1'=x_1+y$ avec $y\in\mathrm{Vect}(x_2,\ldots,x_p)$. $x_1'$ est combinaison de $x_1,\ldots,x_p$. Et $x_1=x_1'-y$ est combinaison de $x_1',x_2,\ldots,x_p$. Les autres vecteurs n'ont pas changé.`],
        [T`Et si $x_p$ est combinaison des autres ?`, T`$x_1,\ldots,x_p$ sont tous dans $\mathrm{Vect}(x_1,\ldots,x_{p-1})$. L'autre inclusion est évidente. Les deux premières opérations se traitent de la même façon.`, T`Si $x_p$ est combinaison des autres, $x_1,\ldots,x_p$ sont tous dans $\mathrm{Vect}(x_1,\ldots,x_{p-1})$, et l'autre inclusion est évidente. Les deux premières opérations se traitent de la même façon.`]
      ] },
    { type: "def", titre: "Famille génératrice",
      texte: T`La famille $(x_1,\ldots,x_p)$ est <strong>génératrice</strong> de $F$ si $F=\mathrm{Vect}(x_1,\ldots,x_p)$ : les $x_i$ sont dans $F$, et tout vecteur de $F$ est combinaison linéaire des $x_i$.`,
      suite: T`Exemples : $(1,X,\ldots,X^n)$ engendre $\mathbb{K}_n[X]$ ; les matrices élémentaires $E_{i,j}$ engendrent $\mathcal{M}_{n,p}(\mathbb{K})$ ; $\cos$ et $\sin$ engendrent l'espace des solutions de $y''+y=0$.` },
    { type: "methode", titre: "Des équations vers Vect",
      texte: T`On résout le système, et on écrit les solutions en séparant les paramètres. Chaque paramètre donne un vecteur.`,
      exemple: T`Trouver une famille génératrice de $F=\{(x,y,z)\in\mathbb{R}^3,\ x-2y+3z=0\}$.`,
      etapes: [
        ["Exprimer une inconnue", T`$(x,y,z)\in F$ équivaut à $x=2y-3z$.`],
        ["Séparer les paramètres", T`$(x,y,z)=(2y-3z,y,z)=y(2,1,0)+z(-3,0,1)$.`],
        ["Conclure", T`$F=\mathrm{Vect}\big((2,1,0),(-3,0,1)\big)$. On a montré du même coup que $F$ est un sous-espace.`]
      ] },
    { type: "methode", titre: "De Vect vers des équations",
      texte: T`On cherche à quelle condition un vecteur est combinaison des vecteurs donnés : c'est un système à second membre variable, que l'on échelonne.`,
      exemple: T`Donner une équation de $P=\mathrm{Vect}\big((1,1,0),(0,1,2)\big)$ dans $\mathbb{R}^3$.`,
      etapes: [
        ["Traduire", T`$(x,y,z)\in P$ équivaut à l'existence de $a$ et $b$ tels que $x=a$, $y=a+b$ et $z=2b$.`],
        ["Éliminer", T`$a=x$ et $b=y-x$. Il reste une condition : $z=2(y-x)$.`],
        ["Conclure et vérifier", T`$P$ a pour équation $2x-2y+z=0$. On vérifie que les deux vecteurs la satisfont.`]
      ] },
    { type: "pieges", items: [
      ["Parler de « la » famille génératrice", T`Il y en a une infinité : $\mathrm{Vect}(u,v)=\mathrm{Vect}(u+v,u-v)$.`],
      ["Multiplier par un nombre peut-être nul", T`$\mathrm{Vect}(u,mv)=\mathrm{Vect}(u,v)$ seulement si $m\neq0$. Avec un paramètre, traite ce cas à part.`]
    ] }
  ],
  atoi: T`Montre que $\mathrm{Vect}(u,v,w)=\mathrm{Vect}(u+v,v+w,w+u)$ pour tous vecteurs $u$, $v$ et $w$.`
},
/* ================================================================== 12.3 */
{
  id: "familles-libres", num: "12.3", titre: "Familles libres, bases", court: "Bases", duree: 35,
  accroche: T`Une famille génératrice atteint tous les vecteurs. Une famille libre n'en atteint aucun deux fois. Quand on a les deux, chaque vecteur a une adresse, et une seule.`,
  avant: [["Coordonnées de vecteurs", "vecteurs"], ["Identités remarquables", "identites"]],
  vignette: "basefig",
  blocs: [
    { type: "def", titre: "Famille libre, famille liée",
      texte: T`La famille $(x_1,\ldots,x_p)$ est <strong>libre</strong> si la seule combinaison linéaire nulle est celle dont tous les coefficients sont nuls :`,
      formule: [T`\lambda_1x_1+\cdots+\lambda_px_p=0_E`, T`\Rightarrow\ \lambda_1=\cdots=\lambda_p=0`],
      suite: T`Sinon, elle est <strong>liée</strong> : au moins un de ses vecteurs est alors combinaison linéaire des autres. Une famille d'un seul vecteur est libre si ce vecteur n'est pas nul. Deux vecteurs forment une famille liée quand ils sont colinéaires.` },
    { type: "thm", titre: "Ajouter un vecteur", colle: "l'ajout d'un vecteur à une famille libre",
      enonce: T`Soit $(x_1,\ldots,x_p)$ une famille libre et $x\in E$. La famille $(x_1,\ldots,x_p,x)$ est libre si et seulement si $x\notin\mathrm{Vect}(x_1,\ldots,x_p)$.`,
      demo: [
        [T`Si $x\in\mathrm{Vect}(x_1,\ldots,x_p)$, que dire de la nouvelle famille ?`, T`$x=\sum\lambda_ix_i$ donne $\sum\lambda_ix_i-x=0_E$, avec un coefficient $-1$ non nul : elle est liée.`, T`Si $x=\sum\lambda_ix_i$, alors $\sum\lambda_ix_i-x=0_E$, avec un coefficient $-1$ non nul : la famille est liée.`],
        [T`Suppose $x\notin\mathrm{Vect}(x_1,\ldots,x_p)$ et $\sum\lambda_ix_i+\lambda x=0_E$. Que vaut $\lambda$ ?`, T`Si $\lambda\neq0$, alors $x=-\frac1\lambda\sum\lambda_ix_i$ serait dans Vect. Donc $\lambda=0$.`, T`Réciproquement, soit $x\notin\mathrm{Vect}(x_1,\ldots,x_p)$ et $\sum\lambda_ix_i+\lambda x=0_E$. Si $\lambda\neq0$, alors $x=-\frac1\lambda\sum\lambda_ix_i$ serait dans Vect. Donc $\lambda=0$.`],
        [T`Et les autres coefficients ?`, T`Il reste $\sum\lambda_ix_i=0_E$, et $(x_1,\ldots,x_p)$ est libre : tous les $\lambda_i$ sont nuls.`]
      ] },
    { type: "thm", titre: "Polynômes de degrés distincts", colle: "la liberté d'une famille de polynômes non nuls de degrés distincts",
      enonce: T`Une famille de polynômes non nuls, de degrés deux à deux distincts, est libre.`,
      demo: [
        [T`Range les polynômes par degrés croissants : $\deg P_1<\cdots<\deg P_n$. Suppose $\sum\lambda_iP_i=0$ avec des $\lambda_i$ non tous nuls. Quel terme regarder ?`, T`Le dernier dont le coefficient n'est pas nul : soit $k$ le plus grand indice tel que $\lambda_k\neq0$.`, T`On range les polynômes par degrés croissants, $\deg P_1<\cdots<\deg P_n$, et on suppose $\sum\lambda_iP_i=0$ avec des $\lambda_i$ non tous nuls. Soit $k$ le plus grand indice tel que $\lambda_k\neq0$.`],
        [T`Quel est le degré de $\lambda_1P_1+\cdots+\lambda_kP_k$ ?`, T`C'est $\deg P_k$, car les autres termes sont de degré strictement inférieur. La somme n'est donc pas nulle : c'est une contradiction.`, T`$\lambda_1P_1+\cdots+\lambda_kP_k$ a pour degré $\deg P_k$, car les autres termes sont de degré strictement inférieur. La somme n'est donc pas nulle : c'est une contradiction.`]
      ] },
    { type: "def", titre: "Base et coordonnées", figure: "basefig",
      texte: T`Une <strong>base</strong> de $E$ est une famille libre et génératrice de $E$.`,
      suite: T`Bases canoniques : $(e_1,\ldots,e_n)$ pour $\mathbb{K}^n$, $(1,X,\ldots,X^n)$ pour $\mathbb{K}_n[X]$, les $E_{i,j}$ pour $\mathcal{M}_{n,p}(\mathbb{K})$. Si $\deg P_k=k$ pour tout $k$, la famille $(P_0,\ldots,P_n)$ est aussi une base de $\mathbb{K}_n[X]$ : on dit qu'elle est <strong>échelonnée en degré</strong>.` },
    { type: "thm", titre: "Une seule écriture", colle: "l'existence et l'unicité des coordonnées dans une base",
      enonce: T`$(e_1,\ldots,e_n)$ est une base de $E$ si et seulement si tout $x\in E$ s'écrit d'une seule façon $x=x_1e_1+\cdots+x_ne_n$. Les nombres $x_1,\ldots,x_n$ sont les <strong>coordonnées</strong> de $x$ dans cette base.`,
      demo: [
        [T`La famille est une base. D'où viennent l'existence et l'unicité ?`, T`L'existence vient de ce qu'elle est génératrice. Si $\sum x_ie_i=\sum y_ie_i$, alors $\sum(x_i-y_i)e_i=0_E$ ; elle est libre, donc $x_i=y_i$ pour tout $i$.`, T`Si la famille est une base, l'écriture existe, car elle est génératrice. Si $\sum x_ie_i=\sum y_ie_i$, alors $\sum(x_i-y_i)e_i=0_E$ ; la famille est libre, donc $x_i=y_i$ pour tout $i$.`],
        [T`Et dans l'autre sens, comment voir que la famille est libre ?`, T`$0_E$ s'écrit $0\cdot e_1+\cdots+0\cdot e_n$. Par unicité, c'est sa seule écriture : la famille est libre. Elle est génératrice, puisque l'écriture existe toujours.`, T`Réciproquement, si l'écriture existe toujours, la famille est génératrice. Et $0_E=0\cdot e_1+\cdots+0\cdot e_n$ est, par unicité, la seule écriture de $0_E$ : la famille est libre.`]
      ] },
    { type: "methode", titre: "Montrer qu'une famille est libre",
      texte: T`On écrit une combinaison linéaire nulle et on montre que ses coefficients sont nuls. Dans $\mathbb{K}^n$, c'est un système. Pour des fonctions, on choisit bien des valeurs de $x$, on dérive, ou on regarde une limite.`,
      exemple: T`Montrer que les fonctions $f_1:x\mapsto1$, $f_2:x\mapsto e^x$ et $f_3:x\mapsto e^{2x}$ forment une famille libre.`,
      etapes: [
        ["Combinaison nulle", T`On suppose que, pour tout réel $x$, $a+be^x+ce^{2x}=0$.`],
        ["Une limite", T`Quand $x\to-\infty$, on obtient $a=0$. On simplifie par $e^x$ : $b+ce^x=0$ pour tout $x$.`],
        ["Et de nouveau", T`Quand $x\to-\infty$, $b=0$. Il reste $ce^x=0$, donc $c=0$ : la famille est libre.`]
      ] },
    { type: "pieges", items: [
      ["Comparer les vecteurs deux par deux", T`$(1,0)$, $(0,1)$ et $(1,1)$ sont deux à deux non colinéaires, et pourtant la famille est liée.`],
      ["Oublier « pour tout $x$ »", T`Une combinaison de fonctions est nulle si elle l'est en <strong>tout</strong> $x$. C'est ce qui permet de choisir les valeurs de $x$.`],
      ["Croire que chaque vecteur est combinaison des autres", T`Dans une famille liée, <strong>au moins un</strong> l'est. Dans $(e_1,2e_1,e_2)$, $e_2$ ne l'est pas.`]
    ] }
  ],
  atoi: T`$(u,v,w)$ est une famille libre. La famille $(u+v,v+w,w+u)$ est-elle libre ? Et $(u-v,v-w,w-u)$ ?`
},
/* ================================================================== 12.4 */
{
  id: "sommes-supplementaires", num: "12.4", titre: "Somme de deux sous-espaces", court: "Supplémentaires", duree: 35,
  accroche: T`Toute fonction est la somme d'une fonction paire et d'une fonction impaire, et d'une seule façon. Ce résultat et bien d'autres disent la même chose : deux sous-espaces sont supplémentaires.`,
  avant: [["Coordonnées de vecteurs", "vecteurs"], ["Fonctions de référence", "reference"]],
  vignette: "sommefig",
  blocs: [
    { type: "def", titre: "Somme de deux sous-espaces",
      texte: T`Soit $F$ et $G$ deux sous-espaces vectoriels de $E$. Leur <strong>somme</strong> est`,
      formule: T`F+G=\{f+g,\ f\in F,\ g\in G\}`,
      suite: T`C'est un sous-espace vectoriel, le plus petit qui contienne $F$ et $G$. Si $F=\mathrm{Vect}(x_1,\ldots,x_p)$ et $G=\mathrm{Vect}(y_1,\ldots,y_q)$, alors $F+G=\mathrm{Vect}(x_1,\ldots,x_p,y_1,\ldots,y_q)$.` },
    { type: "def", titre: "Somme directe, supplémentaires", figure: "sommefig",
      texte: T`La somme $F+G$ est <strong>directe</strong>, et on la note $F\oplus G$, si chacun de ses vecteurs s'écrit d'une seule façon $f+g$ avec $f\in F$ et $g\in G$. $F$ et $G$ sont <strong>supplémentaires</strong> dans $E$ si, de plus, cette somme est $E$ tout entier :`,
      formule: T`E=F\oplus G`,
      suite: T`Autrement dit, tout $x\in E$ s'écrit $x=f+g$, d'une façon et d'une seule.` },
    { type: "thm", titre: "Caractérisation par l'intersection", colle: T`$F+G$ est directe si et seulement si $F\cap G=\{0_E\}$`,
      enonce: T`La somme $F+G$ est directe si et seulement si $F\cap G=\{0_E\}$. Donc $E=F\oplus G$ équivaut à : $E=F+G$ et $F\cap G=\{0_E\}$.`,
      demo: [
        [T`La somme est directe, et $x\in F\cap G$. Écris $x$ de deux façons.`, T`$x=x+0_E=0_E+x$, avec à chaque fois un vecteur de $F$, puis un vecteur de $G$. Par unicité, $x=0_E$.`, T`On suppose la somme directe. Soit $x\in F\cap G$. Alors $x=x+0_E=0_E+x$, avec à chaque fois un vecteur de $F$, puis un vecteur de $G$. Par unicité, $x=0_E$.`],
        [T`Suppose $F\cap G=\{0_E\}$ et $f+g=f'+g'$. Que dire de $f-f'$ ?`, T`$f-f'=g'-g$ est dans $F$ et dans $G$. Il est donc nul : $f=f'$ et $g=g'$.`, T`Réciproquement, on suppose $F\cap G=\{0_E\}$ et $f+g=f'+g'$. Alors $f-f'=g'-g$ est dans $F$ et dans $G$, donc nul : $f=f'$ et $g=g'$.`]
      ] },
    { type: "thm", titre: "Paires et impaires", colle: "toute fonction est somme d'une fonction paire et d'une fonction impaire",
      enonce: T`Dans l'espace des fonctions de $\mathbb{R}$ dans $\mathbb{R}$, le sous-espace $P$ des fonctions paires et le sous-espace $I$ des fonctions impaires sont supplémentaires.`,
      note: T`De même, $\mathcal{M}_n(\mathbb{K})$ est la somme directe des matrices symétriques et des matrices antisymétriques : c'est la même démonstration, avec $A\mapsto A^\top$ à la place de $f(x)\mapsto f(-x)$.`,
      demo: [
        [T`Analyse : si $f=p+i$ avec $p$ paire et $i$ impaire, que vaut $f(-x)$ ?`, T`$f(-x)=p(x)-i(x)$. Avec $f(x)=p(x)+i(x)$, on trouve $p(x)=\frac{f(x)+f(-x)}{2}$ et $i(x)=\frac{f(x)-f(-x)}{2}$ : il y a au plus une solution.`, T`Analyse. Si $f=p+i$ avec $p$ paire et $i$ impaire, alors $f(-x)=p(x)-i(x)$. Avec $f(x)=p(x)+i(x)$, on trouve $p(x)=\frac{f(x)+f(-x)}{2}$ et $i(x)=\frac{f(x)-f(-x)}{2}$ : il y a au plus une solution.`],
        [T`Synthèse : ces deux fonctions conviennent-elles ?`, T`Oui : la première est paire, la seconde est impaire, et leur somme est $f$. L'écriture existe donc aussi.`, T`Synthèse. Ces deux fonctions conviennent : la première est paire, la seconde est impaire, et leur somme est $f$. L'écriture existe donc aussi.`]
      ] },
    { type: "methode", titre: "Raisonner par analyse et synthèse",
      texte: T`On suppose que $x=f+g$ et on cherche ce que valent $f$ et $g$ : c'est l'analyse, elle donne l'unicité. Puis on vérifie que ce candidat convient : c'est la synthèse, elle donne l'existence.`,
      exemple: T`Dans $\mathbb{R}^3$, montrer que $F=\{(x,y,z),\ x+y+z=0\}$ et $G=\mathrm{Vect}\big((1,1,1)\big)$ sont supplémentaires.`,
      etapes: [
        ["Analyse", T`Si $(x,y,z)=f+t(1,1,1)$ avec $f\in F$, on additionne les coordonnées : $x+y+z=3t$. Donc $t=\frac{x+y+z}{3}$, et $f$ est imposé.`],
        ["Synthèse", T`Avec ce $t$, $f=(x-t,y-t,z-t)$ a pour somme de coordonnées $x+y+z-3t=0$ : $f\in F$.`],
        ["Conclusion", T`Tout vecteur s'écrit d'une seule façon : $\mathbb{R}^3=F\oplus G$.`]
      ] },
    { type: "pieges", items: [
      ["Dire « le » supplémentaire", T`Une droite de $\mathbb{R}^2$ a une infinité de supplémentaires : toutes les autres droites vectorielles.`],
      ["Confondre avec le complémentaire", T`Le complémentaire de $F$ ne contient pas $0_E$ : ce n'est jamais un sous-espace. Un vecteur peut très bien n'être ni dans $F$ ni dans $G$.`],
      ["Oublier de vérifier la somme", T`$F\cap G=\{0_E\}$ ne suffit pas : deux droites distinctes de $\mathbb{R}^3$ sont en somme directe, mais leur somme n'est qu'un plan.`]
    ] }
  ],
  atoi: T`Dans $\mathbb{R}[X]$, donne un supplémentaire du sous-espace des polynômes $P$ tels que $P(0)=0$.`
},
/* ================================================================== 12.5 */
{
  id: "dimension", num: "12.5", titre: "Dimension", court: "Dimension", duree: 40,
  accroche: T`Combien de nombres faut-il pour décrire un vecteur ? La réponse ne dépend pas de la base choisie. C'est le théorème le plus important du chapitre.`,
  avant: [["Suites géométriques", "suites-geo"], ["Plans de l'espace", "plans-espace"]],
  vignette: "degresfig",
  blocs: [
    { type: "def", titre: "Espace de dimension finie",
      texte: T`$E$ est <strong>de dimension finie</strong> s'il a une famille génératrice finie. C'est le cas de $\mathbb{K}^n$, de $\mathbb{K}_n[X]$ et de $\mathcal{M}_{n,p}(\mathbb{K})$. Ce n'est pas le cas de $\mathbb{K}[X]$ : dans $\mathrm{Vect}(P_1,\ldots,P_p)$, les degrés sont bornés.` },
    { type: "thm", titre: "Trop de vecteurs", colle: T`dans un espace engendré par $n$ vecteurs, $n+1$ vecteurs forment une famille liée`,
      enonce: T`Si $E$ est engendré par $n$ vecteurs, toute famille de $n+1$ vecteurs de $E$ est liée.`,
      demo: [
        [T`$E=\mathrm{Vect}(g_1,\ldots,g_n)$. Écris chaque $x_j$ avec les $g_i$, puis une combinaison $\sum_j\lambda_jx_j$.`, T`$x_j=\sum_ia_{i,j}g_i$, donc $\sum_{j=1}^{n+1}\lambda_jx_j=\sum_{i=1}^{n}\Big(\sum_{j=1}^{n+1}a_{i,j}\lambda_j\Big)g_i$.`, T`Soit $E=\mathrm{Vect}(g_1,\ldots,g_n)$ et $x_1,\ldots,x_{n+1}\in E$. On écrit $x_j=\sum_ia_{i,j}g_i$. Alors $\sum_{j=1}^{n+1}\lambda_jx_j=\sum_{i=1}^{n}\Big(\sum_{j=1}^{n+1}a_{i,j}\lambda_j\Big)g_i$.`],
        [T`Que suffit-il d'annuler ? Combien cela fait-il d'équations et d'inconnues ?`, T`Il suffit que $\sum_ja_{i,j}\lambda_j=0$ pour chaque $i$ : $n$ équations homogènes, $n+1$ inconnues.`, T`Il suffit que $\sum_ja_{i,j}\lambda_j=0$ pour chaque $i$. C'est un système homogène de $n$ équations à $n+1$ inconnues.`],
        [T`Un tel système a-t-il une solution non nulle ?`, T`Oui : il a au plus $n$ pivots, donc au moins une inconnue libre. On obtient des $\lambda_j$ non tous nuls : la famille est liée.`, T`Il a au plus $n$ pivots, donc au moins une inconnue libre, et une solution non nulle. On obtient des $\lambda_j$ non tous nuls : la famille est liée.`]
      ] },
    { type: "thm", titre: "Base extraite, base incomplète", colle: "le théorème de la base extraite",
      enonce: T`Soit $E\neq\{0_E\}$ un espace de dimension finie.`,
      liste: [T`De toute famille génératrice finie de $E$, on peut extraire une base.`, T`Toute famille libre de $E$ peut être complétée en une base, avec des vecteurs pris dans une famille génératrice donnée.`],
      demo: [
        [T`Pars d'une famille génératrice. Si elle est liée, que peux-tu retirer ?`, T`Un vecteur qui est combinaison des autres : la famille reste génératrice. On recommence tant qu'elle est liée. On s'arrête, car le nombre de vecteurs diminue.`, T`On part d'une famille génératrice finie. Si elle est liée, un de ses vecteurs est combinaison des autres : on le retire, et la famille reste génératrice. On recommence tant qu'elle est liée. On s'arrête, car le nombre de vecteurs diminue.`],
        [T`Qu'obtient-on à la fin ?`, T`Une famille libre et génératrice, donc une base. Elle n'est pas vide, car $E\neq\{0_E\}$.`, T`À la fin, la famille est libre et génératrice : c'est une base. Elle n'est pas vide, car $E\neq\{0_E\}$.`],
        [T`Et pour compléter une famille libre ?`, T`On ajoute, l'un après l'autre, les vecteurs de la famille génératrice qui ne sont pas dans le Vect déjà obtenu : la famille reste libre. À la fin, le Vect contient toute la famille génératrice : c'est $E$.`, T`Pour compléter une famille libre, on ajoute, l'un après l'autre, les vecteurs de la famille génératrice qui ne sont pas dans le Vect déjà obtenu : la famille reste libre. À la fin, le Vect contient toute la famille génératrice : c'est $E$.`]
      ] },
    { type: "thm", titre: "Dimension", colle: "toutes les bases ont le même nombre de vecteurs",
      enonce: T`Toutes les bases de $E$ ont le même nombre de vecteurs : c'est la <strong>dimension</strong> de $E$, notée $\dim E$. Par convention, $\dim\{0_E\}=0$.`,
      demo: [
        [T`Soit $\mathcal{B}$ et $\mathcal{C}$ deux bases, de $n$ et $p$ vecteurs. Que donne le théorème « trop de vecteurs » ?`, T`$\mathcal{B}$ engendre $E$ et $\mathcal{C}$ est libre, donc $p\leqslant n$. En échangeant les rôles, $n\leqslant p$. Donc $n=p$.`, T`Soit $\mathcal{B}$ et $\mathcal{C}$ deux bases, de $n$ et $p$ vecteurs. $\mathcal{B}$ engendre $E$ et $\mathcal{C}$ est libre, donc $p\leqslant n$. En échangeant les rôles, $n\leqslant p$. Donc $n=p$.`]
      ] },
    { type: "def", titre: "Dimensions à connaître", figure: "degresfig",
      texte: T`On compte les vecteurs d'une base :`,
      formule: [T`\dim\mathbb{K}^n=n\qquad\dim\mathbb{K}_n[X]=n+1`, T`\dim\mathcal{M}_{n,p}(\mathbb{K})=np`],
      suite: T`Les solutions de $y'+a(x)y=0$ forment un espace de dimension $1$. Celles de $y''+ay'+by=0$, et les suites telles que $u_{n+2}=au_{n+1}+bu_n$, forment des espaces de dimension $2$.` },
    { type: "thm", titre: "Avec le bon nombre de vecteurs", colle: T`en dimension $n$, une famille libre de $n$ vecteurs est une base`,
      enonce: T`Soit $E$ de dimension $n\geqslant1$, et $\mathcal{F}$ une famille de $n$ vecteurs. $\mathcal{F}$ est une base si elle est libre, <strong>ou</strong> si elle est génératrice. De plus, une famille libre a au plus $n$ vecteurs, et une famille génératrice en a au moins $n$.`,
      demo: [
        [T`$\mathcal{F}$ est libre, avec $n$ vecteurs. On la complète en une base : combien de vecteurs ajoute-t-on ?`, T`Aucun, car une base a $n$ vecteurs. $\mathcal{F}$ est donc déjà une base.`, T`Si $\mathcal{F}$ est libre, on la complète en une base. Une base a $n$ vecteurs : on n'en ajoute aucun, et $\mathcal{F}$ est déjà une base.`],
        [T`Et si elle est génératrice ?`, T`On en extrait une base, qui a $n$ vecteurs : on n'en retire aucun. Les deux inégalités se montrent de la même façon.`, T`Si $\mathcal{F}$ est génératrice, on en extrait une base, qui a $n$ vecteurs : on n'en retire aucun. Les deux inégalités se montrent de la même façon.`]
      ] },
    { type: "pieges", items: [
      [T`$\dim\mathbb{K}_n[X]$`, T`C'est $n+1$, pas $n$ : il ne faut pas oublier les constantes.`],
      ["Parler du nombre de vecteurs d'un espace", T`Une droite de $\mathbb{R}^2$ contient une infinité de vecteurs. C'est une <strong>base</strong> qui en a un seul.`],
      ["Compter sans vérifier", T`$n$ vecteurs en dimension $n$ ne forment pas toujours une base : il reste à montrer qu'ils sont libres.`]
    ] }
  ],
  atoi: T`Quelle est la dimension de l'espace des matrices symétriques de $\mathcal{M}_3(\mathbb{R})$ ? Donne une base.`
},
/* ================================================================== 12.6 */
{
  id: "rang-grassmann", num: "12.6", titre: "Sous-espaces et dimension, rang", court: "Rang, Grassmann", duree: 35,
  accroche: T`Deux plans de l'espace se coupent forcément suivant une droite au moins. Ce n'est pas une question de dessin : c'est un calcul de dimensions, et il marche dans tous les espaces.`,
  avant: [["Plans de l'espace", "plans-espace"], ["Intersection de deux droites", "intersection"]],
  vignette: "grassmannfig",
  blocs: [
    { type: "thm", titre: "Dimension d'un sous-espace", colle: "la dimension d'un sous-espace et le cas d'égalité",
      enonce: T`Soit $E$ de dimension finie et $F$ un sous-espace de $E$. Alors $F$ est de dimension finie, et $\dim F\leqslant\dim E$. De plus, si $\dim F=\dim E$, alors $F=E$.`,
      demo: [
        [T`Quelles sont les tailles possibles d'une famille libre de vecteurs de $F$ ?`, T`Elle est aussi libre dans $E$ : elle a au plus $\dim E$ vecteurs. Si $F\neq\{0_E\}$, on en choisit une, $\mathcal{L}$, qui a le plus de vecteurs possible.`, T`Le cas $F=\{0_E\}$ est évident. Sinon, une famille libre de vecteurs de $F$ est libre dans $E$ : elle a au plus $\dim E$ vecteurs. On en choisit une, $\mathcal{L}$, qui a le plus de vecteurs possible.`],
        [T`Pourquoi $\mathcal{L}$ engendre-t-elle $F$ ?`, T`Si un vecteur $x\in F$ n'était pas dans $\mathrm{Vect}(\mathcal{L})$, on pourrait l'ajouter en gardant une famille libre : elle serait plus grande. Donc $\mathcal{L}$ est une base de $F$, et $\dim F\leqslant\dim E$.`],
        [T`Et si $\dim F=\dim E$ ?`, T`$\mathcal{L}$ est une famille libre de $\dim E$ vecteurs de $E$ : c'est une base de $E$. Donc $F=\mathrm{Vect}(\mathcal{L})=E$.`, T`Si $\dim F=\dim E$, $\mathcal{L}$ est une famille libre de $\dim E$ vecteurs de $E$ : c'est une base de $E$. Donc $F=\mathrm{Vect}(\mathcal{L})=E$.`]
      ] },
    { type: "def", titre: "Rang d'une famille",
      texte: T`Le <strong>rang</strong> d'une famille est la dimension du sous-espace qu'elle engendre :`,
      formule: T`\mathrm{rg}(x_1,\ldots,x_p)=\dim\mathrm{Vect}(x_1,\ldots,x_p)`,
      suite: T`Il est au plus égal à $p$, avec égalité si et seulement si la famille est libre. Il est au plus égal à $\dim E$, avec égalité si et seulement si elle est génératrice de $E$.` },
    { type: "thm", titre: "Formule de Grassmann", colle: "la formule de Grassmann",
      enonce: T`Soit $F$ et $G$ deux sous-espaces de dimension finie. Alors $\dim(F+G)=\dim F+\dim G-\dim(F\cap G)$.`,
      demo: [
        [T`Pars d'une base $(a_1,\ldots,a_r)$ de $F\cap G$. Comment obtenir des bases de $F$ et de $G$ ?`, T`On la complète en une base $(a_1,\ldots,a_r,b_1,\ldots,b_s)$ de $F$, et en une base $(a_1,\ldots,a_r,c_1,\ldots,c_t)$ de $G$.`, T`Soit $(a_1,\ldots,a_r)$ une base de $F\cap G$. On la complète en une base $(a_1,\ldots,a_r,b_1,\ldots,b_s)$ de $F$, et en une base $(a_1,\ldots,a_r,c_1,\ldots,c_t)$ de $G$.`],
        [T`Quelle famille engendre $F+G$ ?`, T`Celle de tous les $a_i$, $b_j$ et $c_k$, qui a $r+s+t$ vecteurs.`, T`La famille de tous les $a_i$, $b_j$ et $c_k$ engendre $F+G$. Elle a $r+s+t$ vecteurs.`],
        [T`Est-elle libre ? Suppose $a+b+c=0_E$, où $a$, $b$ et $c$ sont des combinaisons des $a_i$, des $b_j$ et des $c_k$.`, T`$c=-(a+b)$ est dans $F$ et dans $G$ : c'est une combinaison des $a_i$. Or les $a_i$ et les $c_k$ forment une base de $G$ : les coefficients de $c$ sont nuls. Il reste $a+b=0_E$, et la base de $F$ donne les autres.`, T`Elle est libre : si $a+b+c=0_E$, où $a$, $b$ et $c$ sont des combinaisons des $a_i$, des $b_j$ et des $c_k$, alors $c=-(a+b)$ est dans $F\cap G$, donc combinaison des $a_i$. Les $a_i$ et les $c_k$ forment une base de $G$, donc les coefficients de $c$ sont nuls. Il reste $a+b=0_E$, et la base de $F$ donne les autres.`],
        [T`Compte les dimensions.`, T`$\dim(F+G)=r+s+t=(r+s)+(r+t)-r=\dim F+\dim G-\dim(F\cap G)$.`]
      ] },
    { type: "def", titre: "Un exemple dans l'espace", figure: "grassmannfig",
      texte: T`Dans $\mathbb{R}^3$, deux plans vectoriels ont une intersection de dimension $2+2-\dim(F+G)\geqslant2+2-3=1$ : ils ont toujours une droite en commun.` },
    { type: "thm", titre: "Supplémentaires et dimension", colle: "l'existence d'un supplémentaire en dimension finie",
      enonce: T`Soit $E$ de dimension finie.`,
      liste: [T`Tout sous-espace $F$ de $E$ a au moins un supplémentaire.`, T`$F$ et $G$ sont supplémentaires dans $E$ si et seulement si deux des trois propriétés suivantes sont vraies : $F\cap G=\{0_E\}$, $F+G=E$, $\dim F+\dim G=\dim E$.`],
      note: T`En pratique, on vérifie les dimensions et l'intersection : c'est le plus court.`,
      demo: [
        [T`Comment fabriquer un supplémentaire de $F$ ?`, T`On complète une base $(e_1,\ldots,e_p)$ de $F$ en une base $(e_1,\ldots,e_n)$ de $E$. On prend $G=\mathrm{Vect}(e_{p+1},\ldots,e_n)$ : tout vecteur s'écrit d'une seule façon sur la base, donc d'une seule façon $f+g$.`, T`On complète une base $(e_1,\ldots,e_p)$ de $F$ en une base $(e_1,\ldots,e_n)$ de $E$, et on pose $G=\mathrm{Vect}(e_{p+1},\ldots,e_n)$. Tout vecteur s'écrit d'une seule façon sur la base, donc d'une seule façon $f+g$.`],
        [T`Que donne la formule de Grassmann quand deux des trois propriétés sont vraies ?`, T`$\dim(F+G)+\dim(F\cap G)=\dim F+\dim G$. Si $F\cap G=\{0_E\}$, l'égalité des dimensions équivaut à $\dim(F+G)=\dim E$, donc à $F+G=E$. Si $F+G=E$, elle équivaut à $\dim(F\cap G)=0$.`, T`D'après Grassmann, $\dim(F+G)+\dim(F\cap G)=\dim F+\dim G$. Si $F\cap G=\{0_E\}$, la troisième propriété équivaut à $\dim(F+G)=\dim E$, donc à $F+G=E$. Si $F+G=E$, elle équivaut à $\dim(F\cap G)=0$. Deux propriétés entraînent donc la troisième.`]
      ] },
    { type: "methode", titre: "Calculer un rang",
      texte: T`On écrit les vecteurs en lignes et on applique le pivot : les opérations ne changent pas Vect. Le rang est le nombre de lignes non nulles à la fin.`,
      exemple: T`Rang de la famille $u=(1,2,-1)$, $v=(2,3,1)$, $w=(1,1,2)$.`,
      etapes: [
        ["Première colonne", T`$v'=v-2u=(0,-1,3)$ et $w'=w-u=(0,-1,3)$.`],
        ["Deuxième colonne", T`$w'-v'=(0,0,0)$. Donc $\mathrm{Vect}(u,v,w)=\mathrm{Vect}(u,v')$.`],
        ["Conclure", T`$u$ et $v'$ ne sont pas colinéaires : le rang est $2$. Au passage, $w-u-(v-2u)=0$ donne la relation $w=v-u$.`]
      ] },
    { type: "pieges", items: [
      ["Conclure sans inclusion", T`$\dim F=\dim G$ n'entraîne pas $F=G$. Il faut aussi une inclusion.`],
      ["Additionner les dimensions", T`$\dim(F+G)=\dim F+\dim G$ seulement si la somme est directe.`]
    ] }
  ],
  atoi: T`$F$ et $G$ sont deux sous-espaces de dimension $3$ de $\mathbb{R}^5$. Quelles sont les valeurs possibles de $\dim(F\cap G)$ ?`
},
/* ================================================================== 12.7 */
{
  id: "noyau-image", num: "12.7", titre: "Applications linéaires, noyau, image", court: "Noyau, image", duree: 40,
  accroche: T`Dériver, prendre la partie réelle, projeter, évaluer en $0$, multiplier par une matrice : toutes ces opérations respectent les combinaisons linéaires. Pour les comprendre, deux sous-espaces suffisent.`,
  avant: [["Images et antécédents", "images"], ["Calculer avec des matrices", "matrices"]],
  vignette: "noyaufig",
  blocs: [
    { type: "def", titre: "Application linéaire",
      texte: T`Une application $u:E\to F$ est <strong>linéaire</strong> si, pour tous $x,y\in E$ et tous $\lambda,\mu\in\mathbb{K}$ :`,
      formule: T`u(\lambda x+\mu y)=\lambda u(x)+\mu u(y)`,
      suite: T`En particulier, $u(0_E)=0_F$. $\mathcal{L}(E,F)$ est l'ensemble des applications linéaires de $E$ dans $F$ : c'est un espace vectoriel. Si $F=E$, $u$ est un <strong>endomorphisme</strong> ; si $u$ est bijective, un <strong>isomorphisme</strong> ; les deux à la fois, un <strong>automorphisme</strong>.` },
    { type: "thm", titre: "Composée et réciproque", colle: "la réciproque d'un isomorphisme est linéaire",
      enonce: T`Si $u\in\mathcal{L}(E,F)$ et $v\in\mathcal{L}(F,G)$, alors $v\circ u\in\mathcal{L}(E,G)$. Si $u$ est un isomorphisme de $E$ sur $F$, alors $u^{-1}$ est un isomorphisme de $F$ sur $E$.`,
      demo: [
        [T`Calcule $v(u(\lambda x+\mu y))$.`, T`$v(\lambda u(x)+\mu u(y))=\lambda v(u(x))+\mu v(u(y))$ : $v\circ u$ est linéaire.`, T`$v(u(\lambda x+\mu y))=v(\lambda u(x)+\mu u(y))=\lambda v(u(x))+\mu v(u(y))$ : $v\circ u$ est linéaire.`],
        [T`Soit $a=u(x)$ et $b=u(y)$ dans $F$. Que vaut $u^{-1}(\lambda a+\mu b)$ ?`, T`$\lambda a+\mu b=u(\lambda x+\mu y)$, donc $u^{-1}(\lambda a+\mu b)=\lambda x+\mu y=\lambda u^{-1}(a)+\mu u^{-1}(b)$.`, T`Soit $a=u(x)$ et $b=u(y)$ dans $F$. Alors $\lambda a+\mu b=u(\lambda x+\mu y)$, donc $u^{-1}(\lambda a+\mu b)=\lambda x+\mu y=\lambda u^{-1}(a)+\mu u^{-1}(b)$.`]
      ] },
    { type: "def", titre: "Noyau et image", figure: "noyaufig",
      texte: T`Soit $u\in\mathcal{L}(E,F)$. Son <strong>noyau</strong> et son <strong>image</strong> sont`,
      formule: [T`\mathrm{Ker}\,u=\{x\in E,\ u(x)=0_F\}`, T`\mathrm{Im}\,u=\{u(x),\ x\in E\}`],
      suite: T`$\mathrm{Ker}\,u$ est un sous-espace de $E$ et $\mathrm{Im}\,u$ un sous-espace de $F$. Si $(e_1,\ldots,e_n)$ engendre $E$, alors $\mathrm{Im}\,u=\mathrm{Vect}\big(u(e_1),\ldots,u(e_n)\big)$, car $u\big(\sum x_ie_i\big)=\sum x_iu(e_i)$.` },
    { type: "thm", titre: "Injectivité", colle: T`$u$ est injective si et seulement si $\mathrm{Ker}\,u=\{0_E\}$`,
      enonce: T`$u$ est injective si et seulement si $\mathrm{Ker}\,u=\{0_E\}$. $u$ est surjective si et seulement si $\mathrm{Im}\,u=F$.`,
      demo: [
        [T`$u$ est injective et $u(x)=0_F$. Que dire de $x$ ?`, T`$u(x)=u(0_E)$, donc $x=0_E$ : le noyau est réduit à $\{0_E\}$.`, T`Si $u$ est injective et $u(x)=0_F$, alors $u(x)=u(0_E)$, donc $x=0_E$ : le noyau est réduit à $\{0_E\}$.`],
        [T`Le noyau est réduit à $\{0_E\}$ et $u(x)=u(y)$. Quel vecteur est dans le noyau ?`, T`$u(x-y)=u(x)-u(y)=0_F$, donc $x-y\in\mathrm{Ker}\,u$ et $x=y$.`, T`Réciproquement, si $\mathrm{Ker}\,u=\{0_E\}$ et $u(x)=u(y)$, alors $u(x-y)=u(x)-u(y)=0_F$. Donc $x-y\in\mathrm{Ker}\,u$, et $x=y$.`],
        [T`Et la surjectivité ?`, T`C'est la définition : tout élément de $F$ est une image.`, T`La seconde phrase est la définition de la surjectivité.`]
      ] },
    { type: "thm", titre: T`L'équation $u(x)=a$`, colle: T`la structure de l'ensemble des solutions de $u(x)=a$`,
      enonce: T`Soit $a\in F$. Si $a\notin\mathrm{Im}\,u$, l'équation $u(x)=a$ n'a pas de solution. Sinon, soit $x_0$ une solution : l'ensemble des solutions est $x_0+\mathrm{Ker}\,u=\{x_0+h,\ h\in\mathrm{Ker}\,u\}$.`,
      note: T`« Solution particulière plus solution générale de l'équation homogène » : c'est ce théorème que tu utilises pour les systèmes, pour $y'+a(x)y=b(x)$, pour $y''+ay'+by=f(x)$ et pour les suites $u_{n+1}=au_n+b$.`,
      demo: [
        [T`Avec $u(x_0)=a$, transforme $u(x)=a$.`, T`$u(x)=a$ équivaut à $u(x)=u(x_0)$, donc à $u(x-x_0)=0_F$, donc à $x-x_0\in\mathrm{Ker}\,u$.`, T`Comme $u(x_0)=a$, l'équation $u(x)=a$ équivaut à $u(x)=u(x_0)$, donc à $u(x-x_0)=0_F$, donc à $x-x_0\in\mathrm{Ker}\,u$.`]
      ] },
    { type: "methode", titre: "Déterminer un noyau et une image",
      texte: T`Le noyau : on résout $u(x)=0$. L'image : on calcule les images des vecteurs d'une base, puis on retire ceux qui ne servent à rien.`,
      exemple: T`$u:\mathbb{R}^3\to\mathbb{R}^2$, $u(x,y,z)=(x+y,y+z)$.`,
      etapes: [
        ["Noyau", T`$x=-y$ et $z=-y$ : $\mathrm{Ker}\,u=\mathrm{Vect}\big((-1,1,-1)\big)$. $u$ n'est pas injective.`],
        ["Image", T`$u(e_1)=(1,0)$, $u(e_2)=(1,1)$ et $u(e_3)=(0,1)$. Les images de $e_1$ et $e_3$ suffisent : $\mathrm{Im}\,u=\mathbb{R}^2$. $u$ est surjective.`]
      ] },
    { type: "pieges", items: [
      ["Confondre linéaire et affine", T`$x\mapsto2x+1$ n'est pas linéaire au sens de ce chapitre : elle ne s'annule pas en $0$.`],
      ["Chercher le noyau au mauvais endroit", T`$\mathrm{Ker}\,u\subset E$ et $\mathrm{Im}\,u\subset F$. Si $E\neq F$, leur intersection n'a pas de sens.`],
      ["Diviser par un vecteur", T`$v\circ u=0$ n'entraîne ni $u=0$ ni $v=0$ : cela veut dire $\mathrm{Im}\,u\subset\mathrm{Ker}\,v$.`]
    ] }
  ],
  atoi: T`Soit $D:P\mapsto P'$ sur $\mathbb{R}_n[X]$, puis sur $\mathbb{R}[X]$. Est-elle injective ? surjective ?`
},
/* ================================================================== 12.8 */
{
  id: "theoreme-rang", num: "12.8", titre: "Le théorème du rang", court: "Théorème du rang", duree: 40,
  accroche: T`Une application linéaire ne crée rien. Chaque dimension de l'espace de départ est soit écrasée par le noyau, soit transportée dans l'image. On n'a plus qu'à compter.`,
  avant: [["Calculer avec des matrices", "matrices"], ["Intersection de deux droites", "intersection"]],
  vignette: "rangfig",
  blocs: [
    { type: "thm", titre: "Une base suffit", colle: "une application linéaire est déterminée par les images d'une base",
      enonce: T`Soit $(e_1,\ldots,e_n)$ une base de $E$ et $f_1,\ldots,f_n$ des vecteurs quelconques de $F$. Il existe une unique $u\in\mathcal{L}(E,F)$ telle que $u(e_i)=f_i$ pour tout $i$.`,
      demo: [
        [T`Si $u$ existe, que vaut $u(x)$ pour $x=\sum x_ie_i$ ?`, T`Par linéarité, $u(x)=\sum x_if_i$ : il n'y a pas le choix.`, T`Unicité. Si $u$ existe et $x=\sum x_ie_i$, alors par linéarité $u(x)=\sum x_if_i$ : il n'y a pas le choix.`],
        [T`Cette formule convient-elle ?`, T`Elle définit bien une application, car les coordonnées $x_i$ sont uniques. Elle est linéaire, car les coordonnées de $\lambda x+\mu y$ sont les $\lambda x_i+\mu y_i$. Et $u(e_i)=f_i$.`, T`Existence. Cette formule définit bien une application, car les coordonnées $x_i$ sont uniques. Elle est linéaire, car les coordonnées de $\lambda x+\mu y$ sont les $\lambda x_i+\mu y_i$. Et $u(e_i)=f_i$.`]
      ] },
    { type: "thm", titre: "Ce que dit l'image d'une base", colle: T`$u$ est injective si et seulement si l'image d'une base est libre`,
      enonce: T`Avec les mêmes notations :`,
      liste: [T`$u$ est injective si et seulement si $\big(u(e_1),\ldots,u(e_n)\big)$ est libre ;`, T`$u$ est surjective si et seulement si cette famille engendre $F$ ;`, T`$u$ est un isomorphisme si et seulement si c'est une base de $F$.`],
      note: T`Deux espaces de dimension finie sont donc isomorphes si et seulement s'ils ont la même dimension.`,
      demo: [
        [T`À quoi équivaut $\sum\lambda_iu(e_i)=0_F$ ?`, T`À $u\big(\sum\lambda_ie_i\big)=0_F$, donc à $\sum\lambda_ie_i\in\mathrm{Ker}\,u$.`, T`$\sum\lambda_iu(e_i)=0_F$ équivaut à $u\big(\sum\lambda_ie_i\big)=0_F$, donc à $\sum\lambda_ie_i\in\mathrm{Ker}\,u$.`],
        [T`Quand cela entraîne-t-il que tous les $\lambda_i$ sont nuls ?`, T`Exactement quand $\mathrm{Ker}\,u=\{0_E\}$, car les $e_i$ forment une base. C'est l'injectivité.`, T`Les $e_i$ forment une base : cela entraîne que tous les $\lambda_i$ sont nuls exactement quand $\mathrm{Ker}\,u=\{0_E\}$, c'est-à-dire quand $u$ est injective.`],
        [T`Et la surjectivité ?`, T`$\mathrm{Im}\,u=\mathrm{Vect}\big(u(e_1),\ldots,u(e_n)\big)$ : elle vaut $F$ si et seulement si la famille engendre $F$.`]
      ] },
    { type: "def", titre: "Rang d'une application linéaire", figure: "rangfig",
      texte: T`Le <strong>rang</strong> de $u\in\mathcal{L}(E,F)$ est la dimension de son image, quand elle est finie :`,
      formule: T`\mathrm{rg}\,u=\dim(\mathrm{Im}\,u)`,
      suite: T`C'est le rang de la famille $\big(u(e_1),\ldots,u(e_n)\big)$. On a $\mathrm{rg}(v\circ u)\leqslant\min(\mathrm{rg}\,u,\mathrm{rg}\,v)$, et le rang ne change pas quand on compose par un isomorphisme.` },
    { type: "thm", titre: "Théorème du rang", colle: "le théorème du rang",
      enonce: T`Soit $u\in\mathcal{L}(E,F)$, avec $E$ de dimension finie. Si $S$ est un supplémentaire de $\mathrm{Ker}\,u$ dans $E$, $u$ induit un isomorphisme de $S$ sur $\mathrm{Im}\,u$. Donc $\dim E=\dim(\mathrm{Ker}\,u)+\mathrm{rg}\,u$.`,
      demo: [
        [T`Soit $u_S:S\to\mathrm{Im}\,u$, $x\mapsto u(x)$. Quel est son noyau ?`, T`$S\cap\mathrm{Ker}\,u=\{0_E\}$ : $u_S$ est injective.`, T`Soit $u_S:S\to\mathrm{Im}\,u$, $x\mapsto u(x)$. Son noyau est $S\cap\mathrm{Ker}\,u=\{0_E\}$ : $u_S$ est injective.`],
        [T`Prends $y=u(x)\in\mathrm{Im}\,u$. A-t-il un antécédent dans $S$ ?`, T`On écrit $x=s+k$ avec $s\in S$ et $k\in\mathrm{Ker}\,u$. Alors $y=u(s)+u(k)=u(s)$ : $u_S$ est surjective.`, T`Soit $y=u(x)\in\mathrm{Im}\,u$. On écrit $x=s+k$ avec $s\in S$ et $k\in\mathrm{Ker}\,u$. Alors $y=u(s)+u(k)=u(s)$ : $u_S$ est surjective.`],
        [T`Que donne l'isomorphisme pour les dimensions ?`, T`$\dim S=\dim(\mathrm{Im}\,u)=\mathrm{rg}\,u$, et $\dim S=\dim E-\dim(\mathrm{Ker}\,u)$ car $S$ est un supplémentaire du noyau.`, T`Donc $\dim S=\dim(\mathrm{Im}\,u)=\mathrm{rg}\,u$. Comme $S$ est un supplémentaire du noyau, $\dim S=\dim E-\dim(\mathrm{Ker}\,u)$ : c'est la formule annoncée.`]
      ] },
    { type: "thm", titre: "À dimensions égales", colle: T`si $\dim E=\dim F$, injective, surjective et bijective sont équivalentes`,
      enonce: T`Soit $u\in\mathcal{L}(E,F)$, avec $\dim E=\dim F$ finie. Alors $u$ injective, $u$ surjective et $u$ bijective sont trois propriétés équivalentes.`,
      note: T`Conséquence : si $u$ et $v$ sont des endomorphismes de $E$, de dimension finie, et si $v\circ u=\mathrm{id}_E$, alors $u$ est bijective et $v=u^{-1}$. Par ailleurs, $\dim\mathcal{L}(E,F)=\dim E\times\dim F$.`,
      demo: [
        [T`Traduis « injective » avec les dimensions.`, T`$\dim(\mathrm{Ker}\,u)=0$, donc $\mathrm{rg}\,u=\dim E=\dim F$ d'après le théorème du rang.`, T`$u$ est injective si et seulement si $\dim(\mathrm{Ker}\,u)=0$, donc, d'après le théorème du rang, si et seulement si $\mathrm{rg}\,u=\dim E=\dim F$.`],
        [T`Que dit $\mathrm{rg}\,u=\dim F$ ?`, T`$\mathrm{Im}\,u$ est un sous-espace de $F$ de même dimension que $F$ : c'est $F$. Donc $u$ est surjective, et réciproquement.`, T`$\mathrm{Im}\,u$ est un sous-espace de $F$ : il a la même dimension que $F$ si et seulement s'il est égal à $F$, donc si et seulement si $u$ est surjective.`]
      ] },
    { type: "methode", titre: "Prouver une bijection sans rien calculer",
      texte: T`On vérifie que les dimensions sont égales, puis on montre seulement que le noyau est nul.`,
      exemple: T`Montrer que $u:\mathbb{R}_2[X]\to\mathbb{R}^3$, $P\mapsto\big(P(0),P(1),P(2)\big)$ est un isomorphisme.`,
      etapes: [
        ["Dimensions", T`$u$ est linéaire, et $\dim\mathbb{R}_2[X]=3=\dim\mathbb{R}^3$.`],
        ["Noyau", T`Si $u(P)=0$, $P$ a trois racines distinctes et un degré au plus égal à $2$ : $P=0$.`],
        ["Conclusion", T`$u$ est injective, donc bijective. Pour toutes valeurs $a$, $b$ et $c$, un seul $P\in\mathbb{R}_2[X]$ vérifie $P(0)=a$, $P(1)=b$ et $P(2)=c$.`]
      ] },
    { type: "pieges", items: [
      ["Croire que le noyau et l'image sont supplémentaires", T`Leurs dimensions s'additionnent bien, mais pas eux : pour $u(x,y)=(y,0)$, $\mathrm{Ker}\,u=\mathrm{Im}\,u$.`],
      ["Oublier la dimension finie", T`Sur $\mathbb{R}[X]$, $P\mapsto P'$ est surjective sans être injective.`],
      ["Prendre la mauvaise dimension", T`C'est la dimension de l'espace de <strong>départ</strong> qui se partage, pas celle de l'arrivée.`]
    ] }
  ],
  atoi: T`$u:\mathbb{R}^5\to\mathbb{R}^3$ est linéaire. Quelles sont les valeurs possibles de $\dim(\mathrm{Ker}\,u)$ ?`
},
/* ================================================================== 12.9 */
{
  id: "projecteurs-symetries", num: "12.9", titre: "Projecteurs et symétries", court: "Projecteurs", duree: 35,
  accroche: T`Une projection faite deux fois ne donne rien de plus qu'une seule. Et c'est tout ce qu'il y a à savoir : cette seule propriété permet de les reconnaître toutes.`,
  avant: [["Produit scalaire", "produit-scalaire"], ["Coordonnées de vecteurs", "vecteurs"]],
  vignette: "projfig",
  blocs: [
    { type: "def", titre: "Projection et symétrie", figure: "projfig",
      texte: T`Soit $E=F\oplus G$. Tout $x\in E$ s'écrit d'une seule façon $x=f+g$ avec $f\in F$ et $g\in G$. La <strong>projection</strong> sur $F$ parallèlement à $G$ et la <strong>symétrie</strong> par rapport à $F$ parallèlement à $G$ sont`,
      formule: T`p(x)=f\qquad s(x)=f-g`,
      suite: T`Ce sont des endomorphismes de $E$, et $s=2p-\mathrm{id}_E$. Si $q$ est la projection sur $G$ parallèlement à $F$, alors $p+q=\mathrm{id}_E$ et $p\circ q=q\circ p=0$.` },
    { type: "thm", titre: "Reconnaître une projection", colle: T`$p$ est une projection si et seulement si $p\circ p=p$`,
      enonce: T`Soit $p\in\mathcal{L}(E)$. $p$ est une projection si et seulement si $p\circ p=p$ : on dit alors que $p$ est un <strong>projecteur</strong>. Dans ce cas, $E=\mathrm{Im}\,p\oplus\mathrm{Ker}\,p$, et $p$ est la projection sur $\mathrm{Im}\,p$ parallèlement à $\mathrm{Ker}\,p$.`,
      note: T`De plus, $\mathrm{Im}\,p=\mathrm{Ker}(p-\mathrm{id}_E)$ : l'image est l'ensemble des vecteurs qui ne bougent pas.`,
      demo: [
        [T`Si $p$ est la projection sur $F$ parallèlement à $G$, que vaut $p(p(x))$ ?`, T`$p(x)=f=f+0_E$ avec $f\in F$, donc $p(p(x))=f=p(x)$.`, T`Si $p$ est la projection sur $F$ parallèlement à $G$ et $x=f+g$, alors $p(x)=f=f+0_E$, donc $p(p(x))=f=p(x)$.`],
        [T`Suppose $p\circ p=p$. Écris $x$ avec un vecteur de l'image et un vecteur du noyau.`, T`$x=p(x)+\big(x-p(x)\big)$, et $p\big(x-p(x)\big)=p(x)-p(p(x))=0_E$. Donc $E=\mathrm{Im}\,p+\mathrm{Ker}\,p$.`, T`Réciproquement, on suppose $p\circ p=p$. Tout $x$ s'écrit $x=p(x)+\big(x-p(x)\big)$, et $p\big(x-p(x)\big)=p(x)-p(p(x))=0_E$. Donc $E=\mathrm{Im}\,p+\mathrm{Ker}\,p$.`],
        [T`La somme est-elle directe ?`, T`Soit $y\in\mathrm{Im}\,p\cap\mathrm{Ker}\,p$ : $y=p(x)$ et $p(y)=0_E$. Alors $0_E=p(y)=p(p(x))=p(x)=y$. Et dans $x=p(x)+\big(x-p(x)\big)$, la composante sur $\mathrm{Im}\,p$ est $p(x)$ : $p$ est bien la projection annoncée.`]
      ] },
    { type: "thm", titre: "Reconnaître une symétrie", colle: T`$s$ est une symétrie si et seulement si $s\circ s=\mathrm{id}_E$`,
      enonce: T`Soit $s\in\mathcal{L}(E)$. $s$ est une symétrie si et seulement si $s\circ s=\mathrm{id}_E$. C'est alors la symétrie par rapport à $\mathrm{Ker}(s-\mathrm{id}_E)$ parallèlement à $\mathrm{Ker}(s+\mathrm{id}_E)$.`,
      demo: [
        [T`Pose $p=\frac12(s+\mathrm{id}_E)$. Calcule $p\circ p$.`, T`$p\circ p=\frac14(s\circ s+2s+\mathrm{id}_E)$. On a $p\circ p=p$ si et seulement si $s\circ s+2s+\mathrm{id}_E=2s+2\,\mathrm{id}_E$, donc si et seulement si $s\circ s=\mathrm{id}_E$.`, T`On pose $p=\frac12(s+\mathrm{id}_E)$, c'est-à-dire $s=2p-\mathrm{id}_E$. $s$ est une symétrie si et seulement si $p$ est une projection, donc si et seulement si $p\circ p=p$. Or $p\circ p=\frac14(s\circ s+2s+\mathrm{id}_E)$ : cela équivaut à $s\circ s=\mathrm{id}_E$.`],
        [T`Quels sont les deux sous-espaces ?`, T`$\mathrm{Im}\,p=\mathrm{Ker}(p-\mathrm{id}_E)=\mathrm{Ker}(s-\mathrm{id}_E)$, car $p-\mathrm{id}_E=\frac12(s-\mathrm{id}_E)$. Et $\mathrm{Ker}\,p=\mathrm{Ker}(s+\mathrm{id}_E)$.`]
      ] },
    { type: "def", titre: "Calculer avec des endomorphismes",
      texte: T`On note $u^2=u\circ u$, $u^k$ la composée de $k$ facteurs égaux à $u$, et $u^0=\mathrm{id}_E$. On développe comme avec des matrices carrées : quand $u$ et $v$ commutent, la formule du binôme s'applique à $(u+v)^n$.`,
      suite: T`Les automorphismes de $E$ forment le <strong>groupe linéaire</strong> $\mathrm{GL}(E)$ : si $u$ et $v$ sont bijectifs, $v\circ u$ l'est aussi, et $(v\circ u)^{-1}=u^{-1}\circ v^{-1}$. Les homothéties $\lambda\,\mathrm{id}_E$ commutent avec tous les endomorphismes.` },
    { type: "methode", titre: "Reconnaître et décrire",
      texte: T`On calcule $u\circ u$. Si $u\circ u=u$, on cherche l'image, avec $u(x)=x$, et le noyau, avec $u(x)=0$. Si $u\circ u=\mathrm{id}$, on résout $u(x)=x$, puis $u(x)=-x$.`,
      exemple: T`Que dire de $u:\mathbb{R}^2\to\mathbb{R}^2$, $u(x,y)=(2x-y,2x-y)$ ?`,
      etapes: [
        ["Composer", T`$u(2x-y,2x-y)=(2x-y,2x-y)$ : $u\circ u=u$. C'est un projecteur.`],
        ["L'image", T`$u(x,y)=(x,y)$ équivaut à $x=y$ : $\mathrm{Im}\,u=\mathrm{Vect}\big((1,1)\big)$.`],
        ["Le noyau", T`$u(x,y)=(0,0)$ équivaut à $y=2x$ : $\mathrm{Ker}\,u=\mathrm{Vect}\big((1,2)\big)$. $u$ est la projection sur la première droite parallèlement à la seconde.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la direction", T`Dire « la projection sur $F$ » ne suffit pas : elle dépend de $G$. Au lycée, $G$ était toujours perpendiculaire à $F$.`],
      [T`Conclure de $s^2=\mathrm{id}$ que $s=\pm\mathrm{id}$`, T`$(s-\mathrm{id})\circ(s+\mathrm{id})=0$ n'entraîne pas que l'un des facteurs est nul.`],
      ["Oublier la linéarité", T`Avant de conclure, on vérifie que l'application est linéaire. $x\mapsto|x|$ vérifie $p\circ p=p$ sur $\mathbb{R}$ sans être un projecteur.`]
    ] }
  ],
  atoi: T`$p$ est un projecteur de $E$. Montre que $\mathrm{id}_E+p$ est un automorphisme, et cherche son inverse sous la forme $\mathrm{id}_E+\lambda p$.`
},
/* ================================================================== 12.10 */
{
  id: "hyperplans", num: "12.10", titre: "Formes linéaires et hyperplans", court: "Hyperplans", duree: 35,
  accroche: T`Une équation de droite dans le plan, une équation de plan dans l'espace : c'est la même notion, et elle a un sens dans tout espace vectoriel. Les hyperplans sont au programme de MPSI, de MP2I et de PCSI ; en PTSI, cette fiche est un approfondissement.`,
  avant: [["Plans de l'espace", "plans-espace"], ["Produit scalaire", "produit-scalaire"]],
  vignette: "hyperfig",
  blocs: [
    { type: "def", titre: "Forme linéaire",
      texte: T`Une <strong>forme linéaire</strong> sur $E$ est une application linéaire de $E$ dans $\mathbb{K}$. Si $(e_1,\ldots,e_n)$ est une base de $E$, elle s'écrit`,
      formule: T`\varphi(x)=a_1x_1+\cdots+a_nx_n,\quad a_i=\varphi(e_i)`,
      suite: T`où les $x_i$ sont les coordonnées de $x$. Exemples : $P\mapsto P(0)$, $f\mapsto\int_{0}^{1}f$, $x\mapsto x_i$. Une forme linéaire non nulle est surjective : son image est un sous-espace de $\mathbb{K}$ différent de $\{0\}$, donc $\mathbb{K}$.` },
    { type: "def", titre: "Hyperplan", figure: "hyperfig",
      texte: T`Un <strong>hyperplan</strong> de $E$ est le noyau d'une forme linéaire non nulle. Dans une base, il a donc une équation`,
      formule: T`a_1x_1+\cdots+a_nx_n=0`,
      suite: T`avec des $a_i$ non tous nuls. Les hyperplans de $\mathbb{R}^2$ sont les droites vectorielles, ceux de $\mathbb{R}^3$ les plans vectoriels.` },
    { type: "thm", titre: "Hyperplan et droite", colle: "un hyperplan et une droite non contenue dans cet hyperplan sont supplémentaires",
      enonce: T`Soit $H$ un hyperplan de $E$ et $a\notin H$. Alors $E=H\oplus\mathrm{Vect}(a)$.`,
      demo: [
        [T`$H=\mathrm{Ker}\,\varphi$. Analyse : si $x=h+\lambda a$, que vaut $\varphi(x)$ ?`, T`$\varphi(x)=\lambda\varphi(a)$, et $\varphi(a)\neq0$ : $\lambda=\frac{\varphi(x)}{\varphi(a)}$. Il y a au plus une écriture.`, T`Soit $H=\mathrm{Ker}\,\varphi$. Analyse : si $x=h+\lambda a$ avec $h\in H$, alors $\varphi(x)=\lambda\varphi(a)$. Comme $\varphi(a)\neq0$, $\lambda=\frac{\varphi(x)}{\varphi(a)}$ : il y a au plus une écriture.`],
        [T`Synthèse : avec ce $\lambda$, où se trouve $x-\lambda a$ ?`, T`$\varphi(x-\lambda a)=\varphi(x)-\lambda\varphi(a)=0$ : dans $H$. L'écriture existe.`, T`Synthèse : avec ce $\lambda$, $\varphi(x-\lambda a)=\varphi(x)-\lambda\varphi(a)=0$, donc $x-\lambda a\in H$. L'écriture existe.`]
      ] },
    { type: "thm", titre: "En dimension finie", colle: T`les hyperplans de $E$ sont les sous-espaces de dimension $n-1$`,
      enonce: T`Si $\dim E=n\geqslant1$, les hyperplans de $E$ sont exactement les sous-espaces de dimension $n-1$.`,
      note: T`Deux équations d'un même hyperplan sont proportionnelles. L'intersection de $m$ hyperplans est de dimension au moins $n-m$ : chaque équation fait perdre au plus une dimension.`,
      demo: [
        [T`Quelle est la dimension du noyau d'une forme linéaire non nulle ?`, T`Son rang est $1$, donc $n-1$ d'après le théorème du rang.`, T`Une forme linéaire non nulle est de rang $1$ : d'après le théorème du rang, son noyau est de dimension $n-1$.`],
        [T`Soit $F$ de dimension $n-1$. Trouve une forme linéaire de noyau $F$.`, T`On complète une base $(e_1,\ldots,e_{n-1})$ de $F$ par un vecteur $e_n$. La forme $x\mapsto x_n$, dernière coordonnée dans cette base, a pour noyau $F$.`, T`Réciproquement, soit $F$ de dimension $n-1$. On complète une base $(e_1,\ldots,e_{n-1})$ de $F$ par un vecteur $e_n$. La forme $x\mapsto x_n$, dernière coordonnée dans cette base, n'est pas nulle et a pour noyau $F$.`]
      ] },
    { type: "def", mpsi: true, titre: "Sous-espace affine",
      texte: T`Une partie $W$ de $E$ est un <strong>sous-espace affine</strong> de direction $F$, où $F$ est un sous-espace vectoriel, s'il existe $a\in E$ tel que`,
      formule: T`W=a+F=\{a+f,\ f\in F\}`,
      suite: T`$F$ est unique, et $W=b+F$ pour tout $b\in W$. L'ensemble des solutions de $u(x)=a$ est vide, ou c'est un sous-espace affine de direction $\mathrm{Ker}\,u$.` },
    { type: "thm", mpsi: true, titre: "Intersection de sous-espaces affines", colle: "l'intersection de deux sous-espaces affines",
      enonce: T`L'intersection de deux sous-espaces affines de directions $F$ et $G$ est vide, ou c'est un sous-espace affine de direction $F\cap G$.`,
      demo: [
        [T`On suppose qu'elle contient un point $c$. Comment écrire les deux sous-espaces ?`, T`Ce sont $c+F$ et $c+G$.`, T`On suppose que l'intersection contient un point $c$. Les deux sous-espaces sont alors $c+F$ et $c+G$.`],
        [T`À quelle condition $x$ est-il dans les deux ?`, T`$x-c\in F$ et $x-c\in G$, c'est-à-dire $x-c\in F\cap G$ : l'intersection est $c+(F\cap G)$.`, T`$x$ est dans les deux si et seulement si $x-c\in F$ et $x-c\in G$, c'est-à-dire $x-c\in F\cap G$ : l'intersection est $c+(F\cap G)$.`]
      ] },
    { type: "methode", titre: "Décomposer avec une forme linéaire",
      texte: T`Pour écrire $x=h+\lambda a$ avec $h\in H$, inutile de résoudre un système : on applique $\varphi$.`,
      exemple: T`$H=\{(x,y,z),\ 2x-y+z=0\}$ et $a=(1,1,1)$. Décomposer $v=(3,1,-1)$.`,
      etapes: [
        [T`Appliquer $\varphi$`, T`$\varphi(x,y,z)=2x-y+z$. $\varphi(v)=4$ et $\varphi(a)=2$, donc $\lambda=2$.`],
        ["Le reste", T`$h=v-2a=(1,-1,-3)$, et $\varphi(h)=2+1-3=0$ : c'est vérifié.`]
      ] },
    { type: "pieges", items: [
      ["Oublier « non nulle »", T`Le noyau de la forme nulle est $E$ tout entier, et ce n'est pas un hyperplan.`],
      [T`Compter trop vite les équations`, T`$m$ équations donnent une dimension <strong>au moins</strong> égale à $n-m$. Elle est plus grande si l'une est combinaison des autres.`]
    ] }
  ],
  atoi: T`Dans $\mathcal{M}_n(\mathbb{R})$, quelle est la dimension du sous-espace des matrices dont la somme de tous les coefficients est nulle ?`
}
];
