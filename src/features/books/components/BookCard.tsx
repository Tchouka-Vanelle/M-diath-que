// Présente un livre dans le catalogue ; le focus ou le survol précharge sa fiche via le cache partagé.
import { useState } from "react";
import { Link } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import type { Book } from "@/domain/book";
import { bookQueries } from "../api/queries";
import { Availability } from "./Availability";
import { GenreBadge } from "./GenreBadge";
export function BookCard({ book }: { book: Book }) {
  const [showDetails, setShowDetails] = useState(false); const client = useQueryClient();
  const prefetch = () => { void client.prefetchQuery(bookQueries.detail(book.id)); };
  return <article className="book-card grid gap-3 rounded-xl border p-5"><h2 className="text-lg font-semibold">{book.title}</h2><GenreBadge genre={book.genre} /><p>{book.author}</p><Availability book={book} />
    <button className="text-button" onClick={() => setShowDetails((value) => !value)} aria-expanded={showDetails}>{showDetails ? "Masquer les détails" : "Afficher les détails"}</button>
    {showDetails && <dl className="book-details"><dt>Année</dt><dd>{book.year}</dd><dt>ISBN</dt><dd>{book.isbn}</dd></dl>}
    <Link className="book-link" to={`/catalogue/${book.id}`} onMouseEnter={prefetch} onFocus={prefetch}>Voir la fiche <span aria-hidden="true">→</span></Link></article>;
}
