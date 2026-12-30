"use strict";
/* Problème original du chapitre 28 : le théorème d'Euler sur les rotations, raconté avec un ballon de football.
   L. Euler, « Formulae generales pro translatione quacunque corporum rigidorum » (E478), présenté à l'Académie de Saint-Pétersbourg le 9 octobre 1775,
   Novi Commentarii 20 (1776), p. 189-207 : une sphère que l'on fait tourner autour de son centre a toujours un diamètre dont la direction est la même qu'au départ.
   L'énoncé, son découpage et ses démonstrations (la méthode matricielle et la dernière partie) sont écrits pour Envol. Fiches utiles : 28.1, 28.2 et 28.3. Toutes filières. */
const PROBLEMES_EUCLIDIENS = [{
  id: "ballon-mi-temps", titre: "Le ballon de la mi-temps", minutes: 110, fiches: ["isometries", "matrices-orthogonales", "isometries-plan"], figure: "ballonfig",
  intro: T`Coup d'envoi : le ballon est posé au centre du terrain. Quarante-cinq minutes de jeu, des centaines de passes, de rebonds et d'effets. Début de la seconde période : on repose le ballon au même endroit, au hasard. Il existe alors deux points de sa surface qui sont exactement à la même place qu'au coup d'envoi. Toujours. C'est un théorème de Leonhard Euler, présenté en 1775 à l'Académie de Saint-Pétersbourg (sans le ballon). Il l'avait démontré avec de la géométrie sur la sphère. Avec des matrices, quelques lignes suffisent.<br>Le ballon est une sphère de centre $0$ et de rayon $1$ dans $\mathbb{R}^3$. Un point $X$ de sa surface au coup d'envoi se retrouve en $AX$ à la mi-temps. On admet que $A\in\mathrm{SO}_3(\mathbb{R})$ : le ballon n'est pas déformé, et on ne peut pas le remplacer par son image dans un miroir. On note, pour $\alpha\in\mathbb{R}$,<br>$Z_\alpha=\begin{pmatrix}\cos\alpha&-\sin\alpha&0\\\sin\alpha&\cos\alpha&0\\0&0&1\end{pmatrix}$ et $X_\alpha=\begin{pmatrix}1&0&0\\0&\cos\alpha&-\sin\alpha\\0&\sin\alpha&\cos\alpha\end{pmatrix}$.`,
  parties: [
    { titre: "A. Deux points à leur place", questions: [
      { pts: 1, enonce: T`Vérifier que $Z_\alpha$ et $X_\alpha$ sont dans $\mathrm{SO}_3(\mathbb{R})$, et que $\mathrm{SO}_3(\mathbb{R})$ est stable par produit. Qu'est-ce que cela signifie pour le ballon ?`,
        indices: [T`Pour $Z_\alpha$ : normes et produits scalaires des colonnes, puis développement du déterminant.`],
        corrige: [T`Les colonnes de $Z_\alpha$ sont unitaires, car $\cos^2\alpha+\sin^2\alpha=1$, et orthogonales deux à deux. Son déterminant, développé selon la dernière colonne, vaut $\cos^2\alpha+\sin^2\alpha=1$. De même pour $X_\alpha$. Si $A,B\in\mathrm{SO}_3(\mathbb{R})$, $(AB)^\top AB=B^\top A^\top AB=I_3$ et $\det(AB)=1$.`, T`Un premier mouvement suivi d'un second est encore un mouvement du même type : quel que soit le nombre de passes, une seule matrice de $\mathrm{SO}_3(\mathbb{R})$ décrit le résultat.`] },
      { pts: 2, enonce: T`Soit $A\in\mathrm{SO}_3(\mathbb{R})$. Montrer que $\det(A-I_3)=0$.`,
        indices: [T`Remplace $I_3$ par $AA^\top$ dans $A-I_3$, et mets $A$ en facteur.`, T`Que vaut $\det(-M)$ quand $M$ est de taille $3$ ?`],
        corrige: [T`$A-I_3=A-AA^\top=A(I_3-A^\top)=A(I_3-A)^\top$. On prend le déterminant : $\det(A-I_3)=\det(A)\det(I_3-A)=\det(I_3-A)$, car une matrice et sa transposée ont le même déterminant.`, T`Or $I_3-A=-(A-I_3)$, et la taille est $3$ : $\det(I_3-A)=(-1)^3\det(A-I_3)$. Donc $\det(A-I_3)=-\det(A-I_3)$, et ce nombre est nul.`] },
      { pts: 1, enonce: T`En déduire qu'il existe deux points de la surface du ballon, diamétralement opposés, qui sont revenus à leur place.`,
        indices: [T`Que dire de $\mathrm{Ker}(A-I_3)$ ? Il faut un vecteur de norme $1$.`],
        corrige: [T`$A-I_3$ n'est pas inversible : il existe $X\neq0$ tel que $AX=X$. On pose $a=\frac{X}{\|X\|}$ : $a$ et $-a$ sont sur la sphère, $Aa=a$ et $A(-a)=-a$.`] },
      { pts: 2, enonce: T`On suppose que $A\neq I_3$. Montrer qu'il n'y a que deux points à leur place.`,
        indices: [T`Suppose qu'il existe deux points fixes non colinéaires, $a$ et $b$. Quel est le sous-espace fixe ? Que devient un vecteur unitaire $c$ orthogonal à ce plan ?`, T`$Ac$ est orthogonal à $Aa$ et à $Ab$. Utilise ensuite le déterminant.`],
        corrige: [T`Supposons que deux points fixes $a$ et $b$ ne soient pas colinéaires. Tous les vecteurs du plan $P=\mathrm{Vect}(a,b)$ sont fixes. $P$ est stable par l'isométrie $X\mapsto AX$, donc la droite $P^\perp$ aussi. Soit $c$ un vecteur unitaire de cette droite : $Ac=\pm c$, car la norme est conservée.`, T`Dans une base orthonormée formée de deux vecteurs de $P$ et de $c$, la matrice est diagonale, de coefficients $1$, $1$ et $\pm1$. Le déterminant vaut $1$ : $Ac=c$, donc $A=I_3$. C'est exclu : les points fixes sont sur une seule droite, qui coupe la sphère en deux points.`] }
    ] },
    { titre: "B. Un seul geste", questions: [
      { pts: 2, enonce: T`Soit $a$ un point fixe et $P=\mathrm{Vect}(a)^\perp$. Montrer que $P$ est stable par $X\mapsto AX$, et que l'endomorphisme induit sur $P$ est une rotation de ce plan.`,
        indices: [T`Quel théorème donne la stabilité de $P$ ?`, T`Compare le déterminant de $A$ et celui de l'endomorphisme induit sur $P$.`],
        corrige: [T`La droite $\mathrm{Vect}(a)$ est stable par une isométrie, donc son orthogonal $P$ l'est aussi. L'endomorphisme induit $v$ conserve la norme : c'est une isométrie du plan $P$.`, T`Dans une base orthonormée $(f_1,f_2,a)$, avec $f_1$ et $f_2$ dans $P$, la matrice a pour dernière colonne $(0,0,1)$, et pour dernière ligne $(0,0,1)$. En développant, $\det(A)=\det(v)\times1$, donc $\det(v)=1$ : $v$ est une isométrie directe du plan, c'est-à-dire une rotation.`] },
      { pts: 1, enonce: T`En déduire que la trace de $A$ vaut $1+2\cos\theta$, où $\theta$ est l'angle de cette rotation.`,
        indices: [T`La trace est la même dans toutes les bases.`],
        corrige: [T`Dans la base $(f_1,f_2,a)$, la matrice est $\begin{pmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{pmatrix}$ (à un changement de signe de $\theta$ près, selon l'orientation de $P$). Deux matrices semblables ont la même trace : $\mathrm{tr}(A)=1+2\cos\theta$.`] },
      { pts: 1, enonce: T`L'arbitre veut remettre le ballon exactement dans la position du coup d'envoi. Montrer qu'un seul tour, d'au plus $180$ degrés, lui suffit.`,
        indices: [T`Quel mouvement annule $A$ ? Quel est son axe ?`],
        corrige: [T`Il doit effectuer le mouvement $A^{-1}=A^\top$, qui est dans $\mathrm{SO}_3(\mathbb{R})$ : c'est une rotation autour du même axe, d'angle $-\theta$. On peut choisir $\theta$ dans $]-\pi\,;\,\pi]$ : le tour est d'au plus $180$ degrés, dans un sens ou dans l'autre.`] }
    ] },
    { titre: "C. Deux quarts de tour", questions: [
      { pts: 2, enonce: T`Le ballon fait un quart de tour autour de la verticale, <strong>puis</strong> un quart de tour autour du premier axe : $A=X_{\frac\pi2}Z_{\frac\pi2}$. Calculer $A$, et trouver les deux points revenus à leur place.`,
        indices: [T`$\cos\frac\pi2=0$ et $\sin\frac\pi2=1$.`, T`Résous $AX=X$.`],
        corrige: [T`$A=\begin{pmatrix}1&0&0\\0&0&-1\\0&1&0\end{pmatrix}\begin{pmatrix}0&-1&0\\1&0&0\\0&0&1\end{pmatrix}=\begin{pmatrix}0&-1&0\\0&0&-1\\1&0&0\end{pmatrix}$.`, T`$AX=X$ donne $x=-y$, $y=-z$ et $z=x$ : la droite fixe est dirigée par $(1,-1,1)$. Les deux points sont $\frac{1}{\sqrt3}(1,-1,1)$ et son opposé.`] },
      { pts: 1, enonce: T`Quel est l'angle de $A$, au signe près ? Si on répète ce double mouvement, au bout de combien de fois le ballon revient-il dans sa position de départ ?`,
        indices: [T`Calcule la trace.`],
        corrige: [T`$\mathrm{tr}(A)=0=1+2\cos\theta$, donc $\cos\theta=-\frac12$ et $\theta=\pm\frac{2\pi}{3}$ : $120$ degrés, alors que chaque mouvement est de $90$ degrés. $A^k=I_3$ si et seulement si $k\theta$ est un multiple de $2\pi$ : le ballon revient au départ au bout de $3$ fois.`] },
      { pts: 2, enonce: T`On échange les deux quarts de tour : $B=Z_{\frac\pi2}X_{\frac\pi2}$. Quels sont les points fixes ? Montrer que, pour tous angles $\alpha$ et $\beta$, $X_\beta Z_\alpha$ et $Z_\alpha X_\beta$ ont le même angle au signe près, même si leurs axes sont différents.`,
        indices: [T`Que sais-tu de $\mathrm{tr}(MN)$ et $\mathrm{tr}(NM)$ ?`],
        corrige: [T`$B=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&0\\0&0&-1\\0&1&0\end{pmatrix}=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$. $BX=X$ donne $x=y=z$ : les points fixes sont $\pm\frac{1}{\sqrt3}(1,1,1)$. Ce ne sont pas ceux de $A$ : l'ordre compte.`, T`$\mathrm{tr}(X_\beta Z_\alpha)=\mathrm{tr}(Z_\alpha X_\beta)$. D'après la partie B, les deux angles ont donc le même cosinus : ils sont égaux au signe près, modulo $2\pi$.`] }
    ] },
    { titre: "D. Le ballon qui ne revient jamais", questions: [
      { pts: 1, enonce: T`On remplace les quarts de tour par des huitièmes de tour : $A=X_{\frac\pi4}Z_{\frac\pi4}$. Montrer que son angle vérifie $2\cos\theta=\sqrt2-\frac12$.`,
        indices: [T`Seuls les coefficients diagonaux du produit sont utiles.`],
        corrige: [T`Les coefficients diagonaux de $X_\beta Z_\alpha$ sont $\cos\alpha$, $\cos\beta\cos\alpha$ et $\cos\beta$. Pour $\alpha=\beta=\frac\pi4$, la trace est $\frac{\sqrt2}{2}+\frac12+\frac{\sqrt2}{2}=\sqrt2+\frac12$. Donc $2\cos\theta=\mathrm{tr}(A)-1=\sqrt2-\frac12$.`] },
      { pts: 3, enonce: T`On pose $u_n=2\cos(n\theta)$. Montrer que $u_{n+1}=u_1u_n-u_{n-1}$ pour $n\geqslant1$. En déduire que, pour $n\geqslant1$, $u_n=\frac{p_n+q_n\sqrt2}{2^n}$ avec $p_n$ entier <strong>impair</strong> et $q_n$ entier <strong>pair</strong>. Conclure : si on répète ce double mouvement, le ballon ne revient jamais dans sa position de départ.`,
        indices: [T`$\cos\big((n+1)\theta\big)+\cos\big((n-1)\theta\big)=2\cos\theta\cos(n\theta)$.`, T`Récurrence à deux termes : commence par $u_1$ et $u_2$. Quelle est la parité de $p_{n+1}$ ?`, T`Si $A^k=I_3$, que vaut $u_k$ ? Rappelle-toi que $\sqrt2$ est irrationnel.`],
        corrige: [T`$\cos\big((n+1)\theta\big)+\cos\big((n-1)\theta\big)=2\cos\theta\cos(n\theta)$. On multiplie par $2$ : $u_{n+1}+u_{n-1}=u_1u_n$.`, T`$u_1=\frac{-1+2\sqrt2}{2}$ : $p_1=-1$ et $q_1=2$. $u_2=u_1^2-2=\frac{1-4\sqrt2}{4}$ : $p_2=1$ et $q_2=-4$. Supposons la propriété vraie aux rangs $n-1$ et $n$, avec $n\geqslant2$. $u_{n+1}=u_1u_n-u_{n-1}$ : on met tout sur $2^{n+1}$. Le numérateur est $(-1+2\sqrt2)(p_n+q_n\sqrt2)$ moins $4(p_{n-1}+q_{n-1}\sqrt2)$. Donc $p_{n+1}=-p_n+4q_n-4p_{n-1}$, qui est impair, et $q_{n+1}=2p_n-q_n-4q_{n-1}$, qui est pair.`, T`Supposons $A^k=I_3$ avec $k\geqslant1$. Alors $k\theta$ est un multiple de $2\pi$, et $u_k=2$ : $p_k+q_k\sqrt2=2^{k+1}$. Comme $\sqrt2$ est irrationnel, $q_k=0$ et $p_k=2^{k+1}$, qui est pair. C'est impossible : le ballon ne revient jamais exactement au départ.`] },
      { pts: 1, enonce: T`En dimension $4$, donner une matrice de $\mathrm{SO}_4(\mathbb{R})$ qui n'a aucun point fixe sur la sphère. Dans quelles dimensions le théorème d'Euler reste-t-il vrai ?`,
        indices: [T`Reprends la démonstration de la partie A : où a-t-on utilisé que la taille est $3$ ?`],
        corrige: [T`$-I_4$ est orthogonale, de déterminant $(-1)^4=1$, et $-X=X$ n'a que la solution $X=0$. En dimension $n$, la démonstration donne $\det(A-I_n)=(-1)^n\det(A-I_n)$ : on conclut si $n$ est <strong>impair</strong>. Si $n$ est pair, $-I_n$ est un contre-exemple. Le théorème est vrai exactement dans les dimensions impaires.`] }
    ] }
  ]
}];
