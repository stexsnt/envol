"use strict";
/* Envol — application : carte des chapitres, fiches de cours, exercices, calcul du jour, colle blanche,
   problèmes et carnet. Tout est dans le navigateur : aucun compte, aucune donnée transmise. */

const CLE = "envol.v1";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const jourDe = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const aujourdhui = () => jourDe(), plusJours = n => { const d = new Date(); d.setDate(d.getDate() + n); return jourDe(d); };
const dateFr = j => { const [, m, d] = j.split("-"); return `${+d} ${["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"][m - 1]}`; };
const graine = () => (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
const pluriel = (n, m, p) => `${n} ${n > 1 ? p || m + "s" : m}`;

/* ---------- État ---------- */
const etatVide = () => ({ v: 1, annee: null, filiere: "pcsi", fil2: null, theme: "auto", f: {}, calcul: {}, colles: [], pb: {}, ete: null });
function charger() { try { return Object.assign(etatVide(), JSON.parse(localStorage.getItem(CLE) || "{}")); } catch (e) { return etatVide(); } }
let S = charger();
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* stockage indisponible : la progression reste en mémoire */ } majPastille(); }
/* Première année : deux filières, `mpsi: true` réserve un contenu à MPSI et MP2I. Deuxième année : quatre filières, `fil: ["mp", "pc"]` réserve un contenu. */
const mpsi = () => S.filiere === "mpsi", FIL2 = { mp: "MP, MPI", pc: "PC", psi: "PSI", pt: "PT" }, fil2 = () => S.fil2 || (mpsi() ? "mp" : "pc");
const visible = x => (!x.mpsi || mpsi()) && (!x.fil || x.fil.includes(fil2()));
/* Année affichée : celle du chapitre ouvert, sinon celle que l'élève a choisie. */
let anPage = null; const an = () => anPage || S.annee || 1;

/* ---------- Contenu ---------- */
/* Chapitres ouverts. Pour en ajouter un : ses trois fichiers (cours, exos, problemes), puis une ligne ici. */
const OUVERTS = {
  ete: { fiches: COURS_ETE, exos: EXOS_ETE, problemes: PROBLEMES_ETE, dit: "Neuf fiches pour arriver en prépa l'esprit tranquille. Rien de nouveau dans les sept premières : du calcul de terminale, sans calculatrice, jusqu'à ce qu'il soit sûr. Les deux dernières préparent le vrai changement : lire et écrire des mathématiques." },
  raisonnement: { fiches: COURS_RAISONNEMENT, exos: EXOS_RAISONNEMENT, problemes: PROBLEMES_RAISONNEMENT, dit: "Le vocabulaire et les réflexes de toute l'année : écrire une phrase exacte, la nier, choisir un raisonnement, suivre un élément." },
  calcul: { fiches: COURS_CALCUL, exos: EXOS_CALCUL, problemes: PROBLEMES_CALCUL, dit: "La boîte à outils de l'année : sommes, binôme, inégalités, systèmes, trigonométrie. Tout ce qui doit devenir automatique." },
  complexes: { fiches: COURS_COMPLEXES, exos: EXOS_COMPLEXES, problemes: PROBLEMES_COMPLEXES, dit: "Une seule règle nouvelle, et tout devient plus simple : la trigonométrie, les équations, la géométrie. Si tu n'as pas suivi les maths expertes, commence bien par la première fiche." },
  techniques: { fiches: COURS_TECHNIQUES, exos: EXOS_TECHNIQUES, problemes: PROBLEMES_TECHNIQUES, dit: "Des méthodes de calcul qui serviront toute l'année, en maths comme en physique : étudier, intégrer, résoudre une équation dont l'inconnue est une fonction." },
  suites: { fiches: COURS_SUITES, exos: EXOS_SUITES, problemes: PROBLEMES_SUITES, dit: "De la borne supérieure aux suites récurrentes : lis les fiches dans l'ordre, chacune s'appuie sur la précédente." },
  fonctions: { fiches: COURS_FONCTIONS, exos: EXOS_FONCTIONS, problemes: PROBLEMES_FONCTIONS, dit: "On démontre enfin les théorèmes de terminale : pourquoi une fonction continue ne saute aucune valeur, pourquoi le signe de la dérivée donne les variations. Lis les fiches dans l'ordre, chacune s'appuie sur les précédentes." },
  arithmetique: { fiches: COURS_ARITHMETIQUE, exos: EXOS_ARITHMETIQUE, problemes: PROBLEMES_ARITHMETIQUE, dit: "Diviser, décomposer, compter des restes : peu d'outils, beaucoup d'astuces. Les trois premières fiches sont communes à toutes les filières ; les quatre suivantes, de Bézout à Fermat, sont au programme de MPSI et de MP2I." },
  structures: { fiches: COURS_STRUCTURES, exos: EXOS_STRUCTURES, problemes: PROBLEMES_STRUCTURES, dit: "Oublier la nature des objets pour ne garder que les règles du calcul. Peu de nouveaux résultats, beaucoup de vocabulaire : chaque mot décrit une situation que tu connais déjà. Ce chapitre est réservé à MPSI et MP2I." },
  matrices: { fiches: COURS_MATRICES, exos: EXOS_MATRICES, problemes: PROBLEMES_MATRICES, dit: "Le langage de toute l'algèbre linéaire. Un produit, des opérations sur les lignes, et un système devient une seule égalité. Lis les fiches dans l'ordre : l'inverse, à la fiche 9.6, se sert du pivot de la fiche 9.4." },
  polynomes: { fiches: COURS_POLYNOMES, exos: EXOS_POLYNOMES, problemes: PROBLEMES_POLYNOMES, dit: "On divise les polynômes comme les entiers, et les racines remplacent les nombres premiers. Lis les fiches dans l'ordre. Les trois dernières, PGCD, interpolation de Lagrange et théorie des fractions, sont au programme de MPSI et de MP2I ; la décomposition en éléments simples, à la fiche 10.6, sert dans toutes les filières." },
  asymptotique: { fiches: COURS_ASYMPTOTIQUE, exos: EXOS_ASYMPTOTIQUE, problemes: PROBLEMES_ASYMPTOTIQUE, dit: "Le premier chapitre du second semestre, et l'un des plus utiles en physique : savoir ce que l'on peut négliger, et jusqu'où. Lis les fiches dans l'ordre. Les développements usuels de la fiche 11.4 s'apprennent par cœur." },
  espaces: { fiches: COURS_ESPACES, exos: EXOS_ESPACES, problemes: PROBLEMES_ESPACES, dit: "Le cœur de l'algèbre linéaire, et le chapitre le plus long du second semestre. Peu de calculs, beaucoup de mots précis : lis les fiches dans l'ordre, et refais les démonstrations. Les hyperplans, à la fiche 12.10, ne sont pas au programme de PTSI. Les matrices d'applications linéaires sont pour le chapitre suivant." },
  determinants: { fiches: COURS_DETERMINANTS, exos: EXOS_DETERMINANTS, problemes: PROBLEMES_DETERMINANTS, dit: "Une matrice par base, une seule application : on apprend à passer de l'une à l'autre, puis à résumer une matrice carrée par un nombre, son déterminant. Lis les fiches dans l'ordre, après celles du chapitre 12. Les changements de base demandent de la rigueur, les déterminants de l'astuce. La signature, la trace, la comatrice et le déterminant de Vandermonde ne concernent que MPSI et MP2I : ils n'apparaissent pas dans les autres filières." },
  integration: { fiches: COURS_INTEGRATION, exos: EXOS_INTEGRATION, problemes: PROBLEMES_INTEGRATION, dit: "On démontre enfin ce que l'on utilise depuis le chapitre 4 : le lien entre intégrale et primitive. Mais le cœur du chapitre est ailleurs, dans les inégalités : encadrer, majorer, passer à la limite. La continuité uniforme et les fonctions continues par morceaux ne concernent que MPSI et MP2I. La formule de Taylor avec reste intégral n'est pas exigible en PCSI et en PTSI." },
  denombrement: { fiches: COURS_DENOMBREMENT, exos: EXOS_DENOMBREMENT, problemes: PROBLEMES_DENOMBREMENT, dit: "Tu sais compter depuis la maternelle, et c'est pourtant ici que l'on se trompe le plus. Il n'y a que trois formules, mais il faut savoir décrire ce que l'on compte. Le contenu est le même pour toutes les filières. Une réponse peut rester sous la forme d'une puissance, d'une factorielle ou d'un coefficient binomial." },
  probabilites: { fiches: COURS_PROBABILITES, exos: EXOS_PROBABILITES, problemes: PROBLEMES_PROBABILITES, dit: "Tu connais déjà les arbres, la loi binomiale et l'espérance. Ici, tout se démontre, à partir d'un univers fini. Le contenu est le même pour toutes les filières. Une réponse peut rester sous la forme d'une fraction, d'un produit ou d'une puissance." },
  prehilbertiens: { fiches: COURS_PREHILBERTIENS, exos: EXOS_PREHILBERTIENS, problemes: PROBLEMES_PREHILBERTIENS, dit: "Un produit scalaire, et toute la géométrie du lycée revient : longueurs, angles droits, projections. Mais les vecteurs peuvent être des fonctions ou des polynômes. Lis les fiches dans l'ordre. En PTSI, ce chapitre ne figure pas au programme de première année, qui se limite à la géométrie du plan et de l'espace : garde-le pour préparer la seconde." },
  series: { fiches: COURS_SERIES, exos: EXOS_SERIES, problemes: PROBLEMES_SERIES, dit: "Additionner une infinité de nombres : quand cela a-t-il un sens, et comment le savoir sans calculer la somme ? Lis les fiches dans l'ordre, après celles des chapitres 11 et 14. Les trois dernières, séries alternées et familles sommables, sont au programme de MPSI et de MP2I ; les sept autres sont communes à toutes les filières." },
  "deux-variables": { fiches: COURS_DEUX_VARIABLES, exos: EXOS_DEUX_VARIABLES, problemes: PROBLEMES_DEUX_VARIABLES, dit: "Des surfaces, des cartes, des pentes : le calcul différentiel sort de la droite et s'installe dans le plan. Lis les fiches dans l'ordre. Le contenu est le même pour toutes les filières. Le point de vue est concret : la seule démonstration difficile, celle du développement limité, est admise par le programme. C'est le dernier chapitre de première année." },
  reduction: { fiches: COURS_REDUCTION, exos: EXOS_REDUCTION, problemes: PROBLEMES_REDUCTION, dit: "Certaines directions ne tournent pas : l'endomorphisme les étire, rien de plus. Les trouver, c'est remplacer un calcul de matrices par un calcul de nombres. Lis les fiches dans l'ordre. Les fiches et la plupart des exercices sont communs aux quatre filières. Les polynômes d'endomorphismes, avec le théorème de Cayley-Hamilton, viennent au chapitre 21." },
  "polynomes-endo": { fiches: COURS_POLYNOMES_ENDO, exos: EXOS_POLYNOMES_ENDO, problemes: PROBLEMES_POLYNOMES_ENDO, dit: "Remplacer X par un endomorphisme : l'idée paraît étrange, elle est redoutable. Une seule relation, et l'on connaît les valeurs propres possibles, l'inverse, toutes les puissances. Lis les fiches dans l'ordre, après celles du chapitre 20. Les six premières sont communes à MP, MPI, PC et PSI. Le polynôme minimal, le lemme des noyaux, les endomorphismes nilpotents et les sous-espaces caractéristiques ne concernent que MP et MPI. Ce chapitre n'est pas au programme de PT." },
  series2: { fiches: COURS_SERIES2, exos: EXOS_SERIES2, problemes: PROBLEMES_SERIES2, dit: "Savoir qu'une série converge, c'est bien. Savoir à quelle vitesse, et à quelle erreur près, c'est mieux. Lis les fiches dans l'ordre : les cinq premières sont communes à toutes les filières. En MP et en MPI, les séries alternées et le produit de Cauchy sont des rappels de première année. La formule de Stirling n'est pas citée par le programme de PT. La sommation des relations de comparaison et le théorème de Cesàro ne concernent que MP et MPI." },
  normes: { fiches: COURS_NORMES, exos: EXOS_NORMES, problemes: PROBLEMES_NORMES, dit: "Mesurer une matrice, une suite de fonctions, l'écart entre deux courbes : une norme suffit, et tout ce que tu sais des limites et de la continuité se prolonge. Lis les fiches dans l'ordre : les sept premières sont communes à MP, MPI, PC et PSI. La norme subordonnée, la compacité et la connexité par arcs ne concernent que MP et MPI. Ce chapitre n'est pas au programme de PT." },
  integrales2: { fiches: COURS_INTEGRALES2, exos: EXOS_INTEGRALES2, problemes: PROBLEMES_INTEGRALES2, dit: "Une aire qui s'étend jusqu'à l'infini, ou une fonction qui explose à une borne : tout se joue à la vitesse. Lis les fiches dans l'ordre : les huit premières sont communes à toutes les filières. L'intégration des relations de comparaison ne concerne que MP et MPI. Les fonctions sont supposées continues, comme en PT ; dans les autres filières, tout reste vrai pour des fonctions continues par morceaux. La convergence dominée et les intégrales à paramètre viendront plus tard." },
  discretes: { fiches: COURS_DISCRETES, exos: EXOS_DISCRETES, problemes: PROBLEMES_DISCRETES, dit: "Lancer une pièce jusqu'au premier pile, compter des appels, attendre une panne : l'univers devient infini, et une probabilité doit savoir additionner une infinité de termes. Lis les fiches dans l'ordre. Elles sont communes à toutes les filières, à deux passages près : la démonstration de Cantor ne concerne que MP et MPI, et les familles sommables ne sont pas au programme de PT. L'espérance, la variance et les fonctions génératrices viendront au chapitre 30." },
  "suites-fonctions": { fiches: COURS_SUITES_FONCTIONS, exos: EXOS_SUITES_FONCTIONS, problemes: PROBLEMES_SUITES_FONCTIONS, dit: "Une suite de courbes en cache une autre : que garde la limite, que perd-elle ? Et quand peut-on intégrer, ou dériver, une somme infinie terme à terme ? Lis les fiches dans l'ordre : les cinq premières portent sur les suites de fonctions, les quatre suivantes sur les séries. Elles sont communes à MP, MPI, PC et PSI. La fiche sur l'approximation uniforme et le théorème de Weierstrass ne concerne que MP et MPI. Ce chapitre n'est pas au programme de PT. La convergence dominée et les séries entières viendront plus tard." },
  "series-entieres": { fiches: COURS_SERIES_ENTIERES, exos: EXOS_SERIES_ENTIERES, problemes: PROBLEMES_SERIES_ENTIERES, dit: "Un polynôme qui ne s'arrête jamais, voilà une série entière. À l'intérieur de son disque de convergence, tout est permis : on l'ajoute, on la multiplie, on la dérive et on l'intègre terme à terme. Lis d'abord les deux premières fiches, sur le rayon de convergence : toutes les autres s'en servent. Le chapitre est commun à toutes les filières. En PT, les démonstrations qui s'appuient sur la convergence normale sont admises. Les fonctions génératrices des variables aléatoires viendront plus tard." },
  euclidiens: { fiches: COURS_EUCLIDIENS, exos: EXOS_EUCLIDIENS, problemes: PROBLEMES_EUCLIDIENS, dit: "Une matrice symétrique, un angle droit : toujours ensemble. Ce chapitre réunit le chapitre 17 (produit scalaire) et le chapitre 20 (valeurs propres). Commence par relire ces deux-là. Si tu es en PT et que tu viens de PTSI, le produit scalaire dans un espace quelconque est nouveau pour toi : travaille d'abord les fiches 17.1 à 17.7. Le programme change beaucoup d'une filière à l'autre : le site n'affiche que tes fiches. La plus importante est la 28.7, le théorème spectral." }
};
const EXOS = Object.assign({}, ...Object.values(OUVERTS).map(o => o.exos));
/* Chapitres dans l'ordre du programme ; x et y : position sur la carte (1440 × 720). */
const CHAPITRES = [
  { id: "ete", nom: "Passerelle de l'été", dom: "base", s: 0, x: 95, y: 662 },
  { id: "raisonnement", nom: "Raisonnement et ensembles", dom: "base", s: 1, x: 175, y: 552 },
  { id: "calcul", nom: "Calcul algébrique, trigonométrie", dom: "base", s: 1, x: 310, y: 652 },
  { id: "complexes", nom: "Nombres complexes", dom: "algebre", s: 1, x: 398, y: 492 },
  { id: "techniques", nom: "Dérivées, primitives, équations différentielles", dom: "analyse", s: 1, x: 430, y: 578 },
  { id: "suites", nom: "Nombres réels et suites", dom: "analyse", s: 1, x: 575, y: 525 },
  { id: "fonctions", nom: "Limites, continuité, dérivabilité", dom: "analyse", s: 1, x: 730, y: 455 },
  { id: "arithmetique", nom: "Arithmétique", dom: "algebre", s: 1, x: 740, y: 305 },
  { id: "structures", nom: "Structures algébriques", dom: "algebre", s: 1, x: 890, y: 225, mpsi: true },
  { id: "matrices", nom: "Matrices et systèmes", dom: "lineaire", s: 1, x: 607, y: 655 },
  { id: "polynomes", nom: "Polynômes", dom: "algebre", s: 1, x: 575, y: 395 },
  { id: "asymptotique", nom: "Analyse asymptotique", dom: "analyse", s: 2, x: 880, y: 380 },
  { id: "espaces", nom: "Espaces vectoriels, applications linéaires", dom: "lineaire", s: 2, x: 780, y: 580 },
  { id: "determinants", nom: "Matrices et déterminants", dom: "lineaire", s: 2, x: 945, y: 505 },
  { id: "integration", nom: "Intégration", dom: "analyse", s: 2, x: 1015, y: 305 },
  { id: "denombrement", nom: "Dénombrement", dom: "proba", s: 2, x: 960, y: 645 },
  { id: "probabilites", nom: "Probabilités", dom: "proba", s: 2, x: 1150, y: 560 },
  { id: "prehilbertiens", nom: "Espaces préhilbertiens", dom: "lineaire", s: 2, x: 1130, y: 415 },
  { id: "series", nom: "Séries", dom: "analyse", s: 2, x: 1160, y: 225 },
  { id: "deux-variables", nom: "Fonctions de deux variables", dom: "analyse", s: 2, x: 1300, y: 145 },
  /* Deuxième année. Sans ligne dans OUVERTS, un chapitre apparaît sur la carte comme « en préparation ». */
  { id: "reduction", nom: "Valeurs propres, diagonalisation", dom: "lineaire", an: 2, x: 560, y: 612 },
  { id: "polynomes-endo", nom: "Polynômes d'endomorphismes", dom: "lineaire", an: 2, x: 760, y: 545, fil: ["mp", "pc", "psi"] },
  { id: "series2", nom: "Compléments sur les séries", dom: "analyse", an: 2, x: 330, y: 560 },
  { id: "normes", nom: "Espaces vectoriels normés", dom: "analyse", an: 2, x: 480, y: 498, fil: ["mp", "pc", "psi"] },
  { id: "integrales2", nom: "Intégrales généralisées", dom: "analyse", an: 2, x: 635, y: 440 },
  { id: "discretes", nom: "Variables aléatoires discrètes", dom: "proba", an: 2, x: 930, y: 632 },
  { id: "suites-fonctions", nom: "Suites et séries de fonctions", dom: "analyse", an: 2, x: 780, y: 372, fil: ["mp", "pc", "psi"] },
  { id: "series-entieres", nom: "Séries entières", dom: "analyse", an: 2, x: 905, y: 318 },
  { id: "euclidiens", nom: "Endomorphismes euclidiens", dom: "lineaire", an: 2, x: 985, y: 455 },
  { id: "parametre", nom: "Intégrales à paramètre", dom: "analyse", an: 2, x: 1035, y: 250 },
  { id: "esperance2", nom: "Espérance, fonctions génératrices", dom: "proba", an: 2, x: 1170, y: 535 },
  { id: "groupes", nom: "Groupes, anneaux, arithmétique", dom: "algebre", an: 2, x: 560, y: 345, fil: ["mp"] },
  { id: "equations2", nom: "Équations différentielles", dom: "analyse", an: 2, x: 1165, y: 185, fil: ["mp", "psi", "pt"] },
  { id: "differentiel", nom: "Calcul différentiel, optimisation", dom: "analyse", an: 2, x: 1305, y: 120 }
];
/* Le chapitre 0 est la passerelle entre la terminale et la prépa. */
CHAPITRES.forEach((c, i) => { c.num = i; c.an = c.an || 1; Object.assign(c, OUVERTS[c.id]); if (c.fiches) c.fiches.forEach(f => { f.chap = c; }); });
const tousOuverts = () => CHAPITRES.filter(c => c.fiches), visibles = a => tousOuverts().filter(c => c.an === a && visible(c)), ouverts = () => visibles(an()), fichesDe = c => c.fiches.filter(visible);
const FICHES = () => ouverts().flatMap(fichesDe), FICHES_TOUTES = () => [1, 2].flatMap(visibles).flatMap(fichesDe), fiche = id => tousOuverts().flatMap(c => c.fiches).find(f => f.id === id);
const titreChap = c => c.num ? `Chapitre ${c.num}. ${c.nom}` : c.nom, nomCourt = c => c.num ? `${c.num}. ${c.nom}` : c.nom;
const NOM_DOM = { analyse: "Analyse", algebre: "Algèbre", lineaire: "Algèbre linéaire", proba: "Probabilités" };

