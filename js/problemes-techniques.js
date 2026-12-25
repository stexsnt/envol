"use strict";
/* Problème original du chapitre 4 : une balançoire que l'on pousse, avec et sans frottements.
   Une question est soit vérifiée (attendu), soit à rédiger (corrige). */
const PROBLEMES_TECHNIQUES = [{
  id: "balancoire", titre: "Pousser une balançoire au bon rythme", minutes: 110, fiches: ["ordre-deux", "forme-trigo", "etude-fonction"],
  intro: T`Une balançoire oscille librement avec un rythme qui lui est propre. Un enfant sait qu'il faut la pousser à ce rythme pour monter haut. Une équation différentielle explique pourquoi, et montre ce qui empêche la balançoire de monter sans fin. L'unité de temps est choisie pour que les petites oscillations libres vérifient $y''+y=0$, où $y(t)$ est l'angle à l'instant $t$.`,
  parties: [
    { titre: "A. Au mauvais rythme", questions: [
      { pts: 1, enonce: T`Résoudre $y''+y=0$ sur $\mathbb{R}$, puis montrer que toute solution s'écrit $t\mapsto A\cos(t-\varphi)$, avec $A\geqslant0$ et $\varphi\in\mathbb{R}$. Quelle est la période des oscillations libres ?`,
        indices: [T`Quelles sont les racines de $r^2+1$ ?`, T`Comment transformer $\lambda\cos t+\mu\sin t$ (fiche 3.4) ?`],
        corrige: [T`Les racines sont $\pm i$ : les solutions sont les fonctions $t\mapsto\lambda\cos t+\mu\sin t$.`, T`Avec $\lambda+i\mu=Ae^{i\varphi}$ et $A=\sqrt{\lambda^2+\mu^2}$, $\lambda\cos t+\mu\sin t=A\cos(t-\varphi)$. Si $\lambda=\mu=0$, $A=0$ convient. La période est $2\pi$.`] },
      { pts: 2, enonce: T`On pousse maintenant la balançoire, au repos au départ : $y''+y=\cos(\omega t)$, avec $y(0)=y'(0)=0$, $\omega>0$ et $\omega\neq1$. Montrer que l'unique solution est $y_\omega:t\mapsto\frac{\cos(\omega t)-\cos t}{1-\omega^2}$.`,
        indices: [T`Une solution particulière de la forme $t\mapsto\mu\cos(\omega t)$ existe-t-elle ?`, T`Que donnent les deux conditions initiales ?`],
        corrige: [T`$t\mapsto\mu\cos(\omega t)$ est solution si $\mu(1-\omega^2)=1$, soit $\mu=\frac{1}{1-\omega^2}$. Les solutions sont $t\mapsto\frac{\cos(\omega t)}{1-\omega^2}+\lambda\cos t+\nu\sin t$.`, T`$y(0)=0$ donne $\lambda=-\frac{1}{1-\omega^2}$ et $y'(0)=\nu=0$. On obtient $y_\omega$.`] },
      { pts: 2, enonce: T`Montrer que $\frac{1-\omega^2}{2}\,y_\omega(t)=\sin\left(\frac{(1-\omega)t}{2}\right)\sin\left(\frac{(1+\omega)t}{2}\right)$. En déduire que la balançoire ne dépasse jamais l'angle $\frac{2}{|1-\omega^2|}$.`,
        indices: [T`Quelle formule transforme $\cos a-\cos b$ en produit ?`],
        corrige: [T`$\cos a-\cos b=2\sin\left(\frac{b-a}{2}\right)\sin\left(\frac{a+b}{2}\right)$. Avec $a=\omega t$ et $b=t$, on obtient l'égalité.`, T`Les deux sinus sont compris entre $-1$ et $1$ : $|y_\omega(t)|\leqslant\frac{2}{|1-\omega^2|}$.`] },
      { pts: 1, enonce: T`On prend $\omega=0{,}9$. Le facteur lent $\sin\left(\frac{(1-\omega)t}{2}\right)$ fait grandir puis diminuer les oscillations. À quel instant $t>0$ s'annule-t-il pour la première fois ?`,
        attendu: { type: "reel", valeur: T`20\pi`, prefixe: "t=", erreurs: [er(T`40\pi`, T`Le sinus s'annule à chaque multiple de $\pi$, pas seulement de $2\pi$.`), er(T`10\pi`, T`Relis le facteur : par quoi $t$ est-il multiplié ?`)] },
        indices: [T`Que vaut $\frac{1-\omega}{2}$ ?`],
        correction: T`$\frac{1-\omega}{2}=\frac{1}{20}$, et $\sin\left(\frac{t}{20}\right)=0$ pour la première fois quand $t=20\pi$. Tous les $20\pi$, la balançoire revient presque au repos : ce sont des battements.` }
    ] },
    { titre: "B. Au bon rythme", questions: [
      { pts: 2, enonce: T`On pousse au rythme propre : $\omega=1$. Montrer que la solution de $y''+y=\cos t$ telle que $y(0)=y'(0)=0$ est $y_1:t\mapsto\frac{t\sin t}{2}$.`,
        indices: [T`Pourquoi une solution de la forme $\mu\cos t+\nu\sin t$ est-elle impossible ?`, T`Quelle solution chercher pour $z''+z=e^{it}$ ?`],
        corrige: [T`On cherche une solution de $z''+z=e^{it}$. $i$ est racine simple de $r^2+1$ : on pose $z=\mu te^{it}$. $z''+z=2i\mu e^{it}$, donc $\mu=\frac{1}{2i}=-\frac i2$.`, T`La partie réelle de $-\frac i2t(\cos t+i\sin t)$ est $\frac{t\sin t}{2}$ : c'est une solution de $y''+y=\cos t$. Elle vaut $0$ en $0$, et sa dérivée $\frac{\sin t+t\cos t}{2}$ aussi. Par unicité, c'est $y_1$.`] },
      { pts: 1, enonce: T`Aux instants $t_n=\frac\pi2+2n\pi$, la balançoire est d'un même côté. De combien $y_1$ augmente-t-elle entre $t_n$ et $t_{n+1}$ ?`,
        attendu: { type: "reel", valeur: T`\pi`, erreurs: [er(T`2\pi`, T`N'oublie pas le facteur $\frac12$ de $y_1$.`), er(T`\frac{\pi}{2}`, T`Que vaut $t_{n+1}-t_n$ ?`)] },
        indices: [T`Que vaut $\sin(t_n)$ ?`],
        correction: T`$y_1(t_n)=\frac{t_n}{2}$ et $t_{n+1}-t_n=2\pi$ : l'angle augmente de $\pi$ à chaque période. Il n'est pas borné : c'est la résonance. Bien avant, le modèle des petites oscillations n'est plus valable.` },
      { pts: 2, enonce: T`Soit $t$ un réel fixé. Montrer que $y_\omega(t)$ tend vers $y_1(t)$ quand $\omega$ tend vers $1$.`,
        indices: [T`Quelle est la limite de $\frac{\sin h}{h}$ en $0$ ? Où la faire apparaître dans la question 3 ?`],
        corrige: [T`Si $t=0$, les deux valeurs sont nulles. Sinon, on pose $h=\frac{(1-\omega)t}{2}$, qui tend vers $0$. Comme $1-\omega^2=(1-\omega)(1+\omega)$, on a $\frac{2\sin h}{1-\omega^2}=\frac{\sin h}{h}\times\frac{t}{1+\omega}$.`, T`Donc $y_\omega(t)=\frac{\sin h}{h}\times\frac{t}{1+\omega}\sin\left(\frac{(1+\omega)t}{2}\right)$. Quand $\omega\to1$, ces trois facteurs tendent vers $1$, $\frac t2$ et $\sin t$ : $y_\omega(t)\to\frac{t\sin t}{2}=y_1(t)$.`] }
    ] },
    { titre: "C. Avec des frottements", questions: [
      { pts: 2, enonce: T`On tient compte des frottements : $y''+2ky'+y=\cos(\omega t)$, avec $0<k<1$ et $\omega>0$. Montrer que toutes les solutions de l'équation homogène tendent vers $0$ en $+\infty$.`,
        indices: [T`Quel est le signe du discriminant ?`, T`Quelle fonction est bornée ? Laquelle tend vers $0$ ?`],
        corrige: [T`$\Delta=4(k^2-1)<0$. Les racines sont $-k\pm i\beta$ avec $\beta=\sqrt{1-k^2}$, et les solutions sont $t\mapsto e^{-kt}\left(\lambda\cos(\beta t)+\mu\sin(\beta t)\right)$.`, T`Leur valeur absolue est majorée par $(|\lambda|+|\mu|)e^{-kt}$, qui tend vers $0$ car $k>0$.`] },
      { pts: 3, enonce: T`Montrer que l'équation complète a une solution de la forme $t\mapsto A(\omega)\cos(\omega t-\varphi)$ avec $A(\omega)=\frac{1}{\sqrt{(1-\omega^2)^2+4k^2\omega^2}}$. Que devient le mouvement au bout d'un certain temps, quelles que soient les conditions initiales ?`,
        indices: [T`Que donne $z=\mu e^{i\omega t}$ dans l'équation de second membre $e^{i\omega t}$ ?`, T`Quel est le module de $\mu$ ?`],
        corrige: [T`On cherche $z=\mu e^{i\omega t}$ solution de $z''+2kz'+z=e^{i\omega t}$ : $\mu(1-\omega^2+2ik\omega)=1$. Ce facteur n'est pas nul, car sa partie imaginaire $2k\omega$ est strictement positive.`, T`On écrit $1-\omega^2+2ik\omega=Re^{i\varphi}$ avec $R=\sqrt{(1-\omega^2)^2+4k^2\omega^2}$. Alors $\mu=\frac1Re^{-i\varphi}$, et la partie réelle de $z$ est $\frac1R\cos(\omega t-\varphi)$ : c'est la solution annoncée, avec $A(\omega)=\frac1R$.`, T`Toute solution est la somme de celle-ci et d'une solution de l'équation homogène, qui tend vers $0$. Au bout d'un certain temps, la balançoire oscille au rythme des poussées, avec l'amplitude $A(\omega)$.`] },
      { pts: 3, enonce: T`On suppose $k<\frac{\sqrt2}{2}$. Pour quelle valeur de $\omega$ l'amplitude $A(\omega)$ est-elle maximale ? Que vaut alors ce maximum ?`,
        indices: [T`Faut-il étudier $A$, ou seulement ce qui est sous la racine ?`, T`Peux-tu poser $x=\omega^2$ et reconnaître un trinôme ?`],
        corrige: [T`$A(\omega)$ est maximale quand $g(x)=(1-x)^2+4k^2x$ est minimale, avec $x=\omega^2>0$. $g(x)=x^2-2(1-2k^2)x+1=\left(x-(1-2k^2)\right)^2+1-(1-2k^2)^2$.`, T`Comme $k<\frac{\sqrt2}{2}$, $1-2k^2>0$ : le minimum est atteint en $x=1-2k^2$, c'est-à-dire pour $\omega=\sqrt{1-2k^2}$. Il vaut $1-(1-2k^2)^2=4k^2(1-k^2)$.`, T`Le maximum de l'amplitude est donc $\frac{1}{2k\sqrt{1-k^2}}$. Quand $k$ est petit, le meilleur rythme est presque le rythme propre, et l'amplitude est proche de $\frac{1}{2k}$ : ce sont les frottements qui la limitent.`] },
      { pts: 1, enonce: T`On pousse au rythme propre, $\omega=1$, avec $k=0{,}05$. Quelle est l'amplitude au bout d'un certain temps ?`,
        attendu: { type: "nombre", valeur: "10", forme: "fini", erreurs: [er("20", T`Que vaut $\sqrt{4k^2}$ ?`), er("100", T`N'oublie pas la racine carrée.`)] },
        indices: [T`Que devient $A(\omega)$ pour $\omega=1$ ?`],
        correction: T`$A(1)=\frac{1}{\sqrt{4k^2}}=\frac{1}{2k}=\frac{1}{0{,}1}=10$ : dix fois l'effet d'une poussée constante de même intensité.` }
    ] }
  ]
}];
