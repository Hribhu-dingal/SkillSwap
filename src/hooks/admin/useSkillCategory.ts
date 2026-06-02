import {
  createSkillCategory,
  deleteSkillCategory,
  getSkillCategories,
  updateSkillCategory,
} from "@/services/helper/apiFunction/skillCategory.function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// GET ALL SKILL CATEGORIES
export const useSkillCategories = (page = 1, limit = 5) => {
  return useQuery({
    queryKey: ["skill-categories", page, limit],

    queryFn: () => getSkillCategories(page, limit),
  });
};

// CREATE SKILL CATEGORY
export const useCreateSkillCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSkillCategory,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["skill-categories"],
      });
    },
  });
};

// UPDATE SKILL CATEGORY
export const useUpdateSkillCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      updateSkillCategory(id, formData),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["skill-categories"],
      });
    },
  });
};

// DELETE SKILL CATEGORY
export const useDeleteSkillCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSkillCategory,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["skill-categories"],
      });
    },
  });
};
