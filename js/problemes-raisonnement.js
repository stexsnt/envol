"use strict";
/* Problème original du chapitre 1 : comparer la taille d'ensembles infinis avec des bijections.
   Une question est soit vérifiée (attendu), soit à rédiger (corrige). */
const PROBLEMES_RAISONNEMENT = [{
  id: "infinis", titre: "Deux ensembles infinis ont-ils toujours la même taille ?", minutes: 100, fiches: ["applications", "bijections"],
  intro: T`On dit que deux ensembles ont la même taille s'il existe une bijection de l'un sur l'autre. Pour des ensembles finis, cela veut dire qu'ils ont le même nombre d'éléments. Pour des ensembles infinis, il y a des surprises. À la fin du XIXe siècle, Georg Cantor a montré qu'il existe plusieurs tailles d'infini : la partie C reprend son idée.`,
  parties: [
    { titre: T`A. Autant d'entiers relatifs que d'entiers naturels`, questions: [
      { pts: 1, enonce: T`Soit $f:\mathbb{N}\to\mathbb{Z}$ définie par $f(n)=\frac{n}{2}$ si $n$ est pair et $f(n)=-\frac{n+1}{2}$ si $n$ est impair. Quel est l'antécédent de $-20$ par $f$ ?`,
        attendu: { type: "nombre", valeur: "39", forme: "fini", prefixe: "n=", erreurs: [er("40", T`$f(40)=20$. Pour quels entiers $n$ l'image est-elle strictement négative ?`), er("41", T`$f(41)=-21$.`)] },
        indices: [T`Calcule $f(0)$, $f(1)$, $f(2)$, $f(3)$… Quels rangs donnent des nombres négatifs ?`],
        correction: T`$-20<0$, donc $n$ est impair et $-\frac{n+1}{2}=-20$, soit $n=39$.` },
      { pts: 3, enonce: T`Montrer que $f$ est bijective et donner $f^{-1}(z)$ pour $z\in\mathbb{Z}$.`,
        indices: [T`Résous $f(n)=z$ en distinguant deux cas selon le signe de $z$.`, T`Pourquoi un même $z$ ne peut-il pas avoir un antécédent pair et un antécédent impair ?`],
        corrige: [T`Soit $z\in\mathbb{Z}$. On remarque que $f(n)\geqslant0$ si $n$ est pair et $f(n)<0$ si $n$ est impair.`, T`<strong>Si $z\geqslant0$ :</strong> un antécédent est forcément pair, et $\frac{n}{2}=z$ équivaut à $n=2z$, qui est bien un entier naturel pair. <strong>Si $z<0$ :</strong> un antécédent est forcément impair, et $-\frac{n+1}{2}=z$ équivaut à $n=-2z-1$, qui est bien un entier naturel impair, car $-2z\geqslant2$.`, T`Chaque $z$ a un seul antécédent : $f$ est bijective, avec $f^{-1}(z)=2z$ si $z\geqslant0$ et $f^{-1}(z)=-2z-1$ si $z<0$.`] }
    ] },
    { titre: "B. Autant de couples que d'entiers", questions: [
      { pts: 1, enonce: T`Soit $g:\mathbb{N}\times\mathbb{N}\to\mathbb{N}^*$, $(p,q)\mapsto2^p(2q+1)$. Trouver un antécédent de $48$ par $g$.`,
        attendu: { type: "couple", valeur: "4;1", prefixe: "(p\\,;\\,q)=", erreurs: [er("4;3", T`$48=2^4\times3$, mais $3=2q+1$ : que vaut $q$ ?`)] },
        indices: [T`Combien de fois peux-tu diviser $48$ par $2$ ?`], correction: T`$48=2^4\times3=2^4(2\times1+1)$ : $(p,q)=(4,1)$.` },
      { pts: 2, enonce: T`Montrer que $g$ est injective.`,
        indices: [T`Soit $2^p(2q+1)=2^{p'}(2q'+1)$, avec par exemple $p\leqslant p'$. Que se passe-t-il si $p<p'$ ?`],
        corrige: [T`Soit $(p,q)$ et $(p',q')$ tels que $2^p(2q+1)=2^{p'}(2q'+1)$. On peut supposer $p\leqslant p'$, quitte à échanger les rôles. En divisant par $2^p$ : $2q+1=2^{p'-p}(2q'+1)$.`, T`Si $p<p'$, le membre de droite est pair et celui de gauche impair : impossible. Donc $p=p'$, puis $2q+1=2q'+1$ et $q=q'$. $g$ est injective.`] },
      { pts: 3, enonce: T`Montrer, par récurrence forte, que tout entier $n\geqslant1$ a un antécédent par $g$.`,
        indices: [T`Le cas où $n+1$ est impair est immédiat : que valent $p$ et $q$ ?`, T`Si $n+1$ est pair, à quel entier plus petit peux-tu appliquer l'hypothèse ?`],
        corrige: [T`<strong>Initialisation.</strong> $1=2^0(2\times0+1)=g(0,0)$.`, T`<strong>Hérédité.</strong> Soit $n\geqslant1$. Supposons que tous les entiers de $1$ à $n$ aient un antécédent. Si $n+1$ est impair, $n+1=2q+1=g(0,q)$. Si $n+1$ est pair, $n+1=2m$ avec $1\leqslant m\leqslant n$. Par hypothèse, $m=2^p(2q+1)$, donc $n+1=2^{p+1}(2q+1)=g(p+1,q)$.`, T`Par récurrence forte, $g$ est surjective.`] },
      { pts: 1, enonce: T`En déduire une bijection de $\mathbb{N}\times\mathbb{N}$ sur $\mathbb{N}$.`,
        indices: [T`$g$ arrive dans $\mathbb{N}^*$. Comment passer de $\mathbb{N}^*$ à $\mathbb{N}$ ?`],
        corrige: [T`$g$ est injective et surjective, donc bijective. L'application $m\mapsto m-1$ est une bijection de $\mathbb{N}^*$ sur $\mathbb{N}$. La composée $(p,q)\mapsto2^p(2q+1)-1$ est donc une bijection de $\mathbb{N}\times\mathbb{N}$ sur $\mathbb{N}$.`] }
    ] },
    { titre: "C. Un ensemble a toujours plus de parties que d'éléments", questions: [
      { pts: 1, enonce: T`Soit $E=\{1\,;\,2\,;\,3\}$ et $\varphi:E\to\mathcal{P}(E)$ définie par $\varphi(1)=\{1\,;\,2\}$, $\varphi(2)=\varnothing$ et $\varphi(3)=\{1\,;\,3\}$. On pose $D=\{x\in E,\ x\notin\varphi(x)\}$. Donner les éléments de $D$.`,
        attendu: { type: "solutions", valeur: "2", prefixe: "D=", erreurs: [er("1;3", T`Ce sont les $x$ qui sont dans $\varphi(x)$. On cherche les autres.`)] },
        indices: [T`Pour chaque $x$ : est-il dans $\varphi(x)$ ?`], correction: T`$1\in\varphi(1)$ et $3\in\varphi(3)$, mais $2\notin\varnothing=\varphi(2)$. Donc $D=\{2\}$.` },
      { pts: 3, enonce: T`Soit $E$ un ensemble quelconque et $\varphi:E\to\mathcal{P}(E)$ une application quelconque. On pose $D=\{x\in E,\ x\notin\varphi(x)\}$. Montrer que $D$ n'a pas d'antécédent par $\varphi$.`,
        indices: [T`Suppose qu'il existe $d\in E$ tel que $\varphi(d)=D$. L'élément $d$ est-il dans $D$ ?`],
        corrige: [T`Supposons, par l'absurde, qu'il existe $d\in E$ tel que $\varphi(d)=D$.`, T`Si $d\in D$, alors, par définition de $D$, $d\notin\varphi(d)=D$ : contradiction.`, T`Si $d\notin D$, alors $d\notin\varphi(d)$, donc $d$ vérifie la condition qui définit $D$, et $d\in D$ : contradiction.`, T`Les deux cas sont impossibles. Donc $D$ n'a pas d'antécédent par $\varphi$.`] },
      { pts: 1, enonce: T`Existe-t-il une bijection de $\mathbb{N}$ sur $\mathcal{P}(\mathbb{N})$ ?`,
        indices: [T`Que dit la question précédente quand $E=\mathbb{N}$ ?`],
        corrige: [T`Non. Avec $E=\mathbb{N}$, aucune application de $\mathbb{N}$ dans $\mathcal{P}(\mathbb{N})$ n'est surjective, donc aucune n'est bijective. Ces deux ensembles infinis n'ont pas la même taille.`] }
    ] },
    { titre: "D. Un point de moins, la même taille", questions: [
      { pts: 4, enonce: T`Soit $h:[0\,;\,1]\to[0\,;\,1[$ définie par $h(x)=\frac{1}{n+1}$ s'il existe $n\in\mathbb{N}^*$ tel que $x=\frac1n$, et $h(x)=x$ sinon. Montrer que $h$ est bien à valeurs dans $[0\,;\,1[$ et qu'elle est bijective.`,
        indices: [T`Que devient $1$ ? Et $\frac12$ ? Fais un dessin.`, T`Note $A$ l'ensemble des $\frac1n$, $n\in\mathbb{N}^*$. Pour $y\in[0\,;\,1[$, cherche ses antécédents en distinguant $y\in A$ et $y\notin A$.`],
        corrige: [T`Notons $A=\left\{\frac1n,\ n\in\mathbb{N}^*\right\}$. L'écriture $x=\frac1n$ est unique, donc $h$ est bien définie. Si $x\in A$, $h(x)=\frac{1}{n+1}\in[0\,;\,1[$. Si $x\notin A$, alors $x\neq1$ et $h(x)=x\in[0\,;\,1[$.`, T`Remarquons que $h(x)\in A$ si et seulement si $x\in A$. Soit $y\in[0\,;\,1[$.`, T`<strong>Si $y\notin A$ :</strong> un antécédent $x$ n'est pas dans $A$, donc $y=h(x)=x$. L'unique antécédent est $y$, qui est bien dans $[0\,;\,1]$.`, T`<strong>Si $y\in A$ :</strong> $y=\frac1m$, avec $m\geqslant2$, car $y<1$. Un antécédent est de la forme $\frac1n$, et $\frac{1}{n+1}=\frac1m$ équivaut à $n=m-1$, qui est dans $\mathbb{N}^*$. L'unique antécédent est $\frac{1}{m-1}$.`, T`Chaque $y$ a un seul antécédent : $h$ est bijective. Enlever un point à $[0\,;\,1]$ n'a pas changé sa taille.`] }
    ] }
  ]
}];
