import axiosInstance from "@/lib/axiosInstance";

export const getUserDashboard = async () => {
  const response = await axiosInstance.get("/users");

  return response.data;
};

export const getUsers = async (page = 1, limit = 5) => {
  const response = await axiosInstance.get("/admin/users", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
};

export const blockUser = async (id: string) => {
  const response = await axiosInstance.patch(`/admin/users/block/${id}`);

  return response.data;
};

export const unblockUser = async (id: string) => {
  const response = await axiosInstance.patch(`/admin/users/unblock/${id}`);

  return response.data;
};
