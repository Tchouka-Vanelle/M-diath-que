// Garde les clés et fonctions de requête centralisées pour partager le cache entre routes et mutations.
import { queryOptions } from "@tanstack/react-query";
import type { CatalogSearch } from "../search";
import { fetchBook, fetchBooks, fetchBorrowedBy } from "./books";
export const bookQueries = {
  all: () => ["books"] as const,
  list: (filters: CatalogSearch) => queryOptions({ queryKey: [...bookQueries.all(), "list", filters] as const, queryFn: () => fetchBooks(filters), placeholderData: (previous) => previous }),
  detail: (id: string) => queryOptions({ queryKey: [...bookQueries.all(), "detail", id] as const, queryFn: () => fetchBook(id) }),
  borrowedBy: (userId: string) => queryOptions({ queryKey: [...bookQueries.all(), "borrowed", userId] as const, queryFn: () => fetchBorrowedBy(userId) }),
};
