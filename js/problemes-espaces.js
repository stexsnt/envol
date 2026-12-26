"use strict";
/* Problème original du chapitre 12 : les réactions chimiques forment un noyau, et les énergies de réaction une forme linéaire.
   Fiches utiles : 12.3, 12.5, 12.7 et 12.8. Accessible à toutes les filières. Valeurs à 25 °C, eau à l'état de vapeur. */
const PROBLEMES_ESPACES = [{
  id: "reactions-independantes", titre: "Combien de réactions faut-il mesurer ?", minutes: 110, fiches: ["familles-libres", "dimension", "noyau-image", "theoreme-rang"],
  intro: T`Dans une usine qui fabrique de l'hydrogène à partir de méthane circulent six gaz : le méthane, le dioxygène, le dioxyde de carbone, le monoxyde de carbone, la vapeur d'eau et le dihydrogène. On peut écrire entre eux une infinité de réactions équilibrées. Faut-il mesurer l'énergie de chacune ? Non : quelques mesures suffisent, et l'algèbre linéaire dit exactement combien. Elle explique aussi pourquoi les chimistes ont le droit de fixer eux-mêmes l'énergie de certains corps.`,
  parties: [
    { titre: "A. Compter les atomes", questions: [
      { pts: 1, enonce: T`On range les six gaz dans l'ordre $\mathrm{CH_4}$, $\mathrm{O_2}$, $\mathrm{CO_2}$, $\mathrm{CO}$, $\mathrm{H_2O}$, $\mathrm{H_2}$. Une réaction est codée par un vecteur $x=(x_1,\ldots,x_6)$ de $\mathbb{R}^6$ : $x_i$ est la quantité de gaz numéro $i$ produite, comptée négativement si ce gaz est consommé. Soit $\varphi:\mathbb{R}^6\to\mathbb{R}^3$ l'application qui donne la variation du nombre d'atomes de carbone, d'hydrogène et d'oxygène.<br>Donner $\varphi(x)$, et justifier que $\varphi$ est linéaire.`,
        indices: [T`Combien d'atomes de chaque sorte y a-t-il dans une molécule de $\mathrm{H_2O}$ ? Et dans $x_5$ molécules ?`],
        corrige: [T`Les trois coordonnées de $\varphi(x)$ sont $x_1+x_3+x_4$ pour le carbone, $4x_1+2x_5+2x_6$ pour l'hydrogène et $2x_2+2x_3+x_4+x_5$ pour l'oxygène.`, T`Chacune est une combinaison linéaire des $x_i$ : $\varphi$ est linéaire.`] },
      { pts: 1, enonce: T`Une réaction est <strong>équilibrée</strong> si aucun atome n'apparaît ni ne disparaît. Montrer que l'ensemble $R$ des réactions équilibrées est un sous-espace vectoriel de $\mathbb{R}^6$.`,
        indices: [T`Quelle est la valeur de $\varphi(x)$ pour une réaction équilibrée ?`],
        corrige: [T`Une réaction est équilibrée si et seulement si $\varphi(x)=(0,0,0)$. Donc $R=\mathrm{Ker}\,\varphi$ : c'est un sous-espace vectoriel.`] },
      { pts: 2, enonce: T`En calculant les images de $e_2$, $e_4$ et $e_6$, montrer que $\varphi$ est surjective. En déduire la dimension de $R$.`,
        attendu: NB(3, [er("2", T`Applique le théorème du rang : quelle est la dimension de l'espace de départ ?`), er("6", T`C'est la dimension de l'espace de départ. Que retire le rang ?`)], { prefixe: T`\dim R=` }),
        indices: [T`$\varphi(e_i)$ est le nombre d'atomes de chaque sorte dans une molécule du gaz numéro $i$. Ces trois images sont-elles libres ?`],
        correction: T`$\varphi(e_2)=(0,0,2)$, $\varphi(e_4)=(1,0,1)$ et $\varphi(e_6)=(0,2,0)$. Ces trois vecteurs forment une famille libre de $\mathbb{R}^3$, donc une base : $\varphi$ est surjective, de rang $3$. D'après le théorème du rang, $\dim R=6-3=3$.` },
      { pts: 2, enonce: T`On considère les trois combustions suivantes.<br>$r_1$ : $\mathrm{CH_4}+2\,\mathrm{O_2}\to\mathrm{CO_2}+2\,\mathrm{H_2O}$<br>$r_2$ : $\mathrm{CO}+\frac12\mathrm{O_2}\to\mathrm{CO_2}$<br>$r_3$ : $\mathrm{H_2}+\frac12\mathrm{O_2}\to\mathrm{H_2O}$<br>Les écrire comme des vecteurs de $\mathbb{R}^6$, et montrer que $(r_1,r_2,r_3)$ est une base de $R$.`,
        indices: [T`Regarde les coordonnées numéro $1$, $4$ et $6$ d'une combinaison nulle.`],
        corrige: [T`$r_1=(-1,-2,1,0,2,0)$, $r_2=\Big(0,-\frac12,1,-1,0,0\Big)$ et $r_3=\Big(0,-\frac12,0,0,1,-1\Big)$. On vérifie que leur image par $\varphi$ est nulle : ce sont des vecteurs de $R$.`, T`Si $ar_1+br_2+cr_3=0$, les coordonnées $1$, $4$ et $6$ donnent $-a=0$, $-b=0$ et $-c=0$. La famille est libre, elle a $3$ vecteurs et $\dim R=3$ : c'est une base de $R$.`] }
    ] },
    { titre: "B. Toutes les réactions, à partir de trois", questions: [
      { pts: 2, enonce: T`Le <strong>reformage</strong> du méthane est la réaction $s$ : $\mathrm{CH_4}+\mathrm{H_2O}\to\mathrm{CO}+3\,\mathrm{H_2}$. Quelles sont ses coordonnées dans la base $(r_1,r_2,r_3)$ ?`,
        attendu: { type: "nuplet", valeur: "1;-1;-3", erreurs: [er("1;1;3", T`$\mathrm{CO}$ et $\mathrm{H_2}$ sont produits par $s$, et consommés par $r_2$ et $r_3$.`), er("1;-1;3", T`Vérifie le signe de la dernière coordonnée.`)] },
        indices: [T`$\mathrm{CH_4}$ n'apparaît que dans $r_1$, $\mathrm{CO}$ que dans $r_2$, $\mathrm{H_2}$ que dans $r_3$. Que lis-tu ?`],
        correction: T`$s=(-1,0,0,1,-1,3)$. Dans $s=ar_1+br_2+cr_3$, la coordonnée $1$ donne $a=1$, la coordonnée $4$ donne $b=-1$ et la coordonnée $6$ donne $c=-3$. On vérifie les autres, par exemple $\mathrm{O_2}$ : $-2+\frac12+\frac32=0$.` },
      { pts: 2, enonce: T`Soit $G$ l'ensemble des réactions équilibrées qui ne font pas intervenir le dioxygène. Montrer que $G$ est un sous-espace vectoriel, et déterminer sa dimension.`,
        attendu: NB(2, [er("5", T`On cherche dans $R$, pas dans $\mathbb{R}^6$.`), er("3", T`La condition $x_2=0$ n'est pas vérifiée par toutes les réactions de $R$.`)], { prefixe: T`\dim G=` }),
        indices: [T`$G$ est le noyau d'une application linéaire de $R$ dans $\mathbb{R}$. Laquelle ? Quel est son rang ?`],
        correction: T`$G$ est le noyau de $\theta:R\to\mathbb{R}$, $x\mapsto x_2$, qui est linéaire. $\theta(r_1)=-2\neq0$, donc $\theta$ est de rang $1$. D'après le théorème du rang, $\dim G=3-1=2$.` },
      { pts: 1, enonce: T`Le <strong>gaz à l'eau</strong> réagit suivant $g$ : $\mathrm{CO}+\mathrm{H_2O}\to\mathrm{CO_2}+\mathrm{H_2}$. Montrer que $(s,g)$ est une base de $G$. Comment obtenir une réaction qui transforme $\mathrm{CH_4}$ et $\mathrm{H_2O}$ en $\mathrm{CO_2}$ et $\mathrm{H_2}$ seulement ?`,
        indices: [T`Que faut-il vérifier, puisque l'on connaît la dimension de $G$ ?`],
        corrige: [T`$s$ et $g$ sont équilibrées et n'utilisent pas $\mathrm{O_2}$. Elles ne sont pas colinéaires : $\mathrm{CH_4}$ intervient dans $s$ et pas dans $g$. Or $\dim G=2$ : c'est une base de $G$.`, T`On élimine $\mathrm{CO}$ : $s+g$ est la réaction $\mathrm{CH_4}+2\,\mathrm{H_2O}\to\mathrm{CO_2}+4\,\mathrm{H_2}$.`] }
    ] },
    { titre: "C. Trois mesures suffisent", questions: [
      { pts: 2, enonce: T`La loi de Hess affirme que l'énergie échangée est une application linéaire $h:R\to\mathbb{R}$ : si l'on combine des réactions, on combine leurs énergies de la même façon. On a mesuré, en kilojoules par mole, $h(r_1)=-802{,}3$, $h(r_2)=-283{,}0$ et $h(r_3)=-241{,}8$. Calculer $h(s)$.`,
        attendu: NB("206{,}1", [er("-1810{,}7", T`Vérifie les signes des coordonnées de $s$.`), er("-206{,}1", T`Vérifie le signe : $h(s)=h(r_1)-h(r_2)-3h(r_3)$.`)], { prefixe: "h(s)=" }),
        indices: [T`Tu connais les coordonnées de $s$. Que donne la linéarité ?`],
        correction: T`$h(s)=h(r_1)-h(r_2)-3h(r_3)=-802{,}3+283{,}0+725{,}4=206{,}1$. Le reformage consomme de l'énergie : il faut chauffer.` },
      { pts: 1, enonce: T`Justifier que les valeurs $h(r_1)$, $h(r_2)$ et $h(r_3)$ déterminent l'énergie de toutes les réactions équilibrées. Montrer que deux mesures, en revanche, ne suffisent jamais.`,
        indices: [T`Une application linéaire est déterminée par les images d'une base. Et si l'on ne connaît $h$ que sur deux vecteurs ?`],
        corrige: [T`$(r_1,r_2,r_3)$ est une base de $R$ : elle détermine $h$.`, T`Deux réactions $a$ et $b$ n'engendrent pas $R$. Il existe un vecteur $c$ de $R$ hors de $\mathrm{Vect}(a,b)$. Si $(a,b)$ est libre, $(a,b,c)$ est une base, et on peut choisir $h(c)$ librement sans changer $h(a)$ ni $h(b)$. Si $(a,b)$ est liée, on connaît encore moins de choses.`] },
      { pts: 2, enonce: T`Un laboratoire ne peut mesurer que trois énergies. Peut-il choisir $r_1$, $s$ et $g$ ? Et $r_2$, $r_3$ et $g$ ?`,
        indices: [T`Écris $s$ et $g$ dans la base $(r_1,r_2,r_3)$. Dans quel cas a-t-on une base de $R$ ?`],
        corrige: [T`$g=r_2-r_3$ et $s=r_1-r_2-3r_3$.`, T`$(r_1,s,g)$ : si $ar_1+bs+cg=0$, alors $a+b=0$, $-b+c=0$ et $-3b-c=0$. On additionne les deux dernières : $-4b=0$, donc $b=0$, puis $c=0$ et $a=0$. C'est une famille libre de trois vecteurs, donc une base : ce choix convient.`, T`$(r_2,r_3,g)$ est liée, car $g=r_2-r_3$ : ce choix ne convient pas. La troisième mesure est inutile, et l'énergie de $r_1$ reste inconnue.`] }
    ] },
    { titre: "D. Pourquoi les chimistes choisissent des zéros", questions: [
      { pts: 1, enonce: T`On voudrait attribuer une énergie à chaque gaz, et non plus à chaque réaction : on cherche une application linéaire $\psi:\mathbb{R}^6\to\mathbb{R}$ telle que $\psi(x)=h(x)$ pour tout $x\in R$. Soit $S=\mathrm{Vect}(e_2,e_4,e_6)$. Montrer que $\mathbb{R}^6=R\oplus S$.`,
        indices: [T`Que vaut $\varphi$ sur un vecteur de $R$ ? Et sur les trois vecteurs $e_2$, $e_4$, $e_6$ ?`],
        corrige: [T`Soit $x=ae_2+be_4+ce_6$ dans $R$. Alors $a\varphi(e_2)+b\varphi(e_4)+c\varphi(e_6)=0$, et ces trois images forment une famille libre : $x=0$. Donc $R\cap S=\{0\}$. Comme $\dim R+\dim S=3+3=6$, les deux sous-espaces sont supplémentaires.`] },
      { pts: 1, enonce: T`En déduire qu'il existe une unique application linéaire $\psi$ qui prolonge $h$ et qui est nulle sur $S$. Calculer alors $\psi(e_5)$, l'énergie attribuée à la vapeur d'eau.`,
        attendu: NB("-241{,}8", [er("241{,}8", T`Dans $r_3$, $\mathrm{H_2O}$ est produit : son coefficient est $+1$.`)], { prefixe: T`\psi(e_5)=` }),
        indices: [T`Une base de $R$ suivie d'une base de $S$ est une base de $\mathbb{R}^6$. Et $r_3=-\frac12e_2+e_5-e_6$.`],
        correction: T`Une base de $R$ suivie d'une base de $S$ est une base de $\mathbb{R}^6$ : $\psi$ est déterminée, de façon unique, par ses valeurs sur ces six vecteurs. $\psi(r_3)=-\frac12\psi(e_2)+\psi(e_5)-\psi(e_6)=\psi(e_5)$, donc $\psi(e_5)=h(r_3)=-241{,}8$.` },
      { pts: 2, enonce: T`Soit $\psi$ et $\psi'$ deux applications linéaires qui prolongent $h$. Montrer qu'il existe une forme linéaire $\alpha$ sur $\mathbb{R}^3$ telle que $\psi'-\psi=\alpha\circ\varphi$. Interpréter : quelle liberté a-t-on pour choisir les énergies des six gaz ?`,
        indices: [T`$\psi'-\psi$ est nulle sur $R$. Définis $\alpha$ par ses valeurs sur la base $\big(\varphi(e_2),\varphi(e_4),\varphi(e_6)\big)$ de $\mathbb{R}^3$.`],
        corrige: [T`Soit $\delta=\psi'-\psi$ : elle est nulle sur $R$. Soit $\alpha$ la forme linéaire sur $\mathbb{R}^3$ telle que $\alpha(\varphi(e_i))=\delta(e_i)$ pour $i=2$, $4$ et $6$ : elle existe, car ces trois vecteurs forment une base de $\mathbb{R}^3$. $\alpha\circ\varphi$ et $\delta$ coïncident sur $S$. Elles sont toutes deux nulles sur $R$. Comme $\mathbb{R}^6=R\oplus S$, elles sont égales.`, T`$\alpha$ attribue une énergie arbitraire à chaque atome de carbone, d'hydrogène et d'oxygène. Ajouter ces énergies ne change aucune énergie de réaction, puisque les atomes se conservent. On a donc $3$ degrés de liberté, un par élément : c'est pourquoi les chimistes peuvent décider que l'énergie de $\mathrm{O_2}$, de $\mathrm{H_2}$ et du carbone solide est nulle.`] }
    ] }
  ]
}];
