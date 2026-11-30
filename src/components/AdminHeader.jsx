import { NavLink, useNavigate } from "react-router-dom";
import { BookOpen, FileText, Images, KeyRound, LogOut, Newspaper, PanelBottom, Tags, Users } from "lucide-react";
import { authApi } from "../lib/api";

const TABS = [
  { to: "/admin/dashboard", label: "Blogs", icon: BookOpen },
  { to: "/admin/categories", label: "Categories", icon: Tags },
  { to: "/admin/authors", label: "Authors", icon: Users },
  { to: "/admin/updates", label: "News & Events", icon: Newspaper },
  { to: "/admin/banners", label: "Home Banners", icon: Images },
  { to: "/admin/footer", label: "Footer", icon: PanelBottom },
  { to: "/admin/policies", label: "Policies", icon: FileText },
  { to: "/admin/changepassword", label: "Password", icon: KeyRound },
];

// Shared top bar for every admin page.
export default function AdminHeader() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to log out?")) return;
    try {
      await authApi.logout();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      navigate("/admin", { replace: true });
    }
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 pt-5 md:px-8">
        <div>
          <p className="text-sm font-bold tracking-[0.2em] text-teal-700">CIRCULOGY</p>
          <h1 className="mt-1 text-xl font-bold text-slate-900">Admin Dashboard</h1>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>

      <nav aria-label="Admin sections" className="mx-auto mt-4 flex max-w-7xl gap-1 overflow-x-auto px-3 md:px-6">
        {TABS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold transition ${
                isActive
                  ? "border-teal-700 text-teal-800"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
