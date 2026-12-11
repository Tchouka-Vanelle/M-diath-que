// Rend l'état d'emprunt depuis les deux champs nécessaires, sans dépendre du modèle entier.
import type { Book } from "@/domain/book";
import { formatDate } from "@/shared/lib/format";
export function Availability({ book }: { book: Pick<Book, "borrowedBy" | "dueDate"> }) {
  return book.borrowedBy ? <p className="text-muted-foreground">Emprunté{book.dueDate ? `, retour prévu le ${formatDate(book.dueDate)}` : ""}</p> : <p className="text-emerald-700">Disponible</p>;
}
