"use strict";
/* Fiches de cours du chapitre 3 : nombres complexes. Format décrit en tête de cours-suites.js. */
const COURS_COMPLEXES = [
/* ================================================================== 3.1 */
{
  id: "forme-algebrique", num: "3.1", titre: "Forme algébrique et conjugué", court: "Forme algébrique", duree: 35,
  accroche: T`Une seule règle nouvelle : $i^2=-1$. Tout le reste, identités remarquables, binôme, sommes géométriques, continue de marcher. Le conjugué, lui, sert à faire apparaître des réels.`,
  avant: [["Calculer avec les nombres complexes", "complexes-algebrique"], ["Identités remarquables", "identites"]],
  vignette: "plan",
  blocs: [
    { type: "def", titre: "Nombres complexes", figure: "plan",
      texte: T`On admet qu'il existe un ensemble $\mathbb{C}$ qui contient $\mathbb{R}$ et un nombre $i$ tel que $i^2=-1$, où l'on calcule avec les mêmes règles que dans $\mathbb{R}$. Tout $z\in\mathbb{C}$ s'écrit d'une seule façon sous <strong>forme algébrique</strong> :`,
      formule: T`z=a+ib,\ \text{ avec }a\in\mathbb{R}\text{ et }b\in\mathbb{R}`,
      suite: T`$a=\mathrm{Re}(z)$ est la partie réelle, $b=\mathrm{Im}(z)$ la partie imaginaire : ce sont deux <strong>réels</strong>. Dans un repère orthonormé direct, $z$ est l'<strong>affixe</strong> du point de coordonnées $(a,b)$. Si $A$ et $B$ ont pour affixes $a$ et $b$, le vecteur $\overrightarrow{AB}$ a pour affixe $b-a$.` },
    { type: "prop", titre: "Ce qui change, ce qui ne change pas", items: [
      T`Deux complexes sont égaux si et seulement s'ils ont la même partie réelle et la même partie imaginaire : une égalité dans $\mathbb{C}$ donne deux égalités dans $\mathbb{R}$.`,
      T`La formule du binôme, la factorisation de $a^n-b^n$ et la somme géométrique restent vraies, avec la même démonstration.`,
      T`En revanche, il n'y a pas d'inégalité dans $\mathbb{C}$ : écrire $z\leqslant w$ n'a de sens que pour deux réels.`
    ] },
    { type: "def", titre: "Conjugué",
      texte: T`Le <strong>conjugué</strong> de $z=a+ib$, avec $a$ et $b$ réels, est :`,
      formule: T`\overline{z}=a-ib`,
      suite: T`Son image est la symétrique de celle de $z$ par rapport à l'axe des réels. On a $\overline{\overline{z}}=z$.` },
    { type: "thm", titre: "Le conjugué respecte les opérations", colle: "le conjugué d'une somme, d'un produit et d'un quotient",
      enonce: T`Pour tous complexes $z$ et $w$ : $\overline{z+w}=\overline{z}+\overline{w}$ et $\overline{zw}=\overline{z}\,\overline{w}$. Si $w\neq0$, $\overline{\left(\frac zw\right)}=\frac{\overline{z}}{\overline{w}}$.`,
      demo: [
        [T`Pour la somme et le produit : comment se ramener aux réels ?`, T`On écrit $z=a+ib$ et $w=c+id$ avec $a,b,c,d$ réels. Pour le produit, $zw=(ac-bd)+i(ad+bc)$ et $\overline{z}\,\overline{w}=(a-ib)(c-id)=(ac-bd)-i(ad+bc)$. La somme est immédiate.`, T`Soit $z=a+ib$ et $w=c+id$, avec $a,b,c,d$ réels. $\overline{z+w}=(a+c)-i(b+d)=\overline{z}+\overline{w}$. De plus $zw=(ac-bd)+i(ad+bc)$ et $\overline{z}\,\overline{w}=(a-ib)(c-id)=(ac-bd)-i(ad+bc)=\overline{zw}$.`],
        [T`Pour le quotient : comment utiliser ce qu'on vient de démontrer ?`, T`Si $q=\frac zw$, alors $z=qw$, donc $\overline{z}=\overline{q}\,\overline{w}$. Comme $\overline{w}\neq0$, on divise.`, T`Soit $q=\frac zw$. Alors $z=qw$, donc $\overline{z}=\overline{q}\,\overline{w}$ d'après la formule du produit. Comme $w\neq0$, $\overline{w}\neq0$ et $\overline{q}=\frac{\overline{z}}{\overline{w}}$.`]
      ] },
    { type: "thm", titre: "Reconnaître un réel, un imaginaire pur", colle: "la caractérisation des réels et des imaginaires purs avec le conjugué",
      enonce: T`$\mathrm{Re}(z)=\frac{z+\overline{z}}{2}$ et $\mathrm{Im}(z)=\frac{z-\overline{z}}{2i}$. Donc $z$ est réel si et seulement si $\overline{z}=z$, et imaginaire pur si et seulement si $\overline{z}=-z$.`,
      demo: [
        [T`Que valent $z+\overline{z}$ et $z-\overline{z}$ ?`, T`Avec $z=a+ib$ : $z+\overline{z}=2a$ et $z-\overline{z}=2ib$. D'où les deux formules.`, T`Soit $z=a+ib$, avec $a$ et $b$ réels. $z+\overline{z}=2a$ et $z-\overline{z}=2ib$, d'où les deux formules.`],
        [T`Que signifie « réel » pour la partie imaginaire ?`, T`$z$ est réel quand $\mathrm{Im}(z)=0$, c'est-à-dire $z=\overline{z}$. $z$ est imaginaire pur quand $\mathrm{Re}(z)=0$, c'est-à-dire $\overline{z}=-z$.`]
      ] },
    { type: "methode", titre: "Mettre un quotient sous forme algébrique",
      texte: T`On multiplie en haut et en bas par le conjugué du dénominateur : le nouveau dénominateur est un réel strictement positif.`,
      exemple: T`Écrire $z=\frac{3+i}{1-2i}$ sous forme algébrique.`,
      etapes: [
        ["Multiplier", T`$z=\frac{(3+i)(1+2i)}{(1-2i)(1+2i)}$.`],
        ["Développer", T`En haut : $3+6i+i+2i^2=1+7i$. En bas : $1^2+2^2=5$.`],
        ["Conclure", T`$z=\frac15+\frac75i$. Donc $\mathrm{Re}(z)=\frac15$ et $\mathrm{Im}(z)=\frac75$.`]
      ] },
    { type: "pieges", items: [
      [T`Mettre $i$ dans la partie imaginaire`, T`$\mathrm{Im}(3+2i)=2$, et non $2i$ : c'est un réel.`],
      ["Oublier de dire « réels »", T`« $z=a+ib$ » tout seul ne veut rien dire. Écris « $z=a+ib$ avec $a$ et $b$ réels », sinon tu ne peux pas identifier les parties.`],
      ["Croire que la partie réelle respecte le produit", T`$\mathrm{Re}(zw)$ n'est pas $\mathrm{Re}(z)\,\mathrm{Re}(w)$. Essaie avec $z=w=i$ : $-1$ d'un côté, $0$ de l'autre.`]
    ] }
  ],
  atoi: T`Résous dans $\mathbb{C}$ l'équation $z^2=\overline{z}$. Place les solutions dans le plan : que forment les trois solutions non nulles ?`
},
/* ================================================================== 3.2 */
{
  id: "module", num: "3.2", titre: "Module et inégalité triangulaire", court: "Module", duree: 40,
  accroche: T`Le module mesure une distance : à l'origine, ou entre deux points. Comme on ne peut pas comparer deux complexes, on compare leurs modules, et l'inégalité triangulaire devient l'outil principal.`,
  avant: [["Module, argument, forme exponentielle", "complexes-module"], ["Équation d'un cercle", "cercles"]],
  vignette: "module",
  blocs: [
    { type: "def", titre: "Module", figure: "somme",
      texte: T`Soit $z=a+ib$, avec $a$ et $b$ réels, l'affixe d'un point $M$. Son <strong>module</strong> est la distance $OM$ :`,
      formule: T`|z|=\sqrt{a^2+b^2}`,
      suite: T`Pour un réel, c'est la valeur absolue. Si $A$ et $B$ ont pour affixes $a$ et $b$, alors $AB=|b-a|$. On a toujours $|\mathrm{Re}(z)|\leqslant|z|$ et $|\mathrm{Im}(z)|\leqslant|z|$.` },
    { type: "thm", titre: "Module et produit", colle: T`la formule $|z|^2=z\overline{z}$ et le module d'un produit`,
      enonce: T`Pour tous complexes $z$ et $w$ : $|z|^2=z\overline{z}$, $|\overline{z}|=|z|$ et $|zw|=|z|\,|w|$. Si $w\neq0$, $\left|\frac zw\right|=\frac{|z|}{|w|}$.`,
      demo: [
        [T`Que vaut $(a+ib)(a-ib)$ ?`, T`$a^2-(ib)^2=a^2+b^2=|z|^2$. En remplaçant $b$ par $-b$, on voit aussi que $|\overline{z}|=|z|$.`, T`Si $z=a+ib$ avec $a$ et $b$ réels, $z\overline{z}=a^2-(ib)^2=a^2+b^2=|z|^2$. De plus $|\overline{z}|=\sqrt{a^2+(-b)^2}=|z|$.`],
        [T`Comment éviter de développer pour le produit ?`, T`$|zw|^2=zw\,\overline{zw}=z\overline{z}\,w\overline{w}=|z|^2|w|^2$. Les modules sont positifs : on prend la racine carrée.`, T`$|zw|^2=zw\,\overline{zw}=z\overline{z}\,w\overline{w}=(|z|\,|w|)^2$. Les deux nombres $|zw|$ et $|z|\,|w|$ sont positifs et ont le même carré : ils sont égaux.`],
        [T`Et le quotient ?`, T`Si $q=\frac zw$, alors $z=qw$, donc $|z|=|q|\,|w|$. On divise par $|w|\neq0$.`]
      ] },
    { type: "thm", titre: "Inégalité triangulaire", colle: T`l'inégalité triangulaire dans $\mathbb{C}$ et son cas d'égalité`,
      enonce: T`Pour tous complexes $z$ et $w$, $|z+w|\leqslant|z|+|w|$. Il y a égalité si et seulement si $z=0$ ou s'il existe un réel $\lambda\geqslant0$ tel que $w=\lambda z$.`,
      demo: [
        [T`On élève au carré. Que vaut $|z+w|^2$ ?`, T`$(z+w)(\overline{z}+\overline{w})=|z|^2+z\overline{w}+\overline{z}w+|w|^2=|z|^2+2\,\mathrm{Re}(z\overline{w})+|w|^2$.`, T`$|z+w|^2=(z+w)(\overline{z}+\overline{w})=|z|^2+z\overline{w}+\overline{z\overline{w}}+|w|^2=|z|^2+2\,\mathrm{Re}(z\overline{w})+|w|^2$.`],
        [T`Comment majorer le terme du milieu ?`, T`$\mathrm{Re}(z\overline{w})\leqslant|z\overline{w}|=|z|\,|w|$. Donc $|z+w|^2\leqslant(|z|+|w|)^2$.`, T`Or $\mathrm{Re}(z\overline{w})\leqslant|z\overline{w}|=|z|\,|w|$, donc $|z+w|^2\leqslant(|z|+|w|)^2$. Ces nombres étant positifs, $|z+w|\leqslant|z|+|w|$.`],
        [T`Quand y a-t-il égalité ?`, T`Exactement quand $\mathrm{Re}(z\overline{w})=|z\overline{w}|$, c'est-à-dire quand $z\overline{w}$ est un réel positif. Son conjugué $\overline{z}w$ l'est alors aussi. Si $z\neq0$, $w=\frac{\overline{z}w}{|z|^2}z=\lambda z$ avec $\lambda\geqslant0$. La réciproque est immédiate.`, T`Il y a égalité si et seulement si $\mathrm{Re}(z\overline{w})=|z\overline{w}|$, c'est-à-dire si $z\overline{w}$ est un réel positif, ou encore $\overline{z}w$. Si $z\neq0$, $w=\frac{\overline{z}w}{|z|^2}z=\lambda z$ avec $\lambda\geqslant0$. Réciproquement, si $z=0$ ou $w=\lambda z$ avec $\lambda\geqslant0$, les deux membres sont égaux.`]
      ] },
    { type: "prop", titre: "Deux conséquences, deux lectures", items: [
      T`$\big||z|-|w|\big|\leqslant|z-w|$, et $\left|\sum_{k=1}^{n}z_k\right|\leqslant\sum_{k=1}^{n}|z_k|$, par récurrence.`,
      T`$|z-a|=r$ est l'équation du cercle de centre $A$, d'affixe $a$, et de rayon $r$. Avec $\leqslant$, c'est le disque.`,
      T`$|z-a|=|z-b|$ est l'équation de la médiatrice de $[AB]$, si $a\neq b$.`
    ] },
    { type: "methode", titre: "Trouver un ensemble de points",
      texte: T`On lit d'abord les modules comme des distances. Si cela ne suffit pas, on élève au carré avec $|z|^2=z\overline{z}$ ou avec $z=x+iy$.`,
      exemple: T`Trouver les points d'affixe $z$ tels que $|z-2|=2|z+1|$.`,
      etapes: [
        ["Élever au carré", T`Les deux membres sont positifs : l'équation équivaut à $|z-2|^2=4|z+1|^2$.`],
        ["Passer aux réels", T`Avec $z=x+iy$ : $(x-2)^2+y^2=4(x+1)^2+4y^2$, soit $x^2+4x+y^2=0$.`],
        ["Reconnaître", T`$(x+2)^2+y^2=4$ : c'est le cercle de centre d'affixe $-2$ et de rayon $2$.`],
        ["Contrôler", T`$z=0$ convient : $2$ d'un côté, $2\times1$ de l'autre.`]
      ] },
    { type: "pieges", items: [
      [T`Confondre $|z|^2$ et $z^2$`, T`$|i|^2=1$ et $i^2=-1$. L'égalité n'a lieu que pour les réels.`],
      ["Additionner les modules", T`$|z+w|$ n'est pas $|z|+|w|$ : c'est vrai seulement quand les deux vecteurs ont le même sens.`],
      ["Encadrer un complexe", T`De $|z|\leqslant2$, on ne déduit pas $-2\leqslant z\leqslant2$. On déduit des encadrements de $\mathrm{Re}(z)$ et de $\mathrm{Im}(z)$.`]
    ] }
  ],
  atoi: T`Soit $z$ un complexe de module $1$. Montre que $|1+z|\geqslant1$ ou $|1+z^2|\geqslant1$. Commence par calculer $(1+z)^2-(1+z^2)$.`
},
/* ================================================================== 3.3 */
{
  id: "module-un", num: "3.3", titre: "Nombres de module 1, formules d'Euler et de Moivre", titreSimple: "Nombres de module 1", court: "Euler et Moivre", duree: 45,
  accroche: T`Avec $e^{it}$, les formules de trigonométrie deviennent des règles sur les puissances. Linéariser, développer $\cos(nt)$, additionner des cosinus : trois calculs qui reviendront toute l'année.`,
  avant: [["Module, argument, forme exponentielle", "complexes-module"], ["Fonctions sinus et cosinus", "trigo-fonctions"]],
  vignette: "moivre",
  blocs: [
    { type: "def", titre: T`L'ensemble $\mathbb{U}$ et la notation $e^{it}$`, figure: "moivre",
      texte: T`$\mathbb{U}$ est l'ensemble des complexes de module $1$ : leurs images forment le cercle trigonométrique. Pour $t\in\mathbb{R}$, on pose :`,
      formule: T`e^{it}=\cos t+i\sin t`,
      suite: T`Les éléments de $\mathbb{U}$ sont exactement les $e^{it}$. On a $e^{ia}=e^{ib}$ si et seulement si $a\equiv b\ [2\pi]$, et $\overline{e^{it}}=e^{-it}=\frac{1}{e^{it}}$.` },
    { type: "thm", titre: "Exponentielle d'une somme", colle: T`la formule $e^{i(a+b)}=e^{ia}e^{ib}$ et la formule de Moivre`,
      enonce: T`Pour tous réels $a$ et $b$, $e^{i(a+b)}=e^{ia}e^{ib}$. Pour tout $n\in\mathbb{Z}$, $(\cos t+i\sin t)^n=\cos(nt)+i\sin(nt)$ (formule de Moivre).`,
      demo: [
        [T`Que donne le développement de $e^{ia}e^{ib}$ ?`, T`$(\cos a+i\sin a)(\cos b+i\sin b)=(\cos a\cos b-\sin a\sin b)+i(\sin a\cos b+\cos a\sin b)$ : on reconnaît $\cos(a+b)+i\sin(a+b)$.`, T`$e^{ia}e^{ib}=(\cos a\cos b-\sin a\sin b)+i(\sin a\cos b+\cos a\sin b)=\cos(a+b)+i\sin(a+b)=e^{i(a+b)}$, d'après les formules d'addition.`],
        [T`Comment en déduire la formule de Moivre ?`, T`Par récurrence, $(e^{it})^n=e^{int}$ pour $n\in\mathbb{N}$. Pour $n<0$, on passe à l'inverse : $(e^{it})^n=\frac{1}{e^{-int}}=e^{int}$.`, T`Par récurrence sur $n\in\mathbb{N}$, $(e^{it})^n=e^{int}$ : c'est vrai pour $n=0$, et $(e^{it})^{n+1}=e^{int}e^{it}=e^{i(n+1)t}$. Pour $n<0$, $(e^{it})^n=\frac{1}{(e^{it})^{-n}}=\frac{1}{e^{-int}}=e^{int}$.`]
      ] },
    { type: "prop", titre: "Deux outils", items: [
      T`<strong>Formules d'Euler.</strong> $\cos t=\frac{e^{it}+e^{-it}}{2}$ et $\sin t=\frac{e^{it}-e^{-it}}{2i}$.`,
      T`<strong>Angle moitié.</strong> On met $e^{i\frac{t}{2}}$ en facteur : $1+e^{it}=2\cos\left(\frac t2\right)e^{i\frac t2}$ et $1-e^{it}=-2i\sin\left(\frac t2\right)e^{i\frac t2}$.`,
      T`Plus généralement, $e^{ia}+e^{ib}=2\cos\left(\frac{a-b}{2}\right)e^{i\frac{a+b}{2}}$.`
    ] },
    { type: "thm", titre: "Somme de cosinus, somme de sinus", colle: T`le calcul de $\sum_{k=0}^{n}\cos(kt)$ et de $\sum_{k=0}^{n}\sin(kt)$`,
      enonce: T`Si $t\not\equiv0\ [2\pi]$, alors pour tout $n\in\mathbb{N}$ :`,
      liste: [T`$\sum_{k=0}^{n}\cos(kt)=\frac{\sin\left(\frac{(n+1)t}{2}\right)}{\sin\left(\frac t2\right)}\cos\left(\frac{nt}{2}\right)$ ;`, T`$\sum_{k=0}^{n}\sin(kt)=\frac{\sin\left(\frac{(n+1)t}{2}\right)}{\sin\left(\frac t2\right)}\sin\left(\frac{nt}{2}\right)$.`],
      demo: [
        [T`Quelle somme unique contient les deux ?`, T`$E=\sum_{k=0}^{n}e^{ikt}$ : sa partie réelle est la somme des cosinus, sa partie imaginaire celle des sinus. C'est une somme géométrique de raison $e^{it}$.`, T`Posons $E=\sum_{k=0}^{n}e^{ikt}$. Les deux sommes cherchées sont $\mathrm{Re}(E)$ et $\mathrm{Im}(E)$. Or $E$ est une somme géométrique de raison $e^{it}$.`],
        [T`Peut-on appliquer la formule ?`, T`Oui, car $t\not\equiv0\ [2\pi]$ donne $e^{it}\neq1$ : $E=\frac{1-e^{i(n+1)t}}{1-e^{it}}$.`, T`Comme $t\not\equiv0\ [2\pi]$, $e^{it}\neq1$ et $E=\frac{1-e^{i(n+1)t}}{1-e^{it}}$.`],
        [T`Comment séparer partie réelle et partie imaginaire ?`, T`Avec l'angle moitié, en haut et en bas : $E=\frac{-2i\sin\left(\frac{(n+1)t}{2}\right)e^{i\frac{(n+1)t}{2}}}{-2i\sin\left(\frac t2\right)e^{i\frac t2}}=\frac{\sin\left(\frac{(n+1)t}{2}\right)}{\sin\left(\frac t2\right)}e^{i\frac{nt}{2}}$. On lit les deux parties.`]
      ] },
    { type: "methode", titre: "Linéariser",
      texte: T`On remplace cosinus et sinus par les formules d'Euler, on développe avec le binôme, puis on regroupe les exponentielles conjuguées.`,
      exemple: T`Linéariser $\cos^3t$.`,
      etapes: [
        ["Euler", T`$\cos^3t=\frac18\left(e^{it}+e^{-it}\right)^3$.`],
        ["Développer", T`$\frac18\left(e^{3it}+3e^{it}+3e^{-it}+e^{-3it}\right)$.`],
        ["Regrouper", T`$\frac18\left(2\cos(3t)+6\cos t\right)=\frac{\cos(3t)+3\cos t}{4}$.`],
        ["Contrôler", T`Pour $t=0$ : $1$ d'un côté, $\frac{1+3}{4}=1$ de l'autre.`]
      ] },
    { type: "methode", titre: T`Développer $\cos(nt)$`,
      texte: T`C'est le chemin inverse : on développe $(\cos t+i\sin t)^n$ et on prend la partie réelle.`,
      exemple: T`Exprimer $\cos(3t)$ avec $c=\cos t$ et $s=\sin t$.`,
      etapes: [
        ["Moivre", T`$\cos(3t)+i\sin(3t)=(c+is)^3=c^3+3ic^2s-3cs^2-is^3$.`],
        ["Partie réelle", T`$\cos(3t)=c^3-3cs^2=c^3-3c(1-c^2)=4c^3-3c$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier le $i$ du sinus`, T`$\sin t=\frac{e^{it}-e^{-it}}{2i}$. Pour linéariser $\sin^3t$, le dénominateur est $(2i)^3=-8i$.`],
      ["Diviser sans vérifier", T`La formule de la somme géométrique demande $e^{it}\neq1$. Si $t\equiv0\ [2\pi]$, la somme des cosinus vaut $n+1$.`],
      ["Croire qu'on a une forme avec un module", T`Dans $1+e^{it}=2\cos\left(\frac t2\right)e^{i\frac t2}$, le facteur $2\cos\left(\frac t2\right)$ peut être négatif : ce n'est pas toujours le module.`]
    ] }
  ],
  atoi: T`Linéarise $\cos^2t\,\sin^2t$ de deux façons : avec les formules d'Euler, puis avec la formule de $\sin(2t)$. Déduis-en une primitive de cette fonction sur $\mathbb{R}$.`
},
/* ================================================================== 3.4 */
{
  id: "forme-trigo", num: "3.4", titre: "Arguments et forme trigonométrique", court: "Forme trigonométrique", duree: 40,
  accroche: T`La forme algébrique est faite pour additionner, la forme trigonométrique pour multiplier. Savoir passer de l'une à l'autre, c'est choisir le calcul le plus court.`,
  avant: [["Module, argument, forme exponentielle", "complexes-module"], ["Trigonométrie", "trigonometrie"]],
  vignette: "produit",
  blocs: [
    { type: "def", titre: "Argument, forme trigonométrique", figure: "produit",
      texte: T`Soit $z\neq0$. Le nombre $\frac{z}{|z|}$ est de module $1$ : il existe un réel $\theta$ tel que`,
      formule: T`z=|z|e^{i\theta}`,
      suite: T`$\theta$ est <strong>un argument</strong> de $z$, défini modulo $2\pi$. On note $\arg(z)\equiv\theta\ [2\pi]$. Le nombre $0$ n'a pas d'argument.` },
    { type: "thm", titre: "Multiplier, c'est additionner les arguments", colle: "l'argument d'un produit, d'un quotient et d'une puissance",
      enonce: T`Si $z$ et $w$ sont non nuls : $\arg(zw)\equiv\arg z+\arg w$, $\arg\frac zw\equiv\arg z-\arg w$ et $\arg(z^n)\equiv n\arg z$, modulo $2\pi$.`,
      demo: [
        [T`Que donne le produit de deux formes trigonométriques ?`, T`$|z|e^{i\alpha}\times|w|e^{i\beta}=|z|\,|w|\,e^{i(\alpha+\beta)}$. Le facteur $|z|\,|w|$ est strictement positif : $\alpha+\beta$ est un argument de $zw$.`, T`Soit $z=|z|e^{i\alpha}$ et $w=|w|e^{i\beta}$. Alors $zw=|zw|e^{i(\alpha+\beta)}$, avec $|zw|>0$ : $\alpha+\beta$ est un argument de $zw$.`],
        [T`Pour le quotient et la puissance ?`, T`Même calcul : $\frac zw=\left|\frac zw\right|e^{i(\alpha-\beta)}$ et $z^n=|z|^ne^{in\alpha}$.`, T`De même, $\frac zw=\left|\frac zw\right|e^{i(\alpha-\beta)}$, et $z^n=|z|^ne^{in\alpha}$ d'après la formule de Moivre.`]
      ] },
    { type: "prop", titre: "Égalité de deux formes trigonométriques", items: [
      T`Si $r>0$ et $r'>0$, $re^{i\theta}=r'e^{i\theta'}$ équivaut à $r=r'$ et $\theta\equiv\theta'\ [2\pi]$ : on compare les modules, puis les arguments.`,
      T`$z$ non nul est réel si et seulement si $\arg z\equiv0\ [\pi]$, et imaginaire pur si et seulement si $\arg z\equiv\frac\pi2\ [\pi]$.`
    ] },
    { type: "thm", titre: T`Transformer $a\cos t+b\sin t$`, colle: T`la transformation de $a\cos t+b\sin t$ en $A\cos(t-\varphi)$`,
      enonce: T`Soit $a$ et $b$ deux réels non tous deux nuls, et $a+ib=Ae^{i\varphi}$ avec $A=\sqrt{a^2+b^2}$. Pour tout réel $t$, $a\cos t+b\sin t=A\cos(t-\varphi)$.`,
      demo: [
        [T`De quel nombre complexe $a\cos t+b\sin t$ est-il la partie réelle ?`, T`De $(a-ib)e^{it}=(a-ib)(\cos t+i\sin t)$.`, T`$a\cos t+b\sin t=\mathrm{Re}\left((a-ib)(\cos t+i\sin t)\right)=\mathrm{Re}\left((a-ib)e^{it}\right)$.`],
        [T`Que devient ce nombre avec la forme trigonométrique ?`, T`$a-ib=\overline{Ae^{i\varphi}}=Ae^{-i\varphi}$. Le nombre vaut $Ae^{i(t-\varphi)}$, et sa partie réelle est $A\cos(t-\varphi)$.`]
      ] },
    { type: "methode", titre: "Deux formes pour une valeur exacte",
      texte: T`On écrit le même nombre sous les deux formes, puis on compare les parties réelles et imaginaires.`,
      exemple: T`Avec $z=\frac{1+i\sqrt3}{1-i}$, trouver $\cos\frac{7\pi}{12}$.`,
      etapes: [
        ["Forme trigonométrique", T`$1+i\sqrt3=2e^{i\frac\pi3}$ et $1-i=\sqrt2e^{-i\frac\pi4}$. Donc $z=\sqrt2e^{i\frac{7\pi}{12}}$.`],
        ["Forme algébrique", T`$z=\frac{(1+i\sqrt3)(1+i)}{2}=\frac{1-\sqrt3}{2}+i\frac{1+\sqrt3}{2}$.`],
        ["Comparer", T`$\sqrt2\cos\frac{7\pi}{12}=\frac{1-\sqrt3}{2}$, donc $\cos\frac{7\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$.`]
      ] },
    { type: "pieges", items: [
      ["Un module négatif", T`$-2e^{i\frac\pi3}$ n'est pas une forme trigonométrique. On écrit $-1=e^{i\pi}$ : c'est $2e^{i\frac{4\pi}{3}}$.`],
      ["L'argument d'une somme", T`Aucune formule pour $\arg(z+w)$ : on revient à la forme algébrique, ou à l'angle moitié si les modules sont égaux.`],
      ["Se fier à la tangente", T`$\tan\theta=\frac ba$ ne suffit pas : $1+i$ et $-1-i$ donnent la même tangente. Regarde les signes de $a$ et de $b$.`]
    ] }
  ],
  atoi: T`Pour quels entiers naturels $n$ le nombre $(1+i)^n$ est-il réel ? Pour quels $n$ est-il réel et strictement positif ? Même question pour $(\sqrt3+i)^n$.`
},
/* ================================================================== 3.5 */
{
  id: "second-degre", num: "3.5", titre: "Racines carrées et second degré", court: "Second degré", duree: 40,
  accroche: T`Dans $\mathbb{C}$, toute équation du second degré a des solutions, même avec des coefficients complexes. Il faut seulement savoir trouver un nombre dont le carré est le discriminant.`,
  avant: [[T`Équations du second degré dans $\mathbb{C}$`, "complexes-equations"], ["Discriminant et racines", "discriminant"]],
  vignette: "carre",
  blocs: [
    { type: "def", titre: "Racine carrée d'un complexe", figure: "carree",
      texte: T`Une <strong>racine carrée</strong> de $w\in\mathbb{C}$ est un complexe $\delta$ tel que $\delta^2=w$.`,
      suite: T`La notation avec un radical reste réservée aux réels positifs. Pour un complexe, on dit « soit $\delta$ une racine carrée de $w$ » : il y en a deux, et aucune n'est plus naturelle que l'autre.` },
    { type: "thm", titre: "Deux racines carrées opposées", colle: "l'existence de deux racines carrées opposées pour un complexe non nul",
      enonce: T`Tout complexe non nul a exactement deux racines carrées, et elles sont opposées.`,
      demo: [
        [T`Comment trouver une racine carrée de $w$ ?`, T`Avec la forme trigonométrique : si $w=re^{i\theta}$, alors $\delta=\sqrt re^{i\frac\theta2}$ convient.`, T`Soit $w=re^{i\theta}$ avec $r>0$. Le nombre $\delta=\sqrt re^{i\frac\theta2}$ vérifie $\delta^2=w$.`],
        [T`Comment montrer qu'il n'y en a pas d'autre que son opposé ?`, T`Si $z^2=w$, alors $z^2-\delta^2=(z-\delta)(z+\delta)=0$, donc $z=\delta$ ou $z=-\delta$. Et $\delta\neq-\delta$ car $\delta\neq0$.`]
      ] },
    { type: "methode", titre: "Calculer une racine carrée sous forme algébrique",
      texte: T`On cherche $\delta=x+iy$ avec $x$ et $y$ réels. L'égalité des modules donne une troisième équation, qui rend le système facile.`,
      exemple: T`Trouver les racines carrées de $5-12i$.`,
      etapes: [
        ["Écrire trois équations", T`$x^2-y^2=5$, $2xy=-12$, et $x^2+y^2=|5-12i|=13$.`],
        ["Résoudre", T`En ajoutant la première et la troisième : $x^2=9$. En les soustrayant : $y^2=4$.`],
        ["Choisir les signes", T`$xy=-6<0$ : $x$ et $y$ sont de signes contraires. Les racines carrées sont $3-2i$ et $-3+2i$.`]
      ] },
    { type: "thm", titre: "Équation du second degré", colle: T`la résolution de $az^2+bz+c=0$ dans $\mathbb{C}$`,
      enonce: T`Soit $a,b,c$ des complexes avec $a\neq0$, $\Delta=b^2-4ac$ et $\delta$ une racine carrée de $\Delta$. Les solutions de $az^2+bz+c=0$ sont $\frac{-b+\delta}{2a}$ et $\frac{-b-\delta}{2a}$, confondues si $\Delta=0$.`,
      demo: [
        [T`Quelle forme fait apparaître un seul carré ?`, T`La forme canonique : $az^2+bz+c=a\left(\left(z+\frac{b}{2a}\right)^2-\frac{\Delta}{4a^2}\right)$.`, T`Comme $a\neq0$, $az^2+bz+c=a\left(\left(z+\frac{b}{2a}\right)^2-\frac{\Delta}{4a^2}\right)$.`],
        [T`Comment factoriser ?`, T`$\Delta=\delta^2$ : on a une différence de deux carrés, $a\left(z+\frac{b-\delta}{2a}\right)\left(z+\frac{b+\delta}{2a}\right)$. Un produit est nul si et seulement si l'un des facteurs l'est.`, T`Avec $\Delta=\delta^2$, c'est $a\left(z+\frac{b-\delta}{2a}\right)\left(z+\frac{b+\delta}{2a}\right)$. Ce produit est nul si et seulement si $z=\frac{-b+\delta}{2a}$ ou $z=\frac{-b-\delta}{2a}$.`]
      ] },
    { type: "thm", titre: "Somme et produit des racines", colle: "la somme et le produit des racines d'un trinôme",
      enonce: T`Les solutions $z_1$ et $z_2$, éventuellement confondues, vérifient $z_1+z_2=-\frac ba$ et $z_1z_2=\frac ca$. Réciproquement, si $u+v=S$ et $uv=P$, alors $u$ et $v$ sont les solutions de $z^2-Sz+P=0$.`,
      demo: [
        [T`Quelle identité relie les coefficients et les racines ?`, T`$az^2+bz+c=a(z-z_1)(z-z_2)=az^2-a(z_1+z_2)z+az_1z_2$ pour tout $z$. Avec $z=0$ puis $z=1$, on identifie.`, T`Pour tout $z$, $az^2+bz+c=a(z-z_1)(z-z_2)=az^2-a(z_1+z_2)z+az_1z_2$. En prenant $z=0$, puis $z=1$, on obtient $c=az_1z_2$ et $b=-a(z_1+z_2)$.`],
        [T`Et la réciproque ?`, T`$(z-u)(z-v)=z^2-(u+v)z+uv=z^2-Sz+P$ : ses racines sont $u$ et $v$.`]
      ] },
    { type: "prop", titre: "Pour les degrés supérieurs", items: [
      T`Si $P$ est un polynôme et si $P(a)=0$, on peut écrire $P(z)=(z-a)Q(z)$, où $Q$ est un polynôme de degré inférieur d'une unité.`,
      T`Si les coefficients de $P$ sont <strong>réels</strong> et si $P(a)=0$, alors $P(\overline{a})=\overline{P(a)}=0$ : les racines non réelles vont par deux.`
    ] },
    { type: "methode", titre: "Résoudre avec des coefficients complexes",
      texte: T`On calcule $\Delta$, on cherche une racine carrée, on conclut, puis on contrôle avec la somme.`,
      exemple: T`Résoudre $z^2-(3+3i)z+5i=0$.`,
      etapes: [
        ["Discriminant", T`$\Delta=(3+3i)^2-20i=18i-20i=-2i$.`],
        ["Racine carrée", T`$(1-i)^2=-2i$ : on prend $\delta=1-i$.`],
        ["Solutions", T`$\frac{3+3i+1-i}{2}=2+i$ et $\frac{3+3i-1+i}{2}=1+2i$.`],
        ["Contrôler", T`Somme : $3+3i$. Produit : $(2+i)(1+2i)=5i$.`]
      ] },
    { type: "pieges", items: [
      [T`Écrire $\sqrt\Delta$`, T`Interdit si $\Delta$ n'est pas un réel positif. Même $\sqrt{-3}$ ne s'écrit pas : une racine carrée de $-3$ est $i\sqrt3$.`],
      ["Conjuguer par habitude", T`Les solutions ne sont conjuguées que si les coefficients sont réels. Regarde $2+i$ et $1+2i$ dans l'exemple.`],
      ["Oublier l'équation des modules", T`Avec $x^2-y^2$ et $2xy$ seulement, on tombe sur une équation de degré $4$. La troisième équation l'évite.`]
    ] }
  ],
  atoi: T`Résous dans $\mathbb{C}$ l'équation $z^4=-7+24i$. Que forment les images des quatre solutions ?`
},
/* ================================================================== 3.6 */
{
  id: "racines-unite", num: "3.6", titre: "Racines n-ièmes", court: "Racines n-ièmes", duree: 40,
  accroche: T`L'équation $z^n=1$ a une solution évidente, et $n-1$ autres qu'on ne voit pas dans $\mathbb{R}$. Ensemble, elles forment un polygone régulier, et leur somme est nulle.`,
  avant: [["Module, argument, forme exponentielle", "complexes-module"], ["Suites géométriques", "suites-geo"]],
  vignette: "polygone",
  blocs: [
    { type: "def", titre: T`Racines $n$-ièmes de l'unité`, figure: "polygone",
      texte: T`Soit $n\in\mathbb{N}^*$. Les <strong>racines $n$-ièmes de l'unité</strong> sont les solutions de $z^n=1$. Leur ensemble est noté :`,
      formule: T`\mathbb{U}_n=\{z\in\mathbb{C},\ z^n=1\}` },
    { type: "thm", titre: T`Description de $\mathbb{U}_n$`, colle: T`la description de l'ensemble $\mathbb{U}_n$ des racines $n$-ièmes de l'unité`,
      enonce: T`$\mathbb{U}_n$ a exactement $n$ éléments : les nombres $e^{\frac{2ik\pi}{n}}$, pour $k$ entier de $0$ à $n-1$. Avec $\omega=e^{\frac{2i\pi}{n}}$, ce sont $1,\omega,\omega^2,\ldots,\omega^{n-1}$.`,
      demo: [
        [T`Quel est le module d'une solution ?`, T`$|z|^n=1$ avec $|z|\geqslant0$, donc $|z|=1$ : on peut écrire $z=e^{i\theta}$.`, T`Soit $z$ tel que $z^n=1$. Alors $|z|^n=1$ et $|z|\geqslant0$, donc $|z|=1$ : il existe $\theta\in\mathbb{R}$ tel que $z=e^{i\theta}$.`],
        [T`Quelle équation vérifie $\theta$ ?`, T`$e^{in\theta}=1$ équivaut à $n\theta\equiv0\ [2\pi]$, c'est-à-dire $\theta=\frac{2k\pi}{n}$ avec $k\in\mathbb{Z}$.`, T`$e^{in\theta}=1$ équivaut à $n\theta\equiv0\ [2\pi]$, donc à $\theta=\frac{2k\pi}{n}$ avec $k\in\mathbb{Z}$.`],
        [T`Pourquoi seulement $n$ valeurs de $k$ ?`, T`Ajouter $n$ à $k$ ajoute $2\pi$ à l'angle : on retrouve le même nombre. On peut donc prendre $0\leqslant k\leqslant n-1$. Ces $n$ angles sont dans $[0\,;\,2\pi[$ et différents : les $n$ nombres aussi.`]
      ] },
    { type: "thm", titre: "Somme des racines", colle: T`la somme des racines $n$-ièmes de l'unité`,
      enonce: T`Si $n\geqslant2$, la somme des racines $n$-ièmes de l'unité est nulle : $\sum_{k=0}^{n-1}\omega^k=0$.`,
      demo: [
        [T`Quelle somme reconnais-tu ?`, T`Une somme géométrique de raison $\omega=e^{\frac{2i\pi}{n}}$. Comme $n\geqslant2$, $\omega\neq1$ : elle vaut $\frac{1-\omega^n}{1-\omega}=0$, car $\omega^n=1$.`]
      ] },
    { type: "thm", titre: T`Équation $z^n=w$`, colle: T`la résolution de $z^n=w$ avec $w\neq0$`,
      enonce: T`Soit $w=re^{i\theta}$ avec $r>0$. L'équation $z^n=w$ a exactement $n$ solutions : les nombres $r^{\frac1n}e^{i\frac{\theta+2k\pi}{n}}$, pour $k$ de $0$ à $n-1$.`,
      demo: [
        [T`Comment se ramener à $\mathbb{U}_n$ ?`, T`$z_0=r^{\frac1n}e^{i\frac\theta n}$ est une solution. Et $z^n=w$ équivaut à $\left(\frac{z}{z_0}\right)^n=1$.`, T`Posons $z_0=r^{\frac1n}e^{i\frac\theta n}$ : $z_0^n=w$ et $z_0\neq0$. Donc $z^n=w$ équivaut à $\left(\frac{z}{z_0}\right)^n=1$, c'est-à-dire à $\frac{z}{z_0}\in\mathbb{U}_n$.`],
        [T`Que valent les solutions ?`, T`Les $z_0e^{\frac{2ik\pi}{n}}$, pour $k$ de $0$ à $n-1$ : on les obtient en faisant tourner $z_0$ d'un $n$-ième de tour à chaque fois.`]
      ] },
    { type: "prop", titre: T`Le nombre $j$`, items: [
      T`On pose $j=e^{\frac{2i\pi}{3}}=-\frac12+i\frac{\sqrt3}{2}$. Alors $j^3=1$, $1+j+j^2=0$ et $\overline{j}=j^2$.`,
      T`$\mathbb{U}_2=\{-1\,;\,1\}$, $\mathbb{U}_3=\{1\,;\,j\,;\,j^2\}$ et $\mathbb{U}_4=\{1\,;\,i\,;\,-1\,;\,-i\}$.`
    ] },
    { type: "methode", titre: T`Résoudre $z^n=w$`,
      texte: T`On met $w$ sous forme trigonométrique, on trouve une solution, puis on tourne.`,
      exemple: T`Résoudre $z^3=8i$.`,
      etapes: [
        ["Forme trigonométrique", T`$8i=8e^{i\frac\pi2}$.`],
        ["Une solution", T`$z_0=2e^{i\frac\pi6}=\sqrt3+i$.`],
        ["Tourner", T`On ajoute $\frac{2\pi}{3}$ à l'argument : $2e^{i\frac{5\pi}{6}}=-\sqrt3+i$, puis $2e^{i\frac{3\pi}{2}}=-2i$.`],
        ["Contrôler", T`La somme des trois solutions est nulle.`]
      ] },
    { type: "pieges", items: [
      ["N'écrire qu'une solution", T`$z^n=1$ n'entraîne pas $z=1$, et $z^n=w^n$ n'entraîne pas $z=w$ : on a seulement $z=w\omega^k$.`],
      ["Oublier le module", T`Les solutions de $z^3=8i$ ont pour module $2$, pas $8$.`],
      ["Compter une solution de trop", T`$k$ va de $0$ à $n-1$. Pour $k=n$, on retombe sur la première.`]
    ] }
  ],
  atoi: T`Soit $n\geqslant2$ et $\omega=e^{\frac{2i\pi}{n}}$. Calcule $S=1+2\omega+3\omega^2+\cdots+n\omega^{n-1}$. Tu peux commencer par $\omega S-S$.`
},
/* ================================================================== 3.7 */
{
  id: "exp-complexe", num: "3.7", titre: "Exponentielle complexe", court: "Exponentielle complexe", duree: 30,
  accroche: T`On connaît $e^x$ et $e^{iy}$. En les multipliant, on obtient l'exponentielle de tout nombre complexe. Elle garde ses règles de calcul, mais elle devient périodique.`,
  avant: [["Fonction exponentielle", "exponentielle"], ["Logarithme népérien", "logarithme"]],
  vignette: "expo",
  blocs: [
    { type: "def", titre: "Définition", figure: "expo",
      texte: T`Soit $z=x+iy$, avec $x$ et $y$ réels. L'<strong>exponentielle</strong> de $z$ est :`,
      formule: T`e^z=e^xe^{iy}=e^x(\cos y+i\sin y)`,
      suite: T`C'est une forme trigonométrique : $|e^z|=e^{\mathrm{Re}(z)}$ et $\arg(e^z)\equiv\mathrm{Im}(z)\ [2\pi]$. En particulier, $e^z$ n'est jamais nul.` },
    { type: "thm", titre: "Exponentielle d'une somme", colle: T`la formule $e^{z+w}=e^ze^w$`,
      enonce: T`Pour tous complexes $z$ et $w$, $e^{z+w}=e^ze^w$. Donc $\frac{1}{e^z}=e^{-z}$ et $(e^z)^n=e^{nz}$ pour $n\in\mathbb{Z}$.`,
      demo: [
        [T`Comment se ramener à ce qu'on connaît ?`, T`Avec $z=x+iy$ et $w=x'+iy'$ : $e^ze^w=e^xe^{x'}e^{iy}e^{iy'}=e^{x+x'}e^{i(y+y')}=e^{z+w}$.`, T`Soit $z=x+iy$ et $w=x'+iy'$, avec $x,y,x',y'$ réels. $e^ze^w=e^xe^{x'}\,e^{iy}e^{iy'}=e^{x+x'}e^{i(y+y')}=e^{z+w}$.`],
        [T`Et les conséquences ?`, T`$e^ze^{-z}=e^0=1$. La puissance s'obtient par récurrence, puis par inverse pour $n<0$.`]
      ] },
    { type: "thm", titre: "Quand deux exponentielles sont égales", colle: T`l'équivalence entre $e^z=e^w$ et $z-w\in2i\pi\mathbb{Z}$`,
      enonce: T`$e^z=e^w$ si et seulement s'il existe $k\in\mathbb{Z}$ tel que $z=w+2ik\pi$.`,
      demo: [
        [T`Que dit l'égalité de deux formes trigonométriques ?`, T`Les modules sont égaux : $e^{\mathrm{Re}(z)}=e^{\mathrm{Re}(w)}$, donc $\mathrm{Re}(z)=\mathrm{Re}(w)$. Les arguments sont congrus : $\mathrm{Im}(z)\equiv\mathrm{Im}(w)\ [2\pi]$.`, T`Ces deux nombres sont sous forme trigonométrique. Ils sont égaux si et seulement si $e^{\mathrm{Re}(z)}=e^{\mathrm{Re}(w)}$ et $\mathrm{Im}(z)\equiv\mathrm{Im}(w)\ [2\pi]$.`],
        [T`Comment conclure ?`, T`Cela équivaut à $\mathrm{Re}(z)=\mathrm{Re}(w)$ et $\mathrm{Im}(z)=\mathrm{Im}(w)+2k\pi$ avec $k\in\mathbb{Z}$, c'est-à-dire à $z=w+2ik\pi$.`]
      ] },
    { type: "methode", titre: T`Résoudre $e^z=w$`,
      texte: T`Si $w=0$, il n'y a pas de solution. Sinon, on écrit $w$ comme une exponentielle, avec son module et un argument.`,
      exemple: T`Résoudre $e^z=-1+i\sqrt3$.`,
      etapes: [
        ["Forme trigonométrique", T`$-1+i\sqrt3=2e^{i\frac{2\pi}{3}}$.`],
        ["Une seule exponentielle", T`$2=e^{\ln2}$, donc $-1+i\sqrt3=e^{\ln2+i\frac{2\pi}{3}}$.`],
        ["Conclure", T`Les solutions sont les $\ln2+i\left(\frac{2\pi}{3}+2k\pi\right)$, avec $k\in\mathbb{Z}$ : une infinité, sur une même droite verticale.`]
      ] },
    { type: "pieges", items: [
      ["Prendre le logarithme d'un complexe", T`$\ln$ n'est défini que pour les réels strictement positifs. N'écris jamais $\ln(-1+i\sqrt3)$.`],
      ["Se tromper de module", T`$|e^z|=e^{\mathrm{Re}(z)}$, et non $e^{|z|}$. Par exemple, $|e^{i\pi}|=1$.`],
      ["Oublier la période", T`$e^z=e^w$ ne donne pas $z=w$ : l'exponentielle complexe a pour période $2i\pi$.`]
    ] }
  ],
  atoi: T`Résous dans $\mathbb{C}$ l'équation $e^z+e^{-z}=1$. Pourquoi n'a-t-elle aucune solution réelle ?`
},
/* ================================================================== 3.8 */
{
  id: "geometrie-complexe", num: "3.8", titre: "Nombres complexes et géométrie", court: "Géométrie", duree: 40,
  accroche: T`Une seule fraction, $\frac{c-a}{b-a}$, contient un rapport de longueurs et un angle. De nombreux problèmes de géométrie plane deviennent alors un calcul de quelques lignes.`,
  avant: [["Module, argument, forme exponentielle", "complexes-module"], ["Vecteurs", "vecteurs"]],
  vignette: "rapport",
  blocs: [
    { type: "def", titre: "La situation", figure: "rapport",
      texte: T`$A$, $B$, $C$ sont trois points d'affixes $a$, $b$, $c$, avec $A\neq B$ et $A\neq C$. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont pour affixes $b-a$ et $c-a$ : on peut former leur quotient.` },
    { type: "thm", titre: "La fraction qui dit tout", colle: T`l'interprétation du module et de l'argument de $\frac{c-a}{b-a}$`,
      enonce: T`Si $A\neq B$ et $A\neq C$, alors $\left|\frac{c-a}{b-a}\right|=\frac{AC}{AB}$ et $\arg\frac{c-a}{b-a}\equiv\left(\overrightarrow{AB},\overrightarrow{AC}\right)\ [2\pi]$.`,
      demo: [
        [T`Que représentent $b-a$ et $c-a$ ?`, T`Les affixes de $\overrightarrow{AB}$ et $\overrightarrow{AC}$. Leurs modules sont $AB$ et $AC$, d'où le premier point.`, T`$b-a$ et $c-a$ sont les affixes de $\overrightarrow{AB}$ et $\overrightarrow{AC}$. Leurs modules sont $AB$ et $AC$ : le module du quotient est $\frac{AC}{AB}$.`],
        [T`Que mesurent leurs arguments ?`, T`Les angles $\left(\overrightarrow{u},\overrightarrow{AB}\right)$ et $\left(\overrightarrow{u},\overrightarrow{AC}\right)$, où $\overrightarrow{u}$ est le premier vecteur du repère. L'argument du quotient est leur différence : $\left(\overrightarrow{AB},\overrightarrow{AC}\right)$.`]
      ] },
    { type: "prop", titre: "Alignement et orthogonalité", items: [
      T`$A$, $B$, $C$ sont <strong>alignés</strong> si et seulement si $\frac{c-a}{b-a}$ est réel.`,
      T`$(AB)$ et $(AC)$ sont <strong>perpendiculaires</strong> si et seulement si $\frac{c-a}{b-a}$ est imaginaire pur.`,
      T`Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si ce quotient vaut $i$ ou $-i$.`
    ] },
    { type: "def", titre: "Transformations du plan",
      texte: T`Quatre applications de $\mathbb{C}$ dans $\mathbb{C}$ correspondent à des transformations du plan à connaître :`,
      formule: [T`z\mapsto z+b\ :\ \text{translation}`, T`z\mapsto\lambda z,\ \lambda\in\mathbb{R}^*\ :\ \text{homothétie de centre }O`, T`z\mapsto e^{i\theta}z\ :\ \text{rotation de centre }O`, T`z\mapsto\overline{z}\ :\ \text{symétrie}`],
      suite: T`La translation a pour vecteur celui d'affixe $b$, l'homothétie a pour rapport $\lambda$, la rotation a pour angle $\theta$, et la symétrie se fait par rapport à l'axe des réels. Multiplier par $i$, c'est donc tourner d'un quart de tour.` },
    { type: "thm", titre: "Triangle équilatéral", colle: T`la caractérisation des triangles équilatéraux directs avec le nombre $j$`,
      enonce: T`Soit $ABC$ un triangle, dont les sommets ont pour affixes $a$, $b$, $c$. Il est équilatéral direct si et seulement si $c-a=e^{i\frac\pi3}(b-a)$, c'est-à-dire si et seulement si $a+jb+j^2c=0$.`,
      demo: [
        [T`Comment traduire « équilatéral direct » avec la fraction ?`, T`$AC=AB$ et $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\frac\pi3\ [2\pi]$ : le quotient $\frac{c-a}{b-a}$ a pour module $1$ et pour argument $\frac\pi3$.`, T`$ABC$ est équilatéral direct si et seulement si $AC=AB$ et $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\frac\pi3\ [2\pi]$, c'est-à-dire si $\frac{c-a}{b-a}=e^{i\frac\pi3}$.`],
        [T`Comment faire apparaître $j$ ?`, T`$e^{i\frac\pi3}=-e^{i\frac{4\pi}{3}}=-j^2$. L'égalité devient $c-a=-j^2(b-a)$, soit $c+j^2b-(1+j^2)a=0$.`, T`Or $e^{i\frac\pi3}=-e^{i\frac{4\pi}{3}}=-j^2$. L'égalité s'écrit $c+j^2b-(1+j^2)a=0$.`],
        [T`Comment conclure ?`, T`$1+j^2=-j$, donc $ja+j^2b+c=0$. On multiplie par $j^2$, qui n'est pas nul : $a+jb+j^2c=0$, car $j^3=1$ et $j^4=j$. Chaque étape est une équivalence.`]
      ] },
    { type: "thm", mpsi: true, titre: "Similitudes directes", colle: T`la description des applications $z\mapsto az+b$`,
      enonce: T`Soit $a\in\mathbb{C}^*$ et $b\in\mathbb{C}$. Si $a=1$, $z\mapsto az+b$ est une translation. Si $a\neq1$, elle a un unique point fixe $\omega=\frac{b}{1-a}$, et $z'-\omega=a(z-\omega)$ : on tourne autour de $\omega$ d'un angle $\arg a$ et on multiplie les distances par $|a|$.`,
      note: T`Les translations, les homothéties et les rotations de centre quelconque en sont des cas particuliers. L'étude générale des similitudes est hors programme.`,
      demo: [
        [T`Quels sont les points fixes ?`, T`$z=az+b$ équivaut à $(1-a)z=b$. Si $a\neq1$, il y a une seule solution : $\omega=\frac{b}{1-a}$.`, T`$z=az+b$ équivaut à $(1-a)z=b$. Si $a\neq1$, l'unique solution est $\omega=\frac{b}{1-a}$.`],
        [T`Que devient l'expression autour de ce point ?`, T`On soustrait $\omega=a\omega+b$ à $z'=az+b$ : $z'-\omega=a(z-\omega)$. Le module est multiplié par $|a|$, l'argument augmente de $\arg a$.`]
      ] },
    { type: "methode", titre: "Trouver la nature d'un triangle",
      texte: T`On calcule la fraction au sommet qui semble intéressant, puis on lit son module et son argument.`,
      exemple: T`$A$, $B$, $C$ ont pour affixes $1+i$, $4+2i$ et $4i$. Quelle est la nature de $ABC$ ?`,
      etapes: [
        ["Calculer les affixes des vecteurs", T`$b-a=3+i$ et $c-a=-1+3i$.`],
        ["Calculer la fraction", T`$\frac{-1+3i}{3+i}=\frac{(-1+3i)(3-i)}{10}=\frac{10i}{10}=i$.`],
        ["Conclure", T`Le module est $1$ et un argument est $\frac\pi2$ : $ABC$ est rectangle isocèle en $A$, de sens direct.`]
      ] },
    { type: "pieges", items: [
      ["Inverser la fraction", T`$\frac{c-a}{b-a}$ donne l'angle $\left(\overrightarrow{AB},\overrightarrow{AC}\right)$ : le dénominateur est le vecteur de départ.`],
      ["Oublier que les points sont distincts", T`Avant de diviser par $b-a$, dis que $A\neq B$.`],
      ["Oublier l'orientation", T`$i$ et $-i$ donnent tous les deux un angle droit, mais dans des sens contraires.`]
    ] }
  ],
  atoi: T`$ABC$ est un triangle direct. On construit à l'extérieur les carrés $ABEF$ et $ACGH$. Montre que les segments $[BH]$ et $[CF]$ ont la même longueur et sont perpendiculaires. Place l'origine en $A$.`
}
];
