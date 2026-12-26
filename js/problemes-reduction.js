"use strict";
/* Problème original du chapitre 20 : des vélos en libre-service, des matrices à colonnes de somme 1, et le camion qui rééquilibre.
   Fiches utiles : 20.3, 20.6, 20.7 et 20.8. Aucun polynôme d'endomorphisme : accessible aux quatre filières. */
const PROBLEMES_REDUCTION = [{
  id: "velos-libre-service", titre: "Où finissent les vélos ?", minutes: 110, fiches: ["elements-propres", "diagonalisable", "diagonaliser", "suites-matrices"],
  intro: T`Dans une ville, des vélos en libre-service passent d'une station à l'autre. Le soir, un camion peut les déplacer pour éviter que certaines stations soient vides. Que se passe-t-il si le camion reste au garage ? Et combien de vélos doit-il transporter chaque nuit pour garder un bon équilibre ? On traite les nombres de vélos comme des réels, et on suppose que les habitudes ne changent pas d'un jour à l'autre.`,
  parties: [
    { titre: "A. Deux stations", questions: [
      { pts: 1, enonce: T`Il y a deux stations, Centre et Gare. Chaque jour, $30\,\%$ des vélos de Centre finissent à Gare, et $20\,\%$ de ceux de Gare finissent à Centre. Les autres reviennent à leur station. On note $a_n$ et $b_n$ les nombres de vélos à Centre et à Gare le soir du jour $n$, et $X_n=\begin{pmatrix}a_n\\ b_n\end{pmatrix}$. Écrire la matrice $M$ telle que $X_{n+1}=MX_n$.`,
        attendu: MAT(["0{,}7;0{,}2".split(";"), "0{,}3;0{,}8".split(";")], "M=", [[["0{,}7;0{,}3".split(";"), "0{,}2;0{,}8".split(";")], T`C'est la transposée. La première ligne donne $a_{n+1}$.`]]),
        indices: [T`D'où viennent les vélos qui sont à Centre le soir du jour $n+1$ ?`],
        correction: T`$a_{n+1}=0{,}7a_n+0{,}2b_n$ et $b_{n+1}=0{,}3a_n+0{,}8b_n$, donc $M=\begin{pmatrix}0{,}7&0{,}2\\0{,}3&0{,}8\end{pmatrix}$.` },
      { pts: 3, enonce: T`Diagonaliser $M$. En déduire que, si le total est de $500$ vélos, $a_n=200+c\times0{,}5^n$ et $b_n=300-c\times0{,}5^n$, où $c$ est une constante que l'on exprimera avec $a_0$. Quelle est la limite de $X_n$ ? Dépend-elle de la répartition de départ ?`,
        indices: [T`$\chi_M(X)=X^2-\mathrm{tr}(M)X+\det(M)$. Une des racines se devine.`, T`Décompose $X_0$ sur deux vecteurs propres, l'un de somme $500$, l'autre de somme nulle.`],
        corrige: [T`$\mathrm{tr}(M)=1{,}5$ et $\det(M)=0{,}56-0{,}06=0{,}5$, donc $\chi_M(X)=X^2-1{,}5X+0{,}5=(X-1)(X-0{,}5)$. Deux valeurs propres distinctes en taille $2$ : $M$ est diagonalisable.`, T`$E_1(M)$ a pour équation $0{,}3x=0{,}2y$ : elle est dirigée par $(2,3)$. $E_{0{,}5}(M)$ a pour équation $x+y=0$ : elle est dirigée par $(1,-1)$. Avec $P=\begin{pmatrix}2&1\\3&-1\end{pmatrix}$ et $D=\begin{pmatrix}1&0\\0&0{,}5\end{pmatrix}$, $M=PDP^{-1}$.`, T`$X_0$ a pour somme $500$, donc $X_0=(200,300)+c(1,-1)$ avec $c=a_0-200$. Alors $X_n=(200,300)+c\times0{,}5^n(1,-1)$.`, T`$X_n$ tend vers $(200,300)$, quelle que soit la répartition de départ.`] },
      { pts: 1, enonce: T`Un matin, les $500$ vélos sont tous à Centre : $a_0=500$. À partir de quel jour $n$ y a-t-il moins d'un vélo d'écart entre $a_n$ et sa limite ?`,
        attendu: NB(9, [er("8", T`$0{,}5^8\times300\approx1{,}17$ : c'est encore plus de $1$.`), er("10", T`C'est vrai, mais ce n'est pas le premier jour.`)], { prefixe: "n=" }),
        indices: [T`L'écart est $300\times0{,}5^n$. Compare $2^n$ à $300$.`],
        correction: T`$c=300$, et l'écart est $300\times0{,}5^n$. Il est inférieur à $1$ si et seulement si $2^n>300$. Or $2^8=256$ et $2^9=512$ : c'est à partir de $n=9$.` }
    ] },
    { titre: "B. Trois stations", questions: [
      { pts: 2, enonce: T`Il y a maintenant trois stations : Plateau, Gare et Plage. La plage est en bas, et l'on remonte peu à vélo. La matrice est $M=\frac{1}{10}\begin{pmatrix}5&1&1\\1&5&3\\4&4&6\end{pmatrix}$. Vérifier que $(1,2,3)$, $(1,-1,0)$ et $(0,1,-1)$ sont des vecteurs propres de $M$, donner les valeurs propres associées, et conclure que $M$ est diagonalisable.`,
        indices: [T`Calcule $10M$ fois chaque colonne.`],
        corrige: [T`$10M\begin{pmatrix}1\\2\\3\end{pmatrix}=\begin{pmatrix}10\\20\\30\end{pmatrix}$, $10M\begin{pmatrix}1\\-1\\0\end{pmatrix}=\begin{pmatrix}4\\-4\\0\end{pmatrix}$ et $10M\begin{pmatrix}0\\1\\-1\end{pmatrix}=\begin{pmatrix}0\\2\\-2\end{pmatrix}$. Les valeurs propres associées sont $1$, $0{,}4$ et $0{,}2$.`, T`En taille $3$, trois valeurs propres distinctes : $M$ est diagonalisable.`] },
      { pts: 2, enonce: T`Au départ, les $600$ vélos sont tous au Plateau. Exprimer en fonction de $n$ le nombre de vélos à Gare le soir du jour $n$.`,
        attendu: FN(T`200-500\times0.4^{n}+300\times0.2^{n}`, [er(T`200-200\times0.4^{n}`, T`Décompose $(600,0,0)$ sur les trois vecteurs propres : il y a aussi un terme en $0{,}2^n$.`), er(T`200-500\times0.4^{n}`, T`Vérifie avec $n=0$ : la station Gare est vide au départ.`)], { points: [0, 1, 2, 3, 4] }),
        indices: [T`Cherche $a$, $b$, $c$ tels que $(600,0,0)=a(1,2,3)+b(1,-1,0)+c(0,1,-1)$.`],
        correction: T`$(600,0,0)=100(1,2,3)+500(1,-1,0)+300(0,1,-1)$. La deuxième coordonnée de $M^nX_0$ est $200-500\times0{,}4^n+300\times0{,}2^n$. Pour $n=0$, on trouve bien $0$. À long terme, il y a $100$ vélos au Plateau, $200$ à Gare et $300$ à la Plage.` }
    ] },
    { titre: "C. Le cas général", questions: [
      { pts: 1, enonce: T`Soit $p\geqslant2$ et $M\in\mathcal{M}_p(\mathbb{R})$ une matrice dont les coefficients sont positifs et dont chaque colonne a pour somme $1$. En étudiant $M^\top$, montrer que $1$ est valeur propre de $M$.`,
        indices: [T`Que vaut $M^\top U$ si $U$ est la colonne dont tous les coefficients valent $1$ ?`],
        corrige: [T`Chaque ligne de $M^\top$ a pour somme $1$, donc $M^\top U=U$, où $U$ est la colonne formée de $1$ : $1$ est valeur propre de $M^\top$. $M$ et $M^\top$ ont le même polynôme caractéristique, donc $1$ est valeur propre de $M$.`] },
      { pts: 2, enonce: T`Soit $\lambda$ une valeur propre complexe de $M$. Montrer que $|\lambda|\leqslant1$.`,
        indices: [T`$\lambda$ est aussi valeur propre de $M^\top$. Prends un vecteur propre $X$ de $M^\top$, et une coordonnée $x_i$ de module maximal.`],
        corrige: [T`$\lambda$ est valeur propre de $M^\top$ : soit $X\neq0$ tel que $M^\top X=\lambda X$, et $i$ un indice tel que $|x_i|$ soit maximal. Alors $|x_i|>0$.`, T`La ligne $i$ s'écrit $\lambda x_i=\sum_{j=1}^{p}m_{j,i}x_j$. Donc $|\lambda||x_i|\leqslant\sum_{j=1}^{p}m_{j,i}|x_j|\leqslant|x_i|\sum_{j=1}^{p}m_{j,i}=|x_i|$. On divise par $|x_i|$ : $|\lambda|\leqslant1$.`] },
      { pts: 2, enonce: T`On suppose de plus que tous les coefficients de $M$ sont <strong>strictement</strong> positifs. Montrer que $E_1(M^\top)$ est la droite dirigée par $U$, puis que $E_1(M)$ est une droite. On admet que, dans ce cas, toute autre valeur propre complexe vérifie $|\lambda|<1$.`,
        indices: [T`Soit $X$ un vecteur réel tel que $M^\top X=X$, et $x_i$ sa plus grande coordonnée. Que vaut $\sum_{j=1}^{p}m_{j,i}(x_i-x_j)$ ?`, T`Compare les rangs de $M-I_p$ et de $M^\top-I_p$.`],
        corrige: [T`Soit $X\in\mathbb{R}^p$ tel que $M^\top X=X$, et $x_i$ sa plus grande coordonnée. $x_i=\sum_{j=1}^{p}m_{j,i}x_j$ et $\sum_{j=1}^{p}m_{j,i}=1$, donc $\sum_{j=1}^{p}m_{j,i}(x_i-x_j)=0$. C'est une somme de termes positifs : ils sont tous nuls. Comme $m_{j,i}>0$, $x_j=x_i$ pour tout $j$ : $X$ est colinéaire à $U$.`, T`$M^\top-I_p$ est la transposée de $M-I_p$ : elles ont le même rang, $p-1$. Donc $\dim E_1(M)=1$.`] },
      { pts: 2, enonce: T`On suppose enfin $M$ diagonalisable sur $\mathbb{C}$, à coefficients strictement positifs. Montrer que $M^nX_0$ converge, et que la limite ne dépend que de la somme des coordonnées de $X_0$. Le résultat reste-t-il vrai pour la matrice $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ?`,
        indices: [T`Décompose $X_0$ sur une base de vecteurs propres. Que deviennent les termes quand $n$ tend vers $+\infty$ ?`, T`Que vaut la somme des coordonnées de $MX$ ?`],
        corrige: [T`On décompose $X_0=Y_0+Y_1+\cdots+Y_q$, avec $Y_0\in E_1(M)$ et $Y_1,\ldots,Y_q$ dans les autres sous-espaces propres. $M^nX_0=Y_0+\lambda_1^nY_1+\cdots+\lambda_q^nY_q$, avec $|\lambda_i|<1$ : la limite est $Y_0$.`, T`La somme des coordonnées de $MX$ est $U^\top MX=(M^\top U)^\top X=U^\top X$ : elle est égale à celle de $X$. À la limite, $Y_0$ a donc la même somme $s$ que $X_0$. Soit $V$ un vecteur qui dirige la droite $E_1(M)$ : $Y_0=kV$. La somme $\sigma$ des coordonnées de $V$ n'est pas nulle : sinon, tout $X_0$ aurait une somme nulle, ce qui est faux. Donc $k=\frac s\sigma$ : $Y_0$ ne dépend que de $s$.`, T`Pour $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, les vélos changent tous de station chaque jour : avec $X_0=(500,0)$, la suite alterne entre $(500,0)$ et $(0,500)$ et ne converge pas. La valeur propre $-1$ est de module $1$ : il fallait des coefficients strictement positifs.`] }
    ] },
    { titre: "D. Le camion", questions: [
      { pts: 2, enonce: T`On revient aux deux stations de la partie A, avec $500$ vélos. Chaque nuit, un camion prend $k$ vélos à Gare et les dépose à Centre. On veut garder $250$ vélos dans chaque station chaque matin. Quelle valeur de $k$ choisir ?`,
        attendu: NB(25, [er("50", T`Le camion retire $k$ vélos d'un côté et en ajoute $k$ de l'autre : l'écart entre les deux stations change de $2k$.`), er("75", T`C'est le nombre de vélos qui quittent Centre dans la journée. D'autres arrivent.`)], { prefixe: "k=" }),
        indices: [T`Avec $250$ vélos dans chaque station le matin, combien y en a-t-il le soir ?`],
        correction: T`$M\begin{pmatrix}250\\250\end{pmatrix}=\begin{pmatrix}225\\275\end{pmatrix}$. Il manque $25$ vélos à Centre et il y en a $25$ de trop à Gare : $k=25$.` },
      { pts: 2, enonce: T`Le camion déplace toujours $25$ vélos par nuit de Gare vers Centre, mais la répartition de départ n'est pas la bonne. On note $X_n$ la répartition le matin du jour $n$. Écrire $X_{n+1}$ en fonction de $X_n$. Montrer que $X_n$ tend vers $(250,250)$, et que l'écart est divisé par $2$ chaque jour.`,
        indices: [T`Pose $L=(250,250)$. Que vérifie $X_n-L$ ?`, T`Quelle est la somme des coordonnées de $X_n-L$ ?`],
        corrige: [T`$X_{n+1}=MX_n+B$ avec $B=(25,-25)$ en colonne. $L=(250,250)$ vérifie $L=ML+B$. En soustrayant, $X_{n+1}-L=M(X_n-L)$.`, T`Les coordonnées de $X_n-L$ ont pour somme $500-500=0$ : $X_n-L$ est colinéaire à $(1,-1)$, donc $M(X_n-L)=0{,}5(X_n-L)$. L'écart est divisé par $2$ chaque jour, et $X_n-L=0{,}5^n(X_0-L)$ tend vers $0$.`, T`Le camion fixe la répartition limite, mais c'est la deuxième valeur propre qui fixe la vitesse. Les matrices de ce type portent le nom d'Andreï Markov, qui les a étudiées au début du vingtième siècle.`] }
    ] }
  ]
}];
