// Fournit le titre principal et l'espacement commun aux écrans simples.
import type { ReactNode } from "react";
export function Panel({ title, children }: { title: string; children: ReactNode }) { return <section className="space-y-4"><h1 className="text-2xl font-semibold">{title}</h1>{children}</section>; }
