"use strict";
/* Chapitre 17 : espaces préhilbertiens réels. Même format que js/cours-suites.js.
   Programmes : section presque identique en MPSI, MP2I et PCSI. Absente du programme de PTSI, qui étudie le produit scalaire dans la
   géométrie du plan et de l'espace. Trace de A^T B : MPSI et MP2I. Tous les espaces vectoriels sont réels. */
const COURS_PREHILBERTIENS = [
/* ================================================================== 17.1 */
{
  id: "produit-scalaire", num: "17.1", titre: "Produit scalaire", court: "Produit scalaire", duree: 35,
  accroche: T`Au lycée, le produit scalaire sert à mesurer des longueurs et des angles entre des flèches. Garde ses propriétés, oublie les flèches : tu pourras mesurer l'angle entre deux fonctions.`,
  avant: [["Calculer un produit scalaire", "produit-scalaire"], ["Produit scalaire et plans de l'espace", "plans-espace"]],
  vignette: "pscalfig",
  blocs: [
    { type: "def", titre: "Produit scalaire", figure: "pscalfig",
      texte: T`Soit $E$ un espace vectoriel réel. Un <strong>produit scalaire</strong> sur $E$ est une application $E\times E\to\mathbb{R}$, $(x,y)\mapsto\langle x,y\rangle$, qui est <strong>bilinéaire</strong> (linéaire par rapport à chaque variable), <strong>symétrique</strong> ($\langle x,y\rangle=\langle y,x\rangle$) et <strong>définie positive</strong> :`,
      formule: T`\langle x,x\rangle\geqslant0,\quad\langle x,x\rangle=0\Rightarrow x=0`,
      suite: T`Autres notations : $(x\mid y)$, $x\cdot y$. Un espace muni d'un produit scalaire est dit <strong>préhilbertien</strong> réel. S'il est de dimension finie, il est dit <strong>euclidien</strong>.` },
    { type: "prop", titre: "Exemples à connaître", items: [
      T`<strong>Sur $\mathbb{R}^n$</strong>, le produit scalaire canonique : $\langle x,y\rangle=x_1y_1+\cdots+x_ny_n$, soit $X^\top Y$ avec les colonnes $X$ et $Y$.`,
      T`<strong>Sur les fonctions</strong> continues de $[a\,;\,b]$ dans $\mathbb{R}$, avec $a<b$ : $\langle f,g\rangle=\int_a^bfg$.`,
      T`<strong>Sur $\mathbb{R}[X]$</strong> : $\langle P,Q\rangle=\int_a^bPQ$, avec $a<b$. Il y en a beaucoup d'autres : un même espace possède une infinité de produits scalaires.`
    ] },
    { type: "prop", mpsi: true, titre: "Sur les matrices", items: [
      T`Sur $\mathcal{M}_{n,p}(\mathbb{R})$, $\langle A,B\rangle=\mathrm{tr}(A^\top B)$ est la somme des produits $a_{i,j}b_{i,j}$ : c'est le produit scalaire canonique, sur un tableau au lieu d'une liste.`
    ] },
    { type: "thm", titre: "Le produit scalaire des fonctions", colle: T`$(f,g)\mapsto\int_a^bfg$ est un produit scalaire sur l'espace des fonctions continues de $[a\,;\,b]$ dans $\mathbb{R}$`,
      enonce: T`Soit $a<b$. Sur l'espace des fonctions <strong>continues</strong> de $[a\,;\,b]$ dans $\mathbb{R}$, $\langle f,g\rangle=\int_a^bfg$ est un produit scalaire.`,
      demo: [
        [T`Quelles propriétés sont immédiates ?`, T`La symétrie, car $fg=gf$, et la linéarité par rapport à $f$, par linéarité de l'intégrale. La linéarité par rapport à $g$ s'en déduit par symétrie.`, T`$fg=gf$ : l'application est symétrique. Elle est linéaire par rapport à $f$, par linéarité de l'intégrale, donc aussi par rapport à $g$, par symétrie.`],
        [T`Quel est le signe de $\langle f,f\rangle$ ?`, T`$\int_a^bf^2\geqslant0$, car $f^2\geqslant0$ et $a<b$.`, T`$\langle f,f\rangle=\int_a^bf^2\geqslant0$, car $f^2\geqslant0$ et $a<b$.`],
        [T`Si $\int_a^bf^2=0$, que peut-on dire de $f$ ? Quelle hypothèse sert ici ?`, T`$f^2$ est continue, positive et d'intégrale nulle : elle est nulle (fiche 14.3). Donc $f=0$.`, T`Si $\langle f,f\rangle=0$, $f^2$ est continue, positive et d'intégrale nulle sur $[a\,;\,b]$ : elle est nulle. Donc $f=0$.`]
      ] },
    { type: "methode", titre: "Reconnaître un produit scalaire",
      texte: T`On vérifie la symétrie, puis la linéarité par rapport à une seule variable. Reste le point délicat : écrire $\langle u,u\rangle$ comme une somme de carrés, puis chercher quand elle est nulle.`,
      exemple: T`Sur $\mathbb{R}^2$, soit $\varphi(u,u')=xx'+xy'+yx'+2yy'$, avec $u=(x,y)$ et $u'=(x',y')$. Est-ce un produit scalaire ?`,
      etapes: [
        ["Symétrie, linéarité", T`Échanger $u$ et $u'$ ne change pas l'expression. À $u'$ fixé, elle est de la forme $\alpha x+\beta y$ : linéaire en $u$.`],
        ["Positivité", T`$\varphi(u,u)=x^2+2xy+2y^2=(x+y)^2+y^2\geqslant0$.`],
        ["Définie", T`Si cette somme est nulle, $y=0$ et $x+y=0$, donc $u=(0,0)$. C'est un produit scalaire.`]
      ] },
    { type: "pieges", items: [
      ["Oublier « définie »", T`Sur les fonctions continues de $[0\,;\,1]$ dans $\mathbb{R}$, $(f,g)\mapsto f(0)g(0)$ est bilinéaire, symétrique et positive. Mais $\langle f,f\rangle=0$ pour $f(t)=t$ : ce n'est pas un produit scalaire.`],
      ["Confondre bilinéaire et linéaire", T`$\langle2x,2y\rangle=4\langle x,y\rangle$ : le facteur sort une fois par variable.`],
      ["Chercher le « vrai » produit scalaire", T`Deux vecteurs peuvent être orthogonaux pour un produit scalaire et pas pour un autre. On précise toujours lequel on utilise.`]
    ] }
  ],
  atoi: T`On pose $\langle P,Q\rangle=P(0)Q(0)+P(1)Q(1)+P(2)Q(2)$. Est-ce un produit scalaire sur $\mathbb{R}_2[X]$ ? Et sur $\mathbb{R}_3[X]$ ?`
},
/* ================================================================== 17.2 */
{
  id: "cauchy-schwarz", num: "17.2", titre: "Norme et inégalité de Cauchy-Schwarz", court: "Cauchy-Schwarz", duree: 45,
  accroche: T`Un produit scalaire donne une longueur à chaque vecteur, même si ce vecteur est une fonction. Une inégalité, sans doute la plus utile de toute l'année, garantit que cette longueur se comporte comme tu l'attends.`,
  avant: [["Calculer un produit scalaire", "produit-scalaire"], ["Milieu, distance et parallélogramme", "milieu-distance"]],
  vignette: "csfig",
  blocs: [
    { type: "def", titre: "Norme, distance", figure: "csfig",
      texte: T`Soit $E$ un espace préhilbertien réel. La <strong>norme</strong> associée au produit scalaire et la <strong>distance</strong> de $x$ à $y$ sont`,
      formule: [T`\|x\|=\sqrt{\langle x,x\rangle}`, T`d(x,y)=\|x-y\|`],
      suite: T`$\|x\|=0$ si et seulement si $x=0$, et $\|\lambda x\|=|\lambda|\,\|x\|$. Un vecteur de norme $1$ est dit <strong>unitaire</strong>. Si $x\neq0$, $\frac{x}{\|x\|}$ est unitaire.` },
    { type: "prop", titre: "Développer une norme", items: [
      T`$\|x+y\|^2=\|x\|^2+2\langle x,y\rangle+\|y\|^2$, comme $(a+b)^2$.`,
      T`<strong>Polarisation.</strong> $\langle x,y\rangle=\frac12\big(\|x+y\|^2-\|x\|^2-\|y\|^2\big)$ : la norme permet de retrouver le produit scalaire.`,
      T`$\langle x+y,x-y\rangle=\|x\|^2-\|y\|^2$. Et $\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2$ : c'est l'identité du parallélogramme.`
    ] },
    { type: "thm", titre: "Inégalité de Cauchy-Schwarz", colle: "l'inégalité de Cauchy-Schwarz et son cas d'égalité",
      enonce: T`Pour tous $x$ et $y$ de $E$, $|\langle x,y\rangle|\leqslant\|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont colinéaires.`,
      demo: [
        [T`Le cas $x=0$ est immédiat. Si $x\neq0$, développe $\|tx+y\|^2$ pour $t\in\mathbb{R}$.`, T`$\|x\|^2t^2+2\langle x,y\rangle t+\|y\|^2$ : un trinôme en $t$, toujours positif.`, T`Si $x=0$, les deux membres sont nuls et $x$, $y$ sont colinéaires. Si $x\neq0$, pour tout réel $t$, $\|tx+y\|^2=\|x\|^2t^2+2\langle x,y\rangle t+\|y\|^2\geqslant0$.`],
        [T`Que dire de son discriminant ?`, T`Il est négatif ou nul : $4\langle x,y\rangle^2-4\|x\|^2\|y\|^2\leqslant0$. On prend la racine carrée.`, T`Ce trinôme garde un signe constant : son discriminant $4\langle x,y\rangle^2-4\|x\|^2\|y\|^2$ est négatif ou nul. En prenant la racine carrée, on obtient l'inégalité.`],
        [T`Quand y a-t-il égalité ?`, T`Quand le trinôme a une racine $t_0$ : $\|t_0\,x+y\|=0$, donc $y=-t_0\,x$. Réciproquement, si $y=\lambda x$, les deux membres valent $|\lambda|\,\|x\|^2$.`, T`S'il y a égalité, le discriminant est nul : le trinôme a une racine $t_0$, donc $\|t_0\,x+y\|=0$ et $y=-t_0\,x$. Réciproquement, si $y=\lambda x$, les deux membres valent $|\lambda|\,\|x\|^2$.`]
      ] },
    { type: "thm", titre: "Inégalité triangulaire", colle: "l'inégalité triangulaire et son cas d'égalité",
      enonce: T`$\|x+y\|\leqslant\|x\|+\|y\|$, avec égalité si et seulement si $x=0$ ou $y=\lambda x$ avec $\lambda\geqslant0$.`,
      demo: [
        [T`Compare les carrés des deux membres.`, T`$\|x+y\|^2=\|x\|^2+2\langle x,y\rangle+\|y\|^2$, et Cauchy-Schwarz donne $\langle x,y\rangle\leqslant\|x\|\,\|y\|$. Le carré est donc au plus $(\|x\|+\|y\|)^2$.`, T`$\|x+y\|^2=\|x\|^2+2\langle x,y\rangle+\|y\|^2$ $\leqslant\|x\|^2+2\|x\|\,\|y\|+\|y\|^2=(\|x\|+\|y\|)^2$, d'après l'inégalité de Cauchy-Schwarz. Les deux normes sont positives : on conclut.`],
        [T`Quand y a-t-il égalité ?`, T`Quand $\langle x,y\rangle=\|x\|\,\|y\|$. Les vecteurs sont colinéaires : si $x\neq0$, $y=\lambda x$, et $\lambda\|x\|^2=|\lambda|\,\|x\|^2$ donne $\lambda\geqslant0$.`, T`Il y a égalité si et seulement si $\langle x,y\rangle=\|x\|\,\|y\|$. C'est vrai si $x=0$. Si $x\neq0$, cela impose $y=\lambda x$, et l'égalité s'écrit $\lambda\|x\|^2=|\lambda|\,\|x\|^2$, soit $\lambda\geqslant0$.`]
      ] },
    { type: "prop", titre: "Formes à connaître", items: [
      T`<strong>Sommes.</strong> $\Big(\sum_{i=1}^{n}x_iy_i\Big)^2\leqslant\Big(\sum_{i=1}^{n}x_i^2\Big)\Big(\sum_{i=1}^{n}y_i^2\Big)$.`,
      T`<strong>Intégrales.</strong> Pour $f$ et $g$ continues, $\Big(\int_a^bfg\Big)^2\leqslant\Big(\int_a^bf^2\Big)\Big(\int_a^bg^2\Big)$.`,
      T`<strong>Angle.</strong> Si $x$ et $y$ ne sont pas nuls, $\frac{\langle x,y\rangle}{\|x\|\,\|y\|}$ est compris entre $-1$ et $1$ : c'est le cosinus de l'angle de $x$ et $y$.`
    ] },
    { type: "methode", titre: "Majorer avec Cauchy-Schwarz",
      texte: T`Tout l'art est de choisir le produit scalaire et les deux vecteurs. Le vecteur $(1,1,\ldots,1)$ et la fonction constante $1$ servent très souvent.`,
      exemple: T`Montrer que $(x_1+\cdots+x_n)^2\leqslant n\,(x_1^2+\cdots+x_n^2)$. Quand y a-t-il égalité ?`,
      etapes: [
        ["Choisir", T`Dans $\mathbb{R}^n$ canonique, $x=(x_1,\ldots,x_n)$ et $u=(1,\ldots,1)$ : $\langle x,u\rangle=x_1+\cdots+x_n$.`],
        ["Appliquer", T`$\langle x,u\rangle^2\leqslant\|x\|^2\|u\|^2$, et $\|u\|^2=n$.`],
        ["Égalité", T`Si et seulement si $x$ est colinéaire à $u$ : tous les $x_i$ sont égaux.`]
      ] },
    { type: "pieges", items: [
      ["Additionner les normes", T`$\|x+y\|$ n'est presque jamais égal à $\|x\|+\|y\|$. Et $\|x+y\|^2$ contient un double produit.`],
      ["Oublier la valeur absolue", T`$\|-3x\|=3\|x\|$. Une norme n'est jamais négative.`],
      ["Confondre les deux cas d'égalité", T`Avec $y=-x\neq0$, il y a égalité dans Cauchy-Schwarz, mais pas dans l'inégalité triangulaire : $\|x+y\|=0$.`]
    ] }
  ],
  atoi: T`Soit $a$, $b$, $c$ trois réels strictement positifs. Montre que $(a+b+c)\Big(\frac1a+\frac1b+\frac1c\Big)\geqslant9$. Quand y a-t-il égalité ?`
},
/* ================================================================== 17.3 */
{
  id: "orthogonalite", num: "17.3", titre: "Orthogonalité", court: "Orthogonalité", duree: 40,
  accroche: T`Deux fonctions peuvent se croiser à angle droit. Pas sur leur graphique : dans l'espace des fonctions. Pythagore y reste vrai, et l'orthogonalité remplace beaucoup de calculs.`,
  avant: [["Vecteur normal et équation de droite", "vecteur-normal"], ["Calculer une intégrale", "integrales"]],
  vignette: "orthofig",
  blocs: [
    { type: "def", titre: "Vecteurs orthogonaux", figure: "orthofig",
      texte: T`$x$ et $y$ sont <strong>orthogonaux</strong> si $\langle x,y\rangle=0$. Une famille est <strong>orthogonale</strong> si ses vecteurs sont deux à deux orthogonaux, et <strong>orthonormée</strong> si, de plus, ils sont unitaires.`,
      suite: T`On écrit $x\perp y$. Pour une famille orthonormée, $\langle e_i,e_j\rangle$ vaut $1$ si $i=j$, et $0$ sinon.` },
    { type: "def", titre: "Orthogonal d'une partie",
      texte: T`Soit $A$ une partie de $E$. Son <strong>orthogonal</strong> $A^\perp$ est l'ensemble des vecteurs orthogonaux à tous les vecteurs de $A$ :`,
      formule: T`A^\perp=\{x\in E,\ \forall a\in A,\ \langle x,a\rangle=0\}`,
      suite: T`Deux sous-espaces $F$ et $G$ sont orthogonaux si tout vecteur de $F$ est orthogonal à tout vecteur de $G$, c'est-à-dire $F\subset G^\perp$.` },
    { type: "thm", titre: T`$A^\perp$ est un sous-espace`, colle: "l'orthogonal d'une partie est un sous-espace vectoriel, le même que celui du sous-espace engendré",
      enonce: T`$A^\perp$ est un sous-espace vectoriel de $E$, et $A^\perp=\mathrm{Vect}(A)^\perp$. Si $F$ est un sous-espace, $F\cap F^\perp=\{0\}$.`,
      demo: [
        [T`Vérifie les trois points d'un sous-espace.`, T`$0\in A^\perp$. Si $x$, $y$ sont dans $A^\perp$ et $a\in A$, $\langle\lambda x+\mu y,a\rangle=\lambda\langle x,a\rangle+\mu\langle y,a\rangle=0$.`, T`$0\in A^\perp$. Si $x$, $y$ sont dans $A^\perp$, alors pour tout $a\in A$, $\langle\lambda x+\mu y,a\rangle=\lambda\langle x,a\rangle+\mu\langle y,a\rangle=0$. Donc $A^\perp$ est un sous-espace.`],
        [T`Si $x$ est orthogonal à $a$ et à $b$, que dire de $\langle x,\lambda a+\mu b\rangle$ ?`, T`Il est nul : $x$ est orthogonal à toutes les combinaisons d'éléments de $A$. L'autre inclusion est évidente, car $A\subset\mathrm{Vect}(A)$.`, T`Si $x\in A^\perp$, $x$ est orthogonal à toute combinaison linéaire d'éléments de $A$, par linéarité : $x\in\mathrm{Vect}(A)^\perp$. L'autre inclusion vient de $A\subset\mathrm{Vect}(A)$.`],
        [T`Soit $x\in F\cap F^\perp$. Avec quel vecteur de $F$ faire le produit scalaire ?`, T`Avec lui-même : $\langle x,x\rangle=0$, donc $x=0$.`, T`Soit $x\in F\cap F^\perp$ : $x$ est orthogonal à lui-même, donc $\langle x,x\rangle=0$ et $x=0$.`]
      ] },
    { type: "thm", titre: "Théorème de Pythagore", colle: "le théorème de Pythagore pour deux vecteurs, puis pour une famille orthogonale",
      enonce: T`$x\perp y$ si et seulement si $\|x+y\|^2=\|x\|^2+\|y\|^2$. Si $(x_1,\ldots,x_n)$ est une famille orthogonale, $\|x_1+\cdots+x_n\|^2=\|x_1\|^2+\cdots+\|x_n\|^2$.`,
      demo: [
        [T`Développe $\|x+y\|^2$.`, T`$\|x\|^2+2\langle x,y\rangle+\|y\|^2$ : l'égalité a lieu si et seulement si $\langle x,y\rangle=0$.`, T`$\|x+y\|^2=\|x\|^2+2\langle x,y\rangle+\|y\|^2$ : l'égalité a lieu si et seulement si $\langle x,y\rangle=0$.`],
        [T`Avec $n$ vecteurs, quels termes restent quand on développe ?`, T`$\sum_{i,j}\langle x_i,x_j\rangle$ : si $i\neq j$, le terme est nul. Il reste les $\|x_i\|^2$.`, T`Par bilinéarité, $\|x_1+\cdots+x_n\|^2$ est la somme des $\langle x_i,x_j\rangle$ pour tous $i$ et $j$. Si $i\neq j$, le terme est nul. Il reste la somme des $\|x_i\|^2$.`]
      ] },
    { type: "thm", titre: "Orthogonale, donc libre", colle: "une famille orthogonale de vecteurs non nuls est libre",
      enonce: T`Une famille orthogonale de vecteurs <strong>non nuls</strong> est libre.`,
      demo: [
        [T`Pars de $\lambda_1x_1+\cdots+\lambda_nx_n=0$. Comment isoler $\lambda_k$ ?`, T`On fait le produit scalaire avec $x_k$ : tous les autres termes disparaissent, et $\lambda_k\|x_k\|^2=0$.`, T`Soit $\lambda_1x_1+\cdots+\lambda_nx_n=0$. Pour tout $k$, on fait le produit scalaire avec $x_k$. Les autres termes sont nuls, et il reste $\lambda_k\|x_k\|^2=0$.`],
        [T`Conclus.`, T`$x_k\neq0$, donc $\lambda_k=0$ pour tout $k$.`, T`Comme $x_k\neq0$, on a $\lambda_k=0$, pour tout $k$ : la famille est libre.`]
      ] },
    { type: "methode", titre: T`Trouver $F^\perp$`,
      texte: T`Il suffit d'écrire l'orthogonalité avec une famille génératrice de $F$ : chaque vecteur donne une équation.`,
      exemple: T`Dans $\mathbb{R}^3$ canonique, $F=\mathrm{Vect}\big((1,1,0),(0,1,1)\big)$. Trouver $F^\perp$.`,
      etapes: [
        ["Écrire les équations", T`$(x,y,z)\in F^\perp$ si et seulement si $x+y=0$ et $y+z=0$.`],
        ["Résoudre", T`$x=-y$ et $z=-y$ : $F^\perp=\mathrm{Vect}\big((1,-1,1)\big)$.`],
        ["Contrôler", T`$(1,-1,1)$ est bien orthogonal aux deux vecteurs de départ.`]
      ] },
    { type: "pieges", items: [
      ["Oublier « non nuls »", T`Le vecteur nul est orthogonal à tous les autres, et il rend toute famille liée.`],
      ["Confondre orthogonal et complémentaire", T`$F^\perp$ n'est pas l'ensemble des vecteurs qui ne sont pas dans $F$. Dans le plan, l'orthogonal d'une droite est une seule droite.`],
      ["Croire deux murs orthogonaux", T`Deux murs d'une pièce sont perpendiculaires, mais leurs plans vectoriels ne sont pas orthogonaux : ils ont en commun une droite, dont les vecteurs ne sont pas orthogonaux à eux-mêmes.`]
    ] }
  ],
  atoi: T`Trouve trois vecteurs $x$, $y$, $z$ de $\mathbb{R}^2$ tels que $\|x+y+z\|^2=\|x\|^2+\|y\|^2+\|z\|^2$, alors que la famille $(x,y,z)$ n'est pas orthogonale. Que faut-il en conclure ?`
},
/* ================================================================== 17.4 */
{
  id: "gram-schmidt", num: "17.4", titre: "Orthonormaliser avec Gram-Schmidt", court: "Gram-Schmidt", duree: 45,
  accroche: T`Une base penchée rend tous les calculs pénibles. Il existe une recette pour la redresser, un vecteur après l'autre, sans changer les sous-espaces qu'elle engendre.`,
  avant: [["Calculer un produit scalaire", "produit-scalaire"], ["Calculer une intégrale", "integrales"]],
  vignette: "gsfig",
  blocs: [
    { type: "def", titre: "Redresser un vecteur", figure: "gsfig",
      texte: T`Soit $a\neq0$ et $x\in E$. Le vecteur`,
      formule: T`g=x-\frac{\langle x,a\rangle}{\|a\|^2}\,a`,
      suite: T`est orthogonal à $a$, car $\langle g,a\rangle=\langle x,a\rangle-\frac{\langle x,a\rangle}{\|a\|^2}\|a\|^2=0$. On a retiré de $x$ sa part dirigée selon $a$. Et $\mathrm{Vect}(a,g)=\mathrm{Vect}(a,x)$.` },
    { type: "thm", titre: "Algorithme de Gram-Schmidt", colle: "l'algorithme d'orthonormalisation de Gram-Schmidt",
      enonce: T`Soit $(e_1,\ldots,e_n)$ une famille libre. Il existe une famille orthonormée $(f_1,\ldots,f_n)$ telle que $\mathrm{Vect}(f_1,\ldots,f_k)=\mathrm{Vect}(e_1,\ldots,e_k)$ pour tout $k$.`,
      note: T`On l'obtient en posant $f_1=\frac{e_1}{\|e_1\|}$, puis, pour chaque $k$, $g_k=e_k-\sum_{i<k}\langle e_k,f_i\rangle f_i$ et $f_k=\frac{g_k}{\|g_k\|}$.`,
      demo: [
        [T`Récurrence. $(f_1,\ldots,f_{k-1})$ est construite. $g_k$ est-il orthogonal à $f_j$, pour $j<k$ ?`, T`$\langle g_k,f_j\rangle=\langle e_k,f_j\rangle-\langle e_k,f_j\rangle\|f_j\|^2=0$ : dans la somme, seul le terme $i=j$ n'est pas nul.`, T`On raisonne par récurrence. Pour $k=1$, $e_1\neq0$ et $f_1=\frac{e_1}{\|e_1\|}$ convient. Supposons $(f_1,\ldots,f_{k-1})$ construite. Pour $j<k$, $\langle g_k,f_j\rangle=\langle e_k,f_j\rangle-\langle e_k,f_j\rangle=0$, car $(f_1,\ldots,f_{k-1})$ est orthonormée.`],
        [T`Pourquoi peut-on diviser par $\|g_k\|$ ?`, T`Si $g_k=0$, alors $e_k\in\mathrm{Vect}(f_1,\ldots,f_{k-1})=\mathrm{Vect}(e_1,\ldots,e_{k-1})$ : impossible, la famille est libre.`, T`Si $g_k$ était nul, $e_k$ serait dans $\mathrm{Vect}(f_1,\ldots,f_{k-1})=\mathrm{Vect}(e_1,\ldots,e_{k-1})$, ce qui est impossible car la famille est libre. On peut poser $f_k=\frac{g_k}{\|g_k\|}$.`],
        [T`Et le sous-espace engendré ?`, T`$f_k$ est combinaison de $e_k$ et des $f_i$, et inversement $e_k$ est combinaison de $f_k$ et des $f_i$ : les deux familles engendrent le même sous-espace.`, T`$f_k$ est combinaison de $e_k$ et de $f_1,\ldots,f_{k-1}$, et $e_k$ est combinaison de $f_1,\ldots,f_k$. Donc $\mathrm{Vect}(f_1,\ldots,f_k)=\mathrm{Vect}(e_1,\ldots,e_k)$.`]
      ] },
    { type: "prop", titre: "Pour calculer sans racines", items: [
      T`On construit d'abord une famille seulement orthogonale : $g_1=e_1$, puis $g_k=e_k-\sum_{i<k}\frac{\langle e_k,g_i\rangle}{\|g_i\|^2}\,g_i$. On divise par les normes à la fin.`,
      T`On peut remplacer $g_k$ par un vecteur colinéaire plus simple, avant de continuer.`,
      T`La famille obtenue dépend de l'ordre des vecteurs. Si l'on impose $\langle e_k,f_k\rangle>0$ pour tout $k$, elle est unique.`
    ] },
    { type: "methode", titre: "Dérouler l'algorithme",
      texte: T`Un vecteur à la fois. À chaque étape, on contrôle l'orthogonalité avec tous les précédents : c'est immédiat, et cela évite de propager une erreur.`,
      exemple: T`Dans $\mathbb{R}^3$ canonique, orthonormaliser $e_1=(1,1,0)$, $e_2=(1,0,1)$, $e_3=(0,1,1)$.`,
      etapes: [
        [T`$g_1$ et $g_2$`, T`$g_1=(1,1,0)$. $\langle e_2,g_1\rangle=1$ et $\|g_1\|^2=2$ : $e_2-\frac12g_1=\big(\frac12,-\frac12,1\big)$. On garde $g_2=(1,-1,2)$.`],
        [T`$g_3$`, T`$\langle e_3,g_1\rangle=1$, $\langle e_3,g_2\rangle=1$ et $\|g_2\|^2=6$ : $e_3-\frac12g_1-\frac16g_2=\big(-\frac23,\frac23,\frac23\big)$. On garde $g_3=(-1,1,1)$.`],
        ["Normer", T`$f_1=\frac{1}{\sqrt2}(1,1,0)$, $f_2=\frac{1}{\sqrt6}(1,-1,2)$, $f_3=\frac{1}{\sqrt3}(-1,1,1)$.`]
      ] },
    { type: "pieges", items: [
      [T`Projeter sur les $e_i$`, T`Dans la somme figurent les vecteurs déjà redressés, $f_i$ ou $g_i$, pas les vecteurs de départ. Sinon, le résultat n'est pas orthogonal aux précédents.`],
      [T`Oublier $\|g_i\|^2$`, T`La formule sans dénominateur suppose que les vecteurs sont unitaires. Avec les $g_i$, il faut diviser par le <strong>carré</strong> de la norme.`],
      ["Changer l'ordre en route", T`En partant de $e_2$, on obtient une autre famille. Les deux sont correctes, mais elles n'engendrent pas les mêmes sous-espaces intermédiaires.`]
    ] }
  ],
  atoi: T`On munit $\mathbb{R}_2[X]$ du produit scalaire $\langle P,Q\rangle=\int_{-1}^{1}PQ$. Applique l'algorithme à $(1,X,X^2)$ pour obtenir une famille orthogonale. Quelles sont les racines du troisième polynôme ?`
},
/* ================================================================== 17.5 */
{
  id: "bases-orthonormees", num: "17.5", titre: "Bases orthonormées", court: "Bases orthonormées", duree: 35,
  accroche: T`Dans une base quelconque, trouver des coordonnées demande de résoudre un système. Dans une base orthonormée, chaque coordonnée se lit seule, avec un produit scalaire.`,
  avant: [["Coordonnées de vecteurs", "vecteurs"], ["Calculer un produit scalaire", "produit-scalaire"]],
  vignette: "bonfig",
  blocs: [
    { type: "def", titre: "Base orthonormée", figure: "bonfig",
      texte: T`Une <strong>base orthonormée</strong> d'un espace euclidien $E$ est une base qui est une famille orthonormée. Si $\dim E=n$, toute famille orthonormée de $n$ vecteurs en est une.`,
      suite: T`En effet, ses vecteurs sont orthogonaux et non nuls : la famille est libre, et elle a $n$ éléments. La base canonique de $\mathbb{R}^n$ est orthonormée pour le produit scalaire canonique.` },
    { type: "thm", titre: "Il en existe toujours", colle: "l'existence de bases orthonormées et le théorème de la base orthonormée incomplète",
      enonce: T`Tout espace euclidien possède une base orthonormée. Toute famille orthonormée d'un espace euclidien se complète en une base orthonormée.`,
      demo: [
        [T`On part d'une base quelconque. Quel outil la redresse ?`, T`L'algorithme de Gram-Schmidt : il donne une famille orthonormée de $n$ vecteurs, donc une base orthonormée.`, T`On applique l'algorithme de Gram-Schmidt à une base de $E$. On obtient une famille orthonormée de $n=\dim E$ vecteurs : c'est une base orthonormée.`],
        [T`Soit $(f_1,\ldots,f_p)$ orthonormée. Que faire avant d'appliquer l'algorithme ?`, T`Elle est libre : on la complète en une base $(f_1,\ldots,f_p,e_{p+1},\ldots,e_n)$. L'algorithme ne change pas les $p$ premiers vecteurs, déjà orthonormés.`, T`Une famille orthonormée $(f_1,\ldots,f_p)$ est libre. On la complète en une base $(f_1,\ldots,f_p,e_{p+1},\ldots,e_n)$ de $E$, et on applique l'algorithme. Il ne modifie pas les $p$ premiers vecteurs, déjà orthonormés : on obtient la base cherchée.`]
      ] },
    { type: "thm", titre: "Calculer dans une base orthonormée", colle: "l'expression des coordonnées, du produit scalaire et de la norme dans une base orthonormée",
      enonce: T`Soit $(e_1,\ldots,e_n)$ une base <strong>orthonormée</strong> de $E$. Pour $x=\sum_ix_ie_i$ et $y=\sum_iy_ie_i$ :`,
      liste: [T`$x_i=\langle x,e_i\rangle$, donc $x=\sum_i\langle x,e_i\rangle\,e_i$ ;`, T`$\langle x,y\rangle=\sum_ix_iy_i$ ;`, T`$\|x\|^2=\sum_ix_i^2$.`],
      demo: [
        [T`Calcule $\langle x,e_k\rangle$ en remplaçant $x$.`, T`$\sum_ix_i\langle e_i,e_k\rangle=x_k$, car seul le terme $i=k$ n'est pas nul, et $\|e_k\|=1$.`, T`$\langle x,e_k\rangle=\sum_ix_i\langle e_i,e_k\rangle=x_k$, car seul le terme $i=k$ n'est pas nul, et $\|e_k\|=1$.`],
        [T`Développe $\langle x,y\rangle$ de la même façon.`, T`$\sum_iy_i\langle x,e_i\rangle=\sum_ix_iy_i$. Avec $y=x$, on obtient la norme.`, T`$\langle x,y\rangle=\sum_iy_i\langle x,e_i\rangle=\sum_ix_iy_i$. Avec $y=x$, on obtient $\|x\|^2=\sum_ix_i^2$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Avec les colonnes de coordonnées, $\langle x,y\rangle=X^\top Y$ : dans une base orthonormée, tout espace euclidien se calcule comme $\mathbb{R}^n$ canonique.`,
      T`<strong>Base seulement orthogonale.</strong> La coordonnée de $x$ sur $g_i$ est $\frac{\langle x,g_i\rangle}{\|g_i\|^2}$.`,
      T`Une base peut être orthonormée pour un produit scalaire et pas pour un autre. Pour $\langle P,Q\rangle=\int_0^1PQ$, la base $(1,X,X^2)$ de $\mathbb{R}_2[X]$ n'est même pas orthogonale.`
    ] },
    { type: "methode", titre: "Lire des coordonnées sans système",
      texte: T`On vérifie d'abord que la base est orthogonale. Ensuite, chaque coordonnée se calcule indépendamment des autres.`,
      exemple: T`$g_1=(1,1,1)$, $g_2=(1,-1,0)$, $g_3=(1,1,-2)$. Coordonnées de $x=(3,1,2)$ dans cette base ?`,
      etapes: [
        ["Vérifier", T`Les trois produits scalaires sont nuls. Trois vecteurs non nuls orthogonaux de $\mathbb{R}^3$ forment une base.`],
        ["Calculer", T`$\frac{\langle x,g_1\rangle}{\|g_1\|^2}=\frac63=2$, $\frac{\langle x,g_2\rangle}{\|g_2\|^2}=\frac22=1$, $\frac{\langle x,g_3\rangle}{\|g_3\|^2}=\frac06=0$.`],
        ["Contrôler", T`$2g_1+g_2=(3,1,2)$.`]
      ] },
    { type: "pieges", items: [
      ["Utiliser ces formules dans une base quelconque", T`Dans $\mathbb{R}^2$, avec $e_1=(1,0)$ et $e_2=(1,1)$, le vecteur $e_2$ a pour coordonnées $(0,1)$. Mais $\langle e_2,e_1\rangle=1$.`],
      ["Oublier de diviser", T`Si la base est orthogonale sans être orthonormée, on divise par $\|g_i\|^2$.`],
      ["Oublier une vérification", T`$n$ vecteurs orthogonaux ne forment une base que s'ils sont tous non nuls et si $n=\dim E$.`]
    ] }
  ],
  atoi: T`Soit $(e_1,\ldots,e_n)$ une base orthonormée de $E$ et $\varphi$ une forme linéaire sur $E$. Trouve un vecteur $a$ tel que $\varphi(x)=\langle a,x\rangle$ pour tout $x$. Est-il unique ?`
},
/* ================================================================== 17.6 */
{
  id: "supplementaire-orthogonal", num: "17.6", titre: "Supplémentaire orthogonal", court: "Supplémentaire orthogonal", duree: 35,
  accroche: T`Un sous-espace a une infinité de supplémentaires. Un seul lui est perpendiculaire. C'est lui qui relie les équations d'un plan et son vecteur normal.`,
  avant: [["Vecteur normal et équation de droite", "vecteur-normal"], ["Produit scalaire et plans de l'espace", "plans-espace"]],
  vignette: "perpfig",
  blocs: [
    { type: "thm", titre: "Supplémentaire orthogonal", colle: T`si $F$ est un sous-espace de dimension finie, $F$ et $F^\perp$ sont supplémentaires`,
      enonce: T`Soit $F$ un sous-espace de $E$ de <strong>dimension finie</strong>. Alors $E=F\oplus F^\perp$. On dit que $F^\perp$ est le <strong>supplémentaire orthogonal</strong> de $F$.`,
      demo: [
        [T`Pourquoi la somme est-elle directe ?`, T`$F\cap F^\perp=\{0\}$ : un vecteur de l'intersection est orthogonal à lui-même.`, T`Un vecteur de $F\cap F^\perp$ est orthogonal à lui-même, donc nul : la somme est directe.`],
        [T`Soit $(f_1,\ldots,f_p)$ une base orthonormée de $F$. Quel vecteur de $F$ retirer à $x$ ?`, T`$y=\sum_i\langle x,f_i\rangle f_i$, comme dans l'algorithme de Gram-Schmidt.`, T`$F$ est de dimension finie : il a une base orthonormée $(f_1,\ldots,f_p)$. Soit $x\in E$ et $y=\sum_i\langle x,f_i\rangle f_i\in F$.`],
        [T`Où se trouve $x-y$ ?`, T`$\langle x-y,f_j\rangle=\langle x,f_j\rangle-\langle x,f_j\rangle=0$ pour tout $j$ : dans $F^\perp$. Donc $x=y+(x-y)$ convient.`, T`Pour tout $j$, $\langle x-y,f_j\rangle=\langle x,f_j\rangle-\langle x,f_j\rangle=0$, donc $x-y\in F^\perp$. Ainsi $x=y+(x-y)\in F+F^\perp$.`]
      ] },
    { type: "thm", titre: "Dimension de l'orthogonal", colle: T`la dimension de $F^\perp$ et l'égalité $(F^\perp)^\perp=F$ dans un espace euclidien`,
      enonce: T`Si $E$ est euclidien, $\dim F^\perp=\dim E-\dim F$ et $(F^\perp)^\perp=F$.`,
      demo: [
        [T`Que donne $E=F\oplus F^\perp$ sur les dimensions ?`, T`$\dim E=\dim F+\dim F^\perp$.`, T`$E=F\oplus F^\perp$, donc $\dim E=\dim F+\dim F^\perp$.`],
        [T`Compare $F$ et $(F^\perp)^\perp$.`, T`$F\subset(F^\perp)^\perp$ : un vecteur de $F$ est orthogonal à tous ceux de $F^\perp$. Les dimensions sont égales, donc les deux sous-espaces aussi.`, T`Un vecteur de $F$ est orthogonal à tous ceux de $F^\perp$, donc $F\subset(F^\perp)^\perp$. Et $\dim(F^\perp)^\perp=\dim E-(\dim E-\dim F)=\dim F$ : les deux sous-espaces sont égaux.`]
      ] },
    { type: "def", titre: "Vecteur normal à un hyperplan", figure: "perpfig",
      texte: T`Si $E$ est euclidien et si $H$ est un hyperplan, $H^\perp$ est une droite. Tout vecteur non nul de cette droite est un <strong>vecteur normal</strong> à $H$ :`,
      formule: T`H=\mathrm{Vect}(a)^\perp=\{x\in E,\ \langle x,a\rangle=0\}`,
      suite: T`Dans une base <strong>orthonormée</strong>, l'hyperplan d'équation $a_1x_1+\cdots+a_nx_n=0$ a pour vecteur normal $(a_1,\ldots,a_n)$. Les coefficients de l'équation sont les coordonnées d'un vecteur normal.` },
    { type: "prop", titre: "Orthogonal et inclusions", items: [
      T`Si $F\subset G$, alors $G^\perp\subset F^\perp$ : plus il y a de conditions, moins il y a de vecteurs.`,
      T`$\{0\}^\perp=E$ et $E^\perp=\{0\}$.`,
      T`En dimension infinie, $F^\perp$ n'est pas toujours un supplémentaire de $F$ : l'hypothèse « $F$ de dimension finie » est indispensable.`
    ] },
    { type: "methode", titre: "Passer d'une base à une équation",
      texte: T`Pour un plan de $\mathbb{R}^3$ donné par deux vecteurs, on cherche un vecteur orthogonal aux deux. Ses coordonnées sont les coefficients de l'équation.`,
      exemple: T`Donner une équation de $F=\mathrm{Vect}\big((1,1,1),(1,2,3)\big)$ dans $\mathbb{R}^3$ canonique.`,
      etapes: [
        [T`Chercher $F^\perp$`, T`$\alpha+\beta+\gamma=0$ et $\alpha+2\beta+3\gamma=0$ : par différence, $\beta=-2\gamma$, puis $\alpha=\gamma$.`],
        ["Vecteur normal", T`$F^\perp=\mathrm{Vect}\big((1,-2,1)\big)$, de dimension $3-2=1$.`],
        [T`Revenir à $F$`, T`$F=(F^\perp)^\perp$ : une équation de $F$ est $x-2y+z=0$.`]
      ] },
    { type: "pieges", items: [
      ["Dire « le » supplémentaire", T`$F$ a une infinité de supplémentaires dès que $F$ n'est ni $\{0\}$ ni $E$. Seul le supplémentaire <strong>orthogonal</strong> est unique.`],
      ["Lire un vecteur normal dans une base quelconque", T`Les coefficients de l'équation ne donnent un vecteur normal que dans une base orthonormée pour le produit scalaire choisi.`],
      ["Chercher « le » vecteur normal", T`Il est défini à un facteur près : $(1,-2,1)$ et $(-2,4,-2)$ conviennent tous les deux.`]
    ] }
  ],
  atoi: T`$F$ et $G$ sont deux sous-espaces de $E$. Montre que $(F+G)^\perp=F^\perp\cap G^\perp$. Si $E$ est euclidien, déduis-en que $(F\cap G)^\perp=F^\perp+G^\perp$.`
},
/* ================================================================== 17.7 */
{
  id: "projection-orthogonale", num: "17.7", titre: "Projection orthogonale", court: "Projection", duree: 45,
  accroche: T`L'ombre d'un objet sur le sol, quand le soleil est à la verticale : voilà une projection orthogonale. En dimension quelconque, on la calcule avec quelques produits scalaires.`,
  avant: [["Vecteur normal et équation de droite", "vecteur-normal"], ["Produit scalaire et plans de l'espace", "plans-espace"]],
  vignette: "projorthofig",
  blocs: [
    { type: "def", titre: "Projection orthogonale", figure: "projorthofig",
      texte: T`Soit $F$ un sous-espace de dimension finie. La <strong>projection orthogonale</strong> sur $F$ est la projection $p_F$ sur $F$ parallèlement à $F^\perp$. Le <strong>projeté</strong> $p_F(x)$ est donc le seul vecteur $y$ tel que`,
      formule: T`y\in F\quad\text{et}\quad x-y\in F^\perp`,
      suite: T`$p_F$ est linéaire, $p_F\circ p_F=p_F$, son image est $F$ et son noyau $F^\perp$. Si $E$ est euclidien, $p_F+p_{F^\perp}=\mathrm{id}_E$.` },
    { type: "thm", titre: "Avec une base orthonormée", colle: "l'expression du projeté orthogonal dans une base orthonormée du sous-espace",
      enonce: T`Si $(f_1,\ldots,f_p)$ est une base <strong>orthonormée</strong> de $F$, alors $p_F(x)=\sum_{i=1}^{p}\langle x,f_i\rangle f_i$.`,
      note: T`Avec une base seulement orthogonale $(g_1,\ldots,g_p)$ : $p_F(x)=\sum_i\frac{\langle x,g_i\rangle}{\|g_i\|^2}\,g_i$.`,
      demo: [
        [T`Soit $y$ cette somme. Quelles sont les deux conditions à vérifier ?`, T`$y\in F$, ce qui est évident, et $x-y\in F^\perp$.`, T`Soit $y=\sum_i\langle x,f_i\rangle f_i$. On a $y\in F$. Il reste à montrer que $x-y\in F^\perp$.`],
        [T`Avec quels vecteurs suffit-il de tester l'orthogonalité ?`, T`Avec les $f_j$, qui engendrent $F$ : $\langle x-y,f_j\rangle=\langle x,f_j\rangle-\langle x,f_j\rangle=0$.`, T`Il suffit de le vérifier avec les $f_j$, qui engendrent $F$ : $\langle x-y,f_j\rangle=\langle x,f_j\rangle-\langle x,f_j\rangle\|f_j\|^2=0$. Donc $y=p_F(x)$.`]
      ] },
    { type: "prop", titre: "Droites et hyperplans", items: [
      T`<strong>Sur une droite.</strong> Si $a\neq0$ et $D=\mathrm{Vect}(a)$, $p_D(x)=\frac{\langle x,a\rangle}{\|a\|^2}\,a$.`,
      T`<strong>Sur un hyperplan.</strong> Si $E$ est euclidien et $H=\mathrm{Vect}(a)^\perp$, on retire la part normale : $p_H(x)=x-\frac{\langle x,a\rangle}{\|a\|^2}\,a$.`,
      T`$\|p_F(x)\|\leqslant\|x\|$, avec égalité si et seulement si $x\in F$ : une ombre à la verticale n'est jamais plus longue que l'objet.`
    ] },
    { type: "methode", titre: "Projeter sans orthonormaliser",
      texte: T`Avec une base quelconque $(u,v)$ de $F$, on écrit $p_F(x)=\lambda u+\mu v$, et on traduit que $x-\lambda u-\mu v$ est orthogonal à $u$ et à $v$. Si $F$ est un hyperplan, passer par le vecteur normal est plus rapide.`,
      exemple: T`Dans $\mathbb{R}^3$ canonique, projeter $x=(2,1,2)$ sur $F=\mathrm{Vect}(u,v)$, avec $u=(1,1,0)$ et $v=(0,1,1)$.`,
      etapes: [
        ["Écrire le système", T`$\langle x,u\rangle=3$, $\langle x,v\rangle=3$, $\langle u,v\rangle=1$ et $\|u\|^2=\|v\|^2=2$ : $2\lambda+\mu=3$ et $\lambda+2\mu=3$.`],
        ["Résoudre", T`$\lambda=\mu=1$ : $p_F(x)=u+v=(1,2,1)$.`],
        ["Autre voie", T`$a=(1,-1,1)$ est normal à $F$, $\langle x,a\rangle=3$ et $\|a\|^2=3$ : $p_F(x)=x-a=(1,2,1)$.`]
      ] },
    { type: "pieges", items: [
      ["Appliquer la formule à une base penchée", T`Dans l'exemple, $\frac{\langle x,u\rangle}{\|u\|^2}u+\frac{\langle x,v\rangle}{\|v\|^2}v=\frac32(1,2,1)$ : c'est faux, car $u$ et $v$ ne sont pas orthogonaux.`],
      [T`Confondre $\|a\|$ et $\|a\|^2$`, T`Projeter $a$ sur $\mathrm{Vect}(a)$ doit donner $a$ : ce test montre qu'il faut diviser par le carré.`],
      ["Se tromper de morceau", T`Sur l'hyperplan $\mathrm{Vect}(a)^\perp$, on <strong>retire</strong> la part selon $a$. La part seule est le projeté sur la droite.`]
    ] }
  ],
  atoi: T`Dans $\mathbb{R}^3$ canonique, $a=(1,2,2)$. Écris la matrice $M$ de la projection orthogonale sur $\mathrm{Vect}(a)$ dans la base canonique. Vérifie que $M$ est symétrique et que $M^2=M$. Quelle est la matrice de la projection sur le plan $\mathrm{Vect}(a)^\perp$ ?`
},
/* ================================================================== 17.8 */
{
  id: "meilleure-approximation", num: "17.8", titre: "Distance et meilleure approximation", court: "Distance", duree: 45,
  accroche: T`Quelle droite passe le mieux au milieu d'un nuage de points ? Quel polynôme de degré $2$ ressemble le plus à une fonction ? Une même réponse : projeter.`,
  avant: [["Milieu, distance et parallélogramme", "milieu-distance"], ["Calculer une intégrale", "integrales"]],
  vignette: "distfig",
  blocs: [
    { type: "def", titre: "Distance à un sous-espace", figure: "distfig",
      texte: T`Soit $F$ un sous-espace de $E$ et $x\in E$. La <strong>distance</strong> de $x$ à $F$ est`,
      formule: T`d(x,F)=\inf_{y\in F}\|x-y\|`,
      suite: T`C'est la borne inférieure d'un ensemble de réels positifs. Chercher un $y\in F$ qui l'atteint, c'est chercher la meilleure approximation de $x$ par un élément de $F$.` },
    { type: "thm", titre: "Le projeté est le plus proche", colle: T`le projeté orthogonal est l'unique élément de $F$ qui réalise la distance de $x$ à $F$`,
      enonce: T`Si $F$ est de dimension finie, $p_F(x)$ est l'<strong>unique</strong> élément de $F$ qui réalise la distance : $d(x,F)=\|x-p_F(x)\|$. De plus, $d(x,F)^2=\|x\|^2-\|p_F(x)\|^2$.`,
      demo: [
        [T`Soit $y\in F$. Décompose $x-y$ en faisant intervenir $p=p_F(x)$.`, T`$x-y=(x-p)+(p-y)$, avec $x-p\in F^\perp$ et $p-y\in F$.`, T`Soit $p=p_F(x)$ et $y\in F$. Alors $x-y=(x-p)+(p-y)$, avec $x-p\in F^\perp$ et $p-y\in F$.`],
        [T`Quel théorème s'applique ?`, T`Pythagore : $\|x-y\|^2=\|x-p\|^2+\|p-y\|^2\geqslant\|x-p\|^2$.`, T`D'après le théorème de Pythagore, $\|x-y\|^2=\|x-p\|^2+\|p-y\|^2\geqslant\|x-p\|^2$.`],
        [T`Quand y a-t-il égalité ? Et avec $y=0$ ?`, T`Seulement si $y=p$. Avec $y=0$ : $\|x\|^2=\|x-p\|^2+\|p\|^2$.`, T`Il y a égalité si et seulement si $y=p$ : le minimum est atteint, en $p$ seulement. Avec $y=0$, on obtient $\|x\|^2=\|x-p\|^2+\|p\|^2$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Distance à un hyperplan.</strong> Si $E$ est euclidien et $H=\mathrm{Vect}(a)^\perp$, avec $a\neq0$ : $d(x,H)=\frac{|\langle x,a\rangle|}{\|a\|}$.`,
      T`<strong>Avec une base orthonormée</strong> $(f_1,\ldots,f_p)$ de $F$ : $d(x,F)^2=\|x\|^2-\sum_i\langle x,f_i\rangle^2$.`,
      T`En conséquence, $\sum_i\langle x,f_i\rangle^2\leqslant\|x\|^2$ pour toute famille orthonormée.`
    ] },
    { type: "methode", titre: "Minimiser une intégrale ou une somme",
      texte: T`On reconnaît le carré d'une distance : on nomme l'espace, le produit scalaire, le vecteur $x$ et le sous-espace $F$. Puis on projette.`,
      exemple: T`Calculer le minimum de $\int_0^1(t^2-at-b)^2\,\mathrm{d}t$ quand $a$ et $b$ décrivent $\mathbb{R}$.`,
      etapes: [
        ["Reconnaître", T`Dans $\mathbb{R}_2[X]$ avec $\langle P,Q\rangle=\int_0^1PQ$, c'est $d(X^2,F)^2$, où $F=\mathrm{Vect}(1,X)$.`],
        ["Écrire l'orthogonalité", T`$X^2-aX-b$ est orthogonal à $1$ et à $X$ : $\frac13-\frac a2-b=0$ et $\frac14-\frac a3-\frac b2=0$. Donc $a=1$ et $b=-\frac16$.`],
        ["Calculer", T`Avec $R=X^2-X+\frac16$, orthogonal à $F$ : $\|R\|^2=\langle R,X^2\rangle=\frac15-\frac14+\frac1{18}=\frac{1}{180}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier un carré", T`L'intégrale à minimiser est $d(x,F)^2$. La distance est sa racine carrée.`],
      ["Dériver par réflexe", T`Avec deux paramètres, étudier une fonction de deux variables est plus long, et il faut encore prouver que le point trouvé est un minimum. La projection donne tout d'un coup.`],
      ["Oublier l'hypothèse sur la dimension", T`Si $F$ n'est pas de dimension finie, la distance existe toujours, mais il se peut qu'aucun élément de $F$ ne la réalise.`]
    ] }
  ],
  atoi: T`On a mesuré $n$ points $(x_i,y_i)$, avec des $x_i$ non tous égaux. On cherche la droite $y=ax+b$ qui rend minimale la somme des $(y_i-ax_i-b)^2$. Traduis ce problème par une projection dans $\mathbb{R}^n$. Montre que la meilleure droite passe par le point moyen du nuage.`
}
];
