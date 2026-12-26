"use strict";
/* Problème original du chapitre 14 : la règle de Kepler pour jauger un tonneau, qui est la méthode de Simpson.
   Fiches utiles : 14.2, 14.4, 14.5 et 14.6. Accessible à toutes les filières. */
const PROBLEMES_INTEGRATION = [{
  id: "tonneau-kepler", titre: "Trois mesures pour un tonneau", minutes: 110, fiches: ["integrale-segment", "sommes-riemann", "trapezes", "integrale-bornes"],
  intro: T`En 1613, Johannes Kepler achète du vin pour son mariage. Le marchand plonge une règle graduée dans chaque tonneau et annonce un prix, sans rien calculer. Kepler est intrigué : comment une mesure peut-elle donner un volume ? Il en tire un livre, paru en 1615, et une règle étonnante : il suffit de connaître la section du tonneau à ses deux bouts et en son milieu. On démontre ici cette règle, on mesure son erreur, et on en fait l'une des meilleures méthodes de calcul approché.`,
  parties: [
    { titre: "A. Un volume est une intégrale", questions: [
      { pts: 2, enonce: T`Un tonneau est couché le long de l'axe des abscisses, entre $-a$ et $a$, avec $a>0$. Sa section à l'abscisse $x$ est un disque de rayon $r(x)$, où $r$ est continue. On le coupe en $n$ tranches de même épaisseur, et on assimile chaque tranche à un cylindre dont le rayon est lu à gauche. Écrire la somme $V_n$ des volumes de ces cylindres et trouver sa limite.`,
        indices: [T`Quel est le volume d'un cylindre de rayon $\rho$ et d'épaisseur $h$ ? Quelle forme a la somme obtenue ?`],
        corrige: [T`L'épaisseur est $h=\frac{2a}{n}$ et les abscisses sont $x_k=-a+kh$ : $V_n=h\sum_{k=0}^{n-1}\pi r(x_k)^2$.`, T`C'est une somme de Riemann de la fonction $x\mapsto\pi r(x)^2$, continue sur $[-a\,;\,a]$. Donc $V_n\to\int_{-a}^{a}\pi r(x)^2\,\mathrm{d}x$. C'est cette intégrale que l'on appelle le volume $V$.`] },
      { pts: 1, enonce: T`Contrôler cette formule sur un cône de hauteur $H$ et de rayon de base $R$ : sa section à la distance $x$ du sommet a pour rayon $\frac{Rx}{H}$.`,
        indices: [T`Entre quelles valeurs $x$ varie-t-il ?`],
        corrige: [T`$\int_0^H\pi\frac{R^2x^2}{H^2}\,\mathrm{d}x=\frac{\pi R^2}{H^2}\times\frac{H^3}{3}=\frac13\pi R^2H$ : on retrouve la formule connue.`] },
      { pts: 2, enonce: T`Les longueurs sont en décimètres. On choisit $a=4$ et $r(x)=3-\frac{x^2}{32}$ : le rayon est de $3$ au milieu et de $2{,}5$ aux deux bouts. Calculer la valeur exacte du volume, en litres.`,
        attendu: RE(T`\frac{322\pi}{5}`, [er(T`\frac{161\pi}{5}`, T`C'est la moitié du tonneau : l'intégrale va de $-4$ à $4$.`), er(T`72\pi`, T`C'est un cylindre de rayon $3$. Et la courbure ?`), er(T`\frac{402\pi}{5}`, T`Vérifie le signe du terme en $x^2$.`)], { prefixe: "V=" }),
        indices: [T`Développe $r(x)^2$ et utilise la parité.`],
        correction: T`$r(x)^2=9-\frac{3x^2}{16}+\frac{x^4}{1024}$, fonction paire. Or $\int_0^4r(x)^2\,\mathrm{d}x=36-\frac{3}{16}\times\frac{64}{3}+\frac{1}{1024}\times\frac{4^5}{5}$, soit $36-4+\frac15=\frac{161}{5}$. Donc $V=2\times\pi\times\frac{161}{5}=\frac{322\pi}{5}$, soit environ $202{,}3$ litres.` }
    ] },
    { titre: "B. La règle de Kepler", questions: [
      { pts: 2, enonce: T`Pour une fonction $f$ continue sur $[-a\,;\,a]$, on pose $K(f)=\frac a3\big(f(-a)+4f(0)+f(a)\big)$. Montrer que $K(f)=\int_{-a}^{a}f(x)\,\mathrm{d}x$ pour tout polynôme $f$ de degré au plus $3$.`,
        indices: [T`Les deux membres sont linéaires en $f$. Sur quelles fonctions suffit-il de vérifier l'égalité ?`],
        corrige: [T`$f\mapsto K(f)$ et $f\mapsto\int_{-a}^af$ sont linéaires : il suffit de vérifier l'égalité pour $1$, $x$, $x^2$ et $x^3$.`, T`Pour $1$ : $K=\frac a3\times6=2a$, et l'intégrale vaut $2a$. Pour $x$ et $x^3$, fonctions impaires, les deux valent $0$. Pour $x^2$ : $K=\frac a3\times2a^2=\frac{2a^3}{3}$, et l'intégrale vaut $\frac{2a^3}{3}$.`] },
      { pts: 1, enonce: T`En déduire le volume d'une boule de rayon $R$ avec trois sections seulement.`,
        indices: [T`Quelle est l'aire de la section à l'abscisse $x$ ? Est-ce un polynôme ?`],
        corrige: [T`La section à l'abscisse $x$ a pour aire $S(x)=\pi(R^2-x^2)$, polynôme de degré $2$ : la règle est exacte. $S(-R)=S(R)=0$ et $S(0)=\pi R^2$, donc le volume est $\frac R3\times4\pi R^2=\frac43\pi R^3$.`] },
      { pts: 2, enonce: T`Quel volume la règle de Kepler donne-t-elle pour le tonneau de la partie A ? L'erreur relative dépasse-t-elle $1\,\%$ ?`,
        attendu: RE(T`\frac{194\pi}{3}`, [er(T`\frac{97\pi}{3}`, T`La règle porte sur $[-a\,;\,a]$, avec le facteur $\frac a3$.`), er(T`\frac{68\pi}{3}`, T`Il faut l'aire des sections, donc le carré des rayons.`)], { prefixe: "K=" }),
        indices: [T`Calcule les aires des trois sections.`],
        correction: T`$S(\pm4)=6{,}25\pi$ et $S(0)=9\pi$. $K=\frac43\pi(6{,}25+36+6{,}25)=\frac43\times48{,}5\,\pi=\frac{194\pi}{3}$, soit environ $203{,}2$ litres. L'écart est $\frac{194\pi}{3}-\frac{322\pi}{5}=\frac{4\pi}{15}$, moins d'un litre : l'erreur relative est d'environ $0{,}4\,\%$.` }
    ] },
    { titre: "C. Que vaut l'erreur ?", questions: [
      { pts: 2, enonce: T`Soit $f$ de classe $C^4$ sur $[-a\,;\,a]$, avec $|f^{(4)}|\leqslant M$. Pour $x\in[0\,;\,a]$, on pose $\varphi(x)=\int_{-x}^{x}f(t)\,\mathrm{d}t-\frac x3\big(f(-x)+4f(0)+f(x)\big)$. Montrer que $\varphi(0)=\varphi'(0)=\varphi''(0)=0$ et que $\varphi'''(x)=-\frac x3\big(f'''(x)-f'''(-x)\big)$.`,
        indices: [T`Quelle est la dérivée de $x\mapsto\int_{-x}^xf(t)\,\mathrm{d}t$ ? Attention à la borne du bas.`],
        corrige: [T`La dérivée de l'intégrale est $f(x)+f(-x)$. Donc $\varphi'(x)=\frac23\big(f(x)+f(-x)\big)-\frac43f(0)-\frac x3\big(f'(x)-f'(-x)\big)$, qui est nul en $0$.`, T`$\varphi''(x)=\frac13\big(f'(x)-f'(-x)\big)-\frac x3\big(f''(x)+f''(-x)\big)$, nul en $0$.`, T`$\varphi'''(x)=\frac13\big(f''(x)+f''(-x)\big)-\frac13\big(f''(x)+f''(-x)\big)-\frac x3\big(f'''(x)-f'''(-x)\big)$ : les deux premiers termes se simplifient. Enfin, $\varphi(0)=0$.`] },
      { pts: 3, enonce: T`En déduire que $|\varphi'''(x)|\leqslant\frac{2M}{3}x^2$ sur $[0\,;\,a]$, puis que $\Big|\int_{-a}^{a}f(t)\,\mathrm{d}t-K(f)\Big|\leqslant\frac{Ma^5}{90}$.`,
        indices: [T`Quelle inégalité relie $f'''(x)-f'''(-x)$ et $M$ ?`, T`$\varphi''(x)=\int_0^x\varphi'''(t)\,\mathrm{d}t$. Combien de fois faut-il recommencer ?`],
        corrige: [T`D'après l'inégalité des accroissements finis appliquée à $f'''$, $|f'''(x)-f'''(-x)|\leqslant2Mx$. Donc $|\varphi'''(x)|\leqslant\frac x3\times2Mx=\frac{2M}{3}x^2$.`, T`Comme $\varphi''(0)=0$, $|\varphi''(x)|=\Big|\int_0^x\varphi'''(t)\,\mathrm{d}t\Big|\leqslant\int_0^x\frac{2M}{3}t^2\,\mathrm{d}t=\frac{2M}{9}x^3$. De même, $|\varphi'(x)|\leqslant\frac{M}{18}x^4$, puis $|\varphi(x)|\leqslant\frac{M}{90}x^5$.`, T`Pour $x=a$, $\varphi(a)=\int_{-a}^af-K(f)$ : c'est le résultat.`] },
      { pts: 1, enonce: T`Comparer cette majoration et l'erreur réelle pour le tonneau. Expliquer.`,
        indices: [T`Quelle est la dérivée quatrième de $S(x)=\pi r(x)^2$ ?`],
        corrige: [T`$S^{(4)}(x)=\frac{24\pi}{1024}$, constante. La majoration vaut $\frac{24\pi}{1024}\times\frac{4^5}{90}=\frac{24\pi}{90}=\frac{4\pi}{15}$ : c'est exactement l'erreur.`, T`On ne peut donc pas améliorer la constante $\frac{1}{90}$ : quand $f^{(4)}$ est constante, toutes les inégalités de la démonstration sont des égalités.`] }
    ] },
    { titre: "D. Couper pour gagner", questions: [
      { pts: 2, enonce: T`Soit $f$ de classe $C^4$ sur $[A\,;\,B]$, avec $|f^{(4)}|\leqslant M$. On partage $[A\,;\,B]$ en $n$ intervalles de même longueur et on applique la règle de Kepler sur chacun, avec les deux bouts et le milieu. Montrer que l'erreur totale est inférieure à $\frac{M(B-A)^5}{2880\,n^4}$.`,
        indices: [T`Que vaut $a$ pour un intervalle de longueur $\frac{B-A}{n}$ ?`],
        corrige: [T`Sur un intervalle de longueur $h=\frac{B-A}{n}$, une translation ramène au cas précédent avec $a=\frac h2$ : l'erreur est inférieure à $\frac{M}{90}\times\frac{h^5}{32}=\frac{Mh^5}{2880}$.`, T`On additionne les $n$ erreurs : $\frac{nMh^5}{2880}=\frac{M(B-A)^5}{2880\,n^4}$.`] },
      { pts: 2, enonce: T`On veut $\int_0^1e^{-t^2}\,\mathrm{d}t$ à $10^{-8}$ près, et on admet que la dérivée quatrième est inférieure à $12$ en valeur absolue sur $[0\,;\,1]$. Quel est le plus petit $n$ que cette majoration garantit ? Comparer avec la méthode des trapèzes, où l'on peut prendre $M_2=2$.`,
        attendu: NB(26, [er("25", T`Vérifie : $25^4=390\,625$. Est-ce assez ?`), er("646", T`C'est $n^4$ qui apparaît, pas $n^2$.`), er("4083", T`C'est le nombre de trapèzes.`)], { prefixe: "n=" }),
        indices: [T`Quelle inégalité obtiens-tu sur $n^4$ ?`],
        correction: T`$\frac{12}{2880\,n^4}\leqslant10^{-8}$ équivaut à $n^4\geqslant\frac{10^8}{240}\approx416\,667$. Or $25^4=390\,625$ et $26^4=456\,976$ : $n=26$, soit $53$ valeurs de la fonction. Avec les trapèzes, $\frac{2}{12n^2}\leqslant10^{-8}$ demande $n\geqslant4\,083$. La règle de Kepler s'appelle aujourd'hui la méthode de Simpson, du nom d'un mathématicien anglais du XVIIIe siècle.` }
    ] }
  ]
}];
