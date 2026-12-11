// Teste catalogue, synchronisation URL et réponse HTTP en passant par MSW.
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderApp } from "@/test/render-app";
import { http, HttpResponse } from "msw";
import { server } from "@/test/server";
describe("CatalogPage", () => {
  it("affiche le catalogue et filtre en reflétant le choix dans l'URL", async () => {
    const { user, router } = renderApp("/catalogue");
    await screen.findByRole("heading", { name: "Dune" });
    await user.selectOptions(screen.getByLabelText("Genre"), "sf");
    expect(await screen.findByText("2 livres")).toBeInTheDocument(); expect(router.state.location.search).toBe("?genre=sf");
  });
  it("relit le filtre à partir du lien partagé", async () => { renderApp("/catalogue?genre=sf"); expect(await screen.findByRole("heading", { name: "Dune" })).toBeInTheDocument(); expect(screen.getByLabelText("Genre")).toHaveValue("sf"); });
  it("affiche une erreur serveur sans perdre l'écran", async () => {
    server.use(http.get("*/api/books", () => HttpResponse.json({ error: "server_error" }, { status: 500 })));
    renderApp("/catalogue"); expect(await screen.findByRole("alert")).toHaveTextContent("Le catalogue n'a pas pu être chargé.");
  });
  it("présente une fiche inconnue comme une route 404", async () => {
    renderApp("/catalogue/999"); expect(await screen.findByRole("heading", { name: "Page introuvable" })).toBeInTheDocument();
  });
});
