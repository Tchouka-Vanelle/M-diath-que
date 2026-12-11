// Lie chaque champ à son label et à son erreur pour faciliter navigation clavier et lecteurs d'écran.
import { useId, type InputHTMLAttributes, type ReactNode } from "react";
export function Field({ label, error, children }: { label: string; error?: string; children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined }) => ReactNode }) {
  const id = useId(); const errorId = `${id}-error`;
  return <div className="grid gap-1"><label htmlFor={id}>{label}</label>{children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined })}{error && <p id={errorId} className="text-sm text-red-700">{error}</p>}</div>;
}
export type FieldInputProps = InputHTMLAttributes<HTMLInputElement>;
