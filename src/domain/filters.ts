// Centralise les types et fonctions de filtrage utilisés avant la migration des filtres vers l'URL.
import { GENRES, type Book, type Genre } from "./book.ts";
export const SORTS = ["title", "-year"] as const;
export type Sort = (typeof SORTS)[number];
export type Filters = { q: string; genre: Genre | "tous"; sort: Sort };
export function parseGenre(value: string): Genre | "tous" { return GENRES.find((genre) => genre === value) ?? "tous"; }
export function parseSort(value: string): Sort { return SORTS.find((sort) => sort === value) ?? "title"; }
export function visibleBooks(books: readonly Book[], filters: Filters): Book[] {
  return books.filter((book) => (filters.genre === "tous" || book.genre === filters.genre) && book.title.toLocaleLowerCase("fr").includes(filters.q.toLocaleLowerCase("fr")))
    .toSorted((a, b) => filters.sort === "title" ? a.title.localeCompare(b.title, "fr") : b.year - a.year);
}
