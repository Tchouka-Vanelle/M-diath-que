// Teste la connexion et la reprise d'une route protégée comme un parcours utilisateur.
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderApp } from "@/test/render-app";
describe("LoginPage", () => {
  it("connecte Léa puis revient à l'écran demandé", async () => {
    const { user, router } = renderApp("/login?redirect=%2Femprunts");
    await user.type(await screen.findByLabelText("E-mail"), "lea@mediatheque.fr"); await user.type(screen.getByLabelText("Mot de passe"), "lea");
    await user.click(screen.getByRole("button", { name: "Se connecter" }));
    expect(await screen.findByRole("heading", { name: "Mes emprunts" })).toBeInTheDocument(); expect(router.state.location.pathname).toBe("/emprunts");
  });
  it("garde l'adresse et affiche un refus de connexion", async () => {
    const { user } = renderApp("/login"); const email = await screen.findByLabelText("E-mail");
    await user.type(email, "lea@mediatheque.fr"); await user.type(screen.getByLabelText("Mot de passe"), "mauvais"); await user.click(screen.getByRole("button", { name: "Se connecter" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("E-mail ou mot de passe incorrect."); expect(email).toHaveValue("lea@mediatheque.fr");
  });
});
