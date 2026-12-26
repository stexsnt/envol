"use strict";
/* Chapitre 14 : intégration sur un segment. Même format que js/cours-suites.js.
   MPSI et MP2I seulement (mpsi: true) : fonctions continues par morceaux, continuité uniforme et théorème de Heine.
   La formule de Taylor avec reste intégral n'est pas exigible en PCSI et en PTSI : la fiche le dit. */
const COURS_INTEGRATION = [
/* ================================================================== 14.1 */
{
  id: "escalier", num: "14.1", titre: "Fonctions en escalier", court: "Escaliers", duree: 35,
  accroche: T`Mesurer l'aire sous une courbe, c'est difficile. Mesurer celle de quelques rectangles, c'est du calcul mental. Toute la théorie tient dans cette idée : coincer la courbe entre deux escaliers de plus en plus fins.`,
  avant: [["Calculer une intégrale", "integrales"], ["Intervalles", "intervalles"]],
  vignette: "escalierfig",
  blocs: [
    { type: "def", titre: "Subdivision, fonction en escalier",
      texte: T`Une <strong>subdivision</strong> de $[a\,;\,b]$ est une suite finie $a=x_0<x_1<\cdots<x_n=b$. Son <strong>pas</strong> est la plus grande des longueurs $x_{i+1}-x_i$. Une fonction $\varphi:[a\,;\,b]\to\mathbb{R}$ est <strong>en escalier</strong> s'il existe une subdivision telle que $\varphi$ soit constante sur chaque intervalle ouvert $]x_i\,;\,x_{i+1}[$. On dit que cette subdivision est adaptée à $\varphi$.`,
      suite: T`Aux points $x_i$ eux-mêmes, $\varphi$ prend les valeurs qu'elle veut. La partie entière, sur un segment, est en escalier.` },
    { type: "def", titre: "Intégrale d'une fonction en escalier", figure: "escalierfig",
      texte: T`Si $\varphi$ vaut $c_i$ sur $]x_i\,;\,x_{i+1}[$, son intégrale est la somme des aires des rectangles, comptées avec le signe de $c_i$ :`,
      formule: T`\int_a^b\varphi(t)\,\mathrm{d}t=\sum_{i=0}^{n-1}c_i\,(x_{i+1}-x_i)`,
      suite: T`Les valeurs aux points $x_i$ n'interviennent pas : une droite verticale a une aire nulle.` },
    { type: "thm", titre: "L'intégrale ne dépend pas de la subdivision", colle: "l'intégrale d'une fonction en escalier ne dépend pas de la subdivision adaptée",
      enonce: T`Deux subdivisions adaptées à $\varphi$ donnent la même somme.`,
      demo: [
        [T`Ajoute un seul point $y$ à une subdivision, entre $x_i$ et $x_{i+1}$. Que devient la somme ?`, T`Le terme $c_i(x_{i+1}-x_i)$ est remplacé par $c_i(y-x_i)+c_i(x_{i+1}-y)$ : c'est le même nombre.`, T`On ajoute un point $y$ entre $x_i$ et $x_{i+1}$. Le terme $c_i(x_{i+1}-x_i)$ est remplacé par $c_i(y-x_i)+c_i(x_{i+1}-y)$, qui lui est égal : la somme ne change pas.`],
        [T`Comment comparer deux subdivisions quelconques ?`, T`On les réunit : la réunion s'obtient à partir de chacune en ajoutant un nombre fini de points. Les deux sommes sont égales à celle de la réunion.`, T`Soit deux subdivisions adaptées. Leur réunion s'obtient à partir de chacune en ajoutant un nombre fini de points, donc les deux sommes sont égales à celle de la réunion.`]
      ] },
    { type: "thm", titre: "Encadrer une fonction monotone", colle: "l'encadrement d'une fonction monotone par des fonctions en escalier",
      enonce: T`Soit $f$ croissante sur $[a\,;\,b]$, et $n\geqslant1$. Il existe deux fonctions en escalier telles que $\varphi_n\leqslant f\leqslant\psi_n$ et $\int_a^b(\psi_n-\varphi_n)(t)\,\mathrm{d}t=\frac{(b-a)\big(f(b)-f(a)\big)}{n}$.`,
      note: T`L'écart tend vers $0$ : un seul nombre est coincé entre les deux intégrales. C'est l'aire cherchée.`,
      demo: [
        [T`Partage $[a\,;\,b]$ en $n$ intervalles de même longueur $h$. Quelles constantes choisir sur chacun ?`, T`Sur $[x_i\,;\,x_{i+1}[$, $f(x_i)$ en dessous et $f(x_{i+1})$ au-dessus, car $f$ est croissante.`, T`On pose $h=\frac{b-a}{n}$ et $x_i=a+ih$. Sur $[x_i\,;\,x_{i+1}[$, on pose $\varphi_n=f(x_i)$ et $\psi_n=f(x_{i+1})$, et en $b$, $\varphi_n=\psi_n=f(b)$. Comme $f$ est croissante, $\varphi_n\leqslant f\leqslant\psi_n$.`],
        [T`Calcule l'intégrale de la différence.`, T`$\sum_{i=0}^{n-1}h\big(f(x_{i+1})-f(x_i)\big)$ : la somme est télescopique et vaut $h\big(f(b)-f(a)\big)$.`]
      ] },
    { type: "def", mpsi: true, titre: "Fonctions continues par morceaux",
      texte: T`$f$ est <strong>continue par morceaux</strong> sur $[a\,;\,b]$ s'il existe une subdivision telle que, sur chaque $]x_i\,;\,x_{i+1}[$, $f$ soit continue et ait une limite <strong>finie</strong> aux deux bornes.`,
      suite: T`Une telle fonction est bornée. Les sommes, les produits et les combinaisons linéaires de fonctions continues par morceaux le sont encore : elles forment un sous-espace vectoriel et un sous-anneau.` },
    { type: "def", mpsi: true, titre: "Continuité uniforme",
      texte: T`$f:I\to\mathbb{R}$ est <strong>uniformément continue</strong> si un même $\eta$ convient partout :`,
      formule: T`\forall\varepsilon>0,\ \exists\eta>0,\ \forall x,y\in I,\quad |x-y|\leqslant\eta\Rightarrow|f(x)-f(y)|\leqslant\varepsilon`,
      suite: T`Une fonction $K$-lipschitzienne, avec $K>0$, l'est : $\eta=\frac{\varepsilon}{K}$ convient. $x\mapsto x^2$ ne l'est pas sur $\mathbb{R}$ : plus on s'éloigne, plus $\eta$ doit être petit.` },
    { type: "thm", mpsi: true, titre: "Théorème de Heine", admis: true,
      enonce: T`Une fonction continue sur un <strong>segment</strong> y est uniformément continue.`,
      note: T`La démonstration n'est pas exigible. Conséquence : pour $f$ continue et une subdivision assez fine, $f$ varie de moins de $\varepsilon$ sur chaque intervalle. On peut donc l'encadrer par des fonctions en escalier, même si elle n'est pas monotone.` },
    { type: "methode", titre: "Intégrer une fonction en escalier",
      texte: T`On cherche les points où la fonction saute, on lit la valeur sur chaque intervalle ouvert, et on additionne valeur $\times$ longueur.`,
      exemple: T`Calculer $\int_{-1}^{\frac52}\lfloor t\rfloor\,\mathrm{d}t$.`,
      etapes: [
        ["Subdivision", T`La partie entière saute aux entiers : $-1<0<1<2<\frac52$.`],
        ["Valeurs", T`$-1$, puis $0$, puis $1$, puis $2$.`],
        ["Somme", T`$-1\times1+0\times1+1\times1+2\times\frac12=1$.`]
      ] },
    { type: "pieges", items: [
      ["Compter les valeurs aux points de la subdivision", T`Changer $\varphi$ en un nombre fini de points ne change pas l'intégrale.`],
      ["Se tromper sur une partie entière négative", T`$\lfloor-0{,}5\rfloor=-1$, et non $0$.`],
      ["Confondre le pas et le nombre d'intervalles", T`Beaucoup d'intervalles ne suffisent pas : si l'un d'eux reste long, le pas reste grand.`]
    ] }
  ],
  atoi: T`Soit $f$ la fonction qui vaut $1$ aux points rationnels de $[0\,;\,1]$ et $0$ aux autres. Quelle est la plus grande intégrale possible pour une fonction en escalier $\varphi\leqslant f$ ? La plus petite pour $\psi\geqslant f$ ? Peut-on parler d'aire sous la courbe ?`
},
/* ================================================================== 14.2 */
{
  id: "integrale-segment", num: "14.2", titre: "Intégrale d'une fonction continue", court: "Propriétés", duree: 35,
  accroche: T`Beaucoup d'intégrales ne se calculent pas. Mais on peut presque toujours les comparer, les encadrer, les majorer. En prépa, on demande plus souvent une bonne inégalité qu'une primitive.`,
  avant: [["Calculer une intégrale", "integrales"], ["Valeur absolue et distance", "valeur-absolue"]],
  vignette: "airefig",
  blocs: [
    { type: "def", titre: "Intégrale d'une fonction continue", figure: "airefig",
      texte: T`Soit $f$ continue sur $[a\,;\,b]$. On admet qu'il existe un seul nombre compris entre les intégrales de toutes les fonctions en escalier $\varphi\leqslant f$ et celles de toutes les fonctions en escalier $\psi\geqslant f$. C'est l'<strong>intégrale</strong> de $f$ :`,
      formule: T`\int_a^bf(t)\,\mathrm{d}t`,
      suite: T`C'est une aire <strong>algébrique</strong> : positive au-dessus de l'axe, négative en dessous. La construction complète n'est pas exigible. En MPSI et MP2I, tout ce qui suit vaut aussi pour les fonctions continues par morceaux, sauf mention contraire.` },
    { type: "prop", titre: "Règles de calcul", items: [
      T`<strong>Linéarité.</strong> $\int_a^b(\lambda f+\mu g)=\lambda\int_a^bf+\mu\int_a^bg$.`,
      T`<strong>Positivité.</strong> Si $a\leqslant b$ et $f\geqslant0$ sur $[a\,;\,b]$, alors $\int_a^bf\geqslant0$.`,
      T`<strong>Relation de Chasles.</strong> $\int_a^bf=\int_a^cf+\int_c^bf$.`,
      T`<strong>Bornes à l'envers.</strong> On pose $\int_b^af=-\int_a^bf$ et $\int_a^af=0$. La relation de Chasles reste vraie quel que soit l'ordre de $a$, $b$ et $c$.`
    ] },
    { type: "thm", titre: "Croissance et inégalité triangulaire", colle: T`la croissance de l'intégrale et l'inégalité $\Big|\int_a^bf\Big|\leqslant\int_a^b|f|$`,
      enonce: T`Soit $a\leqslant b$. Si $f\leqslant g$ sur $[a\,;\,b]$, alors $\int_a^bf\leqslant\int_a^bg$. De plus, $\Big|\int_a^bf(t)\,\mathrm{d}t\Big|\leqslant\int_a^b|f(t)|\,\mathrm{d}t$.`,
      demo: [
        [T`Quelle fonction est positive ?`, T`$g-f$. Par positivité et linéarité, $\int_a^bg-\int_a^bf\geqslant0$.`, T`$g-f\geqslant0$ : par positivité et linéarité, $\int_a^bg-\int_a^bf\geqslant0$.`],
        [T`Pour la seconde inégalité, encadre $f$ avec $|f|$.`, T`$-|f|\leqslant f\leqslant|f|$. Par croissance, $-\int_a^b|f|\leqslant\int_a^bf\leqslant\int_a^b|f|$ : c'est l'inégalité cherchée.`]
      ] },
    { type: "thm", titre: "Encadrement par les bornes de la fonction", colle: T`l'encadrement $m(b-a)\leqslant\int_a^bf\leqslant M(b-a)$`,
      enonce: T`Si $m\leqslant f\leqslant M$ sur $[a\,;\,b]$, avec $a\leqslant b$, alors $m(b-a)\leqslant\int_a^bf(t)\,\mathrm{d}t\leqslant M(b-a)$. En particulier, si $|f|\leqslant M$, alors $\Big|\int_a^bf(t)\,\mathrm{d}t\Big|\leqslant M(b-a)$.`,
      demo: [
        [T`À quelles fonctions compares-tu $f$ ?`, T`Aux constantes $m$ et $M$, dont les intégrales sont $m(b-a)$ et $M(b-a)$. On applique la croissance.`, T`On intègre $m\leqslant f\leqslant M$ : les intégrales des constantes sont $m(b-a)$ et $M(b-a)$. Si $|f|\leqslant M$, on applique ce résultat avec $m=-M$.`]
      ] },
    { type: "methode", titre: "Encadrer une intégrale que l'on ne sait pas calculer",
      texte: T`On encadre la <strong>fonction</strong> sur tout le segment par des fonctions que l'on sait intégrer, puis on intègre l'inégalité.`,
      exemple: T`Encadrer $I=\int_0^1e^{-t^2}\,\mathrm{d}t$.`,
      etapes: [
        ["Encadrer la fonction", T`Pour $t\in[0\,;\,1]$, $0\leqslant t^2\leqslant t$, donc $e^{-t}\leqslant e^{-t^2}\leqslant1$.`],
        ["Intégrer", T`$0\leqslant1$ : les bornes sont dans le bon ordre. $\int_0^1e^{-t}\,\mathrm{d}t\leqslant I\leqslant1$.`],
        ["Conclure", T`$1-\frac1e\leqslant I\leqslant1$, soit $0{,}63\leqslant I\leqslant1$. La valeur est environ $0{,}747$.`]
      ] },
    { type: "methode", titre: "Intégrer une valeur absolue",
      texte: T`On étudie le signe de l'expression, on coupe avec la relation de Chasles, et on enlève la valeur absolue sur chaque morceau.`,
      exemple: T`Calculer $\int_{-1}^{2}|t^2-1|\,\mathrm{d}t$.`,
      etapes: [
        ["Signe", T`$t^2-1\leqslant0$ sur $[-1\,;\,1]$ et $t^2-1\geqslant0$ sur $[1\,;\,2]$.`],
        ["Couper", T`$\int_{-1}^{1}(1-t^2)\,\mathrm{d}t+\int_1^2(t^2-1)\,\mathrm{d}t$.`],
        ["Calculer", T`$\frac43+\frac43=\frac83$.`]
      ] },
    { type: "pieges", items: [
      ["Intégrer une inégalité avec les bornes à l'envers", T`Si $a>b$, l'inégalité change de sens. Écris toujours « $a\leqslant b$ » avant d'intégrer.`],
      ["Remplacer l'inégalité triangulaire par une égalité", T`$\Big|\int_{-1}^{1}t\,\mathrm{d}t\Big|=0$, alors que $\int_{-1}^{1}|t|\,\mathrm{d}t=1$.`],
      ["Intégrer un produit facteur par facteur", T`$\int_a^bfg$ n'est pas $\int_a^bf\times\int_a^bg$ : avec $f=g=1$ sur $[0\,;\,2]$, on trouve $2$ et $4$.`]
    ] }
  ],
  atoi: T`Sans les calculer, compare $\int_0^1t^2e^t\,\mathrm{d}t$ et $\int_0^1t^3e^t\,\mathrm{d}t$. Et de $1$ à $2$ ? Et de $1$ à $0$ ?`
},
/* ================================================================== 14.3 */
{
  id: "moyenne", num: "14.3", titre: "Intégrale nulle, symétries, valeur moyenne", court: "Valeur moyenne", duree: 30,
  accroche: T`Sur ton trajet, la vitesse a changé sans cesse. La vitesse moyenne est la vitesse constante qui t'aurait fait parcourir la même distance. L'intégrale donne un sens exact à cette phrase, pour n'importe quelle grandeur.`,
  avant: [["Calculer une intégrale", "integrales"], ["Théorème des valeurs intermédiaires", "continuite-tvi"]],
  vignette: "moyennefig",
  blocs: [
    { type: "thm", titre: "Intégrale nulle d'une fonction positive", colle: "une fonction continue, positive et d'intégrale nulle est nulle",
      enonce: T`Soit $a<b$ et $f$ <strong>continue et positive</strong> sur $[a\,;\,b]$. Si $\int_a^bf(t)\,\mathrm{d}t=0$, alors $f$ est nulle sur $[a\,;\,b]$.`,
      demo: [
        [T`Suppose qu'il existe $c$ avec $f(c)>0$. Que donne la continuité ?`, T`Autour de $c$, il y a un segment $[\alpha\,;\,\beta]\subset[a\,;\,b]$, avec $\alpha<\beta$, sur lequel $f\geqslant\frac{f(c)}{2}$.`, T`On suppose qu'il existe $c$ tel que $f(c)>0$. Par continuité, il existe un segment $[\alpha\,;\,\beta]\subset[a\,;\,b]$ qui contient $c$, avec $\alpha<\beta$, sur lequel $f\geqslant\frac{f(c)}{2}$.`],
        [T`Minore l'intégrale.`, T`$f\geqslant0$ partout, donc $\int_a^bf\geqslant\int_\alpha^\beta f\geqslant\frac{f(c)}{2}(\beta-\alpha)>0$ : c'est une contradiction.`]
      ] },
    { type: "thm", titre: "Parité et périodicité", colle: "l'intégrale d'une fonction paire, impaire, périodique",
      enonce: T`Soit $f$ continue. Sur $[-a\,;\,a]$ : si $f$ est paire, $\int_{-a}^af=2\int_0^af$ ; si $f$ est impaire, $\int_{-a}^af=0$. Si $f$ est définie sur $\mathbb{R}$ et $T$-périodique, $\int_x^{x+T}f(t)\,\mathrm{d}t$ ne dépend pas de $x$.`,
      demo: [
        [T`Que devient $\int_{-a}^0f(t)\,\mathrm{d}t$ avec $u=-t$ ?`, T`$\int_0^af(-u)\,\mathrm{d}u$ : c'est $\int_0^af$ si $f$ est paire, et $-\int_0^af$ si $f$ est impaire.`, T`On pose $u=-t$ : $\int_{-a}^0f(t)\,\mathrm{d}t=\int_0^af(-u)\,\mathrm{d}u$. C'est $\int_0^af$ si $f$ est paire, et $-\int_0^af$ si $f$ est impaire. On conclut avec la relation de Chasles.`],
        [T`Pour une fonction périodique, coupe $\int_x^{x+T}$ aux points $0$ et $T$.`, T`$\int_x^{x+T}f=\int_x^0f+\int_0^Tf+\int_T^{x+T}f$. Avec $u=t-T$, la dernière vaut $\int_0^xf(u+T)\,\mathrm{d}u=\int_0^xf$ : elle se simplifie avec la première. Il reste $\int_0^Tf$.`]
      ] },
    { type: "def", titre: "Valeur moyenne", figure: "moyennefig",
      texte: T`Soit $a<b$ et $f$ continue sur $[a\,;\,b]$. Sa <strong>valeur moyenne</strong> est`,
      formule: T`\mu=\frac{1}{b-a}\int_a^bf(t)\,\mathrm{d}t`,
      suite: T`C'est la hauteur du rectangle de base $[a\,;\,b]$ qui a la même aire que le domaine sous la courbe.` },
    { type: "thm", titre: "La moyenne est une valeur prise", colle: "la valeur moyenne d'une fonction continue est une valeur de la fonction",
      enonce: T`Si $f$ est continue sur $[a\,;\,b]$, avec $a<b$, il existe $c\in[a\,;\,b]$ tel que $f(c)=\frac{1}{b-a}\int_a^bf(t)\,\mathrm{d}t$.`,
      demo: [
        [T`$f$ est continue sur un segment. Où se place $\mu$ ?`, T`$f$ a un minimum $m$ et un maximum $M$. $m\leqslant f\leqslant M$ donne $m\leqslant\mu\leqslant M$.`, T`$f$ est continue sur un segment : elle a un minimum $m$ et un maximum $M$. En intégrant $m\leqslant f\leqslant M$, on obtient $m\leqslant\mu\leqslant M$.`],
        [T`Quel théorème donne $c$ ?`, T`Celui des valeurs intermédiaires : $f$ prend toutes les valeurs entre $m$ et $M$, donc la valeur $\mu$.`]
      ] },
    { type: "methode", titre: "Prouver une égalité de fonctions avec une intégrale nulle",
      texte: T`On cherche une fonction continue et <strong>positive</strong>, souvent un carré, dont l'intégrale est nulle.`,
      exemple: T`$f$ est continue sur $[0\,;\,1]$, $\int_0^1f(t)^2\,\mathrm{d}t=\frac13$ et $\int_0^1tf(t)\,\mathrm{d}t=\frac13$. Trouver $f$.`,
      etapes: [
        ["Choisir le carré", T`On développe $\int_0^1\big(f(t)-t\big)^2\,\mathrm{d}t=\int_0^1f(t)^2\,\mathrm{d}t-2\int_0^1tf(t)\,\mathrm{d}t+\int_0^1t^2\,\mathrm{d}t$.`],
        ["Calculer", T`$\frac13-\frac23+\frac13=0$.`],
        ["Conclure", T`$t\mapsto\big(f(t)-t\big)^2$ est continue, positive et d'intégrale nulle : $f(t)=t$ pour tout $t\in[0\,;\,1]$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier une hypothèse", T`Il faut « continue » : la fonction nulle partout sauf en un point a une intégrale nulle. Il faut « positive » : $\int_{-1}^1t\,\mathrm{d}t=0$.`],
      ["Utiliser la parité sur un segment non centré", T`$\int_{-1}^2t^3\,\mathrm{d}t$ n'est pas nul. Il en reste $\int_1^2t^3\,\mathrm{d}t$.`],
      ["Multiplier des moyennes", T`La moyenne d'un produit n'est pas le produit des moyennes : sur $[0\,;\,1]$, celle de $t$ est $\frac12$, celle de $t^2$ est $\frac13$.`]
    ] }
  ],
  atoi: T`Soit $f$ continue sur $[0\,;\,1]$ avec $\int_0^1f(t)\,\mathrm{d}t=\frac12$. Montre qu'il existe $c\in[0\,;\,1]$ tel que $f(c)=c$.`
},
/* ================================================================== 14.4 */
{
  id: "sommes-riemann", num: "14.4", titre: "Sommes de Riemann", court: "Sommes de Riemann", duree: 35,
  accroche: T`$\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}$ : de plus en plus de termes, de plus en plus petits. Vers quoi tend cette somme ? Il suffit de la voir comme une aire découpée en rectangles.`,
  avant: [["Calculer une intégrale", "integrales"], ["Limites de suites", "limites-suites"]],
  vignette: "riemannfig",
  blocs: [
    { type: "def", titre: "Sommes de Riemann", figure: "riemannfig",
      texte: T`Soit $f$ une fonction définie sur $[a\,;\,b]$ et $n\geqslant1$. On partage $[a\,;\,b]$ en $n$ intervalles de même longueur $\frac{b-a}{n}$. La <strong>somme de Riemann</strong> d'ordre $n$ est`,
      formule: T`S_n=\frac{b-a}{n}\sum_{k=0}^{n-1}f\Big(a+k\,\frac{b-a}{n}\Big)`,
      suite: T`C'est l'aire de $n$ rectangles, dont la hauteur est lue à gauche. On peut aussi la lire à droite, pour $k$ de $1$ à $n$ : la différence, $\frac{b-a}{n}\big(f(b)-f(a)\big)$, tend vers $0$.` },
    { type: "thm", titre: "Convergence des sommes de Riemann", colle: "la convergence des sommes de Riemann pour une fonction lipschitzienne",
      enonce: T`Si $f$ est continue sur $[a\,;\,b]$, alors $S_n\to\int_a^bf(t)\,\mathrm{d}t$. Si de plus $|f(x)-f(y)|\leqslant K|x-y|$ pour tous $x$ et $y$, alors $\Big|S_n-\int_a^bf(t)\,\mathrm{d}t\Big|\leqslant\frac{K(b-a)^2}{2n}$.`,
      note: T`On démontre la seconde partie. Une fonction de classe $C^1$ la vérifie, avec $K=\max|f'|$. Le cas général est admis.`,
      demo: [
        [T`On pose $h=\frac{b-a}{n}$ et $x_k=a+kh$. Écris $hf(x_k)$ comme une intégrale.`, T`$hf(x_k)=\int_{x_k}^{x_{k+1}}f(x_k)\,\mathrm{d}t$. L'écart sur cet intervalle est $\int_{x_k}^{x_{k+1}}\big(f(x_k)-f(t)\big)\,\mathrm{d}t$.`, T`On pose $h=\frac{b-a}{n}$ et $x_k=a+kh$. Comme $hf(x_k)=\int_{x_k}^{x_{k+1}}f(x_k)\,\mathrm{d}t$, l'écart sur cet intervalle est $\int_{x_k}^{x_{k+1}}\big(f(x_k)-f(t)\big)\,\mathrm{d}t$.`],
        [T`Majore-le en valeur absolue.`, T`Par $\int_{x_k}^{x_{k+1}}K(t-x_k)\,\mathrm{d}t=\frac{Kh^2}{2}$.`, T`En valeur absolue, il est inférieur à $\int_{x_k}^{x_{k+1}}K(t-x_k)\,\mathrm{d}t=\frac{Kh^2}{2}$.`],
        [T`Additionne les $n$ écarts.`, T`Le total est inférieur à $n\,\frac{Kh^2}{2}=\frac{K(b-a)^2}{2n}$, qui tend vers $0$.`]
      ] },
    { type: "methode", titre: "Reconnaître une somme de Riemann",
      texte: T`On met $\frac1n$ en facteur et on fait apparaître $\frac kn$ partout. Si $k$ va de $1$ à $n$ (ou de $0$ à $n-1$), la limite est $\int_0^1f(t)\,\mathrm{d}t$.`,
      exemple: T`Limite de $u_n=\sum_{k=1}^{n}\frac{n}{n^2+k^2}$.`,
      etapes: [
        [T`Mettre $\frac1n$ en facteur`, T`$\frac{n}{n^2+k^2}=\frac1n\times\frac{1}{1+\left(\frac kn\right)^2}$.`],
        ["Lire la fonction", T`$f(t)=\frac{1}{1+t^2}$, continue sur $[0\,;\,1]$.`],
        ["Conclure", T`$u_n\to\int_0^1\frac{\mathrm{d}t}{1+t^2}=\frac\pi4$.`]
      ] },
    { type: "methode", titre: "Un produit : passer au logarithme",
      texte: T`Le logarithme d'un produit est une somme. On trouve la limite du logarithme, puis on revient avec l'exponentielle.`,
      exemple: T`Limite de $v_n=\left(\prod_{k=1}^{n}\Big(1+\frac kn\Big)\right)^{\frac1n}$.`,
      etapes: [
        ["Logarithme", T`$\ln(v_n)=\frac1n\sum_{k=1}^{n}\ln\Big(1+\frac kn\Big)$.`],
        ["Somme de Riemann", T`$\ln(v_n)\to\int_0^1\ln(1+t)\,\mathrm{d}t=2\ln2-1$.`],
        ["Exponentielle", T`Elle est continue : $v_n\to e^{2\ln2-1}=\frac4e$.`]
      ] },
    { type: "pieges", items: [
      ["Prendre la limite terme à terme", T`Chaque terme de $\sum_{k=1}^n\frac{n}{n^2+k^2}$ tend vers $0$, mais leur nombre augmente. La limite est $\frac\pi4$.`],
      [T`Oublier le facteur $\frac1n$`, T`Sans lui, la somme n'est pas une aire. Vérifie qu'il reste une fonction de $\frac kn$ seulement.`],
      ["Se tromper de segment", T`Si $k$ va de $1$ à $2n$, $\frac kn$ va jusqu'à $2$ : la limite est une intégrale sur $[0\,;\,2]$.`]
    ] }
  ],
  atoi: T`Trouve la limite de $\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}$. Commence par l'écrire $\sum_{k=1}^{n}\frac{1}{n+k}$.`
},
/* ================================================================== 14.5 */
{
  id: "trapezes", num: "14.5", titre: "Rectangles et trapèzes", court: "Calcul approché", duree: 40,
  accroche: T`Les calculatrices ne connaissent pas de primitive de $e^{-x^2}$ : il n'y en a pas d'expression usuelle. Elles donnent pourtant dix décimales de son intégrale. Encore faut-il savoir combien de découpages sont nécessaires.`,
  avant: [["Calculer une intégrale", "integrales"], ["Convexité", "convexite"]],
  vignette: "trapezefig",
  blocs: [
    { type: "def", titre: "Méthode des trapèzes", figure: "trapezefig",
      texte: T`On pose $h=\frac{b-a}{n}$ et $x_k=a+kh$. Au lieu de rectangles, on place sous chaque corde un trapèze, d'aire $h\,\frac{f(x_k)+f(x_{k+1})}{2}$. En additionnant :`,
      formule: T`T_n=h\left(\frac{f(a)+f(b)}{2}+\sum_{k=1}^{n-1}f(x_k)\right)`,
      suite: T`C'est la moyenne des sommes de rectangles à gauche et à droite. Le calcul demande $n+1$ valeurs de $f$, une seule de plus que les rectangles.` },
    { type: "thm", titre: "Erreur de la méthode des rectangles",
      enonce: T`Si $f$ est de classe $C^1$ et $|f'|\leqslant M_1$ sur $[a\,;\,b]$, l'erreur est inférieure à $\frac{M_1(b-a)^2}{2n}$.`,
      note: T`C'est le résultat de la fiche 14.4, avec $K=M_1$. Pour dix fois plus de précision, il faut dix fois plus de rectangles.` },
    { type: "thm", titre: "Erreur de la méthode des trapèzes", colle: "la majoration de l'erreur dans la méthode des trapèzes",
      enonce: T`Si $f$ est de classe $C^2$ et $|f''|\leqslant M_2$ sur $[a\,;\,b]$, alors $\Big|T_n-\int_a^bf(t)\,\mathrm{d}t\Big|\leqslant\frac{M_2(b-a)^3}{12n^2}$.`,
      note: T`La démonstration n'est pas au programme, mais elle est classique. Pour cent fois plus de précision, dix fois plus de trapèzes suffisent.`,
      demo: [
        [T`Sur un intervalle $[\alpha\,;\,\beta]$ de longueur $h$, intègre deux fois par parties $\int_\alpha^\beta(t-\alpha)(\beta-t)f''(t)\,\mathrm{d}t$.`, T`$w(t)=(t-\alpha)(\beta-t)$ est nul aux deux bornes, $w'(\alpha)=h$, $w'(\beta)=-h$ et $w''=-2$. On trouve $h\big(f(\alpha)+f(\beta)\big)-2\int_\alpha^\beta f$.`, T`Soit $[\alpha\,;\,\beta]$ un intervalle de longueur $h$ et $w(t)=(t-\alpha)(\beta-t)$. $w$ est nul aux deux bornes, $w'(\alpha)=h$, $w'(\beta)=-h$ et $w''=-2$. Deux intégrations par parties donnent $\int_\alpha^\beta wf''=h\big(f(\alpha)+f(\beta)\big)-2\int_\alpha^\beta f$.`],
        [T`Reconnais l'erreur sur cet intervalle et majore-la.`, T`L'aire du trapèze moins l'intégrale vaut $\frac12\int_\alpha^\beta wf''$. Comme $w\geqslant0$ et $\int_\alpha^\beta w=\frac{h^3}{6}$, l'erreur est inférieure à $\frac{M_2h^3}{12}$.`, T`L'aire du trapèze moins l'intégrale vaut donc $\frac12\int_\alpha^\beta wf''$. Comme $w\geqslant0$ et $\int_\alpha^\beta w=\frac{h^3}{6}$, elle est inférieure à $\frac{M_2h^3}{12}$ en valeur absolue.`],
        [T`Additionne les $n$ erreurs.`, T`$n\,\frac{M_2h^3}{12}=\frac{M_2(b-a)^3}{12n^2}$, car $h=\frac{b-a}{n}$.`]
      ] },
    { type: "prop", titre: "Savoir de quel côté on se trompe", items: [
      T`Si $f$ est <strong>croissante</strong>, les rectangles à gauche donnent une valeur trop petite, les rectangles à droite une valeur trop grande. L'écart entre les deux est $\frac{b-a}{n}\big(f(b)-f(a)\big)$.`,
      T`Si $f$ est <strong>convexe</strong>, les cordes sont au-dessus de la courbe : $T_n$ est trop grand. Si $f$ est concave, $T_n$ est trop petit.`
    ] },
    { type: "methode", titre: "Choisir le nombre de trapèzes",
      texte: T`On majore $|f''|$ sur <strong>tout</strong> le segment, on écrit l'inégalité sur l'erreur, et on résout en $n$.`,
      exemple: T`Combien de trapèzes suffisent pour calculer $\int_0^1e^{-t^2}\,\mathrm{d}t$ à $10^{-4}$ près ?`,
      etapes: [
        [T`Majorer $|f''|$`, T`$f''(t)=(4t^2-2)e^{-t^2}$. Sur $[0\,;\,1]$, $|4t^2-2|\leqslant2$ et $e^{-t^2}\leqslant1$ : $M_2=2$ convient.`],
        ["Écrire l'inégalité", T`$\frac{2}{12n^2}\leqslant10^{-4}$, soit $n^2\geqslant\frac{10^4}{6}$.`],
        ["Conclure", T`$n\geqslant40{,}9$ : $41$ trapèzes suffisent. Avec les rectangles, il en faudrait plusieurs milliers.`]
      ] },
    { type: "pieges", items: [
      ["Compter les extrémités en entier", T`$f(a)$ et $f(b)$ ne servent qu'à un trapèze : elles ont le coefficient $\frac12$.`],
      [T`Majorer $f''$ aux bornes seulement`, T`Le maximum de $|f''|$ peut être à l'intérieur du segment. On le cherche, ou on majore chaque facteur.`],
      ["Prendre la majoration pour l'erreur", T`$\frac{M_2(b-a)^3}{12n^2}$ garantit une précision. L'erreur réelle est souvent plus petite.`]
    ] }
  ],
  atoi: T`On double le nombre de trapèzes : par combien l'erreur est-elle divisée, à peu près ? Déduis-en une combinaison de $T_n$ et de $T_{2n}$ meilleure que les deux.`
},
/* ================================================================== 14.6 */
{
  id: "integrale-bornes", num: "14.6", titre: "Lien entre intégrale et primitive", court: "Intégrale et primitive", duree: 35,
  accroche: T`Un robinet coule avec un débit $f(t)$. Le volume versé jusqu'à l'instant $x$ est une intégrale. À quelle vitesse augmente-t-il ? À la vitesse $f(x)$, évidemment. Ce constat est le théorème fondamental de l'analyse.`,
  avant: [["Calculer une primitive", "primitives"], ["Dériver une composée", "derivee-composee"]],
  vignette: "primitivefig",
  blocs: [
    { type: "def", titre: "Une fonction définie par une intégrale", figure: "primitivefig",
      texte: T`Soit $f$ continue sur un intervalle $I$ et $a\in I$. À chaque $x\in I$, on associe`,
      formule: T`F(x)=\int_a^xf(t)\,\mathrm{d}t`,
      suite: T`La variable est la <strong>borne</strong> $x$. La lettre $t$ est muette : elle ne sort pas de l'intégrale. $F(a)=0$.` },
    { type: "thm", titre: "Théorème fondamental de l'analyse", colle: T`la dérivée de $x\mapsto\int_a^xf(t)\,\mathrm{d}t$`,
      enonce: T`Si $f$ est <strong>continue</strong> sur $I$, $F:x\mapsto\int_a^xf(t)\,\mathrm{d}t$ est de classe $C^1$ sur $I$ et $F'=f$. C'est la primitive de $f$ qui s'annule en $a$.`,
      demo: [
        [T`Soit $x_0\in I$. Écris le taux d'accroissement de $F$, moins $f(x_0)$, avec une seule intégrale.`, T`$\frac{F(x)-F(x_0)}{x-x_0}-f(x_0)=\frac{1}{x-x_0}\int_{x_0}^x\big(f(t)-f(x_0)\big)\,\mathrm{d}t$, par la relation de Chasles.`, T`Soit $x_0\in I$ et $x\in I$, $x\neq x_0$. Par la relation de Chasles, $\frac{F(x)-F(x_0)}{x-x_0}-f(x_0)=\frac{1}{x-x_0}\int_{x_0}^x\big(f(t)-f(x_0)\big)\,\mathrm{d}t$.`],
        [T`Utilise la continuité de $f$ en $x_0$.`, T`Soit $\varepsilon>0$. Il existe $\eta>0$ tel que $|f(t)-f(x_0)|\leqslant\varepsilon$ dès que $|t-x_0|\leqslant\eta$. Pour $|x-x_0|\leqslant\eta$, tous les $t$ entre $x_0$ et $x$ conviennent.`],
        [T`Majore, puis conclus.`, T`L'écart est inférieur à $\frac{1}{|x-x_0|}\,\varepsilon\,|x-x_0|=\varepsilon$. Le taux tend donc vers $f(x_0)$ : $F'(x_0)=f(x_0)$. Comme $f$ est continue, $F$ est de classe $C^1$.`]
      ] },
    { type: "prop", titre: "Conséquences", items: [
      T`Toute fonction continue sur un intervalle y a des primitives.`,
      T`Si $G$ est une primitive de $f$, $\int_a^bf(t)\,\mathrm{d}t=G(b)-G(a)$.`,
      T`Si $f$ est de classe $C^1$, $f(b)-f(a)=\int_a^bf'(t)\,\mathrm{d}t$ : majorer $f'$ majore l'accroissement de $f$.`,
      T`L'intégration par parties et le changement de variable, utilisés depuis le chapitre 4, sont maintenant démontrés.`
    ] },
    { type: "thm", titre: "Quand les deux bornes varient", colle: T`la dérivée de $x\mapsto\int_{u(x)}^{v(x)}f(t)\,\mathrm{d}t$`,
      enonce: T`Soit $f$ continue sur $I$, $u$ et $v$ dérivables sur $J$, à valeurs dans $I$. Alors $G:x\mapsto\int_{u(x)}^{v(x)}f(t)\,\mathrm{d}t$ est dérivable sur $J$ et $G'(x)=v'(x)f\big(v(x)\big)-u'(x)f\big(u(x)\big)$.`,
      demo: [
        [T`Introduis une primitive $F$ de $f$.`, T`$G(x)=F\big(v(x)\big)-F\big(u(x)\big)$. On dérive deux composées, avec $F'=f$.`, T`$f$ est continue : elle a une primitive $F$, et $G=F\circ v-F\circ u$. $G$ est dérivable comme différence de composées de fonctions dérivables. Comme $F'=f$, on obtient la formule.`]
      ] },
    { type: "methode", titre: "Étudier une fonction définie par une intégrale",
      texte: T`On ne cherche pas de primitive explicite : la dérivée suffit pour les variations, et un encadrement pour les limites.`,
      exemple: T`Étudier $G(x)=\int_x^{2x}e^{-t^2}\,\mathrm{d}t$ sur $[0\,;\,+\infty[$.`,
      etapes: [
        ["Dériver", T`$G'(x)=2e^{-4x^2}-e^{-x^2}=e^{-x^2}\big(2e^{-3x^2}-1\big)$.`],
        ["Variations", T`$G'(x)>0$ équivaut à $3x^2<\ln2$. $G$ est croissante, puis décroissante à partir de $x=\sqrt{\frac{\ln2}{3}}$.`],
        ["Limite", T`Pour $t\in[x\,;\,2x]$, $e^{-t^2}\leqslant e^{-x^2}$, donc $0\leqslant G(x)\leqslant xe^{-x^2}$ : $G(x)\to0$ en $+\infty$.`]
      ] },
    { type: "pieges", items: [
      ["Utiliser la même lettre pour la borne et la variable", T`$\int_a^xf(x)\,\mathrm{d}x$ n'a pas de sens. On écrit $\int_a^xf(t)\,\mathrm{d}t$.`],
      [T`Oublier $u'$ et $v'$`, T`La dérivée de $x\mapsto\int_0^{x^2}f(t)\,\mathrm{d}t$ est $2xf(x^2)$, et non $f(x^2)$.`],
      [T`Dériver quand $x$ est aussi dans l'intégrale`, T`Pour $\int_0^x(x-t)f(t)\,\mathrm{d}t$, on sépare d'abord : $x\int_0^xf(t)\,\mathrm{d}t-\int_0^xtf(t)\,\mathrm{d}t$.`]
    ] }
  ],
  atoi: T`Soit $f$ continue sur $\mathbb{R}$ et $\varphi(x)=\int_0^x(x-t)f(t)\,\mathrm{d}t$. Calcule $\varphi'$, puis $\varphi''$. Quelle équation différentielle $\varphi$ résout-elle ?`
},
/* ================================================================== 14.7 */
{
  id: "taylor-integral", num: "14.7", titre: "Formules de Taylor globales", court: "Taylor-Lagrange", duree: 40,
  accroche: T`Taylor-Young dit que l'erreur est petite près de $0$, sans dire combien. Pour calculer $\cos(1)$ avec six décimales sûres, il faut un nombre, pas un petit $o$.`,
  avant: [["Fonction exponentielle", "exponentielle"], ["Calculer une intégrale", "integrales"]],
  vignette: "taylorfig",
  blocs: [
    { type: "thm", titre: "Formule de Taylor avec reste intégral", colle: "la formule de Taylor avec reste intégral",
      enonce: T`Soit $f$ de classe $C^{n+1}$ sur un intervalle $I$, et $a,b\in I$. Alors $f(b)=\sum_{k=0}^{n}\frac{(b-a)^k}{k!}f^{(k)}(a)+\int_a^b\frac{(b-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t$.`,
      note: T`En PCSI et en PTSI, cette formule n'est pas exigible : elle sert à démontrer l'inégalité qui suit.`,
      demo: [
        [T`Que dit la formule pour $n=0$ ?`, T`$f(b)=f(a)+\int_a^bf'(t)\,\mathrm{d}t$ : c'est le lien entre intégrale et primitive.`, T`On raisonne par récurrence sur $n$. Pour $n=0$, la formule est $f(b)=f(a)+\int_a^bf'(t)\,\mathrm{d}t$ : c'est le lien entre intégrale et primitive.`],
        [T`Suppose-la vraie au rang $n$, avec $f$ de classe $C^{n+2}$. Comment transformer le reste ?`, T`On intègre par parties : on primitive $\frac{(b-t)^n}{n!}$ en $-\frac{(b-t)^{n+1}}{(n+1)!}$, et on dérive $f^{(n+1)}$.`, T`On la suppose vraie au rang $n$, avec $f$ de classe $C^{n+2}$. On intègre le reste par parties, en primitivant $\frac{(b-t)^n}{n!}$ en $-\frac{(b-t)^{n+1}}{(n+1)!}$ et en dérivant $f^{(n+1)}$.`],
        [T`Que vaut le crochet ?`, T`Il est nul en $b$ : il reste $\frac{(b-a)^{n+1}}{(n+1)!}f^{(n+1)}(a)$, le terme suivant de la somme. L'autre intégrale est $\int_a^b\frac{(b-t)^{n+1}}{(n+1)!}f^{(n+2)}(t)\,\mathrm{d}t$ : c'est la formule au rang $n+1$.`, T`Le crochet est nul en $b$ : il donne $\frac{(b-a)^{n+1}}{(n+1)!}f^{(n+1)}(a)$, le terme suivant de la somme. L'autre intégrale est $\int_a^b\frac{(b-t)^{n+1}}{(n+1)!}f^{(n+2)}(t)\,\mathrm{d}t$ : c'est la formule au rang $n+1$.`]
      ] },
    { type: "thm", titre: "Inégalité de Taylor-Lagrange", colle: "l'inégalité de Taylor-Lagrange",
      enonce: T`Soit $f$ de classe $C^{n+1}$ sur $I$, $a,b\in I$, et $M$ tel que $|f^{(n+1)}|\leqslant M$ entre $a$ et $b$. Alors $\Big|f(b)-\sum_{k=0}^{n}\frac{(b-a)^k}{k!}f^{(k)}(a)\Big|\leqslant M\,\frac{|b-a|^{n+1}}{(n+1)!}$.`,
      note: T`Pour $n=0$, on retrouve l'inégalité des accroissements finis.`,
      demo: [
        [T`Prends d'abord $a\leqslant b$ et majore le reste intégral.`, T`$\int_a^b\frac{(b-t)^n}{n!}M\,\mathrm{d}t=M\,\frac{(b-a)^{n+1}}{(n+1)!}$.`, T`Si $a\leqslant b$, le reste intégral est inférieur, en valeur absolue, à $\int_a^b\frac{(b-t)^n}{n!}M\,\mathrm{d}t=M\,\frac{(b-a)^{n+1}}{(n+1)!}$.`],
        [T`Et si $b<a$ ?`, T`On applique ce résultat à $t\mapsto f(-t)$, entre $-a$ et $-b$ : ses dérivées sont les mêmes, au signe près.`, T`Si $b<a$, on applique ce résultat à $t\mapsto f(-t)$, entre $-a$ et $-b$ : ses dérivées sont celles de $f$, au signe près.`]
      ] },
    { type: "def", titre: "Locale ou globale ?", figure: "taylorfig",
      texte: T`La formule de Taylor-Young est <strong>locale</strong> : elle décrit la limite en $a$, et ne garantit rien à une distance donnée. L'inégalité de Taylor-Lagrange est <strong>globale</strong> : elle donne une majoration sur tout un intervalle. Pour $\cos$ ou $\sin$, avec $a=0$ :`,
      formule: T`|f(x)-P_n(x)|\leqslant\frac{|x|^{n+1}}{(n+1)!}`,
      suite: T`$P_n$ est la partie régulière d'ordre $n$. À $x$ fixé, cette majoration tend vers $0$ quand $n$ augmente, même si $x$ est grand.` },
    { type: "thm", titre: "L'exponentielle comme limite de sommes", colle: T`la convergence de $\sum_{k=0}^{n}\frac{x^k}{k!}$ vers $e^x$`,
      enonce: T`Pour tout réel $x$, $\sum_{k=0}^{n}\frac{x^k}{k!}\to e^x$ quand $n\to+\infty$.`,
      demo: [
        [T`Applique l'inégalité de Taylor-Lagrange à $\exp$ entre $0$ et $x$. Quel $M$ choisir ?`, T`Toutes les dérivées sont $\exp$. Entre $0$ et $x$, $e^t\leqslant e^{|x|}$ : $M=e^{|x|}$ convient, et ne dépend pas de $n$.`, T`Toutes les dérivées de $\exp$ sont égales à $\exp$, et $e^t\leqslant e^{|x|}$ pour $t$ entre $0$ et $x$. On applique l'inégalité de Taylor-Lagrange avec $M=e^{|x|}$, qui ne dépend pas de $n$.`],
        [T`Que devient la majoration quand $n\to+\infty$ ?`, T`$e^{|x|}\,\frac{|x|^{n+1}}{(n+1)!}\to0$ : la factorielle l'emporte sur les suites géométriques.`]
      ] },
    { type: "methode", titre: "Calculer une valeur approchée garantie",
      texte: T`On choisit $a$ où tout se calcule, on majore la dérivée suivante, et on cherche le plus petit $n$ qui convient.`,
      exemple: T`Calculer $e$ à $10^{-3}$ près avec des fractions.`,
      etapes: [
        ["Majorer", T`Entre $0$ et $1$, $e^t\leqslant3$. L'erreur est inférieure à $\frac{3}{(n+1)!}$.`],
        [T`Choisir $n$`, T`$\frac{3}{6!}\approx0{,}0042$ ne suffit pas, $\frac{3}{7!}\approx0{,}0006$ suffit : $n=6$.`],
        ["Calculer", T`$1+1+\frac12+\frac16+\frac{1}{24}+\frac{1}{120}+\frac{1}{720}=\frac{1957}{720}\approx2{,}7181$.`]
      ] },
    { type: "pieges", items: [
      ["Se tromper d'ordre", T`Avec une somme jusqu'à $n$, on majore la dérivée d'ordre $n+1$, et on divise par $(n+1)!$.`],
      ["Majorer la dérivée en un seul point", T`$M$ doit convenir sur tout l'intervalle entre $a$ et $b$.`],
      ["Conclure avec un petit o", T`$\cos(1)=1-\frac12+o(1)$ ne veut rien dire : un développement limité ne donne pas de valeur approchée.`]
    ] }
  ],
  atoi: T`$f$ est de classe $C^2$ sur $\mathbb{R}$, avec $|f|\leqslant1$ et $|f''|\leqslant1$. Applique l'inégalité entre $x$ et $x+1$, puis entre $x$ et $x-1$, et montre que $|f'(x)|\leqslant\frac32$ pour tout $x$.`
},
/* ================================================================== 14.8 */
{
  id: "suites-integrales", num: "14.8", titre: "Suites d'intégrales", court: "Suites d'intégrales", duree: 40,
  accroche: T`$I_n=\int_0^1\frac{t^n}{1+t}\,\mathrm{d}t$ : on ne calcule pas mille intégrales une par une. On cherche une relation entre deux termes, et une limite par encadrement. C'est l'un des grands classiques des concours.`,
  avant: [["Calculer une intégrale", "integrales"], ["Démontrer par récurrence", "recurrence"]],
  vignette: "puissancefig",
  blocs: [
    { type: "def", titre: "Deux questions, deux outils", figure: "puissancefig",
      texte: T`Une suite d'intégrales a pour terme général $I_n=\int_a^bf_n(t)\,\mathrm{d}t$. Pour sa <strong>limite</strong>, on encadre la fonction $f_n$. Pour une <strong>relation de récurrence</strong>, on intègre par parties, ou on combine deux termes. Le modèle est :`,
      formule: T`\int_0^1t^n\,\mathrm{d}t=\frac{1}{n+1}`,
      suite: T`La courbe de $t\mapsto t^n$ s'aplatit sur l'axe, sauf tout près de $1$ : l'aire tend vers $0$, alors que la fonction vaut toujours $1$ en $1$.` },
    { type: "thm", titre: T`Avec $t^n$ sur $[0\,;\,1]$`, colle: T`la limite de $\int_0^1t^nf(t)\,\mathrm{d}t$ pour $f$ continue`,
      enonce: T`Si $f$ est continue sur $[0\,;\,1]$, alors $\int_0^1t^nf(t)\,\mathrm{d}t\to0$.`,
      demo: [
        [T`$f$ est continue sur un segment. Majore l'intégrale en valeur absolue.`, T`$f$ est bornée : $|f|\leqslant M$. Donc $\Big|\int_0^1t^nf(t)\,\mathrm{d}t\Big|\leqslant M\int_0^1t^n\,\mathrm{d}t=\frac{M}{n+1}$, qui tend vers $0$.`, T`$f$ est continue sur un segment, donc bornée : il existe $M$ tel que $|f|\leqslant M$. Alors $\Big|\int_0^1t^nf(t)\,\mathrm{d}t\Big|\leqslant M\int_0^1t^n\,\mathrm{d}t=\frac{M}{n+1}$, qui tend vers $0$.`]
      ] },
    { type: "thm", titre: "Intégrales de Wallis", colle: "la relation de récurrence des intégrales de Wallis",
      enonce: T`Soit $W_n=\int_0^{\frac\pi2}\sin^n(t)\,\mathrm{d}t$. Pour tout $n\in\mathbb{N}$, $(n+2)W_{n+2}=(n+1)W_n$. Avec $W_0=\frac\pi2$ et $W_1=1$, on les calcule toutes.`,
      note: T`Exemple : $W_2=\frac12W_0=\frac\pi4$, $W_3=\frac23W_1=\frac23$ et $W_4=\frac34W_2=\frac{3\pi}{16}$.`,
      demo: [
        [T`Écris $\sin^{n+2}=\sin\times\sin^{n+1}$ et intègre par parties. Que vaut le crochet ?`, T`On primitive $\sin$ en $-\cos$. Le crochet $\big[-\cos(t)\sin^{n+1}(t)\big]_0^{\frac\pi2}$ est nul. Il reste $W_{n+2}=(n+1)\int_0^{\frac\pi2}\cos^2(t)\sin^n(t)\,\mathrm{d}t$.`, T`On écrit $\sin^{n+2}=\sin\times\sin^{n+1}$ et on intègre par parties, en primitivant $\sin$ en $-\cos$. Le crochet est nul, et $W_{n+2}=(n+1)\int_0^{\frac\pi2}\cos^2(t)\sin^n(t)\,\mathrm{d}t$.`],
        [T`Fais réapparaître $W_n$ et $W_{n+2}$.`, T`$\cos^2=1-\sin^2$, donc $W_{n+2}=(n+1)(W_n-W_{n+2})$, d'où la relation.`]
      ] },
    { type: "thm", titre: "Une fonction qui oscille de plus en plus vite", colle: T`la limite de $\int_a^bf(t)\sin(nt)\,\mathrm{d}t$ pour $f$ de classe $C^1$`,
      enonce: T`Si $f$ est de classe $C^1$ sur $[a\,;\,b]$, alors $\int_a^bf(t)\sin(nt)\,\mathrm{d}t\to0$.`,
      note: T`Les aires positives et négatives se compensent de mieux en mieux.`,
      demo: [
        [T`Quelle opération fait apparaître un facteur $\frac1n$ ?`, T`Une intégration par parties : on primitive $\sin(nt)$ en $-\frac{\cos(nt)}{n}$.`, T`On intègre par parties, en primitivant $\sin(nt)$ en $-\frac{\cos(nt)}{n}$ : l'intégrale vaut $\frac1n\big(f(a)\cos(na)-f(b)\cos(nb)\big)+\frac1n\int_a^bf'(t)\cos(nt)\,\mathrm{d}t$.`],
        [T`Majore tout ce qui reste.`, T`$|\cos|\leqslant1$ : l'intégrale est inférieure à $\frac1n\Big(|f(a)|+|f(b)|+\int_a^b|f'(t)|\,\mathrm{d}t\Big)$. La parenthèse ne dépend pas de $n$ : la limite est $0$.`, T`Comme $|\cos|\leqslant1$, elle est inférieure, en valeur absolue, à $\frac1n\Big(|f(a)|+|f(b)|+\int_a^b|f'(t)|\,\mathrm{d}t\Big)$. La parenthèse ne dépend pas de $n$ : la limite est $0$.`]
      ] },
    { type: "methode", titre: "Récurrence, limite, équivalent",
      texte: T`L'encadrement donne la limite. En la reportant dans la relation de récurrence, on obtient souvent un équivalent.`,
      exemple: T`Étudier $I_n=\int_0^1t^ne^{-t}\,\mathrm{d}t$.`,
      etapes: [
        ["Limite", T`$0\leqslant t^ne^{-t}\leqslant t^n$ sur $[0\,;\,1]$, donc $0\leqslant I_n\leqslant\frac{1}{n+1}$ : $I_n\to0$.`],
        ["Récurrence", T`On intègre $I_{n+1}$ par parties : $I_{n+1}=(n+1)I_n-\frac1e$.`],
        ["Équivalent", T`$I_{n+1}\to0$, donc $(n+1)I_n\to\frac1e$ : $I_n\sim\frac{1}{en}$.`]
      ] },
    { type: "pieges", items: [
      ["Passer à la limite sous l'intégrale", T`Rien ne l'autorise en première année. On encadre, puis on applique le théorème des gendarmes.`],
      ["Conclure trop vite d'une suite décroissante et positive", T`Elle converge, mais sa limite n'est pas toujours $0$ : il faut le démontrer.`],
      ["Perdre le crochet", T`Dans une intégration par parties, écris le crochet même s'il est nul, et dis pourquoi il l'est.`]
    ] }
  ],
  atoi: T`Pour $t\in[0\,;\,1]$ fixé, quelle est la limite de $n^2t^n(1-t)$ ? Et celle de $\int_0^1n^2t^n(1-t)\,\mathrm{d}t$ ? Qu'en conclus-tu ?`
},
/* ================================================================== 14.9 */
{
  id: "integrale-complexe", num: "14.9", titre: "Fonctions à valeurs complexes", court: "Valeurs complexes", duree: 30,
  accroche: T`Tu marches en tournant : la distance parcourue est toujours plus grande que la distance à vol d'oiseau. Cette évidence est l'inégalité triangulaire pour les intégrales de fonctions complexes.`,
  avant: [["Calculer une intégrale", "integrales"], ["Module et argument", "complexes-module"]],
  vignette: "complexefig",
  blocs: [
    { type: "def", titre: "Intégrale d'une fonction complexe", figure: "complexefig",
      texte: T`Soit $f:[a\,;\,b]\to\mathbb{C}$. On écrit $f=u+iv$, avec $u$ et $v$ à valeurs réelles. $f$ est continue si $u$ et $v$ le sont, et on pose :`,
      formule: T`\int_a^bf(t)\,\mathrm{d}t=\int_a^bu(t)\,\mathrm{d}t+i\int_a^bv(t)\,\mathrm{d}t`,
      suite: T`La linéarité, avec des coefficients complexes, la relation de Chasles, les primitives, l'intégration par parties et le changement de variable restent vrais. La positivité et la croissance n'ont plus de sens : on n'ordonne pas des nombres complexes.` },
    { type: "thm", titre: "Majoration du module", colle: T`l'inégalité $\Big|\int_a^bf\Big|\leqslant\int_a^b|f|$ pour une fonction complexe`,
      enonce: T`Soit $a\leqslant b$ et $f:[a\,;\,b]\to\mathbb{C}$ continue. Alors $\Big|\int_a^bf(t)\,\mathrm{d}t\Big|\leqslant\int_a^b|f(t)|\,\mathrm{d}t$.`,
      demo: [
        [T`Écris l'intégrale $re^{i\theta}$, avec $r\geqslant0$. Comment obtenir $r$ avec une seule intégrale ?`, T`$r=e^{-i\theta}\int_a^bf(t)\,\mathrm{d}t=\int_a^be^{-i\theta}f(t)\,\mathrm{d}t$.`, T`On écrit $\int_a^bf(t)\,\mathrm{d}t=re^{i\theta}$, avec $r\geqslant0$. Alors $r=e^{-i\theta}\int_a^bf(t)\,\mathrm{d}t=\int_a^be^{-i\theta}f(t)\,\mathrm{d}t$.`],
        [T`$r$ est réel. Quelle fonction réelle peut-on intégrer à la place ?`, T`La partie réelle de $e^{-i\theta}f(t)$, qui est inférieure à $|e^{-i\theta}f(t)|=|f(t)|$. Donc $r\leqslant\int_a^b|f(t)|\,\mathrm{d}t$.`, T`Comme $r$ est réel, c'est l'intégrale de la partie réelle de $e^{-i\theta}f(t)$, qui est inférieure à $|e^{-i\theta}f(t)|=|f(t)|$. Par croissance, $r\leqslant\int_a^b|f(t)|\,\mathrm{d}t$.`]
      ] },
    { type: "thm", titre: "Inégalité des accroissements finis", colle: "l'inégalité des accroissements finis pour une fonction complexe",
      enonce: T`Soit $f:I\to\mathbb{C}$ de classe $C^1$ telle que $|f'|\leqslant M$ sur $I$. Alors $|f(b)-f(a)|\leqslant M|b-a|$ pour tous $a$ et $b$ de $I$.`,
      note: T`De même, l'inégalité de Taylor-Lagrange reste vraie. Exemple : $|e^{ix}-1|\leqslant|x|$ pour tout réel $x$.`,
      demo: [
        [T`Écris l'accroissement comme une intégrale. On peut supposer $a\leqslant b$.`, T`$|f(b)-f(a)|=\Big|\int_a^bf'(t)\,\mathrm{d}t\Big|\leqslant\int_a^b|f'(t)|\,\mathrm{d}t\leqslant M(b-a)$.`, T`On échange $a$ et $b$ si nécessaire : on suppose $a\leqslant b$. Alors $|f(b)-f(a)|=\Big|\int_a^bf'(t)\,\mathrm{d}t\Big|\leqslant\int_a^b|f'(t)|\,\mathrm{d}t\leqslant M(b-a)$.`]
      ] },
    { type: "thm", titre: "Les exponentielles sur un tour complet", colle: T`le calcul de $\int_0^{2\pi}e^{int}\,\mathrm{d}t$ pour $n\in\mathbb{Z}$`,
      enonce: T`Pour $n\in\mathbb{Z}$, $\int_0^{2\pi}e^{int}\,\mathrm{d}t$ vaut $2\pi$ si $n=0$, et $0$ sinon.`,
      demo: [
        [T`Traite le cas $n\neq0$ avec une primitive.`, T`$\left[\frac{e^{int}}{in}\right]_0^{2\pi}=\frac{e^{2i\pi n}-1}{in}=0$. Pour $n=0$, on intègre $1$ sur un intervalle de longueur $2\pi$.`, T`Pour $n\neq0$, $\int_0^{2\pi}e^{int}\,\mathrm{d}t=\left[\frac{e^{int}}{in}\right]_0^{2\pi}=\frac{e^{2i\pi n}-1}{in}=0$. Pour $n=0$, on intègre $1$ sur un intervalle de longueur $2\pi$.`]
      ] },
    { type: "methode", titre: "Passer par les complexes",
      texte: T`Pour $e^{at}\cos(bt)$ ou $e^{at}\sin(bt)$, on intègre $e^{(a+ib)t}$, puis on prend la partie réelle ou la partie imaginaire.`,
      exemple: T`Calculer $\int_0^\pi e^t\cos t\,\mathrm{d}t$.`,
      etapes: [
        ["Intégrer l'exponentielle", T`$\int_0^\pi e^{(1+i)t}\,\mathrm{d}t=\frac{e^{(1+i)\pi}-1}{1+i}=\frac{-e^\pi-1}{1+i}$.`],
        ["Forme algébrique", T`$\frac{-(e^\pi+1)(1-i)}{2}$.`],
        ["Partie réelle", T`$-\frac{e^\pi+1}{2}$. La partie imaginaire donne aussi $\int_0^\pi e^t\sin t\,\mathrm{d}t=\frac{e^\pi+1}{2}$.`]
      ] },
    { type: "pieges", items: [
      ["Écrire une inégalité entre complexes", T`$f(t)\leqslant g(t)$ n'a de sens que pour des réels. On compare des modules.`],
      ["Étendre l'égalité des accroissements finis", T`$f(t)=e^{it}$ vérifie $f(0)=f(2\pi)$, et pourtant $f'(t)=ie^{it}$ ne s'annule jamais. Seule l'inégalité reste vraie.`],
      ["Écrire que le module de l'intégrale est l'intégrale du module", T`$\int_0^{2\pi}e^{it}\,\mathrm{d}t=0$, alors que $\int_0^{2\pi}|e^{it}|\,\mathrm{d}t=2\pi$.`]
    ] }
  ],
  atoi: T`Calcule $\int_0^{2\pi}\cos^4(t)\,\mathrm{d}t$ avec la formule d'Euler, sans linéariser complètement : quels termes ont une intégrale non nulle ?`
}
];
