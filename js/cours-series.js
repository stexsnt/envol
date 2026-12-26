"use strict";
/* Chapitre 18 : séries numériques. Même format que js/cours-suites.js.
   Programmes : fiches 18.1 à 18.7 communes à MPSI, MP2I, PCSI et PTSI. Séries alternées et familles sommables : MPSI et MP2I seulement.
   Critère de Cauchy hors programme partout ; semi-convergence hors programme en PCSI et en PTSI ; la règle de d'Alembert est
   au programme de deuxième année (elle est démontrée dans un exercice de la fiche 18.5). */
const COURS_SERIES = [
/* ================================================================== 18.1 */
{
  id: "convergence-serie", num: "18.1", titre: "Convergence d'une série", court: "Convergence", duree: 35,
  accroche: T`Additionner une infinité de nombres : cela a-t-il un sens ? Oui, à condition de ne jamais le faire d'un coup. On additionne les premiers termes, un par un, et on regarde où va le total.`,
  avant: [["Limites de suites", "limites-suites"], ["Sens de variation d'une suite", "suites-sens"]],
  vignette: "partiellesfig",
  blocs: [
    { type: "def", titre: "Série, sommes partielles", figure: "partiellesfig",
      texte: T`Soit $(u_n)$ une suite de nombres réels ou complexes. La <strong>série</strong> de terme général $u_n$, notée $\sum u_n$, est la suite $(S_n)$ de ses <strong>sommes partielles</strong> $S_n=u_0+u_1+\cdots+u_n$. Elle <strong>converge</strong> si $(S_n)$ a une limite finie $S$, sa <strong>somme</strong> :`,
      formule: T`\sum_{n=0}^{+\infty}u_n=\lim_{n\to+\infty}\,\sum_{k=0}^{n}u_k`,
      suite: T`Sinon, elle <strong>diverge</strong>. Dire si une série converge ou diverge, c'est donner sa <strong>nature</strong>. $\sum u_n$ désigne la série, $\sum_{n=0}^{+\infty}u_n$ un nombre, qui n'existe que si la série converge.` },
    { type: "thm", titre: "Le terme général tend vers 0", colle: T`si la série $\sum u_n$ converge, alors $u_n$ tend vers $0$, et la réciproque est fausse`,
      enonce: T`Si $\sum u_n$ converge, alors $u_n\to0$. La réciproque est fausse : $\sum\frac1n$ diverge.`,
      note: T`Si $u_n$ ne tend pas vers $0$, la série <strong>diverge grossièrement</strong>. $\sum\frac1n$ est la <strong>série harmonique</strong>.`,
      demo: [
        [T`Écris $u_n$ avec deux sommes partielles.`, T`$u_n=S_n-S_{n-1}$ pour $n\geqslant1$. Si $S_n\to S$, alors $S_{n-1}\to S$, donc $u_n\to S-S=0$.`, T`Pour $n\geqslant1$, $u_n=S_n-S_{n-1}$. Si la série converge vers $S$, $S_n\to S$ et $S_{n-1}\to S$, donc $u_n\to0$.`],
        [T`Soit $H_n=1+\frac12+\cdots+\frac1n$. Combien de termes contient $H_{2n}-H_n$ ? Quel est le plus petit ?`, T`$n$ termes, tous au moins égaux à $\frac{1}{2n}$ : $H_{2n}-H_n\geqslant n\times\frac{1}{2n}=\frac12$.`, T`Soit $H_n=\sum_{k=1}^{n}\frac1k$. $H_{2n}-H_n$ est la somme de $n$ termes, tous au moins égaux à $\frac{1}{2n}$ : $H_{2n}-H_n\geqslant\frac12$.`],
        [T`Et si $(H_n)$ avait une limite finie ?`, T`$H_{2n}-H_n$ tendrait vers $0$ : impossible. $\sum\frac1n$ diverge, alors que $\frac1n\to0$.`, T`Si $(H_n)$ avait une limite finie, $H_{2n}-H_n$ tendrait vers $0$, ce qui est impossible. Donc $\sum\frac1n$ diverge, alors que $\frac1n\to0$.`]
      ] },
    { type: "prop", titre: "Calculer avec des séries convergentes", items: [
      T`<strong>Linéarité.</strong> Si $\sum u_n$ et $\sum v_n$ convergent, $\sum(\lambda u_n+\mu v_n)$ converge, et sa somme est $\lambda\sum_{n=0}^{+\infty}u_n+\mu\sum_{n=0}^{+\infty}v_n$.`,
      T`<strong>Premiers termes.</strong> Changer un nombre fini de termes ne change pas la nature de la série. Cela change sa somme.`,
      T`<strong>Reste.</strong> Si la série converge vers $S$, son reste $R_n=S-S_n=\sum_{k=n+1}^{+\infty}u_k$ tend vers $0$ : c'est l'erreur commise quand on s'arrête à $S_n$.`,
      T`<strong>Termes complexes.</strong> $\sum u_n$ converge si et seulement si la série des parties réelles et celle des parties imaginaires convergent.`
    ] },
    { type: "methode", titre: "Premier réflexe : le terme général",
      texte: T`On cherche d'abord la limite de $u_n$. Si elle n'est pas nulle, c'est fini : la série diverge grossièrement. Si elle est nulle, on ne sait encore rien.`,
      exemple: T`Nature de $\sum\Big(1-\frac1n\Big)^n$, puis de $\sum\ln\Big(1+\frac1n\Big)$.`,
      etapes: [
        ["Première série", T`$\Big(1-\frac1n\Big)^n=e^{n\ln(1-\frac1n)}\to e^{-1}\neq0$ : elle diverge grossièrement.`],
        ["Seconde série", T`$\ln\Big(1+\frac1n\Big)\to0$ : on ne peut pas conclure. On regarde les sommes partielles.`],
        ["Sommes partielles", T`$\ln\Big(1+\frac1k\Big)=\ln(k+1)-\ln k$. En additionnant, $S_n=\ln(n+1)\to+\infty$ : elle diverge.`]
      ] },
    { type: "pieges", items: [
      [T`Conclure avec $u_n\to0$`, T`C'est l'erreur la plus fréquente du chapitre. $u_n\to0$ est nécessaire, pas suffisant : pense à $\sum\frac1n$.`],
      ["Confondre la suite et la série", T`« $(u_n)$ converge » parle des termes, « $\sum u_n$ converge » parle de leurs sommes. La suite constante égale à $1$ converge, pas la série.`],
      ["Couper une somme trop tôt", T`$\sum\Big(\frac1n-\frac{1}{n+1}\Big)$ converge, mais on ne peut pas écrire sa somme comme la différence de deux sommes infinies : les deux séries divergent.`]
    ] }
  ],
  atoi: T`$\sum u_n$ converge et $\sum v_n$ diverge. Quelle est la nature de $\sum(u_n+v_n)$ ? Et si les deux séries divergent ?`
},
/* ================================================================== 18.2 */
{
  id: "series-geometriques", num: "18.2", titre: "Séries géométriques et télescopiques", court: "Séries géométriques", duree: 35,
  accroche: T`Il y a peu de séries dont on sait calculer la somme. Deux familles suffisent pour la plupart d'entre elles : celles où l'on multiplie toujours par le même nombre, et celles où tout se simplifie.`,
  avant: [["Suites géométriques", "suites-geo"], ["Limites de suites", "limites-suites"]],
  vignette: "geoseriefig",
  blocs: [
    { type: "def", titre: "Série géométrique", figure: "geoseriefig",
      texte: T`Une <strong>série géométrique</strong> de raison $q$ a pour terme général $q^n$, à une constante près. Le nombre $q$ peut être complexe. Pour $q\neq1$ :`,
      formule: T`1+q+q^2+\cdots+q^n=\frac{1-q^{n+1}}{1-q}`,
      suite: T`Tout dépend donc de $q^{n+1}$ : a-t-il une limite ?` },
    { type: "thm", titre: "Séries géométriques", colle: "la nature et la somme des séries géométriques",
      enonce: T`Soit $q\in\mathbb{C}$. $\sum q^n$ converge si et seulement si $|q|<1$. Dans ce cas :`,
      liste: [T`$\sum_{n=0}^{+\infty}q^n=\frac{1}{1-q}$ ;`, T`$\sum_{k=n+1}^{+\infty}q^k=\frac{q^{n+1}}{1-q}$ : le reste est lui aussi une série géométrique.`],
      demo: [
        [T`Si $|q|\geqslant1$, que dire du terme général ?`, T`$|q^n|\geqslant1$ : il ne tend pas vers $0$, et la série diverge grossièrement.`, T`Si $|q|\geqslant1$, $|q^n|\geqslant1$ : le terme général ne tend pas vers $0$, la série diverge grossièrement.`],
        [T`Si $|q|<1$, quelle est la limite de la somme partielle ?`, T`$|q^{n+1}|=|q|^{n+1}\to0$, donc $\frac{1-q^{n+1}}{1-q}\to\frac{1}{1-q}$.`, T`Si $|q|<1$, $|q^{n+1}|=|q|^{n+1}\to0$, donc $S_n=\frac{1-q^{n+1}}{1-q}\to\frac{1}{1-q}$ : la série converge.`],
        [T`Et le reste ?`, T`$\frac{1}{1-q}-\frac{1-q^{n+1}}{1-q}=\frac{q^{n+1}}{1-q}$.`, T`Le reste est $\frac{1}{1-q}-\frac{1-q^{n+1}}{1-q}=\frac{q^{n+1}}{1-q}$.`]
      ] },
    { type: "thm", titre: "Séries télescopiques", colle: T`la suite $(u_n)$ et la série $\sum(u_{n+1}-u_n)$ sont de même nature`,
      enonce: T`La suite $(u_n)$ converge si et seulement si la série $\sum(u_{n+1}-u_n)$ converge. Dans ce cas, $\sum_{n=0}^{+\infty}(u_{n+1}-u_n)=\lim u_n-u_0$.`,
      demo: [
        [T`Calcule la somme partielle.`, T`$\sum_{k=0}^{n}(u_{k+1}-u_k)=u_{n+1}-u_0$ : les termes intermédiaires se simplifient.`, T`Les termes intermédiaires se simplifient : $\sum_{k=0}^{n}(u_{k+1}-u_k)=u_{n+1}-u_0$.`],
        [T`Conclus.`, T`$(u_{n+1}-u_0)$ a une limite finie si et seulement si $(u_n)$ en a une.`, T`Cette suite a une limite finie si et seulement si $(u_n)$ en a une, et alors la somme de la série est $\lim u_n-u_0$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$\sum_{n=1}^{+\infty}\frac{1}{n(n+1)}=1$, car $\frac{1}{n(n+1)}=\frac1n-\frac{1}{n+1}$.`,
      T`Si la série commence au rang $m$ : $\sum_{n=m}^{+\infty}q^n=\frac{q^m}{1-q}$, soit « premier terme sur $1-q$ ».`,
      T`Une écriture décimale illimitée est une série. Ainsi, $0{,}999\ldots=\sum_{n=1}^{+\infty}\frac{9}{10^n}=1$.`
    ] },
    { type: "methode", titre: "Faire apparaître un télescopage",
      texte: T`On décompose une fraction en éléments simples, puis on écrit les premières et les dernières lignes de la somme partielle pour voir ce qui reste. On ne passe à la limite qu'à la fin.`,
      exemple: T`Calculer $\sum_{n=1}^{+\infty}\frac{1}{n(n+2)}$.`,
      etapes: [
        ["Décomposer", T`$\frac{1}{n(n+2)}=\frac12\Big(\frac1n-\frac{1}{n+2}\Big)$.`],
        ["Somme partielle", T`Le décalage est de $2$ : il reste deux termes au début et deux à la fin. $S_n=\frac12\Big(1+\frac12-\frac{1}{n+1}-\frac{1}{n+2}\Big)$.`],
        ["Limite", T`$S_n\to\frac12\times\frac32=\frac34$. La série converge et sa somme est $\frac34$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier d'où l'on part", T`$\sum_{n=0}^{+\infty}\frac{1}{2^n}=2$, mais $\sum_{n=1}^{+\infty}\frac{1}{2^n}=1$. Compte à partir du premier terme.`],
      [T`Utiliser la formule avec $|q|\geqslant1$`, T`$1+2+4+8+\cdots$ ne vaut pas $\frac{1}{1-2}=-1$. La formule n'a de sens que si la série converge.`],
      ["Télescoper sans limite", T`Tout se simplifie aussi dans $\sum\big(\sqrt{n+1}-\sqrt n\big)$, mais il reste $\sqrt{n+1}\to+\infty$ : la série diverge.`]
    ] }
  ],
  atoi: T`Écris $0{,}272727\ldots$ comme une série géométrique, puis comme une fraction. Un nombre dont l'écriture décimale est périodique à partir d'un certain rang est-il toujours rationnel ?`
},
/* ================================================================== 18.3 */
{
  id: "termes-positifs", num: "18.3", titre: "Séries à termes positifs", court: "Termes positifs", duree: 45,
  accroche: T`Si tous les termes sont positifs, le total ne peut que monter. Il n'y a plus que deux possibilités : il se heurte à un plafond, ou il dépasse tout. On conclut alors sans calculer de somme, en comparant.`,
  avant: [["Limites de suites", "limites-suites"], ["Suites géométriques", "suites-geo"]],
  vignette: "positifsfig",
  blocs: [
    { type: "def", titre: "Série à termes positifs", figure: "positifsfig",
      texte: T`Si $u_n\geqslant0$ pour tout $n$, la suite $(S_n)$ est <strong>croissante</strong>. D'après le théorème de la limite monotone, $\sum u_n$ converge si et seulement si ses sommes partielles sont <strong>majorées</strong>. Sinon, elles tendent vers $+\infty$, et on note`,
      formule: T`\sum_{n=0}^{+\infty}u_n=+\infty`,
      suite: T`Pour une série à termes positifs, $\sum_{n=0}^{+\infty}u_n<+\infty$ signifie donc : la série converge.` },
    { type: "thm", titre: "Comparaison", colle: "le théorème de comparaison des séries à termes positifs",
      enonce: T`On suppose $0\leqslant u_n\leqslant v_n$ pour tout $n$.`,
      liste: [T`Si $\sum v_n$ converge, alors $\sum u_n$ converge, et $\sum_{n=0}^{+\infty}u_n\leqslant\sum_{n=0}^{+\infty}v_n$ ;`, T`si $\sum u_n$ diverge, alors $\sum v_n$ diverge.`],
      note: T`Il suffit que l'inégalité soit vraie à partir d'un certain rang pour comparer les natures.`,
      demo: [
        [T`Compare les sommes partielles $U_n$ et $V_n$. Si $\sum v_n$ converge vers $V$, par quoi majorer $U_n$ ?`, T`$U_n\leqslant V_n\leqslant V$, car $(V_n)$ est croissante et tend vers $V$.`, T`On note $U_n$ et $V_n$ les sommes partielles : $U_n\leqslant V_n$. Si $\sum v_n$ converge vers $V$, $(V_n)$ est croissante, donc $V_n\leqslant V$, et $U_n\leqslant V$.`],
        [T`Conclus pour $\sum u_n$.`, T`$(U_n)$ est croissante et majorée par $V$ : elle converge, et sa limite est au plus $V$.`, T`$(U_n)$ est croissante et majorée par $V$ : elle converge, et sa limite est au plus $V$.`],
        [T`Et le second point ?`, T`C'est la contraposée du premier.`, T`Le second point est la contraposée du premier.`]
      ] },
    { type: "thm", titre: "Équivalents", colle: T`deux séries à termes positifs dont les termes généraux sont équivalents sont de même nature`,
      enonce: T`Soit $(u_n)$ et $(v_n)$ deux suites de réels <strong>positifs</strong>. Si $u_n\sim v_n$, alors $\sum u_n$ et $\sum v_n$ sont de même nature.`,
      note: T`Et si $u_n=O(v_n)$, donc aussi si $u_n=o(v_n)$ : la convergence de $\sum v_n$ entraîne celle de $\sum u_n$.`,
      demo: [
        [T`$u_n\sim v_n$ s'écrit $u_n=a_nv_n$ avec $a_n\to1$. Encadre $a_n$ à partir d'un certain rang.`, T`À partir d'un certain rang, $\frac12\leqslant a_n\leqslant2$, donc $\frac12v_n\leqslant u_n\leqslant2v_n$.`, T`On écrit $u_n=a_nv_n$ avec $a_n\to1$. À partir d'un certain rang, $\frac12\leqslant a_n\leqslant2$, et comme $v_n\geqslant0$, $\frac12v_n\leqslant u_n\leqslant2v_n$.`],
        [T`Applique deux fois la comparaison.`, T`Si $\sum v_n$ converge, $\sum2v_n$ aussi, donc $\sum u_n$. Si $\sum u_n$ converge, $\sum\frac12v_n$ aussi, donc $\sum v_n$.`, T`Si $\sum v_n$ converge, $\sum2v_n$ converge, donc $\sum u_n$ aussi. Si $\sum u_n$ converge, $\sum\frac12v_n$ converge, donc $\sum v_n$ aussi. Les deux séries sont de même nature.`]
      ] },
    { type: "methode", titre: "Chercher un équivalent simple",
      texte: T`On vérifie que les termes sont positifs, au moins à partir d'un certain rang. On cherche un équivalent simple de $u_n$, puis on reconnaît une série connue.`,
      exemple: T`Nature de $\sum\frac{1}{n^2}$, de $\sum\sin\frac1n$ et de $\sum\frac{2^n+n}{3^n-n}$.`,
      etapes: [
        ["Première série", T`$\frac{1}{n^2}\sim\frac{1}{n(n+1)}$, et $\sum\frac{1}{n(n+1)}$ converge (fiche 18.2) : la série converge.`],
        ["Deuxième série", T`$\sin\frac1n\geqslant0$ et $\sin\frac1n\sim\frac1n$ : la série diverge, comme la série harmonique.`],
        ["Troisième série", T`Le terme général est positif et équivalent à $\Big(\frac23\Big)^n$ : la série converge.`]
      ] },
    { type: "pieges", items: [
      ["Oublier le signe", T`Ces théorèmes supposent des termes positifs, au moins à partir d'un certain rang. Si tous les termes sont négatifs, on étudie $\sum(-u_n)$. Si le signe varie sans cesse, ils ne s'appliquent pas.`],
      ["Comparer dans le mauvais sens", T`$0\leqslant u_n\leqslant\frac1n$ ne donne rien : être plus petit qu'une série qui diverge ne renseigne pas.`],
      ["Confondre nature et somme", T`$u_n\sim v_n$ donne la même nature, pas la même somme : $\sum_{n=1}^{+\infty}\frac{1}{n(n+1)}=1$, alors que $\sum_{n=1}^{+\infty}\frac{1}{n^2}=\frac{\pi^2}{6}$.`]
    ] }
  ],
  atoi: T`On suppose $u_n\geqslant0$ et $\sum u_n$ convergente. Montre que $\sum u_n^2$ converge. La réciproque est-elle vraie ?`
},
/* ================================================================== 18.4 */
{
  id: "serie-integrale", num: "18.4", titre: "Comparer une série à une intégrale", court: "Séries de Riemann", duree: 45,
  accroche: T`On sait mal calculer des sommes, et bien mieux des intégrales. Un dessin avec des rectangles permet de passer de l'une à l'autre, et donne au passage l'échelle à laquelle on compare presque tout : les séries de Riemann.`,
  avant: [["Calculer une intégrale", "integrales"], ["Calculer une primitive", "primitives"]],
  vignette: "rectseriefig",
  blocs: [
    { type: "def", titre: "Encadrer par des rectangles", figure: "rectseriefig",
      texte: T`Soit $f$ continue et <strong>décroissante</strong> sur $[1\,;\,+\infty[$. Sur $[k\,;\,k+1]$, $f$ est comprise entre $f(k+1)$ et $f(k)$, donc $f(k+1)\leqslant\int_k^{k+1}f(t)\,\mathrm{d}t\leqslant f(k)$. En additionnant :`,
      formule: T`\int_1^{n+1}\!f\ \leqslant\ \sum_{k=1}^{n}f(k)\ \leqslant\ f(1)+\int_1^n\!f`,
      suite: T`Si $f$ est croissante, les inégalités changent de sens.` },
    { type: "thm", titre: "Série et intégrale", colle: "la comparaison entre une série et une intégrale, pour une fonction positive et décroissante",
      enonce: T`Soit $f$ continue, <strong>positive</strong> et <strong>décroissante</strong> sur $[1\,;\,+\infty[$. $\sum f(n)$ converge si et seulement si la suite $\Big(\int_1^nf(t)\,\mathrm{d}t\Big)$ est majorée.`,
      demo: [
        [T`On suppose les intégrales majorées par $M$. Que dire de $S_n=\sum_{k=1}^{n}f(k)$ ?`, T`$S_n\leqslant f(1)+\int_1^nf\leqslant f(1)+M$. Les termes sont positifs : la série converge.`, T`Soit $S_n=\sum_{k=1}^{n}f(k)$. Si les intégrales sont majorées par $M$, $S_n\leqslant f(1)+\int_1^nf\leqslant f(1)+M$. Les termes sont positifs : la série converge.`],
        [T`Réciproquement, on suppose que la série converge. Quelle inégalité utiliser ?`, T`$\int_1^nf\leqslant\int_1^{n+1}f\leqslant S_n$, et $S_n$ est au plus égal à la somme de la série.`, T`Réciproquement, si la série converge vers $S$, $\int_1^nf\leqslant\int_1^{n+1}f\leqslant S_n\leqslant S$, car $f$ est positive : les intégrales sont majorées.`]
      ] },
    { type: "thm", titre: "Séries de Riemann", colle: "la nature des séries de Riemann",
      enonce: T`Soit $\alpha\in\mathbb{R}$. La série $\sum\frac{1}{n^\alpha}$ converge si et seulement si $\alpha>1$.`,
      demo: [
        [T`Traite d'abord $\alpha\leqslant0$.`, T`$\frac{1}{n^\alpha}\geqslant1$ : la série diverge grossièrement.`, T`Si $\alpha\leqslant0$, $\frac{1}{n^\alpha}\geqslant1$ : la série diverge grossièrement.`],
        [T`Si $\alpha>0$ et $\alpha\neq1$, calcule $\int_1^nt^{-\alpha}\,\mathrm{d}t$.`, T`$\frac{1-n^{1-\alpha}}{\alpha-1}$. Si $\alpha>1$, c'est majoré par $\frac{1}{\alpha-1}$. Si $\alpha<1$, cela tend vers $+\infty$.`, T`Si $\alpha>0$, $t\mapsto t^{-\alpha}$ est continue, positive et décroissante sur $[1\,;\,+\infty[$. Si $\alpha\neq1$, $\int_1^nt^{-\alpha}\,\mathrm{d}t=\frac{1-n^{1-\alpha}}{\alpha-1}$. Pour $\alpha>1$, c'est majoré par $\frac{1}{\alpha-1}$ : la série converge. Pour $\alpha<1$, cela tend vers $+\infty$ : la série diverge.`],
        [T`Et $\alpha=1$ ?`, T`$\int_1^n\frac{\mathrm{d}t}{t}=\ln n\to+\infty$ : la série diverge. On retrouve la série harmonique.`, T`Si $\alpha=1$, $\int_1^n\frac{\mathrm{d}t}{t}=\ln n\to+\infty$ : la série diverge.`]
      ] },
    { type: "prop", titre: T`Se servir de l'échelle $\frac{1}{n^\alpha}$`, items: [
      T`Soit $u_n\geqslant0$. S'il existe $\alpha>1$ tel que $n^\alpha u_n\to0$, alors $u_n=o\Big(\frac{1}{n^\alpha}\Big)$ et $\sum u_n$ converge.`,
      T`Si $n\,u_n\to+\infty$, alors $u_n\geqslant\frac1n$ à partir d'un certain rang et $\sum u_n$ diverge.`,
      T`$\sum\frac{1}{n^2}$, $\sum\frac{1}{n\sqrt n}$ et $\sum\frac{1}{n^{1{,}01}}$ convergent. $\sum\frac1n$ et $\sum\frac{1}{\sqrt n}$ divergent.`
    ] },
    { type: "methode", titre: "Encadrer un reste",
      texte: T`On encadre chaque terme par deux intégrales, on additionne de $n+1$ à $N$, puis on fait tendre $N$ vers $+\infty$.`,
      exemple: T`Donner un équivalent de $R_n=\sum_{k=n+1}^{+\infty}\frac{1}{k^2}$.`,
      etapes: [
        ["Encadrer un terme", T`$t\mapsto\frac{1}{t^2}$ est décroissante. Pour $k\geqslant2$, $\int_k^{k+1}\frac{\mathrm{d}t}{t^2}\leqslant\frac{1}{k^2}\leqslant\int_{k-1}^k\frac{\mathrm{d}t}{t^2}$.`],
        ["Additionner", T`$\frac{1}{n+1}-\frac{1}{N+1}\leqslant\sum_{k=n+1}^{N}\frac{1}{k^2}\leqslant\frac1n-\frac1N$.`],
        ["Passer à la limite", T`$\frac{1}{n+1}\leqslant R_n\leqslant\frac1n$, donc $R_n\sim\frac1n$. Avec $1000$ termes, l'erreur est encore de l'ordre de $0{,}001$.`]
      ] },
    { type: "pieges", items: [
      [T`Croire que $\frac1n$ est à la limite du bon côté`, T`$\alpha=1$ est dans le mauvais camp : $\sum\frac1n$ diverge. Il faut $\alpha$ <strong>strictement</strong> supérieur à $1$.`],
      [T`Confondre $\frac{1}{n^2}$ et $\frac{1}{2^n}$`, T`La première série est de Riemann, la seconde est géométrique. Les deux convergent, mais pas à la même vitesse.`],
      [T`Conclure avec $\frac{1}{n^{1+\frac1n}}$`, T`L'exposant dépasse $1$, mais il dépend de $n$. Ici, $n^{\frac1n}\to1$, donc le terme général est équivalent à $\frac1n$ : la série diverge.`]
    ] }
  ],
  atoi: T`Quelle est la nature de $\sum_{n\geqslant2}\frac{1}{n\ln n}$ ? Quelle est la dérivée de $x\mapsto\ln(\ln x)$ ?`
},
/* ================================================================== 18.5 */
{
  id: "convergence-absolue", num: "18.5", titre: "Convergence absolue", court: "Convergence absolue", duree: 35,
  accroche: T`Que faire quand les signes changent, ou quand les termes sont complexes ? On les remplace par leurs valeurs absolues. Si la longueur totale du chemin est finie, le marcheur finit forcément par arriver quelque part.`,
  avant: [["Valeur absolue et distance", "valeur-absolue"], ["Module, argument, forme exponentielle", "complexes-module"]],
  vignette: "absoluefig",
  blocs: [
    { type: "def", titre: "Convergence absolue", figure: "absoluefig",
      texte: T`Soit $(u_n)$ une suite réelle ou complexe. La série $\sum u_n$ est <strong>absolument convergente</strong> si la série à termes positifs $\sum|u_n|$ converge, c'est-à-dire`,
      formule: T`\sum_{n=0}^{+\infty}|u_n|<+\infty`,
      suite: T`On dit aussi que la suite $(u_n)$ est <strong>sommable</strong>.` },
    { type: "thm", titre: "Absolument convergente, donc convergente", colle: "une série absolument convergente est convergente",
      enonce: T`Si $\sum u_n$ est absolument convergente, alors elle converge, et $\Big|\sum_{n=0}^{+\infty}u_n\Big|\leqslant\sum_{n=0}^{+\infty}|u_n|$.`,
      demo: [
        [T`On suppose $u_n$ réel. Encadre $u_n+|u_n|$. Que dire de $\sum(u_n+|u_n|)$ ?`, T`$0\leqslant u_n+|u_n|\leqslant2|u_n|$ : cette série à termes positifs converge, par comparaison.`, T`On suppose d'abord $u_n$ réel. $0\leqslant u_n+|u_n|\leqslant2|u_n|$, donc $\sum(u_n+|u_n|)$ converge, par comparaison de séries à termes positifs.`],
        [T`Et $\sum u_n$ ?`, T`$u_n=(u_n+|u_n|)-|u_n|$ : c'est la différence de deux séries convergentes.`, T`$u_n=(u_n+|u_n|)-|u_n|$ : par différence de deux séries convergentes, $\sum u_n$ converge.`],
        [T`Si $u_n$ est complexe, comment se ramener au cas réel ?`, T`$|\mathrm{Re}\,u_n|\leqslant|u_n|$ et $|\mathrm{Im}\,u_n|\leqslant|u_n|$ : les deux séries réelles convergent absolument, donc convergent.`, T`Si $u_n$ est complexe, $|\mathrm{Re}\,u_n|\leqslant|u_n|$ et $|\mathrm{Im}\,u_n|\leqslant|u_n|$ : les séries des parties réelles et imaginaires convergent absolument, donc convergent, et $\sum u_n$ aussi.`],
        [T`D'où vient l'inégalité ?`, T`De l'inégalité triangulaire sur les sommes partielles, en passant à la limite.`, T`Enfin, $\Big|\sum_{k=0}^{n}u_k\Big|\leqslant\sum_{k=0}^{n}|u_k|$. On passe à la limite.`]
      ] },
    { type: "thm", titre: "Dominer pour conclure", colle: T`si $u_n=O(v_n)$ avec $v_n\geqslant0$ et $\sum v_n$ convergente, alors $\sum u_n$ converge absolument`,
      enonce: T`Soit $(u_n)$ une suite complexe et $(v_n)$ une suite de réels positifs. Si $u_n=O(v_n)$ et si $\sum v_n$ converge, alors $\sum u_n$ est absolument convergente, donc convergente.`,
      demo: [
        [T`Traduis $u_n=O(v_n)$ par une inégalité.`, T`Il existe $M$ tel que $|u_n|\leqslant Mv_n$ à partir d'un certain rang.`, T`Il existe un réel $M$ tel que $|u_n|\leqslant Mv_n$ à partir d'un certain rang.`],
        [T`Conclus.`, T`$\sum Mv_n$ converge, donc $\sum|u_n|$ aussi, par comparaison.`, T`$\sum Mv_n$ converge, donc $\sum|u_n|$ converge, par comparaison de séries à termes positifs.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Avec Riemann : si $n^\alpha u_n\to0$ pour un $\alpha>1$, ou si $(n^\alpha u_n)$ est seulement bornée, $\sum u_n$ converge absolument.`,
      T`Pour une série géométrique, converger et converger absolument sont la même chose.`,
      T`La réciproque du théorème est fausse : une série peut converger sans converger absolument. En PCSI et en PTSI, aucune étude générale de ce cas n'est au programme.`
    ] },
    { type: "methode", titre: "Étudier une série de signe quelconque",
      texte: T`On majore $|u_n|$ par quelque chose de simple : un sinus ou un cosinus se majore par $1$, un logarithme se compare à une petite puissance de $n$.`,
      exemple: T`Nature de $\sum\frac{\cos(n)\ln n}{n^2}$.`,
      etapes: [
        ["Majorer", T`$|\cos n|\leqslant1$, donc $|u_n|\leqslant\frac{\ln n}{n^2}$.`],
        [T`Choisir un exposant`, T`Entre $1$ et $2$ : $n^{\frac32}|u_n|\leqslant\frac{\ln n}{\sqrt n}\to0$.`],
        ["Conclure", T`$u_n=o\Big(\frac{1}{n^{3/2}}\Big)$ et $\frac32>1$ : la série converge absolument, donc elle converge.`]
      ] },
    { type: "pieges", items: [
      ["Conclure à la divergence", T`Si $\sum|u_n|$ diverge, on ne sait rien sur $\sum u_n$. Il faut une autre méthode.`],
      ["Prendre un équivalent malgré les signes", T`Le théorème des équivalents est réservé aux termes positifs. Ici, on cherche un équivalent de $|u_n|$, puis on parle de convergence absolue.`],
      ["Remplacer l'inégalité par une égalité", T`$\sum_{n=0}^{+\infty}\Big(-\frac12\Big)^n=\frac23$, alors que la somme des valeurs absolues est $2$.`]
    ] }
  ],
  atoi: T`Soit $(a_n)$ une suite bornée et $x$ un réel tel que $|x|<1$. Montre que $\sum a_nx^n$ converge absolument. Que retrouve-t-on si $x=\frac{1}{10}$ et si les $a_n$ sont des chiffres ?`
},
/* ================================================================== 18.6 */
{
  id: "serie-exponentielle", num: "18.6", titre: "La série exponentielle", court: "Série exponentielle", duree: 40,
  accroche: T`Une calculatrice ne sait qu'additionner et multiplier. Elle affiche pourtant $e^{1{,}7}$. L'exponentielle est une somme infinie, et cette somme converge si vite que quelques termes suffisent.`,
  avant: [["Fonction exponentielle", "exponentielle"], ["Module, argument, forme exponentielle", "complexes-module"]],
  vignette: "expseriefig",
  blocs: [
    { type: "def", titre: "Série exponentielle", figure: "expseriefig",
      texte: T`Soit $z$ un nombre complexe. La <strong>série exponentielle</strong> a pour terme général $\frac{z^n}{n!}$. Ses sommes partielles sont`,
      formule: T`S_n=1+z+\frac{z^2}{2!}+\cdots+\frac{z^n}{n!}`,
      suite: T`Sur la figure, on part de $1$ et on ajoute les termes l'un après l'autre, dans le plan complexe.` },
    { type: "thm", titre: "Elle converge toujours", colle: T`la série $\sum\frac{z^n}{n!}$ converge absolument pour tout $z\in\mathbb{C}$`,
      enonce: T`Pour tout $z\in\mathbb{C}$, la série $\sum\frac{z^n}{n!}$ converge absolument.`,
      demo: [
        [T`On sait que $\frac{q^n}{n!}\to0$ pour tout $q>0$ (fiche 11.7). Prends $q=2|z|$ : que devient $\frac{|z|^n}{n!}$ ?`, T`$\frac{|z|^n}{n!}=\frac{(2|z|)^n}{n!}\times\frac{1}{2^n}$, et le premier facteur tend vers $0$.`, T`Si $z=0$, c'est évident. Sinon, $\frac{|z|^n}{n!}=\frac{(2|z|)^n}{n!}\times\frac{1}{2^n}$, et $\frac{(2|z|)^n}{n!}\to0$, car $q^n=o(n!)$ pour tout $q>0$.`],
        [T`Conclus.`, T`$\frac{z^n}{n!}=o\Big(\frac{1}{2^n}\Big)$ et $\sum\frac{1}{2^n}$ converge : la série converge absolument.`, T`Donc $\frac{z^n}{n!}=o\Big(\frac{1}{2^n}\Big)$. Comme $\sum\frac{1}{2^n}$ converge, la série converge absolument.`]
      ] },
    { type: "thm", titre: "Sa somme est l'exponentielle", colle: T`$\sum_{n=0}^{+\infty}\frac{z^n}{n!}=e^z$ pour tout $z\in\mathbb{C}$`,
      enonce: T`Pour tout $z\in\mathbb{C}$, $\sum_{n=0}^{+\infty}\frac{z^n}{n!}=e^z$.`,
      demo: [
        [T`On pose $f(t)=e^{tz}$ pour $t\in[0\,;\,1]$. Que vaut $f^{(k)}(0)$ ?`, T`$f^{(k)}(t)=z^ke^{tz}$, donc $f^{(k)}(0)=z^k$. Entre $0$ et $1$, la somme de Taylor de $f$ est $S_n$.`, T`Soit $f(t)=e^{tz}$ pour $t\in[0\,;\,1]$. $f^{(k)}(t)=z^ke^{tz}$, donc $f^{(k)}(0)=z^k$, et la somme de Taylor de $f$ entre $0$ et $1$ est $S_n=\sum_{k=0}^{n}\frac{z^k}{k!}$.`],
        [T`Majore $|f^{(n+1)}|$ sur $[0\,;\,1]$.`, T`$|z^{n+1}e^{tz}|=|z|^{n+1}e^{t\,\mathrm{Re}\,z}\leqslant|z|^{n+1}e^{|z|}$.`, T`Sur $[0\,;\,1]$, $|f^{(n+1)}(t)|=|z|^{n+1}e^{t\,\mathrm{Re}\,z}\leqslant|z|^{n+1}e^{|z|}$.`],
        [T`Applique l'inégalité de Taylor-Lagrange, vraie aussi pour les fonctions complexes.`, T`$|e^z-S_n|\leqslant e^{|z|}\frac{|z|^{n+1}}{(n+1)!}\to0$.`, T`L'inégalité de Taylor-Lagrange, vraie pour les fonctions complexes (fiche 14.9), donne $|e^z-S_n|\leqslant e^{|z|}\frac{|z|^{n+1}}{(n+1)!}\to0$. Donc $S_n\to e^z$.`]
      ] },
    { type: "prop", titre: "Conséquences", items: [
      T`$\sum_{n=0}^{+\infty}\frac{1}{n!}=e$ et $\sum_{n=0}^{+\infty}\frac{(-1)^n}{n!}=\frac1e$.`,
      T`Pour $x$ réel, avec $z=ix$ : $\cos x=\sum_{n=0}^{+\infty}\frac{(-1)^nx^{2n}}{(2n)!}$ et $\sin x=\sum_{n=0}^{+\infty}\frac{(-1)^nx^{2n+1}}{(2n+1)!}$.`,
      T`De même, $\mathrm{ch}\,x=\sum_{n=0}^{+\infty}\frac{x^{2n}}{(2n)!}$ et $\mathrm{sh}\,x=\sum_{n=0}^{+\infty}\frac{x^{2n+1}}{(2n+1)!}$.`
    ] },
    { type: "methode", titre: "Se ramener à la série exponentielle",
      texte: T`Pour $\sum\frac{P(n)}{n!}$, on écrit $P(n)$ avec $1$, $n$, $n(n-1)$… : chaque facteur se simplifie avec la factorielle. Puis on décale l'indice.`,
      exemple: T`Calculer $\sum_{n=0}^{+\infty}\frac{n^2}{n!}$.`,
      etapes: [
        ["Décomposer", T`$n^2=n(n-1)+n$.`],
        ["Simplifier", T`$\frac{n(n-1)}{n!}=\frac{1}{(n-2)!}$ pour $n\geqslant2$, et $\frac{n}{n!}=\frac{1}{(n-1)!}$ pour $n\geqslant1$. Les premiers termes manquants sont nuls.`],
        ["Décaler", T`Chacune des deux séries converge et a pour somme $\sum_{k=0}^{+\infty}\frac{1}{k!}=e$. La somme cherchée est $2e$.`]
      ] },
    { type: "pieges", items: [
      ["Simplifier sans regarder le premier terme", T`$\frac{n}{n!}=\frac{1}{(n-1)!}$ n'a pas de sens pour $n=0$. On vérifie que le terme supprimé est nul.`],
      ["Oublier un terme en décalant", T`$\sum_{n=1}^{+\infty}\frac{2^n}{n!}=e^2-1$, et non $e^2$ : il manque le terme $n=0$.`],
      ["Confondre avec la série géométrique", T`$\sum z^n$ ne converge que si $|z|<1$. Avec $n!$ au dénominateur, la série converge pour tout $z$.`]
    ] }
  ],
  atoi: T`Soit $R_n=\sum_{k=n+1}^{+\infty}\frac{1}{k!}$. Montre que $R_n\leqslant\frac{2}{(n+1)!}$. Combien de termes suffisent pour obtenir $e$ à $10^{-6}$ près ?`
},
/* ================================================================== 18.7 */
{
  id: "series-et-suites", num: "18.7", titre: "Étudier une suite avec une série", court: "Suites et séries", duree: 45,
  accroche: T`Une suite, c'est aussi la somme de ses accroissements. Si l'on sait les estimer, on sait si la suite converge, sans connaître sa limite. C'est ainsi que l'on apprivoise $n!$ et les sommes de $\frac1k$.`,
  avant: [["Limites de suites", "limites-suites"], ["Logarithme", "logarithme"]],
  vignette: "gammaseriefig",
  blocs: [
    { type: "def", titre: "De la suite à la série", figure: "gammaseriefig",
      texte: T`Toute suite est une somme partielle, à une constante près. Pour $n>1$ :`,
      formule: T`u_n=u_1+\sum_{k=1}^{n-1}(u_{k+1}-u_k)`,
      suite: T`La suite $(u_n)$ et la série $\sum(u_{n+1}-u_n)$ sont de même nature (fiche 18.2). Sur la figure, $u_n=1+\frac12+\cdots+\frac1n-\ln n$.` },
    { type: "thm", titre: "Un critère pour les suites", colle: T`si $u_{n+1}-u_n=O\Big(\frac{1}{n^\alpha}\Big)$ avec $\alpha>1$, la suite $(u_n)$ converge ; application à $H_n-\ln n$`,
      enonce: T`S'il existe $\alpha>1$ tel que $u_{n+1}-u_n=O\Big(\frac{1}{n^\alpha}\Big)$, alors $(u_n)$ converge. Ainsi, $\sum_{k=1}^{n}\frac1k-\ln n$ a une limite finie.`,
      note: T`Cette limite est la constante d'Euler, $\gamma\approx0{,}577$.`,
      demo: [
        [T`Quelle série étudier ?`, T`$\sum(u_{n+1}-u_n)$ : elle converge absolument, par comparaison à une série de Riemann. Donc $(u_n)$ converge.`, T`$\sum(u_{n+1}-u_n)$ converge absolument, par comparaison à une série de Riemann avec $\alpha>1$. Donc $(u_n)$ converge.`],
        [T`Soit $u_n=\sum_{k=1}^{n}\frac1k-\ln n$. Calcule $u_{n+1}-u_n$.`, T`$\frac{1}{n+1}-\ln\Big(1+\frac1n\Big)$.`, T`Soit $u_n=\sum_{k=1}^{n}\frac1k-\ln n$. Alors $u_{n+1}-u_n=\frac{1}{n+1}-\ln\Big(1+\frac1n\Big)$.`],
        [T`Développe à l'ordre $2$ en $\frac1n$.`, T`$\frac1n-\frac{1}{n^2}-\Big(\frac1n-\frac{1}{2n^2}\Big)+o\Big(\frac{1}{n^2}\Big)\sim-\frac{1}{2n^2}$.`, T`$u_{n+1}-u_n=\frac1n-\frac{1}{n^2}-\Big(\frac1n-\frac{1}{2n^2}\Big)$ $+\,o\Big(\frac{1}{n^2}\Big)$, donc $u_{n+1}-u_n\sim-\frac{1}{2n^2}$ : c'est un $O\Big(\frac{1}{n^2}\Big)$, et $(u_n)$ converge.`]
      ] },
    { type: "thm", titre: "L'ordre de grandeur de n!", colle: T`il existe $C>0$ tel que $n!\sim C\sqrt n\,\Big(\frac ne\Big)^n$`,
      enonce: T`Il existe un réel $C>0$ tel que $n!\sim C\sqrt n\,\Big(\frac ne\Big)^n$.`,
      note: T`On admet que $C=\sqrt{2\pi}$ : c'est la <strong>formule de Stirling</strong>. Elle figure au programme de MPSI et de MP2I ; ailleurs, c'est une application.`,
      demo: [
        [T`Soit $w_n=\ln\frac{n!\,e^n}{n^n\sqrt n}$. Calcule $w_{n+1}-w_n$.`, T`$w_n=\ln(n!)+n-\Big(n+\frac12\Big)\ln n$. On trouve $w_{n+1}-w_n=1-\Big(n+\frac12\Big)\ln\Big(1+\frac1n\Big)$.`, T`Soit $w_n=\ln\frac{n!\,e^n}{n^n\sqrt n}=\ln(n!)+n-\Big(n+\frac12\Big)\ln n$. Après simplification, $w_{n+1}-w_n=1-\Big(n+\frac12\Big)\ln\Big(1+\frac1n\Big)$.`],
        [T`Développe le logarithme à l'ordre $3$.`, T`$\Big(n+\frac12\Big)\Big(\frac1n-\frac{1}{2n^2}+\frac{1}{3n^3}+o\Big(\frac{1}{n^3}\Big)\Big)$ $=1+\frac{1}{12n^2}+o\Big(\frac{1}{n^2}\Big)$.`, T`Avec $\ln\Big(1+\frac1n\Big)=\frac1n-\frac{1}{2n^2}+\frac{1}{3n^3}+o\Big(\frac{1}{n^3}\Big)$, on obtient $\Big(n+\frac12\Big)\ln\Big(1+\frac1n\Big)$ $=1+\frac{1}{12n^2}+o\Big(\frac{1}{n^2}\Big)$.`],
        [T`Conclus sur $(w_n)$, puis sur $n!$.`, T`$w_{n+1}-w_n=O\Big(\frac{1}{n^2}\Big)$ : $(w_n)$ converge vers un réel $\ell$, et $\frac{n!\,e^n}{n^n\sqrt n}\to e^\ell=C>0$.`, T`Donc $w_{n+1}-w_n=O\Big(\frac{1}{n^2}\Big)$ : $(w_n)$ converge vers un réel $\ell$. Par continuité de l'exponentielle, $\frac{n!\,e^n}{n^n\sqrt n}\to e^\ell$. On pose $C=e^\ell>0$.`]
      ] },
    { type: "prop", titre: "Dans quel ordre chercher ?", items: [
      T`<strong>1.</strong> $u_n$ tend-il vers $0$ ? Sinon, la série diverge grossièrement.`,
      T`<strong>2.</strong> Le signe est-il constant à partir d'un certain rang ? Alors on cherche un équivalent, avec un développement limité si besoin.`,
      T`<strong>3.</strong> Le signe varie ? On étudie la convergence absolue, avec un $O$ ou un $o$.`,
      T`<strong>4.</strong> Sinon, on revient aux sommes partielles, ou on découpe $u_n$ en morceaux que l'on sait étudier.`
    ] },
    { type: "methode", titre: "Développer jusqu'au premier terme utile",
      texte: T`Quand les termes principaux se simplifient, on pousse le développement jusqu'au premier terme non nul : c'est lui qui donne l'équivalent.`,
      exemple: T`Pour quels réels $a$ la série $\sum\Big(\ln\Big(1+\frac1n\Big)-\frac an\Big)$ converge-t-elle ?`,
      etapes: [
        ["Développer", T`$u_n=\frac{1-a}{n}-\frac{1}{2n^2}+o\Big(\frac{1}{n^2}\Big)$.`],
        [T`Si $a\neq1$`, T`$u_n\sim\frac{1-a}{n}$, de signe constant à partir d'un certain rang : la série diverge.`],
        [T`Si $a=1$`, T`$u_n\sim-\frac{1}{2n^2}$, de signe constant : la série converge. La seule valeur est $a=1$.`]
      ] },
    { type: "pieges", items: [
      [T`Conclure avec $u_{n+1}-u_n\to0$`, T`Cela ne suffit pas : $\ln(n+1)-\ln n\to0$, et pourtant $\ln n\to+\infty$.`],
      ["Arrêter le développement trop tôt", T`$\ln\Big(1+\frac1n\Big)-\frac1n=o\Big(\frac1n\Big)$ est vrai, mais ne permet pas de conclure.`],
      ["Additionner des équivalents", T`$\frac{1}{n+1}\sim\frac1n$ et $\ln\Big(1+\frac1n\Big)\sim\frac1n$, mais leur différence n'est pas équivalente à $0$ : on passe par un développement limité.`]
    ] }
  ],
  atoi: T`Soit $u_n=\sum_{k=1}^{n}\frac{1}{\sqrt k}-2\sqrt n$. Montre que $(u_n)$ converge, en cherchant un équivalent de $u_{n+1}-u_n$.`
},
/* ================================================================== 18.8 */
{
  id: "series-alternees", num: "18.8", mpsi: true, titre: "Séries alternées", court: "Séries alternées", duree: 35,
  accroche: T`Un pas en avant, un pas en arrière, et des pas de plus en plus petits : on finit forcément par s'arrêter. Mieux, on sait à chaque instant de quel côté se trouve le but, et à quelle distance au plus.`,
  avant: [["Limites de suites", "limites-suites"], ["Sens de variation d'une suite", "suites-sens"]],
  vignette: "alterneefig",
  blocs: [
    { type: "def", titre: "Série alternée", figure: "alterneefig",
      texte: T`Une série est <strong>alternée</strong> si son terme général change de signe à chaque rang. Elle s'écrit`,
      formule: T`\sum(-1)^na_n\quad\text{avec }a_n\geqslant0`,
      suite: T`ou l'opposé d'une telle série. Exemple : $1-\frac12+\frac13-\frac14+\cdots$, la série harmonique alternée. Elle ne converge pas absolument.` },
    { type: "thm", titre: "Théorème des séries alternées", colle: "le théorème des séries alternées, avec l'encadrement de la somme et la majoration du reste",
      enonce: T`Soit $(a_n)$ une suite <strong>décroissante</strong> de limite $0$. Alors $\sum(-1)^na_n$ converge. De plus :`,
      liste: [T`la somme $S$ est comprise entre deux sommes partielles consécutives ;`, T`le reste $R_n=S-S_n$ est du signe de $(-1)^{n+1}$, et $|R_n|\leqslant a_{n+1}$.`],
      demo: [
        [T`Étudie séparément $(S_{2n})$ et $(S_{2n+1})$.`, T`$S_{2n+2}-S_{2n}=a_{2n+2}-a_{2n+1}\leqslant0$ et $S_{2n+3}-S_{2n+1}=a_{2n+2}-a_{2n+3}\geqslant0$. Et $S_{2n+1}-S_{2n}=-a_{2n+1}\to0$.`, T`$(S_{2n})$ est décroissante, car $S_{2n+2}-S_{2n}=a_{2n+2}-a_{2n+1}\leqslant0$. $(S_{2n+1})$ est croissante, car $S_{2n+3}-S_{2n+1}=a_{2n+2}-a_{2n+3}\geqslant0$. Et $S_{2n+1}-S_{2n}=-a_{2n+1}\to0$.`],
        [T`Quel théorème s'applique ?`, T`Celui des suites adjacentes : elles ont la même limite $S$, donc $S_n\to S$, et $S_{2n+1}\leqslant S\leqslant S_{2n}$.`, T`Ces deux suites sont adjacentes : elles ont la même limite $S$, donc $S_n\to S$. De plus, $S_{2n+1}\leqslant S\leqslant S_{2n}$ pour tout $n$.`],
        [T`Et le reste ?`, T`$S$ est entre $S_n$ et $S_{n+1}$, et ces deux sommes sont distantes de $a_{n+1}$. Donc $S-S_n$ a le signe de $S_{n+1}-S_n=(-1)^{n+1}a_{n+1}$, et $|R_n|\leqslant a_{n+1}$.`, T`$S$ est toujours comprise entre $S_n$ et $S_{n+1}$. Donc $R_n=S-S_n$ a le signe de $S_{n+1}-S_n=(-1)^{n+1}a_{n+1}$, et $|R_n|\leqslant a_{n+1}$.`]
      ] },
    { type: "thm", titre: "Une somme célèbre", colle: T`$\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{n}=\ln2$`,
      enonce: T`$1-\frac12+\frac13-\frac14+\cdots=\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{n}=\ln2$.`,
      note: T`De la même façon, avec $\frac{1}{1+t^2}$ : $1-\frac13+\frac15-\frac17+\cdots=\frac\pi4$.`,
      demo: [
        [T`Pour $t\in[0\,;\,1]$, calcule $\sum_{k=1}^{n}(-t)^{k-1}$.`, T`$\frac{1-(-t)^n}{1+t}$, car la raison $-t$ n'est pas égale à $1$.`, T`Pour $t\in[0\,;\,1]$, $\sum_{k=1}^{n}(-t)^{k-1}=\frac{1-(-t)^n}{1+t}$.`],
        [T`Intègre entre $0$ et $1$.`, T`$\sum_{k=1}^{n}\frac{(-1)^{k-1}}{k}=\ln2-\int_0^1\frac{(-t)^n}{1+t}\,\mathrm{d}t$.`, T`On intègre entre $0$ et $1$ : $\sum_{k=1}^{n}\frac{(-1)^{k-1}}{k}=\ln2-\int_0^1\frac{(-t)^n}{1+t}\,\mathrm{d}t$.`],
        [T`Majore la dernière intégrale.`, T`Sa valeur absolue est au plus $\int_0^1t^n\,\mathrm{d}t=\frac{1}{n+1}\to0$.`, T`Sa valeur absolue est au plus $\int_0^1t^n\,\mathrm{d}t=\frac{1}{n+1}$, qui tend vers $0$. On passe à la limite.`]
      ] },
    { type: "methode", titre: "Quand la décroissance manque",
      texte: T`Si $(a_n)$ n'est pas décroissante, on développe $u_n$ : un terme alterné simple, puis un terme absolument convergent ou de signe constant.`,
      exemple: T`Nature de $\sum_{n\geqslant2}\frac{(-1)^n}{\sqrt n+(-1)^n}$.`,
      etapes: [
        ["Développer", T`$\frac{(-1)^n}{\sqrt n}\times\frac{1}{1+\frac{(-1)^n}{\sqrt n}}=\frac{(-1)^n}{\sqrt n}-\frac1n+O\Big(\frac{1}{n^{3/2}}\Big)$.`],
        ["Trois morceaux", T`$\sum\frac{(-1)^n}{\sqrt n}$ converge (série alternée), $\sum\frac1n$ diverge, et la dernière converge absolument.`],
        ["Conclure", T`La série diverge. Pourtant, son terme général est équivalent à $\frac{(-1)^n}{\sqrt n}$ : un équivalent ne suffit pas.`]
      ] },
    { type: "pieges", items: [
      ["Oublier la décroissance", T`$a_n\to0$ ne suffit pas : l'exemple de la méthode est une série alternée qui diverge.`],
      ["Utiliser un équivalent", T`Deux séries alternées dont les termes sont équivalents peuvent être de natures différentes.`],
      ["Majorer le reste sans vérifier", T`$|R_n|\leqslant a_{n+1}$ vient de la décroissance. Pour une autre série convergente, le reste peut être bien plus grand que le terme suivant.`]
    ] }
  ],
  atoi: T`Combien de termes de $1-\frac12+\frac13-\cdots$ faut-il additionner pour que le théorème garantisse $\ln2$ à $10^{-3}$ près ? Compare avec la moyenne de deux sommes consécutives, par exemple $\frac{S_9+S_{10}}{2}$.`
},
/* ================================================================== 18.9 */
{
  id: "familles-positives", num: "18.9", mpsi: true, titre: "Familles de réels positifs", court: "Familles positives", duree: 40,
  accroche: T`Compter une foule rang par rang ou colonne par colonne donne le même résultat. Est-ce encore vrai pour une foule infinie ? Oui, tant que tous les nombres sont positifs.`,
  avant: [["Limites de suites", "limites-suites"], ["Suites géométriques", "suites-geo"]],
  vignette: "paquetsfig",
  blocs: [
    { type: "def", titre: "Somme d'une famille positive", figure: "paquetsfig",
      texte: T`Soit $(u_i)_{i\in I}$ une famille de réels positifs, indexée par un ensemble $I$ quelconque, par exemple $\mathbb{N}^2$ ou $\mathbb{Z}$. Sa <strong>somme</strong> est la borne supérieure des sommes finies que l'on peut former avec elle :`,
      formule: T`\sum_{i\in I}u_i=\sup_{F\subset I,\ F\text{ finie}}\ \sum_{i\in F}u_i`,
      suite: T`Elle vaut $+\infty$ si ces sommes ne sont pas majorées. La famille est <strong>sommable</strong> si sa somme est finie. Aucun ordre n'intervient dans cette définition.` },
    { type: "thm", titre: "L'ordre ne compte pas", colle: "la somme d'une série à termes positifs ne dépend pas de l'ordre des termes",
      enonce: T`Soit $(u_n)_{n\in\mathbb{N}}$ une suite de réels positifs. Alors $\sum_{n\in\mathbb{N}}u_n=\sum_{n=0}^{+\infty}u_n$. Et si $\sigma$ est une permutation de $\mathbb{N}$, $\sum_{n=0}^{+\infty}u_{\sigma(n)}=\sum_{n=0}^{+\infty}u_n$.`,
      demo: [
        [T`Compare une somme finie quelconque et une somme partielle $S_N$.`, T`Une partie finie $F$ est contenue dans un ensemble $\{0,\ldots,N\}$ : $\sum_{i\in F}u_i\leqslant S_N$. Et $S_N$ est elle-même une somme finie.`, T`Une partie finie $F$ de $\mathbb{N}$ est contenue dans un ensemble $\{0,\ldots,N\}$, donc $\sum_{i\in F}u_i\leqslant S_N$. Et chaque $S_N$ est une somme finie.`],
        [T`Que dire des deux bornes supérieures ?`, T`Elles sont égales, et celle des $S_N$ est $\sum_{n=0}^{+\infty}u_n$, car $(S_N)$ est croissante.`, T`Les deux ensembles de sommes ont donc la même borne supérieure. Celle des $S_N$ est $\sum_{n=0}^{+\infty}u_n$, car $(S_N)$ est croissante.`],
        [T`Et si l'on permute les termes ?`, T`Les sommes finies que l'on peut former sont exactement les mêmes : leur borne supérieure ne change pas.`, T`Si l'on permute les termes, les sommes finies que l'on peut former sont les mêmes : leur borne supérieure ne change pas.`]
      ] },
    { type: "thm", titre: "Sommation par paquets", colle: "la sommation par paquets pour une famille de réels positifs",
      enonce: T`On découpe $I$ en paquets $I_j$, $j\in J$, deux à deux disjoints. Pour une famille de réels <strong>positifs</strong>, $\sum_{i\in I}u_i=\sum_{j\in J}\Big(\sum_{i\in I_j}u_i\Big)$.`,
      note: T`Sur $I=A\times B$, les paquets peuvent être les lignes ou les colonnes. C'est le <strong>théorème de Fubini</strong> : $\sum_{a\in A}\sum_{b\in B}u_{a,b}=\sum_{b\in B}\sum_{a\in A}u_{a,b}$.`,
      demo: [
        [T`On note $\sigma_j$ la somme du paquet $j$. Majore la somme sur une partie finie $F$ de $I$.`, T`$F$ ne rencontre qu'un nombre fini de paquets. En regroupant, $\sum_{i\in F}u_i\leqslant\sum_{j\in J}\sigma_j$. On prend la borne supérieure.`, T`On note $\sigma_j$ la somme du paquet $I_j$. Une partie finie $F$ de $I$ ne rencontre qu'un nombre fini de paquets. En regroupant par paquets, $\sum_{i\in F}u_i\leqslant\sum_{j\in J}\sigma_j$. En prenant la borne supérieure, $\sum_{i\in I}u_i\leqslant\sum_{j\in J}\sigma_j$.`],
        [T`Dans l'autre sens, prends des paquets $j_1,\ldots,j_p$, et une partie finie $F_k$ dans chacun.`, T`$\sum_{i\in F_1}u_i+\cdots+\sum_{i\in F_p}u_i\leqslant\sum_{i\in I}u_i$, car la réunion des $F_k$ est finie. On prend la borne supérieure sur $F_1$, puis sur $F_2$, etc.`, T`Réciproquement, soit $j_1,\ldots,j_p$ dans $J$ et $F_k$ une partie finie de $I_{j_k}$. La réunion des $F_k$ est finie, donc $\sum_{i\in F_1}u_i+\cdots+\sum_{i\in F_p}u_i\leqslant\sum_{i\in I}u_i$. On prend la borne supérieure sur $F_1$, puis sur $F_2$, et ainsi de suite.`],
        [T`Conclus.`, T`$\sigma_{j_1}+\cdots+\sigma_{j_p}\leqslant\sum_{i\in I}u_i$ pour tout choix fini de paquets, donc $\sum_{j\in J}\sigma_j\leqslant\sum_{i\in I}u_i$.`, T`On obtient $\sigma_{j_1}+\cdots+\sigma_{j_p}\leqslant\sum_{i\in I}u_i$ pour tout choix fini de paquets. Donc $\sum_{j\in J}\sigma_j\leqslant\sum_{i\in I}u_i$, d'où l'égalité.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Ces égalités sont vraies dans $[0\,;\,+\infty]$ : on calcule d'abord, et on voit à la fin si la somme est finie.`,
      T`Si $0\leqslant u_i\leqslant v_i$ pour tout $i$, alors $\sum_{i\in I}u_i\leqslant\sum_{i\in I}v_i$.`,
      T`<strong>Produit.</strong> Si $a_p\geqslant0$ et $b_q\geqslant0$, $\sum_{(p,q)\in\mathbb{N}^2}a_pb_q=\Big(\sum_{p=0}^{+\infty}a_p\Big)\Big(\sum_{q=0}^{+\infty}b_q\Big)$, si ces deux sommes sont finies.`
    ] },
    { type: "methode", titre: "Échanger deux sommes",
      texte: T`On écrit la quantité comme une somme sur des couples, on décrit l'ensemble des couples, puis on somme dans l'autre sens.`,
      exemple: T`Pour $0<q<1$, calculer $\sum_{n=1}^{+\infty}nq^n$.`,
      etapes: [
        ["Écrire une double somme", T`$nq^n=\sum_{k=1}^{n}q^n$ : on somme $q^n$ sur les couples $(k,n)$ tels que $1\leqslant k\leqslant n$.`],
        ["Échanger", T`Tout est positif. À $k$ fixé, $n$ décrit les entiers à partir de $k$ : $\sum_{k=1}^{+\infty}\sum_{n=k}^{+\infty}q^n$.`],
        ["Calculer", T`$\sum_{k=1}^{+\infty}\frac{q^k}{1-q}=\frac{q}{(1-q)^2}$.`]
      ] },
    { type: "pieges", items: [
      ["Échanger avec des signes", T`Pour des réels de signe quelconque, il faut d'abord vérifier la sommabilité (fiche 18.10). Sans elle, les deux sommes peuvent être différentes.`],
      ["Mal décrire les couples", T`Si $1\leqslant k\leqslant n$, alors à $k$ fixé, $n$ part de $k$, et non de $1$. Un dessin évite l'erreur.`],
      ["Oublier un paquet", T`Les paquets doivent couvrir tout $I$ sans se chevaucher : chaque terme est compté une fois, et une seule.`]
    ] }
  ],
  atoi: T`Pour quels réels $\alpha$ la famille $\Big(\frac{1}{(p+q)^\alpha}\Big)$, indexée par les couples $(p,q)$ d'entiers strictement positifs, est-elle sommable ? Regroupe les couples pour lesquels $p+q=n$.`
},
/* ================================================================== 18.10 */
{
  id: "familles-sommables", num: "18.10", mpsi: true, titre: "Familles sommables et produit de Cauchy", titreSimple: "Familles sommables, produit de Cauchy", court: "Familles sommables", duree: 40,
  accroche: T`Avec des signes, l'ordre peut tout changer. Une seule condition rend de nouveau tout permis : que la somme des valeurs absolues soit finie. On sait alors multiplier deux séries comme deux polynômes.`,
  avant: [["Module, argument, forme exponentielle", "complexes-module"], ["Coefficients binomiaux", "denombrement"]],
  vignette: "cauchyfig",
  blocs: [
    { type: "def", titre: "Famille sommable", figure: "cauchyfig",
      texte: T`Une famille $(u_i)_{i\in I}$ de nombres réels ou complexes est <strong>sommable</strong> si`,
      formule: T`\sum_{i\in I}|u_i|<+\infty`,
      suite: T`Si $u_i$ est réel, sa somme est celle des termes positifs, moins celle des valeurs absolues des termes négatifs. Si $u_i$ est complexe, on additionne les parties réelles et les parties imaginaires. Pour $I=\mathbb{N}$, c'est la convergence absolue. L'ensemble des familles sommables se note $\ell^{\,1}(I)$.` },
    { type: "prop", titre: "Ce que la sommabilité permet", items: [
      T`<strong>Linéarité, ordre.</strong> On additionne, on multiplie par une constante, et on permute les termes sans changer la somme.`,
      T`<strong>Domination.</strong> Si $|u_i|\leqslant v_i$ et si $(v_i)$ est sommable, alors $(u_i)$ est sommable.`,
      T`<strong>Paquets et Fubini.</strong> Si la famille est sommable, on peut sommer par paquets, et échanger deux sommes. La démonstration est hors programme.`,
      T`<strong>Produit.</strong> Si $\sum a_n$ et $\sum b_n$ convergent absolument, $(a_pb_q)$ est sommable sur $\mathbb{N}^2$, de somme $\sum_{p=0}^{+\infty}a_p\times\sum_{q=0}^{+\infty}b_q$.`
    ] },
    { type: "thm", titre: "Produit de Cauchy", colle: "le produit de Cauchy de deux séries absolument convergentes",
      enonce: T`Soit $\sum a_n$ et $\sum b_n$ deux séries <strong>absolument convergentes</strong>, et $c_n=\sum_{k=0}^{n}a_kb_{n-k}$. Alors $\sum c_n$ converge absolument, et $\sum_{n=0}^{+\infty}c_n=\Big(\sum_{n=0}^{+\infty}a_n\Big)\Big(\sum_{n=0}^{+\infty}b_n\Big)$.`,
      demo: [
        [T`Quelle famille considérer ? Est-elle sommable ?`, T`$(a_pb_q)_{(p,q)\in\mathbb{N}^2}$ : elle est sommable, de somme $AB$, où $A$ et $B$ sont les sommes des deux séries.`, T`On note $A$ et $B$ les sommes des deux séries. La famille $(a_pb_q)_{(p,q)\in\mathbb{N}^2}$ est sommable, de somme $AB$.`],
        [T`Regroupe les couples d'une autre façon.`, T`Selon la valeur de $n=p+q$. Le paquet $n$ contient les couples $(k,n-k)$, $0\leqslant k\leqslant n$, et sa somme est $c_n$.`, T`On regroupe les couples selon la valeur de $n=p+q$. Le paquet $n$ contient les couples $(k,n-k)$, pour $0\leqslant k\leqslant n$, et sa somme est $c_n$.`],
        [T`Conclus.`, T`La sommation par paquets donne $\sum_{n=0}^{+\infty}c_n=AB$. Appliquée à $|a_pb_q|$, elle donne la convergence absolue, car $|c_n|\leqslant\sum_{k=0}^{n}|a_kb_{n-k}|$.`, T`La sommation par paquets donne $\sum_{n=0}^{+\infty}c_n=AB$. Appliquée à la famille $|a_pb_q|$, elle montre que $\sum_n\sum_{k=0}^{n}|a_kb_{n-k}|$ converge, et ce terme général majore $|c_n|$ : $\sum c_n$ converge absolument.`]
      ] },
    { type: "thm", titre: "L'exponentielle change les sommes en produits", colle: T`$e^{z+w}=e^ze^w$, à partir de la série exponentielle`,
      enonce: T`Pour tous $z$ et $w$ dans $\mathbb{C}$, $e^{z+w}=e^z\times e^w$, à partir de la seule définition $e^z=\sum_{n=0}^{+\infty}\frac{z^n}{n!}$.`,
      demo: [
        [T`Écris le produit de Cauchy des deux séries.`, T`Elles convergent absolument, et $c_n=\sum_{k=0}^{n}\frac{z^k}{k!}\,\frac{w^{n-k}}{(n-k)!}$.`, T`Les séries $\sum\frac{z^n}{n!}$ et $\sum\frac{w^n}{n!}$ convergent absolument. Leur produit de Cauchy a pour terme général $c_n=\sum_{k=0}^{n}\frac{z^k}{k!}\,\frac{w^{n-k}}{(n-k)!}$.`],
        [T`Fais apparaître un coefficient binomial.`, T`$c_n=\frac{1}{n!}\sum_{k=0}^{n}\binom nkz^kw^{n-k}=\frac{(z+w)^n}{n!}$. La somme est $e^{z+w}$.`, T`$c_n=\frac{1}{n!}\sum_{k=0}^{n}\binom nkz^kw^{n-k}=\frac{(z+w)^n}{n!}$, d'après la formule du binôme. Donc $e^ze^w=\sum_{n=0}^{+\infty}\frac{(z+w)^n}{n!}=e^{z+w}$.`]
      ] },
    { type: "methode", titre: "Vérifier, puis calculer",
      texte: T`On travaille d'abord avec les valeurs absolues, comme à la fiche 18.9. Si leur somme est finie, on refait le même calcul sans elles.`,
      exemple: T`Soit $q\in\mathbb{C}$ avec $|q|<1$. Calculer $\sum_{n=0}^{+\infty}(n+1)q^n$.`,
      etapes: [
        ["Reconnaître un produit", T`$(n+1)q^n=\sum_{k=0}^{n}q^kq^{n-k}$ : c'est le produit de Cauchy de $\sum q^n$ par elle-même.`],
        ["Vérifier", T`$\sum q^n$ converge absolument, car $|q|<1$.`],
        ["Conclure", T`La somme est $\frac{1}{(1-q)^2}$.`]
      ] },
    { type: "pieges", items: [
      ["Multiplier terme à terme", T`$c_n=\sum_{k=0}^{n}a_kb_{n-k}$, et non $a_nb_n$. C'est la règle du produit de deux polynômes.`],
      ["Oublier la convergence absolue", T`Le produit de Cauchy de $\sum\frac{(-1)^n}{\sqrt{n+1}}$ par elle-même diverge grossièrement, alors que cette série converge.`],
      ["Chercher la sommabilité sur la somme elle-même", T`On la démontre avec les valeurs absolues, ou les modules, et une famille positive. Le calcul de la somme vient après.`]
    ] }
  ],
  atoi: T`Soit $c_n=\sum_{k=0}^{n}\frac{1}{2^k}\times\frac{1}{3^{n-k}}$. Calcule $\sum_{n=0}^{+\infty}c_n$ de deux façons : avec le produit de Cauchy, puis en calculant d'abord $c_n$.`
}
];
