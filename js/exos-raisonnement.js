"use strict";
/* Exercices du chapitre 1. Même format que js/exos-suites.js. Deux types de réponse de plus :
     cases : plusieurs phrases à cocher ; ordre : une démonstration à remettre dans l'ordre (fabriques dans js/outils.js). */

const ENS = (l, prefixe, erreurs = []) => ({ type: "solutions", valeur: l.length ? l.join(";") : "∅", prefixe, erreurs });
const accol = l => l.length ? `\\{${l.join("\\,;\\,")}\\}` : "\\varnothing";
const INT = (a, b, ao, bo, prefixe, erreurs = []) => ({ type: "intervalle", valeur: { a: isFinite(a) ? Q(a) : a, b: isFinite(b) ? Q(b) : b, ao, bo }, prefixe, erreurs });
const interv = (a, b, ao, bo) => ({ a: isFinite(a) ? Q(a) : a, b: isFinite(b) ? Q(b) : b, ao, bo });
const tirerEns = (r, max, k) => r.melange(Array.from({ length: max }, (_, i) => i + 1)).slice(0, k).sort((a, b) => a - b);
const DIT_LOGIQUE = { faux: "Cherche un contre-exemple parmi les nombres simples : 0, 1, un négatif.", indice: "Lis la phrase de gauche à droite : quel nombre est choisi en premier ? Le suivant a-t-il le droit d'en dépendre ?" };

