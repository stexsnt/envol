"use strict";
/* Problème original du chapitre 24 : l'article de H. von Foerster, P. Mora et L. Amiot, « Doomsday: Friday, 13 November, A.D. 2026 » (Science, 4 novembre 1960),
   dont la formule est N = 1,79 × 10^11 / (2026,87 − t)^0,99. L'énoncé et son découpage sont écrits pour Envol. Populations : ONU.
   Fiches utiles : 24.1, 24.3 et 24.5. Accessible à toutes les filières. */
const PROBLEMES_INTEGRALES2 = [{
  id: "fin-du-monde-2026", titre: "La fin du monde était prévue pour le vendredi 13 novembre 2026", minutes: 110, fiches: ["integrale-infinie", "integrales-positives", "etudier-integrabilite"], figure: "explosionfig",
  intro: T`En novembre 1960, la revue <em>Science</em> publie un article au titre surprenant : « Le jour du Jugement dernier : vendredi 13 novembre 2026 ». Le physicien Heinz von Foerster et deux collègues y prolongent la courbe de la population mondiale depuis deux mille ans. Elle n'est pas exponentielle : elle monte bien plus vite, et devient <strong>infinie</strong> à une date précise. Le choix d'un vendredi 13, qui est aussi le jour de son anniversaire, est une plaisanterie. Le calcul, lui, est sérieux. La date est passée, et tu lis ce texte. D'où venait cet infini ? D'une intégrale qui converge.`,
  parties: [
    { titre: "A. Atteindre l'infini en un temps fini", questions: [
      { pts: 1, enonce: T`Une population $N$ part de $N(0)=N_0>0$ et vérifie $N'(t)=f\big(N(t)\big)$. Modèle de Malthus : $f(y)=ky$, avec $k>0$. Donner $N(t)$. La population devient-elle infinie à une date précise ?`,
        indices: [T`C'est une équation différentielle linéaire du premier ordre.`],
        corrige: [T`$N(t)=N_0e^{kt}$. Elle tend vers $+\infty$ quand $t\to+\infty$, mais elle est finie à chaque instant : il n'y a pas de date fatale.`] },
      { pts: 2, enonce: T`On remplace la loi par $f(y)=ky^2$ : le taux de croissance augmente avec la population. En dérivant $\frac1N$, montrer que $N(t)=\frac{N_0}{1-kN_0t}$. Sur quel intervalle cette solution est-elle définie, à partir de $t=0$ ? Que se passe-t-il au bout ?`,
        indices: [T`La dérivée de $\frac1N$ est $-\frac{N'}{N^2}$.`],
        corrige: [T`$\Big(\frac1N\Big)'=-\frac{N'}{N^2}=-k$, donc $\frac{1}{N(t)}=\frac{1}{N_0}-kt$, et $N(t)=\frac{N_0}{1-kN_0t}$.`, T`Elle est définie sur $\Big[0\,;\,\frac{1}{kN_0}\Big[$, et $N(t)\to+\infty$ quand $t\to\frac{1}{kN_0}$. La population devient infinie en un temps fini.`] },
      { pts: 1, enonce: T`Cas général : $f$ est continue et <strong>strictement positive</strong> sur $[N_0\,;\,+\infty[$, et $N$ est une solution de classe $C^1$ sur $[0\,;\,T[$, où $T$ est un réel strictement positif ou $+\infty$. On pose $G(x)=\int_{N_0}^x\frac{\mathrm{d}y}{f(y)}$. Montrer que $G\big(N(t)\big)=t$ pour tout $t\in[0\,;\,T[$.`,
        indices: [T`Dérive $t\mapsto G\big(N(t)\big)$.`],
        corrige: [T`$N'=f(N)>0$ : $N$ est croissante et reste dans $[N_0\,;\,+\infty[$. $G$ est dérivable, de dérivée $\frac1f$. La dérivée de $t\mapsto G\big(N(t)\big)$ est $\frac{N'(t)}{f(N(t))}=1$. Comme $G(N_0)=0$, on a $G\big(N(t)\big)=t$. Autrement dit, $G(x)$ est le temps qu'il faut pour atteindre la population $x$.`] },
      { pts: 3, enonce: T`a) On suppose que $\int_{N_0}^{+\infty}\frac{\mathrm{d}y}{f(y)}$ converge, et l'on note $I$ sa valeur. Montrer que $T\leqslant I$ : la solution ne peut pas vivre plus longtemps que $I$.<br>b) On suppose que cette intégrale diverge et que $N(t)\to+\infty$ quand $t\to T$. Montrer que $T=+\infty$.`,
        indices: [T`Pour a) : $\frac1f$ est positive. Compare $G(x)$ à $I$.`, T`Pour b) : quelle est la limite de $G\big(N(t)\big)$ quand $t\to T$ ?`],
        corrige: [T`<strong>a)</strong> Comme $\frac1f>0$, $G(x)\leqslant I$ pour tout $x\geqslant N_0$. Donc $t=G\big(N(t)\big)\leqslant I$ pour tout $t\in[0\,;\,T[$, et $T\leqslant I$.`, T`<strong>b)</strong> $\frac1f$ est positive et son intégrale diverge : $G(x)\to+\infty$ quand $x\to+\infty$. Donc $t=G\big(N(t)\big)\to+\infty$ quand $t\to T$, ce qui impose $T=+\infty$.`] },
      { pts: 1, enonce: T`On prend $f(y)=k\,y^\alpha$, avec $k>0$. Pour quels réels $\alpha$ l'intégrale $\int_{N_0}^{+\infty}\frac{\mathrm{d}y}{f(y)}$ converge-t-elle ? Ce sont les lois qui mènent à l'infini en un temps fini.`,
        attendu: INT(1, Infinity, true, true, T`\alpha\in`, [er({ a: Q(1), b: Infinity, ao: false, bo: true }, T`Pour $\alpha=1$, c'est la loi de Malthus : y a-t-il une date fatale ?`), er({ a: Q(2), b: Infinity, ao: false, bo: true }, T`$\alpha=2$ convient, mais on peut descendre plus bas : pense à la règle de Riemann.`)]),
        indices: [T`C'est une intégrale de Riemann en $+\infty$.`],
        correction: T`C'est une intégrale de Riemann : elle converge si et seulement si $\alpha>1$. La loi de Malthus, $\alpha=1$, est juste à la frontière.` }
    ] },
    { titre: "B. L'article de 1960", questions: [
      { pts: 2, enonce: T`Les auteurs trouvent que la population mondiale, en milliards, suit très bien $N(t)=\frac{C}{(D-t)^m}$, avec $C=179$, $m=0{,}99$ et $D=2026{,}87$, où $t$ est l'année. Montrer que $N$ vérifie $N'=k\,N^\alpha$, avec $\alpha=1+\frac1m$ et $k=\frac{m}{C^{1/m}}$. Conclure avec la question précédente.`,
        indices: [T`Exprime $D-t$ en fonction de $N$.`],
        corrige: [T`$N'(t)=\frac{mC}{(D-t)^{m+1}}$. Or $D-t=\Big(\frac CN\Big)^{\frac1m}$, donc $(D-t)^{m+1}=\Big(\frac CN\Big)^{1+\frac1m}$. Il reste $N'=mC\times\frac{N^{1+\frac1m}}{C^{1+\frac1m}}=\frac{m}{C^{1/m}}N^{1+\frac1m}$.`, T`Ici, $\alpha=1+\frac{1}{0{,}99}\approx2{,}01>1$ : la loi mène à l'infini en un temps fini, à la date $D$. Et $0{,}87$ année, c'est le trois cent dix-septième jour : le 13 novembre.`] },
      { pts: 1, enonce: T`Le 15 novembre 2022, l'ONU a annoncé le huit-milliardième être humain. Combien de milliards la formule donnait-elle ce jour-là, c'est-à-dire pour $D-t=4$ ? On arrondira au milliard, avec $4^{0{,}99}\approx3{,}945$.`,
        attendu: NB("45", [er("44", T`$\frac{179}{3{,}945}\approx45{,}4$ : arrondis au plus proche.`), er("46", T`$\frac{179}{3{,}945}\approx45{,}4$ : arrondis au plus proche.`), er("8", "C'est la population réelle. On demande celle de la formule."), er("179", T`N'oublie pas de diviser par $4^{0{,}99}$.`)]),
        indices: [T`Remplace $D-t$ par $4$.`],
        correction: T`$N=\frac{179}{4^{0{,}99}}\approx45{,}4$ : la formule donnait $45$ milliards d'habitants, et non $8$. Elle est restée correcte longtemps : pour l'an 2000, elle donnait $6{,}9$ milliards, et il y en avait un peu plus de $6$.` },
      { pts: 1, enonce: T`Les terres émergées couvrent environ $1{,}49\times10^{14}\,\mathrm{m}^2$. D'après la formule, combien de temps avant la date $D$ y aurait-il un habitant par mètre carré ? Donner la réponse en heures.`,
        indices: [T`$1{,}49\times10^{14}$ habitants, cela fait $149\,000$ milliards. Résous $\frac{C}{(D-t)^m}=149\,000$.`],
        corrige: [T`$D-t=\Big(\frac{179}{149\,000}\Big)^{\frac{1}{0{,}99}}\approx0{,}00112$ année, soit environ $0{,}41$ jour : une dizaine d'heures. Les auteurs écrivaient que nos descendants ne mourraient pas de faim, mais écrasés.`] },
      { pts: 2, enonce: T`Montrer que, dans ce modèle, le temps $\tau_n$ qu'il faut pour passer de $2^nN_0$ à $2^{n+1}N_0$ forme une suite géométrique, de raison $2^{-\frac1m}$. Que vaut environ cette raison ? Retrouver ainsi que tous les doublements tiennent dans un temps fini.`,
        indices: [T`Ce temps est $\int_{2^nN_0}^{2^{n+1}N_0}\frac{\mathrm{d}y}{k\,y^\alpha}$. Pose $y=2^nN_0\,s$.`],
        corrige: [T`Avec $y=2^nN_0\,s$, $\tau_n=\int_{2^nN_0}^{2^{n+1}N_0}\frac{\mathrm{d}y}{k\,y^\alpha}=\big(2^n\big)^{1-\alpha}\int_1^2\frac{N_0^{1-\alpha}}{k\,s^\alpha}\,\mathrm{d}s$. Comme $1-\alpha=-\frac1m$, $\tau_n=\tau_0\,\Big(2^{-\frac1m}\Big)^n$.`, T`La raison est $2^{-\frac{1}{0{,}99}}\approx0{,}497$ : chaque doublement prend à peu près la moitié du temps du précédent. C'est une série géométrique convergente : une infinité de doublements tient dans un temps fini, $\frac{\tau_0}{1-2^{-1/m}}$. Avec la loi de Malthus, tous les doublements durent autant, et leur somme est infinie.`] }
    ] },
    { titre: "C. Pourquoi le monde a continué", questions: [
      { pts: 2, enonce: T`Vers 1965, le taux de croissance a commencé à baisser. Modèle logistique : $f(y)=a\,y\Big(1-\frac yK\Big)$, avec $a>0$ et $0<N_0<K$. Ici, $f$ est strictement positive sur $[N_0\,;\,K[$. Montrer que $\int_{N_0}^K\frac{\mathrm{d}y}{f(y)}$ diverge. Qu'en déduit-on pour la population maximale $K$ ?`,
        indices: [T`Donne un équivalent de $\frac{1}{f(y)}$ quand $y\to K$.`],
        corrige: [T`$1-\frac yK=\frac{K-y}{K}$, donc $\frac{1}{f(y)}=\frac{K}{a\,y(K-y)}\sim\frac{1}{a(K-y)}$ quand $y\to K$. Cette fonction est positive, et l'exposant de $K-y$ est $1$ : l'intégrale diverge.`, T`Comme à la question 4, $G(x)$ est le temps qu'il faut pour atteindre $x$. Il tend vers $+\infty$ quand $x\to K$ : la population s'approche de $K$ sans jamais l'atteindre.`] },
      { pts: 2, enonce: T`Calculer $G(x)=\int_{N_0}^x\frac{\mathrm{d}y}{f(y)}$ pour $x\in[N_0\,;\,K[$. En déduire $N(t)$.`,
        indices: [T`$\frac{K}{y(K-y)}=\frac1y+\frac{1}{K-y}$.`, T`Résous $G\big(N(t)\big)=t$.`],
        corrige: [T`$\frac{1}{f(y)}=\frac1a\Big(\frac1y+\frac{1}{K-y}\Big)$, donc $G(x)=\frac1a\ln\frac{x\,(K-N_0)}{N_0\,(K-x)}$.`, T`$G\big(N(t)\big)=t$ donne $\frac{N(t)}{K-N(t)}=\frac{N_0}{K-N_0}e^{at}$. On résout : $N(t)=\frac{K}{1+\frac{K-N_0}{N_0}e^{-at}}$, qui tend bien vers $K$ quand $t\to+\infty$.`] },
      { pts: 2, enonce: T`La frontière entre les deux destins est fine. On prend $N_0=e$. Étudier $\int_e^{+\infty}\frac{\mathrm{d}y}{f(y)}$ pour $f(y)=k\,y\ln y$, puis pour $f(y)=k\,y(\ln y)^2$. Laquelle de ces deux lois mène à l'infini en un temps fini, et en combien de temps ?`,
        indices: [T`$\frac{1}{y\ln y}$ et $\frac{1}{y(\ln y)^2}$ sont de la forme $\frac{u'}{u}$ et $\frac{u'}{u^2}$.`],
        corrige: [T`$\int_e^x\frac{\mathrm{d}y}{k\,y\ln y}=\frac1k\ln(\ln x)\to+\infty$ : il n'y a pas de date fatale. La solution est d'ailleurs $N(t)=e^{e^{kt}}$, gigantesque mais finie à chaque instant.`, T`$\int_e^x\frac{\mathrm{d}y}{k\,y(\ln y)^2}=\frac1k\Big(1-\frac{1}{\ln x}\Big)\to\frac1k$ : l'intégrale converge, et la population devient infinie à l'instant $\frac1k$ au plus tard. Un seul facteur $\ln y$ sépare un avenir sans fin d'une catastrophe datée. C'est une leçon de prudence : une formule peut décrire parfaitement deux mille ans de données, et se tromper complètement sur les cinquante années suivantes.`] }
    ] }
  ]
}];
