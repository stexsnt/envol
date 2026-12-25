"use strict";
/* Chapitre 1 : raisonnement et ensembles. Sept fiches de cours ; la septième (relations) est réservée à MPSI et MP2I.
   Programmes de première année publiés au BO spécial n° 1 du 11 février 2021 (MPSI et MP2I, PCSI, PTSI).
   Le format des blocs est décrit en tête de js/cours-suites.js. L'arithmétique élémentaire, que les programmes de PCSI
   et de PTSI placent dans cette section, sera traitée dans le chapitre 7. */

const COURS_RAISONNEMENT = [
/* ================================================================== 1.1 */
{
  id: "logique", num: "1.1", titre: "Quantificateurs et négation", court: "Quantificateurs", duree: 35,
  accroche: T`« Tout le monde aime quelqu'un » et « il y a quelqu'un que tout le monde aime » : les mêmes mots, dans un autre ordre, et deux affirmations très différentes. En prépa, l'ordre des mots devient une question de maths.`,
  avant: [["Intervalles", "intervalles"], ["Signe d'une expression", "signes"]],
  vignette: "logique",
  blocs: [
    { type: "def", titre: "Quantificateurs", figure: "quantificateurs",
      texte: T`Soit $P(x)$ une propriété qui dépend d'un élément $x$ d'un ensemble $E$.`,
      formule: T`\forall x\in E,\ P(x)\qquad\exists x\in E,\ P(x)`,
      suite: T`La première phrase dit que $P(x)$ est vraie pour <strong>tout</strong> $x$ de $E$. La seconde dit qu'il existe <strong>au moins un</strong> $x$ de $E$ pour lequel $P(x)$ est vraie. On note $\exists!$ quand il en existe un et un seul.` },
    { type: "def", titre: "Relier deux propriétés",
      texte: T`« $P$ ou $Q$ » est vraie dès que l'une des deux est vraie, et aussi quand les deux le sont. L'implication $P\Rightarrow Q$ n'est fausse que dans un seul cas : $P$ vraie et $Q$ fausse. L'équivalence $P\Leftrightarrow Q$ signifie que $P\Rightarrow Q$ et $Q\Rightarrow P$ sont vraies.` },
    { type: "prop", titre: "Les cinq négations à connaître", items: [
      T`Non$\left(\forall x\in E,\ P(x)\right)$ : $\exists x\in E$, non $P(x)$.`,
      T`Non$\left(\exists x\in E,\ P(x)\right)$ : $\forall x\in E$, non $P(x)$.`,
      T`Non$(P$ et $Q)$ : non $P$ ou non $Q$.`,
      T`Non$(P$ ou $Q)$ : non $P$ et non $Q$.`,
      T`Non$(P\Rightarrow Q)$ : $P$ et non $Q$.`
    ] },
    { type: "thm", titre: "L'ordre des quantificateurs", colle: "le lien entre « il existe un $y$ qui convient à tous les $x$ » et « tout $x$ a un $y$ qui lui convient »",
      enonce: T`Si $\exists y\in F,\ \forall x\in E,\ P(x,y)$, alors $\forall x\in E,\ \exists y\in F,\ P(x,y)$. La réciproque est fausse en général.`,
      note: T`Dans la seconde phrase, $y$ a le droit de dépendre de $x$. Dans la première, non.`,
      demo: [
        [T`On suppose qu'un élément $y_0$ de $F$ convient à tous les $x$. Que faut-il montrer, et pour quel $x$ ?`, T`Il faut montrer que tout $x$ a un $y$ qui lui convient. On prend donc un $x$ quelconque dans $E$, et on lui cherche un $y$.`, T`Supposons qu'il existe $y_0\in F$ tel que $P(x,y_0)$ soit vraie pour tout $x\in E$. Soit $x\in E$. On cherche $y\in F$ tel que $P(x,y)$ soit vraie.`],
        [T`Quel $y$ lui proposer ?`, T`$y=y_0$ : il convient à tous, donc à $x$. Comme $x$ est quelconque, l'implication est démontrée.`, T`On prend $y=y_0$ : $P(x,y_0)$ est vraie. Comme $x$ est quelconque, on a démontré que $\forall x\in E,\ \exists y\in F,\ P(x,y)$.`],
        [T`Réciproque : que donne la propriété « $x<y$ » avec $E=F=\mathbb{R}$ ?`, T`Tout réel $x$ a un $y$ plus grand que lui : $y=x+1$. Mais aucun $y$ n'est plus grand que tous les réels, puisqu'il n'est pas plus grand que lui-même. La réciproque est donc fausse.`, T`<strong>Réciproque.</strong> Prenons $E=F=\mathbb{R}$ et la propriété « $x<y$ ». Pour tout $x$, $y=x+1$ convient. Mais aucun réel $y$ ne vérifie $x<y$ pour tout réel $x$, car il faudrait $y<y$. La réciproque est fausse.`]
      ] },
    { type: "methode", titre: "Nier une phrase quantifiée",
      texte: T`On lit de gauche à droite. Chaque $\forall$ devient $\exists$, chaque $\exists$ devient $\forall$, et on ne nie que la propriété finale.`,
      exemple: T`Nier : $\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\in\mathbb{N},\ \left(n\geqslant N\Rightarrow|u_n|\leqslant\varepsilon\right)$.`,
      etapes: [
        ["Échanger", T`$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\in\mathbb{N}$. Les ensembles ne changent pas : on garde $\varepsilon>0$.`],
        ["Nier la fin", T`La propriété finale est une implication. Sa négation est « $n\geqslant N$ et $|u_n|>\varepsilon$ ».`],
        ["Relire en français", T`Il existe un $\varepsilon$ strictement positif tel que, aussi loin qu'on aille, un terme de la suite dépasse encore $\varepsilon$ en valeur absolue : la suite ne tend pas vers $0$.`]
      ] },
    { type: "pieges", items: [
      ["Les symboles comme abréviations", T`Dans une phrase en français, on écrit « pour tout » et « il existe » en toutes lettres. Les symboles $\forall$ et $\exists$ sont réservés aux phrases écrites entièrement en langage mathématique.`],
      ["La négation d'une implication", T`Ce n'est pas une implication. La négation de « s'il pleut, je prends mon parapluie » est « il pleut et je ne prends pas mon parapluie ».`],
      ["Une lettre qui ne sort pas de sa phrase", T`Après « $\exists x\in E,\ P(x)$ », la lettre $x$ ne désigne encore rien. Pour s'en servir, il faut écrire : « soit $x\in E$ tel que $P(x)$ ».`]
    ] }
  ],
  atoi: T`Soit $f$ une fonction de $\mathbb{R}$ dans $\mathbb{R}$. Écris avec des quantificateurs « $f$ est périodique », puis « $f$ n'est pas périodique ».`
},
/* ================================================================== 1.2 */
{
  id: "raisonnements", num: "1.2", titre: "Choisir un raisonnement", court: "Raisonnements", duree: 40,
  accroche: T`Avant de calculer, il faut choisir par où entrer. Quatre portes suffisent presque toujours : directe, contraposée, absurde, cas par cas. Une cinquième sert quand on ne connaît pas encore la réponse : l'analyse-synthèse.`,
  avant: [["Multiples et diviseurs", "multiples"], ["Équations produit nul", "produit-nul"]],
  vignette: "raisonnements",
  blocs: [
    { type: "def", titre: "Condition nécessaire, condition suffisante", figure: "cartes",
      texte: T`Quand $P\Rightarrow Q$ est vraie, $P$ est une condition <strong>suffisante</strong> pour $Q$, et $Q$ est une condition <strong>nécessaire</strong> pour $P$. La <strong>réciproque</strong> est $Q\Rightarrow P$. La <strong>contraposée</strong> est (non $Q)\Rightarrow$ (non $P)$.`,
      suite: T`Pour démontrer $P\Rightarrow Q$ directement, on suppose $P$ et on montre $Q$.` },
    { type: "thm", titre: "Contraposée", colle: "l'équivalence entre une implication et sa contraposée",
      enonce: T`Une implication $P\Rightarrow Q$ et sa contraposée (non $Q)\Rightarrow$ (non $P)$ sont équivalentes.`,
      note: T`La réciproque, elle, n'a aucun lien avec l'implication de départ : elle peut être vraie ou fausse.`,
      demo: [
        [T`Dans quel cas $P\Rightarrow Q$ est-elle fausse ?`, T`Seulement quand $P$ est vraie et $Q$ fausse.`, T`$P\Rightarrow Q$ n'est fausse que dans un cas : $P$ vraie et $Q$ fausse.`],
        [T`Et la contraposée ?`, T`Seulement quand non $Q$ est vraie et non $P$ fausse, c'est-à-dire quand $Q$ est fausse et $P$ vraie. C'est le même cas : les deux implications sont vraies en même temps et fausses en même temps.`, T`(Non $Q)\Rightarrow$ (non $P)$ n'est fausse que si non $Q$ est vraie et non $P$ fausse, c'est-à-dire si $Q$ est fausse et $P$ vraie. C'est le même cas : les deux implications sont équivalentes.`]
      ] },
    { type: "thm", titre: T`Un exemple par l'absurde`, colle: T`l'irrationalité de $\sqrt{2}$`,
      enonce: T`$\sqrt{2}$ est irrationnel.`,
      demo: [
        [T`On suppose le contraire. Sous quelle forme écrire $\sqrt{2}$ pour avoir le plus d'informations possible ?`, T`Une fraction irréductible : $\sqrt{2}=\frac{p}{q}$ avec $p$ et $q$ dans $\mathbb{N}^*$, sans diviseur commun autre que $1$.`, T`Supposons, par l'absurde, que $\sqrt{2}$ soit rationnel. On l'écrit sous forme irréductible : $\sqrt{2}=\frac{p}{q}$, avec $p$ et $q$ dans $\mathbb{N}^*$.`],
        [T`Que peut-on dire de $p^2$, puis de $p$ ?`, T`$p^2=2q^2$ est pair. Or le carré d'un nombre impair est impair. Donc $p$ est pair : $p=2k$ avec $k\in\mathbb{N}^*$.`],
        [T`Et de $q$ ?`, T`$4k^2=2q^2$ donne $q^2=2k^2$ : $q^2$ est pair, donc $q$ aussi. Alors $2$ divise $p$ et $q$ : la fraction n'était pas irréductible. Cette contradiction montre que $\sqrt{2}$ est irrationnel.`]
      ] },
    { type: "prop", titre: "Quand choisir quoi", items: [
      T`<strong>Contraposée</strong> : quand « non $Q$ » donne plus de prise que $P$. Exemple : si $n^2$ est pair, alors $n$ est pair.`,
      T`<strong>Absurde</strong> : quand la conclusion dit qu'une chose n'existe pas ou est impossible. On suppose le contraire et on cherche une contradiction.`,
      T`<strong>Cas par cas</strong> : quand une valeur absolue, une parité ou un signe change la suite. Les cas doivent couvrir toutes les possibilités.`,
      T`<strong>Équivalence</strong> : on démontre deux implications. On peut aussi enchaîner des équivalences, à condition que chacune soit vraie dans les deux sens.`,
      T`<strong>Réfuter</strong> « pour tout $x$ » : un seul contre-exemple suffit, mais il faut le donner et le vérifier.`
    ] },
    { type: "methode", titre: "Analyse-synthèse",
      texte: T`On cherche tous les objets qui vérifient une condition. <strong>Analyse</strong> : on suppose qu'on en a un et on en déduit ce qu'il est forcément. <strong>Synthèse</strong> : on vérifie que les candidats trouvés conviennent.`,
      exemple: T`Montrer que toute fonction $f$ de $\mathbb{R}$ dans $\mathbb{R}$ s'écrit d'une seule façon $f=g+h$, avec $g$ paire et $h$ impaire.`,
      etapes: [
        ["Analyse", T`Supposons $f=g+h$. Pour tout $x$ : $f(x)=g(x)+h(x)$ et $f(-x)=g(x)-h(x)$. Donc, forcément, $g(x)=\frac{f(x)+f(-x)}{2}$ et $h(x)=\frac{f(x)-f(-x)}{2}$. S'il y a une solution, c'est celle-là : l'unicité est prouvée.`],
        ["Synthèse", T`Définissons $g$ et $h$ par ces formules. $g(-x)=g(x)$, $h(-x)=-h(x)$ et $g(x)+h(x)=f(x)$. Le couple $(g,h)$ convient : l'existence est prouvée.`],
        ["Conclusion", T`Il existe un et un seul couple $(g,h)$ qui convient.`]
      ] },
    { type: "pieges", items: [
      ["Contraposée ou réciproque ?", T`« Si $x>2$, alors $x^2>4$ » est vraie. Sa contraposée, « si $x^2\leqslant4$, alors $x\leqslant2$ », aussi. Sa réciproque est fausse : $x=-3$.`],
      ["Un absurde pour rien", T`Si tu supposes non $Q$ et que tu démontres directement non $P$ sans te servir de $P$, tu as fait une contraposée. Rédige-la comme telle.`],
      ["S'arrêter à l'analyse", T`L'analyse donne des candidats, pas des solutions. Quand on élève une équation au carré, par exemple, certains candidats ne conviennent pas.`]
    ] }
  ],
  atoi: T`Soit $a\geqslant0$ un réel tel que $a\leqslant\varepsilon$ pour tout $\varepsilon>0$. Démontre que $a=0$ de deux façons : par l'absurde, puis en rédigeant une contraposée.`
},
/* ================================================================== 1.3 */
{
  id: "recurrences", num: "1.3", titre: "Récurrence simple, double, forte", court: "Récurrences", duree: 40,
  accroche: T`La récurrence de terminale s'appuie sur le cran d'avant. Parfois un cran ne suffit pas : il en faut deux, ou tous ceux qui précèdent.`,
  avant: [["Démontrer par récurrence", "recurrence"], ["Calculer les termes d'une suite", "suites-calcul"]],
  vignette: "recurrences",
  blocs: [
    { type: "def", titre: "Trois principes", figure: "monnaie",
      texte: T`Soit $n_0\in\mathbb{N}$ et $P(n)$ une propriété définie pour tout entier $n\geqslant n_0$. Pour conclure que $P(n)$ est vraie pour tout $n\geqslant n_0$, il suffit de démontrer l'initialisation et l'hérédité de l'une de ces trois récurrences.` },
    { type: "prop", titre: "Ce qu'il faut démontrer", items: [
      T`<strong>Simple.</strong> $P(n_0)$ est vraie et, pour tout $n\geqslant n_0$, $P(n)\Rightarrow P(n+1)$.`,
      T`<strong>Double.</strong> $P(n_0)$ et $P(n_0+1)$ sont vraies et, pour tout $n\geqslant n_0$, ($P(n)$ et $P(n+1))\Rightarrow P(n+2)$.`,
      T`<strong>Forte.</strong> $P(n_0)$ est vraie et, pour tout $n\geqslant n_0$, ($P(n_0)$ et … et $P(n))\Rightarrow P(n+1)$.`
    ], note: T`Les trois se valent : une récurrence double sur $P(n)$ est une récurrence simple sur la propriété « $P(n)$ et $P(n+1)$ ».` },
    { type: "thm", mpsi: true, titre: "D'où vient la récurrence", colle: T`le principe de récurrence, à partir de l'existence d'un plus petit élément dans toute partie non vide de $\mathbb{N}$`,
      enonce: T`Toute partie non vide de $\mathbb{N}$ admet un plus petit élément. On en déduit le principe de récurrence.`,
      note: T`La première phrase est admise : la construction de $\mathbb{N}$ est hors programme.`,
      demo: [
        [T`On suppose l'initialisation et l'hérédité vraies. Quel ensemble étudier pour raisonner par l'absurde ?`, T`L'ensemble $A$ des entiers $n\geqslant n_0$ pour lesquels $P(n)$ est fausse. Supposons $A$ non vide : il a un plus petit élément $m$.`, T`Supposons $P(n_0)$ vraie et $P(n)\Rightarrow P(n+1)$ pour tout $n\geqslant n_0$. Soit $A$ l'ensemble des entiers $n\geqslant n_0$ pour lesquels $P(n)$ est fausse. Supposons, par l'absurde, $A$ non vide : il admet un plus petit élément $m$.`],
        [T`Que peut-on dire de $P(m-1)$ ?`, T`$P(n_0)$ est vraie, donc $m\neq n_0$ et $m-1\geqslant n_0$. Comme $m$ est le plus petit élément de $A$, $m-1\notin A$ : $P(m-1)$ est vraie.`],
        [T`Où est la contradiction ?`, T`Par hérédité, $P(m)$ est vraie, alors que $m\in A$. Donc $A$ est vide : $P(n)$ est vraie pour tout $n\geqslant n_0$.`]
      ] },
    { type: "thm", titre: "Inégalité de Bernoulli", colle: "l'inégalité de Bernoulli",
      enonce: T`Soit $x\geqslant-1$ un réel. Pour tout $n\in\mathbb{N}$, $(1+x)^n\geqslant1+nx$.`,
      demo: [
        [T`Quelle propriété pose-t-on ? Est-elle vraie au premier rang ?`, T`$P(n)$ : « $(1+x)^n\geqslant1+nx$ », où $x$ est fixé. Pour $n=0$, les deux membres valent $1$.`, T`On fixe $x\geqslant-1$ et on note $P(n)$ : « $(1+x)^n\geqslant1+nx$ ». Pour $n=0$, les deux membres valent $1$ : $P(0)$ est vraie.`],
        [T`Hérédité : où se sert-on de l'hypothèse $x\geqslant-1$ ?`, T`Soit $n\in\mathbb{N}$ tel que $P(n)$ soit vraie. On multiplie par $1+x$, qui est positif ou nul : $(1+x)^{n+1}\geqslant(1+nx)(1+x)$.`],
        [T`Comment retrouver $1+(n+1)x$ ?`, T`On développe : $(1+nx)(1+x)=1+(n+1)x+nx^2\geqslant1+(n+1)x$, car $nx^2\geqslant0$. Donc $P(n+1)$ est vraie, et $P(n)$ est vraie pour tout $n\in\mathbb{N}$.`]
      ] },
    { type: "thm", titre: "Un exemple de récurrence forte",
      enonce: T`Tout entier $n\geqslant2$ est premier ou produit de nombres premiers.`,
      note: T`Cette démonstration sert ici d'exemple. En PCSI et en PTSI, elle n'est pas à connaître.`,
      demo: [
        [T`Pourquoi le cran d'avant ne suffit-il pas ?`, T`Les diviseurs de $n+1$ n'ont aucun rapport avec ceux de $n$. On suppose donc la propriété vraie pour <strong>tous</strong> les entiers de $2$ à $n$.`, T`<strong>Initialisation.</strong> $2$ est premier. <strong>Hérédité.</strong> Soit $n\geqslant2$. Supposons la propriété vraie pour tous les entiers de $2$ à $n$.`],
        [T`Comment traiter $n+1$ ?`, T`S'il est premier, c'est fini. Sinon $n+1=ab$ avec $a$ et $b$ entre $2$ et $n$ : chacun est premier ou produit de nombres premiers, donc $n+1$ est un produit de nombres premiers.`]
      ] },
    { type: "methode", titre: "Choisir la bonne récurrence",
      texte: T`On regarde ce que demande le passage au rang suivant : un terme, les deux précédents, ou un rang qu'on ne connaît pas d'avance.`,
      exemple: T`Soit $u_0=2$, $u_1=3$ et $u_{n+2}=3u_{n+1}-2u_n$. Montrer que $u_n=1+2^n$ pour tout $n\in\mathbb{N}$.`,
      etapes: [
        ["Choisir", T`$u_{n+2}$ dépend des deux termes précédents : récurrence double.`],
        ["Initialisation, deux rangs", T`$1+2^0=2=u_0$ et $1+2^1=3=u_1$.`],
        ["Hérédité", T`Soit $n\in\mathbb{N}$ tel que $u_n=1+2^n$ et $u_{n+1}=1+2^{n+1}$. Alors $u_{n+2}=3(1+2^{n+1})-2(1+2^n)=1+2\times2^{n+1}=1+2^{n+2}$, car $2\times2^n=2^{n+1}$.`],
        ["Conclusion", T`Par récurrence double, $u_n=1+2^n$ pour tout $n\in\mathbb{N}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la seconde initialisation", T`Dans une récurrence double, $P(n_0)$ seule ne lance rien : l'hérédité a besoin de deux rangs pour démarrer.`],
      ["Supposer ce qu'on veut démontrer", T`« Supposons $P(n)$ vraie pour tout $n$ » : il n'y a plus rien à démontrer. Écris « Soit $n\geqslant n_0$ tel que $P(n)$ soit vraie ».`],
      ["Une hérédité qui casse au premier pas", T`L'hérédité doit marcher pour <strong>tout</strong> $n\geqslant n_0$, y compris le premier. Si elle utilise trois éléments différents, vérifie qu'ils existent quand $n=n_0$.`]
    ] }
  ],
  atoi: T`On dispose de pièces de $4$ et de $5$. Montre que toute somme entière supérieure ou égale à $12$ peut se payer avec ces pièces.`
},
/* ================================================================== 1.4 */
{
  id: "ensembles", num: "1.4", titre: "Ensembles et parties", court: "Ensembles", duree: 40,
  accroche: T`Un ensemble est connu dès qu'on connaît ses éléments. Pour démontrer que deux ensembles sont égaux, il n'y a donc qu'une chose à faire : prendre un élément et le suivre.`,
  avant: [["Intervalles", "intervalles"], ["Dénombrement", "denombrement"]],
  vignette: "ensembles",
  blocs: [
    { type: "def", titre: "Opérations", figure: "venn",
      texte: T`Soit $A$ et $B$ deux parties de $E$. $A\cap B$ : les éléments de $A$ <strong>et</strong> de $B$. $A\cup B$ : les éléments de $A$ <strong>ou</strong> de $B$. $A\setminus B$ : ceux de $A$ qui ne sont pas dans $B$. $\overline{A}=E\setminus A$ : le complémentaire de $A$ dans $E$.`,
      suite: T`$A\subset B$ signifie : pour tout $x\in A$, $x\in B$. Et $A=B$ signifie $A\subset B$ et $B\subset A$.` },
    { type: "def", titre: "Parties, produit, partition",
      texte: T`$\mathcal{P}(E)$ est l'ensemble des parties de $E$ : $X\in\mathcal{P}(E)$ équivaut à $X\subset E$. $E\times F$ est l'ensemble des couples $(x,y)$ avec $x\in E$ et $y\in F$. Une <strong>partition</strong> de $E$ est un ensemble de parties de $E$, non vides et deux à deux disjointes, dont la réunion est $E$.` },
    { type: "thm", titre: "Lois de De Morgan", colle: "les lois de De Morgan",
      enonce: T`$\overline{A\cup B}=\overline{A}\cap\overline{B}$ et $\overline{A\cap B}=\overline{A}\cup\overline{B}$.`,
      demo: [
        [T`Soit $x\in E$. Que signifie $x\in\overline{A\cup B}$ ?`, T`$x$ n'est pas dans $A\cup B$ : on n'a pas « $x\in A$ ou $x\in B$ ». En niant ce « ou » : $x\notin A$ et $x\notin B$.`, T`Soit $x\in E$. $x\in\overline{A\cup B}$ équivaut à la négation de « $x\in A$ ou $x\in B$ », c'est-à-dire à « $x\notin A$ et $x\notin B$ ».`],
        [T`Que reconnais-tu ?`, T`« $x\in\overline{A}$ et $x\in\overline{B}$ », c'est-à-dire $x\in\overline{A}\cap\overline{B}$. On a raisonné par équivalences : les deux ensembles ont les mêmes éléments.`, T`C'est « $x\in\overline{A}$ et $x\in\overline{B}$ », c'est-à-dire $x\in\overline{A}\cap\overline{B}$. Les deux ensembles ont les mêmes éléments : ils sont égaux.`],
        [T`Comment obtenir la seconde loi sans tout refaire ?`, T`On applique la première à $\overline{A}$ et $\overline{B}$ : $\overline{\overline{A}\cup\overline{B}}=A\cap B$. On passe au complémentaire des deux côtés : $\overline{A}\cup\overline{B}=\overline{A\cap B}$.`]
      ] },
    { type: "thm", titre: "Nombre de parties", colle: T`le nombre de parties d'un ensemble à $n$ éléments`,
      enonce: T`Si $E$ a $n$ éléments, alors $\mathcal{P}(E)$ a $2^n$ éléments.`,
      demo: [
        [T`On raisonne par récurrence sur $n$. Que se passe-t-il pour $n=0$ ?`, T`$E=\varnothing$ a une seule partie, $\varnothing$ elle-même, et $2^0=1$.`, T`Par récurrence sur $n$. Si $n=0$, $E=\varnothing$ a une seule partie, $\varnothing$, et $2^0=1$.`],
        [T`Soit $E$ à $n+1$ éléments et $a\in E$. Comment trier ses parties ?`, T`Celles qui ne contiennent pas $a$ sont les parties de $E\setminus\{a\}$, qui a $n$ éléments : il y en a $2^n$.`, T`Soit $n\in\mathbb{N}$ tel que la propriété soit vraie, $E$ un ensemble à $n+1$ éléments et $a\in E$. Les parties de $E$ qui ne contiennent pas $a$ sont celles de $E\setminus\{a\}$ : il y en a $2^n$.`],
        [T`Et celles qui contiennent $a$ ?`, T`Chacune s'écrit d'une seule façon $X\cup\{a\}$, avec $X$ une partie de $E\setminus\{a\}$ : il y en a aussi $2^n$. Au total, $2^n+2^n=2^{n+1}$ parties.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ et $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$.`,
      T`$A\subset B$, $A\cap B=A$ et $A\cup B=B$ sont trois façons de dire la même chose.`,
      T`<strong>Fonction indicatrice</strong> de $A$ : $1_A(x)=1$ si $x\in A$, et $1_A(x)=0$ sinon. $A=B$ si et seulement si $1_A=1_B$.`,
      T`$1_{A\cap B}=1_A1_B$, $1_{\overline{A}}=1-1_A$ et $1_{A\cup B}=1_A+1_B-1_A1_B$.`
    ] },
    { type: "methode", titre: "Démontrer une égalité d'ensembles",
      texte: T`Double inclusion : on prend un élément quelconque du premier ensemble, on montre qu'il est dans le second, puis on recommence dans l'autre sens.`,
      exemple: T`Montrer que $A\setminus(A\setminus B)=A\cap B$.`,
      etapes: [
        ["Première inclusion", T`Soit $x\in A\setminus(A\setminus B)$. Alors $x\in A$ et $x\notin A\setminus B$. Si $x$ n'était pas dans $B$, il serait dans $A\setminus B$ : impossible. Donc $x\in B$, et $x\in A\cap B$.`],
        ["Seconde inclusion", T`Soit $x\in A\cap B$. Alors $x\in A$ et, comme $x\in B$, $x\notin A\setminus B$. Donc $x\in A\setminus(A\setminus B)$.`],
        ["Conclusion", T`Les deux inclusions donnent l'égalité.`]
      ] },
    { type: "pieges", items: [
      [T`Confondre $\in$ et $\subset$`, T`Si $E=\{1,2\}$ : $1\in E$, $\{1\}\subset E$ et $\{1\}\in\mathcal{P}(E)$. Mais $\{1\}\in E$ est faux.`],
      ["Oublier l'ensemble vide", T`$\varnothing$ est une partie de tout ensemble. Pour montrer qu'un ensemble $A$ est vide, on suppose souvent qu'il contient un élément et on cherche une contradiction.`],
      ["Simplifier comme avec des nombres", T`$A\cup B=A\cup C$ n'entraîne pas $B=C$ : prends $A=E$. On ne « soustrait » pas un ensemble.`]
    ] }
  ],
  atoi: T`Soit $A$ et $B$ deux parties de $E$. Montre que $A\cup B=A\cap B$ si et seulement si $A=B$.`
},
/* ================================================================== 1.5 */
{
  id: "applications", num: "1.5", titre: "Applications, images et images réciproques", court: "Applications", duree: 45,
  accroche: T`Au lycée, une fonction était une formule. Une application, c'est un ensemble de départ, un ensemble d'arrivée et une règle. Change un seul des trois, et ce n'est plus la même.`,
  avant: [["Images et antécédents", "images"], ["Fonctions de référence", "reference"], ["Résolution graphique", "resolution-graphique"]],
  vignette: "applications",
  blocs: [
    { type: "def", titre: "Application, composée",
      texte: T`Une application $f:E\to F$ associe à chaque élément $x$ de $E$ un et un seul élément $f(x)$ de $F$. L'ensemble des applications de $E$ dans $F$ se note $\mathcal{F}(E,F)$ ou $F^E$. Si $g:F\to G$, la <strong>composée</strong> $g\circ f:E\to G$ est définie par $(g\circ f)(x)=g(f(x))$.`,
      suite: T`$\mathrm{Id}_E$ est l'application $x\mapsto x$ de $E$ dans $E$. La <strong>restriction</strong> de $f$ à une partie $A$ de $E$ est l'application de $A$ dans $F$ qui suit la même règle.` },
    { type: "def", titre: "Image directe, image réciproque", figure: "images",
      texte: T`Soit $f:E\to F$, $A\subset E$ et $B\subset F$.`,
      formule: [T`f(A)=\{f(x),\ x\in A\}`, T`f^{-1}(B)=\{x\in E,\ f(x)\in B\}`],
      suite: T`$f(A)$ est une partie de $F$, $f^{-1}(B)$ une partie de $E$. La notation $f^{-1}(B)$ a toujours un sens, même quand $f$ n'a pas de réciproque.` },
    { type: "thm", titre: "Image réciproque et opérations", colle: "l'image réciproque d'une réunion et d'une intersection",
      enonce: T`Pour toutes parties $B$ et $B'$ de $F$, $f^{-1}(B\cup B')=f^{-1}(B)\cup f^{-1}(B')$ et $f^{-1}(B\cap B')=f^{-1}(B)\cap f^{-1}(B')$.`,
      demo: [
        [T`Soit $x\in E$. Que signifie $x\in f^{-1}(B\cap B')$ ?`, T`$f(x)\in B\cap B'$, c'est-à-dire $f(x)\in B$ et $f(x)\in B'$.`, T`Soit $x\in E$. $x\in f^{-1}(B\cap B')$ équivaut à $f(x)\in B\cap B'$, c'est-à-dire à $f(x)\in B$ et $f(x)\in B'$.`],
        [T`Comment revenir à des images réciproques ?`, T`$x\in f^{-1}(B)$ et $x\in f^{-1}(B')$, c'est-à-dire $x\in f^{-1}(B)\cap f^{-1}(B')$. Toutes les étapes sont des équivalences. Pour la réunion, on remplace chaque « et » par « ou ».`]
      ] },
    { type: "thm", titre: "Image directe et opérations", colle: "l'image directe d'une réunion et d'une intersection, avec un contre-exemple",
      enonce: T`Pour toutes parties $A$ et $A'$ de $E$, $f(A\cup A')=f(A)\cup f(A')$ et $f(A\cap A')\subset f(A)\cap f(A')$. Cette dernière inclusion peut être stricte.`,
      demo: [
        [T`Pour l'intersection : soit $y\in f(A\cap A')$. Que peut-on écrire ?`, T`Il existe $x\in A\cap A'$ tel que $y=f(x)$. Comme $x\in A$, $y\in f(A)$. Comme $x\in A'$, $y\in f(A')$. Donc $y\in f(A)\cap f(A')$.`, T`<strong>Intersection.</strong> Soit $y\in f(A\cap A')$. Il existe $x\in A\cap A'$ tel que $y=f(x)$. Comme $x\in A$, $y\in f(A)$. Comme $x\in A'$, $y\in f(A')$. Donc $y\in f(A)\cap f(A')$.`],
        [T`Pourquoi ne peut-on pas remonter ?`, T`Si $y\in f(A)\cap f(A')$, il a un antécédent dans $A$ et un antécédent dans $A'$, mais ce n'est pas forcément le même. Avec $f:x\mapsto x^2$ sur $\mathbb{R}$, $A=\{-1\}$ et $A'=\{1\}$ : $f(A\cap A')=\varnothing$, alors que $f(A)\cap f(A')=\{1\}$.`, T`L'inclusion peut être stricte : avec $f:x\mapsto x^2$ sur $\mathbb{R}$, $A=\{-1\}$ et $A'=\{1\}$, $f(A\cap A')=f(\varnothing)=\varnothing$, alors que $f(A)\cap f(A')=\{1\}$.`],
        [T`Et pour la réunion ?`, T`$y\in f(A\cup A')$ équivaut à : il existe $x$ dans $A$ ou dans $A'$ tel que $y=f(x)$, c'est-à-dire $y\in f(A)$ ou $y\in f(A')$.`, T`<strong>Réunion.</strong> $y\in f(A\cup A')$ équivaut à : il existe $x$ dans $A$ ou dans $A'$ tel que $y=f(x)$, c'est-à-dire $y\in f(A)$ ou $y\in f(A')$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$h\circ(g\circ f)=(h\circ g)\circ f$, mais en général $g\circ f\neq f\circ g$, même quand les deux existent.`,
      T`Si $f:E\to F$, alors $f\circ\mathrm{Id}_E=f$ et $\mathrm{Id}_F\circ f=f$.`,
      T`$A\subset f^{-1}(f(A))$ et $f(f^{-1}(B))\subset B$. Aucune des deux n'est une égalité en général.`
    ] },
    { type: "methode", titre: "Calculer une image directe, une image réciproque",
      texte: T`Image directe : on cherche toutes les valeurs prises. Image réciproque : on résout $f(x)\in B$, d'inconnue $x$.`,
      exemple: T`Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto x^2-2x$. Déterminer $f([0\,;\,3])$ et $f^{-1}([0\,;\,3])$.`,
      etapes: [
        ["Transformer", T`$f(x)=(x-1)^2-1$.`],
        ["Image directe", T`Si $0\leqslant x\leqslant3$, alors $-1\leqslant x-1\leqslant2$, donc $0\leqslant(x-1)^2\leqslant4$ et $-1\leqslant f(x)\leqslant3$. Réciproquement, si $-1\leqslant y\leqslant3$, le réel $x=1+\sqrt{y+1}$ est dans $[1\,;\,3]$ et $f(x)=y$. Donc $f([0\,;\,3])=[-1\,;\,3]$.`],
        ["Image réciproque", T`$0\leqslant f(x)\leqslant3$ équivaut à $1\leqslant(x-1)^2\leqslant4$, c'est-à-dire à $1\leqslant|x-1|\leqslant2$. Donc $f^{-1}([0\,;\,3])=[-1\,;\,0]\cup[2\,;\,3]$.`]
      ] },
    { type: "pieges", items: [
      [T`Lire $f^{-1}(B)$ comme une réciproque`, T`$f^{-1}(B)$ est un ensemble d'antécédents. Écrire $f^{-1}(y)$ pour un élément $y$ suppose que $f$ est bijective.`],
      ["Se contenter des bornes", T`$f([a\,;\,b])$ n'est pas toujours l'intervalle entre $f(a)$ et $f(b)$ : si $f$ n'est pas monotone, il faut étudier ses variations.`],
      [T`Confondre $f$ et $f(x)$`, T`$f$ est l'application, $f(x)$ est un élément de $F$. On dit « la fonction $f$ », pas « la fonction $f(x)$ ».`]
    ] }
  ],
  atoi: T`Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto\sin(x)$. Détermine $f([0\,;\,\pi])$, $f^{-1}(\{0\})$ et $f\left(f^{-1}([2\,;\,3])\right)$.`
},
/* ================================================================== 1.6 */
{
  id: "bijections", num: "1.6", titre: "Injections, surjections, bijections", court: "Bijections", duree: 45,
  accroche: T`Combien l'équation $f(x)=y$ a-t-elle de solutions ? Jamais plus d'une : $f$ est injective. Toujours au moins une : $f$ est surjective. Toujours exactement une : on peut revenir en arrière.`,
  avant: [["Images et antécédents", "images"], ["Continuité, valeurs intermédiaires", "continuite-tvi"]],
  vignette: "bijections",
  blocs: [
    { type: "def", titre: "Injective, surjective, bijective", figure: "antecedents",
      texte: T`Soit $f:E\to F$. $f$ est <strong>injective</strong> si, pour tous $x$ et $x'$ de $E$, $f(x)=f(x')\Rightarrow x=x'$. $f$ est <strong>surjective</strong> si, pour tout $y\in F$, il existe $x\in E$ tel que $y=f(x)$. $f$ est <strong>bijective</strong> si elle est injective et surjective.` },
    { type: "def", titre: "Réciproque",
      texte: T`Si $f:E\to F$ est bijective, sa réciproque $f^{-1}:F\to E$ associe à chaque $y\in F$ son unique antécédent. Pour tous $x\in E$ et $y\in F$ :`,
      formule: T`y=f(x)\iff x=f^{-1}(y)` },
    { type: "thm", titre: "Composer", colle: "la composée de deux injections, de deux surjections, de deux bijections",
      enonce: T`Soit $f:E\to F$ et $g:F\to G$. Si $f$ et $g$ sont injectives, $g\circ f$ aussi. De même pour surjectives, et pour bijectives. Dans ce dernier cas, $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$.`,
      demo: [
        [T`Injectivité : par quelle égalité commencer ?`, T`Soit $x$ et $x'$ dans $E$ tels que $g(f(x))=g(f(x'))$. $g$ est injective, donc $f(x)=f(x')$. $f$ est injective, donc $x=x'$.`, T`<strong>Injections.</strong> Soit $x$ et $x'$ dans $E$ tels que $g(f(x))=g(f(x'))$. $g$ est injective, donc $f(x)=f(x')$. $f$ est injective, donc $x=x'$.`],
        [T`Surjectivité : par quel élément commencer ?`, T`Soit $z\in G$. $g$ est surjective : il existe $y\in F$ tel que $z=g(y)$. $f$ est surjective : il existe $x\in E$ tel que $y=f(x)$. Alors $z=g(f(x))$.`, T`<strong>Surjections.</strong> Soit $z\in G$. $g$ est surjective : il existe $y\in F$ tel que $z=g(y)$. $f$ est surjective : il existe $x\in E$ tel que $y=f(x)$. Alors $z=g(f(x))$.`],
        [T`Bijectivité : comment trouver la réciproque ?`, T`Les deux points précédents montrent que $g\circ f$ est bijective. De plus, $z=g(f(x))$ équivaut à $f(x)=g^{-1}(z)$, puis à $x=f^{-1}(g^{-1}(z))$.`, T`<strong>Bijections.</strong> $g\circ f$ est injective et surjective d'après ce qui précède. De plus, $z=g(f(x))$ équivaut à $f(x)=g^{-1}(z)$, puis à $x=f^{-1}(g^{-1}(z))$ : la réciproque est $f^{-1}\circ g^{-1}$.`]
      ] },
    { type: "thm", titre: "Reconnaître une bijection", colle: T`la caractérisation d'une bijection par l'existence de $g$ telle que $g\circ f=\mathrm{Id}_E$ et $f\circ g=\mathrm{Id}_F$`,
      enonce: T`$f:E\to F$ est bijective si et seulement s'il existe $g:F\to E$ telle que $g\circ f=\mathrm{Id}_E$ et $f\circ g=\mathrm{Id}_F$. Dans ce cas, $g=f^{-1}$.`,
      demo: [
        [T`Sens direct : quelle application $g$ proposer ?`, T`$g=f^{-1}$. Par définition de l'antécédent, $f^{-1}(f(x))=x$ pour tout $x\in E$ et $f(f^{-1}(y))=y$ pour tout $y\in F$.`, T`<strong>Sens direct.</strong> Si $f$ est bijective, $g=f^{-1}$ convient : $f^{-1}(f(x))=x$ pour tout $x\in E$ et $f(f^{-1}(y))=y$ pour tout $y\in F$.`],
        [T`Réciproque : laquelle des deux égalités donne l'injectivité ?`, T`$g\circ f=\mathrm{Id}_E$ : si $f(x)=f(x')$, on applique $g$ et on obtient $x=x'$. Donc $f$ est injective.`, T`<strong>Réciproque.</strong> Supposons qu'une telle application $g$ existe. Si $f(x)=f(x')$, en appliquant $g$ on obtient $x=x'$ : $f$ est injective.`],
        [T`Et la surjectivité ?`, T`$f\circ g=\mathrm{Id}_F$ : pour tout $y\in F$, $y=f(g(y))$, donc $g(y)$ est un antécédent de $y$. C'est le seul, puisque $f$ est injective : $g(y)=f^{-1}(y)$.`, T`Pour tout $y\in F$, $y=f(g(y))$ : $g(y)$ est un antécédent de $y$, et $f$ est surjective. Elle est donc bijective, et l'unique antécédent de $y$ est $g(y)$ : $g=f^{-1}$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Si $g\circ f$ est injective, alors $f$ est injective. Si $g\circ f$ est surjective, alors $g$ est surjective.`,
      T`$f:E\to F$ est surjective si et seulement si $f(E)=F$. Toute injection $f:E\to F$ définit une bijection de $E$ sur $f(E)$.`,
      T`Une fonction strictement monotone sur une partie de $\mathbb{R}$ est injective. La réciproque est fausse.`,
      T`Si $f$ est bijective, l'image réciproque de $B$ par $f$ est aussi l'image directe de $B$ par $f^{-1}$ : la notation $f^{-1}(B)$ n'est pas ambiguë.`
    ] },
    { type: "methode", titre: "Montrer qu'une application est bijective",
      texte: T`On fixe $y$ dans l'ensemble d'arrivée et on résout $y=f(x)$. Une seule solution dans l'ensemble de départ, pour chaque $y$ : $f$ est bijective, et cette solution est $f^{-1}(y)$.`,
      exemple: T`$f:\mathbb{R}\setminus\{2\}\to\mathbb{R}\setminus\{3\}$, $x\mapsto\frac{3x+1}{x-2}$.`,
      etapes: [
        ["Résoudre", T`Soit $y\neq3$ et $x\neq2$. $y=\frac{3x+1}{x-2}$ équivaut à $xy-2y=3x+1$, puis à $x(y-3)=2y+1$, et enfin à $x=\frac{2y+1}{y-3}$, car $y\neq3$.`],
        ["Vérifier l'ensemble de départ", T`$\frac{2y+1}{y-3}=2$ donnerait $2y+1=2y-6$ : impossible. La solution trouvée est bien dans $\mathbb{R}\setminus\{2\}$.`],
        ["Conclure", T`Chaque $y\neq3$ a un seul antécédent : $f$ est bijective et $f^{-1}(y)=\frac{2y+1}{y-3}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier les ensembles", T`« $x\mapsto x^2$ est-elle injective ? » n'a pas de réponse. De $\mathbb{R}$ dans $\mathbb{R}$, non. De $\mathbb{R}_+$ dans $\mathbb{R}$, oui.`],
      ["Écrire l'injectivité à l'envers", T`« $x=x'\Rightarrow f(x)=f(x')$ » est vrai pour toutes les applications. L'injectivité part de l'égalité des images.`],
      [T`Écrire $f^{-1}(y)$ trop tôt`, T`Avant d'avoir démontré que $f$ est bijective, $f^{-1}(y)$ ne désigne rien.`]
    ] }
  ],
  atoi: T`Soit $f:\mathbb{N}\to\mathbb{N}$, $n\mapsto2n$, et $g:\mathbb{N}\to\mathbb{N}$ définie par $g(n)=\frac{n}{2}$ si $n$ est pair et $g(n)=\frac{n-1}{2}$ sinon. Calcule $g\circ f$ et $f\circ g$. Que peux-tu dire de $f$ et de $g$ ?`
},
/* ================================================================== 1.7 */
{
  id: "relations", num: "1.7", mpsi: true, titre: "Relations d'équivalence, relations d'ordre", court: "Relations", duree: 40,
  accroche: T`Dire que deux entiers « ont le même reste » ou qu'un ensemble « est inclus » dans un autre, c'est comparer des objets. Deux familles de comparaisons reviennent partout : celles qui rangent par paquets, et celles qui rangent dans l'ordre.`,
  avant: [["Congruences", "congruences"], ["Multiples et diviseurs", "multiples"]],
  vignette: "relations",
  blocs: [
    { type: "def", titre: "Relation d'équivalence", figure: "classes",
      texte: T`Une relation $\mathcal{R}$ sur $E$ est une <strong>relation d'équivalence</strong> si elle est réflexive : $x\,\mathcal{R}\,x$ ; symétrique : $x\,\mathcal{R}\,y\Rightarrow y\,\mathcal{R}\,x$ ; et transitive : $x\,\mathcal{R}\,y$ et $y\,\mathcal{R}\,z$ entraînent $x\,\mathcal{R}\,z$. La <strong>classe</strong> de $x$ est l'ensemble des éléments en relation avec $x$ :`,
      formule: T`\mathrm{cl}(x)=\{y\in E,\ x\,\mathcal{R}\,y\}` },
    { type: "def", titre: "Relation d'ordre",
      texte: T`Une <strong>relation d'ordre</strong> est réflexive, transitive et <strong>antisymétrique</strong> : $x\,\mathcal{R}\,y$ et $y\,\mathcal{R}\,x$ entraînent $x=y$. L'ordre est <strong>total</strong> si deux éléments quelconques sont toujours comparables. Sinon, il est partiel.` },
    { type: "thm", titre: "Les classes forment une partition", colle: "les classes d'équivalence forment une partition",
      enonce: T`Soit $\mathcal{R}$ une relation d'équivalence sur $E$. Les classes d'équivalence forment une partition de $E$.`,
      demo: [
        [T`Les classes sont-elles non vides ? Recouvrent-elles $E$ ?`, T`Oui : par réflexivité, $x\in\mathrm{cl}(x)$ pour tout $x\in E$. Chaque classe est non vide et tout élément est dans une classe.`, T`Par réflexivité, $x\in\mathrm{cl}(x)$ pour tout $x\in E$ : les classes sont non vides et leur réunion est $E$.`],
        [T`Que faut-il montrer si deux classes $\mathrm{cl}(x)$ et $\mathrm{cl}(y)$ ont un élément commun $z$ ?`, T`Qu'elles sont égales. On a $x\,\mathcal{R}\,z$ et $y\,\mathcal{R}\,z$, donc $z\,\mathcal{R}\,y$ par symétrie, et $x\,\mathcal{R}\,y$ par transitivité.`, T`Supposons que $\mathrm{cl}(x)$ et $\mathrm{cl}(y)$ aient un élément commun $z$. Alors $x\,\mathcal{R}\,z$ et $y\,\mathcal{R}\,z$, donc $z\,\mathcal{R}\,y$ par symétrie, et $x\,\mathcal{R}\,y$ par transitivité.`],
        [T`Comment en déduire l'égalité des classes ?`, T`Soit $t\in\mathrm{cl}(y)$ : $x\,\mathcal{R}\,y$ et $y\,\mathcal{R}\,t$, donc $x\,\mathcal{R}\,t$ et $t\in\mathrm{cl}(x)$. Donc $\mathrm{cl}(y)\subset\mathrm{cl}(x)$, et de même dans l'autre sens. Deux classes distinctes sont donc disjointes.`]
      ] },
    { type: "thm", titre: "Congruence modulo n", colle: T`la congruence modulo $n$ est une relation d'équivalence, compatible avec le produit`,
      enonce: T`Soit $n\in\mathbb{N}^*$. La relation $a\equiv b\ [n]$, qui signifie que $n$ divise $b-a$, est une relation d'équivalence sur $\mathbb{Z}$. Si $a\equiv b\ [n]$ et $c\equiv d\ [n]$, alors $ac\equiv bd\ [n]$.`,
      demo: [
        [T`Vérifie les trois propriétés.`, T`$n$ divise $a-a=0$. Si $n$ divise $b-a$, il divise $a-b$. Si $n$ divise $b-a$ et $c-b$, il divise leur somme $c-a$.`, T`<strong>Équivalence.</strong> $n$ divise $a-a=0$ : réflexivité. Si $n$ divise $b-a$, il divise $a-b$ : symétrie. Si $n$ divise $b-a$ et $c-b$, il divise leur somme $c-a$ : transitivité.`],
        [T`Pour le produit, comment faire apparaître $b-a$ et $d-c$ dans $bd-ac$ ?`, T`On ajoute et on retranche $ad$ : $bd-ac=(b-a)d+a(d-c)$. $n$ divise les deux termes, donc leur somme.`, T`<strong>Produit.</strong> $bd-ac=(b-a)d+a(d-c)$. $n$ divise $b-a$ et $d-c$, donc il divise $bd-ac$.`]
      ] },
    { type: "prop", titre: "Exemples de référence", items: [
      T`Équivalence : la congruence modulo $2\pi$ sur $\mathbb{R}$, « avoir la même image par $f$ » sur l'ensemble de départ de $f$.`,
      T`Ordre total : $\leqslant$ sur $\mathbb{R}$.`,
      T`Ordres partiels : $\subset$ sur $\mathcal{P}(E)$ dès que $E$ a au moins deux éléments, « divise » sur $\mathbb{N}^*$.`,
      T`Pour un ordre partiel, deux éléments peuvent n'être comparables dans aucun sens : pour « divise », c'est le cas de $2$ et de $3$.`
    ] },
    { type: "methode", titre: "Décrire les classes d'une relation",
      texte: T`Si la relation s'écrit « $f(x)=f(y)$ », c'est une relation d'équivalence, et la classe de $x$ est l'ensemble des solutions $y$ de $f(y)=f(x)$.`,
      exemple: T`Sur $\mathbb{R}$, $x\,\mathcal{R}\,y$ signifie $x^2-y^2=x-y$. Montrer que c'est une relation d'équivalence et décrire la classe de $x$.`,
      etapes: [
        ["Séparer les variables", T`La relation s'écrit $x^2-x=y^2-y$, c'est-à-dire $f(x)=f(y)$ avec $f(t)=t^2-t$. Elle est donc réflexive, symétrique et transitive.`],
        ["Résoudre", T`$x^2-y^2=x-y$ équivaut à $(x-y)(x+y-1)=0$, c'est-à-dire à $y=x$ ou $y=1-x$.`],
        ["Conclure", T`$\mathrm{cl}(x)=\{x,1-x\}$. Elle a deux éléments, sauf si $x=\frac12$, où elle n'en a qu'un.`]
      ] },
    { type: "pieges", items: [
      ["Antisymétrique n'est pas le contraire de symétrique", T`L'égalité est à la fois symétrique et antisymétrique. D'autres relations ne sont ni l'une ni l'autre.`],
      ["Vérifier sur un exemple", T`Les propriétés portent sur <strong>tous</strong> les éléments. Commence par « soit $x$, $y$ et $z$ dans $E$ ».`],
      ["Oublier que l'ordre peut être partiel", T`Si $A\not\subset B$, on ne peut pas en déduire $B\subset A$.`]
    ] }
  ],
  atoi: T`Sur $\mathbb{N}^*$, $a\,\mathcal{R}\,b$ signifie : il existe $k\in\mathbb{N}$ tel que $b=a^k$. Montre que c'est une relation d'ordre. Est-il total ?`
}
];
