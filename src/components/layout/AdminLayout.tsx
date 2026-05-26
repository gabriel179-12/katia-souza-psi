import { BarChart3, LogOut, Users } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function AdminLayout() {
  const { admin, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F7F2EA] text-[#3F3428]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-[#E6D8C4] bg-white/90 p-5 lg:block">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98839]">
            Kátia Souza Psi
          </p>
          <h1 className="mt-2 text-xl font-semibold">Painel da Live</h1>
        </div>
        <nav className="space-y-2">
          <NavItem to="/admin" icon={<BarChart3 size={18} />} label="Dashboard" end />
          <NavItem to="/admin/inscricoes" icon={<Users size={18} />} label="Inscrições" />
        </nav>
        <button
          onClick={logout}
          className="absolute bottom-5 left-5 right-5 flex items-center justify-center gap-2 rounded-lg border border-[#D7C3A6] px-4 py-3 text-sm font-semibold text-[#6B563F] transition hover:bg-[#F8F1E6]"
        >
          <LogOut size={16} /> Sair
        </button>
      </aside>
      <main className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-[#E6D8C4] bg-[#FBFAF7]/90 px-5 py-4 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div>
              <p className="text-sm text-[#806B52]">Administração</p>
              <strong className="text-base">{admin?.name ?? "Administradora"}</strong>
            </div>
            <button
              onClick={logout}
              className="rounded-lg bg-[#3F3428] px-4 py-2 text-sm font-semibold text-white lg:hidden"
            >
              Sair
            </button>
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-5 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function NavItem({
  to,
  icon,
  label,
  end,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  end?: boolean;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
          isActive ? "bg-[#B98839] text-white" : "text-[#6B563F] hover:bg-[#F8F1E6]"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}
