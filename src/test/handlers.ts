// Fournit un backend mémoire pour les tests ; les composants passent par le vrai client HTTP.
import { http, HttpResponse } from "msw";
import seed from "../../db.seed.json";
import type { Book } from "@/domain/book";
let books: Book[] = [];
export function resetBooks() { books = structuredClone(seed.books.filter((book) => ["11", "12", "17", "18"].includes(book.id))) as Book[]; }
resetBooks();
export const users = { lea: { id: "u2", email: "lea@mediatheque.fr", name: "Léa Martin", role: "member" }, admin: { id: "u1", email: "admin@mediatheque.fr", name: "Camille Admin", role: "admin" } } as const;
export const handlers = [
  http.get("*/api/books", ({ request }) => {
    const url = new URL(request.url); let rows = [...books];
    const genre = url.searchParams.get("genre"); if (genre) rows = rows.filter((book) => book.genre === genre);
    const borrower = url.searchParams.get("borrowedBy"); if (borrower) rows = rows.filter((book) => book.borrowedBy === borrower);
    const title = url.searchParams.get("title:contains"); if (title) rows = rows.filter((book) => book.title.toLowerCase().includes(title.toLowerCase()));
    const sort = url.searchParams.get("_sort"); if (sort === "title") rows.sort((a, b) => a.title.localeCompare(b.title, "fr"));
    const page = Number(url.searchParams.get("_page") ?? 1); const size = Number(url.searchParams.get("_per_page") ?? rows.length);
    if (url.searchParams.has("_per_page")) return HttpResponse.json({ data: rows.slice((page - 1) * size, page * size), items: rows.length, pages: Math.ceil(rows.length / size) });
    return HttpResponse.json(rows);
  }),
  http.get("*/api/books/:id", ({ params }) => { const book = books.find((item) => item.id === params.id); return book ? HttpResponse.json(book) : HttpResponse.json({ error: "not_found" }, { status: 404 }); }),
  http.post("*/api/books", async ({ request }) => { const input = await request.json() as Partial<Book>; if (books.some((book) => book.isbn === input.isbn)) return HttpResponse.json({ error: "isbn_taken" }, { status: 409 }); const book = { ...input, id: `test-${Date.now()}`, borrowedBy: null, dueDate: null } as Book; books.push(book); return HttpResponse.json(book, { status: 201 }); }),
  http.patch("*/api/books/:id", async ({ params, request }) => { const book = books.find((item) => item.id === params.id); if (!book) return HttpResponse.json({ error: "not_found" }, { status: 404 }); Object.assign(book, await request.json()); return HttpResponse.json(book); }),
  http.post("*/api/login", async ({ request }) => { const input = await request.json() as { email?: string; password?: string }; const user = Object.values(users).find((entry) => entry.email === input.email && input.password === (entry.role === "admin" ? "admin" : "lea")); return user ? HttpResponse.json(user) : HttpResponse.json({ error: "invalid_credentials" }, { status: 401 }); }),
];
