# Notes de compréhension et réponses aux questions du TP

Ce document sert de support de révision pour expliquer les choix de l'implémentation. Pour les expérimentations, effectuer temporairement le changement indiqué, observer la console/réseau, puis restaurer le code nominal.

**Dépôt GitHub du projet :** [Médiathèque — TP4](https://github.com/Tchouka-Vanelle/M-diath-que)

## Étape 0 — Projet et outillage

- **Q0.1** Le proxy garde une origine navigateur unique et évite de configurer CORS pour le serveur pédagogique. En production, il faut un reverse proxy ou une API déployée à une origine autorisée.
- **Q0.2** Vite résout l'alias au bundling ; TypeScript en a besoin séparément pour analyser les imports. Sans l'un, éditeur/build TypeScript ou bundler ne sait pas résoudre `@/…`.
- **Q0.3** Une dépendance est nécessaire à l'exécution livrée au navigateur ou au serveur. Les outils de compilation, lint, test et l'API d'exercice restent des outils de développement. Tailwind génère du CSS à la compilation.
- **Q0.4** `tsc -b` vérifie les types avant Vite. Vite transpile TypeScript mais n'empêche pas à lui seul d'afficher une affectation de type erronée telle que `const n: number = "abc"`.
- **Q0.5** Toute variable `VITE_` est incluse dans le client public. Une clé secrète doit rester côté serveur.

## Étape 1 — Types et validation

- **Q1.1** `Book` est inféré du schéma Zod : contraintes et type dérivé ont une seule source, contrairement à un type et son prédicat écrits séparément.
- **Q1.2** Le formulaire connaît uniquement `BookInput`. Il ne doit pas envoyer `id`, `borrowedBy` ou `dueDate`, que le serveur contrôle.
- **Q1.3** JSON n'a pas de type Date portable. Une date ISO reste sérialisable, non ambiguë et validable.
- **Q1.4** Réutiliser les instances `Intl` évite de les recréer par appel. UTC empêche le fuseau local de déplacer une date sans heure vers la veille.
- **Q1.5** `Record<Genre, string>` détecte l'oubli d'un genre ; `Record<string, string>` perd cette exhaustivité et accepte toute clé.

## Étape 2 — Composants

- **Q2.1** Les composants sont les fonctions React exécutées dans l'arbre ; les éléments sont les descriptions JSX produites. Une carte par livre signifie six instances `BookCard` dans l'échantillon.
- **Q2.2** `Pick` exprime le contrat minimal : `Availability` peut recevoir un objet ne contenant que `borrowedBy` et `dueDate`.
- **Q2.3** L'ID conserve l'identité d'une carte lorsque le tri change. Un index suit la position et peut rattacher un state local au mauvais livre.
- **Q2.4** `sm:` et `lg:` appliquent les colonnes aux largeurs d'écran correspondantes.

## Étape 3 — State

- **Q3.1** Les filtres sont partagés par plusieurs contrôles et la liste, donc leur parent commun les possède. Sinon, chaque composant risquerait une valeur différente.
- **Q3.2** L'ouverture des détails ne concerne qu'une carte et n'a pas besoin de remonter à toute la page.
- **Q3.3** La mise à jour fonctionnelle reçoit toujours la valeur la plus récente ; deux mises à jour rapprochées ne se remplacent pas avec une closure ancienne.
- **Q3.4** Un `as Genre` force le compilateur à croire une valeur arbitraire. Une valeur `poesie` passerait donc comme genre malgré l'invariant faux.

## Étapes 4–5 — Réseau et cache

- **Q4.1** Une union `loading | error | success` interdit les états incohérents comme « chargement et erreur sans données ».
- **Q4.2** Le state est déjà déduit du chargement et de la requête ; le copier dans un effet produit un rendu intermédiaire inutile.
- **Q4.3** Un hook manuel doit ajouter cache, déduplication, annulation, retry, invalidation, gestion des courses et revalidation.
- **Q5.1** TanStack Query gère cache, pending/error/success, déduplication et tentative réseau.
- **Q5.2** `isPending` indique qu'aucune donnée n'est disponible ; `isFetching` indique qu'une requête tourne, y compris en arrière-plan.
- **Q5.3** `staleTime` fixe la période où une donnée est considérée fraîche ; `gcTime` règle la durée de conservation inactive. Un solde ou un droit d'accès ne devrait pas rester longtemps périmé.
- **Q5.4** Une factory garde clé, fonction et options cohérentes entre composants, préchargement et invalidations.

## Étapes 6–9 — Navigation et URL

- **Q6.1** `/` rend `RootLayout`, `catalogue/:bookId` rend `BookPage` dans son `Outlet`, et le lien du livre correspond au paramètre `bookId`.
- **Q6.2** Une instance de routeur conserve historique et état de navigation ; la recréer au rendu détruirait cet état.
- **Q6.3** `NavLink` expose l'état actif, `Link` navigue sans rechargement et `useNavigate` déclenche une navigation depuis du code.
- **Q6.4** `replace` remplace l'entrée courante pour ne pas revenir sur la redirection racine avec précédent.
- **Q7.1** Un utilisateur peut éditer l'URL, envoyer un lien ancien ou construire des paramètres invalides ; tout état externe se valide.
- **Q7.2** Un nouveau filtre peut réduire le nombre de pages, donc l'ancienne page serait hors plage.
- **Q7.3** Le filtrage client répond vite sur un petit jeu déjà chargé ; le filtrage serveur limite les données transférées et passe à l'échelle. Il n'existe pas de seuil fixe : volume, mémoire et réseau comptent.
- **Q7.4** Suspense remplacerait potentiellement le catalogue à chaque frappe si chaque paramètre déclenche une nouvelle requête.
- **Q8.1** Une feature rassemble tout ce qu'il faut pour comprendre, modifier ou supprimer une capacité sans parcourir plusieurs dossiers transverses.
- **Q8.2** Un shared dépendant d'une feature ne serait plus réellement partagé et créerait un cycle architectural.
- **Q8.3** L'index public forme une frontière d'import ; le linter empêche les autres features de viser les fichiers internes.
- **Q9.1** Un effet part après le rendu ; un hook Query part au rendu du composant ; un loader part pendant la navigation avant le rendu de la fiche.
- **Q9.2** Le cache évite de dupliquer les données et permet aux mutations d'invalider la fiche et les listes ensemble.
- **Q9.3** `useSuspenseQuery` suspend tant qu'il n'y a pas de données, donc `data` est défini dans le rendu normal.
- **Q9.4** Le catalogue doit rester visible pendant ses transitions (recherche/pagination) ; la fiche bénéficie d'une navigation chargée avant affichage.

## Étapes 10–13 — Session, mutations et UI

- **Q10.1** Session et thème sont des états globaux client persistants ; Zustand donne un accès ciblé sans englober toute l'arborescence dans un Context.
- **Q10.2** Le stockage local est modifiable par l'utilisateur et par du code exécuté dans la page. Le schéma évite de restaurer une forme invalide, mais le serveur doit encore autoriser chaque action.
- **Q10.3** Un cookie `httpOnly`, `Secure`, `SameSite` protège mieux un jeton contre sa lecture par JavaScript ; le serveur doit aussi prévenir CSRF selon le mode choisi.
- **Q10.4** Le login simple utilise les Actions React et `useFormStatus`; le formulaire métier plus riche a validation de champs et erreurs serveur, ce qui justifie React Hook Form.
- **Q10.5** L'effet de thème synchronise React avec le DOM externe. À l'inverse, calculer des livres filtrés dans un effet copie une valeur dérivable et ajoute un rendu.
- **Q11.1** Le nombre d'emprunts est une donnée serveur partagée, donc Query la met en cache et la réactualise après mutation.
- **Q11.2** La clé préfixe `books` cible toutes les fiches/listes ; seules les requêtes actives sont relancées immédiatement.
- **Q11.3** Le retour est une action simple à annuler localement ; l'emprunt dépend de limites et de conflits du serveur.
- **Q11.4** Annuler évite qu'une requête ancienne réécrive le cache après le retrait optimiste.
- **Q11.5** Le serveur expose un code stable ; le client peut traduire proprement sans dépendre de texte localisé ou de détails d'implémentation.
- **Q12.1** Une règle de domaine change dans le schéma unique, et les types/formulaires/API qui l'utilisent suivent automatiquement.
- **Q12.2** Le client peut être contourné ; l'unicité exige une vérification atomique centrale car deux utilisateurs peuvent soumettre en même temps.
- **Q12.3** Le login reste une action HTML intégrée à React 19 ; le formulaire d'ajout utilise RHF pour erreurs par champ, resolver et soumission asynchrone.
- **Q13.1** shadcn donne le contrôle du code copié dans le projet ; il faut ensuite maintenir ses composants.
- **Q13.2** Radix fournit des comportements accessibles sans imposer le rendu visuel ; MUI fournit aussi une présentation et un système de composants complet.
- **Q13.3** Le CSS-in-JS runtime calcule des styles côté navigateur et peut ajouter coût d'exécution ; Tailwind génère les classes avant déploiement.

## Étape 14 — Tests

- **Q14.1** MSW intercepte au niveau HTTP et laisse tourner vraie API cliente, validation, cache et composants ; un mock de module court-circuiterait cette chaîne.
- **Q14.2** Rôles et labels testent l'interface telle qu'une personne ou une technologie d'assistance la trouve, sans coupler le test au CSS.
- **Q14.3** Un client neuf évite qu'une donnée ou un statut d'un test contamine le suivant.
- **Q14.4** Les tests de schémas/format sont unitaires ; les parcours avec routeur et MSW sont d'intégration. Playwright vérifierait aussi vrai navigateur, clavier, réseau et rendu complet.

## Réponses aux expérimentations

Les expérimentations E0–E14 sont des manipulations temporaires (type erroné, valeur d'URL forgée, serveur retardé, suppression de clé, requête retardée, localStorage altéré, panne réseau). Le code nominal les rend observables : TypeScript rejette les formes incorrectes, Zod donne des valeurs par défaut ou des erreurs, les clés de cache séparent les filtres, et la mutation optimiste restaure sa copie. Pour chaque expérience, noter le résultat dans le document rendu puis restaurer le fichier avant commit.
