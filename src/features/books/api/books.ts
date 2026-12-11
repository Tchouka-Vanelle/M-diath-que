// Traduit les actions de l'interface en requêtes HTTP validées vers le service des livres.
import type { Book, BookInput } from "@/domain/book";
import { BookSchema } from "@/domain/book";
import type { CatalogSearch } from "../search";
import { http } from "@/shared/api/http";
import { BookPageSchema, BooksSchema } from "./schemas";
import { addDays, toIsoDate } from "@/shared/lib/format";
export async function fetchBooks(filters: CatalogSearch) {
  const params = new URLSearchParams({ _page: String(filters.page), _per_page: import.meta.env.VITE_PAGE_SIZE, _sort: filters.sort });
  if (filters.q) params.set("title:contains", filters.q);
  if (filters.genre !== "tous") params.set("genre", filters.genre);
  return http(`/books?${params}`, BookPageSchema);
}
export function fetchBook(id: string): Promise<Book> { return http(`/books/${id}`, BookSchema); }
export const getBook = fetchBook;
export function borrowBook(id: string, userId: string) {
  return http(`/books/${id}`, BookSchema, { method: "PATCH", body: JSON.stringify({ borrowedBy: userId, dueDate: toIsoDate(addDays(new Date(), 21)) }) });
}
export function returnBook(id: string) {
  return http(`/books/${id}`, BookSchema, { method: "PATCH", body: JSON.stringify({ borrowedBy: null, dueDate: null }) });
}
export function fetchBorrowedBy(userId: string) {
  const params = new URLSearchParams({ borrowedBy: userId, _sort: "dueDate" });
  return http(`/books?${params}`, BooksSchema);
}
export function createBook(input: BookInput) {
  return http("/books", BookSchema, { method: "POST", body: JSON.stringify(input) });
}
