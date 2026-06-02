import axiosInstance from "@/lib/axiosInstance";

// GET ALL
export const getSkillCategories = async (page = 1, limit = 10) => {
  const response = await axiosInstance.get(
    `/admin/skill-categories?page=${page}&limit=${limit}`,
  );

  return response.data;
};

// CREATE
export const createSkillCategory = async (formData: FormData) => {
  const response = await axiosInstance.post(
    "/admin/skill-categories/create",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
};

// UPDATE
export const updateSkillCategory = async (id: string, formData: FormData) => {
  const response = await axiosInstance.put(
    `/admin/skill-categories/update/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
};

// DELETE
export const deleteSkillCategory = async (id: string) => {
  const response = await axiosInstance.delete(`/admin/skill-categories/delete/${id}`);

  return response.data;
};
