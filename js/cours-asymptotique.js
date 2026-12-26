"use strict";
/* Fiches de cours du chapitre 11 : analyse asymptotique. Format décrit en tête de cours-suites.js.
   Toutes les filières, au début du second semestre. Réservé à MPSI et MP2I : la formule de Stirling (fiche 11.8).
   La composition des développements limités se fait sur des exemples : aucun théorème général n'est exigible. */
const COURS_ASYMPTOTIQUE = [
/* ================================================================== 11.1 */
{
  id: "negligeable", num: "11.1", titre: "Négligeable, dominée : petit o et grand O", titreSimple: "Petit o et grand O", court: "Petit o, grand O", duree: 35,
  accroche: T`Dire que deux fonctions tendent vers $0$ ne dit pas laquelle y va le plus vite. En physique, on « néglige » un terme devant un autre. Ce chapitre donne un sens exact à ce mot, et des règles pour calculer avec.`,
  avant: [["Fonction logarithme népérien", "logarithme"], ["Fonction exponentielle", "exponentielle"]],
  vignette: "petito",
  blocs: [
    { type: "def", titre: "Négligeable, dominée", figure: "petito",
      texte: T`Soit $a$ un réel, $+\infty$ ou $-\infty$, et $g$ une fonction qui ne s'annule pas près de $a$, sauf peut-être en $a$. $f$ est <strong>négligeable</strong> devant $g$ en $a$, et on écrit $f(x)=o(g(x))$, si`,
      formule: T`\frac{f(x)}{g(x)}\to0\quad\text{quand }x\to a`,
      suite: T`$f$ est <strong>dominée</strong> par $g$, et on écrit $f(x)=O(g(x))$, si $\frac{f}{g}$ est bornée près de $a$. Ainsi, $o(1)$ désigne une fonction qui tend vers $0$, et $O(1)$ une fonction bornée près de $a$. On précise toujours le point $a$.` },
    { type: "prop", titre: "Les puissances", items: [
      T`En $0$, la plus grande puissance est négligeable : $x^3=o(x^2)$.`,
      T`En $+\infty$, c'est le contraire : $x^2=o(x^3)$.`,
      T`Si $f(x)=o(g(x))$, alors $f(x)=O(g(x))$. La réciproque est fausse : $2x=O(x)$.`
    ] },
    { type: "thm", titre: "Croissances comparées", colle: "les croissances comparées, écrites avec le symbole $o$",
      enonce: T`Soit $\alpha>0$, $\gamma>0$ et $\beta\in\mathbb{R}$. En $+\infty$ : $(\ln x)^\beta=o(x^\alpha)$ et $x^\beta=o(e^{\gamma x})$. En $0$ : $|\ln x|^\beta=o\Big(\frac{1}{x^\alpha}\Big)$.`,
      demo: [
        [T`On sait que $\frac{\ln t}{t}\to0$ en $+\infty$. Pour $\beta>0$, comment faire apparaître ce quotient dans $\frac{(\ln x)^\beta}{x^\alpha}$ ?`, T`Avec $t=x^{\frac\alpha\beta}$, qui tend vers $+\infty$ : $\frac{(\ln x)^\beta}{x^\alpha}=\Big(\frac{\ln x}{t}\Big)^\beta=\Big(\frac\beta\alpha\,\frac{\ln t}{t}\Big)^\beta\to0$. Si $\beta\leqslant0$, $(\ln x)^\beta$ est bornée et $x^\alpha\to+\infty$ : c'est immédiat.`, T`On part de $\frac{\ln t}{t}\to0$ en $+\infty$. Si $\beta>0$, soit $t=x^{\frac\alpha\beta}\to+\infty$ : $\frac{(\ln x)^\beta}{x^\alpha}=\Big(\frac{\ln x}{t}\Big)^\beta=\Big(\frac\beta\alpha\,\frac{\ln t}{t}\Big)^\beta\to0$. Si $\beta\leqslant0$, $(\ln x)^\beta$ est bornée près de $+\infty$ et $x^\alpha\to+\infty$ : c'est immédiat.`],
        [T`Comment en déduire la comparaison avec l'exponentielle ?`, T`On pose $t=e^x\to+\infty$ : $\frac{x^\beta}{e^{\gamma x}}=\frac{(\ln t)^\beta}{t^\gamma}\to0$, d'après le premier point.`],
        [T`Et en $0$ ?`, T`On pose $t=\frac1x\to+\infty$ : $x^\alpha|\ln x|^\beta=\frac{(\ln t)^\beta}{t^\alpha}\to0$.`]
      ] },
    { type: "thm", titre: "Calculer avec les o", colle: "les règles de calcul sur les $o$",
      enonce: T`Au voisinage d'un même point $a$ :`,
      liste: [T`$o(g)+o(g)=o(g)$ et $\lambda\,o(g)=o(g)$, pour toute constante $\lambda$`, T`$h\times o(g)=o(hg)$ et $o(g)\times o(h)=o(gh)$`, T`si $f=O(g)$, alors $o(f)=o(g)$ : un petit o d'un petit o en est encore un`],
      note: T`Chaque ligne se lit de gauche à droite : « une fonction négligeable devant $g$, plus une autre, est négligeable devant $g$ ».`,
      demo: [
        [T`Soit $f_1$ et $f_2$ négligeables devant $g$. Que faut-il calculer pour $f_1+f_2$ ?`, T`$\frac{f_1+f_2}{g}=\frac{f_1}{g}+\frac{f_2}{g}\to0$. De même, $\frac{\lambda f_1}{g}\to0$.`, T`Soit $f_1$ et $f_2$ négligeables devant $g$. $\frac{f_1+f_2}{g}=\frac{f_1}{g}+\frac{f_2}{g}\to0$, et $\frac{\lambda f_1}{g}\to0$.`],
        [T`Et pour les produits ?`, T`$\frac{hf_1}{hg}=\frac{f_1}{g}\to0$. Si $k=o(h)$, $\frac{f_1k}{gh}=\frac{f_1}{g}\times\frac kh\to0$.`],
        [T`Si $k=o(f)$ et $f=O(g)$, comment comparer $k$ et $g$ ?`, T`$\frac kg=\frac kf\times\frac fg$ : le premier facteur tend vers $0$ et le second est borné, donc $k=o(g)$.`, T`Si $k=o(f)$ et $f=O(g)$, alors $\frac kg=\frac kf\times\frac fg$ : le premier facteur tend vers $0$ et le second est borné, donc $k=o(g)$.`]
      ] },
    { type: "methode", titre: "Comparer deux fonctions",
      texte: T`On calcule la limite du quotient. Avec des puissances, des logarithmes et des exponentielles, un changement de variable ramène aux croissances comparées.`,
      exemple: T`Ranger en $+\infty$ : $x^2\ln x$, $\frac{x^3}{\ln x}$ et $e^{\sqrt x}$.`,
      etapes: [
        ["Premier quotient", T`$x^2\ln x\times\frac{\ln x}{x^3}=\frac{(\ln x)^2}{x}\to0$ : la première est négligeable devant la deuxième.`],
        ["Second quotient", T`$\frac{x^3}{\ln x}\,e^{-\sqrt x}$ : avec $t=\sqrt x$, $x^3e^{-\sqrt x}=t^6e^{-t}\to0$, et $\frac{1}{\ln x}\to0$.`],
        ["Conclure", T`De la plus petite à la plus grande : $x^2\ln x$, $\frac{x^3}{\ln x}$, $e^{\sqrt x}$.`]
      ] },
    { type: "pieges", items: [
      ["Soustraire deux o", T`$o(x^2)-o(x^2)$ ne vaut pas $0$, mais $o(x^2)$ : ce ne sont pas forcément les mêmes fonctions.`],
      ["Prendre le signe = pour une égalité", T`$x^3=o(x^2)$ et $x^4=o(x^2)$ en $0$, et pourtant $x^3\neq x^4$. Ici, « $=$ » veut dire « est ».`],
      ["Oublier le point", T`$x=o(x^2)$ est vrai en $+\infty$ et faux en $0$.`]
    ] }
  ],
  atoi: T`En $0$, écris chaque expression avec un seul $o$, le plus précis possible : $o(x)+o(x^2)$ ; $x^2\,o(x)$ ; $\big(x+o(x)\big)^2-x^2$.`
},
/* ================================================================== 11.2 */
{
  id: "equivalents", num: "11.2", titre: "Fonctions équivalentes", court: "Équivalents", duree: 40,
  accroche: T`Près de $0$, $\sin x$ ressemble tellement à $x$ qu'on remplace souvent l'un par l'autre. Dans un produit, c'est permis ; dans une somme, non. Toute la fiche tient dans cette phrase, et dans la raison de cette différence.`,
  avant: [["Nombre dérivé", "nombre-derive"], ["Fonctions cosinus et sinus", "trigo-fonctions"]],
  vignette: "equivalentfig",
  blocs: [
    { type: "def", titre: "Fonctions équivalentes", figure: "equivalentfig",
      texte: T`Soit $g$ une fonction qui ne s'annule pas près de $a$, sauf peut-être en $a$. $f$ est <strong>équivalente</strong> à $g$ en $a$, et on écrit $f(x)\sim g(x)$, si`,
      formule: T`\frac{f(x)}{g(x)}\to1\quad\text{quand }x\to a`,
      suite: T`C'est la même chose que $f(x)=g(x)+o(g(x))$ : cette seconde écriture est la plus commode dans les calculs. Si $f\sim g$, alors $g\sim f$ ; si $f\sim g$ et $g\sim h$, alors $f\sim h$.` },
    { type: "thm", titre: "Équivalents usuels", colle: "les équivalents usuels en $0$",
      enonce: T`Si $f$ est dérivable en $a$ et si $f'(a)\neq0$, alors $f(x)-f(a)\sim f'(a)(x-a)$ en $a$. En particulier, en $0$ :`,
      liste: [T`$\sin x\sim x$, $\tan x\sim x$, $\mathrm{sh}\,x\sim x$, $\arctan x\sim x$`, T`$e^x-1\sim x$, $\ln(1+x)\sim x$, $(1+x)^\alpha-1\sim\alpha x$ si $\alpha\neq0$`, T`$1-\cos x\sim\frac{x^2}{2}$`],
      note: T`Un polynôme non nul est équivalent à son terme de plus haut degré en $\pm\infty$, et à son terme de plus bas degré en $0$.`,
      demo: [
        [T`Quelle est la limite de $\frac{f(x)-f(a)}{f'(a)(x-a)}$ ?`, T`Le taux d'accroissement $\frac{f(x)-f(a)}{x-a}$ tend vers $f'(a)$. Divisé par $f'(a)\neq0$, il tend vers $1$.`],
        [T`Comment obtenir la liste ?`, T`On applique ce résultat en $0$ à chaque fonction. Les dérivées en $0$ de $\sin$, $\tan$, $\mathrm{sh}$, $\arctan$, $\exp$ et $x\mapsto\ln(1+x)$ valent $1$, et celle de $x\mapsto(1+x)^\alpha$ vaut $\alpha$.`],
        [T`Pourquoi le cosinus est-il à part ? Quelle formule utiliser ?`, T`$\cos'(0)=0$ : le résultat ne s'applique pas. Mais $1-\cos x=2\sin^2\frac x2$, et $\frac{1-\cos x}{x^2/2}=\Big(\frac{\sin(x/2)}{x/2}\Big)^2\to1$.`, T`Pour le cosinus, la dérivée est nulle. On écrit $1-\cos x=2\sin^2\frac x2$, d'où $\frac{1-\cos x}{x^2/2}=\Big(\frac{\sin(x/2)}{x/2}\Big)^2\to1$.`]
      ] },
    { type: "thm", titre: "Ce qui est permis", colle: "les opérations permises sur les équivalents",
      enonce: T`Si $f_1\sim g_1$ et $f_2\sim g_2$ en $a$, alors :`,
      liste: [T`$f_1f_2\sim g_1g_2$ et $\frac{f_1}{f_2}\sim\frac{g_1}{g_2}$`, T`$f_1^{\,\alpha}\sim g_1^{\,\alpha}$ pour un exposant $\alpha$ <strong>fixé</strong>, si ces puissances ont un sens`, T`si $u(t)\to a$ avec $u(t)\neq a$, alors $f_1(u(t))\sim g_1(u(t))$ : on peut remplacer la variable`],
      demo: [
        [T`Écris le quotient des deux produits.`, T`$\frac{f_1f_2}{g_1g_2}=\frac{f_1}{g_1}\times\frac{f_2}{g_2}\to1\times1=1$. Même calcul pour le quotient.`],
        [T`Et pour la puissance ?`, T`$\frac{f_1^{\,\alpha}}{g_1^{\,\alpha}}=\Big(\frac{f_1}{g_1}\Big)^\alpha\to1^\alpha=1$, car $t\mapsto t^\alpha$ est continue en $1$ et $\alpha$ ne dépend pas de $x$.`],
        [T`Que devient $\frac{f_1(x)}{g_1(x)}\to1$ quand on pose $x=u(t)$ ?`, T`C'est la composition des limites : $\frac{f_1(u(t))}{g_1(u(t))}\to1$.`]
      ] },
    { type: "thm", titre: "Ce qu'un équivalent transmet", colle: "deux fonctions équivalentes ont le même signe et la même limite",
      enonce: T`Si $f\sim g$ en $a$, alors $f$ et $g$ ont le même signe près de $a$. Et si $g$ a une limite en $a$, finie ou infinie, $f$ a la même.`,
      demo: [
        [T`$\frac fg\to1$. Que dire de $\frac fg$ près de $a$ ?`, T`Il est supérieur à $\frac12$ près de $a$, donc strictement positif : $f$ et $g$ ont le même signe.`, T`Comme $\frac fg\to1$, on a $\frac fg>\frac12>0$ près de $a$ : $f$ et $g$ ont le même signe.`],
        [T`Comment écrire $f$ à partir de $g$ ?`, T`$f=\frac fg\times g$ : le premier facteur tend vers $1$, donc $f$ a la même limite que $g$.`]
      ] },
    { type: "prop", titre: "Obtenir un équivalent autrement", items: [
      T`Par encadrement : si $g\leqslant f\leqslant h$ près de $a$, avec $g>0$ et $h\sim g$, alors $f\sim g$.`,
      T`Si $f(x)\to\ell$ avec $\ell\neq0$, alors $f(x)\sim\ell$.`,
      T`Dans une somme, on garde le terme dominant : si $f_2=o(f_1)$, alors $f_1+f_2\sim f_1$.`
    ] },
    { type: "methode", titre: "Limite par les équivalents",
      texte: T`Dans un produit ou un quotient, on remplace chaque facteur par un équivalent simple. Dans une somme, on commence par factoriser.`,
      exemple: T`Limites de $\frac{\sin(x)(e^{2x}-1)}{\ln(1+3x^2)}$ en $0$ et de $\sqrt{x^2+x}-x$ en $+\infty$.`,
      etapes: [
        ["Un quotient", T`$\sin x\sim x$, $e^{2x}-1\sim2x$ et $\ln(1+3x^2)\sim3x^2$ : le quotient équivaut à $\frac{2x^2}{3x^2}$, il tend vers $\frac23$.`],
        ["Une somme : factoriser", T`Pour $x>0$, $\sqrt{x^2+x}-x=x\Big(\sqrt{1+\frac1x}-1\Big)$.`],
        ["Conclure", T`$\sqrt{1+\frac1x}-1\sim\frac{1}{2x}$, donc l'expression équivaut à $\frac12$ : elle tend vers $\frac12$.`]
      ] },
    { type: "pieges", items: [
      ["Additionner des équivalents", T`$\sin x\sim x$ et $-x\sim-x$, mais $\sin x-x$ n'est pas équivalente à $0$. La somme efface les termes principaux ; ce qui reste, les équivalents ne le connaissent pas.`],
      ["Composer par l'exponentielle", T`En $+\infty$, $x^2+x\sim x^2$, mais $\frac{e^{x^2+x}}{e^{x^2}}=e^x\to+\infty$.`],
      [T`Écrire $f(x)\sim0$`, T`Cela voudrait dire que $f$ est nulle près de $a$. Si tu trouves $0$, le calcul a perdu de l'information.`]
    ] }
  ],
  atoi: T`$f\sim g$ en $a$, et $g(x)\to+\infty$. Montre que $\ln f(x)\sim\ln g(x)$. Commence par écrire $\ln f=\ln g+\ln\frac fg$.`
},
/* ================================================================== 11.3 */
{
  id: "developpement-limite", num: "11.3", titre: "Développements limités", court: "Développement limité", duree: 35,
  accroche: T`Près d'un point, la tangente remplace la courbe. Et si la droite ne suffit pas ? On prend une parabole, puis un polynôme de degré $3$, $4$… Un développement limité, c'est le polynôme qui colle le mieux, avec une garantie sur l'erreur.`,
  avant: [["Nombre dérivé", "nombre-derive"], ["Suites géométriques", "suites-geo"]],
  vignette: "dlfig",
  blocs: [
    { type: "def", titre: "Développement limité", figure: "dlfig",
      texte: T`Soit $n\in\mathbb{N}$. $f$ a un <strong>développement limité</strong> à l'ordre $n$ en $0$, en abrégé DL, s'il existe des nombres $a_0,\ldots,a_n$ tels que`,
      formule: T`f(x)=a_0+a_1x+\cdots+a_nx^n+o(x^n)`,
      suite: T`Le polynôme $a_0+a_1x+\cdots+a_nx^n$ est la <strong>partie régulière</strong>. En un autre point $a$, on pose $x=a+h$ et on développe $h\mapsto f(a+h)$ en $0$ : $f(a+h)=a_0+a_1h+\cdots+a_nh^n+o(h^n)$.` },
    { type: "thm", titre: "Le premier exemple", colle: T`le développement limité de $\frac{1}{1-x}$ en $0$`,
      enonce: T`Pour tout $n\in\mathbb{N}$, en $0$ : $\frac{1}{1-x}=1+x+x^2+\cdots+x^n+o(x^n)$.`,
      note: T`En remplaçant $x$ par $-x$ ou par $-x^2$ : $\frac{1}{1+x}=1-x+x^2-\cdots+(-1)^nx^n+o(x^n)$ et $\frac{1}{1+x^2}=1-x^2+x^4-\cdots+(-1)^nx^{2n}+o(x^{2n})$.`,
      demo: [
        [T`Que vaut $1+x+\cdots+x^n$ pour $x\neq1$ ?`, T`C'est une somme géométrique : $\frac{1-x^{n+1}}{1-x}$.`, T`Pour $x\neq1$, $1+x+\cdots+x^n=\frac{1-x^{n+1}}{1-x}$.`],
        [T`Écris l'erreur. Est-elle négligeable devant $x^n$ ?`, T`$\frac{1}{1-x}-(1+\cdots+x^n)=\frac{x^{n+1}}{1-x}=x^n\times\frac{x}{1-x}$, et $\frac{x}{1-x}\to0$ : l'erreur est $o(x^n)$.`]
      ] },
    { type: "thm", titre: "Unicité", colle: "l'unicité du développement limité, et le cas des fonctions paires ou impaires",
      enonce: T`Si $f$ a un DL à l'ordre $n$ en $0$, ses coefficients sont uniques. Donc, si $f$ est paire, les coefficients des puissances impaires sont nuls ; si $f$ est impaire, ceux des puissances paires le sont.`,
      note: T`On peut <strong>tronquer</strong> : un DL à l'ordre $n$ en donne un à tout ordre $p\leqslant n$, en ne gardant que les termes jusqu'à $x^p$.`,
      demo: [
        [T`Suppose deux DL différents, de coefficients $a_k$ et $b_k$. Soit $p$ le plus petit indice où $a_p\neq b_p$. Que donne la différence ?`, T`$0=(a_p-b_p)x^p+\cdots+(a_n-b_n)x^n+o(x^n)$. On divise par $x^p$ et $x\to0$ : $a_p-b_p=0$. C'est absurde.`, T`Supposons deux DL différents, de coefficients $a_k$ et $b_k$, et soit $p$ le plus petit indice où $a_p\neq b_p$. Par différence, $0=(a_p-b_p)x^p+\cdots+(a_n-b_n)x^n+o(x^n)$. On divise par $x^p$ et on fait tendre $x$ vers $0$ : $a_p-b_p=0$. C'est absurde.`],
        [T`Si $f$ est paire, quel autre DL a-t-on ?`, T`Celui de $f(-x)$, dont les coefficients sont $(-1)^ka_k$. Comme $f(-x)=f(x)$, l'unicité donne $a_k=(-1)^ka_k$ : $a_k=0$ si $k$ est impair. Même démarche si $f$ est impaire.`, T`Si $f$ est paire, $f(x)=f(-x)=\sum(-1)^ka_kx^k+o(x^n)$. Par unicité, $a_k=(-1)^ka_k$, donc $a_k=0$ si $k$ est impair. Si $f$ est impaire, on trouve de même $a_k=0$ pour $k$ pair.`]
      ] },
    { type: "thm", titre: "Ordres 0 et 1", colle: T`le lien entre dérivabilité et développement limité à l'ordre $1$`,
      enonce: T`Soit $f$ définie sur un intervalle et $a$ un point de cet intervalle. $f$ est dérivable en $a$ si et seulement si $f$ a un DL à l'ordre $1$ en $a$. Ce DL est alors $f(a+h)=f(a)+f'(a)h+o(h)$.`,
      note: T`À l'ordre $0$ : $f$ est continue en $a$ si et seulement si $f(a+h)=f(a)+o(1)$. À partir de l'ordre $2$, un DL ne garantit plus l'existence des dérivées suivantes.`,
      demo: [
        [T`Si $f$ est dérivable en $a$, que dire de $\frac{f(a+h)-f(a)}{h}-f'(a)$ ?`, T`Il tend vers $0$. On multiplie par $h$ : $f(a+h)-f(a)-f'(a)h=o(h)$.`, T`Si $f$ est dérivable en $a$, $\frac{f(a+h)-f(a)}{h}-f'(a)\to0$. On multiplie par $h$ : $f(a+h)-f(a)-f'(a)h=o(h)$.`],
        [T`Réciproquement, si $f(a+h)=a_0+a_1h+o(h)$, que vaut $a_0$ ? et le taux d'accroissement ?`, T`Avec $h=0$, $a_0=f(a)$. Alors $\frac{f(a+h)-f(a)}{h}=a_1+o(1)\to a_1$ : $f$ est dérivable en $a$ et $f'(a)=a_1$.`, T`Réciproquement, si $f(a+h)=a_0+a_1h+o(h)$, on a $a_0=f(a)$ en prenant $h=0$. Alors $\frac{f(a+h)-f(a)}{h}=a_1+o(1)\to a_1$ : $f$ est dérivable en $a$ et $f'(a)=a_1$.`]
      ] },
    { type: "prop", titre: "Ce qu'on lit sur un développement", items: [
      T`Le premier terme non nul donne un équivalent : si $f(x)=a_px^p+\cdots+a_nx^n+o(x^n)$ avec $a_p\neq0$, alors $f(x)\sim a_px^p$.`,
      T`Il donne donc aussi le signe de $f$ près de $0$.`,
      T`La tangente en $0$ a pour équation $y=a_0+a_1x$, si $f$ est définie en $0$.`
    ] },
    { type: "methode", titre: "Développer en un point autre que 0",
      texte: T`On pose $x=a+h$, puis on fait apparaître une expression connue en $0$, souvent en factorisant.`,
      exemple: T`DL à l'ordre $2$ de $x\mapsto\frac1x$ en $2$.`,
      etapes: [
        ["Changer de variable", T`$\frac{1}{2+h}$, avec $h\to0$.`],
        ["Factoriser", T`$\frac{1}{2+h}=\frac12\times\frac{1}{1+\frac h2}$.`],
        ["Développer", T`$\frac12\Big(1-\frac h2+\frac{h^2}{4}+o(h^2)\Big)=\frac12-\frac h4+\frac{h^2}{8}+o(h^2)$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier le petit o", T`$\frac{1}{1-x}=1+x+x^2$ est faux. Sans le $o(x^2)$, l'égalité n'a pas de sens.`],
      ["Garder trop de termes", T`Dans $1+x+x^2+x^3+o(x^2)$, le terme $x^3$ ne sert à rien : il est déjà dans $o(x^2)$.`],
      ["Développer au mauvais endroit", T`$\frac{1}{1-x}=1+x+o(x)$ est vrai quand $x\to0$. Près de $x=3$, ce calcul ne dit rien.`]
    ] }
  ],
  atoi: T`Soit $f:x\mapsto1+x+x^2\sqrt x$ sur $[0\,;\,+\infty[$. Quel est le plus grand ordre auquel $f$ a un DL en $0$ ? Donne ce DL.`
},
/* ================================================================== 11.4 */
{
  id: "taylor-young", num: "11.4", titre: "Taylor-Young et développements usuels", court: "Taylor-Young", duree: 40,
  accroche: T`Une seule formule donne presque tous les développements limités. Il faut ensuite en savoir une petite dizaine par cœur, comme des tables de multiplication : tout le reste s'en déduit.`,
  avant: [["Calculer une dérivée", "derivees"], ["Calculer une primitive", "primitives"]],
  vignette: "usuelsfig",
  blocs: [
    { type: "thm", titre: "Primitiver un développement", colle: "la primitivation d'un développement limité",
      enonce: T`Soit $F$ dérivable sur un intervalle $I$ contenant $0$, de dérivée $f$. Si $f(x)=a_0+a_1x+\cdots+a_nx^n+o(x^n)$, alors $F(x)=F(0)+a_0\,x+\frac{a_1}{2}x^2+\cdots+\frac{a_n}{n+1}x^{n+1}+o(x^{n+1})$.`,
      demo: [
        [T`On retire à $F$ ce que l'on espère. Soit $g(x)=F(x)-F(0)-\sum_{k=0}^{n}\frac{a_k}{k+1}x^{k+1}$. Que vaut $g'$ ?`, T`$g'(x)=f(x)-\sum_{k=0}^{n}a_kx^k=o(x^n)$, et $g(0)=0$.`, T`Soit $g(x)=F(x)-F(0)-\sum_{k=0}^{n}\frac{a_k}{k+1}x^{k+1}$. Alors $g(0)=0$ et $g'(x)=f(x)-\sum_{k=0}^{n}a_kx^k=o(x^n)$.`],
        [T`Soit $\varepsilon>0$. Comment majorer $|g(x)|$ à partir de $|g'|$ ?`, T`Il existe $\eta>0$ tel que $|g'(t)|\leqslant\varepsilon|t|^n$ si $|t|\leqslant\eta$. Pour $|x|\leqslant\eta$, entre $0$ et $x$ on a $|g'|\leqslant\varepsilon|x|^n$. L'inégalité des accroissements finis donne $|g(x)|\leqslant\varepsilon|x|^{n+1}$ : $g(x)=o(x^{n+1})$.`, T`Soit $\varepsilon>0$. Il existe $\eta>0$ tel que $|g'(t)|\leqslant\varepsilon|t|^n$ si $|t|\leqslant\eta$. Pour $|x|\leqslant\eta$, on a $|g'|\leqslant\varepsilon|x|^n$ entre $0$ et $x$. D'après l'inégalité des accroissements finis, $|g(x)|=|g(x)-g(0)|\leqslant\varepsilon|x|^{n+1}$. Donc $g(x)=o(x^{n+1})$.`]
      ] },
    { type: "thm", titre: "Formule de Taylor-Young", colle: "la formule de Taylor-Young",
      enonce: T`Soit $f$ de classe $C^n$ sur un intervalle $I$ et $a\in I$. Alors $f(a+h)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k+o(h^n)$ quand $h\to0$.`,
      note: T`Une fonction de classe $C^\infty$ a donc un DL à tout ordre, en tout point.`,
      demo: [
        [T`On raisonne par récurrence sur $n$. Que dit la formule pour $n=0$ ?`, T`$f(a+h)=f(a)+o(1)$ : c'est la continuité de $f$ en $a$.`, T`Par récurrence sur $n$. Pour $n=0$, la formule $f(a+h)=f(a)+o(1)$ dit que $f$ est continue en $a$.`],
        [T`Soit $f$ de classe $C^{n+1}$. À quelle fonction appliquer l'hypothèse de récurrence ?`, T`À $f'$, qui est de classe $C^n$ : $f'(a+h)=\sum_{k=0}^{n}\frac{f^{(k+1)}(a)}{k!}h^k+o(h^n)$.`, T`Si $f$ est de classe $C^{n+1}$, $f'$ est de classe $C^n$. Par hypothèse de récurrence, $f'(a+h)=\sum_{k=0}^{n}\frac{f^{(k+1)}(a)}{k!}h^k+o(h^n)$.`],
        [T`Comment revenir à $f$ ?`, T`On primitive : $f(a+h)=f(a)+\sum_{k=0}^{n}\frac{f^{(k+1)}(a)}{(k+1)\,k!}h^{k+1}+o(h^{n+1})$, et $(k+1)\,k!=(k+1)!$. C'est la formule au rang $n+1$.`]
      ] },
    { type: "def", titre: "À savoir par cœur, en 0", figure: "usuelsfig",
      texte: T`Chaque développement existe à tout ordre. En voici les premiers termes :`,
      formule: [T`e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+o(x^3)`, T`\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}+o(x^5)`, T`\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}+o(x^6)`, T`\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}+o(x^3)`, T`\arctan x=x-\frac{x^3}{3}+\frac{x^5}{5}+o(x^6)`, T`(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+o(x^2)`],
      suite: T`Pour $\mathrm{ch}$ et $\mathrm{sh}$, ce sont ceux de $\cos$ et de $\sin$ avec des signes $+$ partout. Dans $(1+x)^\alpha$, le coefficient de $x^k$ est $\frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!}$. On retient aussi $\tan x=x+\frac{x^3}{3}+o(x^3)$.` },
    { type: "thm", titre: "D'où viennent-ils ?", colle: T`les développements limités de $\ln(1+x)$ et de $\arctan x$`,
      enonce: T`Pour tout $n\geqslant1$, en $0$ : $\ln(1+x)=\sum_{k=1}^{n}\frac{(-1)^{k-1}}{k}x^k+o(x^n)$. Pour tout $n\in\mathbb{N}$ : $\arctan x=\sum_{k=0}^{n}\frac{(-1)^k}{2k+1}x^{2k+1}+o(x^{2n+2})$.`,
      demo: [
        [T`Quelle est la dérivée de $x\mapsto\ln(1+x)$ ? Connais-tu son DL ?`, T`$\frac{1}{1+x}=\sum_{k=0}^{n-1}(-1)^kx^k+o(x^{n-1})$. On primitive, avec $\ln1=0$ : $\ln(1+x)=\sum_{k=0}^{n-1}\frac{(-1)^k}{k+1}x^{k+1}+o(x^n)$, et on décale l'indice.`, T`La dérivée de $x\mapsto\ln(1+x)$ est $\frac{1}{1+x}=\sum_{k=0}^{n-1}(-1)^kx^k+o(x^{n-1})$. On primitive, avec $\ln1=0$ : $\ln(1+x)=\sum_{k=0}^{n-1}\frac{(-1)^k}{k+1}x^{k+1}+o(x^n)$, et on décale l'indice.`],
        [T`Même question pour $\arctan$. Pourquoi peut-on écrire $o(x^{2n+2})$ ?`, T`$\frac{1}{1+x^2}=\sum_{k=0}^{n}(-1)^kx^{2k}+o(x^{2n+1})$, car cette fonction est paire : le coefficient de $x^{2n+1}$ est nul. On primitive, avec $\arctan0=0$.`, T`La dérivée de $\arctan$ est $\frac{1}{1+x^2}=\sum_{k=0}^{n}(-1)^kx^{2k}+o(x^{2n+1})$ : cette fonction est paire, donc le coefficient de $x^{2n+1}$ est nul. On primitive, avec $\arctan0=0$.`]
      ] },
    { type: "prop", titre: "Les autres", items: [
      T`$\exp$, $\cos$, $\sin$ et $(1+x)^\alpha$ : formule de Taylor-Young, car leurs dérivées successives en $0$ sont connues.`,
      T`$\mathrm{ch}\,x=\frac{e^x+e^{-x}}{2}$ et $\mathrm{sh}\,x=\frac{e^x-e^{-x}}{2}$ : on garde les puissances paires, ou impaires, de $e^x$.`,
      T`$\sqrt{1+x}=1+\frac x2-\frac{x^2}{8}+o(x^2)$ et $\frac{1}{\sqrt{1+x}}=1-\frac x2+\frac38x^2+o(x^2)$ : cas $\alpha=\frac12$ et $\alpha=-\frac12$.`
    ] },
    { type: "methode", titre: "Lire une dérivée d'ordre élevé",
      texte: T`La formule de Taylor-Young marche dans les deux sens. Si $f$ est de classe $C^\infty$ et si $a_n$ est le coefficient de $x^n$ dans son DL, alors $f^{(n)}(0)=n!\,a_n$.`,
      exemple: T`$f:x\mapsto\frac{1}{1+x^2}$. Que vaut $f^{(10)}(0)$ ?`,
      etapes: [
        ["Développer", T`$f(x)=1-x^2+x^4-x^6+x^8-x^{10}+o(x^{10})$.`],
        ["Lire", T`Le coefficient de $x^{10}$ est $-1$. Par unicité, $\frac{f^{(10)}(0)}{10!}=-1$.`],
        ["Conclure", T`$f^{(10)}(0)=-10!=-3\,628\,800$, sans calculer une seule dérivée.`]
      ] },
    { type: "pieges", items: [
      ["Mélanger les dénominateurs", T`Des factorielles pour $\exp$, $\cos$ et $\sin$, mais des entiers simples pour $\ln(1+x)$ et $\arctan$.`],
      ["Oublier la constante en primitivant", T`$F(x)=F(0)+\cdots$ : pour $\arccos$, la constante est $\frac\pi2$.`],
      ["Dériver un DL sans précaution", T`Primitiver est toujours permis. Dériver ne l'est que si l'on sait déjà que $f'$ a un DL, par exemple si $f$ est de classe $C^\infty$.`]
    ] }
  ],
  atoi: T`Soit $F$ la primitive de $x\mapsto e^{-x^2}$ qui s'annule en $0$. Donne son DL à l'ordre $5$ en $0$. Que vaut $F^{(5)}(0)$ ?`
},
/* ================================================================== 11.5 */
{
  id: "operations-dl", num: "11.5", titre: "Calculer avec les développements limités", court: "Opérations sur les DL", duree: 40,
  accroche: T`On calcule avec les développements limités comme avec des polynômes, en jetant à chaque étape tout ce qui dépasse l'ordre voulu. Le vrai talent est de savoir d'avance jusqu'où développer.`,
  avant: [["Développer et réduire", "developper"], ["Fonction exponentielle", "exponentielle"]],
  vignette: "produitdl",
  blocs: [
    { type: "def", titre: "Tronquer un produit", figure: "produitdl",
      texte: T`Soit $f(x)=A(x)+o(x^n)$ et $g(x)=B(x)+o(x^n)$, où $A$ et $B$ sont des polynômes de degré au plus $n$. On calcule $AB$ en ne gardant que les termes de degré au plus $n$. Par exemple, à l'ordre $2$ :`,
      formule: T`(1+x+\frac{x^2}{2})(1-x)=1-\frac{x^2}{2}+o(x^2)`,
      suite: T`Les termes en $x^3$ ne servent à rien : ils sont déjà dans le $o(x^2)$. Autant ne pas les écrire.` },
    { type: "thm", titre: "Somme et produit", colle: "le développement limité d'un produit",
      enonce: T`Si $f(x)=A(x)+o(x^n)$ et $g(x)=B(x)+o(x^n)$, alors $\lambda f(x)+\mu g(x)=\lambda A(x)+\mu B(x)+o(x^n)$, et $f(x)g(x)=C(x)+o(x^n)$, où $C$ est formé des termes de degré au plus $n$ de $AB$.`,
      demo: [
        [T`Pour la somme, quelle règle sur les $o$ suffit ?`, T`$\lambda\,o(x^n)+\mu\,o(x^n)=o(x^n)$.`, T`Pour la somme, on utilise $\lambda\,o(x^n)+\mu\,o(x^n)=o(x^n)$.`],
        [T`Développe $\big(A+o(x^n)\big)\big(B+o(x^n)\big)$. Quels morceaux sont négligeables devant $x^n$ ?`, T`$A$ et $B$ sont bornées près de $0$, donc $A\,o(x^n)$, $B\,o(x^n)$ et $o(x^n)\,o(x^n)$ sont des $o(x^n)$ : $fg=AB+o(x^n)$.`, T`$fg=AB+A\,o(x^n)+B\,o(x^n)+o(x^n)\,o(x^n)$. Comme $A$ et $B$ sont bornées près de $0$, les trois derniers termes sont des $o(x^n)$ : $fg=AB+o(x^n)$.`],
        [T`Et les termes de $AB$ de degré supérieur à $n$ ?`, T`Chacun est un multiple de $x^{n+1}$, donc un $o(x^n)$ : il reste $C$.`]
      ] },
    { type: "methode", titre: "Composer",
      texte: T`Pour $g(u(x))$ avec $u(x)\to0$ : on développe $u$, on calcule ses puissances en tronquant, puis on remplace dans le DL de $g$.`,
      exemple: T`DL à l'ordre $3$ de $e^{\sin x}$ en $0$.`,
      etapes: [
        [T`Développer $u$`, T`$u=\sin x=x-\frac{x^3}{6}+o(x^3)$, qui tend bien vers $0$.`],
        ["Ses puissances", T`$u^2=x^2+o(x^3)$ et $u^3=x^3+o(x^3)$. De plus, $o(u^3)=o(x^3)$, car $u\sim x$.`],
        ["Remplacer", T`$e^u=1+u+\frac{u^2}{2}+\frac{u^3}{6}+o(u^3)=1+x-\frac{x^3}{6}+\frac{x^2}{2}+\frac{x^3}{6}+o(x^3)$.`],
        ["Conclure", T`$e^{\sin x}=1+x+\frac{x^2}{2}+o(x^3)$.`]
      ] },
    { type: "thm", titre: "Le développement de la tangente", colle: T`le développement limité de $\tan$ à l'ordre $3$, par quotient`,
      enonce: T`En $0$ : $\tan x=x+\frac{x^3}{3}+o(x^3)$.`,
      demo: [
        [T`$\tan x=\sin x\times\frac{1}{\cos x}$. Comment développer $\frac{1}{\cos x}$ ?`, T`$\frac{1}{\cos x}=\frac{1}{1-u}$ avec $u=1-\cos x=\frac{x^2}{2}+o(x^3)$, qui tend vers $0$. Donc $\frac{1}{\cos x}=1+u+o(u)=1+\frac{x^2}{2}+o(x^2)$.`, T`On pose $u=1-\cos x=\frac{x^2}{2}+o(x^3)$, qui tend vers $0$. $\frac{1}{\cos x}=\frac{1}{1-u}=1+u+o(u)=1+\frac{x^2}{2}+o(x^2)$.`],
        [T`L'ordre $2$ suffit-il pour obtenir $\tan$ à l'ordre $3$ ?`, T`Oui, car $\sin x=x\Big(1-\frac{x^2}{6}+o(x^2)\Big)$ : le facteur $x$ fait gagner un ordre.`, T`On écrit $\sin x=x\Big(1-\frac{x^2}{6}+o(x^2)\Big)$ : le facteur $x$ fait gagner un ordre.`],
        [T`Fais le produit.`, T`$\tan x=x\Big(1-\frac{x^2}{6}+\frac{x^2}{2}+o(x^2)\Big)=x+\frac{x^3}{3}+o(x^3)$.`]
      ] },
    { type: "methode", titre: "Quotient : prévoir l'ordre",
      texte: T`On met en facteur le terme dominant du dénominateur, pour obtenir $\frac{1}{1+u}$ avec $u\to0$. Diviser par $x^p$ fait perdre $p$ ordres : on développe d'autant plus loin au départ.`,
      exemple: T`DL à l'ordre $2$ de $\frac{x}{e^x-1}$ en $0$.`,
      etapes: [
        ["Prévoir", T`$e^x-1\sim x$ : on perdra un ordre. On développe $e^x-1$ à l'ordre $3$.`],
        ["Factoriser", T`$e^x-1=x\Big(1+\frac x2+\frac{x^2}{6}+o(x^2)\Big)$, donc $\frac{x}{e^x-1}=\frac{1}{1+u}$ avec $u=\frac x2+\frac{x^2}{6}+o(x^2)$.`],
        ["Développer", T`$1-u+u^2+o(x^2)=1-\frac x2-\frac{x^2}{6}+\frac{x^2}{4}+o(x^2)=1-\frac x2+\frac{x^2}{12}+o(x^2)$.`]
      ] },
    { type: "prop", titre: "Gagner ou perdre des ordres", items: [
      T`$x^p\big(A(x)+o(x^n)\big)=x^pA(x)+o(x^{n+p})$ : un facteur $x^p$ fait gagner $p$ ordres.`,
      T`$\frac{A(x)+o(x^n)}{x^p}=\frac{A(x)}{x^p}+o(x^{n-p})$ : une division par $x^p$ en fait perdre $p$.`,
      T`Une fonction paire ou impaire fait souvent gagner un ordre : $\cos x=1-\frac{x^2}{2}+o(x^3)$.`
    ] },
    { type: "pieges", items: [
      [T`Composer quand $u$ ne tend pas vers $0$`, T`$e^{\cos x}$ : $\cos x\to1$. On écrit $e^{\cos x}=e\times e^{\cos x-1}$, et $\cos x-1\to0$.`],
      ["Développer trop court avant de diviser", T`$\frac{x-\sin x}{x^3}$ : avec $\sin x=x+o(x)$, on trouve $\frac{o(x)}{x^3}$, qui ne dit rien.`],
      ["Mélanger les ordres", T`$\big(1+x+o(x)\big)\big(1+x+x^2+x^3+o(x^3)\big)$ n'est connu qu'à l'ordre $1$ : le plus mauvais des deux l'emporte.`]
    ] }
  ],
  atoi: T`Donne le DL à l'ordre $4$ de $\ln(\cos x)$ en $0$. Pose $u=\cos x-1$ : jusqu'à quelle puissance de $u$ faut-il aller ?`
},
/* ================================================================== 11.6 */
{
  id: "applications-dl", num: "11.6", titre: "Limites, tangentes, asymptotes", court: "Applications des DL", duree: 40,
  accroche: T`La courbe passe-t-elle au-dessus de sa tangente ? Un point critique est-il un maximum ? Quelle droite la courbe suit-elle à l'infini, et de quel côté ? Une seule réponse à toutes ces questions : regarder le premier terme qui reste.`,
  avant: [["Nombre dérivé", "nombre-derive"], ["Dérivée et variations", "variations-derivee"]],
  vignette: "tangentedl",
  blocs: [
    { type: "def", titre: "Position par rapport à la tangente", figure: "tangentedl",
      texte: T`Soit $f$ dérivable en $a$, avec un DL dont $a_ph^p$ est le premier terme non nul après l'ordre $1$ :`,
      formule: T`f(a+h)=f(a)+f'(a)h+a_ph^p+o(h^p)`,
      suite: T`L'écart entre la courbe et sa tangente équivaut à $a_ph^p$ : il a le même signe. Si $p$ est pair, la courbe reste d'un seul côté, au-dessus si $a_p>0$. Si $p$ est impair, elle <strong>traverse</strong> sa tangente : $a$ est un point d'inflexion.` },
    { type: "thm", titre: "Extremum et dérivée seconde", colle: T`les conditions d'ordre $2$ pour un extremum local`,
      enonce: T`Soit $f$ de classe $C^2$ sur un intervalle ouvert $I$ et $a\in I$.`,
      liste: [T`Si $f$ a un minimum local en $a$, alors $f'(a)=0$ et $f''(a)\geqslant0$.`, T`Si $f'(a)=0$ et $f''(a)>0$, alors $f$ a un minimum local en $a$.`],
      note: T`Pour un maximum, on change le sens des inégalités sur $f''(a)$. Si $f'(a)=f''(a)=0$, on ne peut pas conclure : il faut aller plus loin.`,
      demo: [
        [T`Si $f$ a un minimum local en $a$, pourquoi $f'(a)=0$ ? Que devient la formule de Taylor-Young à l'ordre $2$ ?`, T`$a$ est à l'intérieur de $I$ : $f'(a)=0$ (fiche 6.6). Donc $f(a+h)-f(a)=\frac{f''(a)}{2}h^2+o(h^2)$.`, T`Si $f$ a un extremum local en $a$, point intérieur à $I$, alors $f'(a)=0$. La formule de Taylor-Young donne $f(a+h)-f(a)=\frac{f''(a)}{2}h^2+o(h^2)$.`],
        [T`Divise par $h^2$. Que dire de la limite ?`, T`$\frac{f(a+h)-f(a)}{h^2}\geqslant0$ près de $0$, et ce quotient tend vers $\frac{f''(a)}{2}$ : $f''(a)\geqslant0$.`, T`Si c'est un minimum, $\frac{f(a+h)-f(a)}{h^2}\geqslant0$ pour $h\neq0$ proche de $0$, et ce quotient tend vers $\frac{f''(a)}{2}$ : donc $f''(a)\geqslant0$.`],
        [T`Réciproquement, si $f'(a)=0$ et $f''(a)>0$ ?`, T`$f(a+h)-f(a)\sim\frac{f''(a)}{2}h^2>0$ : près de $a$, $f(a+h)\geqslant f(a)$.`, T`Réciproquement, si $f'(a)=0$ et $f''(a)>0$, alors $f(a+h)-f(a)\sim\frac{f''(a)}{2}h^2$, donc $f(a+h)-f(a)>0$ pour $h\neq0$ proche de $0$ : c'est un minimum local.`]
      ] },
    { type: "methode", titre: "Lever une indétermination",
      texte: T`On développe jusqu'à ce qu'il reste un terme non nul, en haut et en bas. On commence par le dénominateur : son équivalent dit jusqu'où aller en haut.`,
      exemple: T`Limite en $0$ de $\frac{\sin x-x\cos x}{x^2\ln(1+x)}$.`,
      etapes: [
        ["Le dénominateur", T`$x^2\ln(1+x)\sim x^3$ : on développe le numérateur à l'ordre $3$.`],
        ["Le numérateur", T`$x-\frac{x^3}{6}-x\Big(1-\frac{x^2}{2}\Big)+o(x^3)=\frac{x^3}{3}+o(x^3)$.`],
        ["Conclure", T`Le quotient équivaut à $\frac{x^3}{3x^3}$ : la limite est $\frac13$.`]
      ] },
    { type: "prop", titre: "Droite asymptote", items: [
      T`Si $f(x)=ax+b+o(1)$ en $+\infty$, la droite d'équation $y=ax+b$ est <strong>asymptote</strong> à la courbe.`,
      T`Si $f(x)=ax+b+\frac cx+o\Big(\frac1x\Big)$ avec $c\neq0$, la courbe est au-dessus de la droite près de $+\infty$ si $c>0$, en dessous si $c<0$.`,
      T`Pour l'obtenir, on pose $h=\frac1x\to0$ et on développe.`
    ] },
    { type: "methode", titre: "Trouver une asymptote",
      texte: T`On met $x$ en facteur, puis on développe en $h=\frac1x$ jusqu'à l'ordre $2$ : après multiplication par $x$, il reste les termes en $x$, en $1$ et en $\frac1x$.`,
      exemple: T`$f(x)=\sqrt{x^2+x+1}$ en $+\infty$.`,
      etapes: [
        ["Factoriser", T`Pour $x>0$, $f(x)=x\sqrt{1+h+h^2}$ avec $h=\frac1x$.`],
        ["Développer", T`Avec $u=h+h^2$ : $1+\frac u2-\frac{u^2}{8}+o(h^2)=1+\frac h2+\frac38h^2+o(h^2)$.`],
        ["Conclure", T`$f(x)=x+\frac12+\frac{3}{8x}+o\Big(\frac1x\Big)$ : la droite $y=x+\frac12$ est asymptote, et la courbe est au-dessus.`]
      ] },
    { type: "pieges", items: [
      ["Croire qu'un point critique est un extremum", T`$x\mapsto x^3$ a une dérivée nulle en $0$ et n'y a pas d'extremum.`],
      [T`Conclure quand $f''(a)=0$`, T`$x^4$ a un minimum en $0$, $-x^4$ un maximum, $x^3$ ni l'un ni l'autre : la dérivée seconde est nulle dans les trois cas.`],
      ["S'arrêter à un petit o", T`Si le numérateur se réduit à $o(x^2)$, on n'a rien trouvé : il faut développer plus loin.`]
    ] }
  ],
  atoi: T`Près de $0$, place la courbe de $\exp$ par rapport à la parabole d'équation $y=1+x+\frac{x^2}{2}$. Et par rapport à la courbe de $x\mapsto\frac{1}{1-x}$ ?`
},
/* ================================================================== 11.7 */
{
  id: "suites-comparaison", num: "11.7", titre: "Comparer des suites", court: "Suites équivalentes", duree: 35,
  accroche: T`$n^{100}$ ou $1{,}01^n$ ? La seconde finit toujours par gagner. Les outils des fonctions s'appliquent aux suites, avec un seul point à surveiller : $n$ tend vers $+\infty$, et jamais ailleurs.`,
  avant: [["Limites de suites", "limites-suites"], ["Suites géométriques", "suites-geo"]],
  vignette: "suitescomp",
  blocs: [
    { type: "def", titre: "Suites négligeables, équivalentes", figure: "suitescomp",
      texte: T`Soit $(u_n)$ et $(v_n)$ deux suites, $v_n$ non nul à partir d'un certain rang. On écrit $u_n=o(v_n)$ si $\frac{u_n}{v_n}\to0$, $u_n=O(v_n)$ si $\Big(\frac{u_n}{v_n}\Big)$ est bornée, et $u_n\sim v_n$ si`,
      formule: T`\frac{u_n}{v_n}\to1`,
      suite: T`Les règles sont celles des fonctions : on multiplie, on divise, on élève à une puissance <strong>fixée</strong>, mais on n'additionne pas. Et $u_n\sim v_n$ équivaut à $u_n=v_n+o(v_n)$.` },
    { type: "thm", titre: "Comparaisons de référence", colle: "les comparaisons entre logarithme, puissances, suites géométriques, factorielle et $n^n$",
      enonce: T`Soit $\alpha>0$, $\beta\in\mathbb{R}$ et $q>1$. Quand $n\to+\infty$ : $(\ln n)^\beta=o(n^\alpha)$, $n^\alpha=o(q^n)$, $q^n=o(n!)$ et $n!=o(n^n)$.`,
      demo: [
        [T`D'où viennent les deux premières ?`, T`Des croissances comparées des fonctions, avec $x=n$ et $q^n=e^{n\ln q}$, où $\ln q>0$.`],
        [T`Soit $u_n=\frac{q^n}{n!}$. Que vaut $\frac{u_{n+1}}{u_n}$ ?`, T`$\frac{q}{n+1}$, qui est inférieur à $\frac12$ à partir d'un rang $n_0$. Donc $0\leqslant u_n\leqslant u_{n_0}\Big(\frac12\Big)^{n-n_0}$ pour $n\geqslant n_0$, et $u_n\to0$.`, T`Soit $u_n=\frac{q^n}{n!}$. $\frac{u_{n+1}}{u_n}=\frac{q}{n+1}$, qui est inférieur à $\frac12$ à partir d'un rang $n_0$. Donc $0\leqslant u_n\leqslant u_{n_0}\Big(\frac12\Big)^{n-n_0}$ pour $n\geqslant n_0$, et $u_n\to0$.`],
        [T`Écris $\frac{n!}{n^n}$ comme un produit de $n$ facteurs. Comment le majorer ?`, T`$\frac{n!}{n^n}=\frac1n\times\frac2n\times\cdots\times\frac nn\leqslant\frac1n$, car tous les facteurs sont inférieurs ou égaux à $1$. Donc il tend vers $0$.`]
      ] },
    { type: "prop", titre: "Des fonctions aux suites", items: [
      T`Si $f(x)\sim g(x)$ en $a$ et si $u_n\to a$ avec $u_n\neq a$, alors $f(u_n)\sim g(u_n)$. Ainsi, $\sin\frac1n\sim\frac1n$ et $\ln\Big(1+\frac1n\Big)\sim\frac1n$.`,
      T`De même, on remplace $x$ par $\frac1n$ dans un DL en $0$ : $\cos\frac1n=1-\frac{1}{2n^2}+o\Big(\frac{1}{n^2}\Big)$.`,
      T`Si $u_n\sim v_n$, les deux suites ont le même signe à partir d'un certain rang, et la même limite si l'une en a une.`
    ] },
    { type: "thm", titre: "La somme des inverses", colle: T`l'équivalent de $1+\frac12+\cdots+\frac1n$`,
      enonce: T`Soit $H_n=\sum_{k=1}^{n}\frac1k$. Alors $H_n\sim\ln n$.`,
      demo: [
        [T`Compare $\frac{1}{k+1}$, $\frac1k$ et $\ln(k+1)-\ln k$.`, T`$\ln(k+1)-\ln k=\int_{k}^{k+1}\frac{dt}{t}$, et $\frac{1}{k+1}\leqslant\frac1t\leqslant\frac1k$ sur $[k\,;\,k+1]$. Donc $\frac{1}{k+1}\leqslant\ln(k+1)-\ln k\leqslant\frac1k$.`, T`Pour $k\geqslant1$, $\ln(k+1)-\ln k=\int_{k}^{k+1}\frac{dt}{t}$, et $\frac{1}{k+1}\leqslant\frac1t\leqslant\frac1k$ sur $[k\,;\,k+1]$. Donc $\frac{1}{k+1}\leqslant\ln(k+1)-\ln k\leqslant\frac1k$.`],
        [T`Additionne ces inégalités. Que dire de $H_n$ ?`, T`À droite, pour $k$ de $1$ à $n$ : $\ln(n+1)\leqslant H_n$. À gauche, pour $k$ de $1$ à $n-1$ : $H_n-1\leqslant\ln n$. Donc $\ln n\leqslant\ln(n+1)\leqslant H_n\leqslant1+\ln n$.`, T`On additionne l'inégalité de droite pour $k$ de $1$ à $n$ : $\ln(n+1)\leqslant H_n$. Puis celle de gauche pour $k$ de $1$ à $n-1$ : $H_n-1\leqslant\ln n$. Donc $\ln n\leqslant H_n\leqslant1+\ln n$.`],
        [T`Conclus.`, T`Pour $n\geqslant2$, $1\leqslant\frac{H_n}{\ln n}\leqslant1+\frac{1}{\ln n}$ : le quotient tend vers $1$.`]
      ] },
    { type: "methode", titre: T`Traiter $(1+u_n)^{v_n}$`,
      texte: T`L'exposant varie : on passe par l'exponentielle, puis on développe le logarithme.`,
      exemple: T`Limite de $n\Big(e-\Big(1+\frac1n\Big)^n\Big)$.`,
      etapes: [
        ["Exponentielle", T`$\Big(1+\frac1n\Big)^n=e^{n\ln(1+\frac1n)}$, et $n\ln\Big(1+\frac1n\Big)=1-\frac{1}{2n}+o\Big(\frac1n\Big)$.`],
        ["Développer", T`$e\times e^{-\frac{1}{2n}+o(\frac1n)}=e\Big(1-\frac{1}{2n}+o\Big(\frac1n\Big)\Big)$.`],
        ["Conclure", T`$n\Big(e-\Big(1+\frac1n\Big)^n\Big)=\frac e2+o(1)$ : la limite est $\frac e2$.`]
      ] },
    { type: "pieges", items: [
      ["Confondre quotient et différence", T`$n^2+n\sim n^2$, mais la différence, $n$, tend vers $+\infty$.`],
      ["Élever à la puissance $n$", T`$1+\frac1n\sim1$, mais $\Big(1+\frac1n\Big)^n\to e$, et non $1$ : l'exposant n'est pas fixé.`],
      [T`Croire que $u_{n+1}\sim u_n$`, T`C'est vrai pour $n^2$, faux pour $2^n$ et pour $n!$.`]
    ] }
  ],
  atoi: T`Donne un équivalent simple de $\sqrt{n+1}-\sqrt n$, puis de $\sin\frac1n-\tan\frac1n$.`
},
/* ================================================================== 11.8 */
{
  id: "developpements-asymptotiques", num: "11.8", titre: "Développements asymptotiques", court: "Développements asymptotiques", duree: 45,
  accroche: T`Un équivalent donne le premier terme. Et ensuite ? On retranche ce que l'on connaît, et on cherche un équivalent de ce qui reste. Terme après terme, on obtient des formules d'une précision étonnante pour des quantités que l'on ne sait pas calculer.`,
  avant: [["Fonctions continues, valeurs intermédiaires", "continuite-tvi"], ["Calcul intégral", "integrales"]],
  vignette: "implicite",
  blocs: [
    { type: "def", titre: "Développement asymptotique", figure: "implicite",
      texte: T`C'est une écriture comme somme de termes simples, chacun négligeable devant le précédent, avec un $o$ du dernier. Par exemple :`,
      formule: T`u_n=an+b+\frac cn+o\Big(\frac1n\Big)`,
      suite: T`Sur la figure, $x_n$ est la solution de $\tan x=x$ située entre $n\pi-\frac\pi2$ et $n\pi+\frac\pi2$. On ne sait pas l'écrire avec les fonctions usuelles, mais on peut montrer que $x_n=n\pi+\frac\pi2-\frac{1}{n\pi}+o\Big(\frac1n\Big)$.` },
    { type: "thm", titre: "La constante d'Euler", colle: T`la convergence de la suite $(H_n-\ln n)$`,
      enonce: T`Il existe un réel $\gamma$, appelé constante d'Euler, tel que $\sum_{k=1}^{n}\frac1k=\ln n+\gamma+o(1)$.`,
      note: T`$\gamma\approx0{,}5772$. On ne sait toujours pas si ce nombre est rationnel.`,
      demo: [
        [T`Soit $u_n=H_n-\ln n$. Étudie $u_n-u_{n+1}$.`, T`$u_n-u_{n+1}=\ln(n+1)-\ln n-\frac{1}{n+1}\geqslant0$, d'après l'encadrement de la fiche 11.7 : $(u_n)$ est décroissante.`, T`Soit $u_n=H_n-\ln n$. $u_n-u_{n+1}=\ln(n+1)-\ln n-\frac{1}{n+1}\geqslant0$, car $\frac{1}{n+1}\leqslant\int_{n}^{n+1}\frac{dt}{t}$ : $(u_n)$ est décroissante.`],
        [T`Est-elle minorée ?`, T`Oui : $H_n\geqslant\ln n$, donc $u_n\geqslant0$. Une suite décroissante et minorée converge : on note $\gamma$ sa limite.`, T`On sait que $H_n\geqslant\ln n$ (fiche 11.7), donc $u_n\geqslant0$. Une suite décroissante et minorée converge : on note $\gamma$ sa limite.`]
      ] },
    { type: "thm", titre: "Un équivalent d'intégrale", colle: T`un équivalent de $\int_{0}^{1}x^nf(x)\,dx$, avec $f$ de classe $C^1$`,
      enonce: T`Soit $f$ de classe $C^1$ sur $[0\,;\,1]$ avec $f(1)\neq0$. Alors $\int_{0}^{1}x^nf(x)\,dx\sim\frac{f(1)}{n}$.`,
      demo: [
        [T`Intègre par parties : que primitiver ?`, T`$x^n$ : $\int_{0}^{1}x^nf(x)\,dx=\frac{f(1)}{n+1}-\frac{1}{n+1}\int_{0}^{1}x^{n+1}f'(x)\,dx$.`, T`On intègre par parties, en primitivant $x^n$ : $\int_{0}^{1}x^nf(x)\,dx=\frac{f(1)}{n+1}-\frac{1}{n+1}\int_{0}^{1}x^{n+1}f'(x)\,dx$.`],
        [T`$f'$ est continue sur un segment. Comment majorer la dernière intégrale ?`, T`$|f'|\leqslant M$ sur $[0\,;\,1]$, donc cette intégrale est inférieure à $\frac{M}{n+2}$ en valeur absolue. Le second terme est $O\Big(\frac{1}{n^2}\Big)$.`, T`$f'$ est continue sur un segment : il existe $M$ tel que $|f'|\leqslant M$. La dernière intégrale est donc inférieure à $\frac{M}{n+2}$ en valeur absolue, et le second terme est $O\Big(\frac{1}{n^2}\Big)$.`],
        [T`Conclus.`, T`$\int_{0}^{1}x^nf(x)\,dx=\frac{f(1)}{n+1}+O\Big(\frac{1}{n^2}\Big)\sim\frac{f(1)}{n}$, car $f(1)\neq0$.`]
      ] },
    { type: "thm", mpsi: true, titre: "Formule de Stirling", admis: true,
      enonce: T`$n!\sim\sqrt{2\pi n}\,\Big(\frac ne\Big)^n$, c'est-à-dire $\ln(n!)=n\ln n-n+\frac12\ln n+\frac12\ln(2\pi)+o(1)$.`,
      note: T`La démonstration n'est pas exigible. Pour $n=10$, la formule donne environ $3\,598\,696$ au lieu de $3\,628\,800$ : l'erreur est inférieure à $1\,\%$.` },
    { type: "methode", titre: "Suite définie par une équation",
      texte: T`On encadre d'abord $x_n$ pour en trouver un équivalent. On le reporte ensuite dans l'équation, qui donne le terme suivant, et on recommence.`,
      exemple: T`Pour $n\geqslant1$, $x_n$ est la solution de $x+\ln x=n$ sur $]0\,;\,+\infty[$.`,
      etapes: [
        ["Existence, limite", T`$g:x\mapsto x+\ln x$ est continue, strictement croissante, de limites $\pm\infty$ : $x_n$ existe et est unique. $g(x_n)=n\to+\infty$, donc $x_n\to+\infty$.`],
        ["Premier terme", T`$\ln x_n=o(x_n)$, donc $n=x_n+\ln x_n\sim x_n$ : $x_n\sim n$.`],
        ["Reporter", T`$\ln x_n=\ln n+\ln\frac{x_n}{n}=\ln n+o(1)$, donc $x_n=n-\ln x_n=n-\ln n+o(1)$.`],
        ["Encore une fois", T`$\ln\frac{x_n}{n}=\ln\Big(1-\frac{\ln n}{n}+o\Big(\frac1n\Big)\Big)\sim-\frac{\ln n}{n}$, donc $x_n=n-\ln n+\frac{\ln n}{n}+o\Big(\frac{\ln n}{n}\Big)$.`]
      ] },
    { type: "methode", titre: "Développer une fonction réciproque",
      texte: T`Si l'on sait que la réciproque $g$ de $f$ a un DL, on l'écrit avec des coefficients inconnus et on identifie dans $g(f(x))=x$.`,
      exemple: T`$f:x\mapsto x+x^3$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, impaire. DL de $g=f^{-1}$ à l'ordre $3$ en $0$ ?`,
      etapes: [
        ["Existence", T`$f$ est de classe $C^\infty$ et $f'(x)=1+3x^2$ ne s'annule pas : $g$ est de classe $C^\infty$, et impaire.`],
        ["Coefficients inconnus", T`$g(y)=by+cy^3+o(y^3)$, avec $y=x+x^3$ et $y^3=x^3+o(x^3)$.`],
        ["Identifier", T`$x=g(f(x))=bx+(b+c)x^3+o(x^3)$. Par unicité, $b=1$ et $c=-1$ : $g(y)=y-y^3+o(y^3)$.`]
      ] },
    { type: "pieges", items: [
      ["Reporter un équivalent dans une exponentielle", T`Si $x_n\sim\ln n$, on ne peut pas dire que $e^{x_n}\sim n$. Il faut $x_n=\ln n+o(1)$.`],
      ["Mal ranger les termes", T`$\frac{\ln n}{n}$ vient avant $\frac1n$ : c'est lui le plus grand.`],
      ["Oublier d'où l'on part", T`Sans une première information sur $x_n$, un encadrement ou une limite, on ne peut rien reporter.`]
    ] }
  ],
  atoi: T`Soit $H_n=\sum_{k=1}^{n}\frac1k$. Trouve la limite de $\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}$ en utilisant $H_{2n}$ et $H_n$.`
}
];
