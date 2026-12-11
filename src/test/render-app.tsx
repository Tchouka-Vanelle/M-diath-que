// Monte l'application avec un routeur mémoire et un cache neuf afin de tester les vrais parcours UI.
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter } from "react-router";
import { App } from "@/app/App";
import { createRoutes } from "@/app/router";
import { createQueryClient } from "@/app/query-client";
import { useAuthStore } from "@/features/auth/store";
import type { User } from "@/features/auth";
export function renderApp(url: string, options: { user?: User } = {}) {
  const queryClient = createQueryClient(); queryClient.setDefaultOptions({ queries: { retry: false } });
  if (options.user) useAuthStore.setState({ user: options.user });
  const router = createMemoryRouter(createRoutes(queryClient), { initialEntries: [url] });
  return { ...render(<App queryClient={queryClient} router={router} />), router, queryClient, user: userEvent.setup() };
}
