// Modifie uniquement la page dans l'URL en conservant les filtres actuels.
import { Button } from "@/shared/ui/button";
export function Pagination({ page, pages, onPage }: { page: number; pages: number; onPage: (page: number) => void }) {
  if (pages <= 1) return null;
  return <nav aria-label="Pagination" className="flex items-center gap-3"><Button variant="outline" disabled={page <= 1} onClick={() => onPage(page - 1)}>Précédente</Button><span>Page {page} sur {pages}</span><Button variant="outline" disabled={page >= pages} onClick={() => onPage(page + 1)}>Suivante</Button></nav>;
}
