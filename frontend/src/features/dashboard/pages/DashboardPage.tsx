import { AppSidebar } from "@/features/dashboard/components/AppSidebar";
import { UserProfile } from "@/features/dashboard/components/UserProfile";
import { PerformanceChart } from "@/features/dashboard/components/PerformanceChart";
import { ActivityFeed } from "@/features/dashboard/components/ActivityFeed";
import { StatsGrid } from "@/features/dashboard/components/StatsGrid";
import { useNavigate, useLocation } from "react-router-dom";
import { Bell, HelpCircle, LayoutDashboard, Activity, Wallet, User } from "lucide-react";

const MOBILE_NAV_ITEMS = [
  { id: "home",     label: "Home",     icon: LayoutDashboard, href: "/dashboard" },
  { id: "activity", label: "Activity", icon: Activity,        href: "/dashboard/activity" },
  { id: "assets",   label: "Assets",   icon: Wallet,          href: "/dashboard/assets" },
  { id: "profile",  label: "Profile",  icon: User,            href: "/dashboard/profile" },
] as const;

export function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      className="min-h-screen antialiased"
      style={{ backgroundColor: "var(--background)", color: "var(--on-surface)" }}
    >
      {/* ── Fixed Sidebar (desktop only) ── */}
      <AppSidebar />

      {/* ── Floating Top Nav ── */}
      <nav
        className="fixed top-4 left-4 right-4 z-50 flex items-center justify-between px-6 py-3 rounded-xl md:ml-72 transition-all duration-300"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.72)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 12px 40px -5px rgba(17, 48, 105, 0.06)",
        }}
      >
        {/* Left: brand + tabs */}
        <div className="flex items-center gap-8">
          <span
            className="text-xl font-bold"
            style={{ color: "var(--primary)", letterSpacing: "-0.02em" }}
          >
            Ethereal Workspace
          </span>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              className="font-semibold border-b-2 pb-0.5 cursor-pointer"
              style={{ color: "var(--primary)", borderColor: "var(--primary)" }}
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>
            <button
              type="button"
              className="text-slate-500 hover:bg-slate-100 transition-colors px-2 py-1 rounded-md cursor-pointer"
            >
              Analytics
            </button>
            <button
              type="button"
              className="text-slate-500 hover:bg-slate-100 transition-colors px-2 py-1 rounded-md cursor-pointer"
            >
              Settings
            </button>
          </div>
        </div>

        {/* Right: bell, help, avatar */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors active:scale-95 duration-200"
          >
            <Bell className="size-5" />
          </button>
          <button
            type="button"
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors active:scale-95 duration-200"
          >
            <HelpCircle className="size-5" />
          </button>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--primary-dim))",
            }}
          >
            AV
          </div>
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main className="pt-28 pb-12 px-6 md:ml-64 max-w-7xl mx-auto">
        {/* Welcome header */}
        <header className="mb-12">
          <h1
            className="text-4xl md:text-[3.5rem] font-black mb-2"
            style={{ color: "var(--on-surface)", letterSpacing: "-0.02em" }}
          >
            Welcome, Alexander
          </h1>
          <p className="text-lg" style={{ color: "var(--on-surface-variant)" }}>
            Your workspace is optimized and ready for today&apos;s tasks.
          </p>
        </header>

        {/* Bento grid: profile (4) | chart + stats (8) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Profile card */}
          <div className="lg:col-span-4">
            <UserProfile />
          </div>

          {/* Right column: chart full-width + two stat cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-span-2">
              <PerformanceChart />
            </div>
            <StatsGrid />
          </div>
        </div>

        {/* Recent Activity — full width */}
        <ActivityFeed />
      </main>

      {/* ── Mobile Bottom Nav ── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 flex justify-around items-center py-3 px-4 z-50 border-t"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderColor: "var(--surface-container-low)",
        }}
      >
        {MOBILE_NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.href)}
              className="flex flex-col items-center gap-1 cursor-pointer"
              style={{ color: isActive ? "var(--primary)" : "#94a3b8" }}
            >
              <item.icon className="size-5" />
              <span className="text-[10px] font-bold">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
