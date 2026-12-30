"use strict";
/* Fiches de cours du chapitre 32 (deuxième année) : équations et systèmes différentiels linéaires. Format décrit en tête de cours-suites.js.
   Prolonge les fiches 4.7 et 4.8, 27.8 (séries entières) et les chapitres 20 et 21. Programmes de 2021. MP et MPI : les dix fiches ; PSI : 32.1 à 32.4 et 32.7 ;
   PT : 32.1 à 32.4 ; PC : 32.1 et 32.7 (systèmes traités « en liaison avec la réduction »).
   Théorème de Cauchy linéaire énoncé sans preuve (non exigible en MP et MPI). Hors programme, et non employés : résolvante, équations non linéaires. */
const COURS_EQUATIONS2 = [
/* ================================================================== 32.1 */
{
  id: "raccords", num: "32.1", titre: "Ordre 1 : recoller des solutions", court: "Raccords", duree: 35,
  accroche: T`Une route traverse une rivière. De chaque côté, tu sais où aller. Mais au milieu, le pont existe-t-il, et combien y en a-t-il ? Quand le coefficient de $y'$ s'annule, une équation différentielle pose exactement cette question.`,
  avant: [["Équations différentielles d'ordre 1", "ordre-un"], ["Dérivabilité", "derivabilite"], ["Rolle et accroissements finis", "rolle"]],
  vignette: "raccordfig",
  blocs: [
    { type: "def", titre: "Une équation qui n'est pas normalisée", figure: "raccordfig",
      texte: T`Soit $a$, $b$ et $c$ trois fonctions continues sur un intervalle $I$. On étudie l'équation`,
      formule: T`(E)\quad a(x)y'+b(x)y=c(x)`,
      suite: T`Sur un intervalle où $a$ ne s'annule pas, on divise par $a(x)$ et la fiche 4.7 suffit. Si $a(x_0)=0$, on résout à gauche et à droite de $x_0$, puis on cherche quelles solutions se <strong>raccordent</strong> en $x_0$.` },
    { type: "thm", titre: "Recoller en un point", colle: T`le raccord : si $y$ est continue en $x_0$ et si $y'$ a une limite finie en $x_0$, alors $y$ est solution sur $I$ entier`,
      enonce: T`Soit $x_0$ un point de $I$ qui n'est pas une borne, et $y$ une fonction <strong>continue</strong> sur $I$, solution de $(E)$ à gauche et à droite de $x_0$. Si $y'(x)$ a une limite <strong>finie</strong> $\ell$ quand $x\to x_0$, alors $y$ est dérivable en $x_0$, $y'(x_0)=\ell$, et $y$ est solution de $(E)$ sur $I$.`,
      demo: [
        [T`Quel théorème permet de passer de la limite de $y'$ à la dérivée en $x_0$ ?`, T`Les accroissements finis : le taux d'accroissement entre $x_0$ et $x$ est égal à $y'(c)$, avec $c$ entre $x_0$ et $x$.`, T`Soit $x\neq x_0$. $y$ est continue entre $x_0$ et $x$, et dérivable entre les deux. D'après le théorème des accroissements finis, il existe $c$ entre $x_0$ et $x$ tel que $\frac{y(x)-y(x_0)}{x-x_0}=y'(c)$. (Pour une fonction à valeurs complexes, on sépare les parties réelle et imaginaire.)`],
        [T`Fais tendre $x$ vers $x_0$.`, T`$c$ tend aussi vers $x_0$ : le taux tend vers $\ell$, donc $y'(x_0)=\ell$.`],
        [T`Pourquoi l'équation est-elle encore vraie en $x_0$ ?`, T`On passe à la limite dans $a(x)y'(x)+b(x)y(x)=c(x)$ : toutes les fonctions sont continues en $x_0$, y compris $y'$.`, T`Pour $x\neq x_0$, $a(x)y'(x)+b(x)y(x)=c(x)$. Quand $x\to x_0$, $a(x)$, $b(x)$, $c(x)$ et $y(x)$ tendent vers leurs valeurs en $x_0$, et $y'(x)$ tend vers $\ell=y'(x_0)$. L'égalité est donc vraie en $x_0$.`]
      ] },
    { type: "prop", titre: "Tout peut arriver", items: [
      T`$xy'-2y=0$ : à droite $\lambda x^2$, à gauche $\mu x^2$. Toutes se recollent en $0$, quels que soient $\lambda$ et $\mu$ : les solutions sur $\mathbb{R}$ dépendent de <strong>deux</strong> constantes.`,
      T`$xy'-y=0$ : à droite $\lambda x$, à gauche $\mu x$. La dérivée impose $\lambda=\mu$ : <strong>une</strong> constante.`,
      T`$xy'+y=0$ : à droite $\frac\lambda x$, à gauche $\frac\mu x$. La continuité impose $\lambda=\mu=0$ : <strong>aucune</strong> constante, seule la fonction nulle convient.`,
      T`En $x_0$, l'équation s'écrit $b(x_0)y(x_0)=c(x_0)$. Si $b(x_0)\neq0$, la valeur de $y(x_0)$ est donc imposée.`
    ] },
    { type: "methode", titre: "Résoudre avec un raccord",
      texte: T`On résout sur chaque intervalle, avec une constante <strong>différente</strong> à chaque fois. On impose la continuité en $x_0$, puis la dérivabilité.`,
      exemple: T`Résoudre $xy'-y=x^2$ sur $\mathbb{R}$.`,
      etapes: [
        ["De chaque côté", T`Sur $]0\,;\,+\infty[$ : $y(x)=x^2+\lambda x$. Sur $]-\infty\,;\,0[$ : $y(x)=x^2+\mu x$.`],
        ["Continuité", T`Les deux expressions tendent vers $0$ : on pose $y(0)=0$, sans condition sur $\lambda$ et $\mu$.`],
        ["Dérivabilité", T`$y'(x)$ tend vers $\lambda$ à droite, vers $\mu$ à gauche. Il faut et il suffit que $\lambda=\mu$.`],
        ["Conclure", T`Les solutions sur $\mathbb{R}$ sont les fonctions $x\mapsto x^2+\lambda x$, avec $\lambda\in\mathbb{R}$. En $0$, l'équation est bien vérifiée.`]
      ] },
    { type: "pieges", items: [
      [T`Diviser par $x$ sur $\mathbb{R}$`, T`On divise seulement là où $x\neq0$ : sur $]0\,;\,+\infty[$, puis sur $]-\infty\,;\,0[$.`],
      ["Garder la même constante des deux côtés", T`Rien ne relie les deux intervalles avant le raccord. Avec $xy'=2y$, on perdrait des solutions.`],
      ["Oublier la dérivabilité", T`$x\mapsto|x|$ est solution de $xy'=y$ de chaque côté de $0$, et continue. Elle n'est pas solution sur $\mathbb{R}$.`]
    ] }
  ],
  atoi: T`Résous $xy'+2y=4x^2$ sur $\mathbb{R}$. Combien l'équation $xy'-3y=0$ a-t-elle de solutions sur $\mathbb{R}$ telles que $y(1)=1$ ?`
},
/* ================================================================== 32.2 */
{
  id: "cauchy-lineaire", num: "32.2", fil: ["mp", "psi", "pt"], titre: "Ordre 2 : le théorème de Cauchy", court: "Théorème de Cauchy", duree: 35,
  accroche: T`Lance une balle. Sa position ne suffit pas pour prévoir la suite : il faut aussi sa vitesse. Mais avec les deux, tout est écrit d'avance. Le théorème de Cauchy dit exactement cela, même quand personne ne sait écrire la solution.`,
  avant: [["Équations différentielles d'ordre 2", "ordre-deux"], ["Dimension", "dimension"], ["Le théorème du rang", "theoreme-rang"]],
  vignette: "cauchydeuxfig",
  blocs: [
    { type: "def", titre: "Équation linéaire d'ordre 2", figure: "cauchydeuxfig",
      texte: T`Soit $a$, $b$ et $c$ des fonctions <strong>continues</strong> sur un intervalle $I$, à valeurs dans $\mathbb{K}$. On étudie`,
      formule: T`(E)\quad y''+a(x)y'+b(x)y=c(x)`,
      suite: T`et l'équation homogène $(E_0)$ : $y''+a(x)y'+b(x)y=0$. Un <strong>problème de Cauchy</strong> ajoute deux conditions au même point : $y(x_0)=y_0$ et $y'(x_0)=v_0$. Sur la figure, choisis la hauteur et la pente de départ.` },
    { type: "prop", titre: "Théorème de Cauchy linéaire", items: [
      T`<strong>Énoncé.</strong> Soit $x_0\in I$. Pour tous $y_0$ et $v_0$ dans $\mathbb{K}$, $(E)$ a <strong>une et une seule</strong> solution sur $I$ telle que $y(x_0)=y_0$ et $y'(x_0)=v_0$.`,
      T`La démonstration n'est pas demandée. L'existence vaut sur $I$ <strong>tout entier</strong>, même si aucune formule n'est connue.`,
      T`<strong>Second membre.</strong> Si $y_p$ est une solution de $(E)$, les solutions de $(E)$ sont les $y_p+y$, avec $y$ solution de $(E_0)$.`,
      T`<strong>Superposition.</strong> Si $y_1$ correspond au second membre $c_1$ et $y_2$ à $c_2$, alors $\alpha y_1+\beta y_2$ correspond à $\alpha c_1+\beta c_2$.`
    ] },
    { type: "thm", titre: "L'espace des solutions", colle: T`l'ensemble des solutions de $y''+a(x)y'+b(x)y=0$ est un espace vectoriel de dimension $2$`,
      enonce: T`L'ensemble $S_0$ des solutions de $(E_0)$ sur $I$ est un $\mathbb{K}$-espace vectoriel de dimension $2$. Pour tout $x_0\in I$, l'application $y\mapsto\big(y(x_0),y'(x_0)\big)$ est un isomorphisme de $S_0$ sur $\mathbb{K}^2$.`,
      demo: [
        [T`Pourquoi $S_0$ est-il un espace vectoriel ?`, T`Il contient la fonction nulle, et une combinaison linéaire de solutions est solution, car l'équation est linéaire et homogène.`],
        [T`Soit $x_0\in I$. Étudie $\Phi:y\mapsto\big(y(x_0),y'(x_0)\big)$.`, T`$\Phi$ est linéaire de $S_0$ dans $\mathbb{K}^2$. D'après le théorème de Cauchy, chaque couple $(y_0,v_0)$ a un antécédent et un seul.`, T`Soit $x_0\in I$ et $\Phi:S_0\to\mathbb{K}^2$, $y\mapsto\big(y(x_0),y'(x_0)\big)$. $\Phi$ est linéaire. D'après le théorème de Cauchy linéaire, pour tout $(y_0,v_0)\in\mathbb{K}^2$, il existe une unique $y\in S_0$ telle que $\Phi(y)=(y_0,v_0)$ : $\Phi$ est bijective.`],
        [T`Conclus.`, T`$\Phi$ est un isomorphisme : $\dim S_0=\dim\mathbb{K}^2=2$.`]
      ] },
    { type: "thm", titre: "Jamais tangente à l'axe", colle: T`une solution non nulle de $(E_0)$ ne peut pas s'annuler en même temps que sa dérivée`,
      enonce: T`Soit $y$ une solution de $(E_0)$. S'il existe $x_0\in I$ tel que $y(x_0)=0$ <strong>et</strong> $y'(x_0)=0$, alors $y$ est la fonction nulle.`,
      demo: [
        [T`Quelle autre solution vérifie les mêmes conditions en $x_0$ ?`, T`La fonction nulle. Par unicité, $y$ est la fonction nulle.`, T`La fonction nulle est solution de $(E_0)$, et elle vérifie les mêmes conditions que $y$ en $x_0$. D'après l'unicité dans le théorème de Cauchy, $y$ est la fonction nulle.`]
      ] },
    { type: "methode", titre: "Utiliser l'unicité sans résoudre",
      texte: T`Pour prouver une propriété d'une solution, on fabrique une seconde fonction qui vérifie la même équation et les mêmes conditions. L'unicité dit qu'elles sont égales.`,
      exemple: T`Soit $y$ la solution de $y''+x^2y=0$ telle que $y(0)=1$ et $y'(0)=0$. Montrer que $y$ est paire.`,
      etapes: [
        ["Fabriquer", T`On pose $z(x)=y(-x)$. $z''(x)=y''(-x)=-(-x)^2y(-x)=-x^2z(x)$ : $z$ vérifie la même équation.`],
        ["Comparer en 0", T`$z(0)=y(0)=1$ et $z'(0)=-y'(0)=0$.`],
        ["Conclure", T`Par unicité, $z=y$ : $y(-x)=y(x)$ pour tout $x$. On n'a jamais eu besoin de la formule de $y$.`]
      ] },
    { type: "pieges", items: [
      ["Ne donner qu'une condition", T`$y''+y=0$ et $y(0)=0$ : toutes les fonctions $\lambda\sin$ conviennent. Il faut aussi la pente.`],
      ["Oublier de normaliser", T`$x^2y''-2y=0$, $y(0)=y'(0)=0$ : la fonction nulle et $x\mapsto x^2$ conviennent. Le coefficient de $y''$ s'annule en $0$ : le théorème ne s'applique pas sur $\mathbb{R}$.`],
      ["Donner deux conditions en deux points", T`$y''+y=0$, $y(0)=0$ et $y(\pi)=1$ n'a aucune solution. Ce n'est pas un problème de Cauchy.`]
    ] }
  ],
  atoi: T`$u$ et $v$ sont deux solutions non nulles de $(E_0)$ qui s'annulent au même point $x_0$. Montre qu'elles sont proportionnelles. Trouve ensuite toutes les solutions impaires de $y''+x^2y=0$ : quelle est la dimension de cet espace ?`
},
/* ================================================================== 32.3 */
{
  id: "abaisser-ordre", num: "32.3", fil: ["mp", "psi", "pt"], titre: "Une solution connue en donne une autre", court: "Abaisser l'ordre", duree: 35,
  accroche: T`Il faut deux solutions indépendantes pour les avoir toutes. Tu en as deviné une ? Le plus dur est fait. Une seule idée, multiplier par une fonction inconnue, transforme l'équation d'ordre $2$ en une équation d'ordre $1$.`,
  avant: [["Ordre 2 : le théorème de Cauchy", "cauchy-lineaire"], ["Équations différentielles d'ordre 1", "ordre-un"], ["Primitives", "primitives"]],
  vignette: "abaisserfig",
  blocs: [
    { type: "def", titre: "Le changement de fonction inconnue", figure: "abaisserfig",
      texte: T`Soit $u$ une solution de $(E_0)$ : $y''+a(x)y'+b(x)y=0$, qui <strong>ne s'annule pas</strong> sur $I$. On cherche les solutions de $(E)$, de second membre $c(x)$, sous la forme $y=uz$. Alors $(E)$ devient`,
      formule: T`u\,z''+(2u'+au)\,z'=c`,
      suite: T`$z$ a disparu : il ne reste que $z'$ et $z''$. C'est une équation d'ordre $1$ d'inconnue $z'$.` },
    { type: "thm", titre: "La seconde solution", colle: T`si $u$ est une solution de $(E_0)$ sans zéro, $v=u\int\frac{e^{-A}}{u^2}$ en est une autre, et $(u,v)$ est une base`,
      enonce: T`Soit $u$ une solution de $(E_0)$ qui ne s'annule pas sur $I$, $A$ une primitive de $a$, et $z$ une primitive de $\frac{e^{-A}}{u^2}$. Alors $v=uz$ est solution de $(E_0)$, et $(u,v)$ est une base de l'espace des solutions.`,
      demo: [
        [T`Remplace $y$ par $uz$ dans $y''+ay'+by$.`, T`$u''z+2u'z'+uz''+a(u'z+uz')+buz$. Le coefficient de $z$ est $u''+au'+bu=0$.`, T`Soit $z$ deux fois dérivable et $y=uz$. $y'=u'z+uz'$ et $y''=u''z+2u'z'+uz''$. Donc $y''+ay'+by=(u''+au'+bu)z+uz''+(2u'+au)z'$. Comme $u$ est solution de $(E_0)$, il reste $uz''+(2u'+au)z'$.`],
        [T`Résous $uz''+(2u'+au)z'=0$ en multipliant par $u$.`, T`$(u^2z')'+a(u^2z')=0$, donc $u^2z'=\lambda e^{-A}$.`, T`$u$ ne s'annule pas : $y$ est solution de $(E_0)$ si et seulement si $u^2z''+2uu'z'+au^2z'=0$, c'est-à-dire $(u^2z')'+a\,(u^2z')=0$. C'est une équation d'ordre $1$ : $u^2z'=\lambda e^{-A}$. Avec $\lambda=1$, $z'=\frac{e^{-A}}{u^2}$ convient.`],
        [T`Pourquoi $(u,v)$ est-elle une base ?`, T`$z'$ ne s'annule pas, donc $z$ n'est pas constante : $u$ et $v$ ne sont pas proportionnelles. L'espace est de dimension $2$.`]
      ] },
    { type: "prop", titre: "Deviner une première solution", items: [
      T`$x\mapsto x$ est solution de $(E_0)$ si et seulement si $a(x)+x\,b(x)=0$.`,
      T`$x\mapsto e^x$ est solution de $(E_0)$ si et seulement si $1+a(x)+b(x)=0$ ; $x\mapsto e^{-x}$, si et seulement si $1-a(x)+b(x)=0$.`,
      T`On essaie aussi $x\mapsto x^k$ et les polynômes de petit degré : on remplace, et on compare les coefficients.`,
      T`Avec un second membre $c$, la même substitution donne directement toutes les solutions de $(E)$.`
    ] },
    { type: "methode", titre: "Résoudre à partir d'une solution évidente",
      texte: T`On pose $y=uz$ sur un intervalle où $u$ ne s'annule pas. On résout l'équation en $z'$, on prend une primitive, puis on contrôle.`,
      exemple: T`Résoudre $(x^2+1)y''-2xy'+2y=0$ sur $\mathbb{R}$.`,
      etapes: [
        ["Une solution", T`$x\mapsto x$ convient : $-2x+2x=0$.`],
        ["Substituer", T`Sur $]0\,;\,+\infty[$, $y=xz$ donne $x(x^2+1)z''+2z'=0$, soit $\frac{z''}{z'}=-\frac{2}{x(x^2+1)}=-\frac2x+\frac{2x}{x^2+1}$ là où $z'\neq0$.`],
        ["Intégrer", T`$z'=\frac{x^2+1}{x^2}$ convient, donc $z=x-\frac1x$ et $y=x^2-1$.`],
        ["Conclure", T`$x\mapsto x^2-1$ est solution sur $\mathbb{R}$ : on le vérifie. $x^2+1$ ne s'annule pas, donc l'espace est de dimension $2$ : les solutions sont $x\mapsto\lambda x+\mu(x^2-1)$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier que $u$ ne doit pas s'annuler`, T`$x\mapsto x$ s'annule en $0$ : on travaille d'abord sur $]0\,;\,+\infty[$.`],
      [T`Garder des termes en $z$`, T`Si $z$ n'a pas disparu, il y a une erreur : ou bien $u$ n'est pas solution, ou bien une dérivée est fausse.`],
      [T`Confondre $z$ et $z'$`, T`L'équation d'ordre $1$ donne $z'$. Il reste une primitive à calculer, puis à multiplier par $u$.`]
    ] }
  ],
  atoi: T`Trouve deux solutions évidentes de $(x-1)y''-xy'+y=0$ sur $]1\,;\,+\infty[$. Retrouve la seconde à partir de la première, en posant $y=xz$.`
},
/* ================================================================== 32.4 */
{
  id: "chercher-solutions", num: "32.4", fil: ["mp", "psi", "pt"], titre: "Changer de variable, chercher une série", court: "Chercher des solutions", duree: 40,
  accroche: T`Il n'existe pas de formule générale pour les équations d'ordre $2$. Mais il existe de bonnes questions. Une échelle logarithmique rendrait-elle le problème plus simple ? La solution serait-elle un polynôme infini ? Un énoncé donne souvent l'indice : à toi de mener le calcul.`,
  avant: [["Ordre 2 : le théorème de Cauchy", "cauchy-lineaire"], ["Séries entières et équations différentielles", "entieres-equations"], ["Équations différentielles d'ordre 2", "ordre-deux"]],
  vignette: "changementfig",
  blocs: [
    { type: "def", titre: "Changer de variable", figure: "changementfig",
      texte: T`Pour l'équation $x^2y''+pxy'+qy=0$ sur $]0\,;\,+\infty[$, avec $p$ et $q$ constants, on pose $x=e^t$ et $z(t)=y(e^t)$. On obtient une équation à coefficients <strong>constants</strong> :`,
      formule: T`z''+(p-1)z'+qz=0`,
      suite: T`La figure montre la même solution deux fois : en fonction de $x$, puis en fonction de $t=\ln x$. Des oscillations de plus en plus serrées deviennent régulières.` },
    { type: "thm", titre: "Équations d'Euler", colle: T`la résolution de $x^2y''+pxy'+qy=0$ sur $]0\,;\,+\infty[$`,
      enonce: T`Soit $p$ et $q$ réels, et $(C)$ l'équation $s(s-1)+ps+q=0$. Les solutions réelles de $x^2y''+pxy'+qy=0$ sur $]0\,;\,+\infty[$ sont les fonctions suivantes, avec $\lambda$ et $\mu$ réels :`,
      liste: [T`si $(C)$ a deux racines réelles $s_1$ et $s_2$ : $\lambda x^{s_1}+\mu x^{s_2}$ ;`, T`si $(C)$ a une racine double $s$ : $(\lambda+\mu\ln x)\,x^s$ ;`, T`si $(C)$ a deux racines $\alpha\pm i\beta$ : $x^\alpha\big(\lambda\cos(\beta\ln x)+\mu\sin(\beta\ln x)\big)$.`],
      note: T`Cette famille n'est pas citée par les programmes : il faut savoir refaire le changement de variable.`,
      demo: [
        [T`Pose $z(t)=y(e^t)$. Exprime $xy'(x)$ et $x^2y''(x)$ avec $z$.`, T`$z'(t)=e^ty'(e^t)=xy'(x)$ et $z''(t)=e^ty'(e^t)+e^{2t}y''(e^t)=xy'(x)+x^2y''(x)$.`, T`$t\mapsto e^t$ est une bijection de classe $\mathcal{C}^2$ de $\mathbb{R}$ sur $]0\,;\,+\infty[$, et sa réciproque aussi. Soit $z(t)=y(e^t)$ et $x=e^t$. $z'(t)=e^ty'(e^t)=xy'(x)$, puis $z''(t)=e^ty'(e^t)+e^{2t}y''(e^t)=xy'(x)+x^2y''(x)$.`],
        [T`Quelle équation $z$ vérifie-t-elle ?`, T`$x^2y''=z''-z'$, donc $z''-z'+pz'+qz=0$.`, T`$x^2y''(x)=z''(t)-z'(t)$ et $xy'(x)=z'(t)$. Donc $y$ est solution si et seulement si $z''+(p-1)z'+qz=0$.`],
        [T`Conclus.`, T`L'équation caractéristique est $s^2+(p-1)s+q=0$, c'est-à-dire $(C)$. On remplace $t$ par $\ln x$ dans les solutions de la fiche 4.8.`]
      ] },
    { type: "prop", titre: "Que faut-il essayer ?", items: [
      T`<strong>Coefficients polynomiaux.</strong> Un polynôme, une puissance $x^s$, puis une série entière.`,
      T`<strong>Un produit caché.</strong> $xy''+2y'=(xy)''$ ; $xy'+y=(xy)'$ ; $y''+2ay'+a^2y=e^{-ax}\big(e^{ax}y\big)''$ pour $a$ constant.`,
      T`<strong>Un changement de variable</strong> $x=\varphi(t)$. On vérifie que $\varphi$ est une bijection de classe $\mathcal{C}^2$ dont la dérivée ne s'annule pas.`,
      T`Quand le changement n'est pas évident, l'énoncé doit le donner. On attend de toi un calcul propre et une conclusion complète.`
    ] },
    { type: "methode", titre: "Chercher une série entière",
      texte: T`On remplace $y$ par $\sum a_nx^n$, on regroupe les termes en $x^n$, on trouve une récurrence. On vérifie le rayon, puis on conclut avec la dimension.`,
      exemple: T`Résoudre $(1-x^2)y''-4xy'-2y=0$ sur $]-1\,;\,1[$.`,
      etapes: [
        ["Récurrence", T`Le coefficient de $x^n$ est $(n+2)(n+1)a_{n+2}-\big(n(n-1)+4n+2\big)a_n$, et $n(n-1)+4n+2=(n+2)(n+1)$. Donc $a_{n+2}=a_n$.`],
        ["Sommer", T`$y(x)=a_0\sum x^{2k}+a_1\sum x^{2k+1}=\frac{a_0+a_1x}{1-x^2}$. Le rayon est $1$ : la synthèse est faite.`],
        ["Conclure", T`$\frac{1}{1-x^2}$ et $\frac{x}{1-x^2}$ ne sont pas proportionnelles, et l'espace est de dimension $2$ : on a toutes les solutions.`]
      ] },
    { type: "methode", titre: "Reconnaître une dérivée",
      texte: T`On cherche une fonction $z$, construite avec $y$, qui vérifie une équation plus simple.`,
      exemple: T`Résoudre $xy''+2y'+xy=0$ sur $]0\,;\,+\infty[$.`,
      etapes: [
        ["Poser", T`Soit $z=xy$. $z'=xy'+y$ et $z''=xy''+2y'$.`],
        ["Simplifier", T`L'équation devient $z''+z=0$ : $z=\lambda\cos x+\mu\sin x$.`],
        ["Revenir", T`$y(x)=\frac{\lambda\cos x+\mu\sin x}{x}$. Une seule de ces solutions est bornée en $0$, à une constante près : $\frac{\sin x}{x}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la dérivée intérieure", T`$z(t)=y(e^t)$ donne $z'(t)=e^ty'(e^t)$, et $z''$ a <strong>deux</strong> termes.`],
      ["Oublier le domaine", T`$x=e^t$ ne donne que les $x>0$. Pour $x<0$, on pose $x=-e^t$, ou on utilise la symétrie de l'équation.`],
      ["Croire que la série donne tout", T`Si on ne trouve qu'une seule série, à une constante près, il manque une solution. On la cherche avec la fiche 32.3.`]
    ] }
  ],
  atoi: T`Résous $x^2y''-2y=0$, puis $x^2y''+xy'+y=0$ sur $]0\,;\,+\infty[$. Pour la seconde, combien de fois une solution non nulle s'annule-t-elle sur $]0\,;\,1]$ ?`
},
/* ================================================================== 32.5 */
{
  id: "wronskien", num: "32.5", fil: ["mp"], titre: "Le wronskien", court: "Wronskien", duree: 35,
  accroche: T`Deux solutions sont-elles vraiment différentes, ou l'une n'est-elle qu'une copie agrandie de l'autre ? Un seul nombre répond, et un seul point suffit pour le calculer. Ce nombre est une aire, et cette aire ne peut pas s'annuler en cours de route.`,
  avant: [["Ordre 2 : le théorème de Cauchy", "cauchy-lineaire"], ["Déterminant en taille 2 et 3", "determinant-aire"], ["Équations différentielles d'ordre 1", "ordre-un"]],
  vignette: "wronskienfig",
  blocs: [
    { type: "def", titre: "Wronskien de deux solutions", figure: "wronskienfig",
      texte: T`Soit $u$ et $v$ deux solutions sur $I$ de $(E_0)$ : $y''+a(x)y'+b(x)y=0$. Leur <strong>wronskien</strong> est la fonction`,
      formule: T`W(x)=\begin{vmatrix}u(x)&v(x)\\ u'(x)&v'(x)\end{vmatrix}=u(x)v'(x)-u'(x)v(x)`,
      suite: T`C'est l'aire, comptée avec un signe, du parallélogramme construit sur les vecteurs $(u,u')$ et $(v,v')$. La figure le fait tourner.` },
    { type: "thm", titre: "L'équation du wronskien", colle: T`$W'=-aW$ : le wronskien est nul partout, ou ne s'annule jamais`,
      enonce: T`Le wronskien vérifie $W'(x)=-a(x)W(x)$. Soit $x_0\in I$, et $A$ la primitive de $a$ nulle en $x_0$ : $A(x)=\int_{x_0}^{x}a(t)\,\mathrm{d}t$. Alors $W(x)=W(x_0)\,e^{-A(x)}$ pour tout $x\in I$. En particulier, ou bien $W$ est nul sur $I$, ou bien $W$ ne s'annule en aucun point.`,
      demo: [
        [T`Dérive $W=uv'-u'v$.`, T`$W'=u'v'+uv''-u''v-u'v'=uv''-u''v$.`],
        [T`Remplace $u''$ et $v''$ avec l'équation.`, T`$W'=u(-av'-bv)-(-au'-bu)v=-a(uv'-u'v)=-aW$.`],
        [T`Conclus.`, T`C'est une équation homogène d'ordre $1$ : on la résout, et une exponentielle ne s'annule jamais.`, T`$W$ est solution de $W'+a(x)W=0$, une équation d'ordre $1$. Donc $W(x)=W(x_0)\,e^{-A(x)}$. L'exponentielle ne s'annule pas : $W$ est nul partout si $W(x_0)=0$, et nulle part sinon.`]
      ] },
    { type: "thm", titre: "Reconnaître une base", colle: T`$(u,v)$ est une base des solutions si et seulement si $W$ est non nul en un point`,
      enonce: T`Soit $u$ et $v$ deux solutions de $(E_0)$ sur $I$. Il est équivalent de dire : $(u,v)$ est une base de l'espace des solutions ; $W(x_0)\neq0$ pour <strong>un</strong> $x_0\in I$ ; $W(x)\neq0$ pour <strong>tout</strong> $x\in I$.`,
      demo: [
        [T`Quel isomorphisme transforme les solutions en vecteurs de $\mathbb{K}^2$ ?`, T`$\Phi:y\mapsto\big(y(x_0),y'(x_0)\big)$, de la fiche 32.2.`, T`Soit $x_0\in I$. $\Phi:y\mapsto\big(y(x_0),y'(x_0)\big)$ est un isomorphisme de l'espace des solutions sur $\mathbb{K}^2$. Donc $(u,v)$ est une base si et seulement si $\big(\Phi(u),\Phi(v)\big)$ est une base de $\mathbb{K}^2$.`],
        [T`Traduis avec un déterminant.`, T`$\big(\Phi(u),\Phi(v)\big)$ est une base si et seulement si son déterminant, $W(x_0)$, n'est pas nul.`],
        [T`Et le « pour tout » ?`, T`D'après le théorème précédent, si $W$ n'est pas nul en un point, il ne l'est nulle part.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Si l'équation n'a pas de terme en $y'$, $W$ est <strong>constant</strong>. Pour $\cos$ et $\sin$, $W=1$.`,
      T`Si on connaît $u$ sans zéro, $\left(\frac vu\right)'=\frac{W}{u^2}$ : on retrouve la seconde solution de la fiche 32.3.`,
      T`Le wronskien se calcule au point le plus commode, souvent $0$.`
    ] },
    { type: "methode", titre: "Lire une information dans le wronskien",
      texte: T`On écrit $W$ en deux points bien choisis, et on compare les signes.`,
      exemple: T`$(u,v)$ est une base de solutions réelles de $(E_0)$. $\alpha<\beta$ sont deux zéros consécutifs de $u$. Montrer que $v$ s'annule entre $\alpha$ et $\beta$.`,
      etapes: [
        ["Aux deux zéros", T`$W(\alpha)=-u'(\alpha)v(\alpha)$ et $W(\beta)=-u'(\beta)v(\beta)$. Aucun de ces nombres n'est nul.`],
        ["Le signe de la dérivée", T`$u$ garde un signe constant sur $]\alpha\,;\,\beta[$, donc $u'(\alpha)$ et $u'(\beta)$ sont de signes contraires (non nuls, fiche 32.2).`],
        ["Conclure", T`$W$ garde un signe constant : $v(\alpha)$ et $v(\beta)$ sont donc de signes contraires. D'après le théorème des valeurs intermédiaires, $v$ s'annule sur $]\alpha\,;\,\beta[$.`]
      ] },
    { type: "pieges", items: [
      ["L'utiliser avec des fonctions quelconques", T`$x\mapsto x^2$ et $x\mapsto x|x|$ ont un wronskien nul sur $\mathbb{R}$, et pourtant elles forment une famille libre. Le théorème parle de <strong>solutions</strong> d'une même équation normalisée.`],
      ["Le calculer à moitié", T`Pour prouver que $W$ est nul ou non, un seul point suffit. Développer la formule générale fait perdre du temps.`],
      ["Se tromper de signe", T`$W'=-aW$, avec l'équation écrite $y''+ay'+by=0$. Dans $y''=ay'+by$, le signe change.`]
    ] }
  ],
  atoi: T`$x\mapsto x$ et $x\mapsto x^2$ peuvent-elles être solutions sur $\mathbb{R}$ d'une même équation $y''+a(x)y'+b(x)y=0$, avec $a$ et $b$ continues sur $\mathbb{R}$ ? Et sur $]0\,;\,+\infty[$ ? Trouve alors cette équation.`
},
/* ================================================================== 32.6 */
{
  id: "variation-constantes", num: "32.6", fil: ["mp"], titre: "Variation des constantes", court: "Variation des constantes", duree: 40,
  accroche: T`Une balançoire reçoit une petite poussée, puis une autre, puis une autre. Chaque poussée lance une oscillation, et le mouvement final est leur somme. En passant à la limite, on obtient une formule valable pour n'importe quelle force, même mesurée au laboratoire.`,
  avant: [["Le wronskien", "wronskien"], ["Équations différentielles d'ordre 1", "ordre-un"], ["Intégration par parties, changement de variable", "ipp"]],
  vignette: "impulsionfig",
  blocs: [
    { type: "def", titre: "Deux fonctions à la place des constantes", figure: "impulsionfig",
      texte: T`Soit $(u,v)$ une base des solutions de $(E_0)$. On cherche une solution de $(E)$ : $y''+a(x)y'+b(x)y=c(x)$ sous la forme $y=\lambda u+\mu v$, où $\lambda$ et $\mu$ sont maintenant des <strong>fonctions</strong> qui vérifient`,
      formule: T`\begin{cases}\lambda'u+\mu'v=0\\ \lambda'u'+\mu'v'=c\end{cases}`,
      suite: T`La première ligne est un choix : elle simplifie $y'$. Sur la figure, une force est découpée en $n$ poussées, et les réponses s'additionnent.` },
    { type: "thm", titre: "La méthode marche toujours", colle: T`la méthode de variation des constantes à l'ordre $2$`,
      enonce: T`Soit $(u,v)$ une base des solutions de $(E_0)$ et $W$ leur wronskien. Le système précédent a une unique solution : $\lambda'=-\frac{vc}{W}$ et $\mu'=\frac{uc}{W}$. Si $\lambda$ et $\mu$ sont des primitives de ces fonctions, $y=\lambda u+\mu v$ est solution de $(E)$.`,
      demo: [
        [T`Pourquoi le système a-t-il une unique solution en chaque point ?`, T`Son déterminant est $uv'-u'v=W(x)$, qui n'est jamais nul.`, T`Pour chaque $x$, c'est un système de deux équations d'inconnues $\lambda'(x)$ et $\mu'(x)$. Son déterminant est $W(x)\neq0$, car $(u,v)$ est une base. Les formules de Cramer donnent $\lambda'=-\frac{vc}{W}$ et $\mu'=\frac{uc}{W}$. Ces fonctions sont continues : elles ont des primitives.`],
        [T`Calcule $y'$, puis $y''$, pour $y=\lambda u+\mu v$.`, T`$y'=\lambda u'+\mu v'$, grâce à la première ligne. Puis $y''=\lambda u''+\mu v''+c$, grâce à la seconde.`, T`Soit $y=\lambda u+\mu v$. $y'=\lambda'u+\mu'v+\lambda u'+\mu v'=\lambda u'+\mu v'$, puis $y''=\lambda'u'+\mu'v'+\lambda u''+\mu v''=c+\lambda u''+\mu v''$.`],
        [T`Remplace dans l'équation.`, T`$y''+ay'+by=c+\lambda(u''+au'+bu)+\mu(v''+av'+bv)=c$.`]
      ] },
    { type: "thm", titre: "Le ressort soumis à une force", colle: T`la solution de $y''+y=c(x)$ telle que $y(0)=y'(0)=0$ est $y(x)=\int_0^x\sin(x-t)\,c(t)\,\mathrm{d}t$`,
      enonce: T`Soit $c$ continue sur un intervalle $I$ qui contient $0$. La solution de $y''+y=c(x)$ telle que $y(0)=0$ et $y'(0)=0$ est $y(x)=\int_0^x\sin(x-t)\,c(t)\,\mathrm{d}t$.`,
      note: T`Une poussée donnée à l'instant $t$ lance l'oscillation $x\mapsto\sin(x-t)$. La formule les additionne toutes. Elle n'est pas à apprendre : il faut savoir la retrouver.`,
      demo: [
        [T`Applique la méthode avec $u=\cos$ et $v=\sin$.`, T`$W=1$, $\lambda'(x)=-\sin(x)c(x)$ et $\mu'(x)=\cos(x)c(x)$.`, T`$(\cos,\sin)$ est une base de solutions de $y''+y=0$, de wronskien $1$. Donc $\lambda'(x)=-\sin(x)\,c(x)$ et $\mu'(x)=\cos(x)\,c(x)$. On choisit les primitives nulles en $0$ : $\lambda(x)=-\int_0^x\sin(t)c(t)\,\mathrm{d}t$ et $\mu(x)=\int_0^x\cos(t)c(t)\,\mathrm{d}t$.`],
        [T`Regroupe les deux intégrales.`, T`$y(x)=\int_0^xK(x,t)c(t)\,\mathrm{d}t$, avec $K(x,t)=\sin x\cos t-\cos x\sin t=\sin(x-t)$.`],
        [T`Vérifie les conditions en $0$.`, T`$\lambda(0)=\mu(0)=0$, donc $y(0)=0$ et $y'(0)=\lambda(0)u'(0)+\mu(0)v'(0)=0$.`]
      ] },
    { type: "methode", titre: "Appliquer la méthode",
      texte: T`On écrit l'équation sous la forme normalisée, on trouve une base, puis on écrit le système. On n'apprend pas les formules de $\lambda'$ et $\mu'$ : on résout.`,
      exemple: T`Résoudre $y''+y=\frac{1}{\cos x}$ sur $\left]-\frac\pi2\,;\,\frac\pi2\right[$.`,
      etapes: [
        ["Le système", T`$\lambda'\cos x+\mu'\sin x=0$ et $-\lambda'\sin x+\mu'\cos x=\frac{1}{\cos x}$.`],
        ["Le résoudre", T`$\mu'=\cos x\times\frac{1}{\cos x}=1$ et $\lambda'=-\frac{\sin x}{\cos x}$.`],
        ["Intégrer", T`$\mu(x)=x$ et $\lambda(x)=\ln(\cos x)$ conviennent.`],
        ["Conclure", T`Les solutions sont $x\mapsto\cos(x)\ln(\cos x)+x\sin x+\alpha\cos x+\beta\sin x$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier de normaliser", T`Dans $x^2y''-2y=x^3$, le second membre à utiliser est $x$, et non $x^3$.`],
      [T`Oublier la condition $\lambda'u+\mu'v=0$`, T`Sans elle, il y a deux inconnues pour une seule équation, et $y''$ contient $\lambda''$ et $\mu''$.`],
      ["Employer la méthode partout", T`Pour un second membre polynôme, exponentielle ou cosinus, avec des coefficients constants, la fiche 4.8 est bien plus rapide.`]
    ] }
  ],
  atoi: T`Résous $y''-2y'+y=\frac{e^x}{x}$ sur $]0\,;\,+\infty[$. Vérifie ta solution particulière en la remplaçant dans l'équation.`
},
/* ================================================================== 32.7 */
{
  id: "systemes-diagonalisables", num: "32.7", fil: ["mp", "pc", "psi"], titre: "Systèmes différentiels et diagonalisation", court: "Systèmes", duree: 40,
  accroche: T`Deux pièces voisines échangent de la chaleur : la température de chacune dépend de l'autre, et on ne peut calculer ni l'une ni l'autre séparément. Sauf si l'on regarde dans la bonne direction. Les vecteurs propres séparent ce qui paraissait mêlé.`,
  avant: [["Diagonaliser, calculer des puissances", "diagonaliser"], ["Valeurs propres et vecteurs propres", "elements-propres"], ["Équations différentielles d'ordre 1", "ordre-un"]],
  vignette: "systemefig",
  blocs: [
    { type: "def", titre: "Système à coefficients constants", figure: "systemefig",
      texte: T`Soit $A\in\mathcal{M}_n(\mathbb{K})$. On cherche $n$ fonctions dérivables $x_1,\ldots,x_n$, rangées dans une colonne $X(t)$, telles que, pour tout $t\in\mathbb{R}$ :`,
      formule: T`X'(t)=A\,X(t)`,
      suite: T`Par exemple, $x'=x+2y$ et $y'=2x+y$ s'écrivent avec $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$. La figure suit le point $\big(x(t),y(t)\big)$, et montre les directions propres.` },
    { type: "thm", titre: "Cas diagonalisable", colle: T`si $A$ est diagonalisable, les solutions de $X'=AX$ sont les $\sum c_ie^{\lambda_it}V_i$`,
      enonce: T`Soit $(V_1,\ldots,V_n)$ une base de vecteurs propres de $A$, pour les valeurs propres $\lambda_1,\ldots,\lambda_n$. Les solutions de $X'=AX$ sont les fonctions $t\mapsto c_1e^{\lambda_1t}V_1+\cdots+c_ne^{\lambda_nt}V_n$, avec $c_1,\ldots,c_n$ constantes. Pour chaque $X_0$, une seule vérifie $X(0)=X_0$.`,
      demo: [
        [T`$A=PDP^{-1}$. Quelle nouvelle inconnue introduire ?`, T`$Y=P^{-1}X$. Alors $Y'=P^{-1}AX=DP^{-1}X=DY$.`, T`Soit $P$ la matrice de colonnes $V_1,\ldots,V_n$ et $D=\mathrm{diag}(\lambda_1,\ldots,\lambda_n)$ : $A=PDP^{-1}$. On pose $Y=P^{-1}X$. Comme $P^{-1}$ est constante, $Y'=P^{-1}X'$. Donc $X'=AX$ équivaut à $Y'=P^{-1}APY=DY$.`],
        [T`Résous $Y'=DY$.`, T`Les équations sont séparées : $y_i'=\lambda_iy_i$, donc $y_i(t)=c_ie^{\lambda_it}$.`],
        [T`Reviens à $X$.`, T`$X=PY=y_1V_1+\cdots+y_nV_n$. Et $X(0)=X_0$ impose $c=P^{-1}X_0$ : un seul choix.`, T`$X=PY$ est la combinaison des colonnes de $P$ : $X(t)=\sum c_ie^{\lambda_it}V_i$. Pour $t=0$, $X_0=\sum c_iV_i$ : les $c_i$ sont les coordonnées de $X_0$ dans la base $(V_1,\ldots,V_n)$. Elles sont uniques.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`On n'a <strong>pas besoin de $P^{-1}$</strong> : les vecteurs propres suffisent, et les $c_i$ se trouvent avec un système.`,
      T`Si toutes les valeurs propres sont strictement négatives, toutes les solutions tendent vers $0$. S'il y en a une strictement positive, certaines s'éloignent à l'infini.`,
      T`<strong>Valeurs propres complexes.</strong> Si $A$ est réelle et si $AV=\lambda V$, avec $\lambda\notin\mathbb{R}$, les parties réelle et imaginaire de $t\mapsto e^{\lambda t}V$ sont deux solutions réelles.`,
      T`<strong>Second membre constant.</strong> Pour $X'=AX+B$, avec $A$ inversible, on cherche l'équilibre : $AX_e+B=0$. Alors $X-X_e$ vérifie le système homogène.`
    ] },
    { type: "methode", titre: "Résoudre un système de deux équations",
      texte: T`On trouve les valeurs propres et un vecteur propre pour chacune. On écrit la solution générale, puis on fixe les constantes.`,
      exemple: T`Résoudre $x'=x+2y$, $y'=2x+y$, avec $x(0)=3$ et $y(0)=1$.`,
      etapes: [
        ["Valeurs propres", T`$\chi_A(X)=X^2-2X-3=(X-3)(X+1)$ : $3$, avec $V_1=(1,1)$, et $-1$, avec $V_2=(1,-1)$.`],
        ["Solution générale", T`$x(t)=c_1e^{3t}+c_2e^{-t}$ et $y(t)=c_1e^{3t}-c_2e^{-t}$.`],
        ["Constantes", T`$c_1+c_2=3$ et $c_1-c_2=1$ : $c_1=2$ et $c_2=1$. Donc $x(t)=2e^{3t}+e^{-t}$ et $y(t)=2e^{3t}-e^{-t}$.`]
      ] },
    { type: "pieges", items: [
      ["Résoudre chaque ligne séparément", T`$x'=x+2y$ n'est pas une équation en $x$ seul : $y$ est aussi une inconnue.`],
      ["Mélanger les vecteurs propres", T`$e^{3t}$ va avec le vecteur propre de $3$. Un contrôle suffit : dérive ta réponse.`],
      ["Oublier le cas non diagonalisable", T`Pour $\begin{pmatrix}2&1\\0&2\end{pmatrix}$, on résout $y'=2y$, puis $x'=2x+y$ : un terme $te^{2t}$ apparaît.`]
    ] }
  ],
  atoi: T`Deux réservoirs de même volume sont reliés par des tuyaux : $x'=y-x$ et $y'=x-y$, où $x$ et $y$ sont les masses de sel. Au départ, $x(0)=10$ et $y(0)=2$. Résous. Vers quoi tendent $x$ et $y$ ? Quelle quantité ne change jamais ?`
},
/* ================================================================== 32.8 */
{
  id: "systemes-cauchy", num: "32.8", fil: ["mp"], titre: "Systèmes linéaires : existence et unicité", court: "Systèmes, cas général", duree: 35,
  accroche: T`Une équation d'ordre $5$, trois ressorts couplés, un circuit à dix composants : une seule écriture les contient tous, $X'=A(t)X+B(t)$. Et un seul théorème leur donne à tous le même droit : un point de départ, un seul avenir.`,
  avant: [["Ordre 2 : le théorème de Cauchy", "cauchy-lineaire"], ["Systèmes différentiels et diagonalisation", "systemes-diagonalisables"], ["Applications linéaires continues", "lineaires-continues"]],
  vignette: "picardfig",
  blocs: [
    { type: "def", titre: "Système linéaire et problème de Cauchy", figure: "picardfig",
      texte: T`Soit $A:I\to\mathcal{M}_n(\mathbb{K})$ et $B:I\to\mathcal{M}_{n,1}(\mathbb{K})$ deux fonctions continues. On étudie $X'=A(t)X+B(t)$. Avec la condition $X(t_0)=X_0$, le problème équivaut à l'égalité, pour $X$ continue :`,
      formule: T`X(t)=X_0+\int_{t_0}^{t}\big(A(s)X(s)+B(s)\big)\,\mathrm{d}s`,
      suite: T`C'est la <strong>forme intégrale</strong>. On peut s'en servir pour approcher la solution : on remplace $X$ à droite par une première idée, on calcule, et on recommence. La figure montre ces approximations.` },
    { type: "prop", titre: "Théorème de Cauchy linéaire", items: [
      T`<strong>Énoncé.</strong> Pour tout $t_0\in I$ et tout $X_0$, le système $X'=A(t)X+B(t)$ a une et une seule solution sur $I$ telle que $X(t_0)=X_0$.`,
      T`La démonstration n'est pas exigible. L'énoncé vaut aussi pour $x'=a(t)\cdot x+b(t)$, où $a(t)$ est un endomorphisme d'un espace de dimension finie.`,
      T`Si $X_p$ est une solution, les autres sont les $X_p+X$, où $X$ décrit les solutions du système homogène $X'=A(t)X$.`
    ] },
    { type: "thm", titre: "Dimension de l'espace des solutions", colle: T`les solutions de $X'=A(t)X$ forment un espace de dimension $n$`,
      enonce: T`L'ensemble des solutions sur $I$ de $X'=A(t)X$ est un espace vectoriel de dimension $n$. Pour tout $t_0\in I$, $X\mapsto X(t_0)$ est un isomorphisme de cet espace sur $\mathcal{M}_{n,1}(\mathbb{K})$.`,
      demo: [
        [T`Pourquoi est-ce un espace vectoriel ?`, T`$X\mapsto X'-A(t)X$ est linéaire, et les solutions forment son noyau.`],
        [T`Étudie $X\mapsto X(t_0)$.`, T`Elle est linéaire, et bijective d'après le théorème de Cauchy : chaque $X_0$ a un antécédent, et un seul. Les dimensions sont donc égales : $n$.`]
      ] },
    { type: "thm", titre: "Une équation d'ordre n est un système", colle: T`une équation scalaire linéaire d'ordre $n$ se ramène à un système, et l'espace des solutions de l'équation homogène est de dimension $n$`,
      enonce: T`Soit $a_0,\ldots,a_{n-1}$ et $b$ continues sur $I$. L'équation $x^{(n)}=a_{n-1}(t)x^{(n-1)}+\cdots+a_0(t)x+b(t)$ a une unique solution sur $I$ pour laquelle $x(t_0),x'(t_0),\ldots,x^{(n-1)}(t_0)$ sont donnés. Les solutions de l'équation homogène forment un espace de dimension $n$.`,
      demo: [
        [T`Quel vecteur $X(t)$ faut-il introduire ?`, T`La colonne des $x,x',\ldots,x^{(n-1)}$.`, T`On pose $X=\big(x,x',\ldots,x^{(n-1)}\big)$, écrit en colonne. Alors $x$ est solution si et seulement si $X'=A(t)X+B(t)$. Les $n-1$ premières lignes disent que chaque coordonnée est la dérivée de la précédente ; la dernière est l'équation. Les coefficients de la dernière ligne de $A(t)$ sont $a_0(t),\ldots,a_{n-1}(t)$.`],
        [T`Conclus avec les théorèmes précédents.`, T`$x\mapsto X$ est un isomorphisme entre les deux espaces de solutions : existence, unicité et dimension en viennent.`, T`Le théorème de Cauchy pour ce système donne l'existence et l'unicité. Si $b=0$, $x\mapsto X$ est linéaire et bijective de l'espace des solutions de l'équation sur celui des solutions du système, qui est de dimension $n$.`]
      ] },
    { type: "methode", titre: "Étudier sans résoudre",
      texte: T`On choisit une quantité bien adaptée, une norme ou une coordonnée, et on la dérive en utilisant le système.`,
      exemple: T`$A(t)$ est réelle et antisymétrique pour tout $t$. Montrer que les solutions réelles de $X'=A(t)X$ ont une norme euclidienne constante.`,
      etapes: [
        ["Choisir", T`On pose $N(t)=\|X(t)\|^2=X(t)^\top X(t)$.`],
        ["Dériver", T`$N'=X'^\top X+X^\top X'=X^\top A^\top X+X^\top AX=X^\top(A^\top+A)X=0$.`],
        ["Conclure", T`$N$ est constante sur l'intervalle $I$ : $X(t)$ reste sur une sphère. En dimension $3$, c'est le mouvement d'un solide qui tourne.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $X(t)=\exp\left(\int A\right)X_0$`, T`C'est vrai pour $n=1$. En général, c'est faux quand $A$ dépend de $t$, car les matrices $A(t)$ ne commutent pas entre elles.`],
      ["Oublier l'intervalle", T`$A$ et $B$ doivent être continues sur $I$, et la solution existe alors sur tout $I$.`],
      ["Croire que deux solutions peuvent se croiser", T`Si $X_1(t_1)=X_2(t_1)$, alors $X_1=X_2$ partout.`]
    ] }
  ],
  atoi: T`Écris $x'''-x'=0$ sous la forme d'un système. Quelle est la dimension de l'espace des solutions ? Donne une base. $X_1$ et $X_2$ sont deux solutions de $X'=A(t)X$, colinéaires à l'instant $t_0$ : que peux-tu dire aux autres instants ?`
},
/* ================================================================== 32.9 */
{
  id: "exponentielle-matrice", num: "32.9", fil: ["mp"], titre: "Exponentielle d'une matrice", court: "Exponentielle", duree: 45,
  accroche: T`$e^{at}$ résout $x'=ax$. Et si $a$ était une matrice ? La formule de la série n'a besoin que d'additions, de multiplications et d'une limite : rien n'empêche de l'écrire. Une matrice en exposant, cela paraît absurde. C'est pourtant l'un des outils les plus utiles de la physique.`,
  avant: [["La série exponentielle", "serie-exponentielle"], ["En dimension finie", "dimension-finie"], ["Appliquer un polynôme à un endomorphisme", "polynome-de-u"]],
  vignette: "expofig",
  blocs: [
    { type: "def", titre: "Exponentielle", figure: "expofig",
      texte: T`Soit $A\in\mathcal{M}_n(\mathbb{K})$. L'<strong>exponentielle</strong> de $A$, notée $\exp(A)$ ou $e^A$, est la matrice`,
      formule: T`\exp(A)=\sum_{k=0}^{+\infty}\frac{A^k}{k!}`,
      suite: T`La série converge absolument : avec une norme telle que $\|MN\|\leqslant\|M\|\,\|N\|$, on a $\left\|\frac{A^k}{k!}\right\|\leqslant\frac{\|A\|^k}{k!}$ pour $k\geqslant1$. On définit de même $\exp(u)$ pour un endomorphisme $u$ en dimension finie. La figure applique $\exp(tA)$ à un carré.` },
    { type: "prop", titre: "Calculer une exponentielle", items: [
      T`<strong>Diagonale.</strong> $\exp\big(\mathrm{diag}(\lambda_1,\ldots,\lambda_n)\big)=\mathrm{diag}(e^{\lambda_1},\ldots,e^{\lambda_n})$.`,
      T`<strong>Semblables.</strong> $\exp(PBP^{-1})=P\exp(B)P^{-1}$, car $(PBP^{-1})^k=PB^kP^{-1}$ et $M\mapsto PMP^{-1}$ est continue.`,
      T`<strong>Nilpotente.</strong> Si $N^p=0$, la somme s'arrête : $\exp(N)=I_n+N+\cdots+\frac{N^{p-1}}{(p-1)!}$.`,
      T`<strong>Spectre.</strong> Les valeurs propres complexes de $\exp(A)$ sont les $e^\lambda$, où $\lambda$ décrit celles de $A$. Donc $\det\big(\exp(A)\big)=e^{\mathrm{tr}(A)}$. On le voit en trigonalisant $A$ dans $\mathbb{C}$.`,
      T`$A\mapsto\exp(A)$ est continue : la série converge normalement sur toute partie bornée.`
    ] },
    { type: "thm", titre: "Dériver l'exponentielle", colle: T`$t\mapsto\exp(tA)$ est de classe $\mathcal{C}^1$, de dérivée $A\exp(tA)$`,
      enonce: T`La fonction $f:t\mapsto\exp(tA)$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$, et $f'(t)=A\exp(tA)=\exp(tA)A$.`,
      demo: [
        [T`$f$ est la somme des $f_k(t)=\frac{t^k}{k!}A^k$. Que vaut $f_k'$ ?`, T`$f_0'=0$ et, pour $k\geqslant1$, $f_k'(t)=\frac{t^{k-1}}{(k-1)!}A^k$.`],
        [T`Quelle convergence faut-il pour dériver terme à terme ?`, T`La convergence normale de $\sum f_k'$ sur tout segment $[-r\,;\,r]$ : $\|f_k'(t)\|\leqslant\frac{r^{k-1}\|A\|^k}{(k-1)!}$, terme général d'une série convergente.`, T`Soit $r>0$ et $t\in[-r\,;\,r]$. $\|f_k'(t)\|\leqslant\frac{r^{k-1}\|A\|^k}{(k-1)!}$, terme général d'une série convergente, de somme $\|A\|e^{r\|A\|}$ : $\sum f_k'$ converge normalement sur $[-r\,;\,r]$. Comme $\sum f_k$ converge simplement, $f$ est de classe $\mathcal{C}^1$, et on dérive terme à terme.`],
        [T`Calcule la somme.`, T`$f'(t)=\sum_{k=1}^{+\infty}\frac{t^{k-1}}{(k-1)!}A^k=A\sum_{j=0}^{+\infty}\frac{t^j}{j!}A^j=A\exp(tA)$. On peut aussi mettre $A$ en facteur à droite.`]
      ] },
    { type: "thm", titre: "Exponentielle d'une somme", colle: T`si $AB=BA$, $\exp(A+B)=\exp(A)\exp(B)$ ; $\exp(A)$ est inversible, d'inverse $\exp(-A)$`,
      enonce: T`Si $A$ et $B$ <strong>commutent</strong>, $\exp(A+B)=\exp(A)\exp(B)$. En particulier, $\exp(A)$ est inversible, et son inverse est $\exp(-A)$.`,
      demo: [
        [T`Commence par $g(t)=\exp(tA)\exp(-tA)$. Dérive.`, T`$g'(t)=A\exp(tA)\exp(-tA)-\exp(tA)A\exp(-tA)=0$, car $A$ commute avec $\exp(tA)$. Donc $g(t)=g(0)=I_n$.`, T`Soit $g(t)=\exp(tA)\exp(-tA)$. $g'(t)=A\exp(tA)\exp(-tA)-\exp(tA)A\exp(-tA)=0$, car $A$ commute avec $\exp(tA)$. $g$ est constante, égale à $g(0)=I_n$. Avec $t=1$ : $\exp(A)$ est inversible, d'inverse $\exp(-A)$.`],
        [T`Si $AB=BA$, dérive $h(t)=e^{t(A+B)}e^{-tA}e^{-tB}$.`, T`Toutes ces matrices commutent : $h'(t)=(A+B-A-B)h(t)=0$. Donc $h(t)=I_n$.`, T`Supposons $AB=BA$. Alors $A$, $B$ et leurs exponentielles commutent, car ces dernières sont des limites de polynômes en $A$ ou en $B$. Soit $h(t)=e^{t(A+B)}e^{-tA}e^{-tB}$. $h'(t)=(A+B)h(t)-Ah(t)-Bh(t)=0$ : $h$ est constante, égale à $h(0)=I_n$.`],
        [T`Conclus avec $t=1$.`, T`$\exp(A+B)\exp(-A)\exp(-B)=I_n$. On multiplie à droite par $\exp(B)\exp(A)=\exp(A)\exp(B)$.`]
      ] },
    { type: "methode", titre: "Une seule valeur propre : couper en deux",
      texte: T`Si $A=\lambda I_n+N$ avec $N$ nilpotente, $\lambda I_n$ et $N$ commutent : $\exp(tA)=e^{\lambda t}\exp(tN)$, et la seconde exponentielle est un polynôme.`,
      exemple: T`Calculer $\exp(tA)$ pour $A=\begin{pmatrix}3&1\\-1&1\end{pmatrix}$.`,
      etapes: [
        ["Valeur propre", T`$\chi_A(X)=X^2-4X+4=(X-2)^2$ : une seule valeur propre, $2$.`],
        ["Partie nilpotente", T`$N=A-2I_2=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$, et $N^2=0$ (Cayley-Hamilton).`],
        ["Conclure", T`$\exp(tA)=e^{2t}(I_2+tN)=e^{2t}\begin{pmatrix}1+t&t\\-t&1-t\end{pmatrix}$. Contrôle : pour $t=0$, on trouve $I_2$.`]
      ] },
    { type: "pieges", items: [
      ["Prendre l'exponentielle de chaque coefficient", T`Ce n'est vrai que sur la diagonale d'une matrice diagonale. $\exp(0)=I_n$, et non la matrice remplie de $1$.`],
      [T`Écrire $e^{A+B}=e^Ae^B$ sans vérifier`, T`Avec $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$, c'est faux.`],
      ["Croire que l'exponentielle est injective", T`$\exp\begin{pmatrix}0&-2\pi\\2\pi&0\end{pmatrix}=I_2=\exp(0)$ : un tour complet.`]
    ] }
  ],
  atoi: T`Calcule $\exp(tJ)$ pour $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ : quelle transformation du plan reconnais-tu ? Calcule ensuite $\exp(tS)$ quand $S^2=I_n$.`
},
/* ================================================================== 32.10 */
{
  id: "systemes-constants", num: "32.10", fil: ["mp"], titre: "Résoudre X' = AX, prévoir l'avenir", court: "Comportement des solutions", duree: 45,
  accroche: T`Un pont qui vibre va-t-il se calmer ou se briser ? On n'a pas toujours besoin de la formule du mouvement. Un coup d'œil aux valeurs propres suffit : la partie réelle dit si tout s'éteint, la partie imaginaire dit si cela oscille.`,
  avant: [["Exponentielle d'une matrice", "exponentielle-matrice"], ["Systèmes linéaires : existence et unicité", "systemes-cauchy"], ["Sous-espaces caractéristiques", "sous-espaces-caracteristiques"]],
  vignette: "portraitfig",
  blocs: [
    { type: "thm", titre: "La formule", colle: T`la solution de $X'=AX$, $X(t_0)=X_0$ est $X(t)=\exp\big((t-t_0)A\big)X_0$`,
      enonce: T`Soit $A\in\mathcal{M}_n(\mathbb{K})$. L'unique solution de $X'=AX$ telle que $X(t_0)=X_0$ est $X(t)=\exp\big((t-t_0)A\big)X_0$.`,
      demo: [
        [T`Vérifie que cette fonction convient.`, T`Sa dérivée est $A\exp\big((t-t_0)A\big)X_0=AX(t)$, et sa valeur en $t_0$ est $\exp(0)X_0=X_0$.`],
        [T`Pourquoi est-ce la seule ? Donne une preuve directe.`, T`Si $X$ est solution, $Z(t)=\exp\big(-(t-t_0)A\big)X(t)$ a une dérivée nulle : $Z$ est constante, égale à $X_0$.`, T`Soit $X$ une solution, et $Z(t)=\exp\big(-(t-t_0)A\big)X(t)$. $Z'(t)=\exp\big(-(t-t_0)A\big)U(t)$, avec $U(t)=-AX(t)+X'(t)=0$. $Z$ est constante, égale à $Z(t_0)=X_0$. On multiplie par $\exp\big((t-t_0)A\big)$ : $X(t)=\exp\big((t-t_0)A\big)X_0$.`]
      ] },
    { type: "def", titre: "Les portraits en dimension 2", figure: "portraitfig",
      texte: T`Pour $A\in\mathcal{M}_2(\mathbb{R})$, la forme des trajectoires se lit sur la trace et le déterminant, car`,
      formule: T`\chi_A(X)=X^2-\mathrm{tr}(A)\,X+\det(A)`,
      suite: T`Si $\det A<0$, les valeurs propres sont réelles et de signes contraires : c'est un <strong>col</strong>. Si $\mathrm{tr}(A)^2<4\det A$, elles sont complexes : les trajectoires <strong>tournent</strong>. Elles vont vers $0$ si la trace est strictement négative, et s'en éloignent si elle est strictement positive.` },
    { type: "thm", titre: "Quand tout s'éteint", colle: T`toutes les solutions de $X'=AX$ tendent vers $0$ en $+\infty$ si et seulement si toutes les valeurs propres de $A$ ont une partie réelle strictement négative`,
      enonce: T`Soit $A\in\mathcal{M}_n(\mathbb{C})$. Toutes les solutions de $X'=AX$ tendent vers $0$ en $+\infty$ si et seulement si toute valeur propre $\lambda$ de $A$ vérifie $\mathrm{Re}(\lambda)<0$.`,
      note: T`Le programme demande de comprendre le rôle du signe des parties réelles, sur des exemples.`,
      demo: [
        [T`Si toutes les solutions tendent vers $0$, étudie celle qui part d'un vecteur propre.`, T`$X(t)=e^{\lambda t}V$, et $\|X(t)\|=e^{\mathrm{Re}(\lambda)t}\|V\|$ tend vers $0$ : $\mathrm{Re}(\lambda)<0$.`, T`Soit $\lambda$ une valeur propre et $V$ un vecteur propre associé. $X(t)=e^{\lambda t}V$ est solution, et $\|X(t)\|=e^{\mathrm{Re}(\lambda)t}\|V\|$. Si elle tend vers $0$, alors $\mathrm{Re}(\lambda)<0$.`],
        [T`Réciproquement, décompose $X_0$ sur les sous-espaces caractéristiques.`, T`Sur chacun, $A=\lambda I+N$ avec $N$ nilpotente : $\exp(tA)X_0=e^{\lambda t}\sum_{k<n}\frac{t^k}{k!}N^kX_0$.`, T`$\mathbb{C}^n$ est la somme directe des sous-espaces caractéristiques de $A$ (fiche 21.10) : par linéarité, il suffit de traiter $X_0$ dans l'un d'eux. Pour la valeur propre $\lambda$, $N=A-\lambda I_n$ vérifie $N^nX_0=0$, et $\lambda I_n$ et $N$ commutent. Donc $\exp(tA)X_0=e^{\lambda t}\sum_{k=0}^{n-1}\frac{t^k}{k!}N^kX_0$.`],
        [T`Conclus.`, T`Si $\mathrm{Re}(\lambda)<0$, $t^ke^{\lambda t}\to0$ pour tout $k$ : par croissances comparées, $X(t)\to0$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Dans $\mathbb{C}$, les coordonnées des solutions sont des combinaisons des $t^ke^{\lambda t}$, avec $\lambda$ valeur propre de $A$, et $k$ strictement inférieur à sa multiplicité dans le polynôme minimal.`,
      T`En pratique, on calcule quand $A$ est diagonalisable, ou quand $n\leqslant3$. Pour une matrice trigonalisable, on peut aussi résoudre les équations une par une, en commençant par la dernière.`,
      T`Si $F$ est un sous-espace stable par $A$ et si $X_0\in F$, alors $X(t)\in F$ pour tout $t$.`
    ] },
    { type: "methode", titre: "Une valeur propre double",
      texte: T`On écrit $A=\lambda I_2+N$. La solution est $e^{\lambda t}(X_0+tNX_0)$ : on calcule un seul produit, $NX_0$.`,
      exemple: T`Résoudre $x'=3x+y$, $y'=-x+y$, avec $x(0)=1$ et $y(0)=0$.`,
      etapes: [
        ["Reconnaître", T`$\chi_A(X)=(X-2)^2$ et $N=A-2I_2=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$, avec $N^2=0$.`],
        ["Calculer", T`$NX_0=(1,-1)$, donc $X(t)=e^{2t}\big((1,0)+t(1,-1)\big)$.`],
        ["Conclure", T`$x(t)=(1+t)e^{2t}$ et $y(t)=-te^{2t}$. Contrôle : $x'(t)=(3+2t)e^{2t}$ et $3x+y=(3+3t-t)e^{2t}$.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $X_0\exp(tA)$`, T`$X_0$ est une colonne : elle se place à droite. $X_0\exp(tA)$ n'a pas de sens.`],
      ["Regarder le module au lieu de la partie réelle", T`Pour une suite $X_{k+1}=AX_k$, c'est $|\lambda|<1$ qui compte. Pour $X'=AX$, c'est $\mathrm{Re}(\lambda)<0$.`],
      ["Conclure avec une partie réelle nulle", T`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ donne des cercles, et $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ donne des solutions non bornées. Il faut regarder de plus près.`]
    ] }
  ],
  atoi: T`Le mouvement d'un pendule amorti, près de l'équilibre, vérifie $x''+2\gamma x'+x=0$, avec $\gamma>0$. Écris-le sous la forme $X'=AX$. Pour quels $\gamma$ les trajectoires tournent-elles autour de $0$ ? Montre que tout s'éteint, quel que soit $\gamma$.`
}
];
