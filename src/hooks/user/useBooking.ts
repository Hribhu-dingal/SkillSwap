import {
  cancelBooking,
  completeSession,
  createBooking,
  getMyBookings,
  rescheduleBooking,
  startSession,
} from "@/services/helper/apiFunction/booking.function";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

// GET BOOKINGS
export const useMyBookings = () => {
  return useQuery({
    queryKey: ["bookings"],

    queryFn: getMyBookings,
  });
};

// CREATE BOOKING
export const useCreateBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBooking,

    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create booking"
      );
    },
  });
};

// CANCEL BOOKING
export const useCancelBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelBooking,

    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },
  });
};

// RESCHEDULE
export const useRescheduleBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      bookingId,
      data,
    }: {
      bookingId: string;
      data: {
        startTime: string;
        endTime: string;
      };
    }) => rescheduleBooking(bookingId, data),

    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },
  });
};

// START SESSION
export const useStartSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: startSession,

    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },
  });
};

// COMPLETE SESSION
export const useCompleteSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: completeSession,

    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },
  });
};