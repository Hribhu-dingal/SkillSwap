import { blockUser, getUserDashboard, getUsers, unblockUser } from "@/services/helper/apiFunction/user.function";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const useUsersDashboard = () => {
  return useQuery({
    queryKey: ["users"],

    queryFn: ()=> getUserDashboard()
  });
};

export const useUsers = (
  page = 1,
  limit = 5,
) => {
  return useQuery({
    queryKey: ["users", page, limit],

    queryFn: () => getUsers(page, limit),
  });
};


export const useBlockUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: blockUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
};


export const useUnblockUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unblockUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
};