"use strict";
/* Fiches de cours du chapitre 23 (deuxième année) : espaces vectoriels normés. Format décrit en tête de cours-suites.js.
   Chapitre absent du programme de PT. Fiches 23.1 à 23.7 : MP, MPI, PC, PSI. Fiches 23.8 à 23.10 : MP et MPI seulement
   (norme subordonnée hors programme en PC et PSI ; compacité et connexité par arcs absentes).
   Équivalence des normes en dimension finie et, en PC et PSI, théorème des bornes atteintes : admis. */
const COURS_NORMES = [
/* ================================================================== 23.1 */
{
  id: "normes-distances", num: "23.1", titre: "Normes, distances et boules", court: "Normes et boules", duree: 45,
  accroche: T`Un oiseau, un taxi et le roi d'un échiquier ne mesurent pas les distances de la même façon. Tous les trois ont raison. Une norme, c'est une manière cohérente de mesurer, et elle s'applique aussi bien à des matrices ou à des fonctions.`,
  avant: [["Norme et Cauchy-Schwarz", "cauchy-schwarz"], ["Borne supérieure", "borne-superieure"], ["Module et inégalité triangulaire", "module"]],
  vignette: "boulesfig",
  blocs: [
    { type: "def", titre: "Norme", figure: "boulesfig",
      texte: T`Soit $E$ un espace vectoriel sur $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$. Une <strong>norme</strong> sur $E$ est une application $N:E\to\mathbb{R}_+$ telle que, pour tous $x,y\in E$ et $\lambda\in\mathbb{K}$ :`,
      liste: [T`$N(x)=0\Rightarrow x=0$ (séparation) ;`, T`$N(\lambda x)=|\lambda|\,N(x)$ (homogénéité) ;`, T`$N(x+y)\leqslant N(x)+N(y)$ (inégalité triangulaire).`],
      suite: T`On la note souvent $\|\cdot\|$. La <strong>distance</strong> de $x$ à $y$ est alors $d(x,y)=\|x-y\|$.` },
    { type: "prop", titre: "Les normes usuelles", items: [
      T`<strong>Sur $\mathbb{K}^n$</strong>, avec $x=(x_1,\ldots,x_n)$ : $\|x\|_1=\sum_{i=1}^{n}|x_i|$, $\|x\|_2=\sqrt{\sum_{i=1}^{n}|x_i|^2}$ et $\|x\|_\infty=\max_i|x_i|$.`,
      T`<strong>Avec un produit scalaire</strong> : $\|x\|=\sqrt{\langle x,x\rangle}$.`,
      T`<strong>Fonctions bornées</strong> sur un ensemble $X$ : $\|f\|_\infty=\sup_{t\in X}|f(t)|$.`,
      T`<strong>Fonctions continues</strong> sur $[a\,;\,b]$, avec $a<b$ : $\|f\|_1=\int_a^b|f|$ et $\|f\|_2=\sqrt{\int_a^b|f|^2}$.`
    ] },
    { type: "thm", titre: "La norme infinie", colle: T`$f\mapsto\sup|f|$ est une norme sur l'espace des fonctions bornées`,
      enonce: T`$\|\cdot\|_\infty$ est une norme sur l'espace vectoriel des fonctions bornées de $X$ dans $\mathbb{K}$.`,
      demo: [
        [T`Pourquoi $\|f\|_\infty$ existe-t-elle ? Que dire si elle est nulle ?`, T`$\{|f(t)|\}$ est une partie non vide et majorée de $\mathbb{R}$. Si sa borne supérieure est $0$, $|f(t)|\leqslant0$ pour tout $t$ : $f=0$.`, T`$f$ est bornée, donc $\{|f(t)|,\ t\in X\}$ est non vide et majorée : sa borne supérieure existe, et elle est positive. Si elle est nulle, $|f(t)|\leqslant0$ pour tout $t$, donc $f=0$.`],
        [T`Et l'homogénéité ?`, T`$|\lambda f(t)|=|\lambda|\,|f(t)|$, et $\sup(kA)=k\sup A$ si $k\geqslant0$.`, T`Pour tout $t$, $|\lambda f(t)|=|\lambda|\,|f(t)|$. Comme $\sup(kA)=k\sup A$ pour $k\geqslant0$, $\|\lambda f\|_\infty=|\lambda|\,\|f\|_\infty$.`],
        [T`Démontre l'inégalité triangulaire.`, T`Pour tout $t$, $|f(t)+g(t)|\leqslant|f(t)|+|g(t)|\leqslant\|f\|_\infty+\|g\|_\infty$. C'est un majorant, donc la borne supérieure ne le dépasse pas.`, T`Pour tout $t$, $|(f+g)(t)|\leqslant|f(t)|+|g(t)|\leqslant\|f\|_\infty+\|g\|_\infty$. Ce nombre majore $|f+g|$, donc il est au moins égal à la borne supérieure $\|f+g\|_\infty$.`]
      ] },
    { type: "thm", titre: "L'inégalité triangulaire renversée", colle: T`$\big|\|x\|-\|y\|\big|\leqslant\|x-y\|$`,
      enonce: T`Pour tous $x,y\in E$, $\big|\|x\|-\|y\|\big|\leqslant\|x-y\|$.`,
      demo: [
        [T`Écris $x=(x-y)+y$.`, T`$\|x\|\leqslant\|x-y\|+\|y\|$, donc $\|x\|-\|y\|\leqslant\|x-y\|$.`, T`$x=(x-y)+y$, donc $\|x\|\leqslant\|x-y\|+\|y\|$, soit $\|x\|-\|y\|\leqslant\|x-y\|$.`],
        [T`Échange les rôles de $x$ et de $y$.`, T`$\|y\|-\|x\|\leqslant\|y-x\|=\|x-y\|$. Les deux inégalités donnent la valeur absolue.`, T`En échangeant $x$ et $y$, $\|y\|-\|x\|\leqslant\|y-x\|=\|x-y\|$. Donc $\big|\|x\|-\|y\|\big|\leqslant\|x-y\|$.`]
      ] },
    { type: "def", titre: "Boules, parties bornées, convexes",
      texte: T`Soit $a\in E$ et $r>0$. La <strong>boule ouverte</strong> $B(a,r)$ est l'ensemble des $x$ tels que $\|x-a\|<r$. La <strong>boule fermée</strong> correspond à $\|x-a\|\leqslant r$, et la <strong>sphère</strong> à $\|x-a\|=r$. Une partie $A$ est <strong>bornée</strong> s'il existe $M$ tel que $\|x\|\leqslant M$ pour tout $x\in A$. Elle est <strong>convexe</strong> si, pour tous $x,y\in A$, elle contient le segment $[x\,;\,y]$ :`,
      formule: T`\forall t\in[0\,;\,1],\quad(1-t)x+ty\in A` },
    { type: "thm", titre: "Une boule est convexe", colle: "toute boule est convexe",
      enonce: T`Dans un espace vectoriel normé, toute boule, ouverte ou fermée, est convexe.`,
      demo: [
        [T`Soit $x,y\in B(a,r)$ et $z=(1-t)x+ty$, avec $t\in[0\,;\,1]$. Écris $z-a$ avec $x-a$ et $y-a$.`, T`$z-a=(1-t)(x-a)+t(y-a)$.`, T`Soit $x,y\in B(a,r)$, $t\in[0\,;\,1]$ et $z=(1-t)x+ty$. Comme $(1-t)+t=1$, $z-a=(1-t)(x-a)+t(y-a)$.`],
        [T`Majore sa norme.`, T`$\|z-a\|\leqslant(1-t)\|x-a\|+t\|y-a\|<r$, car $1-t$ et $t$ sont positifs et ne sont pas nuls ensemble.`, T`$\|z-a\|\leqslant(1-t)\|x-a\|+t\|y-a\|$. Les coefficients $1-t$ et $t$ sont positifs, et l'un au moins n'est pas nul : cette somme est strictement inférieure à $(1-t)r+tr=r$. Pour une boule fermée, on remplace $<$ par $\leqslant$.`]
      ] },
    { type: "methode", titre: "Montrer qu'une application est une norme",
      texte: T`On vérifie d'abord que $N$ est bien définie et positive. L'homogénéité et l'inégalité triangulaire viennent souvent toutes seules. L'attention se porte sur la <strong>séparation</strong>.`,
      exemple: T`Sur l'espace des fonctions de classe $C^1$ sur $[0\,;\,1]$, $N(f)=|f(0)|+\int_0^1|f'|$.`,
      etapes: [
        ["Homogénéité, triangle", T`$(\lambda f)'=\lambda f'$ et $(f+g)'=f'+g'$. On applique l'inégalité triangulaire des modules, puis on intègre.`],
        ["Séparation", T`Si $N(f)=0$, les deux termes, positifs, sont nuls. $|f'|$ est continue, positive et d'intégrale nulle : $f'=0$, donc $f$ est constante.`],
        ["Conclure", T`$f(0)=0$, donc $f=0$. Sans le terme $|f(0)|$, les fonctions constantes auraient une norme nulle.`]
      ] },
    { type: "pieges", items: [
      ["Oublier une valeur absolue", T`$(x,y)\mapsto|x+y|$ n'est pas une norme sur $\mathbb{R}^2$ : elle s'annule en $(1,-1)$.`],
      ["Oublier la continuité", T`Pour $\int_a^b|f|=0\Rightarrow f=0$, il faut que $f$ soit continue. C'est elle qui donne la séparation.`],
      ["Croire qu'une boule est ronde", T`Pour $\|\cdot\|_\infty$, une boule de $\mathbb{R}^2$ est un carré. Pour $\|\cdot\|_1$, c'est un carré posé sur une pointe.`]
    ] }
  ],
  atoi: T`Pour quels réels $a$ l'application $N(x,y)=|x+ay|+|x-y|$ est-elle une norme sur $\mathbb{R}^2$ ? Dessine la boule de centre $0$ et de rayon $1$ pour $a=1$.`
},
/* ================================================================== 23.2 */
{
  id: "suites-evn", num: "23.2", titre: "Suites dans un espace normé", court: "Suites", duree: 40,
  accroche: T`Une suite de matrices, une suite de fonctions : que veut dire « tendre vers » ? Une norme ramène la question à une suite de nombres positifs, et tu sais déjà étudier ces suites-là.`,
  avant: [["Limite d'une suite", "limite"], ["Suites extraites", "extraites"], ["Normes, distances et boules", "normes-distances"]],
  vignette: "suitefig",
  blocs: [
    { type: "def", titre: "Convergence", figure: "suitefig",
      texte: T`Soit $(x_n)$ une suite d'éléments d'un espace vectoriel normé $E$, et $\ell\in E$. On dit que $(x_n)$ <strong>converge</strong> vers $\ell$, et l'on note $x_n\to\ell$, si`,
      formule: T`\|x_n-\ell\|\to0`,
      suite: T`Autrement dit : toute boule de centre $\ell$ contient tous les $x_n$ à partir d'un certain rang. Une suite qui ne converge vers aucun élément de $E$ <strong>diverge</strong>.` },
    { type: "thm", titre: "Premières propriétés", colle: "l'unicité de la limite, et le caractère borné d'une suite convergente",
      enonce: T`Une suite convergente a une seule limite. Elle est bornée. Si $x_n\to\ell$, alors $\|x_n\|\to\|\ell\|$, et toutes ses suites extraites tendent vers $\ell$.`,
      demo: [
        [T`Suppose $x_n\to\ell$ et $x_n\to\ell'$. Majore $\|\ell-\ell'\|$.`, T`$\|\ell-\ell'\|\leqslant\|\ell-x_n\|+\|x_n-\ell'\|\to0$, donc $\|\ell-\ell'\|=0$.`, T`Si $x_n\to\ell$ et $x_n\to\ell'$, alors, pour tout $n$, $\|\ell-\ell'\|\leqslant\|\ell-x_n\|+\|x_n-\ell'\|$. Le membre de droite tend vers $0$ : $\|\ell-\ell'\|=0$ et $\ell=\ell'$.`],
        [T`Que donne l'inégalité triangulaire renversée ?`, T`$\big|\|x_n\|-\|\ell\|\big|\leqslant\|x_n-\ell\|\to0$. La suite réelle $(\|x_n\|)$ converge, donc elle est bornée.`, T`$\big|\|x_n\|-\|\ell\|\big|\leqslant\|x_n-\ell\|\to0$, donc $\|x_n\|\to\|\ell\|$. Cette suite réelle converge : elle est bornée.`],
        [T`Et une suite extraite ?`, T`$(\|x_{\varphi(n)}-\ell\|)$ est extraite d'une suite de réels qui tend vers $0$.`, T`Si $\varphi$ est strictement croissante, $(\|x_{\varphi(n)}-\ell\|)$ est extraite d'une suite réelle qui tend vers $0$ : elle tend vers $0$.`]
      ] },
    { type: "thm", titre: "Opérations", colle: T`si $x_n\to x$ et $\lambda_n\to\lambda$, alors $\lambda_nx_n\to\lambda x$`,
      enonce: T`Si $x_n\to x$ et $y_n\to y$ dans $E$, et si $\lambda_n\to\lambda$ dans $\mathbb{K}$, alors $x_n+y_n\to x+y$ et $\lambda_nx_n\to\lambda x$.`,
      demo: [
        [T`Pour la somme, majore $\|(x_n+y_n)-(x+y)\|$.`, T`C'est au plus $\|x_n-x\|+\|y_n-y\|$, qui tend vers $0$.`, T`$\|(x_n+y_n)-(x+y)\|\leqslant\|x_n-x\|+\|y_n-y\|\to0$.`],
        [T`Pour le produit, fais apparaître $x_n-x$ et $\lambda_n-\lambda$.`, T`$\lambda_nx_n-\lambda x=\lambda_n(x_n-x)+(\lambda_n-\lambda)x$.`, T`$\lambda_nx_n-\lambda x=\lambda_n(x_n-x)+(\lambda_n-\lambda)x$.`],
        [T`Conclus.`, T`La norme est au plus $|\lambda_n|\,\|x_n-x\|+|\lambda_n-\lambda|\,\|x\|$, et $(\lambda_n)$ est bornée.`, T`Donc $\|\lambda_nx_n-\lambda x\|\leqslant|\lambda_n|\,\|x_n-x\|+|\lambda_n-\lambda|\,\|x\|$. La suite $(\lambda_n)$ converge, donc elle est bornée : le membre de droite tend vers $0$.`]
      ] },
    { type: "thm", titre: "Coordonnée par coordonnée", colle: T`dans $\mathbb{K}^p$, une suite converge si et seulement si chaque suite de coordonnées converge`,
      enonce: T`On munit $\mathbb{K}^p$ de $\|\cdot\|_1$, $\|\cdot\|_2$ ou $\|\cdot\|_\infty$. Une suite $(x_n)$ tend vers $\ell$ si et seulement si, pour chaque $i$, la $i$-ième coordonnée de $x_n$ tend vers celle de $\ell$.`,
      note: T`Cela vaut aussi pour les matrices, case par case, puisque $\mathcal{M}_{p,q}(\mathbb{K})$ se traite comme $\mathbb{K}^{pq}$. On verra que cela ne dépend pas de la norme choisie.`,
      demo: [
        [T`Compare une coordonnée d'un vecteur $u$ à $\|u\|$, pour ces trois normes.`, T`$|u_i|\leqslant\|u\|\leqslant|u_1|+\cdots+|u_p|$.`, T`Pour ces trois normes et pour tout $u\in\mathbb{K}^p$, $|u_i|\leqslant\|u\|\leqslant|u_1|+\cdots+|u_p|$. En particulier, $\|u\|_2^2\leqslant(|u_1|+\cdots+|u_p|)^2$, en développant le carré.`],
        [T`Applique cet encadrement à $u=x_n-\ell$.`, T`Si $\|x_n-\ell\|\to0$, chaque coordonnée tend vers $0$. Si toutes les coordonnées tendent vers $0$, leur somme, qui est finie, aussi.`, T`On prend $u=x_n-\ell$. Si $\|x_n-\ell\|\to0$, chaque coordonnée de $x_n-\ell$ tend vers $0$. Réciproquement, si chacune tend vers $0$, la somme de ces $p$ modules tend vers $0$, donc $\|x_n-\ell\|\to0$.`]
      ] },
    { type: "prop", fil: ["mp"], titre: "Valeurs d'adhérence", items: [
      T`Une <strong>valeur d'adhérence</strong> de $(x_n)$ est la limite d'une de ses suites extraites.`,
      T`Une suite convergente en a une seule : sa limite. Une suite qui en a deux diverge.`,
      T`Attention : $(x_n)$ peut avoir une seule valeur d'adhérence et diverger. Exemple : $x_n=n$ si $n$ est pair, $x_n=0$ sinon.`
    ] },
    { type: "methode", titre: "Limite d'une suite de fonctions pour une norme",
      texte: T`On cherche d'abord un candidat $f$, en fixant $t$ : si $\|f_n-f\|_\infty\to0$, alors $f_n(t)\to f(t)$ pour chaque $t$. Puis on calcule, ou on majore, la norme de $f_n-f$.`,
      exemple: T`$f_n(t)=nt\,e^{-nt}$ sur $[0\,;\,1]$, avec $\|\cdot\|_\infty$, puis avec $\|\cdot\|_1$.`,
      etapes: [
        ["Un candidat", T`$f_n(0)=0$ et, pour $t>0$, $f_n(t)\to0$ : le seul candidat, pour $\|\cdot\|_\infty$, est la fonction nulle.`],
        ["Norme infinie", T`$f_n$ est maximale en $t=\frac1n$, et $\|f_n\|_\infty=\frac1e$ : la suite diverge pour $\|\cdot\|_\infty$.`],
        ["Norme 1", T`Avec $u=nt$, $\|f_n\|_1=\frac1n\int_0^nue^{-u}\,\mathrm{d}u\leqslant\frac1n$, donc $f_n\to0$ pour $\|\cdot\|_1$.`]
      ] },
    { type: "pieges", items: [
      ["Ne pas dire quelle norme", T`Une même suite de fonctions peut converger pour une norme et diverger pour une autre.`],
      ["Fixer $t$ et conclure", T`$f_n(t)\to f(t)$ pour chaque $t$ ne suffit pas : la bosse de $nt\,e^{-nt}$ se déplace sans baisser.`],
      [T`Croire que $\|x_n\|\to\|\ell\|$ suffit`, T`$\|(-1)^nx\|=\|x\|$ pour tout $n$, et la suite $((-1)^nx)$ diverge si $x\neq0$.`]
    ] }
  ],
  atoi: T`Soit $f_n(t)=t^n(1-t)$ et $g_n(t)=nt^n(1-t)$ sur $[0\,;\,1]$. Ces deux suites convergent-elles pour $\|\cdot\|_\infty$ ? Et pour $\|\cdot\|_1$ ?`
},
/* ================================================================== 23.3 */
{
  id: "normes-equivalentes", num: "23.3", titre: "Comparer deux normes", court: "Normes équivalentes", duree: 40,
  accroche: T`En centimètres ou en pouces, les longueurs changent, mais « se rapprocher » garde le même sens. Deux normes peuvent-elles être en désaccord sur ce qui converge ? Dans $\mathbb{R}^n$, non. Pour des fonctions, oui.`,
  avant: [["Suites dans un espace normé", "suites-evn"], ["Norme et Cauchy-Schwarz", "cauchy-schwarz"]],
  vignette: "aplatirfig",
  blocs: [
    { type: "def", titre: "Normes équivalentes", figure: "aplatirfig",
      texte: T`Deux normes $N$ et $N'$ sur le même espace $E$ sont <strong>équivalentes</strong> s'il existe deux réels $\alpha>0$ et $\beta>0$ tels que, pour tout $x\in E$ :`,
      formule: T`\alpha N(x)\leqslant N'(x)\leqslant\beta N(x)`,
      suite: T`Les constantes ne dépendent pas de $x$ : tout est là. Le mot est bien choisi, car $\frac1\beta N'\leqslant N\leqslant\frac1\alpha N'$ : les rôles s'échangent. Sur la figure, trois normes jugent la même suite de fonctions, et ne sont pas d'accord.` },
    { type: "thm", titre: T`Les trois normes de $\mathbb{K}^n$`, colle: T`$\|x\|_\infty\leqslant\|x\|_2\leqslant\|x\|_1\leqslant\sqrt n\,\|x\|_2\leqslant n\|x\|_\infty$`,
      enonce: T`Pour tout $x\in\mathbb{K}^n$, $\|x\|_\infty\leqslant\|x\|_2\leqslant\|x\|_1$ et $\|x\|_1\leqslant\sqrt n\,\|x\|_2\leqslant n\|x\|_\infty$. Ces normes sont équivalentes.`,
      demo: [
        [T`Compare $\|x\|_\infty^2$, $\|x\|_2^2$ et $\|x\|_1^2$.`, T`Le plus grand $|x_i|^2$ est l'un des termes de $\sum|x_i|^2$. Et $\big(\sum|x_i|\big)^2$ contient tous les $|x_i|^2$, plus des doubles produits positifs.`, T`Le plus grand des $|x_i|^2$ est un des termes de $\sum|x_i|^2$, donc $\|x\|_\infty\leqslant\|x\|_2$. En développant, $\big(\sum|x_i|\big)^2\geqslant\sum|x_i|^2$, car les doubles produits sont positifs : $\|x\|_2\leqslant\|x\|_1$.`],
        [T`Majore $\|x\|_1$ avec l'inégalité de Cauchy-Schwarz.`, T`$\sum1\times|x_i|\leqslant\sqrt n\,\|x\|_2$.`, T`D'après Cauchy-Schwarz, $\sum_{i=1}^{n}1\times|x_i|\leqslant\sqrt n\sqrt{\sum|x_i|^2}$, donc $\|x\|_1\leqslant\sqrt n\,\|x\|_2$.`],
        [T`Majore enfin $\|x\|_2$ par $\|x\|_\infty$.`, T`$\sum|x_i|^2\leqslant n\|x\|_\infty^2$.`, T`Chaque $|x_i|^2$ est au plus $\|x\|_\infty^2$, donc $\|x\|_2\leqslant\sqrt n\,\|x\|_\infty$ et $\sqrt n\,\|x\|_2\leqslant n\|x\|_\infty$.`]
      ] },
    { type: "thm", titre: "Ce qui ne change pas", colle: "deux normes équivalentes ont les mêmes parties bornées et les mêmes suites convergentes, avec les mêmes limites",
      enonce: T`Si $N$ et $N'$ sont équivalentes, une partie est bornée pour $N$ si et seulement si elle l'est pour $N'$, et $x_n\to\ell$ pour $N$ si et seulement si $x_n\to\ell$ pour $N'$.`,
      demo: [
        [T`Suppose $N'\leqslant\beta N$. Que devient une partie bornée pour $N$ ?`, T`Si $N(x)\leqslant M$ sur $A$, alors $N'(x)\leqslant\beta M$ sur $A$.`, T`Si $N(x)\leqslant M$ pour tout $x\in A$, alors $N'(x)\leqslant\beta M$ : $A$ est bornée pour $N'$.`],
        [T`Et une suite qui converge pour $N$ ?`, T`$0\leqslant N'(x_n-\ell)\leqslant\beta N(x_n-\ell)\to0$.`, T`Si $N(x_n-\ell)\to0$, alors $0\leqslant N'(x_n-\ell)\leqslant\beta N(x_n-\ell)\to0$.`],
        [T`Et dans l'autre sens ?`, T`On utilise $N\leqslant\frac1\alpha N'$.`, T`On échange les rôles, avec $N\leqslant\frac1\alpha N'$.`]
      ] },
    { type: "thm", titre: "Montrer que deux normes ne sont pas équivalentes", colle: T`s'il existe une suite $(x_n)$ avec $\frac{N'(x_n)}{N(x_n)}\to+\infty$, les normes ne sont pas équivalentes ; un exemple sur les fonctions continues`,
      enonce: T`S'il existe des vecteurs non nuls $x_n$ tels que $\frac{N'(x_n)}{N(x_n)}\to+\infty$, alors $N$ et $N'$ ne sont pas équivalentes. Ainsi, sur l'espace des fonctions continues sur $[0\,;\,1]$, $\|\cdot\|_1$, $\|\cdot\|_2$ et $\|\cdot\|_\infty$ sont deux à deux non équivalentes.`,
      demo: [
        [T`Que donnerait l'équivalence des normes ?`, T`$\frac{N'(x_n)}{N(x_n)}\leqslant\beta$ pour tout $n$ : c'est impossible.`, T`Si $N'\leqslant\beta N$, alors $\frac{N'(x_n)}{N(x_n)}\leqslant\beta$ pour tout $n$. C'est impossible, car ce quotient tend vers $+\infty$.`],
        [T`Calcule les trois normes de $f_n(t)=t^n$.`, T`$\|f_n\|_\infty=1$, $\|f_n\|_2=\frac{1}{\sqrt{2n+1}}$ et $\|f_n\|_1=\frac{1}{n+1}$.`, T`Pour $f_n(t)=t^n$ : $\|f_n\|_\infty=1$, $\|f_n\|_2=\sqrt{\int_0^1t^{2n}\,\mathrm{d}t}=\frac{1}{\sqrt{2n+1}}$ et $\|f_n\|_1=\frac{1}{n+1}$.`],
        [T`Conclus.`, T`Les quotients $\frac{\|f_n\|_\infty}{\|f_n\|_2}$, $\frac{\|f_n\|_2}{\|f_n\|_1}$ et $\frac{\|f_n\|_\infty}{\|f_n\|_1}$ tendent vers $+\infty$.`, T`$\frac{\|f_n\|_\infty}{\|f_n\|_2}=\sqrt{2n+1}$, $\frac{\|f_n\|_2}{\|f_n\|_1}=\frac{n+1}{\sqrt{2n+1}}$ et $\frac{\|f_n\|_\infty}{\|f_n\|_1}=n+1$ tendent vers $+\infty$ : ces normes sont deux à deux non équivalentes.`]
      ] },
    { type: "prop", titre: "À retenir", items: [
      T`Sur les fonctions continues sur $[0\,;\,1]$, $\|f\|_1\leqslant\|f\|_2\leqslant\|f\|_\infty$ : une inégalité, mais pas d'équivalence.`,
      T`En <strong>dimension finie</strong>, toutes les normes sont équivalentes (fiche 23.7). La question ne se pose donc que pour des suites, des polynômes ou des fonctions.`,
      T`Il suffit aussi d'une suite qui converge pour une norme et pas pour l'autre.`
    ] },
    { type: "methode", titre: "Équivalentes ou non ?",
      texte: T`On cherche les deux inégalités. Souvent, l'une est facile. Si l'autre résiste, on essaie $t^n$, $\sin(nt)$, ou une bosse de plus en plus étroite.`,
      exemple: T`Sur les fonctions $C^1$ sur $[0\,;\,1]$ : $\|f\|_\infty$ et $N(f)=|f(0)|+\|f'\|_\infty$.`,
      etapes: [
        ["Une inégalité", T`$f(t)=f(0)+\int_0^tf'$, donc $|f(t)|\leqslant|f(0)|+\|f'\|_\infty$ : $\|f\|_\infty\leqslant N(f)$.`],
        ["L'autre ?", T`Il faudrait majorer $f'$ avec $f$. Une petite fonction peut avoir une grande pente : on soupçonne que non.`],
        ["Une suite", T`$f_n(t)=\sin(nt)$ : $\|f_n\|_\infty\leqslant1$ et $N(f_n)\geqslant|f_n'(0)|=n$. Le quotient tend vers $+\infty$ : elles ne sont pas équivalentes.`]
      ] },
    { type: "pieges", items: [
      ["Laisser la constante dépendre de x", T`$N'(x)\leqslant\beta_xN(x)$ est toujours vrai pour $x\neq0$, et ne prouve rien.`],
      ["Se contenter d'une inégalité", T`$\|f\|_1\leqslant\|f\|_\infty$ n'est que la moitié du travail.`],
      ["Calculer sur un seul vecteur", T`Pour prouver que des normes ne sont pas équivalentes, il faut une <strong>suite</strong> de vecteurs.`]
    ] }
  ],
  atoi: T`Sur $\mathbb{R}[X]$, on pose $N_1(P)=\sum|a_k|$ et $N_2(P)=\sup_{t\in[0\,;\,1]}|P(t)|$. Compare-les, puis cherche une suite de polynômes pour décider si elles sont équivalentes. Pense à $(1-X)^n$.`
},
/* ================================================================== 23.4 */
{
  id: "ouverts-fermes", num: "23.4", titre: "Ouverts et fermés", court: "Ouverts et fermés", duree: 45,
  accroche: T`Sur une carte, une frontière peut appartenir au pays, ou non. Un ouvert n'a aucun point sur son bord. Un fermé garde tout son bord. Et beaucoup de parties ne sont ni l'un ni l'autre.`,
  avant: [["Suites dans un espace normé", "suites-evn"], ["Ouverts du plan et continuité", "ouverts-continuite"], ["Ensembles et parties", "ensembles"]],
  vignette: "ouvertfig",
  blocs: [
    { type: "def", titre: "Point intérieur, ouvert, fermé", figure: "ouvertfig",
      texte: T`Soit $A$ une partie de $E$. Un point $a$ est <strong>intérieur</strong> à $A$ si $A$ contient une boule ouverte de centre $a$. $A$ est un <strong>ouvert</strong> si tous ses points lui sont intérieurs :`,
      formule: T`\forall a\in A,\ \exists r>0,\ B(a,r)\subset A`,
      suite: T`$A$ est un <strong>fermé</strong> si son complémentaire $E\setminus A$ est un ouvert.` },
    { type: "thm", titre: "Une boule ouverte est un ouvert", colle: "une boule ouverte est un ouvert",
      enonce: T`Dans un espace vectoriel normé, toute boule ouverte est un ouvert.`,
      demo: [
        [T`Soit $x\in B(a,r)$. Quel rayon choisir autour de $x$ ?`, T`$\rho=r-\|x-a\|$, qui est strictement positif.`, T`Soit $x\in B(a,r)$ et $\rho=r-\|x-a\|$. On a $\rho>0$.`],
        [T`Montre que $B(x,\rho)\subset B(a,r)$.`, T`Si $\|y-x\|<\rho$, alors $\|y-a\|\leqslant\|y-x\|+\|x-a\|<\rho+\|x-a\|=r$.`, T`Si $\|y-x\|<\rho$, alors $\|y-a\|\leqslant\|y-x\|+\|x-a\|<r$. Donc $B(x,\rho)\subset B(a,r)$ : tout point de $B(a,r)$ lui est intérieur.`]
      ] },
    { type: "thm", titre: "Réunions et intersections", colle: "la stabilité des ouverts par réunion quelconque et intersection finie",
      enonce: T`Une réunion quelconque d'ouverts et une intersection <strong>finie</strong> d'ouverts sont des ouverts. Une intersection quelconque de fermés et une réunion <strong>finie</strong> de fermés sont des fermés.`,
      demo: [
        [T`Soit $a$ dans une réunion d'ouverts.`, T`$a$ est dans l'un d'eux, qui contient une boule de centre $a$. La réunion la contient aussi.`, T`Si $a$ est dans une réunion d'ouverts, il est dans l'un d'eux, qui contient une boule de centre $a$. Cette boule est contenue dans la réunion.`],
        [T`Soit $a\in U_1\cap\cdots\cap U_p$. Quel rayon choisir ?`, T`Chaque $U_i$ contient $B(a,r_i)$. On prend $r=\min r_i>0$, car il n'y a qu'un nombre fini de rayons.`, T`Si $a\in U_1\cap\cdots\cap U_p$, chaque $U_i$ contient une boule $B(a,r_i)$. Soit $r=\min(r_1,\ldots,r_p)>0$ : $B(a,r)$ est contenue dans l'intersection.`],
        [T`Et pour les fermés ?`, T`On passe au complémentaire : celui d'une intersection est la réunion des complémentaires.`, T`Pour les fermés, on passe au complémentaire : celui d'une intersection est la réunion des complémentaires, et celui d'une réunion est leur intersection.`]
      ] },
    { type: "thm", titre: "Fermés et suites", colle: "la caractérisation séquentielle des fermés",
      enonce: T`$A$ est fermé si et seulement si toute suite d'éléments de $A$ qui converge dans $E$ a sa limite dans $A$.`,
      demo: [
        [T`$A$ est fermé, $x_n\in A$ et $x_n\to\ell$. Et si $\ell\notin A$ ?`, T`$E\setminus A$ est ouvert : il contient une boule de centre $\ell$. Cette boule contient $x_n$ à partir d'un certain rang : c'est absurde.`, T`Soit $A$ fermé, $x_n\in A$ et $x_n\to\ell$. Si $\ell\notin A$, l'ouvert $E\setminus A$ contient une boule $B(\ell,r)$. À partir d'un certain rang, $x_n\in B(\ell,r)$, donc $x_n\notin A$ : c'est absurde.`],
        [T`Réciproquement, si $A$ n'est pas fermé, que dire de $E\setminus A$ ?`, T`Il a un point $\ell$ qui ne lui est pas intérieur : toute boule de centre $\ell$ rencontre $A$.`, T`Réciproquement, si $A$ n'est pas fermé, $E\setminus A$ n'est pas ouvert : il a un point $\ell$ tel que toute boule de centre $\ell$ rencontre $A$.`],
        [T`Construis une suite.`, T`Pour chaque $n\geqslant1$, on choisit $x_n\in A$ avec $\|x_n-\ell\|<\frac1n$. Alors $x_n\to\ell$, et $\ell\notin A$.`, T`Pour $n\geqslant1$, on choisit $x_n\in A\cap B\big(\ell,\frac1n\big)$. La suite $(x_n)$ est dans $A$, et elle tend vers $\ell\notin A$ : la propriété des suites est fausse.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`$E$ et $\varnothing$ sont à la fois ouverts et fermés.`,
      T`Une boule fermée, une sphère, une partie finie sont des fermés. Dans $\mathbb{R}$, $[a\,;\,b]$ et $[a\,;\,+\infty[$ aussi.`,
      T`$[0\,;\,1[$ n'est ni ouvert, ni fermé dans $\mathbb{R}$.`,
      T`Deux normes équivalentes donnent les mêmes ouverts et les mêmes fermés.`
    ] },
    { type: "prop", fil: ["mp"], titre: "Voisinages, ouverts et fermés relatifs", items: [
      T`Un <strong>voisinage</strong> de $a$ est une partie qui contient une boule ouverte de centre $a$. Un ouvert est donc un voisinage de chacun de ses points.`,
      T`Soit $A\subset E$. Un <strong>ouvert relatif</strong> de $A$ est de la forme $A\cap U$, où $U$ est un ouvert de $E$. Un <strong>fermé relatif</strong> est de la forme $A\cap F$, où $F$ est fermé.`,
      T`$[0\,;\,1[$ est un ouvert relatif de $[0\,;\,2]$, car c'est $[0\,;\,2]\cap{]}-1\,;\,1[$. Ce n'est pas un ouvert de $\mathbb{R}$.`
    ] },
    { type: "methode", titre: "Montrer qu'une partie est fermée avec des suites",
      texte: T`On prend une suite $(x_n)$ de $A$ qui converge vers $\ell\in E$. On passe à la limite dans la relation qui définit $A$. Les égalités et les inégalités <strong>larges</strong> survivent.`,
      exemple: T`Dans l'espace des fonctions continues sur $[0\,;\,1]$ muni de $\|\cdot\|_\infty$ : $A$ est l'ensemble des $f$ telles que $f(0)=1$ et $f\geqslant0$.`,
      etapes: [
        ["Une suite", T`Soit $f_n\in A$ et $f_n\to f$ pour $\|\cdot\|_\infty$.`],
        ["Passer à la limite", T`Pour chaque $t$, $|f_n(t)-f(t)|\leqslant\|f_n-f\|_\infty\to0$ : $f_n(t)\to f(t)$. Donc $f(0)=1$ et $f(t)\geqslant0$.`],
        ["Conclure", T`$f\in A$ : $A$ est un fermé.`]
      ] },
    { type: "pieges", items: [
      ["Croire que « non ouvert » veut dire « fermé »", T`Une porte est ouverte ou fermée. Une partie peut n'être ni l'un ni l'autre, ou les deux.`],
      ["Faire une intersection infinie d'ouverts", T`$\bigcap_{n\geqslant1}{\big]}-\frac1n\,;\,\frac1n{\big[}=\{0\}$, qui n'est pas ouvert.`],
      ["Garder une inégalité stricte à la limite", T`$\frac1n>0$, mais la limite est $0$. Seules les inégalités larges passent à la limite.`]
    ] }
  ],
  atoi: T`$\mathbb{Z}$ est-il fermé dans $\mathbb{R}$ ? Et $\Big\{\frac1n,\ n\in\mathbb{N}^*\Big\}$ ? Et $\Big\{n+\frac1n,\ n\in\mathbb{N}^*\Big\}$ ?`
},
/* ================================================================== 23.5 */
{
  id: "adherence-densite", num: "23.5", titre: "Adhérence et densité", court: "Adhérence, densité", duree: 40,
  accroche: T`Aucun nombre rationnel n'est égal à $\sqrt2$, mais on en trouve aussi près que l'on veut. Être tout contre une partie sans lui appartenir : cette idée permet de démontrer un résultat sur des cas simples, puis de l'étendre à tous.`,
  avant: [["Ouverts et fermés", "ouverts-fermes"], ["Suites dans un espace normé", "suites-evn"], ["Valeurs propres", "elements-propres"]],
  vignette: "adherentfig",
  blocs: [
    { type: "def", titre: "Point adhérent, adhérence", figure: "adherentfig",
      texte: T`Un point $x\in E$ est <strong>adhérent</strong> à $A$ si toute boule ouverte de centre $x$ rencontre $A$ :`,
      formule: T`\forall r>0,\quad B(x,r)\cap A\neq\varnothing`,
      suite: T`L'<strong>adhérence</strong> de $A$, notée $\overline A$, est l'ensemble des points adhérents à $A$. Elle contient $A$.` },
    { type: "thm", titre: "Adhérence et suites", colle: T`$x$ est adhérent à $A$ si et seulement si $x$ est la limite d'une suite d'éléments de $A$`,
      enonce: T`$x\in\overline A$ si et seulement si $x$ est la limite d'une suite d'éléments de $A$.`,
      demo: [
        [T`Si $x$ est adhérent à $A$, construis une suite.`, T`Pour chaque $n\geqslant1$, on choisit $a_n\in A\cap B\big(x,\frac1n\big)$. Alors $\|a_n-x\|<\frac1n$, donc $a_n\to x$.`, T`Si $x\in\overline A$, pour chaque $n\geqslant1$, on choisit $a_n\in A\cap B\big(x,\frac1n\big)$. Comme $\|a_n-x\|<\frac1n$, $a_n\to x$.`],
        [T`Réciproquement, si $a_n\to x$ avec $a_n\in A$ ?`, T`Toute boule de centre $x$ contient $a_n$ à partir d'un certain rang : elle rencontre $A$.`, T`Réciproquement, si $a_n\in A$ et $a_n\to x$, toute boule ouverte de centre $x$ contient $a_n$ à partir d'un certain rang : elle rencontre $A$, donc $x\in\overline A$.`]
      ] },
    { type: "thm", fil: ["mp"], titre: "L'adhérence est un fermé", colle: T`$\overline A$ est le plus petit fermé qui contient $A$`,
      enonce: T`$\overline A$ est fermé, et tout fermé qui contient $A$ contient $\overline A$. En particulier, $A$ est fermé si et seulement si $\overline A=A$.`,
      demo: [
        [T`Soit $x\notin\overline A$. Trouve une boule de centre $x$ qui évite $\overline A$.`, T`Il existe $r>0$ tel que $B(x,r)\cap A=\varnothing$. Cette boule est un ouvert : aucun de ses points n'est adhérent à $A$.`, T`Soit $x\notin\overline A$ : il existe $r>0$ tel que $B(x,r)\cap A=\varnothing$. Si $y\in B(x,r)$, une boule de centre $y$ est contenue dans $B(x,r)$, donc évite $A$ : $y\notin\overline A$. Ainsi, $E\setminus\overline A$ est ouvert.`],
        [T`Soit $F$ un fermé qui contient $A$, et $x\in\overline A$.`, T`$x$ est la limite d'une suite de $A$, donc de $F$. Comme $F$ est fermé, $x\in F$.`, T`Soit $F$ un fermé qui contient $A$, et $x\in\overline A$. $x$ est la limite d'une suite d'éléments de $A$, donc de $F$ : $x\in F$, car $F$ est fermé.`]
      ] },
    { type: "def", titre: "Partie dense",
      texte: T`$A$ est <strong>dense</strong> dans $E$ si $\overline A=E$ : tout point de $E$ est la limite d'une suite d'éléments de $A$. Par exemple, $\mathbb{Q}$, l'ensemble des nombres décimaux et $\mathbb{R}\setminus\mathbb{Q}$ sont denses dans $\mathbb{R}$.` },
    { type: "thm", titre: "Les matrices inversibles sont partout", colle: T`$GL_n(\mathbb{K})$ est dense dans $\mathcal{M}_n(\mathbb{K})$`,
      enonce: T`$GL_n(\mathbb{K})$ est dense dans $\mathcal{M}_n(\mathbb{K})$ : toute matrice carrée est une limite de matrices inversibles.`,
      demo: [
        [T`Soit $A\in\mathcal{M}_n(\mathbb{K})$. Pour quels $\lambda$ la matrice $A-\lambda I_n$ n'est-elle pas inversible ?`, T`Pour les valeurs propres de $A$ : il y en a au plus $n$.`, T`Soit $A\in\mathcal{M}_n(\mathbb{K})$. $A-\lambda I_n$ n'est pas inversible si et seulement si $\lambda$ est une valeur propre de $A$. Il y en a au plus $n$.`],
        [T`Construis une suite de matrices inversibles.`, T`$A_p=A-\frac1pI_n$ : elle est inversible pour $p$ assez grand, et elle tend vers $A$ case par case.`, T`Les nombres $\frac1p$, distincts, ne sont donc des valeurs propres que pour un nombre fini de $p$. À partir d'un certain rang, $A_p=A-\frac1pI_n$ est inversible. Et $A_p\to A$, case par case.`]
      ] },
    { type: "def", fil: ["mp"], titre: "Intérieur et frontière",
      texte: T`L'<strong>intérieur</strong> $\mathring A$ est l'ensemble des points intérieurs à $A$ : c'est le plus grand ouvert contenu dans $A$. La <strong>frontière</strong> de $A$ est`,
      formule: T`\mathrm{Fr}(A)=\overline A\setminus\mathring A`,
      suite: T`Un point de la frontière est tel que toute boule de centre ce point rencontre $A$ et son complémentaire. Par exemple, $\mathrm{Fr}(\mathbb{Q})=\mathbb{R}$.` },
    { type: "methode", titre: "Trouver une adhérence",
      texte: T`On devine $\overline A$ sur un dessin. Puis on démontre deux choses : chaque point deviné est la limite d'une suite de $A$, et les autres ne le sont pas.`,
      exemple: T`Dans $\mathbb{R}^2$, $A$ est l'ensemble des $(x,y)$ tels que $0<x^2+y^2<1$.`,
      etapes: [
        ["Deviner", T`Le disque fermé $D$, défini par $x^2+y^2\leqslant1$ : on ajoute le cercle et le centre.`],
        ["Des suites de A", T`Si $M\in D$ et $M\neq O$, $\Big(1-\frac1n\Big)M\to M$, et ces points sont dans $A$ pour $n\geqslant2$. Pour le centre, on prend $\Big(\frac1n,0\Big)$, avec $n\geqslant2$.`],
        ["Rien d'autre", T`Si $(x_n,y_n)\in A$ tend vers $(x,y)$, on passe à la limite : $x^2+y^2\leqslant1$. Donc $\overline A=D$.`]
      ] },
    { type: "pieges", items: [
      ["Croire qu'un point adhérent est hors de A", T`Tout point de $A$ est adhérent à $A$ : la suite constante convient.`],
      ["Croire que dense veut dire « presque tout »", T`$\mathbb{Q}$ et son complémentaire sont tous les deux denses dans $\mathbb{R}$.`],
      ["Oublier que la densité dépend de l'espace, et de la norme", T`$\mathbb{Q}$ est dense dans $\mathbb{R}$, pas dans $\mathbb{C}$.`]
    ] }
  ],
  atoi: T`Démontre que $\chi_{AB}=\chi_{BA}$ pour $A$ et $B$ dans $\mathcal{M}_n(\mathbb{K})$. Commence par le cas où $A$ est inversible, puis approche $A$ par des matrices inversibles.`
},
/* ================================================================== 23.6 */
{
  id: "continuite-evn", num: "23.6", titre: "Limites et continuité", court: "Continuité", duree: 45,
  accroche: T`La définition de la continuité ne change presque pas : on remplace des valeurs absolues par des normes. Le gain est immense. Une seule fonction continue bien choisie suffit pour montrer qu'une partie est ouverte ou fermée, sans dessiner une seule boule.`,
  avant: [["Ouverts et fermés", "ouverts-fermes"], ["Continuité en un point", "continuite-point"], ["Applications, images réciproques", "applications"]],
  vignette: "signefig",
  blocs: [
    { type: "def", titre: "Limite, continuité",
      texte: T`Soit $E$ et $F$ deux espaces normés, $A\subset E$, $f:A\to F$, et $a$ un point adhérent à $A$. $f$ a pour <strong>limite</strong> $\ell\in F$ en $a$ si`,
      formule: T`\forall\varepsilon>0,\ \exists\delta>0,\ \forall x\in A,\ \ \|x-a\|\leqslant\delta\Rightarrow\|f(x)-\ell\|\leqslant\varepsilon`,
      suite: T`$f$ est <strong>continue en</strong> $a\in A$ si sa limite en $a$ est $f(a)$, et <strong>continue</strong> sur $A$ si elle l'est en tout point de $A$. Sommes, produits par une fonction à valeurs dans $\mathbb{K}$ et composées de fonctions continues sont continues.` },
    { type: "thm", titre: "Continuité et suites", colle: "la caractérisation séquentielle de la continuité en un point",
      enonce: T`$f$ est continue en $a$ si et seulement si, pour toute suite $(x_n)$ de $A$ qui tend vers $a$, $f(x_n)\to f(a)$.`,
      demo: [
        [T`$f$ est continue en $a$ et $x_n\to a$. Soit $\varepsilon>0$.`, T`Le $\delta$ de la définition convient : à partir d'un certain rang, $\|x_n-a\|\leqslant\delta$, donc $\|f(x_n)-f(a)\|\leqslant\varepsilon$.`, T`Supposons $f$ continue en $a$ et $x_n\to a$. Soit $\varepsilon>0$, et $\delta$ donné par la définition. À partir d'un certain rang, $\|x_n-a\|\leqslant\delta$, donc $\|f(x_n)-f(a)\|\leqslant\varepsilon$.`],
        [T`Si $f$ n'est pas continue en $a$, écris la négation de la définition.`, T`Il existe $\varepsilon>0$ tel que, pour tout $\delta>0$, un $x\in A$ vérifie $\|x-a\|\leqslant\delta$ et $\|f(x)-f(a)\|>\varepsilon$.`, T`Réciproquement, si $f$ n'est pas continue en $a$, il existe $\varepsilon>0$ tel que, pour tout $\delta>0$, un $x\in A$ vérifie $\|x-a\|\leqslant\delta$ et $\|f(x)-f(a)\|>\varepsilon$.`],
        [T`Construis une suite.`, T`Avec $\delta=\frac1n$, on obtient $x_n\to a$, et $f(x_n)$ ne tend pas vers $f(a)$.`, T`En prenant $\delta=\frac1n$ pour $n\geqslant1$, on obtient une suite $(x_n)$ de $A$ telle que $x_n\to a$ et $\|f(x_n)-f(a)\|>\varepsilon$ : $f(x_n)$ ne tend pas vers $f(a)$.`]
      ] },
    { type: "thm", titre: "Fonctions lipschitziennes", colle: "une fonction lipschitzienne est continue ; la norme est 1-lipschitzienne",
      enonce: T`S'il existe $k\geqslant0$ tel que $\|f(x)-f(y)\|\leqslant k\|x-y\|$ pour tous $x,y\in A$, alors $f$, dite <strong>$k$-lipschitzienne</strong>, est continue. La norme, de $E$ dans $\mathbb{R}$, est $1$-lipschitzienne.`,
      demo: [
        [T`Soit $a\in A$ et $x_n\to a$.`, T`$\|f(x_n)-f(a)\|\leqslant k\|x_n-a\|\to0$.`, T`Si $x_n\in A$ et $x_n\to a\in A$, alors $\|f(x_n)-f(a)\|\leqslant k\|x_n-a\|\to0$ : $f$ est continue en $a$.`],
        [T`Et la norme ?`, T`$\big|\|x\|-\|y\|\big|\leqslant\|x-y\|$ : c'est l'inégalité triangulaire renversée.`, T`L'inégalité $\big|\|x\|-\|y\|\big|\leqslant\|x-y\|$ montre que la norme est $1$-lipschitzienne.`]
      ] },
    { type: "thm", titre: "Images réciproques", colle: "l'image réciproque d'un fermé, puis d'un ouvert, par une application continue sur $E$",
      enonce: T`Soit $f:E\to F$ continue. L'image réciproque d'un ouvert de $F$ est un ouvert de $E$, et celle d'un fermé est un fermé. En particulier, si $f:E\to\mathbb{R}$ est continue, $\{f>0\}$ est ouvert, $\{f\geqslant0\}$ et $\{f=0\}$ sont fermés.`,
      demo: [
        [T`Soit $G$ un fermé de $F$. Prends une suite $(x_n)$ de $f^{-1}(G)$ qui tend vers $x$.`, T`$f(x_n)\in G$ et $f(x_n)\to f(x)$. Comme $G$ est fermé, $f(x)\in G$.`, T`Soit $G$ un fermé de $F$ et $(x_n)$ une suite de $f^{-1}(G)$ qui tend vers $x\in E$. Par continuité, $f(x_n)\to f(x)$. Or $f(x_n)\in G$, qui est fermé, donc $f(x)\in G$ : $x\in f^{-1}(G)$, qui est fermé.`],
        [T`Et pour un ouvert $U$ ?`, T`$E\setminus f^{-1}(U)=f^{-1}(F\setminus U)$ : on passe au complémentaire.`, T`Si $U$ est ouvert, $F\setminus U$ est fermé, donc $E\setminus f^{-1}(U)=f^{-1}(F\setminus U)$ est fermé : $f^{-1}(U)$ est ouvert.`]
      ] },
    { type: "def", titre: "Le bord est-il dedans ?", figure: "signefig",
      texte: T`Sur la figure, $f$ est une fonction continue de deux variables. Avec une inégalité stricte, on obtient un ouvert. Avec une inégalité large ou une égalité, un fermé.` },
    { type: "prop", fil: ["mp"], titre: "Avec une partie A de E", items: [
      T`Si $f$ n'est définie que sur $A$, l'image réciproque d'un ouvert (d'un fermé) est un ouvert (un fermé) <strong>relatif</strong> de $A$.`,
      T`Si $A\neq\varnothing$, la <strong>distance à</strong> $A$, $d(x,A)=\inf_{a\in A}\|x-a\|$, est $1$-lipschitzienne. Et $d(x,A)=0$ si et seulement si $x\in\overline A$.`,
      T`$f$ est <strong>uniformément continue</strong> si le $\delta$ de la définition ne dépend que de $\varepsilon$, et pas du point. C'est le cas de toute fonction lipschitzienne.`
    ] },
    { type: "thm", fil: ["mp"], titre: "Prolonger une égalité", colle: "deux applications continues égales sur une partie dense sont égales",
      enonce: T`Soit $f$ et $g$ continues de $E$ dans $F$. Si $f=g$ sur une partie dense de $E$, alors $f=g$.`,
      demo: [
        [T`Soit $x\in E$. Approche-le par des points de la partie dense $D$.`, T`Il existe $x_n\in D$ avec $x_n\to x$, et $f(x_n)=g(x_n)$.`, T`Soit $D$ la partie dense et $x\in E$. Il existe une suite $(x_n)$ de $D$ qui tend vers $x$, et $f(x_n)=g(x_n)$ pour tout $n$.`],
        [T`Passe à la limite.`, T`$f(x_n)\to f(x)$ et $g(x_n)\to g(x)$ : par unicité, $f(x)=g(x)$.`, T`Par continuité, $f(x_n)\to f(x)$ et $g(x_n)\to g(x)$. La limite est unique : $f(x)=g(x)$.`]
      ] },
    { type: "methode", titre: "Ouvert ou fermé, grâce à une fonction continue",
      texte: T`On écrit la partie avec des égalités et des inégalités portant sur des fonctions continues. Strictes : ouvert. Larges, ou égalités : fermé. On termine par une intersection ou une réunion.`,
      exemple: T`Dans $\mathbb{R}^2$ : $A=\{xy=1\}$ et $B=\{x^2+y^2<4,\ y>x\}$.`,
      etapes: [
        ["La partie A", T`$f(x,y)=xy-1$ est continue, et $A=f^{-1}(\{0\})$. Or $\{0\}$ est fermé dans $\mathbb{R}$ : $A$ est fermé.`],
        ["La partie B", T`$g(x,y)=4-x^2-y^2$ et $h(x,y)=y-x$ sont continues : $\{g>0\}$ et $\{h>0\}$ sont ouverts.`],
        ["Conclure", T`$B$ est l'intersection de ces deux ouverts : c'est un ouvert.`]
      ] },
    { type: "pieges", items: [
      ["Prendre une image directe", T`$x\mapsto x^2$ est continue et envoie l'ouvert ${"$"}{]}-1\,;\,1[$ sur $[0\,;\,1[$, qui n'est pas ouvert. Le théorème ne parle que d'images <strong>réciproques</strong>.`],
      ["Oublier de dire que la fonction est continue", T`C'est la seule hypothèse, et la première chose que cherche un correcteur.`],
      ["Conclure d'une inégalité large que l'ensemble n'est pas ouvert", T`$\{x^2+1\geqslant0\}=\mathbb{R}$ est fermé, et il est aussi ouvert.`]
    ] }
  ],
  atoi: T`Soit $f:\mathbb{R}^2\to\mathbb{R}$ continue. $\{f>0\}$ est ouvert. Est-il vrai que son adhérence est toujours $\{f\geqslant0\}$ ? Cherche une fonction $f$ qui touche $0$ sans changer de signe.`
},
/* ================================================================== 23.7 */
{
  id: "dimension-finie", num: "23.7", titre: "En dimension finie", court: "Dimension finie", duree: 50,
  accroche: T`En dimension finie, tout s'arrange : peu importe la norme, les coordonnées suffisent, les applications linéaires sont continues, et les fonctions continues atteignent leur minimum sur les fermés bornés. C'est ce dernier point qui fait exister des solutions sans les calculer.`,
  avant: [["Comparer deux normes", "normes-equivalentes"], ["Limites et continuité", "continuite-evn"], ["Dimension", "dimension"]],
  vignette: "atteintfig",
  blocs: [
    { type: "prop", titre: "Deux théorèmes admis", items: [
      T`<strong>Équivalence des normes.</strong> Sur un espace vectoriel de dimension finie, toutes les normes sont équivalentes. Les mots « borné », « convergent », « ouvert », « fermé », « continu » ne dépendent donc pas de la norme : on n'a plus à la préciser.`,
      T`<strong>Théorème des bornes atteintes.</strong> Soit $A$ une partie <strong>non vide, fermée et bornée</strong> d'un espace de dimension finie. Toute fonction $f:A\to\mathbb{R}$ continue est bornée et atteint ses bornes : elle a un minimum et un maximum. En MP et MPI, il est démontré à la fiche 23.9.`
    ] },
    { type: "def", titre: "Trois hypothèses, trois raisons", figure: "atteintfig",
      texte: T`Sur la figure, $f$ est la hauteur du point $M$, qui parcourt une partie $A$ du plan. Selon $A$, le minimum existe ou non. Si $A$ n'est pas fermée, le meilleur point peut manquer. Si $A$ n'est pas bornée, on peut toujours descendre, ou s'approcher d'une borne sans l'atteindre.` },
    { type: "thm", titre: "Avec des coordonnées", colle: T`en dimension finie, une suite converge si et seulement si ses coordonnées dans une base convergent`,
      enonce: T`Soit $(e_1,\ldots,e_p)$ une base de $E$ et $x_n=\sum_{i=1}^{p}x_{n,i}\,e_i$. Alors $x_n\to\sum\ell_ie_i$ si et seulement si $x_{n,i}\to\ell_i$ pour chaque $i$. De même pour la limite d'une fonction à valeurs dans $E$.`,
      demo: [
        [T`Trouve une norme adaptée à cette base.`, T`$N\Big(\sum x_ie_i\Big)=\max|x_i|$ est une norme sur $E$.`, T`Pour $x=\sum x_ie_i$, on pose $N(x)=\max|x_i|$ : c'est une norme sur $E$.`],
        [T`Conclus.`, T`Toutes les normes de $E$ sont équivalentes. Et $N(x_n-\ell)\to0$ si et seulement si chaque $|x_{n,i}-\ell_i|\to0$.`, T`$E$ est de dimension finie : la norme donnée est équivalente à $N$. Donc $x_n\to\ell$ si et seulement si $\max|x_{n,i}-\ell_i|\to0$, c'est-à-dire si chaque coordonnée converge vers celle de $\ell$.`]
      ] },
    { type: "thm", titre: "Les applications linéaires sont continues", colle: "une application linéaire définie sur un espace de dimension finie est lipschitzienne",
      enonce: T`Soit $E$ de dimension finie et $F$ un espace normé. Toute application linéaire $u:E\to F$ est lipschitzienne, donc continue.`,
      demo: [
        [T`Écris $x$ dans une base $(e_1,\ldots,e_p)$ et majore $\|u(x)\|$.`, T`$\|u(x)\|\leqslant\sum|x_i|\,\|u(e_i)\|\leqslant C\max|x_i|$, avec $C=\sum\|u(e_i)\|$.`, T`Soit $(e_1,\ldots,e_p)$ une base de $E$. Pour $x=\sum x_ie_i$, $\|u(x)\|\leqslant\sum|x_i|\,\|u(e_i)\|\leqslant C\,N(x)$, avec $N(x)=\max|x_i|$ et $C=\sum\|u(e_i)\|$.`],
        [T`Reviens à la norme de $E$, puis à $u(x)-u(y)$.`, T`$N\leqslant\beta\|\cdot\|$, donc $\|u(x)\|\leqslant C\beta\|x\|$. Et $u(x)-u(y)=u(x-y)$.`, T`Les normes étant équivalentes, $N\leqslant\beta\|\cdot\|$, donc $\|u(x)\|\leqslant C\beta\|x\|$ pour tout $x$. Par linéarité, $\|u(x)-u(y)\|=\|u(x-y)\|\leqslant C\beta\|x-y\|$.`]
      ] },
    { type: "prop", titre: "Polynômes en les coordonnées", items: [
      T`Chaque coordonnée est linéaire, donc continue. Une fonction <strong>polynomiale</strong> en les coordonnées est donc continue, par sommes et produits.`,
      T`$\det:\mathcal{M}_n(\mathbb{K})\to\mathbb{K}$ est continu. Donc $GL_n(\mathbb{K})=\{\det\neq0\}$ est un <strong>ouvert</strong>.`,
      T`Le produit $(A,B)\mapsto AB$ est continu : si $A_n\to A$ et $B_n\to B$, alors $A_nB_n\to AB$. Les applications multilinéaires sont continues en dimension finie.`
    ] },
    { type: "thm", fil: ["mp"], titre: "Séries à valeurs dans E", colle: "en dimension finie, une série absolument convergente converge",
      enonce: T`Soit $E$ de dimension finie. Si $\sum\|x_n\|$ converge, alors $\sum x_n$ converge dans $E$, et $\Big\|\sum_{n=0}^{+\infty}x_n\Big\|\leqslant\sum_{n=0}^{+\infty}\|x_n\|$.`,
      demo: [
        [T`Que dire de la série des coordonnées ?`, T`$|x_{n,i}|\leqslant\beta\|x_n\|$ : chaque série $\sum x_{n,i}$ converge absolument.`, T`Dans une base, $|x_{n,i}|\leqslant\max_j|x_{n,j}|\leqslant\beta\|x_n\|$, car les normes sont équivalentes. Chaque série numérique $\sum x_{n,i}$ converge donc absolument.`],
        [T`Conclus, puis passe à la limite dans une inégalité.`, T`Les sommes partielles convergent coordonnée par coordonnée. Et $\Big\|\sum_{n=0}^{N}x_n\Big\|\leqslant\sum_{n=0}^{N}\|x_n\|$.`, T`Les sommes partielles convergent coordonnée par coordonnée, donc dans $E$. On fait tendre $N$ vers $+\infty$ dans $\Big\|\sum_{n=0}^{N}x_n\Big\|\leqslant\sum_{n=0}^{N}\|x_n\|$, car la norme est continue.`]
      ] },
    { type: "methode", titre: "Prouver qu'un minimum existe",
      texte: T`Si $A$ est fermée mais pas bornée, on montre que les points éloignés ne servent à rien : le minimum se cherche dans une boule fermée assez grande.`,
      exemple: T`$F$ est un fermé non vide de $E$, de dimension finie, et $x\in E$. La distance de $x$ à $F$ est atteinte.`,
      etapes: [
        ["Un point de départ", T`Soit $a\in F$ et $r=\|x-a\|$. On garde $K=F\cap B_f(x,r)$, où $B_f(x,r)$ est la boule <strong>fermée</strong>.`],
        ["Appliquer le théorème", T`$K$ est fermé, borné, et contient $a$. $y\mapsto\|x-y\|$ est continue : elle a un minimum sur $K$, en un point $b$.`],
        ["Hors de la boule", T`Si $y\in F$ n'est pas dans $K$, $\|x-y\|>r\geqslant\|x-b\|$. Donc $b$ est le point de $F$ le plus proche de $x$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier une hypothèse", T`Non vide, fermée, bornée, dimension finie, $f$ continue : chacune compte. Cite-les toutes.`],
      ["Utiliser ces résultats en dimension infinie", T`Sur un espace de fonctions, les normes ne sont pas toutes équivalentes, et une application linéaire peut ne pas être continue.`],
      ["Croire que le point est unique", T`Le théorème dit que le minimum est atteint, pas qu'il l'est une seule fois. Depuis le centre d'un cercle, tous ses points sont à la même distance.`]
    ] }
  ],
  atoi: T`Soit $f:\mathbb{R}^n\to\mathbb{R}$ continue telle que $f(x)\to+\infty$ quand $\|x\|\to+\infty$. Démontre que $f$ a un minimum. Trouve ensuite un exemple de fonction continue minorée, sans minimum, sur $\mathbb{R}^2$.`
},
/* ================================================================== 23.8 */
{
  id: "lineaires-continues", num: "23.8", fil: ["mp"], titre: "Applications linéaires continues", court: "Norme subordonnée", duree: 45,
  accroche: T`De combien une application linéaire peut-elle allonger un vecteur ? S'il existe un facteur maximal, elle est continue, et ce facteur est une norme. S'il n'y en a pas, elle n'est continue nulle part.`,
  avant: [["En dimension finie", "dimension-finie"], ["Limites et continuité", "continuite-evn"], ["Séries géométriques", "series-geometriques"]],
  vignette: "etirerfig",
  blocs: [
    { type: "thm", titre: "Critère de continuité", colle: T`une application linéaire $u$ est continue si et seulement s'il existe $C$ tel que $\|u(x)\|\leqslant C\|x\|$`,
      enonce: T`Soit $u:E\to F$ linéaire. $u$ est continue si et seulement s'il existe $C\geqslant0$ tel que, pour tout $x\in E$, $\|u(x)\|\leqslant C\|x\|$. L'espace de ces applications est noté $\mathcal{L}_c(E,F)$.`,
      demo: [
        [T`Si $C$ existe, que dire de $u(x)-u(y)$ ?`, T`$\|u(x)-u(y)\|=\|u(x-y)\|\leqslant C\|x-y\|$ : $u$ est lipschitzienne.`, T`Si $C$ existe, $\|u(x)-u(y)\|=\|u(x-y)\|\leqslant C\|x-y\|$ : $u$ est lipschitzienne, donc continue.`],
        [T`Réciproquement, écris la continuité en $0$ avec $\varepsilon=1$.`, T`Il existe $\delta>0$ tel que $\|x\|\leqslant\delta\Rightarrow\|u(x)\|\leqslant1$.`, T`Réciproquement, si $u$ est continue en $0$, il existe $\delta>0$ tel que $\|x\|\leqslant\delta\Rightarrow\|u(x)\|\leqslant1$.`],
        [T`Ramène un vecteur $x\neq0$ quelconque dans cette boule.`, T`$y=\frac{\delta}{\|x\|}x$ a pour norme $\delta$, donc $\|u(y)\|\leqslant1$ : $\|u(x)\|\leqslant\frac1\delta\|x\|$.`, T`Pour $x\neq0$, $y=\frac{\delta}{\|x\|}x$ a pour norme $\delta$, donc $\|u(y)\|\leqslant1$. Par linéarité, $\|u(x)\|\leqslant\frac1\delta\|x\|$, ce qui est encore vrai pour $x=0$. $C=\frac1\delta$ convient.`]
      ] },
    { type: "def", titre: "Norme subordonnée", figure: "etirerfig",
      texte: T`Soit $E\neq\{0\}$ et $u\in\mathcal{L}_c(E,F)$. La <strong>norme subordonnée</strong> de $u$, ou norme d'opérateur, est`,
      formule: T`\|u\|_{\mathrm{op}}=\sup_{\|x\|\leqslant1}\|u(x)\|=\sup_{x\neq0}\frac{\|u(x)\|}{\|x\|}`,
      suite: T`C'est la plus petite constante $C$ telle que $\|u(x)\|\leqslant C\|x\|$ pour tout $x$. On la note aussi avec trois barres. Elle dépend des normes choisies sur $E$ et sur $F$.` },
    { type: "thm", titre: "Une norme, et mieux", colle: T`$\|\cdot\|_{\mathrm{op}}$ est une norme, et $\|v\circ u\|_{\mathrm{op}}\leqslant\|v\|_{\mathrm{op}}\|u\|_{\mathrm{op}}$`,
      enonce: T`$\|\cdot\|_{\mathrm{op}}$ est une norme sur $\mathcal{L}_c(E,F)$. Si $u\in\mathcal{L}_c(E,F)$ et $v\in\mathcal{L}_c(F,G)$, $v\circ u$ est continue et $\|v\circ u\|_{\mathrm{op}}\leqslant\|v\|_{\mathrm{op}}\,\|u\|_{\mathrm{op}}$.`,
      demo: [
        [T`Vérifie la séparation et l'inégalité triangulaire.`, T`Si $\|u\|_{\mathrm{op}}=0$, $\|u(x)\|\leqslant0\times\|x\|$ : $u=0$. Et $\|(u+v)(x)\|\leqslant(\|u\|_{\mathrm{op}}+\|v\|_{\mathrm{op}})\|x\|$.`, T`Si $\|u\|_{\mathrm{op}}=0$, alors $u(x)=0$ pour tout $x$. L'homogénéité vient de $\sup(kA)=k\sup A$. Enfin, $\|(u+v)(x)\|\leqslant\|u(x)\|+\|v(x)\|\leqslant(\|u\|_{\mathrm{op}}+\|v\|_{\mathrm{op}})\|x\|$, donc $\|u+v\|_{\mathrm{op}}\leqslant\|u\|_{\mathrm{op}}+\|v\|_{\mathrm{op}}$.`],
        [T`Majore $\|v(u(x))\|$.`, T`$\|v(u(x))\|\leqslant\|v\|_{\mathrm{op}}\|u(x)\|\leqslant\|v\|_{\mathrm{op}}\|u\|_{\mathrm{op}}\|x\|$.`, T`$\|v(u(x))\|\leqslant\|v\|_{\mathrm{op}}\|u(x)\|\leqslant\|v\|_{\mathrm{op}}\|u\|_{\mathrm{op}}\|x\|$ pour tout $x$ : $v\circ u$ est continue, et $\|v\|_{\mathrm{op}}\|u\|_{\mathrm{op}}$ est une constante qui convient.`]
      ] },
    { type: "thm", titre: "Pour une matrice, avec la norme infinie", colle: T`la norme subordonnée de $A$ à $\|\cdot\|_\infty$ est $\max_i\sum_j|a_{i,j}|$`,
      enonce: T`Soit $A\in\mathcal{M}_{n}(\mathbb{K})$. Pour $\|\cdot\|_\infty$ sur $\mathbb{K}^n$, la norme subordonnée de $X\mapsto AX$ est $S=\max_i\sum_{j=1}^{n}|a_{i,j}|$.`,
      note: T`Avec $\|\cdot\|_1$, on trouve de même la plus grande somme sur une <strong>colonne</strong>.`,
      demo: [
        [T`Majore chaque coordonnée de $AX$.`, T`$\Big|\sum_ja_{i,j}x_j\Big|\leqslant\sum_j|a_{i,j}|\,\|X\|_\infty\leqslant S\|X\|_\infty$.`, T`La $i$-ième coordonnée de $AX$ vérifie $\Big|\sum_ja_{i,j}x_j\Big|\leqslant\sum_j|a_{i,j}|\,\|X\|_\infty\leqslant S\|X\|_\infty$. Donc $\|AX\|_\infty\leqslant S\|X\|_\infty$.`],
        [T`Trouve un $X$ pour lequel il y a égalité.`, T`On prend une ligne $i$ où la somme vaut $S$, et des $x_j$ de module $1$ tels que $a_{i,j}x_j=|a_{i,j}|$.`, T`Soit $i$ une ligne où la somme vaut $S$. On choisit $x_j$ de module $1$ tel que $a_{i,j}x_j=|a_{i,j}|$. Alors $\|X\|_\infty=1$, et la $i$-ième coordonnée de $AX$ vaut $S$ : la constante $S$ est atteinte.`]
      ] },
    { type: "thm", titre: "Une série géométrique de matrices", colle: T`si $\|A\|_{\mathrm{op}}<1$, $I_n-A$ est inversible, d'inverse $\sum A^k$`,
      enonce: T`Si $A\in\mathcal{M}_n(\mathbb{K})$ vérifie $\|A\|_{\mathrm{op}}<1$ pour une norme subordonnée, alors $I_n-A$ est inversible, et $(I_n-A)^{-1}=\sum_{k=0}^{+\infty}A^k$.`,
      demo: [
        [T`Pourquoi la série converge-t-elle ?`, T`$\|A^k\|_{\mathrm{op}}\leqslant\|A\|_{\mathrm{op}}^k$ : elle converge absolument, en dimension finie.`, T`$\|A^k\|_{\mathrm{op}}\leqslant\|A\|_{\mathrm{op}}^k$, terme d'une série géométrique convergente. $\sum A^k$ converge absolument, donc converge, car $\mathcal{M}_n(\mathbb{K})$ est de dimension finie.`],
        [T`Multiplie une somme partielle par $I_n-A$.`, T`$(I_n-A)\sum_{k=0}^{N}A^k=I_n-A^{N+1}\to I_n$.`, T`$(I_n-A)\sum_{k=0}^{N}A^k=I_n-A^{N+1}$. Or $A^{N+1}\to0$ et le produit est continu : à la limite, $(I_n-A)\sum_{k=0}^{+\infty}A^k=I_n$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Si $E$ est de dimension finie, toute application linéaire de $E$ dans $F$ est continue.`,
      T`Une application bilinéaire $b$ est continue si et seulement s'il existe $C$ tel que $\|b(x,y)\|\leqslant C\|x\|\,\|y\|$. Un produit scalaire est donc continu, d'après Cauchy-Schwarz.`,
      T`Si $\lambda$ est une valeur propre de $u$, $|\lambda|\leqslant\|u\|_{\mathrm{op}}$.`
    ] },
    { type: "methode", titre: "Calculer une norme subordonnée",
      texte: T`On majore $\|u(x)\|$ par $C\|x\|$, le mieux possible. Puis on montre que $C$ ne peut pas être amélioré : par un vecteur où il y a égalité, ou par une suite qui s'en approche.`,
      exemple: T`$E$ est l'espace des fonctions continues sur $[0\,;\,1]$ avec $\|\cdot\|_\infty$, et $u(f)=\int_0^1t\,f(t)\,\mathrm{d}t$.`,
      etapes: [
        ["Majorer", T`$|u(f)|\leqslant\int_0^1t\,|f(t)|\,\mathrm{d}t\leqslant\|f\|_\infty\int_0^1t\,\mathrm{d}t=\frac12\|f\|_\infty$.`],
        ["Atteindre", T`Pour $f=1$, $\|f\|_\infty=1$ et $u(f)=\frac12$. Donc $\|u\|_{\mathrm{op}}=\frac12$.`],
        ["Changer de norme", T`Avec $\|\cdot\|_1$, $|u(f)|\leqslant\|f\|_1$. Pour $f_n(t)=(n+1)t^n$, $\|f_n\|_1=1$ et $u(f_n)=\frac{n+1}{n+2}\to1$ : la norme vaut $1$.`]
      ] },
    { type: "pieges", items: [
      ["Majorer sans vérifier que c'est le mieux", T`$\|u(x)\|\leqslant C\|x\|$ prouve seulement $\|u\|_{\mathrm{op}}\leqslant C$.`],
      ["Croire que la borne est toujours atteinte", T`En dimension infinie, elle peut ne pas l'être. Une suite suffit alors.`],
      ["Croire que toute application linéaire est continue", T`$f\mapsto f(1)$ n'est pas continue pour $\|\cdot\|_1$ : avec $f_n(t)=t^n$, $f_n(1)=1$ et $\|f_n\|_1\to0$.`]
    ] }
  ],
  atoi: T`Sur $\mathbb{R}[X]$ muni de $\|P\|=\sup_{t\in[0\,;\,1]}|P(t)|$, la dérivation $P\mapsto P'$ est-elle continue ? Et $P\mapsto P(2)$ ?`
},
/* ================================================================== 23.9 */
{
  id: "compacts", num: "23.9", fil: ["mp"], titre: "Parties compactes", court: "Compacité", duree: 50,
  accroche: T`Une infinité de points enfermés dans une boîte finissent forcément par s'accumuler quelque part. Cette évidence a un nom, la compacité, et des conséquences partout : elle fait exister des minimums, des solutions et des limites.`,
  avant: [["Suites extraites", "extraites"], ["Ouverts et fermés", "ouverts-fermes"], ["En dimension finie", "dimension-finie"]],
  vignette: "boitesfig",
  blocs: [
    { type: "def", titre: "Partie compacte", figure: "boitesfig",
      texte: T`Une partie $K$ d'un espace normé est <strong>compacte</strong> si toute suite d'éléments de $K$ a une suite extraite qui converge vers un élément de $K$. Par exemple, d'après le théorème de Bolzano-Weierstrass, un segment $[a\,;\,b]$ est compact. La figure montre pourquoi un carré l'est aussi : on le coupe en quatre, et l'on garde une case qui contient une infinité de termes.` },
    { type: "thm", titre: "Compact, donc fermé et borné", colle: "une partie compacte est fermée et bornée ; un fermé contenu dans un compact est compact",
      enonce: T`Une partie compacte est fermée et bornée. Un fermé relatif d'un compact est compact.`,
      demo: [
        [T`$K$ est compacte, $x_n\in K$ et $x_n\to\ell$. Où est $\ell$ ?`, T`Une suite extraite tend vers un élément de $K$, et elle tend aussi vers $\ell$ : $\ell\in K$.`, T`Soit $x_n\in K$ avec $x_n\to\ell$. Une suite extraite converge vers un élément de $K$. Or elle tend vers $\ell$ : $\ell\in K$, et $K$ est fermée.`],
        [T`Si $K$ n'est pas bornée, construis une suite gênante.`, T`$x_n\in K$ avec $\|x_n\|\geqslant n$ : toute suite extraite est non bornée, donc diverge.`, T`Si $K$ n'était pas bornée, on choisirait $x_n\in K$ avec $\|x_n\|\geqslant n$. Aucune suite extraite n'est bornée, donc aucune ne converge : c'est absurde.`],
        [T`Soit $F$ un fermé contenu dans $K$, et $(x_n)$ une suite de $F$.`, T`Une suite extraite converge dans $K$. Comme $F$ est fermé, sa limite est dans $F$.`, T`Soit $(x_n)$ une suite de $F$, fermé relatif de $K$. Une suite extraite converge vers $x\in K$, et $x\in F$ car $F$ est fermé dans $K$ : $F$ est compact.`]
      ] },
    { type: "thm", titre: "En dimension finie, la réciproque est vraie", colle: "en dimension finie, une partie fermée et bornée est compacte",
      enonce: T`Dans un espace de dimension finie, les parties compactes sont exactement les parties fermées et bornées.`,
      demo: [
        [T`Soit $(x_n)$ une suite bornée de $\mathbb{R}^2$. Extrais pour la première coordonnée, puis pour la seconde.`, T`Les premières coordonnées ont une suite extraite convergente. Dans celle-ci, on extrait encore pour les secondes.`, T`Soit $K$ fermée et bornée, et $(x_n)$ une suite de $K$. Dans une base, les premières coordonnées forment une suite bornée : d'après Bolzano-Weierstrass, on en extrait une suite convergente.`],
        [T`Et en dimension $p$ ?`, T`On recommence $p$ fois ($2p$ fois si $\mathbb{K}=\mathbb{C}$) : chaque extraction conserve les convergences déjà obtenues.`, T`On recommence avec chaque coordonnée : une extraction conserve les convergences déjà obtenues. Après $p$ étapes, toutes les coordonnées convergent, donc la suite extraite converge.`],
        [T`Où est sa limite ?`, T`Dans $K$, car $K$ est fermée.`, T`Sa limite est dans $K$, car $K$ est fermée. Donc $K$ est compacte.`]
      ] },
    { type: "thm", titre: "Image continue d'un compact", colle: "l'image continue d'un compact est compacte, et le théorème des bornes atteintes",
      enonce: T`Si $K$ est compacte et $f:K\to F$ continue, $f(K)$ est compacte. Si de plus $F=\mathbb{R}$ et $K\neq\varnothing$, $f$ est bornée et atteint ses bornes.`,
      demo: [
        [T`Soit $(y_n)$ une suite de $f(K)$. Remonte dans $K$.`, T`$y_n=f(x_n)$, et une suite extraite $x_{\varphi(n)}\to x\in K$. Par continuité, $y_{\varphi(n)}\to f(x)$.`, T`Soit $y_n=f(x_n)$ une suite de $f(K)$, avec $x_n\in K$. Une suite extraite vérifie $x_{\varphi(n)}\to x\in K$. Par continuité, $y_{\varphi(n)}\to f(x)\in f(K)$ : $f(K)$ est compacte.`],
        [T`Si $F=\mathbb{R}$, pourquoi $\sup f(K)$ est-il atteint ?`, T`$f(K)$ est bornée, et fermée. Sa borne supérieure est la limite d'une suite de $f(K)$, donc elle est dans $f(K)$.`, T`Si $F=\mathbb{R}$, $f(K)$ est non vide, bornée et fermée. Sa borne supérieure est la limite d'une suite de $f(K)$, donc elle appartient à $f(K)$ : elle est atteinte. De même pour la borne inférieure.`]
      ] },
    { type: "thm", titre: "Théorème de Heine", colle: "le théorème de Heine",
      enonce: T`Une application continue sur un compact est uniformément continue.`,
      demo: [
        [T`Suppose le contraire, et construis deux suites.`, T`Il existe $\varepsilon>0$ et $x_n,y_n\in K$ avec $\|x_n-y_n\|\leqslant\frac1n$ et $\|f(x_n)-f(y_n)\|>\varepsilon$.`, T`Supposons que $f$, continue sur $K$ compact, ne soit pas uniformément continue. Il existe $\varepsilon>0$ et, pour $n\geqslant1$, $x_n,y_n\in K$ tels que $\|x_n-y_n\|\leqslant\frac1n$ et $\|f(x_n)-f(y_n)\|>\varepsilon$.`],
        [T`Extrais une suite convergente.`, T`$x_{\varphi(n)}\to x\in K$, et $y_{\varphi(n)}\to x$ aussi. Alors $f(x_{\varphi(n)})-f(y_{\varphi(n)})\to0$ : c'est absurde.`, T`On extrait $x_{\varphi(n)}\to x\in K$. Comme $\|x_n-y_n\|\to0$, $y_{\varphi(n)}\to x$. Par continuité en $x$, $f(x_{\varphi(n)})-f(y_{\varphi(n)})\to0$ : c'est absurde.`]
      ] },
    { type: "prop", titre: "Suites et produits", items: [
      T`Une suite d'éléments d'un <strong>compact</strong> converge si et seulement si elle a une seule valeur d'adhérence.`,
      T`En dimension finie, c'est vrai pour toute suite <strong>bornée</strong>.`,
      T`Un produit fini de compacts est compact.`
    ] },
    { type: "methode", titre: "Se servir de la compacité",
      texte: T`On construit une suite qui réalise de mieux en mieux ce que l'on cherche. On en extrait une suite convergente. Par continuité, sa limite convient.`,
      exemple: T`$K$ est compact, $F$ est fermé, non vides et disjoints. Montrer qu'il existe $d>0$ tel que $\|x-y\|\geqslant d$ pour $x\in K$ et $y\in F$.`,
      etapes: [
        ["Supposer le contraire", T`Il existe $x_n\in K$ et $y_n\in F$ avec $\|x_n-y_n\|\to0$.`],
        ["Extraire", T`$x_{\varphi(n)}\to x\in K$, donc $y_{\varphi(n)}\to x$. Comme $F$ est fermé, $x\in F$.`],
        ["Conclure", T`$x\in K\cap F=\varnothing$ : c'est absurde. Deux fermés non compacts, eux, peuvent se rapprocher sans fin : $\{y=0\}$ et $\{xy=1\}$.`]
      ] },
    { type: "pieges", items: [
      ["Utiliser « fermé borné » en dimension infinie", T`La boule unité fermée des fonctions continues, avec $\|\cdot\|_\infty$, n'est pas compacte : aucune suite extraite de $(t^n)$ ne converge.`],
      ["Oublier que la limite doit être dans K", T`Dans ${"$"}{]}0\,;\,1]$, la suite $\Big(\frac1n\Big)$ converge, mais vers $0$, qui n'y est pas.`],
      ["Extraire deux fois sans composer", T`On extrait de la suite <strong>déjà extraite</strong> : $x_{\varphi(\psi(n))}$. Deux extractions séparées peuvent n'avoir aucun rang commun.`]
    ] }
  ],
  atoi: T`Soit $K$ un compact non vide et $f:K\to K$ telle que $\|f(x)-f(y)\|<\|x-y\|$ si $x\neq y$. Montre que $f$ a un unique point fixe, en étudiant $x\mapsto\|f(x)-x\|$.`
},
/* ================================================================== 23.10 */
{
  id: "connexite-arcs", num: "23.10", fil: ["mp"], titre: "Connexité par arcs", court: "Connexité par arcs", duree: 40,
  accroche: T`Peut-on aller d'un point à un autre sans quitter la zone ? Cette question de promeneur prolonge le théorème des valeurs intermédiaires à toutes les dimensions, et montre que certains ensembles sont en plusieurs morceaux.`,
  avant: [["Limites et continuité", "continuite-evn"], ["Continuité sur un intervalle", "continuite-intervalle"], ["Déterminant d'un endomorphisme", "determinant-endomorphisme"]],
  vignette: "trajetfig",
  blocs: [
    { type: "def", titre: "Chemin, partie connexe par arcs", figure: "trajetfig",
      texte: T`Soit $A$ une partie de $E$. Un <strong>chemin</strong> de $a$ à $b$ dans $A$ est une application continue $\gamma:[0\,;\,1]\to A$ telle que $\gamma(0)=a$ et $\gamma(1)=b$. $A$ est <strong>connexe par arcs</strong> si deux points quelconques de $A$ sont toujours reliés par un chemin <strong>contenu dans</strong> $A$.` },
    { type: "prop", titre: "Composantes", items: [
      T`« Être relié à, dans $A$ » est une relation d'équivalence sur $A$. Ses classes sont les <strong>composantes connexes par arcs</strong> de $A$ : ses morceaux.`,
      T`$A$ est connexe par arcs si elle a au plus une composante.`,
      T`$\mathbb{R}^*$ en a deux, $\mathbb{R}\setminus\mathbb{Z}$ une infinité. $\mathbb{R}^2\setminus\{0\}$ n'en a qu'une : on contourne le point.`
    ] },
    { type: "thm", titre: "Convexes, étoiles, intervalles", colle: T`une partie étoilée est connexe par arcs ; les parties connexes par arcs de $\mathbb{R}$ sont les intervalles`,
      enonce: T`$A$ est <strong>étoilée</strong> s'il existe $c\in A$ tel que $[c\,;\,x]\subset A$ pour tout $x\in A$. Une partie étoilée, en particulier une partie convexe, est connexe par arcs. Les parties connexes par arcs de $\mathbb{R}$ sont les intervalles.`,
      demo: [
        [T`Relie deux points $a$ et $b$ d'une partie étoilée.`, T`On passe par $c$ : le segment $[a\,;\,c]$, puis $[c\,;\,b]$.`, T`Si $A$ est étoilée par rapport à $c$, on relie $a$ à $b$ en parcourant $[a\,;\,c]$ puis $[c\,;\,b]$, contenus dans $A$. Une partie convexe non vide est étoilée par rapport à chacun de ses points.`],
        [T`Soit $A\subset\mathbb{R}$ connexe par arcs, $a<b$ dans $A$ et $c\in[a\,;\,b]$.`, T`Un chemin $\gamma$ de $a$ à $b$ prend la valeur $c$ : c'est le théorème des valeurs intermédiaires. Donc $c\in A$.`, T`Un intervalle est convexe. Réciproquement, soit $A\subset\mathbb{R}$ connexe par arcs, $a<b$ dans $A$ et $c\in[a\,;\,b]$. Un chemin $\gamma:[0\,;\,1]\to A$ de $a$ à $b$ est une fonction réelle continue : elle prend la valeur $c$. Donc $c\in A$, et $A$ est un intervalle.`]
      ] },
    { type: "thm", titre: "Valeurs intermédiaires", colle: "l'image continue d'une partie connexe par arcs, et le théorème des valeurs intermédiaires",
      enonce: T`Si $A$ est connexe par arcs et $f:A\to F$ continue, $f(A)$ est connexe par arcs. En particulier, si $F=\mathbb{R}$, $f(A)$ est un intervalle : $f$ prend toutes les valeurs comprises entre deux de ses valeurs.`,
      demo: [
        [T`Relie $f(a)$ à $f(b)$ dans $f(A)$.`, T`Si $\gamma$ est un chemin de $a$ à $b$ dans $A$, $f\circ\gamma$ convient.`, T`Soit $f(a)$ et $f(b)$ dans $f(A)$, et $\gamma$ un chemin de $a$ à $b$ dans $A$. $f\circ\gamma$ est continue, à valeurs dans $f(A)$, et relie $f(a)$ à $f(b)$.`],
        [T`Et si $F=\mathbb{R}$ ?`, T`$f(A)$ est une partie connexe par arcs de $\mathbb{R}$ : c'est un intervalle.`, T`Si $F=\mathbb{R}$, $f(A)$ est connexe par arcs dans $\mathbb{R}$ : c'est un intervalle.`]
      ] },
    { type: "thm", titre: "Un ou deux morceaux ?", colle: T`$GL_n(\mathbb{C})$ est connexe par arcs, $GL_n(\mathbb{R})$ ne l'est pas`,
      enonce: T`$GL_n(\mathbb{C})$ est connexe par arcs. $GL_n(\mathbb{R})$ ne l'est pas.`,
      demo: [
        [T`Pour $GL_n(\mathbb{R})$, utilise le déterminant.`, T`Il est continu, prend les valeurs $1$ et $-1$, mais jamais $0$ : l'image n'est pas un intervalle.`, T`$\det$ est continu sur $GL_n(\mathbb{R})$. Il y prend les valeurs $1$ et $-1$, mais pas $0$ : son image n'est pas un intervalle, donc $GL_n(\mathbb{R})$ n'est pas connexe par arcs.`],
        [T`Soit $A\in GL_n(\mathbb{C})$. Étudie $p(z)=\det\big((1-z)I_n+zA\big)$.`, T`C'est un polynôme en $z$, avec $p(0)=1$ et $p(1)=\det A\neq0$ : il a un nombre fini de racines, autres que $0$ et $1$.`, T`Soit $A\in GL_n(\mathbb{C})$ et $p(z)=\det\big((1-z)I_n+zA\big)$. C'est un polynôme en $z$, non nul car $p(0)=1$, et $p(1)=\det A\neq0$. Il a donc un nombre fini de racines, distinctes de $0$ et de $1$.`],
        [T`Construis un chemin de $I_n$ à $A$.`, T`Dans $\mathbb{C}$, on va de $0$ à $1$ en évitant ces racines : $t\mapsto z(t)$. Alors $(1-z(t))I_n+z(t)A$ reste inversible.`, T`Dans $\mathbb{C}$, on peut aller de $0$ à $1$ en contournant ces points, par un chemin $t\mapsto z(t)$. Alors $t\mapsto(1-z(t))I_n+z(t)A$ est un chemin de $I_n$ à $A$ dans $GL_n(\mathbb{C})$. Toute matrice inversible est reliée à $I_n$, donc deux matrices inversibles sont reliées entre elles.`]
      ] },
    { type: "methode", titre: "Relier, ou séparer",
      texte: T`Pour montrer que $A$ est connexe par arcs, on construit des chemins : segments, arcs de cercle, images continues. Pour montrer le contraire, on cherche une fonction réelle <strong>continue</strong> sur $A$ dont l'image n'est pas un intervalle.`,
      exemple: T`$H=\{x^2-y^2=1\}$ et $H'=\{x>|y|\}$ dans $\mathbb{R}^2$.`,
      etapes: [
        ["Séparer H", T`Sur $H$, $x^2=1+y^2\geqslant1$ : $(x,y)\mapsto x$ est continue, prend les valeurs $1$ et $-1$, et jamais $0$. $H$ n'est pas connexe par arcs.`],
        ["Relier H'", T`$H'$ est convexe : si $x>|y|$ et $x'>|y'|$, alors $(1-t)x+tx'>|(1-t)y+ty'|$.`],
        ["Conclure", T`$H'$ est connexe par arcs. $H$ a deux branches, chacune paramétrée par $y$ : ce sont ses deux composantes.`]
      ] },
    { type: "pieges", items: [
      ["Sortir de A", T`Le chemin doit rester <strong>dans</strong> $A$ du début à la fin. Dans $\mathbb{R}^2\setminus\{0\}$, le segment de $(-1,0)$ à $(1,0)$ ne convient pas.`],
      ["Croire qu'une intersection convient", T`Une droite et un cercle sont connexes par arcs. Leur intersection peut être formée de deux points.`],
      ["Utiliser une image réciproque", T`C'est l'image <strong>directe</strong> qui reste connexe par arcs. Pour $x\mapsto x^2$, l'image réciproque de $[1\,;\,4]$ est en deux morceaux.`]
    ] }
  ],
  atoi: T`Montre qu'il n'existe pas d'application continue et injective de $\mathbb{R}^2$ dans $\mathbb{R}$. Retire un point bien choisi à $\mathbb{R}^2$.`
}
];
