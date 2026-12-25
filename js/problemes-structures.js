"use strict";
/* Problème original du chapitre 8 (MPSI et MP2I) : le numéro de la maison, et les inversibles de Z[√2].
   Une question est soit vérifiée (attendu), soit à rédiger (corrige). */
const PROBLEMES_STRUCTURES = [{
  id: "maison", mpsi: true, titre: "Le numéro de la maison", minutes: 110, fiches: ["sous-groupes", "morphismes", "anneaux", "corps"],
  intro: T`Dans une rue, les maisons sont numérotées $1,2,\ldots,n$. J'habite au numéro $m$, et je remarque ceci : la somme des numéros des maisons situées avant la mienne est égale à la somme des numéros de celles situées après. La rue compte entre $50$ et $500$ maisons. Quel est mon numéro ? On pourrait essayer toutes les rues. Un anneau, et le groupe de ses inversibles, donnent toutes les réponses à la fois.`,
  parties: [
    { titre: "A. De la rue à une équation", questions: [
      { pts: 1, enonce: T`Pour une rue de $8$ maisons, quel est le numéro $m$ ?`,
        attendu: { type: "nombre", valeur: "6", forme: "fini", prefixe: "m=", erreurs: [er("4", T`$1+2+3=6$, et $5+6+7+8=26$.`), er("5", T`$1+2+3+4=10$, et $6+7+8=21$.`)] },
        indices: [T`Essaie $m=5$ : quelle somme est la plus grande ?`],
        correction: T`$1+2+3+4+5=15$ et $7+8=15$ : $m=6$.` },
      { pts: 2, enonce: T`Montrer que $m$ convient pour une rue de $n$ maisons si et seulement si $2m^2=n^2+n$, puis que cela équivaut à $(2n+1)^2-2(2m)^2=1$.`,
        indices: [T`Exprime les deux sommes avec la formule $1+2+\cdots+k=\frac{k(k+1)}{2}$.`],
        corrige: [T`La somme avant est $\frac{(m-1)m}{2}$, la somme après est $\frac{n(n+1)}{2}-\frac{m(m+1)}{2}$. Elles sont égales si et seulement si $m^2-m=n^2+n-m^2-m$, soit $2m^2=n^2+n$.`, T`En multipliant par $4$ : $8m^2=4n^2+4n=(2n+1)^2-1$, c'est-à-dire $(2n+1)^2-2(2m)^2=1$. Ces étapes sont des équivalences.`] },
      { pts: 2, enonce: T`Réciproquement, soit $x$ et $y$ dans $\mathbb{N}^*$ tels que $x^2-2y^2=1$. Montrer que $x$ est impair et $y$ pair. Pourquoi chaque solution donne-t-elle une rue ?`,
        indices: [T`Quelle est la parité de $x^2$ ? Remplace ensuite $x$ par $2n+1$.`],
        corrige: [T`$x^2=1+2y^2$ est impair, donc $x$ aussi. Avec $x=2n+1$, $2y^2=4n^2+4n$, soit $y^2=2n(n+1)$. $y^2$ est pair, donc $y$ aussi.`, T`On pose $n=\frac{x-1}{2}$ et $m=\frac y2$. Ce sont des entiers, $m\geqslant1$, et $(2n+1)^2-2(2m)^2=1$ : d'après la question précédente, $m$ convient pour une rue de $n$ maisons.`] }
    ] },
    { titre: T`B. L'anneau $\mathbb{Z}[\sqrt2]$`, questions: [
      { pts: 2, enonce: T`Soit $A=\{a+b\sqrt2,\ (a\,;\,b)\in\mathbb{Z}^2\}$. Montrer que $A$ est un sous-anneau de $\mathbb{R}$, et que chaque élément de $A$ s'écrit d'une seule façon sous la forme $a+b\sqrt2$.`,
        indices: [T`Pour l'unicité, suppose $a+b\sqrt2=a'+b'\sqrt2$ avec $b\neq b'$.`],
        corrige: [T`$1=1+0\sqrt2\in A$. $(a+b\sqrt2)-(c+d\sqrt2)=(a-c)+(b-d)\sqrt2\in A$, et $(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2\in A$. $A$ est un sous-anneau de $\mathbb{R}$.`, T`Si $a+b\sqrt2=a'+b'\sqrt2$ avec $b\neq b'$, alors $\sqrt2=\frac{a-a'}{b'-b}$ serait rationnel : c'est faux. Donc $b=b'$, puis $a=a'$.`] },
      { pts: 2, enonce: T`Pour $z=a+b\sqrt2\in A$, on pose $z'=a-b\sqrt2$ et $N(z)=zz'=a^2-2b^2$. Montrer que $z\mapsto z'$ est un morphisme d'anneaux de $A$ dans $A$. En déduire que $N(zw)=N(z)N(w)$ pour tous $z$ et $w$ de $A$.`,
        indices: [T`Calcule $(zw)'$ et $z'w'$ séparément.`],
        corrige: [T`Soit $z=a+b\sqrt2$ et $w=c+d\sqrt2$. $1'=1$ et $(z+w)'=z'+w'$. $zw=(ac+2bd)+(ad+bc)\sqrt2$, et $z'w'=(ac+2bd)-(ad+bc)\sqrt2=(zw)'$. C'est un morphisme d'anneaux.`, T`$N(zw)=zw(zw)'=zw\,z'w'=(zz')(ww')=N(z)N(w)$.`] },
      { pts: 1, enonce: T`$\omega=3+2\sqrt2$ est inversible dans $A$. Écrire son inverse sous la forme $a+b\sqrt2$, et donner $(a\,;\,b)$.`,
        attendu: { type: "couple", valeur: "3;-2", erreurs: [er("3;2", T`Calcule $(3+2\sqrt2)^2$ : trouves-tu $1$ ?`), er("-3;2", T`Le produit vaut $-1$.`)] },
        indices: [T`Que vaut $N(\omega)$ ?`],
        correction: T`$N(\omega)=9-8=1$, donc $(3+2\sqrt2)(3-2\sqrt2)=1$ : l'inverse est $3-2\sqrt2$.` },
      { pts: 2, enonce: T`Montrer que $z\in A$ est inversible dans $A$ si et seulement si $N(z)=1$ ou $N(z)=-1$.`,
        indices: [T`Si $zw=1$, que vaut $N(z)N(w)$, et dans quel ensemble sont ces nombres ?`],
        corrige: [T`Si $zw=1$ avec $w\in A$, $N(z)N(w)=N(1)=1$. $N(z)$ et $N(w)$ sont des entiers : $N(z)=\pm1$.`, T`Réciproquement, si $N(z)=zz'=\pm1$, alors $z\times(\pm z')=1$ avec $\pm z'\in A$ : $z$ est inversible.`] }
    ] },
    { titre: "C. Un groupe de solutions", questions: [
      { pts: 2, enonce: T`Soit $H=\{z\in A,\ N(z)=1\text{ et }z>0\}$. Montrer que $H$ est un sous-groupe de $(\mathbb{R}_+^*,\times)$.`,
        indices: [T`Quel est l'inverse d'un élément de $H$ ? Est-il strictement positif ?`],
        corrige: [T`$1\in H$. Soit $z$ et $w$ dans $H$. $ww'=N(w)=1$, donc $w^{-1}=w'\in A$, et $w^{-1}>0$. De plus, $N(w')=w'w=1$.`, T`Alors $zw^{-1}=zw'\in A$, $zw^{-1}>0$ et $N(zw')=N(z)N(w')=1$ : $zw^{-1}\in H$.`] },
      { pts: 3, enonce: T`Soit $z=a+b\sqrt2\in H$ avec $z>1$. Montrer que $a\geqslant1$ et $b\geqslant1$, puis que $z\geqslant\omega$. En déduire que $H=\{\omega^k,\ k\in\mathbb{Z}\}$.`,
        indices: [T`$z'=\frac1z$ : que peut-on dire de $z+z'$ et de $z-z'$ ?`, T`Pour la fin, choisis $k\in\mathbb{Z}$ tel que $\omega^k\leqslant z<\omega^{k+1}$.`],
        corrige: [T`$z'=\frac1z$, donc $0<z'<1<z$. $2a=z+z'>0$ et $2b\sqrt2=z-z'>0$ : $a$ et $b$ sont des entiers strictement positifs. $a^2=1+2b^2$ : pour $b=1$, $a^2=3$ est impossible, donc $b\geqslant2$. Alors $a^2\geqslant9$, $a\geqslant3$, et $z\geqslant3+2\sqrt2=\omega$.`, T`$\omega\in H$, qui est un groupe : $\omega^k\in H$ pour tout $k\in\mathbb{Z}$. Réciproquement, soit $z\in H$. Comme $\omega>1$, il existe $k\in\mathbb{Z}$ tel que $\omega^k\leqslant z<\omega^{k+1}$ : c'est $k=\left\lfloor\frac{\ln z}{\ln\omega}\right\rfloor$.`, T`Alors $z\omega^{-k}\in H$ et $1\leqslant z\omega^{-k}<\omega$. D'après la première partie, un élément de $H$ strictement supérieur à $1$ est supérieur ou égal à $\omega$ : donc $z\omega^{-k}=1$, et $z=\omega^k$.`] }
    ] },
    { titre: "D. Toutes les rues", questions: [
      { pts: 1, enonce: T`Pour $k\in\mathbb{N}^*$, on écrit $\omega^k=x_k+y_k\sqrt2$ : ce sont toutes les solutions de $x^2-2y^2=1$ dans $\mathbb{N}^*$. On a $x_{k+1}=\alpha x_k+\beta y_k$ et $y_{k+1}=\gamma x_k+\delta y_k$. Donner $(\alpha\,;\,\beta\,;\,\gamma\,;\,\delta)$.`,
        attendu: { type: "nuplet", valeur: "3;4;2;3", erreurs: [er("3;2;2;3", T`$2\sqrt2\times y_k\sqrt2$ vaut $4y_k$.`)] },
        indices: [T`Développe $(3+2\sqrt2)(x_k+y_k\sqrt2)$.`],
        correction: T`$(3+2\sqrt2)(x_k+y_k\sqrt2)=(3x_k+4y_k)+(2x_k+3y_k)\sqrt2$, et l'écriture est unique.` },
      { pts: 1, enonce: T`La rue compte entre $50$ et $500$ maisons. Quel est mon numéro ?`,
        attendu: { type: "nombre", valeur: "204", forme: "fini", prefixe: "m=", erreurs: [er("408", T`C'est $y$. Quel est le lien entre $y$ et $m$ ?`), er("288", T`C'est le nombre de maisons.`), er("35", T`Combien de maisons a cette rue ?`)] },
        indices: [T`Calcule les premiers couples $(x_k\,;\,y_k)$, puis les $n$ et les $m$ correspondants.`],
        correction: T`$(x\,;\,y)$ vaut $(3\,;\,2)$, $(17\,;\,12)$, $(99\,;\,70)$, $(577\,;\,408)$, puis $(3363\,;\,2378)$. Les rues ont $1$, $8$, $49$, $288$, $1681$ maisons : une seule convient, avec $n=288$ et $m=\frac{408}{2}=204$.` },
      { pts: 1, enonce: T`On note $n_k$ le nombre de maisons de la $k$-ième rue et $m_k$ le numéro correspondant. Quelle est la limite de $\frac{m_k}{n_k}$ ?`,
        attendu: { type: "reel", valeur: T`\frac{\sqrt{2}}{2}`, erreurs: [er("\\sqrt{2}", T`$m_k$ est inférieur à $n_k$.`), er("\\frac{1}{2}", T`Le milieu de la rue ne partage pas la somme en deux.`)] },
        indices: [T`Pars de $2m^2=n^2+n$ et divise par $n^2$.`],
        correction: T`$2\left(\frac{m_k}{n_k}\right)^2=1+\frac{1}{n_k}$ et $n_k\to+\infty$, donc $\frac{m_k}{n_k}\to\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$. Dans une longue rue, la maison cherchée est à environ $71\,\%$ du chemin.` }
    ] }
  ]
}];
