// Bouton léger commun aux écrans ; les variantes gardent une apparence cohérente.
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" | "ghost" };
export function Button({ variant = "default", className, ...props }: Props) {
  const variants = { default: "bg-primary text-primary-foreground", outline: "border bg-background", ghost: "hover:bg-muted" };
  return <button className={cn("rounded-md px-3 py-2 text-sm disabled:opacity-50", variants[variant], className)} {...props} />;
}
