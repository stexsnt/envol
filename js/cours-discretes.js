"use strict";
/* Fiches de cours du chapitre 25 (deuxième année) : variables aléatoires discrètes. Format décrit en tête de cours-suites.js.
   Toutes les filières. L'espérance, la variance et les fonctions génératrices sont au chapitre 30 : rien ici ne les emploie.
   Dénombrabilité et familles sommables : introduction minimale en PC et PSI, la notion de famille sommable est hors programme en PT.
   Hors programme partout : théorie des tribus, construction d'espaces probabilisés, modes de convergence. L'absence de mémoire, la limite
   d'une loi binomiale et la somme de deux lois de Poisson ne sont pas citées : résultats classiques, démontrés ici. */
const COURS_DISCRETES = [
/* ================================================================== 25.1 */
{
  id: "denombrable", num: "25.1", titre: "Ensembles dénombrables, sommes infinies", court: "Dénombrables", duree: 40,
  accroche: T`On peut numéroter tous les couples d'entiers, toutes les fractions, et même tous les textes que l'on pourra jamais écrire. Mais pas tous les réels. Cette frontière compte : une probabilité sait additionner une infinité de termes, à condition de pouvoir les numéroter.`,
  avant: [["Injection, surjection, bijection", "bijections"], ["Séries géométriques et télescopiques", "series-geometriques"], ["Séries à termes positifs", "termes-positifs"]],
  vignette: "diagonalefig",
  blocs: [
    { type: "def", titre: "Numéroter un ensemble infini", figure: "diagonalefig",
      texte: T`Un ensemble $E$ est <strong>dénombrable</strong> s'il est en bijection avec $\mathbb{N}$ : on peut écrire $E=\{x_0,x_1,x_2,\ldots\}$, sans oubli ni répétition. Il est <strong>au plus dénombrable</strong> s'il est fini ou dénombrable, c'est-à-dire en bijection avec une partie de $\mathbb{N}$.`,
      suite: T`Dans certains textes, « dénombrable » signifie « au plus dénombrable » : vérifie la convention de l'énoncé.` },
    { type: "thm", titre: "Les couples d'entiers", colle: T`$\mathbb{N}\times\mathbb{N}$ est dénombrable`,
      enonce: T`$\mathbb{N}\times\mathbb{N}$ est dénombrable : l'application $(p,q)\mapsto2^p(2q+1)-1$ est une bijection de $\mathbb{N}\times\mathbb{N}$ sur $\mathbb{N}$.`,
      demo: [
        [T`Soit $n\in\mathbb{N}$. Que peut-on dire de $n+1$ en divisant par $2$ autant de fois que possible ?`, T`$n+1\geqslant1$ : on obtient $n+1=2^pm$, avec $m$ impair.`, T`Soit $n\in\mathbb{N}$. L'entier $n+1$ est au moins égal à $1$. En le divisant par $2$ tant que c'est possible, on obtient $n+1=2^pm$, avec $m$ impair, donc $m=2q+1$ avec $q\in\mathbb{N}$ : tout entier $n$ est atteint.`],
        [T`Cette écriture est-elle unique ?`, T`Oui : si $2^p(2q+1)=2^{p'}(2q'+1)$ avec $p<p'$, alors $2q+1$ serait pair. Donc $p=p'$, puis $q=q'$.`, T`Supposons $2^p(2q+1)=2^{p'}(2q'+1)$. Si $p<p'$, alors $2q+1=2^{p'-p}(2q'+1)$ serait pair, ce qui est absurde. De même si $p>p'$. Donc $p=p'$, puis $q=q'$ : l'application est injective, et c'est une bijection.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Toute partie de $\mathbb{N}$ est au plus dénombrable. Si $E$ est au plus dénombrable et si $f:F\to E$ est injective, $F$ est au plus dénombrable.`,
      T`$\mathbb{Z}$ et $\mathbb{Q}$ sont dénombrables, ainsi que le produit d'un nombre <strong>fini</strong> d'ensembles dénombrables.`,
      T`La réunion d'une <strong>suite</strong> d'ensembles au plus dénombrables est au plus dénombrable.`,
      T`$\mathbb{R}$ et $\{0,1\}^{\mathbb{N}}$, l'ensemble des suites infinies de $0$ et de $1$, ne sont pas dénombrables.`
    ] },
    { type: "thm", fil: ["mp"], titre: "Les réels ne se numérotent pas", colle: T`$\mathbb{R}$ n'est pas dénombrable`,
      enonce: T`L'intervalle $[0\,;\,1[$ n'est pas dénombrable. Donc $\mathbb{R}$ ne l'est pas.`,
      note: T`C'est l'argument diagonal de Cantor. La démonstration n'est pas exigible.`,
      demo: [
        [T`Suppose que $[0\,;\,1[=\{x_0,x_1,\ldots\}$, et écris chaque $x_n$ en décimales. Comment fabriquer un réel différent de $x_0$ ?`, T`On change une décimale. Pour différer de tous les $x_n$, on change la décimale de rang $n+1$ de $x_n$.`, T`Par l'absurde, supposons $[0\,;\,1[=\{x_0,x_1,\ldots\}$. On écrit chaque $x_n$ avec son développement décimal propre, et on note $d_n$ sa décimale de rang $n+1$.`],
        [T`Comment éviter le piège de $0{,}999\ldots=1$ ?`, T`On n'emploie que les chiffres $4$ et $5$ : $e_n=5$ si $d_n\neq5$, et $e_n=4$ si $d_n=5$.`, T`On pose $e_n=5$ si $d_n\neq5$, et $e_n=4$ si $d_n=5$. Soit $y$ le réel de décimales $e_0,e_1,e_2,\ldots$ : il est dans $[0\,;\,1[$, et ce développement est propre, puisqu'il ne contient que des $4$ et des $5$.`],
        [T`Conclus.`, T`$y$ diffère de chaque $x_n$ par sa décimale de rang $n+1$, et pourtant $y\in[0\,;\,1[$ : contradiction.`, T`Pour tout $n$, $y$ et $x_n$ diffèrent par leur décimale de rang $n+1$. Comme le développement propre est unique, $y\neq x_n$. Mais $y\in[0\,;\,1[$ : contradiction.`]
      ] },
    { type: "prop", titre: "Additionner une famille de réels positifs", items: [
      T`Si $I$ est au plus dénombrable et si $u_i\geqslant0$, la somme $\sum_{i\in I}u_i$ a un sens dans $[0\,;\,+\infty]$ : elle ne dépend pas de l'ordre des termes.`,
      T`<strong>Par paquets.</strong> Si $I$ est la réunion disjointe des $I_j$, alors $\sum_{i\in I}u_i=\sum_{j}\Big(\sum_{i\in I_j}u_i\Big)$.`,
      T`<strong>Fubini.</strong> Pour une famille indexée par des couples, on peut sommer par lignes, par colonnes ou par diagonales : le résultat est le même.`,
      T`<strong>Produit.</strong> $\sum_{(p,q)}a_pb_q=\Big(\sum_pa_p\Big)\Big(\sum_qb_q\Big)$, si $a_p\geqslant0$ et $b_q\geqslant0$, quand ces deux sommes sont finies. (Tous ces résultats sont admis en PC, PSI et PT.)`
    ] },
    { type: "prop", fil: ["mp", "pc", "psi"], titre: "Avec des signes : familles sommables", items: [
      T`Une famille de complexes est <strong>sommable</strong> si $\sum_{i\in I}|u_i|<+\infty$. Alors $\sum_{i\in I}u_i$ a un sens, et les mêmes règles s'appliquent : linéarité, paquets, Fubini, produit.`,
      T`On vérifie donc <strong>d'abord</strong> avec les modules, puis on calcule.`
    ] },
    { type: "methode", titre: "Calculer une somme double",
      texte: T`Tous les termes sont positifs : on choisit librement l'ordre. On décrit l'ensemble des couples, puis on fixe l'indice qui donne le calcul le plus simple.`,
      exemple: T`Calculer la somme de $\frac{1}{3^j}$ sur tous les couples $(i,j)$ d'entiers naturels tels que $i\leqslant j$.`,
      etapes: [
        ["Fixer i", T`À $i$ fixé, $j$ décrit les entiers à partir de $i$ : $\sum_{j=i}^{+\infty}\frac{1}{3^j}=\frac{1}{3^i}\times\frac{1}{1-1/3}=\frac32\times\frac{1}{3^i}$.`],
        ["Sommer sur i", T`$\sum_{i=0}^{+\infty}\frac32\times\frac{1}{3^i}=\frac32\times\frac32=\frac94$.`],
        ["Lire l'autre ordre", T`À $j$ fixé, il y a $j+1$ valeurs de $i$. On vient donc de démontrer que $\sum_{j=0}^{+\infty}\frac{j+1}{3^j}=\frac94$.`]
      ] },
    { type: "pieges", items: [
      ["Croire qu'une partie est toujours plus petite", T`Les nombres pairs sont en bijection avec tous les entiers : $n\mapsto2n$. Pour un ensemble infini, « contenu dans » ne veut pas dire « moins nombreux ».`],
      ["Passer du fini à l'infini", T`Un produit de $10$ ensembles dénombrables est dénombrable. Un produit d'une infinité ne l'est plus : $\{0,1\}^{\mathbb{N}}$ ne l'est pas.`],
      ["Échanger deux sommes avec des signes", T`Sans les valeurs absolues, les deux ordres peuvent donner deux résultats différents.`]
    ] }
  ],
  atoi: T`On écrit avec un alphabet de $26$ lettres. L'ensemble de tous les mots de longueur finie est-il dénombrable ? Et l'ensemble des suites infinies de lettres ?`
},
/* ================================================================== 25.2 */
{
  id: "espace-probabilise", num: "25.2", titre: "Espaces probabilisés", court: "Espace probabilisé", duree: 40,
  accroche: T`On lance une pièce jusqu'au premier pile. Combien de lancers ? Aucun nombre n'est exclu : l'univers est infini. Il faut donc une probabilité capable d'additionner une infinité de termes. C'est le seul changement par rapport à la première année, et il suffit à tout le chapitre.`,
  avant: [["Univers, événements, probabilité", "univers"], ["Ensembles dénombrables, sommes infinies", "denombrable"], ["Convergence d'une série", "convergence-serie"]],
  vignette: "poidsfig",
  blocs: [
    { type: "def", titre: "Tribu, événements",
      texte: T`Une <strong>tribu</strong> sur $\Omega$ est un ensemble $\mathcal{A}$ de parties de $\Omega$ qui contient $\Omega$, le contraire $\overline{A}$ de chacun de ses éléments $A$, et la réunion de toute <strong>suite</strong> de ses éléments. Les éléments de $\mathcal{A}$ sont les <strong>événements</strong>.`,
      suite: T`On peut donc former des événements avec une infinité d'autres. $\bigcup_{n}A_n$ : « au moins un des $A_n$ se réalise ». $\bigcap_{n}A_n$ : « tous les $A_n$ se réalisent ». Le contraire de l'un s'obtient avec l'autre. Aucune autre propriété des tribus n'est à connaître.` },
    { type: "def", titre: "Probabilité", figure: "poidsfig",
      texte: T`Une <strong>probabilité</strong> sur $(\Omega,\mathcal{A})$ est une application $P:\mathcal{A}\to[0\,;\,1]$ telle que $P(\Omega)=1$ et, pour toute suite $(A_n)$ d'événements <strong>deux à deux incompatibles</strong>,`,
      formule: T`P\Big(\bigcup_{n=0}^{+\infty}A_n\Big)=\sum_{n=0}^{+\infty}P(A_n)`,
      suite: T`C'est la $\sigma$-additivité : la série converge, et sa somme est la probabilité de la réunion. $(\Omega,\mathcal{A},P)$ est un <strong>espace probabilisé</strong>.` },
    { type: "thm", titre: "Les règles de première année restent vraies", colle: T`$P(\varnothing)=0$ et l'additivité finie, à partir de la $\sigma$-additivité`,
      enonce: T`$P(\varnothing)=0$, et $P(A\cup B)=P(A)+P(B)$ si $A$ et $B$ sont incompatibles. Toutes les règles qui s'en déduisent restent valables : contraire, différence, réunion, croissance.`,
      demo: [
        [T`Applique la $\sigma$-additivité à une suite d'événements tous vides.`, T`Ils sont deux à deux incompatibles : la série de terme constant $P(\varnothing)$ converge. Son terme général tend vers $0$, donc $P(\varnothing)=0$.`, T`La suite dont tous les termes sont $\varnothing$ est formée d'événements deux à deux incompatibles. La série de terme constant $P(\varnothing)$ converge donc, ce qui impose $P(\varnothing)=0$.`],
        [T`Comment passer d'une suite à deux événements ?`, T`On complète avec $\varnothing$ : $A,B,\varnothing,\varnothing,\ldots$ La somme se réduit à $P(A)+P(B)$.`, T`Si $A$ et $B$ sont incompatibles, on applique la $\sigma$-additivité à la suite $A,B,\varnothing,\varnothing,\ldots$ : $P(A\cup B)=P(A)+P(B)+0+0+\cdots=P(A)+P(B)$.`]
      ] },
    { type: "thm", titre: "Il suffit de donner des poids", colle: "la construction d'une probabilité sur un ensemble au plus dénombrable",
      enonce: T`Soit $\Omega$ au plus dénombrable et $(p_\omega)$ une famille de réels <strong>positifs</strong> de somme $1$. Il existe une unique probabilité $P$ sur $\mathcal{P}(\Omega)$ telle que $P(\{\omega\})=p_\omega$ pour tout $\omega$. Elle est donnée par $P(A)=\sum_{\omega\in A}p_\omega$.`,
      demo: [
        [T`Unicité : si $P$ existe, que vaut $P(A)$ ?`, T`$A$ est la réunion des $\{\omega\}$, $\omega\in A$ : une suite, finie ou non, d'événements incompatibles. Donc $P(A)=\sum_{\omega\in A}p_\omega$.`, T`Si $P$ existe, toute partie $A$ est au plus dénombrable, et c'est la réunion des $\{\omega\}$, $\omega\in A$, deux à deux incompatibles. Par $\sigma$-additivité, $P(A)=\sum_{\omega\in A}p_\omega$ : $P$ est unique.`],
        [T`Existence : pose cette formule. Que faut-il vérifier ?`, T`$P(A)$ est entre $0$ et $1$, et $P(\Omega)=1$. Reste la $\sigma$-additivité.`, T`Réciproquement, on pose $P(A)=\sum_{\omega\in A}p_\omega$. Les $p_\omega$ sont positifs et de somme $1$, donc $0\leqslant P(A)\leqslant1$ et $P(\Omega)=1$.`],
        [T`Quel résultat donne la $\sigma$-additivité ?`, T`La sommation par paquets : les $A_n$ sont des paquets disjoints, qui recouvrent leur réunion.`, T`Si les $A_n$ sont deux à deux disjoints, ce sont des paquets qui recouvrent leur réunion $A$. La sommation par paquets, pour des réels positifs, donne $\sum_{\omega\in A}p_\omega=\sum_n\sum_{\omega\in A_n}p_\omega$, c'est-à-dire $P(A)=\sum_nP(A_n)$.`]
      ] },
    { type: "prop", titre: "Deux surprises de l'infini", items: [
      T`<strong>Pas d'équiprobabilité.</strong> Sur un ensemble dénombrable, tous les poids ne peuvent pas être égaux : une série de terme constant diverge, ou sa somme est nulle. « Choisir un entier au hasard » n'a de sens que si l'on précise la loi.`,
      T`<strong>Univers non dénombrable.</strong> Pour une infinité de lancers d'une pièce, $\Omega=\{0,1\}^{\mathbb{N}^*}$ n'est pas dénombrable, et chaque suite particulière a une probabilité nulle. On admet qu'il existe une probabilité qui convient ; on travaille avec des événements, sans décrire $\Omega$.`
    ] },
    { type: "methode", titre: "Une probabilité sur les entiers",
      texte: T`On vérifie que les poids sont positifs, on écrit que leur somme est $1$, puis on additionne ceux de l'événement étudié.`,
      exemple: T`Sur $\mathbb{N}^*$, on pose $P(\{n\})=\frac{c}{3^n}$. Trouver $c$, puis la probabilité d'obtenir un nombre pair.`,
      etapes: [
        ["Fixer la constante", T`$\sum_{n=1}^{+\infty}\frac{c}{3^n}=c\times\frac{1/3}{1-1/3}=\frac c2$. La somme doit être $1$ : $c=2$.`],
        ["Décrire l'événement", T`Les nombres pairs sont les $2k$, avec $k\geqslant1$.`],
        ["Additionner", T`$\sum_{k=1}^{+\infty}\frac{2}{3^{2k}}=2\sum_{k=1}^{+\infty}\frac{1}{9^k}=2\times\frac18=\frac14$. Un nombre impair est donc trois fois plus probable.`]
      ] },
    { type: "pieges", items: [
      ["Additionner des probabilités sans incompatibilité", T`La $\sigma$-additivité concerne des événements deux à deux incompatibles. Sinon, on n'a qu'une majoration (fiche 25.3).`],
      ["Réunir une infinité non dénombrable d'événements", T`Pour une infinité de lancers, $\Omega$ est la réunion de ses singletons, tous de probabilité $0$. Pourtant $P(\Omega)=1$ : on ne peut pas « additionner », car ils ne forment pas une suite.`],
      ["Confondre probabilité nulle et impossible", T`Obtenir toujours pile a une probabilité nulle, mais ce résultat appartient bien à l'univers.`]
    ] }
  ],
  atoi: T`Montre qu'aucune probabilité sur $\mathbb{N}$ ne donne le même poids à tous les entiers. Peut-on choisir des poids tous strictement positifs ?`
},
/* ================================================================== 25.3 */
{
  id: "limites-probas", num: "25.3", titre: "Limites de probabilités", court: "Limites", duree: 45,
  accroche: T`« On finira par obtenir un $6$. » Cette phrase parle d'une infinité de lancers. Pour lui donner une probabilité, on s'arrête au lancer $n$, on calcule, puis on fait tendre $n$ vers l'infini. Encore faut-il avoir le droit de le faire.`,
  avant: [["Espaces probabilisés", "espace-probabilise"], ["Événements indépendants", "independance"], ["Limite monotone, suites adjacentes", "monotones"]],
  vignette: "croissancefig",
  blocs: [
    { type: "def", titre: "Suites monotones d'événements", figure: "croissancefig",
      texte: T`Une suite $(A_n)$ d'événements est <strong>croissante</strong> si $A_n\subset A_{n+1}$ pour tout $n$ : si $A_n$ se réalise, tous les suivants aussi. Elle est <strong>décroissante</strong> si $A_{n+1}\subset A_n$ pour tout $n$.`,
      suite: T`Exemples avec une infinité de lancers : « au moins un $6$ pendant les $n$ premiers lancers » donne une suite croissante ; « aucun $6$ pendant les $n$ premiers lancers », une suite décroissante.` },
    { type: "thm", titre: "Continuité croissante", colle: "la continuité croissante",
      enonce: T`Si $(A_n)$ est une suite <strong>croissante</strong> d'événements, $P(A_n)\to P\Big(\bigcup_{n=0}^{+\infty}A_n\Big)$ quand $n\to+\infty$.`,
      demo: [
        [T`Comment fabriquer des événements incompatibles qui ont la même réunion ?`, T`On ne garde que ce qui est nouveau : $B_0=A_0$ et $B_n=A_n\setminus A_{n-1}$ pour $n\geqslant1$.`, T`On pose $B_0=A_0$ et, pour $n\geqslant1$, $B_n=A_n\setminus A_{n-1}$. Comme $(A_n)$ est croissante, les $B_n$ sont deux à deux incompatibles, $B_0\cup\cdots\cup B_n=A_n$, et la réunion de tous les $B_n$ est celle de tous les $A_n$.`],
        [T`Applique la $\sigma$-additivité.`, T`$P\Big(\bigcup_nA_n\Big)=\sum_{n=0}^{+\infty}P(B_n)$.`, T`Par $\sigma$-additivité, $P\Big(\bigcup_nA_n\Big)=\sum_{k=0}^{+\infty}P(B_k)$.`],
        [T`Que vaut la somme partielle de cette série ?`, T`$\sum_{k=0}^nP(B_k)=P(A_n)$ : la limite de $P(A_n)$ est la somme de la série.`, T`Or $\sum_{k=0}^nP(B_k)=P(B_0\cup\cdots\cup B_n)=P(A_n)$. La somme d'une série est la limite de ses sommes partielles, donc $P(A_n)\to P\Big(\bigcup_nA_n\Big)$.`]
      ] },
    { type: "thm", titre: "Continuité décroissante", colle: "la continuité décroissante, à partir de la continuité croissante",
      enonce: T`Si $(A_n)$ est une suite <strong>décroissante</strong> d'événements, $P(A_n)\to P\Big(\bigcap_{n=0}^{+\infty}A_n\Big)$ quand $n\to+\infty$.`,
      note: T`Pour une suite <strong>quelconque</strong> : $P(A_0\cup\cdots\cup A_n)\to P\Big(\bigcup_kA_k\Big)$ et $P(A_0\cap\cdots\cap A_n)\to P\Big(\bigcap_kA_k\Big)$.`,
      demo: [
        [T`Quelle suite croissante peut-on associer à $(A_n)$ ?`, T`Celle des contraires $\overline{A_n}$.`, T`Si $A_{n+1}\subset A_n$, alors $\overline{A_n}\subset\overline{A_{n+1}}$ : la suite des contraires est croissante.`],
        [T`Applique la continuité croissante, puis reviens au contraire.`, T`$1-P(A_n)\to P\Big(\bigcup_n\overline{A_n}\Big)=1-P\Big(\bigcap_nA_n\Big)$.`, T`Donc $P(\overline{A_n})\to P\Big(\bigcup_n\overline{A_n}\Big)$. Cette réunion est le contraire de $\bigcap_nA_n$ : $1-P(A_n)\to1-P\Big(\bigcap_nA_n\Big)$, d'où le résultat.`]
      ] },
    { type: "thm", titre: "Sous-additivité", colle: "la sous-additivité",
      enonce: T`Pour toute suite $(A_n)$ d'événements, $P\Big(\bigcup_{n=0}^{+\infty}A_n\Big)\leqslant\sum_{n=0}^{+\infty}P(A_n)$, où la somme peut valoir $+\infty$.`,
      demo: [
        [T`Commence par un nombre fini d'événements.`, T`$P(A\cup B)\leqslant P(A)+P(B)$, puis, par récurrence, $P(A_0\cup\cdots\cup A_n)\leqslant P(A_0)+\cdots+P(A_n)$.`, T`$P(A\cup B)=P(A)+P(B)-P(A\cap B)\leqslant P(A)+P(B)$. Par récurrence, $P(A_0\cup\cdots\cup A_n)\leqslant\sum_{k=0}^nP(A_k)$ pour tout $n$.`],
        [T`Passe à la limite.`, T`Le membre de gauche tend vers $P\Big(\bigcup_kA_k\Big)$ ; celui de droite, vers la somme de la série.`, T`Quand $n\to+\infty$, le membre de gauche tend vers $P\Big(\bigcup_kA_k\Big)$ d'après la continuité croissante, et celui de droite vers $\sum_{k=0}^{+\infty}P(A_k)$, finie ou non. L'inégalité passe à la limite.`]
      ] },
    { type: "def", titre: "Négligeable, presque sûr",
      texte: T`Un événement est <strong>négligeable</strong> si sa probabilité est $0$, et <strong>presque sûr</strong> si sa probabilité est $1$.`,
      suite: T`Par sous-additivité, la réunion d'une <strong>suite</strong> d'événements négligeables est négligeable. En passant au contraire, l'intersection d'une suite d'événements presque sûrs est presque sûre.` },
    { type: "methode", titre: "Montrer qu'un événement est presque sûr",
      texte: T`On étudie son contraire. On l'enferme dans une suite d'événements dont la probabilité tend vers $0$, souvent « rien ne s'est produit pendant les $n$ premiers essais ».`,
      exemple: T`On lance indéfiniment un dé. Montrer que l'on obtient presque sûrement au moins un $6$.`,
      etapes: [
        ["Nommer les événements", T`$C_n$ : « aucun $6$ pendant les $n$ premiers lancers ». La suite $(C_n)$ est décroissante, et $\bigcap_nC_n$ est l'événement « jamais de $6$ ».`],
        ["Calculer", T`Les lancers sont indépendants : $P(C_n)=\left(\frac56\right)^n\to0$.`],
        ["Conclure", T`Par continuité décroissante, « jamais de $6$ » a une probabilité nulle. Son contraire est presque sûr.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la monotonie", T`Soit $A_n$ : « le lancer $n$ d'une pièce équilibrée donne pile ». $P(A_n)=\frac12$ pour tout $n$, et pourtant $P\Big(\bigcup_nA_n\Big)=1$.`],
      ["Confondre presque sûr et certain", T`« Obtenir un jour un $6$ » est presque sûr. Aucun nombre de lancers, même énorme, ne le garantit.`],
      ["Employer une majoration inutile", T`Si $\sum P(A_n)\geqslant1$, la sous-additivité n'apprend rien.`]
    ] }
  ],
  atoi: T`On lance indéfiniment une pièce équilibrée. Montre que l'on obtient presque sûrement, un jour, $1\,000$ piles d'affilée. Regroupe les lancers par blocs de $1\,000$.`
},
/* ================================================================== 25.4 */
{
  id: "conditionner-infini", num: "25.4", titre: "Conditionner avec une infinité de cas", court: "Conditionner", duree: 40,
  accroche: T`Deux joueurs lancent un dé à tour de rôle ; le premier $6$ gagne. La partie peut durer aussi longtemps que l'on veut. Pour calculer les chances de chacun, on distingue une infinité de cas, ou on regarde seulement ce qui se passe au premier tour.`,
  avant: [["Probabilités conditionnelles", "conditionnelles"], ["Limites de probabilités", "limites-probas"], ["Séries géométriques et télescopiques", "series-geometriques"]],
  vignette: "totalesfig",
  blocs: [
    { type: "def", titre: "Système complet, quasi-complet", figure: "totalesfig",
      texte: T`Une suite $(A_n)$ d'événements deux à deux incompatibles est un <strong>système complet</strong> si leur réunion est $\Omega$. C'est un système <strong>quasi-complet</strong> si leur réunion est seulement presque sûre, c'est-à-dire si $\sum_nP(A_n)=1$.`,
      suite: T`Exemple : pour une infinité de lancers d'un dé, les événements $A_n$, « le premier $6$ arrive au lancer $n$ », forment un système quasi-complet. Il manque « jamais de $6$ », qui est négligeable.` },
    { type: "thm", titre: "Probabilités totales", colle: "la formule des probabilités totales pour un système quasi-complet",
      enonce: T`Si $(A_n)$ est un système quasi-complet, alors, pour tout événement $B$, $P(B)=\sum_{n}P(B\cap A_n)=\sum_{n}P(B\mid A_n)\,P(A_n)$.`,
      note: T`Comme en première année, on convient que $P(B\mid A_n)P(A_n)=0$ quand $P(A_n)=0$.`,
      demo: [
        [T`On note $C$ la réunion des $A_n$. Découpe $B$ avec $C$.`, T`$P(B)=P(B\cap C)+P(B\cap\overline{C})$, et $P(\overline{C})=0$.`, T`Soit $C$ la réunion des $A_n$ : $P(C)=1$. On a $P(B)=P(B\cap C)+P(B\cap\overline{C})$, et $0\leqslant P(B\cap\overline{C})\leqslant P(\overline{C})=0$. Donc $P(B)=P(B\cap C)$.`],
        [T`Découpe maintenant $B\cap C$.`, T`C'est la réunion des $B\cap A_n$, deux à deux incompatibles : on applique la $\sigma$-additivité.`, T`$B\cap C$ est la réunion des $B\cap A_n$, deux à deux incompatibles. Par $\sigma$-additivité, $P(B)=\sum_nP(B\cap A_n)$.`],
        [T`Fais apparaître les probabilités conditionnelles.`, T`$P(B\cap A_n)=P(B\mid A_n)P(A_n)$.`]
      ] },
    { type: "prop", titre: "Ce qui ne change pas", items: [
      T`Pour $P(B)>0$, $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$, et $P_B$ est encore une probabilité, $\sigma$-additive.`,
      T`<strong>Probabilités composées.</strong> On multiplie le long d'un chemin, comme dans un arbre.`,
      T`<strong>Bayes.</strong> Si $P(B)>0$, $P(A_k\mid B)=\frac{P(B\mid A_k)\,P(A_k)}{\sum_{n}P(B\mid A_n)\,P(A_n)}$.`
    ] },
    { type: "def", titre: "Une suite d'événements indépendants",
      texte: T`Les événements d'une suite $(A_n)$ sont <strong>indépendants</strong> si, pour toute partie <strong>finie</strong> non vide $I$ de $\mathbb{N}$, la probabilité de l'intersection des $A_i$, $i\in I$, est le produit des $P(A_i)$, $i\in I$.`,
      suite: T`On peut remplacer certains $A_n$ par leur contraire. Pour une infinité d'événements, on passe à la limite : $P\Big(\bigcap_{k}A_k\Big)$ est la limite de $P(A_0)P(A_1)\cdots P(A_n)$. L'indépendance deux à deux ne suffit toujours pas.` },
    { type: "methode", titre: "Regarder le premier tour",
      texte: T`Quand le jeu recommence à l'identique après un tour, on conditionne par le résultat de ce tour. On obtient une équation dont la probabilité cherchée est la solution.`,
      exemple: T`Alice et Bob lancent un dé à tour de rôle, Alice en premier. Le premier qui obtient un $6$ gagne. Quelle est la probabilité $a$ qu'Alice gagne ?`,
      etapes: [
        ["Le premier tour", T`Alice obtient un $6$ avec la probabilité $\frac16$ : elle gagne. Alice, puis Bob échouent avec la probabilité $\frac{25}{36}$ : tout recommence. Sinon, Bob a gagné.`],
        ["L'équation", T`$a=\frac16\times1+\frac{25}{36}\times a$.`],
        ["Conclure", T`$\frac{11}{36}a=\frac16$, donc $a=\frac{6}{11}$. Vérification avec une infinité de cas : $\sum_{n=0}^{+\infty}\left(\frac{25}{36}\right)^n\times\frac16=\frac16\times\frac{36}{11}=\frac{6}{11}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la partie qui ne finit pas", T`Alice gagne avec la probabilité $\frac{6}{11}$. Pour dire que Bob gagne avec la probabilité $\frac{5}{11}$, il faut savoir que la partie finit presque sûrement.`],
      [T`Conditionner par un événement négligeable`, T`$P(A\mid B)$ n'a de sens que si $P(B)>0$.`],
      ["Vérifier seulement que la réunion est tout", T`Un système complet demande aussi des événements deux à deux incompatibles. « Au moins $n$ piles », $n\in\mathbb{N}$, n'en est pas un.`]
    ] }
  ],
  atoi: T`On choisit un entier $N\geqslant1$ de sorte que $N=n$ ait la probabilité $\frac{1}{2^n}$, puis on lance $N$ fois une pièce équilibrée. Quelle est la probabilité de n'obtenir aucun pile ? Sachant que l'on n'a obtenu aucun pile, quelle est la probabilité que $N=1$ ?`
},
/* ================================================================== 25.5 */
{
  id: "loi-discrete", num: "25.5", titre: "Variables aléatoires discrètes", court: "Loi discrète", duree: 40,
  accroche: T`Une variable aléatoire peut maintenant prendre une infinité de valeurs. Sa loi devient une suite de nombres positifs de somme $1$. Souvent, le plus simple n'est pas de calculer $P(X=n)$, mais $P(X>n)$ : la probabilité d'attendre encore.`,
  avant: [["Variables aléatoires et lois usuelles", "lois"], ["Espaces probabilisés", "espace-probabilise"], ["Séries géométriques et télescopiques", "series-geometriques"]],
  vignette: "queueloifig",
  blocs: [
    { type: "def", titre: "Variable aléatoire discrète, loi", figure: "queueloifig",
      texte: T`Une <strong>variable aléatoire discrète</strong> est une application $X$, définie sur $\Omega$, dont l'ensemble des valeurs $X(\Omega)$ est au plus dénombrable, et telle que chaque $(X=x)$ soit un événement. Sa <strong>loi</strong> est la donnée des $P(X=x)$, pour $x\in X(\Omega)$ : ils sont positifs et de somme $1$.`,
      suite: T`Réciproquement, on admet que toute famille de réels positifs de somme $1$, indexée par un ensemble au plus dénombrable, est la loi d'une variable aléatoire. $X\sim Y$ signifie que $X$ et $Y$ ont la même loi.` },
    { type: "thm", titre: "La loi donne toutes les probabilités", colle: T`$P(X\in A)=\sum_{x\in A}P(X=x)$`,
      enonce: T`Les événements $(X=x)$, $x\in X(\Omega)$, forment un système complet. Pour toute partie $A$ de $X(\Omega)$, $P(X\in A)=\sum_{x\in A}P(X=x)$.`,
      demo: [
        [T`Pourquoi est-ce un système complet ?`, T`Chaque $\omega$ a une image par $X$, et une seule. Et $X(\Omega)$ est au plus dénombrable.`, T`Chaque $\omega\in\Omega$ a une image, et une seule : les $(X=x)$ sont deux à deux incompatibles et recouvrent $\Omega$. Ils sont en nombre au plus dénombrable, puisque $X(\Omega)$ l'est.`],
        [T`Découpe $(X\in A)$.`, T`C'est la réunion des $(X=x)$, $x\in A$ : la $\sigma$-additivité conclut.`, T`$(X\in A)$ est la réunion des $(X=x)$, $x\in A$, deux à deux incompatibles et en nombre au plus dénombrable. Par $\sigma$-additivité, $P(X\in A)=\sum_{x\in A}P(X=x)$.`]
      ] },
    { type: "thm", titre: "Passer par la queue", colle: T`le calcul de $P(X=n)$ à partir des $P(X>n)$, et la limite de $P(X>n)$`,
      enonce: T`Soit $X$ à valeurs dans $\mathbb{N}$. Pour tout $n\geqslant1$, $P(X=n)=P(X>n-1)-P(X>n)$. De plus, $P(X>n)\to0$ quand $n\to+\infty$.`,
      demo: [
        [T`Découpe l'événement $(X>n-1)$.`, T`$X$ est à valeurs entières : $X>n-1$ signifie $X=n$ ou $X>n$, et ces cas s'excluent.`, T`Comme $X$ est à valeurs entières, $(X>n-1)$ est la réunion de $(X=n)$ et de $(X>n)$, incompatibles. Donc $P(X>n-1)=P(X=n)+P(X>n)$.`],
        [T`La suite d'événements $(X>n)$ est-elle monotone ? Quelle est leur intersection ?`, T`Elle est décroissante, d'intersection vide : aucun entier ne dépasse tous les autres.`, T`Les événements $(X>n)$ forment une suite décroissante, dont l'intersection est vide : $X(\omega)$ est un entier, qui ne dépasse pas tous les autres. Par continuité décroissante, $P(X>n)\to P(\varnothing)=0$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Loi de $f(X)$.</strong> $P\big(f(X)=y\big)=\sum_{f(x)=y}P(X=x)$ : on regroupe les valeurs de même image. Si $X\sim Y$, alors $f(X)\sim f(Y)$.`,
      T`<strong>Loi conditionnelle.</strong> Si $P(B)>0$, les $P(X=x\mid B)$ forment encore une loi.`,
      T`<strong>Temps d'attente.</strong> Un temps d'attente peut être infini. On montre que c'est négligeable en vérifiant que $P(X>n)\to0$, ou que la somme des $P(X=n)$ est $1$.`
    ] },
    { type: "methode", titre: "La loi d'un temps d'attente",
      texte: T`On cherche ce que signifie « attendre plus de $n$ essais », on calcule $P(X>n)$ avec les probabilités composées, puis on soustrait.`,
      exemple: T`Une urne contient une boule blanche et une noire. On tire une boule. Si elle est noire, on la remet avec une noire de plus, et on recommence. $X$ est le rang de la première blanche. Trouver sa loi.`,
      etapes: [
        ["Traduire l'attente", T`$X>n$ signifie que les $n$ premiers tirages ont donné une noire. Au tirage $k$, après $k-1$ noires, l'urne contient $k$ noires et une blanche.`],
        ["Multiplier", T`$P(X>n)=\frac12\times\frac23\times\cdots\times\frac{n}{n+1}=\frac{1}{n+1}$. Cette probabilité tend vers $0$ : la blanche sort presque sûrement.`],
        ["Soustraire", T`Pour $n\geqslant1$, $P(X=n)=\frac1n-\frac{1}{n+1}=\frac{1}{n(n+1)}$.`]
      ] },
    { type: "pieges", items: [
      ["Donner une formule sans les valeurs", T`« $P(X=n)=\frac{1}{2^n}$ » ne suffit pas : pour $n\geqslant1$, c'est une loi ; pour $n\geqslant0$, la somme est $2$.`],
      [T`Confondre $P(X>n)$ et $P(X\geqslant n)$`, T`Pour des entiers, $P(X\geqslant n)=P(X>n-1)$. Un décalage d'une unité suffit à fausser toute la loi.`],
      ["Oublier que l'attente peut être infinie", T`Si l'urne reçoit de plus en plus de noires à chaque tour, il se peut que la blanche ne sorte jamais, avec une probabilité strictement positive.`]
    ] }
  ],
  atoi: T`Existe-t-il une variable $X$ à valeurs dans $\mathbb{N}^*$ telle que $P(X\geqslant n)=\frac{1}{n^2}$ pour tout $n\geqslant1$ ? Si oui, donne sa loi, puis calcule $P(X\geqslant2n\mid X\geqslant n)$.`
},
/* ================================================================== 25.6 */
{
  id: "loi-geometrique", num: "25.6", titre: "La loi géométrique", court: "Loi géométrique", duree: 40,
  accroche: T`Tu attends un $6$ depuis vingt lancers. Il va bien finir par sortir, tu le sens. Le dé, lui, ne sent rien : il n'a pas de mémoire. La loi géométrique est la seule loi d'attente qui oublie le passé.`,
  avant: [["Variables aléatoires discrètes", "loi-discrete"], ["Limites de probabilités", "limites-probas"], ["Séries géométriques et télescopiques", "series-geometriques"]],
  vignette: "geometriquefig",
  blocs: [
    { type: "def", titre: "Loi géométrique", figure: "geometriquefig",
      texte: T`Soit $p\in{]}0\,;\,1[$. $X$ suit la <strong>loi géométrique</strong> de paramètre $p$, notée $\mathcal{G}(p)$, si $X$ est à valeurs dans $\mathbb{N}^*$ et si, pour tout $k\geqslant1$,`,
      formule: T`P(X=k)=p\,(1-p)^{k-1}`,
      suite: T`C'est bien une loi : les termes sont positifs, et leur somme est $p\times\frac{1}{1-(1-p)}=1$.` },
    { type: "thm", titre: "Rang du premier succès", colle: "la loi du rang du premier succès dans une suite d'épreuves indépendantes",
      enonce: T`On répète indéfiniment, de façon indépendante, une épreuve qui réussit avec la probabilité $p\in{]}0\,;\,1[$. Le rang $X$ du premier succès est presque sûrement fini, et $X\sim\mathcal{G}(p)$.`,
      demo: [
        [T`On note $S_n$ : « l'épreuve $n$ réussit ». Écris $(X=k)$ avec les $S_n$.`, T`$k-1$ échecs, puis un succès : $\overline{S_1}\cap\cdots\cap\overline{S_{k-1}}\cap S_k$.`, T`Soit $S_n$ l'événement « l'épreuve $n$ réussit ». Pour $k\geqslant1$, $(X=k)=\overline{S_1}\cap\cdots\cap\overline{S_{k-1}}\cap S_k$.`],
        [T`Calcule sa probabilité.`, T`Par indépendance, $(1-p)^{k-1}p$.`, T`Les $S_n$ sont indépendants, donc $P(X=k)=(1-p)^{k-1}p$.`],
        [T`Et si aucun succès n'arrive ?`, T`Cet événement est contenu dans « $n$ échecs pour commencer », de probabilité $(1-p)^n\to0$ : il est négligeable.`, T`L'événement « jamais de succès » est contenu, pour tout $n$, dans « les $n$ premières épreuves échouent », de probabilité $(1-p)^n$. Comme $(1-p)^n\to0$, il est négligeable : $X$ est presque sûrement fini, et $X\sim\mathcal{G}(p)$.`]
      ] },
    { type: "thm", titre: "Attendre plus de k essais", colle: T`$P(X>k)=(1-p)^k$ et l'absence de mémoire de la loi géométrique`,
      enonce: T`Si $X\sim\mathcal{G}(p)$, alors $P(X>k)=(1-p)^k$ pour tout $k\in\mathbb{N}$. En conséquence, $P(X>n+k\mid X>n)=P(X>k)$ : la loi géométrique est <strong>sans mémoire</strong>.`,
      note: T`C'est la seule : une loi sur $\mathbb{N}^*$, sans mémoire et avec $0<P(X>1)<1$, est géométrique (exercice à rédiger). Les programmes ne citent que la valeur de $P(X>k)$.`,
      demo: [
        [T`Calcule $P(X>k)$ avec une série géométrique.`, T`$\sum_{j=k+1}^{+\infty}p(1-p)^{j-1}=p\times\frac{(1-p)^k}{1-(1-p)}=(1-p)^k$.`, T`$P(X>k)=\sum_{j=k+1}^{+\infty}p(1-p)^{j-1}=p\times\frac{(1-p)^k}{p}=(1-p)^k$.`],
        [T`Que devient $(X>n+k)\cap(X>n)$ ?`, T`C'est $(X>n+k)$ : la probabilité conditionnelle est $\frac{(1-p)^{n+k}}{(1-p)^n}=(1-p)^k$.`, T`Comme $(X>n+k)\subset(X>n)$, $P(X>n+k\mid X>n)=\frac{P(X>n+k)}{P(X>n)}=\frac{(1-p)^{n+k}}{(1-p)^n}=(1-p)^k=P(X>k)$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>La valeur la plus probable est $1$</strong>, quel que soit $p$ : les $P(X=k)$ décroissent.`,
      T`$P(X\leqslant k)=1-(1-p)^k$ : au moins un succès en $k$ essais.`,
      T`<strong>Nombre d'échecs.</strong> $Y=X-1$ compte les échecs avant le premier succès : $P(Y=k)=p(1-p)^k$, pour $k\geqslant0$. Certains logiciels appellent cette loi « géométrique ».`
    ] },
    { type: "methode", titre: "Combien d'essais prévoir ?",
      texte: T`On reconnaît une loi géométrique, on écrit la condition avec $P(X>k)=(1-p)^k$, puis on prend le logarithme. $\ln(1-p)$ est négatif : l'inégalité change de sens.`,
      exemple: T`Une boîte de céréales sur cinq contient un jouet. Combien de boîtes faut-il ouvrir pour trouver un jouet avec une probabilité d'au moins $0{,}95$ ?`,
      etapes: [
        ["Reconnaître la loi", T`Les boîtes sont indépendantes. Le rang $X$ du premier jouet suit la loi $\mathcal{G}\left(\frac15\right)$.`],
        ["Écrire la condition", T`$P(X\leqslant k)\geqslant0{,}95$ équivaut à $\left(\frac45\right)^k\leqslant0{,}05$.`],
        ["Résoudre", T`$k\geqslant\frac{\ln0{,}05}{\ln0{,}8}\approx13{,}4$. Il faut $14$ boîtes.`]
      ] },
    { type: "pieges", items: [
      ["Croire qu'un retard se rattrape", T`Après vingt échecs, la probabilité de réussir au prochain essai est toujours $p$.`],
      ["Confondre avec la loi binomiale", T`Binomiale : le nombre d'essais est fixé, on compte les succès. Géométrique : on fixe un succès, on compte les essais.`],
      [T`Se tromper d'exposant`, T`Pour $X=k$, il y a $k-1$ échecs. Vérifie avec $k=1$ : $P(X=1)=p$.`]
    ] }
  ],
  atoi: T`Soit $X\sim\mathcal{G}(p)$. Calcule la probabilité que $X$ soit pair. Pourquoi est-elle toujours inférieure à $\frac12$ ?`
},
/* ================================================================== 25.7 */
{
  id: "loi-poisson", num: "25.7", titre: "La loi de Poisson", court: "Loi de Poisson", duree: 40,
  accroche: T`Des fautes de frappe dans un livre, des appels dans une minute, des étoiles filantes dans une heure : beaucoup d'occasions, une chance minuscule à chaque fois. Le nombre d'événements suit alors toujours la même loi, et un seul nombre suffit à la décrire.`,
  avant: [["Variables aléatoires discrètes", "loi-discrete"], ["Variables aléatoires et lois usuelles", "lois"], ["La série exponentielle", "serie-exponentielle"]],
  vignette: "poissonfig",
  blocs: [
    { type: "def", titre: "Loi de Poisson", figure: "poissonfig",
      texte: T`Soit $\lambda>0$. $X$ suit la <strong>loi de Poisson</strong> de paramètre $\lambda$, notée $\mathcal{P}(\lambda)$, si $X$ est à valeurs dans $\mathbb{N}$ et si, pour tout $k\geqslant0$,`,
      formule: T`P(X=k)=e^{-\lambda}\,\frac{\lambda^k}{k!}`,
      suite: T`C'est bien une loi : les termes sont positifs, et $\sum_{k=0}^{+\infty}\frac{\lambda^k}{k!}=e^\lambda$. Le paramètre $\lambda$ s'interprète comme le nombre moyen d'événements ; on le démontrera au chapitre 30.` },
    { type: "thm", titre: "La loi des événements rares", colle: T`la limite de la loi $\mathcal{B}(n,p_n)$ quand $np_n\to\lambda$`,
      enonce: T`Soit $\lambda>0$ et $(p_n)$ une suite de $]0\,;\,1[$ telle que $np_n\to\lambda$. Si $X_n\sim\mathcal{B}(n,p_n)$, alors, pour tout $k$ fixé, $P(X_n=k)\to e^{-\lambda}\frac{\lambda^k}{k!}$ quand $n\to+\infty$.`,
      note: T`Beaucoup d'essais, une petite probabilité de succès : on remplace $\mathcal{B}(n,p)$ par $\mathcal{P}(np)$. Les programmes demandent cette interprétation ; le théorème, classique, l'explique.`,
      demo: [
        [T`Écris $P(X_n=k)$ en séparant trois facteurs.`, T`$\binom nkp_n^k$, $(1-p_n)^n$ et $(1-p_n)^{-k}$.`, T`Soit $k$ fixé. Pour $n\geqslant k$, $P(X_n=k)=\binom nkp_n^k\times(1-p_n)^n\times(1-p_n)^{-k}$.`],
        [T`Limite du premier facteur ?`, T`$\binom nk\sim\frac{n^k}{k!}$, donc $\binom nkp_n^k\sim\frac{(np_n)^k}{k!}\to\frac{\lambda^k}{k!}$.`, T`$\binom nk$ est le quotient de $n(n-1)\cdots(n-k+1)$ par $k!$. Comme $k$ est fixé, $\binom nk\sim\frac{n^k}{k!}$. Donc $\binom nkp_n^k\sim\frac{(np_n)^k}{k!}\to\frac{\lambda^k}{k!}$.`],
        [T`Et les deux autres ?`, T`$p_n\to0$, donc $n\ln(1-p_n)\sim-np_n\to-\lambda$ : $(1-p_n)^n\to e^{-\lambda}$. Et $(1-p_n)^{-k}\to1$.`, T`Comme $np_n\to\lambda$, $p_n\to0$. Donc $n\ln(1-p_n)\sim-np_n\to-\lambda$, et $(1-p_n)^n\to e^{-\lambda}$. Enfin, $(1-p_n)^{-k}\to1$, puisque $k$ est fixé. Le produit tend vers $e^{-\lambda}\frac{\lambda^k}{k!}$.`]
      ] },
    { type: "thm", titre: "La valeur la plus probable", colle: T`le sens de variation des $P(X=k)$ quand $X\sim\mathcal{P}(\lambda)$`,
      enonce: T`Si $X\sim\mathcal{P}(\lambda)$, $\frac{P(X=k+1)}{P(X=k)}=\frac{\lambda}{k+1}$. Les $P(X=k)$ augmentent tant que $k+1<\lambda$, puis diminuent. Si $\lambda$ n'est pas entier, la valeur la plus probable est la partie entière de $\lambda$.`,
      demo: [
        [T`Calcule le quotient.`, T`$\frac{\lambda^{k+1}}{(k+1)!}\times\frac{k!}{\lambda^k}=\frac{\lambda}{k+1}$.`, T`$\frac{P(X=k+1)}{P(X=k)}=\frac{\lambda^{k+1}}{(k+1)!}\times\frac{k!}{\lambda^k}=\frac{\lambda}{k+1}$.`],
        [T`Compare-le à $1$. On note $m$ la partie entière de $\lambda$, non entier.`, T`Il est supérieur à $1$ si et seulement si $k+1<\lambda$, c'est-à-dire $k+1\leqslant m$. Les probabilités augmentent jusqu'à $k=m$, puis diminuent.`, T`Soit $m$ la partie entière de $\lambda$, supposé non entier. Le quotient est strictement supérieur à $1$ si $k+1\leqslant m$, et strictement inférieur à $1$ si $k+1\geqslant m+1$. Les probabilités augmentent donc jusqu'à $k=m$, puis diminuent.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$P(X=0)=e^{-\lambda}$, et $P(X\geqslant1)=1-e^{-\lambda}$. Pour $\lambda=1$, un événement en moyenne, la probabilité d'en voir au moins un est $1-\frac1e\approx0{,}63$.`,
      T`Si $\lambda$ est un entier, les deux valeurs $\lambda-1$ et $\lambda$ sont les plus probables, à égalité.`,
      T`Les grandes valeurs sont très rares : la factorielle l'emporte sur toute puissance de $\lambda$.`
    ] },
    { type: "methode", titre: "Remplacer une loi binomiale",
      texte: T`On vérifie que $n$ est grand et $p$ petit, on pose $\lambda=np$, puis on calcule avec la loi de Poisson.`,
      exemple: T`Une page contient $2\,000$ caractères. Chacun est faux avec la probabilité $\frac{1}{1\,000}$, indépendamment des autres. Estimer la probabilité d'avoir au moins trois fautes.`,
      etapes: [
        ["Loi exacte", T`Le nombre $X$ de fautes suit la loi $\mathcal{B}\left(2\,000,\frac{1}{1\,000}\right)$.`],
        ["Loi approchée", T`$n$ est grand, $p$ est petit et $np=2$ : on remplace par $\mathcal{P}(2)$.`],
        ["Calculer", T`$P(X\geqslant3)\approx1-e^{-2}\Big(1+2+\frac{2^2}{2}\Big)=1-5e^{-2}\approx0{,}323$. La valeur exacte est aussi $0{,}323$, à $10^{-3}$ près.`]
      ] },
    { type: "pieges", items: [
      [T`Prendre $\lambda$ pour une probabilité`, T`$\lambda$ peut dépasser $1$ : c'est un nombre moyen d'événements.`],
      [T`Oublier $k=0$`, T`Une loi de Poisson commence à $0$, une loi géométrique à $1$.`],
      ["Remplacer sans vérifier", T`Pour $\mathcal{B}\left(10,\frac12\right)$, la loi $\mathcal{P}(5)$ est une mauvaise approximation : $p$ n'est pas petit.`]
    ] }
  ],
  atoi: T`Soit $X\sim\mathcal{P}(\lambda)$. Calcule la probabilité que $X$ soit pair. Tu pourras développer $e^\lambda$ et $e^{-\lambda}$ en séries. Compare-la à $\frac12$.`
},
/* ================================================================== 25.8 */
{
  id: "couples-infinis", num: "25.8", titre: "Couples et sommes de variables", court: "Couples, sommes", duree: 40,
  accroche: T`Le tableau de la loi conjointe a maintenant une infinité de lignes et de colonnes. On ne peut plus l'écrire, mais on peut encore le parcourir : par lignes pour une loi marginale, par diagonales pour une somme.`,
  avant: [["Couples de variables aléatoires", "couples"], ["Variables aléatoires discrètes", "loi-discrete"], ["Ensembles dénombrables, sommes infinies", "denombrable"]],
  vignette: "conjointefig",
  blocs: [
    { type: "def", titre: "Loi conjointe, marginales, conditionnelles", figure: "conjointefig",
      texte: T`Soit $X$ et $Y$ deux variables discrètes sur le même espace probabilisé. $(X,Y)$ est une variable discrète. La <strong>loi conjointe</strong> est la donnée des $P(X=x,Y=y)$. Les lois de $X$ et de $Y$ sont les <strong>lois marginales</strong>.`,
      suite: T`Si $P(X=x)>0$, la <strong>loi conditionnelle</strong> de $Y$ sachant $(X=x)$ est donnée par $P(Y=y\mid X=x)=\frac{P(X=x,Y=y)}{P(X=x)}$. On définit de même la loi d'un $n$-uplet $(X_1,\ldots,X_n)$.` },
    { type: "thm", titre: "Retrouver une loi marginale", colle: "les lois marginales à partir de la loi conjointe, pour des variables discrètes",
      enonce: T`Pour tout $x\in X(\Omega)$, $P(X=x)$ est la somme des $P(X=x,Y=y)$, pour $y\in Y(\Omega)$. Si l'on connaît plutôt les lois conditionnelles, c'est la somme des $P(X=x\mid Y=y)\,P(Y=y)$.`,
      demo: [
        [T`Quel système complet utiliser ?`, T`Celui des $(Y=y)$, $y\in Y(\Omega)$, qui est au plus dénombrable.`, T`Les événements $(Y=y)$, $y\in Y(\Omega)$, forment un système complet, fini ou dénombrable.`],
        [T`Applique la formule des probabilités totales à $(X=x)$.`, T`$P(X=x)=\sum_yP\big((X=x)\cap(Y=y)\big)$. La seconde formule s'obtient en écrivant chaque terme avec une probabilité conditionnelle.`]
      ] },
    { type: "thm", titre: "Loi d'une somme", colle: T`la loi de $X+Y$ pour deux variables à valeurs dans $\mathbb{N}$`,
      enonce: T`Si $X$ et $Y$ sont à valeurs dans $\mathbb{N}$, alors, pour tout $n\in\mathbb{N}$, $P(X+Y=n)=\sum_{k=0}^{n}P(X=k,Y=n-k)$.`,
      demo: [
        [T`Découpe l'événement $(X+Y=n)$ selon la valeur de $X$.`, T`Si $X=k$, alors $Y=n-k$. Comme $Y\geqslant0$, on a $k\leqslant n$.`, T`Soit $n\in\mathbb{N}$. Si $X+Y=n$ et $X=k$, alors $Y=n-k$, et $0\leqslant k\leqslant n$ puisque $X$ et $Y$ sont positives.`],
        [T`Conclus.`, T`$(X+Y=n)$ est la réunion des $(X=k)\cap(Y=n-k)$, $0\leqslant k\leqslant n$, deux à deux incompatibles : on additionne.`, T`$(X+Y=n)$ est donc la réunion des $n+1$ événements $(X=k)\cap(Y=n-k)$, $0\leqslant k\leqslant n$, deux à deux incompatibles. On additionne leurs probabilités.`]
      ] },
    { type: "prop", titre: "Parcourir le tableau", items: [
      T`$P(X=Y)$ est la somme des $P(X=k,Y=k)$ : la diagonale principale.`,
      T`$P(X<Y)$ : la somme des cases où $i<j$. On fixe $i$, et $j$ décrit les entiers à partir de $i+1$.`,
      T`Tout est positif : on somme dans l'ordre le plus commode.`
    ] },
    { type: "methode", titre: "Un nombre aléatoire d'essais",
      texte: T`On connaît la loi de $N$, et la loi de $X$ sachant $N=n$. On écrit les probabilités totales, on fait attention aux valeurs possibles, puis on reconnaît une série.`,
      exemple: T`Une tortue pond $N$ œufs, avec $N\sim\mathcal{P}(\lambda)$. Chaque œuf éclot avec la probabilité $p\in{]}0\,;\,1[$, indépendamment des autres. Quelle est la loi du nombre $X$ de naissances ?`,
      etapes: [
        ["Loi conditionnelle", T`Sachant $N=n$, $X\sim\mathcal{B}(n,p)$. En particulier, $P(X=k\mid N=n)=0$ si $n<k$.`],
        ["Probabilités totales", T`$P(X=k)=\sum_{n=k}^{+\infty}\binom nkp^k(1-p)^{n-k}e^{-\lambda}\frac{\lambda^n}{n!}$. Or $\binom nk\frac{1}{n!}=\frac{1}{k!\,(n-k)!}$.`],
        ["Reconnaître une série", T`$P(X=k)=e^{-\lambda}\frac{(\lambda p)^k}{k!}\sum_{m=0}^{+\infty}\frac{(\lambda(1-p))^m}{m!}$. La somme vaut $e^{\lambda(1-p)}$, donc $P(X=k)=e^{-\lambda p}\frac{(\lambda p)^k}{k!}$.`],
        ["Conclure", T`$X\sim\mathcal{P}(\lambda p)$. Trier au hasard les événements d'une loi de Poisson donne encore une loi de Poisson.`]
      ] },
    { type: "pieges", items: [
      ["Se tromper de bornes", T`Pour $k$ naissances, il faut au moins $k$ œufs : la somme commence à $n=k$.`],
      ["Oublier que la somme est finie", T`Dans $P(X+Y=n)$, $k$ s'arrête à $n$. Pour des variables à valeurs dans $\mathbb{N}^*$, il va de $1$ à $n-1$.`],
      ["Confondre loi conditionnelle et loi conjointe", T`On passe de l'une à l'autre en multipliant ou en divisant par une probabilité marginale.`]
    ] }
  ],
  atoi: T`Soit $p\in{]}0\,;\,1[$ et $q=1-p$. On suppose que $P(X=i,Y=j)=p^2q^j$ si $0\leqslant i\leqslant j$, et $0$ sinon. Vérifie que c'est une loi. Trouve les lois marginales, puis la loi de $X$ sachant $(Y=j)$.`
},
/* ================================================================== 25.9 */
{
  id: "suites-independantes", num: "25.9", titre: "Variables indépendantes, suites infinies", court: "Indépendance", duree: 45,
  accroche: T`Une pièce lancée sans fin : une suite de variables indépendantes, toutes de même loi. De ce modèle si simple sortent des lois d'attente, des sommes, des records. C'est le point de départ de presque tous les problèmes de probabilités de deuxième année.`,
  avant: [["Variables aléatoires indépendantes", "variables-independantes"], ["Couples et sommes de variables", "couples-infinis"], ["La loi géométrique", "loi-geometrique"]],
  vignette: "attentefig",
  blocs: [
    { type: "def", titre: "Variables indépendantes, suite i.i.d.", figure: "attentefig",
      texte: T`$X$ et $Y$ sont <strong>indépendantes</strong> si, pour toutes parties $A$ et $B$, $P(X\in A,Y\in B)=P(X\in A)\,P(Y\in B)$. Les variables d'une <strong>suite</strong> $(X_n)$ sont indépendantes si, pour tout $n$, $P(X_1\in A_1,\ldots,X_n\in A_n)=P(X_1\in A_1)\cdots P(X_n\in A_n)$.`,
      suite: T`Une suite de variables indépendantes et de même loi est dite <strong>i.i.d.</strong> On admet qu'il en existe pour toute loi discrète. Le jeu de pile ou face infini est une suite i.i.d. de loi $\mathcal{B}(p)$.` },
    { type: "thm", titre: "Il suffit de vérifier les valeurs", colle: "la caractérisation de l'indépendance de deux variables discrètes par la loi conjointe",
      enonce: T`$X$ et $Y$ sont indépendantes si et seulement si $P(X=x,Y=y)=P(X=x)\,P(Y=y)$ pour tous $x$ et $y$.`,
      demo: [
        [T`Quel sens est immédiat ?`, T`Le sens direct, avec $A=\{x\}$ et $B=\{y\}$.`, T`Si $X$ et $Y$ sont indépendantes, on obtient l'égalité avec $A=\{x\}$ et $B=\{y\}$.`],
        [T`Réciproquement, écris $P(X\in A,Y\in B)$ comme une somme sur des couples.`, T`$\sum_{(x,y)\in A\times B}P(X=x)P(Y=y)$ : tout est positif.`, T`Réciproquement, soit $A$ et $B$ deux parties. $P(X\in A,Y\in B)=\sum_{(x,y)\in A\times B}P(X=x,Y=y)=\sum_{(x,y)\in A\times B}P(X=x)P(Y=y)$.`],
        [T`Factorise.`, T`C'est le produit de deux sommes de réels positifs : $P(X\in A)\,P(Y\in B)$.`, T`Les termes sont positifs : cette somme est le produit $\Big(\sum_{x\in A}P(X=x)\Big)\Big(\sum_{y\in B}P(Y=y)\Big)=P(X\in A)\,P(Y\in B)$.`]
      ] },
    { type: "thm", titre: "Somme de deux lois de Poisson", colle: "la loi de la somme de deux variables de Poisson indépendantes",
      enonce: T`Si $X\sim\mathcal{P}(\lambda)$ et $Y\sim\mathcal{P}(\mu)$ sont <strong>indépendantes</strong>, alors $X+Y\sim\mathcal{P}(\lambda+\mu)$.`,
      demo: [
        [T`Écris $P(X+Y=n)$.`, T`$\sum_{k=0}^nP(X=k)P(Y=n-k)=\sum_{k=0}^ne^{-\lambda}\frac{\lambda^k}{k!}e^{-\mu}\frac{\mu^{n-k}}{(n-k)!}$.`, T`Soit $n\in\mathbb{N}$. Par indépendance, $P(X+Y=n)=\sum_{k=0}^nP(X=k)P(Y=n-k)=e^{-(\lambda+\mu)}\sum_{k=0}^n\frac{\lambda^k\mu^{n-k}}{k!\,(n-k)!}$.`],
        [T`Fais apparaître un coefficient binomial.`, T`$\frac{1}{k!\,(n-k)!}=\frac{1}{n!}\binom nk$ : la formule du binôme donne $\frac{(\lambda+\mu)^n}{n!}$.`, T`Or $\frac{1}{k!\,(n-k)!}=\frac{1}{n!}\binom nk$. D'après la formule du binôme, la somme vaut $\frac{(\lambda+\mu)^n}{n!}$, et $P(X+Y=n)=e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^n}{n!}$.`]
      ] },
    { type: "prop", titre: "Construire de nouvelles variables indépendantes", items: [
      T`Si $X$ et $Y$ sont indépendantes, $f(X)$ et $g(Y)$ le sont aussi.`,
      T`<strong>Lemme des coalitions.</strong> Si $X_1,\ldots,X_n$ sont indépendantes, $f(X_1,\ldots,X_m)$ et $g(X_{m+1},\ldots,X_n)$ le sont : aucune variable n'est dans les deux groupes. Cela s'étend à plusieurs groupes.`,
      T`<strong>Minimum, maximum.</strong> Pour des variables indépendantes, $P\big(\min(X,Y)>k\big)=P(X>k)\,P(Y>k)$ et $P\big(\max(X,Y)\leqslant k\big)=P(X\leqslant k)\,P(Y\leqslant k)$.`
    ] },
    { type: "methode", titre: "Le premier des deux",
      texte: T`Pour un minimum, on calcule $P(\min>k)$, qui se transforme en produit. Puis on reconnaît une loi, ou on soustrait.`,
      exemple: T`Deux machines tombent en panne indépendamment l'une de l'autre. Leurs durées de vie, en jours, suivent les lois $\mathcal{G}(p)$ et $\mathcal{G}(p')$. Quelle est la loi du jour $M$ de la première panne ?`,
      etapes: [
        ["Passer à la queue", T`$M>k$ signifie $X>k$ et $Y>k$.`],
        ["Multiplier", T`Par indépendance, $P(M>k)=(1-p)^k(1-p')^k=\big((1-p)(1-p')\big)^k$.`],
        ["Reconnaître", T`On pose $r=1-(1-p)(1-p')=p+p'-pp'$. Alors $P(M>k)=(1-r)^k$ pour tout $k$ : $M\sim\mathcal{G}(r)$. Le paramètre $r$ est la probabilité qu'au moins une machine tombe en panne un jour donné.`]
      ] },
    { type: "pieges", items: [
      ["Ajouter des lois sans indépendance", T`Si $Y=X$, avec $X\sim\mathcal{P}(\lambda)$, $X+Y=2X$ ne prend que des valeurs paires : ce n'est pas une loi de Poisson.`],
      ["Croire que toute somme garde sa loi", T`La somme de deux variables géométriques indépendantes n'est pas géométrique : elle vaut au moins $2$.`],
      ["Oublier le zéro qui prouve la dépendance", T`Si $P(X=x,Y=y)=0$ avec $P(X=x)>0$ et $P(Y=y)>0$, les variables ne sont pas indépendantes.`]
    ] }
  ],
  atoi: T`On répète une épreuve de probabilité de succès $p$. $T_1$ et $T_2$ sont les rangs du premier et du deuxième succès. Donne la loi du couple $(T_1,T_2)$. Montre que $T_1$ et $T_2-T_1$ sont indépendantes et de même loi. Quelle est la loi de $T_2$ ?`
}
];
