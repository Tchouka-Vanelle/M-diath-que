// Lit le nombre de prêts dans le cache serveur sans dupliquer cette donnée dans la session.
import { useQuery } from "@tanstack/react-query";
import { bookQueries } from "@/features/books";
export function LoanCount({ userId }: { userId: string }) {
  const { data } = useQuery(bookQueries.borrowedBy(userId)); return <span>Mes emprunts{data ? ` (${data.length})` : ""}</span>;
}
