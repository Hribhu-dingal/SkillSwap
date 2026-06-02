"use client";

import { createReview, getMyTrustScore, getUserReviews } from "@/services/helper/apiFunction/review.function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


import { toast } from "sonner";

export const useCreateReview = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createReview,

    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["reviews"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Failed to create review"
      );
    },
  });
};

export const useUserReviews = (userId: string) => {
  return useQuery({
    queryKey: ["user-reviews", userId],

    queryFn: () => getUserReviews(userId),

    enabled: !!userId,
  });
};

export const useMyTrustScore = () => {
  return useQuery({
    queryKey: ["trust-score"],

    queryFn: getMyTrustScore,
  });
};