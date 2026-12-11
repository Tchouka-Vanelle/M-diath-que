// Affiche l'état vide ou la grille de cartes, avec l'identifiant stable comme clé React.
import type { Book } from "@/domain/book";
import { BookCard } from "./BookCard";
export function BookGrid({ books, className }: { books: readonly Book[]; className?: string }) {
  if (!books.length) return <p>Aucun livre ne correspond.</p>;
  return <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ${className ?? ""}`}>{books.map((book) => <BookCard key={book.id} book={book} />)}</div>;
}
