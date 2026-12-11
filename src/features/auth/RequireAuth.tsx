// Protège une branche de routes et mémorise la destination afin de reprendre la navigation après connexion.
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "./store";
export function RequireAuth({ role }: { role?: "admin" }) {
  const user = useAuthStore((state) => state.user); const location = useLocation();
  if (!user) return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  if (role && user.role !== role) return <Navigate to="/catalogue" replace />;
  return <Outlet />;
}
