"use strict";
/* Chapitre 19 : fonctions de deux variables. Même format que js/cours-suites.js.
   Programmes : même contenu pour MPSI, MP2I, PCSI et PTSI. Le point de vue est pratique et géométrique. Hors programme : la différentiabilité,
   la démonstration du développement limité à l'ordre 1, tout développement théorique. Les dérivées d'ordre 2 et la matrice hessienne sont
   vues en deuxième année : elles ne sont pas employées. */
const COURS_DEUX_VARIABLES = [
/* ================================================================== 19.1 */
{
  id: "surfaces-niveaux", num: "19.1", titre: "Surfaces et lignes de niveau", court: "Lignes de niveau", duree: 30,
  accroche: T`Une carte de randonnée raconte un relief en trois dimensions avec des courbes tracées à plat. C'est exactement ce que font les lignes de niveau pour une fonction de deux variables.`,
  avant: [["Équations de droites", "cartesiennes"], ["Équations de cercles", "cercles"]],
  vignette: "surfacefig",
  blocs: [
    { type: "def", titre: "Surface représentative", figure: "surfacefig",
      texte: T`Une <strong>fonction de deux variables</strong> $f$, définie sur une partie $D$ de $\mathbb{R}^2$, associe à chaque point $(x,y)$ de $D$ un réel $f(x,y)$. Sa <strong>surface représentative</strong> est l'ensemble des points $(x,y,z)$ tels que`,
      formule: T`(x,y)\in D\quad\text{et}\quad z=f(x,y)`,
      suite: T`On lit $f(x,y)$ comme une altitude au-dessus du point $(x,y)$.` },
    { type: "def", titre: "Ligne de niveau",
      texte: T`Soit $k\in\mathbb{R}$. La <strong>ligne de niveau</strong> $k$ de $f$ est l'ensemble des points du plan où $f$ vaut $k$ :`,
      formule: T`L_k=\{(x,y)\in D\ \text{tels que}\ f(x,y)=k\}`,
      suite: T`C'est la trace de la surface sur le plan horizontal $z=k$, ramenée à plat.` },
    { type: "thm", titre: "Fonctions affines", colle: T`si $(a,b)\neq(0,0)$, les lignes de niveau de $(x,y)\mapsto ax+by+c$ sont des droites parallèles de vecteur normal $(a,b)$, et la fonction augmente dans la direction de $(a,b)$`,
      enonce: T`Soit $f(x,y)=ax+by+c$, avec $(a,b)\neq(0,0)$. Ses lignes de niveau sont des droites parallèles, de vecteur normal $(a,b)$. Quand on avance dans la direction de $(a,b)$, $f$ augmente.`,
      note: T`La surface est un plan.`,
      demo: [
        [T`Écris une équation de $L_k$. Que reconnais-tu ?`, T`$ax+by=k-c$ : c'est une droite de vecteur normal $(a,b)$.`, T`$L_k$ a pour équation $ax+by=k-c$. Comme $(a,b)\neq(0,0)$, c'est une droite de vecteur normal $(a,b)$.`],
        [T`Pourquoi ces droites sont-elles parallèles ?`, T`Elles ont toutes le même vecteur normal.`, T`Toutes ces droites ont le même vecteur normal : elles sont parallèles.`],
        [T`Calcule $f(x+ta\,,\,y+tb)$.`, T`On trouve $f(x,y)+t(a^2+b^2)$, qui augmente avec $t$.`, T`Enfin, $f(x+ta\,,\,y+tb)=f(x,y)+t(a^2+b^2)$ avec $a^2+b^2>0$ : $f$ augmente strictement avec $t$.`]
      ] },
    { type: "prop", titre: "À reconnaître", items: [
      T`<strong>Le bol</strong>, $x^2+y^2$ : les lignes de niveau $k>0$ sont des cercles de centre $(0,0)$ et de rayon $\sqrt k$.`,
      T`<strong>La selle</strong>, $x^2-y^2$ : ce sont des hyperboles, et deux droites sécantes pour $k=0$.`,
      T`<strong>La gouttière</strong>, $x^2$ : $f$ ne dépend pas de $y$, et les lignes de niveau sont faites de droites parallèles à l'axe des ordonnées.`,
      T`Deux lignes de niveau différentes ne se coupent jamais : $f$ n'a qu'une valeur en chaque point.`
    ] },
    { type: "methode", titre: "Trouver les lignes de niveau",
      texte: T`On écrit $f(x,y)=k$, puis on transforme cette équation jusqu'à reconnaître une courbe connue. La réponse dépend souvent de $k$.`,
      exemple: T`Lignes de niveau de $f(x,y)=x^2+y^2-4x$.`,
      etapes: [
        ["Transformer", T`$x^2-4x=(x-2)^2-4$, donc $f(x,y)=k$ s'écrit $(x-2)^2+y^2=k+4$.`],
        ["Discuter", T`Si $k<-4$, $L_k$ est vide. Si $k=-4$, c'est le point $(2,0)$.`],
        ["Reconnaître", T`Si $k>-4$, c'est le cercle de centre $(2,0)$ et de rayon $\sqrt{k+4}$.`]
      ] },
    { type: "pieges", items: [
      ["Confondre la surface et la carte", T`La surface vit dans l'espace, les lignes de niveau dans le plan $(x,y)$.`],
      ["Attendre toujours une courbe", T`Une ligne de niveau peut être vide, réduite à un point, ou formée de plusieurs morceaux.`],
      ["Lire une pente comme une hauteur", T`Des lignes de niveau serrées indiquent une forte pente, pas une grande altitude.`]
    ] }
  ],
  atoi: T`Dessine les lignes de niveau $0$, $1$ et $2$ de $f(x,y)=|x|+|y|$. À quoi ressemble la surface ? Commence par le quart de plan où $x\geqslant0$ et $y\geqslant0$.`
},
/* ================================================================== 19.2 */
{
  id: "ouverts-continuite", num: "19.2", titre: "Ouverts et continuité", court: "Ouverts, continuité", duree: 35,
  accroche: T`Sur une droite, on s'approche d'un point par la gauche ou par la droite. Dans le plan, il y a une infinité de chemins. Une limite doit être la même pour tous.`,
  avant: [["Milieu et distance", "milieu-distance"], ["Limites de fonctions", "limites-fonctions"]],
  vignette: "approchefig",
  blocs: [
    { type: "def", titre: "Boule ouverte, ouvert",
      texte: T`On munit $\mathbb{R}^2$ de la norme euclidienne : $\|(x,y)\|=\sqrt{x^2+y^2}$. La <strong>boule ouverte</strong> $B(A,r)$, de centre $A$ et de rayon $r>0$, est l'ensemble des points $M$ situés à une distance de $A$ strictement inférieure à $r$ :`,
      formule: T`M\in B(A,r)\iff\|M-A\|<r`,
      suite: T`Une partie $U$ de $\mathbb{R}^2$ est un <strong>ouvert</strong> si chacun de ses points est le centre d'une boule ouverte contenue dans $U$ : autour de chaque point, on peut bouger un peu dans toutes les directions.` },
    { type: "thm", titre: "Une boule ouverte est un ouvert", colle: "une boule ouverte est un ouvert",
      enonce: T`Toute boule ouverte $B(A,r)$ est un ouvert de $\mathbb{R}^2$.`,
      demo: [
        [T`Soit $M$ un point de $B(A,r)$. Quel rayon $\rho$ choisir pour une boule de centre $M$ ?`, T`La distance de $M$ au bord : $\rho=r-\|M-A\|$, qui est strictement positif.`, T`Soit $M\in B(A,r)$ et $\rho=r-\|M-A\|$. On a $\rho>0$.`],
        [T`Soit $P$ dans $B(M,\rho)$. Majore $\|P-A\|$.`, T`$\|P-A\|\leqslant\|P-M\|+\|M-A\|<\rho+\|M-A\|=r$.`, T`Pour $P\in B(M,\rho)$, l'inégalité triangulaire donne $\|P-A\|\leqslant\|P-M\|+\|M-A\|<\rho+\|M-A\|=r$.`],
        [T`Conclus.`, T`$P\in B(A,r)$ : la boule $B(M,\rho)$ est contenue dans $B(A,r)$.`, T`Donc $B(M,\rho)\subset B(A,r)$, pour tout point $M$ de $B(A,r)$ : c'est un ouvert.`]
      ] },
    { type: "def", titre: "Fonction continue", figure: "approchefig",
      texte: T`Soit $f$ une fonction définie sur un ouvert $U$, et $A\in U$. $f$ est <strong>continue en</strong> $A$ si $f(M)$ tend vers $f(A)$ quand la distance $\|M-A\|$ tend vers $0$ :`,
      formule: T`\forall\varepsilon>0,\ \exists\delta>0,\ \forall M\in U,\ \ \|M-A\|\leqslant\delta\Rightarrow|f(M)-f(A)|\leqslant\varepsilon`,
      suite: T`Sur la figure, on avance vers $(0,0)$ dans une direction que tu choisis.` },
    { type: "prop", titre: "En pratique", items: [
      T`Les fonctions $(x,y)\mapsto x$ et $(x,y)\mapsto y$ sont continues.`,
      T`Sommes, produits, quotients dont le dénominateur ne s'annule pas : tout reste continu, comme avec une variable.`,
      T`Si $f$ est continue et si $\varphi$, fonction d'une variable, est continue, alors $\varphi\circ f$ est continue. Exemple : $(x,y)\mapsto e^{xy}$.`,
      T`L'étude de la continuité en un point difficile n'est pas un objectif du programme. L'exemple de la figure suffit.`
    ] },
    { type: "thm", titre: "Continuité et chemins", colle: T`si $f$ est continue en $(a,b)$, et si $x(t)\to a$ et $y(t)\to b$, alors $f(x(t),y(t))\to f(a,b)$`,
      enonce: T`Soit $f$ continue en $(a,b)$. Si $x(t)\to a$ et $y(t)\to b$ quand $t\to t_0$, alors $f(x(t),y(t))\to f(a,b)$.`,
      note: T`On s'en sert à l'envers : si deux chemins donnent deux limites différentes, $f$ n'est pas continue.`,
      demo: [
        [T`Quelle est la distance entre $(x(t),y(t))$ et $(a,b)$ ? Quelle est sa limite ?`, T`$\sqrt{(x(t)-a)^2+(y(t)-b)^2}\to0$.`, T`La distance de $(x(t),y(t))$ à $(a,b)$ est $\sqrt{(x(t)-a)^2+(y(t)-b)^2}$. Elle tend vers $0$ quand $t\to t_0$.`],
        [T`Soit $\varepsilon>0$. Utilise le $\delta$ de la définition.`, T`Pour $t$ assez proche de $t_0$, cette distance est au plus $\delta$, donc l'écart entre $f(x(t),y(t))$ et $f(a,b)$ est au plus $\varepsilon$.`, T`Soit $\varepsilon>0$, et $\delta$ donné par la continuité de $f$ en $(a,b)$. Pour $t$ assez proche de $t_0$, cette distance est au plus $\delta$, donc $|f(x(t),y(t))-f(a,b)|\leqslant\varepsilon$. C'est la limite annoncée.`]
      ] },
    { type: "methode", titre: "Continue en (0,0), ou pas ?",
      texte: T`Pour montrer la continuité, on majore $|f(x,y)-f(0,0)|$ par une quantité qui tend vers $0$. On utilise $|x|\leqslant\|(x,y)\|$ et $|y|\leqslant\|(x,y)\|$. Pour montrer le contraire, on cherche deux chemins.`,
      exemple: T`$f(x,y)=\frac{x^2y}{x^2+y^2}$ et $g(x,y)=\frac{xy}{x^2+y^2}$, avec $f(0,0)=g(0,0)=0$.`,
      etapes: [
        ["Majorer f", T`$0\leqslant\frac{x^2}{x^2+y^2}\leqslant1$, donc $|f(x,y)|\leqslant|y|\leqslant\|(x,y)\|$ : $f$ est continue en $(0,0)$.`],
        ["Un chemin pour g", T`Sur l'axe des abscisses, $g(t,0)=0$.`],
        ["Un autre chemin", T`Sur la droite $y=x$, $g(t,t)=\frac12$ pour $t\neq0$. Les limites sont différentes : $g$ n'est pas continue en $(0,0)$.`]
      ] },
    { type: "pieges", items: [
      ["Se contenter des droites", T`Même si toutes les droites donnent la même limite, une parabole peut en donner une autre. Pour prouver la continuité, il faut majorer.`],
      ["Oublier le bord", T`Le disque $x^2+y^2\leqslant1$ n'est pas un ouvert : autour de $(1,0)$, toute boule sort du disque.`],
      ["Diviser par zéro", T`Un quotient est continu là où le dénominateur ne s'annule pas. Le point $(0,0)$ se traite à part.`]
    ] }
  ],
  atoi: T`Soit $f(x,y)=\frac{x^2y}{x^4+y^2}$ si $(x,y)\neq(0,0)$, et $f(0,0)=0$. Montre que $f$ tend vers $0$ le long de toute droite passant par $(0,0)$. Que vaut $f$ sur la parabole $y=x^2$ ? Conclus.`
},
/* ================================================================== 19.3 */
{
  id: "derivees-partielles", num: "19.3", titre: "Dérivées partielles", court: "Dérivées partielles", duree: 35,
  accroche: T`Pour dériver une fonction de deux variables, on en immobilise une. Il reste une fonction d'une seule variable, et tu sais faire.`,
  avant: [["Calculer une dérivée", "derivees"], ["Dériver une fonction composée", "derivee-composee"]],
  vignette: "coupefig",
  blocs: [
    { type: "def", titre: "Dérivées partielles", figure: "coupefig",
      texte: T`Soit $f$ définie sur un ouvert $U$ et $(a,b)\in U$. On fixe la seconde variable. La <strong>dérivée partielle</strong> de $f$ par rapport à $x$ en $(a,b)$ est, si elle existe, la dérivée en $a$ de $t\mapsto f(t,b)$ :`,
      formule: T`\frac{\partial f}{\partial x}(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h}`,
      suite: T`De même, $\frac{\partial f}{\partial y}(a,b)$ est la dérivée en $b$ de $t\mapsto f(a,t)$.` },
    { type: "prop", titre: "Règles de calcul", items: [
      T`Pour calculer $\frac{\partial f}{\partial x}$, on traite $y$ comme une constante. Exemple : si $f(x,y)=x^2y^3$, $\frac{\partial f}{\partial x}(x,y)=2xy^3$ et $\frac{\partial f}{\partial y}(x,y)=3x^2y^2$.`,
      T`Sommes, produits, quotients : les règles habituelles s'appliquent.`,
      T`Composée : $\frac{\partial}{\partial x}\big(\varphi(f(x,y))\big)=\varphi'(f(x,y))\,\frac{\partial f}{\partial x}(x,y)$. Exemple : $\frac{\partial}{\partial x}e^{xy}=y\,e^{xy}$.`
    ] },
    { type: "def", titre: "Classe C¹",
      texte: T`$f$ est de <strong>classe</strong> $\mathcal{C}^1$ sur l'ouvert $U$ si ses deux dérivées partielles existent en tout point de $U$ et sont <strong>continues</strong> sur $U$.`,
      suite: T`Les fonctions polynomiales sont de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$. Sommes, produits, quotients et composées de fonctions de classe $\mathcal{C}^1$ le sont encore, là où ils sont définis.` },
    { type: "thm", titre: "Des dérivées partielles ne suffisent pas", colle: "une fonction peut avoir des dérivées partielles en un point sans y être continue",
      enonce: T`Soit $f(x,y)=\frac{xy}{x^2+y^2}$ si $(x,y)\neq(0,0)$, et $f(0,0)=0$. Alors $f$ a des dérivées partielles en $(0,0)$, mais elle n'est pas continue en $(0,0)$.`,
      note: T`Les dérivées partielles ne regardent que deux directions. La classe $\mathcal{C}^1$, elle, entraîne la continuité : fiche 19.4.`,
      demo: [
        [T`Calcule $f(h,0)$ et $f(0,h)$ pour $h\neq0$.`, T`Les deux sont nuls : le numérateur est $0$.`, T`Pour $h\neq0$, $f(h,0)=0$ et $f(0,h)=0$.`],
        [T`Que valent les deux taux d'accroissement en $(0,0)$ ?`, T`Ils sont nuls : $\frac{\partial f}{\partial x}(0,0)=\frac{\partial f}{\partial y}(0,0)=0$.`, T`Les taux $\frac{f(h,0)-f(0,0)}{h}$ et $\frac{f(0,h)-f(0,0)}{h}$ sont nuls : $\frac{\partial f}{\partial x}(0,0)=\frac{\partial f}{\partial y}(0,0)=0$.`],
        [T`Et sur la droite $y=x$ ?`, T`$f(t,t)=\frac12$ pour $t\neq0$, qui ne tend pas vers $f(0,0)=0$.`, T`Mais $f(t,t)=\frac{t^2}{2t^2}=\frac12$ pour $t\neq0$ : cette valeur ne tend pas vers $f(0,0)$. $f$ n'est pas continue en $(0,0)$.`]
      ] },
    { type: "methode", titre: "Calculer deux dérivées partielles",
      texte: T`On dérive deux fois séparément. Avant chaque calcul, on dit à voix haute quelle lettre est la variable, et laquelle est une constante.`,
      exemple: T`$f(x,y)=x^2e^{xy}$ sur $\mathbb{R}^2$.`,
      etapes: [
        [T`Par rapport à $x$`, T`C'est un produit : $\frac{\partial f}{\partial x}(x,y)=2x\,e^{xy}+x^2\times y\,e^{xy}=(2x+x^2y)\,e^{xy}$.`],
        [T`Par rapport à $y$`, T`$x^2$ est une constante : $\frac{\partial f}{\partial y}(x,y)=x^2\times x\,e^{xy}=x^3e^{xy}$.`],
        ["Classe", T`$f$ est un produit et une composée de fonctions de classe $\mathcal{C}^1$ : elle est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier la dérivée de l'intérieur`, T`$\frac{\partial}{\partial x}\sin(xy)=y\cos(xy)$. Le facteur $y$ vient de la dérivée de $xy$ par rapport à $x$.`],
      [T`Écrire $f'(x,y)$`, T`Il y a deux dérivées partielles : il faut toujours préciser laquelle.`],
      ["Appliquer la formule au mauvais endroit", T`En un point où $f$ est définie à part, on revient au taux d'accroissement.`]
    ] }
  ],
  atoi: T`Soit $f(x,y)=x^y$, pour $x>1$ et $y>0$. Calcule ses deux dérivées partielles, puis montre que $\frac xy\,\frac{\partial f}{\partial x}(x,y)+\frac{1}{\ln x}\,\frac{\partial f}{\partial y}(x,y)=2f(x,y)$.`
},
/* ================================================================== 19.4 */
{
  id: "plan-tangent", num: "19.4", titre: "Développement limité et plan tangent", court: "Plan tangent", duree: 35,
  accroche: T`De très près, une courbe ressemble à sa tangente. De très près, une surface ressemble à un plan. C'est pour cela que la Terre nous paraît plate.`,
  avant: [["Nombre dérivé et tangente", "nombre-derive"], ["Plans de l'espace", "plans-espace"]],
  vignette: "tangentfig",
  blocs: [
    { type: "thm", titre: "Développement limité à l'ordre 1",
      enonce: T`Soit $f$ de classe $\mathcal{C}^1$ sur un ouvert $U$, et $(a,b)\in U$. Quand $(h,k)\to(0,0)$, $f(a+h,b+k)=f(a,b)+h\,\frac{\partial f}{\partial x}(a,b)+k\,\frac{\partial f}{\partial y}(a,b)+o(\|(h,k)\|)$.`,
      note: T`La démonstration est hors programme : ce résultat est admis. $o(\|(h,k)\|)$ désigne une quantité négligeable devant la distance $\sqrt{h^2+k^2}$.` },
    { type: "def", titre: "Plan tangent", figure: "tangentfig",
      texte: T`En négligeant le reste, on remplace $f$ par une fonction affine. Le <strong>plan tangent</strong> à la surface de $f$ au point $(a,b)$ a pour équation`,
      formule: T`z=f(a,b)+(x-a)\,\frac{\partial f}{\partial x}(a,b)+(y-b)\,\frac{\partial f}{\partial y}(a,b)`,
      suite: T`Il contient les tangentes aux deux courbes de coupe, $x\mapsto f(x,b)$ et $y\mapsto f(a,y)$.` },
    { type: "thm", titre: "De classe C¹, donc continue", colle: T`une fonction de classe $\mathcal{C}^1$ sur un ouvert y est continue`,
      enonce: T`Si $f$ est de classe $\mathcal{C}^1$ sur un ouvert $U$, alors $f$ est continue sur $U$.`,
      demo: [
        [T`Écris $f(a+h,b+k)-f(a,b)$ avec le développement limité.`, T`$hp+kq+o(\|(h,k)\|)$, où $p$ et $q$ sont les deux dérivées partielles en $(a,b)$.`, T`Soit $(a,b)\in U$, $p=\frac{\partial f}{\partial x}(a,b)$ et $q=\frac{\partial f}{\partial y}(a,b)$. Alors $f(a+h,b+k)-f(a,b)=hp+kq+o(\|(h,k)\|)$.`],
        [T`Majore $|hp+kq|$ avec la distance $\|(h,k)\|$.`, T`$|h|\leqslant\|(h,k)\|$ et $|k|\leqslant\|(h,k)\|$, donc $|hp+kq|\leqslant(|p|+|q|)\,\|(h,k)\|$.`, T`Comme $|h|\leqslant\|(h,k)\|$ et $|k|\leqslant\|(h,k)\|$, on a $|hp+kq|\leqslant(|p|+|q|)\,\|(h,k)\|$.`],
        [T`Conclus.`, T`Tout tend vers $0$ quand $\|(h,k)\|\to0$ : $f$ est continue en $(a,b)$.`, T`Les deux termes tendent vers $0$ quand $\|(h,k)\|\to0$, donc $f(a+h,b+k)\to f(a,b)$ : $f$ est continue en tout point $(a,b)$ de $U$.`]
      ] },
    { type: "methode", titre: "Calculer de tête une valeur approchée",
      texte: T`On choisit un point voisin où tout est simple, et on ajoute les deux corrections.`,
      exemple: T`Une valeur approchée de $3{,}02^2\times1{,}99$.`,
      etapes: [
        ["Choisir", T`$f(x,y)=x^2y$ au voisinage de $(3,2)$, avec $h=0{,}02$ et $k=-0{,}01$.`],
        ["Dériver", T`$\frac{\partial f}{\partial x}(x,y)=2xy$ et $\frac{\partial f}{\partial y}(x,y)=x^2$, soit $12$ et $9$ au point $(3,2)$.`],
        ["Corriger", T`$18+0{,}02\times12-0{,}01\times9=18{,}15$. La valeur exacte est $18{,}149\,596$.`]
      ] },
    { type: "pieges", items: [
      ["Laisser des variables dans les pentes", T`Les dérivées partielles sont calculées au point $(a,b)$ : ce sont des nombres. Sinon, l'équation n'est pas celle d'un plan.`],
      [T`Oublier $f(a,b)$`, T`Le plan tangent passe par le point de la surface : en $(a,b)$, on doit retrouver $z=f(a,b)$.`],
      ["Croire qu'il ne traverse pas la surface", T`Pour $f(x,y)=x^2-y^2$, le plan tangent en $(0,0)$ est $z=0$, et la surface passe de part et d'autre.`]
    ] }
  ],
  atoi: T`Soit $f(x,y)=\sqrt{x^2+y^2}$, sur $\mathbb{R}^2$ privé de $(0,0)$. Donne l'équation du plan tangent au point $(a,b)$, et montre qu'il passe toujours par l'origine de l'espace. Quelle est cette surface ?`
},
/* ================================================================== 19.5 */
{
  id: "gradient", num: "19.5", titre: "Gradient", court: "Gradient", duree: 35,
  accroche: T`Sur une pente, l'eau ne descend pas au hasard : elle prend la direction la plus raide. Un seul vecteur, posé sur la carte, donne cette direction et la valeur de la pente.`,
  avant: [["Produit scalaire", "produit-scalaire"], ["Vecteurs", "vecteurs"]],
  vignette: "gradientfig",
  blocs: [
    { type: "def", titre: "Gradient", figure: "gradientfig",
      texte: T`Soit $f$ de classe $\mathcal{C}^1$ sur un ouvert $U$ et $A\in U$. Le <strong>gradient</strong> de $f$ en $A$ est le vecteur du plan`,
      formule: T`\nabla f(A)=\Big(\frac{\partial f}{\partial x}(A)\,,\,\frac{\partial f}{\partial y}(A)\Big)`,
      suite: T`Avec le produit scalaire canonique, le développement limité s'écrit $f(A+u)=f(A)+\langle\nabla f(A),u\rangle+o(\|u\|)$.` },
    { type: "def", titre: "Dérivée selon un vecteur",
      texte: T`Soit $u$ un vecteur du plan. La <strong>dérivée de $f$ en $A$ selon $u$</strong> est la dérivée en $0$ de $t\mapsto f(A+tu)$ :`,
      formule: T`D_uf(A)=\lim_{t\to0}\frac{f(A+tu)-f(A)}{t}`,
      suite: T`Si $\|u\|=1$, c'est la pente de la surface quand on marche dans la direction de $u$. Avec $u=(1,0)$, on retrouve $\frac{\partial f}{\partial x}(A)$.` },
    { type: "thm", titre: "Une formule pour toutes les directions", colle: T`si $f$ est de classe $\mathcal{C}^1$, alors $D_uf(A)=\langle\nabla f(A),u\rangle$`,
      enonce: T`Si $f$ est de classe $\mathcal{C}^1$, alors $D_uf(A)=\langle\nabla f(A),u\rangle$ pour tout vecteur $u$.`,
      demo: [
        [T`Écris le développement limité de $f(A+tu)$ quand $t\to0$.`, T`$f(A+tu)=f(A)+\langle\nabla f(A),tu\rangle+o(\|tu\|)$.`, T`Quand $t\to0$, $tu\to(0,0)$, donc $f(A+tu)=f(A)+t\,\langle\nabla f(A),u\rangle+o(\|tu\|)$.`],
        [T`Que devient le reste quand on divise par $t$ ?`, T`$\|tu\|=|t|\,\|u\|$ : le reste est un $o(t)$, et le quotient tend vers $0$.`, T`Comme $\|tu\|=|t|\,\|u\|$, le reste est un $o(t)$. On divise par $t$ et on fait tendre $t$ vers $0$ : $D_uf(A)=\langle\nabla f(A),u\rangle$.`]
      ] },
    { type: "thm", titre: "La plus grande pente", colle: T`si $\nabla f(A)\neq0$, le gradient donne la direction de plus forte croissance de $f$, et sa norme est la pente dans cette direction`,
      enonce: T`On suppose $\nabla f(A)\neq0$. Parmi les vecteurs $u$ de norme $1$, $D_uf(A)$ est maximale quand $u$ est dirigé dans le sens de $\nabla f(A)$, et elle vaut alors $\|\nabla f(A)\|$.`,
      note: T`Dans le sens opposé, la pente est minimale : $-\|\nabla f(A)\|$. Perpendiculairement au gradient, elle est nulle.`,
      demo: [
        [T`Majore $\langle\nabla f(A),u\rangle$ quand $\|u\|=1$.`, T`D'après Cauchy-Schwarz, $\langle\nabla f(A),u\rangle\leqslant\|\nabla f(A)\|\,\|u\|=\|\nabla f(A)\|$.`, T`Soit $u$ de norme $1$. D'après l'inégalité de Cauchy-Schwarz, $D_uf(A)=\langle\nabla f(A),u\rangle\leqslant\|\nabla f(A)\|\,\|u\|=\|\nabla f(A)\|$.`],
        [T`Quand y a-t-il égalité ?`, T`Quand $u$ est un multiple positif de $\nabla f(A)$. Comme $\|u\|=1$, $u=\frac{\nabla f(A)}{\|\nabla f(A)\|}$.`, T`Il y a égalité si et seulement si $u$ est un multiple positif de $\nabla f(A)$, c'est-à-dire $u=\frac{\nabla f(A)}{\|\nabla f(A)\|}$, puisque $\|u\|=1$.`]
      ] },
    { type: "prop", titre: "Calculer avec des gradients", items: [
      T`$\nabla(\lambda f+\mu g)=\lambda\nabla f+\mu\nabla g$.`,
      T`$\nabla(fg)=f\,\nabla g+g\,\nabla f$.`,
      T`$\nabla(\varphi\circ f)=(\varphi'\circ f)\,\nabla f$, si $\varphi$ est une fonction d'une variable.`
    ] },
    { type: "methode", titre: "Trouver une pente",
      texte: T`On calcule le gradient au point donné. On remplace la direction par un vecteur de norme $1$. On termine par un produit scalaire.`,
      exemple: T`$f(x,y)=x^2+xy$. Quelle est la pente en $A=(1,2)$, dans la direction du vecteur $(3,4)$ ?`,
      etapes: [
        ["Gradient", T`$\nabla f(x,y)=(2x+y\,,\,x)$, donc $\nabla f(A)=(4,1)$.`],
        ["Direction", T`$\|(3,4)\|=5$ : on prend $u=\Big(\frac35,\frac45\Big)$.`],
        ["Produit scalaire", T`$4\times\frac35+1\times\frac45=\frac{16}{5}$. La plus grande pente possible est $\|\nabla f(A)\|=\sqrt{17}\approx4{,}12$.`]
      ] },
    { type: "pieges", items: [
      ["Dessiner le gradient sur la surface", T`C'est un vecteur du plan $(x,y)$ : une flèche sur la carte, pas sur la montagne.`],
      ["Oublier de normer la direction", T`Avec $u=(3,4)$ au lieu de $\Big(\frac35,\frac45\Big)$, la pente trouvée est cinq fois trop grande.`],
      ["Croire qu'il montre le sommet", T`Il donne la direction la plus raide à l'endroit où l'on est. En général, ce n'est pas celle du sommet.`]
    ] }
  ],
  atoi: T`En un point $A$, on sait que $\nabla f(A)=(3,4)$. Dans quelles directions la pente est-elle nulle ? Quel angle faut-il faire avec le gradient pour que la pente soit la moitié de la pente maximale ?`
},
/* ================================================================== 19.6 */
{
  id: "regle-chaine", num: "19.6", titre: "Dériver le long d'un chemin", court: "Règle de la chaîne", duree: 40,
  accroche: T`Un randonneur suit un sentier. À quelle vitesse son altitude change-t-elle ? Tout dépend du relief et de sa façon de marcher. La règle de la chaîne combine les deux.`,
  avant: [["Dériver une fonction composée", "derivee-composee"], ["Produit scalaire", "produit-scalaire"]],
  vignette: "cheminfig",
  blocs: [
    { type: "def", titre: "Arc et vecteur vitesse", figure: "cheminfig",
      texte: T`Soit $x$ et $y$ deux fonctions de classe $\mathcal{C}^1$ sur un intervalle $I$. L'application $\gamma:t\mapsto(x(t),y(t))$ est un <strong>arc</strong> de classe $\mathcal{C}^1$, et son vecteur vitesse est`,
      formule: T`\gamma'(t)=(x'(t),y'(t))`,
      suite: T`S'il n'est pas nul, il dirige la tangente à la trajectoire.` },
    { type: "thm", titre: "Règle de la chaîne", colle: T`si $f$ et $\gamma$ sont de classe $\mathcal{C}^1$, alors $(f\circ\gamma)'(t)=\langle\nabla f(\gamma(t)),\gamma'(t)\rangle$`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^1$ sur un ouvert $U$, et $\gamma=(x,y)$ un arc de classe $\mathcal{C}^1$ à valeurs dans $U$. Alors $g:t\mapsto f(x(t),y(t))$ est de classe $\mathcal{C}^1$, et $g'(t)=\langle\nabla f(\gamma(t)),\gamma'(t)\rangle$.`,
      note: T`Autrement dit, $g'(t)=x'(t)\,\frac{\partial f}{\partial x}(\gamma(t))+y'(t)\,\frac{\partial f}{\partial y}(\gamma(t))$.`,
      demo: [
        [T`Soit $u=\gamma(t+s)-\gamma(t)$. Donne son développement limité quand $s\to0$.`, T`$u=s\,\gamma'(t)+o(s)$, coordonnée par coordonnée.`, T`Soit $t\in I$ et $u=\gamma(t+s)-\gamma(t)$. Comme $x$ et $y$ sont dérivables, $u=s\,\gamma'(t)+o(s)$ quand $s\to0$.`],
        [T`Applique le développement limité de $f$ en $\gamma(t)$.`, T`$g(t+s)=f(\gamma(t)+u)=g(t)+\langle\nabla f(\gamma(t)),u\rangle+o(\|u\|)$.`, T`Le développement limité de $f$ en $\gamma(t)$ donne $g(t+s)=g(t)+\langle\nabla f(\gamma(t)),u\rangle+o(\|u\|)$.`],
        [T`Remplace $u$. Que devient $o(\|u\|)$ ?`, T`$\|u\|$ est au plus de l'ordre de $|s|$, donc $o(\|u\|)=o(s)$ : $g(t+s)=g(t)+s\,\langle\nabla f(\gamma(t)),\gamma'(t)\rangle+o(s)$.`, T`Or $\|u\|=O(s)$, donc $g(t+s)=g(t)+s\,\langle\nabla f(\gamma(t)),\gamma'(t)\rangle+o(s)$.`],
        [T`Conclus. Pourquoi $g'$ est-elle continue ?`, T`On lit $g'(t)$ devant $s$. Elle est construite avec des fonctions continues.`, T`Donc $g$ est dérivable, avec la formule annoncée. $g'$ est faite de sommes, produits et composées de fonctions continues : $g$ est de classe $\mathcal{C}^1$.`]
      ] },
    { type: "thm", titre: "Le gradient est orthogonal aux lignes de niveau", colle: "le gradient est orthogonal aux lignes de niveau",
      enonce: T`Soit $\gamma$ un arc de classe $\mathcal{C}^1$ tracé sur une ligne de niveau de $f$. Alors, pour tout $t$, $\nabla f(\gamma(t))$ est orthogonal à $\gamma'(t)$.`,
      demo: [
        [T`Que peut-on dire de $t\mapsto f(\gamma(t))$ ?`, T`Elle est constante, égale à $k$ : sa dérivée est nulle.`, T`L'arc $\gamma$ est tracé sur la ligne de niveau $k$ : $f(\gamma(t))=k$ pour tout $t$. Cette fonction est constante, donc sa dérivée est nulle.`],
        [T`Écris cette dérivée avec la règle de la chaîne.`, T`$\langle\nabla f(\gamma(t)),\gamma'(t)\rangle=0$ : les deux vecteurs sont orthogonaux.`, T`D'après la règle de la chaîne, $\langle\nabla f(\gamma(t)),\gamma'(t)\rangle=0$ : les deux vecteurs sont orthogonaux.`]
      ] },
    { type: "thm", titre: "Gradient nul partout", colle: T`une fonction de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ dont le gradient est nul partout est constante`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$. Si $\nabla f(M)=0$ pour tout $M$, alors $f$ est constante.`,
      demo: [
        [T`Relie l'origine à un point $A=(a,b)$ par un segment.`, T`$\gamma(t)=(ta,tb)$, pour $t\in[0\,;\,1]$. On pose $g(t)=f(ta,tb)$.`, T`Soit $A=(a,b)$, et $g(t)=f(ta,tb)$ pour $t\in[0\,;\,1]$.`],
        [T`Dérive $g$ et conclus.`, T`$g'(t)=\langle\nabla f(ta,tb),(a,b)\rangle=0$ : $g(1)=g(0)$, donc $f(A)=f(0,0)$.`, T`D'après la règle de la chaîne, $g'(t)=\langle\nabla f(ta,tb),(a,b)\rangle=0$. Donc $g$ est constante, et $f(A)=g(1)=g(0)=f(0,0)$. C'est vrai pour tout point $A$.`]
      ] },
    { type: "methode", titre: "Tangente à une ligne de niveau",
      texte: T`Le gradient, s'il n'est pas nul, est un vecteur normal à la tangente. On n'a pas besoin d'exprimer $y$ en fonction de $x$.`,
      exemple: T`Tangente en $(1,1)$ à la courbe d'équation $x^2+xy+y^2=3$.`,
      etapes: [
        ["Vérifier", T`$1+1+1=3$ : le point est bien sur la ligne de niveau $3$ de $f(x,y)=x^2+xy+y^2$.`],
        ["Gradient", T`$\nabla f(x,y)=(2x+y\,,\,x+2y)$, donc $\nabla f(1,1)=(3,3)$.`],
        ["Équation", T`$3(x-1)+3(y-1)=0$, soit $x+y=2$.`]
      ] },
    { type: "pieges", items: [
      ["Évaluer au mauvais endroit", T`Les dérivées partielles de $f$ se calculent au point $\gamma(t)$, pas au point $t$, qui n'est qu'un nombre.`],
      [T`Oublier un des deux termes`, T`Même si $y$ s'écrit en fonction de $x$, $f(x,y(x))$ dépend de $x$ deux fois : sa dérivée a deux termes.`],
      ["Une tangente avec un gradient nul", T`Si $\nabla f(A)=0$, la méthode ne donne rien : la ligne de niveau peut former un croisement, comme $x^2-y^2=0$ en $(0,0)$.`]
    ] }
  ],
  atoi: T`Soit $n\in\mathbb{N}$ et $f$ de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ telle que $f(tx,ty)=t^nf(x,y)$ pour tout réel $t>0$. Montre que $x\,\frac{\partial f}{\partial x}(x,y)+y\,\frac{\partial f}{\partial y}(x,y)=n\,f(x,y)$. Dérive par rapport à $t$, puis prends $t=1$.`
},
/* ================================================================== 19.7 */
{
  id: "changer-variables", num: "19.7", titre: "Changer de variables", court: "Changer de variables", duree: 40,
  accroche: T`Un radar ne donne pas une position par ses coordonnées $x$ et $y$, mais par une distance et un angle. Comment traduire les dérivées partielles d'un langage dans l'autre ?`,
  avant: [["Trigonométrie", "trigonometrie"], ["Dériver une fonction composée", "derivee-composee"]],
  vignette: "polairefig",
  blocs: [
    { type: "thm", titre: "Dérivées partielles d'une composée", colle: T`si $g(u,v)=f(\varphi(u,v),\psi(u,v))$, alors $\frac{\partial g}{\partial u}=\frac{\partial\varphi}{\partial u}\times\frac{\partial f}{\partial x}(\varphi,\psi)+\frac{\partial\psi}{\partial u}\times\frac{\partial f}{\partial y}(\varphi,\psi)$`,
      enonce: T`Soit $f$, $\varphi$ et $\psi$ de classe $\mathcal{C}^1$ sur des ouverts, avec $(\varphi(u,v),\psi(u,v))$ dans l'ouvert de $f$. Alors $g:(u,v)\mapsto f(\varphi(u,v),\psi(u,v))$ est de classe $\mathcal{C}^1$, et $\frac{\partial g}{\partial u}=\frac{\partial\varphi}{\partial u}\times\frac{\partial f}{\partial x}(\varphi,\psi)+\frac{\partial\psi}{\partial u}\times\frac{\partial f}{\partial y}(\varphi,\psi)$.`,
      note: T`Les fonctions $\varphi$, $\psi$ et leurs dérivées sont prises en $(u,v)$. On obtient $\frac{\partial g}{\partial v}$ en remplaçant $\partial u$ par $\partial v$.`,
      demo: [
        [T`Fixe $v$. Quel arc obtient-on quand $u$ varie ?`, T`$\gamma(u)=(\varphi(u,v),\psi(u,v))$, dont le vecteur vitesse est formé des dérivées partielles par rapport à $u$.`, T`On fixe $v$. L'arc $\gamma:u\mapsto(\varphi(u,v),\psi(u,v))$ est de classe $\mathcal{C}^1$, de vecteur vitesse $\Big(\frac{\partial\varphi}{\partial u}(u,v)\,,\,\frac{\partial\psi}{\partial u}(u,v)\Big)$.`],
        [T`Applique la règle de la chaîne à $u\mapsto f(\gamma(u))$.`, T`Sa dérivée est $\frac{\partial g}{\partial u}(u,v)$, et c'est la formule annoncée.`, T`La dérivée de $u\mapsto f(\gamma(u))$ est $\frac{\partial g}{\partial u}(u,v)$. La règle de la chaîne donne la formule annoncée. On procède de même pour $v$.`],
        [T`Pourquoi $g$ est-elle de classe $\mathcal{C}^1$ ?`, T`Ses deux dérivées partielles sont faites de fonctions continues.`, T`Les deux dérivées partielles de $g$ sont des sommes, produits et composées de fonctions continues : $g$ est de classe $\mathcal{C}^1$.`]
      ] },
    { type: "def", titre: "Passage en coordonnées polaires", figure: "polairefig",
      texte: T`On repère un point par sa distance $r>0$ à l'origine et par un angle $\theta$ : $x=r\cos\theta$ et $y=r\sin\theta$. À une fonction $f$ de $(x,y)$, on associe`,
      formule: T`g(r,\theta)=f(r\cos\theta\,,\,r\sin\theta)`,
      suite: T`$f$ et $g$ donnent la même altitude, avec deux façons de repérer le point.` },
    { type: "thm", titre: "Le gradient en polaires", colle: T`si $g(r,\theta)=f(r\cos\theta,r\sin\theta)$, alors $\|\nabla f\|^2=\Big(\frac{\partial g}{\partial r}\Big)^2+\frac{1}{r^2}\Big(\frac{\partial g}{\partial\theta}\Big)^2$`,
      enonce: T`Au point $M$ de coordonnées polaires $(r,\theta)$, avec $r>0$ : $\frac{\partial g}{\partial r}=\cos\theta\,\frac{\partial f}{\partial x}(M)+\sin\theta\,\frac{\partial f}{\partial y}(M)$ et $\frac{\partial g}{\partial\theta}=-r\sin\theta\,\frac{\partial f}{\partial x}(M)+r\cos\theta\,\frac{\partial f}{\partial y}(M)$. De plus, $\|\nabla f(M)\|^2=\Big(\frac{\partial g}{\partial r}\Big)^2+\frac{1}{r^2}\Big(\frac{\partial g}{\partial\theta}\Big)^2$.`,
      demo: [
        [T`Dérive $r\cos\theta$ et $r\sin\theta$ par rapport à $r$, puis à $\theta$.`, T`Par rapport à $r$ : $\cos\theta$ et $\sin\theta$. Par rapport à $\theta$ : $-r\sin\theta$ et $r\cos\theta$.`, T`Les dérivées partielles de $r\cos\theta$ et de $r\sin\theta$ sont $\cos\theta$ et $\sin\theta$ par rapport à $r$, puis $-r\sin\theta$ et $r\cos\theta$ par rapport à $\theta$. Le théorème précédent donne les deux premières formules.`],
        [T`Soit $p$ et $q$ les dérivées partielles de $f$ en $M$. Développe $(p\cos\theta+q\sin\theta)^2+(-p\sin\theta+q\cos\theta)^2$.`, T`Les doubles produits se compensent. Il reste $p^2+q^2$, car $\cos^2\theta+\sin^2\theta=1$.`, T`Soit $p$ et $q$ les dérivées partielles de $f$ en $M$. $\Big(\frac{\partial g}{\partial r}\Big)^2+\frac{1}{r^2}\Big(\frac{\partial g}{\partial\theta}\Big)^2$ vaut $(p\cos\theta+q\sin\theta)^2+(-p\sin\theta+q\cos\theta)^2$. Les doubles produits se compensent, et il reste $p^2+q^2=\|\nabla f(M)\|^2$.`]
      ] },
    { type: "methode", titre: "Trouver toutes les fonctions qui vérifient une équation",
      texte: T`Un bon changement de variables fait disparaître une des deux dérivées partielles. Il est donné par l'énoncé.`,
      exemple: T`Trouver les fonctions $f$ de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ telles que $\frac{\partial f}{\partial x}=\frac{\partial f}{\partial y}$, avec $u=x+y$ et $v=x-y$.`,
      etapes: [
        ["Poser", T`$f(x,y)=g(x+y\,,\,x-y)$, où $g(u,v)=f\Big(\frac{u+v}{2}\,,\,\frac{u-v}{2}\Big)$ est de classe $\mathcal{C}^1$.`],
        ["Dériver", T`$\frac{\partial f}{\partial x}=\frac{\partial g}{\partial u}+\frac{\partial g}{\partial v}$ et $\frac{\partial f}{\partial y}=\frac{\partial g}{\partial u}-\frac{\partial g}{\partial v}$.`],
        ["Simplifier", T`L'équation devient $2\,\frac{\partial g}{\partial v}=0$ : $g$ ne dépend pas de $v$.`],
        ["Conclure", T`$f(x,y)=\varphi(x+y)$, où $\varphi$ est une fonction d'une variable, de classe $\mathcal{C}^1$. Réciproquement, ces fonctions conviennent.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier le facteur $r$`, T`Quand $\theta$ augmente, le point se déplace sur un cercle de rayon $r$ : plus il est loin, plus il va vite.`],
      ["Mélanger les deux fonctions", T`$\frac{\partial f}{\partial x}$ se calcule au point $(r\cos\theta,r\sin\theta)$, et $\frac{\partial g}{\partial r}$ au point $(r,\theta)$.`],
      ["Conclure à une constante", T`Si $\frac{\partial g}{\partial v}=0$ partout, $g$ n'est pas forcément constante : c'est une fonction de $u$ seul.`]
    ] }
  ],
  atoi: T`Trouve les fonctions $f$ de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ privé de $(0,0)$ telles que $x\,\frac{\partial f}{\partial y}(x,y)-y\,\frac{\partial f}{\partial x}(x,y)=0$. Passe en coordonnées polaires : que reconnais-tu ?`
},
/* ================================================================== 19.8 */
{
  id: "points-critiques", num: "19.8", titre: "Extremums et points critiques", court: "Points critiques", duree: 35,
  accroche: T`Au sommet d'une colline, le sol est plat. Au fond d'une cuvette aussi. Pour trouver les extremums, on cherche donc d'abord les endroits plats.`,
  avant: [["Variations et dérivée", "variations-derivee"], ["Produit nul", "produit-nul"]],
  vignette: "critiquefig",
  blocs: [
    { type: "def", titre: "Extremums",
      texte: T`Soit $f$ définie sur une partie $D$ de $\mathbb{R}^2$ et $A\in D$. $f$ a un <strong>maximum global</strong> en $A$ si $f(M)\leqslant f(A)$ pour tout $M\in D$. Elle a un <strong>maximum local</strong> en $A$ si cette inégalité est vraie pour les points $M$ de $D$ assez proches de $A$.`,
      suite: T`Pour un <strong>minimum</strong>, on renverse l'inégalité. Un extremum est un maximum ou un minimum.` },
    { type: "def", titre: "Point critique", figure: "critiquefig",
      texte: T`Soit $f$ de classe $\mathcal{C}^1$ sur un ouvert $U$. Un point $A$ de $U$ est un <strong>point critique</strong> de $f$ si`,
      formule: T`\nabla f(A)=(0,0)`,
      suite: T`Le plan tangent y est horizontal.` },
    { type: "thm", titre: "Un extremum local est un point critique", colle: T`si $f$ est de classe $\mathcal{C}^1$ sur un ouvert $U$ et a un extremum local en $A\in U$, alors $A$ est un point critique de $f$`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^1$ sur un <strong>ouvert</strong> $U$. Si $f$ a un extremum local en un point $A$ de $U$, alors $\nabla f(A)=(0,0)$.`,
      note: T`La réciproque est fausse : $(0,0)$ est un point critique de $x^2-y^2$, sans être un extremum. C'est un <strong>col</strong>.`,
      demo: [
        [T`Soit $A=(a,b)$. Fixe la seconde variable. Que dire de $g(t)=f(t,b)$ en $a$ ?`, T`$g$ est définie autour de $a$, car $U$ est ouvert, et elle a un extremum local en $a$.`, T`Soit $A=(a,b)$ et $g(t)=f(t,b)$. Comme $U$ est ouvert, $g$ est définie sur un intervalle ouvert contenant $a$. Elle a un extremum local en $a$.`],
        [T`Quel théorème sur les fonctions d'une variable s'applique ?`, T`En un extremum local intérieur, la dérivée est nulle : $g'(a)=\frac{\partial f}{\partial x}(A)=0$.`, T`En un extremum local intérieur à l'intervalle, la dérivée d'une fonction dérivable est nulle : $g'(a)=\frac{\partial f}{\partial x}(A)=0$.`],
        [T`Et l'autre dérivée partielle ?`, T`Même raisonnement avec $t\mapsto f(a,t)$ : $\frac{\partial f}{\partial y}(A)=0$.`, T`Le même raisonnement avec $t\mapsto f(a,t)$ donne $\frac{\partial f}{\partial y}(A)=0$. Donc $\nabla f(A)=(0,0)$.`]
      ] },
    { type: "prop", titre: "Ce que le théorème dit, et ne dit pas", items: [
      T`Sur un ouvert, les extremums sont <strong>parmi</strong> les points critiques. Chercher les points critiques est la première étape.`,
      T`Si $f$ n'a aucun point critique sur l'ouvert $U$, elle n'y a aucun extremum.`,
      T`Sur une partie qui n'est pas ouverte, un extremum peut se trouver au bord, en un point qui n'est pas critique. On étudie alors le bord à part.`
    ] },
    { type: "methode", titre: "Chercher les points critiques",
      texte: T`On écrit les deux équations $\frac{\partial f}{\partial x}=0$ et $\frac{\partial f}{\partial y}=0$, et on résout ce système. Il n'est pas toujours linéaire : on procède par substitution ou par factorisation.`,
      exemple: T`Points critiques de $f(x,y)=x^3+y^3-3xy$.`,
      etapes: [
        ["Système", T`$3x^2-3y=0$ et $3y^2-3x=0$, soit $y=x^2$ et $x=y^2$.`],
        ["Substituer", T`$x=x^4$, donc $x(x^3-1)=0$ : $x=0$ ou $x=1$.`],
        ["Conclure", T`Avec $y=x^2$, on obtient deux points critiques : $(0,0)$ et $(1,1)$.`]
      ] },
    { type: "pieges", items: [
      ["Diviser par une inconnue", T`De $x\,y=x$, on déduit $x=0$ <strong>ou</strong> $y=1$. En divisant par $x$, on perd des solutions.`],
      ["Oublier que l'ensemble doit être ouvert", T`Sur le disque $x^2+y^2\leqslant1$, $(x,y)\mapsto x$ a son maximum en $(1,0)$, où son gradient vaut $(1,0)$.`],
      ["Conclure trop vite", T`« Point critique » ne veut pas dire « extremum ». La fiche 19.9 montre comment trancher.`]
    ] }
  ],
  atoi: T`Soit $f(x,y)=x+y$ sur le disque $x^2+y^2\leqslant1$. A-t-elle des points critiques à l'intérieur ? Où se trouvent son maximum et son minimum ? Pense à l'inégalité de Cauchy-Schwarz.`
},
/* ================================================================== 19.9 */
{
  id: "etudier-point-critique", num: "19.9", titre: "Étudier un point critique", court: "Nature d'un point critique", duree: 40,
  accroche: T`Creux, bosse ou col ? Pour le savoir, on se place au point critique et on regarde si l'altitude monte ou descend quand on s'en éloigne un peu, dans toutes les directions.`,
  avant: [["Forme canonique", "forme-canonique"], ["Signe d'un trinôme", "signe-trinome"]],
  vignette: "naturefig",
  blocs: [
    { type: "def", titre: "Regarder l'accroissement", figure: "naturefig",
      texte: T`Soit $A=(a,b)$ un point critique de $f$. Pour savoir si $f$ a un extremum en $A$, on étudie le <strong>signe</strong> de`,
      formule: T`\Delta(h,k)=f(a+h,b+k)-f(a,b)`,
      suite: T`Si $\Delta$ est positif pour tous les $(h,k)$ proches de $(0,0)$, c'est un minimum local. S'il est négatif, un maximum local. S'il prend les deux signes aussi près que l'on veut, il n'y a pas d'extremum. La figure montre $\Delta(h,k)=h^2+2\beta hk+k^2$.` },
    { type: "thm", titre: "Le cas du second degré", colle: T`l'étude du signe de $q(h,k)=\alpha h^2+2\beta hk+\gamma k^2$, selon le signe de $\alpha\gamma-\beta^2$`,
      enonce: T`Soit $q(h,k)=\alpha h^2+2\beta hk+\gamma k^2$. Si $\alpha\gamma-\beta^2>0$, alors, pour tout $(h,k)\neq(0,0)$, $q(h,k)$ n'est pas nul et a le signe de $\alpha$. Si $\alpha\gamma-\beta^2<0$, $q$ prend des valeurs strictement positives et des valeurs strictement négatives.`,
      note: T`Quand $f$ est un polynôme de degré $2$, $\Delta$ est exactement de cette forme en un point critique, et la conclusion est globale.`,
      demo: [
        [T`On suppose $\alpha\neq0$. Mets $\alpha\,q(h,k)$ sous forme canonique.`, T`$\alpha\,q(h,k)=(\alpha h+\beta k)^2+(\alpha\gamma-\beta^2)k^2$.`, T`On suppose d'abord $\alpha\neq0$. Alors $\alpha\,q(h,k)=(\alpha h+\beta k)^2+(\alpha\gamma-\beta^2)k^2$.`],
        [T`Cas $\alpha\gamma-\beta^2>0$ : pourquoi $\alpha\neq0$ ? Quand cette somme est-elle nulle ?`, T`Si $\alpha=0$, $\alpha\gamma-\beta^2=-\beta^2\leqslant0$. La somme de deux carrés n'est nulle que si $k=0$, puis $h=0$.`, T`Si $\alpha\gamma-\beta^2>0$, alors $\alpha\neq0$. Le second membre est positif, et nul seulement si $k=0$ et $\alpha h=0$, donc si $(h,k)=(0,0)$. Donc $q(h,k)$ a le signe de $\alpha$.`],
        [T`Cas $\alpha\gamma-\beta^2<0$, avec $\alpha\neq0$ : cherche deux points où $\alpha\,q$ a des signes opposés.`, T`$\alpha\,q(1,0)=\alpha^2>0$ et $\alpha\,q(-\beta,\alpha)=(\alpha\gamma-\beta^2)\alpha^2<0$.`, T`Si $\alpha\gamma-\beta^2<0$ et $\alpha\neq0$, $\alpha\,q(1,0)=\alpha^2>0$ et $\alpha\,q(-\beta,\alpha)=(\alpha\gamma-\beta^2)\alpha^2<0$ : $q$ prend les deux signes.`],
        [T`Et si $\alpha=0$ ?`, T`Alors $\beta\neq0$ et $q(h,1)=2\beta h+\gamma$ : cette fonction affine de $h$ prend les deux signes.`, T`Si $\alpha\gamma-\beta^2<0$ et $\alpha=0$, alors $\beta\neq0$ et $q(h,1)=2\beta h+\gamma$ : c'est une fonction affine non constante de $h$, qui prend les deux signes.`]
      ] },
    { type: "prop", titre: "Quatre façons de trancher", items: [
      T`<strong>Des carrés.</strong> On écrit $\Delta(h,k)$ comme une somme de carrés : c'est un minimum global.`,
      T`<strong>Deux chemins.</strong> Si $\Delta$ est positif sur l'un et négatif sur l'autre, aussi près que l'on veut, il n'y a pas d'extremum.`,
      T`<strong>Une majoration.</strong> Les termes de degré au moins $3$ sont petits devant ceux de degré $2$, près de $(0,0)$.`,
      T`<strong>Une seule variable.</strong> On fixe $x$, on minimise par rapport à $y$, puis on minimise le résultat par rapport à $x$.`
    ] },
    { type: "methode", titre: "Étudier tous les points critiques",
      texte: T`On traite chaque point critique à part, en se plaçant dessus avec $x=a+h$ et $y=b+k$.`,
      exemple: T`Nature des points critiques $(0,0)$ et $(1,1)$ de $f(x,y)=x^3+y^3-3xy$.`,
      etapes: [
        [T`En $(0,0)$`, T`$f(0,0)=0$ et $f(t,0)=t^3$, qui change de signe en $0$ : pas d'extremum.`],
        [T`En $(1,1)$, développer`, T`$f(1,1)=-1$ et $\Delta(h,k)=3(h^2-hk+k^2)+h^3+k^3$.`],
        ["Minorer le second degré", T`$h^2-hk+k^2\geqslant\frac12(h^2+k^2)$, car la différence est $\frac12(h-k)^2$.`],
        ["Conclure", T`Si $|h|\leqslant1$ et $|k|\leqslant1$, $h^3+k^3\geqslant-(h^2+k^2)$, donc $\Delta(h,k)\geqslant\frac12(h^2+k^2)\geqslant0$ : minimum local. Il n'est pas global, car $f(t,0)=t^3\to-\infty$ quand $t\to-\infty$.`]
      ] },
    { type: "pieges", items: [
      ["Ne tester que les axes", T`Pour $x^2+3xy+y^2$, les deux axes donnent des valeurs positives. Mais en $(t,-t)$, on trouve $-t^2$ : c'est un col.`],
      ["Confondre local et global", T`Un minimum local peut être battu très loin. Il faut un argument valable sur tout l'ensemble.`],
      ["Citer un théorème hors programme", T`Les dérivées d'ordre $2$ et la matrice hessienne sont vues en deuxième année. En première année, on étudie le signe de $\Delta$ directement.`]
    ] }
  ],
  atoi: T`Soit $f(x,y)=x^2+xy+y^2-3x$. Trouve son point critique, puis montre que $f$ y a un minimum global. Combien vaut-il ?`
}
];
