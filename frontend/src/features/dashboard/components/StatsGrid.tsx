import { CheckCircle2, Users } from "lucide-react";

const MINI_STATS = [
  { id: "tasks",         value: "42", label: "Completed Tasks",     icon: CheckCircle2 },
  { id: "collaborators", value: "18", label: "Active Collaborators", icon: Users },
] as const;

/**
 * Two mini stat cards shown below the performance chart.
 */
export function StatsGrid() {
  return (
    <>
      {MINI_STATS.map((stat) => (
        <div
          key={stat.id}
          className="rounded-3xl p-8 flex flex-col items-center text-center"
          style={{ backgroundColor: "var(--surface-container-low)" }}
        >
          {/* Icon container */}
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-sm"
            style={{
              backgroundColor: "var(--surface-container-lowest)",
              color: "var(--primary)",
            }}
          >
            <stat.icon className="size-7" />
          </div>

          <span
            className="text-3xl font-black"
            style={{ color: "var(--on-surface)", letterSpacing: "-0.02em" }}
          >
            {stat.value}
          </span>
          <span
            className="text-sm font-medium mt-1"
            style={{ color: "var(--on-surface-variant)" }}
          >
            {stat.label}
          </span>
        </div>
      ))}
    </>
  );
}
