// Assemble les providers globaux et la navigation ; les tests peuvent injecter un cache et un routeur isolés.
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider, type RouterProviderProps } from "react-router";
export function App({ queryClient, router }: { queryClient: QueryClient; router: RouterProviderProps["router"] }) {
  return <QueryClientProvider client={queryClient}><RouterProvider router={router} /><ReactQueryDevtools buttonPosition="bottom-left" /></QueryClientProvider>;
}
