"use strict";
/* Problème original du chapitre 11 : tirer plusieurs décimales de π de polygones qui n'ont que 24 côtés.
   Fiches utiles : 11.2 à 11.7. Accessible à toutes les filières. */
const PROBLEMES_ASYMPTOTIQUE = [{
  id: "decimales-pi", titre: "Des décimales de π sans ajouter de côtés", minutes: 110, fiches: ["equivalents", "taylor-young", "operations-dl", "suites-comparaison"],
  intro: T`Pour calculer $\pi$, on peut remplacer un cercle par un polygone. Archimède est allé jusqu'à $96$ côtés, et il obtient deux décimales. Faut-il des milliers de côtés pour en avoir davantage ? Non : au lieu de chercher un meilleur polygone, on peut étudier l'erreur elle-même. Si l'on sait à quoi elle ressemble, on peut la faire disparaître. On arrivera ici à six décimales exactes avec un hexagone, un polygone à $12$ côtés et un polygone à $24$ côtés.`,
  parties: [
    { titre: "A. Deux polygones", questions: [
      { pts: 1, enonce: T`Un cercle de rayon $\frac12$ a pour périmètre $\pi$. Soit $n\geqslant3$. Montrer que le polygone régulier à $n$ côtés inscrit dans ce cercle a pour périmètre $s_n=n\sin\frac\pi n$. On admet que le polygone circonscrit a pour périmètre $t_n=n\tan\frac\pi n$.`,
        indices: [T`Un côté est vu du centre sous l'angle $\frac{2\pi}{n}$. Coupe le triangle en deux.`],
        corrige: [T`Un côté du polygone inscrit et le centre forment un triangle isocèle de côtés $\frac12$ et d'angle $\frac{2\pi}{n}$. Sa hauteur le coupe en deux triangles rectangles d'hypoténuse $\frac12$ et d'angle $\frac\pi n$ : la moitié du côté mesure $\frac12\sin\frac\pi n$. Le côté mesure donc $\sin\frac\pi n$, et le périmètre $n\sin\frac\pi n$.`] },
      { pts: 1, enonce: T`Montrer que $s_n<\pi<t_n$ pour tout $n\geqslant3$, et que les deux suites tendent vers $\pi$.`,
        indices: [T`Que sais-tu de $\sin x$, $x$ et $\tan x$ sur $\Big]0\,;\,\frac\pi2\Big[$ ?`],
        corrige: [T`Sur $\Big]0\,;\,\frac\pi2\Big[$, $\sin x<x<\tan x$ : les fonctions $x-\sin x$ et $\tan x-x$ sont nulles en $0$ et strictement croissantes. Avec $x=\frac\pi n$, on multiplie par $n$ : $s_n<\pi<t_n$.`, T`$\sin\frac\pi n\sim\frac\pi n$ et $\tan\frac\pi n\sim\frac\pi n$, donc $s_n\to\pi$ et $t_n\to\pi$.`] },
      { pts: 2, enonce: T`Donner un équivalent de l'erreur $\pi-s_n$.`,
        attendu: { type: "fonction", lettre: "n", valeur: T`\frac{\pi^3}{6n^2}`, prefixe: T`\pi-s_n\sim`, points: [3, 4, 5, 6, 8, 10], erreurs: [er(T`\frac{\pi^3}{6n^3}`, T`N'oublie pas le facteur $n$ devant le sinus.`), er(T`\frac{\pi^3}{3n^2}`, T`C'est l'erreur commise avec la tangente.`)] },
        indices: [T`Développe $\sin x$ à l'ordre $3$, avec $x=\frac\pi n$.`],
        correction: T`$\sin\frac\pi n=\frac\pi n-\frac{\pi^3}{6n^3}+o\Big(\frac{1}{n^3}\Big)$, donc $s_n=\pi-\frac{\pi^3}{6n^2}+o\Big(\frac{1}{n^2}\Big)$ et $\pi-s_n\sim\frac{\pi^3}{6n^2}$.` },
      { pts: 1, enonce: T`Donner un équivalent de l'erreur $t_n-\pi$. Laquelle des deux erreurs est la plus petite, pour $n$ grand ?`,
        indices: [T`$\tan x=x+\frac{x^3}{3}+o(x^3)$.`],
        corrige: [T`$t_n=\pi+\frac{\pi^3}{3n^2}+o\Big(\frac{1}{n^2}\Big)$, donc $t_n-\pi\sim\frac{\pi^3}{3n^2}$. L'erreur du polygone inscrit est environ deux fois plus petite.`] },
      { pts: 2, enonce: T`En utilisant l'équivalent de $\pi-s_n$, estimer le nombre de côtés nécessaires pour que cette erreur soit inférieure à $10^{-7}$.`,
        indices: [T`Résous $\frac{\pi^3}{6n^2}\leqslant10^{-7}$. On donne $\pi^3\approx31{,}006$.`],
        corrige: [T`$\frac{\pi^3}{6n^2}\leqslant10^{-7}$ équivaut à $n^2\geqslant\frac{31{,}006}{6}\times10^7\approx5{,}168\times10^7$, soit $n\geqslant7189$ environ.`, T`Il faut donc environ $7\,200$ côtés. C'est une estimation, et non une majoration rigoureuse : un équivalent ne donne pas d'inégalité.`] }
    ] },
    { titre: "B. Mélanger les deux polygones", questions: [
      { pts: 1, enonce: T`Les erreurs de $s_n$ et de $t_n$ sont de signes contraires, et l'une est double de l'autre. Trouver deux nombres $\lambda$ et $\mu$ tels que $h_n=\lambda s_n+\mu t_n$ vérifie $h_n=\pi+o\Big(\frac{1}{n^2}\Big)$.`,
        attendu: { type: "couple", valeur: T`\frac{2}{3};\frac{1}{3}`, prefixe: T`(\lambda,\mu)=`, erreurs: [er(T`\frac{1}{3};\frac{2}{3}`, T`Le poids le plus grand doit aller à la meilleure des deux valeurs.`), er(T`\frac{1}{2};\frac{1}{2}`, T`Les deux erreurs n'ont pas la même taille : la moyenne simple ne suffit pas.`), er("2;1", T`La somme des poids doit être égale à $1$ : pourquoi ?`)] },
        indices: [T`Quelle condition donne le terme $\pi$ ? Et le terme en $\frac{1}{n^2}$ ?`],
        correction: T`$\lambda s_n+\mu t_n=(\lambda+\mu)\pi+\Big(-\frac\lambda6+\frac\mu3\Big)\frac{\pi^3}{n^2}+o\Big(\frac{1}{n^2}\Big)$. Il faut $\lambda+\mu=1$ et $\lambda=2\mu$ : $\lambda=\frac23$ et $\mu=\frac13$.` },
      { pts: 2, enonce: T`On pose donc $h_n=\frac{2s_n+t_n}{3}$. On donne $\tan x=x+\frac{x^3}{3}+\frac{2x^5}{15}+o(x^5)$ en $0$. Développer $2\sin x+\tan x-3x$ à l'ordre $5$.`,
        attendu: { type: "expr", lettre: "x", valeur: T`\frac{3x^5}{20}`, forme: "developpee", suffixe: "+o(x^5)", erreurs: [er(T`\frac{17x^5}{120}`, T`Dans $2\sin x$, le coefficient de $x^5$ est $\frac{2}{120}$.`), er(T`\frac{2x^5}{15}`, T`$\sin x$ a aussi un terme en $x^5$.`)] },
        indices: [T`$\sin x=x-\frac{x^3}{6}+\frac{x^5}{120}+o(x^5)$.`],
        correction: T`$2\sin x+\tan x-3x=2x-\frac{x^3}{3}+\frac{x^5}{60}+x+\frac{x^3}{3}+\frac{2x^5}{15}-3x+o(x^5)=\Big(\frac{1}{60}+\frac{8}{60}\Big)x^5+o(x^5)=\frac{3}{20}x^5+o(x^5)$.` },
      { pts: 1, enonce: T`En déduire un équivalent de $h_n-\pi$. Que devient cette erreur quand on double le nombre de côtés ?`,
        indices: [T`Remplace $x$ par $\frac\pi n$, et multiplie par $\frac n3$.`],
        corrige: [T`Avec $x=\frac\pi n$, $h_n-\pi=\frac n3(2\sin x+\tan x-3x)$. D'après la question précédente, $h_n-\pi\sim\frac n3\times\frac{3}{20}\times\frac{\pi^5}{n^5}=\frac{\pi^5}{20n^4}$.`, T`Quand $n$ double, l'erreur est divisée par $16$ environ, au lieu de $4$ pour $s_n$ et $t_n$.`] },
      { pts: 2, enonce: T`Un développement ne donne pas d'inégalité. Démontrer que $2\sin x+\tan x>3x$ pour tout $x\in\Big]0\,;\,\frac\pi2\Big[$. Que peut-on en conclure pour $h_n$ ?`,
        indices: [T`Dérive la différence, et pose $c=\cos x$.`, T`Factorise $2c^3-3c^2+1$ : quelle racine évidente vois-tu ?`],
        corrige: [T`Soit $g(x)=2\sin x+\tan x-3x$. $g'(x)=2\cos x+\frac{1}{\cos^2x}-3=\frac{2c^3-3c^2+1}{c^2}$ avec $c=\cos x\in\,]0\,;\,1[$. Or $2c^3-3c^2+1=(c-1)^2(2c+1)>0$.`, T`$g$ est strictement croissante et $g(0)=0$ : $g(x)>0$. Avec $x=\frac\pi n$, on obtient $h_n>\pi$ pour tout $n\geqslant3$.`] }
    ] },
    { titre: "C. Le même polygone, deux fois", questions: [
      { pts: 1, enonce: T`On ne veut plus que des polygones inscrits. Développer $s_n$ jusqu'au terme en $\frac{1}{n^4}$, et en déduire celui de $s_{2n}$.`,
        indices: [T`Développe $\sin x$ à l'ordre $5$. Pour $s_{2n}$, remplace $n$ par $2n$.`],
        corrige: [T`$s_n=\pi-\frac{\pi^3}{6n^2}+\frac{\pi^5}{120n^4}+o\Big(\frac{1}{n^4}\Big)$.`, T`On remplace $n$ par $2n$ : $s_{2n}=\pi-\frac{\pi^3}{24n^2}+\frac{\pi^5}{1920n^4}+o\Big(\frac{1}{n^4}\Big)$.`] },
      { pts: 2, enonce: T`On pose $r_n=\frac{4s_{2n}-s_n}{3}$. Montrer que $r_n=\pi-\frac{\pi^5}{480n^4}+o\Big(\frac{1}{n^4}\Big)$.`,
        indices: [T`Calcule $4s_{2n}-s_n$ : quel terme disparaît ?`],
        corrige: [T`$4s_{2n}-s_n=3\pi+\Big(-\frac16+\frac16\Big)\frac{\pi^3}{n^2}+\Big(\frac{1}{480}-\frac{1}{120}\Big)\frac{\pi^5}{n^4}+o\Big(\frac{1}{n^4}\Big)=3\pi-\frac{\pi^5}{160n^4}+o\Big(\frac{1}{n^4}\Big)$. On divise par $3$.`] },
      { pts: 2, enonce: T`On recommence avec la suite $(r_n)$. Trouver deux nombres $\alpha$ et $\beta$ tels que $q_n=\alpha r_{2n}+\beta r_n$ vérifie $q_n=\pi+o\Big(\frac{1}{n^4}\Big)$.`,
        attendu: { type: "couple", valeur: T`\frac{16}{15};-\frac{1}{15}`, prefixe: T`(\alpha,\beta)=`, erreurs: [er(T`\frac{4}{3};-\frac{1}{3}`, T`Ces poids éliminent un terme en $\frac{1}{n^2}$. Ici, l'erreur est en $\frac{1}{n^4}$.`), er(T`-\frac{1}{15};\frac{16}{15}`, T`Tu as échangé $\alpha$ et $\beta$.`)] },
        indices: [T`Par combien l'erreur de $r_n$ est-elle divisée quand $n$ devient $2n$ ?`],
        correction: T`L'erreur en $\frac{1}{n^4}$ est divisée par $16$ quand $n$ double. Il faut $\alpha+\beta=1$ et $\frac{\alpha}{16}+\beta=0$ : $\alpha=\frac{16}{15}$ et $\beta=-\frac{1}{15}$.` },
      { pts: 2, enonce: T`On donne $s_6=3$, $s_{12}\approx3{,}105\,828\,541$ et $s_{24}\approx3{,}132\,628\,613$. Calculer $r_6$, $r_{12}$, puis $q_6$. Combien de décimales de $\pi\approx3{,}141\,592\,654$ obtient-on ?`,
        indices: [T`Garde neuf décimales à chaque étape.`],
        corrige: [T`$r_6=\frac{4s_{12}-s_6}{3}\approx3{,}141\,104\,721$ et $r_{12}=\frac{4s_{24}-s_{12}}{3}\approx3{,}141\,561\,970$.`, T`$q_6=\frac{16r_{12}-r_6}{15}\approx3{,}141\,592\,453$. L'erreur est d'environ $2\times10^{-7}$ : on lit six décimales exactes, avec des polygones qui n'ont pas plus de $24$ côtés.`, T`Avec $s_n$ seul, il aurait fallu environ $5\,000$ côtés pour une telle précision. Le travail sur l'erreur remplace le travail sur le polygone.`] }
    ] }
  ]
}];
