"use strict";
/* Fiches de cours du chapitre 28 (deuxième année) : endomorphismes euclidiens. Format décrit en tête de cours-suites.js.
   Communes à tous : 28.1, 28.2, 28.3, 28.6 (en PT : matrices symétriques seulement), 28.7 (en PT : admis), 28.8. MP, PSI, PT : 28.4 (absente en PC).
   MP seulement : 28.5 (adjoint), 28.10 (réduction en dimension n). MP, PC, PSI : 28.9 (positifs). */
const COURS_EUCLIDIENS = [
/* ================================================================== 28.1 */
{
  id: "isometries", num: "28.1", titre: "Isométries vectorielles", court: "Isométries", duree: 40,
  accroche: T`Tourner une feuille, la regarder dans un miroir : les longueurs ne changent pas. Et les angles ? On ne demande rien pour eux. Ils sont pourtant conservés, sans avoir été invités.`,
  avant: [["Produit scalaire", "produit-scalaire"], ["Bases orthonormées", "bases-orthonormees"], ["Supplémentaire orthogonal", "supplementaire-orthogonal"]],
  vignette: "isofig",
  blocs: [
    { type: "def", titre: "Isométrie vectorielle", figure: "isofig",
      texte: T`Dans tout le chapitre, $E$ est un espace <strong>euclidien</strong> de dimension $n\geqslant1$. Une <strong>isométrie vectorielle</strong> de $E$ est un endomorphisme $u$ de $E$ qui conserve la norme :`,
      formule: T`\forall x\in E,\quad\|u(x)\|=\|x\|`,
      suite: T`On note $\mathrm{O}(E)$ l'ensemble des isométries vectorielles de $E$. On dit aussi « automorphisme orthogonal », mais le programme préfère « isométrie ».` },
    { type: "thm", titre: "Le produit scalaire est conservé", colle: "une isométrie conserve le produit scalaire",
      enonce: T`Soit $u\in\mathcal{L}(E)$. $u$ est une isométrie si et seulement si, pour tous $x,y\in E$, $\langle u(x),u(y)\rangle=\langle x,y\rangle$.`,
      demo: [
        [T`Comment écrire $\langle x,y\rangle$ avec des normes seulement ?`, T`$\langle x,y\rangle=\frac12\left(\|x+y\|^2-\|x\|^2-\|y\|^2\right)$.`, T`Supposons que $u$ conserve la norme. On utilise l'identité de polarisation : $\langle x,y\rangle=\frac12\left(\|x+y\|^2-\|x\|^2-\|y\|^2\right)$.`],
        [T`Applique-la à $u(x)$ et $u(y)$.`, T`$u(x)+u(y)=u(x+y)$ : les trois normes sont conservées, donc le produit scalaire aussi.`, T`Comme $u(x)+u(y)=u(x+y)$, les normes de $u(x)+u(y)$, de $u(x)$ et de $u(y)$ sont celles de $x+y$, de $x$ et de $y$. Donc $\langle u(x),u(y)\rangle=\langle x,y\rangle$.`],
        [T`Et la réciproque ?`, T`On prend $y=x$.`, T`Réciproquement, si $u$ conserve le produit scalaire, on prend $y=x$ : $\|u(x)\|^2=\|x\|^2$, et $u$ est une isométrie.`]
      ] },
    { type: "thm", titre: "L'image d'une base orthonormée", colle: "la caractérisation d'une isométrie par l'image d'une base orthonormée",
      enonce: T`Soit $u\in\mathcal{L}(E)$ et $(e_1,\ldots,e_n)$ une base orthonormée de $E$. $u$ est une isométrie si et seulement si $\big(u(e_1),\ldots,u(e_n)\big)$ est une base orthonormée de $E$.`,
      demo: [
        [T`Si $u$ est une isométrie, que valent les $\langle u(e_i),u(e_j)\rangle$ ?`, T`Les $\langle e_i,e_j\rangle$ : $1$ si $i=j$, $0$ sinon.`, T`Si $u$ est une isométrie, $\langle u(e_i),u(e_j)\rangle=\langle e_i,e_j\rangle$. La famille $\big(u(e_i)\big)$ est orthonormée, donc libre, et elle a $n$ vecteurs : c'est une base orthonormée.`],
        [T`Réciproquement, calcule $\|u(x)\|^2$ avec $x=\sum x_ie_i$.`, T`$u(x)=\sum x_iu(e_i)$, donc $\|u(x)\|^2=\sum x_i^2=\|x\|^2$.`, T`Réciproquement, soit $x=x_1e_1+\cdots+x_ne_n$. Alors $u(x)=x_1u(e_1)+\cdots+x_nu(e_n)$. Les deux bases sont orthonormées, donc $\|u(x)\|^2=x_1^2+\cdots+x_n^2=\|x\|^2$.`]
      ] },
    { type: "thm", titre: "L'orthogonal d'un sous-espace stable", colle: T`si $F$ est stable par une isométrie $u$, alors $F^\perp$ est stable par $u$`,
      enonce: T`Soit $u$ une isométrie de $E$ et $F$ un sous-espace stable par $u$. Alors $F^\perp$ est stable par $u$.`,
      demo: [
        [T`$u(F)\subset F$. Montre que c'est une égalité.`, T`$u$ est injective : $\dim u(F)=\dim F$.`, T`Une isométrie est injective : si $u(x)=0$, alors $\|x\|=\|u(x)\|=0$. Donc $\dim u(F)=\dim F$. Comme $u(F)\subset F$, on a $u(F)=F$.`],
        [T`Soit $x\in F^\perp$ et $y\in F$. Comment calculer $\langle u(x),y\rangle$ ?`, T`On écrit $y=u(z)$, avec $z\in F$ : $\langle u(x),u(z)\rangle=\langle x,z\rangle=0$.`, T`Soit $x\in F^\perp$ et $y\in F$. Il existe $z\in F$ tel que $y=u(z)$. Alors $\langle u(x),y\rangle=\langle u(x),u(z)\rangle=\langle x,z\rangle=0$. C'est vrai pour tout $y\in F$ : $u(x)\in F^\perp$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Une isométrie est <strong>bijective</strong>. La composée de deux isométries et la réciproque d'une isométrie sont des isométries : $\mathrm{O}(E)$ est un groupe pour la composition.`,
      T`Les seules valeurs propres réelles possibles sont $1$ et $-1$ : si $u(x)=\lambda x$ avec $x\neq0$, alors $|\lambda|\,\|x\|=\|x\|$.`,
      T`<strong>Symétrie orthogonale</strong> par rapport à $F$ : $s(x)=x$ si $x\in F$, et $s(x)=-x$ si $x\in F^\perp$. C'est une isométrie. Si $F$ est un hyperplan, $s$ est une <strong>réflexion</strong>.`,
      T`Si $a$ est un vecteur <strong>unitaire</strong>, la réflexion par rapport à $\mathrm{Vect}(a)^\perp$ est $s(x)=x-2\langle x,a\rangle a$.`
    ] },
    { type: "methode", titre: "Écrire une réflexion",
      texte: T`On part d'un vecteur normal $a$ à l'hyperplan. S'il n'est pas unitaire, on divise par $\|a\|^2$ : $s(x)=x-2\frac{\langle x,a\rangle}{\|a\|^2}a$.`,
      exemple: T`Dans $\mathbb{R}^3$, donner l'image de $x=(1,2,6)$ par la réflexion par rapport au plan d'équation $x_1+x_2+x_3=0$.`,
      etapes: [
        ["Vecteur normal", T`$a=(1,1,1)$, avec $\|a\|^2=3$.`],
        ["Appliquer la formule", T`$\langle x,a\rangle=9$, donc $s(x)=x-2\times\frac93a=(1,2,6)-6(1,1,1)=(-5,-4,0)$.`],
        ["Contrôler", T`$\|x\|^2=1+4+36=41$ et $\|s(x)\|^2=25+16+0=41$.`]
      ] },
    { type: "pieges", items: [
      ["Vérifier la norme sur une base seulement", T`Avec $u(e_1)=e_1$ et $u(e_2)=e_1$, les normes des vecteurs de la base sont conservées, mais $u(e_1-e_2)=0$. Il faut que l'image soit une base <strong>orthonormée</strong>.`],
      ["Confondre projection et isométrie", T`Une projection orthogonale raccourcit : $\|p(x)\|\leqslant\|x\|$. Sauf $\mathrm{Id}_E$, aucune projection n'est une isométrie.`],
      ["Oublier que la norme compte", T`Une application peut être une isométrie pour un produit scalaire, et pas pour un autre. Dans $\mathbb{R}^n$, sans précision, on prend le produit scalaire canonique.`]
    ] }
  ],
  atoi: T`Soit $u$ une isométrie de $E$ telle que $u\circ u=\mathrm{Id}_E$. Montre que $\mathrm{Ker}(u-\mathrm{Id}_E)$ et $\mathrm{Ker}(u+\mathrm{Id}_E)$ sont orthogonaux. Que peux-tu dire de $u$ ?`
},
/* ================================================================== 28.2 */
{
  id: "matrices-orthogonales", num: "28.2", titre: "Matrices orthogonales", court: "Matrices orthogonales", duree: 40,
  accroche: T`Inverser une matrice est long. Il existe une famille de matrices pour laquelle c'est gratuit : on échange les lignes et les colonnes, et c'est fini. Ce sont exactement les matrices des isométries.`,
  avant: [["Isométries vectorielles", "isometries"], ["Transposée, matrices symétriques", "transposee"], ["Propriétés du déterminant", "proprietes-determinant"]],
  vignette: "orthomatfig",
  blocs: [
    { type: "def", titre: "Matrice orthogonale", figure: "orthomatfig",
      texte: T`Une matrice $A\in\mathcal{M}_n(\mathbb{R})$ est <strong>orthogonale</strong> si`,
      formule: T`A^\top A=I_n`,
      suite: T`Le coefficient $(i,j)$ de $A^\top A$ est le produit scalaire des colonnes $C_i$ et $C_j$. Donc $A$ est orthogonale si et seulement si ses colonnes forment une base <strong>orthonormée</strong> de $\mathbb{R}^n$. On note $\mathrm{O}_n(\mathbb{R})$ l'ensemble de ces matrices.` },
    { type: "thm", titre: "Colonnes, lignes, inverse", colle: "les caractérisations d'une matrice orthogonale par ses colonnes, par ses lignes et par son inverse",
      enonce: T`Pour $A\in\mathcal{M}_n(\mathbb{R})$, ces propriétés sont équivalentes : $A^\top A=I_n$ ; $A$ est inversible et $A^{-1}=A^\top$ ; $AA^\top=I_n$ ; les colonnes de $A$ sont orthonormées ; les lignes de $A$ sont orthonormées.`,
      demo: [
        [T`Pourquoi $A^\top A=I_n$ donne-t-il aussi $AA^\top=I_n$ ?`, T`Pour des matrices carrées, un inverse d'un côté est un inverse des deux côtés.`, T`$A$ et $A^\top$ sont carrées. Si $A^\top A=I_n$, alors $A$ est inversible, d'inverse $A^\top$, donc $AA^\top=I_n$. Le raisonnement est le même dans l'autre sens : les trois premières propriétés sont équivalentes.`],
        [T`Que lit-on dans $A^\top A$, puis dans $AA^\top$ ?`, T`Les produits scalaires des colonnes, puis ceux des lignes.`, T`Le coefficient $(i,j)$ de $A^\top A$ est $\sum_ka_{k,i}a_{k,j}$, produit scalaire des colonnes $i$ et $j$. Celui de $AA^\top$ est $\sum_ka_{i,k}a_{j,k}$, produit scalaire des lignes $i$ et $j$. Dire que ces matrices valent $I_n$, c'est dire que ces familles sont orthonormées.`]
      ] },
    { type: "thm", titre: "Matrice d'une isométrie", colle: "un endomorphisme est une isométrie si et seulement si sa matrice dans une base orthonormée est orthogonale",
      enonce: T`Soit $\mathcal{B}$ une base <strong>orthonormée</strong> de $E$, $u\in\mathcal{L}(E)$ et $A=\mathrm{Mat}_{\mathcal{B}}(u)$. $u$ est une isométrie si et seulement si $A$ est orthogonale.`,
      demo: [
        [T`Que représentent les colonnes de $A$ ?`, T`Les coordonnées de $u(e_j)$ dans $\mathcal{B}$.`, T`La colonne $C_j$ de $A$ contient les coordonnées de $u(e_j)$ dans la base orthonormée $\mathcal{B}$. Donc $\langle u(e_i),u(e_j)\rangle=C_i^\top C_j$.`],
        [T`Conclus avec la fiche précédente.`, T`$u$ est une isométrie si et seulement si $\big(u(e_j)\big)$ est orthonormée, donc si et seulement si les colonnes le sont.`, T`$u$ est une isométrie si et seulement si $\big(u(e_1),\ldots,u(e_n)\big)$ est orthonormée, c'est-à-dire si et seulement si les colonnes de $A$ sont orthonormées : $A\in\mathrm{O}_n(\mathbb{R})$.`]
      ] },
    { type: "thm", titre: "Déterminant", colle: T`le déterminant d'une matrice orthogonale vaut $1$ ou $-1$`,
      enonce: T`Si $A\in\mathrm{O}_n(\mathbb{R})$, alors $\det(A)=1$ ou $\det(A)=-1$. On note $\mathrm{SO}_n(\mathbb{R})$ l'ensemble des matrices orthogonales de déterminant $1$.`,
      note: T`Une isométrie de déterminant $1$ est dite <strong>directe</strong>, une isométrie de déterminant $-1$ <strong>indirecte</strong>. Une réflexion est toujours indirecte.`,
      demo: [
        [T`Calcule le déterminant des deux membres de $A^\top A=I_n$.`, T`$\det(A^\top)\det(A)=\det(A)^2=1$.`, T`$A^\top A=I_n$, donc $\det(A^\top)\det(A)=1$. Or $\det(A^\top)=\det(A)$ : $\det(A)^2=1$, et $\det(A)=\pm1$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`La matrice de passage d'une base orthonormée à une base orthonormée est orthogonale. La formule de changement de base devient $A'=P^\top AP$ : plus d'inverse à calculer.`,
      T`Un produit de matrices orthogonales est orthogonal, la transposée d'une matrice orthogonale aussi. $\mathrm{O}_n(\mathbb{R})$ et $\mathrm{SO}_n(\mathbb{R})$ sont des groupes pour la multiplication.`,
      T`Tous les coefficients d'une matrice orthogonale sont compris entre $-1$ et $1$ : chaque colonne est de norme $1$.`,
      T`Si $A\in\mathrm{O}_n(\mathbb{R})$, $\|AX\|=\|X\|$ pour toute colonne $X$.`
    ] },
    { type: "methode", titre: "Reconnaître une matrice orthogonale",
      texte: T`On met le facteur commun devant, puis on calcule les normes des colonnes et leurs produits scalaires deux à deux. Pour une taille $3$ : trois normes, trois produits scalaires. Le déterminant se trouve en comparant un seul coefficient à son cofacteur.`,
      exemple: T`La matrice $A=\frac13\begin{pmatrix}2&-1&2\\2&2&-1\\-1&2&2\end{pmatrix}$ est-elle orthogonale ? Donner $A^{-1}$ et $\det A$.`,
      etapes: [
        ["Normes", T`Chaque colonne de $3A$ a pour norme au carré $4+4+1=9$ : celles de $A$ sont unitaires.`],
        ["Produits scalaires", T`Pour $3A$ : $-2+4-2=0$, $4-2-2=0$ et $-2-2+4=0$. Donc $A\in\mathrm{O}_3(\mathbb{R})$, et $A^{-1}=A^\top$.`],
        ["Déterminant", T`$A^{-1}=\det(A)\,\mathrm{Com}(A)^\top$, donc $A=\det(A)\,\mathrm{Com}(A)$. Le cofacteur $(1,1)$ de $A$ vaut $\frac19(4+2)=\frac23$, et $a_{1,1}=\frac23$ : $\det A=1$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier que les colonnes doivent être unitaires", T`$\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ a des colonnes orthogonales, mais elle n'est pas orthogonale. Il faut la diviser par $\sqrt2$.`],
      ["Croire que déterminant 1 suffit", T`$\begin{pmatrix}2&0\\0&\frac12\end{pmatrix}$ a pour déterminant $1$, et n'est pas orthogonale. La réciproque du théorème est fausse.`],
      ["Prendre une base quelconque", T`Dans une base non orthonormée, la matrice d'une isométrie n'a aucune raison d'être orthogonale.`]
    ] }
  ],
  atoi: T`Soit $A\in\mathrm{O}_n(\mathbb{R})$ triangulaire supérieure. Que vaut $A^{-1}$, de deux façons ? Quelles sont les matrices qui conviennent ? Combien y en a-t-il ?`
},
/* ================================================================== 28.3 */
{
  id: "isometries-plan", num: "28.3", titre: "Les isométries du plan", court: "Isométries du plan", duree: 40,
  accroche: T`Dans le plan, il n'y a que deux sortes d'isométries : on tourne, ou on se regarde dans un miroir. Et deux miroirs, l'un après l'autre, donnent une rotation. Essaie avec deux glaces : ton image n'est plus inversée.`,
  avant: [["Matrices orthogonales", "matrices-orthogonales"], ["Formules d'addition et de duplication", "formules-trigo"]],
  vignette: "miroirsfig",
  blocs: [
    { type: "def", titre: "Rotations et réflexions", figure: "miroirsfig",
      texte: T`<strong>Orienter</strong> le plan $E$, c'est choisir une base orthonormée et la déclarer <strong>directe</strong>. Une autre base orthonormée est directe si la matrice de passage a pour déterminant $1$, et indirecte sinon. Pour $\theta\in\mathbb{R}$, on pose`,
      formule: T`R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\qquad S(\theta)=\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}`,
      suite: T`$R(\theta)$ est la matrice de la <strong>rotation</strong> d'angle $\theta$, et $S(\theta)$ celle de la <strong>réflexion</strong> par rapport à la droite d'angle polaire $\frac\theta2$. La figure compose deux réflexions.` },
    { type: "thm", titre: "Il n'y en a pas d'autres", colle: T`la description des matrices de $\mathrm{O}_2(\mathbb{R})$`,
      enonce: T`$\mathrm{O}_2(\mathbb{R})$ est formé des matrices $R(\theta)$, de déterminant $1$, et des matrices $S(\theta)$, de déterminant $-1$, avec $\theta\in\mathbb{R}$.`,
      demo: [
        [T`Que peut-on dire de la première colonne d'une matrice orthogonale $A$ ?`, T`Elle est unitaire : c'est $(\cos\theta,\sin\theta)$ pour un réel $\theta$.`, T`Soit $A\in\mathrm{O}_2(\mathbb{R})$. Sa première colonne est unitaire : il existe $\theta\in\mathbb{R}$ tel qu'elle soit $(\cos\theta,\sin\theta)$.`],
        [T`Et la seconde ?`, T`Elle est unitaire et orthogonale à la première : $(-\sin\theta,\cos\theta)$, ou son opposé.`, T`La seconde colonne est orthogonale à la première : elle est colinéaire à $(-\sin\theta,\cos\theta)$. Elle est unitaire : c'est ce vecteur, ou son opposé. On obtient $R(\theta)$ ou $S(\theta)$.`],
        [T`Les déterminants ?`, T`$\cos^2\theta+\sin^2\theta=1$ et $-\cos^2\theta-\sin^2\theta=-1$.`, T`$\det R(\theta)=\cos^2\theta+\sin^2\theta=1$ et $\det S(\theta)=-\cos^2\theta-\sin^2\theta=-1$. Réciproquement, les colonnes de ces matrices sont orthonormées : elles sont orthogonales.`]
      ] },
    { type: "thm", titre: "Composer", colle: "la composée de deux rotations, puis de deux réflexions du plan",
      enonce: T`Pour tous réels $\alpha$ et $\beta$, $R(\alpha)R(\beta)=R(\alpha+\beta)$ : les rotations du plan <strong>commutent</strong>. Et $S(\alpha)S(\beta)=R(\alpha-\beta)$ : la composée de deux réflexions est une rotation.`,
      demo: [
        [T`Calcule la première colonne de $R(\alpha)R(\beta)$.`, T`$\cos\alpha\cos\beta-\sin\alpha\sin\beta$ en haut, $\sin\alpha\cos\beta+\cos\alpha\sin\beta$ en bas, soit $\big(\cos(\alpha+\beta),\sin(\alpha+\beta)\big)$.`, T`La première colonne de $R(\alpha)R(\beta)$ est $\big(\cos(\alpha+\beta),\sin(\alpha+\beta)\big)$, d'après les formules d'addition. Ce produit est orthogonal, de déterminant $1$ : c'est $R(\alpha+\beta)$. Comme $\alpha+\beta=\beta+\alpha$, les rotations commutent.`],
        [T`Même question avec $S(\alpha)S(\beta)$.`, T`$\cos\alpha\cos\beta+\sin\alpha\sin\beta$ en haut, $\sin\alpha\cos\beta-\cos\alpha\sin\beta$ en bas, et le déterminant vaut $1$.`, T`La première colonne de $S(\alpha)S(\beta)$ est $\big(\cos(\alpha-\beta),\sin(\alpha-\beta)\big)$. Le déterminant vaut $(-1)\times(-1)=1$ : c'est $R(\alpha-\beta)$.`]
      ] },
    { type: "thm", titre: "Classification", colle: "la classification des isométries d'un plan euclidien",
      enonce: T`Une isométrie directe d'un plan euclidien orienté est une rotation, de même matrice $R(\theta)$ dans toutes les bases orthonormées directes. Une isométrie indirecte est une réflexion.`,
      demo: [
        [T`Pourquoi la matrice d'une rotation ne dépend-elle pas de la base directe choisie ?`, T`La matrice de passage est une rotation $P$, qui commute avec $R(\theta)$.`, T`Entre deux bases orthonormées directes, la matrice de passage $P$ est dans $\mathrm{SO}_2(\mathbb{R})$. Elle commute avec $R(\theta)$, donc $P^{-1}R(\theta)P=R(\theta)$.`],
        [T`Montre que $S(\theta)$ est la matrice d'une réflexion.`, T`Elle fixe $\left(\cos\frac\theta2,\sin\frac\theta2\right)$ et change en son opposé le vecteur orthogonal.`, T`Soit $f_1=\left(\cos\frac\theta2,\sin\frac\theta2\right)$ et $f_2=\left(-\sin\frac\theta2,\cos\frac\theta2\right)$, qui forment une base orthonormée. Avec les formules d'addition, $S(\theta)f_1=f_1$ et $S(\theta)f_2=-f_2$ : c'est la réflexion par rapport à $\mathrm{Vect}(f_1)$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$R(\theta)^{-1}=R(-\theta)$ et $R(\theta)^k=R(k\theta)$. Une réflexion est sa propre réciproque.`,
      T`$\mathrm{tr}\,R(\theta)=2\cos\theta$ et $\mathrm{tr}\,S(\theta)=0$.`,
      T`Pour $x$ et $y$ unitaires, il existe une unique rotation telle que $r(x)=y$. Son angle est l'<strong>angle orienté</strong> de $x$ vers $y$ : $\cos\theta=\langle x,y\rangle$ et $\sin\theta=\det(x,y)$, dans une base orthonormée directe.`,
      T`Avec l'affixe $z$, la rotation d'angle $\theta$ s'écrit $z\mapsto e^{i\theta}z$, et la réflexion $z\mapsto e^{i\theta}\overline z$.`
    ] },
    { type: "methode", titre: "Reconnaître une isométrie du plan",
      texte: T`On vérifie que la matrice est orthogonale, puis on calcule le déterminant. S'il vaut $1$, on lit l'angle dans la première colonne. S'il vaut $-1$, on cherche les vecteurs fixes pour trouver l'axe.`,
      exemple: T`Reconnaître l'endomorphisme de matrice $A=\frac15\begin{pmatrix}3&4\\4&-3\end{pmatrix}$.`,
      etapes: [
        ["Orthogonale", T`$3^2+4^2=25$ et $3\times4+4\times(-3)=0$ : les colonnes de $A$ sont orthonormées.`],
        ["Déterminant", T`$\frac{1}{25}(-9-16)=-1$ : c'est une réflexion.`],
        ["Axe", T`$AX=X$ donne $3x+4y=5x$, soit $x=2y$ : l'axe est la droite dirigée par $(2,1)$.`]
      ] },
    { type: "pieges", items: [
      [T`Lire l'axe d'angle $\theta$ dans $S(\theta)$`, T`L'axe fait un angle $\frac\theta2$, et non $\theta$. Avec $\theta=\frac\pi2$, on trouve $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ : l'axe est la droite $y=x$, d'angle $\frac\pi4$.`],
      ["Donner l'angle avec le cosinus seul", T`$\cos\theta=\frac12$ laisse deux possibilités. Le signe du sinus décide : il se lit en bas à gauche de $R(\theta)$.`],
      ["Croire que les réflexions commutent", T`$S(\alpha)S(\beta)=R(\alpha-\beta)$ et $S(\beta)S(\alpha)=R(\beta-\alpha)$ : les deux rotations sont réciproques l'une de l'autre.`]
    ] }
  ],
  atoi: T`On compose la réflexion par rapport à la droite d'angle $\frac\pi3$, puis celle par rapport à la droite d'angle $\frac\pi2$. Quelle isométrie obtiens-tu ? Et dans l'autre ordre ?`
},
/* ================================================================== 28.4 */
{
  id: "isometries-espace", num: "28.4", fil: ["mp", "psi", "pt"], titre: "Les rotations de l'espace", court: "Rotations de l'espace", duree: 45,
  accroche: T`Fais tourner un dé sur une face, puis sur une autre, puis encore. Aussi compliqué que soit le mouvement, tu aurais pu le faire d'un seul geste, autour d'un seul axe. Encore faut-il trouver lequel.`,
  avant: [["Les isométries du plan", "isometries-plan"], ["Valeurs propres et vecteurs propres", "elements-propres"]],
  vignette: "rotespacefig",
  blocs: [
    { type: "def", titre: "Rotation d'axe et d'angle donnés", figure: "rotespacefig",
      texte: T`$E$ est un espace euclidien orienté de dimension $3$. Soit $a$ un vecteur unitaire. Il oriente le plan $P=\mathrm{Vect}(a)^\perp$ : une base orthonormée $(f_1,f_2)$ de $P$ est directe si $(f_1,f_2,a)$ est directe. La <strong>rotation</strong> d'axe dirigé et orienté par $a$, et d'angle $\theta$, a pour matrice dans $(f_1,f_2,a)$`,
      formule: T`\begin{pmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{pmatrix}`,
      suite: T`Changer $a$ en $-a$ change $\theta$ en $-\theta$. Une rotation d'angle $\pi$ s'appelle un <strong>demi-tour</strong>.` },
    { type: "thm", titre: "Toute isométrie directe est une rotation", colle: "en dimension 3, toute isométrie directe est une rotation",
      enonce: T`Soit $E$ un espace euclidien de dimension $3$. Toute isométrie directe de $E$ est une rotation.`,
      demo: [
        [T`Montre que $1$ est valeur propre. Calcule $\det(A-I_3)$ en factorisant par $A$.`, T`$A-I_3=A(I_3-A^\top)$, donc $\det(A-I_3)=\det(I_3-A)=-\det(A-I_3)$.`, T`Soit $A\in\mathrm{SO}_3(\mathbb{R})$ la matrice de $u$ dans une base orthonormée. Comme $AA^\top=I_3$, $A-I_3=A(I_3-A^\top)=A(I_3-A)^\top$. Donc $\det(A-I_3)=1\times\det(I_3-A)=(-1)^3\det(A-I_3)$. Ce déterminant est nul : $1$ est valeur propre.`],
        [T`Soit $a$ un vecteur unitaire fixe. Que fait $u$ sur $P=\mathrm{Vect}(a)^\perp$ ?`, T`$P$ est stable, et $u$ y induit une isométrie du plan.`, T`Soit $a$ unitaire tel que $u(a)=a$. La droite $\mathrm{Vect}(a)$ est stable, donc $P=\mathrm{Vect}(a)^\perp$ aussi, et $u$ induit une isométrie $v$ du plan $P$.`],
        [T`Directe ou indirecte ?`, T`$\det(u)=1\times\det(v)$, donc $\det(v)=1$ : $v$ est une rotation de $P$.`, T`Dans une base orthonormée directe $(f_1,f_2,a)$, $\det(u)=\det(v)\times1$. Donc $\det(v)=1$ : $v$ est une rotation du plan $P$, et la matrice de $u$ a la forme annoncée.`]
      ] },
    { type: "thm", titre: "Trouver l'angle", colle: "l'angle d'une rotation de l'espace, par la trace et par le signe d'un déterminant",
      enonce: T`Soit $u$ la rotation d'axe orienté par $a$ et d'angle $\theta$. Alors $\mathrm{tr}(u)=1+2\cos\theta$. Et pour tout $x$ non colinéaire à $a$, $\sin\theta$ a le même signe que $\det\big(x,u(x),a\big)$, calculé dans une base orthonormée directe.`,
      demo: [
        [T`D'où vient la formule de la trace ?`, T`La trace ne dépend pas de la base : on la lit dans $(f_1,f_2,a)$.`, T`La trace d'un endomorphisme ne dépend pas de la base. Dans $(f_1,f_2,a)$, elle vaut $\cos\theta+\cos\theta+1$.`],
        [T`Prends $f_1$ dans $P$, tel que $x=rf_1+sa$ avec $r>0$. Calcule $\det\big(x,u(x),a\big)$.`, T`$u(x)=r\cos\theta f_1+r\sin\theta f_2+sa$, et le déterminant vaut $r^2\sin\theta$.`, T`On écrit $x=rf_1+sa$, avec $f_1\in P$ unitaire et $r>0$, et on complète $(f_1,a)$ en une base orthonormée directe $(f_1,f_2,a)$. Alors $u(x)=r\cos\theta f_1+r\sin\theta f_2+sa$, et $\det\big(x,u(x),a\big)=r\times r\sin\theta\times1=r^2\sin\theta$, du signe de $\sin\theta$.`]
      ] },
    { type: "prop", titre: "Les isométries indirectes", items: [
      T`Si $u$ est indirecte, $-u$ est directe, car $\det(-u)=(-1)^3\det(u)=1$ : $u$ est l'opposée d'une rotation.`,
      T`Réflexion par rapport à $P$ : c'est l'opposée du demi-tour d'axe $P^\perp$. Sa trace vaut $1$.`,
      T`Dans le cas général, une isométrie indirecte est la composée d'une rotation d'axe $\mathrm{Vect}(a)$ et de la réflexion par rapport à $\mathrm{Vect}(a)^\perp$. Alors $u(a)=-a$ et $\mathrm{tr}(u)=-1+2\cos\theta$.`,
      T`Deux rotations de l'espace ne commutent pas en général. Avec un livre et deux quarts de tour, essaie dans les deux ordres.`
    ] },
    { type: "methode", titre: "Trouver l'axe et l'angle",
      texte: T`On vérifie que $A\in\mathrm{SO}_3(\mathbb{R})$. On résout $AX=X$ : c'est l'axe. On choisit $a$ sur l'axe, ce qui fixe l'orientation. La trace donne $\cos\theta$, et le signe de $\det(x,Ax,a)$ celui de $\sin\theta$, avec un $x$ simple.`,
      exemple: T`Reconnaître l'endomorphisme de matrice $A=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$.`,
      etapes: [
        ["Orthogonale directe", T`Les colonnes sont celles de la base canonique, dans un autre ordre : $A$ est orthogonale. $\det A=1$ : c'est une rotation.`],
        ["Axe", T`$AX=X$ donne $z=x$, $x=y$, $y=z$ : l'axe est dirigé par $a=(1,1,1)$.`],
        ["Cosinus", T`$\mathrm{tr}(A)=0=1+2\cos\theta$, donc $\cos\theta=-\frac12$.`],
        ["Signe du sinus", T`Avec $x=e_1$, $Ax=e_2$ : $\det(e_1,e_2,a)=1>0$. Donc $\theta=\frac{2\pi}{3}$, autour de l'axe orienté par $(1,1,1)$.`]
      ] },
    { type: "pieges", items: [
      ["Donner un angle sans orienter l'axe", T`Une rotation d'angle $\frac\pi3$ autour d'une droite $D$ : c'est ambigu, car il y en a deux. Il faut dire par quel vecteur $D$ est orientée.`],
      ["Oublier de vérifier que la matrice est orthogonale", T`$\det A=1$ ne suffit pas. Et $1$ est valeur propre de beaucoup de matrices qui ne sont pas des rotations.`],
      [T`Prendre $x$ sur l'axe`, T`Alors $u(x)=x$, et le déterminant est nul : il ne dit rien. Choisis un vecteur de la base canonique hors de l'axe.`]
    ] }
  ],
  atoi: T`Sans calcul de déterminant, trouve l'axe et l'angle de l'endomorphisme de matrice $\begin{pmatrix}0&1&0\\1&0&0\\0&0&-1\end{pmatrix}$. Que vaut son carré ?`
},
/* ================================================================== 28.5 */
{
  id: "adjoint", num: "28.5", fil: ["mp"], titre: "Adjoint d'un endomorphisme", court: "Adjoint", duree: 40,
  accroche: T`Dans $\langle u(x),y\rangle$, on voudrait faire passer $u$ de l'autre côté. C'est toujours possible, à condition de changer d'endomorphisme. Le nouveau a un nom, et sa matrice est connue : c'est la transposée.`,
  avant: [["Bases orthonormées", "bases-orthonormees"], ["Supplémentaire orthogonal", "supplementaire-orthogonal"], ["Formes linéaires et hyperplans", "hyperplans"]],
  vignette: "adjointfig",
  blocs: [
    { type: "thm", titre: "Formes linéaires", colle: "la représentation d'une forme linéaire par un produit scalaire",
      enonce: T`Soit $f$ une forme linéaire sur l'espace euclidien $E$. Il existe un unique vecteur $a\in E$ tel que $f(x)=\langle a,x\rangle$ pour tout $x\in E$.`,
      demo: [
        [T`Associe à chaque $a\in E$ la forme linéaire $x\mapsto\langle a,x\rangle$. Cette application est-elle injective ?`, T`Oui : si $\langle a,x\rangle=0$ pour tout $x$, alors $a=0$.`, T`Soit $\varphi$ l'application qui, à $a\in E$, associe la forme linéaire $x\mapsto\langle a,x\rangle$. Elle est linéaire. Si $\varphi(a)=0$, alors $\langle a,a\rangle=0$, donc $a=0$ : $\varphi$ est injective.`],
        [T`Compare les dimensions.`, T`$\dim\mathcal{L}(E,\mathbb{R})=\dim E$ : $\varphi$ est bijective.`, T`$\dim\mathcal{L}(E,\mathbb{R})=\dim E$ : $\varphi$ est un isomorphisme de $E$ sur $\mathcal{L}(E,\mathbb{R})$. Toute forme linéaire $f$ a donc un unique antécédent $a$.`]
      ] },
    { type: "def", titre: "Adjoint", figure: "adjointfig",
      texte: T`Soit $u\in\mathcal{L}(E)$. L'<strong>adjoint</strong> de $u$ est l'unique endomorphisme $u^*$ de $E$ tel que`,
      formule: T`\forall x,y\in E,\quad\langle u(x),y\rangle=\langle x,u^*(y)\rangle`,
      suite: T`La figure montre deux produits scalaires, calculés avec des vecteurs différents : ils sont toujours égaux.` },
    { type: "thm", titre: "Existence et matrice", colle: "l'existence de l'adjoint et sa matrice dans une base orthonormée",
      enonce: T`Tout endomorphisme $u$ de $E$ a un unique adjoint. Si $\mathcal{B}$ est une base <strong>orthonormée</strong>, $\mathrm{Mat}_{\mathcal{B}}(u^*)=\mathrm{Mat}_{\mathcal{B}}(u)^\top$.`,
      demo: [
        [T`Fixe $y$. Que dire de $x\mapsto\langle u(x),y\rangle$ ?`, T`C'est une forme linéaire : il existe un unique vecteur, noté $u^*(y)$, tel que $\langle u(x),y\rangle=\langle x,u^*(y)\rangle$.`, T`Soit $y\in E$. $x\mapsto\langle u(x),y\rangle$ est une forme linéaire : il existe un unique vecteur, noté $u^*(y)$, tel que $\langle u(x),y\rangle=\langle x,u^*(y)\rangle$ pour tout $x$.`],
        [T`Pourquoi $u^*$ est-elle linéaire ?`, T`$\langle x,u^*(\lambda y+z)\rangle=\langle x,\lambda u^*(y)+u^*(z)\rangle$ pour tout $x$.`, T`Pour tout $x$, $\langle x,u^*(\lambda y+z)\rangle=\lambda\langle u(x),y\rangle+\langle u(x),z\rangle=\langle x,\lambda u^*(y)+u^*(z)\rangle$. Par unicité, $u^*(\lambda y+z)=\lambda u^*(y)+u^*(z)$ : $u^*$ est linéaire.`],
        [T`Calcule les coefficients des deux matrices.`, T`Le coefficient $(i,j)$ de $\mathrm{Mat}(u^*)$ est $\langle e_i,u^*(e_j)\rangle=\langle u(e_i),e_j\rangle$ : c'est le coefficient $(j,i)$ de $\mathrm{Mat}(u)$.`, T`Dans une base orthonormée, le coefficient $(i,j)$ de la matrice de $u^*$ est $\langle e_i,u^*(e_j)\rangle=\langle u(e_i),e_j\rangle$, qui est le coefficient $(j,i)$ de celle de $u$ : les matrices sont transposées l'une de l'autre.`]
      ] },
    { type: "thm", titre: "Noyau, image, sous-espaces stables", colle: T`$\mathrm{Ker}(u^*)=(\mathrm{Im}\,u)^\perp$, et la stabilité de $F^\perp$ par $u^*$`,
      enonce: T`Soit $u\in\mathcal{L}(E)$. Alors $\mathrm{Ker}(u^*)=(\mathrm{Im}\,u)^\perp$. Et si $F$ est un sous-espace stable par $u$, alors $F^\perp$ est stable par $u^*$.`,
      demo: [
        [T`Traduis $y\in(\mathrm{Im}\,u)^\perp$.`, T`$\langle u(x),y\rangle=0$ pour tout $x$, soit $\langle x,u^*(y)\rangle=0$ pour tout $x$ : $u^*(y)=0$.`, T`$y\in(\mathrm{Im}\,u)^\perp$ si et seulement si, pour tout $x$, $0=\langle u(x),y\rangle=\langle x,u^*(y)\rangle$, c'est-à-dire si et seulement si $u^*(y)=0$.`],
        [T`Soit $y\in F^\perp$ et $x\in F$. Calcule $\langle x,u^*(y)\rangle$.`, T`$\langle u(x),y\rangle=0$, car $u(x)\in F$.`, T`Soit $y\in F^\perp$. Pour tout $x\in F$, $u(x)\in F$, donc $\langle x,u^*(y)\rangle=\langle u(x),y\rangle=0$ : $u^*(y)\in F^\perp$.`]
      ] },
    { type: "prop", titre: "Règles de calcul", items: [
      T`$(\lambda u+v)^*=\lambda u^*+v^*$, $(u\circ v)^*=v^*\circ u^*$ et $(u^*)^*=u$.`,
      T`$u$ et $u^*$ ont le même rang, le même déterminant, la même trace et le même polynôme caractéristique.`,
      T`$u$ est une isométrie si et seulement si $u^*\circ u=\mathrm{Id}_E$, c'est-à-dire si $u$ est bijective et $u^*=u^{-1}$.`,
      T`$\|u(x)\|^2=\langle x,(u^*\circ u)(x)\rangle$. On en tire $\mathrm{Ker}(u^*\circ u)=\mathrm{Ker}(u)$.`
    ] },
    { type: "methode", titre: "Trouver un adjoint",
      texte: T`Avec une base orthonormée, on transpose. Sans base orthonormée, on part de $\langle u(x),y\rangle$, et on le transforme jusqu'à obtenir $\langle x,\ldots\rangle$.`,
      exemple: T`Soit $a$ et $b$ deux vecteurs de $E$, et $u(x)=\langle a,x\rangle b$. Trouver $u^*$.`,
      etapes: [
        [T`Partir de $\langle u(x),y\rangle$`, T`$\langle u(x),y\rangle=\langle a,x\rangle\langle b,y\rangle$.`],
        [T`Isoler $x$`, T`$\langle a,x\rangle\langle b,y\rangle=\big\langle x,\langle b,y\rangle a\big\rangle$.`],
        ["Conclure par unicité", T`$u^*(y)=\langle b,y\rangle a$. Les rôles de $a$ et $b$ sont échangés.`]
      ] },
    { type: "pieges", items: [
      ["Transposer dans une base quelconque", T`La matrice de $u^*$ n'est la transposée de celle de $u$ que dans une base <strong>orthonormée</strong>.`],
      ["Garder l'ordre dans un produit", T`$(u\circ v)^*=v^*\circ u^*$ : l'ordre est inversé, comme pour la transposée.`],
      [T`Croire que $F^\perp$ est stable par $u$`, T`C'est par $u^*$ qu'il est stable. Pour $u$, c'est faux en général : avec $\begin{pmatrix}1&1\\0&1\end{pmatrix}$, la droite $\mathrm{Vect}(e_1)$ est stable, mais pas $\mathrm{Vect}(e_2)$.`]
    ] }
  ],
  atoi: T`Soit $p$ un projecteur de $E$. Montre que $p^*$ est un projecteur. Quels sont son noyau et son image ? À quelle condition a-t-on $p^*=p$ ?`
},
/* ================================================================== 28.6 */
{
  id: "autoadjoints", num: "28.6", titre: "Matrices symétriques, endomorphismes autoadjoints", court: "Symétriques, autoadjoints", duree: 40,
  accroche: T`Une matrice symétrique se reconnaît d'un coup d'œil. Ce que l'œil ne voit pas, c'est que ses directions propres sont toujours perpendiculaires. Modifie un seul coefficient, et l'angle droit disparaît.`,
  avant: [["Matrices orthogonales", "matrices-orthogonales"], ["Valeurs propres et vecteurs propres", "elements-propres"], ["Projection orthogonale", "projection-orthogonale"]],
  vignette: "autoadjfig",
  blocs: [
    { type: "def", titre: "Matrice symétrique réelle", figure: "autoadjfig",
      texte: T`On note $\mathcal{S}_n(\mathbb{R})$ l'ensemble des matrices <strong>symétriques</strong> réelles : $A^\top=A$. Avec le produit scalaire canonique de $\mathbb{R}^n$, $\langle X,Y\rangle=X^\top Y$, cela s'écrit`,
      formule: T`\forall X,Y\in\mathbb{R}^n,\quad\langle AX,Y\rangle=\langle X,AY\rangle`,
      suite: T`En effet, $\langle AX,Y\rangle=X^\top A^\top Y$ et $\langle X,AY\rangle=X^\top AY$. La figure montre les directions propres d'une matrice de taille $2$ quand on la rend un peu moins symétrique.` },
    { type: "def", fil: ["mp", "pc", "psi"], titre: "Endomorphisme autoadjoint",
      texte: T`Un endomorphisme $u$ de l'espace euclidien $E$ est <strong>autoadjoint</strong> si`,
      formule: T`\forall x,y\in E,\quad\langle u(x),y\rangle=\langle x,u(y)\rangle`,
      suite: T`On note $\mathcal{S}(E)$ l'ensemble de ces endomorphismes. C'est un sous-espace vectoriel de $\mathcal{L}(E)$. On dit aussi « endomorphisme symétrique ».` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Matrice d'un autoadjoint", colle: "un endomorphisme est autoadjoint si et seulement si sa matrice dans une base orthonormée est symétrique",
      enonce: T`Soit $\mathcal{B}$ une base <strong>orthonormée</strong> de $E$. $u\in\mathcal{L}(E)$ est autoadjoint si et seulement si $\mathrm{Mat}_{\mathcal{B}}(u)$ est symétrique.`,
      demo: [
        [T`Quel est le coefficient $(i,j)$ de $A=\mathrm{Mat}_{\mathcal{B}}(u)$ ?`, T`$a_{i,j}=\langle e_i,u(e_j)\rangle$, car $\mathcal{B}$ est orthonormée.`, T`Comme $\mathcal{B}$ est orthonormée, $a_{i,j}=\langle e_i,u(e_j)\rangle$. Si $u$ est autoadjoint, $a_{i,j}=\langle u(e_i),e_j\rangle=a_{j,i}$ : $A$ est symétrique.`],
        [T`Et la réciproque ?`, T`Avec les colonnes de coordonnées, $\langle u(x),y\rangle=(AX)^\top Y=X^\top AY=\langle x,u(y)\rangle$.`, T`Réciproquement, soit $X$ et $Y$ les colonnes des coordonnées de $x$ et $y$. Alors $\langle u(x),y\rangle=(AX)^\top Y=X^\top A^\top Y=X^\top AY=\langle x,u(y)\rangle$.`]
      ] },
    { type: "thm", titre: "Des sous-espaces propres orthogonaux", colle: "les sous-espaces propres d'une matrice symétrique réelle sont deux à deux orthogonaux",
      enonce: T`Soit $A\in\mathcal{S}_n(\mathbb{R})$. Deux vecteurs propres de $A$ associés à des valeurs propres <strong>distinctes</strong> sont orthogonaux.`,
      demo: [
        [T`$AX=\lambda X$ et $AY=\mu Y$. Calcule $\langle AX,Y\rangle$ de deux façons.`, T`$\lambda\langle X,Y\rangle$ et $\langle X,AY\rangle=\mu\langle X,Y\rangle$.`, T`Soit $AX=\lambda X$ et $AY=\mu Y$, avec $\lambda\neq\mu$. D'une part, $\langle AX,Y\rangle=\lambda\langle X,Y\rangle$. D'autre part, $\langle AX,Y\rangle=\langle X,AY\rangle=\mu\langle X,Y\rangle$.`],
        [T`Conclus.`, T`$(\lambda-\mu)\langle X,Y\rangle=0$, donc $\langle X,Y\rangle=0$.`, T`Donc $(\lambda-\mu)\langle X,Y\rangle=0$. Comme $\lambda\neq\mu$, $\langle X,Y\rangle=0$.`]
      ] },
    { type: "thm", titre: "Des valeurs propres réelles", colle: "le polynôme caractéristique d'une matrice symétrique réelle a toutes ses racines réelles",
      enonce: T`Soit $A\in\mathcal{S}_n(\mathbb{R})$. Toutes les racines complexes de son polynôme caractéristique sont réelles.`,
      demo: [
        [T`Soit $\lambda\in\mathbb{C}$ et $Z\in\mathbb{C}^n$ non nul tel que $AZ=\lambda Z$. Calcule $\overline Z^\top AZ$.`, T`$\overline Z^\top AZ=\lambda\,\overline Z^\top Z$, et $\overline Z^\top Z=\sum|z_i|^2>0$.`, T`Soit $\lambda\in\mathbb{C}$ une racine, et $Z\in\mathbb{C}^n$ non nul tel que $AZ=\lambda Z$. Alors $\overline Z^\top AZ=\lambda\,\overline Z^\top Z$, avec $\overline Z^\top Z=|z_1|^2+\cdots+|z_n|^2>0$.`],
        [T`Montre que $\overline Z^\top AZ$ est réel.`, T`Il est égal à sa transposée, $Z^\top A\overline Z$, qui est son conjugué.`, T`$\overline Z^\top AZ$ est un nombre, égal à sa transposée : $Z^\top A^\top\overline Z=Z^\top A\overline Z$. Comme $A$ est réelle, c'est aussi son conjugué. Ce nombre est donc réel, et $\lambda$ aussi.`]
      ] },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Projecteurs et sous-espaces stables", colle: "un projecteur est orthogonal si et seulement s'il est autoadjoint",
      enonce: T`Un projecteur $p$ de $E$ est un projecteur <strong>orthogonal</strong> si et seulement s'il est autoadjoint. Et si $F$ est stable par un endomorphisme autoadjoint $u$, alors $F^\perp$ est stable par $u$.`,
      demo: [
        [T`$p$ est orthogonal. Calcule $\langle p(x),y\rangle$ en décomposant $y$.`, T`$\langle p(x),y\rangle=\langle p(x),p(y)\rangle$, qui est symétrique en $x$ et $y$.`, T`Si $p$ est orthogonal, $y-p(y)$ est orthogonal à $\mathrm{Im}(p)$, donc $\langle p(x),y\rangle=\langle p(x),p(y)\rangle$. De même, $\langle x,p(y)\rangle=\langle p(x),p(y)\rangle$ : $p$ est autoadjoint.`],
        [T`$p$ est autoadjoint. Prends $x\in\mathrm{Im}(p)$ et $y\in\mathrm{Ker}(p)$.`, T`$\langle x,y\rangle=\langle p(x),y\rangle=\langle x,p(y)\rangle=0$.`, T`Réciproquement, si $p$ est autoadjoint, $x\in\mathrm{Im}(p)$ et $y\in\mathrm{Ker}(p)$, alors $\langle x,y\rangle=\langle p(x),y\rangle=\langle x,p(y)\rangle=0$ : le noyau et l'image sont orthogonaux.`],
        [T`$F$ est stable. Soit $x\in F^\perp$ et $y\in F$.`, T`$\langle u(x),y\rangle=\langle x,u(y)\rangle=0$, car $u(y)\in F$.`, T`Si $F$ est stable par $u$, soit $x\in F^\perp$ et $y\in F$. $\langle u(x),y\rangle=\langle x,u(y)\rangle=0$, car $u(y)\in F$. Donc $u(x)\in F^\perp$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$\mathcal{S}_n(\mathbb{R})$ est un espace vectoriel de dimension $\frac{n(n+1)}{2}$.`,
      T`Un <strong>produit</strong> de matrices symétriques n'est symétrique que si elles commutent : $(AB)^\top=BA$.`,
      T`Pour toute matrice réelle $M$, $M^\top M$, $MM^\top$ et $M+M^\top$ (si $M$ est carrée) sont symétriques.`,
      T`Une matrice à la fois symétrique et orthogonale vérifie $A^2=I_n$ : c'est celle d'une symétrie orthogonale.`
    ] },
    { type: "methode", titre: "Retrouver une matrice symétrique",
      texte: T`On se sert de l'orthogonalité pour économiser des calculs. En taille $2$, un vecteur propre donne l'autre. En taille $3$, deux vecteurs propres associés à des valeurs propres différentes de la troisième donnent le dernier.`,
      exemple: T`$A\in\mathcal{S}_3(\mathbb{R})$ a pour valeurs propres $1$, $1$ et $4$, et $(1,1,1)$ est un vecteur propre associé à $4$. Trouver $A$.`,
      etapes: [
        [T`Sous-espace propre $E_1$`, T`Il est orthogonal à $a=(1,1,1)$, et de dimension $2$ : c'est le plan $\mathrm{Vect}(a)^\perp$.`],
        ["Écrire A avec une projection", T`Soit $P$ la matrice de la projection orthogonale sur $\mathrm{Vect}(a)$ : $P=\frac13\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$. Alors $A=4P+1(I_3-P)=I_3+3P$.`],
        ["Conclure", T`$A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$. On vérifie : sa trace vaut $6=1+1+4$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier « réelle »", T`$\begin{pmatrix}1&i\\ i&-1\end{pmatrix}$ est symétrique, et son carré est nul : elle n'est pas diagonalisable. Tout le chapitre concerne les matrices <strong>réelles</strong>.`],
      ["Croire que tous les vecteurs propres sont orthogonaux", T`Dans un même sous-espace propre de dimension $2$, deux vecteurs propres peuvent former n'importe quel angle.`],
      ["Multiplier sans vérifier", T`$\begin{pmatrix}1&0\\0&2\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}0&1\\2&0\end{pmatrix}$ : deux matrices symétriques, un produit qui ne l'est pas.`]
    ] }
  ],
  atoi: T`$A\in\mathcal{S}_2(\mathbb{R})$ a pour valeurs propres $2$ et $7$, et $(1,2)$ est un vecteur propre associé à $7$. Trouve $A$.`
},
/* ================================================================== 28.7 */
{
  id: "theoreme-spectral", num: "28.7", titre: "Le théorème spectral", court: "Théorème spectral", duree: 45,
  accroche: T`Diagonaliser demande d'habitude des vérifications. Pour une matrice symétrique réelle, aucune : elle est toujours diagonalisable, et dans une base orthonormée. C'est l'un des théorèmes les plus utiles de tout le programme, de la mécanique à la compression d'images.`,
  avant: [["Matrices symétriques, endomorphismes autoadjoints", "autoadjoints"], ["Diagonalisable ou pas ?", "diagonalisable"], ["Orthonormaliser avec Gram-Schmidt", "gram-schmidt"]],
  vignette: "spectralfig",
  blocs: [
    { type: "def", titre: "Diagonaliser dans une base orthonormée", figure: "spectralfig",
      texte: T`On dit que $A\in\mathcal{M}_n(\mathbb{R})$ est <strong>orthogonalement diagonalisable</strong> s'il existe $P\in\mathrm{O}_n(\mathbb{R})$ et une matrice diagonale réelle $D$ telles que`,
      formule: T`A=PDP^\top`,
      suite: T`Les colonnes de $P$ forment une base orthonormée de vecteurs propres de $A$, et $P^{-1}=P^\top$. La figure montre l'image du cercle unité par une matrice symétrique : une ellipse, dont les axes sont les directions propres.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Théorème spectral", colle: "le théorème spectral pour un endomorphisme autoadjoint",
      enonce: T`Tout endomorphisme <strong>autoadjoint</strong> d'un espace euclidien $E$ admet une base orthonormée de vecteurs propres. Pour les matrices : toute $A\in\mathcal{S}_n(\mathbb{R})$ s'écrit $A=PDP^\top$, avec $P\in\mathrm{O}_n(\mathbb{R})$ et $D$ diagonale réelle.`,
      demo: [
        [T`On raisonne par récurrence sur $n=\dim E$. Pourquoi $u$ a-t-il un vecteur propre ?`, T`Son polynôme caractéristique a une racine complexe, qui est réelle.`, T`Par récurrence sur $n=\dim E$. Si $n=1$, tout vecteur unitaire convient. Soit $n\geqslant2$, et supposons le résultat vrai en dimension $n-1$. La matrice de $u$ dans une base orthonormée est symétrique : son polynôme caractéristique a une racine complexe, et elle est réelle. $u$ a donc un vecteur propre $e_1$, que l'on choisit unitaire.`],
        [T`Que faire de $H=\mathrm{Vect}(e_1)^\perp$ ?`, T`$H$ est stable par $u$, et $u$ y induit un endomorphisme autoadjoint : on applique l'hypothèse de récurrence.`, T`$\mathrm{Vect}(e_1)$ est stable par $u$, donc $H=\mathrm{Vect}(e_1)^\perp$ aussi. L'endomorphisme induit sur $H$ est autoadjoint, et $\dim H=n-1$ : $H$ a une base orthonormée $(e_2,\ldots,e_n)$ de vecteurs propres de $u$.`],
        [T`Conclus.`, T`$(e_1,\ldots,e_n)$ est une base orthonormée de $E$, formée de vecteurs propres.`, T`$e_1$ est unitaire et orthogonal à $H$ : $(e_1,e_2,\ldots,e_n)$ est une base orthonormée de $E$, formée de vecteurs propres de $u$. Pour une matrice, on applique ce résultat à l'endomorphisme canoniquement associé : la matrice de passage est orthogonale.`]
      ] },
    { type: "thm", fil: ["pt"], admis: true, titre: "Théorème spectral",
      enonce: T`Toute matrice <strong>symétrique réelle</strong> est orthogonalement diagonalisable : pour toute $A\in\mathcal{S}_n(\mathbb{R})$, il existe $P\in\mathrm{O}_n(\mathbb{R})$ et $D$ diagonale réelle telles que $A=PDP^\top$.`,
      note: T`La démonstration est hors programme en PT. Tu en connais déjà deux morceaux : les valeurs propres sont réelles, et les sous-espaces propres sont orthogonaux.` },
    { type: "thm", titre: "Et réciproquement", colle: "une matrice réelle orthogonalement diagonalisable est symétrique",
      enonce: T`Une matrice $A\in\mathcal{M}_n(\mathbb{R})$ est orthogonalement diagonalisable <strong>si et seulement si</strong> elle est symétrique.`,
      demo: [
        [T`Un sens est le théorème spectral. Pour l'autre, transpose $A=PDP^\top$.`, T`$A^\top=(P^\top)^\top D^\top P^\top=PDP^\top=A$.`, T`Si $A$ est symétrique, c'est le théorème spectral. Réciproquement, si $A=PDP^\top$ avec $D$ diagonale, alors $A^\top=(P^\top)^\top D^\top P^\top=PDP^\top=A$ : $A$ est symétrique.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$E$ est la somme directe <strong>orthogonale</strong> des sous-espaces propres : $\sum_\lambda\dim E_\lambda=n$, sans rien vérifier.`,
      T`$A=\lambda_1C_1C_1^\top+\cdots+\lambda_nC_nC_n^\top$, où $C_1,\ldots,C_n$ sont les colonnes de $P$ : une combinaison de projections orthogonales sur des droites.`,
      T`Une matrice symétrique réelle qui n'a qu'une valeur propre $\lambda$ est $\lambda I_n$. Si elle est nilpotente, elle est nulle.`,
      T`$A^k=PD^kP^\top$ pour tout $k\in\mathbb{N}$.`
    ] },
    { type: "methode", titre: "Diagonaliser une matrice symétrique",
      texte: T`On cherche les valeurs propres, puis une base <strong>orthonormée</strong> de chaque sous-espace propre. Entre deux sous-espaces propres, l'orthogonalité est gratuite. À l'intérieur d'un même sous-espace propre de dimension $2$ ou plus, il faut la fabriquer.`,
      exemple: T`Diagonaliser $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ dans une base orthonormée.`,
      etapes: [
        ["Valeurs propres", T`$A+I_3$ est de rang $1$ : $-1$ est valeur propre, et $\dim E_{-1}=2$. La trace est nulle : la dernière valeur propre est $2$.`],
        [T`$E_2$`, T`La somme de chaque ligne vaut $2$ : $E_2$ est dirigé par $(1,1,1)$. On prend $f_1=\frac{1}{\sqrt3}(1,1,1)$.`],
        [T`$E_{-1}$`, T`C'est le plan $x+y+z=0$. On y choisit $(1,-1,0)$, puis un vecteur du plan orthogonal au premier : $(1,1,-2)$. On les normalise : $f_2=\frac{1}{\sqrt2}(1,-1,0)$ et $f_3=\frac{1}{\sqrt6}(1,1,-2)$.`],
        ["Conclure", T`$P$ a pour colonnes $f_1$, $f_2$, $f_3$ : $A=PDP^\top$, où $D$ est diagonale, de coefficients $2$, $-1$, $-1$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier de normaliser", T`Avec des vecteurs propres seulement orthogonaux, $P$ est inversible, mais $P^{-1}\neq P^\top$.`],
      ["Prendre une base quelconque d'un plan propre", T`$(1,-1,0)$ et $(1,0,-1)$ sont deux vecteurs propres de l'exemple, mais ils ne sont pas orthogonaux. Il faut Gram-Schmidt, ou un choix malin.`],
      ["Changer l'ordre d'un côté seulement", T`Les colonnes de $P$ et les coefficients de $D$ doivent être rangés dans le même ordre.`]
    ] }
  ],
  atoi: T`Soit $J$ la matrice de taille $n$ dont tous les coefficients valent $1$. Trouve ses valeurs propres et ses sous-espaces propres, sans polynôme caractéristique. En déduire celles de $aI_n+bJ$.`
},
/* ================================================================== 28.8 */
{
  id: "formes-axes", num: "28.8", titre: "Changer d'axes : ellipses, hyperboles, maximums", court: "Changer d'axes", duree: 45,
  accroche: T`$5x^2+4xy+2y^2=1$ : une ellipse, mais penchée. Le terme en $xy$ gêne. Tourne la tête du bon angle, et il disparaît. Le bon angle, ce sont les vecteurs propres qui le donnent.`,
  avant: [["Le théorème spectral", "theoreme-spectral"], ["Les isométries du plan", "isometries-plan"]],
  vignette: "formequadfig",
  blocs: [
    { type: "def", titre: "L'expression associée à une matrice symétrique", figure: "formequadfig",
      texte: T`À $A\in\mathcal{S}_n(\mathbb{R})$, on associe la fonction $q$ définie sur $\mathbb{R}^n$ par`,
      formule: T`q(X)=X^\top AX=\langle AX,X\rangle`,
      suite: T`Pour $A=\begin{pmatrix}a&b\\ b&c\end{pmatrix}$, $q(x,y)=ax^2+2bxy+cy^2$. Attention au facteur $2$ : le coefficient de $xy$ se partage entre les deux places de $A$. La figure montre la courbe $q(x,y)=1$ et ses axes.` },
    { type: "thm", titre: "Supprimer les termes croisés", colle: T`l'expression de $X^\top AX$ dans une base orthonormée de vecteurs propres`,
      enonce: T`Soit $A\in\mathcal{S}_n(\mathbb{R})$, $(f_1,\ldots,f_n)$ une base orthonormée de vecteurs propres, associés à $\lambda_1,\ldots,\lambda_n$, et $(x'_1,\ldots,x'_n)$ les coordonnées de $X$ dans cette base. Alors $X^\top AX=\lambda_1x_1'^2+\cdots+\lambda_nx_n'^2$.`,
      demo: [
        [T`Écris $X$ avec $P$ et la colonne $X'$ des nouvelles coordonnées.`, T`$X=PX'$, où $P$ a pour colonnes $f_1,\ldots,f_n$.`, T`Soit $P$ la matrice orthogonale de colonnes $f_1,\ldots,f_n$, et $X'$ la colonne des nouvelles coordonnées : $X=PX'$ et $A=PDP^\top$.`],
        [T`Remplace dans $X^\top AX$.`, T`$X^\top AX=X'^\top P^\top PDP^\top PX'=X'^\top DX'$.`, T`$X^\top AX=X'^\top P^\top PDP^\top PX'$. Comme $P^\top P=I_n$, il reste $X'^\top DX'=\lambda_1x_1'^2+\cdots+\lambda_nx_n'^2$.`]
      ] },
    { type: "thm", titre: "Le plus grand et le plus petit", colle: T`l'encadrement de $X^\top AX$ par les valeurs propres extrêmes`,
      enonce: T`Soit $A\in\mathcal{S}_n(\mathbb{R})$, de plus petite valeur propre $m$ et de plus grande valeur propre $M$. Pour tout $X\in\mathbb{R}^n$, $m\|X\|^2\leqslant X^\top AX\leqslant M\|X\|^2$. Chaque borne est atteinte, exactement par les vecteurs du sous-espace propre correspondant.`,
      demo: [
        [T`Encadre chaque $\lambda_ix_i'^2$.`, T`$mx_i'^2\leqslant\lambda_ix_i'^2\leqslant Mx_i'^2$. On additionne.`, T`Pour tout $i$, $mx_i'^2\leqslant\lambda_ix_i'^2\leqslant Mx_i'^2$. On additionne. La base est orthonormée, donc $\sum x_i'^2=\|X\|^2$ : on obtient l'encadrement.`],
        [T`Quand y a-t-il égalité à droite ?`, T`Quand $\sum(M-\lambda_i)x_i'^2=0$ : $x_i'=0$ dès que $\lambda_i\neq M$.`, T`$M\|X\|^2-X^\top AX=\sum(M-\lambda_i)x_i'^2$ est une somme de termes positifs. Elle est nulle si et seulement si $x_i'=0$ dès que $\lambda_i\neq M$, c'est-à-dire si $X\in E_M(A)$. On raisonne de même pour $m$.`]
      ] },
    { type: "thm", titre: "Ellipse ou hyperbole ?", colle: T`la nature de la courbe $ax^2+2bxy+cy^2=1$`,
      enonce: T`Soit $A=\begin{pmatrix}a&b\\ b&c\end{pmatrix}$, de valeurs propres $\lambda$ et $\mu$, et $\Gamma$ la courbe d'équation $ax^2+2bxy+cy^2=1$. Si $\lambda>0$ et $\mu>0$, $\Gamma$ est une ellipse (un cercle si $\lambda=\mu$). Si $\lambda\mu<0$, $\Gamma$ est une hyperbole. Les axes de $\Gamma$ sont les droites propres de $A$.`,
      note: T`Comme $\lambda\mu=ac-b^2$, le signe de $ac-b^2$ suffit pour trancher. S'il est positif, et si $a>0$, c'est une ellipse. S'il est négatif, c'est une hyperbole.`,
      demo: [
        [T`Écris l'équation dans une base orthonormée de vecteurs propres.`, T`$\lambda x'^2+\mu y'^2=1$.`, T`Dans une base orthonormée de vecteurs propres, l'équation de $\Gamma$ devient $\lambda x'^2+\mu y'^2=1$, et les longueurs ne changent pas.`],
        [T`Reconnais les deux cas.`, T`$\frac{x'^2}{\alpha^2}+\frac{y'^2}{\beta^2}=1$, avec $\alpha=\frac{1}{\sqrt\lambda}$ et $\beta=\frac{1}{\sqrt\mu}$, ou $\frac{x'^2}{\alpha^2}-\frac{y'^2}{\beta^2}=1$.`, T`Si $\lambda,\mu>0$, on pose $\alpha=\frac{1}{\sqrt\lambda}$ et $\beta=\frac{1}{\sqrt\mu}$ : $\frac{x'^2}{\alpha^2}+\frac{y'^2}{\beta^2}=1$ est une ellipse. Si $\lambda>0>\mu$, on pose $\beta=\frac{1}{\sqrt{-\mu}}$ : $\frac{x'^2}{\alpha^2}-\frac{y'^2}{\beta^2}=1$ est une hyperbole. Dans les deux cas, les axes sont ceux de la nouvelle base.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Pour une ellipse, le demi-axe porté par $E_\lambda$ mesure $\frac{1}{\sqrt\lambda}$ : le <strong>grand</strong> axe correspond à la <strong>plus petite</strong> valeur propre.`,
      T`Une hyperbole a pour asymptotes les droites d'équation $ax^2+2bxy+cy^2=0$.`,
      T`Si $\lambda>0$ et $\mu=0$, $\Gamma$ est formée de deux droites parallèles. Si $\lambda\leqslant0$ et $\mu\leqslant0$, elle est vide.`,
      T`Chaque coefficient diagonal est compris entre $m$ et $M$, car $a_{i,i}=\langle Ae_i,e_i\rangle$.`
    ] },
    { type: "methode", titre: "Réduire une courbe",
      texte: T`On écrit $A$, sans oublier de diviser par $2$ le coefficient de $xy$. On calcule les valeurs propres, puis une base orthonormée directe de vecteurs propres. On donne la nouvelle équation, et on trace dans les nouveaux axes.`,
      exemple: T`Étudier la courbe d'équation $5x^2+4xy+2y^2=6$.`,
      etapes: [
        ["Matrice", T`$A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$. Trace $7$, déterminant $6$ : les valeurs propres sont $1$ et $6$.`],
        ["Vecteurs propres", T`$E_1$ est dirigé par $(1,-2)$. $E_6$ lui est orthogonal : il est dirigé par $(2,1)$.`],
        ["Nouvelle équation", T`Dans la base $\left(\frac{1}{\sqrt5}(1,-2),\frac{1}{\sqrt5}(2,1)\right)$, $x'^2+6y'^2=6$, soit $\frac{x'^2}{6}+y'^2=1$.`],
        ["Conclure", T`C'est une ellipse, de demi-axes $\sqrt6$ sur la droite dirigée par $(1,-2)$, et $1$ sur celle dirigée par $(2,1)$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier de partager le coefficient de $xy$`, T`Pour $x^2+6xy+y^2$, la matrice est $\begin{pmatrix}1&3\\3&1\end{pmatrix}$, et non $\begin{pmatrix}1&6\\6&1\end{pmatrix}$.`],
      ["Mettre le grand axe du mauvais côté", T`Une grande valeur propre fait monter vite $q$ : la valeur $1$ est atteinte tout près du centre. Le demi-axe est court.`],
      ["Changer de base sans prendre de vecteurs unitaires", T`Avec des vecteurs non normés, les nouvelles coordonnées ne mesurent plus des longueurs, et les demi-axes sont faux.`]
    ] }
  ],
  atoi: T`Trouve la nature et les axes de la courbe d'équation $xy=1$, avec la méthode de la fiche. Quel est le maximum de $xy$ quand $x^2+y^2=1$ ?`
},
/* ================================================================== 28.9 */
{
  id: "autoadjoints-positifs", num: "28.9", fil: ["mp", "pc", "psi"], titre: "Autoadjoints positifs", court: "Positifs", duree: 40,
  accroche: T`Une matrice peut-elle être « positive » ? Ses coefficients n'ont rien à y voir. Ce qui compte, c'est le signe de $X^\top AX$. Ces matrices-là se comportent comme des nombres positifs : elles ont même une racine carrée.`,
  avant: [["Le théorème spectral", "theoreme-spectral"], ["Changer d'axes : ellipses, hyperboles, maximums", "formes-axes"]],
  vignette: "defposfig",
  blocs: [
    { type: "def", titre: "Positif, défini positif", figure: "defposfig",
      texte: T`Un endomorphisme <strong>autoadjoint</strong> $u$ est <strong>positif</strong> si $\langle u(x),x\rangle\geqslant0$ pour tout $x\in E$, et <strong>défini positif</strong> si $\langle u(x),x\rangle>0$ pour tout $x\neq0$. De même, $A\in\mathcal{S}_n(\mathbb{R})$ est positive, ou définie positive, si`,
      formule: T`\forall X\in\mathbb{R}^n,\ X^\top AX\geqslant0,\qquad\text{ou}\qquad\forall X\neq0,\ X^\top AX>0`,
      suite: T`On note $\mathcal{S}^+(E)$ et $\mathcal{S}^{++}(E)$, $\mathcal{S}_n^+(\mathbb{R})$ et $\mathcal{S}_n^{++}(\mathbb{R})$. La figure place les matrices de taille $2$ selon leurs coefficients diagonaux, pour $b$ fixé.` },
    { type: "thm", titre: "Lire la positivité sur le spectre", colle: "la caractérisation spectrale des endomorphismes autoadjoints positifs et définis positifs",
      enonce: T`Soit $A\in\mathcal{S}_n(\mathbb{R})$. $A$ est positive si et seulement si toutes ses valeurs propres sont <strong>positives ou nulles</strong>. $A$ est définie positive si et seulement si toutes ses valeurs propres sont <strong>strictement positives</strong>.`,
      demo: [
        [T`$A$ est positive, et $AX=\lambda X$ avec $X\neq0$. Calcule $X^\top AX$.`, T`$X^\top AX=\lambda\|X\|^2\geqslant0$, donc $\lambda\geqslant0$.`, T`Si $A$ est positive et $AX=\lambda X$ avec $X\neq0$, alors $0\leqslant X^\top AX=\lambda\|X\|^2$, donc $\lambda\geqslant0$. Si $A$ est définie positive, l'inégalité est stricte et $\lambda>0$.`],
        [T`Réciproquement, utilise une base orthonormée de vecteurs propres.`, T`$X^\top AX=\sum\lambda_ix_i'^2\geqslant0$.`, T`Réciproquement, dans une base orthonormée de vecteurs propres, $X^\top AX=\sum\lambda_ix_i'^2$. Si les $\lambda_i$ sont positives, cette somme est positive. Si elles sont strictement positives et $X\neq0$, l'un des $x_i'$ n'est pas nul, et la somme est strictement positive.`]
      ] },
    { type: "thm", titre: T`Les matrices $M^\top M$`, colle: T`$M^\top M$ est symétrique positive, et elle est définie positive si et seulement si $M$ est inversible`,
      enonce: T`Soit $M\in\mathcal{M}_n(\mathbb{R})$. $M^\top M$ est symétrique positive. Elle est définie positive si et seulement si $M$ est inversible.`,
      demo: [
        [T`Calcule $X^\top M^\top MX$.`, T`$(MX)^\top(MX)=\|MX\|^2\geqslant0$.`, T`$(M^\top M)^\top=M^\top M$ : elle est symétrique. Pour tout $X$, $X^\top M^\top MX=(MX)^\top MX=\|MX\|^2\geqslant0$ : elle est positive.`],
        [T`Quand cette quantité est-elle nulle ?`, T`Quand $MX=0$, c'est-à-dire $X\in\mathrm{Ker}(M)$.`, T`$\|MX\|^2=0$ si et seulement si $X\in\mathrm{Ker}(M)$. Donc $M^\top M$ est définie positive si et seulement si $\mathrm{Ker}(M)=\{0\}$, c'est-à-dire si $M$ est inversible.`]
      ] },
    { type: "thm", titre: "Racine carrée", colle: "l'existence d'une racine carrée symétrique positive",
      enonce: T`Soit $A\in\mathcal{S}_n^+(\mathbb{R})$. Il existe une matrice $B\in\mathcal{S}_n^+(\mathbb{R})$ telle que $B^2=A$.`,
      note: T`Résultat classique, qui n'est pas dans le programme : on le redémontre. Cette matrice $B$ est même unique, voir les exercices à rédiger.`,
      demo: [
        [T`Diagonalise $A$. Que prendre comme racine carrée de $D$ ?`, T`La matrice diagonale $\Delta$ de coefficients $\sqrt{\lambda_i}$, possible car $\lambda_i\geqslant0$.`, T`$A=PDP^\top$, avec $P$ orthogonale et $D$ diagonale, de coefficients $\lambda_i\geqslant0$. Soit $\Delta$ la matrice diagonale de coefficients $\sqrt{\lambda_i}$ : $\Delta^2=D$.`],
        [T`Pose $B=P\Delta P^\top$ et vérifie.`, T`$B^2=P\Delta^2P^\top=A$, $B^\top=B$, et ses valeurs propres sont les $\sqrt{\lambda_i}\geqslant0$.`, T`On pose $B=P\Delta P^\top$. $B^2=P\Delta P^\top P\Delta P^\top=P\Delta^2P^\top=A$. $B$ est symétrique, et ses valeurs propres sont les $\sqrt{\lambda_i}$, positives : $B\in\mathcal{S}_n^+(\mathbb{R})$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`En taille $2$ : $A$ est définie positive si et seulement si $\mathrm{tr}(A)>0$ et $\det(A)>0$, ou encore $a>0$ et $ac-b^2>0$.`,
      T`Une matrice positive a des coefficients diagonaux positifs, une trace positive et un déterminant positif. En taille $3$ ou plus, cela ne suffit pas.`,
      T`Une somme de matrices positives est positive. Si l'une des deux est définie positive, la somme aussi.`,
      T`$(X,Y)\mapsto X^\top AY$ est un produit scalaire sur $\mathbb{R}^n$ si et seulement si $A\in\mathcal{S}_n^{++}(\mathbb{R})$.`
    ] },
    { type: "methode", titre: "Prouver qu'une matrice est positive",
      texte: T`Trois chemins : écrire $X^\top AX$ comme une somme de carrés ; écrire $A=M^\top M$ ; calculer les valeurs propres. Le premier est souvent le plus court.`,
      exemple: T`Montrer que $A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ est définie positive.`,
      etapes: [
        ["Développer", T`$X^\top AX=2x^2+2y^2+2z^2-2xy-2yz$.`],
        ["Regrouper en carrés", T`$X^\top AX=x^2+(x-y)^2+(y-z)^2+z^2\geqslant0$.`],
        ["Cas d'égalité", T`La somme est nulle si et seulement si $x=0$, $x=y$, $y=z$ et $z=0$, donc $X=0$ : $A\in\mathcal{S}_3^{++}(\mathbb{R})$.`]
      ] },
    { type: "pieges", items: [
      ["Regarder le signe des coefficients", T`$\begin{pmatrix}1&2\\2&1\end{pmatrix}$ a tous ses coefficients positifs, mais elle a $-1$ pour valeur propre. $\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ est définie positive.`],
      ["Oublier de vérifier la symétrie", T`Le vocabulaire « positive » est réservé aux matrices <strong>symétriques</strong>. $X^\top AX\geqslant0$ pour tout $X$ n'entraîne pas que $A$ est symétrique.`],
      ["Se contenter du déterminant", T`$-I_2$ a pour déterminant $1$, et toutes ses valeurs propres sont négatives.`]
    ] }
  ],
  atoi: T`Pour quels réels $t$ la matrice $\begin{pmatrix}1&t&t\\ t&1&t\\ t&t&1\end{pmatrix}$ est-elle définie positive ? Positive ?`
},
/* ================================================================== 28.10 */
{
  id: "reduction-isometries", num: "28.10", fil: ["mp"], titre: "Réduire une isométrie", court: "Réduire une isométrie", duree: 40,
  accroche: T`En dimension $7$, à quoi ressemble une isométrie ? À une collection de petites rotations indépendantes, chacune dans son plan, avec quelques directions fixes et quelques directions retournées. Il n'y a rien d'autre.`,
  avant: [["Les isométries du plan", "isometries-plan"], ["Le théorème spectral", "theoreme-spectral"], ["Sous-espaces stables, matrices par blocs", "stables-blocs"]],
  vignette: "blocsisofig",
  blocs: [
    { type: "def", titre: "Forme réduite", figure: "blocsisofig",
      texte: T`On dit qu'une matrice est la <strong>forme réduite</strong> d'une isométrie si elle est diagonale par blocs, chaque bloc étant $(1)$, $(-1)$ ou une matrice de rotation`,
      formule: T`R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\quad\theta\not\equiv0\ \text{ modulo }\pi`,
      suite: T`Sur la figure, chaque cercle est un plan stable. À chaque étape, chaque point tourne de son propre angle, sans s'occuper des autres.` },
    { type: "thm", titre: "Une droite ou un plan stable", colle: "toute isométrie d'un espace euclidien non nul admet une droite ou un plan stable",
      enonce: T`Soit $u$ une isométrie d'un espace euclidien $E\neq\{0\}$. Il existe un sous-espace stable par $u$, de dimension $1$ ou $2$.`,
      demo: [
        [T`Considère $v=u+u^*=u+u^{-1}$. Quel théorème s'applique ?`, T`$v$ est autoadjoint : il a un vecteur propre $x$, avec $v(x)=\lambda x$.`, T`Soit $v=u+u^*$. Comme $u$ est une isométrie, $u^*=u^{-1}$. $v$ est autoadjoint : d'après le théorème spectral, il a un vecteur propre $x\neq0$, avec $v(x)=\lambda x$.`],
        [T`Applique $u$ à l'égalité $u(x)+u^{-1}(x)=\lambda x$.`, T`$u^2(x)=\lambda u(x)-x$ : $\mathrm{Vect}\big(x,u(x)\big)$ est stable.`, T`$u(x)+u^{-1}(x)=\lambda x$. On applique $u$ : $u^2(x)=\lambda u(x)-x$. Donc $F=\mathrm{Vect}\big(x,u(x)\big)$ est stable par $u$, et sa dimension est $1$ ou $2$.`]
      ] },
    { type: "thm", titre: "Réduction des isométries", colle: "la réduction d'une isométrie dans une base orthonormée",
      enonce: T`Soit $u$ une isométrie de $E$. Il existe une base <strong>orthonormée</strong> de $E$ dans laquelle la matrice de $u$ est sous forme réduite.`,
      demo: [
        [T`Récurrence forte sur $n=\dim E$. Que se passe-t-il pour $n=1$ et $n=2$ ?`, T`$n=1$ : $u=\pm\mathrm{Id}$. $n=2$ : rotation, ou réflexion, de matrice diagonale de coefficients $1$ et $-1$.`, T`Récurrence forte sur $n=\dim E$. Si $n=1$, $u=\pm\mathrm{Id}_E$. Si $n=2$, $u$ est une rotation, de matrice $R(\theta)$, qui vaut $\pm I_2$ si $\theta\equiv0$ modulo $\pi$, ou une réflexion, de matrice diagonale de coefficients $1$ et $-1$ dans une base adaptée.`],
        [T`Pour $n\geqslant3$, que faire du sous-espace stable $F$ ?`, T`$F^\perp$ est stable aussi. On applique l'hypothèse de récurrence à $F$ et à $F^\perp$, et on réunit les bases.`, T`Si $n\geqslant3$, soit $F$ un sous-espace stable de dimension $1$ ou $2$. $F^\perp$ est stable par $u$, et $u$ induit des isométries sur $F$ et sur $F^\perp$, de dimensions strictement inférieures à $n$. Par hypothèse de récurrence, chacune a une base orthonormée qui convient. En les réunissant, on obtient une base orthonormée de $E$ qui convient.`]
      ] },
    { type: "prop", titre: "Lire la forme réduite", items: [
      T`Le nombre de blocs $(1)$ est $\dim\mathrm{Ker}(u-\mathrm{Id}_E)$, et celui de blocs $(-1)$ est $q=\dim\mathrm{Ker}(u+\mathrm{Id}_E)$.`,
      T`$\det(u)=(-1)^q$ : une isométrie est directe si et seulement si $q$ est <strong>pair</strong>.`,
      T`Sur $\mathbb{C}$, le bloc $R(\theta)$ a pour valeurs propres $e^{i\theta}$ et $e^{-i\theta}$ : toutes les valeurs propres complexes d'une matrice orthogonale sont de module $1$.`,
      T`En dimension $3$, une isométrie directe est une rotation : on retrouve la fiche 28.4. En dimension <strong>impaire</strong>, une isométrie directe a toujours un vecteur fixe non nul.`
    ] },
    { type: "methode", titre: "Réduire sans tout calculer",
      texte: T`On cherche $\mathrm{Ker}(u-\mathrm{Id}_E)$ et $\mathrm{Ker}(u+\mathrm{Id}_E)$. Le reste est formé de plans. La trace et le déterminant donnent des relations entre les angles.`,
      exemple: T`$A\in\mathrm{O}_4(\mathbb{R})$ est la matrice de la permutation circulaire $e_1\mapsto e_2\mapsto e_3\mapsto e_4\mapsto e_1$. Donner sa forme réduite.`,
      etapes: [
        ["Vecteurs fixes", T`$AX=X$ donne quatre coordonnées égales : une dimension.`],
        ["Vecteurs retournés", T`$AX=-X$ donne des coordonnées alternées $(1,-1,1,-1)$ : une dimension.`],
        ["Le reste", T`Il reste un plan. $\mathrm{tr}(A)=0=1-1+2\cos\theta$, donc $\cos\theta=0$ : le dernier bloc est $R\left(\frac\pi2\right)$, dans une base bien orientée.`]
      ] },
    { type: "pieges", items: [
      ["Écrire des blocs dans une base quelconque", T`Le théorème donne une base orthonormée. Sans cela, la matrice de $u$ dans une autre base n'est pas orthogonale.`],
      [T`Compter $R(\pi)$ comme un nouveau bloc`, T`$R(\pi)=-I_2$ : c'est deux blocs $(-1)$. De même, $R(0)=I_2$.`],
      ["Croire que l'angle a un signe bien défini", T`$R(\theta)$ et $R(-\theta)$ sont semblables par une matrice orthogonale : il suffit d'échanger les deux vecteurs. Seul $\cos\theta$ est déterminé par $u$.`]
    ] }
  ],
  atoi: T`Soit $u$ une isométrie d'un espace de dimension $5$ telle que $u^3=\mathrm{Id}_E$ et $u\neq\mathrm{Id}_E$. Quelles sont les formes réduites possibles ? Quelle est la trace de $u$ dans chaque cas ?`
}
];
