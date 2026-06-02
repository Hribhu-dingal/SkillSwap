import { getSessions } from "@/services/helper/apiFunction/booking.function";
import { useQuery } from "@tanstack/react-query";

export const useSessions = (page: number) => {
  return useQuery({
    queryKey: ["sessions", page],

    queryFn: () => getSessions(page),

    placeholderData: (previousData) => previousData,
  });
};
