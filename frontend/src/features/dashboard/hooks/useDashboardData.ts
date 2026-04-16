interface StatCard {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down" | "neutral";
}

interface ActivityItem {
  id: string;
  title: string;
  category: string;
  timestamp: string;
}

const STATS: StatCard[] = [
  { id: "1", label: "Total Users", value: "12,847", trend: "+12.5%", trendDirection: "up" },
  { id: "2", label: "Active Sessions", value: "3,429", trend: "+8.2%", trendDirection: "up" },
  { id: "3", label: "Revenue", value: "$48.2K", trend: "+23.1%", trendDirection: "up" },
  { id: "4", label: "Growth Rate", value: "18.7%", trend: "-2.4%", trendDirection: "down" },
];

const RECENT_ACTIVITY: ActivityItem[] = [
  { id: "1", title: "Design System V2.0 Uploaded", category: "Assets", timestamp: "2 hours ago" },
  { id: "2", title: "Mentioned in 'Quarterly Review'", category: "Internal", timestamp: "5 hours ago" },
  { id: "3", title: "Subscription Renewed", category: "Billing", timestamp: "Yesterday" },
  { id: "4", title: "New Team Member Onboarded", category: "HR", timestamp: "2 days ago" },
];

/**
 * Dashboard data hook.
 * Currently returns static mock data — will be replaced with
 * TanStack Query fetches when the backend is ready.
 */
export function useDashboardData() {
  return {
    stats: STATS,
    recentActivity: RECENT_ACTIVITY,
  };
}
