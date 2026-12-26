"use strict";
/* Fiches de cours du chapitre 20 (deuxième année) : valeurs propres, diagonalisation. Format décrit en tête de cours-suites.js.
   `avant` renvoie à des fiches de première année. Un bloc marqué `fil` n'apparaît que dans les filières citées :
   - produit et déterminant par blocs, endomorphismes qui commutent : pas en PT ;
   - démonstration du critère de trigonalisation : MP et MPI seulement (non exigible en PC et PSI, hors programme en PT).
   Polynômes annulateurs, théorème de Cayley-Hamilton, endomorphismes nilpotents : chapitre 21. */
const COURS_REDUCTION = [
/* ================================================================== 20.1 */
{
  id: "sommes-directes", num: "20.1", titre: "Plusieurs sous-espaces en somme directe", court: "Sommes directes", duree: 35,
  accroche: T`Pour étudier un endomorphisme, on va découper l'espace en morceaux où il est simple. Avec deux morceaux, tu sais faire. Avec trois ou plus, une surprise t'attend : regarder les intersections deux à deux ne suffit plus.`,
  avant: [["Somme de deux sous-espaces", "sommes-supplementaires"], ["Familles libres, bases", "familles-libres"], ["Projecteurs", "projecteurs-symetries"]],
  vignette: "sommesfig",
  blocs: [
    { type: "def", titre: "Somme, somme directe", figure: "sommesfig",
      texte: T`Soit $F_1,\ldots,F_p$ des sous-espaces vectoriels de $E$. Leur <strong>somme</strong> est l'ensemble des vecteurs qui s'écrivent $x_1+\cdots+x_p$, avec $x_i\in F_i$ pour tout $i$. Elle est <strong>directe</strong> si cette écriture est unique pour chaque vecteur. On note alors :`,
      formule: T`F_1\oplus F_2\oplus\cdots\oplus F_p`,
      suite: T`La somme est le plus petit sous-espace qui contient tous les $F_i$.` },
    { type: "thm", titre: "Il suffit de tester le vecteur nul", colle: T`une somme de $p$ sous-espaces est directe si et seulement si le vecteur nul a une seule décomposition`,
      enonce: T`La somme $F_1+\cdots+F_p$ est directe si et seulement si, pour tous $x_1\in F_1$, …, $x_p\in F_p$, $x_1+\cdots+x_p=0$ entraîne $x_1=\cdots=x_p=0$.`,
      demo: [
        [T`Si la somme est directe, combien $0$ a-t-il de décompositions ?`, T`Une seule, et $0=0+\cdots+0$ en est une. Donc tous les $x_i$ sont nuls.`, T`Si la somme est directe, $0$ a une seule décomposition, et $0=0+\cdots+0$ en est une : si $x_1+\cdots+x_p=0$, tous les $x_i$ sont nuls.`],
        [T`Dans l'autre sens, prends un vecteur avec deux décompositions. Que faire ?`, T`$x_1+\cdots+x_p=y_1+\cdots+y_p$ s'écrit $(x_1-y_1)+\cdots+(x_p-y_p)=0$, avec $x_i-y_i\in F_i$. Donc $x_i=y_i$ pour tout $i$.`, T`Réciproquement, si $x_1+\cdots+x_p=y_1+\cdots+y_p$ avec $x_i,y_i\in F_i$, alors $(x_1-y_1)+\cdots+(x_p-y_p)=0$ et $x_i-y_i\in F_i$. Donc $x_i=y_i$ pour tout $i$ : la décomposition est unique.`]
      ] },
    { type: "thm", titre: "Dimension et base adaptée", colle: T`$\dim(F_1+\cdots+F_p)\leqslant\dim F_1+\cdots+\dim F_p$, avec égalité si et seulement si la somme est directe`,
      enonce: T`On suppose les $F_i$ de dimension finie. Alors $\dim(F_1+\cdots+F_p)\leqslant\dim F_1+\cdots+\dim F_p$, avec égalité si et seulement si la somme est directe.`,
      note: T`Dans ce cas, en mettant bout à bout une base de chaque $F_i$, on obtient une base de la somme. Elle est dite <strong>adaptée</strong> à la décomposition.`,
      demo: [
        [T`Mets bout à bout une base de chaque $F_i$. Que peut-on dire de la famille $\mathcal{B}$ obtenue ?`, T`Elle engendre la somme, et elle a $\dim F_1+\cdots+\dim F_p$ vecteurs. D'où l'inégalité.`, T`On met bout à bout une base de chaque $F_i$. La famille $\mathcal{B}$ obtenue engendre la somme et a $\dim F_1+\cdots+\dim F_p$ vecteurs. D'où l'inégalité, et il y a égalité si et seulement si $\mathcal{B}$ est libre.`],
        [T`Suppose la somme directe. Pourquoi $\mathcal{B}$ est-elle libre ?`, T`Dans une combinaison nulle, on regroupe les termes de chaque $F_i$ : $x_1+\cdots+x_p=0$, donc chaque $x_i$ est nul. La base de $F_i$ étant libre, tous les coefficients sont nuls.`, T`Si la somme est directe, on regroupe dans une combinaison nulle les termes de chaque $F_i$ : $x_1+\cdots+x_p=0$, donc chaque $x_i$ est nul. La base de $F_i$ étant libre, tous les coefficients sont nuls : $\mathcal{B}$ est libre.`],
        [T`Suppose $\mathcal{B}$ libre, et $x_1+\cdots+x_p=0$. Conclus.`, T`En décomposant chaque $x_i$ sur la base de $F_i$, on obtient une combinaison nulle de $\mathcal{B}$ : tous les coefficients sont nuls, donc les $x_i$ aussi. La somme est directe.`, T`Si $\mathcal{B}$ est libre et si $x_1+\cdots+x_p=0$, on décompose chaque $x_i$ sur la base de $F_i$ : c'est une combinaison nulle de $\mathcal{B}$, donc tous les coefficients sont nuls, et les $x_i$ aussi. La somme est directe.`]
      ] },
    { type: "prop", fil: ["mp"], titre: "Projecteurs associés à une décomposition", items: [
      T`Si $E=F_1\oplus\cdots\oplus F_p$ et $x=x_1+\cdots+x_p$, on pose $p_i(x)=x_i$. Chaque $p_i$ est un projecteur.`,
      T`$p_i\circ p_j=0$ si $i\neq j$, et $p_1+\cdots+p_p=\mathrm{id}_E$.`,
      T`Une application linéaire $u$ sur $E$ est déterminée par ses restrictions aux $F_i$, et on peut choisir librement chacune d'elles.`
    ] },
    { type: "methode", titre: "Montrer que E est somme directe de plusieurs sous-espaces",
      texte: T`En dimension finie, on vérifie que les dimensions s'ajoutent bien, puis on montre qu'en mettant bout à bout les bases, on obtient une base de $E$. Le déterminant est souvent le plus rapide.`,
      exemple: T`Dans $\mathbb{R}^3$, $D_1$, $D_2$ et $D_3$ sont les droites dirigées par $f_1=(1,0,1)$, $f_2=(1,1,0)$ et $f_3=(0,1,1)$. Montrer que $\mathbb{R}^3=D_1\oplus D_2\oplus D_3$, et décomposer $(3,4,5)$.`,
      etapes: [
        ["Les dimensions", T`$1+1+1=3$ : il suffit de montrer que $(f_1,f_2,f_3)$ est une base.`],
        ["Le déterminant", T`$\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=2\neq0$. C'est une base, donc la somme est directe et vaut $\mathbb{R}^3$.`],
        ["La décomposition", T`$a+b=3$, $b+c=4$ et $a+c=5$ donnent $a=2$, $b=1$ et $c=3$ : $(3,4,5)=2f_1+f_2+3f_3$.`]
      ] },
    { type: "pieges", items: [
      ["Vérifier seulement les intersections deux à deux", T`Trois droites distinctes d'un même plan se coupent deux à deux en $\{0\}$, et pourtant $1+1+1>2$ : leur somme n'est pas directe.`],
      ["Confondre somme et réunion", T`$F_1\cup F_2$ n'est presque jamais un sous-espace vectoriel. La réunion des <strong>bases</strong>, elle, convient quand la somme est directe.`],
      ["Oublier que la somme doit être E", T`« Directe » ne veut pas dire « égale à $E$ ». Il faut encore que la somme des dimensions soit $\dim E$.`]
    ] }
  ],
  atoi: T`Dans $\mathbb{R}^4$, quatre plans peuvent-ils être deux à deux supplémentaires ? Leur somme peut-elle être directe ?`
},
/* ================================================================== 20.2 */
{
  id: "stables-blocs", num: "20.2", titre: "Sous-espaces stables, matrices par blocs", court: "Stables et blocs", duree: 35,
  accroche: T`Un sous-espace stable est une pièce dont on ne sort pas : si le vecteur y est, son image aussi. Sur la matrice, cela se voit à un rectangle de zéros. Et plus il y a de zéros, plus les calculs sont simples.`,
  avant: [["Matrice d'une application linéaire", "matrice-application"], ["Changement de base", "changement-base"], ["Calculer un déterminant", "calcul-determinants"]],
  vignette: "blocsfig",
  blocs: [
    { type: "def", titre: "Sous-espace stable", 
      texte: T`Soit $u\in\mathcal{L}(E)$. Un sous-espace $F$ de $E$ est <strong>stable</strong> par $u$ si, pour tout $x\in F$, $u(x)\in F$. L'application $u_F:x\mapsto u(x)$, de $F$ dans $F$, est alors l'<strong>endomorphisme induit</strong> par $u$ sur $F$.`,
      suite: T`Il suffit de le vérifier sur une famille génératrice de $F$. $\{0\}$, $E$, $\mathrm{Ker}\,u$ et $\mathrm{Im}\,u$ sont toujours stables par $u$.` },
    { type: "thm", titre: "Lire la stabilité sur la matrice", colle: T`$F$ est stable par $u$ si et seulement si, dans une base adaptée, la matrice de $u$ a un bloc nul en bas à gauche`,
      enonce: T`Soit $\mathcal{B}=(e_1,\ldots,e_n)$ une base de $E$ dont les $d$ premiers vecteurs forment une base de $F$. $F$ est stable par $u$ si et seulement si la matrice de $u$ dans $\mathcal{B}$ est de la forme $\begin{pmatrix}A&B\\0&D\end{pmatrix}$, avec $A$ de taille $d$.`,
      note: T`$A$ est alors la matrice de $u_F$. Si $E=F\oplus G$ et si $G$ est stable lui aussi, dans une base adaptée $B=0$ : la matrice est diagonale par blocs.`,
      demo: [
        [T`Que contiennent les $d$ premières colonnes ?`, T`Les coordonnées de $u(e_1)$, …, $u(e_d)$ dans $\mathcal{B}$.`, T`Les $d$ premières colonnes contiennent les coordonnées de $u(e_1)$, …, $u(e_d)$ dans $\mathcal{B}$.`],
        [T`Que veut dire le bloc nul en bas à gauche ?`, T`Que $u(e_1)$, …, $u(e_d)$ n'ont pas de coordonnée sur $e_{d+1}$, …, $e_n$ : ils sont dans $F$.`, T`Le bloc en bas à gauche est nul si et seulement si ces vecteurs n'ont pas de coordonnée sur $e_{d+1}$, …, $e_n$, c'est-à-dire si $u(e_1)$, …, $u(e_d)$ sont dans $F$.`],
        [T`Pourquoi est-ce équivalent à la stabilité ?`, T`$(e_1,\ldots,e_d)$ engendre $F$ et $u$ est linéaire : $u(F)\subset F$ si et seulement si ces images sont dans $F$.`]
      ] },
    { type: "def", titre: "Découper une matrice", figure: "blocsfig",
      texte: T`Une matrice est <strong>triangulaire par blocs</strong> si les blocs situés sous la diagonale sont nuls, et <strong>diagonale par blocs</strong> si tous les blocs hors de la diagonale le sont. Les blocs diagonaux sont carrés. Chaque bloc nul dit qu'un sous-espace est stable.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Calculer par blocs", colle: T`le déterminant d'une matrice triangulaire par blocs est le produit des déterminants des blocs diagonaux`,
      enonce: T`Si les formats le permettent, les blocs se multiplient comme des nombres, en gardant l'ordre. Et si $A$ et $D$ sont carrées, $\det\begin{pmatrix}A&B\\0&D\end{pmatrix}=\det(A)\det(D)$.`,
      demo: [
        [T`Vérifie que $\begin{pmatrix}A&B\\0&D\end{pmatrix}=\begin{pmatrix}I&0\\0&D\end{pmatrix}\begin{pmatrix}A&B\\0&I\end{pmatrix}$.`, T`Par blocs, le produit est $\begin{pmatrix}IA+0&IB+0\\0+0&0+DI\end{pmatrix}$ : c'est bien la matrice de départ.`, T`Par blocs, $\begin{pmatrix}I&0\\0&D\end{pmatrix}\begin{pmatrix}A&B\\0&I\end{pmatrix}=\begin{pmatrix}A&B\\0&D\end{pmatrix}$. On admet la règle du produit par blocs.`],
        [T`Calcule le déterminant de chaque facteur.`, T`En développant le premier suivant ses premières colonnes, il reste $\det(D)$. En développant le second suivant ses dernières lignes, il reste $\det(A)$.`, T`En développant le premier facteur suivant ses premières colonnes, il reste $\det(D)$. En développant le second suivant ses dernières lignes, il reste $\det(A)$. Le déterminant d'un produit est le produit des déterminants : on conclut.`]
      ] },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Endomorphismes qui commutent", colle: T`si $u$ et $v$ commutent, le noyau et l'image de $v$ sont stables par $u$`,
      enonce: T`Si $u\circ v=v\circ u$, alors $\mathrm{Ker}\,v$ et $\mathrm{Im}\,v$ sont stables par $u$.`,
      demo: [
        [T`Soit $x\in\mathrm{Ker}\,v$. Que vaut $v(u(x))$ ?`, T`$v(u(x))=u(v(x))=u(0)=0$, donc $u(x)\in\mathrm{Ker}\,v$.`, T`Soit $x\in\mathrm{Ker}\,v$. Alors $v(u(x))=u(v(x))=u(0)=0$, donc $u(x)\in\mathrm{Ker}\,v$.`],
        [T`Et si $y=v(x)$ ?`, T`$u(y)=u(v(x))=v(u(x))$ est dans $\mathrm{Im}\,v$.`, T`Soit $y=v(x)$ un élément de $\mathrm{Im}\,v$. Alors $u(y)=u(v(x))=v(u(x))$ est dans $\mathrm{Im}\,v$.`]
      ] },
    { type: "methode", titre: "Simplifier une matrice avec deux sous-espaces stables",
      texte: T`On cherche des sous-espaces stables et supplémentaires, on prend une base de chacun, et on écrit la matrice dans la base obtenue. Un plan $ax+by+cz=0$ est stable dès que l'équation est encore vérifiée par l'image.`,
      exemple: T`$A=\begin{pmatrix}1&1&0\\1&0&1\\0&1&1\end{pmatrix}$ est la matrice de $u$ dans la base canonique de $\mathbb{R}^3$. On pose $P:x+y+z=0$ et $f_3=(1,1,1)$.`,
      etapes: [
        [T`$P$ est stable`, T`Les coordonnées de $u(x,y,z)$ sont $x+y$, $x+z$ et $y+z$. Leur somme est $2(x+y+z)$ : elle est nulle si $x+y+z=0$.`],
        [T`La droite dirigée par $f_3$ aussi`, T`$u(f_3)=(2,2,2)=2f_3$.`],
        ["Dans une base adaptée", T`Avec $f_1=(1,-1,0)$ et $f_2=(0,1,-1)$, base de $P$ : $u(f_1)=f_2$ et $u(f_2)=f_1$. La matrice est $\begin{pmatrix}0&1&0\\1&0&0\\0&0&2\end{pmatrix}$, diagonale par blocs.`]
      ] },
    { type: "pieges", items: [
      ["Croire que stable veut dire fixe", T`Dans un sous-espace stable, les vecteurs peuvent bouger. Ils restent seulement dans le sous-espace.`],
      ["Croire qu'il y a toujours un supplémentaire stable", T`Pour $\begin{pmatrix}1&1\\0&1\end{pmatrix}$, la droite dirigée par $(1,0)$ est stable, et c'est la seule.`],
      ["Échanger les blocs dans un produit", T`On écrit $AA'+BC'$, jamais $A'A+C'B$ : les blocs sont des matrices, et l'ordre compte.`]
    ] }
  ],
  atoi: T`Quels sont les sous-espaces de $\mathbb{R}^2$ stables par une rotation d'angle $\frac\pi2$ ? Et ceux de $\mathbb{R}^3$ stables par une rotation d'angle $\frac\pi2$ autour d'un axe ?`
},
/* ================================================================== 20.3 */
{
  id: "elements-propres", num: "20.3", titre: "Valeurs propres et vecteurs propres", court: "Vecteurs propres", duree: 40,
  accroche: T`Un endomorphisme déplace les vecteurs dans tous les sens. Mais il y a parfois des directions qu'il conserve : là, il se contente de multiplier par un nombre. Toute la suite repose sur ces directions.`,
  avant: [["Matrices semblables", "matrices-semblables"], ["Noyau et image", "noyau-image"], ["Rang d'une matrice", "rang-matrice"]],
  vignette: "anglesfig",
  blocs: [
    { type: "def", titre: "Valeur propre, vecteur propre", figure: "anglesfig",
      texte: T`Soit $u\in\mathcal{L}(E)$. Un nombre $\lambda\in\mathbb{K}$ est une <strong>valeur propre</strong> de $u$ s'il existe un vecteur $x$ <strong>non nul</strong> tel que`,
      formule: T`u(x)=\lambda x`,
      suite: T`On dit que $x$ est un <strong>vecteur propre</strong> associé à $\lambda$. La droite dirigée par $x$ est alors stable par $u$, et toute droite stable s'obtient ainsi.` },
    { type: "def", titre: "Sous-espace propre, spectre",
      texte: T`Le <strong>sous-espace propre</strong> associé à la valeur propre $\lambda$ contient les vecteurs propres associés à $\lambda$, et le vecteur nul :`,
      formule: T`E_\lambda(u)=\mathrm{Ker}(u-\lambda\,\mathrm{id}_E)`,
      suite: T`En dimension finie, l'ensemble des valeurs propres est le <strong>spectre</strong>, noté $\mathrm{Sp}(u)$. Pour une matrice $A\in\mathcal{M}_n(\mathbb{K})$, on résout $AX=\lambda X$ avec $X\neq0$, et $E_\lambda(A)=\mathrm{Ker}(A-\lambda I_n)$.` },
    { type: "thm", titre: "Reconnaître une valeur propre", colle: T`en dimension finie, $\lambda$ est valeur propre de $u$ si et seulement si $u-\lambda\,\mathrm{id}_E$ n'est pas bijectif`,
      enonce: T`$\lambda$ est valeur propre de $u$ si et seulement si $u-\lambda\,\mathrm{id}_E$ n'est pas injectif. En dimension finie, cela revient à dire que $\det(u-\lambda\,\mathrm{id}_E)=0$.`,
      note: T`En particulier, $0$ est valeur propre de $u$ si et seulement si $u$ n'est pas injectif.`,
      demo: [
        [T`Écris $u(x)=\lambda x$ avec un noyau.`, T`$u(x)=\lambda x$ équivaut à $(u-\lambda\,\mathrm{id}_E)(x)=0$.`, T`$u(x)=\lambda x$ équivaut à $(u-\lambda\,\mathrm{id}_E)(x)=0$, c'est-à-dire à $x\in\mathrm{Ker}(u-\lambda\,\mathrm{id}_E)$.`],
        [T`Quand existe-t-il un tel $x$ non nul ?`, T`Quand ce noyau n'est pas réduit à $\{0\}$, c'est-à-dire quand $u-\lambda\,\mathrm{id}_E$ n'est pas injectif.`, T`Un tel vecteur non nul existe si et seulement si ce noyau n'est pas réduit à $\{0\}$, c'est-à-dire si $u-\lambda\,\mathrm{id}_E$ n'est pas injectif.`],
        [T`Que change la dimension finie ?`, T`Un endomorphisme injectif y est bijectif, et il est bijectif si et seulement si son déterminant n'est pas nul.`, T`En dimension finie, un endomorphisme est injectif si et seulement s'il est bijectif, donc si et seulement si son déterminant n'est pas nul.`]
      ] },
    { type: "thm", titre: "Les sous-espaces propres sont en somme directe", colle: T`des sous-espaces propres associés à des valeurs propres distinctes sont en somme directe`,
      enonce: T`Si $\lambda_1,\ldots,\lambda_p$ sont des valeurs propres <strong>distinctes</strong> de $u$, la somme $E_{\lambda_1}(u)+\cdots+E_{\lambda_p}(u)$ est directe.`,
      note: T`Donc des vecteurs propres associés à des valeurs propres distinctes forment une famille libre. En dimension $n$, il y a au plus $n$ valeurs propres.`,
      demo: [
        [T`On raisonne par récurrence sur $p$. Que faut-il montrer au rang $p$ ?`, T`Si $x_1+\cdots+x_p=0$ avec $x_i\in E_{\lambda_i}(u)$, alors tous les $x_i$ sont nuls. Pour $p=1$, c'est évident.`, T`Par récurrence sur $p$. Pour $p=1$, il n'y a rien à montrer. Supposons le résultat vrai pour $p-1$ valeurs propres, et soit $x_1+\cdots+x_p=0$ avec $x_i\in E_{\lambda_i}(u)$.`],
        [T`Obtiens une deuxième relation entre les $x_i$.`, T`On applique $u$ : $\lambda_1x_1+\cdots+\lambda_px_p=0$.`, T`On applique $u$ à cette égalité : $\lambda_1x_1+\cdots+\lambda_px_p=0$.`],
        [T`Combine les deux pour éliminer $x_p$.`, T`$(\lambda_1-\lambda_p)x_1+\cdots+(\lambda_{p-1}-\lambda_p)x_{p-1}=0$.`, T`On retranche $\lambda_p$ fois la première : $(\lambda_1-\lambda_p)x_1+\cdots+(\lambda_{p-1}-\lambda_p)x_{p-1}=0$.`],
        [T`Conclus.`, T`Par hypothèse de récurrence, chaque terme est nul. Comme $\lambda_i\neq\lambda_p$, $x_i=0$ pour $i<p$, puis $x_p=0$.`, T`Par hypothèse de récurrence, chaque terme est nul. Comme $\lambda_i\neq\lambda_p$, $x_i=0$ pour $i<p$. Il reste $x_p=0$.`]
      ] },
    { type: "prop", fil: ["mp", "pc", "psi"], titre: "Quand u et v commutent", items: [
      T`Si $u\circ v=v\circ u$, chaque sous-espace propre de $u$ est stable par $v$ : c'est le noyau de $u-\lambda\,\mathrm{id}_E$, qui commute avec $v$.`
    ] },
    { type: "methode", titre: "Trouver un sous-espace propre",
      texte: T`Pour un $\lambda$ donné, on résout $(A-\lambda I_n)X=0$. Si la seule solution est $0$, $\lambda$ n'est pas valeur propre. Avant tout calcul, on regarde les sommes des lignes : si elles valent toutes $s$, la colonne formée de $1$ est propre pour $s$.`,
      exemple: T`$A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.`,
      etapes: [
        ["Un vecteur propre visible", T`Chaque ligne a pour somme $4$ : $(1,1,1)$ est propre pour la valeur propre $4$.`],
        ["Une valeur à essayer", T`$A-I_3$ a trois lignes égales à $(1,1,1)$ : elle n'est pas inversible, donc $1$ est valeur propre.`],
        ["Le sous-espace propre", T`$(A-I_3)X=0$ équivaut à $x+y+z=0$ : $E_1(A)=\mathrm{Vect}\big((1,-1,0),(0,1,-1)\big)$, de dimension $2$.`]
      ] },
    { type: "pieges", items: [
      ["Accepter le vecteur nul", T`$u(0)=\lambda\times0$ pour tout $\lambda$ : si l'on acceptait $0$, tout nombre serait valeur propre.`],
      ["Refuser la valeur propre 0", T`$\lambda=0$ est permis, c'est $x=0$ qui ne l'est pas. $0$ est valeur propre dès que $\mathrm{Ker}\,u\neq\{0\}$.`],
      ["Additionner des valeurs propres", T`Une valeur propre de $u+v$ n'est pas, en général, la somme d'une valeur propre de $u$ et d'une de $v$ : les vecteurs propres sont différents.`]
    ] }
  ],
  atoi: T`$D:f\mapsto f'$ est un endomorphisme de l'espace des fonctions de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$. Quelles sont ses valeurs propres ? Que peut-on en déduire pour la famille des fonctions $x\mapsto e^{kx}$, $k\in\mathbb{N}$ ?`
},
/* ================================================================== 20.4 */
{
  id: "polynome-caracteristique", num: "20.4", titre: "Polynôme caractéristique", court: "Polynôme caractéristique", duree: 40,
  accroche: T`Chercher les valeurs propres au hasard n'est pas une méthode. Un déterminant les donne toutes d'un coup : ce sont les racines d'un polynôme, et ses coefficients se lisent en partie sur la matrice.`,
  avant: [["Calculer un déterminant", "calcul-determinants"], ["Racines et multiplicité", "racines-multiplicite"], ["Matrices semblables", "matrices-semblables"]],
  vignette: "polycarfig",
  blocs: [
    { type: "thm", titre: "La trace", colle: T`$\mathrm{tr}(AB)=\mathrm{tr}(BA)$, et deux matrices semblables ont la même trace`,
      enonce: T`La <strong>trace</strong> d'une matrice carrée est la somme de ses coefficients diagonaux. Elle est linéaire, et $\mathrm{tr}(AB)=\mathrm{tr}(BA)$. Deux matrices semblables ont donc la même trace.`,
      note: T`Cela permet de définir $\mathrm{tr}(u)$ : c'est la trace de sa matrice dans n'importe quelle base. C'est un rappel si tu viens de MPSI ou de MP2I.`,
      demo: [
        [T`Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,n}(\mathbb{K})$. Écris $\mathrm{tr}(AB)$ avec les coefficients.`, T`$\mathrm{tr}(AB)=\sum_{i=1}^{n}\sum_{k=1}^{p}a_{i,k}b_{k,i}$.`, T`Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,n}(\mathbb{K})$. $\mathrm{tr}(AB)=\sum_{i=1}^{n}\sum_{k=1}^{p}a_{i,k}b_{k,i}$.`],
        [T`Échange les deux sommes.`, T`$\sum_{k=1}^{p}\sum_{i=1}^{n}b_{k,i}a_{i,k}=\mathrm{tr}(BA)$.`, T`On échange les deux sommes : $\sum_{k=1}^{p}\sum_{i=1}^{n}b_{k,i}a_{i,k}=\mathrm{tr}(BA)$.`],
        [T`Et si $A'=P^{-1}AP$ ?`, T`$\mathrm{tr}\big(P^{-1}(AP)\big)=\mathrm{tr}\big((AP)P^{-1}\big)=\mathrm{tr}(A)$.`, T`Si $A'=P^{-1}AP$, alors $\mathrm{tr}(A')=\mathrm{tr}\big(P^{-1}(AP)\big)=\mathrm{tr}\big((AP)P^{-1}\big)=\mathrm{tr}(A)$.`]
      ] },
    { type: "def", titre: "Polynôme caractéristique", figure: "polycarfig",
      texte: T`Le <strong>polynôme caractéristique</strong> de $A\in\mathcal{M}_n(\mathbb{K})$ est`,
      formule: T`\chi_A(X)=\det(XI_n-A)`,
      suite: T`Deux matrices semblables ont le même : $\det(XI_n-P^{-1}AP)=\det\big(P^{-1}(XI_n-A)P\big)=\chi_A(X)$. On définit donc $\chi_u$ avec la matrice de $u$ dans n'importe quelle base.` },
    { type: "thm", titre: "Racines et coefficients", colle: T`les valeurs propres de $A$ sont les racines de $\chi_A$`,
      enonce: T`Les valeurs propres de $A$ dans $\mathbb{K}$ sont les racines de $\chi_A$ dans $\mathbb{K}$. De plus, $\chi_A$ est unitaire, de degré $n$ :`,
      liste: [T`$\chi_A(X)=X^n-\mathrm{tr}(A)X^{n-1}+\cdots+(-1)^n\det(A)$ ;`, T`en taille $2$ : $\chi_A(X)=X^2-\mathrm{tr}(A)X+\det(A)$.`],
      demo: [
        [T`Quand $\lambda$ est-il valeur propre ?`, T`Quand $A-\lambda I_n$ n'est pas inversible, c'est-à-dire quand $\det(\lambda I_n-A)=0$, soit $\chi_A(\lambda)=0$.`, T`$\lambda$ est valeur propre si et seulement si $A-\lambda I_n$ n'est pas inversible, c'est-à-dire si $\det(\lambda I_n-A)=0$, soit $\chi_A(\lambda)=0$.`],
        [T`Quel est le coefficient constant ?`, T`$\chi_A(0)=\det(-A)=(-1)^n\det(A)$.`, T`Le coefficient constant est $\chi_A(0)=\det(-A)=(-1)^n\det(A)$.`],
        [T`Quand on développe le déterminant, quels produits contiennent $X^n$ ou $X^{n-1}$ ?`, T`Un seul : $(X-a_{1,1})(X-a_{2,2})\cdots(X-a_{n,n})$. Tout autre produit évite au moins deux coefficients diagonaux, donc son degré est au plus $n-2$.`, T`Quand on développe le déterminant, le produit $(X-a_{1,1})\cdots(X-a_{n,n})$ est le seul de degré supérieur ou égal à $n-1$ : tout autre évite au moins deux coefficients diagonaux.`],
        [T`Développe ce produit.`, T`$X^n-(a_{1,1}+\cdots+a_{n,n})X^{n-1}+\cdots$ : on lit la trace.`, T`Il vaut $X^n-(a_{1,1}+\cdots+a_{n,n})X^{n-1}+\cdots$ : $\chi_A$ est unitaire de degré $n$, et l'on lit la trace.`]
      ] },
    { type: "prop", titre: "À lire sans calcul", items: [
      T`Si $A$ est triangulaire, $\chi_A(X)=(X-a_{1,1})\cdots(X-a_{n,n})$ : les valeurs propres sont sur la diagonale.`,
      T`$\chi_{A^\top}=\chi_A$ : $A$ et $A^\top$ ont les mêmes valeurs propres, mais pas les mêmes vecteurs propres.`,
      T`Dans $\mathbb{C}$, toute matrice carrée a au moins une valeur propre. Dans $\mathbb{R}$, ce n'est sûr que si $n$ est impair.`,
      T`Si $A$ est réelle et si $\lambda$ est une valeur propre complexe, $\overline\lambda$ en est une aussi : on conjugue $AX=\lambda X$.`
    ] },
    { type: "methode", titre: "Obtenir un polynôme déjà factorisé",
      texte: T`En taille $3$, développer tout de suite donne un polynôme de degré $3$ à factoriser. Mieux vaut faire apparaître un facteur $X-\lambda$ dans une ligne ou une colonne, puis le sortir du déterminant.`,
      exemple: T`$A=\begin{pmatrix}1&2&1\\2&1&1\\1&1&2\end{pmatrix}$.`,
      etapes: [
        ["Un facteur", T`$\chi_A(X)=\begin{vmatrix}X-1&-2&-1\\-2&X-1&-1\\-1&-1&X-2\end{vmatrix}$. Chaque ligne a pour somme $X-4$ : $C_1\leftarrow C_1+C_2+C_3$ met $X-4$ partout dans $C_1$.`],
        ["Des zéros", T`On sort $X-4$, puis $L_2\leftarrow L_2-L_1$ et $L_3\leftarrow L_3-L_1$ : $\chi_A(X)=(X-4)\begin{vmatrix}1&-2&-1\\0&X+1&0\\0&1&X-1\end{vmatrix}$.`],
        ["Conclure", T`$\chi_A(X)=(X-4)(X+1)(X-1)$. On contrôle : $4-1+1=4=\mathrm{tr}(A)$.`]
      ] },
    { type: "pieges", items: [
      ["Chercher les valeurs propres sur une matrice échelonnée", T`Les opérations sur les lignes de $A$ changent les valeurs propres. On les fait sur le déterminant de $XI_n-A$.`],
      ["Oublier de dire dans quel corps", T`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ n'a pas de valeur propre réelle, mais elle a deux valeurs propres complexes, $i$ et $-i$.`],
      ["Se tromper de signe devant le déterminant", T`Le coefficient constant est $(-1)^n\det(A)$ : en taille $3$, c'est $-\det(A)$.`]
    ] }
  ],
  atoi: T`Deux matrices qui ont le même polynôme caractéristique sont-elles semblables ? Cherche un contre-exemple en taille $2$, avec une seule valeur propre.`
},
/* ================================================================== 20.5 */
{
  id: "multiplicite-propre", num: "20.5", titre: "Multiplicité et dimension", court: "Multiplicité", duree: 30,
  accroche: T`Une racine double du polynôme caractéristique promet deux directions propres. La promesse n'est pas toujours tenue. C'est là, et seulement là, que la diagonalisation peut échouer.`,
  avant: [["Racines et multiplicité", "racines-multiplicite"], ["Rang d'une matrice", "rang-matrice"], ["Dimension", "dimension"]],
  vignette: "multfig",
  blocs: [
    { type: "def", titre: "Multiplicité d'une valeur propre", figure: "multfig",
      texte: T`La <strong>multiplicité</strong> $m_\lambda$ d'une valeur propre $\lambda$ de $u$ est sa multiplicité comme racine de $\chi_u$. Le polynôme $\chi_u$ est <strong>scindé</strong> sur $\mathbb{K}$ s'il est produit de facteurs de degré $1$ :`,
      formule: T`\chi_u(X)=(X-\lambda_1)^{m_1}\cdots(X-\lambda_p)^{m_p}`,
      suite: T`La somme des multiplicités est au plus $n=\dim E$. Elle vaut $n$ si et seulement si $\chi_u$ est scindé, ce qui est toujours vrai sur $\mathbb{C}$.` },
    { type: "thm", titre: "La dimension ne dépasse pas la multiplicité", colle: T`si $\lambda$ est valeur propre de multiplicité $m_\lambda$, alors $1\leqslant\dim E_\lambda(u)\leqslant m_\lambda$`,
      enonce: T`Si $\lambda$ est une valeur propre de $u$, de multiplicité $m_\lambda$, alors $1\leqslant\dim E_\lambda(u)\leqslant m_\lambda$.`,
      note: T`Pour une valeur propre <strong>simple</strong> ($m_\lambda=1$), le sous-espace propre est donc toujours une droite : aucun calcul de dimension à faire.`,
      demo: [
        [T`D'où vient l'inégalité de gauche ?`, T`$\lambda$ est valeur propre, donc $E_\lambda(u)\neq\{0\}$.`, T`$\lambda$ est valeur propre, donc $E_\lambda(u)\neq\{0\}$ : sa dimension $d$ est au moins $1$.`],
        [T`Complète une base de $E_\lambda(u)$ en une base de $E$. Quelle est la matrice de $u$ ?`, T`$\begin{pmatrix}\lambda I_d&B\\0&D\end{pmatrix}$, où $d=\dim E_\lambda(u)$.`, T`On complète une base de $E_\lambda(u)$ en une base de $E$. La matrice de $u$ y est $\begin{pmatrix}\lambda I_d&B\\0&D\end{pmatrix}$.`],
        [T`Calcule $\chi_u$ en développant $d$ fois suivant la première colonne.`, T`$\chi_u(X)=(X-\lambda)^d\chi_D(X)$.`, T`En développant $d$ fois suivant la première colonne, $\chi_u(X)=(X-\lambda)^d\chi_D(X)$.`],
        [T`Conclus.`, T`$(X-\lambda)^d$ divise $\chi_u$ : la multiplicité de $\lambda$ est au moins $d$.`, T`Donc $(X-\lambda)^d$ divise $\chi_u$ : la multiplicité $m_\lambda$ est au moins $d$.`]
      ] },
    { type: "thm", titre: "Trace et déterminant", colle: T`si $\chi_A$ est scindé, la trace est la somme des valeurs propres et le déterminant est leur produit`,
      enonce: T`On suppose $\chi_A$ scindé, de racines distinctes $\lambda_1,\ldots,\lambda_p$, de multiplicités $m_1,\ldots,m_p$. Alors :`,
      liste: [T`$\mathrm{tr}(A)=m_1\lambda_1+\cdots+m_p\lambda_p$ ;`, T`$\det(A)=\lambda_1^{m_1}\times\cdots\times\lambda_p^{m_p}$.`],
      demo: [
        [T`Quel est le coefficient de $X^{n-1}$ dans $\chi_A$ ? Calcule-le de deux façons.`, T`C'est $-\mathrm{tr}(A)$. En développant la forme factorisée, on trouve $-(m_1\lambda_1+\cdots+m_p\lambda_p)$.`, T`Le coefficient de $X^{n-1}$ dans $\chi_A$ est $-\mathrm{tr}(A)$. En développant la forme factorisée, on trouve $-(m_1\lambda_1+\cdots+m_p\lambda_p)$.`],
        [T`Et le coefficient constant ?`, T`$(-1)^n\det(A)=\chi_A(0)=(-1)^n\lambda_1^{m_1}\cdots\lambda_p^{m_p}$, car $m_1+\cdots+m_p=n$.`, T`Le coefficient constant est $(-1)^n\det(A)$, et c'est aussi $\chi_A(0)=(-1)^n\lambda_1^{m_1}\cdots\lambda_p^{m_p}$, car $m_1+\cdots+m_p=n$.`]
      ] },
    { type: "methode", titre: "Calculer la dimension d'un sous-espace propre",
      texte: T`$\dim E_\lambda(A)=n-\mathrm{rg}(A-\lambda I_n)$, d'après le théorème du rang. On écrit $A-\lambda I_n$ et on lit son rang : inutile de résoudre le système si l'on veut seulement la dimension.`,
      exemple: T`$A=\begin{pmatrix}2&0&0\\1&1&1\\1&-1&3\end{pmatrix}$.`,
      etapes: [
        ["Le polynôme caractéristique", T`En développant suivant la première ligne : $\chi_A(X)=(X-2)\big((X-1)(X-3)+1\big)=(X-2)^3$.`],
        ["Le rang", T`$A-2I_3=\begin{pmatrix}0&0&0\\1&-1&1\\1&-1&1\end{pmatrix}$ est de rang $1$.`],
        ["La dimension", T`$\dim E_2(A)=3-1=2$, alors que $2$ est de multiplicité $3$ : l'inégalité est stricte.`]
      ] },
    { type: "pieges", items: [
      ["Prendre la multiplicité pour la dimension", T`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ a une valeur propre de multiplicité $2$ et un sous-espace propre de dimension $1$.`],
      ["Oublier les multiplicités dans la trace", T`Une valeur propre double compte deux fois dans la somme, et au carré dans le produit.`],
      ["Appliquer la formule de la trace quand il manque des valeurs propres réelles", T`Il faut que $\chi_A$ soit scindé. Sinon, on passe dans $\mathbb{C}$ : la formule y est toujours vraie.`]
    ] }
  ],
  atoi: T`$A\in\mathcal{M}_4(\mathbb{R})$ est de rang $1$. Que peut-on dire de la multiplicité de la valeur propre $0$ ? Combien $A$ peut-elle avoir d'autres valeurs propres ?`
},
/* ================================================================== 20.6 */
{
  id: "diagonalisable", num: "20.6", titre: "Diagonalisable ou pas ?", court: "Diagonalisable ?", duree: 40,
  accroche: T`Dans la bonne base, certains endomorphismes ne font plus que multiplier chaque axe par un nombre. Lesquels ? La réponse tient en deux vérifications, et bien souvent en une seule.`,
  avant: [["Matrices semblables", "matrices-semblables"], ["Projecteurs et symétries", "projecteurs-symetries"], ["Polynômes irréductibles", "polynomes-irreductibles"]],
  vignette: "direcfig",
  blocs: [
    { type: "def", titre: "Diagonalisable", figure: "direcfig",
      texte: T`Soit $E$ de dimension finie $n\geqslant1$. $u\in\mathcal{L}(E)$ est <strong>diagonalisable</strong> s'il existe une base de $E$ dans laquelle sa matrice est diagonale. Une matrice carrée est diagonalisable si elle est semblable à une matrice diagonale.`,
      suite: T`Une base convient si et seulement si elle est formée de <strong>vecteurs propres</strong>. Les nombres de la diagonale sont alors les valeurs propres.` },
    { type: "thm", titre: "Les critères", colle: T`$u$ est diagonalisable si et seulement si $\chi_u$ est scindé et si, pour chaque valeur propre, la dimension du sous-espace propre est égale à la multiplicité`,
      enonce: T`En dimension $n$, ces propriétés sont équivalentes :`,
      liste: [T`$u$ est diagonalisable ;`, T`$E$ est la somme directe des sous-espaces propres de $u$ ;`, T`la somme des dimensions des sous-espaces propres est $n$ ;`, T`$\chi_u$ est scindé sur $\mathbb{K}$, et $\dim E_\lambda(u)=m_\lambda$ pour toute valeur propre $\lambda$.`],
      demo: [
        [T`Soit $S$ la somme des sous-espaces propres. Quelle est sa dimension ?`, T`La somme est directe, donc $\dim S$ est la somme des $\dim E_\lambda(u)$. Les propriétés 2 et 3 disent toutes les deux que $\dim S=n$.`, T`La somme $S$ des sous-espaces propres est directe, donc $\dim S$ est la somme des $\dim E_\lambda(u)$. Les propriétés 2 et 3 disent toutes les deux que $\dim S=n$.`],
        [T`Pourquoi 1 équivaut-il à 2 ?`, T`S'il existe une base de vecteurs propres, elle est contenue dans $S$, donc $S=E$. Réciproquement, si $S=E$, une base adaptée à la somme directe est formée de vecteurs propres.`, T`S'il existe une base de vecteurs propres, elle est contenue dans $S$, donc $S=E$. Réciproquement, si $S=E$, une base adaptée à la somme directe est formée de vecteurs propres : 1 équivaut à 2.`],
        [T`Compare $\sum\dim E_\lambda(u)$, $\sum m_\lambda$ et $n$.`, T`$\sum\dim E_\lambda(u)\leqslant\sum m_\lambda\leqslant n$.`, T`Comme $\dim E_\lambda(u)\leqslant m_\lambda$, on a $\sum\dim E_\lambda(u)\leqslant\sum m_\lambda\leqslant n$.`],
        [T`Quand la première somme vaut-elle $n$ ?`, T`Quand les deux inégalités sont des égalités : $\chi_u$ est scindé, et chaque dimension est égale à la multiplicité.`, T`La première somme vaut $n$ si et seulement si les deux inégalités sont des égalités : $\chi_u$ est scindé, et $\dim E_\lambda(u)=m_\lambda$ pour tout $\lambda$. Donc 3 équivaut à 4.`]
      ] },
    { type: "thm", titre: "Le cas facile", colle: T`en dimension $n$, un endomorphisme qui a $n$ valeurs propres distinctes est diagonalisable`,
      enonce: T`En dimension $n$, si $u$ a $n$ valeurs propres distinctes, alors $u$ est diagonalisable, et tous ses sous-espaces propres sont des droites.`,
      demo: [
        [T`Que vaut au moins la somme des dimensions des sous-espaces propres ?`, T`Chacune vaut au moins $1$, et il y en a $n$ : la somme vaut au moins $n$.`, T`Chaque sous-espace propre est de dimension au moins $1$, et il y en a $n$ : la somme des dimensions vaut au moins $n$.`],
        [T`Peut-elle dépasser $n$ ?`, T`Non, car la somme est directe dans un espace de dimension $n$. Elle vaut donc $n$, et chaque dimension est $1$.`, T`Elle ne dépasse pas $n$, car la somme est directe dans un espace de dimension $n$. Elle vaut donc $n$ : $u$ est diagonalisable, et chaque dimension est $1$.`]
      ] },
    { type: "thm", titre: "Projecteurs et symétries", colle: T`les projecteurs et les symétries sont diagonalisables`,
      enonce: T`Un projecteur est diagonalisable, et son spectre est contenu dans $\{0,1\}$. Une symétrie est diagonalisable, et son spectre est contenu dans $\{-1,1\}$.`,
      demo: [
        [T`Soit $p$ un projecteur. Quelle décomposition de $E$ connais-tu ?`, T`$E=\mathrm{Im}\,p\oplus\mathrm{Ker}\,p$, avec $\mathrm{Im}\,p=\mathrm{Ker}(p-\mathrm{id}_E)$.`, T`Si $p$ est un projecteur, $E=\mathrm{Im}\,p\oplus\mathrm{Ker}\,p$, avec $\mathrm{Im}\,p=\mathrm{Ker}(p-\mathrm{id}_E)$.`],
        [T`Que donne une base adaptée ?`, T`Des vecteurs $x$ avec $p(x)=x$, puis avec $p(x)=0$ : ce sont des vecteurs propres.`, T`Une base adaptée est formée de vecteurs $x$ tels que $p(x)=x$ ou $p(x)=0$ : ce sont des vecteurs propres, et $p$ est diagonalisable.`],
        [T`Et pour une symétrie $s$ ?`, T`De même, avec $E=\mathrm{Ker}(s-\mathrm{id}_E)\oplus\mathrm{Ker}(s+\mathrm{id}_E)$.`, T`Pour une symétrie $s$, on fait de même avec $E=\mathrm{Ker}(s-\mathrm{id}_E)\oplus\mathrm{Ker}(s+\mathrm{id}_E)$.`]
      ] },
    { type: "methode", titre: "Décider si une matrice est diagonalisable",
      texte: T`On factorise $\chi_A$. S'il n'est pas scindé, c'est non. Si toutes ses racines sont simples, c'est oui. Sinon, on calcule la dimension du sous-espace propre pour chaque racine <strong>multiple</strong>, et pour elles seulement.`,
      exemple: T`Pour quels réels $a$ la matrice $A=\begin{pmatrix}1&a&1\\0&1&1\\0&0&2\end{pmatrix}$ est-elle diagonalisable ?`,
      etapes: [
        ["Le polynôme caractéristique", T`$A$ est triangulaire : $\chi_A(X)=(X-1)^2(X-2)$, scindé. Seule la racine double $1$ est à étudier.`],
        ["La dimension", T`$A-I_3=\begin{pmatrix}0&a&1\\0&0&1\\0&0&1\end{pmatrix}$ est de rang $1$ si $a=0$, et de rang $2$ sinon.`],
        ["Conclure", T`$\dim E_1(A)=2$ si et seulement si $a=0$ : $A$ est diagonalisable si et seulement si $a=0$.`]
      ] },
    { type: "pieges", items: [
      ["Croire qu'il faut n valeurs propres distinctes", T`C'est suffisant, pas nécessaire : $I_n$ est diagonale, avec une seule valeur propre.`],
      ["S'arrêter à « scindé »", T`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ a un polynôme scindé. Si elle était diagonalisable, elle serait semblable à $I_2$, donc égale à $I_2$.`],
      ["Oublier le corps", T`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ n'est pas diagonalisable sur $\mathbb{R}$, mais elle l'est sur $\mathbb{C}$.`]
    ] }
  ],
  atoi: T`$A$ est diagonalisable et n'a qu'une seule valeur propre. Que vaut $A$ ? En déduire, sans calcul de rang, que $\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$ n'est pas diagonalisable.`
},
/* ================================================================== 20.7 */
{
  id: "diagonaliser", num: "20.7", titre: "Diagonaliser, calculer des puissances", court: "Diagonaliser", duree: 40,
  accroche: T`Élever une matrice à la puissance cent, à la main ? Impossible, sauf si elle est diagonale. Alors on change de base, on calcule, et on revient.`,
  avant: [["Changement de base", "changement-base"], ["Puissances d'une matrice", "puissances-matrices"], ["Matrices inversibles", "matrices-inversibles"]],
  vignette: "itererfig",
  blocs: [
    { type: "thm", titre: "La formule de diagonalisation", colle: T`si $P$ est inversible, $A=PDP^{-1}$ avec $D$ diagonale si et seulement si les colonnes de $P$ sont des vecteurs propres de $A$`,
      enonce: T`Soit $P$ une matrice inversible de colonnes $V_1,\ldots,V_n$, et $D$ la matrice diagonale de coefficients $\lambda_1,\ldots,\lambda_n$. Alors $A=PDP^{-1}$ si et seulement si $AV_j=\lambda_jV_j$ pour tout $j$.`,
      note: T`L'ordre compte : la $j$-ième colonne de $P$ correspond au $j$-ième coefficient de $D$.`,
      demo: [
        [T`Comment se débarrasser de $P^{-1}$ ?`, T`On multiplie à droite par $P$, qui est inversible : $A=PDP^{-1}$ équivaut à $AP=PD$.`, T`$P$ étant inversible, $A=PDP^{-1}$ équivaut à $AP=PD$.`],
        [T`Quelle est la colonne $j$ de $AP$ ? Et celle de $PD$ ?`, T`Pour $AP$, c'est $AV_j$. Pour $PD$, c'est $\lambda_jV_j$, car multiplier à droite par $D$ multiplie chaque colonne par un nombre.`, T`La colonne $j$ de $AP$ est $AV_j$. Celle de $PD$ est $\lambda_jV_j$, car multiplier à droite par $D$ multiplie chaque colonne par un nombre. D'où le résultat.`]
      ] },
    { type: "thm", titre: "Puissances", colle: T`si $A=PDP^{-1}$, alors $A^k=PD^kP^{-1}$ pour tout $k\in\mathbb{N}$`,
      enonce: T`Si $A=PDP^{-1}$, alors $A^k=PD^kP^{-1}$ pour tout $k\in\mathbb{N}$, et $D^k$ est la matrice diagonale de coefficients $\lambda_1^k,\ldots,\lambda_n^k$.`,
      note: T`Si aucune valeur propre n'est nulle, $A$ est inversible, et la formule reste vraie pour $k\in\mathbb{Z}$.`,
      demo: [
        [T`On raisonne par récurrence. Qu'écrit-on pour $k=0$ ?`, T`$PD^0P^{-1}=PP^{-1}=I_n=A^0$.`, T`Par récurrence. Pour $k=0$, $PD^0P^{-1}=PP^{-1}=I_n=A^0$.`],
        [T`Passe de $k$ à $k+1$.`, T`$A^{k+1}=A^kA=PD^kP^{-1}PDP^{-1}=PD^kDP^{-1}=PD^{k+1}P^{-1}$.`, T`Si $A^k=PD^kP^{-1}$, alors $A^{k+1}=A^kA=PD^kP^{-1}PDP^{-1}=PD^kDP^{-1}=PD^{k+1}P^{-1}$.`]
      ] },
    { type: "def", titre: "Sans matrice inverse", figure: "itererfig",
      texte: T`Pour calculer $A^kX$, on peut éviter $P^{-1}$ : on décompose $X$ en une somme de vecteurs propres, et chacun est multiplié par la puissance de sa valeur propre.`,
      formule: T`X=X_1+\cdots+X_p\ \Rightarrow\ A^kX=\lambda_1^kX_1+\cdots+\lambda_p^kX_p` },
    { type: "methode", titre: "Diagonaliser, puis calculer les puissances",
      texte: T`Quatre temps : valeurs propres, sous-espaces propres, matrices $P$ et $D$, puis $P^{-1}$ si l'on veut $A^k$. On vérifie toujours $AP=PD$, qui ne demande pas l'inverse.`,
      exemple: T`$A=\begin{pmatrix}1&1\\-2&4\end{pmatrix}$. Calculer $A^k$.`,
      etapes: [
        ["Les valeurs propres", T`$\chi_A(X)=X^2-5X+6=(X-2)(X-3)$ : deux valeurs propres distinctes en taille $2$, $A$ est diagonalisable.`],
        ["Les vecteurs propres", T`$A-2I_2$ donne $y=x$ et $A-3I_2$ donne $y=2x$ : $E_2(A)=\mathrm{Vect}\big((1,1)\big)$ et $E_3(A)=\mathrm{Vect}\big((1,2)\big)$.`],
        [T`$P$, $D$ et $P^{-1}$`, T`$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $D=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ et $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$.`],
        [T`$A^k=PD^kP^{-1}$`, T`$A^k=\begin{pmatrix}2^{k+1}-3^k&3^k-2^k\\2^{k+1}-2\times3^k&2\times3^k-2^k\end{pmatrix}$. On contrôle avec $k=0$ et $k=1$.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $A=P^{-1}DP$`, T`$P$ traduit des nouvelles coordonnées vers les anciennes : c'est $A=PDP^{-1}$, et $D=P^{-1}AP$.`],
      ["Ranger les colonnes dans un autre ordre que la diagonale", T`Si $V_1$ est propre pour $3$, le premier coefficient de $D$ est $3$.`],
      [T`Élever $P$ à la puissance $k$`, T`Les $P^{-1}P$ se simplifient au milieu : seule $D$ est élevée à la puissance $k$.`]
    ] }
  ],
  atoi: T`$A$ est diagonalisable, à valeurs propres réelles positives. Montre qu'il existe une matrice $B$ telle que $B^2=A$. Est-ce encore vrai si une valeur propre est négative ?`
},
/* ================================================================== 20.8 */
{
  id: "suites-matrices", num: "20.8", titre: "Suites et évolutions", court: "Suites et matrices", duree: 40,
  accroche: T`Deux populations qui échangent des habitants, une suite définie par ses deux derniers termes : même mécanisme. Chaque étape multiplie par la même matrice. À long terme, une seule valeur propre décide de tout.`,
  avant: [["Récurrences linéaires", "recurrences-lineaires"], ["Puissances d'une matrice", "puissances-matrices"], ["Limite d'une suite", "limite"]],
  vignette: "evolfig",
  blocs: [
    { type: "def", titre: "Suite de colonnes", figure: "evolfig",
      texte: T`Soit $A\in\mathcal{M}_p(\mathbb{K})$ et $(X_n)$ une suite de colonnes telle que $X_{n+1}=AX_n$ pour tout $n$. Alors, par récurrence :`,
      formule: T`X_n=A^nX_0`,
      suite: T`Calculer $X_n$, c'est donc calculer une puissance de matrice, ou décomposer $X_0$ sur des vecteurs propres.` },
    { type: "thm", titre: "Forme des solutions", colle: T`si $A$ est diagonalisable et si $X_{n+1}=AX_n$, alors $X_n=c_1\lambda_1^nV_1+\cdots+c_p\lambda_p^nV_p$`,
      enonce: T`Si $(V_1,\ldots,V_p)$ est une base de vecteurs propres de $A$, avec $AV_i=\lambda_iV_i$, et si $X_0=c_1V_1+\cdots+c_pV_p$, alors, pour tout $n$ : $X_n=c_1\lambda_1^nV_1+\cdots+c_p\lambda_p^nV_p$.`,
      note: T`Si $|\lambda_1|>|\lambda_i|$ pour tout $i\geqslant2$, on dit que $\lambda_1$ est <strong>dominante</strong>. Alors $\frac{1}{\lambda_1^n}X_n$ tend vers $c_1V_1$ : à long terme, la direction est celle de $V_1$.`,
      demo: [
        [T`Que vaut $A^nV_i$ ?`, T`$\lambda_i^nV_i$, par récurrence.`, T`Par récurrence, $A^nV_i=\lambda_i^nV_i$ pour tout $n$ : en effet, $A^{n+1}V_i=\lambda_i^nAV_i=\lambda_i^{n+1}V_i$.`],
        [T`Applique $A^n$ à la décomposition de $X_0$.`, T`$X_n=A^nX_0=c_1A^nV_1+\cdots+c_pA^nV_p=c_1\lambda_1^nV_1+\cdots+c_p\lambda_p^nV_p$.`, T`Donc $X_n=A^nX_0=c_1A^nV_1+\cdots+c_pA^nV_p=c_1\lambda_1^nV_1+\cdots+c_p\lambda_p^nV_p$.`],
        [T`Que se passe-t-il si $\lambda_1$ est dominante ?`, T`On divise par $\lambda_1^n$ : chaque $\Big(\frac{\lambda_i}{\lambda_1}\Big)^n$ tend vers $0$ pour $i\geqslant2$. Il reste $c_1V_1$.`, T`Si $\lambda_1$ est dominante, on divise par $\lambda_1^n$ : pour $i\geqslant2$, $\Big|\frac{\lambda_i}{\lambda_1}\Big|<1$, donc $\Big(\frac{\lambda_i}{\lambda_1}\Big)^n$ tend vers $0$. Il reste $c_1V_1$.`]
      ] },
    { type: "thm", titre: "Retour sur les récurrences d'ordre 2", colle: T`l'équation caractéristique de $u_{n+2}=au_{n+1}+bu_n$ vient d'un polynôme caractéristique`,
      enonce: T`Soit $u_{n+2}=au_{n+1}+bu_n$ et $X_n=\begin{pmatrix}u_n\\ u_{n+1}\end{pmatrix}$. Alors $X_{n+1}=AX_n$ avec $A=\begin{pmatrix}0&1\\ b&a\end{pmatrix}$, et $\chi_A(X)=X^2-aX-b$. Si $\chi_A$ a deux racines distinctes $r$ et $s$, alors $u_n=\alpha r^n+\beta s^n$.`,
      note: T`Si $\chi_A$ a une racine double, $A$ n'est pas diagonalisable. C'est pour cela que la formule change : $u_n=(\alpha+\beta n)r^n$.`,
      demo: [
        [T`Vérifie la relation matricielle.`, T`La première ligne donne $u_{n+1}$ et la seconde $bu_n+au_{n+1}=u_{n+2}$.`, T`$AX_n$ a pour première ligne $u_{n+1}$ et pour seconde $bu_n+au_{n+1}=u_{n+2}$ : c'est $X_{n+1}$. En taille $2$, $\chi_A(X)=X^2-\mathrm{tr}(A)X+\det(A)=X^2-aX-b$.`],
        [T`Trouve un vecteur propre associé à la racine $r$.`, T`$\begin{pmatrix}1\\ r\end{pmatrix}$ : son image est $\begin{pmatrix}r\\ b+ar\end{pmatrix}$, et $b+ar=r^2$.`, T`Pour une racine $r$, $A\begin{pmatrix}1\\ r\end{pmatrix}=\begin{pmatrix}r\\ b+ar\end{pmatrix}=r\begin{pmatrix}1\\ r\end{pmatrix}$, car $b+ar=r^2$.`],
        [T`Conclus quand $r\neq s$.`, T`$A$ est diagonalisable, donc $X_n=\alpha r^n\begin{pmatrix}1\\ r\end{pmatrix}+\beta s^n\begin{pmatrix}1\\ s\end{pmatrix}$. On lit la première coordonnée.`, T`Si $r\neq s$, les deux vecteurs propres forment une base, donc $X_n=\alpha r^n\begin{pmatrix}1\\ r\end{pmatrix}+\beta s^n\begin{pmatrix}1\\ s\end{pmatrix}$. La première coordonnée donne $u_n=\alpha r^n+\beta s^n$.`]
      ] },
    { type: "methode", titre: "Prévoir une évolution",
      texte: T`On écrit $X_{n+1}=AX_n$, on trouve les éléments propres de $A$, on décompose $X_0$, et on lit $X_n$. Pas besoin de calculer $A^n$.`,
      exemple: T`Chaque année, $10\,\%$ des habitants de la ville $A$ partent pour $B$, et $20\,\%$ de ceux de $B$ partent pour $A$. Au départ, $300$ milliers d'habitants vivent en $A$ et aucun en $B$.`,
      etapes: [
        ["La matrice", T`$X_{n+1}=MX_n$ avec $M=\begin{pmatrix}0{,}9&0{,}2\\0{,}1&0{,}8\end{pmatrix}$. $\chi_M(X)=X^2-1{,}7X+0{,}7=(X-1)(X-0{,}7)$.`],
        ["Les vecteurs propres", T`$E_1(M)=\mathrm{Vect}\big((2,1)\big)$ et $E_{0{,}7}(M)=\mathrm{Vect}\big((1,-1)\big)$.`],
        ["La décomposition", T`$(300,0)=100(2,1)+100(1,-1)$, donc $X_n=100(2,1)+100\times0{,}7^n(1,-1)$.`],
        ["Le long terme", T`$0{,}7^n$ tend vers $0$ : on se rapproche de $200$ milliers en $A$ et $100$ milliers en $B$, quel que soit le partage de départ.`]
      ] },
    { type: "pieges", items: [
      ["Transposer la matrice", T`Écris d'abord les deux égalités, puis lis les lignes. Pour des populations en colonne, chaque <strong>colonne</strong> a pour somme $1$.`],
      ["Oublier la valeur absolue", T`Avec les valeurs propres $2$ et $-3$, c'est $-3$ qui domine : $(-3)^n$ grandit plus vite que $2^n$, en changeant de signe.`],
      ["Oublier le cas où un coefficient est nul", T`Si $c_1=0$, la valeur propre dominante ne se voit pas : la suite reste dans un autre sous-espace propre.`]
    ] }
  ],
  atoi: T`La suite de Fibonacci vérifie $F_{n+2}=F_{n+1}+F_n$. Quelle est la valeur propre dominante de sa matrice ? Que peut-on en déduire pour $\frac{F_{n+1}}{F_n}$ ?`
},
/* ================================================================== 20.9 */
{
  id: "trigonalisation", num: "20.9", titre: "Trigonaliser", court: "Trigonaliser", duree: 35,
  accroche: T`Quand la diagonalisation échoue, tout n'est pas perdu. Sur $\mathbb{C}$, on peut toujours rendre une matrice triangulaire, et une matrice triangulaire montre ses valeurs propres sur sa diagonale.`,
  avant: [["Matrices triangulaires", "triangulaires"], ["Matrices semblables", "matrices-semblables"], ["Polynômes irréductibles", "polynomes-irreductibles"]],
  vignette: "spectrefig",
  blocs: [
    { type: "def", titre: "Trigonalisable",
      texte: T`$u$ est <strong>trigonalisable</strong> s'il existe une base $(e_1,\ldots,e_n)$ de $E$ dans laquelle sa matrice est triangulaire supérieure. Une matrice carrée est trigonalisable si elle est semblable à une matrice triangulaire supérieure.`,
      suite: T`Cela veut dire que chaque $\mathrm{Vect}(e_1,\ldots,e_k)$ est stable par $u$. En particulier, $e_1$ est un vecteur propre.` },
    { type: "thm", fil: ["mp"], titre: "Le critère", colle: T`$u$ est trigonalisable si et seulement si $\chi_u$ est scindé`,
      enonce: T`$u$ est trigonalisable si et seulement si $\chi_u$ est scindé sur $\mathbb{K}$. Donc toute matrice de $\mathcal{M}_n(\mathbb{C})$ est trigonalisable.`,
      demo: [
        [T`Si la matrice de $u$ est triangulaire dans une base, que vaut $\chi_u$ ?`, T`$(X-t_{1,1})\cdots(X-t_{n,n})$ : il est scindé.`, T`Si $u$ a pour matrice une matrice triangulaire de diagonale $t_{1,1},\ldots,t_{n,n}$, alors $\chi_u(X)=(X-t_{1,1})\cdots(X-t_{n,n})$ est scindé.`],
        [T`Réciproquement, on raisonne par récurrence sur $n$. Quel vecteur choisir en premier ?`, T`$\chi_u$ a une racine $\lambda$ : on prend un vecteur propre $e_1$, et on complète en une base. La matrice de $u$ est $\begin{pmatrix}\lambda&L\\0&B\end{pmatrix}$.`, T`Réciproquement, par récurrence sur $n$ ; pour $n=1$, il n'y a rien à montrer. Si $\chi_u$ est scindé, il a une racine $\lambda$. On prend un vecteur propre associé, et on complète en une base : la matrice de $u$ est $M=\begin{pmatrix}\lambda&L\\0&B\end{pmatrix}$.`],
        [T`Pourquoi l'hypothèse de récurrence s'applique-t-elle à $B$ ?`, T`$\chi_u(X)=(X-\lambda)\chi_B(X)$, donc $\chi_B$ est scindé lui aussi. Il existe $Q$ inversible et $T$ triangulaire telles que $B=QTQ^{-1}$.`, T`$\chi_u(X)=(X-\lambda)\chi_B(X)$, donc $\chi_B$ est scindé. Par hypothèse de récurrence, il existe $Q$ inversible et $T$ triangulaire telles que $B=QTQ^{-1}$.`],
        [T`Quel changement de base conclut ?`, T`Avec $P=\begin{pmatrix}1&0\\0&Q\end{pmatrix}$, $P^{-1}MP=\begin{pmatrix}\lambda&LQ\\0&T\end{pmatrix}$, qui est triangulaire.`]
      ] },
    { type: "thm", fil: ["pc", "psi", "pt"], admis: true, titre: "Le critère",
      enonce: T`$u$ est trigonalisable si et seulement si $\chi_u$ est scindé sur $\mathbb{K}$. Donc toute matrice de $\mathcal{M}_n(\mathbb{C})$ est trigonalisable.` },
    { type: "thm", titre: "Lire les valeurs propres dans la trace", colle: T`si $A$ est trigonalisable, de valeurs propres $\lambda_1,\ldots,\lambda_n$, alors $\mathrm{tr}(A^k)=\lambda_1^k+\cdots+\lambda_n^k$`,
      enonce: T`Soit $A$ trigonalisable, et $\lambda_1,\ldots,\lambda_n$ ses valeurs propres, répétées selon leur multiplicité. Alors $\det(A)=\lambda_1\cdots\lambda_n$ et, pour tout $k\in\mathbb{N}$, $\mathrm{tr}(A^k)=\lambda_1^k+\cdots+\lambda_n^k$.`,
      note: T`Pour une matrice réelle, ces formules sont toujours vraies avec les valeurs propres <strong>complexes</strong>.`,
      demo: [
        [T`Écris $A=PTP^{-1}$, avec $T$ triangulaire. Qu'y a-t-il sur la diagonale de $T$ ?`, T`$A$ et $T$ ont le même polynôme caractéristique : la diagonale de $T$ contient $\lambda_1,\ldots,\lambda_n$, dans un certain ordre.`, T`On écrit $A=PTP^{-1}$, avec $T$ triangulaire supérieure. $A$ et $T$ ont le même polynôme caractéristique, donc la diagonale de $T$ contient $\lambda_1,\ldots,\lambda_n$, dans un certain ordre. Et $\det(A)=\det(T)=\lambda_1\cdots\lambda_n$.`],
        [T`Et sur la diagonale de $T^k$ ?`, T`$\lambda_1^k,\ldots,\lambda_n^k$ : dans un produit de matrices triangulaires supérieures, les coefficients diagonaux se multiplient.`, T`Dans un produit de matrices triangulaires supérieures, les coefficients diagonaux se multiplient : la diagonale de $T^k$ contient $\lambda_1^k,\ldots,\lambda_n^k$.`],
        [T`Conclus.`, T`$A^k=PT^kP^{-1}$ est semblable à $T^k$ : elles ont la même trace.`]
      ] },
    { type: "def", titre: "Les valeurs propres d'une matrice réelle", figure: "spectrefig",
      texte: T`En taille $2$, $\chi_A(X)=X^2-tX+d$, avec $t=\mathrm{tr}(A)$ et $d=\det(A)$. Si $t^2-4d<0$, les deux valeurs propres sont complexes conjuguées : elles ont pour somme $t$ et pour produit $d$, comme dans le cas réel.` },
    { type: "methode", titre: "Trouver un spectre presque sans calcul",
      texte: T`On combine trois informations : le rang donne la dimension de $E_0(A)$, un vecteur propre visible donne une valeur propre, et la trace donne la dernière.`,
      exemple: T`$A=\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}$.`,
      etapes: [
        ["Le rang", T`Les trois lignes sont proportionnelles : $\mathrm{rg}\,A=1$ et $\dim E_0(A)=2$. Donc $0$ est de multiplicité au moins $2$.`],
        ["La trace", T`Il reste une valeur propre $\lambda$, avec $0+0+\lambda=\mathrm{tr}(A)=14$.`],
        ["Conclure", T`$\chi_A(X)=X^2(X-14)$. Et $2+1=3$ : $A$ est diagonalisable.`]
      ] },
    { type: "pieges", items: [
      ["Prendre le pivot pour une trigonalisation", T`Échelonner $A$ donne une matrice triangulaire, mais elle n'est pas semblable à $A$ : sa diagonale ne contient pas les valeurs propres.`],
      ["Oublier de répéter les valeurs propres", T`Dans la trace, une valeur propre compte autant de fois que sa multiplicité, même si son sous-espace propre est une droite.`],
      [T`Conclure « $\mathrm{tr}(A)=0$, donc $0$ est valeur propre »`, T`$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ a une trace nulle, et ses valeurs propres sont $1$ et $-1$.`]
    ] }
  ],
  atoi: T`$A\in\mathcal{M}_3(\mathbb{R})$ vérifie $\mathrm{tr}(A)=0$ et $\det(A)=0$. Montre que ses valeurs propres complexes sont $0$, $\lambda$ et $-\lambda$. Donne un exemple où $\lambda$ n'est pas réel.`
}
];
