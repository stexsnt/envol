"use strict";
/* Outils communs à tous les chapitres : textes LaTeX, liens vers Tremplin, fabriques de réponses attendues. */

const T = String.raw;
const TREMPLIN = "https://stexsnt.github.io/tremplin/#/cap/";

const er = (valeur, msg, etat) => ({ valeur, msg, etat });
const NB = (valeur, erreurs = [], extra = {}) => ({ type: "nombre", valeur: String(valeur), forme: "fini", erreurs, ...extra });
const RE = (valeur, erreurs = [], extra = {}) => ({ type: "reel", valeur, erreurs, ...extra });
const LIM = (valeur, erreurs = [], extra = {}) => ({ type: "limite", valeur: String(valeur), erreurs, ...extra });
const FN = (valeur, erreurs = [], extra = {}) => ({ type: "fonction", valeur, erreurs, lettre: "n", points: [1, 2, 3, 4, 5, 6], ...extra });
const CPL = (x, y, erreurs = [], extra = {}) => ({ type: "couple", valeur: `${x};${y}`, erreurs, ...extra });
/* Ensembles et intervalles. */
const ENS = (l, prefixe, erreurs = []) => ({ type: "solutions", valeur: l.length ? l.join(";") : "∅", prefixe, erreurs });
const accol = l => l.length ? `\\{${l.join("\\,;\\,")}\\}` : "\\varnothing";
const INT = (a, b, ao, bo, prefixe, erreurs = []) => ({ type: "intervalle", valeur: { a: isFinite(a) ? Q(a) : a, b: isFinite(b) ? Q(b) : b, ao, bo }, prefixe, erreurs });
const interv = (a, b, ao, bo) => ({ a: isFinite(a) ? Q(a) : a, b: isFinite(b) ? Q(b) : b, ao, bo });
const poly = (a, b, x = "n") => texPoly({ 1: a, 0: b }, x);
const plus = c => c ? (c < 0 ? "-" : "+") + Math.abs(c) : "";
const coef = (c, suite) => c === 1 ? suite : c === -1 ? "-" + suite : `${c}${suite}`;
const pn = a => a < 0 ? `(${a})` : String(a);
/* Question à choix : la bonne réponse et des propositions fausses [texte, message]. */
function choixMultiple(r, enonce, bonne, fausses, correction, indices) {
  const l = r.melange([[bonne], ...fausses]);
  return {
    enonce, indices, correction,
    attendu: { type: "qcm", choix: l.map(c => c[0]), valeur: l.findIndex(c => c[0] === bonne), erreurs: l.map((c, i) => c[1] ? er(i, c[1]) : null).filter(Boolean) }
  };
}
/* Vrai ou faux : liste d'affirmations [texte, vrai ?, justification]. dit : conseils adaptés au chapitre. */
function vraiFaux(r, liste, dit = {}) {
  const [txt, vrai, pourquoi] = r.choix(liste);
  return {
    enonce: `Vrai ou faux ? <span class="affirmation">« ${txt} »</span>`,
    attendu: { type: "qcm", choix: ["Vrai", "Faux"], valeur: vrai ? 0 : 1, erreurs: [er(vrai ? 1 : 0, vrai ? dit.vrai || "Essaie de le démontrer : la définition suffit." : dit.faux || "Cherche un contre-exemple avec des suites simples.")] },
    indices: [dit.indice || "Teste l'affirmation sur des suites simples : constantes, alternées, qui tendent vers l'infini."],
    correction: (vrai ? "<strong>Vrai.</strong> " : "<strong>Faux.</strong> ") + pourquoi
  };
}
/* Plusieurs bonnes réponses à cocher : liste [texte, vrai ?, message si l'élève se trompe]. */
function plusieurs(r, enonce, liste, correction, indices) {
  const l = r.melange(liste);
  return { enonce, indices, correction, attendu: { type: "cases", choix: l.map(c => c[0]), valeur: l.map((c, i) => c[1] ? i : -1).filter(i => i >= 0).join(";"), msgs: l.map(c => c[2] || "") } };
}
/* Démonstration à remettre dans l'ordre. lignes : dans le bon ordre ; intrus : phrases à laisser de côté [texte, message]. */
function remettre(r, enonce, lignes, intrus = [], indices = [], fin = "") {
  const l = r.melange([...lignes.map((t, i) => ({ t, i })), ...intrus.map(([t, m]) => ({ t, m }))]);
  return {
    enonce: enonce + (intrus.length ? ` ${intrus.length > 1 ? "Des phrases sont" : "Une phrase est"} en trop.` : ""), indices,
    correction: `<ol class="preuve">${lignes.map(t => `<li>${t}</li>`).join("")}</ol>` + (intrus.length ? `<p>À laisser de côté : ${intrus.map(([t, m]) => `« ${t} » ${m}`).join(" ")}</p>` : "") + fin,
    attendu: { type: "ordre", lignes: l.map(x => x.t), valeur: lignes.map((_, i) => l.findIndex(x => x.i === i)).join(";"), msgs: l.map(x => x.m || "") }
  };
}
