import { deleteReview, getFlaggedReviews, getReviews } from "@/services/helper/apiFunction/review.function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useReviews = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["reviews", page, limit],

    queryFn: () => getReviews(page, limit),

    placeholderData: (previousData) => previousData,
  });
};

export const useDeleteReview = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteReview,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["reviews"],
      });
    },
  });
};

export const useFlaggedReviews = () => {
  return useQuery({
    queryKey: ["flagged-reviews"],

    queryFn: getFlaggedReviews,
  });
};
