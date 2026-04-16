import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  Wallet,
  User,
  Headset,
  LogOut,
  Plus,
} from "lucide-react";
import { signOut } from "@/services/firebase-auth.service";

const NAV_ITEMS = [
  { id: "home",     label: "Home",     icon: LayoutDashboard, href: "/dashboard" },
  { id: "activity", label: "Activity", icon: Activity,        href: "/dashboard/activity" },
  { id: "assets",   label: "Assets",   icon: Wallet,          href: "/dashboard/assets" },
  { id: "profile",  label: "Profile",  icon: User,            href: "/dashboard/profile" },
] as const;

export function AppSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 hidden md:flex flex-col h-full w-64 p-4 bg-slate-50 transition-all duration-300 ease-in-out z-40">
      {/* ── Logo ── */}
      <div className="flex items-center gap-3 mb-10 px-4 pt-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <LayoutDashboard className="size-5" />
        </div>
        <div>
          <h2
            className="text-lg font-black text-slate-900"
            style={{ letterSpacing: "-0.02em" }}
          >
            Precision
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
            V1.0.2
          </p>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.href)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-sans transition-all duration-300 ease-in-out rounded-lg cursor-pointer ${
                isActive
                  ? "bg-white shadow-sm font-bold"
                  : "text-slate-500 hover:bg-indigo-50 font-medium"
              }`}
              style={isActive ? { color: "var(--primary)" } : undefined}
            >
              <item.icon className="size-5 shrink-0" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* ── Bottom: New Project + Support + Logout ── */}
      <div className="mt-auto space-y-1 pt-6">
        <button
          type="button"
          className="w-full mb-6 text-white py-3 rounded-xl font-bold text-sm cursor-pointer hover:scale-[1.02] active:scale-95 transition-all"
          style={{
            backgroundColor: "var(--primary)",
            boxShadow: "0 10px 15px -3px rgba(73, 75, 214, 0.2)",
          }}
        >
          <span className="flex items-center justify-center gap-2">
            <Plus className="size-4" />
            New Project
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate("/dashboard/support")}
          className="w-full flex items-center gap-3 px-4 py-2 text-slate-500 hover:bg-indigo-50 rounded-lg transition-colors text-sm font-medium cursor-pointer"
        >
          <Headset className="size-5 shrink-0" />
          Support
        </button>

        <button
          type="button"
          onClick={() => signOut()}
          className="w-full flex items-center gap-3 px-4 py-2 text-slate-500 hover:bg-indigo-50 rounded-lg transition-colors text-sm font-medium cursor-pointer"
        >
          <LogOut className="size-5 shrink-0" />
          Logout
        </button>
      </div>
    </aside>
  );
}
