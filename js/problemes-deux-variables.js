"use strict";
/* Problème original du chapitre 19 : descendre un relief dans le brouillard. C'est la descente de gradient, la méthode qui règle les
   coefficients d'un réseau de neurones. Fiches utiles : 19.1, 19.5, 19.8 et 19.9. Accessible à toutes les filières. */
const PROBLEMES_DEUX_VARIABLES = [{
  id: "descente-brouillard", titre: "Descendre dans le brouillard", minutes: 110, fiches: ["surfaces-niveaux", "gradient", "points-critiques", "etudier-point-critique"],
  intro: T`Un randonneur est perdu dans un brouillard épais. Il veut descendre au fond de la vallée. Il ne voit rien, mais il sent la pente sous ses pieds. Son idée : faire un pas dans la direction qui descend le plus, s'arrêter, sentir de nouveau la pente, et recommencer. Va-t-il arriver au fond ? Cette idée toute simple s'appelle la <strong>descente de gradient</strong>. C'est elle qui règle les coefficients d'un programme d'intelligence artificielle pendant son entraînement. L'altitude est donnée par une fonction $f$ de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$. Partant de $M_0$, le randonneur passe par les points $M_{n+1}=M_n-p\,\nabla f(M_n)$, où $p>0$ est un réel fixé, le <strong>pas</strong>.`,
  parties: [
    { titre: "A. Sentir la pente", questions: [
      { pts: 1, enonce: T`Dans les parties A et B, $f(x,y)=x^2+9y^2$ : c'est une vallée étroite. Calculer $\nabla f(3,1)$.`,
        attendu: COU(6, 18, [[[18, 6], T`La première coordonnée est la dérivée partielle par rapport à $x$.`], [[9, 9], T`Il faut dériver $x^2$ et $9y^2$, pas les évaluer.`]], { prefixe: T`\nabla f(3,1)=` }),
        indices: [T`Quelles sont les deux dérivées partielles de $f$ ?`],
        correction: T`$\nabla f(x,y)=(2x,18y)$, donc $\nabla f(3,1)=(6,18)$.` },
      { pts: 2, enonce: T`Le randonneur est en $(3,1)$. Dans quelle direction doit-il partir pour descendre le plus vite ? S'il marchait tout droit dans cette direction, passerait-il par le fond de la vallée, $(0,0)$ ? Expliquer avec l'allure des lignes de niveau.`,
        indices: [T`Que dit le théorème sur la plus grande pente ? Écris la droite qui part de $(3,1)$ dans cette direction.`],
        corrige: [T`La pente est la plus forte vers le bas dans la direction de $-\nabla f(3,1)=(-6,-18)$, c'est-à-dire de $(-1,-3)$.`, T`La droite est formée des points $(3-t,1-3t)$. Pour $t=3$, on trouve $(0,-8)$, pas $(0,0)$ : il ne passe pas par le fond. Les lignes de niveau sont des ovales très allongés, et le gradient leur est perpendiculaire. Il est dirigé surtout vers l'axe de la vallée, pas vers son point le plus bas.`] }
    ] },
    { titre: "B. Choisir la longueur du pas", questions: [
      { pts: 2, enonce: T`On note $M_n=(x_n,y_n)$. Exprimer $x_n$ et $y_n$ en fonction de $n$, de $p$, de $x_0$ et de $y_0$.`,
        indices: [T`Écris les deux coordonnées de $M_{n+1}=M_n-p\,\nabla f(M_n)$. Quelles suites reconnais-tu ?`],
        corrige: [T`$x_{n+1}=x_n-2p\,x_n=(1-2p)x_n$ et $y_{n+1}=y_n-18p\,y_n=(1-18p)y_n$ : ce sont deux suites géométriques.`, T`Donc $x_n=(1-2p)^nx_0$ et $y_n=(1-18p)^ny_0$.`] },
      { pts: 3, enonce: T`Montrer que $M_n\to(0,0)$ pour tout point de départ $M_0$ si et seulement si $0<p<\frac19$. Que se passe-t-il pour $p=\frac19$ ? Décrire la marche du randonneur quand $p$ est un peu plus grand que $\frac19$.`,
        indices: [T`À quelle condition une suite géométrique tend-elle vers $0$ quel que soit son premier terme ?`],
        corrige: [T`Les deux suites tendent vers $0$ quels que soient $x_0$ et $y_0$ si et seulement si $|1-2p|<1$ et $|1-18p|<1$. Comme $p>0$, cela s'écrit $p<1$ et $p<\frac19$, soit $0<p<\frac19$.`, T`Pour $p=\frac19$, $1-18p=-1$ : $y_n=(-1)^ny_0$. Si $y_0\neq0$, le randonneur saute sans fin d'un versant à l'autre de la vallée.`, T`Pour $p$ un peu plus grand, $1-18p<-1$ : il change de versant à chaque pas, et $|y_n|\to+\infty$ si $y_0\neq0$. Ses pas sont trop longs : il remonte de plus en plus haut.`] },
      { pts: 2, enonce: T`On appelle <strong>facteur de réduction</strong> le nombre $\max(|1-2p|,|1-18p|)$ : plus il est petit, plus la descente est rapide dans le pire des cas. Pour quelle valeur de $p$ est-il le plus petit ?`,
        attendu: PR(Q(1, 10), [[Q(1, 9), T`Pour cette valeur, l'un des deux nombres vaut $1$ : la suite ne tend pas vers $0$.`], [Q(1, 18), T`$|1-18p|$ est alors nul, mais que vaut $|1-2p|$ ?`], [Q(1, 2), T`$|1-2p|$ est alors nul, mais que vaut $|1-18p|$ ?`]], { prefixe: "p=" }),
        indices: [T`Trace les courbes de $p\mapsto|1-2p|$ et de $p\mapsto|1-18p|$ entre $0$ et $\frac19$. Où se coupent-elles ?`],
        correction: T`Entre $0$ et $\frac19$, $|1-2p|=1-2p$ diminue, et $|1-18p|$ diminue puis augmente. Le plus grand des deux est minimal quand $1-2p=18p-1$, soit $p=\frac{1}{10}$. Le facteur vaut alors $\frac45$.` },
      { pts: 1, enonce: T`Avec $p=\frac{1}{10}$, on a $\|M_n\|=\Big(\frac45\Big)^n\|M_0\|$. Combien de pas suffisent pour diviser la distance au fond par $1\,000$ ? Donner le plus petit $n$.`,
        attendu: ND(31, [[30, T`Vérifie : $\Big(\frac45\Big)^{30}\approx0{,}00124$.`], [32, T`Un pas de moins suffit-il ?`], [1000, T`La distance est multipliée par $\frac45$ à chaque pas.`]], { prefixe: "n=" }),
        indices: [T`Résous $\Big(\frac45\Big)^n\leqslant10^{-3}$ avec un logarithme.`],
        correction: T`$n\geqslant\frac{\ln1000}{\ln(5/4)}\approx30{,}96$ : $31$ pas suffisent. Dans une vallée encore plus étroite, il en faudrait bien plus.` }
    ] },
    { titre: "C. Une machine qui apprend une droite", questions: [
      { pts: 2, enonce: T`On a mesuré trois points : $(0,1)$, $(1,3)$ et $(2,4)$. On cherche la droite $y=ax+b$ qui passe au plus près. L'erreur commise est $J(a,b)=(b-1)^2+(a+b-3)^2+(2a+b-4)^2$. Trouver le point critique $(a,b)$ de $J$.`,
        attendu: COU(T`\frac32`, T`\frac76`, [[[T`\frac76`, T`\frac32`], T`As-tu échangé $a$ et $b$ ?`], [[2, 1], T`Cette droite passe par deux des points, mais les deux dérivées partielles de $J$ ne sont pas nulles.`]], { prefixe: "(a,b)=" }),
        indices: [T`Les inconnues sont $a$ et $b$ : calcule $\frac{\partial J}{\partial a}$ et $\frac{\partial J}{\partial b}$.`],
        correction: T`$\frac{\partial J}{\partial a}=2(a+b-3)+4(2a+b-4)=2(5a+3b-11)$ et $\frac{\partial J}{\partial b}=2(3a+3b-8)$. Le système $5a+3b=11$, $3a+3b=8$ donne $a=\frac32$ et $b=\frac76$.` },
      { pts: 2, enonce: T`Montrer que $J$ a un minimum global en ce point, et qu'il n'est atteint que là. On pourra calculer $J(a+h,b+k)-J(a,b)$ au point critique $(a,b)$.`,
        indices: [T`Développe chaque carré, par exemple $(a+b-3+h+k)^2$. Que devient la somme des doubles produits au point critique ?`],
        corrige: [T`En développant les trois carrés, $J(a+h,b+k)-J(a,b)=h\,\frac{\partial J}{\partial a}(a,b)+k\,\frac{\partial J}{\partial b}(a,b)+k^2+(h+k)^2+(2h+k)^2$.`, T`Au point critique, les deux premiers termes sont nuls. Il reste une somme de carrés, positive : c'est un minimum global.`, T`Cette somme est nulle si et seulement si $k=0$ et $h+k=0$, donc $h=k=0$ : le minimum n'est atteint qu'en ce point.`] }
    ] },
    { titre: "D. Quand le relief se complique", questions: [
      { pts: 2, enonce: T`Le relief est maintenant $f(x,y)=x^4-2x^2+y^2$. Trouver ses trois points critiques, et montrer que deux sont des minimums globaux et que le troisième est un col.`,
        indices: [T`Écris $f(x,y)+1$ comme une somme de deux carrés.`],
        corrige: [T`$\nabla f(x,y)=(4x^3-4x,2y)$ s'annule pour $y=0$ et $x\in\{-1,0,1\}$ : les points critiques sont $(-1,0)$, $(0,0)$ et $(1,0)$.`, T`$f(x,y)+1=(x^2-1)^2+y^2\geqslant0$, avec égalité si et seulement si $y=0$ et $x=\pm1$ : $f$ a un minimum global, égal à $-1$, en $(-1,0)$ et en $(1,0)$.`, T`En $(0,0)$, $f(0,0)=0$. Or $f(t,0)=t^2(t^2-2)<0$ pour $t$ proche de $0$ et non nul, et $f(0,t)=t^2>0$ : c'est un col.`] },
      { pts: 3, enonce: T`On prend $p=\frac18$ et on part de $M_0=(x_0,y_0)$ avec $0<x_0<1$. Montrer que $M_n\to(1,0)$. Que se passe-t-il si $x_0=0$ ? Expliquer pourquoi, quand on entraîne un programme d'intelligence artificielle, on choisit le point de départ au hasard.`,
        indices: [T`Montre que $x_{n+1}=\frac{3x_n-x_n^3}{2}$. Étudie $\varphi(x)=\frac{3x-x^3}{2}$ sur $[0\,;\,1]$.`],
        corrige: [T`$x_{n+1}=x_n-\frac18(4x_n^3-4x_n)=\frac{3x_n-x_n^3}{2}$ et $y_{n+1}=y_n-\frac28y_n=\frac34y_n$. Donc $y_n=\Big(\frac34\Big)^ny_0\to0$.`, T`Soit $\varphi(x)=\frac{3x-x^3}{2}$. $\varphi'(x)=\frac{3(1-x^2)}{2}\geqslant0$ sur $[0\,;\,1]$ : $\varphi$ y est strictement croissante, avec $\varphi(0)=0$ et $\varphi(1)=1$. Par récurrence, $0<x_n<1$ pour tout $n$. De plus, $x_{n+1}-x_n=\frac{x_n(1-x_n^2)}{2}>0$. La suite $(x_n)$ est croissante et majorée : elle converge vers un réel $\ell\in\,]0\,;\,1]$, qui vérifie $\varphi(\ell)=\ell$, soit $\ell(1-\ell^2)=0$. Donc $\ell=1$, et $M_n\to(1,0)$.`, T`Si $x_0=0$, alors $x_n=0$ pour tout $n$, et $M_n\to(0,0)$ : le randonneur s'arrête au col, où la pente est nulle, alors que l'on peut descendre plus bas. Cela n'arrive que pour des points de départ très particuliers. En choisissant ce point au hasard, on évite presque sûrement ce piège.`] }
    ] }
  ]
}];
