"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck2,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import BookingCard from "@/components/booking/bookingCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { useMyBookings } from "@/hooks/user/useBooking";
import { useAuthStore } from "@/store/useAuthStore";

export default function BookingsPage() {
  const { data, isLoading } = useMyBookings();
  const { user } = useAuthStore();
  // console.log("user in booking ", user);
  

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F7FF] p-6">
        <div className="mx-auto max-w-7xl space-y-8">
          <Skeleton className="h-32 rounded-3xl bg-gray-200" />

          {/* STATS */}
          <div className="flex flex-wrap gap-6">
            {[1, 2, 3, 4].map((item) => (
              <Skeleton
                key={item}
                className="h-36 flex-1 min-w-62.5 rounded-3xl bg-gray-200"
              />
            ))}
          </div>

          {/* BOOKINGS */}
          <div className="space-y-6">
            {[1, 2, 3].map((item) => (
              <Skeleton
                key={item}
                className="h-72 rounded-3xl bg-gray-200"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const bookings = data?.bookings || [];

  const ongoingBookings = bookings.filter(
    (booking: any) => booking.status === "ongoing"
  );

  const upcomingBookings = bookings.filter(
    (booking: any) =>
      booking.status === "confirmed" ||
      booking.status === "pending"
  );

  const completedBookings = bookings.filter(
    (booking: any) => booking.status === "completed"
  );

  const cancelledBookings = bookings.filter(
    (booking: any) => booking.status === "cancelled"
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-muted/30 to-background px-4 py-10 md:px-8 lg:px-14">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="overflow-hidden rounded-3xl border-0 bg-white/70 shadow-2xl backdrop-blur-xl">
            <div className="h-40 bg-linear-to-r from-[#4338CA] via-indigo-500 to-violet-500" />

            <CardContent className="relative -mt-16 p-8">
              <div className="rounded-3xl bg-white p-6 shadow-xl">
                <h1 className="text-4xl font-bold text-[#4338CA]">
                  My Bookings
                </h1>

                <p className="mt-2 text-muted-foreground">
                  Manage your learning sessions,
                  upcoming bookings, and completed
                  classes.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-6"
        >
          <Card className="flex-1 min-w-62.5 rounded-3xl border-0 bg-white/70 shadow-xl backdrop-blur">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-blue-100 p-4">
                <CalendarCheck2 className="h-7 w-7 text-blue-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Upcoming
                </p>

                <h2 className="text-3xl font-bold">
                  {upcomingBookings.length}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 min-w-62.5 rounded-3xl border-0 bg-white/70 shadow-xl backdrop-blur">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-green-100 p-4">
                <Clock3 className="h-7 w-7 text-green-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Ongoing
                </p>

                <h2 className="text-3xl font-bold">
                  {ongoingBookings.length}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 min-w-62.5 rounded-3xl border-0 bg-white/70 shadow-xl backdrop-blur">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-emerald-100 p-4">
                <CheckCircle2 className="h-7 w-7 text-emerald-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Completed
                </p>

                <h2 className="text-3xl font-bold">
                  {completedBookings.length}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 min-w-62.5 rounded-3xl border-0 bg-white/70 shadow-xl backdrop-blur">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-red-100 p-4">
                <XCircle className="h-7 w-7 text-red-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Cancelled
                </p>

                <h2 className="text-3xl font-bold">
                  {cancelledBookings.length}
                </h2>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* BOOKINGS */}
        <div className="space-y-10">
          {/* ONGOING */}
          {ongoingBookings.length > 0 && (
            <section className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold">
                  Ongoing Sessions
                </h2>

                <p className="text-muted-foreground">
                  Active sessions currently in progress.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                {ongoingBookings.map((booking: any) => (
                  <BookingCard
                    key={booking._id}
                    booking={booking}
                    currentUserId={user?._id || ""}
                  />
                ))}
              </div>
            </section>
          )}

          {/* UPCOMING */}
          {upcomingBookings.length > 0 && (
            <section className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold">
                  Upcoming Sessions
                </h2>

                <p className="text-muted-foreground">
                  Your scheduled learning sessions.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                {upcomingBookings.map((booking: any) => (
                  <BookingCard
                    key={booking._id}
                    booking={booking}
                    currentUserId={user?._id || ""}
                  />
                ))}
              </div>
            </section>
          )}

          {/* COMPLETED */}
          {completedBookings.length > 0 && (
            <section className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold">
                  Completed Sessions
                </h2>

                <p className="text-muted-foreground">
                  Sessions you have successfully completed.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                {completedBookings.map((booking: any) => (
                  <BookingCard
                    key={booking._id}
                    booking={booking}
                    currentUserId={user?._id || ""}
                  />
                ))}
              </div>
            </section>
          )}

          {/* CANCELLED */}
          {cancelledBookings.length > 0 && (
            <section className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold">
                  Cancelled Sessions
                </h2>

                <p className="text-muted-foreground">
                  Sessions that were cancelled.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                {cancelledBookings.map((booking: any) => (
                  <BookingCard
                    key={booking._id}
                    booking={booking}
                    currentUserId={user?._id || ""}
                  />
                ))}
              </div>
            </section>
          )}

          {/* EMPTY */}
          {bookings.length === 0 && (
            <div className="flex min-h-100 flex-col items-center justify-center rounded-3xl border border-dashed bg-white/60 text-center shadow-lg backdrop-blur">
              <CalendarCheck2 className="h-20 w-20 text-[#4338CA]" />

              <h2 className="mt-6 text-3xl font-bold">
                No Bookings Yet
              </h2>

              <p className="mt-2 max-w-md text-muted-foreground">
                You have not booked any learning
                sessions yet. Start exploring skills
                and connect with teachers.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}