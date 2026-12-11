// Vérifie les règles de domaine et les messages visibles au formulaire.
import { describe, expect, it } from "vitest";
import { BookInputSchema, isValidIsbn13 } from "./schemas";
describe("ISBN et formulaire livre", () => {
  it("vérifie la clé ISBN-13", () => { expect(isValidIsbn13("9782253063339")).toBe(true); expect(isValidIsbn13("9782253063338")).toBe(false); });
  it("retourne des erreurs françaises pour un formulaire vide", () => {
    const result = BookInputSchema.safeParse({}); expect(result.success).toBe(false);
    if (!result.success) {
      const errors = Object.values(result.error.flatten().fieldErrors).flat();
      expect(errors).toContain("Titre obligatoire");
      expect(errors).toContain("Auteur obligatoire");
      expect(errors).toContain("L'ISBN compte 13 chiffres");
      expect(errors).toContain("Année obligatoire");
    }
  });
});
