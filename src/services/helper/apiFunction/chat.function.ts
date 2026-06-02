import axiosInstance from "@/lib/axiosInstance";

export const saveMessage = async (payload: any) => {
  const { data } = await axiosInstance.post("/message", payload);

  return data;
};

export const getMessages = async (receiverId: string) => {
  const { data } = await axiosInstance.get(`/messages/${receiverId}`);

  return data;
};
