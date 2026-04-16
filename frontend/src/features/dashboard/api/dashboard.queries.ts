import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/shared/api/axios.instance";

interface DashboardStats {
  totalUsers: number;
  activeSessions: number;
  revenue: number;
  growthRate: number;
}

interface PerformanceDataPoint {
  month: string;
  value: number;
  target: number;
}

async function fetchDashboardStats(): Promise<DashboardStats> {
  const { data } = await apiClient.get<DashboardStats>("/dashboard/stats");
  return data;
}

async function fetchPerformanceData(): Promise<PerformanceDataPoint[]> {
  const { data } = await apiClient.get<PerformanceDataPoint[]>("/dashboard/performance");
  return data;
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: fetchDashboardStats,
    enabled: false, // Disabled until backend is ready
  });
}

export function usePerformanceData() {
  return useQuery({
    queryKey: ["dashboard", "performance"],
    queryFn: fetchPerformanceData,
    enabled: false, // Disabled until backend is ready
  });
}
