import axiosInstance from "@/lib/axiosInstance";

// GET ALL SKILLS
export const getSkills = async () => {
  const response = await axiosInstance.get("/skills");
  return response.data;
};

export const getSingleSkill = async (id: string) => {
  const response = await axiosInstance.get(`/skills/${id}`);

  return response.data.skill;
};

export const getSkillsForAdmin = async (
  page = 1,
  limit = 10,
  category = "",
) => {
  const response = await axiosInstance.get("admin/skills", {
    params: {
      page,
      limit,
      category,
    },
  });

  return response.data;
};

// CREATE SKILL

export const createSkill = async (data: FormData) => {
  const response = await axiosInstance.post("admin/skill/create", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// UPDATE SKILL

export const updateSkill = async ({
  id,
  data,
}: {
  id: string;

  data: FormData;
}) => {
  const response = await axiosInstance.put(`admin/skill/update/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// DELETE SKILL
export const deleteSkill = async (skillId: string) => {
  const response = await axiosInstance.delete(`admin/skill/delete/${skillId}`);
  return response.data;
};
