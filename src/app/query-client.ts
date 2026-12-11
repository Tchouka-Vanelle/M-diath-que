// Un seul cache serveur par application ; sa durée courte évite d'afficher trop longtemps un catalogue périmé.
import { QueryClient } from "@tanstack/react-query";
export function createQueryClient() { return new QueryClient({ defaultOptions: { queries: { staleTime: 10_000, gcTime: 5 * 60_000, retry: 1 } } }); }
