"use strict";
/* Chapitre 5 : nombres réels et suites. Six fiches de cours.
   Programmes de première année publiés au BO spécial n° 1 du 11 février 2021 (MPSI et MP2I, PCSI, PTSI).
   Un bloc marqué mpsi: true n'apparaît que dans la filière MPSI, MP2I : il est hors programme en PCSI et PTSI.

   Blocs d'une fiche :
     def     { titre, texte, formule, suite, figure }           définition, avec une figure à manipuler
     thm     { titre, enonce, note, demo: [[question, étape, rédaction autonome]] }
             la démonstration avance question par question ; sur papier et en colle, la 3e forme se lit sans les questions.
             colle : intitulé de la question de cours
     prop    { titre, items, note }                             résultats à connaître
     methode { titre, texte, exemple, etapes: [[nom, texte]] }
     pieges  [ [titre, texte] ]
   ecran: true (bloc) et suiteEcran: true (phrase qui commente la figure) : absents de la version A4.
   Texte : HTML de confiance, formules entre $…$. */

const T = String.raw;
const TREMPLIN = "https://stexsnt.github.io/tremplin/#/cap/";

const COURS_SUITES = [
/* ================================================================== 5.1 */
{
  id: "borne-superieure", num: "5.1", titre: "Borne supérieure", court: "Borne supérieure", duree: 35,
  accroche: T`L'intervalle $[0\,;\,1[$ n'a pas de plus grand élément. Pourtant, le nombre $1$ y joue un rôle à part : c'est le plus petit de tous ses majorants.`,
  avant: [["Intervalles", "intervalles"], ["Valeur absolue et distance", "valeur-absolue"]],
  vignette: "borne",
  blocs: [
    { type: "def", titre: "Définition", figure: "borne",
      texte: T`Soit $X$ une partie de $\mathbb{R}$ non vide et majorée. La <strong>borne supérieure</strong> de $X$, notée $\sup X$, est le plus petit des majorants de $X$.`,
      suite: T`De même, si $X$ est non vide et minorée, $\inf X$ est le plus grand de ses minorants. Par convention, $\sup X=+\infty$ si $X$ n'est pas majorée.` },
    { type: "thm", titre: "Propriété de la borne supérieure", admis: true,
      enonce: T`Toute partie de $\mathbb{R}$ non vide et majorée admet une borne supérieure.`,
      note: T`On l'admet : la construction de $\mathbb{R}$ est hors programme. C'est faux dans $\mathbb{Q}$ : l'ensemble des rationnels dont le carré est inférieur à $2$ n'y a pas de borne supérieure.` },
    { type: "thm", titre: T`Caractérisation avec $\varepsilon$`, colle: T`la caractérisation de la borne supérieure avec $\varepsilon$`,
      enonce: T`$M=\sup X$ si et seulement si $M$ majore $X$ et si, pour tout $\varepsilon>0$, il existe $x\in X$ tel que $x>M-\varepsilon$.`,
      note: T`Traduction : dès qu'on descend un peu sous $M$, on n'a plus un majorant.`,
      demo: [
        [T`Sens direct : on suppose $M=\sup X$ et on se donne $\varepsilon>0$. Le nombre $M-\varepsilon$ peut-il majorer $X$ ?`, T`Non : $M-\varepsilon<M$ et $M$ est le plus petit majorant. Donc $M-\varepsilon$ ne majore pas $X$, c'est-à-dire qu'il existe $x\in X$ avec $x>M-\varepsilon$.`, T`<strong>Sens direct.</strong> Supposons $M=\sup X$ et soit $\varepsilon>0$. Comme $M-\varepsilon<M$ et que $M$ est le plus petit majorant, $M-\varepsilon$ ne majore pas $X$ : il existe $x\in X$ tel que $x>M-\varepsilon$.`],
        [T`Réciproque : $M$ est un majorant qui vérifie la propriété. Que faut-il montrer pour conclure que $M=\sup X$ ?`, T`Que tout majorant $M'$ de $X$ vérifie $M'\geqslant M$. Supposons au contraire qu'il existe un majorant $M'<M$.`, T`<strong>Réciproque.</strong> Soit $M$ un majorant de $X$ qui vérifie la propriété. Supposons, par l'absurde, que $X$ ait un majorant $M'<M$.`],
        [T`Quelle valeur de $\varepsilon$ mène à une contradiction ?`, T`Prenons $\varepsilon=M-M'>0$. Il existe $x\in X$ tel que $x>M-\varepsilon=M'$ : c'est impossible, car $M'$ majore $X$. Donc $M$ est bien le plus petit des majorants.`]
      ] },
    { type: "prop", titre: "À connaître", items: [
      T`Si $X$ a un plus grand élément, alors $\sup X=\max X$. Réciproquement, si $\sup X\in X$, alors c'est le plus grand élément de $X$.`,
      T`Si $x\leqslant K$ pour tout $x\in X$, alors $\sup X\leqslant K$.`,
      T`Une partie $X$ de $\mathbb{R}$ est un intervalle si et seulement si, pour tous $a\leqslant b$ dans $X$, le segment $[a\,;\,b]$ est inclus dans $X$.`
    ] },
    { type: "prop", mpsi: true, titre: "Avec des suites", items: [
      T`Si $X$ est non vide et majorée, il existe une suite d'éléments de $X$ qui converge vers $\sup X$.`,
      T`Si $M$ majore $X$ et si une suite d'éléments de $X$ converge vers $M$, alors $M=\sup X$.`
    ] },
    { type: "methode", titre: "Déterminer une borne supérieure",
      texte: T`On devine le candidat $M$, on vérifie que c'est un majorant, puis on cherche un élément de $X$ au-dessus de $M-\varepsilon$.`,
      exemple: T`Déterminer $\sup X$ et $\inf X$ pour $X=\left\{\frac{2n-1}{n+1},\ n\in\mathbb{N}\right\}$.`,
      etapes: [
        ["Transformer", T`$\frac{2n-1}{n+1}=2-\frac{3}{n+1}$ : les éléments de $X$ augmentent avec $n$.`],
        ["Majorant", T`Pour tout $n\in\mathbb{N}$, $2-\frac{3}{n+1}<2$. Donc $2$ majore $X$.`],
        ["Le plus petit", T`Soit $\varepsilon>0$. On choisit un entier naturel $n>\frac{3}{\varepsilon}-1$. Alors $\frac{3}{n+1}<\varepsilon$, donc $2-\frac{3}{n+1}>2-\varepsilon$. Ainsi $\sup X=2$. Comme $2\notin X$, il n'y a pas de plus grand élément.`],
        ["Borne inférieure", T`$\frac{3}{n+1}\leqslant 3$, donc tout élément de $X$ est supérieur ou égal à $-1$. Cette valeur est atteinte pour $n=0$ : $\inf X=\min X=-1$.`]
      ] },
    { type: "pieges", items: [
      ["Confondre borne supérieure et maximum", T`$\sup X$ existe dès que $X$ est non vide et majorée, mais n'appartient pas toujours à $X$. Un maximum est toujours un élément de $X$.`],
      ["Garder une inégalité stricte", T`De « $x<K$ pour tout $x\in X$ », on déduit seulement $\sup X\leqslant K$. Pense à $X=[0\,;\,1[$ et $K=1$.`],
      ["Oublier de vérifier que l'ensemble n'est pas vide", T`Avant d'écrire $\sup X$, il faut dire que $X$ est non vide et majorée. C'est la première ligne d'une bonne copie.`]
    ] }
  ],
  atoi: T`Soit $X=\left\{\frac1n-\frac1p,\ n\in\mathbb{N}^*,\ p\in\mathbb{N}^*\right\}$. Détermine $\sup X$ et $\inf X$. Sont-ils atteints ?`
},
/* ================================================================== 5.2 */
{
  id: "limite", num: "5.2", titre: "Limite d'une suite", court: "Limite", duree: 45,
  accroche: T`En terminale, tu disais que $u_n$ « se rapproche » de sa limite. Ici, cette phrase devient une définition avec laquelle on peut démontrer.`,
  avant: [["Valeur absolue et distance", "valeur-absolue"], ["Limites de suites", "limites-suites"]],
  vignette: "limite",
  blocs: [
    { type: "def", titre: "Définition", figure: "epsilon",
      texte: T`La suite $(u_n)$ <strong>converge</strong> vers le réel $\ell$ si, pour tout $\varepsilon>0$, il existe un rang $N$ à partir duquel tous les termes sont à une distance de $\ell$ inférieure ou égale à $\varepsilon$.`,
      formule: T`\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\geqslant N,\ |u_n-\ell|\leqslant\varepsilon`,
      suite: T`L'ordre compte : on te donne $\varepsilon$, tu réponds par $N$. Une suite qui ne converge pas est dite <strong>divergente</strong>.` },
    { type: "def", titre: "Limite infinie",
      texte: T`$(u_n)$ tend vers $+\infty$ si elle finit par dépasser tout nombre $A$ choisi à l'avance, et par y rester. Pour $-\infty$, on remplace $u_n\geqslant A$ par $u_n\leqslant A$.`,
      formule: T`\forall A\in\mathbb{R},\ \exists N\in\mathbb{N},\ \forall n\geqslant N,\ u_n\geqslant A`,
      suite: T`Une suite qui tend vers $+\infty$ est divergente : elle a une limite, mais cette limite n'est pas un réel.` },
    { type: "thm", titre: "Unicité de la limite", colle: T`l'unicité de la limite d'une suite`,
      enonce: T`Si une suite converge vers $\ell$ et vers $\ell'$, alors $\ell=\ell'$.`,
      note: T`C'est ce théorème qui autorise à écrire « la » limite et la notation $\lim u_n$.`,
      demo: [
        [T`On raisonne par l'absurde : supposons $\ell<\ell'$. Quelle largeur de bande choisir pour que les deux bandes ne se touchent pas ?`, T`Posons $\varepsilon=\frac{\ell'-\ell}{3}$. C'est un réel strictement positif.`, T`Par l'absurde, supposons $\ell<\ell'$ et posons $\varepsilon=\frac{\ell'-\ell}{3}>0$.`],
        [T`Que donne la définition pour chacune des deux limites ? À quel rang se placer ?`, T`Il existe $N$ tel que $|u_n-\ell|\leqslant\varepsilon$ pour $n\geqslant N$, et $N'$ tel que $|u_n-\ell'|\leqslant\varepsilon$ pour $n\geqslant N'$. Prenons $n=\max(N,N')$.`],
        [T`Comment majorer $\ell'-\ell$ avec ces deux distances ?`, T`Par l'inégalité triangulaire, $\ell'-\ell\leqslant|\ell'-u_n|+|u_n-\ell|\leqslant 2\varepsilon=\frac23(\ell'-\ell)$. Comme $\ell'-\ell>0$, on obtient $1\leqslant\frac23$ : absurde. Le cas $\ell'<\ell$ se traite de la même façon.`]
      ] },
    { type: "thm", titre: "Convergente, donc bornée", colle: T`toute suite convergente est bornée`,
      enonce: T`Toute suite convergente est bornée.`,
      note: T`La réciproque est fausse : la suite de terme général $(-1)^n$ est bornée et diverge.`,
      demo: [
        [T`Soit $\ell$ la limite. On a le droit de choisir $\varepsilon$ : quelle valeur simple suffit ?`, T`Prenons $\varepsilon=1$. Il existe $N$ tel que, pour tout $n\geqslant N$, $|u_n-\ell|\leqslant 1$.`, T`Soit $\ell$ la limite de $(u_n)$. On applique la définition avec $\varepsilon=1$ : il existe $N$ tel que, pour tout $n\geqslant N$, $|u_n-\ell|\leqslant 1$.`],
        [T`Comment en déduire une majoration de $|u_n|$ pour $n\geqslant N$ ?`, T`$|u_n|=|u_n-\ell+\ell|\leqslant|u_n-\ell|+|\ell|\leqslant 1+|\ell|$.`, T`Alors, pour $n\geqslant N$, $|u_n|=|u_n-\ell+\ell|\leqslant|u_n-\ell|+|\ell|\leqslant 1+|\ell|$.`],
        [T`Et les termes d'avant le rang $N$ ?`, T`Il n'y en a qu'un nombre fini. En posant $M=\max(|u_0|,\ldots,|u_{N-1}|,1+|\ell|)$, on a $|u_n|\leqslant M$ pour tout $n$ : la suite est bornée.`, T`Les termes d'avant le rang $N$ sont en nombre fini. En posant $M=\max(|u_0|,\ldots,|u_{N-1}|,1+|\ell|)$, on a $|u_n|\leqslant M$ pour tout $n$ : la suite est bornée.`]
      ] },
    { type: "prop", titre: "Opérations et inégalités", items: [
      T`Si $u_n\to\ell$ et $v_n\to\ell'$, alors $u_n+v_n\to\ell+\ell'$, $u_nv_n\to\ell\ell'$ et, si $\ell'\neq0$, $\frac{u_n}{v_n}\to\frac{\ell}{\ell'}$.`,
      T`Le produit d'une suite <strong>bornée</strong> par une suite de limite nulle a pour limite $0$.`,
      T`Si $u_n\to\ell$, $v_n\to\ell'$ et si $u_n\leqslant v_n$ à partir d'un certain rang, alors $\ell\leqslant\ell'$ (inégalité large).`,
      T`Si $u_n\to\ell$ avec $\ell>0$, alors $u_n>0$ à partir d'un certain rang.`,
      T`Si $|u_n-\ell|\leqslant v_n$ à partir d'un certain rang et si $v_n\to0$, alors $u_n\to\ell$.`,
      T`Si $u_n\geqslant v_n$ à partir d'un certain rang et si $v_n\to+\infty$, alors $u_n\to+\infty$.`
    ], note: T`Quatre formes indéterminées à transformer avant de conclure : $\infty-\infty$, $0\times\infty$, $\frac{\infty}{\infty}$ et $\frac00$.` },
    { type: "thm", titre: "Limite par encadrement", colle: T`le théorème de convergence par encadrement`,
      enonce: T`Si $a_n\leqslant u_n\leqslant b_n$ à partir d'un certain rang et si $(a_n)$ et $(b_n)$ convergent vers le même réel $\ell$, alors $(u_n)$ converge vers $\ell$.`,
      note: T`Ce théorème donne deux choses à la fois : la limite existe, et elle vaut $\ell$.`,
      demo: [
        [T`Soit $\varepsilon>0$. À partir de quel rang a-t-on tout ce qu'il faut ?`, T`Il existe $N_1$, $N_2$ et $N_3$ tels que l'encadrement soit vrai pour $n\geqslant N_1$, que $|a_n-\ell|\leqslant\varepsilon$ pour $n\geqslant N_2$ et que $|b_n-\ell|\leqslant\varepsilon$ pour $n\geqslant N_3$. On pose $N=\max(N_1,N_2,N_3)$.`, T`Soit $\varepsilon>0$. Il existe $N_1$, $N_2$ et $N_3$ tels que l'encadrement soit vrai pour $n\geqslant N_1$, que $|a_n-\ell|\leqslant\varepsilon$ pour $n\geqslant N_2$ et que $|b_n-\ell|\leqslant\varepsilon$ pour $n\geqslant N_3$. On pose $N=\max(N_1,N_2,N_3)$.`],
        [T`Quelle partie de chaque valeur absolue sert vraiment ?`, T`Pour $n\geqslant N$ : $-\varepsilon\leqslant a_n-\ell\leqslant u_n-\ell\leqslant b_n-\ell\leqslant\varepsilon$, donc $|u_n-\ell|\leqslant\varepsilon$.`]
      ] },
    { type: "prop", titre: "Suites complexes", items: [
      T`$(z_n)$ converge vers $z\in\mathbb{C}$ si $|z_n-z|\to0$. C'est la même définition, avec le module.`,
      T`$z_n\to z$ si et seulement si $\mathrm{Re}(z_n)\to\mathrm{Re}(z)$ et $\mathrm{Im}(z_n)\to\mathrm{Im}(z)$.`,
      T`Ce qui utilise l'ordre (encadrement, monotonie, signe) n'a pas de sens pour des complexes.`
    ] },
    { type: "methode", titre: "Démontrer une limite en revenant à la définition",
      texte: T`On calcule la distance à la limite, on cherche au brouillon quand elle passe sous $\varepsilon$, puis on rédige dans l'autre sens.`,
      exemple: T`Montrer que $u_n=\frac{2n+1}{n+3}$ tend vers $2$.`,
      etapes: [
        ["Distance", T`$|u_n-2|=\left|\frac{2n+1-2n-6}{n+3}\right|=\frac{5}{n+3}$.`],
        ["Brouillon", T`$\frac{5}{n+3}\leqslant\varepsilon$ dès que $n\geqslant\frac{5}{\varepsilon}-3$.`],
        ["Rédaction", T`Soit $\varepsilon>0$. Choisissons un entier naturel $N\geqslant\frac{5}{\varepsilon}-3$. Pour tout $n\geqslant N$, on a $n+3\geqslant\frac{5}{\varepsilon}$, donc $|u_n-2|=\frac{5}{n+3}\leqslant\varepsilon$. Ainsi $u_n\to2$.`]
      ] },
    { type: "pieges", items: [
      [T`Choisir $N$ avant $\varepsilon$`, T`« Il existe $N$ tel que pour tout $\varepsilon$… » ne décrit que les suites constantes à partir d'un certain rang.`],
      ["Croire que l'écart diminue toujours", T`Une suite peut converger en s'éloignant de temps en temps. Seul compte le fait de finir dans la bande, et d'y rester.`],
      ["Passer à la limite trop tôt", T`Avant d'écrire $\lim u_n$, il faut savoir que la limite existe. « On passe à la limite dans l'inégalité » suppose que les deux suites convergent.`]
    ] }
  ],
  atoi: T`Étudie la limite de la suite de terme général $\sqrt{n+1}-\sqrt{n}$, puis donne un rang $N$ pour $\varepsilon=0{,}01$.`
},
/* ================================================================== 5.3 */
{
  id: "monotones", num: "5.3", titre: "Limite monotone et suites adjacentes", court: "Suites adjacentes", duree: 45,
  accroche: T`Comment prouver qu'une suite converge quand on ne connaît pas sa limite ? Le sens de variation et une borne suffisent.`,
  avant: [["Sens de variation d'une suite", "suites-sens"], ["Démontrer par récurrence", "recurrence"]],
  vignette: "adjacentes",
  blocs: [
    { type: "thm", titre: "Théorème de la limite monotone", colle: T`le théorème de la limite monotone, pour une suite croissante`,
      enonce: T`Une suite croissante et majorée converge vers la borne supérieure de ses valeurs. Une suite croissante et non majorée tend vers $+\infty$.`,
      note: T`Pour une suite décroissante : minorée, elle converge vers sa borne inférieure ; non minorée, elle tend vers $-\infty$. Une suite monotone a donc toujours une limite.`,
      demo: [
        [T`Cas majoré : quel ensemble introduire pour fabriquer la limite ?`, T`$X=\{u_n,\ n\in\mathbb{N}\}$ est non vide et majoré. Il admet donc une borne supérieure $\ell$.`, T`<strong>Cas majoré.</strong> $X=\{u_n,\ n\in\mathbb{N}\}$ est non vide et majoré. Il admet donc une borne supérieure $\ell$.`],
        [T`Soit $\varepsilon>0$. Que dit la caractérisation de la borne supérieure ?`, T`Il existe un rang $N$ tel que $u_N>\ell-\varepsilon$.`, T`Soit $\varepsilon>0$. Comme $\ell-\varepsilon$ ne majore pas $X$, il existe un rang $N$ tel que $u_N>\ell-\varepsilon$.`],
        [T`Où sert la croissance de la suite ?`, T`Pour $n\geqslant N$, $\ell-\varepsilon<u_N\leqslant u_n\leqslant\ell$. Donc $|u_n-\ell|\leqslant\varepsilon$ : la suite converge vers $\ell$.`],
        [T`Cas non majoré : soit $A\in\mathbb{R}$. Que veut dire « $A$ ne majore pas la suite » ?`, T`Il existe $N$ tel que $u_N>A$. Par croissance, $u_n\geqslant u_N>A$ pour tout $n\geqslant N$ : la suite tend vers $+\infty$.`, T`<strong>Cas non majoré.</strong> Soit $A\in\mathbb{R}$. Comme $A$ ne majore pas la suite, il existe $N$ tel que $u_N>A$. Par croissance, $u_n\geqslant u_N>A$ pour tout $n\geqslant N$ : la suite tend vers $+\infty$.`]
      ] },
    { type: "def", titre: "Suites adjacentes", figure: "dichotomie",
      texte: T`Deux suites $(u_n)$ et $(v_n)$ sont <strong>adjacentes</strong> si l'une est croissante, l'autre décroissante, et si leur différence tend vers $0$.`,
      suiteEcran: true,
      suite: T`Ici, la dichotomie enferme $\sqrt2$ entre deux suites adjacentes : à chaque étape, on garde la moitié de l'intervalle qui contient $\sqrt2$.` },
    { type: "thm", titre: "Théorème des suites adjacentes", colle: T`le théorème des suites adjacentes`,
      enonce: T`Deux suites adjacentes convergent vers la même limite $\ell$. De plus, $u_n\leqslant\ell\leqslant v_n$ pour tout $n$.`,
      note: T`L'encadrement est précieux : $v_n-u_n$ donne la précision de l'approximation.`,
      demo: [
        [T`On suppose $(u_n)$ croissante et $(v_n)$ décroissante. Pourquoi $u_n\leqslant v_n$ pour tout $n$ ?`, T`La suite de terme général $w_n=v_n-u_n$ est décroissante et tend vers $0$. Une suite décroissante convergente reste au-dessus de sa limite, donc $w_n\geqslant0$.`, T`Supposons $(u_n)$ croissante et $(v_n)$ décroissante. La suite de terme général $w_n=v_n-u_n$ est décroissante et tend vers $0$. Une suite décroissante convergente reste au-dessus de sa limite, donc $w_n\geqslant0$ : $u_n\leqslant v_n$ pour tout $n$.`],
        [T`Comment majorer $(u_n)$ par un nombre qui ne dépend pas de $n$ ?`, T`$u_n\leqslant v_n\leqslant v_0$ : $(u_n)$ est croissante et majorée, elle converge vers un réel $\ell$. De même $v_n\geqslant u_n\geqslant u_0$ : $(v_n)$ converge vers un réel $\ell'$.`],
        [T`Pourquoi les deux limites sont-elles égales ?`, T`Par différence, $\ell'-\ell=\lim(v_n-u_n)=0$.`],
        [T`D'où vient l'encadrement ?`, T`Une suite croissante convergente reste sous sa limite, une suite décroissante reste au-dessus : $u_n\leqslant\ell\leqslant v_n$.`]
      ] },
    { type: "prop", titre: "Approximations décimales", items: [
      T`Soit $x\in\mathbb{R}$ et $d_n=\frac{\lfloor 10^n x\rfloor}{10^n}$. Alors $d_n\leqslant x<d_n+10^{-n}$.`,
      T`$d_n$ est la valeur approchée de $x$ à la précision $10^{-n}$ par défaut, $d_n+10^{-n}$ la valeur approchée par excès.`,
      T`Tout réel est donc la limite d'une suite de rationnels, et même de décimaux.`
    ] },
    { type: "prop", mpsi: true, titre: "Densité", items: [
      T`Tout intervalle ouvert non vide de $\mathbb{R}$ contient un rationnel et un irrationnel.`,
      T`Une partie $D$ est dense dans $\mathbb{R}$ si et seulement si tout réel est la limite d'une suite d'éléments de $D$. C'est le cas de $\mathbb{Q}$ et de $\mathbb{R}\setminus\mathbb{Q}$.`
    ] },
    { type: "methode", titre: "Montrer que deux suites sont adjacentes",
      texte: T`Trois vérifications, dans l'ordre : le sens de la première, le sens de la seconde, la limite de la différence.`,
      exemple: T`$u_n=\sum_{k=1}^{n}\frac{1}{k^2}$ et $v_n=u_n+\frac1n$, pour $n\geqslant1$.`,
      etapes: [
        [T`Sens de $(u_n)$`, T`$u_{n+1}-u_n=\frac{1}{(n+1)^2}>0$ : $(u_n)$ est croissante.`],
        [T`Sens de $(v_n)$`, T`$v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac1n=\frac{1}{(n+1)^2}-\frac{1}{n(n+1)}=\frac{-1}{n(n+1)^2}<0$ : $(v_n)$ est décroissante.`],
        ["Différence", T`$v_n-u_n=\frac1n\to0$.`],
        ["Conclusion", T`Les suites sont adjacentes : elles convergent vers un même réel $\ell$, et $0\leqslant\ell-u_n\leqslant\frac1n$. Le théorème ne dit pas combien vaut $\ell$.`]
      ] },
    { type: "pieges", items: [
      ["Confondre un majorant et la limite", T`Une suite croissante majorée par $5$ converge, mais pas forcément vers $5$. On sait seulement que $\ell\leqslant5$.`],
      [T`Majorer par une quantité qui dépend de $n$`, T`$u_n\leqslant n$ ne prouve rien. Un majorant est un réel fixé, le même pour tous les termes.`],
      ["Oublier un sens de variation", T`« La différence tend vers $0$ » ne suffit pas : prends $u_n=n$ et $v_n=n+\frac{1}{n+1}$.`]
    ] }
  ],
  atoi: T`Pour $n\geqslant1$, $u_n=\sum_{k=1}^{n}\frac{1}{n+k}$. Montre que $(u_n)$ est croissante et majorée. Que peux-tu en conclure ?`
},
/* ================================================================== 5.4 */
{
  id: "extraites", num: "5.4", titre: "Suites extraites", court: "Suites extraites", duree: 30,
  accroche: T`Garder un terme sur deux, ou seulement les termes de rang $n^2$ : en choisissant bien, on voit d'un coup pourquoi une suite diverge.`,
  avant: [["Limites de suites", "limites-suites"], ["Démontrer par récurrence", "recurrence"]],
  vignette: "extraites",
  blocs: [
    { type: "def", titre: "Définition", figure: "extraction",
      texte: T`Une <strong>suite extraite</strong> de $(u_n)$ est une suite de terme général $u_{\varphi(n)}$, où $\varphi:\mathbb{N}\to\mathbb{N}$ est <strong>strictement croissante</strong>.`,
      suite: T`On garde une infinité de termes, dans le même ordre et sans répétition. Exemples : $(u_{2n})$, $(u_{2n+1})$, $(u_{n^2})$. On montre par récurrence que $\varphi(n)\geqslant n$ pour tout $n$.` },
    { type: "thm", titre: "Limite d'une suite extraite", colle: T`si une suite a une limite, ses suites extraites ont la même`,
      enonce: T`Si $(u_n)$ a une limite $\ell$, finie ou infinie, alors toutes ses suites extraites ont la même limite $\ell$.`,
      note: T`On s'en sert surtout à l'envers : deux suites extraites de limites différentes prouvent que $(u_n)$ n'a pas de limite.`,
      demo: [
        [T`Pourquoi $\varphi(n)\geqslant n$ ?`, T`Par récurrence : $\varphi(0)\geqslant0$. Si $\varphi(n)\geqslant n$, alors $\varphi(n+1)>\varphi(n)\geqslant n$ et, comme ce sont des entiers, $\varphi(n+1)\geqslant n+1$.`, T`Montrons d'abord par récurrence que $\varphi(n)\geqslant n$. C'est vrai pour $n=0$. Si $\varphi(n)\geqslant n$, alors $\varphi(n+1)>\varphi(n)\geqslant n$ et, comme ce sont des entiers, $\varphi(n+1)\geqslant n+1$.`],
        [T`Cas $\ell\in\mathbb{R}$. Soit $\varepsilon>0$ et $N$ le rang donné par la définition pour $(u_n)$. Pourquoi ce même rang convient-il ?`, T`Pour $n\geqslant N$, $\varphi(n)\geqslant n\geqslant N$, donc $|u_{\varphi(n)}-\ell|\leqslant\varepsilon$. Ainsi $u_{\varphi(n)}\to\ell$.`, T`<strong>Cas $\ell$ réel.</strong> Soit $\varepsilon>0$ et $N$ tel que $|u_n-\ell|\leqslant\varepsilon$ pour tout $n\geqslant N$. Si $n\geqslant N$, alors $\varphi(n)\geqslant n\geqslant N$, donc $|u_{\varphi(n)}-\ell|\leqslant\varepsilon$. Ainsi $u_{\varphi(n)}\to\ell$.`],
        [T`Que change-t-on si $\ell=+\infty$ ?`, T`On remplace $\varepsilon$ par un réel $A$ : pour $n\geqslant N$, $\varphi(n)\geqslant N$, donc $u_{\varphi(n)}\geqslant A$.`, T`<strong>Cas $\ell=+\infty$.</strong> Soit $A\in\mathbb{R}$ et $N$ tel que $u_n\geqslant A$ pour tout $n\geqslant N$. Si $n\geqslant N$, alors $\varphi(n)\geqslant N$, donc $u_{\varphi(n)}\geqslant A$. Le cas $-\infty$ est identique.`]
      ] },
    { type: "thm", titre: "Rangs pairs et rangs impairs", colle: T`si $(u_{2n})$ et $(u_{2n+1})$ ont la même limite, alors $(u_n)$ aussi`,
      enonce: T`Si $(u_{2n})$ et $(u_{2n+1})$ ont la même limite $\ell$, alors $(u_n)$ a pour limite $\ell$.`,
      note: T`À elles deux, ces suites reprennent tous les termes de $(u_n)$ : c'est ce qui fait marcher le théorème.`,
      demo: [
        [T`Soit $\varepsilon>0$ ($\ell$ réel). Que donnent les deux hypothèses ?`, T`Il existe $N_1$ tel que $|u_{2p}-\ell|\leqslant\varepsilon$ pour $p\geqslant N_1$, et $N_2$ tel que $|u_{2p+1}-\ell|\leqslant\varepsilon$ pour $p\geqslant N_2$.`, T`Supposons $\ell$ réel et soit $\varepsilon>0$. Il existe $N_1$ tel que $|u_{2p}-\ell|\leqslant\varepsilon$ pour $p\geqslant N_1$, et $N_2$ tel que $|u_{2p+1}-\ell|\leqslant\varepsilon$ pour $p\geqslant N_2$.`],
        [T`Quel rang $N$ convient pour $(u_n)$ ?`, T`$N=\max(2N_1,\,2N_2+1)$.`, T`On pose $N=\max(2N_1,\,2N_2+1)$.`],
        [T`Comment conclure pour $n\geqslant N$ ?`, T`Si $n=2p$, alors $p\geqslant N_1$. Si $n=2p+1$, alors $p\geqslant N_2$. Dans les deux cas, $|u_n-\ell|\leqslant\varepsilon$.`, T`Soit $n\geqslant N$. Si $n=2p$, alors $p\geqslant N_1$. Si $n=2p+1$, alors $p\geqslant N_2$. Dans les deux cas, $|u_n-\ell|\leqslant\varepsilon$. Si $\ell$ est infini, on remplace $\varepsilon$ par un réel $A$.`]
      ] },
    { type: "thm", mpsi: true, titre: "Théorème de Bolzano-Weierstrass", colle: T`le théorème de Bolzano-Weierstrass, pour une suite réelle`,
      enonce: T`De toute suite réelle bornée, on peut extraire une suite convergente.`,
      note: T`Le résultat est encore vrai pour une suite complexe bornée. En PCSI et en PTSI, ce théorème est hors programme.`,
      demo: [
        [T`Tous les termes sont dans un segment $[a\,;\,b]$. Si on le coupe en deux, que dire d'au moins une des deux moitiés ?`, T`Elle contient $u_n$ pour une infinité d'indices $n$. On la note $[a_1\,;\,b_1]$, puis on recommence avec elle. On obtient des segments emboîtés $[a_k\,;\,b_k]$ de longueur $\frac{b-a}{2^k}$, qui contiennent chacun une infinité de termes.`, T`Soit $[a\,;\,b]$ un segment qui contient tous les termes. On le coupe en deux : au moins une des deux moitiés contient $u_n$ pour une infinité d'indices $n$. On la note $[a_1\,;\,b_1]$, puis on recommence avec elle. On obtient des segments emboîtés $[a_k\,;\,b_k]$ de longueur $\frac{b-a}{2^k}$, qui contiennent chacun une infinité de termes.`],
        [T`Que dire des suites $(a_k)$ et $(b_k)$ ?`, T`$(a_k)$ est croissante, $(b_k)$ est décroissante et $b_k-a_k\to0$ : elles sont adjacentes, de limite commune $\ell$.`],
        [T`Comment choisir les indices de la suite extraite ?`, T`On pose $\varphi(0)=0$. Comme $[a_{k+1}\,;\,b_{k+1}]$ contient une infinité de termes, on peut choisir $\varphi(k+1)>\varphi(k)$ tel que $u_{\varphi(k+1)}\in[a_{k+1}\,;\,b_{k+1}]$.`],
        [T`Et pour conclure ?`, T`$a_k\leqslant u_{\varphi(k)}\leqslant b_k$ : par encadrement, $u_{\varphi(k)}\to\ell$.`]
      ] },
    { type: "methode", titre: "Montrer qu'une suite n'a pas de limite",
      texte: T`On cherche deux suites extraites dont les limites sont différentes. Les rangs pairs et impairs suffisent souvent.`,
      exemple: T`Étudier la suite de terme général $u_n=(-1)^n\frac{n}{n+1}$.`,
      etapes: [
        ["Rangs pairs", T`$u_{2n}=\frac{2n}{2n+1}\to1$.`],
        ["Rangs impairs", T`$u_{2n+1}=-\frac{2n+1}{2n+2}\to-1$.`],
        ["Conclusion", T`Si $(u_n)$ avait une limite, ces deux suites extraites auraient la même. Or $1\neq-1$ : $(u_n)$ n'a pas de limite, elle diverge.`]
      ] },
    { type: "pieges", items: [
      ["Croire qu'une suite extraite suffit", T`Si $(u_{2n})$ converge, on ne sait rien de $(u_n)$. Il faut aussi $(u_{2n+1})$, avec la même limite.`],
      ["Se tromper d'indice", T`Si $v_n=u_{2n}$, alors $v_{n+1}=u_{2(n+1)}=u_{2n+2}$, et non $u_{2n+1}$.`],
      ["Oublier la croissance stricte", T`$\varphi(n)=3$ pour tout $n$ ne donne pas une suite extraite : on ne peut pas répéter un terme.`]
    ] }
  ],
  atoi: T`La suite de terme général $\cos\left(\frac{2n\pi}{3}\right)$ a-t-elle une limite ? Choisis deux suites extraites pour le prouver.`
},
/* ================================================================== 5.5 */
{
  id: "recurrences-lineaires", num: "5.5", titre: "Récurrences linéaires", court: "Récurrences linéaires", duree: 45,
  accroche: T`Certaines suites définies par récurrence se laissent calculer entièrement : une formule donne directement le terme de rang $n$.`,
  avant: [["Suites géométriques", "suites-geo"], [T`Équations du second degré dans $\mathbb{C}$`, "complexes-equations"]],
  vignette: "lineaire",
  blocs: [
    { type: "prop", titre: "Les deux modèles de base", items: [
      T`Arithmétique, $u_{n+1}=u_n+r$ : $u_n=u_0+nr$.`,
      T`Géométrique, $u_{n+1}=qu_n$ : $u_n=u_0q^n$. Si $q\neq1$, $\sum_{k=0}^{n}q^k=\frac{1-q^{n+1}}{1-q}$.`,
      T`Pour $q$ réel : $q^n\to0$ si $|q|<1$ ; $q^n\to+\infty$ si $q>1$ ; $(q^n)$ n'a pas de limite si $q\leqslant-1$.`
    ] },
    { type: "thm", titre: "Suites arithmético-géométriques", colle: T`le terme général d'une suite arithmético-géométrique`,
      enonce: T`Soit $u_{n+1}=au_n+b$ avec $a\neq1$, et $c$ la solution de $c=ac+b$. Alors $u_n=a^n(u_0-c)+c$ pour tout $n$.`,
      note: T`Le nombre $c=\frac{b}{1-a}$ est la seule suite constante qui vérifie la relation. Le résultat reste vrai pour $a$ et $b$ complexes.`,
      demo: [
        [T`Pourquoi $c$ existe-t-il, et pourquoi est-il unique ?`, T`$c=ac+b$ équivaut à $(1-a)c=b$. Comme $a\neq1$, $c=\frac{b}{1-a}$.`],
        [T`Quelle suite auxiliaire est géométrique ?`, T`On soustrait $c=ac+b$ à $u_{n+1}=au_n+b$ : $u_{n+1}-c=a(u_n-c)$. La suite $(u_n-c)$ est géométrique de raison $a$.`],
        [T`Comment revenir à $u_n$ ?`, T`$u_n-c=a^n(u_0-c)$, donc $u_n=a^n(u_0-c)+c$.`]
      ] },
    { type: "thm", titre: "Récurrences linéaires d'ordre 2", colle: T`la forme générale des suites telles que $u_{n+2}=au_{n+1}+bu_n$ (démonstration dans le cas de deux racines distinctes)`,
      enonce: T`Soit $u_{n+2}=au_{n+1}+bu_n$ avec $a$ et $b$ réels, $b\neq0$. On résout l'équation caractéristique $r^2=ar+b$.`,
      liste: [
        T`Deux racines réelles $r_1\neq r_2$ : $u_n=\lambda r_1^n+\mu r_2^n$.`,
        T`Une racine double $r_0$ : $u_n=(\lambda+\mu n)r_0^n$.`,
        T`Deux racines complexes conjuguées $\rho e^{\pm i\theta}$ : $u_n=\rho^n\left(\lambda\cos(n\theta)+\mu\sin(n\theta)\right)$.`
      ],
      note: T`Les réels $\lambda$ et $\mu$ se calculent avec $u_0$ et $u_1$. Pour des suites complexes, on utilise les deux premières formes.`,
      titreDemo: "Démonstration du premier cas",
      demo: [
        [T`Pourquoi $v_n=\lambda r_1^n+\mu r_2^n$ vérifie-t-elle la relation ?`, T`$av_{n+1}+bv_n=\lambda r_1^n(ar_1+b)+\mu r_2^n(ar_2+b)=\lambda r_1^{n+2}+\mu r_2^{n+2}=v_{n+2}$.`, T`Soit $v_n=\lambda r_1^n+\mu r_2^n$. Alors $av_{n+1}+bv_n=\lambda r_1^n(ar_1+b)+\mu r_2^n(ar_2+b)=\lambda r_1^{n+2}+\mu r_2^{n+2}=v_{n+2}$.`],
        [T`Peut-on choisir $\lambda$ et $\mu$ pour que $v_0=u_0$ et $v_1=u_1$ ?`, T`On résout $\lambda+\mu=u_0$ et $\lambda r_1+\mu r_2=u_1$. Comme $r_1\neq r_2$, ce système a une solution unique : $\mu=\frac{u_1-r_1u_0}{r_2-r_1}$ et $\lambda=u_0-\mu$.`, T`On cherche $\lambda$ et $\mu$ tels que $v_0=u_0$ et $v_1=u_1$, soit $\lambda+\mu=u_0$ et $\lambda r_1+\mu r_2=u_1$. Comme $r_1\neq r_2$, ce système a une solution unique : $\mu=\frac{u_1-r_1u_0}{r_2-r_1}$ et $\lambda=u_0-\mu$.`],
        [T`Pourquoi les suites sont-elles alors égales ?`, T`Par récurrence double : elles ont les mêmes deux premiers termes, et la relation détermine chaque terme à partir des deux précédents.`, T`Pour ce choix, $u_n=v_n$ pour tout $n$, par récurrence double : les deux suites ont les mêmes deux premiers termes, et la relation détermine chaque terme à partir des deux précédents.`]
      ] },
    { type: "def", ecran: true, titre: "Voir les trois cas", figure: "ordre2",
      texte: T`L'allure de la suite se lit sur les racines de l'équation caractéristique : leur module décide si elle s'amortit ou si elle grandit.`,
      suite: T`Choisis un cas et observe le comportement des premiers termes.` },
    { type: "methode", titre: "Calculer le terme général à l'ordre 2",
      texte: T`Équation caractéristique, forme générale, puis système avec les deux premiers termes. On finit par une vérification sur $u_2$.`,
      exemple: T`$u_0=1$, $u_1=4$ et $u_{n+2}=5u_{n+1}-6u_n$.`,
      etapes: [
        ["Équation", T`$r^2=5r-6$, soit $r^2-5r+6=0$ : les racines sont $2$ et $3$.`],
        ["Forme", T`$u_n=\lambda\times2^n+\mu\times3^n$.`],
        ["Système", T`$\lambda+\mu=1$ et $2\lambda+3\mu=4$, donc $\mu=2$ et $\lambda=-1$. Ainsi $u_n=2\times3^n-2^n$.`],
        ["Vérification", T`La relation donne $u_2=5\times4-6=14$. La formule donne $2\times9-4=14$.`]
      ] },
    { type: "pieges", items: [
      [T`Appliquer la formule quand $a=1$`, T`$u_{n+1}=u_n+b$ est une suite arithmétique : il n'y a pas de solution constante si $b\neq0$.`],
      ["Se tromper de signe dans l'équation", T`De $u_{n+2}=5u_{n+1}-6u_n$, on tire $r^2=5r-6$, donc $r^2-5r+6=0$.`],
      [T`Oublier le facteur $n$`, T`Avec une racine double, $\lambda r_0^n+\mu r_0^n$ ne contient en fait qu'une constante. Il faut $(\lambda+\mu n)r_0^n$.`]
    ] }
  ],
  atoi: T`$u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+u_n$. Trouve une formule pour $u_n$, puis calcule $u_{10}$ des deux façons.`
},
/* ================================================================== 5.6 */
{
  id: "recurrentes", num: "5.6", titre: "Suites récurrentes $u_{n+1}=f(u_n)$", titreSimple: "Suites récurrentes u(n+1) = f(u(n))", court: "Suites récurrentes", duree: 45,
  accroche: T`Quand aucune formule n'existe, on étudie la fonction $f$ : elle dit où va la suite, dans quel sens, et à quelle vitesse.`,
  avant: [["Démontrer par récurrence", "recurrence"], ["Continuité, valeurs intermédiaires", "continuite-tvi"]],
  vignette: "recurrentes",
  blocs: [
    { type: "def", titre: "Intervalle stable", figure: "escalier",
      texte: T`Un intervalle $I$ est <strong>stable</strong> par $f$ si $f(x)\in I$ pour tout $x\in I$. Si de plus $u_0\in I$, la suite définie par $u_{n+1}=f(u_n)$ existe et tous ses termes restent dans $I$.`,
      formule: T`f(I)\subset I\ \text{ et }\ u_0\in I\ \Longrightarrow\ \forall n\in\mathbb{N},\ u_n\in I`,
      suite: T`C'est toujours la première étape : sans elle, on ne sait même pas si la suite est bien définie. La preuve est une récurrence.` },
    { type: "thm", titre: "Les limites possibles", colle: T`la limite d'une suite $u_{n+1}=f(u_n)$ est un point fixe de $f$, si $f$ est continue en cette limite`,
      enonce: T`Si $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $f(\ell)=\ell$.`,
      note: T`On dit que $\ell$ est un point fixe de $f$. Ce théorème donne les candidats ; il ne dit pas que la suite converge.`,
      demo: [
        [T`Quelle est la limite de $(u_{n+1})$ ?`, T`C'est une suite extraite de $(u_n)$ : elle tend vers $\ell$.`, T`$(u_{n+1})$ est une suite extraite de $(u_n)$ : elle tend vers $\ell$.`],
        [T`Quelle est la limite de $(f(u_n))$ ?`, T`$u_n\to\ell$ et $f$ est continue en $\ell$, donc $f(u_n)\to f(\ell)$.`],
        [T`Comment conclure ?`, T`$u_{n+1}=f(u_n)$ pour tout $n$ : c'est la même suite. Par unicité de la limite, $f(\ell)=\ell$.`]
      ] },
    { type: "thm", titre: "Sens de variation", colle: T`si $f$ est croissante sur un intervalle stable, la suite $u_{n+1}=f(u_n)$ est monotone`,
      enonce: T`Soit $I$ un intervalle stable par $f$ et $u_0\in I$. Si $f$ est croissante sur $I$, alors $(u_n)$ est monotone : croissante si $u_1\geqslant u_0$, décroissante si $u_1\leqslant u_0$.`,
      note: T`Si $f$ est décroissante sur $I$, alors $f\circ f$ est croissante : $(u_{2n})$ et $(u_{2n+1})$ sont monotones, de sens contraires.`,
      demo: [
        [T`On suppose $u_1\geqslant u_0$. Quelle propriété démontrer par récurrence ?`, T`$u_{n+1}\geqslant u_n$ pour tout $n$. Elle est vraie au rang $0$ par hypothèse.`, T`Supposons $u_1\geqslant u_0$ et montrons par récurrence que $u_{n+1}\geqslant u_n$ pour tout $n$. C'est vrai au rang $0$ par hypothèse.`],
        [T`Hérédité : comment passer de $u_{n+1}\geqslant u_n$ au rang suivant ?`, T`$u_n$ et $u_{n+1}$ sont dans $I$ et $f$ y est croissante, donc $f(u_{n+1})\geqslant f(u_n)$, c'est-à-dire $u_{n+2}\geqslant u_{n+1}$. L'autre cas est identique.`, T`Si $u_{n+1}\geqslant u_n$, alors, comme $u_n$ et $u_{n+1}$ sont dans $I$ et que $f$ y est croissante, $f(u_{n+1})\geqslant f(u_n)$, c'est-à-dire $u_{n+2}\geqslant u_{n+1}$. Le cas $u_1\leqslant u_0$ est identique.`]
      ] },
    { type: "prop", titre: T`Le signe de $f(x)-x$`, items: [
      T`$u_{n+1}-u_n=f(u_n)-u_n$. Si $f(x)-x$ garde un signe constant sur un intervalle stable, on connaît le sens de variation, même si $f$ n'est pas monotone.`,
      T`Sur le dessin : la suite monte là où la courbe de $f$ est au-dessus de la droite d'équation $y=x$, elle descend là où la courbe est en dessous.`
    ] },
    { type: "thm", titre: "Vitesse de convergence", colle: T`si $|f(x)-\ell|\leqslant k|x-\ell|$ sur un intervalle stable, avec $k<1$, alors $u_n\to\ell$`,
      enonce: T`Soit $I$ stable par $f$, $\ell\in I$ et $k\in[0\,;\,1[$ tels que $|f(x)-\ell|\leqslant k|x-\ell|$ pour tout $x\in I$. Alors $|u_n-\ell|\leqslant k^n|u_0-\ell|$, et $(u_n)$ converge vers $\ell$.`,
      note: T`On obtient l'hypothèse par un calcul direct ou, plus tard, avec l'inégalité des accroissements finis. Plus $k$ est petit, plus la suite va vite.`,
      demo: [
        [T`Comment passer de $|u_n-\ell|$ à $|u_{n+1}-\ell|$ ?`, T`Comme $u_n\in I$, $|u_{n+1}-\ell|=|f(u_n)-\ell|\leqslant k|u_n-\ell|$.`],
        [T`Quelle récurrence en tirer, et pourquoi conclut-elle ?`, T`Par récurrence, $|u_n-\ell|\leqslant k^n|u_0-\ell|$. Comme $0\leqslant k<1$, $k^n\to0$, donc $u_n\to\ell$.`]
      ] },
    { type: "methode", titre: T`Étudier $u_{n+1}=f(u_n)$ en quatre temps`,
      texte: T`Intervalle stable, sens de variation, convergence, limite. Un dessin au brouillon dit d'avance ce qu'il faut prouver.`,
      exemple: T`$u_0=0$ et $u_{n+1}=\sqrt{2+u_n}$.`,
      etapes: [
        ["Intervalle stable", T`$f:x\mapsto\sqrt{2+x}$ est croissante, $f(0)=\sqrt2\geqslant0$ et $f(2)=2$ : $[0\,;\,2]$ est stable et contient $u_0$. Donc $0\leqslant u_n\leqslant2$ pour tout $n$.`],
        ["Sens de variation", T`$f$ est croissante et $u_1=\sqrt2\geqslant u_0$ : $(u_n)$ est croissante.`],
        ["Convergence", T`$(u_n)$ est croissante et majorée par $2$ : elle converge vers un réel $\ell\in[0\,;\,2]$.`],
        ["Limite", T`$f$ est continue, donc $\ell=\sqrt{2+\ell}$, d'où $\ell^2-\ell-2=0$, c'est-à-dire $(\ell-2)(\ell+1)=0$. Comme $\ell\geqslant0$, $\ell=2$.`]
      ] },
    { type: "pieges", items: [
      [T`Résoudre $f(\ell)=\ell$ et s'arrêter là`, T`$u_0=1$ et $u_{n+1}=2u_n$ : le seul point fixe est $0$, et pourtant la suite tend vers $+\infty$. Il faut d'abord prouver la convergence.`],
      [T`Croire que « $f$ croissante » donne « $(u_n)$ croissante »`, T`$f$ croissante donne une suite monotone. C'est la position de $u_1$ par rapport à $u_0$ qui donne le sens.`],
      [T`Étudier $f$ sur le mauvais intervalle`, T`Les variations et le signe ne servent que sur un intervalle stable qui contient les termes de la suite.`]
    ] }
  ],
  atoi: T`$u_0=1$ et $u_{n+1}=\frac{u_n}{1+u_n}$. Trace l'escalier, conjecture, puis démontre. Existe-t-il une formule pour $u_n$ ?`
}
];
