"use strict";
/* Fiches de cours du chapitre 33 (deuxième année) : calcul différentiel, optimisation. Format décrit en tête de cours-suites.js.
   Prolonge le chapitre 19 (deux variables) et emploie les chapitres 21, 23 et 28. Programmes de 2021. MP et MPI : les dix fiches ;
   PSI : 33.1, 33.3, 33.4, 33.6 à 33.9 ; PC : 33.1, 33.3, 33.4, 33.7 à 33.9 ; PT : 33.4 à 33.9 (la différentielle y est hors programme).
   Énoncés sans preuve : Schwarz, Taylor-Young à l'ordre 2, description des vecteurs tangents. Hors programme : différentielle seconde, fonctions implicites. */
const COURS_DIFFERENTIEL = [
/* ================================================================== 33.1 */
{
  id: "differentielle", num: "33.1", fil: ["mp", "pc", "psi"], titre: "La différentielle", court: "Différentielle", duree: 40,
  accroche: T`Regarde une carte de montagne, puis zoome. Les lignes de niveau se redressent, deviennent parallèles, et s'espacent régulièrement. De tout près, n'importe quel relief ressemble à une pente toute simple. Cette pente est une application linéaire : c'est la différentielle.`,
  avant: [["Développement limité et plan tangent", "plan-tangent"], ["Dérivées partielles", "derivees-partielles"], ["En dimension finie", "dimension-finie"]],
  vignette: "lineairefig",
  blocs: [
    { type: "def", titre: "Différentielle en un point", figure: "lineairefig",
      texte: T`Soit $f$ une fonction définie sur un ouvert $U$ de $\mathbb{R}^p$, à valeurs dans $\mathbb{R}^n$, et $a\in U$. $f$ est <strong>différentiable</strong> en $a$ s'il existe une application linéaire $L$ telle que, quand $h\to0$ :`,
      formule: T`f(a+h)=f(a)+L(h)+o(\|h\|)`,
      suite: T`$L$ est alors unique. On la note $\mathrm{d}f(a)$, et on écrit $\mathrm{d}f(a)\cdot h$ pour $L(h)$. Même définition entre deux espaces de dimension finie. Sur la figure, zoome : il ne reste que la partie linéaire.` },
    { type: "thm", titre: "Ce que donne la différentielle", colle: T`si $f$ est différentiable en $a$, elle est continue en $a$, et $\mathrm{d}f(a)\cdot v$ est la dérivée de $t\mapsto f(a+tv)$ en $0$`,
      enonce: T`Soit $f$ différentiable en $a$. Alors $f$ est continue en $a$. Pour tout vecteur $v$, $f$ a une dérivée en $a$ selon $v$, et $D_vf(a)=\mathrm{d}f(a)\cdot v$. En particulier, $\mathrm{d}f(a)$ est unique.`,
      demo: [
        [T`Pourquoi $f$ est-elle continue en $a$ ?`, T`$L$ est linéaire en dimension finie, donc continue : $L(h)\to0$ quand $h\to0$. Ainsi, $f(a+h)\to f(a)$.`],
        [T`Écris la définition avec $h=tv$, où $t$ tend vers $0$.`, T`$f(a+tv)=f(a)+tL(v)+o(t)$, donc $\frac{f(a+tv)-f(a)}{t}\to L(v)$.`, T`Soit $v$ un vecteur et $h=tv$, avec $t\neq0$. $L(tv)=tL(v)$ et $o(\|tv\|)=o(t)$. Donc $\frac{f(a+tv)-f(a)}{t}=L(v)+o(1)$ : la limite existe quand $t\to0$, et elle est égale à $L(v)$.`],
        [T`Pourquoi $L$ est-elle unique ?`, T`Pour chaque $v$, $L(v)=D_vf(a)$ ne dépend que de $f$ et de $a$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Avec les dérivées partielles.</strong> $\mathrm{d}f(a)\cdot h=\sum_{i=1}^{p}h_i\frac{\partial f}{\partial x_i}(a)$.`,
      T`<strong>Application linéaire.</strong> Si $f$ est linéaire, $\mathrm{d}f(a)=f$ pour tout $a$. Si $f$ est constante, $\mathrm{d}f(a)=0$.`,
      T`<strong>Produit bilinéaire.</strong> Si $B$ est bilinéaire, la différentielle en $a$ de $x\mapsto B\big(u(x),v(x)\big)$ est $h\mapsto B\big(\mathrm{d}u(a)\cdot h,v(a)\big)+B\big(u(a),\mathrm{d}v(a)\cdot h\big)$.`,
      T`<strong>Classe $\mathcal{C}^1$.</strong> Si les dérivées partielles existent et sont continues sur $U$, $f$ est différentiable en tout point de $U$. C'est le critère le plus rapide.`
    ] },
    { type: "methode", titre: "Trouver une différentielle sans dérivée partielle",
      texte: T`On développe $f(a+h)$, on regroupe les termes linéaires en $h$, et on majore le reste avec une norme.`,
      exemple: T`Différentielle de $f:M\mapsto M^2$ sur $\mathcal{M}_n(\mathbb{R})$.`,
      etapes: [
        ["Développer", T`$f(A+H)=(A+H)^2=A^2+AH+HA+H^2$. (Les matrices ne commutent pas.)`],
        ["Partie linéaire", T`$L(H)=AH+HA$ est linéaire en $H$.`],
        ["Reste", T`Avec une norme telle que $\|MN\|\leqslant\|M\|\,\|N\|$, on a $\|H^2\|\leqslant\|H\|^2=o(\|H\|)$.`],
        ["Conclure", T`$f$ est différentiable en $A$, et $\mathrm{d}f(A)\cdot H=AH+HA$.`]
      ] },
    { type: "pieges", items: [
      ["Se contenter des dérivées partielles", T`Elles peuvent exister sans que $f$ soit différentiable, ni même continue (fiche 19.3). Il faut qu'elles soient <strong>continues</strong>, ou revenir à la définition.`],
      [T`Confondre $a$ et $h$`, T`$\mathrm{d}f(a)\cdot h$ est linéaire en $h$, pas en $a$. Pour $f(x)=\|x\|^2$, $\mathrm{d}f(a)\cdot h=2\langle a,h\rangle$.`],
      [T`Écrire $\mathrm{d}(M^2)=2MH$`, T`C'est vrai seulement si $M$ et $H$ commutent. En général, $MH+HM$.`]
    ] }
  ],
  atoi: T`Soit $S$ une matrice symétrique réelle et $f(x)=x^\top Sx$ sur $\mathbb{R}^p$. Développe $f(a+h)$ et trouve $\mathrm{d}f(a)$. Trouve aussi la différentielle de $M\mapsto\mathrm{tr}(M^2)$ sur $\mathcal{M}_n(\mathbb{R})$.`
},
/* ================================================================== 33.2 */
{
  id: "jacobienne", num: "33.2", fil: ["mp"], titre: "Matrice jacobienne, règle de la chaîne", court: "Matrice jacobienne", duree: 35,
  accroche: T`Un planisphère déforme les pays : le Groenland paraît immense. Mais autour d'une ville, sur quelques kilomètres, la déformation est simple : un petit carré devient un petit parallélogramme. Une matrice suffit pour le décrire. Et quand on enchaîne deux déformations, on multiplie les matrices.`,
  avant: [["La différentielle", "differentielle"], ["Changer de variables", "changer-variables"], ["Matrice d'une application linéaire", "matrice-application"]],
  vignette: "etirementfig",
  blocs: [
    { type: "def", titre: "Matrice jacobienne", figure: "etirementfig",
      texte: T`Soit $f=(f_1,\ldots,f_n)$ différentiable en $a\in U\subset\mathbb{R}^p$. Sa <strong>matrice jacobienne</strong> en $a$ est la matrice de $\mathrm{d}f(a)$ dans les bases canoniques. Elle a $n$ lignes et $p$ colonnes :`,
      formule: T`J_f(a)=\left(\frac{\partial f_i}{\partial x_j}(a)\right)_{1\leqslant i\leqslant n,\ 1\leqslant j\leqslant p}`,
      suite: T`La colonne $j$ est la dérivée de $f$ par rapport à $x_j$. Pour une fonction à valeurs réelles, il n'y a qu'une ligne : le gradient, écrit en ligne. Sur la figure, l'image d'un petit carré ressemble au parallélogramme donné par $J_f(a)$.` },
    { type: "thm", titre: "Règle de la chaîne", colle: T`$\mathrm{d}(g\circ f)(a)=\mathrm{d}g\big(f(a)\big)\circ\mathrm{d}f(a)$, et la traduction avec les matrices jacobiennes`,
      enonce: T`Si $f$ est différentiable en $a$ et $g$ différentiable en $f(a)$, alors $g\circ f$ est différentiable en $a$, et $\mathrm{d}(g\circ f)(a)=\mathrm{d}g\big(f(a)\big)\circ\mathrm{d}f(a)$. Avec les matrices : $J_{g\circ f}(a)=J_g\big(f(a)\big)\,J_f(a)$.`,
      demo: [
        [T`Pose $b=f(a)$ et $k=f(a+h)-f(a)$. Que vaut $k$ ?`, T`$k=\mathrm{d}f(a)\cdot h+o(\|h\|)$. En particulier, $\|k\|\leqslant C\|h\|$ pour $h$ assez petit.`, T`Soit $b=f(a)$ et $k=f(a+h)-f(a)=\mathrm{d}f(a)\cdot h+o(\|h\|)$. $\mathrm{d}f(a)$ est linéaire en dimension finie : il existe $C$ tel que $\|k\|\leqslant C\|h\|$ pour $h$ assez petit.`],
        [T`Développe $g(b+k)$, puis remplace $k$.`, T`$g(b+k)=g(b)+\mathrm{d}g(b)\cdot k+o(\|k\|)$, et $\mathrm{d}g(b)\cdot k=\mathrm{d}g(b)\cdot\big(\mathrm{d}f(a)\cdot h\big)+o(\|h\|)$.`, T`$g$ est différentiable en $b$ : $g(b+k)=g(b)+\mathrm{d}g(b)\cdot k+o(\|k\|)$. Comme $\|k\|\leqslant C\|h\|$, $o(\|k\|)=o(\|h\|)$. Et $\mathrm{d}g(b)$ est linéaire et continue : $\mathrm{d}g(b)\cdot k=\mathrm{d}g(b)\cdot\big(\mathrm{d}f(a)\cdot h\big)+o(\|h\|)$.`],
        [T`Conclus.`, T`$g\big(f(a+h)\big)=g\big(f(a)\big)+\big(\mathrm{d}g(b)\circ\mathrm{d}f(a)\big)\cdot h+o(\|h\|)$, et une composée d'applications linéaires est linéaire. Le produit des matrices traduit cette composée.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Le long d'un arc.</strong> Si $\gamma$ est dérivable en $t$ : $(f\circ\gamma)'(t)=\mathrm{d}f\big(\gamma(t)\big)\cdot\gamma'(t)$.`,
      T`<strong>Avec les dérivées partielles.</strong> $\frac{\partial(g\circ f)}{\partial x_j}(a)=\sum_{i=1}^{n}\frac{\partial g}{\partial y_i}\big(f(a)\big)\frac{\partial f_i}{\partial x_j}(a)$.`,
      T`<strong>Bijection réciproque.</strong> Si $f$ est bijective, et si $f$ et $f^{-1}$ sont différentiables, $J_{f^{-1}}\big(f(a)\big)=J_f(a)^{-1}$.`,
      T`En dimension $2$, $|\det J_f(a)|$ mesure de combien $f$ agrandit les petites aires autour de $a$.`
    ] },
    { type: "methode", titre: "Dériver une composée avec des matrices",
      texte: T`On écrit les deux jacobiennes, on évalue la première au bon point, $f(a)$, puis on multiplie dans l'ordre.`,
      exemple: T`$f(x,y)=(x+y,xy)$ et $g(u,v)=u^2-2v$. Trouver la jacobienne de $g\circ f$.`,
      etapes: [
        ["Les deux matrices", T`$J_f(x,y)=\begin{pmatrix}1&1\\ y&x\end{pmatrix}$ et $J_g(u,v)=\begin{pmatrix}2u&-2\end{pmatrix}$.`],
        ["Au bon point", T`En $u=x+y$ et $v=xy$ : $J_g=\begin{pmatrix}2(x+y)&-2\end{pmatrix}$.`],
        ["Multiplier", T`$\begin{pmatrix}2(x+y)-2y&2(x+y)-2x\end{pmatrix}=\begin{pmatrix}2x&2y\end{pmatrix}$.`],
        ["Contrôler", T`$g\circ f(x,y)=(x+y)^2-2xy=x^2+y^2$ : c'est bien son gradient, écrit en ligne.`]
      ] },
    { type: "pieges", items: [
      ["Échanger lignes et colonnes", T`Une ligne par <strong>coordonnée d'arrivée</strong>, une colonne par <strong>variable</strong>. Vérifie la taille : $n$ lignes, $p$ colonnes.`],
      ["Multiplier dans le mauvais ordre", T`$g\circ f$ : $f$ agit en premier, et sa matrice est <strong>à droite</strong>.`],
      ["Oublier de changer de point", T`$J_g$ est prise en $f(a)$, pas en $a$.`]
    ] }
  ],
  atoi: T`Soit $f(r,\theta)=(r\cos\theta,r\sin\theta)$. Écris $J_f(r,\theta)$ et son déterminant. Pour $r>0$, inverse cette matrice : que valent $\frac{\partial r}{\partial x}$ et $\frac{\partial\theta}{\partial x}$ ?`
},
/* ================================================================== 33.3 */
{
  id: "suivre-gradient", num: "33.3", fil: ["mp", "pc", "psi"], titre: "Gradient et accroissements", court: "Gradient, accroissements", duree: 35,
  accroche: T`Deux randonneurs partent du même refuge et arrivent au même sommet. L'un a pris la crête, l'autre la vallée. En additionnant toutes leurs petites montées et descentes, ils trouvent exactement le même total. Une dérivée connue partout redonne la fonction, quel que soit le chemin.`,
  avant: [["Gradient", "gradient"], ["La différentielle", "differentielle"], ["Dériver le long d'un chemin", "regle-chaine"]],
  vignette: "segmentfig",
  blocs: [
    { type: "def", titre: "Gradient en dimension p", figure: "segmentfig",
      texte: T`Soit $f:U\to\mathbb{R}$ différentiable en $a$, où $U$ est un ouvert de $\mathbb{R}^p$. Le <strong>gradient</strong> de $f$ en $a$ est l'unique vecteur $\nabla f(a)$ tel que, pour tout $h$ :`,
      formule: T`\mathrm{d}f(a)\cdot h=\langle\nabla f(a),h\rangle`,
      suite: T`Ses coordonnées dans la base canonique sont les $\frac{\partial f}{\partial x_i}(a)$. La figure suit un chemin sur une carte : l'aire sous la courbe du bas est la hauteur gagnée.` },
    { type: "thm", titre: "La plus grande pente", colle: T`si $\nabla f(a)\neq0$, il donne la direction unitaire selon laquelle $f$ augmente le plus vite`,
      enonce: T`Si $\nabla f(a)\neq0$, alors, parmi tous les vecteurs unitaires $v$, $D_vf(a)$ est maximale pour $v=\frac{\nabla f(a)}{\|\nabla f(a)\|}$, et seulement pour lui. Sa valeur est alors $\|\nabla f(a)\|$.`,
      demo: [
        [T`Quelle inégalité majore $\langle\nabla f(a),v\rangle$ ?`, T`Cauchy-Schwarz : $D_vf(a)=\langle\nabla f(a),v\rangle\leqslant\|\nabla f(a)\|\,\|v\|=\|\nabla f(a)\|$.`],
        [T`Quand y a-t-il égalité ?`, T`Quand $v$ est positivement colinéaire à $\nabla f(a)$. Comme $\|v\|=1$, $v=\frac{\nabla f(a)}{\|\nabla f(a)\|}$.`]
      ] },
    { type: "thm", titre: "Retrouver un accroissement", colle: T`si $f$ est de classe $\mathcal{C}^1$ et si $\gamma$ va de $a$ à $b$, $f(b)-f(a)=\int_0^1\mathrm{d}f\big(\gamma(t)\big)\cdot\gamma'(t)\,\mathrm{d}t$`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^1$ sur $U$, et $\gamma:[0\,;\,1]\to U$ de classe $\mathcal{C}^1$, avec $\gamma(0)=a$ et $\gamma(1)=b$. Alors $f(b)-f(a)=\int_0^1\mathrm{d}f\big(\gamma(t)\big)\cdot\gamma'(t)\,\mathrm{d}t$.`,
      note: T`La formule est au programme de MP et MPI. Le cas le plus utile est celui du segment : $\gamma(t)=a+t(b-a)$.`,
      demo: [
        [T`Quelle fonction d'une variable faut-il dériver ?`, T`$\varphi=f\circ\gamma$, de classe $\mathcal{C}^1$ sur $[0\,;\,1]$. $\varphi'(t)=\mathrm{d}f\big(\gamma(t)\big)\cdot\gamma'(t)$.`],
        [T`Conclus.`, T`$\int_0^1\varphi'(t)\,\mathrm{d}t=\varphi(1)-\varphi(0)=f(b)-f(a)$.`]
      ] },
    { type: "thm", titre: "Différentielle nulle", colle: T`sur un ouvert convexe, $f$ de classe $\mathcal{C}^1$ est constante si et seulement si sa différentielle est nulle partout`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^1$ sur un ouvert <strong>convexe</strong> $U$. $f$ est constante sur $U$ si et seulement si $\mathrm{d}f(x)=0$ pour tout $x\in U$.`,
      note: T`Le résultat reste vrai si $U$ est connexe par arcs ; on l'admet (MP et MPI).`,
      demo: [
        [T`Quel sens est immédiat ?`, T`Si $f$ est constante, toutes ses dérivées partielles sont nulles.`],
        [T`Réciproquement, soit $a$ et $b$ dans $U$. Où utilise-t-on que $U$ est convexe ?`, T`Le segment qui joint $a$ à $b$ reste dans $U$. $\varphi(t)=f\big(a+t(b-a)\big)$ a une dérivée nulle : $f(a)=\varphi(0)=\varphi(1)=f(b)$.`, T`Réciproquement, on suppose $\mathrm{d}f=0$ sur $U$. Soit $a$ et $b$ dans $U$. $U$ est convexe : $a+t(b-a)\in U$ pour $t\in[0\,;\,1]$. $\varphi(t)=f\big(a+t(b-a)\big)$ est de classe $\mathcal{C}^1$, et $\varphi'(t)=\mathrm{d}f\big(a+t(b-a)\big)\cdot(b-a)=0$. $\varphi$ est constante, donc $f(a)=f(b)$.`]
      ] },
    { type: "methode", titre: "Retrouver une fonction à partir de son gradient",
      texte: T`On intègre par rapport à une variable. La « constante » dépend des autres variables : on la trouve avec les autres dérivées partielles.`,
      exemple: T`Trouver $f$ sur $\mathbb{R}^3$ telle que $\nabla f(x,y,z)=(2xy,x^2+z,y)$ et $f(0,0,0)=1$.`,
      etapes: [
        ["Par rapport à x", T`$f(x,y,z)=x^2y+g(y,z)$.`],
        ["Par rapport à y", T`$x^2+\frac{\partial g}{\partial y}=x^2+z$, donc $g(y,z)=yz+k(z)$.`],
        ["Par rapport à z", T`$y+k'(z)=y$ : $k$ est constante, et $f(0,0,0)=1$ donne $k=1$.`],
        ["Conclure", T`$f(x,y,z)=x^2y+yz+1$. C'est la seule : la différence de deux solutions a un gradient nul, et $\mathbb{R}^3$ est convexe.`]
      ] },
    { type: "pieges", items: [
      ["Oublier l'hypothèse sur l'ouvert", T`Sur $U=\mathbb{R}^2$ privé de la droite $x=0$, la fonction qui vaut $1$ à droite et $0$ à gauche a une différentielle nulle, et n'est pas constante.`],
      ["Croire que tout champ de vecteurs est un gradient", T`$(-y,x)$ n'est le gradient d'aucune fonction : le long d'un cercle, on gagnerait de la hauteur à chaque tour.`],
      ["Oublier de normaliser", T`La pente dans une direction se calcule avec un vecteur <strong>unitaire</strong>.`]
    ] }
  ],
  atoi: T`Soit $f$ de classe $\mathcal{C}^1$ sur $\mathbb{R}^p$, avec $\|\nabla f(x)\|\leqslant k$ pour tout $x$. Montre que $|f(b)-f(a)|\leqslant k\|b-a\|$. Quel théorème de première année reconnais-tu ?`
},
/* ================================================================== 33.4 */
{
  id: "schwarz", num: "33.4", titre: "Dérivées partielles d'ordre 2", court: "Ordre 2, Schwarz", duree: 35,
  accroche: T`Marche vers l'est en mesurant la pente vers le nord. Puis marche vers le nord en mesurant la pente vers l'est. Les deux expériences n'ont rien à voir. Et pourtant, dès que la surface est assez régulière, elles donnent le même nombre. C'est le théorème de Schwarz, et il simplifie la moitié des calculs.`,
  avant: [["Dérivées partielles", "derivees-partielles"], ["Changer de variables", "changer-variables"], ["Dériver le long d'un chemin", "regle-chaine"]],
  vignette: "courburefig",
  blocs: [
    { type: "def", titre: "Ordre 2, classe C²", figure: "courburefig",
      texte: T`Si les dérivées partielles de $f$ ont elles-mêmes des dérivées partielles, celles-ci sont les <strong>dérivées partielles d'ordre 2</strong> :`,
      formule: T`\frac{\partial^2f}{\partial x_i\partial x_j}=\frac{\partial}{\partial x_i}\left(\frac{\partial f}{\partial x_j}\right),\qquad\frac{\partial^2f}{\partial x_i^2}=\frac{\partial}{\partial x_i}\left(\frac{\partial f}{\partial x_i}\right)`,
      suite: T`$f$ est de <strong>classe $\mathcal{C}^2$</strong> sur un ouvert si toutes existent et y sont continues. Les sommes, produits, quotients et composées de fonctions de classe $\mathcal{C}^2$ sont de classe $\mathcal{C}^2$. Sur la figure, un quotient bien choisi tend vers $\frac{\partial^2f}{\partial x\partial y}$.` },
    { type: "prop", titre: "Théorème de Schwarz", items: [
      T`<strong>Énoncé.</strong> Si $f$ est de classe $\mathcal{C}^2$ sur un ouvert $U$, alors $\frac{\partial^2f}{\partial x_i\partial x_j}=\frac{\partial^2f}{\partial x_j\partial x_i}$ sur $U$, pour tous $i$ et $j$.`,
      T`La démonstration est hors programme. Pour une fonction de deux variables, il reste donc <strong>trois</strong> dérivées d'ordre $2$ à calculer, et non quatre.`,
      T`<strong>Contrôle utile.</strong> Calcule $\frac{\partial^2f}{\partial x\partial y}$ dans les deux ordres : si les résultats diffèrent, il y a une erreur.`,
      T`<strong>Laplacien.</strong> $\Delta f=\sum_i\frac{\partial^2f}{\partial x_i^2}$. On le rencontre en physique : chaleur, ondes, électricité.`
    ] },
    { type: "thm", titre: "Reconnaître un gradient", colle: T`si $(P,Q)$ est le gradient d'une fonction de classe $\mathcal{C}^2$, alors $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$`,
      enonce: T`Soit $P$ et $Q$ de classe $\mathcal{C}^1$ sur un ouvert $U$ de $\mathbb{R}^2$. S'il existe $f$ telle que $\nabla f=(P,Q)$ sur $U$, alors $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$ sur $U$.`,
      demo: [
        [T`Pourquoi $f$ est-elle de classe $\mathcal{C}^2$ ?`, T`Ses dérivées partielles, $P$ et $Q$, sont de classe $\mathcal{C}^1$.`],
        [T`Quel théorème appliquer ?`, T`Schwarz : $\frac{\partial P}{\partial y}=\frac{\partial^2f}{\partial y\partial x}=\frac{\partial^2f}{\partial x\partial y}=\frac{\partial Q}{\partial x}$.`]
      ] },
    { type: "methode", titre: "Dériver deux fois une composée",
      texte: T`On dérive une première fois avec la règle de la chaîne. Puis on dérive le résultat, en n'oubliant pas que les dérivées partielles de $f$ sont, elles aussi, prises au point composé.`,
      exemple: T`$f$ est de classe $\mathcal{C}^2$ sur $\mathbb{R}^2$ et $g(t)=f(2t,t^2)$. Calculer $g''(t)$.`,
      etapes: [
        ["Première dérivée", T`$g'(t)=2\frac{\partial f}{\partial x}+2t\frac{\partial f}{\partial y}$, au point $(2t,t^2)$.`],
        ["Dériver chaque terme", T`$\frac{\partial f}{\partial x}(2t,t^2)$ a pour dérivée $2\frac{\partial^2f}{\partial x^2}+2t\frac{\partial^2f}{\partial y\partial x}$. De même, $\frac{\partial f}{\partial y}(2t,t^2)$ a pour dérivée $2\frac{\partial^2f}{\partial x\partial y}+2t\frac{\partial^2f}{\partial y^2}$.`],
        ["Rassembler", T`Avec Schwarz : $g''(t)=4\frac{\partial^2f}{\partial x^2}+8t\frac{\partial^2f}{\partial x\partial y}+4t^2\frac{\partial^2f}{\partial y^2}+2\frac{\partial f}{\partial y}$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier le terme en $\frac{\partial f}{\partial y}$`, T`$2t\frac{\partial f}{\partial y}$ est un produit : sa dérivée a <strong>deux</strong> termes.`],
      ["Appliquer Schwarz sans hypothèse", T`Il existe des fonctions dont les deux dérivées croisées sont différentes en un point (exercice à rédiger). Elles ne sont pas de classe $\mathcal{C}^2$.`],
      [T`Lire $\frac{\partial^2f}{\partial x^2}$ comme un carré`, T`Ce n'est pas $\left(\frac{\partial f}{\partial x}\right)^2$. Pour $f(x,y)=x^2$, l'une vaut $2$, l'autre $4x^2$.`]
    ] }
  ],
  atoi: T`Soit $f(x,y)=e^{x}\cos y$. Calcule $\Delta f$. Existe-t-il une fonction dont le gradient est $(y,-x)$ ? Et $(2xy,x^2)$ ?`
},
/* ================================================================== 33.5 */
{
  id: "edp", num: "33.5", fil: ["mp", "pt"], titre: "Équations aux dérivées partielles", court: "Dérivées partielles : équations", duree: 40,
  accroche: T`Pince une corde de guitare et lâche-la. La bosse se coupe en deux : une moitié part à gauche, l'autre à droite, sans changer de forme. Une seule équation contient toute cette histoire. Et un changement de variables bien choisi la rend presque évidente.`,
  avant: [["Dérivées partielles d'ordre 2", "schwarz"], ["Changer de variables", "changer-variables"], ["Équations différentielles d'ordre 2", "ordre-deux"]],
  vignette: "ondefig",
  blocs: [
    { type: "def", titre: "Équation aux dérivées partielles", figure: "ondefig",
      texte: T`Une <strong>équation aux dérivées partielles</strong> relie une fonction inconnue de plusieurs variables et ses dérivées partielles. Deux exemples, avec $c>0$ :`,
      liste: [T`le transport : $\frac{\partial u}{\partial t}+c\frac{\partial u}{\partial x}=0$ ;`, T`les ondes (la corde qui vibre) : $\frac{\partial^2u}{\partial t^2}=c^2\frac{\partial^2u}{\partial x^2}$.`],
      suite: T`Les « constantes » de la solution générale sont maintenant des <strong>fonctions</strong>. Sur la figure, fais avancer le temps.` },
    { type: "prop", titre: "Les trois équations de base", items: [
      T`Sur un rectangle ouvert, ou sur $\mathbb{R}^2$ : $\frac{\partial f}{\partial x}=0$ équivaut à $f(x,y)=\varphi(y)$.`,
      T`$\frac{\partial^2f}{\partial x^2}=0$ équivaut à $f(x,y)=x\varphi(y)+\psi(y)$.`,
      T`$\frac{\partial^2f}{\partial x\partial y}=0$ équivaut à $f(x,y)=\varphi(x)+\psi(y)$.`,
      T`$\varphi$ et $\psi$ ont la régularité demandée à $f$ : classe $\mathcal{C}^1$ à l'ordre $1$, classe $\mathcal{C}^2$ à l'ordre $2$.`
    ] },
    { type: "thm", titre: "Transport", colle: T`les solutions de classe $\mathcal{C}^1$ de $\frac{\partial u}{\partial t}+c\frac{\partial u}{\partial x}=0$ sont les $u(x,t)=\varphi(x-ct)$`,
      enonce: T`Les solutions de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ de $\frac{\partial u}{\partial t}+c\frac{\partial u}{\partial x}=0$ sont les fonctions $u(x,t)=\varphi(x-ct)$, avec $\varphi$ de classe $\mathcal{C}^1$ sur $\mathbb{R}$.`,
      demo: [
        [T`Observe ce qui se passe quand on avance à la vitesse $c$. Quelle fonction de $t$ faut-il étudier ?`, T`$h(t)=u(x_0+ct,t)$. $h'(t)=c\frac{\partial u}{\partial x}+\frac{\partial u}{\partial t}=0$ : $h$ est constante.`, T`Soit $u$ une solution et $x_0\in\mathbb{R}$. $h(t)=u(x_0+ct,t)$ est de classe $\mathcal{C}^1$, et $h'(t)=c\frac{\partial u}{\partial x}(x_0+ct,t)+\frac{\partial u}{\partial t}(x_0+ct,t)=0$. Donc $h(t)=h(0)=u(x_0,0)$.`],
        [T`Déduis-en $u(x,t)$ pour $(x,t)$ quelconque.`, T`On prend $x_0=x-ct$ : $u(x,t)=u(x-ct,0)=\varphi(x-ct)$, avec $\varphi(s)=u(s,0)$.`],
        [T`Vérifie la réciproque.`, T`$\frac{\partial u}{\partial t}=-c\varphi'(x-ct)$ et $\frac{\partial u}{\partial x}=\varphi'(x-ct)$ : l'équation est vérifiée.`]
      ] },
    { type: "thm", titre: "Ondes", colle: T`les solutions de classe $\mathcal{C}^2$ de $\frac{\partial^2u}{\partial t^2}=c^2\frac{\partial^2u}{\partial x^2}$ sont les $\varphi(x-ct)+\psi(x+ct)$`,
      enonce: T`Les solutions de classe $\mathcal{C}^2$ sur $\mathbb{R}^2$ de $\frac{\partial^2u}{\partial t^2}=c^2\frac{\partial^2u}{\partial x^2}$ sont les fonctions $u(x,t)=\varphi(x-ct)+\psi(x+ct)$, avec $\varphi$ et $\psi$ de classe $\mathcal{C}^2$ sur $\mathbb{R}$.`,
      demo: [
        [T`Quelles nouvelles variables choisir ?`, T`$p=x-ct$ et $q=x+ct$. Soit $v$ telle que $u(x,t)=v(p,q)$.`, T`$(x,t)\mapsto(p,q)=(x-ct,x+ct)$ est une bijection linéaire de $\mathbb{R}^2$, car $c\neq0$. On pose $v(p,q)=u(x,t)$ : $v$ est de classe $\mathcal{C}^2$.`],
        [T`Exprime les dérivées d'ordre $2$ de $u$ avec celles de $v$.`, T`$\frac{\partial^2u}{\partial x^2}=\frac{\partial^2v}{\partial p^2}+2\frac{\partial^2v}{\partial p\partial q}+\frac{\partial^2v}{\partial q^2}$ et $\frac{\partial^2u}{\partial t^2}=c^2\left(\frac{\partial^2v}{\partial p^2}-2\frac{\partial^2v}{\partial p\partial q}+\frac{\partial^2v}{\partial q^2}\right)$.`],
        [T`Que devient l'équation ?`, T`$\frac{\partial^2v}{\partial p\partial q}=0$, donc $v(p,q)=\varphi(p)+\psi(q)$.`, T`L'équation équivaut à $-4c^2\frac{\partial^2v}{\partial p\partial q}=0$. Donc $v(p,q)=\varphi(p)+\psi(q)$, avec $\varphi$ et $\psi$ de classe $\mathcal{C}^2$, et $u(x,t)=\varphi(x-ct)+\psi(x+ct)$.`]
      ] },
    { type: "methode", titre: "Changer de variables dans une équation",
      texte: T`L'énoncé donne en général le changement. On exprime les dérivées de $f$ avec celles de $g$, on remplace, on résout, puis on revient aux variables de départ.`,
      exemple: T`Résoudre $x\frac{\partial f}{\partial x}+y\frac{\partial f}{\partial y}=2f$ sur $U={]}0\,;\,+\infty[{}\times\mathbb{R}$, avec $f(x,y)=g\left(x,\frac yx\right)$.`,
      etapes: [
        ["Dériver", T`Avec $u=x$ et $v=\frac yx$ : $\frac{\partial f}{\partial x}=\frac{\partial g}{\partial u}-\frac{y}{x^2}\frac{\partial g}{\partial v}$ et $\frac{\partial f}{\partial y}=\frac1x\frac{\partial g}{\partial v}$.`],
        ["Remplacer", T`Les termes en $\frac{\partial g}{\partial v}$ se simplifient : $u\frac{\partial g}{\partial u}=2g$.`],
        ["Résoudre", T`Pour chaque $v$, c'est une équation d'ordre $1$ en $u$ : $g(u,v)=u^2\varphi(v)$.`],
        ["Revenir", T`$f(x,y)=x^2\varphi\left(\frac yx\right)$, avec $\varphi$ de classe $\mathcal{C}^1$ sur $\mathbb{R}$. On vérifie que ces fonctions conviennent.`]
      ] },
    { type: "pieges", items: [
      ["Ajouter une constante au lieu d'une fonction", T`$\frac{\partial f}{\partial x}=2x$ donne $f(x,y)=x^2+\varphi(y)$, et non $x^2+C$.`],
      ["Garder les anciennes variables", T`Avant de résoudre, l'équation ne doit plus contenir que $u$, $v$ et $g$.`],
      ["Oublier la réciproque", T`Le changement de variables doit être une bijection de classe $\mathcal{C}^1$ (ou $\mathcal{C}^2$), ainsi que sa réciproque. Sinon, il faut vérifier à la fin.`]
    ] }
  ],
  atoi: T`Trouve la solution de $\frac{\partial^2u}{\partial t^2}=\frac{\partial^2u}{\partial x^2}$ telle que $u(x,0)=\sin x$ et $\frac{\partial u}{\partial t}(x,0)=0$. Écris-la aussi sous la forme d'un produit : que voit-on vibrer ?`
},
/* ================================================================== 33.6 */
{
  id: "surfaces-tangentes", num: "33.6", fil: ["mp", "psi", "pt"], titre: "Tangentes et plans tangents", court: "Plans tangents", duree: 35,
  accroche: T`Une bulle, un ballon de rugby, une dune : ces surfaces ne sont pas toujours le graphe d'une fonction. On les décrit par une équation, $f(x,y,z)=0$. Où poser une planche pour qu'elle épouse la surface en un point ? Le gradient répond : il indique le clou à planter bien droit.`,
  avant: [["Dériver le long d'un chemin", "regle-chaine"], ["Développement limité et plan tangent", "plan-tangent"], ["Gradient", "gradient"]],
  vignette: "gradientnormalfig",
  blocs: [
    { type: "def", titre: "Point régulier, tangente, plan tangent", figure: "gradientnormalfig",
      texte: T`Soit $f$ de classe $\mathcal{C}^1$ sur un ouvert de $\mathbb{R}^2$, et $\mathcal{C}$ la courbe d'équation $f(x,y)=0$. Un point $M_0$ de $\mathcal{C}$ est <strong>régulier</strong> si $\nabla f(M_0)\neq0$. La <strong>tangente</strong> en $M_0$ est alors la droite passant par $M_0$ et orthogonale à $\nabla f(M_0)$.`,
      suite: T`De même, pour une surface $\mathcal{S}$ d'équation $f(x,y,z)=0$, le <strong>plan tangent</strong> en un point régulier $M_0$ est le plan passant par $M_0$ et orthogonal à $\nabla f(M_0)$. Sur la figure, fais avancer le point : le gradient reste perpendiculaire à la courbe.` },
    { type: "thm", titre: "Pourquoi ce plan ?", colle: T`si un arc est tracé sur la surface $f(x,y,z)=0$, sa vitesse est orthogonale au gradient de $f$`,
      enonce: T`Soit $\gamma$ un arc de classe $\mathcal{C}^1$ tracé sur $\mathcal{S}$, avec $\gamma(t_0)=M_0$. Alors $\gamma'(t_0)$ est orthogonal à $\nabla f(M_0)$. Si $M_0$ est régulier et si $\gamma'(t_0)\neq0$, la tangente à l'arc est donc contenue dans le plan tangent à $\mathcal{S}$.`,
      note: T`On admet que, près d'un point régulier, une telle courbe a un paramétrage de classe $\mathcal{C}^1$.`,
      demo: [
        [T`Que vaut $f\big(\gamma(t)\big)$ ?`, T`$0$ pour tout $t$ : l'arc est tracé sur la surface.`],
        [T`Dérive.`, T`$\langle\nabla f\big(\gamma(t)\big),\gamma'(t)\rangle=0$. En $t_0$ : $\gamma'(t_0)$ est orthogonal à $\nabla f(M_0)$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Équation de la tangente</strong> en $M_0=(x_0,y_0)$ : $(x-x_0)\frac{\partial f}{\partial x}(M_0)+(y-y_0)\frac{\partial f}{\partial y}(M_0)=0$.`,
      T`<strong>Équation du plan tangent</strong> : on ajoute le terme $(z-z_0)\frac{\partial f}{\partial z}(M_0)$.`,
      T`<strong>Surface $z=g(x,y)$.</strong> Avec $f(x,y,z)=g(x,y)-z$, tous les points sont réguliers, et on retrouve le plan tangent de la fiche 19.4.`,
      T`<strong>Intersection de deux surfaces</strong> $f=0$ et $g=0$. Si $\nabla f(M_0)$ et $\nabla g(M_0)$ ne sont pas colinéaires, la tangente en $M_0$ est dirigée par $\nabla f(M_0)\wedge\nabla g(M_0)$ : elle est dans les deux plans tangents.`
    ] },
    { type: "methode", titre: "Trouver un plan tangent",
      texte: T`On vérifie que le point est sur la surface, on calcule le gradient en ce point, et on écrit l'équation du plan qui lui est orthogonal.`,
      exemple: T`Plan tangent à la surface $x^2+2y^2+3z^2=6$ en $M_0=(1,1,1)$.`,
      etapes: [
        ["Le point", T`$1+2+3=6$ : $M_0$ est bien sur la surface.`],
        ["Le gradient", T`Avec $f(x,y,z)=x^2+2y^2+3z^2-6$, $\nabla f(M_0)=(2,4,6)$. Il n'est pas nul.`],
        ["Le plan", T`$2(x-1)+4(y-1)+6(z-1)=0$, c'est-à-dire $x+2y+3z=6$.`]
      ] },
    { type: "pieges", items: [
      ["Garder les variables dans le gradient", T`Le gradient se calcule <strong>au point $M_0$</strong>. Sinon, l'équation obtenue n'est pas celle d'un plan.`],
      ["Oublier de vérifier que le point est régulier", T`Pour $x^2+y^2=z^2$, le gradient est nul en $(0,0,0)$ : la pointe du cône n'a pas de plan tangent.`],
      ["Confondre la fonction et la surface", T`$f(x,y,z)=0$ et $z=g(x,y)$ : dans le second cas, un vecteur normal est $\left(\frac{\partial g}{\partial x},\frac{\partial g}{\partial y},-1\right)$, qui a trois coordonnées.`]
    ] }
  ],
  atoi: T`Trouve la tangente à la courbe $x^3+y^3=9$ au point $(1,2)$. En quels points de la sphère $x^2+y^2+z^2=9$ le plan tangent est-il parallèle au plan $x+2y+2z=0$ ?`
},
/* ================================================================== 33.7 */
{
  id: "hessienne", num: "33.7", titre: "Matrice hessienne, Taylor-Young", court: "Matrice hessienne", duree: 40,
  accroche: T`Au premier ordre, un sommet, un creux et un col se ressemblent : le sol y est plat. Pour les distinguer, il faut regarder comment le terrain se courbe. Toute cette information tient dans une matrice symétrique : on sait donc déjà beaucoup de choses sur elle.`,
  avant: [["Dérivées partielles d'ordre 2", "schwarz"], ["Développement limité et plan tangent", "plan-tangent"], ["Taylor-Young et développements usuels", "taylor-young"]],
  vignette: "ordredeuxfig",
  blocs: [
    { type: "def", titre: "Matrice hessienne", figure: "ordredeuxfig",
      texte: T`Soit $f$ de classe $\mathcal{C}^2$ sur un ouvert $U$ de $\mathbb{R}^p$, à valeurs réelles, et $a\in U$. La <strong>matrice hessienne</strong> de $f$ en $a$ est`,
      formule: T`H_f(a)=\left(\frac{\partial^2f}{\partial x_i\partial x_j}(a)\right)_{1\leqslant i,j\leqslant p}`,
      suite: T`D'après le théorème de Schwarz, elle est <strong>symétrique</strong>. Sur la figure, les lignes bleues sont celles du polynôme de degré $2$ construit avec cette matrice : près de $a$, elles se confondent avec celles de $f$.` },
    { type: "prop", titre: "Formule de Taylor-Young à l'ordre 2", items: [
      T`<strong>Énoncé.</strong> Si $f$ est de classe $\mathcal{C}^2$ sur $U$ et $a\in U$, alors, quand $h\to0$ : $f(a+h)=f(a)+\langle\nabla f(a),h\rangle+\frac12h^\top H_f(a)h+o(\|h\|^2)$.`,
      T`La démonstration est hors programme (non exigible en MP et MPI).`,
      T`<strong>Avec deux variables.</strong> On note souvent $r=\frac{\partial^2f}{\partial x^2}(a)$, $s=\frac{\partial^2f}{\partial x\partial y}(a)$ et $t=\frac{\partial^2f}{\partial y^2}(a)$. Pour $h=(u,v)$, le terme d'ordre $2$ est $\frac12\left(ru^2+2s\,uv+tv^2\right)$.`,
      T`En un point critique, le terme d'ordre $1$ disparaît : c'est la matrice hessienne qui décide.`
    ] },
    { type: "thm", titre: "La courbure dans une direction", colle: T`si $\varphi(t)=f(a+th)$, alors $\varphi''(0)=h^\top H_f(a)h$`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^2$ sur $U$, $a\in U$ et $h\in\mathbb{R}^p$. La fonction $\varphi:t\mapsto f(a+th)$ est de classe $\mathcal{C}^2$ au voisinage de $0$, avec $\varphi'(0)=\langle\nabla f(a),h\rangle$ et $\varphi''(0)=h^\top H_f(a)h$.`,
      demo: [
        [T`Dérive une première fois avec la règle de la chaîne.`, T`$\varphi'(t)=\sum_{i=1}^{p}h_i\frac{\partial f}{\partial x_i}(a+th)$.`],
        [T`Chaque $\frac{\partial f}{\partial x_i}$ est de classe $\mathcal{C}^1$. Dérive encore.`, T`$\varphi''(t)=\sum_{i=1}^{p}\sum_{j=1}^{p}h_ih_j\frac{\partial^2f}{\partial x_j\partial x_i}(a+th)$.`],
        [T`Reconnais le résultat en $t=0$.`, T`$\varphi''(0)=\sum_{i,j}h_i\big(H_f(a)\big)_{i,j}h_j=h^\top H_f(a)h$.`]
      ] },
    { type: "methode", titre: "Écrire un développement à l'ordre 2",
      texte: T`On calcule les dérivées partielles d'ordre $1$ et $2$ au point $a$. Quand $f$ est composée de fonctions usuelles, on peut aussi composer des développements connus.`,
      exemple: T`Développement à l'ordre $2$ de $f(x,y)=e^x\cos y$ en $(0,0)$.`,
      etapes: [
        ["Ordre 1", T`$\frac{\partial f}{\partial x}=e^x\cos y$ et $\frac{\partial f}{\partial y}=-e^x\sin y$ : $\nabla f(0,0)=(1,0)$.`],
        ["Ordre 2", T`$H_f(0,0)=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.`],
        ["Conclure", T`$f(x,y)=1+x+\frac{x^2}{2}-\frac{y^2}{2}+o(x^2+y^2)$.`],
        ["Contrôler", T`$\left(1+x+\frac{x^2}{2}\right)\left(1-\frac{y^2}{2}\right)$ donne le même résultat à l'ordre $2$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier le facteur $\frac12$`, T`$f(x)=x^2$ a pour dérivée seconde $2$, et le terme d'ordre $2$ est $\frac12\times2h^2=h^2$.`],
      ["Oublier que le terme croisé compte double", T`$\frac12\left(ru^2+2s\,uv+tv^2\right)$ : pour $f(x,y)=xy$, $s=1$ et le terme d'ordre $2$ est $uv$.`],
      ["Calculer la hessienne en un point quelconque", T`On évalue les dérivées <strong>au point $a$</strong>.`]
    ] }
  ],
  atoi: T`Soit $S$ symétrique, $b\in\mathbb{R}^p$ et $f(x)=\frac12x^\top Sx+\langle b,x\rangle$. Que valent $\nabla f(x)$ et $H_f(x)$ ? Écris le développement à l'ordre $2$ de $f(x,y)=\ln(1+x+y^2)$ en $(0,0)$.`
},
/* ================================================================== 33.8 */
{
  id: "nature-hessienne", num: "33.8", titre: "Extremums locaux à l'ordre 2", court: "Extremums locaux", duree: 45,
  accroche: T`Creux, bosse ou col ? En première année, il fallait compléter des carrés à la main, à chaque fois. Maintenant, deux nombres suffisent : un déterminant et une trace. Et la même idée marche avec dix variables, grâce aux valeurs propres.`,
  avant: [["Matrice hessienne, Taylor-Young", "hessienne"], ["Extremums et points critiques", "points-critiques"], ["Le théorème spectral", "theoreme-spectral"]],
  vignette: "tracefig",
  blocs: [
    { type: "def", titre: "Lire la nature d'un point critique", figure: "tracefig",
      texte: T`Soit $a$ un point critique de $f$, de classe $\mathcal{C}^2$. Près de $a$, $f(a+h)-f(a)$ ressemble à la forme quadratique $\frac12h^\top H_f(a)h$. Dans une base orthonormée de vecteurs propres de $H_f(a)$, elle s'écrit :`,
      formule: T`\tfrac12h^\top H_f(a)h=\tfrac12\left(\lambda_1y_1^2+\cdots+\lambda_py_p^2\right)`,
      suite: T`Ce sont donc les <strong>signes des valeurs propres</strong> qui comptent. Un point critique où $f$ prend, tout près, des valeurs plus grandes et des valeurs plus petites que $f(a)$ s'appelle un <strong>point col</strong>. La figure relie valeurs propres, trace et déterminant.` },
    { type: "thm", titre: "Condition suffisante", fil: ["mp", "pc", "psi"], colle: T`si $a$ est critique et si $H_f(a)\in\mathcal{S}_p^{++}(\mathbb{R})$, $f$ a un minimum local strict en $a$`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^2$ sur un ouvert de $\mathbb{R}^p$ et $a$ un point critique. Si $H_f(a)\in\mathcal{S}_p^{++}(\mathbb{R})$, c'est-à-dire si ses valeurs propres sont strictement positives, $f$ a un minimum local strict en $a$. Si elles sont strictement négatives, c'est un maximum local strict.`,
      demo: [
        [T`Minore $h^\top H_f(a)h$ avec la plus petite valeur propre $\lambda$.`, T`Dans une base orthonormée de vecteurs propres, $h^\top H_f(a)h=\sum\lambda_iy_i^2\geqslant\lambda\|h\|^2$, avec $\lambda>0$.`, T`$H_f(a)$ est symétrique réelle : d'après le théorème spectral, il existe une base orthonormée de vecteurs propres. Avec les coordonnées $y_i$ de $h$ dans cette base, $h^\top H_f(a)h=\sum\lambda_iy_i^2\geqslant\lambda\sum y_i^2=\lambda\|h\|^2$, où $\lambda>0$ est la plus petite valeur propre.`],
        [T`Utilise Taylor-Young à l'ordre $2$.`, T`$f(a+h)-f(a)\geqslant\|h\|^2\left(\frac\lambda2+o(1)\right)$.`, T`$a$ est critique : $f(a+h)-f(a)=\frac12h^\top H_f(a)h+o(\|h\|^2)\geqslant\|h\|^2\left(\frac\lambda2+\varepsilon(h)\right)$, avec $\varepsilon(h)\to0$.`],
        [T`Conclus.`, T`Pour $h\neq0$ assez petit, $|\varepsilon(h)|<\frac\lambda2$, donc $f(a+h)>f(a)$. Pour un maximum, on applique ce résultat à $-f$.`]
      ] },
    { type: "thm", titre: "Condition nécessaire", fil: ["mp", "pc", "psi"], colle: T`si $f$ a un minimum local en $a$, $a$ est critique et $H_f(a)\in\mathcal{S}_p^{+}(\mathbb{R})$`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^2$ sur un ouvert de $\mathbb{R}^p$. Si $f$ a un minimum local en $a$, alors $a$ est un point critique et $H_f(a)\in\mathcal{S}_p^{+}(\mathbb{R})$. Donc, si $H_f(a)$ a une valeur propre strictement négative, $a$ n'est pas un minimum local.`,
      demo: [
        [T`Pour un vecteur $h$ fixé, étudie $\varphi(t)=f(a+th)$.`, T`$\varphi$ a un minimum local en $0$ : $\varphi'(0)=0$ et $\varphi''(0)\geqslant0$.`, T`Soit $h\in\mathbb{R}^p$ et $\varphi(t)=f(a+th)$. $\varphi$ a un minimum local en $0$, donc $\varphi'(0)=0$. Si on avait $\varphi''(0)<0$, la formule $\varphi(t)=\varphi(0)+\frac{t^2}{2}\varphi''(0)+o(t^2)$ donnerait $\varphi(t)<\varphi(0)$ près de $0$ : c'est impossible. Donc $\varphi''(0)\geqslant0$.`],
        [T`Conclus avec la fiche 33.7.`, T`$\langle\nabla f(a),h\rangle=0$ pour tout $h$, donc $\nabla f(a)=0$. Et $h^\top H_f(a)h=\varphi''(0)\geqslant0$ pour tout $h$ : $H_f(a)\in\mathcal{S}_p^{+}(\mathbb{R})$.`]
      ] },
    { type: "thm", titre: "Deux variables : déterminant et trace", colle: T`la nature d'un point critique avec $\det H_f(a)$ et $\mathrm{tr}\,H_f(a)$`,
      enonce: T`Soit $f$ de classe $\mathcal{C}^2$ sur un ouvert de $\mathbb{R}^2$, $a$ un point critique et $H=H_f(a)$.`,
      liste: [T`Si $\det H>0$ et $\mathrm{tr}\,H>0$, $f$ a un minimum local strict en $a$.`, T`Si $\det H>0$ et $\mathrm{tr}\,H<0$, $f$ a un maximum local strict en $a$.`, T`Si $\det H<0$, $a$ est un point col : il n'y a pas d'extremum.`, T`Si $\det H=0$, on ne peut pas conclure avec $H$ seule.`],
      demo: [
        [T`Quel est le lien avec les valeurs propres $\lambda_1$ et $\lambda_2$ de $H$ ?`, T`Elles sont réelles, car $H$ est symétrique. $\det H=\lambda_1\lambda_2$ et $\mathrm{tr}\,H=\lambda_1+\lambda_2$.`],
        [T`Traite le cas $\det H>0$.`, T`Elles ont le même signe, celui de la trace. Dans une base orthonormée de vecteurs propres, $f(a+h)-f(a)=\frac12\left(\lambda_1y_1^2+\lambda_2y_2^2\right)+o(\|h\|^2)$ garde le signe de la trace près de $a$.`, T`$\lambda_1$ et $\lambda_2$ ont le même signe, celui de $\mathrm{tr}\,H$. S'il est positif, soit $\lambda>0$ la plus petite : $f(a+h)-f(a)=\frac12\left(\lambda_1y_1^2+\lambda_2y_2^2\right)+o(\|h\|^2)\geqslant\|h\|^2\left(\frac\lambda2+o(1)\right)>0$ pour $h\neq0$ assez petit : minimum local strict. S'il est négatif, on applique ce résultat à $-f$.`],
        [T`Traite le cas $\det H<0$.`, T`$\lambda_1<0<\lambda_2$. Le long du premier vecteur propre, $f(a+tV_1)-f(a)\sim\frac{\lambda_1}{2}t^2<0$ ; le long du second, c'est positif : point col. (On prend $V_1$ et $V_2$ unitaires.)`]
      ] },
    { type: "methode", titre: "Chercher les extremums locaux",
      texte: T`On trouve tous les points critiques, puis on calcule le déterminant et la trace de la hessienne en chacun.`,
      exemple: T`Extremums locaux de $f(x,y)=x^3+y^3-3xy$ sur $\mathbb{R}^2$.`,
      etapes: [
        ["Points critiques", T`$3x^2-3y=0$ et $3y^2-3x=0$ : $y=x^2$ et $x=y^2$, donc $x=x^4$. On trouve $(0,0)$ et $(1,1)$.`],
        ["Hessienne", T`$H_f(x,y)=\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}$.`],
        [T`En $(0,0)$`, T`$\det H=-9<0$ : point col.`],
        [T`En $(1,1)$`, T`$\det H=27>0$ et $\mathrm{tr}\,H=12>0$ : minimum local strict, égal à $-1$. Il n'est pas global, car $f(x,0)=x^3\to-\infty$ quand $x\to-\infty$.`]
      ] },
    { type: "pieges", items: [
      ["Conclure quand le déterminant est nul", T`En $(0,0)$, $x^4+y^4$, $-x^4-y^4$ et $x^4-y^4$ ont la même hessienne, nulle. Il faut étudier le signe de $f(a+h)-f(a)$ directement.`],
      ["Oublier que le point doit être critique", T`$f(x,y)=x+x^2+y^2$ a une hessienne à valeurs propres positives en $(0,0)$, et pas d'extremum en ce point.`],
      [T`Croire que « local » veut dire « global »`, T`La hessienne ne voit que le voisinage de $a$. Pour un extremum global, il faut un autre argument (fiche 33.9).`]
    ] }
  ],
  atoi: T`Trouve les points critiques de $f(x,y)=x^4+y^4-4xy$ et leur nature. Que dit la hessienne de $g(x,y)=x^2+y^4$ en $(0,0)$ ? Et de $x^2-y^4$ ? Conclus autrement.`
},
/* ================================================================== 33.9 */
{
  id: "extremums-globaux", num: "33.9", titre: "Extremums globaux", court: "Extremums globaux", duree: 40,
  accroche: T`Le point le plus haut de France n'est pas seulement un sommet parmi d'autres : il faut les comparer tous, et regarder aussi ce qui se passe à la frontière. Chercher le meilleur, c'est une enquête : on prouve d'abord qu'il existe, puis on dresse la liste des suspects.`,
  avant: [["Extremums locaux à l'ordre 2", "nature-hessienne"], ["Extremums et points critiques", "points-critiques"], ["Étudier une fonction", "etude-fonction"]],
  vignette: "compactfig",
  blocs: [
    { type: "def", titre: "Extremum global, et existence", figure: "compactfig",
      texte: T`Soit $X$ une partie de $\mathbb{R}^p$. $f$ a un <strong>minimum global</strong> sur $X$ en $a\in X$ si $f(x)\geqslant f(a)$ pour tout $x\in X$. Le théorème des bornes atteintes garantit l'existence :`,
      liste: [T`si $X$ est une partie fermée, bornée et non vide de $\mathbb{R}^p$, et si $f$ est continue sur $X$, alors $f$ est bornée sur $X$ et atteint ses bornes.`],
      suite: T`Sur la figure, fais le tour de la frontière : le maximum est parfois dedans, parfois au bord.` },
    { type: "thm", titre: "Où chercher ?", colle: T`si $f$ a un extremum sur $X$ en un point intérieur où elle est de classe $\mathcal{C}^1$, ce point est critique`,
      enonce: T`Soit $f$ continue sur une partie fermée, bornée et non vide $X$, et de classe $\mathcal{C}^1$ sur l'intérieur de $X$. Le maximum et le minimum de $f$ sur $X$ sont atteints, chacun en un <strong>point critique intérieur</strong> ou sur le <strong>bord</strong> de $X$.`,
      demo: [
        [T`Pourquoi les extremums existent-ils ?`, T`D'après le théorème des bornes atteintes.`],
        [T`Soit $a$ un point où le maximum est atteint. Quels sont les deux cas ?`, T`$a$ est sur le bord, ou bien $a$ est intérieur à $X$. Dans le second cas, $f$ a un maximum local en $a$ sur un ouvert : $\nabla f(a)=0$.`]
      ] },
    { type: "thm", titre: "Sur tout l'espace", colle: T`si $f$ est continue sur $\mathbb{R}^p$ et tend vers $+\infty$ quand $\|x\|\to+\infty$, elle a un minimum global`,
      enonce: T`Soit $f$ continue sur $\mathbb{R}^p$, telle que $f(x)\to+\infty$ quand $\|x\|\to+\infty$. Alors $f$ a un minimum global sur $\mathbb{R}^p$. Si $f$ est de classe $\mathcal{C}^1$, il est atteint en un point critique.`,
      demo: [
        [T`Traduis l'hypothèse avec le nombre $f(0)$.`, T`Il existe $R>0$ tel que $f(x)>f(0)$ dès que $\|x\|>R$.`],
        [T`Sur quelle partie appliquer le théorème des bornes atteintes ?`, T`Sur la boule fermée de centre $0$ et de rayon $R$ : $f$ y a un minimum, en un point $a$. Et $f(a)\leqslant f(0)$.`],
        [T`Conclus.`, T`Hors de la boule, $f(x)>f(0)\geqslant f(a)$. Donc $f(a)$ est le minimum sur $\mathbb{R}^p$. $\mathbb{R}^p$ est ouvert : si $f$ est de classe $\mathcal{C}^1$, $a$ est critique.`]
      ] },
    { type: "prop", titre: "D'autres arguments", items: [
      T`<strong>Une inégalité.</strong> $f(x)-f(a)$ est une somme de carrés, ou une inégalité connue conclut.`,
      T`<strong>Une limite.</strong> $f(x,0)\to+\infty$ suffit pour dire qu'il n'y a <strong>pas</strong> de maximum global.`,
      T`<strong>Une variable après l'autre.</strong> On minimise en $y$ pour $x$ fixé, puis on étudie la fonction de $x$ obtenue.`,
      T`<strong>Comparer.</strong> Une fois l'existence prouvée, on calcule $f$ en chaque suspect : la nature des points critiques est inutile.`
    ] },
    { type: "methode", titre: "Sur un fermé borné : dedans, puis au bord",
      texte: T`On justifie l'existence. On cherche les points critiques intérieurs. On étudie $f$ sur le bord avec un paramétrage. On compare toutes les valeurs.`,
      exemple: T`Extremums de $f(x,y)=x^2+y^2-x$ sur le disque $x^2+y^2\leqslant1$.`,
      etapes: [
        ["Existence", T`Le disque est fermé et borné, et $f$ est continue : les extremums existent.`],
        ["Dedans", T`$2x-1=0$ et $2y=0$ : un seul point critique, $\left(\frac12,0\right)$, où $f=-\frac14$.`],
        ["Au bord", T`$x=\cos t$ et $y=\sin t$ : $f=1-\cos t$, qui varie de $0$ à $2$.`],
        ["Comparer", T`Le minimum est $-\frac14$, en $\left(\frac12,0\right)$. Le maximum est $2$, en $(-1,0)$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier le bord", T`Un extremum situé sur le bord n'est pas forcément un point critique.`],
      ["Oublier de prouver l'existence", T`Sur $\mathbb{R}^2$, une fonction peut avoir un seul point critique, qui est un minimum local, sans avoir de minimum global.`],
      ["Oublier les coins", T`Pour un triangle ou un carré, on étudie chaque côté, extrémités comprises.`]
    ] }
  ],
  atoi: T`Trouve le maximum de $f(x,y)=xy(3-x-y)$ sur le triangle $x\geqslant0$, $y\geqslant0$, $x+y\leqslant3$. Pourquoi $g(x,y)=x^2+y^2+\cos(x+y)$ a-t-elle un minimum global sur $\mathbb{R}^2$ ?`
},
/* ================================================================== 33.10 */
{
  id: "lagrange", num: "33.10", fil: ["mp"], titre: "Optimiser sous contrainte", court: "Multiplicateur de Lagrange", duree: 45,
  accroche: T`Tu marches sur un sentier qui traverse une montagne. Tu n'es pas libre d'aller au sommet : tu dois rester sur le chemin. Au point le plus haut du sentier, une chose est sûre : le sentier y suit une ligne de niveau. Cette remarque de promeneur est le théorème de Lagrange.`,
  avant: [["Gradient et accroissements", "suivre-gradient"], ["Tangentes et plans tangents", "surfaces-tangentes"], ["Extremums globaux", "extremums-globaux"]],
  vignette: "contraintefig",
  blocs: [
    { type: "def", titre: "Vecteurs tangents", figure: "contraintefig",
      texte: T`Soit $X$ une partie d'un espace $E$ de dimension finie, et $x\in X$. Un vecteur $v$ est <strong>tangent</strong> à $X$ en $x$ s'il existe $\varepsilon>0$ et un arc $\gamma:{]}-\varepsilon\,;\,\varepsilon[{}\to X$, dérivable en $0$, tel que $\gamma(0)=x$ et $\gamma'(0)=v$. On note $T_xX$ l'ensemble de ces vecteurs.`,
      liste: [T`Sous-espace affine $X=x+F$ : $T_xX=F$.`, T`Sphère de centre $0$, dans un espace euclidien : $T_xX$ est l'orthogonal de $x$.`, T`Surface $z=g(x,y)$ : $T_xX$ est la direction du plan tangent.`],
      suite: T`Sur la figure, la contrainte est la courbe bleue. Cherche où les deux gradients s'alignent.` },
    { type: "prop", titre: "Partie définie par une équation", items: [
      T`<strong>Énoncé.</strong> Soit $g:U\to\mathbb{R}$ de classe $\mathcal{C}^1$ et $X=\{x\in U,\ g(x)=0\}$. Si $x\in X$ et si $\mathrm{d}g(x)\neq0$, alors $T_xX=\mathrm{Ker}\,\mathrm{d}g(x)$.`,
      T`La démonstration est hors programme. Une seule inclusion est facile : si $g\big(\gamma(t)\big)=0$ pour tout $t$, on dérive en $0$, et $\mathrm{d}g(x)\cdot v=0$.`,
      T`<strong>Avec un gradient.</strong> $T_xX$ est l'hyperplan orthogonal à $\nabla g(x)$.`
    ] },
    { type: "thm", titre: "Extremum sur une partie", colle: T`si la restriction de $f$ à $X$ a un extremum local en $x$, $\mathrm{d}f(x)$ s'annule sur les vecteurs tangents à $X$ en $x$`,
      enonce: T`Soit $f$ différentiable sur un ouvert $U$, $X\subset U$ et $x\in X$. Si la restriction de $f$ à $X$ a un extremum local en $x$, alors $\mathrm{d}f(x)\cdot v=0$ pour tout $v\in T_xX$.`,
      demo: [
        [T`Soit $v\in T_xX$ et $\gamma$ un arc associé. Quelle fonction d'une variable étudier ?`, T`$\varphi=f\circ\gamma$ : elle a un extremum local en $0$, et elle est dérivable en $0$.`, T`Soit $v\in T_xX$ et $\gamma$ un arc de $X$, dérivable en $0$, tel que $\gamma(0)=x$ et $\gamma'(0)=v$. $\varphi=f\circ\gamma$ est dérivable en $0$. $\gamma$ est continue en $0$ et à valeurs dans $X$ : $\varphi$ a un extremum local en $0$, point intérieur à son intervalle de définition.`],
        [T`Conclus.`, T`$\varphi'(0)=0$, et $\varphi'(0)=\mathrm{d}f(x)\cdot v$.`]
      ] },
    { type: "thm", titre: "Multiplicateur de Lagrange", colle: T`si $f$ a un extremum local en $x$ sous la contrainte $g=0$, et si $\mathrm{d}g(x)\neq0$, alors $\mathrm{d}f(x)=\lambda\,\mathrm{d}g(x)$`,
      enonce: T`Soit $f$ et $g$ de classe $\mathcal{C}^1$ sur un ouvert $U$, à valeurs réelles, et $X=\{x\in U,\ g(x)=0\}$. Si la restriction de $f$ à $X$ a un extremum local en $x$, et si $\mathrm{d}g(x)\neq0$, il existe $\lambda\in\mathbb{R}$ tel que $\mathrm{d}f(x)=\lambda\,\mathrm{d}g(x)$. Avec les gradients : $\nabla f(x)=\lambda\,\nabla g(x)$.`,
      demo: [
        [T`Compare les noyaux de $\mathrm{d}f(x)$ et de $\mathrm{d}g(x)$.`, T`$\mathrm{d}f(x)$ s'annule sur $T_xX=\mathrm{Ker}\,\mathrm{d}g(x)$ : $\mathrm{Ker}\,\mathrm{d}g(x)\subset\mathrm{Ker}\,\mathrm{d}f(x)$.`],
        [T`Pourquoi ces deux formes linéaires sont-elles colinéaires ?`, T`On choisit $w$ tel que $\mathrm{d}g(x)\cdot w=1$. Tout $h$ s'écrit $h=\big(\mathrm{d}g(x)\cdot h\big)w+k$, avec $k\in\mathrm{Ker}\,\mathrm{d}g(x)$. Donc $\mathrm{d}f(x)\cdot h=\lambda\,\mathrm{d}g(x)\cdot h$, avec $\lambda=\mathrm{d}f(x)\cdot w$.`, T`$\mathrm{d}g(x)\neq0$ : il existe $w$ tel que $\mathrm{d}g(x)\cdot w=1$. Soit $h$ un vecteur et $k=h-\big(\mathrm{d}g(x)\cdot h\big)w$. $\mathrm{d}g(x)\cdot k=0$, donc $\mathrm{d}f(x)\cdot k=0$. Ainsi, $\mathrm{d}f(x)\cdot h=\big(\mathrm{d}g(x)\cdot h\big)\big(\mathrm{d}f(x)\cdot w\big)$. On pose $\lambda=\mathrm{d}f(x)\cdot w$.`]
      ] },
    { type: "methode", titre: "Chercher un extremum sous contrainte",
      texte: T`On prouve que l'extremum existe. On vérifie que $\nabla g$ ne s'annule pas sur la contrainte. On résout $\nabla f=\lambda\nabla g$ avec $g=0$. On compare les valeurs.`,
      exemple: T`Maximum et minimum de $f(x,y)=xy$ sur l'ellipse $x^2+4y^2=8$.`,
      etapes: [
        ["Existence", T`L'ellipse est fermée et bornée, et $f$ est continue.`],
        ["Contrainte", T`$g(x,y)=x^2+4y^2-8$ et $\nabla g=(2x,8y)$ : il ne s'annule qu'en $(0,0)$, qui n'est pas sur l'ellipse.`],
        ["Résoudre", T`$y=2\lambda x$ et $x=8\lambda y$ : $xy$ n'est pas nul, et $x^2=4y^2$. Avec la contrainte, $x^2=4$ et $y^2=1$. (Si $x$ ou $y$ est nul, l'autre l'est aussi.)`],
        ["Comparer", T`$f(2,1)=f(-2,-1)=2$ est le maximum ; $f(2,-1)=f(-2,1)=-2$ est le minimum.`]
      ] },
    { type: "pieges", items: [
      [T`Chercher les points où $\nabla f=0$`, T`Ils n'ont aucune raison d'être sur la contrainte. C'est $\nabla f=\lambda\nabla g$ qu'il faut résoudre.`],
      [T`Oublier les points où $\nabla g=0$`, T`Le théorème ne dit rien en ces points : il faut les examiner à part.`],
      ["Croire que la condition suffit", T`Elle donne des suspects. L'existence, puis la comparaison des valeurs, permettent de conclure.`]
    ] }
  ],
  atoi: T`Soit $S$ symétrique réelle et $f(x)=x^\top Sx$ sur la sphère unité de $\mathbb{R}^p$. Que dit le théorème de Lagrange en un point où $f$ est maximale ? Quel grand théorème retrouves-tu ainsi ?`
}
];
