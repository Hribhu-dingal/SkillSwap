"use client";

import {
  createSkill,
  deleteSkill,
  getSingleSkill,
  getSkills,
  getSkillsForAdmin,
  updateSkill,
} from "@/services/helper/apiFunction/skill.function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useSkills = (page = 1, limit = 10, category = "") => {
  return useQuery({
    queryKey: ["skills", page, limit, category],

    queryFn: () => getSkillsForAdmin(page, limit, category),

    staleTime: 1000 * 60 * 5,
  });
};
export const useSkillsUser = () => {
  return useQuery({
    queryKey: ["skills"],

    queryFn: () => getSkills(),

    staleTime: 1000 * 60 * 5,
  });
};

// GET SINGLE SKILL
export const useSingleSkill = (id: string) => {
  return useQuery({
    queryKey: ["singleSkill", id],

    queryFn: async () => getSingleSkill(id),

    enabled: !!id,
  });
};



// CREATE SKILL
export const useCreateSkill = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSkill,

    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["skills"],
      });
    },

    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to create skill");
    },
  });
};

// UPDATE
export const useUpdateSkill = () => {

  const queryClient =
    useQueryClient();

  return useMutation({

    mutationFn: updateSkill,

    onSuccess: (data) => {

      toast.success(
        data.message
      );

      queryClient.invalidateQueries({
        queryKey: ["skills"],
      });

    },

    onError: (error: any) => {

      toast.error(
        error?.response?.data?.message ||
          "Failed to update skill"
      );

    },

  });
};

// DELETE SKILL
export const useDeleteSkill = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSkill,

    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["skills"],
      });
    },

    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to delete skill");
    },
  });
};
