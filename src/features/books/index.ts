// API publique de la feature livres : les autres domaines ne connaissent pas son organisation interne.
export { bookQueries } from "./api/queries";
export { BookSchema, BookInputSchema } from "./api/schemas";
export type { Book, BookInput } from "@/domain/book";
export { GenreBadge } from "./components/GenreBadge";
export { CatalogPage } from "./routes/CatalogPage";
export { BookPage } from "./routes/BookPage";
export const loadAdminPage = () => import("./routes/AdminPage");
