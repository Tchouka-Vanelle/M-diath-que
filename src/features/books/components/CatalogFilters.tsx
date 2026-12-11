// Les contrôles écrivent dans les paramètres d'URL ; leur parent relit et valide chaque valeur.
import type { CatalogSearch } from "../search";
import { GENRES, GENRE_LABELS } from "@/domain/book";
type ChangeOptions = { replace?: boolean };
export function CatalogFilters({ search, onChange }: { search: CatalogSearch; onChange: (changes: Partial<Record<keyof CatalogSearch, string>>, options?: ChangeOptions) => void }) {
  return <div className="flex flex-wrap gap-4"><label className="grid gap-1">Titre<input value={search.q} onChange={(event) => onChange({ q: event.target.value, page: "1" }, { replace: true })} /></label>
    <label className="grid gap-1">Genre<select value={search.genre} onChange={(event) => onChange({ genre: event.target.value, page: "1" })}><option value="tous">Tous les genres</option>{GENRES.map((genre) => <option key={genre} value={genre}>{GENRE_LABELS[genre]}</option>)}</select></label>
    <label className="grid gap-1">Tri<select value={search.sort} onChange={(event) => onChange({ sort: event.target.value, page: "1" })}><option value="title">Titre (A → Z)</option><option value="-year">Plus récents</option></select></label></div>;
}
