// Vérifie que le retour disparaît immédiatement du cache pendant que le serveur répond.
import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { http, delay } from "msw";
import { renderApp } from "@/test/render-app";
import { server } from "@/test/server";
const lea = { id: "u2", email: "lea@mediatheque.fr", name: "Léa Martin", role: "member" as const };
describe("LoansPage", () => {
  it("retire optimistement le livre rendu", async () => {
    server.use(http.patch("*/api/books/:id", async () => { await delay("infinite"); }));
    const { user } = renderApp("/emprunts", { user: lea }); await screen.findByText("Dune");
    await user.click(screen.getAllByRole("button", { name: "Rendre" })[0]);
    await waitFor(() => expect(screen.queryByText("Dune")).not.toBeInTheDocument());
  });
});
