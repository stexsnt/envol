"use strict";
/* Fiches de cours du chapitre 21 (deuxième année) : polynômes d'endomorphismes. Format décrit en tête de cours-suites.js.
   Chapitre absent de la filière PT (`fil` dans CHAPITRES). Fiches 21.1 à 21.6 : MP, MPI, PC et PSI. Fiches 21.7 à 21.10 : MP et MPI seulement
   (polynôme minimal et lemme des noyaux hors programme en PC et en PSI ; nilpotents et sous-espaces caractéristiques absents de ces programmes).
   Démonstrations non exigibles : Cayley-Hamilton partout ; critère de diagonalisation par un polynôme annulateur en PC et en PSI. */
const DEMO_CRITERE = [
  [T`Suppose $u$ diagonalisable. Quel polynôme s'annule sur toutes ses valeurs propres ?`, T`$P=\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)$. Si $x$ est propre pour $\lambda$, $P(u)(x)=P(\lambda)x=0$. $P(u)$ est nul sur une base de vecteurs propres : $P(u)=0$.`, T`Si $u$ est diagonalisable, on pose $P=\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)$. Si $x$ est propre pour $\lambda$, $P(u)(x)=P(\lambda)x=0$. $P(u)$ est nul sur une base de vecteurs propres : $P(u)=0$. $P$ est scindé à racines simples.`],
  [T`Dans l'autre sens, soit $P=(X-\lambda_1)\cdots(X-\lambda_p)$ un annulateur, avec des $\lambda_i$ distincts. Écris $x$ avec les polynômes de Lagrange $L_1,\ldots,L_p$ de ces points.`, T`$L_1+\cdots+L_p=1$, donc $x=L_1(u)(x)+\cdots+L_p(u)(x)$.`, T`Réciproquement, soit $P=(X-\lambda_1)\cdots(X-\lambda_p)$ un annulateur de $u$, avec des $\lambda_i$ distincts, et $L_1,\ldots,L_p$ les polynômes de Lagrange associés à ces points. $L_1+\cdots+L_p=1$, donc $x=L_1(u)(x)+\cdots+L_p(u)(x)$ pour tout $x\in E$.`],
  [T`Où se trouve $L_i(u)(x)$ ?`, T`$(X-\lambda_i)L_i$ est un multiple de $P$, donc $(u-\lambda_i\,\mathrm{id}_E)\big(L_i(u)(x)\big)=0$ : ce vecteur est dans $\mathrm{Ker}(u-\lambda_i\,\mathrm{id}_E)$.`, T`$(X-\lambda_i)L_i$ est un multiple de $P$, donc $(u-\lambda_i\,\mathrm{id}_E)\big(L_i(u)(x)\big)=0$ : $L_i(u)(x)\in\mathrm{Ker}(u-\lambda_i\,\mathrm{id}_E)$.`],
  [T`Conclus.`, T`Tout vecteur est somme de vecteurs propres ou nuls : $E$ est la somme des sous-espaces propres, et cette somme est directe. $u$ est diagonalisable.`, T`Tout vecteur de $E$ est donc somme de vecteurs des sous-espaces propres. Leur somme est directe : $E$ est la somme directe des sous-espaces propres, et $u$ est diagonalisable.`]
];
const COURS_POLYNOMES_ENDO = [
/* ================================================================== 21.1 */
{
  id: "polynome-de-u", num: "21.1", titre: "Appliquer un polynôme à un endomorphisme", court: "Polynômes de u", duree: 30,
  accroche: T`$A^2-3A+2I_n$ : tu as déjà écrit des expressions de ce genre. Ce sont des polynômes, où $A$ a pris la place de $X$. Tout ce que tu sais sur les polynômes, factoriser, diviser, chercher des racines, devient alors un outil pour les matrices.`,
  avant: [["Valeurs propres et vecteurs propres", "elements-propres"], ["Sous-espaces stables", "stables-blocs"], ["Puissances d'une matrice carrée", "puissances-matrices"]],
  vignette: "evalfig",
  blocs: [
    { type: "def", titre: "Polynôme d'un endomorphisme, d'une matrice", figure: "evalfig",
      texte: T`Soit $u\in\mathcal{L}(E)$ et $P=a_0+a_1X+\cdots+a_dX^d\in\mathbb{K}[X]$. On pose`,
      formule: T`P(u)=a_0\,\mathrm{id}_E+a_1u+\cdots+a_du^d`,
      suite: T`où $u^k=u\circ\cdots\circ u$ ($k$ fois) et $u^0=\mathrm{id}_E$. De même, pour $A\in\mathcal{M}_n(\mathbb{K})$, $P(A)=a_0I_n+a_1A+\cdots+a_dA^d$. Si $A$ est la matrice de $u$ dans une base, $P(A)$ est celle de $P(u)$ dans la même base.` },
    { type: "thm", titre: "Produit et composée", colle: T`$(PQ)(u)=P(u)\circ Q(u)$, et deux polynômes d'un même endomorphisme commutent`,
      enonce: T`Pour $P,Q\in\mathbb{K}[X]$, $(P+Q)(u)=P(u)+Q(u)$ et $(PQ)(u)=P(u)\circ Q(u)$. En particulier, $P(u)$ et $Q(u)$ commutent.`,
      demo: [
        [T`Vérifie la formule du produit pour $P=X^i$ et $Q=X^j$.`, T`$(X^iX^j)(u)=u^{i+j}=u^i\circ u^j$.`, T`Si $P=X^i$ et $Q=X^j$, $(PQ)(u)=u^{i+j}=u^i\circ u^j=P(u)\circ Q(u)$.`],
        [T`Comment passer à des polynômes quelconques ?`, T`Avec $P=\sum_ia_iX^i$ et $Q=\sum_jb_jX^j$, $u$ est linéaire : $P(u)\circ Q(u)=\sum_{i,j}a_ib_ju^{i+j}=(PQ)(u)$.`, T`Dans le cas général, avec $P=\sum_ia_iX^i$ et $Q=\sum_jb_jX^j$, la linéarité des $u^i$ donne $P(u)\circ Q(u)=\sum_{i,j}a_ib_ju^{i+j}=(PQ)(u)$. La formule de la somme est immédiate.`],
        [T`Pourquoi $P(u)$ et $Q(u)$ commutent-ils ?`, T`$PQ=QP$, donc $P(u)\circ Q(u)=(PQ)(u)=(QP)(u)=Q(u)\circ P(u)$.`]
      ] },
    { type: "thm", titre: "Des sous-espaces stables gratuits", colle: T`$\mathrm{Ker}\,P(u)$ et $\mathrm{Im}\,P(u)$ sont stables par $u$`,
      enonce: T`Pour tout $P\in\mathbb{K}[X]$, $\mathrm{Ker}\,P(u)$ et $\mathrm{Im}\,P(u)$ sont stables par $u$.`,
      demo: [
        [T`Que peut-on dire de $u$ et de $P(u)$ ?`, T`Ce sont deux polynômes de $u$ (le premier est donné par $X$) : ils commutent.`, T`$u$ et $P(u)$ sont deux polynômes de $u$ : ils commutent.`],
        [T`Soit $x\in\mathrm{Ker}\,P(u)$. Conclus.`, T`$P(u)(u(x))=u(P(u)(x))=u(0)=0$ : $u(x)\in\mathrm{Ker}\,P(u)$.`, T`Si $P(u)(x)=0$, alors $P(u)(u(x))=u(P(u)(x))=0$ : $u(x)\in\mathrm{Ker}\,P(u)$.`],
        [T`Et l'image ?`, T`Si $y=P(u)(x)$, $u(y)=P(u)(u(x))\in\mathrm{Im}\,P(u)$.`]
      ] },
    { type: "prop", titre: "Calculer P(A) sur une matrice simple", items: [
      T`Si $A$ est diagonale, de coefficients $\lambda_1,\ldots,\lambda_n$, $P(A)$ est diagonale, de coefficients $P(\lambda_1),\ldots,P(\lambda_n)$.`,
      T`Si $A$ est triangulaire (ou diagonale par blocs), $P(A)$ l'est aussi, et on applique $P$ aux coefficients diagonaux (aux blocs diagonaux).`,
      T`Si $A=RBR^{-1}$, alors $P(A)=R\,P(B)\,R^{-1}$. Deux matrices semblables le restent quand on leur applique le même polynôme.`
    ] },
    { type: "prop", fil: ["mp"], titre: "Le point de vue des algèbres", items: [
      T`L'application $P\mapsto P(u)$ est un morphisme d'algèbres de $\mathbb{K}[X]$ dans $\mathcal{L}(E)$.`,
      T`Son image, notée $\mathbb{K}[u]$, est une sous-algèbre <strong>commutative</strong> de $\mathcal{L}(E)$. C'est la plus petite sous-algèbre qui contient $u$.`
    ] },
    { type: "methode", titre: "Calculer P(A) : développer ou factoriser ?",
      texte: T`On calcule $A^2$, puis on combine. Si $P$ se factorise, le produit $P(A)=(A-aI_n)(A-bI_n)\cdots$ demande souvent moins de calculs, et il montre des matrices utiles : leurs noyaux.`,
      exemple: T`$A=\begin{pmatrix}1&2\\1&0\end{pmatrix}$ et $P=X^2-X-2$. Calculer $P(A)$.`,
      etapes: [
        ["En développant", T`$A^2=\begin{pmatrix}3&2\\1&2\end{pmatrix}$, donc $A^2-A-2I_2=\begin{pmatrix}3-1-2&2-2-0\\1-1-0&2-0-2\end{pmatrix}=0$.`],
        ["En factorisant", T`$P=(X-2)(X+1)$ : $P(A)=\begin{pmatrix}-1&2\\1&-2\end{pmatrix}\begin{pmatrix}2&2\\1&1\end{pmatrix}=0$.`],
        ["Ce que l'on y gagne", T`Le produit est nul, et aucun des deux facteurs ne l'est. Ils ne sont donc pas inversibles : $2$ et $-1$ sont valeurs propres de $A$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'identité", T`Pour $P=X^2+3$, $P(A)=A^2+3I_n$. Écrire $A^2+3$, ou ajouter $3$ à tous les coefficients, n'a pas de sens.`],
      ["Écrire P(u(x)) au lieu de P(u)(x)", T`$u(x)$ est un vecteur : on ne peut pas l'élever au carré. $P(u)$ est un endomorphisme, que l'on applique à $x$.`],
      ["Simplifier un produit nul", T`$P(A)Q(A)=0$ n'entraîne pas $P(A)=0$ ou $Q(A)=0$. C'est l'exemple de la méthode.`]
    ] }
  ],
  atoi: T`Sur $\mathbb{R}_n[X]$, on note $D:P\mapsto P'$. Que fait l'endomorphisme $\mathrm{id}+D+\frac{D^2}{2!}+\cdots+\frac{D^n}{n!}$ à un polynôme $P$ ? Pense à une formule de Taylor.`
},
/* ================================================================== 21.2 */
{
  id: "polynomes-annulateurs", num: "21.2", titre: "Polynômes annulateurs", court: "Annulateurs", duree: 35,
  accroche: T`Une projection vérifie $p^2=p$, une symétrie $s^2=\mathrm{id}$. Une telle relation tient en une ligne, et pourtant elle limite énormément ce que l'endomorphisme peut faire. En dimension finie, chaque endomorphisme en vérifie une.`,
  avant: [["Valeurs propres et vecteurs propres", "elements-propres"], ["Projecteurs et symétries", "projecteurs-symetries"], ["Racines et multiplicité", "racines-multiplicite"]],
  vignette: "annulfig",
  blocs: [
    { type: "def", titre: "Polynôme annulateur", figure: "annulfig",
      texte: T`Un polynôme $P\in\mathbb{K}[X]$ est un <strong>polynôme annulateur</strong> de $u$ (on dit aussi que $P$ <strong>annule</strong> $u$) si`,
      formule: T`P(u)=0`,
      suite: T`$X^2-X$ annule tout projecteur, $X^2-1$ toute symétrie, et $X-\lambda$ l'homothétie $\lambda\,\mathrm{id}_E$. Tout multiple d'un polynôme annulateur est encore annulateur.` },
    { type: "thm", titre: "En dimension finie, il y en a toujours", colle: T`en dimension finie, tout endomorphisme a un polynôme annulateur non nul`,
      enonce: T`Si $E$ est de dimension finie, tout $u\in\mathcal{L}(E)$ a un polynôme annulateur non nul.`,
      note: T`C'est faux en dimension infinie : aucun polynôme non nul n'annule la dérivation de $\mathbb{K}[X]$. Et le degré $n^2$ trouvé ici est très exagéré : le degré $n$ suffit (fiche 21.5).`,
      demo: [
        [T`Quelle est la dimension de $\mathcal{L}(E)$ si $\dim E=n$ ?`, T`$n^2$.`, T`Soit $n=\dim E$. $\mathcal{L}(E)$ est de dimension $n^2$.`],
        [T`Trouve une famille liée formée de puissances de $u$.`, T`$(\mathrm{id}_E,u,u^2,\ldots,u^{n^2})$ a $n^2+1$ éléments : elle est liée.`, T`La famille $(\mathrm{id}_E,u,u^2,\ldots,u^{n^2})$ a $n^2+1$ éléments, donc elle est liée.`],
        [T`Traduis avec un polynôme.`, T`Il existe des $a_k$ non tous nuls tels que $\sum_{k=0}^{n^2}a_ku^k=0$ : $P=\sum_{k=0}^{n^2}a_kX^k$ n'est pas nul et $P(u)=0$.`]
      ] },
    { type: "thm", titre: "Les valeurs propres sont des racines", colle: T`si $P$ annule $u$, toute valeur propre de $u$ est racine de $P$`,
      enonce: T`Si $u(x)=\lambda x$, alors $P(u)(x)=P(\lambda)x$. Donc, si $P$ annule $u$, toute valeur propre de $u$ est racine de $P$.`,
      note: T`Attention, la réciproque est fausse : une racine de $P$ n'est pas toujours une valeur propre.`,
      demo: [
        [T`Si $u(x)=\lambda x$, que vaut $u^k(x)$ ?`, T`$u^2(x)=\lambda u(x)=\lambda^2x$ et, par récurrence, $u^k(x)=\lambda^kx$.`, T`Si $u(x)=\lambda x$, une récurrence donne $u^k(x)=\lambda^kx$ pour tout $k\in\mathbb{N}$.`],
        [T`Combine ces égalités.`, T`Avec $P=\sum_ka_kX^k$, $P(u)(x)=\sum_ka_k\lambda^kx=P(\lambda)x$.`],
        [T`Suppose $P(u)=0$ et $x\neq0$. Conclus.`, T`$P(\lambda)x=0$ avec $x\neq0$, donc $P(\lambda)=0$.`, T`Si $P(u)=0$ et si $\lambda$ est valeur propre, on prend $x\neq0$ : $P(\lambda)x=0$, donc $P(\lambda)=0$.`]
      ] },
    { type: "prop", titre: "Ce qu'il faut savoir", items: [
      T`Deux matrices semblables ont les mêmes polynômes annulateurs. $A$ et $A^\top$ aussi, car $P(A^\top)=P(A)^\top$.`,
      T`Si $(X-a)Q$ annule $u$ et si $a$ n'est pas valeur propre, alors $u-a\,\mathrm{id}_E$ est injectif et $Q$ annule $u$ : on peut simplifier par $X-a$.`,
      T`Si $u$ est annulé par un polynôme sans racine dans $\mathbb{K}$, il n'a aucune valeur propre dans $\mathbb{K}$.`
    ] },
    { type: "methode", titre: "Trouver une relation, puis les valeurs propres",
      texte: T`On calcule $A^2$, et on cherche à l'écrire avec $A$ et $I_n$. Les racines du polynôme obtenu sont les seules valeurs propres possibles. On vérifie ensuite lesquelles le sont vraiment.`,
      exemple: T`$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$.`,
      etapes: [
        ["Une relation", T`$A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A+2I_3$. Donc $X^2-X-2=(X-2)(X+1)$ annule $A$.`],
        ["Les valeurs possibles", T`$\mathrm{Sp}(A)\subset\{-1,2\}$.`],
        ["Lesquelles ?", T`$(A-2I_3)(A+I_3)=0$. Si $2$ n'était pas valeur propre, $A-2I_3$ serait inversible et on aurait $A=-I_3$ : c'est faux. De même pour $-1$. Donc $\mathrm{Sp}(A)=\{-1,2\}$.`]
      ] },
    { type: "pieges", items: [
      ["Croire que toute racine est valeur propre", T`$X^2-X$ annule $I_n$, mais $0$ n'est pas valeur propre de $I_n$.`],
      ["Conclure A = aI ou A = bI", T`$(A-aI_n)(A-bI_n)=0$ n'oblige aucun des facteurs à être nul. Une projection vérifie $A(A-I_n)=0$ sans être $0$ ni $I_n$.`],
      ["Chercher un annulateur en dimension infinie", T`Il n'en existe pas toujours. Et quand il en existe un, comme pour une symétrie, il donne les mêmes renseignements qu'en dimension finie.`]
    ] }
  ],
  atoi: T`$A\in\mathcal{M}_n(\mathbb{R})$ vérifie $A^2+A+I_n=0$. $A$ a-t-elle une valeur propre réelle ? Montre que $n$ est pair.`
},
/* ================================================================== 21.3 */
{
  id: "inverse-puissances-u", num: "21.3", titre: "Inverse et puissances sans diagonaliser", court: "Inverse, puissances", duree: 35,
  accroche: T`Pour calculer $A^{50}$, on a diagonalisé. C'était long : valeurs propres, vecteurs propres, inverse de $P$. Avec un polynôme annulateur, une division euclidienne suffit, même quand $A$ n'est pas diagonalisable.`,
  avant: [["Divisibilité, division euclidienne", "division-polynomes"], ["Matrices inversibles", "matrices-inversibles"], ["Diagonaliser, calculer des puissances", "diagonaliser"]],
  vignette: "cordefig",
  blocs: [
    { type: "thm", titre: "L'inverse est un polynôme en A", colle: T`si $P$ annule $A$ et si $P(0)\neq0$, alors $A$ est inversible et $A^{-1}$ est un polynôme en $A$`,
      enonce: T`Soit $P$ un polynôme annulateur de $A\in\mathcal{M}_n(\mathbb{K})$. Si $P(0)\neq0$, $A$ est inversible, et $A^{-1}$ est un polynôme en $A$.`,
      note: T`Si $P(0)=0$, on ne peut rien conclure : $X^2-X$ annule $I_n$, qui est inversible, et $0$, qui ne l'est pas.`,
      demo: [
        [T`Isole le terme constant de $P$.`, T`$P=XQ+P(0)$, avec $Q\in\mathbb{K}[X]$.`, T`On écrit $P=XQ+P(0)$, avec $Q\in\mathbb{K}[X]$.`],
        [T`Remplace $X$ par $A$.`, T`$0=A\,Q(A)+P(0)I_n$, donc $A\times\Big(-\frac{1}{P(0)}Q(A)\Big)=I_n$.`, T`En remplaçant $X$ par $A$ : $0=A\,Q(A)+P(0)I_n$, donc $A\times\Big(-\frac{1}{P(0)}Q(A)\Big)=I_n$. $A$ est inversible, et $A^{-1}=-\frac{1}{P(0)}Q(A)$.`]
      ] },
    { type: "thm", titre: "Les puissances par une division", colle: T`si $P$ annule $A$ et si $R_k$ est le reste de $X^k$ dans la division par $P$, $A^k=R_k(A)$`,
      enonce: T`Soit $P$ un polynôme annulateur de $A$, non nul, de degré $d\geqslant1$. Pour $k\in\mathbb{N}$, soit $R_k$ le reste de la division euclidienne de $X^k$ par $P$. Alors $A^k=R_k(A)$.`,
      note: T`$R_k$ est de degré au plus $d-1$ : toutes les puissances de $A$ sont des combinaisons de $I_n,A,\ldots,A^{d-1}$.`,
      demo: [
        [T`Écris la division euclidienne.`, T`$X^k=PQ_k+R_k$, avec $\deg R_k<d$.`, T`On écrit $X^k=PQ_k+R_k$, avec $\deg R_k<d$.`],
        [T`Remplace $X$ par $A$.`, T`$A^k=P(A)Q_k(A)+R_k(A)=R_k(A)$, car $P(A)=0$.`]
      ] },
    { type: "def", titre: "Calculer le reste avec les racines", figure: "cordefig",
      texte: T`Le quotient ne sert à rien. Si $P=(X-a)(X-b)$ avec $a\neq b$, $R_k=\alpha X+\beta$ est donné par ses valeurs en $a$ et en $b$ :`,
      formule: T`\alpha a+\beta=a^k\quad\text{et}\quad\alpha b+\beta=b^k`,
      suite: T`La droite $y=\alpha x+\beta$ est donc la <strong>corde</strong> de la courbe $y=x^k$ entre $a$ et $b$. Si $P=(X-a)^2$, on dérive aussi : $\alpha a+\beta=a^k$ et $\alpha=ka^{k-1}$. C'est la <strong>tangente</strong> en $a$.` },
    { type: "methode", titre: "Inverse et puissances avec une relation",
      texte: T`On part d'une relation $P(A)=0$. Pour l'inverse, on isole $I_n$ et on met $A$ en facteur. Pour les puissances, on cherche le reste de $X^k$ en prenant les valeurs aux racines de $P$, et la dérivée aux racines doubles.`,
      exemple: T`$A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ vérifie $A^2-A-2I_3=0$.`,
      etapes: [
        ["L'inverse", T`$A(A-I_3)=2I_3$, donc $A^{-1}=\frac12(A-I_3)$.`],
        ["Le reste", T`$X^2-X-2=(X-2)(X+1)$. $X^k=(X-2)(X+1)Q_k+\alpha X+\beta$ : avec $X=2$ puis $X=-1$, $2\alpha+\beta=2^k$ et $-\alpha+\beta=(-1)^k$.`],
        ["Les puissances", T`$\alpha=\frac{2^k-(-1)^k}{3}$ et $\beta=\frac{2^k+2(-1)^k}{3}$ : $A^k=\alpha A+\beta I_3$. On contrôle avec $k=0$, $k=1$ et $k=2$.`]
      ] },
    { type: "pieges", items: [
      ["Diviser vraiment", T`On ne pose jamais la division de $X^{50}$. Les valeurs aux racines de $P$ donnent le reste directement.`],
      ["Oublier la dérivée pour une racine double", T`Avec $P=(X-a)^2$, la seule égalité en $a$ ne suffit pas pour deux inconnues. On dérive $X^k=PQ_k+R_k$, puis on remplace $X$ par $a$.`],
      ["Remplacer la constante par un nombre", T`$R_k(A)=\alpha A+\beta I_n$ : le terme constant devient $\beta I_n$.`]
    ] }
  ],
  atoi: T`$A$ vérifie $A^2=A+I_n$. Écris $A^{-1}$, $A^3$, $A^4$ et $A^5$ sous la forme $\alpha A+\beta I_n$. Quelle suite célèbre reconnais-tu ?`
},
/* ================================================================== 21.4 */
{
  id: "lagrange-vandermonde", num: "21.4", titre: "Interpolation de Lagrange, déterminant de Vandermonde", court: "Lagrange", duree: 35,
  accroche: T`Par deux points passe une droite, par trois points une parabole. Et par $n+1$ points ? Un seul polynôme de degré au plus $n$, que l'on écrit sans résoudre de système. Cette formule va ensuite servir à découper un endomorphisme.`,
  avant: [["Racines et multiplicité", "racines-multiplicite"], ["Familles libres, bases", "familles-libres"], ["Calculer un déterminant", "calcul-determinants"]],
  vignette: "lagrange2fig",
  blocs: [
    { type: "def", titre: "Polynômes de Lagrange", figure: "lagrange2fig",
      texte: T`Soit $a_0,a_1,\ldots,a_n$ des éléments <strong>distincts</strong> de $\mathbb{K}$. Pour $i\in\{0,\ldots,n\}$, on pose`,
      formule: T`L_i=\prod_{j\neq i}\frac{X-a_j}{a_i-a_j}`,
      suite: T`$L_i$ est de degré $n$. Il vaut $1$ en $a_i$ et $0$ en tous les autres points $a_j$. En MP et en MPI, c'est un rappel de première année.` },
    { type: "thm", titre: "La base de Lagrange", colle: T`les polynômes de Lagrange $L_0,\ldots,L_n$ forment une base de $\mathbb{K}_n[X]$, et $P=\sum_{i=0}^{n}P(a_i)L_i$`,
      enonce: T`$(L_0,\ldots,L_n)$ est une base de $\mathbb{K}_n[X]$ et, pour tout $P\in\mathbb{K}_n[X]$, $P=\sum_{i=0}^{n}P(a_i)L_i$. En particulier, $L_0+L_1+\cdots+L_n=1$.`,
      note: T`Donc, si on choisit $y_0,\ldots,y_n$, il existe un unique $P\in\mathbb{K}_n[X]$ tel que $P(a_i)=y_i$ pour tout $i$ : c'est $\sum_{i=0}^{n}y_iL_i$.`,
      demo: [
        [T`Pose $S=\sum_{i=0}^{n}P(a_i)L_i$. Que vaut $S(a_j)$ ?`, T`$L_i(a_j)=0$ si $i\neq j$, et $L_j(a_j)=1$ : $S(a_j)=P(a_j)$.`, T`Soit $P\in\mathbb{K}_n[X]$ et $S=\sum_{i=0}^{n}P(a_i)L_i$. $L_i(a_j)=0$ si $i\neq j$ et $L_j(a_j)=1$, donc $S(a_j)=P(a_j)$ pour tout $j$.`],
        [T`Compare $P$ et $S$.`, T`$P-S$ est de degré au plus $n$ et a $n+1$ racines distinctes : $P=S$.`],
        [T`Pourquoi est-ce une base ?`, T`La famille engendre $\mathbb{K}_n[X]$, et elle a $n+1=\dim\mathbb{K}_n[X]$ éléments.`, T`La famille $(L_0,\ldots,L_n)$ engendre donc $\mathbb{K}_n[X]$. Elle a $n+1=\dim\mathbb{K}_n[X]$ éléments : c'est une base. Avec $P=1$, on obtient $\sum_{i=0}^{n}L_i=1$.`]
      ] },
    { type: "thm", titre: "Déterminant de Vandermonde", colle: T`le déterminant de Vandermonde de $a_0,\ldots,a_n$ est le produit des $a_j-a_i$ pour $i<j$`,
      enonce: T`Pour $a_0,\ldots,a_n\in\mathbb{K}$, $V(a_0,\ldots,a_n)=\begin{vmatrix}1&a_0&\cdots&a_0^n\\1&a_1&\cdots&a_1^n\\\vdots&\vdots&&\vdots\\1&a_n&\cdots&a_n^n\end{vmatrix}=\prod_{0\leqslant i<j\leqslant n}(a_j-a_i)$.`,
      note: T`Il n'est pas nul si et seulement si les $a_i$ sont distincts. C'est la matrice du système $P(a_i)=y_i$, d'inconnues les coefficients de $P$ : on retrouve l'existence et l'unicité.`,
      demo: [
        [T`On raisonne par récurrence sur $n$. Remplace $a_n$ par une variable $x$ dans la dernière ligne. Quelle est la nature de $f(x)=V(a_0,\ldots,a_{n-1},x)$ ?`, T`En développant suivant la dernière ligne, $f$ est un polynôme de degré au plus $n$, et le coefficient de $x^n$ est $V(a_0,\ldots,a_{n-1})$.`, T`Par récurrence sur $n$. Pour $n=0$, le déterminant vaut $1$. Au rang $n$, on suppose les $a_i$ distincts (sinon, deux lignes sont égales et les deux membres sont nuls). Soit $f(x)=V(a_0,\ldots,a_{n-1},x)$. En développant suivant la dernière ligne, $f$ est un polynôme de degré au plus $n$, et le coefficient de $x^n$ est $V(a_0,\ldots,a_{n-1})$.`],
        [T`Trouve les racines de $f$, si les $a_i$ sont distincts.`, T`Si $x=a_i$ avec $i<n$, deux lignes sont égales : $f(a_i)=0$. Voilà $n$ racines distinctes.`, T`Si $x=a_i$ avec $i<n$, deux lignes sont égales : $f(a_i)=0$. $f$ a donc $n$ racines distinctes $a_0,\ldots,a_{n-1}$.`],
        [T`Factorise, puis conclus.`, T`$f(x)=V(a_0,\ldots,a_{n-1})\prod_{i=0}^{n-1}(x-a_i)$. On prend $x=a_n$, et l'hypothèse de récurrence donne le résultat. Si deux $a_i$ sont égaux, les deux membres sont nuls.`, T`Donc $f(x)=V(a_0,\ldots,a_{n-1})\prod_{i=0}^{n-1}(x-a_i)$. On prend $x=a_n$, et l'hypothèse de récurrence donne le résultat.`]
      ] },
    { type: "prop", titre: "Lagrange et les endomorphismes", items: [
      T`On suppose que $(X-\lambda_1)\cdots(X-\lambda_p)$ annule $u$, avec des $\lambda_i$ distincts. Soit $L_1,\ldots,L_p$ les polynômes de Lagrange de ces points.`,
      T`Pour tout polynôme $P$, $P(u)=P(\lambda_1)L_1(u)+\cdots+P(\lambda_p)L_p(u)$ : les deux polynômes ont le même reste.`,
      T`En particulier, $u^k=\lambda_1^kL_1(u)+\cdots+\lambda_p^kL_p(u)$. Les $L_i(u)$ se calculent une fois pour toutes.`
    ] },
    { type: "methode", titre: "Interpoler sans système",
      texte: T`On écrit chaque polynôme de Lagrange sous forme factorisée : au numérateur, les autres points ; au dénominateur, la valeur du numérateur au point choisi. On combine, puis on développe et on vérifie.`,
      exemple: T`Trouver $P\in\mathbb{R}_2[X]$ tel que $P(-1)=6$, $P(1)=2$ et $P(2)=3$.`,
      etapes: [
        ["Les polynômes de Lagrange", T`$\frac{(X-1)(X-2)}{6}$ pour $-1$, $\frac{(X+1)(X-2)}{-2}$ pour $1$ et $\frac{(X+1)(X-1)}{3}$ pour $2$.`],
        ["La combinaison", T`$P=6\times\frac{(X-1)(X-2)}{6}+2\times\frac{(X+1)(X-2)}{-2}+3\times\frac{(X+1)(X-1)}{3}$.`],
        ["Développer et vérifier", T`$P=(X^2-3X+2)-(X^2-X-2)+(X^2-1)=X^2-2X+3$. On contrôle : $P(-1)=6$, $P(1)=2$ et $P(2)=3$.`]
      ] },
    { type: "pieges", items: [
      ["Se tromper de degré", T`$n+1$ points donnent un polynôme de degré <strong>au plus</strong> $n$. Trois points alignés donnent un polynôme de degré $1$, ou une constante.`],
      ["Oublier le dénominateur", T`$(X-1)(X-2)$ s'annule en $1$ et en $2$, mais il vaut $6$ en $-1$, et non $1$.`],
      ["Changer l'ordre dans Vandermonde", T`$\prod_{i<j}(a_j-a_i)$ : l'indice le plus grand d'abord. En échangeant deux points, on échange deux lignes, et le signe change.`]
    ] }
  ],
  atoi: T`Un polynôme $P$ de degré au plus $3$ vaut $1$, $2$, $4$ et $8$ en $0$, $1$, $2$ et $3$. Combien vaut-il en $4$ ?`
},
/* ================================================================== 21.5 */
{
  id: "cayley-hamilton", num: "21.5", titre: "Le théorème de Cayley-Hamilton", court: "Cayley-Hamilton", duree: 40,
  accroche: T`On sait qu'un polynôme annulateur existe, mais comment en trouver un ? Tu en connais déjà un : le polynôme caractéristique. C'est l'un des plus beaux théorèmes de l'année, et l'un des plus utiles.`,
  avant: [["Polynôme caractéristique", "polynome-caracteristique"], ["Trigonaliser", "trigonalisation"], ["Matrices inversibles", "matrices-inversibles"]],
  vignette: "cayleyfig",
  blocs: [
    { type: "thm", titre: "Cayley-Hamilton",
      enonce: T`Soit $E$ un espace vectoriel de dimension finie et $u\in\mathcal{L}(E)$. Le polynôme caractéristique de $u$ annule $u$ : $\chi_u(u)=0$. De même, $\chi_A(A)=0$ pour toute matrice $A\in\mathcal{M}_n(\mathbb{K})$.`,
      note: T`La démonstration n'est exigible dans aucune filière. En voici une, courte, qui utilise la trigonalisation dans $\mathbb{C}$.`,
      demo: [
        [T`Considère $A$ comme une matrice complexe. Dans quelle base est-elle plus simple ?`, T`Elle est trigonalisable : il existe une base $(e_1,\ldots,e_n)$ de $\mathbb{C}^n$ telle que $Ae_k-\lambda_ke_k\in\mathrm{Vect}(e_1,\ldots,e_{k-1})$ pour tout $k$.`, T`On voit $A$ dans $\mathcal{M}_n(\mathbb{C})$, où elle est trigonalisable : il existe une base $(e_1,\ldots,e_n)$ de $\mathbb{C}^n$ telle que $Ae_k-\lambda_ke_k\in\mathrm{Vect}(e_1,\ldots,e_{k-1})$ pour tout $k$. On note $F_k=\mathrm{Vect}(e_1,\ldots,e_k)$ et $F_0=\{0\}$.`],
        [T`On note $F_k=\mathrm{Vect}(e_1,\ldots,e_k)$ et $F_0=\{0\}$. Où $A-\lambda_kI_n$ envoie-t-elle $F_k$ ?`, T`Dans $F_{k-1}$ : c'est vrai pour $e_k$ par construction, et $F_{k-1}$ est stable par $A$.`, T`$A-\lambda_kI_n$ envoie $F_k$ dans $F_{k-1}$ : c'est vrai pour $e_k$, et $F_{k-1}$ est stable par $A$.`],
        [T`Applique $\chi_A(A)=(A-\lambda_1I_n)\cdots(A-\lambda_nI_n)$ à un vecteur de $\mathbb{C}^n=F_n$.`, T`Le facteur $A-\lambda_nI_n$ l'envoie dans $F_{n-1}$, le suivant dans $F_{n-2}$, et ainsi de suite. À la fin, on est dans $F_0=\{0\}$ : $\chi_A(A)=0$.`, T`$\chi_A(A)=(A-\lambda_1I_n)\cdots(A-\lambda_nI_n)$. Un vecteur de $\mathbb{C}^n=F_n$ est envoyé dans $F_{n-1}$ par $A-\lambda_nI_n$, puis dans $F_{n-2}$ par $A-\lambda_{n-1}I_n$, et ainsi de suite jusqu'à $F_0=\{0\}$. Donc $\chi_A(A)=0$.`]
      ] },
    { type: "def", titre: "En taille 2", figure: "cayleyfig",
      texte: T`Pour $A\in\mathcal{M}_2(\mathbb{K})$, le théorème s'écrit :`,
      formule: T`A^2-\mathrm{tr}(A)A+\det(A)I_2=0`,
      suite: T`On peut le vérifier coefficient par coefficient. Pour tout vecteur $x$, $u^2(x)=\mathrm{tr}(u)\,u(x)-\det(u)\,x$ : connaître $x$ et $u(x)$ suffit pour connaître tous les $u^k(x)$.` },
    { type: "thm", titre: "Le cas diagonalisable", colle: T`le théorème de Cayley-Hamilton pour une matrice diagonalisable`,
      enonce: T`Si $A=RDR^{-1}$ avec $D$ diagonale, on vérifie directement que $\chi_A(A)=0$.`,
      demo: [
        [T`Que vaut $\chi_A(A)$ en fonction de $D$ ?`, T`$\chi_A(A)=R\,\chi_A(D)\,R^{-1}$.`, T`Avec $A=RDR^{-1}$, $\chi_A(A)=R\,\chi_A(D)\,R^{-1}$.`],
        [T`Que contient $\chi_A(D)$ ?`, T`C'est une matrice diagonale, de coefficients $\chi_A(\lambda_i)$, où les $\lambda_i$ sont les valeurs propres de $A$. Ils sont tous nuls.`, T`$\chi_A(D)$ est diagonale, de coefficients $\chi_A(\lambda_i)$, où les $\lambda_i$ sont les valeurs propres de $A$ : ils sont tous nuls. Donc $\chi_A(D)=0$ et $\chi_A(A)=0$.`]
      ] },
    { type: "thm", titre: "Quand 0 est la seule valeur propre", colle: T`si $0$ est la seule valeur propre complexe de $A\in\mathcal{M}_n(\mathbb{C})$, alors $A^n=0$, et réciproquement`,
      enonce: T`Soit $A\in\mathcal{M}_n(\mathbb{C})$. $A^n=0$ si et seulement si $0$ est la seule valeur propre de $A$.`,
      demo: [
        [T`Si $0$ est la seule valeur propre, que vaut $\chi_A$ ?`, T`$\chi_A$ est unitaire, scindé sur $\mathbb{C}$, et n'a que la racine $0$ : $\chi_A=X^n$. D'après Cayley-Hamilton, $A^n=0$.`, T`Si $0$ est la seule valeur propre, $\chi_A$ est unitaire, scindé sur $\mathbb{C}$, et n'a que la racine $0$ : $\chi_A=X^n$. D'après Cayley-Hamilton, $A^n=0$.`],
        [T`Réciproquement, si $A^n=0$, quelles sont les valeurs propres possibles ?`, T`$X^n$ annule $A$ : toute valeur propre est racine de $X^n$, donc nulle. Et $A$ a au moins une valeur propre dans $\mathbb{C}$.`, T`Réciproquement, si $A^n=0$, $X^n$ annule $A$ : toute valeur propre est nulle. Et $A$ a au moins une valeur propre dans $\mathbb{C}$ : c'est $0$.`]
      ] },
    { type: "methode", titre: "Utiliser Cayley-Hamilton",
      texte: T`On calcule $\chi_A$, on remplace $X$ par $A$, et on a une relation de degré $n$. Le terme constant est $(-1)^n\det(A)$ : si $A$ est inversible, on en tire $A^{-1}$.`,
      exemple: T`$A=\begin{pmatrix}0&1&0\\0&0&1\\2&1&-2\end{pmatrix}$.`,
      etapes: [
        ["Le polynôme caractéristique", T`$\chi_A(X)=X^3+2X^2-X-2$.`],
        ["La relation", T`$A^3+2A^2-A-2I_3=0$, donc $A\big(A^2+2A-I_3\big)=2I_3$.`],
        ["L'inverse", T`$A^2=\begin{pmatrix}0&0&1\\2&1&-2\\-4&0&5\end{pmatrix}$, donc $A^{-1}=\frac12(A^2+2A-I_3)=\frac12\begin{pmatrix}-1&2&1\\2&0&0\\0&2&0\end{pmatrix}$.`]
      ] },
    { type: "pieges", items: [
      ["Remplacer X par A dans le déterminant", T`« $\det(A-A)=\det(0)=0$ » n'est pas une démonstration : on obtiendrait un nombre, alors que $\chi_A(A)$ est une matrice. On développe $\chi_A$ d'abord.`],
      ["Oublier que le degré est n", T`Le polynôme caractéristique d'une matrice de taille $n$ est de degré $n$. Il donne $A^n$ en fonction des puissances précédentes.`],
      ["Croire que c'est le plus petit", T`$\chi_{I_3}=(X-1)^3$ annule $I_3$, mais $X-1$ aussi. Un annulateur de degré plus petit existe parfois.`]
    ] }
  ],
  atoi: T`$M\in\mathcal{M}_2(\mathbb{C})$ a une trace nulle. Que vaut $M^2$ ? Montre que, pour $A,B\in\mathcal{M}_2(\mathbb{C})$, $(AB-BA)^2$ commute avec toutes les matrices.`
},
/* ================================================================== 21.6 */
{
  id: "critere-annulateur", num: "21.6", titre: "Diagonalisable grâce à un polynôme annulateur", court: "Critère", duree: 35,
  accroche: T`$A^3=4A$ : avec cette seule égalité, sans connaître ni la taille ni les coefficients de $A$, on peut affirmer que $A$ est diagonalisable. Il suffit de regarder les racines d'un polynôme.`,
  avant: [["Diagonalisable ou pas ?", "diagonalisable"], ["Racines et multiplicité", "racines-multiplicite"], ["Projecteurs et symétries", "projecteurs-symetries"]],
  vignette: "racinesfig",
  blocs: [
    { type: "thm", fil: ["mp"], titre: "Le critère", colle: T`$u$ est diagonalisable si et seulement s'il est annulé par un polynôme scindé à racines simples`,
      enonce: T`Soit $E$ de dimension finie et $u\in\mathcal{L}(E)$. $u$ est diagonalisable si et seulement s'il existe un polynôme annulateur de $u$, scindé sur $\mathbb{K}$ et à racines <strong>simples</strong>.`,
      note: T`Dans ce cas, $\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)$ annule $u$. Le même énoncé vaut pour une matrice.`,
      demo: DEMO_CRITERE },
    { type: "thm", fil: ["pc", "psi"], titre: "Le critère",
      enonce: T`Soit $E$ de dimension finie et $u\in\mathcal{L}(E)$. $u$ est diagonalisable si et seulement s'il existe un polynôme annulateur de $u$, scindé sur $\mathbb{K}$ et à racines <strong>simples</strong>.`,
      note: T`Dans ce cas, $\prod_{\lambda\in\mathrm{Sp}(u)}(X-\lambda)$ annule $u$. Le même énoncé vaut pour une matrice. Dans ta filière, la démonstration n'est pas exigible.`,
      demo: DEMO_CRITERE },
    { type: "def", titre: "Tout se lit sur les racines", figure: "racinesfig",
      texte: T`Un polynôme annulateur donne la réponse si ses racines sont <strong>simples</strong>, et toutes dans $\mathbb{K}$. Quelques relations à reconnaître :`,
      liste: [T`$u^2=u$ ou $u^2=\mathrm{id}_E$ : diagonalisable, sur $\mathbb{R}$ comme sur $\mathbb{C}$.`, T`$u^p=\mathrm{id}_E$, avec $p\geqslant1$ : diagonalisable sur $\mathbb{C}$, car $X^p-1$ a $p$ racines distinctes.`, T`$u^2=0$ avec $u\neq0$ : pas diagonalisable. La seule valeur propre est $0$.`] },
    { type: "thm", titre: "Endomorphisme induit", colle: T`si $u$ est diagonalisable et si $F$ est stable par $u$, l'endomorphisme induit $u_F$ est diagonalisable`,
      enonce: T`Si $u$ est diagonalisable et si $F$ est un sous-espace stable par $u$, non réduit à $\{0\}$, l'endomorphisme induit $u_F$ est diagonalisable.`,
      demo: [
        [T`Quel polynôme faut-il utiliser ?`, T`Un annulateur $P$ de $u$, scindé à racines simples. Il existe, d'après le critère.`, T`D'après le critère, $u$ a un annulateur $P$ scindé à racines simples.`],
        [T`Que vaut $P(u_F)$ ?`, T`Pour $x\in F$, $P(u_F)(x)=P(u)(x)=0$ : $P$ annule aussi $u_F$.`],
        [T`Conclus.`, T`$P$ est scindé à racines simples : d'après le critère, $u_F$ est diagonalisable.`]
      ] },
    { type: "methode", titre: "Exploiter une relation",
      texte: T`On met tout du même côté, on factorise le polynôme, et on regarde les racines : simples ? dans $\mathbb{K}$ ? Si oui, la matrice est diagonalisable, et son spectre est contenu dans l'ensemble des racines. La trace donne souvent la suite.`,
      exemple: T`$A\in\mathcal{M}_n(\mathbb{R})$ vérifie $A^3=4A$. Montrer que $\mathrm{tr}(A)$ est un entier pair.`,
      etapes: [
        ["Factoriser", T`$X^3-4X=X(X-2)(X+2)$ annule $A$.`],
        ["Conclure sur A", T`Ce polynôme est scindé sur $\mathbb{R}$, à racines simples : $A$ est diagonalisable, et $\mathrm{Sp}(A)\subset\{-2,0,2\}$.`],
        ["La trace", T`Avec $p=\dim\mathrm{Ker}(A-2I_n)$ et $q=\dim\mathrm{Ker}(A+2I_n)$, $\mathrm{tr}(A)=2p-2q$ : c'est un entier pair.`]
      ] },
    { type: "pieges", items: [
      ["Conclure « non » avec une racine double", T`$(X-1)^2$ annule $I_n$, qui est diagonalisable. Un annulateur à racine double ne prouve rien : il en existe peut-être un meilleur.`],
      ["Oublier de regarder le corps", T`$X^2+1$ est scindé à racines simples sur $\mathbb{C}$, pas sur $\mathbb{R}$. $A^2=-I_n$ donne une matrice diagonalisable sur $\mathbb{C}$ seulement.`],
      ["Exiger des racines simples du polynôme caractéristique", T`C'est suffisant, pas nécessaire. Le critère parle d'<strong>un</strong> annulateur, pas du polynôme caractéristique.`]
    ] }
  ],
  atoi: T`$u$ et $v$ sont diagonalisables et commutent. Pourquoi $v$ induit-il un endomorphisme diagonalisable sur chaque sous-espace propre de $u$ ? Que peux-tu en déduire pour les matrices de $u$ et de $v$ ?`
},
/* ================================================================== 21.7 */
{
  id: "polynome-minimal", num: "21.7", fil: ["mp"], titre: "Polynôme minimal", court: "Polynôme minimal", duree: 35,
  accroche: T`Parmi tous les polynômes annulateurs, il y en a un plus petit que les autres, et tous les autres sont ses multiples. À lui seul, il dit quelles sont les valeurs propres, si $u$ est diagonalisable, et combien de puissances de $u$ sont indépendantes.`,
  avant: [["Divisibilité, division euclidienne", "division-polynomes"], ["Multiplicité et dimension", "multiplicite-propre"], ["Dimension", "dimension"]],
  vignette: "minimalfig",
  blocs: [
    { type: "thm", titre: "Existence et unicité", colle: T`en dimension finie, les polynômes annulateurs de $u$ sont les multiples d'un unique polynôme unitaire`,
      enonce: T`Soit $E\neq\{0\}$ de dimension finie et $u\in\mathcal{L}(E)$. Il existe un unique polynôme unitaire $\pi_u$ tel que les polynômes annulateurs de $u$ soient exactement les multiples de $\pi_u$. On l'appelle <strong>polynôme minimal</strong> de $u$.`,
      note: T`L'ensemble des polynômes annulateurs est l'<strong>idéal annulateur</strong> de $u$ : c'est le noyau du morphisme $P\mapsto P(u)$. On note aussi $\mu_u$, et $\pi_A$ pour une matrice.`,
      demo: [
        [T`Quel annulateur choisir ?`, T`Un annulateur non nul de degré minimal : il en existe, car $E$ est de dimension finie. On le divise par son coefficient dominant, et on l'appelle $\pi$.`, T`$E$ est de dimension finie, donc $u$ a des annulateurs non nuls. On en choisit un de degré minimal, unitaire, que l'on note $\pi$.`],
        [T`Soit $P$ un annulateur. Divise-le par $\pi$.`, T`$P=\pi Q+R$ avec $\deg R<\deg\pi$. En $u$ : $0=0+R(u)$, donc $R$ annule $u$. Par minimalité du degré, $R=0$ : $\pi$ divise $P$.`, T`Soit $P$ un annulateur de $u$. On écrit $P=\pi Q+R$ avec $\deg R<\deg\pi$. Alors $R(u)=P(u)-\pi(u)\circ Q(u)=0$. Par minimalité du degré, $R=0$ : $\pi$ divise $P$. Réciproquement, tout multiple de $\pi$ annule $u$.`],
        [T`Pourquoi est-il unique ?`, T`Deux tels polynômes se divisent l'un l'autre et sont unitaires : ils sont égaux.`]
      ] },
    { type: "thm", titre: "Une base de K[u]", colle: T`si $d$ est le degré du polynôme minimal, $(\mathrm{id}_E,u,\ldots,u^{d-1})$ est une base de $\mathbb{K}[u]$`,
      enonce: T`Si $d=\deg\pi_u$, la famille $(\mathrm{id}_E,u,\ldots,u^{d-1})$ est une base de $\mathbb{K}[u]$. Donc $\dim\mathbb{K}[u]=\deg\pi_u$.`,
      demo: [
        [T`Pourquoi cette famille engendre-t-elle $\mathbb{K}[u]$ ?`, T`Pour $P\in\mathbb{K}[X]$, $P(u)=R(u)$, où $R$ est le reste de $P$ dans la division par $\pi_u$. $R$ est de degré au plus $d-1$.`, T`Pour $P\in\mathbb{K}[X]$, $P(u)=R(u)$, où $R$ est le reste de $P$ dans la division par $\pi_u$. $\deg R\leqslant d-1$ : la famille engendre $\mathbb{K}[u]$.`],
        [T`Pourquoi est-elle libre ?`, T`Une combinaison nulle $\sum_{k=0}^{d-1}a_ku^k=0$ donne un annulateur de degré au plus $d-1$ : il est nul, donc tous les $a_k$ le sont.`]
      ] },
    { type: "thm", titre: "Racines et valeurs propres", colle: T`les racines dans $\mathbb{K}$ du polynôme minimal de $u$ sont exactement les valeurs propres de $u$`,
      enonce: T`Les racines de $\pi_u$ dans $\mathbb{K}$ sont exactement les valeurs propres de $u$.`,
      note: T`$\pi_u$ divise $\chi_u$, d'après Cayley-Hamilton. Ils ont donc les mêmes racines, mais pas toujours les mêmes multiplicités.`,
      demo: [
        [T`Pourquoi une valeur propre est-elle racine ?`, T`$\pi_u$ annule $u$ : toute valeur propre en est racine (fiche 21.2).`],
        [T`Soit $\lambda$ une racine de $\pi_u$. Factorise.`, T`$\pi_u=(X-\lambda)Q$, avec $\deg Q<\deg\pi_u$. Donc $Q(u)\neq0$.`, T`Soit $\lambda$ une racine de $\pi_u$. On écrit $\pi_u=(X-\lambda)Q$. $\deg Q<\deg\pi_u$ et $Q\neq0$, donc $Q(u)\neq0$.`],
        [T`Trouve un vecteur propre.`, T`Soit $x$ tel que $y=Q(u)(x)\neq0$. Alors $(u-\lambda\,\mathrm{id}_E)(y)=\pi_u(u)(x)=0$ : $y$ est un vecteur propre associé à $\lambda$.`]
      ] },
    { type: "def", titre: "Ce que dit le polynôme minimal", figure: "minimalfig",
      texte: T`$u$ est diagonalisable si et seulement si $\pi_u$ est scindé à racines simples.`,
      liste: [T`Si $F\neq\{0\}$ est stable par $u$, $\pi_{u_F}$ divise $\pi_u$.`, T`Si $A$ est diagonale par blocs, $\pi_A$ est le PPCM des polynômes minimaux des blocs.`, T`Deux matrices semblables ont le même polynôme minimal. La réciproque est fausse.`] },
    { type: "methode", titre: "Déterminer un polynôme minimal",
      texte: T`On factorise $\chi_A$. $\pi_A$ a les mêmes facteurs $X-\lambda$, avec des exposants compris entre $1$ et ceux de $\chi_A$. On essaie les plus petits exposants d'abord.`,
      exemple: T`$A=\begin{pmatrix}2&0&0\\1&1&1\\1&-1&3\end{pmatrix}$, avec $\chi_A(X)=(X-2)^3$.`,
      etapes: [
        ["Les candidats", T`$X-2$, $(X-2)^2$ et $(X-2)^3$.`],
        ["Exposant 1", T`$A-2I_3=\begin{pmatrix}0&0&0\\1&-1&1\\1&-1&1\end{pmatrix}\neq0$.`],
        ["Exposant 2", T`$(A-2I_3)^2=0$, donc $\pi_A=(X-2)^2$. Il a une racine double : $A$ n'est pas diagonalisable.`]
      ] },
    { type: "pieges", items: [
      ["Confondre avec le polynôme caractéristique", T`$\chi_{I_n}=(X-1)^n$, mais $\pi_{I_n}=X-1$. Le degré de $\pi_u$ n'est pas toujours $\dim E$.`],
      ["Oublier une valeur propre", T`Toutes les valeurs propres sont racines de $\pi_u$. L'exposant peut diminuer, il ne tombe jamais à $0$.`],
      ["Multiplier les polynômes minimaux des blocs", T`Pour une matrice diagonale par blocs, on prend le PPCM, pas le produit. Avec deux blocs égaux, rien ne change.`]
    ] }
  ],
  atoi: T`$\chi_u=(X-1)^2(X-2)^2$. Quels sont les polynômes minimaux possibles ? Donne une matrice pour chacun, et dis lesquelles sont diagonalisables.`
},
/* ================================================================== 21.8 */
{
  id: "lemme-noyaux", num: "21.8", fil: ["mp"], titre: "Le lemme de décomposition des noyaux", court: "Lemme des noyaux", duree: 40,
  accroche: T`Factoriser un polynôme, c'est découper l'espace. Chaque facteur donne un morceau stable, et sur chaque morceau $u$ est plus simple. Tout part d'une égalité que tu connais : celle de Bézout.`,
  avant: [["PGCD, Bézout et Gauss pour les polynômes", "pgcd-polynomes"], ["Plusieurs sous-espaces en somme directe", "sommes-directes"], ["Trigonaliser", "trigonalisation"]],
  vignette: "noyauxfig",
  blocs: [
    { type: "thm", titre: "Lemme des noyaux", colle: T`si $P$ et $Q$ sont premiers entre eux, $\mathrm{Ker}(PQ)(u)=\mathrm{Ker}\,P(u)\oplus\mathrm{Ker}\,Q(u)$`,
      enonce: T`Soit $u\in\mathcal{L}(E)$. Si $P$ et $Q$ sont premiers entre eux, $\mathrm{Ker}(PQ)(u)=\mathrm{Ker}\,P(u)\oplus\mathrm{Ker}\,Q(u)$.`,
      note: T`Plus généralement, si $P_1,\ldots,P_r$ sont premiers entre eux deux à deux, $\mathrm{Ker}(P_1\cdots P_r)(u)=\mathrm{Ker}\,P_1(u)\oplus\cdots\oplus\mathrm{Ker}\,P_r(u)$, par récurrence. La dimension de $E$ peut être infinie.`,
      demo: [
        [T`Quelle égalité de polynômes traduit l'hypothèse ?`, T`Bézout : il existe $U$ et $V$ tels que $UP+VQ=1$. Donc, pour tout $x$, $x=(UP)(u)(x)+(VQ)(u)(x)$.`, T`D'après Bézout, il existe $U$ et $V$ tels que $UP+VQ=1$. Donc, pour tout $x\in E$, $x=(UP)(u)(x)+(VQ)(u)(x)$ : on note $(*)$ cette égalité.`],
        [T`Soit $x\in\mathrm{Ker}\,P(u)\cap\mathrm{Ker}\,Q(u)$. Que donne cette égalité ?`, T`Les deux termes sont nuls : $x=0$. La somme est directe.`, T`Si $x\in\mathrm{Ker}\,P(u)\cap\mathrm{Ker}\,Q(u)$, les deux termes de $(*)$ sont nuls : $x=0$. La somme est directe.`],
        [T`Soit $x\in\mathrm{Ker}(PQ)(u)$. Où sont les deux termes ?`, T`$Q(u)$ annule le premier : $(QUP)(u)(x)=U(u)\big((PQ)(u)(x)\big)=0$. De même, $P(u)$ annule le second. Donc $x\in\mathrm{Ker}\,Q(u)+\mathrm{Ker}\,P(u)$.`, T`Si $x\in\mathrm{Ker}(PQ)(u)$, le premier terme est dans $\mathrm{Ker}\,Q(u)$, car $(QUP)(u)(x)=U(u)\big((PQ)(u)(x)\big)=0$. De même, le second est dans $\mathrm{Ker}\,P(u)$. Donc $x\in\mathrm{Ker}\,P(u)+\mathrm{Ker}\,Q(u)$.`],
        [T`Et l'autre inclusion ?`, T`Si $P(u)(x)=0$, alors $(PQ)(u)(x)=Q(u)\big(P(u)(x)\big)=0$. De même avec $Q$ : les deux noyaux sont contenus dans $\mathrm{Ker}(PQ)(u)$.`]
      ] },
    { type: "def", titre: "Découper l'espace", figure: "noyauxfig",
      texte: T`Si $P_1\cdots P_r$ annule $u$, avec des $P_i$ premiers entre eux deux à deux, alors`,
      formule: T`E=\mathrm{Ker}\,P_1(u)\oplus\cdots\oplus\mathrm{Ker}\,P_r(u)`,
      suite: T`Chaque morceau est stable par $u$ : dans une base adaptée, la matrice de $u$ est diagonale par blocs. Les projecteurs associés sont des <strong>polynômes en</strong> $u$. Avec des facteurs $X-\lambda_i$, on retrouve le critère de diagonalisation.` },
    { type: "thm", titre: "Trigonalisable et annulateur scindé", colle: T`$u$ est trigonalisable si et seulement s'il est annulé par un polynôme scindé`,
      enonce: T`Soit $E$ de dimension finie sur $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$. $u$ est trigonalisable si et seulement s'il est annulé par un polynôme scindé sur $\mathbb{K}$, ou encore si et seulement si $\pi_u$ est scindé.`,
      demo: [
        [T`Si $u$ est trigonalisable, quel polynôme scindé l'annule ?`, T`$\chi_u$ : il est scindé, et il annule $u$ d'après Cayley-Hamilton. Son diviseur $\pi_u$ est donc scindé.`, T`Si $u$ est trigonalisable, $\chi_u$ est scindé et annule $u$ (Cayley-Hamilton). Son diviseur $\pi_u$ est donc scindé.`],
        [T`Dans l'autre sens, soit $P$ un annulateur scindé et $A$ une matrice de $u$. Où sont les racines complexes de $\chi_A$ ?`, T`Ce sont les valeurs propres de $A$ dans $\mathbb{C}$, donc des racines de $P$. Comme $P$ est scindé sur $\mathbb{K}$, elles sont dans $\mathbb{K}$.`, T`Réciproquement, soit $P$ un annulateur scindé sur $\mathbb{K}$ et $A$ une matrice de $u$. Les racines de $\chi_A$ dans $\mathbb{C}$ sont des valeurs propres de $A$, vue dans $\mathcal{M}_n(\mathbb{C})$ : ce sont des racines de $P$, donc elles sont dans $\mathbb{K}$.`],
        [T`Conclus.`, T`$\chi_u$ est scindé sur $\mathbb{K}$ : $u$ est trigonalisable.`]
      ] },
    { type: "methode", titre: "Découper l'espace avec un annulateur",
      texte: T`On factorise un annulateur en facteurs premiers entre eux deux à deux, et on calcule chaque noyau. Pour le projecteur sur l'un d'eux, on cherche un polynôme qui vaut $1$ sur ce noyau et $0$ sur les autres.`,
      exemple: T`$A=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$ vérifie $A^3=I_3$.`,
      etapes: [
        ["Factoriser", T`$X^3-1=(X-1)(X^2+X+1)$, et ces deux facteurs sont premiers entre eux.`],
        ["Les deux noyaux", T`$\mathrm{Ker}(A-I_3)=\mathrm{Vect}\big((1,1,1)\big)$. $A^2+A+I_3$ a tous ses coefficients égaux à $1$ : son noyau est le plan $x+y+z=0$. $\mathbb{R}^3$ est leur somme directe.`],
        ["Le projecteur", T`$Q=\frac13(X^2+X+1)$ vaut $1$ en $1$, et $Q(A)$ est nul sur le plan : $Q(A)=\frac13(A^2+A+I_3)$ est la projection sur la droite, parallèlement au plan.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'hypothèse", T`Avec $P=Q=X$, $\mathrm{Ker}\,u^2$ n'est pas $\mathrm{Ker}\,u\oplus\mathrm{Ker}\,u$. Il faut des polynômes premiers entre eux.`],
      ["Se contenter d'un PGCD global", T`Avec trois polynômes ou plus, il faut qu'ils soient premiers entre eux <strong>deux à deux</strong>.`],
      ["Croire qu'aucun noyau n'est nul", T`Le lemme reste vrai si $\mathrm{Ker}\,P_i(u)=\{0\}$. Ce facteur est alors inutile dans l'annulateur.`]
    ] }
  ],
  atoi: T`Sur l'espace des fonctions de classe $C^\infty$ sur $\mathbb{R}$, soit $D:f\mapsto f'$. Applique le lemme des noyaux à $D$ pour trouver toutes les solutions de $y'''=y'$.`
},
/* ================================================================== 21.9 */
{
  id: "nilpotents", num: "21.9", fil: ["mp"], titre: "Endomorphismes nilpotents", court: "Nilpotents", duree: 40,
  accroche: T`Certains endomorphismes finissent par tout écraser : on les applique une fois, deux fois, et au bout d'un moment il ne reste que $0$. La dérivation des polynômes en est l'exemple parfait. Ce sont eux qui empêchent une matrice d'être diagonalisable.`,
  avant: [["Trigonaliser", "trigonalisation"], ["Noyau et image", "noyau-image"], ["Familles libres, bases", "familles-libres"]],
  vignette: "chainefig",
  blocs: [
    { type: "def", titre: "Nilpotent, indice de nilpotence", figure: "chainefig",
      texte: T`$u\in\mathcal{L}(E)$ est <strong>nilpotent</strong> s'il existe $p\in\mathbb{N}^*$ tel que $u^p=0$. Le plus petit de ces entiers est l'<strong>indice de nilpotence</strong> de $u$ :`,
      formule: T`u^p=0\quad\text{et}\quad u^{p-1}\neq0`,
      suite: T`On définit de même une matrice nilpotente. Une matrice triangulaire de diagonale nulle est nilpotente.` },
    { type: "thm", titre: "L'indice ne dépasse pas la dimension", colle: T`l'indice de nilpotence est au plus égal à la dimension de l'espace`,
      enonce: T`Soit $E$ de dimension $n\geqslant1$ et $u\in\mathcal{L}(E)$ nilpotent d'indice $p$. Si $u^{p-1}(x)\neq0$, la famille $\big(x,u(x),\ldots,u^{p-1}(x)\big)$ est libre. Donc $p\leqslant n$, et $u^n=0$.`,
      demo: [
        [T`Pars d'une combinaison nulle $a_0\,x+a_1u(x)+\cdots+a_{p-1}u^{p-1}(x)=0$. Comment isoler $a_0$ ?`, T`On applique $u^{p-1}$ : tous les termes disparaissent, sauf le premier. $a_0u^{p-1}(x)=0$, donc $a_0=0$.`, T`Soit $a_0\,x+a_1u(x)+\cdots+a_{p-1}u^{p-1}(x)=0$. On applique $u^{p-1}$ : $a_0u^{p-1}(x)=0$, donc $a_0=0$.`],
        [T`Et les autres coefficients ?`, T`On recommence avec $u^{p-2}$ : $a_1=0$, puis ainsi de suite. La famille est libre.`, T`On applique ensuite $u^{p-2}$ : $a_1=0$, et ainsi de suite. Tous les coefficients sont nuls : la famille est libre.`],
        [T`Conclus.`, T`Une famille libre a au plus $n$ vecteurs : $p\leqslant n$. Donc $u^n=u^p\circ u^{n-p}=0$.`]
      ] },
    { type: "thm", titre: "Reconnaître un nilpotent", colle: T`$u$ est nilpotent si et seulement s'il est trigonalisable avec $0$ pour seule valeur propre`,
      enonce: T`Soit $E$ de dimension $n$ et $u\in\mathcal{L}(E)$. Les propriétés suivantes sont équivalentes : 1. $u$ est nilpotent ; 2. $u$ est trigonalisable et $0$ est sa seule valeur propre ; 3. $\chi_u=X^n$.`,
      demo: [
        [T`Suppose $u$ nilpotent. Quel polynôme scindé l'annule ?`, T`$X^p$ : $u$ est trigonalisable, et toute valeur propre est racine de $X^p$, donc nulle. Une matrice triangulaire a au moins une valeur propre : $0$.`, T`Si $u$ est nilpotent d'indice $p$, $X^p$ l'annule. Ce polynôme est scindé, donc $u$ est trigonalisable. Toute valeur propre est racine de $X^p$, donc nulle, et il y en a au moins une.`],
        [T`Passe de 2 à 3.`, T`Dans une base de trigonalisation, la diagonale contient les valeurs propres : que des $0$. Donc $\chi_u=X^n$.`, T`Si $u$ est trigonalisable avec $0$ pour seule valeur propre, sa matrice dans une base adaptée est triangulaire de diagonale nulle : $\chi_u=X^n$.`],
        [T`Passe de 3 à 1.`, T`D'après Cayley-Hamilton, $u^n=\chi_u(u)=0$.`, T`Si $\chi_u=X^n$, Cayley-Hamilton donne $u^n=0$ : $u$ est nilpotent.`]
      ] },
    { type: "prop", titre: "À savoir utiliser", items: [
      T`Si $u$ est nilpotent, $\mathrm{tr}(u)=0$, et $u$ n'est diagonalisable que si $u=0$.`,
      T`Si $u^p=0$, $\mathrm{id}_E-u$ est inversible, et $(\mathrm{id}_E-u)^{-1}=\mathrm{id}_E+u+\cdots+u^{p-1}$.`,
      T`Si $u$ et $v$ sont nilpotents et <strong>commutent</strong>, $u+v$ et $u\circ v$ sont nilpotents.`,
      T`Les noyaux $\mathrm{Ker}\,u\subset\mathrm{Ker}\,u^2\subset\cdots\subset\mathrm{Ker}\,u^p=E$ grandissent strictement jusqu'au rang $p$.`
    ] },
    { type: "methode", titre: "Trouver une base simple quand p = n",
      texte: T`Si l'indice est égal à la dimension, on choisit $x$ tel que $u^{n-1}(x)\neq0$. Alors $\big(u^{n-1}(x),\ldots,u(x),x\big)$ est une base, où la matrice de $u$ n'a que des $1$, juste au-dessus de la diagonale.`,
      exemple: T`$A=\begin{pmatrix}-1&1&0\\0&0&1\\1&-1&1\end{pmatrix}$.`,
      etapes: [
        ["Les puissances", T`$A^2=\begin{pmatrix}1&-1&1\\1&-1&1\\0&0&0\end{pmatrix}$ et $A^3=0$ : $A$ est nilpotente d'indice $3$.`],
        ["Un vecteur", T`$x=(1,0,0)$ convient, car $A^2x=(1,1,0)\neq0$. On calcule aussi $Ax=(-1,0,1)$.`],
        ["La base", T`Dans la base $(A^2x,Ax,x)$, la matrice est $\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$ : chaque vecteur est envoyé sur le précédent.`]
      ] },
    { type: "pieges", items: [
      ["Additionner sans vérifier", T`$\begin{pmatrix}0&1\\0&0\end{pmatrix}+\begin{pmatrix}0&0\\1&0\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, dont le carré est $I_2$. Les deux premières sont nilpotentes, mais elles ne commutent pas.`],
      ["Ne regarder que les valeurs propres réelles", T`$\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}$ n'a que $0$ comme valeur propre réelle, et n'est pas nilpotente : $i$ est aussi valeur propre.`],
      ["Confondre indice et dimension", T`L'indice est <strong>au plus</strong> $n$. $\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ est d'indice $2$ en taille $3$.`]
    ] }
  ],
  atoi: T`$N$ vérifie $N^3=0$. En t'inspirant du développement limité de $\sqrt{1+x}$, trouve une matrice $B$, polynôme en $N$, telle que $B^2=I_n+N$.`
},
/* ================================================================== 21.10 */
{
  id: "sous-espaces-caracteristiques", num: "21.10", fil: ["mp"], titre: "Sous-espaces caractéristiques", court: "Caractéristiques", duree: 40,
  accroche: T`Quand un sous-espace propre est trop petit, il manque des vecteurs pour faire une base. On les retrouve en insistant : on applique $u-\lambda\,\mathrm{id}_E$ une fois de plus, puis encore une. Alors les dimensions tombent juste, toujours.`,
  avant: [["Diagonalisable ou pas ?", "diagonalisable"], ["Multiplicité et dimension", "multiplicite-propre"], ["Trigonaliser", "trigonalisation"]],
  vignette: "caracfig",
  blocs: [
    { type: "def", titre: "Sous-espace caractéristique", figure: "caracfig",
      texte: T`Soit $E$ de dimension finie et $\lambda$ une valeur propre de $u$, de multiplicité $m$. Le <strong>sous-espace caractéristique</strong> associé à $\lambda$ est`,
      formule: T`F_\lambda(u)=\mathrm{Ker}\big((u-\lambda\,\mathrm{id}_E)^m\big)`,
      suite: T`Il est stable par $u$, et il contient le sous-espace propre $E_\lambda(u)$.` },
    { type: "thm", titre: "Les dimensions tombent juste", colle: T`si $\chi_u$ est scindé, $E$ est la somme directe des sous-espaces caractéristiques, et leurs dimensions sont les multiplicités`,
      enonce: T`On suppose $\chi_u=(X-\lambda_1)^{m_1}\cdots(X-\lambda_p)^{m_p}$, avec des $\lambda_i$ distincts. Alors $E=F_{\lambda_1}(u)\oplus\cdots\oplus F_{\lambda_p}(u)$, et $\dim F_{\lambda_i}(u)=m_i$.`,
      note: T`Sur $F_{\lambda_i}(u)$, $u$ est la somme de l'homothétie $\lambda_i\,\mathrm{id}$ et d'un endomorphisme nilpotent.`,
      demo: [
        [T`Quel théorème donne la décomposition ?`, T`$\chi_u$ annule $u$ (Cayley-Hamilton), et les $(X-\lambda_i)^{m_i}$ sont premiers entre eux deux à deux : le lemme des noyaux s'applique.`, T`$\chi_u$ annule $u$ (Cayley-Hamilton), et les $(X-\lambda_i)^{m_i}$ sont premiers entre eux deux à deux. D'après le lemme des noyaux, $E=F_{\lambda_1}(u)\oplus\cdots\oplus F_{\lambda_p}(u)$.`],
        [T`On note $u_i$ l'endomorphisme induit sur $F_{\lambda_i}(u)$ et $d_i$ la dimension de ce sous-espace. Quel est le polynôme caractéristique de $u_i$ ?`, T`$(u_i-\lambda_i\,\mathrm{id})^{m_i}=0$ : $u_i-\lambda_i\,\mathrm{id}$ est nilpotent, donc $\chi_{u_i}=(X-\lambda_i)^{d_i}$.`, T`Soit $u_i$ l'endomorphisme induit sur $F_{\lambda_i}(u)$ et $d_i$ la dimension de ce sous-espace. $u_i-\lambda_i\,\mathrm{id}$ est nilpotent, donc $\chi_{u_i}=(X-\lambda_i)^{d_i}$.`],
        [T`Compare avec $\chi_u$.`, T`Dans une base adaptée, la matrice est diagonale par blocs : $\chi_u=\prod_i\chi_{u_i}=\prod_i(X-\lambda_i)^{d_i}$. Donc $d_i=m_i$.`]
      ] },
    { type: "prop", titre: "Version matricielle", items: [
      T`Si $\chi_A$ est scindé, $A$ est semblable à une matrice diagonale par blocs, où chaque bloc est triangulaire supérieur avec des coefficients diagonaux <strong>tous égaux</strong>.`,
      T`Chaque bloc s'écrit $\lambda I_m+N$ avec $N$ nilpotente. $\lambda I_m$ et $N$ commutent : le binôme donne $(\lambda I_m+N)^k=\sum_{j=0}^{m-1}\binom kj\lambda^{k-j}N^j$ pour $k\geqslant m-1$.`
    ] },
    { type: "thm", titre: "Retrouver la diagonalisation", colle: T`si $\chi_u$ est scindé, $u$ est diagonalisable si et seulement si chaque sous-espace caractéristique est égal au sous-espace propre`,
      enonce: T`On suppose $\chi_u$ scindé. $u$ est diagonalisable si et seulement si $F_\lambda(u)=E_\lambda(u)$ pour toute valeur propre $\lambda$.`,
      demo: [
        [T`Compare les dimensions.`, T`$E_\lambda(u)\subset F_\lambda(u)$, et $\dim F_\lambda(u)=m_\lambda$. Il y a donc égalité si et seulement si $\dim E_\lambda(u)=m_\lambda$.`, T`$E_\lambda(u)\subset F_\lambda(u)$ et $\dim F_\lambda(u)=m_\lambda$. Donc $F_\lambda(u)=E_\lambda(u)$ si et seulement si $\dim E_\lambda(u)=m_\lambda$.`],
        [T`Quel critère reconnais-tu ?`, T`$\chi_u$ est scindé : $u$ est diagonalisable si et seulement si $\dim E_\lambda(u)=m_\lambda$ pour toute valeur propre (fiche 20.6).`, T`Comme $\chi_u$ est scindé, $u$ est diagonalisable si et seulement si $\dim E_\lambda(u)=m_\lambda$ pour toute valeur propre $\lambda$. On conclut.`]
      ] },
    { type: "methode", titre: "Réduire une matrice non diagonalisable",
      texte: T`On calcule $\chi_A$, puis chaque sous-espace caractéristique. Dans chacun, on choisit une base adaptée à la partie nilpotente : un vecteur $f$ qui n'est pas propre, et son image par $A-\lambda I_n$.`,
      exemple: T`$A=\begin{pmatrix}1&1&0\\-1&3&0\\-1&1&1\end{pmatrix}$, avec $\chi_A(X)=(X-2)^2(X-1)$.`,
      etapes: [
        [T`Pour $\lambda=2$`, T`$(A-2I_3)^2=\begin{pmatrix}0&0&0\\0&0&0\\1&-1&1\end{pmatrix}$ : le sous-espace caractéristique est le plan $x-y+z=0$. Le sous-espace propre n'est que la droite dirigée par $(1,1,0)$.`],
        ["Une base du plan", T`$f_2=(0,1,1)$ est dans le plan sans être propre, et $f_1=(A-2I_3)f_2=(1,1,0)$. Donc $Af_2=f_1+2f_2$.`],
        ["Conclure", T`$f_3=(0,0,1)$ est propre pour $1$. Dans la base $(f_1,f_2,f_3)$, la matrice est $\begin{pmatrix}2&1&0\\0&2&0\\0&0&1\end{pmatrix}$.`]
      ] },
    { type: "pieges", items: [
      ["Confondre avec le sous-espace propre", T`$E_\lambda$ est le noyau de $u-\lambda\,\mathrm{id}_E$, $F_\lambda$ celui de sa puissance $m$. Ils sont égaux seulement si la dimension propre est maximale.`],
      ["Oublier l'hypothèse « scindé »", T`Sans cette hypothèse, la somme des sous-espaces caractéristiques n'est pas $E$. Sur $\mathbb{C}$, elle est toujours vérifiée.`],
      ["Prendre deux vecteurs au hasard", T`Dans $F_\lambda$, une base quelconque ne donne pas une matrice triangulaire. On part d'un vecteur non propre, puis on prend son image par $u-\lambda\,\mathrm{id}_E$.`]
    ] }
  ],
  atoi: T`$\chi_u$ est scindé. Montre que $u=d+n$, avec $d$ diagonalisable, $n$ nilpotent, et $d\circ n=n\circ d$. Quelle valeur faut-il donner à $d$ sur chaque sous-espace caractéristique ?`
}
];