/* ---------- Progression : cinq niveaux et révisions espacées ---------- */
const DELAIS = { 3: 2, 4: 7, 5: 21 };
const suivi = id => S.f[id] || (S.f[id] = {});
const niveauF = id => (S.f[id] && S.f[id].b) || 0;
function statut(id) { const s = S.f[id]; return !s ? "alire" : s.b >= 5 ? "consolidee" : s.b >= 3 ? "acquise" : s.lue || s.n ? "encours" : "alire"; }
const NOM_STATUT = { alire: "À lire", encours: "En cours", acquise: "Acquise", consolidee: "Consolidée" };
const aReviser = id => { const s = S.f[id]; return !!(s && s.b >= 3 && s.next && s.next <= aujourdhui()); };
const dues = () => FICHES_TOUTES().map(f => f.id).filter(aReviser);
function noter(id, qualite) {
  const s = suivi(id), b = s.b || 0; s.n = (s.n || 0) + 1; if (qualite !== "echec") s.ok = (s.ok || 0) + 1;
  if (qualite === "franc") {
    if (b < 3) { s.b = b + 1; if (s.b === 3) s.next = plusJours(DELAIS[3]); }
    else if (aReviser(id)) { s.b = Math.min(5, b + 1); s.next = plusJours(b === 5 ? 30 : DELAIS[s.b]); }
  } else if (qualite === "aide") { s.b = b; if (b >= 3 && aReviser(id)) s.next = plusJours(1); }
  else if (b >= 3) { s.b = 2; s.next = null; } else s.b = Math.max(0, b - 1);
  sauver(); return { avant: b, apres: s.b };
}
function majPastille() { const p = $("#pastille"); if (!p) return; const n = dues().length; p.hidden = !n; p.textContent = n || ""; p.title = n ? pluriel(n, "révision") + " à faire" : ""; }
const jauge = id => `<span class="jauge" role="img" aria-label="Niveau ${niveauF(id)} sur 5">${[1, 2, 3, 4, 5].map(i => `<i class="${niveauF(id) >= i ? "plein" : ""}"></i>`).join("")}</span>`;

