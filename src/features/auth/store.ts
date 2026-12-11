// Gère la session persistée et revalide le localStorage avant de lui faire confiance.
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { z } from "zod";
import { UserSchema, type User } from "./api";
type AuthState = { user: User | null; login: (user: User) => void; logout: () => void };
const PersistedSchema = z.object({ user: UserSchema.nullable() });
export const useAuthStore = create<AuthState>()(persist((set) => ({ user: null, login: (user) => set({ user }), logout: () => set({ user: null }) }), {
  name: "mediatheque-auth", storage: createJSONStorage(() => localStorage), partialize: (state) => ({ user: state.user }),
  merge: (persisted, current) => { const parsed = PersistedSchema.safeParse(persisted); return parsed.success ? { ...current, user: parsed.data.user } : current; },
}));
export function useCurrentUser(): User { const user = useAuthStore((state) => state.user); if (!user) throw new Error("Aucun utilisateur connecté"); return user; }
