# Médiathèque — TP React 4

Application React + TypeScript construite autour de l'API pédagogique fournie. Le détail des dossiers, des flux de données et des choix techniques est expliqué dans [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Les réponses aux questions du sujet sont dans [docs/REPONSES_TP.md](docs/REPONSES_TP.md), le fichier texte [docs/REPONSES_TP.txt](docs/REPONSES_TP.txt) et le [PDF à déposer sur Moodle](docs/REPONSES_TP.pdf).

## Démarrer

Prérequis : Node.js 22.12 ou plus récent.

```sh
npm install
npm run db:reset
npm run api
```

Dans un second terminal :

```sh
npm run dev
```

Puis ouvrir http://localhost:5173. Comptes d'exercice : `lea@mediatheque.fr` / `lea`, `tom@mediatheque.fr` / `tom`, `admin@mediatheque.fr` / `admin`.

## Vérifications

```sh
npm run typecheck
npm run lint
npm run build
npm run test:run
npm run check:db
```

Les tests utilisent MSW et ne nécessitent pas de lancer l'API. `npm run api -- --delay 1500` permet de voir les états d'attente ; `npm run api -- --file db-corrompu.json` sert les données volontairement invalides.
# M-diath-que
