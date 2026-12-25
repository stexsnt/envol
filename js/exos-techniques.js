"use strict";
/* Exercices du chapitre 4. Même format que js/exos-suites.js (fabriques de réponses dans js/outils.js). */

const FX = (valeur, erreurs = [], extra = {}) => ({ type: "fonction", lettre: "x", valeur, erreurs, ...extra });
const PRIM = (valeur, erreurs = [], extra = {}) => FX(valeur, erreurs, { constante: true, prefixe: "F(x)=", ...extra });
const POSITIFS = [.3, .7, 1.1, 1.6, 2.3, 3.1];                    // points de test sur ]0 ; +∞[
const qc = (q, s) => { q = typeof q === "number" ? Q(q) : q; return q.n === q.d ? s : q.n === -q.d ? "-" + s : texQ(q) + s; };      // coefficient rationnel devant une lettre
const sg = t => t.startsWith("-") ? t : "+" + t;
const ex = (k, x = "x") => k === 0 ? "1" : `e^{${coef(k, x)}}`, fois = (c, k) => k === 0 ? String(c) : coef(c, ex(k));     // e^{kx}, c e^{kx}
const avecExp = (nom, k) => k === 0 ? nom : `${nom} ${ex(k)}`, mono = (c, n) => n === 0 ? String(c) : coef(c, n === 1 ? "x" : `x^{${n}}`);
const ent = (a, b) => b ? `(${affine(a, b)})` : coef(a, "x");      // facteur affine, entre parenthèses si besoin
const CHF = T`\mathrm{ch}`, SHF = T`\mathrm{sh}`, THF = T`\mathrm{th}`;
const TRIPLETS = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]];
/* Équation y'' + ay' + by = f, et y' + ay = f. */
const eq2 = (a, b, f = "0") => `y''${a ? sg(coef(a, "y'")) : ""}${b ? sg(coef(b, "y")) : ""}=${f}`, eq1 = (a, f = "0") => `y'${sg(coef(a, "y"))}=${f}`;
const enPi = (n, d) => PIF(n, d);

