"use strict";
/* Fiches de cours du chapitre 27 (deuxième année) : séries entières. Format décrit en tête de cours-suites.js. Toutes filières.
   PT : la convergence normale n'est pas au programme ; continuité, primitive et dérivation terme à terme y sont admises (blocs « fil: ["pt"] »).
   Théorème d'Abel radial : énoncé admis (démonstration hors programme). Continuité sur le disque : démontrée en MP et MPI, admise en PC et PSI.
   Convergence normale : chapitre 26. Produit de Cauchy : fiche 22.4. Fonctions génératrices : chapitre 30. */
const COURS_SERIES_ENTIERES = [
/* ================================================================== 27.1 */
{
  id: "rayon-convergence", num: "27.1", titre: "Rayon de convergence", court: "Rayon", duree: 40,
  accroche: T`Un polynôme qui ne s'arrête jamais : $a_0+a_1z+a_2z^2+\cdots$ Pour quels $z$ cette somme infinie a-t-elle un sens ? La réponse est étonnamment simple : à l'intérieur d'un disque, toujours ; à l'extérieur, jamais. Reste un cercle, où tout peut arriver.`,
  avant: [["Convergence absolue", "convergence-absolue"], ["Séries géométriques et télescopiques", "series-geometriques"], ["Borne supérieure", "borne-superieure"]],
  vignette: "disquefig",
  blocs: [
    { type: "def", titre: "Série entière, rayon de convergence", figure: "disquefig",
      texte: T`Une <strong>série entière</strong> est une série de la forme $\sum a_nz^n$, où $(a_n)$ est une suite de nombres réels ou complexes et $z$ une variable complexe (ou réelle, notée alors $x$). Son <strong>rayon de convergence</strong> est la borne supérieure`,
      formule: T`R=\sup\{r\geqslant0,\ (a_nr^n)\text{ est bornée}\}`,
      suite: T`Cet ensemble contient $0$ : $R$ est un réel positif, ou $+\infty$. Le <strong>disque ouvert de convergence</strong> est l'ensemble des $z$ tels que $|z|<R$. Pour une variable réelle, c'est l'<strong>intervalle ouvert de convergence</strong> $]-R\,;\,R[$.` },
    { type: "thm", titre: "Lemme d'Abel", colle: "le lemme d'Abel",
      enonce: T`Soit $z_0\neq0$ tel que la suite $(a_nz_0^n)$ soit <strong>bornée</strong>. Alors, pour tout $z$ tel que $|z|<|z_0|$, la série $\sum a_nz^n$ converge <strong>absolument</strong>.`,
      demo: [
        [T`Fais apparaître $z_0$ dans $|a_nz^n|$.`, T`$|a_nz^n|=|a_nz_0^n|\times\left|\frac{z}{z_0}\right|^n$.`, T`Soit $M$ tel que $|a_nz_0^n|\leqslant M$ pour tout $n$, et $z$ tel que $|z|<|z_0|$. Pour tout $n$, $|a_nz^n|=|a_nz_0^n|\times\left|\frac{z}{z_0}\right|^n$.`],
        [T`Majore, et reconnais une série connue.`, T`$|a_nz^n|\leqslant Mq^n$, avec $q=\left|\frac{z}{z_0}\right|<1$ : série géométrique convergente.`, T`Donc $|a_nz^n|\leqslant Mq^n$, avec $q=\left|\frac{z}{z_0}\right|$. Comme $0\leqslant q<1$, la série $\sum Mq^n$ converge. Par comparaison, $\sum a_nz^n$ converge absolument.`]
      ] },
    { type: "thm", titre: "Dedans, dehors", colle: "la nature de la série selon la position de z par rapport au cercle de convergence",
      enonce: T`Soit $R$ le rayon de convergence de $\sum a_nz^n$. Si $|z|<R$, la série converge <strong>absolument</strong>. Si $|z|>R$, elle diverge <strong>grossièrement</strong>, et $(a_nz^n)$ n'est même pas bornée.`,
      note: T`Si $|z|=R$, on ne peut rien dire en général : il faut étudier chaque cas.`,
      demo: [
        [T`Si $|z|<R$, que donne la définition de la borne supérieure ?`, T`Il existe $r>|z|$ tel que $(a_nr^n)$ soit bornée. Le lemme d'Abel conclut.`, T`Soit $|z|<R$. Comme $|z|$ n'est pas un majorant de l'ensemble qui définit $R$, il existe $r>|z|$ tel que $(a_nr^n)$ soit bornée. D'après le lemme d'Abel, appliqué à $z_0=r$, $\sum a_nz^n$ converge absolument.`],
        [T`Si $|z|>R$, que dire de $(a_n|z|^n)$ ?`, T`Elle n'est pas bornée : sinon, on aurait $|z|\leqslant R$. Le terme général ne tend donc pas vers $0$.`, T`Soit $|z|>R$. Si $(a_nz^n)$ était bornée, $|z|$ appartiendrait à l'ensemble, donc $|z|\leqslant R$ : contradiction. La suite $(a_nz^n)$ n'est pas bornée. Elle ne tend pas vers $0$, et la série diverge grossièrement.`]
      ] },
    { type: "prop", titre: "S'en servir", items: [
      T`<strong>Un seul point renseigne.</strong> Si $(a_nz_0^n)$ est bornée, par exemple si $\sum a_nz_0^n$ converge, alors $R\geqslant|z_0|$. Si $\sum a_nz_0^n$ diverge, alors $R\leqslant|z_0|$.`,
      T`<strong>Au bord, tout est possible.</strong> $\sum z^n$, $\sum\frac{z^n}{n}$ et $\sum\frac{z^n}{n^2}$ ont pour rayon $1$. Sur le cercle, la première diverge partout, la dernière converge partout, et celle du milieu diverge en $1$ et converge en $-1$.`,
      T`<strong>Les cas extrêmes.</strong> $\sum\frac{z^n}{n!}$ a pour rayon $+\infty$. $\sum n!\,z^n$ a pour rayon $0$ : elle ne converge qu'en $0$.`,
      T`$\sum a_nz^n$ et $\sum|a_n|z^n$ ont le même rayon.`
    ] },
    { type: "methode", titre: "Trouver un rayon avec la définition",
      texte: T`On cherche pour quels $r>0$ la suite $(|a_n|r^n)$ est bornée. On peut aussi encadrer $R$ : un point où la suite est bornée donne une minoration, un point où elle ne tend pas vers $0$ donne une majoration.`,
      exemple: T`Trouver le rayon de $\sum a_nz^n$, où $a_n$ est la $n$-ième décimale de $\pi$.`,
      etapes: [
        ["Minorer R", T`$0\leqslant a_n\leqslant9$ : la suite $(a_n\times1^n)$ est bornée, donc $R\geqslant1$.`],
        ["Majorer R", T`$\pi$ est irrationnel : ses décimales ne sont pas toutes nulles à partir d'un certain rang. Donc $a_n\geqslant1$ pour une infinité de $n$, et $(a_n)$ ne tend pas vers $0$. La série diverge en $1$ : $R\leqslant1$.`],
        ["Conclure", T`$R=1$. On ne connaît aucune formule pour $a_n$, et la règle de d'Alembert ne servirait à rien.`]
      ] },
    { type: "pieges", items: [
      ["Conclure sur le cercle", T`Le théorème ne dit rien quand $|z|=R$. Écris toujours « si $|z|<R$ » et « si $|z|>R$ », jamais « $\leqslant$ ».`],
      ["Croire que R est un point de convergence", T`$R$ est une borne supérieure. La série peut diverger en $R$, comme $\sum x^n$ en $1$.`],
      ["Oublier que la variable est complexe", T`$\frac{1}{1+x^2}$ est définie sur $\mathbb{R}$, mais $\sum(-1)^nx^{2n}$ a pour rayon $1$ : c'est la distance de $0$ à $i$ et à $-i$, où le dénominateur s'annule.`]
    ] }
  ],
  atoi: T`On sait que $\sum a_n3^n$ converge et que $\sum a_n(-4)^n$ diverge. Que peut-on dire de $R$ ? Des séries $\sum a_n2^n$, $\sum a_n5^n$ et $\sum a_n(-3)^n$ ?`
},
/* ================================================================== 27.2 */
{
  id: "calculer-rayon", num: "27.2", titre: "Calculer un rayon de convergence", court: "Calculer un rayon", duree: 40,
  accroche: T`Deux forces s'opposent dans $a_nr^n$ : les coefficients et la puissance. Le rayon de convergence est le point d'équilibre. Pour le trouver, trois outils suffisent presque toujours : le quotient, la comparaison, et l'indifférence aux puissances de $n$.`,
  avant: [["Rayon de convergence", "rayon-convergence"], ["La règle de d'Alembert", "dalembert"], ["Fonctions équivalentes", "equivalents"]],
  vignette: "equilibrefig",
  blocs: [
    { type: "def", titre: "Le point d'équilibre", figure: "equilibrefig",
      texte: T`Pour un $r>0$ donné, on regarde la suite $\big(|a_n|r^n\big)$. Pour $r<R$, elle tend vers $0$. Pour $r>R$, elle n'est pas bornée.`,
      suite: T`Exemple : avec $a_n=\frac{n^2}{2^n}$, le terme $\frac{n^2r^n}{2^n}$ tend vers $0$ si $r<2$, et vers $+\infty$ si $r\geqslant2$. Donc $R=2$. Le facteur $n^2$ change la hauteur de la bosse, mais pas le rayon.` },
    { type: "thm", titre: "Avec la règle de d'Alembert", colle: "le rayon de convergence par la règle de d'Alembert",
      enonce: T`On suppose $a_n\neq0$ à partir d'un certain rang, et $\left|\frac{a_{n+1}}{a_n}\right|\to\ell$, avec $\ell\in[0\,;\,+\infty[$ ou $\ell=+\infty$. Alors $R=\frac1\ell$, avec les conventions $R=+\infty$ si $\ell=0$, et $R=0$ si $\ell=+\infty$.`,
      demo: [
        [T`Pour $z\neq0$, calcule la limite du quotient de deux termes consécutifs de $\sum a_nz^n$.`, T`$\left|\frac{a_{n+1}z^{n+1}}{a_nz^n}\right|=\left|\frac{a_{n+1}}{a_n}\right||z|\to\ell|z|$.`, T`Soit $z\neq0$ et $u_n=a_nz^n$, non nul à partir d'un certain rang. Alors $\left|\frac{u_{n+1}}{u_n}\right|=\left|\frac{a_{n+1}}{a_n}\right||z|\to\ell|z|$, qui vaut $0$ si $\ell=0$, et $+\infty$ si $\ell=+\infty$.`],
        [T`Applique la règle de d'Alembert pour les séries numériques.`, T`Si $\ell|z|<1$, convergence absolue. Si $\ell|z|>1$, divergence grossière.`, T`D'après la règle de d'Alembert, la série converge absolument si $\ell|z|<1$, et diverge grossièrement si $\ell|z|>1$.`],
        [T`Conclus.`, T`La limite entre les deux est $|z|=\frac1\ell$ : c'est $R$.`, T`Si $0<\ell<+\infty$, la série converge pour $|z|<\frac1\ell$ et diverge pour $|z|>\frac1\ell$ : $R=\frac1\ell$. Si $\ell=0$, elle converge pour tout $z$ : $R=+\infty$. Si $\ell=+\infty$, elle diverge pour tout $z\neq0$ : $R=0$.`]
      ] },
    { type: "thm", titre: "Comparer deux séries entières", colle: T`la comparaison des rayons quand $a_n=O(b_n)$ ou $a_n\sim b_n$`,
      enonce: T`Soit $R_a$ et $R_b$ les rayons de $\sum a_nz^n$ et de $\sum b_nz^n$. Si $a_n=O(b_n)$, en particulier si $|a_n|\leqslant|b_n|$, alors $R_a\geqslant R_b$. Si $|a_n|\sim|b_n|$, alors $R_a=R_b$.`,
      demo: [
        [T`Prends $0\leqslant r<R_b$. Que sait-on de $(b_nr^n)$, puis de $(a_nr^n)$ ?`, T`$(b_nr^n)$ est bornée, et $a_nr^n=O(b_nr^n)$ : $(a_nr^n)$ est bornée. Donc $r\leqslant R_a$.`, T`Soit $r$ tel que $0\leqslant r<R_b$. La série $\sum b_nr^n$ converge, donc $(b_nr^n)$ est bornée. Comme $a_nr^n=O(b_nr^n)$, la suite $(a_nr^n)$ est bornée aussi, et $r\leqslant R_a$.`],
        [T`Conclus, puis traite les équivalents.`, T`C'est vrai pour tout $r<R_b$ : $R_b\leqslant R_a$. Si $|a_n|\sim|b_n|$, chacune est un grand $O$ de l'autre.`, T`C'est vrai pour tout $r<R_b$, donc $R_b\leqslant R_a$. Si $|a_n|\sim|b_n|$, alors $a_n=O(b_n)$ et $b_n=O(a_n)$ : on obtient les deux inégalités, et $R_a=R_b$.`]
      ] },
    { type: "thm", titre: T`Les puissances de $n$ ne comptent pas`, colle: T`$\sum a_nz^n$ et $\sum n^\alpha a_nz^n$ ont le même rayon`,
      enonce: T`Pour tout réel $\alpha$, les séries $\sum a_nz^n$ et $\sum_{n\geqslant1}n^\alpha a_nz^n$ ont le même rayon de convergence. En particulier, $\sum_{n\geqslant1}n^\alpha z^n$ a pour rayon $1$, et $\sum na_nz^n$ a le même rayon que $\sum a_nz^n$.`,
      demo: [
        [T`Soit $0<r<R$. Choisis $\rho$ entre les deux, et fais apparaître $a_n\rho^n$.`, T`$n^\alpha a_nr^n=a_n\rho^n\times n^\alpha\left(\frac r\rho\right)^n$, avec $r<\rho<R$.`, T`Soit $R$ et $R'$ les rayons de $\sum a_nz^n$ et de $\sum n^\alpha a_nz^n$. Soit $r$ tel que $0<r<R$, et $\rho$ tel que $r<\rho<R$. Alors $n^\alpha a_nr^n=a_n\rho^n\times n^\alpha\left(\frac r\rho\right)^n$.`],
        [T`Pourquoi cette suite est-elle bornée ?`, T`$(a_n\rho^n)$ est bornée, et $n^\alpha q^n\to0$ quand $0<q<1$.`, T`$(a_n\rho^n)$ est bornée car $\rho<R$, et $n^\alpha\left(\frac r\rho\right)^n\to0$ par croissances comparées. Donc $(n^\alpha a_nr^n)$ est bornée et $r\leqslant R'$. C'est vrai pour tout $r<R$ : $R\leqslant R'$.`],
        [T`Et l'inégalité dans l'autre sens ?`, T`On applique ce résultat à la suite $(n^\alpha a_n)$, avec l'exposant $-\alpha$.`, T`On applique ce qui précède à la suite $(n^\alpha a_n)$ et à l'exposant $-\alpha$ : $R'\leqslant R$. Donc $R=R'$.`]
      ] },
    { type: "prop", titre: "Réflexes", items: [
      T`<strong>Factorielles, puissances, binomiaux</strong> : d'Alembert.`,
      T`<strong>Fractions, racines, logarithmes</strong> : équivalent. Une fraction rationnelle non nulle en $n$ donne toujours $R=1$.`,
      T`<strong>Suite bornée qui ne tend pas vers $0$</strong> ($\cos n$, décimales) : $R=1$.`,
      T`<strong>Changement d'échelle</strong> : si $\sum a_nz^n$ a pour rayon $R$, alors $\sum a_n\lambda^nz^n$ a pour rayon $\frac{R}{|\lambda|}$, pour $\lambda\neq0$.`
    ] },
    { type: "methode", titre: "Traiter une série à trous",
      texte: T`Quand la série contient seulement certaines puissances, comme $\sum b_nz^{2n}$, le théorème ne s'applique pas directement : la moitié des coefficients est nulle. On revient aux séries numériques, avec $u_n=b_nz^{2n}$.`,
      exemple: T`Trouver le rayon de convergence de $\sum\frac{n}{9^n}z^{2n+1}$.`,
      etapes: [
        ["Poser le terme général", T`Pour $z\neq0$, soit $u_n=\frac{n}{9^n}z^{2n+1}$, non nul pour $n\geqslant1$.`],
        ["Calculer le quotient", T`$\left|\frac{u_{n+1}}{u_n}\right|=\frac{n+1}{n}\times\frac{|z|^2}{9}\to\frac{|z|^2}{9}$.`],
        ["Conclure", T`La série converge si $|z|^2<9$, et diverge si $|z|^2>9$. Donc $R=3$, et non $9$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la racine carrée", T`Pour $\sum b_nz^{2n}$, si $\left|\frac{b_{n+1}}{b_n}\right|\to\ell$, le rayon est $\frac{1}{\sqrt\ell}$.`],
      ["Inverser la limite à l'envers", T`Le quotient $\frac{a_{n+1}}{a_n}$ tend vers $\ell$ : $R=\frac1\ell$. Vérifie sur $\sum2^nz^n$ : le rayon est $\frac12$.`],
      ["Croire que d'Alembert marche toujours", T`Pour $\sum(2+(-1)^n)z^n$, le quotient n'a pas de limite. Pourtant $R=1$, par encadrement : $1\leqslant a_n\leqslant3$.`]
    ] }
  ],
  atoi: T`Donne le rayon de convergence de $\sum\binom{2n}{n}z^n$, puis de $\sum\binom{2n}{n}z^{2n}$ et de $\sum\cos(n)\,z^n$.`
},
/* ================================================================== 27.3 */
{
  id: "operations-entieres", num: "27.3", titre: "Somme et produit de séries entières", court: "Somme et produit", duree: 35,
  accroche: T`On additionne et on multiplie des séries entières comme des polynômes. Pour le produit, les coefficients se mélangent selon une règle déjà vue avec les dés et les sommes de variables aléatoires.`,
  avant: [["Rayon de convergence", "rayon-convergence"], ["Produit de Cauchy", "produit-cauchy"], ["Polynômes et degré", "polynomes-degre"]],
  vignette: "produitentierfig",
  blocs: [
    { type: "def", titre: "Produit de Cauchy de deux séries entières", figure: "produitentierfig",
      texte: T`Le <strong>produit de Cauchy</strong> de $\sum a_nz^n$ et de $\sum b_nz^n$ est la série entière $\sum c_nz^n$, avec`,
      formule: T`c_n=\sum_{k=0}^{n}a_kb_{n-k}`,
      suite: T`On regroupe tous les produits $a_kz^k\times b_jz^j$ qui donnent la même puissance : $k+j=n$. C'est exactement la règle du produit de deux polynômes.` },
    { type: "thm", titre: "Rayon d'une somme", colle: "le rayon de convergence d'une somme",
      enonce: T`Soit $R_a$ et $R_b$ les rayons de $\sum a_nz^n$ et de $\sum b_nz^n$, et $R$ celui de $\sum(a_n+b_n)z^n$. Alors $R\geqslant\min(R_a,R_b)$, et la somme est la somme des sommes quand $|z|<\min(R_a,R_b)$. Si $R_a\neq R_b$, alors $R=\min(R_a,R_b)$.`,
      demo: [
        [T`Si $|z|<\min(R_a,R_b)$, que dire des deux séries ?`, T`Elles convergent toutes les deux : leur somme aussi. Donc $R\geqslant\min(R_a,R_b)$.`, T`Soit $z$ tel que $|z|<\min(R_a,R_b)$. Les deux séries convergent, donc $\sum(a_n+b_n)z^n$ converge, vers la somme des deux sommes. C'est vrai pour tous ces $z$ : $R\geqslant\min(R_a,R_b)$.`],
        [T`Suppose $R_a<R_b$, et prends $z$ avec $R_a<|z|<R_b$.`, T`$\sum a_nz^n$ diverge et $\sum b_nz^n$ converge : leur somme diverge. Donc $R\leqslant|z|$.`, T`Supposons $R_a<R_b$, et soit $z$ tel que $R_a<|z|<R_b$. $\sum a_nz^n$ diverge et $\sum b_nz^n$ converge : leur somme diverge, donc $R\leqslant|z|$. C'est vrai pour $|z|$ aussi proche de $R_a$ que l'on veut : $R\leqslant R_a$. Donc $R=R_a=\min(R_a,R_b)$.`]
      ] },
    { type: "thm", titre: "Rayon d'un produit", colle: "le rayon de convergence d'un produit de Cauchy",
      enonce: T`Le produit de Cauchy de deux séries entières de rayons $R_a$ et $R_b$ a un rayon $R\geqslant\min(R_a,R_b)$. Pour $|z|<\min(R_a,R_b)$, $\left(\sum_{n=0}^{+\infty}a_nz^n\right)\left(\sum_{n=0}^{+\infty}b_nz^n\right)=\sum_{n=0}^{+\infty}c_nz^n$.`,
      demo: [
        [T`Quel théorème sur les séries numériques s'applique quand $|z|<\min(R_a,R_b)$ ?`, T`Les deux séries convergent absolument : leur produit de Cauchy converge absolument, et sa somme est le produit des sommes.`, T`Soit $z$ tel que $|z|<\min(R_a,R_b)$. Les séries $\sum a_nz^n$ et $\sum b_nz^n$ convergent absolument. D'après le théorème sur le produit de Cauchy, la série de terme général $w_n=\sum_{k=0}^{n}(a_kz^k)(b_{n-k}z^{n-k})$ converge absolument, et sa somme est le produit des deux sommes.`],
        [T`Simplifie $w_n$, et conclus.`, T`$w_n=c_nz^n$. La série $\sum c_nz^n$ converge pour tous ces $z$.`, T`Or $w_n=z^n\sum_{k=0}^{n}a_kb_{n-k}=c_nz^n$. La série $\sum c_nz^n$ converge donc pour tout $z$ tel que $|z|<\min(R_a,R_b)$ : son rayon est au moins $\min(R_a,R_b)$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Multiplier par $z^p$</strong> décale les coefficients sans changer le rayon.`,
      T`<strong>Multiplier par $\frac{1}{1-z}$</strong>, c'est remplacer $a_n$ par la somme $a_0+a_1+\cdots+a_n$.`,
      T`<strong>L'inégalité peut être stricte.</strong> $(1-z)\times\sum z^n=1$ : un polynôme et une série de rayon $1$ donnent un produit de rayon $+\infty$.`,
      T`Si $R_a=R_b$, la somme peut avoir un rayon plus grand : $\sum z^n+\sum(-1)z^n$ est nulle.`
    ] },
    { type: "methode", titre: "Développer un produit",
      texte: T`On écrit les deux séries, on calcule $c_n$, puis on donne un rayon pour lequel le calcul est justifié.`,
      exemple: T`Développer $\frac{1}{(1-z)(1-2z)}$ avec un produit de Cauchy.`,
      etapes: [
        ["Écrire les deux séries", T`$\frac{1}{1-z}=\sum_{n=0}^{+\infty}z^n$ pour $|z|<1$, et $\frac{1}{1-2z}=\sum_{n=0}^{+\infty}2^nz^n$ pour $|z|<\frac12$.`],
        [T`Calculer $c_n$`, T`$c_n=\sum_{k=0}^{n}1\times2^{n-k}=2^{n+1}-1$.`],
        ["Conclure", T`Pour $|z|<\frac12$, $\frac{1}{(1-z)(1-2z)}=\sum_{n=0}^{+\infty}(2^{n+1}-1)z^n$. On vérifie : $c_0=1$, $c_1=3$ et $c_2=7$.`]
      ] },
    { type: "pieges", items: [
      ["Multiplier les coefficients de même rang", T`$c_n\neq a_nb_n$. Pour $(1+z)^2$, $c_1=2$, alors que $a_1b_1=1$.`],
      ["Écrire une égalité pour R", T`On a seulement $R\geqslant\min(R_a,R_b)$. L'égalité n'est garantie que pour une <strong>somme</strong>, quand les rayons sont différents.`],
      ["Oublier un terme", T`$c_n$ contient $n+1$ termes, de $k=0$ à $k=n$. Vérifie toujours $c_0=a_0b_0$ et $c_1=a_0b_1+a_1b_0$.`]
    ] }
  ],
  atoi: T`On pose $H_n=1+\frac12+\cdots+\frac1n$. Écris $\sum_{n=1}^{+\infty}H_nx^n$ comme un produit de deux séries connues. Que vaut cette somme pour $|x|<1$ ?`
},
/* ================================================================== 27.4 */
{
  id: "continuite-entiere", num: "27.4", titre: "Continuité et primitives", court: "Continuité, primitives", duree: 40,
  accroche: T`Une série entière se comporte comme un polynôme : elle est continue, et on l'intègre terme à terme, sans rien vérifier d'autre que son rayon. C'est ainsi qu'une série géométrique donne le logarithme, puis $\pi$.`,
  avant: [["Rayon de convergence", "rayon-convergence"], ["Calculer un rayon de convergence", "calculer-rayon"], ["Lien entre intégrale et primitive", "integrale-bornes"]],
  vignette: "sommesentfig",
  blocs: [
    { type: "def", titre: "La somme et ses sommes partielles", figure: "sommesentfig",
      texte: T`Soit $\sum a_nx^n$ une série entière de la variable réelle, de rayon $R>0$. Sa <strong>somme</strong> est la fonction $S(x)=\sum_{n=0}^{+\infty}a_nx^n$, définie au moins sur $]-R\,;\,R[$. Les sommes partielles $S_N$ sont des polynômes.`,
      suite: T`Dans l'intervalle ouvert, les courbes de $S_N$ se rapprochent de celle de $S$. En dehors, elles s'envolent, même si la fonction reste définie : regarde $\ln(1+x)$ après $1$.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Convergence normale et continuité", colle: "la convergence normale sur tout segment de l'intervalle ouvert, et la continuité de la somme",
      enonce: T`Soit $R>0$ le rayon de $\sum a_nx^n$. La série converge <strong>normalement sur tout segment</strong> contenu dans $]-R\,;\,R[$, et sa somme $S$ est continue sur $]-R\,;\,R[$.`,
      demo: [
        [T`Soit $[c\,;\,d]$ un segment de $]-R\,;\,R[$. Dans quel segment symétrique est-il contenu ?`, T`Dans $[-r\,;\,r]$, avec $r=\max(|c|,|d|)<R$.`, T`Soit $[c\,;\,d]\subset{]}-R\,;\,R[$ et $r=\max(|c|,|d|)$. Alors $r<R$ et $[c\,;\,d]\subset[-r\,;\,r]$.`],
        [T`Majore $|a_nx^n|$ sur $[-r\,;\,r]$.`, T`$|a_nx^n|\leqslant|a_n|r^n$, terme d'une série convergente car $r<R$.`, T`Pour tout $x\in[-r\,;\,r]$, $|a_nx^n|\leqslant|a_n|r^n$. Ce majorant ne dépend pas de $x$, et $\sum|a_n|r^n$ converge car $r<R$ : la convergence est normale sur $[-r\,;\,r]$.`],
        [T`Conclus.`, T`Les $x\mapsto a_nx^n$ sont continues, et la convergence est uniforme sur tout segment : $S$ est continue.`, T`Chaque fonction $x\mapsto a_nx^n$ est continue, et la série converge uniformément sur tout segment de $]-R\,;\,R[$ : $S$ est continue sur $]-R\,;\,R[$.`]
      ] },
    { type: "thm", fil: ["pt"], admis: true, titre: "Continuité de la somme",
      enonce: T`La somme d'une série entière est continue sur son intervalle de définition.`,
      note: T`La démonstration est hors programme en PT. Elle repose sur une idée simple : sur un segment $[-r\,;\,r]$ avec $r<R$, l'erreur $|S(x)-S_N(x)|$ est plus petite que $\sum_{n>N}|a_n|r^n$, quel que soit $x$.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Primitive terme à terme", colle: "la primitive d'une série entière",
      enonce: T`Soit $R>0$ le rayon de $\sum a_nx^n$, et $S$ sa somme. Pour tout $x\in{]}-R\,;\,R[$, $\int_0^xS(t)\,\mathrm{d}t=\sum_{n=0}^{+\infty}\frac{a_n}{n+1}x^{n+1}$. Cette nouvelle série a le même rayon $R$.`,
      demo: [
        [T`Pourquoi le rayon est-il le même ?`, T`$\frac{1}{n+1}\sim\frac1n$, et multiplier $a_n$ par une puissance de $n$ ne change pas le rayon.`, T`$\left|\frac{a_n}{n+1}\right|\sim\left|\frac{a_n}{n}\right|$ : multiplier les coefficients par $n^{-1}$ ne change pas le rayon, et multiplier la série par $x$ non plus. La nouvelle série a pour rayon $R$.`],
        [T`Comment échanger l'intégrale et la somme ?`, T`Sur le segment d'extrémités $0$ et $x$, la convergence est normale : on intègre terme à terme.`, T`Soit $x\in{]}-R\,;\,R[$. Sur le segment d'extrémités $0$ et $x$, la série de fonctions continues $\sum a_nt^n$ converge normalement : on intègre terme à terme, et $\int_0^xa_nt^n\,\mathrm{d}t=\frac{a_n}{n+1}x^{n+1}$.`]
      ] },
    { type: "thm", fil: ["pt"], admis: true, titre: "Primitive terme à terme",
      enonce: T`Soit $R>0$ le rayon de $\sum a_nx^n$, et $S$ sa somme. Pour tout $x\in{]}-R\,;\,R[$, $\int_0^xS(t)\,\mathrm{d}t=\sum_{n=0}^{+\infty}\frac{a_n}{n+1}x^{n+1}$. Cette nouvelle série a le même rayon $R$.`,
      note: T`La démonstration est hors programme en PT.` },
    { type: "thm", admis: true, titre: "Théorème d'Abel radial",
      enonce: T`Soit $\sum a_nx^n$ une série entière de rayon $R>0$, avec $R$ fini, et de somme $S$. Si la série $\sum a_nR^n$ <strong>converge</strong>, alors $S(x)\to\sum_{n=0}^{+\infty}a_nR^n$ quand $x\to R$, avec $x<R$.`,
      note: T`La démonstration est hors programme. Même résultat en $-R$. En PT, il fait partie du théorème de continuité. Aucune filière n'attend une étude systématique au bord.` },
    { type: "prop", titre: "Deux primitives célèbres", items: [
      T`Pour $|x|<1$, $\ln(1+x)=\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{n}x^n$ : on intègre $\frac{1}{1+t}=\sum_{n=0}^{+\infty}(-1)^nt^n$.`,
      T`Pour $|x|<1$, $\arctan x=\sum_{n=0}^{+\infty}\frac{(-1)^n}{2n+1}x^{2n+1}$ : on intègre $\frac{1}{1+t^2}=\sum_{n=0}^{+\infty}(-1)^nt^{2n}$.`,
      T`Au bord, les séries convergent (séries alternées) : $\ln2=1-\frac12+\frac13-\cdots$ et $\frac\pi4=1-\frac13+\frac15-\cdots$`
    ] },
    { type: "methode", titre: "Reconnaître une somme en l'intégrant",
      texte: T`Un facteur $\frac{1}{n+1}$ vient d'une intégration. On cherche la série sans ce facteur, on reconnaît sa somme, puis on intègre à partir de $0$.`,
      exemple: T`Calculer $S(x)=\sum_{n=0}^{+\infty}\frac{x^{n+1}}{(n+1)3^n}$.`,
      etapes: [
        ["Rayon", T`Le quotient des coefficients tend vers $\frac13$ : $R=3$.`],
        ["Reconnaître une primitive", T`$\frac{x^{n+1}}{(n+1)3^n}=\int_0^x\left(\frac t3\right)^n\,\mathrm{d}t$. Pour $|t|<3$, $\sum_{n=0}^{+\infty}\left(\frac t3\right)^n=\frac{3}{3-t}$.`],
        ["Intégrer", T`Pour $|x|<3$, $S(x)=\int_0^x\frac{3}{3-t}\,\mathrm{d}t=-3\ln\left(1-\frac x3\right)$. On vérifie : le premier terme est bien $x$.`]
      ] },
    { type: "pieges", items: [
      ["Intégrer sans borne", T`Écris $\int_0^x$, et non « une primitive » : sinon, il reste une constante. En $0$, les deux membres sont nuls.`],
      ["Croire que l'erreur est petite partout à la fois", T`Pour $\sum x^n$, l'écart $|S(x)-S_N(x)|$ n'est pas borné sur $]-1\,;\,1[$ : près de $1$, aucun $N$ ne suffit pour tous les $x$. Il est petit partout à la fois sur chaque <strong>segment</strong> $[-r\,;\,r]$, avec $r<1$.`],
      ["Prendre la valeur au bord sans vérifier", T`$\frac{1}{1+x}\to\frac12$ en $1$, mais $\sum(-1)^n$ diverge. Il faut d'abord que la série converge en $R$.`]
    ] }
  ],
  atoi: T`Calcule $\sum_{n=1}^{+\infty}\frac{x^n}{n}$ pour $|x|<1$. Que se passe-t-il en $-1$ ? En $1$ ? Que vaut $\sum_{n=1}^{+\infty}\frac{1}{n\,2^n}$ ?`
},
/* ================================================================== 27.5 */
{
  id: "derivation-entiere", num: "27.5", titre: "Dériver une série entière", court: "Dérivation", duree: 40,
  accroche: T`Dériver terme à terme fait perdre une puissance de $n$ à chaque fois. Pour une série de fonctions quelconque, c'est dangereux. Pour une série entière, cela ne change rien au rayon : on peut dériver, encore et encore. Et les coefficients se lisent alors directement en $0$.`,
  avant: [["Continuité et primitives", "continuite-entiere"], ["Calculer un rayon de convergence", "calculer-rayon"], [T`Fonctions de classe $C^k$`, "classe-ck"]],
  vignette: "derentfig",
  blocs: [
    { type: "def", titre: "La série dérivée", figure: "derentfig",
      texte: T`La <strong>série dérivée</strong> de $\sum a_nx^n$ est la série entière`,
      formule: T`\sum_{n\geqslant1}na_nx^{n-1}=\sum_{n\geqslant0}(n+1)a_{n+1}x^n`,
      suite: T`Elle a le même rayon de convergence : multiplier les coefficients par $n$ ne change pas le rayon, et décaler les puissances non plus.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Dérivation terme à terme", colle: T`la somme d'une série entière est de classe $C^\infty$ et se dérive terme à terme`,
      enonce: T`Soit $R>0$ le rayon de $\sum a_nx^n$, et $S$ sa somme. $S$ est de classe $C^\infty$ sur $]-R\,;\,R[$, et on obtient ses dérivées en dérivant terme à terme : $S'(x)=\sum_{n=1}^{+\infty}na_nx^{n-1}$.`,
      demo: [
        [T`Quelles hypothèses faut-il vérifier pour dériver une série de fonctions ?`, T`$\sum a_nx^n$ converge simplement, et la série des dérivées converge normalement sur tout segment.`, T`Les fonctions $x\mapsto a_nx^n$ sont de classe $C^1$, et $\sum a_nx^n$ converge simplement sur $]-R\,;\,R[$. La série des dérivées est la série entière $\sum na_nx^{n-1}$, de même rayon $R$ : elle converge normalement sur tout segment de $]-R\,;\,R[$.`],
        [T`Conclus, puis recommence.`, T`$S$ est de classe $C^1$, et $S'$ est la somme d'une série entière de même rayon : on itère.`, T`D'après le théorème de dérivation terme à terme, $S$ est de classe $C^1$ et $S'(x)=\sum_{n=1}^{+\infty}na_nx^{n-1}$. $S'$ est elle-même la somme d'une série entière de rayon $R$ : elle est de classe $C^1$. Par récurrence, $S$ est de classe $C^k$ pour tout $k$, donc de classe $C^\infty$.`]
      ] },
    { type: "thm", fil: ["pt"], admis: true, titre: "Dérivation terme à terme",
      enonce: T`Soit $R>0$ le rayon de $\sum a_nx^n$, et $S$ sa somme. $S$ est de classe $C^\infty$ sur $]-R\,;\,R[$, et on obtient ses dérivées en dérivant terme à terme : $S'(x)=\sum_{n=1}^{+\infty}na_nx^{n-1}$.`,
      note: T`La démonstration est hors programme en PT.` },
    { type: "thm", titre: "Lire les coefficients en 0", colle: T`l'expression des coefficients : $a_k=\frac{S^{(k)}(0)}{k!}$`,
      enonce: T`Soit $S$ la somme d'une série entière $\sum a_nx^n$ de rayon $R>0$. Pour tout $k\in\mathbb{N}$, $a_k=\frac{S^{(k)}(0)}{k!}$.`,
      demo: [
        [T`Dérive $k$ fois terme à terme. Que devient $x^n$ ?`, T`$0$ si $n<k$, et $n(n-1)\cdots(n-k+1)x^{n-k}$ si $n\geqslant k$.`, T`Soit $k\in\mathbb{N}$. En dérivant $k$ fois terme à terme, $S^{(k)}(x)=\sum_{n=k}^{+\infty}p_na_nx^{n-k}$ pour tout $x\in{]}-R\,;\,R[$, avec $p_n=n(n-1)\cdots(n-k+1)$.`],
        [T`Prends $x=0$.`, T`Seul le terme $n=k$ reste : $S^{(k)}(0)=k!\,a_k$.`, T`En $x=0$, tous les termes sont nuls, sauf celui d'indice $n=k$, qui vaut $k(k-1)\cdots1\times a_k=k!\,a_k$. Donc $S^{(k)}(0)=k!\,a_k$.`]
      ] },
    { type: "thm", titre: "Unicité des coefficients", colle: "l'unicité des coefficients d'une série entière",
      enonce: T`Soit $\sum a_nx^n$ et $\sum b_nx^n$ deux séries entières de rayons strictement positifs. S'il existe $r>0$ tel que leurs sommes soient égales sur $]-r\,;\,r[$, alors $a_n=b_n$ pour tout $n$.`,
      demo: [
        [T`Que sait-on des dérivées en $0$ de deux fonctions égales au voisinage de $0$ ?`, T`Elles sont toutes égales.`, T`Soit $S$ et $T$ les deux sommes. Elles sont égales sur $]-r\,;\,r[$, donc toutes leurs dérivées en $0$ sont égales.`],
        [T`Conclus.`, T`$a_n=\frac{S^{(n)}(0)}{n!}=b_n$.`, T`D'après le théorème précédent, pour tout $n$, $a_n=\frac{S^{(n)}(0)}{n!}=\frac{T^{(n)}(0)}{n!}=b_n$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Identifier les coefficients</strong> de deux séries entières égales est permis : c'est l'unicité.`,
      T`<strong>Parité.</strong> Si $S$ est paire, tous les coefficients d'indice impair sont nuls. Si elle est impaire, tous ceux d'indice pair sont nuls.`,
      T`En dérivant $\frac{1}{1-x}=\sum_{n=0}^{+\infty}x^n$ : $\frac{1}{(1-x)^2}=\sum_{n=1}^{+\infty}nx^{n-1}$ et $\frac{2}{(1-x)^3}=\sum_{n=2}^{+\infty}n(n-1)x^{n-2}$, pour $|x|<1$.`
    ] },
    { type: "methode", titre: "Calculer une dérivée d'ordre élevé en 0",
      texte: T`On développe la fonction en série entière avec des séries connues, on lit le coefficient de $x^k$, puis on multiplie par $k!$. Aucune dérivée à calculer.`,
      exemple: T`Calculer $f^{(10)}(0)$ pour $f(x)=\frac{x^2}{1+x^4}$.`,
      etapes: [
        ["Développer", T`Pour $|x|<1$, $f(x)=x^2\sum_{n=0}^{+\infty}(-1)^nx^{4n}=\sum_{n=0}^{+\infty}(-1)^nx^{4n+2}$.`],
        ["Lire le coefficient", T`$4n+2=10$ pour $n=2$ : le coefficient de $x^{10}$ est $(-1)^2=1$.`],
        ["Conclure", T`$f^{(10)}(0)=10!\times1=3\,628\,800$. Et $f^{(9)}(0)=0$, car $f$ est paire.`]
      ] },
    { type: "pieges", items: [
      ["Garder le terme constant en dérivant", T`La somme de $S'$ commence à $n=1$. Le terme $a_0$ disparaît.`],
      [T`Oublier la factorielle`, T`$S^{(k)}(0)$ n'est pas $a_k$, mais $k!\,a_k$.`],
      ["Se tromper dans un changement d'indice", T`$\sum_{n\geqslant1}na_nx^{n-1}=\sum_{n\geqslant0}(n+1)a_{n+1}x^n$ : l'indice et le coefficient changent ensemble. Vérifie avec le premier terme, $a_1$.`]
    ] }
  ],
  atoi: T`Calcule $\sum_{n=1}^{+\infty}nx^n$ et $\sum_{n=1}^{+\infty}n^2x^n$ pour $|x|<1$. Quelle est l'espérance du nombre de lancers d'une pièce équilibrée jusqu'au premier pile, c'est-à-dire $\sum_{n=1}^{+\infty}\frac{n}{2^n}$ ?`
},
/* ================================================================== 27.6 */
{
  id: "developpable", num: "27.6", titre: "Fonctions développables en série entière", court: "Développable", duree: 45,
  accroche: T`Un développement limité décrit une fonction tout près de $0$. Une série entière la décrit exactement, sur tout un intervalle. Quelles fonctions acceptent ce traitement ? Pas toutes : il en existe une, parfaitement lisse, que ses dérivées en $0$ ne voient pas du tout.`,
  avant: [["Dériver une série entière", "derivation-entiere"], ["Taylor-Young et développements usuels", "taylor-young"], ["Formules de Taylor globales", "taylor-integral"]],
  vignette: "taylorentfig",
  blocs: [
    { type: "def", titre: "Développable en série entière", figure: "taylorentfig",
      texte: T`Soit $r>0$. Une fonction $f$ est <strong>développable en série entière</strong> sur $]-r\,;\,r[$ s'il existe une série entière $\sum a_nx^n$ telle que $f(x)=\sum_{n=0}^{+\infty}a_nx^n$ pour tout $x\in{]}-r\,;\,r[$. Si $f$ est de classe $C^\infty$ au voisinage de $0$, sa <strong>série de Taylor</strong> est`,
      formule: T`\sum\frac{f^{(n)}(0)}{n!}x^n`,
      suite: T`Le troisième choix de la figure est la fonction $x\mapsto e^{-\frac{1}{x^2}}$, prolongée par $0$ en $0$. Elle est de classe $C^\infty$, et toutes ses dérivées en $0$ sont nulles : sa série de Taylor est nulle. Pourtant, la fonction ne s'annule qu'en $0$.` },
    { type: "thm", titre: "Condition nécessaire", colle: T`une fonction développable en série entière est de classe $C^\infty$, et égale à la somme de sa série de Taylor`,
      enonce: T`Si $f$ est développable en série entière sur $]-r\,;\,r[$, alors $f$ est de classe $C^\infty$ sur $]-r\,;\,r[$, et $f(x)=\sum_{n=0}^{+\infty}\frac{f^{(n)}(0)}{n!}x^n$ pour tout $x\in{]}-r\,;\,r[$. Le développement est donc unique.`,
      demo: [
        [T`Que dire du rayon $R$ de la série ?`, T`Elle converge en tout $x\in{]}-r\,;\,r[$ : $R\geqslant r$.`, T`On écrit $f(x)=\sum_{n=0}^{+\infty}a_nx^n$ sur $]-r\,;\,r[$. La série converge en tout point de cet intervalle, donc son rayon $R$ vérifie $R\geqslant r$.`],
        [T`Que donnent les théorèmes de la fiche 27.5 ?`, T`$f$ est de classe $C^\infty$, et $a_n=\frac{f^{(n)}(0)}{n!}$.`, T`La somme d'une série entière est de classe $C^\infty$ sur l'intervalle ouvert de convergence, donc $f$ l'est sur $]-r\,;\,r[$. De plus, $a_n=\frac{f^{(n)}(0)}{n!}$ pour tout $n$ : la série est la série de Taylor de $f$.`]
      ] },
    { type: "thm", titre: "Condition suffisante", colle: "une condition suffisante avec des dérivées bornées indépendamment de l'ordre",
      enonce: T`Soit $f$ de classe $C^\infty$ sur $]-r\,;\,r[$. S'il existe $M$ tel que $|f^{(n)}(x)|\leqslant M$ pour tout $n\in\mathbb{N}$ et tout $x\in{]}-r\,;\,r[$, alors $f$ est développable en série entière sur $]-r\,;\,r[$.`,
      note: T`Plus généralement, $f$ est développable si et seulement si le reste de la formule de Taylor tend vers $0$ en chaque point.`,
      demo: [
        [T`Écris l'inégalité de Taylor-Lagrange entre $0$ et $x$, à l'ordre $n$.`, T`$\left|f(x)-\sum_{k=0}^{n}\frac{f^{(k)}(0)}{k!}x^k\right|\leqslant M\frac{|x|^{n+1}}{(n+1)!}$.`, T`Soit $x\in{]}-r\,;\,r[$ et $n\in\mathbb{N}$. $f$ est de classe $C^{n+1}$, et $|f^{(n+1)}|\leqslant M$ entre $0$ et $x$. L'inégalité de Taylor-Lagrange donne $\left|f(x)-\sum_{k=0}^{n}\frac{f^{(k)}(0)}{k!}x^k\right|\leqslant M\frac{|x|^{n+1}}{(n+1)!}$.`],
        [T`Fais tendre $n$ vers $+\infty$, avec $x$ fixé.`, T`$\frac{|x|^{n+1}}{(n+1)!}\to0$ : la série de Taylor converge vers $f(x)$.`, T`À $x$ fixé, $\frac{|x|^{n+1}}{(n+1)!}\to0$ quand $n\to+\infty$. La série de Taylor converge donc, et sa somme est $f(x)$. C'est vrai pour tout $x\in{]}-r\,;\,r[$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Opérations.</strong> Une somme, un produit, une dérivée, une primitive de fonctions développables sur $]-r\,;\,r[$ sont développables sur $]-r\,;\,r[$.`,
      T`<strong>Une fonction définie en $0$ par une limite</strong>, comme $\frac{\sin x}{x}$, devient de classe $C^\infty$ dès qu'on l'écrit comme la somme d'une série entière.`,
      T`<strong>Le développement limité est inclus.</strong> Si $f(x)=\sum_{n=0}^{+\infty}a_nx^n$, alors $f(x)=a_0+a_1x+\cdots+a_nx^n+o(x^n)$.`,
      T`$C^\infty$ ne suffit pas, et la convergence de la série de Taylor non plus : il faut que sa somme soit $f$.`
    ] },
    { type: "methode", titre: "Montrer qu'une fonction prolongée est lisse",
      texte: T`Au lieu de calculer des dérivées et leurs limites en $0$, on développe la fonction hors de $0$. Si la somme est définie en $0$ avec la bonne valeur, la fonction est de classe $C^\infty$.`,
      exemple: T`Soit $f(x)=\frac{e^x-1}{x}$ si $x\neq0$, et $f(0)=1$. Montrer que $f$ est de classe $C^\infty$ sur $\mathbb{R}$, et calculer $f^{(n)}(0)$.`,
      etapes: [
        [T`Développer pour $x\neq0$`, T`$e^x-1=\sum_{n=1}^{+\infty}\frac{x^n}{n!}$, donc $f(x)=\sum_{n=1}^{+\infty}\frac{x^{n-1}}{n!}=\sum_{n=0}^{+\infty}\frac{x^n}{(n+1)!}$.`],
        ["Vérifier en 0", T`En $0$, la série vaut $\frac{1}{1!}=1=f(0)$. L'égalité est vraie sur $\mathbb{R}$, avec $R=+\infty$.`],
        ["Conclure", T`$f$ est la somme d'une série entière : elle est de classe $C^\infty$ sur $\mathbb{R}$. Et $f^{(n)}(0)=\frac{n!}{(n+1)!}=\frac{1}{n+1}$.`]
      ] },
    { type: "pieges", items: [
      [T`Croire que $C^\infty$ suffit`, T`$e^{-\frac{1}{x^2}}$ est de classe $C^\infty$, mais n'est développable sur aucun intervalle $]-r\,;\,r[$.`],
      ["Confondre développement limité et série entière", T`Un développement limité est une propriété locale, avec un $o(x^n)$. Une série entière est une égalité exacte, sur un intervalle.`],
      ["Oublier l'intervalle", T`$\frac{1}{1-x}$ est définie en $2$, mais l'égalité avec $\sum x^n$ n'est vraie que pour $|x|<1$.`]
    ] }
  ],
  atoi: T`Soit $f(x)=\frac{\sin x}{x}$ si $x\neq0$, et $f(0)=1$. Montre que $f$ est de classe $C^\infty$ sur $\mathbb{R}$. Que valent $f^{(6)}(0)$ et $f^{(7)}(0)$ ?`
},
/* ================================================================== 27.7 */
{
  id: "developpements-usuels", num: "27.7", titre: "Les développements usuels", court: "Développements usuels", duree: 45,
  accroche: T`Neuf formules à connaître par cœur, mais deux seulement à comprendre : la série géométrique et la série exponentielle. Toutes les autres s'en déduisent en quelques lignes. Et ce sont elles qui font tourner les calculatrices.`,
  avant: [["Fonctions développables en série entière", "developpable"], ["Continuité et primitives", "continuite-entiere"], ["La série exponentielle", "serie-exponentielle"]],
  vignette: "decimalesfig",
  blocs: [
    { type: "def", titre: "Le formulaire", figure: "decimalesfig",
      texte: T`Pour tout réel $x$ :`,
      liste: [T`$e^x=\sum_{n=0}^{+\infty}\frac{x^n}{n!}$ ;`, T`$\mathrm{ch}\,x=\sum_{n=0}^{+\infty}\frac{x^{2n}}{(2n)!}$ et $\mathrm{sh}\,x=\sum_{n=0}^{+\infty}\frac{x^{2n+1}}{(2n+1)!}$ ;`, T`$\cos x=\sum_{n=0}^{+\infty}\frac{(-1)^nx^{2n}}{(2n)!}$ et $\sin x=\sum_{n=0}^{+\infty}\frac{(-1)^nx^{2n+1}}{(2n+1)!}$.`],
      suite: T`Pour $x\in{]}-1\,;\,1[$ : $\frac{1}{1-x}=\sum_{n=0}^{+\infty}x^n$ ; $\ln(1+x)=\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}x^n}{n}$ ; $\arctan x=\sum_{n=0}^{+\infty}\frac{(-1)^nx^{2n+1}}{2n+1}$ ; $(1+x)^\alpha=1+\sum_{n=1}^{+\infty}\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n$. La figure compte les décimales exactes obtenues avec $N$ termes.` },
    { type: "thm", titre: "À partir de l'exponentielle", colle: "les développements de ch, sh, cos et sin",
      enonce: T`Les fonctions $\mathrm{ch}$, $\mathrm{sh}$, $\cos$ et $\sin$ sont développables en série entière sur $\mathbb{R}$, avec les formules ci-dessus.`,
      demo: [
        [T`Écris $\mathrm{ch}\,x$ avec deux exponentielles. Quels termes restent ?`, T`$\frac{e^x+e^{-x}}{2}=\sum_{n=0}^{+\infty}\frac{1+(-1)^n}{2}\times\frac{x^n}{n!}$ : il reste les puissances paires.`, T`Pour tout réel $x$, $e^{-x}=\sum_{n=0}^{+\infty}\frac{(-1)^nx^n}{n!}$. Donc $\mathrm{ch}\,x=\frac{e^x+e^{-x}}{2}$ est la somme des $\frac{1+(-1)^n}{2}\times\frac{x^n}{n!}$ : les termes impairs disparaissent, et les termes pairs restent. De même, $\mathrm{sh}\,x$ est la somme des termes impairs.`],
        [T`Et pour $\cos$ et $\sin$ ?`, T`$|\cos^{(n)}|\leqslant1$ et $|\sin^{(n)}|\leqslant1$ sur $\mathbb{R}$ : la condition suffisante de la fiche 27.6 s'applique.`, T`Toutes les dérivées de $\cos$ et de $\sin$ sont égales à $\pm\cos$ ou à $\pm\sin$ : elles sont bornées par $1$ sur $\mathbb{R}$. D'après la condition suffisante, les deux fonctions sont développables sur tout intervalle $]-r\,;\,r[$, donc sur $\mathbb{R}$.`],
        [T`Quels sont les coefficients ?`, T`Les dérivées de $\cos$ en $0$ valent $1,0,-1,0$, et cela recommence.`, T`Les dérivées successives de $\cos$ en $0$ valent $1,0,-1,0,1,\ldots$ : $\cos^{(2n)}(0)=(-1)^n$ et $\cos^{(2n+1)}(0)=0$. Celles de $\sin$ valent $0,1,0,-1,0,\ldots$ On divise par $k!$, et on obtient les formules.`]
      ] },
    { type: "thm", titre: "À partir de la série géométrique", colle: T`les développements de $\ln(1+x)$ et de $\arctan x$`,
      enonce: T`Pour $x\in{]}-1\,;\,1[$, $\ln(1+x)=\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{n}x^n$ et $\arctan x=\sum_{n=0}^{+\infty}\frac{(-1)^n}{2n+1}x^{2n+1}$.`,
      demo: [
        [T`Quelle est la dérivée de $\ln(1+x)$ ? Développe-la.`, T`$\frac{1}{1+t}=\sum_{n=0}^{+\infty}(-1)^nt^n$ pour $|t|<1$.`, T`Pour $|t|<1$, en remplaçant $x$ par $-t$ dans la série géométrique, $\frac{1}{1+t}=\sum_{n=0}^{+\infty}(-1)^nt^n$, série entière de rayon $1$.`],
        [T`Intègre de $0$ à $x$.`, T`$\ln(1+x)=\sum_{n=0}^{+\infty}\frac{(-1)^n}{n+1}x^{n+1}$ : on décale l'indice.`, T`Pour $|x|<1$, on intègre terme à terme de $0$ à $x$ : $\ln(1+x)=\sum_{n=0}^{+\infty}\frac{(-1)^n}{n+1}x^{n+1}=\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{n}x^n$.`],
        [T`Fais de même pour $\arctan$.`, T`$\frac{1}{1+t^2}=\sum_{n=0}^{+\infty}(-1)^nt^{2n}$, puis on intègre.`, T`Pour $|t|<1$, on a aussi $t^2<1$, donc $\frac{1}{1+t^2}=\sum_{n=0}^{+\infty}(-1)^nt^{2n}$. On intègre terme à terme de $0$ à $x$ : $\arctan x=\sum_{n=0}^{+\infty}\frac{(-1)^n}{2n+1}x^{2n+1}$.`]
      ] },
    { type: "prop", titre: "Repères", items: [
      T`<strong>Avec factorielle au dénominateur</strong>, $R=+\infty$. <strong>Sans factorielle</strong>, $R=1$.`,
      T`<strong>Signes alternés</strong> : $\cos$, $\sin$, $\ln(1+x)$, $\arctan$. <strong>Signes tous positifs</strong> : $e^x$, $\mathrm{ch}$, $\mathrm{sh}$, $\frac{1}{1-x}$, $-\ln(1-x)$.`,
      T`<strong>Deux valeurs de $\alpha$ utiles.</strong> $\frac{1}{\sqrt{1-x}}=\sum_{n=0}^{+\infty}\frac{1}{4^n}\binom{2n}{n}x^n$, et $\sqrt{1+x}=1+\frac x2-\frac{x^2}{8}+\cdots$ La formule pour $(1+x)^\alpha$ est démontrée à la fiche 27.8.`,
      T`Si $\alpha$ est un entier naturel, la somme s'arrête : c'est la formule du binôme.`
    ] },
    { type: "methode", titre: "Développer une fonction donnée",
      texte: T`On se ramène au formulaire : décomposition en éléments simples, mise en facteur pour faire apparaître $1\pm u$, remplacement de $x$ par $ax^p$, dérivation ou intégration. On suit le rayon à chaque étape.`,
      exemple: T`Développer $f(x)=\frac{1}{(1-x)(2+x)}$ en série entière.`,
      etapes: [
        ["Éléments simples", T`$f(x)=\frac13\left(\frac{1}{1-x}+\frac{1}{2+x}\right)$.`],
        ["Se ramener à la série géométrique", T`$\frac{1}{2+x}=\frac12\times\frac{1}{1+\frac x2}=\sum_{n=0}^{+\infty}\frac{(-1)^n}{2^{n+1}}x^n$ pour $|x|<2$.`],
        ["Additionner", T`Pour $|x|<1$, $f(x)=\sum_{n=0}^{+\infty}\frac13\left(1+\frac{(-1)^n}{2^{n+1}}\right)x^n$. On vérifie : $f(0)=\frac13\times\frac32=\frac12$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier de mettre en facteur", T`$\frac{1}{2+x}$ n'est pas $\frac{1}{1-u}$. On écrit $\frac12\times\frac{1}{1-\left(-\frac x2\right)}$.`],
      ["Mélanger ln et arctan", T`$\ln(1+x)$ contient toutes les puissances, avec $\frac1n$. $\arctan$ ne contient que les puissances impaires, avec $\frac{1}{2n+1}$. Aucune factorielle dans les deux cas.`],
      ["Remplacer sans suivre le rayon", T`$\ln(1+3x)$ se développe pour $|3x|<1$, donc pour $|x|<\frac13$.`]
    ] }
  ],
  atoi: T`Développe $\ln\left(\frac{1+x}{1-x}\right)$ en série entière. Quel $x$ faut-il choisir pour calculer $\ln2$ ? Avec trois termes, combien de décimales exactes obtiens-tu ?`
},
/* ================================================================== 27.8 */
{
  id: "entieres-equations", num: "27.8", titre: "Séries entières et équations différentielles", court: "Équations différentielles", duree: 45,
  accroche: T`Comment vibre la peau d'un tambour ? L'équation est connue, mais aucune formule avec les fonctions usuelles ne la résout. On cherche donc la solution comme un polynôme infini, et les coefficients tombent l'un après l'autre.`,
  avant: [["Dériver une série entière", "derivation-entiere"], ["Calculer un rayon de convergence", "calculer-rayon"], ["Équations différentielles d'ordre 1", "ordre-un"]],
  vignette: "tambourfig",
  blocs: [
    { type: "def", titre: "Chercher une solution en série entière", figure: "tambourfig",
      texte: T`Pour résoudre une équation différentielle linéaire dont les coefficients sont des polynômes, on procède par <strong>analyse et synthèse</strong>.`,
      liste: [T`<strong>Analyse.</strong> On suppose que $y(x)=\sum_{n=0}^{+\infty}a_nx^n$ est solution, avec un rayon $R>0$. On remplace $y$, $y'$ et $y''$ par leurs séries ;`, T`On décale les indices pour regrouper les termes en $x^n$. Par <strong>unicité</strong>, tous les coefficients sont nuls : on obtient une relation de récurrence ;`, T`<strong>Synthèse.</strong> On calcule $a_n$, puis on vérifie que le rayon de la série obtenue est strictement positif.`],
      suite: T`La figure montre les sommes partielles d'une solution de $xy''+y'+xy=0$, qui décrit la forme d'un tambour circulaire en vibration.` },
    { type: "thm", titre: T`Développement de $(1+x)^\alpha$`, colle: T`le développement de $(1+x)^\alpha$ par une équation différentielle`,
      enonce: T`Soit $\alpha\in\mathbb{R}$. Pour tout $x\in{]}-1\,;\,1[$, $(1+x)^\alpha=1+\sum_{n=1}^{+\infty}\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n$.`,
      demo: [
        [T`On note $a_0=1$ et $a_n$ les coefficients. Quel est le rayon de la série, si $\alpha\notin\mathbb{N}$ ?`, T`$\left|\frac{a_{n+1}}{a_n}\right|=\left|\frac{\alpha-n}{n+1}\right|\to1$ : $R=1$.`, T`On note $a_0=1$ et $a_n=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}$. Si $\alpha\in\mathbb{N}$, la somme est finie et c'est la formule du binôme. Sinon, aucun $a_n$ n'est nul et $\left|\frac{a_{n+1}}{a_n}\right|=\left|\frac{\alpha-n}{n+1}\right|\to1$ : la série a pour rayon $1$. On note $S$ sa somme.`],
        [T`Montre que $(1+x)S'(x)=\alpha S(x)$.`, T`Le coefficient de $x^n$ à gauche est $(n+1)a_{n+1}+na_n=(\alpha-n)a_n+na_n=\alpha a_n$.`, T`Pour $|x|<1$, $S'(x)=\sum_{n=0}^{+\infty}(n+1)a_{n+1}x^n$ et $xS'(x)=\sum_{n=0}^{+\infty}na_nx^n$. Or $(n+1)a_{n+1}=(\alpha-n)a_n$. Le coefficient de $x^n$ dans $(1+x)S'(x)$ est donc $(\alpha-n)a_n+na_n=\alpha a_n$ : $(1+x)S'(x)=\alpha S(x)$.`],
        [T`Conclus en dérivant $S(x)(1+x)^{-\alpha}$.`, T`La dérivée est nulle : la fonction est constante, égale à $S(0)=1$.`, T`Soit $g(x)=S(x)(1+x)^{-\alpha}$ sur $]-1\,;\,1[$. $g'(x)=(1+x)^{-\alpha-1}h(x)$, avec $h(x)=(1+x)S'(x)-\alpha S(x)=0$ : $g$ est constante, égale à $g(0)=1$. Donc $S(x)=(1+x)^\alpha$.`]
      ] },
    { type: "thm", titre: "L'équation du tambour", colle: T`les solutions développables en série entière de $xy''+y'+xy=0$`,
      enonce: T`L'équation $xy''+y'+xy=0$ a une unique solution développable en série entière telle que $y(0)=1$. Elle est définie sur $\mathbb{R}$ : $y(x)=\sum_{k=0}^{+\infty}\frac{(-1)^k}{4^k(k!)^2}x^{2k}$.`,
      demo: [
        [T`Remplace $y$ par $\sum a_nx^n$. Quel est le coefficient de $x^{n+1}$ dans $xy''+y'$ ?`, T`$(n+2)(n+1)a_{n+2}+(n+2)a_{n+2}=(n+2)^2a_{n+2}$.`, T`Supposons que $y(x)=\sum_{n=0}^{+\infty}a_nx^n$ est solution sur $]-r\,;\,r[$, avec $r>0$. Dans $xy''(x)+y'(x)$, le coefficient de $x^{n+1}$ est $(n+2)(n+1)a_{n+2}+(n+2)a_{n+2}=(n+2)^2a_{n+2}$ pour $n\geqslant0$, et le terme constant est $a_1$. Dans $xy(x)$, le coefficient de $x^{n+1}$ est $a_n$.`],
        [T`Écris la récurrence, et résous-la.`, T`$a_1=0$ et $a_{n+2}=-\frac{a_n}{(n+2)^2}$. Les termes impairs sont nuls.`, T`Par unicité, $a_1=0$ et $(n+2)^2a_{n+2}+a_n=0$. Donc $a_n=0$ pour $n$ impair, et $a_{2k}=-\frac{a_{2k-2}}{4k^2}$. Avec $a_0=y(0)=1$, $a_{2k}=\frac{(-1)^k}{4^k(k!)^2}$ : il y a au plus une solution.`],
        [T`Et la synthèse ?`, T`Pour $u_k=a_{2k}x^{2k}$, $\left|\frac{u_{k+1}}{u_k}\right|=\frac{x^2}{4(k+1)^2}\to0$ : le rayon est $+\infty$.`, T`Réciproquement, pour $x\neq0$ et $u_k=a_{2k}x^{2k}$, $\left|\frac{u_{k+1}}{u_k}\right|=\frac{x^2}{4(k+1)^2}\to0$ : la série converge pour tout $x$, et son rayon est $+\infty$. Les calculs précédents se remontent sur $\mathbb{R}$ : la somme est bien solution.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Écrire toutes les sommes avec $x^n$.</strong> $y'=\sum(n+1)a_{n+1}x^n$, $xy'=\sum na_nx^n$, $y''=\sum(n+2)(n+1)a_{n+2}x^n$, $xy''=\sum(n+1)na_{n+1}x^n$.`,
      T`<strong>Les premiers termes à part.</strong> Quand les sommes ne commencent pas au même indice, on écrit séparément les équations pour $n=0$, puis $n=1$.`,
      T`<strong>Dans l'autre sens.</strong> Pour développer une fonction $f$, on trouve une équation différentielle qu'elle vérifie, on cherche la solution en série entière qui a la même valeur en $0$, et on conclut par l'unicité du problème de Cauchy.`
    ] },
    { type: "methode", titre: "Développer une fonction avec une équation",
      texte: T`On dérive $f$, on élimine les racines et les fonctions compliquées, et on obtient une équation à coefficients polynomiaux. On cherche ensuite sa solution en série entière.`,
      exemple: T`Développer $f(x)=\frac{\arcsin x}{\sqrt{1-x^2}}$ sur $]-1\,;\,1[$.`,
      etapes: [
        ["Trouver l'équation", T`$f'(x)=\frac{1}{1-x^2}+\frac{x\arcsin x}{(1-x^2)^{3/2}}$, donc $(1-x^2)f'(x)-xf(x)=1$, avec $f(0)=0$.`],
        ["Écrire la récurrence", T`Pour $y=\sum a_nx^n$ : $a_1=1$ et, pour $n\geqslant1$, $(n+1)a_{n+1}=na_{n-1}$. Comme $a_0=0$, les termes pairs sont nuls.`],
        ["Résoudre", T`$a_{2k+1}=\frac{2k}{2k+1}a_{2k-1}$, donc $a_{2k+1}=\frac{4^k(k!)^2}{(2k+1)!}$. Le quotient de deux termes consécutifs tend vers $x^2$ : $R=1$.`],
        ["Conclure", T`La somme et $f$ vérifient la même équation d'ordre $1$ sur $]-1\,;\,1[$, avec la même valeur en $0$ : elles sont égales. $f(x)=x+\frac23x^3+\frac{8}{15}x^5+\cdots$`]
      ] },
    { type: "pieges", items: [
      ["Oublier la synthèse", T`L'équation $x^2y'-y+x=0$ donne $a_1=1$ et $a_{n+1}=na_n$, donc $a_n=(n-1)!$ : le rayon est nul. Elle n'a aucune solution développable en série entière.`],
      ["Identifier sans avoir aligné les puissances", T`On n'identifie que des coefficients de la <strong>même</strong> puissance. Décale les indices avant.`],
      ["Croire que l'on a toutes les solutions", T`On trouve seulement les solutions développables en série entière. L'équation du tambour en a d'autres, qui ne sont pas bornées près de $0$.`]
    ] }
  ],
  atoi: T`Cherche les solutions développables en série entière de $y''=xy'+y$ telles que $y(0)=1$ et $y'(0)=0$. Reconnais la somme.`
},
/* ================================================================== 27.9 */
{
  id: "sommes-entieres", num: "27.9", titre: "Calculer des sommes", court: "Calculer des sommes", duree: 45,
  accroche: T`$\sum\frac{n^2}{2^n}$, $\sum\frac{n^3}{n!}$, $\sum\frac{1}{(2n+1)4^n}$ : toutes ces sommes ont une valeur exacte. L'astuce est toujours la même : remplacer un nombre par une variable $x$. La somme devient une fonction, que l'on peut dériver et intégrer.`,
  avant: [["Dériver une série entière", "derivation-entiere"], ["Les développements usuels", "developpements-usuels"], ["Décomposer en éléments simples", "elements-simples"]],
  vignette: "lignescolonnesfig",
  blocs: [
    { type: "def", titre: "Une même aire, deux découpages", figure: "lignescolonnesfig",
      texte: T`Pour $0<x<1$, on empile des rectangles : la colonne $n$ contient $n$ rectangles d'aire $x^n$. L'aire totale est $\sum_{n=1}^{+\infty}nx^n$. Par lignes, la première a pour aire $x+x^2+\cdots=\frac{x}{1-x}$, la deuxième $x^2+x^3+\cdots=\frac{x^2}{1-x}$, etc.`,
      formule: T`\sum_{n=1}^{+\infty}nx^n=\frac{1}{1-x}\left(x+x^2+x^3+\cdots\right)=\frac{x}{(1-x)^2}`,
      suite: T`On retrouve ce que donne la dérivation de $\frac{1}{1-x}$, multipliée par $x$.` },
    { type: "thm", titre: T`Dériver $k$ fois la série géométrique`, colle: T`$\sum\binom{n+k}{k}x^n=\frac{1}{(1-x)^{k+1}}$`,
      enonce: T`Soit $k\in\mathbb{N}$. Pour $|x|<1$, $\sum_{n=0}^{+\infty}\binom{n+k}{k}x^n=\frac{1}{(1-x)^{k+1}}$.`,
      demo: [
        [T`Dérive $k$ fois les deux membres de $\frac{1}{1-x}=\sum_{m=0}^{+\infty}x^m$.`, T`$\frac{k!}{(1-x)^{k+1}}=\sum_{m=k}^{+\infty}p_mx^{m-k}$, avec $p_m=m(m-1)\cdots(m-k+1)$.`, T`Pour $|x|<1$, $\frac{1}{1-x}=\sum_{m=0}^{+\infty}x^m$. Une série entière se dérive terme à terme : en dérivant $k$ fois, $\frac{k!}{(1-x)^{k+1}}=\sum_{m=k}^{+\infty}p_mx^{m-k}$, avec $p_m=m(m-1)\cdots(m-k+1)$.`],
        [T`Divise par $k!$, et décale l'indice.`, T`$\frac{p_m}{k!}=\binom mk$. On pose $n=m-k$.`, T`$\frac{p_m}{k!}=\frac{m(m-1)\cdots(m-k+1)}{k!}=\binom mk$. En divisant par $k!$ et en posant $n=m-k$, $\frac{1}{(1-x)^{k+1}}=\sum_{n=0}^{+\infty}\binom{n+k}{k}x^n$.`]
      ] },
    { type: "thm", titre: T`Un polynôme en $n$ sur une factorielle`, colle: T`le calcul de $\sum\frac{P(n)}{n!}x^n$ pour un polynôme $P$`,
      enonce: T`Soit $P$ un polynôme de degré $d$. Il existe un polynôme $Q$ de degré $d$ tel que, pour tout réel $x$, $\sum_{n=0}^{+\infty}\frac{P(n)}{n!}x^n=Q(x)\,e^x$. Pour $P=X(X-1)\cdots(X-k+1)$, $Q(x)=x^k$.`,
      demo: [
        [T`Traite d'abord $P=X(X-1)\cdots(X-k+1)$.`, T`$\frac{n(n-1)\cdots(n-k+1)}{n!}=\frac{1}{(n-k)!}$ si $n\geqslant k$, et $0$ sinon. La somme est $x^ke^x$.`, T`Soit $P_k=X(X-1)\cdots(X-k+1)$, avec $P_0=1$. Si $n<k$, $P_k(n)=0$. Si $n\geqslant k$, $\frac{P_k(n)}{n!}=\frac{1}{(n-k)!}$. Donc $\sum_{n=0}^{+\infty}\frac{P_k(n)}{n!}x^n=\sum_{n=k}^{+\infty}\frac{x^n}{(n-k)!}=x^ke^x$.`],
        [T`Et pour $P$ quelconque ?`, T`$(P_0,P_1,\ldots,P_d)$ est une base des polynômes de degré au plus $d$ : on décompose $P$.`, T`Les polynômes $P_0,\ldots,P_d$ sont de degrés $0,1,\ldots,d$ : ils forment une base des polynômes de degré au plus $d$. On écrit $P=c_0P_0+\cdots+c_dP_d$, avec $c_d\neq0$ car $P$ est de degré $d$. Par linéarité, la somme vaut $\left(c_0+c_1x+\cdots+c_dx^d\right)e^x$.`]
      ] },
    { type: "prop", titre: "Reconnaître le bon outil", items: [
      T`<strong>$n$ au numérateur</strong> : on dérive. $\sum nx^n=\frac{x}{(1-x)^2}$, et $\sum n^2x^n=\frac{x(1+x)}{(1-x)^3}$.`,
      T`<strong>$n+a$ au dénominateur</strong> : on multiplie par $x^a$, puis on intègre.`,
      T`<strong>Un produit au dénominateur</strong>, comme $n(n+1)$ : éléments simples.`,
      T`<strong>Factorielles</strong> : on cherche $e^x$, $\mathrm{ch}$, $\mathrm{sh}$, $\cos$ ou $\sin$. <strong>Puissances paires seulement</strong> : on pose $x=\sqrt t$ si $t>0$, et $x=\sqrt{-t}$ si $t<0$.`
    ] },
    { type: "methode", titre: "Calculer une somme numérique",
      texte: T`On introduit une variable $x$, on calcule la somme de la série entière, puis on remplace $x$ par la valeur voulue, après avoir vérifié qu'elle est dans l'intervalle ouvert.`,
      exemple: T`Calculer $\sum_{n=1}^{+\infty}\frac{n^2+1}{3^n}$.`,
      etapes: [
        ["Introduire x", T`Pour $|x|<1$, soit $S(x)=\sum_{n=1}^{+\infty}(n^2+1)x^n$. On cherche $S\left(\frac13\right)$.`],
        ["Décomposer", T`$n^2=n(n-1)+n$. $\sum n(n-1)x^n=\frac{2x^2}{(1-x)^3}$, $\sum nx^n=\frac{x}{(1-x)^2}$ et $\sum_{n\geqslant1}x^n=\frac{x}{1-x}$.`],
        [T`Remplacer par $\frac13$`, T`$\frac{2/9}{8/27}=\frac34$, $\frac{1/3}{4/9}=\frac34$ et $\frac{1/3}{2/3}=\frac12$. La somme vaut $\frac34+\frac34+\frac12=2$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier d'où part la somme", T`$\sum_{n\geqslant0}x^n=\frac{1}{1-x}$, mais $\sum_{n\geqslant1}x^n=\frac{x}{1-x}$. Vérifie toujours le premier terme.`],
      [T`Écrire $\sum\frac{n^2}{n!}=\sum\frac{n}{(n-1)!}$ et s'arrêter`, T`Il faut encore écrire $n=(n-1)+1$, ou partir de $n^2=n(n-1)+n$. La somme vaut $2e$.`],
      [T`Diviser par $x$ sans exclure $0$`, T`$\sum_{n=0}^{+\infty}\frac{x^n}{n+1}=-\frac{\ln(1-x)}{x}$ seulement si $x\neq0$. En $0$, la somme vaut $1$.`]
    ] }
  ],
  atoi: T`Calcule $\sum_{n=1}^{+\infty}\frac{x^n}{n(n+1)}$ pour $0<|x|<1$. Quelle valeur obtiens-tu quand $x\to1$ ? Est-ce normal ?`
},
/* ================================================================== 27.10 */
{
  id: "entieres-complexes", num: "27.10", titre: "Avec une variable complexe", court: "Variable complexe", duree: 40,
  accroche: T`Remplace $x$ par un nombre complexe, et regarde les sommes partielles : elles dessinent un chemin dans le plan. Pour l'exponentielle, il s'enroule et s'arrête toujours. Pour la série géométrique, il spirale vers $\frac{1}{1-z}$, ou s'enfuit dès que l'on touche le cercle.`,
  avant: [["Rayon de convergence", "rayon-convergence"], ["Somme et produit de séries entières", "operations-entieres"], ["Exponentielle complexe", "exp-complexe"]],
  vignette: "spiraleentfig",
  blocs: [
    { type: "def", titre: "Deux séries entières complexes", figure: "spiraleentfig",
      texte: T`Une fonction $f$ de la variable complexe est <strong>développable en série entière</strong> sur le disque $|z|<r$ si elle y est égale à la somme d'une série entière $\sum a_nz^n$. Deux exemples à connaître :`,
      formule: T`\frac{1}{1-z}=\sum_{n=0}^{+\infty}z^n\ \text{ pour }|z|<1,\qquad e^z=\sum_{n=0}^{+\infty}\frac{z^n}{n!}\ \text{ pour }z\in\mathbb{C}`,
      suite: T`La première vient de $1+z+\cdots+z^n=\frac{1-z^{n+1}}{1-z}$, avec $z^{n+1}\to0$ quand $|z|<1$. La figure trace les sommes partielles, reliées dans l'ordre.` },
    { type: "thm", titre: "L'exponentielle par sa série", colle: T`$\exp(z+w)=\exp(z)\exp(w)$ à partir de la série, et $\exp(i\theta)=\cos\theta+i\sin\theta$`,
      enonce: T`On pose $E(z)=\sum_{n=0}^{+\infty}\frac{z^n}{n!}$ pour $z\in\mathbb{C}$. Alors $E(z+w)=E(z)E(w)$ pour tous complexes $z$ et $w$, et $E(i\theta)=\cos\theta+i\sin\theta$ pour tout réel $\theta$. Donc $E(a+ib)=e^a(\cos b+i\sin b)=e^{a+ib}$.`,
      demo: [
        [T`Les deux séries convergent absolument. Calcule le terme général de leur produit de Cauchy.`, T`$\sum_{k=0}^{n}\frac{z^k}{k!}\times\frac{w^{n-k}}{(n-k)!}=\frac{1}{n!}\sum_{k=0}^{n}\binom nkz^kw^{n-k}=\frac{(z+w)^n}{n!}$.`, T`Les séries $\sum\frac{z^n}{n!}$ et $\sum\frac{w^n}{n!}$ convergent absolument. Le terme général de leur produit de Cauchy est $\sum_{k=0}^{n}\frac{z^kw^{n-k}}{k!(n-k)!}=\frac{1}{n!}\sum_{k=0}^{n}\binom nkz^kw^{n-k}$. D'après la formule du binôme, c'est $\frac{(z+w)^n}{n!}$. Donc $E(z)E(w)=E(z+w)$.`],
        [T`Sépare les termes pairs et impairs de $E(i\theta)$.`, T`$i^{2p}=(-1)^p$ et $i^{2p+1}=(-1)^pi$ : on reconnaît $\cos\theta$ et $i\sin\theta$.`, T`$(i\theta)^{2p}=(-1)^p\theta^{2p}$ et $(i\theta)^{2p+1}=i(-1)^p\theta^{2p+1}$. En séparant les termes pairs et les termes impairs, $E(i\theta)=\sum_{p=0}^{+\infty}\frac{(-1)^p\theta^{2p}}{(2p)!}+i\sum_{p=0}^{+\infty}\frac{(-1)^p\theta^{2p+1}}{(2p+1)!}=\cos\theta+i\sin\theta$.`]
      ] },
    { type: "thm", fil: ["mp"], titre: "Continuité sur le disque ouvert", colle: "la convergence normale sur tout disque fermé, et la continuité sur le disque ouvert",
      enonce: T`Soit $R>0$ le rayon de $\sum a_nz^n$. La série converge normalement sur tout disque fermé $|z|\leqslant r$, avec $r<R$, et sa somme est continue sur le disque ouvert $|z|<R$.`,
      demo: [
        [T`Majore $|a_nz^n|$ sur le disque $|z|\leqslant r$.`, T`$|a_nz^n|\leqslant|a_n|r^n$, terme d'une série convergente.`, T`Soit $0\leqslant r<R$. Pour $|z|\leqslant r$, $|a_nz^n|\leqslant|a_n|r^n$, et $\sum|a_n|r^n$ converge car $r<R$ : la convergence est normale sur le disque fermé de rayon $r$.`],
        [T`Pourquoi cela suffit-il pour la continuité en un point $z_0$ ?`, T`On choisit $r$ avec $|z_0|<r<R$ : la somme est continue sur un disque qui contient un voisinage de $z_0$.`, T`Soit $|z_0|<R$ et $r$ tel que $|z_0|<r<R$. Les fonctions $z\mapsto a_nz^n$ sont continues, et la convergence est uniforme sur le disque fermé de rayon $r$ : la somme y est continue. Ce disque contient un voisinage de $z_0$ : la somme est continue en $z_0$.`]
      ] },
    { type: "thm", fil: ["pc", "psi"], admis: true, titre: "Continuité sur le disque ouvert",
      enonce: T`La somme d'une série entière de rayon $R>0$ est continue sur le disque ouvert $|z|<R$.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Retrouver un coefficient avec une intégrale", colle: "la formule intégrale donnant les coefficients d'une série entière",
      enonce: T`Soit $S$ la somme de $\sum a_nz^n$, de rayon $R>0$, et $0<r<R$. Pour tout $n\in\mathbb{N}$, $a_nr^n=\frac{1}{2\pi}\int_0^{2\pi}S(re^{i\theta})\,e^{-in\theta}\,\mathrm{d}\theta$.`,
      note: T`Résultat classique, hors du programme : on le redémontre à chaque fois.`,
      demo: [
        [T`Écris $S(re^{i\theta})e^{-in\theta}$ comme une série de fonctions de $\theta$. Converge-t-elle normalement ?`, T`$\sum_ka_kr^ke^{i(k-n)\theta}$ : la norme du terme général est $|a_k|r^k$. Oui.`, T`Pour tout $\theta\in[0\,;\,2\pi]$, $S(re^{i\theta})e^{-in\theta}=\sum_{k=0}^{+\infty}a_kr^ke^{i(k-n)\theta}$. Le module du terme général est $|a_k|r^k$, qui ne dépend pas de $\theta$, et $\sum|a_k|r^k$ converge : la convergence est normale sur $[0\,;\,2\pi]$.`],
        [T`Intègre terme à terme. Que vaut $\int_0^{2\pi}e^{i(k-n)\theta}\,\mathrm{d}\theta$ ?`, T`$2\pi$ si $k=n$, et $0$ sinon.`, T`Les termes sont continus : on intègre terme à terme sur ce segment. Or $\int_0^{2\pi}e^{i(k-n)\theta}\,\mathrm{d}\theta$ vaut $2\pi$ si $k=n$, et $0$ sinon. Il reste $2\pi\,a_nr^n$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$e^{\overline z}=\overline{e^z}$, car les coefficients $\frac{1}{n!}$ sont réels. De même, $|e^z|=e^{\mathrm{Re}(z)}$.`,
      T`En posant $z=re^{i\theta}$ et en prenant la partie réelle ou imaginaire, on calcule des sommes de cosinus et de sinus.`,
      T`Le rayon de convergence d'un développement est souvent la distance de $0$ au point complexe le plus proche où la fonction pose problème : $i$ pour $\frac{1}{1+z^2}$.`
    ] },
    { type: "methode", titre: "Calculer une somme de cosinus",
      texte: T`On reconnaît la partie réelle d'une série entière complexe, on calcule sa somme, puis on multiplie par le conjugué du dénominateur.`,
      exemple: T`Pour $\theta\in\mathbb{R}$, calculer $\sum_{n=0}^{+\infty}\frac{\cos(n\theta)}{2^n}$.`,
      etapes: [
        ["Passer aux complexes", T`$\frac{\cos(n\theta)}{2^n}$ est la partie réelle de $z^n$, avec $z=\frac{e^{i\theta}}{2}$ et $|z|=\frac12<1$.`],
        ["Sommer", T`$\sum_{n=0}^{+\infty}z^n=\frac{1}{1-\frac{e^{i\theta}}{2}}=\frac{2}{2-e^{i\theta}}$.`],
        ["Prendre la partie réelle", T`$\frac{2(2-e^{-i\theta})}{|2-e^{i\theta}|^2}$, avec $|2-e^{i\theta}|^2=5-4\cos\theta$. La somme vaut $\frac{4-2\cos\theta}{5-4\cos\theta}$. En $\theta=0$, on retrouve $2$.`]
      ] },
    { type: "pieges", items: [
      ["Écrire une inégalité entre complexes", T`On compare des modules : $|z|<1$, jamais $z<1$.`],
      ["Oublier que les parties réelles s'additionnent, mais ne se multiplient pas", T`La partie réelle d'une somme est la somme des parties réelles. Pour un produit ou un quotient, c'est faux.`],
      ["Conclure sur le cercle", T`Pour $|z|=1$, $z^n$ ne tend pas vers $0$ : $\sum z^n$ diverge en tout point du cercle, même si $\frac{1}{1-z}$ a un sens quand $z\neq1$.`]
    ] }
  ],
  atoi: T`Pour $\theta\in\mathbb{R}$, calcule $\sum_{n=0}^{+\infty}\frac{\cos(n\theta)}{n!}$ et $\sum_{n=0}^{+\infty}\frac{\sin(n\theta)}{n!}$. Vérifie pour $\theta=0$ et pour $\theta=\pi$.`
}
];
