// Démarre le serveur MSW partagé par les tests d'intégration.
import { setupServer } from "msw/node";
import { handlers } from "./handlers";
export const server = setupServer(...handlers);
