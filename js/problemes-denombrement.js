"use strict";
/* Problème original du chapitre 15 : les jeux où deux cartes ont toujours un seul dessin en commun (plans projectifs finis, sans le mot).
   Fiches utiles : 15.1, 15.4, 15.5 et 15.6. Accessible à toutes les filières. */
const PROBLEMES_DENOMBREMENT = [{
  id: "dessin-commun", titre: "Toujours un dessin en commun", minutes: 110, fiches: ["cardinaux", "tiroirs", "combinaisons", "deux-facons"],
  intro: T`Dans un jeu de société célèbre, chaque carte porte $8$ dessins. Prends deux cartes au hasard : elles ont toujours un dessin en commun, et un seul. Il faut le nommer le premier. Comment fabrique-t-on un tel jeu ? Combien de cartes peut-il avoir ? Tout se démontre en comptant. Dans ce problème, un jeu est formé de $N$ cartes, avec $N\geqslant2$. Chaque carte porte $k$ dessins différents, avec $k\geqslant2$. Deux cartes quelconques ont <strong>exactement un</strong> dessin en commun, et <strong>aucun dessin ne figure sur toutes les cartes</strong>.`,
  parties: [
    { titre: "A. Un petit jeu", questions: [
      { pts: 1, enonce: T`Voici un jeu de $7$ cartes à $3$ dessins, notés de $1$ à $7$ : $123$, $145$, $167$, $246$, $257$, $347$, $356$. Combien de paires de cartes faudrait-il examiner pour contrôler que ce jeu est correct ?`,
        attendu: ND(21, [[42, "Une paire de cartes n'a pas d'ordre."], [49, "On compare deux cartes différentes, sans ordre."], [6, "C'est le nombre de paires qui contiennent une carte donnée."]]),
        indices: [T`Une paire est une partie à deux éléments de l'ensemble des cartes.`],
        correction: T`$\binom72=21$ paires. Dans chacune, on trouve un dessin commun et un seul.` },
      { pts: 2, enonce: T`On revient à un jeu quelconque. Pour chaque dessin $d$, on note $r_d$ le nombre de cartes qui le portent. En comptant de deux façons les couples (paire de cartes, dessin commun), montrer que $\sum_d\binom{r_d}{2}=\binom N2$. Le vérifier sur le jeu de la question 1.`,
        indices: [T`Combien de paires de cartes ont le dessin $d$ en commun ?`],
        corrige: [T`Chaque paire de cartes a exactement un dessin commun : il y a donc autant de couples que de paires, soit $\binom N2$.`, T`En classant selon le dessin, les paires qui ont $d$ en commun sont les paires de cartes prises parmi les $r_d$ cartes qui portent $d$ : $\binom{r_d}{2}$. On additionne.`, T`Dans le petit jeu, chacun des $7$ dessins est sur $3$ cartes : $7\binom32=21=\binom72$.`] }
    ] },
    { titre: "B. Pas plus de cartes", questions: [
      { pts: 3, enonce: T`Soit $d$ un dessin. Montrer que $r_d\leqslant k$. On choisira une carte $C$ qui ne porte pas $d$, et on associera à chaque carte qui porte $d$ le dessin qu'elle a en commun avec $C$.`,
        indices: [T`Pourquoi existe-t-il une carte $C$ sans le dessin $d$ ?`, T`Cette association est-elle injective ? Que se passerait-il si deux cartes donnaient le même dessin ?`],
        corrige: [T`$d$ ne figure pas sur toutes les cartes : il existe une carte $C$ qui ne le porte pas.`, T`À chaque carte $D$ qui porte $d$, on associe le dessin $f(D)$ commun à $D$ et à $C$. Il est différent de $d$, car $C$ ne porte pas $d$.`, T`Si deux cartes différentes $D$ et $D'$ donnaient le même dessin $e$, elles auraient en commun $d$ et $e$, soit deux dessins : c'est interdit. $f$ est donc injective, de l'ensemble des $r_d$ cartes qui portent $d$ dans l'ensemble des $k$ dessins de $C$. Donc $r_d\leqslant k$.`] },
      { pts: 2, enonce: T`En partant d'une carte $C$ et en classant les autres cartes selon le dessin qu'elles ont en commun avec elle, montrer que $N\leqslant k(k-1)+1$.`,
        indices: [T`Pour un dessin de $C$ donné, combien d'autres cartes le portent au plus ?`],
        corrige: [T`Chacune des $N-1$ autres cartes a un dessin en commun avec $C$, et un seul. On les répartit ainsi en $k$ paquets, un par dessin de $C$.`, T`Un dessin de $C$ est sur au plus $k$ cartes, dont $C$ : son paquet contient au plus $k-1$ cartes. Donc $N-1\leqslant k(k-1)$.`] },
      { pts: 1, enonce: T`Combien de cartes un jeu à $8$ dessins par carte peut-il avoir au plus ?`,
        attendu: ND(57, [[56, "Il faut aussi compter la carte de départ."], [64, T`Applique la formule $k(k-1)+1$.`], [65, T`Applique la formule $k(k-1)+1$.`]], { prefixe: "N=" }),
        indices: [T`Que vaut $k$ ?`],
        correction: T`$8\times7+1=57$ cartes.` },
      { pts: 2, enonce: T`On suppose que $N=k(k-1)+1$ : le jeu est complet. Montrer que chaque dessin est sur exactement $k$ cartes, puis que le nombre total de dessins est égal au nombre de cartes.`,
        indices: [T`Dans la question 4, que se passe-t-il si l'un des paquets contient moins de $k-1$ cartes ?`, T`Compte de deux façons les couples (carte, dessin de cette carte).`],
        corrige: [T`Soit $d$ un dessin et $C$ une carte qui le porte. Les $k$ paquets de la question 4 contiennent au plus $k-1$ cartes chacun, et $k(k-1)$ en tout : chacun en contient exactement $k-1$. Avec $C$, le dessin $d$ est donc sur $k$ cartes.`, T`Soit $M$ le nombre de dessins. On compte les couples (carte, dessin de cette carte) : $N\times k$ en partant des cartes, $M\times k$ en partant des dessins. Donc $M=N$.`] }
    ] },
    { titre: "C. Fabriquer un jeu complet", questions: [
      { pts: 2, enonce: T`Soit $p$ un nombre premier et $R=\{0,1,\ldots,p-1\}$. Les dessins sont de deux sortes : les $p^2$ couples $(x,y)$ de $R^2$, et $p+1$ dessins spéciaux $s_0,s_1,\ldots,s_{p-1}$ et $s_\infty$. Voici les cartes. Pour $m$ et $b$ dans $R$, la carte $D_{m,b}$ porte $s_m$ et les couples $(x,y)$, où $y$ est le reste de $mx+b$ dans la division par $p$. Pour $c\in R$, la carte $V_c$ porte $s_\infty$ et les couples $(c,y)$, avec $y\in R$. Enfin, une dernière carte porte tous les dessins spéciaux. Montrer que chaque carte porte $p+1$ dessins, et que le jeu a $p^2+p+1$ cartes. Est-ce le nombre maximal trouvé dans la partie B ?`,
        indices: [T`Sur la carte $D_{m,b}$, combien de choix pour $x$ ? Et pour $y$ ensuite ?`],
        corrige: [T`Sur $D_{m,b}$, à chaque $x\in R$ correspond un seul $y$ : $p$ couples, et le dessin $s_m$. Sur $V_c$ : $p$ couples et $s_\infty$. La dernière carte porte les $p+1$ dessins spéciaux.`, T`Il y a $p^2$ cartes $D_{m,b}$, $p$ cartes $V_c$ et la dernière : $p^2+p+1$.`, T`Avec $k=p+1$, $k(k-1)+1=(p+1)p+1=p^2+p+1$ : si le jeu est correct, il est complet.`] },
      { pts: 3, enonce: T`Soit $m\neq m'$, $b$ et $b'$ dans $R$. À $x\in R$, on associe $\varphi(x)$, le reste de $(m-m')x+(b-b')$ dans la division par $p$. Montrer que $\varphi:R\to R$ est injective. On rappelle que, si le nombre premier $p$ divise un produit, il divise l'un des facteurs. En déduire que les cartes $D_{m,b}$ et $D_{m',b'}$ ont exactement un dessin en commun.`,
        indices: [T`Si $\varphi(x)=\varphi(x')$, quel produit est un multiple de $p$ ?`, T`$\varphi$ va de $R$ dans $R$, qui est fini. Que peut-on dire d'une injection ?`],
        corrige: [T`Si $\varphi(x)=\varphi(x')$, alors $p$ divise la différence $(m-m')(x-x')$, donc il divise $m-m'$ ou $x-x'$. Or $m-m'$ est non nul et compris entre $-(p-1)$ et $p-1$ : $p$ ne le divise pas. Donc $p$ divise $x-x'$, qui est aussi compris entre $-(p-1)$ et $p-1$ : $x=x'$.`, T`$\varphi$ est une injection de $R$ dans $R$, qui est fini : c'est une bijection. Il existe donc un seul $x$ tel que $\varphi(x)=0$.`, T`Le couple $(x,y)$ est sur les deux cartes si et seulement si $y$ est le reste de $mx+b$ et celui de $m'x+b'$, c'est-à-dire si $\varphi(x)=0$. Il y a donc un seul couple commun. Comme $s_m\neq s_{m'}$, c'est le seul dessin commun.`] },
      { pts: 2, enonce: T`Examiner les autres paires de cartes et conclure.`,
        indices: [T`$D_{m,b}$ et $D_{m,b'}$ ; $D_{m,b}$ et $V_c$ ; $V_c$ et $V_{c'}$ ; la dernière carte et une autre.`],
        corrige: [T`$D_{m,b}$ et $D_{m,b'}$, avec $b\neq b'$ : $s_m$ est commun. Un couple commun donnerait le même reste pour $mx+b$ et $mx+b'$, donc $p$ diviserait $b-b'$ : impossible.`, T`$D_{m,b}$ et $V_c$ : le seul dessin commun est $(c,y)$, où $y$ est le reste de $mc+b$. $V_c$ et $V_{c'}$ : seul $s_\infty$ est commun. La dernière carte et une autre : le seul dessin spécial de cette autre carte.`, T`Aucun dessin n'est sur toutes les cartes : un couple n'est pas sur la dernière, et $s_m$ n'est pas sur les cartes $V_c$, ni $s_\infty$ sur les cartes $D_{m,b}$. Le jeu est donc correct et complet.`] }
    ] },
    { titre: "D. Le vrai jeu", questions: [
      { pts: 2, enonce: T`Avec $p=7$, on obtient un jeu complet de $57$ cartes à $8$ dessins. Le jeu du commerce n'a que $55$ cartes : il en manque deux. Combien de dessins y figurent encore exactement $8$ fois ?`,
        attendu: ND(42, [[41, "Les deux cartes retirées ont un dessin en commun : combien de dessins différents portent-elles à elles deux ?"], [49, "Deux cartes ont été retirées, pas une seule."], [40, "Combien y a-t-il de dessins en tout ? Combien sont touchés par le retrait ?"]]),
        indices: [T`Combien de dessins les deux cartes retirées portent-elles à elles deux ?`],
        correction: T`Le jeu complet a $57$ dessins, chacun sur $8$ cartes. Les deux cartes retirées portent $8+8-1=15$ dessins différents. Les $57-15=42$ autres figurent encore $8$ fois. Des $15$ dessins touchés, $14$ figurent $7$ fois, et le dessin commun aux deux cartes n'est plus que sur $6$ cartes. Contrôle : $42\times8+14\times7+6=440=55\times8$.` }
    ] }
  ]
}];
