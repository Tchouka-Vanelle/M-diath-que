// Teste la protection admin et les erreurs de validation du formulaire métier.
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderApp } from "@/test/render-app";
describe("AdminPage", () => {
  it("redirige un lecteur vers le catalogue", async () => {
    renderApp("/admin", { user: { id: "u2", email: "lea@mediatheque.fr", name: "Léa Martin", role: "member" } });
    expect(await screen.findByRole("heading", { name: "Catalogue" })).toBeInTheDocument();
  });
  it("affiche les erreurs du schéma lorsque le formulaire est vide", async () => {
    const { user } = renderApp("/admin", { user: { id: "u1", email: "admin@mediatheque.fr", name: "Camille Admin", role: "admin" } });
    await user.click(await screen.findByRole("button", { name: "Nouveau livre" }));
    await user.click(await screen.findByRole("button", { name: "Ajouter le livre" }));
    expect(await screen.findByText("Titre obligatoire")).toBeInTheDocument(); expect(screen.getByText("Auteur obligatoire")).toBeInTheDocument();
    expect(screen.getByText("L'ISBN compte 13 chiffres")).toBeInTheDocument(); expect(screen.getByText("Année obligatoire")).toBeInTheDocument();
  });
});
