import axiosInstance from "@/lib/axiosInstance";

export const getProfile =
  async () => {

    const response =
      await axiosInstance.get(
        "/profile"
      );

    return response.data;
  };


export const getSingleUser = async (id: string) => {
  const response = await axiosInstance.get(
    `/user/${id}`
  );

  return response.data.user;
};
  
export const updateProfile =
  async (data: FormData) => {

    const response =
      await axiosInstance.patch(
        "/profile",
        data
      );

    return response.data;
  };