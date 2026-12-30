"use strict";
/* Fiches de cours du chapitre 24 (deuxième année) : intégrales généralisées. Format décrit en tête de cours-suites.js.
   Fiches 24.1 à 24.8 : toutes les filières. Fiche 24.9 (intégration des relations de comparaison) : MP et MPI seulement.
   Les fonctions sont supposées continues : c'est le cadre de PT. En MP, MPI, PC et PSI, tout s'étend aux fonctions continues par morceaux.
   Démonstrations non exigibles : intégration par parties, changement de variable. Les intégrales qui convergent sans converger absolument
   ne sont pas un objectif des programmes : un seul exemple, en complément, dans la fiche 24.4. */
const COURS_INTEGRALES2 = [
/* ================================================================== 24.1 */
{
  id: "integrale-infinie", num: "24.1", titre: "Intégrer jusqu'à l'infini", court: "Jusqu'à l'infini", duree: 40,
  accroche: T`Une surface qui s'étend jusqu'à l'infini peut avoir une aire finie. Tout dépend de la vitesse à laquelle elle s'amincit : $\frac1t$ ne suffit pas, $\frac{1}{t^2}$ suffit. Pour le savoir, on s'arrête en $x$, on calcule, puis on fait tendre $x$ vers $+\infty$.`,
  avant: [["Lien entre intégrale et primitive", "integrale-bornes"], ["Convergence d'une série", "convergence-serie"], ["Calculer des limites", "calcul-limites"]],
  vignette: "queuefig",
  blocs: [
    { type: "def", titre: "Intégrale convergente", figure: "queuefig",
      texte: T`Soit $f$ continue sur $[a\,;\,+\infty[$, à valeurs réelles ou complexes. L'intégrale $\int_a^{+\infty}f(t)\,\mathrm{d}t$ <strong>converge</strong> si $x\mapsto\int_a^xf(t)\,\mathrm{d}t$ a une limite finie en $+\infty$. On note alors`,
      formule: T`\int_a^{+\infty}\!f(t)\,\mathrm{d}t=\lim_{x\to+\infty}\int_a^{x}\!f(t)\,\mathrm{d}t`,
      suite: T`Sinon, on dit qu'elle <strong>diverge</strong>. Étudier la <strong>nature</strong> d'une intégrale, c'est dire si elle converge ou si elle diverge.` },
    { type: "thm", titre: "Intégrales de Riemann", colle: T`la nature de $\int_1^{+\infty}\frac{\mathrm{d}t}{t^\alpha}$`,
      enonce: T`Soit $\alpha\in\mathbb{R}$. L'intégrale $\int_1^{+\infty}\frac{\mathrm{d}t}{t^\alpha}$ converge si et seulement si $\alpha>1$. Elle vaut alors $\frac{1}{\alpha-1}$.`,
      demo: [
        [T`Si $\alpha\neq1$, calcule $\int_1^x\frac{\mathrm{d}t}{t^\alpha}$.`, T`Une primitive de $t^{-\alpha}$ est $\frac{t^{1-\alpha}}{1-\alpha}$ : l'intégrale vaut $\frac{x^{1-\alpha}-1}{1-\alpha}$.`, T`Si $\alpha\neq1$, $\int_1^x\frac{\mathrm{d}t}{t^\alpha}=\frac{x^{1-\alpha}-1}{1-\alpha}$ pour tout $x\geqslant1$.`],
        [T`Quelle est la limite quand $x\to+\infty$ ?`, T`Si $\alpha>1$, $x^{1-\alpha}\to0$ et la limite est $\frac{1}{\alpha-1}$. Si $\alpha<1$, $x^{1-\alpha}\to+\infty$.`, T`Si $\alpha>1$, $x^{1-\alpha}\to0$ : l'intégrale converge et vaut $\frac{1}{\alpha-1}$. Si $\alpha<1$, $x^{1-\alpha}\to+\infty$ : elle diverge.`],
        [T`Et si $\alpha=1$ ?`, T`$\int_1^x\frac{\mathrm{d}t}{t}=\ln x\to+\infty$ : elle diverge.`, T`Si $\alpha=1$, $\int_1^x\frac{\mathrm{d}t}{t}=\ln x\to+\infty$ : elle diverge.`]
      ] },
    { type: "thm", titre: "Exponentielles", colle: T`la nature de $\int_0^{+\infty}e^{-\alpha t}\,\mathrm{d}t$, pour $\alpha$ réel`,
      enonce: T`Soit $\alpha\in\mathbb{R}$. L'intégrale $\int_0^{+\infty}e^{-\alpha t}\,\mathrm{d}t$ converge si et seulement si $\alpha>0$. Elle vaut alors $\frac1\alpha$.`,
      demo: [
        [T`Calcule $\int_0^xe^{-\alpha t}\,\mathrm{d}t$, puis passe à la limite.`, T`Si $\alpha\neq0$, elle vaut $\frac{1-e^{-\alpha x}}{\alpha}$, qui a une limite finie si et seulement si $\alpha>0$. Si $\alpha=0$, elle vaut $x$ et tend vers $+\infty$.`, T`Si $\alpha\neq0$, $\int_0^xe^{-\alpha t}\,\mathrm{d}t=\frac{1-e^{-\alpha x}}{\alpha}$. Si $\alpha>0$, la limite est $\frac1\alpha$. Si $\alpha<0$, elle est égale à $+\infty$. Si $\alpha=0$, l'intégrale vaut $x$, qui tend aussi vers $+\infty$.`]
      ] },
    { type: "prop", titre: "Ce qui se conserve", items: [
      T`<strong>Le début ne compte pas.</strong> Pour $c\geqslant a$, $\int_a^{+\infty}f$ et $\int_c^{+\infty}f$ sont de même nature. Si elles convergent, $\int_a^{+\infty}f=\int_a^cf+\int_c^{+\infty}f$.`,
      T`<strong>La fin tend vers $0$.</strong> Si $\int_a^{+\infty}f$ converge, $\int_x^{+\infty}f\to0$ quand $x\to+\infty$. C'est l'équivalent du reste d'une série.`,
      T`<strong>Linéarité, croissance.</strong> Si deux intégrales convergent, on peut les additionner, les multiplier par une constante et les comparer.`,
      T`<strong>Avec une primitive $F$</strong>, l'intégrale converge si et seulement si $F$ a une limite finie en $+\infty$, et $\int_a^{+\infty}f=\lim_{+\infty}F-F(a)$.`
    ] },
    { type: "prop", fil: ["mp", "pc", "psi"], titre: "Continue par morceaux", items: [
      T`Dans les programmes de MP, MPI, PC et PSI, $f$ peut être seulement <strong>continue par morceaux</strong> : sur chaque segment, elle a un nombre fini de sauts, avec une limite finie de chaque côté. Tout le chapitre reste valable, sauf mention contraire.`
    ] },
    { type: "thm", titre: "Une limite non nulle interdit la convergence", colle: T`si $f$ a une limite $\ell\neq0$ en $+\infty$, $\int_a^{+\infty}f$ diverge`,
      enonce: T`Soit $f$ continue sur $[a\,;\,+\infty[$. Si $f$ a une limite $\ell$ non nulle, finie ou infinie, en $+\infty$, alors $\int_a^{+\infty}f(t)\,\mathrm{d}t$ diverge.`,
      note: T`Mais $f$ peut n'avoir <strong>aucune limite</strong>, et l'intégrale converger quand même.`,
      demo: [
        [T`On peut supposer $\ell>0$. Minore $f$ à partir d'un certain point.`, T`Il existe $m>0$ et $c\geqslant a$ tels que $f(t)\geqslant m$ pour tout $t\geqslant c$.`, T`Quitte à changer $f$ en $-f$, on suppose $\ell>0$ ou $\ell=+\infty$. Il existe alors $m>0$ et $c\geqslant a$ tels que $f(t)\geqslant m$ pour tout $t\geqslant c$.`],
        [T`Minore l'intégrale jusqu'à $x$.`, T`$\int_a^xf\geqslant\int_a^cf+m(x-c)$, qui tend vers $+\infty$.`, T`Pour $x\geqslant c$, $\int_a^xf\geqslant\int_a^cf+m(x-c)$. Ce minorant tend vers $+\infty$ : l'intégrale diverge.`]
      ] },
    { type: "methode", titre: "Calculer avec une primitive",
      texte: T`On vérifie que $f$ est continue sur $[a\,;\,+\infty[$. On cherche une primitive, écrite <strong>en un seul morceau</strong>, puis sa limite.`,
      exemple: T`Calculer $\int_2^{+\infty}\frac{\mathrm{d}t}{t^2-1}$.`,
      etapes: [
        ["Trouver une primitive", T`$\frac{1}{t^2-1}=\frac12\Big(\frac{1}{t-1}-\frac{1}{t+1}\Big)$ : une primitive est $\frac12\ln\frac{t-1}{t+1}$ sur $[2\,;\,+\infty[$.`],
        ["Chercher sa limite", T`$\frac{t-1}{t+1}\to1$, donc la primitive tend vers $0$ : l'intégrale converge.`],
        ["Conclure", T`$\int_2^{+\infty}\frac{\mathrm{d}t}{t^2-1}=0-\frac12\ln\frac13=\frac{\ln3}{2}$.`]
      ] },
    { type: "pieges", items: [
      ["Croire qu'il suffit de tendre vers 0", T`$\frac1t\to0$, et $\int_1^{+\infty}\frac{\mathrm{d}t}{t}$ diverge.`],
      ["Couper en deux intégrales divergentes", T`$\int_1^{+\infty}\Big(\frac1t-\frac{1}{t+1}\Big)\mathrm{d}t$ vaut $\ln2$. Pourtant, ni $\int_1^{+\infty}\frac{\mathrm{d}t}{t}$ ni $\int_1^{+\infty}\frac{\mathrm{d}t}{t+1}$ ne converge. On garde un seul morceau.`],
      ["Manipuler le symbole avant de savoir", T`N'écris $\int_a^{+\infty}f=\ldots$ qu'après avoir justifié la convergence. Avant, travaille avec $\int_a^xf$.`]
    ] }
  ],
  atoi: T`Pour quels réels $\beta$ l'intégrale $\int_e^{+\infty}\frac{\mathrm{d}t}{t\,(\ln t)^\beta}$ converge-t-elle ? Combien vaut-elle alors ?`
},
/* ================================================================== 24.2 */
{
  id: "integrale-intervalle", num: "24.2", titre: "Sur un intervalle quelconque", court: "Autres intervalles", duree: 40,
  accroche: T`$\frac{1}{\sqrt t}$ devient infinie en $0$. Peut-on quand même mesurer l'aire sous sa courbe entre $0$ et $1$ ? Oui, et l'on trouve $2$. Il suffit de partir un peu après $0$, puis de s'en approcher. La règle de Riemann est alors l'inverse de celle de l'infini.`,
  avant: [["Intégrer jusqu'à l'infini", "integrale-infinie"], ["Continuité en un point", "continuite-point"], ["Arcsin, Arccos, Arctan", "reciproques"]],
  vignette: "bordfig",
  blocs: [
    { type: "def", titre: "Une borne à problème, ou deux", figure: "bordfig",
      texte: T`Soit $f$ continue sur $]a\,;\,b]$. L'intégrale $\int_a^bf(t)\,\mathrm{d}t$ <strong>converge</strong> si $\int_x^bf(t)\,\mathrm{d}t$ a une limite finie quand $x\to a$, avec $x>a$. Cette limite est la valeur de l'intégrale. On fait de même en $b$ pour $[a\,;\,b[$. Si $f$ est continue sur $]a\,;\,b[$, on choisit $c\in{]}a\,;\,b[$, et`,
      formule: T`\int_a^bf(t)\,\mathrm{d}t=\int_a^cf(t)\,\mathrm{d}t+\int_c^bf(t)\,\mathrm{d}t`,
      suite: T`converge si et seulement si <strong>les deux</strong> intégrales de droite convergent. Le résultat ne dépend pas du point $c$ choisi. Les bornes $a$ et $b$ peuvent être infinies.` },
    { type: "thm", titre: "Intégrales de Riemann en 0", colle: T`la nature de $\int_0^1\frac{\mathrm{d}t}{t^\alpha}$`,
      enonce: T`Soit $\alpha\in\mathbb{R}$. L'intégrale $\int_0^1\frac{\mathrm{d}t}{t^\alpha}$ converge si et seulement si $\alpha<1$. Elle vaut alors $\frac{1}{1-\alpha}$.`,
      note: T`Plus généralement, pour $a<b$, $\int_a^b\frac{\mathrm{d}t}{(t-a)^\alpha}$ et $\int_a^b\frac{\mathrm{d}t}{(b-t)^\alpha}$ convergent si et seulement si $\alpha<1$.`,
      demo: [
        [T`Si $\alpha\neq1$, calcule $\int_{x}^1\frac{\mathrm{d}t}{t^\alpha}$, pour $0<x\leqslant1$.`, T`$\frac{1-x^{1-\alpha}}{1-\alpha}$.`, T`Si $\alpha\neq1$, $\int_{x}^1\frac{\mathrm{d}t}{t^\alpha}=\frac{1-x^{1-\alpha}}{1-\alpha}$ pour tout $x\in{]}0\,;\,1]$.`],
        [T`Quelle est la limite quand $x\to0$ ?`, T`Si $\alpha<1$, $x^{1-\alpha}\to0$ et la limite est $\frac{1}{1-\alpha}$. Si $\alpha>1$, $x^{1-\alpha}\to+\infty$.`, T`Si $\alpha<1$, $x^{1-\alpha}\to0$ : l'intégrale converge et vaut $\frac{1}{1-\alpha}$. Si $\alpha>1$, $x^{1-\alpha}\to+\infty$ : elle diverge.`],
        [T`Et si $\alpha=1$ ?`, T`$\int_{x}^1\frac{\mathrm{d}t}{t}=-\ln x\to+\infty$.`, T`Si $\alpha=1$, $\int_{x}^1\frac{\mathrm{d}t}{t}=-\ln x\to+\infty$ : elle diverge.`]
      ] },
    { type: "thm", titre: "Une borne finie sans danger", colle: T`si $f$, continue sur $]a\,;\,b]$, a une limite finie en $a$, $\int_a^bf$ converge`,
      enonce: T`Soit $a$ et $b$ <strong>réels</strong>, et $f$ continue sur $]a\,;\,b]$. Si $f$ a une limite finie en $a$, alors $\int_a^bf(t)\,\mathrm{d}t$ converge. C'est l'intégrale ordinaire de $f$ prolongée par continuité en $a$.`,
      note: T`On dit parfois que l'intégrale est « faussement généralisée » en $a$. Exemple : $\int_0^1\frac{\sin t}{t}\,\mathrm{d}t$.`,
      demo: [
        [T`Prolonge $f$ en $a$. Que sait-on de la fonction obtenue, $g$ ?`, T`$g$ est continue sur le segment $[a\,;\,b]$ : elle a une primitive $G$, continue sur $[a\,;\,b]$.`, T`Soit $g$ la fonction $f$ prolongée en $a$ par sa limite. $g$ est continue sur le segment $[a\,;\,b]$, donc elle y a une primitive $G$, qui est continue.`],
        [T`Écris $\int_x^bf$ avec $G$.`, T`$\int_x^bf=G(b)-G(x)\to G(b)-G(a)=\int_a^bg$.`, T`Pour $x\in{]}a\,;\,b]$, $\int_x^bf=G(b)-G(x)$, qui tend vers $G(b)-G(a)=\int_a^bg$ quand $x\to a$.`]
      ] },
    { type: "thm", titre: "Le logarithme en 0", colle: T`$\int_0^1\ln(t)\,\mathrm{d}t=-1$`,
      enonce: T`L'intégrale $\int_0^1\ln(t)\,\mathrm{d}t$ converge et vaut $-1$.`,
      demo: [
        [T`Donne une primitive de $\ln$, puis sa limite en $0$.`, T`$t\ln t-t\to0$ en $0$, par croissances comparées. Donc $\int_{x}^1\ln t\,\mathrm{d}t=-1-(x\ln x-x)\to-1$.`, T`Une primitive de $\ln$ est $t\mapsto t\ln t-t$. Pour $x\in{]}0\,;\,1]$, $\int_{x}^1\ln(t)\,\mathrm{d}t=-1-x\ln x+x$. Comme $x\ln x\to0$ en $0$, la limite est $-1$.`]
      ] },
    { type: "prop", titre: "Deux règles opposées", items: [
      T`En $+\infty$, $\frac{1}{t^\alpha}$ doit être <strong>petite</strong> : $\alpha>1$. En $0$, elle ne doit pas être <strong>trop grande</strong> : $\alpha<1$.`,
      T`$\int_0^{+\infty}\frac{\mathrm{d}t}{t^\alpha}$ diverge donc pour tout $\alpha$.`,
      T`Si $f$ est paire et si $\int_0^{+\infty}f$ converge, $\int_{-\infty}^{+\infty}f=2\int_0^{+\infty}f$. Si $f$ est impaire et si $\int_0^{+\infty}f$ converge, $\int_{-\infty}^{+\infty}f=0$.`
    ] },
    { type: "methode", titre: "Traiter chaque borne séparément",
      texte: T`On cherche où $f$ est continue. Chaque borne où elle ne l'est pas, et chaque borne infinie, donne une limite à étudier. Avec une primitive, on fait les deux limites l'une après l'autre.`,
      exemple: T`Calculer $\int_0^1\frac{\mathrm{d}t}{\sqrt{t(1-t)}}$.`,
      etapes: [
        ["Repérer les bornes", T`$f$ est continue sur $]0\,;\,1[$ et tend vers $+\infty$ en $0$ et en $1$ : il y a deux limites à étudier.`],
        ["Trouver une primitive", T`$t(1-t)=\frac14\big(1-(2t-1)^2\big)$, donc $f(t)=\frac{2}{\sqrt{1-(2t-1)^2}}$. Une primitive est $\arcsin(2t-1)$.`],
        ["Passer aux deux limites", T`Elle tend vers $\frac\pi2$ en $1$ et vers $-\frac\pi2$ en $0$. L'intégrale converge et vaut $\pi$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier une borne cachée à l'intérieur", T`$\int_{-1}^1\frac{\mathrm{d}t}{t^2}$ ne vaut pas $\Big[-\frac1t\Big]_{-1}^{1}=-2$ : $\frac{1}{t^2}$ n'est pas définie en $0$. Il faut couper en $0$, et chaque morceau diverge.`],
      ["Faire tendre les deux bornes ensemble", T`$\int_{-x}^xt\,\mathrm{d}t=0$ pour tout $x$. Pourtant, $\int_{-\infty}^{+\infty}t\,\mathrm{d}t$ diverge, car $\int_0^{+\infty}t\,\mathrm{d}t$ diverge.`],
      ["Appliquer « limite finie » en l'infini", T`Une limite finie rassure en une borne <strong>réelle</strong>. En $+\infty$, une limite non nulle fait au contraire diverger l'intégrale.`]
    ] }
  ],
  atoi: T`Dérive $t\mapsto\arctan\sqrt t$. Déduis-en la valeur de $\int_0^{+\infty}\frac{\mathrm{d}t}{\sqrt t\,(1+t)}$. Combien de bornes as-tu dû étudier ?`
},
/* ================================================================== 24.3 */
{
  id: "integrales-positives", num: "24.3", titre: "Fonctions positives : comparer", court: "Fonctions positives", duree: 35,
  accroche: T`Personne ne sait écrire une primitive de $e^{-t^2}$ avec les fonctions usuelles. On peut pourtant démontrer en deux lignes que $\int_0^{+\infty}e^{-t^2}\,\mathrm{d}t$ converge. Quand une fonction est positive, il suffit de la coincer sous une autre.`,
  avant: [["Intégrer jusqu'à l'infini", "integrale-infinie"], ["Sur un intervalle quelconque", "integrale-intervalle"], ["Séries à termes positifs", "termes-positifs"]],
  vignette: "dominefig",
  blocs: [
    { type: "def", titre: "L'aire ne peut que grandir", figure: "dominefig",
      texte: T`Soit $f$ continue et <strong>positive</strong> sur $[a\,;\,+\infty[$. La fonction $F:x\mapsto\int_a^xf(t)\,\mathrm{d}t$ est croissante. Elle a donc toujours une limite, finie ou égale à $+\infty$ :`,
      formule: T`\int_a^{+\infty}\!f(t)\,\mathrm{d}t\ \text{ converge}\iff F\text{ est majorée}`,
      suite: T`Si l'intégrale diverge, $F(x)\to+\infty$, et l'on écrit parfois $\int_a^{+\infty}f(t)\,\mathrm{d}t=+\infty$. Cette écriture est réservée aux fonctions positives.` },
    { type: "thm", titre: "Comparer deux fonctions positives", colle: T`la comparaison de $\int_a^{+\infty}f$ et de $\int_a^{+\infty}g$ quand $0\leqslant f\leqslant g$`,
      enonce: T`Soit $f$ et $g$ continues sur $[a\,;\,+\infty[$, avec $0\leqslant f\leqslant g$.`,
      liste: [T`Si $\int_a^{+\infty}g$ converge, alors $\int_a^{+\infty}f$ converge, et $0\leqslant\int_a^{+\infty}f\leqslant\int_a^{+\infty}g$.`, T`Si $\int_a^{+\infty}f$ diverge, alors $\int_a^{+\infty}g$ diverge.`],
      demo: [
        [T`Si $\int_a^{+\infty}g$ converge, trouve un majorant de $F(x)=\int_a^xf$ qui ne dépend pas de $x$.`, T`$F(x)\leqslant\int_a^xg\leqslant\int_a^{+\infty}g$, car $g\geqslant0$.`, T`Si $\int_a^{+\infty}g$ converge, alors, pour tout $x\geqslant a$, $\int_a^xf\leqslant\int_a^xg\leqslant\int_a^{+\infty}g$, car $g\geqslant0$.`],
        [T`Conclus, puis traite le second point.`, T`$F$ est croissante et majorée : elle a une limite finie, comprise entre $0$ et $\int_a^{+\infty}g$. Le second point est la contraposée du premier.`, T`$x\mapsto\int_a^xf$ est croissante et majorée : elle a une limite finie, comprise entre $0$ et $\int_a^{+\infty}g$. Le second point est la contraposée du premier.`]
      ] },
    { type: "thm", titre: "Remplacer par un équivalent", colle: T`deux fonctions positives équivalentes en $+\infty$ ont des intégrales de même nature`,
      enonce: T`Soit $f$ et $g$ continues et <strong>positives</strong> sur $[a\,;\,+\infty[$. Si $f(t)\sim g(t)$ en $+\infty$, alors $\int_a^{+\infty}f$ et $\int_a^{+\infty}g$ sont de même nature.`,
      note: T`Même nature, mais pas même valeur : un équivalent en $+\infty$ ne dit rien de ce qui se passe au début.`,
      demo: [
        [T`Traduis l'équivalence par un encadrement.`, T`Il existe $c\geqslant a$ tel que $\frac12g(t)\leqslant f(t)\leqslant\frac32g(t)$ pour tout $t\geqslant c$.`, T`Comme $f\sim g$ avec $g\geqslant0$, il existe $c\geqslant a$ tel que $\frac12g(t)\leqslant f(t)\leqslant\frac32g(t)$ pour tout $t\geqslant c$.`],
        [T`Applique la comparaison dans les deux sens.`, T`Si $\int_c^{+\infty}g$ converge, $\int_c^{+\infty}f$ converge grâce à l'inégalité de droite. La réciproque vient de celle de gauche. Et le début ne compte pas.`, T`D'après l'inégalité de droite, si $\int_c^{+\infty}g$ converge, $\int_c^{+\infty}f$ aussi. D'après celle de gauche, la réciproque est vraie. Remplacer $a$ par $c$ ne change pas la nature des intégrales.`]
      ] },
    { type: "prop", titre: "Aux autres bornes", items: [
      T`Les trois résultats sont vrais sur $]a\,;\,b]$ et sur $[a\,;\,b[$. On compare alors les fonctions <strong>près de la borne étudiée</strong>.`,
      T`Il suffit d'avoir $0\leqslant f\leqslant g$ à partir d'un certain point : le reste est l'intégrale d'une fonction continue sur un segment.`,
      T`Si $f$ est <strong>négative</strong>, on étudie $-f$. L'essentiel est que le signe soit constant près de la borne.`,
      T`Une constante ne change rien : pour $k\neq0$, $\int k\,f$ et $\int f$ sont de même nature.`
    ] },
    { type: "methode", titre: "Majorer sans calculer",
      texte: T`Pour montrer une convergence, on cherche une fonction plus grande dont l'intégrale converge. Pour une divergence, une fonction plus petite dont l'intégrale diverge.`,
      exemple: T`Montrer que $\int_0^{+\infty}e^{-t^2}\,\mathrm{d}t$ converge, et la majorer.`,
      etapes: [
        ["Mettre le début à part", T`$t\mapsto e^{-t^2}$ est continue sur $[0\,;\,+\infty[$. Sur $[0\,;\,1]$, elle est au plus égale à $1$ : l'intégrale y est au plus $1$.`],
        ["Comparer", T`Pour $t\geqslant1$, $t^2\geqslant t$, donc $0\leqslant e^{-t^2}\leqslant e^{-t}$. Or $\int_1^{+\infty}e^{-t}\,\mathrm{d}t=\frac1e$.`],
        ["Conclure", T`L'intégrale converge, et elle est au plus $1+\frac1e<1{,}37$. Sa valeur exacte est à la fiche 24.8.`]
      ] },
    { type: "pieges", items: [
      ["Comparer dans le mauvais sens", T`Savoir que $f\leqslant g$ et que $\int g$ <strong>diverge</strong> n'apprend rien sur $\int f$.`],
      ["Oublier de vérifier le signe", T`$-t\leqslant\frac{1}{t^2}$ sur $[1\,;\,+\infty[$, et pourtant $\int_1^{+\infty}(-t)\,\mathrm{d}t$ diverge. L'hypothèse $0\leqslant f$ est indispensable.`],
      ["Prendre l'équivalent à la mauvaise borne", T`$\frac{1}{t+t^2}\sim\frac1t$ en $0$, mais $\frac{1}{t+t^2}\sim\frac{1}{t^2}$ en $+\infty$. Précise toujours où tu te places.`]
    ] }
  ],
  atoi: T`Soit $p>0$. En comparant $(\ln t)^p$ à $t$, montre que $\int_2^{+\infty}\frac{\mathrm{d}t}{(\ln t)^p}$ diverge, même pour $p=1\,000$.`
},
/* ================================================================== 24.4 */
{
  id: "fonctions-integrables", num: "24.4", titre: "Fonctions intégrables", court: "Intégrables", duree: 40,
  accroche: T`Quand une fonction change de signe sans arrêt, les aires se compensent, et les comparaisons ne marchent plus. On remplace alors $f$ par $|f|$. Si même sans compensation l'aire reste finie, tout va bien : on dit que $f$ est intégrable.`,
  avant: [["Fonctions positives : comparer", "integrales-positives"], ["Convergence absolue", "convergence-absolue"], ["Fonctions à valeurs complexes", "integrale-complexe"]],
  vignette: "balancefig",
  blocs: [
    { type: "def", titre: "Fonction intégrable", figure: "balancefig",
      texte: T`Soit $f$ continue sur un intervalle $I$ de bornes $a$ et $b$, à valeurs réelles ou complexes. L'intégrale $\int_a^bf$ <strong>converge absolument</strong> si $\int_a^b|f(t)|\,\mathrm{d}t$ converge. On dit alors que $f$ est <strong>intégrable</strong> sur $I$ :`,
      formule: T`f\in L^1(I)\iff\int_a^b|f(t)|\,\mathrm{d}t\ \text{ converge}`,
      suite: T`On écrit aussi $\int_If$ pour $\int_a^bf(t)\,\mathrm{d}t$. Si $f$ est positive, « intégrable » et « d'intégrale convergente » veulent dire la même chose.` },
    { type: "thm", titre: "Converger absolument suffit", colle: "une intégrale qui converge absolument converge",
      enonce: T`Si $f$ est intégrable sur $I$, alors $\int_If$ converge.`,
      demo: [
        [T`Suppose $f$ réelle. Fabrique avec $f$ et $|f|$ une fonction positive, facile à majorer.`, T`$0\leqslant f+|f|\leqslant2|f|$, donc $\int_I(f+|f|)$ converge.`, T`Supposons $f$ réelle. On a $0\leqslant f+|f|\leqslant2|f|$, et $\int_I2|f|$ converge : par comparaison, $\int_I(f+|f|)$ converge.`],
        [T`Retrouve $f$.`, T`$f=(f+|f|)-|f|$ est la différence de deux fonctions dont les intégrales convergent.`, T`Comme $f=(f+|f|)-|f|$, $\int_If$ converge par linéarité.`],
        [T`Et si $f$ est à valeurs complexes ?`, T`$|\mathrm{Re}(f)|\leqslant|f|$ et $|\mathrm{Im}(f)|\leqslant|f|$ : les parties réelle et imaginaire sont intégrables.`, T`Si $f$ est à valeurs complexes, $|\mathrm{Re}(f)|\leqslant|f|$ et $|\mathrm{Im}(f)|\leqslant|f|$. Les parties réelle et imaginaire sont donc intégrables, et leurs intégrales convergent.`]
      ] },
    { type: "thm", titre: "L'espace des fonctions intégrables", colle: T`l'inégalité $\left|\int_If\right|\leqslant\int_I|f|$, et la stabilité de $L^1(I)$`,
      enonce: T`L'ensemble $L^1(I)$ des fonctions intégrables sur $I$ est un espace vectoriel. Si $f\in L^1(I)$, alors $\left|\int_If\right|\leqslant\int_I|f|$.`,
      demo: [
        [T`Pour $f$ et $g$ intégrables et $\lambda$ un scalaire, majore $|\lambda f+g|$.`, T`$|\lambda f+g|\leqslant|\lambda|\,|f|+|g|$, dont l'intégrale converge.`, T`La fonction nulle est intégrable. Soit $f,g\in L^1(I)$ et $\lambda$ un scalaire. $|\lambda f+g|\leqslant|\lambda|\,|f|+|g|$, dont l'intégrale converge. Par comparaison, $\lambda f+g\in L^1(I)$.`],
        [T`Sur un segment $[x\,;\,y]\subset I$, que sait-on ? Passe ensuite à la limite.`, T`$\left|\int_x^yf\right|\leqslant\int_x^y|f|$. On fait tendre $x$ et $y$ vers les bornes de $I$.`, T`Pour $x<y$ dans $I$, $\left|\int_x^yf\right|\leqslant\int_x^y|f|$. Les deux intégrales convergent : on fait tendre $x$ et $y$ vers les bornes de $I$, et l'inégalité large passe à la limite.`]
      ] },
    { type: "thm", titre: "Positive, continue et d'intégrale nulle", colle: T`si $f$ est continue, positive et d'intégrale nulle sur $I$, alors $f=0$`,
      enonce: T`Soit $f$ <strong>continue</strong>, positive et intégrable sur $I$. Si $\int_If=0$, alors $f$ est nulle sur $I$.`,
      demo: [
        [T`Prends un segment $[x\,;\,y]\subset I$. Que vaut $\int_x^yf$ ?`, T`$0\leqslant\int_x^yf\leqslant\int_If=0$, car $f\geqslant0$.`, T`Soit $[x\,;\,y]$ un segment contenu dans $I$. Comme $f\geqslant0$, $0\leqslant\int_x^yf\leqslant\int_If=0$.`],
        [T`Conclus avec le résultat connu sur un segment.`, T`$f$ est continue, positive et d'intégrale nulle sur $[x\,;\,y]$ : elle y est nulle. Tout point de $I$ est dans un tel segment.`, T`$f$ est continue, positive et d'intégrale nulle sur ce segment : elle y est nulle. Tout point de $I$ appartient à un tel segment, donc $f=0$ sur $I$.`]
      ] },
    { type: "prop", titre: "Et les produits ?", items: [
      T`Si $f$ est intégrable et si $g$ est continue et <strong>bornée</strong> sur $I$, alors $fg$ est intégrable : $|fg|\leqslant M|f|$.`,
      T`Si $f^2$ et $g^2$ sont intégrables, avec $f$ et $g$ réelles, alors $fg$ est intégrable : $|fg|\leqslant\frac{f^2+g^2}{2}$.`,
      T`Un produit de deux fonctions intégrables n'est <strong>pas toujours</strong> intégrable. Sur $]0\,;\,1]$, $\frac{1}{\sqrt t}$ est intégrable, mais son carré $\frac1t$ ne l'est pas.`
    ] },
    { type: "thm", titre: "Pour aller plus loin : converger sans converger absolument",
      enonce: T`L'intégrale $\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ converge, mais $t\mapsto\frac{\sin t}{t}$ n'est pas intégrable sur $[1\,;\,+\infty[$.`,
      note: T`L'étude de ces intégrales n'est pas un objectif des programmes. Cet exemple est à connaître, pour ne pas confondre les deux notions.`,
      demo: [
        [T`Intègre $\int_1^x\frac{\sin t}{t}\,\mathrm{d}t$ par parties, en dérivant $\frac1t$.`, T`Elle vaut $\cos1-\frac{\cos x}{x}-\int_1^x\frac{\cos t}{t^2}\,\mathrm{d}t$.`, T`Par parties, $\int_1^x\frac{\sin t}{t}\,\mathrm{d}t=\cos1-\frac{\cos x}{x}-\int_1^x\frac{\cos t}{t^2}\,\mathrm{d}t$.`],
        [T`Chaque terme a-t-il une limite ?`, T`$\frac{\cos x}{x}\to0$. Et $\frac{|\cos t|}{t^2}\leqslant\frac{1}{t^2}$ : la dernière intégrale converge absolument.`, T`$\frac{\cos x}{x}\to0$ et, comme $\frac{|\cos t|}{t^2}\leqslant\frac{1}{t^2}$, la dernière intégrale converge absolument. Donc $\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ converge.`],
        [T`Pour $\frac{|\sin t|}{t}$, minore $|\sin t|$ par une fonction plus facile à intégrer.`, T`$|\sin t|\geqslant\sin^2t=\frac{1-\cos(2t)}{2}$.`, T`Par ailleurs, $|\sin t|\leqslant1$, donc $|\sin t|\geqslant\sin^2t=\frac{1-\cos(2t)}{2}$, et $\frac{|\sin t|}{t}\geqslant\frac{1}{2t}-\frac{\cos(2t)}{2t}$.`],
        [T`Conclus.`, T`$\int_1^{+\infty}\frac{\cos(2t)}{t}\,\mathrm{d}t$ converge, par parties comme au début, mais $\int_1^{+\infty}\frac{\mathrm{d}t}{2t}$ diverge.`, T`Comme au début, $\int_1^{+\infty}\frac{\cos(2t)}{2t}\,\mathrm{d}t$ converge. Mais $\int_1^{+\infty}\frac{\mathrm{d}t}{2t}$ diverge. Donc $\int_1^x\frac{|\sin t|}{t}\,\mathrm{d}t\to+\infty$ : la fonction n'est pas intégrable.`]
      ] },
    { type: "methode", titre: "Majorer la valeur absolue, puis calculer",
      texte: T`On majore $|f|$ par une fonction positive d'intégrale convergente. La convergence est acquise, et l'on peut calculer sans crainte. Avec $\cos$ ou $\sin$, l'exponentielle complexe évite deux intégrations par parties.`,
      exemple: T`Calculer $\int_0^{+\infty}e^{-t}\cos t\,\mathrm{d}t$ et $\int_0^{+\infty}e^{-t}\sin t\,\mathrm{d}t$.`,
      etapes: [
        ["Justifier la convergence", T`Soit $f(t)=e^{-t}e^{it}$. $|f(t)|=e^{-t}$, et $\int_0^{+\infty}e^{-t}\,\mathrm{d}t$ converge : $f$ est intégrable.`],
        ["Calculer avec une primitive", T`Une primitive de $e^{(-1+i)t}$ est $\frac{e^{(-1+i)t}}{-1+i}$. Son module est $\frac{e^{-t}}{\sqrt2}$, qui tend vers $0$. Donc $\int_0^{+\infty}f=\frac{1}{1-i}=\frac{1+i}{2}$.`],
        ["Séparer", T`On prend les parties réelle et imaginaire : les deux intégrales valent $\frac12$.`]
      ] },
    { type: "pieges", items: [
      [T`Confondre $\left|\int f\right|$ et $\int|f|$`, T`Avec $f(t)=\sin t$ sur $[0\,;\,2\pi]$, la première vaut $0$ et la seconde vaut $4$.`],
      ["Conclure trop vite à la divergence", T`Si $\int|f|$ diverge, $f$ n'est pas intégrable, mais $\int f$ peut converger.`],
      ["Croire qu'une fonction intégrable est bornée, ou tend vers 0", T`$\frac{1}{\sqrt t}$ est intégrable sur $]0\,;\,1]$ sans être bornée. Et une fonction peut être intégrable sur $[0\,;\,+\infty[$ avec des pics de hauteur $1$, de plus en plus fins.`]
    ] }
  ],
  atoi: T`La fonction $t\mapsto\frac{\sin t}{t\sqrt t}$ est-elle intégrable sur $]0\,;\,+\infty[$ ? Étudie $0$ et $+\infty$ séparément : l'argument n'est pas le même.`
},
/* ================================================================== 24.5 */
{
  id: "etudier-integrabilite", num: "24.5", titre: "Étudier une intégrale, borne par borne", court: "Borne par borne", duree: 45,
  accroche: T`Aux concours, la question est presque toujours la même : « Montrer que cette fonction est intégrable. » Elle demande de la méthode, pas de l'inspiration. On fait la liste des bornes, on regarde ce qui se passe en chacune, et on compare à une puissance.`,
  avant: [["Fonctions intégrables", "fonctions-integrables"], ["Fonctions équivalentes", "equivalents"], ["Négligeable, dominée", "negligeable"]],
  vignette: "bornesfig",
  blocs: [
    { type: "def", titre: "Les fonctions de référence", figure: "bornesfig",
      texte: T`Pour étudier l'intégrabilité en une borne, on compare à une fonction dont on connaît la réponse. Pour $\alpha$ réel :`,
      formule: [T`t\mapsto\frac{1}{t^\alpha}\text{ est intégrable en }+\infty\iff\alpha>1`, T`t\mapsto\frac{1}{t^\alpha}\text{ est intégrable en }0\iff\alpha<1`],
      suite: T`De plus, $e^{-\alpha t}$ est intégrable en $+\infty$ si et seulement si $\alpha>0$, et $\ln t$ est intégrable en $0$. « Intégrable en $+\infty$ » veut dire : sur $[c\,;\,+\infty[$, pour un $c$ assez grand. De même en $0$, sur $]0\,;\,c]$.` },
    { type: "thm", titre: "Comparer près d'une borne", colle: T`si $f=O(g)$ en $+\infty$ et si $g$ est intégrable, $f$ est intégrable`,
      enonce: T`Soit $f$ et $g$ continues sur $[a\,;\,+\infty[$.`,
      liste: [T`Si $f=O(g)$ en $+\infty$ et si $g$ est intégrable, alors $f$ est intégrable. C'est vrai en particulier si $f=o(g)$.`, T`Si $f\sim g$ en $+\infty$, alors $f$ est intégrable <strong>si et seulement si</strong> $g$ l'est.`],
      note: T`Mêmes énoncés sur $]a\,;\,b]$ et sur $[a\,;\,b[$, avec une comparaison en la borne étudiée. Il n'y a plus de condition de signe : on compare des valeurs absolues.`,
      demo: [
        [T`Traduis $f=O(g)$.`, T`Il existe $M\geqslant0$ et $c\geqslant a$ tels que $|f(t)|\leqslant M|g(t)|$ pour $t\geqslant c$.`, T`Si $f=O(g)$ en $+\infty$, il existe $M\geqslant0$ et $c\geqslant a$ tels que $|f(t)|\leqslant M|g(t)|$ pour tout $t\geqslant c$.`],
        [T`Conclus pour le premier point.`, T`$\int_c^{+\infty}|g|$ converge, donc $\int_c^{+\infty}|f|$ aussi. Sur $[a\,;\,c]$, $|f|$ est continue.`, T`$\int_c^{+\infty}M|g|$ converge, donc, par comparaison de fonctions positives, $\int_c^{+\infty}|f|$ aussi. Comme $|f|$ est continue sur $[a\,;\,c]$, $f$ est intégrable.`],
        [T`Et si $f\sim g$ ?`, T`Alors $f=O(g)$ et $g=O(f)$ : on applique le premier point deux fois.`, T`Si $f\sim g$, alors $f=O(g)$ et $g=O(f)$. Le premier point, appliqué dans les deux sens, donne l'équivalence.`]
      ] },
    { type: "prop", titre: "Poser les questions dans cet ordre", items: [
      T`<strong>1. Où $f$ est-elle continue ?</strong> Fais la liste des bornes à étudier. Coupe s'il y a un point interdit à l'intérieur.`,
      T`<strong>2. En une borne réelle, $f$ a-t-elle une limite finie ?</strong> Si oui, cette borne est réglée.`,
      T`<strong>3. Peut-on trouver un équivalent ?</strong> S'il est de la forme $\frac{k}{t^\alpha}$, la règle de Riemann conclut.`,
      T`<strong>4. Y a-t-il une exponentielle ou un logarithme ?</strong> En $+\infty$, cherche $\alpha>1$ tel que $t^\alpha f(t)\to0$. En $0$, cherche $\alpha<1$.`,
      T`<strong>5. Conclus</strong> : $f$ est intégrable si elle l'est en <strong>chaque</strong> borne.`
    ] },
    { type: "thm", titre: "Quand un logarithme s'en mêle", colle: T`la nature de $\int_2^{+\infty}\frac{(\ln t)^\beta}{t^\alpha}\,\mathrm{d}t$ pour $\alpha\neq1$`,
      enonce: T`Soit $\alpha$ et $\beta$ réels. Sur $[2\,;\,+\infty[$, la fonction $t\mapsto\frac{(\ln t)^\beta}{t^\alpha}$ est intégrable si $\alpha>1$, et ne l'est pas si $\alpha<1$.`,
      note: T`Un logarithme ne change donc la réponse que si $\alpha=1$. On cherche alors une primitive : $\frac{(\ln t)^\beta}{t}$ est de la forme $u'u^\beta$. En $0$, la règle est la même, avec $\alpha<1$ pour l'intégrabilité.`,
      demo: [
        [T`Si $\alpha>1$, choisis $\gamma$ entre $1$ et $\alpha$. Que devient $t^\gamma f(t)$ ?`, T`$t^\gamma f(t)=\frac{(\ln t)^\beta}{t^{\alpha-\gamma}}\to0$ par croissances comparées : $f(t)=o\Big(\frac{1}{t^\gamma}\Big)$ avec $\gamma>1$.`, T`Soit $f(t)=\frac{(\ln t)^\beta}{t^\alpha}$. Si $\alpha>1$, soit $\gamma$ tel que $1<\gamma<\alpha$. Alors $t^\gamma f(t)=\frac{(\ln t)^\beta}{t^{\alpha-\gamma}}\to0$ par croissances comparées. Donc $f(t)=o\Big(\frac{1}{t^\gamma}\Big)$ avec $\gamma>1$ : $f$ est intégrable.`],
        [T`Si $\alpha<1$, compare $f(t)$ à $\frac1t$.`, T`$t\,f(t)=t^{1-\alpha}(\ln t)^\beta\to+\infty$, donc $f(t)\geqslant\frac1t$ à partir d'un certain point.`, T`Si $\alpha<1$, $t\,f(t)=t^{1-\alpha}(\ln t)^\beta\to+\infty$. À partir d'un certain point, $f(t)\geqslant\frac1t$, qui n'est pas intégrable en $+\infty$ : $f$ ne l'est pas non plus.`]
      ] },
    { type: "methode", titre: "Rédiger une étude complète",
      texte: T`On rédige une phrase par borne. À chaque fois : où l'on se place, à quoi l'on compare, pourquoi la référence est intégrable ou non.`,
      exemple: T`Pour quels réels $x$ la fonction $f:t\mapsto t^{x-1}e^{-t}$ est-elle intégrable sur $]0\,;\,+\infty[$ ?`,
      etapes: [
        ["Continuité", T`$f$ est continue et positive sur $]0\,;\,+\infty[$ : on étudie $0$ et $+\infty$.`],
        [T`En $+\infty$`, T`$t^2f(t)=t^{x+1}e^{-t}\to0$ par croissances comparées. Donc $f(t)=o\Big(\frac{1}{t^2}\Big)$ : $f$ est intégrable en $+\infty$, pour tout $x$.`],
        [T`En $0$`, T`$e^{-t}\to1$, donc $f(t)\sim t^{x-1}=\frac{1}{t^{1-x}}$ : $f$ est intégrable en $0$ si et seulement si $1-x<1$, c'est-à-dire $x>0$.`],
        ["Conclusion", T`$f$ est intégrable sur $]0\,;\,+\infty[$ si et seulement si $x>0$.`]
      ] },
    { type: "pieges", items: [
      ["N'étudier qu'une borne", T`$\frac{1}{t^2}$ est intégrable en $+\infty$, mais pas sur $]0\,;\,+\infty[$ : elle ne l'est pas en $0$.`],
      ["Mélanger les deux règles de Riemann", T`En $+\infty$, il faut $\alpha>1$. En $0$, il faut $\alpha<1$. En cas de doute, pense à $\frac{1}{\sqrt t}$ : son aire est finie du côté de $0$.`],
      [T`Écrire $f(t)\sim0$, ou « $f=o\Big(\frac1t\Big)$ donc intégrable »`, T`$\frac{1}{t\ln t}=o\Big(\frac1t\Big)$, et elle n'est pas intégrable en $+\infty$. Il faut comparer à une fonction intégrable.`]
    ] }
  ],
  atoi: T`Soit $a$ et $b$ réels, avec $b>0$. À quelles conditions la fonction $t\mapsto\frac{t^a}{1+t^b}$ est-elle intégrable sur $]0\,;\,+\infty[$ ?`
},
/* ================================================================== 24.6 */
{
  id: "ipp-generalisee", num: "24.6", titre: "Intégrer par parties jusqu'à la borne", court: "Par parties", duree: 40,
  accroche: T`$\int_0^{+\infty}t^{10}e^{-t}\,\mathrm{d}t$ vaut $3\,628\,800$, c'est-à-dire $10!$. Une intégrale qui calcule des factorielles : c'est l'intégration par parties, répétée dix fois, qui fait le travail. Il faut seulement surveiller le crochet.`,
  avant: [["Intégration par parties, changement de variable", "ipp"], ["Étudier une intégrale, borne par borne", "etudier-integrabilite"], ["Suites d'intégrales", "suites-integrales"]],
  vignette: "factorielfig",
  blocs: [
    { type: "def", titre: "Le crochet est une différence de limites", figure: "factorielfig",
      texte: T`Soit $u$ et $v$ de classe $C^1$ sur $]a\,;\,b[$, où $a$ et $b$ peuvent être infinis. Si le produit $uv$ a une limite finie en $a$ et en $b$, on pose`,
      formule: T`\big[u(t)v(t)\big]_a^b=\lim_{t\to b}u(t)v(t)-\lim_{t\to a}u(t)v(t)`,
      suite: T`Sur la figure, on suit l'aire sous la courbe de $t^ne^{-t}$. Elle tend vers $n!$.` },
    { type: "thm", titre: "Intégration par parties", colle: "l'intégration par parties sur un intervalle quelconque",
      enonce: T`Soit $u$ et $v$ de classe $C^1$ sur $]a\,;\,b[$. Si $uv$ a une limite <strong>finie</strong> en $a$ et en $b$, alors $\int_a^bu'v$ et $\int_a^buv'$ sont de même nature et, si elles convergent, $\int_a^bu'(t)v(t)\,\mathrm{d}t=\big[u(t)v(t)\big]_a^b-\int_a^bu(t)v'(t)\,\mathrm{d}t$.`,
      note: T`Cette démonstration n'est pas exigible. Elle montre pourtant la bonne façon de rédiger en cas de doute : sur un segment d'abord.`,
      demo: [
        [T`Écris la formule sur un segment $[x\,;\,y]$ contenu dans $]a\,;\,b[$.`, T`$\int_x^yu'v=u(y)v(y)-u(x)v(x)-\int_x^yuv'$.`, T`Soit $a<x<y<b$. Sur le segment $[x\,;\,y]$, $\int_x^yu'v=u(y)v(y)-u(x)v(x)-\int_x^yuv'$.`],
        [T`Que se passe-t-il quand $y\to b$, puis quand $x\to a$ ?`, T`$u(y)v(y)$ a une limite finie : l'une des intégrales a une limite finie si et seulement si l'autre en a une. De même en $a$.`, T`Quand $y\to b$, $u(y)v(y)$ a une limite finie. Donc $\int_x^yu'v$ a une limite finie si et seulement si $\int_x^yuv'$ en a une. Il en va de même quand $x\to a$. Si elles convergent, l'égalité s'obtient en passant à la limite.`]
      ] },
    { type: "thm", titre: "Une intégrale qui vaut une factorielle", colle: T`$\int_0^{+\infty}t^ne^{-t}\,\mathrm{d}t=n!$`,
      enonce: T`Pour tout $n\in\mathbb{N}$, $\int_0^{+\infty}t^ne^{-t}\,\mathrm{d}t$ converge et vaut $n!$.`,
      demo: [
        [T`Pourquoi cette intégrale $I_n$ converge-t-elle ?`, T`La fonction est continue sur $[0\,;\,+\infty[$, et $t^2\times t^ne^{-t}\to0$ en $+\infty$.`, T`Soit $f_n(t)=t^ne^{-t}$, continue sur $[0\,;\,+\infty[$. $t^2f_n(t)\to0$ en $+\infty$, donc $f_n$ est intégrable. On note $I_n$ son intégrale.`],
        [T`Intègre $I_{n+1}$ par parties. Que vaut le crochet ?`, T`On dérive $t^{n+1}$ et on primitive $e^{-t}$ en $-e^{-t}$. Le crochet $\big[-t^{n+1}e^{-t}\big]_0^{+\infty}$ est nul. Il reste $I_{n+1}=(n+1)I_n$.`, T`On dérive $t^{n+1}$ et on primitive $e^{-t}$ en $-e^{-t}$. Le produit $-t^{n+1}e^{-t}$ tend vers $0$ en $0$ et en $+\infty$. Donc $I_{n+1}=(n+1)\int_0^{+\infty}t^ne^{-t}\,\mathrm{d}t=(n+1)I_n$.`],
        [T`Conclus.`, T`$I_0=1$, donc $I_n=n!$ par récurrence.`, T`Comme $I_0=1$, on obtient $I_n=n!$ par récurrence.`]
      ] },
    { type: "prop", titre: "Bien choisir la primitive", items: [
      T`On peut prendre <strong>n'importe quelle primitive</strong> $u$ de $u'$ : on choisit celle qui donne au crochet une limite finie.`,
      T`Exemple : pour $\int_0^{+\infty}\frac{1-\cos t}{t^2}\,\mathrm{d}t$, on prend $u(t)=-\frac1t$. Elle est infinie en $0$, mais $1-\cos t\sim\frac{t^2}{2}$ : le produit tend vers $0$ en $0$, et aussi en $+\infty$.`,
      T`Exemple : pour $\int_0^1\ln(1-t)\,\mathrm{d}t$, on primitive $1$ en $t-1$, et non en $t$. Le crochet $\big[(t-1)\ln(1-t)\big]_0^1$ est alors nul, et l'intégrale vaut $-1$.`
    ] },
    { type: "methode", titre: "Vérifier le crochet, puis conclure",
      texte: T`On écrit $u$, $v$, leurs dérivées, et le produit $uv$. On cherche ses deux limites. Si elles sont finies, le théorème donne à la fois la convergence et la valeur.`,
      exemple: T`Calculer $\int_0^{+\infty}\ln\Big(1+\frac{1}{t^2}\Big)\mathrm{d}t$.`,
      etapes: [
        ["Choisir", T`$v(t)=\ln\Big(1+\frac{1}{t^2}\Big)$, de dérivée $v'(t)=-\frac{2}{t(t^2+1)}$, et $u(t)=t$, de dérivée $1$.`],
        ["Étudier le crochet", T`En $+\infty$, $t\ln\Big(1+\frac{1}{t^2}\Big)\sim\frac1t\to0$. En $0$, $t\ln\Big(1+\frac{1}{t^2}\Big)=t\ln(1+t^2)-2t\ln t\to0$.`],
        ["Conclure", T`$\int_0^{+\infty}u(t)v'(t)\,\mathrm{d}t=-\int_0^{+\infty}\frac{2\,\mathrm{d}t}{1+t^2}=-\pi$ converge. Donc l'intégrale cherchée converge, et vaut $0-(-\pi)=\pi$.`]
      ] },
    { type: "pieges", items: [
      ["Écrire un crochet infini", T`Si $uv$ n'a pas de limite finie, on n'a pas le droit d'écrire la formule. On change de primitive, ou l'on travaille sur un segment.`],
      ["Croire que le crochet est toujours nul", T`Dans $\int_1^{+\infty}\frac{\ln t}{t^2}\,\mathrm{d}t$, il l'est. Dans $\int_1^{+\infty}te^{-t}\,\mathrm{d}t$, il vaut $\frac1e$.`],
      ["Conclure à une divergence parce que le crochet diverge", T`Un crochet infini ne dit rien de l'intégrale. Il dit seulement que ce découpage ne convient pas.`]
    ] }
  ],
  atoi: T`Soit $J_n=\int_0^1(\ln t)^n\,\mathrm{d}t$. Montre que $J_n$ converge, trouve une relation entre $J_{n+1}$ et $J_n$, puis calcule $J_n$.`
},
/* ================================================================== 24.7 */
{
  id: "changement-generalise", num: "24.7", titre: "Changer de variable jusqu'à la borne", court: "Changer de variable", duree: 40,
  accroche: T`Poser $u=\frac1t$ transforme l'infini en $0$. Une question difficile à un bout devient parfois une question facile à l'autre. Et si le changement renvoie la même intégrale au signe près, on connaît sa valeur sans avoir cherché de primitive.`,
  avant: [["Intégration par parties, changement de variable", "ipp"], ["Sur un intervalle quelconque", "integrale-intervalle"], ["Étudier une intégrale, borne par borne", "etudier-integrabilite"]],
  vignette: "deformefig",
  blocs: [
    { type: "def", titre: "La même aire, vue autrement", figure: "deformefig",
      texte: T`Changer de variable, c'est étirer ou resserrer l'axe horizontal, et ajuster la hauteur pour garder la même aire. Avec $u=\varphi(t)$ et $\mathrm{d}u=\varphi'(t)\,\mathrm{d}t$ :`,
      formule: T`\int_\alpha^\beta f\big(\varphi(t)\big)\,\varphi'(t)\,\mathrm{d}t=\int_a^bf(u)\,\mathrm{d}u`,
      suite: T`Les nouvelles bornes sont les <strong>limites</strong> de $\varphi$ aux anciennes : $a=\lim_\alpha\varphi$ et $b=\lim_\beta\varphi$. Elles peuvent être infinies.` },
    { type: "thm", titre: "Changement de variable", colle: "le changement de variable sur un intervalle quelconque",
      enonce: T`Soit $f$ continue sur $]a\,;\,b[$, et $\varphi:{]}\alpha\,;\,\beta[{}\to{]}a\,;\,b[$ <strong>bijective</strong>, strictement croissante et de classe $C^1$. Alors $\int_a^bf(u)\,\mathrm{d}u$ et $\int_\alpha^\beta f\big(\varphi(t)\big)\varphi'(t)\,\mathrm{d}t$ sont de même nature et, si elles convergent, elles sont égales.`,
      note: T`Si $\varphi$ est strictement décroissante, les bornes arrivent dans l'ordre inverse : $\int_\alpha^\beta f\big(\varphi(t)\big)\varphi'(t)\,\mathrm{d}t=\int_b^af(u)\,\mathrm{d}u$. Démonstration non exigible.`,
      demo: [
        [T`Écris la formule sur un segment $[x\,;\,y]\subset{]}\alpha\,;\,\beta[$.`, T`$\int_x^yf\big(\varphi(t)\big)\varphi'(t)\,\mathrm{d}t=\int_{\varphi(x)}^{\varphi(y)}f(u)\,\mathrm{d}u$.`, T`Pour $\alpha<x<y<\beta$, le changement de variable sur un segment donne $\int_x^yf\big(\varphi(t)\big)\varphi'(t)\,\mathrm{d}t=\int_{\varphi(x)}^{\varphi(y)}f(u)\,\mathrm{d}u$.`],
        [T`Que devient $\varphi(y)$ quand $y\to\beta$ ? Et réciproquement ?`, T`$\varphi$ est une bijection croissante et continue : $\varphi(y)\to b$ quand $y\to\beta$, et $\varphi^{-1}(z)\to\beta$ quand $z\to b$.`, T`$\varphi$ est une bijection croissante et continue : $\varphi(y)\to b$ quand $y\to\beta$, et $\varphi^{-1}(z)\to\beta$ quand $z\to b$. L'une des intégrales a donc une limite finie quand $y\to\beta$ si et seulement si l'autre en a une quand $z\to b$, et ces limites sont égales. De même à l'autre borne.`]
      ] },
    { type: "thm", titre: T`Riemann en $0$, déduit de Riemann en $+\infty$`, colle: T`la nature de $\int_0^1\frac{\mathrm{d}t}{t^\alpha}$, déduite de celle de $\int_1^{+\infty}\frac{\mathrm{d}u}{u^\beta}$`,
      enonce: T`Pour tout réel $\alpha$, $\int_0^1\frac{\mathrm{d}t}{t^\alpha}$ et $\int_1^{+\infty}\frac{\mathrm{d}u}{u^{2-\alpha}}$ sont de même nature et, si elles convergent, elles sont égales.`,
      note: T`On retrouve la règle : $2-\alpha>1$ équivaut à $\alpha<1$. Les deux règles de Riemann n'en font qu'une.`,
      demo: [
        [T`Pose $t=\frac1u$. Que deviennent $\mathrm{d}t$ et les bornes ?`, T`$\mathrm{d}t=-\frac{\mathrm{d}u}{u^2}$. Quand $t\to0$, $u\to+\infty$, et $t=1$ donne $u=1$.`, T`L'application $u\mapsto\frac1u$ est une bijection de classe $C^1$, strictement décroissante, de $[1\,;\,+\infty[$ sur $]0\,;\,1]$, et $\mathrm{d}t=-\frac{\mathrm{d}u}{u^2}$.`],
        [T`Écris la nouvelle intégrale.`, T`$\frac{1}{t^\alpha}=u^\alpha$. Le signe moins remet les bornes dans l'ordre : $\int_1^{+\infty}u^\alpha\frac{\mathrm{d}u}{u^2}$.`, T`Comme $\frac{1}{t^\alpha}=u^\alpha$, $\int_0^1\frac{\mathrm{d}t}{t^\alpha}$ devient $\int_{+\infty}^1u^\alpha\Big(-\frac{\mathrm{d}u}{u^2}\Big)=\int_1^{+\infty}\frac{\mathrm{d}u}{u^{2-\alpha}}$.`]
      ] },
    { type: "prop", titre: "Les changements qui servent souvent", items: [
      T`$u=\frac1t$ échange $0$ et $+\infty$. À essayer quand $1+t^2$ ou $\ln t$ apparaît.`,
      T`$u=\sqrt t$, donc $t=u^2$ et $\mathrm{d}t=2u\,\mathrm{d}u$ : il fait disparaître les racines.`,
      T`$u=e^t$, ou $u=\ln t$ : il transforme une fraction en $e^t$ en fraction rationnelle.`,
      T`$u=\lambda t$, avec $\lambda>0$ : il fait sortir un paramètre. Par exemple, $\int_0^{+\infty}t^ne^{-\lambda t}\,\mathrm{d}t=\frac{n!}{\lambda^{n+1}}$.`,
      T`Pour ces changements usuels, on n'a pas besoin de justifier la bijection en détail. On dit seulement ce que l'on pose.`
    ] },
    { type: "methode", titre: "Faire revenir l'intégrale de départ",
      texte: T`On justifie la convergence, on change de variable, et l'on compare la nouvelle intégrale à l'ancienne. Si $I=-I$, alors $I=0$. Si leur somme est simple, on calcule $2I$.`,
      exemple: T`Calculer $I=\int_0^{+\infty}\frac{\ln t}{1+t^2}\,\mathrm{d}t$.`,
      etapes: [
        ["Convergence", T`En $0$, $\frac{\ln t}{1+t^2}\sim\ln t$, intégrable. En $+\infty$, $t^{\frac32}\times\frac{\ln t}{1+t^2}\to0$ : intégrable.`],
        ["Changer de variable", T`Avec $u=\frac1t$, $\ln t=-\ln u$ et $\frac{\mathrm{d}t}{1+t^2}$ devient $-\frac{\mathrm{d}u}{u^2+1}$. Les bornes s'échangent : $I=\int_0^{+\infty}\frac{-\ln u}{1+u^2}\,\mathrm{d}u$.`],
        ["Conclure", T`$I=-I$, donc $I=0$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier de changer $\mathrm{d}t$`, T`Avec $t=u^2$, $\mathrm{d}t=2u\,\mathrm{d}u$. Remplacer seulement $t$ par $u^2$ change l'aire.`],
      ["Utiliser une fonction qui n'est pas bijective", T`$u=t^2$ n'est pas bijective sur $\mathbb{R}$. On coupe en $0$, ou l'on utilise la parité.`],
      ["Conclure avant d'avoir la convergence", T`$I=-I$ ne donne $I=0$ que si $I$ existe. Pour $\int_0^{+\infty}\frac{\ln t}{t}\,\mathrm{d}t$, $u=\frac1t$ donne aussi $-I$, et l'intégrale diverge.`]
    ] }
  ],
  atoi: T`Calcule $\int_0^{+\infty}e^{-\sqrt t}\,\mathrm{d}t$, puis $\int_0^{+\infty}e^{-\sqrt[3]t}\,\mathrm{d}t$. Que devine-t-on pour $\int_0^{+\infty}e^{-\sqrt[n]t}\,\mathrm{d}t$ ?`
},
/* ================================================================== 24.8 */
{
  id: "integrale-gauss", num: "24.8", titre: "L'intégrale de Gauss et ses voisines", court: "Gauss", duree: 45,
  accroche: T`La courbe en cloche est partout : tailles, erreurs de mesure, bruit d'un signal. Elle n'a pas de primitive usuelle, et pourtant l'aire totale sous $e^{-t^2}$ se calcule exactement. Elle vaut $\sqrt\pi$. Que vient faire $\pi$ ici ? Les intégrales de Wallis le savent.`,
  avant: [["Suites d'intégrales", "suites-integrales"], ["Fonctions positives : comparer", "integrales-positives"], ["Changer de variable jusqu'à la borne", "changement-generalise"]],
  vignette: "gaussfig",
  blocs: [
    { type: "def", titre: "L'intégrale de Gauss", figure: "gaussfig",
      texte: T`La fonction $t\mapsto e^{-t^2}$ est intégrable sur $\mathbb{R}$. On montre plus bas que`,
      formule: [T`\int_0^{+\infty}e^{-t^2}\,\mathrm{d}t=\frac{\sqrt\pi}{2}`, T`\int_{-\infty}^{+\infty}e^{-t^2}\,\mathrm{d}t=\sqrt\pi`],
      suite: T`La figure donne l'idée : $e^{-t^2}$ est coincée entre deux fonctions que l'on sait intégrer, et l'étau se resserre quand $n$ grandit. Le programme ne demande pas de savoir ce calcul par cœur. C'est un grand classique, à savoir refaire avec des indications.` },
    { type: "thm", titre: "Un étau autour de la courbe en cloche", colle: T`l'encadrement $\Big(1-\frac{t^2}{n}\Big)^n\leqslant e^{-t^2}\leqslant\Big(1+\frac{t^2}{n}\Big)^{-n}$`,
      enonce: T`Soit $n\geqslant1$. Pour tout $t\in[0\,;\,\sqrt n]$, $\Big(1-\frac{t^2}{n}\Big)^n\leqslant e^{-t^2}\leqslant\Big(1+\frac{t^2}{n}\Big)^{-n}$. L'inégalité de droite est vraie pour tout $t$ réel.`,
      demo: [
        [T`Quelle inégalité relie $e^x$ et $1+x$ ?`, T`$e^x\geqslant1+x$ pour tout réel $x$, par convexité.`, T`Pour tout réel $x$, $e^x\geqslant1+x$, par convexité de l'exponentielle.`],
        [T`Applique-la à $x=-\frac{t^2}{n}$, puis à $x=\frac{t^2}{n}$.`, T`$e^{-\frac{t^2}{n}}\geqslant1-\frac{t^2}{n}$ et $e^{\frac{t^2}{n}}\geqslant1+\frac{t^2}{n}$.`, T`Donc $e^{-\frac{t^2}{n}}\geqslant1-\frac{t^2}{n}$ et $e^{\frac{t^2}{n}}\geqslant1+\frac{t^2}{n}$.`],
        [T`Élève à la puissance $n$. Où faut-il $t\leqslant\sqrt n$ ?`, T`Pour la première, il faut $1-\frac{t^2}{n}\geqslant0$. Pour la seconde, on prend l'inverse.`, T`Si $0\leqslant t\leqslant\sqrt n$, $1-\frac{t^2}{n}\geqslant0$, et l'on peut élever la première inégalité à la puissance $n$. La seconde, élevée à la puissance $n$ puis inversée, donne la majoration.`]
      ] },
    { type: "thm", titre: "Calcul de l'intégrale de Gauss", colle: T`$\int_0^{+\infty}e^{-t^2}\,\mathrm{d}t=\frac{\sqrt\pi}{2}$, avec les intégrales de Wallis`,
      enonce: T`$\int_0^{+\infty}e^{-t^2}\,\mathrm{d}t=\frac{\sqrt\pi}{2}$.`,
      note: T`On rappelle que $W_n=\int_0^{\frac\pi2}\sin^n(t)\,\mathrm{d}t=\int_0^{\frac\pi2}\cos^n(t)\,\mathrm{d}t$ vérifie $W_n\sim\sqrt{\frac{\pi}{2n}}$.`,
      demo: [
        [T`Intègre la minoration sur $[0\,;\,\sqrt n]$, avec $t=\sqrt n\sin\theta$.`, T`$\int_0^{\sqrt n}\Big(1-\frac{t^2}{n}\Big)^n\mathrm{d}t=\sqrt n\int_0^{\frac\pi2}\cos^{2n+1}(\theta)\,\mathrm{d}\theta=\sqrt n\,W_{2n+1}$.`, T`Soit $I$ l'intégrale cherchée. En posant $t=\sqrt n\sin\theta$, $\int_0^{\sqrt n}\Big(1-\frac{t^2}{n}\Big)^n\mathrm{d}t=\sqrt n\int_0^{\frac\pi2}\cos^{2n+1}(\theta)\,\mathrm{d}\theta$. Donc $\sqrt n\,W_{2n+1}\leqslant I$.`],
        [T`Intègre la majoration sur $[0\,;\,+\infty[$, avec $t=\sqrt n\tan\theta$.`, T`$\int_0^{+\infty}\frac{\mathrm{d}t}{(1+t^2/n)^n}=\sqrt n\int_0^{\frac\pi2}\cos^{2n-2}(\theta)\,\mathrm{d}\theta=\sqrt n\,W_{2n-2}$.`, T`En posant $t=\sqrt n\tan\theta$, $\mathrm{d}t=\sqrt n\,\frac{\mathrm{d}\theta}{\cos^2\theta}$ et $1+\frac{t^2}{n}=\frac{1}{\cos^2\theta}$. L'intégrale du majorant est donc $\sqrt n\int_0^{\frac\pi2}\cos^{2n-2}(\theta)\,\mathrm{d}\theta$, et $I\leqslant\sqrt n\,W_{2n-2}$.`],
        [T`Passe à la limite.`, T`$\sqrt n\,W_{2n+1}\sim\sqrt n\sqrt{\frac{\pi}{4n}}=\frac{\sqrt\pi}{2}$, et de même pour $\sqrt n\,W_{2n-2}$.`, T`Comme $W_{2n+1}\sim\sqrt{\frac{\pi}{4n}}$ et $W_{2n-2}\sim\sqrt{\frac{\pi}{4n}}$, les deux bornes tendent vers $\frac{\sqrt\pi}{2}$. Donc $I=\frac{\sqrt\pi}{2}$.`]
      ] },
    { type: "prop", titre: "Les voisines, à savoir retrouver", items: [
      T`Pour $a>0$, $\int_{-\infty}^{+\infty}e^{-at^2}\,\mathrm{d}t=\sqrt{\frac\pi a}$, avec $u=\sqrt a\,t$. En particulier, $\int_{-\infty}^{+\infty}e^{-\frac{t^2}{2}}\,\mathrm{d}t=\sqrt{2\pi}$.`,
      T`$\int_0^{+\infty}\frac{e^{-t}}{\sqrt t}\,\mathrm{d}t=\sqrt\pi$, avec $u=\sqrt t$.`,
      T`$\int_0^{+\infty}t^2e^{-t^2}\,\mathrm{d}t=\frac{\sqrt\pi}{4}$, par parties. Et $\int_0^{+\infty}te^{-t^2}\,\mathrm{d}t=\frac12$, avec une simple primitive.`
    ] },
    { type: "thm", titre: "Une autre célébrité : le logarithme du sinus", colle: T`$\int_0^{\frac\pi2}\ln(\sin t)\,\mathrm{d}t=-\frac\pi2\ln2$`,
      enonce: T`L'intégrale $J=\int_0^{\frac\pi2}\ln(\sin t)\,\mathrm{d}t$ converge et vaut $-\frac\pi2\ln2$.`,
      demo: [
        [T`Justifie la convergence en $0$.`, T`$\ln(\sin t)=\ln t+\ln\frac{\sin t}{t}\sim\ln t$ en $0$, et $\ln$ est intégrable en $0$.`, T`$t\mapsto\ln(\sin t)$ est continue sur $]0\,;\,\frac\pi2]$. En $0$, $\ln(\sin t)=\ln t+\ln\frac{\sin t}{t}\sim\ln t$, qui est intégrable en $0$ : $J$ converge.`],
        [T`Quel changement de variable transforme $\sin$ en $\cos$ ?`, T`$u=\frac\pi2-t$ donne $J=\int_0^{\frac\pi2}\ln(\cos u)\,\mathrm{d}u$.`, T`Avec $u=\frac\pi2-t$, $J=\int_0^{\frac\pi2}\ln(\cos u)\,\mathrm{d}u$.`],
        [T`Additionne les deux écritures de $J$.`, T`$2J=\int_0^{\frac\pi2}\ln(\sin t\cos t)\,\mathrm{d}t=\int_0^{\frac\pi2}\ln\big(\sin(2t)\big)\,\mathrm{d}t-\frac\pi2\ln2$.`, T`Donc $2J=\int_0^{\frac\pi2}\ln(\sin t\cos t)\,\mathrm{d}t$. Comme $\sin t\cos t=\frac{\sin(2t)}{2}$, $2J=\int_0^{\frac\pi2}\ln\big(\sin(2t)\big)\,\mathrm{d}t-\frac\pi2\ln2$.`],
        [T`Pose $u=2t$ dans la dernière intégrale.`, T`$\frac12\int_0^\pi\ln(\sin u)\,\mathrm{d}u=J$, par symétrie autour de $\frac\pi2$. Donc $2J=J-\frac\pi2\ln2$.`, T`Avec $u=2t$, cette intégrale vaut $\frac12\int_0^\pi\ln(\sin u)\,\mathrm{d}u=J$, car $\sin(\pi-u)=\sin u$. Donc $2J=J-\frac\pi2\ln2$, et $J=-\frac\pi2\ln2$.`]
      ] },
    { type: "methode", titre: "Se ramener à Gauss",
      texte: T`Quand l'exposant est un trinôme $-at^2+bt+c$, avec $a>0$, on le met sous forme canonique. Une translation, puis un changement d'échelle, ramènent à l'intégrale de Gauss.`,
      exemple: T`Calculer $\int_{-\infty}^{+\infty}e^{-t^2+4t}\,\mathrm{d}t$.`,
      etapes: [
        ["Forme canonique", T`$-t^2+4t=-(t-2)^2+4$.`],
        ["Translation", T`Avec $u=t-2$, les bornes ne changent pas : l'intégrale vaut $e^4\int_{-\infty}^{+\infty}e^{-u^2}\,\mathrm{d}u$.`],
        ["Conclure", T`$\int_{-\infty}^{+\infty}e^{-t^2+4t}\,\mathrm{d}t=e^4\sqrt\pi$.`]
      ] },
    { type: "pieges", items: [
      ["Chercher une primitive", T`$e^{-t^2}$ a des primitives, puisqu'elle est continue. Mais aucune ne s'écrit avec les fonctions usuelles.`],
      ["Confondre la moitié et le tout", T`$\frac{\sqrt\pi}{2}$ sur $[0\,;\,+\infty[$, $\sqrt\pi$ sur $\mathbb{R}$. Après une translation, la symétrie n'est plus en $0$ : attention aux bornes.`],
      [T`Se tromper de facteur avec $e^{-at^2}$`, T`$\mathrm{d}t=\frac{\mathrm{d}u}{\sqrt a}$ : on divise par $\sqrt a$, et non par $a$.`]
    ] }
  ],
  atoi: T`Soit $G_n=\int_0^{+\infty}t^{2n}e^{-t^2}\,\mathrm{d}t$. Par parties, exprime $G_{n+1}$ en fonction de $G_n$. Combien vaut $G_2$ ?`
},
/* ================================================================== 24.9 */
{
  id: "integration-comparaisons", num: "24.9", fil: ["mp"], titre: "Intégrer un équivalent", court: "Intégrer un équivalent", duree: 45,
  accroche: T`Combien y a-t-il de nombres premiers inférieurs à $x$ ? Gauss, vers quinze ans, proposait $\int_2^x\frac{\mathrm{d}t}{\ln t}$. Cette intégrale ne se calcule pas, mais on connaît sa taille : $\frac{x}{\ln x}$. Pour le démontrer, il faut savoir intégrer une comparaison.`,
  avant: [["Sommation des relations de comparaison", "sommation-comparaisons"], ["Étudier une intégrale, borne par borne", "etudier-integrabilite"], ["Intégrer par parties jusqu'à la borne", "ipp-generalisee"]],
  vignette: "restesfig",
  blocs: [
    { type: "def", titre: "Reste ou intégrale partielle", figure: "restesfig",
      texte: T`Soit $f$ et $g$ continues sur $[a\,;\,+\infty[$, avec $g$ <strong>de signe constant</strong>. Ce que l'on peut comparer dépend de l'intégrabilité de $g$ :`,
      formule: [T`g\text{ intégrable : }\int_x^{+\infty}\!f\ \text{ et }\int_x^{+\infty}\!g`, T`g\text{ non intégrable : }\int_a^x\!f\ \text{ et }\int_a^x\!g`],
      suite: T`On compare donc les <strong>restes</strong> dans le premier cas, les <strong>intégrales partielles</strong> dans le second. C'est la même règle que pour les séries. Elle vaut aussi sur $[a\,;\,b[$ et sur $]a\,;\,b]$. Ce résultat est au programme de MP et de MPI seulement.` },
    { type: "thm", titre: "Cas intégrable : les restes", colle: "l'intégration des relations de comparaison, cas intégrable",
      enonce: T`On suppose $g$ positive et <strong>intégrable</strong> sur $[a\,;\,+\infty[$. Quand $x\to+\infty$ :`,
      liste: [T`si $f=o(g)$, alors $\int_x^{+\infty}f=o\Big(\int_x^{+\infty}g\Big)$ ;`, T`si $f=O(g)$, alors $\int_x^{+\infty}f=O\Big(\int_x^{+\infty}g\Big)$ ;`, T`si $f\sim g$, alors $\int_x^{+\infty}f\sim\int_x^{+\infty}g$.`],
      demo: [
        [T`Si $f=o(g)$, soit $\varepsilon>0$. Que peut-on écrire à partir d'un certain point ?`, T`Il existe $c$ tel que $|f(t)|\leqslant\varepsilon g(t)$ pour $t\geqslant c$. En particulier, $f$ est intégrable.`, T`Supposons $f=o(g)$ et soit $\varepsilon>0$. Il existe $c\geqslant a$ tel que $|f(t)|\leqslant\varepsilon g(t)$ pour tout $t\geqslant c$. En particulier, $f$ est intégrable.`],
        [T`Intègre de $x$ à $+\infty$, pour $x\geqslant c$.`, T`$\left|\int_x^{+\infty}f\right|\leqslant\varepsilon\int_x^{+\infty}g$ : c'est la définition du petit $o$.`, T`Pour tout $x\geqslant c$, $\left|\int_x^{+\infty}f\right|\leqslant\int_x^{+\infty}|f|\leqslant\varepsilon\int_x^{+\infty}g$. Donc $\int_x^{+\infty}f=o\Big(\int_x^{+\infty}g\Big)$.`],
        [T`Et pour $O$ et $\sim $ ?`, T`Pour $O$, on remplace $\varepsilon$ par une constante $M$. Pour $\sim $, on applique le premier point à $f-g=o(g)$.`, T`Pour $f=O(g)$, on remplace $\varepsilon$ par une constante $M$. Si $f\sim g$, on applique le premier point à $f-g=o(g)$ : $\int_x^{+\infty}f-\int_x^{+\infty}g=o\Big(\int_x^{+\infty}g\Big)$.`]
      ] },
    { type: "thm", titre: "Cas non intégrable : les intégrales partielles", colle: "l'intégration des relations de comparaison, cas non intégrable",
      enonce: T`On suppose $g$ positive et <strong>non intégrable</strong> sur $[a\,;\,+\infty[$. Quand $x\to+\infty$ :`,
      liste: [T`si $f=o(g)$, alors $\int_a^xf=o\Big(\int_a^xg\Big)$ ;`, T`si $f=O(g)$, alors $\int_a^xf=O\Big(\int_a^xg\Big)$ ;`, T`si $f\sim g$, alors $\int_a^xf\sim\int_a^xg$.`],
      demo: [
        [T`Si $f=o(g)$, soit $\varepsilon>0$. Coupe $\int_a^xf$ au point $c$ à partir duquel $|f|\leqslant\frac\varepsilon2g$.`, T`$\left|\int_a^xf\right|\leqslant\int_a^c|f|+\frac\varepsilon2\int_c^xg$.`, T`Supposons $f=o(g)$ et soit $\varepsilon>0$. Il existe $c$ tel que $|f|\leqslant\frac\varepsilon2g$ sur $[c\,;\,+\infty[$. Pour $x\geqslant c$, $\left|\int_a^xf\right|\leqslant\int_a^c|f|+\frac\varepsilon2\int_a^xg$.`],
        [T`Le premier terme est une constante. Que fait $\int_a^xg$ ?`, T`Elle tend vers $+\infty$ : la constante finit par être au plus $\frac\varepsilon2\int_a^xg$.`, T`$g$ est positive et non intégrable, donc $\int_a^xg\to+\infty$. La constante $\int_a^c|f|$ est donc au plus $\frac\varepsilon2\int_a^xg$ pour $x$ assez grand.`],
        [T`Conclus.`, T`$\left|\int_a^xf\right|\leqslant\varepsilon\int_a^xg$ pour $x$ assez grand. Les deux autres cas s'en déduisent comme avant.`, T`Pour $x$ assez grand, $\left|\int_a^xf\right|\leqslant\varepsilon\int_a^xg$. Le cas de $O$ est analogue, et celui de $\sim $ s'obtient avec $f-g=o(g)$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$\int_2^x\frac{\mathrm{d}t}{\ln t}\sim\frac{x}{\ln x}$ en $+\infty$.`,
      T`$\int_x^{+\infty}e^{-t^2}\,\mathrm{d}t\sim\frac{e^{-x^2}}{2x}$ en $+\infty$.`,
      T`Si $f(t)\to\ell\neq0$ en $+\infty$, alors $\int_a^xf(t)\,\mathrm{d}t\sim\ell x$. C'est la version continue du théorème de Cesàro.`
    ] },
    { type: "methode", titre: "Par parties, puis négliger",
      texte: T`On intègre par parties de façon à garder un crochet simple. La nouvelle intégrale contient une fonction négligeable devant l'ancienne : le théorème dit qu'elle est négligeable elle aussi.`,
      exemple: T`Donner un équivalent de $L(x)=\int_2^x\frac{\mathrm{d}t}{\ln t}$ en $+\infty$.`,
      etapes: [
        ["Intégrer par parties", T`On primitive $1$ en $t$ : $L(x)=\frac{x}{\ln x}-\frac{2}{\ln2}+\int_2^x\frac{\mathrm{d}t}{(\ln t)^2}$.`],
        ["Comparer", T`$\frac{1}{(\ln t)^2}=o\Big(\frac{1}{\ln t}\Big)$, et $\frac{1}{\ln t}$ est positive et non intégrable. Donc $\int_2^x\frac{\mathrm{d}t}{(\ln t)^2}=o\big(L(x)\big)$.`],
        ["Conclure", T`La constante aussi est négligeable, car $L(x)\to+\infty$. Donc $L(x)+o\big(L(x)\big)=\frac{x}{\ln x}$, c'est-à-dire $L(x)\sim\frac{x}{\ln x}$.`]
      ] },
    { type: "pieges", items: [
      ["Comparer les intégrales partielles dans le cas intégrable", T`$\frac{1}{t^2+t}\sim\frac{1}{t^2}$ en $+\infty$. Pourtant $\int_1^x\frac{\mathrm{d}t}{t^2+t}\to\ln2$ et $\int_1^x\frac{\mathrm{d}t}{t^2}\to1$.`],
      ["Oublier le signe constant de la référence", T`Si $g$ change de signe, son intégrale peut être bien plus petite que $g$ ne le laisse croire. Le théorème ne s'applique pas.`],
      ["Dériver un équivalent", T`Le théorème va de $f$ vers $\int f$. Dans l'autre sens, c'est faux : $x+\sin x\sim x$, mais $1+\cos x$ n'est pas équivalente à $1$.`]
    ] }
  ],
  atoi: T`Donne un équivalent de $E(x)=\int_x^{+\infty}\frac{e^{-t}}{t}\,\mathrm{d}t$ en $+\infty$. Puis recommence une fois : trouve un équivalent de $E(x)-\frac{e^{-x}}{x}$.`
}
];