const EXOS_RAISONNEMENT = {
/* ================================================================== 1.1 */
"logique": {
  exos: [
    { niv: 1, nom: "Nier une phrase", gen(r) {
      const a = r.ent(1, 9), b = r.ent(1, 9);
      const QUANT = "Le quantificateur doit changer.", FIN = "La propriété finale n'est pas bien niée : quel est le contraire de cette inégalité ?", IMPL = "La négation d'une implication n'est pas une implication.";
      const [p, bonne, f] = r.choix([
        [T`\forall x\in\mathbb{R},\ f(x)\geqslant ${a}`, T`\exists x\in\mathbb{R},\ f(x)<${a}`, [[T`\forall x\in\mathbb{R},\ f(x)<${a}`, QUANT], [T`\exists x\in\mathbb{R},\ f(x)\leqslant ${a}`, FIN], [T`\exists x\in\mathbb{R},\ f(x)\geqslant ${a}`, "Tu as changé le quantificateur, mais pas nié la propriété finale."]]],
        [T`\exists n\in\mathbb{N},\ u_n>${a}`, T`\forall n\in\mathbb{N},\ u_n\leqslant ${a}`, [[T`\exists n\in\mathbb{N},\ u_n\leqslant ${a}`, QUANT], [T`\forall n\in\mathbb{N},\ u_n<${a}`, FIN], [T`\forall n\in\mathbb{N},\ u_n>${a}`, "Tu as changé le quantificateur, mais pas nié la propriété finale."]]],
        [T`\exists M\in\mathbb{R},\ \forall n\in\mathbb{N},\ u_n\leqslant M`, T`\forall M\in\mathbb{R},\ \exists n\in\mathbb{N},\ u_n>M`, [[T`\forall n\in\mathbb{N},\ \exists M\in\mathbb{R},\ u_n>M`, "L'ordre des quantificateurs ne change pas : seul leur type change."], [T`\forall M\in\mathbb{R},\ \forall n\in\mathbb{N},\ u_n>M`, "Chaque quantificateur doit changer, pas seulement le premier."], [T`\forall M\in\mathbb{R},\ \exists n\in\mathbb{N},\ u_n\leqslant M`, "Tu as changé les quantificateurs, mais pas nié la propriété finale."]]],
        [T`\forall x\in\mathbb{R},\ \left(x>${a}\Rightarrow f(x)>${b}\right)`, T`\exists x\in\mathbb{R},\ \left(x>${a}\text{ et }f(x)\leqslant ${b}\right)`, [[T`\exists x\in\mathbb{R},\ \left(x>${a}\Rightarrow f(x)\leqslant ${b}\right)`, IMPL], [T`\forall x\in\mathbb{R},\ \left(x\leqslant ${a}\Rightarrow f(x)\leqslant ${b}\right)`, IMPL], [T`\exists x\in\mathbb{R},\ \left(x\leqslant ${a}\text{ et }f(x)\leqslant ${b}\right)`, T`L'hypothèse $x>${a}$ reste vraie dans la négation : c'est la conclusion qui tombe.`]]],
        [T`\forall x\in A,\ \left(x\in B\text{ ou }x\geqslant ${a}\right)`, T`\exists x\in A,\ \left(x\notin B\text{ et }x<${a}\right)`, [[T`\exists x\in A,\ \left(x\notin B\text{ ou }x<${a}\right)`, "La négation d'un « ou » est un « et »."], [T`\exists x\notin A,\ \left(x\notin B\text{ et }x<${a}\right)`, T`L'ensemble ne change pas : on garde $x\in A$.`], [T`\forall x\in A,\ \left(x\notin B\text{ et }x<${a}\right)`, QUANT]]],
        [T`\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ g(x,y)>${a}`, T`\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ g(x,y)\leqslant ${a}`, [[T`\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ g(x,y)\leqslant ${a}`, "L'ordre des quantificateurs ne change pas : seul leur type change."], [T`\exists x\in\mathbb{R},\ \exists y\in\mathbb{R},\ g(x,y)\leqslant ${a}`, "Chaque quantificateur doit changer, pas seulement le premier."], [T`\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ g(x,y)<${a}`, FIN]]]
      ]);
      return choixMultiple(r, T`Quelle est la négation de $${p}$ ?`, `$${bonne}$`, f.map(([t, m]) => [`$${t}$`, m]),
        T`On change chaque quantificateur sans changer l'ordre, puis on nie la propriété finale : $${bonne}$.`, ["Combien de quantificateurs doivent changer ?", "Quel est le contraire exact de la propriété finale ?"]);
    } },
    { niv: 1, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ y>x$`, true, T`Pour $x$ donné, $y=x+1$ convient.`],
      [T`$\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ y>x$`, false, T`Un tel $y$ devrait être plus grand que lui-même. L'ordre des quantificateurs change tout.`],
      [T`$\exists y\in\mathbb{R}_+,\ \forall x\in\mathbb{R}_+,\ y\leqslant x$`, true, T`$y=0$ convient à tous les $x$ positifs ou nuls.`],
      [T`$\exists y\in\mathbb{R}_+^*,\ \forall x\in\mathbb{R}_+^*,\ y\leqslant x$`, false, T`Si $y>0$, le réel $x=\frac{y}{2}$ est strictement positif et plus petit que $y$ : aucun $y$ ne convient à tous les $x$.`],
      [T`$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ xy=1$`, false, T`Pour $x=0$, aucun $y$ ne convient.`],
      [T`$\forall x\in\mathbb{R}^*,\ \exists y\in\mathbb{R},\ xy=1$`, true, T`Pour $x\neq0$, $y=\frac1x$ convient.`],
      [T`$\exists x\in\mathbb{R},\ \forall y\in\mathbb{R},\ xy=y$`, true, T`$x=1$ convient à tous les $y$.`],
      [T`$\forall n\in\mathbb{N},\ \left(n>5\Rightarrow n>3\right)$`, true, T`Si $n>5$, alors $n>3$. Et si $n\leqslant5$, l'implication est vraie parce que son hypothèse est fausse.`],
      [T`$\forall n\in\mathbb{N},\ \left(n>3\Rightarrow n>5\right)$`, false, T`Pour $n=4$, l'hypothèse est vraie et la conclusion fausse.`],
      [T`$\exists!x\in\mathbb{R},\ x^2=1$`, false, T`Il existe des solutions, mais il y en a deux : $1$ et $-1$.`],
      [T`$\exists!x\in\mathbb{R},\ e^x=1$`, true, T`$x=0$ est la seule solution, car l'exponentielle est strictement croissante.`],
      [T`$\forall x\in\mathbb{R},\ \left(x^2<x\Rightarrow x>0\right)$`, true, T`Si $x^2<x$, alors $x>x^2\geqslant0$.`]
    ], DIT_LOGIQUE) },
    { niv: 1, nom: "Du français aux quantificateurs", gen(r) {
      const f0 = [T`\exists x\in\mathbb{R},\ f(x)=0`, T`\forall x\in\mathbb{R},\ f(x)=0`, T`\exists x\in\mathbb{R},\ f(x)\neq0`, T`\forall x\in\mathbb{R},\ f(x)\neq0`];
      const u = [T`\exists M\in\mathbb{R},\ \forall x\in\mathbb{R},\ f(x)\leqslant M`, T`\forall x\in\mathbb{R},\ \exists M\in\mathbb{R},\ f(x)\leqslant M`, T`\exists a\in\mathbb{R},\ \forall x\in\mathbb{R},\ f(x)\leqslant f(a)`, T`\exists M\in\mathbb{R},\ \exists x\in\mathbb{R},\ f(x)\leqslant M`];
      const c = [T`\forall n\in\mathbb{N},\ u_{n+1}\geqslant u_n`, T`\exists n\in\mathbb{N},\ u_{n+1}<u_n`, T`\forall n\in\mathbb{N},\ u_{n+1}<u_n`, T`\exists n\in\mathbb{N},\ u_{n+1}\geqslant u_n`];
      const [t, l, k] = r.choix([["$f$ s'annule au moins une fois", f0, 0], ["$f$ est la fonction nulle", f0, 1], ["$f$ n'est pas la fonction nulle", f0, 2], ["$f$ ne s'annule jamais", f0, 3], ["$f$ est majorée", u, 0], ["$f$ admet un maximum", u, 2], [T`$(u_n)$ est croissante`, c, 0], [T`$(u_n)$ n'est pas croissante`, c, 1]]);
      const DIT = [["Cette phrase parle d'au moins un nombre.", "Cette phrase parle de tous les nombres.", "Cette phrase dit qu'une valeur au moins n'est pas nulle.", "Cette phrase dit qu'aucune valeur n'est nulle."],
        [T`Ici, $M$ est choisi une fois pour toutes, mais il peut ne pas être atteint.`, T`Ici, $M$ peut dépendre de $x$ : cette phrase est vraie pour toutes les fonctions.`, "Ici, le majorant est une valeur prise par la fonction.", "Cette phrase est vraie pour toutes les fonctions."],
        ["C'est la définition d'une suite croissante.", T`Cette phrase dit que la suite descend au moins une fois.`, T`Cette phrase dit que la suite descend à chaque fois.`, "Cette phrase dit que la suite ne descend pas au moins une fois."]];
      const D = DIT[[f0, u, c].indexOf(l)];
      return choixMultiple(r, `Quelle phrase traduit « ${t} » ?`, `$${l[k]}$`, l.map((x, i) => [`$${x}$`, D[i]]).filter((_, i) => i !== k), T`$${l[k]}$. ${D[k]}`, ["La phrase parle-t-elle de tous les éléments, ou d'au moins un ?"]);
    } },
    { niv: 1, nom: T`Choisir $y$ en fonction de $x$`, gen(r) {
      const a = r.ent(2, 6), b = r.choix([2, 4, 5]), c = r.nz(-9, 9);
      return {
        enonce: T`La phrase « $\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ ${a}x+${b}y=${c}$ » est vraie. Donne le $y$ qui convient, en fonction de $x$.`,
        attendu: FN(T`\frac{${c}-${a}x}{${b}}`, [er(T`\frac{${c}+${a}x}{${b}}`, T`Vérifie en remplaçant $y$ dans l'égalité : quel est le signe devant $${a}x$ ?`), er(`${c}-${a}x`, T`Il reste à diviser par $${b}$.`)], { lettre: "x", points: [-2, -1, 0, 1, 2, 3], prefixe: "y=" }),
        indices: [T`Ici $x$ est donné. Quelle est l'inconnue ?`],
        correction: T`$x$ est donné et on cherche $y$ : $${b}y=${c}-${a}x$, donc $y=\frac{${c}-${a}x}{${b}}$. Ce $y$ dépend de $x$ : c'est permis, car il est choisi après lui.`
      };
    } },
    { niv: 2, nom: "Toutes les phrases vraies", gen(r) {
      const A = tirerEns(r, 12, r.ent(4, 6)), m = Math.min(...A), M = Math.max(...A), k = r.ent(4, 9), pair = x => x % 2 === 0;
      const l = r.melange([
        [T`$\exists y\in A,\ \forall x\in A,\ x\leqslant y$`, true, ""],
        [T`$\forall x\in A,\ \exists y\in A,\ x<y$`, false, T`Prends $x=${M}$ : quel élément de $A$ est plus grand ?`, T`pour $x=${M}$, aucun élément de $A$ n'est plus grand`],
        [T`$\forall x\in A,\ \left(x\text{ pair}\Rightarrow x\geqslant ${k}\right)$`, A.every(x => !pair(x) || x >= k), T`Cherche un élément pair de $A$ plus petit que $${k}$.`, T`$${A.find(x => pair(x) && x < k)}$ est pair et plus petit que $${k}$`],
        [T`$\exists x\in A,\ \left(x\text{ impair et }x>${k}\right)$`, A.some(x => !pair(x) && x > k), T`Passe en revue les éléments de $A$ plus grands que $${k}$ : sont-ils pairs ?`, T`aucun élément impair de $A$ n'est plus grand que $${k}$`],
        [T`$\forall x\in A,\ x>${m}$`, false, T`L'inégalité est stricte. Est-elle vraie pour $x=${m}$ ?`, T`$x=${m}$ ne vérifie pas $x>${m}$`],
        [T`$\forall x\in A,\ \forall y\in A,\ x+y\leqslant ${2 * M}$`, true, ""]
      ]).slice(0, 5);
      const v = l.some(x => x[1]) ? l : [[T`$\exists y\in A,\ \forall x\in A,\ x\leqslant y$`, true, ""], ...l.slice(0, 4)];
      return plusieurs(r, T`Soit $A=${accol(A)}$. Coche toutes les phrases vraies.`, v, `Phrases vraies : ${v.filter(x => x[1]).map(x => x[0]).join(" ; ")}. ${v.filter(x => !x[1]).map(x => `${x[0]} est fausse, car ${x[3]}`).join(". ")}.`, ["Pour un « pour tout », cherche un contre-exemple. Pour un « il existe », cherche un exemple.", "Une implication dont l'hypothèse est fausse est vraie."]);
    } },
    { niv: 2, nom: "Le plus petit contre-exemple", gen(r) {
      const p = r.choix([5, 11, 17, 41]);
      const [t, v, c, e] = r.choix([
        [T`n^2+n+${p}\text{ est un nombre premier}`, p - 1, T`Pour $n$ de $0$ à $${p - 2}$, on obtient toujours un nombre premier. Pour $n=${p - 1}$, $n^2+n=${(p - 1) * p}$, et $n^2+n+${p}=${p * p}=${p}^2$ n'est pas premier.`, [er(String(p), T`Pour $n=${p}$, le nombre est bien divisible par $${p}$, mais il y a un contre-exemple plus petit.`)]],
        [T`2^n\geqslant n^2`, 3, T`$2^0=1$, $2^1=2$ et $2^2=4$ conviennent. Pour $n=3$ : $2^3=8<9$.`, []],
        [T`n!\leqslant2^n`, 4, T`$0!=1$, $1!=1$, $2!=2$ et $3!=6\leqslant8$ conviennent. Pour $n=4$ : $4!=24>16$.`, []],
        [T`3^n\geqslant n^3+1`, 3, T`$3^0=1$ et $3^1=3\geqslant2$ conviennent. Pour $n=2$ : $3^2=9$ et $2^3+1=9$ conviennent aussi. Pour $n=3$ : $27<28$.`, []]
      ]);
      return {
        enonce: T`La phrase « $\forall n\in\mathbb{N},\ ${t}$ » est fausse. Quel est le plus petit entier $n$ qui le prouve ?`,
        attendu: NB(v, e, { prefixe: "n=" }), indices: ["Teste les premières valeurs de $n$, dans l'ordre.", ...(/premier/.test(t) ? [T`Peux-tu choisir $n$ pour que $${p}$ se mette en facteur ?`] : [])], correction: c
      };
    } },
    { niv: 2, nom: "Qui dépend de qui ?", gen(r) {
      const a = r.ent(2, 5), b = r.ent(1, 9);
      const [p, l, k, c] = r.choix([
        [T`\forall\varepsilon>0,\ \exists\alpha>0,\ \forall x\in\mathbb{R},\ \left(|x|\leqslant\alpha\Rightarrow|${a}x|\leqslant\varepsilon\right)`, [T`$\alpha=\frac{\varepsilon}{${a}}$`, T`$\alpha=${a}\varepsilon$`, T`$\alpha=\frac{1}{${a}}$`, T`$\alpha=\frac{\varepsilon}{${a}|x|}$`], 0, T`Si $|x|\leqslant\frac{\varepsilon}{${a}}$, alors $|${a}x|\leqslant\varepsilon$.`],
        [T`\forall A\in\mathbb{R},\ \exists N\in\mathbb{N},\ \forall n\in\mathbb{N},\ \left(n\geqslant N\Rightarrow ${a}n+${b}\geqslant A\right)`, [T`Un entier naturel $N\geqslant\frac{A-${b}}{${a}}$`, T`Un entier naturel $N\geqslant\frac{n-${b}}{${a}}$`, T`Un entier naturel $N\geqslant\frac{A}{${a + b}}$`, T`$N=${b}$`], 0, T`Si $n\geqslant N\geqslant\frac{A-${b}}{${a}}$, alors $${a}n+${b}\geqslant A$.`]
      ]);
      const alpha = /alpha/.test(p), D = alpha ? ["", T`Teste avec $x=\alpha$ : que vaut $|${a}x|$ ?`, T`Ce choix ne dépend pas de $\varepsilon$ : que se passe-t-il quand $\varepsilon$ est très petit ?`, T`$x$ est choisi après $\alpha$ : $\alpha$ n'a pas le droit d'en dépendre.`]
        : ["", T`$n$ est choisi après $N$ : $N$ n'a pas le droit d'en dépendre.`, T`Teste avec $A=${100 * (a + b)}$ : $N=100$ serait permis. Que vaut $${a}\times100+${b}$ ?`, T`Ce choix ne dépend pas de $A$ : que se passe-t-il quand $A$ est très grand ?`];
      return choixMultiple(r, T`On veut démontrer $${p}$. Quel choix de $${alpha ? T`\alpha` : "N"}$ convient ?`, l[k], l.map((x, i) => [x, D[i]]).filter((_, i) => i !== k), c + T` Le choix de $${alpha ? T`\alpha` : "N"}$ ne dépend que de ce qui vient avant lui dans la phrase.`, ["De quelles lettres ce choix a-t-il le droit de dépendre ?", "Remplace dans la conclusion : est-elle toujours vraie ?"]);
    } }
  ],
  rediger: [
    { id: "nier-trois", titre: "Trois phrases à écrire et à nier", minutes: 15,
      enonce: T`Écrire chacune de ces phrases avec des quantificateurs, puis écrire sa négation.<br>1. La fonction $f:\mathbb{R}\to\mathbb{R}$ admet un maximum.<br>2. La suite $(u_n)$ est constante à partir d'un certain rang.<br>3. La fonction $f$ est croissante sur l'intervalle $I$.`,
      indices: [T`Un maximum est une valeur prise par $f$. Quelle lettre faut-il introduire en premier ?`, T`« À partir d'un certain rang » : quel quantificateur, et sur quelle lettre ?`, T`Combien de réels faut-il comparer pour parler de croissance ?`],
      corrige: [
        T`<strong>1.</strong> $\exists a\in\mathbb{R},\ \forall x\in\mathbb{R},\ f(x)\leqslant f(a)$. Négation : $\forall a\in\mathbb{R},\ \exists x\in\mathbb{R},\ f(x)>f(a)$.`,
        T`<strong>2.</strong> $\exists N\in\mathbb{N},\ \forall n\in\mathbb{N},\ \left(n\geqslant N\Rightarrow u_n=u_N\right)$. Négation : $\forall N\in\mathbb{N},\ \exists n\in\mathbb{N},\ \left(n\geqslant N\text{ et }u_n\neq u_N\right)$.`,
        T`<strong>3.</strong> $\forall x\in I,\ \forall y\in I,\ \left(x\leqslant y\Rightarrow f(x)\leqslant f(y)\right)$. Négation : $\exists x\in I,\ \exists y\in I,\ \left(x\leqslant y\text{ et }f(x)>f(y)\right)$.`
      ],
      bareme: [[2, "Question 1 : la phrase est juste."], [1, "Question 1 : la négation est juste."], [2, "Question 2 : la phrase est juste."], [2, "Question 2 : je nie l'implication avec « et »."], [1, "Question 3 : la phrase est juste."], [2, "Question 3 : la négation est juste, sans dire que la fonction est décroissante."]] },
    { id: "borne-dependante", titre: "Un majorant pour chacun, un majorant pour tous", minutes: 15,
      enonce: T`Soit $f$ une fonction de $\mathbb{R}$ dans $\mathbb{R}$. On considère les phrases<br>(1) $\forall x\in\mathbb{R},\ \exists M\in\mathbb{R},\ f(x)\leqslant M$ ;<br>(2) $\exists M\in\mathbb{R},\ \forall x\in\mathbb{R},\ f(x)\leqslant M$.<br>1. Montrer que (1) est vraie pour toute fonction $f$.<br>2. Que signifie (2) ? Donner une fonction pour laquelle (2) est fausse, et le démontrer.`,
      indices: [T`Dans (1), $M$ est choisi après $x$. Quel choix très simple convient ?`, T`Pour montrer que (2) est fausse, écris d'abord sa négation.`, T`Avec $f(x)=x$, quel réel $x$ choisir quand $M$ est donné ?`],
      corrige: [
        T`<strong>1.</strong> Soit $x\in\mathbb{R}$. Posons $M=f(x)$. Alors $f(x)\leqslant M$. Comme $x$ est quelconque, (1) est vraie.`,
        T`<strong>2.</strong> (2) signifie que $f$ est majorée : le même $M$ doit convenir à tous les $x$.`,
        T`Prenons $f(x)=x$. La négation de (2) est : $\forall M\in\mathbb{R},\ \exists x\in\mathbb{R},\ f(x)>M$. Soit $M\in\mathbb{R}$. Posons $x=M+1$. Alors $f(x)=M+1>M$. La négation de (2) est vraie, donc (2) est fausse.`
      ],
      bareme: [[1, T`Question 1 : je commence par « soit $x\in\mathbb{R}$ ».`], [2, T`Je choisis $M$ en fonction de $x$ et je conclus.`], [2, "Question 2 : je reconnais une fonction majorée."], [2, "J'écris correctement la négation de (2)."], [3, T`Je pars d'un $M$ quelconque et je donne un $x$ qui dépasse.`]] }
  ]
},
/* ================================================================== 1.2 */
"raisonnements": {
  exos: [
    { niv: 1, nom: "Contraposée ou réciproque", gen(r) {
      const a = r.ent(2, 9), p = r.choix([2, 3, 5]), contra = r.oui(.6);
      const [P, Q_, nP, nQ] = r.choix([
        [T`$x>${a}$`, T`$x^2>${a * a}$`, T`$x\leqslant ${a}$`, T`$x^2\leqslant ${a * a}$`],
        [T`$n^2$ est un multiple de $${p}$`, T`$n$ est un multiple de $${p}$`, T`$n^2$ n'est pas un multiple de $${p}$`, T`$n$ n'est pas un multiple de $${p}$`],
        [T`$xy=0$`, T`$x=0$ ou $y=0$`, T`$xy\neq0$`, T`$x\neq0$ et $y\neq0$`],
        [T`$f$ est dérivable en $${a}$`, T`$f$ est continue en $${a}$`, T`$f$ n'est pas dérivable en $${a}$`, T`$f$ n'est pas continue en $${a}$`],
        [T`$(u_n)$ converge`, T`$(u_n)$ est bornée`, T`$(u_n)$ ne converge pas`, T`$(u_n)$ n'est pas bornée`]
      ]);
      const si = (x, y) => `Si ${x}, alors ${y}.`, nom = contra ? "la contraposée" : "la réciproque";
      const L = [[si(nQ, nP), "C'est la contraposée."], [si(Q_, P), "C'est la réciproque : on a échangé hypothèse et conclusion."], [si(nP, nQ), "Tu as nié les deux propriétés sans les échanger : c'est la contraposée de la réciproque."], [si(P, nQ), "Ici, l'hypothèse n'a pas changé."]];
      const k = contra ? 0 : 1;
      return choixMultiple(r, `Quelle est ${nom} de « ${si(P, Q_)} » ?`, L[k][0], L.filter((_, i) => i !== k), `${contra ? "On échange et on nie" : "On échange, sans nier"} : « ${L[k][0]} » ${contra ? "Elle est équivalente à l'implication de départ." : "Elle n'est pas équivalente à l'implication de départ : il faudrait la démontrer à part, ou la réfuter."}`, ["Faut-il échanger, nier, ou les deux ?"]);
    } },
    { niv: 1, nom: "Nécessaire ou suffisante", gen(r) {
      const a = r.ent(1, 5), b = a + r.ent(1, 4), m = r.ent(2, 4), k = r.ent(2, 4);
      const [P, Q_, v, c] = r.choix([
        [T`x>${a}`, T`x>${b}`, 0, T`$x>${b}$ entraîne $x>${a}$, mais $x=${b}$ vérifie $x>${a}$ sans vérifier $x>${b}$.`],
        [T`x>${b}`, T`x>${a}`, 1, T`$x>${b}$ entraîne $x>${a}$. Mais $x=${b}$ vérifie la seconde inégalité, pas la première.`],
        [T`x^2=${a * a}`, T`x=${a}`, 0, T`$x=${a}$ entraîne $x^2=${a * a}$, mais $x=-${a}$ vérifie aussi $x^2=${a * a}$.`],
        [T`x^2<${a * a}`, T`x<${a}`, 1, T`$x^2<${a * a}$ équivaut à $-${a}<x<${a}$, qui entraîne $x<${a}$. Mais $x=-${a + 1}$ vérifie $x<${a}$ sans vérifier $x^2<${a * a}$.`],
        [T`n\text{ est un multiple de }${m * k}`, T`n\text{ est un multiple de }${m}`, 1, T`Tout multiple de $${m * k}$ est un multiple de $${m}$. Mais $${m}$ n'est pas un multiple de $${m * k}$.`],
        [T`n^2\text{ est pair}`, T`n\text{ est pair}`, 2, T`$n$ et $n^2$ ont la même parité.`],
        [T`x>${a}`, T`x<${b}`, 3, T`$x=${b + 1}$ vérifie la première inégalité mais pas la seconde. $x=${a - 1}$ vérifie la seconde mais pas la première.`],
        [T`|x|\leqslant ${a}`, T`-${a}\leqslant x\leqslant ${a}`, 2, T`Ce sont deux écritures du même intervalle.`]
      ]);
      const R = ["Nécessaire, mais pas suffisante", "Suffisante, mais pas nécessaire", "Nécessaire et suffisante", "Ni nécessaire ni suffisante"], D = [T`Si la conclusion est vraie, la condition l'est-elle toujours ?`, T`Si la condition est vraie, la conclusion l'est-elle toujours ?`, "Une des deux implications est fausse : cherche un contre-exemple.", "Une au moins des deux implications est vraie : laquelle ?"];
      return { enonce: T`Pour ${/^n/.test(P) ? "l'entier $n$" : "le réel $x$"}, la condition « $${P}$ » est-elle nécessaire ou suffisante pour « $${Q_}$ » ?`, attendu: { type: "qcm", choix: R, valeur: v, erreurs: R.map((_, i) => i === v ? null : er(i, D[i])).filter(Boolean) }, indices: ["Écris les deux implications. Lesquelles sont vraies ?"], correction: `<strong>${R[v]}.</strong> ${c}` };
    } },
    { niv: 1, nom: "Remettre une démonstration dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Montrer que, pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair.`, l: [T`On démontre la contraposée : si $n$ est impair, alors $n^2$ est impair.`, T`Soit $n$ un entier impair : il existe un entier $k$ tel que $n=2k+1$.`, T`Alors $n^2=4k^2+4k+1=2(2k^2+2k)+1$.`, T`Comme $2k^2+2k$ est un entier, $n^2$ est impair.`, "La contraposée est vraie, donc l'implication de départ aussi."], x: [[T`Soit $n$ un entier pair : $n=2k$.`, "Partir de la conclusion, c'est démontrer la réciproque."]] },
        { e: T`Montrer que, pour tout entier $n$, $n(n+1)$ est pair.`, l: [T`Soit $n$ un entier. On distingue deux cas selon sa parité.`, T`Premier cas : $n$ est pair. Alors $n=2k$ et $n(n+1)=2\times k(2k+1)$ est pair.`, T`Second cas : $n$ est impair. Alors $n+1$ est pair.`, T`Dans ce cas, $n+1=2k$ et $n(n+1)=2\times nk$ est pair.`, T`Dans les deux cas, $n(n+1)$ est pair.`], x: [[T`Pour $n=1$, $n(n+1)=2$ est pair, donc c'est vrai pour tout $n$.`, "Un exemple ne démontre pas un « pour tout »."]] },
        { e: T`Soit $a\geqslant0$ tel que $a\leqslant\varepsilon$ pour tout $\varepsilon>0$. Montrer que $a=0$.`, l: [T`Supposons, par l'absurde, que $a\neq0$. Alors $a>0$.`, T`Posons $\varepsilon=\frac{a}{2}$, qui est strictement positif.`, T`L'hypothèse donne $a\leqslant\frac{a}{2}$.`, T`On divise par $a>0$ : $1\leqslant\frac12$, ce qui est faux.`, T`Donc $a=0$.`], x: [[T`Posons $\varepsilon=0$ : alors $a\leqslant0$.`, T`$\varepsilon$ doit être strictement positif.`]] },
        { e: T`Montrer que la somme d'un rationnel $r$ et d'un irrationnel $x$ est irrationnelle.`, l: [T`Supposons, par l'absurde, que $r+x$ soit rationnel.`, T`Alors $x=(r+x)-r$ est la différence de deux rationnels.`, T`Or la différence de deux rationnels est un rationnel.`, T`Donc $x$ serait rationnel : c'est une contradiction.`, T`Donc $r+x$ est irrationnel.`], x: [[T`Écrivons $x=\frac{p}{q}$ avec $p$ et $q$ entiers.`, T`$x$ est irrationnel : cette écriture n'existe pas.`]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Quel type de raisonnement reconnais-tu ? Par quelle phrase commence-t-il ?", "Quelle phrase conclut ?"]);
    } },
    { niv: 2, nom: "Équation et synthèse", gen(r) {
      const b = r.ent(-4, 4), k = r.ent(2, 5), x1 = b + k, a = k * k - x1, x2 = b + 1 - k;
      const g = `x${plus(-b)}`;
      return {
        enonce: T`Résous dans $\mathbb{R}$ l'équation $\sqrt{x${plus(a)}}=${g}$.`,
        attendu: { type: "solutions", valeur: String(x1), erreurs: [er(`${x1};${x2}`, T`As-tu fait la synthèse ? Remplace $x$ par $${x2}$ dans l'équation de départ.`), er(String(x2), T`Remplace $x$ par $${x2}$ : une racine carrée peut-elle être négative ?`)] },
        indices: ["Analyse : si $x$ est solution, que peux-tu faire des deux membres ?", "Synthèse : les nombres trouvés conviennent-ils tous ?"],
        correction: T`<strong>Analyse.</strong> Si $x$ est solution, en élevant au carré, $x${plus(a)}=(${g})^2$, soit $${texPoly({ 2: 1, 1: -(2 * b + 1), 0: b * b - a })}=0$. Donc $x=${x1}$ ou $x=${x2}$. <strong>Synthèse.</strong> Pour $x=${x1}$, les deux membres valent $${k}$. Pour $x=${x2}$, le membre de droite vaut $${1 - k}$, strictement négatif : il ne convient pas. La seule solution est $${x1}$.`
      };
    } },
    { niv: 2, nom: "Trouver une fonction par analyse", gen(r) {
      const a = r.choix([2, 3, -2, -3]), u = r.nz(-3, 3), v = r.nz(-3, 3), b = (1 - a) * u, c = (1 + a) * v;
      return {
        enonce: T`Une fonction $f:\mathbb{R}\to\mathbb{R}$ vérifie, pour tout réel $x$, $f(x)${a < 0 ? "-" : "+"}${Math.abs(a)}f(-x)=${affine(b, c)}$. Trouve $f(x)$.`,
        attendu: FN(affine(u, v), [er(affine(-u, v), T`Regarde le signe devant $x$ : vérifie avec $x=1$ et $x=-1$.`)], { lettre: "x", points: [-2, -1, 0, 1, 2, 3], prefixe: "f(x)=" }),
        indices: [T`L'égalité est vraie pour tout réel. Que donne-t-elle si tu remplaces $x$ par $-x$ ?`, T`Tu as deux équations. Quelles sont les deux inconnues ?`],
        correction: T`Avec $x$ puis $-x$ : $f(x)${a < 0 ? "-" : "+"}${Math.abs(a)}f(-x)=${affine(b, c)}$ et $f(-x)${a < 0 ? "-" : "+"}${Math.abs(a)}f(x)=${affine(-b, c)}$. On élimine $f(-x)$ : $${1 - a * a}f(x)=${affine((1 + a) * b, (1 - a) * c)}$, donc $f(x)=${affine(u, v)}$. Il reste à vérifier que cette fonction convient.`
      };
    } },
    { niv: 2, nom: "Partie paire, partie impaire", gen(r) {
      const a = r.nz(-4, 4), b = r.nz(-5, 5), c = r.nz(-4, 4), d = r.nz(-6, 6), k = r.ent(1, 3), pair = r.oui();
      const ex = k === 1 ? "x" : `${k}x`;
      const [f, g, h, dit] = r.choix([
        [texPoly({ 3: a, 2: b, 1: c, 0: d }), texPoly({ 2: b, 0: d }), texPoly({ 3: a, 1: c }), "On garde les puissances paires d'un côté, les impaires de l'autre."],
        [`e^{${ex}}`, T`\frac{e^{${ex}}+e^{-${ex}}}{2}`, T`\frac{e^{${ex}}-e^{-${ex}}}{2}`, "On applique les formules de l'analyse."],
        [`(x${plus(b)})^2`, `x^2+${b * b}`, `${2 * b}x`, T`On développe : $(x${plus(b)})^2=${texPoly({ 2: 1, 1: 2 * b, 0: b * b })}$.`]
      ]);
      return {
        enonce: T`La fonction $f:x\mapsto ${f}$ s'écrit d'une seule façon $f=g+h$ avec $g$ paire et $h$ impaire. Donne $${pair ? "g" : "h"}(x)$.`,
        attendu: FN(pair ? g : h, [er(pair ? h : g, pair ? "C'est la partie impaire." : "C'est la partie paire.")], { lettre: "x", points: [-2, -1.2, -.5, .7, 1.1, 1.6], prefixe: `${pair ? "g" : "h"}(x)=` }),
        indices: [T`Que valent $f(x)+f(-x)$ et $f(x)-f(-x)$ en fonction de $g$ et $h$ ?`],
        correction: T`$g(x)=\frac{f(x)+f(-x)}{2}=${g}$ et $h(x)=\frac{f(x)-f(-x)}{2}=${h}$. ${dit}`
      };
    } },
    { niv: 2, nom: "Où est la faute ?", gen(r) {
      const [e, l, k, c] = r.choix([
        [T`« Montrons que tous les réels sont égaux à leur opposé. »`, [T`Soit $x\in\mathbb{R}$.`, T`On a $x^2=(-x)^2$.`, T`Donc $x=-x$.`, T`Comme $x$ est quelconque, tout réel est égal à son opposé.`], 2, T`De $a^2=b^2$, on déduit $a=b$ <strong>ou</strong> $a=-b$. On a utilisé une réciproque fausse.`],
        [T`« Montrons que $1=2$. »`, [T`Soit $a=b$, avec $a\neq0$. Alors $a^2=ab$.`, T`Donc $a^2-b^2=ab-b^2$, soit $(a-b)(a+b)=b(a-b)$.`, T`On simplifie par $a-b$ : $a+b=b$.`, T`Avec $a=b$, $2b=b$, donc $2=1$.`], 2, T`$a-b=0$ : on ne peut pas simplifier par zéro.`],
        [T`« Résolvons $x+1=\sqrt{x+3}$. »`, [T`En élevant au carré : $x^2+2x+1=x+3$.`, T`Donc $x^2+x-2=0$.`, T`Les racines sont $1$ et $-2$.`, T`Les solutions de l'équation sont $1$ et $-2$.`], 3, T`Il manque la synthèse. Pour $x=-2$, le membre de gauche vaut $-1$ et celui de droite $1$ : seul $1$ convient.`],
        [T`« Montrons que $n^2+n$ est impair pour tout $n\in\mathbb{N}$. »`, [T`Soit $n\in\mathbb{N}$ tel que $n^2+n$ soit impair.`, T`Alors $(n+1)^2+(n+1)=n^2+n+2(n+1)$.`, T`C'est la somme d'un impair et d'un pair : c'est un impair.`, T`Par récurrence, $n^2+n$ est impair pour tout $n\in\mathbb{N}$.`], 3, T`L'hérédité est juste, mais il n'y a pas d'initialisation. D'ailleurs, pour $n=0$, on trouve $0$, qui est pair.`]
      ]);
      return { enonce: `${e} Quelle est la première étape fausse ?`, attendu: { type: "qcm", choix: l.map((t, i) => `${i + 1}. ${t}`), valeur: k, erreurs: l.map((_, i) => i === k ? null : er(i, i < k ? "Cette étape est correcte. Regarde plus loin." : "Il y a une faute avant.")).filter(Boolean) }, indices: ["Pour chaque étape, demande-toi quelle règle la justifie."], correction: `Étape ${k + 1}. ${c}` };
    } }
  ],
  rediger: [
    { id: "racine-combinaison", titre: T`Combinaisons de $1$ et de $\sqrt{2}$`, minutes: 20,
      enonce: T`On sait que $\sqrt{2}$ est irrationnel. On rappelle que la somme, la différence, le produit et le quotient (par un nombre non nul) de deux rationnels sont rationnels.<br>1. Soit $a$ et $b$ deux rationnels tels que $a+b\sqrt{2}=0$. Montrer que $a=b=0$.<br>2. Soit $a$, $b$, $c$, $d$ des rationnels tels que $a+b\sqrt{2}=c+d\sqrt{2}$. Montrer que $a=c$ et $b=d$.<br>3. Trouver les rationnels $a$ et $b$ tels que $(a+b\sqrt{2})^2=3+2\sqrt{2}$.`,
      indices: [T`Question 1 : que pourrais-tu écrire si $b$ n'était pas nul ?`, T`Question 2 : comment te ramener à la question 1 ?`, T`Question 3 : une fois le carré développé, que permet la question 2 ? Tes candidats conviennent-ils tous ?`],
      corrige: [
        T`<strong>1.</strong> Supposons, par l'absurde, $b\neq0$. Alors $\sqrt{2}=-\frac{a}{b}$ serait rationnel : impossible. Donc $b=0$, puis $a=0$.`,
        T`<strong>2.</strong> L'égalité s'écrit $(a-c)+(b-d)\sqrt{2}=0$, avec $a-c$ et $b-d$ rationnels. D'après la question 1, $a=c$ et $b=d$.`,
        T`<strong>3. Analyse.</strong> $(a+b\sqrt{2})^2=(a^2+2b^2)+2ab\sqrt{2}$. D'après la question 2, $a^2+2b^2=3$ et $ab=1$. Donc $a\neq0$, $b=\frac1a$ et $a^2+\frac{2}{a^2}=3$, soit $a^4-3a^2+2=0$. Avec $t=a^2$ : $t=1$ ou $t=2$. Comme $a$ est rationnel, $a^2=2$ est impossible. Donc $a=1$ et $b=1$, ou $a=-1$ et $b=-1$.`,
        T`<strong>Synthèse.</strong> $(1+\sqrt{2})^2=3+2\sqrt{2}$, et $(-1-\sqrt{2})^2$ est le même nombre. Les deux couples conviennent.`
      ],
      bareme: [[3, "Question 1 : je raisonne par l'absurde en supposant $b\\neq0$."], [2, "Question 2 : je me ramène à la question 1."], [2, T`Question 3 : j'identifie les deux égalités $a^2+2b^2=3$ et $ab=1$.`], [2, T`J'élimine $a^2=2$ parce que $a$ est rationnel.`], [1, "Je vérifie que les deux couples conviennent."]] },
    { id: "equation-fonctionnelle", titre: "Une équation dont l'inconnue est une fonction", minutes: 20,
      enonce: T`Déterminer toutes les fonctions $f:\mathbb{R}\to\mathbb{R}$ telles que, pour tous réels $x$ et $y$, $f(x)f(y)-f(xy)=x+y$.`,
      indices: [T`L'égalité est vraie pour toutes les valeurs de $x$ et $y$. Lesquelles la simplifient le plus ?`, T`Que donne $x=y=0$ ? Les deux valeurs trouvées pour $f(0)$ sont-elles possibles ?`, T`Que donne $y=0$ quand on connaît $f(0)$ ?`],
      corrige: [
        T`<strong>Analyse.</strong> Soit $f$ une fonction qui convient. Avec $x=y=0$ : $f(0)^2-f(0)=0$, donc $f(0)=0$ ou $f(0)=1$.`,
        T`Avec $y=0$ : pour tout $x$, $f(x)f(0)-f(0)=x$. Si $f(0)=0$, on obtient $0=x$ pour tout $x$ : impossible. Donc $f(0)=1$, et $f(x)=x+1$ pour tout $x$.`,
        T`<strong>Synthèse.</strong> Soit $f:x\mapsto x+1$. Pour tous $x$ et $y$, $f(x)f(y)-f(xy)=(x+1)(y+1)-(xy+1)=x+y$. Cette fonction convient.`,
        T`<strong>Conclusion.</strong> Il y a une seule solution : $x\mapsto x+1$.`
      ],
      bareme: [[1, "J'annonce une analyse-synthèse."], [2, T`J'obtiens les deux valeurs possibles de $f(0)$.`], [2, T`J'élimine $f(0)=0$ avec un argument.`], [2, T`Je trouve $f(x)=x+1$.`], [2, "Je fais la synthèse par le calcul."], [1, "Je conclus sur l'ensemble des solutions."]] }
  ]
},
/* ================================================================== 1.3 */
"recurrences": {
  exos: [
    { niv: 1, nom: "Ce qu'on ajoute au rang suivant", gen(r) {
      const a = r.ent(2, 5), b = r.nz(-1, 4), q = r.ent(2, 5);
      const [S, v, e, c] = r.choix([
        [T`\sum_{k=1}^{n}(${poly(a, b, "k")})`, poly(a, a + b), [er(poly(a, b), T`C'est le terme de rang $n$ : il est déjà dans $S_n$.`), er(poly(a, b + 1), T`Remplace $k$ par $n+1$ dans <strong>toute</strong> l'expression.`)], T`Le terme de rang $n+1$ est $${a}(n+1)${plus(b)}=${poly(a, a + b)}$.`],
        [T`\sum_{k=0}^{n}${q}^k`, `${q}^{n+1}`, [er(`${q}^n`, T`C'est le terme de rang $n$ : il est déjà dans $S_n$.`)], T`Le terme de rang $n+1$ est $${q}^{n+1}$.`],
        [T`\sum_{k=1}^{2n}k`, "4n+3", [er("2n+1", T`La somme $S_{n+1}$ va jusqu'à $2n+2$ : il y a deux termes de plus.`), er("2n+2", T`La somme $S_{n+1}$ va jusqu'à $2n+2$ : quels sont les deux termes de plus ?`), er("n+1", T`Jusqu'où va la somme $S_{n+1}$ ? Remplace $n$ par $n+1$ dans $2n$.`)], T`$S_{n+1}$ va jusqu'à $2(n+1)=2n+2$. On ajoute $(2n+1)+(2n+2)=4n+3$.`],
        [T`\sum_{k=1}^{n}k\times k!`, T`(n+1)\times(n+1)!`, [er(T`n\times n!`, T`C'est le terme de rang $n$ : il est déjà dans $S_n$.`)], T`Le terme de rang $n+1$ est $(n+1)\times(n+1)!$.`]
      ]);
      return {
        enonce: T`On pose $S_n=${S}$. Pour l'hérédité, on écrit $S_{n+1}=S_n+\ldots$ Que faut-il ajouter ?`,
        attendu: FN(v, e, { prefixe: "S_{n+1}-S_n=" }), indices: [T`Quels termes sont dans $S_{n+1}$ et pas dans $S_n$ ?`], correction: c
      };
    } },
    { niv: 1, nom: "Conjecturer une formule", gen(r) {
      const [S, v, t, e] = r.choix([
        [T`\sum_{k=1}^{n}(2k-1)`, "n^2", "1$, $4$, $9$, $16", []],
        [T`\sum_{k=0}^{n}2^k`, "2^{n+1}-1", "1$, $3$, $7$, $15", [er("2^n-1", T`Vérifie pour $n=0$ et pour $n=1$.`)]],
        [T`\sum_{k=1}^{n}\frac{1}{k(k+1)}`, T`\frac{n}{n+1}`, T`\frac12$, $\frac23$, $\frac34$, $\frac45`, [er(T`\frac{1}{n+1}`, T`Vérifie pour $n=2$.`)]],
        [T`\sum_{k=1}^{n}k\times k!`, "(n+1)!-1", "1$, $5$, $23$, $119", [er("n!-1", T`Vérifie pour $n=1$.`), er("(n+1)!", T`Compare avec $2$, $6$, $24$, $120$ : quel est l'écart ?`)]],
        [T`\sum_{k=1}^{n}k^3`, T`\frac{n^2(n+1)^2}{4}`, "1$, $9$, $36$, $100", []]
      ]), d = /k=0/.test(S) ? "0$, $1$, $2$, $3" : "1$, $2$, $3$, $4";
      return {
        enonce: T`Calcule $S_n=${S}$ pour $n=${d}$, puis conjecture une formule simple en fonction de $n$.`,
        attendu: FN(v, e, { prefixe: "S_n=", points: [1, 2, 3, 4, 5] }), indices: ["Reconnais-tu des nombres proches des valeurs trouvées : carrés, puissances de 2, factorielles ?"],
        correction: T`Les premières valeurs sont $${t}$. On conjecture $S_n=${v}$. Il reste à le démontrer par récurrence : c'est un bon exercice à rédiger.`
      };
    } },
    { niv: 1, nom: "Quelle récurrence ?", gen(r) {
      const a = r.ent(2, 5), b = r.ent(2, 5);
      const L = ["Simple", "Double", "Forte"];
      const [t, k, c] = r.choix([
        [T`$u_0=1$ et $u_{n+1}=${a}u_n+${b}$. On veut montrer $u_n\geqslant0$.`, 0, T`$u_{n+1}$ ne dépend que de $u_n$.`],
        [T`$u_0=1$, $u_1=${a}$ et $u_{n+2}=${a}u_{n+1}+${b}u_n$. On veut montrer $u_n>0$.`, 1, T`$u_{n+2}$ dépend des deux termes précédents.`],
        [T`$u_0=1$ et $u_{n+1}=u_0+u_1+\cdots+u_n$. On veut montrer $u_n\leqslant2^n$.`, 2, T`$u_{n+1}$ dépend de tous les termes précédents.`],
        [T`On veut montrer que tout entier $n\geqslant2$ admet un diviseur premier. Si $n+1$ n'est pas premier, il s'écrit $ab$ avec $2\leqslant a\leqslant n$.`, 2, T`On utilise la propriété au rang $a$, qu'on ne connaît pas d'avance.`],
        [T`On veut montrer $\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}$.`, 0, T`La somme au rang $n+1$ s'obtient à partir de la somme au rang $n$.`],
        [T`$F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. On veut montrer $F_n<2^n$.`, 1, T`$F_{n+2}$ dépend des deux termes précédents.`]
      ]);
      return { enonce: `${t} Quelle récurrence est la mieux adaptée ?`, attendu: { type: "qcm", choix: L, valeur: k, erreurs: L.map((_, i) => i === k ? null : er(i, ["Le rang précédent suffit-il pour passer au suivant ?", "De combien de rangs précédents a-t-on besoin ?", "Une récurrence forte marcherait aussi, mais a-t-on vraiment besoin de tous les rangs ?"][i])).filter(Boolean) }, indices: ["De quels rangs précédents a-t-on besoin pour l'hérédité ?"], correction: `<strong>${L[k]}.</strong> ${c}` };
    } },
    { niv: 1, nom: "Combien de rangs vérifier ?", gen(r) {
      const [a, b] = r.choix([[3, 5], [4, 5], [3, 7], [5, 6], [4, 7], [5, 7], [3, 8]]), n0 = (a - 1) * (b - 1);
      return {
        enonce: T`On veut montrer que toute somme $n\geqslant ${n0}$ se paie avec des pièces de $${a}$ et de $${b}$. L'hérédité est simple : si $n$ se paie, alors $n+${a}$ aussi. Combien de valeurs consécutives faut-il vérifier à la main pour que cela suffise ?`,
        attendu: NB(a, [er("1", T`Avec la seule valeur $${n0}$, on obtient $${n0 + a}$, $${n0 + 2 * a}$… Que dire de $${n0 + 1}$ ?`), er("2", T`Avec deux valeurs, on obtient $${n0}$, $${n0 + 1}$, $${n0 + a}$, $${n0 + a + 1}$… Que dire de $${n0 + 2}$ ?`), er(String(b), T`L'hérédité avance de $${a}$ en $${a}$, pas de $${b}$ en $${b}$.`)]),
        indices: [T`À partir d'une seule valeur, lesquelles obtiens-tu en ajoutant $${a}$ autant de fois qu'on veut ?`],
        correction: T`L'hérédité fait avancer de $${a}$ : il faut $${a}$ valeurs de départ consécutives, de $${n0}$ à $${n0 + a - 1}$. Toutes les suivantes s'obtiennent en ajoutant des pièces de $${a}$.`
      };
    } },
    { niv: 2, nom: "La plus grande somme impossible", gen(r) {
      const [a, b] = r.choix([[3, 5], [4, 5], [3, 7], [4, 7], [5, 6], [5, 7], [3, 8], [3, 10], [4, 9]]), v = a * b - a - b;
      return {
        enonce: T`Avec des pièces de $${a}$ et de $${b}$, quelle est la plus grande somme entière qu'on ne peut pas payer exactement ?`,
        attendu: NB(v, [er(String(v + 1), T`$${v + 1}$ est la première somme à partir de laquelle tout se paie. On demande la dernière qui échoue.`)]),
        indices: [T`Liste les sommes possibles dans l'ordre. Quand obtiens-tu $${a}$ valeurs consécutives ?`],
        correction: T`$${v}$ ne se paie pas : en retirant $0$, $1$, $2$… pièces de $${b}$, on ne trouve jamais un multiple positif de $${a}$. À partir de $${v + 1}$, on trouve $${a}$ sommes consécutives possibles, donc toutes les suivantes en ajoutant des pièces de $${a}$.`
      };
    } },
    { niv: 2, nom: "À partir de quel rang ?", gen(r) {
      const a = r.choix([5, 10, 20, 50, 100]), b = r.choix([2, 3, 4]);
      const [t, f, dit] = r.choix([[T`2^n\geqslant ${a}n`, n => 2 ** n >= a * n, "2^n"], [T`n!\geqslant ${b}^n`, n => { let x = 1; for (let i = 2; i <= n; i++) x *= i; return x >= b ** n; }, "n!"], [T`2^n\geqslant n^2`, n => 2 ** n >= n * n, "2^n"], [T`3^n\geqslant ${a}n^2`, n => 3 ** n >= a * n * n, "3^n"]]);
      let n0 = 0; for (let n = 1; n < 40; n++) if (!f(n)) n0 = n; n0++;
      return {
        enonce: T`Quel est le plus petit entier $n_0\geqslant1$ tel que $${t}$ pour <strong>tout</strong> $n\geqslant n_0$ ?`,
        attendu: NB(n0, f(1) && n0 > 1 ? [er("1", T`L'inégalité est vraie pour $n=1$, mais elle redevient fausse plus loin. Teste les rangs suivants.`)] : [er(String(n0 - 1), T`Pour $n=${n0 - 1}$, l'inégalité est fausse : vérifie le calcul.`)], { prefixe: "n_0=" }),
        indices: [T`Pour quels rangs l'inégalité est-elle fausse ? Lequel est le dernier ?`],
        correction: T`L'inégalité est fausse pour $n=${n0 - 1}$ et vraie pour $n=${n0}$. L'hérédité fonctionne à partir de ce rang : c'est là qu'on place l'initialisation. $n_0=${n0}$.`
      };
    } },
    { niv: 2, nom: "Choisir la bonne majoration", gen(r) {
      const a = r.ent(1, 3), b = r.ent(1, 4), L = [[3, 2], [2, 1], [5, 2], [3, 1], [7, 2], [4, 1], [9, 2]].map(([n, d]) => Q(n, d));
      const ok = q => q.n * q.n >= (a * q.n + b * q.d) * q.d;           // q² ≥ a q + b
      const i = L.findIndex(ok), l = L.slice(Math.max(0, (i < 0 ? 6 : i) - 2), Math.max(0, (i < 0 ? 6 : i) - 2) + 4);
      const calc = q => T`$${texQ(qMul(q, q))}${ok(q) ? T`\geqslant` : "<"}${texQ(qAdd(qMul(Q(a), q), Q(b)))}$`;
      const rel = `${a === 1 ? "" : a}u_{n+1}+${b === 1 ? "" : b}u_n`;
      return plusieurs(r, T`Une suite positive vérifie $u_{n+2}=${rel}$. On veut montrer par récurrence double que $u_n\leqslant q^n$. L'hérédité marche si $q^2\geqslant ${a === 1 ? "" : a}q+${b}$. Coche toutes les valeurs de $q$ qui conviennent.`,
        l.map(q => [T`$q=${texQ(q)}$`, ok(q), T`Pour $q=${texQ(q)}$ : ${calc(q)}.`]), `${l.map(q => T`Pour $q=${texQ(q)}$ : ${calc(q)}`).join(". ")}. L'hérédité s'écrit alors $u_{n+2}\\leqslant ${a === 1 ? "" : a}q^{n+1}+${b === 1 ? "" : b}q^n=q^n(${a === 1 ? "" : a}q+${b})\\leqslant q^{n+2}$.`, [T`Calcule $q^2$ et $${a === 1 ? "" : a}q+${b}$ pour chaque valeur.`]);
    } },
    { niv: 2, nom: "Remettre une récurrence dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`$F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$. Montrer que $F_n<2^n$ pour tout $n\in\mathbb{N}$.`, l: [T`$F_0=0<2^0$ et $F_1=1<2^1$ : la propriété est vraie aux rangs $0$ et $1$.`, T`Soit $n\in\mathbb{N}$ tel que $F_n<2^n$ et $F_{n+1}<2^{n+1}$.`, T`Alors $F_{n+2}=F_{n+1}+F_n<2^{n+1}+2^n$.`, T`Or $2^{n+1}+2^n=3\times2^n<4\times2^n=2^{n+2}$.`, T`Donc $F_{n+2}<2^{n+2}$ : par récurrence double, la propriété est vraie pour tout $n\in\mathbb{N}$.`], x: [[T`Supposons que $F_n<2^n$ pour tout $n\in\mathbb{N}$.`, "Ce serait supposer ce qu'on veut démontrer."]] },
        { e: T`Montrer que tout entier $n\geqslant2$ admet un diviseur premier.`, l: [T`$2$ est un nombre premier qui divise $2$ : la propriété est vraie au rang $2$.`, T`Soit $n\geqslant2$. Supposons la propriété vraie pour tous les entiers de $2$ à $n$.`, T`Si $n+1$ est premier, il est son propre diviseur premier.`, T`Sinon, $n+1=ab$ avec $2\leqslant a\leqslant n$, et $a$ admet un diviseur premier $p$ d'après l'hypothèse.`, T`$p$ divise $a$ et $a$ divise $n+1$, donc $p$ divise $n+1$ : la récurrence forte est terminée.`], x: [[T`$n$ admet un diviseur premier $p$, donc $p$ divise $n+1$.`, T`Un diviseur de $n$ ne divise pas $n+1$ (sauf $1$).`]] },
        { e: T`Montrer que $4^n-1$ est un multiple de $3$ pour tout $n\in\mathbb{N}$.`, l: [T`$4^0-1=0$ est un multiple de $3$ : la propriété est vraie au rang $0$.`, T`Soit $n\in\mathbb{N}$ tel que $4^n-1$ soit un multiple de $3$ : il existe un entier $k$ tel que $4^n=3k+1$.`, T`Alors $4^{n+1}-1=4(3k+1)-1$.`, T`Donc $4^{n+1}-1=12k+3=3(4k+1)$ est un multiple de $3$.`, T`Par récurrence, la propriété est vraie pour tout $n\in\mathbb{N}$.`], x: [[T`$4^{n+1}-1=(4^n-1)+1$.`, T`$4^{n+1}=4\times4^n$, et non $4^n+1$.`]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Quelle phrase fait l'initialisation ? Laquelle pose l'hypothèse de récurrence ?"]);
    } }
  ],
  rediger: [
    { id: "fibonacci", titre: "Deux identités sur la suite de Fibonacci", minutes: 25,
      enonce: T`Soit $F_0=0$, $F_1=1$ et $F_{n+2}=F_{n+1}+F_n$ pour tout $n\in\mathbb{N}$.<br>1. Montrer que $\sum_{k=0}^{n}F_k=F_{n+2}-1$ pour tout $n\in\mathbb{N}$.<br>2. Montrer que $F_{n-1}F_{n+1}-F_n^2=(-1)^n$ pour tout $n\in\mathbb{N}^*$.<br>3. En déduire que $\frac{F_{n+1}}{F_n}-\frac{F_n}{F_{n-1}}$ tend vers $0$. On pourra admettre que $F_n\to+\infty$.`,
      indices: [T`Question 1 : quel terme ajoutes-tu pour passer de $n$ à $n+1$ ?`, T`Question 2 : une récurrence simple suffit. Dans $F_nF_{n+2}-F_{n+1}^2$, lequel des facteurs peux-tu remplacer ?`, T`Question 3 : réduis au même dénominateur.`],
      corrige: [
        T`<strong>1.</strong> Pour $n=0$ : $F_0=0$ et $F_2-1=0$. Soit $n\in\mathbb{N}$ tel que la formule soit vraie. Alors $\sum_{k=0}^{n+1}F_k=F_{n+2}-1+F_{n+1}=F_{n+3}-1$. La formule est vraie pour tout $n$.`,
        T`<strong>2.</strong> Pour $n=1$ : $F_0F_2-F_1^2=0-1=-1$, et $(-1)^n=-1$. Soit $n\geqslant1$ tel que la formule soit vraie. Alors $F_nF_{n+2}-F_{n+1}^2=F_n(F_{n+1}+F_n)-F_{n+1}^2=F_n^2+F_{n+1}(F_n-F_{n+1})$. Or $F_n-F_{n+1}=-F_{n-1}$. On obtient $F_n^2-F_{n-1}F_{n+1}=-(-1)^n=(-1)^{n+1}$.`,
        T`<strong>3.</strong> Pour $n\geqslant2$, $\frac{F_{n+1}}{F_n}-\frac{F_n}{F_{n-1}}=\frac{F_{n-1}F_{n+1}-F_n^2}{F_nF_{n-1}}=\frac{(-1)^n}{F_nF_{n-1}}$. Comme $F_nF_{n-1}\to+\infty$, cette différence tend vers $0$.`
      ],
      bareme: [[1, "Question 1 : initialisation."], [2, "Question 1 : hérédité."], [1, "Question 2 : initialisation au bon rang."], [3, T`Question 2 : je remplace $F_{n+2}$ et je retrouve l'hypothèse.`], [2, "Question 3 : je réduis au même dénominateur et j'utilise la question 2."], [1, "Je conclus avec la limite du dénominateur."]] },
    { id: "puissances-deux", titre: "Tout entier est une somme de puissances de 2", minutes: 20,
      enonce: T`Montrer que tout entier $n\geqslant1$ s'écrit comme une somme de puissances de $2$ deux à deux distinctes. Par exemple, $13=2^3+2^2+2^0$. On acceptera les sommes à un seul terme.`,
      indices: [T`Pour $n+1$, quelle puissance de $2$ est naturelle à retirer en premier ?`, T`Soit $2^k$ la plus grande puissance de $2$ inférieure ou égale à $n+1$. Que peux-tu dire du reste $n+1-2^k$ ?`, T`Pourquoi le reste ne contient-il pas $2^k$ ?`],
      corrige: [
        T`<strong>Initialisation.</strong> $1=2^0$.`,
        T`<strong>Hérédité.</strong> Soit $n\geqslant1$. Supposons la propriété vraie pour tous les entiers de $1$ à $n$. Soit $2^k$ la plus grande puissance de $2$ telle que $2^k\leqslant n+1$. Alors $n+1<2^{k+1}$. Posons $r=n+1-2^k$ : $0\leqslant r<2^k$.`,
        T`Si $r=0$, $n+1=2^k$ convient. Sinon $1\leqslant r\leqslant n$, car $2^k\geqslant1$. D'après l'hypothèse, $r$ est une somme de puissances de $2$ distinctes. Comme $r<2^k$, aucune d'elles n'est égale à $2^k$. Donc $n+1=2^k+r$ est une somme de puissances de $2$ distinctes.`,
        T`<strong>Conclusion.</strong> Par récurrence forte, la propriété est vraie pour tout $n\geqslant1$.`
      ],
      bareme: [[1, "J'annonce une récurrence forte et je l'initialise."], [2, "Je pose correctement l'hypothèse pour tous les rangs jusqu'à $n$."], [2, T`J'introduis la plus grande puissance de $2$ inférieure ou égale à $n+1$.`], [2, "J'applique l'hypothèse au reste, en vérifiant qu'il est dans le bon intervalle."], [2, "Je justifie que les puissances sont distinctes."], [1, "Je conclus."]] }
  ]
},
/* ================================================================== 1.4 */
"ensembles": {
  exos: [
    { niv: 1, nom: "Opérations sur deux ensembles", gen(r) {
      const n = r.ent(8, 10), A = tirerEns(r, n, r.ent(4, 5)), B0 = tirerEns(r, n, r.ent(4, 5)), B = B0.some(x => A.includes(x)) && B0.some(x => !A.includes(x)) && A.some(x => !B0.includes(x)) ? B0 : [A[0], A[1], ...Array.from({ length: n }, (_, i) => i + 1).filter(x => !A.includes(x)).slice(0, 2)].sort((x, y) => x - y);
      const E = Array.from({ length: n }, (_, i) => i + 1), O = {
        [T`A\cap B`]: E.filter(x => A.includes(x) && B.includes(x)), [T`A\cup B`]: E.filter(x => A.includes(x) || B.includes(x)), [T`A\setminus B`]: E.filter(x => A.includes(x) && !B.includes(x)),
        [T`\overline{A}\cap B`]: E.filter(x => !A.includes(x) && B.includes(x)), [T`\overline{A\cap B}`]: E.filter(x => !(A.includes(x) && B.includes(x))), [T`\overline{A}\cup B`]: E.filter(x => !A.includes(x) || B.includes(x))
      }, k = r.choix(Object.keys(O)), conf = { [T`A\cap B`]: [T`A\cup B`, "C'est la réunion. L'intersection demande d'être dans les deux."], [T`A\cup B`]: [T`A\cap B`, "C'est l'intersection. La réunion demande d'être dans l'un au moins."], [T`A\setminus B`]: [T`\overline{A}\cap B`, T`C'est $B\setminus A$.`], [T`\overline{A}\cap B`]: [T`A\setminus B`, T`C'est $A\setminus B$.`] }[k];
      return {
        enonce: T`Dans $E=\{1\,;\,2\,;\,\ldots\,;\,${n}\}$, on donne $A=${accol(A)}$ et $B=${accol(B)}$. Donne les éléments de $${k}$.`,
        attendu: ENS(O[k], k + "=", conf ? [er(O[conf[0]].join(";"), conf[1])] : []), indices: ["Passe en revue les éléments de $E$ un par un : vérifient-ils la condition ?"],
        correction: T`$${k}=${accol(O[k])}$.`
      };
    } },
    { niv: 1, nom: "Appartient ou est inclus", gen(r) {
      const [a, b, c] = tirerEns(r, 9, 3), E = accol([a, b, c]);
      const L = r.melange([
        [T`$${a}\in E$`, true, ""], [T`$\{${b}\}\subset E$`, true, ""], [T`$\{${a}\}\in E$`, false, T`Les éléments de $E$ sont des nombres, pas des ensembles.`], [T`$${c}\subset E$`, false, T`$${c}$ est un élément, pas une partie.`],
        [T`$\varnothing\subset E$`, true, ""], [T`$\varnothing\in E$`, false, T`L'ensemble vide est une partie de $E$, pas un de ses éléments.`], [T`$\{${a}\,;\,${c}\}\in\mathcal{P}(E)$`, true, ""], [T`$${a}\in\mathcal{P}(E)$`, false, T`Les éléments de $\mathcal{P}(E)$ sont des parties de $E$.`], [T`$\{\{${b}\}\}\subset\mathcal{P}(E)$`, true, ""]
      ]), v = [...L.filter(x => x[1]).slice(0, 2 + (r.oui() ? 1 : 0)), ...L.filter(x => !x[1]).slice(0, 2)];
      return plusieurs(r, T`Soit $E=${E}$. Coche toutes les phrases vraies.`, v, `Vraies : ${v.filter(x => x[1]).map(x => x[0]).join(" ; ")}. Fausses : ${v.filter(x => !x[1]).map(x => `${x[0]} (${x[2].replace(/\.$/, "")})`).join(" ; ")}.`, [T`À gauche du signe, est-ce un élément ou un ensemble ? Quels sont les éléments de l'ensemble de droite ?`]);
    } },
    { niv: 1, nom: "Compter des parties", gen(r) {
      const n = r.ent(4, 7), p = r.ent(2, 5);
      const [t, v, e, c] = r.choix([
        [T`Un ensemble $E$ a $${n}$ éléments. Combien a-t-il de parties ?`, 2 ** n, [er(String(n), T`C'est le nombre d'éléments, donc de parties à un seul élément.`), ...(n * n === 2 ** n ? [] : [er(String(n * n), T`Pour chaque élément, il y a deux choix : le prendre ou non.`)]), er(String(2 ** n - 1), "Tu as oublié l'ensemble vide, ou $E$ lui-même.")], T`Pour chaque élément, deux choix : $2^{${n}}=${2 ** n}$.`],
        [T`Un ensemble $E$ a $${n}$ éléments et $a\in E$. Combien de parties de $E$ contiennent $a$ ?`, 2 ** (n - 1), [er(String(2 ** n), T`C'est le nombre total de parties. Le choix de $a$ est imposé.`)], T`$a$ est imposé. Il reste $${n - 1}$ éléments à prendre ou non : $2^{${n - 1}}=${2 ** (n - 1)}$.`],
        [T`$E$ a $${n}$ éléments et $F$ en a $${p}$. Combien $E\times F$ a-t-il d'éléments ?`, n * p, [er(String(n + p), T`Un élément de $E\times F$ est un couple : combien de choix pour chaque coordonnée ?`)], T`$${n}$ choix pour la première coordonnée, $${p}$ pour la seconde : $${n * p}$ couples.`],
        [T`Un ensemble $E$ a $${n}$ éléments. Combien de parties de $E$ ont au moins deux éléments ?`, 2 ** n - n - 1, [er(String(2 ** n - n), "N'oublie pas l'ensemble vide."), er(String(2 ** n - 1), T`Il faut aussi retirer les parties à un seul élément.`)], T`On retire du total l'ensemble vide et les $${n}$ parties à un élément : $${2 ** n}-1-${n}=${2 ** n - n - 1}$.`]
      ]);
      return { enonce: t, attendu: NB(v, e), indices: ["Pour fabriquer une partie, que décide-t-on pour chaque élément ?"], correction: c };
    } },
    { niv: 1, nom: "Avec des intervalles", gen(r) {
      const a = r.ent(-6, -1), c = r.ent(a + 1, 2), b = r.ent(c + 1, 6), d = b + r.ent(1, 4), o = r.ent(0, 2);
      const A = T`[${a}\,;\,${b}]`, B = T`]${c}\,;\,${d}[`;
      const [op, v, e, dit] = [
        [T`A\cap B`, [c, b, true, false], [er(interv(a, d, false, true), "C'est la réunion.")], T`Il faut $${c}<x$ et $x\leqslant ${b}$.`],
        [T`A\cup B`, [a, d, false, true], [er(interv(c, b, true, false), "C'est l'intersection.")], T`Il faut $x\geqslant ${a}$ et $x<${d}$ : les deux intervalles se chevauchent.`],
        [T`A\setminus B`, [a, c, false, false], [er(interv(a, c, false, true), T`$${c}$ est-il dans $B$ ? Regarde le crochet.`)], T`On retire à $A$ les réels strictement plus grands que $${c}$. Comme $${c}\notin B$, $${c}$ reste.`]
      ][o];
      return { enonce: T`Soit $A=${A}$ et $B=${B}$. Détermine $${op}$.`, attendu: INT(...v, op + "=", e), indices: ["Dessine les deux intervalles sur un même axe.", "Les bornes sont-elles comprises ?"], correction: T`${dit} $${op}=${texIntervalle(interv(...v))}$.` };
    } },
    { niv: 2, nom: "La même zone, autrement", gen(r) {
      const L = [
        [T`A\setminus(B\cup C)`, T`(A\setminus B)\cap(A\setminus C)`, [T`(A\setminus B)\cup(A\setminus C)`, T`(A\setminus B)\cup C`, T`A\setminus(B\cap C)`]],
        [T`A\setminus(B\cap C)`, T`(A\setminus B)\cup(A\setminus C)`, [T`(A\setminus B)\cap(A\setminus C)`, T`(A\setminus B)\cap C`, T`A\setminus(B\cup C)`]],
        [T`\overline{A\setminus B}`, T`\overline{A}\cup B`, [T`\overline{A}\cap B`, T`\overline{A}\setminus\overline{B}`, T`\overline{A}\cup\overline{B}`]],
        [T`(A\cup B)\setminus(A\cap B)`, T`(A\setminus B)\cup(B\setminus A)`, [T`A\cup B`, T`(A\setminus B)\cap(B\setminus A)`, T`\overline{A\cap B}`]],
        [T`(A\cup B)\cap(A\cup\overline{B})`, "A", ["B", T`A\cap B`, T`A\cup B`]],
        [T`\overline{\overline{A}\cup B}`, T`A\setminus B`, [T`B\setminus A`, T`A\cap B`, T`\overline{A}\cap\overline{B}`]]
      ];
      const [q, b, f] = r.choix(L);
      return choixMultiple(r, T`Quel ensemble est toujours égal à $${q}$ ?`, `$${b}$`, f.map(x => [`$${x}$`, "Teste avec un élément placé dans une zone précise : par exemple dans $A$ mais pas dans $B$."]), T`On suit un élément $x$, en traduisant $\setminus$, $\cap$, $\cup$ et le complémentaire par « et non », « et », « ou », « non ». On obtient $${q}=${b}$.`, [T`Un élément $x$ est dans cet ensemble si et seulement si… Écris la phrase avec « et », « ou », « non ».`]);
    } },
    { niv: 2, nom: "Avec des fonctions indicatrices", gen(r) {
      const L = [[T`A\setminus B`, "a(1-b)", ["a-b", "a(b-1)", "b(1-a)"]], [T`A\cup B`, "a+b-ab", ["a+b", "ab", "a+b-2ab"]], [T`\overline{A\cap B}`, "1-ab", ["(1-a)(1-b)", "1-a-b", "a+b-ab"]], [T`\overline{A\cup B}`, "(1-a)(1-b)", ["1-ab", "1-a-b", "2-a-b"]], [T`(A\setminus B)\cup(B\setminus A)`, "a+b-2ab", ["a+b-ab", "a-b", "a+b"]], [T`\overline{A}\cup B`, "1-a+ab", ["1-a+b", "(1-a)b", "1-ab"]]];
      const [e, b, f] = r.choix(L);
      return choixMultiple(r, T`On note $a=1_A$ et $b=1_B$. Quelle est l'indicatrice de $${e}$ ?`, `$${b}$`, f.map(x => [`$${x}$`, T`Teste les quatre cas : $a$ et $b$ valent $0$ ou $1$.`]), T`On vérifie sur les quatre cas : $${b}$ vaut $1$ exactement quand $x\in ${e}$. Rappel : le produit traduit « et », $1-a$ traduit « non ».`, [T`Que vaut l'indicatrice si $x$ est dans $A$ et dans $B$ ? dans $A$ seulement ?`]);
    } },
    { niv: 2, nom: "Compter une intersection", gen(r) {
      const x = r.ent(4, 15), a = x + r.ent(5, 20), b = x + r.ent(5, 20), z = r.ent(2, 12), n = a + b - x + z;
      return {
        enonce: T`Dans une promotion de $${n}$ étudiants, $${a}$ font de l'anglais renforcé, $${b}$ font de l'informatique, et $${z}$ ne font ni l'un ni l'autre. Combien font les deux ?`,
        attendu: NB(x, [er(String(a + b - n), T`Les $${z}$ étudiants qui ne font ni l'un ni l'autre ne sont pas dans la réunion.`)]),
        indices: ["Combien d'étudiants font au moins une des deux activités ?", T`Dans $${a}+${b}$, qui est compté deux fois ?`],
        correction: T`La réunion a $${n}-${z}=${n - z}$ éléments. Dans $${a}+${b}=${a + b}$, ceux qui font les deux sont comptés deux fois : il y en a $${a + b}-${n - z}=${x}$.`
      };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Si $A\cup B=A\cup C$, alors $B=C$.`, false, T`Prends $A=\{1\}$, $B=\{1\}$ et $C=\varnothing$.`],
      [T`Si $A\cap B=A\cup B$, alors $A=B$.`, true, T`$A\subset A\cup B=A\cap B\subset B$, et de même $B\subset A$.`],
      [T`$\mathcal{P}(A\cap B)=\mathcal{P}(A)\cap\mathcal{P}(B)$`, true, T`$X\subset A\cap B$ équivaut à $X\subset A$ et $X\subset B$.`],
      [T`$\mathcal{P}(A\cup B)=\mathcal{P}(A)\cup\mathcal{P}(B)$`, false, T`Avec $A=\{1\}$ et $B=\{2\}$, $\{1\,;\,2\}$ est une partie de $A\cup B$, mais ni de $A$ ni de $B$.`],
      [T`$A\setminus B=\varnothing$ si et seulement si $A\subset B$.`, true, T`$A\setminus B$ est vide quand aucun élément de $A$ n'est en dehors de $B$.`],
      [T`$(A\setminus B)\setminus C=A\setminus(B\setminus C)$`, false, T`Avec $A=B=C=\{1\}$ : à gauche $\varnothing$, à droite $\{1\}$.`],
      [T`Si $A\subset B$, alors $\overline{B}\subset\overline{A}$.`, true, T`C'est la contraposée : si $x\notin B$, alors $x\notin A$.`],
      [T`Si $A\cap B=\varnothing$ et $B\cap C=\varnothing$, alors $A\cap C=\varnothing$.`, false, T`Prends $A=C=\{1\}$ et $B=\{2\}$.`]
    ], { faux: "Cherche un contre-exemple avec des ensembles à un ou deux éléments.", indice: "Fais un dessin avec deux ou trois patates, puis teste avec de tout petits ensembles." }) }
  ],
  rediger: [
    { id: "simplifier", titre: "Quand a-t-on le droit de simplifier ?", minutes: 20,
      enonce: T`Soit $A$, $B$ et $C$ trois parties d'un ensemble $E$.<br>1. Donner un exemple où $A\cup B=A\cup C$ et $B\neq C$, puis un exemple où $A\cap B=A\cap C$ et $B\neq C$.<br>2. On suppose que $A\cup B=A\cup C$ <strong>et</strong> $A\cap B=A\cap C$. Montrer que $B=C$.`,
      indices: ["Question 1 : des ensembles à un élément suffisent.", T`Question 2 : pour montrer $B\subset C$, par quelle phrase commencer ?`, T`L'élément $x$ de $B$ est-il dans $A$ ? Peut-être, peut-être pas : que faire dans ce cas ?`],
      corrige: [
        T`<strong>1.</strong> Avec $A=\{1\}$, $B=\{1\}$ et $C=\varnothing$ : $A\cup B=A\cup C=\{1\}$. Avec $A=\varnothing$, $B=\{1\}$ et $C=\varnothing$ : $A\cap B=A\cap C=\varnothing$.`,
        T`<strong>2.</strong> Montrons $B\subset C$. Soit $x\in B$. <strong>Premier cas :</strong> $x\in A$. Alors $x\in A\cap B=A\cap C$, donc $x\in C$.`,
        T`<strong>Second cas :</strong> $x\notin A$. Comme $x\in A\cup B=A\cup C$, $x$ est dans $A$ ou dans $C$. Il n'est pas dans $A$, donc $x\in C$.`,
        T`Dans les deux cas $x\in C$, donc $B\subset C$. $B$ et $C$ jouent le même rôle dans les hypothèses : on a aussi $C\subset B$. Donc $B=C$.`
      ],
      bareme: [[2, "Question 1 : je donne deux exemples et je les vérifie."], [1, T`Question 2 : je commence par « soit $x\in B$ ».`], [2, T`Je traite le cas $x\in A$.`], [3, T`Je traite le cas $x\notin A$.`], [2, "Je justifie l'autre inclusion et je conclus."]] },
    { id: "difference-symetrique", titre: "La différence symétrique", minutes: 25,
      enonce: T`Pour deux parties $A$ et $B$ de $E$, on pose $A\Delta B=(A\setminus B)\cup(B\setminus A)$ : les éléments qui sont dans une seule des deux parties. On note $1_A$ la fonction indicatrice de $A$.<br>1. Montrer que $1_{A\Delta B}=1_A+1_B-2\times1_A1_B$.<br>2. En déduire que $(A\Delta B)\Delta C=A\Delta(B\Delta C)$.<br>3. Soit $A$ et $B$ fixés. Déterminer toutes les parties $X$ de $E$ telles que $A\Delta X=B$.`,
      indices: [T`Question 1 : quatre cas suffisent.`, T`Question 2 : calcule l'indicatrice du membre de gauche. L'expression obtenue change-t-elle si tu échanges les rôles ?`, T`Question 3 : que vaut $A\Delta A$ ? Et $A\Delta(A\Delta X)$ ?`],
      corrige: [
        T`<strong>1.</strong> Soit $x\in E$. Si $x$ est dans les deux parties, le membre de droite vaut $1+1-2=0$. S'il est dans une seule, il vaut $1$. S'il n'est dans aucune, il vaut $0$. C'est exactement $1_{A\Delta B}(x)$.`,
        T`<strong>2.</strong> Notons $a$, $b$, $c$ les trois indicatrices. Celle de $(A\Delta B)\Delta C$ est $(a+b-2ab)+c-2(a+b-2ab)c=a+b+c-2ab-2ac-2bc+4abc$. Cette expression ne change pas quand on permute $a$, $b$ et $c$. C'est donc aussi l'indicatrice de $(B\Delta C)\Delta A=A\Delta(B\Delta C)$. Deux parties qui ont la même indicatrice sont égales.`,
        T`<strong>3. Analyse.</strong> $A\Delta A=\varnothing$ et $\varnothing\Delta X=X$. Si $A\Delta X=B$, alors $X=(A\Delta A)\Delta X=A\Delta(A\Delta X)=A\Delta B$. <strong>Synthèse.</strong> Si $X=A\Delta B$, alors $A\Delta X=(A\Delta A)\Delta B=B$. Il y a une seule solution : $X=A\Delta B$.`
      ],
      bareme: [[2, "Question 1 : j'étudie tous les cas."], [2, "Question 2 : je calcule l'indicatrice du membre de gauche."], [2, "Je remarque que l'expression est symétrique et je conclus."], [2, "Question 3 : je trouve la seule solution possible."], [2, "Je vérifie qu'elle convient."]] }
  ]
},
/* ================================================================== 1.5 */
"applications": {
  exos: [
    { niv: 1, nom: "Composer dans le bon ordre", gen(r) {
      const a = r.ent(2, 4), b = r.nz(-4, 4), c = r.nz(-4, 4), gf = r.oui();
      const g = (r1, r2) => texPoly({ 2: r1 * r1, 1: 2 * r1 * r2, 0: r2 * r2 + c });          // g(f(x)), g(t) = t² + c
      const V1 = g(a, b), V2 = texPoly({ 2: a, 0: a * c + b });                               // f(g(x))
      return {
        enonce: T`Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto ${affine(a, b)}$ et $g:\mathbb{R}\to\mathbb{R}$, $x\mapsto x^2${plus(c)}$. Calcule $(${gf ? T`g\circ f` : T`f\circ g`})(x)$.`,
        attendu: FN(gf ? V1 : V2, [er(gf ? V2 : V1, T`Tu as calculé $${gf ? T`f\circ g` : T`g\circ f`}$. Laquelle s'applique en premier ?`)], { lettre: "x", points: [-2, -1, 0, 1, 2, 3] }),
        indices: [T`Dans $(${gf ? T`g\circ f` : T`f\circ g`})(x)$, quelle fonction s'applique à $x$ en premier ?`],
        correction: gf ? T`$g(f(x))=(${affine(a, b)})^2${plus(c)}=${V1}$.` : T`$f(g(x))=${a}(x^2${plus(c)})${plus(b)}=${V2}$.`
      };
    } },
    { niv: 1, nom: "Une application donnée par un tableau", gen(r) {
      const f = Array.from({ length: 6 }, () => r.ent(1, 5)), im = r.oui(), A = tirerEns(r, 6, 3), B = tirerEns(r, 5, 2), E = [1, 2, 3, 4, 5, 6];
      const fA = [...new Set(A.map(x => f[x - 1]))].sort((x, y) => x - y), fB = E.filter(x => B.includes(f[x - 1]));
      const val = f.map((y, i) => T`f(${i + 1})=${y}`).join("$, $");
      return {
        enonce: T`Soit $f:\{1\,;\,\ldots\,;\,6\}\to\{1\,;\,\ldots\,;\,5\}$ définie par $${val}$. Détermine $${im ? `f(${accol(A)})` : `f^{-1}(${accol(B)})`}$.`,
        attendu: ENS(im ? fA : fB, (im ? `f(${accol(A)})` : `f^{-1}(${accol(B)})`) + "="), indices: [im ? "Quelles valeurs prend $f$ sur cet ensemble ? Une valeur répétée ne s'écrit qu'une fois." : "Quels nombres de $1$ à $6$ ont leur image dans cet ensemble ? Il peut n'y en avoir aucun."],
        correction: im ? T`Les images sont $${A.map(x => f[x - 1]).join("$, $")}$. Donc $f(${accol(A)})=${accol(fA)}$.` : fB.length ? T`On cherche les $x$ dont l'image est $${B.join("$ ou $")}$ : ce sont $${fB.join("$, $")}$. Donc $f^{-1}(${accol(B)})=${accol(fB)}$.` : T`Aucun nombre n'a pour image $${B.join("$ ou $")}$ : l'image réciproque est vide.`
      };
    } },
    { niv: 1, nom: "Image directe d'un intervalle", gen(r) {
      const m = r.ent(-2, 3), p = r.ent(-4, 4), u = r.ent(1, 3), v = r.hors(1, 4, [u]), a = m - u, b = m + v, M = p + Math.max(u, v) ** 2, fa = p + u * u, fb = p + v * v;
      const f = texPoly({ 2: 1, 1: -2 * m, 0: m * m + p });
      return {
        enonce: T`Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto ${f}$. Détermine $f([${a}\,;\,${b}])$.`,
        attendu: INT(p, M, false, false, T`f([${a}\,;\,${b}])=`, [er(interv(Math.min(fa, fb), Math.max(fa, fb), false, false), T`Tu n'as regardé que les bornes. $f$ est-elle monotone sur cet intervalle ?`)]),
        indices: [T`Quelle est la forme canonique de $f(x)$ ?`, T`Où $f$ atteint-elle son minimum ? Ce point est-il dans l'intervalle ?`],
        correction: T`$f(x)=${m ? `(x${plus(-m)})^2` : "x^2"}${plus(p)}$. Le minimum $${p}$ est atteint en $${m}$, qui est dans l'intervalle. $f$ décroît puis croît, avec $f(${a})=${fa}$ et $f(${b})=${fb}$. Comme $f$ est continue, elle prend toutes les valeurs de $${p}$ à $${M}$ : $f([${a}\,;\,${b}])=[${p}\,;\,${M}]$.`
      };
    } },
    { niv: 1, nom: "Image réciproque", gen(r) {
      const m = r.ent(-3, 3), k = r.ent(1, 4), p = r.ent(-4, 4), s = r.oui(), f = texPoly({ 2: 1, 1: -2 * m, 0: m * m + p }), y = p + k * k, bas = p - r.ent(0, 3);
      return s ? {
        enonce: T`Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto ${f}$. Détermine $f^{-1}(\{${y}\})$.`,
        attendu: ENS([m - k, m + k], T`f^{-1}(\{${y}\})=`, [er(String(m + k), "Il manque un antécédent."), er(String(m - k), "Il manque un antécédent.")]), indices: [T`Quelle équation faut-il résoudre ?`],
        correction: T`$f(x)=${y}$ équivaut à $${texPoly({ 2: 1, 1: -2 * m, 0: m * m - k * k })}=0$, soit $x=${m - k}$ ou $x=${m + k}$.`
      } : {
        enonce: T`Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto ${f}$. Détermine $f^{-1}([${bas}\,;\,${y}])$.`,
        attendu: INT(m - k, m + k, false, false, T`f^{-1}([${bas}\,;\,${y}])=`, [er(interv(m, m + k, false, false), "Des réels plus petits conviennent aussi : pense à la symétrie de la parabole.")]), indices: [T`Quelle est la forme canonique de $f(x)$ ?`, T`La condition $f(x)\geqslant ${bas}$ apporte-t-elle quelque chose ?`],
        correction: T`$f(x)=${m ? `(x${plus(-m)})^2` : "x^2"}${plus(p)}\geqslant ${p}$, donc $f(x)\geqslant ${bas}$ est toujours vrai. $f(x)\leqslant ${y}$ équivaut à $${m ? `(x${plus(-m)})^2` : "x^2"}\leqslant ${k * k}$, soit $${m - k}\leqslant x\leqslant ${m + k}$.`
      };
    } },
    { niv: 2, nom: "Retrouver une fonction composée", gen(r) {
      const a = r.ent(2, 3), b = r.nz(-3, 3), c = r.nz(-3, 3), d = r.nz(-5, 5), h = texPoly({ 2: a * a, 1: 2 * a * b + c * a, 0: b * b + c * b + d });
      return {
        enonce: T`Soit $f:x\mapsto ${affine(a, b)}$ et $h:x\mapsto ${h}$, de $\mathbb{R}$ dans $\mathbb{R}$. Trouve $g:\mathbb{R}\to\mathbb{R}$ telle que $g\circ f=h$.`,
        attendu: FN(texPoly({ 2: 1, 1: c, 0: d }), [], { lettre: "x", points: [-2, -1, 0, 1, 2, 3], prefixe: "g(x)=" }),
        indices: [T`Pose $t=f(x)$. Que vaut $x$ en fonction de $t$ ?`, T`Remplace dans $h(x)$ : c'est $g(t)$.`],
        correction: T`Si $t=${affine(a, b)}$, alors $x=\frac{t${plus(-b)}}{${a}}$, et $g(t)=h(x)$. En remplaçant et en développant : $g(t)=${texPoly({ 2: 1, 1: c, 0: d }, "t")}$. Donc $g(x)=${texPoly({ 2: 1, 1: c, 0: d })}$.`
      };
    } },
    { niv: 2, nom: "Composer plusieurs fois", gen(r) {
      const a = r.ent(1, 4), n = r.ent(2, 3), t = r.oui();
      const A = r.ent(2, 3), b = r.nz(-3, 3);
      return t ? {
        enonce: T`Soit $f:\mathbb{R}_+\to\mathbb{R}_+$, $x\mapsto\frac{x}{1+${a === 1 ? "" : a}x}$. Calcule $${Array(n).fill("f").join(T`\circ `)}(x)$.`,
        attendu: FN(T`\frac{x}{1+${n * a}x}`, a ** n === n * a ? [] : [er(T`\frac{x}{1+${a ** n === 1 ? "" : a ** n}x}`, T`Reprends le calcul de $f(f(x))$ : réduis d'abord le dénominateur.`)], { lettre: "x", points: [.5, 1, 2, 3, 4] }),
        indices: [T`Remplace $x$ par $\frac{x}{1+${a === 1 ? "" : a}x}$, puis multiplie en haut et en bas par $1+${a === 1 ? "" : a}x$.`],
        correction: T`$f(f(x))=\frac{\frac{x}{1+${a === 1 ? "" : a}x}}{1+\frac{${a === 1 ? "" : a}x}{1+${a === 1 ? "" : a}x}}=\frac{x}{1+${2 * a}x}$.${n === 3 ? T` En recommençant : $\frac{x}{1+${3 * a}x}$.` : ""} Chaque composition ajoute $${a === 1 ? "" : a}x$ au dénominateur.`
      } : {
        enonce: T`Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto ${affine(A, b)}$. Calcule $${Array(n).fill("f").join(T`\circ `)}(x)$.`,
        attendu: FN(affine(A ** n, n === 2 ? b * (A + 1) : b * (A * A + A + 1)), [er(affine(n * A, n * b), "Tu as additionné. Composer, c'est remplacer $x$ par $f(x)$."), er(affine(A ** n, b * n), T`Le terme constant est lui aussi multiplié par $${A}$ à chaque étape.`)], { lettre: "x", points: [-2, -1, 0, 1, 2, 3] }),
        indices: [T`Que vaut $f(f(x))$ ? Remplace $x$ par $${affine(A, b)}$.`],
        correction: T`$f(f(x))=${A}(${affine(A, b)})${plus(b)}=${affine(A * A, A * b + b)}$.${n === 3 ? T` Puis $${A}(${affine(A * A, A * b + b)})${plus(b)}=${affine(A ** 3, b * (A * A + A + 1))}$.` : ""}`
      };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`$f^{-1}(B)$ n'a de sens que si $f$ est bijective.`, false, T`$f^{-1}(B)=\{x\in E,\ f(x)\in B\}$ est défini pour toute application.`],
      [T`Si $A\subset A'$, alors $f(A)\subset f(A')$.`, true, T`Si $y=f(x)$ avec $x\in A$, alors $x\in A'$ et $y\in f(A')$.`],
      [T`Si $f(A)\subset f(A')$, alors $A\subset A'$.`, false, T`Avec $f:x\mapsto x^2$ sur $\mathbb{R}$, $A=\{-1\}$ et $A'=\{1\}$.`],
      [T`$f^{-1}(F)=E$ pour toute application $f:E\to F$.`, true, T`Tout $x\in E$ a une image, et elle est dans $F$.`],
      [T`$f(E)=F$ pour toute application $f:E\to F$.`, false, T`Avec $f:x\mapsto x^2$ de $\mathbb{R}$ dans $\mathbb{R}$, $f(\mathbb{R})=\mathbb{R}_+$.`],
      [T`Si $B\neq\varnothing$, alors $f^{-1}(B)\neq\varnothing$.`, false, T`Avec $f:x\mapsto x^2$ de $\mathbb{R}$ dans $\mathbb{R}$, $f^{-1}(\{-1\})=\varnothing$.`],
      [T`Si $A\neq\varnothing$, alors $f(A)\neq\varnothing$.`, true, T`Si $x\in A$, alors $f(x)\in f(A)$.`],
      [T`Si $f\circ g=f\circ h$, alors $g=h$.`, false, T`Si $f$ est constante, l'égalité est vraie pour toutes les applications $g$ et $h$.`]
    ], { faux: T`Cherche un contre-exemple avec $x\mapsto x^2$ ou une application constante.`, indice: "Reviens à la définition : que signifie « $y$ est dans cette image » ?" }) },
    { niv: 2, nom: "Remettre une inclusion dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Soit $f:E\to F$ et $B\subset F$. Montrer que $f(f^{-1}(B))\subset B$.`, l: [T`Soit $y\in f(f^{-1}(B))$.`, T`Il existe $x\in f^{-1}(B)$ tel que $y=f(x)$.`, T`Par définition de $f^{-1}(B)$, $f(x)\in B$.`, T`Donc $y\in B$ : l'inclusion est démontrée.`], x: [[T`Soit $y\in B$. Il existe $x\in E$ tel que $y=f(x)$.`, T`Un élément de $B$ n'a pas toujours d'antécédent, et on part du mauvais ensemble.`]] },
        { e: T`Soit $f:E\to F$ et $A\subset E$. Montrer que $A\subset f^{-1}(f(A))$.`, l: [T`Soit $x\in A$.`, T`Alors $f(x)\in f(A)$, par définition de l'image directe.`, T`Cela signifie que $x$ a son image dans $f(A)$, c'est-à-dire $x\in f^{-1}(f(A))$.`, T`Donc $A\subset f^{-1}(f(A))$.`], x: [[T`Soit $x\in f^{-1}(f(A))$. Alors $x\in A$.`, T`C'est l'autre inclusion, et elle est fausse en général.`]] },
        { e: T`Soit $f:E\to F$ et $g:F\to G$. Montrer que $(g\circ f)^{-1}(C)=f^{-1}(g^{-1}(C))$ pour toute partie $C$ de $G$.`, l: [T`Soit $x\in E$.`, T`$x\in(g\circ f)^{-1}(C)$ équivaut à $g(f(x))\in C$.`, T`Cela équivaut à $f(x)\in g^{-1}(C)$.`, T`Et cela équivaut à $x\in f^{-1}(g^{-1}(C))$.`, "Les deux ensembles ont donc les mêmes éléments : ils sont égaux."], x: [[T`Comme $f$ et $g$ sont bijectives, on compose les réciproques.`, "Rien ne dit que ces applications sont bijectives."]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Pour démontrer une inclusion, par quelle phrase commence-t-on ?"]);
    } }
  ],
  rediger: [
    { id: "image-inter", titre: "Une égalité entre images directes et réciproques", minutes: 20,
      enonce: T`Soit $f:E\to F$, $A\subset E$ et $B\subset F$.<br>1. Montrer que $f\left(A\cap f^{-1}(B)\right)=f(A)\cap B$.<br>2. En déduire $f\left(f^{-1}(B)\right)$ en fonction de $B$ et de $f(E)$.<br>3. À quelle condition sur $f$ a-t-on $f\left(f^{-1}(B)\right)=B$ pour toute partie $B$ de $F$ ?`,
      indices: [T`Question 1 : deux inclusions. Soit $y$ dans le premier ensemble : que peux-tu écrire ?`, T`Question 2 : quel ensemble $A$ choisir ?`, T`Question 3 : essaie avec $B=F$.`],
      corrige: [
        T`<strong>1.</strong> Soit $y\in f(A\cap f^{-1}(B))$. Il existe $x\in A\cap f^{-1}(B)$ tel que $y=f(x)$. Comme $x\in A$, $y\in f(A)$. Comme $x\in f^{-1}(B)$, $y=f(x)\in B$. Donc $y\in f(A)\cap B$.`,
        T`Réciproquement, soit $y\in f(A)\cap B$. Il existe $x\in A$ tel que $y=f(x)$. Comme $f(x)=y\in B$, $x\in f^{-1}(B)$. Donc $x\in A\cap f^{-1}(B)$ et $y\in f(A\cap f^{-1}(B))$. Les deux ensembles sont égaux.`,
        T`<strong>2.</strong> Avec $A=E$ : $f(f^{-1}(B))=f(E)\cap B$.`,
        T`<strong>3.</strong> Si l'égalité est vraie pour toute partie $B$, alors pour $B=F$ : $f(E)\cap F=F$, donc $f(E)=F$ : tout élément de $F$ a un antécédent. Réciproquement, si $f(E)=F$, alors $f(f^{-1}(B))=F\cap B=B$. La condition est donc $f(E)=F$, c'est-à-dire $f$ surjective.`
      ],
      bareme: [[2, "Question 1 : première inclusion."], [3, T`Question 1 : seconde inclusion, avec un $x$ qui est dans les deux ensembles.`], [1, T`Question 2 : je prends $A=E$.`], [2, T`Question 3 : je trouve la condition en prenant $B=F$.`], [2, "Je démontre la réciproque."]] },
    { id: "commute", titre: "Les fonctions qui commutent avec une translation", minutes: 20,
      enonce: T`Soit $t:\mathbb{R}\to\mathbb{R}$, $x\mapsto x+1$.<br>1. Montrer que la fonction $f:x\mapsto x+\sin(2\pi x)$ vérifie $f\circ t=t\circ f$.<br>2. Soit $f:\mathbb{R}\to\mathbb{R}$. Montrer que $f\circ t=t\circ f$ si et seulement si la fonction $g:x\mapsto f(x)-x$ est périodique de période $1$.<br>3. Déterminer les fonctions affines $f$ qui vérifient $f\circ t=t\circ f$.`,
      indices: [T`Que valent $f(t(x))$ et $t(f(x))$ ?`, T`Question 2 : écris $g(x+1)-g(x)$.`, T`Question 3 : $f(x)=ax+b$. L'égalité doit être vraie pour tout $x$.`],
      corrige: [
        T`<strong>1.</strong> Pour tout $x$, $f(t(x))=x+1+\sin(2\pi x+2\pi)=x+1+\sin(2\pi x)$ et $t(f(x))=x+\sin(2\pi x)+1$. Les deux sont égales.`,
        T`<strong>2.</strong> $f\circ t=t\circ f$ équivaut à : pour tout $x$, $f(x+1)=f(x)+1$. Or $g(x+1)-g(x)=f(x+1)-(x+1)-f(x)+x=f(x+1)-f(x)-1$. Donc l'égalité est vraie pour tout $x$ si et seulement si $g(x+1)=g(x)$ pour tout $x$.`,
        T`<strong>3.</strong> Soit $f(x)=ax+b$. $f(x+1)=f(x)+1$ équivaut à $ax+a+b=ax+b+1$, c'est-à-dire à $a=1$. Ce sont les fonctions $x\mapsto x+b$, avec $b\in\mathbb{R}$.`
      ],
      bareme: [[2, "Question 1 : je calcule les deux composées dans le bon ordre."], [1, T`Question 2 : je traduis $f\circ t=t\circ f$ par une égalité pour tout $x$.`], [3, T`Je fais le lien avec $g(x+1)-g(x)$.`], [1, "Mon raisonnement marche dans les deux sens."], [3, "Question 3 : je trouve toutes les fonctions affines et je conclus."]] }
  ]
},
/* ================================================================== 1.6 */
"bijections": {
  exos: [
    { niv: 1, nom: "Injective ? Surjective ?", gen(r) {
      const a = r.nz(-4, 4), b = r.nz(-5, 5), k = r.ent(2, 4), R = ["Injective, mais pas surjective", "Surjective, mais pas injective", "Bijective", "Ni injective ni surjective"];
      const [E, F, f, v, c] = r.choix([
        [T`\mathbb{R}`, T`\mathbb{R}`, "x^2", 3, T`$1$ et $-1$ ont la même image, et $-1$ n'a pas d'antécédent.`], [T`\mathbb{R}_+`, T`\mathbb{R}`, "x^2", 0, T`Sur $\mathbb{R}_+$, $x^2=x'^2$ entraîne $x=x'$. Mais $-1$ n'a pas d'antécédent.`],
        [T`\mathbb{R}`, T`\mathbb{R}_+`, "x^2", 1, T`Tout $y\geqslant0$ a pour antécédent $\sqrt{y}$. Mais $1$ et $-1$ ont la même image.`], [T`\mathbb{R}_+`, T`\mathbb{R}_+`, "x^2", 2, T`Tout $y\geqslant0$ a un seul antécédent positif ou nul, $\sqrt{y}$.`],
        [T`\mathbb{N}`, T`\mathbb{N}`, "n+1", 0, T`$n+1=n'+1$ entraîne $n=n'$. Mais $0$ n'a pas d'antécédent dans $\mathbb{N}$.`], [T`\mathbb{Z}`, T`\mathbb{Z}`, "n+1", 2, T`Tout entier $m$ a un seul antécédent dans $\mathbb{Z}$ : $m-1$.`],
        [T`\mathbb{Z}`, T`\mathbb{Z}`, `${k}n`, 0, T`$${k}n=${k}n'$ entraîne $n=n'$. Mais $1$ n'est pas un multiple de $${k}$ : il n'a pas d'antécédent.`], [T`\mathbb{R}`, T`\mathbb{R}`, affine(a, b), 2, T`$y=${affine(a, b)}$ a une seule solution $x$, car $${a}\neq0$.`],
        [T`\mathbb{R}`, T`\mathbb{R}`, "e^x", 0, T`L'exponentielle est strictement croissante, donc injective. Mais $-1$ n'a pas d'antécédent.`], [T`\mathbb{R}`, T`[-1\,;\,1]`, T`\sin(x)`, 1, T`$\sin$ prend toutes les valeurs de $-1$ à $1$. Mais $\sin(0)=\sin(\pi)$.`],
        [T`\mathbb{R}^2`, T`\mathbb{R}`, "x+y", 1, T`$z=f(z,0)$ pour tout réel $z$. Mais $f(1,0)=f(0,1)$.`], [T`\mathbb{R}`, T`\mathbb{R}`, "x^3", 2, T`La fonction cube est strictement croissante, continue, et ses limites sont $-\infty$ et $+\infty$.`]
      ]);
      const x = /R\}\^2/.test(E) ? "(x,y)" : /n/.test(f) && !/sin/.test(f) ? "n" : "x";
      return { enonce: T`Soit $f:${E}\to ${F}$, $${x}\mapsto ${f}$. Cette application est :`, attendu: { type: "qcm", choix: R, valeur: v, erreurs: R.map((_, i) => i === v ? null : er(i, "Compte les antécédents : y a-t-il un élément d'arrivée qui n'en a aucun ? un autre qui en a deux ?")).filter(Boolean) }, indices: ["Deux éléments différents peuvent-ils avoir la même image ?", "Chaque élément de l'ensemble d'arrivée a-t-il un antécédent ?"], correction: `<strong>${R[v]}.</strong> ${c}` };
    } },
    { niv: 1, nom: "Compter les antécédents", gen(r) {
      const a = r.ent(2, 9), y = r.choix([-r.ent(1, 5), 0, r.ent(1, a - 1), a, a + r.ent(1, 6)]), n = y < 0 ? 0 : y === 0 ? 2 : y < a ? 4 : y === a ? 3 : 2;
      return {
        enonce: T`Soit $f:\mathbb{R}\to\mathbb{R}$, $x\mapsto\left|x^2-${a}\right|$. Combien le réel $${y}$ a-t-il d'antécédents ?`,
        attendu: NB(n, n === 4 ? [er("2", T`$\left|x^2-${a}\right|=${y}$ donne deux équations : les as-tu résolues toutes les deux ?`)] : n === 3 ? [er("4", T`Les deux équations donnent-elles vraiment deux solutions chacune ?`)] : n === 2 ? [er("4", y === 0 ? T`Ici, les deux équations n'en font qu'une.` : T`$x^2=${a - y}$ a-t-elle des solutions ?`)] : [er("2", "Une valeur absolue peut-elle être négative ?")]),
        indices: ["Quelles équations obtiens-tu en enlevant la valeur absolue ?"],
        correction: y < 0 ? "Une valeur absolue est positive ou nulle : aucun antécédent." : y === 0 ? T`$x^2=${a}$ : deux antécédents, $\sqrt{${a}}$ et $-\sqrt{${a}}$.` : T`$x^2=${a + y}$ ou $x^2=${a - y}$. La première équation a deux solutions. La seconde en a ${a - y > 0 ? "deux" : a - y === 0 ? "une" : "zéro"}. Au total : $${n}$.`
      };
    } },
    { niv: 1, nom: "Réciproque d'une homographie", gen(r) {
      const p = r.nz(-4, 4), a = r.ent(1, 4), b = r.hors(-6, 6, [-a * p, 0]);
      const c = a === 1 ? "" : a;
      return {
        enonce: T`L'application $f:\mathbb{R}\setminus\{${p}\}\to\mathbb{R}\setminus\{${a}\}$, $x\mapsto\frac{${affine(a, b)}}{x${plus(-p)}}$ est bijective. Donne $f^{-1}(y)$.`,
        attendu: FN(T`\frac{${affine(p, b, "y")}}{y${plus(-a)}}`, [er(T`\frac{y${plus(-p)}}{${affine(a, b, "y")}}`, T`C'est l'inverse $\frac{1}{f(y)}$. La réciproque s'obtient en résolvant $y=f(x)$.`)], { lettre: "y", points: [-7.3, -5.6, 5.2, 6.7, 8.1, 9.4], prefixe: "f^{-1}(y)=" }),
        indices: [T`Pars de $y=f(x)$. Quelle est l'inconnue ?`, T`Après avoir multiplié par $x${plus(-p)}$, regroupe les termes en $x$.`],
        correction: T`$y(x${plus(-p)})=${affine(a, b)}$ équivaut à $x(y${plus(-a)})=${affine(p, b, "y")}$. Comme $y\neq ${a}$, $x=\frac{${affine(p, b, "y")}}{y${plus(-a)}}$.`
      };
    } },
    { niv: 1, nom: "Réciproque d'un trinôme", gen(r) {
      const m = r.ent(-3, 4), p = r.ent(-5, 5), g = r.oui(.4), f = texPoly({ 2: 1, 1: -2 * m, 0: m * m + p }), s = g ? "-" : "+", t = g ? "+" : "-", rac = T`\sqrt{y${plus(-p)}}`;
      return {
        enonce: T`L'application $f:${g ? T`]-\infty\,;\,${m}]` : T`[${m}\,;\,+\infty[`}\to[${p}\,;\,+\infty[$, $x\mapsto ${f}$ est bijective. Donne $f^{-1}(y)$.`,
        attendu: FN(`${m || ""}${m || g ? s : ""}${rac}`, [er(`${m || ""}${m || !g ? t : ""}${rac}`, T`Regarde l'ensemble de départ : $x$ est-il plus grand ou plus petit que $${m}$ ?`)], { lettre: "y", points: [p + .3, p + 1, p + 2.5, p + 4, p + 7], prefixe: "f^{-1}(y)=" }),
        indices: [T`Écris $f(x)$ sous forme canonique.`, T`Il y a deux solutions dans $\mathbb{R}$. Laquelle est dans l'ensemble de départ ?`],
        correction: T`$f(x)=${m ? `(x${plus(-m)})^2` : "x^2"}${plus(p)}$. $y=f(x)$ équivaut à $${m ? `(x${plus(-m)})^2` : "x^2"}=y${plus(-p)}$. Comme $x${g ? T`\leqslant` : T`\geqslant`}${m}$, $${m ? `x${plus(-m)}` : "x"}=${g ? "-" : ""}${rac}$, donc $f^{-1}(y)=${m || ""}${m || g ? s : ""}${rac}$.`
      };
    } },
    { niv: 2, nom: "Choisir les bons ensembles", gen(r) {
      const m = r.nz(-5, 5), p = r.nz(-6, 6), k = r.ent(1, 3), f = texPoly({ 2: k, 1: -2 * k * m, 0: k * m * m + p });
      return {
        enonce: T`Soit $f(x)=${f}$. Trouve le plus petit réel $a$ et le réel $b$ tels que $f$ définisse une bijection de $[a\,;\,+\infty[$ sur $[b\,;\,+\infty[$.`,
        attendu: CPL(m, p, [er(`${-m};${p}`, T`Vérifie le signe de l'abscisse du sommet.`)], { prefixe: "(a\\,;\\,b)=" }),
        indices: [T`Où $f$ change-t-elle de sens de variation ?`, T`Quel est l'ensemble des valeurs prises sur $[a\,;\,+\infty[$ ?`],
        correction: T`$f(x)=${k === 1 ? "" : k}(x${plus(-m)})^2${plus(p)}$ est strictement croissante sur $[${m}\,;\,+\infty[$, donc injective. Pour un $a$ plus petit, deux réels symétriques par rapport à $${m}$ auraient la même image. Sur $[${m}\,;\,+\infty[$, $f$ est continue, croît de $${p}$ à $+\infty$ : elle prend toutes les valeurs de $[${p}\,;\,+\infty[$.`
      };
    } },
    { niv: 2, nom: "Injections et surjections, vrai ou faux", gen: r => vraiFaux(r, [
      [T`Si $g\circ f$ est injective, alors $f$ est injective.`, true, T`Si $f(x)=f(x')$, alors $g(f(x))=g(f(x'))$, donc $x=x'$.`],
      [T`Si $g\circ f$ est injective, alors $g$ est injective.`, false, T`Avec $f:\{1\}\to\{1\,;\,2\}$, $1\mapsto1$, et $g:\{1\,;\,2\}\to\{1\}$ : $g\circ f$ est injective, pas $g$.`],
      [T`Si $g\circ f$ est surjective, alors $g$ est surjective.`, true, T`Si $z=g(f(x))$, alors $f(x)$ est un antécédent de $z$ par $g$.`],
      [T`Si $g\circ f$ est surjective, alors $f$ est surjective.`, false, T`Avec $f:\{1\}\to\{1\,;\,2\}$, $1\mapsto1$, et $g:\{1\,;\,2\}\to\{1\}$ : $g\circ f$ est surjective, pas $f$.`],
      [T`Une fonction injective de $\mathbb{R}$ dans $\mathbb{R}$ est strictement monotone.`, false, T`Échange les images de $0$ et de $1$ par la fonction $x\mapsto x$ : la fonction obtenue est injective, mais pas monotone.`],
      [T`Une fonction strictement croissante de $\mathbb{R}$ dans $\mathbb{R}$ est injective.`, true, T`Si $x\neq x'$, l'un est plus petit que l'autre, et leurs images sont distinctes.`],
      [T`Une fonction strictement croissante de $\mathbb{R}$ dans $\mathbb{R}$ est bijective.`, false, T`L'exponentielle est strictement croissante et ne prend pas de valeur négative.`],
      [T`La somme de deux bijections de $\mathbb{R}$ dans $\mathbb{R}$ est une bijection.`, false, T`$x\mapsto x$ et $x\mapsto-x$ sont bijectives. Leur somme est la fonction nulle.`],
      [T`Si $f\circ f=\mathrm{Id}_E$, alors $f$ est bijective.`, true, T`On applique la caractérisation avec $g=f$ : $f$ est sa propre réciproque.`]
    ], { faux: "Cherche un contre-exemple avec des ensembles à un ou deux éléments, ou une fonction usuelle.", indice: "Écris la définition d'injective ou de surjective, puis suis les éléments." }) },
    { niv: 2, nom: "Résoudre un système pour prouver une bijection", gen(r) {
      const [a, b, c, d] = r.choix([[1, 1, 1, 2], [2, 1, 1, 1], [1, 2, 1, 1], [3, 2, 1, 1], [2, 3, 1, 1], [1, -1, 1, 1], [2, 1, 3, 2], [1, 1, 2, 1]]), D = a * d - b * c;
      const x = r.ent(-4, 4), y = r.ent(-4, 4), u = a * x + b * y, v = c * x + d * y, l = (p, q) => `${coef(p, "x")}${q < 0 ? "-" : "+"}${Math.abs(q) === 1 ? "" : Math.abs(q)}y`;
      return {
        enonce: T`L'application $f:\mathbb{R}^2\to\mathbb{R}^2$, $(x,y)\mapsto(${l(a, b)}\,;\,${l(c, d)})$ est bijective. Calcule $f^{-1}(${u}\,;\,${v})$.`,
        attendu: CPL(x, y, [er(`${a * u + b * v};${c * u + d * v}`, T`Tu as calculé $f(${u}\,;\,${v})$, pas son antécédent.`)], { prefixe: T`f^{-1}(${u}\,;\,${v})=` }),
        indices: [T`Quel système faut-il résoudre ?`],
        correction: T`On résout $${l(a, b)}=${u}$ et $${l(c, d)}=${v}$. En éliminant $y$ : $${D === 1 ? "" : D === -1 ? "-" : D}x=${d === 1 ? "" : d === -1 ? "-" : `${d}\\times`}${pn(u)}${b < 0 ? "+" : "-"}${Math.abs(b) === 1 ? "" : `${Math.abs(b)}\\times`}${pn(v)}=${d * u - b * v}$, donc $x=${x}$, puis $y=${y}$.`
      };
    } },
    { niv: 2, nom: "Remettre une démonstration dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Soit $f:E\to F$ et $g:F\to G$ telles que $g\circ f$ soit injective. Montrer que $f$ est injective.`, l: [T`Soit $x$ et $x'$ dans $E$ tels que $f(x)=f(x')$.`, T`En appliquant $g$ : $g(f(x))=g(f(x'))$.`, T`Or $g\circ f$ est injective, donc $x=x'$.`, T`Donc $f$ est injective.`], x: [[T`Comme $g$ est injective, $f(x)=f(x')$.`, T`On ne sait pas si $g$ est injective, et cette égalité est l'hypothèse.`]] },
        { e: T`Soit $f:E\to F$ et $g:F\to G$ telles que $g\circ f$ soit surjective. Montrer que $g$ est surjective.`, l: [T`Soit $z\in G$.`, T`Comme $g\circ f$ est surjective, il existe $x\in E$ tel que $z=g(f(x))$.`, T`Posons $y=f(x)$, qui est dans $F$.`, T`Alors $z=g(y)$ : $z$ a un antécédent par $g$.`, T`Donc $g$ est surjective.`], x: [[T`Soit $x\in E$. Posons $z=g(f(x))$.`, T`Pour la surjectivité, on part d'un élément quelconque de l'ensemble d'arrivée.`]] },
        { e: T`Montrer que l'application $f:\mathbb{R}\setminus\{1\}\to\mathbb{R}$, $x\mapsto\frac{x+1}{x-1}$ est injective et non surjective.`, l: [T`Pour $x\neq1$, $f(x)=1+\frac{2}{x-1}$.`, T`Soit $x$ et $x'$ différents de $1$ tels que $f(x)=f(x')$. Alors $\frac{2}{x-1}=\frac{2}{x'-1}$.`, T`Donc $x-1=x'-1$, puis $x=x'$ : $f$ est injective.`, T`De plus, $\frac{2}{x-1}\neq0$ pour tout $x\neq1$, donc $f(x)\neq1$.`, T`Ainsi, $1$ n'a pas d'antécédent : $f$ n'est pas surjective.`], x: [[T`Si $x=x'$, alors $f(x)=f(x')$, donc $f$ est injective.`, "C'est vrai pour toute application : l'injectivité part de l'égalité des images."]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Injective : par quelle égalité commence-t-on ? Surjective : par quel élément ?"]);
    } }
  ],
  rediger: [
    { id: "parties-injectives", titre: "L'injectivité vue par les parties", minutes: 20,
      enonce: T`Soit $f:E\to F$. Montrer que $f$ est injective si et seulement si, pour toute partie $A$ de $E$, $f^{-1}(f(A))=A$.`,
      indices: [T`Une des deux inclusions est toujours vraie. Laquelle ?`, T`Sens direct : soit $x\in f^{-1}(f(A))$. Que sait-on de $f(x)$ ?`, T`Réciproque : quelle partie $A$, la plus petite possible, peut servir ?`],
      corrige: [
        T`L'inclusion $A\subset f^{-1}(f(A))$ est toujours vraie : si $x\in A$, alors $f(x)\in f(A)$.`,
        T`<strong>Sens direct.</strong> Supposons $f$ injective. Soit $A\subset E$ et $x\in f^{-1}(f(A))$. Alors $f(x)\in f(A)$ : il existe $a\in A$ tel que $f(x)=f(a)$. Comme $f$ est injective, $x=a$, donc $x\in A$. D'où $f^{-1}(f(A))=A$.`,
        T`<strong>Réciproque.</strong> Supposons l'égalité vraie pour toute partie $A$. Soit $x$ et $x'$ tels que $f(x)=f(x')$. Prenons $A=\{x\}$ : $f(A)=\{f(x)\}$, et $f(x')=f(x)\in f(A)$, donc $x'\in f^{-1}(f(A))=\{x\}$. Ainsi $x'=x$ : $f$ est injective.`
      ],
      bareme: [[2, "Je montre l'inclusion toujours vraie."], [4, T`Sens direct : j'introduis $a\in A$ tel que $f(x)=f(a)$ et j'utilise l'injectivité.`], [3, "Réciproque : j'utilise une partie à un seul élément."], [1, "Je conclus par l'équivalence."]] },
    { id: "trois-fois", titre: T`Une application telle que $f\circ f\circ f=f$`, minutes: 20,
      enonce: T`Soit $f:E\to E$ une application telle que $f\circ f\circ f=f$.<br>1. Montrer que si $f$ est injective, alors $f$ est bijective, et donner $f^{-1}$.<br>2. Montrer que si $f$ est surjective, alors $f$ est bijective.<br>3. Donner un exemple d'application $f:\mathbb{R}\to\mathbb{R}$ telle que $f\circ f\circ f=f$ et qui ne soit pas bijective.`,
      indices: [T`Question 1 : écris $f(f(f(x)))=f(x)$. Que permet l'injectivité ?`, T`Question 2 : tout $y$ de $E$ s'écrit $f(x)$. Que vaut $f(f(y))$ ?`, T`Question 3 : cherche une application très simple.`],
      corrige: [
        T`<strong>1.</strong> Soit $x\in E$. $f(f(f(x)))=f(x)$ et $f$ est injective, donc $f(f(x))=x$. Ainsi $f\circ f=\mathrm{Id}_E$ : $f$ est bijective et $f^{-1}=f$.`,
        T`<strong>2.</strong> Soit $y\in E$. $f$ est surjective : il existe $x\in E$ tel que $y=f(x)$. Alors $f(f(y))=f(f(f(x)))=f(x)=y$. Donc $f\circ f=\mathrm{Id}_E$, et $f$ est bijective.`,
        T`<strong>3.</strong> La fonction nulle convient : $f(f(f(x)))=0=f(x)$ pour tout $x$, et elle n'est pas injective. La fonction $x\mapsto|x|$ convient aussi.`
      ],
      bareme: [[3, T`Question 1 : j'obtiens $f(f(x))=x$ grâce à l'injectivité.`], [1, T`J'en déduis que $f$ est bijective et $f^{-1}=f$.`], [3, T`Question 2 : j'écris $y=f(x)$ et je calcule $f(f(y))$.`], [1, "Je conclus avec la caractérisation des bijections."], [2, "Question 3 : je donne un exemple et je le vérifie."]] }
  ]
},
/* ================================================================== 1.7 */
"relations": {
  exos: [
    { niv: 1, nom: "Quelles propriétés ?", gen(r) {
      const n = r.ent(3, 7), k = r.ent(1, 3);
      const [t, p, c] = r.choix([
        [T`Sur $\mathbb{Z}$, $x\,\mathcal{R}\,y$ signifie : $y-x$ est un multiple de $${n}$.`, "RST", "C'est une relation d'équivalence."],
        [T`Sur $\mathbb{Z}$, $x\,\mathcal{R}\,y$ signifie : $x\leqslant y$.`, "RAT", "C'est une relation d'ordre."],
        [T`Sur $\mathbb{Z}$, $x\,\mathcal{R}\,y$ signifie : $|x-y|\leqslant ${k}$.`, "RS", T`Elle n'est pas transitive : $0\,\mathcal{R}\,${k}$ et $${k}\,\mathcal{R}\,${2 * k}$, mais pas $0\,\mathcal{R}\,${2 * k}$.`],
        [T`Sur $\mathbb{N}^*$, $x\,\mathcal{R}\,y$ signifie : $x$ divise $y$.`, "RAT", "C'est une relation d'ordre, partielle."],
        [T`Sur $\mathbb{Z}^*$, $x\,\mathcal{R}\,y$ signifie : $xy>0$.`, "RST", "C'est « avoir le même signe » : une relation d'équivalence."],
        [T`Sur $\mathbb{Z}^*$, $x\,\mathcal{R}\,y$ signifie : $x$ divise $y$.`, "RT", T`Elle n'est ni symétrique ($1$ divise $2$, mais pas l'inverse), ni antisymétrique : $2$ divise $-2$ et $-2$ divise $2$.`],
        [T`Sur $\mathbb{Z}$, $x\,\mathcal{R}\,y$ signifie : $x+y$ est pair.`, "RST", "C'est « avoir la même parité »."],
        [T`Sur $\mathbb{Z}$, $x\,\mathcal{R}\,y$ signifie : $xy=0$.`, "S", T`$1$ n'est pas en relation avec lui-même. $1\,\mathcal{R}\,0$ et $0\,\mathcal{R}\,2$, mais pas $1\,\mathcal{R}\,2$.`],
        [T`Sur $\mathbb{N}$, $x\,\mathcal{R}\,y$ signifie : $y-x$ est un entier naturel pair.`, "RAT", "C'est une relation d'ordre, partielle : $0$ et $1$ ne sont pas comparables."]
      ]);
      const N = { R: "Réflexive", S: "Symétrique", A: "Antisymétrique", T: "Transitive" }, D = { R: "Un élément est-il toujours en relation avec lui-même ? Cherche un contre-exemple.", S: T`Cherche $x$ et $y$ tels que $x\,\mathcal{R}\,y$ mais pas $y\,\mathcal{R}\,x$.`, A: T`Cherche deux éléments différents qui sont en relation dans les deux sens.`, T: T`Cherche $x$, $y$ et $z$ tels que $x\,\mathcal{R}\,y$ et $y\,\mathcal{R}\,z$, mais pas $x\,\mathcal{R}\,z$.` };
      const q = plusieurs(r, `${t} Coche toutes les propriétés de cette relation.`, Object.keys(N).map(l => [N[l], p.includes(l), D[l]]), `${[...p].map(l => N[l]).join(", ")}. ${c}`, ["Pour chaque propriété, essaie de la démontrer avec des éléments quelconques. Si tu bloques, cherche un contre-exemple."]);
      return q;
    } },
    { niv: 1, nom: "Représentant d'une classe", gen(r) {
      const n = r.ent(3, 9), a = r.signe() * r.ent(n + 1, 60), v = ((a % n) + n) % n;
      return {
        enonce: T`Quel est l'entier de $\{0\,;\,\ldots\,;\,${n - 1}\}$ congru à $${a}$ modulo $${n}$ ?`,
        attendu: NB(v, a < 0 && v && 2 * v !== n ? [er(String(n - v), T`C'est le reste de $${-a}$. Pour un nombre négatif, ajoute des multiples de $${n}$ jusqu'à devenir positif.`)] : []),
        indices: [T`Combien de fois faut-il ajouter ou retrancher $${n}$ ?`], correction: T`$${a}=${n}\times ${pn((a - v) / n)}+${v}$.`
      };
    } },
    { niv: 1, nom: "Combien de classes ?", gen(r) {
      const n = r.ent(3, 9), a = r.ent(2, 5), b = r.ent(a + 1, 8), N = r.ent(12, 40);
      const [t, v, e, c] = r.choix([
        [T`Sur $\mathbb{Z}$, la congruence modulo $${n}$.`, n, [er(String(n - 1), T`N'oublie pas la classe de $0$.`)], T`Une classe par reste possible, de $0$ à $${n - 1}$ : $${n}$ classes.`],
        [T`Sur $\{-${a}\,;\,\ldots\,;\,${b}\}$, $x\,\mathcal{R}\,y$ signifie $x^2=y^2$.`, b + 1, [er(String(b), T`N'oublie pas la classe de $0$.`), er(String(a + b + 1), "C'est le nombre d'éléments. Certains sont dans la même classe.")], T`$x$ et $-x$ sont dans la même classe. Il y a une classe par valeur de $|x|$, de $0$ à $${b}$ : $${b + 1}$ classes.`],
        [T`Sur $\{0\,;\,1\,;\,\ldots\,;\,${N}\}$, $x\,\mathcal{R}\,y$ signifie : $x$ et $y$ ont le même chiffre des dizaines (celui de $7$ est $0$).`, Math.floor(N / 10) + 1, [er(String(Math.floor(N / 10)), T`Et les nombres plus petits que $10$ ?`)], T`Une classe par chiffre des dizaines, de $0$ à $${Math.floor(N / 10)}$.`],
        [T`Sur $\mathbb{Z}^*$, $x\,\mathcal{R}\,y$ signifie $xy>0$.`, 2, [], T`Les strictement positifs et les strictement négatifs : $2$ classes.`],
        [T`Sur l'ensemble des parties de $\{1\,;\,\ldots\,;\,${n}\}$, $X\,\mathcal{R}\,Y$ signifie : $X$ et $Y$ ont le même nombre d'éléments.`, n + 1, [er(String(n), "N'oublie pas l'ensemble vide."), er(String(2 ** n), "C'est le nombre de parties. Certaines sont dans la même classe.")], T`Le nombre d'éléments va de $0$ à $${n}$ : $${n + 1}$ classes.`]
      ]);
      return { enonce: `${t} Combien y a-t-il de classes d'équivalence ?`, attendu: NB(v, e), indices: ["Que faut-il connaître d'un élément pour savoir dans quelle classe il est ?"], correction: c };
    } },
    { niv: 2, nom: "Classe d'un réel", gen(r) {
      const a = r.nz(-6, 6), k = r.hors(-5, 6, [a / 2]), v = [k, a - k].sort((x, y) => x - y);
      return {
        enonce: T`Sur $\mathbb{R}$, $x\,\mathcal{R}\,y$ signifie $x^2-y^2=${a === 1 ? "" : a === -1 ? "-" : a}(x-y)$. Donne la classe de $${k}$.`,
        attendu: ENS(v, T`\mathrm{cl}(${k})=`, [er(String(k), "Une autre valeur convient aussi."), er(String(a - k), T`$${k}$ est toujours dans sa propre classe.`)]),
        indices: [T`Remplace $x$ par $${k}$ et factorise : quelles sont les solutions $y$ ?`],
        correction: T`$x^2-y^2=${a === 1 ? "" : a === -1 ? "-" : a}(x-y)$ équivaut à $(x-y)(x+y${plus(-a)})=0$, soit $y=x$ ou $y=${a}-x$. Avec $x=${k}$ : $\mathrm{cl}(${k})=${accol(v)}$.`
      };
    } },
    { niv: 2, nom: "Majorant commun pour la divisibilité", gen(r) {
      const g = r.ent(2, 6), [p, q] = r.choix([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [2, 7]]), a = g * p, b = g * q, haut = r.oui();
      return {
        enonce: T`Sur $\mathbb{N}^*$, on considère l'ordre « $x$ divise $y$ ». Quel est ${haut ? "le plus petit des majorants" : "le plus grand des minorants"} de $\{${a}\,;\,${b}\}$ pour cet ordre ?`,
        attendu: NB(haut ? g * p * q : g, haut ? [er(String(b), T`$${b}$ est-il « plus grand » que $${a}$ pour cet ordre, c'est-à-dire $${a}$ divise-t-il $${b}$ ?`), er(String(a * b), T`$${a * b}$ est un majorant, mais il y en a un plus petit.`)] : [er(String(a), T`$${a}$ divise-t-il $${b}$ ?`), er("1", T`$1$ est un minorant, mais il y en a un plus grand.`)]),
        indices: [haut ? T`Un majorant de $\{${a}\,;\,${b}\}$ est un nombre que $${a}$ et $${b}$ divisent. Comment s'appelle le plus petit ?` : T`Un minorant de $\{${a}\,;\,${b}\}$ est un nombre qui divise $${a}$ et $${b}$. Comment s'appelle le plus grand ?`],
        correction: haut ? T`Les majorants sont les multiples communs. Le plus petit est le PPCM : $${g * p * q}$.` : T`Les minorants sont les diviseurs communs. Le plus grand est le PGCD : $${g}$.`
      };
    } },
    { niv: 2, nom: "Reste d'une puissance", gen(r) {
      const n = r.choix([7, 9, 11, 13]), a = r.ent(2, n - 2), k = r.ent(20, 99);
      const p = (b, e) => { let x = 1; for (let i = 0; i < e; i++) x = x * b % n; return x; };
      const aa = pgcd(a, n) > 1 ? 2 : a; let o = 1; while (p(aa, o) !== 1) o++;
      const q = Math.floor(k / o), s = k % o;
      return {
        enonce: T`Quel est le reste de la division de $${aa}^{${k}}$ par $${n}$ ?`, attendu: NB(p(aa, k), []),
        indices: [T`Calcule $${aa}^2$, $${aa}^3$… modulo $${n}$. Quand retombes-tu sur $1$ ?`],
        correction: T`$${aa}^{${o}}\equiv1\ [${n}]$ et $${k}=${o}\times ${q}+${s}$. La congruence est compatible avec le produit : $${aa}^{${k}}\equiv ${aa}^{${s}}\equiv ${p(aa, k)}\ [${n}]$.`
      };
    } },
    { niv: 2, nom: "Remettre une démonstration dans l'ordre", gen(r) {
      const p = r.choix([
        { e: T`Soit $f:E\to F$. Sur $E$, $x\,\mathcal{R}\,y$ signifie $f(x)=f(y)$. Montrer que c'est une relation d'équivalence.`, l: [T`Soit $x$, $y$ et $z$ dans $E$.`, T`D'abord, $f(x)=f(x)$, donc $x\,\mathcal{R}\,x$ : la relation est réflexive.`, T`Ensuite, si $x\,\mathcal{R}\,y$, alors $f(x)=f(y)$, donc $f(y)=f(x)$ et $y\,\mathcal{R}\,x$ : elle est symétrique.`, T`Si de plus $y\,\mathcal{R}\,z$, alors $f(x)=f(y)=f(z)$, donc $x\,\mathcal{R}\,z$ : elle est transitive.`, "C'est donc une relation d'équivalence."], x: [[T`Comme $f(x)=f(y)$, on a $x=y$.`, T`C'est faux si $f$ n'est pas injective.`]] },
        { e: T`Soit $\mathcal{R}$ une relation d'équivalence. Montrer que si $x\,\mathcal{R}\,y$, alors $\mathrm{cl}(x)=\mathrm{cl}(y)$.`, l: [T`Supposons $x\,\mathcal{R}\,y$ et soit $z\in\mathrm{cl}(y)$ : on a donc $y\,\mathcal{R}\,z$.`, T`Par transitivité, $x\,\mathcal{R}\,z$, donc $z\in\mathrm{cl}(x)$.`, T`Ainsi $\mathrm{cl}(y)\subset\mathrm{cl}(x)$.`, T`Par symétrie, $y\,\mathcal{R}\,x$ : en échangeant les rôles, $\mathrm{cl}(x)\subset\mathrm{cl}(y)$.`, T`Donc $\mathrm{cl}(x)=\mathrm{cl}(y)$.`], x: [[T`Par antisymétrie, $x=y$.`, "Une relation d'équivalence n'est pas antisymétrique en général."]] }
      ]);
      return remettre(r, p.e, p.l, p.x, ["Quels éléments faut-il introduire au début ?", "Dans quel ordre vérifie-t-on d'habitude les propriétés ?"]);
    } }
  ],
  rediger: [
    { id: "lexicographique", titre: "L'ordre du dictionnaire", minutes: 25,
      enonce: T`Sur $\mathbb{R}^2$, on pose $(a,b)\preccurlyeq(c,d)$ si $a<c$, ou si $a=c$ et $b\leqslant d$.<br>1. Montrer que c'est une relation d'ordre.<br>2. Est-il total ?<br>3. Soit $X=\{(x,y)\in\mathbb{R}^2,\ x<1\}$. Montrer que $X$ est majorée pour cet ordre, mais n'a pas de plus petit majorant.`,
      indices: [T`Question 1 : pour l'antisymétrie, commence par comparer les premières coordonnées.`, T`Question 3 : quels sont les majorants de $X$ ? Le couple $(1,0)$ en est-il un ? Et $(1,-5)$ ?`],
      corrige: [
        T`<strong>1. Réflexivité.</strong> $a=a$ et $b\leqslant b$. <strong>Antisymétrie.</strong> Si $(a,b)\preccurlyeq(c,d)$ et $(c,d)\preccurlyeq(a,b)$, alors $a\leqslant c$ et $c\leqslant a$, donc $a=c$. Il reste $b\leqslant d$ et $d\leqslant b$, donc $b=d$.`,
        T`<strong>Transitivité.</strong> Supposons $(a,b)\preccurlyeq(c,d)$ et $(c,d)\preccurlyeq(e,f)$. Alors $a\leqslant c\leqslant e$. Si $a<e$, c'est fini. Si $a=e$, alors $a=c=e$, donc $b\leqslant d$ et $d\leqslant f$, d'où $b\leqslant f$. Dans les deux cas, $(a,b)\preccurlyeq(e,f)$.`,
        T`<strong>2.</strong> Oui. Soit $(a,b)$ et $(c,d)$. Si $a<c$ ou $c<a$, ils sont comparables. Si $a=c$, on compare $b$ et $d$, qui sont des réels.`,
        T`<strong>3.</strong> $(1,0)$ majore $X$, car $x<1$ pour tout $(x,y)\in X$. Soit $(c,d)$ un majorant de $X$. Si $c<1$, le couple $\left(\frac{c+1}{2},0\right)$ est dans $X$ et il est plus grand que $(c,d)$ : impossible. Donc $c\geqslant1$. Alors $(c,d-1)$ majore aussi $X$, et il est strictement plus petit que $(c,d)$. Aucun majorant n'est le plus petit.`
      ],
      bareme: [[1, "Question 1 : réflexivité."], [2, "Question 1 : antisymétrie, en comparant d'abord les premières coordonnées."], [2, "Question 1 : transitivité, avec les deux cas."], [1, "Question 2 : je montre que l'ordre est total."], [1, T`Question 3 : je donne un majorant.`], [3, "Je montre qu'à tout majorant on peut en associer un plus petit."]] },
    { id: "modules", titre: "Des cercles comme classes d'équivalence", minutes: 20,
      enonce: T`Sur $\mathbb{C}$, on pose $z\,\mathcal{R}\,z'$ si $|z|=|z'|$, et $z\,\mathcal{S}\,z'$ s'il existe un réel $t>0$ tel que $z'=tz$.<br>1. Montrer que $\mathcal{R}$ est une relation d'équivalence et dessiner ses classes.<br>2. Montrer que $\mathcal{S}$ est une relation d'équivalence et dessiner ses classes.<br>3. Montrer que si $z\,\mathcal{R}\,z'$ et $z\,\mathcal{S}\,z'$, alors $z=z'$.`,
      indices: [T`Question 1 : la relation s'écrit « $f(z)=f(z')$ ». Pour quelle fonction $f$ ?`, T`Question 2 : pour la symétrie, que devient $t$ ?`, T`Question 3 : quel est le module de $tz$ ?`],
      corrige: [
        T`<strong>1.</strong> $\mathcal{R}$ signifie « avoir la même image par $z\mapsto|z|$ » : c'est une relation d'équivalence. La classe de $z\neq0$ est le cercle de centre $O$ et de rayon $|z|$. Celle de $0$ est $\{0\}$.`,
        T`<strong>2.</strong> Réflexivité : $t=1$. Symétrie : si $z'=tz$, alors $z=\frac1tz'$ et $\frac1t>0$. Transitivité : si $z'=tz$ et $z''=sz'$, alors $z''=(st)z$ et $st>0$. La classe de $z\neq0$ est la demi-droite issue de $O$ passant par $z$, privée de $O$. Celle de $0$ est $\{0\}$.`,
        T`<strong>3.</strong> $z'=tz$ avec $t>0$, donc $|z'|=t|z|$. Comme $|z'|=|z|$, on a $(t-1)|z|=0$. Si $z=0$, alors $z'=0=z$. Sinon $t=1$ et $z'=z$. Un cercle et une demi-droite issue de son centre n'ont qu'un point commun.`
      ],
      bareme: [[2, T`Question 1 : je montre que $\mathcal{R}$ est une relation d'équivalence.`], [1, "Je décris les cercles, sans oublier la classe de $0$."], [3, T`Question 2 : je vérifie les trois propriétés en donnant à chaque fois le réel $t$.`], [1, "Je décris les demi-droites."], [3, T`Question 3 : je traite aussi le cas $z=0$.`]] }
  ]
}
};
