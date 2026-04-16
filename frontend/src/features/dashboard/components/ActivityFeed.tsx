import { useDashboardData } from "@/features/dashboard/hooks/useDashboardData";
import { FileUp, MessageCircle, CreditCard, ChevronRight } from "lucide-react";

const ACTIVITY_ICONS = [FileUp, MessageCircle, CreditCard] as const;

/**
 * Recent activity section — full-width, below the main bento grid.
 */
export function ActivityFeed() {
  const { recentActivity } = useDashboardData();
  const activity = recentActivity.slice(0, 3);

  return (
    <section className="mt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h3
          className="text-2xl font-bold"
          style={{ color: "var(--on-surface)", letterSpacing: "-0.02em" }}
        >
          Recent Activity
        </h3>
        <button
          type="button"
          className="text-sm font-bold transition-colors cursor-pointer hover:opacity-70"
          style={{ color: "var(--on-surface-variant)" }}
        >
          View All Timeline
        </button>
      </div>

      {/* Activity items */}
      <div className="space-y-4">
        {activity.map((item, index) => {
          const Icon = ACTIVITY_ICONS[index % ACTIVITY_ICONS.length];

          return (
            <div
              key={item.id}
              className="group flex items-center justify-between p-5 rounded-2xl border border-transparent transition-all duration-300 shadow-sm cursor-pointer hover:shadow-md"
              style={{ backgroundColor: "rgba(242, 243, 255, 0.5)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--surface-container-lowest)";
                e.currentTarget.style.borderColor = "rgba(152, 177, 242, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(242, 243, 255, 0.5)";
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shrink-0"
                  style={{
                    backgroundColor: "var(--surface-container-highest)",
                    color: "var(--primary)",
                  }}
                >
                  <Icon className="size-5" />
                </div>

                {/* Text */}
                <div>
                  <p
                    className="font-bold"
                    style={{ color: "var(--on-surface)" }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "var(--on-surface-variant)" }}
                  >
                    {item.category} • {item.timestamp}
                  </p>
                </div>
              </div>

              {/* Hover chevron */}
              <ChevronRight
                className="size-5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                style={{ color: "var(--on-surface-variant)" }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
