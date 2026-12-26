"use strict";
/* Chapitre 16 : probabilités sur un univers fini. Même format que js/cours-suites.js. Même contenu pour toutes les filières.
   Univers finis seulement. Formule du crible et démonstration du lemme des coalitions hors programme. */
const COURS_PROBABILITES = [
/* ================================================================== 16.1 */
{
  id: "univers", num: "16.1", titre: "Univers, événements, probabilité", court: "Univers", duree: 35,
  accroche: T`Un dé, une urne, un élève au tableau : à chaque fois, on liste les résultats possibles et on leur donne un poids. Tout le reste est du calcul sur des ensembles.`,
  avant: [["Dénombrement", "denombrement"], ["Arbres, probabilités totales, indépendance", "probas-totales"]],
  vignette: "universfig",
  blocs: [
    { type: "def", titre: "Le vocabulaire",
      texte: T`Une expérience aléatoire a un ensemble fini de résultats possibles, l'<strong>univers</strong> $\Omega$. Un <strong>événement</strong> est une partie de $\Omega$. $\overline{A}$ est l'événement contraire de $A$ ; $A\cap B$ signifie « $A$ et $B$ » ; $A\cup B$ signifie « $A$ ou $B$ ». $A$ et $B$ sont <strong>incompatibles</strong> si $A\cap B=\varnothing$.`,
      suite: T`Des événements $A_1,\ldots,A_n$ forment un <strong>système complet</strong> s'ils sont deux à deux incompatibles et si leur réunion est $\Omega$ : il s'en réalise un, et un seul.` },
    { type: "def", titre: "Probabilité", figure: "universfig",
      texte: T`Une <strong>probabilité</strong> sur $\Omega$ est une application $P:\mathcal{P}(\Omega)\to[0\,;\,1]$ telle que $P(\Omega)=1$ et $P(A\cup B)=P(A)+P(B)$ dès que $A$ et $B$ sont incompatibles.`,
      suite: T`Elle est déterminée par les nombres $p_\omega=P(\{\omega\})$, qui sont positifs et de somme $1$ : $P(A)=\sum_{\omega\in A}p_\omega$. On dit que ces nombres forment une distribution de probabilités.` },
    { type: "thm", titre: "Règles de calcul", colle: "la probabilité de l'événement contraire, d'une différence et d'une réunion",
      enonce: T`$P(\overline{A})=1-P(A)$ ; $P(A\setminus B)=P(A)-P(A\cap B)$ ; $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Si $A\subset B$, alors $P(A)\leqslant P(B)$.`,
      demo: [
        [T`$A$ et $\overline{A}$ sont incompatibles. Que vaut $P(A)+P(\overline{A})$ ?`, T`$P(A\cup\overline{A})=P(\Omega)=1$.`, T`$A$ et $\overline{A}$ sont incompatibles et leur réunion est $\Omega$, donc $P(A)+P(\overline{A})=1$.`],
        [T`Découpe $A$ avec $B$.`, T`$A$ est la réunion de $A\cap B$ et de $A\setminus B$, incompatibles : $P(A)=P(A\cap B)+P(A\setminus B)$.`],
        [T`Et pour la réunion ?`, T`$A\cup B$ est la réunion de $B$ et de $A\setminus B$, incompatibles : $P(A\cup B)=P(B)+P(A)-P(A\cap B)$.`],
        [T`Si $A\subset B$, que vaut $P(B)-P(A)$ ?`, T`$A\cap B=A$, donc $P(B)-P(A)=P(B\setminus A)\geqslant0$.`, T`Si $A\subset B$, alors $A\cap B=A$, donc $P(B)-P(A)=P(B\setminus A)\geqslant0$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Probabilité uniforme.</strong> Si tous les résultats sont équiprobables, $P(A)=\frac{|A|}{|\Omega|}$ : c'est le cas du chapitre 15.`,
      T`$P(A\cup B)\leqslant P(A)+P(B)$, avec égalité si et seulement si $P(A\cap B)=0$.`,
      T`Si $A_1,\ldots,A_n$ est un système complet, $P(A_1)+\cdots+P(A_n)=1$.`
    ] },
    { type: "methode", titre: "Choisir l'univers",
      texte: T`On décrit un résultat avec assez de précision pour que tous les résultats aient la même probabilité. Ensuite, on compte.`,
      exemple: T`On lance deux dés équilibrés. Quelle est la probabilité que la somme soit $7$ ?`,
      etapes: [
        ["L'univers", T`On distingue les dés : $\Omega=\{1,\ldots,6\}^2$, muni de la probabilité uniforme. $|\Omega|=36$.`],
        ["L'événement", T`$(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$ : $6$ résultats.`],
        ["Conclusion", T`$\frac{6}{36}=\frac16$. Avec les onze sommes possibles, de $2$ à $12$, on aurait cru $\frac{1}{11}$ : ces sommes ne sont pas équiprobables.`]
      ] },
    { type: "pieges", items: [
      ["Croire que tout est équiprobable", T`« Je gagne ou je perds » ne donne pas une chance sur deux. L'équiprobabilité est une hypothèse, à justifier.`],
      ["Additionner sans vérifier l'incompatibilité", T`Avec deux dés, la probabilité d'avoir au moins un $6$ n'est pas $\frac16+\frac16$ : le double $6$ serait compté deux fois.`],
      ["Mélanger deux façons de décrire", T`Si l'univers tient compte de l'ordre, l'événement doit en tenir compte aussi.`]
    ] }
  ],
  atoi: T`On écrit $P(A)=0{,}7$ et $P(B)=0{,}6$. $A$ et $B$ peuvent-ils être incompatibles ? Quelles sont les valeurs possibles de $P(A\cap B)$ ?`
},
/* ================================================================== 16.2 */
{
  id: "conditionnelles", num: "16.2", titre: "Probabilités conditionnelles", court: "Conditionnement", duree: 45,
  accroche: T`Un test est positif. Es-tu malade ? Tout dépend de ce que l'on savait avant. Une information ne donne pas la réponse : elle change l'univers dans lequel on calcule.`,
  avant: [["Probabilités conditionnelles et arbres", "proba-cond"], ["Arbres, probabilités totales, indépendance", "probas-totales"]],
  vignette: "bayesfig",
  blocs: [
    { type: "def", titre: "Probabilité sachant B", figure: "bayesfig",
      texte: T`Si $P(B)>0$, la probabilité de $A$ <strong>sachant</strong> $B$ est`,
      formule: T`P(A\mid B)=P_B(A)=\frac{P(A\cap B)}{P(B)}`,
      suite: T`$P_B$ est une probabilité sur $\Omega$ : toutes les règles de calcul s'appliquent, par exemple $P(\overline{A}\mid B)=1-P(A\mid B)$. Si $P(B)=0$, on convient que $P(A\mid B)P(B)=0$.` },
    { type: "thm", titre: "Probabilités composées", colle: "la formule des probabilités composées",
      enonce: T`Si $P(A_1\cap\cdots\cap A_{n-1})>0$, alors $P(A_1\cap\cdots\cap A_n)$ est le produit $P(A_1)\times P(A_2\mid A_1)$ $\times\,P(A_3\mid A_1\cap A_2)\times\cdots$ $\times\,P(A_n\mid A_1\cap\cdots\cap A_{n-1})$.`,
      note: T`C'est la règle des arbres : on multiplie le long d'un chemin.`,
      demo: [
        [T`Pourquoi tous ces conditionnements ont-ils un sens ?`, T`$A_1\cap\cdots\cap A_{n-1}$ est contenu dans chaque $A_1\cap\cdots\cap A_k$, avec $k\leqslant n-1$ : toutes ces probabilités sont strictement positives.`, T`Pour $k\leqslant n-1$, $A_1\cap\cdots\cap A_{n-1}\subset A_1\cap\cdots\cap A_k$, donc $P(A_1\cap\cdots\cap A_k)>0$ : les probabilités conditionnelles sont définies.`],
        [T`Écris chaque facteur comme un quotient. Que se passe-t-il ?`, T`$P(A_1)\times\frac{P(A_1\cap A_2)}{P(A_1)}$ $\times\,\frac{P(A_1\cap A_2\cap A_3)}{P(A_1\cap A_2)}\times\cdots$ : le produit est télescopique, il reste $P(A_1\cap\cdots\cap A_n)$.`, T`Le facteur d'indice $k\geqslant2$ s'écrit $\frac{P(A_1\cap\cdots\cap A_k)}{P(A_1\cap\cdots\cap A_{k-1})}$. Le produit est télescopique et il reste $P(A_1\cap\cdots\cap A_n)$.`]
      ] },
    { type: "thm", titre: "Probabilités totales", colle: "la formule des probabilités totales",
      enonce: T`Si $A_1,\ldots,A_n$ est un système complet d'événements, alors, pour tout événement $B$, $P(B)=\sum_{i=1}^{n}P(B\mid A_i)\,P(A_i)$.`,
      demo: [
        [T`Découpe $B$ selon le système complet.`, T`$B$ est la réunion des $B\cap A_i$, deux à deux incompatibles.`, T`Les $A_i$ sont deux à deux incompatibles et recouvrent $\Omega$, donc $B$ est la réunion des $B\cap A_i$, deux à deux incompatibles.`],
        [T`Additionne.`, T`$P(B)=\sum P(B\cap A_i)$, et $P(B\cap A_i)=P(B\mid A_i)P(A_i)$, même si $P(A_i)=0$ grâce à la convention.`]
      ] },
    { type: "thm", titre: "Formule de Bayes", colle: "la formule de Bayes",
      enonce: T`Si $P(A)>0$ et $P(B)>0$, $P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}$. On calcule souvent $P(B)$ avec la formule des probabilités totales.`,
      demo: [
        [T`Écris $P(A\cap B)$ de deux façons.`, T`$P(A\cap B)=P(A\mid B)P(B)=P(B\mid A)P(A)$. On divise par $P(B)$.`]
      ] },
    { type: "methode", titre: "Remonter à la cause",
      texte: T`On traduit l'énoncé en probabilités conditionnelles, on calcule la probabilité de ce que l'on observe, puis on retourne avec Bayes.`,
      exemple: T`Une maladie touche $1\,\%$ d'une population. Un test est positif pour $90\,\%$ des malades et pour $5\,\%$ des autres. Une personne a un test positif. Quelle est la probabilité qu'elle soit malade ?`,
      etapes: [
        ["Traduire", T`$P(M)=0{,}01$, $P(T\mid M)=0{,}9$ et $P(T\mid\overline{M})=0{,}05$.`],
        ["Probabilités totales", T`$P(T)=0{,}9\times0{,}01+0{,}05\times0{,}99=0{,}0585$.`],
        ["Bayes", T`$P(M\mid T)=\frac{0{,}009}{0{,}0585}\approx0{,}15$. La plupart des tests positifs viennent des personnes saines, bien plus nombreuses.`]
      ] },
    { type: "pieges", items: [
      [T`Confondre $P(A\mid B)$ et $P(B\mid A)$`, T`Presque tous les joueurs de basket professionnels sont grands. Peu de grands sont joueurs professionnels.`],
      [T`Confondre $P(A\mid B)$ et $P(A\cap B)$`, T`« Parmi les filles, $30\,\%$ jouent » est une probabilité conditionnelle. « $30\,\%$ des élèves sont des filles qui jouent » est une intersection.`],
      ["Oublier de vérifier le système complet", T`Dans la formule des probabilités totales, les cas doivent s'exclure et tout couvrir.`]
    ] }
  ],
  atoi: T`Trois portes : derrière l'une, une voiture ; derrière les autres, rien. Tu choisis une porte. L'animateur, qui sait où est la voiture, ouvre une autre porte, derrière laquelle il n'y a rien. As-tu intérêt à changer de porte ? Calcule la probabilité de gagner dans chaque cas.`
},
/* ================================================================== 16.3 */
{
  id: "independance", num: "16.3", titre: "Événements indépendants", court: "Indépendance", duree: 35,
  accroche: T`Savoir que $B$ est réalisé ne change rien pour $A$ : voilà ce que signifie l'indépendance. L'intuition aide, mais seul le calcul décide.`,
  avant: [["Arbres, probabilités totales, indépendance", "probas-totales"], ["Puissances", "puissances"]],
  vignette: "independancefig",
  blocs: [
    { type: "def", titre: "Deux événements indépendants", figure: "independancefig",
      texte: T`$A$ et $B$ sont <strong>indépendants</strong> si $P(A\cap B)=P(A)\,P(B)$. Si $P(B)>0$, cela équivaut à $P(A\mid B)=P(A)$.` },
    { type: "thm", titre: "Passer au contraire", colle: T`l'indépendance de $A$ et de $\overline{B}$ quand $A$ et $B$ sont indépendants`,
      enonce: T`Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$ le sont, et $\overline{A}$ et $\overline{B}$ aussi.`,
      demo: [
        [T`Calcule $P(A\cap\overline{B})$.`, T`$P(A\setminus B)=P(A)-P(A\cap B)=P(A)-P(A)P(B)$.`, T`$P(A\cap\overline{B})=P(A)-P(A\cap B)=P(A)-P(A)P(B)$.`],
        [T`Factorise.`, T`$P(A)\big(1-P(B)\big)=P(A)P(\overline{B})$ : $A$ et $\overline{B}$ sont indépendants.`],
        [T`Comment obtenir $\overline{A}$ et $\overline{B}$ ?`, T`On applique le même résultat au couple $(\overline{B},A)$ : $\overline{B}$ et $\overline{A}$ sont indépendants.`, T`$\overline{B}$ et $A$ sont indépendants. En leur appliquant le même résultat, $\overline{B}$ et $\overline{A}$ le sont aussi.`]
      ] },
    { type: "def", titre: "Une famille d'événements indépendants",
      texte: T`$A_1,\ldots,A_n$ sont <strong>indépendants</strong> si, pour <strong>toute</strong> partie non vide $I$ de $\{1,\ldots,n\}$, la probabilité de l'intersection des $A_i$, $i\in I$, est le produit des $P(A_i)$, $i\in I$.`,
      suite: T`On peut remplacer certains des $A_i$ par leur contraire : la famille reste indépendante. Pour trois événements, il y a quatre égalités à vérifier : trois avec deux événements, une avec les trois.` },
    { type: "prop", titre: "Répéter une expérience", items: [
      T`Si $A_1,\ldots,A_n$ sont indépendants, la probabilité que tous se réalisent est $P(A_1)\cdots P(A_n)$.`,
      T`La probabilité qu'aucun ne se réalise est $\big(1-P(A_1)\big)\cdots\big(1-P(A_n)\big)$.`,
      T`La probabilité qu'au moins un se réalise s'obtient par le contraire. Avec $n$ essais indépendants de probabilité $p$ : $1-(1-p)^n$.`
    ] },
    { type: "methode", titre: "Combien d'essais ?",
      texte: T`On écrit la probabilité d'au moins un succès, puis on résout une inéquation avec le logarithme. Attention : $\ln(1-p)$ est négatif.`,
      exemple: T`Combien de fois faut-il lancer un dé pour avoir au moins un $6$ avec une probabilité supérieure à $0{,}9$ ?`,
      etapes: [
        ["Le contraire", T`Aucun $6$ en $n$ lancers indépendants : $\left(\frac56\right)^n$.`],
        ["L'inéquation", T`$1-\left(\frac56\right)^n\geqslant0{,}9$ équivaut à $\left(\frac56\right)^n\leqslant0{,}1$, soit $n\ln\frac56\leqslant\ln0{,}1$.`],
        ["Conclure", T`On divise par $\ln\frac56<0$ : $n\geqslant\frac{\ln0{,}1}{\ln(5/6)}\approx12{,}6$. Il faut $13$ lancers.`]
      ] },
    { type: "pieges", items: [
      ["Confondre indépendants et incompatibles", T`Deux événements incompatibles de probabilités non nulles ne sont <strong>jamais</strong> indépendants : si l'un se réalise, l'autre est exclu.`],
      ["Vérifier seulement deux à deux", T`Trois événements peuvent être indépendants deux à deux sans l'être ensemble. C'est la question « À toi ».`],
      ["Se fier à l'intuition", T`Avec un dé, « pair » et « multiple de $3$ » sont indépendants. Avec un dé à $10$ faces, ils ne le sont pas.`]
    ] }
  ],
  atoi: T`On lance deux fois une pièce équilibrée. $A$ : « pile au premier lancer ». $B$ : « pile au second ». $C$ : « les deux lancers donnent le même résultat ». Montre que ces événements sont indépendants deux à deux. Sont-ils indépendants ?`
},
/* ================================================================== 16.4 */
{
  id: "lois", num: "16.4", titre: "Variables aléatoires et lois usuelles", court: "Lois", duree: 40,
  accroche: T`Une variable aléatoire n'est ni variable, ni aléatoire : c'est une fonction. Son intérêt est de faire oublier l'univers. On ne garde que les valeurs et leurs probabilités.`,
  avant: [["Variable aléatoire : loi, espérance, variance", "variables-aleatoires"], ["Loi binomiale", "loi-binomiale"]],
  vignette: "loisfig",
  blocs: [
    { type: "def", titre: "Variable aléatoire, loi",
      texte: T`Une <strong>variable aléatoire</strong> est une application $X:\Omega\to E$. L'événement $(X=x)$ est l'ensemble des $\omega$ tels que $X(\omega)=x$. La <strong>loi</strong> de $X$ est la donnée des probabilités $P(X=x)$ pour $x\in X(\Omega)$ : elles sont positives et de somme $1$. On écrit $X\sim Y$ quand $X$ et $Y$ ont la même loi.`,
      suite: T`Les événements $(X=x)$ forment un système complet. Pour toute partie $A$, $P(X\in A)=\sum_{x\in A}P(X=x)$.` },
    { type: "def", titre: "Trois lois à connaître", figure: "loisfig",
      texte: T`<strong>Uniforme</strong> sur $E$, notée $\mathcal{U}(E)$ : $P(X=x)=\frac{1}{|E|}$. <strong>Bernoulli</strong> $\mathcal{B}(p)$ : $P(X=1)=p$ et $P(X=0)=1-p$, le succès et l'échec. <strong>Binomiale</strong> $\mathcal{B}(n,p)$ : pour $0\leqslant k\leqslant n$,`,
      formule: T`P(X=k)=\binom nk p^k(1-p)^{n-k}`,
      suite: T`La fonction indicatrice $1_A$ d'un événement suit la loi de Bernoulli de paramètre $P(A)$.` },
    { type: "thm", titre: "Nombre de succès", colle: "la loi du nombre de succès dans une répétition d'épreuves indépendantes",
      enonce: T`On répète $n$ fois, de façon indépendante, une épreuve qui réussit avec la probabilité $p$. Le nombre $X$ de succès suit la loi $\mathcal{B}(n,p)$.`,
      demo: [
        [T`Fixe les $k$ essais qui réussissent. Quelle est la probabilité que ce soient exactement ceux-là ?`, T`$k$ succès et $n-k$ échecs, indépendants : $p^k(1-p)^{n-k}$, quels que soient les essais choisis.`, T`Soit $k$ entre $0$ et $n$. Pour un choix donné des $k$ essais réussis, la probabilité que ces essais réussissent et que les $n-k$ autres échouent est $p^k(1-p)^{n-k}$, par indépendance.`],
        [T`Combien de choix ?`, T`$\binom nk$. Ces événements sont incompatibles : on additionne.`, T`Il y a $\binom nk$ choix possibles, qui correspondent à des événements deux à deux incompatibles. On additionne : $P(X=k)=\binom nkp^k(1-p)^{n-k}$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Loi de $f(X)$.</strong> $P\big(f(X)=y\big)=\sum_{f(x)=y}P(X=x)$ : on regroupe les valeurs qui ont la même image. Si $X\sim Y$, alors $f(X)\sim f(Y)$.`,
      T`<strong>Loi conditionnelle.</strong> Si $P(A)>0$, les $P(X=x\mid A)$ forment une loi : la loi de $X$ sachant $A$.`,
      T`<strong>Maximum.</strong> Pour un maximum, on calcule d'abord $P(X\leqslant k)$. Puis $P(X=k)=P(X\leqslant k)-P(X\leqslant k-1)$, si $X$ est à valeurs entières.`
    ] },
    { type: "methode", titre: "Trouver une loi",
      texte: T`On donne d'abord l'ensemble des valeurs possibles. Ensuite, on calcule chaque probabilité, et on contrôle que leur somme est $1$.`,
      exemple: T`On lance deux dés équilibrés. Loi du plus grand des deux numéros, noté $M$.`,
      etapes: [
        ["Les valeurs", T`$M(\Omega)=\{1,\ldots,6\}$.`],
        ["La répartition", T`$M\leqslant k$ signifie que les deux dés donnent au plus $k$ : $P(M\leqslant k)=\frac{k^2}{36}$.`],
        ["La loi", T`$P(M=k)=\frac{k^2-(k-1)^2}{36}=\frac{2k-1}{36}$. Contrôle : $1+3+5+7+9+11=36$.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $P(X)$`, T`$X$ est une fonction, pas un événement. On écrit $P(X=k)$ ou $P(X\leqslant k)$.`],
      ["Voir une loi binomiale partout", T`Il faut un nombre fixé d'essais, indépendants, avec la même probabilité de succès. Un tirage sans remise ne convient pas.`],
      ["Confondre même loi et égalité", T`Avec une pièce équilibrée, le nombre de piles et le nombre de faces ont la même loi, mais ils ne sont pas égaux.`]
    ] }
  ],
  atoi: T`Soit $X\sim\mathcal{B}(n,p)$ avec $0<p<1$. Calcule $\frac{P(X=k+1)}{P(X=k)}$. Pour quelles valeurs de $k$ ce quotient est-il supérieur à $1$ ? Où se trouve la valeur la plus probable ?`
},
/* ================================================================== 16.5 */
{
  id: "couples", num: "16.5", titre: "Couples de variables aléatoires", court: "Couples", duree: 35,
  accroche: T`Connaître la loi de $X$ et celle de $Y$ ne dit pas comment elles se comportent ensemble. Il manque l'essentiel : le lien entre les deux. Il se lit dans un tableau.`,
  avant: [["Arbres, probabilités totales, indépendance", "probas-totales"], ["Sommes de variables aléatoires, concentration", "somme-va"]],
  vignette: "couplesfig",
  blocs: [
    { type: "def", titre: "Loi conjointe, lois marginales", figure: "couplesfig",
      texte: T`Soit $X$ et $Y$ deux variables aléatoires sur $\Omega$. La <strong>loi conjointe</strong> est la loi du couple $(X,Y)$ : la donnée des $P(X=x,Y=y)$, c'est-à-dire des $P\big((X=x)\cap(Y=y)\big)$. Les <strong>lois marginales</strong> sont les lois de $X$ et de $Y$.`,
      suite: T`On définit de même la loi d'un $n$-uplet $(X_1,\ldots,X_n)$.` },
    { type: "thm", titre: "De la loi conjointe aux marginales", colle: "le calcul des lois marginales à partir de la loi conjointe",
      enonce: T`$P(X=x)$ est la somme $\sum_yP(X=x,Y=y)$, où $y$ décrit $Y(\Omega)$. De même pour $Y$.`,
      note: T`Dans le tableau, on additionne chaque ligne, ou chaque colonne, et on écrit le résultat dans la marge.`,
      demo: [
        [T`Quel système complet utiliser ?`, T`Celui des événements $(Y=y)$, pour $y\in Y(\Omega)$.`, T`Les événements $(Y=y)$, $y\in Y(\Omega)$, forment un système complet.`],
        [T`Applique-le à l'événement $(X=x)$.`, T`$(X=x)$ est la réunion des $(X=x)\cap(Y=y)$, deux à deux incompatibles : on additionne leurs probabilités.`]
      ] },
    { type: "prop", titre: "Calculer avec une loi conjointe", items: [
      T`<strong>Événement portant sur les deux.</strong> $P(X=Y)$, $P(X<Y)$, $P(X+Y=s)$ : on additionne les cases qui conviennent.`,
      T`<strong>Loi conditionnelle.</strong> $P(X=x\mid Y=y)=\frac{P(X=x,Y=y)}{P(Y=y)}$ : on divise une colonne par son total.`,
      T`<strong>Construire le tableau.</strong> $P(X=x,Y=y)=P(X=x)\,P(Y=y\mid X=x)$ : c'est l'arbre, mis en tableau.`
    ] },
    { type: "methode", titre: "Une expérience en deux étapes",
      texte: T`On connaît la loi de $X$, et la loi de $Y$ sachant $X=x$. On écrit la loi conjointe, puis on additionne.`,
      exemple: T`$X$ suit la loi uniforme sur $\{1,2,3\}$. Sachant $X=k$, $Y$ suit la loi uniforme sur $\{1,\ldots,k\}$. Trouver la loi de $Y$.`,
      etapes: [
        ["Loi conjointe", T`$P(X=k,Y=j)=\frac13\times\frac1k$ si $1\leqslant j\leqslant k$, et $0$ sinon.`],
        ["Additionner", T`$P(Y=1)=\frac13\Big(1+\frac12+\frac13\Big)=\frac{11}{18}$, $P(Y=2)=\frac13\Big(\frac12+\frac13\Big)=\frac{5}{18}$ et $P(Y=3)=\frac19$.`],
        ["Contrôler", T`$\frac{11}{18}+\frac{5}{18}+\frac{2}{18}=1$.`]
      ] },
    { type: "pieges", items: [
      ["Croire que les marginales suffisent", T`Une même paire de lois marginales correspond à une infinité de lois conjointes. La figure permet d'en essayer.`],
      ["Oublier les cases nulles", T`Un couple impossible a une probabilité nulle. Il faut le voir avant de sommer.`],
      ["Diviser par le mauvais total", T`Sachant $Y=y$, on divise par $P(Y=y)$, et non par $P(X=x)$.`]
    ] }
  ],
  atoi: T`Une urne contient $n$ jetons numérotés de $1$ à $n$. On en tire deux, sans remise. $X$ et $Y$ sont les deux numéros, dans l'ordre. Écris la loi conjointe. Quelles sont les lois marginales ? $X$ et $Y$ ont-elles la même loi ?`
},
/* ================================================================== 16.6 */
{
  id: "variables-independantes", num: "16.6", titre: "Variables aléatoires indépendantes", court: "Variables indépendantes", duree: 40,
  accroche: T`Quand deux variables sont indépendantes, le tableau se remplit tout seul : chaque case est le produit de ses deux marges. C'est la situation la plus simple, et le point de départ de toutes les autres.`,
  avant: [["Sommes de variables aléatoires, concentration", "somme-va"], ["Loi binomiale", "loi-binomiale"]],
  vignette: "produitfig",
  blocs: [
    { type: "def", titre: "Variables indépendantes", figure: "produitfig",
      texte: T`$X$ et $Y$ sont <strong>indépendantes</strong> si, pour toutes parties $A$ et $B$, les événements $(X\in A)$ et $(Y\in B)$ sont indépendants : $P(X\in A,Y\in B)=P(X\in A)\,P(Y\in B)$.`,
      suite: T`Des variables $X_1,\ldots,X_n$ sont indépendantes si $P(X_1\in A_1,\ldots,X_n\in A_n)=P(X_1\in A_1)\cdots P(X_n\in A_n)$ pour toutes parties $A_1,\ldots,A_n$. Exemple : $n$ expériences sans influence les unes sur les autres.` },
    { type: "thm", titre: "Il suffit de vérifier les valeurs", colle: "la caractérisation de l'indépendance de deux variables par la loi conjointe",
      enonce: T`$X$ et $Y$ sont indépendantes si et seulement si $P(X=x,Y=y)=P(X=x)\,P(Y=y)$ pour tous $x$ et $y$.`,
      demo: [
        [T`Quel sens est immédiat ?`, T`Si $X$ et $Y$ sont indépendantes, on prend $A=\{x\}$ et $B=\{y\}$.`, T`Si $X$ et $Y$ sont indépendantes, l'égalité s'obtient avec $A=\{x\}$ et $B=\{y\}$.`],
        [T`Réciproquement, écris $P(X\in A,Y\in B)$ comme une somme.`, T`$\sum_{x\in A}\sum_{y\in B}P(X=x,Y=y)=\sum_{x\in A}\sum_{y\in B}P(X=x)P(Y=y)$.`, T`Réciproquement, soit $A$ et $B$ deux parties. $P(X\in A,Y\in B)=\sum_{x\in A}\sum_{y\in B}P(X=x,Y=y)$, et l'hypothèse donne $\sum_{x\in A}\sum_{y\in B}P(X=x)P(Y=y)$.`],
        [T`Factorise cette somme double.`, T`$\Big(\sum_{x\in A}P(X=x)\Big)\Big(\sum_{y\in B}P(Y=y)\Big)=P(X\in A)P(Y\in B)$.`]
      ] },
    { type: "thm", titre: "Fonctions de variables indépendantes", colle: T`l'indépendance de $f(X)$ et de $g(Y)$ quand $X$ et $Y$ sont indépendantes`,
      enonce: T`Si $X$ et $Y$ sont indépendantes, alors $f(X)$ et $g(Y)$ le sont aussi.`,
      note: T`<strong>Lemme des coalitions</strong> (démonstration hors programme). Si $X_1,\ldots,X_n$ sont indépendantes, alors $f(X_1,\ldots,X_m)$ et $g(X_{m+1},\ldots,X_n)$ le sont aussi : deux groupes sans membre commun.`,
      demo: [
        [T`Traduis l'événement $f(X)\in A$ avec $X$.`, T`$f(X)\in A$ équivaut à $X\in f^{-1}(A)$, et $g(Y)\in B$ à $Y\in g^{-1}(B)$.`, T`Soit $A$ et $B$ deux parties. $f(X)\in A$ équivaut à $X\in f^{-1}(A)$, et $g(Y)\in B$ équivaut à $Y\in g^{-1}(B)$.`],
        [T`Conclus.`, T`On applique la définition de l'indépendance de $X$ et de $Y$ aux parties $f^{-1}(A)$ et $g^{-1}(B)$.`, T`Par indépendance de $X$ et de $Y$, la probabilité de l'intersection est $P\big(X\in f^{-1}(A)\big)P\big(Y\in g^{-1}(B)\big)=P\big(f(X)\in A\big)P\big(g(Y)\in B\big)$.`]
      ] },
    { type: "prop", titre: "Sommes de variables de Bernoulli", items: [
      T`Si $X_1,\ldots,X_n$ sont indépendantes et suivent toutes la loi $\mathcal{B}(p)$, alors $X_1+\cdots+X_n\sim\mathcal{B}(n,p)$.`,
      T`Conséquence : si $X\sim\mathcal{B}(n,p)$ et $Y\sim\mathcal{B}(m,p)$ sont indépendantes, $X+Y\sim\mathcal{B}(n+m,p)$. Le paramètre $p$ doit être le même.`
    ] },
    { type: "methode", titre: "Montrer que deux variables ne sont pas indépendantes",
      texte: T`Une seule case du tableau suffit. On cherche d'abord un zéro : si $P(X=x,Y=y)=0$ alors que $P(X=x)$ et $P(Y=y)$ ne sont pas nuls, c'est terminé.`,
      exemple: T`On lance deux dés. $S$ est la somme, $M$ le plus grand numéro. $S$ et $M$ sont-elles indépendantes ?`,
      etapes: [
        ["Chercher un couple impossible", T`$S=12$ impose un double $6$, donc $M=6$.`],
        ["Conclure", T`$P(S=12,M=1)=0$, alors que $P(S=12)=P(M=1)=\frac{1}{36}$. Les variables ne sont pas indépendantes.`]
      ] },
    { type: "pieges", items: [
      ["Vérifier une seule case pour prouver l'indépendance", T`Une case suffit pour dire non. Pour dire oui, il faut toutes les cases.`],
      ["Oublier le mot « indépendantes »", T`La somme de deux variables de Bernoulli ne suit pas toujours une loi binomiale. Si $Y=1-X$, la somme vaut toujours $1$.`],
      ["Appliquer les coalitions avec un membre commun", T`$X_1+X_2$ et $X_2+X_3$ partagent $X_2$ : on ne peut rien affirmer.`]
    ] }
  ],
  atoi: T`$X$ et $Y$ sont indépendantes et suivent la loi uniforme sur $\{-1,1\}$. On pose $Z=XY$. Quelle est la loi de $Z$ ? Montre que $X$ et $Z$ sont indépendantes. $X$, $Y$ et $Z$ le sont-elles ?`
},
/* ================================================================== 16.7 */
{
  id: "esperance", num: "16.7", titre: "Espérance", court: "Espérance", duree: 45,
  accroche: T`Résumer une loi par un seul nombre, son centre. L'espérance a une propriété extraordinaire : elle est linéaire, même quand les variables dépendent les unes des autres.`,
  avant: [["Variable aléatoire : loi, espérance, variance", "variables-aleatoires"], ["Sommes de variables aléatoires, concentration", "somme-va"]],
  vignette: "esperancefig",
  blocs: [
    { type: "def", titre: "Espérance", figure: "esperancefig",
      texte: T`Soit $X$ une variable aléatoire à valeurs réelles ou complexes. Son <strong>espérance</strong> est la moyenne de ses valeurs, pondérées par leurs probabilités :`,
      formule: T`E(X)=\sum_{x\in X(\Omega)}x\,P(X=x)=\sum_{\omega\in\Omega}X(\omega)\,P(\{\omega\})`,
      suite: T`La seconde formule s'obtient en regroupant les $\omega$ qui ont la même image. $X$ est dite <strong>centrée</strong> si $E(X)=0$.` },
    { type: "thm", titre: "Linéarité et croissance", colle: "la linéarité et la croissance de l'espérance",
      enonce: T`$E(aX+bY)=a\,E(X)+b\,E(Y)$. Si $X\geqslant0$, alors $E(X)\geqslant0$. Si $X\leqslant Y$, alors $E(X)\leqslant E(Y)$. Enfin, $|E(X)|\leqslant E(|X|)$.`,
      note: T`Aucune hypothèse d'indépendance : c'est ce qui rend la linéarité si puissante. (Pour les inégalités, sauf la dernière, $X$ et $Y$ sont réelles.)`,
      demo: [
        [T`Quelle formule de l'espérance choisir pour la linéarité ?`, T`Celle sur $\Omega$ : $E(aX+bY)=\sum_\omega\big(aX(\omega)+bY(\omega)\big)P(\{\omega\})$, et on sépare la somme.`, T`On utilise la formule sur l'univers : $E(aX+bY)=\sum_\omega\big(aX(\omega)+bY(\omega)\big)P(\{\omega\})$. En séparant la somme, on obtient $aE(X)+bE(Y)$.`],
        [T`Positivité, puis croissance ?`, T`Si $X\geqslant0$, tous les termes sont positifs. Si $X\leqslant Y$, on applique ce résultat à $Y-X$ : $E(Y)-E(X)\geqslant0$.`],
        [T`Et l'inégalité triangulaire ?`, T`$\Big|\sum_\omega X(\omega)P(\{\omega\})\Big|\leqslant\sum_\omega|X(\omega)|P(\{\omega\})$.`, T`Enfin, d'après l'inégalité triangulaire, $\Big|\sum_\omega X(\omega)P(\{\omega\})\Big|\leqslant\sum_\omega|X(\omega)|P(\{\omega\})=E(|X|)$.`]
      ] },
    { type: "thm", titre: "Formule de transfert", colle: "la formule de transfert",
      enonce: T`$E\big(f(X)\big)=\sum_{x\in X(\Omega)}f(x)\,P(X=x)$ : pas besoin de la loi de $f(X)$.`,
      note: T`Elle s'applique aussi à un couple : $E\big(f(X,Y)\big)=\sum_{x,y}f(x,y)\,P(X=x,Y=y)$.`,
      demo: [
        [T`Écris $E\big(f(X)\big)$ sur l'univers.`, T`$\sum_\omega f\big(X(\omega)\big)P(\{\omega\})$.`, T`$E\big(f(X)\big)=\sum_\omega f\big(X(\omega)\big)P(\{\omega\})$.`],
        [T`Regroupe les $\omega$ pour lesquels $X(\omega)=x$.`, T`Ils donnent tous $f(x)$, et leurs probabilités ont pour somme $P(X=x)$.`, T`On regroupe les $\omega$ selon la valeur $x=X(\omega)$ : chaque groupe donne $f(x)\sum_{X(\omega)=x}P(\{\omega\})=f(x)P(X=x)$. On additionne sur $x$.`]
      ] },
    { type: "thm", titre: "Produit de variables indépendantes", colle: "l'espérance d'un produit de deux variables indépendantes",
      enonce: T`Si $X$ et $Y$ sont <strong>indépendantes</strong>, $E(XY)=E(X)\,E(Y)$.`,
      demo: [
        [T`Applique la formule de transfert au couple.`, T`$E(XY)=\sum_{x,y}xy\,P(X=x,Y=y)=\sum_{x,y}xy\,P(X=x)P(Y=y)$, par indépendance.`],
        [T`Factorise.`, T`$\Big(\sum_xx\,P(X=x)\Big)$ $\times\,\Big(\sum_yy\,P(Y=y)\Big)$, soit $E(X)E(Y)$.`]
      ] },
    { type: "prop", titre: "Espérances usuelles", items: [
      T`Constante : $E(c)=c$. Indicatrice : $E(1_A)=P(A)$. Bernoulli $\mathcal{B}(p)$ : $E(X)=p$.`,
      T`Binomiale $\mathcal{B}(n,p)$ : $E(X)=np$, comme somme de $n$ variables de Bernoulli.`,
      T`Uniforme sur $\{1,\ldots,n\}$ : $E(X)=\frac{n+1}{2}$.`
    ] },
    { type: "methode", titre: "Compter avec des indicatrices",
      texte: T`Pour l'espérance d'un nombre d'objets, on écrit ce nombre comme une somme d'indicatrices, une par objet. L'espérance est la somme des probabilités.`,
      exemple: T`On lance un dé $n$ fois. Quel est le nombre moyen de numéros différents obtenus ?`,
      etapes: [
        ["Les indicatrices", T`Soit $A_i$ : « le numéro $i$ sort au moins une fois ». Le nombre cherché est $1_{A_1}+\cdots+1_{A_6}$.`],
        ["Chaque probabilité", T`$P(A_i)=1-\left(\frac56\right)^n$.`],
        ["Additionner", T`$6\Big(1-\left(\frac56\right)^n\Big)$. Pour $n=6$, cela fait environ $4$. Les $A_i$ ne sont pas indépendants, et cela n'a aucune importance.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $E(XY)=E(X)E(Y)$ sans hypothèse`, T`Avec $X=Y$, uniforme sur $\{-1,1\}$ : $E(XY)=1$ et $E(X)E(Y)=0$.`],
      [T`Écrire $E\big(f(X)\big)=f\big(E(X)\big)$`, T`C'est vrai si $f$ est affine. Sinon, non : $E(X^2)\neq E(X)^2$ en général.`],
      ["Prendre l'espérance pour la valeur la plus probable", T`L'espérance d'un dé est $3{,}5$ : aucun lancer ne la donne.`]
    ] }
  ],
  atoi: T`Soit $X$ une variable aléatoire à valeurs dans $\{0,1,\ldots,n\}$. Montre que $E(X)=\sum_{k=1}^{n}P(X\geqslant k)$. Applique cette formule au plus petit numéro obtenu avec deux dés.`
},
/* ================================================================== 16.8 */
{
  id: "variance", num: "16.8", titre: "Variance et écart type", court: "Variance", duree: 35,
  accroche: T`Deux jeux ont la même espérance de gain. L'un fait gagner ou perdre un euro, l'autre mille. La variance mesure cette différence : à quelle distance de la moyenne faut-il s'attendre ?`,
  avant: [["Variable aléatoire : loi, espérance, variance", "variables-aleatoires"], ["Identités remarquables", "identites"]],
  vignette: "variancefig",
  blocs: [
    { type: "def", titre: "Variance, écart type", figure: "variancefig",
      texte: T`Soit $X$ une variable aléatoire réelle. Sa <strong>variance</strong> est la moyenne des carrés des écarts à l'espérance, et son <strong>écart type</strong> est la racine carrée de la variance :`,
      formule: T`V(X)=E\Big(\big(X-E(X)\big)^2\Big),\qquad\sigma(X)=\sqrt{V(X)}`,
      suite: T`L'écart type a la même unité que $X$. $X$ est dite <strong>réduite</strong> si $\sigma(X)=1$.` },
    { type: "thm", titre: "Formule de König-Huygens", colle: "la formule de König-Huygens",
      enonce: T`$V(X)=E(X^2)-E(X)^2$.`,
      demo: [
        [T`On note $m=E(X)$. Développe $(X-m)^2$.`, T`$X^2-2mX+m^2$.`, T`On note $m=E(X)$. $(X-m)^2=X^2-2mX+m^2$.`],
        [T`Prends l'espérance.`, T`Par linéarité, $E(X^2)-2m\,E(X)+m^2=E(X^2)-2m^2+m^2=E(X^2)-m^2$.`]
      ] },
    { type: "thm", titre: "Transformation affine", colle: T`la variance de $aX+b$`,
      enonce: T`$V(aX+b)=a^2V(X)$ et $\sigma(aX+b)=|a|\,\sigma(X)$. Si $\sigma(X)>0$, la variable $\frac{X-E(X)}{\sigma(X)}$ est centrée et réduite.`,
      demo: [
        [T`Quel est l'écart entre $aX+b$ et son espérance ?`, T`$aX+b-\big(aE(X)+b\big)=a\big(X-E(X)\big)$.`, T`$E(aX+b)=aE(X)+b$, donc $aX+b-E(aX+b)=a\big(X-E(X)\big)$.`],
        [T`Élève au carré et prends l'espérance.`, T`$V(aX+b)=a^2V(X)$. On passe à la racine carrée : $\sqrt{a^2}=|a|$.`],
        [T`Applique ce résultat à $\frac{X-E(X)}{\sigma(X)}$.`, T`Son espérance est nulle et sa variance est $\frac{V(X)}{\sigma(X)^2}=1$.`, T`Avec $a=\frac{1}{\sigma(X)}$ et $b=-\frac{E(X)}{\sigma(X)}$, l'espérance est nulle et la variance vaut $\frac{V(X)}{\sigma(X)^2}=1$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$V(X)\geqslant0$, avec égalité si et seulement si $X$ est constante, sauf sur un événement de probabilité nulle.`,
      T`Bernoulli $\mathcal{B}(p)$ : $V(X)=p(1-p)$, car $X^2=X$.`,
      T`Binomiale $\mathcal{B}(n,p)$ : $V(X)=np(1-p)$. On le démontre à la fiche 16.9.`,
      T`Uniforme sur $\{1,\ldots,n\}$ : $V(X)=\frac{n^2-1}{12}$. Ce résultat se retrouve en exercice.`
    ] },
    { type: "methode", titre: "Calculer une variance",
      texte: T`On calcule $E(X)$, puis $E(X^2)$ avec la formule de transfert, et on termine avec König-Huygens. Un résultat négatif signale une erreur.`,
      exemple: T`$X$ vaut $-1$, $0$ et $2$ avec les probabilités $\frac12$, $\frac14$ et $\frac14$. Calculer $V(X)$.`,
      etapes: [
        ["Espérance", T`$E(X)=-\frac12+0+\frac24=0$.`],
        ["Moment d'ordre 2", T`$E(X^2)=1\times\frac12+0+4\times\frac14=\frac32$.`],
        ["Conclure", T`$V(X)=\frac32-0^2=\frac32$ et $\sigma(X)=\sqrt{\frac32}\approx1{,}22$.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $V(aX)=aV(X)$`, T`La variance est quadratique : doubler $X$ multiplie la variance par $4$. En particulier, $V(-X)=V(X)$.`],
      [T`Confondre $E(X^2)$ et $E(X)^2$`, T`Leur différence est justement la variance.`],
      [T`Additionner les variances sans réfléchir`, T`$V(X+Y)=V(X)+V(Y)$ demande une hypothèse. C'est l'objet de la fiche 16.9.`]
    ] }
  ],
  atoi: T`Pour $a\in\mathbb{R}$, on pose $f(a)=E\big((X-a)^2\big)$. Montre que $f(a)=V(X)+\big(E(X)-a\big)^2$. Quel est le minimum de $f$, et où est-il atteint ? Que dit ce résultat de l'espérance ?`
},
/* ================================================================== 16.9 */
{
  id: "covariance", num: "16.9", titre: "Covariance, variance d'une somme", court: "Covariance", duree: 40,
  accroche: T`Quand $X$ dépasse sa moyenne, $Y$ a-t-elle tendance à dépasser la sienne ? La covariance répond par un signe. Elle est aussi le terme qui manque pour calculer la variance d'une somme.`,
  avant: [["Sommes de variables aléatoires, concentration", "somme-va"], ["Produit scalaire", "produit-scalaire"]],
  vignette: "covariancefig",
  blocs: [
    { type: "def", titre: "Covariance", figure: "covariancefig",
      texte: T`La <strong>covariance</strong> de deux variables réelles $X$ et $Y$ est`,
      formule: T`\mathrm{Cov}(X,Y)=E\Big(\big(X-E(X)\big)\big(Y-E(Y)\big)\Big)`,
      suite: T`En particulier, $\mathrm{Cov}(X,X)=V(X)$. $X$ et $Y$ sont <strong>décorrélées</strong> si leur covariance est nulle.` },
    { type: "thm", titre: "Calcul pratique", colle: "la formule de la covariance, et le cas de deux variables indépendantes",
      enonce: T`$\mathrm{Cov}(X,Y)=E(XY)-E(X)\,E(Y)$. Si $X$ et $Y$ sont indépendantes, elles sont décorrélées.`,
      demo: [
        [T`On note $m=E(X)$ et $m'=E(Y)$. Développe $(X-m)(Y-m')$.`, T`$XY-m'X-mY+mm'$.`, T`On note $m=E(X)$ et $m'=E(Y)$. $(X-m)(Y-m')=XY-m'X-mY+mm'$.`],
        [T`Prends l'espérance.`, T`$E(XY)-m'm-mm'+mm'=E(XY)-mm'$.`, T`Par linéarité, la covariance vaut $E(XY)-mm'-mm'+mm'=E(XY)-mm'$.`],
        [T`Et si $X$ et $Y$ sont indépendantes ?`, T`$E(XY)=E(X)E(Y)$, donc la covariance est nulle.`, T`Si $X$ et $Y$ sont indépendantes, $E(XY)=E(X)E(Y)$ : la covariance est nulle.`]
      ] },
    { type: "thm", titre: "Variance d'une somme", colle: "la variance d'une somme, et le cas de variables décorrélées",
      enonce: T`$V(X+Y)=V(X)+V(Y)+2\,\mathrm{Cov}(X,Y)$. Si $X_1,\ldots,X_n$ sont deux à deux décorrélées, $V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n)$.`,
      demo: [
        [T`Ramène-toi à des variables centrées. Que vaut $(X'+Y')^2$ ?`, T`Avec $X'=X-E(X)$ et $Y'=Y-E(Y)$ : $X'^2+Y'^2+2X'Y'$. On prend l'espérance.`, T`On pose $X'=X-E(X)$ et $Y'=Y-E(Y)$. $V(X+Y)=E\big((X'+Y')^2\big)=E(X'^2)+E(Y'^2)+2E(X'Y')$ : c'est la formule.`],
        [T`Et pour $n$ variables ?`, T`$\Big(\sum X'_i\Big)^2=\sum X'^2_i+2\sum_{i<j}X'_iX'_j$. Les covariances sont nulles : il reste la somme des variances.`, T`De même, $\Big(\sum_iX'_i\Big)^2=\sum_iX'^2_i+2\sum_{i<j}X'_iX'_j$. En prenant l'espérance, les termes $E(X'_iX'_j)$ sont des covariances, nulles par hypothèse. Il reste la somme des variances.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Bilinéarité.</strong> $\mathrm{Cov}(aX+b,Y)=a\,\mathrm{Cov}(X,Y)$ et $\mathrm{Cov}(X+X',Y)=\mathrm{Cov}(X,Y)+\mathrm{Cov}(X',Y)$. De plus, $\mathrm{Cov}(X,Y)=\mathrm{Cov}(Y,X)$.`,
      T`<strong>Loi binomiale.</strong> Somme de $n$ variables de Bernoulli indépendantes : $V(X)=np(1-p)$.`,
      T`<strong>Moyenne.</strong> Si $X_1,\ldots,X_n$ sont indépendantes, de même loi, et si $M_n=\frac{X_1+\cdots+X_n}{n}$, alors $E(M_n)=E(X_1)$ et $V(M_n)=\frac{V(X_1)}{n}$.`
    ] },
    { type: "methode", titre: "Variance d'un nombre d'objets",
      texte: T`On écrit le nombre comme une somme d'indicatrices, puis on additionne les variances et les covariances. $\mathrm{Cov}(1_A,1_B)=P(A\cap B)-P(A)P(B)$.`,
      exemple: T`Une urne contient $2$ boules rouges et $3$ noires. On en tire deux sans remise. $X$ est le nombre de rouges. Calculer $V(X)$.`,
      etapes: [
        ["Les indicatrices", T`$X=1_A+1_B$, où $A$ et $B$ sont « rouge au premier tirage » et « rouge au second ». $P(A)=P(B)=\frac25$.`],
        ["La covariance", T`$P(A\cap B)=\frac25\times\frac14=\frac{1}{10}$, donc $\mathrm{Cov}(1_A,1_B)=\frac{1}{10}-\frac{4}{25}=-\frac{3}{50}$.`],
        ["Additionner", T`$V(X)=2\times\frac25\times\frac35-2\times\frac{3}{50}=\frac{12}{25}-\frac{3}{25}=\frac{9}{25}$. C'est moins qu'avec remise.`]
      ] },
    { type: "pieges", items: [
      ["Croire que décorrélées signifie indépendantes", T`$X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$ : la covariance est nulle, et pourtant $Y$ est une fonction de $X$.`],
      ["Oublier le facteur 2", T`$V(X+Y)$ contient $2\,\mathrm{Cov}(X,Y)$, comme $(a+b)^2$ contient $2ab$.`],
      [T`Écrire $V(X-Y)=V(X)-V(Y)$`, T`Pour des variables décorrélées, $V(X-Y)=V(X)+V(Y)$ : les incertitudes s'ajoutent.`]
    ] }
  ],
  atoi: T`On suppose $V(X)>0$. En écrivant que $V(tX+Y)\geqslant0$ pour tout réel $t$, montre que $|\mathrm{Cov}(X,Y)|\leqslant\sigma(X)\,\sigma(Y)$. Quelle inégalité vue avec le produit scalaire reconnais-tu ?`
},
/* ================================================================== 16.10 */
{
  id: "concentration", num: "16.10", titre: "Inégalités de concentration", court: "Concentration", duree: 40,
  accroche: T`Sans connaître la loi, seulement l'espérance et la variance, peut-on dire quelque chose ? Oui : une variable s'éloigne rarement de sa moyenne. Et plus on répète, plus c'est rare.`,
  avant: [["Sommes de variables aléatoires, concentration", "somme-va"], ["Inéquations", "inequations"]],
  vignette: "concentrationfig",
  blocs: [
    { type: "thm", titre: "Inégalité de Markov", colle: "l'inégalité de Markov",
      enonce: T`Soit $X$ une variable aléatoire <strong>positive</strong> et $a>0$. Alors $P(X\geqslant a)\leqslant\frac{E(X)}{a}$.`,
      demo: [
        [T`Compare $X$ et $a\,1_{(X\geqslant a)}$.`, T`Si $X\geqslant a$, l'indicatrice vaut $1$ et $a\leqslant X$. Sinon, elle vaut $0$, et $0\leqslant X$. Donc $a\,1_{(X\geqslant a)}\leqslant X$.`, T`Soit $1_{(X\geqslant a)}$ l'indicatrice de l'événement $(X\geqslant a)$. Si $X\geqslant a$, $a\,1_{(X\geqslant a)}=a\leqslant X$. Sinon, $a\,1_{(X\geqslant a)}=0\leqslant X$, car $X$ est positive. Dans tous les cas, $a\,1_{(X\geqslant a)}\leqslant X$.`],
        [T`Prends l'espérance.`, T`$a\,P(X\geqslant a)\leqslant E(X)$. On divise par $a>0$.`, T`Par croissance de l'espérance, $a\,P(X\geqslant a)\leqslant E(X)$. On divise par $a>0$.`]
      ] },
    { type: "thm", titre: "Inégalité de Bienaymé-Tchebychev", colle: "l'inégalité de Bienaymé-Tchebychev",
      enonce: T`Pour toute variable réelle $X$ et tout $\varepsilon>0$, $P\big(|X-E(X)|\geqslant\varepsilon\big)\leqslant\frac{V(X)}{\varepsilon^2}$.`,
      demo: [
        [T`À quelle variable positive appliquer l'inégalité de Markov ?`, T`À $Y=\big(X-E(X)\big)^2$, d'espérance $V(X)$, avec $a=\varepsilon^2$.`, T`On pose $Y=\big(X-E(X)\big)^2$. $Y$ est positive et $E(Y)=V(X)$. L'inégalité de Markov avec $a=\varepsilon^2$ donne $P(Y\geqslant\varepsilon^2)\leqslant\frac{V(X)}{\varepsilon^2}$.`],
        [T`Que signifie $Y\geqslant\varepsilon^2$ ?`, T`$|X-E(X)|\geqslant\varepsilon$ : c'est le même événement.`, T`Or $Y\geqslant\varepsilon^2$ équivaut à $|X-E(X)|\geqslant\varepsilon$.`]
      ] },
    { type: "def", titre: "La moyenne se concentre", figure: "concentrationfig",
      texte: T`On répète $n$ fois une expérience, de façon indépendante. $M_n$ est la moyenne des $n$ résultats. La figure montre la loi de $M_n$ : quand $n$ augmente, elle se resserre autour de l'espérance.` },
    { type: "thm", titre: "Écart d'une moyenne à l'espérance", colle: "la majoration de l'écart entre la moyenne de variables indépendantes de même loi et leur espérance",
      enonce: T`Soit $X_1,\ldots,X_n$ indépendantes, de même loi, d'espérance $m$ et de variance $\sigma^2$, et $M_n$ leur moyenne. Pour tout $\varepsilon>0$, $P\big(|M_n-m|\geqslant\varepsilon\big)\leqslant\frac{\sigma^2}{n\,\varepsilon^2}$.`,
      note: T`Le majorant tend vers $0$ quand $n\to+\infty$. La fréquence d'un événement, observée sur un grand nombre d'essais, est donc proche de sa probabilité, avec une forte probabilité.`,
      demo: [
        [T`Calcule l'espérance et la variance de $M_n$.`, T`$E(M_n)=m$ par linéarité. $V(M_n)=\frac{1}{n^2}\times n\sigma^2=\frac{\sigma^2}{n}$, par indépendance.`],
        [T`Applique l'inégalité précédente à $M_n$.`, T`$P\big(|M_n-m|\geqslant\varepsilon\big)\leqslant\frac{V(M_n)}{\varepsilon^2}=\frac{\sigma^2}{n\varepsilon^2}$.`]
      ] },
    { type: "methode", titre: "Combien de mesures ?",
      texte: T`On fixe l'écart $\varepsilon$ et le risque $\alpha$ acceptés. On cherche $n$ tel que le majorant soit inférieur à $\alpha$. Pour une fréquence, on majore $p(1-p)$ par $\frac14$ si $p$ est inconnu.`,
      exemple: T`On veut estimer une proportion $p$ à $0{,}05$ près, avec un risque d'erreur d'au plus $5\,\%$. Combien de personnes interroger ?`,
      etapes: [
        ["Majorer la variance", T`$p(1-p)\leqslant\frac14$ pour $p\in[0\,;\,1]$.`],
        ["Écrire la condition", T`$\frac{1}{4n\times0{,}05^2}\leqslant0{,}05$ équivaut à $n\geqslant\frac{1}{4\times0{,}05^3}=2000$.`],
        ["Interpréter", T`$2000$ personnes suffisent, quelle que soit la taille de la population. L'inégalité est grossière : en réalité, environ $400$ suffisent.`]
      ] },
    { type: "pieges", items: [
      ["Oublier que X doit être positive", T`L'inégalité de Markov est fausse pour une variable qui prend des valeurs négatives.`],
      ["Prendre le majorant pour la probabilité", T`On sait seulement que la probabilité est plus petite. Un majorant supérieur à $1$ n'apprend rien.`],
      ["Croire que le hasard se corrige", T`Après dix piles, la probabilité de face est toujours $\frac12$. La moyenne se rapproche de $\frac12$ parce que les dix premiers lancers pèsent de moins en moins.`]
    ] }
  ],
  atoi: T`On lance $n$ fois une pièce équilibrée. Que donne l'inégalité pour la probabilité que le <strong>nombre</strong> de piles s'écarte de $\frac n2$ d'au moins $100$ ? Cette majoration tend-elle vers $0$ quand $n$ augmente ? Est-ce en contradiction avec la fiche ?`
}
];
