"use strict";
/* Problème original du chapitre 32 : la course aux armements de Lewis Fry Richardson, un système différentiel linéaire à deux équations.
   Contexte et données (dépenses militaires de 1909 à 1913, droite ajustée de pente 0,73) d'après M. Mesterton-Gibbons (cours, Florida State University),
   D. Raine, P. Burghes et M. Borrie, et MacTutor pour la biographie. L'ouvrage original, Arms and Insecurity, n'a pas été consulté.
   L'énoncé, son découpage et ses démonstrations sont écrits pour Envol. Fiches utiles : 4.7, 4.8 et 32.7. Toutes les filières. */
const PROBLEMES_EQUATIONS2 = [{
  id: "course-armements", titre: "Un quaker calcule la guerre", minutes: 110, fiches: ["raccords", "systemes-diagonalisables"], figure: "armementfig",
  intro: T`Pendant la Première Guerre mondiale, le météorologue anglais Lewis Fry Richardson conduit une ambulance derrière les lignes françaises. Il est quaker : il refuse de porter une arme. Il se demande si une guerre peut se prévoir, comme le temps qu'il fera, et il écrit deux équations.<br><br>Deux camps s'arment. On note $x(t)$ et $y(t)$ leurs dépenses militaires à l'instant $t$. Chaque camp s'arme d'autant plus vite que l'autre est armé : c'est la <strong>peur</strong>, mesurée par $k>0$. Mais les armes coûtent cher : c'est la <strong>fatigue</strong>, mesurée par $\alpha>0$. Enfin, chacun a ses <strong>griefs</strong>, mesurés par $g$ et $h$, positifs s'il se plaint de l'autre, négatifs s'il lui fait confiance. Richardson écrit :<br><br>$x'=ky-\alpha x+g$ et $y'=kx-\alpha y+h$.<br><br>On note $x_0$ et $y_0$ les valeurs à l'instant $0$, $s=x+y$ le total des dépenses et $s_0=x_0+y_0$. Dans tout le problème, $\alpha$, $k$, $g$ et $h$ sont des constantes.`,
  parties: [
    { titre: "A. Le total des dépenses", questions: [
      { pts: 2, enonce: T`Montrer que $s'=(k-\alpha)s+g+h$. On suppose $k\neq\alpha$, et on pose $s^*=\frac{g+h}{\alpha-k}$. Montrer que $s(t)=s^*+(s_0-s^*)e^{(k-\alpha)t}$.`,
        indices: [T`Additionne les deux équations.`, T`$s^*$ est la solution constante de cette équation.`],
        corrige: [T`En additionnant, $s'=x'+y'=k(x+y)-\alpha(x+y)+g+h=(k-\alpha)s+g+h$.`, T`Une solution constante $c$ vérifie $(k-\alpha)c+g+h=0$ : $c=s^*$. L'équation homogène $z'=(k-\alpha)z$ a pour solutions $\lambda e^{(k-\alpha)t}$. Donc $s(t)=s^*+\lambda e^{(k-\alpha)t}$, et $s(0)=s_0$ donne $\lambda=s_0-s^*$.`] },
      { pts: 2, enonce: T`Que devient $s(t)$ quand $t\to+\infty$ si la fatigue l'emporte ($k<\alpha$) ? Et si la peur l'emporte ($k>\alpha$) ? On discutera, dans ce second cas, selon la position de $s_0$ par rapport à $s^*$.`,
        indices: [T`Quelle est la limite de $e^{(k-\alpha)t}$ dans chaque cas ?`],
        corrige: [T`Si $k<\alpha$, $e^{(k-\alpha)t}\to0$ : $s(t)\to s^*$, quel que soit $s_0$. Les dépenses se stabilisent.`, T`Si $k>\alpha$, $e^{(k-\alpha)t}\to+\infty$. Si $s_0>s^*$, $s(t)\to+\infty$ : c'est la course aux armements. Si $s_0<s^*$, $s(t)\to-\infty$ dans l'équation : les dépenses diminuent, et le modèle cesse d'avoir un sens quand elles atteignent $0$. Si $s_0=s^*$, $s$ est constante, mais le moindre écart suffit à quitter cet équilibre.`] },
      { pts: 1, enonce: T`On suppose $k=\alpha$. Résoudre l'équation vérifiée par $s$. Que se passe-t-il si $g+h>0$ ?`,
        indices: [T`Que reste-t-il dans l'équation ?`],
        corrige: [T`Il reste $s'=g+h$, donc $s(t)=s_0+(g+h)t$. Si $g+h>0$, les dépenses augmentent sans fin, mais à vitesse constante.`] }
    ] },
    { titre: "B. Qui gagne la course ?", questions: [
      { pts: 1, enonce: T`On pose $d=x-y$. Montrer que $d'=-(k+\alpha)d+g-h$, et déterminer la limite $\ell$ de $d$ en $+\infty$.`,
        indices: [T`Soustrais les deux équations.`],
        corrige: [T`$d'=x'-y'=-k(x-y)-\alpha(x-y)+g-h=-(k+\alpha)d+g-h$. La solution constante est $\ell=\frac{g-h}{k+\alpha}$, et $d(t)=\ell+(d(0)-\ell)e^{-(k+\alpha)t}\to\ell$, car $k+\alpha>0$.`] },
      { pts: 2, enonce: T`On suppose $k>\alpha$ et $s_0>s^*$. Exprimer $x$ et $y$ avec $s$ et $d$. Montrer que $x$ et $y$ tendent vers $+\infty$, et que $\frac{x(t)}{y(t)}\to1$. Interpréter.`,
        indices: [T`$d$ est bornée. Et $s$ ?`, T`Divise $x$ et $y$ par $s$.`],
        corrige: [T`$x=\frac{s+d}{2}$ et $y=\frac{s-d}{2}$. $s\to+\infty$ et $d\to\ell$ : $x$ et $y$ tendent vers $+\infty$. Pour $t$ assez grand, $s>0$ et $\frac xy=\frac{1+\frac ds}{1-\frac ds}\to1$, car $\frac ds\to0$.`, T`Les deux camps finissent aussi armés l'un que l'autre, quels que soient leurs griefs et leur avance de départ. La course ruine les deux, et ne donne l'avantage à personne.`] },
      { pts: 2, enonce: T`On suppose $k>\alpha$ et $0<s_0<s^*$. Montrer que $s$ s'annule à un seul instant $T>0$, et que $T=\frac{1}{k-\alpha}\ln\left(\frac{s^*}{s^*-s_0}\right)$. Quel serait le signe de $g+h$ ? Interpréter.`,
        indices: [T`Résous $s(T)=0$.`, T`$s^*=\frac{g+h}{\alpha-k}$ est positif, et $\alpha-k$ est négatif.`],
        corrige: [T`$s(T)=0$ équivaut à $(s^*-s_0)e^{(k-\alpha)T}=s^*$, donc à $e^{(k-\alpha)T}=\frac{s^*}{s^*-s_0}$. Ce rapport est strictement supérieur à $1$, car $0<s^*-s_0<s^*$ : il y a une solution, et une seule, qui est strictement positive : $T=\frac{1}{k-\alpha}\ln\left(\frac{s^*}{s^*-s_0}\right)$.`, T`$s^*>0$ et $\alpha-k<0$ : $g+h<0$. Au total, la confiance l'emporte sur les griefs. Si le niveau d'armement est assez bas au départ, le même mécanisme de réaction conduit alors au désarmement complet, en un temps fini.`] }
    ] },
    { titre: "C. Les années 1909-1913", questions: [
      { pts: 2, enonce: T`Richardson oppose la France et la Russie à l'Allemagne et l'Autriche-Hongrie. Voici le total $s$ des dépenses militaires, en millions de livres sterling : $199$ en 1909, $205$ en 1910, $215$ en 1911, $239$ en 1912 et $289$ en 1913. D'après ces données, il propose $k-\alpha=0{,}73$ par an et $s^*=194$. On prend $t=0$ en 1909 et $s_0=199$. Calculer les valeurs du modèle, arrondies au million, pour ces cinq années, et les comparer aux données.`,
        indices: [T`$s(t)=194+5e^{0{,}73t}$.`],
        corrige: [T`$s(t)=194+(199-194)e^{0{,}73t}=194+5e^{0{,}73t}$. On trouve $s(0)=199$, $s(1)\approx204$, $s(2)\approx216$, $s(3)\approx239$ et $s(4)\approx287$.`, T`L'écart avec les données ne dépasse pas $2$ millions, soit moins de $1\ \%$. C'est remarquable, mais il n'y a que cinq points, et on a choisi trois nombres pour s'en approcher.`] },
      { pts: 2, enonce: T`Dans ce modèle, en combien de temps l'écart $s-s^*$ double-t-il ? Que prévoit le modèle si le total de 1909 avait été de $190$ millions au lieu de $199$ ? En quelle année, alors, les dépenses s'annuleraient-elles ?`,
        indices: [T`L'écart est multiplié par $e^{0{,}73\tau}$ pendant une durée $\tau$.`, T`Emploie la formule de la question 6.`],
        corrige: [T`$e^{0{,}73\tau}=2$ donne $\tau=\frac{\ln2}{0{,}73}\approx0{,}95$ an : l'écart double en un peu plus de onze mois.`, T`Avec $s_0=190<s^*$, les dépenses diminuent. D'après la question 6, elles s'annulent à $T=\frac{1}{0{,}73}\ln\left(\frac{194}{4}\right)\approx5{,}3$ ans : au cours de l'année 1914. D'après ce modèle, neuf millions de moins auraient suffi à changer de futur. C'est ce qui a frappé Richardson.`] },
      { pts: 1, enonce: T`Calculer $s(5)$ et $s(10)$. Que peut-on dire de ce modèle ?`,
        indices: [T`Compare $s(10)$ au total de 1913.`],
        corrige: [T`$s(5)\approx386$ et $s(10)\approx7\,595$ millions, soit plus de vingt-six fois le total de 1913. Aucun pays ne peut dépenser ainsi : le modèle ne vaut que pour quelques années. Il décrit un emballement ; il ne dit ni comment il finit, ni qu'il conduit forcément à la guerre. Et des nombres bien ajustés ne prouvent pas que la peur et la fatigue sont les vraies causes.`] }
    ] },
    { titre: "D. Deux camps différents", questions: [
      { pts: 1, enonce: T`On suppose maintenant que les camps ne réagissent pas de la même façon, et qu'ils n'ont pas de grief : $x'=ky-\alpha x$ et $y'=lx-\beta y$, avec $k$, $l$, $\alpha$ et $\beta$ strictement positifs. Montrer que $x''+(\alpha+\beta)x'+(\alpha\beta-kl)x=0$.`,
        indices: [T`Dérive la première équation, puis élimine $y'$ et $y$.`],
        corrige: [T`$x''=ky'-\alpha x'=k(lx-\beta y)-\alpha x'$. Or $ky=x'+\alpha x$, donc $x''=klx-\beta(x'+\alpha x)-\alpha x'$. On obtient $x''+(\alpha+\beta)x'+(\alpha\beta-kl)x=0$.`] },
      { pts: 2, enonce: T`Montrer que la matrice du système a deux valeurs propres réelles distinctes. Peut-on observer des oscillations ?`,
        indices: [T`Le discriminant s'écrit $(\alpha-\beta)^2+4kl$.`],
        corrige: [T`La matrice est $A=\begin{pmatrix}-\alpha&k\\ l&-\beta\end{pmatrix}$. Son polynôme caractéristique est $X^2+(\alpha+\beta)X+\alpha\beta-kl$. Son discriminant est $(\alpha+\beta)^2-4\alpha\beta+4kl=(\alpha-\beta)^2+4kl>0$ : il y a deux racines réelles distinctes, $r_1$ et $r_2$.`, T`$A$ est diagonalisable, et les solutions sont des combinaisons de $e^{r_1t}$ et $e^{r_2t}$, sans cosinus ni sinus : il n'y a pas d'oscillations.`] },
      { pts: 2, enonce: T`Montrer que toutes les solutions tendent vers $0$ si et seulement si $\alpha\beta>kl$. Interpréter cette condition.`,
        indices: [T`Quels sont la somme et le produit des valeurs propres ?`, T`Pour la réciproque, utilise un vecteur propre comme point de départ.`],
        corrige: [T`$r_1+r_2=-(\alpha+\beta)<0$ et $r_1r_2=\alpha\beta-kl$. Si $\alpha\beta>kl$, les deux racines ont le même signe et une somme négative : elles sont strictement négatives, et toutes les solutions tendent vers $0$.`, T`Si $\alpha\beta\leqslant kl$, le produit est négatif ou nul : l'une des racines, $r$, est positive ou nulle. Soit $V$ un vecteur propre associé : la solution $e^{rt}V$ ne tend pas vers $0$. L'équivalence est démontrée.`, T`La paix est stable quand le produit des fatigues dépasse le produit des peurs. Il suffit donc qu'un seul camp devienne assez prudent pour que la course s'éteigne, à condition que l'autre se lasse aussi un peu ($\alpha$ et $\beta$ sont tous deux strictement positifs).`] }
    ] }
  ]
}];
