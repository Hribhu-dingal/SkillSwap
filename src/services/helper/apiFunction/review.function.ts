import axiosInstance from "@/lib/axiosInstance";

// admin part
export const getReviews = async (page: number, limit: number) => {
  const response = await axiosInstance.get(
    `/admin/reviews?page=${page}&limit=${limit}`,
  );

  return response.data;
};

export const deleteReview = async (id: string) => {
  const response = await axiosInstance.delete(`/admin/review/delete/${id}`);

  return response.data;
};

export const getFlaggedReviews = async () => {
  const response = await axiosInstance.get(`/admin/reviews/flagged`);

  return response.data;
};


// user part 
export const createReview = async (payload: any) => {
  const { data } = await axiosInstance.post("/review/create", payload);
 
  return data;
};

export const getUserReviews = async (userId: string) => {
  const { data } = await axiosInstance.get(`/review/user/${userId}`);

  return data;
};

export const getMyTrustScore = async () => {
  const { data } = await axiosInstance.get("/trust-score");

  return data;
};