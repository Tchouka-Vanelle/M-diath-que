// Vérifie que les paramètres d'adresse sont normalisés avant d'être utilisés dans les requêtes.
import { describe, expect, it } from "vitest";
import { parseCatalogSearch } from "./search";
describe("parseCatalogSearch", () => {
  it("fournit les valeurs par défaut", () => expect(parseCatalogSearch(new URLSearchParams())).toEqual({ q: "", genre: "tous", sort: "title", page: 1 }));
  it("remplace les valeurs invalides et convertit page", () => expect(parseCatalogSearch(new URLSearchParams("genre=poesie&page=-3&sort=prix"))).toEqual({ q: "", genre: "tous", sort: "title", page: 1 }));
});
