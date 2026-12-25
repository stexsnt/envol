"use strict";
/* Problème original du chapitre 7 : le mélange parfait d'un jeu de cartes. Accessible à toutes les filières :
   il n'utilise que la division euclidienne (fiches 7.1 à 7.3), sans notation de congruence.
   Une question est soit vérifiée (attendu), soit à rédiger (corrige). */
const PROBLEMES_ARITHMETIQUE = [{
  id: "melanges", titre: "Huit mélanges pour revenir au départ", minutes: 110, fiches: ["divisibilite", "pgcd-euclide", "nombres-premiers"],
  intro: T`On coupe un jeu de $52$ cartes en deux paquets de $26$, puis on les entrelace exactement : une carte du premier paquet, une du second, une du premier, et ainsi de suite. C'est un <strong>mélange parfait</strong>. On numérote les positions de $0$ (dessus du paquet) à $51$ (dessous). Le premier paquet contient les positions $0$ à $25$, le second les positions $26$ à $51$, et la carte du dessus reste dessus. Un magicien qui répète ce mélange huit fois retrouve son jeu dans l'ordre de départ. Pourquoi huit ?`,
  parties: [
    { titre: "A. Le jeu de 52 cartes", questions: [
      { pts: 1, enonce: T`Après un mélange, à quelle position se trouve la carte qui était à la position $30$ ?`,
        attendu: { type: "nombre", valeur: "9", forme: "fini", erreurs: [er("8", T`La première carte du second paquet arrive à la position $1$, pas à la position $0$.`), er("60", T`Il n'y a que $52$ positions.`), er("10", T`On compte les positions à partir de $0$.`)] },
        indices: [T`Dans le second paquet, quel est le rang de cette carte ? Où arrivent les cartes de ce paquet ?`],
        correction: T`Les cartes du second paquet, $26,27,28,\ldots$, vont aux positions $1,3,5,\ldots$ : la carte $26+j$ va à la position $2j+1$. Pour $30=26+4$, c'est $9$.` },
      { pts: 2, enonce: T`Soit $k$ une position entre $0$ et $50$. Montrer que la carte qui s'y trouve va à la position égale au reste de $2k$ dans la division par $51$. Où va la carte de la position $51$ ?`,
        indices: [T`Traite à part les deux paquets.`, T`Dans chaque cas, vérifie l'encadrement qui caractérise le reste.`],
        corrige: [T`Si $0\leqslant k\leqslant25$, la carte est dans le premier paquet et va à la position $2k$. Comme $0\leqslant2k\leqslant50<51$, $2k$ est son propre reste.`, T`Si $26\leqslant k\leqslant50$, elle va à la position $2(k-26)+1=2k-51$. Or $1\leqslant2k-51\leqslant49$ : c'est le reste de $2k$, avec le quotient $1$.`, T`La carte $51$ va à la position $2(51-26)+1=51$ : elle ne bouge pas.`] },
      { pts: 2, enonce: T`Soit $k$ entre $0$ et $50$, et $n\in\mathbb{N}$. Montrer qu'après $n$ mélanges, la carte de la position $k$ se trouve à la position égale au reste de $2^nk$ dans la division par $51$.`,
        indices: [T`Raisonne par récurrence. Si $x$ est la position après $n$ mélanges, que sait-on de $2^nk-x$ ?`],
        corrige: [T`Par récurrence sur $n$. Pour $n=0$, $k$ est son propre reste, car $0\leqslant k\leqslant50$.`, T`Supposons le résultat vrai au rang $n$ : la position $x$ vérifie $2^nk=51q+x$ et $0\leqslant x\leqslant50$. D'après la question précédente, la position suivante est le reste $x'$ de $2x$ : $2x=51q'+x'$. Alors $2^{n+1}k=102q+2x=51(2q+q')+x'$ avec $0\leqslant x'\leqslant50$ : $x'$ est bien le reste de $2^{n+1}k$.`] },
      { pts: 1, enonce: T`Quel est le plus petit entier $n\geqslant1$ tel que $2^n$ ait pour reste $1$ dans la division par $51$ ?`,
        attendu: { type: "nombre", valeur: "8", forme: "fini", erreurs: [er("16", T`Il convient, mais y en a-t-il un plus petit ?`), er("0", T`On demande $n\geqslant1$.`)] },
        indices: [T`Calcule les restes de $2$, $2^2$, $2^3$… en doublant à chaque fois le reste précédent.`],
        correction: T`Les restes successifs sont $2$, $4$, $8$, $16$, $32$, $13$, $26$, $1$. Le premier $n$ est $8$. D'ailleurs $2^8=256=5\times51+1$.` },
      { pts: 2, enonce: T`En déduire que huit mélanges remettent toutes les cartes à leur place, et qu'aucun nombre de mélanges plus petit, à part $0$, n'y suffit.`,
        indices: [T`Que vaut $2^8k-k$ ?`, T`Pour montrer que moins de huit ne suffit pas, une seule carte bien choisie peut-elle suffire ?`],
        corrige: [T`$2^8k=(5\times51+1)k=51\times5k+k$ avec $0\leqslant k\leqslant50$ : le reste est $k$. Après huit mélanges, chaque carte $k\leqslant50$ est revenue à sa place, et la carte $51$ n'a jamais bougé.`, T`Soit $1\leqslant n\leqslant7$. La carte de la position $1$ se trouve à la position égale au reste de $2^n$, qui n'est pas $1$ d'après la question précédente : elle n'est pas revenue à sa place.`] }
    ] },
    { titre: "B. Avec d'autres jeux", questions: [
      { pts: 1, enonce: T`On admet que, pour un jeu de $2m$ cartes, la même démonstration donne le reste de $2^nk$ dans la division par $2m-1$. Au bout de combien de mélanges un jeu de $32$ cartes revient-il à l'ordre de départ pour la première fois ?`,
        attendu: { type: "nombre", valeur: "5", forme: "fini", erreurs: [er("8", T`C'est la réponse pour $52$ cartes. Par quel nombre divise-t-on ici ?`), er("10", T`Il convient. Est-ce le plus petit ?`), er("31", T`C'est le nombre par lequel on divise.`)] },
        indices: [T`Par quel nombre divise-t-on ? Quelle puissance de $2$ a pour reste $1$ ?`],
        correction: T`On divise par $31$. $2^5=32=31+1$, et $2$, $4$, $8$, $16$ sont leurs propres restes : il faut $5$ mélanges.` },
      { pts: 2, enonce: T`Soit $p\geqslant2$. Montrer qu'un jeu de $2^p$ cartes revient à l'ordre de départ pour la première fois au bout de $p$ mélanges.`,
        indices: [T`Par quel nombre divise-t-on ? Où est la carte de la position $1$ après $n<p$ mélanges ?`],
        corrige: [T`On divise par $2^p-1$. $2^p=1\times(2^p-1)+1$, donc $2^pk=(2^p-1)k+k$ : pour $0\leqslant k\leqslant2^p-2$, le reste est $k$. La carte du dessous ne bouge pas. $p$ mélanges suffisent.`, T`Si $1\leqslant n\leqslant p-1$, $2\leqslant2^n\leqslant2^{p-1}<2^p-1$, car $p\geqslant2$ : $2^n$ est son propre reste. La carte de la position $1$ est à la position $2^n\neq1$ : $n$ mélanges ne suffisent pas.`] },
      { pts: 3, enonce: T`On revient à un jeu de $2m$ cartes, avec $m\geqslant2$. On suppose qu'il existe un nombre de mélanges non nul qui remet le jeu en ordre, et on note $t$ le plus petit. Montrer que $n$ mélanges remettent le jeu en ordre si et seulement si $t$ divise $n$.`,
        indices: [T`Que se passe-t-il si on enchaîne plusieurs fois $t$ mélanges ?`, T`Divise $n$ par $t$. Que font les $r$ derniers mélanges ?`],
        corrige: [T`Si $n=tq$, on fait $q$ fois de suite $t$ mélanges : chaque série remet le jeu en ordre, donc $n$ mélanges aussi.`, T`Réciproquement, supposons que $n$ mélanges remettent le jeu en ordre. On divise : $n=tq+r$ avec $0\leqslant r<t$. Après les $tq$ premiers mélanges, le jeu est en ordre. Les $r$ suivants partent donc d'un jeu en ordre et, au total, le laissent en ordre.`, T`Si $r$ était supérieur ou égal à $1$, $r$ serait un nombre de mélanges convenable plus petit que $t$ : c'est impossible. Donc $r=0$ et $t\mid n$.`, T`Cette remarque sert souvent en arithmétique : le plus petit exposant qui ramène à $1$ divise tous les autres.`] }
    ] },
    { titre: "C. L'autre mélange", questions: [
      { pts: 1, enonce: T`On peut aussi commencer par le second paquet : la carte du dessus passe alors en deuxième. En numérotant les positions de $1$ à $52$, on admet qu'après $n$ mélanges de ce type, la carte $k$ est à la position égale au reste de $2^nk$ dans la division par $53$. Le reste de $2^{13}$ est $30$. Quel est celui de $2^{26}$ ?`,
        attendu: { type: "nombre", valeur: "52", forme: "fini", erreurs: [er("900", T`Un reste est inférieur à $53$.`), er("7", T`$2^{26}$ est-il le double de $2^{13}$, ou son carré ?`), er("-1", T`Un reste n'est jamais négatif.`)] },
        indices: [T`$2^{26}=\left(2^{13}\right)^2$.`],
        correction: T`$2^{13}=53q+30$, donc $2^{26}=\left(53q+30\right)^2$ a le même reste que $30^2=900=53\times16+52$. C'est $52$.` },
      { pts: 2, enonce: T`En déduire que $52$ mélanges de ce type remettent le jeu en ordre. En admettant que le résultat de la question 8 reste vrai pour ce mélange, montrer que $52$ est le plus petit nombre de mélanges possible.`,
        indices: [T`Quel est le reste de $2^{52}$ ?`, T`Le plus petit nombre $t$ divise $52$. Quels sont les diviseurs de $52$ ? Lesquels peux-tu écarter d'un coup ?`],
        corrige: [T`$2^{26}=53q+52=53(q+1)-1$, donc $2^{52}=\left(53(q+1)-1\right)^2$ a pour reste $1$. Alors $2^{52}k$ a pour reste $k$ pour $1\leqslant k\leqslant52$ : le jeu est en ordre.`, T`Le plus petit nombre $t$ divise $52=2^2\times13$ : c'est $1$, $2$, $4$, $13$, $26$ ou $52$. Si $t$ était $1$, $2$, $13$ ou $26$, il diviserait $26$, et $26$ mélanges remettraient le jeu en ordre. Or la carte $1$ est alors à la position $52$.`, T`Si $t$ valait $4$, la carte $1$ serait revenue après $4$ mélanges ; or $2^4=16$, et elle est à la position $16$. Donc $t=52$. Commencer par l'autre paquet fait passer de $8$ mélanges à $52$.`] }
    ] },
    { titre: "D. Placer la carte du dessus", questions: [
      { pts: 1, enonce: T`Un magicien alterne les deux mélanges sur un jeu de $52$ cartes, positions numérotées de $0$ à $51$. Pour une position $p\leqslant25$, le mélange O (première partie) envoie la carte à la position $2p$, et le mélange I (partie C) à la position $2p+1$. La carte du dessus part de $0$. Où arrive-t-elle après les mélanges I, O, O, I, I, dans cet ordre ?`,
        attendu: { type: "nombre", valeur: "19", forme: "fini", erreurs: [er("25", T`As-tu lu la suite de gauche à droite ?`), er("20", T`Les positions commencent à $0$.`)] },
        indices: [T`Suis la carte étape par étape.`],
        correction: T`$0\to1\to2\to4\to9\to19$. En base deux, $19$ s'écrit justement $10011$ : un $1$ pour I, un $0$ pour O.` },
      { pts: 2, enonce: T`Montrer que le magicien peut amener la carte du dessus à la position de son choix, entre $0$ et $51$, en six mélanges au plus.`,
        indices: [T`Comment passe-t-on de l'écriture de $p$ en base deux à celles de $2p$ et de $2p+1$ ?`, T`Vérifie que les formules de l'énoncé s'appliquent à chaque étape : la position intermédiaire reste-t-elle inférieure ou égale à $25$ ?`],
        corrige: [T`Soit $N$ la position voulue. Si $N=0$, il n'y a rien à faire. Sinon, on écrit $N$ en base deux. Passer de $p$ à $2p$ ajoute un $0$ à droite de l'écriture de $p$ ; passer à $2p+1$ ajoute un $1$. En lisant les chiffres de $N$ de gauche à droite, avec I pour $1$ et O pour $0$, la carte partie de $0$ arrive donc à $N$.`, T`Avant chaque mélange, la position $p$ vérifie $2p\leqslant N\leqslant51$, donc $p\leqslant25$ : les formules s'appliquent. Enfin, $N\leqslant51<2^6$ : son écriture a six chiffres au plus.`] }
    ] }
  ]
}];
