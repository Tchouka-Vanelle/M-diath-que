// Liste les prêts de la session et utilise une mutation optimiste pour rendre l'action immédiatement visible.
import { useSuspenseQuery } from "@tanstack/react-query";
import { useCurrentUser } from "@/features/auth";
import { bookQueries } from "@/features/books";
import { useReturnBook } from "@/features/books/api/mutations";
import { Panel } from "@/shared/ui/Panel";
import { LoanRow } from "./LoanRow";
export function LoansPage() {
  const user = useCurrentUser(); const { data: books } = useSuspenseQuery(bookQueries.borrowedBy(user.id)); const mutation = useReturnBook(user.id);
  return <Panel title="Mes emprunts">{mutation.isError && <p role="alert">Le retour a échoué : le livre est revenu dans la liste.</p>}
    {books.length ? <ul>{books.map((book) => <LoanRow key={book.id} book={book} pending={mutation.isPending} onReturn={() => mutation.mutate(book.id)} />)}</ul> : <p>Vous n'avez aucun emprunt.</p>}</Panel>;
}
