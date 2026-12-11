// Applique la classe dark au document pour que les utilitaires Tailwind suivent le store persistant.
import { useEffect } from "react";
import { Button } from "@/shared/ui/button";
import { useThemeStore } from "./store";
export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme); const toggle = useThemeStore((state) => state.toggle);
  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); }, [theme]);
  return <Button variant="ghost" onClick={toggle} aria-label="Changer le thème">Thème : {theme}</Button>;
}
