"use strict";
/* Fiches de cours du chapitre 30 (deuxième année) : espérance, variance, loi faible des grands nombres, fonctions génératrices. Format décrit en tête de cours-suites.js.
   Toutes les filières. Transfert, linéarité et comparaison : énoncés sans démonstration (hors programme en PT). La notion de famille sommable est hors programme en PT.
   Convergence normale : blocs réservés à MP, PC et PSI. La somme d'un nombre aléatoire de variables (30.10) n'est pas citée : classique, démontrée ici.
   Hors programme partout : espérance conditionnelle, modes de convergence, loi forte des grands nombres. */
const COURS_ESPERANCE2 = [
/* ================================================================== 30.1 */
{
  id: "esperance-discrete", num: "30.1", titre: "Espérance d'une variable discrète", court: "Espérance", duree: 40,
  accroche: T`Lancer une pièce jusqu'au premier pile : combien de lancers en moyenne ? Deux. La question a pourtant une infinité de réponses possibles, et il faut les additionner toutes. Parfois la somme explose : certaines attentes, qui finissent presque sûrement, ont une durée moyenne infinie.`,
  avant: [["Espérance", "esperance"], ["Variables aléatoires discrètes", "loi-discrete"], ["Convergence absolue", "convergence-absolue"]],
  vignette: "cumulfig",
  blocs: [
    { type: "def", titre: "Espérance finie", figure: "cumulfig",
      texte: T`Soit $X$ une variable aléatoire discrète réelle. On dit que $X$ est <strong>d'espérance finie</strong> si la somme des $|x|\,P(X=x)$, pour $x\in X(\Omega)$, est finie. On pose alors`,
      formule: T`E(X)=\sum_{x\in X(\Omega)}x\,P(X=x)`,
      suite: T`La convergence absolue garantit que le résultat ne dépend pas de l'ordre des valeurs. Sur la figure, compare la vitesse à laquelle les sommes se stabilisent, ou non.` },
    { type: "prop", titre: "À connaître", items: [
      T`Une variable qui ne prend qu'un nombre fini de valeurs, ou qui est <strong>bornée</strong>, est d'espérance finie.`,
      T`Si $X$ est à valeurs dans $\mathbb{N}$, on étudie la série à termes positifs $\sum n\,P(X=n)$.`,
      T`L'espérance ne dépend que de la <strong>loi</strong> : si $X\sim Y$, alors $E(X)=E(Y)$.`
    ] },
    { type: "prop", fil: ["mp", "pc", "psi"], titre: "Variables positives, familles sommables", items: [
      T`Si $X$ est à valeurs positives, $E(X)$ a toujours un sens dans $[0\,;\,+\infty]$. Dire que $X$ est d'espérance finie, c'est écrire $E(X)<+\infty$.`,
      T`Dans le cas général, $X$ est d'espérance finie si et seulement si la famille $\big(x\,P(X=x)\big)$ est sommable. La définition s'étend aux valeurs complexes.`
    ] },
    { type: "thm", titre: "Espérance d'une loi géométrique", colle: T`l'espérance d'une loi géométrique`,
      enonce: T`Si $X\sim\mathcal{G}(p)$, avec $p\in{]}0\,;\,1[$, alors $X$ est d'espérance finie et $E(X)=\frac1p$.`,
      demo: [
        [T`Quelle série faut-il étudier ? Quelle série entière reconnais-tu ?`, T`$\sum n\,p\,q^{n-1}$, avec $q=1-p$ : à $p$ près, c'est la dérivée de $\frac{1}{1-x}$ en $q$.`, T`On pose $q=1-p\in{]}0\,;\,1[$. Tout est positif, et $\sum_{n\geqslant1}n\,P(X=n)=p\sum_{n\geqslant1}n\,q^{n-1}$. La série entière $\sum x^n$ a pour rayon $1$ : on peut la dériver terme à terme sur $]-1\,;\,1[$.`],
        [T`Calcule la somme.`, T`$\sum_{n=1}^{+\infty}n\,x^{n-1}=\frac{1}{(1-x)^2}$, donc $E(X)=\frac{p}{(1-q)^2}=\frac1p$.`, T`Pour $|x|<1$, $\sum_{n=1}^{+\infty}n\,x^{n-1}=\frac{1}{(1-x)^2}$. Avec $x=q$, la série converge, et $E(X)=\frac{p}{(1-q)^2}=\frac{p}{p^2}=\frac1p$.`]
      ] },
    { type: "thm", titre: "Espérance d'une loi de Poisson", colle: T`l'espérance d'une loi de Poisson`,
      enonce: T`Si $X\sim\mathcal{P}(\lambda)$, avec $\lambda>0$, alors $X$ est d'espérance finie et $E(X)=\lambda$.`,
      demo: [
        [T`Simplifie $n\,P(X=n)$ pour $n\geqslant1$.`, T`$n\,e^{-\lambda}\frac{\lambda^n}{n!}=\lambda\,e^{-\lambda}\frac{\lambda^{n-1}}{(n-1)!}$.`, T`Le terme $n=0$ est nul. Pour $n\geqslant1$, $n\,P(X=n)=n\,e^{-\lambda}\frac{\lambda^n}{n!}=\lambda\,e^{-\lambda}\frac{\lambda^{n-1}}{(n-1)!}$.`],
        [T`Conclus.`, T`On reconnaît la série de $e^\lambda$ : $E(X)=\lambda\,e^{-\lambda}\,e^\lambda=\lambda$.`, T`La série $\sum_{n\geqslant1}\frac{\lambda^{n-1}}{(n-1)!}$ converge et a pour somme $e^\lambda$. Donc $X$ est d'espérance finie, et $E(X)=\lambda\,e^{-\lambda}\,e^\lambda=\lambda$.`]
      ] },
    { type: "methode", titre: "Calculer une espérance",
      texte: T`On vérifie d'abord la convergence de $\sum|x|\,P(X=x)$. On calcule ensuite, avec une série géométrique, exponentielle ou télescopique.`,
      exemple: T`$X$ est à valeurs dans $\mathbb{N}^*$ et $P(X=n)=\frac{4}{n(n+1)(n+2)}$. Calculer $E(X)$.`,
      etapes: [
        ["Convergence", T`$n\,P(X=n)=\frac{4}{(n+1)(n+2)}\sim\frac{4}{n^2}$ : la série converge, $X$ est d'espérance finie.`],
        ["Télescopage", T`$\frac{1}{(n+1)(n+2)}=\frac{1}{n+1}-\frac{1}{n+2}$, donc $\sum_{n=1}^{+\infty}\frac{1}{(n+1)(n+2)}=\frac12$.`],
        ["Conclure", T`$E(X)=4\times\frac12=2$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier de vérifier l'existence", T`Si $P(X=n)=\frac{1}{n(n+1)}$ pour $n\geqslant1$, alors $n\,P(X=n)=\frac{1}{n+1}$ : la série diverge. $X$ prend pourtant une valeur finie à chaque essai.`],
      ["Croire que l'espérance est la valeur la plus probable", T`Pour un dé, on attend le premier $6$ pendant $6$ lancers en moyenne. Mais le rang le plus probable est $1$.`],
      ["Confondre « valeurs bornées » et « probabilités bornées »", T`Toutes les probabilités sont au plus $1$. Cela ne donne jamais une espérance finie.`]
    ] }
  ],
  atoi: T`$X$ est à valeurs dans $\mathbb{N}^*$, avec $P(X=n)=\frac{2}{3^n}$. Calcule $E(X)$. Les variables $Y=2^X$ et $Z=3^X$ sont-elles d'espérance finie ? Si oui, calcule-la.`
},
/* ================================================================== 30.2 */
{
  id: "esperance-queue", num: "30.2", titre: "Calculer une espérance avec les queues", court: "Par les queues", duree: 35,
  accroche: T`Pour connaître le nombre total de marches d'un escalier en escargot, on peut compter étage par étage. Pour une variable à valeurs entières, c'est pareil : au lieu de ranger les cas par valeur, on les empile. L'espérance devient une somme de probabilités, souvent plus simple que la loi elle-même.`,
  avant: [["Espérance d'une variable discrète", "esperance-discrete"], ["Ensembles dénombrables, sommes infinies", "denombrable"], ["La loi géométrique", "loi-geometrique"]],
  vignette: "etagesfig",
  blocs: [
    { type: "def", titre: "Deux façons de découper la même surface", figure: "etagesfig",
      texte: T`Soit $X$ à valeurs dans $\mathbb{N}$. La figure place des rectangles de hauteur $n$ et de largeur $P(X=n)$ : la surface totale est $E(X)$. On peut aussi la découper en étages. L'étage numéro $k$ a pour hauteur $1$, et pour largeur`,
      formule: T`P(X\geqslant k)=\sum_{n=k}^{+\infty}P(X=n)`,
      suite: T`Les probabilités $P(X\geqslant k)$, ou $P(X>k)$, s'appellent les <strong>queues</strong> de la loi.` },
    { type: "thm", titre: "L'espérance est la somme des queues", colle: T`$E(X)=\sum_{n=1}^{+\infty}P(X\geqslant n)$ pour $X$ à valeurs dans $\mathbb{N}$`,
      enonce: T`Soit $X$ à valeurs dans $\mathbb{N}$. $X$ est d'espérance finie si et seulement si $\sum P(X\geqslant n)$ converge. Dans ce cas, $E(X)=\sum_{n=1}^{+\infty}P(X\geqslant n)$.`,
      demo: [
        [T`Écris $n\,P(X=n)$ comme une somme de termes tous égaux.`, T`$n\,P(X=n)=\sum_{k=1}^{n}P(X=n)$.`, T`Pour $n\geqslant1$, $n\,P(X=n)=\sum_{k=1}^{n}P(X=n)$. La somme des $n\,P(X=n)$ est donc la somme des $P(X=n)$ sur tous les couples $(k,n)$ d'entiers tels que $1\leqslant k\leqslant n$.`],
        [T`Tout est positif. Change l'ordre de sommation.`, T`À $k$ fixé, $n$ décrit les entiers à partir de $k$ : on obtient $\sum_{n=k}^{+\infty}P(X=n)=P(X\geqslant k)$.`, T`Tous les termes sont positifs : on peut sommer d'abord sur $n$, à $k$ fixé. On obtient $\sum_{n=k}^{+\infty}P(X=n)=P(X\geqslant k)$.`],
        [T`Conclus.`, T`Les deux sommes sont égales, finies ou non.`, T`Ainsi, $\sum_{n=1}^{+\infty}n\,P(X=n)=\sum_{k=1}^{+\infty}P(X\geqslant k)$, les deux membres étant finis ou infinis en même temps.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Comme $P(X\geqslant n)=P(X>n-1)$, on a aussi $E(X)=\sum_{n=0}^{+\infty}P(X>n)$ : avec « $>$ », la somme commence à $0$.`,
      T`<strong>Loi géométrique.</strong> $P(X>n)=q^n$, donc $E(X)=\sum_{n=0}^{+\infty}q^n=\frac{1}{1-q}=\frac1p$. Une ligne suffit.`,
      T`<strong>Minimum.</strong> Si $X$ et $Y$ sont indépendantes, $P\big(\min(X,Y)\geqslant n\big)=P(X\geqslant n)\,P(Y\geqslant n)$.`,
      T`<strong>Maximum.</strong> $\min(X,Y)+\max(X,Y)=X+Y$ : on déduit l'espérance de l'un de celle de l'autre.`
    ] },
    { type: "thm", titre: "Les queues d'une variable d'espérance finie", colle: T`$n\,P(X\geqslant n)\to0$ quand $X$ est d'espérance finie`,
      enonce: T`Soit $X$ à valeurs dans $\mathbb{N}$, d'espérance finie. Alors $n\,P(X\geqslant n)\to0$ quand $n\to+\infty$.`,
      demo: [
        [T`Dans $P(X\geqslant n)$, quelles valeurs prend $X$ ? Compare $n$ à ces valeurs.`, T`Des entiers $k\geqslant n$ : $n\,P(X=k)\leqslant k\,P(X=k)$.`, T`$n\,P(X\geqslant n)=\sum_{k=n}^{+\infty}n\,P(X=k)\leqslant\sum_{k=n}^{+\infty}k\,P(X=k)$, car $k\geqslant n$ dans chaque terme.`],
        [T`Que représente la dernière somme ?`, T`Le reste d'une série convergente : elle tend vers $0$.`, T`La dernière somme est le reste de la série convergente $\sum k\,P(X=k)$ : elle tend vers $0$. Par encadrement, $n\,P(X\geqslant n)\to0$.`]
      ] },
    { type: "methode", titre: "L'espérance d'un maximum",
      texte: T`Pour un minimum, un maximum ou un temps d'attente, les queues sont plus simples que la loi. On calcule $P(X>n)$, on somme à partir de $n=0$.`,
      exemple: T`$X$ et $Y$ sont indépendantes, de loi $\mathcal{G}(p)$. Calculer $E\big(\max(X,Y)\big)$.`,
      etapes: [
        ["Le minimum", T`$P\big(\min(X,Y)>n\big)=q^n\times q^n=(q^2)^n$, donc $E\big(\min(X,Y)\big)=\sum_{n=0}^{+\infty}(q^2)^n=\frac{1}{1-q^2}$.`],
        ["La somme", T`$\min(X,Y)+\max(X,Y)=X+Y$, donc $E(\min)+E(\max)=\frac2p$.`],
        ["Conclure", T`$E\big(\max(X,Y)\big)=\frac2p-\frac{1}{1-q^2}$. Pour deux pièces équilibrées, on trouve $4-\frac43=\frac83$ : moins du double de $2$.`]
      ] },
    { type: "pieges", items: [
      ["Commencer au mauvais indice", T`$\sum_{n=0}^{+\infty}P(X\geqslant n)=E(X)+1$, car $P(X\geqslant0)=1$.`],
      ["Oublier que X est à valeurs entières", T`Si $X=\frac12$ toujours, $\sum_{n=1}^{+\infty}P(X\geqslant n)=0$, et pourtant $E(X)=\frac12$.`],
      [T`Croire que $n\,P(X\geqslant n)\to0$ suffit`, T`C'est une condition nécessaire. Avec $P(X\geqslant n)=\frac{1}{n\,(1+\ln n)}$, elle est vérifiée, et la série des queues diverge.`]
    ] }
  ],
  atoi: T`$X$ et $Y$ sont indépendantes, de loi $\mathcal{G}\left(\frac12\right)$. Soit $M$ le plus petit des deux nombres. Calcule $P(M\geqslant n)$, puis $E(M)$. Quelle loi suit $M$ ?`
},
/* ================================================================== 30.3 */
{
  id: "transfert-discret", num: "30.3", titre: "Transfert, linéarité, comparaison", court: "Règles de calcul", duree: 40,
  accroche: T`Combien coûte en moyenne une facture qui dépend d'un nombre aléatoire de pannes ? Inutile de chercher la loi du montant : la loi du nombre de pannes suffit. Avec trois règles, on calcule presque toutes les espérances sans jamais écrire de nouvelle loi.`,
  avant: [["Espérance", "esperance"], ["Espérance d'une variable discrète", "esperance-discrete"], ["Variables indépendantes, suites infinies", "suites-independantes"]],
  vignette: "transfertfig",
  blocs: [
    { type: "thm", admis: true, titre: "Formule de transfert",
      enonce: T`Soit $X$ une variable aléatoire discrète, et $f$ une fonction à valeurs réelles définie sur $X(\Omega)$. La variable $f(X)$ est d'espérance finie si et seulement si la somme des $|f(x)|\,P(X=x)$ est finie. Dans ce cas, $E\big(f(X)\big)=\sum_{x\in X(\Omega)}f(x)\,P(X=x)$.`,
      note: T`La formule vaut aussi pour un couple : $E\big(f(X,Y)\big)$ est la somme des $f(x,y)\,P(X=x,Y=y)$. L'idée de la démonstration, qui n'est pas demandée : on regroupe par paquets les $x$ qui ont la même image.` },
    { type: "def", titre: "Voir le transfert", figure: "transfertfig",
      texte: T`On garde les probabilités de $X$, et on remplace chaque valeur $x$ par $f(x)$. La figure trace, pour une loi de Poisson, les nombres`,
      formule: T`f(n)\,P(X=n)`,
      suite: T`Leur somme est $E\big(f(X)\big)$. Quand $f$ grandit vite, les valeurs rares pèsent plus lourd : la bosse se déplace vers la droite.` },
    { type: "thm", admis: true, titre: "Linéarité et comparaison",
      enonce: T`Soit $X$ et $Y$ d'espérance finie, et $a,b$ réels. Alors $aX+bY$ est d'espérance finie et $E(aX+bY)=a\,E(X)+b\,E(Y)$. Si $|X|\leqslant Y$ et si $Y$ est d'espérance finie, alors $X$ est d'espérance finie.`,
      note: T`Aucune indépendance n'est nécessaire pour la linéarité. Comme en première année, elle évite presque toujours de chercher la loi d'une somme.` },
    { type: "thm", titre: "Positivité, croissance, inégalité triangulaire", colle: T`la croissance de l'espérance et l'inégalité $|E(X)|\leqslant E(|X|)$`,
      enonce: T`Soit $X$ et $Y$ d'espérance finie. Si $X\geqslant0$, alors $E(X)\geqslant0$. Si $X\leqslant Y$, alors $E(X)\leqslant E(Y)$. Enfin, $|E(X)|\leqslant E(|X|)$.`,
      demo: [
        [T`Traite d'abord $X\geqslant0$, puis $X\leqslant Y$.`, T`$E(X)$ est une somme de termes positifs. Ensuite, $Y-X\geqslant0$ et $E(Y-X)=E(Y)-E(X)$.`, T`Si $X\geqslant0$, tous les termes $x\,P(X=x)$ sont positifs, donc $E(X)\geqslant0$. Si $X\leqslant Y$, la variable $Y-X$ est positive. Par linéarité, $E(Y)-E(X)=E(Y-X)\geqslant0$.`],
        [T`Encadre $X$ avec $|X|$.`, T`$-|X|\leqslant X\leqslant|X|$, donc $-E(|X|)\leqslant E(X)\leqslant E(|X|)$.`, T`$|X|$ est d'espérance finie, d'après la formule de transfert et la définition. Comme $-|X|\leqslant X\leqslant|X|$, la croissance donne $-E(|X|)\leqslant E(X)\leqslant E(|X|)$, c'est-à-dire $|E(X)|\leqslant E(|X|)$.`]
      ] },
    { type: "thm", titre: "Produit de variables indépendantes", colle: T`$E(XY)=E(X)\,E(Y)$ pour deux variables discrètes indépendantes`,
      enonce: T`Soit $X$ et $Y$ <strong>indépendantes</strong> et d'espérance finie. Alors $XY$ est d'espérance finie, et $E(XY)=E(X)\,E(Y)$.`,
      demo: [
        [T`Pour montrer que $XY$ est d'espérance finie, quelle somme faut-il étudier ?`, T`La somme des $|xy|\,P(X=x,Y=y)$. Par indépendance, c'est $E(|X|)\,E(|Y|)$, qui est finie.`, T`D'après la formule de transfert pour le couple $(X,Y)$, on étudie la somme des $|xy|\,P(X=x,Y=y)$. Par indépendance, chaque terme vaut $|x|\,P(X=x)\times|y|\,P(Y=y)$. Tout est positif : la somme est le produit $E(|X|)\,E(|Y|)$, qui est fini.`],
        [T`Refais le calcul sans les valeurs absolues.`, T`La convergence absolue permet le même calcul : $E(XY)=E(X)\,E(Y)$.`, T`La convergence étant absolue, on peut refaire le même calcul sans les valeurs absolues : $E(XY)$ est la somme des $x\,P(X=x)\times y\,P(Y=y)$, donc $E(XY)=E(X)\,E(Y)$.`]
      ] },
    { type: "methode", titre: "Calculer E(f(X)) avec une série connue",
      texte: T`On écrit la formule de transfert, on vérifie la convergence absolue, et on fait apparaître un développement usuel.`,
      exemple: T`$X\sim\mathcal{P}(\lambda)$. Calculer $E\left(\frac{1}{X+1}\right)$.`,
      etapes: [
        ["Existence", T`$0\leqslant\frac{1}{X+1}\leqslant1$ : la variable est bornée, donc d'espérance finie.`],
        ["Transfert", T`$E\left(\frac{1}{X+1}\right)=e^{-\lambda}\sum_{n=0}^{+\infty}\frac{1}{n+1}\times\frac{\lambda^n}{n!}=e^{-\lambda}\sum_{n=0}^{+\infty}\frac{\lambda^n}{(n+1)!}$.`],
        ["Reconnaître", T`$\sum_{n=0}^{+\infty}\frac{\lambda^{n+1}}{(n+1)!}=e^\lambda-1$, donc $E\left(\frac{1}{X+1}\right)=\frac{1-e^{-\lambda}}{\lambda}$.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $E\big(f(X)\big)=f\big(E(X)\big)$`, T`C'est vrai si $f$ est affine. En général, c'est faux : $E\left(\frac{1}{X+1}\right)$ n'est pas $\frac{1}{\lambda+1}$.`],
      ["Multiplier sans indépendance", T`$E(X\times X)$ n'est pas $E(X)^2$ : une variable n'est pas indépendante d'elle-même.`],
      ["Séparer une somme sans vérifier", T`$E(X-Y)=E(X)-E(Y)$ demande que $X$ <strong>et</strong> $Y$ soient d'espérance finie.`]
    ] }
  ],
  atoi: T`$X\sim\mathcal{P}(\lambda)$. Calcule $E(2^X)$, puis $E(X\,2^X)$. Compare $E(2^X)$ et $2^{E(X)}$ pour $\lambda=1$.`
},
/* ================================================================== 30.4 */
{
  id: "variance-discrete", num: "30.4", titre: "Variance d'une variable discrète", court: "Variance", duree: 40,
  accroche: T`Deux standards téléphoniques reçoivent en moyenne cent appels par heure. Le premier en reçoit entre $80$ et $120$, presque toujours. Le second passe de $5$ à $400$. La moyenne ne dit rien de cette différence. La variance, si elle existe, la mesure.`,
  avant: [["Variance et écart type", "variance"], ["Transfert, linéarité, comparaison", "transfert-discret"], ["Dériver une série entière", "derivation-entiere"]],
  vignette: "dispersionfig",
  blocs: [
    { type: "def", titre: "Variance, écart type", figure: "dispersionfig",
      texte: T`Soit $X$ une variable réelle telle que $X^2$ soit d'espérance finie. On pose`,
      formule: T`V(X)=E\Big(\big(X-E(X)\big)^2\Big),\qquad\sigma(X)=\sqrt{V(X)}`,
      suite: T`Sur la figure, la bande va de $E(X)-\sigma(X)$ à $E(X)+\sigma(X)$. Pour une loi de Poisson, $\sigma=\sqrt\lambda$ : la bande s'élargit, mais moins vite que $\lambda$.` },
    { type: "thm", titre: "Existence et calcul", colle: T`si $X^2$ est d'espérance finie, $X$ l'est aussi et $V(X)=E(X^2)-E(X)^2$`,
      enonce: T`Si $X^2$ est d'espérance finie, alors $X$ est d'espérance finie, $V(X)$ existe, et $V(X)=E(X^2)-E(X)^2$.`,
      demo: [
        [T`Majore $|X|$ avec $X^2$.`, T`$(|X|-1)^2\geqslant0$ donne $|X|\leqslant\frac{1+X^2}{2}$.`, T`Comme $(|X|-1)^2\geqslant0$, on a $|X|\leqslant\frac{1+X^2}{2}$. La variable de droite est d'espérance finie, donc $X$ aussi, par comparaison.`],
        [T`Développe $\big(X-E(X)\big)^2$ avec $m=E(X)$.`, T`$X^2-2mX+m^2$ est une somme de variables d'espérance finie.`, T`Soit $m=E(X)$. $(X-m)^2=X^2-2mX+m^2$ est une combinaison de variables d'espérance finie : $V(X)$ existe.`],
        [T`Prends l'espérance.`, T`$V(X)=E(X^2)-2m^2+m^2=E(X^2)-m^2$.`, T`Par linéarité, $V(X)=E(X^2)-2m\,E(X)+m^2=E(X^2)-m^2$.`]
      ] },
    { type: "thm", titre: "Variance d'une loi géométrique", colle: T`la variance d'une loi géométrique`,
      enonce: T`Si $X\sim\mathcal{G}(p)$ et $q=1-p$, alors $V(X)=\frac{q}{p^2}$.`,
      demo: [
        [T`Pourquoi calculer $E\big(X(X-1)\big)$ plutôt que $E(X^2)$ ?`, T`$n(n-1)q^{n-2}$ est une dérivée seconde.`, T`Par transfert, $E\big(X(X-1)\big)=\sum_{n\geqslant2}n(n-1)\,p\,q^{n-1}=pq\sum_{n\geqslant2}n(n-1)\,q^{n-2}$. En dérivant deux fois $\frac{1}{1-x}=\sum x^n$ sur $]-1\,;\,1[$, on obtient $\sum_{n\geqslant2}n(n-1)x^{n-2}=\frac{2}{(1-x)^3}$. La série converge donc, et $E\big(X(X-1)\big)=\frac{2pq}{p^3}=\frac{2q}{p^2}$.`],
        [T`Reviens à $V(X)$.`, T`$V(X)=E\big(X(X-1)\big)+E(X)-E(X)^2=\frac{2q}{p^2}+\frac1p-\frac{1}{p^2}$.`, T`Comme $X^2=X(X-1)+X$, $V(X)=\frac{2q}{p^2}+\frac1p-\frac{1}{p^2}=\frac{2q+p-1}{p^2}=\frac{q}{p^2}$.`]
      ] },
    { type: "thm", titre: "Variance d'une loi de Poisson", colle: T`la variance d'une loi de Poisson`,
      enonce: T`Si $X\sim\mathcal{P}(\lambda)$, alors $V(X)=\lambda$.`,
      demo: [
        [T`Calcule $E\big(X(X-1)\big)$.`, T`$n(n-1)\frac{\lambda^n}{n!}=\lambda^2\frac{\lambda^{n-2}}{(n-2)!}$ : on trouve $\lambda^2$.`, T`Par transfert, $E\big(X(X-1)\big)=\sum_{n\geqslant2}n(n-1)\,e^{-\lambda}\frac{\lambda^n}{n!}=\lambda^2e^{-\lambda}\sum_{n\geqslant2}\frac{\lambda^{n-2}}{(n-2)!}=\lambda^2$.`],
        [T`Conclus.`, T`$V(X)=\lambda^2+\lambda-\lambda^2=\lambda$.`, T`$V(X)=E\big(X(X-1)\big)+E(X)-E(X)^2=\lambda^2+\lambda-\lambda^2=\lambda$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$V(aX+b)=a^2V(X)$. Si $\sigma(X)>0$, la variable $\frac{X-E(X)}{\sigma(X)}$ est centrée et réduite.`,
      T`$V(X)=0$ si et seulement si $X$ est <strong>presque sûrement</strong> constante.`,
      T`Pour des valeurs entières, $E\big(X(X-1)\big)$ est souvent plus simple que $E(X^2)$.`
    ] },
    { type: "methode", titre: "Reconnaître l'ordre des moments",
      texte: T`On étudie $\sum n\,P(X=n)$, puis $\sum n^2\,P(X=n)$. La seconde converge moins facilement que la première.`,
      exemple: T`$P(X=n)=\frac{c}{n^3}$ pour $n\geqslant1$. $X$ a-t-elle une espérance finie ? Une variance ?`,
      etapes: [
        ["Espérance", T`$n\,P(X=n)=\frac{c}{n^2}$ : la série converge, $X$ est d'espérance finie.`],
        ["Variance", T`$n^2\,P(X=n)=\frac cn$ : la série diverge, $X^2$ n'est pas d'espérance finie. $X$ n'a pas de variance.`],
        ["Retenir", T`« Variance » entraîne « espérance finie ». La réciproque est fausse.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $V(X)=\frac1p$ pour une loi géométrique`, T`$\frac1p$ est l'espérance. La variance est $\frac{1-p}{p^2}$ : pour un dé et $p=\frac16$, elle vaut $30$.`],
      ["Oublier le carré", T`$V(3X)=9\,V(X)$. Et $V(-X)=V(X)$ : une variance n'est jamais négative.`],
      ["Croire que toute variable a une variance", T`Une espérance finie ne suffit pas : il faut que $X^2$ soit d'espérance finie.`]
    ] }
  ],
  atoi: T`On lance une pièce équilibrée jusqu'au deuxième pile. $X$ est le nombre de lancers. Écris $X$ comme une somme de deux variables indépendantes de même loi. Calcule $E(X)$ et $V(X)$.`
},
/* ================================================================== 30.5 */
{
  id: "cauchy-schwarz-proba", num: "30.5", titre: "Cauchy-Schwarz et covariance", court: "Cauchy-Schwarz", duree: 40,
  accroche: T`Une espérance de produit ressemble à un produit scalaire. Les mêmes formules, la même inégalité, le même cas d'égalité : tout le chapitre 17 revient, avec du hasard à la place des flèches. En prime, un moyen de prouver qu'un événement a des chances de se produire.`,
  avant: [["Norme et inégalité de Cauchy-Schwarz", "cauchy-schwarz"], ["Covariance, variance d'une somme", "covariance"], ["Variance d'une variable discrète", "variance-discrete"]],
  vignette: "trinomefig",
  blocs: [
    { type: "def", titre: "Un trinôme toujours positif", figure: "trinomefig",
      texte: T`Soit $X$ et $Y$ telles que $X^2$ et $Y^2$ soient d'espérance finie. Pour tout réel $t$, $(tX+Y)^2$ est positive. Son espérance est un trinôme en $t$ :`,
      formule: T`E\big((tX+Y)^2\big)=t^2E(X^2)+2t\,E(XY)+E(Y^2)\geqslant0`,
      suite: T`Sur la figure, la parabole peut toucher l'axe, jamais le traverser. Fais varier le lien entre $X$ et $Y$.` },
    { type: "thm", titre: "Inégalité de Cauchy-Schwarz", colle: T`l'inégalité de Cauchy-Schwarz pour des variables aléatoires, avec le cas d'égalité`,
      enonce: T`Si $X^2$ et $Y^2$ sont d'espérance finie, alors $XY$ l'est aussi, et $E(XY)^2\leqslant E(X^2)\,E(Y^2)$. Il y a égalité si et seulement si $X=0$ presque sûrement, ou s'il existe un réel $t$ tel que $Y=tX$ presque sûrement.`,
      demo: [
        [T`Pourquoi $XY$ est-elle d'espérance finie ?`, T`$|XY|\leqslant\frac{X^2+Y^2}{2}$.`, T`Comme $(|X|-|Y|)^2\geqslant0$, on a $|XY|\leqslant\frac{X^2+Y^2}{2}$, qui est d'espérance finie. Par comparaison, $XY$ est d'espérance finie.`],
        [T`Si $E(X^2)>0$, que dire du discriminant de $t\mapsto E\big((tX+Y)^2\big)$ ? Et si $E(X^2)=0$ ?`, T`Le trinôme est positif : $4E(XY)^2-4E(X^2)E(Y^2)\leqslant0$. Si $E(X^2)=0$, $X$ est nulle presque sûrement, et les deux membres sont nuls.`, T`Si $E(X^2)=0$, alors $X=0$ presque sûrement, donc $XY=0$ presque sûrement : les deux membres sont nuls. Sinon, $t\mapsto t^2E(X^2)+2t\,E(XY)+E(Y^2)=E\big((tX+Y)^2\big)$ est un trinôme positif sur $\mathbb{R}$. Son discriminant est négatif ou nul : $E(XY)^2\leqslant E(X^2)\,E(Y^2)$.`],
        [T`Quand y a-t-il égalité, si $E(X^2)>0$ ?`, T`Le trinôme a une racine $t_0$ : $E\big((t_0X+Y)^2\big)=0$, donc $Y=-t_0X$ presque sûrement.`, T`Supposons $E(X^2)>0$. L'égalité équivaut à un discriminant nul, donc à l'existence de $t_0$ tel que $E\big((t_0X+Y)^2\big)=0$. Une variable positive d'espérance nulle est nulle presque sûrement : c'est équivalent à $Y=-t_0X$ presque sûrement.`]
      ] },
    { type: "thm", titre: "Covariance, variance d'une somme", colle: T`la variance d'une somme de variables discrètes`,
      enonce: T`Si $X^2$ et $Y^2$ sont d'espérance finie, $\mathrm{Cov}(X,Y)=E(XY)-E(X)\,E(Y)$ existe, $(X+Y)^2$ est d'espérance finie, et $V(X+Y)=V(X)+V(Y)+2\,\mathrm{Cov}(X,Y)$. Si $X_1,\ldots,X_n$ sont deux à deux indépendantes, $V(X_1+\cdots+X_n)=V(X_1)+\cdots+V(X_n)$.`,
      demo: [
        [T`Pourquoi tout existe-t-il ?`, T`$XY$ est d'espérance finie, et $(X+Y)^2=X^2+2XY+Y^2$.`, T`D'après le théorème précédent, $XY$ est d'espérance finie, donc la covariance existe. Et $(X+Y)^2=X^2+2XY+Y^2$ est une somme de variables d'espérance finie.`],
        [T`Développe $V(X+Y)$.`, T`$E\big((X+Y)^2\big)-\big(E(X)+E(Y)\big)^2$ : on regroupe.`, T`$V(X+Y)=E(X^2)+2E(XY)+E(Y^2)-\big(E(X)+E(Y)\big)^2=V(X)+V(Y)+2\big(E(XY)-E(X)\,E(Y)\big)$.`],
        [T`Et pour $n$ variables deux à deux indépendantes ?`, T`En développant, les covariances de deux variables différentes sont nulles.`, T`De la même façon, $V(X_1+\cdots+X_n)$ est la somme des $V(X_i)$ et des $2\,\mathrm{Cov}(X_i,X_j)$ pour $i<j$. Si $X_i$ et $X_j$ sont indépendantes, $E(X_iX_j)=E(X_i)\,E(X_j)$, donc leur covariance est nulle.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$|\mathrm{Cov}(X,Y)|\leqslant\sigma(X)\,\sigma(Y)$ : on applique l'inégalité aux variables centrées.`,
      T`Avec $Y=1$ : $E(X)^2\leqslant E(X^2)$. On retrouve $V(X)\geqslant0$.`,
      T`La covariance est bilinéaire et symétrique, et $\mathrm{Cov}(X,X)=V(X)$.`,
      T`Indépendantes entraîne décorrélées. La réciproque est fausse.`
    ] },
    { type: "methode", titre: "Prouver qu'une variable n'est pas trop souvent nulle",
      texte: T`Quand $X$ compte des objets, on veut minorer $P(X\geqslant1)$. L'espérance ne suffit pas : quelques valeurs énormes peuvent la gonfler. On écrit $X=X\times\mathbf{1}_{(X\neq0)}$, et on applique Cauchy-Schwarz.`,
      exemple: T`$X$ est à valeurs dans $\mathbb{N}$, avec $E(X)=5$ et $V(X)=5$. Minorer $P(X\geqslant1)$.`,
      etapes: [
        ["Écrire le produit", T`$E(X)=E\big(X\times\mathbf{1}_{(X\neq0)}\big)$.`],
        ["Appliquer l'inégalité", T`$E(X)^2\leqslant E(X^2)\,E\big(\mathbf{1}_{(X\neq0)}^2\big)=E(X^2)\,P(X\neq0)$.`],
        ["Conclure", T`$E(X^2)=5+5^2=30$, donc $P(X\geqslant1)\geqslant\frac{25}{30}=\frac56$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'hypothèse", T`Il faut que $X^2$ et $Y^2$ soient d'espérance finie. $X$ et $Y$ d'espérance finie ne suffisent pas pour que $XY$ le soit.`],
      ["Oublier le carré", T`$E(XY)\leqslant E(X^2)\,E(Y^2)$ est faux en général. Il y a un carré à gauche, ou des racines à droite.`],
      ["Croire que « presque sûrement » est inutile", T`Une variable d'espérance nulle et positive peut être non nulle, sur un événement négligeable.`]
    ] }
  ],
  atoi: T`$X$ est à valeurs dans $\mathbb{N}$, avec $E(X)>0$ et une variance finie. Montre que $P(X=0)\leqslant\frac{V(X)}{E(X)^2}$. Que donne cette majoration pour $X\sim\mathcal{P}(\lambda)$ ? Compare avec la valeur exacte.`
},
/* ================================================================== 30.6 */
{
  id: "loi-faible", num: "30.6", titre: "Loi faible des grands nombres", court: "Loi faible", duree: 40,
  accroche: T`Un casino ne sait pas qui va gagner ce soir. Il sait, presque au centime près, ce qu'il gagnera cette année. Une seule partie est imprévisible, un million de parties ne le sont plus. Ce miracle a un nom, une hypothèse et une démonstration de trois lignes.`,
  avant: [["Inégalités de concentration", "concentration"], ["Variance d'une variable discrète", "variance-discrete"], ["Cauchy-Schwarz et covariance", "cauchy-schwarz-proba"]],
  vignette: "loifaiblefig",
  blocs: [
    { type: "thm", titre: "Inégalité de Markov", colle: T`l'inégalité de Markov`,
      enonce: T`Soit $X$ une variable discrète <strong>positive</strong>, d'espérance finie, et $a>0$. Alors $P(X\geqslant a)\leqslant\frac{E(X)}{a}$.`,
      demo: [
        [T`Compare $X$ à $a\,\mathbf{1}_{(X\geqslant a)}$.`, T`$a\,\mathbf{1}_{(X\geqslant a)}\leqslant X$ : si $X\geqslant a$, c'est $a\leqslant X$ ; sinon, c'est $0\leqslant X$.`, T`On a toujours $a\,\mathbf{1}_{(X\geqslant a)}\leqslant X$. Si $X\geqslant a$, le membre de gauche vaut $a$. Sinon, il vaut $0$, et $X\geqslant0$.`],
        [T`Prends l'espérance.`, T`$a\,P(X\geqslant a)\leqslant E(X)$.`, T`Par croissance de l'espérance, $a\,P(X\geqslant a)=E\big(a\,\mathbf{1}_{(X\geqslant a)}\big)\leqslant E(X)$. On divise par $a>0$.`]
      ] },
    { type: "thm", titre: "Inégalité de Bienaymé-Tchebychev", colle: T`l'inégalité de Bienaymé-Tchebychev`,
      enonce: T`Soit $X$ telle que $X^2$ soit d'espérance finie, et $\varepsilon>0$. Alors $P\big(|X-E(X)|\geqslant\varepsilon\big)\leqslant\frac{V(X)}{\varepsilon^2}$.`,
      demo: [
        [T`À quelle variable positive appliquer l'inégalité de Markov ?`, T`À $\big(X-E(X)\big)^2$, avec $a=\varepsilon^2$.`, T`La variable $Y=\big(X-E(X)\big)^2$ est positive, d'espérance finie $V(X)$. On lui applique l'inégalité de Markov avec $a=\varepsilon^2>0$.`],
        [T`Compare les deux événements.`, T`$|X-E(X)|\geqslant\varepsilon$ équivaut à $\big(X-E(X)\big)^2\geqslant\varepsilon^2$.`, T`Les événements $\big(|X-E(X)|\geqslant\varepsilon\big)$ et $(Y\geqslant\varepsilon^2)$ sont les mêmes. Donc $P\big(|X-E(X)|\geqslant\varepsilon\big)\leqslant\frac{V(X)}{\varepsilon^2}$.`]
      ] },
    { type: "def", titre: "La moyenne se stabilise, ou pas", figure: "loifaiblefig",
      texte: T`On répète la même expérience, de façon indépendante. Après $n$ essais, on regarde la moyenne des résultats :`,
      formule: T`M_n=\frac{X_1+\cdots+X_n}{n}`,
      suite: T`La figure trace $M_n$ pour quelques suites tirées au hasard. Dans la bande, l'écart avec $E(X_1)$ est inférieur à $\varepsilon$. Essaie aussi la loi sans espérance finie.` },
    { type: "thm", titre: "Loi faible des grands nombres", colle: "la loi faible des grands nombres",
      enonce: T`Soit $(X_n)$ une suite de variables <strong>indépendantes</strong>, de <strong>même loi</strong>, telles que $X_1^2$ soit d'espérance finie. Soit $m=E(X_1)$ et $M_n=\frac{X_1+\cdots+X_n}{n}$. Pour tout $\varepsilon>0$, $P\big(|M_n-m|\geqslant\varepsilon\big)\to0$ quand $n\to+\infty$.`,
      demo: [
        [T`Calcule $E(M_n)$ et $V(M_n)$.`, T`$E(M_n)=m$, et $V(M_n)=\frac{1}{n^2}\times n\,V(X_1)=\frac{V(X_1)}{n}$.`, T`Par linéarité, $E(M_n)=m$. Les variables sont indépendantes, donc leurs variances s'ajoutent : $V(M_n)=\frac{1}{n^2}\times n\,V(X_1)=\frac{V(X_1)}{n}$.`],
        [T`Applique une inégalité, et conclus.`, T`$P\big(|M_n-m|\geqslant\varepsilon\big)\leqslant\frac{V(X_1)}{n\,\varepsilon^2}\to0$.`, T`L'inégalité de Bienaymé-Tchebychev donne $P\big(|M_n-m|\geqslant\varepsilon\big)\leqslant\frac{V(X_1)}{n\,\varepsilon^2}$, qui tend vers $0$ quand $n\to+\infty$, à $\varepsilon$ fixé.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Si $A$ a pour probabilité $p$, la <strong>fréquence</strong> de $A$ en $n$ répétitions indépendantes est proche de $p$ : on prend $X_i=\mathbf{1}_{A_i}$.`,
      T`Il suffit que les variables soient <strong>deux à deux</strong> indépendantes, ou même décorrélées.`,
      T`La majoration $\frac{V(X_1)}{n\,\varepsilon^2}$ est souvent très large. Elle a un avantage : elle vaut pour toutes les lois.`
    ] },
    { type: "methode", titre: "Combien de répétitions ?",
      texte: T`On écrit la majoration de Bienaymé-Tchebychev pour $M_n$, puis on cherche $n$ pour que le membre de droite soit inférieur au risque accepté.`,
      exemple: T`Un site web reçoit un nombre de visites par minute de loi $\mathcal{P}(4)$, indépendant d'une minute à l'autre. Combien de minutes faut-il observer pour estimer la moyenne à $0{,}5$ près, avec un risque d'au plus $5\,\%$ ?`,
      etapes: [
        ["Majorer", T`$V(X_1)=4$, donc $P\big(|M_n-4|\geqslant0{,}5\big)\leqslant\frac{4}{n\times0{,}25}=\frac{16}{n}$.`],
        ["Résoudre", T`$\frac{16}{n}\leqslant0{,}05$ équivaut à $n\geqslant320$.`],
        ["Conclure", T`$320$ minutes suffisent. C'est une garantie, pas un minimum : en réalité, il en faut moins.`]
      ] },
    { type: "pieges", items: [
      ["Croire que le hasard se rattrape", T`Après dix faces, pile n'est pas « en retard ». La moyenne se rapproche de $\frac12$ parce que les dix faces pèsent de moins en moins, pas parce qu'elles sont compensées.`],
      ["Appliquer Markov à une variable qui change de signe", T`L'inégalité demande $X\geqslant0$. Pour une variable quelconque, on l'applique à $|X|$ ou à $X^2$.`],
      ["Oublier l'espérance", T`Si $P(X=n)=\frac{1}{n(n+1)}$, la moyenne $M_n$ ne se stabilise pas : elle dérive lentement vers l'infini, par bonds.`]
    ] }
  ],
  atoi: T`Soit $X_n\sim\mathcal{P}(n)$. Montre que, pour tout $\varepsilon>0$, $P\left(\left|\frac{X_n}{n}-1\right|\geqslant\varepsilon\right)\to0$ quand $n\to+\infty$.`
},
/* ================================================================== 30.7 */
{
  id: "fonction-generatrice", num: "30.7", titre: "Fonction génératrice", court: "Fonction génératrice", duree: 40,
  accroche: T`Une loi sur les entiers, c'est une liste infinie de nombres. Peu pratique. On les accroche tous à une corde à linge : le premier à $1$, le deuxième à $t$, le troisième à $t^2$. On obtient une seule fonction, souvent très courte, et on peut y lire toute la loi.`,
  avant: [["Rayon de convergence", "rayon-convergence"], ["Les développements usuels", "developpements-usuels"], ["Transfert, linéarité, comparaison", "transfert-discret"]],
  vignette: "generatricefig",
  blocs: [
    { type: "def", titre: "Fonction génératrice", figure: "generatricefig",
      texte: T`Soit $X$ une variable aléatoire à valeurs dans $\mathbb{N}$. Sa <strong>fonction génératrice</strong> est la somme de la série entière`,
      formule: T`G_X(t)=\sum_{n=0}^{+\infty}P(X=n)\,t^n=E(t^X)`,
      suite: T`La seconde égalité est la formule de transfert, avec la convention $t^0=1$. Sur la figure, chaque barre est réduite par $t^n$ : la hauteur totale est $G_X(t)$.` },
    { type: "thm", fil: ["mp", "pc", "psi"], titre: "Domaine et continuité", colle: T`la fonction $G_X$ est définie et continue sur $[-1\,;\,1]$`,
      enonce: T`Le rayon de convergence $R$ de $\sum P(X=n)\,t^n$ vérifie $R\geqslant1$. La série converge normalement sur $[-1\,;\,1]$ : $G_X$ y est définie et continue. De plus, $G_X(1)=1$ et $|G_X(t)|\leqslant1$ pour $|t|\leqslant1$.`,
      demo: [
        [T`Majore $|P(X=n)\,t^n|$ pour $|t|\leqslant1$.`, T`Par $P(X=n)$, terme général d'une série convergente de somme $1$.`, T`Pour $|t|\leqslant1$, $|P(X=n)\,t^n|\leqslant P(X=n)$, et $\sum P(X=n)$ converge, de somme $1$. La série converge donc normalement sur $[-1\,;\,1]$, et $R\geqslant1$.`],
        [T`Qu'en déduis-tu ?`, T`Chaque terme est continu : $G_X$ est continue sur $[-1\,;\,1]$. $G_X(1)=1$, et $|G_X(t)|\leqslant\sum P(X=n)=1$.`, T`Chaque terme est continu, et la convergence est normale : $G_X$ est continue sur $[-1\,;\,1]$. Enfin, $G_X(1)=\sum_{n=0}^{+\infty}P(X=n)=1$, et $|G_X(t)|\leqslant\sum_{n=0}^{+\infty}P(X=n)=1$ pour $|t|\leqslant1$.`]
      ] },
    { type: "thm", fil: ["pt"], admis: true, titre: "Domaine et continuité",
      enonce: T`Le rayon de convergence $R$ de $\sum P(X=n)\,t^n$ vérifie $R\geqslant1$. $G_X$ est définie et continue sur $[-1\,;\,1]$. De plus, $G_X(1)=1$ et $|G_X(t)|\leqslant1$ pour $|t|\leqslant1$.`,
      note: T`La convergence sur $[-1\,;\,1]$ est immédiate, car $|P(X=n)\,t^n|\leqslant P(X=n)$. La continuité aux bornes est admise en PT.` },
    { type: "thm", titre: "La fonction génératrice caractérise la loi", colle: T`$G_X$ caractérise la loi de $X$`,
      enonce: T`Pour tout $n\in\mathbb{N}$, $P(X=n)=\frac{G_X^{(n)}(0)}{n!}$. Deux variables à valeurs dans $\mathbb{N}$ ont la même loi si et seulement si elles ont la même fonction génératrice.`,
      demo: [
        [T`Que sait-on d'une somme de série entière sur $]-1\,;\,1[$ ?`, T`Elle est de classe $C^\infty$, et ses coefficients sont $\frac{G_X^{(n)}(0)}{n!}$.`, T`Le rayon de convergence est au moins $1$ : $G_X$ est de classe $C^\infty$ sur $]-1\,;\,1[$, et le coefficient de $t^n$ est $\frac{G_X^{(n)}(0)}{n!}$. Or ce coefficient est $P(X=n)$.`],
        [T`Conclus.`, T`$G_X$ détermine tous les $P(X=n)$, donc la loi. La réciproque est immédiate.`, T`Si $G_X=G_Y$, alors $P(X=n)=P(Y=n)$ pour tout $n$ : $X\sim Y$. Réciproquement, $G_X$ ne dépend que de la loi de $X$.`]
      ] },
    { type: "thm", titre: "Fonctions génératrices des lois usuelles", colle: "les fonctions génératrices des lois usuelles",
      enonce: T`Avec $q=1-p$, les lois usuelles ont pour fonctions génératrices :`,
      liste: [
        T`$\mathcal{B}(p)$ : $G(t)=q+pt$, et $\mathcal{B}(n,p)$ : $G(t)=(q+pt)^n$, pour tout réel $t$.`,
        T`$\mathcal{G}(p)$ : $G(t)=\frac{pt}{1-qt}$, pour $|t|<\frac1q$.`,
        T`$\mathcal{P}(\lambda)$ : $G(t)=e^{\lambda(t-1)}$, pour tout réel $t$.`
      ],
      demo: [
        [T`Traite les lois de Bernoulli et binomiale.`, T`$G(t)=q\times1+p\times t$. Puis $\sum_{k=0}^{n}\binom nkp^kq^{n-k}t^k=(pt+q)^n$, avec la formule du binôme.`, T`Pour $\mathcal{B}(p)$, $G(t)=q\times1+p\times t=q+pt$. Pour $\mathcal{B}(n,p)$, la formule du binôme donne $G(t)=\sum_{k=0}^{n}\binom nk(pt)^kq^{n-k}=(q+pt)^n$.`],
        [T`La loi géométrique.`, T`$\sum_{n\geqslant1}p\,q^{n-1}t^n=pt\sum_{n\geqslant1}(qt)^{n-1}=\frac{pt}{1-qt}$ si $|qt|<1$.`, T`Pour $\mathcal{G}(p)$, $G(t)=\sum_{n\geqslant1}p\,q^{n-1}t^n=pt\sum_{n\geqslant1}(qt)^{n-1}$. C'est une série géométrique, qui converge si et seulement si $|qt|<1$, et $G(t)=\frac{pt}{1-qt}$.`],
        [T`La loi de Poisson.`, T`$e^{-\lambda}\sum\frac{(\lambda t)^n}{n!}=e^{-\lambda}e^{\lambda t}$.`, T`Pour $\mathcal{P}(\lambda)$, $G(t)=e^{-\lambda}\sum_{n=0}^{+\infty}\frac{(\lambda t)^n}{n!}=e^{-\lambda}e^{\lambda t}=e^{\lambda(t-1)}$, pour tout réel $t$.`]
      ] },
    { type: "methode", titre: "Retrouver une loi à partir de G",
      texte: T`On développe $G$ en série entière, et on lit le coefficient de $t^n$. Deux contrôles : tous les coefficients sont positifs, et $G(1)=1$.`,
      exemple: T`$G_X(t)=\frac{2}{(2-t)(3-t)}$. Trouver la loi de $X$.`,
      etapes: [
        ["Éléments simples", T`$\frac{2}{(2-t)(3-t)}=\frac{2}{2-t}-\frac{2}{3-t}$. On vérifie que $G_X(1)=2-1=1$.`],
        ["Développer", T`$\frac{2}{2-t}=\frac{1}{1-\frac t2}=\sum_{n=0}^{+\infty}\frac{t^n}{2^n}$, et $\frac{2}{3-t}=\frac23\sum_{n=0}^{+\infty}\frac{t^n}{3^n}$, pour $|t|<2$.`],
        ["Lire", T`$P(X=n)=\frac{1}{2^n}-\frac{2}{3^{n+1}}$, pour $n\in\mathbb{N}$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier le contrôle $G(1)=1$`, T`Il coûte dix secondes, et il détecte presque toutes les erreurs de calcul.`],
      ["Prendre X à valeurs quelconques", T`La fonction génératrice n'est définie que pour des valeurs dans $\mathbb{N}$. Une variable qui prend la valeur $-1$ n'en a pas.`],
      ["Confondre variable et paramètre", T`$t$ n'est pas une valeur de $X$ : c'est une lettre auxiliaire. $G_X(3)$ n'est pas $P(X=3)$.`]
    ] }
  ],
  atoi: T`$Y$ est le nombre d'<strong>échecs</strong> avant le premier succès, quand chaque essai réussit avec la probabilité $p\in{]}0\,;\,1[$. Calcule $G_Y(t)$ et son rayon de convergence. Que vaut $G_Y(-1)$, et comment en déduire la probabilité que $Y$ soit pair ?`
},
/* ================================================================== 30.8 */
{
  id: "generatrice-moments", num: "30.8", titre: "Lire l'espérance et la variance sur G", court: "Espérance et variance", duree: 40,
  accroche: T`En $0$, la fonction génératrice raconte la loi, terme par terme. À l'autre bout, en $1$, elle raconte la moyenne et la dispersion. Une dérivée donne l'espérance, deux donnent la variance. Et si la courbe arrive verticalement en $1$, l'espérance est infinie.`,
  avant: [["Fonction génératrice", "fonction-generatrice"], ["Variance d'une variable discrète", "variance-discrete"], ["Dérivabilité", "derivabilite"]],
  vignette: "cordeunfig",
  blocs: [
    { type: "def", titre: "La pente en 1", figure: "cordeunfig",
      texte: T`Soit $t\in[0\,;\,1[$. La pente de la corde entre les points d'abscisses $t$ et $1$ est`,
      formule: T`\frac{G_X(1)-G_X(t)}{1-t}=\sum_{n=1}^{+\infty}P(X=n)\,\big(1+t+\cdots+t^{n-1}\big)`,
      suite: T`Quand $t$ s'approche de $1$, la parenthèse s'approche de $n$. On voit apparaître $\sum n\,P(X=n)$. La figure compare trois lois ; pour la dernière, la pente n'a pas de limite finie.` },
    { type: "thm", titre: "Espérance et dérivée en 1", colle: T`$X$ est d'espérance finie si et seulement si $G_X$ est dérivable en $1$, et $E(X)=G_X'(1)$`,
      enonce: T`Soit $X$ à valeurs dans $\mathbb{N}$. $X$ est d'espérance finie si et seulement si $G_X$ est dérivable en $1$ (à gauche, si $R=1$). Dans ce cas, $E(X)=G_X'(1)$.`,
      note: T`La réciproque (dérivable, donc d'espérance finie) n'est pas exigible. La même démonstration donne les deux sens.`,
      demo: [
        [T`Pour $t\in[0\,;\,1[$, écris $\tau(t)=\frac{G_X(1)-G_X(t)}{1-t}$ comme une somme.`, T`$\frac{1-t^n}{1-t}=1+t+\cdots+t^{n-1}$, donc $\tau(t)$ est la somme des $P(X=n)\,(1+t+\cdots+t^{n-1})$, pour $n\geqslant1$.`, T`Pour $t\in[0\,;\,1[$, soit $\tau(t)=\frac{G_X(1)-G_X(t)}{1-t}$. Comme $\frac{1-t^n}{1-t}=1+t+\cdots+t^{n-1}$, $\tau(t)$ est la somme des $P(X=n)\,(1+t+\cdots+t^{n-1})$, pour $n\geqslant1$.`],
        [T`$\tau$ a-t-elle une limite en $1$ ? Majore-la.`, T`$\tau$ est croissante : elle a une limite $\ell\in[0\,;\,+\infty]$. Chaque parenthèse est au plus $n$, donc $\ell\leqslant\sum n\,P(X=n)$, qui peut être infinie.`, T`$\tau$ est croissante, car chaque parenthèse l'est : elle a une limite $\ell\in[0\,;\,+\infty]$ en $1$. De plus, $1+t+\cdots+t^{n-1}\leqslant n$, donc $\ell\leqslant\sum_{n=1}^{+\infty}n\,P(X=n)$, où cette somme peut valoir $+\infty$.`],
        [T`Minore $\tau(t)$ en ne gardant que les $N$ premiers termes.`, T`Quand $t\to1$, on obtient $\ell\geqslant\sum_{n=1}^{N}n\,P(X=n)$, pour tout $N$.`, T`Soit $N\geqslant1$. $\tau(t)$ est au moins égale à la somme de ses $N$ premiers termes. C'est une somme finie : quand $t\to1$, on obtient $\ell\geqslant\sum_{n=1}^{N}n\,P(X=n)$. Quand $N\to+\infty$, $\ell\geqslant\sum_{n=1}^{+\infty}n\,P(X=n)$.`],
        [T`Conclus.`, T`$\ell=\sum n\,P(X=n)$ dans $[0\,;\,+\infty]$. $G_X$ est dérivable en $1$ si et seulement si $\ell$ est finie.`, T`Donc $\ell=\sum_{n=1}^{+\infty}n\,P(X=n)$, dans $[0\,;\,+\infty]$. $G_X$ est dérivable à gauche en $1$ si et seulement si $\ell$ est finie, c'est-à-dire si et seulement si $X$ est d'espérance finie. Alors $G_X'(1)=\ell=E(X)$. (Si $R>1$, $G_X$ est dérivable en $1$, et sa dérivée est aussi sa dérivée à gauche.)`]
      ] },
    { type: "thm", titre: "Variance et dérivée seconde", colle: T`$V(X)$ en fonction de $G_X'(1)$ et de $G_X''(1)$`,
      enonce: T`Soit $X$ à valeurs dans $\mathbb{N}$. $X^2$ est d'espérance finie si et seulement si $G_X$ est deux fois dérivable en $1$. Dans ce cas, $E\big(X(X-1)\big)=G_X''(1)$ et $V(X)=G_X''(1)+G_X'(1)-G_X'(1)^2$.`,
      note: T`L'équivalence se démontre comme la précédente, avec $G_X'$ à la place de $G_X$. Ici, on démontre les formules quand le rayon de convergence est strictement supérieur à $1$, ce qui est le cas des lois usuelles.`,
      demo: [
        [T`On suppose $R>1$. Dérive deux fois terme à terme, puis prends $t=1$.`, T`$G_X''(1)=\sum_{n\geqslant2}n(n-1)\,P(X=n)=E\big(X(X-1)\big)$.`, T`Si $R>1$, le point $1$ est dans l'intervalle ouvert de convergence : on peut y dériver deux fois terme à terme. On obtient $G_X''(1)=\sum_{n\geqslant2}n(n-1)\,P(X=n)$, qui est $E\big(X(X-1)\big)$ d'après la formule de transfert.`],
        [T`Déduis-en $V(X)$.`, T`$E(X^2)=E\big(X(X-1)\big)+E(X)=G_X''(1)+G_X'(1)$, et on retranche $E(X)^2$.`, T`Comme $X^2=X(X-1)+X$, $E(X^2)=G_X''(1)+G_X'(1)$. Donc $V(X)=E(X^2)-E(X)^2=G_X''(1)+G_X'(1)-G_X'(1)^2$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Binomiale.</strong> $G(t)=(q+pt)^n$ : $G'(1)=np$ et $G''(1)=n(n-1)p^2$, donc $V(X)=np-np^2=npq$.`,
      T`<strong>Poisson.</strong> $G(t)=e^{\lambda(t-1)}$ : $G'(1)=\lambda$ et $G''(1)=\lambda^2$, donc $V(X)=\lambda$.`,
      T`<strong>Géométrique.</strong> $G'(t)=\frac{p}{(1-qt)^2}$ et $G''(t)=\frac{2pq}{(1-qt)^3}$ : on retrouve $\frac1p$ et $\frac{q}{p^2}$.`,
      T`Quand $G$ est un produit, dériver $\ln G$ est plus rapide : $(\ln G)'(1)=\frac{G'(1)}{G(1)}=E(X)$.`
    ] },
    { type: "methode", titre: "Espérance et variance sans la loi",
      texte: T`On dérive $G$ deux fois, on prend la valeur en $1$, et on applique la formule. La loi n'est jamais nécessaire.`,
      exemple: T`$G_X(t)=\frac{t}{(2-t)^2}$. Calculer $E(X)$ et $V(X)$.`,
      etapes: [
        ["Contrôler", T`$G_X(1)=1$.`],
        ["Dériver", T`$G_X'(t)=\frac{(2-t)^2+2t(2-t)}{(2-t)^4}=\frac{2+t}{(2-t)^3}$, donc $E(X)=G_X'(1)=3$.`],
        ["Dériver encore", T`$G_X''(t)=\frac{(2-t)+3(2+t)}{(2-t)^4}=\frac{8+2t}{(2-t)^4}$, donc $G_X''(1)=10$.`],
        ["Conclure", T`$V(X)=10+3-3^2=4$.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $V(X)=G_X''(1)$`, T`$G_X''(1)=E\big(X(X-1)\big)$. Il faut ajouter $G_X'(1)$ et retrancher $G_X'(1)^2$.`],
      ["Dériver en 0", T`$G_X'(0)=P(X=1)$. L'espérance se lit en $1$, la loi en $0$.`],
      ["Oublier l'hypothèse", T`$G(t)=1-\sqrt{1-t}$ est une fonction génératrice. Elle n'est pas dérivable en $1$ : l'espérance est infinie.`]
    ] }
  ],
  atoi: T`Reprends le nombre d'échecs $Y$ avant le premier succès : $G_Y(t)=\frac{p}{1-qt}$. Calcule $E(Y)$ et $V(Y)$ avec les dérivées en $1$. Retrouve ces résultats avec $Y=X-1$, où $X\sim\mathcal{G}(p)$.`
},
/* ================================================================== 30.9 */
{
  id: "generatrice-somme", num: "30.9", titre: "Fonction génératrice d'une somme", court: "Somme indépendante", duree: 40,
  accroche: T`Trouver la loi d'une somme demande une longue série de produits. Les fonctions génératrices la remplacent par une seule multiplication. C'est le même travail, confié à l'algèbre : quand on multiplie deux polynômes, les exposants s'ajoutent, exactement comme les points de deux dés.`,
  avant: [["Fonction génératrice", "fonction-generatrice"], ["Variables indépendantes, suites infinies", "suites-independantes"], ["Somme et produit de séries entières", "operations-entieres"]],
  vignette: "sommeindepfig",
  blocs: [
    { type: "thm", titre: "Somme de deux variables indépendantes", colle: T`$G_{X+Y}=G_X\,G_Y$ pour $X$ et $Y$ indépendantes`,
      enonce: T`Soit $X$ et $Y$ <strong>indépendantes</strong>, à valeurs dans $\mathbb{N}$. Pour tout $t\in[-1\,;\,1]$, $G_{X+Y}(t)=G_X(t)\,G_Y(t)$.`,
      demo: [
        [T`Écris $G_{X+Y}(t)$ avec une espérance.`, T`$G_{X+Y}(t)=E(t^{X+Y})=E(t^X\,t^Y)$.`, T`Soit $t\in[-1\,;\,1]$. $G_{X+Y}(t)=E(t^{X+Y})=E(t^X\,t^Y)$. Les variables $t^X$ et $t^Y$ sont bornées, donc d'espérance finie.`],
        [T`Que dire de $t^X$ et $t^Y$ ?`, T`Elles sont indépendantes : l'espérance du produit est le produit des espérances.`, T`$X$ et $Y$ sont indépendantes, donc $t^X$ et $t^Y$ aussi. L'espérance du produit est le produit des espérances : $G_{X+Y}(t)=E(t^X)\,E(t^Y)=G_X(t)\,G_Y(t)$.`]
      ] },
    { type: "def", titre: "Somme de n variables", figure: "sommeindepfig",
      texte: T`Par récurrence, avec le lemme des coalitions, si $X_1,\ldots,X_n$ sont indépendantes et de même loi que $X$, la somme $S_n=X_1+\cdots+X_n$ vérifie`,
      formule: T`G_{S_n}(t)=G_X(t)^n`,
      suite: T`La figure développe cette puissance et trace la loi de $S_n$. Quelle que soit la loi de départ, une même forme apparaît.` },
    { type: "thm", titre: "Lois stables par addition", colle: "la loi d'une somme de deux lois de Poisson, ou de deux lois binomiales, avec les fonctions génératrices",
      enonce: T`Soit $X$ et $Y$ indépendantes. Si $X\sim\mathcal{P}(\lambda)$ et $Y\sim\mathcal{P}(\mu)$, alors $X+Y\sim\mathcal{P}(\lambda+\mu)$. Si $X\sim\mathcal{B}(n,p)$ et $Y\sim\mathcal{B}(m,p)$, avec le <strong>même</strong> $p$, alors $X+Y\sim\mathcal{B}(n+m,p)$.`,
      demo: [
        [T`Multiplie les fonctions génératrices.`, T`$e^{\lambda(t-1)}e^{\mu(t-1)}=e^{(\lambda+\mu)(t-1)}$, et $(q+pt)^n(q+pt)^m=(q+pt)^{n+m}$.`, T`Pour les lois de Poisson, $G_{X+Y}(t)=e^{\lambda(t-1)}\,e^{\mu(t-1)}=e^{(\lambda+\mu)(t-1)}$. Pour les lois binomiales, $G_{X+Y}(t)=(q+pt)^n(q+pt)^m=(q+pt)^{n+m}$.`],
        [T`Conclus.`, T`On reconnaît une fonction génératrice connue, et elle caractérise la loi.`, T`On reconnaît les fonctions génératrices de $\mathcal{P}(\lambda+\mu)$ et de $\mathcal{B}(n+m,p)$. Comme la fonction génératrice caractérise la loi, on a le résultat.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$G_{X+b}(t)=t^b\,G_X(t)$ et $G_{aX}(t)=G_X(t^a)$, pour $a$ et $b$ dans $\mathbb{N}$, avec $a\geqslant1$.`,
      T`La somme de deux variables géométriques indépendantes n'est <strong>pas</strong> géométrique : elle ne prend jamais la valeur $1$.`,
      T`<strong>Rang du $r$-ième succès.</strong> C'est la somme de $r$ variables $\mathcal{G}(p)$ indépendantes : $G(t)=\left(\frac{pt}{1-qt}\right)^r$, d'espérance $\frac rp$ et de variance $\frac{rq}{p^2}$.`
    ] },
    { type: "methode", titre: "Trouver la loi d'une somme",
      texte: T`On multiplie les fonctions génératrices. Si le résultat est connu, on conclut. Sinon, on le développe en série entière, et on lit les coefficients.`,
      exemple: T`Loi du rang $S$ du deuxième succès, avec $S=X_1+X_2$, où $X_1$ et $X_2$ sont indépendantes, de loi $\mathcal{G}(p)$.`,
      etapes: [
        ["Multiplier", T`$G_S(t)=\frac{p^2t^2}{(1-qt)^2}$.`],
        ["Développer", T`$\frac{1}{(1-x)^2}=\sum_{k=0}^{+\infty}(k+1)x^k$, donc $G_S(t)=p^2\sum_{k=0}^{+\infty}(k+1)\,q^k\,t^{k+2}$.`],
        ["Lire", T`Avec $n=k+2$, $P(S=n)=(n-1)\,p^2q^{n-2}$ pour $n\geqslant2$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'indépendance", T`$G_{X+X}(t)=G_X(t^2)$, et non $G_X(t)^2$ : une variable n'est pas indépendante d'elle-même.`],
      [T`Croire que $G_{X+Y}=G_X+G_Y$`, T`Les exposants s'ajoutent, donc les fonctions se multiplient. En $t=1$, une somme donnerait $2$.`],
      ["Additionner deux binomiales de paramètres différents", T`Si $p\neq p'$, la somme n'est pas binomiale. Les nombres d'épreuves s'ajoutent, pas les probabilités.`]
    ] }
  ],
  atoi: T`$X\sim\mathcal{B}\left(n,\frac12\right)$ et $Y\sim\mathcal{B}\left(m,\frac12\right)$ sont indépendantes. Quelle est la loi de $m-Y$ ? Celle de $X+m-Y$ ? Déduis-en $P(X=Y)$.`
},
/* ================================================================== 30.10 */
{
  id: "somme-aleatoire", num: "30.10", titre: "Somme d'un nombre aléatoire de termes", court: "Somme aléatoire", duree: 40,
  accroche: T`Un nombre inconnu de clients entre dans un magasin, et chacun dépense une somme inconnue. Quelle est la recette ? Le hasard est à deux étages : combien de termes, puis quelles valeurs. Deux fonctions génératrices s'emboîtent alors comme des poupées russes.`,
  avant: [["Fonction génératrice d'une somme", "generatrice-somme"], ["Lire l'espérance et la variance sur G", "generatrice-moments"], ["Conditionner avec une infinité de cas", "conditionner-infini"]],
  vignette: "grappefig",
  blocs: [
    { type: "def", titre: "Une somme à deux étages", figure: "grappefig",
      texte: T`Soit $(X_n)_{n\geqslant1}$ une suite de variables indépendantes, de même loi, à valeurs dans $\mathbb{N}$, et $N$ une variable à valeurs dans $\mathbb{N}$, <strong>indépendante</strong> des $X_n$. On pose`,
      formule: T`S=X_1+X_2+\cdots+X_N`,
      suite: T`Si $N=0$, la somme est vide : $S=0$. La figure tire $N$ au hasard, puis chaque terme. Recommence plusieurs fois, et compare la moyenne observée à la valeur théorique.` },
    { type: "thm", titre: "Composer les fonctions génératrices", colle: T`$G_S=G_N\circ G_X$ pour une somme d'un nombre aléatoire de termes`,
      enonce: T`Avec ces notations, $G_S(t)=G_N\big(G_{X_1}(t)\big)$ pour tout $t\in[0\,;\,1]$.`,
      note: T`Ce résultat n'est pas cité par les programmes : il faut savoir le redémontrer.`,
      demo: [
        [T`Calcule $P(S=k)$ en distinguant les valeurs de $N$.`, T`Avec $S_n=X_1+\cdots+X_n$, $P(S=k)$ est la somme des $P(N=n)\,P(S_n=k)$, par indépendance.`, T`Les événements $(N=n)$ forment un système complet. Sur $(N=n)$, $S$ est égale à $S_n=X_1+\cdots+X_n$, qui est indépendante de $N$. Donc $P(S=k)$ est la somme des $P(N=n)\,P(S_n=k)$, pour $n\geqslant0$.`],
        [T`Multiplie par $t^k$, avec $t\in[0\,;\,1]$, et somme sur $k$. Peux-tu échanger les deux sommes ?`, T`Oui, tout est positif. À $n$ fixé, on obtient $P(N=n)\sum_{k=0}^{+\infty}P(S_n=k)\,t^k$.`, T`Soit $t\in[0\,;\,1]$. Tous les termes sont positifs, on peut donc sommer d'abord sur $k$, à $n$ fixé : $G_S(t)$ est la somme, pour $n\geqslant0$, des $P(N=n)\sum_{k=0}^{+\infty}P(S_n=k)\,t^k$.`],
        [T`Reconnais la somme intérieure.`, T`C'est la fonction génératrice de $S_n$, donc $G_{X_1}(t)^n$.`, T`La somme intérieure est la fonction génératrice de $S_n$, c'est-à-dire $G_{X_1}(t)^n$. Donc $G_S(t)=\sum_{n=0}^{+\infty}P(N=n)\,G_{X_1}(t)^n=G_N\big(G_{X_1}(t)\big)$, car $G_{X_1}(t)\in[0\,;\,1]$.`]
      ] },
    { type: "thm", titre: "Espérance d'une somme aléatoire", colle: T`$E(S)=E(N)\,E(X_1)$`,
      enonce: T`Si $N$ et $X_1$ sont d'espérance finie, alors $S$ aussi, et $E(S)=E(N)\,E(X_1)$.`,
      demo: [
        [T`Où faut-il dériver $G_S$ ?`, T`En $1$ : $G_{X_1}(1)=1$, et $G_{X_1}$ et $G_N$ sont dérivables à gauche en $1$.`, T`$G_{X_1}$ est dérivable à gauche en $1$, avec $G_{X_1}(1)=1$, et $G_{X_1}$ prend ses valeurs dans $[0\,;\,1]$ sur $[0\,;\,1]$. $G_N$ est dérivable à gauche en $1$.`],
        [T`Applique la dérivation d'une composée.`, T`$G_S'(1)=G_N'\big(G_{X_1}(1)\big)\times G_{X_1}'(1)=E(N)\,E(X_1)$.`, T`La composée $G_S=G_N\circ G_{X_1}$ est donc dérivable à gauche en $1$, et $G_S'(1)=G_N'(1)\times G_{X_1}'(1)=E(N)\,E(X_1)$. D'après la fiche 30.8, $S$ est d'espérance finie, et $E(S)=E(N)\,E(X_1)$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Trier au hasard.</strong> Si les $X_i$ suivent la loi $\mathcal{B}(p)$, $S$ compte les succès : $G_S(t)=G_N(q+pt)$.`,
      T`Si, en plus, $N\sim\mathcal{P}(\lambda)$, alors $G_S(t)=e^{\lambda(q+pt-1)}=e^{\lambda p(t-1)}$ : $S\sim\mathcal{P}(\lambda p)$.`,
      T`$P(S=0)=G_S(0)=G_N\big(P(X_1=0)\big)$.`,
      T`Si les variances existent, $V(S)=E(N)\,V(X_1)+V(N)\,E(X_1)^2$ : le hasard des termes, plus celui de leur nombre.`
    ] },
    { type: "methode", titre: "Traiter un hasard à deux étages",
      texte: T`On identifie $N$, le nombre de termes, et $X$, la loi d'un terme. On compose dans le bon ordre : $G_N$ à l'extérieur, $G_X$ à l'intérieur. On vérifie avec l'espérance.`,
      exemple: T`On lance un dé jusqu'au premier $6$. À chaque lancer, on lance aussi une pièce équilibrée. Loi du nombre $S$ de piles ?`,
      etapes: [
        ["Identifier", T`$N\sim\mathcal{G}\left(\frac16\right)$ et $X\sim\mathcal{B}\left(\frac12\right)$ : $G_N(t)=\frac{t}{6-5t}$ et $G_X(t)=\frac{1+t}{2}$.`],
        ["Composer", T`$G_S(t)=\frac{\frac{1+t}{2}}{6-\frac{5(1+t)}{2}}=\frac{1+t}{7-5t}$.`],
        ["Contrôler", T`$G_S(1)=1$. Et $G_S'(t)=\frac{12}{(7-5t)^2}$, donc $E(S)=3=6\times\frac12$.`],
        ["Lire la loi", T`$P(S=0)=\frac17$, et, en développant, $P(S=n)=\frac{12}{35}\left(\frac57\right)^n$ pour $n\geqslant1$.`]
      ] },
    { type: "pieges", items: [
      ["Composer à l'envers", T`$G_X\circ G_N$ répond à une autre question. Pour s'en souvenir : $G_S(0)=G_N\big(P(X=0)\big)$, et $P(S=0)$ dépend du nombre de termes.`],
      [T`Écrire $G_S=G_X^N$`, T`$N$ est aléatoire : l'exposant ne peut pas rester dans la formule. On prend la moyenne sur $N$.`],
      ["Oublier l'indépendance de N", T`Si l'on s'arrête quand la somme dépasse $100$, $N$ dépend des $X_i$ : le théorème ne s'applique pas.`]
    ] }
  ],
  atoi: T`On lance un dé. On obtient $N$, puis on lance $N$ pièces équilibrées. $S$ est le nombre de piles. Calcule $E(S)$ et $P(S=0)$.`
}
];
