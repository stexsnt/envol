"use strict";
/* Problème original du chapitre 22 : la spirale de Théodore, déroulée jusqu'à l'infini. La figure est classique ; l'énoncé et son découpage sont écrits
   pour Envol. Fiches utiles : 22.1 et 22.5. Accessible à toutes les filières. */
const PROBLEMES_SERIES2 = [{
  id: "escargot-theodore", titre: "L'escargot de Théodore", minutes: 110, fiches: ["sommes-integrales", "choisir-methode"], figure: "escargotfig",
  intro: T`On dessine un triangle rectangle dont les deux côtés de l'angle droit mesurent $1$. Son hypoténuse sert de côté à un deuxième triangle rectangle, dont l'autre côté de l'angle droit, vers l'extérieur, mesure encore $1$. Et ainsi de suite : tous les triangles ont un sommet commun $O$, et s'enroulent autour de lui comme une coquille d'escargot. Combien de triangles faut-il pour faire un tour ? Dix tours ? Et à quelle distance se trouvent deux tours successifs de la coquille ? La réponse contient un nombre célèbre, que personne n'a mis dans la construction.`,
  parties: [
    { titre: "A. Un tour, puis une infinité", questions: [
      { pts: 1, enonce: T`On numérote les triangles à partir de $1$. Montrer que l'hypoténuse du $n$-ième triangle mesure $\sqrt{n+1}$.`,
        indices: [T`Quels sont les côtés de l'angle droit du triangle numéro $n+1$ ?`],
        corrige: [T`Pour $n=1$, l'hypoténuse mesure $\sqrt{1+1}=\sqrt2$. Si celle du triangle $n$ mesure $\sqrt{n+1}$, les côtés de l'angle droit du suivant mesurent $\sqrt{n+1}$ et $1$ : son hypoténuse mesure $\sqrt{(n+1)+1}$. On conclut par récurrence.`] },
      { pts: 1, enonce: T`Soit $a_n$ l'angle du $n$-ième triangle au sommet $O$. Montrer que $a_n=\arctan\frac{1}{\sqrt n}$.`,
        indices: [T`Quels sont le côté opposé et le côté adjacent à cet angle ?`],
        corrige: [T`Le côté opposé à l'angle en $O$ mesure $1$. Le côté adjacent est l'hypoténuse du triangle précédent, de longueur $\sqrt n$ (et $1=\sqrt1$ pour le premier). Donc $\tan a_n=\frac{1}{\sqrt n}$, avec $a_n\in{]}0\,;\,\frac\pi2[$.`] },
      { pts: 1, enonce: T`On note $\theta_n=a_1+a_2+\cdots+a_n$ l'angle total après $n$ triangles. Une calculatrice donne $\theta_{15}\approx337{,}1^\circ$, $\theta_{16}\approx351{,}2^\circ$ et $\theta_{17}\approx364{,}8^\circ$. Combien de triangles peut-on dessiner sans qu'ils se chevauchent ?`,
        attendu: NB(16, [er("17", T`Avec $17$ triangles, l'angle total dépasse $360^\circ$.`), er("15", T`On peut en ajouter encore un : regarde $\theta_{16}$.`)]),
        indices: [T`À partir de quel angle total un triangle recouvre-t-il le premier ?`],
        correction: T`$\theta_{16}<360^\circ<\theta_{17}$ : le dix-septième triangle recouvre en partie le premier. On peut en dessiner $16$.` },
      { pts: 2, enonce: T`Montrer que $\theta_n\to+\infty$ : la coquille fait une infinité de tours.`,
        indices: [T`Donne un équivalent de $a_n$.`],
        corrige: [T`$\frac{1}{\sqrt n}\to0$ et $\arctan x\sim x$ en $0$, donc $a_n\sim\frac{1}{\sqrt n}$, de signe constant. $\sum\frac{1}{\sqrt n}$ diverge, donc $\sum a_n$ aussi. Ses termes sont positifs : ses sommes partielles $\theta_n$ tendent vers $+\infty$.`] }
    ] },
    { titre: "B. L'angle total, à une constante près", questions: [
      { pts: 2, enonce: T`Montrer que $x-\frac{x^3}{3}\leqslant\arctan x\leqslant x$ pour tout $x\geqslant0$.`,
        indices: [T`Encadre $\frac{1}{1+t^2}$ entre $1-t^2$ et $1$, puis intègre.`],
        corrige: [T`Pour $t\geqslant0$, $(1-t^2)(1+t^2)=1-t^4\leqslant1$, donc $1-t^2\leqslant\frac{1}{1+t^2}\leqslant1$. On intègre entre $0$ et $x$ : $x-\frac{x^3}{3}\leqslant\arctan x\leqslant x$.`] },
      { pts: 3, enonce: T`Soit $v_n=\theta_n-2\sqrt n$ pour $n\geqslant1$. Montrer que, pour $n\geqslant2$, $v_{n-1}-v_n$ est compris entre $0$ et $\frac{5}{6n\sqrt n}$.`,
        indices: [T`$v_{n-1}-v_n=2(\sqrt n-\sqrt{n-1})-a_n$. Écris $2(\sqrt n-\sqrt{n-1})$ avec la quantité conjuguée, et compare à $\frac{1}{\sqrt n}$.`, T`$\frac{2}{\sqrt n+\sqrt{n-1}}-\frac{1}{\sqrt n}=\frac{1}{\sqrt n\,(\sqrt n+\sqrt{n-1})^2}$. Montre que $(\sqrt n+\sqrt{n-1})^2\geqslant2n$ si $n\geqslant2$.`],
        corrige: [T`$v_{n-1}-v_n=2(\sqrt n-\sqrt{n-1})-a_n$, et $2(\sqrt n-\sqrt{n-1})=\frac{2}{\sqrt n+\sqrt{n-1}}\geqslant\frac{1}{\sqrt n}\geqslant a_n$ : cette différence est positive.`, T`On la coupe en deux. D'une part, $\frac{1}{\sqrt n}-a_n\leqslant\frac{1}{3n\sqrt n}$, d'après la question précédente.`, T`D'autre part, $\frac{2}{\sqrt n+\sqrt{n-1}}-\frac{1}{\sqrt n}=\frac{\sqrt n-\sqrt{n-1}}{\sqrt n(\sqrt n+\sqrt{n-1})}$, soit $\frac{1}{\sqrt n\,(\sqrt n+\sqrt{n-1})^2}$. Or $(\sqrt n+\sqrt{n-1})^2=2n-1+2\sqrt{n(n-1)}$ $\geqslant2n-1+2(n-1)\geqslant2n$ dès que $n\geqslant2$. Ce morceau est donc au plus $\frac{1}{2n\sqrt n}$. Et $\frac13+\frac12=\frac56$.`] },
      { pts: 2, enonce: T`En déduire que $(v_n)$ a une limite finie $K$, puis que $\theta_n\sim2\sqrt n$.`,
        indices: [T`Quelle est la nature de $\sum(v_n-v_{n-1})$ ?`],
        corrige: [T`$|v_n-v_{n-1}|\leqslant\frac{5}{6n\sqrt n}$ : la série $\sum(v_n-v_{n-1})$ converge absolument, par comparaison à une série de Riemann. La suite $(v_n)$ a donc une limite finie $K$.`, T`$\theta_n=2\sqrt n+K+o(1)$ et $2\sqrt n\to+\infty$, donc $\theta_n\sim2\sqrt n$.`] },
      { pts: 2, enonce: T`Montrer que $0\leqslant v_n-K\leqslant\frac{5}{3\sqrt n}$. On donne $v_{10\,000}\approx-2{,}1461$ : en déduire un encadrement de $K$.`,
        indices: [T`$v_n-K$ est un reste : compare-le à une intégrale.`],
        corrige: [T`$v_n-K=\sum_{k=n+1}^{+\infty}(v_{k-1}-v_k)$, compris entre $0$ et $\frac56\sum_{k=n+1}^{+\infty}\frac{1}{k\sqrt k}$. Comme $t\mapsto\frac{1}{t\sqrt t}$ est décroissante, cette somme est au plus $\int_n^{+\infty}\frac{\mathrm{d}t}{t\sqrt t}=\frac{2}{\sqrt n}$. D'où $v_n-K\leqslant\frac{5}{3\sqrt n}$.`, T`Pour $n=10\,000$, $v_n-K\leqslant\frac{5}{300}<0{,}017$. Donc $-2{,}164\leqslant K\leqslant-2{,}146$.`] }
    ] },
    { titre: "C. La distance entre deux tours", questions: [
      { pts: 1, enonce: T`Pour $t\in\mathbb{N}^*$, soit $N_t$ le plus petit entier $n$ tel que $\theta_n\geqslant2\pi t$ : c'est le nombre de triangles qu'il faut pour achever $t$ tours. Montrer que $\theta_{N_t}=2\pi t+o(1)$ quand $t\to+\infty$.`,
        indices: [T`Encadre $\theta_{N_t}-2\pi t$ avec un seul angle $a_n$.`],
        corrige: [T`Par définition, $\theta_{N_t-1}<2\pi t\leqslant\theta_{N_t}$, donc $0\leqslant\theta_{N_t}-2\pi t\leqslant a_{N_t}$. Or $N_t\to+\infty$, donc $a_{N_t}\to0$.`] },
      { pts: 2, enonce: T`En déduire que $\sqrt{N_t}=\pi t-\frac K2+o(1)$, puis que $N_t\sim\pi^2t^2$. Combien de triangles faut-il environ pour cent tours ?`,
        indices: [T`Remplace $n$ par $N_t$ dans $\theta_n=2\sqrt n+K+o(1)$.`],
        corrige: [T`$2\sqrt{N_t}+K+o(1)=2\pi t+o(1)$, donc $\sqrt{N_t}=\pi t-\frac K2+o(1)$. En particulier $\sqrt{N_t}\sim\pi t$, et $N_t\sim\pi^2t^2$.`, T`Pour cent tours, il faut environ $\pi^2\times10^4\approx98\,700$ triangles. Avec la formule plus précise, $\Big(100\pi-\frac K2\Big)^2\approx99\,400$.`] },
      { pts: 1, enonce: T`Après $t$ tours, la coquille est à la distance $\sqrt{N_t+1}$ du centre $O$. Montrer que l'écart entre deux tours successifs, $\sqrt{N_{t+1}+1}-\sqrt{N_t+1}$, a une limite. Laquelle ?`,
        attendu: RE(T`\pi`, [er(T`2\pi`, T`C'est l'angle d'un tour. Ici, on demande une distance : reprends $\sqrt{N_t}=\pi t-\frac K2+o(1)$.`), er("0", T`Chaque triangle ajoute de moins en moins, mais il en faut de plus en plus pour faire un tour.`)]),
        indices: [T`$\sqrt{N_t+1}-\sqrt{N_t}\to0$.`],
        correction: T`$\sqrt{N_t+1}=\sqrt{N_t}+o(1)=\pi t-\frac K2+o(1)$. La différence entre les rangs $t+1$ et $t$ tend vers $\pi$ : les tours de la coquille finissent par être espacés de $\pi$, alors que l'on n'a dessiné que des triangles.` },
      { pts: 2, enonce: T`Montrer que le nombre de triangles du $t$-ième tour, $N_t-N_{t-1}$, est équivalent à $2\pi^2t$. Les premiers nombres sont $17,37,56,76,95$ : que remarque-t-on ?`,
        indices: [T`On ne soustrait pas des équivalents. Écris $N_t-N_{t-1}$ comme une différence de deux carrés.`],
        corrige: [T`$N_t-N_{t-1}$ est le produit de $\sqrt{N_t}-\sqrt{N_{t-1}}$ et de $\sqrt{N_t}+\sqrt{N_{t-1}}$. Le premier facteur tend vers $\pi$. Le second est équivalent à $2\pi t$. Le produit est équivalent à $2\pi^2t$.`, T`Chaque tour contient environ $20$ triangles de plus que le précédent. C'est cohérent : $2\pi^2\approx19{,}7$.`] }
    ] }
  ]
}];
