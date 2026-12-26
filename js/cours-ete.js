"use strict";
/* Chapitre 0 : passerelle entre la terminale et la prépa. Neuf fiches, avec les seules notions de la spécialité de terminale.
   Rien n'est au programme de première année ici : on consolide le calcul, puis on apprend à lire et à écrire une phrase mathématique.
   Les prolongements sont dans les chapitres 1, 2 et 4. Le format des blocs est décrit en tête de js/cours-suites.js. */
const COURS_ETE = [
/* ================================================================== 0.1 */
{
  id: "ete-calcul", num: "0.1", titre: "Fractions, puissances, racines", court: "Fractions, racines", duree: 30,
  accroche: T`En prépa, la calculatrice reste souvent dans le sac. Un calcul de fractions doit être sûr et rapide : c'est lui qui libère l'esprit pour le reste.`,
  avant: [["Fractions", "fractions"], ["Puissances", "puissances"], ["Racines carrées", "racines"]],
  vignette: "racinefig",
  blocs: [
    { type: "prop", titre: "Les règles à ne jamais chercher", items: [
      T`<strong>Fractions.</strong> $\frac ab+\frac cd=\frac{ad+bc}{bd}$ et $\frac{\frac ab}{\frac cd}=\frac ab\times\frac dc$, quand les dénominateurs ne sont pas nuls.`,
      T`<strong>Puissances.</strong> $a^n\times a^p=a^{n+p}$, $\ (a^n)^p=a^{np}$, $\ (ab)^n=a^nb^n$ et $a^{-n}=\frac{1}{a^n}$ si $a\neq0$.`,
      T`<strong>Racines.</strong> Pour $a\geqslant0$, $\sqrt a$ est le réel <strong>positif</strong> dont le carré est $a$. Pour tout réel $x$, $\sqrt{x^2}=|x|$.`
    ] },
    { type: "def", titre: "Une racine ne se sépare pas sur une somme", figure: "racinefig",
      texte: T`Soit $a$ et $b$ deux réels positifs. $\sqrt{a^2+b^2}$ est la longueur de l'hypoténuse d'un triangle rectangle de côtés $a$ et $b$. Le chemin direct est plus court que le détour :`,
      formule: T`\sqrt{a^2+b^2}\leqslant a+b`,
      suite: T`Il n'y a égalité que si $a=0$ ou $b=0$.` },
    { type: "thm", titre: "Racine d'un produit, racine d'une somme", colle: T`les propriétés de $\sqrt{ab}$ et de $\sqrt{a+b}$`,
      enonce: T`Soit $a$ et $b$ deux réels positifs. Alors $\sqrt{ab}=\sqrt a\,\sqrt b$ et $\sqrt{a+b}\leqslant\sqrt a+\sqrt b$.`,
      demo: [
        [T`Comment reconnaître $\sqrt{ab}$ sans le calculer ?`, T`C'est le seul réel positif dont le carré est $ab$. Or $\sqrt a\,\sqrt b$ est positif, et son carré est $ab$.`, T`$\sqrt{ab}$ est le seul réel positif dont le carré est $ab$. Or $\sqrt a\,\sqrt b\geqslant0$ et $(\sqrt a\,\sqrt b)^2=ab$. Donc $\sqrt{ab}=\sqrt a\,\sqrt b$.`],
        [T`Pour la somme, que donnent les carrés des deux membres ?`, T`$(\sqrt a+\sqrt b)^2=a+b+2\sqrt{ab}\geqslant a+b$.`, T`De plus, $(\sqrt a+\sqrt b)^2=a+b+2\sqrt{ab}\geqslant a+b=(\sqrt{a+b})^2$.`],
        [T`Peut-on revenir des carrés aux nombres ?`, T`Oui, car les deux nombres sont positifs : ils sont rangés dans le même ordre que leurs carrés.`, T`Les deux nombres sont positifs, donc rangés dans le même ordre que leurs carrés : $\sqrt{a+b}\leqslant\sqrt a+\sqrt b$.`]
      ] },
    { type: "methode", titre: "Chasser une racine du dénominateur",
      texte: T`On multiplie le numérateur et le dénominateur par la <strong>quantité conjuguée</strong> : on remplace la somme par une différence, ou l'inverse. L'identité $(u-v)(u+v)=u^2-v^2$ fait le reste.`,
      exemple: T`Écrire $\frac{4}{3-\sqrt5}$ sans racine au dénominateur.`,
      etapes: [
        ["Multiplier", T`$\frac{4}{3-\sqrt5}=\frac{4(3+\sqrt5)}{(3-\sqrt5)(3+\sqrt5)}$.`],
        ["Calculer", T`Le dénominateur vaut $9-5=4$.`],
        ["Contrôler", T`On trouve $3+\sqrt5\approx5{,}24$. De l'autre côté, $\frac{4}{0{,}764}\approx5{,}24$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la valeur absolue", T`$\sqrt{(-3)^2}=3$, et non $-3$. De même, $\sqrt{(1-\sqrt2)^2}=\sqrt2-1$.`],
      ["Simplifier dans une somme", T`Dans $\frac{a+b}{a}$, on ne barre pas les $a$ : $\frac{a+b}{a}=1+\frac ba$.`],
      ["Mal placer un signe", T`$-3^2=-9$ et $(-3)^2=9$. Le carré passe avant le signe.`]
    ] }
  ],
  atoi: T`Montre que $\sqrt{3+2\sqrt2}-\sqrt{3-2\sqrt2}$ est un entier. Commence par chercher $a$ et $b$ entiers tels que $(a+b\sqrt2)^2=3+2\sqrt2$.`
},
/* ================================================================== 0.2 */
{
  id: "ete-algebre", num: "0.2", titre: "Développer, factoriser, transformer", court: "Développer, factoriser", duree: 30,
  accroche: T`Une même expression a plusieurs visages. Le bon calculateur ne va pas plus vite que les autres : il choisit la forme qui répond à la question.`,
  avant: [["Identités remarquables", "identites"], ["Factoriser", "factoriser-ir"], ["Forme canonique", "forme-canonique"]],
  vignette: "identitefig",
  blocs: [
    { type: "def", titre: "Trois identités, trois découpages", figure: "identitefig",
      texte: T`Pour tous réels $a$ et $b$ :`,
      formule: [T`(a+b)^2=a^2+2ab+b^2`, T`(a-b)^2=a^2-2ab+b^2`, T`(a-b)(a+b)=a^2-b^2`],
      suite: T`Elles se lisent dans les deux sens. De droite à gauche, elles factorisent.` },
    { type: "prop", titre: "Quelle forme pour quelle question ?", items: [
      T`<strong>Résoudre</strong> $f(x)=0$ ou étudier un signe : forme factorisée.`,
      T`<strong>Trouver un minimum</strong> ou un maximum : forme canonique $a(x-\alpha)^2+\beta$.`,
      T`<strong>Dériver, additionner, comparer des coefficients</strong> : forme développée.`,
      T`<strong>Chercher une limite ou une primitive</strong> d'un quotient : on le sépare en morceaux simples.`
    ] },
    { type: "thm", titre: "Différence de deux cubes", colle: T`la factorisation de $a^3-b^3$ et de $a^3+b^3$`,
      enonce: T`Pour tous réels $a$ et $b$, $a^3-b^3=(a-b)(a^2+ab+b^2)$ et $a^3+b^3=(a+b)(a^2-ab+b^2)$.`,
      demo: [
        [T`Développe $(a-b)(a^2+ab+b^2)$. Quels termes disparaissent ?`, T`$a^3+a^2b+ab^2-a^2b-ab^2-b^3=a^3-b^3$ : les quatre termes du milieu se compensent.`, T`On développe : $(a-b)(a^2+ab+b^2)=a^3+a^2b+ab^2-a^2b-ab^2-b^3=a^3-b^3$.`],
        [T`Comment passer à $a^3+b^3$ sans nouveau calcul ?`, T`On remplace $b$ par $-b$, car $(-b)^3=-b^3$.`, T`L'égalité est vraie pour tous réels $a$ et $b$. On y remplace $b$ par $-b$ : comme $(-b)^3=-b^3$ et $(-b)^2=b^2$, on obtient $a^3+b^3=(a+b)(a^2-ab+b^2)$.`]
      ] },
    { type: "methode", titre: "Factoriser grâce à une racine évidente",
      texte: T`On teste $0$, $1$, $-1$, $2$, $-2$. Si $P(\alpha)=0$, on peut mettre $x-\alpha$ en facteur. On cherche l'autre facteur avec des coefficients inconnus.`,
      exemple: T`Factoriser $P(x)=x^3-2x^2-5x+6$.`,
      etapes: [
        ["Tester", T`$P(1)=1-2-5+6=0$ : on met $x-1$ en facteur.`],
        ["Identifier", T`$P(x)=(x-1)(x^2+bx-6)$. Le coefficient de $x^2$ donne $b-1=-2$, donc $b=-1$.`],
        ["Terminer", T`$x^2-x-6=(x-3)(x+2)$. Donc $P(x)=(x-1)(x-3)(x+2)$.`],
        ["Contrôler", T`Pour $x=0$ : $(-1)(-3)(2)=6$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier le double produit", T`$(a+b)^2$ n'est pas $a^2+b^2$. Teste avec $a=b=1$.`],
      ["Développer par réflexe", T`Pour résoudre $(x-1)^2=(2x+3)(x-1)$, on ne développe pas : on met $x-1$ en facteur.`],
      ["Croire que tout se factorise", T`$x^2+1$ et $x^2+x+1$ n'ont pas de racine réelle.`]
    ] }
  ],
  atoi: T`Soit $a$, $b$ et $c$ trois réels tels que $a+b+c=0$. Montre que $a^3+b^3+c^3=3abc$. Remplace $c$ par $-(a+b)$.`
},
/* ================================================================== 0.3 */
{
  id: "ete-equations", num: "0.3", titre: "Équations et inéquations", court: "Équations, inéquations", duree: 35,
  accroche: T`Résoudre une équation, c'est trouver <strong>toutes</strong> les solutions, et <strong>seulement</strong> elles. On se trompe donc de deux façons : en perdre une, ou en inventer une.`,
  avant: [["Équation produit nul", "produit-nul"], ["Signe d'un trinôme", "signe-trinome"], ["Discriminant", "discriminant"]],
  vignette: "fantomefig",
  blocs: [
    { type: "def", titre: "Une solution fantôme", figure: "fantomefig",
      texte: T`Quand on élève une équation au carré, on obtient une équation qui peut avoir <strong>plus</strong> de solutions que la première :`,
      formule: T`\sqrt{x+c}=x+1\ \Rightarrow\ x+c=(x+1)^2`,
      suite: T`La flèche ne marche que dans un sens. Les solutions trouvées sont des candidates : on les vérifie une par une dans l'équation de départ.` },
    { type: "prop", titre: "Avant de calculer", items: [
      T`<strong>Où l'équation a-t-elle un sens ?</strong> Un dénominateur n'est pas nul, on ne prend la racine que d'un nombre positif, et le logarithme que d'un nombre strictement positif.`,
      T`<strong>Produit nul.</strong> $AB=0$ si et seulement si $A=0$ ou $B=0$. On met donc tout du même côté, puis on factorise.`,
      T`<strong>Inéquation.</strong> On se ramène à un signe. On ne multiplie jamais par une quantité dont on ne connaît pas le signe.`
    ] },
    { type: "thm", titre: "Comparer des carrés", colle: T`l'équivalence entre $a\leqslant b$ et $a^2\leqslant b^2$ pour des réels positifs`,
      enonce: T`Soit $a$ et $b$ deux réels <strong>positifs</strong>. Alors $a\leqslant b$ si et seulement si $a^2\leqslant b^2$.`,
      note: T`Sans l'hypothèse, c'est faux : $-3\leqslant2$, mais $9>4$.`,
      demo: [
        [T`Quel est le lien entre $b^2-a^2$ et $b-a$ ?`, T`$b^2-a^2=(b-a)(b+a)$, et $a+b\geqslant0$.`, T`On a $b^2-a^2=(b-a)(b+a)$. Si $a+b=0$, alors $a=b=0$, et les deux inégalités sont vraies.`],
        [T`Et si $a+b>0$ ?`, T`$b^2-a^2$ et $b-a$ ont le même signe.`, T`Sinon, $a+b>0$ : $b^2-a^2$ et $b-a$ ont le même signe. Donc $b^2-a^2\geqslant0$ si et seulement si $b-a\geqslant0$. C'est l'équivalence annoncée.`]
      ] },
    { type: "methode", titre: "Résoudre une inéquation avec un quotient",
      texte: T`On passe tout du même côté, on réduit au même dénominateur, puis on dresse un tableau de signes.`,
      exemple: T`Résoudre $\frac{3x-1}{x-1}\leqslant2$.`,
      etapes: [
        ["Domaine", T`$x\neq1$.`],
        ["Un seul membre", T`$\frac{3x-1}{x-1}-2=\frac{3x-1-2(x-1)}{x-1}=\frac{x+1}{x-1}$.`],
        ["Signe", T`$\frac{x+1}{x-1}\leqslant0$ quand $x+1$ et $x-1$ sont de signes contraires, ou quand $x=-1$.`],
        ["Conclure", T`L'ensemble des solutions est $[-1\,;\,1[$.`]
      ] },
    { type: "pieges", items: [
      ["Diviser par zéro sans le voir", T`De $x^2=3x$, on ne déduit pas $x=3$ : on a perdu $x=0$. On écrit $x(x-3)=0$.`],
      ["Multiplier une inégalité par une inconnue", T`$\frac1x<1$ n'équivaut pas à $1<x$ : tous les $x<0$ conviennent.`],
      ["Oublier le domaine", T`$\ln(x)+\ln(x-1)=\ln2$ mène à $x=2$ ou $x=-1$. Seul $2$ convient.`]
    ] }
  ],
  atoi: T`Résous $|x^2-4|=3x$. Commence par dire quel est le signe de $x$ si $x$ est solution.`
},
/* ================================================================== 0.4 */
{
  id: "ete-exp-ln", num: "0.4", titre: "Exponentielle et logarithme", court: "Exponentielle, ln", duree: 35,
  accroche: T`L'une transforme les sommes en produits, l'autre fait le chemin inverse. Ces deux fonctions seront partout en prépa, en maths, en physique et en chimie.`,
  avant: [["Exponentielle", "exponentielle"], ["Logarithme", "logarithme"], ["Limites de fonctions", "limites-fonctions"]],
  vignette: "coursefig",
  blocs: [
    { type: "prop", titre: "Les règles, en deux colonnes", items: [
      T`<strong>Exponentielle.</strong> Pour tous réels $a$ et $b$ : $e^{a+b}=e^ae^b$, $\ e^{-a}=\frac{1}{e^a}$ et $(e^a)^b=e^{ab}$.`,
      T`<strong>Logarithme.</strong> Pour $a>0$ et $b>0$ : $\ln(ab)=\ln a+\ln b$, $\ \ln\frac ab=\ln a-\ln b$ et $\ln(a^n)=n\ln a$ pour $n\in\mathbb{Z}$.`,
      T`<strong>De l'une à l'autre.</strong> Pour $y>0$, $e^x=y$ si et seulement si $x=\ln y$. En particulier, $e^{\ln y}=y$, et $\ln(e^x)=x$ pour tout réel $x$.`
    ] },
    { type: "thm", titre: "Logarithme d'un produit", colle: T`l'égalité $\ln(ab)=\ln a+\ln b$, à partir de l'exponentielle`,
      enonce: T`Pour tous réels $a>0$ et $b>0$, $\ln(ab)=\ln a+\ln b$.`,
      demo: [
        [T`Que vaut $e^{\ln a+\ln b}$ ?`, T`$e^{\ln a}\times e^{\ln b}=ab$.`, T`On a $e^{\ln a+\ln b}=e^{\ln a}\times e^{\ln b}=ab$.`],
        [T`Et $e^{\ln(ab)}$ ? Pourquoi peut-on conclure ?`, T`C'est aussi $ab$. L'exponentielle est strictement croissante : elle ne prend pas deux fois la même valeur.`, T`On a aussi $e^{\ln(ab)}=ab$. L'exponentielle est strictement croissante, donc elle ne prend pas deux fois la même valeur : $\ln(ab)=\ln a+\ln b$.`]
      ] },
    { type: "def", titre: "Croissances comparées", figure: "coursefig",
      texte: T`Quand $x$ tend vers $+\infty$, l'exponentielle finit par dépasser toutes les puissances de $x$, et $x$ dépasse le logarithme. Pour tout entier $n\geqslant1$ :`,
      formule: [T`\lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty`, T`\lim_{x\to+\infty}\frac{\ln x}{x}=0`],
      suite: T`Près de $0$, $x\ln x$ tend vers $0$ quand $x\to0^+$. Pour comparer $e^x$ et $x^n$, la figure compare leurs logarithmes, $x$ et $n\ln x$.` },
    { type: "methode", titre: T`Poser $X=e^x$`,
      texte: T`Quand une équation contient $e^x$ et $e^{2x}$, on pose $X=e^x$. On résout l'équation en $X$, puis on revient à $x$, en se souvenant que $X>0$.`,
      exemple: T`Résoudre $e^{2x}-e^x-6=0$.`,
      etapes: [
        ["Poser", T`$X=e^x$. Comme $e^{2x}=X^2$, l'équation devient $X^2-X-6=0$.`],
        ["Résoudre", T`$(X-3)(X+2)=0$ : $X=3$ ou $X=-2$.`],
        ["Revenir", T`$e^x=3$ donne $x=\ln3$. $e^x=-2$ est impossible.`]
      ] },
    { type: "pieges", items: [
      ["Inventer une règle", T`$\ln(a+b)$ ne se simplifie pas, et $\ln a\times\ln b$ n'est pas $\ln(a+b)$.`],
      ["Confondre deux puissances", T`$(e^x)^2=e^{2x}$, alors que $e^{x^2}$ est l'exponentielle de $x^2$.`],
      ["Oublier que ln peut être négatif", T`Si $0<x<1$, $\ln x<0$. Diviser une inégalité par $\ln(0{,}9)$ change donc son sens.`]
    ] }
  ],
  atoi: T`Étudie $x\mapsto e^x-1-x-\frac{x^2}{2}$ sur $[0\,;\,+\infty[$. Déduis-en que $\frac{e^x}{x}$ tend vers $+\infty$ quand $x$ tend vers $+\infty$.`
},
/* ================================================================== 0.5 */
{
  id: "ete-derivation", num: "0.5", titre: "Dériver, étudier une fonction", court: "Dériver, étudier", duree: 35,
  accroche: T`Une dérivée ne sert presque jamais pour elle-même. Elle sert à prouver une inégalité, à trouver un maximum, à compter des solutions.`,
  avant: [["Calculer une dérivée", "derivees"], ["Dériver une fonction composée", "derivee-composee"], ["Variations", "variations-derivee"]],
  vignette: "pentefig",
  blocs: [
    { type: "prop", titre: "Les formules à connaître sans hésiter", items: [
      T`$(uv)'=u'v+uv'$ $\ $ et $\ $ $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$ si $v$ ne s'annule pas.`,
      T`$(u^n)'=nu'u^{n-1}$, $\ (e^u)'=u'e^u$, $\ (\ln u)'=\frac{u'}{u}$ si $u>0$, $\ (\sqrt u)'=\frac{u'}{2\sqrt u}$ si $u>0$.`,
      T`$\cos'=-\sin$ et $\sin'=\cos$. Avec un facteur : $x\mapsto\cos(ax+b)$ a pour dérivée $x\mapsto-a\sin(ax+b)$.`
    ] },
    { type: "def", titre: "La pente donne les variations", figure: "pentefig",
      texte: T`Soit $f$ dérivable sur un <strong>intervalle</strong> $I$. Le nombre $f'(a)$ est la pente de la tangente au point d'abscisse $a$, d'équation`,
      formule: T`y=f'(a)(x-a)+f(a)`,
      suite: T`Si $f'\geqslant0$ sur $I$, $f$ est croissante sur $I$. Si $f'\leqslant0$ sur $I$, elle est décroissante. Un maximum ou un minimum se cherche là où $f'$ s'annule <strong>en changeant de signe</strong>.` },
    { type: "thm", titre: "Dérivée d'un produit", colle: "la formule de la dérivée d'un produit",
      enonce: T`Soit $u$ et $v$ deux fonctions dérivables en $a$. Alors $uv$ est dérivable en $a$, et $(uv)'(a)=u'(a)v(a)+u(a)v'(a)$.`,
      note: T`On utilise une propriété admise au lycée : une fonction dérivable en $a$ est continue en $a$.`,
      demo: [
        [T`Quel quotient faut-il étudier ?`, T`Le taux d'accroissement $\frac{u(a+h)v(a+h)-u(a)v(a)}{h}$, pour $h\neq0$.`, T`Pour $h\neq0$, on étudie le taux d'accroissement $\frac{u(a+h)v(a+h)-u(a)v(a)}{h}$.`],
        [T`Quel terme ajouter et retrancher au numérateur pour séparer $u$ et $v$ ?`, T`$u(a)v(a+h)$. Le taux devient $\frac{u(a+h)-u(a)}{h}\,v(a+h)+u(a)\,\frac{v(a+h)-v(a)}{h}$.`, T`On ajoute et on retranche $u(a)v(a+h)$ au numérateur. Le taux est égal à $\frac{u(a+h)-u(a)}{h}\,v(a+h)+u(a)\,\frac{v(a+h)-v(a)}{h}$.`],
        [T`Que devient chaque morceau quand $h\to0$ ?`, T`$v(a+h)\to v(a)$, car $v$ est continue en $a$. La limite est $u'(a)v(a)+u(a)v'(a)$.`, T`Quand $h\to0$, $v(a+h)\to v(a)$, car $v$ est continue en $a$. Le taux tend donc vers $u'(a)v(a)+u(a)v'(a)$.`]
      ] },
    { type: "methode", titre: "Démontrer une inégalité par une étude",
      texte: T`Pour montrer que $f(x)\leqslant g(x)$ sur un intervalle, on étudie la différence $d=g-f$. On cherche son minimum, puis on montre qu'il est positif.`,
      exemple: T`Montrer que $\ln x\leqslant x-1$ pour tout $x>0$.`,
      etapes: [
        ["Poser", T`$d(x)=x-1-\ln x$ sur $]0\,;\,+\infty[$.`],
        ["Dériver", T`$d'(x)=1-\frac1x=\frac{x-1}{x}$, du signe de $x-1$.`],
        ["Conclure", T`$d$ décroît sur $]0\,;\,1]$ et croît sur $[1\,;\,+\infty[$. Son minimum est $d(1)=0$, donc $d(x)\geqslant0$ pour tout $x>0$.`]
      ] },
    { type: "pieges", items: [
      [T`Dériver $\ln(3x)$ en $\frac{1}{3x}$`, T`Il manque $u'$ : $\frac{3}{3x}=\frac1x$.`],
      ["Conclure sans intervalle", T`$x\mapsto\frac1x$ a une dérivée négative, mais elle n'est pas décroissante sur l'ensemble de tous les réels non nuls : $\frac{1}{-1}<\frac11$.`],
      ["Croire que dérivée nulle veut dire extremum", T`$x\mapsto x^3$ a une dérivée nulle en $0$, et pourtant elle est strictement croissante.`]
    ] }
  ],
  atoi: T`Soit $a>0$. Montre que, pour tout réel $x$, $e^x\geqslant ax-a\ln a+a$. Pour quelle valeur de $x$ y a-t-il égalité ? Que représente la droite ?`
},
/* ================================================================== 0.6 */
{
  id: "ete-integration", num: "0.6", titre: "Primitives et intégrales", court: "Primitives, intégrales", duree: 35,
  accroche: T`Dériver suit des règles. Trouver une primitive demande de <strong>reconnaître</strong> : quelle expression ai-je déjà vue sortir d'une dérivée ?`,
  avant: [["Primitives", "primitives"], ["Intégrales", "integrales"], ["Équations différentielles", "equations-diff"]],
  vignette: "partiesfig",
  blocs: [
    { type: "prop", titre: "Reconnaître une forme", items: [
      T`$u'u^n$ a pour primitive $\frac{u^{n+1}}{n+1}$, pour $n\in\mathbb{N}$.`,
      T`$u'e^u$ a pour primitive $e^u$. Si $u>0$, $\frac{u'}{u}$ a pour primitive $\ln u$, et $\frac{u'}{\sqrt u}$ a pour primitive $2\sqrt u$.`,
      T`Il manque souvent un facteur : $xe^{x^2}=\frac12\times2x\,e^{x^2}$ a pour primitive $\frac12e^{x^2}$.`
    ] },
    { type: "thm", titre: "Une aire dont la dérivée est la fonction", colle: T`la dérivée de $x\mapsto\int_a^xf(t)\,\mathrm{d}t$ quand $f$ est continue, positive et croissante`,
      enonce: T`Soit $f$ une fonction continue, positive et croissante sur $[a\,;\,b]$. Pour $x\in[a\,;\,b]$, on note $F(x)$ l'aire sous la courbe de $f$ entre $a$ et $x$. Alors $F$ est dérivable sur $[a\,;\,b]$, et $F'=f$.`,
      note: T`Le résultat est vrai pour toute fonction continue. Le chapitre 14 le démontre.`,
      demo: [
        [T`Pour $h>0$, que représente $F(x+h)-F(x)$ ?`, T`L'aire sous la courbe entre $x$ et $x+h$.`, T`Soit $x\in[a\,;\,b[$ et $h>0$ tel que $x+h\leqslant b$. $F(x+h)-F(x)$ est l'aire sous la courbe entre $x$ et $x+h$.`],
        [T`Entre quels rectangles cette bande est-elle coincée ?`, T`Comme $f$ est croissante, la bande contient un rectangle de hauteur $f(x)$ et tient dans un rectangle de hauteur $f(x+h)$ : $hf(x)\leqslant F(x+h)-F(x)\leqslant hf(x+h)$.`, T`Comme $f$ est croissante, cette bande contient le rectangle de base $h$ et de hauteur $f(x)$, et tient dans celui de hauteur $f(x+h)$ : $hf(x)\leqslant F(x+h)-F(x)\leqslant hf(x+h)$.`],
        [T`On divise par $h$. Que se passe-t-il quand $h\to0$ ?`, T`Par continuité, $f(x+h)\to f(x)$ : le taux d'accroissement est coincé et tend vers $f(x)$. Pour $h<0$, le raisonnement est le même.`, T`On divise par $h>0$ : $f(x)\leqslant\frac{F(x+h)-F(x)}{h}\leqslant f(x+h)$. Par continuité, $f(x+h)\to f(x)$ quand $h\to0$ : le taux d'accroissement tend vers $f(x)$. Pour $h<0$, les inégalités changent de sens et la conclusion est la même. Donc $F'(x)=f(x)$.`]
      ] },
    { type: "def", titre: "Intégration par parties", figure: "partiesfig",
      texte: T`Soit $u$ et $v$ deux fonctions dérivables sur $[a\,;\,b]$, dont les dérivées sont continues. Alors :`,
      formule: T`\int_a^bu(t)v'(t)\,\mathrm{d}t=\big[u(t)v(t)\big]_a^b-\int_a^bu'(t)v(t)\,\mathrm{d}t`,
      suite: T`C'est la dérivée d'un produit, lue à l'envers. On dérive ce qui se simplifie, on intègre le reste.` },
    { type: "methode", titre: "Choisir ce que l'on dérive",
      texte: T`Un polynôme se simplifie quand on le dérive, un logarithme aussi. Une exponentielle, un cosinus ou un sinus se laissent intégrer sans se compliquer.`,
      exemple: T`Calculer $I=\int_0^1xe^{2x}\,\mathrm{d}x$.`,
      etapes: [
        ["Choisir", T`$u(x)=x$ et $v'(x)=e^{2x}$, donc $u'(x)=1$ et $v(x)=\frac12e^{2x}$.`],
        ["Appliquer", T`$I=\left[\frac x2e^{2x}\right]_0^1-\frac12\int_0^1e^{2x}\,\mathrm{d}x$.`],
        ["Terminer", T`$I=\frac{e^2}{2}-\frac14(e^2-1)=\frac{e^2+1}{4}$.`],
        ["Contrôler", T`$I\approx2{,}1$ : c'est positif, et plus petit que $\int_0^1e^{2x}\,\mathrm{d}x\approx3{,}2$.`]
      ] },
    { type: "pieges", items: [
      ["Multiplier des primitives", T`Une primitive de $uv$ n'est pas le produit des primitives. Dérive ta réponse pour la contrôler.`],
      ["Compter une aire en négatif", T`Si $f$ est négative, $\int_a^bf(t)\,\mathrm{d}t$ est l'opposé de l'aire.`],
      ["Oublier la constante", T`Une fonction a une infinité de primitives sur un intervalle. Une condition, comme $F(0)=1$, en choisit une seule.`]
    ] }
  ],
  atoi: T`Calcule $\int_1^e\ln x\,\mathrm{d}x$, puis $\int_1^e(\ln x)^2\,\mathrm{d}x$. Pour la première, écris $\ln x=1\times\ln x$.`
},
/* ================================================================== 0.7 */
{
  id: "ete-trigo", num: "0.7", titre: "Trigonométrie", court: "Trigonométrie", duree: 30,
  accroche: T`Presque toute la trigonométrie tient dans un dessin : un cercle, un point, et ses symétriques. Qui sait dessiner le cercle n'a presque rien à apprendre.`,
  avant: [["Trigonométrie", "trigonometrie"], ["Fonctions trigonométriques", "trigo-fonctions"]],
  vignette: "associesfig",
  blocs: [
    { type: "def", titre: "Le cercle et ses symétries", figure: "associesfig",
      texte: T`Le point $M$ du cercle trigonométrique associé au réel $x$ a pour coordonnées`,
      formule: T`(\cos x\,,\,\sin x)`,
      suite: T`Les fonctions cosinus et sinus ont pour période $2\pi$. Cosinus est paire, sinus est impaire. Les autres formules se lisent sur le dessin.` },
    { type: "thm", titre: "Valeurs exactes", colle: T`les valeurs exactes du cosinus et du sinus de $\frac\pi4$, $\frac\pi3$ et $\frac\pi6$`,
      enonce: T`$\cos\frac\pi4=\sin\frac\pi4=\frac{\sqrt2}{2}$, $\ \cos\frac\pi3=\sin\frac\pi6=\frac12$ et $\ \sin\frac\pi3=\cos\frac\pi6=\frac{\sqrt3}{2}$.`,
      demo: [
        [T`Pour $\frac\pi4$ : que sait-on du cosinus et du sinus ?`, T`Ils sont égaux et positifs, et $\cos^2+\sin^2=1$. Donc $2\cos^2\frac\pi4=1$.`, T`Le point associé à $\frac\pi4$ est sur la droite $y=x$ : son cosinus et son sinus sont égaux, et positifs. Comme $\cos^2\frac\pi4+\sin^2\frac\pi4=1$, on a $2\cos^2\frac\pi4=1$, donc $\cos\frac\pi4=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$.`],
        [T`Pour $\frac\pi3$ : quel triangle forment $O$, le point $I(1,0)$ et le point $M$ ?`, T`$OI=OM=1$ et l'angle en $O$ vaut $\frac\pi3$ : le triangle est équilatéral. $M$ se projette au milieu de $[OI]$, donc $\cos\frac\pi3=\frac12$.`, T`Soit $I(1,0)$ et $M$ le point associé à $\frac\pi3$. $OI=OM=1$ et l'angle en $O$ vaut $\frac\pi3$ : le triangle $OIM$ est équilatéral. La hauteur issue de $M$ tombe au milieu de $[OI]$, donc $\cos\frac\pi3=\frac12$.`],
        [T`Comment obtenir le sinus, puis $\frac\pi6$ ?`, T`$\sin^2\frac\pi3=1-\frac14=\frac34$, et $\sin\frac\pi3>0$. Pour $\frac\pi6=\frac\pi2-\frac\pi3$, on échange le cosinus et le sinus.`, T`Alors $\sin^2\frac\pi3=1-\frac14=\frac34$. Comme $\sin\frac\pi3>0$, $\sin\frac\pi3=\frac{\sqrt3}{2}$. Enfin, $\frac\pi6=\frac\pi2-\frac\pi3$ : par symétrie par rapport à la droite $y=x$, on échange le cosinus et le sinus.`]
      ] },
    { type: "prop", titre: "Dériver, chercher une limite", items: [
      T`$\sin'=\cos$ et $\cos'=-\sin$. Les courbes ondulent entre $-1$ et $1$ : ces fonctions n'ont pas de limite en $+\infty$.`,
      T`$\frac{\sin x}{x}$ tend vers $1$ quand $x\to0$ : c'est le taux d'accroissement de sinus en $0$, et $\sin'(0)=\cos0=1$.`,
      T`Pour une limite en $+\infty$, on encadre : $-1\leqslant\sin x\leqslant1$ donne $\frac{\sin x}{x}\to0$.`
    ] },
    { type: "methode", titre: "Résoudre une équation sur le cercle",
      texte: T`On trace la droite qui correspond à la valeur demandée. Elle coupe en général le cercle en deux points : un pour chaque famille de solutions.`,
      exemple: T`Résoudre $\sin x=\frac12$ dans $[0\,;\,2\pi[$.`,
      etapes: [
        ["Tracer", T`La droite horizontale $y=\frac12$ coupe le cercle en deux points, symétriques par rapport à l'axe des ordonnées.`],
        ["Reconnaître", T`$\sin\frac\pi6=\frac12$, et $\sin\left(\pi-\frac\pi6\right)=\frac12$.`],
        ["Conclure", T`Les solutions sont $\frac\pi6$ et $\frac{5\pi}{6}$.`]
      ] },
    { type: "pieges", items: [
      ["Ne donner qu'une solution", T`La calculatrice n'en affiche qu'une. Le cercle montre l'autre.`],
      ["Rester en degrés", T`$(\sin x)'=\cos x$ n'est vrai qu'en radians. Vérifie le réglage de ta calculatrice.`],
      ["Traiter le cosinus comme un facteur", T`$\cos(2x)$ n'est pas $2\cos x$. Teste avec $x=0$.`]
    ] }
  ],
  atoi: T`Combien l'équation $\sin x=\frac{x}{10}$ a-t-elle de solutions ? Dessine les deux courbes. Explique pourquoi il n'y en a aucune hors de $[-10\,;\,10]$, et pourquoi leur nombre est impair.`
},
/* ================================================================== 0.8 */
{
  id: "ete-logique", num: "0.8", titre: "Lire et écrire une phrase mathématique", court: "Lire et écrire", duree: 35,
  accroche: T`C'est la vraie nouveauté de la prépa. Le cours s'écrit avec quelques symboles, et l'ordre des mots y change le sens. Autant les apprendre tranquillement.`,
  avant: [["Intervalles", "intervalles"], ["Inéquations", "inequations"]],
  vignette: "sensfig",
  blocs: [
    { type: "def", titre: "Deux symboles",
      texte: T`$\forall$ se lit « pour tout », et $\exists$ se lit « il existe » (au moins un). Le symbole $\in$ se lit « appartient à ». Par exemple :`,
      formule: [T`\forall x\in\mathbb{R},\ x^2\geqslant0`, T`\exists x\in\mathbb{R},\ x^2=2`],
      suite: T`La première phrase : « pour tout réel $x$, $x^2$ est positif ou nul ». La seconde : « il existe un réel $x$ tel que $x^2=2$ ». Une phrase mathématique est vraie ou fausse.` },
    { type: "def", titre: "Si… alors…", figure: "sensfig",
      texte: T`$P\Rightarrow Q$ se lit « si $P$, alors $Q$ ». Pour des conditions sur un réel $x$, elle est vraie pour tout $x$ quand tous les $x$ qui vérifient $P$ vérifient aussi $Q$. Quand les deux sens sont vrais, on écrit :`,
      formule: T`P\Leftrightarrow Q`,
      suite: T`On lit « $P$ si et seulement si $Q$ ». Un seul $x$ qui vérifie $P$ sans vérifier $Q$ suffit à prouver que « $P\Rightarrow Q$ pour tout $x$ » est fausse : c'est un <strong>contre-exemple</strong>.` },
    { type: "thm", titre: "Une contraposée", colle: T`si $n^2$ est un multiple de $3$, alors $n$ est un multiple de $3$`,
      enonce: T`Soit $n$ un entier naturel. Si $n^2$ est un multiple de $3$, alors $n$ est un multiple de $3$.`,
      note: T`« Si $P$, alors $Q$ » dit la même chose que « si $Q$ est fausse, alors $P$ est fausse ». Cette seconde phrase est la <strong>contraposée</strong>.`,
      demo: [
        [T`Partir de $n^2$ est difficile. Quelle est la contraposée ?`, T`Si $n$ n'est pas un multiple de $3$, alors $n^2$ n'est pas un multiple de $3$.`, T`On démontre la contraposée : si $n$ n'est pas un multiple de $3$, alors $n^2$ n'est pas un multiple de $3$.`],
        [T`Quelles sont les deux écritures possibles de $n$ ?`, T`$n=3k+1$ ou $n=3k+2$, avec $k\in\mathbb{N}$.`, T`Soit $n$ un entier qui n'est pas un multiple de $3$. Il existe $k\in\mathbb{N}$ tel que $n=3k+1$ ou $n=3k+2$.`],
        [T`Que vaut $n^2$ dans chaque cas ?`, T`$3(3k^2+2k)+1$ ou $3(3k^2+4k+1)+1$. Il reste toujours $1$.`, T`Dans le premier cas, $n^2=3(3k^2+2k)+1$. Dans le second, $n^2=3(3k^2+4k+1)+1$. Dans les deux cas, $n^2$ n'est pas un multiple de $3$. La contraposée est vraie, donc l'énoncé aussi.`]
      ] },
    { type: "prop", titre: "Vocabulaire des ensembles", items: [
      T`$x\in A$ : $x$ est un élément de $A$. $\ A\subset B$ : tout élément de $A$ est un élément de $B$.`,
      T`$\{x\in\mathbb{R}\ \text{tels que}\ x^2<4\}$ est l'ensemble des réels dont le carré est strictement inférieur à $4$ : c'est $]-2\,;\,2[$.`,
      T`$A\cap B$ : les éléments qui sont dans $A$ <strong>et</strong> dans $B$. $\ A\cup B$ : ceux qui sont dans $A$ <strong>ou</strong> dans $B$, ou dans les deux.`,
      T`Une lettre qui suit $\forall$, $\exists$, $\sum$ ou $\int$ est <strong>muette</strong> : on peut la remplacer par une autre, et le résultat n'en dépend pas.`
    ] },
    { type: "methode", titre: "Lire une phrase avec deux quantificateurs",
      texte: T`On lit de gauche à droite, comme un jeu à deux joueurs. Un adversaire choisit les objets « pour tout ». Tu choisis les objets « il existe », en connaissant les choix déjà faits.`,
      exemple: T`Comparer $\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x<y$ et $\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ x<y$.`,
      etapes: [
        ["Première phrase", T`L'adversaire donne $x$. Tu réponds $y=x+1$ : la phrase est vraie.`],
        ["Seconde phrase", T`Tu dois annoncer $y$ d'abord. L'adversaire répond $x=y$ : la phrase est fausse.`],
        ["Retenir", T`Les mêmes mots, dans un autre ordre : le sens change.`]
      ] },
    { type: "pieges", items: [
      ["Employer une flèche à la place de « donc »", T`« $P\Rightarrow Q$ » ne dit pas que $P$ est vraie. Dans une rédaction, on écrit « donc ».`],
      ["Prouver avec un exemple", T`Un exemple prouve « il existe ». Il ne prouve jamais « pour tout ».`],
      ["Confondre une phrase et sa réciproque", T`« Si je suis à Bordeaux, alors je suis en France » est vraie. La réciproque ne l'est pas.`]
    ] }
  ],
  atoi: T`Vraie ou fausse ? $\ \forall x\in\mathbb{R},\ \exists n\in\mathbb{N},\ x\leqslant n$. Et si l'on échange : $\ \exists n\in\mathbb{N},\ \forall x\in\mathbb{R},\ x\leqslant n$ ? Justifie chaque réponse en deux phrases.`
},
/* ================================================================== 0.9 */
{
  id: "ete-redaction", num: "0.9", titre: "Rédiger une démonstration", court: "Rédiger", duree: 35,
  accroche: T`Une démonstration est une lettre à quelqu'un qui doute. Chaque phrase dit ce que l'on sait, et pourquoi on le sait.`,
  avant: [["Démontrer par récurrence", "recurrence"], ["Multiples et diviseurs", "multiples"]],
  vignette: "dominofig",
  blocs: [
    { type: "prop", titre: "Quatre réflexes", items: [
      T`<strong>Présenter les objets.</strong> Pour démontrer « pour tout $x$ de $A$ », on commence par « Soit $x\in A$ ». Aucune lettre n'apparaît sans avoir été présentée.`,
      T`<strong>Annoncer la méthode</strong> : « par l'absurde », « par récurrence », « on distingue deux cas ».`,
      T`<strong>Justifier</strong> avec « car », « or », « d'après », en citant l'hypothèse ou le théorème utilisé.`,
      T`<strong>Conclure</strong> avec la phrase que l'on voulait démontrer, et pas une autre.`
    ] },
    { type: "def", titre: "Récurrence", figure: "dominofig",
      texte: T`Soit $P(n)$ une propriété définie pour tout entier $n\geqslant n_0$. Pour montrer qu'elle est vraie pour tout $n\geqslant n_0$, on vérifie deux choses :`,
      formule: [T`P(n_0)\ \text{est vraie}`, T`\forall n\geqslant n_0,\ P(n)\Rightarrow P(n+1)`],
      suite: T`Il faut les deux : le premier domino tombe, et chaque domino fait tomber le suivant.` },
    { type: "thm", titre: "Un raisonnement par l'absurde", colle: "l'absence de plus petit réel strictement positif",
      enonce: T`Il n'existe pas de plus petit réel strictement positif.`,
      demo: [
        [T`On veut montrer que quelque chose n'existe pas. Que suppose-t-on ?`, T`Qu'il existe : on le note $m$. On a $m>0$ et, pour tout réel $x>0$, $m\leqslant x$.`, T`Supposons, par l'absurde, qu'il existe un plus petit réel strictement positif, noté $m$. Alors $m>0$ et, pour tout réel $x>0$, $m\leqslant x$.`],
        [T`À quel $x$ appliquer cette phrase pour obtenir une contradiction ?`, T`À $x=\frac m2$, qui est strictement positif : on obtient $m\leqslant\frac m2$.`, T`On l'applique à $x=\frac m2$, qui est strictement positif : $m\leqslant\frac m2$.`],
        [T`Pourquoi est-ce impossible ?`, T`On divise par $m>0$ : $1\leqslant\frac12$. C'est faux, donc $m$ n'existe pas.`, T`On divise par $m>0$ : $1\leqslant\frac12$, ce qui est faux. Il n'existe donc pas de plus petit réel strictement positif.`]
      ] },
    { type: "methode", titre: "Rédiger une récurrence",
      texte: T`Quatre temps, toujours les mêmes. L'hérédité commence par « Soit $n$ un entier tel que $P(n)$ soit vraie », et jamais par « supposons $P(n)$ vraie pour tout $n$ ».`,
      exemple: T`Montrer que $n^3+2n$ est un multiple de $3$ pour tout $n\in\mathbb{N}$.`,
      etapes: [
        ["Propriété", T`On note $P(n)$ : « $n^3+2n$ est un multiple de $3$ ».`],
        ["Initialisation", T`Pour $n=0$, on obtient $0$, qui est un multiple de $3$ : $P(0)$ est vraie.`],
        ["Hérédité", T`Soit $n\in\mathbb{N}$ tel que $P(n)$ soit vraie. On développe : $(n+1)^3+2(n+1)=(n^3+2n)+3(n^2+n+1)$. C'est la somme de deux multiples de $3$ : $P(n+1)$ est vraie.`],
        ["Conclusion", T`Par récurrence, $n^3+2n$ est un multiple de $3$ pour tout $n\in\mathbb{N}$.`]
      ] },
    { type: "pieges", items: [
      ["Partir de la conclusion", T`Écrire l'inégalité à démontrer, puis la transformer jusqu'à une chose vraie, ne prouve rien sans équivalences justifiées. On part de ce que l'on sait.`],
      ["Supposer ce que l'on veut démontrer", T`« Supposons $P(n)$ vraie pour tout $n$ » : il n'y a plus rien à démontrer.`],
      ["Laisser une lettre sans origine", T`« $n=2k$ » n'a pas de sens tant que l'on n'a pas écrit « il existe un entier $k$ tel que ».`]
    ] }
  ],
  atoi: T`Trouve l'erreur. « Montrons que, dans tout groupe de $n$ crayons, tous ont la même couleur. C'est vrai pour $n=1$. Si c'est vrai pour $n$ : dans un groupe de $n+1$ crayons, les $n$ premiers ont la même couleur, les $n$ derniers aussi, donc tous ont la même couleur. »`
}
];
