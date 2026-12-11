// Réinitialise réseau, session et DOM après chaque test pour rendre les résultats indépendants.
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";
import { useAuthStore } from "@/features/auth/store";
import { resetBooks } from "./handlers";
import { server } from "./server";
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => { cleanup(); server.resetHandlers(); resetBooks(); useAuthStore.setState({ user: null }); localStorage.clear(); });
afterAll(() => server.close());
