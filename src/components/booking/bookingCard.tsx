"use client";

import {
  CalendarDays,
  Clock3,
  Play,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import BookingStatusBadge from "./bookingStatusBadge";
import {
  useCancelBooking,
  useCompleteSession,
  useStartSession,
} from "@/hooks/user/useBooking";

interface BookingCardProps {
  booking: any;
  currentUserId: string;
}

export default function BookingCard({
  booking,
  currentUserId,
}: BookingCardProps) {
  const cancelMutation = useCancelBooking();
  const startMutation = useStartSession();
  const completeMutation = useCompleteSession();

  const isTeacher = booking?.teacher?._id === currentUserId;
  // console.log("Teacher",isTeacher);
  // console.log("booking teacher", booking.teacher);
  // console.log("teacher id", booking.teacher?._id);
  // console.log("current user id", currentUserId);
  

  return (
    <>
    <Card className="rounded-3xl border-0 bg-white/70 shadow-xl backdrop-blur">
      <CardContent className="space-y-6 p-6">
        {/* TOP */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">{booking.title}</h2>

            <p className="text-muted-foreground">{booking.description}</p>
          </div>

          <BookingStatusBadge status={booking.status} />
        </div>

        {/* USERS */}
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarImage src={booking.teacher?.image} />

            <AvatarFallback>{booking.teacher?.name?.charAt(0)}</AvatarFallback>
          </Avatar>

          <div>
            <h3 className="font-semibold">{booking.teacher?.name}</h3>

            <p className="text-sm text-muted-foreground">Teacher</p>
          </div>
        </div>

        {/* INFO */}
        <div className="flex flex-col gap-4 md:flex-row">
          {/* DATE */}
          <div className="flex flex-1 items-center gap-3 rounded-2xl bg-muted/50 p-4">
            <CalendarDays className="h-5 w-5 text-[#4338CA]" />

            <div>
              <p className="text-sm text-muted-foreground">Session Date</p>

              <p className="font-medium">
                {new Date(booking.startTime).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* DURATION */}
          <div className="flex flex-1 items-center gap-3 rounded-2xl bg-muted/50 p-4">
            <Clock3 className="h-5 w-5 text-[#4338CA]" />

            <div>
              <p className="text-sm text-muted-foreground">Duration</p>

              <p className="font-medium">{booking.duration} mins</p>
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex flex-wrap gap-3">
          {booking.status === "confirmed" && (
            <Button
              onClick={() => startMutation.mutate(booking._id)}
              className="rounded-2xl bg-green-600 hover:bg-green-700"
            >
              <Play className="mr-2 h-4 w-4" />
              Start Session
            </Button>
          )}

          {booking.status === "ongoing" && isTeacher && (
            <Button
              onClick={() => completeMutation.mutate(booking._id)}
              className="rounded-2xl bg-[#4338CA] hover:bg-[#372fb0]"
            >
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Complete Session
            </Button>
          )}

          {booking.status !== "completed" && booking.status !== "cancelled" && (
            <Button
              variant="destructive"
              className="rounded-2xl"
              onClick={() => cancelMutation.mutate(booking._id)}
            >
              <XCircle className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
    </>
  );
}
