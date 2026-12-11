// Lit la fiche préchargée par le loader, puis propose les actions selon l'état du livre et de la session.
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { bookQueries } from "../api/queries";
import { useBorrowBook } from "../api/mutations";
import { Availability } from "../components/Availability";
import { GenreBadge } from "../components/GenreBadge";
import { useAuthStore } from "@/features/auth";
import { formatDueIn } from "@/shared/lib/format";
export function BookPage() {
  const { bookId = "" } = useParams(); const { data: book } = useSuspenseQuery(bookQueries.detail(bookId));
  const user = useAuthStore((state) => state.user); const borrow = useBorrowBook();
  const errorMessage = borrow.error && "code" in borrow.error && borrow.error.code === "loan_limit" ? "Vous avez déjà 3 emprunts : rendez un livre d'abord." : borrow.error ? "Quelqu'un vient d'emprunter ce livre." : null;
  return <article className="book-detail-panel space-y-5"><Link className="back-link" to="/catalogue">← Retour au catalogue</Link><h1 className="text-3xl font-semibold">{book.title}</h1><GenreBadge genre={book.genre} /><p>{book.author} · {book.year}</p><Availability book={book} />
    {book.borrowedBy === user?.id && book.dueDate && <p>Vous avez emprunté ce livre : à rendre {formatDueIn(book.dueDate)}.</p>}
    {!book.borrowedBy && user && <button className="primary-button" disabled={borrow.isPending} onClick={() => borrow.mutate({ id: book.id, userId: user.id })}>{borrow.isPending ? "Emprunt…" : "Emprunter ce livre"}</button>}
    {!book.borrowedBy && !user && <Link className="primary-link" to={`/login?redirect=${encodeURIComponent(`/catalogue/${book.id}`)}`}>Se connecter pour emprunter</Link>}
    {errorMessage && <p role="alert">{errorMessage}</p>}</article>;
}
