"use strict";
/* Problème original du chapitre 13 : la formule de Pick, démontrée avec des déterminants, pour compter les arbres d'un verger.
   Fiches utiles : 13.5, 13.6 et 13.8. Accessible à toutes les filières. */
const PROBLEMES_DETERMINANTS = [{
  id: "arbres-verger", titre: "Compter les arbres d'un verger", minutes: 110, fiches: ["determinant-aire", "proprietes-determinant", "determinant-endomorphisme"],
  intro: T`Un verger est planté sur une grille régulière : un arbre à chaque point à coordonnées entières. On clôture un terrain polygonal dont les poteaux d'angle sont des arbres. Combien d'arbres enferme-t-on ? Il n'est pas nécessaire de les compter un par un : on montre ici que l'aire du terrain et les arbres du bord suffisent. Derrière ce résultat se cachent les matrices entières de déterminant $1$ ou $-1$.`,
  parties: [
    { titre: "A. L'aire d'un polygone", questions: [
      { pts: 1, enonce: T`Le plan est muni d'un repère orthonormé d'origine $O$. On identifie un point et le vecteur de ses coordonnées. Justifier que l'aire du triangle $OAB$ est $\frac12|\det(A,B)|$.`,
        indices: [T`Que mesure $|\det(A,B)|$ ? Quelle part de ce parallélogramme le triangle occupe-t-il ?`],
        corrige: [T`$|\det(A,B)|$ est l'aire du parallélogramme construit sur $\overrightarrow{OA}$ et $\overrightarrow{OB}$. La diagonale $[AB]$ le partage en deux triangles symétriques par rapport au centre du parallélogramme, donc de même aire. Celle de $OAB$ est la moitié.`] },
      { pts: 2, enonce: T`Soit $A$, $B$ et $C$ trois points. Montrer que $\det(\overrightarrow{AB},\overrightarrow{AC})=\det(A,B)+\det(B,C)+\det(C,A)$. En déduire l'aire du triangle $ABC$ en fonction de ces trois déterminants.`,
        indices: [T`$\overrightarrow{AB}=B-A$ et $\overrightarrow{AC}=C-A$. Développe.`],
        corrige: [T`$\det(B-A,C-A)=\det(B,C)-\det(B,A)-\det(A,C)+\det(A,A)$. Or $\det(A,A)=0$, $-\det(B,A)=\det(A,B)$ et $-\det(A,C)=\det(C,A)$ : on obtient l'égalité.`, T`L'aire de $ABC$ est donc $\frac12|\det(A,B)+\det(B,C)+\det(C,A)|$.`] },
      { pts: 2, enonce: T`On admet que cette formule s'étend à tout polygone $A_1A_2\cdots A_n$ dont les côtés ne se croisent pas : son aire est $\frac12|\det(A_1,A_2)+\det(A_2,A_3)+\cdots+\det(A_n,A_1)|$. Un premier terrain a pour sommets, dans cet ordre, $A(1,1)$, $B(7,2)$, $C(8,6)$ et $D(3,5)$. Calculer son aire.`,
        attendu: NB("\\frac{41}{2}", [er("41", T`N'oublie pas le facteur $\frac12$.`), er("\\frac{45}{2}", T`Vérifie le signe de $\det(D,A)$.`)], { prefixe: T`\mathcal{A}=` }),
        indices: [T`Calcule les quatre déterminants, sans oublier celui qui referme le polygone.`],
        correction: T`$\det(A,B)=2-7=-5$, $\det(B,C)=42-16=26$, $\det(C,D)=40-18=22$ et $\det(D,A)=3-5=-2$. La somme est $41$ : l'aire est $\frac{41}{2}$.` },
      { pts: 1, enonce: T`On dit qu'un point est <strong>entier</strong> si ses coordonnées sont des entiers. Montrer que l'aire d'un polygone dont tous les sommets sont entiers est un multiple entier de $\frac12$.`,
        indices: [T`Quels nombres peut-on obtenir en calculant ces déterminants ?`],
        corrige: [T`Le déterminant de deux vecteurs à coordonnées entières est un entier, par produits et différence. La somme est donc un entier, et l'aire est la moitié d'un entier.`] }
    ] },
    { titre: "B. Les triangles vides", questions: [
      { pts: 2, enonce: T`Soit $M\in\mathcal{M}_2(\mathbb{Z})$ une matrice à coefficients entiers, inversible. Montrer que $M^{-1}$ est à coefficients entiers si et seulement si $\det(M)=1$ ou $\det(M)=-1$.`,
        indices: [T`Dans un sens, prends le déterminant de $MM^{-1}$. Dans l'autre, écris $M^{-1}$ en taille $2$.`],
        corrige: [T`Si $M^{-1}$ est à coefficients entiers, $\det(M)$ et $\det(M^{-1})$ sont deux entiers de produit $1$ : ils valent tous les deux $1$ ou tous les deux $-1$.`, T`Réciproquement, avec $M=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$, $M^{-1}=\frac{1}{\det(M)}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Si $\det(M)=\pm1$, ses coefficients sont entiers.`] },
      { pts: 2, enonce: T`Un triangle non aplati à sommets entiers est dit <strong>vide</strong> s'il ne contient aucun point entier en dehors de ses trois sommets, ni à l'intérieur, ni sur ses côtés. Soit $OAB$ un triangle vide, et $C=A+B$. Montrer que le parallélogramme $OACB$ ne contient pas d'autre point entier que ses quatre sommets.`,
        indices: [T`Le parallélogramme est l'ensemble des $xA+yB$ avec $x$ et $y$ dans $[0,1]$. Où se trouve $C-M$ quand $M$ n'est pas dans le triangle $OAB$ ?`],
        corrige: [T`Soit $M=xA+yB$ un point entier du parallélogramme, avec $x,y\in[0,1]$. Si $x+y\leqslant1$, $M$ est dans le triangle $OAB$ : c'est $O$, $A$ ou $B$.`, T`Sinon, $M'=C-M=(1-x)A+(1-y)B$ est un point entier, avec $1-x\geqslant0$, $1-y\geqslant0$ et $(1-x)+(1-y)<1$. Il est donc dans le triangle $OAB$, et ce n'est ni $A$ ni $B$, qui vérifient $x+y=1$ : c'est $O$. Donc $M=C$.`] },
      { pts: 3, enonce: T`Soit $OAB$ un triangle vide. Montrer que tout point entier s'écrit $xA+yB$ avec $x$ et $y$ entiers. En déduire que $\det(A,B)=\pm1$, puis que tout triangle vide a pour aire $\frac12$.`,
        indices: [T`Écris $x=p+x'$, où $p$ est la partie entière de $x$. Que dire du point $x'A+y'B$ ?`, T`Applique ensuite le résultat aux points $(1,0)$ et $(0,1)$ : quelle égalité entre matrices obtiens-tu ?`],
        corrige: [T`$A$ et $B$ ne sont pas colinéaires : ils forment une base de $\mathbb{R}^2$. Soit $M=xA+yB$ un point entier. On note $p$ et $q$ les parties entières de $x$ et $y$. $M'=M-pA-qB=(x-p)A+(y-q)B$ est un point entier, et ses coefficients sont dans $[0,1[$. Il est dans le parallélogramme $OACB$, et ce n'est ni $A$, ni $B$, ni $C$ : c'est $O$. Donc $x=p$ et $y=q$ sont entiers.`, T`Soit $P$ la matrice de colonnes $A$ et $B$. En appliquant ce résultat à $(1,0)$ et à $(0,1)$, on obtient une matrice $Q$ à coefficients entiers telle que $PQ=I_2$. Donc $P^{-1}=Q$ est à coefficients entiers, et $\det(A,B)=\det(P)=\pm1$.`, T`L'aire de $OAB$ est $\frac12$. Pour un triangle vide quelconque, une translation à coordonnées entières amène un sommet en $O$, sans changer l'aire ni la propriété d'être vide.`] }
    ] },
    { titre: "C. La formule de Pick", questions: [
      { pts: 2, enonce: T`Soit un polygone à sommets entiers dont les côtés ne se croisent pas. On note $B$ le nombre de points entiers du bord, sommets compris, et $I$ le nombre de points entiers strictement à l'intérieur. On admet que l'on peut le découper en triangles vides dont les sommets sont ces $B+I$ points. En calculant de deux façons la somme de tous les angles des triangles, montrer que leur nombre est $N=2I+B-2$. En déduire l'aire du polygone.`,
        indices: [T`Que vaut la somme des angles autour d'un point intérieur ? En un point du bord qui n'est pas un sommet du polygone ? Et la somme des angles d'un polygone à $s$ sommets ?`],
        corrige: [T`La somme des angles des $N$ triangles est $N\pi$. On la calcule aussi en regroupant les angles autour de chaque point. Les $I$ points intérieurs donnent chacun $2\pi$. Les $s$ sommets du polygone donnent en tout $(s-2)\pi$. Les $B-s$ autres points du bord donnent chacun $\pi$.`, T`Donc $N\pi=2I\pi+(s-2)\pi+(B-s)\pi$, et $N=2I+B-2$. Chaque triangle a pour aire $\frac12$ : l'aire du polygone est $\frac N2=I+\frac B2-1$.`] },
      { pts: 2, enonce: T`Sur le segment qui joint deux points entiers $(a,b)$ et $(c,d)$, on admet qu'il y a $\mathrm{pgcd}(c-a,d-b)+1$ points entiers, extrémités comprises. Combien le premier terrain contient-il d'arbres, clôture comprise ?`,
        attendu: NB(24, [er("19", T`Ce sont les arbres strictement à l'intérieur : ajoute ceux de la clôture.`), er("23", T`Vérifie le nombre d'arbres sur le côté $[DA]$.`), er("5", T`Ce sont les arbres de la clôture.`)]),
        indices: [T`Compte les points de chaque côté sans compter deux fois les sommets. Lequel des côtés contient un point entier de plus ?`],
        correction: T`Les vecteurs des côtés sont $(6,1)$, $(1,4)$, $(-5,-1)$ et $(-2,-4)$, de pgcd $1$, $1$, $1$ et $2$ : $B=5$. L'aire est $\frac{41}{2}=I+\frac52-1$, donc $I=19$. En tout, il y a $19+5=24$ arbres.` },
      { pts: 1, enonce: T`Un grand terrain a pour sommets $(0,0)$, $(120,30)$, $(90,110)$ et $(20,80)$. Combien contient-il d'arbres, clôture comprise ?`,
        attendu: NB(7786, [er("7716", T`Ajoute les arbres de la clôture.`), er("7750", T`C'est l'aire du terrain.`), er("7751", T`Il manque la moitié des arbres du bord.`)]),
        indices: [T`Exprime $I+B$ avec l'aire et $B$ seulement.`],
        correction: T`Les déterminants successifs sont $0$, $120\times110-30\times90=10\,500$, $90\times80-110\times20=5\,000$ et $0$ : l'aire est $7\,750$. Les pgcd des côtés sont $30$, $10$, $10$ et $20$ : $B=70$. Donc $I+B=\mathcal{A}+\frac B2+1=7\,750+35+1=7\,786$.` }
    ] },
    { titre: "D. Et dans l'espace ?", questions: [
      { pts: 2, enonce: T`Pour $n\geqslant1$, soit $T_n$ le tétraèdre de sommets $O$, $(1,0,0)$, $(0,1,0)$ et $(1,1,n)$. On rappelle que le volume du tétraèdre construit sur trois vecteurs est $\frac16$ de celui du parallélépipède. Calculer le volume de $T_n$, et montrer que $T_n$ ne contient aucun point entier en dehors de ses quatre sommets. Peut-on espérer une formule donnant le volume à partir du nombre de points entiers ?`,
        indices: [T`Les points de $T_n$ sont les $au+bv+cw$ avec $a,b,c\geqslant0$ et $a+b+c\leqslant1$. Que valent leurs deux premières coordonnées ?`],
        corrige: [T`$\begin{vmatrix}1&0&1\\0&1&1\\0&0&n\end{vmatrix}=n$ : le volume est $\frac n6$.`, T`Un point de $T_n$ s'écrit $(a+c,b+c,nc)$, avec $a,b,c\geqslant0$ et $a+b+c\leqslant1$. S'il est entier, $a+c$ et $b+c$ sont des entiers de $[0,1]$. Si $c=0$, alors $a$ et $b$ valent $0$ ou $1$, avec $a+b\leqslant1$ : c'est un sommet. Si $c>0$, alors $a+c=b+c=1$, donc $a+b+c=2-c\leqslant1$, d'où $c=1$ et $a=b=0$ : c'est le sommet $(1,1,n)$.`, T`Tous les $T_n$ contiennent quatre points entiers, tous sur le bord, et leurs volumes sont différents. Le volume ne peut donc pas s'exprimer avec ces seuls nombres : la formule de Pick ne s'étend pas telle quelle à l'espace.`, T`Georg Pick a publié sa formule en 1899. Les tétraèdres $T_n$ ont été étudiés par John Reeve en 1957 : pour les volumes, il faut d'autres informations, par exemple compter aussi les points d'une grille deux fois plus fine.`] }
    ] }
  ]
}];