const EXOS_TECHNIQUES = {
/* ================================================================== 4.1 */
"etude-fonction": {
  exos: [
    { niv: 1, nom: "Ensemble de définition", gen(r) {
      const a = r.ent(-5, 3), b = a + r.ent(2, 6), c = r.ent(2, 6), t = r.ent(0, 4), A = affine(1, -a), B = b ? `${b}-x` : "-x";
      const [f, i, e, why] = [
        [T`\ln(${A})+\sqrt{${B}}`, [a, b, true, false], [a, b, false, false], T`$\ln$ demande $${A}>0$, la racine demande $${B}\geqslant0$`],
        [T`\frac{\sqrt{${A}}}{\sqrt{${B}}}`, [a, b, false, true], [a, b, false, false], T`En haut, il faut $${A}\geqslant0$ ; en bas, $${B}>0$`],
        [T`\ln\left(\frac{${A}}{${B}}\right)`, [a, b, true, true], [a, Infinity, true, true], T`Il faut une fraction strictement positive : $${A}$ et $${B}$ ont le même signe strict`],
        [T`\frac{1}{\sqrt{${c * c}-x^2}}`, [-c, c, true, true], [-c, c, false, false], T`Il faut $${c * c}-x^2>0$, soit $x^2<${c * c}$`],
        [T`\sqrt{${c * c}-x^2}`, [-c, c, false, false], [-Infinity, c, true, false], T`Il faut $x^2\leqslant${c * c}$`]
      ][t];
      return { enonce: T`Quel est l'ensemble de définition de $f:x\mapsto ${f}$ ?`, attendu: INT(...i, "D=", [er(interv(...e), "Teste les bornes et un point à l'extérieur : chaque morceau de la formule a-t-il un sens ?")]), indices: ["Quelle condition impose un logarithme ? une racine carrée ? un dénominateur ?"], correction: T`${why}. Donc $D=${texIntervalle(interv(...i))}$.` };
    } },
    { niv: 1, nom: "Paire, impaire ou ni l'une ni l'autre ?", gen(r) {
      const a = r.ent(2, 6), X = a === 2 ? "e^{2x}-e^{-2x}" : `e^{${a}x}-e^{-${a}x}`, V = ["Paire", "Impaire", "Ni paire ni impaire"];
      const [f, k, c] = r.choix([
        [T`x^3\cos(${a}x)`, 1, T`$x^3$ change de signe, $\cos(${a}x)$ ne change pas`], [T`\frac{${X}}{x}`, 0, T`Le numérateur et le dénominateur changent tous deux de signe`],
        [T`\ln\left(\frac{${a}+x}{${a}-x}\right)`, 1, T`$f(-x)=\ln\left(\frac{${a}-x}{${a}+x}\right)=-f(x)$, et $D=]-${a}\,;\,${a}[$ est symétrique`], [T`x^2+${a}x`, 2, T`$f(1)=${1 + a}$ et $f(-1)=${1 - a}$`],
        [T`|x|\sin(${a}x)`, 1, T`$|x|$ ne change pas, $\sin(${a}x)$ change de signe`], [T`\ln(x^2+${a})`, 0, T`$(-x)^2=x^2$`], [T`e^{-${a}x^2}`, 0, T`$(-x)^2=x^2$`],
        [T`\ln\left(x+\sqrt{x^2+1}\right)`, 1, T`$f(x)+f(-x)=\ln\left((x^2+1)-x^2\right)=\ln1=0$`], [T`\frac{x}{e^x-1}+\frac{x}{2}`, 0, T`$f(-x)=\frac{-x}{e^{-x}-1}-\frac x2=\frac{xe^x}{e^x-1}-\frac x2=\frac{x}{e^x-1}+x-\frac x2=f(x)$`],
        [T`\cos(${a}x)+\sin(${a}x)`, 2, T`$f(0)=1\neq0$ : $f$ n'est pas impaire. $f\left(\frac{\pi}{${2 * a}}\right)=1$ et $f\left(-\frac{\pi}{${2 * a}}\right)=-1$ : elle n'est pas paire`]
      ]);
      return { enonce: T`La fonction $f:x\mapsto ${f}$, sur son ensemble de définition, est-elle paire ou impaire ?`, attendu: { type: "qcm", choix: V, valeur: k, erreurs: V.map((_, i) => i === k ? null : er(i, T`Écris $f(-x)$ et simplifie. Teste aussi avec un nombre.`)).filter(Boolean) }, indices: [T`Que devient chaque morceau quand on remplace $x$ par $-x$ ?`], correction: T`${c}. <strong>${V[k]}.</strong>` };
    } },
    { niv: 1, nom: "Dériver une composée", gen(r) {
      const a = r.ent(2, 7), b = r.nz(-5, 5), n = r.ent(3, 6), u = affine(a, b);
      const [f, v, e, uu] = r.choix([
        [T`\ln(x^2+${a})`, T`\frac{2x}{x^2+${a}}`, T`\frac{1}{x^2+${a}}`, `x^2+${a}`], [T`e^{-${a}x^2}`, T`-${2 * a}xe^{-${a}x^2}`, T`e^{-${a}x^2}`, `-${a}x^2`],
        [T`\sqrt{x^2+${a}}`, T`\frac{x}{\sqrt{x^2+${a}}}`, T`\frac{1}{2\sqrt{x^2+${a}}}`, `x^2+${a}`], [T`(${u})^{${n}}`, T`${n * a}(${u})^{${n - 1}}`, T`${n}(${u})^{${n - 1}}`, u],
        [T`\cos(${u})`, T`-${a}\sin(${u})`, T`-\sin(${u})`, u], [T`\sin^{${n}}(x)`, T`${n}\cos(x)\sin^{${n - 1}}(x)`, T`${n}\sin^{${n - 1}}(x)`, T`\sin(x)`]
      ]);
      return { enonce: T`Calcule la dérivée de $f:x\mapsto ${f}$.`, attendu: FX(v, [er(e, T`Quelle est la fonction à l'intérieur ? Où est sa dérivée ?`)], { prefixe: "f'(x)=" }), indices: [T`Quelle fonction $u$ reconnais-tu à l'intérieur ? Que vaut $u'$ ?`], correction: T`Avec $u(x)=${uu}$, on applique la règle de la composée. $f'(x)=${v}$.` };
    } },
    { niv: 1, nom: "Trouver une période", gen(r) {
      const a = r.ent(2, 7), [f, v, e, c] = r.choix([
        [T`\cos(${a}x)`, enPi(2, a), T`${2 * a}\pi`, T`$\cos(${a}(x+T))=\cos(${a}x+${a}T)$ : il faut $${a}T=2\pi$`], [T`\tan(${a}x)`, enPi(1, a), enPi(2, a), T`$\tan$ a pour période $\pi$ : il faut $${a}T=\pi$`],
        [T`\sin^2(${a}x)`, enPi(1, a), enPi(2, a), T`$\sin^2(${a}x)=\frac{1-\cos(${2 * a}x)}{2}$ : il faut $${2 * a}T=2\pi$`], [T`|\sin(${a}x)|`, enPi(1, a), enPi(2, a), T`Le sinus change seulement de signe quand l'angle augmente de $\pi$ : il faut $${a}T=\pi$`],
        [T`\cos\left(\frac{\pi x}{${a}}\right)`, String(2 * a), enPi(2, a), T`Il faut $\frac{\pi T}{${a}}=2\pi$`]
      ]);
      return { enonce: T`Quelle est la plus petite période strictement positive de $f:x\mapsto ${f}$ ?`, attendu: RE(v, [er(e, T`Remplace $x$ par $x+T$ : de combien l'angle augmente-t-il ? De combien doit-il augmenter ?`)], { prefixe: "T=" }), indices: [T`De combien l'angle doit-il augmenter pour que la fonction reprenne la même valeur ?`], correction: T`${c}, donc $T=${v}$.` };
    } },
    { niv: 2, nom: "Trouver un extremum", gen(r) {
      const a = r.ent(2, 6), [m, f, I, v, e, c] = r.choix([
        ["maximum", T`xe^{-${a}x}`, T`\mathbb{R}`, T`\frac{1}{${a}e}`, T`\frac{1}{${a}}`, T`$f'(x)=(1-${a}x)e^{-${a}x}$ : le maximum est atteint en $\frac{1}{${a}}$`], ["minimum", T`x-${a}\ln x`, T`]0\,;\,+\infty[`, T`${a}-${a}\ln(${a})`, String(a), T`$f'(x)=\frac{x-${a}}{x}$ : le minimum est atteint en $${a}$`],
        ["minimum", T`\frac{e^{${a}x}}{x}`, T`]0\,;\,+\infty[`, `${a}e`, T`\frac{1}{${a}}`, T`$f'(x)=\frac{(${a}x-1)e^{${a}x}}{x^2}$ : le minimum est atteint en $\frac{1}{${a}}$`], ["maximum", T`\frac{\ln x}{x^{${a}}}`, T`]0\,;\,+\infty[`, T`\frac{1}{${a}e}`, T`e^{\frac{1}{${a}}}`, T`$f'(x)=\frac{1-${a}\ln x}{x^{${a + 1}}}$ : le maximum est atteint en $e^{\frac{1}{${a}}}$`],
        ["maximum", T`${a}x-e^x`, T`\mathbb{R}`, T`${a}\ln(${a})-${a}`, T`\ln(${a})`, T`$f'(x)=${a}-e^x$ : le maximum est atteint en $\ln(${a})$`]
      ]);
      return { enonce: T`Quelle est la valeur du ${m} de $f:x\mapsto ${f}$ sur $${I}$ ?`, attendu: RE(v, [er(e, T`C'est le point où il est atteint. On demande la valeur de $f$ en ce point.`)]), indices: [T`Où $f'$ s'annule-t-elle ? Quel est son signe de part et d'autre ?`, T`Que vaut $f$ en ce point ?`], correction: T`${c}. Sa valeur est $${v}$.` };
    } },
    { niv: 2, nom: "Une dérivée d'ordre élevé", gen(r) {
      const t = r.ent(0, 2);
      if (t === 0) { const a = r.choix([1, -1, 2, -2]), n = Math.abs(a) === 2 ? r.ent(4, 7) : r.ent(8, 40), v = n * a ** (n - 1); return { enonce: T`Soit $f:x\mapsto xe^{${coef(a, "x")}}$. Calcule $f^{(${n})}(0)$.`, attendu: NB(v, [er(String(a ** n), T`Dérive deux fois à la main : que devient le facteur $x$ ?`)]), indices: [T`Calcule $f'$, $f''$ et $f'''$. Quelle formule vois-tu apparaître ?`, "Comment la démontrer pour tout $n$ ?"], correction: T`Par récurrence, $f^{(n)}(x)=${a === 1 ? "(x+n)e^x" : a === -1 ? "(-1)^n(x-n)e^{-x}" : T`\left((${a})^nx+n(${a})^{n-1}\right)e^{${a}x}`.replace(/\(2\)/g, "2")}$. En $0$, avec $n=${n}$ : $${v}$.` }; }
      if (t === 1) { const c = r.oui(), n = r.ent(1990, 2090), v = (c ? [1, 0, -1, 0] : [0, 1, 0, -1])[n % 4]; return { enonce: T`Soit $f=${c ? T`\cos` : T`\sin`}$. Calcule $f^{(${n})}(0)$.`, attendu: NB(v), indices: [T`Que vaut $f^{(4)}$ ?`, T`Quel est le reste de la division de $${n}$ par $4$ ?`], correction: T`$f^{(4)}=f$ et $${n}=4\times${Math.floor(n / 4)}${plus(n % 4)}$. Donc $f^{(${n})}=${n % 4 === 0 ? "f" : n % 4 === 1 ? "f'" : n % 4 === 2 ? "f''" : "f'''"}$, et sa valeur en $0$ est $${v}$.` }; }
      const n = r.ent(4, 7); return { enonce: T`Soit $f:x\mapsto\frac{1}{1-x}$ sur $]-\infty\,;\,1[$. Calcule $f^{(${n})}(0)$.`, attendu: NB(fact(n), [er(String(fact(n - 1)), T`Calcule $f'$, $f''$ et $f'''$ : quels facteurs s'accumulent ?`), er("1", T`$f$ n'est pas une exponentielle : que devient l'exposant quand on dérive $(1-x)^{-1}$ ?`)]), indices: [T`Écris $f(x)=(1-x)^{-1}$. Que donnent les trois premières dérivées ?`], correction: T`Par récurrence, $f^{(n)}(x)=\frac{n!}{(1-x)^{n+1}}$. Donc $f^{(${n})}(0)=${n}!=${fact(n)}$.` };
    } },
    { niv: 2, nom: "Compter les solutions d'une équation", gen(r) {
      const t = r.ent(0, 2);
      if (t === 0) { const a = r.ent(1, 2), M = 2 * a ** 3, k = r.choix([0, 1, -1, M, -M, M + 1, -M - 1, M - 1, M + 4]), n = Math.abs(k) < M ? 3 : Math.abs(k) === M ? 2 : 1; return { enonce: T`Combien l'équation $x^3-${3 * a * a}x=${k}$ a-t-elle de solutions réelles ?`, attendu: NB(n), indices: [T`Étudie $f:x\mapsto x^3-${3 * a * a}x$. Quels sont ses extremums locaux ?`, T`Où se place $${k}$ par rapport à ces deux valeurs ?`], correction: T`$f(x)=x^3-${3 * a * a}x$ croît jusqu'à $f(-${a})=${M}$, décroît jusqu'à $f(${a})=-${M}$, puis croît. ${n === 3 ? T`$${k}$ est strictement entre ces deux valeurs` : n === 2 ? T`$${k}$ est l'une de ces deux valeurs` : T`$${k}$ n'est pas entre ces deux valeurs`} : il y a $${n}$ solution${n > 1 ? "s" : ""}.` }; }
      if (t === 1) { const k = r.nz(-4, 6), n = k < 0 ? 1 : k < 3 ? 0 : 2; return { enonce: T`Combien l'équation $e^x=${coef(k, "x")}$ a-t-elle de solutions réelles ?`, attendu: NB(n), indices: [T`$0$ n'est pas solution : que donne la division par $x$ ?`, T`Quel est le minimum de $x\mapsto\frac{e^x}{x}$ sur $]0\,;\,+\infty[$ ?`], correction: T`L'équation équivaut à $\frac{e^x}{x}=${k}$. Sur $]0\,;\,+\infty[$, cette fonction décroît puis croît, avec un minimum égal à $e\approx2{,}72$ en $1$. Sur $]-\infty\,;\,0[$, elle décroît de $0$ à $-\infty$. ${n === 0 ? T`$0<${k}<e$ : aucune solution` : n === 1 ? T`$${k}<0$ : une seule solution, négative` : T`$${k}>e$ : deux solutions, positives`}.` }; }
      const k = r.choix([-3, -2, 1, 2, 3, 4, 5, 6]), n = k < 0 ? 1 : k < 3 ? 0 : 2, K = Math.abs(k) === 1 ? String(k) : `${k < 0 ? "-" : ""}\\frac{1}{${Math.abs(k)}}`; return { enonce: T`Combien l'équation $xe^{-x}=${K}$ a-t-elle de solutions réelles ?`, attendu: NB(n), indices: [T`Quelles sont les variations de $x\mapsto xe^{-x}$ ? Quelles sont ses limites ?`, T`Compare $${K}$ avec le maximum.`], correction: T`$x\mapsto xe^{-x}$ croît de $-\infty$ à $\frac1e\approx0{,}37$ sur $]-\infty\,;\,1]$, puis décroît vers $0$ sans l'atteindre. ${n === 0 ? T`$${K}>\frac1e$ : aucune solution` : n === 1 ? T`$${K}<0$ : une seule solution, négative` : T`$0<${K}<\frac1e$ : deux solutions`}.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Si $f$ est paire et dérivable sur $\mathbb{R}$, alors $f'$ est impaire.`, true, T`On dérive $f(-x)=f(x)$ : $-f'(-x)=f'(x)$.`],
      [T`Si $f$ est dérivable sur $\mathbb{R}$ et si $f'$ est impaire, alors $f$ est paire.`, true, T`$x\mapsto f(x)-f(-x)$ a pour dérivée $f'(x)+f'(-x)=0$ : elle est constante, et nulle en $0$.`],
      [T`Si $f$ est dérivable sur $\mathbb{R}$ et si $f'$ est paire, alors $f$ est impaire.`, false, T`$f(x)=x+1$ : $f'=1$ est paire, mais $f(0)\neq0$.`],
      [T`Si $f$ est strictement croissante et dérivable sur $\mathbb{R}$, alors $f'(x)>0$ pour tout $x$.`, false, T`$x\mapsto x^3$ est strictement croissante et sa dérivée est nulle en $0$.`],
      [T`Si $f'(x)<0$ pour tout $x\in\mathbb{R}^*$, alors $f$ est décroissante sur $\mathbb{R}^*$.`, false, T`$f(x)=\frac1x$ : $f(-1)=-1<f(1)=1$. $\mathbb{R}^*$ n'est pas un intervalle.`],
      [T`Si $f$ est paire, alors $g\circ f$ est paire, quelle que soit $g$.`, true, T`$g(f(-x))=g(f(x))$.`],
      [T`Pour tout $x>0$, $\ln x\leqslant x-1$.`, true, T`C'est $\ln(1+t)\leqslant t$ avec $t=x-1>-1$.`],
      [T`Si $f'(a)=0$, alors $f$ a un maximum ou un minimum local en $a$.`, false, T`$x\mapsto x^3$ en $0$ : $f'$ ne change pas de signe.`]
    ], { faux: T`Cherche un contre-exemple avec $x^3$, $\frac1x$ ou une fonction affine.`, indice: T`Teste sur $x\mapsto x^2$, $x\mapsto x^3$, $x\mapsto\frac1x$.` }) }
  ],
  rediger: [
    { id: "produit-racine-e", titre: T`Un produit qui tend vers $\sqrt e$`, minutes: 25,
      enonce: T`1. Montrer que, pour tout $x\geqslant0$, $x-\frac{x^2}{2}\leqslant\ln(1+x)\leqslant x$.<br>2. Pour $n\in\mathbb{N}^*$, on pose $P_n=\prod_{k=1}^{n}\left(1+\frac{k}{n^2}\right)$. Déduire de la question 1 un encadrement de $\ln(P_n)$.<br>3. Montrer que $P_n$ tend vers $\sqrt e$.`,
      indices: [T`Question 1 : quelles différences faut-il étudier ? Quel est le signe de leurs dérivées ?`, T`Question 2 : que devient le logarithme d'un produit ? Que valent $\sum k$ et $\sum k^2$ ?`, T`Question 3 : les deux membres de l'encadrement ont-ils la même limite ?`],
      corrige: [
        T`<strong>1.</strong> L'inégalité de droite est dans le cours. Soit $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ sur $[0\,;\,+\infty[$. $g'(x)=\frac{1}{1+x}-1+x=\frac{x^2}{1+x}\geqslant0$ : $g$ est croissante et $g(0)=0$, donc $g(x)\geqslant0$.`,
        T`<strong>2.</strong> $\ln(P_n)=\sum_{k=1}^{n}\ln\left(1+\frac{k}{n^2}\right)$. Avec $x=\frac{k}{n^2}\geqslant0$, on additionne : $\sum_{k=1}^{n}\frac{k}{n^2}-\sum_{k=1}^{n}\frac{k^2}{2n^4}\leqslant\ln(P_n)\leqslant\sum_{k=1}^{n}\frac{k}{n^2}$. Donc $\frac{n+1}{2n}-\frac{(n+1)(2n+1)}{12n^3}\leqslant\ln(P_n)\leqslant\frac{n+1}{2n}$.`,
        T`<strong>3.</strong> $\frac{n+1}{2n}\to\frac12$ et $\frac{(n+1)(2n+1)}{12n^3}\to0$. D'après le théorème des gendarmes, $\ln(P_n)\to\frac12$. L'exponentielle est continue : $P_n\to e^{\frac12}=\sqrt e$.`
      ],
      bareme: [[3, "Question 1 : j'étudie une différence et je conclus avec sa valeur en 0."], [1, "Je traite les deux inégalités."], [2, "Question 2 : j'additionne les encadrements terme à terme."], [2, "Je calcule les deux sommes."], [2, "Question 3 : j'utilise les gendarmes, puis l'exponentielle."]] },
    { id: "sauvetage", titre: "Le trajet le plus rapide", minutes: 25,
      enonce: T`Une maîtresse-nageuse est sur la plage, à $a$ mètres du bord de l'eau. Un nageur appelle à $b$ mètres du bord, dans l'eau. Le bord est droit, et les deux points du bord les plus proches d'elle et de lui sont distants de $d$ mètres. Elle court à la vitesse $v_1$, entre dans l'eau au point d'abscisse $x\in[0\,;\,d]$ du bord, puis nage à la vitesse $v_2$. Les nombres $a$, $b$, $d$, $v_1$, $v_2$ sont strictement positifs.<br>1. Montrer que la durée du trajet est $T(x)=\frac{\sqrt{a^2+x^2}}{v_1}+\frac{\sqrt{b^2+(d-x)^2}}{v_2}$ et calculer $T'(x)$.<br>2. Montrer que $x\mapsto\frac{x}{\sqrt{a^2+x^2}}$ est strictement croissante sur $[0\,;\,+\infty[$. En déduire que $T'$ est strictement croissante sur $[0\,;\,d]$.<br>3. Montrer que $T$ atteint son minimum en un point et un seul.<br>4. On note $i_1$ et $i_2$ les angles que font les deux parties du trajet avec la perpendiculaire au bord. Que vérifient-ils pour le trajet le plus rapide ?`,
      indices: [T`Question 2 : quelle est la dérivée ? Que devient $\frac{d-x}{\sqrt{b^2+(d-x)^2}}$ quand $x$ augmente ?`, T`Question 3 : quels sont les signes de $T'(0)$ et de $T'(d)$ ?`, T`Question 4 : que représente $\frac{x}{\sqrt{a^2+x^2}}$ dans le triangle rectangle ?`],
      corrige: [
        T`<strong>1.</strong> D'après le théorème de Pythagore, elle court $\sqrt{a^2+x^2}$ mètres et nage $\sqrt{b^2+(d-x)^2}$ mètres. $T'(x)=\frac{x}{v_1\sqrt{a^2+x^2}}-\frac{d-x}{v_2\sqrt{b^2+(d-x)^2}}$.`,
        T`<strong>2.</strong> Soit $h(x)=\frac{x}{\sqrt{a^2+x^2}}$. $h'(x)=\frac{a^2}{(a^2+x^2)\sqrt{a^2+x^2}}>0$ : $h$ est strictement croissante. De même, $u\mapsto\frac{u}{\sqrt{b^2+u^2}}$ est strictement croissante. Avec $u=d-x$, qui décroît quand $x$ augmente, le second terme de $T'$, précédé du signe moins, est strictement croissant. Donc $T'$ est strictement croissante.`,
        T`<strong>3.</strong> $T'(0)=-\frac{d}{v_2\sqrt{b^2+d^2}}<0$ et $T'(d)=\frac{d}{v_1\sqrt{a^2+d^2}}>0$. $T'$ est continue et strictement croissante : elle s'annule en un point $x_0$ et un seul. $T$ décroît sur $[0\,;\,x_0]$ puis croît sur $[x_0\,;\,d]$, strictement : son minimum est atteint en $x_0$ seulement.`,
        T`<strong>4.</strong> $\sin i_1=\frac{x_0}{\sqrt{a^2+x_0^2}}$ et $\sin i_2=\frac{d-x_0}{\sqrt{b^2+(d-x_0)^2}}$. $T'(x_0)=0$ s'écrit $\frac{\sin i_1}{v_1}=\frac{\sin i_2}{v_2}$ : c'est la loi de la réfraction de la lumière, qui suit elle aussi le trajet le plus rapide.`
      ],
      bareme: [[2, "Question 1 : je justifie T et je calcule sa dérivée."], [3, "Question 2 : je montre les deux croissances, sans oublier le signe moins."], [3, "Question 3 : je trouve les signes aux bornes et je conclus avec la continuité et la stricte monotonie."], [2, "Question 4 : je reconnais les sinus et j'écris la relation."]] }
  ]
},
/* ================================================================== 4.2 */
"puissances-reelles": {
  exos: [
    { niv: 1, nom: "Un seul logarithme", gen(r) {
      const a = r.ent(2, 5), p = r.ent(2, 3), b = r.hors(2, 12, [a, a ** p]), m = r.oui(), q = m ? Q(a ** p, b) : Q(a ** p * b), v = T`\ln\left(${texQ(q)}\right)`;
      return { enonce: T`Écris $${p}\ln(${a})${m ? "-" : "+"}\ln(${b})$ sous la forme $\ln(c)$.`, attendu: RE(v, [er(T`\ln\left(${m ? texQ(Q(p * a, b)) : p * a * b}\right)`, T`$${p}\ln(${a})$ est-il $\ln(${p}\times${a})$ ?`), er(m ? T`\ln(${a ** p * b})` : T`\ln(${a ** p + b})`, m ? "Que devient une différence de logarithmes ?" : "Que devient une somme de logarithmes ?")].filter((e, i) => i || p * a !== a ** p), { forme: "un-ln" }), indices: [T`À quoi est égal $${p}\ln(${a})$ ? Et une ${m ? "différence" : "somme"} de logarithmes ?`], correction: T`$${p}\ln(${a})=\ln(${a}^{${p}})=\ln(${a ** p})$. On obtient $${v}$.` };
    } },
    { niv: 1, nom: "Regrouper des exposants", gen(r) {
      const a = r.ent(1, 5), q = r.ent(2, 5), p = r.hors(1, 9, [q, 2 * q]), t = r.ent(0, 2), P = texQ(Q(p, q)), s = t === 0 ? qSub(Q(2 * a + 1, 2), Q(p, q)) : t === 1 ? qSub(Q(2 * p, q), Q(a)) : Q(2 * a + 1, 4);
      const X = k => k === 1 ? "x" : `x^{${k}}`, f = [T`\frac{${X(a)}\sqrt{x}}{x^{${P}}}`, T`\left(x^{${P}}\right)^2\times x^{-${a}}`, T`\sqrt{${X(a)}\sqrt{x}}`][t], c = [T`${a}+\frac12-${P}`, T`2\times${P}-${a}`, T`\frac12\left(${a}+\frac12\right)`][t];
      return { enonce: T`Pour $x>0$, on écrit $${f}$ sous la forme $x^\alpha$. Que vaut $\alpha$ ?`, attendu: NB(texQ(s), t === 1 ? [er(texQ(qSub(qMul(Q(p, q), Q(p, q)), Q(a))), T`Une puissance de puissance : que fait-on des exposants ?`)] : t === 2 ? [er(texQ(Q(2 * a + 1, 2)), "La grande racine porte sur tout.")] : [er(texQ(qAdd(Q(2 * a + 1, 2), Q(p, q))), "Que devient l'exposant du dénominateur ?")], { prefixe: T`\alpha=` }), indices: [T`Quel est l'exposant qui correspond à $\sqrt x$ ?`, "Que fait-on des exposants dans un produit ? dans un quotient ? dans une puissance de puissance ?"], correction: T`${t === 1 ? T`On multiplie les exposants pour le carré, puis on les additionne pour le produit` : T`$\sqrt x=x^{\frac12}$`}. Donc $\alpha=${c}=${texQ(s)}$.` };
    } },
    { niv: 1, nom: "Dériver une puissance", gen(r) {
      const q = r.ent(2, 5), p = r.hors(1, 7, [q, 2 * q, 3 * q]), al = Q(p, q), be = qSub(al, Q(1)), a = r.ent(2, 7), t = r.ent(0, 3), A = texQ(al), B = texQ(be);
      const [f, v, e, c] = [
        [T`x^{${A}}`, T`${A}x^{${B}}`, T`${A}x^{${A}}`, "L'exposant est constant : on applique la règle."], [T`${a}^x`, T`\ln(${a})\,${a}^x`, T`x\times${a}^{x-1}`, T`Ici, c'est l'exposant qui varie : $${a}^x=e^{x\ln(${a})}$.`],
        [T`x^{-${A}}`, T`-${A}x^{-${texQ(qAdd(al, Q(1)))}}`, T`-${A}x^{${qVal(al) === 1 ? "0" : texQ(qSub(Q(1), al))}}`, T`L'exposant est constant et négatif : on lui enlève $1$.`], [T`(x^2+1)^{${A}}`, T`${texQ(qMul(al, Q(2)))}x(x^2+1)^{${B}}`.replace(/^1x/, "x"), T`${A}(x^2+1)^{${B}}`, T`C'est une composée, avec $u(x)=x^2+1$ et $u'(x)=2x$.`]
      ][t];
      return { enonce: T`Calcule la dérivée de $f:x\mapsto ${f}$ sur $]0\,;\,+\infty[$.`, attendu: FX(v, [er(e, t === 1 ? T`Cette règle demande un exposant constant. Comment écrire $${a}^x$ avec une exponentielle ?` : t === 3 ? T`Où est la dérivée de $x^2+1$ ?` : "De combien l'exposant diminue-t-il ?")], { prefixe: "f'(x)=", points: POSITIFS }), indices: [T`Qu'est-ce qui varie : la base ou l'exposant ?`], correction: T`${c} $f'(x)=${v}$.` };
    } },
    { niv: 1, nom: "Logarithmes de base 2, de base 10", gen(r) {
      const t = r.ent(0, 3), a = r.ent(2, 7), [b, n, m, pr] = r.choix([[4, 3, 2, 2], [8, 2, 3, 2], [9, 3, 2, 3], [27, 2, 3, 3], [25, 3, 2, 5], [16, 3, 4, 2], [8, 5, 3, 2], [4, 5, 2, 2]]);
      const [f, v, c] = [[T`\log_2\left(${2 ** a}\sqrt{2}\right)`, Q(2 * a + 1, 2), T`$${2 ** a}\sqrt2=2^{${a}}\times2^{\frac12}$`], [T`\log_{10}\left(${"0{,}" + "0".repeat(a - 1) + "1"}\right)`, Q(-a), T`Ce nombre est $10^{-${a}}$`], [T`\log_{${b}}(${pr ** n})`, Q(n, m), T`$${b}=${pr}^{${m}}$ et $${pr ** n}=${pr}^{${n}}$, donc $${pr ** n}=${b}^{\frac{${n}}{${m}}}$`], [T`\log_2\left(\frac{1}{${2 ** a}}\right)`, Q(-a), T`$\frac{1}{${2 ** a}}=2^{-${a}}$`]][t];
      return { enonce: T`Calcule $${f}$.`, attendu: NB(texQ(v), t === 2 ? [er(texQ(Q(m, n)), "Quel nombre élève-t-on à quelle puissance ?")] : []), indices: [T`$\log_a(x)$ est l'exposant qu'il faut donner à $a$ pour obtenir $x$. Lequel convient ici ?`], correction: T`${c}. La réponse est $${texQ(v)}$.` };
    } },
    { niv: 2, nom: "Limites par croissances comparées", gen(r) {
      const n = r.ent(2, 9), a = r.ent(2, 5), INF = T`+\infty`;
      const [f, ou, v, c, e] = r.choix([
        [T`x^{${n}}e^{-${a}x}`, INF, "0", T`$\frac{x^{${n}}}{e^{${a}x}}\to0$ par croissances comparées`], [T`\frac{(\ln x)^{${n}}}{\sqrt x}`, INF, "0", T`Toute puissance de $\ln x$ est négligeable devant $x^{\frac12}$`], [T`x^{\frac{1}{${n}}}\ln x`, "0", "0", T`$x^\alpha|\ln x|\to0$ en $0$, pour tout $\alpha>0$`],
        [T`\frac{e^{${a}x}}{x^{${n}}}`, INF, T`+\infty`, T`C'est l'inverse d'une quantité strictement positive qui tend vers $0$`], [T`${n}\ln x-x`, INF, T`-\infty`, T`On met $x$ en facteur : $x\left(${n}\frac{\ln x}{x}-1\right)$, et la parenthèse tend vers $-1$`],
        [T`x^{\frac{${n}}{x}}`, INF, "1", T`On écrit $e^{${n}\frac{\ln x}{x}}$, et l'exposant tend vers $0$`], [T`\left(1+\frac{${a}}{x}\right)^x`, INF, `e^{${a}}`, T`On écrit $e^{x\ln\left(1+\frac{${a}}{x}\right)}$. Avec $h=\frac{${a}}{x}$, l'exposant est $${a}\,\frac{\ln(1+h)}{h}$, qui tend vers $${a}$`, "1"], [T`x^{${n}x}`, "0", "1", T`On écrit $e^{${n}x\ln x}$, et $x\ln x\to0$`, "0"]
      ]);
      return { enonce: T`Quelle est la limite de $${f}$ quand $x$ tend vers $${ou}$${ou === "0" ? T`, avec $x>0$` : ""} ?`, attendu: LIM(v, e !== undefined ? [er(e, "La base et l'exposant varient en même temps. Que donne l'écriture avec une exponentielle ?")] : []), indices: [T`Est-ce une forme indéterminée ? Laquelle ?`, T`Peux-tu faire apparaître $\frac{\ln x}{x^\alpha}$, $\frac{x^\alpha}{e^{\beta x}}$ ou $x^\alpha\ln x$ ?`], correction: T`${c}. La limite est $${v}$.` };
    } },
    { niv: 2, nom: "Équations avec des puissances", gen(r) {
      const t = r.ent(0, 2);
      if (t === 0) { const b = r.ent(2, 3), i = r.ent(0, 2), j = r.hors(0, 3, [i]), p = b ** i, q = b ** j; return { enonce: T`Résous dans $\mathbb{R}$ l'équation $${b * b}^x-${p + q}\times${b}^x+${p * q}=0$.`, attendu: ENS([i, j], undefined, [er(`${p};${q}`, T`Ce sont les valeurs de $${b}^x$. Que vaut $x$ ?`)]), indices: [T`Quel lien y a-t-il entre $${b * b}^x$ et $${b}^x$ ?`], correction: T`Avec $X=${b}^x$ : $X^2-${p + q}X+${p * q}=0$, donc $X=${p}$ ou $X=${q}$. Comme $${b}^{${i}}=${p}$ et $${b}^{${j}}=${q}$, $x=${i}$ ou $x=${j}$.` }; }
      if (t === 1) { const a = r.ent(-4, 3), b = a + r.ent(1, 4), d = r.ent(1, 4), c = (b - a + d) * d; return { enonce: T`Résous dans $\mathbb{R}$ l'équation $\ln(${affine(1, -a)})+\ln(${affine(1, -b)})=\ln(${c})$.`, attendu: ENS([b + d], undefined, [er(`${b + d};${a - d}`, T`Pour chacune de ces valeurs, les deux logarithmes existent-ils ?`)]), indices: ["Pour quels $x$ l'équation a-t-elle un sens ?", "Que devient la somme de deux logarithmes ?"], correction: T`Il faut $x>${b}$. L'équation équivaut alors à $(${affine(1, -a)})(${affine(1, -b)})=${c}$, dont les racines sont $${b + d}$ et $${a - d}$. Seule $${b + d}$ convient.` }; }
      const [p, q] = r.choix([[2, 3], [3, 2], [3, 4], [2, 5], [4, 3]]), k = r.ent(2, q === 5 ? 3 : 5); return { enonce: T`Résous dans $]0\,;\,+\infty[$ l'équation $x^{\frac{${p}}{${q}}}=${k ** p}$.`, attendu: ENS([k ** q], undefined, [er(String(k), T`Remplace dans l'équation. Quelle puissance faut-il encore prendre ?`)]), indices: [T`À quelle puissance élever les deux membres pour obtenir $x$ ?`], correction: T`On élève à la puissance $\frac{${q}}{${p}}$ : $x=${k ** p}^{\frac{${q}}{${p}}}=\left(${k}^{${p}}\right)^{\frac{${q}}{${p}}}=${k}^{${q}}=${k ** q}$.` };
    } },
    { niv: 2, nom: T`Dériver $u(x)^{v(x)}$`, gen(r) {
      const a = r.ent(2, 5), [f, x, v, e] = r.choix([
        [T`x^{${a}x}`, T`${a}x\ln x`, T`${a}(\ln(x)+1)x^{${a}x}`, T`${a}x\cdot x^{${a}x-1}`], [T`x^{\frac{${a}}{x}}`, T`\frac{${a}\ln x}{x}`, T`\frac{${a}(1-\ln(x))}{x^2}x^{\frac{${a}}{x}}`, T`\frac{${a}}{x}x^{\frac{${a}}{x}-1}`],
        [T`x^{${a}\ln x}`, T`${a}(\ln x)^2`, T`\frac{${2 * a}\ln(x)}{x}x^{${a}\ln(x)}`, T`${a}\ln(x)x^{${a}\ln(x)-1}`], [T`(x+${a})^x`, T`x\ln(x+${a})`, T`\left(\ln(x+${a})+\frac{x}{x+${a}}\right)(x+${a})^x`, T`x(x+${a})^{x-1}`]
      ]);
      return { enonce: T`Calcule la dérivée de $f:x\mapsto ${f}$ sur $]0\,;\,+\infty[$.`, attendu: FX(v, [er(e, T`Cette règle demande un exposant constant. Comment écrire $f$ avec une exponentielle ?`)], { prefixe: "f'(x)=", points: POSITIFS }), indices: [T`Que faut-il écrire à la place de $u^v$ ?`, T`Quelle est la dérivée de l'exposant ?`], correction: T`$f(x)=e^{${x}}$. On multiplie $f(x)$ par la dérivée de l'exposant : $f'(x)=${v}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tous $a>0$ et $b>0$, $\ln(a+b)=\ln a+\ln b$.`, false, T`Avec $a=b=1$ : $\ln2$ d'un côté, $0$ de l'autre.`],
      [T`Pour tout $x>0$ et tout réel $\alpha$, $x^\alpha>0$.`, true, T`$x^\alpha$ est une exponentielle.`],
      [T`Si $\alpha<\beta$, alors $x^\alpha<x^\beta$ pour tout $x>0$.`, false, T`Avec $x=\frac12$ : $x>x^2$. C'est vrai pour $x>1$.`],
      [T`$2^{100}>10^{30}$.`, true, T`$2^{10}=1024>10^3$, puis on élève à la puissance $10$.`],
      [T`Il existe un réel $A$ tel que $\ln x\leqslant x^{0{,}01}$ pour tout $x\geqslant A$.`, true, T`$\frac{\ln x}{x^{0{,}01}}\to0$ : ce quotient finit par être inférieur à $1$.`],
      [T`Pour tout $x>0$, $\left(x^3\right)^2=x^9$.`, false, T`Avec $x=2$ : $8^2=64=2^6$. On multiplie les exposants.`],
      [T`Si $u_n\to1$, alors $(u_n)^n\to1$.`, false, T`$\left(1+\frac1n\right)^n\to e$.`],
      [T`Sur $[0\,;\,+\infty[$, $x\mapsto x^{\frac13}$ est la bijection réciproque de $x\mapsto x^3$.`, true, T`$\left(x^3\right)^{\frac13}=\left(x^{\frac13}\right)^3=x$ pour $x>0$, et c'est vrai aussi en $0$.`]
    ], { faux: T`Teste avec $x=\frac12$, $x=1$ ou $x=2$.`, indice: T`Écris les puissances avec une exponentielle, ou teste sur un exemple.` }) }
  ],
  rediger: [
    { id: "racine-n-de-n", titre: T`Le plus grand des $n^{\frac1n}$`, minutes: 25,
      enonce: T`1. Étudier les variations de $f:x\mapsto x^{\frac1x}$ sur $]0\,;\,+\infty[$ et sa limite en $+\infty$.<br>2. Pour quel entier $n\geqslant1$ le nombre $n^{\frac1n}$ est-il le plus grand ?<br>3. Trouver tous les couples d'entiers $(a,b)$ tels que $1\leqslant a<b$ et $a^b=b^a$.`,
      indices: [T`Question 1 : quel est le signe de la dérivée de $\frac{\ln x}{x}$ ?`, T`Question 2 : entre quels entiers se trouve $e$ ? Comment comparer $2^{\frac12}$ et $3^{\frac13}$ sans calculatrice ?`, T`Question 3 : que vaut $f(a)$ par rapport à $f(b)$ ? Où peut se trouver $a$ ?`],
      corrige: [
        T`<strong>1.</strong> $f(x)=e^{\frac{\ln x}{x}}$. La dérivée de $\frac{\ln x}{x}$ est $\frac{1-\ln x}{x^2}$, du signe de $1-\ln x$. $f$ est strictement croissante sur $]0\,;\,e]$ et strictement décroissante sur $[e\,;\,+\infty[$. $\frac{\ln x}{x}\to0$, donc $f(x)\to1$ en $+\infty$.`,
        T`<strong>2.</strong> $2<e<3$ : le plus grand des nombres $f(n)$ est $f(2)$ ou $f(3)$. On compare les puissances sixièmes : $\left(2^{\frac12}\right)^6=8$ et $\left(3^{\frac13}\right)^6=9$. C'est donc $3^{\frac13}$, pour $n=3$.`,
        T`<strong>3.</strong> $a^b=b^a$ équivaut à $\frac{\ln a}{a}=\frac{\ln b}{b}$, soit $f(a)=f(b)$. $f$ est strictement monotone sur $]0\,;\,e]$ et sur $[e\,;\,+\infty[$ : $a$ et $b$ sont de part et d'autre de $e$, donc $a=1$ ou $a=2$. Si $a=1$, $b=1$ : exclu. Si $a=2$, $b=4$ convient, car $2^4=4^2=16$, et c'est le seul $b>e$ possible car $f$ est injective sur $[e\,;\,+\infty[$. L'unique couple est $(2,4)$.`
      ],
      bareme: [[3, "Question 1 : j'écris f avec une exponentielle et je donne ses variations."], [1, "Je trouve la limite."], [2, "Question 2 : je compare les deux seuls candidats avec une méthode exacte."], [2, "Question 3 : je traduis l'égalité avec f."], [2, "J'élimine les autres cas et je conclus."]] },
    { id: "chiffres", titre: "Combien de chiffres ?", minutes: 20,
      enonce: T`On donne $\log_{10}2\approx0{,}30103$, $\log_{10}7\approx0{,}8451$ et $\log_{10}8\approx0{,}9031$.<br>1. Montrer qu'un entier $N\geqslant1$ a $\lfloor\log_{10}N\rfloor+1$ chiffres dans son écriture décimale.<br>2. Combien de chiffres $2^{2026}$ a-t-il ?<br>3. Quel est son premier chiffre ?<br>4. Montrer que $\log_{10}2$ est irrationnel.`,
      indices: [T`Question 1 : entre quelles puissances de $10$ se trouvent les entiers à $p$ chiffres ?`, T`Question 3 : si $\log_{10}N=609+t$, que vaut $\frac{N}{10^{609}}$ ?`, T`Question 4 : si $\log_{10}2=\frac pq$, quelle égalité d'entiers obtiens-tu ?`],
      corrige: [
        T`<strong>1.</strong> $N$ a $p$ chiffres si et seulement si $10^{p-1}\leqslant N<10^p$. $\log_{10}$ est strictement croissante : cela équivaut à $p-1\leqslant\log_{10}N<p$, c'est-à-dire $\lfloor\log_{10}N\rfloor=p-1$.`,
        T`<strong>2.</strong> $\log_{10}\left(2^{2026}\right)=2026\log_{10}2\approx609{,}887$. Donc $2^{2026}$ a $610$ chiffres.`,
        T`<strong>3.</strong> $2^{2026}=10^{609}\times10^t$ avec $t\approx0{,}887$. Comme $\log_{10}7<t<\log_{10}8$, $7<10^t<8$ : le premier chiffre est $7$.`,
        T`<strong>4.</strong> Supposons $\log_{10}2=\frac pq$ avec $p$ et $q$ entiers strictement positifs. Alors $2^q=10^p$. Or $5$ divise $10^p$ et ne divise pas $2^q$ : c'est impossible.`
      ],
      bareme: [[3, "Question 1 : j'encadre N par deux puissances de 10 et j'utilise la croissance."], [2, "Question 2 : je trouve 610 chiffres."], [2, "Question 3 : je sépare la partie entière et je compare avec les valeurs données."], [3, "Question 4 : je raisonne par l'absurde et je trouve la contradiction."]] }
  ]
},
/* ================================================================== 4.3 */
"reciproques": {
  exos: [
    { niv: 1, nom: "Valeurs à connaître", gen(r) {
      const f = r.choix(["arcsin", "arccos", "arctan"]), S = [["0", 0, 1], [T`\frac12`, 1, 6], [T`\frac{\sqrt2}{2}`, 1, 4], [T`\frac{\sqrt3}{2}`, 1, 3], ["1", 1, 2]], Tn = [["0", 0, 1], [T`\frac{1}{\sqrt3}`, 1, 6], ["1", 1, 4], [T`\sqrt3`, 1, 3]];
      const [x, n, d] = r.choix(f === "arctan" ? Tn : S), neg = n && r.oui(), X = (neg ? "-" : "") + x;
      const v = f === "arccos" ? (neg ? [d + 2 * n, 2 * d] : [d - 2 * n, 2 * d]) : [neg ? -n : n, d], F = `\\${f}`;
      const e = f === "arccos" ? (neg ? [er(enPi(2 * n - d, 2 * d), T`$\arccos$ prend ses valeurs dans $[0\,;\,\pi]$.`)] : n ? [er(enPi(n, d), "C'est l'angle dont le sinus vaut ce nombre.")] : []) : neg ? [er(enPi(2 * d - n, d), T`Le résultat doit être dans $\left[-\frac\pi2\,;\,\frac\pi2\right]$.`)] : [];
      return { enonce: T`Calcule $${F}\left(${X}\right)$.`, attendu: RE(enPi(...v), e.filter(x => x.valeur !== enPi(...v))), indices: [T`Quel angle a pour ${f === "arcsin" ? "sinus" : f === "arccos" ? "cosinus" : "tangente"} $${X}$ ? Dans quel intervalle faut-il le chercher ?`], correction: T`$${enPi(...v)}$ est dans ${f === "arccos" ? T`$[0\,;\,\pi]$` : f === "arcsin" ? T`$\left[-\frac\pi2\,;\,\frac\pi2\right]$` : T`$\left]-\frac\pi2\,;\,\frac\pi2\right[$`} et ${f === "arcsin" ? "son sinus" : f === "arccos" ? "son cosinus" : "sa tangente"} vaut $${X}$.` };
    } },
    { niv: 1, nom: "Revenir dans le bon intervalle", gen(r) {
      const d = r.choix([5, 7, 9]), f = r.choix(["arcsin", "arccos", "arctan"]), k = d - 1 >> 1, g = { arcsin: "sin", arccos: "cos", arctan: "tan" }[f]; let n; do n = r.ent(-2 * d, 3 * d); while (n % d === 0 || (f === "arccos" ? n >= 0 && n <= d : Math.abs(n) <= k));
      let m = ((n % (2 * d)) + 2 * d) % (2 * d); if (m > d) m -= 2 * d; const v = f === "arccos" ? Math.abs(m) : f === "arcsin" ? (2 * m > d ? d - m : 2 * m < -d ? -d - m : m) : (2 * m > d ? m - d : 2 * m < -d ? m + d : m);
      const I = f === "arccos" ? T`[0\,;\,\pi]` : f === "arcsin" ? T`\left[-\frac\pi2\,;\,\frac\pi2\right]` : T`\left]-\frac\pi2\,;\,\frac\pi2\right[`;
      return { enonce: `Simplifie $\\${f}\\left(\\${g}\\left(${enPi(n, d)}\\right)\\right)$.`, attendu: RE(enPi(v, d), [er(enPi(n, d), T`Cet angle est-il dans $${I}$ ?`)]), indices: [T`Dans quel intervalle le résultat doit-il se trouver ?`, `Quel angle de cet intervalle a ${f === "arctan" ? "la même tangente" : f === "arcsin" ? "le même sinus" : "le même cosinus"} ?`], correction: T`On cherche l'angle de $${I}$ qui a ${f === "arctan" ? "la même tangente" : f === "arcsin" ? "le même sinus" : "le même cosinus"} que $${enPi(n, d)}$ : c'est $${enPi(v, d)}$.` };
    } },
    { niv: 1, nom: "Composer sans calculatrice", gen(r) {
      const [p, q, h] = r.choix(TRIPLETS), a = r.ent(2, 5), F = (n, d) => texQ(Q(n, d)), P = F(p, h);
      const [f, v, e, c] = r.choix([
        [T`\cos\left(\arcsin\left(${P}\right)\right)`, Q(q, h), null, T`$\cos(\arcsin x)=\sqrt{1-x^2}$, car l'angle est dans $\left[-\frac\pi2\,;\,\frac\pi2\right]$, où le cosinus est positif`], [T`\sin\left(\arccos\left(-${P}\right)\right)`, Q(q, h), null, T`$\sin(\arccos x)=\sqrt{1-x^2}$, car l'angle est dans $[0\,;\,\pi]$, où le sinus est positif`],
        [T`\tan\left(\arcsin\left(${P}\right)\right)`, Q(p, q), Q(q, p), T`Le sinus vaut $${P}$ et le cosinus $${F(q, h)}$`], [T`\cos\left(\arctan\left(${F(p, q)}\right)\right)`, Q(q, h), Q(p, h), T`$\frac{1}{\cos^2t}=1+\tan^2t=\frac{${h * h}}{${q * q}}$, et le cosinus est positif`],
        [T`\sin\left(2\arctan(${a})\right)`, Q(2 * a, 1 + a * a), null, T`$\sin(2t)=\frac{2\tan t}{1+\tan^2t}$`], [T`\cos\left(2\arcsin\left(${P}\right)\right)`, qSub(Q(1), Q(2 * p * p, h * h)), null, T`$\cos(2t)=1-2\sin^2t$`]
      ]);
      return { enonce: T`Calcule $${f}$.`, attendu: RE(texQ(v), e ? [er(texQ(e), "Dessine un triangle rectangle : quel côté est opposé à l'angle ?")] : []), indices: [T`Appelle $t$ l'angle. Que connais-tu de lui ? Dans quel intervalle est-il ?`, T`Quelle formule relie ce que tu connais à ce que tu cherches ?`], correction: T`${c}. On obtient $${texQ(v)}$.` };
    } },
    { niv: 1, nom: "Dériver avec arctan et arcsin", gen(r) {
      const a = r.ent(2, 5), A2 = a * a, dans = { points: [-.8, -.5, -.2, .1, .35, .6, .85].map(t => t * a) }, petit = { points: [-.8, -.5, -.2, .1, .35, .6, .85].map(t => t / a) };
      const [f, v, e, x = {}] = r.choix([
        [T`\arctan(${a}x)`, T`\frac{${a}}{1+${A2}x^2}`, T`\frac{1}{1+${A2}x^2}`], [T`\arctan(x^2)`, T`\frac{2x}{1+x^4}`, T`\frac{1}{1+x^4}`], [T`\arcsin\left(\frac{x}{${a}}\right)`, T`\frac{1}{\sqrt{${A2}-x^2}}`, T`\frac{1}{\sqrt{1-\frac{x^2}{${A2}}}}`, dans],
        [T`\arctan(e^{${a}x})`, T`\frac{${a}e^{${a}x}}{1+e^{${2 * a}x}}`, T`\frac{1}{1+e^{${2 * a}x}}`], [T`\arctan(\sqrt x)`, T`\frac{1}{2\sqrt{x}(1+x)}`, T`\frac{1}{1+x}`, { points: POSITIFS }], [T`\arccos(${a}x)`, T`-\frac{${a}}{\sqrt{1-${A2}x^2}}`, T`-\frac{1}{\sqrt{1-${A2}x^2}}`, petit],
        [T`x\arctan(${a}x)`, T`\arctan(${a}x)+\frac{${a}x}{1+${A2}x^2}`, T`\frac{${a}}{1+${A2}x^2}`]
      ]);
      const pr = f.startsWith("x");
      return { enonce: T`Calcule la dérivée de $f:x\mapsto ${f}$, là où elle existe.`, attendu: FX(v, [er(e, pr ? "C'est un produit : quelle règle s'applique ?" : "Il manque un facteur : quelle est la fonction à l'intérieur ?")], { prefixe: "f'(x)=", ...x }), indices: [pr ? "Quelle est la dérivée d'un produit ?" : T`Quelle fonction $u$ est à l'intérieur ? Que vaut $u'$ ?`], correction: T`${pr ? T`On dérive le produit` : T`On applique la règle de la composée`} : $f'(x)=${v}$.` };
    } },
    { niv: 2, nom: "Somme de deux arctangentes", gen(r) {
      const [p, q] = r.choix([[1, 2], [2, 3], [1, 4], [3, 5], [2, 5], [3, 4], [1, 5], [5, 7], [1, 6], [4, 5]]), t = r.oui(), a = t ? Q(p, q) : Q(q, p), b = t ? Q(q - p, q + p) : Q(q + p, q - p), at = x => x.d === 1 ? T`\arctan(${x.n})` : T`\arctan\left(${texQ(x)}\right)`;
      return { enonce: T`Calcule $${at(a)}+${at(b)}$.`, attendu: RE(t ? enPi(1, 4) : enPi(3, 4), t ? [er(enPi(5, 4), T`Chaque terme est strictement inférieur à $\frac\pi2$ : où est la somme ?`)] : [er(enPi(-1, 4), "La somme de deux nombres positifs peut-elle être négative ?")]), indices: [T`Que vaut la tangente de cette somme ?`, T`Compare chaque terme à $\arctan1$. Dans quel intervalle est la somme ?`], correction: T`Avec $a=${texQ(a)}$ et $b=${texQ(b)}$, la tangente de la somme est $\frac{a+b}{1-ab}=${t ? 1 : -1}$. ${t ? T`Les deux nombres sont entre $0$ et $1$ : la somme est dans $\left]0\,;\,\frac\pi2\right[$` : T`Les deux nombres sont supérieurs à $1$ : la somme est dans $\left]\frac\pi2\,;\,\pi\right[$`}. Elle vaut $${t ? enPi(1, 4) : enPi(3, 4)}$.` };
    } },
    { niv: 2, nom: "Résoudre une équation", gen(r) {
      const [p, q, h] = r.choix(TRIPLETS), k = r.ent(2, 6), [P, R] = r.choix([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]]), F = (n, d) => texQ(Q(n, d)), t = r.ent(0, 4);
      const [e, v, er1, c] = [
        [T`\arcsin(x)=\arccos\left(${F(p, h)}\right)`, F(q, h), F(p, h), T`Soit $t=\arccos\left(${F(p, h)}\right)$. Son cosinus est positif, donc $t\in\left[0\,;\,\frac\pi2\right]$ : l'équation équivaut à $x=\sin t=\sqrt{1-\cos^2t}=${F(q, h)}$`],
        [T`\arccos(x)=\arcsin\left(${F(p, h)}\right)`, F(q, h), F(p, h), T`Soit $t=\arcsin\left(${F(p, h)}\right)\in\left[0\,;\,\frac\pi2\right]\subset[0\,;\,\pi]$ : l'équation équivaut à $x=\cos t=\sqrt{1-\sin^2t}=${F(q, h)}$`],
        [T`\arctan(x)=2\arctan\left(\frac{1}{${k}}\right)`, F(2 * k, k * k - 1), F(2, k), T`$\arctan\frac{1}{${k}}<\frac\pi4$, donc le second membre est dans $\left]0\,;\,\frac\pi2\right[$. L'équation équivaut à $x=\tan(2t)=\frac{2\tan t}{1-\tan^2t}$ avec $\tan t=\frac{1}{${k}}$, soit $x=${F(2 * k, k * k - 1)}$`],
        [T`\arccos(x)=2\arcsin\left(${F(P, R)}\right)`, F(R * R - 2 * P * P, R * R), F(2 * P, R), T`Le second membre est dans $[0\,;\,\pi]$. L'équation équivaut à $x=\cos(2t)=1-2\sin^2t$ avec $\sin t=${F(P, R)}$, soit $x=${F(R * R - 2 * P * P, R * R)}$`],
        [T`\arcsin(x)=\arccos\left(-${F(p, h)}\right)`, null, F(q, h), T`$\arccos\left(-${F(p, h)}\right)>\frac\pi2$, et $\arcsin$ ne dépasse jamais $\frac\pi2$ : il n'y a pas de solution`]
      ][t];
      return { enonce: T`Résous l'équation $${e}$.`, attendu: ENS(v === null ? [] : [v], undefined, [er(er1, v === null ? T`Compare les deux membres à $\frac\pi2$.` : "Remplace dans l'équation : les deux angles sont-ils égaux ?")]), indices: ["Dans quel intervalle se trouve chaque membre ?", "Quelle fonction trigonométrique appliquer aux deux membres ? L'équation obtenue est-elle équivalente ?"], correction: T`${c}.` };
    } },
    { niv: 2, nom: "Constante, mais laquelle ?", gen(r) {
      const [A, n, d, B, inv] = r.choix([["1", 1, 4, "", "1"], [T`\sqrt3`, 1, 3, T`\sqrt3\,`, T`\frac{1}{\sqrt3}`]]), g = T`\arctan\left(\frac{${A}+x}{1-${B}x}\right)-\arctan(x)`;
      const [f, I, v, e, c] = r.choix([
        [g, T`\left]${inv}\,;\,+\infty\right[`, [n - d, d], [n, d], T`La limite en $+\infty$ du premier terme est $\arctan\left(-${inv}\right)=-${enPi(1, 2 * d / (d - 2 * n))}$`], [g, T`\left]-\infty\,;\,${inv}\right[`, [n, d], [n - d, d], T`$0$ est dans cet intervalle, et $f(0)=\arctan(${A})$`],
        [T`\arcsin\left(2x\sqrt{1-x^2}\right)+2\arcsin(x)`, T`\left[\frac{\sqrt2}{2}\,;\,1\right]`, [1, 1], [0, 1], T`$f(1)=\arcsin(0)+2\arcsin(1)$`], [T`\arccos(2x^2-1)+2\arccos(x)`, "[-1\\,;\\,0]", [2, 1], [0, 1], T`$f(0)=\arccos(-1)+2\arccos(0)$`],
        [T`\arctan\left(\frac{2x}{1-x^2}\right)-2\arctan(x)`, T`]1\,;\,+\infty[`, [-1, 1], [0, 1], T`En $+\infty$, le premier terme tend vers $0$ et $2\arctan(x)$ vers $\pi$`], [T`\arctan\left(\frac{2x}{1-x^2}\right)-2\arctan(x)`, T`]-\infty\,;\,-1[`, [1, 1], [0, 1], T`En $-\infty$, le premier terme tend vers $0$ et $2\arctan(x)$ vers $-\pi$`]
      ]);
      return { enonce: T`Sur $${I}$, la fonction $f:x\mapsto ${f}$ est constante. Quelle est sa valeur ?`, attendu: RE(enPi(...v), [er(enPi(...e), "Cette valeur convient sur un autre intervalle. Calcule en un point de celui-ci, ou prends une limite.")]), indices: ["Quel point de cet intervalle, ou quelle limite, donne un calcul simple ?"], correction: T`Sa dérivée est nulle à l'intérieur de cet intervalle : il suffit d'une valeur ou d'une limite. ${c}. La constante est $${enPi(...v)}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tout réel $x$, $\tan(\arctan x)=x$.`, true, T`$\arctan x$ est l'angle de $\left]-\frac\pi2\,;\,\frac\pi2\right[$ dont la tangente est $x$.`],
      [T`Pour tout réel $t$ dont la tangente existe, $\arctan(\tan t)=t$.`, false, T`Avec $t=\pi$ : $\arctan0=0$.`],
      [T`$\arccos$ est une fonction paire.`, false, T`$\arccos(-1)=\pi$ et $\arccos(1)=0$.`],
      [T`Pour tout $x\in[-1\,;\,1]$, $\arccos(-x)=\pi-\arccos x$.`, true, T`$\pi-\arccos x$ est dans $[0\,;\,\pi]$ et son cosinus est $-x$.`],
      [T`$\arcsin$ est dérivable en $1$.`, false, T`$\sin'\left(\frac\pi2\right)=0$ : la courbe de $\arcsin$ a une tangente verticale au point d'abscisse $1$.`],
      [T`$\arctan2+\arctan3=\arctan(-1)$.`, false, T`Le premier membre est positif, le second est négatif. La somme vaut $\frac{3\pi}{4}$.`],
      [T`Pour tout $x\in[-1\,;\,1]$, $\cos(\arcsin x)=\sin(\arccos x)$.`, true, T`Les deux valent $\sqrt{1-x^2}$.`],
      [T`$|\arctan x|\leqslant|x|$ pour tout réel $x$.`, true, T`Pour $x\geqslant0$, $x-\arctan x$ a pour dérivée $\frac{x^2}{1+x^2}\geqslant0$ et vaut $0$ en $0$. $\arctan$ est impaire.`]
    ], { faux: T`Cherche un contre-exemple avec $x=-1$ ou avec un angle hors de l'intervalle.`, indice: T`Dans quel intervalle chaque fonction prend-elle ses valeurs ?` }) }
  ],
  rediger: [
    { id: "machin", titre: T`La formule de Machin`, minutes: 30,
      enonce: T`En 1706, John Machin calcule cent décimales de $\pi$ grâce à la formule $4\arctan\frac15-\arctan\frac{1}{239}=\frac\pi4$. On note $\theta=\arctan\frac15$.<br>1. Calculer $\tan(2\theta)$, puis $\tan(4\theta)$.<br>2. Calculer $\tan\left(4\theta-\frac\pi4\right)$.<br>3. Démontrer la formule de Machin.<br>4. Montrer que, pour tout $x\geqslant0$, $x-\frac{x^3}{3}\leqslant\arctan x\leqslant x$. En déduire que $3{,}14<\pi<3{,}19$.`,
      indices: [T`Question 1 : quelle formule donne $\tan(2t)$ ?`, T`Question 3 : la tangente donne l'angle à $\pi$ près. Comment encadrer $4\theta$ avec $\arctan x\leqslant x$ ?`, T`Question 4 : quelles différences étudier ? Quel membre utiliser pour chaque arctangente ?`],
      corrige: [
        T`<strong>1.</strong> $\tan(2\theta)=\frac{2\times\frac15}{1-\frac{1}{25}}=\frac{5}{12}$, puis $\tan(4\theta)=\frac{2\times\frac{5}{12}}{1-\frac{25}{144}}=\frac{120}{119}$.`,
        T`<strong>2.</strong> $\tan\left(4\theta-\frac\pi4\right)=\frac{\frac{120}{119}-1}{1+\frac{120}{119}}=\frac{1}{239}$.`,
        T`<strong>3.</strong> $0<\theta\leqslant\frac15$, car $\arctan x\leqslant x$ pour $x\geqslant0$. Donc $-\frac\pi4<4\theta-\frac\pi4\leqslant\frac45-\frac\pi4<\frac\pi2$. Dans $\left]-\frac\pi2\,;\,\frac\pi2\right[$, un angle est déterminé par sa tangente : $4\theta-\frac\pi4=\arctan\frac{1}{239}$.`,
        T`<strong>4.</strong> $x-\arctan x$ a pour dérivée $\frac{x^2}{1+x^2}\geqslant0$, et $\arctan x-x+\frac{x^3}{3}$ a pour dérivée $\frac{1}{1+x^2}-1+x^2=\frac{x^4}{1+x^2}\geqslant0$. Ces deux fonctions sont nulles en $0$ : elles sont positives sur $[0\,;\,+\infty[$.`,
        T`Alors $\pi=16\arctan\frac15-4\arctan\frac{1}{239}\geqslant16\left(\frac15-\frac{1}{375}\right)-\frac{4}{239}>3{,}14$. Et $\pi\leqslant\frac{16}{5}-4\left(\frac{1}{239}-\frac{1}{3\times239^3}\right)<3{,}19$.`
      ],
      bareme: [[2, "Question 1 : je trouve les deux tangentes."], [1, "Question 2 : je trouve la troisième."], [3, "Question 3 : j'encadre l'angle avant de conclure."], [2, "Question 4 : je démontre les deux inégalités."], [2, "J'utilise le bon membre pour chaque terme."]] },
    { id: "telescope-arctan", titre: "Des sommes d'arctangentes qui se télescopent", minutes: 25,
      enonce: T`1. Montrer que, pour tout $x\geqslant0$, $\arctan(x+1)-\arctan(x)=\arctan\left(\frac{1}{1+x+x^2}\right)$.<br>2. Pour $n\in\mathbb{N}$, on pose $S_n=\sum_{k=0}^{n}\arctan\left(\frac{1}{1+k+k^2}\right)$. Calculer $S_n$ et sa limite.<br>3. De la même façon, calculer la limite de $T_n=\sum_{k=1}^{n}\arctan\left(\frac{2}{k^2}\right)$.`,
      indices: [T`Question 1 : dans quel intervalle est la différence du premier membre ? Quelle est sa tangente ?`, T`Question 2 : quels termes se simplifient ?`, T`Question 3 : que vaut $1+(k-1)(k+1)$ ?`],
      corrige: [
        T`<strong>1.</strong> Soit $\delta=\arctan(x+1)-\arctan(x)$. $\arctan$ est strictement croissante et à valeurs dans $\left[0\,;\,\frac\pi2\right[$ sur $[0\,;\,+\infty[$, donc $0<\delta<\frac\pi2$. De plus, $\tan\delta=\frac{(x+1)-x}{1+x(x+1)}=\frac{1}{1+x+x^2}$. Donc $\delta=\arctan\left(\frac{1}{1+x+x^2}\right)$.`,
        T`<strong>2.</strong> $S_n=\sum_{k=0}^{n}\left(\arctan(k+1)-\arctan(k)\right)=\arctan(n+1)-\arctan(0)=\arctan(n+1)$. Donc $S_n\to\frac\pi2$.`,
        T`<strong>3.</strong> Soit $k\geqslant1$ et $\delta=\arctan(k+1)-\arctan(k-1)\in\left]0\,;\,\frac\pi2\right[$. $\tan\delta=\frac{2}{1+(k+1)(k-1)}=\frac{2}{k^2}$, donc $\delta=\arctan\left(\frac{2}{k^2}\right)$. On sépare en deux sommes télescopiques en ajoutant et en retranchant $\arctan(k)$ : $T_n=\arctan(n+1)-\arctan(1)+\arctan(n)-\arctan(0)$. Donc $T_n\to\frac\pi2+\frac\pi2-\frac\pi4=\frac{3\pi}{4}$.`
      ],
      bareme: [[2, "Question 1 : je calcule la tangente de la différence."], [2, "J'encadre la différence avant de conclure."], [2, "Question 2 : je reconnais une somme télescopique."], [2, "Question 3 : je trouve la bonne différence."], [2, "Je traite les termes qui restent et je donne la limite."]] }
  ]
},
/* ================================================================== 4.4 */
"hyperboliques": {
  exos: [
    { niv: 1, nom: "Calculer une valeur", gen(r) {
      const a = r.ent(2, 7), inv = r.oui(.35), c = r.oui(), x = inv ? T`-\ln(${a})` : T`\ln(${a})`, v = Q((c ? a * a + 1 : a * a - 1) * (inv && !c ? -1 : 1), 2 * a), o = Q((c ? a * a - 1 : a * a + 1), 2 * a);
      return { enonce: T`Calcule $${c ? CHF : SHF}\left(${x}\right)$.`, attendu: NB(texQ(v), [er(texQ(o), c ? T`$${CHF}$ est la partie paire de l'exponentielle : quel signe y a-t-il entre $e^x$ et $e^{-x}$ ?` : T`$${SHF}$ est la partie impaire de l'exponentielle : quel signe y a-t-il entre $e^x$ et $e^{-x}$ ?`), er(texQ(Q(c ? 0 : 1)), T`Que vaut $e^{-\ln(${a})}$ ? Ce n'est pas $-${a}$.`)].filter(e => e.valeur !== texQ(v))), indices: [T`Que valent $e^x$ et $e^{-x}$ pour ce nombre ?`], correction: T`$e^{\ln(${a})}=${a}$ et $e^{-\ln(${a})}=\frac{1}{${a}}$. Donc le résultat est $\frac12\left(${inv ? T`\frac{1}{${a}}` : a}${c ? "+" : "-"}${inv ? a : T`\frac{1}{${a}}`}\right)=${texQ(v)}$.` };
    } },
    { niv: 1, nom: "De l'un à l'autre", gen(r) {
      const [p, q, h] = r.choix(TRIPLETS), t = r.ent(0, 2), neg = r.oui(), a = r.ent(1, 5);
      if (t === 0) { const v = Q(neg ? -p : p, q); return { enonce: T`On sait que $${CHF}(x)=${texQ(Q(h, q))}$ et que $x${neg ? "<" : ">"}0$. Calcule $${SHF}(x)$.`, attendu: NB(texQ(v)), indices: [T`Quelle formule relie $${CHF}$ et $${SHF}$ ?`, T`Quel est le signe de $${SHF}(x)$ ?`], correction: T`$${SHF}^2(x)=${CHF}^2(x)-1=${texQ(Q(p * p, q * q))}$. $${SHF}(x)$ est du signe de $x$ : $${SHF}(x)=${texQ(v)}$.` }; }
      if (t === 1) { const s = Q(neg ? -p : p, q); return { enonce: T`On sait que $${SHF}(x)=${texQ(s)}$. Calcule $${CHF}(x)$.`, attendu: NB(texQ(Q(h, q))), indices: [T`Quelle formule relie $${CHF}$ et $${SHF}$ ? Quel est le signe de $${CHF}(x)$ ?`], correction: T`$${CHF}^2(x)=1+${SHF}^2(x)=${texQ(Q(h * h, q * q))}$ et $${CHF}(x)>0$. Donc $${CHF}(x)=${texQ(Q(h, q))}$.` }; }
      return { enonce: T`On sait que $${SHF}(x)=${neg ? -a : a}$. Calcule $${CHF}(x)$.`, attendu: RE(T`\sqrt{${1 + a * a}}`, a > 1 ? [er(T`\sqrt{${a * a - 1}}`, T`$${CHF}^2=1+${SHF}^2$, ou $${CHF}^2=${SHF}^2-1$ ?`)] : []), indices: [T`Quelle formule relie $${CHF}$ et $${SHF}$ ? Quel est le signe de $${CHF}(x)$ ?`], correction: T`$${CHF}^2(x)=1+${SHF}^2(x)=${1 + a * a}$ et $${CHF}(x)>0$. Donc $${CHF}(x)=\sqrt{${1 + a * a}}$.` };
    } },
    { niv: 1, nom: "Dériver avec ch et sh", gen(r) {
      const a = r.ent(2, 5), [f, v, e, m] = r.choix([
        [T`${CHF}(${a}x)`, T`${a}\,${SHF}(${a}x)`, T`-${a}\,${SHF}(${a}x)`, T`Quel est le signe dans $${CHF}'$ ?`], [T`x\,${SHF}(x)-${CHF}(x)`, T`x\,${CHF}(x)`, T`${CHF}(x)-${SHF}(x)`, "Le premier terme est un produit : quelle règle s'applique ?"], [T`${CHF}^2(x)`, T`2\,${CHF}(x)\,${SHF}(x)`, T`2\,${CHF}(x)`, T`C'est $u^2$ : où est $u'$ ?`],
        [T`\ln(${CHF}(${a}x))`, T`\frac{${a}\,${SHF}(${a}x)}{${CHF}(${a}x)}`, T`\frac{1}{${CHF}(${a}x)}`, T`C'est $\ln u$ : où est $u'$ ?`], [T`e^{${SHF}(${a}x)}`, T`${a}\,${CHF}(${a}x)e^{${SHF}(${a}x)}`, T`e^{${SHF}(${a}x)}`, T`C'est $e^u$ : où est $u'$ ?`], [T`${SHF}(x^${a})`, T`${a}x^{${a - 1}}\,${CHF}(x^${a})`.replace("^{1}", ""), T`${CHF}(x^${a})`, T`Quelle est la fonction à l'intérieur ?`]
      ]);
      return { enonce: T`Calcule la dérivée de $f:x\mapsto ${f}$.`, attendu: FX(v, [er(e, m)], { prefixe: "f'(x)=" }), indices: [T`Quelles sont les dérivées de $${CHF}$ et de $${SHF}$ ?`, "Est-ce un produit, une composée ?"], correction: T`$${CHF}'=${SHF}$ et $${SHF}'=${CHF}$. On obtient $f'(x)=${v}$.` };
    } },
    { niv: 1, nom: "Tangente hyperbolique", mpsi: true, gen(r) {
      const t = r.ent(0, 2), a = r.ent(2, 6);
      if (t === 0) { const v = Q(a * a - 1, a * a + 1); return { enonce: T`Calcule $${THF}\left(\ln(${a})\right)$.`, attendu: NB(texQ(v), [er(texQ(Q(a - 1, a + 1)), T`Que vaut $e^{-\ln(${a})}$ ?`)]), indices: [T`Que valent $e^x$ et $e^{-x}$ pour ce nombre ?`], correction: T`$\frac{${a}-\frac{1}{${a}}}{${a}+\frac{1}{${a}}}=${texQ(v)}$.` }; }
      if (t === 1) { const y = Q(a - 1, a + 1); return { enonce: T`Résous l'équation $${THF}(x)=${texQ(y)}$.`, attendu: RE(T`\frac{\ln(${a})}{2}`, [er(T`\ln(${a})`, T`C'est $2x$, ou $x$ ?`)], { prefixe: "x=" }), indices: [T`Multiplie en haut et en bas par $e^x$ : que devient $${THF}(x)$ en fonction de $e^{2x}$ ?`], correction: T`$${THF}(x)=\frac{e^{2x}-1}{e^{2x}+1}$. L'équation donne $e^{2x}=${a}$, donc $x=\frac{\ln(${a})}{2}$.` }; }
      return { enonce: T`Calcule la dérivée de $f:x\mapsto ${THF}(${a}x)$.`, attendu: FX(T`\frac{${a}}{${CHF}^2(${a}x)}`, [er(T`\frac{1}{${CHF}^2(${a}x)}`, "Quelle est la fonction à l'intérieur ?"), er(T`\frac{-${a}}{${CHF}^2(${a}x)}`, T`$${THF}$ est-elle croissante ou décroissante ?`)], { prefixe: "f'(x)=", points: [-1.1, -.7, -.3, .2, .5, .9].map(x => x / a) }), indices: [T`Quelle est la dérivée de $${THF}$ ?`], correction: T`$${THF}'=\frac{1}{${CHF}^2}$, et la fonction à l'intérieur a pour dérivée $${a}$ : $f'(x)=\frac{${a}}{${CHF}^2(${a}x)}=${a}\left(1-${THF}^2(${a}x)\right)$.` };
    } },
    { niv: 2, nom: "Équation avec ch et sh", gen(r) {
      const p = r.ent(1, 4), q = r.hors(1, 5, [p]), a = 1 + p * q, b = 1 - p * q, L = k => k === 1 ? "0" : T`\ln(${k})`;
      return { enonce: T`Résous dans $\mathbb{R}$ l'équation $${a}\,${CHF}(x)${b < 0 ? "-" : "+"}${Math.abs(b) === 1 ? "" : Math.abs(b) + "\\,"}${SHF}(x)=${p + q}$.`, attendu: ENS([L(p), L(q)], undefined, [er(`${p};${q}`, T`Ce sont les valeurs de $e^x$. Que vaut $x$ ?`)]), indices: [T`Que devient l'équation si on écrit tout avec $X=e^x$ ?`, "Pour chaque valeur trouvée, que vaut $x$ ?"], correction: T`Avec $X=e^x$, l'équation s'écrit $X+\frac{${p * q}}{X}=${p + q}$, soit $X^2-${p + q}X+${p * q}=0$. Donc $X=${p}$ ou $X=${q}$, deux nombres strictement positifs : $x=${L(p)}$ ou $x=${L(q)}$.` };
    } },
    { niv: 2, nom: "Chercher une limite", gen(r) {
      const a = r.ent(2, 6), INF = T`+\infty`, [f, ou, v, c, e] = r.choix([
        [T`\frac{${CHF}(${a}x)}{e^{${a}x}}`, INF, T`\frac12`, T`Ce quotient vaut $\frac{1+e^{-${2 * a}x}}{2}$`, "1"], [T`${a}x-\ln\left(${CHF}(${a}x)\right)`, INF, T`\ln(2)`, T`$\ln\left(${CHF}(${a}x)\right)=\ln\left(\frac{e^{${a}x}}{2}\left(1+e^{-${2 * a}x}\right)\right)=${a}x-\ln2+\ln\left(1+e^{-${2 * a}x}\right)$`, "0"],
        [T`\frac{${SHF}(${a}x)}{x}`, "0", String(a), T`C'est le taux d'accroissement de $x\mapsto ${SHF}(${a}x)$ en $0$ : sa limite est la dérivée en $0$, $${a}\,${CHF}(0)$`, "1"], [T`\frac{${CHF}(x)}{x^{${a}}}`, INF, INF, T`$${CHF}(x)\geqslant\frac{e^x}{2}$, et $\frac{e^x}{x^{${a}}}\to+\infty$ par croissances comparées`],
        [T`\frac{${SHF}(2x)}{${CHF}^2(x)}`, INF, "2", T`$${SHF}(2x)=2\,${SHF}(x)\,${CHF}(x)$, donc le quotient vaut $2\frac{${SHF}(x)}{${CHF}(x)}=2\,\frac{1-e^{-2x}}{1+e^{-2x}}$`, "1"], [T`e^{-${a}x}\,${SHF}(${a}x)`, T`-\infty`, T`-\infty`, T`Cette expression vaut $\frac{1-e^{-${2 * a}x}}{2}$, et $e^{-${2 * a}x}\to+\infty$ quand $x\to-\infty$`]
      ]);
      return { enonce: T`Quelle est la limite de $${f}$ quand $x$ tend vers $${ou}$ ?`, attendu: LIM(v, e !== undefined ? [er(e, ou === "0" ? T`La limite de $\frac{${SHF}(u)}{u}$ en $0$ est bien $1$. Que vaut $u$ ici ?` : T`Reviens aux exponentielles : lequel des deux termes domine ? Avec quel coefficient ?`)] : []), indices: [ou === "0" ? "Reconnais-tu un taux d'accroissement ?" : T`Quelle exponentielle domine ? Que se passe-t-il si tu la mets en facteur ?`], correction: T`${c}. La limite est $${v}$.` };
    } },
    { niv: 2, nom: "Trouver un minimum", gen(r) {
      const [p, q, h] = r.choix(TRIPLETS), k = r.ent(1, 2), s = r.signe(), A = k * h, B = k * p, S = k * (h + s * p), D = k * (h - s * p);
      return { enonce: T`Quel est le minimum de $f:x\mapsto ${A}\,${CHF}(x)${s < 0 ? "-" : "+"}${B}\,${SHF}(x)$ sur $\mathbb{R}$ ?`, attendu: NB(k * q, [er(String(A), T`C'est $f(0)$. Que vaut $f'(0)$ ?`), er(String(A - B), T`$${CHF}$ et $${SHF}$ ne sont pas bornées comme $\cos$ et $\sin$. Étudie $f$.`)].filter(e => +e.valeur !== k * q)), indices: [T`Pour quelle valeur de $e^{2x}$ la dérivée s'annule-t-elle ?`, T`Que vaut alors $f(x)$ ?`], correction: T`$f(x)=\frac{${coef(S, "e^x")}+${coef(D, "e^{-x}")}}{2}$ et $f'(x)=\frac{${coef(S, "e^x")}-${coef(D, "e^{-x}")}}{2}$, qui s'annule en changeant de signe quand $e^{2x}=${texQ(Q(D, S))}$. Alors $${coef(S, "e^x")}=${coef(D, "e^{-x}")}=\sqrt{${S}\times${D}}=${k * q}$, et $f(x)=${k * q}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Pour tout réel $x$, $\mathrm{ch}(x)>|\mathrm{sh}(x)|$.`, true, T`$\mathrm{ch}^2(x)=1+\mathrm{sh}^2(x)>\mathrm{sh}^2(x)$, et $\mathrm{ch}(x)>0$.`],
      [T`Pour tout réel $x$, $\mathrm{sh}(2x)=2\,\mathrm{sh}(x)\,\mathrm{ch}(x)$.`, true, T`$\frac{(e^x-e^{-x})(e^x+e^{-x})}{2}=\frac{e^{2x}-e^{-2x}}{2}$.`],
      [T`$\mathrm{ch}$ réalise une bijection de $\mathbb{R}$ sur $[1\,;\,+\infty[$.`, false, T`Elle est paire : $\mathrm{ch}(1)=\mathrm{ch}(-1)$. C'est vrai sur $[0\,;\,+\infty[$.`],
      [T`Pour tout $x\geqslant0$, $\mathrm{sh}(x)\leqslant x$.`, false, T`C'est le contraire : $\mathrm{sh}(1)\approx1{,}18$. La dérivée de $\mathrm{sh}(x)-x$ est $\mathrm{ch}(x)-1\geqslant0$.`],
      [T`Pour tous réels $a$ et $b$, $\mathrm{ch}(a+b)=\mathrm{ch}(a)\,\mathrm{ch}(b)-\mathrm{sh}(a)\,\mathrm{sh}(b)$.`, false, T`Avec $a=b=1$, le second membre vaut $1$ et $\mathrm{ch}(2)>1$. C'est un signe plus.`],
      [T`$\mathrm{ch}$ est égale à sa dérivée seconde.`, true, T`$\mathrm{ch}''=\mathrm{sh}'=\mathrm{ch}$.`],
      [T`Pour tout réel $x$, $\left(\mathrm{ch}(x)+\mathrm{sh}(x)\right)^5=\mathrm{ch}(5x)+\mathrm{sh}(5x)$.`, true, T`Les deux membres valent $e^{5x}$.`],
      [T`Pour tout réel $x$, $\mathrm{ch}(x)\leqslant e^x$.`, false, T`Pour $x<0$, $e^{-x}>e^x$, donc $\mathrm{ch}(x)>e^x$.`]
    ], { faux: T`Cherche un contre-exemple avec $x=1$ ou $x=-1$.`, indice: T`Écris tout avec $e^x$ et $e^{-x}$.` }) }
  ],
  rediger: [
    { id: "somme-hyperbolique", titre: "Une somme de cosinus hyperboliques", minutes: 20,
      enonce: T`Soit $x\neq0$ et $n\in\mathbb{N}$.<br>1. Montrer que $\sum_{k=0}^{n}e^{kx}=e^{\frac{nx}{2}}\times\frac{\mathrm{sh}\left(\frac{(n+1)x}{2}\right)}{\mathrm{sh}\left(\frac x2\right)}$.<br>2. En déduire $C_n=\sum_{k=0}^{n}\mathrm{ch}(kx)$ et $D_n=\sum_{k=0}^{n}\mathrm{sh}(kx)$.<br>3. Quelle est la limite de l'expression trouvée pour $C_n$ quand $x$ tend vers $0$ ? Était-ce prévisible ?`,
      indices: [T`Question 1 : quelle exponentielle mettre en facteur dans $1-e^{(n+1)x}$ et dans $1-e^x$ ?`, T`Question 2 : que donne la formule quand on remplace $x$ par $-x$ ?`, T`Question 3 : quelle est la limite de $\frac{\mathrm{sh}(u)}{u}$ en $0$ ?`],
      corrige: [
        T`<strong>1.</strong> $e^x\neq1$, donc la somme vaut $\frac{1-e^{(n+1)x}}{1-e^x}$. Or $1-e^{u}=-2e^{\frac u2}\,\mathrm{sh}\left(\frac u2\right)$. Le quotient vaut $\frac{e^{\frac{(n+1)x}{2}}\,\mathrm{sh}\left(\frac{(n+1)x}{2}\right)}{e^{\frac x2}\,\mathrm{sh}\left(\frac x2\right)}$, d'où la formule.`,
        T`<strong>2.</strong> On note $R=\frac{\mathrm{sh}\left(\frac{(n+1)x}{2}\right)}{\mathrm{sh}\left(\frac x2\right)}$, qui ne change pas quand on remplace $x$ par $-x$. Donc $\sum_{k=0}^{n}e^{-kx}=e^{-\frac{nx}{2}}R$. La demi-somme et la demi-différence donnent $C_n=\mathrm{ch}\left(\frac{nx}{2}\right)R$ et $D_n=\mathrm{sh}\left(\frac{nx}{2}\right)R$.`,
        T`<strong>3.</strong> $\frac{\mathrm{sh}(u)}{u}\to\mathrm{sh}'(0)=1$ en $0$. Donc $\mathrm{sh}\left(\frac{(n+1)x}{2}\right)$ est le produit de $\frac{(n+1)x}{2}$ par une quantité qui tend vers $1$, et $\mathrm{sh}\left(\frac x2\right)$ le produit de $\frac x2$ par une quantité qui tend vers $1$. Leur quotient $R$ tend vers $n+1$, et $C_n\to n+1$. C'est normal : chacun des $n+1$ termes $\mathrm{ch}(kx)$ tend vers $1$.`
      ],
      bareme: [[2, "Question 1 : je reconnais une somme géométrique et je vérifie que la raison n'est pas 1."], [2, "Je fais apparaître les deux sinus hyperboliques."], [3, "Question 2 : j'utilise x et −x, puis la demi-somme et la demi-différence."], [2, "Question 3 : je trouve la limite."], [1, "Je l'explique."]] },
    { id: "cable", titre: "Le câble suspendu", minutes: 30,
      enonce: T`Un câble homogène est suspendu entre deux poteaux de même hauteur. La physique montre que sa forme est la courbe d'une fonction $y$ deux fois dérivable sur $\mathbb{R}$ telle que $y''=\frac1a\sqrt{1+(y')^2}$, où $a>0$ dépend du câble et de sa tension. On place l'axe des ordonnées au point le plus bas, avec $y(0)=a$ et $y'(0)=0$.<br>1. Vérifier que $x\mapsto a\,\mathrm{ch}\left(\frac xa\right)$ convient.<br>2. Réciproquement, soit $y$ une solution. On pose $z=y'$ et $u=z+\sqrt{1+z^2}$. Montrer que $u'=\frac ua$ et en déduire $u$.<br>3. Montrer que $z=\frac12\left(u-\frac1u\right)$ et conclure.<br>4. Les poteaux sont en $x=-L$ et $x=L$. Exprimer la flèche du câble, c'est-à-dire la différence de hauteur entre les points d'accroche et le point le plus bas.`,
      indices: [T`Question 1 : que vaut $1+\mathrm{sh}^2$ ?`, T`Question 2 : que vaut $z'$ ? Peux-tu mettre $u$ en facteur dans $u'$ ?`, T`Question 3 : que vaut $\frac1u$, après multiplication par $\sqrt{1+z^2}-z$ ?`],
      corrige: [
        T`<strong>1.</strong> Si $y(x)=a\,\mathrm{ch}\left(\frac xa\right)$, alors $y'(x)=\mathrm{sh}\left(\frac xa\right)$ et $y''(x)=\frac1a\,\mathrm{ch}\left(\frac xa\right)$. Or $\sqrt{1+\mathrm{sh}^2}=\mathrm{ch}$, car $\mathrm{ch}>0$. De plus $y(0)=a$ et $y'(0)=0$.`,
        T`<strong>2.</strong> $z'=\frac1a\sqrt{1+z^2}$. Donc $u'=z'+\frac{zz'}{\sqrt{1+z^2}}=z'\,\frac{\sqrt{1+z^2}+z}{\sqrt{1+z^2}}=\frac ua$. Comme $u(0)=1$, $u(x)=e^{\frac xa}$.`,
        T`<strong>3.</strong> $\left(\sqrt{1+z^2}+z\right)\left(\sqrt{1+z^2}-z\right)=1$, donc $\frac1u=\sqrt{1+z^2}-z$ et $u-\frac1u=2z$. Ainsi $y'(x)=z(x)=\mathrm{sh}\left(\frac xa\right)$. On intègre : $y(x)=a\,\mathrm{ch}\left(\frac xa\right)+c$, et $y(0)=a$ donne $c=0$.`,
        T`<strong>4.</strong> La flèche est $y(L)-y(0)=a\left(\mathrm{ch}\left(\frac La\right)-1\right)$.`
      ],
      bareme: [[2, "Question 1 : je vérifie l'équation et les deux conditions."], [3, "Question 2 : je calcule u' et je résous l'équation obtenue."], [3, "Question 3 : je trouve z, puis y avec sa constante."], [2, "Question 4 : je donne la flèche."]] }
  ]
},
/* ================================================================== 4.5 */
"primitives": {
  exos: [
    { niv: 1, nom: "Terme à terme", gen(r) {
      const n = r.ent(2, 5), a = r.nz(-6, 6), b = r.nz(-5, 5), k = r.ent(2, 5), t = r.ent(0, 3), H = qc(Q(a, n + 1), `x^{${n + 1}}`), L = coef(b, T`\ln(x)`), z = [[T`\cos(${k}x)`, T`\frac{\sin(${k}x)}{${k}}`, T`+${k}\sin(${k}x)`], [T`\sin(${k}x)`, T`-\frac{\cos(${k}x)}{${k}}`, T`-${k}\cos(${k}x)`], [`e^{${k}x}`, `\\frac{e^{${k}x}}{${k}}`, `+${k}e^{${k}x}`], [T`\sqrt x`, T`\frac{2x\sqrt{x}}{3}`, T`+\frac{1}{2\sqrt{x}}`]][t];
      return { enonce: T`Trouve une primitive sur $]0\,;\,+\infty[$ de $f:x\mapsto ${coef(a, `x^{${n}}`)}${b < 0 ? "-" : "+"}\frac{${Math.abs(b)}}{x}+${z[0]}$.`, attendu: PRIM(`${H}${sg(L)}${sg(z[1])}`, [er(`${H}${sg(L)}${z[2]}`, T`Dérive ton dernier terme : retrouves-tu $${z[0]}$ ?`)], { points: POSITIFS }), indices: ["Traite chaque terme à part. Laquelle de ces fonctions usuelles reconnais-tu à chaque fois ?", "As-tu contrôlé en dérivant ?"], correction: T`On intègre terme à terme : $F(x)=${H}${sg(L)}${sg(z[1])}$, à une constante près.` };
    } },
    { niv: 1, nom: "Reconnaître une composée", gen(r) {
      const a = r.ent(2, 6), n = r.ent(2, 5), petit = { points: [-1.2, -.8, -.4, .3, .7, 1.1].map(x => x / a) }, P = { points: POSITIFS };
      const [f, v, e, u, x = {}, I = T`\mathbb{R}`] = r.choix([
        [T`xe^{-${a}x^2}`, T`-\frac{e^{-${a}x^2}}{${2 * a}}`, T`e^{-${a}x^2}`, T`u(x)=-${a}x^2$ et $u'(x)=-${2 * a}x`], [T`\frac{x}{x^2+${a}}`, T`\frac{\ln(x^2+${a})}{2}`, T`\ln(x^2+${a})`, T`u(x)=x^2+${a}$ et $u'(x)=2x`], [T`\cos(x)\sin^{${n}}(x)`, T`\frac{\sin^{${n + 1}}(x)}{${n + 1}}`, T`\sin^{${n + 1}}(x)`, T`u(x)=\sin(x)$ et $u'(x)=\cos(x)`],
        [T`\frac{(\ln x)^{${n}}}{x}`, T`\frac{(\ln(x))^{${n + 1}}}{${n + 1}}`, T`(\ln(x))^{${n + 1}}`, T`u(x)=\ln x$ et $u'(x)=\frac1x`, P, T`]0\,;\,+\infty[`], [T`\frac{e^{${n}x}}{e^{${n}x}+${a}}`, T`\frac{\ln(e^{${n}x}+${a})}{${n}}`, T`\ln(e^{${n}x}+${a})`, T`u(x)=e^{${n}x}+${a}$ et $u'(x)=${n}e^{${n}x}`],
        [T`\frac{x}{\sqrt{x^2+${a}}}`, T`\sqrt{x^2+${a}}`, T`2\sqrt{x^2+${a}}`, T`u(x)=x^2+${a}$ et $u'(x)=2x`], [T`\tan(${a}x)`, T`-\frac{\ln(\cos(${a}x))}{${a}}`, T`\frac{\ln(\cos(${a}x))}{${a}}`, T`u(x)=\cos(${a}x)$ et $u'(x)=-${a}\sin(${a}x)`, petit, T`\left]-\frac{\pi}{${2 * a}}\,;\,\frac{\pi}{${2 * a}}\right[`], [T`\frac{x}{(x^2+${a})^2}`, T`-\frac{1}{2(x^2+${a})}`, T`-\frac{1}{x^2+${a}}`, T`u(x)=x^2+${a}$ et $u'(x)=2x`]
      ]);
      return { enonce: T`Trouve une primitive de $f:x\mapsto ${f}$ sur $${I}$.`, attendu: PRIM(v, [er(e, T`Dérive ta réponse : à quel facteur près retrouves-tu $f$ ?`)], x), indices: [T`Quelle fonction $u$ a sa dérivée, à un facteur près, dans l'expression ?`], correction: T`On pose $${u}$. À un facteur près, on reconnaît une forme du cours. $F(x)=${v}$ convient : on le vérifie en dérivant.` };
    } },
    { niv: 1, nom: "La primitive qui passe par un point", gen(r) {
      const a = r.ent(2, 6), c = r.nz(-5, 5), P = { points: POSITIFS }, C = plus(c);
      const [f, x0, v, e, x = {}, I = T`\mathbb{R}`] = r.choix([
        [`e^{${a}x}`, 0, T`\frac{e^{${a}x}-1}{${a}}${C}`, T`\frac{e^{${a}x}}{${a}}${C}`], [T`\cos(${a}x)`, 0, T`\frac{\sin(${a}x)}{${a}}${C}`, T`\sin(${a}x)${C}`], [T`\sin(${a}x)`, 0, T`\frac{1-\cos(${a}x)}{${a}}${C}`, T`-\frac{\cos(${a}x)}{${a}}${C}`],
        [T`\frac{${a}}{x^2}`, 1, `${a + c === 0 ? "" : a + c}-\\frac{${a}}{x}`, T`-\frac{${a}}{x}${C}`, P, T`]0\,;\,+\infty[`], [T`\frac{${a}}{x}`, 1, T`${a}\ln(x)${C}`, T`${a}\ln(x)`, P, T`]0\,;\,+\infty[`]
      ]);
      return { enonce: T`Soit $F$ la primitive de $f:x\mapsto ${f}$ sur $${I}$ telle que $F(${x0})=${c}$. Donne $F(x)$.`, attendu: FX(v, [er(e, T`Calcule $F(${x0})$ avec ta formule.`)], { prefixe: "F(x)=", ...x }), indices: ["Quelles sont toutes les primitives ?", T`Quelle constante donne la bonne valeur en $${x0}$ ?`], correction: T`On prend une primitive quelconque, on ajoute une constante, et on la choisit pour que $F(${x0})=${c}$. On obtient $F(x)=${v}$.` };
    } },
    { niv: 1, nom: "Arctan ou arcsin ?", gen(r) {
      const a = r.ent(2, 6), A = a * a, D = { points: [-.8, -.5, -.2, .1, .4, .7].map(x => x * a) };
      const [f, v, e, m, c, x = {}, I = T`\mathbb{R}`] = r.choix([
        [T`\frac{1}{x^2+${A}}`, T`\frac{1}{${a}}\arctan\left(\frac{x}{${a}}\right)`, T`\arctan\left(\frac{x}{${a}}\right)`, T`Dérive ta réponse : à quel facteur près retrouves-tu $f$ ?`, T`C'est la forme $\frac{1}{x^2+a^2}$ avec $a=${a}$`], [T`\frac{1}{\sqrt{${A}-x^2}}`, T`\arcsin\left(\frac{x}{${a}}\right)`, T`\frac{1}{${a}}\arcsin\left(\frac{x}{${a}}\right)`, T`Dérive ta réponse : à quel facteur près retrouves-tu $f$ ?`, T`$\frac{1}{\sqrt{${A}-x^2}}=\frac{1}{${a}}\times\frac{1}{\sqrt{1-\left(\frac{x}{${a}}\right)^2}}$, et la dérivée de $\frac{x}{${a}}$ est $\frac{1}{${a}}$`, D, T`]-${a}\,;\,${a}[`],
        [T`\frac{e^{x}}{${A}+e^{2x}}`, T`\frac{1}{${a}}\arctan\left(\frac{e^x}{${a}}\right)`, T`\frac{\ln(${A}+e^{2x})}{2}`, T`La dérivée de $${A}+e^{2x}$ est-elle au numérateur ?`, T`On pose $u=e^x$ : c'est $\frac{u'}{u^2+${A}}$`], [T`\frac{x}{${A}+x^4}`, T`\frac{1}{${2 * a}}\arctan\left(\frac{x^2}{${a}}\right)`, T`\frac{\ln(${A}+x^4)}{4}`, T`La dérivée de $${A}+x^4$ est-elle au numérateur ?`, T`On pose $u=x^2$ : c'est $\frac12\times\frac{u'}{u^2+${A}}$`],
        [T`\frac{1}{1+${A}x^2}`, T`\frac{1}{${a}}\arctan(${a}x)`, T`\arctan(${a}x)`, T`Dérive ta réponse : à quel facteur près retrouves-tu $f$ ?`, T`On pose $u=${a}x$ : c'est $\frac{1}{${a}}\times\frac{u'}{1+u^2}$`]
      ]);
      return { enonce: T`Trouve une primitive de $f:x\mapsto ${f}$ sur $${I}$.`, attendu: PRIM(v, [er(e, m)], x), indices: [T`Veux-tu faire apparaître $\frac{u'}{1+u^2}$ ou $\frac{u'}{\sqrt{1-u^2}}$ ? Quel $u$ choisir ?`], correction: T`${c}. $F(x)=${v}$ convient.` };
    } },
    { niv: 2, nom: "Inverse d'un trinôme", gen(r) {
      const t = r.ent(0, 2), m = r.ent(-4, 4), k = r.ent(2, 5);
      if (t === 0) { const p = m, q = p + k, tri = texPoly({ 2: 1, 1: -(p + q), 0: p * q }), u = affine(1, -q), w = affine(1, -p), v = T`\frac{1}{${k}}\ln\left(\frac{${u}}{${w}}\right)`; return { enonce: T`Trouve une primitive de $f:x\mapsto\frac{1}{${tri}}$ sur $]${q}\,;\,+\infty[$.`, attendu: PRIM(v, [er(T`\ln(${tri})`, T`$\frac{u'}{u}$ donne $\ln|u|$. Où est $u'$ ici ?`), er(T`\ln\left(\frac{${u}}{${w}}\right)`, T`Dérive ta réponse : à quel facteur près retrouves-tu $f$ ?`)], { points: [.4, .9, 1.7, 2.6, 4].map(x => q + x) }), indices: ["Le dénominateur a-t-il des racines réelles ?", T`Peux-tu écrire la fraction comme $\frac{\alpha}{${u}}+\frac{\beta}{${w}}$ ?`], correction: T`Le dénominateur est $${m === 0 ? "x" : `(${w})`}${q === 0 ? "x" : `(${u})`}$. $f(x)=\frac{1}{${k}}\left(\frac{1}{${u}}-\frac{1}{${w}}\right)$, donc $F(x)=${v}$ convient.` }; }
      if (t === 1) { const n = m || 1, tri = texPoly({ 2: 1, 1: -2 * n, 0: n * n }), u = affine(1, -n); return { enonce: T`Trouve une primitive de $f:x\mapsto\frac{1}{${tri}}$ sur $]${n}\,;\,+\infty[$.`, attendu: PRIM(T`-\frac{1}{${u}}`, [er(T`\ln(${tri})`, T`$\frac{u'}{u}$ donne $\ln|u|$. Où est $u'$ ici ?`)], { points: [.4, .9, 1.7, 2.6, 4].map(x => n + x) }), indices: ["Que vaut le discriminant du dénominateur ?", T`Quelle est la dérivée de $\frac1u$ ?`], correction: T`Le dénominateur est $(${u})^2$ : c'est la forme $\frac{u'}{u^2}$. $F(x)=-\frac{1}{${u}}$ convient.` }; }
      const n = m || 2, tri = texPoly({ 2: 1, 1: -2 * n, 0: n * n + k * k }), u = affine(1, -n), v = T`\frac{1}{${k}}\arctan\left(\frac{${u}}{${k}}\right)`; return { enonce: T`Trouve une primitive de $f:x\mapsto\frac{1}{${tri}}$ sur $\mathbb{R}$.`, attendu: PRIM(v, [er(T`\ln(${tri})`, T`$\frac{u'}{u}$ donne $\ln|u|$. Où est $u'$ ici ?`), er(T`\arctan\left(\frac{${u}}{${k}}\right)`, T`Dérive ta réponse : à quel facteur près retrouves-tu $f$ ?`)]), indices: ["Le dénominateur a-t-il des racines réelles ? Quelle est sa forme canonique ?"], correction: T`Le discriminant est négatif. $${tri}=(${u})^2+${k * k}$, donc $F(x)=${v}$ convient.` };
    } },
    { niv: 2, nom: "Exponentielle fois cosinus", gen(r) {
      const a = r.nz(-3, 3), b = r.ent(1, 4), D = a * a + b * b, c = r.oui(), E = ex(a), B = coef(b, "x"), C = T`\cos(${B})`, S = T`\sin(${B})`, z = T`${a}${b === 1 ? "+i" : `+${b}i`}`;
      const vc = T`\frac{${E}}{${D}}\left(${coef(a, C)}+${coef(b, S)}\right)`, vs = T`\frac{${E}}{${D}}\left(${coef(a, S)}-${coef(b, C)}\right)`;
      return { enonce: T`Trouve une primitive de $f:x\mapsto ${E}${c ? C : S}$ sur $\mathbb{R}$.`, attendu: PRIM(c ? vc : vs, [er(c ? vs : vc, c ? "Tu as pris la partie imaginaire. Laquelle faut-il ici ?" : "Tu as pris la partie réelle. Laquelle faut-il ici ?")]), indices: [T`De quelle exponentielle complexe $f$ est-elle la partie ${c ? "réelle" : "imaginaire"} ?`, T`Comment mettre $\frac{1}{${z}}$ sous forme algébrique ?`], correction: T`$f(x)$ est la partie ${c ? "réelle" : "imaginaire"} de $e^{(${z})x}$, dont une primitive est $\frac{e^{(${z})x}}{${z}}$. En multipliant par le conjugué, on obtient $\frac{${a}-${b === 1 ? "" : b}i}{${D}}${E}\left(${C}+i${S}\right)$. On garde la partie ${c ? "réelle" : "imaginaire"} : $F(x)=${c ? vc : vs}$.` };
    } },
    { niv: 2, nom: "Calculer une intégrale", gen(r) {
      const a = r.ent(2, 6), n = r.ent(2, 6), [f, A, B, v, e, c] = r.choix([
        [T`\sin^2(${a}x)`, "0", enPi(1, a), enPi(1, 2 * a), enPi(1, a), T`On linéarise : $\sin^2(${a}x)=\frac{1-\cos(${2 * a}x)}{2}$`], [T`\tan^2(x)`, "0", T`\frac{\pi}{4}`, T`1-\frac{\pi}{4}`, "1", T`$\tan^2=(1+\tan^2)-1$, dont une primitive est $\tan x-x$`], [T`\cos^3(x)`, "0", T`\frac{\pi}{2}`, T`\frac{2}{3}`, T`\frac{1}{4}`, T`$\cos^3x=\cos x\,(1-\sin^2x)$, dont une primitive est $\sin x-\frac{\sin^3x}{3}$`],
        [T`\frac{1}{x^2+${a * a}}`, "0", String(a), enPi(1, 4 * a), T`\frac{\pi}{4}`, T`Une primitive est $\frac{1}{${a}}\arctan\left(\frac{x}{${a}}\right)$`], [T`\frac{1}{\sqrt{${a * a}-x^2}}`, "0", texQ(Q(a, 2)), T`\frac{\pi}{6}`, enPi(1, 6 * a), T`Une primitive est $\arcsin\left(\frac{x}{${a}}\right)$`], [T`\frac{x}{x^2+${a * a}}`, "0", String(a), T`\frac{\ln(2)}{2}`, T`\ln(2)`, T`Une primitive est $\frac12\ln(x^2+${a * a})$, et $\frac12\ln(${2 * a * a})-\frac12\ln(${a * a})=\frac12\ln2$`],
        [T`\frac{(\ln x)^{${n}}}{x}`, "1", "e", T`\frac{1}{${n + 1}}`, "1", T`Une primitive est $\frac{(\ln x)^{${n + 1}}}{${n + 1}}$`], [T`\frac{e^x}{1+e^x}`, "0", T`\ln(${a})`, T`\ln\left(${texQ(Q(a + 1, 2))}\right)`, T`\ln(${a + 1})`, T`Une primitive est $\ln(1+e^x)$`], [T`\frac{\cos x}{${a}+\sin x}`, "0", T`\frac{\pi}{2}`, T`\ln\left(${texQ(Q(a + 1, a))}\right)`, T`\ln(${a + 1})`, T`Une primitive est $\ln(${a}+\sin x)$`]
      ]);
      return { enonce: T`Calcule $\int_{${A}}^{${B}}${f}\,\mathrm{d}x$.`, attendu: RE(v, [er(e, "Vérifie ta primitive en la dérivant, puis la valeur aux deux bornes.")]), indices: ["Reconnais-tu une forme du cours ? Faut-il d'abord transformer l'expression ?"], correction: T`${c}. L'intégrale vaut $${v}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Toute primitive d'une fonction paire et continue sur $\mathbb{R}$ est impaire.`, false, T`$x\mapsto x+1$ est une primitive de la fonction constante $1$. Seule celle qui s'annule en $0$ est impaire.`],
      [T`Toute primitive d'une fonction impaire et continue sur $\mathbb{R}$ est paire.`, true, T`$F(x)-F(-x)$ a pour dérivée $f(x)+f(-x)=0$ et vaut $0$ en $0$.`],
      [T`Toute primitive d'une fonction périodique est périodique.`, false, T`$x\mapsto1+\cos x$ a pour primitive $x\mapsto x+\sin x$.`],
      [T`Si $F$ est une primitive de $f$ et $G$ une primitive de $g$, alors $FG$ est une primitive de $fg$.`, false, T`$f=g=1$ : $F(x)=G(x)=x$ et la dérivée de $x^2$ n'est pas $1$.`],
      [T`Sur $]-\infty\,;\,0[$, $x\mapsto\ln(-x)$ est une primitive de $x\mapsto\frac1x$.`, true, T`Sa dérivée est $\frac{-1}{-x}=\frac1x$.`],
      [T`La dérivée de $x\mapsto\int_0^{x^2}e^{-t^2}\,\mathrm{d}t$ est $x\mapsto e^{-x^4}$.`, false, T`C'est une composée : la dérivée est $2xe^{-x^4}$.`],
      [T`Sur $]0\,;\,+\infty[$, $x\mapsto x\ln x-x$ est une primitive de $\ln$.`, true, T`La dérivée est $\ln x+1-1$.`],
      [T`Si $f$ est continue et positive sur $\mathbb{R}$, toutes ses primitives sont croissantes.`, true, T`Leur dérivée est $f\geqslant0$, sur un intervalle.`]
    ], { faux: T`Cherche un contre-exemple avec une fonction constante, ou dérive.`, indice: T`Dérive la fonction proposée, ou teste avec $f=1$.` }) }
  ],
  rediger: [
    { id: "fraction-decomposee", titre: "Séparer pour intégrer", minutes: 20,
      enonce: T`1. Trouver trois réels $a$, $b$, $c$ tels que, pour tout $x\neq0$, $\frac{1}{x(x^2+1)}=\frac ax+\frac{bx+c}{x^2+1}$.<br>2. Calculer $I=\int_1^{\sqrt3}\frac{\mathrm{d}x}{x(x^2+1)}$.<br>3. Calculer $J=\int_1^{\sqrt3}\frac{\mathrm{d}x}{x^2(x^2+1)}$.`,
      indices: [T`Question 1 : que donne la réduction au même dénominateur ?`, T`Question 2 : quelle forme reconnais-tu dans $\frac{x}{x^2+1}$ ?`, T`Question 3 : que vaut $\frac{1}{x^2}-\frac{1}{x^2+1}$ ?`],
      corrige: [
        T`<strong>1.</strong> $\frac ax+\frac{bx+c}{x^2+1}=\frac{(a+b)x^2+cx+a}{x(x^2+1)}$. Avec $a=1$, $c=0$ et $b=-1$, le numérateur vaut $1$ : $\frac{1}{x(x^2+1)}=\frac1x-\frac{x}{x^2+1}$.`,
        T`<strong>2.</strong> Sur $]0\,;\,+\infty[$, une primitive est $\ln x-\frac12\ln(x^2+1)$. Donc $I=\left(\frac12\ln3-\frac12\ln4\right)-\left(0-\frac12\ln2\right)=\frac12\ln\frac32$.`,
        T`<strong>3.</strong> $\frac{1}{x^2(x^2+1)}=\frac{1}{x^2}-\frac{1}{x^2+1}$. Donc $J=\left[-\frac1x-\arctan x\right]_1^{\sqrt3}=\left(-\frac{1}{\sqrt3}-\frac\pi3\right)-\left(-1-\frac\pi4\right)=1-\frac{\sqrt3}{3}-\frac{\pi}{12}$.`
      ],
      bareme: [[3, "Question 1 : je trouve a, b et c, et je vérifie."], [2, "Question 2 : je donne une primitive sur le bon intervalle."], [2, "Je calcule et je simplifie les logarithmes."], [3, "Question 3 : je sépare la fraction et je calcule."]] },
    { id: "sinus-amorti", titre: "Un sinus qui s'éteint", minutes: 25,
      enonce: T`Pour $k\in\mathbb{N}$, on pose $I_k=\int_{k\pi}^{(k+1)\pi}e^{-x}|\sin x|\,\mathrm{d}x$.<br>1. Trouver une primitive de $x\mapsto e^{-x}\sin x$ et calculer $I_0$.<br>2. Montrer que $I_k=e^{-k\pi}I_0$.<br>3. Calculer la limite de $S_n=\int_0^{n\pi}e^{-x}|\sin x|\,\mathrm{d}x$ quand $n$ tend vers $+\infty$, et montrer qu'elle vaut $\frac12\times\frac{\mathrm{ch}\left(\frac\pi2\right)}{\mathrm{sh}\left(\frac\pi2\right)}$.`,
      indices: [T`Question 1 : de quelle exponentielle complexe est-ce la partie imaginaire ?`, T`Question 2 : quel est le signe de $\sin x$ sur $[k\pi\,;\,(k+1)\pi]$ ? Que vaut $\cos(k\pi)$ ?`, T`Question 3 : quelle somme reconnais-tu ?`],
      corrige: [
        T`<strong>1.</strong> $e^{-x}\sin x=\mathrm{Im}\left(e^{(-1+i)x}\right)$. Une primitive de $e^{(-1+i)x}$ est $\frac{e^{(-1+i)x}}{-1+i}=\frac{-1-i}{2}e^{-x}(\cos x+i\sin x)$. Sa partie imaginaire est $F(x)=-\frac{e^{-x}}{2}(\cos x+\sin x)$. Sur $[0\,;\,\pi]$, $\sin x\geqslant0$ : $I_0=F(\pi)-F(0)=\frac{e^{-\pi}+1}{2}$.`,
        T`<strong>2.</strong> Sur $[k\pi\,;\,(k+1)\pi]$, $\sin x$ est du signe de $(-1)^k$, donc $I_k=(-1)^k\left(F((k+1)\pi)-F(k\pi)\right)$. Or $F(k\pi)=-\frac{(-1)^ke^{-k\pi}}{2}$. Donc $I_k=\frac{e^{-(k+1)\pi}+e^{-k\pi}}{2}=e^{-k\pi}I_0$.`,
        T`<strong>3.</strong> $S_n=\sum_{k=0}^{n-1}I_k=I_0\,\frac{1-e^{-n\pi}}{1-e^{-\pi}}\to\frac{1+e^{-\pi}}{2(1-e^{-\pi})}$. En multipliant en haut et en bas par $e^{\frac\pi2}$, on obtient $\frac12\times\frac{e^{\frac\pi2}+e^{-\frac\pi2}}{e^{\frac\pi2}-e^{-\frac\pi2}}=\frac12\times\frac{\mathrm{ch}\left(\frac\pi2\right)}{\mathrm{sh}\left(\frac\pi2\right)}$.`
      ],
      bareme: [[3, "Question 1 : je trouve la primitive avec les complexes et je calcule la première intégrale."], [3, "Question 2 : je traite la valeur absolue et je trouve le facteur."], [2, "Question 3 : je reconnais une somme géométrique."], [2, "Je calcule la limite et je la mets sous la forme demandée."]] }
  ]
},
/* ================================================================== 4.6 */
"ipp": {
  exos: [
    { niv: 1, nom: "Une intégration par parties", gen(r) {
      const n = r.ent(1, 4), k = r.ent(2, 6), [f, A, B, v, e, u, w, d] = r.choix([
        ["xe^x", "0", "1", "1", "2e-1", "e^x", "x", T`\big[xe^x\big]_0^1-\int_0^1e^x\,\mathrm{d}x=e-(e-1)`], ["xe^{-x}", "0", "1", T`1-\frac{2}{e}`, "1", "e^{-x}", "x", T`\big[-xe^{-x}\big]_0^1+\int_0^1e^{-x}\,\mathrm{d}x=-\frac1e+1-\frac1e`], ["xe^{2x}", "0", "1", T`\frac{e^2+1}{4}`, T`\frac{3e^2-1}{4}`, "e^{2x}", "x", T`\left[\frac{xe^{2x}}{2}\right]_0^1-\frac12\int_0^1e^{2x}\,\mathrm{d}x=\frac{e^2}{2}-\frac{e^2-1}{4}`], ["xe^{3x}", "0", "1", T`\frac{2e^3+1}{9}`, T`\frac{4e^3-1}{9}`, "e^{3x}", "x", T`\left[\frac{xe^{3x}}{3}\right]_0^1-\frac13\int_0^1e^{3x}\,\mathrm{d}x=\frac{e^3}{3}-\frac{e^3-1}{9}`],
        [(n === 1 ? "x" : `x^{${n}}`) + T`\ln x`, "1", "e", T`\frac{${coef(n, `e^{${n + 1}}`)}+1}{${(n + 1) ** 2}}`, T`\frac{${n + 2}e^{${n + 1}}-1}{${(n + 1) ** 2}}`, n === 1 ? "x" : `x^{${n}}`, T`\ln x`, T`\left[\frac{x^{${n + 1}}\ln x}{${n + 1}}\right]_1^e-\frac{1}{${n + 1}}\int_1^e${n === 1 ? "x" : `x^{${n}}`}\,\mathrm{d}x=\frac{e^{${n + 1}}}{${n + 1}}-\frac{e^{${n + 1}}-1}{${(n + 1) ** 2}}`], [T`x\cos x`, "0", T`\frac{\pi}{2}`, T`\frac{\pi}{2}-1`, T`\frac{\pi}{2}+1`, T`\cos x`, "x", T`\big[x\sin x\big]_0^{\frac\pi2}-\int_0^{\frac\pi2}\sin x\,\mathrm{d}x=\frac\pi2-1`], [T`x\sin(${k}x)`, "0", enPi(1, k), T`\frac{\pi}{${k * k}}`, enPi(1, k), T`\sin(${k}x)`, "x", T`\left[-\frac{x\cos(${k}x)}{${k}}\right]_0^{\frac{\pi}{${k}}}+\frac{1}{${k}}\int_0^{\frac{\pi}{${k}}}\cos(${k}x)\,\mathrm{d}x=\frac{\pi}{${k * k}}+0`], [T`x\cos(${k}x)`, "0", enPi(1, k), T`-\frac{2}{${k * k}}`, T`-\frac{1}{${k * k}}`, T`\cos(${k}x)`, "x", T`\left[\frac{x\sin(${k}x)}{${k}}\right]_0^{\frac{\pi}{${k}}}-\frac{1}{${k}}\int_0^{\frac{\pi}{${k}}}\sin(${k}x)\,\mathrm{d}x=0-\frac{2}{${k * k}}`], [T`\frac{\ln x}{x^2}`, "1", "e", T`1-\frac{2}{e}`, "1", T`\frac{1}{x^2}`, T`\ln x`, T`\left[-\frac{\ln x}{x}\right]_1^e+\int_1^e\frac{\mathrm{d}x}{x^2}=-\frac1e+1-\frac1e`]
      ]);
      return { enonce: T`Calcule $\int_{${A}}^{${B}}${f}\,\mathrm{d}x$.`, attendu: RE(v, [er(e, T`Reprends la formule : quel signe devant la seconde intégrale ? Le crochet est-il complet ?`)]), indices: [T`Quel facteur devient plus simple quand on le dérive ?`, T`Quel signe la formule met-elle devant la nouvelle intégrale ?`], correction: T`On intègre par parties avec $u'(x)=${u}$ et $v(x)=${w}$ : $${d}$. Le résultat est $${v}$.` };
    } },
    { niv: 1, nom: "Une primitive par parties", gen(r) {
      const n = r.ent(1, 4), a = r.ent(1, 5), b = r.nz(-6, 6), k = r.ent(2, 5), P = { points: POSITIFS }, X = n === 1 ? "x" : `x^{${n}}`, N = n + 1, t = r.ent(0, 4), aa = affine(a, b);
      const [f, v, e, x = {}, I = T`\mathbb{R}`] = [
        [T`${X}\ln x`, T`\frac{x^{${N}}\ln(x)}{${N}}-\frac{x^{${N}}}{${N * N}}`, T`\frac{x^{${N}}\ln(x)}{${N}}`, P, T`]0\,;\,+\infty[`], [`(${aa})e^x`, `${ent(a, b - a)}e^x`, `${ent(a, b + a)}e^x`], [`(${aa})e^{-x}`, `-${ent(a, b + a)}e^{-x}`, `-${ent(a, b - a)}e^{-x}`],
        [T`x\cos(${k}x)`, T`\frac{x\sin(${k}x)}{${k}}+\frac{\cos(${k}x)}{${k * k}}`, T`\frac{x\sin(${k}x)}{${k}}-\frac{\cos(${k}x)}{${k * k}}`], [T`\arctan(${k}x)`, T`x\arctan(${k}x)-\frac{\ln(1+${k * k}x^2)}{${2 * k}}`, T`x\arctan(${k}x)-\frac{\ln(1+${k * k}x^2)}{2}`]
      ][t];
      return { enonce: T`Trouve une primitive de $f:x\mapsto ${f}$ sur $${I}$.`, attendu: PRIM(v, [er(e, "Dérive ta réponse : quel terme est faux ou manque ?")], x), indices: [t === 4 ? T`Peux-tu écrire $f(x)=1\times f(x)$ ?` : "Quel facteur devient plus simple quand on le dérive ?", "As-tu vérifié en dérivant ?"], correction: T`On intègre par parties. $F(x)=${v}$ convient : on le contrôle en dérivant.` };
    } },
    { niv: 1, nom: "Traduire un changement de variable", gen(r) {
      const b = r.ent(2, 5), J = (a, c, f, x = "u") => T`$\int_{${a}}^{${c}}${f}\,\mathrm{d}${x}$`, [I, p, ok, f1, f2, f3, c] = r.choix([
        [J(0, b * b, T`\frac{1}{1+\sqrt t}`, "t"), T`$u=\sqrt t$`, J(0, b, T`\frac{2u}{1+u}`), J(0, b * b, T`\frac{2u}{1+u}`), J(0, b, T`\frac{1}{1+u}`), J(0, b, T`\frac{1}{2u(1+u)}`), T`$t=u^2$, donc $\mathrm{d}t=2u\,\mathrm{d}u$. Quand $t$ va de $0$ à $${b * b}$, $u$ va de $0$ à $${b}$`],
        [J(0, T`\ln(${b})`, T`\frac{1}{1+e^t}`, "t"), T`$u=e^t$`, J(1, b, T`\frac{1}{u(1+u)}`), J(0, T`\ln(${b})`, T`\frac{1}{u(1+u)}`), J(1, b, T`\frac{1}{1+u}`), J(1, b, T`\frac{u}{1+u}`), T`$t=\ln u$, donc $\mathrm{d}t=\frac{\mathrm{d}u}{u}$. Quand $t$ va de $0$ à $\ln(${b})$, $u$ va de $1$ à $${b}$`],
        [J(1, `e^{${b}}`, T`\frac{1}{t(1+(\ln t)^2)}`, "t"), T`$u=\ln t$`, J(0, b, T`\frac{1}{1+u^2}`), J(1, `e^{${b}}`, T`\frac{1}{1+u^2}`), J(0, b, T`\frac{1}{e^u(1+u^2)}`), J(0, b, T`\frac{e^u}{1+u^2}`), T`$\mathrm{d}u=\frac{\mathrm{d}t}{t}$. Quand $t$ va de $1$ à $e^{${b}}$, $u$ va de $0$ à $${b}$`],
        [J(0, b, T`\sqrt{${b * b}-t^2}`, "t"), T`$t=${b}\sin u$, avec $u\in\left[0\,;\,\frac\pi2\right]$`, J(0, T`\frac{\pi}{2}`, T`${b * b}\cos^2(u)`), J(0, b, T`${b * b}\cos^2(u)`), J(0, T`\frac{\pi}{2}`, T`${b}\cos(u)`), J(0, T`\frac{\pi}{2}`, T`${b}\cos^2(u)`), T`$\mathrm{d}t=${b}\cos u\,\mathrm{d}u$ et $\sqrt{${b * b}-${b * b}\sin^2u}=${b}\cos u$. Quand $u$ va de $0$ à $\frac\pi2$, $t$ va de $0$ à $${b}$`],
        [J(0, b, "te^{t^2}", "t"), T`$u=t^2$`, J(0, b * b, T`\frac{e^u}{2}`), J(0, b, T`\frac{e^u}{2}`), J(0, b * b, T`\sqrt{u}e^u`), J(0, b * b, "2e^u"), T`$\mathrm{d}u=2t\,\mathrm{d}t$, donc $t\,\mathrm{d}t=\frac{\mathrm{d}u}{2}$. Quand $t$ va de $0$ à $${b}$, $u$ va de $0$ à $${b * b}$`]
      ]);
      return choixMultiple(r, T`On calcule ${I} en posant ${p}. Quelle intégrale obtient-on ?`, ok, [[f1, "As-tu changé les bornes ?"], [f2, T`Que devient $\mathrm{d}t$ ?`], [f3, T`Reprends la ligne « $\mathrm{d}t=\ldots$ » : le facteur est-il du bon côté ?`]], T`${c}. On obtient ${ok}.`, [T`Que vaut $\mathrm{d}t$ en fonction de $\mathrm{d}u$ ?`, "Où sont les nouvelles bornes ?"]);
    } },
    { niv: 1, nom: "Changer de variable", gen(r) {
      const b = r.ent(2, 6), [f, A, B, p, v, e, c] = r.choix([
        [T`\frac{1}{1+\sqrt t}`, "0", String(b * b), T`u=\sqrt t`, T`${2 * b}-2\ln(${b + 1})`, T`\ln(${b + 1})`, T`$\int_0^{${b}}\frac{2u}{1+u}\,\mathrm{d}u=\int_0^{${b}}\left(2-\frac{2}{1+u}\right)\mathrm{d}u$`], [T`\frac{1}{1+e^t}`, "0", T`\ln(${b})`, "u=e^t", T`\ln\left(${texQ(Q(2 * b, b + 1))}\right)`, T`\ln\left(${texQ(Q(b + 1, 2))}\right)`, T`$\int_1^{${b}}\frac{\mathrm{d}u}{u(1+u)}=\int_1^{${b}}\left(\frac1u-\frac{1}{1+u}\right)\mathrm{d}u$`],
        [T`\frac{1}{t(1+(\ln t)^2)}`, "1", "e", T`u=\ln t`, T`\frac{\pi}{4}`, T`\arctan(e)-\frac{\pi}{4}`, T`$\int_0^1\frac{\mathrm{d}u}{1+u^2}=\arctan1$`], [T`\sqrt{${b * b}-t^2}`, "0", String(b), T`t=${b}\sin u`, enPi(b * b, 4), String(b), T`$\int_0^{\frac\pi2}${b * b}\cos^2u\,\mathrm{d}u$, que l'on linéarise. C'est l'aire d'un quart de disque`],
        [T`\frac{1}{\sqrt t(1+t)}`, "1", "3", T`u=\sqrt t`, T`\frac{\pi}{6}`, T`\frac{\pi}{12}`, T`$\int_1^{\sqrt3}\frac{2}{1+u^2}\,\mathrm{d}u=2\left(\frac\pi3-\frac\pi4\right)$`], [T`\frac{e^t}{1+e^{2t}}`, "0", T`\frac{\ln(3)}{2}`, "u=e^t", T`\frac{\pi}{12}`, T`\frac{\ln(2)}{2}`, T`$\int_1^{\sqrt3}\frac{\mathrm{d}u}{1+u^2}=\frac\pi3-\frac\pi4$`]
      ]);
      return { enonce: T`Calcule $\int_{${A}}^{${B}}${f}\,\mathrm{d}t$ en posant $${p}$.`, attendu: RE(v, [er(e, T`Vérifie les trois remplacements : la fonction, $\mathrm{d}t$ et les bornes.`)]), indices: [T`Que devient $\mathrm{d}t$ ? Quelles sont les nouvelles bornes ?`, "Quelle forme reconnais-tu dans la nouvelle intégrale ?"], correction: T`On obtient ${c}. Le résultat est $${v}$.` };
    } },
    { niv: 2, nom: "Deux intégrations par parties", gen(r) {
      const k = r.ent(1, 5), [f, A, B, v, e, c] = r.choix([
        ["x^2e^x", "0", "1", "e-2", "e", "On dérive le polynôme deux fois"], ["x^2e^{-x}", "0", "1", T`2-\frac{5}{e}`, T`2-\frac{1}{e}`, "On dérive le polynôme deux fois"], [T`x^2\cos x`, "0", T`\pi`, T`-2\pi`, T`2\pi`, "On dérive le polynôme deux fois"], [T`x^2\sin x`, "0", T`\pi`, T`\pi^2-4`, T`\pi^2+4`, "On dérive le polynôme deux fois"], [T`x^2\cos x`, "0", T`\frac{\pi}{2}`, T`\frac{\pi^2}{4}-2`, T`\frac{\pi^2}{4}+2`, "On dérive le polynôme deux fois"],
        [T`(\ln x)^2`, "1", "e", "e-2", "e", T`On écrit $(\ln x)^2=1\times(\ln x)^2$ et on dérive le logarithme, deux fois`], [T`e^x\cos x`, "0", T`\frac{\pi}{2}`, T`\frac{e^{\frac{\pi}{2}}-1}{2}`, T`e^{\frac{\pi}{2}}-1`, T`Après deux intégrations par parties, on retrouve l'intégrale de départ avec un signe moins. On peut aussi passer par $e^{(1+i)x}$`], [T`e^x\sin x`, "0", T`\pi`, T`\frac{e^\pi+1}{2}`, T`e^\pi+1`, T`Après deux intégrations par parties, on retrouve l'intégrale de départ avec un signe moins. On peut aussi passer par $e^{(1+i)x}$`]
      ]), foisK = t => { const f = t.match(/^\\frac\{(.*)\}\{2\}$/); return k === 1 ? t : /^-?\d*\\pi$/.test(t) ? coef(k * (parseInt(t) || (t.startsWith("-") ? -1 : 1)), "\\pi") : f && k !== 2 && k !== 4 ? T`\frac{${k}\left(${f[1]}\right)}{2}` : f ? (k === 2 ? f[1] : T`2\left(${f[1]}\right)`) : T`${k}\left(${t}\right)`; }, K = foisK(v), E = foisK(e);
      return { enonce: T`Calcule $\int_{${A}}^{${B}}${k === 1 ? "" : k}${f}\,\mathrm{d}x$.`, attendu: RE(K, [er(E, "Reprends les signes : il y a un signe moins à chaque intégration par parties.")]), indices: ["Quel facteur se simplifie quand on le dérive deux fois ?", "Que devient la nouvelle intégrale ? Faut-il recommencer ?"], correction: T`${c}. On obtient $${K}$.` };
    } },
    { niv: 2, nom: "Faire disparaître arctan ou ln", gen(r) {
      const a = r.ent(2, 6), k = r.ent(1, 4), [f, A, B, v, e, c] = r.choix([
        [T`x\arctan(x)`, "0", "1", T`\frac{\pi}{4}-\frac{1}{2}`, T`\frac{\pi}{8}-\frac{1}{2}`, T`Il reste $\frac12\int_0^1\frac{x^2}{1+x^2}\,\mathrm{d}x$, avec $\frac{x^2}{1+x^2}=1-\frac{1}{1+x^2}$`], [T`\ln(1+x^2)`, "0", "1", T`\ln(2)-2+\frac{\pi}{2}`, T`\ln(2)-2`, T`Il reste $-\int_0^1\frac{2x^2}{1+x^2}\,\mathrm{d}x$, avec $\frac{x^2}{1+x^2}=1-\frac{1}{1+x^2}$`], [T`\arcsin(x)`, "0", T`\frac12`, T`\frac{\pi}{12}+\frac{\sqrt{3}}{2}-1`, T`\frac{\pi}{12}+\frac{\sqrt{3}}{2}`, T`Il reste $-\int_0^{\frac12}\frac{x}{\sqrt{1-x^2}}\,\mathrm{d}x=\left[\sqrt{1-x^2}\right]_0^{\frac12}$`],
        [T`x^2\arctan(x)`, "0", "1", T`\frac{\pi}{12}-\frac{1}{6}+\frac{\ln(2)}{6}`, T`\frac{\pi}{12}-\frac{1}{6}`, T`Il reste $-\frac13\int_0^1\frac{x^3}{1+x^2}\,\mathrm{d}x$, avec $\frac{x^3}{1+x^2}=x-\frac{x}{1+x^2}$`], [T`\ln(1+x)`, "0", "1", T`2\ln(2)-1`, T`\ln(2)-1`, T`Il reste $-\int_0^1\frac{x}{1+x}\,\mathrm{d}x$, avec $\frac{x}{1+x}=1-\frac{1}{1+x}$`], [T`\arctan\left(\frac{x}{${a}}\right)`, "0", String(a), T`${enPi(a, 4)}-${qc(Q(a, 2), "\\ln(2)")}`, T`\frac{\pi}{4}-\frac{\ln(2)}{2}`, T`Il reste $-\int_0^{${a}}\frac{${a}x}{x^2+${a * a}}\,\mathrm{d}x$`]
      ]), K = k === 1 ? v : T`${k}\left(${v}\right)`;
      return { enonce: T`Calcule $\int_{${A}}^{${B}}${k === 1 ? "" : k}${f}\,\mathrm{d}x$.`, attendu: RE(K, [er(k === 1 ? e : T`${k}\left(${e}\right)`, "Reprends le calcul de la seconde intégrale : aucun terme ne manque ?")]), indices: ["Quelle fonction faut-il dériver pour qu'elle disparaisse ?", "Comment simplifier la fraction qui reste ? Le numérateur ressemble-t-il au dénominateur ?"], correction: T`On intègre par parties en dérivant ${/arc/.test(f) ? "la fonction réciproque" : "le logarithme"}. ${c}. On obtient $${K}$.` };
    } },
    { niv: 2, nom: "Trouver une relation de récurrence", gen(r) {
      const [I, ok, f, c] = r.choix([
        [T`\int_0^1x^ne^x\,\mathrm{d}x`, "I_{n+1}=e-(n+1)I_n", ["I_{n+1}=e+(n+1)I_n", "I_{n+1}=e-nI_n", "I_{n+1}=1-(n+1)I_n"], T`On dérive $x^{n+1}$ et on intègre $e^x$. Le crochet vaut $e$`], [T`\int_1^e(\ln x)^n\,\mathrm{d}x`, "I_{n+1}=e-(n+1)I_n", ["I_{n+1}=e+(n+1)I_n", "I_{n+1}=e-nI_n", "I_{n+1}=1-(n+1)I_n"], T`On écrit $1\times(\ln x)^{n+1}$ et on dérive le logarithme. Le crochet vaut $e$`],
        [T`\int_0^{\frac{\pi}{4}}\tan^n(x)\,\mathrm{d}x`, T`I_{n+2}=\frac{1}{n+1}-I_n`, [T`I_{n+2}=\frac{1}{n+1}+I_n`, T`I_{n+2}=\frac{1}{n+2}-I_n`, "I_{n+2}=1-I_n"], T`$\tan^{n+2}+\tan^n=\tan^n\times(1+\tan^2)$, qui est de la forme $u^nu'$`], [T`\int_0^{\frac{\pi}{2}}\sin^n(x)\,\mathrm{d}x`, T`I_{n+2}=\frac{n+1}{n+2}I_n`, [T`I_{n+2}=\frac{n+2}{n+1}I_n`, T`I_{n+2}=\frac{n}{n+1}I_n`, T`I_{n+2}=\frac{n}{n+2}I_n`], T`On écrit $\sin^{n+2}=\sin\times\sin^{n+1}$ et on intègre par parties, puis $\cos^2=1-\sin^2$`],
        [T`\int_0^1x^ne^{-x}\,\mathrm{d}x`, T`I_{n+1}=(n+1)I_n-\frac{1}{e}`, [T`I_{n+1}=(n+1)I_n+\frac{1}{e}`, T`I_{n+1}=\frac{1}{e}-(n+1)I_n`, T`I_{n+1}=nI_n-\frac{1}{e}`], T`On dérive $x^{n+1}$ et on intègre $e^{-x}$ en $-e^{-x}$. Le crochet vaut $-\frac1e$`], [T`\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x`, T`I_{n+1}=\frac{1}{n+1}-I_n`, [T`I_{n+1}=\frac{1}{n+1}+I_n`, T`I_{n+1}=\frac{1}{n+2}-I_n`, "I_{n+1}=1-I_n"], T`$\frac{x^{n+1}+x^n}{1+x}=x^n$ : la somme des deux intégrales est immédiate`]
      ]);
      return choixMultiple(r, T`Pour $n\in\mathbb{N}$, on pose $I_n=${I}$. Quelle relation est vraie pour tout $n$ ?`, `$${ok}$`, f.map(x => [`$${x}$`, T`Teste avec $n=0$ ou $n=1$ : la relation est-elle vérifiée ?`]), T`${c}. On obtient $${ok}$.`, ["Quelle transformation relie deux intégrales de la suite : par parties, ou une addition ?", T`Que donne la relation pour $n=0$ ?`]);
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`L'intégrale d'un produit est le produit des intégrales.`, false, T`$\int_0^1x\times x\,\mathrm{d}x=\frac13$ et $\left(\int_0^1x\,\mathrm{d}x\right)^2=\frac14$.`],
      [T`Si $f$ est continue et impaire, $\int_{-1}^{1}f(t)\,\mathrm{d}t=0$.`, true, T`Le changement de variable $x=-t$ change l'intégrale en son opposé.`],
      [T`$\int_0^\pi\cos^2t\,\mathrm{d}t=\int_0^\pi\sin^2t\,\mathrm{d}t$.`, true, T`Leur différence est $\int_0^\pi\cos(2t)\,\mathrm{d}t=0$. Chacune vaut $\frac\pi2$.`],
      [T`Avec $x=t^2$, $\int_{-1}^{1}t^2\,\mathrm{d}t$ devient une intégrale de $1$ à $1$ : elle est nulle.`, false, T`Elle vaut $\frac23$. Pour remplacer $t$, on aurait écrit $t=\sqrt x$, ce qui est faux quand $t<0$.`],
      [T`Si $f$ est continue, $\int_0^1f(1-t)\,\mathrm{d}t=\int_0^1f(t)\,\mathrm{d}t$.`, true, T`On pose $x=1-t$ : $\mathrm{d}x=-\mathrm{d}t$ et les bornes sont échangées.`],
      [T`Si $f$ est continue et $T$-périodique, $\int_a^{a+T}f(t)\,\mathrm{d}t$ ne dépend pas de $a$.`, true, T`Sa dérivée par rapport à $a$ est $f(a+T)-f(a)=0$.`],
      [T`Si $f$ est continue, $\int_0^1f(2t)\,\mathrm{d}t=2\int_0^2f(x)\,\mathrm{d}x$.`, false, T`Avec $x=2t$, $\mathrm{d}t=\frac{\mathrm{d}x}{2}$ : le facteur est $\frac12$. Teste avec $f=1$.`],
      [T`Si $f$ est continue sur $[0\,;\,1]$, $\left|\int_0^1f(t)\,\mathrm{d}t\right|=\int_0^1|f(t)|\,\mathrm{d}t$.`, false, T`Avec $f(t)=2t-1$ : $0$ d'un côté, $\frac12$ de l'autre.`]
    ], { faux: T`Teste avec une fonction simple : $f=1$, $f(t)=t$.`, indice: T`Essaie avec une fonction constante, ou fais le changement de variable proposé.` }) }
  ],
  rediger: [
    { id: "wallis", titre: "Les intégrales de Wallis", minutes: 30,
      enonce: T`Pour $n\in\mathbb{N}$, on pose $W_n=\int_0^{\frac\pi2}\sin^nt\,\mathrm{d}t$.<br>1. Calculer $W_0$ et $W_1$.<br>2. Montrer que, pour tout $n\in\mathbb{N}$, $W_{n+2}=\frac{n+1}{n+2}W_n$.<br>3. Montrer que $(n+1)W_nW_{n+1}=\frac\pi2$ pour tout $n\in\mathbb{N}$.<br>4. Montrer que la suite $(W_n)$ est décroissante. En déduire que $\frac{W_{n+1}}{W_n}\to1$, puis que $\sqrt n\,W_n\to\sqrt{\frac\pi2}$.`,
      indices: [T`Question 2 : comment écrire $\sin^{n+2}t$ comme un produit $u'v$ ? Que faire de $\cos^2t$ ?`, T`Question 3 : que vaut $(n+2)W_{n+1}W_{n+2}$ ?`, T`Question 4 : où se place $W_{n+1}$ entre $W_{n+2}$ et $W_n$ ?`],
      corrige: [
        T`<strong>1.</strong> $W_0=\frac\pi2$ et $W_1=\left[-\cos t\right]_0^{\frac\pi2}=1$.`,
        T`<strong>2.</strong> On intègre par parties avec $u'(t)=\sin t$ et $v(t)=\sin^{n+1}t$ : $W_{n+2}=\left[-\cos t\sin^{n+1}t\right]_0^{\frac\pi2}+(n+1)\int_0^{\frac\pi2}\cos^2t\sin^nt\,\mathrm{d}t$. Le crochet est nul et $\cos^2t=1-\sin^2t$ : $W_{n+2}=(n+1)(W_n-W_{n+2})$. Donc $(n+2)W_{n+2}=(n+1)W_n$.`,
        T`<strong>3.</strong> Soit $a_n=(n+1)W_nW_{n+1}$. $a_{n+1}=(n+2)W_{n+2}W_{n+1}=(n+1)W_nW_{n+1}=a_n$ : cette suite est constante, égale à $a_0=W_0W_1=\frac\pi2$.`,
        T`<strong>4.</strong> Sur $\left[0\,;\,\frac\pi2\right]$, $0\leqslant\sin t\leqslant1$, donc $\sin^{n+1}t\leqslant\sin^nt$ et $W_{n+1}\leqslant W_n$. De plus, $W_n>0$ d'après la question 3. On divise $W_{n+2}\leqslant W_{n+1}\leqslant W_n$ par $W_n$ : $\frac{n+1}{n+2}\leqslant\frac{W_{n+1}}{W_n}\leqslant1$, donc ce quotient tend vers $1$. Enfin, $nW_n^2=\frac{n}{n+1}\times\frac{W_n}{W_{n+1}}\times\frac\pi2\to\frac\pi2$, et $\sqrt n\,W_n>0$ : $\sqrt n\,W_n\to\sqrt{\frac\pi2}$.`
      ],
      bareme: [[1, "Question 1 : je calcule les deux premières valeurs."], [3, "Question 2 : j'intègre par parties et je conclus."], [2, "Question 3 : je montre qu'une suite est constante."], [2, "Question 4 : je montre la décroissance et j'encadre le quotient."], [2, "Je conclus sur la limite."]] },
    { id: "symetrie-ln", titre: "Une intégrale sans primitive", minutes: 20,
      enonce: T`On pose $K=\int_0^{\frac\pi4}\ln(1+\tan t)\,\mathrm{d}t$.<br>1. Montrer que, pour tout $t\in\left[0\,;\,\frac\pi4\right]$, $1+\tan\left(\frac\pi4-t\right)=\frac{2}{1+\tan t}$.<br>2. Avec le changement de variable $x=\frac\pi4-t$, trouver une équation vérifiée par $K$ et en déduire $K$.<br>3. En déduire la valeur de $\int_0^1\frac{\ln(1+x)}{1+x^2}\,\mathrm{d}x$.`,
      indices: [T`Question 1 : quelle formule donne $\tan(a-b)$ ?`, T`Question 2 : que devient le logarithme d'un quotient ?`, T`Question 3 : quel changement de variable fait apparaître $\frac{\mathrm{d}x}{1+x^2}$ ?`],
      corrige: [
        T`<strong>1.</strong> $\tan\left(\frac\pi4-t\right)=\frac{1-\tan t}{1+\tan t}$, donc $1+\tan\left(\frac\pi4-t\right)=\frac{(1+\tan t)+(1-\tan t)}{1+\tan t}=\frac{2}{1+\tan t}$.`,
        T`<strong>2.</strong> Avec $t=\frac\pi4-x$, $\mathrm{d}t=-\mathrm{d}x$ et les bornes sont échangées : $K=\int_0^{\frac\pi4}\ln\left(1+\tan\left(\frac\pi4-x\right)\right)\mathrm{d}x=\int_0^{\frac\pi4}\left(\ln2-\ln(1+\tan x)\right)\mathrm{d}x=\frac\pi4\ln2-K$. Donc $K=\frac{\pi\ln2}{8}$.`,
        T`<strong>3.</strong> On pose $x=\tan t$, de classe $\mathcal{C}^1$ sur $\left[0\,;\,\frac\pi4\right]$ : $\mathrm{d}x=(1+\tan^2t)\,\mathrm{d}t$, donc $\frac{\mathrm{d}x}{1+x^2}=\mathrm{d}t$. L'intégrale vaut $\int_0^{\frac\pi4}\ln(1+\tan t)\,\mathrm{d}t=\frac{\pi\ln2}{8}$.`
      ],
      bareme: [[3, "Question 1 : je démontre l'égalité."], [3, "Question 2 : je change de variable, bornes comprises."], [1, "Je résous l'équation d'inconnue K."], [3, "Question 3 : je trouve le bon changement de variable et je conclus."]] }
  ]
},
/* ================================================================== 4.7 */
"ordre-un": {
  exos: [
    { niv: 1, nom: "Équation homogène", gen(r) {
      const a = r.nz(-5, 5), c = r.nz(-6, 6), m = r.nz(-3, 3), n = r.ent(1, 5), P = { points: POSITIFS }, C = t => coef(c, t);
      const [e, x0, v, w, A, x = {}, I = T`\mathbb{R}`] = r.choix([
        [eq1(a), 0, C(ex(-a)), C(ex(a)), coef(a, "x")], [`y'${sg(coef(2 * m, "xy"))}=0`, 0, C(`e^{${coef(-m, "x^2")}}`), C(`e^{${coef(m, "x^2")}}`), coef(m, "x^2")], [T`y'-\frac{${n}}{x}y=0`, 1, C(n === 1 ? "x" : `x^{${n}}`), T`\frac{${c}}{x^{${n}}}`.replace("^{1}", ""), T`-${n === 1 ? "" : n}\ln x`, P, T`]0\,;\,+\infty[`],
        [T`y'+\cos(x)\,y=0`, 0, C(T`e^{-\sin(x)}`), C(T`e^{\sin(x)}`), T`\sin(x)`], [T`y'-\frac{y}{1+x^2}=0`, 0, C(T`e^{\arctan(x)}`), C(T`e^{-\arctan(x)}`), T`-\arctan(x)`]
      ]);
      return { enonce: T`Trouve la solution sur $${I}$ de $${e}$ telle que $y(${x0})=${c}$.`, attendu: FX(v, [er(w, T`Remplace dans l'équation : le signe de l'exposant est-il le bon ?`)], { prefixe: "y(x)=", ...x }), indices: [T`Quelle est une primitive $A$ du coefficient de $y$ ?`, T`Quelle constante donne la bonne valeur en $${x0}$ ?`], correction: T`Une primitive du coefficient de $y$ est $A(x)=${A}$. Les solutions sont les fonctions $\lambda e^{-A}$, et la condition donne $y(x)=${v}$.` };
    } },
    { niv: 1, nom: "Second membre constant", gen(r) {
      const a = r.nz(-5, 5), m = r.nz(-6, 6), d = r.hors(-6, 6, [0, -m]), v = `${m}${sg(fois(d, -a))}`;
      return { enonce: T`Trouve la solution sur $\mathbb{R}$ de $${eq1(a, a * m)}$ telle que $y(0)=${m + d}$.`, attendu: FX(v, [er(`${m}${sg(fois(m + d, -a))}`, T`Calcule $y(0)$ avec ta formule. À quel moment faut-il choisir la constante ?`), er(`${m}${sg(fois(d, a))}`, "Quel est le signe dans l'exponentielle ?")], { prefixe: "y(x)=" }), indices: ["Y a-t-il une solution constante ?", T`Quelles sont toutes les solutions ? Laquelle vérifie la condition ?`], correction: T`La fonction constante $${m}$ est solution. Les solutions sont $x\mapsto ${m}+\lambda ${ex(-a)}$, et $y(0)=${m + d}$ donne $\lambda=${d}$ : $y(x)=${v}$.` };
    } },
    { niv: 1, nom: "Une solution particulière", gen(r) {
      const a = r.nz(-4, 4), t = r.ent(0, 2);
      if (t === 0) { const p = r.nz(-4, 4), q = r.ent(-5, 5), b = affine(a * p, p + a * q); return { enonce: T`Trouve la solution de $${eq1(a, b)}$ qui est une fonction affine.`, attendu: { type: "expr", lettre: "x", valeur: affine(p, q), prefixe: "y(x)=", erreurs: q === Q(p + a * q, a) ? [] : [er(texPoly({ 1: p, 0: Q(p + a * q, a) }), T`As-tu tenu compte de $y'$ ?`)] }, indices: [T`Pose $y(x)=px+q$. Que devient l'équation ?`], correction: T`Avec $y(x)=px+q$, on obtient $${coef(a, "p")}x+p${sg(coef(a, "q"))}=${b}$ pour tout $x$. Donc $p=${p}$ et $q=${q}$ : $y(x)=${affine(p, q)}$.` }; }
      if (t === 1) { const k = r.hors(-3, 4, [0, -a]), u = r.nz(-4, 4), m = u * (k + a); return { enonce: T`Trouve la solution de $${eq1(a, fois(m, k))}$ de la forme $x\mapsto\mu ${ex(k)}$.`, attendu: FX(fois(u, k), [er(fois(m, k), T`Remplace dans l'équation : que vaut $y'${sg(coef(a, "y"))}$ ?`)].filter(() => m !== u), { prefixe: "y(x)=" }), indices: [T`Que vaut $y'$ si $y(x)=\mu ${ex(k)}$ ?`], correction: T`$y'${sg(coef(a, "y"))}=(${k}${sg(String(a))})\mu ${ex(k)}$. Il faut $${coef(k + a, "\\mu")}=${m}$, donc $\mu=${u}$ et $y(x)=${fois(u, k)}$.` }; }
      const w = r.ent(1, 4), W = coef(w, "x"), v = T`${coef(a, `\\cos(${W})`)}+${coef(w, `\\sin(${W})`)}`; return { enonce: T`Trouve la solution de $${eq1(a, T`${a * a + w * w}\cos(${W})`)}$ de la forme $x\mapsto\alpha\cos(${W})+\beta\sin(${W})$.`, attendu: FX(v, [er(T`${coef(a, `\\cos(${W})`)}-${coef(w, `\\sin(${W})`)}`, T`Dérive ta réponse et remplace : quel est le signe de $\beta$ ?`)], { prefixe: "y(x)=" }), indices: ["Remplace dans l'équation. Quelles équations obtiens-tu en comparant les cosinus, puis les sinus ?"], correction: T`On compare les coefficients de $\cos(${W})$ et de $\sin(${W})$ : $${coef(a, "\\alpha")}+${coef(w, "\\beta")}=${a * a + w * w}$ et $${coef(a, "\\beta")}-${coef(w, "\\alpha")}=0$. Donc $\alpha=${a}$ et $\beta=${w}$ : $y(x)=${v}$.` };
    } },
    { niv: 1, nom: "Reconnaître des solutions", gen(r) {
      const a = r.ent(2, 5), m = r.nz(-5, 5), c = r.ent(2, 6), n = r.ent(2, 4);
      if (r.oui()) return plusieurs(r, T`Quelles fonctions sont solutions sur $\mathbb{R}$ de $y'-${a}y=${-a * m}$ ?`, [[`$x\\mapsto ${m}$`, true], [`$x\\mapsto ${m}+${c}e^{${a}x}$`, true], [`$x\\mapsto ${c}e^{${a}x}$`, false, "Celle-ci est solution de l'équation homogène. Et le second membre ?"], [`$x\\mapsto ${m}+${c}e^{-${a}x}$`, false, T`Remplace dans l'équation : que valent $y'$ et $${a}y$ ?`]], T`$${m}$ est solution constante, et l'équation homogène a pour solutions $\lambda e^{${a}x}$. Les solutions sont les fonctions $x\mapsto ${m}+\lambda e^{${a}x}$, y compris avec $\lambda=0$.`, ["Remplace chaque fonction dans l'équation : l'égalité est-elle vraie pour tout $x$ ?"]);
      return plusieurs(r, T`Quelles fonctions sont solutions sur $]0\,;\,+\infty[$ de $xy'-${n}y=0$ ?`, [[`$x\\mapsto ${c}x^{${n}}$`, true], [`$x\\mapsto-x^{${n}}$`, true], [`$x\\mapsto x^{${n}}+${c}$`, false, "Une constante s'ajoute-t-elle ? Remplace dans l'équation."], [`$x\\mapsto e^{${n}x}$`, false, T`Ce serait vrai pour $y'-${n}y=0$. Que change le facteur $x$ ?`]], T`On divise par $x$ : $y'-\frac{${n}}{x}y=0$. Les solutions sont les fonctions $x\mapsto\lambda e^{${n}\ln x}=\lambda x^{${n}}$.`, ["Remplace chaque fonction dans l'équation : l'égalité est-elle vraie pour tout $x$ ?"]);
    } },
    { niv: 2, nom: "Variation de la constante", gen(r) {
      const a = r.nz(-3, 3), c = r.nz(-5, 5), k = r.ent(2, 5), E = ex(-a), [q, P] = r.choix([[`${2 * k}x`, `${k}x^2`], ["3x^2", "x^3"], [T`\cos(x)`, T`\sin(x)`], [T`\frac{1}{1+x^2}`, T`\arctan(x)`], [T`${k}\cos(${k}x)`, T`\sin(${k}x)`]]), v = T`\left(${P}${plus(c)}\right)${E}`;
      return { enonce: T`Trouve la solution sur $\mathbb{R}$ de $${eq1(a, /frac/.test(q) ? T`\frac{${E}}{1+x^2}` : `${q}${E}`)}$ telle que $y(0)=${c}$.`, attendu: FX(v, [er(`${P}${E}${plus(c)}`, T`La constante est-elle ajoutée au bon endroit ? Remplace dans l'équation.`), er(`${P}${E}`, T`Que vaut $y(0)$ ?`)], { prefixe: "y(x)=" }), indices: [T`Pose $y(x)=z(x)${E}$. Que vaut $z'$ ?`, T`Quelle primitive donne la bonne valeur en $0$ ?`], correction: T`Avec $y(x)=z(x)${E}$, l'équation devient $z'(x)=${q}$. Donc $z(x)=${P}+\lambda$, et $y(0)=\lambda=${c}$ : $y(x)=${v}$.` };
    } },
    { niv: 2, nom: "Coefficient variable", gen(r) {
      const n = r.ent(1, 3), m = r.hors(1, 5, [n]), l = r.nz(-4, 4), X = k => k === 1 ? "x" : `x^{${k}}`, v = `${X(m)}${sg(coef(l, X(n)))}`;
      return { enonce: T`Trouve la solution sur $]0\,;\,+\infty[$ de $xy'-${coef(n, "y")}=${coef(m - n, X(m))}$ telle que $y(1)=${1 + l}$.`, attendu: FX(v, [er(X(m), T`Cette fonction est solution, mais que vaut-elle en $1$ ?`), er(`${X(m)}${sg(String(l))}`, "Une constante seule est-elle solution de l'équation homogène ?")].filter(e => l !== 0), { prefixe: "y(x)=", points: POSITIFS }), indices: [T`Que faut-il faire avant tout du facteur $x$ devant $y'$ ?`, T`Quelles sont les solutions de l'équation homogène ? Fais varier la constante.`], correction: T`On divise par $x$ : les solutions de l'équation homogène sont $\lambda ${X(n)}$. Avec $y=z(x)${X(n)}$, on obtient $z'(x)=${mono(m - n, m - n - 1)}$, et $z(x)=${X(m - n)}$ convient. Donc $y(x)=${X(m)}+\lambda ${X(n)}$, et $y(1)=${1 + l}$ donne $\lambda=${l}$.` };
    } },
    { niv: 2, nom: "Un café qui refroidit", gen(r) {
      const Ta = r.choix([18, 19, 20]), [q, k, g] = r.choix([[2, 2, 10], [2, 3, 5], [2, 3, 10], [3, 2, 5], [2, 2, 15], [2, 2, 20], [3, 2, 8], [2, 4, 5]]), D = g * q ** k, tau = r.choix([4, 5, 6, 8, 10, 12]), li = Q((D - g) * tau, D - D / q);
      return { enonce: T`La température $\theta(t)$ d'un café, en degrés, vérifie $\theta'=-k(\theta-${Ta})$, où $k>0$ est une constante, $t$ est en minutes et $${Ta}$ est la température de la pièce. Au départ, $\theta(0)=${Ta + D}$. Au bout de $${tau}$ minutes, $\theta(${tau})=${Ta + D / q}$. Au bout de combien de minutes, depuis le départ, le café sera-t-il à $${Ta + g}$ degrés ?`, attendu: NB(k * tau, qEnt(li) ? [er(String(li.n), "Le refroidissement n'est pas linéaire : il ralentit quand l'écart avec la pièce diminue.")] : []), indices: [T`Quelle équation vérifie l'écart $y=\theta-${Ta}$ ?`, T`Par combien cet écart est-il divisé en $${tau}$ minutes ?`], correction: T`L'écart $y=\theta-${Ta}$ vérifie $y'=-ky$ : $y(t)=${D}e^{-kt}$. En $${tau}$ minutes, il passe de $${D}$ à $${D / q}$ : il est divisé par $${q}$. Il est encore divisé par $${q}$ toutes les $${tau}$ minutes. Pour passer de $${D}$ à $${g}$, il faut le diviser par $${q ** k}=${q}^{${k}}$, donc attendre $${k}\times${tau}=${k * tau}$ minutes.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`La somme de deux solutions de $y'+y=1$ est encore solution.`, false, T`La somme vérifie $y'+y=2$. C'est vrai seulement pour une équation homogène.`],
      [T`La différence de deux solutions de $y'+a(x)y=b(x)$ est solution de l'équation homogène.`, true, T`On soustrait les deux égalités : les seconds membres se simplifient.`],
      [T`Une solution de $y'+a(x)y=0$ qui s'annule en un point est la fonction nulle.`, true, T`$y=\lambda e^{-A}$, et l'exponentielle ne s'annule pas : $\lambda=0$.`],
      [T`Les courbes de deux solutions différentes de $y'+a(x)y=b(x)$ peuvent se couper.`, false, T`En ce point, elles vérifieraient la même condition initiale : elles seraient égales.`],
      [T`Toutes les solutions de $y'+2y=6$ tendent vers $3$ en $+\infty$.`, true, T`$y(x)=3+\lambda e^{-2x}$.`],
      [T`Toutes les solutions de $y'=y$ tendent vers $+\infty$ en $+\infty$.`, false, T`$y(x)=\lambda e^x$ : la fonction nulle et les solutions négatives sont des contre-exemples.`],
      [T`L'équation $y'+y^2=0$ est linéaire.`, false, T`$x\mapsto\frac1x$ est solution sur $]0\,;\,+\infty[$, mais $x\mapsto\frac2x$ ne l'est pas.`],
      [T`Si $a$ et $b$ sont constants et $a\neq0$, $y'+ay=b$ a une solution constante.`, true, T`$y=\frac ba$.`]
    ], { faux: T`Cherche un contre-exemple avec $y'+y=1$ ou $y'=y$.`, indice: T`Remplace dans l'équation, ou écris toutes les solutions.` }) }
  ],
  rediger: [
    { id: "arctan-equation", titre: "Une équation, un paramètre, des courbes", minutes: 25,
      enonce: T`On considère l'équation $(E)$ : $(1+x^2)y'+2xy=\frac{1}{1+x^2}$.<br>1. Résoudre $(E)$ sur $\mathbb{R}$.<br>2. Montrer que toutes les solutions tendent vers $0$ en $+\infty$ et en $-\infty$.<br>3. Trouver les solutions impaires.<br>4. Pour quelles valeurs de la constante une solution ne s'annule-t-elle jamais ?`,
      indices: [T`Question 1 : de quel produit $(1+x^2)y'+2xy$ est-il la dérivée ?`, T`Question 3 : que vaut une fonction impaire en $0$ ?`, T`Question 4 : quelles valeurs $\arctan$ prend-elle ?`],
      corrige: [
        T`<strong>1.</strong> $(1+x^2)y'+2xy=\left((1+x^2)y\right)'$. $(E)$ équivaut à $\left((1+x^2)y\right)'=\frac{1}{1+x^2}$, soit $(1+x^2)y=\arctan x+\lambda$. Les solutions sont $x\mapsto\frac{\arctan x+\lambda}{1+x^2}$, avec $\lambda\in\mathbb{R}$.`,
        T`<strong>2.</strong> $|\arctan x+\lambda|\leqslant\frac\pi2+|\lambda|$ : le numérateur est borné et le dénominateur tend vers $+\infty$.`,
        T`<strong>3.</strong> Une solution impaire vérifie $y(0)=0$, donc $\lambda=0$. Réciproquement, $x\mapsto\frac{\arctan x}{1+x^2}$ est impaire. C'est la seule.`,
        T`<strong>4.</strong> $y$ s'annule si et seulement si $\arctan x=-\lambda$ a une solution, c'est-à-dire si $\lambda\in\left]-\frac\pi2\,;\,\frac\pi2\right[$. Une solution ne s'annule jamais si et seulement si $|\lambda|\geqslant\frac\pi2$.`
      ],
      bareme: [[4, "Question 1 : je trouve toutes les solutions et je précise ce qu'est la constante."], [2, "Question 2 : je majore le numérateur."], [2, "Question 3 : je trouve la solution impaire et je vérifie."], [2, "Question 4 : j'utilise les valeurs prises par arctan, bornes comprises."]] },
    { id: "logistique", titre: "Une rumeur qui se propage", minutes: 25,
      enonce: T`On note $y(t)$ la proportion des élèves d'un lycée qui connaissent une rumeur à l'instant $t\geqslant0$. On suppose que $y$ est dérivable, que $0<y(t)<1$ pour tout $t$ et que $y'=ay(1-y)$, avec $a>0$. On note $y_0=y(0)$.<br>1. On pose $z=\frac1y$. Montrer que $z$ vérifie une équation différentielle linéaire.<br>2. En déduire $y(t)$ en fonction de $a$, $t$ et $y_0$.<br>3. Quelle est la limite de $y$ en $+\infty$ ? Interpréter.<br>4. Montrer que $y'$ est maximale quand $y=\frac12$. Si $y_0<\frac12$, à quel instant cela arrive-t-il ?`,
      indices: [T`Question 1 : que vaut $z'$ en fonction de $y$ et de $y'$ ?`, T`Question 2 : quelle est la solution constante de l'équation en $z$ ?`, T`Question 4 : quel est le maximum de $u\mapsto u(1-u)$ ?`],
      corrige: [
        T`<strong>1.</strong> $y$ ne s'annule pas, donc $z$ est dérivable et $z'=-\frac{y'}{y^2}=-a\,\frac{1-y}{y}=-a(z-1)$. Donc $z'+az=a$.`,
        T`<strong>2.</strong> $z(t)=1+\lambda e^{-at}$ avec $\lambda=\frac{1}{y_0}-1$. Donc $y(t)=\frac{1}{1+\left(\frac{1}{y_0}-1\right)e^{-at}}$.`,
        T`<strong>3.</strong> $e^{-at}\to0$, donc $y(t)\to1$ : dans ce modèle, tout le lycée finit par connaître la rumeur, même si une seule personne la connaissait au départ.`,
        T`<strong>4.</strong> $u(1-u)=\frac14-\left(u-\frac12\right)^2\leqslant\frac14$, avec égalité seulement en $\frac12$ : $y'$ est maximale quand $y=\frac12$. $y(t)=\frac12$ équivaut à $\left(\frac{1}{y_0}-1\right)e^{-at}=1$, soit $t=\frac1a\ln\left(\frac{1}{y_0}-1\right)$, qui est strictement positif car $y_0<\frac12$.`
      ],
      bareme: [[3, "Question 1 : je dérive l'inverse et je trouve une équation linéaire."], [3, "Question 2 : je résous avec la condition initiale et je reviens à y."], [1, "Question 3 : je donne la limite et son sens."], [3, "Question 4 : je trouve le maximum et l'instant."]] }
  ]
},
/* ================================================================== 4.8 */
"ordre-deux": {
  exos: [
    { niv: 1, nom: "Deux racines réelles", gen(r) {
      const p = r.ent(-3, 3), q = r.hors(-3, 4, [p, -p]), l = r.nz(-3, 3), m = r.nz(-3, 3), v = `${fois(l, p)}${sg(fois(m, q))}`, y0 = l + m, y1 = l * p + m * q;
      return { enonce: T`Trouve la solution sur $\mathbb{R}$ de $${eq2(-(p + q), p * q)}$ telle que $y(0)=${y0}$ et $y'(0)=${y1}$.`, attendu: FX(v, l !== m ? [er(`${fois(m, p)}${sg(fois(l, q))}`, T`Vérifie $y'(0)$ : les deux constantes ne sont-elles pas échangées ?`)] : [], { prefixe: "y(x)=" }), indices: ["Quelles sont les racines de l'équation caractéristique ?", T`Quel système les deux conditions donnent-elles ?`], correction: T`Les racines sont $${p}$ et $${q}$ : $y(x)=${avecExp("\\lambda", p)}+${avecExp("\\mu", q)}$. Les conditions donnent $\lambda=${l}$ et $\mu=${m}$. Donc $y(x)=${v}$.` };
    } },
    { niv: 1, nom: "Une racine double", gen(r) {
      const k = r.nz(-4, 4), l = r.nz(-5, 5), m = r.ent(-4, 4), v = m ? `(${affine(l, m)})${ex(k)}` : `${coef(l, "x")}${ex(k)}`, y1 = l + k * m;
      return { enonce: T`Trouve la solution sur $\mathbb{R}$ de $${eq2(-2 * k, k * k)}$ telle que $y(0)=${m}$ et $y'(0)=${y1}$.`, attendu: FX(v, m && y1 !== l ? [er(y1 ? `(${affine(y1, m)})${ex(k)}` : fois(m, k), T`$y'(0)$ n'est pas $\lambda$ : dérive le produit.`)] : [], { prefixe: "y(x)=" }), indices: ["Que vaut le discriminant ? Quelle est la forme des solutions ?", T`Que vaut $y'(0)$ en fonction des deux constantes ?`], correction: T`L'équation caractéristique est $(${affine(1, -k).replace("x", "r")})^2=0$ : $y(x)=(\lambda x+\mu)${ex(k)}$. $y(0)=\mu=${m}$ et $y'(0)=\lambda ${sg(coef(k, "\\mu"))}=${y1}$ donnent $\lambda=${l}$. Donc $y(x)=${v}$.` };
    } },
    { niv: 1, nom: "Des racines complexes", gen(r) {
      const a = r.ent(-3, 3), b = r.ent(1, 4), l = r.nz(-4, 4), m = r.nz(-4, 4), B = coef(b, "x"), f = (u, w) => { const t = `${coef(u, `\\cos(${B})`)}${sg(coef(w, `\\sin(${B})`))}`; return a ? T`${ex(a)}\left(${t}\right)` : t; }, v = f(l, m), y1 = a * l + b * m;
      return { enonce: T`Trouve la solution réelle sur $\mathbb{R}$ de $${eq2(-2 * a, a * a + b * b)}$ telle que $y(0)=${l}$ et $y'(0)=${y1}$.`, attendu: FX(v, y1 !== m && y1 ? [er(f(l, y1), T`$y'(0)$ n'est pas $\mu$ : dérive complètement.`)] : [], { prefixe: "y(x)=" }), indices: ["Quelles sont les racines complexes de l'équation caractéristique ?", T`Quelle est la partie réelle, qui va dans l'exponentielle ? la partie imaginaire, qui va dans $\cos$ et $\sin$ ?`], correction: T`Les racines sont $${a ? `${a}\\pm ` : "\\pm "}${b === 1 ? "" : b}i$. Donc $y(x)=${a ? T`${ex(a)}\left(\lambda\cos(${B})+\mu\sin(${B})\right)` : T`\lambda\cos(${B})+\mu\sin(${B})`}$. $y(0)=\lambda=${l}$ et $y'(0)=${a ? `${coef(a, "\\lambda")}+` : ""}${coef(b, "\\mu")}=${y1}$ donnent $\mu=${m}$. Donc $y(x)=${v}$.` };
    } },
    { niv: 1, nom: "Retrouver l'équation", gen(r) {
      const t = r.ent(0, 2), p = r.ent(-4, 4), q = r.hors(-4, 5, [p, -p]), k = r.nz(-4, 4), b = r.ent(1, 4), B = coef(b, "x");
      const [f, a, c, m] = t === 0 ? [`${avecExp("\\lambda", p)}+${avecExp("\\mu", q)}`, -(p + q), p * q, T`Les racines sont $${p}$ et $${q}$`] : t === 1 ? [T`(\lambda x+\mu)${ex(k)}`, -2 * k, k * k, T`$${k}$ est racine double`] : [T`${ex(k)}\left(\lambda\cos(${B})+\mu\sin(${B})\right)`, -2 * k, k * k + b * b, T`Les racines sont $${k}\pm ${b === 1 ? "" : b}i$`];
      return { enonce: T`Les solutions réelles de $y''+ay'+by=0$ sont les fonctions $x\mapsto ${f}$. Trouve $a$ et $b$.`, attendu: CPL(a, c, [er(`${-a};${c}`, T`Dans $r^2+ar+b$, quel est le lien entre $a$ et la somme des racines ?`)], { prefixe: "(a\\,;\\,b)=" }), indices: ["Quelles sont les racines de l'équation caractéristique ?", "Quelle équation du second degré a ces racines ? Pense à leur somme et à leur produit."], correction: T`${m}. La somme des racines est $-a=${-a + 0}$ et leur produit est $b=${c}$. Donc $a=${a}$ et $b=${c}$.` };
    } },
    { niv: 2, nom: "Second membre polynomial", gen(r) {
      const a = r.nz(-3, 3), b = r.nz(-4, 4), d2 = r.oui(.6), p = d2 ? r.nz(-3, 3) : 0, q = d2 ? r.ent(-4, 4) : r.nz(-4, 4), s = r.ent(-4, 4), f = texPoly({ 2: b * p, 1: 2 * a * p + b * q, 0: 2 * p + a * q + b * s }), v = texPoly({ 2: p, 1: q, 0: s }), e = texPoly({ 2: p, 1: Q(2 * a * p + b * q, b), 0: Q(2 * p + a * q + b * s, b) });
      return { enonce: T`Trouve la solution polynomiale de $${eq2(a, b, f)}$.`, attendu: { type: "expr", lettre: "x", valeur: v, prefixe: "y(x)=", erreurs: e === v ? [] : [er(e, T`As-tu tenu compte de $y'$ et de $y''$ ?`)] }, indices: ["Quel est le degré du polynôme à chercher ?", "Remplace et compare les coefficients, en commençant par le plus haut degré."], correction: d2 ? T`On cherche $y(x)=px^2+qx+s$. En remplaçant, on compare les coefficients : $${coef(b, "p")}=${b * p}$, puis $${coef(2 * a, "p")}${sg(coef(b, "q"))}=${2 * a * p + b * q}$, puis $2p${sg(coef(a, "q"))}${sg(coef(b, "s"))}=${2 * p + a * q + b * s}$. Donc $y(x)=${v}$.` : T`On cherche $y(x)=qx+s$. En remplaçant, on compare les coefficients : $${coef(b, "q")}=${b * q}$, puis $${coef(a, "q")}${sg(coef(b, "s"))}=${a * q + b * s}$. Donc $y(x)=${v}$.` };
    } },
    { niv: 2, nom: "Second membre exponentiel", gen(r) {
      const p = r.nz(-3, 3), q = r.hors(-3, 3, [p, -p]);
      if (r.oui()) { const d = p - q, v = `${coef(d, "x")}${ex(p)}-${ex(p)}+${ex(q)}`; return { enonce: T`Trouve la solution sur $\mathbb{R}$ de $${eq2(-(p + q), p * q, fois(d * d, p))}$ telle que $y(0)=0$ et $y'(0)=0$.`, attendu: FX(v, [er(`${coef(d, "x")}${ex(p)}`, T`Cette fonction est une solution. Que vaut sa dérivée en $0$ ?`)], { prefixe: "y(x)=" }), indices: ["Quelles sont les racines de l'équation caractéristique ? L'exposant du second membre en fait-il partie ?", "Une fois toutes les solutions écrites, que donnent les deux conditions ?"], correction: T`Les racines sont $${p}$ et $${q}$ : l'exposant $${p}$ est racine simple. On cherche $\nu x${ex(p)}$ : il reste $\nu(2\times${pn(p)}${sg(String(-(p + q)))})=${d * d}$, donc $\nu=${d}$. Les conditions donnent $\lambda=-1$ devant $${ex(p)}$ et $\mu=1$ ${q ? `devant $${ex(q)}$` : "pour la constante"}. Donc $y(x)=${v}$.` }; }
      const k = r.hors(-3, 4, [0, p, q]), u = r.nz(-3, 3), m = u * (k - p) * (k - q); return { enonce: T`Trouve la solution de $${eq2(-(p + q), p * q, fois(m, k))}$ de la forme $x\mapsto\nu ${ex(k)}$.`, attendu: FX(fois(u, k), m !== u ? [er(fois(m, k), T`Remplace dans l'équation : que vaut le premier membre ?`)] : [], { prefixe: "y(x)=" }), indices: [T`Que valent $y'$ et $y''$ pour $y(x)=\nu ${ex(k)}$ ?`], correction: T`On remplace $r$ par $${k}$ dans le trinôme caractéristique $(${affine(1, -p).replace("x", "r")})${q ? `(${affine(1, -q).replace("x", "r")})` : "r"}$ : le premier membre vaut $${coef((k - p) * (k - q), "\\nu ")}${ex(k)}$. Donc $\nu=${u}$ et $y(x)=${fois(u, k)}$.` };
    } },
    { niv: 2, nom: "Second membre sinusoïdal", gen(r) {
      const a = r.nz(-3, 3), b = r.ent(1, 6), w = r.ent(1, 2), W = coef(w, "x"), D = b - w * w, E = a * w, c = D * D + E * E, f = (u, z) => u ? `${coef(u, `\\cos(${W})`)}${sg(coef(z, `\\sin(${W})`))}` : coef(z, `\\sin(${W})`), v = f(D, E);
      return { enonce: T`Trouve la solution de $${eq2(a, b, `${c === 1 ? "" : c}\\cos(${W})`)}$ de la forme $x\mapsto\alpha\cos(${W})+\beta\sin(${W})$.`, attendu: FX(v, [er(f(D, -E), T`Quel est le signe de la partie imaginaire de l'inverse ? Vérifie en remplaçant.`)], { prefixe: "y(x)=" }), indices: [T`Remplace $\cos(${W})$ par $e^{${w === 1 ? "" : w}ix}$ et cherche $\nu e^{${w === 1 ? "" : w}ix}$. Que vaut $\nu$ ?`, "Quelle partie faut-il prendre à la fin ?"], correction: T`On cherche $z=\nu e^{${w === 1 ? "" : w}ix}$ avec le second membre $${c === 1 ? "" : c}e^{${w === 1 ? "" : w}ix}$ : $\nu\left(${alg(D, E)}\right)=${c}$, donc $\nu=${alg(D, -E)}$. La partie réelle de $z$ est $y(x)=${v}$.` };
    } },
    { niv: 2, nom: "Vrai ou faux ?", gen: r => vraiFaux(r, [
      [T`Toutes les solutions de $y''+y=0$ sont $2\pi$-périodiques.`, true, T`Ce sont les fonctions $\lambda\cos+\mu\sin$.`],
      [T`Toutes les solutions de $y''-y=0$ tendent vers $+\infty$ ou $-\infty$ en $+\infty$.`, false, T`$x\mapsto e^{-x}$ est solution et tend vers $0$.`],
      [T`Si $a>0$ et $b>0$, toutes les solutions de $y''+ay'+by=0$ tendent vers $0$ en $+\infty$.`, true, T`Si $\Delta\geqslant0$, les racines sont réelles, de somme $-a<0$ et de produit $b>0$ : elles sont négatives. Si $\Delta<0$, leur partie réelle est $-\frac a2<0$.`],
      [T`Une solution de $y''+y=0$ qui s'annule en $0$ est la fonction nulle.`, false, T`$\sin$. Il faut deux conditions : $y(0)=y'(0)=0$.`],
      [T`$x\mapsto\cos(2x)+3$ est une solution de $y''+4y=12$.`, true, T`$-4\cos(2x)+4\cos(2x)+12=12$.`],
      [T`Le produit de deux solutions de $y''+y=0$ est encore une solution.`, false, T`$\sin x\cos x=\frac12\sin(2x)$, dont la dérivée seconde est $-2\sin(2x)$.`],
      [T`$y''+y=\cos x$ a une solution bornée sur $\mathbb{R}$.`, false, T`Les solutions sont $\frac x2\sin x+\lambda\cos x+\mu\sin x$ : aucune n'est bornée. C'est la résonance.`],
      [T`$x\mapsto e^{rx}$ est solution de $y''+ay'+by=0$ si et seulement si $r^2+ar+b=0$.`, true, T`Le premier membre vaut $(r^2+ar+b)e^{rx}$, et l'exponentielle ne s'annule pas.`]
    ], { faux: T`Cherche un contre-exemple avec $\sin$, $\cos$ ou $e^{-x}$.`, indice: T`Écris l'équation caractéristique et la forme des solutions.` }) }
  ],
  rediger: [
    { id: "changement-inconnue", titre: "Changer de variable dans une équation", minutes: 25,
      enonce: T`On cherche les fonctions $y$ deux fois dérivables sur $]0\,;\,+\infty[$ telles que $(E)$ : $x^2y''+xy'+y=0$. On pose $z(t)=y(e^t)$ pour $t\in\mathbb{R}$.<br>1. Exprimer $z'(t)$ et $z''(t)$ en fonction de $y'(e^t)$ et de $y''(e^t)$.<br>2. Montrer que $y$ est solution de $(E)$ si et seulement si $z''+z=0$.<br>3. Résoudre $(E)$.<br>4. Combien de fois une solution non nulle s'annule-t-elle sur $]0\,;\,1]$ ?`,
      indices: [T`Question 1 : quelle est la dérivée d'une composée ? Et d'un produit ?`, T`Question 2 : que valent $xy'(x)$ et $x^2y''(x)$ quand $x=e^t$ ?`, T`Question 4 : quelles valeurs prend $\ln x$ quand $x$ décrit $]0\,;\,1]$ ?`],
      corrige: [
        T`<strong>1.</strong> $z'(t)=e^ty'(e^t)$, puis $z''(t)=e^ty'(e^t)+e^{2t}y''(e^t)$.`,
        T`<strong>2.</strong> Tout $x>0$ s'écrit $x=e^t$ avec un unique $t\in\mathbb{R}$. $x^2y''(x)+xy'(x)+y(x)=e^{2t}y''(e^t)+e^ty'(e^t)+y(e^t)=z''(t)+z(t)$. Donc $y$ est solution de $(E)$ sur $]0\,;\,+\infty[$ si et seulement si $z''+z=0$ sur $\mathbb{R}$.`,
        T`<strong>3.</strong> $z(t)=\lambda\cos t+\mu\sin t$. Comme $t=\ln x$, les solutions de $(E)$ sont $x\mapsto\lambda\cos(\ln x)+\mu\sin(\ln x)$, avec $\lambda$ et $\mu$ réels.`,
        T`<strong>4.</strong> Une solution non nulle s'écrit $A\cos(\ln x-\varphi)$ avec $A>0$. Elle s'annule quand $\ln x=\varphi+\frac\pi2+k\pi$, avec $k\in\mathbb{Z}$. Quand $x$ décrit $]0\,;\,1]$, $\ln x$ décrit $]-\infty\,;\,0]$, qui contient une infinité de ces nombres : la solution s'annule une infinité de fois, de plus en plus près de $0$.`
      ],
      bareme: [[2, "Question 1 : je dérive deux fois correctement."], [3, "Question 2 : je montre l'équivalence, avec la bijection entre x et t."], [2, "Question 3 : je résous et je reviens à x."], [3, "Question 4 : je mets sous la forme A cos et je compte les zéros."]] },
    { id: "spirale", titre: "Une spirale et une équation complexe", minutes: 25,
      enonce: T`Un point de coordonnées $(x(t),y(t))$ se déplace dans le plan selon $x'=x-2y$ et $y'=2x+y$, avec $x(0)=1$ et $y(0)=0$. On suppose que $x$ et $y$ sont deux fois dérivables.<br>1. Montrer que $x''-2x'+5x=0$ et en déduire $x$, puis $y$.<br>2. On pose $z=x+iy$. Quelle équation d'ordre 1 la fonction $z$ vérifie-t-elle ? Retrouver le résultat.<br>3. Quelle est la distance du point à l'origine à l'instant $t$ ? À quels instants repasse-t-il par l'axe des abscisses ?`,
      indices: [T`Question 1 : que vaut $x''$ ? Comment éliminer $y$ ?`, T`Question 2 : que vaut $(1+2i)(x+iy)$ ?`, T`Question 3 : que valent le module et un argument de $z(t)$ ?`],
      corrige: [
        T`<strong>1.</strong> $x''=x'-2y'=x'-4x-2y$. Or $2y=x-x'$, donc $x''=x'-4x-x+x'=2x'-5x$. L'équation caractéristique $r^2-2r+5=0$ a pour racines $1\pm2i$ : $x(t)=e^t\left(\lambda\cos(2t)+\mu\sin(2t)\right)$. $x(0)=1$ donne $\lambda=1$, et $x'(0)=x(0)-2y(0)=1$ donne $\lambda+2\mu=1$, donc $\mu=0$. Ainsi $x(t)=e^t\cos(2t)$ et $y=\frac{x-x'}{2}=e^t\sin(2t)$.`,
        T`<strong>2.</strong> $z'=x'+iy'=x-2y+2ix+iy=(1+2i)(x+iy)=(1+2i)z$, avec $z(0)=1$. Donc $z(t)=e^{(1+2i)t}=e^t\left(\cos(2t)+i\sin(2t)\right)$ : on retrouve $x$ et $y$.`,
        T`<strong>3.</strong> La distance est $|z(t)|=e^t$. Le point est sur l'axe des abscisses quand $\sin(2t)=0$, c'est-à-dire $t=\frac{k\pi}{2}$ avec $k\in\mathbb{Z}$. Il décrit une spirale qui s'éloigne de l'origine.`
      ],
      bareme: [[2, "Question 1 : j'élimine y."], [3, "Je résous avec les deux conditions initiales et je trouve y."], [3, "Question 2 : je trouve l'équation complexe et sa solution."], [2, "Question 3 : je lis le module et l'argument."]] }
  ]
}
};
