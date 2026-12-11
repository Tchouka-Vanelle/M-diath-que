// Présente une erreur de page avec un libellé accessible et une action de reprise facultative.
export function ErrorView({ message = "Une erreur est survenue.", retry }: { message?: string; retry?: () => void }) {
  return <section role="alert" className="p-6"><p>{message}</p>{retry && <button className="mt-3 rounded border px-3 py-1" onClick={retry}>Réessayer</button>}</section>;
}
