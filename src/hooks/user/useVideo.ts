import { generateAgoraToken } from "@/services/helper/apiFunction/video.function";
import { useMutation } from "@tanstack/react-query";

export const useAgoraToken = () => {
  return useMutation({
    mutationFn: ({ channelName, uid }: any) =>
      generateAgoraToken(channelName, uid),
  });
};