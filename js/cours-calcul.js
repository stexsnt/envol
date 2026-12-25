"use strict";
/* Chapitre 2 : calcul algébrique et trigonométrie. Huit fiches de cours.
   Programmes de première année publiés au BO spécial n° 1 du 11 février 2021 : la section « Compléments de calcul algébrique
   et de trigonométrie » est commune à MPSI, MP2I, PCSI et PTSI (sommes, inégalités, petits systèmes, trigonométrie).
   Le format des blocs est décrit en tête de js/cours-suites.js. */

const COURS_CALCUL = [
/* ================================================================== 2.1 */
{
  id: "sommes", num: "2.1", titre: "Sommes et produits", court: "Sommes et produits", duree: 40,
  accroche: T`Le symbole $\sum$ n'apporte aucune notion nouvelle : c'est une addition écrite en court. Mais il permet de transformer une somme sans jamais l'écrire en entier, et de voir des termes disparaître.`,
  avant: [["Suites arithmétiques", "suites-arith"], ["Démontrer par récurrence", "recurrence"]],
  vignette: "sommes",
  blocs: [
    { type: "def", titre: "Notations", figure: "telescope",
      texte: T`Soit $a_m,a_{m+1},\ldots,a_n$ des réels, avec $m\leqslant n$.`,
      formule: [T`\sum_{k=m}^{n}a_k=a_m+a_{m+1}+\cdots+a_n`, T`\prod_{k=m}^{n}a_k=a_m\times a_{m+1}\times\cdots\times a_n`],
      suite: T`La lettre $k$ est muette : on peut la remplacer par une autre. Par convention, une somme sans aucun terme vaut $0$, et un produit sans aucun facteur vaut $1$.` },
    { type: "prop", titre: "Transformer sans calculer", items: [
      T`<strong>Linéarité.</strong> $\sum_{k=m}^{n}(\lambda a_k+\mu b_k)=\lambda\sum_{k=m}^{n}a_k+\mu\sum_{k=m}^{n}b_k$.`,
      T`<strong>Produit.</strong> $\prod_{k=1}^{n}(a_kb_k)=\prod_{k=1}^{n}a_k\times\prod_{k=1}^{n}b_k$ et $\prod_{k=1}^{n}(\lambda a_k)=\lambda^n\prod_{k=1}^{n}a_k$.`,
      T`<strong>Décaler.</strong> En posant $j=k+1$ : $\sum_{k=1}^{n}a_{k+1}=\sum_{j=2}^{n+1}a_j$. Les bornes suivent l'indice.`,
      T`<strong>Renverser.</strong> En posant $j=n-k$ : $\sum_{k=0}^{n}a_k=\sum_{j=0}^{n}a_{n-j}$.`
    ] },
    { type: "thm", titre: "Télescopage", colle: "la somme et le produit télescopiques",
      enonce: T`$\sum_{k=m}^{n}(a_{k+1}-a_k)=a_{n+1}-a_m$. Si aucun $a_k$ n'est nul, $\prod_{k=m}^{n}\frac{a_{k+1}}{a_k}=\frac{a_{n+1}}{a_m}$.`,
      demo: [
        [T`Comment séparer les deux parties de la somme ?`, T`Par linéarité : $\sum_{k=m}^{n}a_{k+1}-\sum_{k=m}^{n}a_k$.`, T`Par linéarité, $\sum_{k=m}^{n}(a_{k+1}-a_k)=\sum_{k=m}^{n}a_{k+1}-\sum_{k=m}^{n}a_k$.`],
        [T`Quel changement d'indice rend les deux sommes comparables ?`, T`On pose $j=k+1$ dans la première : $\sum_{j=m+1}^{n+1}a_j-\sum_{k=m}^{n}a_k$. Les termes de rangs $m+1$ à $n$ se simplifient. Il reste $a_{n+1}-a_m$.`, T`On pose $j=k+1$ dans la première somme : on obtient $\sum_{j=m+1}^{n+1}a_j-\sum_{k=m}^{n}a_k$. Les termes de rangs $m+1$ à $n$ se simplifient. Il reste $a_{n+1}-a_m$.`],
        [T`Et pour le produit ?`, T`C'est le même calcul : $\prod_{k=m}^{n}\frac{a_{k+1}}{a_k}$ est le quotient de $\prod_{j=m+1}^{n+1}a_j$ par $\prod_{k=m}^{n}a_k$. Après simplification, il reste $\frac{a_{n+1}}{a_m}$.`]
      ] },
    { type: "thm", titre: "Deux sommes à connaître", colle: "les sommes des premiers entiers et des premiers carrés",
      enonce: T`Pour tout $n\in\mathbb{N}$, $\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$ et $\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}$.`,
      demo: [
        [T`Pour la première : que donne la somme ajoutée à elle-même, renversée ?`, T`Notons $S$ la somme. $2S=\sum_{k=1}^{n}k+\sum_{k=1}^{n}(n+1-k)=\sum_{k=1}^{n}(n+1)=n(n+1)$.`, T`Notons $S=\sum_{k=1}^{n}k$. En renversant la somme, $2S=\sum_{k=1}^{n}k+\sum_{k=1}^{n}(n+1-k)=\sum_{k=1}^{n}(n+1)=n(n+1)$, donc $S=\frac{n(n+1)}{2}$.`],
        [T`Pour les carrés : quelle différence fait apparaître $k^2$ ?`, T`$(k+1)^3-k^3=3k^2+3k+1$. On somme de $1$ à $n$. À gauche, télescopage : $(n+1)^3-1$. À droite : $3C+3S+n$, où $C$ est la somme cherchée.`, T`Notons $C=\sum_{k=1}^{n}k^2$. Comme $(k+1)^3-k^3=3k^2+3k+1$, on somme de $1$ à $n$ : par télescopage, $(n+1)^3-1=3C+3S+n$.`],
        [T`Comment conclure proprement ?`, T`$3C=(n+1)^3-(n+1)-\frac{3n(n+1)}{2}=(n+1)\left((n+1)^2-1-\frac{3n}{2}\right)=\frac{n(n+1)(2n+1)}{2}$, d'où le résultat.`]
      ] },
    { type: "methode", titre: "Faire apparaître un télescopage",
      texte: T`On cherche à écrire le terme général comme une différence de deux termes d'une même suite, puis on décale l'indice de l'une des sommes.`,
      exemple: T`Calculer $S_n=\sum_{k=1}^{n}\frac{2}{k(k+2)}$.`,
      etapes: [
        ["Décomposer", T`$\frac{2}{k(k+2)}=\frac1k-\frac{1}{k+2}$.`],
        ["Décaler", T`$S_n=\sum_{k=1}^{n}\frac1k-\sum_{j=3}^{n+2}\frac1j$, en posant $j=k+2$.`],
        ["Simplifier", T`Les termes de rangs $3$ à $n$ disparaissent. Il reste $S_n=1+\frac12-\frac{1}{n+1}-\frac{1}{n+2}$.`],
        ["Contrôler", T`Pour $n=1$ : $\frac23$ d'un côté, $\frac32-\frac12-\frac13=\frac23$ de l'autre.`]
      ] },
    { type: "pieges", items: [
      ["Mal compter les termes", T`De $m$ à $n$, il y a $n-m+1$ termes. Donc $\sum_{k=0}^{n}1=n+1$, et non $n$.`],
      ["Sortir l'indice de la somme", T`On peut mettre en facteur ce qui ne dépend pas de $k$, jamais $k$ lui-même : $\sum_{k=1}^{n}ka_k$ n'est pas $k\sum_{k=1}^{n}a_k$.`],
      ["Multiplier terme à terme", T`$\sum_{k=1}^{n}a_kb_k$ n'est pas le produit de $\sum_{k=1}^{n}a_k$ par $\sum_{k=1}^{n}b_k$. Essaie avec $n=2$ et des $1$ partout.`]
    ] }
  ],
  atoi: T`Calcule $\sum_{k=1}^{n}k(k+1)$ de deux façons : avec les sommes connues, puis par télescopage à partir de $k(k+1)(k+2)-(k-1)k(k+1)$.`
},
/* ================================================================== 2.2 */
{
  id: "sommes-doubles", num: "2.2", titre: "Sommes doubles et factorisations", court: "Sommes doubles", duree: 40,
  accroche: T`Une somme double, c'est un tableau de nombres à additionner. On peut le parcourir par lignes ou par colonnes : le total est le même, mais l'un des deux calculs est souvent bien plus simple.`,
  avant: [["Suites géométriques", "suites-geo"], ["Factoriser", "factoriser"]],
  vignette: "doubles",
  blocs: [
    { type: "def", titre: "Somme double", figure: "tableau",
      texte: T`Soit des réels $a_{i,j}$, pour $1\leqslant i\leqslant n$ et $1\leqslant j\leqslant p$, rangés dans un tableau. Leur somme se calcule par lignes ou par colonnes :`,
      formule: T`\sum_{i=1}^{n}\left(\sum_{j=1}^{p}a_{i,j}\right)=\sum_{j=1}^{p}\left(\sum_{i=1}^{n}a_{i,j}\right)` },
    { type: "thm", titre: "Somme triangulaire", colle: "l'échange des deux sommes dans une somme triangulaire",
      enonce: T`$\sum_{1\leqslant i\leqslant j\leqslant n}a_{i,j}=\sum_{i=1}^{n}\sum_{j=i}^{n}a_{i,j}=\sum_{j=1}^{n}\sum_{i=1}^{j}a_{i,j}$.`,
      demo: [
        [T`Quels sont les termes de la somme si on fixe la ligne $i$ ?`, T`Ceux pour lesquels $j\geqslant i$ et $j\leqslant n$ : $j$ va de $i$ à $n$. On additionne ensuite les lignes, pour $i$ de $1$ à $n$.`, T`On additionne les $a_{i,j}$ sur les couples tels que $1\leqslant i\leqslant j\leqslant n$. À $i$ fixé entre $1$ et $n$, $j$ va de $i$ à $n$. En additionnant les lignes, on obtient la première écriture.`],
        [T`Et si on fixe la colonne $j$ ?`, T`Ceux pour lesquels $1\leqslant i\leqslant j$ : $i$ va de $1$ à $j$. On additionne ensuite les colonnes. Ce sont les mêmes termes, chacun compté une fois.`, T`À $j$ fixé entre $1$ et $n$, $i$ va de $1$ à $j$. En additionnant les colonnes, on obtient la seconde écriture. Ce sont les mêmes termes, chacun compté une fois.`]
      ] },
    { type: "prop", titre: "Produit de deux sommes", items: [
      T`$\left(\sum_{i=1}^{n}a_i\right)\left(\sum_{j=1}^{p}b_j\right)=\sum_{i=1}^{n}\sum_{j=1}^{p}a_ib_j$. Il faut deux lettres différentes.`,
      T`$\left(\sum_{i=1}^{n}a_i\right)^2=\sum_{i=1}^{n}a_i^2+2\sum_{1\leqslant i<j\leqslant n}a_ia_j$.`
    ] },
    { type: "thm", titre: T`Factoriser $a^n-b^n$`, colle: T`la factorisation de $a^n-b^n$ par $a-b$`,
      enonce: T`Pour tous réels $a$ et $b$ et tout $n\in\mathbb{N}^*$, $a^n-b^n=(a-b)\sum_{k=0}^{n-1}a^{n-1-k}b^k$.`,
      note: T`Pour $n=2$ et $n=3$ : $a^2-b^2=(a-b)(a+b)$ et $a^3-b^3=(a-b)(a^2+ab+b^2)$.`,
      demo: [
        [T`On développe le membre de droite. Que devient le terme de rang $k$ ?`, T`$(a-b)a^{n-1-k}b^k=a^{n-k}b^k-a^{n-1-k}b^{k+1}$.`, T`On développe : pour $k$ entre $0$ et $n-1$, $(a-b)a^{n-1-k}b^k=a^{n-k}b^k-a^{n-1-k}b^{k+1}$.`],
        [T`Que reconnais-tu ?`, T`Avec $u_k=a^{n-k}b^k$, c'est $u_k-u_{k+1}$ : la somme est télescopique. Elle vaut $u_0-u_n=a^n-b^n$.`, T`Posons $u_k=a^{n-k}b^k$. Le terme précédent est $u_k-u_{k+1}$ : la somme est télescopique et vaut $u_0-u_n=a^n-b^n$.`]
      ] },
    { type: "thm", titre: "Somme géométrique", colle: "la somme des termes consécutifs d'une suite géométrique",
      enonce: T`Soit $x$ un réel et $n\in\mathbb{N}$. Si $x\neq1$, $\sum_{k=0}^{n}x^k=\frac{1-x^{n+1}}{1-x}$. Si $x=1$, cette somme vaut $n+1$.`,
      demo: [
        [T`Quelles valeurs de $a$ et $b$ choisir dans la factorisation précédente ?`, T`$a=1$ et $b=x$, au rang $n+1$ : $1-x^{n+1}=(1-x)\sum_{k=0}^{n}x^k$. Si $x\neq1$, on divise par $1-x$.`, T`La factorisation de $a^{n+1}-b^{n+1}$ avec $a=1$ et $b=x$ donne $1-x^{n+1}=(1-x)\sum_{k=0}^{n}x^k$. Si $x\neq1$, on divise par $1-x$, qui n'est pas nul.`],
        [T`Et si $x=1$ ?`, T`Tous les termes valent $1$, et il y en a $n+1$.`, T`Si $x=1$, tous les termes valent $1$, et il y en a $n+1$.`]
      ] },
    { type: "methode", titre: "Échanger pour simplifier",
      texte: T`On regarde quelle somme intérieure est la plus facile. On écrit alors les bornes en partant de la double inégalité.`,
      exemple: T`Calculer $S_n=\sum_{1\leqslant i\leqslant j\leqslant n}\frac{i}{j}$.`,
      etapes: [
        ["Choisir", T`À $j$ fixé, $\frac1j$ se met en facteur et il reste une somme connue : on somme d'abord sur $i$.`],
        ["Somme intérieure", T`$\sum_{i=1}^{j}\frac{i}{j}=\frac1j\times\frac{j(j+1)}{2}=\frac{j+1}{2}$.`],
        ["Somme extérieure", T`$S_n=\sum_{j=1}^{n}\frac{j+1}{2}=\frac12\left(\frac{n(n+1)}{2}+n\right)=\frac{n(n+3)}{4}$.`],
        ["Contrôler", T`Pour $n=2$ : $1+\frac12+1=\frac52$, et $\frac{2\times5}{4}=\frac52$.`]
      ] },
    { type: "pieges", items: [
      ["Des bornes impossibles", T`Dans $\sum_{i=1}^{n}\sum_{j=i}^{n}$, la somme extérieure porte sur $i$ : ses bornes ne peuvent pas contenir $j$.`],
      ["Oublier un cas", T`Avant d'écrire $\frac{1-x^{n+1}}{1-x}$, dis que $x\neq1$, et traite le cas $x=1$ à part.`],
      ["Garder la même lettre", T`Pour multiplier deux sommes, change une des deux lettres. Sinon tu ne gardes que la diagonale du tableau.`]
    ] }
  ],
  atoi: T`Calcule $\sum_{i=1}^{n}\sum_{j=1}^{n}\min(i,j)$. Tu peux commencer par remplir le tableau pour $n=4$.`
},
/* ================================================================== 2.3 */
{
  id: "binome", num: "2.3", titre: "Coefficients binomiaux et formule du binôme", court: "Formule du binôme", duree: 40,
  accroche: T`Tu connais $(a+b)^2$ par cœur. Pour $(a+b)^{10}$, il suffit de savoir combien de fois chaque produit apparaît : c'est exactement ce que compte un coefficient binomial.`,
  avant: [["Dénombrement", "denombrement"], ["Identités remarquables", "identites"]],
  vignette: "binome",
  blocs: [
    { type: "def", titre: "Factorielle, coefficient binomial", figure: "pascal",
      texte: T`Pour $n\in\mathbb{N}$, $n!=\prod_{k=1}^{n}k$, et $0!=1$. Pour $0\leqslant k\leqslant n$ :`,
      formule: T`\binom{n}{k}=\frac{n!}{k!(n-k)!}`,
      suite: T`Par convention, $\binom{n}{k}=0$ si $k<0$ ou $k>n$. C'est le nombre de parties à $k$ éléments d'un ensemble à $n$ éléments.` },
    { type: "prop", titre: "À connaître", items: [
      T`$\binom{n}{0}=1$, $\binom{n}{1}=n$ et $\binom{n}{2}=\frac{n(n-1)}{2}$.`,
      T`<strong>Symétrie.</strong> $\binom{n}{n-k}=\binom{n}{k}$.`,
      T`<strong>Formule du chef.</strong> Pour $n\geqslant1$ et $k\geqslant1$, $k\binom{n}{k}=n\binom{n-1}{k-1}$. On choisit un groupe de $k$ personnes, puis son chef ; ou le chef d'abord, puis les autres.`
    ] },
    { type: "thm", titre: "Formule de Pascal", colle: "la formule de Pascal",
      enonce: T`Pour tous entiers naturels $n$ et $k$, $\binom{n}{k}+\binom{n}{k+1}=\binom{n+1}{k+1}$.`,
      demo: [
        [T`Quels cas sont immédiats ?`, T`Si $k>n$, tout est nul. Si $k=n$, l'égalité s'écrit $1+0=1$. On suppose maintenant $0\leqslant k\leqslant n-1$.`],
        [T`Comment réduire au même dénominateur ?`, T`$\binom{n}{k}=\frac{(k+1)n!}{(k+1)!(n-k)!}$ et $\binom{n}{k+1}=\frac{(n-k)n!}{(k+1)!(n-k)!}$.`, T`On réduit au même dénominateur : $\binom{n}{k}=\frac{(k+1)n!}{(k+1)!(n-k)!}$ et $\binom{n}{k+1}=\frac{(n-k)n!}{(k+1)!(n-k)!}$.`],
        [T`Que vaut la somme des numérateurs ?`, T`$(k+1+n-k)n!=(n+1)n!=(n+1)!$. La somme est donc $\frac{(n+1)!}{(k+1)!(n-k)!}=\binom{n+1}{k+1}$.`, T`La somme des numérateurs est $(k+1+n-k)n!=(n+1)!$. La somme vaut donc $\frac{(n+1)!}{(k+1)!(n-k)!}=\binom{n+1}{k+1}$.`]
      ] },
    { type: "thm", titre: "Formule du binôme", colle: "la formule du binôme",
      enonce: T`Pour tous réels $a$ et $b$ et tout $n\in\mathbb{N}$, $(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^kb^{n-k}$.`,
      demo: [
        [T`On raisonne par récurrence. Que vaut chaque membre pour $n=0$ ?`, T`$(a+b)^0=1$ et $\binom00a^0b^0=1$.`, T`Par récurrence sur $n$. Pour $n=0$, les deux membres valent $1$.`],
        [T`Hérédité : que donne le produit par $a+b$ ?`, T`$(a+b)^{n+1}=\sum_{k=0}^{n}\binom nka^{k+1}b^{n-k}+\sum_{k=0}^{n}\binom nka^kb^{n+1-k}$.`, T`Soit $n\in\mathbb{N}$ tel que la formule soit vraie. En multipliant par $a+b$ : $(a+b)^{n+1}=\sum_{k=0}^{n}\binom nka^{k+1}b^{n-k}+\sum_{k=0}^{n}\binom nka^kb^{n+1-k}$.`],
        [T`Comment réunir les deux sommes ?`, T`On pose $j=k+1$ dans la première : $\sum_{j=1}^{n+1}\binom{n}{j-1}a^jb^{n+1-j}$. Le coefficient de $a^jb^{n+1-j}$ est donc $\binom{n}{j-1}+\binom nj=\binom{n+1}{j}$, d'après la formule de Pascal, pour $j$ de $0$ à $n+1$ avec la convention $\binom{n}{-1}=\binom{n}{n+1}=0$.`, T`On pose $j=k+1$ dans la première somme. Avec la convention $\binom{n}{-1}=\binom{n}{n+1}=0$, le coefficient de $a^jb^{n+1-j}$ est $\binom{n}{j-1}+\binom nj=\binom{n+1}{j}$ (formule de Pascal), pour $j$ de $0$ à $n+1$. La formule est vraie au rang $n+1$.`]
      ] },
    { type: "methode", titre: "Calculer une somme de coefficients binomiaux",
      texte: T`On cherche à reconnaître la formule du binôme pour des valeurs bien choisies de $a$ et $b$. Si un $k$ gêne, la formule du chef l'absorbe.`,
      exemple: T`Calculer $S_n=\sum_{k=0}^{n}k\binom nk$, pour $n\geqslant1$.`,
      etapes: [
        ["Absorber", T`Le terme $k=0$ est nul. Pour $k\geqslant1$, $k\binom nk=n\binom{n-1}{k-1}$. Donc $S_n=n\sum_{k=1}^{n}\binom{n-1}{k-1}$.`],
        ["Décaler", T`Avec $j=k-1$ : $S_n=n\sum_{j=0}^{n-1}\binom{n-1}{j}$.`],
        ["Reconnaître", T`C'est la formule du binôme avec $a=b=1$ : $S_n=n\,2^{n-1}$.`]
      ] },
    { type: "pieges", items: [
      ["Des exposants qui ne vont pas ensemble", T`Dans chaque terme, la somme des deux exposants vaut $n$. Vérifie-le sur le premier et le dernier terme.`],
      ["Perdre les signes", T`$(a-b)^n=\sum_{k=0}^{n}\binom nk(-1)^{n-k}a^kb^{n-k}$ : les signes alternent. Le dernier terme, $a^n$, a le signe $+$.`],
      ["Simplifier une factorielle trop vite", T`$(2n)!$ n'est pas $2\times n!$. Et $\frac{(n+1)!}{n!}=n+1$.`]
    ] }
  ],
  atoi: T`Calcule $\sum_{k=0}^{n}\binom nk2^k$ et $\sum_{k=0}^{n}\binom nk(-1)^k$. Déduis-en, pour $n\geqslant1$, le nombre de parties d'un ensemble à $n$ éléments qui ont un nombre pair d'éléments.`
},
/* ================================================================== 2.4 */
{
  id: "inegalites", num: "2.4", titre: "Inégalités, valeur absolue, partie entière", court: "Inégalités", duree: 40,
  accroche: T`En prépa, on calcule rarement la valeur exacte : on encadre. Majorer proprement est la compétence la plus utile de l'année, et elle tient en quelques règles qu'il faut appliquer sans exception.`,
  avant: [["Inéquations", "inequations"], ["Valeur absolue et distance", "valeur-absolue"], ["Signe d'une expression", "signes"]],
  vignette: "inegalites",
  blocs: [
    { type: "prop", titre: "Les règles du jeu", items: [
      T`On peut <strong>ajouter</strong> deux inégalités de même sens : si $a\leqslant b$ et $c\leqslant d$, alors $a+c\leqslant b+d$.`,
      T`On peut multiplier par $\lambda\geqslant0$. Si $\lambda\leqslant0$, le sens change.`,
      T`On peut <strong>multiplier</strong> deux inégalités entre nombres positifs : si $0\leqslant a\leqslant b$ et $0\leqslant c\leqslant d$, alors $ac\leqslant bd$.`,
      T`Si $0<a\leqslant b$, alors $\frac1b\leqslant\frac1a$.`
    ], note: T`Pour comparer deux nombres dont on ne sait rien, on étudie le signe de leur différence, factorisée.` },
    { type: "def", titre: "Majorant, maximum",
      texte: T`Une partie $A$ de $\mathbb{R}$ est <strong>majorée</strong> s'il existe un réel $M$ tel que $x\leqslant M$ pour tout $x\in A$ ; $M$ est alors un <strong>majorant</strong>. Si de plus $M\in A$, c'est le <strong>maximum</strong> de $A$. Une partie majorée et minorée est dite <strong>bornée</strong> : cela revient à dire qu'il existe $K$ tel que $|x|\leqslant K$ pour tout $x\in A$.` },
    { type: "def", titre: "Valeur absolue", figure: "triangulaire",
      texte: T`$|x|$ est le plus grand des deux nombres $x$ et $-x$. $|x-a|$ est la distance entre $x$ et $a$. Pour $b\geqslant0$ :`,
      formule: T`|x-a|\leqslant b\iff a-b\leqslant x\leqslant a+b` },
    { type: "thm", titre: "Inégalité triangulaire", colle: "les deux inégalités triangulaires",
      enonce: T`Pour tous réels $x$ et $y$, $|x+y|\leqslant|x|+|y|$ et $\big||x|-|y|\big|\leqslant|x-y|$.`,
      demo: [
        [T`Quel encadrement de $x$ fait intervenir $|x|$ ?`, T`$-|x|\leqslant x\leqslant|x|$, et de même $-|y|\leqslant y\leqslant|y|$. On ajoute : $-(|x|+|y|)\leqslant x+y\leqslant|x|+|y|$, c'est-à-dire $|x+y|\leqslant|x|+|y|$.`, T`$-|x|\leqslant x\leqslant|x|$ et $-|y|\leqslant y\leqslant|y|$. En ajoutant : $-(|x|+|y|)\leqslant x+y\leqslant|x|+|y|$, c'est-à-dire $|x+y|\leqslant|x|+|y|$.`],
        [T`Pour la seconde : comment écrire $x$ pour faire apparaître $x-y$ ?`, T`$x=(x-y)+y$, donc $|x|\leqslant|x-y|+|y|$, soit $|x|-|y|\leqslant|x-y|$.`, T`$x=(x-y)+y$, donc $|x|\leqslant|x-y|+|y|$ d'après la première inégalité, soit $|x|-|y|\leqslant|x-y|$.`],
        [T`Comment obtenir la valeur absolue du membre de gauche ?`, T`On échange $x$ et $y$ : $|y|-|x|\leqslant|y-x|=|x-y|$. Les deux nombres $|x|-|y|$ et son opposé sont majorés par $|x-y|$, donc sa valeur absolue aussi.`]
      ] },
    { type: "def", titre: "Partie entière",
      texte: T`La <strong>partie entière</strong> de $x$, notée $\lfloor x\rfloor$, est le plus grand entier inférieur ou égal à $x$. C'est l'unique entier $n$ tel que $n\leqslant x<n+1$.`,
      formule: T`x-1<\lfloor x\rfloor\leqslant x`,
      suite: T`Si $p$ est un entier, $\lfloor x+p\rfloor=\lfloor x\rfloor+p$. Mais $\lfloor x+y\rfloor$ n'est pas toujours $\lfloor x\rfloor+\lfloor y\rfloor$.` },
    { type: "methode", titre: "Majorer un quotient",
      texte: T`On <strong>majore</strong> le numérateur, avec l'inégalité triangulaire, et on <strong>minore</strong> le dénominateur par un nombre strictement positif.`,
      exemple: T`Trouver un majorant de $\left|\frac{x^2-3x+1}{x+2}\right|$ sur $[0\,;\,2]$.`,
      etapes: [
        ["Numérateur", T`$|x^2-3x+1|\leqslant x^2+3|x|+1\leqslant4+6+1=11$.`],
        ["Dénominateur", T`$x+2\geqslant2>0$, donc $\frac{1}{x+2}\leqslant\frac12$.`],
        ["Conclure", T`On multiplie deux inégalités entre nombres positifs : $\left|\frac{x^2-3x+1}{x+2}\right|\leqslant\frac{11}{2}$. Ce majorant n'est pas le meilleur, mais il suffit souvent.`]
      ] },
    { type: "pieges", items: [
      ["Soustraire ou diviser des inégalités", T`Interdit. De $a\leqslant b$ et $c\leqslant d$, on ne déduit rien sur $a-c$ et $b-d$. On écrit d'abord $-d\leqslant-c$, puis on ajoute.`],
      ["Multiplier par un nombre de signe inconnu", T`Pour résoudre $\frac{x+1}{x-2}\leqslant3$, on ne multiplie pas par $x-2$. On passe tout du même côté et on fait un tableau de signes.`],
      ["La partie entière d'un négatif", T`$\lfloor-2{,}5\rfloor=-3$, et non $-2$ : c'est l'entier juste <strong>en dessous</strong>.`]
    ] }
  ],
  atoi: T`Montre que, pour tous réels $x$ et $y$, $\lfloor x\rfloor+\lfloor y\rfloor\leqslant\lfloor x+y\rfloor\leqslant\lfloor x\rfloor+\lfloor y\rfloor+1$. Donne un exemple pour chaque cas d'égalité.`
},
/* ================================================================== 2.5 */
{
  id: "systemes", num: "2.5", titre: "Petits systèmes linéaires", court: "Systèmes linéaires", duree: 40,
  accroche: T`Deux droites se coupent, sont parallèles ou sont confondues. Un système linéaire n'a pas d'autre choix non plus : une solution, aucune, ou une infinité. La méthode du pivot dit lequel, sans dessin.`,
  avant: [["Intersection de deux droites", "intersection"], ["Plans de l'espace", "plans-espace"]],
  vignette: "systemes",
  blocs: [
    { type: "def", titre: "Opérations élémentaires", figure: "droites",
      texte: T`Résoudre un système, c'est trouver tous les couples $(x,y)$, ou tous les triplets $(x,y,z)$, qui vérifient toutes ses équations. Sur les lignes $L_1,L_2,\ldots$ d'un système, on a droit à trois opérations :`,
      formule: [T`L_i\leftrightarrow L_j`, T`L_i\leftarrow\lambda L_i\quad(\lambda\neq0)`, T`L_i\leftarrow L_i+\lambda L_j\quad(i\neq j)`],
      suite: T`Une équation $ax+by=c$, avec $(a,b)\neq(0,0)$, est celle d'une droite du plan. Une équation $ax+by+cz=d$, avec $(a,b,c)\neq(0,0,0)$, est celle d'un plan de l'espace.` },
    { type: "thm", titre: "Pourquoi le pivot marche", colle: "les opérations élémentaires ne changent pas les solutions d'un système",
      enonce: T`Un système et celui qu'on obtient par une opération élémentaire ont exactement les mêmes solutions.`,
      demo: [
        [T`Une solution du premier système est-elle solution du second ?`, T`Oui : si toutes les lignes sont vérifiées, leur somme et leurs multiples le sont aussi.`, T`Si $(x,y,z)$ vérifie toutes les lignes du premier système, il vérifie aussi $\lambda L_i$ et $L_i+\lambda L_j$ : il est solution du second système.`],
        [T`Et dans l'autre sens ?`, T`Chaque opération se défait par une opération du même type : $L_i\leftrightarrow L_j$ par elle-même, $L_i\leftarrow\lambda L_i$ par $L_i\leftarrow\frac1\lambda L_i$, et $L_i\leftarrow L_i+\lambda L_j$ par $L_i\leftarrow L_i-\lambda L_j$. On peut donc revenir en arrière.`]
      ] },
    { type: "thm", titre: "Deux équations, deux inconnues", colle: T`le système $ax+by=e$, $cx+dy=f$ a une seule solution si et seulement si $ad-bc\neq0$`,
      enonce: T`Le système $\begin{cases}ax+by=e\\ cx+dy=f\end{cases}$ a une et une seule solution si et seulement si $ad-bc\neq0$.`,
      demo: [
        [T`On suppose $ad-bc\neq0$. Quelles combinaisons éliminent $y$, puis $x$ ?`, T`$dL_1-bL_2$ donne $(ad-bc)x=de-bf$, et $aL_2-cL_1$ donne $(ad-bc)y=af-ce$. S'il y a une solution, c'est celle-là, et on vérifie en remplaçant qu'elle convient.`, T`<strong>Si $ad-bc\neq0$.</strong> $dL_1-bL_2$ donne $(ad-bc)x=de-bf$, et $aL_2-cL_1$ donne $(ad-bc)y=af-ce$. Il y a donc au plus une solution, et on vérifie en remplaçant que ce couple convient.`],
        [T`On suppose $ad-bc=0$. Peut-on fabriquer une seconde solution à partir d'une première ?`, T`Oui, dès qu'on connaît un couple non nul $(u,v)$ tel que $au+bv=0$ et $cu+dv=0$ : on l'ajoute à la solution.`, T`<strong>Si $ad-bc=0$.</strong> S'il existe un couple non nul $(u,v)$ tel que $au+bv=0$ et $cu+dv=0$, alors en l'ajoutant à une solution on en obtient une autre : la solution n'est jamais unique.`],
        [T`Un tel couple existe-t-il toujours ?`, T`Oui. Si $(a,b)\neq(0,0)$, prends $(-b,a)$ : la seconde ligne donne $ad-bc=0$. Sinon, si $(c,d)\neq(0,0)$, prends $(-d,c)$. Si tout est nul, n'importe quel couple convient.`]
      ] },
    { type: "methode", titre: "Le pivot, pas à pas",
      texte: T`On garde une ligne qui contient $x$, et on s'en sert pour éliminer $x$ dans les autres. Puis on recommence avec $y$. Le système devient triangulaire : on le résout en remontant.`,
      exemple: T`$\begin{cases}x+2y-z=2\\ 2x+y+z=7\\-x+y+2z=3\end{cases}$`,
      etapes: [
        [T`Éliminer $x$`, T`$L_2\leftarrow L_2-2L_1$ : $-3y+3z=3$, soit $-y+z=1$. $L_3\leftarrow L_3+L_1$ : $3y+z=5$.`],
        [T`Éliminer $y$`, T`$L_3\leftarrow L_3+3L_2$ : $4z=8$, donc $z=2$.`],
        ["Remonter", T`$y=z-1=1$, puis $x=2-2y+z=2$.`],
        ["Conclure", T`Le triplet $(2,1,2)$ est la seule solution. On le vérifie dans les trois équations de départ.`]
      ] },
    { type: "prop", titre: "Quand le pivot s'arrête plus tôt", items: [
      T`Une ligne devient $0=0$ : elle ne sert à rien. S'il reste plus d'inconnues que d'équations, on en choisit une comme <strong>paramètre</strong>.`,
      T`Une ligne devient $0=c$ avec $c\neq0$ : le système n'a <strong>aucune</strong> solution. On dit qu'il est incompatible.`,
      T`<strong>Exemple.</strong> $x+y-z=1$ et $x+2y+z=3$ donnent $y=2-2z$ et $x=-1+3z$. Les solutions sont les triplets $(-1+3z,\ 2-2z,\ z)$, avec $z\in\mathbb{R}$ : c'est une droite de l'espace.`
    ] },
    { type: "pieges", items: [
      ["Modifier deux lignes à la fois", T`Faire en même temps $L_1\leftarrow L_1+L_2$ et $L_2\leftarrow L_2+L_1$ peut faire perdre une équation. Une ligne qui sert de pivot ne change pas.`],
      ["Multiplier par une expression qui peut s'annuler", T`Avec un paramètre $m$, $L_2\leftarrow mL_2$ n'est permise que si $m\neq0$. Le cas $m=0$ se traite à part.`],
      ["Conclure trop vite", T`Trois équations et trois inconnues ne garantissent pas une solution unique. Seul le pivot le dit.`]
    ] }
  ],
  atoi: T`Soit $m$ un réel. Résous, selon la valeur de $m$, le système $\begin{cases}x+my=1\\ mx+y=1\end{cases}$. Interprète chaque cas avec des droites.`
},
/* ================================================================== 2.6 */
{
  id: "cercle", num: "2.6", titre: "Cercle trigonométrique et équations", court: "Cercle trigonométrique", duree: 40,
  accroche: T`Personne ne retient vingt formules de trigonométrie. On retient un cercle, et on y lit tout : les valeurs usuelles, les angles associés, et le nombre de solutions d'une équation.`,
  avant: [["Trigonométrie", "trigonometrie"], ["Fonctions sinus et cosinus", "trigo-fonctions"]],
  vignette: "cercle",
  blocs: [
    { type: "def", titre: "Cosinus, sinus, congruence", figure: "cercle",
      texte: T`Le point du cercle trigonométrique associé au réel $t$ a pour coordonnées $(\cos t,\sin t)$. Deux réels $a$ et $b$ sont associés au même point quand ils diffèrent d'un nombre entier de tours :`,
      formule: T`a\equiv b\ [2\pi]\iff\exists k\in\mathbb{Z},\ a=b+2k\pi`,
      suite: T`Pour tout $t$, $\cos^2t+\sin^2t=1$.` },
    { type: "prop", titre: "À relire sur le cercle, sans apprendre", items: [
      T`Symétrie par rapport à l'axe horizontal : $\cos(-t)=\cos t$ et $\sin(-t)=-\sin t$.`,
      T`Symétrie par rapport à l'axe vertical : $\cos(\pi-t)=-\cos t$ et $\sin(\pi-t)=\sin t$.`,
      T`Demi-tour : $\cos(\pi+t)=-\cos t$ et $\sin(\pi+t)=-\sin t$.`,
      T`Échange des deux axes : $\cos\left(\frac\pi2-t\right)=\sin t$ et $\sin\left(\frac\pi2-t\right)=\cos t$.`,
      T`Quart de tour : $\cos\left(\frac\pi2+t\right)=-\sin t$ et $\sin\left(\frac\pi2+t\right)=\cos t$.`,
      T`Valeurs usuelles : pour $\frac\pi6$, $\frac\pi4$, $\frac\pi3$, le cosinus vaut $\frac{\sqrt3}{2}$, $\frac{\sqrt2}{2}$, $\frac12$, et le sinus prend les mêmes valeurs dans l'autre ordre.`
    ] },
    { type: "thm", titre: "Les deux équations de base", colle: T`la résolution de $\cos a=\cos b$ et de $\sin a=\sin b$`,
      enonce: T`Pour tous réels $a$ et $b$ :`,
      liste: [T`$\cos a=\cos b$ si et seulement si $a\equiv b\ [2\pi]$ ou $a\equiv-b\ [2\pi]$ ;`, T`$\sin a=\sin b$ si et seulement si $a\equiv b\ [2\pi]$ ou $a\equiv\pi-b\ [2\pi]$.`],
      demo: [
        [T`Combien de points du cercle ont une abscisse donnée ?`, T`Au plus deux, symétriques par rapport à l'axe horizontal : si $\cos a=\cos b$, alors $\sin^2a=\sin^2b$, donc $\sin a=\sin b$ ou $\sin a=-\sin b$.`, T`Supposons $\cos a=\cos b$. Alors $\sin^2a=1-\cos^2a=\sin^2b$, donc $\sin a=\sin b$ ou $\sin a=-\sin b$.`],
        [T`Que dire de $a$ et $b$ dans chaque cas ?`, T`Dans le premier cas, $a$ et $b$ sont associés au même point : $a\equiv b\ [2\pi]$. Dans le second, $a$ et $-b$ sont associés au même point : $a\equiv-b\ [2\pi]$. La réciproque est immédiate.`],
        [T`Comment passer au sinus sans recommencer ?`, T`$\sin a=\cos\left(\frac\pi2-a\right)$. L'équation devient $\cos\left(\frac\pi2-a\right)=\cos\left(\frac\pi2-b\right)$, donc $\frac\pi2-a\equiv\frac\pi2-b$ ou $\frac\pi2-a\equiv b-\frac\pi2\ [2\pi]$, c'est-à-dire $a\equiv b$ ou $a\equiv\pi-b\ [2\pi]$.`, T`Pour le sinus, on écrit $\sin a=\cos\left(\frac\pi2-a\right)$. L'équation devient $\cos\left(\frac\pi2-a\right)=\cos\left(\frac\pi2-b\right)$, donc $\frac\pi2-a\equiv\frac\pi2-b$ ou $\frac\pi2-a\equiv b-\frac\pi2\ [2\pi]$, c'est-à-dire $a\equiv b$ ou $a\equiv\pi-b\ [2\pi]$.`]
      ] },
    { type: "methode", titre: "Résoudre une équation, puis choisir les solutions",
      texte: T`On écrit le second membre comme un cosinus ou un sinus, on résout dans $\mathbb{R}$, puis on garde les solutions de l'intervalle demandé.`,
      exemple: T`Résoudre $\cos\left(2x-\frac\pi3\right)=\frac{\sqrt3}{2}$ dans $[0\,;\,2\pi[$.`,
      etapes: [
        ["Reconnaître", T`$\frac{\sqrt3}{2}=\cos\frac\pi6$. Donc $2x-\frac\pi3\equiv\frac\pi6\ [2\pi]$ ou $2x-\frac\pi3\equiv-\frac\pi6\ [2\pi]$.`],
        ["Isoler", T`$2x\equiv\frac\pi2\ [2\pi]$ ou $2x\equiv\frac\pi6\ [2\pi]$. On divise tout par $2$, y compris le modulo : $x\equiv\frac\pi4\ [\pi]$ ou $x\equiv\frac{\pi}{12}\ [\pi]$.`],
        ["Choisir", T`Dans $[0\,;\,2\pi[$ : $\frac{\pi}{12}$, $\frac\pi4$, $\frac{13\pi}{12}$ et $\frac{5\pi}{4}$.`]
      ] },
    { type: "methode", titre: "Résoudre une inéquation",
      texte: T`On ne manipule pas l'inéquation : on la lit sur le cercle.`,
      exemple: T`Résoudre $\cos x\leqslant\frac12$ dans $[0\,;\,2\pi[$.`,
      etapes: [
        ["Marquer les bornes", T`$\cos x=\frac12$ pour $x=\frac\pi3$ et $x=\frac{5\pi}{3}$.`],
        ["Colorier l'arc", T`Les points d'abscisse inférieure ou égale à $\frac12$ forment l'arc de gauche. Donc $x\in\left[\frac\pi3\,;\,\frac{5\pi}{3}\right]$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la seconde famille", T`$\cos x=\cos b$ n'entraîne pas $x=b$. Dessine le cercle : deux points ont presque toujours la même abscisse.`],
      ["Diviser sans toucher au modulo", T`De $3x\equiv\frac\pi2\ [2\pi]$, on déduit $x\equiv\frac\pi6\ \left[\frac{2\pi}{3}\right]$ : trois solutions par tour, et non une.`],
      ["Simplifier par un cosinus", T`Avant de diviser par $\cos x$, traite le cas $\cos x=0$, ou mieux : factorise.`]
    ] }
  ],
  atoi: T`Résous dans $\mathbb{R}$ l'équation $\sin(3x)=\cos(x)$. Combien a-t-elle de solutions dans $[0\,;\,2\pi[$ ?`
},
/* ================================================================== 2.7 */
{
  id: "formules-trigo", num: "2.7", titre: "Formules d'addition et de duplication", court: "Formules de trigonométrie", duree: 40,
  accroche: T`Une seule formule se démontre avec un dessin. Toutes les autres s'en déduisent en une ligne : c'est elle qu'il faut savoir retrouver, le jour où la mémoire flanche.`,
  avant: [["Produit scalaire", "produit-scalaire"], ["Trigonométrie", "trigonometrie"]],
  vignette: "formules",
  blocs: [
    { type: "def", titre: "La situation", figure: "addition",
      texte: T`Soit $a$ et $b$ deux réels. Sur le cercle trigonométrique, $A$ est le point associé à $a$ et $B$ le point associé à $b$. L'angle de $\overrightarrow{OB}$ à $\overrightarrow{OA}$ mesure $a-b$. On calcule le même produit scalaire de deux façons.` },
    { type: "thm", titre: "Formules d'addition", colle: "les formules d'addition du cosinus et du sinus",
      enonce: T`Pour tous réels $a$ et $b$ :`,
      liste: [T`$\cos(a-b)=\cos a\cos b+\sin a\sin b$ ;`, T`$\cos(a+b)=\cos a\cos b-\sin a\sin b$ ;`, T`$\sin(a+b)=\sin a\cos b+\cos a\sin b$ ;`, T`$\sin(a-b)=\sin a\cos b-\cos a\sin b$.`],
      demo: [
        [T`Quelles sont les deux expressions de $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, T`Avec les normes, qui valent $1$, et l'angle : $\cos(a-b)$. Avec les coordonnées : $\cos a\cos b+\sin a\sin b$. D'où la première formule.`, T`Soit $A(\cos a,\sin a)$ et $B(\cos b,\sin b)$. Les vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ ont pour norme $1$ et font un angle $a-b$ : leur produit scalaire vaut $\cos(a-b)$. Avec les coordonnées, il vaut $\cos a\cos b+\sin a\sin b$.`],
        [T`Comment obtenir $\cos(a+b)$ ?`, T`On remplace $b$ par $-b$ : $\cos(-b)=\cos b$ et $\sin(-b)=-\sin b$.`, T`On remplace $b$ par $-b$ : comme $\cos(-b)=\cos b$ et $\sin(-b)=-\sin b$, on obtient $\cos(a+b)=\cos a\cos b-\sin a\sin b$.`],
        [T`Et le sinus ?`, T`$\sin(a+b)=\cos\left(\frac\pi2-a-b\right)=\cos\left(\left(\frac\pi2-a\right)-b\right)=\sin a\cos b+\cos a\sin b$. On remplace enfin $b$ par $-b$ pour la dernière formule.`]
      ] },
    { type: "prop", titre: "Duplication", items: [
      T`$\sin(2a)=2\sin a\cos a$.`,
      T`$\cos(2a)=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a$.`,
      T`Lues à l'envers : $\cos^2a=\frac{1+\cos(2a)}{2}$ et $\sin^2a=\frac{1-\cos(2a)}{2}$.`
    ] },
    { type: "thm", titre: "D'un produit à une somme", colle: "les formules qui transforment un produit de cosinus et de sinus en somme",
      enonce: T`Pour tous réels $a$ et $b$ :`,
      liste: [T`$2\cos a\cos b=\cos(a-b)+\cos(a+b)$ ;`, T`$2\sin a\sin b=\cos(a-b)-\cos(a+b)$ ;`, T`$2\sin a\cos b=\sin(a+b)+\sin(a-b)$.`],
      demo: [
        [T`Que donnent la somme et la différence de $\cos(a-b)$ et $\cos(a+b)$ ?`, T`Somme : $2\cos a\cos b$. Différence : $2\sin a\sin b$.`, T`En ajoutant les formules de $\cos(a-b)$ et $\cos(a+b)$, on obtient $2\cos a\cos b$. En les soustrayant, on obtient $2\sin a\sin b$.`],
        [T`Et pour la troisième ?`, T`On ajoute $\sin(a+b)$ et $\sin(a-b)$ : il reste $2\sin a\cos b$.`, T`En ajoutant $\sin(a+b)$ et $\sin(a-b)$, on obtient $2\sin a\cos b$, d'où la troisième formule.`]
      ] },
    { type: "prop", titre: "D'une somme à un produit", items: [
      T`En posant $p=a+b$ et $q=a-b$, c'est-à-dire $a=\frac{p+q}{2}$ et $b=\frac{p-q}{2}$ : $\cos p+\cos q=2\cos\left(\frac{p+q}{2}\right)\cos\left(\frac{p-q}{2}\right)$.`,
      T`De même, $\sin p+\sin q=2\sin\left(\frac{p+q}{2}\right)\cos\left(\frac{p-q}{2}\right)$. Très utile pour résoudre une équation : un produit nul.`
    ] },
    { type: "methode", titre: "Trouver une valeur exacte",
      texte: T`On écrit l'angle comme une somme, une différence ou une moitié d'angles usuels.`,
      exemple: T`Calculer $\cos\frac{\pi}{12}$.`,
      etapes: [
        ["Décomposer", T`$\frac{\pi}{12}=\frac\pi3-\frac\pi4$.`],
        ["Appliquer", T`$\cos\frac{\pi}{12}=\frac12\times\frac{\sqrt2}{2}+\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}=\frac{\sqrt2+\sqrt6}{4}$.`],
        ["Contrôler", T`Par duplication : $\cos^2\frac{\pi}{12}=\frac{1+\cos\frac\pi6}{2}=\frac{2+\sqrt3}{4}$, et $\left(\frac{\sqrt2+\sqrt6}{4}\right)^2=\frac{8+4\sqrt3}{16}$ : c'est le même nombre.`]
      ] },
    { type: "pieges", items: [
      ["Croire que le cosinus est linéaire", T`$\cos(a+b)$ n'est pas $\cos a+\cos b$. Avec $a=b=0$ : $1$ d'un côté, $2$ de l'autre.`],
      ["Le signe du cosinus d'une somme", T`$\cos(a+b)$ contient un <strong>moins</strong>. Contrôle avec $a=b=\frac\pi2$ : $\cos\pi=-1$.`],
      ["Une racine sans signe", T`De $\cos^2a$, on déduit $|\cos a|$, pas $\cos a$. Il faut savoir dans quel quart de cercle se trouve $a$.`]
    ] }
  ],
  atoi: T`Exprime $\cos(3a)$ en fonction de $\cos a$. Déduis-en que $\cos\frac\pi9$ est une solution de l'équation $8x^3-6x-1=0$.`
},
/* ================================================================== 2.8 */
{
  id: "tangente", num: "2.8", titre: "Dérivées de sinus et cosinus, tangente", court: "Tangente", duree: 45,
  accroche: T`La tangente d'un angle, c'est la pente de la droite qui fait cet angle avec l'horizontale. Elle existe partout, sauf quand la droite devient verticale.`,
  avant: [["Fonctions sinus et cosinus", "trigo-fonctions"], ["Fonctions dérivées", "derivees"]],
  vignette: "tangente",
  blocs: [
    { type: "def", titre: "Tangente", figure: "tangente",
      texte: T`Pour tout réel $t$ tel que $t\not\equiv\frac\pi2\ [\pi]$ :`,
      formule: T`\tan t=\frac{\sin t}{\cos t}`,
      suite: T`La fonction $\tan$ est impaire et de période $\pi$ : $\tan(\pi+t)=\tan t$ et $\tan(\pi-t)=-\tan t$. Valeurs usuelles : $\tan\frac\pi6=\frac{1}{\sqrt3}$, $\tan\frac\pi4=1$, $\tan\frac\pi3=\sqrt3$.` },
    { type: "thm", titre: "Dérivée du sinus", colle: T`la dérivée du sinus, à partir de la limite de $\frac{\sin h}{h}$ en $0$`,
      enonce: T`Les fonctions $\sin$ et $\cos$ sont dérivables sur $\mathbb{R}$, avec $\sin'=\cos$ et $\cos'=-\sin$.`,
      note: T`On admet que $\frac{\sin h}{h}\to1$ quand $h\to0$ : cela se lit sur le cercle, en comparant des aires.`,
      demo: [
        [T`Soit $x\in\mathbb{R}$ et $h\neq0$. Que devient le taux d'accroissement avec une formule d'addition ?`, T`$\frac{\sin(x+h)-\sin x}{h}=\sin x\times\frac{\cos h-1}{h}+\cos x\times\frac{\sin h}{h}$.`, T`Soit $x\in\mathbb{R}$ et $h\neq0$. D'après la formule d'addition, $\frac{\sin(x+h)-\sin x}{h}=\sin x\times\frac{\cos h-1}{h}+\cos x\times\frac{\sin h}{h}$.`],
        [T`Quelle est la limite de $\frac{\cos h-1}{h}$ ?`, T`$\cos h-1=-2\sin^2\frac h2$, donc $\frac{\cos h-1}{h}=-\sin\frac h2\times\frac{\sin\frac h2}{\frac h2}$, qui tend vers $0\times1=0$. Le taux d'accroissement tend vers $\cos x$.`, T`Comme $\cos h-1=-2\sin^2\frac h2$, on a $\frac{\cos h-1}{h}=-\sin\frac h2\times\frac{\sin\frac h2}{\frac h2}$, qui tend vers $0$. Le taux d'accroissement tend donc vers $\cos x$ : $\sin'=\cos$.`],
        [T`Et la dérivée du cosinus ?`, T`$\cos x=\sin\left(\frac\pi2-x\right)$, donc $\cos'x=-\cos\left(\frac\pi2-x\right)=-\sin x$.`]
      ] },
    { type: "thm", titre: "Une inégalité à retenir", colle: T`l'inégalité $|\sin x|\leqslant|x|$`,
      enonce: T`Pour tout réel $x$, $|\sin x|\leqslant|x|$.`,
      demo: [
        [T`Pour $x\geqslant0$, quelle fonction étudier ?`, T`$f(x)=x-\sin x$. $f'(x)=1-\cos x\geqslant0$, donc $f$ est croissante sur $[0\,;\,+\infty[$ et $f(0)=0$ : $\sin x\leqslant x$.`, T`Soit $f(x)=x-\sin x$ sur $[0\,;\,+\infty[$. $f'(x)=1-\cos x\geqslant0$, donc $f$ est croissante, et $f(0)=0$. Donc $\sin x\leqslant x$ pour $x\geqslant0$.`],
        [T`Pourquoi cela ne suffit-il pas ?`, T`Il faut aussi $-x\leqslant\sin x$. La fonction $g(x)=x+\sin x$ a pour dérivée $1+\cos x\geqslant0$ et $g(0)=0$ : $g(x)\geqslant0$. Donc $|\sin x|\leqslant x$ pour $x\geqslant0$.`, T`De même, $g(x)=x+\sin x$ a pour dérivée $1+\cos x\geqslant0$ et $g(0)=0$, donc $\sin x\geqslant-x$. Ainsi $|\sin x|\leqslant x$ pour $x\geqslant0$.`],
        [T`Et pour $x<0$ ?`, T`$|\sin x|=|\sin(-x)|\leqslant-x=|x|$, car $-x>0$.`, T`Si $x<0$, alors $-x>0$ et $|\sin x|=|\sin(-x)|\leqslant-x=|x|$.`]
      ] },
    { type: "thm", titre: "Dérivée et variations de la tangente", colle: "la dérivée et le sens de variation de la tangente",
      enonce: T`$\tan$ est dérivable sur son ensemble de définition et $\tan'=1+\tan^2=\frac{1}{\cos^2}$. Elle est strictement croissante sur $\left]-\frac\pi2\,;\,\frac\pi2\right[$, de $-\infty$ à $+\infty$.`,
      demo: [
        [T`Quelle est la dérivée du quotient ?`, T`$\frac{\cos x\times\cos x-\sin x\times(-\sin x)}{\cos^2x}=\frac{1}{\cos^2x}$. En séparant : $1+\frac{\sin^2x}{\cos^2x}=1+\tan^2x$.`, T`On dérive le quotient $\frac{\sin}{\cos}$ : $\tan'x=\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac{1}{\cos^2x}$. En séparant la fraction : $\tan'x=1+\tan^2x$.`],
        [T`Que dire des limites aux bornes ?`, T`$\tan'>0$ : la fonction est strictement croissante sur l'intervalle. Quand $x\to\frac\pi2$ par valeurs inférieures, $\sin x\to1$ et $\cos x\to0$ avec $\cos x>0$ : $\tan x\to+\infty$. Par imparité, la limite est $-\infty$ en $-\frac\pi2$.`]
      ] },
    { type: "thm", titre: "Tangente d'une somme", colle: T`la formule d'addition de la tangente`,
      enonce: T`Si $\tan a$, $\tan b$ et $\tan(a+b)$ existent, $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.`,
      note: T`En remplaçant $b$ par $-b$ : $\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$.`,
      demo: [
        [T`Par quoi diviser en haut et en bas ?`, T`$\tan(a+b)=\frac{\sin a\cos b+\cos a\sin b}{\cos a\cos b-\sin a\sin b}$. On divise le numérateur et le dénominateur par $\cos a\cos b$, qui n'est pas nul : on obtient la formule.`, T`$\tan(a+b)=\frac{\sin a\cos b+\cos a\sin b}{\cos a\cos b-\sin a\sin b}$. Comme $\cos a\cos b\neq0$, on divise le numérateur et le dénominateur par $\cos a\cos b$ : on obtient la formule.`]
      ] },
    { type: "thm", mpsi: true, titre: "Avec la moitié de l'angle", colle: T`l'expression de $\cos t$ et de $\sin t$ en fonction de $\tan\frac t2$`,
      enonce: T`Soit $t\not\equiv\pi\ [2\pi]$ et $u=\tan\frac t2$. Alors $\cos t=\frac{1-u^2}{1+u^2}$ et $\sin t=\frac{2u}{1+u^2}$.`,
      demo: [
        [T`Que vaut $\cos^2\frac t2$ en fonction de $u$ ?`, T`$1+u^2=\frac{1}{\cos^2\frac t2}$, donc $\cos^2\frac t2=\frac{1}{1+u^2}$.`, T`$1+u^2=\frac{1}{\cos^2\frac t2}$, donc $\cos^2\frac t2=\frac{1}{1+u^2}$.`],
        [T`Comment utiliser la duplication ?`, T`$\cos t=2\cos^2\frac t2-1=\frac{2}{1+u^2}-1=\frac{1-u^2}{1+u^2}$. Et $\sin t=2\sin\frac t2\cos\frac t2=2u\cos^2\frac t2=\frac{2u}{1+u^2}$.`]
      ] },
    { type: "methode", titre: "Identifier un angle avec sa tangente",
      texte: T`Une tangente ne détermine un angle qu'à $\pi$ près. Il faut donc aussi un encadrement.`,
      exemple: T`$a$ et $b$ sont dans $\left]0\,;\,\frac\pi2\right[$, avec $\tan a=\frac12$ et $\tan b=\frac13$. Que vaut $a+b$ ?`,
      etapes: [
        ["Calculer", T`$\tan(a+b)=\frac{\frac12+\frac13}{1-\frac12\times\frac13}=\frac{\frac56}{\frac56}=1$.`],
        ["Traduire", T`$\tan(a+b)=\tan\frac\pi4$, donc $a+b\equiv\frac\pi4\ [\pi]$.`],
        ["Localiser", T`$0<a+b<\pi$ : la seule possibilité est $a+b=\frac\pi4$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'ensemble de définition", T`Avant d'écrire $\tan x$, vérifie que $\cos x\neq0$. C'est la première ligne de tout exercice sur la tangente.`],
      ["Croissante, mais où ?", T`$\tan$ est croissante sur chaque intervalle de son ensemble de définition, pas sur tout l'ensemble : $\tan\frac\pi4>\tan\frac{3\pi}{4}$.`],
      [T`Se tromper de modulo`, T`$\tan a=\tan b$ équivaut à $a\equiv b\ [\pi]$, et non $[2\pi]$.`]
    ] }
  ],
  atoi: T`Montre que $\tan x\geqslant x$ pour tout $x\in\left[0\,;\,\frac\pi2\right[$. Compare ensuite $\sin x$, $x$ et $\tan x$ sur cet intervalle, et illustre avec le cercle.`
}
];
