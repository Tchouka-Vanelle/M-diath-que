// Cadre de navigation partagé ; Suspense garde les écrans chargés à la demande sous le même en-tête.
import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigation } from "react-router";
import { useAuthStore, UserMenu } from "@/features/auth";
import { ThemeToggle } from "@/features/theme/ThemeToggle";
import { LoanCount } from "@/features/loans/LoanCount";
import { Spinner } from "@/shared/ui/Spinner";
import { cn } from "@/shared/lib/utils";
export function RootLayout() {
  const navigation = useNavigation(); const user = useAuthStore((state) => state.user);
  return <><header className="app-header"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-5 px-4 py-3"><Link to="/" className="brand-link"><span className="brand-mark" aria-hidden="true">M</span><span>Médiathèque</span></Link>
    <nav className="app-nav"><NavLink to="/catalogue" className={({ isActive }) => cn("nav-link", isActive && "nav-link-active")}>Catalogue</NavLink>
      {user && <Link className="nav-link" to="/emprunts"><LoanCount userId={user.id} /></Link>}{user?.role === "admin" && <NavLink className="nav-link" to="/admin">Administration</NavLink>}</nav><ThemeToggle /><UserMenu /></div>
    {navigation.state === "loading" && <div className="absolute inset-x-0 h-0.5 bg-primary" />}</header>
    <main className="app-main mx-auto max-w-7xl px-4 py-8"><Suspense fallback={<Spinner />}><Outlet /></Suspense></main></>;
}
