// Affiche les actions cohérentes avec la session courante et permet de se déconnecter.
import { Link } from "react-router";
import { useAuthStore } from "./store";
export function UserMenu() {
  const user = useAuthStore((state) => state.user); const logout = useAuthStore((state) => state.logout);
  return user ? <span className="user-menu"><span className="user-name">{user.name}</span><button className="secondary-button" onClick={logout}>Se déconnecter</button></span> : <Link className="login-link" to="/login">Se connecter</Link>;
}
