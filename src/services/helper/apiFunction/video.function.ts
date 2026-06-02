import axiosInstance from "@/lib/axiosInstance";

export const generateAgoraToken = async (channelName: string, uid: string) => {
  const { data } = await axiosInstance.get("/video/token", {
    params: { channelName, uid },
  });

  return data;
};
