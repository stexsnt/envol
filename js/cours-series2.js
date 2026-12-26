"use strict";
/* Fiches de cours du chapitre 22 (deuxième année) : compléments sur les séries. Format décrit en tête de cours-suites.js.
   Fiches 22.1 à 22.5 : toutes les filières. En MP et en MPI, les séries alternées et le produit de Cauchy (22.3, 22.4) sont des rappels de première année.
   Fiche 22.6 (Stirling) : MP, MPI, PC, PSI ; la formule n'est pas citée en PT. Fiches 22.7 et 22.8 : MP et MPI seulement.
   Démonstrations non exigibles : produit de Cauchy en PC, PSI et PT ; Stirling en PC et PSI. Transformation d'Abel : hors programme. */
const COURS_SERIES2 = [
/* ================================================================== 22.1 */
{
  id: "sommes-integrales", num: "22.1", titre: "Estimer une somme ou un reste", court: "Sommes et intégrales", duree: 40,
  accroche: T`En première année, une intégrale servait à savoir si une série converge. Elle fait mieux : elle donne la taille des sommes partielles et celle de l'erreur que l'on commet en s'arrêtant. De quoi gagner des décimales sans ajouter un seul terme.`,
  avant: [["Comparer une série à une intégrale", "serie-integrale"], ["Lien entre intégrale et primitive", "integrale-bornes"], ["Comparer des suites", "suites-comparaison"]],
  vignette: "resteintfig",
  blocs: [
    { type: "def", titre: "Chaque terme entre deux intégrales", figure: "resteintfig",
      texte: T`Soit $f$ continue et <strong>décroissante</strong> sur $[1\,;\,+\infty[$. Pour tout entier $k\geqslant2$ :`,
      formule: T`\int_k^{k+1}\!f(t)\,\mathrm{d}t\ \leqslant\ f(k)\ \leqslant\ \int_{k-1}^{k}\!f(t)\,\mathrm{d}t`,
      suite: T`Si $f$ est croissante, les deux inégalités changent de sens. On additionne ensuite ces encadrements : de $2$ à $n$ pour une somme partielle, à partir de $n+1$ pour un reste. Quand $\int_a^xf(t)\,\mathrm{d}t$ a une limite finie pour $x\to+\infty$, on note cette limite $\int_a^{+\infty}f(t)\,\mathrm{d}t$.` },
    { type: "thm", titre: "Encadrer un reste", colle: T`l'encadrement du reste de $\sum f(n)$ par deux intégrales, pour $f$ positive et décroissante`,
      enonce: T`Soit $f$ continue, positive et décroissante sur $[1\,;\,+\infty[$, telle que $\sum f(n)$ converge. Pour $n\geqslant1$, le reste $R_n=\sum_{k=n+1}^{+\infty}f(k)$ vérifie`,
      liste: [T`$R_n\geqslant\int_{n+1}^{+\infty}f(t)\,\mathrm{d}t$ ;`, T`$R_n\leqslant\int_n^{+\infty}f(t)\,\mathrm{d}t$.`],
      demo: [
        [T`Pourquoi $\int_1^xf(t)\,\mathrm{d}t$ a-t-elle une limite finie quand $x\to+\infty$ ?`, T`C'est une fonction croissante de $x$, car $f\geqslant0$. Elle est majorée par $\sum_{k=1}^{+\infty}f(k)$, car $\int_k^{k+1}f\leqslant f(k)$.`, T`$x\mapsto\int_1^xf$ est croissante, car $f\geqslant0$, et majorée par $\sum_{k=1}^{+\infty}f(k)$, car $\int_k^{k+1}f\leqslant f(k)$. Elle a donc une limite finie.`],
        [T`Additionne les encadrements de $k=n+1$ à $k=N$.`, T`$\int_{n+1}^{N+1}f\leqslant\sum_{k=n+1}^{N}f(k)\leqslant\int_n^{N}f$.`, T`Pour $N>n$, on additionne les encadrements de $k=n+1$ à $k=N$ : $\int_{n+1}^{N+1}f\leqslant\sum_{k=n+1}^{N}f(k)\leqslant\int_n^{N}f$.`],
        [T`Conclus.`, T`On fait tendre $N$ vers $+\infty$ : les trois membres ont une limite finie, et les inégalités larges passent à la limite.`]
      ] },
    { type: "thm", titre: "Restes et sommes de Riemann", colle: T`un équivalent du reste de $\sum\frac{1}{n^\alpha}$ si $\alpha>1$, et des sommes partielles si $\alpha\leqslant1$`,
      enonce: T`Quand $n\to+\infty$ :`,
      liste: [T`si $\alpha>1$, $\sum_{k=n+1}^{+\infty}\frac{1}{k^\alpha}\sim\frac{1}{(\alpha-1)n^{\alpha-1}}$ ;`, T`si $\alpha<1$, $\sum_{k=1}^{n}\frac{1}{k^\alpha}\sim\frac{n^{1-\alpha}}{1-\alpha}$ ;`, T`si $\alpha=1$, $\sum_{k=1}^{n}\frac1k\sim\ln n$.`],
      demo: [
        [T`Si $\alpha>1$, calcule $\int_n^{+\infty}\frac{\mathrm{d}t}{t^\alpha}$, puis encadre le reste.`, T`Elle vaut $\frac{1}{(\alpha-1)n^{\alpha-1}}$. Le reste est entre $\frac{1}{(\alpha-1)(n+1)^{\alpha-1}}$ et $\frac{1}{(\alpha-1)n^{\alpha-1}}$.`, T`Si $\alpha>1$, $\int_n^x\frac{\mathrm{d}t}{t^\alpha}=\frac{n^{1-\alpha}-x^{1-\alpha}}{\alpha-1}$ tend vers $\frac{1}{(\alpha-1)n^{\alpha-1}}$. Le reste est donc entre $\frac{1}{(\alpha-1)(n+1)^{\alpha-1}}$ et $\frac{1}{(\alpha-1)n^{\alpha-1}}$.`],
        [T`Pourquoi cela donne-t-il un équivalent ?`, T`Le quotient des deux bornes, $\Big(\frac{n}{n+1}\Big)^{\alpha-1}$, tend vers $1$.`, T`Le quotient de ces deux bornes est $\Big(\frac{n}{n+1}\Big)^{\alpha-1}$, qui tend vers $1$ : le reste est équivalent à chacune.`],
        [T`Si $0\leqslant\alpha<1$, encadre $S_n=\sum_{k=1}^{n}\frac{1}{k^\alpha}$.`, T`$\int_1^{n+1}\frac{\mathrm{d}t}{t^\alpha}\leqslant S_n\leqslant1+\int_1^n\frac{\mathrm{d}t}{t^\alpha}$. Les deux bornes sont équivalentes à $\frac{n^{1-\alpha}}{1-\alpha}$, car $n^{1-\alpha}\to+\infty$.`, T`Si $0\leqslant\alpha<1$, $S_n=\sum_{k=1}^{n}\frac{1}{k^\alpha}$ est comprise entre $\int_1^{n+1}\frac{\mathrm{d}t}{t^\alpha}$ et $1+\int_1^n\frac{\mathrm{d}t}{t^\alpha}$. Comme $n^{1-\alpha}\to+\infty$, ces deux bornes sont équivalentes à $\frac{n^{1-\alpha}}{1-\alpha}$, donc $S_n$ aussi.`],
        [T`Et les cas $\alpha=1$ et $\alpha<0$ ?`, T`Pour $\alpha=1$, $\ln(n+1)\leqslant S_n\leqslant1+\ln n$. Pour $\alpha<0$, la fonction est croissante : $\int_0^nf\leqslant S_n\leqslant\int_1^{n+1}f$.`, T`Si $\alpha=1$, $\ln(n+1)\leqslant S_n\leqslant1+\ln n$, donc $S_n\sim\ln n$. Si $\alpha<0$, $f:t\mapsto t^{-\alpha}$ est croissante, et $\int_0^nf\leqslant S_n\leqslant\int_1^{n+1}f$ : même conclusion.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$\sum_{k=1}^{n}\frac{1}{\sqrt k}\sim2\sqrt n$, $\sum_{k=1}^{n}\sqrt k\sim\frac23n\sqrt n$ et, pour $p\in\mathbb{N}$, $\sum_{k=1}^{n}k^p\sim\frac{n^{p+1}}{p+1}$.`,
      T`$\sum_{k=n+1}^{+\infty}\frac{1}{k^2}\sim\frac1n$ : pour avoir une erreur de $10^{-6}$, il faut un million de termes.`,
      T`Dans l'encadrement d'un reste, les deux bornes diffèrent de $\int_n^{n+1}f\leqslant f(n)$. Si l'on ajoute à $S_n$ le <strong>milieu</strong> des deux bornes, l'erreur est donc au plus $\frac{f(n)}{2}$.`
    ] },
    { type: "methode", titre: "Gagner des décimales sans ajouter de termes",
      texte: T`On calcule $S_n$, puis on encadre le reste au lieu de le négliger. Le milieu de l'encadrement donne une valeur approchée bien meilleure.`,
      exemple: T`Approcher $S=\sum_{k=1}^{+\infty}\frac{1}{k^2}$ avec dix termes seulement : $S_{10}\approx1{,}549768$.`,
      etapes: [
        ["Encadrer le reste", T`$\int_{11}^{+\infty}\frac{\mathrm{d}t}{t^2}\leqslant R_{10}\leqslant\int_{10}^{+\infty}\frac{\mathrm{d}t}{t^2}$, donc $\frac1{11}\leqslant R_{10}\leqslant\frac1{10}$.`],
        ["Prendre le milieu", T`$\frac12\Big(\frac1{11}+\frac1{10}\Big)\approx0{,}095455$, donc $S\approx1{,}645222$.`],
        ["Majorer l'erreur", T`Elle est au plus $\frac12\Big(\frac1{10}-\frac1{11}\Big)<0{,}005$. En fait, $S=\frac{\pi^2}{6}\approx1{,}644934$ : l'erreur est de $0{,}0003$, contre $0{,}095$ avec $S_{10}$ seule.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la monotonie", T`Sans elle, rien ne relie $f(k)$ aux intégrales voisines. Vérifie-la, au moins à partir d'un certain rang.`],
      ["Partir d'une borne où f n'existe pas", T`Pour $f(t)=\frac1t$, on ne peut pas écrire $f(1)\leqslant\int_0^1f$. On met le premier terme à part.`],
      ["Croire que l'encadrement donne toujours un équivalent", T`Pour $f(t)=\frac{1}{2^t}$, la borne de gauche est la moitié de celle de droite. L'encadrement est juste, mais il ne donne pas d'équivalent. Ici, on calcule directement : la série est géométrique.`]
    ] }
  ],
  atoi: T`On veut $\sum_{k=1}^{+\infty}\frac{1}{k^2}$ à $10^{-6}$ près. Combien de termes faut-il si l'on s'arrête à $S_n$ ? Et si l'on ajoute le milieu de l'encadrement du reste ?`
},
/* ================================================================== 22.2 */
{
  id: "dalembert", num: "22.2", titre: "La règle de d'Alembert", court: "D'Alembert", duree: 35,
  accroche: T`Une série géométrique multiplie chaque terme par la même raison. Beaucoup de séries font presque pareil : le quotient de deux termes consécutifs n'est pas constant, mais il a une limite. Cette limite suffit souvent à conclure.`,
  avant: [["Séries géométriques et télescopiques", "series-geometriques"], ["Convergence absolue", "convergence-absolue"], ["Comparer des suites", "suites-comparaison"]],
  vignette: "quotientfig",
  blocs: [
    { type: "def", titre: "Le quotient de deux termes consécutifs", figure: "quotientfig",
      texte: T`Soit $(u_n)$ une suite de nombres réels ou complexes, non nuls à partir d'un certain rang. On regarde si le quotient suivant a une limite $\ell$, finie ou égale à $+\infty$ :`,
      formule: T`\left|\frac{u_{n+1}}{u_n}\right|\to\ell`,
      suite: T`Pour une suite géométrique de raison $q$, ce quotient est constant et vaut $|q|$.` },
    { type: "thm", titre: "Règle de d'Alembert", colle: "la règle de d'Alembert",
      enonce: T`On suppose $u_n\neq0$ à partir d'un certain rang et $\left|\frac{u_{n+1}}{u_n}\right|\to\ell$.`,
      liste: [T`Si $\ell<1$, $\sum u_n$ converge <strong>absolument</strong>.`, T`Si $\ell>1$, ou si $\ell=+\infty$, $\sum u_n$ diverge <strong>grossièrement</strong>.`, T`Si $\ell=1$, on ne peut rien conclure.`],
      demo: [
        [T`Si $\ell<1$, on choisit $q$ avec $\ell<q<1$. Que peut-on dire à partir d'un certain rang $N$ ?`, T`$|u_{n+1}|\leqslant q\,|u_n|$ pour tout $n\geqslant N$.`, T`Si $\ell<1$, soit $q$ tel que $\ell<q<1$. À partir d'un certain rang $N$, $\left|\frac{u_{n+1}}{u_n}\right|\leqslant q$, donc $|u_{n+1}|\leqslant q\,|u_n|$.`],
        [T`Majore $|u_n|$ par le terme d'une série géométrique.`, T`Par récurrence, $|u_n|\leqslant q^{n-N}|u_N|$ pour $n\geqslant N$. Or $\sum q^n$ converge : $\sum|u_n|$ converge.`, T`Par récurrence, $|u_n|\leqslant q^{n-N}|u_N|$ pour $n\geqslant N$. Comme $0\leqslant q<1$, $\sum q^n$ converge, donc $\sum|u_n|$ aussi.`],
        [T`Si $\ell>1$, que dire du sens de variation de $(|u_n|)$ ?`, T`À partir d'un certain rang, $|u_{n+1}|\geqslant|u_n|>0$ : la suite ne tend pas vers $0$.`, T`Si $\ell>1$, à partir d'un certain rang, $|u_{n+1}|\geqslant|u_n|>0$. $(|u_n|)$ est croissante et strictement positive : elle ne tend pas vers $0$, et la série diverge grossièrement.`],
        [T`Pour $\ell=1$, trouve deux exemples de natures différentes.`, T`$\frac1n$ et $\frac{1}{n^2}$ : le quotient tend vers $1$ dans les deux cas. La première série diverge, la seconde converge.`, T`Pour $u_n=\frac1n$ et pour $u_n=\frac{1}{n^2}$, le quotient tend vers $1$. La première série diverge, la seconde converge : on ne peut rien conclure.`]
      ] },
    { type: "prop", titre: "Quand s'en servir ?", items: [
      T`<strong>Oui</strong> avec des factorielles, des puissances $a^n$ ou des coefficients binomiaux : presque tout se simplifie dans le quotient.`,
      T`<strong>Non</strong> avec une fraction rationnelle, une racine ou un logarithme : le quotient tend toujours vers $1$. On cherche un équivalent, et on compare à Riemann.`,
      T`Quotients utiles : $\frac{(n+1)!}{n!}=n+1$, $\frac{a^{n+1}}{a^n}=a$, $\Big(\frac{n+1}{n}\Big)^\alpha\to1$ et $\Big(\frac{n+1}{n}\Big)^n\to e$.`
    ] },
    { type: "thm", titre: "Majorer le reste", colle: T`la majoration $|R_n|\leqslant\frac{|u_{n+1}|}{1-q}$ quand les quotients suivants sont au plus $q<1$`,
      enonce: T`Soit $q\in[0\,;\,1[$ et $n$ un entier. Si $|u_{k+1}|\leqslant q\,|u_k|$ pour tout $k\geqslant n+1$, alors $|R_n|\leqslant\frac{|u_{n+1}|}{1-q}$.`,
      note: T`C'est ce qui rend ces séries si pratiques : l'erreur est de l'ordre du premier terme négligé.`,
      demo: [
        [T`Majore $|u_{n+1+j}|$ pour $j\geqslant0$.`, T`Par récurrence, $|u_{n+1+j}|\leqslant q^j\,|u_{n+1}|$.`, T`Par récurrence sur $j$, $|u_{n+1+j}|\leqslant q^j\,|u_{n+1}|$ pour tout $j\geqslant0$. La série converge donc absolument.`],
        [T`Additionne.`, T`$|R_n|\leqslant\sum_{j=0}^{+\infty}|u_{n+1+j}|\leqslant|u_{n+1}|\sum_{j=0}^{+\infty}q^j=\frac{|u_{n+1}|}{1-q}$.`, T`$|R_n|\leqslant\sum_{j=0}^{+\infty}|u_{n+1+j}|$, et cette somme est au plus $|u_{n+1}|\sum_{j=0}^{+\infty}q^j=\frac{|u_{n+1}|}{1-q}$.`]
      ] },
    { type: "methode", titre: "Simplifier le quotient avant de passer à la limite",
      texte: T`On écrit $\frac{u_{n+1}}{u_n}$, on regroupe les facteurs qui se ressemblent, on simplifie, puis on cherche la limite.`,
      exemple: T`Nature de $\sum\frac{n!}{n^n}$.`,
      etapes: [
        ["Écrire le quotient", T`$\frac{u_{n+1}}{u_n}=\frac{(n+1)!}{n!}\times\frac{n^n}{(n+1)^{n+1}}$.`],
        ["Simplifier", T`$\frac{(n+1)!}{n!}=n+1$, donc $\frac{u_{n+1}}{u_n}=\frac{n^n}{(n+1)^n}=\Big(1+\frac1n\Big)^{-n}$.`],
        ["Conclure", T`$\Big(1+\frac1n\Big)^n\to e$, donc $\ell=\frac1e<1$ : la série converge.`]
      ] },
    { type: "pieges", items: [
      ["Se contenter d'un quotient inférieur à 1", T`Pour $u_n=\frac1n$, $\frac{u_{n+1}}{u_n}<1$ pour tout $n$, et la série diverge. C'est la <strong>limite</strong> qui doit être strictement inférieure à $1$.`],
      ["Confondre la limite du quotient et la somme", T`$\ell$ donne la nature de la série. Elle ne dit rien de sa somme.`],
      ["Oublier la valeur absolue", T`Pour $u_n=\frac{(-3)^n}{n!}$, ou pour des termes complexes, on étudie $\left|\frac{u_{n+1}}{u_n}\right|$.`]
    ] }
  ],
  atoi: T`Pour quels réels $x\geqslant0$ la série $\sum\binom{2n}nx^n$ converge-t-elle ? La règle ne dit rien pour $x=\frac14$ : montre qu'alors la suite $(n\,u_n)$ est croissante, et conclus.`
},
/* ================================================================== 22.3 */
{
  id: "alternees-reste", num: "22.3", titre: "Séries alternées et reste", court: "Séries alternées", duree: 40,
  accroche: T`$1-\frac12+\frac13-\frac14+\cdots$ converge, alors que $1+\frac12+\frac13+\frac14+\cdots$ diverge. Les signes compensent. Et comme les sommes partielles passent sans cesse d'un côté à l'autre du but, on sait toujours où il se trouve.`,
  avant: [["Limite monotone et suites adjacentes", "monotones"], ["Convergence absolue", "convergence-absolue"], ["Calculer avec les développements limités", "operations-dl"]],
  vignette: "zigzagfig",
  blocs: [
    { type: "def", titre: "Série alternée", figure: "zigzagfig",
      texte: T`Une série réelle est <strong>alternée</strong> si deux termes consécutifs sont toujours de signes contraires, au sens large. Elle s'écrit, au signe près,`,
      formule: T`\sum(-1)^na_n\quad\text{avec }a_n\geqslant0`,
      suite: T`Dans la suite, $S_n=\sum_{k=0}^{n}(-1)^ka_k$ et, si la série converge, $S$ est sa somme et $R_n=S-S_n$.` },
    { type: "thm", titre: "Théorème des séries alternées", colle: "le théorème des séries alternées, avec le signe et la majoration du reste",
      enonce: T`Si $(a_n)$ est <strong>décroissante</strong> et de limite $0$, alors $\sum(-1)^na_n$ converge. De plus, pour tout $n$ :`,
      liste: [T`$S$ est comprise entre $S_n$ et $S_{n+1}$ ;`, T`$R_n$ est du signe de son premier terme $(-1)^{n+1}a_{n+1}$, et $|R_n|\leqslant a_{n+1}$.`],
      demo: [
        [T`Calcule $S_{2n+2}-S_{2n}$ et $S_{2n+3}-S_{2n+1}$. Quels sont leurs signes ?`, T`$a_{2n+2}-a_{2n+1}\leqslant0$ et $a_{2n+2}-a_{2n+3}\geqslant0$ : les sommes de rang pair descendent, celles de rang impair montent.`, T`$S_{2n+2}-S_{2n}=a_{2n+2}-a_{2n+1}\leqslant0$ et $S_{2n+3}-S_{2n+1}=a_{2n+2}-a_{2n+3}\geqslant0$ : $(S_{2n})$ est décroissante et $(S_{2n+1})$ est croissante.`],
        [T`Que devient l'écart $S_{2n}-S_{2n+1}$ ?`, T`Il vaut $a_{2n+1}$ et tend vers $0$. Les deux suites sont adjacentes : elles ont la même limite $S$, donc $S_n\to S$.`, T`$S_{2n}-S_{2n+1}=a_{2n+1}\to0$ : ces deux suites sont adjacentes. Elles ont la même limite $S$, donc $(S_n)$ tend vers $S$.`],
        [T`Où se trouve $S$ ?`, T`Au-dessus des sommes de rang impair et au-dessous de celles de rang pair : toujours entre $S_n$ et $S_{n+1}$.`, T`De plus, $S_{2n+1}\leqslant S\leqslant S_{2p}$ pour tous $n$ et $p$. Donc $S$ est toujours comprise entre $S_n$ et $S_{n+1}$.`],
        [T`Déduis-en le signe et la taille de $R_n$.`, T`$R_n=S-S_n$ a le signe de $S_{n+1}-S_n=(-1)^{n+1}a_{n+1}$, et sa valeur absolue est au plus celle de cette différence.`, T`Donc $R_n=S-S_n$ a le signe de $S_{n+1}-S_n=(-1)^{n+1}a_{n+1}$, et $|R_n|\leqslant|S_{n+1}-S_n|=a_{n+1}$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$\sum\frac{(-1)^n}{n^\alpha}$ converge si et seulement si $\alpha>0$. Elle converge <strong>absolument</strong> si et seulement si $\alpha>1$.`,
      T`Si $(a_n)$ ne décroît qu'à partir du rang $N$, la série converge encore, mais la majoration du reste n'est valable que pour $n\geqslant N$.`,
      T`Une série alternée qui converge peut ne pas converger absolument. On n'a alors pas le droit de changer l'ordre de ses termes.`
    ] },
    { type: "thm", titre: "Pour aller plus loin : la moitié du dernier terme",
      enonce: T`On suppose de plus que la suite des différences $(a_n-a_{n+1})$ est décroissante. Alors, pour $n\geqslant1$, $\frac{a_{n+1}}{2}\leqslant|R_n|\leqslant\frac{a_n}{2}$.`,
      note: T`La somme est donc presque au milieu de $S_n$ et de $S_{n+1}$ : $\frac{S_n+S_{n+1}}{2}$ est une bien meilleure valeur approchée que $S_{n+1}$.`,
      demo: [
        [T`Écris $|R_n|$ comme une somme de différences.`, T`$|R_n|=(a_{n+1}-a_{n+2})+(a_{n+3}-a_{n+4})+\cdots$`, T`Comme $R_n$ a le signe de son premier terme, on regroupe deux par deux : $|R_n|=\sum_{j=0}^{+\infty}(a_{n+1+2j}-a_{n+2+2j})$.`],
        [T`Compare $|R_n|$ et $|R_{n+1}|$.`, T`Chaque différence de $|R_{n+1}|$ est au plus égale à celle de même rang de $|R_n|$ : $|R_{n+1}|\leqslant|R_n|$.`, T`Les différences décroissent, donc chaque terme de $|R_{n+1}|$ est au plus égal au terme de même rang de $|R_n|$ : $|R_{n+1}|\leqslant|R_n|$.`],
        [T`Combien vaut $|R_n|+|R_{n+1}|$ ?`, T`$R_n-R_{n+1}=(-1)^{n+1}a_{n+1}$, et ces deux restes sont de signes contraires : $|R_n|+|R_{n+1}|=a_{n+1}$.`, T`$R_n$ et $R_{n+1}$ sont de signes contraires et $R_n-R_{n+1}=(-1)^{n+1}a_{n+1}$, donc $|R_n|+|R_{n+1}|=a_{n+1}$.`],
        [T`Conclus.`, T`$2|R_n|\geqslant a_{n+1}$. Au rang précédent, $|R_{n-1}|+|R_n|=a_n$ donne $2|R_n|\leqslant a_n$.`, T`Donc $2|R_n|\geqslant a_{n+1}$. Au rang précédent, $|R_{n-1}|+|R_n|=a_n$ avec $|R_n|\leqslant|R_{n-1}|$, donc $2|R_n|\leqslant a_n$.`]
      ] },
    { type: "methode", titre: "Développer quand le théorème ne s'applique pas",
      texte: T`On développe $u_n$ jusqu'à un terme absolument convergent. Chaque morceau se traite séparément : alterné simple, de signe constant, ou absolument convergent.`,
      exemple: T`Nature de $\sum_{n\geqslant2}\ln\Big(1+\frac{(-1)^n}{\sqrt n}\Big)$.`,
      etapes: [
        ["Développer", T`$\ln(1+x)=x-\frac{x^2}{2}+O(x^3)$, donc $u_n=\frac{(-1)^n}{\sqrt n}-\frac{1}{2n}+O\Big(\frac{1}{n\sqrt n}\Big)$.`],
        ["Étudier chaque morceau", T`$\sum\frac{(-1)^n}{\sqrt n}$ converge (théorème), $\sum\frac{1}{2n}$ diverge, et la dernière converge absolument.`],
        ["Conclure", T`Une seule des trois diverge : $\sum u_n$ diverge. Pourtant, $u_n\sim\frac{(-1)^n}{\sqrt n}$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier de vérifier la décroissance", T`$\frac{1}{\sqrt n+(-1)^n}$ tend vers $0$ sans être décroissante, et la série alternée associée diverge.`],
      ["Conclure avec un équivalent", T`Un équivalent ne donne la nature d'une série que si son signe est constant à partir d'un certain rang.`],
      ["Majorer le reste par le dernier terme calculé", T`C'est le premier terme <strong>négligé</strong>, $a_{n+1}$, qui majore $|R_n|$.`]
    ] }
  ],
  atoi: T`La série $\sum_{n\geqslant1}(-1)^n\big(\sqrt[n]n-1\big)$ converge-t-elle ? Converge-t-elle absolument ?`
},
/* ================================================================== 22.4 */
{
  id: "produit-cauchy", num: "22.4", titre: "Produit de Cauchy", court: "Produit de Cauchy", duree: 35,
  accroche: T`Pour multiplier deux polynômes, on regroupe les termes de même degré. Peut-on faire pareil avec deux sommes infinies ? Oui, à condition que les séries convergent absolument. On obtient au passage la règle $e^{a+b}=e^ae^b$.`,
  avant: [["Convergence absolue", "convergence-absolue"], ["La série exponentielle", "serie-exponentielle"], ["Polynômes et degré", "polynomes-degre"]],
  vignette: "carretrianglefig",
  blocs: [
    { type: "def", titre: "Produit de Cauchy de deux séries", figure: "carretrianglefig",
      texte: T`Le <strong>produit de Cauchy</strong> des séries $\sum a_n$ et $\sum b_n$, dont les termes commencent au rang $0$, est la série $\sum c_n$, avec`,
      formule: T`c_n=\sum_{k=0}^{n}a_kb_{n-k}=a_0b_n+a_1b_{n-1}+\cdots+a_nb_0`,
      suite: T`$c_n$ regroupe tous les produits $a_pb_q$ tels que $p+q=n$, comme le coefficient de $X^n$ dans un produit de polynômes.` },
    { type: "thm", titre: "Produit de deux séries absolument convergentes", colle: "le produit de Cauchy de deux séries absolument convergentes",
      enonce: T`Si $\sum a_n$ et $\sum b_n$ convergent <strong>absolument</strong>, leur produit de Cauchy converge absolument, et $\sum_{n=0}^{+\infty}c_n=\Big(\sum_{n=0}^{+\infty}a_n\Big)\Big(\sum_{n=0}^{+\infty}b_n\Big)$.`,
      note: T`Au programme de deuxième année en PC, PSI et PT, où la démonstration n'est pas exigible. En MP et en MPI, c'est un résultat de première année.`,
      demo: [
        [T`On note $A_n$, $B_n$, $C_n$ les sommes partielles. Quels couples $(p,q)$ interviennent dans $A_nB_n$ ? Et dans $C_n$ ?`, T`$A_nB_n$ : le carré $0\leqslant p,q\leqslant n$. $C_n$ : le triangle $p+q\leqslant n$. Le triangle est dans le carré.`, T`Soit $A_n$, $B_n$, $C_n$ les sommes partielles. $A_nB_n$ est la somme des $a_pb_q$ sur le carré $0\leqslant p,q\leqslant n$, et $C_n$ est leur somme sur le triangle $p+q\leqslant n$, contenu dans ce carré.`],
        [T`Suppose d'abord tous les termes positifs. Compare $C_n$, $A_nB_n$ et $C_{2n}$.`, T`Le carré est contenu dans le triangle $p+q\leqslant2n$ : $C_n\leqslant A_nB_n\leqslant C_{2n}$.`, T`Supposons d'abord les termes positifs. Le carré est contenu dans le triangle $p+q\leqslant2n$, donc $C_n\leqslant A_nB_n\leqslant C_{2n}$.`],
        [T`Conclus dans ce cas.`, T`$(C_n)$ est croissante et majorée par $AB$ : elle converge vers $C\leqslant AB$. Et $A_nB_n\leqslant C_{2n}\leqslant C$ donne $AB\leqslant C$.`, T`$(C_n)$ est croissante et majorée par $AB$, donc elle a une limite $C\leqslant AB$. De $A_nB_n\leqslant C_{2n}\leqslant C$, on déduit $AB\leqslant C$. Donc $C=AB$.`],
        [T`Dans le cas général, majore $|A_nB_n-C_n|$.`, T`C'est la somme des $a_pb_q$ sur le carré privé du triangle. Elle est majorée par la même somme avec $|a_p|\,|b_q|$, qui tend vers $0$ d'après le cas positif.`, T`Dans le cas général, $A_nB_n-C_n$ est la somme des $a_pb_q$ sur le carré privé du triangle. Sa valeur absolue est au plus la même somme avec $|a_p|\,|b_q|$, qui tend vers $0$ d'après le cas positif. Donc $C_n\to AB$.`],
        [T`Et la convergence absolue ?`, T`$|c_n|\leqslant\sum_{k=0}^{n}|a_k|\,|b_{n-k}|$, terme général d'une série convergente d'après le cas positif.`, T`Enfin, $|c_n|\leqslant\sum_{k=0}^{n}|a_k|\,|b_{n-k}|$, et ce majorant est le terme général d'une série convergente : $\sum c_n$ converge absolument.`]
      ] },
    { type: "thm", titre: "L'exponentielle d'une somme", colle: T`$e^{z+w}=e^ze^w$ pour $z,w\in\mathbb{C}$, avec un produit de Cauchy`,
      enonce: T`Pour $z\in\mathbb{C}$, on pose $e^z=\sum_{n=0}^{+\infty}\frac{z^n}{n!}$. Alors $e^{z+w}=e^z\,e^w$ pour tous $z,w\in\mathbb{C}$.`,
      demo: [
        [T`Pourquoi peut-on faire le produit de Cauchy ?`, T`$\sum\frac{z^n}{n!}$ converge absolument pour tout $z$, d'après la règle de d'Alembert.`, T`$\sum\frac{z^n}{n!}$ et $\sum\frac{w^n}{n!}$ convergent absolument, d'après la règle de d'Alembert : on peut faire leur produit de Cauchy.`],
        [T`Calcule $c_n$. Quelle formule reconnais-tu ?`, T`$c_n=\sum_{k=0}^{n}\frac{z^k}{k!}\,\frac{w^{n-k}}{(n-k)!}=\frac{1}{n!}\sum_{k=0}^{n}\binom nkz^kw^{n-k}$ : c'est la formule du binôme.`, T`Son terme général est $c_n=\sum_{k=0}^{n}\frac{z^k}{k!}\,\frac{w^{n-k}}{(n-k)!}$, donc $n!\,c_n=\sum_{k=0}^{n}\binom nkz^kw^{n-k}=(z+w)^n$.`],
        [T`Conclus.`, T`$c_n=\frac{(z+w)^n}{n!}$, et la somme est $e^{z+w}$.`, T`Donc $e^z\,e^w=\sum_{n=0}^{+\infty}\frac{(z+w)^n}{n!}=e^{z+w}$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Si $|q|<1$, $\sum_{n=0}^{+\infty}(n+1)q^n=\frac{1}{(1-q)^2}$ : c'est le produit de $\sum q^n$ par elle-même.`,
      T`Si $|q|<1$ et si $\sum a_n$ converge absolument, $\sum_{n=0}^{+\infty}\Big(\sum_{k=0}^{n}a_kq^{n-k}\Big)=\frac{1}{1-q}\sum_{n=0}^{+\infty}a_n$.`,
      T`Si les deux séries commencent au rang $1$, on prend $c_n=\sum_{k=1}^{n-1}a_kb_{n-k}$, et la somme commence à $n=2$.`
    ] },
    { type: "methode", titre: "Reconnaître un produit de Cauchy",
      texte: T`Un terme général qui contient lui-même une somme finie $\sum_{k=0}^{n}$ est souvent un produit de Cauchy. On cherche à écrire chaque terme sous la forme $a_kb_{n-k}$.`,
      exemple: T`Calculer $\sum_{n=0}^{+\infty}\frac{1}{2^n}\Big(1+\frac1{1!}+\cdots+\frac1{n!}\Big)$.`,
      etapes: [
        ["Répartir les puissances", T`$\frac{1}{2^n}\times\frac{1}{k!}=\frac{1}{2^k\,k!}\times\frac{1}{2^{n-k}}$. Donc $a_k=\frac{1}{2^k\,k!}$ et $b_j=\frac{1}{2^j}$.`],
        ["Vérifier", T`Les deux séries sont à termes positifs et convergent : la convergence est absolue.`],
        ["Calculer", T`$\sum_{k=0}^{+\infty}\frac{(1/2)^k}{k!}=\sqrt e$ et $\sum_{j=0}^{+\infty}\frac{1}{2^j}=2$. La somme vaut $2\sqrt e$.`]
      ] },
    { type: "pieges", items: [
      ["Multiplier terme à terme", T`La somme des $a_nb_n$ n'est pas le produit des sommes. Déjà, $(a_0+a_1)(b_0+b_1)$ contient quatre produits.`],
      ["Oublier la convergence absolue", T`Avec $a_n=b_n=\frac{(-1)^n}{\sqrt{n+1}}$, les séries convergent, mais $|c_n|\geqslant1$ : le produit de Cauchy diverge grossièrement.`],
      ["Se tromper sur le nombre de termes", T`$c_n$ est une somme de $n+1$ termes, de $k=0$ à $k=n$. En particulier, $c_0=a_0b_0$.`]
    ] }
  ],
  atoi: T`Pour $|q|<1$, calcule $\sum_{n=0}^{+\infty}\frac{(n+1)(n+2)}{2}q^n$ en multipliant une fois de plus par $\sum q^n$. Que trouves-tu pour $q=\frac12$ ?`
},
/* ================================================================== 22.5 */
{
  id: "choisir-methode", num: "22.5", titre: "Nature d'une série : choisir sa méthode", court: "Choisir sa méthode", duree: 40,
  accroche: T`Tu connais maintenant tous les outils. Le jour du concours, personne ne te dira lequel prendre. Cette fiche donne un ordre dans lequel poser les questions, et deux résultats qui débloquent les cas difficiles.`,
  avant: [["Étudier une suite avec une série", "series-et-suites"], ["La règle de d'Alembert", "dalembert"], ["Séries alternées et reste", "alternees-reste"]],
  vignette: "echellefig",
  blocs: [
    { type: "def", titre: "L'échelle de Riemann", figure: "echellefig",
      texte: T`Pour savoir si une série converge absolument, on compare la taille de $|u_n|$ à celle des $\frac{1}{n^\alpha}$. Elle converge absolument dès que`,
      formule: T`u_n=O\Big(\frac{1}{n^\alpha}\Big)\quad\text{avec }\alpha>1`,
      suite: T`En pratique : s'il existe $\alpha>1$ tel que $n^\alpha u_n\to0$, la série converge absolument. Si $n|u_n|\geqslant1$ à partir d'un certain rang, elle ne converge pas absolument.` },
    { type: "prop", titre: "Poser les questions dans cet ordre", items: [
      T`<strong>1. $u_n$ tend-il vers $0$ ?</strong> Sinon, la série diverge grossièrement.`,
      T`<strong>2. Y a-t-il des factorielles ou des puissances $a^n$ ?</strong> La règle de d'Alembert.`,
      T`<strong>3. Le signe est-il constant ?</strong> Un équivalent, avec un développement limité si besoin. Avec un logarithme ou $e^{-\sqrt n}$, on étudie $n^\alpha u_n$. Si rien ne marche, on compare à une intégrale.`,
      T`<strong>4. Le signe varie ?</strong> La convergence absolue, puis le théorème des séries alternées, puis un développement en plusieurs morceaux.`
    ] },
    { type: "thm", titre: "Remplacer par un équivalent", colle: T`si $u_n\sim v_n$ avec $v_n\geqslant0$, $\sum u_n$ et $\sum v_n$ sont de même nature`,
      enonce: T`Si $u_n\sim v_n$ et si $v_n$ est de <strong>signe constant</strong> à partir d'un certain rang, alors $\sum u_n$ et $\sum v_n$ sont de même nature.`,
      demo: [
        [T`On peut supposer $v_n\geqslant0$. Traduis l'équivalence par un encadrement.`, T`$u_n=(1+\varepsilon_n)v_n$ avec $\varepsilon_n\to0$ : à partir d'un certain rang, $\frac12v_n\leqslant u_n\leqslant\frac32v_n$.`, T`Quitte à changer les signes, on suppose $v_n\geqslant0$. On écrit $u_n=(1+\varepsilon_n)v_n$ avec $\varepsilon_n\to0$. À partir d'un certain rang, $|\varepsilon_n|\leqslant\frac12$, donc $\frac12v_n\leqslant u_n\leqslant\frac32v_n$.`],
        [T`Conclus.`, T`Les deux suites sont positives : si l'une des séries converge, l'autre aussi, par comparaison.`, T`Les deux suites sont positives à partir de ce rang. Par comparaison, si l'une des deux séries converge, l'autre aussi.`]
      ] },
    { type: "thm", titre: "Regrouper les termes deux par deux", colle: T`si $u_n\to0$, $\sum u_n$ et $\sum(u_{2n}+u_{2n+1})$ sont de même nature`,
      enonce: T`Si $u_n\to0$, les séries $\sum u_n$ et $\sum(u_{2n}+u_{2n+1})$ sont de même nature et, si elles convergent, elles ont la même somme.`,
      note: T`La condition $u_n\to0$ est indispensable : pour $u_n=(-1)^n$, les termes regroupés sont nuls, et $\sum u_n$ diverge.`,
      demo: [
        [T`Quelles sont les sommes partielles de la seconde série ?`, T`$\sum_{k=0}^{n}(u_{2k}+u_{2k+1})=S_{2n+1}$.`, T`Soit $(S_n)$ les sommes partielles de $\sum u_n$. Celles de la seconde série sont $\sum_{k=0}^{n}(u_{2k}+u_{2k+1})=S_{2n+1}$.`],
        [T`Si $(S_n)$ converge, conclus.`, T`$(S_{2n+1})$ en est extraite : elle converge vers la même limite.`, T`Si $S_n\to S$, la suite extraite $(S_{2n+1})$ tend aussi vers $S$.`],
        [T`Réciproquement, si $S_{2n+1}\to S$, que devient $S_{2n}$ ?`, T`$S_{2n}=S_{2n+1}-u_{2n+1}\to S$, car $u_n\to0$. Les rangs pairs et impairs ont la même limite : $S_n\to S$.`, T`Réciproquement, si $S_{2n+1}\to S$, alors $S_{2n}=S_{2n+1}-u_{2n+1}\to S$, car $u_n\to0$. Les suites extraites de rangs pairs et impairs ont la même limite : $S_n\to S$.`]
      ] },
    { type: "methode", titre: "Passer par le logarithme",
      texte: T`Quand $u_n$ est une puissance dont l'exposant dépend de $n$, on écrit $u_n=e^{v_n}$ et on cherche un équivalent, ou un développement, de $v_n$.`,
      exemple: T`Nature de $\sum\Big(\cos\frac1n\Big)^{n^\alpha}$, selon la valeur de $\alpha>0$.`,
      etapes: [
        ["Écrire une exponentielle", T`$u_n=e^{v_n}$, avec $v_n=n^\alpha\ln\Big(\cos\frac1n\Big)\sim-\frac{n^{\alpha-2}}{2}$.`],
        [T`Si $\alpha\leqslant2$`, T`$v_n\to0$ si $\alpha<2$, et $v_n\to-\frac12$ si $\alpha=2$ : $u_n$ ne tend pas vers $0$, et la série diverge grossièrement.`],
        [T`Si $\alpha>2$`, T`À partir d'un certain rang, $v_n\leqslant-\frac{n^{\alpha-2}}{4}$, donc $n^2u_n\to0$ par croissances comparées : la série converge.`]
      ] },
    { type: "pieges", items: [
      ["Commencer par d'Alembert", T`Sur $\frac{\sqrt n+1}{n^2+3}$, le quotient tend vers $1$ et l'on a perdu son temps. Regarde d'abord la forme du terme général.`],
      ["Oublier le signe dans un équivalent", T`Quand $u_n\sim\frac{(-1)^n}{\sqrt n}$, on ne peut rien en déduire directement.`],
      ["Remplacer un exposant par son équivalent", T`$v_n\sim w_n$ n'entraîne pas $e^{v_n}\sim e^{w_n}$. Il faut $v_n-w_n\to0$.`]
    ] }
  ],
  atoi: T`Pour quels réels $p>0$ la série $\sum\Big(e-\Big(1+\frac1n\Big)^n\Big)^p$ converge-t-elle ?`
},
/* ================================================================== 22.6 */
{
  id: "stirling", num: "22.6", fil: ["mp", "pc", "psi"], titre: "La formule de Stirling", court: "Stirling", duree: 45,
  accroche: T`$100!$ a $158$ chiffres. Personne ne va multiplier cent nombres pour le savoir : une formule donne la réponse en une ligne. On y trouve $e$ et $\pi$, alors que $n!$ ne parle que d'entiers.`,
  avant: [["Étudier une suite avec une série", "series-et-suites"], ["Suites d'intégrales", "suites-integrales"], ["Développements asymptotiques", "developpements-asymptotiques"]],
  vignette: "stirlingfig",
  blocs: [
    { type: "def", titre: "La formule", figure: "stirlingfig",
      texte: T`Quand $n\to+\infty$ :`,
      formule: T`n!\ \sim\ \sqrt{2\pi n}\,\Big(\frac ne\Big)^n`,
      suite: T`C'est un <strong>équivalent</strong> : le quotient tend vers $1$, mais la différence des deux membres tend vers $+\infty$.` },
    { type: "thm", titre: "Les intégrales de Wallis", colle: T`$W_n\sim\sqrt{\frac{\pi}{2n}}$, où $W_n=\int_0^{\pi/2}\sin^n(t)\,\mathrm{d}t$`,
      enonce: T`Soit $W_n=\int_0^{\frac\pi2}\sin^n(t)\,\mathrm{d}t$. Alors $W_{2n}=\frac{(2n)!}{4^n(n!)^2}\times\frac\pi2$ et $W_n\sim\sqrt{\frac{\pi}{2n}}$.`,
      demo: [
        [T`Intègre par parties pour relier $W_{n+2}$ et $W_n$.`, T`En dérivant $\sin^{n+1}$ et en intégrant $\sin$ : $W_{n+2}=(n+1)(W_n-W_{n+2})$, donc $(n+2)W_{n+2}=(n+1)W_n$.`, T`On intègre $\sin^{n+1}(t)\times\sin(t)$ par parties : $W_{n+2}=(n+1)\int_0^{\frac\pi2}\sin^n(t)\cos^2(t)\,\mathrm{d}t$ $=(n+1)(W_n-W_{n+2})$. Donc $(n+2)W_{n+2}=(n+1)W_n$.`],
        [T`Déduis-en $W_{2n}$.`, T`$W_{2n}=\frac{(2n-1)(2n-3)\cdots1}{(2n)(2n-2)\cdots2}W_0$. On multiplie en haut et en bas par $(2n)(2n-2)\cdots2=2^nn!$.`, T`Donc $W_{2n}=\frac{(2n-1)(2n-3)\cdots1}{(2n)(2n-2)\cdots2}W_0$, avec $W_0=\frac\pi2$. En multipliant en haut et en bas par $(2n)(2n-2)\cdots2=2^nn!$, on trouve $W_{2n}=\frac{(2n)!}{4^n(n!)^2}\times\frac\pi2$.`],
        [T`Montre que $(n+1)W_nW_{n+1}$ est constante.`, T`$(n+2)W_{n+2}W_{n+1}=(n+1)W_nW_{n+1}$. Cette quantité vaut $W_0W_1=\frac\pi2$.`, T`$(n+2)W_{n+2}W_{n+1}=(n+1)W_nW_{n+1}$ : cette quantité ne dépend pas de $n$. Elle vaut $W_0W_1=\frac\pi2$.`],
        [T`Compare $W_n$ et $W_{n+1}$, et conclus.`, T`$(W_n)$ décroît : $\frac{n+1}{n+2}=\frac{W_{n+2}}{W_n}\leqslant\frac{W_{n+1}}{W_n}\leqslant1$, donc $W_{n+1}\sim W_n$. Alors $nW_n^2\to\frac\pi2$.`, T`$(W_n)$ est positive et décroissante, donc $\frac{n+1}{n+2}=\frac{W_{n+2}}{W_n}\leqslant\frac{W_{n+1}}{W_n}\leqslant1$, et $W_{n+1}\sim W_n$. Donc $nW_n^2\to\frac\pi2$ et, comme $W_n>0$, $W_n\sim\sqrt{\frac{\pi}{2n}}$.`]
      ] },
    { type: "thm", titre: "Démonstration de la formule", colle: "la formule de Stirling",
      enonce: T`$n!\sim\sqrt{2\pi n}\,\Big(\frac ne\Big)^n$.`,
      note: T`En PC et en PSI, cette démonstration n'est pas exigible. En MP et en MPI, la formule est connue depuis la première année.`,
      demo: [
        [T`Soit $x_n=\frac{n!\,e^n}{n^n\sqrt n}$. Calcule $\ln x_{n+1}-\ln x_n$ et cherche sa taille.`, T`$1-\Big(n+\frac12\Big)\ln\Big(1+\frac1n\Big)\sim-\frac{1}{12n^2}$.`, T`Soit $x_n=\frac{n!\,e^n}{n^n\sqrt n}$. On trouve $\ln x_{n+1}-\ln x_n=1-\Big(n+\frac12\Big)\ln\Big(1+\frac1n\Big)$. Un développement à l'ordre $3$ du logarithme montre que cette différence est équivalente à $-\frac{1}{12n^2}$.`],
        [T`Que peut-on dire de $(x_n)$ ?`, T`$\sum(\ln x_{n+1}-\ln x_n)$ converge, donc $\ln x_n$ a une limite finie : $x_n\to C>0$.`, T`La série $\sum(\ln x_{n+1}-\ln x_n)$ converge, donc $(\ln x_n)$ a une limite finie, et $(x_n)$ tend vers un réel $C>0$. Ainsi, $n!\sim C\sqrt n\,\Big(\frac ne\Big)^n$.`],
        [T`Remplace $n!$ et $(2n)!$ dans $\frac{(2n)!}{4^n(n!)^2}$.`, T`Tout se simplifie : $\frac{C\sqrt{2n}}{C^2\,n}=\frac{\sqrt2}{C\sqrt n}$.`, T`Donc $\frac{(2n)!}{4^n(n!)^2}\sim\frac{C\sqrt{2n}\,(2n/e)^{2n}}{4^n\,C^2\,n\,(n/e)^{2n}}$, qui se simplifie en $\frac{\sqrt2}{C\sqrt n}$.`],
        [T`Compare avec $W_{2n}$ pour trouver $C$.`, T`$W_{2n}\sim\sqrt{\frac{\pi}{4n}}$, donc $\frac{(2n)!}{4^n(n!)^2}=\frac2\pi W_{2n}\sim\frac{1}{\sqrt{\pi n}}$. D'où $C=\sqrt{2\pi}$.`, T`Or $\frac{(2n)!}{4^n(n!)^2}=\frac2\pi W_{2n}$ et $W_{2n}\sim\sqrt{\frac{\pi}{4n}}$ : c'est équivalent à $\frac{1}{\sqrt{\pi n}}$. Donc $\frac{\sqrt2}{C}=\frac{1}{\sqrt\pi}$, et $C=\sqrt{2\pi}$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$\binom{2n}n\sim\frac{4^n}{\sqrt{\pi n}}$ : c'est la troisième étape de la démonstration.`,
      T`$\ln(n!)=n\ln n-n+\frac12\ln(2\pi n)+o(1)$. En particulier, $\ln(n!)\sim n\ln n$.`,
      T`$\frac{\sqrt[n]{n!}}{n}\to\frac1e$.`
    ] },
    { type: "methode", titre: "Remplacer toutes les factorielles",
      texte: T`Un équivalent passe aux produits, aux quotients et aux puissances <strong>fixes</strong>. On remplace chaque factorielle, on met à part les racines et les puissances, et on simplifie.`,
      exemple: T`Donner un équivalent de $\frac{(3n)!}{(n!)^3}$.`,
      etapes: [
        ["Remplacer", T`$(3n)!\sim\sqrt{6\pi n}\,\Big(\frac{3n}{e}\Big)^{3n}$ et $(n!)^3\sim(2\pi n)^{\frac32}\Big(\frac ne\Big)^{3n}$.`],
        ["Les puissances", T`Le quotient de $\Big(\frac{3n}{e}\Big)^{3n}$ par $\Big(\frac ne\Big)^{3n}$ est $3^{3n}=27^n$.`],
        ["Les racines", T`$\frac{\sqrt{6\pi n}}{2\pi n\sqrt{2\pi n}}=\frac{\sqrt3}{2\pi n}$. Donc $\frac{(3n)!}{(n!)^3}\sim\frac{\sqrt3}{2\pi n}\,27^n$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier un facteur 2", T`$(2n)!\sim\sqrt{4\pi n}\,\Big(\frac{2n}{e}\Big)^{2n}$ : on remplace <strong>tous</strong> les $n$ par $2n$.`],
      ["Passer un équivalent à l'exponentielle", T`$\ln(n!)\sim n\ln n$ est vrai, mais $n!\sim n^n$ est faux : $\frac{n!}{n^n}\to0$.`],
      ["Élever à une puissance qui dépend de n", T`$1+\frac1n\sim1$, mais $\Big(1+\frac1n\Big)^n$ n'est pas équivalent à $1^n$.`]
    ] }
  ],
  atoi: T`On lance $2n$ fois une pièce équilibrée. Donne un équivalent de la probabilité d'obtenir exactement $n$ fois pile. Que vaut-elle environ pour $100$ lancers ?`
},
/* ================================================================== 22.7 */
{
  id: "sommation-comparaisons", num: "22.7", fil: ["mp"], titre: "Sommation des relations de comparaison", court: "Sommer un équivalent", duree: 45,
  accroche: T`Additionner des équivalents est interdit... sauf quand on additionne une infinité de termes, tous du même côté. On obtient alors un équivalent du reste, ou de la somme partielle. C'est l'outil le plus puissant pour estimer une suite.`,
  avant: [["Estimer une somme ou un reste", "sommes-integrales"], ["Comparer des suites", "suites-comparaison"], ["Étudier une suite avec une série", "series-et-suites"]],
  vignette: "sommerfig",
  blocs: [
    { type: "def", titre: "La suite de référence", figure: "sommerfig",
      texte: T`On compare une suite $(u_n)$, réelle ou complexe, à une suite $(v_n)$ <strong>positive</strong> à partir d'un certain rang. La nature de $\sum v_n$ décide de ce que l'on compare :`,
      formule: [T`\sum v_n\text{ converge : les restes}`, T`\sum v_n\text{ diverge : les sommes partielles}`],
      suite: T`Si $(v_n)$ est négative à partir d'un certain rang, on change tous les signes. Mais son signe doit être constant.` },
    { type: "thm", titre: "Cas convergent : les restes", colle: "la sommation des relations de comparaison dans le cas convergent",
      enonce: T`Soit $v_n\geqslant0$ telle que $\sum v_n$ <strong>converge</strong>. Quand $n\to+\infty$ :`,
      liste: [T`si $u_n=o(v_n)$, $\sum u_n$ converge et $\sum_{k=n+1}^{+\infty}u_k=o\Big(\sum_{k=n+1}^{+\infty}v_k\Big)$ ; de même avec $O$ ;`, T`si $u_n\sim v_n$, $\sum u_n$ converge et $\sum_{k=n+1}^{+\infty}u_k\sim\sum_{k=n+1}^{+\infty}v_k$.`],
      demo: [
        [T`On suppose $u_n=o(v_n)$. Soit $\varepsilon>0$ : que peut-on écrire à partir d'un certain rang $N$ ?`, T`$|u_k|\leqslant\varepsilon v_k$ pour tout $k\geqslant N$. Donc $\sum u_k$ converge absolument.`, T`Supposons $u_n=o(v_n)$, et soit $\varepsilon>0$. Il existe $N$ tel que $|u_k|\leqslant\varepsilon v_k$ pour tout $k\geqslant N$. Donc $\sum u_k$ converge absolument.`],
        [T`Additionne à partir de $n+1$, avec $n\geqslant N$.`, T`$\Big|\sum_{k=n+1}^{+\infty}u_k\Big|\leqslant\varepsilon\sum_{k=n+1}^{+\infty}v_k$ : c'est la définition du $o$.`, T`Pour $n\geqslant N$, $\Big|\sum_{k=n+1}^{+\infty}u_k\Big|\leqslant\sum_{k=n+1}^{+\infty}|u_k|\leqslant\varepsilon\sum_{k=n+1}^{+\infty}v_k$. C'est la définition du $o$. Pour un $O$, on remplace $\varepsilon$ par une constante.`],
        [T`Et si $u_n\sim v_n$ ?`, T`$u_n-v_n=o(v_n)$ : on applique ce qui précède à $u_n-v_n$.`, T`Si $u_n\sim v_n$, $u_n-v_n=o(v_n)$. D'après ce qui précède, la différence des deux restes est négligeable devant celui de $\sum v_n$ : les restes sont équivalents.`]
      ] },
    { type: "thm", titre: "Cas divergent : les sommes partielles", colle: "la sommation des relations de comparaison dans le cas divergent",
      enonce: T`Soit $v_n\geqslant0$ telle que $\sum v_n$ <strong>diverge</strong>. Quand $n\to+\infty$ :`,
      liste: [T`si $u_n=o(v_n)$, $\sum_{k=0}^{n}u_k=o\Big(\sum_{k=0}^{n}v_k\Big)$ ; de même avec $O$ ;`, T`si $u_n\sim v_n$, $\sum u_n$ diverge et $\sum_{k=0}^{n}u_k\sim\sum_{k=0}^{n}v_k$.`],
      demo: [
        [T`On suppose $u_n=o(v_n)$. Soit $\varepsilon>0$ et $N$ tel que $|u_k|\leqslant\frac\varepsilon2v_k$ pour $k>N$. Coupe la somme en deux.`, T`$\Big|\sum_{k=0}^{n}u_k\Big|\leqslant\sum_{k=0}^{N}|u_k|+\frac\varepsilon2\sum_{k=N+1}^{n}v_k$.`, T`Supposons $u_n=o(v_n)$. Soit $\varepsilon>0$, et $N$ tel que $|u_k|\leqslant\frac\varepsilon2v_k$ pour tout $k>N$. Pour $n>N$, $\Big|\sum_{k=0}^{n}u_k\Big|\leqslant M+\frac\varepsilon2\sum_{k=0}^{n}v_k$, avec $M=\sum_{k=0}^{N}|u_k|$.`],
        [T`Le premier morceau est une constante. Pourquoi devient-il négligeable ?`, T`$\sum_{k=0}^{n}v_k\to+\infty$, car $\sum v_n$ diverge et $v_n\geqslant0$. À partir d'un certain rang, la constante est au plus $\frac\varepsilon2\sum_{k=0}^{n}v_k$.`, T`Comme $\sum v_n$ diverge et que $v_n\geqslant0$, $\sum_{k=0}^{n}v_k\to+\infty$. À partir d'un certain rang, $M\leqslant\frac\varepsilon2\sum_{k=0}^{n}v_k$.`],
        [T`Conclus, puis traite le cas $u_n\sim v_n$.`, T`$\Big|\sum_{k=0}^{n}u_k\Big|\leqslant\varepsilon\sum_{k=0}^{n}v_k$. Pour l'équivalence, on applique ce résultat à $u_n-v_n$.`, T`Alors $\Big|\sum_{k=0}^{n}u_k\Big|\leqslant\varepsilon\sum_{k=0}^{n}v_k$ : c'est le résultat voulu. Pour un $O$, on remplace $\varepsilon$ par une constante. Si $u_n\sim v_n$, on l'applique à $u_n-v_n=o(v_n)$.`]
      ] },
    { type: "thm", titre: "Un développement de la série harmonique", colle: T`$\sum_{k=1}^{n}\frac1k=\ln n+\gamma+\frac{1}{2n}+o\Big(\frac1n\Big)$`,
      enonce: T`$\sum_{k=1}^{n}\frac1k=\ln n+\gamma+\frac{1}{2n}+o\Big(\frac1n\Big)$, où $\gamma$ est la constante d'Euler.`,
      demo: [
        [T`Soit $x_n=\sum_{k=1}^{n}\frac1k-\ln n$. Donne un équivalent de $x_{k+1}-x_k$.`, T`$\frac{1}{k+1}-\ln\Big(1+\frac1k\Big)\sim-\frac{1}{2k^2}$.`, T`Soit $x_n=\sum_{k=1}^{n}\frac1k-\ln n$, qui tend vers $\gamma$. On a $x_{k+1}-x_k=\frac{1}{k+1}-\ln\Big(1+\frac1k\Big)\sim-\frac{1}{2k^2}$.`],
        [T`Écris $\gamma-x_n$ comme un reste.`, T`$\gamma-x_n=\sum_{k=n}^{+\infty}(x_{k+1}-x_k)$.`, T`Par télescopage, $\gamma-x_n=\sum_{k=n}^{+\infty}(x_{k+1}-x_k)$.`],
        [T`Somme l'équivalent.`, T`$\sum\frac{1}{k^2}$ converge et son terme est de signe constant : $\gamma-x_n\sim-\frac12\sum_{k=n}^{+\infty}\frac{1}{k^2}\sim-\frac{1}{2n}$.`, T`$\sum\frac{1}{k^2}$ converge, à termes positifs : les restes sont équivalents, et $\gamma-x_n\sim-\frac12\sum_{k=n}^{+\infty}\frac{1}{k^2}\sim-\frac{1}{2n}$. Donc $x_n=\gamma+\frac{1}{2n}+o\Big(\frac1n\Big)$.`]
      ] },
    { type: "methode", titre: "Trouver un équivalent d'une suite par ses accroissements",
      texte: T`On cherche une fonction $\varphi$ telle que $\varphi(u_{n+1})-\varphi(u_n)$ ait une limite non nulle, ou un équivalent simple. On somme, puis on revient à $u_n$.`,
      exemple: T`Soit $u_0=0$ et $u_{n+1}=u_n+e^{-u_n}$. On sait que $u_n\to+\infty$. Donner un équivalent de $u_n$.`,
      etapes: [
        ["Choisir", T`$e^{u_{n+1}}-e^{u_n}=e^{u_n}\big(e^{e^{-u_n}}-1\big)\to1$, car $e^x-1\sim x$ en $0$.`],
        ["Sommer", T`$\sum1$ diverge, à termes positifs : $e^{u_n}-e^{u_0}=\sum_{k=0}^{n-1}\big(e^{u_{k+1}}-e^{u_k}\big)\sim n$.`],
        ["Revenir à la suite", T`$e^{u_n}\sim n$, donc $u_n=\ln n+o(1)$, et $u_n\sim\ln n$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier que le signe doit être constant", T`$\frac{(-1)^n}{\sqrt n}+\frac1n\sim\frac{(-1)^n}{\sqrt n}$, mais les sommes partielles de la première série tendent vers $+\infty$, et celles de la seconde ont une limite finie.`],
      ["Comparer des sommes partielles dans le cas convergent", T`$\frac{1}{n(n+1)}\sim\frac{1}{n^2}$, mais les sommes $1$ et $\frac{\pi^2}{6}$ sont différentes. Seuls les restes sont équivalents.`],
      ["Revenir des sommes aux termes", T`$\sum_{k=1}^{n}u_k\sim n$ n'entraîne pas $u_n\sim1$ : prends $u_k=1+(-1)^k$.`]
    ] }
  ],
  atoi: T`On note $H_k=1+\frac12+\cdots+\frac1k$. Donne un équivalent de $\sum_{k=1}^{n}H_k$. Retrouve ensuite ce résultat avec l'égalité $\sum_{k=1}^{n}H_k=(n+1)H_n-n$.`
},
/* ================================================================== 22.8 */
{
  id: "cesaro", num: "22.8", fil: ["mp"], titre: "Théorème de Cesàro", court: "Cesàro", duree: 35,
  accroche: T`Si tes notes se rapprochent de $15$, ta moyenne finira par s'en rapprocher aussi, même après un début d'année difficile. Ce résultat tout simple donne l'allure de suites que l'on ne sait pas calculer.`,
  avant: [["Sommation des relations de comparaison", "sommation-comparaisons"], [T`Suites récurrentes`, "recurrentes"], ["Comparer des suites", "suites-comparaison"]],
  vignette: "cesarofig",
  blocs: [
    { type: "def", titre: "La suite des moyennes", figure: "cesarofig",
      texte: T`À une suite $(u_n)_{n\geqslant1}$, on associe la moyenne de ses $n$ premiers termes :`,
      formule: T`m_n=\frac{u_1+u_2+\cdots+u_n}{n}`,
      suite: T`Si la suite commence au rang $0$, $\frac{u_0+\cdots+u_n}{n+1}$ et $\frac{u_0+\cdots+u_{n-1}}{n}$ conviennent aussi.` },
    { type: "thm", titre: "Théorème de Cesàro", colle: "le théorème de Cesàro, pour une limite finie",
      enonce: T`Si $u_n\to\ell$, avec $\ell\in\mathbb{C}$, alors $\frac1n\sum_{k=1}^{n}u_k\to\ell$.`,
      demo: [
        [T`Ramène-toi à une limite nulle.`, T`$m_n-\ell=\frac1n\sum_{k=1}^{n}(u_k-\ell)$, et $u_k-\ell=o(1)$.`, T`$\frac1n\sum_{k=1}^{n}u_k-\ell=\frac1n\sum_{k=1}^{n}(u_k-\ell)$, et $u_k-\ell=o(1)$.`],
        [T`Quelle série de référence utiliser ?`, T`$\sum1$ : elle diverge, et ses termes sont positifs. Donc $\sum_{k=1}^{n}(u_k-\ell)=o(n)$.`, T`La série $\sum1$ diverge et ses termes sont positifs. Par sommation, $\sum_{k=1}^{n}(u_k-\ell)=o\Big(\sum_{k=1}^{n}1\Big)=o(n)$.`],
        [T`Conclus.`, T`On divise par $n$ : $m_n-\ell\to0$.`, T`On divise par $n$ : $\frac1n\sum_{k=1}^{n}u_k-\ell\to0$.`]
      ] },
    { type: "thm", titre: "Avec une limite infinie", colle: T`le théorème de Cesàro, pour une suite réelle qui tend vers $+\infty$`,
      enonce: T`Soit $(u_n)$ une suite réelle. Si $u_n\to+\infty$, alors $\frac1n\sum_{k=1}^{n}u_k\to+\infty$. De même avec $-\infty$.`,
      demo: [
        [T`Soit $A>0$. Que peut-on dire de $u_k$ à partir d'un certain rang ?`, T`Il existe $N$ tel que $u_k\geqslant2A$ pour tout $k>N$.`, T`Soit $A>0$. Il existe $N$ tel que $u_k\geqslant2A$ pour tout $k>N$.`],
        [T`Minore $m_n$ pour $n>N$.`, T`$m_n\geqslant\frac1n\sum_{k=1}^{N}u_k+\frac{n-N}{n}\times2A$.`, T`Pour $n>N$, $\frac1n\sum_{k=1}^{n}u_k\geqslant\frac1n\sum_{k=1}^{N}u_k+\frac{n-N}{n}\times2A$.`],
        [T`Conclus.`, T`Le membre de droite tend vers $2A$, donc il dépasse $A$ à partir d'un certain rang.`, T`Quand $n\to+\infty$, avec $N$ fixé, le membre de droite tend vers $2A$ : il dépasse $A$ à partir d'un certain rang. Ceci est vrai pour tout $A>0$. Pour $-\infty$, on change les signes.`]
      ] },
    { type: "thm", titre: "Le lemme de l'escalier", colle: T`si $u_{n+1}-u_n\to\ell$, alors $\frac{u_n}{n}\to\ell$`,
      enonce: T`Si $u_{n+1}-u_n\to\ell$, avec $\ell$ réel, alors $\frac{u_n}{n}\to\ell$. En particulier, si $\ell\neq0$, $u_n\sim\ell n$.`,
      demo: [
        [T`Applique le théorème de Cesàro à $(u_{k+1}-u_k)$.`, T`$\frac1n\sum_{k=0}^{n-1}(u_{k+1}-u_k)\to\ell$.`, T`Le théorème de Cesàro, appliqué à la suite $(u_{k+1}-u_k)$, donne $\frac1n\sum_{k=0}^{n-1}(u_{k+1}-u_k)\to\ell$.`],
        [T`Simplifie la somme.`, T`Elle vaut $u_n-u_0$, et $\frac{u_0}{n}\to0$. Donc $\frac{u_n}{n}\to\ell$.`, T`Cette somme est télescopique : elle vaut $u_n-u_0$. Comme $\frac{u_0}{n}\to0$, $\frac{u_n}{n}\to\ell$.`]
      ] },
    { type: "prop", titre: "Ce que le théorème ne dit pas", items: [
      T`La <strong>réciproque est fausse</strong> : les moyennes de $(-1)^n$ tendent vers $0$, et cette suite n'a pas de limite.`,
      T`Si $(u_n)$ est <strong>monotone</strong>, la réciproque est vraie : $(u_n)$ a toujours une limite, et ses moyennes ont la même.`,
      T`Si $u_n>0$ et si $\frac{u_{n+1}}{u_n}\to\ell$ avec $\ell>0$, alors $\sqrt[n]{u_n}\to\ell$ : on applique le lemme de l'escalier à $\ln u_n$.`
    ] },
    { type: "methode", titre: "Équivalent d'une suite récurrente qui tend vers 0",
      texte: T`On cherche un exposant $\beta$ pour lequel $u_{n+1}^\beta-u_n^\beta$ a une limite non nulle. Le lemme de l'escalier donne alors un équivalent de $u_n^\beta$, puis de $u_n$.`,
      exemple: T`Soit $u_0\in{]}0\,;\,\pi[$ et $u_{n+1}=\sin u_n$. On sait que $u_n\to0$ et $u_n>0$.`,
      etapes: [
        ["Développer", T`$u_{n+1}=u_n\Big(1-\frac{u_n^2}{6}+o(u_n^2)\Big)$, donc $u_{n+1}^\beta-u_n^\beta\sim-\frac\beta6u_n^{\beta+2}$ si $\beta\neq0$.`],
        ["Choisir l'exposant", T`Pour $\beta=-2$, la limite est $\frac13$ : $\frac{1}{u_{n+1}^2}-\frac{1}{u_n^2}\to\frac13$.`],
        ["Conclure", T`$\frac{1}{u_n^2}\sim\frac n3$ et $u_n>0$, donc $u_n\sim\sqrt{\frac3n}$.`]
      ] },
    { type: "pieges", items: [
      ["Utiliser la réciproque", T`$\frac{u_n}{n}\to\ell$ n'entraîne pas $u_{n+1}-u_n\to\ell$ : prends $u_n=n+(-1)^n$.`],
      [T`Oublier le cas $\ell=0$`, T`Si $u_{n+1}-u_n\to0$, on obtient seulement $u_n=o(n)$, pas un équivalent.`],
      ["Appliquer le théorème sans connaître la limite", T`Il faut d'abord savoir que $(u_n)$ a une limite. La convergence des moyennes ne le prouve pas.`]
    ] }
  ],
  atoi: T`Soit $u_n=\frac{n^n}{n!}$. Calcule la limite de $\frac{u_{n+1}}{u_n}$, et déduis-en celle de $\frac{n}{\sqrt[n]{n!}}$, sans la formule de Stirling.`
}
];
