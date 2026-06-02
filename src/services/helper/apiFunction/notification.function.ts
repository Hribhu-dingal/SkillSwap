import axiosInstance from "@/lib/axiosInstance";

export const getNotifications = async () => {
  const { data } = await axiosInstance.get("/notifications");

  return data;
};

export const markNotificationAsRead = async (id: string) => {
  const { data } = await axiosInstance.patch(
    `/notification/read/${id}`
  );

  return data;
};

export const deleteNotification = async (id: string) => {
  const { data } = await axiosInstance.delete(
    `/notification/delete/${id}`
  );

  return data;
};