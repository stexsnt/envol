"use strict";
/* Fiches de cours du chapitre 6 : limites, continuité, dérivabilité. Format décrit en tête de cours-suites.js.
   On démontre ici ce qui était admis au chapitre 4. */
const COURS_FONCTIONS = [
/* ================================================================== 6.1 */
{
  id: "limite-fonction", num: "6.1", titre: "Limite d'une fonction en un point", titreSimple: "Limite en un point", court: "Limite", duree: 40,
  accroche: T`Pour une suite, on allait loin dans les rangs. Pour une fonction, on s'approche d'un point. La définition a la même forme : on te donne une précision, tu réponds par une distance.`,
  avant: [["Valeur absolue et distance", "valeur-absolue"], ["Limites de suites", "limites-suites"]],
  vignette: "eta",
  blocs: [
    { type: "def", titre: "Limite finie en un point", figure: "eta",
      texte: T`Soit $f$ une fonction définie sur un intervalle $I$, et $a$ un point de $I$ ou une de ses extrémités. $f$ a pour <strong>limite</strong> $\ell\in\mathbb{R}$ en $a\in\mathbb{R}$ si :`,
      formule: T`\forall\varepsilon>0,\ \exists\eta>0,\ \forall x\in I,\ |x-a|\leqslant\eta\Rightarrow|f(x)-\ell|\leqslant\varepsilon`,
      suite: T`On note $f(x)\to\ell$ quand $x\to a$. Si $f$ est définie en $a$, cette définition impose $\ell=f(a)$. On parle de limite à droite, ou à gauche, quand on se limite aux $x>a$, ou aux $x<a$.` },
    { type: "prop", titre: "Les autres cas", items: [
      T`$f(x)\to+\infty$ quand $x\to a$ : $\forall A\in\mathbb{R},\ \exists\eta>0,\ \forall x\in I,\ |x-a|\leqslant\eta\Rightarrow f(x)\geqslant A$.`,
      T`$f(x)\to\ell$ quand $x\to+\infty$ : $\forall\varepsilon>0,\ \exists B\in\mathbb{R},\ \forall x\in I,\ x\geqslant B\Rightarrow|f(x)-\ell|\leqslant\varepsilon$.`,
      T`Une propriété est vraie <strong>au voisinage</strong> de $a$ si elle est vraie sur $I\cap[a-\eta\,;\,a+\eta]$ pour un $\eta>0$, ou sur $I\cap[B\,;\,+\infty[$ si $a=+\infty$.`
    ] },
    { type: "thm", titre: "Limite finie, donc bornée au voisinage", colle: T`une fonction qui a une limite finie en $a$ est bornée au voisinage de $a$`,
      enonce: T`Si $f$ a une limite finie en $a$, alors $f$ est bornée au voisinage de $a$. Si cette limite est strictement positive, $f$ est strictement positive au voisinage de $a$.`,
      demo: [
        [T`Quel $\varepsilon$ choisir pour borner $f$ ?`, T`$\varepsilon=1$ : au voisinage de $a$, $|f(x)-\ell|\leqslant1$, donc $|f(x)|\leqslant1+|\ell|$.`, T`On applique la définition avec $\varepsilon=1$ : au voisinage de $a$, $|f(x)-\ell|\leqslant1$, donc $|f(x)|\leqslant1+|\ell|$.`],
        [T`Et pour rester au-dessus de $0$ quand $\ell>0$ ?`, T`$\varepsilon=\frac\ell2$ : au voisinage de $a$, $f(x)\geqslant\ell-\frac\ell2=\frac\ell2>0$.`, T`Si $\ell>0$, on l'applique avec $\varepsilon=\frac\ell2>0$ : au voisinage de $a$, $f(x)\geqslant\ell-\frac\ell2=\frac\ell2>0$.`]
      ] },
    { type: "thm", titre: "Limites et suites", colle: "la caractérisation séquentielle de la limite",
      enonce: T`$f(x)\to\ell$ quand $x\to a$ si et seulement si, pour <strong>toute</strong> suite $(x_n)$ de points de $I$ qui tend vers $a$, $f(x_n)\to\ell$.`,
      note: T`Vrai aussi si $a$ ou $\ell$ est infini. En PTSI, seul le sens direct est au programme.`,
      demo: [
        [T`Sens direct : $\varepsilon$ est donné. Qui fournit $\eta$ ? Qui fournit le rang $N$ ?`, T`La limite de $f$ donne $\eta$. La limite de $(x_n)$, appliquée à ce $\eta$, donne $N$ tel que $|x_n-a|\leqslant\eta$ pour $n\geqslant N$. Alors $|f(x_n)-\ell|\leqslant\varepsilon$.`, T`<strong>Sens direct.</strong> Soit $\varepsilon>0$. Il existe $\eta>0$ tel que $|x-a|\leqslant\eta$ entraîne $|f(x)-\ell|\leqslant\varepsilon$. Comme $x_n\to a$, il existe $N$ tel que $|x_n-a|\leqslant\eta$ pour $n\geqslant N$. Pour ces $n$, $|f(x_n)-\ell|\leqslant\varepsilon$.`],
        [T`Réciproque, par contraposée : $f$ ne tend pas vers $\ell$. Que dit la négation de la définition ?`, T`Il existe $\varepsilon>0$ tel que, pour tout $\eta>0$, un point $x\in I$ vérifie $|x-a|\leqslant\eta$ et $|f(x)-\ell|>\varepsilon$.`, T`<strong>Réciproque, par contraposée.</strong> Si $f$ ne tend pas vers $\ell$, il existe $\varepsilon>0$ tel que, pour tout $\eta>0$, un point $x\in I$ vérifie $|x-a|\leqslant\eta$ et $|f(x)-\ell|>\varepsilon$.`],
        [T`Comment en faire une suite qui tend vers $a$ ?`, T`On choisit $\eta=\frac{1}{n+1}$, ce qui donne un point $x_n$. Alors $x_n\to a$, mais $|f(x_n)-\ell|>\varepsilon$ pour tout $n$ : $(f(x_n))$ ne tend pas vers $\ell$.`]
      ] },
    { type: "methode", titre: "Montrer qu'une fonction n'a pas de limite",
      texte: T`On trouve deux suites de même limite $a$ dont les images ont des limites différentes.`,
      exemple: T`Montrer que $f:x\mapsto\sin\frac1x$ n'a pas de limite en $0$.`,
      etapes: [
        ["Première suite", T`$x_n=\frac{1}{n\pi}$ pour $n\geqslant1$ : $x_n\to0$ et $f(x_n)=\sin(n\pi)=0$.`],
        ["Seconde suite", T`$y_n=\frac{1}{2n\pi+\frac\pi2}$ : $y_n\to0$ et $f(y_n)=1$.`],
        ["Conclure", T`Si $f$ avait une limite en $0$, elle serait égale à $0$ et à $1$ : c'est impossible, car la limite est unique.`]
      ] },
    { type: "pieges", items: [
      ["Tester une seule suite", T`$f(x_n)\to\ell$ pour une suite ne prouve rien : il faut toutes les suites, ou la définition.`],
      ["Choisir $\\eta$ avant $\\varepsilon$", T`$\eta$ dépend de $\varepsilon$, et souvent de $a$. Il s'écrit après.`],
      ["Oublier un côté", T`$\frac{|x|}{x}$ tend vers $1$ à droite de $0$ et vers $-1$ à gauche : pas de limite en $0$.`]
    ] }
  ],
  atoi: T`Soit $f:x\mapsto x^2$ et $a\in\mathbb{R}$. En revenant à la définition, montre que $f(x)\to a^2$ quand $x\to a$. Commence par supposer $|x-a|\leqslant1$ pour majorer $|x+a|$.`
},
/* ================================================================== 6.2 */
{
  id: "calcul-limites", num: "6.2", titre: "Calculer des limites", court: "Calcul de limites", duree: 35,
  accroche: T`On ne revient presque jamais à la définition. On transforme l'expression jusqu'à voir une limite connue, ou on la coince entre deux autres.`,
  avant: [["Fonctions cosinus et sinus", "trigo-fonctions"], ["Fonction logarithme népérien", "logarithme"]],
  vignette: "coince",
  blocs: [
    { type: "def", titre: "Formes indéterminées", figure: "coince",
      texte: T`Somme, produit, quotient et composée de limites se calculent comme pour les suites. Cinq formes demandent une transformation :`,
      formule: T`\infty-\infty\quad0\times\infty\quad\frac{\infty}{\infty}\quad\frac00\quad1^\infty`,
      suite: T`<strong>Composée.</strong> Si $u(x)\to b$ quand $x\to a$ et $g(y)\to\ell$ quand $y\to b$, alors $g(u(x))\to\ell$ quand $x\to a$. C'est ce théorème qui autorise un changement de variable.` },
    { type: "thm", titre: "Limite par encadrement", colle: "le théorème d'encadrement pour les fonctions",
      enonce: T`Si $g\leqslant f\leqslant h$ au voisinage de $a$ et si $g$ et $h$ ont la même limite finie $\ell$ en $a$, alors $f(x)\to\ell$ quand $x\to a$.`,
      note: T`Avec une seule inégalité : si $f\geqslant g$ et $g(x)\to+\infty$, alors $f(x)\to+\infty$.`,
      demo: [
        [T`$\varepsilon$ est donné. Combien d'informations faut-il réunir ?`, T`Trois : l'encadrement, $g(x)\geqslant\ell-\varepsilon$ et $h(x)\leqslant\ell+\varepsilon$. Chacune est vraie au voisinage de $a$. Le plus petit des trois $\eta$ convient pour les trois à la fois.`, T`Soit $\varepsilon>0$. Au voisinage de $a$, on a à la fois $g\leqslant f\leqslant h$, $g(x)\geqslant\ell-\varepsilon$ et $h(x)\leqslant\ell+\varepsilon$ : il suffit de prendre le plus petit des trois $\eta$.`],
        [T`Que dire alors de $f(x)$ ?`, T`$\ell-\varepsilon\leqslant g(x)\leqslant f(x)\leqslant h(x)\leqslant\ell+\varepsilon$, donc $|f(x)-\ell|\leqslant\varepsilon$.`]
      ] },
    { type: "thm", titre: "Limites usuelles", colle: T`la limite de $\frac{\sin x}{x}$ en $0$`,
      enonce: T`Quand $x\to0$ : $\frac{\sin x}{x}\to1$, $\frac{e^x-1}{x}\to1$, $\frac{\ln(1+x)}{x}\to1$ et $\frac{1-\cos x}{x^2}\to\frac12$.`,
      titreDemo: "Pourquoi ?",
      demo: [
        [T`Pour les trois premières : quel nombre dérivé reconnais-tu ?`, T`$\frac{\sin x-\sin0}{x-0}\to\sin'(0)=\cos0=1$. De même avec $\exp'(0)=1$ et avec la dérivée de $x\mapsto\ln(1+x)$ en $0$, qui vaut $1$.`],
        [T`Pour la dernière : comment se ramener à $\frac{\sin u}{u}$ ?`, T`$1-\cos x=2\sin^2\frac x2$, donc $\frac{1-\cos x}{x^2}=\frac12\left(\frac{\sin u}{u}\right)^2$ avec $u=\frac x2\to0$. La limite est $\frac12$.`]
      ] },
    { type: "thm", titre: "Limite monotone", admis: true,
      enonce: T`Soit $f$ croissante sur $]a\,;\,b[$, avec $a$ et $b$ finis ou infinis. $f$ a une limite en $b$ : c'est $\sup f$ si $f$ est majorée, $+\infty$ sinon. En tout point $c$ de $]a\,;\,b[$, $f$ a une limite à gauche et une limite à droite, et $f(c^-)\leqslant f(c)\leqslant f(c^+)$.`,
      note: T`La démonstration reprend celle des suites (fiche 5.3), avec la caractérisation de la borne supérieure.` },
    { type: "methode", titre: "Lever une indétermination",
      texte: T`Au choix : factoriser le terme dominant, multiplier par la quantité conjuguée, reconnaître un taux d'accroissement, changer de variable, encadrer.`,
      exemple: T`Calculer les limites de $\frac{\sin(3x)}{e^{2x}-1}$ en $0$ et de $x\ln\left(1+\frac5x\right)$ en $+\infty$.`,
      etapes: [
        ["Faire apparaître", T`$\frac{\sin(3x)}{e^{2x}-1}=\frac32\times\frac{\sin(3x)}{3x}\times\frac{2x}{e^{2x}-1}$, qui tend vers $\frac32$.`],
        ["Changer de variable", T`Avec $h=\frac5x\to0$, $x\ln\left(1+\frac5x\right)=5\,\frac{\ln(1+h)}{h}$, qui tend vers $5$.`]
      ] },
    { type: "pieges", items: [
      ["Remplacer un morceau par sa limite", T`$\frac{\sin x}{x}$ : remplacer $\sin x$ par $0$ donne $0$, ce qui est faux. On passe à la limite partout, ou nulle part.`],
      ["Lire $1^\\infty=1$", T`$(1+x)^{\frac1x}\to e$ quand $x\to0$. Passe par $e^{\frac{\ln(1+x)}{x}}$.`],
      ["Perdre l'inégalité stricte", T`$x>0$ pour tout $x>0$, mais la limite en $0$ est $0$ : à la limite, une inégalité stricte devient large.`]
    ] }
  ],
  atoi: T`Calcule la limite de $\left(\cos x\right)^{\frac{1}{x^2}}$ quand $x\to0$. Commence par $\frac{\ln(\cos x)}{\cos x-1}$.`
},
/* ================================================================== 6.3 */
{
  id: "continuite-point", num: "6.3", titre: "Continuité en un point", court: "Continuité", duree: 30,
  accroche: T`« On trace la courbe sans lever le crayon » : c'est une image, pas une définition. La continuité se vérifie point par point, avec une limite.`,
  avant: [["Limites de suites", "limites-suites"], ["Fonctions de référence", "reference"]],
  vignette: "trou",
  blocs: [
    { type: "def", titre: "Continuité en un point", figure: "prolongement",
      texte: T`Soit $f$ définie sur un intervalle $I$ et $a\in I$. $f$ est <strong>continue en $a$</strong> si $f(x)\to f(a)$ quand $x\to a$, c'est-à-dire :`,
      formule: T`\forall\varepsilon>0,\ \exists\eta>0,\ \forall x\in I,\ |x-a|\leqslant\eta\Rightarrow|f(x)-f(a)|\leqslant\varepsilon`,
      suite: T`$f$ est continue sur $I$ si elle est continue en tout point de $I$. Continue à droite : $f(x)\to f(a)$ quand $x\to a$ avec $x>a$. Continue en $a$ équivaut à continue à droite et à gauche.` },
    { type: "prop", titre: "Ce qui se conserve", items: [
      T`Somme, produit, quotient (si le dénominateur ne s'annule pas) et composée de fonctions continues sont continus. Toutes les fonctions usuelles sont continues sur leur ensemble de définition. La partie entière ne l'est en aucun entier.`,
      T`<strong>Prolongement par continuité.</strong> Si $f$ est définie sur $I$ sauf en $a$ et si $f(x)\to\ell\in\mathbb{R}$ quand $x\to a$, on pose $f(a)=\ell$ : la fonction obtenue est continue en $a$.`
    ] },
    { type: "thm", titre: "Continuité et suites", colle: T`la caractérisation séquentielle de la continuité, et son usage pour $u_{n+1}=f(u_n)$`,
      enonce: T`$f$ est continue en $a$ si et seulement si, pour toute suite $(x_n)$ de $I$ qui tend vers $a$, $f(x_n)\to f(a)$. En particulier, si $u_{n+1}=f(u_n)$, si $u_n\to\ell\in I$ et si $f$ est continue en $\ell$, alors $f(\ell)=\ell$.`,
      demo: [
        [T`D'où vient l'équivalence ?`, T`C'est la caractérisation séquentielle de la limite (fiche 6.1), avec la limite $f(a)$.`],
        [T`Pour la suite récurrente : quelles sont les deux limites de $(u_{n+1})$ ?`, T`$u_{n+1}\to\ell$, comme suite extraite, et $u_{n+1}=f(u_n)\to f(\ell)$, par continuité. La limite est unique : $f(\ell)=\ell$.`]
      ] },
    { type: "thm", titre: T`Deux fonctions continues égales sur $\mathbb{Q}$`, colle: T`deux fonctions continues sur $\mathbb{R}$ et égales sur $\mathbb{Q}$ sont égales`,
      enonce: T`Si $f$ et $g$ sont continues sur $\mathbb{R}$ et si $f(r)=g(r)$ pour tout $r\in\mathbb{Q}$, alors $f=g$.`,
      demo: [
        [T`Soit $x\in\mathbb{R}$. Comment l'atteindre avec des rationnels ?`, T`$\mathbb{Q}$ est dense dans $\mathbb{R}$ : il existe une suite $(r_n)$ de rationnels qui tend vers $x$, par exemple ses approximations décimales.`],
        [T`Que donne le passage à la limite ?`, T`$f(r_n)=g(r_n)$ pour tout $n$. Par continuité, $f(r_n)\to f(x)$ et $g(r_n)\to g(x)$. Donc $f(x)=g(x)$.`]
      ] },
    { type: "methode", titre: "Étudier la continuité d'une fonction définie par morceaux",
      texte: T`Sur chaque morceau ouvert, on cite les théorèmes. Au point de raccord, on compare trois nombres : limite à gauche, limite à droite, valeur.`,
      exemple: T`$f(x)=\frac{\sin(2x)}{x}$ si $x<0$ et $f(x)=x+m$ si $x\geqslant0$. Pour quel $m$ est-elle continue sur $\mathbb{R}$ ?`,
      etapes: [
        ["Hors du raccord", T`$f$ est continue sur $]-\infty\,;\,0[$ (quotient) et sur $]0\,;\,+\infty[$ (affine).`],
        ["Au raccord", T`À gauche, $f(x)\to2$. À droite, $f(x)\to m=f(0)$.`],
        ["Conclure", T`$f$ est continue sur $\mathbb{R}$ si et seulement si $m=2$.`]
      ] },
    { type: "pieges", items: [
      ["Confondre trou et saut", T`$\frac{\sin x}{x}$ n'est pas définie en $0$, mais on peut la prolonger. $\frac{|x|}{x}$ ne se prolonge pas : les deux limites diffèrent.`],
      ["Croire à la réciproque des opérations", T`$f+g$ peut être continue sans que $f$ et $g$ le soient : essaie $g=-f$.`],
      ["Oublier la valeur au point", T`Si les deux limites sont égales à $\ell$ mais que $f(a)\neq\ell$, $f$ n'est pas continue en $a$.`]
    ] }
  ],
  atoi: T`Soit $f:\mathbb{R}\to\mathbb{R}$ continue en $0$ et telle que $f(2x)=f(x)$ pour tout réel $x$. Montre que $f$ est constante. Écris $f(x)$ avec $\frac{x}{2^n}$.`
},
/* ================================================================== 6.4 */
{
  id: "continuite-intervalle", num: "6.4", titre: "Continuité sur un intervalle", court: "Valeurs intermédiaires", duree: 45,
  accroche: T`Une fonction continue sur un intervalle ne saute aucune valeur. Sur un segment, elle atteint en plus son maximum et son minimum. Ces deux théorèmes prouvent qu'une solution existe, sans la calculer.`,
  avant: [["Variations et extremums", "variations"], ["Limites de suites", "limites-suites"]],
  vignette: "tvi",
  blocs: [
    { type: "def", titre: "Le principe de dichotomie", figure: "tvi",
      texte: T`$f$ est continue sur $[a\,;\,b]$ et change de signe entre $a$ et $b$. On coupe le segment en deux, on garde une moitié où $f$ change encore de signe, et on recommence. La longueur est divisée par $2$ à chaque étape :`,
      formule: T`b_n-a_n=\frac{b-a}{2^n}`,
      suite: T`Les segments se resserrent autour d'une solution de $f(x)=0$ : c'est une démonstration et un algorithme.` },
    { type: "thm", titre: "Théorème des valeurs intermédiaires", colle: "le théorème des valeurs intermédiaires",
      enonce: T`Soit $f$ continue sur un intervalle $I$, et $a<b$ deux points de $I$. Tout réel compris entre $f(a)$ et $f(b)$ a au moins un antécédent dans $[a\,;\,b]$. Autrement dit, l'image d'un intervalle par une fonction continue est un intervalle.`,
      demo: [
        [T`Soit $y$ entre $f(a)$ et $f(b)$. Comment se ramener à chercher un zéro ?`, T`On étudie $g=f-y$ ou $g=y-f$, choisie pour que $g(a)\leqslant0\leqslant g(b)$. $g$ est continue.`, T`Soit $y$ entre $f(a)$ et $f(b)$. Quitte à étudier $f-y$ ou $y-f$, on cherche un zéro d'une fonction $g$ continue sur $[a\,;\,b]$ telle que $g(a)\leqslant0\leqslant g(b)$.`],
        [T`Comment construire les segments de la dichotomie ?`, T`$a_0=a$, $b_0=b$. Si $m$ est le milieu de $[a_n\,;\,b_n]$, on garde $[m\,;\,b_n]$ si $g(m)\leqslant0$, $[a_n\,;\,m]$ sinon. On a toujours $g(a_n)\leqslant0\leqslant g(b_n)$ et $b_n-a_n=\frac{b-a}{2^n}$.`, T`On pose $a_0=a$ et $b_0=b$. Soit $m$ le milieu de $[a_n\,;\,b_n]$ : on garde $[m\,;\,b_n]$ si $g(m)\leqslant0$, $[a_n\,;\,m]$ sinon. Par récurrence, $g(a_n)\leqslant0\leqslant g(b_n)$ et $b_n-a_n=\frac{b-a}{2^n}$.`],
        [T`Pourquoi obtient-on un zéro de $g$ ?`, T`$(a_n)$ et $(b_n)$ sont adjacentes : elles ont la même limite $c\in[a\,;\,b]$. Par continuité, $g(a_n)\to g(c)$ et $g(b_n)\to g(c)$. En passant à la limite, $g(c)\leqslant0$ et $g(c)\geqslant0$ : $g(c)=0$.`]
      ] },
    { type: "thm", titre: "Bornes atteintes",
      enonce: T`Une fonction continue sur un <strong>segment</strong> $[a\,;\,b]$ est bornée et atteint ses bornes : elle a un maximum et un minimum. L'image d'un segment par une fonction continue est donc un segment.`,
      note: T`En PCSI et en PTSI, on l'admet.` },
    { type: "thm", titre: "Bornes atteintes : la démonstration", mpsi: true, colle: "le théorème des bornes atteintes",
      enonce: T`Soit $f$ continue sur $[a\,;\,b]$ et $M=\sup f\in\mathbb{R}\cup\{+\infty\}$. Alors $M$ est fini, et il existe $c\in[a\,;\,b]$ tel que $f(c)=M$.`,
      demo: [
        [T`Comment approcher $M$ ?`, T`Par définition de la borne supérieure, il existe une suite $(x_n)$ de $[a\,;\,b]$ telle que $f(x_n)\to M$.`],
        [T`$(x_n)$ ne converge pas forcément. Que faire ?`, T`Elle est bornée : d'après Bolzano-Weierstrass, on en extrait $x_{\varphi(n)}\to c$, et $c\in[a\,;\,b]$ car les inégalités larges passent à la limite. Par continuité, $f(x_{\varphi(n)})\to f(c)$. Or cette suite tend vers $M$ : $M=f(c)$, donc $M$ est fini et atteint. Pour le minimum, on applique ce résultat à $-f$.`]
      ] },
    { type: "thm", titre: "Théorème de la bijection", admis: true,
      enonce: T`Si $f$ est continue et strictement monotone sur un intervalle $I$, elle réalise une bijection de $I$ sur l'intervalle $f(I)$, et $f^{-1}$ est continue sur $f(I)$, strictement monotone, de même sens que $f$.`,
      note: T`L'existence vient des valeurs intermédiaires, l'unicité de la stricte monotonie. On admet la continuité de $f^{-1}$.` },
    { type: "methode", titre: T`Montrer que $f$ a un point fixe`,
      texte: T`On cherche un zéro de la différence $g(x)=f(x)-x$.`,
      exemple: T`Soit $f:[0\,;\,1]\to[0\,;\,1]$ continue. Montrer que l'équation $f(x)=x$ a une solution.`,
      etapes: [
        ["Poser", T`$g:x\mapsto f(x)-x$ est continue sur $[0\,;\,1]$.`],
        ["Regarder les bornes", T`$g(0)=f(0)\geqslant0$ et $g(1)=f(1)-1\leqslant0$.`],
        ["Conclure", T`D'après le théorème des valeurs intermédiaires, $g$ s'annule en un point $c$ : $f(c)=c$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'intervalle", T`$x\mapsto\frac1x$ est continue sur $\mathbb{R}^*$, négative en $-1$, positive en $1$, et ne s'annule jamais.`],
      ["Oublier que le segment est fermé", T`Sur $]0\,;\,1]$, $\frac1x$ est continue et n'est pas majorée.`],
      ["Demander l'unicité au théorème", T`Il donne « au moins une » solution. Pour « exactement une », ajoute la stricte monotonie.`]
    ] }
  ],
  atoi: T`Montre que toute fonction polynôme de degré $3$ a au moins une racine réelle. Que dire en degré $4$ ?`
},
/* ================================================================== 6.5 */
{
  id: "derivabilite", num: "6.5", titre: "Dérivabilité", court: "Dérivabilité", duree: 45,
  accroche: T`Approche-toi assez près d'une courbe lisse : tu ne vois plus qu'une droite. Écrire cela avec des formules suffit pour démontrer toutes les règles de dérivation.`,
  avant: [["Fonctions dérivées", "derivees"], ["Équation de tangente", "nombre-derive"]],
  vignette: "loupe",
  blocs: [
    { type: "def", titre: "Nombre dérivé", figure: "loupe",
      texte: T`Soit $f$ définie sur un intervalle $I$ et $a\in I$. $f$ est <strong>dérivable en $a$</strong> si son taux d'accroissement en $a$ a une limite <strong>finie</strong> :`,
      formule: T`f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}`,
      suite: T`Avec $x>a$ ou $x<a$, on obtient la dérivée à droite ou à gauche. Si $a$ n'est pas une borne de $I$, $f$ est dérivable en $a$ quand ces deux nombres existent et sont égaux. En cinématique, $f'(a)$ est la vitesse à l'instant $a$.` },
    { type: "thm", titre: T`Développement limité à l'ordre $1$`, colle: "le développement limité à l'ordre 1, et dérivable entraîne continue",
      enonce: T`$f$ est dérivable en $a$ si et seulement s'il existe un réel $m$ et une fonction $\varepsilon$ de limite $0$ en $0$ tels que $f(a+h)=f(a)+mh+h\varepsilon(h)$. Dans ce cas, $m=f'(a)$, et $f$ est continue en $a$.`,
      demo: [
        [T`$f$ est dérivable en $a$. Comment définir $\varepsilon(h)$ pour que l'égalité soit vraie ?`, T`On isole $\varepsilon(h)$ : pour $h\neq0$, $\varepsilon(h)=\frac{f(a+h)-f(a)}{h}-f'(a)$, et $\varepsilon(0)=0$. Par définition de $f'(a)$, $\varepsilon(h)\to0$.`, T`Si $f$ est dérivable en $a$, on pose $\varepsilon(h)=\frac{f(a+h)-f(a)}{h}-f'(a)$ pour $h\neq0$, et $\varepsilon(0)=0$. L'égalité est vraie avec $m=f'(a)$, et $\varepsilon(h)\to0$ par définition de $f'(a)$.`],
        [T`Et si l'égalité est vraie avec un réel $m$ ?`, T`$\frac{f(a+h)-f(a)}{h}=m+\varepsilon(h)\to m$ : $f$ est dérivable en $a$ et $f'(a)=m$.`, T`Réciproquement, si l'égalité est vraie, $\frac{f(a+h)-f(a)}{h}=m+\varepsilon(h)\to m$ : $f$ est dérivable en $a$ et $f'(a)=m$.`],
        [T`Pourquoi $f$ est-elle continue en $a$ ?`, T`$mh+h\varepsilon(h)\to0$ quand $h\to0$, donc $f(a+h)\to f(a)$.`]
      ] },
    { type: "thm", titre: "Produit et composée", colle: "la dérivée d'un produit et d'une composée",
      enonce: T`Si $f$ et $g$ sont dérivables en $a$, $fg$ aussi, et $(fg)'(a)=f'(a)g(a)+f(a)g'(a)$. Si $f$ est dérivable en $a$ et $g$ en $f(a)$, $g\circ f$ est dérivable en $a$, et $(g\circ f)'(a)=f'(a)\,g'(f(a))$.`,
      demo: [
        [T`Pour le produit, comment faire apparaître les deux taux d'accroissement ?`, T`On ajoute et on retire $f(a)g(x)$ : $\frac{f(x)g(x)-f(a)g(a)}{x-a}=\frac{f(x)-f(a)}{x-a}\,g(x)+f(a)\,\frac{g(x)-g(a)}{x-a}$. Comme $g$ est continue en $a$, la limite est $f'(a)g(a)+f(a)g'(a)$.`, T`<strong>Produit.</strong> On ajoute et on retire $f(a)g(x)$ : $\frac{f(x)g(x)-f(a)g(a)}{x-a}=\frac{f(x)-f(a)}{x-a}\,g(x)+f(a)\,\frac{g(x)-g(a)}{x-a}$. Comme $g$ est continue en $a$, la limite est $f'(a)g(a)+f(a)g'(a)$.`],
        [T`Pour la composée, on pose $b=f(a)$ et $k=f(a+h)-b$. Quel développement écrire pour $g$ ?`, T`$g(b+k)=g(b)+g'(b)k+k\varepsilon(k)$, avec $\varepsilon(0)=0$ et $\varepsilon$ de limite $0$ en $0$. Cette égalité reste vraie si $k=0$ : c'est l'intérêt du développement, car on n'a pas divisé par $k$.`, T`<strong>Composée.</strong> Soit $b=f(a)$ et $k=f(a+h)-b$. On écrit $g(b+k)=g(b)+g'(b)k+k\varepsilon(k)$, avec $\varepsilon(0)=0$ et $\varepsilon$ de limite $0$ en $0$. Cette égalité reste vraie si $k=0$ : on n'a pas divisé par $k$.`],
        [T`Que devient cette égalité quand on la divise par $h$ ?`, T`$\frac{g(f(a+h))-g(f(a))}{h}=\frac kh\left(g'(b)+\varepsilon(k)\right)$. Quand $h\to0$, $\frac kh\to f'(a)$ et $k\to0$ : la limite est $f'(a)\,g'(f(a))$.`, T`On divise par $h\neq0$ : $\frac{g(f(a+h))-g(f(a))}{h}=\frac kh\left(g'(b)+\varepsilon(k)\right)$. Quand $h\to0$, $\frac kh\to f'(a)$ et $k\to0$ : la limite est $f'(a)\,g'(f(a))$.`]
      ] },
    { type: "thm", titre: "Dérivée d'une réciproque", colle: "la dérivée d'une fonction réciproque",
      enonce: T`Soit $f$ continue et strictement monotone sur $I$, dérivable en $a$, et $b=f(a)$. Si $f'(a)\neq0$, $f^{-1}$ est dérivable en $b$ et $(f^{-1})'(b)=\frac{1}{f'(a)}$.`,
      note: T`Si $f'(a)=0$, $f^{-1}$ n'est pas dérivable en $b$ : sa courbe a une tangente verticale.`,
      demo: [
        [T`On étudie le taux d'accroissement de $f^{-1}$ en $b$. Quel changement de variable faire ?`, T`$x=f^{-1}(y)$ : $\frac{f^{-1}(y)-f^{-1}(b)}{y-b}=\frac{x-a}{f(x)-f(a)}$. Si $y\neq b$, alors $x\neq a$ et $f(x)\neq f(a)$.`, T`Pour $y\neq b$, posons $x=f^{-1}(y)$ : $x\neq a$ et $\frac{f^{-1}(y)-f^{-1}(b)}{y-b}=\frac{x-a}{f(x)-f(a)}$.`],
        [T`Vers quoi tend $x$ quand $y\to b$ ? Quel théorème l'affirme ?`, T`$f^{-1}$ est continue (théorème de la bijection), donc $x\to f^{-1}(b)=a$. Le quotient tend vers $\frac{1}{f'(a)}$, car $f'(a)\neq0$.`]
      ] },
    { type: "methode", titre: "Étudier la dérivabilité en un point de raccord",
      texte: T`On revient au taux d'accroissement, à gauche puis à droite.`,
      exemple: T`$f(x)=\sin(2x)$ si $x<0$ et $f(x)=ax+b$ si $x\geqslant0$. Pour quels $a$ et $b$ est-elle dérivable en $0$ ?`,
      etapes: [
        ["D'abord la continuité", T`À gauche, $f(x)\to0$, et $f(0)=b$ : il faut $b=0$.`],
        ["Les deux taux en $0$", T`À gauche, $\frac{\sin(2x)}{x}\to2$. À droite, $\frac{ax}{x}=a$.`],
        ["Conclure", T`$f$ est dérivable en $0$ si et seulement si $a=2$ et $b=0$. Alors $f'(0)=2$.`]
      ] },
    { type: "pieges", items: [
      ["Croire que continue entraîne dérivable", T`$|x|$ est continue en $0$, avec deux dérivées différentes : $-1$ à gauche, $1$ à droite.`],
      ["Accepter une limite infinie", T`$\frac{\sqrt x}{x}\to+\infty$ : la racine carrée n'est pas dérivable en $0$.`],
      ["Dériver en dehors du domaine de la règle", T`$x\mapsto x\sqrt x$ est dérivable en $0$, alors que $\sqrt x$ ne l'est pas. En un tel point, reviens au taux.`]
    ] }
  ],
  atoi: T`Soit $f$ dérivable en $a$. Montre que $\frac{f(a+h)-f(a-h)}{2h}\to f'(a)$ quand $h\to0$. La réciproque est-elle vraie ?`
},
/* ================================================================== 6.6 */
{
  id: "rolle", num: "6.6", titre: "Rolle et accroissements finis", court: "Accroissements finis", duree: 45,
  accroche: T`Une voiture parcourt $130$ km en une heure. À un instant au moins, son compteur a affiché exactement $130$. Ce résultat relie la dérivée, qui est locale, à ce qui se passe sur tout un intervalle.`,
  avant: [["Variations et extremums", "variations"], ["Signe de la dérivée et variations", "variations-derivee"]],
  vignette: "corde",
  blocs: [
    { type: "def", titre: "Extremum local, point critique", figure: "corde",
      texte: T`$f$ a un <strong>maximum local</strong> en $a$ si $f(x)\leqslant f(a)$ pour tout $x$ de $I$ assez proche de $a$ ; un minimum local si $f(x)\geqslant f(a)$. Un <strong>point critique</strong> de $f$ est un point $a$ où`,
      formule: T`f'(a)=0`,
      suite: T`La figure montre une corde et les tangentes qui lui sont parallèles : il y en a toujours au moins une.`, suiteEcran: true },
    { type: "thm", titre: "Condition nécessaire d'extremum", colle: "en un extremum local intérieur, la dérivée est nulle",
      enonce: T`Si $f$ est dérivable en $a$, si $a$ n'est pas une borne de $I$ et si $f$ a un extremum local en $a$, alors $f'(a)=0$.`,
      note: T`La réciproque est fausse : pour $x\mapsto x^3$, $0$ est un point critique, sans extremum.`,
      demo: [
        [T`Prenons un maximum local. Quel est le signe du taux d'accroissement de chaque côté de $a$ ?`, T`$f(x)-f(a)\leqslant0$ au voisinage de $a$. À droite, le taux est négatif ou nul ; à gauche, il est positif ou nul.`, T`Prenons un maximum local. Au voisinage de $a$, $f(x)-f(a)\leqslant0$ : le taux $\frac{f(x)-f(a)}{x-a}$ est négatif ou nul à droite de $a$, positif ou nul à gauche.`],
        [T`Que donne le passage à la limite ? Où sert l'hypothèse « $a$ n'est pas une borne » ?`, T`À droite, $f'(a)\leqslant0$ ; à gauche, $f'(a)\geqslant0$. On a besoin des deux côtés. Donc $f'(a)=0$. Pour un minimum, on applique ceci à $-f$.`, T`Comme $a$ n'est pas une borne, on passe à la limite des deux côtés : $f'(a)\leqslant0$ et $f'(a)\geqslant0$. Donc $f'(a)=0$. Pour un minimum, on applique ceci à $-f$.`]
      ] },
    { type: "thm", titre: "Théorème de Rolle", colle: "le théorème de Rolle",
      enonce: T`Soit $a<b$. Si $f$ est continue sur $[a\,;\,b]$, dérivable sur $]a\,;\,b[$ et si $f(a)=f(b)$, alors il existe $c\in{]a\,;\,b[}$ tel que $f'(c)=0$.`,
      demo: [
        [T`Quel théorème donne des extremums, et avec quelle hypothèse ?`, T`$f$ est continue sur le segment $[a\,;\,b]$ : elle y atteint un maximum $M$ et un minimum $m$.`],
        [T`Que se passe-t-il si $M$ et $m$ sont tous deux atteints seulement aux bornes ?`, T`Alors $m=M=f(a)$, car $f(a)=f(b)$ : $f$ est constante, et tout $c$ de $]a\,;\,b[$ convient.`, T`Si $M$ et $m$ sont tous deux égaux à $f(a)=f(b)$, $f$ est constante et tout $c$ de $]a\,;\,b[$ convient.`],
        [T`Et sinon ?`, T`L'un des deux est différent de $f(a)$ : il est atteint en un point $c$ de $]a\,;\,b[$. C'est un extremum intérieur, donc $f'(c)=0$.`, T`Sinon, l'un des deux est différent de $f(a)$ : il est atteint en un point $c$ de $]a\,;\,b[$. C'est un extremum intérieur, donc $f'(c)=0$.`]
      ] },
    { type: "thm", titre: "Égalité des accroissements finis", colle: "l'égalité des accroissements finis",
      enonce: T`Soit $a<b$. Si $f$ est continue sur $[a\,;\,b]$ et dérivable sur $]a\,;\,b[$, alors il existe $c\in{]a\,;\,b[}$ tel que $f(b)-f(a)=f'(c)(b-a)$.`,
      note: T`Une tangente au moins est parallèle à la corde. Pour un mobile, la vitesse moyenne est atteinte à un instant au moins.`,
      demo: [
        [T`On veut appliquer Rolle. Que retrancher à $f$ pour obtenir la même valeur en $a$ et en $b$ ?`, T`La fonction affine de même corde : $g(x)=f(x)-m(x-a)$ avec $m=\frac{f(b)-f(a)}{b-a}$.`, T`Soit $m=\frac{f(b)-f(a)}{b-a}$ et $g(x)=f(x)-m(x-a)$.`],
        [T`$g$ vérifie-t-elle les hypothèses de Rolle ? Que conclure ?`, T`$g$ est continue sur $[a\,;\,b]$, dérivable sur $]a\,;\,b[$, et $g(a)=f(a)=g(b)$. Il existe donc $c$ avec $g'(c)=f'(c)-m=0$, soit $f'(c)=m$.`]
      ] },
    { type: "thm", titre: "Dérivée et variations", colle: "le lien entre le signe de la dérivée et les variations",
      enonce: T`Soit $f$ dérivable sur un intervalle $I$. $f$ est constante si et seulement si $f'=0$. $f$ est croissante si et seulement si $f'\geqslant0$. $f$ est strictement croissante si et seulement si $f'\geqslant0$ et si $f'$ n'est nulle sur aucun intervalle $[\alpha\,;\,\beta]$ avec $\alpha<\beta$.`,
      demo: [
        [T`Si $f$ est croissante, quel est le signe du taux d'accroissement ?`, T`Il est positif ou nul : à la limite, $f'\geqslant0$.`, T`Si $f$ est croissante, tous ses taux d'accroissement sont positifs ou nuls : à la limite, $f'\geqslant0$.`],
        [T`Réciproquement, si $f'\geqslant0$, comment comparer $f(x)$ et $f(y)$ avec $x<y$ ?`, T`Il existe $c$ entre $x$ et $y$ tel que $f(y)-f(x)=f'(c)(y-x)\geqslant0$. C'est ici que $I$ doit être un intervalle. Avec $f'=0$, on obtient $f(y)=f(x)$.`, T`Réciproquement, soit $f'\geqslant0$ et $x<y$ dans $I$. Comme $I$ est un intervalle, l'égalité des accroissements finis donne $c$ entre $x$ et $y$ tel que $f(y)-f(x)=f'(c)(y-x)\geqslant0$. Avec $f'=0$, on obtient $f(y)=f(x)$.`],
        [T`Quand une fonction croissante n'est-elle pas strictement croissante ?`, T`Quand $f(\alpha)=f(\beta)$ pour deux points $\alpha<\beta$. Elle est alors constante sur $[\alpha\,;\,\beta]$, ce qui équivaut à $f'=0$ sur cet intervalle.`, T`Une fonction croissante ne l'est pas strictement quand $f(\alpha)=f(\beta)$ pour deux points $\alpha<\beta$. Elle est alors constante sur $[\alpha\,;\,\beta]$, ce qui équivaut à $f'=0$ sur cet intervalle.`]
      ] },
    { type: "methode", titre: T`Compter les zéros avec Rolle`,
      texte: T`Entre deux zéros de $f$, il y a un zéro de $f'$. Donc si $f'$ a $p$ zéros sur un intervalle, $f$ en a au plus $p+1$.`,
      exemple: T`Montrer que $e^x=1+x+\frac{x^2}{2}$ a une seule solution réelle.`,
      etapes: [
        ["Une solution visible", T`$f(x)=e^x-1-x-\frac{x^2}{2}$ s'annule en $0$.`],
        ["Dériver deux fois", T`$f'(x)=e^x-1-x$ et $f''(x)=e^x-1$. $f''$ s'annule seulement en $0$, en changeant de signe : $f'$ a un minimum strict en $0$, égal à $0$.`],
        ["Conclure", T`$f'$ a un seul zéro : Rolle limite $f$ à deux zéros. Mieux : $f'\geqslant0$, avec un seul zéro. $f$ est strictement croissante, et $0$ est la seule solution.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la continuité aux bornes", T`$f(x)=x$ sur $]0\,;\,1]$ et $f(0)=1$ : $f(0)=f(1)$, mais $f'=1$ sur $]0\,;\,1[$.`],
      ["Croire $c$ connu, ou unique", T`$c$ dépend de $a$ et de $b$, et il peut y en avoir plusieurs.`],
      ["Appliquer Rolle à une fonction complexe", T`$x\mapsto e^{ix}$ prend la même valeur en $0$ et en $2\pi$, et sa dérivée $ie^{ix}$ ne s'annule jamais.`]
    ] }
  ],
  atoi: T`Soit $f$ dérivable sur $\mathbb{R}$ et $n$ un entier, $n\geqslant2$. Montre que si $f$ s'annule en $n$ points distincts, $f'$ s'annule en $n-1$ points distincts au moins. Que dire si $f$ est un polynôme de degré $n$ ?`
},
/* ================================================================== 6.7 */
{
  id: "lipschitz", num: "6.7", titre: "Inégalité des accroissements finis", court: "Fonctions lipschitziennes", duree: 35,
  accroche: T`Si le compteur n'a jamais dépassé $90$ km/h, on n'a pas pu faire $200$ km en deux heures. Majorer la dérivée, c'est majorer tous les écarts à la fois. On sait alors combien d'étapes suffisent pour calculer une solution.`,
  avant: [["Valeur absolue et distance", "valeur-absolue"], ["Suites géométriques", "suites-geo"]],
  vignette: "cone",
  blocs: [
    { type: "def", titre: "Fonction lipschitzienne", figure: "cone",
      texte: T`Soit $K\geqslant0$. $f:I\to\mathbb{R}$ est <strong>$K$-lipschitzienne</strong> si, pour tous $x$ et $y$ de $I$ :`,
      formule: T`|f(x)-f(y)|\leqslant K\,|x-y|`,
      suite: T`Toutes les cordes ont une pente comprise entre $-K$ et $K$. Une fonction lipschitzienne est continue : pour $K>0$, $\eta=\frac{\varepsilon}{K}$ convient en tout point. En PTSI, l'inégalité est au programme, mais pas ce mot.` },
    { type: "thm", titre: "Inégalité des accroissements finis", colle: "l'inégalité des accroissements finis",
      enonce: T`Soit $f$ dérivable sur un intervalle $I$. Si $|f'(t)|\leqslant K$ pour tout $t\in I$, alors $f$ est $K$-lipschitzienne sur $I$.`,
      note: T`Exemple : $|\sin x-\sin y|\leqslant|x-y|$. L'inégalité reste vraie pour une fonction de classe $C^1$ à valeurs complexes, alors que l'égalité devient fausse.`,
      demo: [
        [T`Soit $x\neq y$ dans $I$. Quelle égalité relie $f(x)-f(y)$ à la dérivée ?`, T`L'égalité des accroissements finis : il existe $c$ entre $x$ et $y$ tel que $f(x)-f(y)=f'(c)(x-y)$.`, T`Soit $x\neq y$ dans $I$. D'après l'égalité des accroissements finis, il existe $c$ entre $x$ et $y$ tel que $f(x)-f(y)=f'(c)(x-y)$.`],
        [T`Comment se débarrasser de $c$, que l'on ne connaît pas ?`, T`On passe aux valeurs absolues : $|f(x)-f(y)|=|f'(c)|\,|x-y|\leqslant K|x-y|$. Si $x=y$, c'est évident.`]
      ] },
    { type: "thm", titre: T`Suite $u_{n+1}=f(u_n)$ quand $K<1$`, colle: T`la convergence d'une suite $u_{n+1}=f(u_n)$ quand $|f'|\leqslant K<1$`,
      enonce: T`Soit $I$ un intervalle stable par $f$, $\ell\in I$ un point fixe de $f$, et $u_0\in I$. Si $|f'|\leqslant K$ sur $I$ avec $0\leqslant K<1$, alors, pour tout $n$, $|u_n-\ell|\leqslant K^n|u_0-\ell|$. Donc $u_n\to\ell$, et $\ell$ est le seul point fixe de $f$ dans $I$.`,
      demo: [
        [T`Comment passer de $|u_n-\ell|$ à $|u_{n+1}-\ell|$ ?`, T`$u_{n+1}-\ell=f(u_n)-f(\ell)$, donc $|u_{n+1}-\ell|\leqslant K|u_n-\ell|$. Il faut que $u_n$ et $\ell$ soient dans $I$ : c'est le rôle de l'intervalle stable.`, T`$I$ est stable, donc $u_n\in I$ pour tout $n$. Comme $u_{n+1}-\ell=f(u_n)-f(\ell)$, on a $|u_{n+1}-\ell|\leqslant K|u_n-\ell|$.`],
        [T`Et ensuite ?`, T`Par récurrence, $|u_n-\ell|\leqslant K^n|u_0-\ell|$. Comme $0\leqslant K<1$, $K^n\to0$ et $u_n\to\ell$.`],
        [T`Pourquoi n'y a-t-il pas d'autre point fixe ?`, T`Si $\ell'\in I$ est un point fixe, la suite constante égale à $\ell'$ vérifie $u_{n+1}=f(u_n)$. Elle tend donc vers $\ell$ : $\ell'=\ell$.`]
      ] },
    { type: "methode", titre: "Calculer une solution avec une précision donnée",
      texte: T`Quatre étapes : intervalle stable, point fixe, majoration de $|f'|$, nombre d'itérations.`,
      exemple: T`Soit $\ell$ la solution de $\cos x=x$ dans $[0\,;\,1]$. Avec $u_0=1$ et $u_{n+1}=\cos(u_n)$, trouver $n$ tel que $|u_n-\ell|\leqslant10^{-3}$.`,
      etapes: [
        ["Intervalle stable, point fixe", T`$\cos$ décroît sur $[0\,;\,1]$ : $\cos([0\,;\,1])=[\cos1\,;\,1]\subset[0\,;\,1]$. $x\mapsto\cos x-x$ est continue, vaut $1$ en $0$ et $\cos1-1<0$ en $1$ : $\ell$ existe.`],
        ["Majorer la dérivée", T`Sur $[0\,;\,1]$, $|\cos'(t)|=\sin t\leqslant\sin1<0{,}85$.`],
        ["Compter", T`$|u_n-\ell|\leqslant0{,}85^n\times1$. $0{,}85^n\leqslant10^{-3}$ dès que $n\geqslant\frac{3\ln10}{-\ln(0{,}85)}\approx42{,}5$ : $n=43$ convient. En pratique, la suite va plus vite.`]
      ] },
    { type: "pieges", items: [
      ["Se contenter de $|f'|<1$", T`Il faut un $K$ fixe, strictement inférieur à $1$. Avec $f(x)=\sqrt{x^2+1}$, $|f'|<1$ partout, mais $f$ n'a pas de point fixe.`],
      ["Majorer $f'$ sur le mauvais intervalle", T`Il faut un intervalle qui contient $\ell$ et tous les $u_n$.`],
      ["Croire toute fonction continue lipschitzienne", T`La racine carrée ne l'est pas sur $[0\,;\,1]$ : près de $0$, ses cordes sont aussi raides qu'on veut.`]
    ] }
  ],
  atoi: T`Montre que, pour tout entier $n\geqslant1$, $\frac{1}{n+1}\leqslant\ln(n+1)-\ln(n)\leqslant\frac1n$. Que dire de $1+\frac12+\cdots+\frac1n$ ?`
},
/* ================================================================== 6.8 */
{
  id: "classe-ck", num: "6.8", titre: T`Fonctions de classe $C^k$`, titreSimple: "Fonctions de classe Cᵏ", court: "Classe Cᵏ, Leibniz", duree: 35,
  accroche: T`Deux morceaux de courbe se raccordent : sans saut, sans angle, sans changement brusque de courbure. À chaque exigence correspond une dérivée de plus.`,
  avant: [["Fonctions dérivées", "derivees"], ["Coefficients binomiaux", "denombrement"]],
  vignette: "raccord",
  blocs: [
    { type: "def", titre: T`Classe $C^k$`, figure: "raccord",
      texte: T`Soit $k\in\mathbb{N}$. $f$ est <strong>de classe $C^k$</strong> sur $I$ si elle est dérivable $k$ fois et si $f^{(k)}$ est continue sur $I$. Elle est de classe $C^\infty$ si elle l'est pour tout $k$. On a :`,
      formule: T`C^\infty\subset\cdots\subset C^2\subset C^1\subset C^0`,
      suite: T`$C^0$ désigne les fonctions continues. Une fonction de classe $C^1$ est dérivable, mais une fonction dérivable n'est pas toujours de classe $C^1$.` },
    { type: "prop", titre: "Opérations", items: [
      T`Somme, produit, quotient (si le dénominateur ne s'annule pas) et composée de fonctions de classe $C^k$ sont de classe $C^k$.`,
      T`Si $f$ est bijective, de classe $C^k$ avec $k\geqslant1$ et si $f'$ ne s'annule pas, $f^{-1}$ est de classe $C^k$.`,
      T`Pour $f$ à valeurs complexes : $f$ est de classe $C^k$ si et seulement si ses parties réelle et imaginaire le sont.`
    ] },
    { type: "thm", titre: "Formule de Leibniz", colle: "la formule de Leibniz",
      enonce: T`Si $f$ et $g$ sont dérivables $n$ fois sur $I$, $fg$ aussi, et $(fg)^{(n)}=\sum_{k=0}^{n}\binom nkf^{(k)}g^{(n-k)}$.`,
      demo: [
        [T`Quelle formule connue lui ressemble ? Quelle démonstration imiter ?`, T`La formule du binôme : on raisonne par récurrence. Pour $n=0$, les deux membres valent $fg$.`, T`Par récurrence, comme pour la formule du binôme. Pour $n=0$, les deux membres valent $fg$.`],
        [T`On suppose la formule vraie au rang $n$, avec $f$ et $g$ dérivables $n+1$ fois. Que donne la dérivée ?`, T`$(fg)^{(n+1)}$ est la somme, pour $k$ de $0$ à $n$, des termes $\binom nkf^{(k+1)}g^{(n-k)}$ et $\binom nkf^{(k)}g^{(n+1-k)}$.`, T`Si la formule est vraie au rang $n$, et si $f$ et $g$ sont dérivables $n+1$ fois, on dérive chaque produit : $(fg)^{(n+1)}$ est la somme, pour $k$ de $0$ à $n$, des termes $\binom nkf^{(k+1)}g^{(n-k)}$ et $\binom nkf^{(k)}g^{(n+1-k)}$.`],
        [T`Quel est le coefficient de $f^{(k)}g^{(n+1-k)}$ ?`, T`Pour $1\leqslant k\leqslant n$, $\binom{n}{k-1}+\binom nk=\binom{n+1}{k}$ (formule de Pascal). Pour $k=0$ et $k=n+1$, c'est $1$. C'est la formule au rang $n+1$.`]
      ] },
    { type: "thm", titre: "Limite de la dérivée", colle: "le théorème de la limite de la dérivée",
      enonce: T`Soit $f$ continue sur $I$, dérivable sur $I$ sauf peut-être en $a$. Si $f'(x)\to\ell\in\mathbb{R}$ quand $x\to a$, alors $f$ est dérivable en $a$, $f'(a)=\ell$, et $f'$ est continue en $a$. Si $f'(x)\to\pm\infty$, $f$ n'est pas dérivable en $a$ et sa courbe y a une tangente verticale.`,
      demo: [
        [T`Soit $x\neq a$. Comment relier le taux d'accroissement à $f'$ ?`, T`$f$ est continue entre $a$ et $x$, dérivable strictement entre les deux : il existe $c_x$ entre $a$ et $x$ tel que $\frac{f(x)-f(a)}{x-a}=f'(c_x)$.`, T`Soit $x\neq a$. $f$ est continue entre $a$ et $x$ et dérivable strictement entre les deux : il existe $c_x$ entre $a$ et $x$ tel que $\frac{f(x)-f(a)}{x-a}=f'(c_x)$.`],
        [T`Que fait $c_x$ quand $x\to a$ ?`, T`Il est coincé entre $a$ et $x$, donc $c_x\to a$. Le taux $f'(c_x)$ a la même limite que $f'$ en $a$, finie ou infinie.`]
      ] },
    { type: "methode", titre: T`Montrer qu'un prolongement est de classe $C^1$`,
      texte: T`Prolonger par continuité, dériver ailleurs, puis chercher la limite de $f'$.`,
      exemple: T`Montrer que $f:x\mapsto x^2\ln x$, prolongée par $f(0)=0$, est de classe $C^1$ sur $[0\,;\,+\infty[$. Est-elle de classe $C^2$ ?`,
      etapes: [
        ["Continuité", T`$x^2\ln x\to0$ en $0$ (croissances comparées) : $f$ est continue en $0$.`],
        ["Limite de la dérivée", T`Pour $x>0$, $f'(x)=2x\ln x+x\to0$. Donc $f$ est dérivable en $0$, $f'(0)=0$, et $f'$ est continue.`],
        ["Un ordre de plus", T`$f''(x)=2\ln x+3\to-\infty$ : $f'$ n'est pas dérivable en $0$, donc $f$ n'est pas de classe $C^2$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la continuité en $a$", T`$\frac{|x|}{x}$ a une dérivée nulle sur $\mathbb{R}^*$, donc de limite $0$. Mais elle n'est pas continue en $0$.`],
      ["Conclure quand $f'$ n'a pas de limite", T`$x^2\sin\frac1x$, prolongée par $0$, est dérivable en $0$, alors que sa dérivée n'a pas de limite en $0$. Reviens au taux d'accroissement.`],
      ["Se tromper de sens dans Leibniz", T`Les ordres s'additionnent : $k+(n-k)=n$ dans chaque terme.`]
    ] }
  ],
  atoi: T`Soit $f(x)=e^{-\frac1x}$ si $x>0$ et $f(x)=0$ si $x\leqslant0$. Montre que $f$ est de classe $C^1$ sur $\mathbb{R}$. Que vaut $f''(0)$ ?`
},
/* ================================================================== 6.9 */
{
  id: "convexite", num: "6.9", titre: "Convexité", court: "Convexité", duree: 35,
  accroche: T`Une courbe convexe est sous ses cordes et au-dessus de ses tangentes. Une seule phrase, et deux familles d'inégalités sans aucune étude de fonction.`,
  avant: [["Équation de tangente", "nombre-derive"], ["Convexité", "convexite"]],
  vignette: "convexe",
  blocs: [
    { type: "def", titre: "Fonction convexe", figure: "convexe",
      texte: T`$f:I\to\mathbb{R}$ est <strong>convexe</strong> si, pour tous $x$ et $y$ de $I$ et tout $\lambda\in[0\,;\,1]$ :`,
      formule: T`f\left((1-\lambda)x+\lambda y\right)\leqslant(1-\lambda)f(x)+\lambda f(y)`,
      suite: T`Entre $x$ et $y$, la courbe est sous sa corde. $f$ est <strong>concave</strong> si $-f$ est convexe. En PTSI, cette fiche est hors programme.` },
    { type: "thm", titre: "Avec la dérivée", colle: "si la dérivée est croissante, la fonction est convexe",
      enonce: T`Soit $f$ dérivable sur $I$. $f$ est convexe si et seulement si $f'$ est croissante. Si $f$ est deux fois dérivable : $f$ est convexe si et seulement si $f''\geqslant0$.`,
      titreDemo: T`Démonstration : $f'$ croissante entraîne $f$ convexe`,
      demo: [
        [T`Soit $x<y$, $\lambda\in{]0\,;\,1[}$ et $z=(1-\lambda)x+\lambda y$. Combien de fois appliquer l'égalité des accroissements finis ?`, T`Deux fois, de part et d'autre de $z$ : $f(z)-f(x)=f'(c)(z-x)$ et $f(y)-f(z)=f'(d)(y-z)$, avec $x<c<z<d<y$.`, T`Soit $x<y$, $\lambda\in{]0\,;\,1[}$ et $z=(1-\lambda)x+\lambda y$. L'égalité des accroissements finis donne $c$ et $d$ avec $x<c<z<d<y$, $f(z)-f(x)=f'(c)(z-x)$ et $f(y)-f(z)=f'(d)(y-z)$.`],
        [T`Que valent $z-x$ et $y-z$ ?`, T`$z-x=\lambda(y-x)$ et $y-z=(1-\lambda)(y-x)$.`, T`Or $z-x=\lambda(y-x)$ et $y-z=(1-\lambda)(y-x)$.`],
        [T`$f'(c)\leqslant f'(d)$ : comment en tirer l'inégalité cherchée ?`, T`On multiplie par $\lambda(1-\lambda)(y-x)>0$ : $(1-\lambda)\left(f(z)-f(x)\right)\leqslant\lambda\left(f(y)-f(z)\right)$. En regroupant $f(z)$, $f(z)\leqslant(1-\lambda)f(x)+\lambda f(y)$.`, T`Comme $f'(c)\leqslant f'(d)$, on multiplie par $\lambda(1-\lambda)(y-x)>0$ : $(1-\lambda)\left(f(z)-f(x)\right)\leqslant\lambda\left(f(y)-f(z)\right)$. En regroupant $f(z)$, $f(z)\leqslant(1-\lambda)f(x)+\lambda f(y)$.`]
      ] },
    { type: "thm", titre: "Au-dessus des tangentes", colle: "une fonction convexe et dérivable est au-dessus de ses tangentes",
      enonce: T`Si $f$ est convexe et dérivable sur $I$, alors, pour tous $a$ et $x$ de $I$, $f(x)\geqslant f(a)+f'(a)(x-a)$.`,
      note: T`Trois inégalités à connaître : $e^x\geqslant1+x$ sur $\mathbb{R}$, $\ln(1+x)\leqslant x$ sur $]-1\,;\,+\infty[$ et $\sin x\geqslant\frac2\pi x$ sur $\left[0\,;\,\frac\pi2\right]$ (concavité : la courbe est au-dessus de sa corde).`,
      demo: [
        [T`Soit $x\neq a$. Que donne l'égalité des accroissements finis ?`, T`$f(x)-f(a)=f'(c)(x-a)$ avec $c$ entre $a$ et $x$. Donc $f(x)-f(a)-f'(a)(x-a)=\left(f'(c)-f'(a)\right)(x-a)$.`, T`Soit $x\neq a$. Il existe $c$ entre $a$ et $x$ tel que $f(x)-f(a)=f'(c)(x-a)$. Donc $f(x)-f(a)-f'(a)(x-a)=\left(f'(c)-f'(a)\right)(x-a)$.`],
        [T`Quel est le signe de ce produit ?`, T`$f'$ est croissante. Si $x>a$, $c>a$ et les deux facteurs sont positifs ou nuls. Si $x<a$, $c<a$ et les deux sont négatifs ou nuls. Le produit est positif ou nul.`]
      ] },
    { type: "thm", titre: "Inégalité des pentes", mpsi: true, colle: "l'inégalité des pentes",
      enonce: T`$f$ est convexe sur $I$ si et seulement si, pour tout $a\in I$, $x\mapsto\frac{f(x)-f(a)}{x-a}$ est croissante sur $I\setminus\{a\}$. En particulier, si $x<y<z$, $\frac{f(y)-f(x)}{y-x}\leqslant\frac{f(z)-f(x)}{z-x}\leqslant\frac{f(z)-f(y)}{z-y}$.`,
      titreDemo: "Démonstration des deux inégalités",
      demo: [
        [T`Comment écrire $y$ avec $x$ et $z$ ?`, T`$y=(1-\lambda)x+\lambda z$ avec $\lambda=\frac{y-x}{z-x}\in{]0\,;\,1[}$. Par convexité, $f(y)\leqslant(1-\lambda)f(x)+\lambda f(z)$.`, T`Soit $\lambda=\frac{y-x}{z-x}\in{]0\,;\,1[}$ : $y=(1-\lambda)x+\lambda z$. Par convexité, $f(y)\leqslant(1-\lambda)f(x)+\lambda f(z)$.`],
        [T`Comment faire apparaître chaque pente ?`, T`On retranche $f(x)$ : $f(y)-f(x)\leqslant\lambda\left(f(z)-f(x)\right)$, et on divise par $y-x=\lambda(z-x)$. De même, $f(z)-f(y)\geqslant(1-\lambda)\left(f(z)-f(x)\right)$, et on divise par $z-y=(1-\lambda)(z-x)$.`]
      ] },
    { type: "thm", titre: "Inégalité de Jensen", mpsi: true, colle: "l'inégalité de Jensen",
      enonce: T`Soit $f$ convexe sur $I$, $x_1,\ldots,x_n$ dans $I$, et $\lambda_1,\ldots,\lambda_n$ des réels positifs ou nuls de somme $1$. Alors $f\left(\sum_{i=1}^{n}\lambda_ix_i\right)\leqslant\sum_{i=1}^{n}\lambda_if(x_i)$.`,
      note: T`Hors programme en PCSI.`,
      demo: [
        [T`On raisonne par récurrence sur $n$. Quel cas est déjà connu ?`, T`$n=1$ est évident, et $n=2$ est la définition.`, T`Par récurrence sur $n$. Le cas $n=1$ est évident, et $n=2$ est la définition.`],
        [T`Au rang $n+1$, comment regrouper les $n$ premiers points ?`, T`Si $\lambda_{n+1}=1$, les autres sont nuls. Sinon, soit $s=1-\lambda_{n+1}>0$ et $y=\sum_{i=1}^{n}\frac{\lambda_i}{s}x_i$. $y\in I$, et ces coefficients ont pour somme $1$.`, T`Au rang $n+1$ : si $\lambda_{n+1}=1$, les autres coefficients sont nuls. Sinon, soit $s=1-\lambda_{n+1}>0$ et $y=\sum_{i=1}^{n}\frac{\lambda_i}{s}x_i$. $y\in I$, et ces coefficients ont pour somme $1$.`],
        [T`Comment conclure ?`, T`$f(sy+\lambda_{n+1}x_{n+1})\leqslant sf(y)+\lambda_{n+1}f(x_{n+1})$. Or $sf(y)\leqslant\sum_{i=1}^{n}\lambda_if(x_i)$ d'après l'hypothèse de récurrence.`]
      ] },
    { type: "methode", titre: "Démontrer une inégalité par convexité",
      texte: T`On cherche une fonction convexe, puis on choisit : corde ou tangente.`,
      exemple: T`Montrer que, pour $a>0$ et $b>0$, $\sqrt{ab}\leqslant\frac{a+b}{2}$.`,
      etapes: [
        ["Choisir la fonction", T`$\exp$ est convexe, car $\exp''=\exp\geqslant0$.`],
        ["Choisir les points", T`$x=\ln a$, $y=\ln b$ et $\lambda=\frac12$ : $e^{\frac{\ln a+\ln b}{2}}\leqslant\frac{e^{\ln a}+e^{\ln b}}{2}$.`],
        ["Lire", T`$e^{\frac{\ln a+\ln b}{2}}=\sqrt{ab}$ : c'est l'inégalité cherchée.`]
      ] },
    { type: "pieges", items: [
      ["Confondre croissante et convexe", T`$\ln$ est croissante et concave. $e^{-x}$ est décroissante et convexe.`],
      ["Multiplier deux fonctions convexes", T`$x$ et $x^2$ sont convexes sur $\mathbb{R}$, mais pas leur produit $x^3$.`],
      ["Oublier l'intervalle", T`$\frac1x$ est convexe sur $]0\,;\,+\infty[$ et concave sur $]-\infty\,;\,0[$.`]
    ] }
  ],
  atoi: T`Montre qu'une fonction convexe et majorée sur $\mathbb{R}$, supposée dérivable, est constante. Utilise une tangente.`
}
];
