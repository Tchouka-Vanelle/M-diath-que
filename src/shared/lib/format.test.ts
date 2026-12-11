// Vérifie les dates de prêt, notamment les cas sensibles au fuseau horaire.
import { describe, expect, it } from "vitest";
import { addDays, daysUntil, formatDate, formatDueIn, toIsoDate } from "./format";
describe("format dates", () => {
  it("formate une date sans décalage UTC", () => expect(formatDate("2026-12-09")).toBe("9 décembre 2026"));
  it("calcule les jours et les libellés relatifs", () => { const today = new Date(2026, 10, 26); expect(daysUntil("2026-12-09", today)).toBe(13); expect(formatDueIn("2026-11-27", today)).toBe("demain"); });
  it("ajoute des jours sans muter la date et produit une date locale", () => { const date = new Date(2026, 0, 1, 0, 30); const later = addDays(date, 21); expect(date.getDate()).toBe(1); expect(toIsoDate(date)).toBe("2026-01-01"); expect(later.getDate()).toBe(22); });
});
