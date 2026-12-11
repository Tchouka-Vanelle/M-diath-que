/// <reference types="vite/client" />
// Déclare les variables Vite utilisées par le client pour que leur forme soit vérifiée par TypeScript.
interface ImportMetaEnv { readonly VITE_API_URL: string; readonly VITE_PAGE_SIZE: string }
interface ImportMeta { readonly env: ImportMetaEnv }
