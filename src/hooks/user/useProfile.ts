import {
  getProfile,
  getSingleUser,
  updateProfile,
} from "@/services/helper/apiFunction/profile.function";
import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });
};


export const useSingleUser = (id: string) => {
  return useQuery({
    queryKey: ["singleUser", id],

    queryFn: () => getSingleUser(id),

    enabled: !!id,
  });
};


export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },
  });
};
