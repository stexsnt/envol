"use strict";
/* Fiches de cours du chapitre 26 (deuxième année) : suites et séries de fonctions. Format décrit en tête de cours-suites.js.
   Chapitre absent en PT. Fiches 26.1 à 26.9 : MP, MPI, PC et PSI. Fiche 26.10 (approximation uniforme) : MP et MPI seulement.
   Théorème de la double limite : énoncé admis (démonstration hors programme partout) ; pour les suites de fonctions, MP et MPI seulement.
   Convergence dominée et intégration terme à terme sur un intervalle quelconque : chapitre 29. Séries entières : chapitre 27.
   Les fonctions sont définies sur un intervalle I de R, à valeurs réelles ou complexes. */
const COURS_SUITES_FONCTIONS = [
/* ================================================================== 26.1 */
{
  id: "convergence-simple", num: "26.1", titre: "Convergence simple", court: "Convergence simple", duree: 35,
  accroche: T`Une suite de fonctions, c'est un film : à chaque image $n$, une nouvelle courbe. Que devient la courbe quand $n$ tend vers l'infini ? Première idée : regarder un seul point $x$, puis un autre. C'est naturel, et c'est souvent trompeur.`,
  avant: [["Limite d'une suite", "limite"], ["Calculer des limites", "calcul-limites"], ["Convexité", "convexite"]],
  vignette: "simplefig",
  blocs: [
    { type: "def", titre: "Convergence simple", figure: "simplefig",
      texte: T`Soit $(f_n)$ une suite de fonctions définies sur $I$, à valeurs réelles ou complexes. Elle <strong>converge simplement</strong> sur $I$ vers $f$ si, pour tout $x\in I$ <strong>fixé</strong>, la suite $\big(f_n(x)\big)$ tend vers $f(x)$. On dit que $f$ est la <strong>limite simple</strong> de $(f_n)$.`,
      formule: T`\forall x\in I,\quad \lim_{n\to+\infty}f_n(x)=f(x)`,
      suite: T`Avec des quantificateurs : pour tout $x\in I$ et tout $\varepsilon>0$, il existe un rang $N$ tel que $|f_n(x)-f(x)|\leqslant\varepsilon$ pour $n\geqslant N$. Ce rang $N$ dépend de $\varepsilon$ <strong>et de $x$</strong>.` },
    { type: "thm", titre: "Ce qui passe à la limite simple", colle: "la conservation de la croissance et de la convexité par limite simple",
      enonce: T`Soit $(f_n)$ une suite de fonctions réelles qui converge simplement vers $f$ sur $I$. Si toutes les $f_n$ sont croissantes, $f$ est croissante. Si toutes les $f_n$ sont convexes, $f$ est convexe.`,
      demo: [
        [T`Croissance : prends $x\leqslant y$ dans $I$. Que peut-on écrire pour chaque $n$ ?`, T`$f_n(x)\leqslant f_n(y)$. À la limite, $f(x)\leqslant f(y)$.`, T`Soit $x\leqslant y$ dans $I$. Pour tout $n$, $f_n(x)\leqslant f_n(y)$. Les inégalités larges passent à la limite : $f(x)\leqslant f(y)$. Donc $f$ est croissante.`],
        [T`Convexité : quelle inégalité faut-il démontrer ?`, T`Pour $x,y\in I$ et $t\in[0\,;\,1]$ : $f\big((1-t)x+ty\big)\leqslant(1-t)f(x)+tf(y)$.`, T`Soit $x,y\in I$, $t\in[0\,;\,1]$, et $z=(1-t)x+ty$. Il faut montrer que $f(z)\leqslant(1-t)f(x)+tf(y)$.`],
        [T`D'où vient-elle ?`, T`Elle est vraie pour chaque $f_n$, avec trois points fixés : on passe à la limite.`, T`Pour tout $n$, $f_n(z)\leqslant(1-t)f_n(x)+tf_n(y)$. Les trois points $x$, $y$, $z$ sont fixés : on fait tendre $n$ vers $+\infty$, et l'inégalité passe à la limite.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>La limite simple est unique</strong> : $f(x)$ est la limite de la suite de nombres $\big(f_n(x)\big)$.`,
      T`<strong>Passent aussi à la limite</strong> : la positivité, la parité, la périodicité, et toute égalité ou inégalité large qui ne fait intervenir qu'un nombre fini de points.`,
      T`<strong>Ne passent pas</strong> : la continuité, la dérivabilité, le fait d'être bornée, la stricte croissance.`,
      T`<strong>Deux suites à retenir.</strong> $x^n$ sur $[0\,;\,1]$ : la limite vaut $0$ si $x<1$, et $1$ si $x=1$. $\left(1+\frac xn\right)^n$ sur $\mathbb{R}$ : la limite est $e^x$.`
    ] },
    { type: "methode", titre: "Trouver une limite simple",
      texte: T`On fixe $x$ : ce n'est plus une variable, c'est un paramètre. On cherche la limite d'une suite de nombres, en distinguant des cas selon la place de $x$.`,
      exemple: T`Étudier la convergence simple sur $\mathbb{R}_+$ de $f_n(x)=\frac{x^n}{1+x^n}$.`,
      etapes: [
        [T`Pour $0\leqslant x<1$`, T`$x^n\to0$, donc $f_n(x)\to0$.`],
        [T`Pour $x=1$`, T`$f_n(1)=\frac12$ pour tout $n$ : la limite est $\frac12$.`],
        [T`Pour $x>1$`, T`$x^n\to+\infty$ et $f_n(x)=\frac{1}{x^{-n}+1}\to1$.`],
        ["Conclure", T`$(f_n)$ converge simplement vers une fonction qui vaut $0$ sur $[0\,;\,1[$, $\frac12$ en $1$, et $1$ sur $]1\,;\,+\infty[$. Toutes les $f_n$ sont continues, et pourtant la limite ne l'est pas.`]
      ] },
    { type: "pieges", items: [
      [T`Faire varier $x$ avec $n$`, T`Dans une limite simple, $x$ ne dépend jamais de $n$. $f_n(x)=\frac xn$ tend vers $0$ pour chaque $x$, même si $f_n(n)=1$.`],
      ["Oublier un cas particulier", T`Pour $x^n$, regarde toujours $x=1$ et $x=-1$ à part.`],
      ["Croire que la limite ressemble aux fonctions", T`La limite simple de fonctions continues peut avoir des sauts. Celle de polynômes peut être l'exponentielle.`]
    ] }
  ],
  atoi: T`Soit $f_n(x)=\cos^{2n}(\pi x)$ pour $x\in\mathbb{R}$. Quelle est la limite simple de $(f_n)$ ? En quels points est-elle continue ?`
},
/* ================================================================== 26.2 */
{
  id: "convergence-uniforme", num: "26.2", titre: "Convergence uniforme", court: "Convergence uniforme", duree: 45,
  accroche: T`Chaque point finit par arriver, mais certains traînent, et de plus en plus. Pour comparer deux courbes entières, on mesure le plus grand écart entre elles. S'il tend vers $0$, toute la courbe $f_n$ se glisse dans un tube aussi mince que l'on veut autour de $f$.`,
  avant: [["Convergence simple", "convergence-simple"], ["Borne supérieure", "borne-superieure"], ["Étudier une fonction", "etude-fonction"]],
  vignette: "tubefig",
  blocs: [
    { type: "def", titre: "Convergence uniforme", figure: "tubefig",
      texte: T`$(f_n)$ <strong>converge uniformément</strong> vers $f$ sur $I$ si $f_n-f$ est bornée à partir d'un certain rang et si`,
      formule: T`\|f_n-f\|_\infty=\sup_{x\in I}|f_n(x)-f(x)|\to0`,
      suite: T`Avec des quantificateurs : pour tout $\varepsilon>0$, il existe $N$ tel que, pour tout $n\geqslant N$ et <strong>pour tout $x\in I$</strong>, $|f_n(x)-f(x)|\leqslant\varepsilon$. Le rang $N$ ne dépend plus de $x$ : il est le même pour tous les points. Entre fonctions bornées, c'est la convergence pour la norme infinie.` },
    { type: "thm", titre: "Uniforme entraîne simple", colle: "la convergence uniforme entraîne la convergence simple, avec un contre-exemple pour la réciproque",
      enonce: T`Si $(f_n)$ converge uniformément vers $f$ sur $I$, elle converge simplement vers $f$ sur $I$. La réciproque est fausse.`,
      demo: [
        [T`Fixe $x\in I$. Compare $|f_n(x)-f(x)|$ à $\|f_n-f\|_\infty$.`, T`$|f_n(x)-f(x)|\leqslant\|f_n-f\|_\infty\to0$.`, T`Soit $x\in I$. Pour $n$ assez grand, $0\leqslant|f_n(x)-f(x)|\leqslant\|f_n-f\|_\infty$, qui tend vers $0$. Donc $f_n(x)\to f(x)$.`],
        [T`Un contre-exemple pour la réciproque ?`, T`$f_n(x)=x^n$ sur $[0\,;\,1[$ : la limite simple est $0$, et $\sup x^n=1$ pour tout $n$.`, T`Sur $[0\,;\,1[$, $f_n(x)=x^n$ converge simplement vers la fonction nulle. Mais $x^n\to1$ quand $x\to1$ : $\|f_n\|_\infty=1$ pour tout $n$, qui ne tend pas vers $0$.`]
      ] },
    { type: "thm", titre: "Prouver que la convergence n'est pas uniforme", colle: T`si $f_n(x_n)-f(x_n)$ ne tend pas vers $0$, la convergence n'est pas uniforme`,
      enonce: T`S'il existe une suite $(x_n)$ de points de $I$ telle que $f_n(x_n)-f(x_n)$ ne tend pas vers $0$, alors $(f_n)$ ne converge pas uniformément vers $f$ sur $I$.`,
      note: T`On choisit souvent pour $x_n$ l'endroit où $f_n$ a un maximum.`,
      demo: [
        [T`Suppose la convergence uniforme. Que dire de $|f_n(x_n)-f(x_n)|$ ?`, T`Il est inférieur à $\|f_n-f\|_\infty$, quel que soit le point $x_n$ choisi.`, T`Supposons que $(f_n)$ converge uniformément vers $f$. Pour $n$ assez grand, $|f_n(x_n)-f(x_n)|\leqslant\|f_n-f\|_\infty$, puisque $x_n\in I$.`],
        [T`Conclus.`, T`Il tendrait vers $0$ : contradiction.`, T`Le membre de droite tend vers $0$, donc $f_n(x_n)-f(x_n)\to0$, ce qui contredit l'hypothèse.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Majorer suffit.</strong> Si $|f_n(x)-f(x)|\leqslant a_n$ pour tout $x\in I$, où $a_n$ ne dépend pas de $x$ et tend vers $0$, la convergence est uniforme.`,
      T`<strong>Sur une partie.</strong> Si la convergence est uniforme sur $I$, elle l'est sur tout $J\subset I$.`,
      T`<strong>Somme.</strong> Si $f_n\to f$ et $g_n\to g$ uniformément, $f_n+g_n\to f+g$ uniformément. Pour un produit, il faut en plus que les fonctions soient bornées.`,
      T`<strong>Bornée.</strong> Une limite uniforme de fonctions bornées est bornée.`
    ] },
    { type: "methode", titre: "Étudier une convergence uniforme",
      texte: T`On trouve d'abord la limite simple $f$ : c'est la seule limite possible. Ensuite, on étudie $|f_n-f|$ sur $I$, avec ses variations ou avec une majoration.`,
      exemple: T`Étudier la suite $f_n(x)=x\,e^{-nx}$ sur $\mathbb{R}_+$, pour $n\geqslant1$.`,
      etapes: [
        ["Limite simple", T`$f_n(0)=0$, et $f_n(x)\to0$ pour $x>0$ : la limite simple est la fonction nulle.`],
        ["Variations", T`$f_n'(x)=(1-nx)e^{-nx}$ : $f_n$ croît sur $\left[0\,;\,\frac1n\right]$, puis décroît.`],
        ["Le plus grand écart", T`$\|f_n\|_\infty=f_n\left(\frac1n\right)=\frac{1}{ne}\to0$ : la convergence est uniforme sur $\mathbb{R}_+$.`],
        ["Comparer", T`Avec $g_n(x)=nx\,e^{-nx}$, la limite simple est encore nulle, mais $g_n\left(\frac1n\right)=\frac1e$ : la convergence n'est pas uniforme.`]
      ] },
    { type: "pieges", items: [
      [T`Majorer par une quantité qui dépend de $x$`, T`$x^n\leqslant x$ ne prouve rien. Un majorant utile ne contient plus la lettre $x$, et tend vers $0$.`],
      ["Oublier l'intervalle", T`« $(x^n)$ converge uniformément » ne veut rien dire seul : c'est vrai sur $\left[0\,;\,\frac12\right]$, faux sur $[0\,;\,1[$.`],
      ["Croire qu'une bosse qui rétrécit disparaît", T`Une bosse de hauteur fixe, de plus en plus fine, tend simplement vers $0$. Le plus grand écart, lui, ne diminue pas.`]
    ] }
  ],
  atoi: T`Soit $f_n(x)=x^n(1-x)$ sur $[0\,;\,1]$. Montre que $(f_n)$ converge uniformément. Et $g_n(x)=x^n(1-x^n)$ ?`
},
/* ================================================================== 26.3 */
{
  id: "limite-continue", num: "26.3", titre: "Continuité d'une limite", court: "Continuité", duree: 45,
  accroche: T`Une limite simple de fonctions continues peut se casser. Une limite uniforme, jamais. Et la propriété n'a même pas besoin d'être vérifiée partout à la fois : sur chaque segment, cela suffit.`,
  avant: [["Convergence uniforme", "convergence-uniforme"], ["Continuité en un point", "continuite-point"], ["Continuité sur un intervalle", "continuite-intervalle"]],
  vignette: "segmentsfig",
  blocs: [
    { type: "def", titre: "Convergence uniforme sur tout segment", figure: "segmentsfig",
      texte: T`$(f_n)$ converge uniformément <strong>sur tout segment</strong> de $I$ vers $f$ si, pour tout segment $[a\,;\,b]\subset I$, elle converge uniformément vers $f$ sur $[a\,;\,b]$.`,
      suite: T`C'est moins fort que la convergence uniforme sur $I$. Exemple : $\frac xn\to0$ uniformément sur tout segment de $\mathbb{R}$, mais pas sur $\mathbb{R}$. Dans la pratique, on vérifie souvent la convergence uniforme sur tout segment, ou sur d'autres intervalles adaptés, comme $[a\,;\,+\infty[$.` },
    { type: "thm", titre: "Limite uniforme de fonctions continues", colle: "une limite uniforme de fonctions continues est continue",
      enonce: T`Soit $(f_n)$ une suite de fonctions continues sur $I$, qui converge uniformément vers $f$ sur $I$, ou seulement sur tout segment de $I$. Alors $f$ est continue sur $I$.`,
      demo: [
        [T`Soit $a\in I$ et $\varepsilon>0$. Comment comparer $f(x)$ et $f(a)$ en passant par $f_n$ ?`, T`$|f(x)-f(a)|$ est majoré par $|f(x)-f_n(x)|+|f_n(x)-f_n(a)|+|f_n(a)-f(a)|$.`, T`Soit $a\in I$. On choisit un segment $J\subset I$ qui contient tous les points de $I$ assez proches de $a$ : la convergence est uniforme sur $J$. Soit $\varepsilon>0$. Pour $x\in J$ et $n\in\mathbb{N}$, l'inégalité triangulaire majore $|f(x)-f(a)|$ par $|f(x)-f_n(x)|+|f_n(x)-f_n(a)|+|f_n(a)-f(a)|$.`],
        [T`Dans quel ordre faut-il choisir $n$ et $x$ ?`, T`D'abord $n$ : la convergence uniforme donne un $n$ pour lequel le premier et le troisième termes sont inférieurs à $\frac\varepsilon3$, pour <strong>tout</strong> $x\in J$.`, T`La convergence est uniforme sur $J$ : on fixe un rang $n$ tel que $|f_n(t)-f(t)|\leqslant\frac\varepsilon3$ pour tout $t\in J$. Le premier et le troisième termes sont alors inférieurs à $\frac\varepsilon3$, quel que soit $x\in J$.`],
        [T`Et le deuxième terme ?`, T`$n$ est fixé, et $f_n$ est continue en $a$ : il est inférieur à $\frac\varepsilon3$ pour $x$ assez proche de $a$.`, T`Ce rang $n$ étant fixé, $f_n$ est continue en $a$ : pour $x$ assez proche de $a$, $|f_n(x)-f_n(a)|\leqslant\frac\varepsilon3$. Donc $|f(x)-f(a)|\leqslant\varepsilon$ : $f$ est continue en $a$.`]
      ] },
    { type: "thm", titre: "Suivre un point mobile", colle: T`si $f_n\to f$ uniformément et $x_n\to a$, alors $f_n(x_n)\to f(a)$`,
      enonce: T`Soit $(f_n)$ une suite de fonctions continues qui converge uniformément vers $f$ sur $I$, et $(x_n)$ une suite de points de $I$ qui tend vers $a\in I$. Alors $f_n(x_n)\to f(a)$.`,
      demo: [
        [T`Découpe $f_n(x_n)-f(a)$ en deux.`, T`$\big(f_n(x_n)-f(x_n)\big)+\big(f(x_n)-f(a)\big)$.`, T`$f_n(x_n)-f(a)=\big(f_n(x_n)-f(x_n)\big)+\big(f(x_n)-f(a)\big)$.`],
        [T`Majore chaque morceau.`, T`Le premier est majoré par $\|f_n-f\|_\infty$. Le second tend vers $0$, car $f$ est continue en $a$.`, T`Le premier terme est majoré, en valeur absolue, par $\|f_n-f\|_\infty$, qui tend vers $0$. D'après le théorème précédent, $f$ est continue en $a$ : le second terme tend vers $0$ aussi.`]
      ] },
    { type: "thm", fil: ["mp"], admis: true, titre: "Double limite",
      enonce: T`Soit $a$ une extrémité de $I$, finie ou infinie. Si $(f_n)$ converge uniformément vers $f$ sur $I$ et si chaque $f_n$ a une limite finie $\ell_n$ en $a$, alors $(\ell_n)$ converge, vers $\ell$, et $f$ a pour limite $\ell$ en $a$.`,
      note: T`Autrement dit, $\lim_{x\to a}\lim_nf_n(x)=\lim_n\lim_{x\to a}f_n(x)$. La démonstration est hors programme.` },
    { type: "prop", titre: "S'en servir", items: [
      T`<strong>Contraposée.</strong> Si les $f_n$ sont continues et si la limite simple ne l'est pas, la convergence n'est pas uniforme. C'est souvent la preuve la plus rapide.`,
      T`<strong>Attention à la réciproque.</strong> La limite peut être continue sans que la convergence soit uniforme : $nx\,e^{-nx}\to0$ sur $\mathbb{R}_+$.`,
      T`La continuité est une propriété locale : la vérifier sur tout segment suffit. Les limites en $+\infty$, elles, demandent une convergence uniforme sur tout un voisinage de $+\infty$.`
    ] },
    { type: "methode", titre: "Montrer qu'une limite est continue",
      texte: T`On cherche la limite simple, on majore l'écart sur chaque segment, et on cite le théorème. Trois phrases suffisent.`,
      exemple: T`Montrer que $x\mapsto\left(1+\frac xn\right)^n$ converge uniformément vers $e^x$ sur $[0\,;\,A]$, pour tout $A>0$.`,
      etapes: [
        ["Encadrer", T`Pour $u\geqslant0$, $u-\frac{u^2}{2}\leqslant\ln(1+u)\leqslant u$. Avec $u=\frac xn$ : $x-\frac{x^2}{2n}\leqslant n\ln\left(1+\frac xn\right)\leqslant x$.`],
        ["Majorer l'écart", T`Donc $0\leqslant e^x-\left(1+\frac xn\right)^n\leqslant e^x\left(1-e^{-\frac{x^2}{2n}}\right)\leqslant e^x\,\frac{x^2}{2n}$, car $1-e^{-t}\leqslant t$.`],
        ["Conclure", T`Sur $[0\,;\,A]$, l'écart est majoré par $\frac{A^2e^A}{2n}$, qui ne dépend pas de $x$ et tend vers $0$. La convergence est uniforme sur $[0\,;\,A]$, mais pas sur $\mathbb{R}_+$ : l'écart y est infini.`]
      ] },
    { type: "pieges", items: [
      ["Confondre « sur tout segment » et « sur I »", T`$x^n\to0$ uniformément sur tout segment de $[0\,;\,1[$, mais pas sur $[0\,;\,1[$.`],
      [T`Choisir $x$ avant $n$`, T`Dans la démonstration, on fixe d'abord $n$, grâce à la convergence uniforme. Seulement ensuite, on approche $x$ de $a$.`],
      ["Échanger deux limites sans raison", T`Pour $f_n(x)=\frac{x}{x+n}$ : à $x$ fixé, la limite en $n$ est $0$ ; à $n$ fixé, la limite en $+\infty$ est $1$.`]
    ] }
  ],
  atoi: T`Soit $f_n(x)=\frac{1}{1+nx^2}$. Quelle est la limite simple sur $\mathbb{R}$ ? La convergence est-elle uniforme sur $\mathbb{R}$ ? Sur $[a\,;\,+\infty[$, avec $a>0$ ?`
},
/* ================================================================== 26.4 */
{
  id: "limite-integrale", num: "26.4", titre: "Intégrer une limite sur un segment", court: "Intégration", duree: 40,
  accroche: T`La limite des aires est-elle l'aire de la limite ? Pas toujours. Une bosse peut devenir si fine qu'elle disparaît à la limite, et garder pourtant une aire égale à $1$. Sur un segment, la convergence uniforme interdit ce tour de passe-passe.`,
  avant: [["Convergence uniforme", "convergence-uniforme"], ["Intégrale d'une fonction continue", "integrale-segment"], ["Lien entre intégrale et primitive", "integrale-bornes"]],
  vignette: "bossefig",
  blocs: [
    { type: "def", titre: "Une aire qui résiste", figure: "bossefig",
      texte: T`Soit $f_n(x)=n^p\,x(1-x)^n$ sur $[0\,;\,1]$. Pour tout $p$, $(f_n)$ converge <strong>simplement</strong> vers $0$. Mais $\int_0^1f_n(x)\,\mathrm{d}x=\frac{n^p}{(n+1)(n+2)}$.`,
      suite: T`Pour $p=1$, l'aire tend vers $0$. Pour $p=2$, elle tend vers $1$, alors que l'aire sous la limite est nulle. Pour $p=3$, elle tend vers $+\infty$. La convergence simple ne permet pas d'échanger limite et intégrale.` },
    { type: "thm", titre: "Limite et intégrale", colle: "la limite d'une intégrale sur un segment en cas de convergence uniforme",
      enonce: T`Soit $a<b$ et $(f_n)$ une suite de fonctions continues qui converge uniformément vers $f$ sur le <strong>segment</strong> $[a\,;\,b]$. Alors $f$ est continue et $\int_a^bf_n(x)\,\mathrm{d}x\to\int_a^bf(x)\,\mathrm{d}x$.`,
      demo: [
        [T`Pourquoi $\int_a^bf$ existe-t-elle ?`, T`$f$ est continue sur $[a\,;\,b]$, comme limite uniforme de fonctions continues.`, T`$f$ est continue, comme limite uniforme de fonctions continues : son intégrale sur $[a\,;\,b]$ a un sens.`],
        [T`Majore l'écart entre les deux intégrales.`, T`$\left|\int_a^bf_n-\int_a^bf\right|\leqslant\int_a^b|f_n-f|\leqslant(b-a)\,\|f_n-f\|_\infty$.`, T`L'écart est au plus $\int_a^b|f_n-f|$, et $|f_n-f|\leqslant\|f_n-f\|_\infty$ en tout point : il est donc au plus $(b-a)\,\|f_n-f\|_\infty$.`],
        [T`Conclus.`, T`Ce majorant tend vers $0$, car $b-a$ est fixé.`, T`Comme $b-a$ est fixé, ce majorant tend vers $0$ : la limite de $\int_a^bf_n$ est $\int_a^bf$.`]
      ] },
    { type: "thm", titre: "Limite des primitives", colle: "la convergence uniforme sur tout segment des primitives",
      enonce: T`Soit $(f_n)$ une suite de fonctions continues sur $I$, qui converge uniformément sur tout segment vers $f$, et $a\in I$. On pose $F_n(x)=\int_a^xf_n(t)\,\mathrm{d}t$ et $F(x)=\int_a^xf(t)\,\mathrm{d}t$. Alors $(F_n)$ converge uniformément vers $F$ sur tout segment de $I$.`,
      demo: [
        [T`Soit $J$ un segment de $I$. Quel segment faut-il considérer pour y intégrer entre $a$ et $x$ ?`, T`Un segment $K$ de $I$ qui contient $J$ et le point $a$. On note $L$ sa longueur.`, T`Soit $J$ un segment de $I$. On choisit un segment $K\subset I$ qui contient $J$ et $a$, et on note $L$ sa longueur.`],
        [T`Majore $|F_n(x)-F(x)|$ pour $x\in J$.`, T`$|F_n(x)-F(x)|\leqslant L\,\sup_K|f_n-f|$.`, T`Pour $x\in J$, le segment d'extrémités $a$ et $x$ est contenu dans $K$. Donc $|F_n(x)-F(x)|=\left|\int_a^x(f_n-f)\right|\leqslant L\,\sup_K|f_n-f|$.`],
        [T`Conclus.`, T`Ce majorant ne dépend pas de $x$ et tend vers $0$.`, T`Ce majorant ne dépend pas de $x\in J$, et il tend vers $0$ par convergence uniforme sur $K$ : $(F_n)$ converge uniformément vers $F$ sur $J$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Le premier théorème s'étend à des fonctions continues par morceaux, si leur limite uniforme l'est aussi.`,
      T`La convergence uniforme <strong>suffit</strong>, mais elle n'est <strong>pas nécessaire</strong> : $\int_0^1x^n\,\mathrm{d}x\to0$, alors que $(x^n)$ ne converge pas uniformément sur $[0\,;\,1]$.`,
      T`Sur un intervalle qui n'est pas un segment, le théorème est <strong>faux</strong>. Il faudra un autre outil, la convergence dominée (chapitre 29).`
    ] },
    { type: "methode", titre: "Calculer la limite d'une intégrale",
      texte: T`Limite simple, majoration de l'écart sur le segment, puis échange. Si la convergence n'est pas uniforme, on coupe l'intégrale, ou on majore directement.`,
      exemple: T`Limite de $\int_0^1\frac{n\,e^x+x}{n+x}\,\mathrm{d}x$ quand $n\to+\infty$.`,
      etapes: [
        ["Limite simple", T`À $x$ fixé, $\frac{n\,e^x+x}{n+x}\to e^x$.`],
        ["Majorer l'écart", T`$\frac{n\,e^x+x}{n+x}-e^x=\frac{x(1-e^x)}{n+x}$. Sur $[0\,;\,1]$, sa valeur absolue est inférieure à $\frac{e-1}{n}$ : la convergence est uniforme.`],
        ["Échanger", T`$[0\,;\,1]$ est un segment : la limite est $\int_0^1e^x\,\mathrm{d}x=e-1$.`]
      ] },
    { type: "pieges", items: [
      ["Échanger avec une convergence simple", T`$\int_0^1n^2x(1-x)^n\,\mathrm{d}x\to1$, et pourtant la limite simple est nulle.`],
      ["Oublier le mot segment", T`$f_n=\frac1n$ sur $[0\,;\,n]$ et $0$ après : $\|f_n\|_\infty=\frac1n\to0$, mais $\int_0^{+\infty}f_n=1$ pour tout $n$.`],
      ["Croire que l'échange est impossible sans uniformité", T`La limite peut quand même être la bonne. Il faut alors une autre preuve.`]
    ] }
  ],
  atoi: T`Soit $I_n=\int_0^1\frac{\mathrm{d}x}{1+x^n}$. Quelle est la limite simple de la fonction intégrée sur $[0\,;\,1]$ ? La convergence est-elle uniforme ? Montre directement que $I_n\to1$.`
},
/* ================================================================== 26.5 */
{
  id: "limite-derivee", num: "26.5", titre: "Dériver une limite", court: "Dérivation", duree: 40,
  accroche: T`Une corde qui vibre à peine peut être terriblement pentue : des vagues minuscules, mais très serrées. Deux courbes très proches peuvent donc avoir des dérivées très différentes. Pour dériver une limite, ce sont les dérivées qu'il faut surveiller.`,
  avant: [["Intégrer une limite sur un segment", "limite-integrale"], ["Dérivabilité", "derivabilite"], ["Lien entre intégrale et primitive", "integrale-bornes"]],
  vignette: "derivelimfig",
  blocs: [
    { type: "def", titre: "Petites vagues, grandes pentes", figure: "derivelimfig",
      texte: T`Soit $f_n(x)=\frac{\sin(n^2x)}{n}$. On a $\|f_n\|_\infty=\frac1n\to0$ : $(f_n)$ converge uniformément vers la fonction nulle sur $\mathbb{R}$. Pourtant, $f_n'(x)=n\cos(n^2x)$, et $f_n'(0)=n\to+\infty$.`,
      suite: T`La convergence uniforme des fonctions ne dit <strong>rien</strong> de leurs dérivées. L'hypothèse importante du théorème porte sur les $f_n'$.` },
    { type: "thm", titre: T`Limite de classe $C^1$`, colle: T`le théorème de dérivation d'une limite, de classe $C^1$`,
      enonce: T`Soit $(f_n)$ une suite de fonctions de classe $C^1$ sur $I$. Si $(f_n)$ converge <strong>simplement</strong> vers $f$ sur $I$, et si $(f_n')$ converge <strong>uniformément sur tout segment</strong> de $I$ vers une fonction $g$, alors $f$ est de classe $C^1$ sur $I$ et $f'=g$.`,
      note: T`De plus, $(f_n)$ converge alors vers $f$ uniformément sur tout segment de $I$.`,
      demo: [
        [T`Comment retrouver $f_n$ à partir de $f_n'$ ?`, T`On fixe $a\in I$ : $f_n(x)=f_n(a)+\int_a^xf_n'(t)\,\mathrm{d}t$.`, T`On fixe $a\in I$. Comme $f_n$ est de classe $C^1$, $f_n(x)=f_n(a)+\int_a^xf_n'(t)\,\mathrm{d}t$ pour tout $x\in I$.`],
        [T`Fais tendre $n$ vers $+\infty$, à $x$ fixé.`, T`$f_n(x)\to f(x)$ et $f_n(a)\to f(a)$. L'intégrale, sur un segment, tend vers $\int_a^xg$.`, T`Soit $x\in I$ fixé. Par convergence simple, $f_n(x)\to f(x)$ et $f_n(a)\to f(a)$. Sur le segment d'extrémités $a$ et $x$, $(f_n')$ converge uniformément vers $g$, qui est donc continue, et $\int_a^xf_n'\to\int_a^xg$.`],
        [T`Conclus.`, T`$f(x)=f(a)+\int_a^xg(t)\,\mathrm{d}t$, avec $g$ continue : $f$ est de classe $C^1$ et $f'=g$.`, T`Donc $f(x)=f(a)+\int_a^xg(t)\,\mathrm{d}t$ pour tout $x\in I$. Comme $g$ est continue sur $I$, $f$ est de classe $C^1$ et $f'=g$.`]
      ] },
    { type: "thm", titre: T`Limite de classe $C^k$`, colle: T`l'extension aux fonctions de classe $C^k$`,
      enonce: T`Soit $k\geqslant1$ et $(f_n)$ une suite de fonctions de classe $C^k$ sur $I$. Si, pour tout $j\leqslant k-1$, la suite $\big(f_n^{(j)}\big)$ converge simplement sur $I$, et si $\big(f_n^{(k)}\big)$ converge uniformément sur tout segment de $I$, alors la limite $f$ est de classe $C^k$, et $f^{(j)}$ est la limite de $\big(f_n^{(j)}\big)$ pour tout $j\leqslant k$.`,
      demo: [
        [T`À quelle suite appliquer d'abord le théorème précédent ?`, T`À $\big(f_n^{(k-1)}\big)$ : elle converge simplement, et ses dérivées convergent uniformément sur tout segment.`, T`On raisonne par récurrence sur $k$. Le cas $k=1$ est le théorème précédent. Supposons le résultat vrai au rang $k-1\geqslant1$. On note $g$ la limite simple de $\big(f_n^{(k-1)}\big)$. Ses dérivées $f_n^{(k)}$ convergent uniformément sur tout segment : $g$ est de classe $C^1$, et $g'$ est la limite des $f_n^{(k)}$.`],
        [T`Pourquoi peut-on ensuite appliquer l'hypothèse de récurrence ?`, T`D'après la note du théorème, $\big(f_n^{(k-1)}\big)$ converge vers $g$ uniformément sur tout segment.`, T`De plus, $\big(f_n^{(k-1)}\big)$ converge alors vers $g$ uniformément sur tout segment. L'hypothèse de récurrence s'applique : $f$ est de classe $C^{k-1}$ et $f^{(k-1)}=g$. Comme $g$ est de classe $C^1$, $f$ est de classe $C^k$, et $f^{(k)}=g'$ est la limite des $f_n^{(k)}$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`On ne demande que la convergence <strong>simple</strong> des $f_n$, et même en un seul point. C'est sur les <strong>dérivées</strong> que l'on demande l'uniformité.`,
      T`Le théorème donne deux résultats : $f$ est de classe $C^1$, et la dérivée de la limite est la limite des dérivées.`,
      T`Pour une limite de classe $C^\infty$, on vérifie que toutes les suites $\big(f_n^{(k)}\big)$, $k\geqslant1$, convergent uniformément sur tout segment.`
    ] },
    { type: "methode", titre: "Dériver une limite",
      texte: T`On écrit les trois points, dans l'ordre : les $f_n$ sont de classe $C^1$ ; elles convergent simplement ; les $f_n'$ convergent uniformément sur tout segment.`,
      exemple: T`On pose $f_n(x)=\left(1+\frac xn\right)^n$ sur $\mathbb{R}_+$. On sait que $(f_n)$ converge vers $f:x\mapsto e^x$, uniformément sur tout segment. Retrouver $f'$ avec le théorème.`,
      etapes: [
        [T`Classe $C^1$`, T`Chaque $f_n$ est un polynôme, et $f_n'(x)=\left(1+\frac xn\right)^{n-1}=\frac{f_n(x)}{1+\frac xn}$.`],
        ["Convergence simple", T`$f_n(x)\to f(x)$ pour tout $x\geqslant0$.`],
        ["Convergence des dérivées", T`$0\leqslant f_n(x)-f_n'(x)=f_n(x)\,\frac{x}{n+x}\leqslant\frac{A\,e^A}{n}$ sur $[0\,;\,A]$. Donc $(f_n')$ converge elle aussi vers $f$, uniformément sur $[0\,;\,A]$.`],
        ["Conclure", T`$f$ est de classe $C^1$ et $f'=f$ : on retrouve la dérivée de l'exponentielle.`]
      ] },
    { type: "pieges", items: [
      ["Vérifier la mauvaise convergence", T`Prouver que $(f_n)$ converge uniformément ne sert à rien pour dériver. C'est $(f_n')$ qu'il faut étudier.`],
      ["Croire que la limite est toujours dérivable", T`$\sqrt{x^2+\frac1n}\to|x|$ uniformément sur $\mathbb{R}$. Les $f_n$ sont de classe $C^\infty$, la limite n'est pas dérivable en $0$.`],
      ["Échanger les dérivées en un point sans théorème", T`Même si $f$ est dérivable et si $\big(f_n'(0)\big)$ converge, sa limite peut être différente de $f'(0)$. C'est l'exercice « Deux limites différentes ».`]
    ] }
  ],
  atoi: T`Soit $f_n(x)=\frac{x}{1+nx^2}$ sur $\mathbb{R}$. Montre que $(f_n)$ converge uniformément vers une fonction $f$ de classe $C^1$. Compare $f'(0)$ et la limite de $f_n'(0)$. Quelle hypothèse du théorème n'est pas vérifiée ?`
},
/* ================================================================== 26.6 */
{
  id: "convergence-normale", num: "26.6", titre: "Séries de fonctions, convergence normale", court: "Convergence normale", duree: 45,
  accroche: T`Une infinité de vagues superposées : obtient-on encore une courbe ? Oui, si la somme de leurs hauteurs maximales est finie. Ce critère se vérifie en une ligne, et il ouvre presque toutes les portes du chapitre.`,
  avant: [["Convergence uniforme", "convergence-uniforme"], ["Convergence absolue", "convergence-absolue"], ["Séries à termes positifs", "termes-positifs"]],
  vignette: "normalefig",
  blocs: [
    { type: "def", titre: "Convergence simple, convergence uniforme d'une série", figure: "normalefig",
      texte: T`Soit $(u_n)$ une suite de fonctions définies sur $I$. On note $S_n(x)=u_0(x)+\cdots+u_n(x)$. La série de fonctions $\sum u_n$ converge <strong>simplement</strong>, ou <strong>uniformément</strong>, sur $I$ si la suite $(S_n)$ converge simplement, ou uniformément, sur $I$.`,
      suite: T`Quand elle converge simplement, on note $S(x)=\sum_{n=0}^{+\infty}u_n(x)$ sa <strong>somme</strong>, et $R_n(x)=\sum_{k=n+1}^{+\infty}u_k(x)$ son <strong>reste</strong> : $S=S_n+R_n$.` },
    { type: "def", titre: "Convergence normale",
      texte: T`La série $\sum u_n$ <strong>converge normalement</strong> sur $I$ si les $u_n$ sont bornées sur $I$ et si la série de réels positifs $\sum\|u_n\|_\infty$ converge.`,
      suite: T`En pratique, on cherche une majoration $|u_n(x)|\leqslant a_n$, vraie pour <strong>tout</strong> $x\in I$, où $\sum a_n$ converge. On n'a pas besoin de calculer $\|u_n\|_\infty$.` },
    { type: "thm", titre: "Normale entraîne uniforme", colle: "la convergence normale entraîne la convergence uniforme, et absolue en tout point",
      enonce: T`Si $\sum u_n$ converge normalement sur $I$, elle converge uniformément sur $I$, et absolument en tout point de $I$.`,
      demo: [
        [T`Fixe $x\in I$. Pourquoi $\sum u_n(x)$ converge-t-elle absolument ?`, T`$|u_n(x)|\leqslant\|u_n\|_\infty$, terme général d'une série convergente.`, T`Soit $x\in I$. Pour tout $n$, $|u_n(x)|\leqslant\|u_n\|_\infty$. Par comparaison de séries à termes positifs, $\sum u_n(x)$ converge absolument, donc converge. La série de fonctions converge simplement.`],
        [T`Majore le reste $R_n(x)$.`, T`$|R_n(x)|\leqslant\sum_{k=n+1}^{+\infty}\|u_k\|_\infty$ : ce nombre ne dépend pas de $x$.`, T`Pour tout $n$ et tout $x\in I$, $|S(x)-S_n(x)|=|R_n(x)|\leqslant\sum_{k=n+1}^{+\infty}|u_k(x)|\leqslant\sum_{k=n+1}^{+\infty}\|u_k\|_\infty$.`],
        [T`Conclus.`, T`C'est le reste d'une série convergente : il tend vers $0$.`, T`Ce majorant ne dépend pas de $x$. C'est le reste d'une série convergente : il tend vers $0$. Donc $(S_n)$ converge uniformément vers $S$ sur $I$.`]
      ] },
    { type: "thm", titre: "Uniforme, avec les restes", colle: "la caractérisation de la convergence uniforme d'une série par ses restes",
      enonce: T`$\sum u_n$ converge uniformément sur $I$ si et seulement si elle converge simplement sur $I$ et si la suite des restes $(R_n)$ converge uniformément vers $0$ sur $I$. Dans ce cas, $(u_n)$ converge uniformément vers $0$.`,
      demo: [
        [T`Quel est le lien entre $R_n$, $S$ et $S_n$ ?`, T`$R_n=S-S_n$ : $\|R_n\|_\infty=\|S_n-S\|_\infty$.`, T`Si la série converge simplement, $R_n=S-S_n$ sur $I$. Dire que $(S_n)$ converge uniformément vers $S$, c'est donc dire que $(R_n)$ converge uniformément vers $0$. Et la convergence uniforme entraîne la convergence simple.`],
        [T`Pourquoi $(u_n)$ converge-t-elle uniformément vers $0$ ?`, T`$u_n=S_n-S_{n-1}=R_{n-1}-R_n$.`, T`Dans ce cas, pour $n\geqslant1$, $u_n=R_{n-1}-R_n$. Donc $\|u_n\|_\infty\leqslant\|R_{n-1}\|_\infty+\|R_n\|_\infty\to0$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>L'ordre des modes.</strong> Normale entraîne uniforme, uniforme entraîne simple. Aucune réciproque n'est vraie.`,
      T`<strong>Sans convergence normale</strong>, on pense aux séries alternées : si le théorème s'applique en chaque $x$, $|R_n(x)|\leqslant|u_{n+1}(x)|$. Il reste à majorer indépendamment de $x$.`,
      T`<strong>Pour prouver que ce n'est pas uniforme</strong> : il suffit que $\|u_n\|_\infty$ ne tende pas vers $0$.`,
      T`On parle aussi de convergence normale <strong>sur tout segment</strong> de $I$, ou sur tout intervalle $[a\,;\,+\infty[$ de $I$.`
    ] },
    { type: "methode", titre: "Prouver une convergence normale",
      texte: T`On cherche $\|u_n\|_\infty$, ou un majorant, à $n$ fixé, en faisant varier $x$. Puis on étudie une série de nombres.`,
      exemple: T`Étudier la convergence normale sur $\mathbb{R}$ de $\sum_{n\geqslant1}u_n$, avec $u_n(x)=\frac{x}{n(1+nx^2)}$.`,
      etapes: [
        [T`Fixer $n$, étudier en $x$`, T`$u_n$ est impaire. Pour $x>0$, $1+nx^2\geqslant2x\sqrt n$, car $(1-x\sqrt n)^2\geqslant0$.`],
        ["Majorer", T`Donc $|u_n(x)|\leqslant\frac{1}{2n\sqrt n}$ pour tout réel $x$, avec égalité pour $x=\frac{1}{\sqrt n}$.`],
        ["Conclure", T`$\|u_n\|_\infty=\frac{1}{2n^{3/2}}$. C'est une série de Riemann d'exposant $\frac32>1$ : la convergence est normale sur $\mathbb{R}$.`]
      ] },
    { type: "pieges", items: [
      [T`Majorer par une quantité qui dépend de $x$`, T`$\sum x^n$ converge pour chaque $x\in[0\,;\,1[$, mais $\|x^n\|_\infty=1$ : pas de convergence normale sur $[0\,;\,1[$.`],
      ["Croire que uniforme signifie normale", T`$\sum_{n\geqslant1}\frac{(-1)^n}{n}$, série de fonctions constantes, converge uniformément, mais pas normalement.`],
      ["Oublier l'intervalle", T`$\sum e^{-nx}$ converge normalement sur $[a\,;\,+\infty[$ pour tout $a>0$, mais pas sur $]0\,;\,+\infty[$.`]
    ] }
  ],
  atoi: T`Pour $x\in\mathbb{R}$ et $n\geqslant1$, soit $u_n(x)=\frac{(-1)^n}{n+x^2}$. Montre que $\sum u_n$ converge uniformément sur $\mathbb{R}$, mais pas normalement.`
},
/* ================================================================== 26.7 */
{
  id: "somme-continue", num: "26.7", titre: "Continuité et limites d'une somme", court: "Continuité d'une somme", duree: 45,
  accroche: T`Additionner une infinité de fonctions continues peut donner une fonction qui saute. La convergence uniforme garantit que non. Elle permet même mieux : calculer la limite d'une somme infinie en additionnant les limites.`,
  avant: [["Séries de fonctions, convergence normale", "convergence-normale"], ["Continuité d'une limite", "limite-continue"], ["Comparer une série à une intégrale", "serie-integrale"]],
  vignette: "sautfig",
  blocs: [
    { type: "def", titre: "Une somme qui saute", figure: "sautfig",
      texte: T`Sur $[0\,;\,1]$, soit $u_n(x)=x(1-x)^n$, pour $n\geqslant0$. Si $x\in{]}0\,;\,1]$, c'est une série géométrique : $S(x)=x\times\frac{1}{1-(1-x)}=1$. Mais $S(0)=0$.`,
      suite: T`Chaque $u_n$ est continue, et pourtant $S$ saute en $0$ : la convergence n'est pas uniforme sur $[0\,;\,1]$. Elle l'est sur $[a\,;\,1]$ pour tout $a>0$, où $S$ est bien continue.` },
    { type: "thm", titre: "Continuité d'une somme", colle: "la continuité de la somme d'une série uniformément convergente de fonctions continues",
      enonce: T`Soit $\sum u_n$ une série de fonctions <strong>continues</strong> sur $I$, qui converge uniformément sur $I$, ou sur tout segment de $I$. Alors sa somme $S$ est continue sur $I$.`,
      demo: [
        [T`À quelle suite de fonctions appliquer le théorème de la fiche 26.3 ?`, T`À la suite des sommes partielles $(S_n)$.`, T`Pour tout $n$, la somme partielle $S_n=u_0+\cdots+u_n$ est continue sur $I$, comme somme d'un nombre fini de fonctions continues.`],
        [T`Conclus.`, T`$(S_n)$ converge uniformément sur tout segment vers $S$ : $S$ est continue.`, T`Par hypothèse, $(S_n)$ converge vers $S$, uniformément sur tout segment de $I$. D'après le théorème sur les suites de fonctions, $S$ est continue sur $I$.`]
      ] },
    { type: "thm", admis: true, titre: "Double limite",
      enonce: T`Soit $a$ une extrémité de $I$, finie ou infinie, et $\sum u_n$ une série de fonctions qui converge <strong>uniformément sur $I$</strong>. Si chaque $u_n$ a une limite finie $\ell_n$ en $a$, alors la série $\sum\ell_n$ converge, et $S(x)\to\sum_{n=0}^{+\infty}\ell_n$ quand $x\to a$.`,
      note: T`La démonstration est hors programme. Ici, la convergence uniforme sur tout segment ne suffit plus : il la faut jusqu'au bord $a$.` },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Rédaction type.</strong> Chaque $u_n$ est continue sur $I$ ; la série converge normalement sur tout segment de $I$ ; donc $S$ est continue sur $I$.`,
      T`<strong>Pour une limite en $+\infty$</strong>, on se place sur un intervalle $[A\,;\,+\infty[$ où la convergence est uniforme : seul le comportement près de $+\infty$ compte.`,
      T`<strong>Pour prouver que ce n'est pas uniforme</strong> : si $S$ n'est pas continue, ou si $\sum\ell_n$ diverge, la convergence n'est pas uniforme.`
    ] },
    { type: "methode", titre: "Étudier la fonction zêta",
      texte: T`On cherche où la série converge, puis des intervalles où elle converge normalement. On en déduit la continuité et les limites.`,
      exemple: T`Montrer que $\zeta(x)=\sum_{n=1}^{+\infty}\frac{1}{n^x}$ est définie et continue sur $]1\,;\,+\infty[$, et trouver sa limite en $+\infty$.`,
      etapes: [
        ["Domaine", T`C'est une série de Riemann : elle converge si et seulement si $x>1$.`],
        ["Convergence normale", T`Soit $a>1$. Pour $x\geqslant a$, $0\leqslant\frac{1}{n^x}\leqslant\frac{1}{n^a}$, et $\sum\frac{1}{n^a}$ converge : la convergence est normale sur $[a\,;\,+\infty[$.`],
        ["Continuité", T`Tout segment de $]1\,;\,+\infty[$ est contenu dans un tel intervalle. Les $x\mapsto\frac{1}{n^x}$ sont continues, donc $\zeta$ est continue sur $]1\,;\,+\infty[$.`],
        ["Limite", T`Quand $x\to+\infty$, $\frac{1}{n^x}\to0$ si $n\geqslant2$, et le terme $n=1$ vaut toujours $1$. La convergence est uniforme sur $[2\,;\,+\infty[$ : par double limite, $\zeta(x)\to1$.`]
      ] },
    { type: "pieges", items: [
      ["Annoncer une convergence normale sur l'intervalle ouvert", T`$\zeta$ ne converge pas normalement sur $]1\,;\,+\infty[$ : $\sup_{x>1}\frac{1}{n^x}=\frac1n$. On travaille sur $[a\,;\,+\infty[$, avec $a>1$ quelconque.`],
      ["Échanger limite et somme au jugé", T`Pour $u_n(x)=x(1-x)^n$, chaque terme tend vers $0$ quand $x\to0$, et la somme tend vers $1$.`],
      ["Employer la double limite avec des segments", T`Sur $]0\,;\,+\infty[$, $\sum\frac{x}{(x+n)(x+n+1)}$ converge uniformément sur tout segment, et sa somme vaut toujours $1$. Pourtant, chaque terme tend vers $0$ en $+\infty$.`]
    ] }
  ],
  atoi: T`Soit $S(x)=\sum_{n=1}^{+\infty}\frac{x}{n(1+nx^2)}$. On a vu que la convergence est normale sur $\mathbb{R}$. Que vaut la limite de $S$ en $+\infty$ ? Et celle de $x\,S(x)$ ?`
},
/* ================================================================== 26.8 */
{
  id: "somme-derivee", num: "26.8", titre: "Intégrer et dériver une somme", court: "Intégrer, dériver", duree: 45,
  accroche: T`Intégrer une somme terme à terme, la dériver terme à terme : avec un nombre fini de termes, on le fait sans y penser. Avec une infinité, il faut une permission. Elle s'obtient en vérifiant une convergence, et pas toujours celle que l'on croit.`,
  avant: [["Séries de fonctions, convergence normale", "convergence-normale"], ["Intégrer une limite sur un segment", "limite-integrale"], ["Dériver une limite", "limite-derivee"]],
  vignette: "derivesommefig",
  blocs: [
    { type: "def", titre: "Dériver durcit, intégrer adoucit", figure: "derivesommefig",
      texte: T`Soit $u_n(x)=\frac{\sin(nx)}{n^a}$, avec $n\geqslant1$. Alors $\|u_n\|_\infty\leqslant\frac{1}{n^a}$, mais $\|u_n'\|_\infty=\frac{1}{n^{a-1}}$ : chaque dérivation fait perdre une puissance de $n$. Chaque intégration en fait gagner une.`,
      suite: T`Pour $a=3$, la série et la série des dérivées convergent normalement sur $\mathbb{R}$. Pour $a=2$, la première seulement.` },
    { type: "thm", titre: "Intégration terme à terme sur un segment", colle: "l'intégration terme à terme sur un segment d'une série uniformément convergente",
      enonce: T`Soit $\sum u_n$ une série de fonctions continues qui converge uniformément sur le <strong>segment</strong> $[a\,;\,b]$. Alors la série $\sum\int_a^bu_n(x)\,\mathrm{d}x$ converge, et sa somme est $\int_a^bS(x)\,\mathrm{d}x$.`,
      demo: [
        [T`Applique le théorème sur les suites à $(S_n)$.`, T`$S$ est continue, et $\int_a^bS_n\to\int_a^bS$.`, T`Les sommes partielles $S_n$ sont continues et convergent uniformément vers $S$ sur le segment $[a\,;\,b]$. Donc $S$ est continue, et $\int_a^bS_n(x)\,\mathrm{d}x\to\int_a^bS(x)\,\mathrm{d}x$.`],
        [T`Que vaut $\int_a^bS_n$ ?`, T`Par linéarité, $\sum_{k=0}^n\int_a^bu_k$ : une somme partielle.`, T`Par linéarité de l'intégrale, pour une somme finie, $\int_a^bS_n=\sum_{k=0}^n\int_a^bu_k$. C'est la somme partielle de la série $\sum\int_a^bu_k$ : cette série converge, et sa somme est $\int_a^bS$.`]
      ] },
    { type: "thm", titre: "Dérivation terme à terme", colle: "la dérivation terme à terme d'une série de fonctions",
      enonce: T`Soit $\sum u_n$ une série de fonctions de classe $C^1$ sur $I$. Si $\sum u_n$ converge <strong>simplement</strong> sur $I$, et si $\sum u_n'$ converge <strong>uniformément sur tout segment</strong> de $I$, alors $S$ est de classe $C^1$ sur $I$ et $S'(x)=\sum_{n=0}^{+\infty}u_n'(x)$.`,
      demo: [
        [T`Vérifie, pour $(S_n)$, les hypothèses du théorème de la fiche 26.5.`, T`$S_n$ est de classe $C^1$, $(S_n)$ converge simplement, et $S_n'=u_0'+\cdots+u_n'$ converge uniformément sur tout segment.`, T`$S_n=u_0+\cdots+u_n$ est de classe $C^1$, et $(S_n)$ converge simplement vers $S$. De plus, $S_n'=u_0'+\cdots+u_n'$ est une somme partielle de $\sum u_n'$ : $(S_n')$ converge uniformément sur tout segment de $I$.`],
        [T`Conclus.`, T`$S$ est de classe $C^1$, et $S'$ est la limite de $(S_n')$.`, T`D'après le théorème de dérivation d'une limite, $S$ est de classe $C^1$ sur $I$, et $S'$ est la limite de $(S_n')$, c'est-à-dire la somme de la série $\sum u_n'$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Classe $C^k$.</strong> Si les $u_n$ sont de classe $C^k$, si $\sum u_n^{(j)}$ converge simplement pour $j\leqslant k-1$ et si $\sum u_n^{(k)}$ converge uniformément sur tout segment, $S$ est de classe $C^k$, et on dérive terme à terme jusqu'à l'ordre $k$.`,
      T`<strong>Classe $C^\infty$.</strong> On vérifie que, pour tout $k$, $\sum u_n^{(k)}$ converge normalement sur tout segment.`,
      T`<strong>En pratique</strong>, on démontre la convergence normale de $\sum u_n'$ sur des intervalles bien choisis.`
    ] },
    { type: "methode", titre: "Calculer une somme en la dérivant",
      texte: T`On dérive terme à terme, on reconnaît une série connue, puis on intègre. La constante se trouve avec une valeur ou une limite.`,
      exemple: T`Pour $x>0$, calculer $S(x)=\sum_{n=1}^{+\infty}\frac{e^{-nx}}{n}$.`,
      etapes: [
        ["Vérifier", T`$u_n(x)=\frac{e^{-nx}}{n}$ est de classe $C^1$, et $u_n'(x)=-e^{-nx}$. Soit $a>0$. Pour $x\geqslant a$, $|u_n'(x)|\leqslant e^{-na}$ et $|u_n(x)|\leqslant e^{-na}$ : les deux séries convergent normalement sur $[a\,;\,+\infty[$.`],
        ["Dériver", T`$S$ est de classe $C^1$ sur $]0\,;\,+\infty[$, et $S'(x)=-\sum_{n=1}^{+\infty}e^{-nx}=-\frac{e^{-x}}{1-e^{-x}}$.`],
        ["Intégrer", T`On reconnaît la dérivée de $x\mapsto-\ln(1-e^{-x})$. Donc $S(x)=-\ln(1-e^{-x})+c$.`],
        ["Fixer la constante", T`Quand $x\to+\infty$, chaque $u_n(x)\to0$ : par double limite sur $[1\,;\,+\infty[$, $S(x)\to0$. Donc $c=0$.`]
      ] },
    { type: "pieges", items: [
      ["Vérifier la convergence de la mauvaise série", T`Pour dériver, c'est $\sum u_n'$ qui doit converger uniformément sur tout segment. La convergence de $\sum u_n$, même normale, ne suffit pas.`],
      ["Intégrer terme à terme sur un intervalle infini", T`Le théorème ne concerne qu'un segment. Pour les autres intervalles, il faut attendre le chapitre 29.`],
      ["Oublier la convergence simple de la série de départ", T`$u_n(x)=1$ : $\sum u_n'$ converge parfaitement, et $\sum u_n$ diverge.`]
    ] }
  ],
  atoi: T`Sur $\left[0\,;\,\frac12\right]$, intègre $\sum_{n=0}^{+\infty}x^n$ de deux façons. Quelle formule obtiens-tu pour $\ln2$ ? Combien de termes suffisent pour trois décimales exactes ?`
},
/* ================================================================== 26.9 */
{
  id: "etude-somme", num: "26.9", titre: "Étudier une fonction définie par une série", court: "Étudier une somme", duree: 50,
  accroche: T`Aucune formule, aucune primitive : seulement une somme infinie. Et pourtant on peut dire où cette fonction est définie, si elle descend, à quelle vitesse elle explose, et la calculer avec six décimales. C'est l'exercice favori des concours.`,
  avant: [["Continuité et limites d'une somme", "somme-continue"], ["Intégrer et dériver une somme", "somme-derivee"], ["Estimer une somme ou un reste", "sommes-integrales"]],
  vignette: "zetafig",
  blocs: [
    { type: "def", titre: "Le plan d'étude", figure: "zetafig",
      texte: T`Pour étudier $S:x\mapsto\sum u_n(x)$, on suit toujours le même ordre.`,
      liste: [T`<strong>Domaine</strong> : pour quels $x$ la série converge-t-elle ? ;`, T`<strong>Régularité</strong> : convergence normale sur des intervalles bien choisis, puis continuité, dérivabilité ;`, T`<strong>Variations</strong> : souvent, celles des $u_n$ suffisent ;`, T`<strong>Limites</strong> au bord : double limite si la convergence est uniforme, sinon un encadrement ;`, T`<strong>Équivalents</strong> : comparaison à une intégrale, ou relation entre $S(x)$ et $S(x+1)$.`],
      suite: T`La figure montre la fonction $\zeta$, et l'encadrement qui donne son équivalent en $1$.` },
    { type: "thm", titre: "Encadrer par une intégrale", colle: "l'encadrement d'une somme de série de fonctions par une intégrale",
      enonce: T`Soit $\varphi$ une fonction continue, positive, <strong>décroissante</strong> et intégrable sur $[1\,;\,+\infty[$. Alors $\int_1^{+\infty}\varphi(t)\,\mathrm{d}t\leqslant\sum_{n=1}^{+\infty}\varphi(n)\leqslant\varphi(1)+\int_1^{+\infty}\varphi(t)\,\mathrm{d}t$.`,
      note: T`Pour une somme $S(x)=\sum\varphi_x(n)$, on applique ce résultat à $x$ fixé : les deux bornes dépendent de $x$, et l'on compare leurs limites ou leurs équivalents.`,
      demo: [
        [T`Encadre $\int_n^{n+1}\varphi$.`, T`$\varphi(n+1)\leqslant\int_n^{n+1}\varphi(t)\,\mathrm{d}t\leqslant\varphi(n)$, car $\varphi$ est décroissante.`, T`Soit $n\geqslant1$. Comme $\varphi$ est décroissante, $\varphi(n+1)\leqslant\varphi(t)\leqslant\varphi(n)$ pour $t\in[n\,;\,n+1]$. En intégrant, $\varphi(n+1)\leqslant\int_n^{n+1}\varphi(t)\,\mathrm{d}t\leqslant\varphi(n)$.`],
        [T`Additionne pour $n\geqslant1$.`, T`L'inégalité de droite donne la minoration. Celle de gauche donne $\sum_{n\geqslant2}\varphi(n)\leqslant\int_1^{+\infty}\varphi$ : on ajoute $\varphi(1)$.`, T`$\varphi$ est intégrable : en additionnant les inégalités de gauche, $\sum_{n=2}^{+\infty}\varphi(n)\leqslant\int_1^{+\infty}\varphi(t)\,\mathrm{d}t$, donc $\sum\varphi(n)$ converge, et on ajoute $\varphi(1)$. En additionnant celles de droite, $\int_1^{+\infty}\varphi(t)\,\mathrm{d}t\leqslant\sum_{n=1}^{+\infty}\varphi(n)$.`]
      ] },
    { type: "thm", titre: "Avec une relation fonctionnelle", colle: T`l'équivalent en $+\infty$ de $S(x)=\sum\frac{(-1)^n}{n+x}$`,
      enonce: T`Pour $x>0$, on pose $S(x)=\sum_{n=0}^{+\infty}\frac{(-1)^n}{n+x}$. Alors $S(x)+S(x+1)=\frac1x$, $S$ est décroissante, et $S(x)\sim\frac{1}{2x}$ quand $x\to+\infty$.`,
      demo: [
        [T`Écris $S(x+1)$, puis change d'indice.`, T`$S(x+1)=\sum_{n=0}^{+\infty}\frac{(-1)^n}{n+1+x}=-\sum_{n=1}^{+\infty}\frac{(-1)^n}{n+x}$.`, T`La série converge, d'après le théorème des séries alternées. En posant $m=n+1$, $S(x+1)=\sum_{m=1}^{+\infty}\frac{(-1)^{m-1}}{m+x}$. C'est l'opposé de $S(x)$, privée de son terme $n=0$ : $S(x)+S(x+1)=\frac1x$.`],
        [T`Pourquoi $S$ décroît-elle ? Regroupe les termes deux par deux.`, T`$S(x)=\sum_{k=0}^{+\infty}\frac{1}{(2k+x)(2k+1+x)}$ : chaque terme décroît avec $x$.`, T`En regroupant les termes $2k$ et $2k+1$, $S(x)=\sum_{k=0}^{+\infty}\frac{1}{(2k+x)(2k+1+x)}$. Chaque terme est une fonction décroissante de $x$ : $S$ est décroissante.`],
        [T`Encadre $2S(x)$ avec la relation.`, T`$S(x)+S(x+1)\leqslant2S(x)\leqslant S(x-1)+S(x)$, donc $\frac1x\leqslant2S(x)\leqslant\frac{1}{x-1}$.`, T`Soit $x>1$. Comme $S$ est décroissante, $S(x)+S(x+1)\leqslant2S(x)\leqslant S(x-1)+S(x)$, c'est-à-dire $\frac1x\leqslant2S(x)\leqslant\frac{1}{x-1}$. On multiplie par $x$ : $2x\,S(x)\to1$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$\zeta(x)\sim\frac{1}{x-1}$ quand $x\to1$ : l'encadrement donne $\frac{1}{x-1}\leqslant\zeta(x)\leqslant1+\frac{1}{x-1}$.`,
      T`<strong>Minorer pour prouver une limite infinie.</strong> Si les $u_n$ sont positives, $S(x)\geqslant S_N(x)$ pour tout $N$ : on fait tendre $x$ vers le bord, puis $N$ vers $+\infty$.`,
      T`<strong>Isoler les premiers termes.</strong> Près de $+\infty$, $\zeta(x)-1\sim\frac{1}{2^x}$ : c'est le premier terme non constant qui commande.`
    ] },
    { type: "methode", titre: "Trouver un équivalent",
      texte: T`À $x$ fixé, on regarde le terme général comme une fonction de $n$. Si elle est décroissante, on compare à une intégrale, que l'on calcule en fonction de $x$.`,
      exemple: T`Équivalent en $+\infty$ de $S(x)=\sum_{n=1}^{+\infty}\frac{1}{n^2+x^2}$.`,
      etapes: [
        ["Comparer", T`À $x>0$ fixé, $\varphi(t)=\frac{1}{t^2+x^2}$ est décroissante sur $[0\,;\,+\infty[$. Donc $\int_1^{+\infty}\varphi\leqslant S(x)\leqslant\int_0^{+\infty}\varphi$.`],
        ["Calculer", T`$\int_0^{+\infty}\frac{\mathrm{d}t}{t^2+x^2}=\left[\frac1x\arctan\frac tx\right]_0^{+\infty}=\frac{\pi}{2x}$, et $\int_0^1\varphi\leqslant\frac{1}{x^2}$.`],
        ["Conclure", T`$\frac{\pi}{2x}-\frac{1}{x^2}\leqslant S(x)\leqslant\frac{\pi}{2x}$. Donc $S(x)\sim\frac{\pi}{2x}$. Chaque terme est de l'ordre de $\frac{1}{x^2}$, mais il y en a une infinité.`]
      ] },
    { type: "pieges", items: [
      ["Additionner des équivalents", T`Chaque terme de l'exemple est équivalent à $\frac{1}{x^2}$ en $+\infty$. La somme, elle, est équivalente à $\frac{\pi}{2x}$. On n'additionne jamais une infinité d'équivalents.`],
      [T`Mélanger les deux variables`, T`La décroissance utile est celle de $t\mapsto\varphi_x(t)$, à $x$ fixé. Celle de $x\mapsto u_n(x)$ sert aux variations de $S$.`],
      ["Oublier de vérifier la décroissance", T`$t\mapsto t\,e^{-tx}$ croît d'abord, puis décroît : l'encadrement ne s'applique pas tel quel.`]
    ] }
  ],
  atoi: T`Pour $x>0$, soit $S(x)=\sum_{n=0}^{+\infty}e^{-n^2x}$. Montre que $S(x)\sim\frac{\sqrt\pi}{2\sqrt x}$ quand $x\to0$. Quelle est la limite de $S$ en $+\infty$ ?`
},
/* ================================================================== 26.10 */
{
  id: "approximation-uniforme", num: "26.10", fil: ["mp"], titre: "Approximation uniforme", court: "Approximation", duree: 45,
  accroche: T`Une calculatrice ne connaît que des additions et des multiplications. Elle ne calcule donc que des polynômes. Weierstrass l'a démontré en 1885 : cela suffit pour approcher n'importe quelle fonction continue sur un segment, aussi près que l'on veut, et partout à la fois.`,
  avant: [["Convergence uniforme", "convergence-uniforme"], ["Fonctions en escalier", "escalier"], ["Adhérence et densité", "adherence-densite"]],
  vignette: "bernsteinfig",
  blocs: [
    { type: "def", titre: "Approcher uniformément", figure: "bernsteinfig",
      texte: T`Soit $\mathcal{F}$ un ensemble de fonctions sur le segment $[a\,;\,b]$. On dit que $f$ est <strong>limite uniforme</strong> d'éléments de $\mathcal{F}$ si, pour tout $\varepsilon>0$, il existe $g\in\mathcal{F}$ telle que $\|f-g\|_\infty\leqslant\varepsilon$ sur $[a\,;\,b]$.`,
      suite: T`Si c'est vrai pour toute $f$ d'un espace $E$ qui contient $\mathcal{F}$, on dit que $\mathcal{F}$ est <strong>dense</strong> dans $E$ pour la norme infinie.` },
    { type: "thm", titre: "Approcher par des fonctions en escalier", colle: "l'approximation uniforme d'une fonction continue sur un segment par des fonctions en escalier",
      enonce: T`Toute fonction continue par morceaux sur le segment $[a\,;\,b]$ est limite uniforme de fonctions en escalier.`,
      demo: [
        [T`Commence par $f$ continue. Quel théorème donne un même $\delta$ pour tous les points ?`, T`Le théorème de Heine : $f$ est uniformément continue sur $[a\,;\,b]$.`, T`Soit d'abord $f$ continue sur $[a\,;\,b]$, et $\varepsilon>0$. D'après le théorème de Heine, $f$ est uniformément continue : il existe $\delta>0$ tel que $|f(x)-f(y)|\leqslant\varepsilon$ dès que $|x-y|\leqslant\delta$.`],
        [T`Construis la fonction en escalier.`, T`On découpe $[a\,;\,b]$ en $n$ morceaux de longueur inférieure à $\delta$. Sur chacun, on prend la valeur de $f$ à gauche.`, T`On choisit $n$ tel que $\frac{b-a}{n}\leqslant\delta$, et on pose $x_k=a+k\frac{b-a}{n}$. Soit $\varphi$ la fonction en escalier égale à $f(x_k)$ sur $[x_k\,;\,x_{k+1}[$, et à $f(b)$ en $b$. Pour $x\in[x_k\,;\,x_{k+1}[$, $|x-x_k|\leqslant\delta$, donc $|f(x)-\varphi(x)|\leqslant\varepsilon$.`],
        [T`Et si $f$ est seulement continue par morceaux ?`, T`On traite séparément chaque morceau, prolongé par continuité, et on garde les valeurs de $f$ aux points de la subdivision.`, T`Si $f$ est continue par morceaux, on se donne une subdivision adaptée. Sur chaque intervalle ouvert, $f$ se prolonge en une fonction continue sur le segment, que l'on approche comme ci-dessus. On recolle, en gardant les valeurs de $f$ aux points de la subdivision.`]
      ] },
    { type: "thm", admis: true, titre: "Théorème de Weierstrass",
      enonce: T`Toute fonction continue sur un <strong>segment</strong> $[a\,;\,b]$, à valeurs réelles ou complexes, est limite uniforme sur $[a\,;\,b]$ de fonctions polynomiales.`,
      note: T`La démonstration n'est pas exigible. Une preuve, avec des probabilités, est proposée en exercice à rédiger. Elle construit les polynômes de la figure.` },
    { type: "thm", titre: "Une fonction sans moments", colle: T`si $\int_a^bf(t)\,t^n\,\mathrm{d}t=0$ pour tout $n$, alors $f=0$`,
      enonce: T`Soit $f$ une fonction réelle continue sur $[a\,;\,b]$, avec $a<b$. Si $\int_a^bf(t)\,t^n\,\mathrm{d}t=0$ pour tout $n\in\mathbb{N}$, alors $f$ est la fonction nulle.`,
      demo: [
        [T`Que dire de $\int_a^bf(t)P(t)\,\mathrm{d}t$ pour un polynôme $P$ ?`, T`Elle est nulle, par linéarité.`, T`Par linéarité, $\int_a^bf(t)P(t)\,\mathrm{d}t=0$ pour toute fonction polynomiale $P$.`],
        [T`Choisis bien la suite de polynômes.`, T`Une suite $(P_n)$ qui tend uniformément vers $f$. Alors $\int_a^bfP_n\to\int_a^bf^2$.`, T`D'après le théorème de Weierstrass, il existe une suite $(P_n)$ de fonctions polynomiales qui converge uniformément vers $f$ sur $[a\,;\,b]$. Comme $f$ est bornée, $\|fP_n-f^2\|_\infty\leqslant\|f\|_\infty\|P_n-f\|_\infty\to0$. Sur un segment, on peut passer à la limite : $\int_a^bfP_n\to\int_a^bf^2$.`],
        [T`Conclus.`, T`$\int_a^bf^2=0$, et $f^2$ est continue et positive : $f=0$.`, T`Donc $\int_a^bf(t)^2\,\mathrm{d}t=0$. La fonction $f^2$ est continue et positive, d'intégrale nulle : elle est nulle, et $f$ aussi.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Le segment est indispensable.</strong> Sur $\mathbb{R}$, une limite uniforme de polynômes est un polynôme (exercice à rédiger). Sur $]0\,;\,1]$, $\frac1x$ n'est limite uniforme d'aucune suite de polynômes, car elle n'est pas bornée.`,
      T`<strong>Le degré n'est pas borné.</strong> L'espace des polynômes de degré au plus $d$ est de dimension finie : il est fermé, donc il n'est pas dense.`,
      T`<strong>Taylor n'est pas Weierstrass.</strong> Les polynômes d'approximation ne sont pas des sommes de Taylor : ici, $f$ n'a même pas besoin d'être dérivable.`
    ] },
    { type: "methode", titre: "Démontrer par densité",
      texte: T`On démontre le résultat pour des fonctions simples (en escalier, ou polynomiales), puis on l'étend par une approximation à $\varepsilon$ près.`,
      exemple: T`Montrer que $\int_a^bf(t)\sin(nt)\,\mathrm{d}t\to0$ pour toute fonction $f$ continue par morceaux sur $[a\,;\,b]$.`,
      etapes: [
        ["Cas simple", T`Sur un intervalle $[c\,;\,d]$, $\left|\int_c^d\sin(nt)\,\mathrm{d}t\right|\leqslant\frac2n\to0$. Par linéarité, c'est vrai pour toute fonction en escalier.`],
        ["Approcher", T`Soit $\varepsilon>0$, et $\varphi$ en escalier telle que $\|f-\varphi\|_\infty\leqslant\varepsilon$. Alors $\left|\int_a^bf(t)\sin(nt)\,\mathrm{d}t\right|\leqslant(b-a)\,\varepsilon+\left|\int_a^b\varphi(t)\sin(nt)\,\mathrm{d}t\right|$.`],
        ["Conclure", T`$\varphi$ est fixée : le dernier terme est inférieur à $\varepsilon$ pour $n$ assez grand. L'intégrale est alors inférieure à $(b-a+1)\,\varepsilon$ : elle tend vers $0$. C'est le lemme de Riemann-Lebesgue.`]
      ] },
    { type: "pieges", items: [
      ["Croire que la suite de polynômes est croissante en degré et unique", T`Le théorème affirme seulement qu'il en existe une. Il y en a une infinité.`],
      ["Oublier de fixer l'approximation avant de faire tendre n", T`On choisit d'abord $\varepsilon$, puis $\varphi$. Ensuite seulement, $n$ tend vers $+\infty$.`],
      ["Appliquer le théorème à une fonction discontinue", T`Une limite uniforme de polynômes sur un segment est continue. Une fonction qui saute ne peut pas en être une.`]
    ] }
  ],
  atoi: T`Toute fonction continue sur $[0\,;\,1]$ est-elle limite uniforme de polynômes <strong>pairs</strong> ? Et sur $[-1\,;\,1]$ ?`
}
];
