// Charge la fiche avant le rendu et fait transformer un 404 métier en erreur de route lisible.
import { data } from "react-router";
import type { QueryClient } from "@tanstack/react-query";
import { HttpError } from "@/shared/api/http";
import { bookQueries } from "../api/queries";
export const bookLoader = (client: QueryClient) => async ({ params }: { params: { bookId?: string } }) => {
  try { await client.ensureQueryData(bookQueries.detail(params.bookId ?? "")); }
  catch (error) { if (error instanceof HttpError && error.status === 404) throw data("Ce livre n'existe pas.", { status: 404 }); throw error; }
  return null;
};
