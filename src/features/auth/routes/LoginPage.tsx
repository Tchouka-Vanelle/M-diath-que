// Connecte l'utilisateur avec une action React ; l'adresse de retour est limitée aux chemins internes.
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useNavigate, useSearchParams } from "react-router";
import { HttpError } from "@/shared/api/http";
import { Field } from "@/shared/ui/Field";
import { login } from "../api";
import { useAuthStore } from "../store";
function SubmitButton() { const { pending } = useFormStatus(); return <button className="primary-button" disabled={pending}>{pending ? "Connexion…" : "Se connecter"}</button>; }
type State = { error: string | null; email: string };
export function LoginPage() {
  const navigate = useNavigate(); const [params] = useSearchParams(); const setUser = useAuthStore((state) => state.login);
  const target = params.get("redirect") ?? ""; const redirect = target.startsWith("/") && !target.startsWith("//") ? target : "/catalogue";
  const [state, action] = useActionState(async (_previous: State, formData: FormData): Promise<State> => {
    const email = String(formData.get("email") ?? ""); const password = String(formData.get("password") ?? "");
    try { const user = await login(email, password); setUser(user); navigate(redirect, { replace: true }); return { error: null, email }; }
    catch (error) { return { error: error instanceof HttpError && error.status === 401 ? "E-mail ou mot de passe incorrect." : "La connexion a échoué, réessayez.", email }; }
  }, { error: null, email: "" });
  return <section className="login-panel mx-auto max-w-md space-y-5"><div><p className="eyebrow">Votre espace de lecture</p><h1 className="text-3xl font-semibold">Connexion</h1><p className="muted-copy">Connectez-vous pour gérer vos emprunts ou accéder à l’administration.</p></div><form action={action} className="grid gap-4">
    <Field label="E-mail">{(props) => <input {...props} name="email" type="email" autoComplete="email" defaultValue={state.email} required />}</Field>
    <Field label="Mot de passe">{(props) => <input {...props} name="password" type="password" autoComplete="current-password" required />}</Field>
    {state.error && <p role="alert">{state.error}</p>}
    <SubmitButton />
  </form><aside className="demo-accounts"><h2>Comptes de démonstration</h2><p><strong>Léa</strong> · <code>lea@mediatheque.fr</code> / <code>lea</code> — lectrice avec 3 emprunts.</p><p><strong>Tom</strong> · <code>tom@mediatheque.fr</code> / <code>tom</code> — lecteur avec 2 emprunts.</p><p><strong>Admin</strong> · <code>admin@mediatheque.fr</code> / <code>admin</code> — accès à l’administration.</p><p className="demo-tip">Connecte-toi avec chaque compte pour voir les actions disponibles selon son rôle.</p></aside></section>;
}
