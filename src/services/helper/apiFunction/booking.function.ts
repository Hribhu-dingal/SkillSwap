import axiosInstance from "@/lib/axiosInstance";

// CREATE BOOKING
export const createBooking = async (data: any) => {
  const response = await axiosInstance.post("/booking/create", data);

  return response.data;
};

// GET MY BOOKINGS
export const getMyBookings = async () => {
  const response = await axiosInstance.get("/my-bookings");

  return response.data;
};

// service/admin/session.service.ts

// GET SESSION ADMIN
export const getSessions = async (page: number) => {
  const response = await axiosInstance.get(
    `/admin/sessions?page=${page}&limit=10`,
  );

  return response.data;
};

// CANCEL BOOKING
export const cancelBooking = async (bookingId: string) => {
  const response = await axiosInstance.patch(`/booking/cancel/${bookingId}`);

  return response.data;
};

// RESCHEDULE BOOKING
export const rescheduleBooking = async (
  bookingId: string,
  data: {
    startTime: string;
    endTime: string;
  },
) => {
  const response = await axiosInstance.patch(
    `/booking/reschedule/${bookingId}`,
    data,
  );

  return response.data;
};

// START SESSION
export const startSession = async (id: string) => {
  const response = await axiosInstance.patch(`/session/start/${id}`);

  return response.data;
};

// COMPLETE SESSION
export const completeSession = async (id: string) => {
  const response = await axiosInstance.patch(`/session/complete/${id}`);

  return response.data;
};
