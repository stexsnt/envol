# Envol, les maths de première année de prépa

Site statique, dans la suite de Tremplin, pour les élèves de CPGE scientifiques (PCSI, PTSI, MPSI, MP2I).
Aucun serveur, aucun compte, aucune donnée transmise : la progression reste dans le navigateur, avec sauvegarde par fichier.

## Contenu (chapitre pilote)

Chapitre 5, « Nombres réels et suites » : six fiches (borne supérieure ; limite ; limite monotone et suites adjacentes ;
suites extraites ; récurrences linéaires ; suites récurrentes u(n+1) = f(u(n))), 42 exercices tirés au hasard et 14 exercices
à rédiger avec barème, 11 calculs du jour, une colle blanche et un problème (méthode de Héron).
Programmes : BO spécial n° 1 du 11 février 2021. Un élément marqué `mpsi: true` n'apparaît que dans la filière MPSI, MP2I
(Bolzano-Weierstrass, densité, borne supérieure par les suites) : il est hors programme en PCSI et PTSI.

## Fichiers

- `js/cours-suites.js` : fiches (format décrit en tête). `js/exos-suites.js` : exercices et calcul du jour. `js/problemes-suites.js` : problèmes.
- `js/figures.js` : figures à manipuler. `js/app.js` : pages, carte des chapitres (`CHAPITRES`), progression.
- `js/moteur.js` et `js/saisie.js` : lecture et vérification des réponses, repris de Tremplin. `vendor/mathlive` : formules et clavier (licence MIT).
- `css/style.css` : couleurs en variables, thème clair et sombre, version A4 des fiches (`@media print`).

Ajouter un chapitre : un fichier de cours et un fichier d'exercices sur le même modèle, puis `fiches: […]` dans `CHAPITRES`.

## Vérifier et publier

    node tests/verifier.js 300     écriture, réponses, messages d'erreur, barèmes
    node tests/numerique.js 200    recalcule suites et limites à partir des seuls énoncés

Chaque envoi sur `main` lance ces contrôles puis met le site en ligne (branche `gh-pages`).
À chaque publication, augmenter le numéro de `CACHE` dans `sw.js`.
