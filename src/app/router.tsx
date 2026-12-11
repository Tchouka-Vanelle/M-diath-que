// Construit les routes avec le cache partagé afin que loaders et composants utilisent les mêmes données.
import { lazy, Suspense } from "react";
import { createBrowserRouter, data, Navigate, type RouteObject } from "react-router";
import type { QueryClient } from "@tanstack/react-query";
import { CatalogPage, BookPage, loadAdminPage } from "@/features/books";
import { LoginPage, RequireAuth } from "@/features/auth";
import { LoansPage } from "@/features/loans/LoansPage";
import { bookLoader } from "@/features/books/routes/book-loader";
import { RootLayout } from "./RootLayout";
import { RouteError } from "./RouteError";
const AdminPage = lazy(loadAdminPage);
export function createRoutes(client: QueryClient): RouteObject[] {
  return [{ path: "/", element: <RootLayout />, errorElement: <RouteError />, children: [
    { index: true, element: <Navigate to="/catalogue" replace /> },
    { errorElement: <RouteError />, children: [
      { path: "catalogue", element: <CatalogPage /> },
      { path: "catalogue/:bookId", loader: bookLoader(client), element: <BookPage /> },
      { path: "login", element: <LoginPage /> },
      { element: <RequireAuth />, children: [{ path: "emprunts", element: <LoansPage /> }] },
      { element: <RequireAuth role="admin" />, children: [{ path: "admin", element: <Suspense fallback={<p role="status">Chargement de l'administration…</p>}><AdminPage /></Suspense> }] },
      { path: "*", loader: () => { throw data("Cette adresse ne mène nulle part.", { status: 404 }); } },
    ] },
  ], hydrateFallbackElement: <p role="status">Chargement…</p> }];
}
export function createAppRouter(client: QueryClient) { return createBrowserRouter(createRoutes(client)); }
