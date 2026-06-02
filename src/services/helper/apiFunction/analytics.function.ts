import axiosInstance from "@/lib/axiosInstance";

export const getDashboardAnalytics = async () => {
  const { data } = await axiosInstance.get("/admin/analytics");

  return data;
};
