"use strict";
/* Chapitre 15 : dénombrement. Même format que js/cours-suites.js. Même contenu pour toutes les filières.
   Le programme exclut toute formalisation excessive : les propriétés intuitives des cardinaux sont admises.
   Formule du crible hors programme ; l'emploi de bijections pour dénombrer n'est pas un attendu. */
const COURS_DENOMBREMENT = [
/* ================================================================== 15.1 */
{
  id: "cardinaux", num: "15.1", titre: "Cardinal d'un ensemble fini", court: "Cardinaux", duree: 30,
  accroche: T`Compter, c'est facile, tant qu'on ne compte rien deux fois et qu'on n'oublie rien. Tout le chapitre sert à respecter ces deux règles quand il y a trop d'objets pour les montrer du doigt.`,
  avant: [["Dénombrement", "denombrement"], ["Multiples, diviseurs, parité", "multiples"]],
  vignette: "cardinauxfig",
  blocs: [
    { type: "def", titre: "Cardinal",
      texte: T`Le <strong>cardinal</strong> d'un ensemble fini $E$ est son nombre d'éléments. On le note $|E|$ ou $\mathrm{Card}(E)$. En particulier, $|\varnothing|=0$.`,
      suite: T`Deux propriétés sont admises. Si $A\subset E$, alors $|A|\leqslant|E|$, et l'égalité $|A|=|E|$ n'a lieu que si $A=E$. Si des ensembles $A_1,\ldots,A_p$ sont <strong>deux à deux disjoints</strong>, le cardinal de leur réunion est la somme des cardinaux.` },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Complémentaire.</strong> Si $A\subset E$, $|\overline{A}|=|E|-|A|$.`,
      T`<strong>Différence.</strong> $|A\setminus B|=|A|-|A\cap B|$. Ce n'est $|A|-|B|$ que si $B\subset A$.`,
      T`<strong>Multiples.</strong> Entre $1$ et $N$, il y a $\left\lfloor\frac Na\right\rfloor$ multiples de $a$.`,
      T`<strong>Entiers consécutifs.</strong> De $a$ à $b$ compris, il y a $b-a+1$ entiers.`
    ] },
    { type: "def", titre: "Deux ensembles qui se chevauchent", figure: "cardinauxfig",
      texte: T`Quand on additionne $|A|$ et $|B|$, les éléments communs sont comptés deux fois. La figure le montre : chaque point rose porte deux marques.` },
    { type: "thm", titre: "Cardinal d'une réunion", colle: "le cardinal de la réunion de deux ensembles finis",
      enonce: T`Pour $A$ et $B$ finis, $|A\cup B|=|A|+|B|-|A\cap B|$.`,
      demo: [
        [T`Comment découper $A\cup B$ en morceaux disjoints ?`, T`$A\cup B$ est la réunion de $A$ et de $B\setminus A$, qui sont disjoints. Donc $|A\cup B|=|A|+|B\setminus A|$.`],
        [T`Et comment découper $B$ ?`, T`$B$ est la réunion disjointe de $B\setminus A$ et de $A\cap B$, donc $|B\setminus A|=|B|-|A\cap B|$. On remplace.`, T`$B$ est la réunion disjointe de $B\setminus A$ et de $A\cap B$, donc $|B\setminus A|=|B|-|A\cap B|$. En remplaçant, $|A\cup B|=|A|+|B|-|A\cap B|$.`]
      ] },
    { type: "methode", titre: "Passer par le complémentaire",
      texte: T`Quand la consigne contient « aucun », « ni … ni … » ou « au moins un », on compte souvent mieux ce que l'on ne veut pas.`,
      exemple: T`Combien d'entiers entre $1$ et $1000$ ne sont multiples ni de $2$ ni de $5$ ?`,
      etapes: [
        ["Nommer", T`$A$ : les multiples de $2$. $B$ : les multiples de $5$. On cherche $|\overline{A\cup B}|$.`],
        ["Compter", T`$|A|=500$, $|B|=200$. $A\cap B$ : les multiples de $10$, au nombre de $100$.`],
        ["Conclure", T`$|A\cup B|=500+200-100=600$, donc il y a $1000-600=400$ entiers.`]
      ] },
    { type: "pieges", items: [
      ["Additionner des ensembles qui se chevauchent", T`Avant d'écrire $+$, demande-toi : un même objet peut-il être dans les deux ?`],
      ["Oublier une extrémité", T`De $10$ à $20$, il y a $11$ entiers, et non $10$.`],
      ["Prendre le produit au lieu du plus petit multiple commun", T`Les multiples de $4$ et de $6$ sont les multiples de $12$, et non de $24$.`]
    ] }
  ],
  atoi: T`Soit $A$, $B$, $C$ trois ensembles finis. En appliquant deux fois la formule de la réunion, exprime $|A\cup B\cup C|$ avec les cardinaux de $A$, $B$, $C$ et de leurs intersections. (La formule pour $n$ ensembles est hors programme.)`
},
/* ================================================================== 15.2 */
{
  id: "listes", num: "15.2", titre: "Choix successifs et listes", court: "Listes", duree: 35,
  accroche: T`Quatre chiffres pour un code, six lettres pour un mot : on choisit, puis on choisit encore. À chaque étape, le nombre de possibilités est multiplié. C'est le principe le plus utile du chapitre.`,
  avant: [["Dénombrement", "denombrement"], ["Puissances", "puissances"]],
  vignette: "listesfig",
  blocs: [
    { type: "def", titre: "Couples, listes", figure: "listesfig",
      texte: T`$E\times F$ est l'ensemble des couples $(x,y)$ avec $x\in E$ et $y\in F$. Une <strong>$p$-liste</strong> (ou $p$-uplet) d'éléments de $E$ est un élément $(x_1,\ldots,x_p)$ de $E^p$. L'ordre compte et les répétitions sont permises : $(1,2)\neq(2,1)$, et $(1,1)$ est une $2$-liste.` },
    { type: "thm", titre: "Cardinal d'un produit", colle: T`le cardinal de $E\times F$ et le nombre de $p$-listes`,
      enonce: T`$|E\times F|=|E|\times|F|$. Un ensemble à $n$ éléments a donc $n^p$ $p$-listes.`,
      demo: [
        [T`Range les couples selon leur premier élément. Combien de paquets, et de quelle taille ?`, T`À chaque $x\in E$ correspond le paquet des couples $(x,y)$ avec $y\in F$ : il en contient $|F|$. Il y a $|E|$ paquets, deux à deux disjoints : $|E\times F|=|E|\times|F|$.`, T`Pour $x\in E$, soit $P_x$ l'ensemble des couples $(x,y)$ avec $y\in F$. Les $P_x$ sont deux à deux disjoints, leur réunion est $E\times F$, et chacun a $|F|$ éléments. Donc $|E\times F|=|E|\times|F|$.`],
        [T`Comment passer aux $p$-listes ?`, T`Par récurrence sur $p$ : une $(p+1)$-liste est une $p$-liste suivie d'un élément, donc $|E^{p+1}|=|E^p|\times|E|=n^p\times n$.`, T`Par récurrence sur $p$. Pour $p=1$, il y a $n$ listes. Si $|E^p|=n^p$, une $(p+1)$-liste est la donnée d'une $p$-liste et d'un élément de $E$, donc $|E^{p+1}|=n^p\times n=n^{p+1}$.`]
      ] },
    { type: "thm", titre: "Nombre d'applications", colle: T`le nombre d'applications de $E$ dans $F$, puis le nombre de parties de $E$`,
      enonce: T`Il y a $|F|^{|E|}$ applications de $E$ dans $F$. Un ensemble à $n$ éléments a $2^n$ parties.`,
      demo: [
        [T`Numérote les éléments de $E$ : $x_1,\ldots,x_p$. Que faut-il connaître pour connaître $f$ ?`, T`La liste $\big(f(x_1),\ldots,f(x_p)\big)$, et rien d'autre. Il y a donc autant d'applications que de $p$-listes d'éléments de $F$ : $|F|^p$.`, T`On note $E=\{x_1,\ldots,x_p\}$. Une application $f:E\to F$ est déterminée par la $p$-liste $\big(f(x_1),\ldots,f(x_p)\big)$ d'éléments de $F$, et toute liste convient. Il y a donc $|F|^p$ applications.`],
        [T`Et pour connaître une partie $A$ de $E$ ?`, T`Il faut dire, pour chaque élément, s'il est dans $A$ : c'est une application de $E$ dans $\{0,1\}$, la fonction indicatrice. Il y en a $2^n$.`, T`Une partie $A$ de $E$ est déterminée par sa fonction indicatrice, qui est une application de $E$ dans $\{0,1\}$, et toute application de ce type convient. Il y a donc $2^n$ parties.`]
      ] },
    { type: "prop", titre: "Le principe des choix successifs", items: [
      T`Si l'on fait $p$ choix l'un après l'autre, avec $n_1$ possibilités pour le premier, $n_2$ pour le deuxième, etc., il y a $n_1n_2\cdots n_p$ résultats.`,
      T`Condition 1 : le <strong>nombre</strong> de possibilités de chaque étape ne dépend pas des choix précédents, même si les possibilités en dépendent.`,
      T`Condition 2 : deux suites de choix différentes donnent deux résultats différents.`
    ] },
    { type: "methode", titre: "Remplir des cases",
      texte: T`On dessine une case par choix, on commence par la case qui a une contrainte, et on multiplie.`,
      exemple: T`Combien de nombres pairs de quatre chiffres existe-t-il ?`,
      etapes: [
        ["Contraintes", T`Le premier chiffre n'est pas $0$ : $9$ possibilités. Le dernier est $0$, $2$, $4$, $6$ ou $8$ : $5$ possibilités.`],
        ["Le reste", T`Les deux chiffres du milieu sont libres : $10$ possibilités chacun.`],
        ["Multiplier", T`$9\times10\times10\times5=4500$. C'est bien la moitié des $9000$ entiers de $1000$ à $9999$.`]
      ] },
    { type: "pieges", items: [
      [T`Échanger $n^p$ et $p^n$`, T`Un code de $4$ chiffres : chaque case a $10$ possibilités, donc $10^4$. L'exposant est le nombre de choix.`],
      ["Additionner au lieu de multiplier", T`« Puis » multiplie, « ou bien » additionne.`],
      ["Laisser passer un zéro en tête", T`$0472$ est un code, ce n'est pas un nombre de quatre chiffres.`]
    ] }
  ],
  atoi: T`Parmi les entiers de $0$ à $999\,999$, y en a-t-il plus qui contiennent un $7$, ou plus qui n'en contiennent pas ? Et si on va jusqu'à dix chiffres ?`
},
/* ================================================================== 15.3 */
{
  id: "listes-distinctes", num: "15.3", titre: "Listes d'éléments distincts, permutations", court: "Permutations", duree: 35,
  accroche: T`Mélange un jeu de $52$ cartes. L'ordre obtenu n'est sans doute jamais apparu dans l'histoire du monde : il y a $52!$ ordres possibles, un nombre de $68$ chiffres.`,
  avant: [["Dénombrement", "denombrement"], ["Démontrer par récurrence", "recurrence"]],
  vignette: "distinctsfig",
  blocs: [
    { type: "def", titre: "Listes d'éléments distincts", figure: "distinctsfig",
      texte: T`Une $p$-liste $(x_1,\ldots,x_p)$ est formée d'<strong>éléments distincts</strong> si $x_i\neq x_j$ dès que $i\neq j$. On parle aussi d'arrangement de $p$ éléments. Une <strong>permutation</strong> de $E$ est une bijection de $E$ dans $E$ : elle revient à ranger tous les éléments de $E$ dans un certain ordre.` },
    { type: "thm", titre: "Nombre de listes d'éléments distincts", colle: T`le nombre de $p$-listes d'éléments distincts d'un ensemble à $n$ éléments`,
      enonce: T`Si $|E|=n$ et $0\leqslant p\leqslant n$, il y a $n(n-1)\cdots(n-p+1)=\frac{n!}{(n-p)!}$ $p$-listes d'éléments distincts. Si $p>n$, il n'y en a aucune.`,
      demo: [
        [T`On remplit les cases l'une après l'autre. Combien de choix pour la première ? Pour la suivante ?`, T`$n$ choix pour $x_1$, puis $n-1$ pour $x_2$, qui doit être différent de $x_1$. Quand on arrive à $x_k$, $k-1$ éléments sont déjà pris : il reste $n-k+1$ choix.`, T`On choisit $x_1$ parmi $n$ éléments, puis $x_2$ parmi les $n-1$ autres. Quand on arrive à $x_k$, $k-1$ éléments distincts sont pris : il reste $n-k+1$ choix, quels que soient les choix précédents.`],
        [T`Que donne le produit ?`, T`$n(n-1)\cdots(n-p+1)$. On multiplie et on divise par $(n-p)!$ : on obtient $\frac{n!}{(n-p)!}$.`, T`Par le principe des choix successifs, il y a $n(n-1)\cdots(n-p+1)$ listes. En multipliant et en divisant par $(n-p)!$, on obtient $\frac{n!}{(n-p)!}$.`],
        [T`Et si $p>n$ ?`, T`Au rang $n+1$, il n'y a plus aucun choix : le produit contient le facteur $0$.`, T`Si $p>n$, il n'y a plus de choix pour $x_{n+1}$ : aucune liste ne convient.`]
      ] },
    { type: "prop", titre: "Deux conséquences", items: [
      T`<strong>Permutations.</strong> C'est le cas $p=n$ : un ensemble à $n$ éléments a $n!$ permutations.`,
      T`<strong>Injections.</strong> Une application $f:E\to F$, avec $|E|=p$ et $|F|=n$, est injective quand les $p$ valeurs prises sont distinctes. Il y a donc $n(n-1)\cdots(n-p+1)$ injections de $E$ dans $F$, et aucune si $p>n$.`,
      T`$n!$ croît très vite : $5!=120$, $10!=3\,628\,800$, et $n!$ dépasse toute puissance $a^n$ pour $n$ assez grand.`
    ] },
    { type: "methode", titre: "Ranger avec une contrainte",
      texte: T`Des objets doivent rester côte à côte ? On les colle : ils forment un seul bloc. On range le bloc avec les autres, puis on range l'intérieur du bloc.`,
      exemple: T`De combien de façons peut-on ranger $7$ livres sur une étagère, si les $3$ tomes d'une même série restent côte à côte ?`,
      etapes: [
        ["Coller", T`Les $3$ tomes forment un bloc. Avec les $4$ autres livres, il y a $5$ objets à ranger : $5!=120$ façons.`],
        ["Ranger le bloc", T`Dans le bloc, les tomes se rangent de $3!=6$ façons.`],
        ["Multiplier", T`$120\times6=720$ rangements, sur $7!=5040$ en tout.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'intérieur du bloc", T`Coller deux personnes ne fixe pas leur ordre : il reste un facteur $2$.`],
      [T`S'arrêter un cran trop tôt ou trop tard`, T`Le produit a $p$ facteurs et le dernier est $n-p+1$. Pour $3$ éléments pris parmi $10$ : $10\times9\times8$.`],
      ["Simplifier des factorielles comme des nombres", T`$\frac{10!}{5!}$ n'est pas $2!$ : c'est $10\times9\times8\times7\times6$.`]
    ] }
  ],
  atoi: T`$n$ personnes s'assoient autour d'une table ronde. Deux placements sont considérés comme les mêmes si chacun a le même voisin de droite. Combien y a-t-il de placements ? Essaie avec $n=3$, puis démontre.`
},
/* ================================================================== 15.4 */
{
  id: "tiroirs", num: "15.4", titre: "Applications entre ensembles finis, tiroirs", court: "Tiroirs", duree: 35,
  accroche: T`Dans une ville de plus de $366$ habitants, deux personnes fêtent leur anniversaire le même jour. On en est certain sans connaître personne. Cette idée d'enfant démontre des résultats surprenants.`,
  avant: [["Dénombrement", "denombrement"], ["Images et antécédents", "images"]],
  vignette: "tiroirsfig",
  blocs: [
    { type: "def", titre: "Ce que disent les cardinaux",
      texte: T`Soit $f:E\to F$ une application entre deux ensembles finis. Si $f$ est injective, alors $|E|\leqslant|F|$. Si $f$ est surjective, alors $|E|\geqslant|F|$. Si $f$ est bijective, alors $|E|=|F|$.`,
      suite: T`Dans tous les cas, $|f(E)|\leqslant|E|$, avec égalité si et seulement si $f$ est injective.` },
    { type: "thm", titre: "Même cardinal : une seule vérification suffit", colle: T`pour deux ensembles finis de même cardinal, l'équivalence entre injective, surjective et bijective`,
      enonce: T`Si $E$ et $F$ sont finis et $|E|=|F|$, alors, pour $f:E\to F$ : $f$ injective $\Leftrightarrow$ $f$ surjective $\Leftrightarrow$ $f$ bijective.`,
      demo: [
        [T`On suppose $f$ injective. Combien $f(E)$ a-t-il d'éléments ?`, T`$|f(E)|=|E|=|F|$. Or $f(E)\subset F$ : une partie de $F$ qui a le même cardinal que $F$ est $F$. Donc $f$ est surjective.`, T`Soit $f$ injective. Alors $|f(E)|=|E|=|F|$, et $f(E)\subset F$, donc $f(E)=F$ : $f$ est surjective.`],
        [T`On suppose $f$ surjective. Pourquoi est-elle injective ?`, T`$|f(E)|=|F|=|E|$. Or $|f(E)|=|E|$ n'a lieu que si $f$ est injective.`, T`Soit $f$ surjective. Alors $|f(E)|=|F|=|E|$, et cette égalité n'a lieu que si $f$ est injective.`],
        [T`Conclus.`, T`Injective et surjective se valent, donc chacune des deux entraîne bijective. La réciproque est immédiate.`, T`Les deux propriétés sont donc équivalentes, et chacune entraîne que $f$ est bijective. Réciproquement, une bijection est injective et surjective.`]
      ] },
    { type: "def", titre: "Des objets dans des tiroirs", figure: "tiroirsfig",
      texte: T`Ranger des objets dans des tiroirs, c'est définir une application : à chaque objet, elle associe son tiroir. Deux objets dans le même tiroir, c'est une application qui n'est pas injective.` },
    { type: "thm", titre: "Principe des tiroirs", colle: "le principe des tiroirs",
      enonce: T`On range $N$ objets dans $n$ tiroirs. Si $N>kn$, avec $k\in\mathbb{N}$, l'un des tiroirs contient au moins $k+1$ objets.`,
      note: T`Pour $k=1$ : si $N>n$, deux objets sont dans le même tiroir.`,
      demo: [
        [T`Suppose le contraire. Combien chaque tiroir contient-il d'objets ?`, T`Au plus $k$.`, T`Par l'absurde, supposons que chaque tiroir contienne au plus $k$ objets.`],
        [T`Combien d'objets en tout ?`, T`Au plus $kn$ : cela contredit $N>kn$.`, T`Alors le nombre total d'objets est au plus $kn$, ce qui contredit $N>kn$.`]
      ] },
    { type: "methode", titre: "Choisir les tiroirs",
      texte: T`Toute la difficulté est là : il faut moins de tiroirs que d'objets, et « être dans le même tiroir » doit donner la conclusion voulue.`,
      exemple: T`On choisit $11$ entiers distincts entre $1$ et $20$. Montrer que deux d'entre eux sont consécutifs.`,
      etapes: [
        ["Conclusion voulue", T`Deux entiers consécutifs : on cherche des tiroirs qui contiennent $k$ et $k+1$.`],
        ["Tiroirs", T`$\{1,2\}$, $\{3,4\}$, …, $\{19,20\}$ : il y a $10$ tiroirs.`],
        ["Compter", T`$11>10$ : deux des entiers choisis sont dans le même tiroir. Ils sont distincts, donc consécutifs.`]
      ] },
    { type: "pieges", items: [
      ["Utiliser l'équivalence sur des ensembles infinis", T`$n\mapsto n+1$, de $\mathbb{N}$ dans $\mathbb{N}$, est injective et n'est pas surjective.`],
      ["Oublier de comparer les cardinaux", T`Si $|E|<|F|$, une injection de $E$ dans $F$ n'est jamais surjective.`],
      ["Confondre certain et probable", T`Avec $23$ personnes, deux anniversaires le même jour sont probables. Avec $367$, c'est certain. Le principe des tiroirs ne parle que de certitudes.`]
    ] }
  ],
  atoi: T`On choisit $n+1$ entiers distincts entre $1$ et $2n$. Montre que l'un d'eux divise un autre. Indication : écris chaque entier sous la forme $2^a\times m$, avec $m$ impair.`
},
/* ================================================================== 15.5 */
{
  id: "combinaisons", num: "15.5", titre: "Parties à p éléments", court: "Combinaisons", duree: 40,
  accroche: T`Tirer cinq cartes d'un coup, choisir trois délégués, relier deux points : l'ordre ne compte pas. On commence pourtant par compter avec l'ordre, puis on corrige l'erreur, qui est la même partout.`,
  avant: [["Coefficients binomiaux", "denombrement"], ["Factoriser", "factoriser"]],
  vignette: "combinaisonsfig",
  blocs: [
    { type: "def", titre: "Combinaison", figure: "combinaisonsfig",
      texte: T`Soit $E$ un ensemble à $n$ éléments. Une <strong>$p$-combinaison</strong> de $E$ est une partie de $E$ à $p$ éléments. L'ordre ne compte pas et il n'y a pas de répétition : $\{1,2\}=\{2,1\}$.`,
      suite: T`Un tirage simultané de $p$ objets est une combinaison. Un tirage successif sans remise est une liste d'éléments distincts.` },
    { type: "thm", titre: "Nombre de combinaisons", colle: T`le nombre de parties à $p$ éléments d'un ensemble à $n$ éléments`,
      enonce: T`Pour $0\leqslant p\leqslant n$, un ensemble à $n$ éléments a $\binom np=\frac{n!}{p!\,(n-p)!}$ parties à $p$ éléments.`,
      demo: [
        [T`Pars d'une partie à $p$ éléments. Combien de listes d'éléments distincts donne-t-elle ?`, T`On range ses $p$ éléments dans tous les ordres possibles : $p!$ listes.`, T`Soit $c$ le nombre de parties à $p$ éléments. En rangeant ses éléments dans tous les ordres, chaque partie donne $p!$ listes de $p$ éléments distincts.`],
        [T`Obtient-on toutes les listes, une seule fois chacune ?`, T`Oui : une liste d'éléments distincts vient d'une seule partie, l'ensemble de ses éléments. Donc $c\times p!=\frac{n!}{(n-p)!}$.`, T`Chaque liste d'éléments distincts vient d'une seule partie, l'ensemble de ses éléments. Donc $c\times p!=\frac{n!}{(n-p)!}$, et $c=\frac{n!}{p!\,(n-p)!}$.`]
      ] },
    { type: "prop", titre: "Le même argument, ailleurs", items: [
      T`<strong>Diviser.</strong> Si chaque objet a été compté exactement $m$ fois, on divise par $m$. Si $n$ personnes se serrent toutes la main, chacune en serre $n-1$, et chaque poignée est comptée deux fois : il y en a $\frac{n(n-1)}{2}=\binom n2$.`,
      T`<strong>Symétrie.</strong> Choisir les $p$ éléments que l'on garde, c'est choisir les $n-p$ que l'on laisse : $\binom np=\binom{n}{n-p}$.`,
      T`<strong>Toutes les tailles.</strong> En classant les parties selon leur taille, $\sum_{p=0}^{n}\binom np=2^n$.`
    ] },
    { type: "methode", titre: "« Exactement », « au moins »",
      texte: T`« Exactement » : on choisit dans chaque catégorie, et on multiplie. « Au moins un » : on passe par le complémentaire. « Au moins deux » : on additionne les cas, ou on retire les cas « aucun » et « un seul ».`,
      exemple: T`On tire simultanément $5$ cartes d'un jeu de $32$, qui contient $4$ rois. Combien de mains contiennent exactement $2$ rois ? Au moins un roi ?`,
      etapes: [
        ["Exactement deux", T`On choisit $2$ rois parmi $4$, puis $3$ cartes parmi les $28$ autres : $\binom42\binom{28}{3}=6\times3276=19\,656$.`],
        ["Au moins un", T`On retire de toutes les mains celles qui n'ont aucun roi : $\binom{32}{5}-\binom{28}{5}$.`],
        ["Calculer", T`$201\,376-98\,280=103\,096$. À peu près une main sur deux contient un roi.`]
      ] },
    { type: "pieges", items: [
      [T`Choisir « un roi, puis le reste »`, T`$4\times\binom{31}{4}$ compte plusieurs fois les mains qui ont deux rois. Pour « au moins un », passe par le complémentaire.`],
      ["Diviser sans vérifier", T`On ne divise par $m$ que si <strong>chaque</strong> objet est compté $m$ fois. Sinon, on sépare les cas.`],
      ["Mettre un ordre là où il n'y en a pas", T`« On tire simultanément » : pas d'ordre. « On élit un président et un trésorier » : il y a un ordre.`]
    ] }
  ],
  atoi: T`Sur un quadrillage, on va de $(0,0)$ à $(a,b)$ en avançant à chaque pas de $1$ vers la droite ou de $1$ vers le haut. Combien y a-t-il de chemins ? Combien passent par un point $(c,d)$ donné ?`
},
/* ================================================================== 15.6 */
{
  id: "deux-facons", num: "15.6", titre: "Compter de deux façons", court: "Deux façons", duree: 40,
  accroche: T`Compte les élèves d'une classe par rangées, puis par colonnes : tu trouves le même nombre. Cette évidence démontre des formules, sans une seule ligne de calcul.`,
  avant: [["Coefficients binomiaux", "denombrement"], ["Identités remarquables", "identites"]],
  vignette: "vandermondefig",
  blocs: [
    { type: "def", titre: "Le principe", figure: "vandermondefig",
      texte: T`On compte les éléments d'un même ensemble de deux façons. Les deux résultats sont égaux : c'est une <strong>démonstration combinatoire</strong>. La figure compte des chemins : tous ensemble, ou selon l'endroit où ils traversent la ligne rose.` },
    { type: "thm", titre: "Formule de Pascal", colle: "la formule de Pascal, par une démonstration combinatoire",
      enonce: T`Pour $1\leqslant p\leqslant n$, $\binom{n+1}{p}=\binom np+\binom{n}{p-1}$.`,
      demo: [
        [T`Quel ensemble le membre de gauche compte-t-il ?`, T`Les parties à $p$ éléments d'un ensemble $E$ à $n+1$ éléments. On fixe un élément $a$ de $E$.`, T`Soit $E$ un ensemble à $n+1$ éléments et $a\in E$. $E$ a $\binom{n+1}{p}$ parties à $p$ éléments.`],
        [T`Combien de ces parties ne contiennent pas $a$ ?`, T`Ce sont les parties à $p$ éléments de $E\setminus\{a\}$ : il y en a $\binom np$.`, T`Celles qui ne contiennent pas $a$ sont les parties à $p$ éléments de $E\setminus\{a\}$, qui a $n$ éléments : il y en a $\binom np$.`],
        [T`Et combien le contiennent ?`, T`Il reste à choisir les $p-1$ autres éléments parmi $n$ : $\binom{n}{p-1}$. Les deux cas s'excluent, donc on additionne.`, T`Celles qui contiennent $a$ s'obtiennent en choisissant les $p-1$ autres éléments dans $E\setminus\{a\}$ : il y en a $\binom{n}{p-1}$. Les deux cas s'excluent et couvrent tout : on additionne.`]
      ] },
    { type: "thm", titre: "Formule du binôme", colle: "la formule du binôme, par une démonstration combinatoire",
      enonce: T`Pour $a,b\in\mathbb{C}$ et $n\in\mathbb{N}$, $(a+b)^n=\sum_{p=0}^{n}\binom npa^pb^{n-p}$.`,
      demo: [
        [T`On développe $(a+b)(a+b)\cdots(a+b)$. Comment obtient-on un terme du développement ?`, T`Dans chacune des $n$ parenthèses, on choisit $a$ ou $b$, et on multiplie. Il y a $2^n$ termes, tous de la forme $a^pb^{n-p}$.`, T`On développe le produit de $n$ facteurs égaux à $a+b$. Chaque terme s'obtient en choisissant $a$ ou $b$ dans chaque facteur. S'il y a $p$ fois $a$, le terme est $a^pb^{n-p}$.`],
        [T`Combien de fois $a^pb^{n-p}$ apparaît-il ?`, T`Autant de fois qu'il y a de façons de choisir les $p$ parenthèses où l'on prend $a$ : $\binom np$.`, T`Le terme $a^pb^{n-p}$ apparaît autant de fois qu'il y a de façons de choisir les $p$ facteurs où l'on prend $a$, c'est-à-dire $\binom np$ fois. On regroupe les termes égaux.`]
      ] },
    { type: "thm", titre: "Formule de Vandermonde", colle: "la formule de Vandermonde",
      enonce: T`Pour $a,b,n\in\mathbb{N}$, $\sum_{k=0}^{n}\binom ak\binom{b}{n-k}=\binom{a+b}{n}$.`,
      note: T`Cette formule ne figure pas au programme : on la redémontre quand on en a besoin.`,
      demo: [
        [T`Le membre de droite compte les groupes de $n$ personnes parmi $a+b$. Que pourraient être $a$ et $b$ ?`, T`$a$ élèves de première année et $b$ de deuxième année.`, T`On considère $a$ élèves de première année et $b$ de deuxième année. Il y a $\binom{a+b}{n}$ groupes de $n$ élèves.`],
        [T`Classe ces groupes. Selon quel critère ?`, T`Selon le nombre $k$ d'élèves de première année : $\binom ak$ façons de les choisir, puis $\binom{b}{n-k}$ façons de compléter. On additionne pour $k$ de $0$ à $n$.`, T`On les classe selon le nombre $k$ d'élèves de première année. Il y a $\binom ak$ façons de choisir ces $k$ élèves, puis $\binom{b}{n-k}$ façons de compléter. Les cas s'excluent : on additionne pour $k$ de $0$ à $n$.`]
      ] },
    { type: "methode", titre: "Trouver l'histoire",
      texte: T`On cherche ce que compte le membre le plus simple. Ensuite, une somme veut dire « selon », et un produit veut dire « puis ».`,
      exemple: T`Montrer que, pour $p\leqslant n$, $\sum_{k=p}^{n}\binom kp=\binom{n+1}{p+1}$.`,
      etapes: [
        ["Le membre simple", T`$\binom{n+1}{p+1}$ : les parties à $p+1$ éléments de $\{1,\ldots,n+1\}$.`],
        ["Un critère", T`On les classe selon leur plus grand élément, noté $k+1$. Les $p$ autres sont dans $\{1,\ldots,k\}$ : $\binom kp$ choix.`],
        ["Les valeurs possibles", T`Le plus grand de $p+1$ éléments vaut au moins $p+1$ : $k$ va de $p$ à $n$. On additionne.`]
      ] },
    { type: "pieges", items: [
      ["Un critère qui laisse des trous", T`Chaque objet doit tomber dans un cas, et un seul. « Contient $a$ » ou « contient $b$ » ne convient pas : on peut contenir les deux, ou aucun.`],
      ["Deux ensembles différents", T`Les deux calculs doivent porter sur le même ensemble. Écris-le avant de compter.`],
      ["Oublier les bornes", T`Quelles valeurs le critère peut-il prendre ? Ce sont les bornes de la somme.`]
    ] }
  ],
  atoi: T`Démontre sans calcul que $\sum_{k=0}^{n}\binom nk^2=\binom{2n}{n}$. Vérifie pour $n=3$.`
},
/* ================================================================== 15.7 */
{
  id: "modeles", num: "15.7", titre: "Choisir le bon modèle", court: "Modèles", duree: 40,
  accroche: T`Les calculs du chapitre tiennent en trois formules. La vraie question est toujours la même : l'ordre compte-t-il, et peut-on répéter ? Une réponse fausse, et tout le reste est faux.`,
  avant: [["Dénombrement", "denombrement"]],
  vignette: "modelesfig",
  blocs: [
    { type: "def", titre: "Deux questions, quatre cas", figure: "modelesfig",
      texte: T`On choisit $p$ objets parmi $n$. Avec ordre et avec répétition : $n^p$ listes. Avec ordre et sans répétition : $\frac{n!}{(n-p)!}$ listes d'éléments distincts. Sans ordre et sans répétition : $\binom np$ parties.`,
      suite: T`Le quatrième cas, sans ordre et avec répétition, n'est pas au programme. Les exercices le ramènent à une combinaison : c'est la question « À toi ».` },
    { type: "prop", titre: "Traduire l'énoncé", items: [
      T`Tirages successifs avec remise, code, mot, lancers de dé : $p$-listes.`,
      T`Tirages successifs sans remise, podium, rôles différents : listes d'éléments distincts.`,
      T`Tirage simultané, équipe, main de cartes : combinaisons.`
    ] },
    { type: "thm", titre: "Anagrammes", colle: "le nombre d'anagrammes d'un mot dont certaines lettres se répètent",
      enonce: T`Un mot de $n$ lettres, dans lequel une lettre figure $n_1$ fois, une autre $n_2$ fois, …, la dernière $n_r$ fois, a $\frac{n!}{n_1!\,n_2!\cdots n_r!}$ anagrammes.`,
      demo: [
        [T`On remplit $n$ cases. Commence par une lettre : que faut-il choisir ?`, T`Les $n_1$ cases de la première lettre : $\binom{n}{n_1}$ choix. Puis les cases de la deuxième, parmi celles qui restent : $\binom{n-n_1}{n_2}$, et ainsi de suite.`, T`On remplit $n$ cases. On choisit les $n_1$ cases de la première lettre, puis les $n_2$ cases de la deuxième parmi les $n-n_1$ qui restent, et ainsi de suite. Il y a $\binom{n}{n_1}\binom{n-n_1}{n_2}\cdots\binom{n_r}{n_r}$ mots.`],
        [T`Écris ces coefficients avec des factorielles. Que se passe-t-il ?`, T`$\frac{n!}{n_1!\,(n-n_1)!}$, puis $\frac{(n-n_1)!}{n_2!\,(n-n_1-n_2)!}$, etc. Dans le produit, tout se simplifie, sauf $n!$ en haut et $n_1!\,n_2!\cdots n_r!$ en bas.`, T`Les facteurs s'écrivent $\frac{n!}{n_1!\,(n-n_1)!}$, puis $\frac{(n-n_1)!}{n_2!\,(n-n_1-n_2)!}$, et ainsi de suite. Dans leur produit, chaque $(n-n_1-\cdots)!$ se simplifie avec le suivant, et il reste $\frac{n!}{n_1!\,n_2!\cdots n_r!}$.`]
      ] },
    { type: "methode", titre: "Construire l'objet étape par étape",
      texte: T`On imagine qu'on fabrique un objet. Chaque étape est un choix. À la fin, on vérifie qu'une même fabrication ne donne pas deux objets, et qu'un même objet n'est pas fabriqué deux fois.`,
      exemple: T`De combien de façons peut-on répartir $6$ joueurs en trois équipes de $2$ ?`,
      etapes: [
        ["Fabriquer", T`Première équipe : $\binom62=15$ choix. Deuxième : $\binom42=6$. Troisième : $\binom22=1$. Cela fait $90$.`],
        ["Vérifier", T`Les équipes ont-elles un nom ? Non. La même répartition est alors obtenue $3!=6$ fois, dans tous les ordres.`],
        ["Corriger", T`$\frac{90}{6}=15$ répartitions. Si les équipes s'appellent $A$, $B$ et $C$, la réponse est $90$.`]
      ] },
    { type: "pieges", items: [
      ["Répondre avant d'avoir décrit l'objet", T`Écris d'abord un exemple complet : une main, un code, une répartition. L'ordre et les répétitions se voient alors.`],
      ["Compter deux fois à cause d'un ordre caché", T`Pour une double paire au poker, choisir « la première paire, puis la seconde » compte chaque main deux fois.`],
      ["Oublier de contrôler", T`Refais le calcul avec de très petites valeurs, et vérifie en écrivant la liste.`]
    ] }
  ],
  atoi: T`Une boulangerie vend $3$ sortes de croissants. De combien de façons peut-on composer une boîte de $10$ croissants ? Indication : aligne $10$ croissants et $2$ barres de séparation.`
},
/* ================================================================== 15.8 */
{
  id: "compter-recurrence", num: "15.8", titre: "Compter par récurrence", court: "Récurrences", duree: 40,
  accroche: T`Parfois, aucune formule ne vient. On regarde alors ce qui se passe à la fin de l'objet : on enlève un morceau, et il reste le même problème, en plus petit.`,
  avant: [["Démontrer par récurrence", "recurrence"], ["Calculer les termes d'une suite", "suites-calcul"]],
  vignette: "dominosfig",
  blocs: [
    { type: "def", titre: "Regarder la fin", figure: "dominosfig",
      texte: T`On note $u_n$ le nombre d'objets de taille $n$. On les classe selon leur dernier morceau. Chaque paquet se compte avec $u_{n-1}$, $u_{n-2}$… : on obtient une relation de récurrence.` },
    { type: "thm", titre: "Paver une bande", colle: T`le nombre de pavages d'une bande $2\times n$ par des dominos`,
      enonce: T`Soit $u_n$ le nombre de façons de paver un rectangle de hauteur $2$ et de longueur $n$ avec des dominos $2\times1$. Alors $u_1=1$, $u_2=2$ et $u_n=u_{n-1}+u_{n-2}$ pour $n\geqslant3$.`,
      note: T`On retrouve la suite de Fibonacci : $1$, $2$, $3$, $5$, $8$, $13$, …`,
      demo: [
        [T`Regarde le bout droit de la bande. Comment peut-il être couvert ?`, T`Par un domino debout, ou par deux dominos couchés, l'un sur l'autre.`, T`Soit $n\geqslant3$. La dernière colonne est couverte soit par un domino debout, soit par deux dominos couchés l'un au-dessus de l'autre.`],
        [T`Que reste-t-il dans chaque cas ?`, T`Une bande de longueur $n-1$, à paver librement : $u_{n-1}$ façons. Ou une bande de longueur $n-2$ : $u_{n-2}$ façons. Les deux cas s'excluent.`, T`Dans le premier cas, il reste une bande de longueur $n-1$, soit $u_{n-1}$ pavages. Dans le second, une bande de longueur $n-2$, soit $u_{n-2}$ pavages. Les deux cas s'excluent, donc $u_n=u_{n-1}+u_{n-2}$. Enfin, on compte directement $u_1=1$ et $u_2=2$.`]
      ] },
    { type: "thm", titre: "Personne à sa place", colle: "la relation de récurrence sur le nombre de dérangements",
      enonce: T`Un <strong>dérangement</strong> est une permutation de $\{1,\ldots,n\}$ sans point fixe : $\sigma(i)\neq i$ pour tout $i$. Leur nombre $D_n$ vérifie $D_1=0$, $D_2=1$ et $D_n=(n-1)(D_{n-1}+D_{n-2})$ pour $n\geqslant3$.`,
      demo: [
        [T`Soit $\sigma$ un dérangement. Combien de valeurs $\sigma(n)$ peut-il prendre ?`, T`$n-1$ : tout sauf $n$. On note $k=\sigma(n)$, et on sépare deux cas selon $\sigma(k)$.`, T`Soit $\sigma$ un dérangement et $k=\sigma(n)$. Comme $k\neq n$, il y a $n-1$ valeurs possibles pour $k$. On fixe $k$ et on distingue deux cas.`],
        [T`Premier cas : $\sigma(k)=n$. Que font les autres ?`, T`$k$ et $n$ sont échangés. Les $n-2$ autres sont dérangés entre eux : $D_{n-2}$ façons.`, T`Si $\sigma(k)=n$, alors $k$ et $n$ sont échangés, et $\sigma$ dérange les $n-2$ autres éléments : $D_{n-2}$ possibilités.`],
        [T`Second cas : $\sigma(k)\neq n$. Comment se débarrasser de $n$ ?`, T`On supprime $n$ : l'élément $j$ qui allait sur $n$ est envoyé sur $k$. On obtient un dérangement des $n-1$ premiers, et l'on peut revenir en arrière : $D_{n-1}$ façons.`, T`Si $\sigma(k)\neq n$, soit $j$ l'élément tel que $\sigma(j)=n$ : $j\neq k$. En posant $\sigma'(j)=k$ et $\sigma'(i)=\sigma(i)$ pour les autres $i<n$, on obtient un dérangement de $\{1,\ldots,n-1\}$. Tout dérangement s'obtient ainsi, une seule fois : $D_{n-1}$ possibilités.`],
        [T`Rassemble.`, T`Pour chacune des $n-1$ valeurs de $k$, il y a $D_{n-1}+D_{n-2}$ dérangements.`, T`Pour chacune des $n-1$ valeurs de $k$, il y a $D_{n-1}+D_{n-2}$ dérangements, d'où la relation.`]
      ] },
    { type: "methode", titre: "Établir une relation de récurrence",
      texte: T`On teste les petites valeurs à la main, on classe selon la fin, puis on vérifie la relation sur les valeurs trouvées.`,
      exemple: T`Combien de mots de $n$ lettres, écrits avec $A$, $B$ et $C$, ne contiennent jamais deux $A$ de suite ?`,
      etapes: [
        ["Petites valeurs", T`$u_1=3$. Pour $n=2$, tous les mots sauf $AA$ : $u_2=8$.`],
        ["La fin du mot", T`Si le mot finit par $B$ ou $C$, le début est un mot correct quelconque : $2u_{n-1}$. S'il finit par $A$, l'avant-dernière lettre est $B$ ou $C$ : $2u_{n-2}$.`],
        ["Relation", T`$u_n=2u_{n-1}+2u_{n-2}$. Donc $u_3=16+6=22$. Contrôle : $27$ mots, moins $AAA$, $AAB$, $AAC$, $BAA$ et $CAA$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier les premières valeurs", T`Une relation d'ordre $2$ demande deux valeurs de départ. Compte-les à la main.`],
      ["Laisser des cas se chevaucher", T`« Finit par $B$ ou $C$ » et « finit par $A$ » : un mot est dans un cas, et un seul.`],
      ["Perdre la contrainte à la jonction", T`Si le mot finit par $A$, le début ne doit pas finir par $A$. Regarde toujours ce qui se passe à l'endroit où l'on coupe.`]
    ] }
  ],
  atoi: T`On trace $n$ droites du plan, deux à deux sécantes, et jamais trois par le même point. En combien de régions coupent-elles le plan ? Que se passe-t-il quand on ajoute la dernière droite ?`
}
];
