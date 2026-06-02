import axiosInstance from "@/lib/axiosInstance";

export const registerUser = async (formData: FormData) => {
  const response = await axiosInstance.post("/register", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const loginUser = async (data: { email: string; password: string }) => {
  const response = await axiosInstance.post("/login", data);

  return response.data;
};

export const completeProfileApi = async (formData: FormData) => {
  const response = await axiosInstance.put("/complete-profile", formData,{
    headers:{
      "Content-Type": "multipart/form-data",
    }
  });

  return response.data;
};

export const getProfile = async () => {
  const response = await axiosInstance.get("/profile");

  return response.data;
};

export const updateProfile = async (formData: FormData) => {
  const response = await axiosInstance.put("/profile/update", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const refreshTokenApi = async (refreshToken: string) => {
  const response = await axiosInstance.post("/refresh-token", {
    refreshToken,
  });

  return response.data;
};

export const logoutApi = async (refreshToken: string) => {
  const response = await axiosInstance.post("/logout", {
    refreshToken,
  });

  return response.data;
};
