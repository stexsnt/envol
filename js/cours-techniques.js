"use strict";
/* Fiches de cours du chapitre 4 : dérivées, primitives, équations différentielles. Format décrit en tête de cours-suites.js.
   Chapitre de techniques : les théorèmes sur la dérivation sont admis ici, ils seront démontrés au chapitre 6. */
const COURS_TECHNIQUES = [
/* ================================================================== 4.1 */
{
  id: "etude-fonction", num: "4.1", titre: "Étudier une fonction", court: "Étude de fonction", duree: 35,
  accroche: T`Dériver, dresser un tableau, conclure : tu sais déjà faire. En prépa, on réduit d'abord le domaine d'étude, et on se sert des variations pour démontrer des inégalités.`,
  avant: [["Calculer une dérivée", "derivees"], ["Dériver une fonction composée", "derivee-composee"], ["Signe de la dérivée, variations", "variations-derivee"]],
  vignette: "etude",
  blocs: [
    { type: "def", titre: "Réduire le domaine d'étude", figure: "transformations",
      texte: T`Soit $f$ définie sur une partie $D$ de $\mathbb{R}$. Si $D$ est symétrique par rapport à $0$, $f$ est <strong>paire</strong> quand $f(-x)=f(x)$ pour tout $x\in D$, <strong>impaire</strong> quand $f(-x)=-f(x)$. $f$ est <strong>$T$-périodique</strong> quand, pour tout $x\in D$, $x+T\in D$, $x-T\in D$ et $f(x+T)=f(x)$.`,
      suite: T`Paire ou impaire : on étudie $f$ sur $D\cap[0\,;\,+\infty[$, puis on complète par une symétrie, par rapport à l'axe des ordonnées ou à l'origine. $T$-périodique : une période suffit.` },
    { type: "prop", titre: "Dériver", items: [
      T`$(uv)'=u'v+uv'$, $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$ et $(g\circ u)'=u'\times(g'\circ u)$.`,
      T`En particulier : $(u^n)'=nu'u^{n-1}$, $(\sqrt u)'=\frac{u'}{2\sqrt u}$, $(e^u)'=u'e^u$ et $(\ln u)'=\frac{u'}{u}$.`,
      T`$f$ est de classe $\mathcal{C}^1$ si elle est dérivable et si $f'$ est continue. On note $f^{(n)}$ la dérivée $n$-ième. Par exemple, la dérivée $n$-ième de $x\mapsto e^{ax}$ est $x\mapsto a^ne^{ax}$, celle de $\cos$ est $x\mapsto\cos\left(x+\frac{n\pi}{2}\right)$.`
    ] },
    { type: "thm", titre: "Dérivée et variations", admis: true,
      enonce: T`Soit $f$ une fonction dérivable sur un <strong>intervalle</strong> $I$. $f$ est constante si et seulement si $f'=0$ ; $f$ est croissante si et seulement si $f'\geqslant0$. Si $f'\geqslant0$ et si $f'$ ne s'annule qu'en un nombre fini de points, $f$ est strictement croissante.`,
      note: T`On l'admet jusqu'au chapitre 6. Le mot « intervalle » est essentiel : regarde le premier piège.` },
    { type: "thm", titre: "Deux inégalités à connaître", colle: T`les inégalités $e^x\geqslant1+x$ et $\ln(1+x)\leqslant x$`,
      enonce: T`Pour tout $x\in\mathbb{R}$, $e^x\geqslant1+x$. Pour tout $x>-1$, $\ln(1+x)\leqslant x$.`,
      demo: [
        [T`Comment transformer une inégalité en étude de fonction ?`, T`On étudie la différence $g(x)=e^x-1-x$. $g'(x)=e^x-1$ est du signe de $x$ : $g$ décroît sur $]-\infty\,;\,0]$, puis croît sur $[0\,;\,+\infty[$.`, T`Soit $g:x\mapsto e^x-1-x$, dérivable sur $\mathbb{R}$. $g'(x)=e^x-1$ est du signe de $x$ : $g$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$.`],
        [T`Que vaut le minimum ?`, T`$g(0)=0$. Donc $g(x)\geqslant0$ pour tout $x$.`, T`Son minimum est $g(0)=0$. Donc $g(x)\geqslant0$, c'est-à-dire $e^x\geqslant1+x$, pour tout $x\in\mathbb{R}$.`],
        [T`Faut-il refaire une étude pour le logarithme ?`, T`Non. Si $x>-1$, $1+x>0$ et $\ln$ est croissante : de $1+x\leqslant e^x$, on tire $\ln(1+x)\leqslant x$.`]
      ] },
    { type: "methode", titre: "Mener une étude complète",
      texte: T`Domaine, symétries, dérivée factorisée, limites, puis lecture du tableau. Une dérivée ne sert que si on connaît son signe : factorise-la.`,
      exemple: T`Étudier $f:x\mapsto\frac{x}{1+x^2}$ et en déduire un encadrement de $f$.`,
      etapes: [
        ["Réduire", T`$f$ est définie sur $\mathbb{R}$ et impaire : on l'étudie sur $[0\,;\,+\infty[$.`],
        ["Dériver", T`$f'(x)=\frac{1+x^2-2x^2}{(1+x^2)^2}=\frac{(1-x)(1+x)}{(1+x^2)^2}$, du signe de $1-x$ sur $[0\,;\,+\infty[$.`],
        ["Dresser le tableau", T`$f$ croît sur $[0\,;\,1]$ de $0$ à $\frac12$, puis décroît sur $[1\,;\,+\infty[$ et tend vers $0$.`],
        ["Conclure", T`Par imparité, $-\frac12\leqslant f(x)\leqslant\frac12$ pour tout $x\in\mathbb{R}$, avec égalité en $-1$ et en $1$.`]
      ] },
    { type: "pieges", items: [
      ["Conclure hors d'un intervalle", T`$x\mapsto\frac1x$ a une dérivée négative sur $\mathbb{R}^*$ et n'y est pas décroissante : $f(-1)<f(1)$. Elle décroît sur chacun des deux intervalles.`],
      ["Oublier le facteur $u'$", T`La dérivée de $\cos(3x)$ est $-3\sin(3x)$. Demande-toi toujours : quelle est la fonction à l'intérieur ?`],
      ["Affirmer que $f$ n'est ni paire ni impaire sans preuve", T`Un exemple suffit, mais il en faut un : calcule $f(1)$ et $f(-1)$.`]
    ] }
  ],
  atoi: T`Montre que $e^x\geqslant ex$ pour tout réel $x$, avec égalité seulement en $1$. Lequel des nombres $e^\pi$ et $\pi^e$ est le plus grand ? Choisis bien $x$.`
},
/* ================================================================== 4.2 */
{
  id: "puissances-reelles", num: "4.2", titre: "Logarithmes, exponentielles, puissances", titreSimple: "Logarithmes et puissances", court: "Puissances", duree: 35,
  accroche: T`Que veut dire $2^{\sqrt2}$ ? On ne peut pas multiplier $2$ par lui-même $\sqrt2$ fois. L'exponentielle donne un sens à toutes les puissances, et une méthode unique pour les étudier.`,
  avant: [["Fonction logarithme népérien", "logarithme"], ["Fonction exponentielle", "exponentielle"]],
  vignette: "puissance",
  blocs: [
    { type: "def", titre: "Puissance d'exposant réel", figure: "puissance",
      texte: T`Soit $x>0$ et $\alpha\in\mathbb{R}$. On pose :`,
      formule: T`x^\alpha=e^{\alpha\ln x}`,
      suite: T`Pour $\alpha$ entier, on retrouve la puissance habituelle. Si $\alpha>0$, on prolonge en $0$ par $0^\alpha=0$. Pour $x<0$, seuls les exposants <strong>entiers</strong> ont un sens.` },
    { type: "prop", titre: "Règles de calcul", items: [
      T`Pour $x>0$ et $y>0$ : $x^{\alpha+\beta}=x^\alpha x^\beta$, $(x^\alpha)^\beta=x^{\alpha\beta}$, $(xy)^\alpha=x^\alpha y^\alpha$ et $\ln(x^\alpha)=\alpha\ln x$.`,
      T`<strong>Logarithme de base $a$</strong>, pour $a>0$ et $a\neq1$ : $\log_a(x)=\frac{\ln x}{\ln a}$. C'est l'exposant qu'il faut donner à $a$ pour obtenir $x$. $\log_{10}$ compte les chiffres, $\log_2$ compte les divisions par $2$.`
    ] },
    { type: "thm", titre: "Dérivée d'une puissance", colle: T`la dérivée de $x\mapsto x^\alpha$ et les variations de cette fonction`,
      enonce: T`Soit $\alpha\in\mathbb{R}$. La fonction $x\mapsto x^\alpha$ est dérivable sur $]0\,;\,+\infty[$, de dérivée $x\mapsto\alpha x^{\alpha-1}$. Elle est strictement croissante si $\alpha>0$, strictement décroissante si $\alpha<0$.`,
      demo: [
        [T`Quelle est la forme à dériver ?`, T`$x^\alpha=e^{u(x)}$ avec $u(x)=\alpha\ln x$. La dérivée est $\frac\alpha x\,e^{\alpha\ln x}=\alpha\,\frac{x^\alpha}{x}=\alpha x^{\alpha-1}$.`, T`Pour $x>0$, $x^\alpha=e^{\alpha\ln x}$. Par composition, cette fonction est dérivable, de dérivée $\frac\alpha x\,e^{\alpha\ln x}=\alpha x^{\alpha-1}$.`],
        [T`Quel est le signe de cette dérivée ?`, T`$x^{\alpha-1}$ est une exponentielle, donc strictement positive : la dérivée est du signe de $\alpha$.`]
      ] },
    { type: "thm", titre: "Croissances comparées", colle: T`les croissances comparées de $\ln x$, $x^\alpha$ et $e^x$`,
      enonce: T`Soit $\alpha>0$ et $\beta>0$. Quand $x\to+\infty$, $\frac{(\ln x)^\beta}{x^\alpha}\to0$ et $\frac{x^\alpha}{e^{\beta x}}\to0$. Quand $x\to0$ avec $x>0$, $x^\alpha|\ln x|^\beta\to0$.`,
      demo: [
        [T`On commence par $\frac{\ln x}{x^\gamma}$, avec $\gamma>0$. Quelle inégalité connaît-on sur $\ln$ ?`, T`$\ln t\leqslant t$ pour $t>0$. Avec $t=x^{\frac\gamma2}$, on obtient $\frac\gamma2\ln x\leqslant x^{\frac\gamma2}$. Donc, pour $x\geqslant1$, $0\leqslant\frac{\ln x}{x^\gamma}\leqslant\frac2\gamma x^{-\frac\gamma2}$, qui tend vers $0$.`, T`Soit $\gamma>0$ et $x\geqslant1$. Comme $\ln t\leqslant t$ pour tout $t>0$, on a, avec $t=x^{\frac\gamma2}$, $\frac\gamma2\ln x\leqslant x^{\frac\gamma2}$. Donc $0\leqslant\frac{\ln x}{x^\gamma}\leqslant\frac2\gamma x^{-\frac\gamma2}$ : ce quotient tend vers $0$ en $+\infty$.`],
        [T`Comment faire apparaître $\alpha$ et $\beta$ ?`, T`$\frac{(\ln x)^\beta}{x^\alpha}=\left(\frac{\ln x}{x^{\frac\alpha\beta}}\right)^\beta$ : on prend $\gamma=\frac\alpha\beta$.`, T`Avec $\gamma=\frac\alpha\beta$, $\frac{(\ln x)^\beta}{x^\alpha}=\left(\frac{\ln x}{x^\gamma}\right)^\beta\to0$.`],
        [T`Et les deux autres limites ?`, T`On change de variable. Avec $X=e^x$, $\frac{x^\alpha}{e^{\beta x}}=\frac{(\ln X)^\alpha}{X^\beta}$. Avec $X=\frac1x$, $x^\alpha|\ln x|^\beta=\frac{(\ln X)^\beta}{X^\alpha}$ pour $x<1$. Dans les deux cas, $X\to+\infty$.`]
      ] },
    { type: "methode", titre: T`Étudier $u(x)^{v(x)}$`,
      texte: T`Quand la base <strong>et</strong> l'exposant dépendent de $x$, on revient toujours à l'exponentielle.`,
      exemple: T`Étudier $f:x\mapsto x^x$ sur $]0\,;\,+\infty[$.`,
      etapes: [
        ["Écrire avec une exponentielle", T`$f(x)=e^{x\ln x}$.`],
        ["Dériver", T`$f'(x)=(\ln x+1)\,x^x$, du signe de $\ln x+1$.`],
        ["Lire les variations", T`$f$ décroît sur $\left]0\,;\,\frac1e\right]$ puis croît : son minimum est $e^{-\frac1e}\approx0{,}69$.`],
        ["Limite en $0$", T`$x\ln x\to0$ par croissances comparées, donc $x^x\to1$.`]
      ] },
    { type: "pieges", items: [
      [T`Dériver $x^x$ comme une puissance`, T`$x\cdot x^{x-1}$ est faux : la règle $\alpha x^{\alpha-1}$ demande un exposant constant.`],
      ["Lire un « $1$ puissance l'infini »", T`$\left(1+\frac1n\right)^n$ ne tend pas vers $1$ mais vers $e$. Passe par $e^{n\ln\left(1+\frac1n\right)}$.`],
      [T`Écrire $(-8)^{\frac13}$`, T`Cette puissance n'est pas définie. L'équation $x^3=-8$ a pourtant une solution, $-2$ : on l'écrit $-8^{\frac13}$.`]
    ] }
  ],
  atoi: T`Résous dans $]0\,;\,+\infty[$ l'équation $x^{\sqrt x}=\left(\sqrt x\right)^x$. Il y a deux solutions.`
},
/* ================================================================== 4.3 */
{
  id: "reciproques", num: "4.3", titre: "Arcsin, Arccos, Arctan", court: "Arctan", duree: 45,
  accroche: T`Quel angle a pour tangente $2$ ? La calculatrice répond avec sa touche $\tan^{-1}$. Cette fiche dit exactement ce qu'elle calcule, et pourquoi la dérivée de cette fonction est si simple.`,
  avant: [["Fonctions cosinus et sinus", "trigo-fonctions"], ["Dériver une fonction composée", "derivee-composee"]],
  vignette: "arctan",
  blocs: [
    { type: "thm", titre: "Dérivée d'une bijection réciproque", admis: true,
      enonce: T`Soit $f$ dérivable et strictement monotone sur un intervalle $I$. Elle réalise une bijection de $I$ sur $J=f(I)$. Si $f'$ ne s'annule pas, $f^{-1}$ est dérivable sur $J$ et, pour tout $y\in J$, $(f^{-1})'(y)=\frac{1}{f'\left(f^{-1}(y)\right)}$.`,
      note: T`Les deux courbes sont symétriques par rapport à la droite d'équation $y=x$ : les pentes des tangentes sont inverses l'une de l'autre.` },
    { type: "def", titre: "Trois fonctions", figure: "reciproque",
      texte: T`Sinus, cosinus et tangente ne sont pas injectives : on les restreint à un intervalle où elles le deviennent.`,
      formule: [T`y=\arcsin x\iff{x=\sin y}\text{ et }y\in\left[-\frac\pi2\,;\,\frac\pi2\right]`, T`y=\arccos x\iff{x=\cos y}\text{ et }y\in[0\,;\,\pi]`, T`y=\arctan x\iff{x=\tan y}\text{ et }y\in\left]-\frac\pi2\,;\,\frac\pi2\right[`],
      suite: T`$\arcsin$ et $\arccos$ sont définies sur $[-1\,;\,1]$, $\arctan$ sur $\mathbb{R}$. $\arcsin$ et $\arctan$ sont impaires et strictement croissantes, $\arccos$ est strictement décroissante. $\arctan$ tend vers $\frac\pi2$ en $+\infty$. On écrit aussi $\mathrm{Arcsin}$, $\mathrm{Arccos}$, $\mathrm{Arctan}$.` },
    { type: "prop", titre: "Composer dans les deux sens", items: [
      T`Pour tout $x\in[-1\,;\,1]$, $\sin(\arcsin x)=x$ et $\cos(\arcsin x)=\sqrt{1-x^2}$.`,
      T`$\arcsin(\sin t)=t$ seulement si $t\in\left[-\frac\pi2\,;\,\frac\pi2\right]$. Sinon, on cherche l'angle de cet intervalle qui a le même sinus.`
    ] },
    { type: "thm", titre: "Dérivées", colle: T`les dérivées de $\arcsin$, $\arccos$ et $\arctan$`,
      enonce: T`$\arctan$ est dérivable sur $\mathbb{R}$, $\arcsin$ et $\arccos$ sur $]-1\,;\,1[$, avec :`,
      liste: [T`$\arctan'(x)=\frac{1}{1+x^2}$ ;`, T`$\arcsin'(x)=\frac{1}{\sqrt{1-x^2}}$ et $\arccos'(x)=-\frac{1}{\sqrt{1-x^2}}$.`],
      demo: [
        [T`Pour $\arctan$ : quelle écriture de $\tan'$ choisir ?`, T`$\tan'=1+\tan^2$, qui ne s'annule pas. Avec $y=\arctan x$, $\arctan'(x)=\frac{1}{1+\tan^2y}=\frac{1}{1+x^2}$.`, T`$\tan$ réalise une bijection strictement croissante de $\left]-\frac\pi2\,;\,\frac\pi2\right[$ sur $\mathbb{R}$, et $\tan'=1+\tan^2$ ne s'annule pas. Donc, pour $x\in\mathbb{R}$ et $y=\arctan x$, $\arctan'(x)=\frac{1}{1+\tan^2y}=\frac{1}{1+x^2}$.`],
        [T`Pour $\arcsin$ : pourquoi exclure $-1$ et $1$ ? Que vaut $\cos(\arcsin x)$ ?`, T`$\sin'=\cos$ s'annule en $\pm\frac\pi2$, c'est-à-dire pour $x=\pm1$. Ailleurs, $y=\arcsin x$ est dans $\left]-\frac\pi2\,;\,\frac\pi2\right[$, donc $\cos y>0$ et $\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}$.`, T`Soit $x\in]-1\,;\,1[$ et $y=\arcsin x\in\left]-\frac\pi2\,;\,\frac\pi2\right[$. $\sin'(y)=\cos y>0$, donc $\arcsin'(x)=\frac{1}{\cos y}$, et $\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}$.`],
        [T`Et pour $\arccos$ ?`, T`Même calcul avec $\cos'=-\sin$ et $\sin(\arccos x)=\sqrt{1-x^2}$, car le sinus est positif sur $[0\,;\,\pi]$.`]
      ] },
    { type: "thm", titre: "Deux identités", colle: T`les identités sur $\arcsin x+\arccos x$ et sur $\arctan x+\arctan\frac1x$`,
      enonce: T`Pour tout $x\in[-1\,;\,1]$, $\arcsin x+\arccos x=\frac\pi2$. Pour tout $x>0$, $\arctan x+\arctan\frac1x=\frac\pi2$ ; pour $x<0$, cette somme vaut $-\frac\pi2$.`,
      demo: [
        [T`Quel angle a pour cosinus $x$ ? Est-il dans $[0\,;\,\pi]$ ?`, T`Soit $t=\frac\pi2-\arcsin x$. $\cos t=\sin(\arcsin x)=x$, et $t\in[0\,;\,\pi]$. Donc $t=\arccos x$.`],
        [T`Comment montrer qu'une fonction est constante ?`, T`$g:x\mapsto\arctan x+\arctan\frac1x$ a pour dérivée $\frac{1}{1+x^2}-\frac{1}{x^2}\times\frac{1}{1+\frac{1}{x^2}}=0$. Elle est constante sur l'intervalle $]0\,;\,+\infty[$, et $g(1)=\frac\pi2$. Elle est impaire : c'est $-\frac\pi2$ sur $]-\infty\,;\,0[$.`]
      ] },
    { type: "methode", titre: "Calculer une somme d'arctangentes",
      texte: T`La tangente de la somme ne suffit pas : elle donne l'angle à $\pi$ près. Il faut aussi l'encadrer.`,
      exemple: T`Calculer $\theta=\arctan\frac12+\arctan\frac13$.`,
      etapes: [
        ["Calculer la tangente", T`$\tan\theta=\frac{\frac12+\frac13}{1-\frac12\times\frac13}=1$.`],
        ["Encadrer", T`$0<\arctan\frac13<\arctan\frac12<\arctan1=\frac\pi4$, donc $0<\theta<\frac\pi2$.`],
        ["Conclure", T`$\theta=\frac\pi4$, seul angle de $\left]0\,;\,\frac\pi2\right[$ dont la tangente vaut $1$.`]
      ] },
    { type: "pieges", items: [
      [T`Lire $\tan^{-1}$ comme un inverse`, T`$\arctan x$ n'est pas $\frac{1}{\tan x}$. L'exposant $-1$ de la calculatrice désigne la bijection réciproque.`],
      [T`Simplifier $\arcsin(\sin t)$ trop vite`, T`$\arcsin\left(\sin\frac{3\pi}{4}\right)=\frac\pi4$, car $\frac{3\pi}{4}$ n'est pas dans $\left[-\frac\pi2\,;\,\frac\pi2\right]$.`],
      [T`Croire que $\arctan=\frac{\arcsin}{\arccos}$`, T`En $1$, le quotient n'existe même pas : $\arccos1=0$.`]
    ] }
  ],
  atoi: T`Simplifie $\arctan\left(\frac{x}{\sqrt{1-x^2}}\right)$ pour $x\in]-1\,;\,1[$, de deux façons : en dérivant, puis en posant $x=\sin t$.`
},
/* ================================================================== 4.4 */
{
  id: "hyperboliques", num: "4.4", titre: "Cosinus et sinus hyperboliques", court: "ch et sh", duree: 30,
  accroche: T`Un fil suspendu entre deux poteaux ne dessine pas une parabole, mais la courbe de $\mathrm{ch}$. Ces deux fonctions sont des exponentielles déguisées : une seule formule est à retenir.`,
  avant: [["Fonction exponentielle", "exponentielle"], ["Dériver une fonction composée", "derivee-composee"]],
  vignette: "hyperbolique",
  blocs: [
    { type: "def", titre: "Définition", figure: "hyperbolique",
      texte: T`Pour tout $x\in\mathbb{R}$, on pose :`,
      formule: T`\mathrm{ch}(x)=\frac{e^x+e^{-x}}{2}\quad\text{et}\quad\mathrm{sh}(x)=\frac{e^x-e^{-x}}{2}`,
      suite: T`$\mathrm{ch}$ est la partie paire de l'exponentielle, $\mathrm{sh}$ sa partie impaire : $\mathrm{ch}(x)+\mathrm{sh}(x)=e^x$ et $\mathrm{ch}(x)-\mathrm{sh}(x)=e^{-x}$.` },
    { type: "thm", titre: "La formule à retenir, les dérivées", colle: T`la formule $\mathrm{ch}^2-\mathrm{sh}^2=1$ et les dérivées de $\mathrm{ch}$ et $\mathrm{sh}$`,
      enonce: T`Pour tout $x\in\mathbb{R}$, $\mathrm{ch}^2(x)-\mathrm{sh}^2(x)=1$. De plus, $\mathrm{ch}'=\mathrm{sh}$ et $\mathrm{sh}'=\mathrm{ch}$.`,
      demo: [
        [T`Comment éviter de développer deux carrés ?`, T`On factorise : $(\mathrm{ch}\,x-\mathrm{sh}\,x)(\mathrm{ch}\,x+\mathrm{sh}\,x)=e^{-x}e^x=1$.`, T`$\mathrm{ch}^2(x)-\mathrm{sh}^2(x)=(\mathrm{ch}(x)-\mathrm{sh}(x))(\mathrm{ch}(x)+\mathrm{sh}(x))=e^{-x}e^x=1$.`],
        [T`Que devient $e^{-x}$ quand on dérive ?`, T`Il change de signe : $\mathrm{ch}'(x)=\frac{e^x-e^{-x}}{2}=\mathrm{sh}(x)$ et $\mathrm{sh}'(x)=\frac{e^x+e^{-x}}{2}=\mathrm{ch}(x)$.`]
      ] },
    { type: "thm", titre: "Variations", colle: T`les variations de $\mathrm{sh}$ et de $\mathrm{ch}$`,
      enonce: T`$\mathrm{sh}$ est impaire, strictement croissante, et réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$. $\mathrm{ch}$ est paire, strictement croissante sur $[0\,;\,+\infty[$, et $\mathrm{ch}(x)\geqslant1$ pour tout $x$.`,
      demo: [
        [T`Quel est le signe de $\mathrm{sh}'$ ?`, T`$\mathrm{sh}'=\mathrm{ch}>0$, somme de deux exponentielles : $\mathrm{sh}$ est strictement croissante. Elle est continue et tend vers $-\infty$ et $+\infty$ : c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$.`],
        [T`Et celui de $\mathrm{ch}'$ ?`, T`$\mathrm{ch}'=\mathrm{sh}$, qui est du signe de $x$ car $\mathrm{sh}(0)=0$. $\mathrm{ch}$ décroît puis croît, et son minimum est $\mathrm{ch}(0)=1$.`]
      ] },
    { type: "thm", titre: "Tangente hyperbolique", mpsi: true, colle: T`la tangente hyperbolique : dérivée, variations, limites`,
      enonce: T`On pose $\mathrm{th}=\frac{\mathrm{sh}}{\mathrm{ch}}$. Cette fonction est impaire, $\mathrm{th}'=1-\mathrm{th}^2=\frac{1}{\mathrm{ch}^2}$, et elle réalise une bijection strictement croissante de $\mathbb{R}$ sur $]-1\,;\,1[$.`,
      demo: [
        [T`Que donne la dérivée du quotient ?`, T`$\mathrm{th}'=\frac{\mathrm{ch}^2-\mathrm{sh}^2}{\mathrm{ch}^2}$. On lit $1-\mathrm{th}^2$ en séparant la fraction, $\frac{1}{\mathrm{ch}^2}$ avec la formule à retenir.`, T`$\mathrm{th}'=\frac{\mathrm{ch}^2-\mathrm{sh}^2}{\mathrm{ch}^2}$, ce qui vaut $1-\mathrm{th}^2$ et aussi $\frac{1}{\mathrm{ch}^2}>0$ : $\mathrm{th}$ est strictement croissante.`],
        [T`Comment trouver la limite en $+\infty$ ?`, T`$\mathrm{th}(x)=\frac{e^x-e^{-x}}{e^x+e^{-x}}=\frac{1-e^{-2x}}{1+e^{-2x}}\to1$. Par imparité, la limite en $-\infty$ est $-1$.`]
      ] },
    { type: "methode", titre: T`Résoudre une équation avec $\mathrm{ch}$ et $\mathrm{sh}$`,
      texte: T`On écrit tout avec $X=e^x$, qui est strictement positif.`,
      exemple: T`Résoudre $3\,\mathrm{ch}(x)-\mathrm{sh}(x)=3$.`,
      etapes: [
        ["Passer aux exponentielles", T`$\frac{3-1}{2}e^x+\frac{3+1}{2}e^{-x}=3$, soit $X+\frac2X=3$.`],
        ["Résoudre", T`$X^2-3X+2=0$ : $X=1$ ou $X=2$, deux nombres strictement positifs.`],
        ["Conclure", T`$x=0$ ou $x=\ln2$.`]
      ] },
    { type: "pieges", items: [
      ["Mettre un signe moins", T`$\mathrm{ch}'=+\mathrm{sh}$. Le signe moins est réservé au cosinus ordinaire.`],
      [T`Écrire $\mathrm{ch}^2+\mathrm{sh}^2=1$`, T`Essaie en $x=1$ : cette somme dépasse $1$. Elle vaut $\mathrm{ch}(2x)$.`],
      ["Apprendre un formulaire", T`Seule $\mathrm{ch}^2-\mathrm{sh}^2=1$ est au programme. Les autres se retrouvent en une ligne avec les exponentielles.`]
    ] }
  ],
  atoi: T`Soit $y\in\mathbb{R}$. Résous l'équation $\mathrm{sh}(x)=y$. Tu obtiens une expression de la bijection réciproque de $\mathrm{sh}$ : quelle est sa dérivée ?`
},
/* ================================================================== 4.5 */
{
  id: "primitives", num: "4.5", titre: "Primitives", court: "Primitives", duree: 45,
  accroche: T`Dériver est un calcul, trouver une primitive est une enquête. On reconnaît une forme connue, on la fait apparaître, et on contrôle toujours en dérivant.`,
  avant: [["Calculer une primitive", "primitives"], ["Calculer une intégrale", "integrales"]],
  vignette: "primitive",
  blocs: [
    { type: "def", titre: "Primitive", figure: "primitive",
      texte: T`Soit $f$ une fonction définie sur un <strong>intervalle</strong> $I$, à valeurs réelles ou complexes. Une <strong>primitive</strong> de $f$ sur $I$ est une fonction $F$ dérivable sur $I$ telle que $F'=f$.`,
      suite: T`Une fonction à valeurs complexes se dérive partie réelle et partie imaginaire à part. Les règles sont les mêmes : la dérivée de $x\mapsto e^{\lambda x}$ est $x\mapsto\lambda e^{\lambda x}$, même pour $\lambda\in\mathbb{C}$.` },
    { type: "thm", titre: "Toutes les primitives", colle: "la description de toutes les primitives d'une fonction à partir de l'une d'elles",
      enonce: T`Si $F$ est une primitive de $f$ sur l'intervalle $I$, les primitives de $f$ sur $I$ sont exactement les fonctions $F+c$, où $c$ est une constante. Une seule prend une valeur donnée en un point donné.`,
      demo: [
        [T`Soit $G$ une autre primitive. Que dire de $G-F$ ?`, T`Sa dérivée est $f-f=0$. Sur un intervalle, elle est donc constante : $G=F+c$. Réciproquement, $(F+c)'=f$.`],
        [T`Combien de constantes conviennent si on impose $G(x_0)=y_0$ ?`, T`Une seule : $c=y_0-F(x_0)$.`]
      ] },
    { type: "thm", titre: "Primitives et intégrales", admis: true,
      enonce: T`Si $f$ est <strong>continue</strong> sur $I$ et si $x_0\in I$, la fonction $x\mapsto\int_{x_0}^{x}f(t)\,\mathrm{d}t$ est la primitive de $f$ qui s'annule en $x_0$. Donc, pour toute primitive $F$ : $\int_a^bf(t)\,\mathrm{d}t=F(b)-F(a)$.` },
    { type: "prop", titre: "Formes à reconnaître", items: [
      T`$u'u^\alpha$ donne $\frac{u^{\alpha+1}}{\alpha+1}$ si $\alpha\neq-1$ ; $\frac{u'}{u}$ donne $\ln|u|$ ; $u'e^u$ donne $e^u$.`,
      T`$u'\cos u$ donne $\sin u$ ; $u'\sin u$ donne $-\cos u$ ; $\frac{u'}{\cos^2u}$ et $u'(1+\tan^2u)$ donnent $\tan u$.`,
      T`$\frac{u'}{1+u^2}$ donne $\arctan u$ ; $\frac{u'}{\sqrt{1-u^2}}$ donne $\arcsin u$. En particulier, pour $a>0$, $\frac{1}{x^2+a^2}$ donne $\frac1a\arctan\frac xa$.`,
      T`Carrés et produits de cosinus et de sinus : on linéarise d'abord (fiches 2.7 et 3.3).`
    ] },
    { type: "methode", titre: T`Primitive de $\frac{1}{ax^2+bx+c}$`,
      texte: T`Tout dépend du discriminant. Deux racines : on sépare en deux fractions, on obtient des logarithmes. Racine double : c'est $\frac{u'}{u^2}$. Pas de racine réelle : on met sous forme canonique, on obtient $\arctan$.`,
      exemple: T`Trouver une primitive de $\frac{1}{x^2+2x+5}$ sur $\mathbb{R}$, puis de $\frac{1}{x^2-1}$ sur $]1\,;\,+\infty[$.`,
      etapes: [
        [T`$\Delta<0$`, T`$x^2+2x+5=(x+1)^2+2^2$ : une primitive est $\frac12\arctan\frac{x+1}{2}$.`],
        [T`$\Delta>0$`, T`$\frac{1}{x^2-1}=\frac12\left(\frac{1}{x-1}-\frac{1}{x+1}\right)$ : une primitive est $\frac12\ln\frac{x-1}{x+1}$.`]
      ] },
    { type: "methode", titre: T`Primitive de $e^{ax}\cos(bx)$`,
      texte: T`On passe par les complexes : $e^{ax}\cos(bx)$ est la partie réelle de $e^{(a+ib)x}$. Pour un sinus, on prend la partie imaginaire.`,
      exemple: T`Trouver une primitive de $e^x\cos(2x)$.`,
      etapes: [
        ["Intégrer l'exponentielle", T`Une primitive de $e^{(1+2i)x}$ est $\frac{e^{(1+2i)x}}{1+2i}$. En multipliant par le conjugué, on obtient $\frac{1-2i}{5}\,e^x\left(\cos(2x)+i\sin(2x)\right)$.`],
        ["Prendre la partie réelle", T`$\frac{e^x}{5}\left(\cos(2x)+2\sin(2x)\right)$.`]
      ] },
    { type: "pieges", items: [
      ["Changer d'intervalle sans le dire", T`Sur $\mathbb{R}^*$, deux primitives de $\frac1x$ peuvent différer de $1$ à gauche et de $5$ à droite. On travaille sur un intervalle.`],
      ["Multiplier les primitives", T`Une primitive d'un produit n'est pas le produit des primitives. Vérifie en dérivant.`],
      [T`Oublier $\frac1a$`, T`Une primitive de $\cos(3x)$ est $\frac13\sin(3x)$. Même contrôle : dérive.`]
    ] }
  ],
  atoi: T`Calcule $\int_0^1\frac{\mathrm{d}x}{x^2-x+1}$. Le résultat contient $\pi$ et $\sqrt3$.`
},
/* ================================================================== 4.6 */
{
  id: "ipp", num: "4.6", titre: "Intégration par parties, changement de variable", titreSimple: "Intégration par parties", court: "Calcul d'intégrales", duree: 45,
  accroche: T`Quand aucune forme ne se reconnaît, on transforme l'intégrale. Deux outils : la dérivée d'un produit lue à l'envers, et la dérivée d'une composée lue à l'envers.`,
  avant: [["Calculer une intégrale", "integrales"], ["Calculer une primitive", "primitives"]],
  vignette: "changement",
  blocs: [
    { type: "thm", titre: "Intégration par parties", colle: "la formule d'intégration par parties",
      enonce: T`Soit $u$ et $v$ deux fonctions de classe $\mathcal{C}^1$ sur $[a\,;\,b]$. Alors $\int_a^bu'(t)v(t)\,\mathrm{d}t=\big[u(t)v(t)\big]_a^b-\int_a^bu(t)v'(t)\,\mathrm{d}t$.`,
      demo: [
        [T`De quelle formule de dérivation part-on ?`, T`$(uv)'=u'v+uv'$. Ces fonctions sont continues, car $u$ et $v$ sont de classe $\mathcal{C}^1$.`, T`$uv$ est de classe $\mathcal{C}^1$ et $(uv)'=u'v+uv'$, somme de deux fonctions continues.`],
        [T`Que donne l'intégration entre $a$ et $b$ ?`, T`$\big[u(t)v(t)\big]_a^b=\int_a^bu'(t)v(t)\,\mathrm{d}t+\int_a^bu(t)v'(t)\,\mathrm{d}t$. On isole la première intégrale.`]
      ] },
    { type: "def", titre: T`Ce que devient $\mathrm{d}x$`, figure: "changement",
      texte: T`Une intégrale additionne des aires de rectangles de largeur $\mathrm{d}x$. Si on pose $x=\varphi(t)$, un petit pas $\mathrm{d}t$ de la nouvelle variable donne un pas de $x$ plus long ou plus court :`,
      formule: T`\mathrm{d}x=\varphi'(t)\,\mathrm{d}t`,
      suite: T`C'est une règle d'écriture, que le théorème suivant justifie.` },
    { type: "thm", titre: "Changement de variable", colle: "la formule de changement de variable",
      enonce: T`Soit $\varphi$ de classe $\mathcal{C}^1$ sur $[a\,;\,b]$ et $f$ continue sur un intervalle qui contient $\varphi([a\,;\,b])$. Alors $\int_a^bf\left(\varphi(t)\right)\varphi'(t)\,\mathrm{d}t=\int_{\varphi(a)}^{\varphi(b)}f(x)\,\mathrm{d}x$.`,
      note: T`En pratique : on pose $x=\varphi(t)$, on remplace $\mathrm{d}x$ par $\varphi'(t)\,\mathrm{d}t$, et on change les bornes.`,
      demo: [
        [T`Quelle fonction a pour dérivée $f(\varphi(t))\varphi'(t)$ ?`, T`$f$ est continue : elle a une primitive $F$. La dérivée de $F\circ\varphi$ est $\varphi'\times(f\circ\varphi)$.`, T`$f$ est continue, donc elle a une primitive $F$. $F\circ\varphi$ est dérivable, de dérivée $t\mapsto f(\varphi(t))\varphi'(t)$, qui est continue.`],
        [T`Que donne l'intégration entre $a$ et $b$ ?`, T`$\int_a^bf(\varphi(t))\varphi'(t)\,\mathrm{d}t=F(\varphi(b))-F(\varphi(a))=\int_{\varphi(a)}^{\varphi(b)}f(x)\,\mathrm{d}x$.`]
      ] },
    { type: "prop", titre: "Que choisir ?", items: [
      T`Polynôme fois $e^{ax}$, $\cos(ax)$ ou $\sin(ax)$ : par parties, on dérive le polynôme.`,
      T`$\ln$ ou $\arctan$ : par parties, on les dérive, quitte à écrire $\ln t=1\times\ln t$.`,
      T`Une fonction de $e^t$, de $\sqrt t$, de $\ln t$ : on prend cette quantité comme nouvelle variable.`,
      T`$\sqrt{a^2-t^2}$ avec $a>0$ : on pose $t=a\sin\theta$.`
    ] },
    { type: "methode", titre: "Intégrer par parties",
      texte: T`On écrit $u'$, $v$, $u$, $v'$ avant de se lancer, et on vérifie que la nouvelle intégrale est plus simple.`,
      exemple: T`Calculer $I=\int_0^1\arctan t\,\mathrm{d}t$.`,
      etapes: [
        ["Choisir", T`$u'(t)=1$ et $v(t)=\arctan t$, donc $u(t)=t$ et $v'(t)=\frac{1}{1+t^2}$.`],
        ["Appliquer", T`$I=\big[t\arctan t\big]_0^1-\int_0^1\frac{t}{1+t^2}\,\mathrm{d}t$.`],
        ["Terminer", T`$I=\frac\pi4-\left[\frac12\ln(1+t^2)\right]_0^1=\frac\pi4-\frac{\ln2}{2}$.`]
      ] },
    { type: "methode", titre: "Changer de variable",
      texte: T`Trois remplacements : la fonction, $\mathrm{d}t$ et les bornes. L'ancienne lettre doit avoir disparu.`,
      exemple: T`Calculer $J=\int_0^1\sqrt{1-t^2}\,\mathrm{d}t$.`,
      etapes: [
        ["Poser", T`$t=\sin\theta$, $\mathrm{d}t=\cos\theta\,\mathrm{d}\theta$. Quand $\theta$ va de $0$ à $\frac\pi2$, $t$ va de $0$ à $1$.`],
        ["Remplacer", T`$\sqrt{1-\sin^2\theta}=\cos\theta$, car $\cos\theta\geqslant0$ ici. Donc $J=\int_0^{\frac\pi2}\cos^2\theta\,\mathrm{d}\theta$.`],
        ["Terminer", T`On linéarise : $J=\int_0^{\frac\pi2}\frac{1+\cos(2\theta)}{2}\,\mathrm{d}\theta=\frac\pi4$, l'aire d'un quart de disque.`]
      ] },
    { type: "pieges", items: [
      ["Garder les anciennes bornes", T`Avec $x=t^2$, l'intégrale de $0$ à $3$ devient une intégrale de $0$ à $9$.`],
      [T`Oublier $\varphi'(t)$`, T`$\mathrm{d}x$ ne se remplace pas par $\mathrm{d}t$. Écris la ligne « $\mathrm{d}x=\ldots\,\mathrm{d}t$ ».`],
      ["Tourner en rond", T`Si la nouvelle intégrale est plus compliquée, échange les rôles de $u'$ et de $v$.`]
    ] }
  ],
  atoi: T`On pose $J=\int_0^{\frac\pi2}\frac{\cos t}{\cos t+\sin t}\,\mathrm{d}t$. Que devient $J$ avec le changement de variable $x=\frac\pi2-t$ ? Déduis-en sa valeur, sans chercher de primitive.`
},
/* ================================================================== 4.7 */
{
  id: "ordre-un", num: "4.7", titre: "Équations différentielles d'ordre 1", court: "Ordre 1", duree: 45,
  accroche: T`Un café refroidit, un condensateur se charge, une population grandit : la vitesse d'évolution dépend de l'état actuel. L'inconnue n'est plus un nombre, c'est une fonction.`,
  avant: [[T`Équations différentielles $y'=ay+b$`, "equations-diff"], ["Calculer une primitive", "primitives"]],
  vignette: "champ",
  blocs: [
    { type: "def", titre: "Équation linéaire d'ordre 1", figure: "cauchy",
      texte: T`Soit $a$ et $b$ deux fonctions continues sur un intervalle $I$. On cherche les fonctions $y$ dérivables sur $I$ telles que, pour tout $x\in I$ :`,
      formule: T`(E)\quad y'(x)+a(x)y(x)=b(x)`,
      suite: T`L'<strong>équation homogène</strong> associée est $(E_0)$ : $y'+a(x)y=0$. Une condition $y(x_0)=y_0$ s'appelle une condition initiale.` },
    { type: "thm", titre: "Équation homogène", colle: T`la résolution de $y'+a(x)y=0$`,
      enonce: T`Soit $A$ une primitive de $a$ sur $I$. Les solutions de $(E_0)$ sont les fonctions $x\mapsto\lambda e^{-A(x)}$, où $\lambda$ est une constante.`,
      demo: [
        [T`Par quoi multiplier pour faire apparaître la dérivée d'un produit ?`, T`Par $e^{A(x)}$, qui ne s'annule pas : $\left(ye^A\right)'=(y'+ay)e^A$.`, T`Soit $y$ une fonction dérivable sur $I$. $\left(ye^A\right)'=(y'+ay)e^A$, et $e^A$ ne s'annule pas.`],
        [T`Que dit alors $(E_0)$ ?`, T`$(E_0)$ équivaut à $\left(ye^A\right)'=0$. Sur un intervalle, cela veut dire que $ye^A$ est une constante $\lambda$ : $y=\lambda e^{-A}$.`]
      ] },
    { type: "thm", titre: "Toutes les solutions, problème de Cauchy", colle: T`l'existence et l'unicité de la solution de $y'+a(x)y=b(x)$ avec $y(x_0)=y_0$`,
      enonce: T`$(E)$ a des solutions. Si $y_p$ est l'une d'elles, les solutions de $(E)$ sont les fonctions $y_p+\lambda e^{-A}$. Pour tout $x_0\in I$ et tout $y_0$, une seule vérifie $y(x_0)=y_0$.`,
      demo: [
        [T`On cherche $y$ sous la forme $ze^{-A}$. Quelle équation vérifie $z$ ?`, T`Comme $\left(ye^A\right)'=(y'+ay)e^A$, $y$ est solution de $(E)$ si et seulement si $z'=be^A$. Cette fonction est continue : elle a une primitive $B$.`, T`Soit $y$ dérivable sur $I$ et $z=ye^A$. $z'=(y'+ay)e^A$, donc $y$ est solution de $(E)$ si et seulement si $z'=be^A$. Cette fonction est continue sur $I$ : elle a une primitive $B$.`],
        [T`Quelles sont alors toutes les solutions ?`, T`$z=B+\lambda$, donc $y=Be^{-A}+\lambda e^{-A}$ : une solution particulière, plus la solution générale de $(E_0)$.`],
        [T`Combien de $\lambda$ donnent $y(x_0)=y_0$ ?`, T`Un seul, car $e^{-A(x_0)}\neq0$ : c'est une équation du premier degré en $\lambda$.`]
      ] },
    { type: "prop", titre: "Trouver une solution particulière sans calcul", items: [
      T`$a$ constant et second membre polynôme, $ce^{kx}$ ou $c\cos(\omega x)$ : on cherche une fonction du même type. Si $k=-a$, on cherche $\mu xe^{kx}$.`,
      T`<strong>Superposition.</strong> Si $y_1$ correspond au second membre $b_1$ et $y_2$ à $b_2$, alors $y_1+y_2$ correspond à $b_1+b_2$.`
    ] },
    { type: "methode", titre: "La variation de la constante",
      texte: T`Quand aucune solution ne saute aux yeux, on remplace la constante $\lambda$ par une fonction $z$.`,
      exemple: T`Résoudre $y'-\frac yx=x^2$ sur $]0\,;\,+\infty[$.`,
      etapes: [
        ["Équation homogène", T`$a(x)=-\frac1x$, $A(x)=-\ln x$ : les solutions sont $x\mapsto\lambda x$.`],
        ["Faire varier la constante", T`On pose $y(x)=z(x)\,x$. L'équation devient $z'(x)\,x=x^2$, donc $z'(x)=x$ et $z(x)=\frac{x^2}{2}$ convient.`],
        ["Conclure", T`Les solutions sont $x\mapsto\frac{x^3}{2}+\lambda x$, avec $\lambda\in\mathbb{R}$. On contrôle en remplaçant dans l'équation.`]
      ] },
    { type: "pieges", items: [
      ["Ne pas isoler $y'$", T`Dans $xy'-2y=x^3$, on divise d'abord par $x$, sur un intervalle où $x\neq0$.`],
      ["Ajouter une constante à la fin", T`Les solutions sont $y_p+\lambda e^{-A}$, et non $y_p+\lambda$.`],
      ["Se tromper de signe", T`$y'+3y=0$ donne $\lambda e^{-3x}$. Le contrôle prend cinq secondes : dérive.`]
    ] }
  ],
  atoi: T`Trouve toutes les fonctions $f$ dérivables sur $\mathbb{R}$ telles que $f(x+y)=f(x)f(y)$ pour tous réels $x$ et $y$. Commence par dériver par rapport à $y$, puis prends $y=0$.`
},
/* ================================================================== 4.8 */
{
  id: "ordre-deux", num: "4.8", titre: "Équations différentielles d'ordre 2", court: "Ordre 2", duree: 45,
  accroche: T`Un ressort, un pendule, un circuit électrique : la même équation. Et la même surprise : c'est un trinôme qui décide si le système oscille ou revient au repos sans osciller.`,
  avant: [[T`Équations du second degré dans $\mathbb{C}$`, "complexes-equations"], [T`Équations différentielles $y'=ay+b$`, "equations-diff"]],
  vignette: "oscillateur",
  blocs: [
    { type: "def", titre: "Équation à coefficients constants", figure: "oscillateur",
      texte: T`Soit $a$ et $b$ deux constantes et $f$ une fonction continue sur un intervalle $I$. On cherche les fonctions $y$ deux fois dérivables sur $I$ telles que :`,
      formule: T`(E)\quad y''+ay'+by=f(x)`,
      suite: T`L'<strong>équation caractéristique</strong> est $r^2+ar+b=0$. Elle dit quand $x\mapsto e^{rx}$ est solution de l'équation homogène $(E_0)$.` },
    { type: "thm", titre: "Équation homogène", colle: T`la résolution de $y''+ay'+by=0$`,
      enonce: T`Soit $a$ et $b$ réels et $\Delta=a^2-4b$. Les solutions réelles de $y''+ay'+by=0$ sont les fonctions suivantes, avec $\lambda$ et $\mu$ réels :`,
      liste: [T`si $\Delta>0$, deux racines réelles $r_1$ et $r_2$ : $x\mapsto\lambda e^{r_1x}+\mu e^{r_2x}$ ;`, T`si $\Delta=0$, une racine double $r$ : $x\mapsto(\lambda x+\mu)e^{rx}$ ;`, T`si $\Delta<0$, deux racines $\alpha\pm i\beta$ : $x\mapsto e^{\alpha x}\left(\lambda\cos(\beta x)+\mu\sin(\beta x)\right)$.`],
      note: T`Dans $\mathbb{C}$, les deux premières formes suffisent.`,
      demo: [
        [T`Soit $r$ une racine, réelle ou complexe. On pose $y=ze^{rx}$. Que devient l'équation ?`, T`$y'=(z'+rz)e^{rx}$ et $y''=(z''+2rz'+r^2z)e^{rx}$. Donc $y''+ay'+by$ est le produit de $e^{rx}$ par $z''+(2r+a)z'+(r^2+ar+b)z$. Le dernier terme est nul : il reste $z''+(2r+a)z'=0$.`, T`Soit $r$ une racine de l'équation caractéristique et $y=ze^{rx}$. $y''+ay'+by$ est le produit de $e^{rx}$ par $z''+(2r+a)z'+(r^2+ar+b)z$, et $r^2+ar+b=0$. Donc $y$ est solution si et seulement si $z''+(2r+a)z'=0$.`],
        [T`Que vaut $2r+a$ ?`, T`Si $\Delta=0$, $r=-\frac a2$ : $z''=0$ et $z(x)=\lambda x+\mu$. Sinon, l'autre racine est $s=-a-r$ et $2r+a=r-s$. $z'$ vérifie une équation d'ordre 1 : $z'(x)=\nu e^{(s-r)x}$, donc $z(x)=\lambda e^{(s-r)x}+\mu$, et $y(x)=\lambda e^{sx}+\mu e^{rx}$.`],
        [T`Si $\Delta<0$, comment trouver les solutions réelles ?`, T`On les cherche parmi les solutions complexes $\lambda e^{(\alpha+i\beta)x}+\mu e^{(\alpha-i\beta)x}$. Une solution réelle est égale à sa partie réelle, qui est de la forme $e^{\alpha x}\left(\lambda'\cos(\beta x)+\mu'\sin(\beta x)\right)$. Réciproquement, ces fonctions sont solutions : ce sont des combinaisons des parties réelle et imaginaire de $e^{(\alpha+i\beta)x}$.`]
      ] },
    { type: "prop", titre: "Avec un second membre", items: [
      T`Si $y_p$ est une solution de $(E)$, les solutions de $(E)$ sont les fonctions $y_p+y_0$, avec $y_0$ solution de $(E_0)$. Le principe de superposition reste vrai.`,
      T`<strong>Problème de Cauchy</strong> (admis). Une seule solution vérifie $y(x_0)=y_0$ <strong>et</strong> $y'(x_0)=v_0$ : il faut deux conditions.`,
      T`Second membre $ce^{kx}$, $k\in\mathbb{C}$ : on cherche $\mu e^{kx}$ ; $\mu xe^{kx}$ si $k$ est racine simple ; $\mu x^2e^{kx}$ si $k$ est racine double.`,
      T`Second membre polynôme : on cherche un polynôme, de même degré si $b\neq0$.`
    ] },
    { type: "methode", titre: "Second membre exponentiel, conditions initiales",
      texte: T`On regarde d'abord si l'exposant est une racine. On fixe $\lambda$ et $\mu$ <strong>à la fin</strong>, sur la solution complète.`,
      exemple: T`Résoudre $y''-3y'+2y=e^x$ avec $y(0)=y'(0)=0$.`,
      etapes: [
        ["Racines", T`$r^2-3r+2=0$ : $1$ et $2$. L'exposant $1$ est racine simple.`],
        ["Solution particulière", T`$y_p=\nu xe^x$ donne $\nu(2-3)e^x=e^x$, donc $y_p=-xe^x$.`],
        ["Conditions", T`$y=-xe^x+\lambda e^x+\mu e^{2x}$. $y(0)=\lambda+\mu=0$ et $y'(0)=-1+\lambda+2\mu=0$, donc $\mu=1$ et $\lambda=-1$.`]
      ] },
    { type: "methode", titre: "Second membre en cosinus",
      texte: T`$\cos(\omega x)$ est la partie réelle de $e^{i\omega x}$ : on résout avec l'exponentielle, puis on prend la partie réelle.`,
      exemple: T`Trouver une solution de $y''+y'+y=\cos x$.`,
      etapes: [
        ["Passer aux complexes", T`$z=\mu e^{ix}$ dans $z''+z'+z=e^{ix}$ : $\mu(-1+i+1)=1$, donc $\mu=-i$.`],
        ["Prendre la partie réelle", T`$\mathrm{Re}\left(-ie^{ix}\right)=\sin x$. Contrôle : $-\sin x+\cos x+\sin x=\cos x$.`]
      ] },
    { type: "pieges", items: [
      ["Fixer les constantes trop tôt", T`Les conditions initiales portent sur la solution complète, pas sur celle de $(E_0)$.`],
      ["Oublier le facteur $x$", T`Si $e^{kx}$ est déjà solution de $(E_0)$, aucun $\mu e^{kx}$ ne peut donner le second membre.`],
      ["Donner une solution complexe", T`Si on demande les solutions réelles et si $\Delta<0$, la réponse contient $\cos$ et $\sin$.`]
    ] }
  ],
  atoi: T`Trouve toutes les fonctions $f$ dérivables sur $\mathbb{R}$ telles que $f'(x)=f(-x)$ pour tout réel $x$. Dérive une seconde fois.`
}
];
