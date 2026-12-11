// Point d'entrée : crée une seule fois le cache et le routeur avant le rendu React.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createQueryClient } from "@/app/query-client";
import { createAppRouter } from "@/app/router";
import { App } from "@/app/App";
import "./index.css";
const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Élément #root introuvable dans index.html");
const queryClient = createQueryClient();
const router = createAppRouter(queryClient);
createRoot(rootElement).render(<StrictMode><App queryClient={queryClient} router={router} /></StrictMode>);
