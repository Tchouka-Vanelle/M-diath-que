// Regroupe les formes attendues des réponses livres, dont les données proviennent d'une API externe.
import { z } from "zod";
import { BookSchema } from "@/domain/book";
export { BookSchema, BookInputSchema, isValidIsbn13 } from "@/domain/book";
export const BookPageSchema = z.object({ data: z.array(BookSchema), items: z.number(), pages: z.number() });
export const BooksSchema = z.array(BookSchema);