/* ---------- Morceaux d'interface ---------- */
const triangle = `<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 2.5 24 22H2Z"/></svg>`;
const etatChap = c => !c.fiches ? "ferme" : fichesDe(c).every(f => niveauF(f.id) >= 3) ? "acquis" : "ouvert";
/* Chemin lissé qui passe par les sommets d'un domaine. */
function chemin(pts) {
  let d = `M${pts[0]}`;
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] || c; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(0)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(0)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(0)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(0)} ${c[0]} ${c[1]}`; }
  return d;
}
const RELIEF = `<path class="r1" d="M0 640C180 560 260 520 420 420C560 330 640 240 800 180C980 110 1090 20 1160 0C1240 -35 1330 -180 1380 -460H1440V720H0Z"/><path class="r2" d="M170 720C330 650 420 600 560 500C700 400 790 330 930 270C1090 200 1180 90 1260 0C1320 -60 1380 -200 1410 -460H1440V720Z"/><path class="r3" d="M520 720C660 660 760 590 880 500C1010 400 1110 340 1230 260C1330 190 1390 110 1440 40V720Z"/><path class="r4" d="M900 720C1010 650 1090 580 1190 490C1290 400 1370 330 1440 250V720Z"/>
    <g class="courbes"><path d="M60 660C220 585 330 540 480 440C620 345 700 270 850 215C1010 155 1120 50 1200 0"/><path d="M290 720C440 640 540 580 660 490C800 385 880 340 1020 270C1160 195 1270 95 1340 0"/><path d="M400 720C560 645 650 585 770 495C900 395 1000 345 1130 265C1260 180 1350 80 1410 0"/><path d="M660 720C790 650 880 585 990 495C1110 395 1210 330 1320 250C1380 205 1420 165 1440 140"/><path d="M780 720C900 650 980 585 1090 495C1200 400 1290 335 1440 190"/><path d="M1040 720C1140 650 1230 570 1310 490C1360 440 1400 400 1440 370"/></g>`;
const FLECHE = { monte: "M4 20 20 4M9 4H20V15", descend: "M20 4 4 20M4 9V20H15" };
const passage = (n, cl = "") => `<a class="passage ${n === 2 ? "vers-2" : "vers-1"} ${cl}" href="#/annee/${n}">${n === 1 ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FLECHE.descend}"/></svg>` : ""}${n === 2 ? "Passer en 2e année" : "Revenir en 1re année"}${n === 2 ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FLECHE.monte}"/></svg>` : ""}</a>`;
const LEGENDE = { 1: "Triangle doré : à découvrir ou en cours. Plein : acquis.", 2: "Triangle doré : à découvrir ou en cours. Plein : acquis. Blanc : chapitre en préparation." };
/* Une ligne par domaine. En deuxième année, les lignes arrivent du bord : elles prolongent celles de la première. */
function carte() {
  const n = an(), l = CHAPITRES.filter(c => c.an === n && visible(c)), pts = d => l.filter(c => c.dom === d).map(c => [c.x, c.y]).sort((a, b) => a[0] - b[0]), R = [175, 552], K = [310, 652];
  const traces = n === 2 ? [["analyse", [[-30, 672], ...pts("analyse")]], ["algebre", [[-30, 560], ...pts("algebre")]], ["lineaire", [[210, 740], ...pts("lineaire")]], ["proba", [[640, 740], ...pts("proba")]]].filter(t => t[1].length > 1)
    : [["base", [[95, 662], R, K]], ["analyse", [K, ...pts("analyse")]], ["algebre", [R, ...pts("algebre")]], ["lineaire", [K, [430, 684], ...pts("lineaire")]], ["proba", [[800, 678], ...pts("proba")]]];
  const doms = Object.entries(NOM_DOM).filter(([d]) => l.some(c => c.dom === d)), ligneS = c => { const e = etatChap(c); return `<li class="d-${c.dom} ${e}">${triangle}${c.fiches ? `<a href="#/fiches/${c.id}">${c.nom}</a>` : `<span>${c.nom}</span>`}</li>`; };
  const parties = n === 2 ? [["Deuxième année", l]] : ["Avant la rentrée", "Premier semestre", "Second semestre"].map((t, s) => [t, l.filter(c => c.s === s)]);
  return `<div class="massif"><svg viewBox="0 0 1440 720" preserveAspectRatio="none" aria-hidden="true">
    ${RELIEF}
    ${traces.map(([d, p]) => `<path class="chemin d-${d}" d="${chemin(p)}"/>`).join("")}</svg>
    ${l.map(c => { const e = etatChap(c), st = `class="sommet ${e} d-${c.dom}" style="left:${c.x / 14.4}%;top:${c.y / 7.2}%"`; return c.fiches ? `<a ${st} href="#/fiches/${c.id}">${triangle}<span>${c.nom}</span></a>` : `<div ${st}>${triangle}<span>${c.nom}</span></div>`; }).join("")}
    ${n === 2 ? `${passage(1)}<p class="repere-carte" style="right:2%;top:4%">Les concours</p>` : ""}</div>
  <div class="legende">${doms.map(([d, t]) => `<span class="d-${d}"><i></i>${t}</span>`).join("")}<p>${LEGENDE[n]}</p></div>
  <div class="sentier">${n === 2 ? passage(1) : ""}${parties.map(([t, x]) => `<h2>${t}</h2><ol>${x.map(ligneS).join("")}</ol>`).join("")}<p class="doux">${LEGENDE[n]}</p>${n === 2 ? "" : passage(2)}</div>`;
}
/* Petits dessins des cartes de fiches. */
const VIGNETTES = (() => {
  const p = (n, f) => Array.from({ length: n }, (_, k) => f(k + 1)).join("");
  return {
    sommesfig: `<path class="t" d="M30 84H190M70 104V8M34 104 126 12"/><path class="b" d="M70 84H122"/><path class="m" d="M122 84 160 46"/><path class="b" d="M160 46V20"/><path class="m pt" d="M160 20h.1"/>`,
    blocsfig: `<path class="t" d="M66 12H154V98H66ZM88 12V98M132 12V98M66 33H154M66 77H154"/><path class="b" d="M66 12H110V55H66Z"/><path class="m" d="M110 55H154V98H110Z"/>`,
    anglesfig: `<path class="t" d="M14 55H206M20 6V104"/><path class="b" d="M20 30C50 8 62 34 76 55S110 104 136 88 156 62 164 55 190 26 200 30"/><path class="m pt" d="M76 55h.1M164 55h.1"/>`,
    polycarfig: `<path class="t" d="M20 70H200M60 6V104"/><path class="b" d="M74 6C92 118 150 118 168 6"/><path class="m pt" d="M87 70h.1M155 70h.1"/>`,
    multfig: `<path class="t" d="M38 26H94V82H38ZM126 26H182V82H126Z"/><path class="b" d="M38 26H94V82H38ZM126 26H182V82H126Z"/><path class="m" d="M126 82 182 26"/>`,
    direcfig: `<path class="t" d="M20 55H200M110 4V106"/><ellipse class="t" cx="110" cy="55" rx="62" ry="24" transform="rotate(-32 110 55)"/><path class="b" d="M44 96 176 14"/><path class="m" d="M78 6 142 104"/>`,
    itererfig: `<path class="t" d="M24 92 196 20"/><path class="b" d="M66 10 84 38 108 44 138 38 180 24"/><path class="b pt" d="M66 10h.1M84 38h.1M108 44h.1M138 38h.1"/><path class="m pt" d="M180 24h.1"/>`,
    evolfig: `<path class="t" d="M26 98H204M26 6V98M26 62H204"/><path class="b" d="M30 12C56 48 90 60 200 61"/><path class="m" d="M30 94C52 70 90 63 200 62"/>`,
    spectrefig: `<path class="t" d="M20 55H200M60 4V106M130 4V106"/><path class="b" d="M92 55H168"/><path class="m pt" d="M130 20h.1M130 90h.1"/><path class="b pt" d="M92 55h.1M168 55h.1"/>`,
    evalfig: `<path class="t" d="M20 70H200M110 6V104"/><path class="b" d="M56 6C80 104 140 104 176 6"/><path class="t" d="M74 70V48M156 70V44"/><path class="b pt" d="M156 48h.1"/><path class="m pt" d="M72 50h.1"/>`,
    annulfig: `<path class="t" d="M26 24H88V86H26ZM57 24V86M26 55H88M132 24H194V86H132ZM163 24V86M132 55H194"/><path class="m" d="M98 55H122M115 48 122 55 115 62"/><path class="b" d="M141 40a7 7 0 1 0 14 0a7 7 0 1 0-14 0M171 40a7 7 0 1 0 14 0a7 7 0 1 0-14 0M141 70a7 7 0 1 0 14 0a7 7 0 1 0-14 0M171 70a7 7 0 1 0 14 0a7 7 0 1 0-14 0"/>`,
    cordefig: `<path class="t" d="M20 84H200M70 6V104"/><path class="b" d="M28 104C40 84 90 84 120 78 158 70 176 40 186 6"/><path class="m" d="M36 104 200 18"/><path class="m pt" d="M62 90h.1M172 33h.1"/>`,
    lagrange2fig: `<path class="t" d="M20 70H200"/><path class="b" d="M26 96C66 4 104 4 134 44S176 88 198 30"/><path class="t" d="M46 70V52M104 70V20M160 70V72"/><path class="m pt" d="M46 54h.1M104 20h.1M162 71h.1"/>`,
    cayleyfig: `<path class="t" d="M50 88 96 20H190L144 88"/><path class="b" d="M50 88H144M50 88 96 20"/><path class="m" d="M50 88 190 20M176 20H190L183 32"/>`,
    racinesfig: `<path class="t" d="M20 55H200M110 4V106"/><circle class="t" cx="110" cy="55" r="38"/><path class="b pt" d="M148 55h.1M72 55h.1"/><path class="m pt" d="M129 22h.1M91 22h.1M129 88h.1M91 88h.1"/>`,
    minimalfig: `<path class="t" d="M28 90H84V64H28ZM28 64H84V38H28ZM28 38H84V12H28ZM136 90H192V64H136ZM136 64H192V38H136ZM136 38H192V12H136Z"/><path class="b" d="M28 90H84V64H28ZM28 64H84V38H28ZM28 38H84V12H28Z"/><path class="m" d="M136 90H192V64H136ZM136 64H192V38H136Z"/>`,
    noyauxfig: `<ellipse class="t" cx="110" cy="76" rx="78" ry="22"/><path class="b" d="M110 104V8"/><path class="m" d="M110 76 166 34M154 35 166 34 162 46"/><path class="t" d="M166 34V76M110 34H166"/>`,
    chainefig: `<path class="b" d="M52 18H84V44H52ZM106 18H138V44H106ZM160 18H192V44H160ZM52 66H84V92H52ZM106 66H138V92H106Z"/><path class="m" d="M160 31H140M147 25 140 31 147 37M106 31H86M93 25 86 31 93 37M52 31H28M35 25 28 31 35 37M106 79H86M93 73 86 79 93 85M52 79H28M35 73 28 79 35 85"/>`,
    caracfig: `<path class="t" d="M24 94H200M24 22H200"/><path class="b" d="M36 94V70H62V94M80 94V46H106V94"/><path class="m" d="M124 94V22H150V94M168 94V22H194V94"/>`,
    resteintfig: `<path class="t" d="M20 98H204M20 26H204"/><path class="b" d="M34 34V62H50V34ZM66 28V48H82V28ZM98 26V40H114V26ZM130 25V35H146V25ZM162 25V32H178V25Z"/><path class="m pt" d="M42 90h.1M74 70h.1M106 58h.1M138 50h.1M170 45h.1"/>`,
    quotientfig: `<path class="t" d="M20 98H204M20 30H204"/><path class="b pt" d="M36 14h.1M60 38h.1M84 52h.1M108 60h.1M132 64h.1M156 66h.1M180 67h.1"/><path class="m" d="M20 69H204"/>`,
    queuefig: `<path class="t" d="M20 98H204M30 6V104"/><path class="b" d="M44 12C54 78 90 92 204 94"/><path class="m" d="M52 98V42M70 98V72M88 98V83M106 98V88M124 98V90"/>`,
    diagonalefig: `<path class="t" d="M40 14H180V98H40ZM68 14V98M96 14V98M124 14V98M152 14V98M40 35H180M40 56H180M40 77H180"/><path class="b" d="M54 88H82L54 66M54 46 110 88M138 88 54 25"/><path class="m pt" d="M54 88h.1"/>`,
    poidsfig: `<path class="t" d="M20 98H204"/><path class="b" d="M34 98V14H52V98M90 98V77H108V98M146 98V93H164V98"/><path class="m" d="M62 98V56H80V98M118 98V88H136V98M174 98V95H192V98"/>`,
    croissancefig: `<path class="t" d="M20 98H204M28 6V104"/><path class="m" d="M28 16H204"/><path class="b" d="M28 84H50V84M50 84V62H74V46H98V36H122V29H146V24H170V21H200"/>`,
    disquefig: `<path class="t" d="M14 55H206M110 6V104"/><circle class="m" fill="none" cx="110" cy="55" r="38"/><path class="b" d="M110 55L134 37"/><path class="b pt" d="M134 37h.1"/><path class="t pt" d="M164 30h.1M148 55h.1"/>`,
    equilibrefig: `<path class="t" d="M14 98H206"/><path class="b" d="M22 98V97M31 98V87M40 98V65M49 98V44M58 98V29M67 98V21M76 98V18M85 98V20M94 98V24M103 98V31M112 98V38M121 98V46M130 98V53M139 98V60M148 98V67M157 98V72M166 98V77M175 98V81M184 98V84M193 98V87"/>`,
    produitentierfig: `<path class="t" d="M62 6V106M82 6V106M102 6V106M122 6V106M142 6V106M162 6V106M62 6H162M62 26H162M62 46H162M62 66H162M62 86H162M62 106H162"/><path class="b" d="M66 82L138 10"/><path class="m pt" d="M72 76h.1M92 56h.1M112 36h.1M132 16h.1"/>`,
    sommesentfig: `<path class="t" d="M14 62H206M110 6V104M68 104V6M152 104V6"/><path class="m" d="M74 104L78 95 81 88 84 83 87 79 90 76 94 73 97 70 100 68 103 66 106 64 110 62 113 61 116 59 119 58 122 56 126 55 129 54 132 53 135 52 138 51 142 50 145 49 148 48 151 47 154 46 158 45 161 45 164 44 167 43 170 42 174 42 177 41 180 40 183 40 186 39 190 39 193 38 196 37 199 37 202 36"/><path class="b" d="M67 122L69 115 71 108 73 103 75 98 77 94 80 90 82 87 84 84 86 81 88 79 90 76 92 74 94 73 96 71 98 69 100 68 102 67 104 65 106 64 108 63 110 62 112 61 114 60 117 59 119 58 121 57 123 56 125 55 127 55 129 54 131 53 133 52 135 52 137 51 139 50 141 50 143 49 145 48 147 47 149 47 152 46 154 44 156 43 158 41 160 40 162 37 164 34 166 31 168 27 170 21"/><path class="t" d="M64 117L67 110 70 103 73 98 77 92 80 88 83 84 86 80 89 77 93 74 96 71 99 69 102 66 105 65 109 63 112 61 115 60 118 58 121 57 125 55 128 54 131 53 134 52 137 51 141 51 144 50 147 49 150 49 153 49 157 49 160 50 163 51 166 52 169 54 173 57 176 60 179 63 182 68 185 73 189 79 192 86"/>`,
    derentfig: `<path class="t" d="M14 92H206M30 104V6M190 104V6"/><path class="m" d="M30 89L34 89 38 89 42 89 45 89 49 89 53 88 57 88 61 88 65 88 68 88 72 88 76 88 80 88 84 87 88 87 91 87 95 87 99 87 103 86 107 86 111 86 114 86 118 85 122 85 126 84 130 84 134 83 138 83 141 82 145 81 149 80 153 79 157 78 161 76 164 73 168 70 172 65 176 58 180 45 184 17"/><path class="b" d="M30 90L33 90 37 90 40 90 44 90 47 90 51 90 54 90 58 90 61 90 65 90 68 89 72 89 75 89 78 89 82 89 85 88 89 88 92 88 96 88 99 87 103 87 106 87 110 86 113 86 116 85 120 84 123 83 127 82 130 81 134 80 137 78 141 76 144 74 148 71 151 67 155 61 158 54 161 45 165 31 168 10"/>`,
    taylorentfig: `<path class="t" d="M14 55H206M110 6V104"/><path class="m" d="M16 66L19 60 22 54 26 48 29 43 32 38 35 34 38 31 41 30 44 29 47 30 51 32 54 35 57 39 60 44 63 50 66 55 69 61 72 67 76 71 79 75 82 79 85 80 88 81 91 80 94 78 97 75 101 71 104 66 107 61 110 55 113 49 116 44 119 39 123 35 126 32 129 30 132 29 135 30 138 31 141 35 144 39 148 43 151 49 154 55 157 60 160 66 163 71 166 75 169 78 173 80 176 81 179 80 182 79 185 76 188 72 191 67 194 62 198 56 201 50 204 44"/><path class="b" d="M50 4L53 15 55 24 58 31 60 38 62 44 65 50 67 56 70 61 72 65 74 69 77 73 79 76 81 78 84 80 86 81 89 81 91 80 93 79 96 77 98 75 100 71 103 68 105 64 108 59 110 55 112 51 115 46 117 42 120 39 122 35 124 33 127 31 129 30 131 29 134 29 136 30 139 32 141 34 143 37 146 41 148 45 150 49 153 54 155 60 158 66 160 72 162 79 165 86 167 95 170 106"/><path class="t" d="M67 7L69 21 71 33 73 44 75 53 77 61 80 67 82 72 84 75 86 78 88 79 90 80 93 79 95 78 97 76 99 73 101 70 103 67 106 63 108 59 110 55 112 51 114 47 117 43 119 40 121 37 123 34 125 32 127 31 130 30 132 31 134 32 136 35 138 38 140 43 143 49 145 57 147 66 149 77 151 89 153 103"/>`,
    decimalesfig: `<path class="t" d="M14 98H206M24 104V8M24 68H206M24 38H206"/><path class="b" d="M39 96L45 95 52 93 58 92 64 90 70 88 77 85 83 83 89 81 96 78 102 75 108 73 115 70 121 67 127 64 134 61 140 58 146 55 152 52 159 49 165 46"/><path class="m" d="M39 89L53 85 66 80 80 76 94 73 108 69 122 65 135 62 149 58 163 54 176 51 190 47 204 44"/><path class="t" d="M39 92L53 89 66 87 80 84 94 82 108 80 122 78 135 76 149 74 163 72 176 71 190 69 204 67"/>`,
    tambourfig: `<path class="t" d="M14 62H206M16 104V8"/><path class="m" d="M16 14L19 15 22 17 25 20 29 24 32 29 35 35 38 41 41 48 44 54 48 60 51 66 54 71 57 75 60 78 63 80 66 81 70 81 73 80 76 78 79 75 82 72 85 68 88 65 92 61 95 57 98 54 101 51 104 49 107 48 110 48 114 48 117 49 120 51 123 53 126 56 129 59 133 62 136 65 139 67 142 70 145 72 148 73 151 74 155 74 158 73 161 72 164 70 167 68 170 66 174 63 177 61 180 58 183 56 186 54 189 53 192 52 196 52 199 52 202 53 205 54"/><path class="b" d="M16 14L18 14 20 15 22 16 24 18 26 20 28 23 30 26 32 30 34 33 36 37 38 41 40 45 42 49 44 54 46 58 48 61 50 65 52 68 54 71 56 74 58 76 60 78 62 80 64 81 66 81 68 82 70 81 72 81 74 80 76 79 78 78 80 77 82 76 84 75 86 75 88 76 90 77 92 80 94 85 96 93"/><path class="m pt" d="M48 62h.1"/>`,
    lignescolonnesfig: `<path class="t" d="M14 98H206"/><path class="b" d="M16 98V85H69M69 98V72H108M108 98V59H135M135 98V46H155M155 98V33H169M169 98V20H180M180 98V7H187M187 98V7H193M193 98V7H196M196 98V7H199M199 98V7H201M201 98V7H203M203 98V7H204V98"/><path class="m" d="M69 78.5H200"/>`,
    spiraleentfig: `<path class="b" d="M76 101L128 101 151 62 131 29 98 29 84 54 96 75 117 75 126 59 119 46 105 46 100 56 104 64 113 64 117 58 114 52 108 52 106 56 108 60 111 60 113 57 111 55 109 55 108 57 109 58 110 58 111 57"/><path class="t pt" d="M76 101h.1M128 101h.1M151 62h.1M131 29h.1M98 29h.1M84 54h.1M96 75h.1M117 75h.1M126 59h.1"/><path class="m pt" d="M110 57h.1"/>`,
    isofig: `<path class="t" d="M14 86H206M110 6V104"/><path class="b" d="M122 82L122 18 162 18 162 32 137 32 137 44 154 44 154 57 137 57 137 82Z"/><path class="m" d="M112 73L55 44 73 9 85 15 74 37 85 43 93 28 104 34 97 49 119 60Z"/>`,
    orthomatfig: `<path class="t" d="M50 55H170M110 6V104"/><circle class="t" fill="none" cx="110" cy="55" r="42"/><path class="b" d="M110 55L146 34M146 34L139 35M146 34L142 40"/><path class="m" d="M110 55L89 19M89 19L90 26M89 19L95 23"/><path class="t" d="M118 50L113 42 105 46"/>`,
    miroirsfig: `<path class="t" d="M20 78L200 32M75 104L145 6"/><path class="b" d="M133 84L133 42 159 42 159 51 143 51 143 59 154 59 154 67 143 67 143 84Z"/><path class="t" d="M117 19L137 55 160 43 155 35 141 42 137 36 147 30 143 23 133 28 125 14Z"/><path class="m" d="M142 37L101 30 106 4 115 6 112 22 119 23 121 12 130 14 128 24 144 27Z"/>`,
    rotespacefig: `<path class="t" d="M110 104V6"/><ellipse class="t" fill="none" cx="110" cy="44" rx="60" ry="17"/><path class="m" d="M160 53A60 17 0 0 0 157 33"/><path class="b" d="M110 86L160 53M160 53L153 54M160 53L156 59M110 86L157 33M157 33L151 36M157 33L155 40"/><path class="m" d="M110 86L110 10M110 10L107 16M110 10L113 16"/>`,
    adjointfig: `<path class="t" d="M110 8V102"/><path class="b" d="M30 80L48 24M48 24L43 29M48 24L49 31M130 80L190 72M190 72L183 70M190 72L184 76"/><path class="m" d="M30 80L92 46M92 46L85 46M92 46L88 52M130 80L176 24M176 24L170 27M176 24L174 31"/><path class="t pt" d="M30 80h.1M130 80h.1"/>`,
    autoadjfig: `<path class="t" d="M22 88L198 22M92 6L128 104"/><path class="b" d="M110 55L166 34M166 34L159 33M166 34L161 39"/><path class="m" d="M110 55L123 90M123 90L124 83M123 90L118 85"/><path class="t" d="M120 51L124 61 114 65"/>`,
    spectralfig: `<path class="t" d="M20 88L200 22M94 12L126 98"/><circle class="b" fill="none" cx="110" cy="55" r="26"/><path class="m" d="M178 30L176 28 173 27 168 27 162 27 154 28 146 29 136 31 126 34 116 37 105 41 94 45 84 49 75 54 66 58 59 62 52 67 47 71 44 74 42 77 42 80 44 82 47 83 52 83 58 83 66 82 74 81 84 79 94 76 104 73 115 69 126 65 136 61 145 56 154 52 161 48 168 43 173 39 176 36 178 33Z"/>`,
    formequadfig: `<path class="t" d="M14 55H206M110 6V104"/><path class="b" d="M171 21L169 19 165 17 160 16 153 15 145 16 137 18 128 21 118 25 108 29 98 34 89 39 80 45 72 51 65 58 58 64 54 70 50 75 48 80 48 85 49 89 51 91 55 93 60 94 67 95 75 94 83 92 92 89 102 85 112 81 122 76 131 71 140 65 148 59 155 52 162 46 166 40 170 35 172 30 172 25Z"/><path class="m" d="M49 88L171 22M97 32L123 78"/>`,
    defposfig: `<path class="t" d="M40 104V6M30 92H200"/><path class="b" d="M52 8L57 32 62 45 67 53 72 59 76 63 81 67 86 69 91 72 96 73 100 75 105 76 110 77 115 78 120 79 124 80 129 80 134 81 139 81 144 82 148 82 153 83 158 83 163 84 168 84 172 84 177 84 182 85 187 85 192 85 196 85"/><path class="m pt" d="M112 38h.1"/><path class="t pt" d="M58 78h.1M150 70h.1"/>`,
    blocsisofig: `<circle class="t" fill="none" cx="52" cy="55" r="30"/><circle class="t" fill="none" cx="122" cy="55" r="30"/><path class="t" d="M190 85V25"/><path class="m" d="M52 55L67 29M67 29L61 33M67 29L66 36M122 55L106 30M106 30L107 37M106 30L112 34"/><path class="b" d="M190 55L190 27M190 27L187 33M190 27L193 33"/>`,
    simplefig: `<path class="t" d="M14 98H206M20 104V8"/><path class="t" d="M20 98L28 94 35 91 42 88 50 84 58 80 65 77 72 74 80 70 88 66 95 63 102 60 110 56 118 52 125 49 132 46 140 42 148 38 155 35 162 32 170 28 178 24 185 21 192 18 200 14M20 98L28 98 35 97 42 97 50 96 58 94 65 93 72 91 80 89 88 86 95 83 102 80 110 77 118 73 125 69 132 65 140 61 148 56 155 51 162 45 170 40 178 34 185 27 192 21 200 14M20 98L28 98 35 98 42 98 50 98 58 98 65 98 72 97 80 97 88 96 95 95 102 94 110 93 118 91 125 88 132 85 140 81 148 77 155 71 162 65 170 57 178 49 185 39 192 27 200 14"/><path class="b" d="M20 98L26 98 32 98 38 98 44 98 50 98 56 98 62 98 68 98 74 98 80 98 86 98 92 98 98 98 104 98 110 98 116 98 122 98 128 98 134 97 140 97 146 96 152 95 158 93 164 91 170 87 176 81 182 72 188 59 194 40 200 14"/><path class="m pt" d="M200 14h.1M155 98h.1"/>`,
    tubefig: `<path class="t" d="M20 39L28 33 35 27 42 23 50 19 58 16 65 16 72 17 80 19 88 23 95 28 102 33 110 39 118 45 125 51 132 56 140 60 148 62 155 63 162 62 170 59 178 56 185 51 192 45 200 39M20 73L28 67 35 61 42 56 50 52 58 50 65 49 72 50 80 52 88 56 95 61 102 67 110 73 118 79 125 85 132 90 140 93 148 96 155 96 162 95 170 93 178 89 185 84 192 79 200 72"/><path class="m" d="M20 56L28 50 35 44 42 39 50 36 58 33 65 32 72 33 80 36 88 39 95 44 102 50 110 56 118 62 125 68 132 73 140 76 148 79 155 80 162 79 170 76 178 72 185 67 192 62 200 56"/><path class="b" d="M20 56L23 49 26 43 29 38 32 36 35 35 38 36 41 38 44 41 47 43 50 45 53 45 56 44 59 41 62 37 65 33 68 29 71 25 74 23 77 24 80 26 83 30 86 36 89 42 92 48 95 54 98 57 101 59 104 60 107 59 110 57 113 55 116 54 119 53 122 55 125 58 128 63 131 69 134 75 137 81 140 85 143 88 146 89 149 88 152 85 155 81 158 76 161 72 164 68 167 66 170 66 173 67 176 70 179 72 182 75 185 76 188 76 191 74 194 69 197 64 200 57"/>`,
    segmentsfig: `<path class="t" d="M14 98H206M20 104V8M125 98V8"/><path class="m" d="M20 90L28 90 35 89 42 88 50 87 58 85 65 84 72 83 80 81 88 79 95 77 102 75 110 73 118 70 125 67 132 64 140 60 148 56 155 52 162 47 170 42 178 36 185 29 192 22 200 14"/><path class="b" d="M20 90L28 90 35 89 42 88 50 87 58 86 65 85 72 84 80 82 88 81 95 80 102 79 110 77 118 76 125 74 132 72 140 70 148 69 155 67 162 65 170 63 178 60 185 58 192 56 200 53"/><path class="b pt" d="M20 98h.1M125 98h.1"/>`,
    bossefig: `<path class="t" d="M14 98H206M20 104V8"/><path class="t" d="M20 98L26 91 32 85 38 81 44 77 50 75 56 74 62 73 68 73 74 73 80 74 86 76 92 77 98 79 104 81 110 83 116 85 122 87 128 89 134 91 140 92 146 93 152 95 158 96 164 96 170 97 176 98 182 98 188 98 194 98 200 98M20 98L24 77 29 63 34 55 38 51 42 49 47 50 52 53 56 56 60 60 65 65 70 69 74 73 78 77 83 81 88 84 92 87 96 89 101 91 106 93 110 94 114 95 119 96 123 97 128 97 132 97 137 98 142 98 146 98 150 98 155 98 160 98 164 98 168 98 173 98 178 98 182 98 186 98 191 98 196 98 200 98"/><path class="b" d="M20 98L23 49 26 25 29 16 32 17 35 24 38 33 41 43 44 52 47 61 50 69 53 75 56 80 59 85 62 88 65 91 68 93 71 94 74 95 77 96 80 97 83 97 86 97 89 98 92 98 95 98 98 98 101 98 104 98 107 98 110 98 113 98 116 98 119 98 122 98 125 98 128 98 131 98 134 98 137 98 140 98 143 98 146 98 149 98 152 98 155 98 158 98 161 98 164 98 167 98 170 98 173 98 176 98 179 98 182 98 185 98 188 98 191 98 194 98 197 98 200 98"/>`,
    derivelimfig: `<path class="t" d="M14 28H206M14 76H206"/><path class="b" d="M20 28L22 25 23 23 25 21 27 21 28 22 30 23 31 26 33 28 35 31 36 33 38 35 40 35 41 34 43 32 45 30 46 27 48 25 49 22 51 21 53 21 54 22 56 24 58 26 59 29 61 32 63 34 64 35 66 35 67 34 69 32 71 29 72 26 74 24 76 22 77 21 79 21 81 22 82 25 84 27 85 30 87 32 89 34 90 35 92 35 94 33 95 31 97 28 99 26 100 23 102 22 103 21 105 21 107 23 108 25 110 28 112 31 113 33 115 35 117 35 118 34 120 33 121 30 123 28 125 25 126 23 128 21 130 21 131 22 133 24 135 26 136 29 138 32 139 34 141 35 143 35 144 34 146 32 148 29 149 27 151 24 153 22 154 21 156 21 157 22 159 24 161 27 162 30 164 32 166 34 167 35 169 35 171 33 172 31 174 29 175 26 177 23 179 22 180 21 182 21 184 23 185 25 187 28 189 30 190 33 192 34 193 35 195 34 197 33 198 31 200 28"/><path class="m" d="M20 50L22 52 23 58 25 67 27 77 28 87 30 95 31 100 33 102 35 99 36 93 38 84 40 74 41 64 43 56 45 51 46 50 48 53 49 60 51 69 53 80 54 90 56 97 58 101 59 102 61 98 63 91 64 81 66 71 67 61 69 54 71 50 72 51 74 55 76 63 77 72 79 83 81 92 82 99 84 102 85 101 87 96 89 88 90 78 92 68 94 59 95 53 97 50 99 52 100 57 102 65 103 75 105 86 107 94 108 100 110 102 112 100 113 94 115 85 117 75 118 65 120 57 121 51 123 50 125 53 126 59 128 68 130 79 131 88 133 96 135 101 136 102 138 98 139 92 141 82 143 72 144 62 146 55 148 51 149 50 151 54 153 62 154 71 156 82 157 91 159 98 161 102 162 101 164 97 166 89 167 79 169 69 171 60 172 53 174 50 175 51 177 56 179 64 180 74 182 84 184 93 185 100 187 102 189 100 190 95 192 86 193 76 195 66 197 58 198 52 200 50"/>`,
    normalefig: `<path class="t" d="M14 55H206"/><path class="t" d="M20 46L24 37 29 29 34 22 38 16 42 13 47 11 52 12 56 13 60 15 65 18 70 20 74 22 78 25 83 27 88 29 92 31 96 34 101 38 106 42 110 46 114 50 119 54 123 58 128 61 132 63 137 65 142 68 146 70 150 72 155 74 160 77 164 79 168 80 173 81 178 79 182 76 186 71 191 64 196 55 200 46M20 64L24 55 29 46 34 39 38 34 42 31 47 29 52 30 56 31 60 33 65 36 70 38 74 40 78 42 83 45 88 47 92 49 96 52 101 56 106 60 110 64 114 68 119 72 123 76 128 79 132 81 137 83 142 85 146 88 150 90 155 92 160 95 164 97 168 98 173 99 178 97 182 94 186 88 191 81 196 73 200 64"/><path class="m" d="M20 55L24 43 27 36 31 31 34 28 38 25 42 24 45 23 49 23 52 23 56 23 60 24 63 25 67 26 70 28 74 30 78 32 81 34 85 36 88 39 92 41 96 44 99 47 103 49 106 52 110 55 114 58 117 61 121 63 124 66 128 69 132 71 135 74 139 76 142 78 146 80 150 82 153 84 157 85 160 86 164 87 168 87 171 87 175 87 178 86 182 85 186 82 189 79 193 74 196 67 200 55"/><path class="b" d="M20 55L24 46 29 38 34 30 38 25 42 22 47 20 52 21 56 22 60 24 65 27 70 29 74 31 78 34 83 36 88 38 92 40 96 43 101 47 106 51 110 55 114 59 119 63 123 67 128 70 132 72 137 74 142 76 146 79 150 81 155 83 160 86 164 88 168 89 173 90 178 88 182 85 186 80 191 72 196 64 200 55"/>`,
    sautfig: `<path class="t" d="M14 98H206M20 104V8"/><path class="t" d="M20 98L28 91 35 85 42 78 50 72 58 67 65 61 72 56 80 51 88 47 95 43 102 39 110 35 118 32 125 29 132 26 140 23 148 21 155 19 162 18 170 16 178 15 185 15 192 14 200 14M20 98L28 82 35 68 42 57 50 48 58 40 65 34 72 29 80 25 88 22 95 20 102 18 110 17 118 16 125 15 132 15 140 14 148 14 155 14 162 14 170 14 178 14 185 14 192 14 200 14"/><path class="b" d="M20 98L24 70 29 51 34 38 38 30 42 24 47 20 52 18 56 16 60 15 65 15 70 14 74 14 78 14 83 14 88 14 92 14 96 14 101 14 106 14 110 14 114 14 119 14 123 14 128 14 132 14 137 14 142 14 146 14 150 14 155 14 160 14 164 14 168 14 173 14 178 14 182 14 186 14 191 14 196 14 200 14"/><path class="m" d="M26 14H200"/><path class="m pt" d="M20 98h.1"/>`,
    derivesommefig: `<path class="t" d="M14 32H206M14 80H206"/><path class="b" d="M20 32L23 26 26 22 29 18 32 16 35 14 38 14 41 13 44 12 47 12 50 12 53 12 56 12 59 13 62 13 65 14 68 14 71 15 74 16 77 17 80 19 83 20 86 21 89 22 92 23 95 25 98 26 101 28 104 29 107 31 110 32 113 33 116 35 119 36 122 38 125 39 128 41 131 42 134 43 137 44 140 45 143 47 146 48 149 49 152 50 155 50 158 51 161 51 164 52 167 52 170 52 173 52 176 52 179 51 182 50 185 50 188 48 191 46 194 42 197 38 200 32"/><path class="m" d="M20 59L22 60 24 62 26 66 28 70 30 74 32 78 34 80 36 82 38 83 40 83 42 83 44 83 46 83 48 84 50 85 52 87 54 88 56 89 58 89 60 89 62 89 64 89 66 89 68 89 70 90 72 90 74 91 76 92 78 92 80 92 82 92 84 92 86 92 88 92 90 92 92 92 94 93 96 93 98 93 100 93 102 93 104 93 106 93 108 92 110 92 112 92 114 93 116 93 118 93 120 93 122 93 124 93 126 93 128 92 130 92 132 92 134 92 136 92 138 92 140 92 142 92 144 92 146 91 148 90 150 90 152 89 154 89 156 89 158 89 160 89 162 89 164 89 166 88 168 87 170 85 172 84 174 83 176 83 178 83 180 83 182 83 184 82 186 80 188 78 190 74 192 70 194 66 196 62 198 60 200 59"/>`,
    zetafig: `<path class="t" d="M14 100H206M38 106V8"/><path class="t" d="M20 87H206"/><path class="b" d="M44 11L48 44 52 58 55 65 59 70 63 73 67 76 71 78 75 79 79 80 83 81 87 82 91 82 95 83 98 83 102 84 106 84 110 84 114 85 118 85 122 85 126 85 130 85 134 86 138 86 141 86 145 86 149 86 153 86 157 86 161 86 165 86 169 86 173 86 177 86 180 87 184 87 188 87 192 87 196 87 200 87"/><path class="t" d="M43 10L47 49 51 64 55 72 59 78 63 81 67 84 71 86 75 87 78 88 82 89 86 90 90 91 94 92 98 92 102 93 106 93 110 93 114 94 118 94 122 94 126 95 129 95 133 95 137 95 141 95 145 96 149 96 153 96 157 96 161 96 165 96 169 96 173 97 176 97 180 97 184 97 188 97 192 97 196 97 200 97M44 11L48 40 52 53 56 61 60 65 64 69 68 71 71 73 75 74 79 76 83 77 87 77 91 78 95 79 99 79 103 80 106 80 110 81 114 81 118 81 122 81 126 82 130 82 134 82 138 82 142 82 145 83 149 83 153 83 157 83 161 83 165 83 169 83 173 84 177 84 181 84 184 84 188 84 192 84 196 84 200 84"/>`,
    bernsteinfig: `<path class="t" d="M14 98H206M20 104V8"/><path class="m" d="M20 85L80 27 140 85 200 27"/><path class="b" d="M20 85L24 81 29 77 34 72 38 68 42 64 47 60 52 56 56 53 60 50 65 48 70 46 74 45 78 45 83 45 88 46 92 48 96 49 101 51 106 54 110 56 114 58 119 61 123 63 128 64 132 66 137 67 142 67 146 67 150 66 155 64 160 62 164 59 168 56 173 52 178 48 182 44 186 40 191 35 196 31 200 27"/><path class="t pt" d="M20 85h.1M80 27h.1M140 85h.1M200 27h.1"/>`,
    totalesfig: `<path class="t" d="M20 14H200V96H20ZM110 14V96M155 14V96M178 14V96"/><path class="b" d="M20 96V55H110V96M155 96V86H178V96"/><path class="m" d="M110 96V75H155V96"/>`,
    queueloifig: `<path class="t" d="M20 98H204"/><path class="b" d="M32 98V12H50V98M60 98V58H78V98"/><path class="m" d="M88 98V78H106V98M116 98V86H134V98M144 98V90H162V98M172 98V93H190V98"/>`,
    geometriquefig: `<path class="t" d="M20 98H204"/><path class="m" d="M30 98V14H48V98"/><path class="b" d="M58 98V38H76V98M86 98V55H104V98M114 98V67H132V98M142 98V76H160V98M170 98V82H188V98"/>`,
    poissonfig: `<path class="t" d="M20 98H204"/><path class="b" d="M30 98V80H40V98M58 98V46H68V98M86 98V20H96V98M114 98V28H124V98M142 98V58H152V98M170 98V80H180V98"/><path class="m" d="M42 98V76H52V98M70 98V50H80V98M98 98V26H108V98M126 98V32H136V98M154 98V54H164V98M182 98V74H192V98"/>`,
    conjointefig: `<path class="t" d="M40 10H180V100H40ZM68 10V100M96 10V100M124 10V100M152 10V100M40 32H180M40 55H180M40 78H180"/><path class="m" d="M54 89 138 21"/><path class="b pt" d="M54 21h.1M82 21h.1M110 21h.1M54 44h.1M82 44h.1M54 66h.1"/>`,
    attentefig: `<path class="t" d="M20 28H200M20 56H200M20 84H200"/><path class="b pt" d="M124 28h.1M168 28h.1M58 56h.1M102 56h.1M190 56h.1M146 84h.1"/><path class="m pt" d="M80 28h.1M36 56h.1M102 84h.1"/>`,
    bordfig: `<path class="t" d="M20 98H204M44 4V104"/><path class="b" d="M50 6C54 66 100 78 200 82"/><path class="m" d="M62 98V52M80 98V68M100 98V74M120 98V77M140 98V79M160 98V80"/>`,
    dominefig: `<path class="t" d="M20 98H204M28 6V104"/><path class="m" d="M28 14C70 30 110 84 200 92"/><path class="b" d="M28 40C60 44 80 90 200 96"/>`,
    balancefig: `<path class="t" d="M20 62H204M28 6V104"/><path class="b" d="M28 10C52 10 56 86 80 86S104 46 124 46 144 72 162 72 182 57 202 57"/><path class="m pt" d="M58 62h.1M102 62h.1M143 62h.1M180 62h.1"/>`,
    bornesfig: `<path class="t" d="M20 98H204M36 4V104M80 98V62H36"/><path class="b" d="M42 6C48 48 66 60 80 62S150 82 204 86"/><path class="m pt" d="M80 62h.1"/>`,
    factorielfig: `<path class="t" d="M20 98H204M28 6V104"/><path class="b" d="M28 98C54 96 60 14 88 14S130 92 204 96"/><path class="m" d="M70 98V32M88 98V14M106 98V34M124 98V62"/>`,
    deformefig: `<path class="t" d="M16 46H102M118 98H206"/><path class="b" d="M18 46C30 46 38 10 54 10S74 42 100 45M120 58C134 86 160 94 204 96"/><path class="m" d="M48 46V13M62 46V14M132 98V76M156 98V90M106 52 118 64M108 64H118V54"/>`,
    gaussfig: `<path class="t" d="M16 98H204M110 6V104"/><path class="b" d="M20 96C80 96 84 16 110 16S140 96 200 96"/><path class="m" d="M20 90C76 88 86 16 110 16S144 88 200 90"/>`,
    restesfig: `<path class="t" d="M20 98H204M28 6V104"/><path class="m" d="M20 26H204"/><path class="b pt" d="M42 74h.1M66 56h.1M90 45h.1M114 38h.1M138 33h.1M162 30h.1M186 28h.1"/>`,
    boulesfig: `<path class="t" d="M30 55H190M110 4V106"/><path class="b" d="M110 15 150 55 110 95 70 55Z"/><circle class="t" cx="110" cy="55" r="40"/><path class="m" d="M70 15H150V95H70Z"/>`,
    suitefig: `<circle class="t" cx="110" cy="55" r="22"/><path class="b pt" d="M196 55h.1M160 100h.1M92 98h.1M56 62h.1M74 26h.1M112 18h.1"/><path class="m pt" d="M126 44h.1M124 60h.1M108 66h.1M102 54h.1M110 50h.1"/>`,
    aplatirfig: `<path class="t" d="M30 98H196M30 98V8M30 16H186"/><path class="b" d="M30 98C100 96 150 70 186 16"/><path class="m" d="M30 98H140C164 96 180 70 186 16"/>`,
    ouvertfig: `<circle class="t" cx="104" cy="55" r="46"/><path class="b" d="M58 55A46 46 0 0 1 150 55"/><circle class="m" cx="122" cy="68" r="18"/><path class="m pt" d="M122 68h.1"/>`,
    adherentfig: `<path class="t" d="M36 4V106M20 55H204"/><path class="b" d="M40 96V14L44 96 49 14 56 96C62 96 62 14 74 14 104 14 140 42 200 46"/><path class="m pt" d="M36 34h.1"/>`,
    signefig: `<path class="t" d="M20 84H200M110 4V106"/><path class="b" d="M62 6C78 78 94 84 110 84S142 78 158 6"/><path class="m" d="M94 26H126M88 42H132M96 58H124"/>`,
    atteintfig: `<path class="t" d="M24 98H204M24 6V98M24 78H204"/><path class="b" d="M24 22C70 18 110 78 184 78"/><path class="m pt" d="M184 78h.1"/>`,
    etirerfig: `<path class="t" d="M20 55H200M110 4V106"/><circle class="b" cx="110" cy="55" r="26"/><ellipse class="m" cx="110" cy="55" rx="62" ry="17" transform="rotate(-28 110 55)"/>`,
    boitesfig: `<path class="t" d="M66 11H154V99H66ZM110 11V99M66 55H154M88 11V55M66 33H110"/><path class="m" d="M88 11H110V33H88Z"/><path class="b pt" d="M80 86h.1M138 74h.1M126 30h.1M76 44h.1M100 46h.1"/><path class="m pt" d="M99 22h.1"/>`,
    trajetfig: `<circle class="b" cx="110" cy="55" r="48"/><circle class="t" cx="110" cy="55" r="18"/><path class="m" d="M78 55C78 12 142 12 142 55"/><path class="m pt" d="M78 55h.1M142 55h.1"/>`,
    zigzagfig: `<path class="t" d="M20 100H204M128 6V100"/><path class="b" d="M24 18H196M88 44H164M106 70H146"/><path class="m" d="M196 31H88M164 57H106M146 83H118"/>`,
    carretrianglefig: `<path class="t" d="M70 12H154V96H70ZM91 12V96M112 12V96M133 12V96M70 33H154M70 54H154M70 75H154"/><path class="b" d="M70 12H154V33H133V54H112V75H91V96H70Z"/><path class="m" d="M154 33V96H91"/>`,
    echellefig: `<path class="t" d="M30 98H204M30 6V98"/><path class="b" d="M34 22C90 26 130 44 184 96"/><path class="m" d="M30 14 200 72"/>`,
    stirlingfig: `<path class="t" d="M20 98H204M20 80H204"/><path class="b pt" d="M36 14h.1M58 46h.1M80 58h.1M102 64h.1M124 68h.1M146 70h.1M168 72h.1M190 73h.1"/>`,
    sommerfig: `<path class="t" d="M20 98H204M20 24H204"/><path class="b" d="M28 86C60 62 110 60 200 60"/><path class="m" d="M28 78C60 36 110 28 200 26"/>`,
    cesarofig: `<path class="t" d="M20 98H204M20 30H204"/><path class="b pt" d="M32 86h.1M50 56h.1M68 42h.1M86 36h.1M104 33h.1M122 32h.1M140 31h.1M158 31h.1M176 30h.1M194 30h.1"/><path class="m" d="M32 86C60 66 110 48 200 38"/>`,
    racinefig: `<path class="t" d="M30 98H190"/><path class="b" d="M44 98H164V18"/><path class="m" d="M44 98 164 18"/><path class="b pt" d="M44 98h.1M164 98h.1M164 18h.1"/>`,
    identitefig: `<path class="t" d="M66 11H154V99H66Z"/><path class="b" d="M66 11H122V67H66Z"/><path class="m" d="M122 67H154V99H122Z"/>`,
    fantomefig: `<path class="t" d="M14 66H206M96 6V104"/><path class="b" d="M44 66C46 40 90 22 200 14"/><path class="t" d="M44 66C46 88 80 98 130 104"/><path class="m" d="M36 104 134 6"/><path class="m pt" d="M116 24h.1M46 94h.1"/>`,
    coursefig: `<path class="t" d="M22 98H206M22 104V8"/><path class="b" d="M22 98 200 10"/><path class="m" d="M30 104C38 50 90 34 200 26"/><path class="m pt" d="M164 28h.1"/>`,
    pentefig: `<path class="t" d="M14 84H206"/><path class="b" d="M20 100C44 8 80 8 110 50S172 92 200 14"/><path class="m" d="M30 23H102"/><path class="m pt" d="M66 23h.1"/>`,
    partiesfig: `<path class="t" d="M40 100H196M40 104V8M40 22H164V100"/><path class="b" d="M40 100C100 94 144 74 164 22"/><path class="m pt" d="M164 22h.1"/>`,
    associesfig: `<circle class="t" cx="110" cy="55" r="44"/><path class="t" d="M54 55H166M110 4V106"/><path class="b" d="M110 55 146 30"/><path class="m" d="M110 55 74 30"/><path class="t" d="M74 30H146"/><path class="b pt" d="M146 30h.1"/><path class="m pt" d="M74 30h.1"/>`,
    sensfig: `<path class="t" d="M14 90H206M40 85V95M75 85V95M110 85V95M145 85V95M180 85V95"/><path class="b" style="stroke-width:9" d="M145 34H202"/><path class="m" style="stroke-width:9" d="M18 62H75M145 62H202"/>`,
    dominofig: `<path class="t" d="M14 92H206"/><path class="b" d="M24 92 58 50M54 92 88 50M84 92 118 50"/><path class="m" d="M124 92V38M154 92V38M184 92V38"/>`,
    division: `<path class="t" d="M10 66H210"/><path class="b" d="M30 50V82M80 50V82M130 50V82M180 50V82"/><path class="m" d="M80 34H114M106 26 114 34 106 42"/><path class="m pt" d="M114 66h.1"/>`,
    euclide: `<rect class="t" x="40" y="11" width="140" height="88"/><path class="b" d="M128 11V99M128 63H180"/><path class="m" d="M164 63V99M128 63V99H164V63Z"/>`,
    crible: `<path class="t pt" stroke-linecap="round" style="stroke-width:5" d="M28 14h.1M109 14h.1M163 14h.1M28 34h.1M55 34h.1M82 34h.1M136 34h.1M190 34h.1M28 54h.1M55 54h.1M109 54h.1M163 54h.1M190 54h.1M28 74h.1M82 74h.1M109 74h.1M136 74h.1M163 74h.1M190 74h.1M55 94h.1M109 94h.1M136 94h.1M163 94h.1M190 94h.1"/><path class="m pt" d="M55 14h.1M82 14h.1M136 14h.1M190 14h.1M109 34h.1M163 34h.1M82 54h.1M136 54h.1M55 74h.1M28 94h.1M82 94h.1"/>`,
    reseau: `<path class="t pt" stroke-linecap="round" style="stroke-width:5" d="M20 15h.1M20 42h.1M20 69h.1M20 96h.1M50 15h.1M50 42h.1M50 69h.1M50 96h.1M80 15h.1M80 42h.1M80 69h.1M80 96h.1M110 15h.1M110 42h.1M110 69h.1M110 96h.1M140 15h.1M140 42h.1M140 69h.1M140 96h.1M170 15h.1M170 42h.1M170 69h.1M170 96h.1M200 15h.1M200 42h.1M200 69h.1M200 96h.1"/><path class="b" d="M8 10 212 102"/><path class="m pt" d="M20 15h.1M80 42h.1M140 69h.1M200 96h.1"/>`,
    diviseurs: `<path class="t" d="M50 12H170M50 41H170M50 70H170M50 99H170M50 12V99M80 12V99M110 12V99M140 12V99M170 12V99"/><path class="b" d="M50 12H110V99H50Z"/><path class="m" d="M50 41H170V99H50Z"/>`,
    horloge: `<circle class="t" cx="110" cy="55" r="44"/><path class="b" d="M144 28L153 65L91 95Z"/><path class="m pt" d="M110 11h.1M144 28h.1M153 65h.1M129 95h.1M91 95h.1M67 65h.1M76 28h.1"/>`,
    cordes: `<circle class="t" cx="110" cy="55" r="44"/><path class="b" d="M134 18L154 61M150 37L98 97M154 61L70 37M122 97L143 84M98 97L77 84M77 84L86 18M66 61L150 37M70 37L122 97M86 18L66 61"/><path class="m" d="M143 84L134 18"/>`,
    tableloi: `<path class="t" d="M50 33H170M50 55H170M50 77H170M80 11V99M110 11V99M140 11V99M50 11H170V99H50Z"/><path class="b" d="M50 11H170V33H50Z"/><path class="m" d="M50 11H80V99H50Z"/>`,
    tresse: `<path class="b" d="M45 8C45 28 77 35 77 55M77 8C77 28 110 35 110 55M110 8C110 28 45 35 45 55M45 55C45 75 77 82 77 102M77 55C77 75 110 82 110 102M110 55C110 75 45 82 45 102"/><path class="m" d="M143 8C143 28 175 35 175 55M175 8C175 28 143 35 143 55M143 55C143 75 175 82 175 102M175 55C175 75 143 82 143 102"/>`,
    sousgroupe: `<path class="t" d="M14 24H206M14 55H206M14 86H206"/><path class="b pt" d="M20 24h.1M65 24h.1M110 24h.1M155 24h.1M200 24h.1M20 55h.1M50 55h.1M80 55h.1M110 55h.1M140 55h.1M170 55h.1M200 55h.1"/><path class="m pt" d="M20 86h.1M110 86h.1M200 86h.1"/>`,
    glissiere: `<path class="t" d="M14 56H206V88H14Z"/><path class="b" d="M62 24H206V56H62Z"/><path class="t" d="M14 56v14M40 56v8M58 56v14M84 56v8M103 56v8M117 56v14M129 56v8M139 56v8M147 56v8M155 56v8M162 56v14M188 56v8"/><path class="b" d="M62 56v-14M88 56v-8M106 56v-14M132 56v-8M151 56v-8M165 56v-14M177 56v-8M187 56v-8M195 56v-8"/><path class="m" d="M150 14V98"/>`,
    produitnul: `<path class="t" d="M14 90H206M110 8V100"/><path class="b" d="M14 20 84 90H206"/><path class="m" d="M14 90H136L206 20"/>`,
    gaussien: `<path class="t pt" stroke-linecap="round" style="stroke-width:5" d="M26 97h.1M26 83h.1M26 69h.1M26 55h.1M26 41h.1M26 27h.1M26 13h.1M40 97h.1M40 83h.1M40 69h.1M40 55h.1M40 41h.1M40 27h.1M40 13h.1M54 97h.1M54 83h.1M54 69h.1M54 55h.1M54 41h.1M54 27h.1M54 13h.1M68 97h.1M68 83h.1M68 69h.1M68 55h.1M68 41h.1M68 27h.1M68 13h.1M82 97h.1M82 83h.1M82 55h.1M82 27h.1M82 13h.1M96 97h.1M96 69h.1M96 55h.1M96 41h.1M96 13h.1M110 97h.1M110 83h.1M110 69h.1M110 55h.1M110 41h.1M110 27h.1M110 13h.1M124 97h.1M124 69h.1M124 55h.1M124 41h.1M124 13h.1M138 97h.1M138 83h.1M138 55h.1M138 27h.1M138 13h.1M152 97h.1M152 83h.1M152 69h.1M152 55h.1M152 41h.1M152 27h.1M152 13h.1M166 97h.1M166 83h.1M166 69h.1M166 55h.1M166 41h.1M166 27h.1M166 13h.1M180 97h.1M180 83h.1M180 69h.1M180 55h.1M180 41h.1M180 27h.1M180 13h.1M194 97h.1M194 83h.1M194 69h.1M194 55h.1M194 41h.1M194 27h.1M194 13h.1"/><circle class="b" cx="110" cy="55" r="31.3"/><path class="m pt" d="M82 69h.1M82 41h.1M96 83h.1M96 27h.1M124 83h.1M124 27h.1M138 69h.1M138 41h.1"/>`,
    produitmat: `<path class="t" d="M34 48H84V102H34ZM34 66H84M34 84H84M51 48V102M67 48V102M112 8H166V38H112ZM112 18H166M112 28H166M130 8V38M148 8V38M112 48H166V102H112ZM112 66H166M112 84H166M130 48V102M148 48V102"/><path class="b" d="M34 66H84V84H34ZM130 8H148V38H130Z"/><path class="m" d="M130 66H148V84H130Z"/>`,
    miroirmat: `<path class="t" d="M66 11H154V99H66ZM66 33H154M66 55H154M66 77H154M88 11V99M110 11V99M132 11V99"/><path class="b" d="M66 11 154 99"/><path class="m" d="M132 33H154V55H132ZM88 77H110V99H88Z"/>`,
    imagemat: `<path class="t" d="M20 92H200M60 8V102"/><path class="b" d="M60 92V32H96V50H74V60H90V74H74V92Z"/><path class="m" d="M100 92 136 32H182L171 50H143L137 60H157L149 74H129L118 92Z"/>`,
    pivotmat: `<path class="b" d="M40 14H180V38H86V62H132V86H180"/><path class="t pt" stroke-linecap="round" style="stroke-width:5" d="M109 26h.1M156 26h.1M156 50h.1M109 74h.1M62 50h.1M62 74h.1M156 74h.1"/><path class="m pt" d="M62 26h.1M109 50h.1"/>`,
    colonnesmat: `<path class="t" d="M30 95 80 78 150 28M30 95 100 45 150 28"/><path class="b" d="M30 95 80 78M71 76 80 78 74 85M30 95 100 45M90 46 100 45 96 54"/><path class="m" d="M30 95 150 28M139 28 150 28 145 38"/>`,
    ecrase: `<path class="t" d="M26 92H90M34 100V20"/><path class="b" d="M34 92H72V54H34Z"/><path class="t" d="M118 92H206M126 100V20"/><path class="m" d="M126 92 196 40M126 92 161 66"/><path class="b pt" d="M126 92h.1M161 66h.1M196 40h.1"/>`,
    escaliermat: `<path class="t" d="M66 11H154V99H66Z"/><path class="b" d="M66 11H154V99H132V77H110V55H88V33H66Z"/><path class="m" d="M110 11H154V55H132V33H110Z"/>`,
    degrepoly: `<path class="t" d="M14 58H206M110 8V102"/><path class="m" d="M52 102C70 70 88 58 110 58S150 46 168 8"/><path class="b" d="M44 102C62 40 78 22 92 38S122 100 138 84 164 30 172 8"/>`,
    divisionpoly: `<path class="t" d="M40 22H100M40 44H120M40 66H120M60 88H120"/><path class="b" d="M134 10V100M134 34H196"/><path class="m" d="M146 22H184M146 48H172M80 88H120"/>`,
    multiplicite: `<path class="t" d="M14 62H206"/><path class="b" d="M22 14C40 62 52 62 64 62S96 20 112 30 140 62 158 62 186 80 196 102"/><path class="m pt" d="M64 62h.1M158 62h.1"/>`,
    taylorpoly: `<path class="t" d="M14 92H206"/><path class="b" d="M20 100C50 10 80 10 110 50S170 96 200 12"/><path class="t" d="M30 62H190"/><path class="m" d="M70 4 152 98"/><path class="m pt" d="M110 50h.1"/>`,
    conjuguees: `<path class="t" d="M46 55H174M110 6V104"/><circle class="t" cx="110" cy="55" r="44"/><path class="b" d="M124 13V97M74 29V81"/><path class="m pt" d="M154 55h.1M124 13h.1M124 97h.1M74 29h.1M74 81h.1"/>`,
    elementsimples: `<path class="t" d="M14 55H206M76 6V104M150 6V104"/><path class="b" d="M16 64C50 66 66 78 71 104M81 6C86 60 138 50 145 104M155 6C160 40 176 50 206 52"/><path class="m pt" d="M76 55h.1M150 55h.1"/>`,
    euclidepoly: `<path class="t" d="M20 96H200"/><path class="b" d="M36 28H54V52H36ZM36 52H54V74H36ZM122 28H140V52H122ZM122 52H140V74H122ZM164 74H182V96H164Z"/><path class="m" d="M36 74H54V96H36ZM58 74H76V96H58ZM100 74H118V96H100ZM122 74H140V96H122Z"/>`,
    lagrangepoly: `<path class="t" d="M14 70H206M20 24C70 100 120 84 200 50M20 92C70 30 120 40 200 96"/><path class="b" d="M20 16C60 100 130 110 200 18"/><path class="m pt" d="M44 53h.1M110 84h.1M176 48h.1"/>`,
    asymptotefrac: `<path class="t" d="M14 84H206M92 6V104"/><path class="m" d="M20 100 204 14"/><path class="b" d="M14 104C50 86 78 90 86 104M98 6C104 60 130 46 206 10"/>`,
    sevfig: `<path class="t" d="M14 55H206M110 6V104"/><path class="b" d="M22 99 198 11"/><path class="m" d="M110 55 154 33M145 33 154 33 149 41M110 55 66 77M75 77 66 77 71 69"/><path class="m pt" d="M110 55h.1"/>`,
    vectfig: `<path class="t" d="M40 78 96 98 184 56 128 36ZM68 88 156 46M58 69 114 89M77 60 133 80M96 51 152 71"/><path class="b" d="M96 71 124 81M96 71 134 53"/><path class="m pt" d="M96 71h.1"/>`,
    basefig: `<path class="t" d="M14 92 118 40M44 102 170 39M84 107 206 46M22 60 62 108M60 41 112 103M98 22 160 96M140 6 200 78"/><path class="b" d="M64 92 104 72M96 71 104 72 99 79"/><path class="m" d="M64 92 47 72M47 81 47 72 55 74"/><path class="m pt" d="M127 60h.1"/>`,
    sommefig: `<path class="t" d="M14 92 206 60M52 104 96 6"/><path class="b" d="M58 85 150 69"/><path class="m" d="M58 85 86 23"/><path class="t" d="M86 23 178 7M150 69 178 7"/><path class="m pt" d="M178 7h.1"/>`,
    degresfig: `<path class="t" d="M30 26H190M30 55H190M30 84H190"/><path class="b pt" d="M70 26h.1M140 55h.1"/><path class="m pt" d="M96 84h.1"/>`,
    grassmannfig: `<path class="b" d="M26 70 92 96 194 60 128 34Z"/><path class="m" d="M88 6 134 24V102L88 84Z"/><path class="t" d="M88 55 134 73"/><path class="m pt" d="M111 64h.1"/>`,
    noyaufig: `<path class="t" d="M110 10V100M12 88 96 46M12 58 96 16"/><path class="b" d="M12 73 96 31"/><path class="t" d="M130 90 200 20"/><path class="m pt" d="M54 52h.1M165 55h.1"/><path class="m" d="M64 50C94 40 124 40 152 52"/>`,
    rangfig: `<path class="b" d="M20 12H78V32H20ZM142 12H200V32H142ZM20 44H78V64H20ZM142 44H200V64H142ZM84 22H134M84 54H134"/><path class="m" d="M20 76H78V96H20ZM84 86H160"/><path class="m pt" d="M171 86h.1"/>`,
    projfig: `<path class="t" d="M14 86 206 48M62 104 104 6"/><path class="b" d="M83 72 143 60"/><path class="m" d="M162 16 124 104"/><path class="b pt" d="M143 60h.1"/><path class="m pt" d="M162 16h.1M124 104h.1"/>`,
    hyperfig: `<path class="t" d="M14 40 102 4M14 64 160 4M60 104 206 44M118 104 206 68M110 6V104"/><path class="b" d="M14 94 206 15"/><path class="m" d="M110 55 124 88M116 84 124 88 127 80"/>`,
    matappfig: `<path class="t" d="M14 92H206M60 6V104M60 92 150 70 126 14 36 36"/><path class="b" d="M60 92 150 70M141 67 150 70 143 77"/><path class="m" d="M60 92 36 36M34 46 36 36 45 41"/><path class="m pt" d="M126 14h.1"/>`,
    rangmatfig: `<path class="t" d="M14 55H206M110 6V104"/><path class="b" d="M30 95 190 15"/><path class="b pt" d="M50 85h.1M80 70h.1M110 55h.1M140 40h.1M170 25h.1"/><path class="m" d="M88 11 132 99"/>`,
    passagefig: `<path class="t" d="M20 100 110 10M60 100 150 10M100 100 190 10M20 10 110 100M60 10 150 100M100 10 190 100"/><path class="b" d="M85 75 105 55M97 57 105 55 103 63"/><path class="m" d="M85 75 65 55M67 63 65 55 73 57"/><path class="m pt" d="M145 55h.1"/>`,
    semblablesfig: `<path class="t" d="M20 100 200 10M60 10 160 100"/><path class="b" d="M110 55 150 35M141 34 150 35 145 43"/><path class="m" d="M110 55 190 15M180 14 190 15 185 24"/>`,
    airedet: `<path class="b" d="M40 92 140 78 184 22 84 36Z"/><path class="t" d="M40 92 24 44 124 30 140 78M14 46 206 19"/><path class="m" d="M40 92 84 36M75 39 84 36 83 46"/>`,
    operationsdet: `<path class="t" d="M56 10V100M164 10V100"/><path class="b" d="M70 16H92V94H70Z"/><path class="m" d="M128 16H150V94H128Z"/><path class="t" d="M81 11C95 3 125 3 139 11"/><path class="m pt" d="M110 30h.1M110 55h.1M110 80h.1"/>`,
    cofacteursfig: `<path class="t" d="M58 8H162V102H58ZM84 8V102M110 8V102M136 8V102M58 31H162M58 55H162M58 78H162"/><path class="m" d="M97 8V102M58 66H162"/><path class="m pt" d="M97 66h.1"/>`,
    detendofig: `<path class="t" d="M20 96H70V46H20Z"/><path class="b" d="M100 96 170 82 204 18 134 32Z"/><path class="m" d="M100 96 170 82M161 79 170 82 163 89"/><path class="t" d="M76 66H100"/>`,
    croisementsfig: `<path class="b" d="M30 14 110 96M70 14 30 96M110 14 190 96M190 14 150 96"/><path class="m" d="M150 14 70 96"/><path class="m pt" d="M57 41h.1M97 82h.1M137 41h.1M166 71h.1"/>`,
    escalierfig: `<path class="t" d="M14 98H206"/><path class="m" d="M20 98V74H66V54H112V34H158V12H200V98"/><path class="b" d="M20 90C80 84 150 60 200 12"/><path class="t" d="M66 98V74M112 98V54M158 98V34"/>`,
    airefig: `<path class="t" d="M14 55H206"/><path class="b" d="M20 20C60 10 80 20 100 55"/><path class="m" d="M100 55C120 96 150 100 176 55"/><path class="b" d="M176 55C184 38 192 28 204 24"/><path class="t" d="M20 55V20M40 55V15M60 55V17M80 55V28M120 55V84M140 55V90M160 55V78"/>`,
    moyennefig: `<path class="t" d="M14 98H206M40 98V40M180 98V40"/><path class="b" d="M40 80C70 0 100 10 120 60S160 70 180 20"/><path class="m" d="M40 48H180"/><path class="m pt" d="M55 48h.1M115 48h.1M168 48h.1"/>`,
    riemannfig: `<path class="t" d="M14 98H206M30 98V18H64V98M64 24H98V98M98 36H132V98M132 52H166V98M166 68H200V98"/><path class="b" d="M30 18C90 20 130 50 200 80"/><path class="m pt" d="M30 18h.1M64 24h.1M98 36h.1M132 52h.1M166 68h.1"/>`,
    trapezefig: `<path class="t" d="M14 98H206M30 98V14M86 98V58M142 98V78M198 98V86"/><path class="b" d="M30 14C50 60 100 82 198 86"/><path class="m" d="M30 14 86 62 142 80 198 86"/><path class="m pt" d="M86 62h.1M142 80h.1"/>`,
    primitivefig: `<path class="t" d="M14 50H206M14 100H206M130 6V104"/><path class="b" d="M20 14C80 10 120 34 200 44"/><path class="b" d="M20 100C70 72 110 60 200 56"/><path class="m" d="M104 68 156 56"/><path class="m pt" d="M130 62h.1M130 30.6h.1"/>`,
    taylorfig: `<path class="t" d="M14 55H206M20 6V104"/><path class="b" d="M20 18C60 18 70 92 112 92S160 18 204 18"/><path class="m" d="M20 18C60 18 72 90 104 88 130 86 140 60 150 4"/>`,
    puissancefig: `<path class="t" d="M14 98H206M24 6V104"/><path class="b" d="M24 98C120 96 176 80 192 12M24 98C160 98 186 90 192 12"/><path class="m" d="M24 98 192 12"/><path class="m pt" d="M192 12h.1"/>`,
    complexefig: `<path class="t" d="M14 84H206M50 6V104"/><path class="b" d="M50 84C70 20 110 96 130 40S180 40 186 18"/><path class="m" d="M50 84 186 18"/><path class="m pt" d="M186 18h.1"/>`,
    cardinauxfig: `<rect class="b" x="24" y="18" width="110" height="74" rx="18"/><rect class="m" x="86" y="18" width="110" height="74" rx="18"/><path class="b pt" d="M44 40h.1M66 55h.1M44 70h.1M156 40h.1M176 60h.1"/><path class="m pt" d="M110 42h.1M110 68h.1"/>`,
    listesfig: `<path class="t" d="M20 55 80 22M20 55 80 55M20 55 80 88M80 22 140 12M80 22 140 22M80 22 140 32M80 88 140 78M80 88 140 88M80 88 140 98M80 55 140 45M80 55 140 65M140 55 200 48M140 55 200 62"/><path class="m" d="M20 55 80 55 140 55 200 55"/><path class="m pt" d="M80 55h.1M140 55h.1M200 55h.1"/>`,
    distinctsfig: `<path class="t" d="M20 55 90 20M20 55 90 90M90 20 160 10M90 20 160 30M90 90 160 80M90 90 160 100M90 55 108 55"/><path class="m" d="M20 55 90 55 160 42 200 42"/><path class="b" d="M90 55 160 68 200 68"/><path class="m pt" d="M90 55h.1M160 42h.1M200 42h.1"/>`,
    tiroirsfig: `<path class="b" d="M20 20V96H62V20M66 20V96H108V20M158 20V96H200V20"/><path class="m" d="M112 20V96H154V20"/><path class="b pt" d="M41 84h.1M41 66h.1M87 84h.1M179 84h.1M179 66h.1"/><path class="m pt" d="M133 84h.1M133 66h.1M133 48h.1"/>`,
    combinaisonsfig: `<rect class="m" x="20" y="38" width="66" height="34" rx="6"/><path class="t" d="M92 55 126 24M92 55 126 55M92 55 126 86"/><rect class="b" x="130" y="12" width="66" height="24" rx="5"/><rect class="b" x="130" y="43" width="66" height="24" rx="5"/><rect class="b" x="130" y="74" width="66" height="24" rx="5"/><path class="m pt" d="M36 55h.1M53 55h.1M70 55h.1"/><path class="b pt" d="M146 24h.1M163 24h.1M180 24h.1M146 55h.1M163 55h.1M180 55h.1M146 86h.1M163 86h.1M180 86h.1"/>`,
    vandermondefig: `<path class="t" d="M50 95H170M50 71H170M50 47H170M50 23H170M50 95V23M80 95V23M110 95V23M140 95V23M170 95V23"/><path class="b" d="M50 95H80V71H110V47H140V23H170"/><path class="m" d="M50 23 140 95"/><path class="m pt" d="M110 71h.1M50 23h.1M80 47h.1M140 95h.1"/>`,
    modelesfig: `<path class="t" d="M62 11H158V99H62ZM62 33H158M62 55H158M62 77H158M86 11V99M110 11V99M134 11V99"/><path class="m" d="M62 11 158 99"/><path class="b pt" d="M98 22h.1M122 22h.1M146 22h.1M122 44h.1M146 44h.1M146 66h.1"/>`,
    dominosfig: `<path class="b" d="M20 30H44V80H20ZM44 30H94V55H44ZM44 55H94V80H44ZM94 30H118V80H94ZM118 30H142V80H118Z"/><path class="m" d="M148 30H198V55H148ZM148 55H198V80H148Z"/>`,
    universfig: `<path class="t" d="M60 14H150V104H60ZM75 14V104M90 14V104M105 14V104M120 14V104M135 14V104M60 29H150M60 44H150M60 59H150M60 74H150M60 89H150"/><path class="m" d="M60 14 150 104"/><path class="m pt" d="M67.5 21.5h.1M82.5 36.5h.1M97.5 51.5h.1M112.5 66.5h.1M127.5 81.5h.1M142.5 96.5h.1"/>`,
    bayesfig: `<path class="t" d="M20 12H200V80H20ZM56 12V80"/><path class="b" d="M20 22H56V80H20Z"/><path class="m" d="M56 66H200V80H56Z"/><path class="b" d="M20 92H104V106H20Z"/><path class="m" d="M104 92H200V106H104Z"/>`,
    independancefig: `<path class="t" d="M30 12H190V104H30ZM94 12V104"/><path class="m" d="M30 60H94V104H30Z"/><path class="b" d="M94 60H190V104H94Z"/><path class="t" d="M20 60H200"/>`,
    loisfig: `<path class="t" d="M16 100H204"/><path class="b" d="M30 100V94M50 100V80M70 100V54M110 100V32M130 100V56M150 100V80M170 100V92M190 100V98"/><path class="m" d="M90 100V20"/>`,
    couplesfig: `<path class="t" d="M50 12H142V104H50ZM96 12V104M50 58H142M160 35h20M160 81h20"/><circle class="b" cx="73" cy="35" r="12"/><circle class="b" cx="119" cy="35" r="18"/><circle class="b" cx="73" cy="81" r="17"/><circle class="m" cx="119" cy="81" r="9"/>`,
    produitfig: `<path class="t" d="M40 12H180V104H40Z"/><path class="b" d="M75 12V104M135 12V104M40 40H180M40 80H180"/><path class="m" d="M75 40H135V80H75Z"/>`,
    esperancefig: `<path class="b" d="M20 74H200"/><path class="t" d="M88 100 98 76 108 100Z"/><path class="m pt" d="M36 64h.1M36 50h.1M36 36h.1M90 64h.1M90 50h.1M184 64h.1"/>`,
    variancefig: `<path class="t" d="M14 96H206M20 66H200"/><path class="b" d="M44 10C70 84 140 84 166 10"/><path class="m pt" d="M105 66h.1"/><path class="m" d="M70 96V106M105 96V110M140 96V106"/>`,
    covariancefig: `<path class="t" d="M20 60H200M110 8V110"/><path class="b" d="M110 60H170V24H110ZM110 60H60V92H110Z"/><path class="m" d="M110 60H84V40H110Z"/><path class="m pt" d="M170 24h.1M60 92h.1M84 40h.1"/>`,
    concentrationfig: `<path class="t" d="M14 100H206M86 10V100M134 10V100"/><path class="b" d="M20 99C70 98 80 70 110 62S150 98 200 99"/><path class="m" d="M20 100C96 100 98 14 110 14S124 100 200 100"/>`,
    pscalfig: `<path class="t" d="M20 96H200M44 8V106"/><path class="b" d="M44 96 176 60M166 57 176 60 168 68"/><path class="m" d="M44 96 100 18M90 25 100 18 100 30"/><path class="t" d="M100 18 116 77"/><path class="b pt" d="M116 77h.1"/>`,
    csfig: `<path class="t" d="M16 92H204M64 8V104"/><path class="b" d="M50 10C80 104 160 104 190 10"/><path class="m" d="M120 80V92"/><path class="m pt" d="M120 80h.1"/>`,
    orthofig: `<path class="t" d="M14 56H206"/><path class="b" d="M18 14C58 14 58 98 110 98S162 14 202 14"/><path class="m" d="M18 14C38 14 44 98 64 98S90 14 110 14 136 98 156 98 182 14 202 14"/>`,
    gsfig: `<path class="t" d="M30 90 196 90M70 104V8"/><path class="b" d="M70 90 160 26M148 28 160 26 155 37"/><path class="m" d="M70 90V26M65 36 70 26 75 36M70 90H118M108 85 118 90 108 95"/><path class="t" d="M70 26H160"/>`,
    bonfig: `<path class="b" d="M60 96 196 68M66 100 42 8"/><path class="m" d="M65 95 160 24M148 26 160 24 155 35"/><path class="t" d="M160 24 172 73M160 24 53 46"/><path class="b pt" d="M172 73h.1M53 46h.1"/>`,
    perpfig: `<path class="b" d="M16 78 78 50 204 66 142 98Z"/><path class="m" d="M110 74V10M104 21 110 10 116 21"/><path class="t" d="M110 62 122 63 122 75M110 98V106"/><path class="m pt" d="M110 74h.1"/>`,
    projorthofig: `<path class="b" d="M16 96 204 56"/><path class="m" d="M96 14 109 76"/><path class="t" d="M36 92 96 14M112 88"/><path class="t" d="M120 74 118 63 107 65"/><path class="b pt" d="M109 76h.1"/><path class="m pt" d="M96 14h.1"/>`,
    distfig: `<path class="t" d="M14 92H206M110 8V104"/><path class="b" d="M22 14 110 92 198 14"/><path class="m" d="M22 6C60 100 160 100 198 6"/>`,
    partiellesfig: `<path class="t" d="M14 100H206M14 18H206"/><path class="b" d="M30 100V59M56 59V38M82 38V28M108 28V23M134 23V20.5"/><path class="b pt" d="M30 59h.1M56 38h.1M82 28h.1M108 23h.1M134 20h.1"/><path class="m pt" d="M186 18h.1"/>`,
    geoseriefig: `<path class="t" d="M22 8V104"/><path class="m" d="M196 8V104"/><path class="b" d="M22 22H109M101 17 109 22 101 27M109 42H152M145 37 152 42 145 47M152 62H174M168 57 174 62 168 67M174 80H185M185 94H190"/>`,
    positifsfig: `<path class="t" d="M14 100H206M20 104V8"/><path class="m" d="M14 22H206"/><path class="b" d="M20 100V72H42V54H64V43H86V36H108V32H130V29H152V27H174V26H200"/>`,
    rectseriefig: `<path class="b" d="M44 100V20H76V100M76 60H108V100M108 73H140V100M140 80H172V100"/><path class="t" d="M14 100H206"/><path class="m" d="M40 14C52 52 84 72 206 88"/>`,
    absoluefig: `<path class="t" d="M14 86H206M40 8V104"/><path class="b" d="M40 86 128 70 160 40 150 22 130 20 118 30 118 42 126 48 134 46 136 40"/><path class="m pt" d="M136 40h.1"/><path class="b pt" d="M40 86h.1"/>`,
    expseriefig: `<path class="t" d="M14 66H206M96 6V106"/><path class="b" d="M128 66V22H76V52H106"/><path class="m" d="M100 47a7 7 0 1 0 14 0a7 7 0 1 0-14 0"/><path class="b pt" d="M128 66h.1M128 22h.1M76 22h.1M76 52h.1"/>`,
    gammaseriefig: `<path class="t" d="M14 100H206M20 104V8M20 20H60V100"/><path class="b" d="M60 20H100V100M100 60H140V100M140 73H180V100"/><path class="m" d="M56 14C66 42 82 56 100 60S150 78 204 83M20 20C28 40 44 54 60 60M20 60C32 66 46 70 60 73"/>`,
    alterneefig: `<path class="m" d="M14 50H206"/><path class="t" d="M26 10 54 82 82 30 110 66 138 40 166 59 194 45"/><path class="b pt" d="M26 10h.1M54 82h.1M82 30h.1M110 66h.1M138 40h.1"/><path class="m pt" d="M166 59h.1M194 45h.1"/>`,
    paquetsfig: `<path class="t" d="M60 10H156V106H60ZM84 10V106M108 10V106M132 10V106M60 34H156M60 58H156M60 82H156"/><path class="b pt" d="M72 22h.1M96 22h.1M72 46h.1M120 22h.1M96 46h.1M72 70h.1"/><path class="m" d="M144 14 64 94"/>`,
    cauchyfig: `<path class="t" d="M60 10H156V106H60ZM84 10V106M108 10V106M132 10V106M60 34H156M60 58H156M60 82H156"/><path class="b" d="M100 18 68 50M124 18 68 74"/><path class="m" d="M148 18 68 98"/><path class="b pt" d="M72 22h.1"/>`,
    surfacefig: `<path class="t" d="M20 40C60 100 160 100 200 40M20 40C60 16 160 16 200 40"/><path class="t" d="M44 62C80 46 140 46 176 62"/><path class="m" d="M48 66C80 86 140 86 172 66 140 48 80 48 48 66"/><path class="b" d="M20 40C60 100 160 100 200 40M20 40C60 62 160 62 200 40 160 16 60 16 20 40"/>`,
    approchefig: `<path class="t" d="M14 56H206M110 6V106"/><path class="t" d="M62 8 158 104M158 8 62 104"/><path class="b" d="M190 22 118 52M118 52 128 42M118 52 132 53"/><path class="m pt" d="M190 22h.1"/><path class="b pt" d="M110 56h.1"/>`,
    coupefig: `<path class="t" d="M24 84 84 104 200 72 140 54ZM24 84C24 40 84 60 84 104M140 54C140 14 200 30 200 72"/><path class="m" d="M78 72C100 20 140 14 172 52"/><path class="b" d="M88 34 152 14"/><path class="m pt" d="M120 24h.1"/>`,
    tangentfig: `<path class="b" d="M20 92C50 20 170 20 200 92"/><path class="t" d="M20 92C60 108 160 108 200 92"/><path class="m" d="M60 48 92 22 172 26 144 54Z"/><path class="m pt" d="M116 38h.1"/>`,
    gradientfig: `<path class="t" d="M110 56m-84 0a84 46 0 1 0 168 0a84 46 0 1 0-168 0M110 56m-54 0a54 30 0 1 0 108 0a54 30 0 1 0-108 0M110 56m-24 0a24 13 0 1 0 48 0a24 13 0 1 0-48 0"/><path class="b" d="M60 78 84 40M84 40 72 48M84 40 86 54"/><path class="m pt" d="M60 78h.1"/>`,
    cheminfig: `<path class="t" d="M110 50m-84 0a84 40 0 1 0 168 0a84 40 0 1 0-168 0M110 50m-46 0a46 21 0 1 0 92 0a46 21 0 1 0-92 0"/><path class="m" d="M20 98C70 96 70 40 120 44S180 20 204 12"/><path class="b" d="M83 62 94 34M94 34 84 42M94 34 97 46"/><path class="m pt" d="M83 62h.1"/>`,
    polairefig: `<path class="t" d="M40 96H206M40 96V8M80 96A40 40 0 0 0 40 56M120 96A80 80 0 0 0 40 16"/><path class="b" d="M40 96 150 32M150 32 137 34M150 32 143 43"/><path class="m" d="M109 56A80 80 0 0 0 80 27M80 27 84 38M80 27 91 27"/><path class="m pt" d="M109 56h.1"/>`,
    critiquefig: `<path class="t" d="M150 56m-44 0a44 34 0 1 0 88 0a44 34 0 1 0-88 0M150 56m-22 0a22 17 0 1 0 44 0a22 17 0 1 0-44 0M24 10C80 40 80 72 24 102M10 24C40 44 40 68 10 88"/><path class="b" d="M44 6C90 60 110 104 160 104S212 80 212 56 200 8 160 8 90 52 44 106"/><path class="m pt" d="M85 57h.1M150 56h.1"/>`,
    naturefig: `<path class="b" d="M20 24C60 84 160 84 200 24"/><path class="m" d="M64 104C80 58 140 58 156 104"/><path class="t" d="M20 24 64 104M200 24 156 104"/><path class="m pt" d="M110 69h.1"/>`,
    petito: `<path class="t" d="M20 96H204M28 8V102"/><path class="m" d="M28 96 188 12"/><path class="b" d="M28 96C90 94 140 80 188 44"/><path class="t" d="M188 12V96"/><path class="m pt" d="M188 12h.1"/>`,
    equivalentfig: `<path class="t" d="M14 55H206M110 6V104"/><path class="m" d="M38 104 182 6"/><path class="b" d="M20 66C44 104 74 82 110 55S176 6 200 44"/>`,
    dlfig: `<path class="t" d="M14 74H206M96 6V104"/><path class="b" d="M14 72C70 68 110 56 160 6"/><path class="m" d="M22 104 176 8"/><path class="t" d="M40 24C60 74 120 60 168 6"/><path class="m pt" d="M96 56h.1"/>`,
    usuelsfig: `<path class="t" d="M20 62H200"/><path class="b" d="M30 14H46V62H30ZM80 38H96V62H80ZM130 54H146V62H130Z"/><path class="m" d="M55 62H71V92H55ZM105 62H121V76H105ZM155 62H171V66H155Z"/>`,
    produitdl: `<path class="t" d="M66 11H154V99H66ZM66 33H154M66 55H154M66 77H154M88 11V99M110 11V99M132 11V99"/><path class="b" d="M66 11H132V33H110V55H88V77H66Z"/><path class="m" d="M110 11H132V33H110ZM88 33H110V55H88ZM66 55H88V77H66Z"/>`,
    tangentedl: `<path class="m" d="M20 92 200 28"/><path class="b" d="M24 20C60 74 90 74 112 59 146 40 170 20 184 4"/><path class="m pt" d="M106 61h.1"/>`,
    suitescomp: `<path class="t" d="M14 60H206"/><path class="m pt" d="M24 58h.1M40 38h.1M56 25h.1M72 18h.1M88 18h.1M104 24h.1M120 36h.1M136 51h.1"/><path class="b pt" d="M152 68h.1M168 84h.1M184 100h.1"/>`,
    implicite: `<path class="t" d="M14 96H206M66 6V104M126 6V104M186 6V104"/><path class="m" d="M14 96 206 14"/><path class="b" d="M18 96C40 92 58 70 63 8M70 104C74 96 114 96 122 8M130 104C134 92 174 88 182 8"/><path class="m pt" d="M118 52h.1M178 26h.1"/>`,
    logique: `<path class="t" d="M50 20H170M50 55H170M50 90H170M75 8V102M110 8V102M145 8V102"/><path class="b pt" d="M75 55h.1M110 90h.1M145 20h.1M75 90h.1"/><path class="m pt" d="M110 55h.1M145 55h.1"/>`,
    raisonnements: `<path class="t" d="M14 90H206"/><path class="b" d="M26 90C60 90 66 24 100 24H194M182 14 196 24 182 34"/><path class="m" d="M194 74H112M124 64 110 74 124 84"/>`,
    recurrences: `<path class="t" d="M14 92H206"/><path class="b" d="M30 92V34M56 92V34M82 92V34M108 92V34"/><path class="m" d="M134 92 152 38M162 92 188 46"/>`,
    ensembles: `<circle class="t" cx="88" cy="55" r="38"/><circle class="b" cx="88" cy="55" r="38"/><circle class="m" cx="132" cy="55" r="38"/>`,
    applications: `<path class="t" d="M20 96H206M30 104V8"/><path class="b" d="M44 20C70 120 110 120 190 14"/><path class="m" d="M84 96H140M30 52V80"/>`,
    bijections: `<path class="t" d="M60 10V100M160 10V100"/><path class="b pt" d="M60 25h.1M60 55h.1M60 85h.1"/><path class="m pt" d="M160 25h.1M160 55h.1M160 85h.1"/><path class="b" d="M70 27 150 53M70 53 150 27M70 85H150"/>`,
    relations: `<path class="t" d="M14 28H206M14 55H206M14 82H206"/><path class="b pt" d="M30 28h.1M84 28h.1M138 28h.1M192 28h.1M48 55h.1M102 55h.1M156 55h.1"/><path class="m pt" d="M66 82h.1M120 82h.1M174 82h.1"/>`,
    sommes: `<path class="t" d="M14 98H206"/><path class="b" d="M24 98V84H54V70H84V56H114V42H144V28H174V14"/><path class="m" d="M174 14H196M174 98H196M188 14V98"/>`,
    doubles: `<path class="t" d="M50 12V98M78 12V98M106 12V98M134 12V98M162 12V98M40 20H172M40 44H172M40 68H172M40 92H172"/><path class="b pt" d="M78 20h.1M106 20h.1M134 20h.1M162 20h.1M106 44h.1M134 44h.1M162 44h.1M134 68h.1M162 68h.1M162 92h.1"/><path class="m pt" d="M50 20h.1M78 44h.1M106 68h.1M134 92h.1"/>`,
    binome: `<path class="b pt" d="M110 14h.1M92 38h.1M128 38h.1M74 62h.1M146 62h.1M56 86h.1M92 86h.1M128 86h.1M164 86h.1"/><path class="m pt" d="M110 62h.1"/><path class="m" d="M96 44 105 56M124 44 115 56"/>`,
    inegalites: `<path class="t" d="M14 66H206"/><path class="b" d="M50 66H130M50 56V76M130 56V76"/><path class="m" d="M130 40H180M130 32V48M180 32V48"/>`,
    systemes: `<path class="t" d="M14 98H206M30 104V8"/><path class="b" d="M40 90 180 18"/><path class="m" d="M50 24 190 84"/>`,
    cercle: `<path class="t" d="M50 55H170M110 6V104"/><circle class="b" cx="110" cy="55" r="42"/><path class="m" d="M110 55 142 28V55"/>`,
    formules: `<path class="t" d="M50 92H190"/><circle class="t" cx="70" cy="92" r="78"/><path class="b" d="M70 92 144 68"/><path class="m" d="M70 92 118 30"/>`,
    tangente: `<path class="t" d="M14 55H206M70 6V104M150 6V104"/><path class="b" d="M76 104C80 60 104 58 110 55S140 50 144 6"/><path class="m" d="M94 71 126 39"/>`,
    plan: `<path class="t" d="M20 55H200M110 6V104"/><path class="b" d="M110 55 160 25"/><path class="m" d="M110 55 160 85M160 25V85"/>`,
    module: `<path class="t" d="M30 92H200"/><path class="b" d="M40 92 120 72 170 22"/><path class="m" d="M40 92 170 22"/>`,
    moivre: `<circle class="t" cx="110" cy="55" r="44"/><path class="b" d="M110 55H154M110 55 146 30M110 55 122 13M110 55 91 15"/><path class="m pt" d="M154 55h.1M146 30h.1M122 13h.1M91 15h.1"/>`,
    produit: `<path class="t" d="M30 92H200M50 104V8"/><path class="b" d="M50 92 120 82M50 92 92 56"/><path class="m" d="M50 92 106 16"/>`,
    carre: `<path class="t" d="M20 55H200M110 6V104"/><path class="b" d="M110 55 72 22"/><path class="m" d="M84 94 136 16"/>`,
    polygone: `<circle class="t" cx="110" cy="55" r="46"/><path class="b" d="M156 55 124 11 73 28 73 82 124 99Z"/><path class="m pt" d="M156 55h.1"/>`,
    expo: `<path class="t" d="M20 98H90M55 104V10M150 55m-44 0a44 44 0 1 0 88 0a44 44 0 1 0-88 0"/><path class="b" d="M70 14V98"/><path class="m" d="M150 55m-24 0a24 24 0 1 0 48 0a24 24 0 1 0-48 0"/>`,
    rapport: `<path class="b" d="M50 90 170 70"/><path class="m" d="M50 90 104 18"/><path class="t" d="M170 70 104 18M82 85A33 33 0 0 0 70 64"/>`,
    etude: `<path class="t" d="M14 55H206M110 6V104"/><path class="b" d="M14 63C50 66 78 96 92 82S124 28 142 22 184 40 206 46"/><path class="m" d="M112 21H172"/>`,
    puissance: `<path class="t" d="M30 98H206M40 104V8"/><path class="b" d="M40 98C90 96 130 76 156 8M40 98C44 50 110 30 200 22"/><path class="m" d="M40 98 166 8"/>`,
    arctan: `<path class="t" d="M14 55H206M110 6V104"/><path class="m" stroke-dasharray="5 6" d="M14 18H206M14 92H206"/><path class="b" d="M14 86C70 82 92 76 110 55S150 28 206 24"/>`,
    hyperbolique: `<path class="t" d="M14 98H206M110 104V6"/><path class="b" d="M36 10C60 66 90 74 110 74S160 66 184 10"/><path class="m pt" d="M110 74h.1M36 10h.1M184 10h.1"/>`,
    primitive: `<path class="t" d="M20 98H206M30 104V8"/><path class="b" d="M30 80C70 20 110 100 200 40"/><path class="m" d="M30 58C70-2 110 78 200 18"/>`,
    changement: `<path class="t" d="M14 98H206"/><path class="b" d="M24 98V80H50V98M50 80V66H76V98M76 66V52H102V98"/><path class="m" d="M122 98V72H130V98M130 72V52H150V98M150 52V34H186V98"/>`,
    champ: `<path class="t" d="M30 98H206M40 104V8"/><path class="t" d="M54 24 70 40M54 56H74M54 84 70 74M96 34 114 46M96 56H116M96 80 114 70M140 42 158 48M140 56H160M140 72 158 66"/><path class="b" d="M40 10C64 44 110 54 206 55"/><path class="m" d="M40 100C64 68 110 58 206 56"/>`,
    oscillateur: `<path class="t" d="M14 55H206"/><path class="b" d="M14 12${p(60, n => `L${14 + n * 3.2} ${(55 - 43 * .965 ** n * Math.cos(n * .34)).toFixed(1)}`)}"/><path class="m" stroke-dasharray="5 6" d="M14 12${p(30, n => `L${14 + n * 6.4} ${(55 - 43 * .965 ** (2 * n)).toFixed(1)}`)}"/>`,
    eta: `<path class="t" d="M14 98H206M110 98V8"/><path class="m" stroke-dasharray="5 6" d="M14 36H206M14 74H206"/><path class="b" d="M14 92C60 88 92 74 110 55S150 20 206 10"/><path class="m pt" d="M110 55h.1"/>`,
    coince: `<path class="t" d="M14 55H206"/><path class="b" d="M14 9L20 12.7L26 16.3L32 19.9L38 23.4L44 26.7L50 30.0L56 33.2L62 36.3L68 39.3L74 42.1L80 44.9L86 47.4L92 49.8L98 51.9L104 53.7L110 55.0L116 53.7L122 51.9L128 49.8L134 47.4L140 44.9L146 42.1L152 39.3L158 36.3L164 33.2L170 30.0L176 26.7L182 23.4L188 19.9L194 16.3L200 12.7L206 9.0M14 101L20 97.3L26 93.7L32 90.1L38 86.6L44 83.3L50 80.0L56 76.8L62 73.7L68 70.7L74 67.9L80 65.1L86 62.6L92 60.2L98 58.1L104 56.3L110 55.0L116 56.3L122 58.1L128 60.2L134 62.6L140 65.1L146 67.9L152 70.7L158 73.7L164 76.8L170 80.0L176 83.3L182 86.6L188 90.1L194 93.7L200 97.3L206 101.0"/><path class="m" d="M14 86.2L16 83.7L18 81.0L20 78.4L22 75.7L24 73.0L26 70.2L28 67.4L30 64.6L32 61.7L34 58.9L36 56.1L38 53.3L40 50.6L42 48.0L44 45.5L46 43.1L48 41.0L50 39.1L52 37.5L54 36.2L56 35.4L58 35.1L60 35.4L62 36.4L64 38.0L66 40.5L68 43.7L70 47.5L72 51.8L74 56.4L76 60.5L78 63.7L80 65.0L82 63.7L84 59.6L86 53.8L88 49.2L90 49.8L92 56.1L94 59.4L96 52.5L98 56.0L100 52.9L102 54.2L104 55.7L106 55.4L108 55.2L110 55.0L112 54.8L114 54.6L116 54.3L118 55.8L120 57.1L122 54.0L124 57.5L126 50.6L128 53.9L130 60.2L132 60.8L134 56.2L136 50.4L138 46.3L140 45.0L142 46.3L144 49.5L146 53.6L148 58.2L150 62.5L152 66.3L154 69.5L156 72.0L158 73.6L160 74.6L162 74.9L164 74.6L166 73.8L168 72.5L170 70.9L172 69.0L174 66.9L176 64.5L178 62.0L180 59.4L182 56.7L184 53.9L186 51.1L188 48.3L190 45.4L192 42.6L194 39.8L196 37.0L198 34.3L200 31.6L202 29.0L204 26.3L206 23.8"/>`,
    trou: `<path class="t" d="M14 98H206"/><path class="b" d="M14 84C50 80 80 66 102 52M118 42C140 28 170 20 206 16"/><circle class="m" cx="110" cy="47" r="8"/>`,
    tvi: `<path class="t" d="M14 98H206"/><path class="b" d="M20 86C60 92 80 20 116 34S160 60 200 12"/><path class="m" stroke-dasharray="5 6" d="M14 48H206"/><path class="m pt" d="M81 48h.1"/>`,
    loupe: `<path class="b" d="M14 96C50 92 60 70 84 54"/><circle class="t" cx="130" cy="50" r="40"/><path class="b" d="M96 71 164 29"/><path class="m" d="M160 78 186 102"/>`,
    corde: `<path class="b" d="M20 90C60 90 70 24 110 24S160 70 204 40"/><path class="m" d="M36 86 176 53"/><path class="m" stroke-dasharray="5 6" d="M50 38 166 11"/>`,
    cone: `<path class="t" d="M14 10 206 100M14 100 206 10"/><path class="b" d="M14 66C40 40 70 50 110 55S170 80 206 40"/><path class="m pt" d="M110 55h.1"/>`,
    raccord: `<path class="t" d="M14 82H206M110 104V6"/><path class="b" d="M14 82H110"/><path class="m" d="M110 82C140 82 170 60 190 10"/>`,
    convexe: `<path class="t" d="M14 98H206"/><path class="b" d="M30 14C54 96 130 112 190 14"/><path class="m" d="M43 48 168 44"/>`,
    borne: `<path class="t" d="M14 58H206"/><path class="b" d="M40 58H150M40 46V70"/><path class="m" d="M150 30V86"/>`,
    limite: `<path class="t" d="M14 55H206"/><path class="b pt" d="${p(14, n => `M${14 + n * 13.4} ${(55 - 42 * (n % 2 ? -1 : 1) / n).toFixed(1)}h.1`)}"/><path class="m" stroke-dasharray="5 6" d="M14 43H206M14 67H206"/>`,
    adjacentes: `<path class="t" d="M14 55H206"/><path class="b pt" d="${p(12, n => `M${14 + n * 15} ${(55 + 44 / n).toFixed(1)}h.1`)}"/><path class="m pt" d="${p(12, n => `M${14 + n * 15} ${(55 - 40 / n).toFixed(1)}h.1`)}"/>`,
    extraites: `<path class="t" d="M14 28H206M14 82H206"/><path class="b pt" d="${p(6, n => `M${n * 30} 28h.1`)}"/><path class="m pt" d="${p(6, n => `M${n * 30 + 15} 82h.1`)}"/>`,
    lineaire: `<path class="t" d="M14 58H206"/><path class="b" d="M14 14${p(48, n => `L${14 + n * 4} ${(58 - 44 * .955 ** n * Math.cos(n * .42)).toFixed(1)}`)}"/>`,
    recurrentes: `<path class="t" d="M20 104 170 6M20 104H206"/><path class="b" d="M20 92C60 52 110 36 204 28"/><path class="m" d="M36 104V77H61V54H97V42H115V37"/>`
  };
})();
const carteFiche = f => `<li><a class="vignette st-${statut(f.id)}" href="#/fiche/${f.id}"><span class="vig-tete"><b>${f.num}</b><span>${NOM_STATUT[statut(f.id)]}</span></span><svg viewBox="0 0 220 110" aria-hidden="true">${VIGNETTES[f.vignette]}</svg><span class="vig-nom">${rendre(f.titre)}</span></a></li>`;
const listeFiches = c => `<h2 class="titre-chap">${titreChap(c)}</h2><ul class="fiches">${fichesDe(c).map(carteFiche).join("")}</ul>`;
/* La dernière fiche commencée et pas encore acquise, sinon la première à lire après la plus avancée du même chapitre. */
const ficheEnCours = () => { const l = FICHES(); return l.find(x => statut(x.id) === "encours") || l.find(x => statut(x.id) === "alire" && x.chap.fiches.some(f => S.f[f.id])) || l.find(x => x.chap.num && statut(x.id) === "alire"); };
function etapeSuivante() {
  const d = dues(); if (d.length) return { lien: "#/revision", txt: `Réviser : ${pluriel(d.length, "fiche")}` };
  const f = ficheEnCours();
  if (!f) return { lien: "#/colle", txt: "Passer une colle blanche" };
  const deja = Object.keys(S.f).length; return { lien: `#/fiche/${f.id}`, txt: `${statut(f.id) === "encours" ? "Reprendre" : deja ? "Continuer" : "Commencer"} : ${f.court.toLowerCase()}` };
}

