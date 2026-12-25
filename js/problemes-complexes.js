"use strict";
/* Problème original du chapitre 3 : le pentagone régulier, du calcul à la construction.
   Une question est soit vérifiée (attendu), soit à rédiger (corrige). */
const PROBLEMES_COMPLEXES = [{
  id: "pentagone", titre: "Le pentagone régulier, de l'algèbre au compas", minutes: 110, fiches: ["racines-unite", "module", "second-degre"],
  intro: T`Les Grecs savaient tracer un pentagone régulier à la règle et au compas. Avec les racines cinquièmes de l'unité, une équation du second degré suffit à comprendre pourquoi c'est possible. La dernière partie généralise un résultat surprenant sur les longueurs des côtés et des diagonales.`,
  parties: [
    { titre: "A. Deux sommes de racines cinquièmes", questions: [
      { pts: 2, enonce: T`On pose $\omega=e^{\frac{2i\pi}{5}}$, $u=\omega+\omega^4$ et $v=\omega^2+\omega^3$. Montrer que $u=2\cos\frac{2\pi}{5}$ et $v=2\cos\frac{4\pi}{5}$.`,
        indices: [T`Quel lien y a-t-il entre $\omega^4$ et $\omega$ ?`],
        corrige: [T`$\omega^5=1$ et $|\omega|=1$, donc $\omega^4=\omega^{-1}=\overline{\omega}$ et $\omega^3=\omega^{-2}=\overline{\omega^2}$.`, T`Donc $u=\omega+\overline{\omega}=2\,\mathrm{Re}(\omega)=2\cos\frac{2\pi}{5}$, et $v=\omega^2+\overline{\omega^2}=2\,\mathrm{Re}(\omega^2)=2\cos\frac{4\pi}{5}$.`] },
      { pts: 2, enonce: T`Montrer que $u+v=-1$ et $uv=-1$.`,
        indices: [T`Que vaut la somme des cinq racines cinquièmes de l'unité ?`, T`Dans le produit, comment réduire les exposants supérieurs à $4$ ?`],
        corrige: [T`$1+\omega+\omega^2+\omega^3+\omega^4=0$, donc $u+v=-1$.`, T`$uv=\omega^3+\omega^4+\omega^6+\omega^7=\omega^3+\omega^4+\omega+\omega^2=-1$, car $\omega^6=\omega$ et $\omega^7=\omega^2$.`] },
      { pts: 1, enonce: T`Quelle est la valeur exacte de $u$ ?`,
        attendu: { type: "reel", valeur: T`\frac{\sqrt{5}-1}{2}`, prefixe: "u=", erreurs: [er(T`\frac{-1-\sqrt{5}}{2}`, T`C'est la valeur de $v$. Quel est le signe de $\cos\frac{2\pi}{5}$ ?`), er(T`\frac{1+\sqrt{5}}{2}`, T`Quel est le signe devant $S$ dans $z^2-Sz+P=0$ ?`)] },
        indices: [T`De quelle équation du second degré $u$ et $v$ sont-ils les solutions ?`, T`Quel est le signe de $u$ ?`],
        correction: T`$u$ et $v$ sont les solutions de $z^2+z-1=0$ : ce sont $\frac{-1+\sqrt5}{2}$ et $\frac{-1-\sqrt5}{2}$. Comme $0<\frac{2\pi}{5}<\frac\pi2$, $u>0$ : $u=\frac{\sqrt5-1}{2}$.` },
      { pts: 1, enonce: T`En déduire la valeur exacte de $\cos\frac\pi5$.`,
        attendu: { type: "reel", valeur: T`\frac{1+\sqrt{5}}{4}`, erreurs: [er(T`\frac{\sqrt{5}-1}{4}`, T`C'est $\cos\frac{2\pi}{5}$.`), er(T`-\frac{1+\sqrt{5}}{4}`, T`C'est $\cos\frac{4\pi}{5}$. Quel lien avec $\cos\frac\pi5$ ?`)] },
        indices: [T`Quel lien y a-t-il entre $\frac\pi5$ et $\frac{4\pi}{5}$ ?`],
        correction: T`$\frac{4\pi}{5}=\pi-\frac\pi5$, donc $\cos\frac\pi5=-\cos\frac{4\pi}{5}=-\frac v2=\frac{1+\sqrt5}{4}$.` }
    ] },
    { titre: "B. Le tracé à la règle et au compas", questions: [
      { pts: 4, enonce: T`On note $I$, $J$ et $K$ les points d'affixes $1$, $i$ et $-\frac12$. Le cercle de centre $K$ passant par $J$ coupe la demi-droite $[OI)$ en un point $N$. Montrer que $N$ a pour affixe $u$, puis décrire une construction à la règle et au compas du pentagone régulier inscrit dans le cercle trigonométrique, dont un sommet est $I$.`,
        indices: [T`Que vaut $KJ$ ? Quelle est alors l'abscisse de $N$ ?`, T`Quelle est l'abscisse des points d'affixes $\omega$ et $\omega^4$ ? Quelle droite les contient ?`],
        corrige: [T`$KJ=\left|i+\frac12\right|=\frac{\sqrt5}{2}$. $N$ est sur l'axe des réels, à la distance $\frac{\sqrt5}{2}$ de $K$, du côté positif : son affixe est $-\frac12+\frac{\sqrt5}{2}=u$.`, T`$\mathrm{Re}(\omega)=\mathrm{Re}(\omega^4)=\frac u2$ : les points d'affixes $\omega$ et $\omega^4$ sont sur la médiatrice de $[ON]$.`, T`<strong>Construction.</strong> On trace deux diamètres perpendiculaires, ce qui place $I$ et $J$. On construit le milieu $K$ du rayon opposé à $[OI]$, puis $N$ avec le cercle de centre $K$ passant par $J$. La médiatrice de $[ON]$ coupe le cercle trigonométrique en deux points, qui sont les sommets voisins de $I$. On reporte au compas la longueur du côté pour obtenir les deux derniers sommets.`] },
      { pts: 2, enonce: T`Quelle est la valeur exacte du carré du côté de ce pentagone, $|\omega-1|^2$ ?`,
        attendu: { type: "reel", valeur: T`\frac{5-\sqrt{5}}{2}`, erreurs: [er(T`\frac{5+\sqrt{5}}{2}`, T`C'est le carré d'une diagonale. Quel est le signe devant $u$ ?`), er(T`\sqrt{\frac{5-\sqrt{5}}{2}}`, "C'est la longueur du côté. On demande son carré.")] },
        indices: [T`Que donne le développement de $(\omega-1)(\overline{\omega}-1)$ ?`],
        correction: T`$|\omega-1|^2=(\omega-1)(\overline{\omega}-1)=1-(\omega+\overline{\omega})+1=2-u=\frac{5-\sqrt5}{2}$.` }
    ] },
    { titre: "C. Le produit des distances", questions: [
      { pts: 3, enonce: T`Soit $n\geqslant2$ et $\alpha=e^{\frac{2i\pi}{n}}$. Montrer que, pour tout $z\in\mathbb{C}$, $1+z+z^2+\cdots+z^{n-1}=(z-\alpha)(z-\alpha^2)\cdots(z-\alpha^{n-1})$.`,
        indices: [T`Où le premier membre s'annule-t-il ? Que permet de faire chaque racine ?`, T`Quel est le coefficient de $z^{n-1}$ de chaque côté ?`],
        corrige: [T`Posons $P(z)=1+z+\cdots+z^{n-1}$. Pour $z\neq1$, $P(z)=\frac{z^n-1}{z-1}$. Les nombres $\alpha,\alpha^2,\ldots,\alpha^{n-1}$ sont $n-1$ racines $n$-ièmes de l'unité, différentes entre elles et différentes de $1$ : $P$ s'annule en chacun d'eux.`, T`$P(\alpha)=0$, donc $P(z)=(z-\alpha)Q(z)$ avec $Q$ de degré $n-2$. En $\alpha^2\neq\alpha$, $P$ s'annule et $z-\alpha$ ne s'annule pas : $Q(\alpha^2)=0$, et on factorise encore. En recommençant $n-1$ fois, $P(z)=c\,(z-\alpha)(z-\alpha^2)\cdots(z-\alpha^{n-1})$, où $c$ est une constante.`, T`Le coefficient de $z^{n-1}$ vaut $1$ dans $P$ et $c$ à droite : $c=1$.`] },
      { pts: 2, enonce: T`On note $M_k$ le point d'affixe $\alpha^k$. Montrer que $M_0M_1\times M_0M_2\times\cdots\times M_0M_{n-1}=n$.`,
        indices: [T`Quelle valeur de $z$ choisir dans l'égalité précédente ?`],
        corrige: [T`Avec $z=1$ : $n=(1-\alpha)(1-\alpha^2)\cdots(1-\alpha^{n-1})$. On prend les modules : $n=|1-\alpha|\times|1-\alpha^2|\times\cdots\times|1-\alpha^{n-1}|$, et $|1-\alpha^k|=M_0M_k$.`, T`Dans un polygone régulier à $n$ côtés inscrit dans un cercle de rayon $1$, le produit des distances d'un sommet à tous les autres est donc égal à $n$.`] },
      { pts: 2, enonce: T`En déduire que $\prod_{k=1}^{n-1}\sin\left(\frac{k\pi}{n}\right)=\frac{n}{2^{n-1}}$.`,
        indices: [T`Que vaut $\left|1-e^{it}\right|$ avec l'angle moitié ?`, T`Quel est le signe de $\sin\left(\frac{k\pi}{n}\right)$ ?`],
        corrige: [T`$1-\alpha^k=-2i\sin\left(\frac{k\pi}{n}\right)e^{\frac{ik\pi}{n}}$, donc $|1-\alpha^k|=2\left|\sin\left(\frac{k\pi}{n}\right)\right|=2\sin\left(\frac{k\pi}{n}\right)$, car $0<\frac{k\pi}{n}<\pi$.`, T`Le produit des $n-1$ distances s'écrit $2^{n-1}\prod_{k=1}^{n-1}\sin\left(\frac{k\pi}{n}\right)$ et vaut $n$. On divise par $2^{n-1}$.`] },
      { pts: 1, enonce: T`Quelle est la valeur exacte de $\sin\frac\pi5\times\sin\frac{2\pi}{5}$ ?`,
        attendu: { type: "reel", valeur: T`\frac{\sqrt{5}}{4}`, erreurs: [er(T`\frac{5}{16}`, T`C'est le produit des quatre sinus. Combien de facteurs différents contient-il ?`)] },
        indices: [T`Que devient le résultat précédent pour $n=5$ ? Quels sinus sont égaux ?`],
        correction: T`Pour $n=5$ : $\sin\frac\pi5\sin\frac{2\pi}{5}\sin\frac{3\pi}{5}\sin\frac{4\pi}{5}=\frac{5}{16}$. Or $\sin\frac{3\pi}{5}=\sin\frac{2\pi}{5}$ et $\sin\frac{4\pi}{5}=\sin\frac\pi5$ : le carré du produit cherché vaut $\frac{5}{16}$. Ce produit est positif : il vaut $\frac{\sqrt5}{4}$.` }
    ] }
  ]
}];
