// Persiste le choix d'apparence de l'utilisateur dans une petite source d'état globale.
import { create } from "zustand";
import { persist } from "zustand/middleware";
type Theme = "light" | "dark";
export const useThemeStore = create<{ theme: Theme; toggle: () => void }>()(persist((set) => ({ theme: "light", toggle: () => set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })) }), { name: "mediatheque-theme" }));
