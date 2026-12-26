"use strict";
/* Fiches de cours du chapitre 13 : matrices d'applications linéaires, changements de base, déterminants. Format décrit en tête de cours-suites.js.
   Réservés à MPSI et MP2I : matrices équivalentes à J_r, trace, Vandermonde, comatrice, groupe symétrique. En PCSI et PTSI, la comatrice est
   hors programme, ainsi que les démonstrations du produit (PTSI) et de la transposée. */
const COURS_DETERMINANTS = [
/* ================================================================== 13.1 */
{
  id: "matrice-application", num: "13.1", titre: "Matrice d'une application linéaire", court: "Matrice de u", duree: 40,
  accroche: T`Une application linéaire est connue dès que l'on connaît les images d'une base. Ces images ont des coordonnées. On les range dans un tableau, et tout calcul sur les applications devient un calcul sur les matrices.`,
  avant: [["Calculer avec des matrices", "matrices"], ["Coordonnées de vecteurs", "vecteurs"]],
  vignette: "matappfig",
  blocs: [
    { type: "def", titre: "Matrice d'un vecteur, d'une famille",
      texte: T`Soit $\mathcal{B}=(e_1,\ldots,e_n)$ une base de $E$. La matrice de $x=x_1e_1+\cdots+x_ne_n$ dans $\mathcal{B}$ est la colonne de ses coordonnées. La matrice d'une famille $(v_1,\ldots,v_p)$ dans $\mathcal{B}$ a pour colonnes les coordonnées de $v_1$, …, $v_p$ :`,
      formule: T`\mathrm{Mat}_{\mathcal{B}}(x)=\begin{pmatrix}x_1\\ \vdots\\ x_n\end{pmatrix}` },
    { type: "def", titre: "Matrice d'une application linéaire", figure: "matappfig",
      texte: T`Soit $u\in\mathcal{L}(E,F)$, $\mathcal{B}=(e_1,\ldots,e_p)$ une base de $E$ et $\mathcal{C}$ une base de $F$, de $n$ vecteurs. La <strong>matrice de $u$</strong> dans les bases $\mathcal{B}$ et $\mathcal{C}$ est celle de la famille $\big(u(e_1),\ldots,u(e_p)\big)$ dans $\mathcal{C}$ :`,
      formule: T`\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)\in\mathcal{M}_{n,p}(\mathbb{K})`,
      suite: T`La colonne $j$ contient les coordonnées de $u(e_j)$. Si $E=F$ et $\mathcal{B}=\mathcal{C}$, on note $\mathrm{Mat}_{\mathcal{B}}(u)$ : c'est une matrice carrée.` },
    { type: "thm", titre: "Image d'un vecteur", colle: T`si $y=u(x)$, alors $Y=AX$`,
      enonce: T`Soit $A=\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)$, $X$ la matrice de $x$ dans $\mathcal{B}$ et $Y$ celle de $u(x)$ dans $\mathcal{C}$. Alors $Y=AX$.`,
      demo: [
        [T`Écris $u(x)$ avec les images des vecteurs de la base.`, T`$u(x)=x_1u(e_1)+\cdots+x_pu(e_p)$.`, T`Par linéarité, $u(x)=x_1u(e_1)+\cdots+x_pu(e_p)$.`],
        [T`Passe aux coordonnées dans $\mathcal{C}$. Que reconnais-tu ?`, T`$Y=x_1C_1+\cdots+x_pC_p$, où $C_j$ est la colonne $j$ de $A$ : c'est le produit $AX$.`, T`On passe aux coordonnées dans $\mathcal{C}$ : $Y=x_1C_1+\cdots+x_pC_p$, où $C_j$ est la colonne $j$ de $A$. C'est le produit $AX$.`]
      ] },
    { type: "thm", titre: "Composer, c'est multiplier", colle: T`la matrice de $v\circ u$ est le produit des matrices`,
      enonce: T`Les bases étant choisies :`,
      liste: [T`$u\mapsto\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)$ est un isomorphisme de $\mathcal{L}(E,F)$ sur $\mathcal{M}_{n,p}(\mathbb{K})$, donc $\dim\mathcal{L}(E,F)=\dim E\times\dim F$ ;`, T`la matrice de $v\circ u$ est le produit $BA$ de la matrice $B$ de $v$ par la matrice $A$ de $u$ ;`, T`$u$ est un isomorphisme si et seulement si $A$ est inversible, et $A^{-1}$ est alors la matrice de $u^{-1}$.`],
      demo: [
        [T`Pourquoi l'application du premier point est-elle bijective ?`, T`Une application linéaire est déterminée par les images d'une base, que l'on peut choisir librement : à chaque matrice correspond un $u$ et un seul. Elle est linéaire, car les coordonnées de $(\lambda u+\mu v)(e_j)$ sont la combinaison des colonnes.`, T`Une application linéaire est déterminée par les images d'une base, que l'on peut choisir librement : à chaque matrice correspond un $u$ et un seul. L'application est linéaire, car les coordonnées de $(\lambda u+\mu v)(e_j)$ sont la combinaison des colonnes.`],
        [T`Quelle est la colonne $j$ de la matrice de $v\circ u$ ?`, T`Les coordonnées de $v(u(e_j))$, donc $BC_j$, où $C_j$ est la colonne $j$ de $A$. C'est la colonne $j$ de $BA$.`, T`La colonne $j$ de la matrice de $v\circ u$ contient les coordonnées de $v(u(e_j))$ : c'est $BC_j$, où $C_j$ est la colonne $j$ de $A$. C'est donc la colonne $j$ de $BA$.`],
        [T`Et pour la réciproque ?`, T`Si $u$ est un isomorphisme, $u^{-1}\circ u=\mathrm{id}_E$ et $u\circ u^{-1}=\mathrm{id}_F$ donnent $A'A=I_p$ et $AA'=I_n$, où $A'$ est la matrice de $u^{-1}$. Dans l'autre sens, l'application de matrice $A^{-1}$ est la réciproque de $u$.`]
      ] },
    { type: "methode", titre: "Écrire la matrice de u",
      texte: T`On calcule $u(e_j)$, on l'écrit dans la base d'arrivée, et on remplit la colonne $j$. Une colonne par vecteur de la base de départ.`,
      exemple: T`Matrice de $u:P\mapsto XP'+P$ dans la base $(1,X,X^2)$ de $\mathbb{R}_2[X]$.`,
      etapes: [
        ["Les images", T`$u(1)=1$, $u(X)=X+X=2X$ et $u(X^2)=2X^2+X^2=3X^2$.`],
        ["Les colonnes", T`Dans la base $(1,X,X^2)$, leurs coordonnées sont $(1,0,0)$, $(0,2,0)$ et $(0,0,3)$.`],
        ["La matrice", T`$\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}$. Elle est inversible, donc $u$ est un automorphisme.`]
      ] },
    { type: "pieges", items: [
      ["Ranger les images en lignes", T`Les coordonnées de $u(e_1)$ forment la première <strong>colonne</strong>.`],
      ["Parler de « la » matrice de u", T`Elle dépend des bases. Le même endomorphisme a une infinité de matrices.`],
      ["Oublier d'écrire dans la base d'arrivée", T`Dans la base $(f_1,f_2)$, la première colonne contient les coordonnées de $u(f_1)$ sur $f_1$ et $f_2$, pas sur la base canonique.`]
    ] }
  ],
  atoi: T`Quelle est la matrice, dans la base canonique de $\mathbb{R}^2$, de la rotation vectorielle d'angle $\theta$ ? Que donne le produit de deux de ces matrices ?`
},
/* ================================================================== 13.2 */
{
  id: "rang-matrice", num: "13.2", titre: "Noyau, image et rang d'une matrice", court: "Rang d'une matrice", duree: 40,
  accroche: T`Tout ce que l'on a dit des applications linéaires se lit sur une matrice : ses colonnes donnent l'image, ses lignes donnent le noyau, et un seul nombre, le rang, résume l'essentiel.`,
  avant: [["Calculer avec des matrices", "matrices"], ["Intersection de deux droites", "intersection"]],
  vignette: "rangmatfig",
  blocs: [
    { type: "def", titre: "Noyau, image, rang", figure: "rangmatfig",
      texte: T`On identifie $\mathbb{K}^p$ et $\mathcal{M}_{p,1}(\mathbb{K})$. L'application linéaire <strong>canoniquement associée</strong> à $A\in\mathcal{M}_{n,p}(\mathbb{K})$ est $X\mapsto AX$, de $\mathbb{K}^p$ dans $\mathbb{K}^n$. Son noyau, son image et son rang sont ceux de $A$ :`,
      formule: [T`\mathrm{Ker}\,A=\{X\in\mathbb{K}^p,\ AX=0\}`, T`\mathrm{Im}\,A=\{AX,\ X\in\mathbb{K}^p\}`],
      suite: T`L'image est engendrée par les colonnes de $A$. Les lignes donnent des équations du noyau. Le théorème du rang s'écrit $p=\dim(\mathrm{Ker}\,A)+\mathrm{rg}\,A$ : c'est le nombre de <strong>colonnes</strong> qui se partage.` },
    { type: "thm", titre: "Rang et opérations", colle: T`les opérations élémentaires conservent le rang`,
      enonce: T`Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$.`,
      liste: [T`Les opérations sur les lignes conservent le noyau de $A$, donc son rang.`, T`Les opérations sur les colonnes conservent l'image de $A$, donc son rang.`, T`$\mathrm{rg}(A^\top)=\mathrm{rg}\,A$ (admis en PCSI et en PTSI).`],
      demo: [
        [T`À quoi revient une suite d'opérations sur les lignes ?`, T`À multiplier à gauche par une matrice inversible $P$. Or $PAX=0$ équivaut à $AX=0$ : le noyau ne change pas. D'après le théorème du rang, le rang non plus.`, T`Une suite d'opérations sur les lignes revient à multiplier à gauche par une matrice inversible $P$. Or $PAX=0$ équivaut à $AX=0$ : le noyau ne change pas. D'après le théorème du rang, le rang non plus.`],
        [T`Et sur les colonnes ?`, T`Échanger deux colonnes, multiplier une colonne par un nombre non nul, ajouter à une colonne un multiple d'une autre : cela ne change pas le sous-espace engendré par les colonnes, qui est l'image.`, T`Les opérations sur les colonnes ne changent pas le sous-espace engendré par les colonnes, qui est l'image.`]
      ] },
    { type: "thm", titre: "Matrices inversibles", colle: T`une matrice carrée est inversible si et seulement si son rang est maximal`,
      enonce: T`Pour $A\in\mathcal{M}_n(\mathbb{K})$, ces propriétés sont équivalentes : $A$ est inversible ; $\mathrm{Ker}\,A=\{0\}$ ; les colonnes de $A$ engendrent $\mathbb{K}^n$ ; $\mathrm{rg}\,A=n$.`,
      note: T`Conséquence : s'il existe $B\in\mathcal{M}_n(\mathbb{K})$ avec $BA=I_n$, ou avec $AB=I_n$, alors $A$ est inversible et $B=A^{-1}$.`,
      demo: [
        [T`Soit $u$ l'endomorphisme de $\mathbb{K}^n$ associé à $A$. Traduis chaque propriété sur $u$.`, T`$u$ est bijectif ; $u$ est injectif ; $u$ est surjectif ; $\mathrm{rg}\,u=n$.`, T`Soit $u$ l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$. Les quatre propriétés disent que $u$ est bijectif ; que $u$ est injectif ; que $u$ est surjectif ; que $\mathrm{rg}\,u=n$.`],
        [T`Pourquoi sont-elles équivalentes ?`, T`$u$ est un endomorphisme d'un espace de dimension finie : injectif, surjectif et bijectif sont équivalents, et $\mathrm{rg}\,u=n$ dit que $u$ est surjectif.`]
      ] },
    { type: "def", titre: "Retour sur les systèmes",
      texte: T`Les solutions de $AX=0$ forment $\mathrm{Ker}\,A$, de dimension $p-\mathrm{rg}\,A$. Le système $AX=B$ est compatible si et seulement si $B\in\mathrm{Im}\,A$, c'est-à-dire si $B$ est combinaison des colonnes de $A$.`,
      suite: T`Si $A$ est carrée et inversible, $AX=B$ a une seule solution, $A^{-1}B$ : on dit que c'est un <strong>système de Cramer</strong>.` },
    { type: "thm", mpsi: true, titre: "Matrices équivalentes", colle: T`une matrice de rang $r$ est équivalente à $J_r$`,
      enonce: T`$A$ et $B$ sont <strong>équivalentes</strong> s'il existe $P$ et $Q$ inversibles telles que $B=Q^{-1}AP$. Soit $J_r$ la matrice de même format que $A$ dont les $r$ premiers coefficients diagonaux valent $1$, et les autres $0$. $\mathrm{rg}\,A=r$ si et seulement si $A$ est équivalente à $J_r$.`,
      note: T`Donc deux matrices de même format sont équivalentes si et seulement si elles ont le même rang. Et comme $J_r^\top$ est encore de rang $r$, $\mathrm{rg}(A^\top)=\mathrm{rg}\,A$.`,
      demo: [
        [T`$u$ est associée à $A$, de rang $r$. Quelle base du départ choisir ?`, T`On prend une base $(e_1,\ldots,e_r)$ d'un supplémentaire de $\mathrm{Ker}\,u$, suivie d'une base $(e_{r+1},\ldots,e_p)$ de $\mathrm{Ker}\,u$.`, T`Soit $u$ l'application associée à $A$, de rang $r$. On prend une base $(e_1,\ldots,e_r)$ d'un supplémentaire de $\mathrm{Ker}\,u$, suivie d'une base $(e_{r+1},\ldots,e_p)$ de $\mathrm{Ker}\,u$.`],
        [T`Et à l'arrivée ?`, T`$\big(u(e_1),\ldots,u(e_r)\big)$ est libre : on la complète en une base. Dans ces bases, la matrice de $u$ est $J_r$.`, T`D'après le théorème du rang, $\big(u(e_1),\ldots,u(e_r)\big)$ est une base de $\mathrm{Im}\,u$ : on la complète en une base de l'arrivée. Dans ces bases, la matrice de $u$ est $J_r$, donc $A$ est équivalente à $J_r$.`],
        [T`Et dans l'autre sens ?`, T`Multiplier par une matrice inversible, à gauche ou à droite, ne change pas le rang, et $\mathrm{rg}\,J_r=r$.`, T`Réciproquement, multiplier par une matrice inversible, à gauche ou à droite, ne change pas le rang, et $\mathrm{rg}\,J_r=r$.`]
      ] },
    { type: "methode", titre: "Noyau, image et rang d'un coup",
      texte: T`On applique le pivot aux lignes. Le nombre de pivots est le rang. On résout pour avoir le noyau. Pour l'image, on garde les colonnes de $A$ (celles de départ) où se trouvent les pivots.`,
      exemple: T`$A=\begin{pmatrix}1&2&1\\2&4&3\\1&2&2\end{pmatrix}$.`,
      etapes: [
        ["Pivot", T`$L_2\leftarrow L_2-2L_1$ et $L_3\leftarrow L_3-L_1$ donnent $(0,0,1)$ et $(0,0,1)$, puis $L_3\leftarrow L_3-L_2$ donne une ligne nulle. Il y a deux pivots : $\mathrm{rg}\,A=2$.`],
        ["Noyau", T`$z=0$ et $x=-2y$ : $\mathrm{Ker}\,A=\mathrm{Vect}\big((-2,1,0)\big)$.`],
        ["Image", T`Les pivots sont dans les colonnes $1$ et $3$ : $\mathrm{Im}\,A=\mathrm{Vect}\big((1,2,1),(1,3,2)\big)$.`]
      ] },
    { type: "pieges", items: [
      ["Lire l'image sur la matrice échelonnée", T`Les opérations sur les lignes changent l'image. On revient aux colonnes de $A$.`],
      ["Se tromper d'espace", T`Si $A\in\mathcal{M}_{n,p}(\mathbb{K})$, $\mathrm{Ker}\,A\subset\mathbb{K}^p$ et $\mathrm{Im}\,A\subset\mathbb{K}^n$.`],
      ["Croire qu'une matrice sans zéro est inversible", T`$\begin{pmatrix}1&2\\2&4\end{pmatrix}$ est de rang $1$.`]
    ] }
  ],
  atoi: T`Soit $A\in\mathcal{M}_{3,5}(\mathbb{R})$. Peut-on avoir $\mathrm{Ker}\,A=\{0\}$ ? Quelles sont les valeurs possibles de $\dim(\mathrm{Ker}\,A)$ ?`
},
/* ================================================================== 13.3 */
{
  id: "changement-base", num: "13.3", titre: "Changement de base", court: "Changement de base", duree: 35,
  accroche: T`Un même vecteur a des coordonnées différentes dans deux bases, comme une même longueur a deux mesures en mètres et en pieds. Il faut une formule de conversion, et savoir dans quel sens elle marche.`,
  avant: [["Coordonnées de vecteurs", "vecteurs"], ["Calculer avec des matrices", "matrices"]],
  vignette: "passagefig",
  blocs: [
    { type: "def", titre: "Matrice de passage", figure: "passagefig",
      texte: T`Soit $\mathcal{B}$ et $\mathcal{B}'=(e_1',\ldots,e_n')$ deux bases de $E$. La <strong>matrice de passage</strong> de $\mathcal{B}$ à $\mathcal{B}'$ est la matrice de la famille $\mathcal{B}'$ dans la base $\mathcal{B}$ :`,
      formule: T`P=\mathrm{Mat}_{\mathcal{B}}(e_1',\ldots,e_n')`,
      suite: T`Ses colonnes sont les <strong>nouveaux</strong> vecteurs, écrits dans l'<strong>ancienne</strong> base. C'est aussi la matrice de $\mathrm{id}_E$ dans les bases $\mathcal{B}'$ (au départ) et $\mathcal{B}$ (à l'arrivée).` },
    { type: "thm", titre: "Passer dans l'autre sens", colle: T`une matrice de passage est inversible, et $P^{-1}$ est la matrice de passage inverse`,
      enonce: T`$P$ est inversible, et $P^{-1}$ est la matrice de passage de $\mathcal{B}'$ à $\mathcal{B}$.`,
      demo: [
        [T`Soit $P'$ la matrice de passage de $\mathcal{B}'$ à $\mathcal{B}$. De quelle application $P$ et $P'$ sont-elles les matrices ?`, T`De $\mathrm{id}_E$, avec les bases dans un ordre puis dans l'autre.`, T`Soit $P'$ la matrice de passage de $\mathcal{B}'$ à $\mathcal{B}$. $P$ et $P'$ sont des matrices de $\mathrm{id}_E$, avec les bases dans un ordre puis dans l'autre.`],
        [T`Que donne la composée $\mathrm{id}_E\circ\mathrm{id}_E=\mathrm{id}_E$ ?`, T`$PP'=I_n$ et $P'P=I_n$ : $P$ est inversible, d'inverse $P'$.`, T`$\mathrm{id}_E\circ\mathrm{id}_E=\mathrm{id}_E$ donne $PP'=I_n$ et $P'P=I_n$ : $P$ est inversible, d'inverse $P'$.`]
      ] },
    { type: "thm", titre: "Coordonnées d'un vecteur", colle: T`la formule $X=PX'$`,
      enonce: T`Soit $X$ et $X'$ les colonnes des coordonnées d'un même vecteur dans $\mathcal{B}$ et dans $\mathcal{B}'$. Alors $X=PX'$, et donc $X'=P^{-1}X$.`,
      note: T`Le sens surprend : $P$ donne les <strong>anciennes</strong> coordonnées à partir des nouvelles.`,
      demo: [
        [T`Écris $x$ dans la nouvelle base.`, T`$x=x_1'e_1'+\cdots+x_n'e_n'$.`, T`Dans la nouvelle base, $x=x_1'e_1'+\cdots+x_n'e_n'$.`],
        [T`Passe aux coordonnées dans l'ancienne base.`, T`$X=x_1'C_1+\cdots+x_n'C_n$, où $C_j$ est la colonne des coordonnées de $e_j'$ dans $\mathcal{B}$ : c'est $PX'$.`, T`On passe aux coordonnées dans l'ancienne base : $X=x_1'C_1+\cdots+x_n'C_n$, où $C_j$ est la colonne des coordonnées de $e_j'$ dans $\mathcal{B}$. C'est $PX'$.`]
      ] },
    { type: "thm", titre: "Matrice d'un endomorphisme", colle: T`la formule $A'=P^{-1}AP$`,
      enonce: T`Soit $u\in\mathcal{L}(E)$, $A=\mathrm{Mat}_{\mathcal{B}}(u)$ et $A'=\mathrm{Mat}_{\mathcal{B}'}(u)$. Alors $A'=P^{-1}AP$.`,
      note: T`Pour $u\in\mathcal{L}(E,F)$, avec $P$ la matrice de passage au départ et $Q$ celle à l'arrivée : $A'=Q^{-1}AP$.`,
      demo: [
        [T`Soit $y=u(x)$. Écris cette égalité dans chaque base.`, T`$Y=AX$ et $Y'=A'X'$.`, T`Soit $y=u(x)$. Dans les deux bases, $Y=AX$ et $Y'=A'X'$.`],
        [T`Remplace $X$ et $Y$ par $PX'$ et $PY'$.`, T`$PY'=APX'$, donc $Y'=P^{-1}APX'$.`, T`Avec $X=PX'$ et $Y=PY'$ : $PY'=APX'$, donc $Y'=P^{-1}APX'$.`],
        [T`Peut-on conclure $A'=P^{-1}AP$ ?`, T`Oui, car $A'X'=P^{-1}APX'$ pour <strong>toute</strong> colonne $X'$ : avec les colonnes de $I_n$, on obtient l'égalité des colonnes.`]
      ] },
    { type: "methode", titre: "Changer de base sans se tromper de sens",
      texte: T`On écrit d'abord $P$ : nouveaux vecteurs en colonnes. Puis on lit $A'=P^{-1}AP$ de droite à gauche : $P$ traduit du nouveau vers l'ancien, $A$ agit, $P^{-1}$ traduit la réponse.`,
      exemple: T`$A=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ est la matrice de $u$ dans la base canonique. Donner sa matrice dans la base $\big((2,1),(1,1)\big)$.`,
      etapes: [
        [T`Écrire $P$ et $P^{-1}$`, T`$P=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ et $P^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.`],
        [T`Calculer $AP$`, T`$AP=\begin{pmatrix}6&2\\3&2\end{pmatrix}$ : ses colonnes sont $3(2,1)$ et $2(1,1)$.`],
        ["Conclure", T`$A'=P^{-1}AP=\begin{pmatrix}3&0\\0&2\end{pmatrix}$. Dans cette base, $u$ multiplie le premier vecteur par $3$ et le second par $2$.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $X'=PX$`, T`Teste avec $x=e_1'$ : $X'$ est la première colonne de $I_n$, et $PX'$ est bien la première colonne de $P$.`],
      [T`Oublier un facteur`, T`$P^{-1}AP$ n'est pas $A$ : on ne peut pas simplifier, car les matrices ne commutent pas.`],
      ["Changer l'ordre des vecteurs", T`Échanger $f_1$ et $f_2$ échange les colonnes de $P$ : une base est une famille ordonnée.`]
    ] }
  ],
  atoi: T`$P$ est la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ et $Q$ celle de $\mathcal{B}'$ à $\mathcal{B}''$. Quelle est la matrice de passage de $\mathcal{B}$ à $\mathcal{B}''$ ?`
},
/* ================================================================== 13.4 */
{
  id: "matrices-semblables", num: "13.4", titre: "Matrices semblables", court: "Semblables", duree: 35,
  accroche: T`Une matrice pleine de coefficients peut cacher un endomorphisme très simple, regardé dans une mauvaise base. Tout l'art consiste à trouver la bonne.`,
  avant: [["Calculer avec des matrices", "matrices"], ["Suites géométriques", "suites-geo"]],
  vignette: "semblablesfig",
  blocs: [
    { type: "def", titre: "Matrices semblables", figure: "semblablesfig",
      texte: T`$A$ et $B$ de $\mathcal{M}_n(\mathbb{K})$ sont <strong>semblables</strong> s'il existe $P$ inversible telle que`,
      formule: T`B=P^{-1}AP`,
      suite: T`D'après la fiche précédente, cela veut dire que $A$ et $B$ sont les matrices d'un <strong>même endomorphisme</strong> dans deux bases. On peut échanger $A$ et $B$, avec $A=PBP^{-1}$. Et si $A$ est semblable à $B$ et $B$ à $C$, alors $A$ est semblable à $C$.` },
    { type: "thm", titre: "Ce que deux matrices semblables partagent", colle: T`les puissances de deux matrices semblables`,
      enonce: T`Si $B=P^{-1}AP$, alors $\mathrm{rg}\,B=\mathrm{rg}\,A$, et $B^k=P^{-1}A^kP$ pour tout $k\in\mathbb{N}$. De plus, $B$ est inversible si et seulement si $A$ l'est.`,
      note: T`En particulier, $A^2=A$ si et seulement si $B^2=B$, et $A^2=I_n$ si et seulement si $B^2=I_n$.`,
      demo: [
        [T`Pourquoi le rang est-il le même ?`, T`$A$ et $B$ sont les matrices d'un même endomorphisme $u$ : leur rang est $\mathrm{rg}\,u$. Et chacune est inversible si et seulement si $u$ est bijectif.`],
        [T`Calcule $B^2$. Que se passe-t-il au milieu ?`, T`$B^2=P^{-1}AP\,P^{-1}AP=P^{-1}A^2P$, car $PP^{-1}=I_n$.`],
        [T`Rédige la récurrence.`, T`$B^0=I_n=P^{-1}A^0P$. Si $B^k=P^{-1}A^kP$, alors $B^{k+1}=P^{-1}A^kP\,P^{-1}AP=P^{-1}A^{k+1}P$.`]
      ] },
    { type: "thm", titre: "Projecteurs et symétries", colle: "la matrice d'un projecteur dans une base adaptée",
      enonce: T`Soit $A\in\mathcal{M}_n(\mathbb{K})$, de rang $r$, telle que $A^2=A$. Alors $A$ est semblable à la matrice diagonale dont les $r$ premiers coefficients diagonaux valent $1$, et les autres $0$.`,
      note: T`De même, si $A^2=I_n$, $A$ est semblable à une matrice diagonale dont les coefficients diagonaux valent $1$ ou $-1$.`,
      demo: [
        [T`Quel est l'endomorphisme $p$ de $\mathbb{K}^n$ associé à $A$ ?`, T`$p\circ p=p$ : c'est un projecteur, et $\mathbb{K}^n=\mathrm{Im}\,p\oplus\mathrm{Ker}\,p$.`, T`Soit $p$ l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$. $p\circ p=p$ : c'est un projecteur, et $\mathbb{K}^n=\mathrm{Im}\,p\oplus\mathrm{Ker}\,p$.`],
        [T`Dans quelle base écrire sa matrice ?`, T`Une base de $\mathrm{Im}\,p$, de $r$ vecteurs, suivie d'une base de $\mathrm{Ker}\,p$. Les premiers vecteurs sont fixes, les autres ont une image nulle : on obtient la matrice annoncée.`, T`On choisit une base de $\mathrm{Im}\,p$, de $r$ vecteurs, suivie d'une base de $\mathrm{Ker}\,p$. Les premiers vecteurs sont fixes, les autres ont une image nulle : on obtient la matrice annoncée.`]
      ] },
    { type: "def", mpsi: true, titre: "Trace",
      texte: T`La <strong>trace</strong> d'une matrice carrée est la somme de ses coefficients diagonaux :`,
      formule: T`\mathrm{tr}(A)=\sum_{i=1}^{n}a_{i,i}`,
      suite: T`C'est une forme linéaire sur $\mathcal{M}_n(\mathbb{K})$.` },
    { type: "thm", mpsi: true, titre: "Trace d'un produit, trace d'un endomorphisme", colle: T`$\mathrm{tr}(AB)=\mathrm{tr}(BA)$ et l'invariance par similitude`,
      enonce: T`Pour $A,B\in\mathcal{M}_n(\mathbb{K})$, $\mathrm{tr}(AB)=\mathrm{tr}(BA)$. Deux matrices semblables ont donc la même trace, ce qui permet de définir la trace $\mathrm{tr}(u)$ d'un endomorphisme. La trace d'un projecteur est égale à son rang.`,
      demo: [
        [T`Écris $\mathrm{tr}(AB)$ avec deux sommes.`, T`$\mathrm{tr}(AB)=\sum_i\sum_ka_{i,k}b_{k,i}=\sum_k\sum_ib_{k,i}a_{i,k}=\mathrm{tr}(BA)$.`],
        [T`Applique cette égalité à $P^{-1}AP$.`, T`$\mathrm{tr}\big(P^{-1}(AP)\big)=\mathrm{tr}\big((AP)P^{-1}\big)=\mathrm{tr}(A)$.`, T`Donc $\mathrm{tr}\big(P^{-1}(AP)\big)=\mathrm{tr}\big((AP)P^{-1}\big)=\mathrm{tr}(A)$ : deux matrices semblables ont la même trace.`],
        [T`Et pour un projecteur ?`, T`Dans une base adaptée, sa matrice est diagonale, avec $r$ coefficients égaux à $1$ : sa trace est $r$, son rang.`, T`Dans une base adaptée, la matrice d'un projecteur est diagonale, avec $r$ coefficients égaux à $1$ : sa trace est $r$, son rang.`]
      ] },
    { type: "methode", titre: "Calculer une puissance avec une bonne base",
      texte: T`On cherche des vecteurs dont l'image leur est proportionnelle. S'ils forment une base, la matrice y est diagonale, et $A^k=PD^kP^{-1}$.`,
      exemple: T`$A=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$. Calculer $A^k$.`,
      etapes: [
        ["La bonne base", T`Avec $(2,1)$ et $(1,1)$, la fiche précédente donne $P^{-1}AP=D=\begin{pmatrix}3&0\\0&2\end{pmatrix}$.`],
        ["Les puissances", T`$D^k=\begin{pmatrix}3^k&0\\0&2^k\end{pmatrix}$ et $A^k=PD^kP^{-1}$.`],
        ["Le produit", T`$PD^k=\begin{pmatrix}2\times3^k&2^k\\3^k&2^k\end{pmatrix}$, puis $A^k=\begin{pmatrix}2\times3^k-2^k&2^{k+1}-2\times3^k\\3^k-2^k&2^{k+1}-3^k\end{pmatrix}$. Pour $k=0$, on retrouve $I_2$.`]
      ] },
    { type: "pieges", items: [
      ["Conclure du seul rang", T`$I_2$ et $2I_2$ ont le même rang, mais ne sont pas semblables : $P^{-1}I_2P=I_2$ pour toute $P$.`],
      ["Croire que l'on trouve toujours une base", T`Pour $\begin{pmatrix}0&1\\0&0\end{pmatrix}$, aucune base ne donne une matrice diagonale : son carré est nul, et une matrice diagonale de carré nul est nulle.`],
      ["Changer de matrice P en route", T`$P^{-1}AQ$, avec deux matrices différentes, ne prouve rien : pour des matrices semblables, c'est la même matrice $P$ des deux côtés.`]
    ] }
  ],
  atoi: T`Soit $A$ une matrice de taille $2$, non nulle, telle que $A^2=0$. Montre que $A$ est semblable à $\begin{pmatrix}0&1\\0&0\end{pmatrix}$.`
},
/* ================================================================== 13.5 */
{
  id: "determinant-aire", num: "13.5", titre: "Déterminant en taille 2 et 3", court: "Taille 2 et 3", duree: 35,
  accroche: T`Deux vecteurs du plan dessinent un parallélogramme. Son aire dit tout : si elle est nulle, les vecteurs sont colinéaires. Le déterminant est cette aire, avec un signe qui retient l'ordre des vecteurs.`,
  avant: [["Colinéarité", "colinearite"], ["Produit scalaire", "produit-scalaire"]],
  vignette: "airedet",
  blocs: [
    { type: "thm", titre: "Le déterminant", colle: T`le déterminant en taille $2$, à partir des trois propriétés`,
      enonce: T`Il existe une unique application $\det:\mathcal{M}_n(\mathbb{K})\to\mathbb{K}$ qui a les trois propriétés suivantes.`,
      liste: [T`Elle est linéaire par rapport à chaque colonne, les autres étant fixées.`, T`Elle est <strong>alternée</strong> : si deux colonnes sont égales, elle vaut $0$.`, T`$\det(I_n)=1$.`],
      note: T`On l'admet pour $n\geqslant3$. Voici la démonstration pour $n=2$.`,
      demo: [
        [T`Soit $f$ une telle application. Les colonnes de $A$ sont $ae_1+ce_2$ et $be_1+de_2$. Développe $f$ par linéarité.`, T`$f(A)=ab\,f(e_1,e_1)+ad\,f(e_1,e_2)+cb\,f(e_2,e_1)+cd\,f(e_2,e_2)$.`, T`Soit $f$ une telle application, et $A$ de colonnes $ae_1+ce_2$ et $be_1+de_2$. Par linéarité, $f(A)=ab\,f(e_1,e_1)+ad\,f(e_1,e_2)+cb\,f(e_2,e_1)+cd\,f(e_2,e_2)$.`],
        [T`Que valent ces quatre nombres ?`, T`$f(e_1,e_1)=f(e_2,e_2)=0$ et $f(e_1,e_2)=\det(I_2)=1$. Et $0=f(e_1+e_2,e_1+e_2)=f(e_1,e_2)+f(e_2,e_1)$, donc $f(e_2,e_1)=-1$. Ainsi $f(A)=ad-bc$.`, T`$f(e_1,e_1)=f(e_2,e_2)=0$ et $f(e_1,e_2)=1$. De plus, $0=f(e_1+e_2,e_1+e_2)=f(e_1,e_2)+f(e_2,e_1)$, donc $f(e_2,e_1)=-1$. Ainsi $f(A)=ad-bc$ : il y a au plus une solution.`],
        [T`L'application $A\mapsto ad-bc$ convient-elle ?`, T`Oui : elle est linéaire par rapport à $(a,c)$ et par rapport à $(b,d)$ ; si les colonnes sont égales, $ad-bc=ac-ac=0$ ; et elle vaut $1$ pour $I_2$.`, T`Réciproquement, $A\mapsto ad-bc$ est linéaire par rapport à $(a,c)$ et par rapport à $(b,d)$ ; si les colonnes sont égales, elle vaut $ac-ac=0$ ; et elle vaut $1$ pour $I_2$.`]
      ] },
    { type: "def", titre: "Taille 2 : une aire", figure: "airedet",
      texte: T`Le déterminant de $\begin{pmatrix}a&b\\ c&d\end{pmatrix}$ se note avec des barres :`,
      formule: T`\begin{vmatrix}a&b\\ c&d\end{vmatrix}=ad-bc`,
      suite: T`Si $u=(a,c)$ et $v=(b,d)$, c'est l'<strong>aire orientée</strong> du parallélogramme construit sur $u$ et $v$ : sa valeur absolue est l'aire, et il est positif si l'on tourne de $u$ vers $v$ dans le sens direct. Un triangle de côtés $u$ et $v$ a pour aire $\frac12|\det(u,v)|$.` },
    { type: "def", titre: "Taille 3 : un volume",
      texte: T`En taille $3$, on additionne trois produits « descendants » et on retranche trois produits « montants ». C'est la <strong>règle de Sarrus</strong> :`,
      formule: [T`\begin{vmatrix}a&b&c\\ d&e&f\\ g&h&i\end{vmatrix}=aei+bfg+cdh`, T`-gec-hfa-idb`],
      suite: T`C'est le <strong>volume orienté</strong> du parallélépipède construit sur les trois colonnes. Il est nul si et seulement si elles sont dans un même plan.` },
    { type: "thm", titre: "Colinéaires, coplanaires", colle: T`deux vecteurs de $\mathbb{R}^2$ sont colinéaires si et seulement si leur déterminant est nul`,
      enonce: T`Deux vecteurs $u$ et $v$ de $\mathbb{R}^2$ sont colinéaires si et seulement si $\det(u,v)=0$. Trois vecteurs de $\mathbb{R}^3$ sont coplanaires si et seulement si leur déterminant est nul.`,
      note: T`Le résultat est vrai en toute taille : c'est la fiche 13.6. Voici la démonstration dans $\mathbb{R}^2$.`,
      demo: [
        [T`Si $v=\lambda u$, que donne la linéarité ?`, T`$\det(u,\lambda u)=\lambda\det(u,u)=0$. De même si $u=\lambda v$.`, T`Si $v=\lambda u$, alors $\det(u,v)=\lambda\det(u,u)=0$. De même si $u=\lambda v$.`],
        [T`Suppose $ad-bc=0$ et $u=(a,c)\neq0$. Trouve $\lambda$ tel que $v=\lambda u$.`, T`Si $a\neq0$, on pose $\lambda=\frac ba$ : $\lambda c=\frac{bc}{a}=d$, donc $v=\lambda u$. Si $a=0$, alors $c\neq0$ et $bc=0$, donc $b=0$ : $v=\frac dc u$. Et si $u=0$, $u$ et $v$ sont colinéaires.`, T`Réciproquement, on suppose $ad-bc=0$. Si $u=(a,c)=0$, c'est évident. Si $a\neq0$, on pose $\lambda=\frac ba$ : $\lambda c=\frac{bc}{a}=d$, donc $v=\lambda u$. Si $a=0$ et $c\neq0$, alors $bc=0$, donc $b=0$ et $v=\frac dc u$.`]
      ] },
    { type: "methode", titre: "Une aire à partir de coordonnées",
      texte: T`On choisit un sommet, on calcule les deux vecteurs qui en partent, puis leur déterminant. Aucune longueur, aucun angle, aucune racine carrée.`,
      exemple: T`Aire du triangle $ABC$ avec $A(1,2)$, $B(4,3)$ et $C(2,7)$.`,
      etapes: [
        ["Les vecteurs", T`$\overrightarrow{AB}=(3,1)$ et $\overrightarrow{AC}=(1,5)$.`],
        ["Le déterminant", T`$\begin{vmatrix}3&1\\1&5\end{vmatrix}=15-1=14$. Il est positif : $A$, $B$, $C$ se suivent dans le sens direct.`],
        ["L'aire", T`$\frac12\times14=7$.`]
      ] },
    { type: "pieges", items: [
      ["Appliquer Sarrus en taille 4", T`La règle ne marche qu'en taille $3$. En taille $4$, il y a $24$ termes, pas $8$.`],
      ["Oublier la valeur absolue", T`Le déterminant peut être négatif. Une aire est positive : $|\det(u,v)|$.`],
      ["Écrire des parenthèses ou des barres au hasard", T`Entre parenthèses, c'est un tableau. Entre barres, c'est un nombre.`]
    ] }
  ],
  atoi: T`Que devient l'aire du parallélogramme construit sur $u$ et $v$ quand on remplace $v$ par $v+3u$ ? Explique-le par le calcul, puis par un dessin.`
},
/* ================================================================== 13.6 */
{
  id: "proprietes-determinant", num: "13.6", titre: "Propriétés du déterminant", court: "Propriétés", duree: 40,
  accroche: T`Personne ne calcule un grand déterminant à partir de sa définition. On le transforme, colonne après colonne, jusqu'à ce qu'il se lise tout seul.`,
  avant: [["Calculer avec des matrices", "matrices"], ["Puissances", "puissances"]],
  vignette: "operationsdet",
  blocs: [
    { type: "thm", titre: "Effet des opérations", colle: "l'effet des opérations élémentaires sur un déterminant",
      enonce: T`Sur les colonnes d'un déterminant :`,
      liste: [T`échanger deux colonnes change son signe ;`, T`multiplier une colonne par $\lambda$ le multiplie par $\lambda$ ;`, T`ajouter à une colonne une combinaison linéaire des autres ne le change pas.`],
      note: T`Donc $\det(\lambda A)=\lambda^n\det(A)$ si $A$ est de taille $n$.`,
      demo: [
        [T`Pour échanger, place $C_i+C_j$ dans les deux colonnes. Que vaut le déterminant ? Développe-le.`, T`Il est nul, car deux colonnes sont égales. Par linéarité, $0=0+\det(C_i,C_j)+\det(C_j,C_i)+0$ (en n'écrivant que les colonnes $i$ et $j$) : les deux déterminants sont opposés.`, T`On place $C_i+C_j$ dans les colonnes $i$ et $j$ : le déterminant est nul. Par linéarité, en n'écrivant que ces deux colonnes, $0=0+\det(C_i,C_j)+\det(C_j,C_i)+0$ : échanger deux colonnes change le signe.`],
        [T`Et pour les deux autres opérations ?`, T`La multiplication par $\lambda$, c'est la linéarité. Et $\det(C_i+\lambda C_j,C_j)=\det(C_i,C_j)+\lambda\det(C_j,C_j)=\det(C_i,C_j)$.`]
      ] },
    { type: "def", titre: "Suivre un calcul", figure: "operationsdet",
      texte: T`Le déterminant change de signe à chaque échange, et il ne bouge pas quand on ajoute à une colonne un multiple d'une autre. La figure montre un calcul complet, opération par opération.`,
      suite: T`On admet que $\det(A^\top)=\det(A)$. Tout ce que l'on fait sur les colonnes, on peut donc aussi le faire sur les <strong>lignes</strong>.` },
    { type: "thm", titre: "Matrices triangulaires", colle: "le déterminant d'une matrice triangulaire",
      enonce: T`Le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux.`,
      demo: [
        [T`$A$ est triangulaire supérieure, de diagonale $d_1,\ldots,d_n$. Suppose les $d_i$ non nuls. Quelles opérations font disparaître le reste ?`, T`Avec $C_1$, on annule la première ligne des autres colonnes, puis avec $C_2$ la deuxième, etc. Le déterminant ne change pas, et il reste la matrice diagonale.`, T`Soit $A$ triangulaire supérieure, de diagonale $d_1,\ldots,d_n$. Si les $d_i$ ne sont pas nuls, on annule avec $C_1$ la première ligne des autres colonnes, puis avec $C_2$ la deuxième, etc. Le déterminant ne change pas, et il reste la matrice diagonale.`],
        [T`Que vaut le déterminant d'une matrice diagonale ?`, T`Par linéarité dans chaque colonne, $d_1d_2\cdots d_n\det(I_n)=d_1d_2\cdots d_n$.`, T`Par linéarité dans chaque colonne, il vaut $d_1d_2\cdots d_n\det(I_n)=d_1d_2\cdots d_n$.`],
        [T`Et si un $d_i$ est nul ?`, T`Soit $i$ le premier. $C_i$ est combinaison de $C_1,\ldots,C_{i-1}$ : on retranche cette combinaison, et on obtient une colonne nulle. Le déterminant est nul, comme le produit.`, T`Si un $d_i$ est nul, soit $i$ le premier. $C_i$ est combinaison de $C_1,\ldots,C_{i-1}$ : on retranche cette combinaison, et on obtient une colonne nulle. Le déterminant est nul, comme le produit. Le cas triangulaire inférieur s'en déduit en transposant.`]
      ] },
    { type: "thm", titre: "Produit et inverse", colle: T`$A$ est inversible si et seulement si $\det(A)\neq0$`,
      enonce: T`Pour $A,B\in\mathcal{M}_n(\mathbb{K})$, $\det(AB)=\det(A)\det(B)$. $A$ est inversible si et seulement si $\det(A)\neq0$, et alors $\det(A^{-1})=\frac{1}{\det(A)}$.`,
      note: T`En PTSI, la démonstration de la formule du produit est hors programme.`,
      demo: [
        [T`Fixe $A$ et pose $f(B)=\det(AB)$. Quelles propriétés $f$ a-t-elle ?`, T`Les colonnes de $AB$ sont les $AB_j$ : $f$ est linéaire par rapport à chaque colonne de $B$, et nulle si deux colonnes de $B$ sont égales. Comme pour $n=2$, une telle application est proportionnelle à $\det$ : $f(B)=f(I_n)\det(B)=\det(A)\det(B)$.`, T`On fixe $A$ et on pose $f(B)=\det(AB)$. Les colonnes de $AB$ sont les $AB_j$ : $f$ est linéaire par rapport à chaque colonne de $B$, et nulle si deux colonnes de $B$ sont égales. Une telle application est proportionnelle à $\det$ : $f(B)=f(I_n)\det(B)=\det(A)\det(B)$.`],
        [T`Si $A$ est inversible, que donne $AA^{-1}=I_n$ ?`, T`$\det(A)\det(A^{-1})=1$ : $\det(A)\neq0$, et on lit $\det(A^{-1})$.`, T`Si $A$ est inversible, $AA^{-1}=I_n$ donne $\det(A)\det(A^{-1})=1$ : $\det(A)\neq0$, et on lit $\det(A^{-1})$.`],
        [T`Et si $A$ n'est pas inversible ?`, T`Une colonne est combinaison linéaire des autres. On la retranche : on obtient une colonne nulle, et $\det(A)=0$.`, T`Si $A$ n'est pas inversible, une de ses colonnes est combinaison linéaire des autres. On la retranche : on obtient une colonne nulle, et $\det(A)=0$.`]
      ] },
    { type: "methode", titre: "Calculer par le pivot",
      texte: T`On rend la matrice triangulaire. On note à chaque étape ce que devient le déterminant : un échange, un signe ; un facteur sorti, un facteur devant.`,
      exemple: T`$\Delta=\begin{vmatrix}0&2&1\\1&3&2\\2&1&5\end{vmatrix}$.`,
      etapes: [
        [T`$L_1\leftrightarrow L_2$`, T`$\Delta=-\begin{vmatrix}1&3&2\\0&2&1\\2&1&5\end{vmatrix}$ : un échange, donc un signe.`],
        [T`$L_3\leftarrow L_3-2L_1$`, T`$\Delta=-\begin{vmatrix}1&3&2\\0&2&1\\0&-5&1\end{vmatrix}$ : rien ne change.`],
        [T`$L_3\leftarrow L_3+\frac52L_2$`, T`$\Delta=-\begin{vmatrix}1&3&2\\0&2&1\\0&0&\frac72\end{vmatrix}=-1\times2\times\frac72=-7$.`]
      ] },
    { type: "pieges", items: [
      ["Ajouter les déterminants", T`$\det(A+B)\neq\det(A)+\det(B)$ en général : $\det(I_2+I_2)=4$, et $1+1=2$.`],
      [T`Écrire $\det(\lambda A)=\lambda\det(A)$`, T`Chaque colonne est multipliée par $\lambda$ : le facteur est $\lambda^n$.`],
      ["Multiplier la ligne que l'on modifie", T`$L_2\leftarrow3L_2-L_1$ multiplie le déterminant par $3$. Préfère $L_2\leftarrow L_2-\frac13L_1$.`]
    ] }
  ],
  atoi: T`$A$ est une matrice antisymétrique de taille $n$, à coefficients réels. Montre que si $n$ est impair, alors $\det(A)=0$.`
},
/* ================================================================== 13.7 */
{
  id: "calcul-determinants", num: "13.7", titre: "Calculer un déterminant", court: "Développement", duree: 40,
  accroche: T`Un déterminant de taille 4 se ramène à des déterminants de taille 3, à condition de bien choisir la ligne ou la colonne. Et avec un paramètre, on factorise avant de développer.`,
  avant: [["Équations produit nul", "produit-nul"], ["Démontrer par récurrence", "recurrence"]],
  vignette: "cofacteursfig",
  blocs: [
    { type: "def", titre: "Développer suivant une ligne ou une colonne", figure: "cofacteursfig",
      texte: T`Soit $A\in\mathcal{M}_n(\mathbb{K})$. On note $\Delta_{i,j}$ le déterminant obtenu en supprimant la ligne $i$ et la colonne $j$ de $A$. Pour toute colonne $j$ :`,
      formule: T`\det(A)=\sum_{i=1}^{n}(-1)^{i+j}a_{i,j}\,\Delta_{i,j}`,
      suite: T`La même formule vaut suivant une ligne $i$, avec une somme sur $j$. Le nombre $(-1)^{i+j}\Delta_{i,j}$ est le <strong>cofacteur</strong> de $a_{i,j}$. Les signes alternent, avec un $+$ en haut à gauche. La démonstration n'est pas exigible.` },
    { type: "methode", titre: "Créer des zéros, puis développer",
      texte: T`On choisit la ligne ou la colonne qui a le plus de zéros. S'il n'y en a pas assez, on en fabrique avec des opérations.`,
      exemple: T`$\Delta=\begin{vmatrix}1&2&0&1\\0&1&3&2\\2&4&1&5\\0&2&0&1\end{vmatrix}$.`,
      etapes: [
        ["Des zéros", T`$L_3\leftarrow L_3-2L_1$ : la troisième ligne devient $(0,0,1,3)$.`],
        ["Première colonne", T`Il ne reste que le $1$ en haut : $\Delta=\begin{vmatrix}1&3&2\\0&1&3\\2&0&1\end{vmatrix}$.`],
        ["Taille 3", T`On développe suivant la première colonne : $1\times(1-0)+2\times(9-2)=15$.`]
      ] },
    { type: "methode", titre: "Factoriser avec un paramètre",
      texte: T`Quand la somme de chaque ligne est la même, on ajoute toutes les colonnes à la première : un facteur sort.`,
      exemple: T`$\Delta(m)=\begin{vmatrix}m&1&1\\1&m&1\\1&1&m\end{vmatrix}$. Pour quelles valeurs de $m$ est-il nul ?`,
      etapes: [
        [T`$C_1\leftarrow C_1+C_2+C_3$`, T`La première colonne vaut $m+2$ partout : $\Delta(m)=(m+2)\begin{vmatrix}1&1&1\\1&m&1\\1&1&m\end{vmatrix}$.`],
        [T`On retranche $L_1$ aux autres lignes`, T`$\Delta(m)=(m+2)\begin{vmatrix}1&1&1\\0&m-1&0\\0&0&m-1\end{vmatrix}=(m+2)(m-1)^2$.`],
        ["Conclure", T`$\Delta(m)=0$ pour $m=-2$ ou $m=1$. Pour les autres valeurs, la matrice est inversible.`]
      ] },
    { type: "thm", titre: "Déterminants par récurrence", colle: "le déterminant tridiagonal et sa relation de récurrence",
      enonce: T`Soit $D_n$ le déterminant de taille $n$ dont les coefficients valent $a$ sur la diagonale, $b$ juste au-dessus, $c$ juste en dessous, et $0$ ailleurs. Alors $D_{n+2}=a\,D_{n+1}-bc\,D_n$ pour $n\geqslant1$.`,
      note: T`On termine avec les suites récurrentes linéaires d'ordre $2$, à partir de $D_1=a$ et $D_2=a^2-bc$.`,
      demo: [
        [T`Développe $D_{n+2}$ suivant la première colonne. Combien de termes y a-t-il ?`, T`Deux : $a\,D_{n+1}$, et $-c\,M$, où $M$ s'obtient en supprimant la ligne $2$ et la colonne $1$.`, T`On développe $D_{n+2}$ suivant la première colonne, qui n'a que deux coefficients non nuls : $D_{n+2}=a\,D_{n+1}-c\,M$, où $M$ s'obtient en supprimant la ligne $2$ et la colonne $1$.`],
        [T`Quelle est la première ligne de $M$ ?`, T`$(b,0,\ldots,0)$. On développe suivant cette ligne : $M=b\,D_n$.`, T`La première ligne de $M$ est $(b,0,\ldots,0)$. On développe suivant cette ligne : $M=b\,D_n$, d'où la formule.`]
      ] },
    { type: "thm", mpsi: true, titre: "Déterminant de Vandermonde", colle: "le déterminant de Vandermonde",
      enonce: T`Soit $x_1,\ldots,x_n\in\mathbb{K}$, et $V(x_1,\ldots,x_n)$ le déterminant dont la ligne $i$ est $(1,x_i,x_i^2,\ldots,x_i^{n-1})$. Alors $V(x_1,\ldots,x_n)=\prod_{i<j}(x_j-x_i)$.`,
      note: T`Il est non nul si et seulement si les $x_i$ sont deux à deux distincts. On retrouve l'interpolation de Lagrange : un seul polynôme de degré au plus $n-1$ prend des valeurs données en $n$ points.`,
      demo: [
        [T`Si deux $x_i$ sont égaux, c'est évident : pourquoi ? Sinon, remplace $x_n$ par $X$. Qu'obtient-on ?`, T`Si deux $x_i$ sont égaux, deux lignes sont égales et tout est nul. Sinon, $P(X)=V(x_1,\ldots,x_{n-1},X)$ est un polynôme de degré au plus $n-1$ : il suffit de développer suivant la dernière ligne.`, T`Si deux $x_i$ sont égaux, deux lignes sont égales et les deux membres sont nuls. Sinon, $P(X)=V(x_1,\ldots,x_{n-1},X)$ est un polynôme de degré au plus $n-1$, comme on le voit en développant suivant la dernière ligne.`],
        [T`Quelles sont ses racines ? Et son coefficient de $X^{n-1}$ ?`, T`$x_1,\ldots,x_{n-1}$, car deux lignes sont alors égales. Le coefficient de $X^{n-1}$ est $V(x_1,\ldots,x_{n-1})$. Donc $P(X)=V(x_1,\ldots,x_{n-1})\prod_{i<n}(X-x_i)$.`, T`Il a pour racines $x_1,\ldots,x_{n-1}$, car deux lignes sont alors égales. Son coefficient de $X^{n-1}$ est $V(x_1,\ldots,x_{n-1})$. Donc $P(X)=V(x_1,\ldots,x_{n-1})\prod_{i<n}(X-x_i)$.`],
        [T`Conclus par récurrence.`, T`On remplace $X$ par $x_n$, et on applique la formule à $n-1$ nombres. Pour $n=2$, $V(x_1,x_2)=x_2-x_1$.`]
      ] },
    { type: "thm", mpsi: true, titre: "Comatrice", colle: T`$A\,\mathrm{Com}(A)^\top=\det(A)\,I_n$`,
      enonce: T`La <strong>comatrice</strong> $\mathrm{Com}(A)$ est la matrice des cofacteurs. On a $A\,\mathrm{Com}(A)^\top=\mathrm{Com}(A)^\top A=\det(A)\,I_n$. Si $A$ est inversible, $A^{-1}=\frac{1}{\det(A)}\mathrm{Com}(A)^\top$.`,
      demo: [
        [T`Quel est le coefficient $(i,i)$ de $A\,\mathrm{Com}(A)^\top$ ?`, T`$\sum_ka_{i,k}(-1)^{i+k}\Delta_{i,k}$ : c'est le développement de $\det(A)$ suivant la ligne $i$.`, T`Le coefficient $(i,i)$ de $A\,\mathrm{Com}(A)^\top$ est $\sum_ka_{i,k}(-1)^{i+k}\Delta_{i,k}$ : c'est le développement de $\det(A)$ suivant la ligne $i$.`],
        [T`Et le coefficient $(i,j)$, avec $i\neq j$ ?`, T`$\sum_ka_{i,k}(-1)^{j+k}\Delta_{j,k}$ : c'est le développement, suivant la ligne $j$, de la matrice où l'on a remplacé la ligne $j$ par la ligne $i$. Deux lignes sont égales : il est nul.`, T`Pour $i\neq j$, le coefficient $(i,j)$ est $\sum_ka_{i,k}(-1)^{j+k}\Delta_{j,k}$ : c'est le développement, suivant la ligne $j$, de la matrice où l'on a remplacé la ligne $j$ par la ligne $i$. Deux lignes sont égales : il est nul. L'autre égalité se montre avec les colonnes.`]
      ] },
    { type: "pieges", items: [
      ["Oublier les signes", T`Dans la deuxième ligne, les signes sont $-$, $+$, $-$, … Le coefficient en position $(2,1)$ est précédé d'un signe $-$.`],
      ["Développer trop tôt", T`En taille $4$, quatre déterminants de taille $3$ : une seule opération avant de développer en économise souvent trois.`],
      ["Diviser par un facteur qui peut être nul", T`Avec un paramètre, on <strong>factorise</strong>, on ne simplifie pas.`]
    ] }
  ],
  atoi: T`Calcule le déterminant de taille $n$ dont tous les coefficients valent $1$, sauf ceux de la diagonale, qui valent $1+a$.`
},
/* ================================================================== 13.8 */
{
  id: "determinant-endomorphisme", num: "13.8", titre: "Déterminant d'une famille, d'un endomorphisme", court: "Endomorphismes", duree: 30,
  accroche: T`Une matrice change quand on change de base. Son déterminant, lui, ne bouge pas. Il ne dépend donc que de l'endomorphisme, et il mesure de combien les aires sont multipliées.`,
  avant: [["Colinéarité", "colinearite"], ["Équation cartésienne d'une droite", "cartesiennes"]],
  vignette: "detendofig",
  blocs: [
    { type: "def", titre: "Déterminant d'une famille de vecteurs",
      texte: T`Soit $\mathcal{B}$ une base de $E$, de dimension $n$. Le déterminant d'une famille de $n$ vecteurs dans la base $\mathcal{B}$ est`,
      formule: T`\det{}_{\mathcal{B}}(x_1,\ldots,x_n)=\det\big(\mathrm{Mat}_{\mathcal{B}}(x_1,\ldots,x_n)\big)`,
      suite: T`Il dépend de la base $\mathcal{B}$ : on ne l'oublie pas dans la notation.` },
    { type: "thm", titre: "Reconnaître une base", colle: "une famille est une base si et seulement si son déterminant n'est pas nul",
      enonce: T`$(x_1,\ldots,x_n)$ est une base de $E$ si et seulement si $\det{}_{\mathcal{B}}(x_1,\ldots,x_n)\neq0$.`,
      demo: [
        [T`Soit $M$ la matrice de la famille dans $\mathcal{B}$. Quand la famille est-elle une base ?`, T`Elle a $n$ vecteurs : c'est une base si et seulement si elle est libre, donc si et seulement si $MX=0$ entraîne $X=0$.`, T`Soit $M$ la matrice de la famille dans $\mathcal{B}$. La famille a $n$ vecteurs : c'est une base si et seulement si elle est libre, donc si et seulement si $MX=0$ entraîne $X=0$.`],
        [T`Traduis sur $M$.`, T`$\mathrm{Ker}\,M=\{0\}$ équivaut à $M$ inversible, donc à $\det(M)\neq0$.`]
      ] },
    { type: "thm", titre: "Déterminant d'un endomorphisme", colle: "le déterminant d'un endomorphisme ne dépend pas de la base",
      enonce: T`Le déterminant de $\mathrm{Mat}_{\mathcal{B}}(u)$ ne dépend pas de la base $\mathcal{B}$ choisie : c'est le <strong>déterminant de $u$</strong>, noté $\det(u)$. On a $\det(\mathrm{id}_E)=1$, $\det(v\circ u)=\det(v)\det(u)$, et $u$ est un automorphisme si et seulement si $\det(u)\neq0$.`,
      note: T`Et alors $\det(u^{-1})=\frac{1}{\det(u)}$. Attention : $\det(\lambda u)=\lambda^n\det(u)$, où $n=\dim E$.`,
      demo: [
        [T`Dans une autre base, la matrice est $A'=P^{-1}AP$. Calcule son déterminant.`, T`$\det(A')=\det(P^{-1})\det(A)\det(P)=\frac{1}{\det(P)}\det(A)\det(P)=\det(A)$.`, T`Dans une autre base, la matrice est $A'=P^{-1}AP$, et $\det(A')=\det(P^{-1})\det(A)\det(P)=\frac{1}{\det(P)}\det(A)\det(P)=\det(A)$.`],
        [T`D'où viennent les autres propriétés ?`, T`Des matrices : celle de $v\circ u$ est le produit $BA$, et $u$ est bijectif si et seulement si $A$ est inversible.`, T`Les autres propriétés viennent de celles des matrices : la matrice de $v\circ u$ est le produit $BA$, et $u$ est bijectif si et seulement si $A$ est inversible.`]
      ] },
    { type: "def", titre: "Ce que mesure le déterminant", figure: "detendofig",
      texte: T`Soit $u$ un endomorphisme de $\mathbb{R}^2$. L'image du carré construit sur $e_1$ et $e_2$ est le parallélogramme construit sur $u(e_1)$ et $u(e_2)$, d'aire $|\det(u)|$. De même, l'aire de toute figure simple est multipliée par $|\det(u)|$ :`,
      formule: T`\text{aire}\big(u(D)\big)=|\det(u)|\times\text{aire}(D)`,
      suite: T`Le signe dit si $u$ conserve l'orientation ($+$) ou la renverse ($-$). Dans $\mathbb{R}^3$, on remplace l'aire par le volume.` },
    { type: "methode", titre: "Choisir la base qui simplifie",
      texte: T`Le déterminant ne dépend pas de la base : on prend celle où la matrice est la plus simple, souvent triangulaire.`,
      exemple: T`Déterminant de $u:P\mapsto P(2X)$ sur $\mathbb{R}_n[X]$, puis d'une symétrie $s$ par rapport à $F$ parallèlement à $G$.`,
      etapes: [
        [T`Pour $u$`, T`$u(X^k)=2^kX^k$ : dans la base canonique, la matrice est diagonale. $\det(u)=2^0\times2^1\times\cdots\times2^n=2^{\frac{n(n+1)}{2}}$.`],
        [T`Pour $s$`, T`Dans une base de $F$ suivie d'une base de $G$, la matrice est diagonale, avec $\dim F$ fois $1$ et $\dim G$ fois $-1$. $\det(s)=(-1)^{\dim G}$.`]
      ] },
    { type: "pieges", items: [
      ["Prendre deux bases différentes", T`Le déterminant de $u$ se calcule avec la <strong>même</strong> base au départ et à l'arrivée. Sinon, on peut obtenir un autre nombre.`],
      [T`Parler du déterminant de $u\in\mathcal{L}(E,F)$`, T`Il n'existe que pour un endomorphisme, donc quand $E=F$.`],
      ["Oublier la dimension", T`$\det(-\mathrm{id})=(-1)^n$ : c'est $1$ en dimension $2$, et $-1$ en dimension $3$.`]
    ] }
  ],
  atoi: T`$u$ est un endomorphisme de $\mathbb{R}^3$ tel que $u\circ u=-\mathrm{id}$. Que dire de $\det(u)^2$ ? Un tel endomorphisme existe-t-il ?`
},
/* ================================================================== 13.9 */
{
  id: "groupe-symetrique", num: "13.9", mpsi: true, titre: "Groupe symétrique et signature", court: "Signature", duree: 35,
  accroche: T`Mélanger un jeu de cartes, c'est appliquer une permutation. On peut toujours la réaliser en échangeant des cartes deux par deux, de mille façons. Mais la parité du nombre d'échanges, elle, est imposée.`,
  avant: [["Dénombrement", "denombrement"], ["Multiples, diviseurs, parité", "multiples"]],
  vignette: "croisementsfig",
  blocs: [
    { type: "def", titre: "Permutations et cycles",
      texte: T`$S_n$ est le groupe des permutations de $\{1,\ldots,n\}$, pour la composition. Il a $n!$ éléments. Le <strong>cycle</strong> $(a_1\ a_2\ \cdots\ a_p)$, où les $a_i$ sont distincts, envoie $a_1$ sur $a_2$, $a_2$ sur $a_3$, …, $a_p$ sur $a_1$, et ne bouge pas les autres. Sa longueur est $p\geqslant2$.`,
      suite: T`Une <strong>transposition</strong> est un cycle de longueur $2$ : $(i\ j)$ échange $i$ et $j$. Deux cycles sont disjoints s'ils ne déplacent aucun élément en commun : ils commutent alors.` },
    { type: "thm", titre: "Décomposition en cycles disjoints", colle: "la décomposition d'une permutation en cycles disjoints, sur un exemple",
      enonce: T`Toute permutation est un produit de cycles disjoints, d'une seule façon à l'ordre près. La démonstration n'est pas exigible ; il faut savoir décomposer.`,
      note: T`On compose de droite à gauche. Pour des cycles disjoints, l'ordre n'a pas d'importance.`,
      demo: [
        [T`$\sigma=\begin{pmatrix}1&2&3&4&5&6\\3&5&6&4&2&1\end{pmatrix}$. Pars de $1$ et suis ses images.`, T`$1\mapsto3\mapsto6\mapsto1$ : un premier cycle, $(1\ 3\ 6)$.`, T`Exemple : $\sigma=\begin{pmatrix}1&2&3&4&5&6\\3&5&6&4&2&1\end{pmatrix}$. On part de $1$ : $1\mapsto3\mapsto6\mapsto1$, d'où un premier cycle, $(1\ 3\ 6)$.`],
        [T`Prends le plus petit élément qui n'est pas encore apparu, et recommence.`, T`$2\mapsto5\mapsto2$ : le cycle $(2\ 5)$. Enfin, $4$ est fixe. $\sigma=(1\ 3\ 6)(2\ 5)$.`, T`On recommence avec $2$ : $2\mapsto5\mapsto2$, d'où le cycle $(2\ 5)$. Enfin, $4$ est fixe. Donc $\sigma=(1\ 3\ 6)(2\ 5)$.`]
      ] },
    { type: "thm", titre: "Décomposition en transpositions", colle: "toute permutation est un produit de transpositions",
      enonce: T`Toute permutation est un produit de transpositions. Plus précisément, $(a_1\ a_2\ \cdots\ a_p)=(a_1\ a_2)(a_2\ a_3)\cdots(a_{p-1}\ a_p)$.`,
      demo: [
        [T`Applique le membre de droite à $a_k$, avec $k<p$. Quelles transpositions agissent ?`, T`De droite à gauche : la première qui déplace $a_k$ est $(a_k\ a_{k+1})$, qui l'envoie sur $a_{k+1}$. Les suivantes ne contiennent pas $a_{k+1}$. On obtient $a_{k+1}$.`, T`On applique le membre de droite à $a_k$, avec $k<p$, de droite à gauche. La première transposition qui déplace $a_k$ est $(a_k\ a_{k+1})$, qui l'envoie sur $a_{k+1}$. Les suivantes ne contiennent pas $a_{k+1}$ : on obtient $a_{k+1}$.`],
        [T`Et à $a_p$ ?`, T`$a_p\mapsto a_{p-1}\mapsto\cdots\mapsto a_1$ : on obtient $a_1$. Les deux membres sont égaux. Comme toute permutation est un produit de cycles, c'est aussi un produit de transpositions.`, T`Pour $a_p$ : $a_p\mapsto a_{p-1}\mapsto\cdots\mapsto a_1$. Les deux membres sont donc égaux. Comme toute permutation est un produit de cycles, c'est aussi un produit de transpositions.`]
      ] },
    { type: "def", titre: "Signature", figure: "croisementsfig",
      texte: T`Il existe un unique morphisme de groupes $\varepsilon:S_n\to\{-1,1\}$ qui vaut $-1$ sur toutes les transpositions. C'est la <strong>signature</strong>. L'existence est admise. Si $\sigma$ est un produit de $m$ transpositions :`,
      formule: T`\varepsilon(\sigma)=(-1)^m`,
      suite: T`La parité de $m$ ne dépend donc pas de la décomposition. Un cycle de longueur $p$ a pour signature $(-1)^{p-1}$. On peut aussi compter les <strong>inversions</strong>, c'est-à-dire les couples $i<j$ avec $\sigma(i)>\sigma(j)$ : s'il y en a $N$, $\varepsilon(\sigma)=(-1)^N$.` },
    { type: "def", titre: "La formule développée du déterminant",
      texte: T`En développant par linéarité, on obtient pour $A\in\mathcal{M}_n(\mathbb{K})$ :`,
      formule: T`\det(A)=\sum_{\sigma\in S_n}\varepsilon(\sigma)\prod_{j=1}^{n}a_{\sigma(j),j}`,
      suite: T`Il y a $n!$ termes : un coefficient par ligne et par colonne. Pour $n=3$, c'est la règle de Sarrus. Cette formule sert à démontrer, pas à calculer.` },
    { type: "methode", titre: "Trouver une signature",
      texte: T`On décompose en cycles disjoints, et on multiplie les signatures : $-1$ pour chaque cycle de longueur <strong>paire</strong>.`,
      exemple: T`Signature de $\sigma=(1\ 4\ 2\ 7)(3\ 5)(6\ 8\ 9)$.`,
      etapes: [
        ["Longueurs", T`$4$, $2$ et $3$.`],
        ["Signatures", T`$(-1)^{4-1}=-1$, $(-1)^{2-1}=-1$ et $(-1)^{3-1}=1$.`],
        ["Produit", T`$\varepsilon(\sigma)=(-1)(-1)\times1=1$ : $\sigma$ est un produit d'un nombre pair de transpositions.`]
      ] },
    { type: "pieges", items: [
      ["Se tromper sur la parité", T`Un cycle de longueur $3$ est un produit de $2$ transpositions : sa signature est $+1$.`],
      ["Composer dans le mauvais sens", T`$(1\ 2)(2\ 3)$ envoie $3$ sur $2$, puis sur $1$ : c'est $(1\ 2\ 3)$. Dans l'autre ordre, on obtient $(1\ 3\ 2)$.`],
      ["Compter les éléments au lieu des cycles", T`Un cycle de longueur $4$ déplace $4$ éléments, mais demande $3$ transpositions.`]
    ] }
  ],
  atoi: T`Combien $S_n$ a-t-il de permutations de signature $1$, pour $n\geqslant2$ ? Aide-toi de l'application $\sigma\mapsto(1\ 2)\circ\sigma$.`
}
];
