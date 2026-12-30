"use strict";
/* Fiches de cours du chapitre 29 (deuxième année) : convergence dominée et intégrales à paramètre. Format décrit en tête de cours-suites.js.
   Toutes filières : 29.3, 29.5, 29.7, 29.9 et 29.10. MP, PC, PSI seulement : 29.1, 29.2, 29.4, 29.6 et 29.8 (le programme de PT n'a ni convergence dominée, ni classe C^k).
   Convergence dominée et intégration terme à terme : démonstrations hors programme partout. Continuité et dérivation : démontrées avec la convergence dominée en MP, PC et PSI,
   admises en PT, où la domination est demandée sur tout le domaine (une domination locale doit être guidée par l'énoncé). Cas positif de l'intégration terme à terme : MP et MPI. */
const COURS_PARAMETRE = [
/* ================================================================== 29.1 */
{
  id: "convergence-dominee", num: "29.1", fil: ["mp", "pc", "psi"], titre: "Convergence dominée", court: "Convergence dominée", duree: 40,
  accroche: T`Une bosse d'aire $1$ peut s'enfuir vers l'infini, ou s'amincir jusqu'à disparaître. Dans les deux cas, la limite des aires n'est pas l'aire de la limite. Pour empêcher la fuite, il suffit d'un chapeau : une seule fonction, d'aire finie, posée au-dessus de toutes les autres.`,
  avant: [["Fonctions intégrables", "fonctions-integrables"], ["Convergence simple", "convergence-simple"], ["Intégrer une limite sur un segment", "limite-integrale"]],
  vignette: "chapeaufig",
  blocs: [
    { type: "def", titre: "Suite dominée", figure: "chapeaufig",
      texte: T`Soit $(f_n)$ une suite de fonctions continues par morceaux sur un intervalle $I$. On dit qu'elle est <strong>dominée</strong> sur $I$ s'il existe une fonction $\varphi$, positive et <strong>intégrable</strong> sur $I$, telle que`,
      formule: T`\forall n\in\mathbb{N},\ \forall t\in I,\quad|f_n(t)|\leqslant\varphi(t)`,
      suite: T`La fonction $\varphi$ ne dépend pas de $n$ : c'est le même chapeau pour toute la suite. Sur la figure, cherche dans quels cas un tel chapeau existe.` },
    { type: "thm", admis: true, titre: "Théorème de convergence dominée",
      enonce: T`Soit $(f_n)$ une suite de fonctions continues par morceaux sur $I$, qui converge <strong>simplement</strong> vers une fonction $f$ continue par morceaux sur $I$. Si $(f_n)$ est <strong>dominée</strong> par $\varphi$ intégrable, alors les $f_n$ et $f$ sont intégrables, et $\int_If_n\to\int_If$.`,
      note: T`La démonstration est hors programme. Les deux hypothèses à vérifier dans une copie sont la limite simple et la domination.` },
    { type: "thm", titre: "Pourquoi le chapeau suffit", colle: "la convergence dominée, quand la convergence est uniforme sur tout segment",
      enonce: T`Soit $(f_n)$ une suite de fonctions continues sur $I$, dominée par $\varphi$, qui converge vers $f$ <strong>uniformément sur tout segment</strong> de $I$. Alors $\int_If_n\to\int_If$.`,
      note: T`C'est un cas particulier du théorème précédent, que l'on sait démontrer. Il montre à quoi sert $\varphi$.`,
      demo: [
        [T`Soit $\varepsilon>0$. Où se trouve presque toute l'aire sous $\varphi$ ?`, T`Il existe un segment $J\subset I$ tel que l'aire de $\varphi$ en dehors de $J$ soit au plus $\varepsilon$.`, T`$f$ est continue, et $|f|\leqslant\varphi$ par passage à la limite : $f$ est intégrable. Soit $\varepsilon>0$. Comme $\int_I\varphi$ converge, il existe un segment $J\subset I$ tel que $\int_I\varphi-\int_J\varphi\leqslant\varepsilon$.`],
        [T`Majore $\left|\int_If_n-\int_If\right|$ en séparant $J$ et le reste.`, T`Elle est au plus $\int_J|f_n-f|+2\varepsilon$, car $|f_n-f|\leqslant2\varphi$ en dehors de $J$.`, T`En dehors de $J$, $|f_n-f|\leqslant|f_n|+|f|\leqslant2\varphi$. Donc $\left|\int_If_n-\int_If\right|\leqslant\int_J|f_n-f|+2\varepsilon$.`],
        [T`Et sur $J$ ?`, T`$J$ est un segment, de longueur $L$ : $\int_J|f_n-f|\leqslant L\sup_J|f_n-f|$, qui tend vers $0$.`, T`Soit $L$ la longueur de $J$. $\int_J|f_n-f|\leqslant L\sup_J|f_n-f|\to0$. À partir d'un certain rang, l'écart total est donc au plus $3\varepsilon$ : $\int_If_n\to\int_If$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Si $I$ est <strong>borné</strong>, une constante suffit : si $|f_n(t)|\leqslant M$ pour tous $n$ et $t$, la suite est dominée. Sur un intervalle non borné, une constante n'est pas intégrable.`,
      T`La domination peut n'être vraie qu'à partir d'un certain rang : on oublie les premiers termes.`,
      T`Si $\varphi$ existe, elle est au moins égale à $\sup_n|f_n(t)|$ en chaque point. Si cette borne supérieure n'est pas intégrable, aucun chapeau ne convient.`,
      T`Sans domination, on ne peut <strong>rien</strong> conclure : l'échange peut être vrai ou faux.`
    ] },
    { type: "methode", titre: "Rédiger une convergence dominée",
      texte: T`Trois lignes, toujours dans le même ordre : la limite simple, point par point ; le chapeau, avec la preuve qu'il est intégrable ; la conclusion. La limite peut être une fonction par morceaux.`,
      exemple: T`Limite de $I_n=\int_0^{+\infty}\frac{\mathrm{d}t}{1+t^2+t^n}$ quand $n\to+\infty$.`,
      etapes: [
        ["Limite simple", T`Si $0\leqslant t<1$, $t^n\to0$ et la limite est $\frac{1}{1+t^2}$. Si $t>1$, $t^n\to+\infty$ et la limite est $0$. En $1$, elle vaut $\frac13$. La fonction limite est continue par morceaux.`],
        ["Domination", T`Pour tout $n$ et tout $t\geqslant0$, $0\leqslant\frac{1}{1+t^2+t^n}\leqslant\frac{1}{1+t^2}$, qui est intégrable sur $[0\,;\,+\infty[$ et ne dépend pas de $n$.`],
        ["Conclure", T`$I_n\to\int_0^1\frac{\mathrm{d}t}{1+t^2}=\frac\pi4$.`]
      ] },
    { type: "pieges", items: [
      ["Un chapeau qui dépend de n", T`$\frac{n}{1+n^2t^2}\leqslant n$ ne prouve rien. $\varphi$ doit s'écrire sans $n$.`],
      ["Un chapeau d'aire infinie", T`$\frac{1}{n+t}\leqslant\frac1t$ sur $[1\,;\,+\infty[$ : le majorant ne dépend pas de $n$, mais il n'est pas intégrable.`],
      ["Oublier la limite simple", T`$\cos(nt)\,e^{-t}$ est dominée par $e^{-t}$, mais elle n'a pas de limite simple. Le théorème ne s'applique pas, même si $\int_0^{+\infty}\cos(nt)\,e^{-t}\,\mathrm{d}t=\frac{1}{1+n^2}\to0$.`]
    ] }
  ],
  atoi: T`Trouve la limite de $\int_0^{+\infty}\frac{n\sin\left(\frac tn\right)}{t(1+t^2)}\,\mathrm{d}t$ quand $n\to+\infty$.`
},
/* ================================================================== 29.2 */
{
  id: "limites-integrales", num: "29.2", fil: ["mp", "pc", "psi"], titre: "Limites et équivalents d'intégrales", court: "Équivalents d'intégrales", duree: 45,
  accroche: T`$\int_0^1t^n\,\mathrm{d}t$ tend vers $0$. Bien. Mais à quelle vitesse, et si on multiplie $t^n$ par une autre fonction ? Quand $n$ grandit, toute l'aire se réfugie dans un coin. Il faut aller la regarder à la loupe : la loupe est un changement de variable.`,
  avant: [["Convergence dominée", "convergence-dominee"], ["Changer de variable jusqu'à la borne", "changement-generalise"], ["Fonctions équivalentes", "equivalents"]],
  vignette: "concentrefig",
  blocs: [
    { type: "def", titre: "Une aire qui se concentre", figure: "concentrefig",
      texte: T`Soit $g$ continue et bornée sur $[0\,;\,+\infty[$. La fonction $t\mapsto n\,e^{-nt}$ a une aire égale à $1$ pour tout $n\geqslant1$, et cette aire se tasse contre $0$. On regarde`,
      formule: T`J_n=\int_0^{+\infty}n\,e^{-nt}g(t)\,\mathrm{d}t`,
      suite: T`La figure montre deux dessins de la même aire : avec $t$, elle s'écrase contre l'axe ; avec $u=nt$, elle ne bouge presque plus.` },
    { type: "thm", titre: "Concentration en 0", colle: T`$\int_0^{+\infty}n\,e^{-nt}g(t)\,\mathrm{d}t\to g(0)$`,
      enonce: T`Soit $g$ continue et <strong>bornée</strong> sur $[0\,;\,+\infty[$. Alors $\int_0^{+\infty}n\,e^{-nt}g(t)\,\mathrm{d}t\to g(0)$ quand $n\to+\infty$.`,
      demo: [
        [T`Quel changement de variable supprime $n$ de l'exponentielle ?`, T`$u=nt$ : l'intégrale devient $\int_0^{+\infty}e^{-u}g\left(\frac un\right)\mathrm{d}u$.`, T`Avec $u=nt$, $\mathrm{d}u=n\,\mathrm{d}t$, l'intégrale est égale à $\int_0^{+\infty}e^{-u}g\left(\frac un\right)\mathrm{d}u$.`],
        [T`Limite simple et domination ?`, T`$g\left(\frac un\right)\to g(0)$, car $g$ est continue en $0$. Si $|g|\leqslant M$, le chapeau est $M\,e^{-u}$.`, T`À $u$ fixé, $g\left(\frac un\right)\to g(0)$ par continuité. Soit $M$ un majorant de $|g|$ : $\left|e^{-u}g\left(\frac un\right)\right|\leqslant M\,e^{-u}$, intégrable et indépendant de $n$.`],
        [T`Conclus.`, T`La limite est $\int_0^{+\infty}e^{-u}g(0)\,\mathrm{d}u=g(0)$.`, T`Par convergence dominée, la limite est $g(0)\int_0^{+\infty}e^{-u}\,\mathrm{d}u=g(0)$.`]
      ] },
    { type: "thm", titre: "Concentration en 1", colle: T`l'équivalent de $\int_0^1t^ng(t)\,\mathrm{d}t$ quand $g(1)\neq0$`,
      enonce: T`Soit $g$ continue sur $[0\,;\,1]$. Alors $n\int_0^1t^ng(t)\,\mathrm{d}t\to g(1)$. Donc, si $g(1)\neq0$, $\int_0^1t^ng(t)\,\mathrm{d}t\sim\frac{g(1)}{n}$.`,
      demo: [
        [T`Pose $u=t^n$. Que devient l'intégrale ?`, T`$t=u^{\frac1n}$ et $n\,t^{n-1}\,\mathrm{d}t=\mathrm{d}u$ : $n\int_0^1t^ng(t)\,\mathrm{d}t=\int_0^1u^{\frac1n}g\big(u^{\frac1n}\big)\,\mathrm{d}u$.`, T`Avec $u=t^n$, $t=u^{\frac1n}$ et $\mathrm{d}u=n\,t^{n-1}\,\mathrm{d}t$. Donc $n\int_0^1t^ng(t)\,\mathrm{d}t=\int_0^1t\,g(t)\,n\,t^{n-1}\,\mathrm{d}t=\int_0^1u^{\frac1n}g\big(u^{\frac1n}\big)\,\mathrm{d}u$.`],
        [T`Limite simple, chapeau, conclusion.`, T`Pour $u\in]0\,;\,1]$, $u^{\frac1n}\to1$. Le chapeau est la constante $\sup|g|$, sur un intervalle borné. La limite est $g(1)$.`, T`Pour $u\in{]}0\,;\,1]$, $u^{\frac1n}\to1$, donc $u^{\frac1n}g\big(u^{\frac1n}\big)\to g(1)$. La fonction est dominée par la constante $\sup_{[0\,;\,1]}|g|$, intégrable sur $]0\,;\,1]$. Par convergence dominée, la limite est $\int_0^1g(1)\,\mathrm{d}u=g(1)$.`]
      ] },
    { type: "thm", titre: "Quand la borne dépend de n", colle: T`la limite d'une intégrale sur $[0\,;\,n]$, en prolongeant par $0$`,
      enonce: T`Soit $(b_n)$ une suite qui tend vers $+\infty$, et $f_n$ continue sur $[0\,;\,b_n]$. On suppose que, pour tout $t\geqslant0$, $f_n(t)\to f(t)$, avec $f$ continue, et que $|f_n(t)|\leqslant\varphi(t)$ sur $[0\,;\,b_n]$, avec $\varphi$ intégrable sur $[0\,;\,+\infty[$. Alors $\int_0^{b_n}f_n(t)\,\mathrm{d}t\to\int_0^{+\infty}f(t)\,\mathrm{d}t$.`,
      demo: [
        [T`Comment se ramener à un intervalle fixe ?`, T`On pose $g_n=f_n$ sur $[0\,;\,b_n]$, et $g_n=0$ après.`, T`On pose $g_n(t)=f_n(t)$ si $t\leqslant b_n$, et $g_n(t)=0$ si $t>b_n$. $g_n$ est continue par morceaux, et $\int_0^{b_n}f_n=\int_0^{+\infty}g_n$.`],
        [T`Vérifie les deux hypothèses pour $g_n$.`, T`À $t$ fixé, $b_n\geqslant t$ à partir d'un certain rang : $g_n(t)=f_n(t)\to f(t)$. Et $|g_n|\leqslant\varphi$.`, T`Soit $t\geqslant0$. Comme $b_n\to+\infty$, $b_n\geqslant t$ à partir d'un certain rang : $g_n(t)=f_n(t)\to f(t)$. De plus, $|g_n|\leqslant\varphi$ sur $[0\,;\,+\infty[$. Le théorème de convergence dominée donne le résultat.`]
      ] },
    { type: "prop", titre: "Choisir la loupe", items: [
      T`$e^{-nt}$ : on pose $u=nt$. $e^{-nt^2}$ ou $(1+t^2)^{-n}$ : on pose $u=t\sqrt n$. $t^n$ sur $[0\,;\,1]$ : on pose $u=t^n$.`,
      T`Le but est toujours le même : après le changement de variable, la fonction a une limite simple <strong>non nulle</strong>.`,
      T`Le facteur sorti par $\mathrm{d}t$ donne l'ordre de grandeur : $\frac1n$, $\frac{1}{\sqrt n}$, etc.`
    ] },
    { type: "methode", titre: "Trouver un équivalent",
      texte: T`Si la limite est $0$, elle ne donne aucun équivalent. On change de variable d'abord, on sort la puissance de $n$, puis on applique la convergence dominée à ce qui reste.`,
      exemple: T`Équivalent de $I_n=\int_0^{+\infty}\frac{\mathrm{d}t}{(1+t^2)^n}$.`,
      etapes: [
        ["La loupe", T`Avec $u=t\sqrt n$, $I_n=\frac{1}{\sqrt n}\int_0^{+\infty}\left(1+\frac{u^2}{n}\right)^{-n}\mathrm{d}u$.`],
        ["Limite simple", T`$\left(1+\frac{u^2}{n}\right)^{-n}=\exp\left(-n\ln\left(1+\frac{u^2}{n}\right)\right)\to e^{-u^2}$.`],
        ["Domination", T`Pour $n\geqslant1$, la formule du binôme donne $\left(1+\frac{u^2}{n}\right)^n\geqslant1+u^2$. Le chapeau est $\frac{1}{1+u^2}$.`],
        ["Conclure", T`$\sqrt n\,I_n\to\int_0^{+\infty}e^{-u^2}\,\mathrm{d}u=\frac{\sqrt\pi}{2}$, donc $I_n\sim\frac12\sqrt{\frac\pi n}$.`]
      ] },
    { type: "pieges", items: [
      ["Dominer avant de changer de variable", T`Pour $n\,e^{-nt}$, la limite simple est $0$ pour $t>0$, et l'aire reste égale à $1$. Aucun chapeau n'existe : il faut changer de variable d'abord.`],
      ["Oublier la borne", T`Si $t\in[0\,;\,1]$ et $u=nt$, alors $u\in[0\,;\,n]$. La borne bouge : on prolonge par $0$.`],
      ["Écrire « équivalent à 0 »", T`$I_n\to0$ ne s'écrit jamais $I_n\sim0$.`]
    ] }
  ],
  atoi: T`Trouve un équivalent de $\int_0^1\ln(1+t^n)\,\mathrm{d}t$. On admet que $\int_0^1\frac{\ln(1+u)}{u}\,\mathrm{d}u=\frac{\pi^2}{12}$.`
},
/* ================================================================== 29.3 */
{
  id: "terme-a-terme", num: "29.3", titre: "Intégrer une série terme à terme", court: "Terme à terme", duree: 45,
  accroche: T`Une intégrale que personne ne sait calculer, une série que tout le monde connaît : il arrive que ce soit le même nombre. Pour passer de l'une à l'autre, on découpe la fonction en une infinité de morceaux, et on additionne leurs aires. A-t-on le droit ? Un seul contrôle suffit.`,
  avant: [["Fonctions intégrables", "fonctions-integrables"], ["Convergence absolue", "convergence-absolue"], ["Les développements usuels", "developpements-usuels"]],
  vignette: "empilefig",
  blocs: [
    { type: "def", titre: "Une somme, une intégrale, deux ordres", figure: "empilefig",
      texte: T`Pour $t>0$, une série géométrique de raison $e^{-t}$ donne`,
      formule: T`\frac{t}{e^t-1}=\frac{t\,e^{-t}}{1-e^{-t}}=\sum_{n=1}^{+\infty}t\,e^{-nt}`,
      suite: T`La figure empile les fonctions $t\,e^{-nt}$. Chaque couche a une aire connue. L'aire totale est-elle la somme des aires ? C'est la question de l'<strong>intégration terme à terme</strong> : $\int_I\sum=\sum\int_I$.` },
    { type: "thm", admis: true, titre: "Intégration terme à terme",
      enonce: T`Soit $(f_n)$ une suite de fonctions continues et <strong>intégrables</strong> sur un intervalle $I$. On suppose que $\sum f_n$ converge simplement sur $I$, que sa somme $S$ est continue, et que <strong>la série $\sum\int_I|f_n|$ converge</strong>. Alors $S$ est intégrable sur $I$, et $\int_IS(t)\,\mathrm{d}t=\sum_{n=0}^{+\infty}\int_If_n(t)\,\mathrm{d}t$.`,
      note: T`La démonstration est hors programme. En MP, MPI, PC et PSI, « continue » peut être remplacé par « continue par morceaux ». Le contrôle qui compte est toujours le même : la convergence de $\sum\int_I|f_n|$.` },
    { type: "prop", fil: ["mp"], titre: "Quand tout est positif", items: [
      T`Si les $f_n$ sont <strong>positives</strong>, l'égalité $\int_IS=\sum\int_If_n$ est vraie dans $[0\,;\,+\infty]$, sans rien vérifier d'autre que la convergence simple vers $S$ continue par morceaux.`,
      T`En particulier, $S$ est intégrable si et seulement si $\sum\int_If_n$ converge. C'est le théorème de Fubini positif des familles sommables, avec une intégrale à la place d'une des deux sommes.`
    ] },
    { type: "thm", titre: "Une intégrale célèbre", colle: T`$\int_0^{+\infty}\frac{t}{e^t-1}\,\mathrm{d}t=\sum_{n=1}^{+\infty}\frac{1}{n^2}$`,
      enonce: T`$\int_0^{+\infty}\frac{t}{e^t-1}\,\mathrm{d}t=\sum_{n=1}^{+\infty}\frac{1}{n^2}=\frac{\pi^2}{6}$.`,
      note: T`La valeur $\frac{\pi^2}{6}$ de la série a été démontrée au problème du chapitre 2.`,
      demo: [
        [T`Pour $t>0$, écris la fonction comme somme d'une série.`, T`$\frac{t}{e^t-1}=\sum_{n=1}^{+\infty}t\,e^{-nt}$, car $0<e^{-t}<1$.`, T`Pour $t>0$, $0<e^{-t}<1$, donc $\frac{t}{e^t-1}=t\,e^{-t}\times\frac{1}{1-e^{-t}}=\sum_{n=1}^{+\infty}t\,e^{-nt}$. On pose $f_n(t)=t\,e^{-nt}$ sur $]0\,;\,+\infty[$ : elle est continue, et la somme aussi.`],
        [T`Calcule $\int_0^{+\infty}|f_n|$.`, T`Par parties, elle vaut $\frac{1}{n^2}$.`, T`$f_n$ est positive et intégrable. Par parties, $\int_0^{+\infty}t\,e^{-nt}\,\mathrm{d}t=\frac1n\int_0^{+\infty}e^{-nt}\,\mathrm{d}t=\frac{1}{n^2}$.`],
        [T`Le théorème s'applique-t-il ?`, T`Oui : $\sum\frac{1}{n^2}$ converge.`, T`$\sum\int_0^{+\infty}|f_n|=\sum\frac{1}{n^2}$ converge : on peut intégrer terme à terme, et l'intégrale vaut $\sum_{n=1}^{+\infty}\frac{1}{n^2}=\frac{\pi^2}{6}$.`]
      ] },
    { type: "thm", titre: "Le rêve de l'étudiant de deuxième année", colle: T`$\int_0^1\frac{\mathrm{d}t}{t^t}=\sum_{n=1}^{+\infty}\frac{1}{n^n}$`,
      enonce: T`$\int_0^1\frac{\mathrm{d}t}{t^t}=\sum_{n=1}^{+\infty}\frac{1}{n^n}$.`,
      note: T`Cette égalité a été trouvée par Jean Bernoulli en 1697. Son surnom, <em>sophomore's dream</em>, est récent : elle a l'air d'une erreur d'étudiant, et elle est vraie.`,
      demo: [
        [T`Développe $t^{-t}=e^{-t\ln t}$ avec la série exponentielle.`, T`$t^{-t}=\sum_{k=0}^{+\infty}\frac{(-t\ln t)^k}{k!}$ pour $t\in]0\,;\,1]$.`, T`Pour $t\in{]}0\,;\,1]$, $t^{-t}=e^{-t\ln t}=\sum_{k=0}^{+\infty}f_k(t)$, avec $f_k(t)=\frac{(-t\ln t)^k}{k!}$. Les $f_k$ sont continues et positives, car $\ln t\leqslant0$.`],
        [T`Calcule $\int_0^1f_k$ en posant $t=e^{-v}$, puis $w=(k+1)v$.`, T`$\int_0^1(-t\ln t)^k\,\mathrm{d}t=\int_0^{+\infty}v^ke^{-(k+1)v}\,\mathrm{d}v=\frac{k!}{(k+1)^{k+1}}$.`, T`Avec $t=e^{-v}$, $\int_0^1(-t\ln t)^k\,\mathrm{d}t=\int_0^{+\infty}v^ke^{-(k+1)v}\,\mathrm{d}v$. Avec $w=(k+1)v$, elle vaut $\frac{1}{(k+1)^{k+1}}\int_0^{+\infty}w^ke^{-w}\,\mathrm{d}w=\frac{k!}{(k+1)^{k+1}}$.`],
        [T`Conclus.`, T`$\int_0^1f_k=\frac{1}{(k+1)^{k+1}}$, terme général d'une série convergente. On pose $n=k+1$.`, T`Donc $\int_0^1|f_k|=\frac{1}{(k+1)^{k+1}}$. Pour $k\geqslant1$, ce nombre est au plus $\frac{1}{2^{k+1}}$ : la série converge. On intègre terme à terme, et on pose $n=k+1$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Sur un <strong>segment</strong>, si $\sum\|f_n\|_\infty$ converge, alors $\sum\int|f_n|$ converge aussi : le théorème s'applique.`,
      T`Calculs à savoir refaire : $\int_0^{+\infty}t^ke^{-at}\,\mathrm{d}t=\frac{k!}{a^{k+1}}$, et $\int_0^1t^{a}(-\ln t)^k\,\mathrm{d}t=\frac{k!}{(a+1)^{k+1}}$ pour $a>-1$.`,
      T`Si $\sum\int|f_n|$ diverge, le théorème ne dit rien. L'égalité peut rester vraie.`
    ] },
    { type: "methode", titre: "Transformer une intégrale en série",
      texte: T`On cherche dans la fonction un $\frac{1}{1-q}$, une exponentielle ou un logarithme à développer. On vérifie que le développement est valable sur <strong>tout</strong> l'intervalle ouvert. On calcule $\int|f_n|$, et on conclut.`,
      exemple: T`Écrire $\int_0^1\frac{(\ln t)^2}{1-t}\,\mathrm{d}t$ comme somme d'une série.`,
      etapes: [
        ["Développer", T`Pour $t\in{]}0\,;\,1[$, $\frac{(\ln t)^2}{1-t}=\sum_{n=0}^{+\infty}t^n(\ln t)^2$.`],
        ["Intégrer chaque terme", T`$t^n(\ln t)^2\geqslant0$, et $\int_0^1t^n(\ln t)^2\,\mathrm{d}t=\frac{2}{(n+1)^3}$.`],
        ["Conclure", T`$\sum\frac{2}{(n+1)^3}$ converge : l'intégrale vaut $2\sum_{n=1}^{+\infty}\frac{1}{n^3}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la valeur absolue", T`Il faut la convergence de $\sum\int|f_n|$, et non celle de $\sum\int f_n$.`],
      ["Croire que l'échange est toujours permis", T`Avec $f_n(t)=n\,e^{-nt}-(n+1)\,e^{-(n+1)t}$, pour $n\geqslant1$, chaque $\int_0^{+\infty}f_n$ est nulle. Mais $\sum f_n(t)=e^{-t}$, dont l'intégrale vaut $1$.`],
      ["Développer là où la série diverge", T`$\frac{1}{1+t^2}=\sum(-1)^nt^{2n}$ seulement si $|t|<1$. Sur $[1\,;\,+\infty[$, on développe avec $\frac1t$.`]
    ] }
  ],
  atoi: T`Écris $\int_0^{+\infty}\frac{\sin t}{e^t-1}\,\mathrm{d}t$ comme la somme d'une série. Tu peux utiliser $|\sin t|\leqslant t$ pour $t\geqslant0$.`
},
/* ================================================================== 29.4 */
{
  id: "sommes-partielles", num: "29.4", fil: ["mp", "pc", "psi"], titre: "Dominer les sommes partielles", court: "Sommes partielles", duree: 35,
  accroche: T`$1-\frac12+\frac13-\frac14+\cdots=\ln2$. On voudrait intégrer $\frac{1}{1+t}$ terme à terme, mais la série des aires diverge : le théorème refuse. On passe alors par une autre porte. On garde les morceaux groupés, et on domine les sommes partielles.`,
  avant: [["Convergence dominée", "convergence-dominee"], ["Intégrer une série terme à terme", "terme-a-terme"], ["Séries géométriques et télescopiques", "series-geometriques"]],
  vignette: "alternefig",
  blocs: [
    { type: "def", titre: "Une série qui se compense", figure: "alternefig",
      texte: T`Sur $[0\,;\,1[$, $\frac{1}{1+t}=\sum_{n=0}^{+\infty}(-1)^nt^n$. Mais $\int_0^1|(-1)^nt^n|\,\mathrm{d}t=\frac{1}{n+1}$, et $\sum\frac{1}{n+1}$ diverge. On regarde plutôt la suite des <strong>sommes partielles</strong> :`,
      formule: T`S_N(t)=\sum_{n=0}^{N}(-1)^nt^n=\frac{1-(-t)^{N+1}}{1+t}`,
      suite: T`Sur la figure, ces courbes oscillent autour de la limite, mais elles restent toutes entre $0$ et $1$ : un chapeau constant suffit.` },
    { type: "thm", titre: "Intégrer par les sommes partielles", colle: "l'intégration terme à terme par domination des sommes partielles",
      enonce: T`Soit $\sum f_n$ une série de fonctions continues par morceaux et intégrables sur $I$, qui converge simplement vers $S$ continue par morceaux. S'il existe $\varphi$ intégrable telle que $\left|\sum_{n=0}^{N}f_n(t)\right|\leqslant\varphi(t)$ pour tout $N$ et tout $t\in I$, alors $\sum\int_If_n$ converge et sa somme est $\int_IS$.`,
      demo: [
        [T`À quelle suite de fonctions appliques-tu la convergence dominée ?`, T`À $S_N=\sum_{n=0}^{N}f_n$, qui converge simplement vers $S$ et qui est dominée par $\varphi$.`, T`On pose $S_N=\sum_{n=0}^{N}f_n$. La suite $(S_N)$ converge simplement vers $S$, et elle est dominée par $\varphi$. Par convergence dominée, $\int_IS_N\to\int_IS$.`],
        [T`Que vaut $\int_IS_N$ ?`, T`C'est une somme finie : $\int_IS_N=\sum_{n=0}^{N}\int_If_n$.`, T`Par linéarité, pour une somme <strong>finie</strong>, $\int_IS_N=\sum_{n=0}^{N}\int_If_n$. Ces sommes partielles ont donc pour limite $\int_IS$ : la série converge, et sa somme est $\int_IS$.`]
      ] },
    { type: "thm", titre: "Une famille d'intégrales", colle: T`$\int_0^1\frac{\mathrm{d}t}{1+t^\alpha}=\sum_{n=0}^{+\infty}\frac{(-1)^n}{n\alpha+1}$, pour $\alpha>0$`,
      enonce: T`Pour tout $\alpha>0$, $\int_0^1\frac{\mathrm{d}t}{1+t^\alpha}=\sum_{n=0}^{+\infty}\frac{(-1)^n}{n\alpha+1}$. En particulier, $\ln2=\sum_{n=0}^{+\infty}\frac{(-1)^n}{n+1}$ et $\frac\pi4=\sum_{n=0}^{+\infty}\frac{(-1)^n}{2n+1}$.`,
      demo: [
        [T`Calcule la somme partielle $S_N(t)$ pour $t\in[0\,;\,1[$.`, T`$S_N(t)=\sum_{n=0}^{N}(-t^\alpha)^n=\frac{1-(-t^\alpha)^{N+1}}{1+t^\alpha}$.`, T`Pour $t\in[0\,;\,1[$, on pose $S_N(t)=\sum_{n=0}^{N}(-1)^nt^{n\alpha}=\frac{1-(-t^\alpha)^{N+1}}{1+t^\alpha}$. Comme $0\leqslant t^\alpha<1$, $S_N(t)\to\frac{1}{1+t^\alpha}$.`],
        [T`Domine.`, T`$|S_N(t)|\leqslant\frac{2}{1+t^\alpha}\leqslant2$, constante intégrable sur $[0\,;\,1[$.`, T`$|S_N(t)|\leqslant\frac{1+t^{\alpha(N+1)}}{1+t^\alpha}\leqslant2$. La constante $2$ est intégrable sur $[0\,;\,1[$ et ne dépend pas de $N$.`],
        [T`Conclus, puis prends $\alpha=1$ et $\alpha=2$.`, T`$\int_0^1t^{n\alpha}\,\mathrm{d}t=\frac{1}{n\alpha+1}$. On trouve $\int_0^1\frac{\mathrm{d}t}{1+t}=\ln2$ et $\int_0^1\frac{\mathrm{d}t}{1+t^2}=\frac\pi4$.`, T`Comme $\int_0^1t^{n\alpha}\,\mathrm{d}t=\frac{1}{n\alpha+1}$, le théorème donne l'égalité. Avec $\alpha=1$ et $\alpha=2$, les intégrales valent $\ln2$ et $\arctan1=\frac\pi4$.`]
      ] },
    { type: "prop", titre: "Trouver un chapeau pour les sommes partielles", items: [
      T`Série géométrique : on calcule $S_N$, comme ci-dessus.`,
      T`Série <strong>alternée</strong>, dont le terme général décroît en valeur absolue vers $0$ : $|S_N(t)|\leqslant|f_0(t)|$. Le premier terme est un chapeau, s'il est intégrable.`,
      T`Autre rédaction : majorer directement le reste. Si $\int_I|S-S_N|\to0$, on conclut sans chapeau.`,
      T`Essaie <strong>toujours</strong> l'intégration terme à terme d'abord : c'est plus court. Les sommes partielles sont le plan B, quand $\sum\int|f_n|$ diverge.`
    ] },
    { type: "methode", titre: "Une série alternée",
      texte: T`On vérifie que $\sum\int|f_n|$ diverge (sinon, on prend le chemin court). On cherche un chapeau pour $S_N$ : le premier terme, si la série est alternée.`,
      exemple: T`Montrer que $\int_0^{+\infty}\frac{\mathrm{d}t}{\sqrt t\,(1+e^t)}=\sqrt\pi\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{\sqrt n}$.`,
      etapes: [
        ["Développer", T`Pour $t>0$, $\frac{1}{1+e^t}=\frac{e^{-t}}{1+e^{-t}}=\sum_{n=1}^{+\infty}(-1)^{n-1}e^{-nt}$. On pose $f_n(t)=(-1)^{n-1}\frac{e^{-nt}}{\sqrt t}$.`],
        ["Essayer le plan A", T`Avec $v=nt$, $\int_0^{+\infty}|f_n|=\frac{1}{\sqrt n}\int_0^{+\infty}\frac{e^{-v}}{\sqrt v}\,\mathrm{d}v=\sqrt{\frac\pi n}$ : la série diverge.`],
        ["Dominer les sommes partielles", T`À $t$ fixé, la série est alternée et $\frac{e^{-nt}}{\sqrt t}$ décroît vers $0$ : $|S_N(t)|\leqslant\frac{e^{-t}}{\sqrt t}$, intégrable sur $]0\,;\,+\infty[$.`],
        ["Conclure", T`L'intégrale vaut $\sum_{n=1}^{+\infty}(-1)^{n-1}\sqrt{\frac\pi n}$.`]
      ] },
    { type: "pieges", items: [
      ["Dominer chaque terme au lieu de la somme", T`$|t^n|\leqslant1$ sur $[0\,;\,1]$ ne dit rien sur $\sum t^n$. C'est $S_N$ qu'il faut majorer.`],
      ["Un chapeau qui dépend de N", T`$|S_N(t)|\leqslant N+1$ est vrai, et inutile.`],
      ["Croire que l'égalité est fausse", T`Quand $\sum\int|f_n|$ diverge, l'échange n'est pas interdit : il demande une autre preuve.`]
    ] }
  ],
  atoi: T`On veut écrire $\int_0^1\frac{\ln t}{1+t}\,\mathrm{d}t$ comme la somme d'une série. Faut-il le plan A ou le plan B ? Mène le calcul à son terme.`
},
/* ================================================================== 29.5 */
{
  id: "parametre-continuite", num: "29.5", titre: "Continuité d'une intégrale à paramètre", court: "Continuité", duree: 45,
  accroche: T`Une intégrale est un nombre. Mais si la fonction à intégrer contient une lettre de plus, on obtient un nombre pour chaque valeur de cette lettre : une nouvelle fonction. Beaucoup de fonctions utiles sont fabriquées ainsi. Première question : la courbe est-elle d'un seul tenant ?`,
  avant: [["Fonctions intégrables", "fonctions-integrables"], ["Étudier une intégrale, borne par borne", "etudier-integrabilite"], ["Continuité sur un intervalle", "continuite-intervalle"]],
  vignette: "tranchefig",
  blocs: [
    { type: "def", titre: "Intégrale à paramètre", figure: "tranchefig",
      texte: T`Soit $A$ et $I$ deux intervalles, et $f$ une fonction de deux variables, définie sur $A\times I$. Si, pour tout $x\in A$, $t\mapsto f(x,t)$ est intégrable sur $I$, on définit sur $A$ la fonction`,
      formule: T`g(x)=\int_If(x,t)\,\mathrm{d}t`,
      suite: T`$x$ est le <strong>paramètre</strong>, $t$ la variable d'intégration. À chaque $x$ correspond une tranche, et $g(x)$ est l'aire de cette tranche.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Théorème de continuité", colle: "la continuité d'une intégrale à paramètre",
      enonce: T`On suppose que : pour tout $t\in I$, $x\mapsto f(x,t)$ est <strong>continue</strong> sur $A$ ; pour tout $x\in A$, $t\mapsto f(x,t)$ est continue par morceaux sur $I$ ; il existe $\varphi$ positive et <strong>intégrable</strong> sur $I$ telle que $|f(x,t)|\leqslant\varphi(t)$ pour tous $x\in A$ et $t\in I$. Alors $g:x\mapsto\int_If(x,t)\,\mathrm{d}t$ est définie et continue sur $A$.`,
      demo: [
        [T`Comment traduire la continuité de $g$ en $x\in A$ avec des suites ?`, T`Il suffit de montrer que $g(x_n)\to g(x)$ pour toute suite $(x_n)$ de $A$ qui tend vers $x$.`, T`Par domination, $t\mapsto f(x,t)$ est intégrable pour tout $x$ : $g$ est définie sur $A$. Soit $x\in A$ et $(x_n)$ une suite d'éléments de $A$ qui tend vers $x$. Il suffit de montrer que $g(x_n)\to g(x)$.`],
        [T`Quelle suite de fonctions de $t$ faut-il considérer ?`, T`$h_n(t)=f(x_n,t)$, qui converge simplement vers $f(x,t)$ et qui est dominée par $\varphi$.`, T`On pose $h_n(t)=f(x_n,t)$. À $t$ fixé, $h_n(t)\to f(x,t)$, car $x\mapsto f(x,t)$ est continue. De plus, $|h_n(t)|\leqslant\varphi(t)$ pour tous $n$ et $t$.`],
        [T`Conclus.`, T`Par convergence dominée, $g(x_n)=\int_Ih_n\to\int_If(x,t)\,\mathrm{d}t=g(x)$.`, T`Par convergence dominée, $g(x_n)=\int_Ih_n\to\int_If(x,t)\,\mathrm{d}t=g(x)$. C'est vrai pour toute suite $(x_n)$ : $g$ est continue en $x$.`]
      ] },
    { type: "thm", fil: ["pt"], admis: true, titre: "Théorème de continuité",
      enonce: T`On suppose que : pour tout $t\in I$, $x\mapsto f(x,t)$ est <strong>continue</strong> sur $A$ ; pour tout $x\in A$, $t\mapsto f(x,t)$ est continue sur $I$ ; il existe $\varphi$ positive, continue et <strong>intégrable</strong> sur $I$ telle que $|f(x,t)|\leqslant\varphi(t)$ pour tous $x\in A$ et $t\in I$. Alors $g:x\mapsto\int_If(x,t)\,\mathrm{d}t$ est définie et continue sur $A$.`,
      note: T`La démonstration est hors programme en PT. Le mot important est « même » : le même $\varphi$ pour tous les $x$ de $A$.` },
    { type: "prop", titre: "Dominer sur des segments", items: [
      T`La continuité est une propriété <strong>locale</strong>. S'il n'existe pas de chapeau valable sur tout $A$, on en cherche un sur chaque segment $[a\,;\,b]\subset A$ : $g$ est continue sur chacun, donc sur $A$.`,
      T`Le chapeau peut alors dépendre de $a$ et $b$, mais <strong>jamais de $x$</strong>.`,
      T`Pour $e^{-xt}$ avec $t\geqslant0$ et $x\geqslant a$ : $e^{-xt}\leqslant e^{-at}$. Pour $t^x$ avec $a\leqslant x\leqslant b$ : $t^x\leqslant t^a$ si $0<t\leqslant1$, et $t^x\leqslant t^b$ si $t\geqslant1$.`
    ] },
    { type: "prop", fil: ["pt"], titre: "En PT", items: [
      T`Le programme énonce le théorème avec une domination sur tout $A\times I$. Travailler sur $[a\,;\,b]$, ou sur $[a\,;\,+\infty[$, doit faire l'objet d'une question intermédiaire dans l'énoncé. Tu dois savoir la traiter, pas l'inventer.`
    ] },
    { type: "thm", titre: "La transformée de Laplace est continue", colle: T`la continuité de $x\mapsto\int_0^{+\infty}e^{-xt}h(t)\,\mathrm{d}t$ sur $]0\,;\,+\infty[$, pour $h$ continue et bornée`,
      enonce: T`Soit $h$ continue et bornée sur $[0\,;\,+\infty[$. La fonction $g:x\mapsto\int_0^{+\infty}e^{-xt}h(t)\,\mathrm{d}t$ est définie et continue sur $]0\,;\,+\infty[$.`,
      demo: [
        [T`Soit $a>0$. Trouve un chapeau valable pour tous les $x\geqslant a$.`, T`Si $|h|\leqslant M$, $|e^{-xt}h(t)|\leqslant M\,e^{-at}$, intégrable sur $[0\,;\,+\infty[$.`, T`Soit $M$ un majorant de $|h|$, et $a>0$. Pour $x\geqslant a$ et $t\geqslant0$, $|e^{-xt}h(t)|\leqslant M\,e^{-at}$, qui est intégrable sur $[0\,;\,+\infty[$ et ne dépend pas de $x$.`],
        [T`Vérifie les autres hypothèses, et conclus sur $[a\,;\,+\infty[$, puis sur $]0\,;\,+\infty[$.`, T`$(x,t)\mapsto e^{-xt}h(t)$ est continue en $x$ et en $t$ : $g$ est continue sur $[a\,;\,+\infty[$. C'est vrai pour tout $a>0$.`, T`$x\mapsto e^{-xt}h(t)$ et $t\mapsto e^{-xt}h(t)$ sont continues : $g$ est définie et continue sur $[a\,;\,+\infty[$. C'est vrai pour tout $a>0$, donc $g$ est continue sur $]0\,;\,+\infty[$.`]
      ] },
    { type: "methode", titre: "Étudier la continuité de g",
      texte: T`On commence par le domaine de définition : pour quels $x$ la fonction de $t$ est-elle intégrable ? On cherche ensuite un chapeau : on majore $|f(x,t)|$ en faisant <strong>disparaître $x$</strong>.`,
      exemple: T`Montrer que $g(x)=\int_0^{+\infty}\frac{\cos(xt)}{1+t^2}\,\mathrm{d}t$ est définie et continue sur $\mathbb{R}$.`,
      etapes: [
        ["Continuité en x, puis en t", T`À $t$ fixé, $x\mapsto\frac{\cos(xt)}{1+t^2}$ est continue sur $\mathbb{R}$. À $x$ fixé, $t\mapsto\frac{\cos(xt)}{1+t^2}$ est continue sur $[0\,;\,+\infty[$.`],
        ["Domination", T`Pour tous $x$ et $t$, $\left|\frac{\cos(xt)}{1+t^2}\right|\leqslant\frac{1}{1+t^2}$, intégrable sur $[0\,;\,+\infty[$ et indépendant de $x$.`],
        ["Conclure", T`$g$ est définie et continue sur $\mathbb{R}$. En particulier, $g(x)\to g(0)=\frac\pi2$ quand $x\to0$.`]
      ] },
    { type: "pieges", items: [
      ["Un chapeau qui contient x", T`$e^{-xt}\leqslant e^{-xt}$ est vrai, et ne sert à rien. $\varphi$ est une fonction de $t$ seul.`],
      ["Oublier que g peut sauter", T`$g(x)=\int_0^{+\infty}x\,e^{-xt}\,\mathrm{d}t$ vaut $1$ pour $x>0$, et $0$ pour $x=0$. La fonction $x\mapsto x\,e^{-xt}$ est pourtant continue sur $[0\,;\,+\infty[$ pour tout $t$. C'est la domination qui manque.`],
      ["Confondre les deux variables", T`$g$ dépend de $x$. La lettre $t$ disparaît quand on intègre : elle ne doit jamais apparaître dans le résultat.`]
    ] }
  ],
  atoi: T`Soit $g(x)=\int_0^1\frac{t^x}{1+t}\,\mathrm{d}t$. Quel est son domaine de définition ? Montre qu'elle y est continue, en travaillant sur $[a\,;\,+\infty[$ avec $a>-1$. Calcule $g(x)+g(x+1)$.`
},
/* ================================================================== 29.6 */
{
  id: "parametre-limites", num: "29.6", fil: ["mp", "pc", "psi"], titre: "Limites aux bornes", court: "Limites aux bornes", duree: 40,
  accroche: T`La continuité dit ce qui se passe à l'intérieur du domaine. Les surprises sont au bord : quand $x$ tend vers l'infini, ou vers une borne où l'intégrale cesse d'exister. Le même chapeau sert encore, à condition de bien choisir la variable.`,
  avant: [["Continuité d'une intégrale à paramètre", "parametre-continuite"], ["Limites et équivalents d'intégrales", "limites-integrales"]],
  vignette: "laplacefig",
  blocs: [
    { type: "thm", titre: "Convergence dominée, à paramètre continu", colle: "le théorème de convergence dominée à paramètre continu",
      enonce: T`Soit $a$ une borne de l'intervalle $A$, finie ou infinie. On suppose que, pour tout $t\in I$, $f(x,t)\to\ell(t)$ quand $x\to a$, avec $\ell$ et les $t\mapsto f(x,t)$ continues par morceaux, et que $|f(x,t)|\leqslant\varphi(t)$ pour tous $x\in A$ et $t\in I$, avec $\varphi$ intégrable. Alors $\ell$ est intégrable et $\int_If(x,t)\,\mathrm{d}t\to\int_I\ell(t)\,\mathrm{d}t$ quand $x\to a$.`,
      demo: [
        [T`Comment passer d'une limite en $x$ à une suite ?`, T`On prend une suite $(x_n)$ de $A$ qui tend vers $a$, et $h_n(t)=f(x_n,t)$.`, T`Soit $(x_n)$ une suite d'éléments de $A$ qui tend vers $a$, et $h_n(t)=f(x_n,t)$. La suite $(h_n)$ converge simplement vers $\ell$, et elle est dominée par $\varphi$.`],
        [T`Conclus.`, T`$\int_Ih_n\to\int_I\ell$ pour <strong>toute</strong> suite $(x_n)$ : c'est la caractérisation séquentielle de la limite.`, T`Par convergence dominée, $\ell$ est intégrable et $\int_If(x_n,t)\,\mathrm{d}t\to\int_I\ell$. C'est vrai pour toute suite $(x_n)$ qui tend vers $a$ : par caractérisation séquentielle, la limite en $a$ est $\int_I\ell$.`]
      ] },
    { type: "def", titre: "Regarder la transformée de Laplace aux deux bouts", figure: "laplacefig",
      texte: T`Soit $h$ continue et bornée sur $[0\,;\,+\infty[$. Sa <strong>transformée de Laplace</strong> est la fonction définie pour $x>0$ par`,
      formule: T`L(x)=\int_0^{+\infty}e^{-xt}h(t)\,\mathrm{d}t`,
      suite: T`La figure trace $x\,L(x)$. À droite, quand $x\to+\infty$, on y lit le départ $h(0)$. À gauche, quand $x\to0$, on y lit l'arrivée, la limite de $h$ à l'infini. Les électroniciens s'en servent tous les jours.` },
    { type: "thm", titre: "Valeur initiale", colle: T`$x\int_0^{+\infty}e^{-xt}h(t)\,\mathrm{d}t\to h(0)$ quand $x\to+\infty$`,
      enonce: T`Soit $h$ continue et bornée sur $[0\,;\,+\infty[$. Alors $x\,L(x)\to h(0)$ quand $x\to+\infty$.`,
      demo: [
        [T`Quel changement de variable, pour $x>0$ ?`, T`$u=xt$ : $x\,L(x)=\int_0^{+\infty}e^{-u}h\left(\frac ux\right)\mathrm{d}u$.`, T`Pour $x>0$, avec $u=xt$, $x\,L(x)=\int_0^{+\infty}e^{-u}h\left(\frac ux\right)\mathrm{d}u$.`],
        [T`Limite simple et chapeau quand $x\to+\infty$ ?`, T`$h\left(\frac ux\right)\to h(0)$, et $\left|e^{-u}h\left(\frac ux\right)\right|\leqslant M\,e^{-u}$.`, T`Quand $x\to+\infty$, $h\left(\frac ux\right)\to h(0)$ par continuité. Si $|h|\leqslant M$, la fonction est dominée par $M\,e^{-u}$. La limite est donc $\int_0^{+\infty}e^{-u}h(0)\,\mathrm{d}u=h(0)$.`]
      ] },
    { type: "thm", titre: "Valeur finale", colle: T`$x\int_0^{+\infty}e^{-xt}h(t)\,\mathrm{d}t\to\ell$ quand $x\to0^+$, si $h$ a pour limite $\ell$ en $+\infty$`,
      enonce: T`Soit $h$ continue sur $[0\,;\,+\infty[$, qui a une limite finie $\ell$ en $+\infty$. Alors $x\,L(x)\to\ell$ quand $x\to0^+$.`,
      demo: [
        [T`Pourquoi $h$ est-elle bornée ?`, T`Elle est bornée au voisinage de $+\infty$, et sur le segment qui reste.`, T`$h$ a une limite finie en $+\infty$ : elle est bornée sur un intervalle $[c\,;\,+\infty[$. Elle est continue, donc bornée sur le segment $[0\,;\,c]$. Soit $M$ un majorant de $|h|$ : $L$ est bien définie sur $]0\,;\,+\infty[$.`],
        [T`Avec la même écriture que plus haut, que devient $h\left(\frac ux\right)$ quand $x\to0^+$ ?`, T`Pour $u>0$, $\frac ux\to+\infty$, donc $h\left(\frac ux\right)\to\ell$. Le chapeau est encore $M\,e^{-u}$.`, T`$x\,L(x)=\int_0^{+\infty}e^{-u}h\left(\frac ux\right)\mathrm{d}u$. Pour $u>0$, $\frac ux\to+\infty$ quand $x\to0^+$, donc $h\left(\frac ux\right)\to\ell$. La fonction est dominée par $M\,e^{-u}$ : la limite est $\int_0^{+\infty}e^{-u}\ell\,\mathrm{d}u=\ell$.`]
      ] },
    { type: "prop", titre: "Les autres outils", items: [
      T`<strong>Encadrer.</strong> Une majoration simple suffit souvent à prouver qu'une limite est nulle : $0\leqslant\int_0^{+\infty}\frac{e^{-xt}}{1+t}\,\mathrm{d}t\leqslant\frac1x$.`,
      T`<strong>Monotonie.</strong> Si $x\mapsto f(x,t)$ est décroissante pour tout $t$, $g$ est décroissante : elle a une limite, finie ou infinie.`,
      T`<strong>Relation fonctionnelle.</strong> Avec la monotonie, une égalité entre $g(x)$ et $g(x+1)$ donne un équivalent.`
    ] },
    { type: "methode", titre: "Trouver un équivalent avec une relation",
      texte: T`Quand $g$ est monotone et que l'on connaît $g(x)+g(x+1)$, on encadre $2g(x)$ entre deux valeurs de cette somme.`,
      exemple: T`Équivalent en $+\infty$ de $g(x)=\int_0^1\frac{t^x}{1+t}\,\mathrm{d}t$.`,
      etapes: [
        ["Relation", T`$g(x)+g(x+1)=\int_0^1t^x\,\frac{1+t}{1+t}\,\mathrm{d}t=\frac{1}{x+1}$.`],
        ["Monotonie", T`Pour $t\in{]}0\,;\,1]$, $x\mapsto t^x$ décroît : $g$ est décroissante.`],
        ["Encadrer", T`$g(x)+g(x+1)\leqslant2g(x)\leqslant g(x-1)+g(x)$, donc $\frac{1}{x+1}\leqslant2g(x)\leqslant\frac1x$ pour $x\geqslant1$.`],
        ["Conclure", T`$g(x)\sim\frac{1}{2x}$.`]
      ] },
    { type: "pieges", items: [
      ["Chercher un chapeau pour tous les x", T`Une limite en $a$ ne dépend que des $x$ proches de $a$. On peut se limiter à $x\geqslant1$ pour étudier $+\infty$.`],
      ["Oublier le facteur x", T`Dans les deux théorèmes, c'est $x\,L(x)$ qui a une limite, pas $L(x)$.`],
      ["Utiliser la réciproque", T`Pour $h(t)=\sin t$, $x\,L(x)=\frac{x}{1+x^2}\to0$ quand $x\to0$, et pourtant $\sin$ n'a pas de limite en $+\infty$.`]
    ] }
  ],
  atoi: T`Soit $g(x)=\int_0^{+\infty}\frac{e^{-xt}}{1+t}\,\mathrm{d}t$, pour $x>0$. Trouve un équivalent de $g$ en $+\infty$. Montre ensuite, avec $v=x(1+t)$, que $g(x)\sim-\ln x$ quand $x\to0^+$.`
},
/* ================================================================== 29.7 */
{
  id: "parametre-derivee", num: "29.7", titre: "Dériver sous l'intégrale", court: "Dérivation", duree: 45,
  accroche: T`Si chaque tranche change un peu, l'aire change un peu : la dérivée de l'intégrale devrait être l'intégrale de la dérivée. C'est vrai, si un chapeau couvre la dérivée. Attention : c'est bien elle qu'il faut couvrir, et non la fonction de départ.`,
  avant: [["Continuité d'une intégrale à paramètre", "parametre-continuite"], ["Dérivées partielles", "derivees-partielles"], ["Inégalité des accroissements finis", "lipschitz"]],
  vignette: "derintfig",
  blocs: [
    { type: "def", titre: "Dériver sous le signe intégral", figure: "derintfig",
      texte: T`Soit $g(x)=\int_If(x,t)\,\mathrm{d}t$. On note $\frac{\partial f}{\partial x}(x,t)$ la dérivée de $x\mapsto f(x,t)$, à $t$ fixé. <strong>Dériver sous l'intégrale</strong>, c'est écrire`,
      formule: T`g'(x)=\int_I\frac{\partial f}{\partial x}(x,t)\,\mathrm{d}t`,
      suite: T`Sur la figure, l'aire comprise entre deux tranches voisines, divisée par leur écart, donne la pente de $g$.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Théorème de dérivation", colle: "la dérivation d'une intégrale à paramètre",
      enonce: T`On suppose que : pour tout $t\in I$, $x\mapsto f(x,t)$ est de classe $C^1$ sur l'intervalle $A$ ; pour tout $x\in A$, $t\mapsto f(x,t)$ est <strong>intégrable</strong> sur $I$ et $t\mapsto\frac{\partial f}{\partial x}(x,t)$ est continue par morceaux ; il existe $\varphi$ positive et intégrable sur $I$ telle que $\left|\frac{\partial f}{\partial x}(x,t)\right|\leqslant\varphi(t)$ pour tous $x\in A$ et $t\in I$. Alors $g:x\mapsto\int_If(x,t)\,\mathrm{d}t$ est de classe $C^1$ sur $A$, et $g'(x)=\int_I\frac{\partial f}{\partial x}(x,t)\,\mathrm{d}t$.`,
      demo: [
        [T`Soit $x\in A$ et $(x_n)$ une suite de $A\setminus\{x\}$ qui tend vers $x$. Écris le taux d'accroissement de $g$ comme une intégrale.`, T`$\frac{g(x_n)-g(x)}{x_n-x}=\int_Ih_n(t)\,\mathrm{d}t$, avec $h_n(t)=\frac{f(x_n,t)-f(x,t)}{x_n-x}$.`, T`Soit $x\in A$ et $(x_n)$ une suite d'éléments de $A$, différents de $x$, qui tend vers $x$. Par linéarité, $\frac{g(x_n)-g(x)}{x_n-x}=\int_Ih_n(t)\,\mathrm{d}t$, avec $h_n(t)=\frac{f(x_n,t)-f(x,t)}{x_n-x}$.`],
        [T`Quelle est la limite simple de $h_n$ ? Comment dominer ?`, T`$h_n(t)\to\frac{\partial f}{\partial x}(x,t)$. D'après l'inégalité des accroissements finis, $|h_n(t)|\leqslant\varphi(t)$.`, T`À $t$ fixé, $h_n(t)\to\frac{\partial f}{\partial x}(x,t)$, par définition de la dérivée. D'après l'inégalité des accroissements finis, appliquée à $x\mapsto f(x,t)$ dont la dérivée est majorée en valeur absolue par $\varphi(t)$, on a $|h_n(t)|\leqslant\varphi(t)$.`],
        [T`Conclus, puis montre que $g'$ est continue.`, T`Par convergence dominée, $g'(x)=\int_I\frac{\partial f}{\partial x}(x,t)\,\mathrm{d}t$. Le théorème de continuité s'applique à $\frac{\partial f}{\partial x}$.`, T`Par convergence dominée, le taux d'accroissement tend vers $\int_I\frac{\partial f}{\partial x}(x,t)\,\mathrm{d}t$ : $g$ est dérivable en $x$, et sa dérivée est cette intégrale. Enfin, $\frac{\partial f}{\partial x}$ vérifie les hypothèses du théorème de continuité, avec le même $\varphi$ : $g'$ est continue.`]
      ] },
    { type: "thm", fil: ["pt"], admis: true, titre: "Théorème de dérivation",
      enonce: T`On suppose que : pour tout $t\in I$, $x\mapsto f(x,t)$ est de classe $C^1$ sur l'intervalle $A$ ; pour tout $x\in A$, $t\mapsto f(x,t)$ est continue et <strong>intégrable</strong> sur $I$, et $t\mapsto\frac{\partial f}{\partial x}(x,t)$ est continue sur $I$ ; il existe $\varphi$ positive, continue et intégrable sur $I$ telle que $\left|\frac{\partial f}{\partial x}(x,t)\right|\leqslant\varphi(t)$ pour tous $x\in A$ et $t\in I$. Alors $g:x\mapsto\int_If(x,t)\,\mathrm{d}t$ est de classe $C^1$ sur $A$, et $g'(x)=\int_I\frac{\partial f}{\partial x}(x,t)\,\mathrm{d}t$.`,
      note: T`La démonstration est hors programme en PT. Comme pour la continuité, une domination seulement locale doit être proposée par l'énoncé.` },
    { type: "prop", titre: "À connaître", items: [
      T`On domine <strong>la dérivée partielle</strong>. Pour $f$ elle-même, l'intégrabilité à $x$ fixé suffit.`,
      T`Être de classe $C^1$ est une propriété locale : une domination sur chaque segment $[a\,;\,b]\subset A$ suffit.`,
      T`Si $I$ est un segment $[c\,;\,d]$ et si $\frac{\partial f}{\partial x}$ est continue sur $[a\,;\,b]\times[c\,;\,d]$, elle y est bornée : une constante sert de chapeau.`
    ] },
    { type: "thm", titre: "Dériver une transformée de Laplace", colle: T`la dérivée de $x\mapsto\int_0^{+\infty}e^{-xt}h(t)\,\mathrm{d}t$, pour $h$ continue et bornée`,
      enonce: T`Soit $h$ continue et bornée sur $[0\,;\,+\infty[$. La fonction $g:x\mapsto\int_0^{+\infty}e^{-xt}h(t)\,\mathrm{d}t$ est de classe $C^1$ sur $]0\,;\,+\infty[$, et $g'(x)=-\int_0^{+\infty}t\,e^{-xt}h(t)\,\mathrm{d}t$.`,
      demo: [
        [T`Calcule $\frac{\partial f}{\partial x}$ pour $f(x,t)=e^{-xt}h(t)$.`, T`$\frac{\partial f}{\partial x}(x,t)=-t\,e^{-xt}h(t)$, continue en $x$ et en $t$.`, T`Soit $f(x,t)=e^{-xt}h(t)$. À $t$ fixé, elle est de classe $C^1$ en $x$, et $\frac{\partial f}{\partial x}(x,t)=-t\,e^{-xt}h(t)$. À $x>0$ fixé, $t\mapsto f(x,t)$ est intégrable, et $t\mapsto\frac{\partial f}{\partial x}(x,t)$ est continue.`],
        [T`Domine cette dérivée pour $x\geqslant a$, avec $a>0$.`, T`$\left|t\,e^{-xt}h(t)\right|\leqslant M\,t\,e^{-at}$, intégrable sur $[0\,;\,+\infty[$.`, T`Soit $a>0$ et $M$ un majorant de $|h|$. Pour $x\geqslant a$, $\left|\frac{\partial f}{\partial x}(x,t)\right|\leqslant M\,t\,e^{-at}$, qui est intégrable sur $[0\,;\,+\infty[$ et ne dépend pas de $x$.`],
        [T`Conclus.`, T`$g$ est de classe $C^1$ sur $[a\,;\,+\infty[$ pour tout $a>0$, donc sur $]0\,;\,+\infty[$.`, T`Le théorème s'applique sur $[a\,;\,+\infty[$, pour tout $a>0$ : $g$ est de classe $C^1$ sur $]0\,;\,+\infty[$, avec la formule annoncée.`]
      ] },
    { type: "methode", titre: "Montrer que g est de classe C¹",
      texte: T`Quatre lignes : $f(\cdot,t)$ de classe $C^1$ et sa dérivée ; $f(x,\cdot)$ intégrable ; $\frac{\partial f}{\partial x}(x,\cdot)$ continue ; un chapeau pour $\frac{\partial f}{\partial x}$.`,
      exemple: T`Montrer que $g(x)=\int_0^{+\infty}\frac{\arctan(xt)}{t(1+t^2)}\,\mathrm{d}t$ est de classe $C^1$ sur $[0\,;\,+\infty[$, et écrire $g'(x)$.`,
      etapes: [
        ["Dériver à t fixé", T`Pour $t>0$, $x\mapsto\frac{\arctan(xt)}{t(1+t^2)}$ est de classe $C^1$, de dérivée $\frac{1}{(1+x^2t^2)(1+t^2)}$.`],
        ["Intégrabilité à x fixé", T`$0\leqslant\arctan(xt)\leqslant xt$, donc $0\leqslant f(x,t)\leqslant\frac{x}{1+t^2}$ : $f(x,\cdot)$ est intégrable sur $]0\,;\,+\infty[$.`],
        ["Dominer la dérivée", T`$0\leqslant\frac{1}{(1+x^2t^2)(1+t^2)}\leqslant\frac{1}{1+t^2}$, intégrable et indépendant de $x$.`],
        ["Conclure", T`$g$ est de classe $C^1$ sur $[0\,;\,+\infty[$ et $g'(x)=\int_0^{+\infty}\frac{\mathrm{d}t}{(1+x^2t^2)(1+t^2)}$.`]
      ] },
    { type: "pieges", items: [
      [T`Dominer $f$ au lieu de sa dérivée`, T`$|\sin(xt)\,e^{-t}|\leqslant e^{-t}$ prouve la continuité. Pour dériver, il faut majorer $|t\cos(xt)\,e^{-t}|\leqslant t\,e^{-t}$.`],
      ["Oublier que la borne dépend de x", T`Pour $\int_0^xf(x,t)\,\mathrm{d}t$, le théorème ne s'applique pas directement. On pose $t=xu$ pour fixer les bornes.`],
      ["Dériver par rapport à t", T`$\frac{\partial}{\partial x}\left(e^{-xt}\right)=-t\,e^{-xt}$. La dérivée par rapport à $t$ serait $-x\,e^{-xt}$.`]
    ] }
  ],
  atoi: T`Montre que $g(x)=\int_0^{+\infty}e^{-t}\cos(xt)\,\mathrm{d}t$ est de classe $C^1$ sur $\mathbb{R}$, et écris $g'(x)$ comme une intégrale. Vérifie ta formule avec $g(x)=\frac{1}{1+x^2}$.`
},
/* ================================================================== 29.8 */
{
  id: "parametre-classe", num: "29.8", fil: ["mp", "pc", "psi"], titre: "Dériver plusieurs fois", court: "Dérivées successives", duree: 40,
  accroche: T`Dériver une fois fait sortir un facteur $t$. Dériver dix fois en fait sortir dix. On obtient d'un seul coup toutes les intégrales de $t^ke^{-t}$, ou de $t^{2k}e^{-t^2}$, sans une seule intégration par parties.`,
  avant: [["Dériver sous l'intégrale", "parametre-derivee"], ["L'intégrale de Gauss et ses voisines", "integrale-gauss"]],
  vignette: "momentsfig",
  blocs: [
    { type: "def", titre: "Ce que font les dérivées successives", figure: "momentsfig",
      texte: T`Soit $h$ continue et bornée sur $[0\,;\,+\infty[$, et $g(x)=\int_0^{+\infty}e^{-xt}h(t)\,\mathrm{d}t$ pour $x>0$. On va montrer que $g$ est de classe $C^\infty$, et que`,
      formule: T`(-1)^kg^{(k)}(x)=\int_0^{+\infty}t^k\,e^{-xt}h(t)\,\mathrm{d}t`,
      suite: T`Sur la figure, $h=1$ : chaque dérivation multiplie par $t$ et pousse la bosse vers la droite.` },
    { type: "thm", titre: "Classe C^k d'une intégrale à paramètre".replace("C^k", "$C^k$"), colle: T`la classe $C^k$ d'une intégrale à paramètre`,
      enonce: T`Soit $k\geqslant1$. On suppose que, pour tout $t\in I$, $x\mapsto f(x,t)$ est de classe $C^k$ sur $A$ ; que, pour tout $x\in A$, les fonctions $t\mapsto\frac{\partial^jf}{\partial x^j}(x,t)$, pour $0\leqslant j\leqslant k-1$, sont <strong>intégrables</strong> sur $I$, et que $t\mapsto\frac{\partial^kf}{\partial x^k}(x,t)$ est continue par morceaux ; que $\frac{\partial^kf}{\partial x^k}$ est <strong>dominée</strong> sur tout segment de $A$. Alors $g$ est de classe $C^k$ sur $A$, et $g^{(j)}(x)=\int_I\frac{\partial^jf}{\partial x^j}(x,t)\,\mathrm{d}t$ pour $0\leqslant j\leqslant k$.`,
      demo: [
        [T`Soit $[a\,;\,b]\subset A$, et $\varphi$ un chapeau pour la dérivée d'ordre $k$. Peut-on en déduire un chapeau pour la dérivée d'ordre $k-1$ ?`, T`Oui, avec les accroissements finis : $\left|\frac{\partial^{k-1}f}{\partial x^{k-1}}(x,t)\right|\leqslant\left|\frac{\partial^{k-1}f}{\partial x^{k-1}}(a,t)\right|+(b-a)\varphi(t)$, qui est intégrable.`, T`Soit $[a\,;\,b]$ un segment de $A$, et $\varphi$ intégrable qui domine $\frac{\partial^kf}{\partial x^k}$ sur $[a\,;\,b]\times I$. D'après l'inégalité des accroissements finis, $\left|\frac{\partial^{k-1}f}{\partial x^{k-1}}(x,t)\right|\leqslant\left|\frac{\partial^{k-1}f}{\partial x^{k-1}}(a,t)\right|+(b-a)\varphi(t)$ pour $x\in[a\,;\,b]$. Le membre de droite est intégrable et ne dépend pas de $x$.`],
        [T`Que peut-on faire de proche en proche ?`, T`On domine ainsi toutes les dérivées, de l'ordre $k$ à l'ordre $1$, sur $[a\,;\,b]$.`, T`De proche en proche, en descendant, on domine toutes les dérivées partielles d'ordre $k,k-1,\ldots,1$ sur $[a\,;\,b]\times I$.`],
        [T`Conclus avec le théorème de dérivation.`, T`On l'applique $k$ fois : à $f$, puis à $\frac{\partial f}{\partial x}$, et ainsi de suite.`, T`Le théorème de dérivation s'applique alors à $f$, puis à $\frac{\partial f}{\partial x}$, et ainsi de suite jusqu'à $\frac{\partial^{k-1}f}{\partial x^{k-1}}$. Sur tout segment de $A$, donc sur $A$, $g$ est de classe $C^k$, avec les formules annoncées.`]
      ] },
    { type: "thm", titre: "Toutes les intégrales d'un coup", colle: T`$\int_0^{+\infty}t^ke^{-xt}\,\mathrm{d}t=\frac{k!}{x^{k+1}}$, en dérivant $\frac1x$`,
      enonce: T`Pour tout $x>0$ et tout $k\in\mathbb{N}$, $\int_0^{+\infty}t^ke^{-xt}\,\mathrm{d}t=\frac{k!}{x^{k+1}}$.`,
      demo: [
        [T`Quelle fonction faut-il dériver ?`, T`$g(x)=\int_0^{+\infty}e^{-xt}\,\mathrm{d}t=\frac1x$ sur $]0\,;\,+\infty[$.`, T`Pour $x>0$, $g(x)=\int_0^{+\infty}e^{-xt}\,\mathrm{d}t=\frac1x$. La dérivée partielle d'ordre $k$ de $e^{-xt}$ est $(-t)^ke^{-xt}$.`],
        [T`Vérifie les hypothèses pour $x\geqslant a>0$.`, T`$t^je^{-xt}$ est intégrable pour tout $j$, et $t^ke^{-xt}\leqslant t^ke^{-at}$.`, T`Pour tout $j$, $t\mapsto t^je^{-xt}$ est intégrable, et, pour $x\geqslant a>0$, $\left|(-t)^ke^{-xt}\right|\leqslant t^ke^{-at}$, intégrable et indépendant de $x$. Donc $g$ est de classe $C^k$, et $g^{(k)}(x)=(-1)^k\int_0^{+\infty}t^ke^{-xt}\,\mathrm{d}t$.`],
        [T`Calcule $g^{(k)}$ autrement.`, T`La dérivée $k$-ième de $\frac1x$ est $\frac{(-1)^kk!}{x^{k+1}}$.`, T`Par ailleurs, $g(x)=\frac1x$, donc $g^{(k)}(x)=\frac{(-1)^kk!}{x^{k+1}}$. On compare : $\int_0^{+\infty}t^ke^{-xt}\,\mathrm{d}t=\frac{k!}{x^{k+1}}$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Pour montrer que $g$ est de classe $C^\infty$, on applique le théorème pour <strong>chaque</strong> $k$. Le chapeau peut dépendre de $k$.`,
      T`Seule la dernière dérivée doit être dominée. Pour les autres, l'intégrabilité à $x$ fixé suffit.`,
      T`En pratique, on domine souvent toutes les dérivées d'un coup : $|t^k\cos(xt)\,e^{-t^2}|\leqslant t^ke^{-t^2}$ pour $t\geqslant0$, par exemple.`
    ] },
    { type: "methode", titre: "Montrer que g est de classe C^∞".replace("C^∞", "$C^\\infty$"),
      texte: T`On écrit la dérivée partielle d'ordre $k$, pour $k$ quelconque. On la domine sur un segment. On conclut pour tout $k$. On peut ensuite chercher une relation entre $g$ et ses dérivées.`,
      exemple: T`Montrer que $g(x)=\int_0^{+\infty}\frac{e^{-xt}}{1+t^2}\,\mathrm{d}t$ est de classe $C^\infty$ sur $]0\,;\,+\infty[$, et trouver une équation différentielle.`,
      etapes: [
        ["Dérivées partielles", T`$\frac{\partial^kf}{\partial x^k}(x,t)=\frac{(-t)^ke^{-xt}}{1+t^2}$, intégrable pour tout $x>0$.`],
        ["Domination", T`Pour $x\geqslant a>0$, sa valeur absolue est au plus $t^ke^{-at}$, intégrable sur $[0\,;\,+\infty[$. Donc $g$ est de classe $C^\infty$.`],
        ["Relation", T`$g''(x)+g(x)=\int_0^{+\infty}\frac{(t^2+1)e^{-xt}}{1+t^2}\,\mathrm{d}t=\int_0^{+\infty}e^{-xt}\,\mathrm{d}t=\frac1x$.`]
      ] },
    { type: "pieges", items: [
      ["Dominer seulement à l'ordre 1", T`Chaque dérivation change la fonction. $\frac{1}{1+t^2}$ est intégrable, mais $\frac{t}{1+t^2}$ ne l'est pas : $\int_0^{+\infty}\frac{\cos(xt)}{1+t^2}\,\mathrm{d}t$ ne se dérive pas ainsi sur $\mathbb{R}$.`],
      ["Perdre le signe", T`Chaque dérivation de $e^{-xt}$ donne un facteur $-t$ : le signe est $(-1)^k$.`],
      ["Croire qu'une fonction de classe C^∞ est développable".replace("C^∞", "C infini"), T`$g(x)=\int_0^{+\infty}\frac{e^{-t}}{1+xt}\,\mathrm{d}t$ est de classe $C^\infty$ sur $[0\,;\,+\infty[$, mais sa série de Taylor en $0$ a un rayon nul. Voir les exercices à rédiger.`]
    ] }
  ],
  atoi: T`On sait que $\int_{-\infty}^{+\infty}e^{-xt^2}\,\mathrm{d}t=\sqrt{\frac\pi x}$ pour $x>0$. En dérivant deux fois, calcule $\int_{-\infty}^{+\infty}t^2e^{-t^2}\,\mathrm{d}t$ et $\int_{-\infty}^{+\infty}t^4e^{-t^2}\,\mathrm{d}t$.`
},
/* ================================================================== 29.9 */
{
  id: "calculer-parametre", num: "29.9", titre: "Introduire un paramètre pour calculer", court: "Calculer avec un paramètre", duree: 45,
  accroche: T`Une intégrale résiste ? Ajoute une lettre. Cela semble compliquer le problème, et c'est le contraire : on peut maintenant dériver par rapport à cette lettre, et la dérivée est parfois facile. Le physicien Richard Feynman en avait fait sa marque de fabrique.`,
  avant: [["Dériver sous l'intégrale", "parametre-derivee"], ["Équations différentielles d'ordre 1", "ordre-un"], ["L'intégrale de Gauss et ses voisines", "integrale-gauss"]],
  vignette: "cosgaussfig",
  blocs: [
    { type: "def", titre: "Une cloche qui oscille", figure: "cosgaussfig",
      texte: T`On veut calculer, pour tout $x$ réel,`,
      formule: T`g(x)=\int_{-\infty}^{+\infty}e^{-t^2}\cos(xt)\,\mathrm{d}t`,
      suite: T`Aucune primitive usuelle. Mais $g(0)=\sqrt\pi$ est connu, et $g'$ s'exprime avec $g$. Sur la figure, plus $x$ est grand, plus les oscillations se compensent : $g(x)$ tend vite vers $0$.` },
    { type: "thm", titre: "La cloche se transforme en cloche", colle: T`$\int_{-\infty}^{+\infty}e^{-t^2}\cos(xt)\,\mathrm{d}t=\sqrt\pi\,e^{-\frac{x^2}{4}}$`,
      enonce: T`Pour tout $x\in\mathbb{R}$, $\int_{-\infty}^{+\infty}e^{-t^2}\cos(xt)\,\mathrm{d}t=\sqrt\pi\,e^{-\frac{x^2}{4}}$.`,
      demo: [
        [T`Dérive sous l'intégrale, en vérifiant les hypothèses.`, T`$\left|\frac{\partial f}{\partial x}(x,t)\right|=\left|-t\,e^{-t^2}\sin(xt)\right|\leqslant|t|\,e^{-t^2}$, intégrable sur $\mathbb{R}$.`, T`Soit $f(x,t)=e^{-t^2}\cos(xt)$. Elle est de classe $C^1$ en $x$, intégrable en $t$, car $|f(x,t)|\leqslant e^{-t^2}$, et $\left|\frac{\partial f}{\partial x}(x,t)\right|=\left|t\,e^{-t^2}\sin(xt)\right|\leqslant|t|\,e^{-t^2}$, intégrable sur $\mathbb{R}$ et indépendant de $x$. Donc $g$ est de classe $C^1$, et $g'(x)=-\int_{-\infty}^{+\infty}t\,e^{-t^2}\sin(xt)\,\mathrm{d}t$.`],
        [T`Intègre par parties, en primitivant $-t\,e^{-t^2}$.`, T`Le crochet est nul, et $g'(x)=-\frac x2\int_{-\infty}^{+\infty}e^{-t^2}\cos(xt)\,\mathrm{d}t=-\frac x2\,g(x)$.`, T`Une primitive de $-t\,e^{-t^2}$ est $\frac12e^{-t^2}$. Le crochet $\left[\frac12e^{-t^2}\sin(xt)\right]$ est nul aux deux bornes, donc $g'(x)=-\frac12\int_{-\infty}^{+\infty}e^{-t^2}\,x\cos(xt)\,\mathrm{d}t=-\frac x2\,g(x)$.`],
        [T`Résous l'équation différentielle.`, T`$g(x)=g(0)\,e^{-\frac{x^2}{4}}$, et $g(0)=\sqrt\pi$.`, T`$g$ est solution de $y'+\frac x2y=0$ : $g(x)=g(0)\,e^{-\frac{x^2}{4}}$. Comme $g(0)=\int_{-\infty}^{+\infty}e^{-t^2}\,\mathrm{d}t=\sqrt\pi$, on obtient le résultat.`]
      ] },
    { type: "thm", titre: "Un logarithme au dénominateur", colle: T`$\int_0^1\frac{t^x-1}{\ln t}\,\mathrm{d}t=\ln(1+x)$, pour $x\geqslant0$`,
      enonce: T`Pour tout $x\geqslant0$, $\int_0^1\frac{t^x-1}{\ln t}\,\mathrm{d}t=\ln(1+x)$.`,
      demo: [
        [T`Pourquoi l'intégrale existe-t-elle, à $x$ fixé ?`, T`En $0$, la fonction tend vers $0$. En $1$, elle tend vers $x$. Elle se prolonge par continuité sur $[0\,;\,1]$.`, T`Soit $f(x,t)=\frac{t^x-1}{\ln t}$ sur $[0\,;\,+\infty[\times]0\,;\,1[$. Quand $t\to0$, elle tend vers $0$. Quand $t\to1$, $t^x-1=e^{x\ln t}-1\sim x\ln t$, donc elle tend vers $x$. Elle se prolonge en une fonction continue sur le segment $[0\,;\,1]$ : elle est intégrable.`],
        [T`Dérive par rapport à $x$, et domine.`, T`$\frac{\partial f}{\partial x}(x,t)=\frac{\ln t\times t^x}{\ln t}=t^x$, et $0\leqslant t^x\leqslant1$ pour $x\geqslant0$.`, T`$\frac{\partial f}{\partial x}(x,t)=t^x$, et $0\leqslant t^x\leqslant1$ pour $x\geqslant0$ : la constante $1$ est intégrable sur $]0\,;\,1[$. Donc $g:x\mapsto\int_0^1f(x,t)\,\mathrm{d}t$ est de classe $C^1$ sur $[0\,;\,+\infty[$, et $g'(x)=\int_0^1t^x\,\mathrm{d}t=\frac{1}{x+1}$.`],
        [T`Trouve la constante.`, T`$g(0)=0$, donc $g(x)=\ln(1+x)$.`, T`Donc $g(x)=\ln(1+x)+c$. Comme $g(0)=\int_0^10\,\mathrm{d}t=0$, $c=0$.`]
      ] },
    { type: "prop", titre: "Trois façons de finir", items: [
      T`<strong>$g'$ se calcule</strong> : on en prend une primitive, et on trouve la constante avec une valeur connue ou une limite.`,
      T`<strong>$g'$ s'exprime avec $g$</strong> : on résout une équation différentielle. L'intégration par parties est souvent la clé.`,
      T`<strong>$g(x)$ est lié à $g(-x)$, $g\left(\frac1x\right)$ ou $g(x+1)$</strong> : on cherche un changement de variable.`
    ] },
    { type: "methode", titre: "Placer le paramètre au bon endroit",
      texte: T`On repère ce qui gêne : un $\ln t$ ou un $t$ au dénominateur. On place $x$ pour que la dérivation le fasse disparaître. À la fin, on remplace $x$ par la valeur utile.`,
      exemple: T`Calculer $K=\int_0^{+\infty}\frac{\arctan t}{t(1+t^2)}\,\mathrm{d}t$.`,
      etapes: [
        ["Introduire x", T`On pose $g(x)=\int_0^{+\infty}\frac{\arctan(xt)}{t(1+t^2)}\,\mathrm{d}t$ : la dérivée fait disparaître $t$. On a vu à la fiche 29.7 que $g$ est de classe $C^1$ sur $[0\,;\,+\infty[$.`],
        ["Calculer la dérivée", T`Pour $x\geqslant0$ et $x\neq1$, on décompose $\frac{1}{(1+x^2t^2)(1+t^2)}=\frac{1}{1-x^2}\left(\frac{1}{1+t^2}-\frac{x^2}{1+x^2t^2}\right)$. Donc $g'(x)=\frac{1}{1-x^2}\left(\frac\pi2-\frac{\pi x}{2}\right)=\frac{\pi}{2(1+x)}$. Par continuité de $g'$, c'est vrai aussi en $1$.`],
        ["Primitive et constante", T`$g(0)=0$, donc $g(x)=\frac\pi2\ln(1+x)$.`],
        ["Conclure", T`$K=g(1)=\frac{\pi\ln2}{2}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la constante", T`$g'(x)=\frac{1}{x+1}$ donne $g(x)=\ln(1+x)+c$. Il faut une valeur de $g$ pour conclure.`],
      ["Prendre une valeur au bord sans justifier", T`Si $g$ est connue sur $]0\,;\,+\infty[$ et que l'on veut $g(0)$, il faut prouver que $g$ est continue en $0$.`],
      ["Diviser par zéro en route", T`La décomposition en éléments simples peut échouer pour une valeur de $x$. La continuité de $g'$ répare l'oubli.`]
    ] }
  ],
  atoi: T`Soit $a>0$. En étudiant $g(x)=\int_0^{+\infty}\frac{e^{-t}-e^{-xt}}{t}\,\mathrm{d}t$ sur $[a\,;\,+\infty[$, calcule $g(x)$ pour tout $x>0$. Déduis-en $\int_0^{+\infty}\frac{e^{-2t}-e^{-5t}}{t}\,\mathrm{d}t$.`
},
/* ================================================================== 29.10 */
{
  id: "fonction-gamma", num: "29.10", titre: "La fonction Gamma", court: "Fonction Gamma", duree: 45,
  accroche: T`Que vaut « un demi, factorielle » ? La question paraît absurde, et Euler y a répondu en 1729. Une intégrale à paramètre prolonge la factorielle à tous les nombres positifs. La réponse contient $\sqrt\pi$.`,
  avant: [["Étudier une intégrale, borne par borne", "etudier-integrabilite"], ["Intégrer par parties jusqu'à la borne", "ipp-generalisee"], ["Dériver sous l'intégrale", "parametre-derivee"]],
  vignette: "gammafig",
  blocs: [
    { type: "def", titre: "La fonction Gamma d'Euler", figure: "gammafig",
      texte: T`Pour $x>0$, on pose`,
      formule: T`\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}\,\mathrm{d}t`,
      suite: T`La figure montre l'aire à gauche et la courbe de $\Gamma$ à droite. Aux entiers, on y lit des factorielles.` },
    { type: "thm", titre: "Domaine de définition", colle: T`$\int_0^{+\infty}t^{x-1}e^{-t}\,\mathrm{d}t$ converge si et seulement si $x>0$`,
      enonce: T`Soit $x\in\mathbb{R}$. L'intégrale $\int_0^{+\infty}t^{x-1}e^{-t}\,\mathrm{d}t$ converge si et seulement si $x>0$.`,
      demo: [
        [T`Étudie la borne $+\infty$.`, T`$t^2\times t^{x-1}e^{-t}\to0$ : la fonction est intégrable sur $[1\,;\,+\infty[$ pour tout $x$.`, T`$t\mapsto t^{x-1}e^{-t}$ est continue et positive sur $]0\,;\,+\infty[$. Par croissances comparées, $t^2\,t^{x-1}e^{-t}\to0$ en $+\infty$ : elle est négligeable devant $\frac{1}{t^2}$, donc intégrable sur $[1\,;\,+\infty[$, pour tout $x$ réel.`],
        [T`Étudie la borne $0$.`, T`$t^{x-1}e^{-t}\sim t^{x-1}=\frac{1}{t^{1-x}}$ : intégrable sur $]0\,;\,1]$ si et seulement si $1-x<1$.`, T`En $0$, $t^{x-1}e^{-t}\sim\frac{1}{t^{1-x}}$. D'après le critère de Riemann, elle est intégrable sur $]0\,;\,1]$ si et seulement si $1-x<1$, c'est-à-dire $x>0$.`]
      ] },
    { type: "thm", titre: "Relation fonctionnelle", colle: T`$\Gamma(x+1)=x\,\Gamma(x)$, $\Gamma(n+1)=n!$ et $\Gamma\left(\frac12\right)=\sqrt\pi$`,
      enonce: T`Pour tout $x>0$, $\Gamma(x+1)=x\,\Gamma(x)$. Donc $\Gamma(n+1)=n!$ pour tout $n\in\mathbb{N}$. De plus, $\Gamma\left(\frac12\right)=\sqrt\pi$.`,
      demo: [
        [T`Intègre $\Gamma(x+1)$ par parties.`, T`$\Gamma(x+1)=\left[-t^xe^{-t}\right]_0^{+\infty}+x\int_0^{+\infty}t^{x-1}e^{-t}\,\mathrm{d}t=x\,\Gamma(x)$.`, T`On dérive $t^x$ et on primitive $e^{-t}$. Comme $x>0$, $t^xe^{-t}\to0$ en $0$ et en $+\infty$ : le crochet est nul, et $\Gamma(x+1)=x\int_0^{+\infty}t^{x-1}e^{-t}\,\mathrm{d}t=x\,\Gamma(x)$.`],
        [T`Déduis-en $\Gamma(n+1)$.`, T`$\Gamma(1)=\int_0^{+\infty}e^{-t}\,\mathrm{d}t=1$. Par récurrence, $\Gamma(n+1)=n!$.`, T`$\Gamma(1)=\int_0^{+\infty}e^{-t}\,\mathrm{d}t=1=0!$. Si $\Gamma(n)=(n-1)!$, alors $\Gamma(n+1)=n\times(n-1)!=n!$ : on conclut par récurrence.`],
        [T`Calcule $\Gamma\left(\frac12\right)$ avec $u=\sqrt t$.`, T`$\Gamma\left(\frac12\right)=\int_0^{+\infty}\frac{e^{-t}}{\sqrt t}\,\mathrm{d}t=2\int_0^{+\infty}e^{-u^2}\,\mathrm{d}u=\sqrt\pi$.`, T`Avec $u=\sqrt t$, $\frac{\mathrm{d}t}{\sqrt t}=2\,\mathrm{d}u$ : $\Gamma\left(\frac12\right)=2\int_0^{+\infty}e^{-u^2}\,\mathrm{d}u=\sqrt\pi$, d'après l'intégrale de Gauss.`]
      ] },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Régularité", colle: T`$\Gamma$ est de classe $C^\infty$ sur $]0\,;\,+\infty[$`,
      enonce: T`$\Gamma$ est de classe $C^\infty$ sur $]0\,;\,+\infty[$, et $\Gamma^{(k)}(x)=\int_0^{+\infty}(\ln t)^k\,t^{x-1}e^{-t}\,\mathrm{d}t$ pour tout $k\in\mathbb{N}$.`,
      demo: [
        [T`Quelle est la dérivée partielle d'ordre $k$ de $t^{x-1}e^{-t}$ ?`, T`$t^{x-1}=e^{(x-1)\ln t}$ : chaque dérivation donne un facteur $\ln t$.`, T`Pour $t>0$, $t^{x-1}e^{-t}=e^{(x-1)\ln t}e^{-t}$ est de classe $C^\infty$ en $x$, et sa dérivée d'ordre $k$ est $(\ln t)^k\,t^{x-1}e^{-t}$.`],
        [T`Domine-la pour $x\in[a\,;\,b]$, avec $0<a<b$.`, T`$t^{x-1}\leqslant t^{a-1}$ si $t\leqslant1$, et $t^{x-1}\leqslant t^{b-1}$ si $t\geqslant1$. Le chapeau est $|\ln t|^k(t^{a-1}+t^{b-1})e^{-t}$.`, T`Soit $0<a<b$. Pour $x\in[a\,;\,b]$, $t^{x-1}\leqslant t^{a-1}$ si $t\leqslant1$, et $t^{x-1}\leqslant t^{b-1}$ si $t\geqslant1$. Dans tous les cas, $|\ln t|^kt^{x-1}e^{-t}\leqslant|\ln t|^k(t^{a-1}+t^{b-1})e^{-t}$.`],
        [T`Ce chapeau est-il intégrable ?`, T`En $0$, il est négligeable devant $t^{\frac a2-1}$. En $+\infty$, il est négligeable devant $\frac{1}{t^2}$.`, T`En $0$, $|\ln t|^kt^{a-1}=o\left(t^{\frac a2-1}\right)$, et $\frac a2-1>-1$ : le chapeau est intégrable sur $]0\,;\,1]$. En $+\infty$, il est négligeable devant $\frac{1}{t^2}$. Le théorème s'applique sur $[a\,;\,b]$ pour tout $k$ : $\Gamma$ est de classe $C^\infty$ sur $]0\,;\,+\infty[$.`]
      ] },
    { type: "thm", fil: ["pt"], titre: "Continuité", colle: T`la continuité de $\Gamma$ sur $]0\,;\,+\infty[$, en travaillant sur $[a\,;\,b]$`,
      enonce: T`$\Gamma$ est continue sur $]0\,;\,+\infty[$.`,
      note: T`On travaille sur $[a\,;\,b]$, avec $0<a<b$ : c'est l'indication que l'énoncé doit te donner. De la même façon, $\Gamma$ est de classe $C^1$, avec $\Gamma'(x)=\int_0^{+\infty}\ln t\times t^{x-1}e^{-t}\,\mathrm{d}t$.`,
      demo: [
        [T`Soit $x\in[a\,;\,b]$. Majore $t^{x-1}$ par une expression sans $x$.`, T`$t^{x-1}\leqslant t^{a-1}$ si $t\leqslant1$, et $t^{x-1}\leqslant t^{b-1}$ si $t\geqslant1$. Donc $t^{x-1}\leqslant t^{a-1}+t^{b-1}$ pour tout $t>0$.`, T`Soit $0<a<b$ et $x\in[a\,;\,b]$. Si $0<t\leqslant1$, $t^{x-1}\leqslant t^{a-1}$. Si $t\geqslant1$, $t^{x-1}\leqslant t^{b-1}$. Dans tous les cas, $0\leqslant t^{x-1}e^{-t}\leqslant(t^{a-1}+t^{b-1})e^{-t}$.`],
        [T`Ce chapeau est-il intégrable ? Conclus.`, T`Oui, car $a>0$ et $b>0$ : son intégrale est $\Gamma(a)+\Gamma(b)$.`, T`Ce majorant ne dépend pas de $x$, et il est intégrable sur $]0\,;\,+\infty[$ : son intégrale est $\Gamma(a)+\Gamma(b)$. Les fonctions de $x$ et de $t$ sont continues : $\Gamma$ est continue sur $[a\,;\,b]$. C'est vrai pour tous $0<a<b$, donc sur $]0\,;\,+\infty[$.`]
      ] },
    { type: "prop", titre: "La courbe de Gamma", items: [
      T`$\Gamma(x)=\frac{\Gamma(x+1)}{x}\sim\frac1x$ quand $x\to0^+$, car $\Gamma(x+1)\to\Gamma(1)=1$.`,
      T`$\Gamma$ est convexe. Comme $\Gamma(1)=\Gamma(2)=1$, elle a un minimum entre $1$ et $2$, atteint vers $1{,}46$.`,
      T`$\Gamma\left(n+\frac12\right)=\frac{(2n)!}{4^nn!}\sqrt\pi$. Par exemple, $\Gamma\left(\frac32\right)=\frac{\sqrt\pi}{2}$ : c'est la réponse à « un demi, factorielle ».`
    ] },
    { type: "methode", titre: "Se ramener à Gamma",
      texte: T`Devant une intégrale $\int_0^{+\infty}t^\alpha e^{-bt^c}\,\mathrm{d}t$, on pose $u=bt^c$. On obtient une puissance de $u$ fois $e^{-u}$ : on lit la valeur de $x-1$.`,
      exemple: T`Calculer $\int_0^{+\infty}\sqrt t\,e^{-2t}\,\mathrm{d}t$.`,
      etapes: [
        ["Changer de variable", T`Avec $u=2t$, $\int_0^{+\infty}\sqrt t\,e^{-2t}\,\mathrm{d}t=\int_0^{+\infty}\sqrt{\frac u2}\,e^{-u}\,\frac{\mathrm{d}u}{2}=\frac{1}{2\sqrt2}\int_0^{+\infty}u^{\frac12}e^{-u}\,\mathrm{d}u$.`],
        ["Reconnaître Gamma", T`$u^{\frac12}=u^{\frac32-1}$ : l'intégrale est $\Gamma\left(\frac32\right)=\frac12\Gamma\left(\frac12\right)=\frac{\sqrt\pi}{2}$.`],
        ["Conclure", T`Le résultat est $\frac{\sqrt\pi}{4\sqrt2}=\frac{\sqrt{2\pi}}{8}$.`]
      ] },
    { type: "pieges", items: [
      ["Se tromper d'un rang", T`$\Gamma(n)=(n-1)!$, et non $n!$. L'exposant de $t$ est $x-1$.`],
      ["Oublier une borne dans le chapeau", T`$t^{x-1}\leqslant t^{b-1}$ est faux pour $t<1$. Il faut un morceau pour $0$ et un autre pour $+\infty$.`],
      ["Croire que Gamma est croissante", T`$\Gamma\left(\frac12\right)=\sqrt\pi\approx1{,}77$ est plus grand que $\Gamma(1)=1$. Elle décroît d'abord, puis elle croît.`]
    ] }
  ],
  atoi: T`Montre que, pour $x>1$, $\int_0^{+\infty}\frac{t^{x-1}}{e^t-1}\,\mathrm{d}t=\Gamma(x)\sum_{n=1}^{+\infty}\frac{1}{n^x}$.`
}
];
