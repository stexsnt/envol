"use strict";
/* Fiches de cours du chapitre 31 (deuxième année, MP et MPI) : groupes, anneaux, arithmétique. Format décrit en tête de cours-suites.js.
   Prolonge les chapitres 7 (arithmétique), 8 (structures), 10 (polynômes) et 21 (polynômes d'endomorphismes).
   L'ordre d'un élément divise le cardinal : démonstration donnée dans le cas commutatif, seule exigible. Hors programme, et non employés : groupes quotients,
   théorème de Lagrange (cité), polynômes sur un corps fini, caractéristique. La notation d'un sous-groupe engendré n'est pas fixée par le programme. */
const COURS_GROUPES = [
/* ================================================================== 31.1 */
{
  id: "sous-groupe-engendre", num: "31.1", titre: "Sous-groupe engendré par une partie", court: "Sous-groupe engendré", duree: 35,
  accroche: T`Un cavalier d'échecs peut-il aller partout ? Et si on l'oblige à toujours faire les deux mêmes sauts, en avant ou en arrière ? Quelques éléments suffisent parfois à fabriquer tout un groupe. D'autres fois, ils en laissent la plus grande partie hors d'atteinte.`,
  avant: [["Sous-groupes", "sous-groupes"], ["Morphismes de groupes", "morphismes"], ["Groupe symétrique et signature", "groupe-symetrique"]],
  vignette: "reseaufig",
  blocs: [
    { type: "thm", titre: "Intersection de sous-groupes", colle: "une intersection quelconque de sous-groupes est un sous-groupe",
      enonce: T`Soit $(H_i)_{i\in I}$ une famille non vide de sous-groupes d'un groupe $G$. Alors $\bigcap_{i\in I}H_i$ est un sous-groupe de $G$.`,
      demo: [
        [T`Pourquoi cette intersection n'est-elle pas vide ?`, T`Chaque $H_i$ contient le neutre $e$.`, T`Soit $H=\bigcap_{i\in I}H_i$. Chaque $H_i$ contient le neutre $e$, donc $e\in H$ : $H$ n'est pas vide.`],
        [T`Soit $x$ et $y$ dans l'intersection. Que faut-il vérifier ?`, T`Pour tout $i$, $x$ et $y$ sont dans $H_i$, donc $xy^{-1}\in H_i$. Ainsi, $xy^{-1}$ est dans l'intersection.`, T`Soit $x$ et $y$ dans $H$. Pour tout $i\in I$, $x$ et $y$ sont dans le sous-groupe $H_i$, donc $xy^{-1}\in H_i$. Ainsi, $xy^{-1}\in H$ : $H$ est un sous-groupe.`]
      ] },
    { type: "def", titre: "Sous-groupe engendré", figure: "reseaufig",
      texte: T`Soit $A$ une partie d'un groupe $G$. Le <strong>sous-groupe engendré</strong> par $A$ est l'intersection de tous les sous-groupes de $G$ qui contiennent $A$ :`,
      formule: T`\langle A\rangle=\bigcap_{A\subset H}H`,
      suite: T`C'est le plus petit sous-groupe qui contient $A$. Si $\langle A\rangle=G$, on dit que $A$ est une <strong>partie génératrice</strong> de $G$. La figure montre un sous-groupe de $\mathbb{Z}^2$ engendré par deux vecteurs.` },
    { type: "thm", titre: "Les éléments du sous-groupe engendré", colle: T`les éléments de $\langle A\rangle$ sont les produits d'éléments de $A$ et de leurs inverses`,
      enonce: T`Soit $A$ une partie non vide de $G$. $\langle A\rangle$ est l'ensemble des produits $x_1x_2\cdots x_n$, avec $n\in\mathbb{N}^*$, où chaque $x_i$ est dans $A$, ou est l'inverse d'un élément de $A$.`,
      demo: [
        [T`Soit $K$ l'ensemble de ces produits. Est-ce un sous-groupe ?`, T`Oui. Il n'est pas vide, un produit de deux tels produits en est un, et $(x_1\cdots x_n)^{-1}=x_n^{-1}\cdots x_1^{-1}$.`, T`Soit $K$ l'ensemble de ces produits. Il contient $A$, donc il n'est pas vide. Il est stable par produit. De plus, $(x_1\cdots x_n)^{-1}=x_n^{-1}\cdots x_1^{-1}\in K$. C'est donc un sous-groupe qui contient $A$, et $\langle A\rangle\subset K$.`],
        [T`Soit $H$ un sous-groupe qui contient $A$. Compare $H$ et $K$.`, T`$H$ contient $A$, les inverses et tous les produits : $K\subset H$.`, T`Soit $H$ un sous-groupe qui contient $A$. Il contient les inverses des éléments de $A$, et tous leurs produits : $K\subset H$. C'est vrai pour tout $H$, donc $K\subset\langle A\rangle$. Ainsi, $K=\langle A\rangle$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Avec un seul élément : $\langle x\rangle=\{x^k,\ k\in\mathbb{Z}\}$. En notation additive, $\langle x\rangle=\{kx,\ k\in\mathbb{Z}\}$.`,
      T`Si $x$ et $y$ <strong>commutent</strong>, $\langle x,y\rangle=\{x^ky^l,\ (k,l)\in\mathbb{Z}^2\}$.`,
      T`Dans $(\mathbb{Z},+)$, $\langle a,b\rangle=a\mathbb{Z}+b\mathbb{Z}=(a\wedge b)\mathbb{Z}$ pour $a$ et $b$ non tous deux nuls.`,
      T`$S_n$ est engendré par les transpositions : c'est la décomposition de la fiche 13.9.`
    ] },
    { type: "thm", titre: "Deux morphismes égaux sur une partie génératrice", colle: "deux morphismes qui coïncident sur une partie génératrice sont égaux",
      enonce: T`Soit $f$ et $g$ deux morphismes d'un groupe $G$ dans un groupe $G'$, et $A$ une partie génératrice de $G$. Si $f(a)=g(a)$ pour tout $a\in A$, alors $f=g$.`,
      demo: [
        [T`Soit $H=\{x\in G,\ f(x)=g(x)\}$. Que peux-tu en dire ?`, T`C'est un sous-groupe de $G$ : si $x$ et $y$ sont dans $H$, $f(xy^{-1})=f(x)f(y)^{-1}=g(x)g(y)^{-1}=g(xy^{-1})$.`, T`Soit $H=\{x\in G,\ f(x)=g(x)\}$. $H$ contient $e$. Si $x$ et $y$ sont dans $H$, $f(xy^{-1})=f(x)f(y)^{-1}=g(x)g(y)^{-1}=g(xy^{-1})$. $H$ est donc un sous-groupe de $G$.`],
        [T`Conclus.`, T`$H$ contient $A$, donc $\langle A\rangle=G$ : $f=g$.`, T`Par hypothèse, $A\subset H$. Donc $\langle A\rangle\subset H$, c'est-à-dire $G\subset H$ : $f=g$.`]
      ] },
    { type: "methode", titre: "Montrer qu'une partie engendre un groupe",
      texte: T`On part d'une partie génératrice déjà connue, et on fabrique chacun de ses éléments avec ceux de $A$.`,
      exemple: T`Montrer que $S_n$, avec $n\geqslant3$, est engendré par les transpositions $(1\ i)$, pour $2\leqslant i\leqslant n$.`,
      etapes: [
        ["Partir du connu", T`Les transpositions $(i\ j)$ engendrent $S_n$. Il suffit de les fabriquer toutes.`],
        ["Fabriquer", T`Si $i$, $j$ et $1$ sont distincts, $(i\ j)=(1\ i)(1\ j)(1\ i)$. On le vérifie en suivant $1$, $i$ et $j$.`],
        ["Conclure", T`$\langle(1\ 2),\ldots,(1\ n)\rangle$ contient toutes les transpositions : c'est $S_n$.`]
      ] },
    { type: "pieges", items: [
      ["Confondre avec la réunion", T`Dans $\mathbb{Z}$, $2\mathbb{Z}\cup3\mathbb{Z}$ ne contient pas $5$. Le sous-groupe engendré par cette réunion est $\mathbb{Z}$.`],
      ["Oublier les inverses", T`Dans $(\mathbb{Z},+)$, $\langle1\rangle=\mathbb{Z}$, et non $\mathbb{N}$.`],
      [T`Écrire $x^ky^l$ sans commuter`, T`Dans $S_3$, avec $x=(1\ 2)$ et $y=(1\ 3)$, on ne trouve ainsi que $4$ éléments. $yxy$ manque, alors que $\langle x,y\rangle=S_3$.`]
    ] }
  ],
  atoi: T`Quel est le sous-groupe de $(\mathbb{Z},+)$ engendré par $12$, $20$ et $30$ ? Dans $(\mathbb{Q}^*,\times)$, décris le sous-groupe engendré par $2$ et $3$. Contient-il $\frac{9}{8}$ ? $10$ ? $-1$ ?`
},
/* ================================================================== 31.2 */
{
  id: "z-sur-nz", num: "31.2", titre: "Le groupe Z/nZ", court: "Le groupe Z/nZ", duree: 35,
  accroche: T`Une horloge ne connaît que douze heures. Pour elle, $3$, $15$ et $27$ sont une seule et même chose. En deuxième année, on fait comme elle : au lieu de dire « congrus », on dit « égaux », dans un groupe tout neuf qui n'a que $n$ éléments.`,
  avant: [["Congruences", "congruences-modulo"], ["Bézout et Gauss", "bezout-gauss"], ["Sous-groupe engendré par une partie", "sous-groupe-engendre"]],
  vignette: "horlogefig",
  blocs: [
    { type: "def", titre: "Classes modulo n",
      texte: T`Soit $n\in\mathbb{N}^*$. La <strong>classe</strong> d'un entier $a$ modulo $n$ est l'ensemble des entiers congrus à $a$ :`,
      formule: T`\overline a=\{a+nk,\ k\in\mathbb{Z}\},\qquad\mathbb{Z}/n\mathbb{Z}=\{\overline a,\ a\in\mathbb{Z}\}`,
      suite: T`$\overline a=\overline b$ équivaut à $a\equiv b\ [n]$. Tout élément de $\overline a$ s'appelle un <strong>représentant</strong> de cette classe.` },
    { type: "thm", titre: "Un groupe à n éléments", colle: T`$(\mathbb{Z}/n\mathbb{Z},+)$ est un groupe commutatif à $n$ éléments, et $a\mapsto\overline a$ est un morphisme surjectif de noyau $n\mathbb{Z}$`,
      enonce: T`On pose $\overline a+\overline b=\overline{a+b}$. Cette définition a un sens, et $(\mathbb{Z}/n\mathbb{Z},+)$ est un groupe commutatif à $n$ éléments : $\overline0,\overline1,\ldots,\overline{n-1}$. L'application $a\mapsto\overline a$ est un morphisme surjectif de $(\mathbb{Z},+)$ sur $\mathbb{Z}/n\mathbb{Z}$, de noyau $n\mathbb{Z}$.`,
      demo: [
        [T`Pourquoi faut-il vérifier que la définition a un sens ?`, T`Une classe a plusieurs représentants. Si $\overline a=\overline{a'}$ et $\overline b=\overline{b'}$, alors $a+b\equiv a'+b'\ [n]$ : le résultat ne change pas.`, T`Le résultat ne doit pas dépendre des représentants choisis. Si $\overline a=\overline{a'}$ et $\overline b=\overline{b'}$, alors $a\equiv a'\ [n]$ et $b\equiv b'\ [n]$. Donc $a+b\equiv a'+b'\ [n]$, et $\overline{a+b}=\overline{a'+b'}$.`],
        [T`Vérifie les propriétés d'un groupe commutatif.`, T`Elles viennent de celles de $\mathbb{Z}$. Le neutre est $\overline0$, et l'opposé de $\overline a$ est $\overline{-a}$.`, T`L'associativité et la commutativité viennent de celles de $\mathbb{Z}$. Le neutre est $\overline0$, et l'opposé de $\overline a$ est $\overline{-a}$. Par définition de l'addition, $a\mapsto\overline a$ est un morphisme. Il est surjectif, et $\overline a=\overline0$ équivaut à $n\mid a$ : son noyau est $n\mathbb{Z}$.`],
        [T`Combien y a-t-il de classes ?`, T`La division euclidienne donne un unique reste $r$ entre $0$ et $n-1$ tel que $\overline a=\overline r$ : il y a $n$ classes.`, T`Pour tout $a\in\mathbb{Z}$, il existe un unique $r$ tel que $0\leqslant r\leqslant n-1$ et $a\equiv r\ [n]$ : c'est le reste de la division euclidienne. Les classes sont donc $\overline0,\ldots,\overline{n-1}$, et elles sont distinctes.`]
      ] },
    { type: "thm", titre: "Générateurs", colle: T`$\overline k$ engendre $(\mathbb{Z}/n\mathbb{Z},+)$ si et seulement si $k\wedge n=1$`,
      enonce: T`Soit $k\in\mathbb{Z}$. $\overline k$ engendre le groupe $(\mathbb{Z}/n\mathbb{Z},+)$ si et seulement si $k\wedge n=1$.`,
      demo: [
        [T`Si $\overline k$ engendre le groupe, quel élément particulier doit être un multiple de $\overline k$ ?`, T`$\overline1$ : il existe $u\in\mathbb{Z}$ tel que $u\overline k=\overline1$, c'est-à-dire $uk\equiv1\ [n]$. D'après Bézout, $k\wedge n=1$.`, T`Supposons que $\overline k$ engendre $\mathbb{Z}/n\mathbb{Z}$. Alors $\overline1\in\langle\overline k\rangle$ : il existe $u\in\mathbb{Z}$ tel que $\overline{uk}=\overline1$. Donc $uk-1$ est un multiple de $n$, et, d'après le théorème de Bézout, $k\wedge n=1$.`],
        [T`Réciproquement, suppose $k\wedge n=1$.`, T`Il existe $u$ tel que $\overline{uk}=\overline1$. Pour tout $a$, $\overline a=(au)\overline k$.`, T`Réciproquement, si $k\wedge n=1$, il existe $u$ et $v$ dans $\mathbb{Z}$ tels que $uk+vn=1$, donc $\overline{uk}=\overline1$. Pour tout $a\in\mathbb{Z}$, $\overline a=\overline{auk}=(au)\overline k$ : $\overline k$ engendre $\mathbb{Z}/n\mathbb{Z}$.`]
      ] },
    { type: "def", titre: "Avancer de k en k", figure: "horlogefig",
      texte: T`La figure part de $\overline0$ et ajoute $\overline k$ jusqu'au retour. Les points visités forment $\langle\overline k\rangle$. En posant $d=k\wedge n$ :`,
      formule: T`\langle\overline k\rangle=\langle\overline d\rangle,\qquad\text{qui a }\ \frac nd\ \text{ éléments}`,
      suite: T`En effet, $\overline k$ est un multiple de $\overline d$, et, d'après la relation de Bézout $d=uk+vn$, $\overline d$ est un multiple de $\overline k$.` },
    { type: "methode", titre: "Définir une application sur Z/nZ",
      texte: T`Une formule écrite avec un représentant ne suffit pas. On vérifie que deux représentants de la même classe donnent le même résultat.`,
      exemple: T`Peut-on définir $f:\mathbb{Z}/6\mathbb{Z}\to\mathbb{Z}/4\mathbb{Z}$ par $f(\overline a)=\overline{2a}$ ? Et par $f(\overline a)=\overline a$ ?`,
      etapes: [
        ["Avec deux fois a", T`Si $a\equiv a'\ [6]$, alors $2a\equiv2a'\ [12]$, donc $2a\equiv2a'\ [4]$. L'application est bien définie, et c'est un morphisme.`],
        ["Avec a", T`$0$ et $6$ ont la même classe modulo $6$, mais pas modulo $4$. La formule donnerait deux valeurs à $f(\overline0)$ : elle ne définit rien.`]
      ] },
    { type: "pieges", items: [
      ["Oublier de quel n on parle", T`$\overline7$ vaut $\overline1$ dans $\mathbb{Z}/6\mathbb{Z}$, et $\overline3$ dans $\mathbb{Z}/4\mathbb{Z}$. La notation ne le dit pas : écris-le.`],
      ["Chercher Z/nZ dans Z", T`$\mathbb{Z}/n\mathbb{Z}$ n'est pas un sous-groupe de $\mathbb{Z}$ : dans $\mathbb{Z}$, aucun multiple non nul de $1$ ne vaut $0$.`],
      ["Croire que tout élément non nul engendre", T`Dans $\mathbb{Z}/12\mathbb{Z}$, $\overline8$ n'engendre que $\{\overline0,\overline4,\overline8\}$. C'est vrai seulement quand $n$ est premier.`]
    ] }
  ],
  atoi: T`Dans $\mathbb{Z}/18\mathbb{Z}$, donne la liste des générateurs, puis les éléments du sous-groupe engendré par $\overline{12}$. Pour quels $k$ la formule $f(\overline a)=\overline{ka}$ définit-elle une application de $\mathbb{Z}/4\mathbb{Z}$ dans $\mathbb{Z}/6\mathbb{Z}$ ?`
},
/* ================================================================== 31.3 */
{
  id: "groupes-cycliques", num: "31.3", titre: "Groupes monogènes, groupes cycliques", court: "Groupes cycliques", duree: 40,
  accroche: T`Les racines douzièmes de l'unité, les heures d'une horloge, les douze demi-tons d'une gamme : trois mondes, un seul groupe. Dès qu'un groupe est engendré par un seul élément, on le connaît entièrement. Il n'y en a qu'un pour chaque taille.`,
  avant: [["Le groupe Z/nZ", "z-sur-nz"], ["Morphismes de groupes", "morphismes"], ["Racines n-ièmes", "racines-unite"]],
  vignette: "sousgroupesfig",
  blocs: [
    { type: "def", titre: "Monogène, cyclique",
      texte: T`Un groupe $G$ est <strong>monogène</strong> s'il est engendré par un seul de ses éléments : il existe $x\in G$ tel que`,
      formule: T`G=\langle x\rangle=\{x^k,\ k\in\mathbb{Z}\}`,
      suite: T`Il est <strong>cyclique</strong> s'il est monogène et fini. Un groupe monogène est toujours commutatif. $(\mathbb{Z},+)$ est monogène, $(\mathbb{Z}/n\mathbb{Z},+)$ et $(\mathbb{U}_n,\times)$ sont cycliques.` },
    { type: "thm", titre: "Il n'y a que deux modèles", colle: T`un groupe monogène infini est isomorphe à $\mathbb{Z}$, un groupe cyclique à $n$ éléments est isomorphe à $\mathbb{Z}/n\mathbb{Z}$`,
      enonce: T`Un groupe monogène infini est isomorphe à $(\mathbb{Z},+)$. Un groupe cyclique à $n$ éléments est isomorphe à $(\mathbb{Z}/n\mathbb{Z},+)$.`,
      demo: [
        [T`$G=\langle x\rangle$. Quel morphisme de $\mathbb{Z}$ dans $G$ étudier ?`, T`$f:k\mapsto x^k$. Il est surjectif, et son noyau est un sous-groupe de $\mathbb{Z}$ : $\mathrm{Ker}\,f=n\mathbb{Z}$, avec $n\in\mathbb{N}$.`, T`Soit $x$ un générateur de $G$, et $f:\mathbb{Z}\to G$, $k\mapsto x^k$. C'est un morphisme, car $x^{k+l}=x^kx^l$, et il est surjectif. Son noyau est un sous-groupe de $\mathbb{Z}$ : il existe $n\in\mathbb{N}$ tel que $\mathrm{Ker}\,f=n\mathbb{Z}$.`],
        [T`Et si $n=0$ ?`, T`$f$ est injectif, donc c'est un isomorphisme : $G$ est infini, et isomorphe à $\mathbb{Z}$.`],
        [T`Si $n\geqslant1$, comment passer à $\mathbb{Z}/n\mathbb{Z}$ ?`, T`On pose $g(\overline k)=x^k$. Comme $x^k=x^l$ équivaut à $n\mid k-l$, $g$ est bien définie et injective.`, T`Si $n\geqslant1$ : $x^k=x^l$ équivaut à $x^{k-l}=e$, donc à $n\mid k-l$, c'est-à-dire à $\overline k=\overline l$ dans $\mathbb{Z}/n\mathbb{Z}$. On peut donc poser $g(\overline k)=x^k$ : l'application est bien définie, et elle est injective. C'est un morphisme surjectif, donc un isomorphisme de $\mathbb{Z}/n\mathbb{Z}$ sur $G$. En particulier, $G$ a $n$ éléments.`]
      ] },
    { type: "thm", titre: "Générateurs d'un groupe cyclique", colle: T`si $x$ engendre un groupe cyclique à $n$ éléments, $x^k$ l'engendre si et seulement si $k\wedge n=1$`,
      enonce: T`Soit $G$ un groupe cyclique à $n$ éléments, engendré par $x$. $x^k$ engendre $G$ si et seulement si $k\wedge n=1$. En particulier, les générateurs de $\mathbb{U}_n$ sont les $e^{\frac{2ik\pi}{n}}$ avec $k\wedge n=1$.`,
      demo: [
        [T`Quel isomorphisme utiliser ?`, T`$g:\overline k\mapsto x^k$, de $\mathbb{Z}/n\mathbb{Z}$ sur $G$. Un isomorphisme transforme un générateur en générateur.`, T`$g:\overline k\mapsto x^k$ est un isomorphisme de $\mathbb{Z}/n\mathbb{Z}$ sur $G$. Il envoie le sous-groupe engendré par $\overline k$ sur le sous-groupe engendré par $x^k$. Donc $x^k$ engendre $G$ si et seulement si $\overline k$ engendre $\mathbb{Z}/n\mathbb{Z}$, c'est-à-dire si et seulement si $k\wedge n=1$.`],
        [T`Applique ce résultat à $\mathbb{U}_n$.`, T`$\mathbb{U}_n$ a $n$ éléments, et il est engendré par $e^{\frac{2i\pi}{n}}$.`]
      ] },
    { type: "def", titre: "Tous les sous-groupes d'un coup", figure: "sousgroupesfig",
      texte: T`Dans $\mathbb{Z}/n\mathbb{Z}$, on n'a pas à chercher longtemps : à chaque diviseur $d$ de $n$ correspond un sous-groupe, et un seul, à $d$ éléments.`,
      formule: T`H_d=\left\langle\overline{\tfrac nd}\right\rangle=\{\overline a\ ;\ d\,\overline a=\overline0\}`,
      suite: T`Choisis un diviseur sur la figure : les éléments de $H_d$ s'allument.` },
    { type: "thm", titre: "Sous-groupes d'un groupe cyclique", colle: T`les sous-groupes de $\mathbb{Z}/n\mathbb{Z}$ : un seul pour chaque diviseur de $n$, et il est cyclique`,
      enonce: T`Pour chaque diviseur positif $d$ de $n$, $\mathbb{Z}/n\mathbb{Z}$ a un unique sous-groupe à $d$ éléments. Il est cyclique, engendré par $\overline{n/d}$. Il n'y a pas d'autre sous-groupe.`,
      note: T`Ce résultat classique n'est pas cité par le programme : il faut savoir le retrouver.`,
      demo: [
        [T`Soit $H$ un sous-groupe de $\mathbb{Z}/n\mathbb{Z}$. Quel sous-groupe de $\mathbb{Z}$ peut-on lui associer ?`, T`$H'=\{a\in\mathbb{Z},\ \overline a\in H\}$, image réciproque de $H$. C'est un $m\mathbb{Z}$, qui contient $n\mathbb{Z}$ : $m\mid n$.`, T`Soit $H$ un sous-groupe de $\mathbb{Z}/n\mathbb{Z}$, et $H'=\{a\in\mathbb{Z},\ \overline a\in H\}$. C'est l'image réciproque de $H$ par un morphisme, donc un sous-groupe de $\mathbb{Z}$ : $H'=m\mathbb{Z}$, avec $m\in\mathbb{N}$. Comme $\overline n=\overline0\in H$, $n\in m\mathbb{Z}$ : $m$ divise $n$.`],
        [T`Déduis-en $H$ et son cardinal.`, T`$H=\langle\overline m\rangle$, qui a $\frac nm$ éléments.`, T`$H$ est l'ensemble des classes des éléments de $m\mathbb{Z}$ : $H=\langle\overline m\rangle$. Comme $m\mid n$, il a $\frac nm$ éléments, d'après la fiche 31.2.`],
        [T`Conclus pour un diviseur $d$ donné.`, T`$\frac nm=d$ équivaut à $m=\frac nd$ : un seul sous-groupe convient.`, T`Soit $d$ un diviseur positif de $n$. $H$ a $d$ éléments si et seulement si $m=\frac nd$. Il y a donc un unique sous-groupe à $d$ éléments, $\langle\overline{n/d}\rangle$, et tout sous-groupe est de cette forme.`]
      ] },
    { type: "methode", titre: "Cyclique ou non ?",
      texte: T`Pour montrer qu'un groupe fini est cyclique, on exhibe un générateur. Pour montrer qu'il ne l'est pas, on trouve un exposant trop petit qui ramène tout le monde au neutre.`,
      exemple: T`$G=\mathbb{Z}/2\mathbb{Z}\times\mathbb{Z}/3\mathbb{Z}$ et $K=\mathbb{Z}/2\mathbb{Z}\times\mathbb{Z}/2\mathbb{Z}$ sont-ils cycliques ?`,
      etapes: [
        ["Le groupe G", T`Les multiples de $(\overline1,\overline1)$ sont $(\overline1,\overline1)$, $(\overline0,\overline2)$, $(\overline1,\overline0)$, $(\overline0,\overline1)$, $(\overline1,\overline2)$ et $(\overline0,\overline0)$ : les six éléments. $G$ est cyclique.`],
        ["Le groupe K", T`Pour tout $x\in K$, $2x=0$. Donc $\langle x\rangle$ a au plus $2$ éléments, alors que $K$ en a $4$ : $K$ n'est pas cyclique.`]
      ] },
    { type: "pieges", items: [
      ["Confondre monogène et cyclique", T`$\mathbb{Z}$ est monogène, mais pas cyclique : il est infini.`],
      ["Croire que tout groupe commutatif fini est cyclique", T`$\mathbb{Z}/2\mathbb{Z}\times\mathbb{Z}/2\mathbb{Z}$ est commutatif, fini, et pourtant pas cyclique.`],
      ["Croire que le générateur est unique", T`$\mathbb{U}_5$ a $4$ générateurs : toutes ses racines sauf $1$.`]
    ] }
  ],
  atoi: T`Combien $\mathbb{U}_{12}$ a-t-il de sous-groupes ? Combien de générateurs ? Décris son sous-groupe à $4$ éléments, et donne ses générateurs.`
},
/* ================================================================== 31.4 */
{
  id: "ordre-element", num: "31.4", titre: "Ordre d'un élément", court: "Ordre", duree: 40,
  accroche: T`Combien de fois faut-il répéter un mouvement du Rubik's Cube pour revenir au point de départ ? Toujours un nombre fini, et ce nombre n'est jamais quelconque : il divise le nombre total de positions. Un seul théorème explique cela, et il contient déjà celui de Fermat.`,
  avant: [["Groupes", "groupes"], ["Groupes monogènes, groupes cycliques", "groupes-cycliques"], ["Inverse modulo $n$, petit théorème de Fermat", "inverses-fermat"]],
  vignette: "ordrefig",
  blocs: [
    { type: "def", titre: "Ordre", figure: "ordrefig",
      texte: T`Soit $x$ un élément d'un groupe $G$ de neutre $e$. $x$ est d'<strong>ordre fini</strong> s'il existe $k\in\mathbb{N}^*$ tel que $x^k=e$. Son <strong>ordre</strong> est alors`,
      formule: T`d=\min\{k\in\mathbb{N}^*,\ x^k=e\}`,
      suite: T`Dans un groupe fini, tout élément est d'ordre fini : la suite des $x^k$ finit par se répéter. La figure suit les puissances de $a$ modulo un nombre premier.` },
    { type: "thm", titre: "Quand une puissance vaut le neutre", colle: T`si $x$ est d'ordre $d$, alors $x^k=e$ équivaut à $d\mid k$, et $\langle x\rangle$ a $d$ éléments`,
      enonce: T`Soit $x$ d'ordre fini $d$. Pour tout $k\in\mathbb{Z}$, $x^k=e$ si et seulement si $d\mid k$. De plus, $\langle x\rangle=\{e,x,\ldots,x^{d-1}\}$ a exactement $d$ éléments.`,
      demo: [
        [T`Divise $k$ par $d$.`, T`$k=dq+r$ avec $0\leqslant r<d$, donc $x^k=(x^d)^qx^r=x^r$.`, T`Soit $k\in\mathbb{Z}$. On écrit $k=dq+r$ avec $0\leqslant r<d$. Alors $x^k=(x^d)^qx^r=x^r$. Ainsi, tout élément de $\langle x\rangle$ est l'un des $x^r$ avec $0\leqslant r<d$.`],
        [T`Quand a-t-on $x^r=e$ ?`, T`Comme $r<d$, la définition de $d$ impose $r=0$. Donc $x^k=e$ équivaut à $d\mid k$.`],
        [T`Pourquoi les éléments $e,x,\ldots,x^{d-1}$ sont-ils distincts ?`, T`Si $x^r=x^s$ avec $0\leqslant r\leqslant s<d$, alors $x^{s-r}=e$ et $0\leqslant s-r<d$, donc $s=r$.`]
      ] },
    { type: "thm", titre: "Ordre d'une puissance", colle: T`si $x$ est d'ordre $d$, $x^k$ est d'ordre $\frac{d}{d\wedge k}$`,
      enonce: T`Soit $x$ d'ordre $d$ et $k\in\mathbb{Z}$. Alors $x^k$ est d'ordre $\frac{d}{d\wedge k}$.`,
      demo: [
        [T`À quelle condition a-t-on $(x^k)^m=e$ ?`, T`$d\mid km$.`, T`Soit $m\in\mathbb{N}^*$. $(x^k)^m=x^{km}=e$ équivaut à $d\mid km$.`],
        [T`Simplifie par $\delta=d\wedge k$.`, T`$d=\delta d'$ et $k=\delta k'$ avec $d'\wedge k'=1$. La condition devient $d'\mid k'm$, donc $d'\mid m$, d'après le lemme de Gauss.`, T`Soit $\delta=d\wedge k$, $d=\delta d'$ et $k=\delta k'$, avec $d'\wedge k'=1$. $d\mid km$ équivaut à $d'\mid k'm$, donc à $d'\mid m$, d'après le lemme de Gauss. Le plus petit $m\geqslant1$ qui convient est $d'=\frac{d}{d\wedge k}$.`]
      ] },
    { type: "thm", titre: "L'ordre divise le cardinal", colle: "dans un groupe fini commutatif, l'ordre d'un élément divise le cardinal du groupe",
      enonce: T`Soit $G$ un groupe fini à $n$ éléments. Pour tout $x\in G$, $x^n=e$. Autrement dit, l'ordre de $x$ divise $n$.`,
      note: T`La démonstration n'est exigible que si $G$ est commutatif : c'est celle qui suit. Le résultat reste vrai sans cette hypothèse.`,
      demo: [
        [T`On suppose $G$ commutatif. Que fait l'application $y\mapsto xy$ ?`, T`C'est une bijection de $G$ dans $G$ : elle ne fait que réordonner les éléments.`, T`On suppose $G$ commutatif. L'application $y\mapsto xy$ est une bijection de $G$ dans $G$, de réciproque $y\mapsto x^{-1}y$.`],
        [T`Soit $P$ le produit de tous les éléments de $G$. Calcule-le de deux façons.`, T`$P=\prod_{y\in G}(xy)=x^n\prod_{y\in G}y=x^nP$.`, T`Soit $P=\prod_{y\in G}y$. Comme $G$ est commutatif, l'ordre des facteurs n'importe pas. Grâce à la bijection, $P=\prod_{y\in G}(xy)=x^n\prod_{y\in G}y=x^nP$.`],
        [T`Conclus.`, T`On simplifie par $P$ : $x^n=e$. Donc l'ordre de $x$ divise $n$.`, T`Dans un groupe, on peut simplifier par $P$ : $x^n=e$. D'après le premier théorème, l'ordre de $x$ divise $n$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Un groupe à $n$ éléments est cyclique si et seulement s'il contient un élément d'ordre $n$.`,
      T`Un groupe dont le cardinal est un nombre premier est cyclique : tout élément différent de $e$ l'engendre.`,
      T`Si $f$ est un morphisme et si $x$ est d'ordre $d$, l'ordre de $f(x)$ divise $d$. Il est égal à $d$ si $f$ est injectif.`,
      T`Une permutation a pour ordre le PPCM des longueurs de ses cycles disjoints.`
    ] },
    { type: "methode", titre: "Trouver un ordre sans tout calculer",
      texte: T`On cherche d'abord un $N$ tel que $x^N=e$. L'ordre divise $N$. On teste ensuite $x^{N/p}$ pour chaque facteur premier $p$ de $N$ : si aucun ne vaut $e$, l'ordre est $N$.`,
      exemple: T`$G$ est un groupe à $60$ éléments, et $x\in G$ vérifie $x^{30}\neq e$, $x^{20}\neq e$ et $x^{12}\neq e$. Montrer que $x$ engendre $G$.`,
      etapes: [
        ["Un multiple de l'ordre", T`$x^{60}=e$ : l'ordre $d$ de $x$ divise $60=2^2\times3\times5$.`],
        ["Raisonner par l'absurde", T`Si $d\neq60$, $\frac{60}{d}$ a un facteur premier $p$, égal à $2$, $3$ ou $5$. Alors $d$ divise $\frac{60}{p}$, donc $x^{30}$, $x^{20}$ ou $x^{12}$ vaut $e$ : c'est exclu.`],
        ["Conclure", T`$x$ est d'ordre $60$ : $\langle x\rangle$ a $60$ éléments, c'est $G$.`]
      ] },
    { type: "pieges", items: [
      [T`Croire que $x^k=e$ donne l'ordre`, T`Cela dit seulement que l'ordre <strong>divise</strong> $k$. Le neutre vérifie $e^{100}=e$, et il est d'ordre $1$.`],
      ["Multiplier les ordres", T`Dans $\mathbb{Z}/4\mathbb{Z}$, $\overline1$ et $\overline3$ sont d'ordre $4$, et leur somme est d'ordre $1$.`],
      ["Croire à la réciproque", T`$\mathbb{Z}/2\mathbb{Z}\times\mathbb{Z}/2\mathbb{Z}$ a $4$ éléments, et aucun n'est d'ordre $4$.`]
    ] }
  ],
  atoi: T`$G$ est un groupe à $35$ éléments, et $x\in G$ vérifie $x^5\neq e$ et $x^7\neq e$. Quel est l'ordre de $x$ ? Que dire de $G$ ? Quel est l'ordre de $x^{10}$ ?`
},
/* ================================================================== 31.5 */
{
  id: "ideaux", num: "31.5", titre: "Idéaux d'un anneau commutatif", court: "Idéaux", duree: 40,
  accroche: T`Les nombres pairs ont un pouvoir étrange : multiplie un nombre pair par n'importe quoi, il reste pair. Une partie qui absorbe ainsi toutes les multiplications s'appelle un idéal. Dire « divise », dire « contient » : avec les idéaux, c'est la même chose, mais à l'envers.`,
  avant: [["Anneaux", "anneaux"], ["Corps, sous-anneaux, morphismes d'anneaux", "corps"], ["Sous-groupes", "sous-groupes"]],
  vignette: "ideauxfig",
  blocs: [
    { type: "def", titre: "Idéal",
      texte: T`Soit $A$ un anneau <strong>commutatif</strong>. Une partie $I$ de $A$ est un <strong>idéal</strong> si $I$ est un sous-groupe de $(A,+)$, et si`,
      formule: T`\forall x\in I,\ \forall a\in A,\quad ax\in I`,
      suite: T`$\{0\}$ et $A$ sont des idéaux. Pour $x\in A$, l'ensemble $xA=\{xa,\ a\in A\}$ des multiples de $x$ est un idéal : c'est l'idéal <strong>engendré</strong> par $x$, le plus petit qui contient $x$.` },
    { type: "prop", titre: "Fabriquer des idéaux", items: [
      T`Si $I$ et $J$ sont deux idéaux, $I\cap J$ et $I+J=\{x+y,\ x\in I,\ y\in J\}$ sont des idéaux.`,
      T`Un idéal qui contient $1$, ou un élément inversible, est l'anneau $A$ tout entier.`,
      T`Un corps n'a que deux idéaux : $\{0\}$ et lui-même.`,
      T`<strong>Anneau produit.</strong> $A\times B$ est un anneau, avec les opérations composante par composante. $(a,b)$ y est inversible si et seulement si $a$ et $b$ le sont. Il n'est jamais intègre si $A$ et $B$ sont non nuls : $(1,0)\times(0,1)=(0,0)$.`
    ] },
    { type: "thm", titre: "Le noyau est un idéal", colle: "le noyau d'un morphisme d'anneaux commutatifs est un idéal",
      enonce: T`Soit $A$ et $B$ deux anneaux commutatifs, et $f:A\to B$ un morphisme d'anneaux. Alors $\mathrm{Ker}\,f=\{x\in A,\ f(x)=0\}$ est un idéal de $A$.`,
      demo: [
        [T`Pourquoi est-ce un sous-groupe de $(A,+)$ ?`, T`$f$ est un morphisme de groupes additifs : son noyau est un sous-groupe.`],
        [T`Soit $x\in\mathrm{Ker}\,f$ et $a\in A$. Calcule $f(ax)$.`, T`$f(ax)=f(a)f(x)=f(a)\times0=0$, donc $ax\in\mathrm{Ker}\,f$.`, T`Soit $x\in\mathrm{Ker}\,f$ et $a\in A$. $f(ax)=f(a)\,f(x)=f(a)\times0=0$, donc $ax\in\mathrm{Ker}\,f$ : c'est un idéal.`]
      ] },
    { type: "thm", titre: "Diviser, c'est contenir", colle: T`dans un anneau intègre, $x\mid y$ équivaut à $yA\subset xA$, et $xA=yA$ équivaut à $y=ux$ avec $u$ inversible`,
      enonce: T`Soit $A$ un anneau intègre, et $x$, $y$ dans $A$. On dit que $x$ divise $y$ s'il existe $a\in A$ tel que $y=ax$. Alors $x\mid y$ si et seulement si $yA\subset xA$. De plus, $xA=yA$ si et seulement s'il existe $u$ <strong>inversible</strong> tel que $y=ux$.`,
      demo: [
        [T`Traduis $yA\subset xA$.`, T`Comme $y\in yA$, on obtient $y\in xA$, donc $x\mid y$. Réciproquement, si $y=ax$, tout multiple de $y$ est un multiple de $x$.`, T`Si $yA\subset xA$, alors $y=y\times1\in xA$, donc $x\mid y$. Réciproquement, si $y=ax$, alors, pour tout $b\in A$, $yb=x(ab)\in xA$ : $yA\subset xA$.`],
        [T`Suppose $xA=yA$ et $x\neq0$.`, T`$y=ux$ et $x=vy$, donc $x=vux$ et $x(1-vu)=0$. $A$ est intègre : $vu=1$.`, T`Supposons $xA=yA$. Si $x=0$, alors $y=0$ et $u=1$ convient. Sinon, $x$ et $y$ se divisent mutuellement : $y=ux$ et $x=vy$. Donc $x(1-vu)=0$, et, comme $A$ est intègre et $x\neq0$, $vu=1$ : $u$ est inversible.`],
        [T`Et la réciproque ?`, T`Si $y=ux$ avec $u$ inversible, $x=u^{-1}y$ : chacun divise l'autre, donc $xA=yA$.`]
      ] },
    { type: "thm", titre: "Idéaux de Z", colle: T`les idéaux de $\mathbb{Z}$ sont les $n\mathbb{Z}$, et $n\in\mathbb{N}$ est unique`,
      enonce: T`Les idéaux de $\mathbb{Z}$ sont les $n\mathbb{Z}$, avec $n\in\mathbb{N}$. Pour chaque idéal, cet entier $n$ est unique.`,
      demo: [
        [T`Que sait-on déjà des sous-groupes de $(\mathbb{Z},+)$ ?`, T`Ce sont les $n\mathbb{Z}$, avec $n\in\mathbb{N}$. Un idéal est un sous-groupe, et chaque $n\mathbb{Z}$ est bien un idéal.`, T`Un idéal de $\mathbb{Z}$ est un sous-groupe de $(\mathbb{Z},+)$, donc un $n\mathbb{Z}$ avec $n\in\mathbb{N}$ (fiche 8.3). Réciproquement, $n\mathbb{Z}$ est l'idéal engendré par $n$.`],
        [T`Pourquoi $n$ est-il unique ?`, T`Si $n\mathbb{Z}=m\mathbb{Z}$, alors $m=\pm n$, donc $m=n$, car ils sont positifs.`, T`Si $n\mathbb{Z}=m\mathbb{Z}$, alors $m=un$ avec $u$ inversible dans $\mathbb{Z}$, donc $u=\pm1$. Comme $n$ et $m$ sont dans $\mathbb{N}$, $m=n$.`]
      ] },
    { type: "def", titre: "Le PGCD et le PPCM, vus par les idéaux", figure: "ideauxfig",
      texte: T`Pour $a$ et $b$ dans $\mathbb{Z}$, non tous les deux nuls, la somme et l'intersection de leurs idéaux donnent le PGCD et le PPCM :`,
      formule: T`a\mathbb{Z}+b\mathbb{Z}=(a\wedge b)\mathbb{Z},\qquad a\mathbb{Z}\cap b\mathbb{Z}=(a\vee b)\mathbb{Z}`,
      suite: T`La première égalité contient la relation de Bézout. Elle s'étend à $a_1,\ldots,a_r$ : $a_1\mathbb{Z}+\cdots+a_r\mathbb{Z}=d\,\mathbb{Z}$, où $d$ est leur PGCD. Sur la figure, un trait monte d'un idéal vers un idéal plus grand.` },
    { type: "methode", titre: "Trouver le générateur d'un idéal de Z",
      texte: T`On traduit l'appartenance par une divisibilité, puis on la simplifie avec le lemme de Gauss.`,
      exemple: T`Montrer que $I=\{x\in\mathbb{Z},\ 10x\in12\mathbb{Z}\}$ est un idéal de $\mathbb{Z}$, et trouver son générateur positif.`,
      etapes: [
        ["Un idéal", T`$0\in I$. Si $x$ et $y$ sont dans $I$ et $a\in\mathbb{Z}$, $10(x-y)$ et $10ax$ sont dans $12\mathbb{Z}$.`],
        ["Traduire", T`$x\in I$ équivaut à $12\mid10x$, donc à $6\mid5x$.`],
        ["Conclure", T`$6\wedge5=1$ : d'après Gauss, cela équivaut à $6\mid x$. Donc $I=6\mathbb{Z}$.`]
      ] },
    { type: "pieges", items: [
      ["Confondre idéal et sous-anneau", T`Un sous-anneau contient $1$. Un idéal qui contient $1$ est l'anneau entier. $\mathbb{Z}$ est un sous-anneau de $\mathbb{Q}$, pas un idéal : $\frac12\times1\notin\mathbb{Z}$.`],
      ["Inverser l'inclusion", T`$2\mid6$, et c'est $6\mathbb{Z}\subset2\mathbb{Z}$. Le petit nombre a le grand idéal.`],
      ["Réunir deux idéaux", T`$2\mathbb{Z}\cup3\mathbb{Z}$ n'est pas un idéal. Le bon objet est la somme : $2\mathbb{Z}+3\mathbb{Z}=\mathbb{Z}$.`]
    ] }
  ],
  atoi: T`$A$ est l'anneau des fonctions de $\mathbb{R}$ dans $\mathbb{R}$. L'ensemble des fonctions nulles en $0$ est-il un idéal ? Celui des fonctions nulles en $0$ <strong>ou</strong> en $1$ ? Celui des fonctions constantes ? Celui des fonctions paires ?`
},
/* ================================================================== 31.6 */
{
  id: "anneau-z-nz", num: "31.6", titre: "L'anneau Z/nZ", court: "L'anneau Z/nZ", duree: 40,
  accroche: T`Dans $\mathbb{Z}/6\mathbb{Z}$, $2\times3=0$, alors que ni $2$ ni $3$ n'est nul. Une équation du second degré peut y avoir quatre solutions. Remplace $6$ par un nombre premier, et tout redevient sage : on obtient un corps, qui tient sur les doigts.`,
  avant: [["Le groupe Z/nZ", "z-sur-nz"], ["Anneaux", "anneaux"], ["Inverse modulo $n$, petit théorème de Fermat", "inverses-fermat"]],
  vignette: "tablefig",
  blocs: [
    { type: "thm", titre: "Un anneau", colle: T`la multiplication de $\mathbb{Z}/n\mathbb{Z}$ est bien définie, et $\mathbb{Z}/n\mathbb{Z}$ est un anneau commutatif`,
      enonce: T`On pose $\overline a\times\overline b=\overline{ab}$. Cette définition a un sens, et $(\mathbb{Z}/n\mathbb{Z},+,\times)$ est un anneau commutatif. L'application $a\mapsto\overline a$ est un morphisme d'anneaux de $\mathbb{Z}$ sur $\mathbb{Z}/n\mathbb{Z}$.`,
      demo: [
        [T`Pourquoi le produit ne dépend-il pas des représentants ?`, T`Si $a\equiv a'\ [n]$ et $b\equiv b'\ [n]$, alors $ab\equiv a'b'\ [n]$.`, T`Si $\overline a=\overline{a'}$ et $\overline b=\overline{b'}$, alors $a\equiv a'\ [n]$ et $b\equiv b'\ [n]$, donc $ab\equiv a'b'\ [n]$ : $\overline{ab}=\overline{a'b'}$.`],
        [T`Et les propriétés d'un anneau ?`, T`Elles viennent de celles de $\mathbb{Z}$. Le neutre du produit est $\overline1$.`, T`L'associativité, la commutativité et la distributivité viennent de celles de $\mathbb{Z}$. Le neutre du produit est $\overline1$. Les définitions des deux lois disent exactement que $a\mapsto\overline a$ est un morphisme d'anneaux.`]
      ] },
    { type: "def", titre: "La table de multiplication", figure: "tablefig",
      texte: T`Un élément $\overline a$ est <strong>inversible</strong> s'il existe $\overline u$ tel que $\overline a\times\overline u=\overline1$. Un <strong>diviseur de zéro</strong> est un élément $\overline a\neq\overline0$ pour lequel il existe $\overline b\neq\overline0$ tel que`,
      formule: T`\overline a\times\overline b=\overline0`,
      suite: T`Sur la figure, la ligne d'un élément inversible contient $1$ ; celle d'un diviseur de zéro contient au moins deux zéros. Une ligne ne peut pas avoir les deux.` },
    { type: "thm", titre: "Éléments inversibles", colle: T`$\overline a$ est inversible dans $\mathbb{Z}/n\mathbb{Z}$ si et seulement si $a\wedge n=1$`,
      enonce: T`Soit $n\geqslant2$. $\overline a$ est inversible dans $\mathbb{Z}/n\mathbb{Z}$ si et seulement si $a\wedge n=1$. Si $\overline a\neq\overline0$ et $a\wedge n\neq1$, $\overline a$ est un diviseur de zéro.`,
      note: T`Les inversibles sont donc les générateurs du groupe $(\mathbb{Z}/n\mathbb{Z},+)$. Ils forment un groupe pour le produit, noté ici $(\mathbb{Z}/n\mathbb{Z})^\times$.`,
      demo: [
        [T`Traduis « $\overline a$ est inversible » dans $\mathbb{Z}$.`, T`Il existe $u$ et $v$ dans $\mathbb{Z}$ tels que $au+nv=1$ : c'est le théorème de Bézout.`, T`$\overline a$ est inversible si et seulement s'il existe $u\in\mathbb{Z}$ tel que $au\equiv1\ [n]$, donc si et seulement s'il existe $u$ et $v$ dans $\mathbb{Z}$ tels que $au+nv=1$. D'après le théorème de Bézout, c'est équivalent à $a\wedge n=1$.`],
        [T`Si $d=a\wedge n>1$ et $\overline a\neq\overline0$, par quoi multiplier $\overline a$ pour trouver $\overline0$ ?`, T`Par $\overline{n/d}$ : $a\times\frac nd=\frac ad\times n$. Et $\overline{n/d}\neq\overline0$, car $0<\frac nd<n$.`]
      ] },
    { type: "thm", titre: "Quand est-ce un corps ?", colle: T`$\mathbb{Z}/n\mathbb{Z}$ est un corps si et seulement si $n$ est premier`,
      enonce: T`Soit $n\geqslant2$. Il est équivalent de dire : $n$ est premier ; $\mathbb{Z}/n\mathbb{Z}$ est un corps ; $\mathbb{Z}/n\mathbb{Z}$ est intègre.`,
      demo: [
        [T`Si $n$ est premier, quels sont les inversibles ?`, T`$1,2,\ldots,n-1$ sont premiers avec $n$ : tous les éléments non nuls sont inversibles. C'est un corps.`, T`Si $n$ est premier, chacun des entiers $1,2,\ldots,n-1$ est premier avec $n$ : tout élément non nul de $\mathbb{Z}/n\mathbb{Z}$ est inversible. C'est donc un corps.`],
        [T`Un corps est-il intègre ?`, T`Oui, toujours (fiche 8.6).`],
        [T`Si $n$ n'est pas premier, trouve un produit nul.`, T`$n=ab$ avec $1<a<n$ et $1<b<n$ : $\overline a\times\overline b=\overline0$, donc l'anneau n'est pas intègre.`, T`Si $n$ n'est pas premier, $n=ab$ avec $1<a<n$ et $1<b<n$. Alors $\overline a\neq\overline0$, $\overline b\neq\overline0$ et $\overline a\times\overline b=\overline n=\overline0$ : $\mathbb{Z}/n\mathbb{Z}$ n'est pas intègre. Les trois affirmations sont donc équivalentes.`]
      ] },
    { type: "methode", titre: "Résoudre une équation du second degré",
      texte: T`Si $n=p$ est premier et impair, on complète le carré, comme dans $\mathbb{R}$ : $\overline2$ est inversible. Une équation $y^2=c$ a au plus deux solutions, car un corps est intègre.`,
      exemple: T`Résoudre $x^2+4x+1=0$ dans $\mathbb{Z}/11\mathbb{Z}$. (On n'écrit plus les barres.)`,
      etapes: [
        ["Compléter le carré", T`$x^2+4x+1=(x+2)^2-3$. L'équation équivaut à $(x+2)^2=3$.`],
        ["Trouver une racine de 3", T`$5^2=25=3$ dans $\mathbb{Z}/11\mathbb{Z}$. Donc $(x+2-5)(x+2+5)=0$.`],
        ["Conclure", T`L'anneau est intègre : $x=3$ ou $x=-7=4$. Contrôle : $9+12+1=22=0$.`]
      ] },
    { type: "pieges", items: [
      ["Simplifier par un élément non inversible", T`Dans $\mathbb{Z}/6\mathbb{Z}$, $2\times1=2\times4$, et pourtant $1\neq4$.`],
      ["Utiliser l'intégrité quand n n'est pas premier", T`Dans $\mathbb{Z}/8\mathbb{Z}$, $x^2=1$ a quatre solutions : $1$, $3$, $5$ et $7$.`],
      ["Confondre les deux groupes", T`$(\mathbb{Z}/n\mathbb{Z},+)$ a $n$ éléments. $\big((\mathbb{Z}/n\mathbb{Z})^\times,\times\big)$ en a moins : on a retiré $\overline0$ et les diviseurs de zéro.`]
    ] }
  ],
  atoi: T`Dans $\mathbb{Z}/15\mathbb{Z}$, donne la liste des éléments inversibles, puis l'inverse de $7$. Résous $7x=4$, puis $6x=9$.`
},
/* ================================================================== 31.7 */
{
  id: "theoreme-chinois", num: "31.7", titre: "Théorème chinois", court: "Théorème chinois", duree: 40,
  accroche: T`On range des soldats par trois : il en reste deux. Par cinq : il en reste trois. Par sept : il en reste deux. Combien sont-ils ? La question se trouve dans un traité chinois vieux de plus de quinze siècles. Trois petits restes suffisent à retrouver un grand nombre.`,
  avant: [["L'anneau Z/nZ", "anneau-z-nz"], ["Bézout et Gauss", "bezout-gauss"], ["Idéaux d'un anneau commutatif", "ideaux"]],
  vignette: "chinoisfig",
  blocs: [
    { type: "thm", titre: "Théorème chinois", colle: T`si $m\wedge n=1$, les anneaux $\mathbb{Z}/mn\mathbb{Z}$ et $\mathbb{Z}/m\mathbb{Z}\times\mathbb{Z}/n\mathbb{Z}$ sont isomorphes`,
      enonce: T`Soit $m$ et $n$ dans $\mathbb{N}^*$, <strong>premiers entre eux</strong>. L'application qui, à la classe de $a$ modulo $mn$, associe le couple (classe de $a$ modulo $m$, classe de $a$ modulo $n$) est un isomorphisme d'anneaux de $\mathbb{Z}/mn\mathbb{Z}$ sur $\mathbb{Z}/m\mathbb{Z}\times\mathbb{Z}/n\mathbb{Z}$.`,
      demo: [
        [T`Pourquoi l'application est-elle bien définie ? Est-ce un morphisme ?`, T`Deux entiers congrus modulo $mn$ le sont modulo $m$ et modulo $n$. Les opérations se font composante par composante.`, T`Si $a\equiv a'\ [mn]$, alors $a\equiv a'\ [m]$ et $a\equiv a'\ [n]$ : l'application est bien définie. Elle respecte les sommes, les produits et l'unité, car les opérations du produit se font composante par composante. C'est un morphisme d'anneaux.`],
        [T`Cherche son noyau.`, T`Si $m\mid a$ et $n\mid a$, alors $mn\mid a$, car $m\wedge n=1$. Le noyau est réduit à $\overline0$ : l'application est injective.`, T`Si la classe de $a$ est dans le noyau, $m\mid a$ et $n\mid a$. Comme $m\wedge n=1$, $mn\mid a$ : la classe de $a$ modulo $mn$ est nulle. Le morphisme est injectif.`],
        [T`Pourquoi est-elle bijective ?`, T`Les deux ensembles ont $mn$ éléments : une application injective est bijective.`]
      ] },
    { type: "def", titre: "Ranger les restes dans un tableau", figure: "chinoisfig",
      texte: T`On écrit $0,1,2,\ldots$ dans un tableau à $m$ lignes et $n$ colonnes, en descendant d'une ligne et en avançant d'une colonne à chaque pas. Le nombre $a$ tombe dans la case`,
      formule: T`(\text{reste de }a\text{ par }m\ ;\ \text{reste de }a\text{ par }n)`,
      suite: T`Si $m\wedge n=1$, les $mn$ premiers nombres remplissent toutes les cases. Sinon, on revient au départ trop tôt.` },
    { type: "thm", titre: "Système de deux congruences", colle: T`si $m\wedge n=1$, le système $x\equiv a\ [m]$ et $x\equiv b\ [n]$ a une unique solution modulo $mn$, que l'on sait calculer`,
      enonce: T`Soit $m\wedge n=1$, et $a$, $b$ dans $\mathbb{Z}$. Le système $x\equiv a\ [m]$ et $x\equiv b\ [n]$ a des solutions. Si $mu+nv=1$, ce sont les entiers congrus à $a\,nv+b\,mu$ modulo $mn$.`,
      demo: [
        [T`Que valent $nv$ et $mu$ modulo $m$ ? Modulo $n$ ?`, T`$nv=1-mu\equiv1\ [m]$ et $nv\equiv0\ [n]$. De même, $mu\equiv0\ [m]$ et $mu\equiv1\ [n]$.`],
        [T`Vérifie que $x_0=a\,nv+b\,mu$ convient.`, T`$x_0\equiv a\times1+b\times0=a\ [m]$ et $x_0\equiv a\times0+b\times1=b\ [n]$.`, T`Soit $x_0=a\,nv+b\,mu$. Modulo $m$, $x_0\equiv a$ ; modulo $n$, $x_0\equiv b$ : $x_0$ est une solution.`],
        [T`Trouve toutes les solutions.`, T`$x$ convient si et seulement si $m$ et $n$ divisent $x-x_0$, donc si et seulement si $mn$ divise $x-x_0$.`, T`$x$ est solution si et seulement si $x\equiv x_0\ [m]$ et $x\equiv x_0\ [n]$. Comme $m\wedge n=1$, cela équivaut à $x\equiv x_0\ [mn]$.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`<strong>Plus de deux facteurs.</strong> Si $n_1,\ldots,n_r$ sont premiers entre eux <strong>deux à deux</strong>, $\mathbb{Z}/n_1\cdots n_r\mathbb{Z}$ est isomorphe à $\mathbb{Z}/n_1\mathbb{Z}\times\cdots\times\mathbb{Z}/n_r\mathbb{Z}$.`,
      T`<strong>Inversibles.</strong> Si $m\wedge n=1$, $a$ est inversible modulo $mn$ si et seulement s'il l'est modulo $m$ et modulo $n$.`,
      T`Si $m\wedge n\neq1$, les groupes $\mathbb{Z}/mn\mathbb{Z}$ et $\mathbb{Z}/m\mathbb{Z}\times\mathbb{Z}/n\mathbb{Z}$ ne sont pas isomorphes : dans le second, tout élément $x$ vérifie $(m\vee n)x=0$.`,
      T`Pour résoudre une équation modulo $mn$, on la résout modulo $m$ et modulo $n$, puis on combine : les nombres de solutions se multiplient.`
    ] },
    { type: "methode", titre: "Résoudre un système de congruences",
      texte: T`On vérifie que les modulos sont premiers entre eux. On trouve une solution, par une relation de Bézout ou par substitution, puis on donne toutes les autres.`,
      exemple: T`Résoudre $x\equiv2\ [3]$, $x\equiv3\ [5]$ et $x\equiv2\ [7]$.`,
      etapes: [
        ["Les deux premières", T`$x=2+3k$ avec $3k\equiv1\ [5]$. Comme $3\times2=6\equiv1\ [5]$, $k\equiv2\ [5]$ : $x\equiv8\ [15]$.`],
        ["Avec la troisième", T`$x=8+15k$ avec $8+15k\equiv1+k\equiv2\ [7]$, donc $k\equiv1\ [7]$ : $x\equiv23\ [105]$.`],
        ["Conclure", T`Les solutions sont les $23+105k$, avec $k\in\mathbb{Z}$. Contrôle : $23=3\times7+2=5\times4+3=7\times3+2$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier l'hypothèse $m\wedge n=1$`, T`$x\equiv1\ [4]$ et $x\equiv2\ [6]$ n'a aucune solution : $x$ serait impair et pair.`],
      ["Se contenter d'une solution", T`Il y en a une infinité : une par classe modulo $mn$.`],
      ["Confondre « deux à deux » et « dans leur ensemble »", T`$6$, $10$ et $15$ n'ont pas de diviseur commun, mais ils ne sont pas premiers entre eux deux à deux.`]
    ] }
  ],
  atoi: T`Résous $x\equiv4\ [9]$ et $x\equiv6\ [11]$. Résous ensuite $x\equiv3\ [4]$ et $x\equiv1\ [6]$, dont les modulos ne sont pas premiers entre eux.`
},
/* ================================================================== 31.8 */
{
  id: "indicatrice-euler", num: "31.8", titre: "Indicatrice d'Euler", court: "Indicatrice d'Euler", duree: 40,
  accroche: T`Parmi les fractions $\frac1{12},\frac2{12},\ldots,\frac{12}{12}$, quatre seulement sont irréductibles. Euler a donné un nom à ce nombre, une formule pour le calculer, et un théorème qui étend celui de Fermat. Aujourd'hui, des paiements en ligne reposent sur lui.`,
  avant: [["Théorème chinois", "theoreme-chinois"], ["Ordre d'un élément", "ordre-element"], ["Nombres premiers", "nombres-premiers"]],
  vignette: "eulerfig",
  blocs: [
    { type: "def", titre: "Indicatrice d'Euler", figure: "eulerfig",
      texte: T`Pour $n\in\mathbb{N}^*$, $\varphi(n)$ est le nombre d'entiers de $\{1,\ldots,n\}$ premiers avec $n$ :`,
      formule: T`\varphi(n)=\mathrm{Card}\,\{k\in\{1,\ldots,n\},\ k\wedge n=1\}`,
      suite: T`C'est aussi le nombre d'éléments inversibles de l'anneau $\mathbb{Z}/n\mathbb{Z}$, et le nombre de générateurs du groupe $(\mathbb{Z}/n\mathbb{Z},+)$. Sur la figure, les nombres premiers sont tout en haut : $\varphi(p)=p-1$.` },
    { type: "thm", titre: T`Calculer $\varphi(n)$`, colle: T`le calcul de $\varphi(n)$ avec la décomposition de $n$ en facteurs premiers`,
      enonce: T`Si $m\wedge n=1$, $\varphi(mn)=\varphi(m)\,\varphi(n)$. Si $p$ est premier et $k\geqslant1$, $\varphi(p^k)=p^k-p^{k-1}$. Si $n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$, avec des $p_i$ premiers distincts, $\varphi(n)=n\left(1-\frac{1}{p_1}\right)\cdots\left(1-\frac{1}{p_r}\right)$.`,
      demo: [
        [T`Pourquoi $\varphi$ est-elle multiplicative ?`, T`L'isomorphisme chinois envoie les inversibles sur les inversibles, et $(x,y)$ est inversible si et seulement si $x$ et $y$ le sont.`, T`Si $m\wedge n=1$, l'anneau $\mathbb{Z}/mn\mathbb{Z}$ est isomorphe à $\mathbb{Z}/m\mathbb{Z}\times\mathbb{Z}/n\mathbb{Z}$. Un isomorphisme d'anneaux envoie les inversibles sur les inversibles. Or $(x,y)$ est inversible si et seulement si $x$ et $y$ le sont : il y en a $\varphi(m)\,\varphi(n)$.`],
        [T`Dans $\{1,\ldots,p^k\}$, quels entiers faut-il retirer ?`, T`Les multiples de $p$ : il y en a $p^{k-1}$.`, T`Un entier n'est pas premier avec $p^k$ si et seulement si $p$ le divise. Dans $\{1,\ldots,p^k\}$, les multiples de $p$ sont $p,2p,\ldots,p^{k-1}p$ : il y en a $p^{k-1}$. Donc $\varphi(p^k)=p^k-p^{k-1}=p^k\left(1-\frac1p\right)$.`],
        [T`Conclus.`, T`On multiplie, car les $p_i^{\alpha_i}$ sont premiers entre eux deux à deux.`, T`Les $p_i^{\alpha_i}$ sont premiers entre eux deux à deux. Par récurrence, $\varphi(n)=\prod_{i=1}^{r}p_i^{\alpha_i}\left(1-\frac{1}{p_i}\right)=n\prod_{i=1}^{r}\left(1-\frac{1}{p_i}\right)$.`]
      ] },
    { type: "thm", titre: "Théorème d'Euler", colle: T`si $a\wedge n=1$, alors $a^{\varphi(n)}\equiv1\ [n]$`,
      enonce: T`Soit $n\in\mathbb{N}^*$ et $a\in\mathbb{Z}$, avec $a\wedge n=1$. Alors $a^{\varphi(n)}\equiv1\ [n]$.`,
      note: T`Si $n=p$ est premier, $\varphi(p)=p-1$ : on retrouve le petit théorème de Fermat.`,
      demo: [
        [T`Dans quel groupe se placer ?`, T`Dans le groupe des inversibles de $\mathbb{Z}/n\mathbb{Z}$, qui a $\varphi(n)$ éléments.`, T`Comme $a\wedge n=1$, $\overline a$ est un élément du groupe des inversibles de $\mathbb{Z}/n\mathbb{Z}$. Ce groupe est commutatif, et il a $\varphi(n)$ éléments.`],
        [T`Quel théorème appliquer ?`, T`Dans un groupe à $N$ éléments, $x^N=e$ : ici, $\overline a^{\varphi(n)}=\overline1$.`, T`Dans un groupe fini à $N$ éléments, $x^N=e$ pour tout $x$ (fiche 31.4). Donc $\overline a^{\varphi(n)}=\overline1$, c'est-à-dire $a^{\varphi(n)}\equiv1\ [n]$.`]
      ] },
    { type: "thm", titre: "Une somme sur les diviseurs", colle: T`$n=\sum_{d\mid n}\varphi(d)$`,
      enonce: T`Pour tout $n\in\mathbb{N}^*$, $\sum_{d\mid n}\varphi(d)=n$, où $d$ décrit les diviseurs positifs de $n$.`,
      note: T`Cette formule classique n'est pas citée par le programme.`,
      demo: [
        [T`Écris les fractions $\frac1n,\frac2n,\ldots,\frac nn$ sous forme irréductible. Quels sont les dénominateurs possibles ?`, T`Les diviseurs de $n$.`, T`On considère les $n$ fractions $\frac kn$, pour $1\leqslant k\leqslant n$. La forme irréductible de chacune est $\frac ad$, où $d$ divise $n$, $1\leqslant a\leqslant d$ et $a\wedge d=1$.`],
        [T`Combien de fractions ont pour dénominateur $d$ ?`, T`$\varphi(d)$ : tous les $\frac ad$ avec $1\leqslant a\leqslant d$ et $a\wedge d=1$ apparaissent, une seule fois. En additionnant, on trouve $n$.`, T`Réciproquement, chaque $\frac ad$ de cette forme est l'une des $n$ fractions, car $\frac ad=\frac{a\,(n/d)}{n}$. Il y en a donc $\varphi(d)$ de dénominateur $d$. En additionnant sur tous les diviseurs $d$ de $n$, on trouve $n$.`]
      ] },
    { type: "methode", titre: "Réduire une énorme puissance",
      texte: T`On vérifie que $a\wedge n=1$, on calcule $\varphi(n)$, puis on remplace l'exposant par son reste modulo $\varphi(n)$.`,
      exemple: T`Quels sont les deux derniers chiffres de $3^{2027}$ ?`,
      etapes: [
        [T`Calculer $\varphi(100)$`, T`$100=2^2\times5^2$, donc $\varphi(100)=100\times\frac12\times\frac45=40$.`],
        ["Réduire l'exposant", T`$3\wedge100=1$, donc $3^{40}\equiv1\ [100]$. $2027=40\times50+27$, donc $3^{2027}\equiv3^{27}\ [100]$.`],
        ["Finir", T`$3^{10}=59\,049\equiv49$, $3^{20}\equiv49^2=2\,401\equiv1$, et $3^{27}\equiv3^7=2\,187\equiv87\ [100]$. Les deux derniers chiffres sont $87$.`]
      ] },
    { type: "pieges", items: [
      ["Oublier que a et n sont premiers entre eux", T`$2^{\varphi(6)}=4$, et $4\not\equiv1\ [6]$.`],
      ["Multiplier sans vérifier", T`$\varphi(12)=4$, alors que $\varphi(2)\,\varphi(6)=2$. Il faut découper $12=4\times3$.`],
      [T`Croire que $\varphi(n)$ est le plus petit exposant`, T`Modulo $8$, $a^2\equiv1$ pour tout $a$ impair, alors que $\varphi(8)=4$.`]
    ] }
  ],
  atoi: T`Calcule $\varphi(360)$. Quel est le reste de $7^{98}$ dans la division par $360$ ? Pour quels $n$ a-t-on $\varphi(n)=n-1$ ?`
},
/* ================================================================== 31.9 */
{
  id: "ideaux-polynomes", num: "31.9", titre: "Idéaux de K[X]", court: "Idéaux de K[X]", duree: 40,
  accroche: T`Les entiers et les polynômes se ressemblent : division, PGCD, facteurs premiers. Ce n'est pas un hasard. Une seule propriété fait tout le travail, et elle tient en une phrase : tout idéal est formé des multiples d'un seul élément. On n'écrit la théorie qu'une fois.`,
  avant: [["Idéaux d'un anneau commutatif", "ideaux"], ["PGCD, Bézout et Gauss pour les polynômes", "pgcd-polynomes"], ["Polynômes irréductibles, factorisation", "polynomes-irreductibles"]],
  vignette: "faisceaufig",
  blocs: [
    { type: "thm", titre: "Idéaux de K[X]", colle: T`tout idéal non nul de $\mathbb{K}[X]$ est engendré par un unique polynôme unitaire`,
      enonce: T`Dans ce chapitre, $\mathbb{K}$ est un sous-corps de $\mathbb{C}$, par exemple $\mathbb{Q}$, $\mathbb{R}$ ou $\mathbb{C}$. Soit $I$ un idéal de $\mathbb{K}[X]$, différent de $\{0\}$. Il existe un unique polynôme <strong>unitaire</strong> $D$ tel que $I=D\,\mathbb{K}[X]$.`,
      demo: [
        [T`Quel élément de $I$ choisir ?`, T`Un élément non nul de degré minimal. On le divise par son coefficient dominant : il reste dans $I$.`, T`$I\neq\{0\}$ : on choisit dans $I$ un polynôme non nul de degré minimal. En le multipliant par une constante, on obtient $D\in I$ unitaire, du même degré. Comme $I$ est un idéal, $D\,\mathbb{K}[X]\subset I$.`],
        [T`Soit $P\in I$. Divise-le par $D$.`, T`$P=DQ+R$ avec $\deg R<\deg D$, et $R=P-DQ\in I$. Par minimalité, $R=0$.`, T`Soit $P\in I$. On écrit $P=DQ+R$, avec $\deg R<\deg D$. $R=P-DQ$ est dans $I$, donc $R=0$, par minimalité du degré de $D$. Ainsi, $P\in D\,\mathbb{K}[X]$, et $I=D\,\mathbb{K}[X]$.`],
        [T`Pourquoi $D$ est-il unique ?`, T`Si $D\,\mathbb{K}[X]=D_1\,\mathbb{K}[X]$, alors $D_1=\lambda D$, avec $\lambda$ inversible, donc constante non nulle. Unitaires tous deux, ils sont égaux.`]
      ] },
    { type: "thm", titre: "PGCD d'une famille, relation de Bézout", colle: T`l'existence du PGCD de plusieurs polynômes et la relation de Bézout, avec les idéaux`,
      enonce: T`Soit $A_1,\ldots,A_r$ des polynômes non tous nuls. Il existe un unique polynôme unitaire $D$ tel que $A_1\mathbb{K}[X]+\cdots+A_r\mathbb{K}[X]=D\,\mathbb{K}[X]$. Les diviseurs communs de $A_1,\ldots,A_r$ sont exactement les diviseurs de $D$ : c'est leur PGCD. De plus, il existe $U_1,\ldots,U_r$ tels que $A_1U_1+\cdots+A_rU_r=D$.`,
      demo: [
        [T`D'où viennent $D$ et la relation de Bézout ?`, T`La somme est un idéal non nul, donc $D$ existe et il est unique. $D$ appartient à cette somme : c'est la relation de Bézout.`, T`$A_1\mathbb{K}[X]+\cdots+A_r\mathbb{K}[X]$ est un idéal non nul de $\mathbb{K}[X]$ : il est engendré par un unique polynôme unitaire $D$. Comme $D$ est dans cette somme, il existe $U_1,\ldots,U_r$ tels que $A_1U_1+\cdots+A_rU_r=D$.`],
        [T`Montre que les diviseurs communs sont les diviseurs de $D$.`, T`Chaque $A_i$ est dans $D\,\mathbb{K}[X]$, donc $D\mid A_i$. Réciproquement, un diviseur de tous les $A_i$ divise $A_1U_1+\cdots+A_rU_r=D$.`]
      ] },
    { type: "def", titre: "Toutes les combinaisons de deux polynômes", figure: "faisceaufig",
      texte: T`Soit $A$ et $B$ deux polynômes. La figure trace la courbe de`,
      formule: T`AU+BV`,
      suite: T`pour des $U$ et $V$ que tu choisis. Toutes les courbes passent par les racines communes de $A$ et $B$ : ce sont les racines de $D=A\wedge B$. Et si $A$ et $B$ n'ont aucune racine complexe commune, on peut obtenir la constante $1$.` },
    { type: "thm", titre: "Décomposition en irréductibles", colle: T`tout polynôme non constant de $\mathbb{K}[X]$ est, d'une façon unique, le produit d'une constante et de polynômes irréductibles unitaires`,
      enonce: T`Tout polynôme non constant $P$ de $\mathbb{K}[X]$ s'écrit $P=\lambda P_1P_2\cdots P_r$, où $\lambda\in\mathbb{K}^*$ et où les $P_i$ sont unitaires et irréductibles dans $\mathbb{K}[X]$. Cette écriture est unique, à l'ordre près des facteurs.`,
      demo: [
        [T`Existence : quelle récurrence ?`, T`Sur le degré. Si $P$ n'est pas irréductible, $P=AB$ avec des degrés strictement plus petits.`, T`On raisonne par récurrence forte sur $\deg P\geqslant1$. Si $P$ est irréductible, on met son coefficient dominant en facteur. Sinon, $P=AB$ avec $1\leqslant\deg A<\deg P$ et $1\leqslant\deg B<\deg P$ : par hypothèse de récurrence, $A$ et $B$ se décomposent, donc $P$ aussi.`],
        [T`Montre que, si $P_1$ est irréductible et divise un produit, il divise l'un des facteurs.`, T`Si $P_1$ ne divise pas $Q$, alors $P_1\wedge Q=1$, et on applique le lemme de Gauss.`, T`Soit $P_1$ irréductible et unitaire, qui divise $QR$. $P_1\wedge Q$ divise $P_1$ : il vaut $1$ ou $P_1$. S'il vaut $P_1$, $P_1\mid Q$. Sinon, d'après le lemme de Gauss, $P_1\mid R$. Par récurrence, ce résultat s'étend à un produit de plusieurs facteurs.`],
        [T`Unicité : compare deux décompositions.`, T`$P_1$ divise l'un des $Q_j$, unitaire et irréductible : ils sont égaux. On simplifie et on recommence.`, T`Supposons $\lambda P_1\cdots P_r=\mu Q_1\cdots Q_s$. Les coefficients dominants donnent $\lambda=\mu$. $P_1$ divise l'un des $Q_j$, qui est unitaire et irréductible : $P_1=Q_j$. On simplifie par ce facteur, et on recommence : $r=s$, et les facteurs sont les mêmes, à l'ordre près.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Dans $\mathbb{C}[X]$, les irréductibles sont les polynômes de degré $1$. Dans $\mathbb{R}[X]$, il faut ajouter ceux de degré $2$ à discriminant strictement négatif.`,
      T`Dans $\mathbb{Q}[X]$, il y en a de tous les degrés. Un polynôme de degré $2$ ou $3$ y est irréductible si et seulement s'il n'a pas de racine rationnelle.`,
      T`<strong>Polynôme minimal d'un nombre.</strong> Pour $\alpha\in\mathbb{C}$, $\{P\in\mathbb{Q}[X],\ P(\alpha)=0\}$ est un idéal. S'il n'est pas nul, son générateur unitaire est irréductible. Pour $\sqrt2$, c'est $X^2-2$.`
    ] },
    { type: "methode", titre: "Trouver le générateur d'un idéal",
      texte: T`On traduit l'appartenance par une divisibilité. Pour des racines imposées, on écrit le polynôme unitaire de plus petit degré qui convient, en restant dans $\mathbb{K}[X]$.`,
      exemple: T`$I$ est formé des $P\in\mathbb{R}[X]$ tels que $P(1)=0$ et $P(i)=0$.`,
      etapes: [
        ["Un idéal", T`C'est l'intersection des noyaux de deux morphismes d'anneaux, $P\mapsto P(1)$ et $P\mapsto P(i)$.`],
        ["Traduire", T`$P$ est réel : $P(i)=0$ entraîne $P(-i)=0$. Donc $P\in I$ équivaut à $X-1\mid P$ et $X^2+1\mid P$.`],
        ["Conclure", T`Ces deux polynômes sont premiers entre eux : $I=(X-1)(X^2+1)\,\mathbb{R}[X]$.`]
      ] },
    { type: "pieges", items: [
      ["Dire « irréductible » sans préciser le corps", T`$X^2-2$ est irréductible dans $\mathbb{Q}[X]$, pas dans $\mathbb{R}[X]$. $X^2+1$ l'est dans $\mathbb{R}[X]$, pas dans $\mathbb{C}[X]$.`],
      ["Croire que « sans racine » suffit en degré 4", T`$X^4+4$, produit de $X^2-2X+2$ et de $X^2+2X+2$, n'a aucune racine rationnelle, et n'est pas irréductible dans $\mathbb{Q}[X]$.`],
      ["Oublier « unitaire »", T`$I=D\,\mathbb{K}[X]=2D\,\mathbb{K}[X]$ : sans cette condition, le générateur n'est pas unique.`]
    ] }
  ],
  atoi: T`Quel est le générateur unitaire de $\{P\in\mathbb{Q}[X],\ P(1+\sqrt2)=0\}$ ? Et celui de $\{P\in\mathbb{R}[X],\ P(1+\sqrt2)=0\}$ ? Pourquoi sont-ils différents ?`
},
/* ================================================================== 31.10 */
{
  id: "algebres", num: "31.10", titre: "Algèbres", court: "Algèbres", duree: 40,
  accroche: T`Des matrices, des polynômes, des fonctions, des nombres complexes. On sait les additionner, les multiplier entre eux, et les multiplier par un nombre. Un seul mot décrit tous ces mondes à la fois, et un théorème écrit pour l'un sert aussitôt pour les autres.`,
  avant: [["Espaces et sous-espaces vectoriels", "sous-espaces"], ["Idéaux de K[X]", "ideaux-polynomes"], ["Polynôme minimal", "polynome-minimal"]],
  vignette: "algebrefig",
  blocs: [
    { type: "def", titre: "Algèbre",
      texte: T`Une <strong>algèbre</strong> sur $\mathbb{K}$ est un ensemble $\mathcal{A}$ qui est à la fois un anneau et un $\mathbb{K}$-espace vectoriel, avec la même addition, et tel que, pour tous $x$ et $y$ de $\mathcal{A}$ et tout $\lambda\in\mathbb{K}$ :`,
      formule: T`\lambda(xy)=(\lambda x)y=x(\lambda y)`,
      suite: T`Exemples : $\mathbb{K}[X]$, $\mathcal{L}(E)$, $\mathcal{M}_n(\mathbb{K})$, les fonctions d'un ensemble dans $\mathbb{K}$. $\mathbb{C}$ est une algèbre de dimension $2$ sur $\mathbb{R}$.` },
    { type: "prop", titre: "Sous-algèbres et morphismes", items: [
      T`$\mathcal{B}\subset\mathcal{A}$ est une <strong>sous-algèbre</strong> si $1_{\mathcal{A}}\in\mathcal{B}$, et si $\mathcal{B}$ est stable par combinaison linéaire et par produit.`,
      T`Un <strong>morphisme d'algèbres</strong> est une application linéaire $f$ telle que $f(xy)=f(x)f(y)$ et $f(1)=1$.`,
      T`Les matrices diagonales, les matrices triangulaires supérieures forment des sous-algèbres de $\mathcal{M}_n(\mathbb{K})$. Les matrices symétriques, non : un produit de matrices symétriques ne l'est pas toujours.`,
      T`Dans une base fixée, $u\mapsto\mathrm{Mat}(u)$ est un isomorphisme d'algèbres de $\mathcal{L}(E)$ sur $\mathcal{M}_n(\mathbb{K})$.`
    ] },
    { type: "thm", titre: "L'algèbre engendrée par un élément", colle: T`$\mathbb{K}[a]=\{P(a),\ P\in\mathbb{K}[X]\}$ est la plus petite sous-algèbre qui contient $a$, et elle est commutative`,
      enonce: T`Soit $a$ un élément d'une algèbre $\mathcal{A}$. $P\mapsto P(a)$ est un morphisme d'algèbres de $\mathbb{K}[X]$ dans $\mathcal{A}$. Son image, notée $\mathbb{K}[a]$, est une sous-algèbre commutative : c'est la plus petite sous-algèbre qui contient $a$.`,
      demo: [
        [T`Que faut-il vérifier pour $P\mapsto P(a)$ ?`, T`La linéarité, $1\mapsto1$ et $(PQ)(a)=P(a)Q(a)$. Pour le produit, il suffit de le voir sur $X^kX^l=X^{k+l}$.`, T`L'application $f:P\mapsto P(a)$ est linéaire, et $f(1)=1_{\mathcal{A}}$. Comme $a^ka^l=a^{k+l}$, $f(X^kX^l)=f(X^k)f(X^l)$ ; par linéarité, $f(PQ)=f(P)f(Q)$ pour tous $P$ et $Q$. C'est un morphisme d'algèbres.`],
        [T`Pourquoi l'image est-elle une sous-algèbre commutative ?`, T`Elle contient $1$, elle est stable par combinaison et par produit, et $P(a)Q(a)=(PQ)(a)=(QP)(a)=Q(a)P(a)$.`],
        [T`Soit $\mathcal{B}$ une sous-algèbre qui contient $a$.`, T`Elle contient $1$, $a$, $a^2$…, et leurs combinaisons linéaires : $\mathbb{K}[a]\subset\mathcal{B}$.`]
      ] },
    { type: "thm", titre: "Dimension de K[a]", colle: T`si $a$ a un polynôme annulateur non nul, $\dim\mathbb{K}[a]$ est le degré de son polynôme minimal`,
      enonce: T`Soit $a\in\mathcal{A}$. $I=\{P\in\mathbb{K}[X],\ P(a)=0\}$ est un idéal de $\mathbb{K}[X]$. S'il n'est pas nul, soit $\pi$ son générateur unitaire, de degré $d$. Alors $(1,a,\ldots,a^{d-1})$ est une base de $\mathbb{K}[a]$.`,
      note: T`C'est le résultat de la fiche 21.7, avec les mêmes arguments, pour une algèbre quelconque. Il s'applique à un nombre : $\mathbb{Q}[\sqrt2]$ est de dimension $2$ sur $\mathbb{Q}$.`,
      demo: [
        [T`Pourquoi $I$ est-il un idéal ?`, T`C'est le noyau du morphisme $P\mapsto P(a)$.`],
        [T`Pourquoi la famille engendre-t-elle $\mathbb{K}[a]$ ?`, T`On divise $P$ par $\pi$ : $P(a)=R(a)$, avec $\deg R\leqslant d-1$.`, T`Soit $P\in\mathbb{K}[X]$. On écrit $P=\pi Q+R$ avec $\deg R\leqslant d-1$. Alors $P(a)=R(a)$ est une combinaison de $1,a,\ldots,a^{d-1}$ : cette famille engendre $\mathbb{K}[a]$.`],
        [T`Pourquoi est-elle libre ?`, T`Une relation donne un polynôme de degré au plus $d-1$ dans $I$ : il est nul.`, T`Si $\sum_{k=0}^{d-1}\lambda_ka^k=0$, le polynôme $\sum_{k=0}^{d-1}\lambda_kX^k$ est dans $I$, donc c'est un multiple de $\pi$. Son degré est strictement inférieur à $d$ : il est nul, et tous les $\lambda_k$ aussi.`]
      ] },
    { type: "thm", titre: "Intègre et de dimension finie", colle: "une algèbre intègre de dimension finie est un corps",
      enonce: T`Soit $\mathcal{A}$ une algèbre <strong>intègre</strong>, de dimension finie sur $\mathbb{K}$. Alors $\mathcal{A}$ est un corps.`,
      note: T`Ce résultat classique n'est pas cité par le programme. Avec un ensemble fini à la place de la dimension finie, c'est la fiche 8.6.`,
      demo: [
        [T`Soit $a\neq0$. Quelle application linéaire étudier ?`, T`$f:x\mapsto ax$. Elle est linéaire, et injective : si $ax=0$, alors $x=0$.`, T`$\mathcal{A}$ est commutative et non nulle. Soit $a\in\mathcal{A}$, $a\neq0$. L'application $f:x\mapsto ax$ est linéaire. Si $ax=0$, alors $x=0$, car $\mathcal{A}$ est intègre : $f$ est injective.`],
        [T`Conclus avec la dimension.`, T`En dimension finie, un endomorphisme injectif est surjectif : il existe $b$ tel que $ab=1$.`, T`$\mathcal{A}$ est de dimension finie : l'endomorphisme injectif $f$ est surjectif. Il existe donc $b\in\mathcal{A}$ tel que $ab=1$ : $a$ est inversible. $\mathcal{A}$ est un corps.`]
      ] },
    { type: "def", titre: "Trois algèbres de dimension 2", figure: "algebrefig",
      texte: T`On prend une matrice $M$, qui n'est pas un multiple de $I_2$, telle que $M^2=\varepsilon I_2$, avec $\varepsilon\in\{-1,0,1\}$, et les matrices $xI_2+yM$, pour $x$ et $y$ réels. Elles se multiplient ainsi :`,
      formule: T`(x+yM)(x'+y'M)=(xx'+\varepsilon yy')+(xy'+x'y)M`,
      suite: T`Pour $\varepsilon=-1$, c'est une copie de $\mathbb{C}$. Pour $\varepsilon=0$ ou $1$, l'algèbre n'est pas intègre. La figure montre l'effet d'une multiplication sur un carré.` },
    { type: "methode", titre: "Montrer qu'un ensemble de matrices est un corps",
      texte: T`On montre que c'est une sous-algèbre commutative, de dimension finie. On cherche ensuite à quelle condition un élément est inversible.`,
      exemple: T`$\mathcal{A}=\left\{\begin{pmatrix}x&2y\\ y&x\end{pmatrix},\ (x,y)\in\mathbb{Q}^2\right\}$ est-il un corps ?`,
      etapes: [
        ["Une algèbre", T`$\mathcal{A}=\{xI_2+yM\}$, avec $M=\begin{pmatrix}0&2\\1&0\end{pmatrix}$ et $M^2=2I_2$. Donc $\mathcal{A}=\mathbb{Q}[M]$ : c'est une sous-algèbre commutative.`],
        ["Le déterminant", T`$\det(xI_2+yM)=x^2-2y^2$. Il ne s'annule que pour $x=y=0$, car $\sqrt2$ est irrationnel.`],
        ["Conclure", T`Un élément non nul est inversible, et son inverse, $\frac{1}{x^2-2y^2}(xI_2-yM)$, est dans $\mathcal{A}$. C'est un corps. Avec $x$ et $y$ réels, ce serait faux : $x=\sqrt2$, $y=1$.`]
      ] },
    { type: "pieges", items: [
      [T`Oublier que $1$ doit être dans la sous-algèbre`, T`Les matrices $\begin{pmatrix}x&0\\0&0\end{pmatrix}$ forment un sous-espace stable par produit, mais $I_2$ n'y est pas.`],
      ["Croire qu'une algèbre est commutative", T`$\mathcal{M}_2(\mathbb{K})$ ne l'est pas. $\mathbb{K}[a]$ l'est toujours.`],
      ["Confondre le degré du polynôme minimal et la taille", T`Pour $A\in\mathcal{M}_n(\mathbb{K})$, $\dim\mathbb{K}[A]\leqslant n$, alors que $\dim\mathcal{M}_n(\mathbb{K})=n^2$.`]
    ] }
  ],
  atoi: T`Soit $J=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}$. Calcule $J^2$ et $J^3$. Quelle est la dimension de $\mathbb{R}[J]$ ? Cette algèbre est-elle intègre ?`
}
];
