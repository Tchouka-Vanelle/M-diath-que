# Architecture de la médiathèque

Cette application suit la forme finale demandée au TP : elle sépare les règles métier, les données serveur, les fonctionnalités et les composants partagés.

## Flux d'une requête catalogue

```text
URL navigateur
  → CatalogPage lit et valide les paramètres avec Zod
  → bookQueries.list inclut tous les filtres dans sa clé de cache
  → fetchBooks construit la query string
  → http ajoute /api, parse le corps et valide la réponse
  → proxy Vite retire /api et relaie vers json-server:3001
  → le résultat validé revient dans le cache TanStack Query
  → BookGrid affiche les données
```

L'URL est la source de vérité des filtres et de la page : le partage d'un lien et les boutons précédent/suivant recréent le même écran. TanStack Query est la source de vérité des livres reçus du serveur. Zustand ne conserve que les préférences et la session utiles entre écrans.

## Dossiers

- `src/domain` : types et règles métier indépendants de l'interface (genre, ISBN, forme du livre).
- `src/features/books` : API, clés de cache, routes, filtres et composants liés au catalogue.
- `src/features/auth` : validation du login, session persistée et garde de route.
- `src/features/loans` : liste des emprunts et présentation du retour optimiste.
- `src/features/theme` : préférence persistée, appliquée au document.
- `src/shared` : transport HTTP, formatage, classes et UI réutilisables sans dépendre d'une feature.
- `src/app` : composition des providers et des routes.

## Frontières de confiance

L'URL, le localStorage, les formulaires et les réponses HTTP sont des entrées externes. Chacune est validée : Zod fournit les valeurs fiables au reste de l'application. Les erreurs HTTP gardent leur statut et leur code métier pour que les écrans choisissent un message pertinent. Le client améliore l'expérience, mais le serveur reste responsable des autorisations, limites d'emprunt et unicité de l'ISBN.

## Principes React et cache

La liste renvoie un objet paginé (`data`, `items`, `pages`), tandis qu'une fiche est une ressource individuelle. Les loaders préchauffent le même cache consommé par `useSuspenseQuery`. Au survol ou au focus d'un lien, la fiche est préchargée. Les filtres complets composent la clé pour qu'un état de recherche ne réutilise jamais le résultat d'un autre.

Le retour d'un livre est optimiste : son retrait local est immédiat, une copie du cache permet l'annulation en cas d'erreur, puis les requêtes sont invalidées. L'emprunt attend la réponse serveur, car ses règles de conflit doivent être confirmées.
