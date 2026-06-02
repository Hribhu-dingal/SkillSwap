import { getDashboardAnalytics } from "@/services/helper/apiFunction/analytics.function";
import { useQuery } from "@tanstack/react-query";

export const useDashboardAnalytics = () => {
  return useQuery({
    queryKey: ["dashboard-analytics"],

    queryFn: getDashboardAnalytics,
  });
};
