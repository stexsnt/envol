"use strict";
/* Problème original du chapitre 2 : la somme des inverses des carrés, avec de la trigonométrie et des sommes.
   Une question est soit vérifiée (attendu), soit à rédiger (corrige). */
const PROBLEMES_CALCUL = [{
  id: "bale", titre: "Des sinus pour additionner les inverses des carrés", minutes: 110, fiches: ["sommes", "inegalites", "tangente"],
  intro: T`Que vaut $1+\frac14+\frac19+\frac{1}{16}+\cdots$ ? La question a résisté pendant près d'un siècle, jusqu'à ce qu'Euler donne la réponse en 1735. Ce problème la retrouve avec les seuls outils du chapitre : une formule de duplication, une récurrence et un encadrement.`,
  parties: [
    { titre: "A. Un encadrement", questions: [
      { pts: 2, enonce: T`Montrer que, pour tout $x\in\left]0\,;\,\frac\pi2\right[$, $0<\sin x\leqslant x\leqslant\tan x$.`,
        indices: [T`Quelles fonctions étudier ? Quelle est la dérivée de $x\mapsto\tan x-x$ ?`],
        corrige: [T`Sur $\left[0\,;\,\frac\pi2\right[$, la fonction $x\mapsto x-\sin x$ a pour dérivée $1-\cos x\geqslant0$ et s'annule en $0$ : $\sin x\leqslant x$. De plus, $\sin x>0$ sur $\left]0\,;\,\frac\pi2\right[$.`, T`La fonction $x\mapsto\tan x-x$ a pour dérivée $1+\tan^2x-1=\tan^2x\geqslant0$ et s'annule en $0$ : $x\leqslant\tan x$.`] },
      { pts: 2, enonce: T`En déduire que, pour tout $x\in\left]0\,;\,\frac\pi2\right[$, $\frac{1}{x^2}\leqslant\frac{1}{\sin^2x}\leqslant1+\frac{1}{x^2}$.`,
        indices: [T`Quelle égalité relie $\frac{1}{\sin^2x}$ et $\frac{1}{\tan^2x}$ ?`],
        corrige: [T`Tous les nombres sont strictement positifs : on peut élever au carré, puis passer à l'inverse. De $\sin x\leqslant x$, on tire $\frac{1}{x^2}\leqslant\frac{1}{\sin^2x}$. De $x\leqslant\tan x$, on tire $\frac{1}{\tan^2x}\leqslant\frac{1}{x^2}$.`, T`Or $\frac{1}{\sin^2x}=\frac{\sin^2x+\cos^2x}{\sin^2x}=1+\frac{1}{\tan^2x}\leqslant1+\frac{1}{x^2}$.`] }
    ] },
    { titre: "B. Une somme exacte", questions: [
      { pts: 2, enonce: T`Montrer que, pour tout $x\in\left]0\,;\,\pi\right[$, $\frac{1}{\sin^2x}=\frac14\left(\frac{1}{\sin^2\frac x2}+\frac{1}{\sin^2\left(\frac\pi2-\frac x2\right)}\right)$.`,
        indices: [T`Que vaut $\sin\left(\frac\pi2-\frac x2\right)$ ? Réduis au même dénominateur.`],
        corrige: [T`$\sin\left(\frac\pi2-\frac x2\right)=\cos\frac x2$. Pour $x\in\left]0\,;\,\pi\right[$, $\frac x2\in\left]0\,;\,\frac\pi2\right[$, donc $\sin\frac x2$ et $\cos\frac x2$ ne sont pas nuls.`, T`$\frac14\left(\frac{1}{\sin^2\frac x2}+\frac{1}{\cos^2\frac x2}\right)=\frac{\cos^2\frac x2+\sin^2\frac x2}{4\sin^2\frac x2\cos^2\frac x2}=\frac{1}{\left(2\sin\frac x2\cos\frac x2\right)^2}=\frac{1}{\sin^2x}$.`] },
      { pts: 1, enonce: T`Calculer $\frac{1}{\sin^2\frac\pi8}+\frac{1}{\sin^2\frac{3\pi}{8}}$.`,
        attendu: { type: "nombre", valeur: "8", forme: "fini", erreurs: [er("2", T`C'est $\frac{1}{\sin^2\frac\pi4}$. N'oublie pas le facteur $\frac14$.`), er("4", T`Que vaut $\sin^2\frac\pi4$ ?`)] },
        indices: [T`Pour quelle valeur de $x$ la question précédente fait-elle apparaître ces deux angles ?`],
        correction: T`Avec $x=\frac\pi4$ : $\frac\pi2-\frac\pi8=\frac{3\pi}{8}$ et $\frac{1}{\sin^2\frac\pi4}=2$. La somme vaut $4\times2=8$.` },
      { pts: 4, enonce: T`Pour $n\in\mathbb{N}$ et $0\leqslant k\leqslant2^n-1$, on pose $x_{n,k}=\frac{(2k+1)\pi}{2^{n+2}}$, et $T_n=\sum_{k=0}^{2^n-1}\frac{1}{\sin^2(x_{n,k})}$. Montrer que $T_n=2\times4^n$ pour tout $n\in\mathbb{N}$.`,
        indices: [T`Que valent $T_0$ et $T_1$ ?`, T`Applique l'égalité de la première question de cette partie à $x_{n,k}$. À quels $x_{n+1,j}$ sont égaux $\frac{x_{n,k}}{2}$ et $\frac\pi2-\frac{x_{n,k}}{2}$ ?`, T`Quand $k$ va de $0$ à $2^n-1$, quelles valeurs prend $2^{n+1}-1-k$ ?`],
        corrige: [T`Par récurrence. $T_0=\frac{1}{\sin^2\frac\pi4}=2$.`, T`Soit $n\in\mathbb{N}$ tel que $T_n=2\times4^n$. Pour $0\leqslant k\leqslant2^n-1$, $x_{n,k}\in\left]0\,;\,\frac\pi2\right[$. On a $\frac{x_{n,k}}{2}=\frac{(2k+1)\pi}{2^{n+3}}=x_{n+1,k}$, et $\frac\pi2-\frac{x_{n,k}}{2}=\frac{\left(2^{n+2}-2k-1\right)\pi}{2^{n+3}}=x_{n+1,j}$ avec $j=2^{n+1}-1-k$.`, T`Donc $4T_n=\sum_{k=0}^{2^n-1}\frac{1}{\sin^2(x_{n+1,k})}+\sum_{k=0}^{2^n-1}\frac{1}{\sin^2(x_{n+1,2^{n+1}-1-k})}$. Dans la seconde somme, l'indice $j=2^{n+1}-1-k$ prend toutes les valeurs de $2^n$ à $2^{n+1}-1$. Les deux sommes réunies donnent $T_{n+1}$. Ainsi $T_{n+1}=4T_n=2\times4^{n+1}$.`] }
    ] },
    { titre: "C. La somme des inverses des carrés", questions: [
      { pts: 3, enonce: T`On pose $P_n=\sum_{k=0}^{2^n-1}\frac{1}{(2k+1)^2}$. Montrer que $\frac{\pi^2}{8}-\frac{\pi^2}{16\times2^n}\leqslant P_n\leqslant\frac{\pi^2}{8}$.`,
        indices: [T`Applique l'encadrement de la partie A à chaque $x_{n,k}$, puis additionne. Combien y a-t-il de termes ?`],
        corrige: [T`Les $x_{n,k}$ sont dans $\left]0\,;\,\frac\pi2\right[$ et $\frac{1}{x_{n,k}^2}=\frac{16\times4^n}{\pi^2(2k+1)^2}$. En additionnant les $2^n$ encadrements de la partie A : $\frac{16\times4^n}{\pi^2}P_n\leqslant T_n\leqslant2^n+\frac{16\times4^n}{\pi^2}P_n$.`, T`Comme $T_n=2\times4^n$, l'inégalité de gauche donne $P_n\leqslant\frac{\pi^2}{8}$. Celle de droite donne $\frac{16\times4^n}{\pi^2}P_n\geqslant2\times4^n-2^n$, donc $P_n\geqslant\frac{\pi^2}{8}-\frac{\pi^2}{16\times2^n}$.`] },
      { pts: 1, enonce: T`Quelle est la limite de $(P_n)$ ?`,
        attendu: { type: "reel", valeur: T`\frac{\pi^2}{8}`, erreurs: [er(T`\frac{\pi^2}{16}`, T`Que devient $\frac{\pi^2}{16\times2^n}$ quand $n$ tend vers $+\infty$ ?`)] },
        indices: ["Que deviennent les deux membres de l'encadrement ?"], correction: T`$\frac{\pi^2}{16\times2^n}\to0$ : par encadrement, $P_n\to\frac{\pi^2}{8}$.` },
      { pts: 3, enonce: T`Pour $m\geqslant1$, on pose $S_m=\sum_{k=1}^{m}\frac{1}{k^2}$. Montrer que $(S_m)$ converge vers un réel $\ell$, puis que $S_{2^{n+1}}=P_n+\frac14S_{2^n}$.`,
        indices: [T`Pour $k\geqslant2$, lequel est le plus grand : $\frac{1}{k^2}$ ou $\frac{1}{k-1}-\frac1k$ ?`, T`Que donnent séparément les termes de rang pair et ceux de rang impair ?`],
        corrige: [T`$(S_m)$ est croissante. Pour $k\geqslant2$, $\frac{1}{k^2}\leqslant\frac{1}{k(k-1)}=\frac{1}{k-1}-\frac1k$. Par télescopage, $S_m\leqslant1+1-\frac1m\leqslant2$. Croissante et majorée, la suite converge.`, T`Entre $1$ et $2^{n+1}$, les impairs sont les $2k+1$, avec $0\leqslant k\leqslant2^n-1$ : ils donnent $P_n$. Les pairs sont les $2k$, avec $1\leqslant k\leqslant2^n$ : ils donnent $\sum_{k=1}^{2^n}\frac{1}{4k^2}=\frac14S_{2^n}$. D'où l'égalité.`] },
      { pts: 2, enonce: T`En déduire la valeur de $\ell$, c'est-à-dire la limite de $\sum_{k=1}^{m}\frac{1}{k^2}$ quand $m$ tend vers $+\infty$.`,
        attendu: { type: "reel", valeur: T`\frac{\pi^2}{6}`, prefixe: T`\ell=`, erreurs: [er(T`\frac{\pi^2}{8}`, T`C'est la somme sur les impairs seulement.`), er(T`\frac{\pi^2}{2}`, T`Dans $\ell=\frac{\pi^2}{8}+\frac14\ell$, combien reste-t-il de $\ell$ à gauche ?`)] },
        indices: [T`Passe à la limite dans l'égalité précédente. Quelle équation vérifie $\ell$ ?`],
        correction: T`$S_{2^{n+1}}$ et $S_{2^n}$ tendent vers $\ell$, et $P_n$ vers $\frac{\pi^2}{8}$. Donc $\ell=\frac{\pi^2}{8}+\frac\ell4$, soit $\frac34\ell=\frac{\pi^2}{8}$ et $\ell=\frac{\pi^2}{6}$.` }
    ] }
  ]
}];
