"use strict";
/* Problème original du chapitre 9 : la tortue de Logo, pilotée par des matrices de taille 3.
   Une question est soit vérifiée (attendu), soit à rédiger (corrige). */
const PROBLEMES_MATRICES = [{
  id: "tortue", titre: "La tortue rentre-t-elle chez elle ?", minutes: 110, fiches: ["matrices-produit", "puissances-matrices", "systemes-ax", "matrices-inversibles"],
  intro: T`Une petite tortue se déplace sur un écran. Elle ne connaît que deux ordres : « avance de $d$ » et « tourne de $\theta$ ». Tu l'as peut-être programmée en Python, avec le module turtle. On lui fait répéter la même suite d'ordres, encore et encore. Parfois elle dessine une étoile et revient à son point de départ, parfois elle s'éloigne pour toujours. Des matrices de taille $3$ permettent de le savoir avant de lancer le programme. C'est aussi avec elles que l'on pilote un bras de robot.`,
  parties: [
    { titre: "A. Une position, une matrice", questions: [
      { pts: 2, enonce: T`Pour $\theta$, $p$, $q$ réels, on pose $M(\theta,p,q)=\begin{pmatrix}\cos\theta&-\sin\theta&p\\\sin\theta&\cos\theta&q\\0&0&1\end{pmatrix}$, et $G$ est l'ensemble de ces matrices. Montrer que le produit $M(\theta,p,q)M(\theta',p',q')$ appartient à $G$, et préciser son angle.`,
        indices: [T`Calcule le produit coefficient par coefficient, puis reconnais des formules d'addition.`],
        corrige: [T`En haut à gauche, on lit $\cos\theta\cos\theta'-\sin\theta\sin\theta'=\cos(\theta+\theta')$, et de même $\sin(\theta+\theta')$ en dessous. La dernière ligne est $0$, $0$, $1$.`, T`Le produit est $M(\theta+\theta',p'',q'')$ avec $p''=p+p'\cos\theta-q'\sin\theta$ et $q''=q+p'\sin\theta+q'\cos\theta$. Il est dans $G$, et les angles s'ajoutent.`] },
      { pts: 1, enonce: T`La tortue est représentée par $M(\theta,p,q)$ : elle est au point $(p\,;\,q)$ et regarde dans la direction d'angle $\theta$. On note $A_d=M(0,d,0)$ et $R_\alpha=M(\alpha,0,0)$. Justifier que « avance de $d$ » revient à multiplier <strong>à droite</strong> par $A_d$, et « tourne de $\alpha$ » à multiplier à droite par $R_\alpha$.`,
        indices: [T`Applique la formule de la question précédente avec $\theta'=0$, $p'=d$, $q'=0$.`],
        corrige: [T`$M(\theta,p,q)A_d=M(\theta,p+d\cos\theta,q+d\sin\theta)$ : la tortue a avancé de $d$ dans la direction $\theta$, sans tourner. $M(\theta,p,q)R_\alpha=M(\theta+\alpha,p,q)$ : elle a tourné sur place.`] },
      { pts: 1, enonce: T`La tortue part de l'origine, en regardant vers la droite : sa matrice est $I_3$. Elle avance de $2$, tourne de $\frac{\pi}{2}$, avance de $1$, tourne de $\frac{\pi}{2}$, puis avance de $5$. Donner sa position finale.`,
        attendu: { type: "nuplet", valeur: "-3;1", prefixe: "(p,q)=", erreurs: [er("7;1", T`Après deux quarts de tour, dans quelle direction regarde-t-elle ?`), er("1;-3", "Tu as échangé les coordonnées.")] },
        indices: [T`Suis-la sur un dessin, ou calcule $A_2R_{\pi/2}A_1R_{\pi/2}A_5$.`],
        correction: T`Elle passe en $(2\,;\,0)$, puis en $(2\,;\,1)$. Elle regarde alors vers la gauche : en avançant de $5$, elle arrive en $(-3\,;\,1)$.` },
      { pts: 1, enonce: T`Pour quels réels $d$ et $\alpha$ les ordres « avance de $d$ » et « tourne de $\alpha$ » peuvent-ils être échangés sans rien changer à l'arrivée ?`,
        indices: [T`Compare $A_dR_\alpha$ et $R_\alpha A_d$.`],
        corrige: [T`$A_dR_\alpha=M(\alpha,d,0)$ et $R_\alpha A_d=M(\alpha,d\cos\alpha,d\sin\alpha)$. Ces matrices sont égales si et seulement si $d=d\cos\alpha$ et $d\sin\alpha=0$, c'est-à-dire $d=0$ ou $\alpha\in2\pi\mathbb{Z}$ : quand l'un des deux ordres ne fait rien.`] }
    ] },
    { titre: "B. Revenir sur ses pas", questions: [
      { pts: 2, enonce: T`Montrer que toute matrice de $G$ est inversible, et que son inverse est dans $G$.`,
        indices: [T`Cherche $M(-\theta,p',q')$ telle que le produit soit $I_3$. Quel système vérifient $p'$ et $q'$ ?`],
        corrige: [T`D'après la question 1, $M(\theta,p,q)M(-\theta,p',q')=I_3$ si et seulement si $p'\cos\theta-q'\sin\theta=-p$ et $p'\sin\theta+q'\cos\theta=-q$.`, T`Ce système a une seule solution, car $\cos^2\theta+\sin^2\theta=1\neq0$ : $p'=-p\cos\theta-q\sin\theta$ et $q'=p\sin\theta-q\cos\theta$. Les matrices étant carrées, un produit égal à $I_3$ suffit : $M(\theta,p,q)$ est inversible, d'inverse $M(-\theta,p',q')\in G$.`] },
      { pts: 1, enonce: T`Calculer l'inverse de $M=\begin{pmatrix}\frac35&-\frac45&2\\\frac45&\frac35&1\\0&0&1\end{pmatrix}$.`,
        attendu: { type: "nuplet", valeur: T`\frac{3}{5};\frac{4}{5};-2;-\frac{4}{5};\frac{3}{5};1;0;0;1`, matrice: 3, prefixe: "M^{-1}=", erreurs: [er(T`\frac{3}{5};\frac{4}{5};-2;-\frac{4}{5};\frac{3}{5};-1;0;0;1`, T`La dernière colonne n'est pas l'opposée de celle de $M$ : elle passe par la rotation.`)] },
        indices: [T`$\cos\theta=\frac35$ et $\sin\theta=\frac45$. Applique les formules de la question précédente.`],
        correction: T`$p'=-2\times\frac35-1\times\frac45=-2$ et $q'=2\times\frac45-1\times\frac35=1$. Donc $M^{-1}=\begin{pmatrix}\frac35&\frac45&-2\\-\frac45&\frac35&1\\0&0&1\end{pmatrix}$.` },
      { pts: 1, enonce: T`La tortue exécute un programme de matrice $P=A_3R_{\pi/6}A_1$. Quels ordres faut-il lui donner ensuite pour qu'elle retrouve sa position et sa direction de départ ? Elle a le droit de reculer.`,
        indices: [T`Que vaut $(A_3R_{\pi/6}A_1)^{-1}$ ?`],
        corrige: [T`$P^{-1}=A_1^{-1}R_{\pi/6}^{-1}A_3^{-1}=A_{-1}R_{-\pi/6}A_{-3}$, et $PP^{-1}=I_3$. Il faut donc reculer de $1$, tourner de $-\frac{\pi}{6}$, puis reculer de $3$ : les ordres contraires, en commençant par le dernier.`] }
    ] },
    { titre: "C. Répéter un programme", questions: [
      { pts: 2, enonce: T`Un programme a pour matrice $M=M(\theta,p,q)$, avec $\theta\notin2\pi\mathbb{Z}$. Montrer qu'il existe un unique point $(u\,;\,v)$ tel que $M\begin{pmatrix}u\\ v\\1\end{pmatrix}=\begin{pmatrix}u\\ v\\1\end{pmatrix}$.`,
        indices: [T`Écris le système de deux équations vérifié par $u$ et $v$. Que vaut $ad-bc$ ?`],
        corrige: [T`Le système est $(1-\cos\theta)u+\sin\theta\,v=p$ et $-\sin\theta\,u+(1-\cos\theta)v=q$.`, T`Ici, $ad-bc=(1-\cos\theta)^2+\sin^2\theta=2-2\cos\theta$. Comme $\theta\notin2\pi\mathbb{Z}$, ce nombre n'est pas nul : le système a une seule solution.`] },
      { pts: 2, enonce: T`On note $C=M(0,u,v)$. Montrer que $M=CR_\theta C^{-1}$. En déduire $M^n$ pour tout $n\in\mathbb{N}$.`,
        indices: [T`Calcule $C^{-1}MC$ : c'est une matrice de $G$ d'angle $\theta$. Où envoie-t-elle l'origine ?`],
        corrige: [T`$C^{-1}MC\in G$, et son angle est $0+\theta+0=\theta$. Sa troisième colonne est $C^{-1}M\begin{pmatrix}u\\ v\\1\end{pmatrix}=C^{-1}\begin{pmatrix}u\\ v\\1\end{pmatrix}=\begin{pmatrix}0\\0\\1\end{pmatrix}$, car la troisième colonne de $C$ est $\begin{pmatrix}u\\ v\\1\end{pmatrix}$. Donc $C^{-1}MC=R_\theta$, et $M=CR_\theta C^{-1}$.`, T`Par récurrence, $M^n=CR_\theta^nC^{-1}=CR_{n\theta}C^{-1}$ : les facteurs $C^{-1}C$ se simplifient, et les angles s'ajoutent.`] },
      { pts: 1, enonce: T`On suppose toujours $\theta\notin2\pi\mathbb{Z}$, et $n\geqslant1$. Montrer que la tortue, partie de $I_3$, a retrouvé sa position et sa direction après $n$ répétitions si et seulement si $n\theta\in2\pi\mathbb{Z}$.`,
        indices: [T`À quelle condition a-t-on $CR_{n\theta}C^{-1}=I_3$ ?`],
        corrige: [T`On multiplie $CR_{n\theta}C^{-1}=I_3$ à gauche par $C^{-1}$ et à droite par $C$ : cette égalité équivaut à $R_{n\theta}=I_3$, c'est-à-dire à $\cos(n\theta)=1$ et $\sin(n\theta)=0$, soit $n\theta\in2\pi\mathbb{Z}$.`] },
      { pts: 2, enonce: T`On suppose maintenant $\theta=0$ : $M=I_3+N$ avec $N=pE_{1,3}+qE_{2,3}$. Calculer $N^2$, puis $M^n$. Que fait la tortue si $(p\,;\,q)\neq(0\,;\,0)$ ?`,
        indices: [T`$E_{i,j}E_{k,\ell}=\delta_{j,k}E_{i,\ell}$.`],
        corrige: [T`$N^2=0$ : dans chaque produit, les indices du milieu sont $3$ et $1$, ou $3$ et $2$. $I_3$ et $N$ commutent, donc $M^n=I_3+nN=M(0,np,nq)$.`, T`Après $n$ répétitions, la tortue est en $(np\,;\,nq)$ : elle s'éloigne en ligne droite, toujours du même pas, et ne revient jamais.`] }
    ] },
    { titre: "D. À toi de programmer", questions: [
      { pts: 1, enonce: T`Le programme est « avance de $1$, tourne de $150°$ ». Combien de répétitions faut-il, au minimum, pour que la tortue retrouve sa position et sa direction de départ ?`,
        attendu: { type: "nombre", valeur: "12", forme: "fini", prefixe: "n=", erreurs: [er("360", T`Cela marche, mais y a-t-il un nombre plus petit ?`), er("5", T`$5\times150=750$ n'est pas un multiple de $360$.`), er("6", T`$6\times150=900$ n'est pas un multiple de $360$.`)] },
        indices: [T`Cherche le plus petit $n\geqslant1$ tel que $150n$ soit un multiple de $360$.`],
        correction: T`$150n$ est un multiple de $360$ si et seulement si $5n$ est un multiple de $12$, donc $n$ un multiple de $12$, car $5$ et $12$ sont premiers entre eux. Il faut $12$ répétitions : la tortue dessine une étoile à douze branches.` },
      { pts: 2, enonce: T`On répète « avance de $1$, tourne de $\theta$ », avec $\theta\in\,]0\,;\,2\pi[$. Montrer que toutes les positions de la tortue sont sur un même cercle, de rayon $\frac{1}{2\sin\frac\theta2}$.`,
        indices: [T`Le centre est le point $(u\,;\,v)$ de la partie C. Quelle est sa distance à l'origine ?`, T`Après $n$ répétitions, la position est la troisième colonne de $M^n$.`],
        corrige: [T`Ici, $M=A_1R_\theta=M(\theta,1,0)$. Le système donne $u=\frac12$ et $v=\frac{\sin\theta}{2(1-\cos\theta)}$. La position après $n$ répétitions est l'image de l'origine par $CR_{n\theta}C^{-1}$ : l'origine tourne de l'angle $n\theta$ autour de $(u\,;\,v)$. Sa distance à ce point ne change pas.`, T`$u^2+v^2=\frac{(1-\cos\theta)^2+\sin^2\theta}{4(1-\cos\theta)^2}=\frac{1}{2(1-\cos\theta)}=\frac{1}{4\sin^2\frac\theta2}$. Comme $0<\frac\theta2<\pi$, le sinus est positif, et le rayon vaut $\frac{1}{2\sin\frac\theta2}$.`] },
      { pts: 1, enonce: T`Un programme inconnu contient des dizaines d'ordres. Quand on additionne tous les angles de ses ordres « tourne », on trouve $1\,000°$. En le répétant, la tortue reviendra-t-elle à sa position et à sa direction de départ ? Si oui, au bout de combien de répétitions, au minimum ? (Réponds $0$ si elle ne revient jamais.)`,
        attendu: { type: "nombre", valeur: "9", forme: "fini", prefixe: "n=", erreurs: [er("0", T`L'angle du programme est la somme des angles. Est-ce un multiple de $360°$ ?`), er("36", T`Cela marche, mais y a-t-il un nombre plus petit ?`), er("18", T`Cela marche, mais y a-t-il un nombre plus petit ?`)] },
        indices: [T`D'après la question 1, quel est l'angle de la matrice du programme ? Les longueurs comptent-elles ?`],
        correction: T`Les angles s'ajoutent : $\theta=1\,000°$, qui n'est pas un multiple de $360°$. Quelles que soient les longueurs, elle revient dès que $1\,000n$ est un multiple de $360$, soit $25n$ multiple de $9$ : au bout de $9$ répétitions.` }
    ] }
  ]
}];
