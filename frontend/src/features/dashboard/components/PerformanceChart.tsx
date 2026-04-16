import { TrendingUp, ArrowRight } from "lucide-react";

/**
 * Workspace Performance card with a lightweight CSS bar chart.
 * Mirrors the HTML reference design — no recharts dependency needed.
 */
export function PerformanceChart() {
  return (
    <div
      className="rounded-3xl p-8 flex flex-col justify-between border"
      style={{
        backgroundColor: "var(--surface-container-lowest)",
        boxShadow: "0 12px 40px -5px rgba(17, 48, 105, 0.06)",
        borderColor: "rgba(152, 177, 242, 0.1)",
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <p
            className="text-xs font-bold uppercase tracking-widest mb-1"
            style={{ color: "var(--primary)" }}
          >
            Weekly Pulse
          </p>
          <h4
            className="text-2xl font-bold"
            style={{ color: "var(--on-surface)" }}
          >
            Workspace Performance
          </h4>
        </div>
        <TrendingUp
          className="size-5 mt-1"
          style={{ color: "var(--on-surface-variant)" }}
        />
      </div>

      {/* CSS Bar Chart */}
      <div className="flex items-end gap-2 h-32 mb-6">
        <div className="bg-primary/10 hover:bg-primary/30 w-full h-[40%] rounded-t-lg transition-colors cursor-pointer" />
        <div className="bg-primary/10 hover:bg-primary/30 w-full h-[60%] rounded-t-lg transition-colors cursor-pointer" />
        <div className="bg-primary/20 hover:bg-primary/30 w-full h-[35%] rounded-t-lg transition-colors cursor-pointer" />
        <div className="bg-primary/40 hover:bg-primary/30 w-full h-[85%] rounded-t-lg transition-colors cursor-pointer" />
        <div className="bg-primary   hover:bg-primary/30 w-full h-[70%] rounded-t-lg transition-colors cursor-pointer" />
        <div className="bg-primary/30 hover:bg-primary/30 w-full h-[55%] rounded-t-lg transition-colors cursor-pointer" />
        <div className="bg-primary/60 hover:bg-primary/30 w-full h-[95%] rounded-t-lg transition-colors cursor-pointer" />
      </div>

      {/* Footer */}
      <div
        className="flex justify-between items-center pt-6"
        style={{ borderTop: "1px solid var(--surface-container-low)" }}
      >
        <p className="text-sm" style={{ color: "var(--on-surface-variant)" }}>
          Efficiency increased by{" "}
          <span className="font-bold" style={{ color: "var(--primary)" }}>
            12.5%
          </span>{" "}
          this week.
        </p>
        <button
          type="button"
          className="text-sm font-bold flex items-center gap-1 cursor-pointer hover:underline"
          style={{ color: "var(--primary)" }}
        >
          View Report
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
