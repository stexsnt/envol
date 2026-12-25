"use strict";
/* Fiches de cours du chapitre 9 : matrices et systèmes. Format décrit en tête de cours-suites.js.
   Commun aux trois programmes. Le rang, le noyau, l'image et la trace attendent le second semestre.
   « Toute technicité est exclue » : les calculs restent en taille 2 ou 3, la taille n sert aux démonstrations. */
const COURS_MATRICES = [
/* ================================================================== 9.1 */
{
  id: "matrices-produit", num: "9.1", titre: "Produit de matrices", court: "Produit", duree: 40,
  accroche: T`En terminale, multiplier deux matrices est une recette : ligne par colonne. Ici, on comprend pourquoi cette recette-là, et ce qu'elle permet de calculer d'un seul coup.`,
  avant: [["Calculer avec des matrices", "matrices"]],
  vignette: "produitmat",
  blocs: [
    { type: "def", titre: "Matrices et combinaisons linéaires",
      texte: T`$\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$. $\mathcal{M}_{n,p}(\mathbb{K})$ est l'ensemble des matrices à $n$ lignes et $p$ colonnes, à coefficients dans $\mathbb{K}$. Si $A=(a_{i,j})$, le coefficient $a_{i,j}$ est à la ligne $i$ et à la colonne $j$. On additionne et on multiplie par un nombre case par case :`,
      formule: T`\lambda A+\mu B=(\lambda a_{i,j}+\mu b_{i,j})`,
      suite: T`La <strong>matrice élémentaire</strong> $E_{i,j}$ a un seul coefficient non nul : $1$, à la ligne $i$ et à la colonne $j$. Toute matrice est une combinaison linéaire de matrices élémentaires : $A=\sum_{i,j}a_{i,j}E_{i,j}$.` },
    { type: "def", titre: "Produit", figure: "produitmat",
      texte: T`Si $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,q}(\mathbb{K})$, le produit $AB$ est la matrice de $\mathcal{M}_{n,q}(\mathbb{K})$ de coefficients`,
      formule: T`(AB)_{i,j}=\sum_{k=1}^{p}a_{i,k}\,b_{k,j}`,
      suite: T`Il n'existe que si $A$ a autant de colonnes que $B$ a de lignes. La <strong>matrice identité</strong> $I_n$ a des $1$ sur la diagonale et des $0$ ailleurs. Si $A$ a $n$ lignes et $p$ colonnes, $I_nA=AI_p=A$.` },
    { type: "thm", titre: "Règles de calcul", colle: "l'associativité du produit matriciel",
      enonce: T`Quand les formats le permettent, le produit est associatif, $(AB)C=A(BC)$, et bilinéaire :`,
      liste: [T`$A(\lambda B+\mu C)=\lambda AB+\mu AC$`, T`$(\lambda A+\mu B)C=\lambda AC+\mu BC$`],
      demo: [
        [T`Écris le coefficient $(i,j)$ de $(AB)C$ avec deux sommes.`, T`$\sum_{\ell}\Big(\sum_{k}a_{i,k}b_{k,\ell}\Big)c_{\ell,j}=\sum_{\ell}\sum_{k}a_{i,k}b_{k,\ell}c_{\ell,j}$.`, T`Le coefficient $(i,j)$ de $(AB)C$ est $\sum_{\ell}\Big(\sum_{k}a_{i,k}b_{k,\ell}\Big)c_{\ell,j}=\sum_{\ell}\sum_{k}a_{i,k}b_{k,\ell}c_{\ell,j}$.`],
        [T`Que devient ce nombre si on échange les deux sommes ?`, T`Elles sont finies, donc on peut les échanger : $\sum_{k}a_{i,k}\Big(\sum_{\ell}b_{k,\ell}c_{\ell,j}\Big)$. C'est le coefficient $(i,j)$ de $A(BC)$.`],
        [T`Et la bilinéarité ?`, T`$\sum_ka_{i,k}(\lambda b_{k,j}+\mu c_{k,j})=\lambda\sum_ka_{i,k}b_{k,j}+\mu\sum_ka_{i,k}c_{k,j}$. L'autre égalité se montre de la même façon.`, T`Bilinéarité : $\sum_ka_{i,k}(\lambda b_{k,j}+\mu c_{k,j})=\lambda\sum_ka_{i,k}b_{k,j}+\mu\sum_ka_{i,k}c_{k,j}$. L'autre égalité se montre de la même façon.`]
      ] },
    { type: "thm", titre: "Le produit, colonne par colonne", colle: T`$AX$ est une combinaison linéaire des colonnes de $A$`,
      enonce: T`Soit $C_1,\ldots,C_p$ les colonnes de $A$, et $X$ la colonne de coefficients $x_1,\ldots,x_p$. Alors $AX=x_1C_1+x_2C_2+\cdots+x_pC_p$.`,
      note: T`La colonne $j$ de $AB$ est $AB_j$, où $B_j$ est la colonne $j$ de $B$ : c'est donc une combinaison linéaire des colonnes de $A$.`,
      demo: [
        [T`Quel est le coefficient de la ligne $i$ de $AX$ ?`, T`$\sum_{k=1}^{p}a_{i,k}x_k$.`, T`Le coefficient de la ligne $i$ de $AX$ est $\sum_{k=1}^{p}a_{i,k}x_k$.`],
        [T`Où se trouve $a_{i,k}$ dans la colonne $C_k$ ?`, T`À la ligne $i$. Le coefficient de la ligne $i$ de $x_1C_1+\cdots+x_pC_p$ est donc aussi $\sum_{k=1}^{p}x_ka_{i,k}$.`, T`$a_{i,k}$ est le coefficient de la ligne $i$ de $C_k$. Celui de $x_1C_1+\cdots+x_pC_p$ est donc aussi $\sum_{k=1}^{p}x_ka_{i,k}$.`]
      ] },
    { type: "thm", titre: "Produit de matrices élémentaires", colle: T`$E_{i,j}E_{k,\ell}=\delta_{j,k}E_{i,\ell}$`,
      enonce: T`$E_{i,j}E_{k,\ell}=\delta_{j,k}\,E_{i,\ell}$, où $\delta_{j,k}$, le symbole de Kronecker, vaut $1$ si $j=k$ et $0$ sinon.`,
      demo: [
        [T`Que sont les colonnes de $E_{k,\ell}$ ?`, T`Elles sont nulles, sauf la colonne $\ell$, qui a un seul $1$, à la ligne $k$.`, T`Les colonnes de $E_{k,\ell}$ sont nulles, sauf la colonne $\ell$, qui a un seul $1$, à la ligne $k$.`],
        [T`Que vaut alors la colonne $\ell$ du produit ?`, T`D'après le résultat précédent, c'est la colonne $k$ de $E_{i,j}$. Elle est nulle si $k\neq j$. Si $k=j$, elle a un seul $1$, à la ligne $i$ : le produit est $E_{i,\ell}$.`, T`Les autres colonnes du produit sont donc nulles. Sa colonne $\ell$ est la colonne $k$ de $E_{i,j}$ : elle est nulle si $k\neq j$, et si $k=j$ elle a un seul $1$, à la ligne $i$. Le produit est alors $E_{i,\ell}$.`]
      ] },
    { type: "methode", titre: "Calculer un produit sans se tromper",
      texte: T`On vérifie d'abord les formats. Puis on construit $AB$ colonne par colonne, en combinant les colonnes de $A$ : quand $B$ a des zéros, c'est bien plus rapide.`,
      exemple: T`$A=\begin{pmatrix}2&1&5\\-1&3&4\end{pmatrix}$ et $B=\begin{pmatrix}1&0\\-2&0\\0&3\end{pmatrix}$. Calculer $AB$.`,
      etapes: [
        ["Formats", T`$A$ est de format $(2,3)$ et $B$ de format $(3,2)$ : $AB$ existe et a $2$ lignes et $2$ colonnes.`],
        ["Première colonne", T`$C_1-2C_2=\begin{pmatrix}2\\-1\end{pmatrix}-2\begin{pmatrix}1\\3\end{pmatrix}=\begin{pmatrix}0\\-7\end{pmatrix}$.`],
        ["Seconde colonne", T`$3C_3=\begin{pmatrix}15\\12\end{pmatrix}$, donc $AB=\begin{pmatrix}0&15\\-7&12\end{pmatrix}$.`]
      ] },
    { type: "pieges", items: [
      ["Échanger les facteurs", T`$E_{1,2}E_{2,1}=E_{1,1}$, mais $E_{2,1}E_{1,2}=E_{2,2}$. En général, $AB\neq BA$, même quand les deux existent et ont le même format.`],
      ["Conclure d'un produit nul", T`$E_{1,2}E_{1,2}=0$ et pourtant $E_{1,2}\neq0$. $AB=0$ n'entraîne ni $A=0$ ni $B=0$.`],
      ["Simplifier", T`$AB=AC$ n'entraîne pas $B=C$, même si $A\neq0$ : on sait seulement que $A(B-C)=0$.`]
    ] }
  ],
  atoi: T`$A$ a $3$ colonnes. Par quelle matrice faut-il multiplier $A$, et de quel côté, pour obtenir la somme de ses colonnes ?`
},
/* ================================================================== 9.2 */
{
  id: "transposee", num: "9.2", titre: "Transposée, matrices symétriques", court: "Transposée", duree: 30,
  accroche: T`Échanger les lignes et les colonnes d'un tableau : l'opération a l'air anodine. Elle inverse pourtant l'ordre des produits, et partage chaque matrice carrée en deux morceaux.`,
  avant: [["Calculer avec des matrices", "matrices"]],
  vignette: "miroirmat",
  blocs: [
    { type: "def", titre: "Transposée", figure: "miroirmat",
      texte: T`La <strong>transposée</strong> de $A\in\mathcal{M}_{n,p}(\mathbb{K})$ est la matrice $A^\top\in\mathcal{M}_{p,n}(\mathbb{K})$ dont les lignes sont les colonnes de $A$ :`,
      formule: T`(A^\top)_{i,j}=a_{j,i}`,
      suite: T`On a $(A^\top)^\top=A$ et $(\lambda A+\mu B)^\top=\lambda A^\top+\mu B^\top$. Exemple : la transposée de $\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$ est $\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$.` },
    { type: "thm", titre: "Transposée d'un produit", colle: "la transposée d'un produit",
      enonce: T`Si $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,q}(\mathbb{K})$, alors $(AB)^\top=B^\top A^\top$.`,
      note: T`L'ordre s'inverse, et les formats l'imposent : $A^\top B^\top$ n'existe même pas si $n\neq q$.`,
      demo: [
        [T`Quel est le coefficient $(i,j)$ de $(AB)^\top$ ?`, T`C'est le coefficient $(j,i)$ de $AB$ : $\sum_{k=1}^{p}a_{j,k}b_{k,i}$.`, T`Le coefficient $(i,j)$ de $(AB)^\top$ est le coefficient $(j,i)$ de $AB$ : $\sum_{k=1}^{p}a_{j,k}b_{k,i}$.`],
        [T`Comment y faire apparaître les coefficients de $B^\top$ et de $A^\top$ ?`, T`$b_{k,i}=(B^\top)_{i,k}$ et $a_{j,k}=(A^\top)_{k,j}$. La somme devient $\sum_{k=1}^{p}(B^\top)_{i,k}(A^\top)_{k,j}$ : c'est le coefficient $(i,j)$ de $B^\top A^\top$.`]
      ] },
    { type: "def", titre: "Symétrique, antisymétrique",
      texte: T`Une matrice carrée $A$ est <strong>symétrique</strong> si $A^\top=A$, <strong>antisymétrique</strong> si $A^\top=-A$. Leurs ensembles se notent $\mathcal{S}_n(\mathbb{K})$ et $\mathcal{A}_n(\mathbb{K})$. Par exemple :`,
      formule: [T`\begin{pmatrix}1&5&-2\\5&0&3\\-2&3&4\end{pmatrix}\in\mathcal{S}_3(\mathbb{R})`, T`\begin{pmatrix}0&5&-2\\-5&0&3\\2&-3&0\end{pmatrix}\in\mathcal{A}_3(\mathbb{R})`],
      suite: T`Une matrice antisymétrique a une diagonale nulle, car $a_{i,i}=-a_{i,i}$.` },
    { type: "thm", titre: "Partie symétrique, partie antisymétrique", colle: "toute matrice carrée est, d'une seule façon, la somme d'une matrice symétrique et d'une matrice antisymétrique",
      enonce: T`Toute matrice carrée $M$ s'écrit d'une seule façon $M=S+A$, avec $S$ symétrique et $A$ antisymétrique.`,
      demo: [
        [T`Analyse : suppose $M=S+A$. Que vaut $M^\top$ ?`, T`$M^\top=S-A$. En ajoutant et en retranchant : $S=\frac12(M+M^\top)$ et $A=\frac12(M-M^\top)$. Il y a au plus une décomposition.`, T`<strong>Analyse.</strong> Si $M=S+A$, alors $M^\top=S-A$, donc $S=\frac12(M+M^\top)$ et $A=\frac12(M-M^\top)$ : il y a au plus une décomposition.`],
        [T`Synthèse : ces deux matrices conviennent-elles ?`, T`Leur somme est $M$. $(M+M^\top)^\top=M^\top+M$ : $S$ est symétrique. $(M-M^\top)^\top=M^\top-M$ : $A$ est antisymétrique.`, T`<strong>Synthèse.</strong> Leur somme est $M$. $(M+M^\top)^\top=M^\top+M$ : $S$ est symétrique. $(M-M^\top)^\top=M^\top-M$ : $A$ est antisymétrique.`]
      ] },
    { type: "prop", titre: "Lignes, colonnes et sommes de carrés", items: [
      T`Si $X$ et $Y$ sont deux colonnes à $n$ coefficients, $X^\top Y=x_1y_1+\cdots+x_ny_n$ est un nombre, alors que $XY^\top$ est une matrice carrée de taille $n$.`,
      T`Si $X$ est réelle, $X^\top X=x_1^2+\cdots+x_n^2$. Ce nombre est nul si et seulement si $X=0$.`,
      T`Pour toute matrice $A$, $AA^\top$ et $A^\top A$ existent et sont symétriques.`
    ] },
    { type: "methode", titre: "Montrer qu'une matrice est symétrique",
      texte: T`On ne regarde pas les coefficients : on calcule la transposée avec les règles, et on reconnaît la matrice de départ, ou son opposée.`,
      exemple: T`$A$ et $B$ sont symétriques, de même taille. Que dire de $ABA$, de $AB-BA$ et de $AB$ ?`,
      etapes: [
        [T`$ABA$`, T`$(ABA)^\top=A^\top B^\top A^\top=ABA$ : symétrique.`],
        [T`$AB-BA$`, T`$(AB-BA)^\top=BA-AB=-(AB-BA)$ : antisymétrique.`],
        [T`$AB$`, T`$(AB)^\top=BA$ : $AB$ est symétrique si et seulement si $A$ et $B$ commutent.`]
      ] },
    { type: "pieges", items: [
      ["Garder l'ordre", T`$(AB)^\top$ vaut $B^\top A^\top$, pas $A^\top B^\top$. Pour trois facteurs, $(ABC)^\top=C^\top B^\top A^\top$.`],
      ["Croire le produit de symétriques symétrique", T`$\begin{pmatrix}1&0\\0&2\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}0&1\\2&0\end{pmatrix}$ ne l'est pas.`],
      ["Opposer les deux notions", T`« Non symétrique » ne veut pas dire « antisymétrique ». La plupart des matrices ne sont ni l'une ni l'autre, et la matrice nulle est les deux.`]
    ] }
  ],
  atoi: T`$A$ est antisymétrique, de taille $n$. Que dire de $A^2$ ? et de $A^3$ ?`
},
/* ================================================================== 9.3 */
{
  id: "puissances-matrices", num: "9.3", titre: "Puissances d'une matrice carrée", court: "Puissances", duree: 40,
  accroche: T`Calculer $A^{100}$ en multipliant cent fois ? Non. On découpe $A$ en deux morceaux simples, ou on trouve une relation entre $A^2$ et $A$ : le reste est une affaire de suites.`,
  avant: [["Calculer avec des matrices", "matrices"], ["Suites géométriques", "suites-geo"], ["Raisonner par récurrence", "recurrence"]],
  vignette: "imagemat",
  blocs: [
    { type: "def", titre: "Puissances, matrices qui commutent", figure: "imagemat",
      texte: T`$\mathcal{M}_n(\mathbb{K})$ est l'ensemble des matrices carrées de taille $n$. Pour $A\in\mathcal{M}_n(\mathbb{K})$, on pose $A^0=I_n$ et`,
      formule: T`A^{k+1}=A^k\,A\qquad(k\in\mathbb{N})`,
      suite: T`$A$ et $B$ <strong>commutent</strong> si $AB=BA$. $A$ est <strong>nilpotente</strong> si l'une de ses puissances est nulle : $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=0$. Les puissances de $A$ commutent entre elles, et avec $I_n$.` },
    { type: "thm", titre: "Formule du binôme", colle: "la formule du binôme pour deux matrices qui commutent",
      enonce: T`Si $A$ et $B$ <strong>commutent</strong>, alors pour tout $m\in\mathbb{N}$, $(A+B)^m=\sum_{k=0}^{m}\binom mkA^kB^{m-k}$.`,
      demo: [
        [T`On raisonne par récurrence. Que donne $(A+B)^{m+1}=(A+B)(A+B)^m$ ?`, T`$\sum_{k=0}^{m}\binom mkA^{k+1}B^{m-k}+\sum_{k=0}^{m}\binom mkBA^kB^{m-k}$.`, T`Pour $m=0$, les deux membres valent $I_n$. Si la formule est vraie au rang $m$, $(A+B)^{m+1}=(A+B)(A+B)^m=\sum_{k=0}^{m}\binom mkA^{k+1}B^{m-k}+\sum_{k=0}^{m}\binom mkBA^kB^{m-k}$.`],
        [T`Où se sert-on de l'hypothèse $AB=BA$ ?`, T`Dans la seconde somme : $BA^k=A^kB$, ce qui donne $A^kB^{m+1-k}$. Sans cette hypothèse, on ne peut pas regrouper.`, T`Comme $AB=BA$, on a $BA^k=A^kB$ : le terme de la seconde somme est $\binom mkA^kB^{m+1-k}$.`],
        [T`Comment conclure ?`, T`On décale l'indice de la première somme. Le coefficient de $A^kB^{m+1-k}$ est $\binom{m}{k-1}+\binom mk=\binom{m+1}{k}$, par la formule de Pascal.`]
      ] },
    { type: "methode", titre: T`Écrire $A=\lambda I_n+N$ avec $N$ nilpotente`,
      texte: T`$\lambda I_n$ commute avec tout. Si $N^3=0$, il ne reste que trois termes dans la formule du binôme, quel que soit l'exposant.`,
      exemple: T`$A=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$. Calculer $A^n$.`,
      etapes: [
        ["Découper", T`$A=2I_3+N$ avec $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$, $N^2=E_{1,3}$ et $N^3=0$.`],
        ["Binôme", T`$2I_3$ et $N$ commutent : $A^n=2^nI_3+n2^{n-1}N+\frac{n(n-1)}{2}2^{n-2}N^2$ pour $n\geqslant2$.`],
        ["Contrôler", T`Pour $n=2$, on trouve $4I_3+4N+N^2$ : c'est bien $(2I_3+N)^2$.`]
      ] },
    { type: "methode", titre: T`Utiliser une relation entre $A^2$, $A$ et $I_n$`,
      texte: T`Si $A^2=pA+qI_n$, toutes les puissances sont de la forme $A^n=u_nA+v_nI_n$. On cherche les deux suites.`,
      exemple: T`$A=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ vérifie $A^2=5A-6I_2$. Calculer $A^n$.`,
      etapes: [
        ["Récurrence", T`Si $A^n=u_nA+v_nI_2$, alors $A^{n+1}=u_nA^2+v_nA=(5u_n+v_n)A-6u_nI_2$.`],
        ["Suites", T`$u_{n+1}=5u_n+v_n$ et $v_{n+1}=-6u_n$, donc $u_{n+2}=5u_{n+1}-6u_n$, avec $u_0=0$ et $u_1=1$. On trouve $u_n=3^n-2^n$.`],
        ["Conclure", T`$v_n=-6u_{n-1}=3\times2^n-2\times3^n$ pour $n\geqslant1$, et aussi pour $n=0$. $A^n=(3^n-2^n)A+(3\times2^n-2\times3^n)I_2$.`]
      ] },
    { type: "prop", titre: "Les règles qui restent, celles qui tombent", items: [
      T`Toujours vrai : $A^kA^\ell=A^{k+\ell}$ et $(A^k)^\ell=A^{k\ell}$.`,
      T`Seulement si $AB=BA$ : $(AB)^k=A^kB^k$, $(A+B)^2=A^2+2AB+B^2$ et $(A-B)(A+B)=A^2-B^2$.`,
      T`Pour toute taille $n\geqslant2$, il existe des matrices qui ne commutent pas : $E_{1,1}E_{1,2}=E_{1,2}$ et $E_{1,2}E_{1,1}=0$.`
    ] },
    { type: "pieges", items: [
      ["Le double produit", T`$(A+B)^2=A^2+AB+BA+B^2$. On n'écrit $2AB$ qu'après avoir vérifié $AB=BA$.`],
      [T`Déduire $A=0$ de $A^2=0$`, T`$\begin{pmatrix}2&-4\\1&-2\end{pmatrix}$ a un carré nul, et tous ses coefficients sont non nuls.`],
      [T`Déduire $A=\pm I_n$ de $A^2=I_n$`, T`$A^2-I_n=(A-I_n)(A+I_n)$, mais un produit nul ne dit rien : $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ est un contre-exemple.`]
    ] }
  ],
  atoi: T`$J$ est la matrice de taille $n$ dont tous les coefficients valent $1$. Calcule $J^2$. Que vaut $J^k$ ?`
},
/* ================================================================== 9.4 */
{
  id: "operations-lignes", num: "9.4", titre: "Opérations élémentaires et pivot", court: "Opérations, pivot", duree: 40,
  accroche: T`Le pivot de Gauss est une suite de gestes : échanger, multiplier, ajouter. Chacun de ces gestes est une multiplication par une matrice. L'algorithme devient alors une égalité, et une égalité, cela se démontre.`,
  avant: [["Calculer avec des matrices", "matrices"], ["Intersection de deux droites", "intersection"]],
  vignette: "pivotmat",
  blocs: [
    { type: "def", titre: "Opérations élémentaires sur les lignes",
      texte: T`Sur les lignes $L_1,\ldots,L_n$ d'une matrice, les <strong>opérations élémentaires</strong> sont, pour $i\neq j$ :`,
      formule: [T`L_i\leftrightarrow L_j`, T`L_i\leftarrow\lambda L_i\quad(\lambda\neq0)`, T`L_i\leftarrow L_i+\lambda L_j`],
      suite: T`On définit de même les opérations sur les colonnes $C_1,\ldots,C_p$. L'ajout $L_i\leftarrow L_i+\lambda L_j$ s'appelle aussi une transvection, la multiplication par $\lambda$ une dilatation.` },
    { type: "thm", titre: "Une opération est un produit", colle: "une opération élémentaire sur les lignes est la multiplication à gauche par une matrice",
      enonce: T`Faire une opération élémentaire sur les <strong>lignes</strong> de $A$, c'est multiplier $A$ à <strong>gauche</strong> par la matrice $E$ obtenue en faisant la même opération sur $I_n$. Sur les <strong>colonnes</strong>, on multiplie à <strong>droite</strong>.`,
      demo: [
        [T`Quelle est la ligne $i$ d'un produit $EA$ ?`, T`C'est la combinaison $\sum_ke_{i,k}L_k$ des lignes de $A$, avec pour coefficients la ligne $i$ de $E$.`, T`La ligne $i$ de $EA$ est $\sum_ke_{i,k}L_k$ : une combinaison des lignes de $A$, avec pour coefficients la ligne $i$ de $E$.`],
        [T`Prends pour $E$ la matrice $I_n$ après $L_i\leftarrow L_i+\lambda L_j$. Que sont les lignes de $EA$ ?`, T`La ligne $i$ de $E$ a un $1$ en position $i$ et $\lambda$ en position $j$ : la ligne $i$ de $EA$ est $L_i+\lambda L_j$. Les autres lignes de $E$ sont celles de $I_n$ : elles redonnent les lignes de $A$.`, T`Pour $L_i\leftarrow L_i+\lambda L_j$, la ligne $i$ de $E$ a un $1$ en position $i$ et $\lambda$ en position $j$ : la ligne $i$ de $EA$ est $L_i+\lambda L_j$. Les autres lignes de $E$ sont celles de $I_n$ : elles redonnent les lignes de $A$.`],
        [T`Et pour les deux autres opérations, puis pour les colonnes ?`, T`On lit de même les lignes de $E$. Pour les colonnes, on transpose : $(AE)^\top=E^\top A^\top$, et les colonnes de $A$ sont les lignes de $A^\top$.`]
      ] },
    { type: "thm", titre: "Chaque opération se défait", colle: "chaque opération élémentaire se défait par une opération du même type",
      enonce: T`Si $E$ est la matrice d'une opération élémentaire, il existe une matrice $E'$, du même type, telle que $E'E=EE'=I_n$.`,
      demo: [
        [T`La matrice de $L_i\leftarrow L_i+\lambda L_j$ est $I_n+\lambda E_{i,j}$. Que vaut $(I_n+\lambda E_{i,j})(I_n-\lambda E_{i,j})$ ?`, T`$I_n-\lambda^2E_{i,j}E_{i,j}=I_n$, car $i\neq j$. L'opération se défait par $L_i\leftarrow L_i-\lambda L_j$.`, T`$(I_n+\lambda E_{i,j})(I_n-\lambda E_{i,j})=I_n-\lambda^2E_{i,j}E_{i,j}=I_n$, car $i\neq j$, et de même dans l'autre sens : $L_i\leftarrow L_i+\lambda L_j$ se défait par $L_i\leftarrow L_i-\lambda L_j$.`],
        [T`Et les deux autres ?`, T`$L_i\leftarrow\lambda L_i$ se défait par $L_i\leftarrow\frac1\lambda L_i$, et $L_i\leftrightarrow L_j$ par elle-même.`]
      ] },
    { type: "def", titre: "L'algorithme du pivot", figure: "pivotmat",
      texte: T`On traite les colonnes de gauche à droite. Dans la colonne en cours, on cherche un coefficient non nul parmi les lignes qui n'ont pas encore servi : c'est le <strong>pivot</strong>. On l'amène en haut de ces lignes par un échange, puis on annule tout ce qui est dessous :`,
      formule: T`L_i\leftarrow L_i-\frac{\text{coefficient à annuler}}{\text{pivot}}\,L_{\text{pivot}}`,
      suite: T`S'il n'y a que des zéros, on passe à la colonne suivante. À la fin, la matrice est <strong>échelonnée</strong> : chaque ligne commence par plus de zéros que la précédente.` },
    { type: "methode", titre: "Garder la trace des opérations",
      texte: T`Faire une première opération de matrice $E_1$, puis une deuxième de matrice $E_2$, remplace $A$ par $E_2E_1A$ : la dernière opération est à gauche.`,
      exemple: T`$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. La transformer en $I_2$, et en déduire une matrice $P$ telle que $PA=I_2$.`,
      etapes: [
        [T`$L_2\leftarrow L_2-3L_1$`, T`$A$ devient $\begin{pmatrix}1&2\\0&-2\end{pmatrix}$, et $I_2$ devient $\begin{pmatrix}1&0\\-3&1\end{pmatrix}$.`],
        [T`$L_1\leftarrow L_1+L_2$`, T`$\begin{pmatrix}1&0\\0&-2\end{pmatrix}$ et $\begin{pmatrix}-2&1\\-3&1\end{pmatrix}$.`],
        [T`$L_2\leftarrow-\frac12L_2$`, T`$I_2$ et $P=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$. On vérifie que $PA=I_2$.`]
      ] },
    { type: "pieges", items: [
      ["Se tromper de côté", T`À gauche, on agit sur les lignes ; à droite, sur les colonnes. $E_{1,2}A$ remplace la ligne $1$ par la ligne $2$ et annule les autres.`],
      ["Mettre les matrices dans l'ordre de lecture", T`Après trois opérations, la matrice obtenue est $E_3E_2E_1A$, et non $E_1E_2E_3A$.`],
      ["Modifier deux lignes en même temps", T`$L_1\leftarrow L_1+L_2$ puis $L_2\leftarrow L_2+L_1$ : la seconde opération utilise la <strong>nouvelle</strong> ligne $1$.`]
    ] }
  ],
  atoi: T`Quelle est la matrice $E$, de taille $3$, de l'opération $L_1\leftrightarrow L_3$ ? Que vaut $E^2$ ?`
},
/* ================================================================== 9.5 */
{
  id: "systemes-ax", num: "9.5", titre: T`Systèmes linéaires $AX=B$`, court: "Systèmes", duree: 40,
  accroche: T`Un système de cinquante équations tient en quatre signes : $AX=B$. Et deux questions suffisent pour tout savoir de ses solutions : y en a-t-il une, et que donne le second membre nul ?`,
  avant: [["Intersection de deux droites", "intersection"], ["Plans de l'espace", "plans-espace"]],
  vignette: "colonnesmat",
  blocs: [
    { type: "def", titre: T`Écriture $AX=B$`, figure: "colonnesmat",
      texte: T`Un système de $n$ équations à $p$ inconnues s'écrit $AX=B$, avec $A\in\mathcal{M}_{n,p}(\mathbb{K})$ la matrice des coefficients, $X$ la colonne des inconnues et $B$ celle des seconds membres :`,
      formule: T`\begin{cases}x+2y=5\\3x-y=1\end{cases}\iff\begin{pmatrix}1&2\\3&-1\end{pmatrix}\begin{pmatrix}x\\ y\end{pmatrix}=\begin{pmatrix}5\\1\end{pmatrix}`,
      suite: T`Il est <strong>compatible</strong> s'il a au moins une solution. Le <strong>système homogène associé</strong> est $AX=0$ : lui est toujours compatible, car $X=0$ convient.` },
    { type: "thm", titre: "Quand y a-t-il une solution ?", colle: T`$AX=B$ est compatible si et seulement si $B$ est combinaison linéaire des colonnes de $A$`,
      enonce: T`Le système $AX=B$ est compatible si et seulement si $B$ est une combinaison linéaire des colonnes de $A$.`,
      demo: [
        [T`Que vaut $AX$ en fonction des colonnes $C_1,\ldots,C_p$ de $A$ ?`, T`$AX=x_1C_1+\cdots+x_pC_p$.`, T`Soit $C_1,\ldots,C_p$ les colonnes de $A$. On sait que $AX=x_1C_1+\cdots+x_pC_p$.`],
        [T`Que veut dire « il existe $X$ tel que $AX=B$ » ?`, T`Il existe des nombres $x_1,\ldots,x_p$ tels que $B=x_1C_1+\cdots+x_pC_p$ : c'est exactement dire que $B$ est une combinaison linéaire des colonnes.`]
      ] },
    { type: "thm", titre: "Toutes les solutions", colle: T`les solutions de $AX=B$ s'obtiennent en ajoutant à l'une d'elles les solutions de $AX=0$`,
      enonce: T`Soit $X_0$ une solution de $AX=B$. Les solutions de $AX=B$ sont exactement les colonnes $X_0+Y$, où $Y$ est une solution de $AY=0$.`,
      note: T`Même structure que pour une équation différentielle linéaire : une solution particulière, plus les solutions de l'équation homogène.`,
      demo: [
        [T`Soit $X$ une colonne quelconque. À quoi équivaut $AX=B$, sachant que $AX_0=B$ ?`, T`À $AX=AX_0$, c'est-à-dire à $A(X-X_0)=0$, par linéarité.`, T`Soit $X$ une colonne. Comme $AX_0=B$, $AX=B$ équivaut à $AX=AX_0$, c'est-à-dire à $A(X-X_0)=0$.`],
        [T`Conclus en posant $Y=X-X_0$.`, T`$X$ est solution si et seulement si $Y=X-X_0$ est solution du système homogène, et alors $X=X_0+Y$.`, T`On pose $Y=X-X_0$ : $X$ est solution si et seulement si $Y$ est solution du système homogène, et alors $X=X_0+Y$.`]
      ] },
    { type: "thm", titre: "Zéro, une ou une infinité", colle: "un système linéaire qui a deux solutions en a une infinité",
      enonce: T`Un système linéaire à coefficients dans $\mathbb{K}$ a $0$ solution, $1$ solution, ou une infinité.`,
      demo: [
        [T`Suppose qu'il y a deux solutions distinctes $X_1$ et $X_2$. Que dire de $X_2-X_1$ ?`, T`$A(X_2-X_1)=B-B=0$, et $X_2-X_1\neq0$.`, T`Soit $X_1$ et $X_2$ deux solutions distinctes. Alors $A(X_2-X_1)=B-B=0$, et $X_2-X_1\neq0$.`],
        [T`Comment en fabriquer d'autres ?`, T`Pour tout $t\in\mathbb{K}$, $X_1+t(X_2-X_1)$ est solution. Ces colonnes sont toutes différentes, et $\mathbb{K}$ est infini.`]
      ] },
    { type: "methode", titre: "Résoudre avec le tableau des coefficients",
      texte: T`Les opérations sur les lignes ne changent pas les solutions, à condition de les faire aussi sur $B$. On écrit donc $A$ et $B$ côte à côte, et on échelonne.`,
      exemple: T`Résoudre $\begin{cases}x+y+2z=3\\2x+3y+z=4\\ x+2y-z=m\end{cases}$ selon la valeur du réel $m$.`,
      etapes: [
        ["Échelonner", T`$\left(\begin{matrix}1&1&2\\2&3&1\\1&2&-1\end{matrix}\;\middle|\;\begin{matrix}3\\4\\ m\end{matrix}\right)$ devient $\left(\begin{matrix}1&1&2\\0&1&-3\\0&0&0\end{matrix}\;\middle|\;\begin{matrix}3\\-2\\ m-1\end{matrix}\right)$.`],
        ["Compatibilité", T`La dernière ligne dit $0=m-1$. Si $m\neq1$, il n'y a pas de solution.`],
        ["Résoudre", T`Si $m=1$, $z$ est un paramètre : $y=3z-2$ et $x=5-5z$. Les solutions sont $\begin{pmatrix}5\\-2\\0\end{pmatrix}+z\begin{pmatrix}-5\\3\\1\end{pmatrix}$, $z\in\mathbb{R}$.`]
      ] },
    { type: "prop", titre: "Compter les pivots", items: [
      T`Une colonne sans pivot donne une inconnue libre, qui sert de paramètre.`,
      T`Un système homogène qui a plus d'inconnues que d'équations a toujours une solution non nulle : il y a au plus un pivot par ligne, donc une colonne au moins n'en a pas.`,
      T`Si chaque colonne de $A$ a un pivot, $AX=B$ a au plus une solution.`
    ] },
    { type: "pieges", items: [
      ["Ajouter deux solutions", T`Si $AX_1=B$ et $AX_2=B$, alors $A(X_1+X_2)=2B$ : la somme n'est pas solution, sauf si $B=0$.`],
      ["Oublier la solution particulière", T`$X_0+Y$ n'a de sens que si $X_0$ existe. On vérifie d'abord que le système est compatible.`],
      ["Compter les équations", T`Trois équations et trois inconnues ne garantissent rien. Trois équations et deux inconnues peuvent très bien avoir une solution.`]
    ] }
  ],
  atoi: T`$X_1$ et $X_2$ sont deux solutions de $AX=B$. À quelle condition sur $\lambda$ et $\mu$ la colonne $\lambda X_1+\mu X_2$ est-elle encore solution, pour toute matrice $B$ ?`
},
/* ================================================================== 9.6 */
{
  id: "matrices-inversibles", num: "9.6", titre: "Matrices inversibles", court: "Inversibles", duree: 45,
  accroche: T`On ne divise pas par une matrice. Mais certaines ont un inverse, et cela suffit pour résoudre $AX=B$ d'un trait. Comment les reconnaître, et comment calculer cet inverse ?`,
  avant: [["Calculer avec des matrices", "matrices"]],
  vignette: "ecrase",
  blocs: [
    { type: "def", titre: "Matrice inversible", figure: "ecrase",
      texte: T`$A\in\mathcal{M}_n(\mathbb{K})$ est <strong>inversible</strong> s'il existe $B\in\mathcal{M}_n(\mathbb{K})$ telle que`,
      formule: T`AB=BA=I_n`,
      suite: T`$B$ est alors unique : si $B'$ convient aussi, $B'=B'(AB)=(B'A)B=B$. On la note $A^{-1}$. L'ensemble des matrices inversibles se note $\mathrm{GL}_n(\mathbb{K})$. Si $A$ est inversible, $AX=B$ a une seule solution : $X=A^{-1}B$.` },
    { type: "thm", titre: "Produit, transposée", colle: "l'inverse d'un produit et l'inverse d'une transposée",
      enonce: T`Si $A$ et $B$ sont dans $\mathrm{GL}_n(\mathbb{K})$, alors $AB$, $A^{-1}$ et $A^\top$ aussi, avec :`,
      liste: [T`$(AB)^{-1}=B^{-1}A^{-1}$ et $(A^{-1})^{-1}=A$`, T`$(A^\top)^{-1}=(A^{-1})^\top$`],
      note: T`Le produit étant associatif, de neutre $I_n$, on dit que $\mathrm{GL}_n(\mathbb{K})$ est un groupe : le groupe linéaire.`,
      demo: [
        [T`Pour montrer que $B^{-1}A^{-1}$ est l'inverse de $AB$, que faut-il calculer ?`, T`Les deux produits : $(AB)(B^{-1}A^{-1})=AI_nA^{-1}=I_n$ et $(B^{-1}A^{-1})(AB)=B^{-1}I_nB=I_n$.`, T`$(AB)(B^{-1}A^{-1})=AI_nA^{-1}=I_n$ et $(B^{-1}A^{-1})(AB)=B^{-1}I_nB=I_n$. Et $AA^{-1}=A^{-1}A=I_n$ dit aussi que $A$ est l'inverse de $A^{-1}$.`],
        [T`Pour la transposée, de quelle égalité partir ?`, T`On transpose $AA^{-1}=A^{-1}A=I_n$ : $(A^{-1})^\top A^\top=A^\top(A^{-1})^\top=I_n$.`]
      ] },
    { type: "thm", titre: T`Le test $AX=0$`, colle: T`$A$ est inversible si et seulement si $0$ est la seule solution de $AX=0$`,
      enonce: T`Une matrice carrée $A$ est inversible si et seulement si $X=0$ est la <strong>seule</strong> solution de $AX=0$.`,
      demo: [
        [T`Si $A$ est inversible et $AX=0$, que vaut $X$ ?`, T`$X=A^{-1}(AX)=0$.`, T`Si $A$ est inversible et $AX=0$, alors $X=A^{-1}(AX)=0$.`],
        [T`Réciproquement, suppose que $0$ est la seule solution, et applique le pivot. La première colonne peut-elle être nulle ?`, T`Non : la colonne $1,0,\ldots,0$ serait solution. On trouve donc un pivot. On l'amène en ligne $1$, on le ramène à $1$, et on annule le reste de la colonne.`, T`Réciproquement, on suppose que $0$ est la seule solution. La première colonne de $A$ n'est pas nulle, sinon la colonne $1,0,\ldots,0$ serait solution. On amène un coefficient non nul en ligne $1$, on le ramène à $1$, et on annule le reste de la colonne.`],
        [T`On a transformé les $k-1$ premières colonnes en celles de $I_n$. Pourquoi la colonne $k$ a-t-elle encore un pivot, à partir de la ligne $k$ ?`, T`Sinon, elle serait une combinaison des colonnes précédentes, ce qui donnerait une solution non nulle. Or les opérations sur les lignes n'ont pas changé les solutions.`, T`Si les $k-1$ premières colonnes sont devenues celles de $I_n$, la colonne $k$ a un coefficient non nul à partir de la ligne $k$ : sinon, elle serait une combinaison des précédentes, ce qui donnerait une solution non nulle. Or les opérations n'ont pas changé les solutions. On continue de même.`],
        [T`À la fin, $A$ est devenue $I_n$. Que peut-on écrire ?`, T`$EA=I_n$, où $E$ est un produit de matrices d'opérations élémentaires, toutes inversibles. Donc $E$ est inversible, et $A=E^{-1}$ aussi.`, T`À la fin, $A$ est devenue $I_n$ : $EA=I_n$, où $E$ est un produit de matrices d'opérations élémentaires, toutes inversibles. Donc $E$ est inversible, et $A=E^{-1}$ aussi.`]
      ] },
    { type: "thm", titre: "Un seul côté suffit", colle: T`si $BA=I_n$, avec $A$ et $B$ carrées, alors $A$ est inversible et $A^{-1}=B$`,
      enonce: T`Soit $A$ et $B$ dans $\mathcal{M}_n(\mathbb{K})$. Si $BA=I_n$, alors $A$ est inversible et $A^{-1}=B$. De même si $AB=I_n$.`,
      demo: [
        [T`Résous $AX=0$ en te servant de $BA=I_n$.`, T`$X=I_nX=B(AX)=0$ : $A$ est inversible, d'après le test précédent. On multiplie $BA=I_n$ à droite par $A^{-1}$ : $B=A^{-1}$.`, T`Si $AX=0$, alors $X=I_nX=B(AX)=0$ : $A$ est inversible, d'après le test précédent. On multiplie $BA=I_n$ à droite par $A^{-1}$ : $B=A^{-1}$.`],
        [T`Et si c'est $AB=I_n$ ?`, T`On échange les rôles : $B$ est inversible, d'inverse $A$. Donc $A=B^{-1}$ est inversible, d'inverse $B$.`, T`Si $AB=I_n$, on échange les rôles : $B$ est inversible, d'inverse $A$. Donc $A=B^{-1}$ est inversible, d'inverse $B$.`]
      ] },
    { type: "methode", titre: "Calculer un inverse",
      texte: T`On écrit $A$ et $I_n$ côte à côte, et on transforme $A$ en $I_n$ par des opérations sur les lignes : $I_n$ devient $A^{-1}$. Si une ligne nulle apparaît à gauche, $A$ n'est pas inversible.`,
      exemple: T`$A=\begin{pmatrix}1&1&0\\1&2&1\\0&1&2\end{pmatrix}$`,
      etapes: [
        ["Descendre", T`$L_2\leftarrow L_2-L_1$, puis $L_3\leftarrow L_3-L_2$ : $\left(\begin{matrix}1&1&0\\0&1&1\\0&0&1\end{matrix}\;\middle|\;\begin{matrix}1&0&0\\-1&1&0\\1&-1&1\end{matrix}\right)$.`],
        ["Remonter", T`$L_2\leftarrow L_2-L_3$, puis $L_1\leftarrow L_1-L_2$ : $\left(\begin{matrix}1&0&0\\0&1&0\\0&0&1\end{matrix}\;\middle|\;\begin{matrix}3&-2&1\\-2&2&-1\\1&-1&1\end{matrix}\right)$.`],
        ["Vérifier", T`On contrôle une ligne de $AA^{-1}$ : $(1\ \ 1\ \ 0)$ avec les trois colonnes donne $1$, $0$, $0$.`]
      ] },
    { type: "prop", titre: "Trois autres chemins vers l'inverse", items: [
      T`<strong>Taille $2$.</strong> $\begin{pmatrix}a&b\\ c&d\end{pmatrix}$ est inversible si et seulement si $ad-bc\neq0$, et son inverse est $\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`,
      T`<strong>Résoudre $AX=Y$.</strong> Si, pour toute colonne $Y$, on trouve $X=BY$, alors $A^{-1}=B$.`,
      T`<strong>Une relation.</strong> Si $A^2-3A+2I_n=0$, alors $A\times\frac12(3I_n-A)=I_n$, donc $A^{-1}=\frac12(3I_n-A)$.`
    ] },
    { type: "pieges", items: [
      ["Inverser une somme", T`$I_n$ et $-I_n$ sont inversibles, leur somme ne l'est pas. Il n'y a pas de formule pour $(A+B)^{-1}$.`],
      ["Diviser sans dire de quel côté", T`$AX=C$ donne $X=A^{-1}C$, et $XA=C$ donne $X=CA^{-1}$. L'écriture $\frac CA$ n'a pas de sens.`],
      ["Se fier aux coefficients", T`$\begin{pmatrix}1&2\\2&4\end{pmatrix}$ n'a aucun zéro et n'est pas inversible : la colonne de coefficients $2$ et $-1$ est solution de $AX=0$.`]
    ] }
  ],
  atoi: T`$A$ vérifie $A^3=I_n$. Pourquoi est-elle inversible ? Quel est son inverse ?`
},
/* ================================================================== 9.7 */
{
  id: "triangulaires", num: "9.7", titre: "Matrices diagonales et triangulaires", court: "Triangulaires", duree: 35,
  accroche: T`Des zéros bien rangés, et presque tout se lit sur la diagonale. Ces matrices sont aussi le but du pivot : c'est vers elles qu'il conduit toutes les autres.`,
  avant: [["Calculer avec des matrices", "matrices"], ["Suites géométriques", "suites-geo"]],
  vignette: "escaliermat",
  blocs: [
    { type: "def", titre: "Diagonale, triangulaire", figure: "escaliermat",
      texte: T`Une matrice carrée $T$ est <strong>triangulaire supérieure</strong> si ses coefficients sous la diagonale sont nuls : $t_{i,j}=0$ dès que $i>j$. Elle est <strong>triangulaire inférieure</strong> si sa transposée est triangulaire supérieure, et <strong>diagonale</strong> si elle est les deux :`,
      formule: T`T=\begin{pmatrix}t_{1,1}&t_{1,2}&t_{1,3}\\0&t_{2,2}&t_{2,3}\\0&0&t_{3,3}\end{pmatrix}\qquad D=\mathrm{diag}(d_1,d_2,d_3)`,
      suite: T`Une <strong>matrice scalaire</strong> est une matrice $\lambda I_n$. Elle commute avec toutes les matrices de taille $n$.` },
    { type: "thm", titre: "Produit de triangulaires", colle: "le produit de deux matrices triangulaires supérieures",
      enonce: T`Le produit de deux matrices triangulaires supérieures $T$ et $U$ est triangulaire supérieur, et ses coefficients diagonaux sont les produits $t_{i,i}u_{i,i}$.`,
      demo: [
        [T`Dans $(TU)_{i,j}=\sum_kt_{i,k}u_{k,j}$, quels indices $k$ donnent un terme non nul ?`, T`Il faut $i\leqslant k$, sinon $t_{i,k}=0$, et $k\leqslant j$, sinon $u_{k,j}=0$.`, T`Dans $(TU)_{i,j}=\sum_kt_{i,k}u_{k,j}$, un terme n'est non nul que si $i\leqslant k$ et $k\leqslant j$.`],
        [T`Que se passe-t-il si $i>j$ ? et si $i=j$ ?`, T`Si $i>j$, aucun $k$ ne convient : le coefficient est nul. Si $i=j$, seul $k=i$ convient, et le coefficient est $t_{i,i}u_{i,i}$.`]
      ] },
    { type: "thm", titre: "Inversible ou non : la diagonale répond", colle: "une matrice triangulaire est inversible si et seulement si ses coefficients diagonaux sont tous non nuls",
      enonce: T`Une matrice triangulaire est inversible si et seulement si ses coefficients diagonaux sont <strong>tous non nuls</strong>. Son inverse est alors triangulaire, de même sens, et sa diagonale est formée des $\frac{1}{t_{i,i}}$.`,
      demo: [
        [T`$T$ est triangulaire supérieure, sans zéro sur la diagonale. Résous $TX=Y$ : quelles composantes de $Y$ servent pour $x_i$ ?`, T`En partant du bas : $x_n=\frac{y_n}{t_{n,n}}$, puis $x_i=\frac{1}{t_{i,i}}\Big(y_i-\sum_{k>i}t_{i,k}x_k\Big)$. $x_i$ ne dépend que de $y_i,\ldots,y_n$.`, T`Soit $T$ triangulaire supérieure, sans zéro sur la diagonale. On résout $TX=Y$ en partant du bas : $x_n=\frac{y_n}{t_{n,n}}$, puis $x_i=\frac{1}{t_{i,i}}\Big(y_i-\sum_{k>i}t_{i,k}x_k\Big)$.`],
        [T`Qu'en déduit-on pour $T^{-1}$ ?`, T`Pour $Y=0$, on trouve $X=0$ : $T$ est inversible. Et $X=T^{-1}Y$ : $x_i$ ne dépend que de $y_i,\ldots,y_n$, avec le coefficient $\frac{1}{t_{i,i}}$ devant $y_i$. C'est la description de $T^{-1}$.`, T`Pour $Y=0$, on trouve $X=0$ : $T$ est inversible. Dans $X=T^{-1}Y$, $x_i$ ne dépend que de $y_i,\ldots,y_n$, avec $\frac{1}{t_{i,i}}$ devant $y_i$ : $T^{-1}$ est triangulaire supérieure, de diagonale $\frac{1}{t_{i,i}}$.`],
        [T`Supposons qu'il y a un zéro sur la diagonale, le premier à la place $k$. Comment trouver $X\neq0$ tel que $TX=0$ ?`, T`On prend $x_k=1$ et $x_j=0$ pour $j>k$. Les lignes $k$ à $n$ sont vérifiées, et on calcule $x_{k-1},\ldots,x_1$ en remontant, car $t_{i,i}\neq0$ pour $i<k$. $T$ n'est pas inversible.`, T`S'il y a un zéro sur la diagonale, soit $k$ la place du premier. On prend $x_k=1$ et $x_j=0$ pour $j>k$ : les lignes $k$ à $n$ de $TX=0$ sont vérifiées. On calcule $x_{k-1},\ldots,x_1$ en remontant, car $t_{i,i}\neq0$ pour $i<k$. On a $X\neq0$ et $TX=0$ : $T$ n'est pas inversible.`],
        [T`Et pour une matrice triangulaire inférieure ?`, T`On transpose : $T$ est inversible si et seulement si $T^\top$ l'est, et $(T^{-1})^\top=(T^\top)^{-1}$.`]
      ] },
    { type: "prop", titre: "Calculer avec une matrice diagonale", items: [
      T`$\mathrm{diag}(d_1,\ldots,d_n)^k=\mathrm{diag}(d_1^k,\ldots,d_n^k)$, et l'inverse, s'il existe, est $\mathrm{diag}\big(\frac{1}{d_1},\ldots,\frac{1}{d_n}\big)$.`,
      T`$DA$ s'obtient en multipliant la ligne $i$ de $A$ par $d_i$. $AD$ s'obtient en multipliant la colonne $j$ de $A$ par $d_j$.`,
      T`Si $N$ est triangulaire supérieure de taille $n$, avec une diagonale nulle, alors $N^n=0$ : à chaque puissance, une diagonale de plus s'annule.`
    ] },
    { type: "methode", titre: "Inverser une matrice triangulaire",
      texte: T`On résout $TX=Y$ en remontant, avec un second membre quelconque. L'inverse se lit dans la réponse, ligne par ligne.`,
      exemple: T`$T=\begin{pmatrix}1&2&-1\\0&1&3\\0&0&2\end{pmatrix}$`,
      etapes: [
        ["Du bas vers le haut", T`$x_3=\frac12y_3$, puis $x_2=y_2-3x_3=y_2-\frac32y_3$.`],
        ["Première ligne", T`$x_1=y_1-2x_2+x_3=y_1-2y_2+\frac72y_3$.`],
        ["Lire", T`$T^{-1}=\begin{pmatrix}1&-2&\frac72\\0&1&-\frac32\\0&0&\frac12\end{pmatrix}$. La diagonale est bien $1$, $1$, $\frac12$.`]
      ] },
    { type: "pieges", items: [
      ["Mélanger les deux sens", T`Le produit d'une triangulaire inférieure par une triangulaire supérieure est en général quelconque.`],
      ["Inverser case par case", T`Seule la diagonale de $T^{-1}$ s'obtient en prenant les inverses. $\begin{pmatrix}1&2\\0&1\end{pmatrix}^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$.`],
      ["Appliquer le test trop tôt", T`$\begin{pmatrix}0&1\\1&0\end{pmatrix}$ a une diagonale nulle et elle est inversible. Le critère ne vaut que pour une matrice triangulaire.`]
    ] }
  ],
  atoi: T`$T$ est triangulaire supérieure, et tous ses coefficients diagonaux valent $1$. Que dire de $(T-I_n)^n$ ?`
}
];
