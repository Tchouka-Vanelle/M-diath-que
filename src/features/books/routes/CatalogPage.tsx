// Lit les filtres validés dans l'URL et garde la liste en cache selon tous les paramètres de recherche.
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { bookQueries } from "../api/queries";
import { BookGrid } from "../components/BookGrid";
import { CatalogFilters } from "../components/CatalogFilters";
import { Pagination } from "../components/Pagination";
import { Panel } from "@/shared/ui/Panel";
import { Spinner } from "@/shared/ui/Spinner";
import { parseCatalogSearch, DEFAULT_PARAMS } from "../search";
export function CatalogPage() {
  const [params, setParams] = useSearchParams(); const search = parseCatalogSearch(params);
  const changeSearch = (changes: Partial<Record<keyof typeof search, string>>, options?: { replace?: boolean }) => setParams((previous) => {
    const next = new URLSearchParams(previous);
    for (const [key, value] of Object.entries(changes)) if (!value || DEFAULT_PARAMS[key] === value) next.delete(key); else next.set(key, value);
    return next;
  }, options);
  const query = useQuery(bookQueries.list(search));
  return <Panel title="Catalogue"><div className="space-y-5"><CatalogFilters search={search} onChange={changeSearch} />
    {query.isPending ? <Spinner /> : query.isError ? <p role="alert">Le catalogue n'a pas pu être chargé.</p> : <>
      <p>{query.data.items} livre{query.data.items === 1 ? "" : "s"}</p><BookGrid books={query.data.data} className={query.isPlaceholderData ? "opacity-50" : ""} />
      <Pagination page={search.page} pages={query.data.pages} onPage={(page) => changeSearch({ page: String(page) })} />
    </>}</div></Panel>;
}
