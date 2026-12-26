"use strict";
/* Problème original du chapitre 18 : une fourmi sur un élastique que l'on étire (casse-tête classique, énoncé et questions originaux).
   Fiches utiles : 18.1, 18.3, 18.4 et 18.7. Accessible à toutes les filières. */
const PROBLEMES_SERIES = [{
  id: "fourmi-elastique", titre: "La fourmi et l'élastique", minutes: 110, fiches: ["convergence-serie", "termes-positifs", "serie-integrale", "series-et-suites"],
  intro: T`Un élastique est fixé à un mur par son extrémité gauche. Il mesure $1$ mètre. Une fourmi part du mur et marche vers l'autre bout. Pendant la première minute, elle avance d'un centimètre. On tire alors sur l'élastique, d'un coup et régulièrement sur toute sa longueur : il s'allonge d'un mètre. Pendant la deuxième minute, la fourmi avance encore d'un centimètre, puis l'élastique s'allonge encore d'un mètre, et ainsi de suite. L'élastique peut s'étirer sans limite, et la fourmi ne se fatigue jamais. Atteindra-t-elle un jour l'autre bout ?`,
  parties: [
    { titre: "A. Une course perdue d'avance ?", questions: [
      { pts: 2, enonce: T`Quand on étire l'élastique, la fourmi est transportée avec lui. Expliquer pourquoi la <strong>fraction</strong> de l'élastique qu'elle a parcourue ne change pas pendant l'étirement. En déduire qu'à la fin de la $n$-ième minute de marche, cette fraction est $f_n=\frac{1}{100}\sum_{k=1}^{n}\frac1k$, tant qu'elle est inférieure à $1$.`,
        indices: [T`Quelle est la longueur de l'élastique pendant la $k$-ième minute ? Quelle fraction de cette longueur représente $1$ cm ?`],
        corrige: [T`L'élastique est étiré régulièrement : toutes les longueurs sont multipliées par un même nombre. La distance entre le mur et la fourmi, et la longueur totale, sont multipliées par ce nombre : leur quotient ne change pas.`, T`Pendant la $k$-ième minute, l'élastique mesure $100k$ cm. La fourmi avance de $1$ cm, soit une fraction $\frac{1}{100k}$. En additionnant, $f_n=\sum_{k=1}^{n}\frac{1}{100k}$.`] },
      { pts: 1, enonce: T`Quelle fraction de l'élastique a-t-elle parcourue après $4$ minutes de marche ?`,
        attendu: PR(Q(1, 48), [[Q(1, 25), T`L'élastique s'allonge : chaque centimètre représente une fraction de plus en plus petite.`], [Q(25, 12), T`N'oublie pas de diviser par $100$.`], [Q(1, 100), T`La fourmi a parcouru $4$ cm, mais pas sur un élastique de $4$ m depuis le début.`]]),
        indices: [T`Calcule $1+\frac12+\frac13+\frac14$.`],
        correction: T`$1+\frac12+\frac13+\frac14=\frac{25}{12}$, donc $f_4=\frac{25}{1200}=\frac{1}{48}$, un peu plus de $2\,\%$.` },
      { pts: 2, enonce: T`Montrer que la fourmi atteint l'autre bout de l'élastique en un temps fini.`,
        indices: [T`Quelle est la nature de la série harmonique ?`],
        corrige: [T`La série $\sum\frac1k$ est à termes positifs et diverge : ses sommes partielles tendent vers $+\infty$. Il existe donc un entier $n$ tel que $\sum_{k=1}^{n}\frac1k\geqslant100$.`, T`Au plus petit de ces entiers, la fourmi parcourt la fraction qui lui manquait : elle atteint le bout pendant la $n$-ième minute.`] }
    ] },
    { titre: "B. Combien de temps ?", questions: [
      { pts: 2, enonce: T`On note $H_n=\sum_{k=1}^{n}\frac1k$. Montrer que $\ln(n+1)\leqslant H_n\leqslant1+\ln n$ pour tout $n\geqslant1$.`,
        indices: [T`Compare $\frac1k$ aux intégrales de $t\mapsto\frac1t$ sur $[k\,;\,k+1]$ et sur $[k-1\,;\,k]$.`],
        corrige: [T`$t\mapsto\frac1t$ est décroissante sur $[1\,;\,+\infty[$. Pour $k\geqslant1$, $\int_k^{k+1}\frac{\mathrm{d}t}{t}\leqslant\frac1k$. En additionnant de $1$ à $n$, $\ln(n+1)\leqslant H_n$.`, T`Pour $k\geqslant2$, $\frac1k\leqslant\int_{k-1}^k\frac{\mathrm{d}t}{t}$. En additionnant de $2$ à $n$, $H_n-1\leqslant\ln n$. C'est vrai aussi pour $n=1$.`] },
      { pts: 2, enonce: T`Soit $N$ le nombre de minutes de marche nécessaires, c'est-à-dire le plus petit entier tel que $H_N\geqslant100$. Montrer que $e^{99}\leqslant N\leqslant e^{100}$.`,
        indices: [T`Pour majorer $N$, il suffit de trouver un entier $n\leqslant e^{100}$ pour lequel $H_n\geqslant100$.`],
        corrige: [T`$100\leqslant H_N\leqslant1+\ln N$, donc $\ln N\geqslant99$ et $N\geqslant e^{99}$.`, T`Soit $n$ la partie entière de $e^{100}$ : $n\leqslant e^{100}<n+1$. Alors $H_n\geqslant\ln(n+1)\geqslant100$. Comme $N$ est le plus petit entier qui convient, $N\leqslant n\leqslant e^{100}$.`] },
      { pts: 1, enonce: T`Pour quel entier $p$ a-t-on $10^p\leqslant e^{100}<10^{p+1}$ ? On donne $\ln10\approx2{,}302585$.`,
        attendu: ND(43, [[44, T`$\frac{100}{\ln10}\approx43{,}4$ : quelle est la partie entière ?`], [100, T`Les puissances de $e$ ne sont pas des puissances de $10$.`], [230, T`Faut-il multiplier ou diviser par $\ln10$ ?`]], { prefixe: "p=" }),
        indices: [T`$e^{100}=10^x$ : quelle est la valeur de $x$ ?`],
        correction: T`$e^{100}=10^x$ avec $x=\frac{100}{\ln10}\approx43{,}4$ : $p=43$. La fourmi marche pendant environ $10^{43}$ minutes. L'âge de l'univers est de l'ordre de $10^{16}$ minutes. Elle arrive toujours, mais il faut être patient.` }
    ] },
    { titre: "C. Des élastiques de toutes les tailles", questions: [
      { pts: 3, enonce: T`On remplace $1$ mètre par $L$ centimètres, où $L$ est un entier strictement positif : l'élastique mesure $L$ cm au départ, et s'allonge de $L$ cm après chaque minute. On note $N_L$ le plus petit entier $n$ tel que $H_n\geqslant L$. On rappelle que $H_n=\ln n+\gamma+o(1)$. Montrer que $N_L\sim e^{L-\gamma}$ quand $L\to+\infty$. Que devient la durée quand l'élastique a un centimètre de plus ?`,
        indices: [T`Encadre $L$ avec $H_{N_L}$ et $H_{N_L-1}$.`, T`Montre d'abord que $\ln N_L=L-\gamma+o(1)$.`],
        corrige: [T`$H_{N_L}\geqslant L$ et $H_n\leqslant1+\ln n$, donc $N_L\geqslant e^{L-1}\to+\infty$. Par définition de $N_L$, si $N_L\geqslant2$, $H_{N_L-1}<L\leqslant H_{N_L}=H_{N_L-1}+\frac{1}{N_L}$. Donc $0\leqslant H_{N_L}-L<\frac{1}{N_L}\to0$.`, T`Ainsi, $L=H_{N_L}+o(1)=\ln N_L+\gamma+o(1)$, donc $\ln N_L=L-\gamma+o(1)$. En composant par l'exponentielle, $N_L=e^{L-\gamma}\times e^{o(1)}\sim e^{L-\gamma}$.`, T`$\frac{N_{L+1}}{N_L}\to\frac{e^{L+1-\gamma}}{e^{L-\gamma}}=e$ : un seul centimètre de plus multiplie la durée par environ $2{,}7$.`] }
    ] },
    { titre: "D. Étirer autrement", questions: [
      { pts: 2, enonce: T`L'élastique mesure $L$ cm au départ, et sa longueur <strong>double</strong> après chaque minute. Pour quels entiers $L\geqslant1$ la fourmi atteint-elle l'autre bout ?`,
        indices: [T`Quelle est la longueur pendant la $k$-ième minute ? Quelle est la limite de la fraction parcourue ?`],
        corrige: [T`Pendant la $k$-ième minute, la longueur est $2^{k-1}L$. La fraction parcourue après $n$ minutes serait $\frac1L\sum_{k=1}^{n}\frac{1}{2^{k-1}}=\frac2L\Big(1-\frac{1}{2^n}\Big)<\frac2L$.`, T`Si $L\geqslant2$, cette fraction reste strictement inférieure à $1$ : la fourmi n'arrive jamais. Pour $L=1$, elle arrive dès la fin de la première minute.`] },
      { pts: 3, enonce: T`Soit $\alpha>0$. Pendant la $k$-ième minute, l'élastique mesure maintenant $L\,k^\alpha$ cm, où $L$ est un entier strictement positif. Pour quelles valeurs de $\alpha$ la fourmi arrive-t-elle quel que soit $L$ ? Pour $\alpha=2$, quels sont les entiers $L$ pour lesquels elle arrive ? On rappelle que $\sum_{k=1}^{+\infty}\frac{1}{k^2}=\frac{\pi^2}{6}$.`,
        indices: [T`Compare $\sum_{k=1}^{n}\frac{1}{k^\alpha}$ à $L$.`],
        corrige: [T`La fraction parcourue est $\frac1L\sum_{k=1}^{n}\frac{1}{k^\alpha}$. La fourmi arrive si et seulement s'il existe $n$ tel que $\sum_{k=1}^{n}\frac{1}{k^\alpha}\geqslant L$.`, T`Si $\alpha\leqslant1$, la série de Riemann diverge : les sommes partielles dépassent tout entier $L$, et la fourmi arrive toujours. Si $\alpha>1$, elles sont majorées par la somme $Z$ de la série : pour un entier $L>Z$, elle n'arrive jamais. La réponse est donc $\alpha\leqslant1$.`, T`Pour $\alpha=2$, $Z=\frac{\pi^2}{6}\approx1{,}64$. Si $L\geqslant2$, elle n'arrive jamais. Si $L=1$, elle arrive pendant la première minute.`] },
      { pts: 2, enonce: T`Cas général : l'élastique mesure $\ell_k>0$ pendant la $k$-ième minute, et la fourmi avance de $v>0$ par minute. Montrer que la fourmi arrive quelle que soit sa vitesse $v$ si et seulement si $\sum\frac{1}{\ell_k}$ diverge. Une galaxie lointaine s'éloigne de nous parce que l'espace lui-même s'étire. En s'appuyant sur ce problème, à quelle condition sa lumière peut-elle nous parvenir ?`,
        indices: [T`La fraction parcourue est $v\sum_{k=1}^{n}\frac{1}{\ell_k}$. Que se passe-t-il pour $v$ très petit ?`],
        corrige: [T`La fraction parcourue après $n$ minutes est $v\sum_{k=1}^{n}\frac{1}{\ell_k}$. Si la série diverge, ses sommes partielles tendent vers $+\infty$ et dépassent $\frac1v$, quel que soit $v$ : la fourmi arrive. Si elle converge vers $S$, une fourmi de vitesse $v<\frac1S$ n'arrive jamais.`, T`La lumière joue le rôle de la fourmi, et l'espace celui de l'élastique. Si l'espace ne s'étire pas trop vite, la lumière finit par arriver, même si la galaxie s'éloigne plus vite qu'elle. Si l'étirement accélère assez, comme dans la question 8, la lumière émise trop loin ne nous parviendra jamais.`] }
    ] }
  ]
}];
