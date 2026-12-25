"use strict";
/* Problème original du chapitre 6 : les cordes horizontales, racontées par une course de trois heures.
   Une question est soit vérifiée (attendu), soit à rédiger (corrige). */
const PROBLEMES_FONCTIONS = [{
  id: "allure", titre: "Une heure exactement", minutes: 110, fiches: ["continuite-intervalle", "rolle", "lipschitz"],
  intro: T`Une coureuse parcourt $36$ km en $3$ heures. Sa moyenne est de $12$ km/h, mais son allure varie. A-t-elle forcément parcouru exactement $12$ km pendant une certaine heure ? Et exactement $24$ km pendant deux heures d'affilée ? Les deux réponses sont différentes. On note $d(t)$ la distance, en km, parcourue à l'instant $t$, en heures : $d$ est continue sur $[0\,;\,3]$, $d(0)=0$ et $d(3)=36$.`,
  parties: [
    { titre: "A. Pendant une heure", questions: [
      { pts: 1, enonce: T`On pose $f(t)=d(t)-12t$ sur $[0\,;\,3]$, puis $g(t)=f(t+1)-f(t)$ sur $[0\,;\,2]$. Que vaut $g(0)+g(1)+g(2)$ ?`,
        attendu: { type: "nombre", valeur: "0", forme: "fini", erreurs: [er("36", T`C'est la distance totale. Que valent $f(0)$ et $f(3)$ ?`), er("12", T`On travaille avec $f$, pas avec $d$.`)] },
        indices: [T`Écris les trois termes : que se simplifie-t-il ?`],
        correction: T`$g(0)+g(1)+g(2)=f(3)-f(0)$, car les autres termes se simplifient. $f(0)=0$ et $f(3)=36-36=0$ : la somme est nulle.` },
      { pts: 2, enonce: T`En déduire qu'il existe un instant $c\in[0\,;\,2]$ tel que la coureuse parcourt exactement $12$ km entre les instants $c$ et $c+1$.`,
        indices: [T`Trois nombres de somme nulle peuvent-ils être tous strictement positifs ?`, T`Que signifie $g(c)=0$ pour $d$ ?`],
        corrige: [T`$g$ est continue sur $[0\,;\,2]$. $g(0)$, $g(1)$ et $g(2)$ ont une somme nulle : ils ne sont pas tous strictement positifs, ni tous strictement négatifs. Donc l'un d'eux est nul, ou deux d'entre eux sont de signes contraires. Dans les deux cas, d'après le théorème des valeurs intermédiaires, $g$ s'annule en un point $c$.`, T`$g(c)=0$ s'écrit $d(c+1)-12(c+1)=d(c)-12c$, soit $d(c+1)-d(c)=12$.`] },
      { pts: 2, enonce: T`Plus généralement, soit $f$ continue sur $[0\,;\,1]$ avec $f(0)=f(1)$, et $n\in\mathbb{N}^*$. Montrer qu'il existe $c\in\left[0\,;\,1-\frac1n\right]$ tel que $f\left(c+\frac1n\right)=f(c)$.`,
        indices: [T`Quelle fonction joue le rôle de $g$ ? En quels points faut-il l'additionner ?`],
        corrige: [T`Soit $g(x)=f\left(x+\frac1n\right)-f(x)$, continue sur $\left[0\,;\,1-\frac1n\right]$. La somme $\sum_{k=0}^{n-1}g\left(\frac kn\right)$ est télescopique : elle vaut $f(1)-f(0)=0$.`, T`Si $g$ ne s'annulait pas, elle garderait un signe constant sur cet intervalle, puisqu'elle est continue. La somme serait alors non nulle : c'est absurde. Donc $g$ s'annule.`] },
      { pts: 1, enonce: T`Le résultat précédent s'applique aux durées de la forme $\frac{180}{n}$ minutes. Pour quelles durées comprises entre $40$ et $100$ minutes assure-t-il que la coureuse a couru, à un moment, à $12$ km/h de moyenne ? Donner toutes ces durées, en minutes.`,
        attendu: { type: "solutions", valeur: "45;60;90", erreurs: [er("60;90", T`Que donne $n=4$ ?`), er("36;45;60;90", T`Relis l'intervalle demandé.`)] },
        indices: [T`Que donnent $n=1$, $2$, $3$, $4$ et $5$ ?`],
        correction: T`$\frac{180}{n}$ vaut $180$, $90$, $60$, $45$, $36$… Entre $40$ et $100$, on trouve $45$, $60$ et $90$ minutes.` }
    ] },
    { titre: "B. Pendant deux heures", questions: [
      { pts: 1, enonce: T`Une autre coureuse a la distance $d(t)=11t+3\sin^2\left(\frac{\pi t}{2}\right)$ sur $[0\,;\,3]$. On vérifie que $d(0)=0$ et $d(3)=36$. Quelle distance, en km, parcourt-elle entre les instants $t$ et $t+2$, pour $t\in[0\,;\,1]$ ?`,
        attendu: { type: "nombre", valeur: "22", forme: "fini", erreurs: [er("24", T`Ce serait $12$ km/h de moyenne. Calcule $\sin\left(\frac{\pi(t+2)}{2}\right)$.`), er("25", T`Que devient $\sin^2$ quand l'angle augmente de $\pi$ ?`)] },
        indices: [T`De combien l'angle $\frac{\pi t}{2}$ augmente-t-il ?`],
        correction: T`$\sin\left(\frac{\pi t}{2}+\pi\right)=-\sin\frac{\pi t}{2}$ : le carré ne change pas. $d(t+2)-d(t)=22$, quel que soit $t$.` },
      { pts: 2, enonce: T`Montrer que cette fonction $d$ est strictement croissante, puis conclure sur la question posée en introduction pour deux heures. Où la démonstration de la partie A s'arrête-t-elle avec $2$ heures sur $3$ ?`,
        indices: [T`Que vaut $2\sin\theta\cos\theta$ ?`, T`Dans la partie A, pourquoi la somme était-elle télescopique ?`],
        corrige: [T`$d'(t)=11+3\pi\sin\left(\frac{\pi t}{2}\right)\cos\left(\frac{\pi t}{2}\right)=11+\frac{3\pi}{2}\sin(\pi t)\geqslant11-\frac{3\pi}{2}>0$, car $\frac{3\pi}{2}<5$. $d$ est strictement croissante : c'est bien une course possible.`, T`Pendant deux heures d'affilée, elle parcourt toujours $22$ km, jamais $24$. La réponse est donc non en général.`, T`Dans la partie A, la durée est contenue un nombre entier de fois dans le temps total : les morceaux se suivent et la somme se simplifie. $3$ n'est pas un multiple de $2$.`] },
      { pts: 1, enonce: T`Pour cette même coureuse, montrer que la distance parcourue entre $t$ et $t+1$ est $11+3\cos(\pi t)$. Quel est le premier instant $t$ à partir duquel elle parcourt exactement $12$ km en une heure ?`,
        attendu: { type: "reel", valeur: T`\frac{1}{\pi}\arccos\left(\frac{1}{3}\right)`, prefixe: "t=", erreurs: [er(T`\arccos\left(\frac{1}{3}\right)`, T`Tu as trouvé $\pi t$. Que vaut $t$ ?`)] },
        indices: [T`$\sin^2\left(\theta+\frac\pi2\right)=\cos^2\theta$.`, T`Que vaut $\cos^2\theta-\sin^2\theta$ ?`],
        correction: T`Avec $\theta=\frac{\pi t}{2}$, $d(t+1)-d(t)=11+3(\cos^2\theta-\sin^2\theta)=11+3\cos(\pi t)$. On veut $\cos(\pi t)=\frac13$ : la première solution positive est $t=\frac{1}{\pi}\arccos\frac13\approx0{,}39$ h, soit environ $23$ minutes.` }
    ] },
    { titre: "C. La vitesse à chaque instant", questions: [
      { pts: 1, enonce: T`On revient à la première coureuse, et on suppose $d$ dérivable sur $[0\,;\,3]$. Sa vitesse $d'(t)$ est toujours comprise entre $0$ et $15$ km/h. Quel est le plus petit intervalle qui contient sûrement $d(1)$ ?`,
        attendu: { type: "intervalle", valeur: interv(6, 15, false, false), prefixe: "d(1)\\in", erreurs: [er(interv(0, 15, false, false), T`Entre $t=1$ et $t=3$, combien de kilomètres peut-elle faire au plus ?`)] },
        indices: [T`Que donne l'égalité des accroissements finis entre $0$ et $1$ ? Et entre $1$ et $3$ ?`],
        correction: T`Entre $0$ et $1$, $0\leqslant d(1)-d(0)\leqslant15$. Entre $1$ et $3$, $d(3)-d(1)\leqslant15\times2=30$, donc $d(1)\geqslant6$. Finalement $d(1)\in[6\,;\,15]$.` },
      { pts: 2, enonce: T`On suppose $d'(0)<12$. Montrer qu'il existe un instant $t\in{]0\,;\,3[}$ où $d(t)<12t$, puis un instant où la vitesse est strictement supérieure à $12$ km/h.`,
        indices: [T`Quel est le signe de $\frac{f(t)}{t}$ quand $t$ est proche de $0$, avec $f(t)=d(t)-12t$ ?`, T`Applique ensuite l'égalité des accroissements finis à $f$ entre cet instant et $3$.`],
        corrige: [T`$f(t)=d(t)-12t$ est dérivable, $f(0)=0$ et $f'(0)<0$. Le taux $\frac{f(t)}{t}$ tend vers $f'(0)<0$ : il est strictement négatif pour $t>0$ assez petit. Il existe donc $t_0\in{]0\,;\,3[}$ tel que $f(t_0)<0$, soit $d(t_0)<12t_0$.`, T`Il existe $c\in{]t_0\,;\,3[}$ tel que $f'(c)=\frac{f(3)-f(t_0)}{3-t_0}=\frac{-f(t_0)}{3-t_0}>0$. Donc $d'(c)>12$.`] },
      { pts: 3, enonce: T`On ne suppose pas $d'$ continue. Soit $a<b$ dans $[0\,;\,3]$ et $v$ une vitesse telle que $d'(a)<v<d'(b)$. En étudiant $h(t)=d(t)-vt$ sur $[a\,;\,b]$, montrer que la coureuse a eu exactement la vitesse $v$ à un instant de $]a\,;\,b[$.`,
        indices: [T`$h$ est continue sur un segment : que sais-tu de son minimum ?`, T`Ce minimum peut-il être atteint en $a$ ? en $b$ ?`],
        corrige: [T`$h$ est dérivable, donc continue, sur le segment $[a\,;\,b]$ : elle y atteint un minimum, en un point $c$.`, T`$h'(a)=d'(a)-v<0$ : $\frac{h(t)-h(a)}{t-a}<0$ pour $t>a$ assez proche de $a$, donc $h(t)<h(a)$. Le minimum n'est pas atteint en $a$.`, T`$h'(b)=d'(b)-v>0$ : $\frac{h(t)-h(b)}{t-b}>0$ pour $t<b$ assez proche de $b$. Comme $t-b<0$, $h(t)<h(b)$. Le minimum n'est pas atteint en $b$.`, T`Donc $c\in{]a\,;\,b[}$ : c'est un extremum intérieur, et $h'(c)=0$, soit $d'(c)=v$. Une fonction dérivée prend toutes les valeurs intermédiaires, même quand elle n'est pas continue.`] }
    ] },
    { titre: "D. Une durée, ou ce qui reste", questions: [
      { pts: 3, enonce: T`Soit $f$ continue sur $[0\,;\,1]$ avec $f(0)=f(1)$, et $h\in{]0\,;\,1[}$. On prolonge $f$ en une fonction continue sur $\mathbb{R}$, de période $1$. Montrer que $g:x\mapsto f(x+h)-f(x)$ s'annule en un point de $[0\,;\,1]$.`,
        indices: [T`Où $f$ atteint-elle son maximum ? Quel est le signe de $g$ en ce point ?`, T`Et là où $f$ atteint son minimum ?`],
        corrige: [T`$f$ est continue sur le segment $[0\,;\,1]$ : elle y atteint son maximum en $x_1$ et son minimum en $x_2$. Par périodicité, ce sont aussi le maximum et le minimum de $f$ sur $\mathbb{R}$.`, T`$g(x_1)=f(x_1+h)-f(x_1)\leqslant0$ et $g(x_2)=f(x_2+h)-f(x_2)\geqslant0$.`, T`$g$ est continue sur $\mathbb{R}$. D'après le théorème des valeurs intermédiaires, elle s'annule entre $x_1$ et $x_2$, donc en un point $c$ de $[0\,;\,1]$.`] },
      { pts: 1, enonce: T`En déduire qu'il existe deux points de $[0\,;\,1]$, distants de $h$ ou de $1-h$, où $f$ prend la même valeur. Que devient ce résultat pour la course ?`,
        indices: [T`Distingue les cas $c+h\leqslant1$ et $c+h>1$.`],
        corrige: [T`Si $c+h\leqslant1$, $c$ et $c+h$ sont dans $[0\,;\,1]$, distants de $h$, et $f(c+h)=f(c)$.`, T`Si $c+h>1$, soit $c'=c+h-1$. Comme $h<1$, $0<c'<c\leqslant1$. $f(c')=f(c+h)=f(c)$ par périodicité, et $c-c'=1-h$.`, T`Pour la course : quelle que soit la durée $h$ choisie, plus courte que $3$ heures, il y a une période de durée $h$, ou une période de durée $3-h$, courue à $12$ km/h de moyenne. Pour $2$ heures, si la réponse est non, c'est oui pour $1$ heure.`] }
    ] }
  ]
}];