/* ---------- Pages ---------- */
const V = {};
const TEXTES = {
  1: { h1: "Après le tremplin, l'envol", p: "Les maths de première année de prépa : une fiche par notion, des exercices qui répondent à tes erreurs, et une carte pour voir ce qui mène à quoi.",
    rappel: () => `<h2>Un point de terminale qui résiste ? Retour au tremplin</h2><div><p>Chaque fiche indique ce qu'il faut savoir avant de commencer, avec un lien vers la capacité correspondante de Tremplin : une fiche méthode, un exercice guidé, puis tu reviens ici. La passerelle de l'été reprend l'essentiel de la terminale en neuf fiches.</p><div class="actions"><a class="btn contour" href="#/ete">La passerelle de l'été</a><a class="btn contour" href="${TREMPLIN}recurrence">Revoir la récurrence</a><a class="btn contour" href="${TREMPLIN}limites-suites">Revoir les limites de suites</a></div></div>` },
  2: { h1: "Prends de l'altitude", p: "Les maths de deuxième année, jusqu'aux concours. Chaque ligne prolonge celle de première année, un peu plus haut.",
    rappel: () => `<h2>Un point de première année qui résiste ? Redescends d'un étage</h2><div><p>Chaque fiche indique ce qu'il faut savoir avant de commencer, avec un lien vers la fiche de première année. Le carnet est commun aux deux années : les fiches déjà acquises continuent de revenir en révision.</p><div class="actions"><a class="btn contour" href="#/annee/1">La carte de première année</a><a class="btn contour" href="#/fiches/determinants">Matrices et déterminants</a><a class="btn contour" href="#/fiches/espaces">Espaces vectoriels</a></div></div>` }
};
V.accueil = z => {
  const n = an(), t = TEXTES[n], e = etapeSuivante(), f = ficheEnCours(), c = f ? f.chap : ouverts().find(x => x.num), neuf = n === 1 && !Object.keys(S.f).length;
  z.innerHTML = `<section class="releve"><div class="releve-texte"><h1>${t.h1}</h1>
    <p>${t.p}</p>
    <div class="actions">${neuf ? `<a class="btn" href="#/fiches/raisonnement">Je suis en prépa</a><a class="btn secondaire" href="#/ete">J'y entre en septembre</a>` : `<a class="btn" href="${e.lien}">${e.txt}</a>`}</div></div>${n === 1 ? passage(2) : ""}${carte()}</section>
  <section class="bande"><div class="tete-bande"><h2>Une fiche, une notion, une page</h2><p>Chaque fiche donne les définitions, les théorèmes, les démonstrations à connaître, une méthode et les pièges. Elle s'imprime sur une feuille A4, recto verso.</p></div>${listeFiches(c)}<div class="actions"><a class="btn secondaire" href="#/fiches">Tous les chapitres</a></div></section>
  <section class="bande nuit"><h2>Quatre façons de s'entraîner</h2>${voies()}</section>
  <section class="bande rose"><div class="duo">${t.rappel()}</div></section>`;
};
const voies = (h = "h3") => `<div class="voies">
  <div class="voie"><${h}>Calcul du jour</${h}><p>Six calculs sans calculatrice, corrigés aussitôt. Les mêmes pour tout le monde ce jour-là.</p><p class="ex-voie">${formule(T`\sum_{k=1}^{n}k(k+1)=\ ?`)}</p><a class="btn or" href="#/calcul">Calculer</a></div>
  <div class="voie"><${h}>Exercices</${h}><p>Trois niveaux : appliquer, chercher, rédiger. Un message pour chaque erreur classique.</p><p class="ex-voie">${formule(an() === 2 ? T`\chi_A(X)=\det(XI_n-A)` : T`u_{n+1}=\sqrt{2+u_n}`)}</p><a class="btn or" href="#/entrainement">Choisir une fiche</a></div>
  <div class="voie"><${h}>Colle blanche</${h}><p>Une question de cours tirée au sort, puis un exercice, chronomètre en main.</p><p class="ex-voie">${an() === 2 ? "Des vecteurs propres associés à des valeurs propres distinctes forment une famille libre." : "Énoncer et démontrer le théorème des suites adjacentes."}</p><a class="btn or" href="#/colle">Passer une colle</a></div>
  <div class="voie"><${h}>Problème</${h}><p>Un problème original, dans l'esprit des écrits, avec un barème pour s'évaluer.</p><p class="ex-voie">${rendre(an() === 2 ? ouverts()[0].problemes[0].titre : "Deux ensembles infinis ont-ils toujours la même taille ?")}</p><a class="btn or" href="#/probleme">Choisir un problème</a></div></div>`;
const pbDe = c => c.problemes.map(p => `<a class="btn secondaire" href="#/probleme/${p.id}">Le problème du chapitre</a>`).join("");
V.fiches = (z, id) => {
  if (id === "ete") return V.ete(z);
  const c = ouverts().find(x => x.id === id), v = CHAPITRES.filter(x => x.an === an() && visible(x) && !x.fiches), deux = an() === 2;
  if (c) { z.innerHTML = `<div class="page large"><p class="fil"><a href="#/fiches">Tous les chapitres</a></p><h1>${c.nom}</h1><p class="chapo">${c.dit}</p>${listeFiches(c)}<div class="actions">${pbDe(c)}<a class="btn secondaire" href="#/colle/${c.id}">Passer une colle blanche</a></div></div>`; return; }
  z.innerHTML = `<div class="page large"><h1>Fiches de cours</h1><p class="chapo">${deux ? "La deuxième année s'écrit chapitre après chapitre." : "Tous les chapitres de première année sont là."} Dans un chapitre, lis les fiches dans l'ordre : chacune s'appuie sur les précédentes.</p>${ouverts().map(listeFiches).join("")}${v.length ? `<h2 class="titre-chap">En préparation</h2><p class="doux" style="max-width:60em;margin-top:.8rem">${v.map(x => x.nom).join(" · ")}</p>` : ""}<div class="actions">${passage(deux ? 1 : 2)}</div></div>`;
};

/* ---------- Passerelle de l'été ---------- */
const chapEte = () => CHAPITRES[0];
const SEMAINES = [["Calculer juste", "Sans calculatrice, sur papier. Refais chaque calcul manqué le lendemain.", ["ete-calcul", "ete-algebre", "ete-equations"]], ["Étudier des fonctions", "Les formules doivent venir sans réfléchir. Contrôle chaque résultat avec une valeur simple.", ["ete-exp-ln", "ete-derivation"]], ["Intégrer, tourner sur le cercle", "Un dessin avant chaque calcul : une aire, un cercle.", ["ete-integration", "ete-trigo"]], ["Lire et rédiger", "La semaine la plus utile. Rédige au moins deux exercices en entier, puis essaie le problème.", ["ete-logique", "ete-redaction"]]];
V.ete = z => {
  const c = chapEte(), t = S.ete, faibles = t ? c.fiches.filter(f => t.r[f.id] !== "franc" && niveauF(f.id) < 3) : [];
  const etat = f => niveauF(f.id) >= 3 ? NOM_STATUT[statut(f.id)] : t ? (t.r[f.id] === "franc" ? "Réussie au test" : "À travailler d'abord") : NOM_STATUT[statut(f.id)];
  z.innerHTML = `<div class="page large"><p class="fil"><a href="#/fiches">Tous les chapitres</a></p><h1>${c.nom}</h1><p class="chapo">${c.dit}</p>
    ${t ? `<p class="message-n">Test du ${dateFr(t.j)} : ${pluriel(Object.values(t.r).filter(q => q === "franc").length, "réponse juste", "réponses justes")} sur ${c.fiches.length}. ${faibles.length ? `Commence par ${faibles.length > 1 ? "ces fiches" : "cette fiche"} : ${faibles.map(f => `<a href="#/fiche/${f.id}">${f.court.toLowerCase()}</a>`).join(", ")}.` : "Tu peux passer au problème, ou au chapitre 1."}</p>` : ""}
    <div class="actions"><a class="btn" href="#/point">${t ? "Refaire le test" : "Faire le point en 9 questions"}</a><a class="btn secondaire" href="#/probleme/${c.problemes[0].id}">Le problème : ${c.problemes[0].titre.toLowerCase()}</a></div>
    <h2 class="titre-chap">Quatre semaines, une demi-heure par jour</h2><p class="doux" style="max-width:46em;margin-top:.8rem">Ce calendrier est une proposition. Garde de vraies vacances : un mois de travail léger, juste avant la rentrée, vaut mieux que tout l'été.</p>
    <ol class="semaines">${SEMAINES.map(([n, d, l], i) => `<li><h3>Semaine ${i + 1}. ${n}</h3><p>${d}</p><ul>${l.map(id => { const f = fiche(id); return `<li><a href="#/fiche/${id}">${f.num} ${f.court}</a><span>${etat(f)}</span></li>`; }).join("")}</ul></li>`).join("")}</ol>
    <h2 class="titre-chap">Les neuf fiches</h2><ul class="fiches">${fichesDe(c).map(carteFiche).join("")}</ul><div class="actions"><a class="btn secondaire" href="#/colle/${c.id}">Passer une colle blanche</a><a class="btn secondaire" href="#/fiches/raisonnement">Ensuite : le chapitre 1</a></div></div>`;
};
/* Le test : une question de niveau 1 par fiche, un seul essai. */
V.point = z => {
  const F = chapEte().fiches, r = Alea(graine()), res = {}; let k = 0;
  const pose = () => {
    if (k >= F.length) { S.ete = { j: aujourdhui(), r: res }; sauver(); location.hash = "#/ete"; return; }
    const f = F[k], ex = r.choix(EXOS[f.id].exos.filter(e => e.niv === 1));
    z.innerHTML = `<div class="page"><h1>Faire le point</h1><p class="chapo">Une question par fiche, un seul essai, sans calculatrice. Question ${k + 1} sur ${F.length} : ${f.court.toLowerCase()}.</p><div class="serie" role="img" aria-label="${k} questions faites">${F.map(g => `<i class="${res[g.id] ? "r-" + res[g.id] : ""}"></i>`).join("")}</div><div id="pt"></div>${aideClavier}</div>`;
    Question($("#pt", z), ex.gen(r), { mode: "flash", fin: ({ qualite }) => { res[f.id] = qualite; k++; $("#pt", z).insertAdjacentHTML("beforeend", `<div class="actions"><button type="button" class="btn" id="suivant">${k < F.length ? "Question suivante" : "Voir le bilan"}</button></div>`); $("#suivant", z).onclick = pose; $("#suivant", z).focus({ preventScroll: true }); } });
  };
  pose();
};

/* ---------- Une fiche ---------- */
const etiqMpsi = b => b.mpsi || b.fil ? `<span class="etiq-mpsi">${b.mpsi ? "MPSI, MP2I" : b.fil.map(k => FIL2[k]).join(", ")}</span>` : "";
const demoPapier = b => `<ol class="demo-papier">${b.demo.map(d => `<li>${rendre(d[2] || d[1])}</li>`).join("")}</ol>`;
function blocHtml(b, i) {
  const t = x => rendre(x), role = (nom, tag = "h2") => `<${tag} class="role">${t(nom)}${tag === "h2" ? etiqMpsi(b) : ""}</${tag}>`;
  if (b.type === "def") return `<section class="bloc b-def${b.ecran ? " ecran" : ""}" id="b${i}"><div class="cols"><div class="c1">${role(b.titre)}<p class="enonce-f">${t(b.texte)}</p>${[].concat(b.formule || []).map(x => `<p class="formule-f">${formule(x)}</p>`).join("")}${b.liste ? `<ul class="liste-thm">${b.liste.map(x => `<li>${t(x)}</li>`).join("")}</ul>` : ""}${b.suite ? `<p${b.suiteEcran ? ' class="ecran"' : ""}>${t(b.suite)}</p>` : ""}</div>${b.figure ? `<div class="c-fig" data-fig="${b.figure}"></div>` : ""}</div></section>`;
  if (b.type === "thm") return `<section class="bloc b-thm sur-nuit" id="b${i}"><div class="cols"><div class="c1">${role(b.titre + (b.admis ? " (résultat admis)" : ""))}<p class="enonce-f">${t(b.enonce)}</p>${b.liste ? `<ul class="liste-thm">${b.liste.map(x => `<li>${t(x)}</li>`).join("")}</ul>` : ""}${b.note ? `<p class="note">${t(b.note)}</p>` : ""}</div>${b.demo ? `<div class="c2">${role(b.titreDemo || "Démonstration", "h3")}<div class="demo-ecran" data-demo="${i}"></div>${demoPapier(b)}</div>` : ""}</div></section>`;
  if (b.type === "prop") return `<section class="bloc b-prop" id="b${i}">${role(b.titre)}<ul>${b.items.map(x => `<li>${t(x)}</li>`).join("")}</ul>${b.note ? `<p class="note">${t(b.note)}</p>` : ""}</section>`;
  if (b.type === "methode") return `<section class="bloc b-methode" id="b${i}"><div class="cols"><div class="c1"><p class="role">Méthode</p><h2>${t(b.titre)}</h2><p style="margin-top:1rem">${t(b.texte)}</p></div><div class="c2"><p class="exemple">${t(b.exemple)}</p><dl>${b.etapes.map(([n, x]) => `<dt>${t(n)}</dt><dd>${t(x)}</dd>`).join("")}</dl></div></div></section>`;
  return `<section class="bloc b-pieges" id="b${i}">${role("Trois pièges")}<div class="pieges">${b.items.map(([n, x]) => `<div><h3>${t(n)}</h3><p>${t(x)}</p></div>`).join("")}</div></section>`;
}
/* Démonstration : la question d'abord, puis l'étape quand l'élève la demande. */
function derouler(z, demo, neuf = 0) {
  z.innerHTML = `<ol class="demo"></ol><button type="button" class="btn or">Voir la réponse</button>`;
  const ol = $("ol", z), b = $("button", z); let k = 0;
  const poser = () => { ol.insertAdjacentHTML("beforeend", `<li><div class="q">${rendre(demo[k][0])}</div></li>`); };
  poser();
  b.onclick = () => {
    if (k >= demo.length) return derouler(z, demo);
    ol.lastElementChild.insertAdjacentHTML("beforeend", `<div class="r" tabindex="-1">${rendre(demo[k][1])}</div>`); k++;
    if (k < demo.length) poser(); else b.textContent = "Cacher et refaire de tête";
  };
}
V.fiche = (z, id) => {
  const f = fiche(id); if (!f) return V.fiches(z);
  const c = f.chap, V0 = fichesDe(c), voisines = V0.includes(f) ? V0 : c.fiches, i = voisines.indexOf(f), bl = f.blocs.filter(visible), nomBloc = b => b.type === "pieges" ? "Pièges" : b.type === "methode" ? "Méthode" : b.titre;
  const s = suivi(id); if (!s.lue) { s.lue = aujourdhui(); sauver(); }
  z.innerHTML = `<article class="fiche-c"><header class="f-tete"><p class="papier">Envol, fiche ${f.num}${!c.num ? ", passerelle de l'été" : c.an === 2 ? `, ${FIL2[fil2()].replace(", ", " et ")}` : mpsi() ? ", MPSI et MP2I" : ", PCSI et PTSI"}. stexsnt.github.io/envol</p><p class="fil"><a href="#/fiches/${c.id}">${c.num ? `Chapitre ${c.num} : ${c.nom.toLowerCase()}` : c.nom}</a><span style="align-self:center">Fiche ${f.num}, environ ${f.duree} min</span></p>
    <h1>${rendre(f.titre)}</h1>${f.mpsi || f.fil ? `<p class="etiq-l">${etiqMpsi(f)}</p>` : ""}<p class="accroche">${rendre(f.accroche)}</p>
    <p class="avant">À savoir avant${c.an === 2 && f.avant.some(([, i]) => (fiche(i) || { chap: c }).chap.an === 2) ? "" : ", "}${c.an === 2 ? f.avant.some(([, i]) => (fiche(i) || { chap: c }).chap.an === 2) ? "" : "en première année" : "sur Tremplin"} : ${f.avant.map(([n, x]) => `<a href="${c.an === 2 ? "#/fiche/" : TREMPLIN}${x}">${rendre(n)}</a>`).join(", ")}.</p>
    <div class="actions"><a class="btn" href="#/exercices/${id}">Exercices</a><button type="button" class="btn secondaire" id="imprimer">Version A4</button></div></header>
    <nav class="sommaire" aria-label="Dans cette fiche">${bl.map((b, k) => `<button type="button" data-b="${k}">${rendre(nomBloc(b))}</button>`).join("")}</nav>
    <div class="f-corps">${bl.map(blocHtml).join("")}
    <section class="bloc atoi"><div class="cols"><div class="c2"><h2>À toi</h2><p>${rendre(f.atoi)}</p></div><div class="actions c1"><a class="btn blanc" href="#/exercices/${id}">Commencer les exercices</a><a class="btn contour" href="#/colle/${c.id}">Passer une colle</a></div></div></section></div>
    <nav class="suivantes" aria-label="Fiches voisines">${i ? `<a href="#/fiche/${voisines[i - 1].id}">Fiche ${voisines[i - 1].num} : ${voisines[i - 1].court}</a>` : "<span></span>"}${i < voisines.length - 1 ? `<a href="#/fiche/${voisines[i + 1].id}">Fiche ${voisines[i + 1].num} : ${voisines[i + 1].court}</a>` : `<a href="#/probleme/${c.problemes[0].id}">Le problème du chapitre</a>`}</nav></article>`;
  $$("[data-fig]", z).forEach(h => poserFigure(h, h.dataset.fig));
  $$("[data-demo]", z).forEach(h => derouler(h, bl[h.dataset.demo].demo));
  $$("[data-b]", z).forEach(b => { b.onclick = () => $("#b" + b.dataset.b, z).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
  $("#imprimer", z).onclick = () => window.print();
};

/* ---------- Exercices ---------- */
V.entrainement = z => { z.innerHTML = `<section class="bande nuit"><h1>S'entraîner</h1>${voies("h2")}</section><div class="page"><h2>Exercices par fiche</h2>${ouverts().map(c => `<h3 class="titre-chap">${titreChap(c)}</h3><ul class="liste-exos" style="margin-top:.8rem">${fichesDe(c).map(f => `<li><a href="#/exercices/${f.id}"><b>${f.num} ${rendre(f.titre)}</b><span>${NOM_STATUT[statut(f.id)]}</span>${jauge(f.id)}</a></li>`).join("")}</ul>`).join("")}</div>`; };
const NIVEAUX = [["appliquer", "Appliquer"], ["chercher", "Chercher"], ["rediger", "Rédiger"]];
V.exercices = (z, id, onglet, ex) => {
  const f = fiche(id); if (!f) return V.entrainement(z);
  const o = NIVEAUX.some(n => n[0] === onglet) ? onglet : "appliquer", E = EXOS[id];
  z.innerHTML = `<div class="page"><p class="fil"><a href="#/fiche/${id}">Relire la fiche ${f.num}</a><a href="#/entrainement">Toutes les fiches</a></p><h1>${rendre(f.titre)}</h1>
    <nav class="onglets" aria-label="Niveau">${NIVEAUX.map(([n, t]) => `<a href="#/exercices/${id}/${n}" ${n === o ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav><div id="zone-exo"></div></div>`;
  const h = $("#zone-exo", z);
  if (o === "rediger") { const l = E.rediger.filter(visible), x = l.find(e => e.id === ex); return x ? redaction(h, id, x) : listeRedaction(h, id, l); }
  serieExos(h, id, E.exos.filter(visible).filter(e => e.niv === (o === "appliquer" ? 1 : 2)));
};
const aideClavier = `<details style="margin-top:1.4rem"><summary>Comment écrire une réponse ?</summary><p style="margin-top:.6rem">Fraction : tape <b>/</b>, puis la flèche de droite pour en sortir. Puissance : <b>^</b>. Racine : tape <b>sqrt</b>. Infini : <b>oo</b>. Virgule : <b>,</b> ou <b>.</b>. Valider : <b>Entrée</b>. Sur téléphone, un clavier mathématique s'ouvre quand tu touches la case.</p></details>`;
function messageApres(id, q, r) {
  if (r.apres === 3 && r.avant < 3) return `Fiche <strong>acquise</strong>. Elle reviendra en révision le ${dateFr(S.f[id].next)}.`;
  if (r.apres === 5 && r.avant === 4) return "Fiche <strong>consolidée</strong>.";
  if (q === "echec") return `Compare la correction à ta démarche, puis reprends la <a href="#/fiche/${id}">fiche</a> si une étape t'échappe.`;
  if (r.apres < 3) return `Encore ${pluriel(3 - r.apres, "réussite")} du premier coup, sans indice, pour valider la fiche.`;
  return "";
}
function serieExos(h, id, exos) {
  const r = Alea(graine()); let der = -1, serie = [];
  h.innerHTML = `<div class="serie" role="img" aria-label="Derniers résultats"></div><div id="exo"></div>${aideClavier}`;
  const nouveau = () => {
    let k; do k = Math.floor(r.reel() * exos.length); while (k === der && exos.length > 1); der = k;
    const e = $("#exo", h); e.innerHTML = `<p class="nom-exo">${rendre(exos[k].nom)}</p>`;
    Question(e, exos[k].gen(r), { fin: ({ qualite }) => {
      const n = noter(id, qualite); serie = [...serie, qualite].slice(-10);
      $(".serie", h).innerHTML = serie.map(q => `<i class="r-${q}"></i>`).join(""); $(".serie", h).setAttribute("aria-label", `Derniers résultats : ${serie.filter(q => q !== "echec").length} réussis sur ${serie.length}`);
      const m = messageApres(id, qualite, n);
      e.insertAdjacentHTML("beforeend", `${m ? `<p class="message-n">${m}</p>` : ""}<div class="actions"><button type="button" class="btn" id="suivant">Exercice suivant</button></div>`);
      $("#suivant", h).onclick = nouveau; $("#suivant", h).focus({ preventScroll: true });
    } });
  };
  nouveau();
}
function listeRedaction(h, id, l) {
  h.innerHTML = `<p class="chapo">Prends une feuille et rédige comme en devoir. Tu compares ensuite ta copie au corrigé, avec un barème sur 10.</p><ul class="liste-exos">${l.map(x => { const n = (suivi(id).r || {})[x.id]; return `<li><a href="#/exercices/${id}/rediger/${x.id}"><b>${rendre(x.titre)}</b><span>${x.minutes} min</span><span>${n === undefined ? "À faire" : `Dernière note : ${n}/10`}</span></a></li>`; }).join("")}</ul>`;
}
/* Exercice à rédiger : énoncé, indices, corrigé, barème coché par l'élève. fin(note) est appelée à l'enregistrement. */
function redaction(h, id, x, fin) {
  h.innerHTML = `<h2 style="margin-bottom:1rem">${rendre(x.titre)}</h2><div class="sujet">${rendre(x.enonce)}</div><ol class="indices" hidden></ol><div class="actions"><button type="button" class="btn secondaire" data-a="indice">Un indice</button><button type="button" class="btn" data-a="corrige">J'ai rédigé, voir le corrigé</button></div><div class="suite-red"></div>`;
  let n = 0; const ol = $(".indices", h);
  $('[data-a="indice"]', h).onclick = ev => { ol.hidden = false; ol.insertAdjacentHTML("beforeend", `<li>${rendre(x.indices[n++])}</li>`); if (n >= x.indices.length) { ev.target.disabled = true; ev.target.textContent = "Plus d'indice"; } };
  $('[data-a="corrige"]', h).onclick = ev => {
    ev.target.parentElement.remove(); const s = $(".suite-red", h);
    s.innerHTML = `<div class="corrige"><h2>Corrigé</h2>${x.corrige.map(p => `<p>${rendre(p)}</p>`).join("")}</div>${bareme(x.bareme)}<div class="actions"><button type="button" class="btn" id="noter">Enregistrer ma note</button></div>`;
    const note = suivreBareme(s, 10);
    $("#noter", s).onclick = () => {
      const v = note(), q = v >= 9 && !n ? "franc" : v >= 5 ? "aide" : "echec", r = noter(id, q); (suivi(id).r = suivi(id).r || {})[x.id] = v; sauver();
      $("#noter", s).parentElement.innerHTML = fin ? "" : `<p>Note enregistrée : ${v}/10. ${messageApres(id, q, r)}</p><a class="btn secondaire" href="#/exercices/${id}/rediger">Autres exercices à rédiger</a>`;
      $$(".bareme input", s).forEach(c => { c.disabled = true; }); if (fin) fin(v);
    };
  };
}
const bareme = l => `<fieldset class="bareme" style="border:0;padding:0"><legend class="sr">Barème</legend><h2>Ce que contient ma copie</h2>${l.map(([p, t]) => `<label><input type="checkbox" value="${p}"><span>${rendre(t)}</span><span class="pts">${p} pt${p > 1 ? "s" : ""}</span></label>`).join("")}<p class="note-auto" aria-live="polite"></p></fieldset>`;
function suivreBareme(h, sur) { const f = () => $$(".bareme input:checked", h).reduce((s, c) => s + +c.value, 0), dire = () => { $(".note-auto", h).textContent = `${f()} sur ${sur}`; }; $$(".bareme input", h).forEach(c => { c.onchange = dire; }); dire(); return f; }

/* ---------- Révisions ---------- */
V.revision = z => {
  const l = dues();
  if (!l.length) { const p = FICHES_TOUTES().map(f => S.f[f.id] && S.f[f.id].next).filter(Boolean).sort()[0]; z.innerHTML = `<div class="page"><h1>Révisions</h1><p class="chapo">Rien à réviser aujourd'hui.${p ? ` Prochaine révision le ${dateFr(p)}.` : " Les révisions commencent quand une fiche est acquise : trois exercices réussis du premier coup."}</p><div class="actions"><a class="btn" href="#/calcul">Calcul du jour</a></div></div>`; return; }
  const r = Alea(graine()); let k = 0;
  const pose = () => {
    if (k >= l.length) { z.innerHTML = `<div class="page"><h1>Révisions terminées</h1><p class="chapo">Une fiche réussie du premier coup revient dans plus longtemps.</p><div class="actions"><a class="btn" href="#/carnet">Voir mon carnet</a></div></div>`; return; }
    const id = l[k], ex = r.choix(EXOS[id].exos.filter(visible));
    z.innerHTML = `<div class="page"><p class="doux">Révision ${k + 1} sur ${l.length}</p><h1>${rendre(fiche(id).titre)}</h1><div id="rev" style="margin-top:1.6rem"><p class="nom-exo">${rendre(ex.nom)}</p></div></div>`;
    Question($("#rev", z), ex.gen(r), { fin: ({ qualite }) => { noter(id, qualite); k++; $("#rev", z).insertAdjacentHTML("beforeend", `<div class="actions"><button type="button" class="btn" id="suivant">${k < l.length ? "Suivante" : "Terminer"}</button></div>`); $("#suivant", z).onclick = pose; $("#suivant", z).focus({ preventScroll: true }); } });
  };
  pose();
};

/* ---------- Calcul du jour ---------- */
V.calcul = z => {
  const NBQ = 6, lancer = g => {
    const r = Alea(g), l = r.melange(CALCULS).slice(0, NBQ), res = []; let k = 0; const debut = Date.now();
    const pose = () => {
      if (k >= NBQ) {
        const ok = res.filter(q => q === "franc").length, s = Math.round((Date.now() - debut) / 1000); if (g === gJour) { S.calcul[aujourdhui()] = ok; Object.keys(S.calcul).sort().slice(0, -60).forEach(j => delete S.calcul[j]); sauver(); }
        z.innerHTML = `<div class="page"><h1>${ok} sur ${NBQ}</h1><p class="chapo">En ${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")} s. ${ok === NBQ ? "Sans faute." : "Refais sur papier les calculs manqués, sans regarder la correction."}</p><div class="actions"><button type="button" class="btn" id="encore">Une autre série</button><a class="btn secondaire" href="#/entrainement">S'entraîner</a></div></div>`;
        $("#encore", z).onclick = () => lancer(graine()); return;
      }
      z.innerHTML = `<div class="page"><h1>Calcul du jour</h1><p class="chapo">Sans calculatrice, un seul essai par question. Question ${k + 1} sur ${NBQ}.</p><div class="serie" role="img" aria-label="${res.length} questions faites">${Array.from({ length: NBQ }, (_, i) => `<i class="${res[i] ? "r-" + res[i] : ""}"></i>`).join("")}</div><div id="cj"></div>${aideClavier}</div>`;
      Question($("#cj", z), l[k](r), { mode: "flash", fin: ({ qualite }) => { res.push(qualite); k++; $("#cj", z).insertAdjacentHTML("beforeend", `<div class="actions"><button type="button" class="btn" id="suivant">${k < NBQ ? "Question suivante" : "Voir le résultat"}</button></div>`); $("#suivant", z).onclick = pose; $("#suivant", z).focus({ preventScroll: true }); } });
    };
    pose();
  }, gJour = Number(aujourdhui().replace(/-/g, ""));
  lancer(gJour);
};

/* ---------- Colle blanche ---------- */
const QUESTIONS_COURS = l => l.flatMap(f => f.blocs.filter(b => b.colle && visible(b)).map(b => ({ f, b })));
let minuterie = null;
V.colle = (z, id) => {
  const der = S.colles.slice(-5).reverse(), chap = ouverts().find(c => c.id === id), l = chap ? fichesDe(chap) : FICHES().filter(f => f.chap.num), lien = (v, t) => `<a class="btn mini" href="#/colle${v ? "/" + v : ""}"${(id || "") === v ? ' aria-current="true"' : ""}>${t}</a>`;
  z.innerHTML = `<div class="page"><h1>Colle blanche</h1><p class="chapo">Une question de cours à énoncer et à démontrer au tableau ou sur une feuille, puis un exercice à rédiger. Compte une dizaine de minutes pour le cours et une vingtaine pour l'exercice. Parle à voix haute, comme devant un colleur.</p>
    <nav class="prog-colle" aria-label="Programme de la colle"><span>Programme :</span>${lien("", "tous les chapitres")}${ouverts().map(c => lien(c.id, nomCourt(c))).join("")}</nav>
    <div class="actions"><button type="button" class="btn" id="tirer">Tirer un sujet</button></div>${der.length ? `<h2 class="titre-chap">Dernières colles</h2><ul class="liste-exos" style="margin-top:.8rem">${der.map(c => `<li style="padding:.8rem 0">${dateFr(c.j)} : cours ${c.c}/10, exercice ${c.e}/10</li>`).join("")}</ul>` : ""}</div>`;
  $("#tirer", z).onclick = () => {
    const r = Alea(graine()), q = r.choix(QUESTIONS_COURS(l)), ex = r.choix(l.flatMap(f => EXOS[f.id].rediger.filter(visible).map(x => ({ id: f.id, x })))), debut = Date.now();
    z.innerHTML = `<div class="page"><h1 class="sr">Colle blanche en cours</h1><p class="chrono"><span id="chr" role="timer">00:00</span><button type="button" class="btn mini" id="cacher">Cacher le temps</button></p>
      <div class="colle-cours"><h2 class="role">Question de cours</h2><p>Énoncer et démontrer : ${rendre(q.b.colle)}.</p></div><div id="cours"><button type="button" class="btn" id="voir">J'ai fini, voir la réponse</button></div><div id="exo-colle" style="margin-top:2.4rem"></div></div>`;
    const tic = () => { const c = $("#chr"); if (!c) return clearInterval(minuterie); const s = Math.floor((Date.now() - debut) / 1000); c.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
    clearInterval(minuterie); minuterie = setInterval(tic, 1000);
    $("#cacher", z).onclick = ev => { const c = $("#chr", z); c.hidden = !c.hidden; ev.target.textContent = c.hidden ? "Montrer le temps" : "Cacher le temps"; };
    $("#voir", z).onclick = () => {
      const h = $("#cours", z);
      h.innerHTML = `<div class="reponse-cours sur-nuit"><p class="enonce-f">${rendre(q.b.enonce)}</p>${q.b.liste ? `<ul class="liste-thm">${q.b.liste.map(x => `<li>${rendre(x)}</li>`).join("")}</ul>` : ""}<ol class="demo" style="margin-top:1.2rem">${q.b.demo.map(d => `<li>${rendre(d[2] || d[1])}</li>`).join("")}</ol></div>
        ${bareme([[3, "J'ai énoncé le théorème avec toutes ses hypothèses."], [1, "J'ai introduit chaque variable avant de m'en servir."], [4, "Les idées de la démonstration sont là, dans le bon ordre."], [2, "Ma conclusion répond exactement à l'énoncé."]])}<div class="actions"><button type="button" class="btn" id="a-exo">Passer à l'exercice</button></div>`;
      const note = suivreBareme(h, 10);
      $("#a-exo", z).onclick = ev => {
        const nc = note(); ev.target.parentElement.remove(); $$(".bareme input", h).forEach(c => { c.disabled = true; });
        const e = $("#exo-colle", z); redaction(e, ex.id, ex.x, ne => { clearInterval(minuterie); S.colles = [...S.colles, { j: aujourdhui(), c: nc, e: ne }].slice(-30); sauver(); e.insertAdjacentHTML("beforeend", `<p class="note-auto">Cours ${nc}/10, exercice ${ne}/10.</p><div class="actions"><a class="btn" href="#/fiche/${q.f.id}">Relire la fiche ${q.f.num}</a><a class="btn secondaire" href="#/colle${chap ? "/" + chap.id : ""}">Une autre colle</a></div>`); });
        e.scrollIntoView();
      };
    };
  };
};

/* ---------- Problème ---------- */
const totalPb = p => p.parties.flatMap(a => a.questions).reduce((s, q) => s + q.pts, 0);
function listeProblemes(z) {
  z.innerHTML = `<div class="page"><h1>Problèmes</h1><p class="chapo">Des problèmes originaux, dans l'esprit des écrits. Prends le temps prévu, une feuille, et note-toi avec le barème.</p><ul class="liste-exos">${ouverts().flatMap(c => c.problemes.map(p => `<li><a href="#/probleme/${p.id}"><b>${rendre(p.titre)}</b><span>${c.num ? `Chapitre ${c.num}` : c.nom}, ${p.minutes} min</span><span>${S.pb[p.id] === undefined ? "À faire" : `Dernier total : ${String(S.pb[p.id]).replace(".", ",")}/${totalPb(p)}`}</span></a></li>`)).join("")}</ul></div>`;
}
V.probleme = (z, id) => {
  const p = tousOuverts().flatMap(c => c.problemes).find(x => x.id === id); if (!p) return listeProblemes(z);
  const pts = {}; let n = 0; const total = totalPb(p);
  z.innerHTML = `<div class="page"><p class="fil"><a href="#/probleme">Tous les problèmes</a><span style="align-self:center">Environ ${p.minutes} min, sur ${total} points</span></p><h1>${p.titre}</h1><p class="chapo">${rendre(p.intro)}</p>${p.figure ? `<div class="fig-pb" data-fig="${p.figure}"></div>` : ""}${p.parties.map((a, i) => `<section class="partie"><h2>${a.titre}</h2>${a.questions.map((q, j) => `<div class="q-pb" data-q="${i}.${j}"><p class="num"><span>Question ${++n}</span><span>${q.pts} pt${q.pts > 1 ? "s" : ""}</span></p></div>`).join("")}</section>`).join("")}<p class="note-auto" id="total" aria-live="polite"></p></div>`;
  $$("[data-fig]", z).forEach(h => poserFigure(h, h.dataset.fig));
  const dire = () => { const t = Object.values(pts).reduce((s, v) => s + v, 0); $("#total", z).textContent = `Total : ${String(t).replace(".", ",")} sur ${total}, pour ${pluriel(Object.keys(pts).length, "question traitée", "questions traitées")}.`; S.pb[p.id] = t; sauver(); };
  $$("[data-q]", z).forEach(h => {
    const [i, j] = h.dataset.q.split("."), q = p.parties[i].questions[j], cle = h.dataset.q;
    if (q.attendu) return void Question(h, q, { focus: false, fin: ({ qualite }) => { pts[cle] = qualite === "franc" ? q.pts : qualite === "aide" ? q.pts / 2 : 0; dire(); } });
    const d = document.createElement("div"); d.className = "question"; h.appendChild(d);
    d.innerHTML = `<div class="enonce">${rendre(q.enonce)}</div><ol class="indices" hidden></ol><div class="actions"><button type="button" class="btn secondaire">Un indice</button><button type="button" class="btn">Voir le corrigé</button></div>`;
    const [bi, bc] = $$("button", d); let k = 0;
    bi.onclick = () => { const o = $(".indices", d); o.hidden = false; o.insertAdjacentHTML("beforeend", `<li>${rendre(q.indices[k++])}</li>`); if (k >= q.indices.length) { bi.disabled = true; bi.textContent = "Plus d'indice"; } };
    bc.onclick = () => {
      $(".actions", d).remove(); d.insertAdjacentHTML("beforeend", `<div class="corrige">${q.corrige.map(x => `<p>${rendre(x)}</p>`).join("")}</div><div class="actions" role="group" aria-label="Mes points">${[0, q.pts / 2, q.pts].map(v => `<button type="button" class="btn mini" data-v="${v}">${v === 0 ? "Pas trouvé" : v === q.pts ? "Complet" : "En partie"} : ${String(v).replace(".", ",")} pt${v > 1 ? "s" : ""}</button>`).join("")}</div>`);
      $$("[data-v]", d).forEach(b => { b.onclick = () => { pts[cle] = +b.dataset.v; $$("[data-v]", d).forEach(x => x.setAttribute("aria-pressed", x === b)); d.lastElementChild.classList.add("fig-choix"); dire(); }; });
    };
  });
};

/* ---------- Carnet ---------- */
V.carnet = z => {
  const j = Object.entries(S.calcul).sort().slice(-7);
  z.innerHTML = `<div class="page"><h1>Mon carnet</h1><p class="chapo">Une fiche est acquise après trois exercices réussis du premier coup, sans indice. Elle revient ensuite en révision après 2 jours, puis 7, puis 21.</p>
    ${dues().length ? `<div class="actions" style="margin:0 0 1.6rem"><a class="btn" href="#/revision">Réviser ${pluriel(dues().length, "fiche")}</a></div>` : ""}
    <table class="carnet"><thead><tr><th scope="col">Fiche</th><th scope="col">État</th><th scope="col">Niveau</th><th scope="col">Exercices</th><th scope="col">Prochaine révision</th></tr></thead>${[an(), 3 - an()].flatMap(a => visibles(a).filter(c => a === an() || c.fiches.some(f => S.f[f.id]))).map(c => `<tbody><tr class="chap-l"><th scope="rowgroup" colspan="5">${titreChap(c)}</th></tr>${fichesDe(c).map(f => { const s = S.f[f.id] || {}; return `<tr><th scope="row"><a href="#/fiche/${f.id}">${f.num} ${rendre(f.titre)}</a></th><td>${NOM_STATUT[statut(f.id)]}</td><td>${jauge(f.id)}</td><td>${s.n ? `${s.ok || 0} réussi${s.ok > 1 ? "s" : ""} sur ${s.n}` : "Aucun"}</td><td>${s.next ? (aReviser(f.id) ? "Aujourd'hui" : dateFr(s.next)) : ""}</td></tr>`; }).join("")}</tbody>`).join("")}</table>
    ${j.length ? `<section class="reglage"><h2>Calcul du jour</h2><p>${j.map(([d, v]) => `${dateFr(d)} : ${v}/6`).join(" · ")}</p></section>` : ""}
    <section class="reglage"><h2>Affichage</h2><label>Thème<select class="champ-f" id="theme"><option value="auto">Comme mon appareil</option><option value="clair">Clair</option><option value="sombre">Sombre</option></select></label></section>
    <section class="reglage"><h2>Sauvegarde</h2><p>Ta progression n'existe que dans ce navigateur. Télécharge-la pour la garder ou la reprendre sur un autre appareil.</p><div class="actions"><button type="button" class="btn secondaire" id="exporter">Télécharger</button><button type="button" class="btn secondaire" id="importer">Reprendre une sauvegarde</button><button type="button" class="btn lien" id="effacer">Tout effacer</button></div><input type="file" id="fichier" accept="application/json,.json" hidden><p id="info" role="status" style="margin-top:1rem"></p></section></div>`;
  const t = $("#theme", z); t.value = S.theme; t.onchange = () => { S.theme = t.value; sauver(); poserTheme(); };
  $("#exporter", z).onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = `envol-${aujourdhui()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $("#importer", z).onclick = () => $("#fichier", z).click();
  $("#fichier", z).onchange = async ev => {
    try { const d = JSON.parse(await ev.target.files[0].text()); if (!d || d.v !== 1 || typeof d.f !== "object") throw 0; S = Object.assign(etatVide(), d); sauver(); poserTheme(); poserFiliere(); V.carnet(z); $("#info", z).textContent = "Sauvegarde reprise."; }
    catch (e) { $("#info", z).textContent = "Ce fichier n'est pas une sauvegarde d'Envol."; }
  };
  let sur = false; $("#effacer", z).onclick = ev => { if (!sur) { sur = true; ev.target.textContent = "Confirmer : tout effacer"; return; } S = etatVide(); sauver(); poserTheme(); poserFiliere(); V.carnet(z); };
};

/* ---------- Thème, filière, navigation ---------- */
const nuit = matchMedia("(prefers-color-scheme: dark)");
function poserTheme() { const t = S.theme === "auto" ? (nuit.matches ? "sombre" : "clair") : S.theme; document.documentElement.dataset.theme = t; const m = $('meta[name="theme-color"]'); if (m) m.content = t === "sombre" ? "#0F1624" : "#FFFFFF"; }
nuit.addEventListener("change", poserTheme);
const FILIERES = { 1: [["pcsi", "PCSI, PTSI"], ["mpsi", "MPSI, MP2I"]], 2: Object.entries(FIL2) };
function changerFiliere(f) {
  if (an() === 2) S.fil2 = f; else S.filiere = f;
  sauver(); poserFiliere(); const p = location.hash.split("/")[1] || ""; if (["", "accueil", "fiches", "fiche"].includes(p) || /rediger$/.test(location.hash)) { const y = window.scrollY; aller(); window.scrollTo(0, y); }
}
/* Année et filière dans l'en-tête. En deuxième année, sur téléphone, une liste remplace les quatre boutons. */
function poserFiliere() {
  const n = an(), h = $(".filiere"), v = n === 2 ? fil2() : S.filiere, L = FILIERES[n];
  document.documentElement.dataset.an = n; $("#etage").hidden = n !== 2;
  if (h.dataset.an !== String(n)) {
    h.dataset.an = n; h.innerHTML = L.map(([k, t]) => `<button type="button" data-f="${k}">${t}</button>`).join("") + (n === 2 ? `<select aria-label="Ma filière">${L.map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select>` : "");
    $$("button", h).forEach(b => { b.onclick = () => changerFiliere(b.dataset.f); }); if (n === 2) $("select", h).onchange = ev => changerFiliere(ev.target.value);
  }
  $$("button", h).forEach(b => b.setAttribute("aria-pressed", b.dataset.f === v)); if (n === 2) $("select", h).value = v;
}
/* Le chapitre dont parle l'adresse, pour savoir dans quelle année on se trouve. */
function chapitreDe(page, a) {
  if (page === "fiche" || page === "exercices") { const f = fiche(a); return f && f.chap; }
  if (page === "probleme") return tousOuverts().find(c => c.problemes.some(p => p.id === a));
  return page === "fiches" || page === "colle" ? tousOuverts().find(c => c.id === a) : page === "ete" || page === "point" ? chapEte() : null;
}
const RUBRIQUE = { "": "accueil", accueil: "accueil", fiches: "fiches", fiche: "fiches", entrainement: "entrainement", exercices: "entrainement", calcul: "entrainement", probleme: "entrainement", colle: "colle", carnet: "carnet", revision: "carnet", ete: "fiches", point: "fiches" };
/* Textes fixes des pages : pas de « ? » ni de « : » seul en début de ligne. */
function collerPonctuation(z) { const w = document.createTreeWalker(z, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (/ [?!:;»]/.test(n.data)) n.data = n.data.replace(/(\S) (?=[?!:;»](?:\s|$))/g, "$1\u00a0"); } }
function aller() {
  clearInterval(minuterie);
  const z = $("#app"); let [page = "", a, b, c] = location.hash.replace(/^#\/?/, "").split("/");
  if (page === "annee") { S.annee = a === "2" ? 2 : 1; if (S.annee === 2 && !S.fil2) S.fil2 = fil2(); sauver(); history.replaceState(null, "", "#/"); page = ""; }
  const ch = chapitreDe(page, a); if (ch && ch.an === 2 && !S.annee) { S.annee = 2; sauver(); }
  anPage = ch ? ch.an : null; poserFiliere();
  try { if (window.mathVirtualKeyboard) mathVirtualKeyboard.hide(); } catch (e) { /* rien */ }
  $$(".menu a").forEach(l => { if (l.dataset.nav === (RUBRIQUE[page] || "accueil")) l.setAttribute("aria-current", "page"); else l.removeAttribute("aria-current"); });
  (Object.prototype.hasOwnProperty.call(V, page) ? V[page] : V.accueil)(z, a, b, c);
  collerPonctuation(z);
  const f = page === "fiche" || page === "exercices" ? fiche(a) : null, h = $("h1", z);
  document.title = (f ? `${page === "exercices" ? "Exercices : " : ""}${f.titreSimple || f.titre}, ` : page && h ? h.textContent.trim() + ", " : "") + "Envol";
  window.scrollTo(0, 0); if (page) z.focus({ preventScroll: true });
}
document.addEventListener("DOMContentLoaded", () => {
  poserTheme(); majPastille();
  window.addEventListener("hashchange", aller);
  document.addEventListener("click", ev => { const a = ev.target.closest('a[href^="#/"]'); if (a && a.getAttribute("href") === location.hash) { ev.preventDefault(); aller(); } });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  aller();
});
