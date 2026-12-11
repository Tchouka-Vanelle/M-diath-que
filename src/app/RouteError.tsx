// Convertit les erreurs des loaders en états de navigation compréhensibles et récupérables.
import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { ErrorView } from "@/shared/ui/ErrorView";
export function RouteError() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <section role="alert"><h1>Page introuvable</h1><p>{error.data}</p><Link to="/catalogue">Retour au catalogue</Link></section>;
  return <ErrorView message="Une erreur inattendue est survenue." />;
}
