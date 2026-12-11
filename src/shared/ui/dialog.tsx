// Rend une modale contrôlée hors des contraintes de ses parents et ferme sur Échap.
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
export function Dialog({ open, onOpenChange, title, children }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onOpenChange(false); };
    document.addEventListener("keydown", onKeyDown); return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);
  if (!open) return null;
  return createPortal(<div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onOpenChange(false); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="dialog-title" className="max-h-[90vh] w-full max-w-lg overflow-auto rounded-lg bg-white p-6 text-slate-900 shadow-xl dark:bg-slate-900 dark:text-white">
      <div className="mb-4 flex items-center justify-between"><h2 id="dialog-title" className="text-xl font-semibold">{title}</h2><button aria-label="Fermer" onClick={() => onOpenChange(false)}>×</button></div>{children}
    </section>
  </div>, document.body);
}
