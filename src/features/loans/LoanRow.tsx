// Affiche une ligne de prêt, en signalant visuellement les retards et en reliant à la fiche du livre.
import { Link } from "react-router";
import type { Book } from "@/domain/book";
import { formatDate, formatDueIn, daysUntil } from "@/shared/lib/format";
import { GenreBadge } from "@/features/books";
export function LoanRow({ book, onReturn, pending }: { book: Book; onReturn: () => void; pending: boolean }) {
  const late = book.dueDate ? daysUntil(book.dueDate) < 0 : false;
  return <li className="flex flex-wrap items-center gap-3 border-b py-3"><Link to={`/catalogue/${book.id}`}>{book.title}</Link><GenreBadge genre={book.genre} />
    <span className={late ? "text-red-700" : ""}>{book.dueDate && (late ? `En retard : ${formatDueIn(book.dueDate)} (${formatDate(book.dueDate)})` : `À rendre ${formatDueIn(book.dueDate)} (${formatDate(book.dueDate)})`)}</span>
    <button disabled={pending} onClick={onReturn}>Rendre</button></li>;
}
