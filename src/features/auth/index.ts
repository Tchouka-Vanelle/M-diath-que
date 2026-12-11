// Expose les seules briques auth utilisées par les autres fonctionnalités et l'application.
export { RequireAuth } from "./RequireAuth";
export { UserMenu } from "./UserMenu";
export { LoginPage } from "./routes/LoginPage";
export { useAuthStore, useCurrentUser } from "./store";
export type { User } from "./api";
