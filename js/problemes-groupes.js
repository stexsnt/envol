"use strict";
/* Problème original du chapitre 31 : la période des écritures décimales de 1/n, vue comme l'ordre de 10 modulo n.
   Théorème de la partie C : E. Midy, De quelques propriétés des nombres et des fractions décimales périodiques, Nantes, 1836
   (d'après J. Lewittes, « Midy's Theorem for Periodic Decimals », 2006).
   L'énoncé, son découpage et ses démonstrations sont écrits pour Envol. Fiches utiles : 31.4, 31.6 et 31.8. MP et MPI. */
const PROBLEMES_GROUPES = [{
  id: "nombre-qui-tourne", titre: "142857, le nombre qui tourne en rond", minutes: 110, fiches: ["ordre-element", "anneau-z-nz", "indicatrice-euler"], figure: "periodefig",
  intro: T`Prends une calculatrice et multiplie $142\,857$ par $2$, par $3$, par $4$, par $5$, puis par $6$. Tu retrouves chaque fois les mêmes chiffres, dans le même ordre : ils ont seulement tourné. Multiplie-le enfin par $7$ : il ne reste que des $9$. Ce nombre n'a rien de magique. Il est caché dans l'écriture décimale de $\frac17=0{,}142857142857\ldots$, et l'explication tient dans un groupe.<br><br>Dans tout le problème, $n$ est un entier, $n\geqslant2$, premier avec $10$. On effectue à la main la division de $1$ par $n$ : on part du reste $r_0=1$. À chaque étape $k\geqslant1$, on « abaisse un zéro », puis on divise : $10\,r_{k-1}=n\,c_k+r_k$, avec $0\leqslant r_k<n$. Les $c_k$ sont les chiffres : $\frac1n=0{,}c_1c_2c_3\ldots$ On dit que l'écriture est <strong>périodique dès le début</strong> s'il existe $\ell\geqslant1$ tel que $c_{k+\ell}=c_k$ pour tout $k\geqslant1$. Le plus petit de ces $\ell$ est la <strong>période</strong>, et on la note $\ell(n)$.`,
  parties: [
    { titre: "A. Des restes qui forment un groupe", questions: [
      { pts: 1, enonce: T`Poser la division de $1$ par $7$ jusqu'à retrouver le reste $1$. Donner les restes et les chiffres obtenus.`,
        indices: [T`$10\times1=7\times1+3$, puis on continue avec $30$.`],
        corrige: [T`$10=7\times1+3$, $30=7\times4+2$, $20=7\times2+6$, $60=7\times8+4$, $40=7\times5+5$, $50=7\times7+1$. Les restes sont $1,3,2,6,4,5$, puis de nouveau $1$. Les chiffres sont $1,4,2,8,5,7$.`] },
      { pts: 2, enonce: T`Montrer que $r_k\equiv10^k\ [n]$ pour tout $k\in\mathbb{N}$. En déduire que l'écriture de $\frac1n$ est périodique dès le début, et que $\ell(n)$ est l'ordre de $10$ dans le groupe des éléments inversibles de $\mathbb{Z}/n\mathbb{Z}$.`,
        indices: [T`Pour la première congruence, raisonne par récurrence.`, T`Si $r_\ell=r_0$, que deviennent les étapes suivantes ? Réciproquement, exprime $\frac{r_\ell}{n}$ avec les chiffres $c_{\ell+1},c_{\ell+2},\ldots$`],
        corrige: [T`$r_0=1=10^0$, et $r_k\equiv10\,r_{k-1}\ [n]$ : la récurrence est immédiate. Comme $10\wedge n=1$, $\overline{10}$ est inversible. Soit $d$ son ordre : $r_d\equiv10^d\equiv1$, donc $r_d=1=r_0$ (deux restes congrus modulo $n$ sont égaux). Chaque étape ne dépend que du reste précédent : à partir du rang $d$, tout recommence, et $c_{k+d}=c_k$ pour tout $k\geqslant1$.`, T`Réciproquement, soit $\ell\geqslant1$ tel que $c_{k+\ell}=c_k$ pour tout $k\geqslant1$. À partir du reste $r_\ell$, la division fournit les chiffres de $\frac{r_\ell}{n}=0{,}c_{\ell+1}c_{\ell+2}\ldots=0{,}c_1c_2\ldots=\frac1n$. Donc $r_\ell=1$ et $10^\ell\equiv1\ [n]$ : $d\mid\ell$. Le plus petit $\ell$ possible est $d$.`] },
      { pts: 1, enonce: T`En déduire que $\ell(n)$ divise $\varphi(n)$, et que $\ell(n)\leqslant n-1$. Déterminer $\ell(13)$. A-t-on $\ell(13)=12$ ?`,
        indices: [T`Calcule les puissances de $10$ modulo $13$. Lesquelles suffit-il d'essayer ?`],
        corrige: [T`L'ordre d'un élément divise le cardinal du groupe, qui est $\varphi(n)\leqslant n-1$. Pour $n=13$, l'ordre divise $12$. Modulo $13$ : $10\equiv-3$, $10^2\equiv9$, $10^3\equiv-27\equiv-1$, $10^4\equiv3$ et $10^6\equiv1$. L'ordre divise $6$, et ce n'est ni $1$, ni $2$, ni $3$ : $\ell(13)=6$. La période n'atteint pas toujours $n-1$.`] },
      { pts: 1, enonce: T`On pose $\ell=\ell(n)$. Soit $N$ l'entier dont l'écriture est $c_1c_2\cdots c_\ell$ (avec d'éventuels zéros au début). Montrer que $n\,N=10^\ell-1$. Que trouve-t-on pour $n=7$ ?`,
        indices: [T`Sépare $10^\ell\times\frac1n$ en une partie entière et une partie décimale.`],
        corrige: [T`En décalant la virgule de $\ell$ rangs, $\frac{10^\ell}{n}=N+0{,}c_{\ell+1}c_{\ell+2}\ldots=N+\frac1n$. Donc $10^\ell=nN+1$. Pour $n=7$ : $7\times142\,857=999\,999$.`] }
    ] },
    { titre: "B. Pourquoi les chiffres tournent", questions: [
      { pts: 2, enonce: T`Soit $p$ un nombre premier, différent de $2$ et de $5$, tel que $\ell(p)=p-1$. Montrer que, pour tout $k\in\{1,\ldots,p-1\}$, les chiffres de $k\,N$, écrits sur $p-1$ rangs, sont ceux de $N$, après une rotation.`,
        indices: [T`Pourquoi $k$ est-il l'un des restes $r_j$ ?`, T`Quels sont les chiffres de $\frac{r_j}{p}$ ?`],
        corrige: [T`$\overline{10}$ est d'ordre $p-1$ dans le groupe des éléments non nuls de $\mathbb{Z}/p\mathbb{Z}$, qui a $p-1$ éléments : il l'engendre. Les restes $r_0,\ldots,r_{p-2}$ sont donc tous les entiers de $1$ à $p-1$, dans un certain ordre. Il existe $j$ tel que $k=r_j$.`, T`À partir du reste $r_j$, la division fournit les chiffres $c_{j+1},c_{j+2},\ldots$ : $\frac kp=0{,}c_{j+1}c_{j+2}\ldots$, de période $p-1$. Comme à la question 4, l'entier formé par les $p-1$ premiers chiffres est $k\times\frac{10^{p-1}-1}{p}=k\,N$. Ses chiffres sont $c_{j+1},\ldots,c_{p-1},c_1,\ldots,c_j$ : c'est une rotation de ceux de $N$.`] },
      { pts: 1, enonce: T`Sans poser de multiplication, écrire $3\times142\,857$ et $6\times142\,857$, en utilisant les restes de la question 1.`,
        indices: [T`À quel rang trouve-t-on le reste $3$ ? Le reste $6$ ?`],
        corrige: [T`$3=r_1$ : on commence au deuxième chiffre, et $3\times142\,857=428\,571$. $6=r_3$ : on commence au quatrième chiffre, et $6\times142\,857=857\,142$.`] },
      { pts: 2, enonce: T`Pour $p=13$, on a $\frac{1}{13}=0{,}076923\,076923\ldots$ Montrer que les douze fractions $\frac{k}{13}$, avec $1\leqslant k\leqslant12$, se partagent en deux familles de six : dans chacune, les chiffres sont les mêmes, à une rotation près. Combien y a-t-il de familles pour un nombre premier $p$ quelconque, différent de $2$ et de $5$ ?`,
        indices: [T`Soit $H$ le sous-groupe engendré par $\overline{10}$. Quels sont les $k$ dont les chiffres sont ceux de $\frac1{13}$ après une rotation ?`, T`Pour $k\notin H$, regarde les restes de la division de $k$ par $13$ : $k,10k,10^2k,\ldots$`],
        corrige: [T`En partant du reste $k$, les restes successifs sont les classes de $k,10k,10^2k,\ldots$ : ils parcourent $kH$, où $H=\langle\overline{10}\rangle$. Deux fractions $\frac kp$ et $\frac{k'}{p}$ ont donc les mêmes chiffres, à une rotation près, si et seulement si $k'$ est l'un de ces restes, c'est-à-dire $k'\in kH$. (Une fraction est déterminée par ses chiffres.)`, T`Pour $p=13$, $H=\{1,10,9,12,3,4\}$ et $2H=\{2,7,5,11,6,8\}$ : ce sont les deux familles. Dans la seconde, $\frac{2}{13}=0{,}153846\ldots$`, T`En général, $x\mapsto kx$ est injective, donc chaque ensemble $kH$ a $\ell(p)$ éléments. Deux de ces ensembles sont égaux ou disjoints : si $kh=k'h'$, alors $k'=khh'^{-1}\in kH$, et $k'H=kH$. Ils se partagent les $p-1$ restes non nuls : il y a $\frac{p-1}{\ell(p)}$ familles.`] }
    ] },
    { titre: "C. Le théorème de Midy", questions: [
      { pts: 1, enonce: T`Soit $p$ un nombre premier, différent de $2$ et de $5$, dont la période est paire : $\ell(p)=2h$. Montrer que $10^h\equiv-1\ [p]$.`,
        indices: [T`Que vaut le carré de $10^h$ ? Dans quel anneau es-tu ?`],
        corrige: [T`Soit $x=\overline{10}^{\,h}$ : $x^2=\overline{10}^{\,2h}=\overline1$, donc $(x-\overline1)(x+\overline1)=\overline0$. $\mathbb{Z}/p\mathbb{Z}$ est un corps, donc $x=\overline1$ ou $x=-\overline1$. Le premier cas est exclu, car $h$ est strictement inférieur à l'ordre de $\overline{10}$.`] },
      { pts: 2, enonce: T`En déduire que $r_{k+h}=p-r_k$ pour tout $k\in\mathbb{N}$, puis que $c_k+c_{k+h}=9$ pour tout $k\geqslant1$.`,
        indices: [T`Ajoute les divisions des étapes $k$ et $k+h$.`],
        corrige: [T`$r_{k+h}\equiv10^h\,r_k\equiv-r_k\ [p]$, et $0<r_k<p$ : le reste de $-r_k$ est $p-r_k$. On ajoute ensuite $10\,r_{k-1}=p\,c_k+r_k$ et $10\,r_{k-1+h}=p\,c_{k+h}+r_{k+h}$. À gauche, on trouve $10p$. À droite, $p\,(c_k+c_{k+h})+p$. Donc $c_k+c_{k+h}=9$.`] },
      { pts: 1, enonce: T`Vérifier ce résultat pour $\frac17$. Puis compléter, sans poser la division : $\frac{1}{17}=0{,}05882352\ldots$, dont la période est $16$.`,
        indices: [T`Les huit chiffres suivants complètent les huit premiers à $9$.`],
        corrige: [T`$142+857=999$. Pour $\frac1{17}$, $h=8$, et les huit chiffres qui suivent sont $94117647$ : $\frac{1}{17}=0{,}0588235294117647\ldots$`] },
      { pts: 1, enonce: T`L'écriture $\frac{1}{21}=0{,}047619\,047619\ldots$ est de période $6$. Le résultat de la question 9 est-il vrai pour $n=21$ ? Quelle étape de la démonstration ne marche plus ?`,
        indices: [T`Calcule $10^3$ modulo $21$.`],
        corrige: [T`$047+619=666$ : le résultat est faux. On a $10^3=1\,000=47\times21+13$, donc $10^3\equiv13\ [21]$. Son carré est bien $169\equiv1$, mais $13\not\equiv-1\ [21]$. Comme $21$ n'est pas premier, $\mathbb{Z}/21\mathbb{Z}$ n'est pas intègre, et l'équation $x^2=\overline1$ a d'autres solutions que $\overline1$ et $-\overline1$.`] }
    ] },
    { titre: "D. Fabriquer une période", questions: [
      { pts: 2, enonce: T`Soit $m$ et $n$ deux entiers, supérieurs ou égaux à $2$, premiers avec $10$ et premiers entre eux. Montrer que $\ell(mn)=\ell(m)\vee\ell(n)$. Calculer $\ell(77)$ et $\ell(259)$, sachant que $259=7\times37$ et que $\ell(37)=3$.`,
        indices: [T`À quelle condition a-t-on $10^k\equiv1\ [mn]$ ?`],
        corrige: [T`Comme $m\wedge n=1$, $10^k\equiv1\ [mn]$ équivaut à $10^k\equiv1\ [m]$ et $10^k\equiv1\ [n]$, donc à $\ell(m)\mid k$ et $\ell(n)\mid k$. Le plus petit $k\geqslant1$ qui convient est le PPCM. $\ell(11)=2$, car $10\equiv-1\ [11]$ : $\ell(77)=6\vee2=6$. $\ell(259)=6\vee3=6$. (En effet, $\frac{1}{259}=0{,}003861\,003861\ldots$)`] },
      { pts: 3, enonce: T`Soit $\ell\geqslant1$. Montrer que les nombres premiers $p$, différents de $2$ et de $5$, tels que $\ell(p)=\ell$ divisent $10^\ell-1$. En déduire tous ceux dont la période est $1$, $2$, $3$, $4$, $5$, puis $6$. On donne $11\,111=41\times271$ et $1\,001=7\times11\times13$ ; les nombres $41$, $101$ et $271$ sont premiers.`,
        indices: [T`Décompose $9$, $99$, $999$, $9\,999$, $99\,999$ et $999\,999$ en facteurs premiers.`, T`Un nombre premier déjà apparu pour une période plus petite ne convient pas.`],
        corrige: [T`Si $\ell(p)=\ell$, alors $10^\ell\equiv1\ [p]$, donc $p\mid10^\ell-1$. Réciproquement, un nombre premier $p$ qui divise $10^\ell-1$ n'est ni $2$, ni $5$, et sa période divise $\ell$. Il faut donc écarter ceux dont la période est un diviseur strict de $\ell$.`, T`$9=3^2$ ; $99=3^2\times11$ ; $999=3^3\times37$ ; $9\,999=3^2\times11\times101$ ; $99\,999=3^2\times41\times271$ ; $999\,999=999\times1\,001=3^3\times7\times11\times13\times37$.`, T`Période $1$ : $3$. Période $2$ : $11$. Période $3$ : $37$. Période $4$ : $101$. Période $5$ : $41$ et $271$. Période $6$ : $7$ et $13$. Chaque nombre premier n'a qu'une période : la liste est complète. Pour aller plus loin : on ne sait toujours pas s'il existe une infinité de nombres premiers $p$ tels que $\ell(p)=p-1$, comme $7$ ou $17$. Emil Artin a conjecturé que oui en 1927.`] }
    ] }
  ]
}];
