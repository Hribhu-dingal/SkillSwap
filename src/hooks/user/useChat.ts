import { getMessages, saveMessage } from "@/services/helper/apiFunction/chat.function";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useMessages = (receiverId: string) => {
  return useQuery({
    queryKey: ["messages", receiverId],
    queryFn: () => getMessages(receiverId),
    enabled: !!receiverId,
  });
};

export const useSendMessage = () => {
  return useMutation({
    mutationFn: saveMessage,
  });
};