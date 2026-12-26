"use strict";
/* Problème original du chapitre 21 : un réseau d'amis où tout le monde est à deux poignées de main. Le résultat (degrés 2, 3, 7 ou 57) est celui
   de Hoffman et Singleton (1960) ; énoncé et découpage écrits pour Envol. Fiches utiles : 21.2 et 21.6. Accessible en MP, MPI, PC et PSI. */
const PROBLEMES_POLYNOMES_ENDO = [{
  id: "reseau-parfait", titre: "Le réseau parfait", minutes: 110, fiches: ["polynomes-annulateurs", "critere-annulateur"],
  intro: T`Dans un club, l'amitié est réciproque, et personne n'est ami avec soi-même. Chaque membre a exactement $d$ amis, avec $d\geqslant2$. Deux règles s'ajoutent : deux amis n'ont <strong>aucun</strong> ami commun, et deux membres différents qui ne sont pas amis ont <strong>exactement un</strong> ami commun. Ainsi, tout le monde est à une ou deux poignées de main de tout le monde, sans aucun lien inutile. Pour quelles valeurs de $d$ un tel club peut-il exister ? La réponse est surprenante, et elle vient des valeurs propres.`,
  parties: [
    { titre: "A. Du club à la matrice", questions: [
      { pts: 2, enonce: T`On note $n$ le nombre de membres. En comptant à partir d'un membre fixé, ses amis, puis les amis de ses amis, montrer que $n=d^2+1$.`,
        indices: [T`Chaque ami du membre choisi a $d-1$ autres amis. Peut-on compter deux fois la même personne ?`],
        corrige: [T`Soit $a$ un membre. Il a $d$ amis. Chacun d'eux a $d-1$ amis autres que $a$. Aucun de ceux-ci n'est ami avec $a$, car deux amis n'ont pas d'ami commun.`, T`On n'a compté personne deux fois : un membre ami avec deux amis de $a$ aurait deux amis communs avec $a$. Et on n'oublie personne : tout membre qui n'est pas ami avec $a$ a un ami commun avec $a$. Donc $n=1+d+d(d-1)=d^2+1$.`] },
      { pts: 1, enonce: T`Décrire un club avec $d=2$. Combien a-t-il de membres ?`,
        attendu: NB(5, [er("4", T`Dans un carré, deux sommets opposés ont deux amis communs.`), er("3", T`Dans un triangle, deux amis ont un ami commun.`)], { prefixe: "n=" }),
        indices: [T`Chaque membre a deux amis : pense à des personnes assises autour d'une table ronde.`],
        correction: T`$n=2^2+1=5$. Cinq personnes autour d'une table, chacune amie avec ses deux voisins : c'est un pentagone. Deux voisins n'ont pas d'ami commun, et deux personnes non voisines en ont exactement un.` },
      { pts: 1, enonce: T`Dix membres portent chacun une étiquette : une paire de nombres pris dans $\{1,2,3,4,5\}$, toutes différentes. Deux membres sont amis si leurs étiquettes n'ont aucun nombre commun. Vérifier que ce club convient. Que vaut $d$ ?`,
        indices: [T`Deux étiquettes disjointes utilisent quatre nombres. Combien de paires sont disjointes des deux ?`],
        corrige: [T`Il y a $\binom52=10$ paires. Les amis de $\{a,b\}$ sont les paires prises dans les trois autres nombres : $d=3$, et $3^2+1=10$.`, T`Si deux paires sont disjointes, un ami commun serait une paire prise dans le seul nombre restant : il n'y en a pas. Si deux paires distinctes ont un nombre commun, elles utilisent trois nombres : un ami commun est la paire formée des deux autres, et elle est unique.`] },
      { pts: 2, enonce: T`On numérote les membres de $1$ à $n$. $A\in\mathcal{M}_n(\mathbb{R})$ est la matrice dont le coefficient $a_{i,j}$ vaut $1$ si $i$ et $j$ sont amis, et $0$ sinon. $J$ est la matrice dont tous les coefficients valent $1$. Montrer que $A^2+A-(d-1)I_n=J$.`,
        indices: [T`Que compte le coefficient $(i,j)$ de $A^2$ ? Distingue trois cas.`],
        corrige: [T`Le coefficient $(i,j)$ de $A^2$ est $\sum_{k=1}^{n}a_{i,k}a_{k,j}$ : c'est le nombre de membres $k$ amis à la fois avec $i$ et avec $j$.`, T`Si $i=j$, il vaut $d$, et $a_{i,i}=0$ : le coefficient de $A^2+A-(d-1)I_n$ est $d-(d-1)=1$. Si $i$ et $j$ sont amis, il vaut $0$, et $a_{i,j}=1$ : on trouve $1$. Si $i\neq j$ ne sont pas amis, il vaut $1$, et $a_{i,j}=0$ : on trouve $1$. Tous les coefficients valent $1$.`] }
    ] },
    { titre: "B. Un polynôme annulateur", questions: [
      { pts: 1, enonce: T`Montrer que $AJ=dJ$. En déduire que $P=(X-d)\big(X^2+X-(d-1)\big)$ annule $A$.`,
        indices: [T`Quelle est la somme des coefficients de chaque ligne de $A$ ?`],
        corrige: [T`Chaque ligne de $A$ contient $d$ fois le nombre $1$ : tous les coefficients de $AJ$ valent $d$, donc $AJ=dJ$. Or $P(A)$ est le produit de $A-dI_n$ et de $A^2+A-(d-1)I_n=J$. Donc $P(A)=(A-dI_n)J=AJ-dJ=0$.`] },
      { pts: 2, enonce: T`Montrer que $A$ est diagonalisable sur $\mathbb{R}$.`,
        indices: [T`Quel est le discriminant de $X^2+X-(d-1)$ ? $d$ est-il une de ses racines ?`],
        corrige: [T`Le discriminant de $X^2+X-(d-1)$ est $1+4(d-1)=4d-3>0$ : il y a deux racines réelles distinctes, $r=\frac{-1+\sqrt{4d-3}}{2}$ et $s=\frac{-1-\sqrt{4d-3}}{2}$.`, T`$d$ n'est pas l'une d'elles, car $d^2+d-(d-1)=d^2+1\neq0$. $P$ est donc scindé sur $\mathbb{R}$, à racines simples, et il annule $A$ : $A$ est diagonalisable.`] },
      { pts: 2, enonce: T`On note $U$ la colonne dont tous les coefficients valent $1$. Montrer que $\mathrm{Ker}(A-dI_n)=\mathrm{Vect}(U)$.`,
        indices: [T`Si $AX=dX$, calcule $JX$ de deux façons.`],
        corrige: [T`Chaque ligne de $A$ a pour somme $d$, donc $AU=dU$ : $U$ est dans ce noyau.`, T`Réciproquement, si $AX=dX$, $JX=\big(A^2+A-(d-1)I_n\big)X=(d^2+1)X$. Or $JX=\sigma U$, où $\sigma$ est la somme des coefficients de $X$. Donc $X=\frac{\sigma}{d^2+1}U$.`] },
      { pts: 1, enonce: T`Pour $d=3$, donner les valeurs propres de $A$ autres que $d$. (On admet que $r$ et $s$ sont bien des valeurs propres.)`,
        attendu: ENS([-2, 1], "S=", [er("-1;2", T`Vérifie le signe : $X^2+X-2$.`)]),
        indices: [T`Remplace $d$ par $3$ dans $X^2+X-(d-1)$.`],
        correction: T`$X^2+X-2=(X-1)(X+2)$ : les deux autres valeurs propres sont $1$ et $-2$.` }
    ] },
    { titre: "C. Des dimensions entières", questions: [
      { pts: 1, enonce: T`On note $p=\dim\mathrm{Ker}(A-rI_n)$ et $q=\dim\mathrm{Ker}(A-sI_n)$, avec $r>s$ les deux racines de $X^2+X-(d-1)$. Montrer que $p+q=d^2$ et $pr+qs=-d$.`,
        indices: [T`Quelle est la trace de $A$ ?`],
        corrige: [T`$A$ est diagonalisable : la somme des dimensions des sous-espaces propres est $n=d^2+1$, et $d$ donne une droite. Donc $p+q=d^2$. La diagonale de $A$ est nulle, et la trace est la somme des valeurs propres comptées avec leurs multiplicités : $d+pr+qs=0$.`] },
      { pts: 1, enonce: T`Calculer $p$ et $q$ pour $d=3$. Donner $(p,q)$.`,
        attendu: COU(5, 4, [[[4, 5], T`$r$ est la plus grande des deux racines : ici, $r=1$ et $s=-2$.`]]),
        indices: [T`$r=1$ et $s=-2$. Résous le système.`],
        correction: T`$p+q=9$ et $p-2q=-3$. En soustrayant, $3q=12$ : $q=4$ et $p=5$.` },
      { pts: 2, enonce: T`On suppose que $4d-3$ n'est pas le carré d'un entier. On rappelle que $\sqrt{4d-3}$ est alors irrationnel. Montrer que $p=q$, puis que $d=2$.`,
        indices: [T`Remplace $r$ et $s$ par leurs expressions dans $pr+qs=-d$, et regroupe les termes en $\sqrt{4d-3}$.`],
        corrige: [T`$pr+qs=-d$ s'écrit $-\frac{p+q}{2}+\frac{p-q}{2}\sqrt{4d-3}=-d$. Avec $p+q=d^2$, on obtient $(p-q)\sqrt{4d-3}=d^2-2d$.`, T`Si $p\neq q$, $\sqrt{4d-3}$ serait un quotient d'entiers : c'est exclu. Donc $p=q$, et $d^2-2d=0$. Comme $d\geqslant2$, $d=2$ : c'est le pentagone.`] },
      { pts: 3, enonce: T`On suppose maintenant que $4d-3=k^2$, avec $k\in\mathbb{N}^*$. Montrer que $k$ divise $15$. En déduire les valeurs possibles de $d$.`,
        indices: [T`L'égalité $(p-q)k=d^2-2d$ est toujours vraie. Remplace $d$ par $\frac{k^2+3}{4}$.`, T`$16d(d-2)=(k^2+3)(k^2-5)$.`],
        corrige: [T`Comme à la question précédente, $(p-q)k=d(d-2)$. Avec $d=\frac{k^2+3}{4}$ et $d-2=\frac{k^2-5}{4}$ : $16(p-q)k=(k^2+3)(k^2-5)=k^4-2k^2-15$.`, T`$k$ divise $16(p-q)k$, $k^4$ et $2k^2$, donc $k$ divise $15$ : $k\in\{1\,;\,3\,;\,5\,;\,15\}$.`, T`$k=1$ donne $d=1$, qui est exclu. $k=3$ donne $d=3$, $k=5$ donne $d=7$, et $k=15$ donne $d=\frac{228}{4}=57$.`] },
      { pts: 1, enonce: T`Un tel club ne peut donc exister que pour $d\in\{2\,;\,3\,;\,7\,;\,57\}$. Combien aurait-il de membres pour $d=57$ ?`,
        attendu: NB(3250, [er("3249", T`N'oublie pas le membre de départ : $n=d^2+1$.`)], { prefixe: "n=" }),
        indices: [T`$n=d^2+1$.`],
        correction: T`$57^2+1=3250$. Pour $d=2$ et $d=3$, tu as construit le club. Pour $d=7$, il existe un club de $50$ membres, trouvé en 1960 par Alan Hoffman et Robert Singleton, qui ont aussi démontré le résultat de ce problème. Pour $d=57$, personne n'a encore réussi, à notre connaissance, à construire le club de $3\,250$ membres, ni à convaincre les spécialistes qu'il n'existe pas.` }
    ] }
  ]
}];
